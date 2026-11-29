// ============================================================
// MODULE JS 00 · shared.js — Ham dung chung nap som nhat. sheetNorm duoc cac module 02, 06 va 07 dung nen phai dinh nghia o day, truoc tat ca cac module do.
// ============================================================
// Chuẩn hoá chuỗi để tìm kiếm sheet: bỏ dấu tiếng Việt, chữ thường.
function sheetNorm(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}
