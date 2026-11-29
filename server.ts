import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  CATALOG_PRODUCTS,
  CUSTOMIZATION_TIERS,
  FREE_SHIPPING_THRESHOLD,
  INITIAL_REVIEWS,
  STANDARD_SHIPPING_FEE,
  type Review,
} from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.NODE_ENV === 'production' ? Number(process.env.PORT) || 3000 : 3000;

app.use(express.json({ limit: '10mb' }));

// In-memory application stores (initialized from curated data)
const reviewsStore: Review[] = [...INITIAL_REVIEWS];

interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: 'card' | 'upi' | 'paypal' | 'cod';
  paymentDetailSummary: string;
  items: Array<{
    title: string;
    quantity: number;
    unitPrice: number;
    variantLabel: string;
    isCustom: boolean;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
  estimatedDispatch: string;
}

const ordersStore: OrderRecord[] = [];

interface EnquiryRecord {
  ticketId: string;
  createdAt: string;
  name: string;
  email: string;
  enquiryType: string;
  preferredContact: string;
  message: string;
}

const enquiriesStore: EnquiryRecord[] = [];

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

function buildCatalogReferenceText(): string {
  return CATALOG_PRODUCTS.map(
    (p) =>
      `- ID: ${p.id} | Name: ${p.name} | Category: ${p.category} | Price: ₹${p.price} | Material: ${p.material} | Stitch: ${p.stitchStyle} | LeadTime: ${p.leadTimeDays} days`
  ).join('\n');
}

interface CraftAnalysisResult {
  detectedStyle: string;
  detectedMaterial: string;
  stitchComplexity: 'Simple' | 'Moderate' | 'Intricate';
  recommendedTier: 'minor' | 'tailored' | 'bespoke';
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  estimatedDays: number;
  colorPalette: string[];
  artisanNotes: string;
  similarProductIds: string[];
  providerUsed: 'OpenRouter Free Vision' | 'Gemini Vision';
}

function normalizeAnalysisPayload(
  raw: Partial<CraftAnalysisResult>,
  providerUsed: 'OpenRouter Free Vision' | 'Gemini Vision'
): CraftAnalysisResult {
  const validIds = new Set(CATALOG_PRODUCTS.map((p) => p.id));
  const similarIds = Array.isArray(raw.similarProductIds)
    ? raw.similarProductIds.filter((id) => typeof id === 'string' && validIds.has(id)).slice(0, 3)
    : [];

  const minPrice = Math.max(300, Math.min(8000, Math.round(Number(raw.estimatedPriceMin) || 650)));
  const maxPrice = Math.max(
    minPrice + 100,
    Math.min(10000, Math.round(Number(raw.estimatedPriceMax) || minPrice + 300))
  );
  const tier =
    raw.recommendedTier === 'minor' ||
    raw.recommendedTier === 'tailored' ||
    raw.recommendedTier === 'bespoke'
      ? raw.recommendedTier
      : 'tailored';
  const complexity =
    raw.stitchComplexity === 'Simple' ||
    raw.stitchComplexity === 'Moderate' ||
    raw.stitchComplexity === 'Intricate'
      ? raw.stitchComplexity
      : 'Moderate';

  return {
    detectedStyle: String(raw.detectedStyle || 'Floral Granny-Square Crochet').slice(0, 100),
    detectedMaterial: String(raw.detectedMaterial || 'Combed Organic Cotton DK').slice(0, 100),
    stitchComplexity: complexity,
    recommendedTier: tier,
    estimatedPriceMin: minPrice,
    estimatedPriceMax: maxPrice,
    estimatedDays: Math.max(3, Math.min(30, Math.round(Number(raw.estimatedDays) || 10))),
    colorPalette:
      Array.isArray(raw.colorPalette) && raw.colorPalette.length > 0
        ? raw.colorPalette.map((c) => String(c).slice(0, 32)).slice(0, 4)
        : ['Blush Pink', 'Alabaster Cream', 'Muted Sage'],
    artisanNotes: String(
      raw.artisanNotes ||
        'Crafted with breathable organic cotton or extra-fine merino; floral appliqués can be matched to your palette.'
    ).slice(0, 420),
    similarProductIds:
      similarIds.length > 0 ? similarIds : [CATALOG_PRODUCTS[0].id, CATALOG_PRODUCTS[1].id],
    providerUsed,
  };
}

