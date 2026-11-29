// ============================================================
// MODULE JS 08 · video-player.js — Trinh phat video popup: lop phu anh xem truoc + vong xoay dang tai, nghe tin hieu trinh phat, dong ho canh 6 giay, trang thai du phong (Xem tren YouTube / Thu phat lai). GIU NGUYEN CO CHE PHAT — chi sua giao dien xung quanh trong CSS.
// ============================================================
// ---------- Video: bấm vào bất kỳ video nào cũng mở popup phát ngay trên trang ----------
// Áp dụng cho: thẻ video bài giảng (facade), video đệm hát trong thẻ sheet
// (facade tạo động khi đổi giọng), nút phát cả playlist (facade mang
// data-playlist — nhúng videoseries trong cùng popup) và mọi link trỏ
// thẳng tới một video YouTube
// (youtube.com/watch?v=… hoặc youtu.be/…) — gồm cả danh sách “Video khác của
// bài này” trong tab Sheet nhạc. Link kênh / playlist không có ID video thì
// vẫn mở như liên kết ngoài bình thường. Riêng link mang data-open-external
// (link “Xem trên YouTube ↗” trong chân popup) KHÔNG bị chặn — nó phải mở
// thẳng YouTube ở tab mới, đó là đường lui khi trình phát nhúng bị chặn.
var videoModal = document.getElementById("videoModal");
var videoModalPlayer = document.getElementById("videoModalPlayer");
var videoModalOverlay = document.getElementById("videoModalOverlay");
var videoModalThumb = document.getElementById("videoModalThumb");
var videoModalSpinner = document.getElementById("videoModalSpinner");
var videoModalStatus = document.getElementById("videoModalStatus");
var videoModalPlayYt = document.getElementById("videoModalPlayYt");
var videoModalRetry = document.getElementById("videoModalRetry");
var videoModalTitle = document.getElementById("videoModalTitle");
var videoModalClose = document.getElementById("videoModalClose");
var videoLastFocus = null;
var vmCurrentId = null;
var vmCurrentList = null;
var vmAlive = false;
var vmTimer = null;

// --- Vì sao các lần sửa trước vẫn “màn hình đen thui” ---
// Trang chạy lồng trong khung ứng dụng: origin của trang bị làm mờ
// (“null”) và Referer gửi cho YouTube không đáng tin, nên YouTube từ
// chối cho trình phát nhúng chạy (lỗi 153) — khung video chỉ còn nền
// đen trống, dù đã đổi miền nhúng (youtube-nocookie), đổi referrerpolicy
// và bỏ/thêm tham số origin tới 5 lần. Mở thẳng YouTube trên Chrome của
// người dùng thì phát bình thường, nên lỗi nằm ở kênh nhúng trong khung
// ứng dụng, không nằm ở video hay mạng. Vì vậy lần này đổi hẳn cách làm:
//  1) Nhúng theo cách CHUẨN, tài liệu chính thức của YouTube khuyến nghị:
//     miền www.youtube.com/embed + referrerpolicy
//     “strict-origin-when-cross-origin” (khớp meta referrer của trang).
//     Ở môi trường web bình thường (mở trang trực tiếp trên trình duyệt)
//     cách này phát ngay tại trang.
//  2) Lớp phủ KHÔNG bao giờ để khung đen trống: lúc tải hiện ảnh xem
//     trước của video + vòng xoay “Đang tải video…”.
//  3) Đồng hồ canh 6 giây + lắng nghe tín hiệu của chính trình phát
//     (postMessage onReady/onStateChange/onError nhờ enablejsapi=1):
//     trình phát báo sẵn sàng thì lớp phủ biến mất và video phát; hết
//     giờ mà vẫn chưa sẵn sàng (hoặc trình phát báo lỗi) thì lớp phủ
//     chuyển thành thông báo rõ ràng kèm nút “Xem trên YouTube” thật —
//     bấm là xem được ngay — và nút “Thử phát lại tại đây”.
function vmSetState(state) {
  if (!videoModalOverlay) return;
  if (state === "playing") {
    videoModalOverlay.classList.add("is-done");
    if (vmTimer) { clearTimeout(vmTimer); vmTimer = null; }
    return;
  }
  videoModalOverlay.classList.remove("is-done");
  videoModalOverlay.hidden = false;
  if (state === "loading") {
    videoModalSpinner.hidden = false;
    videoModalStatus.textContent = "Đang tải video…";
    videoModalPlayYt.hidden = true;
    videoModalRetry.hidden = true;
  } else { // "failed"
    videoModalSpinner.hidden = true;
    videoModalStatus.textContent = "Chưa phát được video ngay tại đây — trình xem trong ứng dụng đang chặn video nhúng. Bấm nút dưới đây để xem ngay trên YouTube:";
    videoModalPlayYt.hidden = false;
    videoModalRetry.hidden = false;
  }
}

