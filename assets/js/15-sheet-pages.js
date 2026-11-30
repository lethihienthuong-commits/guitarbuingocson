// ============================================================
// MODULE JS 15 · sheet-pages.js — TRANG RIÊNG CHO TỪNG BÀI SHEET.
// Nap cuoi cung (sau router + group-tabs). Gom toan bo 340 bai sheet
// Tap 2–14 (SHOP_SHEETS cua module 02 + EXTRA_COLLECTIONS cua module
// 03–05) thanh mot danh muc chung, roi:
//  1) Gan lien ket tu moi the sheet tren tab Sheet nhac toi trang
//     rieng cua bai do (tieu de the, anh xem truoc va dong lien ket
//     "Trang riêng của bài này").
//  2) Dung trang rieng tai dia chi #sheet/<slug>: anh xem truoc nua
//     tren trang dau, ten bai, tac gia, dong thong tin, bo chon giong
//     (doi ca anh xem truoc va video theo giong), nut "Xem video" mo
//     khu video co facade — bam facade thi phat ngay tai cho
//     nhu moi video khac (module 08 xu ly tap trung), nut "Mua sheet
//     nhạc" giu nguyen thong bao mo phong nhu nut Mua tren the.
//  3) Dat tieu de trang "Sheet nhạc [Tên bài] – [Tác giả]" (bai khong
//     ghi tac gia thi chi co ten bai), cap nhat mo ta trang va chen
//     JSON-LD MusicComposition mo ta bai nhac.
//  4) Co link quay lai tab Sheet nhac va link bai truoc / bai tiep
//     theo trong cung mot tap.
// Dinh tuyen: hash #sheet/<slug> khong nam trong ROUTES cua router
// (module 10) nen module nay tu nghe hashchange + lan nap dau; khi
// nguoi xem roi sang tab khac, renderRoute cua router tu an section
// nay (no mang data-page="sheet-detail") va ban boc renderRoute o
// duoi don dep SEO (JSON-LD + mo ta) cua trang rieng.
// ============================================================
(function () {
  "use strict";

  var SITE = "https://guitarbuingocson.vn";

  // ---------- 1) Danh mục chung 340 bài ----------
  var SHEET_PAGES = [];
  var SHEET_PAGE_BY_SLUG = {};
  function addSheetPage(s, vol, style, nhip) {
    var entry = { s: s, vol: vol, style: style, nhip: nhip };
    SHEET_PAGES.push(entry);
    SHEET_PAGE_BY_SLUG[s.slug] = entry;
  }
  if (typeof SHOP_SHEETS !== "undefined") {
    SHOP_SHEETS.forEach(function (s) { addSheetPage(s, 2, "Valse", "3/4"); });
  }
  if (typeof EXTRA_COLLECTIONS !== "undefined") {
    EXTRA_COLLECTIONS.forEach(function (col) {
      col.sheets.forEach(function (s) { addSheetPage(s, col.vol, col.style, col.nhip); });
    });
  }
  // Bài trước / bài tiếp theo trong cùng một tập
  SHEET_PAGES.forEach(function (entry, i) {
    var prev = SHEET_PAGES[i - 1];
    var next = SHEET_PAGES[i + 1];
    entry.prev = prev && prev.vol === entry.vol ? prev : null;
    entry.next = next && next.vol === entry.vol ? next : null;
  });

  function pageTitle(entry) {
    return "Sheet nhạc " + entry.s.title + (entry.s.author ? " – " + entry.s.author : "");
  }
  function pageUrl(entry) {
    return SITE + "/#sheet/" + entry.s.slug;
  }
  function imgFor(entry, key) {
    var s = entry.s;
    return "assets/sheets/" + s.slug + (key ? "-" + key.toLowerCase().replace("#", "%23") : "-trang1") + ".webp";
  }

  // ---------- 2) Gắn liên kết lên từng thẻ sheet ----------
  // sheetCollections (module 03 + 06) giu cac the theo dung thu tu
  // cua SHOP_SHEETS roi EXTRA_COLLECTIONS — khop 1-1 voi SHEET_PAGES.
  var flatCards = [];
  if (typeof sheetCollections !== "undefined") {
    sheetCollections.forEach(function (col) {
      col.cards.forEach(function (c) { flatCards.push(c); });
    });
  }
  if (flatCards.length === SHEET_PAGES.length) {
    SHEET_PAGES.forEach(function (entry, i) {
      var card = flatCards[i];
      var url = "#sheet/" + entry.s.slug;
      var h4 = card.querySelector(".sheet-body h4");
      if (h4) {
        var ta = document.createElement("a");
        ta.className = "sheet-page-link";
        ta.href = url;
        ta.textContent = h4.textContent;
        h4.textContent = "";
        h4.appendChild(ta);
      }
      var pv = card.querySelector(".sheet-preview");
      var img = pv ? pv.querySelector("img") : null;
      if (img) {
        var pa = document.createElement("a");
        pa.className = "pv-link";
        pa.href = url;
        pa.setAttribute("aria-label", "Mở trang riêng của sheet " + entry.s.title);
        img.parentNode.insertBefore(pa, img);
        pa.appendChild(img);
      }
      var body = card.querySelector(".sheet-body");
      if (body) {
        var p = document.createElement("p");
        p.className = "s-page";
        var link = document.createElement("a");
        link.href = url;
        link.textContent = "Trang riêng của bài này →";
        p.appendChild(link);
        body.appendChild(p);
      }
    });
  }

  // ---------- 3) Trang riêng ----------
  var section = document.getElementById("sheet-detail");
  var box = document.getElementById("sheetDetail");
  if (!section || !box) return;

  var descMeta = document.querySelector('meta[name="description"]');
  var defaultDesc = descMeta ? descMeta.getAttribute("content") : null;
  var detailShown = false;

  function setJsonLd(entry) {
    removeJsonLd();
    var s = entry.s;
    var data = {
      "@context": "https://schema.org",
      "@type": "MusicComposition",
      "name": s.title,
      "inLanguage": "vi",
      "url": pageUrl(entry),
      "isPartOf": {
        "@type": "Book",
        "name": "Giáo trình Guitar Đệm Đàn — Tập " + entry.vol + " (" + entry.style + ")",
        "author": { "@type": "Person", "name": "Bùi Ngọc Sơn" }
      }
    };
    if (s.sub) data.alternateName = s.sub;
    if (s.author) data.composer = { "@type": "Person", "name": s.author };
    var firstKey = s.keys && s.keys.length ? s.keys[0] : null;
    data.image = SITE + "/" + imgFor(entry, firstKey);
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = "sheetPageLd";
    tag.textContent = JSON.stringify(data);
    document.head.appendChild(tag);
  }
  function removeJsonLd() {
    var old = document.getElementById("sheetPageLd");
    if (old) old.parentNode.removeChild(old);
  }
  function cleanupDetailSeo() {
    removeJsonLd();
    if (descMeta && defaultDesc) descMeta.setAttribute("content", defaultDesc);
  }

  function renderSheetDetail(entry) {
    var s = entry.s;
    var hasKeys = !!(s.keys && s.keys.length > 0);
    var firstKey = hasKeys ? s.keys[0] : null;
    var keyBtns = hasKeys ? s.keys.map(function (k, i) {
      return '<button class="key-btn" data-key="' + k + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + k + "</button>";
    }).join("") : "";
    var hasVideo = !!(s.video || s.videos || (s.links && s.links.length));
    var navHtml = "";
    if (entry.prev || entry.next) {
      navHtml = '<nav class="sd-nav" aria-label="Bài khác trong cùng tập">' +
        (entry.prev
          ? '<a class="sd-nav-link prev" href="#sheet/' + entry.prev.s.slug + '"><span>← Bài trước · Tập ' + entry.vol + "</span><b>" + entry.prev.s.title + "</b></a>"
          : '<span class="sd-nav-spacer" aria-hidden="true"></span>') +
        (entry.next
          ? '<a class="sd-nav-link next" href="#sheet/' + entry.next.s.slug + '"><span>Bài tiếp theo · Tập ' + entry.vol + " →</span><b>" + entry.next.s.title + "</b></a>"
          : '<span class="sd-nav-spacer" aria-hidden="true"></span>') +
        "</nav>";
    }
    box.innerHTML =
      '<p class="sd-back"><a href="#sheet-nhac">← Quay lại tab Sheet nhạc</a></p>' +
      '<article class="sheet-card sd-card">' +
        '<div class="sd-top">' +
          '<div class="sheet-preview sd-preview">' +
            '<img src="' + imgFor(entry, firstKey) + '" alt="Xem trước nửa trên trang đầu sheet ' + s.title + (firstKey ? " — giọng " + firstKey : "") + '" />' +
            '<span class="fade" aria-hidden="true"></span>' +
            '<span class="pv-lock" aria-hidden="true">' + LOCK_SVG + "</span>" +
            '<span class="pv-note">Xem trước 1/2 trang đầu</span>' +
          "</div>" +
          '<div class="sheet-body sd-body">' +
            "<h1>" + s.title + "</h1>" +
            (s.sub ? '<p class="s-sub">' + s.sub + "</p>" : "") +
            (s.author ? '<p class="s-author">Tác giả: <b>' + s.author + "</b></p>" : "") +
            '<p class="s-meta">' + entry.style + " · Nhịp " + entry.nhip + " · Tập " + entry.vol + " · " + (s.pages > 1 ? s.pages + " trang" : "1 trang") + "</p>" +
            (hasKeys ?
              '<div class="key-pick" role="group" aria-label="Chọn giọng cho sheet ' + s.title + '">' +
                '<span class="kp-label">Giọng:</span>' + keyBtns +
              "</div>" : "") +
            '<div class="sheet-actions">' +
              '<button class="buy-btn" data-buy-detail="' + s.title + '" data-slug="' + s.slug + '">' + CART_SVG + "Mua sheet nhạc</button>" +
              (hasVideo
                ? '<button class="video-toggle" aria-expanded="false">' + PLAY_SVG + "<span>Xem video</span></button>"
                : '<p class="sheet-no-video">Chưa có video riêng · <a href="' + YT_CHANNEL + '" target="_blank" rel="noopener">Xem kênh YouTube ↗</a></p>') +
            "</div>" +
            '<p class="buy-note sd-note" hidden></p>' +
          "</div>" +
        "</div>" +
        '<div class="sheet-video-wrap" hidden></div>' +
      "</article>" +
      navHtml;

    var videoSlot = box.querySelector(".sheet-video-wrap");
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
    // Video đổi theo giọng đang chọn — cùng cách dựng với thẻ sheet
    // (module 02 cho Tập 2, module 06 cho Tập 3–14 gộp về một bản).
    function renderKeyVideo(key) {
      if (s.video) {
        var thumb = entry.vol === 2 ? "assets/scarborough-video.jpg" : "assets/thumbs/" + s.video + ".jpg";
        videoSlot.innerHTML =
          '<div class="sheet-video">' +
            '<p class="sv-label">' + (entry.vol === 2 ? "Video biểu diễn" : "Video đệm hát") + "</p>" +
            '<p class="sv-title">' + s.videoTitle + "</p>" +
            '<button class="facade" data-youtube="' + s.video + '" aria-label="Phát video: ' + s.videoTitle + '">' +
              '<img src="' + thumb + '" alt="Hình xem trước video ' + s.videoTitle + ' trên YouTube" loading="lazy" />' +
              '<span class="play"><i>' + PLAY_SVG + "</i></span>" +
            "</button>" +
          "</div>" + moreHtml;
        return;
      }
      if (!s.videos) { videoSlot.innerHTML = moreHtml; return; }
      var v = key ? s.videos[key] : null;
      if (v) {
        videoSlot.innerHTML =
          '<div class="sheet-video">' +
            '<p class="sv-label">' + (v[2] ? "Video" : "Video đệm hát") + " · Giọng " + key + "</p>" +
            '<p class="sv-title">' + v[1] + "</p>" +
            (v[2] ? '<p class="sv-note">' + v[2] + "</p>" : "") +
            '<button class="facade" data-youtube="' + v[0] + '" aria-label="Phát video: ' + v[1] + '">' +
              '<img src="assets/thumbs/' + v[0] + '.jpg" alt="Hình xem trước video ' + v[1] + ' trên YouTube" loading="lazy" />' +
              '<span class="play"><i>' + PLAY_SVG + "</i></span>" +
            "</button>" +
          "</div>" + moreHtml;
      } else {
        videoSlot.innerHTML =
          '<div class="sheet-video-missing">Giọng ' + key + " chưa có video đệm hát trong playlist Tập " + entry.vol + ". " +
          '<a href="' + YT_CHANNEL + '" target="_blank" rel="noopener">Xem kênh YouTube ↗</a></div>' + moreHtml;
      }
    }
    renderKeyVideo(firstKey);

    var toggleBtn = box.querySelector(".video-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var open = videoSlot.hidden;
        videoSlot.hidden = !open;
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
        toggleBtn.querySelector("span").textContent = open ? "Ẩn video" : "Xem video";
      });
    }

    if (hasKeys) {
      var img = box.querySelector(".sd-preview img");
      box.querySelectorAll(".key-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          box.querySelectorAll(".key-btn").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          var k = btn.getAttribute("data-key");
          img.src = imgFor(entry, k);
          img.alt = "Xem trước nửa trên trang đầu sheet " + s.title + " — giọng " + k;
          renderKeyVideo(k);
        });
      });
    }

    // Nút Mua trên trang riêng: cùng thông báo mô phỏng như nút Mua
    // trên thẻ (thanh toán thật làm ở bước sau).
    var buyBtn = box.querySelector("[data-buy-detail]");
    var note = box.querySelector(".sd-note");
    if (buyBtn && note) {
      buyBtn.addEventListener("click", function () {
        note.innerHTML = "<b>" + buyBtn.getAttribute("data-buy-detail") + ":</b> Tính năng thanh toán sẽ có sau — sau khi thanh toán bạn sẽ tải được đầy đủ sheet nhạc.";
        note.hidden = false;
        note.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  function showSheetDetail(entry) {
    detailShown = true;
    renderSheetDetail(entry);
    document.querySelectorAll("[data-page]").forEach(function (el) {
      el.classList.toggle("page-active", el === section);
    });
    var banner = document.getElementById("pageBanner");
    if (banner) banner.hidden = true;
    var pager = document.getElementById("pagePager");
    if (pager) pager.innerHTML = "";
    document.title = pageTitle(entry);
    if (descMeta) {
      descMeta.setAttribute("content",
        pageTitle(entry) + ". " + entry.style + " · Nhịp " + entry.nhip +
        " · Giáo trình Guitar Đệm Đàn Tập " + entry.vol +
        " của Bùi Ngọc Sơn — xem trước nửa trang đầu, chọn giọng, xem video đệm hát ngay trên trang.");
    }
    setJsonLd(entry);
    if (typeof syncGroupTabs === "function") syncGroupTabs("sheet-nhac");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- 4) Định tuyến #sheet/<slug> ----------
  function slugFromHash() {
    var m = window.location.hash.match(/^#\/?sheet\/(.+)$/);
    return m ? m[1] : null;
  }
  function handleSheetHash() {
    var slug = slugFromHash();
    if (!slug) return false;
    var entry = SHEET_PAGE_BY_SLUG[slug];
    if (entry) { showSheetDetail(entry); return true; }
    if (typeof goToRoute === "function") goToRoute("sheet-nhac");
    return true;
  }

  // Router vẽ lại một tab thường → dọn JSON-LD / mô tả của trang riêng.
  if (typeof renderRoute === "function") {
    var baseRenderRoute2 = renderRoute;
    renderRoute = function (route) {
      detailShown = false;
      baseRenderRoute2(route);
      cleanupDetailSeo();
    };
  }

  window.addEventListener("hashchange", function () {
    if (handleSheetHash()) return;
    // Quay lại (Back) từ trang riêng về một hash tab thường mà router
    // bỏ qua vì trùng trang hiện tại — tự vẽ lại tab đó cho đúng.
    if (detailShown && typeof renderRoute === "function") {
      var r = typeof routeFromHash === "function" ? routeFromHash() : null;
      renderRoute(r || currentRoute);
    }
  });

  handleSheetHash();
})();
