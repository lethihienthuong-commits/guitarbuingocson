// ============================================================
// MODULE JS 09 · image-viewer.js — Popup xem anh lon: anh chup bai goc tren Skool trong tab Cam nhan hoc vien.
// ============================================================
// ---------- Ảnh chụp bài gốc trên Skool: bấm thumbnail mở popup xem ảnh lớn ----------
// Đóng bằng nút ×, bấm vào lớp nền mờ quanh popup, hoặc phím Escape.
var imgModal = document.getElementById("imgModal");
var imgModalImg = document.getElementById("imgModalImg");
var imgModalTitle = document.getElementById("imgModalTitle");
var imgModalScroll = document.getElementById("imgModalScroll");
var imgLastFocus = null;

function openImgModal(src, title, alt) {
  if (!imgModal || !src) return;
  imgLastFocus = document.activeElement;
  imgModalTitle.textContent = title || "Ảnh chụp bài gốc trên Skool";
  imgModalImg.src = src;
  imgModalImg.alt = alt || "";
  if (imgModalScroll) imgModalScroll.scrollTop = 0;
  imgModal.hidden = false;
  document.body.style.overflow = "hidden";
  var closeBtn = imgModal.querySelector(".video-modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeImgModal() {
  if (!imgModal || imgModal.hidden) return;
  imgModal.hidden = true;
  imgModalImg.removeAttribute("src");
  document.body.style.overflow = "";
  if (imgLastFocus && imgLastFocus.focus) imgLastFocus.focus();
  imgLastFocus = null;
}

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;
  if (t.closest("[data-img-close]")) { closeImgModal(); return; }
  var btn = t.closest(".shot-btn");
  if (btn) {
    var thumb = btn.querySelector("img");
    openImgModal(btn.getAttribute("data-shot"), btn.getAttribute("data-shot-title"), thumb ? thumb.getAttribute("alt") : "");
  }
});

document.addEventListener("keydown", function (ev) {
  if (ev.key === "Escape" || ev.key === "Esc") closeImgModal();
});
