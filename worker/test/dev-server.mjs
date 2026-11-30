// Chạy thử cục bộ: website (cổng 8080) + API giả lập D1/R2 trong bộ nhớ (cổng 8787).
// node worker/test/dev-server.mjs
import http from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import worker from "../src/index.js";
import { makeDB, makeR2 } from "./harness.mjs";

const ROOT = new URL("../../", import.meta.url).pathname;
const env = {
  DB: makeDB(), FILES: makeR2(["sheets/13-jours-en-france-am.pdf", "sheets/13-jours-en-france-em.pdf", "ebooks/tap-1.pdf", "ebooks/tap-2.pdf"]),
  ALLOWED_ORIGIN: "http://localhost:8080", ADMIN_EMAILS: "admin@example.com", SHEET_PRICE: "48000", EBOOK_PRICE: "260000",
  BANK_NAME: "Ngân hàng thử", BANK_ACCOUNT: "0123456789", BANK_HOLDER: "NGUYEN VAN A", OTP_PEPPER: "dev", DEV_ECHO_OTP: "1", SEPAY_WEBHOOK_SECRET: "dev",
};
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon" };

http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c);
  const r = await worker.fetch(new Request("http://localhost:8787" + req.url, { method: req.method, headers: req.headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks) }), env);
  res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
}).listen(8787);

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/") p = "/index.html";
  const f = normalize(join(ROOT, p));
  if (!f.startsWith(ROOT) || !existsSync(f) || !statSync(f).isFile()) { res.writeHead(404); return res.end(); }
  let body = readFileSync(f);
  if (p === "/index.html") body = Buffer.from(body.toString().replace('name="bns-api" content=""', 'name="bns-api" content="http://localhost:8787"'));
  res.writeHead(200, { "Content-Type": types[extname(f)] || "application/octet-stream" }); res.end(body);
}).listen(8080, () => console.log("Web http://localhost:8080  ·  API http://localhost:8787"));