async function analyzeWithOpenRouter(
  base64Data: string,
  mimeType: string,
  notes: string,
  customizationPct: number
): Promise<CraftAnalysisResult> {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY_NOT_SET');
  }

  const prompt = `You are the master crochet artisan at "Pink Threads", a boutique handmade crochet studio.
Examine the uploaded reference image carefully. Identify the crochet stitch/style, likely yarn fiber & weight, stitch complexity, palette, and estimate custom build pricing calibrated strictly against our catalog prices below:
${buildCatalogReferenceText()}

User notes: "${notes || 'None provided'}"
Requested customization intensity: ${customizationPct}%

Return ONLY valid JSON with these exact keys:
{
  "detectedStyle": string,
  "detectedMaterial": string,
  "stitchComplexity": "Simple" | "Moderate" | "Intricate",
  "recommendedTier": "minor" | "tailored" | "bespoke",
  "estimatedPriceMin": number,
  "estimatedPriceMax": number,
  "estimatedDays": number,
  "colorPalette": string[],
  "artisanNotes": string,
  "similarProductIds": string[]
}`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.APP_URL || 'https://pinkthreads.studio',
      'X-Title': 'Pink Threads Crochet Studio',
    },
    body: JSON.stringify({
      model: 'google/gemma-3-27b-it:free',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64Data}` },
            },
          ],
        },
      ],
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => response.statusText);
    throw new Error(`OpenRouter upstream error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('OpenRouter returned empty response');
  }

  const cleaned = content.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned) as Partial<CraftAnalysisResult>;
  return normalizeAnalysisPayload(parsed, 'OpenRouter Free Vision');
}

