// ============================================================
// MODULE JS 14 · contact.js — Liên hệ tương tác:
//  1) Bấm vào ĐỊA CHỈ liên hệ (mọi chỗ mang [data-contact-map]:
//     chân trang, mục khóa học, bài Tản mạn học phí tùy hỷ) → mở
//     popup bản đồ Google Maps nhúng theo địa chỉ CLB Khuyến Nhạc,
//     kèm nút "Mở trong Google Maps" (link ngoài thật trong HTML —
//     vẫn bấm được kể cả khi bản đồ nhúng bị trình xem chặn).
//  2) Bấm vào SỐ ĐIỆN THOẠI chính 0987301819 (mọi link
//     tel:0987301819 / [data-contact-phone] trên trang) → mở hộp
//     lựa chọn: Gọi điện thoại / Gọi qua Zalo / Nhắn WhatsApp / Đóng.
//     Các nút trong hộp là link thật (tel:, zalo.me, wa.me) — module
//     này KHÔNG chặn chúng, chỉ chặn cú bấm mở hộp.
// Đóng popup bằng nút ×, nút Đóng, lớp nền mờ hoặc phím Escape.
// ============================================================
var CONTACT_ADDRESS = "89, đường số 3, Cư Xá Đô Thành, phường Bàn Cờ, Thành phố Hồ Chí Minh";
var MAP_EMBED_URL = "https://www.google.com/maps?q=" + encodeURIComponent(CONTACT_ADDRESS) + "&output=embed";

var mapModal = document.getElementById("mapModal");
var mapModalFrame = document.getElementById("mapModalFrame");
var phoneModal = document.getElementById("phoneModal");
var contactLastFocus = null;

function contactOpenModal(modal) {
  if (!modal || !modal.hidden) return;
  contactLastFocus = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  var closeBtn = modal.querySelector(".video-modal-close");
  if (closeBtn) closeBtn.focus();
}
function contactCloseModal(modal) {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (modal === mapModal && mapModalFrame) mapModalFrame.removeAttribute("src");
  document.body.style.overflow = "";
  if (contactLastFocus && contactLastFocus.focus) contactLastFocus.focus();
  contactLastFocus = null;
}

function openMapModal() {
  if (!mapModal) return;
  // Chỉ gán src khi mở: bản đồ không tải sẵn lúc nạp trang, và gỡ
  // iframe khi đóng để popup mở lại luôn tươi mới.
  if (mapModalFrame && !mapModalFrame.getAttribute("src")) mapModalFrame.src = MAP_EMBED_URL;
  contactOpenModal(mapModal);
}
function openPhoneModal() { contactOpenModal(phoneModal); }

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;
  if (t.closest("[data-map-close]")) { contactCloseModal(mapModal); return; }
  if (t.closest("[data-phone-close]")) { contactCloseModal(phoneModal); return; }
  var addr = t.closest("[data-contact-map]");
  if (addr) { ev.preventDefault(); openMapModal(); return; }
  // Số liên hệ chính: chặn cú bấm để hỏi cách liên hệ trước.
  // NGOẠI LỆ: nút "Gọi điện thoại" nằm NGAY TRONG hộp lựa chọn —
  // nó cũng là link tel:0987301819 nhưng phải gọi thẳng, không mở lại hộp.
  var phone = t.closest('a[href="tel:0987301819"], [data-contact-phone]');
  if (phone && !(phoneModal && phoneModal.contains(phone))) {
    ev.preventDefault();
    openPhoneModal();
  }
});

document.addEventListener("keydown", function (ev) {
  if (ev.key === "Escape" || ev.key === "Esc") {
    contactCloseModal(mapModal);
    contactCloseModal(phoneModal);
  }
});
