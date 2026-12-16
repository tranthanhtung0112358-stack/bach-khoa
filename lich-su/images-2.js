/* Sử Việt — ảnh nhân vật (Wikimedia Commons, giấy phép tự do). Tượng và đền thờ là tác phẩm đời sau, không phải chân dung thật. */
window.SU = window.SU || { entries: [] };
{
const C = t => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(t.replace(/ /g, "_"));
const P = "Phạm vi công cộng", top = "center 18%";
Object.assign(SU.images, {
  "n-ngo-quyen":        { cap: "Tượng bán thân Ngô Quyền tại Bảo tàng Lịch sử Quân sự Việt Nam (tác phẩm hiện đại)", by: "Phương Huy", lic: "CC BY-SA 4.0", page: C("Tượng Ngô Quyền tại Bảo tàng lịch sử quân sự Việt Nam, Hà Nội năm 2017.jpg"), portrait: true, pos: top },
  "n-ly-thai-to":       { cap: "Tượng đài Lý Thái Tổ bên hồ Hoàn Kiếm, Hà Nội (dựng năm 2004)", by: "thalling55", lic: "CC BY 2.0", page: C("Ly Thai To statue.jpg"), portrait: true, pos: top },
  "n-tran-hung-dao":    { cap: "Tượng đài Trần Hưng Đạo ở công trường Mê Linh, Thành phố Hồ Chí Minh", by: "Bùi Thụy Đào Nguyên", lic: "CC BY-SA 3.0", page: C("Statue of Tran Hung Dao at Me Linh Square.jpg"), portrait: true, pos: top },
  "n-tran-nhan-tong":   { cap: "Tượng thờ Trần Nhân Tông", by: "Lưu Ly (Wikipedia tiếng Việt)", lic: P, page: C("Trần Nhân Tông.jpg"), portrait: true, pos: "center 30%" },
  "n-le-loi":           { cap: "Tượng đài Lê Lợi (tác phẩm hiện đại)", by: "Bùi Thụy Đào Nguyên", lic: "CC BY-SA 3.0", page: C("Statue of Lê Lợi.jpg"), portrait: true, pos: top },
  "n-nguyen-trai":      { cap: "Tượng Nguyễn Trãi (tác phẩm hiện đại)", by: "NHHP (Wikipedia tiếng Việt)", lic: "CC BY-SA 3.0", page: C("Statue of Nguyen Trai.jpg"), pos: "center 40%" },
  "n-lang-minh-mang":   { cap: "Lăng Minh Mạng (Hiếu Lăng), Huế", by: "Chainwit.", lic: "CC BY 4.0", page: C("Lăng Minh Mạng - Mausoleum of Emperor Minh Mạng (2024) - img 05.jpg") },
  "n-lang-tu-duc":      { cap: "Lăng Tự Đức (Khiêm Lăng), Huế", by: "CEphoto, Uwe Aranas", lic: "CC BY-SA 3.0", page: C("Hue Vietnam Tomb-of-Emperor-Tu-Duc-05.jpg") },
  "n-phan-thanh-gian":  { cap: "Phái bộ Phan Thanh Giản (ngồi giữa) tại Marseille, Pháp, năm 1863", by: "Thobert de Cassien", lic: P, page: C("Ambassador Phan Thanh Gian and officials 1863, Marseilles, France.jpg") },
  "n-ton-that-thuyet":  { cap: "Chân dung Tôn Thất Thuyết", by: "Khuyết danh", lic: P, page: C("Portrait of Regent Tôn Thất Thuyết (cropped).jpg"), portrait: true, pos: top },
  "n-ham-nghi":         { cap: "Vua Hàm Nghi thời lưu đày ở Algérie", by: "Khuyết danh", lic: P, page: C("Emperor Ham Nghi.jpg"), portrait: true, pos: top },
  "n-phan-dinh-phung":  { cap: "Phan Đình Phùng, ảnh in trên báo cũ", by: "Khuyết danh", lic: P, page: C("Portrait of Phan Đình Phùng.png"), portrait: true, pos: "center 30%" },
  "n-de-tham":          { cap: "Hoàng Hoa Thám (Đề Thám), ảnh của Pierre Dieulefils", by: "Pierre Dieulefils", lic: P, page: C("Đề Thám.jpg"), portrait: true, pos: top },
  "n-thanh-thai":       { cap: "Vua Thành Thái trong triều phục", by: "Pierre Dieulefils", lic: P, page: C("Emperor Thanh Thai in court costume (black & white).jpg"), portrait: true, pos: top },
  "n-duy-tan":          { cap: "Vua Duy Tân thời niên thiếu", by: "Khuyết danh", lic: P, page: C("Duy Tân Emperor.jpg"), portrait: true, pos: top },
  "n-phan-chau-trinh":  { cap: "Phan Châu Trinh, ảnh chụp tại hiệu Khánh Ký", by: "Khánh Ký", lic: P, page: C("Phan Chau Trinh.jpg"), portrait: true, pos: top },
  "n-huynh-thuc-khang": { cap: "Huỳnh Thúc Kháng", by: "Khuyết danh", lic: P, page: C("Portrait of Mr. Huỳnh Thúc Kháng (1876 - 1947).jpg"), portrait: true, pos: top },
  "n-nguyen-thai-hoc":  { cap: "Nguyễn Thái Học khi bị bắt (1930)", by: "Khuyết danh", lic: P, page: C("Nguyễn Thái Học.jpg"), portrait: true, pos: top },
  "n-tran-phu":         { cap: "Tổng Bí thư Trần Phú", by: "Khánh Hữu", lic: P, page: C("Trần Phú.jpg"), portrait: true, pos: top },
  "n-nguyen-thi-minh-khai": { cap: "Nguyễn Thị Minh Khai", by: "Khuyết danh", lic: P, page: C("Nguyen Thi Minh Khai.jpg"), portrait: true, pos: top },
  "n-bao-dai":          { cap: "Hoàng đế Bảo Đại", by: "Khuyết danh", lic: P, page: C("Portrait of Emperor Bao Dai.jpg"), portrait: true, pos: top },
  "n-doi-vntt-gpq":     { cap: "Võ Nguyên Giáp và Đội Việt Nam Tuyên truyền Giải phóng quân, năm 1944", by: "Khuyết danh", lic: P, page: C("Vo Nguyen Giap, Vietminh forces, 1944.jpg") },
  "n-vo-nguyen-giap":   { cap: "Đại tướng Võ Nguyên Giáp", by: "Khuyết danh", lic: P, page: C("Mr. Vo Nguyen Giap.jpg"), portrait: true, pos: top },
  "n-le-duan":          { cap: "Lê Duẩn", by: "Khuyết danh", lic: P, page: C("Le duan.png"), portrait: true, pos: top },
  "n-pham-van-dong":    { cap: "Thủ tướng Phạm Văn Đồng", by: "Anefo (Lưu trữ Quốc gia Hà Lan)", lic: "CC0", page: C("Pham Van Dong president van Noord Vietnam , kop, Bestanddeelnr 925-5159.jpg"), portrait: true, pos: top },
  "n-truong-chinh":     { cap: "Trường Chinh năm 1955", by: "Khuyết danh", lic: P, page: C("TruongChinh1955.jpg"), portrait: true, pos: top },
  "n-nguyen-van-linh":  { cap: "Tổng Bí thư Nguyễn Văn Linh năm 1986", by: "AP", lic: P, page: C("Nguyen Van Linh 1986.jpg"), portrait: true, pos: top },
  "n-vo-van-kiet":      { cap: "Thủ tướng Võ Văn Kiệt", by: "Văn phòng Nội các Nhật Bản", lic: "CC BY 4.0", page: C("Mr. Vo Van Kiet.jpg"), portrait: true, pos: top }
});
["e-ho-chi-minh", "e-phan-boi-chau", "e-quang-trung"].forEach(k => { if (SU.images[k]) SU.images[k].portrait = true; });
Object.assign(SU.entryImg, {
  "ngo-quyen": ["n-ngo-quyen", "p-ly-tran"], "ly-cong-uan": "n-ly-thai-to", "tran-hung-dao": ["n-tran-hung-dao", "p-ly-tran"],
  "tran-nhan-tong": "n-tran-nhan-tong", "le-loi": ["n-le-loi", "p-le-so"], "nguyen-trai": "n-nguyen-trai",
  "minh-mang": "n-lang-minh-mang", "tu-duc": "n-lang-tu-duc", "phan-thanh-gian": "n-phan-thanh-gian",
  "ton-that-thuyet": "n-ton-that-thuyet", "ham-nghi": "n-ham-nghi", "can-vuong": ["n-ham-nghi", "n-ton-that-thuyet", "n-phan-dinh-phung"],
  "phan-dinh-phung": "n-phan-dinh-phung", "yen-the": "n-de-tham", "thanh-thai-duy-tan": ["n-thanh-thai", "n-duy-tan"],
  "phan-chau-trinh": "n-phan-chau-trinh", "huynh-thuc-khang": "n-huynh-thuc-khang", "dong-kinh-nghia-thuc": ["n-phan-chau-trinh", "n-huynh-thuc-khang"],
  "viet-nam-quoc-dan-dang": "n-nguyen-thai-hoc", "tran-phu": "n-tran-phu", "thanh-lap-dang": ["e-ho-chi-minh", "n-tran-phu"],
  "nguyen-thi-minh-khai": "n-nguyen-thi-minh-khai", "bao-dai": "n-bao-dai", "quoc-gia-viet-nam": "n-bao-dai",
  "viet-minh": "n-doi-vntt-gpq", "vo-nguyen-giap": "n-vo-nguyen-giap", "dien-bien-phu": ["p-khang-chien", "n-vo-nguyen-giap"],
  "le-duan": "n-le-duan", "pham-van-dong": "n-pham-van-dong", "hiep-dinh-geneve": "n-pham-van-dong",
  "truong-chinh": "n-truong-chinh", "nguyen-van-linh": "n-nguyen-van-linh", "doi-moi": "n-nguyen-van-linh", "vo-van-kiet": "n-vo-van-kiet",
  "nguyen-ai-quoc": "e-ho-chi-minh", "phan-boi-chau": "e-phan-boi-chau"
});
}
