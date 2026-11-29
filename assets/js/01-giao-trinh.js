// ============================================================
// MODULE JS 01 · giao-trinh.js — Du lieu 14 tap giao trinh (BOOKS) va dung luoi sach o tab Giao trinh. Nap truoc sheet-catalog (module 07 dung BOOKS).
// ============================================================
// ---------- Dữ liệu bộ giáo trình (đánh số theo tên file sheet tác giả gửi) ----------
var BOOKS = [
  { vol: 1,  rhythm: "Nhập môn",            style: "Nhập Môn",              nhip: ["nhap-mon", "2/4", "3/4"], status: "pub",      note: "TAB + ghi tên từng nốt · kèm video hướng dẫn" },
  { vol: 2,  rhythm: "Nhịp 3/4",            style: "Valse",                 nhip: ["3/4"],  status: "done",     note: "Những bài hát nhịp 3/4" },
  { vol: 3,  rhythm: "Nhịp 2/4",            style: "Slow",                  nhip: ["2/4"],  status: "done",     note: "Những bài hát nhịp 2/4" },
  { vol: 4,  rhythm: "Nhịp 3/4",            style: "Boston",                nhip: ["3/4"],  status: "done",     note: "Những bài hát nhịp 3/4" },
  { vol: 5,  rhythm: "Nhịp 6/8",            style: "Slow Rock",             nhip: ["6/8"],  status: "done",     note: "Những bài hát nhịp 6/8" },
  { vol: 6,  rhythm: "Nhịp 4/4",            style: "Bollero",               nhip: ["4/4"],  status: "done",     note: "Những bài hát nhịp 4/4" },
  { vol: 7,  rhythm: "Nhịp 4/4",            style: "Disco",                 nhip: ["4/4"],  status: "done",     note: "Những bài hát nhịp 4/4" },
  { vol: 8,  rhythm: "Nhịp 4/4",            style: "Móc Đơn",               nhip: ["4/4"],  status: "done",     note: "Cách đệm móc đơn · những bài hát nhịp 4/4" },
  { vol: 9,  rhythm: "Nhịp 2/4 · 4/4",      style: "Móc Kép",               nhip: ["2/4", "4/4"], status: "done", note: "Những bài hát nhịp 2/4, 4/4" },
  { vol: 10, rhythm: "Nhịp 4/4",            style: "Cha Cha Cha",           nhip: ["4/4"],  status: "done",     note: "Những bài hát nhịp 4/4" },
  { vol: 11, rhythm: "Nhịp 4/4",            style: "Slow Surf",             nhip: ["4/4"],  status: "done",     note: "Những bài hát nhịp 4/4" },
  { vol: 12, rhythm: "Nhịp 4/4",            style: "Rhumba",                nhip: ["4/4"],  status: "done",     note: "Những bài hát nhịp 4/4" },
  { vol: 13, rhythm: "Nhịp 4/4",            style: "Tango",                 nhip: ["4/4"],  status: "done",     note: "Những bài hát nhịp 4/4" },
  { vol: 14, rhythm: "Nhịp 2/4 · 4/4",      style: "Pasodoble - Fox",       nhip: ["2/4", "4/4"], status: "done", note: "Những bài hát nhịp 2/4, 4/4" }
];
var STATUS_LABEL = { pub: "Đã xuất bản · 2022", done: "Đã hoàn thành" };
var STATUS_CLASS = { pub: "", done: "done" };

var grid = document.getElementById("bookGrid");
BOOKS.forEach(function (b) {
  var el = document.createElement("article");
  el.className = "book reveal in";
  el.setAttribute("data-nhip", b.nhip.join(" "));
  el.innerHTML =
    '<div class="cover c' + ((b.vol - 1) % 4 + 1) + '">' +
      '<span class="series">Giáo trình Guitar Đệm Đàn</span>' +
      '<span class="vol">Tập ' + b.vol + "</span>" +
      '<span class="rhythm">' + b.rhythm.toUpperCase() + "</span>" +
      '<span class="style">' + b.style + "</span>" +
      '<span class="status ' + STATUS_CLASS[b.status] + '">' + STATUS_LABEL[b.status] + "</span>" +
    "</div>" +
    '<p class="meta">' + b.note + "</p>";
  grid.appendChild(el);
});
