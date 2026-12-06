// Sinh trang HTML tĩnh cho SEO: mỗi bài sheet, mỗi bài tản mạn, trang danh mục
// và sitemap.xml. Chạy lại mỗi khi thêm bài: `node tools/build-seo-pages.mjs`
//
// Website chính là một trang (index.html) điều hướng bằng dấu # — Google bỏ phần
// sau dấu #, nên các bài sheet/tản mạn không có URL riêng để lên kết quả tìm kiếm.
// Script này tạo URL thật: /sheet/<slug>/, /sheet/tap-<n>-<điệu>/, /tan-man/<id>/.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { createHash } from "node:crypto";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://guitarbuingocson.vn";
const BRAND = "Bùi Ngọc Sơn";
const read = (p) => readFileSync(join(ROOT, p), "utf8");

// ---------- dữ liệu sheet (đọc thẳng từ các file JS của website) ----------
function loadSheets() {
  const ctx = vm.createContext({ sheetGrid: null, sheetCards: [], document: { getElementById: () => null } });
  const tap2 = read("assets/js/02-sheet-tap2.js");
  const start = tap2.indexOf("var SHOP_SHEETS");
  const end = tap2.indexOf("\n];", start) + 3;
  vm.runInContext(tap2.slice(start, end), ctx);
  for (const f of ["03-sheet-data-tap3-5.js", "04-sheet-data-tap6-10.js", "05-sheet-data-tap11-14.js"]) {
    vm.runInContext(read("assets/js/" + f), ctx);
  }
  const vols = [{ vol: 2, style: "Valse", nhip: "3/4", sheets: ctx.SHOP_SHEETS }];
  for (const c of ctx.EXTRA_COLLECTIONS) vols.push({ vol: c.vol, style: c.style, nhip: c.nhip, sheets: c.sheets });
  // Giáo trình viết "Bollero", nhưng người dùng tìm "Bolero" — dùng cách viết phổ biến cho SEO.
  for (const v of vols) v.style = v.style.replace(/^Bollero$/, "Bolero");
  return vols;
}

