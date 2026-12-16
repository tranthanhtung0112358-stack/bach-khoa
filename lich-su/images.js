/* Sử Việt — ảnh minh họa. Tất cả lấy từ Wikimedia Commons, giấy phép tự do (phạm vi công cộng, CC0, CC BY, CC BY-SA). */
window.SU = window.SU || { entries: [] };
const C = "https://commons.wikimedia.org/wiki/File:";
SU.images = {
  "p-tien-su":      { cap: "Rìu đá thời tiền sử, di chỉ Rạch Núi (Long An)", by: "HappyMidnight", lic: "CC BY-SA 3.0", page: C + "Axe(Stone),_Artefacts_of_Rach_Nui_site(Long_An_province)_01.jpg", fit: "contain" },
  "p-dung-nuoc":    { cap: "Trống đồng Ngọc Lũ, văn hóa Đông Sơn (Bảo tàng Lịch sử Quốc gia)", by: "VuThiAnh", lic: "Phạm vi công cộng", page: C + "Ngoc_Lu.jpg" },
  "p-bac-thuoc":    { cap: "Hai Bà Trưng cưỡi voi đánh giặc, tranh dân gian Đông Hồ", by: "Khuyết danh", lic: "Phạm vi công cộng", page: C + "Hai_ba_trung_Dong_Ho_painting.jpg" },
  "p-tu-chu":       { cap: "Đền thờ vua Đinh Tiên Hoàng ở cố đô Hoa Lư (Ninh Bình)", by: "Jean-Pierre Dalbéra", lic: "CC BY 2.0", page: C + "Temple_comm%C3%A9moratif_au_roi_Dinh_Tien_Hoang_(Hoa_Lu).jpg" },
  "p-ly-tran":      { cap: "Cọc gỗ trận Bạch Đằng năm 1288, trưng bày tại bảo tàng", by: "Gary Todd", lic: "CC0", page: C + "Wood_Stakes_Used_to_Destroy_Mongol_Fleet_at_Bach_Dang,_1288_(9732100161).jpg", pos: "center 30%" },
  "p-le-so":        { cap: "Khu di tích Lam Kinh (Thanh Hóa), quê hương khởi nghĩa Lam Sơn và nơi đặt lăng các vua Lê sơ", by: "Bùi Lê Việt Cường", lic: "CC BY-SA 4.0", page: C + "Lam_Kinh.jpg" },
  "p-phan-tranh":   { cap: "Chùa Cầu ở phố cổ Hội An, thương cảng Đàng Trong", by: "Steffen Schmitz", lic: "CC BY-SA 4.0", page: C + "H%E1%BB%99i_An,_Ch%C3%B9a_C%E1%BA%A7u,_2020-01_CN-02.jpg" },
  "p-tay-son":      { cap: "Tranh cung đình nhà Thanh vẽ chiến dịch ở An Nam 1788–1789 (thể hiện theo góc nhìn nhà Thanh)", by: "Họa sĩ cung đình nhà Thanh", lic: "Phạm vi công cộng", page: C + "Battle_at_the_River_Tho-xuong.jpg" },
  "p-nguyen":       { cap: "Hoàng thành Huế nhìn từ khu vực Ngọ Môn", by: "Chainwit.", lic: "CC BY 4.0", page: C + "Hu%E1%BA%BF_(2024)_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_(Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF)_-_img_07.jpg" },
  "p-phap-thuoc":   { cap: "'Prise de Saigon' — tranh của Antoine Morel-Fatio về việc quân Pháp đánh thành Gia Định ngày 18/2/1859", by: "Antoine Léon Morel-Fatio", lic: "Phạm vi công cộng", page: C + "Prise_de_Saigon_18_Fevrier_1859_Antoine_Morel-Fatio.jpg" },
  "p-khang-chien":  { cap: "Lá cờ 'Quyết chiến quyết thắng' trên nóc hầm De Castries, Điện Biên Phủ, 7/5/1954", by: "Quân đội nhân dân Việt Nam", lic: "Phạm vi công cộng", page: C + "Victory_in_Battle_of_Dien_Bien_Phu.jpg" },
  "p-hien-dai":     { cap: "Thành phố Hồ Chí Minh bên sông Sài Gòn", by: "Pimnl", lic: "CC0", page: C + "Ho_Chi_Minh_City_Skyline.jpg" },
  "e-chua-mot-cot": { cap: "Chùa Một Cột, Hà Nội", by: "Ruud", lic: "CC BY-SA 2.0", page: C + "Chua_Mot_Cot.jpg" },
  "e-van-mieu":     { cap: "Nhà bia tiến sĩ ở Văn Miếu – Quốc Tử Giám", by: "Gryffindor", lic: "CC BY-SA 3.0", page: C + "Van_Mieu_Hanoi_4.jpg" },
  "e-thanh-tay-do": { cap: "Cổng nam Thành nhà Hồ, xây bằng những khối đá lớn", by: "Silviculture (Wikipedia tiếng Việt)", lic: "Phạm vi công cộng", page: C + "Tay_Do_castle_South_gate.JPG" },
  "e-quang-trung":  { cap: "Tượng đài Quang Trung tại Bảo tàng Quang Trung (Bình Định)", by: "Liftold (Wikipedia tiếng Việt)", lic: "CC BY-SA 3.0", page: C + "T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i_Quang_Trung_t%E1%BA%A1i_B%E1%BA%A3o_t%C3%A0ng_Quang_Trung.JPG", pos: "center 20%" },
  "e-phan-boi-chau":{ cap: "Phan Bội Châu, ảnh in trong một ấn phẩm những năm 1920", by: "Khuyết danh", lic: "Phạm vi công cộng", page: C + "Portrait_of_Phan_B%E1%BB%99i_Ch%C3%A2u.jpg", pos: "center 25%" },
  "e-ho-chi-minh":  { cap: "Chủ tịch Hồ Chí Minh năm 1946", by: "Khuyết danh", lic: "Phạm vi công cộng", page: C + "Ho_Chi_Minh_-_1946_Portrait.jpg", pos: "center 25%" },
  "e-nam-1946":     { cap: "Hồ Chí Minh cùng tướng Leclerc và Jean Sainteny năm 1946", by: "Service Cinématographique des Armées", lic: "Phạm vi công cộng", page: C + "1946_Ho_Chi_Minh_Leclerc_Sainteny_2.png" },
  "e-dinh-doc-lap": { cap: "Dinh Độc Lập (Hội trường Thống Nhất), Thành phố Hồ Chí Minh", by: "Rudolph A. Furtado", lic: "CC0", page: C + "Independence_Palace(Reunification_Palace).JPG" },
  "e-thuyen-nhan":  { cap: "Người di cư bằng thuyền được tàu Hải quân Mỹ cứu trên Biển Đông năm 1984", by: "Lt. Carl R. Begy, Hải quân Mỹ", lic: "Phạm vi công cộng", page: C + "35_Vietnamese_boat_people.JPEG", pos: "center 35%" }
};
SU.periodImg = { "tien-su": "p-tien-su", "dung-nuoc": "p-dung-nuoc", "bac-thuoc": "p-bac-thuoc", "tu-chu": "p-tu-chu", "ly-tran": "p-ly-tran", "le-so": "p-le-so", "phan-tranh": "p-phan-tranh", "tay-son": "p-tay-son", "nguyen": "p-nguyen", "phap-thuoc": "p-phap-thuoc", "khang-chien": "p-khang-chien", "hien-dai": "p-hien-dai" };
