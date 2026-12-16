/* Sử Việt — ảnh đợt 4: chân dung nhân vật cận đại, hiện đại (Wikimedia Commons, giấy phép tự do) */
window.SU = window.SU || { entries: [] };
{
const C = t => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(t.replace(/ /g, "_"));
const P = "Phạm vi công cộng", top = "center 18%";
const add = (k, cap, by, lic, file, o) => SU.images[k] = Object.assign({ cap, by, lic, page: C(file), portrait: true, pos: top }, o || {});
add("n-pham-xuan-an", "Phạm Xuân Ẩn cùng bạn bè thời du học ở California, cuối thập niên 1950", "BearCommando", "CC0", "Pham Xuan An taking picture with California then-Governor Brown, his friend Rosann Rhodes and Rich Martin..jpg", { portrait: false, pos: "center 30%" });
add("n-le-duc-anh", "Lê Đức Anh thời chiến tranh", "Khuyết danh", P, "Leducanh2.jpg");
add("n-vo-thi-sau", "Võ Thị Sáu", "Khuyết danh", P, "Portrait of Võ Thị Sáu.jpg");
add("n-nguyen-van-troi", "Tượng Nguyễn Văn Trỗi (tác phẩm hiện đại)", "Michal Maňas", "CC BY 4.0", "Nguyen Van Troi statue.jpg");
add("n-kim-dong", "Tượng Kim Đồng (tác phẩm hiện đại)", "Phương Huy", P, "Kim Đồng Nông Văn Dền.JPG");
add("n-ton-that-tung", "Giáo sư Tôn Thất Tùng năm 1947", "Khuyết danh", P, "Professor Tôn Thất Tùng (1947).jpg");
add("n-dang-thuy-tram", "Tượng đài liệt sĩ, bác sĩ Đặng Thùy Trâm ở Đức Phổ (Quảng Ngãi)", "Thái Nhi", "CC BY 3.0", "Dang Thuy Tram.jpg", { pos: "center 30%" });
add("n-tran-dai-nghia", "Tượng Trần Đại Nghĩa (tác phẩm hiện đại)", "Bùi Thụy Đào Nguyên", "CC BY-SA 3.0", "Tượng Trần Đại Nghĩa.jpg");
add("n-ta-quang-buu", "Giáo sư Tạ Quang Bửu", "Nguyễn Xuân Hãn", "CC BY-SA 4.0", "Ta Quang Buu.jpg");
add("n-tran-van-giau", "Trần Văn Giàu năm 1940 (ảnh hồ sơ của chính quyền thuộc địa)", "Chính quyền Nam Kỳ thuộc Pháp", P, "Trần Văn Giàu 1940 (cropped).jpg");
add("n-nguyen-huu-tho", "Luật sư Nguyễn Hữu Thọ", "Khuyết danh", P, "Nguyễn Hữu Thọ.jpg");
add("n-tran-van-tra", "Thượng tướng Trần Văn Trà", "Khuyết danh", P, "Tranvantra (cropped).jpg");
add("n-hoang-van-thai", "Đại tướng Hoàng Văn Thái", "Khuyết danh", P, "Đại tướng Hoàng Văn Thái.jpg");
add("n-le-trong-tan", "Lê Trọng Tấn", "Khuyết danh", P, "Le Trong Tan.jpg");
add("n-nguyen-co-thach", "Bộ trưởng Nguyễn Cơ Thạch năm 1976", "Bert Verhoeff / Anefo", "CC0", "Nguyễn Cơ Thạch 1976.jpg");
add("n-nguyen-cao-ky", "Nguyễn Cao Kỳ năm 1967", "USIA (Lưu trữ Quốc gia Mỹ)", P, "Nguyen Cao Ky 1967.jpg");
add("n-truong-dinh", "Chân dung Trương Định (tranh vẽ đời sau)", "Khuyết danh", P, "Truong Dinh.JPG");
add("n-nguyen-trung-truc", "Chân dung Nguyễn Trung Trực trên bàn thờ (tranh vẽ đời sau)", "Wikipedia tiếng Việt", "CC BY-SA 3.0", "Nguyen Trung Truc portrait.jpg");
add("n-luong-van-can", "Lương Văn Can", "Khuyết danh", P, "Portrait of Lương Ôn Như (Lương Văn Can) (cropped).jpg");
add("n-nguyen-van-vinh", "Nguyễn Văn Vĩnh thời trẻ, ảnh in trên báo cũ", "Khuyết danh", P, "Portrait of Mr. Nguyễn Văn Vĩnh in his twenties.jpg");
add("n-ly-tu-trong", "Lý Tự Trọng", "Khuyết danh", P, "Ảnh chụp Lý Tự Trọng (1914-1931).jpg");
add("n-ngo-gia-tu", "Ngô Gia Tự", "Khuyết danh", P, "Nhà cách mạng Ngô Gia Tự.jpg");
add("n-vo-van-tan", "Võ Văn Tần", "Khuyết danh", P, "Portrait of Võ Văn Tần 2.jpg");
add("n-van-cao", "Nhạc sĩ Văn Cao thời trẻ", "Khuyết danh", P, "Musician Văn Cao.jpg");
add("n-nam-cao", "Nhà văn Nam Cao", "Khuyết danh", P, "Portrait of Nam Cao.jpg");
add("n-pham-tuan-tem", "Tem Liên Xô năm 1980 kỷ niệm chuyến bay vũ trụ Xô – Việt của Phạm Tuân và Viktor Gorbatko", "Bưu chính Liên Xô", P, "The Soviet Union 1980 CPA 5098 stamp (Soviet-Vietnamese Space Flight. Cosmonauts returning to Earth).jpg", { pos: "center" });
add("n-mig17", "Máy bay MiG-17 số hiệu 2047 trưng bày tại Bảo tàng Phòng không – Không quân", "Bình Giang (Wikipedia tiếng Việt)", P, "MIG17 so 2047.JPG", { portrait: false, pos: "center" });
add("n-thich-quang-duc", "Đài tưởng niệm Hòa thượng Thích Quảng Đức tại nơi ngài tự thiêu (TP. Hồ Chí Minh)", "Ngô Trung", "CC BY 3.0", "Statue of Thích Quảng Đức monk.JPG", { pos: "center 40%" });
add("n-do-muoi", "Đỗ Mười", "Lưu Ly (Wikipedia tiếng Việt)", "CC BY-SA 3.0", "Do Muoi cropped.jpg");
add("n-le-kha-phieu", "Lê Khả Phiêu năm 2011", "Mai Bá Lê", "CC BY-SA 4.0", "Lekhaphieu2011.jpg");
add("n-chu-huy-man", "Đại tướng Chu Huy Mân", "Zodanh", "CC BY-SA 4.0", "Chu Huy Mân.png");
add("n-ngo-bao-chau", "Giáo sư Ngô Bảo Châu", "Nguyentrongphu", "CC BY-SA 4.0", "Ngô Bảo Châu.JPG");
add("n-la-van-cau", "Anh hùng La Văn Cầu cùng gia đình và đồng đội", "Lương Văn Phúc", "CC BY 2.0", "Gia đình Anh hùng La Văn Cầu và đồng đội.jpg", { portrait: false, pos: "center" });
add("n-tran-van-on", "Tượng Trần Văn Ơn (tác phẩm hiện đại)", "Michal Maňas", "CC BY 4.0", "Tran Van On statue.jpg");
Object.assign(SU.entryImg, {
  "pham-xuan-an": "n-pham-xuan-an", "le-duc-anh": "n-le-duc-anh", "vo-thi-sau": "n-vo-thi-sau", "nguyen-van-troi": "n-nguyen-van-troi",
  "kim-dong": "n-kim-dong", "ton-that-tung": "n-ton-that-tung", "dang-thuy-tram": "n-dang-thuy-tram", "tran-dai-nghia": "n-tran-dai-nghia",
  "ta-quang-buu": "n-ta-quang-buu", "tran-van-giau": "n-tran-van-giau", "nguyen-huu-tho": "n-nguyen-huu-tho", "tran-van-tra": "n-tran-van-tra",
  "hoang-van-thai-le-trong-tan": ["n-hoang-van-thai", "n-le-trong-tan"], "xuan-thuy-nguyen-co-thach": "n-nguyen-co-thach",
  "nguyen-cao-ky": "n-nguyen-cao-ky", "truong-dinh": "n-truong-dinh", "nguyen-trung-truc": "n-nguyen-trung-truc",
  "khang-chien-nam-ky": ["n-truong-dinh", "n-nguyen-trung-truc"], "luong-van-can": "n-luong-van-can", "nguyen-van-vinh": "n-nguyen-van-vinh",
  "ly-tu-trong": "n-ly-tu-trong", "ngo-gia-tu": "n-ngo-gia-tu", "vo-van-tan": "n-vo-van-tan", "van-cao": "n-van-cao", "nam-cao": "n-nam-cao",
  "pham-tuan": "n-pham-tuan-tem", "nguyen-van-bay": "n-mig17", "thich-quang-duc": "n-thich-quang-duc", "bien-co-phat-giao-1963": "n-thich-quang-duc",
  "tong-bi-thu-doi-moi": ["n-do-muoi", "n-le-kha-phieu"], "chu-huy-man": "n-chu-huy-man", "ngo-bao-chau": "n-ngo-bao-chau",
  "anh-hung-chong-phap-2": ["n-la-van-cau", "n-tran-van-on"], "dong-kinh-nghia-thuc": ["n-luong-van-can", "n-phan-chau-trinh", "n-huynh-thuc-khang"],
  "nguyen-thai-hoc": "n-nguyen-thai-hoc"
});
}
