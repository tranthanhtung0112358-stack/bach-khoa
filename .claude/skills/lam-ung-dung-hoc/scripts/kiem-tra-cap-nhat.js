// Kiểm tra ứng dụng đã cài có TỰ nhận bản mới không: cài bản cũ (origin/main), thay bằng bản đang sửa, mở lại một lần.
// Chạy trong thư mục bach-khoa TRƯỚC khi đẩy lên main:  node .claude/skills/lam-ung-dung-hoc/scripts/kiem-tra-cap-nhat.js [app ...]
// Máy chủ thử giữ tệp 10 phút (max-age=600) giống GitHub Pages; tệp phụ của bản cũ được gắn dấu để biết có bị giữ lại không.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const APPS = process.argv.slice(2).length ? process.argv.slice(2) : ['lich-su', 'dia-ly', 'thien-van', 'kinh-te', 'y-khoa', 'co-vua', 'pao'];
const TYPE = { html: 'text/html', js: 'text/javascript', json: 'application/json', webmanifest: 'application/manifest+json', css: 'text/css', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', mp4: 'video/mp4' };
const DAU = '\n/*BAN-CU*/', cu = {}, moi = {};
const git = f => { try { return execFileSync('git', ['show', 'origin/main:' + f], { maxBuffer: 1 << 28 }); } catch (_) { return null; } };
const oldFile = f => { if (f in cu) return cu[f]; let b = git(f); if (b && /\.js$/.test(f) && !/sw\.js$/.test(f)) b = Buffer.concat([b, Buffer.from(DAU)]); return cu[f] = b; };
(async () => {
  const srv = http.createServer((q, r) => {
    let f = decodeURIComponent(q.url.split('?')[0]).slice(1); if (f.endsWith('/')) f += 'index.html';
    const app = f.split('/')[0]; let b = null;
    if (!f.includes('..')) b = moi[app] ? (fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null) : oldFile(f);
    r.writeHead(b ? 200 : 404, { 'Content-Type': TYPE[path.extname(f).slice(1)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' }); r.end(b || '');
  }).listen(0, '127.0.0.1'); await new Promise(o => srv.once('listening', o));
  const b = await chromium.launch(); let bad = 0;
  await Promise.all(APPS.map(async a => {
    const c = await b.newContext({ viewport: { width: 1366, height: 860 } }), p = await c.newPage(), U = `http://localhost:${srv.address().port}/${a}/`;
    const want = fs.readFileSync(a + '/sw.js', 'utf8').match(/CACHE = "([^"]+)"/)[1];
    const st = () => p.evaluate(async dau => {
      const ks = await caches.keys(), k = ks.find(x => /-v\d+$/.test(x)); if (!k) return { k: null };
      const q = await caches.open(k), giu = []; let n = 0;
      for (const r of await q.keys()) if (/\.js$/.test(new URL(r.url).pathname)) { n++; if ((await (await q.match(r)).text()).includes(dau)) giu.push(new URL(r.url).pathname); }
      return { k, n, giu };
    }, DAU.trim()).catch(() => ({ k: null }));
    const wait = async ok => { let s; for (let i = 0; i < 40; i++) { s = await st(); if (ok(s)) return s; await p.waitForTimeout(400); } return s; };
    await p.goto(U); const s0 = await wait(s => s.k && s.n > 1); await p.reload(); await p.waitForTimeout(1000);
    moi[a] = true; await p.reload().catch(() => {}); const s1 = await wait(s => s.k === want && s.n > 1 && !s.giu.length);
    const ok = s0.k && s0.k !== want && s1.k === want && s1.n > 1 && !s1.giu.length; if (!ok) bad++;
    console.log(`${ok ? 'ĐẠT ' : 'LỖI '} ${a}: ${s0.k} → ${s1.k}, ${s1.n} tệp js, còn giữ tệp cũ: ${(s1.giu || []).slice(0, 5).join(', ') || 'không'}${s0.k === want ? ' (CHƯA TĂNG CACHE)' : ''}`);
    await c.close();
  }));
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
