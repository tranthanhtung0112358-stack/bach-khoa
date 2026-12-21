// Máy chủ nhắc học mỗi ngày cho các ứng dụng Bách khoa (Cloudflare Worker).
// Lưu đăng ký thông báo đẩy (KV: SUBS), mỗi giờ gửi cho người chọn giờ đó (giờ Việt Nam).
const TZ = 7;
const ORIGIN = 'https://tranthanhtung0112358-stack.github.io';
const BASE = ORIGIN + '/bach-khoa/';
const APPS = {
  'lich-su': 'Lịch sử', 'dia-ly': 'Địa lý', 'thien-van': 'Thiên văn',
  'kinh-te': 'Kinh tế học', 'y-khoa': 'Y khoa', 'co-vua': 'Khai cuộc cờ vua', 'pao': 'Hệ thống PAO'
};
const enc = new TextEncoder();
const b64u = {
  enc: buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  dec: s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0))
};
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const hmac = async (key, data) => new Uint8Array(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), data));
const cors = req => {
  const o = req.headers.get('origin') || '';
  return { 'access-control-allow-origin': o === ORIGIN || /^http:\/\/localhost(:\d+)?$/.test(o) ? o : ORIGIN, 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'content-type', 'vary': 'origin' };
};
const json = (req, o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cors(req) } });

async function vapidAuth(endpoint, env) {
  const aud = new URL(endpoint).origin;
  const head = b64u.enc(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = b64u.enc(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: env.VAPID_SUBJECT })));
  const key = await crypto.subtle.importKey('jwk', JSON.parse(String(env.VAPID_PRIVATE).trim()), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(head + '.' + body));
  return `vapid t=${head}.${body}.${b64u.enc(sig)}, k=${env.VAPID_PUBLIC}`;
}
export async function encrypt(sub, payload) {
  const uaPub = b64u.dec(sub.keys.p256dh), auth = b64u.dec(sub.keys.auth);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(auth, ecdh);
  const ikm = await hmac(prkKey, cat(enc.encode('WebPush: info\0'), uaPub, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, cat(enc.encode('Content-Encoding: aes128gcm\0'), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, cat(enc.encode('Content-Encoding: nonce\0'), new Uint8Array([1])))).slice(0, 12);
  const k = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, k, cat(enc.encode(payload), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([65]), asPub, ct);
}
async function sendPush(sub, msg, env) {
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: { Authorization: await vapidAuth(sub.endpoint, env), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '43200', Urgency: 'normal' },
    body: await encrypt(sub, JSON.stringify(msg))
  });
  return r.status;
}
const keyOf = async endpoint => b64u.enc(await crypto.subtle.digest('SHA-256', enc.encode(endpoint))).slice(0, 32);
const validSub = s => s && typeof s.endpoint === 'string' && /^https:\/\//.test(s.endpoint) && s.keys && s.keys.p256dh && s.keys.auth;
const clip = (t, k) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > k ? t.slice(0, k - 1) + '…' : t; };
const safeUrl = (app, u) => { try { const x = new URL(u, BASE + app + '/'); return x.href.startsWith(BASE + app + '/') ? x.href : BASE + app + '/'; } catch (_) { return BASE + app + '/'; } };

export function messageFor(v) {
  const name = APPS[v.app] || 'Bách khoa';
  const n = v.next && v.next.t ? clip(v.next.t, 120) : '';
  return {
    title: `📚 Đến giờ học ${name}`,
    body: n ? `Bài tiếp theo: ${n}. Chỉ cần 2 phút thôi!` : 'Mở ứng dụng và đọc tiếp một bài ngắn nhé!',
    url: safeUrl(v.app, v.next && v.next.url),
    tag: 'nhac-' + v.app
  };
}

const v6net = ip => { const [a, b] = ip.split('::'), A = a ? a.split(':') : [], B = b ? b.split(':') : []; const f = b !== undefined ? [...A, ...Array(Math.max(0, 8 - A.length - B.length)).fill('0'), ...B] : A; return f.slice(0, 4).map(x => parseInt(x || '0', 16).toString(16)).join(':'); };
const nearKey = async req => { const ip = req.headers.get('CF-Connecting-IP') || ''; const net = ip.includes(':') ? v6net(ip) : ip; return 'near:' + await keyOf('bk-near:' + net); };

