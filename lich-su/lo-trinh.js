/* Lộ trình kiểu bản đồ câu đố: mây 3D theo đường zíc zắc trên nền thoi xanh.
   Dùng chung cho các ứng dụng Bách khoa. Mỗi ứng dụng khai báo window.LT_CFG = {title, home, token, units()}.
   units() trả về [{name, items:[{id, t, done, href}]}]. Mở bằng địa chỉ #lo-trinh. */
(function () {
  const CFG = window.LT_CFG; if (!CFG) return;
  const COL = [['#58a700', '#3d7a00'], ['#1899d6', '#0f6f9f'], ['#ce82ff', '#9a4fd0'], ['#ff9600', '#c46f00'], ['#ff4b4b', '#c22f2f'], ['#00b8a3', '#008577']];
  const esc = t => String(t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const css = `
.lt{position:fixed;inset:0;z-index:9000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#2f86d2;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1f2a33;overscroll-behavior:contain}
.lt[hidden]{display:none}
.lt *{box-sizing:border-box}
.lt-title{position:sticky;top:0;z-index:31;display:grid;grid-template-columns:48px 1fr 48px;align-items:center;padding:calc(6px + env(safe-area-inset-top)) 6px 6px;background:#1d5b93;color:#fff}
.lt-title h2{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;text-align:center;font-weight:800;font-size:19px;line-height:1.2;color:#fff}
.lt-title button{border:0;background:none;color:#fff;width:48px;height:44px;display:grid;place-items:center;padding:0}
.lt-title svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lt-stat{position:sticky;top:calc(56px + env(safe-area-inset-top));z-index:30;display:flex;justify-content:space-around;padding:8px 4px;background:#1a5288;color:#fff;font-weight:800;font-size:15px;border-top:1px solid rgba(255,255,255,.12)}
.lt-stat b{color:#c6f27a}.lt-stat i{font-style:normal;color:#7fd6ff}
.lt-map{position:relative;margin:0 auto;overflow:hidden}
.lt-nw{position:absolute;transform:translate(-50%,-50%);z-index:3}
.lt-nd{position:relative;display:grid;place-items:center;width:100%;height:100%;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lt-nd:active{transform:translateY(3px)}
.lt-nd img{position:absolute;left:-12%;width:124%;bottom:4%;height:auto;filter:drop-shadow(0 8px 6px rgba(10,40,80,.3));pointer-events:none}
.lt-nd.done img{filter:saturate(1.6) brightness(.97) drop-shadow(0 8px 6px rgba(10,40,80,.3))}
.lt-nd b{position:relative;margin-top:-4%;font-weight:900;font-size:32px;line-height:1;color:#3a4652;text-shadow:0 2px 0 #fff,0 -2px 0 #fff,2px 0 0 #fff,-2px 0 0 #fff,0 5px 4px rgba(10,40,80,.25)}
.lt-nd.done b{color:#fff;text-shadow:0 3px 0 #c99400}
.lt-tok{position:absolute;left:50%;bottom:30%;width:60px;height:74px;transform:translateX(-50%);z-index:4;pointer-events:none;animation:lthop 1.4s ease-in-out infinite}
.lt-tok span{position:absolute;inset:0 0 14px;border-radius:50%;background:#fff;padding:4px;box-shadow:0 6px 0 rgba(10,40,80,.28)}
.lt-tok span img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.lt-tok::after{content:"";position:absolute;left:50%;bottom:2px;transform:translateX(-50%);border:12px solid transparent;border-top:16px solid #fff;border-bottom:0}
.lt-tok3{position:absolute;left:50%;bottom:30%;width:120px;height:100px;transform:translateX(-50%);z-index:4;pointer-events:none;animation:lthop 1.4s ease-in-out infinite;display:flex;align-items:flex-end;justify-content:center}
.lt-tok3 img{max-width:100%;max-height:100%;filter:drop-shadow(0 8px 5px rgba(8,40,80,.35))}
@keyframes lthop{50%{transform:translate(-50%,-7px)}}
.lt-sign{position:absolute;z-index:2;width:var(--sw);background:#fff;border-radius:12px;padding:8px 10px 10px;border:2px solid var(--c);box-shadow:0 4px 0 var(--cd);font-family:inherit}
.lt-sign small{display:block;font-weight:900;font-size:11px;color:var(--cd);letter-spacing:.03em}
.lt-sign strong{display:block;font-size:13.5px;line-height:1.25;margin:2px 0 6px;color:#1f2a33}
.lt-sign u{display:block;height:6px;border-radius:3px;background:#e3ecf3;overflow:hidden}.lt-sign u i{display:block;height:100%;background:var(--c)}
.lt-deco{position:absolute;z-index:1;width:150px;pointer-events:none}
.lt-deco img{width:150px;height:auto;display:block;filter:drop-shadow(0 12px 10px rgba(10,40,80,.32))}
.lt-end{position:absolute;left:0;right:0;text-align:center;color:#fff;font-weight:800;padding:10px 24px;text-shadow:0 1px 2px rgba(0,0,0,.4);z-index:2}
.lt-end span{display:block;font-size:56px;line-height:1.1}
.lt-foot{position:sticky;bottom:0;z-index:40;background:#1d4f7e;padding:12px 14px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -2px 0 rgba(0,0,0,.2)}
.lt-foot>div{max-width:652px;margin:0 auto}
.lt-bar{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;color:#fff;margin-bottom:10px;font-weight:800}
.lt-bar b{font-size:26px}.lt-bar i{height:12px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden}.lt-bar i u{display:block;height:100%;background:#81b64c;border-radius:6px}
.lt-go{width:100%;border:0;border-radius:14px;background:#81b64c;color:#fff;font-weight:900;font-size:21px;line-height:1;font-family:inherit;height:56px;box-shadow:0 5px 0 #45753c;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.lt-go:active{transform:translateY(3px);box-shadow:0 2px 0 #45753c}
.lt-sh{position:fixed;inset:0;z-index:9100;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}
.lt-sh[hidden]{display:none}
.lt-sh>div{position:relative;width:100%;max-width:560px;background:#fff;border-radius:20px 20px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1f2a33}
.lt-sh small{font-weight:800;color:#1899d6;font-size:12.5px;text-transform:uppercase;letter-spacing:.03em}
.lt-sh h3{margin:4px 40px 6px 0;font-size:20px;line-height:1.3}
.lt-sh p{margin:0 0 16px;color:#52616d;font-size:14.5px}
.lt-sh .lt-go{height:52px;font-size:19px}
.lt-x{position:absolute;right:12px;top:12px;width:36px;height:36px;border:0;border-radius:50%;background:#eef2f5;font-size:20px;line-height:1;color:#52616d}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const box = document.createElement('div'); box.className = 'lt'; box.hidden = true; document.body.appendChild(box);
  const sh = document.createElement('div'); sh.className = 'lt-sh'; sh.hidden = true; document.body.appendChild(sh);
  let all = [];
  function render() {
    const units = CFG.units(); all = [];
    units.forEach((u, gi) => u.items.forEach(it => { it.u = u; it.gi = gi; it.k = all.length; all.push(it); }));
    const tot = all.length, done = all.filter(x => x.done).length, cur = all.find(x => !x.done);
    const W = Math.min(innerWidth || 390, 680), T = W < 500 ? 118 : 140, H2 = T / 2;
    const amp = Math.max(1, Math.min(3, Math.floor((W / 2 - 58) / H2)));
    const cyc = []; for (let i = 0; i < amp; i++) cyc.push(i); for (let i = amp; i > -amp; i--) cyc.push(i); for (let i = -amp; i < 0; i++) cyc.push(i);
    const BOT = 120, HT = Math.ceil((BOT + tot * H2 + 260) / H2) * H2, cx = W / 2;
    const pos = n => ({ x: cx + cyc[n.k % cyc.length] * H2, y: HT - BOT - n.k * H2 });
    const tile = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}"><rect width="${T}" height="${T}" fill="#2f86d2"/><path d="M${H2} 0L${T} ${H2}L${H2} ${T}L0 ${H2}z" fill="#3b93dd"/></svg>`)}`;
    const pct = tot ? Math.round(done / tot * 100) : 0;
    let h = `<div class="lt-title"><button data-lt="back" aria-label="Quay lại"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${esc(CFG.title)}</h2><span></span></div>
<div class="lt-stat"><span>Đã đọc <b>${done}</b>/${tot}</span><span><i>${units.length}</i> chặng</span><span><b>${pct}%</b></span></div>
<div class="lt-map" style="width:${W}px;height:${HT}px;background:url('${tile}') ${cx - H2}px ${(HT - BOT) % T - H2}px/${T}px ${T}px">`;
    units.forEach((u, gi) => {
      if (!u.items.length) return;
      const c = COL[gi % COL.length], f = u.items[0], pf = pos(f), L = cyc.length, off = cyc[f.k % L];
      const sl = off > 0 || (off === 0 && cyc[(f.k + 1) % L] > 0), SW = W < 500 ? 128 : 160, half = T * .43 * 1.24;
      const sx = Math.max(4, Math.min(W - SW - 4, sl ? pf.x - half - SW - 2 : pf.x + half + 2));
      const nd = u.items.filter(x => x.done).length;
      h += `<div class="lt-sign" style="--c:${c[0]};--cd:${c[1]};--sw:${SW}px;top:${pf.y - 34}px;left:${sx}px"><small>CHẶNG ${gi + 1} · ${nd}/${u.items.length}</small><strong>${esc(u.name)}</strong><u><i style="width:${nd / u.items.length * 100}%"></i></u></div>`;
      if (gi > 0 && u.items.length >= 3) {
        const mid = u.items[Math.floor(u.items.length / 2) + 1] || u.items[u.items.length - 1], p = pos(mid), left = p.x > cx - 1;
        const dx = left ? Math.max(4, p.x - T * 1.5 - 150) : Math.min(W - 154, p.x + T * 0.9);
        h += `<div class="lt-deco" style="left:${dx}px;top:${p.y - 150}px"><img src="${gi % 2 ? 'thap.png' : 'den.png'}" alt=""></div>`;
      }
    });
    all.forEach(n => {
      const p = pos(n), isCur = n === cur;
      h += `<div class="lt-nw" style="left:${p.x}px;top:${p.y}px;width:${T * .86}px;height:${T * .72}px;${isCur ? 'z-index:8' : ''}">${isCur ? `<span class="lt-tok3"><img src="${CFG.token}" alt=""></span>` : ''}<button class="lt-nd${n.done ? ' done' : ''}" data-k="${n.k}" aria-label="Bài ${n.k + 1}: ${esc(n.t)}${n.done ? ' – đã đọc' : ''}"><img src="${n.done ? 'may-vang.png' : 'may-trang.png'}" alt="" loading="lazy">${isCur ? '' : `<b>${n.done ? '✓' : n.k + 1}</b>`}</button></div>`;
    });
    h += `<div class="lt-end" style="top:${HT - BOT - tot * H2 - 200}px"><span>🏆</span>Đọc hết mọi chặng để hoàn thành ${esc(CFG.title.toLowerCase())}!</div></div>
<div class="lt-foot"><div><div class="lt-bar"><b>${pct}%</b><i><u style="width:${pct}%"></u></i><span>${done}/${tot}</span></div><button class="lt-go" data-lt="go">${done ? 'Đọc tiếp' : 'Bắt đầu đọc'}</button></div></div>`;
    box.innerHTML = h;
    const c = box.querySelector('.lt-tok3');
    requestAnimationFrame(() => { if (c) { const r = c.closest('.lt-nw'); box.scrollTop = r.offsetTop - box.clientHeight / 2; } else box.scrollTop = box.scrollHeight; });
  }
  function sheet(n) {
    sh.innerHTML = `<div><small>Chặng ${n.gi + 1} · ${esc(n.u.name)}</small><h3>${n.k + 1}. ${esc(n.t)}</h3><p>${n.done ? 'Bạn đã đọc bài này. Đọc lại để ôn nhé.' : 'Mở bài và đọc khoảng 5 phút, ứng dụng sẽ tự ghi nhận đã đọc.'}</p><button class="lt-go" data-lt="read">${n.done ? 'Đọc lại' : 'Đọc bài'}</button><button class="lt-x" data-lt="x" aria-label="Đóng">×</button></div>`;
    sh.hidden = false; sh._n = n;
  }
  const go = href => { sh.hidden = true; location.hash = href; };
  box.addEventListener('click', e => {
    const nd = e.target.closest('.lt-nd'); if (nd) { sheet(all[+nd.dataset.k]); return; }
    const b = e.target.closest('[data-lt]'); if (!b) return;
    if (b.dataset.lt === 'back') go(CFG.home);
    if (b.dataset.lt === 'go') { const c = all.find(x => !x.done) || all[0]; if (c) sheet(c); }
  });
  sh.addEventListener('click', e => {
    if (e.target === sh || e.target.closest('[data-lt=x]')) { sh.hidden = true; return; }
    if (e.target.closest('[data-lt=read]')) go(sh._n.href);
  });
  function sync() {
    const on = location.hash === '#lo-trinh';
    if (on && box.hidden) { render(); box.hidden = false; document.documentElement.style.overflow = 'hidden'; }
    else if (!on && !box.hidden) { box.hidden = true; sh.hidden = true; document.documentElement.style.overflow = ''; }
  }
  addEventListener('hashchange', sync);
  addEventListener('resize', () => { if (!box.hidden) render(); });
  window.LoTrinh = { open: () => { location.hash = 'lo-trinh'; } };
  sync();
})();
