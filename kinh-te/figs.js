/* Hình vẽ minh họa – cấp Cơ bản. Mỗi FIG.ten() trả về một chuỗi SVG.
   window.FH chứa các hàm vẽ dùng chung (cả figs-2.js dùng lại). */
(() => {
  const F = window.FIG = {};
  const H = window.FH = {};
  const BLUE = '#2f5d8a', RED = '#b5402a', GREEN = '#1d6b50', GOLD = '#c08a2c', INK = '#1f2a2e', MU = '#6f6a5e', PAPER = '#fbf9f3', SH = '#e6dfcc', LG = '#cfe3d6', LB = '#d6e2ee', LR = '#f2d6cc', LY = '#f6e7c4';
  Object.assign(H, { BLUE, RED, GREEN, GOLD, INK, MU, PAPER, SH, LG, LB, LR, LY });
  const f1 = v => (+v).toFixed(1);
  let uid = 0;
  const V = (w, h, body, label) => { uid++; return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || ''}" class="dg"><defs><marker id="ar${uid}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="context-stroke"/></marker></defs>${body.replace(/url\(#AR\)/g, `url(#ar${uid})`)}</svg>`; };
  const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const T = (x, y, s, cls = 'sm', a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${cls}">${E(s)}</text>`;
  const C = (x, y, r, fill, ex = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" ${ex}/>`;
  const L = (x1, y1, x2, y2, st = MU, w = 1.5, ex = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${st}" stroke-width="${w}" ${ex}/>`;
  const A = (x1, y1, x2, y2, st = GREEN, w = 2.5) => L(x1, y1, x2, y2, st, w, 'marker-end="url(#AR)"');
  const R = (x, y, w, h, fill, ex = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" ${ex}/>`;
  const P = (d, fill = 'none', st = 'none', w = 2, ex = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" ${ex}/>`;
  const PL = (pts, st = GREEN, w = 3, ex = '') => `<polyline points="${pts.map(p => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${ex}/>`;
  const PG = (pts, fill, ex = '') => `<polygon points="${pts.map(p => p.map(f1).join(',')).join(' ')}" fill="${fill}" ${ex}/>`;
  const BOX = (x, y, w, h, fill, title, lines = [], st = INK) => R(x, y, w, h, fill, `rx="12" stroke="${st}" stroke-opacity=".35"`) + T(x + w / 2, y + 26, title, 'h') + lines.map((l, i) => T(x + w / 2, y + 50 + i * 21, l, 'sm')).join('');
  Object.assign(H, { V, T, C, L, A, R, P, PL, PG, BOX, f1, E });

  /* Hệ trục đồ thị: gốc (ox,oy), rộng gw, cao gh; dữ liệu 0..xm, 0..ym */
  H.ax = (ox, oy, gw, gh, xm = 10, ym = 10) => {
    const X = x => ox + x / xm * gw, Y = y => oy - y / ym * gh;
    const g = {
      X, Y,
      frame: (xl, yl) => A(ox, oy, ox + gw + 18, oy, INK, 1.8) + A(ox, oy, ox, oy - gh - 18, INK, 1.8) + T(ox + gw + 16, oy + 24, xl, 'sm', 'end') + T(ox + 10, oy - gh - 20, yl, 'sm', 'start'),
      line: (x1, y1, x2, y2, st = BLUE, w = 3, ex = '') => L(X(x1), Y(y1), X(x2), Y(y2), st, w, ex + ' stroke-linecap="round"'),
      fn: (f, a, b, st = BLUE, w = 3, n = 60, ex = '') => PL(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [X(x), Y(f(x))]; }), st, w, ex),
      pts: (arr, st = GREEN, w = 3) => PL(arr.map(([x, y]) => [X(x), Y(y)]), st, w),
      dot: (x, y, fill = INK, r = 6) => C(X(x), Y(y), r, fill, 'stroke="#fff" stroke-width="2"'),
      guide: (x, y, xs, ys) => L(X(x), Y(y), X(x), oy, MU, 1.3, 'stroke-dasharray="5 4"') + L(X(x), Y(y), ox, Y(y), MU, 1.3, 'stroke-dasharray="5 4"') + (xs ? T(X(x), oy + 22, xs, 'sm') : '') + (ys ? T(ox - 8, Y(y) + 5, ys, 'sm', 'end') : ''),
      area: (arr, fill, op = .55) => PG(arr.map(([x, y]) => [X(x), Y(y)]), fill, `opacity="${op}"`),
      t: (x, y, s, cls = 'sm', a = 'middle') => T(X(x), Y(y), s, cls, a),
      arrow: (x1, y1, x2, y2, st = GREEN, w = 2.5) => A(X(x1), Y(y1), X(x2), Y(y2), st, w),
      xt: (x, s) => L(X(x), oy, X(x), oy + 5, INK, 1.4) + T(X(x), oy + 22, s, 'sm'),
      yt: (y, s) => L(ox - 5, Y(y), ox, Y(y), INK, 1.4) + T(ox - 9, Y(y) + 5, s, 'sm', 'end'),
      grid: (xs, ys) => xs.map(x => L(X(x), oy, X(x), oy - gh, SH, 1)).join('') + ys.map(y => L(ox, Y(y), ox + gw, Y(y), SH, 1)).join('')
    };
    return g;
  };
  /* Biểu đồ cột đơn giản: data [[nhãn, giá trị, màu?]] */
  H.bars = (ox, oy, gw, gh, data, ym, col = GREEN, fmt = v => v) => {
    const bw = gw / data.length;
    return data.map(([l, v, c], i) => { const h = v / ym * gh, x = ox + i * bw + bw * .15;
      return R(x, oy - h, bw * .7, h, c || col, 'rx="3"') + T(x + bw * .35, oy - h - 8, fmt(v), 'sm') + T(x + bw * .35, oy + 22, l, 'sm'); }).join('') + L(ox, oy, ox + gw, oy, INK, 1.5);
  };

  /* ---------- Chương 1 ---------- */
  F.scarcity = () => V(800, 300, `
    ${BOX(30, 40, 220, 200, LY, 'Nguồn lực có hạn', ['đất đai', 'lao động', 'vốn (máy móc)', 'thời gian, tri thức'])}
    ${BOX(550, 40, 220, 200, LB, 'Nhu cầu vô hạn', ['ăn, ở, đi lại', 'học hành, y tế', 'giải trí, du lịch', '…luôn muốn thêm'])}
    ${A(255, 140, 545, 140, RED, 3)}${A(545, 175, 255, 175, RED, 3)}
    ${T(400, 120, 'KHAN HIẾM', 'big')}${T(400, 205, 'buộc phải LỰA CHỌN:', 'h')}${T(400, 230, 'sản xuất gì? thế nào? cho ai?', 'sm')}
    ${T(400, 280, 'Ba câu hỏi cơ bản mà mọi nền kinh tế đều phải trả lời', 'sm mu')}`, 'Khan hiếm và lựa chọn');

  F.ppf = () => { const g = H.ax(110, 310, 560, 260); const f = x => 10 * Math.sqrt(Math.max(0, 1 - (x / 9) ** 2));
    return V(800, 360, `${g.frame('Lúa gạo (triệu tấn)', 'Máy tính (nghìn chiếc)')}
    ${g.area([[0, 0], ...Array.from({ length: 31 }, (_, i) => [9 * i / 30, f(9 * i / 30)]), [9, 0]], LG, .45)}
    ${g.fn(f, 0, 9, GREEN, 3.5)}
    ${g.dot(4, f(4), GREEN)}${g.t(4.2, f(4) + .6, 'A', 'h', 'start')}
    ${g.dot(7, f(7), GREEN)}${g.t(7.2, f(7) + .6, 'B', 'h', 'start')}
    ${g.dot(3, 4, GOLD)}${g.t(3, 3.2, 'C: lãng phí', 'sm')}
    ${g.dot(8, 8.5, RED)}${g.t(8, 9.2, 'D: chưa thể đạt', 'sm r')}
    ${g.arrow(4.3, f(4) - .4, 6.7, f(7) + .3, RED, 2)}${g.t(4.4, 4.9, 'đi từ A sang B:', 'sm', 'start')}${g.t(4.4, 4.1, 'thêm lúa, bớt máy tính', 'sm', 'start')}
    ${g.t(1.6, 1.2, 'vùng sản xuất được', 'sm mu')}`, 'Đường giới hạn khả năng sản xuất'); };

  F.microMacro = () => V(800, 300, `
    ${BOX(30, 30, 350, 230, LB, 'Kinh tế vi mô', ['nhìn từng "cái cây":', 'một hộ gia đình, một công ty,', 'một thị trường (giá rau, giá nhà)', '', 'Vì sao giá cà phê tăng?', 'Có nên mở thêm cửa hàng?'])}
    ${BOX(420, 30, 350, 230, LG, 'Kinh tế vĩ mô', ['nhìn cả "khu rừng":', 'toàn bộ nền kinh tế quốc gia', 'GDP, lạm phát, thất nghiệp', '', 'Vì sao năm nay tăng trưởng chậm?', 'Có nên giảm lãi suất?'])}
    ${T(400, 290, 'Hai tầm nhìn bổ sung cho nhau, cùng dùng công cụ cung – cầu', 'sm mu')}`, 'Vi mô và vĩ mô');

  F.flow = () => V(800, 400, `
    ${BOX(40, 150, 200, 100, LB, 'Hộ gia đình', ['tiêu dùng, cung lao động'])}
    ${BOX(560, 150, 200, 100, LG, 'Doanh nghiệp', ['sản xuất, thuê lao động'])}
    ${R(290, 20, 220, 60, LY, 'rx="30" stroke="#1f2a2e" stroke-opacity=".3"')}${T(400, 56, 'Thị trường hàng hóa', 'h')}
    ${R(290, 320, 220, 60, LY, 'rx="30" stroke="#1f2a2e" stroke-opacity=".3"')}${T(400, 356, 'Thị trường yếu tố', 'h')}
    ${P('M560,170 C520,90 520,60 515,55', 'none', BLUE, 3, 'marker-end="url(#AR)"')}${P('M285,55 C200,60 160,90 140,145', 'none', BLUE, 3, 'marker-end="url(#AR)"')}
    ${P('M180,145 C200,110 240,90 285,80', 'none', GREEN, 3, 'marker-end="url(#AR)" stroke-dasharray="7 5"')}${P('M515,80 C560,95 600,115 620,145', 'none', GREEN, 3, 'marker-end="url(#AR)" stroke-dasharray="7 5"')}
    ${P('M140,255 C160,310 220,345 285,348', 'none', BLUE, 3, 'marker-end="url(#AR)"')}${P('M515,348 C590,345 640,310 660,255', 'none', BLUE, 3, 'marker-end="url(#AR)"')}
    ${P('M620,255 C600,290 560,320 515,325', 'none', GREEN, 3, 'marker-end="url(#AR)" stroke-dasharray="7 5"')}${P('M285,325 C230,320 190,295 180,255', 'none', GREEN, 3, 'marker-end="url(#AR)" stroke-dasharray="7 5"')}
    ${T(400, 120, 'hàng hóa, dịch vụ →  /  ← tiền chi tiêu', 'sm')}${T(400, 290, '← lao động, vốn  /  tiền lương, lãi →', 'sm')}
    ${L(20, 22, 50, 22, BLUE, 3)}${T(58, 27, 'dòng hiện vật', 'sm', 'start')}${L(20, 48, 50, 48, GREEN, 3, 'stroke-dasharray="7 5"')}${T(58, 53, 'dòng tiền', 'sm', 'start')}`, 'Dòng chu chuyển kinh tế');

  F.systems = () => { const x = [120, 400, 680]; return V(800, 300, `
    ${L(60, 120, 740, 120, INK, 3)}${x.map(v => C(v, 120, 10, INK)).join('')}
    ${T(120, 80, 'Kinh tế kế hoạch', 'h')}${T(400, 80, 'Kinh tế hỗn hợp', 'h')}${T(680, 80, 'Thị trường tự do', 'h')}
    ${T(120, 160, 'Nhà nước quyết định', 'sm')}${T(120, 182, 'giá, sản lượng, phân phối', 'sm')}${T(120, 204, 'Liên Xô, VN trước 1986', 'sm mu')}
    ${T(400, 160, 'thị trường định giá,', 'sm')}${T(400, 182, 'Nhà nước điều tiết, an sinh', 'sm')}${T(400, 204, 'hầu hết các nước ngày nay', 'sm mu')}
    ${T(680, 160, 'giá do cung cầu', 'sm')}${T(680, 182, 'Nhà nước rất nhỏ', 'sm')}${T(680, 204, 'mô hình lý thuyết', 'sm mu')}
    ${A(400, 250, 230, 250, RED, 2)}${A(400, 250, 570, 250, GREEN, 2)}${T(400, 280, 'Mỗi nước chọn một điểm trên phổ này', 'sm mu')}`, 'Các hệ thống kinh tế'); };

  /* ---------- Chương 2: cung cầu ---------- */
  const sd = (extra = '', opts = {}) => { const g = H.ax(110, 310, 520, 260); return { g, base: g.frame('Lượng Q', 'Giá P') + (opts.noD ? '' : g.line(1, 9, 9, 1, BLUE) + g.t(9.2, 1, 'D', 'h b', 'start')) + (opts.noS ? '' : g.line(1, 1, 9, 9, RED) + g.t(9.2, 9, 'S', 'h r', 'start')) }; };
  F.demand = () => { const { g, base } = sd('', { noS: true });
    return V(800, 360, `${base}${g.dot(3, 7, BLUE)}${g.guide(3, 7, '30', '70k')}${g.dot(7, 3, BLUE)}${g.guide(7, 3, '70', '30k')}
    ${g.arrow(3.4, 6.6, 6.6, 3.4, GREEN, 2)}${g.t(5.6, 6, 'giá giảm →', 'sm', 'start')}${g.t(5.6, 5.3, 'mua nhiều hơn', 'sm', 'start')}
    ${T(700, 80, 'Luật cầu:', 'h')}${T(700, 106, 'giá tăng thì', 'sm')}${T(700, 128, 'lượng cầu giảm', 'sm')}${T(700, 160, '(ví dụ: ly cà phê,', 'sm mu')}${T(700, 182, 'nghìn đồng)', 'sm mu')}`, 'Đường cầu'); };
  F.supply = () => { const { g, base } = sd('', { noD: true });
    return V(800, 360, `${base}${g.dot(3, 3, RED)}${g.guide(3, 3, '30', '30k')}${g.dot(7, 7, RED)}${g.guide(7, 7, '70', '70k')}
    ${g.arrow(3.4, 3.4, 6.6, 6.6, GREEN, 2)}${g.t(5.4, 3.6, 'giá cao hơn →', 'sm', 'start')}${g.t(5.4, 2.9, 'bán nhiều hơn', 'sm', 'start')}
    ${T(700, 80, 'Luật cung:', 'h')}${T(700, 106, 'giá tăng thì', 'sm')}${T(700, 128, 'lượng cung tăng', 'sm')}`, 'Đường cung'); };
  F.eq = () => { const { g, base } = sd();
    return V(800, 360, `${base}
    ${g.line(1, 7.5, 9, 7.5, MU, 1.5, 'stroke-dasharray="6 4"')}${g.t(8.3, 7.9, 'giá 75k: dư thừa → hạ giá', 'sm r', 'start')}${g.line(2.5, 7.5, 7.5, 7.5, RED, 6, 'opacity=".35"')}
    ${g.line(1, 2.5, 9, 2.5, MU, 1.5, 'stroke-dasharray="6 4"')}${g.t(8.3, 1.9, 'giá 25k: thiếu hụt → tăng giá', 'sm b', 'start')}${g.line(2.5, 2.5, 7.5, 2.5, BLUE, 6, 'opacity=".35"')}
    ${g.dot(5, 5, GREEN, 8)}${g.guide(5, 5, 'Q*', 'P*')}${g.t(5.5, 5.1, 'E: cân bằng', 'h', 'start')}
    `, 'Cân bằng thị trường'); };
  F.shift = () => { const g = H.ax(110, 310, 520, 260);
    return V(800, 360, `${g.frame('Lượng Q', 'Giá P')}${g.line(1, 1, 9, 9, RED)}${g.t(9.2, 9, 'S', 'h r', 'start')}
    ${g.line(1, 8, 8, 1, BLUE, 3, 'opacity=".5"')}${g.t(8.1, .6, 'D₁', 'h b', 'start')}${g.line(2.5, 9.5, 9.5, 2.5, BLUE)}${g.t(9.6, 2.5, 'D₂', 'h b', 'start')}
    ${g.arrow(3.2, 5.6, 4.6, 7, GREEN, 2.2)}${g.dot(4.5, 4.5, MU)}${g.dot(6, 6, GREEN, 8)}
    ${g.guide(4.5, 4.5, 'Q₁', 'P₁')}${g.guide(6, 6, 'Q₂', 'P₂')}
    ${T(705, 80, 'Cầu tăng', 'h')}${T(705, 104, '(thu nhập tăng, mốt mới,', 'sm')}${T(705, 126, 'Tết đến…)', 'sm')}${T(705, 160, 'D dịch sang phải', 'sm')}${T(705, 190, '→ giá và lượng', 'sm r')}${T(705, 212, 'đều tăng', 'sm r')}`, 'Dịch chuyển đường cầu'); };
  F.ceiling = () => { const { g, base } = sd();
    return V(800, 360, `${base}${g.dot(5, 5, MU)}${g.line(.5, 3, 9.5, 3, GREEN, 3)}${g.t(9.6, 3, 'giá trần', 'sm', 'start')}
    ${g.dot(3, 3, RED)}${g.dot(7, 3, BLUE)}${g.line(3, 2.4, 7, 2.4, INK, 1.4, 'marker-end="url(#AR)" marker-start="url(#AR)"')}${g.t(5, 1.6, 'thiếu hụt', 'sm r')}
    ${g.line(.5, 7, 9.5, 7, GOLD, 3)}${g.t(9.6, 7, 'giá sàn', 'sm', 'start')}${g.dot(3, 7, BLUE)}${g.dot(7, 7, RED)}${g.t(5, 7.6, 'dư thừa', 'sm')}
    ${T(705, 170, 'Giá trần dưới P*', 'sm')}${T(705, 192, '→ xếp hàng, chợ đen', 'sm')}${T(705, 70, 'Giá sàn trên P*', 'sm')}${T(705, 92, '→ hàng tồn đọng', 'sm')}`, 'Giá trần và giá sàn'); };

  /* ---------- Chương 3: tiền ---------- */
  F.moneyTimeline = () => { const ev = [[60, 'Trao đổi', 'hàng lấy hàng'], [180, 'Tiền hàng', 'vỏ sò, muối, gạo'], [300, '~600 TCN', 'đồng xu Lydia'], [420, '~1020', 'tiền giấy thời Tống'], [540, '1694', 'Ngân hàng Anh'], [660, '1971', 'hết bản vị vàng'], [760, 'Nay', 'tiền số']];
    return V(820, 260, `${L(40, 120, 790, 120, INK, 3)}${ev.map(([x, a, b], i) => C(x, 120, 9, i % 2 ? GOLD : GREEN, 'stroke="#fff" stroke-width="2"') + T(x, i % 2 ? 170 : 85, a, 'h') + T(x, i % 2 ? 194 : 60, b, 'sm')).join('')}
    ${T(410, 245, 'Tiền ngày càng "phi vật chất": từ vật có giá trị tự thân tới con số trong máy tính', 'sm mu')}`, 'Lịch sử tiền tệ'); };
  F.moneyFn = () => V(800, 260, `
    ${BOX(20, 30, 240, 170, LG, 'Phương tiện trao đổi', ['không cần "trùng hợp', 'kép" nhu cầu như', 'khi đổi hàng'])}
    ${BOX(280, 30, 240, 170, LY, 'Thước đo giá trị', ['mọi thứ có giá', 'tính bằng một đơn vị', '(đồng, đô la…)'])}
    ${BOX(540, 30, 240, 170, LB, 'Phương tiện cất trữ', ['để dành sức mua', 'cho tương lai', '(bị lạm phát bào mòn)'])}
    ${T(400, 240, 'Thứ gì làm tốt cả ba việc này thì là tiền', 'sm mu')}`, 'Ba chức năng của tiền');
  F.bankMult = () => { let x = 60, v = 1000, out = ''; for (let i = 0; i < 5; i++) { const h = v / 1000 * 200; out += R(x, 250 - h, 90, h, i ? LG : GREEN, 'rx="4"') + T(x + 45, 245 - h, Math.round(v) + '', 'sm') + T(x + 45, 275, 'NH ' + (i + 1), 'sm'); if (i < 4) out += A(x + 92, 250 - h * .9 + 10, x + 128, 250 - h * .9 + 30, MU, 1.6); x += 130; v *= .9; }
    return V(800, 330, `${out}${L(40, 250, 720, 250, INK, 1.5)}${T(785, 34, 'Tổng tiền gửi', 'sm', 'end')}${T(785, 60, '≈ 1000 ÷ 10% = 10.000', 'h r', 'end')}
    ${T(400, 310, 'Mỗi ngân hàng giữ lại 10% (dự trữ), cho vay 90%; khoản vay lại được gửi vào ngân hàng khác', 'sm mu')}`, 'Ngân hàng tạo tiền'); };
  F.compound = () => { const g = H.ax(110, 300, 560, 250, 30, 8);
    return V(800, 350, `${g.frame('Năm', 'Số tiền (lần vốn gốc)')}${g.grid([10, 20, 30], [2, 4, 6, 8])}
    ${[10, 20, 30].map(v => g.xt(v, v)).join('')}${[2, 4, 6, 8].map(v => g.yt(v, '×' + v)).join('')}
    ${g.fn(t => 1 + .07 * t, 0, 30, BLUE, 3)}${g.fn(t => 1.07 ** t, 0, 30, GREEN, 3.5)}
    ${g.t(30, 3.1 + .5, 'lãi đơn 7%: ×3,1', 'sm b', 'end')}${g.t(29.5, 7.6 + .1, 'lãi kép 7%: ×7,6', 'sm', 'end')}
    ${g.dot(10.2, 1.07 ** 10.2, GOLD)}${g.t(10.6, 2.6, 'gấp đôi sau ≈ 10 năm', 'sm', 'start')}`, 'Lãi đơn và lãi kép'); };
  F.priceRise = () => { const d = [['2005', 1], ['2010', 1.67], ['2015', 2.42], ['2020', 2.82], ['2025', 3.27]];
    return V(800, 320, `${H.bars(80, 260, 460, 200, d, 3.6, GOLD, v => (v * 10).toFixed(0) + 'k')}
    ${T(670, 90, 'Một tô phở 10.000đ', 'sm')}${T(670, 112, 'năm 2005 cần khoảng', 'sm')}${T(670, 140, '33.000đ năm 2025', 'h r')}${T(670, 172, 'nếu tăng theo CPI', 'sm mu')}${T(670, 194, '(minh họa, làm tròn)', 'sm mu')}
    ${T(310, 305, 'Lạm phát: cùng một món hàng cần ngày càng nhiều tiền hơn', 'sm mu')}`, 'Lạm phát làm giá tăng'); };

  /* ---------- Chương 4: tài chính cá nhân ---------- */
  F.budget = () => { const seg = [[50, GREEN, 'Thiết yếu 50%', 'nhà, ăn, đi lại, điện nước'], [30, GOLD, 'Mong muốn 30%', 'giải trí, mua sắm'], [20, BLUE, 'Tiết kiệm 20%', 'quỹ dự phòng, đầu tư, trả nợ']]; let a = -90, out = '';
    seg.forEach(([p, c]) => { const b = a + p * 3.6, r = 120, cx = 200, cy = 160, x1 = cx + r * Math.cos(a * Math.PI / 180), y1 = cy + r * Math.sin(a * Math.PI / 180), x2 = cx + r * Math.cos(b * Math.PI / 180), y2 = cy + r * Math.sin(b * Math.PI / 180); out += P(`M${cx},${cy} L${f1(x1)},${f1(y1)} A${r},${r} 0 ${p > 50 ? 1 : 0} 1 ${f1(x2)},${f1(y2)} Z`, c, '#fff', 3); a = b; });
    return V(800, 320, `${out}${C(200, 160, 50, PAPER)}${T(200, 166, 'thu nhập', 'sm')}${seg.map(([p, c, t, s], i) => R(400, 70 + i * 70, 22, 22, c, 'rx="4"') + T(434, 87 + i * 70, t, 'h', 'start') + T(434, 110 + i * 70, s, 'sm', 'start')).join('')}
    ${T(400, 305, 'Quy tắc 50/30/20 là điểm khởi đầu, không phải luật: mỗi gia đình tự điều chỉnh', 'sm mu')}`, 'Quy tắc 50/30/20'); };
  F.debt = () => { const g = H.ax(110, 290, 560, 240, 12, 16);
    return V(800, 340, `${g.frame('Tháng', 'Nợ (triệu đồng)')}${g.grid([3, 6, 9, 12], [5, 10, 15])}${[3, 6, 9, 12].map(v => g.xt(v, v)).join('')}${[5, 10, 15].map(v => g.yt(v, v)).join('')}
    ${g.fn(t => 10 * 1.025 ** t, 0, 12, RED, 3.5)}${g.fn(t => 10 * 1.025 ** t - (10 * .025 * ((1.025 ** t - 1) / .025)), 0, 12, MU, 2.5, 60, 'stroke-dasharray="6 4"')}
    ${g.t(11.6, 14.3, 'không trả: 13,4 tr', 'sm r', 'end')}${g.t(11.6, 8.4, 'chỉ trả lãi: vẫn 10 tr', 'sm mu', 'end')}
    ${T(400, 330, 'Nợ thẻ 10 triệu, lãi ≈ 2,5%/tháng (≈ 30%/năm): một năm không trả, nợ tăng thêm hơn 1/3', 'sm mu')}`, 'Nợ lãi suất cao tăng nhanh'); };
  F.riskReturn = () => { const g = H.ax(110, 300, 540, 250);
    const it = [[1, 1.5, 'Tiền gửi tiết kiệm'], [2.5, 3, 'Trái phiếu chính phủ'], [4.5, 4.2, 'Trái phiếu doanh nghiệp'], [6.5, 6.2, 'Quỹ cổ phiếu đa dạng'], [8.6, 7.6, 'Một cổ phiếu riêng lẻ']];
    return V(800, 350, `${g.frame('Rủi ro (mức dao động)', 'Lợi nhuận kỳ vọng')}${g.fn(x => .9 * x + .5, .5, 9.5, SH, 22)}
    ${it.map(([x, y, s], i) => g.dot(x, y, [GREEN, BLUE, GOLD, RED, RED][i], 8) + g.t(i === 4 ? x - .3 : x + .3, y + .45, s, 'sm', i === 4 ? 'end' : 'start')).join('')}
    ${g.t(5, 1, 'Muốn lãi cao hơn thì phải chấp nhận dao động lớn hơn', 'sm mu')}`, 'Rủi ro và lợi nhuận'); };
  F.pool = () => { let out = ''; for (let i = 0; i < 20; i++) { const x = 60 + (i % 10) * 34, y = 70 + Math.floor(i / 10) * 60; out += C(x, y, 12, i === 7 ? RED : BLUE) + R(x - 10, y + 12, 20, 26, i === 7 ? RED : BLUE, 'rx="8"'); }
    return V(800, 300, `${out}${A(410, 110, 480, 110, GREEN, 3)}${R(490, 60, 270, 110, LG, 'rx="14"')}${T(625, 95, 'Quỹ chung: 20 × 1 triệu', 'h')}${T(625, 125, '= 20 triệu', 'sm')}${T(625, 150, 'chi trả cho người gặp nạn', 'sm')}
    ${T(220, 210, 'Mỗi người đóng 1 triệu mỗi năm;', 'sm')}${T(220, 234, 'xác suất gặp nạn 1/20, thiệt hại 20 triệu', 'sm')}
    ${T(400, 285, 'Bảo hiểm biến một rủi ro lớn, hiếm thành một khoản phí nhỏ, chắc chắn', 'sm mu')}`, 'Chia sẻ rủi ro'); };

  /* ---------- Chương 5: thương mại ---------- */
  F.comparative = () => V(800, 330, `
    ${R(60, 40, 680, 170, PAPER, 'rx="12" stroke="#1f2a2e" stroke-opacity=".3"')}
    ${T(250, 75, 'Giờ công để làm 1 đơn vị', 'h')}${T(470, 75, 'Gạo', 'h')}${T(620, 75, 'Vải', 'h')}
    ${L(80, 90, 720, 90, SH, 2)}${T(250, 125, 'Nước A', 'sm')}${T(470, 125, '2 giờ', 'sm')}${T(620, 125, '4 giờ', 'sm')}
    ${T(250, 170, 'Nước B', 'sm')}${T(470, 170, '6 giờ', 'sm')}${T(620, 170, '6 giờ', 'sm')}
    ${R(430, 102, 80, 34, 'none', `stroke="${GREEN}" stroke-width="3" rx="8"`)}${R(580, 147, 80, 34, 'none', `stroke="${GREEN}" stroke-width="3" rx="8"`)}
    ${T(400, 245, 'A giỏi hơn ở cả hai (lợi thế tuyệt đối), nhưng chi phí cơ hội khác nhau:', 'sm')}
    ${T(400, 270, 'A: 1 vải = 2 gạo; B: 1 vải = 1 gạo → A chuyên gạo, B chuyên vải', 'sm r')}
    ${T(400, 300, 'Trao đổi với tỉ lệ ở giữa (ví dụ 1 vải = 1,5 gạo) thì cả hai cùng lợi', 'sm mu')}`, 'Lợi thế so sánh');
  F.tradeBalance = () => { const d = [[2015, 162, 166], [2016, 177, 175], [2017, 215, 213], [2018, 244, 237], [2019, 264, 253], [2020, 283, 263], [2021, 336, 332], [2022, 371, 361], [2023, 355, 328], [2024, 405, 381]];
    const g = H.ax(90, 300, 600, 250, 10, 450);
    return V(800, 350, `${g.frame('', 'Tỷ USD')}${g.grid([], [100, 200, 300, 400])}${[100, 200, 300, 400].map(v => g.yt(v, v)).join('')}
    ${d.map(([y, x, m], i) => R(g.X(i + .18), g.Y(x), 24, g.Y(0) - g.Y(x), GREEN) + R(g.X(i + .18) + 26, g.Y(m), 24, g.Y(0) - g.Y(m), GOLD) + (i % 3 === 0 || i === 9 ? T(g.X(i + .5), 322, y, 'sm') : '')).join('')}
    ${R(110, 40, 18, 18, GREEN)}${T(136, 55, 'Xuất khẩu', 'sm', 'start')}${R(240, 40, 18, 18, GOLD)}${T(266, 55, 'Nhập khẩu', 'sm', 'start')}
    ${T(735, 120, '2024:', 'h')}${T(735, 146, 'XK 405,5', 'sm')}${T(735, 168, 'NK 380,8', 'sm')}${T(735, 196, 'xuất siêu', 'sm r')}${T(735, 218, '≈ 24,8', 'sm r')}`, 'Xuất nhập khẩu Việt Nam'); };
  F.fx = () => V(800, 300, `
    ${BOX(30, 40, 330, 180, LR, 'VND mất giá', ['1 USD đổi được nhiều đồng hơn', 'hàng VN rẻ hơn với người nước ngoài', '→ lợi cho xuất khẩu, du lịch', '→ hàng nhập, nợ USD đắt hơn'], RED)}
    ${BOX(440, 40, 330, 180, LG, 'VND lên giá', ['1 USD đổi được ít đồng hơn', 'hàng nhập khẩu rẻ đi', '→ lợi cho người nhập khẩu', '→ xuất khẩu kém cạnh tranh'], GREEN)}
    ${T(400, 260, 'Tỷ giá = giá của một đồng tiền tính bằng đồng tiền khác', 'h')}${T(400, 285, 'Cũng do cung và cầu ngoại tệ quyết định, cộng với điều hành của ngân hàng trung ương', 'sm mu')}`, 'Tỷ giá hối đoái');
  F.tradeShare = () => { const g = H.ax(100, 290, 600, 230, 55, 70); const d = [[0, 25], [10, 37], [20, 38], [30, 51], [38, 61], [40, 57], [50, 52], [52, 63], [54, 58]];
    return V(800, 340, `${g.frame('', '% GDP thế giới')}${g.grid([], [20, 40, 60])}${[20, 40, 60].map(v => g.yt(v, v)).join('')}${[[0, 1970], [10, 1980], [20, 1990], [30, 2000], [40, 2010], [50, 2020]].map(([x, y]) => g.xt(x, y)).join('')}
    ${g.pts(d, GREEN, 3.5)}${d.map(([x, y]) => g.dot(x, y, GREEN, 4)).join('')}${g.t(38, 65, '2008: đỉnh trước khủng hoảng', 'sm', 'middle')}${g.t(50, 47, 'đại dịch', 'sm mu')}
    ${T(400, 330, 'Thương mại thế giới (xuất + nhập khẩu) so với GDP, số làm tròn theo Ngân hàng Thế giới', 'sm mu')}`, 'Tỷ trọng thương mại thế giới'); };
})();
