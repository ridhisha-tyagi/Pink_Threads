-- Pink Threads Cloudflare D1 Schema
-- Run locally:  npx wrangler d1 execute pink-threads-db --local --file=./schema.sql
-- Run remotely: npx wrangler d1 execute pink-threads-db --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS reviews (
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
);

CREATE TABLE IF NOT EXISTS orders (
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
);

CREATE TABLE IF NOT EXISTS enquiries (
  ticket_id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  enquiry_type TEXT NOT NULL,
  preferred_contact TEXT NOT NULL,
  message TEXT NOT NULL
);