// ---------- bài tản mạn (nguồn: content/tan-man/<id>.html, thứ tự trong _thu-tu.json) ----------
function loadEssays() {
  const order = JSON.parse(read("content/tan-man/_thu-tu.json"));
  const html = order.map((id) => {
    const f = `content/tan-man/${id}.html`;
    if (!existsSync(join(ROOT, f))) throw new Error(`Thiếu file ${f} (có trong _thu-tu.json)`);
    return read(f);
  }).join("\n");
  const out = [];
  const re = /<article class="essay[^"]*" id="([^"]+)">([\s\S]*?)<\/article>/g;
  let m;
  while ((m = re.exec(html))) {
    const [, id, body] = m;
    const h3 = body.match(/<h3>([\s\S]*?)<\/h3>/);
    if (!h3) continue;
    const meta = body.match(/<p class="e-meta">([\s\S]*?)<\/p>/);
    const tag = meta && (meta[1].match(/<span class="e-tag">([\s\S]*?)<\/span>/) || [])[1];
    const metaText = meta ? stripTags(meta[1].replace(/<span class="e-tag">[\s\S]*?<\/span>/, "")) : "";
    const d = metaText.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    out.push({
      id, title: stripTags(h3[1]), tag: tag ? stripTags(tag) : "Tản mạn", metaText,
      date: d ? `${d[3]}-${d[2].padStart(2, "0")}-${d[1].padStart(2, "0")}` : null,
      metaHtml: meta ? meta[0] : "",
      inner: body.replace(/<p class="e-meta">[\s\S]*?<\/p>/, "").replace(/<h3>[\s\S]*?<\/h3>/, ""),
    });
  }
  return out;
}

// ---------- tiện ích ----------
function stripTags(s) { return decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim(); }
function decode(s) { return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " "); }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function clip(s, n) { s = s.replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…"; }
function slugify(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
// Đường dẫn tương đối trong nội dung lấy từ index.html → tuyệt đối theo gốc site.
function absolutize(html) {
  return html
    .replace(/(src|href)="assets\//g, '$1="/assets/')
    .replace(/href="#/g, 'href="/#')
    .replace(/ class="([^"]*)\breveal\b([^"]*)"/g, ' class="$1$2"');
}
function keyFile(slug, key) { return key ? `${slug}-${key.toLowerCase().replace("#", "%23")}.webp` : `${slug}-trang1.webp`; }
function thumb(id) { return existsSync(join(ROOT, "assets/thumbs", id + ".jpg")) ? `/assets/thumbs/${id}.jpg` : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }
// Title trang sheet: từ khóa chính trước (tên bài + đệm hát guitar + điệu), tác giả nếu còn chỗ.
function sheetTitle(s, v) {
  const base = `Sheet nhạc ${s.title} – Đệm hát guitar ${v.style}`;
  const author = s.author ? s.author.split(/ · |, | & /)[0].replace(/^Lời( Việt)?: /, "") : "";
  if (author && base.length + author.length + 3 <= 70) return `${base} | ${author}`;
  if (base.length <= 70) return base;
  return clip(`Sheet ${s.title} – guitar ${v.style}`, 70);
}
// Title ≤ 70 ký tự: giữ trọn tên bài nếu được, chỉ thêm " | Bùi Ngọc Sơn" khi còn chỗ.
function essayTitle(t) {
  const suffix = ` | ${BRAND}`;
  if (t.length + suffix.length <= 70) return t + suffix;
  if (t.length <= 70) return t;
  const main = t.split(/[:?—–]\s/)[0].replace(/[?:]$/, "") + (t.includes("?") && t.indexOf("?") < 66 ? "?" : "");
  if (main.length >= 25 && main.length + suffix.length <= 70) return main + suffix;
  return clip(t, 70);
}
function jsonLd(obj) { return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`; }
function breadcrumb(items) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })),
  };
}
function crumbs(items) {
  return `<nav class="sp-crumb" aria-label="Đường dẫn trang">${items.map(([n, u], i) =>
    i === items.length - 1 ? `<b>${esc(n)}</b>` : `<a href="${u}">${esc(n)}</a><span aria-hidden="true">/</span>`).join("")}</nav>`;
}

// ---------- khung trang ----------
function page({ path, title, description, h1, body, ld = [], image = "/assets/lesson-closeup.jpg", type = "website" }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="${type}" />
<meta property="og:site_name" content="${BRAND}" />
<meta property="og:locale" content="vi_VN" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${image.startsWith("http") ? image : SITE + image}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/assets/css/01-base.css" />
<link rel="stylesheet" href="/assets/css/03-pages.css" />
<link rel="stylesheet" href="/assets/css/20-static-pages.css" />
${ld.map(jsonLd).join("\n")}
</head>
<body>
<header class="sp-head">
  <div class="sp-head-in">
    <a class="sp-brand" href="/">${BRAND}<small>GUITAR · NHẠC SĨ</small></a>
    <nav class="sp-nav" aria-label="Điều hướng chính">
      <a href="/">Trang chủ</a>
      <a href="/#giao-trinh">Giáo trình</a>
      <a href="/sheet/">Sheet nhạc</a>
      <a href="/#hoc-cung-son">Học cùng Sơn</a>
      <a href="/tan-man/">Tản mạn</a>
      <a href="/#gioi-thieu">Giới thiệu</a>
    </nav>
  </div>
</header>
<main class="sp-main">
  <div class="sp-wrap">
    ${h1}
    ${body}
  </div>
</main>
<footer class="sp-foot">
  <div class="sp-wrap">
    <p><b>${BRAND}</b> — nghệ sĩ guitar, tác giả giáo trình Guitar Đệm Đàn 14 tập và phương pháp “Hát Theo Tiếng Đàn”.</p>
    <p>Hotline trợ giảng: <a href="tel:0987301819">0987301819</a> (có Zalo) · <a href="https://www.facebook.com/guitarbuingocson" rel="noopener">Fanpage</a> · <a href="https://www.youtube.com/@guitarbuingocson" rel="noopener">YouTube</a> · <a href="https://www.skool.com/guitar-bui-ngoc-son" rel="noopener">Cộng đồng Skool</a></p>
  </div>
</footer>
</body>
</html>
`;
}

// ---------- sinh trang ----------
const vols = loadSheets();
const essays = loadEssays();
const urls = [{ loc: "/", pri: "1.0" }, { loc: "/sheet/", pri: "0.9" }, { loc: "/tan-man/", pri: "0.9" }];
// lastmod ổn định: chỉ đổi ngày khi nội dung trang đổi (lưu hash trong tools/seo-pages-manifest.json).
const MANIFEST = join(ROOT, "tools/seo-pages-manifest.json");
const oldManifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
const TODAY = new Date().toISOString().slice(0, 10);
function track(path, content, firstDate) {
  // Bỏ qua khác biệt khoảng trắng (lùi lề, xuống dòng) — chỉ nội dung thật mới đổi lastmod.
  const hash = createHash("sha256").update(content.replace(/\s+/g, " ")).digest("hex").slice(0, 16);
  const prev = oldManifest[path];
  manifest[path] = { hash, lastmod: prev && prev.hash === hash ? prev.lastmod : (prev ? TODAY : firstDate || TODAY) };
}
const write = (path, html) => { const f = join(ROOT, path, "index.html"); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); track(path, html); };

rmSync(join(ROOT, "sheet"), { recursive: true, force: true });
rmSync(join(ROOT, "tan-man"), { recursive: true, force: true });

const volPath = (v) => `/sheet/tap-${v.vol}-${slugify(v.style)}/`;
const volName = (v) => `Tập ${v.vol} — điệu ${v.style} (nhịp ${v.nhip})`;
let sheetCount = 0;

for (const v of vols) {
  v.sheets.forEach((s, i) => {
    const path = `/sheet/${s.slug}/`;
    const keys = s.keys && s.keys.length ? s.keys : [];
    const title = sheetTitle(s, v);
    const desc = clip(`Sheet nhạc ${s.title}${s.sub ? ` (${s.sub})` : ""}${s.author ? ` của ${s.author}` : ""}: đệm hát guitar điệu ${v.style}, nhịp ${v.nhip}${keys.length ? `, giọng ${keys.join(", ")}` : ""}. Tập ${v.vol} giáo trình Guitar Đệm Đàn của Bùi Ngọc Sơn, kèm video hướng dẫn.`, 160);
    const previews = (keys.length ? keys : [""]).map((k) =>
      `<figure class="sp-sheet"><img src="/assets/sheets/${keyFile(s.slug, k)}" alt="Xem trước sheet ${esc(s.title)}${k ? " giọng " + esc(k) : ""} — nửa trên trang đầu" width="1105" height="715" loading="${k === keys[0] || !k ? "eager" : "lazy"}" />${k ? `<figcaption>Giọng ${esc(k)} · xem trước nửa trên trang đầu</figcaption>` : ""}</figure>`).join("");
    const vids = [];
    for (const k of keys) if (s.videos && s.videos[k]) vids.push(s.videos[k]);
    if (s.video) vids.push([s.video, s.videoTitle || s.title]);
    for (const l of s.links || []) vids.push(l);
    const seen = new Set();
    const vidHtml = vids.filter(([id]) => !seen.has(id) && seen.add(id)).map(([id, t]) =>
      `<li><a href="https://www.youtube.com/watch?v=${esc(id)}" rel="noopener"><img src="${thumb(id)}" alt="" width="160" height="90" loading="lazy" /><span>${esc(t)}</span></a></li>`).join("");
    const prev = v.sheets[i - 1], next = v.sheets[i + 1];
    const others = v.sheets.filter((x) => x !== s).slice(0, 12).map((x) => `<li><a href="/sheet/${x.slug}/">${esc(x.title)}</a></li>`).join("");
    const body = `
<p class="sp-lead">${esc(s.title)}${s.sub ? ` <span class="sp-sub">(${esc(s.sub)})</span>` : ""}${s.author ? ` — tác giả <b>${esc(s.author)}</b>` : ""}. Bản đệm hát guitar điệu <b>${esc(v.style)}</b>, nhịp ${esc(v.nhip)}, nằm trong <a href="${volPath(v)}">Tập ${v.vol}</a> bộ giáo trình Guitar Đệm Đàn của Bùi Ngọc Sơn${keys.length ? `, có ${keys.length} giọng: <b>${keys.map(esc).join(", ")}</b>` : ""}${s.pages ? ` · ${s.pages} trang` : ""}.</p>
${previews}
<p class="sp-cta"><a class="sp-btn" href="/#sheet/${esc(s.slug)}">Mua sheet đầy đủ &amp; xem video trên trang bài</a></p>
${vidHtml ? `<h2>Video hướng dẫn đệm hát ${esc(s.title)}</h2><ul class="sp-videos">${vidHtml}</ul>` : ""}
<h2>Cách tập bài này</h2>
<p>Người mới nên học theo thứ tự giáo trình: nắm vững điệu ${esc(v.style)} ở các bài đầu Tập ${v.vol}, tập hát nốt theo tiếng đàn trước, rồi mới ghép lời và đệm. Xem thêm <a href="/#phuong-phap">phương pháp Hát Theo Tiếng Đàn</a> và <a href="/#hoc-cung-son">khóa Nhập Môn online</a>.</p>
<nav class="sp-pn" aria-label="Bài trước và bài tiếp theo">${prev ? `<a href="/sheet/${prev.slug}/">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="/sheet/${next.slug}/">${esc(next.title)} →</a>` : ""}</nav>
<h2>Bài khác trong ${esc(volName(v))}</h2>
<ul class="sp-list">${others}</ul>
<p><a href="${volPath(v)}">Xem đủ ${v.sheets.length} bài Tập ${v.vol}</a> · <a href="/sheet/">Danh mục 340 bài sheet</a></p>`;
    const ld = [
      { "@context": "https://schema.org", "@type": "MusicComposition", name: s.title, alternateName: s.sub || undefined,
        composer: s.author ? { "@type": "Person", name: s.author } : undefined, genre: v.style, url: SITE + path,
        image: SITE + "/assets/sheets/" + keyFile(s.slug, keys[0]),
        isPartOf: { "@type": "Book", name: `Giáo trình Guitar Đệm Đàn — Tập ${v.vol}`, author: { "@type": "Person", name: BRAND } } },
      breadcrumb([["Trang chủ", "/"], ["Sheet nhạc", "/sheet/"], [`Tập ${v.vol} · ${v.style}`, volPath(v)], [s.title, path]]),
    ];
    write(path, page({ path, title, description: desc, ld, image: "/assets/sheets/" + keyFile(s.slug, keys[0]),
      h1: crumbs([["Trang chủ", "/"], ["Sheet nhạc", "/sheet/"], [`Tập ${v.vol} · ${v.style}`, volPath(v)], [s.title, path]]) +
        `<h1>Sheet nhạc ${esc(s.title)} – đệm hát guitar ${esc(v.style)}</h1>`, body }));
    urls.push({ loc: path, pri: "0.7" });
    sheetCount++;
  });

  // trang danh mục theo tập/điệu
  const path = volPath(v);
  const list = v.sheets.map((s) => `<li><a href="/sheet/${s.slug}/">${esc(s.title)}</a>${s.author ? ` <span>· ${esc(s.author)}</span>` : ""}</li>`).join("");
  write(path, page({
    path, title: `Sheet nhạc đệm hát guitar điệu ${v.style} – Tập ${v.vol} | ${BRAND}`,
    description: clip(`${v.sheets.length} bài sheet đệm hát guitar điệu ${v.style} (nhịp ${v.nhip}) trong Tập ${v.vol} giáo trình Guitar Đệm Đàn của Bùi Ngọc Sơn: ${v.sheets.slice(0, 5).map((s) => s.title).join(", ")}…`, 160),
    ld: [breadcrumb([["Trang chủ", "/"], ["Sheet nhạc", "/sheet/"], [`Tập ${v.vol} · ${v.style}`, path]])],
    h1: crumbs([["Trang chủ", "/"], ["Sheet nhạc", "/sheet/"], [`Tập ${v.vol} · ${v.style}`, path]]) + `<h1>Sheet đệm hát guitar điệu ${esc(v.style)} – Tập ${v.vol}</h1>`,
    body: `<p class="sp-lead">${v.sheets.length} bài trong <b>Tập ${v.vol}</b> bộ giáo trình Guitar Đệm Đàn, luyện điệu <b>${esc(v.style)}</b> (nhịp ${esc(v.nhip)}). Mỗi bài có ảnh xem trước, nhiều giọng để chọn và video hướng dẫn đệm hát.</p><ul class="sp-list sp-list-cols">${list}</ul><p><a href="/sheet/">← Tất cả các tập</a></p>`,
  }));
  urls.push({ loc: path, pri: "0.8" });
}

// danh mục sheet tổng
write("/sheet/", page({
  path: "/sheet/", title: `Sheet nhạc guitar đệm hát – ${sheetCount} bài theo 13 điệu | ${BRAND}`,
  description: clip(`${sheetCount} bài sheet nhạc đệm hát guitar xếp theo điệu: Valse, Slow, Boston, Slow Rock, Bolero, Disco, Móc Đơn, Móc Kép, Cha Cha Cha, Slow Surf, Rhumba, Tango, Pasodoble. Giáo trình Bùi Ngọc Sơn.`, 160),
  ld: [breadcrumb([["Trang chủ", "/"], ["Sheet nhạc", "/sheet/"]])],
  h1: crumbs([["Trang chủ", "/"], ["Sheet nhạc", "/sheet/"]]) + `<h1>Sheet nhạc guitar đệm hát theo điệu</h1>`,
  body: `<p class="sp-lead">${sheetCount} bài sheet trong bộ giáo trình Guitar Đệm Đàn 14 tập của Bùi Ngọc Sơn, xếp theo từng điệu đệm từ dễ đến khó. Người mới nên bắt đầu từ Tập 2 (Valse).</p>` +
    vols.map((v) => `<section class="sp-vol"><h2><a href="${volPath(v)}">${esc(volName(v))}</a> <span>· ${v.sheets.length} bài</span></h2><ul class="sp-list sp-list-cols">${v.sheets.map((s) => `<li><a href="/sheet/${s.slug}/">${esc(s.title)}</a></li>`).join("")}</ul></section>`).join(""),
}));

// bài tản mạn
const tagCount = {};
essays.forEach((e, i) => {
  const path = `/tan-man/${e.id}/`;
  const bodyText = stripTags(e.inner.replace(/<figure>[\s\S]*?<\/figure>/g, "").replace(/<div class="e-source">[\s\S]*?<\/div>/g, ""));
  const img = (e.inner.match(/<img[^>]+src="([^"]+)"/) || [])[1];
  const related = essays.filter((x) => x !== e && x.tag === e.tag).slice(0, 6);
  const prev = essays[i - 1], next = essays[i + 1];
  tagCount[e.tag] = (tagCount[e.tag] || 0) + 1;
  write(path, page({
    path, type: "article", title: essayTitle(e.title), description: clip(bodyText, 158),
    image: img ? "/" + img.replace(/^\//, "") : undefined,
    ld: [
      { "@context": "https://schema.org", "@type": "BlogPosting", headline: clip(e.title, 110), datePublished: e.date || undefined,
        author: { "@type": "Person", name: BRAND, url: SITE + "/" }, publisher: { "@type": "Person", name: BRAND },
        mainEntityOfPage: SITE + path, image: img ? SITE + "/" + img.replace(/^\//, "") : undefined, articleSection: e.tag, inLanguage: "vi" },
      breadcrumb([["Trang chủ", "/"], ["Tản mạn", "/tan-man/"], [clip(e.title, 60), path]]),
    ],
    h1: crumbs([["Trang chủ", "/"], ["Tản mạn", "/tan-man/"], [clip(e.title, 38), path]]) +
      `<p class="sp-meta"><span class="e-tag">${esc(e.tag)}</span> ${esc(e.metaText)}</p><h1>${esc(e.title)}</h1>`,
    body: `<article class="sp-essay">${absolutize(e.inner)}</article>
<nav class="sp-pn" aria-label="Bài trước và bài tiếp theo">${prev ? `<a href="/tan-man/${prev.id}/">← ${esc(clip(prev.title, 60))}</a>` : "<span></span>"}${next ? `<a href="/tan-man/${next.id}/">${esc(clip(next.title, 60))} →</a>` : ""}</nav>
${related.length ? `<h2>Bài cùng chủ đề “${esc(e.tag)}”</h2><ul class="sp-list">${related.map((x) => `<li><a href="/tan-man/${x.id}/">${esc(x.title)}</a></li>`).join("")}</ul>` : ""}
<p><a href="/tan-man/">← Tất cả bài tản mạn</a> · <a href="/sheet/">Sheet nhạc đệm hát</a> · <a href="/#giao-trinh">Giáo trình 14 tập</a></p>`,
  }));
  urls.push({ loc: path, pri: "0.6" });
  if (!oldManifest[path] && e.date) manifest[path].lastmod = e.date; // lần đầu: dùng ngày đăng bài
});

// danh mục tản mạn
const tags = Object.keys(tagCount).sort((a, b) => tagCount[b] - tagCount[a]);
write("/tan-man/", page({
  path: "/tan-man/", title: `Tản mạn học guitar – ${essays.length} bài viết | ${BRAND}`,
  description: clip(`${essays.length} bài viết của Bùi Ngọc Sơn về học guitar bài bản, cảm âm, dạy đàn cho trẻ, học guitar online và câu chuyện học viên.`, 160),
  ld: [breadcrumb([["Trang chủ", "/"], ["Tản mạn", "/tan-man/"]])],
  h1: crumbs([["Trang chủ", "/"], ["Tản mạn", "/tan-man/"]]) + `<h1>Tản mạn về học guitar</h1>`,
  body: `<p class="sp-lead">Những bài viết Sơn đăng trên fanpage Guitar Bùi Ngọc Sơn, viết lại đầy đủ: quan điểm học đàn, chuyên môn, phương pháp và câu chuyện học viên.</p>` +
    tags.map((t) => `<section class="sp-vol"><h2>${esc(t)} <span>· ${tagCount[t]} bài</span></h2><ul class="sp-list">${essays.filter((e) => e.tag === t).map((e) => `<li><a href="/tan-man/${e.id}/">${esc(e.title)}</a></li>`).join("")}</ul></section>`).join(""),
}));

// liên kết nội bộ từ trang chủ (index.html) tới các trang tĩnh — idempotent
{
  let idx = read("index.html");
  const hub = `<!-- SEO-LINKS:SHEET (tự sinh bởi tools/build-seo-pages.mjs) --><nav class="seo-hubs" aria-label="Sheet nhạc theo điệu"><b>Sheet theo điệu:</b> ${vols.map((v) => `<a href="${volPath(v)}">Tập ${v.vol} ${esc(v.style)}</a>`).join(" · ")} · <a href="/sheet/">Danh mục ${sheetCount} bài</a></nav><!-- /SEO-LINKS:SHEET -->`;
  idx = idx.replace(/<!-- SEO-LINKS:SHEET[\s\S]*?<!-- \/SEO-LINKS:SHEET -->/, hub);
  // Tab Tản mạn trên trang chủ: chỉ đoạn trích (meta, tiêu đề, ảnh, đoạn mở đầu) + "Đọc tiếp".
  // Toàn văn nằm ở trang riêng /tan-man/<id>/ — tránh trùng nội dung và giảm dung lượng trang chủ.
  const excerpts = essays.map((e) => {
    const fig = (e.inner.match(/<figure>[\s\S]*?<\/figure>/) || [""])[0].replace(/<img(?![^>]*loading=)/, '<img loading="lazy"');
    const lead = (e.inner.match(/<p class="e-lead">[\s\S]*?<\/p>/) || e.inner.match(/<div class="e-body">\s*(<p>[\s\S]*?<\/p>)/) || ["", ""]);
    const src = (e.inner.match(/<div class="e-source">[\s\S]*?<\/div>/) || [""])[0];
    return `<article class="essay reveal" id="${e.id}">
  ${e.metaHtml}
  <h3><a href="/tan-man/${e.id}/">${esc(e.title)}</a></h3>
  ${fig}
  <div class="e-body">${lead[1] && !lead[0].startsWith("<p class") ? lead[1] : lead[0]}</div>
  <p class="e-more"><a href="/tan-man/${e.id}/">Đọc tiếp bài viết →</a></p>
  ${src}
</article>`.replace(/\n\s*\n/g, "\n").replace(/^/gm, "            ");
  }).join("\n\n");
  idx = idx.replace(/(<!-- TAN-MAN:START[^>]*-->)[\s\S]*?(\s*<!-- TAN-MAN:END -->)/, (all, a, b) => `${a}\n${excerpts}\n${b}`);
  // JSON-LD "Blog" của trang chủ: gắn URL trang riêng cho từng bài viết.
  idx = idx.replace(/<script type="application\/ld\+json">\s*(\{\s*"@context": "https:\/\/schema.org",\s*"@type": "Blog"[\s\S]*?)<\/script>/, (all, body) => {
    const data = JSON.parse(body);
    let n = 0, synced = 0;
    for (const bp of data.blogPost || []) {
      let e = essays.find((x) => x.title === bp.headline) || essays.find((x) => x.title.slice(0, 30) === bp.headline.slice(0, 30));
      if (e) {
        bp.headline = e.title; bp.url = `${SITE}/tan-man/${e.id}/`; n++;
        // sameAs = link bài gốc đúng như nút "Đọc bài gốc" của bài (nếu là link bài cụ thể, không phải trang fanpage chung)
        const src = (e.inner.match(/class="src-btn" href="([^"]+)"/) || [])[1];
        const generic = (u) => !u || /^https:\/\/www\.facebook\.com\/guitarbuingocson\/?$/.test(u);
        // Chỉ thay khi sameAs đang là trang fanpage chung — không ghi đè link bài cụ thể đã chọn tay.
        if (src && !generic(src) && generic(bp.sameAs)) { bp.sameAs = src; synced++; }
      }
    }
    data.url = SITE + "/tan-man/";
    console.log(`JSON-LD Blog: gắn URL cho ${n}/${(data.blogPost || []).length} bài, cập nhật link bài gốc cho ${synced} bài`);
    return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n    </script>`;
  });
  writeFileSync(join(ROOT, "index.html"), idx);
  track("/", idx);
}

// trang 404 (Cloudflare Pages trả mã 404 thật khi có file này, thay vì trả trang chủ với mã 200)
{
  const html = page({
    path: "/404.html", title: `Không tìm thấy trang | ${BRAND}`, description: "Trang bạn tìm không tồn tại hoặc đã được chuyển.",
    h1: `<h1>Không tìm thấy trang này</h1>`,
    body: `<p class="sp-lead">Đường dẫn có thể đã đổi hoặc gõ nhầm. Bạn có thể tìm tiếp ở đây:</p>
<ul class="sp-list"><li><a href="/">Trang chủ</a></li><li><a href="/sheet/">Sheet nhạc đệm hát theo điệu (${sheetCount} bài)</a></li><li><a href="/tan-man/">Tản mạn về học guitar (${essays.length} bài)</a></li><li><a href="/#giao-trinh">Giáo trình Guitar Đệm Đàn 14 tập</a></li><li><a href="/#hoc-cung-son">Khóa Nhập Môn online</a></li></ul>
<h2>Sheet theo điệu</h2><ul class="sp-list sp-list-cols">${vols.map((v) => `<li><a href="${volPath(v)}">Tập ${v.vol} — ${esc(v.style)}</a></li>`).join("")}</ul>`,
  }).replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex" />\n').replace(/<meta property="og:url"[^>]*>\n/, "");
  writeFileSync(join(ROOT, "404.html"), html);
}

// sitemap
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${(manifest[u.loc] || {}).lastmod || today}</lastmod><priority>${u.pri}</priority></url>`).join("\n")}
</urlset>
`);
console.log(`Đã tạo ${sheetCount} trang sheet, ${vols.length} trang tập, ${essays.length} trang tản mạn, 2 trang danh mục; sitemap ${urls.length} URL.`);
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 0).replace(/},"/g, '},\n"') + "\n");