async function analyzeWithGemini(
  base64Data: string,
  mimeType: string,
  notes: string,
  customizationPct: number
): Promise<CraftAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'No vision API key is configured. Please set GEMINI_API_KEY or OPENROUTER_API_KEY in Settings > Secrets.'
    );
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const prompt = `You are the master crochet artisan at "Pink Threads", a whimsical pastel handmade crochet boutique.
Analyze the uploaded inspiration picture to determine:
1. Crochet stitch style or silhouette (e.g., Granny Square, Puff Stitch, Filet Lace, Ribbed Chenille, Amigurumi).
2. Likely yarn material & weight (e.g., Organic Cotton DK, Extra-Fine Merino Wool, Velvet Chenille, Linen-Cotton Blend).
3. Stitch complexity ("Simple", "Moderate", or "Intricate") and recommended customization tier ("minor", "tailored", or "bespoke").
4. Cost estimation in INR (₹) calibrated strictly against Pink Threads' existing catalog prices:
${buildCatalogReferenceText()}
5. Estimated crafting lead time in days, 3-4 pastel color names inspired by the photo, practical artisan notes (suggestions for floral motifs, strap reinforcement, or yarn swap), and 1-3 matching product IDs from the catalog above.

User customization intensity: ${customizationPct}%
User notes: "${notes || 'No additional notes'}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType,
            data: base64Data,
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          detectedStyle: { type: Type.STRING },
          detectedMaterial: { type: Type.STRING },
          stitchComplexity: { type: Type.STRING },
          recommendedTier: { type: Type.STRING },
          estimatedPriceMin: { type: Type.NUMBER },
          estimatedPriceMax: { type: Type.NUMBER },
          estimatedDays: { type: Type.INTEGER },
          colorPalette: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          artisanNotes: { type: Type.STRING },
          similarProductIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: [
          'detectedStyle',
          'detectedMaterial',
          'stitchComplexity',
          'recommendedTier',
          'estimatedPriceMin',
          'estimatedPriceMax',
          'estimatedDays',
          'colorPalette',
          'artisanNotes',
          'similarProductIds',
        ],
      },
    },
  });

  const jsonText = (response.text ?? '{}').trim();
  const parsed = JSON.parse(jsonText) as Partial<CraftAnalysisResult>;
  return normalizeAnalysisPayload(parsed, 'Gemini Vision');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Analyze crochet picture via OpenRouter (when configured) or Gemini Vision
app.post('/api/analyze-craft', async (req, res) => {
  try {
    const { imageBase64, mimeType, notes, customizationPct } = req.body ?? {};
    if (typeof imageBase64 !== 'string' || imageBase64.length < 32) {
      res.status(400).json({ error: 'Please upload a valid crochet reference image.' });
      return;
    }
    if (imageBase64.length > 8_000_000) {
      res.status(413).json({ error: 'Image is too large. Please keep uploads under 5 MB.' });
      return;
    }

    const safeMime =
      typeof mimeType === 'string' && ALLOWED_MIME_TYPES.has(mimeType.toLowerCase())
        ? mimeType.toLowerCase()
        : 'image/jpeg';

    const cleanBase64 = imageBase64.includes(',')
      ? imageBase64.split(',')[1] ?? ''
      : imageBase64;
    const safeNotes = typeof notes === 'string' ? notes.slice(0, 400) : '';
    const safePct = Math.max(10, Math.min(100, Number(customizationPct) || 50));

    let result: CraftAnalysisResult;
    if (process.env.OPENROUTER_API_KEY?.trim()) {
      try {
        result = await analyzeWithOpenRouter(cleanBase64, safeMime, safeNotes, safePct);
      } catch (openRouterError) {
        if (process.env.GEMINI_API_KEY?.trim() && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
          result = await analyzeWithGemini(cleanBase64, safeMime, safeNotes, safePct);
        } else {
          throw openRouterError;
        }
      }
    } else {
      result = await analyzeWithGemini(cleanBase64, safeMime, safeNotes, safePct);
    }

    res.json(result);
  } catch (err) {
    console.error('Craft image analysis failed:', err);
    const message =
      err instanceof Error ? err.message : 'Unable to analyze reference photo right now.';
    res.status(502).json({ error: message });
  }
});

// Reviews API
app.get('/api/reviews', (_req, res) => {
  res.json({ reviews: reviewsStore });
});

app.post('/api/reviews', (req, res) => {
  const { author, location, productId, rating, title, comment } = req.body ?? {};
  const cleanAuthor = typeof author === 'string' ? author.trim().slice(0, 60) : '';
  const cleanTitle = typeof title === 'string' ? title.trim().slice(0, 90) : '';
  const cleanComment = typeof comment === 'string' ? comment.trim().slice(0, 500) : '';
  const cleanLocation = typeof location === 'string' ? location.trim().slice(0, 40) : 'Studio Guest';
  const numericRating = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));

  if (!cleanAuthor || !cleanTitle || !cleanComment) {
    res.status(400).json({ error: 'Please fill in your name, review headline, and feedback.' });
    return;
  }

  const matchedProduct =
    CATALOG_PRODUCTS.find((p) => p.id === productId) ?? CATALOG_PRODUCTS[0];

  const newReview: Review = {
    id: `rev-${Date.now()}`,
    author: cleanAuthor,
    location: cleanLocation || 'Online Guest',
    productId: matchedProduct.id,
    productName: matchedProduct.name,
    category: matchedProduct.category,
    rating: numericRating,
    date: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    title: cleanTitle,
    comment: cleanComment,
    verified: true,
  };

  reviewsStore.unshift(newReview);
  res.status(201).json({ review: newReview });
});

// Secure Order Checkout API (recalculates prices server-side)
app.post('/api/orders', (req, res) => {
  const { customer, paymentMethod, paymentDetails, items } = req.body ?? {};

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: 'Your shopping bag is empty.' });
    return;
  }

  const fullName = typeof customer?.fullName === 'string' ? customer.fullName.trim() : '';
  const email = typeof customer?.email === 'string' ? customer.email.trim() : '';
  const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : '';
  const address = typeof customer?.address === 'string' ? customer.address.trim() : '';
  const city = typeof customer?.city === 'string' ? customer.city.trim() : '';
  const postalCode = typeof customer?.postalCode === 'string' ? customer.postalCode.trim() : '';

  if (!fullName || !email.includes('@') || !phone || !address || !city || !postalCode) {
    res.status(400).json({
      error: 'Please complete all shipping contact and delivery address fields.',
    });
    return;
  }

  if (
    paymentMethod !== 'card' &&
    paymentMethod !== 'upi' &&
    paymentMethod !== 'paypal' &&
    paymentMethod !== 'cod'
  ) {
    res.status(400).json({ error: 'Please select a valid payment method.' });
    return;
  }

  let paymentDetailSummary = 'Cash on Delivery (Pay at doorstep)';
  if (paymentMethod === 'card') {
    const digits = String(paymentDetails?.cardNumber || '').replace(/\D/g, '');
    if (digits.length < 12) {
      res.status(400).json({ error: 'Please enter a valid card number.' });
      return;
    }
    paymentDetailSummary = `Card ending in •••• ${digits.slice(-4)}`;
  } else if (paymentMethod === 'upi') {
    const upiId = String(paymentDetails?.upiId || '').trim();
    if (!upiId.includes('@')) {
      res.status(400).json({ error: 'Please enter a valid UPI ID (e.g. name@okaxis).' });
      return;
    }
    paymentDetailSummary = `UPI Instant (${upiId})`;
  } else if (paymentMethod === 'paypal') {
    const walletEmail = String(paymentDetails?.paypalEmail || email).trim();
    if (!walletEmail.includes('@')) {
      res.status(400).json({ error: 'Please confirm your PayPal wallet email.' });
      return;
    }
    paymentDetailSummary = `PayPal Express (${walletEmail})`;
  }

  const verifiedItems: OrderRecord['items'] = [];
  let subtotal = 0;
  let maxLeadDays = 3;

  for (const rawItem of items) {
    const quantity = Math.max(1, Math.min(20, Math.round(Number(rawItem?.quantity) || 1)));
    if (rawItem?.isCustom) {
      const baseProduct =
        CATALOG_PRODUCTS.find((p) => p.id === rawItem.baseProductId) ?? CATALOG_PRODUCTS[0];
      const tier =
        CUSTOMIZATION_TIERS.find((t) => t.id === rawItem.tierId) ?? CUSTOMIZATION_TIERS[1];
      const pct = Math.max(10, Math.min(100, Number(rawItem.customizationPct) || 50));
      const scaleFactor = 1 + (pct / 100) * (tier.multiplier - 1);
      const unitPrice = Math.round(baseProduct.price * scaleFactor);
      subtotal += unitPrice * quantity;
      maxLeadDays = Math.max(maxLeadDays, tier.baseLeadDays);
      verifiedItems.push({
        title: `Custom: ${String(rawItem.title || baseProduct.name).slice(0, 80)}`,
        quantity,
        unitPrice,
        variantLabel: `${tier.label} · ${pct}% custom`,
        isCustom: true,
      });
    } else {
      const product = CATALOG_PRODUCTS.find((p) => p.id === rawItem?.productId);
      if (!product) {
        res.status(400).json({ error: 'One or more items in your bag could not be verified.' });
        return;
      }
      const sizeText = String(rawItem?.size || '');
      const sizeUpcharge = sizeText.includes('+₹250')
        ? 250
        : sizeText.includes('+₹60')
        ? 60
        : 0;
      const unitPrice = product.price + sizeUpcharge;
      subtotal += unitPrice * quantity;
      maxLeadDays = Math.max(maxLeadDays, product.leadTimeDays);
      verifiedItems.push({
        title: product.name,
        quantity,
        unitPrice,
        variantLabel: `${String(rawItem?.colorway || product.colorways[0].name).slice(0, 40)} · ${sizeText.slice(0, 40) || product.sizes[0]}`,
        isCustom: false,
      });
    }
  }

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const orderNumber = `PT-${Math.floor(1040 + Math.random() * 8900)}`;

  const order: OrderRecord = {
    orderId: orderNumber,
    createdAt: new Date().toISOString(),
    status: `Order #${orderNumber} Confirmed — Preparing Shipment`,
    customer: {
      fullName,
      email,
      phone,
      address,
      city,
      postalCode,
    },
    paymentMethod,
    paymentDetailSummary,
    items: verifiedItems,
    subtotal,
    shippingFee,
    total,
    estimatedDispatch: `${maxLeadDays}–${maxLeadDays + 2} business days`,
  };

  ordersStore.unshift(order);
  res.status(201).json(order);
});

// Enquiry form API
app.post('/api/enquiries', (req, res) => {
  const { name, email, enquiryType, preferredContact, message } = req.body ?? {};
  const cleanName = typeof name === 'string' ? name.trim().slice(0, 80) : '';
  const cleanEmail = typeof email === 'string' ? email.trim().slice(0, 120) : '';
  const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 1200) : '';

  if (!cleanName || !cleanEmail.includes('@') || !cleanMessage) {
    res.status(400).json({ error: 'Please include your name, valid email, and enquiry details.' });
    return;
  }

  const ticketId = `ENQ-${Math.floor(200 + Math.random() * 799)}`;
  const record: EnquiryRecord = {
    ticketId,
    createdAt: new Date().toISOString(),
    name: cleanName,
    email: cleanEmail,
    enquiryType: typeof enquiryType === 'string' ? enquiryType.slice(0, 60) : 'General Question',
    preferredContact:
      typeof preferredContact === 'string' ? preferredContact.slice(0, 40) : 'Email',
    message: cleanMessage,
  };
  enquiriesStore.unshift(record);

  res.status(201).json({
    ticketId,
    message: `Thank you, ${cleanName}. Our crochet studio received your note (${ticketId}) and will reply within 24 hours.`,
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pink Threads server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
