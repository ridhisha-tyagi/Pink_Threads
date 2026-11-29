import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  CATALOG_PRODUCTS,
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

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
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
    const product = CATALOG_PRODUCTS.find((p) => p.id === rawItem?.productId);
    if (!product) {
      res.status(400).json({ error: 'One or more items in your bag could not be verified.' });
      return;
    }
    const sizeText = String(rawItem?.size || '');
    const matchedSize = product.sizes.find((s) => s === sizeText) ?? product.sizes[0] ?? '';
    const upchargeMatch = matchedSize.match(/\+₹(\d+)/);
    const sizeUpcharge = upchargeMatch ? Number(upchargeMatch[1]) : 0;
    const unitPrice = product.price + sizeUpcharge;
    subtotal += unitPrice * quantity;
    maxLeadDays = Math.max(maxLeadDays, product.leadTimeDays);
    verifiedItems.push({
      title: product.name,
      quantity,
      unitPrice,
      variantLabel: `${String(rawItem?.colorway || product.colorways[0].name).slice(0, 40)} · ${matchedSize.slice(0, 40)}`,
      isCustom: false,
    });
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
