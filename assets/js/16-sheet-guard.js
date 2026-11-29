// ============================================================
// MODULE JS 16 · sheet-guard.js — CANH TAB SHEET NHẠC, nap cuoi
// cung (sau module 15). Tab Sheet nhac la tab duy nhat ma toan bo
// noi dung do mot chuoi module phu thuoc lan nhau dung nen:
// 02 (the Tap 2) -> 03 (khoi tao sheetCollections +
// EXTRA_COLLECTIONS) -> 04, 05 (du lieu Tap 6-14) -> 06 (dung the
// Tap 3-14) -> 07 (danh muc + tim kiem) -> 15 (trang rieng tung
// bai). Chi can MOT file trong chuoi tai loi (mang di dong chap
// chon, trinh xem trong ung dung phuc vu thieu mot file...) la
// cac module sau vang theo: tab con lai cac tieu de bo voi luoi
// trong, o tim kiem chet — trong khi moi tab khac van chay binh
// thuong, dung nhu loi nguoi xem bao "tab Sheet nhac bi loi".
//
// Module nay kiem tra suc khoe tab ngay sau khi trang tai xong
// va tu cuu theo dung doan chuoi bi dut:
//  - Du the + du 12 bo Tap 3-14 + tim kiem song: khong can thiep.
//  - Chua co the nao: nap lai ca chuoi tu dau.
//  - Thieu han EXTRA_COLLECTIONS (module 03 dut): nap lai tu 03.
//  - EXTRA_COLLECTIONS chua du 12 bo (04 hoac 05 dut): nap lai
//    tu 03 (03 tu khoi tao lai hai mang nen khong trung the).
//  - Du lieu du nhung module 06 dut giua chung: cat
//    sheetCollections ve chi con Tap 2, xoa cac luoi Tap 3-14
//    roi nap lai rieng 06.
//  - Du the nhung mat tim kiem (07 dut): nap lai rieng 07.
// Sau khi cuu ma tab van chua khoe, hien thong bao ro rang kem
// nut "Tai lai trang" ngay trong tab, thay vi de tab hong im
// lang. Khi trang tai binh thuong, module nay khong lam gi ca.
// Cac nhanh cuu co tinh khong nap lai module 15 o nhung cho the
// da duoc gan lien ket trang rieng, tranh boc link long nhau;
// the duoc cuu van dung duoc day du (xem truoc, chon giong,
// video, mua), chi thieu rieng lien ket trang rieng cua bai.
// ============================================================
(function () {
  "use strict";

  // Dung thu tu nap goc trong index.html.
  var CHAIN = [
    "assets/js/00-shared.js",              // 0
    "assets/js/02-sheet-tap2.js",          // 1
    "assets/js/03-sheet-data-tap3-5.js",   // 2
    "assets/js/04-sheet-data-tap6-10.js",  // 3
    "assets/js/05-sheet-data-tap11-14.js", // 4
    "assets/js/06-sheet-shop.js",          // 5
    "assets/js/07-sheet-catalog.js",       // 6
    "assets/js/15-sheet-pages.js"          // 7
  ];
  var EXTRA_GRIDS = ["sheetGrid3", "sheetGrid4", "sheetGrid5", "sheetGrid6",
    "sheetGrid7", "sheetGrid8", "sheetGrid9", "sheetGrid10", "sheetGrid11",
    "sheetGrid12", "sheetGrid13", "sheetGrid14"];
  var EXPECTED_COLLECTIONS = 12; // Tap 3-14

  function cardCount() {
    return document.querySelectorAll("#sheet-nhac .sheet-card").length;
  }
  function expectedCount() {
    if (typeof SHOP_SHEETS === "undefined" || typeof EXTRA_COLLECTIONS === "undefined") return null;
    var n = SHOP_SHEETS.length;
    EXTRA_COLLECTIONS.forEach(function (col) { n += col.sheets.length; });
    return n;
  }
  function dataComplete() {
    return typeof EXTRA_COLLECTIONS !== "undefined" && EXTRA_COLLECTIONS.length === EXPECTED_COLLECTIONS;
  }
  function searchAlive() {
    return typeof applySheetFilter === "function";
  }
  function healthy() {
    var exp = expectedCount();
    return exp !== null && dataComplete() && cardCount() === exp && searchAlive();
  }

  function showNotice() {
    var tools = document.querySelector(".sheet-tools");
    if (!tools || document.getElementById("sheetGuardNote")) return;
    var p = document.createElement("p");
    p.id = "sheetGuardNote";
    p.className = "sheet-guard-note";
    p.setAttribute("role", "alert");
    p.innerHTML = "Mục Sheet nhạc chưa tải xong — có thể do mạng chập chờn làm thiếu một phần dữ liệu của tab này. " +
      '<button type="button" id="sheetGuardRetry">Tải lại trang</button>';
    tools.appendChild(p);
    var btn = document.getElementById("sheetGuardRetry");
    if (btn) btn.addEventListener("click", function () { window.location.reload(); });
  }

  function clearIds(ids) {
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = "";
    });
    var ge = document.getElementById("sheetGridEmpty");
    if (ge && ge.parentNode) ge.parentNode.removeChild(ge);
  }

  // Nap tuan tu CHAIN[from..to) roi goi done.
  function loadChain(from, to, done) {
    if (from >= to) { done(); return; }
    var s = document.createElement("script");
    s.src = CHAIN[from] + "?sheet-retry=1";
    s.onload = function () { loadChain(from + 1, to, done); };
    s.onerror = function () { loadChain(from + 1, to, done); };
    document.body.appendChild(s);
  }

  var recovering = false;
  function finish() {
    if (!healthy()) showNotice();
  }
  function check() {
    if (healthy() || recovering) return;
    recovering = true;
    var n = cardCount();
    if (n === 0) {
      // Dut tu dau chuoi: xoa sach vung dung the roi nap lai het.
      clearIds(["sheetGrid", "sheetList"].concat(EXTRA_GRIDS));
      loadChain(0, CHAIN.length, finish);
    } else if (typeof EXTRA_COLLECTIONS === "undefined") {
      // Module 03 dut (06, 07 chua chay dung duoc): nap lai tu 03,
      // kem ca 15 vi luc tai dau chua the nao duoc gan lien ket.
      clearIds(["sheetList"]);
      loadChain(2, CHAIN.length, finish);
    } else if (!dataComplete()) {
      // Thieu du lieu mot vai tap (04/05 dut): 03 khoi tao lai ca
      // hai mang nen chi can xoa cac luoi Tap 3-14 va chay lai tu
      // 03 den 07. Khong chay lai 15: cac the cu da co lien ket.
      clearIds(["sheetList"].concat(EXTRA_GRIDS));
      loadChain(2, 7, finish);
    } else if (!searchAlive()) {
      // Du the, chi mat tim kiem: nap lai rieng 07 (don danh muc
      // truoc vi 07 dung lai cac dong trong #sheetList).
      clearIds(["sheetList"]);
      loadChain(6, 7, finish);
    } else {
      // Du lieu du, tim kiem song, nhung the thieu (06 dut giua
      // chung): cat sheetCollections ve chi con muc Tap 2 o dau,
      // xoa luoi Tap 3-14 roi nap lai rieng 06, loc lai tu khoa.
      if (typeof sheetCollections !== "undefined" && sheetCollections.length > 1) {
        sheetCollections.length = 1;
      }
      clearIds(EXTRA_GRIDS);
      loadChain(5, 6, function () {
        if (searchAlive()) applySheetFilter();
        finish();
      });
    }
  }

  // Cac module classic o cuoi body da chay xong truoc
  // DOMContentLoaded; cho them mot nhip ngan de chac chan.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(check, 600); });
  } else {
    setTimeout(check, 600);
  }
})();
