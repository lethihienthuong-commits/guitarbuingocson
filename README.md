# Bùi Ngọc Sơn — Website Nhạc Sĩ

Website của nghệ sĩ guitar Bùi Ngọc Sơn: giáo trình guitar đệm hát (14 tập),
sheet nhạc, video biểu diễn, sáng tác, tản mạn và cảm nhận học viên.

## Nội dung chính

- **Trang chủ** — giới thiệu nghệ sĩ, sản phẩm nổi bật
- **Tài Liệu** — Giáo trình (14 tập) và Sheet nhạc (340 bài, tìm theo tên bài hát hoặc tác giả)
- **Học Cùng Sơn** — Phương pháp Hát Theo Tiếng Đàn, Cảm nhận học viên, Cộng đồng
- **Sáng Tác - Biểu diễn** — Sáng tác và Video biểu diễn
- **Tản mạn** — bài viết về học đàn, câu chuyện học viên
- **Giới thiệu** — tiểu sử và hành trình của Sơn

## Cách xem

Đây là website tĩnh (HTML/CSS/JS), không cần máy chủ hay cài đặt gì thêm.
Mở file `index.html` bằng trình duyệt là xem được.

## Trang tĩnh cho SEO

Website chính điều hướng bằng dấu `#`, nên mỗi bài sheet / tản mạn có thêm một trang HTML tĩnh
với URL thật (`/sheet/<bài>/`, `/sheet/tap-<n>-<điệu>/`, `/tan-man/<bài>/`) để Google lập chỉ mục.
Sau khi thêm/sửa bài trong `assets/js/0[2-5]-*.js` hoặc `index.html`, chạy lại:

```bash
node tools/build-seo-pages.mjs
```

Script sinh lại các thư mục `sheet/`, `tan-man/`, file `sitemap.xml`, `404.html` và khối link nội bộ trong `index.html`.
`tools/seo-pages-manifest.json` lưu hash từng trang để `lastmod` trong sitemap chỉ đổi khi nội dung trang thật sự đổi — nhớ commit file này.

### Thêm / sửa bài Tản mạn

Toàn văn mỗi bài nằm ở `content/tan-man/<id>.html` (một thẻ `<article class="essay">` như trước),
thứ tự hiển thị nằm trong `content/tan-man/_thu-tu.json`. Trang chủ chỉ hiện đoạn trích + "Đọc tiếp",
toàn văn ở trang riêng `/tan-man/<id>/`.

- **Sửa bài:** sửa file trong `content/tan-man/`, rồi chạy `node tools/build-seo-pages.mjs`.
  Đừng sửa phần giữa `<!-- TAN-MAN:START -->` và `<!-- TAN-MAN:END -->` trong `index.html` — script ghi đè.
- **Thêm bài:** tạo file `content/tan-man/<id>.html`, thêm `<id>` vào `_thu-tu.json`,
  thêm một dòng mục lục `data-scroll="<id>"` trong `index.html` (mục "Các bài viết trong chuyên mục Tản mạn"),
  rồi chạy script.

## Tài khoản & bán hàng

Đăng nhập bằng email (OTP qua Cloudflare Worker), mua sheet/ebook bằng chuyển khoản, admin duyệt đơn. Xem `worker/README.md`.

## Liên hệ

- Fanpage: https://www.facebook.com/guitarbuingocson
- YouTube: https://www.youtube.com/@guitarbuingocson
- Cộng đồng Skool: https://www.skool.com/guitar-bui-ngoc-son
- Hotline trợ giảng: 0987301819
