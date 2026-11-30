// Cloudflare Worker: tài khoản bằng email (mã OTP), đơn hàng chuyển khoản
// do admin duyệt, và tải file sheet/ebook theo quyền đã được cấp.

const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const OTP_MAX_PER_EMAIL_HOUR = 5;
const OTP_MAX_PER_IP_HOUR = 20;
const SESSION_TTL_MS = 30 * 24 * 3600 * 1000;
const MAX_ITEMS_PER_ORDER = 20;
const MAX_PENDING_ORDERS = 5;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const EBOOK_RE = /^tap-([1-9]|1[0-4])$/;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const ORDER_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

// ---------- tiện ích ----------
const enc = new TextEncoder();
function hex(buf) { return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""); }
async function sha256(s) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
function randHex(n) { return hex(crypto.getRandomValues(new Uint8Array(n))); }
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function randomDigits(n) {
  let out = "";
  while (out.length < n) {
    const v = crypto.getRandomValues(new Uint32Array(1))[0];
    if (v < 4294000000) out += String(v % 10);
  }
  return out;
}
function orderCode() {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return "BNS" + [...b].map((x) => ORDER_ALPHABET[x % ORDER_ALPHABET.length]).join("");
}
function normEmail(v) {
  const e = String(v || "").trim().toLowerCase();
  if (e.length > 254 || !EMAIL_RE.test(e)) throw new HttpError(400, "Email không hợp lệ.");
  return e;
}
function adminList(env) {
  return String(env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
}
function isAdmin(env, email) { return adminList(env).includes(email); }
function price(env, kind) {
  const n = Number(kind === "ebook" ? env.EBOOK_PRICE : env.SHEET_PRICE);
  if (!Number.isInteger(n) || n <= 0) throw new HttpError(500, "Chưa cấu hình giá.");
  return n;
}
// Sheet bán theo từng giọng: id = "<slug>-<giọng>" (vd "13-jours-en-france-am"),
// bài không chia giọng dùng id = "<slug>". File R2: sheets/<id>.pdf.
function fileKey(kind, id) { return (kind === "ebook" ? "ebooks/" : "sheets/") + id + ".pdf"; }
function validItem(kind, id) {
  if (kind === "sheet") return typeof id === "string" && SLUG_RE.test(id);
  if (kind === "ebook") return typeof id === "string" && EBOOK_RE.test(id);
  return false;
}

// ---------- CORS / phản hồi ----------
function corsHeaders(env, req) {
  const origin = req.headers.get("Origin");
  const h = { Vary: "Origin" };
  if (origin && origin === env.ALLOWED_ORIGIN) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Credentials"] = "true";
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}
function json(env, req, data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...corsHeaders(env, req), ...extra },
  });
}
async function readJson(req) {
  const ct = req.headers.get("Content-Type") || "";
  if (!ct.includes("application/json")) throw new HttpError(415, "Cần Content-Type: application/json.");
  try { return await req.json(); } catch { throw new HttpError(400, "JSON không hợp lệ."); }
}
function cookieOf(req, name) {
  const raw = req.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}
function sessionCookie(env, value, maxAgeSec) {
  let c = `bns_session=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSec}`;
  if (env.COOKIE_DOMAIN) c += `; Domain=${env.COOKIE_DOMAIN}`;
  return c;
}
// Chặn CSRF: yêu cầu ghi chỉ chấp nhận từ đúng origin của website.
function checkOrigin(env, req) {
  if (req.method === "GET" || req.method === "OPTIONS") return;
  if (req.headers.get("Origin") !== env.ALLOWED_ORIGIN) throw new HttpError(403, "Origin không được phép.");
}

// ---------- gửi email ----------
async function sendMail(env, to, subject, text) {
  if (env.EMAIL && typeof env.EMAIL.send === "function") {
    await env.EMAIL.send({ from: env.MAIL_FROM, to, subject, text });
    return true;
  }
  return false;
}

// ---------- phiên đăng nhập ----------
async function currentUser(env, req) {
  const token = cookieOf(req, "bns_session");
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const row = await env.DB.prepare("SELECT email, expires_at FROM sessions WHERE token_hash = ?")
    .bind(await sha256(token)).first();
  if (!row || row.expires_at < Date.now()) return null;
  return row.email;
}
async function requireUser(env, req) {
  const email = await currentUser(env, req);
  if (!email) throw new HttpError(401, "Bạn cần đăng nhập.");
  return email;
}
async function requireAdmin(env, req) {
  const email = await requireUser(env, req);
  if (!isAdmin(env, email)) throw new HttpError(403, "Chỉ dành cho admin.");
  return email;
}

