/* ============================================================
   MODULE JS 13 · motion.js — Hiệu ứng động toàn trang, nạp
   SAU CÙNG (sau 12-group-tabs.js), không can thiệp logic của
   các module trước (điều hướng tab, trình phát video...):
   1) Hiện dần khi cuộn tới: quan sát các phần tử .reveal có
      sẵn trong HTML bằng IntersectionObserver, thêm class .in
      khi phần tử vào khung nhìn. Chỉ khi hiệu ứng được bật
      mới thêm class .js-motion vào thẻ html — class này là
      điều kiện để CSS ẩn trạng thái ban đầu, nên khi không
      có JavaScript (hoặc trình duyệt quá cũ) nội dung vẫn
      hiện đầy đủ.
   2) Parallax hero: khi cuộn qua hero, ghi độ dịch chuyển
      vào biến CSS --px trên chính hero (CSS ở 07-motion.css
      áp vào khung ảnh), độ dịch tối đa ~22px, rất nhẹ.
   Người dùng bật giảm chuyển động (prefers-reduced-motion)
   thì cả hai hiệu ứng đều không chạy — nội dung hiện ngay.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1) Hiện dần khi cuộn tới -------------------- */
  var reveals = document.querySelectorAll(".reveal");

  function showAll() {
    for (var i = 0; i < reveals.length; i++) reveals[i].classList.add("in");
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    /* Không ẩn ban đầu, không quan sát — hiện ngay mọi mục. */
    showAll();
  } else {
    document.documentElement.classList.add("js-motion");
    var io = new IntersectionObserver(function (entries) {
      var batch = [];
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) batch.push(entries[i].target);
      }
      /* Các mục vào khung nhìn cùng lúc hiện so le nhẹ cho
         có nhịp, tối đa 350ms, không làm người đọc phải chờ. */
      batch.forEach(function (el, idx) {
        el.style.animationDelay = Math.min(idx * 70, 350) + "ms";
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });

    /* Vùng hiện sẵn: các mục nằm trong khoảng 3,5 chiều cao
       màn hình đầu trang được cho hiện ngay khi tải — vùng
       này là phần người đọc tới gần như lập tức, và nhờ vậy
       nội dung đầu trang không bao giờ bị chụp/nhúng ở trạng
       thái ẩn. Các mục ở sâu hơn (danh sách bài Tản mạn, các
       trang con...) vẫn hiện dần khi cuộn tới như thường.
       Mục thuộc trang đang ẩn có kích thước 0 nên bị bỏ qua,
       chờ IntersectionObserver xử lý khi trang được mở. */
    var preZone = window.innerHeight * 3.5;
    for (var j = 0; j < reveals.length; j++) {
      var rect = reveals[j].getBoundingClientRect();
      if (rect.height > 0 && rect.top + window.scrollY < preZone) {
        reveals[j].classList.add("in");
      } else {
        io.observe(reveals[j]);
      }
    }

    /* Mạng an toàn: sau 1,5 giây, hiện nốt mọi mục chưa từng
       vào khung nhìn. Nhờ vậy nội dung không bao giờ kẹt ở
       trạng thái ẩn — kể cả khi trang được chụp toàn trang,
       nhúng trong khung xem trước không cuộn, hay vì bất kỳ
       lý do nào IntersectionObserver không kích hoạt. */
    window.setTimeout(function () {
      for (var k = 0; k < reveals.length; k++) {
        if (!reveals[k].classList.contains("in")) {
          reveals[k].style.animationDelay = "0ms";
          reveals[k].classList.add("in");
          io.unobserve(reveals[k]);
        }
      }
    }, 1500);
  }

  /* ---------- 2) Parallax hero ---------------------------- */
  var hero = document.querySelector(".hero");
  if (!hero || reduceMotion) return;

  var ticking = false;
  function updateParallax() {
    ticking = false;
    var rect = hero.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
    var progress = -rect.top / hero.offsetHeight;
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;
    hero.style.setProperty("--px", (progress * 22).toFixed(1) + "px");
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateParallax);
    }
  }, { passive: true });
  updateParallax();
})();
