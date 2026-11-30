import {
  CATALOG_PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  INITIAL_REVIEWS,
  STANDARD_SHIPPING_FEE,
  type Review,
} from '../data/catalog';

const reviewsStore: Review[] = [...INITIAL_REVIEWS];

export interface OrderRecord {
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

export interface EnquiryRecord {
  ticketId: string;
  createdAt: string;
  name: string;
  email: string;
  enquiryType: string;
  preferredContact: string;
  message: string;
}

const enquiriesStore: EnquiryRecord[] = [];

export interface ApiResult {
  status: number;
  body: unknown;
}

export function getReviewsPayload(): ApiResult {
  return { status: 200, body: { reviews: reviewsStore } };
}

export function submitReview(payload: Record<string, unknown> | null | undefined): ApiResult {
  const { author, location, productId, rating, title, comment } = payload ?? {};
  const cleanAuthor = typeof author === 'string' ? author.trim().slice(0, 60) : '';
  const cleanTitle = typeof title === 'string' ? title.trim().slice(0, 90) : '';
  const cleanComment = typeof comment === 'string' ? comment.trim().slice(0, 500) : '';
  const cleanLocation =
    typeof location === 'string' ? location.trim().slice(0, 40) : 'Studio Guest';
  const numericRating = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));

  if (!cleanAuthor || !cleanTitle || !cleanComment) {
    return {
      status: 400,
      body: { error: 'Please fill in your name, review headline, and feedback.' },
    };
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
  return { status: 201, body: { review: newReview } };
}

export function submitOrder(payload: Record<string, unknown> | null | undefined): ApiResult {
  const { customer, paymentMethod, paymentDetails, items } = (payload ?? {}) as {
    customer?: Record<string, unknown>;
    paymentMethod?: unknown;
    paymentDetails?: Record<string, unknown>;
    items?: Array<Record<string, unknown>>;
  };

  if (!Array.isArray(items) || items.length === 0) {
    return { status: 400, body: { error: 'Your shopping bag is empty.' } };
  }

  const fullName = typeof customer?.fullName === 'string' ? customer.fullName.trim() : '';
  const email = typeof customer?.email === 'string' ? customer.email.trim() : '';
  const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : '';
  const address = typeof customer?.address === 'string' ? customer.address.trim() : '';
  const city = typeof customer?.city === 'string' ? customer.city.trim() : '';
  const postalCode = typeof customer?.postalCode === 'string' ? customer.postalCode.trim() : '';

  if (!fullName || !email.includes('@') || !phone || !address || !city || !postalCode) {
    return {
      status: 400,
      body: { error: 'Please complete all shipping contact and delivery address fields.' },
    };
  }

  if (
    paymentMethod !== 'card' &&
    paymentMethod !== 'upi' &&
    paymentMethod !== 'paypal' &&
    paymentMethod !== 'cod'
  ) {
    return { status: 400, body: { error: 'Please select a valid payment method.' } };
  }

  let paymentDetailSummary = 'Cash on Delivery (Pay at doorstep)';
  if (paymentMethod === 'card') {
    const digits = String(paymentDetails?.cardNumber || '').replace(/\D/g, '');
    if (digits.length < 12) {
      return { status: 400, body: { error: 'Please enter a valid card number.' } };
    }
    paymentDetailSummary = `Card ending in •••• ${digits.slice(-4)}`;
  } else if (paymentMethod === 'upi') {
    const upiRef = String(paymentDetails?.upiId || '').trim();
    const isUpiHandle = upiRef.includes('@') && upiRef.length >= 5;
    const isUtrRef = /^[a-zA-Z0-9-]{8,30}$/.test(upiRef);
    if (!isUpiHandle && !isUtrRef) {
      return {
        status: 400,
        body: {
          error:
            'Please enter a valid UPI ID (e.g. name@okaxis) or your 12-digit GPay / UPI transaction ref (UTR).',
        },
      };
    }
    paymentDetailSummary = isUpiHandle
      ? `UPI / GPay (${upiRef})`
      : `GPay / UPI QR (Ref: ${upiRef})`;
  } else if (paymentMethod === 'paypal') {
    const walletEmail = String(paymentDetails?.paypalEmail || email).trim();
    if (!walletEmail.includes('@')) {
      return { status: 400, body: { error: 'Please confirm your PayPal wallet email.' } };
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
      return {
        status: 400,
        body: { error: 'One or more items in your bag could not be verified.' },
      };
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
  return { status: 201, body: order };
}

export function submitEnquiry(payload: Record<string, unknown> | null | undefined): ApiResult {
  const { name, email, enquiryType, preferredContact, message } = payload ?? {};
  const cleanName = typeof name === 'string' ? name.trim().slice(0, 80) : '';
  const cleanEmail = typeof email === 'string' ? email.trim().slice(0, 120) : '';
  const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 1200) : '';

  if (!cleanName || !cleanEmail.includes('@') || !cleanMessage) {
    return {
      status: 400,
      body: { error: 'Please include your name, valid email, and enquiry details.' },
    };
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

  return {
    status: 201,
    body: {
      ticketId,
      message: `Thank you, ${cleanName}. Our crochet studio received your note (${ticketId}) and will reply within 24 hours.`,
    },
  };
}

function jsonResponse(result: ApiResult): Response {
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function parseJsonBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const parsed = await request.json();
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export async function handleApiRequest(request: Request): Promise<Response> {
  const { pathname } = new URL(request.url);
  const method = request.method.toUpperCase();

  if (pathname === '/api/health' && method === 'GET') {
    return jsonResponse({ status: 200, body: { ok: true } });
  }

  if (pathname === '/api/reviews') {
    if (method === 'GET') {
      return jsonResponse(getReviewsPayload());
    }
    if (method === 'POST') {
      return jsonResponse(submitReview(await parseJsonBody(request)));
    }
  }

  if (pathname === '/api/orders' && method === 'POST') {
    return jsonResponse(submitOrder(await parseJsonBody(request)));
  }

  if (pathname === '/api/enquiries' && method === 'POST') {
    return jsonResponse(submitEnquiry(await parseJsonBody(request)));
  }

  return jsonResponse({ status: 404, body: { error: 'Not found' } });
}
