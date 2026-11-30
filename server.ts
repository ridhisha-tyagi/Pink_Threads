import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getReviewsPayload,
  submitEnquiry,
  submitOrder,
  submitReview,
} from './src/server/apiHandler.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.NODE_ENV === 'production' ? Number(process.env.PORT) || 3000 : 3000;

app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Reviews API
app.get('/api/reviews', (_req, res) => {
  const result = getReviewsPayload();
  res.status(result.status).json(result.body);
});

app.post('/api/reviews', (req, res) => {
  const result = submitReview(req.body);
  res.status(result.status).json(result.body);
});

// Secure Order Checkout API (recalculates prices server-side)
app.post('/api/orders', (req, res) => {
  const result = submitOrder(req.body);
  res.status(result.status).json(result.body);
});

// Enquiry form API
app.post('/api/enquiries', (req, res) => {
  const result = submitEnquiry(req.body);
  res.status(result.status).json(result.body);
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
