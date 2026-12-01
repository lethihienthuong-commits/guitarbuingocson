// ============================================================
// MODULE JS 10 · router.js — Dinh tuyen tab/trang (ROUTES), banner trang con, phan trang truoc/sau, menu mobile (burger), muc luc Tan man cuon toi bai, nam o footer. Nap cuoi cung.
// ============================================================
// ---------- Định tuyến: mỗi tab là một trang riêng ----------
var ROUTES = {
  "trang-chu":  { label: "Trang chủ",  title: "Học Guitar Đệm Hát – Giáo Trình 14 Tập | Bùi Ngọc Sơn", banner: null },
  "giao-trinh": { label: "Giáo trình", title: "Giáo trình Guitar Đệm Đàn — Bùi Ngọc Sơn",
                  banner: "Bộ giáo trình <em>Guitar Đệm Đàn</em>",
                  desc: "Tác phẩm lớn nhất của nhạc sĩ Bùi Ngọc Sơn: 14 tập phân theo nhịp và điệu — Tập 1 đã xuất bản kèm video hướng dẫn." },
  "sang-tac":   { label: "Sáng tác", title: "Ca khúc sáng tác — Bùi Ngọc Sơn",
                  banner: "Ca khúc <em>đã sáng tác</em>",
                  desc: "Những ca khúc do chính Bùi Ngọc Sơn sáng tác và phát hành — mở đầu là “Mùa Thu Năm Ấy” (2026), phát hành qua TuneCore." },
  "sheet-nhac": { label: "Sheet nhạc", title: "Sheet nhạc — Bùi Ngọc Sơn",
                  banner: "Sheet <em>nhạc</em>",
                  desc: "340 sheet của Giáo trình từ Tập 2 đến Tập 14 — xem trước nửa trang đầu, chọn giọng, xem video đệm hát và mua để tải bản đầy đủ." },
  "phuong-phap": { label: "Phương pháp", title: "Phương pháp “Hát Theo Tiếng Đàn” — Bùi Ngọc Sơn",
                   banner: "Phương pháp <em>“Hát Theo Tiếng Đàn”</em>",
                   desc: "Cách học guitar dễ hiểu của Bùi Ngọc Sơn: nương theo tiếng đàn của chính mình để đàn hát tự tin, dù bạn hát chưa tốt." },
  "video":      { label: "Video", title: "Video biểu diễn & bài giảng — Bùi Ngọc Sơn",
                  banner: "Video — <em>biểu diễn &amp; bài giảng</em>",
                  desc: "Những video bài giảng tiêu biểu của Bùi Ngọc Sơn trên YouTube. Bấm vào hình để xem ngay tại trang này." },
  "gioi-thieu": { label: "Giới thiệu", title: "Giới thiệu — Bùi Ngọc Sơn",
                  banner: "Giới thiệu — <em>hành trình của Sơn</em>",
                  desc: "Thủ khoa Guitar Nhạc viện TP.HCM năm 2013, tác giả bộ giáo trình Đệm Đàn — Sơn đã đồng hành cùng hơn 1.200 học viên lớp trực tiếp." },
  "cong-dong":  { label: "Cộng đồng", title: "Cộng đồng Guitar Bui Ngoc Son — Bùi Ngọc Sơn",
                  banner: "Cộng đồng <em>Guitar Bui Ngoc Son</em>",
                  desc: "Nơi học guitar online cùng Bùi Ngọc Sơn trên Skool — hơn 2.100 thành viên, 47 khóa học và phản hồi trực tiếp sau mỗi bài luyện." },
  "tan-man":    { label: "Tản mạn", title: "Tản mạn học guitar — Bùi Ngọc Sơn | Chuyện đàn, chuyện học, chuyện đời",
                  banner: "Tản mạn — <em>chuyện đàn, chuyện học, chuyện đời</em>",
                  desc: "Tản mạn của Bùi Ngọc Sơn về học guitar bài bản, luyện cảm âm, dạy guitar cho trẻ em và câu chuyện học viên — viết lại từ các bài viết gốc trên fanpage Guitar Bùi Ngọc Sơn, cuối mỗi bài đều có link về bài gốc." },
  "cam-nhan":   { label: "Cảm nhận học viên", title: "Cảm nhận của học viên — Bùi Ngọc Sơn",
                  banner: "Cảm nhận <em>của học viên</em>",
                  desc: "Học viên khắp nơi chia sẻ hành trình học guitar cùng Sơn — qua playlist video trên YouTube, bình luận trên fanpage và cộng đồng Skool." }
};
// Thứ tự phân trang trước/sau đi theo cấu trúc tab lớn mới (module 12):
// Trang chủ · Tài Liệu (Giáo trình, Sheet nhạc) · Học Cùng Sơn (Phương pháp,
// Cảm nhận học viên, Cộng đồng) · Sáng Tác - Biểu diễn (Sáng tác, Video) ·
// Tản mạn · Giới thiệu.
var ROUTE_ORDER = ["trang-chu", "giao-trinh", "sheet-nhac", "phuong-phap", "cam-nhan", "cong-dong", "sang-tac", "video", "tan-man", "gioi-thieu"];
var currentRoute = "trang-chu";

