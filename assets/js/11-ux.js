// ============================================================
// MODULE JS 11 · ux.js — Tiện ích giao diện nhỏ, nạp cuối cùng:
// 1) Header có bóng nhẹ khi người dùng đã cuộn trang xuống.
// 2) Nút "Về đầu trang" hiện sau khi cuộn quá 600px.
// Không can thiệp vào điều hướng, sheet nhạc hay trình phát video.
// ============================================================
(function () {
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.hidden = y < 600;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();
