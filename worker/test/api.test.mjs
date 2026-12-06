import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { makeDB, makeR2 } from "./harness.mjs";

const ORIGIN = "https://guitarbuingocson.vn";
function env(extra = {}) {
  // BANK_ACCOUNT "123" khớp accountNumber trong webhook mẫu
  return {
    DB: makeDB(), FILES: makeR2(["sheets/mong-dep-ngay-xua.pdf", "sheets/ban-khac.pdf", "ebooks/tap-1.pdf"]),
    ALLOWED_ORIGIN: ORIGIN, ADMIN_EMAILS: "admin@example.com", SHEET_PRICE: "48000", EBOOK_PRICE: "260000",
    BANK_NAME: "NH", BANK_ACCOUNT: "123", BANK_HOLDER: "Ten", OTP_PEPPER: "p", DEV_ECHO_OTP: "1", ...extra,
  };
}
async function call(e, method, path, { body, cookie, origin = ORIGIN, ip = "1.1.1.1" } = {}) {
  const headers = { "CF-Connecting-IP": ip };
  if (origin) headers.Origin = origin;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (cookie) headers.Cookie = cookie;
  const r = await worker.fetch(new Request("https://api.guitarbuingocson.vn" + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined }), e);
  const ct = r.headers.get("Content-Type") || "";
  return { status: r.status, headers: r.headers, data: ct.includes("json") ? await r.json() : await r.text() };
}
async function login(e, email, ip) {
  const a = await call(e, "POST", "/api/auth/request", { body: { email }, ip });
  assert.equal(a.status, 200);
  const v = await call(e, "POST", "/api/auth/verify", { body: { email, code: a.data.devCode }, ip });
  assert.equal(v.status, 200);
  return v.headers.get("Set-Cookie").split(";")[0];
}

test("đăng nhập OTP, cookie HttpOnly, /me, đăng xuất", async () => {
  const e = env();
  const a = await call(e, "POST", "/api/auth/request", { body: { email: "A@Test.com" } });
  const v = await call(e, "POST", "/api/auth/verify", { body: { email: "a@test.com", code: a.data.devCode } });
  const sc = v.headers.get("Set-Cookie");
  assert.match(sc, /HttpOnly/); assert.match(sc, /Secure/); assert.match(sc, /SameSite=Lax/);
  const cookie = sc.split(";")[0];
  const m = await call(e, "GET", "/api/me", { cookie });
  assert.equal(m.data.loggedIn, true); assert.equal(m.data.email, "a@test.com"); assert.equal(m.data.isAdmin, false);
  // mã dùng một lần
  const again = await call(e, "POST", "/api/auth/verify", { body: { email: "a@test.com", code: a.data.devCode } });
  assert.equal(again.status, 400);
  await call(e, "POST", "/api/auth/logout", { cookie });
  assert.equal((await call(e, "GET", "/api/me", { cookie })).data.loggedIn, false);
});

test("sai mã quá 5 lần thì khóa mã", async () => {
  const e = env();
  const a = await call(e, "POST", "/api/auth/request", { body: { email: "b@test.com" } });
  const wrong = a.data.devCode === "000000" ? "111111" : "000000";
  for (let i = 0; i < 5; i++) assert.equal((await call(e, "POST", "/api/auth/verify", { body: { email: "b@test.com", code: wrong } })).status, 400);
  assert.equal((await call(e, "POST", "/api/auth/verify", { body: { email: "b@test.com", code: a.data.devCode } })).status, 400);
});

test("giới hạn số lần xin mã và kiểm tra email", async () => {
  const e = env();
  assert.equal((await call(e, "POST", "/api/auth/request", { body: { email: "khong-hop-le" } })).status, 400);
  for (let i = 0; i < 5; i++) assert.equal((await call(e, "POST", "/api/auth/request", { body: { email: "c@test.com" } })).status, 200);
  assert.equal((await call(e, "POST", "/api/auth/request", { body: { email: "c@test.com" } })).status, 429);
});

test("không gửi được email và không bật DEV thì lỗi 503, không lộ mã", async () => {
  const e = env({ DEV_ECHO_OTP: "0" });
  const a = await call(e, "POST", "/api/auth/request", { body: { email: "d@test.com" } });
  assert.equal(a.status, 503); assert.equal(a.data.devCode, undefined);
});

test("gửi email qua binding EMAIL", async () => {
  const sent = [];
  const e = env({ DEV_ECHO_OTP: "0", EMAIL: { send: async (m) => sent.push(m) } });
  const a = await call(e, "POST", "/api/auth/request", { body: { email: "d@test.com" } });
  assert.equal(a.status, 200); assert.equal(a.data.devCode, undefined);
  assert.equal(sent.length, 1); assert.match(sent[0].text, /\d{6}/);
});