var banner = document.getElementById("pageBanner");
var pager = document.getElementById("pagePager");

function routeFromHash() {
  var h = window.location.hash.replace(/^#\/?/, "");
  return Object.prototype.hasOwnProperty.call(ROUTES, h) ? h : null;
}

function renderRoute(route) {
  currentRoute = route;
  document.querySelectorAll("[data-page]").forEach(function (el) {
    el.classList.toggle("page-active", el.getAttribute("data-page") === route);
  });
  var info = ROUTES[route];
  document.title = info.title;
  if (info.banner) {
    banner.hidden = false;
    document.getElementById("crumbCurrent").textContent = info.label;
    document.getElementById("bannerTitle").innerHTML = info.banner;
    document.getElementById("bannerDesc").textContent = info.desc;
  } else {
    banner.hidden = true;
  }
  document.querySelectorAll('#mainNav a[href^="#"]').forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === "#" + route);
  });
  var idx = ROUTE_ORDER.indexOf(route);
  var html = "";
  if (idx > 0) {
    var prev = ROUTES[ROUTE_ORDER[idx - 1]];
    html += '<a class="prev" href="#' + ROUTE_ORDER[idx - 1] + '"><span>← Trang trước</span><b>' + prev.label + "</b></a>";
  } else {
    html += '<span class="spacer" aria-hidden="true"></span>';
  }
  if (idx < ROUTE_ORDER.length - 1) {
    var next = ROUTES[ROUTE_ORDER[idx + 1]];
    html += '<a class="next" href="#' + ROUTE_ORDER[idx + 1] + '"><span>Trang tiếp theo →</span><b>' + next.label + "</b></a>";
  }
  pager.innerHTML = html;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goToRoute(route) {
  if (!Object.prototype.hasOwnProperty.call(ROUTES, route)) return;
  renderRoute(route);
  try {
    if (window.location.hash !== "#" + route) {
      window.history.pushState(null, "", "#" + route);
    }
  } catch (e) { /* khung nhúng chặn sửa địa chỉ: trang vẫn đã chuyển */ }
}

// Chuyển trang ngay khi bấm tab bằng JavaScript — không chờ trình duyệt
// xử lý liên kết "#..." (một số webview trong ứng dụng nuốt mất thao tác
// điều hướng theo hash, khiến bấm tab mà không thấy phản hồi gì).
document.addEventListener("click", function (ev) {
  var t = ev.target;
  var a = t && t.closest ? t.closest('a[href^="#"]') : null;
  if (!a) return;
  var route = a.getAttribute("href").replace(/^#\/?/, "");
  if (!Object.prototype.hasOwnProperty.call(ROUTES, route)) return;
  ev.preventDefault();
  goToRoute(route);
});

window.addEventListener("hashchange", function () {
  var r = routeFromHash();
  if (r && r !== currentRoute) renderRoute(r);
});
renderRoute(routeFromHash() || "trang-chu");

var burger = document.getElementById("burger");
var nav = document.getElementById("mainNav");
burger.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});
nav.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// Mục lục Tản mạn: bấm vào tựa bài thì cuộn tới đúng bài viết
document.querySelectorAll("[data-scroll]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var target = document.getElementById(btn.getAttribute("data-scroll"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
