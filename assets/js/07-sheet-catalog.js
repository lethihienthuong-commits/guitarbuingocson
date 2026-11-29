// ============================================================
// MODULE JS 07 · sheet-catalog.js — Danh muc sheet le (SHEET_SONGS), tim kiem sheet theo ten bai/tac gia, va loc giao trinh theo nhip. Can BOOKS (module 01) va sheetCollections (module 03).
// ============================================================
// ---------- Trang Sheet nhạc: danh mục sheet có nguồn thật ----------
// Sheet lẻ: sheet hiện rõ trong video bài giảng của Sơn trên Facebook.
var SHEET_SONGS = [
  { title: "Không Còn Mùa Thu", by: "Sáng tác", author: "Việt Anh", nhip: ["3/4"], detail: "Sheet chạy trong video bài giảng của Sơn", src: "Video Facebook", url: "https://www.facebook.com/guitarbuingocson/videos/1161566799201659/" },
  { title: "Ngàn Thu Áo Tím", by: "Sáng tác", author: "Hoàng Trọng & Vĩnh Phúc", nhip: ["3/4"], detail: "Điệu Valse · tông C · sheet chạy trong video", src: "Video Facebook", url: "https://www.facebook.com/guitarbuingocson/videos/1537309763963617/" },
  { title: "Con Đường Xưa Em Đi", by: "Sáng tác", author: "Châu Kỳ & Hồ Đình Phương", nhip: ["4/4"], detail: "Điệu Bolero · tempo 80 · sheet kèm lời trong video", src: "Video Facebook", url: "https://www.facebook.com/reel/4560713277513365/" },
  { title: "Giọt Lệ Đài Trang", by: "Sáng tác", author: "Châu Kỳ", nhip: ["4/4"], detail: "Điệu Bolero · tông Am · tempo 80 · sheet kèm lời trong video", src: "Video Facebook", url: "https://www.facebook.com/reel/1670766414588839/" },
  { title: "Bến Thượng Hải", by: "Sáng tác", author: "Nhạc Hoa · lời Việt: Nhật Ngân", nhip: ["4/4"], detail: "Sheet chạy trong video bài giảng của Sơn", src: "Video Facebook", url: "https://www.facebook.com/guitarbuingocson/videos/1298194657917695/" }
];
// Sheet trong giáo trình: mỗi tập Đệm Đàn là một tuyển sheet do Sơn ký âm.
var SHEETS = SHEET_SONGS.concat(BOOKS.map(function (b) {
  return {
    title: "Giáo trình Tập " + b.vol + " — " + b.style,
    by: "Ký âm",
    author: "Bùi Ngọc Sơn",
    nhip: b.nhip.filter(function (n) { return n !== "nhap-mon"; }),
    detail: b.rhythm + " · " + STATUS_LABEL[b.status],
    src: "Cộng đồng Skool",
    url: "https://www.skool.com/guitar-bui-ngoc-son"
  };
}));

function sheetNorm(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

var sheetList = document.getElementById("sheetList");
var sheetRows = [];
if (sheetList) {
  SHEETS.forEach(function (s) {
    var row = document.createElement("div");
    row.className = "sheet-row";
    row.setAttribute("data-nhip", s.nhip.join(" "));
    row.setAttribute("data-search", sheetNorm(s.title + " " + s.author + " " + s.detail));
    row.innerHTML =
      '<span class="st">' + s.title + "</span>" +
      '<span class="sa">' + s.by + ": " + s.author + "</span>" +
      '<span class="sd">' + s.detail + "</span>" +
      '<span class="sbadge">Nhịp ' + s.nhip.join(" · ") + "</span>" +
      '<a class="ssrc" href="' + s.url + '" target="_blank" rel="noopener">Nguồn: ' + s.src + " ↗</a>";
    sheetList.appendChild(row);
    sheetRows.push(row);
  });
}

var sheetQuery = "";
function sheetMatches(el) {
  return !sheetQuery || el.getAttribute("data-search").indexOf(sheetQuery) !== -1;
}
function applySheetFilter() {
  var filtering = !!sheetQuery;
  var shownCards = 0;
  // Tìm kiếm đồng thời trên tất cả các bộ sheet (Tập 2–14); bộ nào không
  // còn bài khớp thì ẩn cả tiêu đề bộ và lưới của bộ đó cho gọn.
  sheetCollections.forEach(function (col) {
    var shown = 0;
    col.cards.forEach(function (el) {
      var show = sheetMatches(el);
      el.hidden = !show;
      if (show) shown++;
    });
    shownCards += shown;
    if (col.count) col.count.textContent = filtering
      ? "Đang hiển thị " + shown + " / " + col.cards.length + " bài"
      : col.def;
    var hideBlock = filtering && shown === 0;
    if (col.head) col.head.hidden = hideBlock;
    if (col.grid) col.grid.hidden = hideBlock;
  });
  var totalEl = document.getElementById("sheetTotal");
  if (totalEl) {
    var totalCards = 0;
    sheetCollections.forEach(function (c) { totalCards += c.cards.length; });
    totalEl.textContent = filtering
      ? "Tìm thấy " + shownCards + " / " + totalCards + " bài khớp với từ khóa."
      : "Tất cả " + totalCards + " bài · Tập 2–14 của bộ giáo trình.";
  }
  var shownRows = 0;
  sheetRows.forEach(function (el) {
    var show = sheetMatches(el);
    el.hidden = !show;
    if (show) shownRows++;
  });
  var count = document.getElementById("sheetCount");
  if (count) count.textContent = filtering
    ? "Đang hiển thị " + shownRows + " / " + sheetRows.length + " mục khớp với từ khóa."
    : sheetRows.length + " mục trong danh mục này.";
  var archive = document.getElementById("sheetArchive");
  if (archive && filtering && shownRows > 0) archive.open = true;
  var empty = document.getElementById("sheetEmpty");
  if (empty) empty.hidden = !(filtering && shownCards === 0 && shownRows === 0);
  var gridEmpty = document.getElementById("sheetGridEmpty");
  if (!gridEmpty) {
    var lastGrid = document.getElementById("sheetGrid14") || sheetGrid;
    if (lastGrid) {
      gridEmpty = document.createElement("p");
      gridEmpty.className = "sheet-empty";
      gridEmpty.id = "sheetGridEmpty";
      gridEmpty.textContent = "Không tìm thấy bài nào khớp — thử tên bài hoặc tác giả khác.";
      lastGrid.after(gridEmpty);
    }
  }
  if (gridEmpty) gridEmpty.hidden = shownCards !== 0;
}
var sheetSearch = document.getElementById("sheetSearch");
if (sheetSearch) {
  sheetSearch.addEventListener("input", function () {
    sheetQuery = sheetNorm(sheetSearch.value).trim();
    applySheetFilter();
  });
}
applySheetFilter();

// ---------- Lọc theo nhịp ----------
var chips = document.querySelectorAll(".filters .chip");
chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
    chip.setAttribute("aria-pressed", "true");
    var f = chip.getAttribute("data-filter");
    document.querySelectorAll("#bookGrid .book").forEach(function (book) {
      var show = f === "all" || book.getAttribute("data-nhip").split(" ").indexOf(f) !== -1;
      book.hidden = !show;
    });
  });
});
