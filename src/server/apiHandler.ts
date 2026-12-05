import {
  CATALOG_PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  INITIAL_REVIEWS,
  STANDARD_SHIPPING_FEE,
  type ProductCategory,
  type Review,
} from '../data/catalog';

const reviewsStore: Review[] = [...INITIAL_REVIEWS];

export interface OrderItemRecord {
  title: string;
  quantity: number;
  unitPrice: number;
  variantLabel: string;
  customNotes?: string;
  referencePhotoName?: string;
  referencePhotoDataUrl?: string;
}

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
  items: OrderItemRecord[];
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

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  run(): Promise<unknown>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface ApiRuntimeEnv {
  DB?: D1DatabaseLike;
  RESEND_API_KEY?: string;
  OWNER_EMAIL?: string;
  RESEND_FROM_EMAIL?: string;
  NOTIFICATION_WEBHOOK_URL?: string;
  ADMIN_TOKEN?: string;
  waitUntil?: (promise: Promise<unknown>) => void;
}

export interface ApiResult {
  status: number;
  body: unknown;
}

let schemaInitialized = false;

async function ensureD1Schema(db: D1DatabaseLike): Promise<void> {
  if (schemaInitialized) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        author TEXT NOT NULL,
        location TEXT NOT NULL,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        category TEXT NOT NULL,
        rating INTEGER NOT NULL,
        date_label TEXT NOT NULL,
        title TEXT NOT NULL,
        comment TEXT NOT NULL,
        verified INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL
      )`
    )
    .run();
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS orders (
        order_id TEXT PRIMARY KEY,
        created_at TEXT NOT NULL,
        status TEXT NOT NULL,
        customer_json TEXT NOT NULL,
        payment_method TEXT NOT NULL,
        payment_detail_summary TEXT NOT NULL,
        items_json TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        shipping_fee INTEGER NOT NULL,
        total INTEGER NOT NULL,
        estimated_dispatch TEXT NOT NULL
      )`
    )
    .run();
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS enquiries (
        ticket_id TEXT PRIMARY KEY,
        created_at TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        enquiry_type TEXT NOT NULL,
        preferred_contact TEXT NOT NULL,
        message TEXT NOT NULL
      )`
    )
    .run();
  schemaInitialized = true;
}

function getProcessEnvVar(key: string): string | undefined {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env[key];
    }
  } catch {
    // Ignore in browser/edge environments without process
  }
  return undefined;
}

function readEnv(env: ApiRuntimeEnv | undefined, key: keyof Omit<ApiRuntimeEnv, 'DB' | 'waitUntil'>): string | undefined {
  const val = env?.[key] ?? getProcessEnvVar(key);
  return typeof val === 'string' && val.trim() ? val.trim() : undefined;
}

async function notifyOwner(
  env: ApiRuntimeEnv | undefined,
  subject: string,
  textSummary: string,
  webhookPayload: Record<string, unknown>
): Promise<void> {
  const tasks: Promise<unknown>[] = [];

  const webhookUrl = readEnv(env, 'NOTIFICATION_WEBHOOK_URL');
  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          content: `**${subject}**\n${textSummary}`,
          ...webhookPayload,
        }),
      }).catch(() => undefined)
    );
  }

  const resendKey = readEnv(env, 'RESEND_API_KEY');
  const ownerEmail = readEnv(env, 'OWNER_EMAIL');
  if (resendKey && ownerEmail) {
    const fromEmail = readEnv(env, 'RESEND_FROM_EMAIL') || 'Pink Threads <onboarding@resend.dev>';
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${resendKey}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [ownerEmail],
          subject,
          text: textSummary,
        }),
      }).catch(() => undefined)
    );
  }

  if (tasks.length === 0) return;

  const combined = Promise.allSettled(tasks);
  if (env?.waitUntil) {
    env.waitUntil(combined);
  } else {
    await combined;
  }
}

export async function getReviewsPayload(env?: ApiRuntimeEnv): Promise<ApiResult> {
  if (env?.DB) {
    try {
      await ensureD1Schema(env.DB);
      const res = await env.DB.prepare(
        'SELECT id, author, location, product_id, product_name, category, rating, date_label, title, comment, verified FROM reviews ORDER BY created_at DESC LIMIT 100'
      ).all<{
        id: string;
        author: string;
        location: string;
        product_id: string;
        product_name: string;
        category: ProductCategory;
        rating: number;
        date_label: string;
        title: string;
        comment: string;
        verified: number;
      }>();
      const dbReviews: Review[] = (res.results ?? []).map((row) => ({
        id: row.id,
        author: row.author,
        location: row.location,
        productId: row.product_id,
        productName: row.product_name,
        category: row.category,
        rating: row.rating,
        date: row.date_label,
        title: row.title,
        comment: row.comment,
        verified: Boolean(row.verified),
      }));
      return { status: 200, body: { reviews: [...dbReviews, ...INITIAL_REVIEWS] } };
    } catch {
      // Fall back to curated reviews if DB query fails
    }
  }
  return { status: 200, body: { reviews: reviewsStore } };
}

export async function submitReview(
  payload: Record<string, unknown> | null | undefined,
  env?: ApiRuntimeEnv
): Promise<ApiResult> {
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

  const createdAt = new Date().toISOString();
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

  if (env?.DB) {
    await ensureD1Schema(env.DB);
    await env.DB.prepare(
      `INSERT INTO reviews (id, author, location, product_id, product_name, category, rating, date_label, title, comment, verified, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`
    )
      .bind(
        newReview.id,
        newReview.author,
        newReview.location,
        newReview.productId,
        newReview.productName,
        newReview.category,
        newReview.rating,
        newReview.date,
        newReview.title,
        newReview.comment,
        createdAt
      )
      .run();
  } else {
    reviewsStore.unshift(newReview);
  }

  return { status: 201, body: { review: newReview } };
}

export async function submitOrder(
  payload: Record<string, unknown> | null | undefined,
  env?: ApiRuntimeEnv
): Promise<ApiResult> {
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

  const verifiedItems: OrderItemRecord[] = [];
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

    const customNotes =
      typeof rawItem?.customNotes === 'string' && rawItem.customNotes.trim()
        ? rawItem.customNotes.trim().slice(0, 400)
        : undefined;
    const referencePhotoName =
      typeof rawItem?.referencePhotoName === 'string' && rawItem.referencePhotoName.trim()
        ? rawItem.referencePhotoName.trim().slice(0, 120)
        : undefined;
    const rawPhotoUrl =
      typeof rawItem?.referencePhotoDataUrl === 'string' ? rawItem.referencePhotoDataUrl : '';
    const referencePhotoDataUrl =
      rawPhotoUrl.startsWith('data:image/') && rawPhotoUrl.length <= 450_000
        ? rawPhotoUrl
        : undefined;

    if (product.requiresPhotoUpload && !referencePhotoName && !referencePhotoDataUrl) {
      return {
        status: 400,
        body: { error: `${product.name} requires a reference photo of your dog.` },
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
      ...(customNotes ? { customNotes } : {}),
      ...(referencePhotoName ? { referencePhotoName } : {}),
      ...(referencePhotoDataUrl ? { referencePhotoDataUrl } : {}),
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

  if (env?.DB) {
    await ensureD1Schema(env.DB);
    await env.DB.prepare(
      `INSERT INTO orders (order_id, created_at, status, customer_json, payment_method, payment_detail_summary, items_json, subtotal, shipping_fee, total, estimated_dispatch)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        order.orderId,
        order.createdAt,
        order.status,
        JSON.stringify(order.customer),
        order.paymentMethod,
        order.paymentDetailSummary,
        JSON.stringify(order.items),
        order.subtotal,
        order.shippingFee,
        order.total,
        order.estimatedDispatch
      )
      .run();
  } else {
    ordersStore.unshift(order);
  }

  const itemSummaryLines = verifiedItems
    .map(
      (i) =>
        `- ${i.quantity}x ${i.title} (${i.variantLabel}) — ₹${i.unitPrice * i.quantity}${
          i.customNotes ? ` | Note: ${i.customNotes}` : ''
        }${i.referencePhotoName ? ` | Photo: ${i.referencePhotoName}` : ''}`
    )
    .join('\n');

  await notifyOwner(
    env,
    `New Pink Threads Order ${order.orderId} (₹${order.total})`,
    `Customer: ${fullName} (${phone}, ${email})\nAddress: ${address}, ${city} ${postalCode}\nPayment: ${paymentDetailSummary}\nItems:\n${itemSummaryLines}\nSubtotal: ₹${subtotal} | Delivery: ₹${shippingFee} | Total: ₹${total}`,
    { type: 'order', order }
  );

  return { status: 201, body: order };
}

