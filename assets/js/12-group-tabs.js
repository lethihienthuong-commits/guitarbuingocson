// ============================================================
// MODULE JS 12 · group-tabs.js — TAB LỚN / TAB NHỎ: gộp các trang con
// thành 3 tab lớn trên thanh điều hướng chính. Nap sau 10-router.js,
// dung cac ham toan cuc cua router (renderRoute, goToRoute, currentRoute).
//
//   Tài Liệu            → Giáo trình · Sheet nhạc
//   Học Cùng Sơn        → Phương pháp · Cảm nhận học viên · Cộng đồng
//   Sáng Tác - Biểu diễn → Sáng tác · Video
//
// Mỗi trang con GIỮ NGUYÊN hash cũ của nó (#giao-trinh, #sheet-nhac...)
// nên link cũ vẫn mở đúng trang con và đúng tab nhỏ chứa nó. Hash của
// tab lớn (#tai-lieu, #hoc-cung-son, #sang-tac-bieu-dien) mở tab nhỏ
// đầu tiên của nhóm. Bấm tab nhỏ thì router đổi nội dung ngay trong
// trang, module này chỉ đồng bộ: hiện đúng hàng tab nhỏ của nhóm,
// đánh dấu tab nhỏ đang chọn và làm sáng mục tab lớn trên nav chính.
// ============================================================
var GROUPS = {
  "tai-lieu":           { children: ["giao-trinh", "sheet-nhac"] },
  "hoc-cung-son":       { children: ["phuong-phap", "cam-nhan", "cong-dong"] },
  "sang-tac-bieu-dien": { children: ["sang-tac", "video"] }
};
var GROUP_OF = {};
Object.keys(GROUPS).forEach(function (g) {
  GROUPS[g].children.forEach(function (child) { GROUP_OF[child] = g; });
});

function isGroupHash(h) {
  return Object.prototype.hasOwnProperty.call(GROUPS, h);
}
function groupFirstChild(g) {
  return GROUPS[g].children[0];
}

// Đồng bộ giao diện tab sau mỗi lần router đổi trang.
function syncGroupTabs(route) {
  var group = GROUP_OF[route] || null;
  document.querySelectorAll("[data-group-tabs]").forEach(function (bar) {
    var g = bar.getAttribute("data-group-tabs");
    bar.hidden = g !== group;
    if (g === group) {
      bar.querySelectorAll("[data-subtab]").forEach(function (a) {
        var on = a.getAttribute("data-subtab") === route;
        a.classList.toggle("active", on);
        if (on) { a.setAttribute("aria-current", "page"); }
        else { a.removeAttribute("aria-current"); }
      });
    }
  });
  // Mục tab lớn chứa trang hiện tại sáng lên trên thanh điều hướng chính
  // (router chỉ tự đánh dấu được các mục trỏ thẳng tới trang con).
  document.querySelectorAll('#mainNav a[href^="#"]').forEach(function (a) {
    var h = a.getAttribute("href").slice(1);
    if (isGroupHash(h)) a.classList.toggle("active", h === group);
  });
}

// Bọc renderRoute của router: đổi trang xong thì đồng bộ tab lớn/tab nhỏ.
var baseRenderRoute = renderRoute;
renderRoute = function (route) {
  baseRenderRoute(route);
  syncGroupTabs(route);
};

// Hash của tab lớn → chuyển tới tab nhỏ đầu tiên của nhóm đó.
function resolveGroupHash() {
  var h = window.location.hash.replace(/^#\/?/, "");
  if (isGroupHash(h)) {
    goToRoute(groupFirstChild(h));
    return true;
  }
  return false;
}

// Bấm mục tab lớn trên nav chính (router bỏ qua vì không phải trang con).
document.addEventListener("click", function (ev) {
  var t = ev.target;
  var a = t && t.closest ? t.closest('a[href^="#"]') : null;
  if (!a) return;
  var h = a.getAttribute("href").replace(/^#\/?/, "");
  if (!isGroupHash(h)) return;
  ev.preventDefault();
  goToRoute(groupFirstChild(h));
});

window.addEventListener("hashchange", resolveGroupHash);

// Lần nạp đầu: router đã vẽ trang theo hash (trang chủ nếu là hash tab lớn),
// module này đưa về đúng tab nhỏ / đồng bộ hàng tab của trang hiện tại.
if (!resolveGroupHash()) syncGroupTabs(currentRoute);
