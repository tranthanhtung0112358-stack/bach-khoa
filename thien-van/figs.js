/* Hình minh họa SVG tự vẽ cho từng mục — Bách khoa Thiên văn */
window.FIG = (() => {
  const V = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || ''}" class="dg">${body}</svg>`;
  const T = (x, y, s, cls = '', anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${s}</text>`;
  const C = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const Ln = (x1, y1, x2, y2, cls = 'ln') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const arrow = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--acc)"/></marker>
  <radialGradient id="gSun"><stop offset="0" stop-color="#fff6d8"/><stop offset=".55" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff9a3c"/></radialGradient>
  <radialGradient id="gEarth" cx=".35" cy=".35"><stop offset="0" stop-color="#7fc4ff"/><stop offset=".7" stop-color="#2d6fb8"/><stop offset="1" stop-color="#173a6b"/></radialGradient>
  <radialGradient id="gMoon" cx=".35" cy=".35"><stop offset="0" stop-color="#f2f2f2"/><stop offset="1" stop-color="#8d8d95"/></radialGradient>
  <radialGradient id="gGlow"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  const sun = (x, y, r) => C(x, y, r * 1.5, 'url(#gGlow)', 'opacity=".35"') + C(x, y, r, 'url(#gSun)');
  const earth = (x, y, r) => C(x, y, r, 'url(#gEarth)');
  const moon = (x, y, r) => C(x, y, r, 'url(#gMoon)');
  // Thân lit: half dark side facing away from light at angle a (light comes from direction a)
  const shade = (x, y, r, a) => { const dx = Math.cos(a), dy = Math.sin(a);
    const p1 = [x - dy * r, y + dx * r], p2 = [x + dy * r, y - dx * r];
    return `<path d="M${p1} A${r},${r} 0 0 1 ${p2} Z" fill="#05060f" opacity=".72"/>`; };
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const field = (w, h, n) => { seed = 11; let s = ''; for (let i = 0; i < n; i++) s += C((rnd() * w).toFixed(1), (rnd() * h).toFixed(1), (rnd() * 1.3 + .3).toFixed(2), '#fff', `opacity="${(rnd() * .6 + .2).toFixed(2)}"`); return s; };

  const F = {};

  F.celestial = () => V(640, 420, arrow + field(640, 420, 60) +
    `<ellipse cx="320" cy="210" rx="190" ry="190" class="ln2"/>
     <ellipse cx="320" cy="210" rx="190" ry="48" class="eq"/>
     <ellipse cx="320" cy="210" rx="190" ry="48" class="ecl" transform="rotate(-23.4 320 210)"/>
     ${Ln(320, 0, 320, 420, 'axis')}` + earth(320, 210, 20) +
    C(320, 20, 6, '#fff') + T(334, 26, 'Cực Bắc thiên cầu (gần sao Bắc Cực)', 'sm', 'start') +
    C(320, 400, 4, '#fff') + T(334, 404, 'Cực Nam thiên cầu', 'sm', 'start') +
    T(520, 228, 'Xích đạo trời', 'sm b', 'start') + T(470, 120, 'Hoàng đạo', 'sm r', 'start') +
    T(320, 250, 'Trái Đất', 'sm') + T(60, 60, 'Thiên cầu tưởng tượng', 'h', 'start') +
    T(60, 84, 'mọi ngôi sao như dán trên mặt cầu này', 'sm mu', 'start'), 'Thiên cầu');

  F.constellations = () => { const ori = [[110, 70, 5, 'Betelgeuse'], [210, 85, 4, 'Bellatrix'], [150, 170, 3], [165, 175, 3], [180, 180, 3], [95, 290, 5, 'Rigel'], [215, 280, 3.5, 'Saiph']];
    const dip = [[420, 120], [470, 110], [515, 120], [550, 140], [565, 195], [620, 205], [610, 150]];
    let s = arrow + field(640, 360, 70);
    s += `<path d="M110,70 L150,170 M210,85 L180,180 M150,170 L165,175 L180,180 M150,170 L95,290 M180,180 L215,280 M110,70 L210,85" class="con"/>`;
    s += ori.map(p => C(p[0], p[1], p[2], '#fff') + (p[3] ? T(p[0] + (p[0] > 160 ? 10 : -8), p[1] - 10, p[3], 'sm', p[0] > 160 ? 'start' : 'end') : '')).join('');
    s += C(110, 70, 5, '#ffb08a');
    s += T(165, 210, 'Đai Orion – "sao Cày"', 'sm r');
    s += `<path d="M420,120 L470,110 L515,120 L550,140 L565,195 L620,205 L610,150 L550,140" class="con"/>`;
    s += dip.map(p => C(p[0], p[1], 4, '#fff')).join('');
    s += T(160, 340, 'Lạp Hộ (Orion) – trời tối mùa đông', 'h') + T(520, 260, 'Bắc Đẩu (cái gáo)', 'h') + T(520, 284, 'thuộc chòm Đại Hùng', 'sm mu');
    return V(640, 360, s, 'Chòm Orion và Bắc Đẩu'); };

  F.polaris = () => { const dip = [[120, 300], [175, 290], [220, 300], [255, 320], [265, 255], [325, 240], [320, 300]];
    let s = arrow + field(640, 380, 60) + `<path d="M120,300 L175,290 L220,300 L255,320 L320,300 L325,240 L265,255 L255,320" class="con"/>`;
    s += dip.map(p => C(p[0], p[1], 4.5, '#fff')).join('');
    s += `<line x1="320" y1="300" x2="325" y2="240" class="hl"/><line x1="326" y1="230" x2="380" y2="70" class="hl" stroke-dasharray="7 6" marker-end="url(#ah)"/>`;
    s += C(385, 58, 7, '#fff') + C(385, 58, 16, 'url(#gGlow)', 'opacity=".5"');
    s += T(368, 52, 'Sao Bắc Cực (Polaris)', 'h', 'end') + T(368, 76, 'gần như đứng yên, luôn chỉ hướng Bắc', 'sm mu', 'end');
    s += T(335, 310, 'Merak', 'sm', 'start') + T(335, 240, 'Dubhe', 'sm', 'start') + T(355, 160, '≈ 5 lần khoảng cách Merak–Dubhe', 'sm r', 'start');
    s += `<line x1="20" y1="372" x2="620" y2="372" class="ln2"/>` + T(320, 365, 'chân trời phía Bắc', 'sm mu');
    return V(640, 380, s, 'Tìm sao Bắc Cực'); };

  F.magnitude = () => { const pts = [[-26.7, 'Mặt Trời'], [-12.7, 'Trăng tròn'], [-4.6, 'Sao Kim sáng nhất'], [-1.46, 'Sirius'], [0, 'Vega'], [2, 'Sao Bắc Cực'], [6, 'giới hạn mắt thường'], [31, 'giới hạn JWST']];
    const xs = pts.map((p, i) => 70 + i * 72), x = m => xs[pts.findIndex(p => p[0] === m)]; let s = arrow;
    s += `<defs><linearGradient id="gMag" x1="0" x2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".55" stop-color="#5a6aa8"/><stop offset="1" stop-color="#0b0f26"/></linearGradient></defs><rect x="40" y="150" width="560" height="26" rx="13" fill="url(#gMag)"/>`;
    s += pts.map((p, i) => { const a = i === 7 ? 'end' : i === 0 ? 'start' : 'middle'; return Ln(x(p[0]), 140, x(p[0]), 186, 'tick') + T(x(p[0]), i % 2 ? 214 : 126, (p[0] > 0 ? '+' : '') + String(p[0]).replace('.', ','), 'sm b', a) + T(x(p[0]), i % 2 ? 236 : 104, p[1], 'sm', a); }).join('');
    s += T(40, 40, 'Cấp sao biểu kiến: số càng NHỎ, vật càng SÁNG', 'h', 'start') + T(40, 64, 'mỗi bậc chênh ≈ 2,512 lần độ sáng; 5 bậc = 100 lần', 'sm mu', 'start');
    s += `<line x1="${x(6)}" y1="270" x2="${x(31)}" y2="270" class="hl" marker-end="url(#ah)"/>` + T((x(6) + x(31)) / 2, 292, 'cần kính thiên văn', 'sm r') + T(320, 316, 'Các mốc xếp theo thứ tự, khoảng cách không theo tỉ lệ', 'sm mu');
    return V(640, 320, s, 'Thang cấp sao'); };

  F.telescope = () => V(640, 380, arrow +
    `<rect x="40" y="70" width="230" height="70" rx="6" class="box"/><ellipse cx="60" cy="105" rx="9" ry="34" fill="#8fb3ff" opacity=".7"/>
     <path d="M20,78 L60,78 L250,105 M20,132 L60,132 L250,105 M20,105 L250,105" class="ray"/><rect x="250" y="95" width="30" height="20" rx="3" fill="var(--ink)"/>
     ${T(20, 40, 'Kính khúc xạ: thấu kính hội tụ ánh sáng', 'h', 'start')}${T(60, 165, 'vật kính', 'sm', 'middle')}${T(268, 135, 'thị kính', 'sm', 'middle')}
     <rect x="360" y="230" width="250" height="90" rx="6" class="box"/><path d="M600,236 Q612,275 600,314" stroke="#8fb3ff" stroke-width="7" fill="none"/>
     <path d="M340,245 L600,245 L420,275 M340,305 L600,305 L420,275" class="ray"/><line x1="405" y1="285" x2="430" y2="265" stroke="var(--ink)" stroke-width="5"/>
     <path d="M418,276 L418,215" class="ray"/><rect x="408" y="200" width="20" height="28" rx="3" fill="var(--ink)"/>
     ${T(620, 360, 'Kính phản xạ (Newton): gương lõm hội tụ ánh sáng', 'h', 'end')}${T(590, 225, 'gương chính', 'sm', 'end')}${T(440, 196, 'gương phụ → thị kính', 'sm', 'start')}`, 'Kính khúc xạ và phản xạ');

  F.daynight = () => { let s = arrow + sun(0, 200, 120);
    for (let i = 0; i < 6; i++) s += `<line x1="150" y1="${70 + i * 52}" x2="300" y2="${70 + i * 52}" class="ray" marker-end="url(#ah)"/>`;
    s += earth(440, 200, 110) + `<path d="M440,90 A110,110 0 0 1 440,310 Z" fill="#05060f" opacity=".75"/>`;
    s += `<ellipse cx="440" cy="200" rx="110" ry="22" class="ln2" stroke-dasharray="5 5"/>`;
    s += `<path d="M380,345 Q440,370 500,345" class="hl" marker-end="url(#ah)"/>` + T(440, 390, 'Trái Đất tự quay từ Tây sang Đông, 1 vòng ≈ 24 giờ', 'sm');
    s += T(380, 200, 'NGÀY', 'h') + T(510, 200, 'ĐÊM', 'h') + T(60, 40, 'Ánh sáng Mặt Trời', 'sm', 'start');
    return V(640, 400, s, 'Ngày và đêm'); };

  F.seasons = () => { let s = arrow + `<ellipse cx="320" cy="200" rx="220" ry="120" class="ln2"/>` + sun(320, 200, 42);
    const P = [[540, 200, 'Đông chí ~21/12', 'Bắc bán cầu: mùa đông'], [320, 80, 'Xuân phân ~20/3', ''], [100, 200, 'Hạ chí ~21/6', 'Bắc bán cầu: mùa hè'], [320, 320, 'Thu phân ~23/9', '']];
    // tilt always same direction in space (pole leans to the right side = toward sun at summer position at right? use left lean)
    s += P.map(([x, y, a, b]) => { const r = 24, t = 23.4 * Math.PI / 180, dx = Math.sin(t) * 36, dy = Math.cos(t) * 36;
      const ang = Math.atan2(200 - y, 320 - x);
      return earth(x, y, r) + shade(x, y, r, ang) + `<line x1="${x - dx}" y1="${y + dy}" x2="${x + dx}" y2="${y - dy}" class="axis"/>` +
        T(x, y + (y > 250 ? 56 : y < 120 ? -38 : 50), a, 'sm b') + (b ? T(x, y + 72, b, 'sm mu') : ''); }).join('');
    s += T(320, 398, 'Trục Trái Đất nghiêng 23,4° và luôn chỉ về cùng một hướng', 'h');
    return V(640, 410, s, 'Bốn mùa'); };

  F.moonphases = () => { const names = ['Trăng non', 'Lưỡi liềm đầu tháng', 'Bán nguyệt đầu tháng', 'Trăng khuyết (tăng)', 'Trăng tròn', 'Trăng khuyết (giảm)', 'Bán nguyệt cuối tháng', 'Lưỡi liềm cuối tháng'];
    let s = arrow + T(20, 40, 'Ánh sáng Mặt Trời chiếu từ bên phải', 'sm mu', 'start') + earth(220, 190, 30) + `<circle cx="220" cy="190" r="120" class="ln2"/>`;
    for (let i = 0; i < 8; i++) { const a = -i * Math.PI / 4, x = 220 + 120 * Math.cos(a), y = 190 + 120 * Math.sin(a);
      s += moon(x, y, 14) + `<path d="M${x},${y - 14} A14,14 0 0 0 ${x},${y + 14} Z" fill="#05060f" opacity=".8"/>` + T(x + (Math.cos(a) > .3 ? 22 : Math.cos(a) < -.3 ? -22 : 0), y + (Math.sin(a) > .3 ? 34 : Math.sin(a) < -.3 ? -22 : 5), i + 1, 'sm b', Math.cos(a) > .3 ? 'start' : Math.cos(a) < -.3 ? 'end' : 'middle'); }
    // apparent shapes (Northern-hemisphere view)
    for (let i = 0; i < 8; i++) { const cx = 420 + (i % 2) * 110, cy = 60 + Math.floor(i / 2) * 82, r = 22, f = i / 8 * 2 * Math.PI;
      const k = (1 - Math.cos(f)) / 2, ex = Math.max(r * Math.abs(1 - 2 * k), .01);
      let d; if (i === 0) d = ''; else if (i === 4) d = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gMoon)"/>`;
      else { const wax = i < 4, s1 = wax ? 1 : 0, s2 = wax ? (k < .5 ? 0 : 1) : (k < .5 ? 1 : 0);
        d = `<path d="M${cx},${cy - r} A${r},${r} 0 0 ${s1} ${cx},${cy + r} A${ex.toFixed(2)},${r} 0 0 ${s2} ${cx},${cy - r} Z" fill="url(#gMoon)"/>`; }
      s += C(cx, cy, r, '#1a1d33') + d + T(cx, cy + 40, i + 1, 'sm b'); }
    s += T(475, 395, 'Hình dạng nhìn từ Việt Nam', 'sm mu');
    return V(640, 410, s, 'Các pha Mặt Trăng') + `<ol class="phl">${names.map(n => `<li>${n}</li>`).join('')}</ol>`; };

  F.solarEclipse = () => V(640, 300, arrow + sun(40, 150, 110) +
    `<path d="M150,60 L420,140 L150,240 Z" fill="none"/><path d="M120,50 L600,190 L600,110 Z" fill="#000" opacity=".0"/>
     <path d="M396,138 L560,128 L560,172 L396,162 Z" fill="#000" opacity=".25"/>
     <path d="M396,138 L520,150 L396,162 Z" fill="#000" opacity=".75"/>
     ${Ln(130, 40, 520, 150, 'ray')}${Ln(130, 260, 520, 150, 'ray')}${Ln(130, 40, 560, 175, 'ray2')}${Ln(130, 260, 560, 125, 'ray2')}` +
    moon(400, 150, 12) + earth(560, 150, 55) + `<ellipse cx="510" cy="150" rx="6" ry="9" fill="#000"/>` +
    T(400, 120, 'Mặt Trăng', 'sm') + T(560, 230, 'Trái Đất', 'sm') + T(625, 270, 'bóng tối (umbra) → nhật thực toàn phần', 'sm r', 'end') +
    T(625, 292, 'bóng nửa tối (penumbra) → nhật thực một phần', 'sm mu', 'end') + T(40, 30, 'Không theo tỉ lệ', 'sm mu', 'start'), 'Nhật thực');

  F.lunarEclipse = () => V(640, 300, arrow + sun(40, 150, 110) +
    `<path d="M330,95 L620,125 L620,175 L330,205 Z" fill="#000" opacity=".25"/><path d="M330,100 L600,150 L330,200 Z" fill="#000" opacity=".6"/>
     ${Ln(130, 40, 600, 150, 'ray')}${Ln(130, 260, 600, 150, 'ray')}` + earth(330, 150, 52) + C(520, 150, 18, '#a8442e') + C(520, 150, 18, 'url(#gGlow)', 'opacity=".15"') +
    T(330, 230, 'Trái Đất', 'sm') + T(520, 120, 'Mặt Trăng "máu"', 'sm r') + T(420, 280, 'Khí quyển Trái Đất bẻ cong ánh sáng đỏ vào vùng bóng tối', 'sm mu') + T(40, 30, 'Không theo tỉ lệ', 'sm mu', 'start'), 'Nguyệt thực');

  F.tides = () => V(640, 330, arrow + `<ellipse cx="250" cy="165" rx="150" ry="105" fill="#2d6fb8" opacity=".35"/>` + earth(250, 165, 85) + moon(560, 165, 22) +
    `<line x1="400" y1="165" x2="530" y2="165" class="hl" marker-end="url(#ah)"/>` + T(250, 30, 'Lực hấp dẫn Mặt Trăng kéo nước thành 2 "bướu"', 'h') +
    T(430, 150, 'triều cao', 'sm b', 'start') + T(70, 150, 'triều cao', 'sm b', 'end') + T(250, 300, 'triều thấp', 'sm b') + T(250, 64, 'triều thấp', 'sm b') +
    T(560, 210, 'Mặt Trăng', 'sm') + T(630, 300, '≈ 2 lần triều lên/xuống mỗi ngày', 'sm mu', 'end'), 'Thủy triều');

  F.sunLayers = () => { const L = [[190, '#ff7a3c', 'Nhật hoa: > 1 triệu °C'], [160, '#ff9a3c', 'Quang quyển: ≈ 5.500 °C'], [140, '#ffb35c', 'Vùng đối lưu'], [100, '#ffd27a', 'Vùng bức xạ'], [55, '#fff6d8', 'Lõi: ≈ 15 triệu °C']];
    let s = arrow + C(220, 210, 200, '#ff7a3c', 'opacity=".18"');
    s += L.slice(1).map(([r, c]) => C(220, 210, r, c)).join('') + `<path d="M220,210 L380,50 A200,200 0 0 1 420,210 Z" fill="#05060f" opacity=".0"/>`;
    s += L.map(([r, c, t], i) => { const yy = 40 + i * 70; const px = 220 + r * Math.cos(-.5 + i * .25) * .92, py = 210 + r * Math.sin(-.5 + i * .25) * .92;
      return `<line x1="${px}" y1="${py}" x2="420" y2="${yy}" class="tick"/>` + C(px, py, 3, 'var(--ink)') + T(428, yy + 5, t, 'sm', 'start'); }).join('');
    return V(640, 420, s, 'Cấu tạo Mặt Trời'); };

  F.planetSizes = () => { const P = [['Thủy', 4879, '#a9a29a'], ['Kim', 12104, '#e8c98f'], ['Trái Đất', 12742, '#3f86d1'], ['Hỏa', 6779, '#c8603a'], ['Mộc', 139820, '#d6b48a'], ['Thổ', 116460, '#e3cf98'], ['Thiên Vương', 50724, '#9fd9e0'], ['Hải Vương', 49244, '#4b6fd8']];
    const k = 0.00092; let x = 30, s = arrow + `<circle cx="-580" cy="200" r="620" fill="url(#gSun)"/>` + T(10, 30, 'Mặt Trời (chỉ thấy một góc)', 'sm', 'start');
    s += P.map(([n, d, c], i) => { const r = Math.max(d * k / 2, 2.4); x += r + 12; const o = C(x + 30, 200, r, c) + (n === 'Thổ' ? `<ellipse cx="${x + 30}" cy="200" rx="${r * 1.9}" ry="${r * .42}" fill="none" stroke="#e3cf98" stroke-width="4" opacity=".7"/>` : '') +
      T(x + 30, 200 + Math.max(r, 8) + 26 + ((i < 4 || i > 5) && i % 2 ? 22 : 0), n, 'sm'); x += r + (n === 'Thổ' ? 46 : 12); return o; }).join('');
    s += T(360, 370, 'Kích thước theo đúng tỉ lệ (khoảng cách thì không)', 'sm mu');
    return V(720, 390, s, 'Kích thước các hành tinh'); };

  F.orbits = () => { const P = [['Thủy', .39], ['Kim', .72], ['Trái Đất', 1], ['Hỏa', 1.52], ['Mộc', 5.2], ['Thổ', 9.58], ['Thiên Vương', 19.2], ['Hải Vương', 30.1]];
    const x = a => 60 + Math.log(a / .3) / Math.log(50 / .3) * 560; let s = arrow + sun(28, 150, 22);
    s += `<rect x="${x(2.2)}" y="132" width="${x(3.3) - x(2.2)}" height="36" fill="#8fb3ff" opacity=".2"/><rect x="${x(30)}" y="132" width="${x(50) - x(30)}" height="36" fill="#8fb3ff" opacity=".12"/>`;
    s += `<line x1="40" y1="150" x2="620" y2="150" class="ln2"/>`;
    s += P.map(([n, a], i) => C(x(a), 150, 5, '#fff') + T(x(a), i % 2 ? 190 : 118, n, 'sm') + T(x(a), i % 2 ? 210 : 98, (a + '').replace('.', ',') + ' AU', 'sm mu')).join('');
    s += T((x(2.2) + x(3.3)) / 2, 250, 'Vành đai tiểu hành tinh', 'sm b') + T(630, 250, 'Vành đai Kuiper', 'sm b', 'end');
    s += T(40, 40, '1 AU = khoảng cách Trái Đất – Mặt Trời ≈ 150 triệu km', 'h', 'start') + T(40, 290, 'Trục ngang theo thang logarit để vừa khung', 'sm mu', 'start');
    return V(640, 300, s, 'Khoảng cách các hành tinh'); };

  F.kepler = () => V(640, 340, arrow + `<ellipse cx="320" cy="170" rx="250" ry="140" class="ln2"/>` + sun(470, 170, 18) + C(170, 170, 3, 'var(--mu)') +
    `<path d="M470,170 L568,110 A250,140 0 0 0 520,60 Z" fill="#ff6b5a" opacity=".35"/><path d="M470,170 L95,225 A250,140 0 0 0 90,110 Z" fill="#ff6b5a" opacity=".35"/>` +
    C(568, 110, 7, '#8fb3ff') + C(95, 225, 7, '#8fb3ff') + T(320, 30, 'Định luật Kepler: quỹ đạo là elip, Mặt Trời ở một tiêu điểm', 'h') +
    T(590, 90, 'gần: chạy nhanh', 'sm b', 'end') + T(60, 255, 'xa: chạy chậm', 'sm b', 'start') + T(320, 330, 'Hai vùng tô màu có DIỆN TÍCH BẰNG NHAU trong cùng khoảng thời gian', 'sm mu'), 'Định luật Kepler');

  F.comet = () => { let s = arrow + sun(320, 190, 20) + `<ellipse cx="200" cy="190" rx="160" ry="70" class="ln2" stroke-dasharray="6 6"/>`;
    const pos = [[355, 175], [330, 245], [130, 250], [55, 175]];
    s += pos.map(([x, y], i) => { const dx = x - 320, dy = y - 190, L = Math.hypot(dx, dy), k = [110, 80, 35, 0][i];
      return C(x, y, 5, '#cfe6ff') + (k ? `<line x1="${x}" y1="${y}" x2="${x + dx / L * k}" y2="${y + dy / L * k}" stroke="#cfe6ff" stroke-width="6" stroke-linecap="round" opacity=".55"/>` : ''); }).join('');
    s += T(40, 40, 'Đuôi sao chổi luôn hướng RA XA Mặt Trời', 'h', 'start') + T(40, 64, 'đuôi dài nhất khi ở gần Mặt Trời; ở xa chỉ còn nhân băng', 'sm mu', 'start');
    s += T(55, 150, 'nhân băng', 'sm', 'middle');
    return V(640, 300, s, 'Sao chổi'); };

  F.meteorShower = () => V(640, 300, arrow + field(640, 300, 40) + `<path d="M0,250 Q320,40 640,60" stroke="#8fb3ff" stroke-width="40" fill="none" opacity=".15"/>` +
    `<path d="M0,250 Q320,40 640,60" class="ln2" stroke-dasharray="4 8"/>` + earth(330, 120, 24) + `<line x1="250" y1="210" x2="320" y2="135" class="hl" marker-end="url(#ah)"/>` +
    T(40, 280, 'Dải bụi sao chổi để lại trên quỹ đạo', 'sm mu', 'start') + T(360, 200, 'Trái Đất đi xuyên qua dải bụi mỗi năm', 'sm b', 'start') +
    T(360, 224, 'vào cùng ngày → mưa sao băng định kỳ', 'sm b', 'start') + T(40, 40, 'Mưa sao băng', 'h', 'start'), 'Mưa sao băng');

  F.starColors = () => { const S = [['O', '#9bb0ff', '> 30.000 K'], ['B', '#aabfff', '10.000–30.000'], ['A', '#cad7ff', '7.500–10.000'], ['F', '#f8f7ff', '6.000–7.500'], ['G', '#fff4ea', '5.200–6.000'], ['K', '#ffd2a1', '3.700–5.200'], ['M', '#ffb08a', '< 3.700 K']];
    let s = S.map(([l, c, t], i) => { const x = 60 + i * 86; return C(x, 130, 30 - i * 1.5, c) + C(x, 130, 46, 'url(#gGlow)', 'opacity=".18"') + T(x, 138, l, 'h dk') + T(x, i % 2 ? 224 : 200, t, 'sm'); }).join('');
    s += T(320, 40, 'Màu sao = nhiệt độ bề mặt', 'h') + T(320, 256, 'Mặt Trời là sao loại G (≈ 5.800 K) – thực ra có màu trắng', 'sm mu') +
      `<line x1="60" y1="275" x2="580" y2="275" class="hl" marker-end="url(#ah)"/>` + T(320, 300, 'nóng hơn ← → nguội hơn', 'sm r');
    return V(640, 320, arrow + s, 'Màu và nhiệt độ sao'); };

  F.hr = () => { seed = 3; let s = arrow;
    const X = t => 80 + (Math.log10(40000) - Math.log10(t)) / (Math.log10(40000) - Math.log10(2500)) * 520, Y = l => 360 - (Math.log10(l) + 4) / 10 * 320;
    s += `<rect x="80" y="40" width="520" height="320" class="box"/>`;
    const col = t => t > 20000 ? '#9bb0ff' : t > 9000 ? '#cad7ff' : t > 6500 ? '#f8f7ff' : t > 5200 ? '#fff4ea' : t > 3800 ? '#ffd2a1' : '#ffb08a';
    for (let i = 0; i < 90; i++) { const lt = 4.5 - rnd() * 1.1; const t = 10 ** lt; const l = 10 ** ((lt - 3.76) * 6.4 + (rnd() - .5) * .6); if (Y(l) < 45 || Y(l) > 355) continue; s += C(X(t), Y(l), 2.4, col(t)); }
    for (let i = 0; i < 18; i++) { const t = 3500 + rnd() * 1800, l = 10 ** (1.6 + rnd() * 1.4); s += C(X(t), Y(l), 3.4, col(t)); }
    for (let i = 0; i < 8; i++) { const t = 3500 + rnd() * 20000, l = 10 ** (4.6 + rnd() * .8); s += C(X(t), Y(l), 4.4, col(t)); }
    for (let i = 0; i < 10; i++) { const t = 7000 + rnd() * 20000, l = 10 ** (-3.3 + rnd() * 1.2); s += C(X(t), Y(l), 2, col(t)); }
    s += C(X(5778), Y(1), 6, '#ffd27a', 'stroke="#ff6b5a" stroke-width="2"') + T(X(5778) + 12, Y(1) + 22, 'Mặt Trời', 'sm r', 'start');
    s += T(330, 250, 'Dãy chính', 'sm b') + T(510, 150, 'Sao khổng lồ', 'sm b') + T(340, 62, 'Sao siêu khổng lồ', 'sm b') + T(230, 340, 'Sao lùn trắng', 'sm b');
    s += T(340, 390, 'Nhiệt độ bề mặt (nóng → nguội)', 'sm mu') + `<text transform="translate(40 200) rotate(-90)" text-anchor="middle" class="sm mu">Độ sáng thật (so với Mặt Trời)</text>`;
    return V(640, 400, s, 'Biểu đồ Hertzsprung–Russell'); };

  F.lifecycle = () => { const box = (x, y, t, c, r) => C(x, y, r, c) + T(x, y + r + 22, t, 'sm');
    let s = arrow + `<ellipse cx="70" cy="200" rx="52" ry="38" fill="#c46fb5" opacity=".5"/>` + T(70, 260, 'Tinh vân', 'sm') + T(70, 280, '(mây khí, bụi)', 'sm mu');
    s += `<line x1="125" y1="185" x2="170" y2="120" class="hl" marker-end="url(#ah)"/><line x1="125" y1="215" x2="170" y2="290" class="hl" marker-end="url(#ah)"/>`;
    s += box(200, 110, 'Sao cỡ Mặt Trời', '#ffd27a', 16) + `<line x1="225" y1="110" x2="275" y2="110" class="hl" marker-end="url(#ah)"/>` + box(320, 110, 'Khổng lồ đỏ', '#ff8a5c', 32) +
      `<line x1="360" y1="110" x2="410" y2="110" class="hl" marker-end="url(#ah)"/><circle cx="455" cy="110" r="30" fill="none" stroke="#7fe0d0" stroke-width="7" opacity=".7"/>` + T(455, 165, 'Tinh vân hành tinh', 'sm') +
      `<line x1="492" y1="110" x2="540" y2="110" class="hl" marker-end="url(#ah)"/>` + box(570, 110, 'Sao lùn trắng', '#e8f0ff', 7);
    s += box(200, 290, 'Sao nặng > 8 lần MT', '#9bb0ff', 22) + `<line x1="230" y1="290" x2="270" y2="290" class="hl" marker-end="url(#ah)"/>` + box(320, 290, 'Siêu khổng lồ đỏ', '#ff6b5a', 42) +
      `<line x1="368" y1="290" x2="405" y2="290" class="hl" marker-end="url(#ah)"/>` + `<path d="M440,260 l8,20 20,-8 -10,20 20,10 -22,4 4,22 -18,-14 -14,16 -2,-22 -22,-4 18,-12 -10,-20 20,8z" fill="#fff0b0"/>` + T(445, 345, 'Siêu tân tinh', 'sm') +
      `<line x1="480" y1="275" x2="535" y2="245" class="hl" marker-end="url(#ah)"/><line x1="480" y1="305" x2="535" y2="335" class="hl" marker-end="url(#ah)"/>` +
      C(568, 240, 6, '#cfe6ff') + T(568, 222, 'Sao neutron', 'sm') + C(568, 345, 12, '#000', 'stroke="#ff9a3c" stroke-width="3"') + T(568, 380, 'Hố đen', 'sm');
    s += T(320, 40, 'Số phận ngôi sao do KHỐI LƯỢNG quyết định', 'h');
    return V(640, 400, s, 'Vòng đời sao'); };

  F.blackhole = () => V(640, 360, arrow + field(640, 360, 50) + `<ellipse cx="320" cy="190" rx="230" ry="46" fill="none" stroke="#ff9a3c" stroke-width="18" opacity=".55"/>` +
    `<path d="M140,170 Q320,40 500,170" fill="none" stroke="#ffd27a" stroke-width="10" opacity=".45"/>` + C(320, 180, 70, '#000') + `<circle cx="320" cy="180" r="76" fill="none" stroke="#ffe7b0" stroke-width="3"/>` +
    `<path d="M90,190 Q320,262 550,190" fill="none" stroke="#ffb35c" stroke-width="12" opacity=".75"/>` +
    T(320, 30, 'Hố đen: không gì thoát ra được, kể cả ánh sáng', 'h') + `<line x1="330" y1="120" x2="450" y2="80" class="tick"/>` + T(455, 80, 'Chân trời sự kiện', 'sm b', 'start') +
    `<line x1="520" y1="200" x2="560" y2="260" class="tick"/>` + T(560, 285, 'Đĩa bồi tụ (khí nóng)', 'sm b', 'end') + T(320, 340, 'Ánh sáng bị bẻ cong làm phần đĩa phía sau hiện lên phía trên', 'sm mu'), 'Hố đen');

  F.milkyway = () => { seed = 5; let s = arrow + C(250, 200, 170, 'url(#gGlow)', 'opacity=".12"');
    for (let arm = 0; arm < 4; arm++) for (let i = 0; i < 70; i++) { const t = i / 70 * 3.2, r = 30 + t * 45, a = t + arm * Math.PI / 2 + (rnd() - .5) * .35;
      s += C(250 + r * Math.cos(a), 200 + r * Math.sin(a) * .95, rnd() * 2 + .6, rnd() > .8 ? '#ffd2a1' : '#cfe0ff', `opacity="${.4 + rnd() * .5}"`); }
    s += `<ellipse cx="250" cy="200" rx="40" ry="26" fill="#ffe7b0" opacity=".8" transform="rotate(25 250 200)"/>`;
    s += C(250 + 108, 200 + 40, 5, '#ff6b5a') + `<line x1="363" y1="236" x2="430" y2="290" class="tick"/>` + T(630, 300, 'Mặt Trời ở đây', 'sm r', 'end') + T(630, 322, '≈ 26.000 năm ánh sáng tới tâm', 'sm mu', 'end');
    s += `<line x1="70" y1="385" x2="430" y2="385" class="hl" marker-start="url(#ah)" marker-end="url(#ah)"/>` + T(250, 375, '≈ 100.000 năm ánh sáng', 'sm b');
    s += `<ellipse cx="560" cy="120" rx="70" ry="7" fill="#cfe0ff" opacity=".5"/><ellipse cx="560" cy="120" rx="18" ry="13" fill="#ffe7b0" opacity=".85"/>` + T(560, 160, 'nhìn ngang: đĩa mỏng', 'sm mu');
    s += T(20, 30, 'Ngân Hà nhìn từ trên xuống (hình vẽ minh họa)', 'h', 'start');
    return V(640, 400, s, 'Cấu trúc Ngân Hà'); };

  F.hubbleFork = () => { const el = (x, e) => `<ellipse cx="${x}" cy="200" rx="22" ry="${22 * (1 - e)}" fill="#ffe7b0" opacity=".85"/>`;
    const sp = (x, y, k, bar) => `<ellipse cx="${x}" cy="${y}" rx="${10 - k * 2}" ry="${8 - k * 1.5}" fill="#ffe7b0"/>` + (bar ? `<rect x="${x - 16}" y="${y - 3}" width="32" height="6" rx="3" fill="#ffe7b0"/>` : '') +
      `<path d="M${x + (bar ? 16 : 0)},${y} q20,${-10 - k * 3} 10,-24 M${x - (bar ? 16 : 0)},${y} q-20,${10 + k * 3} -10,24" stroke="#cfe0ff" stroke-width="${4 - k}" fill="none"/>`;
    let s = arrow + `<path d="M60,200 L300,200 M300,200 L360,120 L600,120 M300,200 L360,280 L600,280" class="ln2"/>`;
    s += el(80, 0) + T(80, 245, 'E0', 'sm') + el(160, .35) + T(160, 245, 'E4', 'sm') + el(240, .7) + T(240, 245, 'E7', 'sm');
    s += `<ellipse cx="320" cy="200" rx="24" ry="9" fill="#ffe7b0"/>` + T(320, 240, 'S0', 'sm');
    s += [['Sa', 400], ['Sb', 480], ['Sc', 560]].map(([n, x], k) => sp(x, 120, k, false) + T(x, 168, n, 'sm') + sp(x, 280, k, true) + T(x, 328, 'SB' + n[1], 'sm')).join('');
    s += T(160, 160, 'Elip', 'h') + T(480, 70, 'Xoắn ốc', 'h') + T(480, 365, 'Xoắn ốc có thanh chắn', 'h') + T(20, 30, '"Âm thoa Hubble" phân loại thiên hà', 'sm mu', 'start');
    return V(640, 380, s, 'Phân loại thiên hà'); };

  F.lightyear = () => { const R = [['Mặt Trăng', '1,3 giây ánh sáng'], ['Mặt Trời', '8,3 phút ánh sáng'], ['Hải Vương', '≈ 4,2 giờ ánh sáng'], ['Proxima Centauri', '4,24 năm ánh sáng'], ['Tâm Ngân Hà', '≈ 26.000 năm ánh sáng'], ['Thiên hà Andromeda', '≈ 2,5 triệu năm ánh sáng'], ['Rìa vũ trụ quan sát được', '≈ 46 tỷ năm ánh sáng']];
    let s = arrow + `<line x1="60" y1="40" x2="60" y2="380" class="hl" marker-end="url(#ah)"/>`;
    s += R.map(([n, d], i) => { const y = 55 + i * 50; return C(60, y, 6, i < 3 ? '#8fb3ff' : '#fff') + T(84, y - 2, n, 'h sm2', 'start') + T(84, y + 18, d, 'sm mu', 'start'); }).join('');
    s += T(420, 120, 'Ánh sáng đi', 'h') + T(420, 150, '300.000 km mỗi giây', 'big') + T(420, 185, '1 năm ánh sáng ≈ 9,46 nghìn tỷ km', 'sm') + T(420, 240, 'Nhìn càng xa = nhìn càng', 'sm mu') + T(420, 262, 'về QUÁ KHỨ', 'h');
    return V(640, 400, s, 'Thang khoảng cách'); };

  F.timeline = () => { const E = [[0, 'Vụ Nổ Lớn', '13,8 tỷ năm trước'], [.003, '380.000 năm', 'vũ trụ trong suốt (bức xạ nền)'], [.015, '~200 triệu năm', 'những ngôi sao đầu tiên'], [.07, '~1 tỷ năm', 'thiên hà hình thành'], [.667, '9,2 tỷ năm', 'Mặt Trời & Trái Đất ra đời'], [.72, '~10 tỷ năm', 'sự sống đầu tiên trên Trái Đất'], [1, 'Hôm nay', '13,8 tỷ năm']];
    const x = f => 50 + f * 540; let s = arrow + `<defs><linearGradient id="gT" x1="0" x2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".1" stop-color="#ff9a3c"/><stop offset=".3" stop-color="#3b2a6b"/><stop offset="1" stop-color="#1d3a7a"/></linearGradient></defs>`;
    s += `<path d="M50,200 L590,140 L590,260 Z" fill="url(#gT)" opacity=".75"/>`;
    const Y = [70, 290, 120, 340, 70, 290, 120], A = ['start', 'start', 'start', 'start', 'middle', 'middle', 'end'];
    s += E.map(([f, a, b], i) => { const y = Y[i], up = y < 200; return Ln(x(f), 200, x(f), up ? y + 26 : y - 16, 'tick') + C(x(f), 200, 4, '#fff') +
      T(x(f) + (A[i] === 'start' ? -4 : 0), y, a, 'sm b', A[i]) + T(x(f) + (A[i] === 'start' ? -4 : 0), y + 20, b, 'sm mu', A[i]); }).join('');
    s += T(630, 30, 'Lịch sử vũ trụ theo đúng tỉ lệ thời gian', 'h', 'end');
    return V(640, 380, s, 'Dòng thời gian vũ trụ'); };

  F.expansion = () => { seed = 9; const pts = Array.from({ length: 14 }, () => [rnd() * 140 - 70, rnd() * 140 - 70]);
    let s = arrow + `<rect x="40" y="80" width="200" height="200" rx="10" class="box"/><rect x="380" y="50" width="240" height="260" rx="10" class="box"/>`;
    s += pts.map(([a, b]) => C(140 + a * .9, 180 + b * .9, 4, '#cfe0ff') + C(500 + a * 1.55, 180 + b * 1.55, 4, '#cfe0ff')).join('');
    s += C(140, 180, 6, '#ff6b5a') + C(500, 180, 6, '#ff6b5a') + `<line x1="260" y1="180" x2="360" y2="180" class="hl" marker-end="url(#ah)"/>`;
    s += T(140, 310, 'Trước', 'sm') + T(500, 336, 'Sau: mọi khoảng cách đều giãn', 'sm') + T(310, 165, 'thời gian', 'sm r') + T(320, 30, 'Từ BẤT KỲ thiên hà nào cũng thấy các thiên hà khác lùi xa', 'h');
    return V(640, 350, s, 'Vũ trụ giãn nở'); };

  F.rotation = () => { const X = r => 70 + r * 26, Y = v => 320 - v * 1.1;
    let s = arrow + `<line x1="70" y1="320" x2="600" y2="320" class="ln2"/><line x1="70" y1="320" x2="70" y2="60" class="ln2"/>`;
    let a = '', b = ''; for (let r = .5; r <= 20; r += .5) { const v1 = r < 3 ? 70 * r : 210 * Math.sqrt(3 / r) * 1; const v2 = r < 3 ? 70 * r : 210 + (r - 3) * 1.2; a += `${X(r)},${Y(v1)} `; b += `${X(r)},${Y(v2)} `; }
    s += `<polyline points="${a}" fill="none" stroke="var(--mu)" stroke-width="3" stroke-dasharray="7 6"/><polyline points="${b}" fill="none" stroke="#ff6b5a" stroke-width="4"/>`;
    s += T(590, 118, 'Thực tế đo được', 'sm r', 'end') + T(560, 250, 'Dự đoán nếu chỉ có vật chất nhìn thấy', 'sm mu', 'end');
    s += T(335, 350, 'Khoảng cách tới tâm thiên hà →', 'sm mu') + `<text transform="translate(40 190) rotate(-90)" text-anchor="middle" class="sm mu">Tốc độ quay →</text>`;
    s += T(330, 30, 'Rìa thiên hà quay quá nhanh → có "vật chất tối"', 'h');
    return V(640, 370, s, 'Đường cong quay thiên hà'); };

  F.composition = () => { const P = [[68, 'Năng lượng tối', '#5a4fb3'], [27, 'Vật chất tối', '#2f6f8f'], [5, 'Vật chất thường (sao, khí, chúng ta)', '#ff6b5a']];
    let s = '', y = 70; s += T(20, 36, 'Vũ trụ được làm từ gì?', 'h', 'start');
    P.forEach(([p, n, c]) => { s += `<rect x="20" y="${y}" width="${p / 68 * 330}" height="44" rx="6" fill="${c}"/>` + T(p / 68 * 330 + 32, y + 29, `${p}% – ${n}`, 'sm2 h', 'start'); y += 66; });
    return V(640, 280, s, 'Thành phần vũ trụ'); };

  F.transit = () => { let s = arrow + C(150, 150, 90, 'url(#gSun)') + C(150, 150, 12, '#111') + `<line x1="40" y1="150" x2="260" y2="150" class="ln2" stroke-dasharray="4 6"/>`;
    s += `<polyline points="320,110 420,110 440,150 520,150 540,110 620,110" fill="none" stroke="#ff6b5a" stroke-width="4"/>`;
    s += `<line x1="320" y1="200" x2="620" y2="200" class="ln2"/>` + T(470, 225, 'thời gian →', 'sm mu') + T(470, 90, 'độ sáng ngôi sao', 'sm mu') + T(480, 175, 'giảm khi hành tinh đi qua', 'sm r');
    s += T(320, 30, 'Phương pháp quá cảnh (transit)', 'h') + T(150, 270, 'hành tinh che một phần ngôi sao', 'sm');
    return V(640, 290, s, 'Phương pháp quá cảnh'); };

  F.habitable = () => { const S = [['Sao lùn đỏ', '#ffb08a', 12, 40, 80], ['Sao như Mặt Trời', '#fff4ea', 22, 150, 260], ['Sao nóng loại F/A', '#cad7ff', 30, 330, 520]];
    let s = arrow;
    S.forEach(([n, c, r, a, b], i) => { const y = 70 + i * 100; s += C(30, y, r, c) + `<rect x="${60 + a}" y="${y - 20}" width="${b - a}" height="40" rx="20" fill="#4fbf7a" opacity=".45"/>` + T(70, y - 30, n, 'sm', 'start');
      if (i === 1) s += C(60 + 200, y, 6, '#3f86d1') + T(270, y + 38, 'Trái Đất', 'sm', 'start'); });
    s += T(400, 370, 'Vùng xanh: vùng có thể có nước lỏng ("vùng Goldilocks")', 'sm b');
    return V(640, 385, s, 'Vùng sống được'); };

  F.spectrum = () => { const B = [['Sóng vô tuyến', '#7a6a9a', 'FAST, ALMA'], ['Hồng ngoại', '#b0503a', 'James Webb'], ['Khả kiến', 'url(#gVis)', 'mắt, Hubble'], ['Tử ngoại', '#6a5acd', 'Hubble'], ['Tia X', '#3b6fa8', 'Chandra'], ['Gamma', '#2a3f6b', 'Fermi']];
    let s = `<defs><linearGradient id="gVis" x1="0" x2="1"><stop offset="0" stop-color="#ff3b3b"/><stop offset=".25" stop-color="#ffb000"/><stop offset=".5" stop-color="#3bd16f"/><stop offset=".75" stop-color="#3b7bff"/><stop offset="1" stop-color="#8a3bff"/></linearGradient></defs>`;
    const w = 100; s += B.map(([n, c, t], i) => `<rect x="${20 + i * w}" y="120" width="${w - 4}" height="60" rx="4" fill="${c}"/>` + T(20 + i * w + 48, 105, n, 'sm b') + T(20 + i * w + 48, 210, t, 'sm mu')).join('');
    let wave = ''; for (let x = 20; x <= 620; x += 2) { const f = .02 + (x - 20) / 600 * .5; wave += `${x},${260 + Math.sin((x - 20) * f) * 18} `; }
    s += `<polyline points="${wave}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + T(20, 300, 'bước sóng dài', 'sm mu', 'start') + T(620, 300, 'bước sóng ngắn, năng lượng cao', 'sm mu', 'end');
    s += T(320, 50, 'Mỗi loại kính "nhìn" một vùng ánh sáng khác nhau', 'h');
    return V(640, 320, s, 'Phổ điện từ'); };

  F.spaceRace = () => { const E = [[1957, 'Sputnik 1'], [1961, 'Gagarin bay vào vũ trụ'], [1969, 'Apollo 11 lên Mặt Trăng'], [1977, 'Voyager 1 & 2'], [1980, 'Phạm Tuân – người Việt đầu tiên'], [1990, 'Kính Hubble'], [1998, 'Trạm ISS'], [2012, 'Curiosity trên Sao Hỏa'], [2021, 'Kính James Webb']];
    const x = y => 40 + (y - 1955) / 70 * 560; let s = arrow + `<line x1="30" y1="190" x2="610" y2="190" class="hl" marker-end="url(#ah)"/>`;
    s += E.map(([y, n], i) => { const up = i % 2 === 0, yy = up ? 60 + (i % 4) * 22 : 250 + (i % 4 === 1 ? 0 : 44); return Ln(x(y), 190, x(y), up ? yy + 8 : yy - 30, 'tick') + C(x(y), 190, y === 1980 ? 7 : 5, y === 1980 ? '#ff6b5a' : '#fff') +
      T(x(y), up ? yy - 12 : yy - 10, y, 'sm b', i > 6 ? 'end' : i === 0 ? 'start' : 'middle') + T(x(y), up ? yy + 6 : yy + 8, n, 'sm', i > 6 ? 'end' : i === 0 || y === 1980 ? 'start' : 'middle'); }).join('');
    return V(640, 340, s, 'Mốc chinh phục không gian'); };

  F.skyVN = () => { const S = [['Mùa xuân', 'Sư Tử, Xử Nữ (sao Giác)', 'Leo', '#ffd2a1'], ['Mùa hè', 'Bọ Cạp (sao Tâm/Antares), Nhân Mã, dải Ngân Hà sáng nhất', 'Sco', '#ff8a5c'], ['Mùa thu', 'Phi Mã (hình vuông lớn), Tiên Nữ', 'Peg', '#cad7ff'], ['Mùa đông', 'Lạp Hộ (Orion), Kim Ngưu, Thiên Lang (Sirius)', 'Ori', '#9bb0ff']];
    let s = S.map(([m, c, a, col], i) => { const y = 40 + i * 78; return `<rect x="10" y="${y - 28}" width="620" height="66" rx="10" class="box"/>` + C(50, y + 5, 18, col) + T(84, y, m + ' (tối, khoảng 20–22 giờ)', 'h sm2', 'start') + T(84, y + 24, c, 'sm', 'start'); }).join('');
    return V(640, 340, s, 'Chòm sao theo mùa ở Việt Nam'); };

  F.jupiterMoons = () => { const M = [['Io', 3643, '#e8d35a'], ['Europa', 3122, '#d8c8b0'], ['Ganymede', 5268, '#a89a8a'], ['Callisto', 4821, '#6f665e']];
    let s = `<circle cx="-40" cy="160" r="150" fill="#d6b48a"/><path d="M-40,60 Q60,70 110,100 M-40,140 Q70,150 110,170 M-40,215 Q60,225 100,240" stroke="#b88a5c" stroke-width="10" fill="none" opacity=".6"/><ellipse cx="60" cy="200" rx="22" ry="12" fill="#c2603a"/>`;
    s += M.map(([n, d, c], i) => { const x = 200 + i * 115, r = d / 5268 * 36; return C(x, 160, r, c) + T(x, 225, n, 'sm b') + T(x, 245, d.toLocaleString('vi-VN') + ' km', 'sm mu'); }).join('');
    s += T(420, 40, '4 vệ tinh Galileo của Sao Mộc (1610)', 'h') + T(420, 300, 'Ganymede còn lớn hơn cả Sao Thủy', 'sm r');
    return V(640, 320, s, 'Vệ tinh Galileo'); };

  F.binoculars = () => V(640, 300, arrow + `<rect x="80" y="90" width="90" height="140" rx="18" class="box"/><rect x="190" y="90" width="90" height="140" rx="18" class="box"/><rect x="160" y="130" width="40" height="40" fill="var(--box)"/>
    <circle cx="125" cy="240" r="34" fill="#8fb3ff" opacity=".5"/><circle cx="235" cy="240" r="34" fill="#8fb3ff" opacity=".5"/>` +
    T(180, 290, 'Ống nhòm 10×50', 'h') + T(360, 80, '10× = phóng đại 10 lần', 'sm', 'start') + T(360, 110, '50 = đường kính ống kính 50 mm', 'sm', 'start') + T(360, 150, 'Ống kính to → gom nhiều ánh sáng', 'sm b', 'start') +
    T(360, 190, '→ thấy Mặt Trăng, 4 vệ tinh Sao Mộc,', 'sm', 'start') + T(360, 212, 'cụm Thất Nữ, thiên hà Andromeda', 'sm', 'start'), 'Ống nhòm');

  return F;
})();
