-- Cơ sở dữ liệu D1 cho tài khoản, đơn hàng và quyền tải.
CREATE TABLE IF NOT EXISTS otps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  ip TEXT,
  code_hash TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_otps_email ON otps(email, created_at);
CREATE INDEX IF NOT EXISTS idx_otps_ip ON otps(ip, created_at);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | paid | rejected
  created_at INTEGER NOT NULL,
  decided_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email, created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status, created_at);

CREATE TABLE IF NOT EXISTS order_items (
  order_id TEXT NOT NULL,
  kind TEXT NOT NULL,      -- sheet | ebook
  item_id TEXT NOT NULL,   -- slug sheet hoặc tap-1..tap-14
  PRIMARY KEY (order_id, kind, item_id)
);

CREATE TABLE IF NOT EXISTS entitlements (
  email TEXT NOT NULL,
  kind TEXT NOT NULL,
  item_id TEXT NOT NULL,
  order_id TEXT NOT NULL,
  granted_at INTEGER NOT NULL,
  PRIMARY KEY (email, kind, item_id)
);

-- Giao dịch tiền vào nhận từ webhook SePay (id = id giao dịch SePay, chống trùng).
CREATE TABLE IF NOT EXISTS sepay_transactions (
  id INTEGER PRIMARY KEY,
  order_id TEXT,
  amount INTEGER NOT NULL,
  content TEXT,
  reference TEXT,
  received_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sepay_order ON sepay_transactions(order_id);
