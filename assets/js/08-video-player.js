// ============================================================
// MODULE JS 08 · video-player.js — Trinh phat video NGAY TAI CHO, khong popup:
// bam vao anh xem truoc (facade) la thay facade bang khung phat YouTube
// ngay trong the do; duoi khung phat co thanh lua chon gom nut
// "Xem lon hon" (phong khung phat ra gan kin man hinh, bam "Thu nho"
// hoac Esc de ve co thuong — video van phat tiep, khong tai lai),
// nut "Xem tren YouTube" va nut "Dong" (dung phat, tra lai anh xem
// truoc). Ap dung cho moi facade tren trang: tab Video, playlist +
// tung video o tab Cam nhan, video dem hat trong the Sheet nhac va
// trang rieng tung bai (facade tao dong khi doi giong cung qua uy
// quyen su kien nay). Trang chi phat MOT video tai mot thoi diem:
// mo video moi thi video dang phat tu dong lai anh xem truoc.
// ============================================================
// ---------- Vì sao bỏ hẳn popup ----------
// Người dùng yêu cầu: đừng mở popup nữa — bấm là phát luôn tại chỗ,
// ai muốn xem to hơn thì tự chọn “Xem lớn hơn”. Phát tại chỗ cũng
// tránh cảnh popup hiện khung đen trống khi trình xem trong ứng
// dụng chặn video nhúng.
//
// ---------- Lớp phủ tải / lỗi (giữ nguyên từ bản popup) ----------
// Trang chạy lồng trong khung ứng dụng có thể bị YouTube từ chối
// cho trình phát nhúng chạy (lỗi 153) — khung video chỉ còn nền đen
// trống. Vì vậy khung phát vẫn nhúng theo cách CHUẨN, tài liệu
// chính thức của YouTube khuyến nghị: miền www.youtube.com/embed +
// referrerpolicy “strict-origin-when-cross-origin” (khớp meta
// referrer của trang). Lúc tải, lớp phủ hiện ảnh xem trước của
// video + vòng xoay “Đang tải video…”, KHÔNG để khung đen trống.
// Đồng hồ canh 6 giây + lắng nghe tín hiệu của chính trình phát
// (postMessage onReady/onStateChange/onError nhờ enablejsapi=1):
// trình phát báo sẵn sàng thì lớp phủ biến mất và video phát; hết
// giờ mà vẫn chưa sẵn sàng (hoặc trình phát báo lỗi) thì lớp phủ
// chuyển thành thông báo rõ ràng kèm nút “Xem trên YouTube” thật —
// bấm là xem được ngay — và nút “Thử phát lại tại đây”.
//
// ---------- Link YouTube thường ----------
// Link trỏ thẳng tới một video YouTube (kiểu “Video khác của bài
// này ↗” trong thẻ sheet, link kênh / playlist) KHÔNG còn bị chặn
// để mở popup nữa — chúng mở YouTube ở tab mới đúng như nhãn ↗ của
// chúng. Riêng link YouTube Music (music.youtube.com) cũng luôn mở
// thẳng dịch vụ đó, không qua trình phát nhúng.
var IP_PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
var IP_EXPAND_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>';
var IP_SHRINK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>';
var IP_CLOSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg>';

var ipActive = null; // trình phát tại chỗ đang mở (chỉ một tại một thời điểm)

function ipSetState(p, state) {
  if (!p || !p.overlay) return;
  if (state === "playing") {
    p.overlay.classList.add("is-done");
    if (p.timer) { clearTimeout(p.timer); p.timer = null; }
    return;
  }
  p.overlay.classList.remove("is-done");
  p.overlay.hidden = false;
  if (state === "loading") {
    p.spinner.hidden = false;
    p.status.textContent = "Đang tải video…";
    p.playYt.hidden = true;
    p.note.hidden = true;
    p.retry.hidden = true;
  } else { // "failed"
    p.spinner.hidden = true;
    p.status.textContent = "Chưa phát được video ngay tại đây — trình xem trong ứng dụng đang chặn video nhúng.";
    p.playYt.hidden = false;
    p.note.hidden = false;
    p.retry.hidden = false;
  }
}

