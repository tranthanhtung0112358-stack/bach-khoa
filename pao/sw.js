/* MẪU service worker: lưu toàn bộ tệp vào máy để mở được cả khi không có mạng. */
const CACHE = "pao-v28"; // TĂNG số mỗi lần phát hành
const CORE = ["index.html", "info.json", "cung-dien.json", "cau-chuyen.json", "nhac.js", "dong-bo.js", "lo-trinh.js", "may-trang.png", "may-vang.png", "den.png", "thap.png", "hinh-tuong.png", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(f => new Request(f, { cache: "reload" }))).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Tải dần ảnh các số về máy (sau khi cài) để xem khi không có mạng; video chỉ lưu khi đã mở */
async function cacheImages() {
  try {
    const c = await caches.open(CACHE);
    for (let i = 0; i < 100; i++) for (const k of ["p", "a", "o"]) { const u = "img/" + String(i).padStart(2, "0") + "_" + k + ".jpg"; if (!(await c.match(u))) { try { const r = await fetch(u); if (r.ok && !r.redirected) await c.put(u, r); } catch (_) {} } }
  } catch (_) {}
}
self.addEventListener("message", e => { if (e.data === "cache-images") e.waitUntil(cacheImages()); });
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
  if (req.method !== "GET" || u.origin !== location.origin || req.headers.has("range") || u.pathname.endsWith(".mp4")) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    let hit = await c.match(req, { ignoreSearch: true });
    if (hit && hit.redirected) { c.delete(req, { ignoreSearch: true }); hit = null; }
    /* no-cache: hỏi lại máy chủ, không dùng bản trình duyệt giữ 10 phút */
    const net = fetch(req.url, { cache: "no-cache" }).then(r => { if (r && r.ok && !r.redirected) c.put(req, r.clone()); return r; }).catch(() => hit || new Response("", { status: 504 }));
    return hit || net;
  }));
});

/* Nhắc học mỗi ngày: thông báo đẩy từ máy chủ bach-khoa-nhac */
self.addEventListener("push", e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (_) { m = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(m.title || "Đến giờ học rồi!", {
    body: m.body || "Mở ứng dụng và đọc tiếp một bài ngắn nhé.", icon: "icon-192.png", badge: "icon-192.png", tag: m.tag || "nhac", data: { url: m.url || "./" }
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
