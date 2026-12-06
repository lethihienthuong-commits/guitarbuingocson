// ============================================================
// MODULE JS 17 · account.js — Tài khoản bằng email (mã OTP qua Cloudflare Worker),
// mua sheet/ebook bằng chuyển khoản, Thư viện của tôi và duyệt đơn cho admin.
// Chỉ bật khi <meta name="bns-api" content="https://..."> có địa chỉ Worker;
// nếu để trống, các nút Mua giữ nguyên hành vi cũ.
// ============================================================
(function () {
  "use strict";
  var meta = document.querySelector('meta[name="bns-api"]');
  var API = meta ? (meta.getAttribute("content") || "").replace(/\/+$/, "") : "";
  if (!API) return;

  var PRICE_SHEET = 48000; // hiển thị; số tiền thật do Worker tính (SHEET_PRICE)
  var state = { loggedIn: false, email: "", isAdmin: false, owned: [], orders: [], payment: null };
  var pendingAfterLogin = null;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function vnd(n) { return Number(n).toLocaleString("vi-VN") + "đ"; }

  function api(method, path, body) {
    var opt = { method: method, credentials: "include", headers: {} };
    if (body !== undefined) { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); }
    return fetch(API + path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || "Có lỗi xảy ra."); e.status = r.status; throw e; }
        return d;
      });
    }, function () { throw new Error("Không kết nối được máy chủ. Hãy thử lại sau."); });
  }

  // ---------- khung popup ----------
  var modal = el("div", { class: "acct-modal", hidden: "", role: "dialog", "aria-modal": "true", "aria-labelledby": "acctTitle" });
  var backdrop = el("div", { class: "acct-backdrop", onclick: close });
  var box = el("div", { class: "acct-box" });
  modal.appendChild(backdrop); modal.appendChild(box);
  document.body.appendChild(modal);
  var lastFocus = null;

  function open() {
    if (modal.hidden) { lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = "hidden"; }
  }
  function close() {
    modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });

  function render(title, nodes) {
    box.textContent = "";
    box.appendChild(el("button", { class: "acct-close", type: "button", "aria-label": "Đóng", text: "×", onclick: close }));
    box.appendChild(el("h3", { id: "acctTitle", text: title }));
    nodes.forEach(function (n) { box.appendChild(n); });
    open();
    var first = box.querySelector("input, .btn-gold");
    if (first) first.focus();
  }
  function errBox() { return el("p", { class: "acct-err", role: "alert" }); }
  function busy(btn, on) { btn.disabled = on; btn.style.opacity = on ? "0.6" : ""; }

  // ---------- trạng thái ----------
  function refresh() {
    return api("GET", "/api/me").then(function (d) {
      state = d.loggedIn ? d : { loggedIn: false, email: "", isAdmin: false, owned: [], orders: [], payment: null };
      var b = document.getElementById("acctBtn");
      if (b) { b.textContent = state.loggedIn ? state.email : "Đăng nhập"; b.hidden = false; }
    }).catch(function () {
      var b = document.getElementById("acctBtn");
      if (b) { b.textContent = "Đăng nhập"; b.hidden = false; }
    });
  }
  function owns(kind, id) { return state.owned.some(function (o) { return o.kind === kind && o.id === id; }); }
  function titleOf(kind, id) {
    if (kind === "ebook") return "Ebook Tập " + id.replace("tap-", "");
    function find(slug) { return document.querySelector('[data-slug="' + slug.replace(/"/g, "") + '"]'); }
    function name(b) { return b.getAttribute("data-buy") || b.getAttribute("data-buy-detail"); }
    var b = find(id);
    if (b) return name(b);
    var i = id.lastIndexOf("-");
    if (i > 0 && (b = find(id.slice(0, i)))) {
      var k = id.slice(i + 1).replace(/s(?=m?$)/, "#");
      return name(b) + " — giọng " + k.charAt(0).toUpperCase() + k.slice(1);
    }
    return id.replace(/-/g, " ");
  }
  function dlLink(kind, id, text) {
    return el("a", { href: API + "/api/download/" + kind + "/" + id, text: text || "Tải PDF" });
  }

  // ---------- đăng nhập ----------
  function loginView(note) {
    var err = errBox();
    var email = el("input", { type: "email", id: "acctEmail", autocomplete: "email", placeholder: "ban@email.com", required: "" });
    var send = el("button", { class: "btn btn-gold", type: "submit", text: "Gửi mã đăng nhập" });
    var form = el("form", { onsubmit: function (e) {
      e.preventDefault(); err.textContent = ""; busy(send, true);
      api("POST", "/api/auth/request", { email: email.value }).then(function (d) {
        codeView(email.value.trim().toLowerCase(), d.devCode);
      }).catch(function (x) { err.textContent = x.message; busy(send, false); });
    } }, [el("label", { for: "acctEmail", text: "Email của bạn" }), email, err, el("div", { class: "acct-row" }, [send])]);
    render("Đăng nhập bằng email", [
      el("p", { text: note || "Nhập email, chúng tôi gửi mã 6 số để xác thực — không cần mật khẩu." }), form,
    ]);
  }
  function codeView(email, devCode) {
    var err = errBox();
    var code = el("input", { type: "text", class: "acct-code", id: "acctCode", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "6", placeholder: "••••••", required: "" });
    var ok = el("button", { class: "btn btn-gold", type: "submit", text: "Xác nhận" });
    var back = el("button", { class: "btn btn-ghost", type: "button", text: "Đổi email", onclick: function () { loginView(); } });
    var form = el("form", { onsubmit: function (e) {
      e.preventDefault(); err.textContent = ""; busy(ok, true);
      api("POST", "/api/auth/verify", { email: email, code: code.value }).then(function () {
        return refresh();
      }).then(function () {
        var next = pendingAfterLogin; pendingAfterLogin = null;
        if (next) next(); else libraryView();
      }).catch(function (x) { err.textContent = x.message; busy(ok, false); });
    } }, [el("label", { for: "acctCode", text: "Mã 6 số" }), code, err, el("div", { class: "acct-row" }, [ok, back])]);
    var nodes = [el("p", { text: "Đã gửi mã tới " + email + ". Mã có hiệu lực 10 phút." }), form];
    if (devCode) nodes.unshift(el("p", { class: "acct-small", text: "[Chế độ thử nghiệm] mã: " + devCode }));
    render("Nhập mã xác thực", nodes);
  }
  function requireLogin(next, note) {
    if (state.loggedIn) return next();
    pendingAfterLogin = next; loginView(note);
  }

  // ---------- thanh toán ----------
  function paymentBox(p, amount, memo) {
    var rows = [["Ngân hàng", p.bank], ["Số tài khoản", p.account], ["Chủ tài khoản", p.holder]];
    if (amount != null) rows.push(["Số tiền", vnd(amount)]);
    if (memo) rows.push(["Nội dung CK", memo]);
    var dl = el("dl");
    rows.forEach(function (r) { dl.appendChild(el("dt", { text: r[0] })); dl.appendChild(el("dd", { text: r[1] || "" })); });
    return el("div", { class: "acct-pay" }, [dl]);
  }
  function placeOrder(items, title) {
    var err = errBox();
    var go = el("button", { class: "btn btn-gold", type: "button", text: "Tạo đơn hàng" });
    go.addEventListener("click", function () {
      err.textContent = ""; busy(go, true);
      api("POST", "/api/orders", { items: items }).then(function (d) {
        return refresh().then(function () { orderDone(d); });
      }).catch(function (x) {
        err.textContent = x.message; busy(go, false);
        if (x.status === 401) { state.loggedIn = false; }
      });
    });
    var list = el("ul", { class: "acct-list" }, items.map(function (it) { return el("li", { text: titleOf(it.kind, it.id) }); }));
    render(title || "Xác nhận đơn hàng", [
      el("p", { text: "Bạn đang mua:" }), list,
      el("p", { class: "acct-small", text: "Sau khi tạo đơn, bạn quét mã QR để chuyển khoản. Hệ thống tự xác nhận khi tiền về và mở quyền tải file cho tài khoản " + state.email + "." }),
      err, el("div", { class: "acct-row" }, [go]),
    ]);
  }
  var pollTimer = null;
  function orderDone(d) {
    var status = el("p", { class: "acct-small", role: "status", text: "Đang chờ tiền về… trang sẽ tự cập nhật khi nhận được chuyển khoản." });
    var nodes = [el("p", { text: "Quét mã QR bằng app ngân hàng, hoặc chuyển khoản đúng số tiền và nội dung dưới đây:" })];
    if (d.payment.qr) nodes.push(el("img", { class: "acct-qr", src: d.payment.qr, alt: "Mã QR chuyển khoản cho đơn " + d.order.id, width: "280", height: "280" }));
    nodes.push(paymentBox(d.payment, d.payment.amount, d.payment.memo), status,
      el("p", { class: "acct-small", text: "Cần hỗ trợ: gọi 0987301819 (có Zalo)." }),
      el("div", { class: "acct-row" }, [el("button", { class: "btn btn-ghost", type: "button", text: "Thư viện của tôi", onclick: libraryView })]));
    render("Đơn " + d.order.id, nodes);
    // Hỏi trạng thái đơn mỗi 5 giây trong tối đa 15 phút, dừng khi đóng popup.
    clearInterval(pollTimer);
    var tries = 0;
    pollTimer = setInterval(function () {
      if (modal.hidden || ++tries > 180 || !document.body.contains(status)) { clearInterval(pollTimer); return; }
      api("GET", "/api/orders/" + d.order.id).then(function (r) {
        if (r.order.status === "paid") {
          clearInterval(pollTimer);
          refresh().then(function () {
            render("Đã nhận thanh toán", [el("p", { text: "Cảm ơn bạn! Đơn " + d.order.id + " đã được xác nhận. File đã sẵn sàng để tải:" }),
              el("ul", { class: "acct-list" }, r.order.items.map(function (it) { return el("li", {}, [el("span", { text: titleOf(it.kind, it.id) }), dlLink(it.kind, it.id)]); }))]);
          });
        }
      }).catch(function () {});
    }, 5000);
  }
  // Sheet bán theo từng giọng: mỗi giọng là một mục "<slug>-<giọng>".
  function keyId(slug, key) { return key ? slug + "-" + key.toLowerCase().replace(/#/g, "s") : slug; }
  function keysNear(btn) {
    for (var n = btn.parentElement; n && n !== document.body; n = n.parentElement) {
      var ks = n.querySelectorAll(".key-btn[data-key]");
      if (ks.length) return [].map.call(ks, function (k) { return { key: k.getAttribute("data-key"), on: k.getAttribute("aria-pressed") === "true" }; });
      if (n.matches(".sheet-card, .sheet-grid, section")) break;
    }
    return [];
  }
  function buySheet(btn) {
    var slug = btn.getAttribute("data-slug");
    var title = btn.getAttribute("data-buy") || btn.getAttribute("data-buy-detail") || "";
    var keys = keysNear(btn);
    requireLogin(function () {
      var opts = keys.length ? keys : [{ key: "", on: true }];
      var checks = [];
      var listEl = el("div", { class: "acct-books" });
      opts.forEach(function (o) {
        var id = keyId(slug, o.key), own = owns("sheet", id);
        var label = o.key ? "Giọng " + o.key : "Bản đầy đủ";
        if (own) {
          listEl.appendChild(el("label", { "data-owned": "" }, [label + " (đã có) · ", dlLink("sheet", id)]));
          return;
        }
        var cb = el("input", { type: "checkbox", value: id });
        if (o.on || opts.length === 1) cb.checked = true;
        checks.push(cb);
        listEl.appendChild(el("label", {}, [cb, label]));
      });
      var err = errBox();
      var nodes = [el("p", { text: keys.length ? "Chọn giọng bạn muốn mua (" + vnd(PRICE_SHEET) + " mỗi giọng):" : "Giá: " + vnd(PRICE_SHEET) + "." }), listEl, err];
      if (checks.length) {
        nodes.push(el("div", { class: "acct-row" }, [el("button", { class: "btn btn-gold", type: "button", text: "Tiếp tục", onclick: function () {
          var items = checks.filter(function (c) { return c.checked; }).map(function (c) { return { kind: "sheet", id: c.value }; });
          if (!items.length) { err.textContent = "Hãy chọn ít nhất một giọng."; return; }
          placeOrder(items, "Mua sheet: " + title);
        } })]));
      } else {
        nodes.push(el("p", { text: "Bạn đã sở hữu tất cả giọng của bài này." }));
      }
      render("Mua sheet: " + title, nodes);
    }, "Đăng nhập để mua sheet và tải bản đầy đủ.");
  }
  function buyEbook() {
    requireLogin(function () {
      var checks = [];
      var books = el("div", { class: "acct-books" });
      for (var i = 1; i <= 14; i++) {
        var id = "tap-" + i, own = owns("ebook", id);
        var cb = el("input", { type: "checkbox", value: id });
        if (own) cb.disabled = true;
        checks.push(cb);
        var lb = el("label", own ? { "data-owned": "" } : {}, [cb, "Tập " + i + (own ? " (đã có)" : "")]);
        books.appendChild(lb);
      }
      var err = errBox();
      var go = el("button", { class: "btn btn-gold", type: "button", text: "Tiếp tục" });
      go.addEventListener("click", function () {
        var items = checks.filter(function (c) { return c.checked; }).map(function (c) { return { kind: "ebook", id: c.value }; });
        if (!items.length) { err.textContent = "Hãy chọn ít nhất một tập."; return; }
        placeOrder(items, "Xác nhận mua ebook");
      });
      render("Mua ebook giáo trình", [el("p", { text: "Chọn các tập bạn muốn mua (file PDF):" }), books, err, el("div", { class: "acct-row" }, [go])]);
    }, "Đăng nhập để mua ebook và tải về.");
  }

  // ---------- thư viện + admin ----------
  var STATUS = { pending: "Chờ xác nhận", paid: "Đã thanh toán", rejected: "Đã từ chối" };
  function libraryView() {
    refresh().then(function () {
      if (!state.loggedIn) return loginView();
      var nodes = [el("p", { class: "acct-small", text: "Đăng nhập với " + state.email })];
      nodes.push(el("h4", { text: "File đã mua" }));
      nodes.push(state.owned.length
        ? el("ul", { class: "acct-list" }, state.owned.map(function (o) {
            return el("li", {}, [el("span", { text: titleOf(o.kind, o.id) }), dlLink(o.kind, o.id)]);
          }))
        : el("p", { text: "Chưa có file nào. Bấm “Mua sheet” hoặc “Mua ebook bằng tài khoản” để bắt đầu." }));
      nodes.push(el("h4", { text: "Đơn hàng" }));
      nodes.push(state.orders.length
        ? el("ul", { class: "acct-list" }, state.orders.map(function (o) {
            return el("li", {}, [el("span", { text: o.id + " · " + vnd(o.amount) }), el("span", { class: "acct-tag " + o.status, text: STATUS[o.status] || o.status })]);
          }))
        : el("p", { text: "Chưa có đơn hàng." }));
      if (state.orders.some(function (o) { return o.status === "pending"; }) && state.payment) {
        nodes.push(el("p", { class: "acct-small", text: "Thông tin chuyển khoản (ghi mã đơn ở nội dung):" }));
        nodes.push(paymentBox(state.payment));
      }
      var row = el("div", { class: "acct-row" });
      if (state.isAdmin) row.appendChild(el("button", { class: "btn btn-gold", type: "button", text: "Duyệt đơn (admin)", onclick: adminView }));
      row.appendChild(el("button", { class: "btn btn-ghost", type: "button", text: "Đăng xuất", onclick: function () {
        api("POST", "/api/auth/logout", {}).catch(function () {}).then(function () { return refresh(); }).then(close);
      } }));
      nodes.push(row);
      render("Thư viện của tôi", nodes);
    });
  }
  function adminView() {
    var err = errBox();
    api("GET", "/api/admin/orders?status=pending").then(function (d) {
      var list = el("ul", { class: "acct-list" });
      if (!d.orders.length) list.appendChild(el("li", { text: "Không có đơn chờ duyệt." }));
      d.orders.forEach(function (o) {
        var items = o.items.map(function (i) { return titleOf(i.kind, i.id); }).join(", ");
        function decide(act) {
          return function () {
            err.textContent = "";
            api("POST", "/api/admin/orders/" + o.id + "/" + act, {}).then(adminView).catch(function (x) { err.textContent = x.message; });
          };
        }
        list.appendChild(el("li", {}, [
          el("span", { text: o.id + " · " + o.email + " · " + vnd(o.amount) + " · " + items }),
          el("span", { class: "acct-row" }, [
            el("button", { class: "btn btn-gold", type: "button", text: "Duyệt", onclick: decide("approve") }),
            el("button", { class: "btn btn-ghost", type: "button", text: "Từ chối", onclick: decide("reject") }),
          ]),
        ]));
      });
      render("Đơn chờ duyệt", [el("p", { class: "acct-small", text: "Chỉ bấm Duyệt sau khi đã thấy tiền về tài khoản (đối chiếu mã đơn và số tiền)." }), list, err,
        el("div", { class: "acct-row" }, [el("button", { class: "btn btn-ghost", type: "button", text: "Quay lại", onclick: libraryView })])]);
    }).catch(function (x) { err.textContent = x.message; render("Đơn chờ duyệt", [err]); });
  }

  // ---------- gắn vào trang ----------
  document.addEventListener("click", function (e) {
    var buy = e.target.closest && e.target.closest(".buy-btn[data-slug]");
    if (buy) {
      e.preventDefault(); e.stopImmediatePropagation();
      buySheet(buy);
      return;
    }
    var eb = e.target.closest && e.target.closest("[data-ebook-buy]");
    if (eb) { e.preventDefault(); buyEbook(); }
  }, true);

  var acct = document.getElementById("acctBtn");
  if (acct) acct.addEventListener("click", function () { requireLogin(libraryView); });
  document.querySelectorAll("[data-ebook-buy]").forEach(function (b) { b.hidden = false; });
  refresh();
})();
