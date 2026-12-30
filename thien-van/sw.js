/* Bách khoa Thiên văn — service worker (v2)
   1) Lưu ảnh và dữ liệu vào máy để đọc nhanh, đọc được khi mạng yếu.
   2) Nhận thông báo đẩy hằng ngày từ máy chủ (iPhone đã thêm vào MH chính, Android, máy tính).
   v2: không chặn lượt mở trang (navigation) và không lưu phản hồi có chuyển hướng,
   để Safari không báo lỗi "Response served by service worker has redirections". */
const CACHE = "thien-van-v12";
const CORE = ["index.html", "dong-bo.js", "nhac.js", "lo-trinh.js", "may-trang.png", "may-vang.png", "den.png", "thap.png", "hinh-tuong.png", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png",
  "figs.js", "figs-2.js", "data-1.js", "data-2.js", "data-3.js", "data-4.js", "events.js", "credits.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(f => new Request(f, { cache: "reload" }))).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
  /* tải ảnh chạy nền, KHÔNG giữ bước kích hoạt (để thông báo đẩy hoạt động ngay) */
  cacheImages();
});
/* Tải dần toàn bộ ảnh về máy (sau khi cài) để đọc offline */
async function cacheImages() {
  try {
    const c = await caches.open(CACHE), r = await (await caches.match("credits.js") || await fetch("credits.js")).text();
    const keys = Object.keys(JSON.parse(r.replace(/^window\.CRED=/, "").replace(/;\s*$/, "")));
    for (const k of keys) { const u = "img/" + k + ".jpg"; if (!(await c.match(u))) { try { const res = await fetch(u); if (res.ok && !res.redirected) await c.put(u, res); } catch (_) {} } }
  } catch (_) {}
}
/* Trang chính luôn tải thẳng từ mạng; tệp phụ dùng bản lưu, đồng thời cập nhật khi có mạng */
self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url);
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
  if (req.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    let hit = await c.match(req, { ignoreSearch: true });
    if (hit && hit.redirected) { c.delete(req, { ignoreSearch: true }); hit = null; }
    /* no-cache: hỏi lại máy chủ, không dùng bản trình duyệt giữ 10 phút */
    const net = fetch(req.url, { cache: "no-cache" }).then(r => { if (r && r.ok && !r.redirected) c.put(req, r.clone()); return r; }).catch(() => hit || new Response("", { status: 504 }));
    return hit || net;
  }));
});
self.addEventListener("push", e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (_) { m = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(m.title || "Bài thiên văn hôm nay", {
    body: m.body || "Chạm để đọc bài thiên văn của ngày.", icon: "icon-192.png", badge: "icon-192.png", tag: "tv-daily", data: { url: m.url || "./#hom-nay" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ("focus" in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});

self.addEventListener("message", e => { if (e.data === "cache-images") e.waitUntil(cacheImages()); });
