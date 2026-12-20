/* Nhắc học mỗi ngày bằng thông báo đẩy (dùng chung cho các ứng dụng Bách khoa).
   Cần: window.NHAC_APP = 'dia-ly' | ... ; tùy chọn window.NHAC_NEXT() trả về {t, href}. */
(function () {
  const APP = window.NHAC_APP; if (!APP) return;
  const API = 'https://bach-khoa-nhac.ach-hoa-ich-u--pp.workers.dev/api/';
  const KEY = 'BAAnT-bbFVYTs8h6I1V-9aBqmUbf0xV-fesdpGdIDG_9JCQKARMABJqY_jlkrtMwrTUx9UdXUmQ-i8ZCHqlr4B0';
  const LSK = 'nhac_' + APP;
  const ls = { get() { try { return JSON.parse(localStorage.getItem(LSK)) || {}; } catch (_) { return {}; } }, set(v) { try { localStorage.setItem(LSK, JSON.stringify(v)); } catch (_) {} } };
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const esc = t => String(t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const u8 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
  function next() {
    let n = null;
    try {
      if (window.NHAC_NEXT) n = window.NHAC_NEXT();
      else if (window.LT_CFG) { for (const u of window.LT_CFG.units()) { const it = u.items.find(x => !x.done); if (it) { n = { t: it.t, href: it.href }; break; } } }
    } catch (_) {}
    const base = location.origin + location.pathname;
    return n ? { t: n.t, url: base + (n.href || '') } : { t: '', url: base };
  }
  async function post(path, body) {
    const r = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
    return j;
  }
  /* Chờ service worker của ứng dụng ở trạng thái "activated" (tối đa 20 giây) */
  async function reg() {
    let r = await navigator.serviceWorker.getRegistration();
    if (!r) r = await navigator.serviceWorker.register('sw.js');
    const w = r.installing || r.waiting || r.active;
    if (w && w.state !== 'activated') {
      await new Promise((ok, no) => {
        const t = setTimeout(() => no(new Error('sw')), 20000);
        const chk = () => { const a = r.active; if (a && a.state === 'activated') { clearTimeout(t); ok(); } };
        [r.installing, r.waiting, r.active].forEach(x => x && x.addEventListener('statechange', chk));
        chk();
      });
    }
    if (!r.active) throw new Error('sw');
    return r;
  }
  async function getSub() { if (!supported) return null; const r = await navigator.serviceWorker.getRegistration(); return r ? r.pushManager.getSubscription() : null; }
  async function enable(hour) {
    const p = await Notification.requestPermission();
    if (p !== 'granted') throw new Error('perm');
    const r = await reg();
    let sub = await r.pushManager.getSubscription();
    if (!sub) sub = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(KEY) });
    await post('subscribe', { app: APP, sub: sub.toJSON(), hour, next: next() });
    ls.set({ on: true, hour, at: Date.now() });
    return sub;
  }
  async function disable() {
    const sub = await getSub();
    if (sub) { try { await post('unsubscribe', { endpoint: sub.endpoint }); } catch (_) {} await sub.unsubscribe().catch(() => {}); }
    const v = ls.get(); ls.set({ on: false, hour: v.hour });
  }
  async function test() {
    const sub = await getSub(); if (!sub) throw new Error('nosub');
    return post('test', { app: APP, sub: sub.toJSON(), next: next() });
  }
  /* Mỗi lần mở ứng dụng: cập nhật "bài tiếp theo" cho máy chủ (tối đa 1 lần / 3 giờ) */
  async function refresh() {
    const v = ls.get(); if (!v.on || !supported || Notification.permission !== 'granted') return;
    if (Date.now() - (v.at || 0) < 3 * 3600e3) return;
    const sub = await getSub(); if (!sub) { ls.set({ on: false, hour: v.hour }); return; }
    try { await post('subscribe', { app: APP, sub: sub.toJSON(), hour: v.hour, next: next() }); ls.set({ ...v, at: Date.now() }); } catch (_) {}
  }
  const css = `
.nh-sh{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.nh-sh>div{position:relative;width:100%;max-width:520px;background:#fff;color:#1f2a33;border-radius:20px 20px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -6px 24px rgba(0,0,0,.2)}
.nh-sh h3{margin:0 40px 6px 0;font-size:20px;line-height:1.3;color:#1f2a33}
.nh-sh p{margin:6px 0;font-size:14.5px;line-height:1.5;color:#52616d}
.nh-sh .nh-row{display:flex;align-items:center;gap:10px;margin:14px 0}
.nh-sh select{font:inherit;font-size:17px;padding:8px 10px;border-radius:10px;border:1px solid #c9d3dc;background:#fff;color:#1f2a33}
.nh-sh button.nh-b{display:block;width:100%;margin-top:10px;border:0;border-radius:14px;padding:14px;font:inherit;font-size:17px;font-weight:800;background:#58a700;color:#fff;box-shadow:0 4px 0 #3d7a00;cursor:pointer}
.nh-sh button.nh-b.alt{background:#eef2f5;color:#1f2a33;box-shadow:0 4px 0 #c9d3dc}
.nh-sh button.nh-b:disabled{opacity:.6}
.nh-sh .nh-x{position:absolute;right:12px;top:12px;width:36px;height:36px;border:0;border-radius:50%;background:#eef2f5;font-size:20px;line-height:1;color:#52616d}
.nh-sh .nh-st{min-height:1.4em;font-weight:700;color:#1f6f3d}
.nh-sh .nh-st.err{color:#c0392b}
.nh-sh ol{margin:8px 0 0 20px;padding:0;color:#52616d;font-size:14.5px;line-height:1.6}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  async function open() {
    const v = ls.get(), hour = v.hour != null ? v.hour : 20;
    const sh = document.createElement('div'); sh.className = 'nh-sh';
    let body;
    if (!supported && isIOS && !standalone) {
      body = `<h3>🔔 Nhắc mỗi ngày</h3><p>Trên iPhone, thông báo chỉ chạy trong ứng dụng đã thêm ra <b>Màn hình chính</b>:</p>
<ol><li>Mở trang này bằng <b>Safari</b>, bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên).</li><li>Chọn <b>Thêm vào MH chính</b>.</li><li>Mở ứng dụng từ biểu tượng mới trên màn hình chính rồi bật nhắc ở đây.</li></ol><p>Cần iOS 16.4 trở lên.</p>`;
    } else if (!supported) {
      body = `<h3>🔔 Nhắc mỗi ngày</h3><p>Trình duyệt này chưa hỗ trợ thông báo đẩy. Hãy dùng Chrome, Edge, Firefox, hoặc Safari (iPhone: bản đã thêm ra màn hình chính).</p>`;
    } else {
      const sub = await getSub().catch(() => null), on = !!(sub && v.on && Notification.permission === 'granted');
      const opts = Array.from({ length: 24 }, (_, h) => `<option value="${h}"${h === hour ? ' selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('');
      const n = next();
      body = `<h3>🔔 Nhắc mỗi ngày</h3>
<p style="font-size:13px">Mỗi ứng dụng bật nhắc riêng.</p><p>${on ? `Đang bật: mỗi ngày lúc <b>${String(hour).padStart(2, '0')}:00</b> (giờ Việt Nam) máy sẽ nhắc bạn học.` : 'Mỗi ngày đến giờ đã chọn, máy sẽ hiện thông báo nhắc bài tiếp theo, kể cả khi ứng dụng đang tắt.'}</p>
${n.t ? `<p>Bài tiếp theo: <b>${esc(n.t)}</b></p>` : ''}
<div class="nh-row"><label for="nh-h">Giờ nhắc</label><select id="nh-h">${opts}</select></div>
<button class="nh-b" data-nh="on">${on ? 'Lưu giờ nhắc' : 'Bật nhắc mỗi ngày'}</button>
${on ? '<button class="nh-b alt" data-nh="test">Gửi thử một thông báo</button><button class="nh-b alt" data-nh="off">Tắt nhắc</button>' : ''}
<p class="nh-st" aria-live="polite"></p>
${Notification.permission === 'denied' ? '<p>Thông báo đang bị chặn. Vào Cài đặt của máy (iPhone: Cài đặt → Thông báo → tên ứng dụng) để cho phép, rồi thử lại.</p>' : ''}`;
    }
    sh.innerHTML = `<div>${body}<button class="nh-x" aria-label="Đóng">×</button></div>`;
    document.body.appendChild(sh);
    const say = (t, err) => { const e = sh.querySelector('.nh-st'); if (e) { e.textContent = t; e.classList.toggle('err', !!err); } };
    sh.addEventListener('click', async e => {
      if (e.target === sh || e.target.closest('.nh-x')) { sh.remove(); return; }
      const b = e.target.closest('[data-nh]'); if (!b) return;
      b.disabled = true;
      try {
        if (b.dataset.nh === 'on') { const h = +sh.querySelector('#nh-h').value; say('Đang bật…'); await enable(h); let r = {}; try { r = await test(); } catch (_) {} sh.remove(); await open(); const sh2 = document.querySelector('.nh-sh .nh-st'); if (sh2) sh2.textContent = r.ok ? 'Đã bật! Một thông báo thử vừa được gửi tới máy này.' : 'Đã bật nhắc. (Chưa gửi thử được, bấm Gửi thử để kiểm tra.)'; return; }
        if (b.dataset.nh === 'test') { say('Đang gửi…'); const r = await test(); say(r.ok ? 'Đã gửi! Thông báo sẽ hiện sau vài giây.' : 'Máy chủ báo lỗi ' + r.status + '. Thử tắt rồi bật lại nhắc.', !r.ok); }
        if (b.dataset.nh === 'off') { await disable(); sh.remove(); open(); return; }
      } catch (err) {
        say(err.message === 'perm' ? 'Bạn chưa cho phép thông báo.' : err.message === 'sw' ? 'Ứng dụng đang cập nhật, hãy tắt hẳn ứng dụng rồi mở lại và thử lần nữa.' : /fetch|network|Load failed/i.test(err.message) ? 'Không kết nối được máy chủ nhắc. Kiểm tra mạng rồi thử lại.' : 'Lỗi: ' + err.message, true);
      }
      b.disabled = false;
    });
  }
  window.Nhac = { open, refresh };
  addEventListener('load', () => setTimeout(() => { refresh(); if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage('cache-images'); }, 3000));
})();
