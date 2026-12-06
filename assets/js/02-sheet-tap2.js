// ============================================================
// MODULE JS 02 · sheet-tap2.js — Du lieu 32 sheet Tap 2 (SHOP_SHEETS), icon dung chung va dung the sheet Tap 2. Khai bao sheetGrid/sheetCards cho cac module sau.
// ============================================================
// ---------- Trang Sheet nhạc: cửa hàng sheet Tập 2 — Valse (nhịp 3/4) ----------
// 32 bài từ Giáo trình Đệm Đàn Guitar Tập 2 do Bùi Ngọc Sơn ký âm.
// Tác giả đọc từ đầu trang của chính file PDF; bài không ghi tác giả thì để trống.
// Mỗi thẻ chỉ hiển thị xem trước nửa trên của trang đầu (ảnh đã cắt sẵn trong assets/sheets/).
// Video: đối chiếu từ playlist YouTube "Tập 2 - Nhịp 3/4 - Điệu Valse - GIÁO TRÌNH GUITAR ĐỆM HÁT"
// (PL8_S-ebgMkQFza9xFph2b6KxSj3jmjJuu) — video ID và tiêu đề đọc trực tiếp từ dữ liệu trang playlist,
// khớp đúng số thứ tự + tiêu đề. videos = video đệm hát theo từng giọng; links = các video còn lại của bài.
// Giọng/bài không có video đã xác minh thì không gắn trường videos — thẻ giữ link chung về kênh.
var SHOP_SHEETS = [
  { slug: "tinh-nong-chay", title: "Tình Nồng Cháy", sub: "Over And Over · Tumbalalaika", author: "Dân ca Do Thái · Lời Việt: Anh Bằng", keys: ["Am", "Em"], pages: 1,
    videos: { "Am": ["hhas_3fcR_c", "Tình Nồng Cháy - Am - hướng dẫn đệm hát"], "Em": ["IMvR4YPv1Sc", "Tình Nồng Cháy - Em - hướng dẫn đệm hát"] },
    links: [["RlydmkNWZ2o", "Tình Nồng Cháy (Over And Over) - Am"], ["vQq9VY7BNrc", "Tình Nồng Cháy - Am - hát nốt"], ["blTQkIbGl1s", "Tình Nồng Cháy - Am - hát lời"], ["r8ZP42-WEzw", "Tình Nồng Cháy - Em - hát nốt"], ["IVdklkhjK7w", "Tình Nồng Cháy - Em - hát lời"]] },
  { slug: "13-jours-en-france", title: "13 Jours En France", sub: "", author: "Francis Lai", keys: ["Am", "Em"], pages: 1 },
  { slug: "bai-ca-hy-vong", title: "Bài Ca Hy Vọng", sub: "", author: "Văn Ký", keys: ["C", "G"], pages: 1,
    videos: { "C": ["S_2GpQFHJNY", "Bài Ca Hy Vọng - C - đệm hát"], "G": ["kK8WuOwUAwM", "Bài Ca Hy Vọng - G - đệm hát"] },
    links: [["Gj1kOOzU1EM", "BÀI CA HY VỌNG - Hướng dẫn đệm hát"], ["1grgHtN57OA", "Bài Ca Hy Vọng - C - hát nốt"], ["lUsLWTPHa4Q", "Bài Ca Hy Vọng - C - hát lời"], ["ZQQOrVZG1UU", "Bài Ca Hy Vọng - G - hát nốt"], ["_QqJ6pbr2io", "Bài Ca Hy Vọng - G - hát lời"]] },
  { slug: "buoc-chan-le-loi", title: "Bước Chân Lẻ Loi", sub: "", author: "Nguyễn Hà", keys: ["Am", "Dm"], pages: 1,
    videos: { "Am": ["TWjysfNazkk", "Bước Chân Lẻ Loi - Am - đệm hát"], "Dm": ["D-9WVJT4YUo", "Bước Chân Lẻ Loi - Dm - hướng dẫn đệm hát"] },
    links: [["yk1pljy68GE", "Bước Chân Lẻ Loi - Dm - hướng dẫn đệm hát"], ["s2S4ugmTyjA", "Bước Chân Lẻ Loi - Am - hát nốt"], ["Pbi_LS1fArI", "Bước Chân Lẻ Loi - Am - hát lời"], ["JwHVZQfVnIY", "Bước Chân Lẻ Loi - Dm - hát nốt"]] },
  { slug: "bui-phan", title: "Bụi Phấn", sub: "", author: "Vũ Hoàng – Lê Văn Lộc", keys: ["C", "G"], pages: 1,
    videos: { "C": ["lBTKBEDcmEA", "Bụi Phấn - C - đệm hát"], "G": ["C3vrlF2KWZ0", "Bụi Phấn - G - hướng dẫn đệm hát"] },
    links: [["iYbvZY60zzs", "Bụi Phấn - C - hát nốt"], ["uA7KdwVfVO4", "Bụi Phấn - C - hát lời"], ["kdCcezin5_Q", "Bụi Phấn - G - hát nốt"], ["KnX1_GvGfZ4", "Bụi Phấn - G - hát lời"]] },
  { slug: "chac-ai-do-se-ve", title: "Chắc Ai Đó Sẽ Về", sub: "", author: "Sơn Tùng", keys: ["C", "G"], pages: 1,
    videos: { "C": ["mo8ikbCMy4U", "Chắc Ai Đó Sẽ Về - C - đệm hát"], "G": ["waNeEPeN_-k", "Chắc Ai Đó Sẽ Về - G - Đệm hát"] },
    links: [["J-7z78s-8TE", "Chắc Ai Đó Sẽ Về - C - hát nốt"], ["Pt4FSo0K1N0", "Chắc Ai Đó Sẽ Về - G - Hát nốt"], ["G-37HQvYW7E", "Chắc Ai Đó Sẽ Về - G - hát lời"]] },
  { slug: "con-kenh-xanh-xanh", title: "Con Kênh Xanh Xanh", sub: "", author: "Ngô Huỳnh", keys: ["C", "G"], pages: 1,
    videos: { "C": ["X4n7kB1yEV4", "Con Kênh Xanh Xanh - C - đệm hát"], "G": ["uZES4dO4PhY", "Con Kênh Xanh Xanh - G - đệm hát"] },
    links: [["p8IXuJ4oDAA", "Con Kênh Xanh Xanh - C - hát nốt"], ["Vs19XjhWw0c", "Con Kênh Xanh Xanh - C - hát lời"], ["BhS-8XUqK88", "Con Kênh Xanh Xanh - G - hát nốt"], ["C2PcegmXgKM", "Con Kênh Xanh Xanh - G - hát lời"]] },
  { slug: "cay-dan-bo-quen", title: "Cây Đàn Bỏ Quên", sub: "", author: "Phạm Duy", keys: ["Am", "Dm"], pages: 1,
    videos: { "Am": ["863uSst6v60", "Cây Đàn Bỏ Quên - Am - hướng dẫn đệm hát"], "Dm": ["oKwmP5CRwCM", "Cây Đàn Bỏ Quên - Dm - đệm hát"] },
    links: [["x8gStLQBV0I", "Cây Đàn Bỏ Quên - Am - hát nốt"], ["4zOBAevxuJ8", "CÂY ĐÀN BỎ QUÊN - Am - Hướng dẫn đệm hát"], ["D8IG8oXen_0", "Cây Đàn Bỏ Quên - Dm - hát nốt"], ["4I7csCHPgRU", "Cây Đàn Bỏ Quên - Dm - hát lời"]] },
  { slug: "domino", title: "Domino", sub: "", author: "Louis Ferrari · Lời Việt: Hương Huyền Trinh", keys: ["Am", "Dm", "Em"], pages: 1,
    videos: { "Am": ["wIQF37iBqC4", "Domino - Am - đệm hát"], "Dm": ["AlvblnS0Cr0", "Domino - Dm - đệm hát"] },
    links: [["J1Q4eKrZEDU", "Domino - Am - hát nốt"], ["qZDb0KEzIMc", "Domino - Am - hát lời"], ["okPdSLtO8U0", "Domino - Dm - hát nốt"]] },
  { slug: "da-khuc", title: "Dạ Khúc", sub: "", author: "Quốc Bảo", keys: ["Am", "Dm"], pages: 1,
    videos: { "Am": ["KLn0Y8oCGbc", "Dạ Khúc - Am - đệm hát"], "Dm": ["w3gapGa_VPs", "Dạ Khúc - Dm - đệm hát"] },
    links: [["oBbKdFp8TKc", "Dạ Khúc - Am [GUITAR ĐỆM HÁT]"], ["uQWhKjDGQcY", "Dạ Khúc - Am - hát nốt"], ["_qdwFKAWgcg", "Dạ Khúc - Dm - hát nốt"]] },
  { slug: "edelweiss", title: "Edelweiss", sub: "The Sound of Music", author: "Richard Rogers · Lời: Oscar Hammerstein", keys: ["C", "G"], pages: 1 },
  { slug: "greensleeves", title: "Greensleeves", sub: "", author: "English folk song (dân ca Anh)", keys: ["Am"], pages: 1 },
  { slug: "hay-yeu-nhau-di", title: "Hãy Yêu Nhau Đi", sub: "", author: "Trịnh Công Sơn", keys: ["C", "G"], pages: 1,
    videos: { "C": ["CDWwhRlUtWY", "HÃY YÊU NHAU ĐI - C - đệm hát"], "G": ["dvpB6YTTuI0", "Hãy Yêu Nhau Đi - G - đệm hát"] },
    links: [["zzwKcgUp0v8", "Hãy Yêu Nhau Đi - C - hát nốt"], ["KKxegXRIXWE", "Hãy Yêu Nhau Đi - G - hát nốt"], ["MQrU-7zmZI4", "Hãy Yêu Nhau Đi - G - hát lời"]] },
  { slug: "ly-ruou-mung", title: "Ly Rượu Mừng", sub: "", author: "Phạm Đình Chương", keys: ["C", "G"], pages: 2,
    videos: { "C": ["WXn7jsooWeA", "Ly Rượu Mừng - C - đệm hát"] },
    links: [["xINik_42IZ4", "Ly Rượu Mừng - C - hát nốt"]] },
  { slug: "lang-toi", title: "Làng Tôi", sub: "", author: "Văn Cao", keys: ["C", "G"], pages: 1,
    videos: { "C": ["QNfh1OSAHvs", "Làng Tôi - C - đệm hát"], "G": ["dBMeimb_KHA", "Làng Tôi - G - đệm hát"] },
    links: [["yHGUUol-s9g", "Làng Tôi - C - hát nốt"], ["05O2QNGkegQ", "Làng Tôi - G - hát nốt"], ["AVfipgtkNcI", "Làng Tôi - G - hát lời"]] },
  { slug: "lang-du", title: "Lãng Du", sub: "L'aventura", author: "Éric Charden · Lời Việt: Nguyễn Duy Biên", keys: ["Am", "Dm", "Em"], pages: 1,
    videos: { "Am": ["M_PtvYgFmgI", "Lãng Du - Am - đệm hát"], "Em": ["cZybC30sWYQ", "Lãng Du - Em - đệm hát"] },
    links: [["RS3_7csFeUM", "Lãng Du - Am - hát nốt"], ["YJoTJwb2lVE", "Lãng Du - Em - hát nốt"]] },
  { slug: "mariage-damour", title: "Mariage D'amour", sub: "", author: "Paul de Senneville", keys: ["Am", "Gm"], pages: 1 },
  { slug: "mua-xuan-dau-tien", title: "Mùa Xuân Đầu Tiên", sub: "", author: "Văn Cao", keys: ["Am", "Dm"], pages: 1,
    videos: { "Am": ["g1ptbBFmvus", "Mùa Xuân Đầu Tiên - Am - đệm hát"], "Dm": ["EQ4OutgThBo", "Mùa Xuân Đầu Tiên - Dm - đệm hát"] },
    links: [["cigtMVv_gYE", "Mùa Xuân Đầu Tiên - Am - hát nốt"], ["npjlQBolvzE", "Mùa Xuân Đầu Tiên - Dm - hát nốt"], ["O9YiuYl3USw", "Mùa Xuân Đầu Tiên - Dm - hát lời"]] },
  { slug: "me-hien-yeu-dau", title: "Mẹ Hiền Yêu Dấu", sub: "Maman Oh Maman", author: "Claude Carrère & Jim Larriaga", keys: ["Am", "Em"], pages: 1,
    videos: { "Am": ["hCtPWtaDgAk", "Mẹ Hiền Yêu Dấu - Am - đệm hát"], "Em": ["upEDzg0yGlM", "Mẹ Hiền Yêu Dấu - Em - đệm hát"] },
    links: [["kmYfct2Ags8", "Mẹ Hiền Yêu Dấu(Maman Oh Maman)"], ["HfU2QpdAvvM", "MẸ HIỀN YÊU DẤU - đệm hát"], ["c3QRLu9KfW8", "Mẹ Hiền Yêu Dấu - Am - hát nốt"], ["U118b2eggqI", "Mẹ Hiền Yêu Dấu - Am - hát lời"], ["YiZJI5J-194", "Mẹ Hiền Yêu Dấu - Em - hát nốt"], ["TsBI4XQc8lI", "Mẹ Hiền Yêu Dấu - Em - hát lời"]] },
  { slug: "ngan-thu-ao-tim", title: "Ngàn Thu Áo Tím", sub: "", author: "Hoàng Trọng · Lời: Vĩnh Phúc", keys: ["C", "E"], pages: 1,
    videos: { "C": ["adyE4rJNilE", "Ngàn Thu Áo Tím - C - đệm hát"] },
    links: [["-oaiYeaUiUA", "Ngàn Thu Áo Tím - C - hát nốt"], ["dmLbe_x6GLg", "Ngàn Thu Áo Tím - C - hát lời"], ["z_6LEgb4Ozw", "Ngàn Thu Áo Tím - E - hát nốt"]] },
  { slug: "ngay-mua", title: "Ngày Mùa", sub: "", author: "Văn Cao", keys: ["C", "F", "G"], pages: 1,
    videos: { "C": ["vx-U07cAEKw", "Ngày Mùa - C - hướng dẫn đệm hát"], "F": ["Xm7MU2LNNAs", "Ngày Mùa - F - đệm hát"] },
    links: [["nfklyTIRNZw", "Ngày Mùa - C - hát nốt"], ["nVvYOdVZlXM", "Ngày Mùa - C - hát lời"], ["cuZihLwhLCM", "Ngày Mùa - F - hát nốt"], ["MQEf6Ka4dIY", "NGÀY MÙA - Đệm Hát"]] },
  { slug: "nho-oi", title: "Nhỏ Ơi", sub: "", author: "Quang Nhật", keys: ["Am", "Dm", "Em"], pages: 1,
    videos: { "Am": ["GqKhUtRPsQg", "Nhỏ Ơi - Am - đệm hát"], "Em": ["xvRCUPSnimc", "Nhỏ Ơi - Em - đệm hát"] },
    links: [["GNi20PgQ2mU", "Nhỏ Ơi - Am - hát nốt"], ["JLkHbxW_sK0", "Nhỏ Ơi - Em - hát nốt"], ["PE_kX0ToPT0", "Nhỏ Ơi - đệm hát"]] },
  { slug: "que-sera-sera", title: "Que Sera Sera", sub: "", author: "", keys: ["C", "G"], pages: 1,
    videos: { "C": ["kOSjetn2OBk", "Que Sera - C - đệm hát"] },
    links: [["SgQaPAxbFgc", "Que Sera - C - hát nốt"]] },
  { slug: "que-em-mien-trung-du", title: "Quê Em Miền Trung Du", sub: "", author: "Nguyễn Đức Toàn", keys: ["C", "G"], pages: 1,
    videos: { "C": ["dm79m_QAOPk", "Quê Em Miền Trung Du - C - đệm hát"], "G": ["KVPoi_Knbyo", "Quê Em Miền Trung Du - G - đệm hát"] },
    links: [["uT2og8k6A5k", "Quê Em Miền Trung Du - C - hát nốt"], ["xfxXcsEAzlE", "Quê Em Miền Trung Du - G - hát nốt"]] },
  { slug: "rong-choi", title: "Rong Chơi Cuối Trời Phiêu Lãng", sub: "", author: "Hoàng Thi Thơ", keys: ["Am", "Dm"], pages: 1,
    videos: { "Am": ["og0wG1hkxX0", "Rong Chơi Cuối Trời Phiêu Lãng - Am - đệm hát"] },
    links: [["CRwJt0QnD_Q", "Rong Chơi Cuối Trời Phiêu Lãng - Am - hát nốt"], ["P7dnEwbvFgc", "Rong Chơi Cuối Trời Phiêu Lãng - Am - hát lời"]] },
  { slug: "scarborough-fair", title: "Scarborough Fair", sub: "", author: "Traditional (nhạc truyền thống Anh)", keys: ["Am", "Em"], pages: 1, video: "3XrqUzxAViQ", videoTitle: "Scarborough Fair — Guitar semi classic" },
  { slug: "ta-chang-con-ai", title: "Ta Chẳng Còn Ai", sub: "", author: "Đức Trí", keys: ["Am", "Em"], pages: 1 },
  { slug: "truong-lang-toi", title: "Trường Làng Tôi", sub: "", author: "Phạm Trọng Cầu", keys: ["C", "G"], pages: 1,
    videos: { "C": ["JDhHKIJVoDk", "Trường Làng Tôi - C - đệm hát"], "G": ["Fb9thwQSEKo", "Trường Làng Tôi - G - đệm hát"] },
    links: [["fXu_2-fWHjs", "Trường Làng Tôi - C - hát nốt"], ["jW-12YakmtM", "Trường Làng Tôi - C - hát lời"], ["s62k83DIUbc", "Trường Làng Tôi - G - hát nốt"]] },
  { slug: "tim-ve-chon-cu", title: "Tìm Về Chốn Cũ", sub: "Santa Lucia", author: "Dân ca Ý · Lời Việt: Nguyễn Hoàng Đô", keys: ["C", "G"], pages: 1,
    videos: { "G": ["DBS0yQ5x42s", "Tìm Về Chốn Cũ - G - đệm hát"] },
    links: [["QmjgPdDBMyo", "Tìm Về Chốn Cũ - G - hát nốt"], ["eJCSbeitpN4", "Tìm Về Chốn Cũ(Santa Lucia)"]] },
  { slug: "tinh-han", title: "Tình Hận", sub: "Delilah", author: "Leslie David Reed · Lời Việt: Phạm Duy", keys: ["Am", "Em"], pages: 1,
    videos: { "Am": ["ZsOD3Hb3dRI", "Tình Hận - Am - đệm hát"], "Em": ["j4avC0YQTec", "Tình Hận - Em - đệm hát"] },
    links: [["tE9P4LdiooE", "Tình Hận - Am - hát nốt"], ["EnAgbtcmYj0", "Tình Hận - Em - hát nốt"]] },
  { slug: "duong-xua", title: "Đường Xưa", sub: "", author: "Quốc Dũng · Lời: Nguyễn Đức Cường", keys: ["Am", "Em"], pages: 1,
    videos: { "Am": ["F505ebDU_W4", "ĐƯỜNG XƯA - Am - đệm hát"], "Em": ["GR0QKm5Lgj4", "Đường Xưa - Em - đệm hát"] },
    links: [["zGzIW-OTs9s", "Đường Xưa - Am - hát nốt"], ["kc6ayglI0F8", "Đường Xưa - Em - hát nốt"]] },
  { slug: "de-gio-cuon-di", title: "Để Gió Cuốn Đi", sub: "", author: "Trịnh Công Sơn", keys: ["C", "G"], pages: 1,
    videos: { "C": ["bKBsHKlH4F8", "Để Gió Cuốn Đi - C - đệm hát"], "G": ["8O6PoP-5loA", "Để Gió Cuốn Đi - G - đệm hát"] },
    links: [["WEwJFIIrk1k", "Để Gió Cuốn Đi - C - hát nốt"], ["mdujJwaS0Zc", "Để Gió Cuốn Đi - G - hát nốt"], ["ew3lve4aLWc", "Để Gió Cuốn Đi - G - hát lời"]] }
];

var LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3H9zm3 4a2 2 0 0 1 1 3.73V19a1 1 0 1 1-2 0v-1.27A2 2 0 0 1 12 14z"/></svg>';
var CART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.16 14h9.69c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 21.3 5H5.21l-.94-2H1v2h2l3.6 7.59L5.24 17A2 2 0 0 0 7 22h12v-2H7l.16-2z"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
var YT_CHANNEL = "https://www.youtube.com/@guitarbuingocson";

var sheetGrid = document.getElementById("sheetGrid");
var sheetCards = [];
if (sheetGrid) {
  SHOP_SHEETS.forEach(function (s) {
    var card = document.createElement("article");
    card.className = "sheet-card";
    card.setAttribute("data-nhip", "3/4");
    card.setAttribute("data-search", sheetNorm(s.title + " " + (s.sub || "") + " " + (s.author || "") + " valse 3/4 tap 2"));
    var firstKey = s.keys[0];
    var keyBtns = s.keys.map(function (k, i) {
      return '<button class="key-btn" data-key="' + k + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + k + "</button>";
    }).join("");
    var hasVideo = !!(s.video || s.videos);
    card.innerHTML =
      '<div class="sheet-preview">' +
        '<img src="assets/sheets/' + s.slug + "-" + firstKey.toLowerCase() + '.webp" alt="Xem trước nửa trên trang đầu sheet ' + s.title + ' — giọng ' + firstKey + '" loading="lazy" />' +
        '<span class="fade" aria-hidden="true"></span>' +
        '<span class="pv-lock" aria-hidden="true">' + LOCK_SVG + "</span>" +
        '<span class="pv-note">Xem trước 1/2 trang đầu</span>' +
      "</div>" +
      '<div class="sheet-body">' +
        "<h4>" + s.title + "</h4>" +
        (s.sub ? '<p class="s-sub">' + s.sub + "</p>" : "") +
        (s.author ? '<p class="s-author">Tác giả: <b>' + s.author + "</b></p>" : "") +
        '<p class="s-meta">Valse · Nhịp 3/4 · Tập 2 · ' + (s.pages > 1 ? s.pages + " trang" : "1 trang") + "</p>" +
        '<div class="key-pick" role="group" aria-label="Chọn giọng cho sheet ' + s.title + '">' +
          '<span class="kp-label">Giọng:</span>' + keyBtns +
        "</div>" +
        '<div class="sheet-actions">' +
          '<button class="buy-btn" data-buy="' + s.title + '" data-slug="' + s.slug + '">' + CART_SVG + "Mua sheet</button>" +
          (hasVideo
            ? '<button class="video-toggle" aria-expanded="false">' + PLAY_SVG + "<span>Xem video</span></button>"
            : '<p class="sheet-no-video">Chưa có video riêng · <a href="' + YT_CHANNEL + '" target="_blank" rel="noopener">Xem kênh YouTube ↗</a></p>') +
        "</div>" +
      "</div>";
    var videoSlot = document.createElement("div");
    videoSlot.className = "sheet-video-wrap";
    videoSlot.hidden = true;
    card.appendChild(videoSlot);
    sheetGrid.appendChild(card);
    sheetCards.push(card);

    // Video của bài lấy từ playlist Tập 2 trên YouTube và đổi theo giọng đang chọn.
    // Khu vực video ẩn mặc định — chỉ hiện khi người xem bấm “Xem video”.
    var moreHtml = "";
    if (s.links && s.links.length) {
      moreHtml =
        '<div class="sheet-more">' +
          '<p class="sm-label">Video khác của bài này</p>' +
          "<ul>" +
          s.links.map(function (l) {
            return '<li><a href="https://www.youtube.com/watch?v=' + l[0] + '" target="_blank" rel="noopener">' + l[1] + " ↗</a></li>";
          }).join("") +
          "</ul>" +
        "</div>";
    }
    function renderKeyVideo(key) {
      if (s.video) {
        videoSlot.innerHTML =
          '<div class="sheet-video">' +
            '<p class="sv-label">Video biểu diễn</p>' +
            '<p class="sv-title">' + s.videoTitle + "</p>" +
            '<button class="facade" data-youtube="' + s.video + '" aria-label="Phát video: ' + s.videoTitle + '">' +
              '<img src="assets/scarborough-video.jpg" alt="Hình xem trước video ' + s.videoTitle + ' trên YouTube" loading="lazy" />' +
              '<span class="play"><i>' + PLAY_SVG + "</i></span>" +
            "</button>" +
          "</div>";
        return;
      }
      if (!s.videos) { videoSlot.innerHTML = ""; return; }
      var v = s.videos[key];
      if (v) {
        videoSlot.innerHTML =
          '<div class="sheet-video">' +
            '<p class="sv-label">Video đệm hát · Giọng ' + key + "</p>" +
            '<p class="sv-title">' + v[1] + "</p>" +
            '<button class="facade" data-youtube="' + v[0] + '" aria-label="Phát video: ' + v[1] + '">' +
              '<img src="assets/thumbs/' + v[0] + '.jpg" alt="Hình xem trước video ' + v[1] + ' trên YouTube" loading="lazy" />' +
              '<span class="play"><i>' + PLAY_SVG + "</i></span>" +
            "</button>" +
          "</div>" + moreHtml;
      } else {
        videoSlot.innerHTML =
          '<div class="sheet-video-missing">Giọng ' + key + ' chưa có video đệm hát trong playlist Tập 2. ' +
          '<a href="' + YT_CHANNEL + '" target="_blank" rel="noopener">Xem kênh YouTube ↗</a></div>' + moreHtml;
      }
    }
    renderKeyVideo(firstKey);

    var toggleBtn = card.querySelector(".video-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var open = videoSlot.hidden;
        videoSlot.hidden = !open;
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
        toggleBtn.querySelector("span").textContent = open ? "Ẩn video" : "Xem video";
      });
    }

    var img = card.querySelector(".sheet-preview img");
    card.querySelectorAll(".key-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        card.querySelectorAll(".key-btn").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var k = btn.getAttribute("data-key");
        img.src = "assets/sheets/" + s.slug + "-" + k.toLowerCase() + ".webp";
        img.alt = "Xem trước nửa trên trang đầu sheet " + s.title + " — giọng " + k;
        renderKeyVideo(k);
      });
    });
  });
}
