/* Ảnh nền tự vẽ (SVG): địa cầu thủy tinh trên bảng giá, đồng xu vàng, thỏi vàng, biểu đồ nến.
   window.SCENE(kind, W, H) với kind = 'hero' | 'coins' | 'chart' | 'gold' | 'globe' */
(() => {
  const cache = {};
  const f = v => (+v).toFixed(1);
  window.SCENE = (kind, W = 1600, H = 300) => {
    const key = kind + W + 'x' + H; if (cache[key]) return cache[key];
    const u = 'sc' + kind + W + H;
    let s = { hero: 11, coins: 23, chart: 37, gold: 41, globe: 53 }[kind] || 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const red = kind === 'gold';

    const defs = `<defs>
      <linearGradient id="${u}bg" x1="0" y1="0" x2="1" y2="1">${red
        ? '<stop offset="0" stop-color="#140406"/><stop offset=".55" stop-color="#2c0a0c"/><stop offset="1" stop-color="#120305"/>'
        : '<stop offset="0" stop-color="#040d1f"/><stop offset=".55" stop-color="#0b2550"/><stop offset="1" stop-color="#061633"/>'}</linearGradient>
      <radialGradient id="${u}gl" cx=".72" cy=".45" r=".55"><stop offset="0" stop-color="${red ? '#ff5a2a' : '#2f86e8'}" stop-opacity=".45"/><stop offset="1" stop-color="${red ? '#ff5a2a' : '#2f86e8'}" stop-opacity="0"/></radialGradient>
      <filter id="${u}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="${u}b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
      <linearGradient id="${u}gs" x1="0" x2="1"><stop offset="0" stop-color="#6b4510"/><stop offset=".3" stop-color="#f7da84"/><stop offset=".55" stop-color="#d8a43c"/><stop offset=".85" stop-color="#a8741c"/><stop offset="1" stop-color="#5c3a0c"/></linearGradient>
      <radialGradient id="${u}gt" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff0b8"/><stop offset=".6" stop-color="#e8b850"/><stop offset="1" stop-color="#a9741d"/></radialGradient>
      <linearGradient id="${u}bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d677"/><stop offset=".5" stop-color="#d79b2e"/><stop offset="1" stop-color="#8f5c12"/></linearGradient>
      <linearGradient id="${u}bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff1bf"/><stop offset="1" stop-color="#e9b54a"/></linearGradient>
      <radialGradient id="${u}gb" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#3d8be0"/><stop offset=".55" stop-color="#12458f"/><stop offset="1" stop-color="#04163a"/></radialGradient>
      <radialGradient id="${u}hi" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <pattern id="${u}dt" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.45" fill="#eef5ff"/></pattern>
    </defs>`;

    /* chữ số mờ như bảng điện tử */
    const NUM = ['2.678,00', '+3,42%', 'VN-INDEX 1.712', 'USD/VND 26.150', 'GDP +8,0%', 'CPI 3,6%', '0,0032', '−1,85%', 'XAU 2.380', '95.400', 'P/E 14,2', '7,500', '2.200,400', '+0,73%', 'NASDAQ', 'S&P 500', '−0,4%'];
    const nums = n => Array.from({ length: n }, () => `<text x="${f(rnd() * W)}" y="${f(rnd() * H)}" font-family="Segoe UI,sans-serif" font-size="${f(12 + rnd() * 16 * H / 300)}" fill="${red ? '#ff8a7a' : '#8fc3ff'}" opacity="${f(.12 + rnd() * .2)}">${NUM[Math.floor(rnd() * NUM.length)]}</text>`).join('');

    /* biểu đồ nến phát sáng */
    const candles = (x0, x1, y, amp, trend, n, op, up = '#49b2ff', dn = '#ff3b3b') => {
      let p = y, g = ''; const dx = (x1 - x0) / n, w = Math.max(4, dx * .55);
      for (let i = 0; i < n; i++) {
        const o = p, c = p - trend + (rnd() - .5) * amp, hi = Math.min(o, c) - rnd() * amp * .5, lo = Math.max(o, c) + rnd() * amp * .5, x = x0 + i * dx, col = c < o ? up : dn;
        g += `<line x1="${f(x)}" y1="${f(hi)}" x2="${f(x)}" y2="${f(lo)}" stroke="${col}" stroke-width="${f(Math.max(1.2, w * .12))}"/><rect x="${f(x - w / 2)}" y="${f(Math.min(o, c))}" width="${f(w)}" height="${f(Math.max(3, Math.abs(c - o)))}" fill="${col}"/>`;
        p = c;
      }
      return `<g opacity="${op}"><g filter="url(#${u}b)" opacity=".8">${g}</g>${g}</g>`;
    };
    const bars = (x0, x1, y, hmax, n, op) => { const dx = (x1 - x0) / n; let g = ''; for (let i = 0; i < n; i++) { const h = hmax * (.25 + rnd() * .75); g += `<rect x="${f(x0 + i * dx)}" y="${f(y - h)}" width="${f(dx * .6)}" height="${f(h)}" fill="${red ? '#ff6a5a' : '#4aa8ff'}"/>`; } return `<g opacity="${op}">${g}</g>`; };
    const line = (x0, x1, y, amp, trend, n, col = '#8ff0ff', op = .9) => {
      let p = y; const pts = []; for (let i = 0; i <= n; i++) { pts.push([x0 + (x1 - x0) * i / n, p]); p = p - trend + (rnd() - .5) * amp; }
      const d = pts.map(q => q.map(f).join(',')).join(' ');
      return `<g opacity="${op}"><polyline points="${d}" fill="none" stroke="${col}" stroke-width="7" filter="url(#${u}b)" opacity=".7"/><polyline points="${d}" fill="none" stroke="${col}" stroke-width="2.2"/>${pts.filter((_, i) => i % 2 === 0).map(q => `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="3.4" fill="#e9fbff"/>`).join('')}</g>`;
    };
    const floor = (vx, vy) => { let g = ''; for (let i = -14; i <= 14; i++) g += `<line x1="${vx}" y1="${vy}" x2="${f(vx + i * W * .12)}" y2="${H}"/>`; for (let k = 1; k < 9; k++) { const y = vy + (H - vy) * (k / 8) ** 1.8; g += `<line x1="0" y1="${f(y)}" x2="${W}" y2="${f(y)}"/>`; } return `<g stroke="${red ? '#ff6a4a' : '#3f8fe0'}" stroke-width="1" opacity=".16">${g}</g>`; };

    /* địa cầu thủy tinh, lục địa chấm bi */
    const globe = (cx, cy, R) => {
      const k = R / 100, T = (d) => `<path transform="translate(${cx},${cy}) scale(${f(k)})" d="${d}"/>`;
      const land = [
        'M-34,-34 C-48,-28 -58,-12 -52,4 C-46,20 -27,24 -17,40 C-11,60 -1,86 14,88 C30,80 35,56 45,36 C56,20 61,4 51,-6 C41,-16 31,-21 25,-31 C10,-37 -18,-38 -34,-34Z',
        'M-38,-42 C-33,-58 -16,-72 4,-75 C22,-78 42,-70 58,-61 C68,-52 52,-46 41,-43 C26,-40 10,-46 -6,-43 C-17,-41 -28,-36 -38,-42Z',
        'M44,-27 C56,-30 71,-21 73,-8 C69,1 58,3 52,-8Z', 'M55,42 C61,40 64,50 60,64 C55,66 52,56 55,42Z',
        'M60,-60 C72,-66 90,-58 96,-40 C98,-28 88,-30 80,-36 C72,-42 64,-46 60,-60Z'];
      const par = [-60, -30, 0, 30, 60].map(a => { const r = Math.cos(a * Math.PI / 180) * R, y = cy + Math.sin(a * Math.PI / 180) * R * .96; return `<ellipse cx="${cx}" cy="${f(y)}" rx="${f(r)}" ry="${f(r * .16)}"/>`; }).join('');
      const mer = [15, 45, 75].map(a => `<ellipse cx="${cx}" cy="${cy}" rx="${f(Math.sin(a * Math.PI / 180) * R)}" ry="${R}"/>`).join('') + `<line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}"/>`;
      return `<ellipse cx="${cx}" cy="${f(cy + R * 1.02)}" rx="${f(R * .9)}" ry="${f(R * .14)}" fill="#000" opacity=".55" filter="url(#${u}b2)"/>
        <circle cx="${cx}" cy="${cy}" r="${f(R * 1.12)}" fill="#4aa8ff" opacity=".22" filter="url(#${u}b2)"/>
        <clipPath id="${u}gc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${u}gb)"/>
        <g clip-path="url(#${u}gc)"><g fill="#cfe2ff" opacity=".18">${land.map(T).join('')}</g><g fill="url(#${u}dt)" opacity=".95">${land.map(T).join('')}</g>
        <g fill="none" stroke="#dff0ff" stroke-width="1.3" opacity=".35">${par}${mer}</g>
        <ellipse cx="${f(cx - R * .35)}" cy="${f(cy - R * .45)}" rx="${f(R * .55)}" ry="${f(R * .32)}" fill="url(#${u}hi)" transform="rotate(-25 ${f(cx - R * .35)} ${f(cy - R * .45)})"/>
        <ellipse cx="${f(cx + R * .25)}" cy="${f(cy + R * .78)}" rx="${f(R * .55)}" ry="${f(R * .16)}" fill="#7fc4ff" opacity=".28"/></g>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#a9d8ff" stroke-width="2.4" opacity=".75"/>`;
    };

    /* chồng đồng xu vàng */
    const stack = (x, y, n, r) => {
      const h = r * .17, ry = r * .3; let g = '';
      for (let i = 0; i < n; i++) { const yy = y - i * h, dx = (rnd() - .5) * r * .06;
        g += `<path d="M${f(x - r + dx)},${f(yy - h)} L${f(x - r + dx)},${f(yy)} A${f(r)},${f(ry)} 0 0 0 ${f(x + r + dx)},${f(yy)} L${f(x + r + dx)},${f(yy - h)} Z" fill="url(#${u}gs)" stroke="#4d3108" stroke-width=".7"/>`; }
      const ty = y - n * h;
      return `<ellipse cx="${x}" cy="${f(y + ry * .6)}" rx="${f(r * 1.15)}" ry="${f(ry * .7)}" fill="#000" opacity=".5" filter="url(#${u}b)"/>${g}<ellipse cx="${x}" cy="${f(ty)}" rx="${r}" ry="${f(ry)}" fill="url(#${u}gt)" stroke="#8a5d14" stroke-width="1"/><ellipse cx="${x}" cy="${f(ty)}" rx="${f(r * .78)}" ry="${f(ry * .78)}" fill="none" stroke="#b07a22" stroke-width="1.2" opacity=".8"/>`;
    };
    /* thỏi vàng */
    const ingot = (x, y, w) => {
      const h = w * .3, dx = w * .16, dy = w * .13;
      return `<polygon points="${f(x)},${f(y + h)} ${f(x + w)},${f(y + h)} ${f(x + w * .9)},${f(y)} ${f(x + w * .1)},${f(y)}" fill="url(#${u}bf)" stroke="#6b430b" stroke-width="1"/>
        <polygon points="${f(x + w * .1)},${f(y)} ${f(x + w * .9)},${f(y)} ${f(x + w * .9 + dx)},${f(y - dy)} ${f(x + w * .1 + dx)},${f(y - dy)}" fill="url(#${u}bt)" stroke="#a07020" stroke-width="1"/>
        <polygon points="${f(x + w)},${f(y + h)} ${f(x + w * .9)},${f(y)} ${f(x + w * .9 + dx)},${f(y - dy)} ${f(x + w + dx)},${f(y + h - dy)}" fill="#8d5a12"/>
        <text x="${f(x + w / 2)}" y="${f(y + h * .45)}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${f(w * .085)}" fill="#7a4d0c" opacity=".75">FINE GOLD</text>
        <text x="${f(x + w / 2)}" y="${f(y + h * .78)}" text-anchor="middle" font-family="Georgia,serif" font-size="${f(w * .07)}" fill="#7a4d0c" opacity=".7">999.9 · 1000g</text>`;
    };
    const arrow = (pts, col, wd) => { const d = pts.map(p => p.map(f).join(',')).join(' '), [a, b] = pts.slice(-2), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = wd * 2.4;
      const head = [[b[0] + Math.cos(ang) * L * .9, b[1] + Math.sin(ang) * L * .9], [b[0] + Math.cos(ang + 2.2) * L, b[1] + Math.sin(ang + 2.2) * L], [b[0] + Math.cos(ang - 2.2) * L, b[1] + Math.sin(ang - 2.2) * L]].map(p => p.map(f).join(',')).join(' ');
      return `<g><polyline points="${d}" fill="none" stroke="${col}" stroke-width="${wd * 1.8}" stroke-linejoin="miter" filter="url(#${u}b2)" opacity=".7"/><polygon points="${head}" fill="${col}" filter="url(#${u}b2)" opacity=".7"/>
        <polyline points="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linejoin="miter"/><polygon points="${head}" fill="${col}"/></g>`; };

    let body = `<rect width="${W}" height="${H}" fill="url(#${u}bg)"/><rect width="${W}" height="${H}" fill="url(#${u}gl)"/>`;
    if (kind === 'hero') {
      body += nums(26) + bars(0, W, H * .55, H * .32, 70, .16) + candles(W * .02, W * .98, H * .62, 46, 3.2, 70, .5) + floor(W * .62, H * .52)
        + line(W * .05, W, H * .82, 40, 5, 26, '#8ff0ff', .85)
        + candles(W * .55, W * 1.02, H * .95, 70, 4, 18, .85)
        + globe(W * .73, H * .47, H * .3)
        + [[.56, .99, 10, .045], [.62, 1.0, 6, .04], [.87, .98, 12, .045], [.94, 1.0, 8, .04], [.99, .96, 15, .042]].map(([x, y, n, r]) => stack(W * x, H * y, n, W * r)).join('');
    } else if (kind === 'coins') {
      body += nums(14) + candles(W * .3, W, H * .55, 30, 1.5, 40, .3) + floor(W * .7, H * .45)
        + globe(W * .78, H * .46, H * .36)
        + [[.62, .98, 9, .038], [.67, 1.02, 5, .036], [.9, .97, 10, .038], [.96, 1.03, 6, .035], [.555, 1.0, 13, .034], [1.0, .95, 13, .036]].map(([x, y, n, r]) => stack(W * x, H * y, n, W * r)).join('');
    } else if (kind === 'chart') {
      body += nums(18) + bars(W * .3, W, H, H * .45, 50, .22) + floor(W * .66, H * .4)
        + candles(W * .38, W * .99, H * .82, 34, 6.5, 34, .95) + line(W * .35, W, H * .9, 30, 9, 16, '#8ff0ff', .9);
    } else if (kind === 'gold') {
      body += nums(16) + candles(W * .3, W, H * .25, 30, -4.2, 44, .45, '#ff9a7a', '#ff2d2d') + floor(W * .7, H * .45);
      const w = W * .1, bx = W * .66, by = H * .78;
      body += `<ellipse cx="${f(bx + w * 1.6)}" cy="${f(by + w * .32)}" rx="${f(w * 1.9)}" ry="${f(w * .14)}" fill="#000" opacity=".6" filter="url(#${u}b2)"/>`;
      [[0, 0], [1.02, 0], [2.04, 0], [.51, -1], [1.53, -1], [1.02, -2]].forEach(([i, j]) => { body += ingot(bx + i * w - j * w * .08, by + j * w * .365, w); });
      body += arrow([[W * .5, H * .12], [W * .62, H * .3], [W * .68, H * .2], [W * .8, H * .48], [W * .86, H * .38], [W * .96, H * .78]], '#ff2a1f', H * .045);
    } else if (kind === 'globe') {
      body += nums(14) + candles(W * .25, W, H * .6, 30, 2.5, 40, .45) + floor(W * .7, H * .45) + line(W * .3, W, H * .85, 28, 6, 14, '#8ff0ff', .8) + globe(W * .8, H * .48, H * .38);
    }
    return (cache[key] = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${defs}${body}</svg>`);
  };
})();