export async function submitEnquiry(
  payload: Record<string, unknown> | null | undefined,
  env?: ApiRuntimeEnv
): Promise<ApiResult> {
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

  if (env?.DB) {
    await ensureD1Schema(env.DB);
    await env.DB.prepare(
      `INSERT INTO enquiries (ticket_id, created_at, name, email, enquiry_type, preferred_contact, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        record.ticketId,
        record.createdAt,
        record.name,
        record.email,
        record.enquiryType,
        record.preferredContact,
        record.message
      )
      .run();
  } else {
    enquiriesStore.unshift(record);
  }

  await notifyOwner(
    env,
    `New Studio Enquiry ${record.ticketId} from ${record.name}`,
    `Topic: ${record.enquiryType}\nFrom: ${record.name} (${record.email}, prefers ${record.preferredContact})\nMessage:\n${record.message}`,
    { type: 'enquiry', enquiry: record }
  );

  return {
    status: 201,
    body: {
      ticketId,
      message: `Thank you, ${cleanName}. Our crochet studio received your note (${ticketId}) and will reply within 24 hours.`,
    },
  };
}

async function getAdminSummary(request: Request, env?: ApiRuntimeEnv): Promise<ApiResult> {
  const expectedToken = readEnv(env, 'ADMIN_TOKEN');
  if (!expectedToken) {
    return {
      status: 403,
      body: { error: 'ADMIN_TOKEN is not configured on this environment.' },
    };
  }

  const authHeader = request.headers.get('authorization') || '';
  const provided = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!provided || provided !== expectedToken) {
    return { status: 401, body: { error: 'Unauthorized' } };
  }

  if (env?.DB) {
    await ensureD1Schema(env.DB);
    const [ordersRes, enquiriesRes] = await Promise.all([
      env.DB.prepare(
        'SELECT order_id, created_at, status, customer_json, payment_method, payment_detail_summary, items_json, subtotal, shipping_fee, total, estimated_dispatch FROM orders ORDER BY created_at DESC LIMIT 50'
      ).all<{
        order_id: string;
        created_at: string;
        status: string;
        customer_json: string;
        payment_method: 'card' | 'upi' | 'paypal' | 'cod';
        payment_detail_summary: string;
        items_json: string;
        subtotal: number;
        shipping_fee: number;
        total: number;
        estimated_dispatch: string;
      }>(),
      env.DB.prepare(
        'SELECT ticket_id, created_at, name, email, enquiry_type, preferred_contact, message FROM enquiries ORDER BY created_at DESC LIMIT 50'
      ).all<{
        ticket_id: string;
        created_at: string;
        name: string;
        email: string;
        enquiry_type: string;
        preferred_contact: string;
        message: string;
      }>(),
    ]);

    const orders: OrderRecord[] = (ordersRes.results ?? []).map((row) => ({
      orderId: row.order_id,
      createdAt: row.created_at,
      status: row.status,
      customer: JSON.parse(row.customer_json),
      paymentMethod: row.payment_method,
      paymentDetailSummary: row.payment_detail_summary,
      items: JSON.parse(row.items_json),
      subtotal: row.subtotal,
      shippingFee: row.shipping_fee,
      total: row.total,
      estimatedDispatch: row.estimated_dispatch,
    }));

    const enquiries: EnquiryRecord[] = (enquiriesRes.results ?? []).map((row) => ({
      ticketId: row.ticket_id,
      createdAt: row.created_at,
      name: row.name,
      email: row.email,
      enquiryType: row.enquiry_type,
      preferredContact: row.preferred_contact,
      message: row.message,
    }));

    return { status: 200, body: { storage: 'd1', orders, enquiries } };
  }

  return {
    status: 200,
    body: { storage: 'memory', orders: ordersStore, enquiries: enquiriesStore },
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

export async function handleApiRequest(request: Request, env?: ApiRuntimeEnv): Promise<Response> {
  const { pathname } = new URL(request.url);
  const method = request.method.toUpperCase();

  if (pathname === '/api/health' && method === 'GET') {
    return jsonResponse({
      status: 200,
      body: { ok: true, storage: env?.DB ? 'd1' : 'memory' },
    });
  }

  if (pathname === '/api/reviews') {
    if (method === 'GET') {
      return jsonResponse(await getReviewsPayload(env));
    }
    if (method === 'POST') {
      return jsonResponse(await submitReview(await parseJsonBody(request), env));
    }
  }

  if (pathname === '/api/orders' && method === 'POST') {
    return jsonResponse(await submitOrder(await parseJsonBody(request), env));
  }

  if (pathname === '/api/enquiries' && method === 'POST') {
    return jsonResponse(await submitEnquiry(await parseJsonBody(request), env));
  }

  if (pathname === '/api/admin/summary' && method === 'GET') {
    return jsonResponse(await getAdminSummary(request, env));
  }

  return jsonResponse({ status: 404, body: { error: 'Not found' } });
}