function ipBuildIframe(p) {
  if (!p.holder) return;
  p.alive = false;
  p.holder.innerHTML = "";
  // Chế độ playlist: nhúng videoseries theo mã playlist — trình phát
  // chạy lần lượt mọi video trong playlist ngay tại chỗ, hết video
  // này tự chuyển sang video tiếp theo.
  var embedUrl = p.list
    ? "https://www.youtube.com/embed/videoseries?list=" + p.list + "&autoplay=1&rel=0&playsinline=1&enablejsapi=1"
    : "https://www.youtube.com/embed/" + p.id + "?autoplay=1&rel=0&playsinline=1&enablejsapi=1";
  var iframe = document.createElement("iframe");
  iframe.title = p.title;
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share");
  iframe.setAttribute("allowfullscreen", "");
  iframe.addEventListener("error", function () { if (ipActive === p) ipSetState(p, "failed"); });
  iframe.src = embedUrl; // gán src SAU CÙNG, khi mọi thuộc tính đã có hiệu lực
  p.holder.appendChild(iframe);
  ipSetState(p, "loading");
  if (p.timer) clearTimeout(p.timer);
  p.timer = setTimeout(function () { if (ipActive === p && !p.alive) ipSetState(p, "failed"); }, 6000);
}

// Phóng khung phát ra gần kín màn hình / thu về cỡ thường ngay tại
// chỗ. Chỉ đổi lớp CSS của chính khung phát — iframe không hề được
// tạo lại nên video đang phát không bị ngắt hay tải lại.
function ipSetExpanded(p, expanded) {
  p.expanded = !!expanded;
  p.wrap.classList.toggle("is-expanded", p.expanded);
  p.expandBtn.innerHTML = (p.expanded ? IP_SHRINK_ICON : IP_EXPAND_ICON) + "<span>" + (p.expanded ? "Thu nhỏ" : "Xem lớn hơn") + "</span>";
  p.expandBtn.setAttribute("aria-pressed", p.expanded ? "true" : "false");
  document.body.style.overflow = p.expanded ? "hidden" : "";
}

function ipClose(p, restoreFocus) {
  if (!p) return;
  if (p.timer) { clearTimeout(p.timer); p.timer = null; }
  if (p.expanded) { p.expanded = false; document.body.style.overflow = ""; }
  if (ipActive === p) ipActive = null;
  var parent = p.wrap.parentNode;
  if (parent) {
    // Trả facade về đúng vị trí cũ rồi gỡ khung phát (gỡ iframe = dừng cả tiếng)
    if (p.facade) parent.insertBefore(p.facade, p.wrap);
    parent.removeChild(p.wrap);
  }
  if (restoreFocus && p.facade && p.facade.focus) p.facade.focus();
}

