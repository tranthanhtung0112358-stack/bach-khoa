/* Lộ trình kiểu bản đồ câu đố: mây 3D theo đường zíc zắc trên nền thoi xanh.
   Dùng chung cho các ứng dụng Bách khoa. Mỗi ứng dụng khai báo window.LT_CFG = {title, home, token, units()}.
   units() trả về [{name, tag?, sub?, badge?(SVG do ứng dụng vẽ), items:[{id, t, done, href}]}]. Mở bằng địa chỉ #lo-trinh. */
(function () {
  const CFG = window.LT_CFG; if (!CFG) return;
  const COL = [['#58a700', '#3d7a00'], ['#1899d6', '#0f6f9f'], ['#ce82ff', '#9a4fd0'], ['#ff9600', '#c46f00'], ['#ff4b4b', '#c22f2f'], ['#00b8a3', '#008577']];
  const esc = t => String(t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const css = `
.lt{position:fixed;inset:0;z-index:9000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--lt-bg,#2f86d2);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1f2a33;overscroll-behavior:contain}
.lt[hidden]{display:none}
.lt *{box-sizing:border-box}
.lt-title{position:sticky;top:0;z-index:31;display:grid;grid-template-columns:48px 1fr 48px;align-items:center;padding:calc(6px + env(safe-area-inset-top)) 6px 6px;background:var(--lt-bar,#1d5b93);color:#fff}
.lt-title h2{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;text-align:center;font-weight:800;font-size:19px;line-height:1.2;color:#fff}
.lt-title button{border:0;background:none;color:#fff;width:48px;height:44px;display:grid;place-items:center;padding:0}
.lt-title svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lt-stat{position:sticky;top:calc(56px + env(safe-area-inset-top));z-index:30;display:flex;justify-content:space-around;padding:8px 4px;background:var(--lt-bar2,#1a5288);color:#fff;font-weight:800;font-size:15px;border-top:1px solid rgba(255,255,255,.12)}
.lt-stat{align-items:center}.lt-sync{border:0;border-radius:999px;background:rgba(255,255,255,.18);color:#fff;font:inherit;font-weight:800;font-size:13px;padding:5px 10px}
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
.lt-tok3{position:absolute;left:50%;bottom:34%;width:96px;height:100px;transform:translateX(-50%);z-index:4;pointer-events:none;animation:lthop 1.4s ease-in-out infinite;display:flex;align-items:flex-end;justify-content:center}
.lt-tok3 img{max-width:100%;max-height:100%;filter:drop-shadow(0 8px 5px rgba(8,40,80,.35))}
@keyframes lthop{50%{transform:translate(-50%,-7px)}}
.lt-sign{position:absolute;z-index:5;left:14px;right:14px;max-width:420px;margin:0 auto;background:#fff;border-radius:12px;padding:8px 10px 10px;border:2px solid var(--c);box-shadow:0 4px 0 var(--cd);font-family:inherit}
.lt-sign small{display:block;font-weight:900;font-size:11px;color:var(--cd);letter-spacing:.03em}
.lt-sign strong{display:block;font-size:15px;line-height:1.25;margin:2px 0 6px;color:#1f2a33}
.lt-sign.bd{padding-right:72px}.lt-sign .lt-bdg{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:58px;height:64px;display:block}.lt-sign .lt-bdg svg{width:100%;height:100%;display:block}
.lt-sign em{display:block;font-style:normal;font-size:12px;font-weight:700;color:#52616d;margin:-2px 0 6px}
.lt-sign u{display:block;height:6px;border-radius:3px;background:#e3ecf3;overflow:hidden}.lt-sign u i{display:block;height:100%;background:var(--c)}
.lt-deco{position:absolute;z-index:1;width:150px;pointer-events:none}
.lt-deco img{width:150px;height:auto;display:block;filter:drop-shadow(0 12px 10px rgba(10,40,80,.32))}
.lt-end{position:absolute;left:0;right:0;text-align:center;color:#fff;font-weight:800;padding:10px 24px;text-shadow:0 1px 2px rgba(0,0,0,.4);z-index:2}
.lt-end span{display:block;font-size:56px;line-height:1.1}
.lt-foot{position:sticky;bottom:0;z-index:40;background:var(--lt-foot,#1d4f7e);padding:12px 14px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -2px 0 rgba(0,0,0,.2)}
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
    const GAP = 2, IX = n => n.k + n.gi * GAP, TOP = tot + (units.length - 1) * GAP, BOT = 200, HT = Math.ceil((BOT + TOP * H2 + 260) / H2) * H2, cx = W / 2;
    const pos = n => ({ x: cx + cyc[n.k % cyc.length] * H2, y: HT - BOT - IX(n) * H2 });
    const TH = Object.assign({ bg: '#2f86d2', bg2: '#3b93dd', bar: '#1d5b93', bar2: '#1a5288', foot: '#1d4f7e', pat: 'diamond' }, CFG.theme || {});
    ['bg', 'bar', 'bar2', 'foot'].forEach(k => box.style.setProperty('--lt-' + k, TH[k]));
    const PAT = {
      diamond: `<path d="M${H2} 0L${T} ${H2}L${H2} ${T}L0 ${H2}z" fill="${TH.bg2}"/>`,
      // trống đồng: thoi + vòng tròn đồng tâm và chấm
      dongson: `<path d="M${H2} 0L${T} ${H2}L${H2} ${T}L0 ${H2}z" fill="${TH.bg2}"/><circle cx="${H2}" cy="${H2}" r="${T * .2}" fill="none" stroke="${TH.ink}" stroke-width="3"/><circle cx="${H2}" cy="${H2}" r="${T * .11}" fill="none" stroke="${TH.ink}" stroke-width="2"/><circle cx="${H2}" cy="${H2}" r="4" fill="${TH.ink}"/>${[0, 1, 2, 3].map(i => `<circle cx="${[H2, T, H2, 0][i]}" cy="${[0, H2, T, H2][i]}" r="5" fill="${TH.ink}"/>`).join('')}`,
      // sóng biển
      waves: [0, 1, 2, 3].map(i => `<path d="M0 ${i * T / 4 + T / 8} q${T / 8} -${T / 14} ${T / 4} 0 t${T / 4} 0 t${T / 4} 0 t${T / 4} 0" fill="none" stroke="${TH.ink}" stroke-width="3" stroke-linecap="round" opacity="${i % 2 ? .5 : .9}"/>`).join(''),
      // trời sao
      stars: [[.15, .2, 1.6], [.7, .12, 1], [.42, .45, 2.4], [.88, .55, 1.4], [.2, .78, 1.2], [.62, .85, 1.8], [.32, .1, .8], [.95, .92, .9], [.05, .5, .9]].map(([x, y, r]) => `<circle cx="${x * T}" cy="${y * T}" r="${r * 1.6}" fill="#fff" opacity="${.45 + r * .2}"/>`).join('') + `<path d="M${.42 * T} ${.45 * T - 10}v20M${.42 * T - 10} ${.45 * T}h20" stroke="#fff" stroke-width="1.4" opacity=".7"/>`,
      // giấy kẻ ô biểu đồ
      grid: `<path d="M0 0H${T}M0 ${H2}H${T}M0 0V${T}M${H2} 0V${T}" stroke="${TH.ink}" stroke-width="2"/><path d="M0 ${T / 4}H${T}M0 ${T * .75}H${T}M${T / 4} 0V${T}M${T * .75} 0V${T}" stroke="${TH.ink}" stroke-width="1" opacity=".5"/>`,
      // chữ thập y tế
      plus: `<path d="M${T / 4 - 4} ${T / 4 - 12}h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="${TH.ink}"/><path d="M${T * .75 - 4} ${T * .75 - 12}h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="${TH.ink}"/><circle cx="${T * .75}" cy="${T / 4}" r="3" fill="${TH.ink}"/><circle cx="${T / 4}" cy="${T * .75}" r="3" fill="${TH.ink}"/>`
    };

    const BILL = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-38" y="-18" width="76" height="36" rx="3" fill="#a7d8a0" stroke="#4f8f4f" stroke-width="1.5"/><rect x="-33" y="-13" width="66" height="26" rx="2" fill="none" stroke="#5f9f5c" stroke-width="1"/><ellipse cx="0" cy="0" rx="11" ry="10" fill="#d4efcd" stroke="#4f8f4f"/><text x="0" y="5" font-size="14" font-weight="900" text-anchor="middle" fill="#2f6e33" font-family="Georgia,serif">$</text><text x="-27" y="-4" font-size="8" font-weight="800" fill="#2f6e33">100</text><text x="27" y="10" font-size="8" font-weight="800" fill="#2f6e33" text-anchor="end">100</text></g>`;
    const COIN = (x, y, r = 7) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#f6c443" stroke="#b9801a" stroke-width="1.2"/><ellipse cx="${x - r * .25}" cy="${y - r * .15}" rx="${r * .35}" ry="${r * .18}" fill="#fff2b0" opacity=".8"/>`;
    const PILE = (x, y) => { let o = `<path d="M${x - 40} ${y + 10}Q${x} ${y - 46} ${x + 40} ${y + 10}z" fill="#e0a82a" stroke="#a87414" stroke-width="1.2"/>`; [[-28, 4], [-16, 6], [-4, 7], [8, 6], [20, 5], [30, 6], [-20, -6], [-8, -8], [4, -7], [16, -6], [-12, -18], [0, -20], [10, -17], [-3, -29]].forEach(([a, b]) => o += COIN(x + a, y + b)); return o + `<path d="M${x - 22} ${y - 6}l6 -8h8l6 8-10 11z" fill="#e8414f" stroke="#9c1f2b"/><path d="M${x + 14} ${y - 18}l5 -7h7l5 7-8.5 9z" fill="#4aa3ff" stroke="#1f5f9f"/><path d="M${x + 22} ${y + 2}l4 -6h6l4 6-7 8z" fill="#3fd17a" stroke="#1d7a44"/>`; };
    const BODY = {
      heart: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 18C-22 4-24-12-12-18c6-3 10 0 12 4 2-4 6-7 12-4 12 6 10 22-12 36z" fill="#ff6b7a" stroke="#fff" stroke-width="2"/><path d="M-4-18v-8M4-16c2-6 6-9 10-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
      lungs: (x, y) => `<g transform="translate(${x} ${y})" fill="#ffb3c0" stroke="#fff" stroke-width="2"><path d="M-4-20v14l-6 4M4-20v14l6 4" fill="none"/><path d="M-8-8c-14-2-22 14-20 30 1 6 6 8 12 6 8-3 10-10 10-22z"/><path d="M8-8c14-2 22 14 20 30-1 6-6 8-12 6-8-3-10-10-10-22z"/></g>`,
      brain: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-22 4c-6-6-4-16 4-18 0-8 10-12 16-7 4-6 14-5 17 2 8 0 12 10 7 16 5 6 0 15-8 14-3 7-13 8-17 2-6 4-15 0-15-6-7 0-10-6-4-3z" fill="#f7b6d2" stroke="#fff" stroke-width="2"/><path d="M0-12v22M-12-4c4 2 8 0 10-4M4 2c4-3 10-2 12 2M-14 8c4-2 8 0 10 3" stroke="#fff" stroke-width="1.6" fill="none"/></g>`,
      kidney: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-6-18c-14 0-18 18-12 30 5 9 16 8 18 0 1-5-5-7-5-12s6-7 5-12c-1-4-3-6-6-6z" fill="#d9707a" stroke="#fff" stroke-width="2"/></g>`,
      bone: (x, y) => `<g transform="translate(${x} ${y}) rotate(-35)"><path d="M-18-4h36a6 6 0 1 1 4 8 6 6 0 1 1-4 8h-36a6 6 0 1 1-4-8 6 6 0 1 1 4-8z" fill="#fff6e6" stroke="#fff" stroke-width="1.5"/></g>`
    };
    const ECG = y => `<path d="M0 ${y}h40l6-8 6 8h10l5 -34 7 52 6-18h26l8-10 8 10h118" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".75"/>`;
    const BIG = {
      money: BILL(48, 36, -18) + BILL(196, 64, 14) + `<g transform="translate(120 150) scale(1.7) translate(-120 -150)">${PILE(120, 150)}</g>` + BILL(42, 176, 10) + BILL(196, 206, -22) + COIN(110, 26, 9) + COIN(124, 34, 8) + COIN(226, 140, 8) + COIN(20, 112, 8) + COIN(30, 228, 8) + COIN(46, 232, 7),
      body: ECG(122) + `<g transform="translate(58 58) scale(1.35)">${BODY.heart(0, 0)}</g><g transform="translate(184 58) scale(1.3)">${BODY.lungs(0, 0)}</g><g transform="translate(184 190) scale(1.45)">${BODY.brain(0, 0)}</g><g transform="translate(56 192) scale(1.35)">${BODY.kidney(0, 0)}</g>` + BODY.bone(120, 30) + BODY.bone(120, 214)
    };
    const TS = BIG[TH.pat] ? T * 2 : T, tile = `data:image/svg+xml,${encodeURIComponent(BIG[TH.pat] ? `<svg xmlns="http://www.w3.org/2000/svg" width="${TS}" height="${TS}" viewBox="0 0 240 240"><rect width="240" height="240" fill="${TH.bg}"/>${BIG[TH.pat]}</svg>` : `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}"><rect width="${T}" height="${T}" fill="${TH.bg}"/>${PAT[TH.pat] || PAT.diamond}</svg>`)}`;
    const pct = tot ? Math.round(done / tot * 100) : 0;
    let h = `<div class="lt-title"><button data-lt="back" aria-label="Quay lại"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${esc(CFG.title)}</h2>${window.Nhac ? `<button data-lt="bell" aria-label="Nhắc mỗi ngày"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg></button>` : '<span></span>'}</div>
<div class="lt-stat"><span>Đã đọc <b>${done}</b>/${tot}</span><span><i>${units.length}</i> chặng</span><span><b>${pct}%</b></span>${window.DongBo ? '<button class="lt-sync" data-lt="sync">🔄 Đồng bộ</button>' : ''}</div>
<div class="lt-map" style="width:${W}px;height:${HT}px;${TH.img ? `background:${TH.bg} url('${TH.img}') center top/${Math.min(W, 560)}px auto repeat` : `background:url('${tile}') ${cx - H2}px ${(HT - BOT) % T - H2}px/${TS}px ${TS}px`}">`;
    units.forEach((u, gi) => {
      if (!u.items.length) return;
      const c = COL[gi % COL.length], f = u.items[0], pf = pos(f), L = cyc.length, off = cyc[f.k % L];
      const po = f.k ? cyc[(f.k - 1) % L] : -off, sl = po > off || (po === off && off > 0), SW = W < 500 ? 128 : 160, half = T * .43 * 1.24;
      const by = pf.y + H2 * 1.5;
      const nd = u.items.filter(x => x.done).length;
      h += `<div class="lt-sign${u.badge ? ' bd' : ''}" style="--c:${c[0]};--cd:${c[1]};top:${by - 30}px"><small>${u.tag ? esc(u.tag) : 'CHẶNG ' + (gi + 1)} · ${nd}/${u.items.length}</small><strong>${esc(u.name)}</strong>${u.sub ? `<em>${esc(u.sub)}</em>` : ''}${u.badge ? `<span class="lt-bdg">${u.badge}</span>` : ''}<u><i style="width:${nd / u.items.length * 100}%"></i></u></div>`;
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
    h += `<div class="lt-end" style="top:${HT - BOT - TOP * H2 - 200}px"><span>🏆</span>Đọc hết mọi chặng để hoàn thành ${esc(CFG.title.toLowerCase())}!</div></div>
<div class="lt-foot"><div><div class="lt-bar"><b>${pct}%</b><i><u style="width:${pct}%"></u></i><span>${done}/${tot}</span></div><button class="lt-go" data-lt="go">${done ? 'Đọc tiếp' : 'Bắt đầu đọc'}</button></div></div>`;
    box.innerHTML = h;
    const c = box.querySelector('.lt-tok3');
    requestAnimationFrame(() => { if (c) { const r = c.closest('.lt-nw'); box.scrollTop = r.offsetTop - box.clientHeight / 2; } else box.scrollTop = box.scrollHeight; });
  }
  function sheet(n) {
    sh.innerHTML = `<div><small>${n.u.tag ? esc(n.u.tag) : 'Chặng ' + (n.gi + 1)} · ${esc(n.u.name)}</small><h3>${n.k + 1}. ${esc(n.t)}</h3><p>${n.done ? 'Bạn đã đọc bài này. Đọc lại để ôn nhé.' : 'Mở bài và đọc khoảng 2 phút (hoặc bấm “Đánh dấu đã đọc”), ứng dụng sẽ ghi nhận đã đọc.'}</p><button class="lt-go" data-lt="read">${n.done ? 'Đọc lại' : 'Đọc bài'}</button><button class="lt-x" data-lt="x" aria-label="Đóng">×</button></div>`;
    sh.hidden = false; sh._n = n;
  }
  const go = href => { sh.hidden = true; location.hash = href; };
  box.addEventListener('click', e => {
    const nd = e.target.closest('.lt-nd'); if (nd) { sheet(all[+nd.dataset.k]); return; }
    const b = e.target.closest('[data-lt]'); if (!b) return;
    if (b.dataset.lt === 'back') go(CFG.home);
    if (b.dataset.lt === 'bell') window.Nhac.open();
    if (b.dataset.lt === 'sync') window.DongBo.open();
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
