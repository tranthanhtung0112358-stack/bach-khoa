/* Sử Việt — ảnh đợt 7: ảnh do người dùng cung cấp cho các nhân vật (nguồn và giấy phép chưa xác minh).
   Tệp ảnh: img/u-<id>.jpg. Tượng, tranh về nhân vật trước thế kỷ XIX là tác phẩm đời sau, không phải chân dung thật. */
window.SU = window.SU || { entries: [] };
{
const U = "tư liệu do người dùng cung cấp";
const L = [
  ["au-lac", "Tượng thờ An Dương Vương (tác phẩm đời sau)", "center 20%"],
  ["nam-viet", "Tượng thờ Triệu Vũ Đế ở đền Đồng Xâm (ảnh: Mathilde Tuyết Trần)", "center 25%"],
  ["ba-trieu", "Khu đền thờ Bà Triệu", "center"],
  ["ly-nam-de", "Tượng thờ Lý Nam Đế (tác phẩm hiện đại)", "center 20%"],
  ["mai-thuc-loan", "Tượng đài Hoàng đế Mai Thúc Loan (tác phẩm hiện đại)", "center 15%"],
  ["phung-hung", "Tượng thờ Bố Cái Đại Vương Phùng Hưng", "center 30%"],
  ["khuong-viet", "Tranh minh họa Thiền sư Khuông Việt (tác phẩm hiện đại)", "center 20%"],
  ["van-hanh", "Tranh minh họa Vạn Hạnh xuất gia ở chùa Lục Tổ (tác phẩm hiện đại)", "center"],
  ["ly-thuong-kiet", "Tranh vẽ Lý Thường Kiệt và bài thơ 'Nam quốc sơn hà' (tác phẩm hiện đại)", "center 20%"],
  ["huyen-quang", "Tranh minh họa Thiền sư Huyền Quang (sách 'Tranh truyện lịch sử Việt Nam', NXB Kim Đồng)", "center 25%"],
  ["phap-loa", "Tranh minh họa Thiền sư Pháp Loa (tác phẩm hiện đại)", "center 25%"],
  ["luong-the-vinh", "Tranh minh họa Lương Thế Vinh và giai thoại cân voi (tác phẩm hiện đại)", "center 20%"],
  ["alexandre-de-rhodes", "Chân dung Alexandre de Rhodes (tranh sơn dầu, thế kỷ XVII)", "center 25%"],
  ["doan-thi-diem", "Tranh bìa sách 'Đoàn Thị Điểm' (Lê Phương Liên, tranh Văn Minh; NXB Kim Đồng)", "center 20%"],
  ["nguyen-gia-thieu", "Tượng bán thân Nguyễn Gia Thiều nơi thờ tự (tác phẩm hiện đại)", "center 20%"],
  ["ba-huyen-thanh-quan", "Tranh minh họa Bà Huyện Thanh Quan (tác phẩm hiện đại)", "center 15%"],
  ["cao-ba-quat", "Tranh bìa sách 'Cao Bá Quát – Danh nhân truyện ký' (Trúc Khê; Alpha Books, NXB Thông Tấn)", "center 15%"],
  ["nguyen-khuyen", "Ảnh chân dung Nguyễn Khuyến", "center 25%"],
  ["truong-vinh-ky", "Ảnh chụp Trương Vĩnh Ký (thế kỷ XIX)", "center 15%"],
  ["dao-tan", "Tượng bán thân Đào Tấn (ảnh từ đồ họa của TTXVN)", "center 20%"],
  ["alexandre-yersin", "Ảnh chụp Alexandre Yersin thời trẻ", "center 20%"],
  ["tran-te-xuong", "Chân dung tái hiện Trần Tế Xương (tác phẩm hiện đại, không phải ảnh thật)", "center 25%"],
  ["ngo-van-chieu", "Chân dung Quan phủ Ngô Văn Chiêu", "center 20%"],
  ["tan-da", "Tranh chân dung Tản Đà (tác phẩm đời sau)", "center 30%"],
  ["dao-duy-anh", "Ảnh chân dung Đào Duy Anh", "center 25%"],
  ["nguyen-van-huyen", "Ảnh chân dung Nguyễn Văn Huyên thời trẻ", "center 20%"],
  ["to-ngoc-van", "Ảnh chân dung họa sĩ Tô Ngọc Vân (báo in thập niên 1940)", "center 30%"],
  ["nguyen-gia-tri", "Họa sĩ Nguyễn Gia Trí lúc về già (ảnh TTXVN)", "center 30%"],
  ["nguyen-tuan", "Nhà văn Nguyễn Tuân với chiếc tẩu quen thuộc", "center 35%"],
  ["han-mac-tu", "Ảnh chân dung Hàn Mặc Tử", "center 35%"],
  ["xuan-dieu", "Ảnh chân dung Xuân Diệu thời trẻ", "center 25%"],
  ["bui-xuan-phai", "Ảnh chân dung họa sĩ Bùi Xuân Phái", "center 25%"],
  ["to-huu", "Ảnh chân dung nhà thơ Tố Hữu", "center 25%"],
  ["huynh-phu-so", "Ảnh chân dung Huỳnh Phú Sổ thời trẻ", "center 25%"],
  ["luu-huu-phuoc", "Ảnh chân dung nhạc sĩ Lưu Hữu Phước", "center 25%"],
  ["pham-duy", "Nhạc sĩ Phạm Duy lúc về già", "center 30%"],
  ["thich-nhat-hanh", "Thiền sư Thích Nhất Hạnh trong một buổi lễ", "center 15%"],
  ["hoang-tuy", "Giáo sư Hoàng Tụy", "center 20%"],
  ["lao-tu", "Tranh khắc 'Thái Thượng Lão Quân' – hình tượng Lão Tử (tác phẩm đời sau)", "center 30%"],
  ["giesu", "Tranh 'Chúa Kitô Đấng an ủi' của Carl Bloch (1875)", "center 15%"],
  ["ly-bach", "Tranh chân dung Lý Bạch (tác phẩm đời sau)", "center 30%"],
  ["leonardo-da-vinci", "Chân dung Leonardo da Vinci (tranh khắc theo bức chân dung tự họa)", "center 25%"],
  ["michelangelo", "Chân dung Michelangelo do Daniele da Volterra vẽ", "center 30%"],
  ["martin-luther", "Chân dung Martin Luther do Lucas Cranach vẽ (1528)", "center 25%"],
  ["shakespeare", "Bức chân dung 'Chandos' được cho là của Shakespeare", "center 25%"],
  ["galileo", "Chân dung Galileo do Justus Sustermans vẽ (1636)", "center 20%"],
  ["newton", "Chân dung Isaac Newton do Godfrey Kneller vẽ (1689)", "center 20%"],
  ["beethoven", "Chân dung Beethoven do Joseph Karl Stieler vẽ (1820)", "center 20%"],
  ["darwin", "Ảnh chụp Charles Darwin lúc về già", "center 25%"],
  ["pasteur", "Ảnh chụp Louis Pasteur", "center 20%"],
  ["tolstoy", "Chân dung Tolstoy do Ilya Repin vẽ (1887)", "center 15%"],
  ["marie-curie", "Ảnh chụp Marie Curie khoảng năm 1920", "center 20%"],
  ["picasso", "Pablo Picasso tại xưởng vẽ", "center 20%"]
];
L.forEach(([id, cap, pos]) => {
  SU.images["u-" + id] = { cap, by: U, lic: "", page: "", portrait: true, pos };
  const cur = SU.entryImg[id];
  SU.entryImg[id] = cur ? [].concat(cur, "u-" + id) : "u-" + id;
});
/* Ảnh tác phẩm (hiện ở mục "Tác phẩm tiêu biểu" của nhân vật) */
Object.assign(SU.images, {
  "w-to-ngoc-van": { cap: "Thiếu nữ bên hoa huệ – Tô Ngọc Vân (1943)", by: U, lic: "", page: "", pos: "center" },
  "w-nguyen-gia-tri": { cap: "Một phần bức sơn mài Vườn xuân Trung Nam Bắc – Nguyễn Gia Trí", by: U, lic: "", page: "", pos: "center" },
  "w-bui-xuan-phai": { cap: "Một bức 'Phố Phái' – Bùi Xuân Phái", by: U, lic: "", page: "", pos: "center" },
  "w-nguyen-tuan": { cap: "Ảnh ghép giới thiệu Nguyễn Tuân trên nền trang 'Chữ người tử tù'", by: U, lic: "", page: "", pos: "center" }
});
}