async function api(req, env, url) {
  const p = url.pathname;
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
  if (p === '/api/key') return json(req, { key: env.VAPID_PUBLIC });
  if (req.method !== 'POST') return json(req, { error: 'method' }, 405);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: 'json' }, 400); }
  /* Tự nối đồng bộ: máy nào đã có mã thì ghi nhớ theo mạng (IPv4 hoặc khối IPv6 /64) trong 60 ngày;
     máy khác của cùng người, mở ứng dụng trên cùng mạng nhà, hỏi /api/sync/near để lấy mã đó, không phải nhập tay. */
  if (p === '/api/sync/near') {
    const v = await env.SYNC.get(await nearKey(req), 'json');
    return json(req, { code: v && v.c || null });
  }
  /* Đồng bộ tiến độ học giữa các máy bằng mã đồng bộ */
  if (p === '/api/sync/get' || p === '/api/sync/put') {
    const sapp = APPS[b.app] ? b.app : null, code = typeof b.code === 'string' ? b.code.toUpperCase() : '';
    if (!sapp || !/^[A-Z0-9]{8}$/.test(code)) return json(req, { error: 'code' }, 400);
    const key = 'sync:' + sapp + ':' + await keyOf('bk-sync:' + code);
    try { const nk = await nearKey(req), nv = await env.SYNC.get(nk, 'json');
      if (!nv || nv.c !== code || Date.now() - (nv.t || 0) > 7 * 864e5) await env.SYNC.put(nk, JSON.stringify({ c: code, t: Date.now() }), { expirationTtl: 60 * 86400 }); } catch (_) {}
    if (p === '/api/sync/get') { const v = await env.SYNC.get(key, 'json'); return json(req, v || { data: null, ts: 0 }); }
    const body = JSON.stringify({ data: b.data, ts: Date.now() });
    if (body.length > 300000) return json(req, { error: 'size' }, 413);
    await env.SYNC.put(key, body);
    return json(req, { ok: true });
  }
  const app = APPS[b.app] ? b.app : null;
  if (p === '/api/subscribe') {
    if (!app || !validSub(b.sub)) return json(req, { error: 'sub' }, 400);
    const h = Math.max(0, Math.min(23, parseInt(b.hour, 10)));
    const hour = Number.isFinite(h) ? h : 20;
    const next = b.next && typeof b.next === 'object' ? { t: clip(b.next.t, 160), url: String(b.next.url || '').slice(0, 300) } : null;
    const v = { app, sub: { endpoint: b.sub.endpoint, keys: { p256dh: b.sub.keys.p256dh, auth: b.sub.keys.auth } }, h: hour, next };
    await env.SUBS.put(await keyOf(b.sub.endpoint), JSON.stringify(v), { metadata: { h: hour, app } });
    return json(req, { ok: true, hour });
  }
  if (p === '/api/unsubscribe') {
    if (typeof b.endpoint === 'string') await env.SUBS.delete(await keyOf(b.endpoint));
    return json(req, { ok: true });
  }
  if (p === '/api/test') {
    if (!app || !validSub(b.sub)) return json(req, { error: 'sub' }, 400);
    const st = await sendPush(b.sub, messageFor({ app, next: b.next }), env);
    return json(req, { ok: st >= 200 && st < 300, status: st });
  }
  return json(req, { error: 'not found' }, 404);
}

async function runHour(env, now = new Date()) {
  const hour = (now.getUTCHours() + TZ) % 24;
  let cursor, sent = 0, gone = 0;
  do {
    const page = await env.SUBS.list({ cursor });
    for (const k of page.keys) {
      if (!k.metadata || k.metadata.h !== hour) continue;
      const v = await env.SUBS.get(k.name, 'json');
      if (!v) continue;
      try {
        const st = await sendPush(v.sub, messageFor(v), env);
        if (st === 404 || st === 410) { await env.SUBS.delete(k.name); gone++; }
        else if (st < 300) sent++;
        else console.log('push lỗi', st);
      } catch (e) { console.log('push lỗi', e.message); }
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  console.log(`Giờ ${hour}: đã gửi ${sent}, gỡ ${gone}`);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) return api(req, env, url);
    return new Response('Máy chủ nhắc học Bách khoa đang chạy.', { headers: { 'content-type': 'text/plain; charset=utf-8', ...cors(req) } });
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(runHour(env, new Date(ev.scheduledTime))); }
};