function ipOpen(facade) {
  if (!facade || !facade.parentNode) return;
  var list = facade.getAttribute("data-playlist");
  var id = facade.getAttribute("data-youtube");
  if (!id && !list) return;
  // Đang phát một video khác thì đóng lại trước — trang chỉ phát một video một lúc
  if (ipActive && ipActive.facade !== facade) ipClose(ipActive, false);

  var title = (facade.getAttribute("aria-label") || "Video YouTube").replace(/^Phát (video|playlist):\s*/i, "");
  // Ảnh xem trước trên lớp phủ: lấy từ hình của facade vừa bấm (nếu có)
  // để lúc chờ tải người xem thấy đúng video, không thấy khung đen.
  var fimg = facade.querySelector("img");
  var thumb = fimg ? fimg.getAttribute("src") : null;
  var watchUrl = list
    ? "https://www.youtube.com/playlist?list=" + list
    : "https://www.youtube.com/watch?v=" + id;

  var wrap = document.createElement("div");
  wrap.className = "inline-player";
  wrap.innerHTML =
    '<div class="ip-frame">' +
      '<div class="ip-holder"></div>' +
      '<div class="ip-overlay" hidden>' +
        (thumb ? '<img class="ip-thumb" alt="" />' : "") +
        '<div class="ip-shade"></div>' +
        '<div class="ip-ui">' +
          '<span class="ip-spinner" aria-hidden="true"></span>' +
          '<p class="ip-status" role="status">Đang tải video…</p>' +
          '<a class="ip-yt-btn" data-open-external target="_blank" rel="noopener" hidden>' + IP_PLAY_ICON + "<span>Xem trên YouTube</span></a>" +
          '<p class="ip-note" hidden>Trình xem trong ứng dụng chặn video nhúng nên video không phát tại đây — bấm nút trên để xem trực tiếp trên YouTube.</p>' +
          '<button class="ip-retry" type="button" hidden>Thử phát lại tại đây</button>' +
        "</div>" +
      "</div>" +
    "</div>" +
    '<div class="ip-bar">' +
      '<button class="ip-btn ip-expand" type="button" aria-pressed="false">' + IP_EXPAND_ICON + "<span>Xem lớn hơn</span></button>" +
      '<a class="ip-btn ip-yt-link" data-open-external target="_blank" rel="noopener">' + IP_PLAY_ICON + "<span>Xem trên YouTube</span></a>" +
      '<button class="ip-btn ip-close" type="button">' + IP_CLOSE_ICON + "<span>Đóng</span></button>" +
    "</div>";

  var p = {
    facade: facade, wrap: wrap, id: id, list: list, title: title,
    alive: false, timer: null, expanded: false,
    holder: wrap.querySelector(".ip-holder"),
    overlay: wrap.querySelector(".ip-overlay"),
    spinner: wrap.querySelector(".ip-spinner"),
    status: wrap.querySelector(".ip-status"),
    playYt: wrap.querySelector(".ip-yt-btn"),
    note: wrap.querySelector(".ip-note"),
    retry: wrap.querySelector(".ip-retry"),
    expandBtn: wrap.querySelector(".ip-expand")
  };
  var thumbImg = wrap.querySelector(".ip-thumb");
  if (thumbImg && thumb) thumbImg.src = thumb;
  p.playYt.href = watchUrl;
  wrap.querySelector(".ip-yt-link").href = watchUrl;

  p.retry.addEventListener("click", function () { ipBuildIframe(p); });
  p.expandBtn.addEventListener("click", function () { ipSetExpanded(p, !p.expanded); });
  wrap.querySelector(".ip-close").addEventListener("click", function () { ipClose(p, true); });

  facade.parentNode.insertBefore(wrap, facade);
  facade.remove();
  ipActive = p;
  ipBuildIframe(p);
}

// Tín hiệu từ chính trình phát YouTube (iframe gửi postMessage khi sẵn
// sàng / đổi trạng thái / gặp lỗi). Nhận được tín hiệu “sống” thì bỏ lớp
// phủ ngay, không chờ hết giờ canh.
window.addEventListener("message", function (ev) {
  var p = ipActive;
  if (!p) return;
  if (!ev.origin || ev.origin.indexOf("youtube") === -1) return;
  var data = ev.data;
  if (typeof data === "string") { try { data = JSON.parse(data); } catch (e) { return; } }
  if (!data || typeof data !== "object") return;
  if (data.event === "onError") { ipSetState(p, "failed"); return; }
  if (data.event === "onReady" || data.event === "onStateChange") { p.alive = true; ipSetState(p, "playing"); return; }
  if (data.event === "infoDelivery" && data.info && (data.info.playerState === 1 || data.info.playerState === 2 || data.info.playerState === 3)) {
    p.alive = true; ipSetState(p, "playing");
  }
});

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;
  // Thẻ xem trước video (facade) — tĩnh và tạo động đều qua ủy quyền sự kiện này:
  // bấm là phát NGAY TẠI CHỖ, không mở popup.
  var btn = t.closest(".facade[data-youtube], .facade[data-playlist]");
  if (btn && btn.tagName === "BUTTON") {
    ev.preventDefault();
    ipOpen(btn);
  }
});

document.addEventListener("keydown", function (ev) {
  if (ev.key !== "Escape" && ev.key !== "Esc") return;
  var p = ipActive;
  if (!p) return;
  if (p.expanded) ipSetExpanded(p, false); // Esc lần đầu: thu nhỏ về tại chỗ, video vẫn phát
  else ipClose(p, true); // Esc lần nữa (khi đang ở cỡ thường): đóng hẳn
});
