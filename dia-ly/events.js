/* Ngày này trong địa lý: [tháng, ngày, nội dung, id mục liên quan] */
window.EVT = [
[1, 26, 'Ngày Hải quan quốc tế – thương mại toàn cầu đi qua các cảng biển', 'giao-thuong'],
[2, 2, 'Ngày Đất ngập nước thế giới (Công ước Ramsar 1971)', 'dia-hinh-song'],
[3, 20, 'Khoảng ngày xuân phân: ngày và đêm dài bằng nhau khắp Trái Đất', 'quanh-mat-troi'],
[3, 21, 'Ngày Quốc tế về Rừng', 'sinh-quyen'],
[3, 22, 'Ngày Nước thế giới', 'tuan-hoan-nuoc'],
[3, 23, 'Ngày Khí tượng thế giới', 'doi-khi-hau'],
[4, 22, 'Ngày Trái Đất', 'ben-vung'],
[5, 18, 'Năm 1980: núi lửa St. Helens (Mỹ) phun trào dữ dội', 'nui-lua'],
[5, 22, 'Ngày Quốc tế Đa dạng sinh học', 'sinh-quyen'],
[5, 29, 'Năm 1953: Edmund Hillary và Tenzing Norgay lên tới đỉnh Everest', 'nui'],
[6, 5, 'Ngày Môi trường thế giới', 'ben-vung'],
[6, 8, 'Ngày Đại dương thế giới, khép lại Tuần lễ Biển và Hải đảo Việt Nam (1–8/6)', 'bien'],
[6, 17, 'Ngày Chống sa mạc hóa và hạn hán', 'doi-khi-hau'],
[6, 21, 'Khoảng ngày hạ chí: ngày dài nhất ở bán cầu Bắc', 'quanh-mat-troi'],
[7, 1, 'Năm 2025: Việt Nam chính thức có 34 tỉnh, thành phố sau sắp xếp đơn vị hành chính', 'vi-tri'],
[7, 11, 'Ngày Dân số thế giới', 'dan-so'],
[7, 12, 'Năm 2016: Tòa Trọng tài theo UNCLOS ra phán quyết về Biển Đông', 'unclos'],
[8, 15, 'Năm 1914: kênh đào Panama chính thức thông tàu', 'giao-thuong'],
[8, 27, 'Năm 1883: núi lửa Krakatoa (Indonesia) phun trào, tiếng nổ nghe thấy cách hàng nghìn km', 'nui-lua'],
[9, 6, 'Năm 1522: con tàu Victoria về tới Tây Ban Nha, hoàn thành chuyến đi vòng quanh thế giới đầu tiên', 'hinh-dang'],
[9, 7, 'Năm 2024: bão Yagi (bão số 3) đổ bộ Quảng Ninh – Hải Phòng', 'bao'],
[9, 16, 'Ngày Quốc tế Bảo vệ tầng ôzôn', 'cac-tang'],
[9, 23, 'Khoảng ngày thu phân', 'quanh-mat-troi'],
[10, 13, 'Ngày Quốc tế Giảm nhẹ rủi ro thiên tai', 'rui-ro'],
[11, 5, 'Ngày Thế giới Nhận thức về sóng thần', 'dong-dat'],
[11, 8, 'Năm 2013: siêu bão Hải Yến đổ bộ Philippines', 'bao'],
[11, 15, 'Năm 2022: dân số thế giới đạt 8 tỉ người', 'dan-so'],
[11, 17, 'Năm 1869: kênh đào Suez khánh thành', 'giao-thuong'],
[12, 5, 'Ngày Đất thế giới', 'phong-hoa'],
[12, 10, 'Năm 1982: Công ước Liên Hợp Quốc về Luật Biển được ký tại Montego Bay', 'unclos'],
[12, 11, 'Ngày Quốc tế Miền núi', 'nui'],
[12, 12, 'Năm 2015: Thỏa thuận Paris về khí hậu được thông qua', 'bdkh'],
[12, 14, 'Năm 1911: đoàn của Roald Amundsen lần đầu đặt chân tới Nam Cực', 'chau-dai-duong'],
[12, 22, 'Khoảng ngày đông chí: đêm dài nhất ở bán cầu Bắc', 'quanh-mat-troi'],
[12, 26, 'Năm 2004: sóng thần Ấn Độ Dương', 'dong-dat']
];
window.TODAY = function (d, ALL) {
  const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const les = ALL[((n % ALL.length) + ALL.length) % ALL.length];
  const ev = window.EVT.find(e => e[0] === d.getMonth() + 1 && e[1] === d.getDate()) || null;
  return { les, ev };
};
