/* Hình vẽ minh họa – cấp Cơ bản. Mỗi FIG.ten() trả về một chuỗi SVG. */
(() => {
  const F = window.FIG = {};
  const H = window.FH = {};
  const SEA = '#3f7fa3', SEA2 = '#a9cfe0', LAND = '#9bb36b', LAND2 = '#d9c58f', ACC = '#c2502e', SUN = '#e9a93a', INK = '#2b2a26', MU = '#7a7365', ICE = '#eef5f8', BOX = '#fffaf0';
  Object.assign(H, { SEA, SEA2, LAND, LAND2, ACC, SUN, INK, MU, ICE, BOX });
  const f1 = v => (+v).toFixed(1);
  let uid = 0;
  const V = (w, h, body, label) => { uid++; return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || ''}" class="dg"><defs><marker id="ar${uid}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="context-stroke"/></marker></defs>${body.replace(/url\(#AR\)/g, `url(#ar${uid})`).replace(/#UID/g, uid)}</svg>`; };
  const T = (x, y, s, cls = 'sm', a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${cls}">${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text>`;
  const C = (x, y, r, fill, ex = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" ${ex}/>`;
  const L = (x1, y1, x2, y2, st = MU, w = 1.5, ex = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${st}" stroke-width="${w}" ${ex}/>`;
  const A = (x1, y1, x2, y2, st = ACC, w = 2.5) => L(x1, y1, x2, y2, st, w, 'marker-end="url(#AR)"');
  const R = (x, y, w, h, fill, ex = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" ${ex}/>`;
  const P = (d, fill = 'none', st = 'none', w = 2, ex = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" ${ex}/>`;
  const PL = (pts, st = ACC, w = 2.5, ex = '') => `<polyline points="${pts.map(p => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" ${ex}/>`;
  const PG = (pts, fill, ex = '') => `<polygon points="${pts.map(p => p.map(f1).join(',')).join(' ')}" fill="${fill}" ${ex}/>`;
  const rad = d => d * Math.PI / 180;
  Object.assign(H, { V, T, C, L, A, R, P, PL, PG, rad, f1 });
  /* nửa tối của một hành tinh tại (ex,ey) bán kính r, Mặt Trời tại (sx,sy) */
  H.night = (ex, ey, r, sx, sy) => { let ux = sx - ex, uy = sy - ey; const n = Math.hypot(ux, uy); ux /= n; uy /= n; const px = -uy, py = ux;
    return `<path d="M${f1(ex + r * px)},${f1(ey + r * py)} A${r},${r} 0 0 1 ${f1(ex - r * ux)},${f1(ey - r * uy)} A${r},${r} 0 0 1 ${f1(ex - r * px)},${f1(ey - r * py)} Z" fill="#1d2b3a" opacity=".55"/>`; };
  const sun = (x, y, r) => C(x, y, r, SUN) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return L(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), x + Math.cos(a) * (r + 14), y + Math.sin(a) * (r + 14), SUN, 2.5); }).join('');
  H.sun = sun;
  const cloud = (x, y, s = 1, fill = '#fff') => `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${C(-22, 4, 16, fill)}${C(0, -6, 22, fill)}${C(24, 4, 16, fill)}${R(-36, 4, 74, 16, fill, 'rx="8"')}</g>`;
  H.cloud = cloud;

  F.shape = () => V(800, 330, `
    <ellipse cx="230" cy="165" rx="150" ry="128" fill="${SEA}"/><ellipse cx="230" cy="165" rx="150" ry="128" fill="none" stroke="${INK}" stroke-width="1"/>
    <circle cx="230" cy="165" r="150" fill="none" stroke="${ACC}" stroke-dasharray="6 5" stroke-width="1.6"/>
    ${A(230, 165, 378, 165, '#fff', 2.5)}${A(230, 165, 230, 39, '#fff', 2.5)}
    ${T(300, 157, 'R xích đạo', 'sm w')}${T(238, 110, 'R cực', 'sm w', 'start')}
    ${T(230, 318, 'Elipxoit (độ dẹt vẽ phóng đại); đường đứt: hình cầu', 'sm mu')}
    ${T(420, 60, 'Bán kính xích đạo: 6.378 km', 'sm', 'start')}${T(420, 86, 'Bán kính cực: 6.357 km', 'sm', 'start')}${T(420, 112, 'Chênh lệch ≈ 21 km', 'sm r', 'start')}
    ${P('M560,300 A110,110 0 0 1 740,300', 'none', MU, 2)}
    ${L(650, 205, 650, 300, MU, 1, 'stroke-dasharray="4 4"')}${L(650, 205, 612, 197, MU, 1, 'stroke-dasharray="4 4"')}
    ${C(650, 195, 5, ACC)}${C(611, 199, 5, ACC)}
    ${L(650, 150, 650, 193, SUN, 2.5)}${L(611, 150, 611, 197, SUN, 2.5)}${L(611, 197, 600, 150, INK, 1.2, 'stroke-dasharray="3 3"')}
    ${T(662, 190, 'Syene', 'sm', 'start')}${T(600, 222, 'Alexandria', 'sm', 'end')}${T(625, 144, '7,2°', 'sm r')}
    ${T(650, 320, 'Eratosthenes: chu vi = 50 × khoảng cách', 'sm mu')}`, 'Hình dạng Trái Đất và phép đo của Eratosthenes');

  F.grid = () => { const cx = 230, cy = 190, r = 160; let g = '';
    for (const la of [-60, -30, 30, 60]) { const y = cy - r * Math.sin(rad(la)), w = r * Math.cos(rad(la)); g += L(cx - w, y, cx + w, y, '#fff', 1, 'opacity=".7"'); }
    for (const lo of [30, 60]) { const rx = r * Math.sin(rad(lo)); g += `<ellipse cx="${cx}" cy="${cy}" rx="${f1(rx)}" ry="${r}" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/>`; }
    const px = cx + r * Math.cos(rad(30)) * Math.sin(rad(45)), py = cy - r * Math.sin(rad(30));
    return V(800, 380, `${C(cx, cy, r, SEA)}${g}${L(cx - r, cy, cx + r, cy, SUN, 3)}${L(cx, cy - r, cx, cy + r, ACC, 3)}
    ${P(`M${cx},${cy} A${f1(r * Math.sin(rad(45)))},${r} 0 0 0 ${f1(cx + r * Math.sin(rad(45)))},${cy}`, 'none', '#fff', 0)}
    ${C(px, py, 7, '#fff', `stroke="${ACC}" stroke-width="3"`)}
    ${T(cx, cy + r + 24, 'Kinh tuyến gốc (đỏ) và xích đạo (vàng)', 'sm mu')}
    ${T(430, 70, 'Điểm trắng: 30°B, 45°Đ', 'h', 'start')}
    ${T(430, 110, 'Vĩ tuyến: vòng song song xích đạo', 'sm', 'start')}${T(430, 136, '→ vĩ độ 0° – 90° B hoặc N', 'sm mu', 'start')}
    ${T(430, 176, 'Kinh tuyến: nửa vòng nối hai cực', 'sm', 'start')}${T(430, 202, '→ kinh độ 0° – 180° Đ hoặc T', 'sm mu', 'start')}
    ${T(430, 242, '1° vĩ độ ≈ 111 km ở mọi nơi', 'sm', 'start')}${T(430, 268, '1° kinh độ ≈ 111 km × cos(vĩ độ)', 'sm', 'start')}
    ${T(430, 308, 'Huế ≈ 16,5°B, 107,6°Đ', 'sm r', 'start')}`, 'Mạng lưới kinh tuyến, vĩ tuyến'); };

  F.zones = () => { let g = ''; const x0 = 40, w = 30;
    for (let k = -11; k <= 12; k++) { const i = k + 11, x = x0 + i * w, hl = k === 7 ? ACC : k === 0 ? SEA : (i % 2 ? '#e9e1cc' : '#f4eedd');
      g += R(x, 120, w - 2, 120, hl); g += T(x + w / 2 - 1, 262, (k > 0 ? '+' : k < 0 ? '−' : '') + Math.abs(k), k === 7 || k === 0 ? 'sm r' : 'sm mu'); }
    const city = [[-10, 'Honolulu'], [-5, 'New York'], [0, 'London'], [3, 'Moskva'], [7, 'Hà Nội'], [9, 'Tokyo'], [10, 'Sydney']];
    city.forEach(([k, n], j) => { const x = x0 + (k + 11) * w + 14; g += L(x, 120, x, j % 2 ? 78 : 98, MU, 1) + T(x, j % 2 ? 72 : 92, n, 'sm'); });
    const dl = x0 + 23.5 * w; g += L(dl, 110, dl, 250, ACC, 2, 'stroke-dasharray="5 4"');
    return V(800, 330, `${g}${T(400, 30, 'Các múi giờ chuẩn (UTC±) – mỗi múi 15° kinh độ = 1 giờ', 'h')}
    ${T(400, 300, 'Giờ Việt Nam = giờ UTC + 7. Đường đứt đỏ: đường đổi ngày (gần 180°)', 'sm mu')}`, 'Múi giờ'); };

  F.seasons = () => { const sx = 400, sy = 195; let g = `<ellipse cx="${sx}" cy="${sy}" rx="290" ry="118" fill="none" stroke="${MU}" stroke-dasharray="6 6"/>` + sun(sx, sy, 34);
    const pos = [[110, 195, '21/6 · Hạ chí', 'Bắc bán cầu: hè'], [400, 77, '20/3 · Xuân phân', 'ngày = đêm'], [690, 195, '22/12 · Đông chí', 'Bắc bán cầu: đông'], [400, 313, '23/9 · Thu phân', 'ngày = đêm']];
    const dx = 40 * Math.sin(rad(23.4)), dy = 40 * Math.cos(rad(23.4));
    pos.forEach(([x, y, a, b]) => { g += C(x, y, 24, SEA) + H.night(x, y, 24, sx, sy) + L(x - dx, y + dy, x + dx, y - dy, ACC, 2.5) + L(x - 24 * Math.cos(rad(23.4)), y - 24 * Math.sin(rad(23.4)), x + 24 * Math.cos(rad(23.4)), y + 24 * Math.sin(rad(23.4)), '#fff', 1.2);
      const ty = y < sy ? y - 50 : y > sy ? y + 56 : y + 56; g += T(x, ty, a, 'sm') + T(x, ty + 18, b, 'sm mu'); });
    return V(800, 425, g + T(400, 418, 'Trục (đỏ) luôn nghiêng 23,4° về cùng một hướng – không theo tỉ lệ', 'sm mu'), 'Các mùa'); };

  F.layers = () => { const cx = 210, cy = 200; const ly = [[175, '#8a6d3b'], [168, '#d9824a'], [96, '#f0b44c'], [34, '#ffe08a']];
    let g = ly.map(([r, c]) => C(cx, cy, r, c)).join('');
    const lab = [[171, 'Vỏ: 5–70 km (rắn)'], [130, 'Manti: tới ≈ 2.900 km (đá nóng, dẻo)'], [65, 'Nhân ngoài: sắt – niken lỏng'], [15, 'Nhân trong: rắn, ≈ 5.400 °C']];
    lab.forEach(([r, s], i) => { const y = 80 + i * 72; g += L(cx + r * .8, cy - r * .6 * (i < 2 ? 1 : .3), 430, y, INK, 1) + C(cx + r * .8, cy - r * .6 * (i < 2 ? 1 : .3), 3.5, INK) + T(438, y + 6, s, 'sm', 'start'); });
    return V(800, 400, g + T(cx, 392, 'Độ dày lớp vỏ vẽ phóng đại', 'sm mu'), 'Cấu tạo bên trong Trái Đất'); };

  F.scale = () => { let g = ''; for (let i = 0; i < 4; i++) g += R(60 + i * 80, 60, 80, 14, i % 2 ? '#fff' : INK, `stroke="${INK}"`);
    for (let i = 0; i <= 4; i++) g += T(60 + i * 80, 100, i + ' km', 'sm');
    g += T(60, 40, 'Tỉ lệ thước 1 : 100.000 (1 cm trên bản đồ = 1 km)', 'sm', 'start');
    g += R(60, 140, 300, 210, '#f2ead6', `stroke="${MU}"`);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) g += R(72 + i * 48, 152 + j * 48, 36, 36, '#e2cfa6', `stroke="${MU}" stroke-width=".6"`);
    g += L(60, 296, 360, 230, SEA, 8) + T(210, 372, '1 : 10.000 – tỉ lệ lớn: từng dãy nhà', 'sm');
    g += R(440, 140, 300, 210, SEA2, `stroke="${MU}"`) + P('M470,330 C480,250 520,190 600,170 C660,155 700,180 720,160 L740,140 L740,350 L470,350Z', LAND2, MU, 1) + C(610, 230, 6, ACC) + C(680, 300, 4, ACC) + C(540, 300, 4, ACC);
    g += T(590, 372, '1 : 10.000.000 – tỉ lệ nhỏ: cả một vùng', 'sm');
    return V(800, 390, g, 'Tỉ lệ bản đồ'); };

  F.projection = () => { const g0 = (x) => C(x, 150, 58, SEA, 'opacity=".9"') + L(x - 58, 150, x + 58, 150, '#fff', 1);
    let g = g0(130) + R(72, 70, 116, 160, 'none', `stroke="${ACC}" stroke-width="2.5"`) + `<ellipse cx="130" cy="70" rx="58" ry="10" fill="none" stroke="${ACC}" stroke-width="2"/>`;
    g += g0(400) + P('M330,175 L400,40 L470,175', 'none', ACC, 2.5) + `<ellipse cx="400" cy="175" rx="70" ry="12" fill="none" stroke="${ACC}" stroke-width="2"/>`;
    g += g0(670) + PG([[600, 92], [740, 92], [760, 72], [620, 72]], 'none', `stroke="${ACC}" stroke-width="2.5"`);
    g += T(130, 260, 'Hình trụ', 'h') + T(130, 282, 'Mercator: đúng góc', 'sm mu') + T(400, 260, 'Hình nón', 'h') + T(400, 282, 'vĩ độ trung bình', 'sm mu') + T(670, 260, 'Mặt phẳng', 'h') + T(670, 282, 'phương vị: vùng cực', 'sm mu');
    g += T(60, 326, 'Diện tích thật:', 'sm', 'start') + R(180, 314, 300, 18, LAND) + T(488, 328, 'Châu Phi 30,4 triệu km²', 'sm', 'start') + R(180, 340, 21.4, 18, ACC) + T(210, 354, 'Greenland 2,17 triệu km² (≈ 1/14)', 'sm', 'start');
    return V(800, 370, g, 'Ba nhóm phép chiếu bản đồ'); };

  F.contour = () => { let g = P('M30,320 L70,300 L120,140 L150,108 L185,140 L260,215 L330,270 L380,320 Z', LAND2, INK, 1.5);
    for (let i = 0; i < 5; i++) { const y = 300 - i * 42; g += L(20, y, 390, y, SEA, 1, 'stroke-dasharray="4 4"') + T(398, y + 5, (i + 1) * 100 + ' m', 'sm mu', 'start'); }
    for (let i = 0; i < 5; i++) { const rx = 150 - 28 * i, ry = 110 - 20 * i, cx = 620 - 12 * i; g += `<ellipse cx="${cx}" cy="200" rx="${rx}" ry="${ry}" fill="${['#e8dcb5', '#dcca93', '#cdb577', '#bb9d5e', '#a3834a'][i]}" stroke="${INK}" stroke-width="1.3"/>`; }
    g += C(565, 200, 4, ACC) + T(565, 190, '▲ đỉnh', 'sm', 'middle');
    g += T(472, 340, '← đường xít: sườn dốc', 'sm r', 'start') + T(620, 365, 'đường thưa: sườn thoải →', 'sm', 'start');
    g += T(205, 30, 'Mặt cắt', 'h') + T(620, 30, 'Nhìn từ trên xuống', 'h');
    return V(800, 380, g, 'Đường đồng mức'); };

  F.compass = () => { const cx = 190, cy = 190; let g = C(cx, cy, 130, BOX, `stroke="${MU}"`);
    const d = ['B', 'ĐB', 'Đ', 'ĐN', 'N', 'TN', 'T', 'TB'];
    d.forEach((s, i) => { const a = rad(i * 45 - 90), main = i % 2 === 0, r = main ? 110 : 75; g += PG([[cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(a + .2) * 18, cy + Math.sin(a + .2) * 18], [cx + Math.cos(a - .2) * 18, cy + Math.sin(a - .2) * 18]], i === 0 ? ACC : main ? INK : MU);
      g += T(cx + Math.cos(a) * (r + 18), cy + Math.sin(a) * (r + 18) + 6, s, main ? 'h' : 'sm'); });
    const x = 560, y = 330; g += L(x, y, x, 90, INK, 2.5, 'marker-end="url(#AR)"') + L(x, y, x + 60, 95, ACC, 2.5, 'marker-end="url(#AR)"');
    g += P(`M${x},170 A160,160 0 0 1 ${x + 26},172`, 'none', ACC, 2) + T(x - 8, 80, 'Bắc thật', 'sm', 'end') + T(x + 66, 86, 'Bắc từ', 'sm r', 'start') + T(x + 40, 190, 'độ từ thiên', 'sm r', 'start');
    g += T(x, 360, 'Ở Việt Nam độ từ thiên chỉ ≈ 0–1°', 'sm mu');
    return V(800, 380, g, 'Phương hướng và la bàn'); };

  F.relief = () => { let g = R(0, 300, 800, 80, SEA2) + P('M0,300 L150,300 L160,296 L260,296 C285,270 305,270 330,290 C350,262 375,262 395,292 L420,260 L470,110 L500,150 L530,70 L570,160 L600,120 L640,300 L650,300 L660,175 L760,170 L770,300 L800,300 L800,380 L0,380Z', LAND, INK, 1.5);
    g += T(205, 286, 'Đồng bằng < 200 m', 'sm') + T(360, 250, 'Đồi', 'sm') + T(530, 56, 'Núi', 'h') + T(710, 160, 'Cao nguyên', 'sm') + T(80, 330, 'Biển', 'sm b');
    g += L(20, 300, 20, 60, MU, 1) + [[0, 300], [500, 250], [1000, 200], [2000, 130], [3000, 70]].map(([h, y]) => L(16, y, 24, y, MU, 1) + T(30, y + 5, h + ' m', 'sm mu', 'start')).join('');
    return V(800, 380, g + T(400, 372, 'Sơ đồ, không theo tỉ lệ', 'sm mu'), 'Các dạng địa hình'); };

  F.volcano = () => { let g = R(0, 250, 800, 150, '#c9b48a') + `<ellipse cx="400" cy="345" rx="150" ry="34" fill="#e0612e"/>`;
    g += P('M160,250 L360,80 L382,74 L418,74 L440,80 L640,250Z', '#8d7a5a', INK, 1.5);
    for (let i = 1; i < 4; i++) g += P(`M${160 + i * 40},250 L${370 + i * 2},${80 + i * 8}`, 'none', '#6f5e44', 1);
    g += R(392, 80, 16, 265, '#e0612e') + P('M440,82 C470,120 490,170 520,210 C540,232 560,245 590,250', 'none', '#f07a2e', 7) + P('M370,82 C340,130 300,190 250,245', 'none', '#f07a2e', 6);
    g += cloud(400, 32, 1.3, '#9c958a') + cloud(460, 10, 1, '#b5aea3') + cloud(340, 14, .9, '#b5aea3');
    g += L(470, 345, 600, 360, INK, 1) + T(606, 364, 'Lò macma', 'sm', 'start') + L(408, 200, 600, 200, INK, 1) + T(606, 205, 'Ống phun', 'sm', 'start');
    g += L(418, 76, 600, 100, INK, 1) + T(606, 104, 'Miệng núi lửa', 'sm', 'start') + L(250, 245, 160, 290, INK, 1) + T(156, 294, 'Dòng dung nham', 'sm', 'end');
    g += T(250, 40, 'Tro bụi, khí', 'sm', 'end') + L(250, 180, 130, 140, INK, 1) + T(20, 112, 'Lớp tro và dung nham', 'sm', 'start') + T(20, 132, 'xen kẽ (núi lửa tầng)', 'sm', 'start');
    return V(800, 400, g, 'Mặt cắt núi lửa'); };

  F.quake = () => { let g = R(0, 110, 800, 290, '#d9c7a0') + R(0, 90, 800, 20, LAND);
    g += L(220, 90, 520, 400, INK, 3, 'stroke-dasharray="10 6"') + T(530, 395, 'Đứt gãy', 'sm', 'start');
    for (let r = 30; r <= 150; r += 30) g += C(400, 280, r, 'none', `stroke="${ACC}" stroke-width="1.6" opacity="${1 - r / 190}"`);
    g += `<path d="M400,266 L405,277 L417,278 L408,286 L411,298 L400,291 L389,298 L392,286 L383,278 L395,277Z" fill="${ACC}"/>`;
    g += L(400, 266, 400, 100, INK, 1.5, 'stroke-dasharray="3 4"') + C(400, 100, 6, ACC) + T(410, 82, 'Chấn tâm', 'sm r', 'start') + T(424, 300, 'Chấn tiêu', 'sm r', 'start');
    g += R(660, 60, 26, 30, INK) + T(673, 52, 'Trạm đo', 'sm') + PL([[600, 30], [620, 30], [626, 18], [632, 42], [638, 12], [644, 46], [650, 22], [656, 36], [662, 30], [700, 30]], INK, 1.5);
    g += T(80, 150, 'Sóng địa chấn lan ra mọi phía', 'sm', 'start');
    return V(800, 400, g, 'Động đất: chấn tiêu, chấn tâm'); };

  F.rockcycle = () => { const box = (x, y, t, c) => R(x - 95, y - 30, 190, 60, c, 'rx="14"') + T(x, y + 6, t, 'h');
    let g = box(400, 60, 'Đá macma', '#e6a56b') + box(140, 300, 'Đá trầm tích', '#e8d6a2') + box(660, 300, 'Đá biến chất', '#b9a7c9') + `<ellipse cx="400" cy="210" rx="80" ry="34" fill="#e0612e"/>` + T(400, 216, 'Macma', 'h w');
    g += A(330, 90, 175, 265, INK) + T(205, 165, 'phong hóa, bóc mòn,', 'sm', 'end') + T(215, 186, 'lắng đọng, nén chặt', 'sm', 'end');
    g += A(240, 300, 560, 300, INK) + T(400, 290, 'nhiệt độ + áp suất cao', 'sm');
    g += A(620, 268, 470, 228, INK) + T(640, 240, 'nóng chảy', 'sm', 'start');
    g += A(400, 176, 400, 94, INK) + T(410, 140, 'nguội đi, kết tinh', 'sm', 'start');
    g += A(615, 330, 205, 335, MU, 1.6) + T(400, 356, 'nâng lên, phong hóa (mọi loại đá)', 'sm mu');
    return V(800, 380, g, 'Chu trình đá'); };

  F.atmLayers = () => { const y = a => 380 - 3 * a, x = t => 470 + (t + 100) * 2;
    const band = [[0, 12, '#cfe6f2', 'Tầng đối lưu'], [12, 50, '#dfe9f5', 'Tầng bình lưu'], [50, 85, '#e7e4f2', 'Tầng giữa'], [85, 120, '#efe3ea', 'Tầng nhiệt']];
    let g = band.map(([a, b, c, n]) => R(60, y(b), 700, y(a) - y(b), c) + T(70, (y(a) + y(b)) / 2 + 6, n, 'h', 'start')).join('');
    g += R(240, y(35), 220, y(15) - y(35), '#b8d8c8', 'opacity=".8"') + T(350, y(25) + 5, 'Lớp ôzôn 15–35 km', 'sm');
    g += PL([[x(15), y(0)], [x(-56), y(12)], [x(-56), y(20)], [x(-2), y(50)], [x(-86), y(85)], [x(-40), y(110)], [x(10), y(120)]], ACC, 3);
    g += L(x(-100), y(0), x(40), y(0), MU, 1) + [-80, -40, 0, 40].map(t => T(x(t), 372 + 0, '', 'sm')).join('');
    g += [0, 20, 40, 60, 80, 100, 120].map(a => T(54, y(a) + 5, a + ' km', 'sm mu', 'end')).join('');
    g += T(x(-30), y(5) - 4, 'nhiệt độ', 'sm r') + T(x(15) + 8, y(0) - 6, '15 °C', 'sm r', 'start') + T(x(-56) - 6, y(12) + 4, '−56 °C', 'sm r', 'end') + T(x(-86) - 6, y(85) + 4, '−86 °C', 'sm r', 'end');
    g += L(260, y(8.8), 380, y(8.8), INK, 1.5) + T(390, y(8.8) + 5, 'Everest', 'sm', 'start') + L(60, y(100), 760, y(100), INK, 1.2, 'stroke-dasharray="6 4"') + T(200, y(100) - 6, 'Đường Kármán 100 km – ranh giới vũ trụ', 'sm', 'start');
    g += T(250, y(80) + 5, 'sao băng bốc cháy', 'sm mu') + T(250, y(112) + 5, 'cực quang', 'sm mu');
    return V(800, 390, g, 'Các tầng khí quyển'); };

  F.breeze = () => { const pane = (ox, day) => { let g = R(ox, 40, 370, 280, day ? '#eaf4fa' : '#2f3e52', 'rx="12"') + R(ox, 240, 190, 80, day ? LAND : '#55703f') + R(ox + 190, 250, 180, 70, day ? SEA : '#2c5873');
      g += day ? sun(ox + 320, 80, 18) : C(ox + 320, 80, 16, '#f3eed8');
      const a = (x1, y1, x2, y2) => A(ox + x1, y1, ox + x2, y2, day ? ACC : '#ffb08a');
      if (day) g += a(300, 225, 110, 225) + a(80, 220, 80, 120) + a(110, 110, 300, 110) + a(330, 120, 330, 220); else g += a(80, 225, 300, 225) + a(330, 220, 330, 120) + a(300, 110, 110, 110) + a(80, 120, 80, 220);
      g += T(ox + 95, 290, day ? 'Đất nóng: áp thấp' : 'Đất lạnh: áp cao', day ? 'sm' : 'sm w') + T(ox + 280, 290, day ? 'Biển mát: áp cao' : 'Biển ấm: áp thấp', 'sm w');
      g += T(ox + 185, 345, day ? 'Ban ngày: gió biển thổi vào' : 'Ban đêm: gió đất thổi ra', 'h'); return g; };
    return V(800, 360, pane(15, 1) + pane(415, 0), 'Gió đất – gió biển'); };

  F.orographic = () => { let g = R(0, 300, 800, 70, SEA2) + P('M180,300 L420,80 L470,90 L660,300Z', LAND, INK, 1.5) + R(0, 300, 180, 70, SEA);
    g += P('M40,280 C150,276 260,230 330,160 C370,120 410,90 450,70 C520,60 560,120 620,220 C650,260 700,280 780,284', 'none', ACC, 3, 'marker-end="url(#AR)"');
    g += cloud(330, 130, 1.2, '#cfd8de') + cloud(390, 90, 1, '#bfc9d0');
    for (let i = 0; i < 7; i++) g += L(300 + i * 14, 160 + i * 4, 292 + i * 14, 185 + i * 4, SEA, 2);
    g += T(80, 266, 'Gió ẩm từ biển', 'sm', 'start') + T(250, 230, 'Sườn đón gió: mưa nhiều', 'sm b', 'end') + T(560, 200, 'Sườn khuất gió:', 'sm r', 'start') + T(560, 222, 'khô, nóng (gió phơn)', 'sm r', 'start');
    g += T(60, 340, '≈ 25 °C', 'sm w') + T(720, 340, '≈ 32 °C', 'sm r');
    return V(800, 370, g, 'Mưa địa hình và gió phơn'); };

  F.storm = () => { let g = R(0, 300, 800, 70, SEA) + cloud(400, 40, 0, '#fff');
    const tower = x => P(`M${x - 50},300 L${x - 60},120 C${x - 40},70 ${x + 40},70 ${x + 60},120 L${x + 50},300Z`, '#dbe3e8', MU, 1);
    g += tower(310) + tower(490) + P('M160,300 L170,200 C185,180 230,180 245,200 L250,300Z', '#e6ecef', MU, 1) + P('M550,300 L555,200 C570,180 615,180 630,200 L640,300Z', '#e6ecef', MU, 1);
    g += P('M60,300 L70,240 C80,226 110,226 120,240 L125,300Z', '#eef2f4', MU, 1) + P('M680,300 L685,240 C695,226 725,226 735,240 L740,300Z', '#eef2f4', MU, 1);
    for (let x = 270; x <= 530; x += 14) if (x < 360 || x > 440) g += L(x, 200, x - 6, 296, SEA2, 2);
    g += A(110, 290, 240, 290, ACC) + A(690, 290, 560, 290, ACC) + A(340, 90, 140, 60, ACC) + A(460, 90, 660, 60, ACC) + A(380, 110, 380, 270, '#4a7a96', 2);
    g += T(400, 200, 'Mắt bão', 'h') + T(400, 222, 'trời quang, gió nhẹ', 'sm mu') + T(400, 345, 'Gió ẩm xoáy vào, bốc lên ở thành mắt bão, tỏa ra ở trên cao', 'sm w');
    g += T(310, 110, 'Thành mắt', 'sm') + T(200, 170, 'Dải mưa', 'sm');
    return V(800, 370, g, 'Mặt cắt một cơn bão'); };

  F.climateZones = () => { const cx = 220, cy = 200, r = 170, yl = la => cy - r * Math.sin(rad(la));
    const zs = [[90, 66.5, '#e9f1f5', 'Đới cực'], [66.5, 40, '#b9d6c4', 'Ôn đới'], [40, 23.5, '#e8d59b', 'Cận nhiệt'], [23.5, -23.5, '#e7a072', 'Nhiệt đới'], [-23.5, -40, '#e8d59b', 'Cận nhiệt'], [-40, -66.5, '#b9d6c4', 'Ôn đới'], [-66.5, -90, '#e9f1f5', 'Đới cực']];
    let g = `<clipPath id="cz#UID"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#cz#UID)">` + zs.map(([a, b, c]) => R(cx - r, yl(a), 2 * r, yl(b) - yl(a), c)).join('') + '</g>' + C(cx, cy, r, 'none', `stroke="${INK}" stroke-width="1.5"`);
    [[66.5, 'Vòng cực Bắc 66°33′'], [23.5, 'Chí tuyến Bắc 23°27′'], [0, 'Xích đạo'], [-23.5, 'Chí tuyến Nam'], [-66.5, 'Vòng cực Nam']].forEach(([la, n]) => { const y = yl(la), w = r * Math.cos(rad(la)); g += L(cx - w, y, cx + w, y, INK, 1, 'stroke-dasharray="4 3"') + L(cx + w, y, 440, y, MU, .8) + T(448, y + 5, n, 'sm mu', 'start'); });
    zs.slice(0, 4).forEach(([a, b, c, n]) => g += T(cx, (yl(a) + yl(b)) / 2 + 6, n, 'sm'));
    g += T(600, 24, 'Góc chiếu nắng giảm dần về phía cực', 'sm r', 'middle');
    return V(800, 380, g, 'Các đới khí hậu'); };

  F.waterCycle = () => { let g = R(0, 0, 800, 380, '#eaf4fa') + R(0, 290, 330, 90, SEA) + P('M330,290 L330,380 L800,380 L800,240 L700,120 L620,190 L560,150 L470,250 Z', LAND, INK, 1);
    g += R(330, 330, 470, 50, '#b99b6a', 'opacity=".6"') + T(560, 362, 'Nước ngầm', 'sm w');
    g += sun(70, 60, 26) + cloud(240, 90, 1.2, '#fff') + cloud(600, 70, 1.4, '#dfe6ea');
    for (let i = 0; i < 6; i++) g += L(570 + i * 18, 100, 562 + i * 18, 140, SEA, 2);
    g += A(150, 280, 190, 120) + A(270, 80, 520, 70) +P('M560,240 C500,280 430,300 340,300', 'none', SEA, 5) + A(500, 300, 520, 345, '#7a5b2f', 2);
    g += C(440, 238, 16, '#4f7a3a') + R(437, 250, 6, 20, '#6d4c2f') + A(440, 220, 430, 160, LAND);
    g += T(120, 200, 'Bốc hơi', 'sm', 'end') + T(390, 60, 'Ngưng tụ, gió chở mây', 'sm') + T(690, 160, 'Mưa', 'sm b', 'start') + T(430, 150, 'Thoát hơi nước', 'sm') + T(420, 320, 'Dòng chảy mặt', 'sm w') + T(530, 330, 'Thấm', 'sm', 'start') + T(160, 340, 'Biển', 'h w');
    return V(800, 380, g, 'Vòng tuần hoàn nước'); };

  F.river = () => { let g = P('M40,60 C120,90 170,170 260,220 C380,280 560,300 760,310', 'none', SEA, 6) + L(40, 330, 760, 330, MU, 1);
    g += T(90, 40, 'Thượng lưu', 'h') + T(330, 220, 'Trung lưu', 'h') + T(640, 280, 'Hạ lưu', 'h');
    const xs = (x, y, d) => P(d.replace(/X/g, '').split(' ').map(s => s).join(' '), 'none', INK, 2, `transform="translate(${x},${y})"`);
    g += P('M0,0 L30,50 L60,0', 'none', INK, 2, 'transform="translate(60,100)"') + R(84, 140, 12, 8, SEA) + T(90, 180, 'Thung lũng chữ V,', 'sm') + T(90, 198, 'xâm thực sâu', 'sm');
    g += P('M0,0 C20,40 80,40 100,0', 'none', INK, 2, 'transform="translate(280,240)"') + T(330, 300, 'Thung lũng mở rộng', 'sm');
    g += P('M0,0 L20,15 L140,15 L160,0', 'none', INK, 2, 'transform="translate(560,180)"') + R(600, 188, 60, 7, SEA) + T(640, 160, 'Bãi bồi, uốn khúc, bồi tụ', 'sm');
    g += T(760, 356, 'Biển: cửa sông, châu thổ →', 'sm b', 'end');
    return V(800, 370, g, 'Trắc diện dọc một con sông'); };

  F.tide = () => { const pane = (ox, spring) => { let g = `<ellipse cx="${ox + 170}" cy="170" rx="${spring ? 92 : 80}" ry="${spring ? 66 : 74}" fill="${SEA2}"/>` + C(ox + 170, 170, 58, LAND) + C(ox + 330, 170, 16, '#cfcfcf');
      g += spring ? sun(ox + 22, 170, 14) : sun(ox + 170, 40, 14);
      g += T(ox + 330, 210, 'Mặt Trăng', 'sm') + T(ox + 185, 300, spring ? 'Thẳng hàng: triều cường' : 'Vuông góc: triều kém', 'h') + T(ox + 185, 322, spring ? 'trăng mới, trăng tròn' : 'trăng thượng huyền, hạ huyền', 'sm mu'); return g; };
    return V(800, 340, pane(10, 1) + pane(410, 0) + T(400, 335, '', 'sm'), 'Thủy triều'); };

  F.biomes = () => { const X = t => 80 + (t + 15) * 15, Y = p => 330 - p * .075;
    const z = [[[30, 0], [30, 600], [15, 250], [5, 0]], 'Hoang mạc', '#ecd39a'],
      zb = [[[30, 600], [30, 1500], [20, 1100], [15, 250]], 'Xavan', '#d9c46e'],
      zc = [[[30, 1500], [30, 4000], [22, 4000], [20, 1100]], 'Rừng mưa nhiệt đới', '#4f8f4a'],
      zd = [[[20, 1100], [22, 4000], [8, 3000], [4, 900], [10, 600]], 'Rừng ôn đới', '#8fb86d'],
      ze = [[[15, 250], [20, 1100], [10, 600], [4, 900], [-2, 300], [5, 0]], 'Thảo nguyên', '#d8d98a'],
      zf = [[[4, 900], [8, 3000], [-3, 1200], [-6, 350], [-2, 300]], 'Taiga', '#5e8a6b'],
      zg = [[[-6, 350], [-3, 1200], [-15, 400], [-15, 0], [5, 0], [-2, 300]], 'Đài nguyên', '#c4d3d6'];
    let g = [z, zb, zc, zd, ze, zf, zg].map(([pts, n, c]) => { const pp = pts.map(([t, p]) => [X(t), Y(p)]); const cx = pp.reduce((s, p) => s + p[0], 0) / pp.length, cy = pp.reduce((s, p) => s + p[1], 0) / pp.length; return PG(pp, c, `stroke="#fff" stroke-width="2"`) + T(cx, cy + 5, n, 'sm'); }).join('');
    g += L(X(-15), Y(0), X(30), Y(0), INK, 1.5) + L(X(-15), Y(0), X(-15), Y(4000), INK, 1.5);
    g += [-10, 0, 10, 20, 30].map(t => T(X(t), 352, t + '°', 'sm mu')).join('') + [0, 1000, 2000, 3000, 4000].map(p => T(X(-15) - 8, Y(p) + 5, p, 'sm mu', 'end')).join('');
    g += T(X(7), 376, 'Nhiệt độ trung bình năm (°C)', 'sm') + T(20, 18, 'Lượng mưa (mm/năm)', 'sm', 'start');
    return V(800, 385, g, 'Các quần xã theo nhiệt độ và lượng mưa (sơ đồ)'); };

  F.continents = () => { const c = [['Châu Á', 44.6], ['Châu Phi', 30.4], ['Bắc & Trung Mỹ', 24.7], ['Nam Mỹ', 17.8], ['Nam Cực', 14.2], ['Châu Âu', 10.2], ['Châu Đại Dương', 8.5]], o = [['Thái Bình Dương', 165], ['Đại Tây Dương', 106], ['Ấn Độ Dương', 70.6], ['Nam Đại Dương', 21.9], ['Bắc Băng Dương', 14.1]];
    let g = T(30, 26, 'Châu lục (triệu km²)', 'h', 'start') + c.map(([n, v], i) => T(180, 56 + i * 26, n, 'sm', 'end') + R(190, 42 + i * 26, v * 5, 18, LAND) + T(196 + v * 5, 56 + i * 26, String(v).replace('.', ','), 'sm mu', 'start')).join('');
    g += T(30, 250, 'Đại dương (triệu km²)', 'h', 'start') + o.map(([n, v], i) => T(180, 280 + i * 26, n, 'sm', 'end') + R(190, 266 + i * 26, v * 3.4, 18, SEA) + T(196 + v * 3.4, 280 + i * 26, String(v).replace('.', ','), 'sm mu', 'start')).join('');
    return V(800, 410, g + T(790, 400, 'Thang hai biểu đồ khác nhau', 'sm mu', 'end'), 'Diện tích châu lục và đại dương'); };
})();
