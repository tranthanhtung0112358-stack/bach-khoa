/* Bách Khoa Lịch sử — service worker
   1) Lưu các tệp đã mở vào bộ nhớ đệm để dùng được khi không có mạng.
   2) Nhắc mỗi ngày bằng thông báo (Periodic Background Sync, chủ yếu Chrome/Edge trên Android khi đã cài ra màn hình chính). */
const CACHE = "bach-khoa-lich-su-v22";
const CORE = ["index.html", "meo-nho.js", "meo-nho-2.js", "meo-nho-3.js", "meo-nho-4.js", "meo-nho-5.js", "meo-nho-6.js", "meo-nho-7.js", "meo-nho-8.js", "meo-nho-9.js", "meo-nho-10.js", "meo-nho-11.js", "meo-nho-12.js", "meo-nho-13.js", "meo-nho-ui.js", "cau-hoi.js", "dong-bo.js", "nhac.js", "lo-trinh.js", "may-trang.png", "may-vang.png", "den.png", "thap.png", "hinh-tuong.png", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const DATA = ["data-13.js", "world-12.js", "images-7.js", "nhan-vat.js", "data-1.js", "data-2.js", "data-3.js", "data-4.js", "data-5.js", "data-6.js", "data-7.js", "data-8.js", "data-9.js", "data-10.js", "data-11.js", "data-12.js",
  "world-1.js", "world-2.js", "world-3.js", "world-4.js", "world-5.js", "world-6.js", "world-7.js", "world-8.js", "world-9.js", "world-10.js", "world-11.js", "data-14.js", "data-15.js", "data-16.js", "data-them.js"];

/* hình và danh sách vua: để riêng, lỡ tải lỗi thì phần chữ vẫn được lưu đủ */
const HINH = ["images.js", "images-2.js", "images-3.js", "images-4.js", "images-5.js", "images-6.js", "world-images.js", "world-images-2.js", "world-images-3.js", "kings.js"];
const moi = (c, L) => c.addAll(L.map(f => new Request(f, { cache: "reload" }))).catch(() => {});

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([moi(c, CORE.concat(DATA)), moi(c, HINH)])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== "bk-meta").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Dùng bản lưu ngay, đồng thời cập nhật bản mới khi có mạng */
self.addEventListener("fetch", e => {
  const req = e.request;
  /* v2: trang chính luôn tải thẳng từ mạng (tránh lỗi Safari "has redirections") */
  if (req.mode === "navigate" || req.destination === "document") {
    /* Mở trang: lấy bản mới khi có mạng (chờ tối đa 4 giây), không có mạng thì dùng bản đã lưu */
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await Promise.race([fetch(req.url, { cache: "no-cache", credentials: "same-origin" }), new Promise((_, no) => setTimeout(() => no(new Error("cham")), 4000))]);
        if (r && r.ok) { const b = await r.clone().blob(); await c.put("index.html", new Response(b, { headers: { "Content-Type": "text/html; charset=utf-8" } })); }
        if (r && !r.redirected) return r;
        return new Response(await r.blob(), { status: r.status, headers: r.headers });
      } catch (_) {
        return (await c.match("index.html")) || (await c.match(req, { ignoreSearch: true })) || new Response("Chưa có bản lưu. Hãy mở ứng dụng một lần khi có mạng.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      }
    })());
    return;
  }
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    let hit = await c.match(req, { ignoreSearch: true });
    if (hit && hit.redirected) { c.delete(req, { ignoreSearch: true }); hit = null; }
    /* no-cache: hỏi lại máy chủ, không dùng bản trình duyệt giữ 10 phút */
    const net = fetch(req.url, { cache: "no-cache" }).then(r => { if (r && r.ok && !r.redirected) c.put(req, r.clone()); return r; }).catch(() => hit || new Response("", { status: 504 }));
    return hit || net;
  }));
});

/* ---- Nội dung thông báo hằng ngày (cùng cách chọn với trang Hôm nay) ---- */
let SU = null;
async function loadData() {
  if (SU) return SU;
  self.window = self;
  const c = await caches.open(CACHE);
  for (const f of DATA) {
    try { const r = (await c.match(f)) || (await fetch(f)); (0, eval)(await r.text()); } catch (_) {}
  }
  SU = self.SU || { entries: [] };
  const P = {}; (SU.periods || []).forEach(p => P[p.id] = p);
  const X = SU.extra || {};
  SU.entries = SU.entries.filter(e => e && e.id && e.t && P[e.p]);
  SU.entries.forEach(e => { if (X[e.id]) Object.assign(e, X[e.id]); });
  SU._P = P;
  return SU;
}
async function message(d) {
  const S = await loadData(), E = S.entries, P = S._P, byId = {}; E.forEach(e => byId[e.id] = e);
  const isW = e => !!(P[e.p] && P[e.p].tg);
  const pool = E.filter(e => !isW(e) && e.k === "nhan-vat").sort((a, b) => a.id < b.id ? -1 : 1);
  const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const per = pool[(((n * 7919 + 11) % pool.length) + pool.length) % pool.length];
  const D = d.getDate(), M = d.getMonth() + 1, ann = [];
  E.forEach(e => [[e.yl, e.t]].concat(e.db || []).forEach(([t]) => {
    for (const m of String(t).matchAll(/(?:^|[^\d\/])(\d{1,2})\/(\d{1,2})\/(\d{3,4})/g)) if (+m[1] === D && +m[2] === M) ann.push({ y: +m[3], t: e.t });
  }));
  ann.sort((a, b) => a.y - b.y);
  return { title: `Lịch sử ngày ${D}/${M}`, body: (per ? `Nhân vật của ngày: ${per.t}.` : "") + (ann[0] ? ` Ngày này năm ${ann[0].y}: ${ann[0].t}.` : "") + " Mở để làm 5 câu đố của ngày." };
}
async function notifyOnce() {
  const meta = await caches.open("bk-meta"), today = new Date().toDateString();
  const last = await meta.match("last-notified").then(r => r ? r.text() : "");
  if (last === today) return;
  const m = await message(new Date());
  await self.registration.showNotification(m.title, { body: m.body, icon: "icon-192.png", badge: "icon-192.png", tag: "bk-daily", data: { url: "./#hom-nay" } });
  await meta.put("last-notified", new Response(today));
}
self.addEventListener("periodicsync", e => { if (e.tag === "bk-daily") e.waitUntil(notifyOnce()); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ("focus" in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});

/* Nhắc học mỗi ngày: thông báo đẩy từ máy chủ bach-khoa-nhac */
self.addEventListener("push", e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (_) { m = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(m.title || "Đến giờ học rồi!", {
    body: m.body || "Mở ứng dụng và đọc tiếp một bài ngắn nhé.", icon: "icon-192.png", badge: "icon-192.png", tag: m.tag || "nhac", data: { url: m.url || "./" }
  }));
});
