// Kiểm tra các ứng dụng Bách khoa trên trình duyệt giả lập iPhone: mở có mạng, tắt mạng, lộ trình, chuông nhắc.
// Cách chạy (từ thư mục chứa thư mục bach-khoa):  python3 -m http.server 8765 &   rồi   node kiem-tra.js [app ...]
// Mặc định: http://localhost:8765/bach-khoa/<app>/index.html
const { chromium, devices } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/bach-khoa/';
const APPS = process.argv.slice(2).length ? process.argv.slice(2) : ['lich-su', 'dia-ly', 'thien-van', 'kinh-te', 'y-khoa', 'co-vua'];
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const a of APPS) {
    const c = await b.newContext({ ...devices['iPhone 13'] }); const p = await c.newPage(); const errs = [];
    p.on('pageerror', x => errs.push('JS ' + x.message)); p.on('console', m => { if (m.type() === 'error' && !/net::|Failed to load/.test(m.text())) errs.push(m.text().slice(0, 120)); });
    await p.goto(BASE + a + '/index.html');
    const sw = await p.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(async r => { for (let i = 0; i < 50 && r.active.state !== 'activated'; i++) await new Promise(o => setTimeout(o, 200)); return r.active.state; }), new Promise(r => setTimeout(() => r('timeout'), 15000))]));
    await p.waitForTimeout(2500);
    // lộ trình
    let lt = '-';
    if (a === 'co-vua') { await p.evaluate(() => { if (!document.body.classList.contains('pathmode')) document.getElementById('pathBtn').click(); }); await p.waitForTimeout(600); lt = await p.evaluate(() => document.querySelectorAll('.nd').length + ' mây'); }
    else { await p.evaluate(() => { location.hash = 'lo-trinh'; }); await p.waitForTimeout(1200); lt = await p.evaluate(() => document.querySelectorAll('.lt-nd').length + ' mây'); }
    await p.screenshot({ path: `kt_${a}.png` });
    // chuông nhắc
    const bell = await p.evaluate(() => { const x = document.querySelector('[data-lt=bell],[data-a=bell]'); if (!x) return 'KHÔNG CÓ CHUÔNG'; x.click(); return 'ok'; });
    await p.waitForTimeout(600);
    const sheet = await p.evaluate(() => !!document.querySelector('.nh-sh'));
    // tắt mạng
    await c.setOffline(true); await p.reload().catch(() => {}); await p.waitForTimeout(1500);
    const off = (await p.innerText('body').catch(() => '')).length;
    const ok = sw === 'activated' && off > 200 && sheet && !errs.length;
    if (!ok) bad++;
    console.log(`${ok ? 'ĐẠT ' : 'LỖI '} ${a}: sw=${sw} lộ trình=${lt} chuông=${bell}/${sheet ? 'mở bảng' : 'không mở'} offline=${off} ký tự ${errs.length ? 'lỗi: ' + errs.slice(0, 3).join(' | ') : ''}`);
    await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
