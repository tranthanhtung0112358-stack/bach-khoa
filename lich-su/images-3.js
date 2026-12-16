/* Sử Việt — ảnh đợt 3: nhân vật, di tích cận đại và hiện đại (Wikimedia Commons, giấy phép tự do) */
window.SU = window.SU || { entries: [] };
{
const C = t => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(t.replace(/ /g, "_"));
const P = "Phạm vi công cộng", top = "center 18%";
Object.assign(SU.images, {
  "n-nguyen-dinh-chieu": { cap: "Chân dung Nguyễn Đình Chiểu (tranh vẽ đời sau)", by: "Khuyết danh", lic: P, page: C("Chân dung Nguyễn Đình Chiểu.jpg"), portrait: true, pos: top },
  "n-tran-trong-kim":    { cap: "Trần Trọng Kim", by: "Theo sách của Vũ Ngọc Phan", lic: P, page: C("Portrait of Lệ Thần Trần Trọng Kim (cropped).jpg"), portrait: true, pos: top },
  "n-pham-quynh":        { cap: "Phạm Quỳnh ở Hà Nội năm 1930", by: "Khuyết danh", lic: P, page: C("Phạm Quỳnh in Hanoi (1930).jpg"), portrait: true, pos: top },
  "n-pham-hong-thai":    { cap: "Phạm Hồng Thái", by: "Khuyết danh", lic: P, page: C("PhamHongThai.jpg"), portrait: true, pos: top },
  "n-nguyen-an-ninh":    { cap: "Nguyễn An Ninh", by: "Khuyết danh", lic: P, page: C("Nguyen An Ninh.jpg"), portrait: true, pos: top },
  "n-le-hong-phong":     { cap: "Lê Hồng Phong", by: "Khuyết danh", lic: P, page: C("Le Hong Phong.gif"), portrait: true, pos: top },
  "n-ha-huy-tap":        { cap: "Hà Huy Tập", by: "Khuyết danh", lic: P, page: C("Ha Huy Tap.jpg"), portrait: true, pos: top },
  "n-nguyen-van-cu":     { cap: "Nguyễn Văn Cừ", by: "Khuyết danh", lic: P, page: C("Nguyễn Văn Cừ.jpg"), portrait: true, pos: top },
  "n-cao-dai":           { cap: "Tòa Thánh Cao Đài Tây Ninh", by: "Gary Todd", lic: "CC0", page: C("Cao Dai Holy See (10037404444).jpg") },
  "n-con-dao":           { cap: "'Chuồng cọp' ở nhà tù Côn Đảo", by: "Rudolph A. Furtado", lic: "CC0", page: C("'TIGER CAGES',solitary confinrment for prisoners..JPG") },
  "n-hoa-lo":            { cap: "Cổng nhà tù Hỏa Lò (Maison Centrale), Hà Nội", by: "David McKelvey", lic: "CC BY 2.0", page: C("Hoa Lo Prison (Maison Centrale), Hanoi (6923115824).jpg") },
  "n-ngo-dinh-diem":     { cap: "Ngô Đình Diệm", by: "Bộ Quốc phòng Mỹ", lic: P, page: C("Ngo Dinh Diem - Thumbnail - ARC 542189.png"), portrait: true, pos: top },
  "n-nguyen-van-thieu":  { cap: "Tổng thống Nguyễn Văn Thiệu phát biểu", by: "Phủ Tổng thống Việt Nam Cộng hòa", lic: P, page: C("President Nguyễn Văn Thiệu speaking.jpg"), portrait: true, pos: "center 25%" },
  "n-duong-van-minh":    { cap: "Dương Văn Minh năm 1964", by: "Việt Nam Cộng hòa", lic: P, page: C("Portrait of Dương Văn Minh, Vietnam Fights and Builds No.1, July 1964.jpg"), portrait: true, pos: top },
  "n-binh-dinh":         { cap: "Nguyễn Thị Bình và Nguyễn Thị Định cùng các đồng chí", by: "Tư liệu của bà Nguyễn Thị Bình", lic: P, page: C("Nguyen Thi Binh and Dinh.jpg") },
  "n-le-duc-tho":        { cap: "Lê Đức Thọ tại sân bay Orly (Paris) năm 1972", by: "Associated Press", lic: P, page: C("Le Duc Tho at Orly Field 1972.jpg"), portrait: true, pos: top },
  "n-ton-duc-thang":     { cap: "Chủ tịch Tôn Đức Thắng", by: "Khuyết danh", lic: P, page: C("Tôn Đức Thắng.jpg"), portrait: true, pos: top },
  "n-nguyen-chi-thanh":  { cap: "Nguyễn Chí Thanh năm 1951", by: "Khuyết danh", lic: P, page: C("NguyenChiThanh1951.jpg"), portrait: true, pos: top },
  "n-van-tien-dung":     { cap: "Văn Tiến Dũng năm 1954", by: "Tạp chí LIFE", lic: P, page: C("Van Tien Dung 1954.jpg"), portrait: true, pos: top },
  "n-phan-van-khai":     { cap: "Thủ tướng Phan Văn Khải", by: "Bộ Quốc phòng Mỹ", lic: P, page: C("Phan Van Khai.jpg"), portrait: true, pos: top },
  "n-nguyen-phu-trong":  { cap: "Tổng Bí thư Nguyễn Phú Trọng năm 2023", by: "Adam Schultz, Nhà Trắng", lic: P, page: C("Nguyen Phu Trong HN2023.jpg"), portrait: true, pos: top },
  "n-thuy-dien-hoa-binh":{ cap: "Hồ và đập thủy điện Hòa Bình trên sông Đà", by: "VN.NguyenDucDuy", lic: "CC BY-SA 4.0", page: C("Hoa Binh Dam in Vietnam.jpg") },
  "n-son-my":            { cap: "Tượng đài tưởng niệm ở Khu chứng tích Sơn Mỹ (Quảng Ngãi)", by: "Adam Jones", lic: "CC BY-SA 3.0", page: C("My Lai Memorial Site - Vietnam - Main Monument.JPG"), portrait: true, pos: "center 30%" },
  "n-le-quy-don":        { cap: "Tượng Lê Quý Đôn (tác phẩm hiện đại)", by: "Amore Mio", lic: "CC BY-SA 3.0", page: C("Statue of Le Quy Don cropped.png"), portrait: true, pos: top },
  "n-hai-thuong-lan-ong":{ cap: "Tượng đài Hải Thượng Lãn Ông (tác phẩm hiện đại)", by: "Nguyenquangdongtump", lic: "CC BY-SA 4.0", page: C("Tượng Đài Hải Thượng Lãn Ông.jpg"), portrait: true, pos: "center 30%" }
});
Object.assign(SU.entryImg, {
  "nguyen-dinh-chieu": "n-nguyen-dinh-chieu", "tran-trong-kim": "n-tran-trong-kim", "pham-quynh-nam-phong": "n-pham-quynh",
  "pham-hong-thai": "n-pham-hong-thai", "nguyen-an-ninh": "n-nguyen-an-ninh",
  "le-hong-phong-ha-huy-tap-nguyen-van-cu": ["n-le-hong-phong", "n-ha-huy-tap", "n-nguyen-van-cu"],
  "cao-dai-hoa-hao": "n-cao-dai", "nha-tu-thuoc-dia": ["n-con-dao", "n-hoa-lo"], "ngo-dinh-diem": "n-ngo-dinh-diem",
  "nguyen-van-thieu": "n-nguyen-van-thieu", "duong-van-minh": "n-duong-van-minh", "nguyen-thi-dinh": "n-binh-dinh",
  "nguyen-thi-binh": "n-binh-dinh", "le-duc-tho": "n-le-duc-tho", "ton-duc-thang": "n-ton-duc-thang",
  "nguyen-chi-thanh": "n-nguyen-chi-thanh", "van-tien-dung": "n-van-tien-dung", "phan-van-khai": "n-phan-van-khai",
  "nguyen-phu-trong": "n-nguyen-phu-trong", "thuy-dien-hoa-binh": "n-thuy-dien-hoa-binh", "son-my": "n-son-my",
  "le-quy-don": "n-le-quy-don", "hai-thuong-lan-ong": "n-hai-thuong-lan-ong",
  "hiep-dinh-paris": ["n-le-duc-tho", "n-binh-dinh"], "dong-khoi": "n-binh-dinh", "viet-nam-cong-hoa": ["n-ngo-dinh-diem", "n-nguyen-van-thieu"]
});
}
