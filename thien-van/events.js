/* Sự kiện thiên văn theo ngày trong năm: [tháng, ngày, nội dung, mã mục liên quan]
   Mưa sao băng, điểm phân/chí là ngày gần đúng (± 1 ngày tùy năm). */
window.EVT = [
 [1, 3, 'Trái Đất ở điểm cận nhật, gần Mặt Trời nhất trong năm (≈ 147 triệu km), dù miền Bắc đang mùa lạnh', 'bon-mua'],
 [1, 4, 'Mưa sao băng Thiên Long (Quadrantids) cực đại đêm 3 rạng sáng 4/1', 'sao-bang'],
 [1, 7, 'Năm 1610, Galileo lần đầu thấy các vệ tinh của Sao Mộc qua kính thiên văn', 'sao-moc'],
 [2, 14, 'Năm 1990, Voyager 1 chụp ảnh "Chấm xanh mờ nhạt" – Trái Đất từ 6 tỷ km', 'trai-dat-ht'],
 [2, 18, 'Năm 1930, Clyde Tombaugh phát hiện Diêm Vương Tinh', 'hanh-tinh-lun'],
 [3, 13, 'Năm 1781, William Herschel phát hiện Thiên Vương Tinh', 'thien-vuong'],
 [3, 20, 'Xuân phân: ngày và đêm dài gần bằng nhau trên khắp Trái Đất', 'bon-mua'],
 [4, 10, 'Năm 2019, công bố ảnh chụp đầu tiên về một hố đen (M87*)', 'ho-den'],
 [4, 12, 'Năm 1961, Yuri Gagarin trở thành người đầu tiên bay vào vũ trụ', 'lich-su'],
 [4, 22, 'Mưa sao băng Thiên Cầm (Lyrids) cực đại, xem sau nửa đêm', 'sao-bang'],
 [4, 24, 'Năm 1990, kính viễn vọng Hubble được phóng lên quỹ đạo', 'kinh-vu-tru'],
 [5, 6, 'Mưa sao băng Bảo Bình Eta cực đại – bụi của sao chổi Halley, xem trước bình minh', 'sao-choi'],
 [6, 21, 'Hạ chí: ngày dài nhất năm ở Bắc bán cầu', 'bon-mua'],
 [7, 4, 'Năm 1054, các nhà thiên văn Trung Hoa ghi lại "khách tinh" – siêu tân tinh tạo ra Tinh vân Con Cua', 'sieu-tan-tinh'],
 [7, 14, 'Năm 2015, tàu New Horizons bay ngang Diêm Vương Tinh', 'hanh-tinh-lun'],
 [7, 20, 'Năm 1969, Apollo 11 đưa con người lên Mặt Trăng', 'lich-su'],
 [7, 23, 'Năm 1980, Phạm Tuân trở thành người Việt Nam đầu tiên bay vào vũ trụ', 'lich-su'],
 [8, 12, 'Mưa sao băng Anh Tiên (Perseids) cực đại đêm 12 rạng sáng 13/8', 'sao-bang'],
 [8, 24, 'Năm 2006, IAU xếp Diêm Vương Tinh thành hành tinh lùn', 'hanh-tinh-lun'],
 [8, 25, 'Năm 2012, Voyager 1 đi vào không gian liên sao', 'tau-tham-do'],
 [9, 5, 'Năm 1977, tàu Voyager 1 được phóng', 'tau-tham-do'],
 [9, 14, 'Năm 2015, máy dò LIGO lần đầu ghi được sóng hấp dẫn từ hai hố đen va nhau', 'ho-den'],
 [9, 23, 'Thu phân; cũng ngày này năm 1846, Hải Vương Tinh được tìm thấy nhờ tính toán', 'hai-vuong'],
 [9, 26, 'Năm 2022, tàu DART cố ý đâm vào tiểu hành tinh Dimorphos để thử "phòng thủ hành tinh"', 'tieu-hanh-tinh'],
 [10, 4, 'Năm 1957, Sputnik 1 – vệ tinh nhân tạo đầu tiên – được phóng', 'lich-su'],
 [10, 21, 'Mưa sao băng Lạp Hộ (Orionids) cực đại – bụi của sao chổi Halley', 'sao-bang'],
 [10, 24, 'Năm 1995, nhật thực toàn phần quét qua miền Nam Việt Nam', 'nhat-thuc'],
 [11, 2, 'Năm 2000, Trạm Vũ trụ Quốc tế bắt đầu có người ở liên tục', 'iss'],
 [11, 17, 'Mưa sao băng Sư Tử (Leonids) cực đại', 'sao-bang'],
 [12, 14, 'Mưa sao băng Song Tử (Geminids) cực đại – thường đẹp nhất năm, đêm 13 rạng sáng 14/12', 'sao-bang'],
 [12, 21, 'Đông chí: ngày ngắn nhất, đêm dài nhất năm ở Bắc bán cầu', 'bon-mua'],
 [12, 24, 'Năm 1968, phi hành đoàn Apollo 8 chụp ảnh "Trái Đất mọc"', 'tau-tham-do'],
 [12, 25, 'Năm 2021, kính viễn vọng James Webb được phóng', 'kinh-vu-tru']
];
/* Bài của ngày và thông báo: dùng chung cho trang, service worker và máy chủ */
window.TODAY = function (d, ALL) {
  const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const les = ALL[((n % ALL.length) + ALL.length) % ALL.length];
  const ev = window.EVT.find(e => e[0] === d.getMonth() + 1 && e[1] === d.getDate()) || null;
  const short = (t, k) => t.length > k ? t.slice(0, k - 1).replace(/\s+\S*$/, '') + '…' : t;
  const D = d.getDate() + '/' + (d.getMonth() + 1);
  return {
    les, ev,
    title: ev ? 'Thiên văn ngày ' + D : 'Bài thiên văn hôm nay',
    body: ev ? short(ev[2] + '. Bài hôm nay: ' + les.t + '.', 220) : short(les.t + ': ' + les.know, 220),
    url: './#hom-nay'
  };
};