function vmBuildPlayer() {
  if (!videoModalPlayer || (!vmCurrentId && !vmCurrentList)) return;
  vmAlive = false;
  videoModalPlayer.innerHTML = "";
  // Chế độ playlist: nhúng videoseries theo mã playlist — trình phát
  // chạy lần lượt mọi video trong playlist ngay trong popup, hết video
  // này tự chuyển sang video tiếp theo.
  var embedUrl = vmCurrentList
    ? "https://www.youtube.com/embed/videoseries?list=" + vmCurrentList + "&autoplay=1&rel=0&playsinline=1&enablejsapi=1"
    : "https://www.youtube.com/embed/" + vmCurrentId + "?autoplay=1&rel=0&playsinline=1&enablejsapi=1";
  var iframe = document.createElement("iframe");
  iframe.title = videoModalTitle.textContent;
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share");
  iframe.setAttribute("allowfullscreen", "");
  iframe.addEventListener("error", function () { vmSetState("failed"); });
  iframe.src = embedUrl; // gán src SAU CÙNG, khi mọi thuộc tính đã có hiệu lực
  videoModalPlayer.appendChild(iframe);
  vmSetState("loading");
  if (vmTimer) clearTimeout(vmTimer);
  vmTimer = setTimeout(function () { if (!vmAlive) vmSetState("failed"); }, 6000);
}

// Tín hiệu từ chính trình phát YouTube (iframe gửi postMessage khi sẵn
// sàng / đổi trạng thái / gặp lỗi). Nhận được tín hiệu “sống” thì bỏ lớp
// phủ ngay, không chờ hết giờ canh.
window.addEventListener("message", function (ev) {
  if ((!vmCurrentId && !vmCurrentList) || !videoModal || videoModal.hidden) return;
  if (!ev.origin || ev.origin.indexOf("youtube") === -1) return;
  var data = ev.data;
  if (typeof data === "string") { try { data = JSON.parse(data); } catch (e) { return; } }
  if (!data || typeof data !== "object") return;
  if (data.event === "onError") { vmSetState("failed"); return; }
  if (data.event === "onReady" || data.event === "onStateChange") { vmAlive = true; vmSetState("playing"); return; }
  if (data.event === "infoDelivery" && data.info && (data.info.playerState === 1 || data.info.playerState === 2 || data.info.playerState === 3)) {
    vmAlive = true; vmSetState("playing");
  }
});

if (videoModalRetry) {
  videoModalRetry.addEventListener("click", function () { vmBuildPlayer(); });
}

function openVideoModal(id, title, thumb) {
  if (!videoModal || !id) return;
  videoLastFocus = document.activeElement;
  vmCurrentList = null;
  vmCurrentId = id;
  videoModalTitle.textContent = (title || "Video YouTube").replace(/^Phát video:\s*/i, "");
  // Hai đường ra YouTube thật — nút lớn trên lớp phủ và link ở chân
  // popup — luôn trỏ đúng video đang mở (đều mang data-open-external
  // nên không bị bộ chặn link YouTube bên dưới nuốt mất cú bấm).
  var watchUrl = "https://www.youtube.com/watch?v=" + id;
  var ytLink = document.getElementById("videoModalYtLink");
  if (ytLink) ytLink.href = watchUrl;
  if (videoModalPlayYt) videoModalPlayYt.href = watchUrl;
  // Ảnh xem trước trên lớp phủ: lấy từ hình của thẻ video vừa bấm (nếu
  // có) để lúc chờ tải người xem thấy đúng video, không thấy khung đen.
  if (videoModalThumb) {
    if (thumb) { videoModalThumb.src = thumb; videoModalThumb.style.display = ""; }
    else { videoModalThumb.removeAttribute("src"); videoModalThumb.style.display = "none"; }
  }
  videoModal.hidden = false;
  document.body.style.overflow = "hidden";
  vmBuildPlayer();
  if (videoModalClose) videoModalClose.focus();
}

