// ============================================================
// MODULE JS 06 · sheet-shop.js — Dung the cho cac bo sheet EXTRA_COLLECTIONS (Tap 3-14) va xu ly nut Mua sheet (thong bao thanh toan). Can module 02-05 chay truoc.
// ============================================================
EXTRA_COLLECTIONS.forEach(function (col) {
  var grid = document.getElementById(col.gridId);
  if (!grid) return;
  var cards = [];
  col.sheets.forEach(function (s) {
    var card = document.createElement("article");
    card.className = "sheet-card";
    card.setAttribute("data-nhip", col.nhip + " " + col.token);
    card.setAttribute("data-search", sheetNorm(s.title + " " + (s.sub || "") + " " + (s.author || "") + " " + col.style + " nhip " + col.nhip + " tap " + col.vol));
    var hasKeys = !!(s.keys && s.keys.length > 0);
    var firstKey = hasKeys ? s.keys[0] : null;
    function imgFor(k) { return "assets/sheets/" + s.slug + (k ? "-" + k.toLowerCase().replace("#", "%23") : "-trang1") + ".webp"; }
    var keyBtns = hasKeys ? s.keys.map(function (k, i) {
      return '<button class="key-btn" data-key="' + k + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + k + "</button>";
    }).join("") : "";
    var hasVideo = !!(s.video || s.videos || (s.links && s.links.length));
    card.innerHTML =
      '<div class="sheet-preview">' +
        '<img src="' + imgFor(firstKey) + '" alt="Xem trước nửa trên trang đầu sheet ' + s.title + (firstKey ? " — giọng " + firstKey : "") + '" loading="lazy" />' +
        '<span class="fade" aria-hidden="true"></span>' +
        '<span class="pv-lock" aria-hidden="true">' + LOCK_SVG + "</span>" +
        '<span class="pv-note">Xem trước 1/2 trang đầu</span>' +
      "</div>" +
      '<div class="sheet-body">' +
        "<h4>" + s.title + "</h4>" +
        (s.sub ? '<p class="s-sub">' + s.sub + "</p>" : "") +
        (s.author ? '<p class="s-author">Tác giả: <b>' + s.author + "</b></p>" : "") +
        '<p class="s-meta">' + col.style + " · Nhịp " + col.nhip + " · Tập " + col.vol + " · " + (s.pages > 1 ? s.pages + " trang" : "1 trang") + "</p>" +
        (hasKeys ?
          '<div class="key-pick" role="group" aria-label="Chọn giọng cho sheet ' + s.title + '">' +
            '<span class="kp-label">Giọng:</span>' + keyBtns +
          "</div>" : "") +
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
    grid.appendChild(card);
    cards.push(card);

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
            '<p class="sv-label">Video đệm hát</p>' +
            '<p class="sv-title">' + s.videoTitle + "</p>" +
            '<button class="facade" data-youtube="' + s.video + '" aria-label="Phát video: ' + s.videoTitle + '">' +
              '<img src="assets/thumbs/' + s.video + '.jpg" alt="Hình xem trước video ' + s.videoTitle + ' trên YouTube" loading="lazy" />' +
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
          '<div class="sheet-video-missing">Giọng ' + key + " chưa có video đệm hát trong playlist Tập " + col.vol + ". " +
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

    if (hasKeys) {
      var img = card.querySelector(".sheet-preview img");
      card.querySelectorAll(".key-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          card.querySelectorAll(".key-btn").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          var k = btn.getAttribute("data-key");
          img.src = imgFor(k);
          img.alt = "Xem trước nửa trên trang đầu sheet " + s.title + " — giọng " + k;
          renderKeyVideo(k);
        });
      });
    }
  });
  sheetCollections.push({
    grid: grid,
    head: grid.previousElementSibling,
    count: document.getElementById(col.countId),
    cards: cards,
    def: col.def
  });
});

// Nút Mua: thanh toán sẽ làm ở bước sau — hiện thông báo ngay trên trang.
var buyNote = document.getElementById("buyNote");
document.querySelectorAll("[data-buy]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (!buyNote) return;
    // Đưa ghi chú tới ngay dưới lưới của tập đang xem — trước đây ghi chú nằm
    // cố định sau lưới Tập 2 nên bấm Mua ở các tập dưới bị cuộn ngược lên đầu trang.
    var ownerGrid = btn.closest(".sheet-grid");
    if (ownerGrid && ownerGrid.nextElementSibling !== buyNote) ownerGrid.after(buyNote);
    buyNote.innerHTML = "<b>" + btn.getAttribute("data-buy") + ":</b> Tính năng thanh toán sẽ có sau — sau khi thanh toán bạn sẽ tải được đầy đủ sheet nhạc.";
    buyNote.hidden = false;
    buyNote.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