// ---------- xác thực ----------
async function authRequest(env, req) {
  const body = await readJson(req);
  const email = normEmail(body.email);
  const ip = req.headers.get("CF-Connecting-IP") || "unknown";
  const since = Date.now() - 3600 * 1000;
  const byEmail = await env.DB.prepare("SELECT COUNT(*) AS n FROM otps WHERE email = ? AND created_at > ?").bind(email, since).first();
  const byIp = await env.DB.prepare("SELECT COUNT(*) AS n FROM otps WHERE ip = ? AND created_at > ?").bind(ip, since).first();
  if (byEmail.n >= OTP_MAX_PER_EMAIL_HOUR || byIp.n >= OTP_MAX_PER_IP_HOUR) {
    throw new HttpError(429, "Bạn yêu cầu mã quá nhiều lần. Hãy thử lại sau ít phút.");
  }
  const code = randomDigits(6);
  const now = Date.now();
  await env.DB.prepare("INSERT INTO otps (email, ip, code_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)")
    .bind(email, ip, await sha256(`${email}:${code}:${env.OTP_PEPPER || ""}`), now + OTP_TTL_MS, now).run();
  let sent;
  try {
    sent = await sendMail(env, email, "Mã đăng nhập Bùi Ngọc Sơn",
      `Mã đăng nhập của bạn là: ${code}\nMã có hiệu lực trong 10 phút. Nếu bạn không yêu cầu, hãy bỏ qua email này.`);
  } catch (e) {
    console.error("sendMail failed:", e && e.message);
    throw new HttpError(503, "Hiện chưa gửi được email. Vui lòng thử lại sau hoặc liên hệ 0987301819.");
  }
  const out = { ok: true };
  if (!sent) {
    if (env.DEV_ECHO_OTP === "1") out.devCode = code; // chỉ dùng khi phát triển cục bộ
    else throw new HttpError(503, "Chưa cấu hình gửi email.");
  }
  return json(env, req, out);
}

async function authVerify(env, req) {
  const body = await readJson(req);
  const email = normEmail(body.email);
  const code = String(body.code || "").trim();
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, "Mã gồm 6 chữ số.");
  const row = await env.DB.prepare(
    "SELECT id, code_hash, attempts FROM otps WHERE email = ? AND expires_at > ? ORDER BY id DESC LIMIT 1"
  ).bind(email, Date.now()).first();
  if (!row || row.attempts >= OTP_MAX_ATTEMPTS) throw new HttpError(400, "Mã không đúng hoặc đã hết hạn.");
  const expected = await sha256(`${email}:${code}:${env.OTP_PEPPER || ""}`);
  if (!safeEqual(expected, row.code_hash)) {
    await env.DB.prepare("UPDATE otps SET attempts = attempts + 1 WHERE id = ?").bind(row.id).run();
    throw new HttpError(400, "Mã không đúng hoặc đã hết hạn.");
  }
  // Dùng một lần: xóa mọi mã của email này.
  await env.DB.prepare("DELETE FROM otps WHERE email = ?").bind(email).run();
  const now = Date.now();
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(now).run();
  const token = randHex(32);
  await env.DB.prepare("INSERT INTO sessions (token_hash, email, expires_at, created_at) VALUES (?, ?, ?, ?)")
    .bind(await sha256(token), email, now + SESSION_TTL_MS, now).run();
  return json(env, req, { ok: true, email, isAdmin: isAdmin(env, email) }, 200,
    { "Set-Cookie": sessionCookie(env, token, SESSION_TTL_MS / 1000) });
}

async function authLogout(env, req) {
  const token = cookieOf(req, "bns_session");
  if (token && /^[0-9a-f]{64}$/.test(token)) {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
  }
  return json(env, req, { ok: true }, 200, { "Set-Cookie": sessionCookie(env, "", 0) });
}