test("CSRF: POST từ origin lạ bị chặn; CORS chỉ cho origin của site", async () => {
  const e = env();
  assert.equal((await call(e, "POST", "/api/auth/request", { body: { email: "a@test.com" }, origin: "https://evil.com" })).status, 403);
  assert.equal((await call(e, "POST", "/api/auth/request", { body: { email: "a@test.com" }, origin: null })).status, 403);
  const r = await call(e, "GET", "/api/me", { origin: ORIGIN });
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  const r2 = await call(e, "GET", "/api/me", { origin: "https://evil.com" });
  assert.equal(r2.headers.get("Access-Control-Allow-Origin"), null);
});

test("luồng mua: đặt đơn → chưa tải được → admin duyệt → tải được", async () => {
  const e = env();
  const user = await login(e, "u@test.com", "2.2.2.2");
  const admin = await login(e, "admin@example.com", "3.3.3.3");

  assert.equal((await call(e, "POST", "/api/orders", { body: { items: [{ kind: "sheet", id: "mong-dep-ngay-xua" }] } })).status, 401);
  const o = await call(e, "POST", "/api/orders", { cookie: user, body: { items: [
    { kind: "sheet", id: "mong-dep-ngay-xua" }, { kind: "sheet", id: "mong-dep-ngay-xua" }, { kind: "ebook", id: "tap-1" }] } });
  assert.equal(o.status, 201);
  assert.equal(o.data.order.amount, 308000); // 48.000 + 260.000, bỏ trùng
  assert.equal(o.data.payment.memo, o.data.order.id);
  const id = o.data.order.id;

  assert.equal((await call(e, "GET", "/api/download/sheet/mong-dep-ngay-xua", { cookie: user })).status, 403);
  assert.equal((await call(e, "GET", "/api/admin/orders", { cookie: user })).status, 403);
  assert.equal((await call(e, "POST", `/api/admin/orders/${id}/approve`, { cookie: user, body: {} })).status, 403);

  const list = await call(e, "GET", "/api/admin/orders", { cookie: admin });
  assert.equal(list.data.orders.length, 1); assert.equal(list.data.orders[0].email, "u@test.com");
  assert.equal((await call(e, "POST", `/api/admin/orders/${id}/approve`, { cookie: admin, body: {} })).data.status, "paid");
  assert.equal((await call(e, "POST", `/api/admin/orders/${id}/approve`, { cookie: admin, body: {} })).status, 409);

  const dl = await call(e, "GET", "/api/download/sheet/mong-dep-ngay-xua", { cookie: user });
  assert.equal(dl.status, 200); assert.equal(dl.data, "PDF:sheets/mong-dep-ngay-xua.pdf");
  assert.match(dl.headers.get("Content-Disposition"), /attachment/);
  assert.equal((await call(e, "GET", "/api/download/ebook/tap-1", { cookie: user })).status, 200);
  // người khác không tải được
  const other = await login(e, "x@test.com", "4.4.4.4");
  assert.equal((await call(e, "GET", "/api/download/sheet/mong-dep-ngay-xua", { cookie: other })).status, 403);

  const m = await call(e, "GET", "/api/me", { cookie: user });
  assert.equal(m.data.owned.length, 2);
  // mua lại mục đã sở hữu
  assert.equal((await call(e, "POST", "/api/orders", { cookie: user, body: { items: [{ kind: "ebook", id: "tap-1" }] } })).status, 409);
  // đơn của người khác không xem được
  assert.equal((await call(e, "GET", `/api/orders/${id}`, { cookie: other })).status, 404);
  assert.equal((await call(e, "GET", `/api/orders/${id}`, { cookie: user })).status, 200);
});

test("từ chối đơn không cấp quyền; mục không hợp lệ/không có file bị chặn", async () => {
  const e = env();
  const user = await login(e, "u@test.com", "2.2.2.2");
  const admin = await login(e, "admin@example.com", "3.3.3.3");
  const o = await call(e, "POST", "/api/orders", { cookie: user, body: { items: [{ kind: "sheet", id: "ban-khac" }] } });
  await call(e, "POST", `/api/admin/orders/${o.data.order.id}/reject`, { cookie: admin, body: {} });
  assert.equal((await call(e, "GET", "/api/download/sheet/ban-khac", { cookie: user })).status, 403);
  for (const bad of [{ kind: "sheet", id: "../x" }, { kind: "ebook", id: "tap-15" }, { kind: "khac", id: "a" }]) {
    assert.equal((await call(e, "POST", "/api/orders", { cookie: user, body: { items: [bad] } })).status, 400);
  }
  assert.equal((await call(e, "POST", "/api/orders", { cookie: user, body: { items: [{ kind: "sheet", id: "chua-co-file" }] } })).status, 404);
});

