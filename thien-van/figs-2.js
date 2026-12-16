/* Hình vẽ cho cấp Trung cấp và Nâng cao */
(() => {
  const F = window.FIG;
  const V = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || ''}" class="dg">${defs}${body}</svg>`;
  const T = (x, y, s, cls = 'sm', a = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" class="${cls}">${s}</text>`;
  const C = (x, y, r, fill, ex = '') => `<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${fill}" ${ex}/>`;
  const L = (x1, y1, x2, y2, cls = 'ln', ex = '') => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" class="${cls}" ${ex}/>`;
  const A = (x1, y1, x2, y2, cls = 'hl') => L(x1, y1, x2, y2, cls, 'marker-end="url(#ah2)"');
  const P = (pts, stroke, w = 3, ex = '') => `<polyline points="${pts.map(p => p.map(v => (+v).toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}" ${ex}/>`;
  const defs = `<defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--acc)"/></marker>
   <radialGradient id="gS2"><stop offset="0" stop-color="#fff6d8"/><stop offset=".6" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff9a3c"/></radialGradient>
   <radialGradient id="gE2" cx=".35" cy=".35"><stop offset="0" stop-color="#7fc4ff"/><stop offset="1" stop-color="#1d4f8f"/></radialGradient>
   <linearGradient id="gRB" x1="0" x2="1"><stop offset="0" stop-color="#8a3bff"/><stop offset=".25" stop-color="#3b7bff"/><stop offset=".5" stop-color="#3bd16f"/><stop offset=".72" stop-color="#ffd000"/><stop offset="1" stop-color="#ff3b3b"/></linearGradient></defs>`;
  const sun = (x, y, r) => C(x, y, r, 'url(#gS2)');
  const earth = (x, y, r) => C(x, y, r, 'url(#gE2)');
  const axes = (x0, y0, x1, y1, xl, yl) => L(x0, y0, x1, y0, 'ln2') + L(x0, y0, x0, y1, 'ln2') + T((x0 + x1) / 2, y0 + 42, xl, 'sm mu') + `<text transform="translate(${x0 - 16} ${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle" class="sm mu">${yl}</text>`;

  F.coords = () => V(640, 360, `<path d="M40,300 A280,280 0 0 1 600,300" fill="none" class="ln2"/>` + L(20, 300, 620, 300, 'ln2') + C(320, 300, 5, 'var(--ink)') +
    L(320, 300, 320, 20, 'ln', 'stroke-dasharray="5 5"') + T(320, 16, 'Thiên đỉnh (90°)') + C(470, 120, 6, '#fff') + T(480, 112, 'ngôi sao', 'sm', 'start') +
    `<path d="M320,300 L470,120" class="hl"/><path d="M412,300 A92,92 0 0 0 393,245" fill="none" stroke="var(--sky)" stroke-width="3"/>` + T(430, 280, 'độ cao h', 'sm b', 'start') +
    `<ellipse cx="320" cy="300" rx="200" ry="40" fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 5"/>` + T(110, 330, 'Bắc 0°', 'sm') + T(530, 330, 'Nam 180°', 'sm') + T(320, 352, 'phương vị: Đông 90°, Tây 270°', 'sm r') +
    T(20, 30, 'Hệ chân trời: độ cao + phương vị', 'h', 'start'), 'Hệ tọa độ');

  F.precession = () => { let s = earth(320, 250, 70) + `<ellipse cx="320" cy="250" rx="90" ry="22" fill="none" stroke="var(--sky)" stroke-width="2" opacity=".6"/>`;
    const t = 23.4 * Math.PI / 180; s += L(320 - Math.sin(t) * 110, 250 + Math.cos(t) * 110, 320 + Math.sin(t) * 170, 250 - Math.cos(t) * 170, 'axis');
    s += `<ellipse cx="320" cy="${250 - Math.cos(t) * 170}" rx="${Math.sin(t) * 170}" ry="18" fill="none" stroke="var(--acc)" stroke-width="2.5"/>` + L(320, 250, 320, 60, 'ln', 'stroke-dasharray="3 6"');
    s += C(320 + Math.sin(t) * 170, 250 - Math.cos(t) * 170, 5, '#fff') + T(400, 92, 'Polaris (nay)', 'sm', 'start') + C(320 - Math.sin(t) * 170, 250 - Math.cos(t) * 170, 5, '#cad7ff') + T(240, 92, 'Vega (~năm 14.000)', 'sm', 'end');
    s += T(320, 40, 'Trục vẽ một vòng nón sau ≈ 25.800 năm', 'h') + T(320, 350, 'Mặt Trăng và Mặt Trời kéo phần phình xích đạo', 'sm mu');
    return V(640, 365, s, 'Tiến động'); };

  F.retrograde = () => { const O = [320, 380]; let s = sun(O[0], O[1], 16) + `<circle cx="${O[0]}" cy="${O[1]}" r="110" fill="none" class="ln2"/><circle cx="${O[0]}" cy="${O[1]}" r="190" fill="none" class="ln2"/>`;
    const E = [], M = [], SK = [];
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + 1.4 - i * 0.35, b = -Math.PI / 2 + 0.744 - i * 0.186; E.push([O[0] + 110 * Math.cos(a), O[1] + 110 * Math.sin(a)]); M.push([O[0] + 190 * Math.cos(b), O[1] + 190 * Math.sin(b)]); }
    E.forEach((e, i) => { const m = M[i], th = Math.atan2(m[1] - e[1], m[0] - e[0]) * 180 / Math.PI; SK.push([320 - (th + 90) * 20, 86 - 34 * Math.exp(-(((i - 4.5) / 1.6) ** 2))]); });
    s += E.map((e, i) => L(e[0], e[1], M[i][0], M[i][1], 'tick', 'opacity=".5" stroke-dasharray="3 4"') + C(e[0], e[1], 5, '#3f86d1') + C(M[i][0], M[i][1], 5, '#c8603a') + T(e[0], e[1] + 20, i + 1, 'sm b') + T(M[i][0], M[i][1] - 10, i + 1, 'sm r')).join('');
    s += `<rect x="20" y="34" width="600" height="72" rx="8" fill="#161f40"/>` + P(SK, 'var(--acc)', 3) + SK.map((p, i) => C(p[0], p[1], 5, '#ff8a6a') + T(p[0], i >= 5 ? p[1] + 19 : p[1] - 9, i + 1, 'sm')).join('');
    s += T(320, 24, 'Sao Hỏa trên nền sao: đi tới (1–4), lùi lại (4–6), rồi đi tiếp (6–9)', 'sm mu') + T(40, 330, 'Trái Đất (vòng trong, nhanh)', 'sm b', 'start') + T(600, 330, 'Sao Hỏa (vòng ngoài, chậm)', 'sm r', 'end');
    return V(640, 400, s, 'Nghịch hành'); };
  F.newton = () => V(640, 260, C(150, 130, 60, '#d6b48a') + C(500, 130, 22, '#a89a8a') + A(220, 130, 470, 130) + A(430, 150, 180, 150) +
    T(150, 225, 'M', 'h') + T(500, 185, 'm', 'h') + T(325, 115, 'F = G·M·m / r²', 'big') + L(150, 60, 500, 60, 'ln2', 'marker-start="url(#ah2)" marker-end="url(#ah2)"') + T(325, 50, 'r', 'h') +
    T(325, 245, 'Hai vật hút nhau bằng lực như nhau, ngược chiều', 'sm mu'), 'Hấp dẫn Newton');

  F.cannon = () => { const O = [320, 300], R = 100; let s = earth(O[0], O[1], R) + `<path d="M306,${O[1] - R + 2} l14,-22 14,22z" fill="#8d8d95"/>`; const top = O[1] - R - 20;
    s += `<path d="M320,${top} Q360,${top} 380,${O[1] - 82}" fill="none" stroke="#ff8a6a" stroke-width="2.5"/><path d="M320,${top} Q430,${top + 5} 418,${O[1] - 10}" fill="none" stroke="#ffd27a" stroke-width="2.5"/>`;
    s += `<circle cx="${O[0]}" cy="${O[1]}" r="${R + 20}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-dasharray="8 5"/><ellipse cx="${O[0] + 90}" cy="${O[1]}" rx="230" ry="175" fill="none" stroke="var(--sky)" stroke-width="2" stroke-dasharray="3 6"/>`;
    s += T(392, 205, 'chậm: rơi gần', 'sm', 'start') + T(430, 300, 'nhanh hơn: rơi xa', 'sm', 'start') + T(190, 230, '7,9 km/s:', 'sm r', 'end') + T(190, 250, 'bay vòng tròn', 'sm r', 'end') + T(560, 120, '> 11,2 km/s: thoát', 'sm b', 'start').replace('text-anchor="start"', 'text-anchor="end"');
    s += T(320, 30, '"Khẩu pháo của Newton" trên đỉnh núi', 'h');
    return V(640, 420, s, 'Khẩu pháo Newton'); };
  F.hohmann = () => V(640, 400, sun(320, 210, 22) + `<circle cx="320" cy="210" r="90" fill="none" stroke="#3f86d1" stroke-width="2"/><circle cx="320" cy="210" r="160" fill="none" stroke="#c8603a" stroke-width="2"/>` +
    `<path d="M410,210 A125,118 0 0 0 160,210" fill="none" stroke="var(--acc)" stroke-width="3" stroke-dasharray="8 6"/>` + earth(410, 210, 9) + C(160, 210, 8, '#c8603a') + C(435, 99, 8, '#c8603a', 'opacity=".5"') +
    T(430, 214, 'Trái Đất lúc phóng', 'sm b', 'start') + T(150, 240, 'Sao Hỏa lúc tới', 'sm r', 'end') + T(447, 96, 'Sao Hỏa lúc phóng', 'sm mu', 'start') +
    A(410, 250, 410, 220) + T(420, 262, 'đốt 1', 'sm', 'start') + A(160, 175, 160, 200) + T(150, 168, 'đốt 2', 'sm', 'end') +
    T(320, 30, 'Quỹ đạo chuyển Hohmann: nửa elip, ≈ 259 ngày', 'h') + T(320, 390, 'Sao Hỏa phải đi trước Trái Đất ≈ 44° lúc phóng', 'sm mu'), 'Hohmann');

  F.lagrange = () => { const S = [320, 210], R = 170, E = [S[0] + R, S[1]]; let s = sun(S[0], S[1], 28) + earth(E[0], E[1], 11) + `<circle cx="${S[0]}" cy="${S[1]}" r="${R}" fill="none" class="ln2"/>`;
    const pt = a => [S[0] + R * Math.cos(a), S[1] + R * Math.sin(a)];
    const pts = [['L1', E[0] - 45, S[1], 0], ['L2', E[0] + 45, S[1], 0], ['L3', S[0] - R, S[1], 0], ['L4', ...pt(-Math.PI / 3), 1], ['L5', ...pt(Math.PI / 3), 1]];
    s += `<path d="M${S[0]},${S[1]} L${pts[3][1]},${pts[3][2]} L${E[0]},${E[1]} L${pts[4][1]},${pts[4][2]} Z" fill="none" stroke="#4fbf7a" stroke-width="1.5" stroke-dasharray="4 5"/>`;
    s += pts.map(([n, x, y, ok]) => C(x, y, 6, ok ? '#4fbf7a' : 'var(--acc)') + T(x, y - 13, n, 'h')).join('');
    s += T(E[0] + 45, S[1] + 28, 'JWST, Gaia', 'sm b') + T(E[0] - 45, S[1] + 28, 'SOHO', 'sm b') + T(pts[3][1] + 14, pts[3][2] + 5, 'Trojan', 'sm', 'start');
    s += T(20, 30, 'Năm điểm Lagrange (không theo tỉ lệ)', 'h', 'start') + T(20, 410, 'xanh: bền (L4, L5) · đỏ: không bền (L1, L2, L3)', 'sm mu', 'start');
    return V(640, 420, s, 'Điểm Lagrange'); };
  F.roche = () => { let s = C(150, 190, 90, '#d6b48a') + `<circle cx="150" cy="190" r="200" fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="7 6"/>`;
    s += `<ellipse cx="295" cy="190" rx="30" ry="18" fill="#a89a8a"/>`; for (let i = 0; i < 9; i++) s += C(300 + i * 4, 140 + i * 11, 4 - (i % 3), '#a89a8a');
    s += C(470, 190, 18, '#a89a8a') + T(470, 230, 'xa: vệ tinh nguyên vẹn', 'sm') + T(270, 300, 'trong giới hạn Roche: bị xé vụn', 'sm r', 'start') + T(352, 70, 'giới hạn Roche', 'sm r', 'start');
    s += T(20, 30, 'Lực thủy triều thắng lực tự hấp dẫn', 'h', 'start') + T(20, 370, 'Vành đai Sao Thổ nằm trong giới hạn Roche nên không kết thành vệ tinh', 'sm mu', 'start');
    return V(640, 385, s, 'Giới hạn Roche'); };

  F.spectra3 = () => { const lines = [410.2, 434.0, 486.1, 656.3], x = l => 60 + (l - 380) / 320 * 520; let s = '';
    const row = (y, label, bg, k) => `<rect x="60" y="${y}" width="520" height="44" rx="4" fill="${bg}"/>` + lines.map(l => k === 'e' ? `<rect x="${x(l) - 2.5}" y="${y}" width="5" height="44" fill="${l > 600 ? '#ff4a4a' : l > 480 ? '#3bd1c8' : l > 420 ? '#4a6bff' : '#8a3bff'}"/>` : k === 'a' ? `<rect x="${x(l) - 2.5}" y="${y}" width="5" height="44" fill="#05060f"/>` : '').join('') + T(60, y - 8, label, 'sm b', 'start');
    s += row(50, '1) Liên tục – vật đặc nóng', 'url(#gRB)', '') + row(150, '2) Vạch phát xạ – khí loãng nóng (hydro)', '#05060f', 'e') + row(250, '3) Vạch hấp thụ – khí lạnh trước nguồn nóng', 'url(#gRB)', 'a');
    s += lines.map(l => T(x(l), 318, l.toString().replace('.', ','), 'sm mu')).join('') + T(320, 342, 'bước sóng (nm) – các vạch Balmer của hydro', 'sm mu');
    return V(640, 352, s, 'Ba loại quang phổ'); };

  F.planck = () => { const X = l => 70 + l / 2000 * 540, B = (l, T) => { const x = l * 1e-9; return 1 / (x ** 5 * (Math.exp(0.014388 / (x * T)) - 1)); };
    const Ts = [[6000, '#cfe0ff'], [5000, '#fff4ea'], [4000, '#ffd2a1'], [3000, '#ff8a6a']]; const mx = B(483, 6000); let s = `<rect x="${X(380)}" y="40" width="${X(750) - X(380)}" height="280" fill="url(#gRB)" opacity=".18"/>`;
    s += axes(70, 320, 620, 40, 'bước sóng (nm)', 'cường độ');
    Ts.forEach(([T0, c]) => { const pts = []; for (let l = 100; l <= 2000; l += 20) pts.push([X(l), 320 - B(l, T0) / mx * 260]); s += P(pts, c, 3); const lm = 2.898e6 / T0; s += C(X(lm), 320 - B(lm, T0) / mx * 260, 4, c) + T(X(lm) + 8, 320 - B(lm, T0) / mx * 260 - 8, T0 + ' K', 'sm', 'start'); });
    s += [500, 1000, 1500, 2000].map(l => T(X(l), 338, l, 'sm mu')).join('') + T(X(565), 312, 'vùng nhìn thấy', 'sm mu') + T(620, 30, 'nóng hơn: đỉnh dịch sang trái và cao hơn nhiều', 'sm r', 'end');
    return V(640, 370, s, 'Bức xạ vật đen'); };

  F.doppler = () => { let s = ''; for (let i = 0; i < 7; i++) s += `<circle cx="${320 - i * 22}" cy="160" r="${20 + i * 22}" fill="none" stroke="var(--sky)" stroke-width="1.6" opacity="${1 - i * .1}"/>`;
    s += C(320, 160, 8, '#ffd27a') + A(330, 160, 380, 160) + T(345, 145, 'v', 'sm r') + T(560, 120, 'sóng dồn lại', 'sm', 'end') + T(560, 142, '→ xanh hơn (tiến lại)', 'sm b', 'end') + T(80, 120, 'sóng giãn ra', 'sm', 'start') + T(80, 142, '→ đỏ hơn (lùi xa)', 'sm r', 'start');
    const bar = (y, sh, lbl) => `<rect x="120" y="${y}" width="400" height="22" fill="url(#gRB)"/>` + `<rect x="${330 + sh}" y="${y}" width="4" height="22" fill="#05060f"/>` + T(110, y + 16, lbl, 'sm', 'end');
    s += bar(300, 0, 'đứng yên') + bar(332, -40, 'tiến lại') + bar(364, 40, 'lùi xa');
    s += T(20, 30, 'Hiệu ứng Doppler với ánh sáng', 'h', 'start');
    return V(640, 400, s, 'Doppler'); };

  F.resolution = () => { const airy = (cx, cy) => [3, 2, 1].map(k => `<circle cx="${cx}" cy="${cy}" r="${k * 14}" fill="none" stroke="#fff" stroke-width="${k === 3 ? 1 : 1.5}" opacity="${.15 + .15 * (3 - k)}"/>`).join('') + C(cx, cy, 8, '#fff');
    let s = airy(110, 150) + airy(128, 150) + T(120, 220, 'không tách được', 'sm r') + airy(300, 150) + airy(330, 150) + T(315, 220, 'giới hạn Rayleigh', 'sm b') + airy(480, 150) + airy(540, 150) + T(510, 220, 'tách rõ', 'sm');
    s += T(320, 50, 'Mỗi ngôi sao thành một đĩa Airy có vòng nhiễu xạ', 'h') + T(320, 280, 'θ = 1,22 λ / D: kính càng lớn, đĩa càng nhỏ', 'sm r');
    return V(640, 300, s, 'Độ phân giải'); };

  F.ladder = () => { const R = [['Radar', 'hành tinh, AU', '#8fb3ff'], ['Thị sai (Gaia)', '≤ ~10.000 năm a/s', '#9ad3c9'], ['Cepheid', '≤ ~100 triệu năm a/s', '#ffd27a'], ['Siêu tân tinh Ia', '≤ ~10 tỷ năm a/s', '#ff9a6a'], ['Định luật Hubble', 'dịch chuyển đỏ', '#ff6b5a']];
    let s = L(110, 40, 110, 380, 'ln2', 'stroke-width="6"') + L(250, 40, 250, 380, 'ln2', 'stroke-width="6"');
    s += R.map(([n, d, c], i) => { const y = 350 - i * 70; return L(110, y, 250, y, 'ln', `stroke="${c}" stroke-width="6"`) + T(270, y - 4, n, 'h', 'start') + T(270, y + 18, d, 'sm mu', 'start') + (i < 4 ? A(560, y - 10, 560, y - 58) : ''); }).join('');
    s += T(590, 210, 'mỗi bậc', 'sm', 'start').replace('x="590.0"', 'x="570"') + T(20, 30, 'Thang khoảng cách vũ trụ', 'h', 'start');
    return V(640, 395, s, 'Thang khoảng cách'); };

  F.ebinary = () => { let s = `<ellipse cx="180" cy="110" rx="130" ry="26" class="ln2"/>` + C(130, 110, 30, '#cfe0ff') + C(280, 110, 18, '#ff9a6a');
    const X = t => 360 + t * 260, Y = t => { const f = t % 1; let d = 0; if (Math.abs(f - .25) < .06) d = 70 * (1 - Math.abs(f - .25) / .06); if (Math.abs(f - .75) < .06) d = 25 * (1 - Math.abs(f - .75) / .06); return 70 + d; };
    const pts = []; for (let t = 0; t <= 1; t += .005) pts.push([X(t), Y(t)]); s += axes(360, 170, 620, 40, 'pha quỹ đạo', 'độ sáng ↓') + P(pts, 'var(--acc)', 3);
    s += T(X(.25), 160, 'che sâu', 'sm r') + T(X(.75), 115, 'che nông', 'sm r') + T(180, 170, 'nhìn gần như ngang mặt phẳng quỹ đạo', 'sm mu');
    return V(640, 220, s, 'Sao đôi che khuất'); };

  F.periodLum = () => { const X = p => 80 + Math.log10(p) / 2 * 520, Y = m => 60 + (m + 7) / 6 * 250; let s = axes(80, 320, 610, 50, 'chu kỳ (ngày, thang log)', 'độ sáng ↑');
    s += P([[X(1), Y(-1.62)], [X(100), Y(-6.48)]], 'var(--acc)', 3); seedR = 3; for (let i = 0; i < 26; i++) { const lp = rnd() * 2; s += C(X(10 ** lp), Y(-2.43 * (lp - 1) - 4.05 + (rnd() - .5) * .5), 4, '#ffd27a'); }
    s += [1, 3, 10, 30, 100].map(p => T(X(p), 340, p, 'sm mu')).join('') + T(X(14), Y(-4.05) + 46, 'Cepheid sáng hơn ⇒ nhịp chậm hơn', 'sm r', 'start').replace('class="sm r"', 'class="sm r"');
    return V(640, 380, s, 'Chu kỳ – độ sáng'); };
  let seedR = 3; const rnd = () => (seedR = seedR * 16807 % 2147483647) / 2147483647;

  F.ppchain = () => { const p = (x, y) => C(x, y, 11, '#ff6b5a') + T(x, y + 5, 'p', 'sm dk'), n = (x, y) => C(x, y, 11, '#8fb3ff') + T(x, y + 5, 'n', 'sm dk');
    let s = p(60, 70) + p(90, 70) + A(110, 70, 170, 70) + p(190, 70) + n(214, 70) + T(260, 75, 'D + e⁺ + ν', 'sm', 'start');
    s += p(60, 150) + n(84, 150) + T(110, 155, '+', 'h') + p(140, 150) + A(160, 150, 210, 150) + p(230, 140) + p(254, 140) + n(242, 162) + T(290, 155, '³He + γ', 'sm', 'start');
    s += p(60, 240) + p(84, 240) + n(72, 260) + T(110, 250, '+', 'h') + p(140, 240) + p(164, 240) + n(152, 260) + A(190, 250, 240, 250);
    s += p(270, 238) + p(294, 238) + n(270, 262) + n(294, 262) + T(330, 255, '⁴He + 2p', 'sm', 'start');
    s += T(20, 30, 'Chuỗi proton – proton (nhánh chính)', 'h', 'start') + `<rect x="430" y="110" width="190" height="110" rx="10" class="box"/>` + T(525, 145, 'Tổng cộng:', 'sm b') + T(525, 172, '4p → ⁴He', 'h') + T(525, 198, '+ 26,7 MeV', 'sm r');
    s += T(20, 310, 'đỏ: proton · xanh: neutron · ν: neutrino bay thẳng ra khỏi Mặt Trời', 'sm mu', 'start');
    return V(640, 320, s, 'Chuỗi p–p'); };

  F.elements = () => { const G = [['H', 'He'], ['Li', 'C', 'N', 'O'], ['Mg', 'Si', 'S', 'Ca', 'Fe', 'Ni'], ['Sr', 'Ba', 'Pb'], ['Ag', 'Au', 'Pt', 'U']];
    const src = { H: 0, He: 0, Li: 0, C: 1, N: 1, O: 2, Mg: 2, Si: 2, S: 2, Ca: 2, Fe: 3, Ni: 3, Sr: 1, Ba: 1, Pb: 1, Ag: 4, Au: 4, Pt: 4, U: 4 };
    const col = ['#8fb3ff', '#ffd27a', '#ff9a6a', '#c46fb5', '#4fbf7a'], nm = ['Vụ Nổ Lớn', 'Sao nhỏ già (quá trình s)', 'Sao nặng (nhiệt hạch)', 'Siêu tân tinh Ia', 'Va chạm sao neutron (r)'];
    let s = ''; G.forEach((row, r) => row.forEach((e, i) => { const x = 40 + i * 62, y = 40 + r * 56; s += `<rect x="${x}" y="${y}" width="56" height="48" rx="6" fill="${col[src[e]]}"/>` + T(x + 28, y + 31, e, 'h dk'); }));
    s += nm.map((n, i) => `<rect x="440" y="${50 + i * 50}" width="18" height="18" rx="4" fill="${col[i]}"/>` + T(466, 64 + i * 50, n, 'sm', 'start')).join('');
    return V(640, 330, s, 'Nguồn gốc nguyên tố').replace('viewBox="0 0 640 330"', 'viewBox="0 0 700 330"'); };

  F.mwSide = () => { let s = `<ellipse cx="320" cy="180" rx="290" ry="150" fill="none" stroke="var(--mu)" stroke-width="1.5" stroke-dasharray="4 6"/>`;
    seedR = 9; for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 60 + rnd() * 160; s += C(320 + r * Math.cos(a) * 1.2, 180 + r * Math.sin(a) * .8, 3, '#ffd2a1'); }
    s += `<ellipse cx="320" cy="180" rx="250" ry="12" fill="#cfe0ff" opacity=".55"/><ellipse cx="320" cy="180" rx="50" ry="32" fill="#ffe7b0" opacity=".9"/>` + C(420, 180, 5, '#ff6b5a');
    s += T(320, 22, 'Ngân Hà nhìn ngang', 'h') + T(560, 172, 'đĩa (quần thể I)', 'sm b', 'end') + T(320, 236, 'chỗ phình', 'sm') + T(420, 206, 'Mặt Trời', 'sm r') + T(80, 80, 'quầng + cụm sao cầu (quần thể II)', 'sm', 'start') + T(320, 352, 'đường đứt: quầng vật chất tối (còn lớn hơn nhiều)', 'sm mu');
    return V(640, 360, s, 'Cấu trúc Ngân Hà'); };

  F.agn = () => V(640, 340, `<path d="M320,170 L250,20 L390,20 Z M320,170 L250,320 L390,320 Z" fill="#8fb3ff" opacity=".18"/>` + L(320, 170, 320, 10, 'ln', 'stroke="#8fb3ff" stroke-width="5"') + L(320, 170, 320, 330, 'ln', 'stroke="#8fb3ff" stroke-width="5"') +
    `<ellipse cx="320" cy="170" rx="210" ry="48" fill="#5a3a2a" opacity=".8"/><ellipse cx="320" cy="170" rx="110" ry="22" fill="#ffb35c"/><ellipse cx="320" cy="170" rx="55" ry="11" fill="#fff0c0"/>` + C(320, 170, 9, '#000') +
    T(345, 30, 'tia phản lực', 'sm b', 'start') + T(540, 140, 'vòng bụi xuyến', 'sm', 'start') + T(440, 210, 'đĩa bồi tụ', 'sm', 'start') + T(320, 205, 'hố đen', 'sm r') +
    T(20, 60, 'nhìn dọc tia → blazar', 'sm r', 'start') + T(20, 85, 'nhìn xiên → quasar', 'sm r', 'start') + T(20, 110, 'nhìn ngang → Seyfert 2', 'sm r', 'start'), 'Nhân thiên hà hoạt động');

  F.lensing = () => V(640, 300, C(40, 150, 10, '#cfe0ff') + T(40, 185, 'thiên hà xa') + C(320, 150, 30, '#ffe7b0') + T(320, 205, 'thiên hà thấu kính') + earth(600, 150, 12) + T(600, 185, 'Trái Đất') +
    `<path d="M48,146 Q320,60 590,146 M48,154 Q320,240 590,154" fill="none" stroke="var(--acc)" stroke-width="2.5"/>` + `<path d="M590,146 L330,40 M590,154 L330,260" fill="none" stroke="var(--acc)" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>` +
    C(330, 40, 7, '#cfe0ff', 'opacity=".75"') + C(330, 260, 7, '#cfe0ff', 'opacity=".75"') + T(345, 36, 'ảnh thấy được', 'sm b', 'start') + T(20, 285, 'Không – thời gian cong làm ánh sáng đi vòng; thẳng hàng hoàn toàn ⇒ vành Einstein', 'sm mu', 'start'), 'Thấu kính hấp dẫn');

  F.hubbleLaw = () => { const X = d => 80 + d / 500 * 520, Y = v => 320 - v / 40000 * 270; let s = axes(80, 320, 610, 40, 'khoảng cách (Mpc)', 'vận tốc lùi (km/s)');
    s += P([[X(0), Y(0)], [X(500), Y(35000)]], 'var(--acc)', 3); seedR = 5; for (let i = 0; i < 22; i++) { const d = 20 + rnd() * 470; s += C(X(d), Y(70 * d + (rnd() - .5) * 5000), 4, '#ffe7b0'); }
    s += [100, 200, 300, 400, 500].map(d => T(X(d), 338, d, 'sm mu')).join('') + T(X(500), Y(35000) - 12, '35.000 km/s', 'sm', 'end') + T(X(250), Y(30000), 'độ dốc = H₀ ≈ 70 km/s/Mpc', 'sm r');
    return V(640, 370, s, 'Định luật Hubble'); };

  F.gamma = () => { const X = b => 80 + b * 520, Y = g => 320 - (g - 1) / 9 * 270; let s = axes(80, 320, 610, 40, 'v / c', 'γ'); const pts = [];
    for (let b = 0; b <= .995; b += .005) { const g = 1 / Math.sqrt(1 - b * b); if (g <= 10) pts.push([X(b), Y(g)]); } s += P(pts, 'var(--acc)', 3);
    s += [0, .5, .87, .99].map(b => T(X(b), 338, String(b).replace('.', ','), 'sm mu')).join('') + [1, 2, 5, 10].map(g => T(72, Y(g) + 5, g, 'sm mu', 'end')).join('');
    s += C(X(.87), Y(2), 5, '#fff') + T(X(.87) - 10, Y(2) - 10, '0,87c: thời gian chậm 2 lần', 'sm', 'end') + C(X(.995), Y(10), 5, '#fff') + T(X(.995) - 10, Y(10) + 4, '0,995c: chậm 10 lần', 'sm', 'end');
    return V(640, 370, s, 'Hệ số Lorentz'); };

  F.curvature = () => { let s = ''; for (let i = 0; i < 9; i++) { const y = 80 + i * 30, pts = []; for (let x = 40; x <= 600; x += 10) { const d = Math.hypot(x - 320, (y - 200) * 2.2); pts.push([x, y + 70 * Math.exp(-d * d / 9000) * (y < 200 ? .4 : 1)]); } s += P(pts, 'var(--line)', 1.5); }
    for (let j = 0; j < 12; j++) { const x = 40 + j * 51, pts = []; for (let y = 80; y <= 320; y += 10) { const d = Math.hypot(x - 320, (y - 200) * 2.2); pts.push([x, y + 70 * Math.exp(-d * d / 9000)]); } s += P(pts, 'var(--line)', 1.5); }
    s += sun(320, 230, 30) + `<path d="M40,150 Q300,140 600,215" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-dasharray="7 5"/>` + C(500, 168, 8, '#3f86d1');
    s += T(320, 40, 'Khối lượng làm cong không – thời gian', 'h') + T(600, 240, 'đường đi của ánh sáng bị uốn', 'sm r', 'end');
    return V(640, 360, s, 'Không – thời gian cong'); };

  F.chirp = () => { const pts = []; for (let i = 0; i <= 560; i++) { const t = i / 560, f = 3 + 40 * t ** 4, a = t < .9 ? 20 + 80 * t ** 3 : 100 * Math.exp(-(t - .9) * 40); pts.push([40 + i, 170 + a * Math.sin(2 * Math.PI * f * t * 3)]); }
    return V(640, 330, axes(40, 300, 610, 40, 'thời gian (≈ 0,2 giây)', 'biến dạng h') + P(pts, 'var(--acc)', 2) + T(140, 70, 'xoắn vào nhau', 'sm b') + T(520, 50, 'hợp nhất', 'sm b') + T(600, 100, 'dao động tắt dần', 'sm b', 'end') + T(320, 22, 'Dạng sóng "chirp" của GW150914 (minh họa)', 'h'), 'Sóng hấp dẫn').replace('viewBox="0 0 640 330"', 'viewBox="0 0 640 350"'); };

  F.bhRadii = () => { let s = `<circle cx="230" cy="190" r="150" fill="none" stroke="#ffb35c" stroke-width="2" stroke-dasharray="6 5"/><circle cx="230" cy="190" r="75" fill="none" stroke="#ffe7b0" stroke-width="2"/>` + C(230, 190, 50, '#000', 'stroke="#ff6b5a" stroke-width="2"');
    s += T(230, 195, 'rₛ', 'h'); const leg = [['Chân trời sự kiện: rₛ = 2GM/c²', '#ff6b5a'], ['Quả cầu photon: 1,5 rₛ', '#ffe7b0'], ['ISCO (mép đĩa bồi tụ): 3 rₛ', '#ffb35c']];
    s += leg.map(([t, c], i) => `<rect x="420" y="${120 + i * 44}" width="16" height="16" rx="3" fill="${c}"/>` + T(444, 133 + i * 44, t, 'sm', 'start')).join('') + T(320, 30, 'Các bán kính đặc trưng quanh hố đen không quay', 'h') + T(320, 370, '1 M☉ ⇒ rₛ ≈ 2,95 km', 'sm r');
    return V(640, 385, s, 'Bán kính hố đen'); };

  F.scaleFactor = () => { const X = t => 70 + t / 30 * 540, Y = a => 330 - a / 3.2 * 280; let s = axes(70, 330, 610, 40, 'thời gian (tỷ năm)', 'hệ số tỉ lệ a');
    const pts = []; for (let t = .05; t <= 30; t += .1) { const a = Math.pow(0.315 / 0.685, 1 / 3) * Math.pow(Math.sinh(1.5 * Math.sqrt(0.685) * t / 14.4), 2 / 3); pts.push([X(t), Y(a)]); } s += P(pts, 'var(--acc)', 3);
    s += L(X(13.8), 330, X(13.8), Y(1), 'tick', 'stroke-dasharray="4 4"') + C(X(13.8), Y(1), 5, '#fff') + T(X(13.8) + 8, Y(1) - 10, 'hôm nay (a = 1)', 'sm', 'start');
    s += T(X(4), Y(.55) + 20, 'giảm tốc (vật chất)', 'sm b') + T(X(25), Y(2.1) - 14, 'tăng tốc (năng lượng tối)', 'sm r') + [0, 10, 20, 30].map(t => T(X(t), 348, t, 'sm mu')).join('');
    return V(640, 380, s, 'Hệ số tỉ lệ'); };

  F.inflation = () => { const X = l => 70 + (l + 40) / 60 * 540; let s = axes(70, 330, 610, 40, 'thời gian (log giây)', 'kích thước (log)');
    s += P([[X(-40), 300], [X(-36), 290], [X(-32), 120], [X(0), 95], [X(17.6), 60]], 'var(--acc)', 3) + `<rect x="${X(-36)}" y="40" width="${X(-32) - X(-36)}" height="290" fill="var(--acc)" opacity=".12"/>`;
    s += T(X(-34), 60, 'lạm phát', 'sm r') + T(X(-34), 80, '≥ 10²⁶ lần', 'sm r') + T(X(-15), 130, 'giãn nở chậm (Big Bang nóng)', 'sm b') + T(X(17.6), 50, 'hôm nay', 'sm', 'end') + [-40, -30, -20, -10, 0, 10].map(l => T(X(l), 348, '10^' + l, 'sm mu')).join('');
    return V(640, 380, s, 'Lạm phát'); };

  F.cmbSpectrum = () => { const X = l => 80 + Math.log10(l / 2) / Math.log10(1250) * 520, D = l => { const pk = [[220, 5700, 90], [540, 2600, 110], [810, 2500, 120], [1130, 1200, 140], [1450, 800, 160]]; let v = 1000 * Math.exp(-l / 700); pk.forEach(([c, h, w]) => v += h * Math.exp(-(((l - c) / w) ** 2))); return v; };
    const Y = v => 320 - v / 6500 * 270; let s = axes(80, 320, 610, 40, 'thang góc ℓ (log) ← lớn · nhỏ →', 'độ mạnh thăng giáng'); const pts = []; for (let l = 2; l <= 2500; l *= 1.03) pts.push([X(l), Y(D(l))]); s += P(pts, 'var(--acc)', 3);
    s += [[220, '1'], [540, '2'], [810, '3']].map(([l, n]) => T(X(l), Y(D(l)) - 10, n, 'h')).join('') + T(110, 70, '1: vị trí ⇒ vũ trụ phẳng', 'sm', 'start') + T(110, 92, '2: độ cao ⇒ lượng vật chất thường', 'sm b', 'start') + T(110, 114, '3: độ cao ⇒ lượng vật chất tối', 'sm b', 'start') + [10, 100, 1000].map(l => T(X(l), 338, l, 'sm mu')).join('');
    return V(640, 380, s, 'Phổ công suất CMB'); };

  F.bao = () => { seedR = 21; let s = ''; for (let i = 0; i < 150; i++) s += C(rnd() * 640, 40 + rnd() * 300, 2, '#ffe7b0', 'opacity=".5"');
    [[200, 190], [430, 170]].forEach(([x, y]) => { s += C(x, y, 9, '#ff6b5a') + `<circle cx="${x}" cy="${y}" r="110" fill="none" stroke="var(--sky)" stroke-width="2.5" stroke-dasharray="6 5"/>`; for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28; s += C(x + 110 * Math.cos(a), y + 110 * Math.sin(a), 4, '#cfe0ff'); } });
    s += L(200, 190, 310, 190, 'hl') + T(255, 182, '≈ 150 Mpc', 'sm r') + T(20, 30, 'Thiên hà hơi "ưa" cách nhau đúng ≈ 150 Mpc', 'h', 'start');
    return V(640, 350, s, 'BAO'); };

  F.hubbleTension = () => { const X = h => 80 + (h - 64) / 12 * 500; const R = [['Planck (CMB + ΛCDM)', 67.4, .5, '#8fb3ff'], ['DESI + BBN (BAO)', 68.5, .8, '#8fb3ff'], ['Sao khổng lồ đỏ (CCHP)', 70.4, 1.9, '#ffd27a'], ['SH0ES (Cepheid + SN Ia)', 73.0, 1.0, '#ff6b5a']];
    let s = L(80, 300, 580, 300, 'ln2') + [64, 67, 70, 73, 76].map(h => L(X(h), 296, X(h), 304, 'tick') + T(X(h), 322, h, 'sm mu')).join('') + T(330, 345, 'H₀ (km/s/Mpc)', 'sm mu');
    s += R.map(([n, v, e, c], i) => { const y = 70 + i * 55; return L(X(v - e), y, X(v + e), y, 'ln', `stroke="${c}" stroke-width="4"`) + C(X(v), y, 7, c) + T(X(v), y - 14, n + ': ' + String(v).replace('.', ','), 'sm'); }).join('');
    s += `<rect x="${X(67.4)}" y="40" width="${X(73) - X(67.4)}" height="250" fill="var(--acc)" opacity=".06"/>` + T(620, 30, 'giá trị minh họa từ các công bố 2018–2025', 'sm mu', 'end');
    return V(640, 355, s, 'Căng thẳng Hubble'); };

  F.fates = () => { const X = t => 70 + t / 40 * 540, Y = a => 330 - a * 70; let s = axes(70, 330, 610, 40, 'thời gian (tỷ năm)', 'kích thước vũ trụ');
    const c = (f, col, lab, ly) => { const pts = []; for (let t = .1; t <= 40; t += .25) { const a = f(t); if (a >= 0 && a <= 4.2) pts.push([X(t), Y(a)]); } return P(pts, col, 3) + T(pts[pts.length - 1][0] - 4, ly, lab, 'sm', 'end'); };
    const now = t => Math.pow(t / 13.8, 2 / 3);
    s += c(t => t < 13.8 ? now(t) : Math.exp((t - 13.8) / 17), '#8fb3ff', 'Đại Đóng Băng', 60) + c(t => t < 13.8 ? now(t) : 1 + (t - 13.8) / 8 + ((t - 13.8) / 13) ** 4, '#ff6b5a', 'Đại Xé Rách', 100);
    s += c(t => t < 13.8 ? now(t) : 1 + .9 * Math.sin((t - 13.8) / 26 * Math.PI) * 1.3 - (t > 33 ? (t - 33) * .2 : 0), '#ffd27a', 'Đại Sụp Đổ', 290) + C(X(13.8), Y(1), 5, '#fff') + T(X(13.8), Y(1) + 22, 'nay', 'sm');
    return V(640, 380, s, 'Số phận vũ trụ'); };

  F.airShower = () => { let s = C(320, 40, 8, '#ff6b5a') + T(340, 44, 'proton tia vũ trụ', 'sm r', 'start') + L(320, 48, 320, 100, 'hl');
    seedR = 4; const br = (x, y, a, d) => { if (d > 5) return ''; let o = ''; for (const k of [-1, 1]) { const na = a + k * (0.18 + rnd() * .15), x2 = x + Math.sin(na) * 48, y2 = y + Math.cos(na) * 48; o += L(x, y, x2, y2, 'ln', `stroke="${d > 3 ? '#8fb3ff' : '#ffd27a'}" stroke-width="${2.5 - d * .35}"`) + br(x2, y2, na, d + 1); } return o; };
    s += br(320, 100, 0, 0) + `<rect x="0" y="352" width="640" height="18" fill="#2a3563"/>` + T(320, 365, 'mặt đất: hàng tỷ hạt phủ nhiều km²', 'sm');
    s += T(20, 80, 'độ cao ≈ 15–20 km', 'sm mu', 'start') + T(620, 200, 'vàng: tương tác hạt nhân', 'sm', 'end') + T(620, 222, 'xanh: electron, photon, muon', 'sm b', 'end');
    return V(640, 380, s, 'Mưa rào khí quyển'); };

  F.grb = () => V(640, 300, C(120, 150, 26, '#ff9a6a') + C(170, 150, 26, '#cfe0ff') + T(145, 200, 'hai sao neutron xoắn vào nhau', 'sm') + A(210, 150, 270, 150) +
    C(320, 150, 22, '#fff0b0') + `<path d="M320,150 L600,120 L600,180Z" fill="#8fb3ff" opacity=".35"/><path d="M320,150 L40,120 L40,180Z" fill="#8fb3ff" opacity=".15"/>` +
    T(600, 105, 'tia gamma (GRB ngắn)', 'sm b', 'end') + `<circle cx="320" cy="150" r="60" fill="none" stroke="#ff6b5a" stroke-width="3" opacity=".7"/>` + T(320, 240, 'kilonova: vàng, bạch kim… mới tạo', 'sm r') +
    T(20, 30, 'GW170817: sóng hấp dẫn + tia gamma + kilonova', 'h', 'start') + T(20, 285, 'tia gamma tới sau sóng hấp dẫn 1,7 giây, sau 130 triệu năm hành trình', 'sm mu', 'start'), 'GRB');

  F.messengers = () => { const M = [['Ánh sáng', 'mọi bước sóng', '#ffd27a'], ['Sóng hấp dẫn', 'khối lượng, quay', '#ff6b5a'], ['Neutrino', 'thoát từ lõi đặc', '#8fb3ff'], ['Tia vũ trụ', 'bị từ trường bẻ cong', '#c46fb5']];
    let s = C(90, 170, 34, '#fff0b0') + T(90, 228, 'nguồn') + earth(560, 170, 26) + T(560, 222, 'Trái Đất');
    s += M.map(([n, d, c], i) => { const y = 80 + i * 60; return `<path d="M125,170 Q330,${y - 20 + (i === 3 ? 60 : 0)} 534,170" fill="none" stroke="${c}" stroke-width="3" ${i === 3 ? 'stroke-dasharray="6 5"' : ''}/>` + T(330, 85 + .5 * (y - 20 + (i === 3 ? 60 : 0)) + (i === 3 ? 24 : -8), n + ' – ' + d, 'sm'); }).join('');
    return V(640, 330, s, 'Bốn sứ giả'); };

  F.snowline = () => { let s = `<defs><linearGradient id="gDisk" x1="0" x2="1"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".35" stop-color="#b0703a"/><stop offset=".4" stop-color="#8fb3ff"/><stop offset="1" stop-color="#2a3563"/></linearGradient></defs>`;
    s += `<rect x="60" y="150" width="560" height="40" rx="20" fill="url(#gDisk)"/>` + sun(60, 170, 30) + L(260, 120, 260, 230, 'hl', 'stroke-dasharray="6 5"') + T(260, 112, 'đường tuyết ≈ 3 AU', 'sm r');
    s += T(160, 260, 'đá + kim loại', 'sm') + T(160, 282, '→ hành tinh đất đá', 'sm b') + T(440, 260, 'thêm băng nước', 'sm') + T(440, 282, '→ lõi lớn → khổng lồ khí', 'sm b');
    s += C(150, 170, 4, '#c8603a') + C(190, 170, 5, '#3f86d1') + C(350, 170, 14, '#d6b48a') + C(470, 170, 11, '#e3cf98') + T(20, 40, 'Đĩa tiền hành tinh: nóng ở trong, lạnh ở ngoài', 'h', 'start');
    return V(640, 310, s, 'Đường tuyết'); };

  F.transmission = () => { let s = C(150, 160, 110, 'url(#gS2)') + C(220, 140, 22, '#1a1d33') + `<circle cx="220" cy="140" r="30" fill="none" stroke="#8fb3ff" stroke-width="6" opacity=".55"/>` + A(260, 140, 330, 140) + T(240, 290, 'ánh sáng sao xuyên qua vành khí quyển', 'sm');
    const X = l => 380 + (l - 1) / 4 * 230; const pts = []; for (let l = 1; l <= 5; l += .02) pts.push([X(l), 200 - 70 * Math.exp(-(((l - 4.3) / .12) ** 2)) - 30 * Math.exp(-(((l - 2.7) / .15) ** 2)) - 18 * Math.exp(-(((l - 1.4) / .08) ** 2)) - Math.sin(l * 9) * 3]);
    s += axes(380, 230, 615, 60, 'bước sóng (µm)', 'độ sâu ↑') + P(pts, 'var(--acc)', 2.5) + T(X(4.3), 115, 'CO₂', 'sm r') + T(X(2.7), 155, 'H₂O', 'sm b') + T(X(1.4), 172, 'Na', 'sm b');
    s += T(20, 30, 'Quang phổ truyền qua (minh họa)', 'h', 'start');
    return V(640, 300, s, 'Quang phổ truyền qua'); };

  F.rvWobble = () => { let s = `<circle cx="180" cy="160" r="110" fill="none" class="ln2"/><circle cx="180" cy="160" r="14" fill="none" stroke="var(--acc)" stroke-width="2"/>` + C(180, 160, 3, '#fff') + C(194, 160, 20, 'url(#gS2)') + C(70, 160, 9, '#d6b48a');
    s += T(180, 300, 'sao và hành tinh quay quanh khối tâm (chấm trắng)', 'sm') + T(70, 140, 'hành tinh', 'sm');
    const X = t => 360 + t * 250, pts = []; for (let t = 0; t <= 1; t += .01) pts.push([X(t), 160 - 60 * Math.sin(t * 2 * Math.PI * 1.5)]);
    s += axes(360, 240, 615, 70, 'thời gian', 'vận tốc xuyên tâm') + L(360, 160, 610, 160, 'tick', 'stroke-dasharray="3 5"') + P(pts, 'var(--acc)', 3) + T(X(.17), 88, '+K (lùi xa, đỏ)', 'sm r') + T(X(.5), 236, '−K (tiến lại, xanh)', 'sm b');
    return V(640, 315, s, 'Vận tốc xuyên tâm'); };

  F.drake = () => { const R = [['R*', 'tốc độ sinh sao', 'đã đo: 1,5–3/năm', 1], ['fp', 'sao có hành tinh', '≈ 1', 1], ['ne', 'hành tinh sống được / hệ', '≈ 0,1–0,4', 2], ['fl', 'nơi sự sống xuất hiện', '?', 3], ['fi', 'phát triển trí tuệ', '?', 3], ['fc', 'phát tín hiệu được', '?', 3], ['L', 'tuổi thọ nền văn minh', '?', 3]];
    const col = ['', '#4fbf7a', '#4fbf7a', '#ffd27a', '#ff6b5a'];
    let s = T(320, 34, 'N = R* · fp · ne · fl · fi · fc · L', 'big');
    s += R.map(([k, n, v, c], i) => { const y = 74 + i * 38; return `<rect x="40" y="${y}" width="560" height="30" rx="6" fill="${col[c]}" opacity=".18"/>` + T(56, y + 21, k, 'h', 'start') + T(130, y + 21, n, 'sm', 'start') + T(590, y + 21, v, 'sm', 'end'); }).join('');
    s += T(320, 352, 'xanh: đo khá tốt · vàng: ước lượng · đỏ: chưa biết', 'sm mu');
    return V(640, 362, s, 'Phương trình Drake'); };

  F.snr = () => { seedR = 8; const panel = (x0, n, lab) => { let o = `<rect x="${x0}" y="50" width="180" height="180" rx="8" fill="#05060f"/>`; for (let i = 0; i < 260; i++) o += C(x0 + 5 + rnd() * 170, 55 + rnd() * 170, 1.3, '#fff', `opacity="${(rnd() * .8 / Math.sqrt(n)).toFixed(2)}"`); o += `<ellipse cx="${x0 + 90}" cy="140" rx="40" ry="26" fill="#ff8aa0" opacity="${Math.min(.85, .18 * Math.sqrt(n))}"/>` + T(x0 + 90, 255, lab, 'sm'); return o; };
    return V(640, 290, panel(20, 1, '1 khung') + panel(230, 9, '9 khung: SNR × 3') + panel(440, 64, '64 khung: SNR × 8') + T(320, 30, 'Xếp chồng: tín hiệu cộng dồn, nhiễu giảm tương đối', 'h') + T(320, 282, 'SNR ∝ √N', 'sm r'), 'Xếp chồng ảnh'); };

  F.starSpectra = () => { const S = [['A (Vega)', [410, 434, 486, 656], 5], ['G (Mặt Trời)', [393, 397, 430, 486, 518, 589, 656], 2.5], ['M (Betelgeuse)', [420, 476, 496, 517, 545, 589, 615, 670], 3.5]]; const x = l => 60 + (l - 380) / 320 * 540;
    let s = S.map(([n, L0, w], i) => { const y = 50 + i * 90; return T(60, y - 8, n, 'sm b', 'start') + `<rect x="60" y="${y}" width="540" height="44" rx="4" fill="url(#gRB)"/>` + L0.map(l => `<rect x="${x(l) - w / 2}" y="${y}" width="${w}" height="44" fill="#05060f" opacity=".8"/>`).join(''); }).join('');
    s += T(320, 330, 'Sao nóng: vạch hydro mạnh · sao nguội: nhiều vạch kim loại và dải phân tử', 'sm mu');
    return V(640, 340, s, 'Quang phổ các lớp sao'); };

  F.roadmap = () => { const S = [['Yêu thích', 'ngắm sao, đọc sách, ứng dụng Stellarium'], ['Nền tảng', 'vật lý, giải tích, đại số tuyến tính'], ['Công cụ', 'Python, Astropy, dữ liệu mở'], ['Thực hành', 'khoa học công dân, trắc quang, CLB'], ['Chuyên sâu', 'đại học → thạc sĩ → tiến sĩ']];
    let s = L(70, 60, 70, 330, 'hl', 'stroke-width="4"'); s += S.map(([a, b], i) => { const y = 66 + i * 64; return C(70, y, 12, i === 4 ? 'var(--acc)' : 'var(--sky)') + T(100, y - 2, a, 'h', 'start') + T(100, y + 20, b, 'sm mu', 'start'); }).join('');
    return V(640, 350, s, 'Lộ trình học'); };
})();