// Mở popup phát CẢ playlist (nút “Phát playlist” ở tab Video và tab
// Cảm nhận học viên). Dùng chung popup, lớp phủ tải/lỗi và hai đường ra
// YouTube với chế độ một video — chỉ khác địa chỉ nhúng videoseries và
// link YouTube trỏ về trang playlist.
function openPlaylistModal(listId, title) {
  if (!videoModal || !listId) return;
  videoLastFocus = document.activeElement;
  vmCurrentId = null;
  vmCurrentList = listId;
  videoModalTitle.textContent = (title || "Playlist YouTube").replace(/^Phát playlist:\s*/i, "");
  var listUrl = "https://www.youtube.com/playlist?list=" + listId;
  var ytLink = document.getElementById("videoModalYtLink");
  if (ytLink) ytLink.href = listUrl;
  if (videoModalPlayYt) videoModalPlayYt.href = listUrl;
  if (videoModalThumb) { videoModalThumb.removeAttribute("src"); videoModalThumb.style.display = "none"; }
  videoModal.hidden = false;
  document.body.style.overflow = "hidden";
  vmBuildPlayer();
  if (videoModalClose) videoModalClose.focus();
}

function closeVideoModal() {
  if (!videoModal || videoModal.hidden) return;
  if (vmTimer) { clearTimeout(vmTimer); vmTimer = null; }
  vmCurrentId = null;
  vmCurrentList = null;
  videoModal.hidden = true;
  if (videoModalPlayer) videoModalPlayer.innerHTML = ""; // gỡ hẳn iframe để dừng phát (cả tiếng)
  document.body.style.overflow = "";
  if (videoLastFocus && videoLastFocus.focus) videoLastFocus.focus();
  videoLastFocus = null;
}

function youtubeIdFromUrl(href) {
  if (!href) return null;
  var m = href.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
  if (m && /youtube\.com\/watch/.test(href)) return m[1];
  m = href.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/);
  if (m) return m[1];
  m = href.match(/youtube\.com\/(?:embed|shorts)\/([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;
  // Nút đóng hoặc lớp nền mờ quanh popup
  if (t.closest("[data-video-close]")) { closeVideoModal(); return; }
  // Nút phát cả playlist (facade mang data-playlist) → popup phát playlist
  var pbtn = t.closest(".facade[data-playlist]");
  if (pbtn && pbtn.tagName === "BUTTON") {
    ev.preventDefault();
    openPlaylistModal(pbtn.getAttribute("data-playlist"), pbtn.getAttribute("aria-label"));
    return;
  }
  // Thẻ xem trước video (facade) — tĩnh và tạo động đều qua ủy quyền sự kiện này
  var btn = t.closest(".facade[data-youtube]");
  if (btn && btn.tagName === "BUTTON") {
    ev.preventDefault();
    var fimg = btn.querySelector("img");
    openVideoModal(btn.getAttribute("data-youtube"), btn.getAttribute("aria-label"), fimg ? fimg.getAttribute("src") : null);
    return;
  }
  // Link trỏ thẳng tới một video YouTube cụ thể → mở popup thay vì nhảy tab mới.
  // NGOẠI LỆ BẮT BUỘC: link mang data-open-external — trước hết là link
  // “Xem trên YouTube ↗” ngay trong chân popup — là đường thoát ra YouTube
  // thật, tuyệt đối không được chặn. Lỗi cũ: openVideoModal gán cho link
  // chân popup địa chỉ watch?v=… của video đang mở, nên link này cũng lọt
  // vào bộ chặn dưới đây; bấm vào chỉ thấy popup mở lại đúng video đó
  // (kèm preventDefault nuốt mất điều hướng), thành ra “bấm vào xem trên
  // YouTube cũng không được”. Đánh dấu data-open-external để nó luôn đi
  // thẳng ra YouTube trong tab mới như một link ngoài bình thường.
  var a = t.closest('a[href*="youtube.com/watch"], a[href*="youtu.be/"]');
  if (a && a.hasAttribute("data-open-external")) a = null;
  if (a) {
    var id = youtubeIdFromUrl(a.getAttribute("href"));
    if (id) {
      ev.preventDefault();
      var head = a.querySelector("h3");
      var linkTitle = head ? head.textContent : (a.textContent || "").replace(/\s*↗\s*$/, "");
      openVideoModal(id, (linkTitle || "").trim());
    }
  }
});

document.addEventListener("keydown", function (ev) {
  if (ev.key === "Escape" || ev.key === "Esc") closeVideoModal();
});