test("giá tính theo từng giọng: 2 giọng = 2 × 48.000", async () => {
  const e = env({ FILES: makeR2(["sheets/bai-a-am.pdf", "sheets/bai-a-em.pdf"]) });
  const user = await login(e, "k@test.com", "5.5.5.5");
  const o = await call(e, "POST", "/api/orders", { cookie: user, body: { items: [{ kind: "sheet", id: "bai-a-am" }, { kind: "sheet", id: "bai-a-em" }] } });
  assert.equal(o.status, 201); assert.equal(o.data.order.amount, 96000);
});

test("lỗi gửi email trả 503 rõ ràng", async () => {
  const e = env({ DEV_ECHO_OTP: "0", EMAIL: { send: async () => { throw new Error("domain not verified"); } } });
  const a = await call(e, "POST", "/api/auth/request", { body: { email: "z@test.com" } });
  assert.equal(a.status, 503); assert.match(a.data.error, /chưa gửi được email/);
});

// ---------- SePay webhook ----------
import { createHmac } from "node:crypto";
async function sepay(e, payload, { secret = "whsec", ts = Math.floor(Date.now() / 1000), sig } = {}) {
  const raw = JSON.stringify(payload);
  const s = sig ?? "sha256=" + createHmac("sha256", secret).update(`${ts}.${raw}`).digest("hex");
  const r = await worker.fetch(new Request("https://api.guitarbuingocson.vn/api/sepay/webhook", {
    method: "POST", headers: { "Content-Type": "application/json", "X-SePay-Signature": s, "X-SePay-Timestamp": String(ts) }, body: raw,
  }), e);
  return { status: r.status, data: await r.json() };
}
function tx(id, code, amount, extra = {}) {
  return { id, gateway: "Vietcombank", transactionDate: "2026-11-30 10:00:00", accountNumber: "123", subAccount: "", code,
    content: `${code} chuyen tien`, transferType: "in", description: "", transferAmount: amount, accumulated: 0, referenceCode: "FT1", ...extra };
}

test("SePay: chữ ký sai/hết hạn/không cấu hình bị từ chối", async () => {
  const e = env({ SEPAY_WEBHOOK_SECRET: "whsec" });
  assert.equal((await sepay(e, tx(1, "BNS12345678", 1), { secret: "sai" })).status, 401);
  assert.equal((await sepay(e, tx(1, "BNS12345678", 1), { ts: Math.floor(Date.now() / 1000) - 900 })).status, 401);
  assert.equal((await sepay(env(), tx(1, "BNS12345678", 1))).status, 401);
});

test("SePay: tiền về đủ thì tự duyệt; chuyển thiếu thì chờ chuyển bù; trùng không cộng hai lần", async () => {
  const e = env({ SEPAY_WEBHOOK_SECRET: "whsec" });
  const user = await login(e, "s@test.com", "6.6.6.6");
  const o = await call(e, "POST", "/api/orders", { cookie: user, body: { items: [{ kind: "ebook", id: "tap-1" }] } });
  const id = o.data.order.id;
  assert.match(id, /^BNS\d{8}$/);
  assert.match(o.data.payment.qr, /^https:\/\/vietqr\.app\/img\?acc=123&bank=NH&amount=260000&des=BNS\d{8}/);

  // chuyển thiếu 200.000 — gửi 2 lần (retry) vẫn chỉ tính một lần
  for (let i = 0; i < 2; i++) assert.deepEqual((await sepay(e, tx(501, null, 200000, { content: `ck ${id.toLowerCase()} mua ebook` }))).data, { success: true });
  assert.equal((await call(e, "GET", `/api/orders/${id}`, { cookie: user })).data.order.status, "pending");
  // tài khoản khác, tiền ra: bỏ qua
  await sepay(e, tx(502, id, 60000, { accountNumber: "999" }));
  await sepay(e, tx(503, id, 60000, { transferType: "out" }));
  assert.equal((await call(e, "GET", `/api/orders/${id}`, { cookie: user })).data.order.status, "pending");
  // chuyển bù 60.000 → đủ 260.000
  assert.deepEqual((await sepay(e, tx(504, id, 60000))).data, { success: true });
  assert.equal((await call(e, "GET", `/api/orders/${id}`, { cookie: user })).data.order.status, "paid");
  assert.equal((await call(e, "GET", "/api/download/ebook/tap-1", { cookie: user })).status, 200);
});

test("SePay: xác thực bằng API Key", async () => {
  const e = env({ SEPAY_API_KEY: "k123" });
  const send = (auth) => worker.fetch(new Request("https://api.guitarbuingocson.vn/api/sepay/webhook", {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: auth }, body: JSON.stringify(tx(9, null, 1)) }), e);
  assert.equal((await send("Apikey sai")).status, 401);
  assert.equal((await send("Apikey k123")).status, 200);
});
