/* Đồng bộ tiến độ học giữa các máy (điện thoại ↔ PC) bằng "mã đồng bộ" 8 ký tự.
   Cần: window.DB_CFG = { app:'co-vua', keys:{ 'tên-khóa-localStorage': 'kiểu-gộp', ... }, apply(){ nạp lại dữ liệu vào ứng dụng } }
   Kiểu gộp: 'mapMax' (đối tượng {id: số/thời điểm} → lấy lớn hơn), 'mapLast' ({id:{..., last}} → lấy bản có last/runs lớn hơn),
   'setArr' (mảng → hợp lại), 'puzzle' (số liệu câu đố: lấy bên đã làm nhiều hơn, hợp các danh sách). */
(function () {
  const C = window.DB_CFG; if (!C) return;
  const API = 'https://bach-khoa-nhac.ach-hoa-ich-u--pp.workers.dev/api/sync/';
  const LS = 'dongbo'; /* một mã chung cho mọi ứng dụng (trên PC các ứng dụng dùng chung bộ nhớ nên chỉ cần nhập 1 lần) */
  const st = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (_) { return {}; } };
  const setSt = v => { try { localStorage.setItem(LS, JSON.stringify(v)); } catch (_) {} };
  const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const esc = t => String(t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
  const MERGE = {
    mapMax(a, b) { const o = Object.assign({}, a); for (const k in b) { const x = o[k], y = b[k]; o[k] = (x == null || (typeof y === 'number' && typeof x === 'number' && y > x) || (x === true && y)) ? (x == null || typeof y === 'number' ? y : x) : x; } return o; },
    mapLast(a, b) { const o = Object.assign({}, a); for (const k in b) { const x = o[k], y = b[k]; if (!x) o[k] = y; else if (isObj(y) && ((y.last || 0) > (x.last || 0) || ((y.last || 0) === (x.last || 0) && (y.runs || 0) > (x.runs || 0)))) o[k] = y; } return o; },
    setArr(a, b) { return Array.from(new Set([...(a || []), ...(b || [])])).sort().slice(-1000); },
    puzzle(a, b) {
      const [hi, lo] = (b.tried || 0) > (a.tried || 0) ? [b, a] : [a, b];
      const o = Object.assign({}, lo, hi);
      for (const k of ['done', 'daily', 'chest']) if (isObj(a[k]) || isObj(b[k])) o[k] = Object.assign({}, lo[k] || {}, hi[k] || {});
      o.best = Math.max(a.best || 0, b.best || 0);
      return o;
    }
  };
  const local = () => { const d = {}; for (const k in C.keys) { const v = rd(k); if (v != null) d[k] = v; } return d; };
  const mergeAll = (L, R) => {
    const out = {};
    for (const k in C.keys) {
      const a = L[k], b = R ? R[k] : undefined;
      out[k] = a == null ? b : b == null ? a : MERGE[C.keys[k]](a, b);
      if (out[k] === undefined) delete out[k];
    }
    return out;
  };
  async function call(path, body) {
    const r = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status);
    return j;
  }
  /* Tự nối: chưa có mã thì hỏi máy chủ mã của máy khác cùng mạng nhà; không có thì tự tạo mã (đánh dấu auto).
     Máy có mã tự tạo vẫn hỏi lại mỗi lần, gặp mã của máy khác cùng mạng thì chuyển sang (dữ liệu được gộp, không mất). */
  let linking = false;
  async function link() {
    const s = st(); if (linking || s.off || (s.code && !s.auto)) return;
    linking = true;
    try {
      const r = await call('near', {}), c = r && r.code;
      if (c && c !== s.code) { setSt({ code: c, linked: Date.now() }); toast('🔄 Đã tự nối đồng bộ với máy khác của bạn.'); }
      else if (!s.code) setSt({ code: newCode(), auto: true });
    } catch (_) {} finally { linking = false; }
  }
  function toast(t) { const e = document.createElement('div'); e.className = 'db-toast'; e.textContent = t; document.body.appendChild(e); setTimeout(() => e.remove(), 4500); }
  let busy = false;
  async function sync(force) {
    if (force || !st().code) await link();
    const s = st(); if (!s.code || busy) return null;
    if (!force && Date.now() - (s.at || 0) < 60e3) return null;
    busy = true;
    try {
      const L = local(), r = await call('get', { app: C.app, code: s.code });
      const M = mergeAll(L, r && r.data);
      let changed = false;
      for (const k in M) { const nv = JSON.stringify(M[k]); if (nv !== localStorage.getItem(k)) { localStorage.setItem(k, nv); changed = true; } }
      if (JSON.stringify(M) !== JSON.stringify(r && r.data)) await call('put', { app: C.app, code: s.code, data: M });
      setSt({ ...s, at: Date.now(), ok: true });
      if (changed) { if (C.apply) { try { C.apply(); } catch (_) {} } else if (performance.now() < 15000) location.reload(); }
      return { changed };
    } catch (e) { setSt({ ...s, at: Date.now(), ok: false }); throw e; }
    finally { busy = false; }
  }
  const newCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const r = crypto.getRandomValues(new Uint8Array(8)); return Array.from(r, x => A[x % A.length]).join(''); };
  const css = `
.db-sh{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.db-sh>div{position:relative;width:100%;max-width:520px;background:#fff;color:#1f2a33;border-radius:20px 20px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom))}
.db-sh h3{margin:0 40px 6px 0;font-size:20px;color:#1f2a33}
.db-sh p{margin:6px 0;font-size:14.5px;line-height:1.5;color:#52616d}
.db-sh .db-code{font:800 30px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.18em;text-align:center;background:#eef6ea;color:#2f6f1f;border-radius:12px;padding:12px;margin:10px 0;user-select:all}
.db-sh input{width:100%;box-sizing:border-box;font:700 22px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.15em;text-transform:uppercase;text-align:center;padding:12px;border:2px solid #c9d3dc;border-radius:12px;margin:8px 0;color:#1f2a33;background:#fff}
.db-sh button.db-b{display:block;width:100%;margin-top:10px;border:0;border-radius:14px;padding:14px;font:inherit;font-size:17px;font-weight:800;background:#58a700;color:#fff;box-shadow:0 4px 0 #3d7a00;cursor:pointer}
.db-sh button.db-b.alt{background:#eef2f5;color:#1f2a33;box-shadow:0 4px 0 #c9d3dc}
.db-sh .db-x{position:absolute;right:12px;top:12px;width:36px;height:36px;border:0;border-radius:50%;background:#eef2f5;font-size:20px;color:#52616d}
.db-sh .db-st{min-height:1.4em;font-weight:700;color:#1f6f3d}.db-sh .db-st.err{color:#c0392b}
.db-sh hr{border:0;border-top:1px solid #e3e9ee;margin:16px 0 8px}
.db-sh .db-code.sm{font-size:20px;padding:8px}
.db-toast{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9700;background:#1f2a33;color:#fff;padding:10px 16px;border-radius:12px;font:600 14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:90vw}`;
  const se = document.createElement('style'); se.textContent = css; document.head.appendChild(se);
  function open() {
    const s = st(), sh = document.createElement('div'); sh.className = 'db-sh';
    const when = s.at ? new Date(s.at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '';
    sh.innerHTML = `<div><h3>🔄 Đồng bộ điện thoại ↔ PC</h3>${s.code ? `
<p><b>Tự động đồng bộ đang bật.</b> Các máy của bạn dùng chung mạng Wi-Fi nhà sẽ tự nối với nhau: chỉ cần mở ứng dụng, không phải nhập gì. Ứng dụng tự đồng bộ khi mở, khi rời ứng dụng và 5 phút một lần.</p>
<p>Lần đồng bộ gần nhất: <b>${when || 'chưa có'}</b>${s.at && s.ok === false ? ' (lỗi mạng)' : ''}.</p>
<button class="db-b" data-db="now">Đồng bộ ngay</button><hr>
<p>Mã dự phòng của bạn (chỉ cần khi máy kia ở mạng khác, ví dụ điện thoại dùng 4G):</p><div class="db-code sm">${esc(s.code)}</div>
<p>Máy này đang dùng mã khác? Nhập mã đúng vào đây:</p><input maxlength="8" placeholder="VD: K7M2Q9XA" autocomplete="off" autocapitalize="characters" spellcheck="false">
<button class="db-b alt" data-db="join">Dùng mã này</button><button class="db-b alt" data-db="off">Tắt đồng bộ trên máy này</button>` : `
<p>Đồng bộ đang <b>tắt</b> trên máy này.</p>
<button class="db-b" data-db="auto">Bật tự động đồng bộ</button><hr>
<p>Hoặc nhập mã từ máy khác:</p><input maxlength="8" placeholder="VD: K7M2Q9XA" autocomplete="off" autocapitalize="characters" spellcheck="false">
<button class="db-b alt" data-db="join">Dùng mã này</button>`}
<p class="db-st" aria-live="polite"></p><button class="db-x" aria-label="Đóng">×</button></div>`;
    document.body.appendChild(sh);
    const say = (t, err) => { const e = sh.querySelector('.db-st'); e.textContent = t; e.classList.toggle('err', !!err); };
    const done = async (msg) => { say('Đang đồng bộ…'); try { const r = await sync(true); sh.remove(); open(); const e = document.querySelector('.db-sh .db-st'); if (e) e.textContent = msg + (r && r.changed ? ' Đã cập nhật tiến độ từ máy khác.' : ''); } catch (_) { say('Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.', true); } };
    sh.addEventListener('click', async e => {
      if (e.target === sh || e.target.closest('.db-x')) { sh.remove(); return; }
      const b = e.target.closest('[data-db]'); if (!b) return;
      const a = b.dataset.db;
      if (a === 'auto') { setSt({}); await done('Đã bật tự động đồng bộ.'); }
      if (a === 'join') {
        const v = sh.querySelector('input').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (v.length !== 8) { say('Mã gồm đúng 8 ký tự chữ và số.', true); return; }
        setSt({ code: v }); await done('Đã nối với mã ' + v + '.');
      }
      if (a === 'now') await done('Đã đồng bộ xong.');
      if (a === 'off') { setSt({ off: true }); sh.remove(); open(); }
    });
  }
  window.DongBo = { open, sync, code: () => st().code || '' };
  addEventListener('load', () => setTimeout(() => sync(true).catch(() => {}), 1500));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sync(true).catch(() => {}); else sync(false).catch(() => {}); });
  setInterval(() => { if (document.visibilityState === 'visible') sync(false).catch(() => {}); }, 5 * 60e3);
})();
