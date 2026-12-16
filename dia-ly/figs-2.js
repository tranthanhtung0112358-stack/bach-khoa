/* Hình vẽ cấp Trung cấp và Nâng cao */
(() => {
  const F = window.FIG, H = window.FH;
  const { SEA, SEA2, LAND, LAND2, ACC, SUN, INK, MU, ICE, BOX, V, T, C, L, A, R, P, PL, PG, rad, f1 } = H;
  const chart = (x0, y0, w, h, xs, ys, xt, yt) => { // khung trục + nhãn
    let g = L(x0, y0, x0 + w, y0, INK, 1.2) + L(x0, y0, x0, y0 - h, INK, 1.2);
    xs.forEach(([v, s]) => g += L(xt(v), y0, xt(v), y0 + 5, INK, 1) + T(xt(v), y0 + 22, s, 'sm mu'));
    ys.forEach(([v, s]) => g += L(x0 - 5, yt(v), x0, yt(v), INK, 1) + L(x0, yt(v), x0 + w, yt(v), '#e4dccb', 1) + T(x0 - 9, yt(v) + 5, s, 'sm mu', 'end'));
    return g; };

  /* ---------- Trung cấp ---------- */
  F.pangaea = () => { let g = R(0, 0, 800, 380, SEA2, 'opacity=".5"');
    const sa = 'M120,60 L250,50 L330,110 L360,170 L320,240 L270,300 L230,360 L205,360 L200,290 L150,220 L110,150 Z';
    const af = 'M420,40 L560,30 L640,70 L700,160 L690,230 L640,300 L590,360 L560,350 L540,280 L500,240 L470,200 L400,170 L380,110 Z';
    g += P(sa, LAND2, INK, 1.5) + P(af, LAND2, INK, 1.5);
    g += R(150, 230, 470, 34, ACC, 'opacity=".35"') + T(400, 252, 'Hóa thạch Mesosaurus ở cả hai bờ', 'sm');
    g += R(240, 110, 220, 26, '#7c6a9c', 'opacity=".35"') + T(350, 128, 'Đá và núi cổ nối tiếp', 'sm');
    g += A(375, 190, 360, 190, INK) + A(385, 190, 400, 190, INK) + T(220, 180, 'Nam Mỹ', 'h') + T(560, 160, 'Châu Phi', 'h');
    g += T(400, 330, 'Hai bờ khớp nhau như mảnh ghép (sơ đồ đơn giản hóa)', 'sm mu');
    return V(800, 380, g, 'Bằng chứng trôi dạt lục địa'); };

  F.boundaries = () => { const pane = (ox, t, k) => { let g = R(ox, 60, 240, 50, '#c9a77a', `stroke="${INK}"`) + R(ox, 110, 240, 150, '#e7a072', 'opacity=".55"');
      if (k === 0) g += R(ox + 112, 60, 16, 200, '#e0612e') + A(ox + 100, 85, ox + 30, 85, INK) + A(ox + 140, 85, ox + 210, 85, INK) + A(ox + 120, 240, ox + 120, 130, ACC);
      if (k === 1) g += P(`M${ox + 120},60 L${ox + 120},110 L${ox + 170},250`, 'none', INK, 3) + A(ox + 30, 85, ox + 100, 85, INK) + A(ox + 210, 85, ox + 140, 85, INK) + P(`M${ox + 100},60 L${ox + 120},40 L${ox + 140},60Z`, '#8d7a5a');
      if (k === 2) g += L(ox + 120, 60, ox + 120, 260, INK, 3, 'stroke-dasharray="8 5"') + A(ox + 90, 160, ox + 90, 100, INK) + A(ox + 150, 100, ox + 150, 160, INK);
      g += T(ox + 120, 290, t[0], 'h') + T(ox + 120, 312, t[1], 'sm mu') + T(ox + 120, 334, t[2], 'sm mu'); return g; };
    return V(800, 350, pane(20, ['Tách giãn', 'tách xa nhau, vỏ mới', 'Iceland, Đông Phi'], 0) + pane(280, ['Hội tụ', 'xô vào nhau', 'Andes, Himalaya'], 1) + pane(540, ['Chuyển dạng', 'trượt ngang (nhìn từ trên)', 'San Andreas'], 2), 'Ba kiểu ranh giới mảng'); };

  F.subduction = () => { let g = R(0, 90, 800, 290, '#f0c79a', 'opacity=".55"') + R(0, 60, 380, 30, SEA2);
    g += P('M0,90 L360,90 C400,95 430,120 470,170 L640,380 L560,380 L420,200 C395,165 380,140 330,125 L0,125Z', '#5d6b7a', INK, 1.5);
    g += P('M400,90 L800,60 L800,170 L560,170 C520,150 480,120 400,90Z', '#c9a77a', INK, 1.5);
    g += P('M575,78 L610,34 L645,76Z', '#8d7a5a');
    g += P('M520,250 C540,200 590,140 610,40', 'none', '#e0612e', 5, 'stroke-dasharray="8 5"');
    [[430, 150], [470, 190], [510, 230], [550, 270], [600, 320]].forEach(([x, y]) => g += C(x, y, 5, ACC));
    g += A(80, 108, 250, 108, '#fff') + T(160, 150, 'Mảng đại dương (nặng)', 'sm w') + T(660, 120, 'Mảng lục địa (nhẹ)', 'sm');
    g += T(398, 50, 'Rãnh biển sâu', 'sm', 'middle') + L(398, 56, 398, 88, INK, 1) + T(650, 40, 'Núi lửa', 'sm', 'start');
    g += T(470, 300, 'Chấn tiêu động đất', 'sm r', 'end') + T(580, 230, 'macma dâng lên', 'sm', 'start');
    return V(800, 380, g, 'Đới hút chìm'); };

  F.hotspot = () => { let g = R(0, 200, 800, 50, '#5d6b7a') + R(0, 250, 800, 130, '#f0c79a', 'opacity=".55"') + R(0, 120, 800, 80, SEA2);
    const isl = [[140, 'Kauai', '≈ 5 tr. năm', 40], [290, 'Oahu', '≈ 3', 50], [440, 'Maui', '≈ 1', 60], [600, 'Big Island', 'đang phun', 80]];
    isl.forEach(([x, n, a, h]) => { g += P(`M${x - 60},200 L${x},${200 - h - 30} L${x + 60},200Z`, x === 600 ? '#8d7a5a' : '#9aa06b', INK, 1) + T(x, 90 - (x === 600 ? 25 : 0), n, 'sm') + T(x, 108 - (x === 600 ? 25 : 0), a, 'sm mu'); });
    g += P('M560,380 C580,330 590,280 600,210', 'none', '#e0612e', 26, 'opacity=".75"') + T(660, 340, 'Chùm manti (điểm nóng)', 'sm r', 'start');
    g += A(520, 225, 220, 225, '#fff') + T(370, 242, 'Mảng Thái Bình Dương trôi về Tây Bắc', 'sm w');
    return V(800, 380, g, 'Điểm nóng Hawaii'); };

  F.insolation = () => { const cx = 520, cy = 200, r = 160; let g = C(cx, cy, r, SEA2) + P(`M${cx},${cy - r} A${r},${r} 0 0 1 ${cx},${cy + r}`, 'none', MU, 1);
    for (let i = 0; i < 9; i++) { const y = 50 + i * 37; g += L(40, y, cx - Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)), y, SUN, 2); }
    g += L(cx - r, cy - 18, cx - r, cy + 18, ACC, 6) + T(cx - r + 14, cy + 5, 'Xích đạo: chùm tia rơi trên diện hẹp', 'sm', 'start');
    const a = rad(60); g += L(cx - r * Math.cos(a - .12), cy - r * Math.sin(a - .12), cx - r * Math.cos(a + .14), cy - r * Math.sin(a + .14), ACC, 6) + T(cx - r * Math.cos(a) + 18, cy - r * Math.sin(a) + 8, 'Vĩ độ 60°: cùng chùm tia trải rộng gấp đôi', 'sm', 'start');
    g += T(150, 380, 'I = S · cos θ', 'h r');
    return V(800, 390, g, 'Góc chiếu nắng và năng lượng nhận được'); };

  F.cells = () => { const cx = 330, cy = 218, r = 170, y = la => cy - r * Math.sin(rad(la));
    let g = C(cx, cy, r, SEA2, `stroke="${INK}"`) + [0, 30, 60, -30, -60].map(la => { const w = r * Math.cos(rad(la)); return L(cx - w, y(la), cx + w, y(la), MU, 1, 'stroke-dasharray="4 4"'); }).join('');
    const ar = (la, dir) => { const yy = (y(la) + y(la + (la >= 0 ? 30 : -30))) / 2; const dx = 38, dy = dir[1] * 14; let s = ''; for (const x of [-60, 20]) s += A(cx + x, yy - dy / 2, cx + x + dir[0] * dx, yy + dy / 2, ACC); return s; };
    g += ar(0, [-1, 1]) + ar(30, [1, -1]) + ar(60, [-1, 1]) + ar(-0.001, [-1, -1]) + ar(-30, [1, 1]) + ar(-60, [-1, -1]);
    [[0, 'Áp thấp xích đạo (ITCZ) ↑'], [30, 'Áp cao cận chí tuyến ↓'], [60, 'Áp thấp ôn đới ↑'], [-30, 'Áp cao cận chí tuyến ↓'], [-60, 'Áp thấp ôn đới ↑']].forEach(([la, s]) => g += L(cx + r * Math.cos(rad(la)), y(la), 520, y(la), MU, .8) + T(528, y(la) + 5, s, 'sm', 'start'));
    g += L(cx, y(90), 520, y(90), MU, .8) + T(528, y(90) + 5, 'Áp cao địa cực ↓', 'sm', 'start') + T(150, y(15) + 5, 'vòng Hadley', 'sm r', 'end') + T(150, y(45) + 5, 'vòng Ferrel', 'sm r', 'end') + T(150, y(75) + 5, 'vòng cực', 'sm r', 'end') + T(790, 408, '↑ khí bốc lên · ↓ khí chìm xuống', 'sm mu', 'end');
    g += T(cx, y(15) + 24, 'mậu dịch ĐB', 'sm mu') + T(cx, y(45) + 24, 'gió Tây', 'sm mu') + T(cx, y(75) + 18, 'gió Đông cực', 'sm mu') + T(cx, y(-15) - 14, 'mậu dịch ĐN', 'sm mu') + T(cx, y(-45) - 14, 'gió Tây', 'sm mu');
    const loop = (la1, la2, up1) => { const y1 = y(la1), y2 = y(la2), x1 = 70, x2 = 250; const top = up1 ? y1 : y2; return P(`M${x1},${y2} L${x1},${y1} L${x2},${y1} L${x2},${y2} Z`, 'none', INK, 1.4); };
    const cell = (la1, la2, n, rising1) => { const y1 = y(la1), y2 = y(la2), xa = 80, xb = 260; const d = rising1 ? `M${xb},${y1} L${xb},${(y1 + y2) / 2} ` : '';
      return P(`M${xa},${y1} L${xb},${y1} L${xb},${y2} L${xa},${y2} Z`, 'none', '#bbb', 1) + A(rising1 ? xb : xa, (y1 + y2) / 2 + 10, rising1 ? xb : xa, (y1 + y2) / 2 - 10, INK) + T((xa + xb) / 2, (y1 + y2) / 2 + 5, n, 'sm'); };
    return V(800, 415, g, 'Hoàn lưu khí quyển ba vòng'); };

  F.monsoon = () => { const pane = (ox, win) => { let g = R(ox, 40, 370, 280, win ? '#e8eef3' : '#fbf1e3', 'rx="12"') + P(`M${ox},40 L${ox + 370},40 L${ox + 370},120 C${ox + 300},150 ${ox + 260},170 ${ox + 230},210 L${ox + 200},300 L${ox},300Z`, LAND2, MU, 1);
      g += T(ox + 90, 90, 'Lục địa châu Á', 'sm') + T(ox + 300, 260, 'Biển', 'sm b') + C(ox + 225, 205, 6, ACC) + T(ox + 210, 228, 'VN', 'sm r', 'end');
      g += T(ox + 110, 160, win ? 'C' : 'T', 'big') + T(ox + 110, 184, win ? 'áp cao Xibia' : 'áp thấp', 'sm mu');
      g += win ? A(ox + 150, 150, ox + 280, 270, '#3f6fa0') + A(ox + 200, 110, ox + 310, 200, '#3f6fa0') : A(ox + 320, 290, ox + 210, 180, ACC) + A(ox + 280, 300, ox + 160, 220, ACC);
      g += T(ox + 185, 348, win ? 'Mùa đông: gió mùa Đông Bắc, lạnh khô' : 'Mùa hạ: gió mùa Tây Nam, nóng ẩm, mưa', 'h'); return g; };
    return V(800, 360, pane(15, 1) + pane(415, 0), 'Gió mùa châu Á (sơ đồ)'); };

  F.enso = () => { const pane = (oy, nino) => { let g = R(40, oy + 60, 720, 90, SEA2) + R(40, oy + 60, 30, 90, LAND2) + R(730, oy + 60, 30, 90, LAND2);
      g += P(nino ? `M70,${oy + 100} C300,${oy + 105} 500,${oy + 110} 730,${oy + 105} L730,${oy + 60} L70,${oy + 60}Z` : `M70,${oy + 130} C300,${oy + 120} 500,${oy + 90} 730,${oy + 70} L730,${oy + 60} L70,${oy + 60}Z`, '#e7a072', 'none', 0, 'opacity=".85"');
      g += T(55, oy + 172, 'Indonesia', 'sm') + T(745, oy + 172, 'Peru', 'sm');
      const cx = nino ? 420 : 140; g += H.cloud(cx, oy + 20, 1.1, '#cfd8de') + H.cloud(cx + 70, oy + 26, .8, '#dfe6ea');
      g += nino ? A(600, oy + 48, 520, oy + 48, ACC) + T(560, oy + 40, 'mậu dịch yếu', 'sm r') : A(650, oy + 48, 300, oy + 48, ACC) + T(470, oy + 40, 'gió mậu dịch mạnh', 'sm r');
      g += T(400, oy + 196, nino ? 'El Niño: nước ấm lan sang phía Đông, mưa dịch ra giữa Thái Bình Dương' : 'Bình thường / La Niña: nước ấm dồn về phía Tây', 'h'); return g; };
    return V(800, 420, pane(0, 0) + pane(210, 1), 'ENSO'); };

  F.climograph = () => { const hn = [[16.4, 18], [17.2, 26], [19.8, 44], [23.7, 90], [27.4, 188], [29, 240], [29.2, 288], [28.6, 318], [27.5, 265], [24.9, 130], [21.5, 43], [18.2, 23]];
    const hc = [[25.8, 14], [26.7, 4], [27.9, 12], [28.9, 42], [28.3, 220], [27.5, 331], [27.1, 313], [27.1, 268], [26.8, 334], [26.7, 268], [26.4, 114], [25.7, 56]];
    const one = (ox, d, n) => { const x = i => ox + 30 + i * 26, yr = v => 320 - v * .7, yt = t => 320 - (t - 10) * 9.6;
      let g = chart(ox + 20, 320, 320, 250, [[0, 'T1'], [5, 'T6'], [11, 'T12']].map(([i, s]) => [i, s]), [[0, '0'], [100, '100'], [200, '200'], [300, '300']], i => x(i) + 9, yr);
      g += d.map(([t, p], i) => R(x(i), yr(p), 18, 320 - yr(p), SEA)).join('') + PL(d.map(([t], i) => [x(i) + 9, yt(t)]), ACC, 3) + d.map(([t], i) => C(x(i) + 9, yt(t), 3, ACC)).join('');
      [15, 20, 25, 30].forEach(t => g += T(ox + 346, yt(t) + 5, t + '°', 'sm r', 'start'));
      g += T(ox + 180, 30, n, 'h'); return g; };
    return V(800, 380, one(10, hn, 'Hà Nội (Cwa)') + one(410, hc, 'TP. Hồ Chí Minh (Aw)') + T(400, 372, 'Cột: lượng mưa (mm) · Đường đỏ: nhiệt độ (°C) · số liệu trung bình nhiều năm, làm tròn', 'sm mu'), 'Biểu đồ khí hậu Hà Nội và TP. Hồ Chí Minh'); };

  F.meander = () => { let g = R(0, 0, 800, 360, '#dfe8c8', 'opacity=".6"');
    const pts = []; for (let x = 20; x <= 780; x += 6) pts.push([x, 180 + 95 * Math.sin((x - 20) / 760 * 3 * Math.PI)]);
    g += PL(pts, SEA, 34, 'stroke-linecap="round" opacity=".9"') + PL(pts.map(([x, y]) => [x, y + 6 * Math.cos((x - 20) / 760 * 3 * Math.PI)]), '#fff', 1.5, 'stroke-dasharray="6 6"');
    g += `<ellipse cx="400" cy="320" rx="70" ry="18" fill="none" stroke="${SEA}" stroke-width="12" opacity=".7"/>` + T(400, 352, 'Hồ móng ngựa (khúc sông cũ bị bỏ lại)', 'sm');
    g += `<ellipse cx="400" cy="118" rx="44" ry="9" fill="${LAND2}"/>` + T(400, 40, 'Bờ lõm: xói lở', 'sm r') + T(400, 150, 'Bờ lồi: bãi bồi', 'sm') + T(147, 322, 'Bờ lõm', 'sm r') + T(147, 226, 'Bờ lồi', 'sm');
    g += T(790, 26, 'Đường đứt trắng: dòng chảy nhanh nhất', 'sm mu', 'end');
    return V(800, 360, g, 'Khúc uốn sông'); };

  F.karst = () => { let g = R(0, 0, 800, 380, '#eaf4fa') + P('M0,110 L80,110 L95,40 L120,30 L140,110 L300,110 L310,60 L340,55 L350,110 L800,110 L800,380 L0,380Z', '#cfc6b2', INK, 1.2);
    g += P('M500,110 C520,150 560,150 580,110Z', '#eaf4fa', INK, 1) + T(540, 100, 'Phễu karst', 'sm');
    g += `<ellipse cx="380" cy="250" rx="200" ry="70" fill="#5a5146"/>` + R(180, 290, 400, 18, SEA, 'opacity=".9"') + T(380, 330, 'Sông ngầm', 'sm w');
    for (let i = 0; i < 9; i++) { const x = 230 + i * 36; g += PG([[x - 6, 185 + (i % 3) * 3], [x + 6, 185], [x, 215 + (i % 2) * 14]], '#e9dfc9'); if (i % 2) g += PG([[x - 7, 300], [x + 7, 300], [x, 270 - (i % 3) * 6]], '#e9dfc9'); }
    g += T(380, 175, 'Hang động: nhũ đá rủ xuống, măng đá mọc lên', 'sm w');
    for (let i = 0; i < 8; i++) g += L(600 + i * 20, 20, 594 + i * 20, 50, SEA, 2);
    g += L(650, 110, 600, 200, SEA, 1.5, 'stroke-dasharray="4 4"') + T(790, 170, 'nước mưa thấm theo khe nứt', 'sm', 'end') + T(110, 20, 'Tháp đá vôi', 'sm');
    return V(800, 380, g, 'Địa hình karst'); };

  F.population = () => { const x = yr => 70 + (yr - 1750) * 1.95, y = p => 330 - p * 27;
    const d = [[1750, .79], [1800, .98], [1850, 1.26], [1900, 1.65], [1927, 2], [1950, 2.5], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8], [2025, 8.2]], f = [[2025, 8.2], [2050, 9.7], [2085, 10.3], [2100, 10.2]];
    let g = chart(70, 330, 690, 290, [[1750, '1750'], [1800, '1800'], [1850, '1850'], [1900, '1900'], [1950, '1950'], [2000, '2000'], [2050, '2050'], [2100, '2100']], [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10 tỉ']], x, y);
    g += PL(d.map(([a, b]) => [x(a), y(b)]), ACC, 3.5) + PL(f.map(([a, b]) => [x(a), y(b)]), ACC, 3, 'stroke-dasharray="7 6"');
    [[1804, 1], [1927, 2], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]].forEach(([a, b]) => g += C(x(a), y(b), 4.5, INK) + T(x(a) - 8, y(b) - 8, String(a), 'sm', 'end'));
    g += T(x(2085), y(10.3) - 12, 'Đỉnh dự báo ≈ 10,3 tỉ', 'sm r');
    return V(800, 370, g, 'Dân số thế giới 1750–2100'); };

  F.demotrans = () => { const xs = [70, 210, 350, 490, 630, 760];
    let g = xs.slice(0, 5).map((x, i) => R(x, 50, xs[i + 1] - x, 270, i % 2 ? '#f4eedd' : '#fffaf0') + T((x + xs[i + 1]) / 2, 40, 'Giai đoạn ' + (i + 1), 'sm')).join('');
    g += PL([[70, 90], [210, 92], [300, 100], [420, 190], [520, 255], [630, 262], [760, 285]], ACC, 3.5) + PL([[70, 100], [140, 95], [210, 120], [300, 210], [380, 245], [490, 255], [630, 255], [760, 245]], INK, 3.5);
    g += PL([[70, 300], [210, 295], [300, 270], [420, 200], [520, 140], [630, 120], [760, 128]], SEA, 3, 'stroke-dasharray="7 5"');
    g += T(150, 82, 'Tỉ suất sinh', 'sm r') + T(260, 175, 'Tỉ suất tử', 'sm') + T(470, 125, 'Quy mô dân số', 'sm b');
    g += T(140, 345, 'Tiền công nghiệp', 'sm mu') + T(280, 345, 'Bùng nổ', 'sm mu') + T(420, 345, 'Sinh giảm', 'sm mu') + T(560, 345, 'Ổn định', 'sm mu') + T(695, 345, 'Suy giảm', 'sm mu');
    return V(800, 360, g, 'Mô hình chuyển đổi dân số'); };

  F.sectors = () => { const d = [['Việt Nam 1990', 73, 11, 16], ['Việt Nam 2010', 49, 21, 30], ['Việt Nam 2024', 26, 34, 40], ['Nhật Bản ≈ 2023', 3, 23, 74]], col = [LAND, '#a3834a', SEA];
    let g = d.map(([n, a, b, c], i) => { const y = 50 + i * 70; let x = 220, s = T(210, y + 26, n, 'sm', 'end'); [a, b, c].forEach((v, j) => { s += R(x, y, v * 5, 36, col[j]) + (v >= 8 ? T(x + v * 2.5, y + 24, v + '%', 'sm w') : ''); x += v * 5; }); return s; }).join('');
    g += R(220, 340, 18, 18, LAND) + T(244, 354, 'Nông – lâm – ngư', 'sm', 'start') + R(410, 340, 18, 18, '#a3834a') + T(434, 354, 'Công nghiệp – xây dựng', 'sm', 'start') + R(620, 340, 18, 18, SEA) + T(644, 354, 'Dịch vụ', 'sm', 'start');
    return V(800, 370, g, 'Cơ cấu lao động theo khu vực (số làm tròn)'); };

  F.chokepoints = () => { const d = [['Eo Malacca', 23.7], ['Eo Hormuz', 20.9], ['Kênh Suez + ống SUMED', 9.2], ['Bab el-Mandeb', 8.6], ['Các eo Đan Mạch', 4.9], ['Eo Thổ Nhĩ Kỳ (Bosporus)', 3.4]];
    let g = T(30, 30, 'Dầu thô và sản phẩm dầu đi qua (triệu thùng/ngày, ≈ 2023)', 'h', 'start') + d.map(([n, v], i) => T(260, 76 + i * 46, n, 'sm', 'end') + R(270, 58 + i * 46, v * 19, 26, i < 2 ? ACC : SEA) + T(278 + v * 19, 77 + i * 46, String(v).replace('.', ','), 'sm', 'start')).join('');
    return V(800, 350, g + T(790, 340, 'Nguồn: ước tính của EIA, làm tròn', 'sm mu', 'end'), 'Các nút thắt hàng hải'); };

  F.vnmap = () => { const y = la => 40 + (23.6 - la) * 23.5;
    const c = [['Lũng Cú', 23.38], ['Hà Nội', 21.03], ['Vinh', 18.67], ['Huế', 16.46], ['Đà Nẵng', 16.05], ['Quy Nhơn', 13.78], ['Nha Trang', 12.24], ['Đà Lạt', 11.94], ['TP. Hồ Chí Minh', 10.78], ['Cần Thơ', 10.03], ['Mũi Cà Mau', 8.58]];
    let g = L(260, y(23.6), 260, y(8.4), INK, 3);
    for (let la = 9; la <= 23; la++) g += L(254, y(la), 266, y(la), INK, 1.2) + (la % 2 ? T(248, y(la) + 5, la + '°B', 'sm mu', 'end') : '');
    c.forEach(([n, la], i) => g += C(260, y(la), 6, i === 3 ? ACC : SEA) + L(266, y(la), 290 + (i % 2) * 120, y(la), MU, .8) + T(296 + (i % 2) * 120, y(la) + 5, n, i === 3 ? 'sm r' : 'sm', 'start'));
    g += L(180, y(23.44), 540, y(23.44), ACC, 1.5, 'stroke-dasharray="6 4"') + T(550, y(23.44) + 5, 'Chí tuyến Bắc 23°26′', 'sm r', 'start');
    g += L(180, y(16.2), 540, y(16.2), INK, 1.5, 'stroke-dasharray="3 4"') + T(550, y(16.2) + 22, 'Dãy Bạch Mã ≈ 16°B', 'sm', 'start') + T(550, y(16.2) + 42, 'ranh giới khí hậu', 'sm mu', 'start');
    g += T(550, y(11.5), 'Bắc – Nam ≈ 1.650 km', 'h', 'start') + T(550, y(11.5) + 24, '≈ 15 vĩ độ', 'sm mu', 'start');
    return V(800, 400, g, 'Trải dài theo vĩ độ của Việt Nam'); };

  F.vnProfile = () => { const pk = [['Fansipan', 3143], ['Ngọc Linh', 2600], ['Chư Yang Sin', 2442], ['Lang Biang', 2167], ['Bạch Mã', 1450], ['Bà Đen', 986]];
    let g = T(30, 30, 'Một số đỉnh núi (m, làm tròn)', 'h', 'start') + pk.map(([n, h], i) => { const x = 60 + i * 80, hh = h / 3143 * 220; return PG([[x - 28, 290], [x, 290 - hh], [x + 28, 290]], i === 0 ? ACC : '#9aa06b') + T(x, 312 + (i % 2) * 18, n, 'sm') + T(x, 282 - hh, String(h).replace(/\B(?=(\d{3})+$)/, '.'), 'sm mu'); }).join('') + L(20, 290, 500, 290, INK, 1);
    const st = [['Dưới 1.000 m', 85, '#b6c98a'], ['1.000 – 2.000 m', 14, '#d4b97a'], ['Trên 2.000 m', 1, ACC]];
    let y = 60; g += T(530, 40, 'Diện tích đồi núi theo độ cao', 'sm', 'start');
    st.forEach(([n, v, c]) => { const h = v * 2.6; g += R(530, y, 70, Math.max(h, 3), c) + T(610, y + Math.max(h, 3) / 2 + 5, n + ': ' + v + '%', 'sm', 'start'); y += Math.max(h, 3) + 4; });
    return V(800, 330, g, 'Địa hình Việt Nam'); };

  F.vnClimate = () => { const base = 330, sc = 280 / 3200;
    const mtn = (ox, top, belts, n) => { let g = '';
      belts.forEach(([a, b, c]) => { const ya = base - a * sc, yb = base - Math.min(b, top) * sc; if (a >= top) return; const wa = (top - a) / top * 120, wb = (top - Math.min(b, top)) / top * 120;
        g += PG([[ox - wa, ya], [ox - wb, yb], [ox + wb, yb], [ox + wa, ya]], c); if (b < top) g += L(ox - wb - 8, yb, ox - wb - 34, yb, MU, 1) + T(ox - wb - 38, yb + 5, String(b).replace(/\B(?=(\d{3})+$)/, '.') + ' m', 'sm mu', 'end'); });
      g += T(ox, base + 24, n, 'h'); return g; };
    const nb = [[0, 650, '#7fae6a'], [650, 2600, '#b8cf9a'], [2600, 3200, '#dfe9ef']], nn = [[0, 950, '#7fae6a'], [950, 2600, '#b8cf9a']];
    let g = mtn(200, 3143, nb, 'Miền Bắc (Hoàng Liên Sơn)') + mtn(470, 2400, nn, 'Miền Nam (Tây Nguyên)');
    [['#dfe9ef', 'Ôn đới gió mùa trên núi', ['trên 2.600 m']], ['#b8cf9a', 'Cận nhiệt gió mùa trên núi', ['tới 2.600 m']], ['#7fae6a', 'Nhiệt đới gió mùa', ['Bắc: dưới 600–700 m', 'Nam: dưới 900–1.000 m']]].forEach(([c, t, s], i) => g += R(590, 60 + i * 76, 22, 22, c, `stroke="${MU}"`) + T(620, 76 + i * 76, t, 'sm', 'start') + s.map((x, k) => T(620, 96 + k * 19 + i * 76, x, 'sm mu', 'start')).join(''));
    return V(800, 370, g, 'Đai cao khí hậu Việt Nam'); };

  /* ---------- Nâng cao ---------- */
  F.geotime = () => { const x = ma => 40 + (4540 - ma) / 4540 * 720;
    const eon = [[4540, 4000, 'Hỏa thành', '#b46a5a'], [4000, 2500, 'Thái cổ', '#c98a6b'], [2500, 538.8, 'Nguyên sinh', '#d9b27a'], [538.8, 0, '', '#7fae6a']];
    let g = T(40, 30, 'Liên đại (triệu năm trước)', 'h', 'start') + eon.map(([a, b, n, c]) => R(x(a), 50, x(b) - x(a), 44, c) + (n ? T((x(a) + x(b)) / 2, 78, n, 'sm w') : '')).join('');
    [4540, 4000, 2500, 538.8, 0].forEach(v => g += T(x(v), 112, String(v).replace('.', ','), 'sm mu'));
    g += L(x(2400), 94, x(2400), 140, ACC, 1.5) + T(x(2400), 156, 'Oxy hóa lớn ≈ 2.400', 'sm r');
    const X2 = ma => 40 + (538.8 - ma) / 538.8 * 720; g += P(`M${x(538.8)},94 L40,210 M${x(0)},94 L760,210`, 'none', MU, 1, 'stroke-dasharray="4 4"');
    const era = [[538.8, 251.9, 'Cổ sinh', '#8fb6a0'], [251.9, 66, 'Trung sinh', '#7fae6a'], [66, 0, 'Tân sinh', '#e6cf6a']];
    g += era.map(([a, b, n, c]) => R(X2(a), 212, X2(b) - X2(a), 44, c) + T((X2(a) + X2(b)) / 2, 240, n, 'sm')).join('') + T(40, 200, 'Liên đại Hiển sinh', 'sm', 'start');
    [538.8, 251.9, 66, 0].forEach(v => g += T(X2(v), 274, String(v).replace('.', ','), 'sm mu'));
    g += T(X2(251.9), 300, 'Tuyệt chủng Permi', 'sm r') + T(X2(66), 300, 'Tiểu hành tinh, hết khủng long', 'sm r') + T(X2(0), 330, 'Loài người: ≈ 0,3', 'sm', 'end');
    return V(800, 340, g, 'Thang thời gian địa chất'); };

  F.shadow = () => { const cx = 260, cy = 200, R0 = 165, pt = th => [cx + R0 * Math.sin(rad(th)), cy - R0 * Math.cos(rad(th))];
    let g = C(cx, cy, R0, '#e7a072', 'opacity=".5"') + C(cx, cy, 90, '#f0b44c') + C(cx, cy, 32, '#ffe08a');
    const arc = (a, b, s) => { const [x1, y1] = pt(a), [x2, y2] = pt(b); return P(`M${f1(x1)},${f1(y1)} A${R0},${R0} 0 0 1 ${f1(x2)},${f1(y2)}`, 'none', ACC, 8, 'opacity=".85"'); };
    g += arc(104, 140) + P(`M${f1(pt(-140)[0])},${f1(pt(-140)[1])} A${R0},${R0} 0 0 1 ${f1(pt(-104)[0])},${f1(pt(-104)[1])}`, 'none', ACC, 8, 'opacity=".85"');
    const [fx, fy] = pt(0); [30, 60, 90, -45, -90].forEach(th => { const [x, y] = pt(th); g += L(fx, fy, x, y, INK, 1.5); });
    const [x5, y5] = pt(160); g += PL([[fx, fy], [cx + 30, cy - 70], [cx + 10, cy + 40], [x5, y5]], INK, 1.5);
    g += C(fx, fy, 7, ACC) + T(fx, fy - 14, 'Động đất', 'sm r');
    g += T(470, 70, 'Vùng bóng sóng P: 104° – 140°', 'sm r', 'start') + T(470, 98, 'Sóng S không qua được nhân ngoài lỏng', 'sm', 'start') + T(470, 122, '→ không có sóng S quá 104°', 'sm', 'start');
    g += T(470, 170, 'Nhân ngoài lỏng', 'sm', 'start') + T(470, 194, 'Nhân trong rắn (Lehmann, 1936)', 'sm', 'start') + T(470, 236, 'Moho ≈ 7–70 km', 'sm mu', 'start') + T(470, 260, 'Gutenberg ≈ 2.900 km', 'sm mu', 'start') + T(470, 284, 'Lehmann ≈ 5.150 km', 'sm mu', 'start');
    return V(800, 380, g, 'Vùng bóng sóng địa chấn'); };

  F.magnetic = () => { const cx = 200, cy = 190; let g = '';
    for (const k of [60, 95, 130]) g += `<ellipse cx="${cx - k * .55}" cy="${cy}" rx="${k * .6}" ry="${k}" fill="none" stroke="${SEA}" stroke-width="1.4" transform="rotate(-10 ${cx} ${cy})"/><ellipse cx="${cx + k * .55}" cy="${cy}" rx="${k * .6}" ry="${k}" fill="none" stroke="${SEA}" stroke-width="1.4" transform="rotate(-10 ${cx} ${cy})"/>`;
    g += C(cx, cy, 55, LAND) + L(cx, cy - 90, cx, cy + 90, INK, 2) + L(cx + 16, cy - 90, cx - 16, cy + 90, ACC, 2.5) + T(cx - 4, cy - 98, 'Bắc địa lý', 'sm', 'end') + T(cx + 18, cy - 98, 'Bắc từ', 'sm r', 'start');
    const ox = 470; let s = ''; const w = [30, 18, 26, 14, 40];
    let x = 600; s += R(x - 6, 80, 12, 220, '#e0612e'); let l = x - 6, r = x + 6;
    w.forEach((ww, i) => { l -= ww; s += R(l, 80, ww, 220, i % 2 ? '#fff' : INK, `stroke="${INK}" stroke-width=".5"`); s += R(r, 80, ww, 220, i % 2 ? '#fff' : INK, `stroke="${INK}" stroke-width=".5"`); r += ww; });
    g += s + T(600, 70, 'Sống núi', 'sm r') + T(600, 324, 'Dải từ tính đối xứng: đen = thuận, trắng = đảo', 'sm') + A(560, 340, 470, 340, INK) + A(640, 340, 730, 340, INK);
    return V(800, 360, g, 'Từ trường và các dải cổ từ'); };

  F.isostasy = () => { let g = R(0, 150, 800, 230, '#e7a072', 'opacity=".55"') + T(700, 360, 'Manti (ρ ≈ 3,3)', 'sm');
    const blk = (x, w, top, bot, n) => R(x, top, w, bot - top, '#c9a77a', `stroke="${INK}"`) + T(x + w / 2, top - 8, n, 'sm');
    g += blk(60, 160, 120, 230, 'Đồng bằng') + blk(240, 160, 40, 330, 'Núi cao') + blk(420, 160, 100, 250, 'Cao nguyên');
    g += L(20, 150, 780, 150, MU, 1, 'stroke-dasharray="6 4"') + T(780, 144, 'mặt manti tham chiếu', 'sm mu', 'end');
    g += L(410, 232, 410, 328, INK, 1.5) + L(404, 232, 416, 232, INK, 1.5) + L(404, 328, 416, 328, INK, 1.5) + T(404, 300, 'rễ núi', 'sm', 'end') + T(690, 60, 'Vỏ (ρ ≈ 2,8)', 'sm');
    g += T(690, 210, 'Núi càng cao,', 'sm', 'middle') + T(690, 232, 'rễ càng sâu (Airy)', 'sm', 'middle');
    return V(800, 380, g, 'Cân bằng đẳng tĩnh'); };

  F.greenhouse = () => { let g = R(0, 300, 800, 80, LAND2) + R(0, 120, 800, 70, SEA2, 'opacity=".55"') + T(60, 160, 'Khí quyển (khí nhà kính)', 'sm', 'start');
    g += A(140, 20, 140, 290, SUN) + T(150, 50, 'Mặt Trời tới: 340', 'sm', 'start') + A(200, 290, 250, 20, '#bba15a') + T(260, 40, 'Phản xạ: 100', 'sm', 'start');
    g += A(470, 300, 470, 200, ACC) + T(460, 250, 'Mặt đất phát: 398', 'sm r', 'end');
    g += A(560, 190, 560, 290, ACC) + T(570, 250, 'Khí quyển phát xuống: 342', 'sm r', 'start');
    g += A(700, 120, 700, 20, ACC) + T(690, 40, 'Ra vũ trụ: 240', 'sm r', 'end');
    g += T(400, 350, 'Đơn vị W/m², trung bình toàn cầu (làm tròn, giản lược)', 'sm mu');
    return V(800, 380, g, 'Cân bằng năng lượng Trái Đất'); };

  F.milank = () => { let g = '';
    g += `<ellipse cx="140" cy="170" rx="100" ry="70" fill="none" stroke="${INK}" stroke-width="1.5"/>` + C(140, 170, 100, 'none', `stroke="${MU}" stroke-dasharray="5 5"`) + C(110, 170, 10, SUN) + T(140, 290, 'Độ lệch tâm', 'h') + T(140, 312, '≈ 100 và 405 nghìn năm', 'sm mu');
    g += C(400, 170, 40, SEA) + L(400 - 75 * Math.sin(rad(22)), 170 + 75 * Math.cos(rad(22)), 400 + 75 * Math.sin(rad(22)), 170 - 75 * Math.cos(rad(22)), INK, 2) + L(400 - 75 * Math.sin(rad(25)), 170 + 75 * Math.cos(rad(25)), 400 + 75 * Math.sin(rad(25)), 170 - 75 * Math.cos(rad(25)), ACC, 2) + L(400, 80, 400, 260, MU, 1, 'stroke-dasharray="4 4"');
    g += T(400, 290, 'Độ nghiêng 22,1° – 24,5°', 'h') + T(400, 312, '≈ 41 nghìn năm', 'sm mu');
    g += C(660, 190, 40, SEA) + L(660, 190, 690, 90, ACC, 2) + `<ellipse cx="660" cy="92" rx="34" ry="9" fill="none" stroke="${INK}" stroke-dasharray="4 3"/>` + L(660, 190, 660, 80, MU, 1, 'stroke-dasharray="4 4"');
    g += T(660, 290, 'Tiến động', 'h') + T(660, 312, '≈ 19 – 23 nghìn năm', 'sm mu');
    return V(800, 330, g, 'Ba chu kỳ Milankovitch'); };

  F.co2 = () => { const x = yr => 80 + (yr - 1958) * 10.3, y = c => 330 - (c - 170) * 1.05;
    const d = [[1958, 315.2], [1960, 316.9], [1970, 325.7], [1980, 338.8], [1990, 354.4], [2000, 369.7], [2010, 389.9], [2020, 414.2], [2024, 424.6]];
    let g = chart(80, 330, 690, 280, [[1960, '1960'], [1980, '1980'], [2000, '2000'], [2020, '2020']], [[180, '180'], [250, '250'], [300, '300'], [350, '350'], [400, '400'], [425, '']], x, y);
    g += R(80, y(300), 690, y(180) - y(300), SEA2, 'opacity=".45"') + T(425, y(240) + 5, 'Dao động tự nhiên 800.000 năm qua: ≈ 180 – 300 ppm', 'sm b');
    g += PL(d.map(([a, b]) => [x(a), y(b)]), ACC, 3.5) + T(x(2024) - 4, y(424.6) - 10, '≈ 425 ppm (2024)', 'sm r', 'end') + T(x(1960) + 6, y(316.9) - 10, '≈ 315 ppm (1958)', 'sm r', 'start');
    return V(800, 370, g + T(30, 30, 'CO₂ (ppm) ở Mauna Loa', 'sm', 'start'), 'Nồng độ CO2'); };

  F.thc = () => { let g = R(30, 40, 740, 300, SEA2, 'rx="16" opacity=".6"') + T(120, 64, 'Đại Tây Dương', 'sm') + T(400, 64, 'Ấn Độ Dương', 'sm') + T(650, 64, 'Thái Bình Dương', 'sm') + T(400, 330, 'Nam Đại Dương (quanh Nam Cực)', 'sm');
    g += PL([[660, 235], [660, 120], [430, 120], [430, 175], [190, 175], [125, 100]], ACC, 5, 'marker-end="url(#AR)"') + C(110, 92, 11, '#3f6fa0') + T(140, 96, 'chìm xuống', 'sm', 'start');
    g += PL([[105, 110], [90, 290], [660, 290], [660, 250]], '#3f6fa0', 5, 'stroke-dasharray="10 6" marker-end="url(#AR)"') + PL([[430, 290], [430, 195]], '#3f6fa0', 4, 'stroke-dasharray="10 6" marker-end="url(#AR)"');
    g += T(445, 240, 'trồi lên', 'sm b', 'start') + T(675, 230, 'trồi lên', 'sm b', 'start');
    g += R(560, 352, 30, 8, ACC) + T(596, 362, 'nước mặt ấm', 'sm', 'start') + R(300, 352, 30, 8, '#3f6fa0') + T(336, 362, 'nước sâu lạnh, mặn', 'sm', 'start');
    return V(800, 375, g, 'Băng chuyền đại dương (sơ đồ)'); };

  F.ekman = () => { let g = T(200, 30, 'Xoắn ốc Ekman (bán cầu Bắc, nhìn từ trên)', 'sm') + A(200, 300, 200, 70, '#3f6fa0') + T(212, 80, 'Gió', 'sm b', 'start');
    for (let i = 0; i < 6; i++) { const a = rad(45 + i * 28), len = 150 * Math.exp(-i * .35); g += A(200, 300, 200 + len * Math.sin(a), 300 - len * Math.cos(a), i ? MU : ACC); }
    g += A(200, 300, 330, 300, ACC) + L(200, 300, 330, 300, ACC, 5, 'opacity=".35"') + T(200, 336, 'Vận chuyển tổng: 90° bên phải hướng gió', 'sm r', 'start');
    g += R(490, 70, 290, 240, SEA2, 'opacity=".6"') + R(490, 70, 40, 240, LAND2) + T(510, 60, 'Bờ', 'sm');
    g += A(580, 120, 740, 120, ACC) + A(720, 280, 560, 170, '#3f6fa0') + T(660, 148, 'nước mặt bị đẩy ra khơi', 'sm r') + T(660, 300, 'nước sâu lạnh trồi lên', 'sm b');
    g += `<circle cx="570" cy="92" r="10" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + L(563, 85, 577, 99, INK, 1.5) + L(577, 85, 563, 99, INK, 1.5) + T(588, 97, 'gió thổi về Bắc (vào trong)', 'sm', 'start');
    g += T(635, 340, 'Mặt cắt Tây – Đông, bán cầu Bắc', 'sm mu');
    return V(800, 360, g, 'Vận chuyển Ekman và nước trồi'); };

  F.tideTheory = () => { const cx = 260, cy = 190; let g = `<ellipse cx="${cx}" cy="${cy}" rx="150" ry="104" fill="${SEA2}"/>` + C(cx, cy, 95, LAND) + C(690, cy, 26, '#cfcfcf') + T(690, cy + 48, 'Mặt Trăng', 'sm');
    g += A(cx + 100, cy, cx + 190, cy, ACC) + A(cx, cy, cx + 60, cy, MU) + A(cx - 100, cy, cx - 70, cy, MU);
    g += T(cx + 140, cy - 16, 'hút mạnh', 'sm r') + T(cx + 30, cy - 12, 'tâm', 'sm') + T(cx - 85, cy - 14, 'hút yếu', 'sm');
    g += A(cx - 100, cy + 40, cx - 175, cy + 40, ACC) + T(cx - 120, cy + 70, 'sau khi trừ lực ở tâm:', 'sm mu') + T(cx - 120, cy + 90, 'phình cả phía xa', 'sm mu');
    g += T(560, 60, 'Lực tạo triều ∝ M / d³', 'h r') + T(560, 90, 'Mặt Trăng : Mặt Trời ≈ 2,2 : 1', 'sm');
    return V(800, 360, g, 'Lực tạo triều'); };

  F.hydrograph = () => { const x = h => 80 + h * 12, y = q => 330 - q * 2.2;
    let g = chart(80, 330, 650, 270, [[0, '0'], [12, '12'], [24, '24'], [36, '36'], [48, '48 giờ']], [[0, '0'], [40, '40'], [80, '80'], [120, '120']], x, y);
    for (let h = 2; h < 10; h++) g += R(x(h), 50, 11, 10 + Math.sin((h - 2) / 7 * Math.PI) * 40, '#3f6fa0');
    g += T(x(6), 42, 'Mưa', 'sm b');
    const nat = [], urb = []; for (let h = 0; h <= 54; h += 1) { nat.push([x(h), y(8 + 52 * Math.exp(-(((h - 22) / 9) ** 2)))]); urb.push([x(h), y(8 + 115 * Math.exp(-(((h - 11) / 4.5) ** 2)))]); }
    g += PL(nat, LAND, 3.5) + PL(urb, ACC, 3.5) + T(x(26), y(66), 'Lưu vực có rừng', 'sm', 'start') + T(x(13), y(126), 'Đô thị hóa: đỉnh cao và sớm hơn', 'sm r', 'start');
    g += L(x(6), 300, x(22), 300, INK, 1.5, 'marker-end="url(#AR)"') + T(x(14), 294, 'thời gian trễ', 'sm');
    return V(800, 370, g + T(30, 30, 'Lưu lượng (m³/s)', 'sm', 'start'), 'Đường quá trình lũ'); };

  F.aquifer = () => { let g = R(0, 0, 800, 380, '#eaf4fa') + P('M0,80 L200,60 L800,120 L800,380 L0,380Z', '#d9c7a0') + P('M0,140 L200,120 L800,170', 'none', SEA, 2.5, 'stroke-dasharray="8 5"') + T(620, 158, 'Mặt nước ngầm', 'sm b');
    g += P('M0,200 L800,230 L800,260 L0,230Z', '#9c8a73') + T(500, 245, 'Tầng cách nước (sét)', 'sm w');
    g += P('M0,230 L800,260 L800,330 L0,300Z', '#b9cfe0') + T(500, 300, 'Tầng chứa nước có áp', 'sm');
    g += P('M0,80 L60,72 L60,230 L0,230Z', '#b9cfe0', 'none', 0, 'opacity=".7"') + T(70, 50, 'Miền nạp (vùng cao)', 'sm', 'start');
    for (let i = 0; i < 5; i++) g += L(20 + i * 10, 20, 15 + i * 10, 50, SEA, 2);
    g += R(560, 60, 8, 210, INK) + P('M560,60 C540,30 520,30 515,60', 'none', SEA, 3) + T(600, 50, 'Giếng phun (artesian)', 'sm', 'start');
    g += R(330, 80, 8, 70, INK) + P('M250,136 C300,150 320,165 334,168 C348,165 370,150 420,140', 'none', ACC, 2) + T(334, 192, 'Phễu hạ thấp do bơm', 'sm r');
    g += T(150, 105, 'Đới thông khí', 'sm mu') + T(140, 180, 'Tầng chứa nước không áp', 'sm');
    return V(800, 380, g, 'Nước ngầm'); };

  F.spectral = () => { const x = w => 80 + (w - .4) * 320, y = r => 320 - r * 520;
    const veg = [[.4, .04], [.45, .05], [.55, .12], [.62, .05], [.68, .04], [.72, .25], [.8, .48], [1.1, .5], [1.3, .42], [1.45, .2], [1.6, .32], [1.8, .28], [1.95, .1], [2.2, .2], [2.4, .12], [2.5, .1]];
    const soil = [[.4, .1], [.6, .18], [.8, .24], [1.2, .3], [1.6, .36], [1.9, .3], [2.2, .38], [2.5, .34]];
    const wat = [[.4, .08], [.5, .07], [.6, .04], [.7, .02], [.9, .005], [1.2, 0], [2.5, 0]];
    let g = chart(80, 320, 680, 290, [[.5, '0,5'], [1, '1,0'], [1.5, '1,5'], [2, '2,0'], [2.5, '2,5 μm']], [[0, '0'], [.2, '20%'], [.4, '40%']], x, y);
    [[.45, .52, '#4a74c9', 'Lam'], [.53, .59, '#4f9a4a', 'Lục'], [.63, .69, '#c9483a', 'Đỏ'], [.76, .9, '#9a5a3a', 'NIR']].forEach(([a, b, c, n]) => g += R(x(a), 40, x(b) - x(a), 280, c, 'opacity=".15"') + T((x(a) + x(b)) / 2, 36, n, 'sm'));
    g += PL(veg.map(([a, b]) => [x(a), y(b)]), '#3d8a3a', 3) + PL(soil.map(([a, b]) => [x(a), y(b)]), '#a3834a', 3) + PL(wat.map(([a, b]) => [x(a), y(b)]), '#3f6fa0', 3);
    g += T(x(1.05), y(.5) - 10, 'Thực vật', 'sm') + T(x(2.2), y(.38) - 10, 'Đất', 'sm') + T(x(1.2), y(0) - 10, 'Nước', 'sm b');
    return V(800, 360, g + T(20, 24, 'Hệ số phản xạ', 'sm', 'start'), 'Đường cong phổ phản xạ'); };

  F.trilateration = () => { const pts = [[260, 130, 124], [470, 110, 130], [360, 300, 109]]; let g = '';
    pts.forEach(([x, y, r], i) => g += C(x, y, r, 'none', `stroke="${[SEA, ACC, '#7c6a9c'][i]}" stroke-width="2.5"`) + R(x - 10, y - 6, 20, 12, INK) + L(x - 22, y, x + 22, y, INK, 3) + T(x, y - 14, 'Vệ tinh ' + (i + 1), 'sm'));
    g += C(368, 191, 8, ACC) + T(380, 210, 'Máy thu', 'h r', 'start');
    g += T(640, 120, 'Mỗi vệ tinh cho', 'sm') + T(640, 144, 'một mặt cầu khoảng cách', 'sm') + T(640, 190, 'Giao của các mặt cầu', 'sm') + T(640, 214, '= vị trí', 'sm') + T(640, 260, 'Vệ tinh thứ 4: sửa', 'sm r') + T(640, 284, 'sai số đồng hồ máy thu', 'sm r');
    return V(800, 400, g + T(300, 395, 'Minh họa trên mặt phẳng', 'sm mu'), 'Định vị bằng giao hội khoảng cách'); };

  F.gisLayers = () => { const ly = [['Kết quả: vùng nguy cơ sạt lở', '#e7a072'], ['Lượng mưa (raster)', '#b9cfe0'], ['Thảm phủ rừng (vector vùng)', '#b6c98a'], ['Đường giao thông (vector đường)', '#ddd'], ['Độ dốc từ DEM (raster)', '#d9c7a0']];
    let g = ''; ly.forEach(([n, c], i) => { const y = 40 + i * 62; g += PG([[120, y + 40], [420, y + 40], [520, y], [220, y]], c, `stroke="${INK}" stroke-width="1" opacity=".95"`) + T(540, y + 26, n, i ? 'sm' : 'sm r', 'start'); });
    g += PL([[250, 290], [300, 270], [340, 285], [400, 262]], '#6f6a5e', 3) + C(330, 70, 14, ACC, 'opacity=".7"') + C(380, 60, 9, ACC, 'opacity=".7"');
    g += T(320, 370, 'Chồng xếp các lớp: R = Σ wᵢ · Xᵢ', 'h');
    return V(800, 385, g, 'Chồng xếp lớp trong GIS'); };

  F.dem = () => { const z = [[90, 85, 80, 78, 80], [84, 76, 70, 66, 72], [78, 68, 58, 52, 60], [74, 62, 50, 41, 46], [76, 64, 49, 35, 30]];
    const s = 62, ox = 60, oy = 40; let g = '';
    z.forEach((row, i) => row.forEach((v, j) => { const t = (v - 30) / 60; g += R(ox + j * s, oy + i * s, s, s, `rgb(${Math.round(120 + 110 * t)},${Math.round(160 + 40 * t)},${Math.round(110 + 40 * t)})`, 'stroke="#fff"') + T(ox + j * s + s / 2, oy + i * s + 22, v, 'sm'); }));
    const acc = z.map(r => r.map(() => 1)); const dir = [];
    const cells = []; z.forEach((r, i) => r.forEach((v, j) => cells.push([v, i, j]))); cells.sort((a, b) => b[0] - a[0]);
    cells.forEach(([v, i, j]) => { let best = null, bv = v; for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { if (!di && !dj) continue; const a = i + di, b = j + dj; if (z[a] && z[a][b] !== undefined) { const drop = (v - z[a][b]) / Math.hypot(di, dj); if (drop > 0 && (best === null || drop > bv)) { best = [a, b]; bv = drop; } } }
      if (best) { acc[best[0]][best[1]] += acc[i][j]; const x1 = ox + j * s + s / 2, y1 = oy + i * s + s / 2 + 12, x2 = ox + best[1] * s + s / 2, y2 = oy + best[0] * s + s / 2 + 12; g += A(x1, y1, x1 + (x2 - x1) * .55, y1 + (y2 - y1) * .55, '#2f5f80'); } });
    const ox2 = 440; z.forEach((row, i) => row.forEach((v, j) => { const a = acc[i][j]; g += R(ox2 + j * s, oy + i * s, s, s, a >= 10 ? SEA : a >= 4 ? '#7fb0cc' : '#e6eef2', 'stroke="#fff"') + T(ox2 + j * s + s / 2, oy + i * s + 38, a, a >= 10 ? 'sm w' : 'sm'); }));
    g += T(ox + 2.5 * s, 375, 'Độ cao (m) và hướng chảy D8', 'sm') + T(ox2 + 2.5 * s, 375, 'Tích lũy dòng chảy (số ô đổ về)', 'sm');
    return V(800, 385, g, 'Mô hình số độ cao và hướng dòng chảy'); };

  F.greatCircle = () => { const lon0 = 95, lon1 = 255, lat0 = -5, lat1 = 72, mY = la => Math.log(Math.tan(Math.PI / 4 + rad(la) / 2));
    const X = lo => 40 + (lo - lon0) / (lon1 - lon0) * 720, Y = la => 340 - (mY(la) - mY(lat0)) / (mY(lat1) - mY(lat0)) * 310;
    let g = R(40, 30, 720, 310, '#eaf2f6');
    for (let la = 0; la <= 70; la += 10) g += L(40, Y(la), 760, Y(la), '#c9d9e2', 1) + T(36, Y(la) + 5, la + '°', 'sm mu', 'end');
    for (let lo = 100; lo <= 250; lo += 30) g += L(X(lo), 30, X(lo), 340, '#c9d9e2', 1) + T(X(lo), 358, (lo <= 180 ? lo + '°Đ' : (360 - lo) + '°T'), 'sm mu');
    const a = [21.03, 105.85], b = [34.05, 241.76]; const v = ([la, lo]) => [Math.cos(rad(la)) * Math.cos(rad(lo)), Math.cos(rad(la)) * Math.sin(rad(lo)), Math.sin(rad(la))];
    const va = v(a), vb = v(b), om = Math.acos(va.reduce((s, x, i) => s + x * vb[i], 0)); const gc = [];
    for (let t = 0; t <= 1.0001; t += .02) { const k1 = Math.sin((1 - t) * om) / Math.sin(om), k2 = Math.sin(t * om) / Math.sin(om); const p = va.map((x, i) => k1 * x + k2 * vb[i]); let lo = Math.atan2(p[1], p[0]) * 180 / Math.PI; if (lo < 0) lo += 360; gc.push([X(lo), Y(Math.asin(p[2]) * 180 / Math.PI)]); }
    g += PL(gc, ACC, 3.5) + L(X(a[1]), Y(a[0]), X(b[1]), Y(b[0]), INK, 2, 'stroke-dasharray="8 6"');
    g += C(X(a[1]), Y(a[0]), 7, ACC) + T(X(a[1]) + 10, Y(a[0]) + 22, 'Hà Nội', 'h', 'start') + C(X(b[1]), Y(b[0]), 7, ACC) + T(X(b[1]) - 10, Y(b[0]) + 24, 'Los Angeles', 'h', 'end');
    [[35.7, 139.7, 'Tokyo'], [61.2, 210.1, 'Anchorage']].forEach(([la, lo, n]) => g += C(X(lo), Y(la), 4, INK) + T(X(lo) + 8, Y(la) + 5, n, 'sm', 'start'));
    g += T(400, 54, 'Đỏ: vòng tròn lớn – ngắn nhất (≈ 12.300 km) · Đứt: giữ một hướng la bàn', 'sm');
    return V(800, 370, g, 'Đường ngắn nhất trên mặt cầu'); };

  F.unclos = () => { const x = nm => 140 + nm * 1.7; let g = R(0, 0, 800, 380, '#eaf4fa') + P(`M0,90 L140,90 L140,380 L0,380Z`, LAND2) + P(`M140,110 L${x(200)},150 L${x(300)},200 L${x(360)},320 L800,340 L800,380 L140,380Z`, '#c9b48a');
    const zs = [[0, 12, 'Lãnh hải', '12', '#3f6fa0'], [12, 24, 'Tiếp giáp', '24', '#6f98b8'], [24, 200, 'Vùng đặc quyền kinh tế', '200', '#9cbfd6']];
    zs.forEach(([a, b, n, m, c]) => g += R(x(a), 90, x(b) - x(a), 22, c) + L(x(b), 80, x(b), 120, INK, 1) + T(x(b), 74, m + ' hl', 'sm'));
    g += T(x(112), 106, 'Vùng đặc quyền kinh tế (EEZ)', 'sm w') + T(x(6), 140, 'Lãnh hải 12 hl', 'sm', 'start') + T(x(6), 160, 'Tiếp giáp 24 hl', 'sm mu', 'start');
    g += L(140, 70, 140, 380, ACC, 2.5) + T(140, 56, 'Đường cơ sở', 'sm r') + T(70, 76, 'Nội thủy ←', 'sm', 'middle');
    g += R(x(200), 90, x(350) - x(200), 22, 'none', `stroke="${INK}" stroke-dasharray="5 4"`) + T(x(275), 106, 'Biển cả', 'sm') + T(x(350), 74, '350 hl', 'sm');
    g += P(`M140,${210} L${x(350)},${210}`, 'none', '#8d6a3a', 4, 'marker-end="url(#AR)"') + T(x(180), 236, 'Thềm lục địa: ≥ 200 hl, có thể tới 350 hl', 'sm');
    g += T(400, 290, 'Đáy biển quốc tế: di sản chung của nhân loại', 'sm mu');
    return V(800, 380, g, 'Các vùng biển theo UNCLOS'); };

  F.risk = () => { let g = C(320, 150, 115, '#e7a072', 'opacity=".55"') + C(480, 150, 115, SEA2, 'opacity=".7"') + C(400, 270, 115, '#b6c98a', 'opacity=".6"');
    g += T(270, 120, 'Hiểm họa (H)', 'h') + T(270, 142, 'bão, lũ, động đất', 'sm mu') + T(530, 120, 'Phơi nhiễm (E)', 'h') + T(530, 142, 'người, nhà, tài sản', 'sm mu') + T(400, 330, 'Dễ bị tổn thương (V)', 'h') + T(400, 352, 'nghèo, nhà yếu, thiếu cảnh báo', 'sm mu');
    g += T(400, 205, 'RỦI RO', 'h r');
    g += T(700, 300, '÷ Năng lực', 'sm', 'middle') + T(700, 322, 'ứng phó (C)', 'sm', 'middle');
    return V(800, 390, g, 'Các thành phần của rủi ro thiên tai'); };

  F.christaller = () => { const cx = 400, cy = 195, r = 26; let g = '';
    const hex = (x, y, rr, st, w, fill = 'none') => PG(Array.from({ length: 6 }, (_, k) => [x + rr * Math.cos(rad(60 * k + 30)), y + rr * Math.sin(rad(60 * k + 30))]), fill, `stroke="${st}" stroke-width="${w}"`);
    const pts = []; for (let q = -6; q <= 6; q++) for (let s = -6; s <= 6; s++) { const x = cx + r * Math.sqrt(3) * (q + s / 2), y = cy + r * 1.5 * s; if (Math.hypot(x - cx, y - cy) < 175) pts.push([x, y, q, s]); }
    pts.forEach(([x, y]) => g += hex(x, y, r, '#d8cdb5', 1));
    const isB = (q, s) => { const qq = q - s, ss = s; return ((q - s) % 3 === 0) && (q !== 0 || s !== 0); };
    pts.forEach(([x, y, q, s]) => { const k = ((q % 3) + 3) % 3, m = ((s % 3) + 3) % 3; if (q === 0 && s === 0) return; if ((q + 2 * s) % 3 === 0 && Math.hypot(x - cx, y - cy) < 100) g += hex(x, y, r * Math.sqrt(3), MU, 1.5) + C(x, y, 8, SEA); else g += C(x, y, 3.5, INK); });
    g += hex(cx, cy, r * 3, ACC, 2.5) + C(cx, cy, 13, ACC);
    g += T(620, 80, '● đỏ: thành phố (A)', 'sm r', 'start') + T(620, 106, '● xanh: thị trấn (B)', 'sm b', 'start') + T(620, 132, '• đen: làng (C)', 'sm', 'start') + T(620, 170, 'Mỗi cấp phục vụ', 'sm mu', 'start') + T(620, 192, 'một vùng lục giác', 'sm mu', 'start');
    return V(800, 390, g, 'Lý thuyết vị trí trung tâm (sơ đồ)'); };

  F.thunen = () => { const cx = 260, cy = 190; const rg = [[170, '#e9e1cc', 'Chăn thả'], [130, '#d9c58f', 'Ngũ cốc'], [90, '#7f9e5a', 'Rừng, củi'], [52, '#b6c98a', 'Rau, sữa']];
    let g = rg.map(([r, c]) => C(cx, cy, r, c, 'stroke="#fff" stroke-width="2"')).join('') + C(cx, cy, 16, ACC) + T(cx, cy + 5, 'TP', 'sm w');
    rg.forEach(([r, c, n], i) => g += R(500, 80 + i * 44, 26, 26, c) + T(536, 99 + i * 44, n, 'sm', 'start'));
    g += T(500, 290, 'Càng xa thành phố, cước vận chuyển', 'sm mu', 'start') + T(500, 312, 'càng ăn mòn địa tô', 'sm mu', 'start');
    return V(800, 380, g, 'Mô hình von Thünen'); };
})();