// ---------- tài khoản / thư viện ----------
async function me(env, req) {
  const email = await currentUser(env, req);
  if (!email) return json(env, req, { loggedIn: false });
  const owned = await env.DB.prepare("SELECT kind, item_id FROM entitlements WHERE email = ? ORDER BY granted_at DESC").bind(email).all();
  const orders = await env.DB.prepare("SELECT id, amount, status, created_at FROM orders WHERE email = ? ORDER BY created_at DESC LIMIT 50").bind(email).all();
  return json(env, req, {
    loggedIn: true, email, isAdmin: isAdmin(env, email),
    payment: { bank: env.BANK_NAME, account: env.BANK_ACCOUNT, holder: env.BANK_HOLDER },
    owned: owned.results.map((r) => ({ kind: r.kind, id: r.item_id })),
    orders: orders.results,
  });
}

// ---------- đơn hàng ----------
async function createOrder(env, req) {
  const email = await requireUser(env, req);
  const body = await readJson(req);
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > MAX_ITEMS_PER_ORDER) {
    throw new HttpError(400, `Chọn từ 1 đến ${MAX_ITEMS_PER_ORDER} mục.`);
  }
  const seen = new Set();
  const items = [];
  for (const it of body.items) {
    if (!it || !validItem(it.kind, it.id)) throw new HttpError(400, "Mục mua không hợp lệ.");
    const k = it.kind + "/" + it.id;
    if (!seen.has(k)) { seen.add(k); items.push({ kind: it.kind, id: it.id }); }
  }
  const pending = await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE email = ? AND status = 'pending'").bind(email).first();
  if (pending.n >= MAX_PENDING_ORDERS) throw new HttpError(429, "Bạn đang có quá nhiều đơn chờ duyệt.");

  const fresh = [];
  for (const it of items) {
    const has = await env.DB.prepare("SELECT 1 AS x FROM entitlements WHERE email = ? AND kind = ? AND item_id = ?").bind(email, it.kind, it.id).first();
    if (has) continue;
    if (env.REQUIRE_FILE !== "0") {
      if (!env.FILES) throw new HttpError(503, "Kho file chưa sẵn sàng. Vui lòng thử lại sau.");
      const head = await env.FILES.head(fileKey(it.kind, it.id));
      if (!head) throw new HttpError(404, `Hiện chưa có file cho "${it.id}".`);
    }
    fresh.push(it);
  }
  if (fresh.length === 0) throw new HttpError(409, "Bạn đã sở hữu tất cả mục này.");

  const amount = fresh.reduce((s, it) => s + price(env, it.kind), 0);
  const id = orderCode();
  const now = Date.now();
  await env.DB.batch([
    env.DB.prepare("INSERT INTO orders (id, email, amount, status, created_at) VALUES (?, ?, ?, 'pending', ?)").bind(id, email, amount, now),
    ...fresh.map((it) => env.DB.prepare("INSERT INTO order_items (order_id, kind, item_id) VALUES (?, ?, ?)").bind(id, it.kind, it.id)),
  ]);
  const admins = adminList(env);
  if (admins.length) {
    try { await sendMail(env, admins[0], `Đơn mới ${id}`, `${email} đặt ${fresh.length} mục, ${amount} VND. Vào tài khoản admin để duyệt sau khi nhận tiền.`); } catch { /* bỏ qua */ }
  }
  return json(env, req, {
    ok: true, order: { id, amount, status: "pending", items: fresh },
    payment: {
      bank: env.BANK_NAME, account: env.BANK_ACCOUNT, holder: env.BANK_HOLDER,
      amount, memo: id,
    },
  }, 201);
}

async function orderItems(env, orderId) {
  const r = await env.DB.prepare("SELECT kind, item_id FROM order_items WHERE order_id = ?").bind(orderId).all();
  return r.results.map((x) => ({ kind: x.kind, id: x.item_id }));
}

async function myOrder(env, req, id) {
  const email = await requireUser(env, req);
  const o = await env.DB.prepare("SELECT id, amount, status, created_at FROM orders WHERE id = ? AND email = ?").bind(id, email).first();
  if (!o) throw new HttpError(404, "Không tìm thấy đơn.");
  return json(env, req, { order: { ...o, items: await orderItems(env, id) } });
}

