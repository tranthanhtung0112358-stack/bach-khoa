/* Hình vẽ minh họa – cấp Trung cấp và Nâng cao (dùng lại window.FH từ figs.js). */
(() => {
  const F = window.FIG, H = window.FH;
  const { BLUE, RED, GREEN, GOLD, INK, MU, PAPER, SH, LG, LB, LR, LY, V, T, C, L, A, R, P, PL, PG, BOX, f1 } = H;
  const fr = (g, x = 'Lượng Q', y = 'Giá P') => g.frame(x, y);

  /* ---------- Chương 6: co giãn, thặng dư ---------- */
  F.elastic = () => { const a = H.ax(70, 290, 280, 230), b = H.ax(450, 290, 280, 230);
    return V(800, 340, `${fr(a)}${a.line(4.2, 9.5, 5.8, .5, BLUE)}${a.t(5, 10.6, 'Cầu ít co giãn', 'h')}${a.t(5.4, 2.5, 'thuốc, xăng, điện', 'sm', 'start')}
    ${fr(b)}${b.line(.5, 6.2, 9.5, 3.8, BLUE)}${b.t(5, 10.6, 'Cầu co giãn mạnh', 'h')}${b.t(5, 7.2, 'một hãng nước ngọt cụ thể', 'sm')}
    ${a.dot(4.73, 6.5, RED)}${a.dot(5.27, 3.5, RED)}${b.dot(3.2, 5.48, RED)}${b.dot(7.6, 4.32, RED)}
    ${T(400, 330, 'Cùng một mức tăng giá: bên trái lượng gần như không đổi, bên phải lượng giảm mạnh', 'sm mu')}`, 'Co giãn của cầu'); };
  F.revenue = () => { const g = H.ax(110, 290, 540, 240, 10, 10);
    return V(800, 340, `${g.frame('Giá', 'Doanh thu')}${g.fn(p => p * (10 - p) / 2.5, 0, 10, GREEN, 3.5)}${g.dot(5, 10, RED)}${g.t(5, 10.6, 'doanh thu lớn nhất: |E| = 1', 'sm r')}
    ${g.t(2.2, 3.5, 'co giãn ít (|E|<1):', 'sm', 'middle')}${g.t(2.2, 2.7, 'tăng giá → doanh thu tăng', 'sm')}${g.t(8, 3.5, 'co giãn mạnh (|E|>1):', 'sm')}${g.t(8, 2.7, 'tăng giá → doanh thu giảm', 'sm')}`, 'Co giãn và doanh thu'); };
  F.surplus = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${fr(g)}${g.area([[0, 10], [5, 5], [0, 5]], LB, .8)}${g.area([[0, 0], [5, 5], [0, 5]], LR, .8)}
    ${g.line(0, 10, 10, 0, BLUE)}${g.line(0, 0, 10, 10, RED)}${g.dot(5, 5, GREEN, 8)}${g.guide(5, 5, 'Q*', 'P*')}
    ${g.t(1.6, 6.4, 'Thặng dư', 'h b')}${g.t(1.6, 5.7, 'tiêu dùng', 'h b')}${g.t(1.6, 3.9, 'Thặng dư', 'h r')}${g.t(1.6, 3.2, 'sản xuất', 'h r')}
    ${T(705, 110, 'Người mua sẵn lòng', 'sm')}${T(705, 132, 'trả cao hơn giá thật', 'sm')}${T(705, 200, 'Người bán sẵn lòng', 'sm')}${T(705, 222, 'bán thấp hơn giá thật', 'sm')}`, 'Thặng dư tiêu dùng và sản xuất'); };
  F.mu = () => { const d = [['1', 10], ['2', 7], ['3', 4.5], ['4', 2.5], ['5', 1], ['6', -.5]];
    return V(800, 345, `${d.map(([l, v], i) => { const x = 90 + i * 100, h = Math.abs(v) * 17; return R(x, v > 0 ? 250 - h : 250, 60, h, v > 0 ? GREEN : RED, 'rx="4"') + T(x + 30, v > 0 ? 240 - h : 270 + h, String(v).replace('.', ','), 'sm') + T(x + 30, 302, 'ly ' + l, 'sm'); }).join('')}${L(70, 250, 700, 250, INK, 1.5)}
    ${T(400, 30, 'Thỏa dụng biên của mỗi ly trà sữa thêm vào trong một buổi chiều', 'h')}${T(400, 332, 'Ly đầu tuyệt vời, ly thứ sáu làm bạn khó chịu: thỏa dụng biên giảm dần', 'sm mu')}`, 'Thỏa dụng biên giảm dần'); };

  /* ---------- Chương 7: doanh nghiệp ---------- */
  F.costs = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${g.frame('Sản lượng Q', 'Chi phí / đơn vị')}${g.fn(q => 1.2 + .22 * (q - 4) ** 2, 1, 9.5, RED, 3)}${g.fn(q => 2.2 + 6 / q + .06 * (q - 5) ** 2 * 1.2, 1, 9.5, GOLD, 3)}
    ${g.fn(q => 6 / q, 1, 9.5, MU, 2, 60, 'stroke-dasharray="6 4"')}${g.t(9.6, 1.2 + .22 * 30.25 > 10 ? 9.4 : 8, 'MC', 'h r', 'start')}${g.t(9.6, 4.1, 'ATC', 'h', 'start')}${g.t(9.6, .9, 'AFC', 'sm mu', 'start')}
    ${(() => { const mc = q => 1.2 + .22 * (q - 4) ** 2, atc = q => 2.2 + 6 / q + .072 * (q - 5) ** 2; let b = 3; for (let q = 3; q < 9; q += .01) if (Math.abs(mc(q) - atc(q)) < Math.abs(mc(b) - atc(b))) b = q; return g.dot(b, atc(b), GREEN); })()}${g.t(5.9, 2.2, 'MC cắt ATC tại đáy', 'sm', 'middle')}
    ${T(705, 110, 'Chi phí cố định chia', 'sm')}${T(705, 132, 'cho nhiều sản phẩm hơn', 'sm')}${T(705, 154, '→ AFC giảm dần', 'sm')}${T(705, 200, 'Lợi suất giảm dần', 'sm')}${T(705, 222, '→ MC tăng dần', 'sm')}`, 'Các đường chi phí'); };
  F.pc = () => { const a = H.ax(70, 290, 280, 230), b = H.ax(450, 290, 280, 230);
    return V(800, 340, `${fr(a, 'Q ngành', 'P')}${a.line(1, 9, 9, 1, BLUE)}${a.line(1, 1, 9, 9, RED)}${a.dot(5, 5, GREEN)}${a.t(5, 10.6, 'Thị trường', 'h')}${a.line(5, 5, 10, 5, MU, 1.3, 'stroke-dasharray="5 4"')}
    ${fr(b, 'q một hãng', 'P')}${b.line(0, 5, 10, 5, GREEN, 3)}${b.t(.4, 5.5, 'P = MR', 'sm', 'start')}${b.fn(q => 1 + .14 * (q - 3) ** 2, 1, 9.5, RED)}${b.fn(q => 2.2 + 9 / q * .55 + .03 * q * q, 1.4, 9.5, GOLD)}
    ${b.dot(8.35, 5, INK)}${b.t(7.8, 6.6, 'MC', 'h r', 'start')}${b.t(9.6, 6.9, 'ATC', 'sm', 'start')}${b.t(5, 10.6, 'Một doanh nghiệp', 'h')}
    ${T(400, 330, 'Doanh nghiệp nhỏ "chấp nhận giá" và sản xuất tới chỗ P = MC', 'sm mu')}`, 'Cạnh tranh hoàn hảo'); };
  F.monopoly = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${fr(g)}${g.line(0, 10, 10, 0, BLUE)}${g.line(0, 10, 5, 0, BLUE, 2.5, 'stroke-dasharray="7 5"')}${g.line(0, 1.5, 10, 6.5, RED)}
    ${g.t(9.6, 1, 'D', 'h b')}${g.t(4.6, .5, 'MR', 'h b', 'end')}${g.t(9.8, 7, 'MC', 'h r', 'start')}
    ${g.area([[3.4, 6.6], [5.67, 4.33], [3.4, 3.2]], GOLD, .5)}${g.dot(3.4, 3.2, INK, 5)}${g.dot(3.4, 6.6, RED, 7)}${g.guide(3.4, 6.6, 'Qₘ', 'Pₘ')}${g.dot(5.67, 4.33, GREEN, 6)}${g.guide(5.67, 4.33, 'Q cạnh tranh', '')}
    ${T(705, 100, 'Độc quyền chọn MR = MC:', 'sm')}${T(705, 122, 'bán ít hơn, giá cao hơn', 'sm')}${T(705, 170, 'Tam giác vàng:', 'sm')}${T(705, 192, 'tổn thất phúc lợi', 'sm r')}`, 'Độc quyền'); };
  F.oligo = () => V(800, 320, `
    ${[[20, 'Cạnh tranh hoàn hảo', 'rất nhiều hãng, hàng giống nhau', 'chợ nông sản', LG], [215, 'Cạnh tranh độc quyền', 'nhiều hãng, hàng khác biệt', 'quán phở, tiệm cà phê', LY], [410, 'Độc quyền nhóm', 'vài hãng lớn, phụ thuộc nhau', 'viễn thông, hàng không', LR], [605, 'Độc quyền', 'một hãng, không có hàng thay thế gần', 'truyền tải điện', LB]].map(([x, a, b, c, col]) => R(x, 40, 175, 200, col, 'rx="12"') + T(x + 87, 75, a.split(' ').slice(0, 2).join(' '), 'h') + T(x + 87, 98, a.split(' ').slice(2).join(' '), 'h') + T(x + 87, 140, b.split(',')[0], 'sm') + T(x + 87, 162, b.split(',')[1] || '', 'sm') + T(x + 87, 210, c, 'sm mu')).join('')}
    ${A(40, 275, 760, 275, INK, 2)}${T(40, 305, 'nhiều cạnh tranh', 'sm', 'start')}${T(760, 305, 'sức mạnh thị trường lớn', 'sm', 'end')}`, 'Bốn cấu trúc thị trường');

  /* ---------- Chương 8: thất bại thị trường ---------- */
  F.external = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${fr(g)}${g.line(0, 9, 10, 1, BLUE)}${g.line(0, 1, 10, 7, RED)}${g.line(0, 3.5, 10, 9.5, RED, 3, 'stroke-dasharray="8 5"')}
    ${g.t(9.6, .6, 'D (lợi ích)', 'sm b', 'end')}${g.t(10, 7.4, 'chi phí tư nhân', 'sm r', 'end')}${g.t(9.3, 10.2, 'chi phí xã hội', 'sm r', 'end')}
    ${g.dot(5.71, 4.43, MU)}${g.guide(5.71, 4.43, 'Q thị trường', '')}${g.dot(3.93, 5.86, GREEN, 8)}${g.guide(3.93, 5.86, 'Q tối ưu', '')}
    ${g.area([[3.93, 5.86], [5.71, 6.93], [5.71, 4.43]], GOLD, .55)}
    ${T(705, 100, 'Nhà máy không trả', 'sm')}${T(705, 122, 'chi phí ô nhiễm', 'sm')}${T(705, 160, '→ sản xuất quá nhiều', 'sm r')}${T(705, 210, 'Thuế Pigou bằng', 'sm')}${T(705, 232, 'khoảng cách hai đường', 'sm')}`, 'Ngoại ứng tiêu cực'); };
  F.goods2x2 = () => V(800, 330, `
    ${T(250, 30, 'Có thể loại trừ', 'h')}${T(560, 30, 'Không thể loại trừ', 'h')}${T(60, 120, 'Cạnh tranh', 'h', 'middle')}${T(60, 250, 'Không', 'h')}${T(60, 272, 'cạnh tranh', 'h')}
    ${BOX(110, 50, 290, 130, LG, 'Hàng hóa tư nhân', ['bát phở, áo, điện thoại'])}${BOX(420, 50, 290, 130, LY, 'Tài nguyên chung', ['cá ngoài khơi, nước ngầm'])}
    ${BOX(110, 190, 290, 130, LB, 'Hàng hóa câu lạc bộ', ['truyền hình cáp, phần mềm'])}${BOX(420, 190, 290, 130, LR, 'Hàng hóa công', ['quốc phòng, hải đăng, đê điều'])}`, 'Phân loại hàng hóa');
  F.lemons = () => V(800, 300, `
    ${R(40, 60, 220, 150, LG, 'rx="12"')}${T(150, 100, 'Xe tốt', 'h')}${T(150, 130, 'đáng giá 400 triệu', 'sm')}${R(540, 60, 220, 150, LR, 'rx="12"')}${T(650, 100, 'Xe "chanh"', 'h')}${T(650, 130, 'đáng giá 200 triệu', 'sm')}
    ${C(400, 135, 60, LY)}${T(400, 130, 'Người mua', 'sm')}${T(400, 152, 'trả ≈ 300 tr', 'sm r')}
    ${A(330, 110, 265, 100, RED, 2.5)}${T(300, 80, 'chủ xe tốt rút lui', 'sm r')}${A(470, 135, 535, 135, GREEN, 2.5)}
    ${T(400, 250, 'Người bán biết chất lượng, người mua thì không → giá trung bình đẩy xe tốt ra khỏi chợ', 'sm')}${T(400, 275, 'Akerlof (1970): "thị trường xe chanh"', 'sm mu')}`, 'Thông tin bất cân xứng');
  F.tax = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${fr(g)}${g.line(0, 10, 10, 0, BLUE)}${g.line(0, 0, 10, 10, RED)}${g.line(0, 2, 8, 10, RED, 3, 'stroke-dasharray="8 5"')}
    ${g.area([[0, 6], [4, 6], [4, 4.0], [0, 4.0]], LG, .7)}${g.area([[4, 6], [5, 5], [4, 4]], GOLD, .7)}
    ${g.dot(4, 6, BLUE)}${g.dot(4, 4, RED)}${g.dot(5, 5, MU)}${g.guide(4, 6, 'Q sau thuế', 'P người mua')}${g.yt(4, 'P người bán')}
    ${g.t(2, 5, 'Thu thuế', 'h')}${g.t(9.6, 8.6, 'S + thuế', 'sm r', 'end')}
    ${T(705, 120, 'Tam giác vàng:', 'sm')}${T(705, 142, 'tổn thất vô ích', 'sm r')}${T(705, 190, 'Thuế làm giao dịch', 'sm')}${T(705, 212, 'có lợi không diễn ra', 'sm')}`, 'Thuế và tổn thất vô ích'); };

  /* ---------- Chương 9: đo lường ---------- */
  F.gdpParts = () => { const seg = [[54, GREEN, 'C tiêu dùng'], [32, GOLD, 'I đầu tư'], [7, BLUE, 'G chi thường xuyên CP'], [7, RED, 'NX xuất khẩu ròng']]; let x = 60;
    return V(800, 300, `${T(400, 40, 'GDP = C + I + G + (X − M)', 'big')}${seg.map(([p, c, t]) => { const w = p * 6.8, o = R(x, 90, w, 70, c) + T(x + w / 2, 132, p + '%', 'h w') + T(x + w / 2, 188 + (p < 10 ? (c === RED ? 22 : 0) : 0), t, 'sm'); x += w; return o; }).join('')}
    ${T(400, 260, 'Cơ cấu GDP Việt Nam theo chi tiêu (làm tròn, minh họa theo số liệu những năm gần đây)', 'sm mu')}`, 'Các thành phần của GDP'); };
  F.cpi = () => { const g = H.ax(90, 290, 620, 240, 15, 25); const d = [[2008, 23], [2009, 6.9], [2010, 9.2], [2011, 18.6], [2012, 9.1], [2013, 6.6], [2014, 4.1], [2015, .6], [2016, 2.7], [2017, 3.5], [2018, 3.5], [2019, 2.8], [2020, 3.2], [2021, 1.8], [2022, 3.15], [2023, 3.25], [2024, 3.63]];
    return V(800, 340, `${g.frame('', 'Lạm phát CPI (%)')}${g.grid([], [5, 10, 15, 20, 25])}${[5, 10, 15, 20, 25].map(v => g.yt(v, v)).join('')}
    ${d.map(([y, v], i) => R(g.X(i * .9 + .2), g.Y(v), 26, g.Y(0) - g.Y(v), v > 10 ? RED : GOLD, 'rx="2"') + (i % 2 === 0 ? T(g.X(i * .9 + .2) + 13, 312, "'" + String(y).slice(2), 'sm') : '')).join('')}
    ${g.t(.75, 24, '23%', 'sm r', 'start')}${g.t(3.2, 19.6, '18,6%', 'sm r')}${T(540, 90, 'Từ 2012 lạm phát được kiểm soát', 'sm')}${T(540, 112, 'quanh mức 4% trở xuống', 'sm')}`, 'Lạm phát Việt Nam'); };
  F.unemp = () => V(800, 300, `
    ${R(40, 40, 720, 60, LB, 'rx="10"')}${T(400, 77, 'Dân số từ 15 tuổi trở lên', 'h')}
    ${R(40, 120, 470, 60, LG, 'rx="10"')}${T(275, 157, 'Lực lượng lao động', 'h')}${R(530, 120, 230, 60, SH, 'rx="10"')}${T(645, 150, 'Ngoài LLLĐ', 'sm')}${T(645, 170, '(học sinh, hưu trí…)', 'sm')}
    ${R(40, 200, 410, 60, GREEN, 'rx="10"')}${T(245, 237, 'Có việc làm', 'h w')}${R(460, 200, 50, 60, RED, 'rx="10"')}${T(560, 222, '← Thất nghiệp:', 'sm', 'start')}${T(560, 244, 'không việc, đang tìm', 'sm', 'start')}
    ${T(400, 290, 'Tỷ lệ thất nghiệp = số thất nghiệp ÷ lực lượng lao động', 'sm mu')}`, 'Đo thất nghiệp');
  F.cycle = () => { const g = H.ax(80, 290, 640, 240);
    return V(800, 340, `${g.frame('Thời gian', 'GDP thực')}${g.line(0, 2, 10, 8.5, MU, 2, 'stroke-dasharray="8 6"')}${g.t(10, 9, 'xu hướng dài hạn', 'sm mu', 'end')}
    ${g.fn(x => 2 + .65 * x + 1.1 * Math.sin(x * 1.3), 0, 10, GREEN, 3.5)}
    ${g.t(1.2, 4.6, 'đỉnh', 'sm r')}${g.t(3.6, 2.5, 'đáy', 'sm b')}${g.t(2.6, 4.3, 'suy thoái', 'sm', 'start')}${g.t(4.3, 6, 'phục hồi – mở rộng', 'sm', 'start')}
    ${T(400, 332, 'Nền kinh tế dao động quanh xu hướng tăng trưởng dài hạn', 'sm mu')}`, 'Chu kỳ kinh tế'); };

  /* ---------- Chương 10: chính sách ---------- */
  F.adas = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${g.frame('GDP thực Y', 'Mức giá P')}${g.line(1, 9, 8, 2, BLUE, 3, 'opacity=".5"')}${g.line(2.5, 9.5, 9.5, 2.5, BLUE)}${g.line(1, 1.5, 9, 9, RED)}${g.line(5, .3, 5, 10, GOLD, 3, 'stroke-dasharray="8 5"')}
    ${g.t(8.2, 1.6, 'AD₁', 'h b', 'start')}${g.t(9.6, 2.2, 'AD₂', 'h b', 'start')}${g.t(9.2, 9.3, 'SRAS', 'h r', 'start')}${g.t(5, 10.4, 'LRAS (sản lượng tiềm năng)', 'sm')}
    ${g.dot(4.87, 5.13, MU)}${g.dot(5.9, 6.1, GREEN, 8)}${g.arrow(3.6, 6.3, 4.8, 7.4, GREEN, 2)}
    ${T(705, 110, 'Kích cầu (AD dịch phải):', 'sm')}${T(705, 132, 'sản lượng tăng', 'sm')}${T(705, 154, 'nhưng giá cũng tăng', 'sm r')}`, 'Tổng cầu – tổng cung'); };
  F.multiplier = () => { let x = 60, v = 100, out = ''; for (let i = 0; i < 7; i++) { const h = v * 1.8; out += R(x, 240 - h, 70, h, i ? LG : GREEN, 'rx="4"') + T(x + 35, 232 - h, Math.round(v), 'sm') + T(x + 35, 262, 'vòng ' + (i + 1), 'sm'); x += 85; v *= .75; }
    return V(800, 320, `${out}${L(40, 240, 660, 240, INK, 1.5)}${T(700, 110, 'Tổng', 'h')}${T(700, 138, '100 ÷ (1 − 0,75)', 'sm')}${T(700, 166, '= 400', 'big')}
    ${T(400, 300, 'Chính phủ chi 100; người nhận tiêu 75%, người tiếp theo lại tiêu 75%…', 'sm mu')}`, 'Số nhân chi tiêu'); };
  F.transmission = () => { const s = [['NHTW giảm', 'lãi suất điều hành'], ['Lãi vay', 'ngân hàng giảm'], ['Vay mua nhà,', 'đầu tư tăng'], ['Tổng cầu', 'tăng'], ['Sản lượng,', 'giá cả tăng']];
    return V(820, 240, `${s.map(([a, b], i) => R(10 + i * 162, 60, 140, 90, [LB, LG, LY, LG, LR][i], 'rx="12"') + T(80 + i * 162, 98, a, 'sm') + T(80 + i * 162, 122, b, 'sm') + (i < 4 ? A(152 + i * 162, 105, 170 + i * 162, 105, INK, 2) : '')).join('')}
    ${T(410, 200, 'Cơ chế truyền dẫn chính sách tiền tệ mất khoảng 6–18 tháng mới phát huy hết tác dụng', 'sm mu')}`, 'Truyền dẫn chính sách tiền tệ'); };
  F.hyper = () => { const d = [['Đức 1923', 29500], ['Hungary 1946', 4.19e16], ['Zimbabwe 2008', 7.96e10], ['Nam Tư 1994', 3.13e8]];
    return V(800, 300, `${T(400, 34, 'Tỷ lệ lạm phát mỗi tháng ở đỉnh (thang logarit)', 'h')}
    ${d.map(([n, v], i) => { const w = Math.log10(v) / 17 * 420, e = Math.floor(Math.log10(v)); return T(200, 90 + i * 50, n, 'sm', 'end') + R(215, 72 + i * 50, w, 28, RED, 'rx="4"') + T(225 + w, 92 + i * 50, (v >= 1e6 ? (v / 10 ** e).toFixed(1).replace('.', ',') + ' × 10^' + e : v.toLocaleString('vi-VN')) + '%', 'sm', 'start'); }).join('')}
    ${T(400, 285, 'Hungary 7/1946: giá tăng gấp đôi khoảng mỗi 15 giờ – kỷ lục thế giới', 'sm mu')}`, 'Các cuộc siêu lạm phát'); };

  /* ---------- Chương 11: kinh tế Việt Nam ---------- */
  F.vnInfl = () => { const d = [['1985', 92], ['1986', 774.7], ['1987', 323], ['1988', 393], ['1989', 34.7], ['1990', 67], ['1991', 67.5], ['1992', 17.5], ['1993', 5.2]];
    return V(800, 345, `${H.bars(60, 290, 680, 215, d, 800, RED, v => String(v).replace('.', ','))}${T(400, 22, 'Lạm phát Việt Nam (%/năm), số theo các nguồn thống kê thường dẫn', 'h')}${T(400, 338, 'Sau "giá – lương – tiền" 1985 lạm phát bùng nổ; Đổi Mới và cải cách 1989 kéo nó xuống', 'sm mu')}`, 'Lạm phát thời kỳ đầu Đổi Mới'); };
  F.vnGdp = () => { const g = H.ax(80, 280, 640, 220, 39, 10); const d = [[0, 2.8], [4, 5.1], [9, 9.5], [11, 8.2], [12, 5.8], [14, 6.8], [19, 7.5], [22, 5.7], [24, 6.4], [29, 6.7], [33, 7.0], [34, 2.9], [35, 2.6], [36, 8.0], [37, 5.0], [38, 7.1], [39, 8.0]];
    return V(800, 330, `${g.frame('', 'Tăng trưởng GDP (%)')}${g.grid([], [2, 4, 6, 8, 10])}${[2, 4, 6, 8, 10].map(v => g.yt(v, v)).join('')}${[[0, 1986], [9, 1995], [19, 2005], [29, 2015], [39, 2025]].map(([x, y]) => g.xt(x, y)).join('')}
    ${g.pts(d, GREEN, 3.5)}${d.map(([x, y]) => g.dot(x, y, y < 4 ? RED : GREEN, 4)).join('')}${g.t(12, 4.7, 'khủng hoảng châu Á', 'sm')}${g.t(34.5, 1.4, 'COVID-19', 'sm r')}${g.t(37, 9.1, '2025 ≈ 8%', 'sm', 'end')}`, 'Tăng trưởng GDP Việt Nam'); };
  F.vnStruct = () => { const row = (y, lb, d) => { let x = 160; return T(150, y + 32, lb, 'h', 'end') + d.map(([p, c]) => { const w = p * 5.8, o = R(x, y, w, 50, c) + (p > 6 ? T(x + w / 2, y + 32, String(p).replace('.', ',') + '%', 'sm w') : ''); x += w; return o; }).join(''); };
    return V(800, 300, `${row(50, '1990', [[38.7, GREEN], [22.7, GOLD], [38.6, BLUE]])}${row(140, '2024', [[11.9, GREEN], [37.6, GOLD], [42.4, BLUE], [8.1, MU]])}
    ${R(160, 230, 18, 18, GREEN)}${T(186, 245, 'Nông, lâm, thủy sản', 'sm', 'start')}${R(370, 230, 18, 18, GOLD)}${T(396, 245, 'Công nghiệp – xây dựng', 'sm', 'start')}${R(590, 230, 18, 18, BLUE)}${T(616, 245, 'Dịch vụ', 'sm', 'start')}
    ${T(400, 285, 'Phần xám năm 2024: thuế sản phẩm trừ trợ cấp (theo cách tính của Cục Thống kê)', 'sm mu')}`, 'Cơ cấu kinh tế Việt Nam'); };
  F.vnPerCap = () => { const g = H.ax(90, 280, 600, 220, 35, 5500); const d = [[0, 95], [5, 290], [10, 390], [15, 690], [20, 1680], [25, 2580], [30, 3550], [34, 4700]];
    return V(800, 330, `${g.frame('', 'GDP bình quân đầu người (USD)')}${g.grid([], [1000, 2000, 3000, 4000, 5000])}${[1000, 3000, 5000].map(v => g.yt(v, v.toLocaleString('vi-VN'))).join('')}${[[0, 1990], [10, 2000], [20, 2010], [30, 2020]].map(([x, y]) => g.xt(x, y)).join('')}
    ${g.area([[0, 0], ...d, [34, 0]], LG, .6)}${g.pts(d, GREEN, 3.5)}${g.dot(34, 4700, RED)}${g.t(33, 5100, '2024 ≈ 4.700', 'sm r', 'end')}
    ${g.line(0, 4500, 35, 4500, GOLD, 1.5, 'stroke-dasharray="6 4"')}${g.t(1, 4700, 'ngưỡng thu nhập trung bình cao (WB) ≈ 4.500 USD GNI', 'sm', 'start')}`, 'Thu nhập bình quân đầu người Việt Nam'); };

  /* ---------- Chương 12: trò chơi ---------- */
  const mat = (title, rows, cols, cells, hi = [], note = '') => { const x0 = 230, y0 = 70, w = 220, h = 80;
    return V(800, 330, `${T(400, 30, title, 'h')}${cols.map((c, j) => T(x0 + w * j + w / 2, y0 - 10, c, 'h')).join('')}${rows.map((r, i) => T(x0 - 14, y0 + h * i + h / 2 + 6, r, 'h', 'end')).join('')}
    ${cells.map((row, i) => row.map((v, j) => R(x0 + w * j, y0 + h * i, w, h, hi.some(([a, b]) => a === i && b === j) ? LG : PAPER, 'stroke="#1f2a2e" stroke-opacity=".4"') + T(x0 + w * j + w / 2, y0 + h * i + h / 2 + 6, v, 'h')).join('')).join('')}
    ${T(400, 315, note, 'sm mu')}`, title); };
  F.pd = () => mat('Thế lưỡng nan của người tù (năm tù: A, B)', ['A im lặng', 'A khai'], ['B im lặng', 'B khai'], [['1 , 1', '10 , 0'], ['0 , 10', '5 , 5']], [[1, 1]], 'Dù B làm gì, A khai cũng có lợi hơn → cả hai khai, cùng ngồi 5 năm thay vì 1 năm');
  F.mixed = () => mat('Đá phạt đền (xác suất ghi bàn của cầu thủ)', ['Sút trái', 'Sút phải'], ['Thủ môn bay trái', 'Thủ môn bay phải'], [['50%', '95%'], ['90%', '60%']], [], 'Không có cân bằng thuần túy: mỗi bên phải "trộn" hướng một cách khó đoán');
  F.tft = () => { const r = ['H', 'H', 'P', 'H', 'H'], b = ['H', 'H', 'H', 'P', 'H'];
    return V(800, 260, `${T(215, 90, 'Bạn', 'h', 'end')}${T(215, 160, '"Ăn miếng trả miếng"', 'h', 'end')}${r.map((v, i) => R(240 + i * 110, 66, 96, 40, v === 'H' ? GREEN : RED, 'rx="20"') + T(288 + i * 110, 92, v === 'H' ? 'hợp tác' : 'phản bội', 'sm w')).join('')}${b.map((v, i) => R(240 + i * 110, 136, 96, 40, v === 'H' ? GREEN : RED, 'rx="20"') + T(288 + i * 110, 162, v === 'H' ? 'hợp tác' : 'trả đũa', 'sm w')).join('')}
    ${r.map((_, i) => T(288 + i * 110, 45, 'vòng ' + (i + 1), 'sm mu')).join('')}${T(400, 225, 'Chiến lược "ăn miếng trả miếng" thắng giải đấu máy tính của Axelrod (1980)', 'sm mu')}`, 'Trò chơi lặp'); };
  F.auction = () => V(800, 300, `
    ${BOX(20, 30, 180, 190, LY, 'Kiểu Anh', ['giá tăng dần,', 'người trả cao', 'nhất thắng'])}${BOX(215, 30, 180, 190, LB, 'Kiểu Hà Lan', ['giá giảm dần,', 'ai hô trước', 'thì thắng'])}
    ${BOX(410, 30, 180, 190, LG, 'Kín giá thứ nhất', ['bỏ phong bì,', 'trả giá', 'mình đã viết'])}${BOX(605, 30, 180, 190, LR, 'Kín giá thứ hai', ['người cao nhất', 'thắng nhưng trả', 'giá thứ hai'])}
    ${T(400, 260, 'Vickrey: ở đấu giá giá thứ hai, viết đúng giá trị thật của mình là chiến lược tốt nhất', 'sm')}${T(400, 284, 'Định lý tương đương doanh thu: trong điều kiện lý tưởng, bốn kiểu cho cùng doanh thu kỳ vọng', 'sm mu')}`, 'Các kiểu đấu giá');

  /* ---------- Chương 13: tăng trưởng ---------- */
  F.cobb = () => { const g = H.ax(110, 290, 540, 240);
    return V(800, 340, `${g.frame('Vốn trên mỗi lao động k', 'Sản lượng trên mỗi lao động y')}${g.fn(k => 3 * Math.pow(k, 1 / 3), 0, 10, GREEN, 3.5)}${g.fn(k => 3.9 * Math.pow(k, 1 / 3), 0, 10, BLUE, 3, 60, 'stroke-dasharray="8 5"')}
    ${g.t(9.6, 6.1, 'y = A·k^α', 'h', 'end')}${g.t(9.6, 8.5, 'A tăng (công nghệ)', 'sm b', 'end')}
    ${g.line(1, 3, 2, 3, MU, 1.2)}${g.line(2, 3, 2, 3.78, MU, 1.2)}${g.line(7, 5.74, 8, 5.74, MU, 1.2)}${g.line(8, 5.74, 8, 6, MU, 1.2)}${g.t(2.3, 3.2, 'tăng nhiều', 'sm', 'start')}${g.t(8.2, 5.4, 'tăng ít', 'sm', 'start')}
    ${T(400, 332, 'Thêm vốn cho lợi suất giảm dần; chỉ công nghệ mới đẩy cả đường lên', 'sm mu')}`, 'Hàm sản xuất'); };
  F.solow = () => { const g = H.ax(110, 290, 540, 240);
    return V(800, 340, `${g.frame('Vốn trên mỗi lao động k', '')}${g.fn(k => 3 * Math.pow(k, .45), 0, 10, GREEN, 3)}${g.fn(k => 1.05 * Math.pow(k, .45), 0, 10, GOLD, 3)}${g.line(0, 0, 10, 4.6, RED, 3)}
    ${g.t(9.7, 8.5, 'y = f(k)', 'h', 'end')}${g.t(9.7, 3.4, 's·f(k) đầu tư', 'sm', 'end')}${g.t(9.8, 5.1, '(δ+n)·k hao mòn', 'sm r', 'end')}
    ${g.dot(4.49, 2.06, INK, 7)}${g.guide(4.49, 2.06, 'k*', '')}${g.arrow(2.5, 1, 4.3, 1, GREEN, 2)}${g.arrow(8, 1, 6, 1, RED, 2)}
    ${T(400, 332, 'Trạng thái dừng: đầu tư mới chỉ đủ bù hao mòn và dân số tăng', 'sm mu')}`, 'Mô hình Solow'); };
  F.koreaGhana = () => { const g = H.ax(90, 280, 600, 220, 63, 36); const kr = [[0, 1.1], [10, 2], [20, 3.3], [30, 6.5], [40, 12], [50, 20], [60, 30], [63, 33]], gh = [[0, 1.2], [10, 1.2], [20, 1], [30, .8], [40, 1], [50, 1.6], [60, 2.3], [63, 2.4]];
    return V(800, 330, `${g.frame('', 'GDP/người (nghìn USD, giá 2015)')}${g.grid([], [10, 20, 30])}${[10, 20, 30].map(v => g.yt(v, v)).join('')}${[[0, 1960], [20, 1980], [40, 2000], [60, 2020]].map(([x, y]) => g.xt(x, y)).join('')}
    ${g.pts(kr, BLUE, 3.5)}${g.pts(gh, GOLD, 3.5)}${g.t(62, 34.5, 'Hàn Quốc', 'h b', 'end')}${g.t(62, 4.6, 'Ghana', 'h', 'end')}
    ${T(400, 322, 'Năm 1960 hai nước có thu nhập gần như nhau (số làm tròn, minh họa xu hướng)', 'sm mu')}`, 'Hàn Quốc và Ghana'); };
  F.rule70 = () => V(800, 280, `
    ${[[1, 70], [2, 35], [5, 14], [7, 10], [10, 7]].map(([g, y], i) => T(130, 60 + i * 44, 'tăng ' + g + '%/năm', 'sm', 'end') + R(145, 42 + i * 44, y * 8, 28, i > 2 ? GREEN : GOLD, 'rx="4"') + T(155 + y * 8, 62 + i * 44, y + ' năm', 'sm', 'start')).join('')}
    ${T(400, 270, 'Số năm để thu nhập tăng gấp đôi ≈ 70 ÷ tốc độ tăng trưởng (%)', 'h')}`, 'Quy tắc 70');

  /* ---------- Chương 14: vĩ mô hiện đại ---------- */
  F.islm = () => { const g = H.ax(90, 300, 480, 260);
    return V(800, 350, `${g.frame('Sản lượng Y', 'Lãi suất r')}${g.line(1, 9, 8, 1.5, BLUE)}${g.line(1, 1.5, 9, 9, RED)}${g.line(2.5, 9.5, 9.5, 2, BLUE, 3, 'stroke-dasharray="8 5"')}
    ${g.t(8.2, 1, 'IS', 'h b', 'start')}${g.t(9.2, 9.4, 'LM', 'h r', 'start')}${g.t(9.7, 2.5, "IS'", 'h b', 'start')}${g.dot(4.73, 5.0, INK)}${g.dot(5.78, 5.98, GREEN, 8)}${g.arrow(3.4, 6.5, 4.4, 7.4, GREEN, 2)}
    ${T(705, 100, 'Chi tiêu chính phủ tăng:', 'sm')}${T(705, 122, 'IS dịch phải', 'sm')}${T(705, 160, 'Y tăng nhưng r cũng tăng', 'sm')}${T(705, 182, '→ "lấn át" đầu tư tư nhân', 'sm r')}`, 'Mô hình IS–LM'); };
  F.phillips = () => { const g = H.ax(110, 290, 540, 240, 10, 10);
    return V(800, 340, `${g.frame('Thất nghiệp (%)', 'Lạm phát (%)')}${g.fn(u => 12 / (u - 1.3) - .6, 2.6, 9.8, BLUE, 3)}${g.fn(u => 12 / (u - 1.3) + 2.4, 3.2, 9.8, BLUE, 3, 60, 'stroke-dasharray="8 5"')}${g.line(5, .2, 5, 10, RED, 3)}
    ${g.t(9.8, 1.2, 'ngắn hạn, kỳ vọng thấp', 'sm b', 'end')}${g.t(9.8, 4.6, 'kỳ vọng lạm phát cao hơn', 'sm b', 'end')}${g.t(5.2, 9.6, 'dài hạn: thẳng đứng tại NAIRU', 'sm r', 'start')}
    ${T(400, 332, 'Friedman – Phelps: đánh đổi chỉ tồn tại tạm thời, trước khi kỳ vọng điều chỉnh', 'sm mu')}`, 'Đường Phillips'); };
  F.taylor = () => V(800, 280, `
    ${T(400, 50, 'i = r* + π + 0,5·(π − π*) + 0,5·(khoảng cách sản lượng)', 'h')}
    ${BOX(40, 90, 340, 130, LR, 'Lạm phát 5%, mục tiêu 2%', ['r* = 1, sản lượng đúng tiềm năng', 'i = 1 + 5 + 0,5×3 = 7,5%'])}
    ${BOX(420, 90, 340, 130, LB, 'Lạm phát 1%, suy thoái −2%', ['r* = 1', 'i = 1 + 1 − 0,5 − 1 = 0,5%'])}
    ${T(400, 260, 'Lạm phát tăng 1 điểm → lãi suất danh nghĩa nên tăng hơn 1 điểm (nguyên tắc Taylor)', 'sm mu')}`, 'Quy tắc Taylor');
  F.qe = () => { const g = H.ax(90, 280, 600, 220, 18, 10); const d = [[0, .9], [1.9, 2.2], [4, 2.9], [6, 4.0], [7, 4.5], [10, 4.45], [12.7, 3.8], [13.2, 4.2], [13.5, 7.1], [15.3, 8.96], [16, 7.7], [17, 7.0], [18, 6.6]];
    return V(800, 330, `${g.frame('', 'Tài sản của Fed (nghìn tỷ USD)')}${g.grid([], [2, 4, 6, 8])}${[2, 4, 6, 8].map(v => g.yt(v, v)).join('')}${[[0, 2007], [5, 2012], [10, 2017], [15, 2022]].map(([x, y]) => g.xt(x, y)).join('')}
    ${g.area([[0, 0], ...d, [18, 0]], LB, .6)}${g.pts(d, BLUE, 3.5)}${g.t(3, 3.6, 'QE sau 2008', 'sm', 'middle')}${g.t(13.3, 8.4, 'đại dịch', 'sm r', 'end')}${g.t(17, 8.2, 'thu hẹp (QT)', 'sm', 'middle')}`, 'Nới lỏng định lượng'); };

  /* ---------- Chương 15: tài chính ---------- */
  F.npv = () => { const cf = [-100, 30, 30, 30, 30, 30];
    return V(800, 345, `${L(60, 160, 740, 160, INK, 2)}${cf.map((v, i) => { const x = 90 + i * 125, h = Math.abs(v) * 1.1; return R(x - 30, v < 0 ? 160 : 160 - h, 60, h, v < 0 ? RED : GREEN, 'rx="4"') + T(x, v < 0 ? 160 + h + 20 : 150 - h, v, 'h') + T(x, 335, 'năm ' + i, 'sm'); }).join('')}
    ${T(560, 40, 'Chiết khấu 10%/năm:', 'sm')}${T(560, 64, 'NPV = −100 + 30/1,1 + … + 30/1,1⁵ ≈ +13,7', 'h')}${T(560, 88, '→ dự án đáng làm', 'sm r')}`, 'Giá trị hiện tại ròng'); };
  F.yieldc = () => { const g = H.ax(110, 290, 540, 240, 30, 6);
    return V(800, 340, `${g.frame('Kỳ hạn (năm)', 'Lợi suất (%)')}${[1, 5, 10, 20, 30].map(v => g.xt(v, v)).join('')}${[2, 4, 6].map(v => g.yt(v, v)).join('')}
    ${g.fn(t => 1.5 + 2.6 * (1 - Math.exp(-t / 6)), .25, 30, GREEN, 3.5)}${g.fn(t => 5 - 1.1 * (1 - Math.exp(-t / 4)), .25, 30, RED, 3, 60, 'stroke-dasharray="8 5"')}
    ${g.t(29, 4.4, 'bình thường: dốc lên', 'sm', 'end')}${g.t(29, 3.5, 'đảo ngược: báo hiệu suy thoái', 'sm r', 'end')}`, 'Đường cong lợi suất'); };
  F.frontier = () => { const g = H.ax(110, 290, 540, 240);
    return V(800, 340, `${g.frame('Rủi ro (độ lệch chuẩn)', 'Lợi nhuận kỳ vọng')}${PL(Array.from({ length: 41 }, (_, i) => { const y = 1.5 + i * .2; return [g.X(2.2 + .25 * (y - 4) ** 2), g.Y(y)]; }), GOLD, 3.5)}
    ${g.line(0, 1.5, 5.86, 10, BLUE, 2.5)}${g.dot(0, 1.5, BLUE)}${g.t(.3, .8, 'tài sản phi rủi ro', 'sm', 'start')}${g.dot(2.675, 5.38, RED, 8)}${g.t(3.0, 5.1, 'danh mục thị trường', 'sm r', 'start')}
    ${[[5, 3], [6.5, 4.5], [7.8, 6.5], [4.4, 2.6], [8.5, 8]].map(([x, y]) => g.dot(x, y, MU, 4)).join('')}${g.t(8.6, 7.4, 'cổ phiếu lẻ', 'sm mu', 'start')}${g.t(5.3, 10.2, 'CML', 'h b', 'end')}${g.t(7.6, 8.6, 'biên hiệu quả', 'sm', 'start')}`, 'Biên hiệu quả Markowitz'); };
  F.bubble = () => { const g = H.ax(90, 280, 620, 230); const ph = [[0, 1], [2, 1.3], [4, 2], [5.5, 3.2], [6.5, 5.5], [7.2, 9.5], [7.6, 8], [8, 5], [8.6, 3], [9.4, 2.4], [10, 2.2]];
    return V(800, 330, `${g.frame('Thời gian', 'Giá tài sản')}${g.pts(ph, RED, 3.5)}${g.line(0, 1, 10, 2.5, MU, 2, 'stroke-dasharray="7 5"')}${g.t(10, 3, 'giá trị cơ bản', 'sm mu', 'end')}
    ${[[2, 2.1, 'chuyển dịch', 'middle'], [4.2, 3.0, 'bùng nổ', 'middle'], [6.3, 7.4, 'hưng phấn', 'end'], [7.6, 9.6, 'chốt lời', 'start'], [8.5, 4.7, 'hoảng loạn', 'start']].map(([x, y, s, a]) => g.t(x, y, s, 'sm', a)).join('')}
    ${T(400, 322, 'Năm giai đoạn của bong bóng theo Hyman Minsky và Charles Kindleberger', 'sm mu')}`, 'Vòng đời bong bóng'); };

  /* ---------- Chương 16: hành vi ---------- */
  F.system12 = () => V(800, 280, `
    ${BOX(40, 30, 330, 200, LY, 'Hệ thống 1', ['nhanh, tự động, cảm xúc', 'không tốn sức', '2 + 2 = ?', 'nhận ra khuôn mặt giận dữ'])}
    ${BOX(430, 30, 330, 200, LB, 'Hệ thống 2', ['chậm, có chủ ý, logic', 'tốn sức, dễ "lười"', '17 × 24 = ?', 'so sánh hai hợp đồng vay'])}
    ${T(400, 265, 'Daniel Kahneman, "Tư duy nhanh và chậm" (2011)', 'sm mu')}`, 'Hai hệ thống tư duy');
  F.prospect = () => { const g = H.ax(400, 175, 330, 140, 10, 10);
    return V(800, 350, `${A(60, 175, 760, 175, INK, 1.8)}${A(400, 330, 400, 20, INK, 1.8)}${T(760, 200, 'lãi', 'sm', 'end')}${T(70, 200, 'lỗ', 'sm', 'start')}${T(410, 30, 'giá trị cảm nhận', 'sm', 'start')}
    ${PL(Array.from({ length: 41 }, (_, i) => { const x = i / 4; return [400 + x * 33, 175 - 32 * Math.pow(x, .7)]; }), GREEN, 3.5)}${PL(Array.from({ length: 41 }, (_, i) => { const x = i / 4; return [400 - x * 33, 175 + 2.25 * 32 * Math.pow(x, .7) * .55]; }), RED, 3.5)}
    ${T(640, 70, 'được 1 triệu: vui', 'sm', 'middle')}${T(170, 320, 'mất 1 triệu: buồn gấp ≈ 2 lần', 'sm r', 'middle')}${T(400, 345, 'Lý thuyết triển vọng (Kahneman & Tversky, 1979)', 'sm mu')}`, 'Hàm giá trị'); };
  F.hyperbolic = () => V(800, 280, `
    ${BOX(40, 30, 330, 150, LG, 'Hôm nay chọn', ['100 nghìn ngay bây giờ', 'hay 110 nghìn ngày mai?', '→ đa số lấy NGAY'])}
    ${BOX(430, 30, 330, 150, LB, 'Hôm nay chọn', ['100 nghìn sau 1 năm', 'hay 110 nghìn sau 1 năm 1 ngày?', '→ đa số CHỜ thêm 1 ngày'])}
    ${T(400, 220, 'Cùng chênh lệch 1 ngày, nhưng sự kiên nhẫn đổi chiều: chiết khấu hyperbol', 'h')}${T(400, 250, 'Giải thích vì sao ta hay hoãn tiết kiệm, tập thể dục "từ thứ Hai tuần sau"', 'sm mu')}`, 'Thiên lệch hiện tại');

  /* ---------- Chương 17: tư tưởng, bất bình đẳng, môi trường ---------- */
  F.schools = () => { const ev = [[60, '1776', 'Smith'], [150, '1817', 'Ricardo'], [240, '1867', 'Marx'], [330, '1871', 'cận biên'], [430, '1936', 'Keynes'], [520, '1944', 'Hayek'], [610, '1960s', 'Friedman'], [710, '1979+', 'hành vi']];
    return V(780, 230, `${L(30, 110, 760, 110, INK, 3)}${ev.map(([x, y, n], i) => C(x, 110, 9, [GREEN, GREEN, RED, GOLD, BLUE, GOLD, GOLD, BLUE][i], 'stroke="#fff" stroke-width="2"') + T(x, i % 2 ? 150 : 82, y, 'h') + T(x, i % 2 ? 174 : 58, n, 'sm')).join('')}
    ${T(390, 215, 'Kinh tế học cổ điển → Marx → cách mạng cận biên → Keynes → trường phái thị trường → hành vi', 'sm mu')}`, 'Dòng thời gian tư tưởng kinh tế'); };
  F.lorenz = () => { const g = H.ax(170, 310, 280, 280, 100, 100);
    return V(800, 340, `${g.frame('% dân số (từ nghèo đến giàu)', '% thu nhập')}${g.line(0, 0, 100, 100, MU, 2, 'stroke-dasharray="7 5"')}
    ${g.area([[0, 0], ...Array.from({ length: 21 }, (_, i) => [i * 5, 100 * Math.pow(i / 20, 2.2)]), [100, 100]], GOLD, .4)}${g.fn(p => 100 * Math.pow(p / 100, 2.2), 0, 100, RED, 3.5)}
    ${g.t(57, 36, 'A', 'h')}${g.t(75, 20, 'B', 'h')}${T(640, 110, 'Gini = A ÷ (A + B)', 'h')}${T(640, 140, '0: hoàn toàn bình đẳng', 'sm')}${T(640, 164, '1: một người có tất cả', 'sm')}${T(640, 210, 'Việt Nam ≈ 0,36 (WB)', 'sm r')}${T(640, 234, 'Nam Phi ≈ 0,63', 'sm')}${T(640, 258, 'Slovakia ≈ 0,24', 'sm')}`, 'Đường Lorenz'); };
  F.carbon = () => V(800, 300, `
    ${BOX(40, 30, 330, 190, LR, 'Thuế carbon', ['định GIÁ cho mỗi tấn CO₂', 'lượng phát thải do thị trường', 'tự điều chỉnh', 'ví dụ: Thụy Điển, Canada'], RED)}
    ${BOX(430, 30, 330, 190, LG, 'Mua bán phát thải (ETS)', ['định LƯỢNG tổng hạn ngạch', 'giá do mua bán quyết định', 'ví dụ: EU ETS (2005),', 'Việt Nam thí điểm từ 2025'], GREEN)}
    ${T(400, 260, 'Cả hai đều "nội hóa" ngoại ứng: người gây ô nhiễm phải trả giá', 'h')}`, 'Định giá carbon');
  F.poverty = () => { const d = [['1990', 38], ['2000', 29], ['2010', 16], ['2019', 8.9], ['2024', 8.5]];
    return V(800, 320, `${H.bars(80, 260, 460, 200, d, 40, GOLD, v => String(v).replace('.', ',') + '%')}${T(660, 90, 'Tỷ lệ dân số thế giới', 'sm')}${T(660, 112, 'sống dưới chuẩn nghèo', 'sm')}${T(660, 134, 'cùng cực của WB', 'sm')}${T(660, 160, '(≈ 2,15 USD/ngày,', 'sm mu')}${T(660, 182, 'giá 2017)', 'sm mu')}
    ${T(310, 305, 'Số làm tròn theo Ngân hàng Thế giới; đà giảm chậm lại sau đại dịch', 'sm mu')}`, 'Nghèo cùng cực trên thế giới'); };
})();
