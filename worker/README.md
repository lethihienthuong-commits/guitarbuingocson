# API tài khoản & bán hàng (Cloudflare Worker)

Chức năng: đăng nhập bằng email (mã OTP 6 số gửi qua Cloudflare), đặt mua sheet/ebook,
chuyển khoản và **admin duyệt tay**, sau đó khách tải file PDF thật trong "Thư viện của tôi".

## Kiến trúc
- Website tĩnh (GitHub Pages) gọi `https://api.guitarbuingocson.vn`.
- Worker (`src/index.js`) + **D1** (`schema.sql`: phiên, OTP, đơn, quyền tải) + **R2** (file PDF, không công khai).
- Cookie phiên `HttpOnly; Secure; SameSite=Lax` đặt cho `.guitarbuingocson.vn`; CORS chỉ cho đúng `ALLOWED_ORIGIN`; mọi yêu cầu ghi kiểm tra header `Origin`.
- OTP lưu dạng băm, hết hạn 10 phút, dùng một lần, tối đa 5 lần nhập sai, tối đa 5 lần xin mã/giờ/email và 20/giờ/IP.
- Giá do **server** tính; khách không sửa được số tiền.

## Triển khai (làm một lần)
```bash
cd worker
npm i -g wrangler && wrangler login
wrangler d1 create bns                      # chép database_id vào wrangler.toml
wrangler d1 execute bns --remote --file=schema.sql
wrangler r2 bucket create bns-files
wrangler secret put OTP_PEPPER              # nhập một chuỗi ngẫu nhiên dài
wrangler secret put ADMIN_EMAILS            # email admin (không ghi vào repo công khai)
```
1. Sửa `wrangler.toml`: `database_id`, `BANK_*`, `MAIL_FROM`. Giá: `SHEET_PRICE` = 48.000đ **cho mỗi giọng**, `EBOOK_PRICE` = 260.000đ/tập.
2. Tên miền phải dùng Cloudflare DNS để gắn `api.guitarbuingocson.vn` (custom domain) và để gửi email.
3. Bật **Cloudflare Email Service** cho tên miền (Dashboard → Email) và xác minh địa chỉ gửi `MAIL_FROM`. Binding `EMAIL` trong `wrangler.toml` dùng API `send()`; nếu tài khoản của bạn chưa có tính năng này hoặc khác API, chỉ cần sửa hàm `sendMail` trong `src/index.js`.
4. Tải file thật lên R2, **mỗi giọng một file**, tên giống ảnh xem trước trong `assets/sheets/` nhưng đuôi `.pdf`: `sheets/<slug>-<giọng>.pdf` (vd `sheets/13-jours-en-france-am.pdf`); bài không chia giọng: `sheets/<slug>.pdf`. Ebook: `ebooks/tap-1.pdf` … `ebooks/tap-14.pdf`.
   ```bash
   wrangler r2 object put bns-files/sheets/13-jours-en-france-am.pdf --file=./13-jours-en-france-am.pdf
   ```
   Giọng nào chưa có file trong R2 sẽ **không cho đặt mua**.
5. `wrangler deploy`, rồi điền địa chỉ API vào `index.html`: `<meta name="bns-api" content="https://api.guitarbuingocson.vn" />`. Để trống thì tính năng tắt, nút Mua giữ như cũ.

## Quy trình bán
Khách đăng nhập → bấm Mua → tạo đơn (mã `BNSxxxxxx`) → chuyển khoản ghi mã đơn →
admin đăng nhập, mở tên tài khoản → **Duyệt đơn (admin)** sau khi thấy tiền về → khách tải file.

## Chạy thử cục bộ (không cần Cloudflare)
```bash
node worker/test/dev-server.mjs   # web :8080, API :8787, dữ liệu trong bộ nhớ, mã OTP hiện ngay trên màn hình
cd worker && npm test             # 8 test cho API
```
Lưu ý: `DEV_ECHO_OTP=1` chỉ dùng cục bộ; **không bao giờ** đặt biến này trên Worker thật.

## Nên làm thêm
- Thêm Cloudflare Turnstile vào form xin mã để chống spam email.
- Đối soát tự động (SePay/PayOS) nếu muốn bỏ bước duyệt tay.