// ---------- admin ----------
async function adminOrders(env, req, url) {
  await requireAdmin(env, req);
  const status = url.searchParams.get("status") || "pending";
  if (!["pending", "paid", "rejected"].includes(status)) throw new HttpError(400, "Trạng thái không hợp lệ.");
  const r = await env.DB.prepare("SELECT id, email, amount, status, created_at FROM orders WHERE status = ? ORDER BY created_at DESC LIMIT 100").bind(status).all();
  const orders = [];
  for (const o of r.results) orders.push({ ...o, items: await orderItems(env, o.id) });
  return json(env, req, { orders });
}

async function adminDecide(env, req, id, approve) {
  const admin = await requireAdmin(env, req);
  const o = await env.DB.prepare("SELECT id, email, status FROM orders WHERE id = ?").bind(id).first();
  if (!o) throw new HttpError(404, "Không tìm thấy đơn.");
  if (o.status !== "pending") throw new HttpError(409, "Đơn này đã được xử lý.");
  const now = Date.now();
  if (approve) {
    const items = await orderItems(env, id);
    await env.DB.batch([
      env.DB.prepare("UPDATE orders SET status = 'paid', decided_at = ? WHERE id = ? AND status = 'pending'").bind(now, id),
      ...items.map((it) => env.DB.prepare("INSERT OR IGNORE INTO entitlements (email, kind, item_id, order_id, granted_at) VALUES (?, ?, ?, ?, ?)").bind(o.email, it.kind, it.id, id, now)),
    ]);
    try { await sendMail(env, o.email, `Đơn ${id} đã được xác nhận`, "Cảm ơn bạn! Đăng nhập website để tải sheet/ebook trong mục Thư viện của tôi."); } catch { /* bỏ qua */ }
  } else {
    await env.DB.prepare("UPDATE orders SET status = 'rejected', decided_at = ? WHERE id = ? AND status = 'pending'").bind(now, id).run();
  }
  return json(env, req, { ok: true, id, status: approve ? "paid" : "rejected", by: admin });
}

// ---------- tải file ----------
async function download(env, req, kind, id) {
  const email = await requireUser(env, req);
  if (!validItem(kind, id)) throw new HttpError(400, "Mục không hợp lệ.");
  const has = await env.DB.prepare("SELECT 1 AS x FROM entitlements WHERE email = ? AND kind = ? AND item_id = ?").bind(email, kind, id).first();
  if (!has) throw new HttpError(403, "Bạn chưa sở hữu mục này.");
  if (!env.FILES) throw new HttpError(503, "Kho file chưa sẵn sàng. Vui lòng thử lại sau.");
  const obj = await env.FILES.get(fileKey(kind, id));
  if (!obj) throw new HttpError(404, "File chưa được tải lên. Vui lòng liên hệ trợ giảng.");
  return new Response(obj.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${id}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      ...corsHeaders(env, req),
    },
  });
}

// ---------- điều phối ----------
export default {
  async fetch(req, env) {
    try {
      if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(env, req) });
      checkOrigin(env, req);
      const url = new URL(req.url);
      const p = url.pathname.replace(/\/+$/, "");
      const m = req.method;
      let g;
      if (m === "POST" && p === "/api/auth/request") return await authRequest(env, req);
      if (m === "POST" && p === "/api/auth/verify") return await authVerify(env, req);
      if (m === "POST" && p === "/api/auth/logout") return await authLogout(env, req);
      if (m === "GET" && p === "/api/me") return await me(env, req);
      if (m === "POST" && p === "/api/orders") return await createOrder(env, req);
      if (m === "GET" && (g = p.match(/^\/api\/orders\/(BNS[A-Z0-9]{6})$/))) return await myOrder(env, req, g[1]);
      if (m === "GET" && p === "/api/admin/orders") return await adminOrders(env, req, url);
      if (m === "POST" && (g = p.match(/^\/api\/admin\/orders\/(BNS[A-Z0-9]{6})\/(approve|reject)$/))) return await adminDecide(env, req, g[1], g[2] === "approve");
      if (m === "GET" && (g = p.match(/^\/api\/download\/(sheet|ebook)\/([a-z0-9-]+)$/))) return await download(env, req, g[1], g[2]);
      throw new HttpError(404, "Không tìm thấy.");
    } catch (e) {
      if (e instanceof HttpError) return json(env, req, { error: e.message }, e.status);
      console.error(e);
      return json(env, req, { error: "Lỗi máy chủ." }, 500);
    }
  },
};
