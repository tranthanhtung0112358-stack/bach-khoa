/* Sử Việt — phân loại nhân vật tiêu biểu theo lĩnh vực (dùng cho tab "Nhân vật").
   Mỗi nhân vật có thể thuộc nhiều lĩnh vực; mục đầu là lĩnh vực chính.
   ct: Chính trị – trị nước · qs: Quân sự · cm: Yêu nước – cách mạng · tg: Tôn giáo – tư tưởng
   vh: Văn học – thơ ca · nt: Nghệ thuật · kh: Khoa học – y học – giáo dục */
window.NV = {
  LV: {
    ct: { ten: "Chính trị – trị nước", mau: "#a0522d" },
    qs: { ten: "Quân sự", mau: "#8b1e1e" },
    cm: { ten: "Yêu nước – cách mạng", mau: "#c0392b" },
    tg: { ten: "Tôn giáo – tư tưởng", mau: "#b7791f" },
    vh: { ten: "Văn học – thơ ca", mau: "#2f6b4f" },
    nt: { ten: "Nghệ thuật", mau: "#6a4c93" },
    kh: { ten: "Khoa học – y học – giáo dục", mau: "#1d6a96" }
  },
  /* Tên ngắn hiển thị trên thẻ (nếu khác tên mục) */
  TEN: {
    "le-van-duyet": "Lê Văn Duyệt", "dinh-bo-linh": "Đinh Tiên Hoàng", "le-hoan": "Lê Hoàn (Lê Đại Hành)", "ly-cong-uan": "Lý Công Uẩn (Lý Thái Tổ)",
    "tran-nhan-tong": "Trần Nhân Tông", "le-thanh-tong": "Lê Thánh Tông", "quang-trung": "Quang Trung – Nguyễn Huệ",
    "gia-long": "Gia Long", "minh-mang": "Minh Mạng", "nguyen-du": "Nguyễn Du", "phan-boi-chau": "Phan Bội Châu",
    "phan-chau-trinh": "Phan Châu Trinh", "le-van-huu": "Lê Văn Hưu", "tue-tinh": "Tuệ Tĩnh", "ngo-si-lien": "Ngô Sĩ Liên",
    "nguyen-hoang": "Nguyễn Hoàng", "nguyen-cong-tru": "Nguyễn Công Trứ", "tu-duc": "Tự Đức", "nguyen-truong-to": "Nguyễn Trường Tộ",
    "ham-nghi": "Hàm Nghi", "thanh-thai-duy-tan": "Thành Thái, Duy Tân", "bao-dai": "Bảo Đại", "huyen-tran": "Công chúa Huyền Trân",
    "nguyen-chich": "Nguyễn Chích", "trinh-kiem": "Trịnh Kiểm", "nguyen-phuc-khoat": "Võ vương Nguyễn Phúc Khoát", "thieu-tri": "Thiệu Trị",
    "phan-dinh-phung": "Phan Đình Phùng", "pham-quynh-nam-phong": "Phạm Quỳnh", "pham-hong-thai": "Phạm Hồng Thái",
    "le-hong-phong-ha-huy-tap-nguyen-van-cu": "Lê Hồng Phong, Hà Huy Tập, Nguyễn Văn Cừ", "anh-hung-chong-phap": "Phan Đình Giót, Tô Vĩnh Diện, Bế Văn Đàn…",
    "anh-hung-chong-phap-2": "La Văn Cầu, Cù Chính Lan, Mạc Thị Bưởi…", "hoang-van-thai-le-trong-tan": "Hoàng Văn Thái, Lê Trọng Tấn",
    "xuan-thuy-nguyen-co-thach": "Xuân Thủy, Nguyễn Cơ Thạch", "nguyen-thai-hoc": "Nguyễn Thái Học, Cô Giang",
    "kim-ngoc": "Kim Ngọc", "tong-bi-thu-doi-moi": "Đỗ Mười, Lê Khả Phiêu, Nông Đức Mạnh", "thich-quang-duc": "Hòa thượng Thích Quảng Đức",
    "hai-ba-trung": "Hai Bà Trưng", "ba-trieu": "Bà Triệu", "ly-nam-de": "Lý Nam Đế (Lý Bí)", "mai-thuc-loan": "Mai Thúc Loan",
    "phung-hung": "Phùng Hưng", "ngo-quyen": "Ngô Quyền", "ly-thuong-kiet": "Lý Thường Kiệt", "ho-quy-ly": "Hồ Quý Ly",
    "au-lac": "An Dương Vương", "nam-viet": "Triệu Đà", "khuong-viet": "Thiền sư Khuông Việt", "huyen-quang": "Huyền Quang",
    "phap-loa": "Pháp Loa", "alexandre-de-rhodes": "Alexandre de Rhodes", "ngo-van-chieu": "Ngô Văn Chiêu", "huynh-phu-so": "Huỳnh Phú Sổ",
    "nguyen-gia-thieu": "Nguyễn Gia Thiều", "nguyen-khuyen": "Nguyễn Khuyến", "dao-tan": "Đào Tấn", "truong-vinh-ky": "Trương Vĩnh Ký",
    "phat-thich-ca": "Đức Phật Thích Ca", "a-duc": "Vua A Dục (Ashoka)", "khong-tu": "Khổng Tử", "charlemagne": "Charlemagne",
    "thanh-cat-tu-han": "Thành Cát Tư Hãn", "gandhi": "Mahatma Gandhi", "lao-tu": "Lão Tử", "giesu": "Giê-su", "martin-luther": "Martin Luther",
    "ly-bach": "Lý Bạch", "khang-huu-vi-luong-khai-sieu": "Khang Hữu Vi, Lương Khải Siêu", "hoi-giao": "Muhammad",
    "tan-thuy-hoang": "Tần Thủy Hoàng", "hot-tat-liet": "Hốt Tất Liệt", "cach-mang-tan-hoi": "Tôn Trung Sơn"
  },
  /* id mục → lĩnh vực */
  MAP: {
    /* Việt Nam: dựng nước – Bắc thuộc (các mục sự kiện gắn với nhân vật) */
    "au-lac": ["ct", "qs"], "nam-viet": ["ct"], "hai-ba-trung": ["cm", "qs"], "ba-trieu": ["cm", "qs"], "ly-nam-de": ["ct", "cm"],
    "mai-thuc-loan": ["cm", "qs"], "phung-hung": ["cm", "qs"], "ngo-quyen": ["qs", "ct"],
    /* Tự chủ – Lý – Trần – Hồ */
    "tran-quang-khai": ["ct", "qs", "vh"], "mac-dang-dung": ["ct", "qs"], "nguyen-huu-canh": ["ct", "qs"], "le-van-duyet": ["ct", "qs"],
    "dinh-bo-linh": ["ct", "qs"], "le-hoan": ["ct", "qs"], "khuong-viet": ["tg", "ct"], "van-hanh": ["tg"], "ly-cong-uan": ["ct"],
    "y-lan": ["ct"], "ly-thuong-kiet": ["qs"], "to-hien-thanh": ["ct"], "tran-thu-do": ["ct"], "tran-hung-dao": ["qs"],
    "tran-binh-trong": ["qs"], "tran-nhan-tong": ["ct", "tg", "vh"], "phap-loa": ["tg"], "huyen-quang": ["tg", "vh"],
    "huyen-tran": ["ct"], "chu-van-an": ["kh"], "le-van-huu": ["kh"], "tue-tinh": ["kh", "tg"], "ho-quy-ly": ["ct"],
    /* Lê sơ – phân tranh – Tây Sơn */
    "le-loi": ["ct", "qs"], "le-lai": ["qs"], "nguyen-trai": ["vh", "ct"], "nguyen-chich": ["qs"], "le-thanh-tong": ["ct", "vh"],
    "ngo-si-lien": ["kh"], "luong-the-vinh": ["kh"], "nguyen-binh-khiem": ["vh", "kh"], "trinh-kiem": ["ct"], "nguyen-hoang": ["ct"],
    "dao-duy-tu": ["qs", "ct"], "alexandre-de-rhodes": ["tg", "kh"], "nguyen-phuc-khoat": ["ct"], "doan-thi-diem": ["vh"],
    "le-quy-don": ["kh", "vh"], "hai-thuong-lan-ong": ["kh"], "nguyen-gia-thieu": ["vh"], "quang-trung": ["qs", "ct"],
    "ngo-thi-nham": ["ct", "vh"], "bui-thi-xuan": ["qs"],
    /* Nhà Nguyễn */
    "gia-long": ["ct"], "minh-mang": ["ct"], "nguyen-du": ["vh"], "ho-xuan-huong": ["vh"], "nguyen-cong-tru": ["ct", "vh"],
    "thieu-tri": ["ct"], "tu-duc": ["ct", "vh"], "cao-ba-quat": ["vh", "cm"], "ba-huyen-thanh-quan": ["vh"], "phan-thanh-gian": ["ct"],
    "nguyen-tri-phuong": ["qs"], "nguyen-truong-to": ["kh", "ct"], "nguyen-dinh-chieu": ["vh", "cm"],
    /* Pháp thuộc */
    "truong-dinh": ["qs", "cm"], "nguyen-trung-truc": ["qs", "cm"], "hoang-dieu": ["qs"], "ton-that-thuyet": ["cm", "qs"],
    "ham-nghi": ["cm", "ct"], "phan-dinh-phung": ["cm", "qs"], "hoang-hoa-tham": ["cm", "qs"], "truong-vinh-ky": ["kh", "vh"],
    "nguyen-khuyen": ["vh"], "tran-te-xuong": ["vh"], "dao-tan": ["nt", "vh"], "alexandre-yersin": ["kh"],
    "thanh-thai-duy-tan": ["cm", "ct"], "phan-boi-chau": ["cm", "vh"], "phan-chau-trinh": ["cm"], "huynh-thuc-khang": ["cm", "ct"],
    "luong-van-can": ["cm", "kh"], "nguyen-van-vinh": ["vh", "kh"], "pham-quynh-nam-phong": ["vh", "ct"], "tran-trong-kim": ["kh", "ct"],
    "tan-da": ["vh"], "ngo-van-chieu": ["tg"], "pham-hong-thai": ["cm"], "nguyen-thai-hoc": ["cm"], "nguyen-an-ninh": ["cm"],
    "tran-phu": ["cm"], "ngo-gia-tu": ["cm"], "ly-tu-trong": ["cm"], "le-hong-phong-ha-huy-tap-nguyen-van-cu": ["cm"],
    "nguyen-thi-minh-khai": ["cm"], "hoang-van-thu": ["cm"], "vo-van-tan": ["cm"], "ho-tung-mau": ["cm"], "nguyen-luong-bang": ["cm", "ct"],
    "han-mac-tu": ["vh"], "xuan-dieu": ["vh"], "nguyen-tuan": ["vh"], "nam-cao": ["vh"], "nguyen-gia-tri": ["nt"],
    "dao-duy-anh": ["kh"], "bao-dai": ["ct"],
    /* 1945 – 1975 */
    "ho-chi-minh": ["ct", "cm", "vh"], "vo-nguyen-giap": ["qs"], "ton-duc-thang": ["ct", "cm"], "truong-chinh": ["ct", "cm"],
    "pham-van-dong": ["ct"], "le-duan": ["ct"], "nguyen-chi-thanh": ["qs"], "van-tien-dung": ["qs"], "tran-van-tra": ["qs"],
    "hoang-van-thai-le-trong-tan": ["qs"], "chu-huy-man": ["qs"], "le-duc-tho": ["ct"], "xuan-thuy-nguyen-co-thach": ["ct"],
    "nguyen-thi-dinh": ["qs", "cm"], "nguyen-thi-binh": ["ct"], "nguyen-huu-tho": ["ct"], "tran-van-giau": ["kh", "cm"],
    "kim-dong": ["cm"], "vo-thi-sau": ["cm"], "nguyen-van-troi": ["cm"], "anh-hung-chong-phap": ["qs"], "anh-hung-chong-phap-2": ["qs"],
    "pham-xuan-an": ["qs"], "dang-thuy-tram": ["kh", "vh"], "ton-that-tung": ["kh"], "pham-ngoc-thach": ["kh", "cm"],
    "dang-van-ngu": ["kh"], "tran-dai-nghia": ["kh", "qs"], "ta-quang-buu": ["kh"], "ho-dac-di": ["kh"], "luong-dinh-cua": ["kh"],
    "nguyen-van-huyen": ["kh"], "to-ngoc-van": ["nt"], "bui-xuan-phai": ["nt"], "van-cao": ["nt"], "luu-huu-phuoc": ["nt"],
    "pham-duy": ["nt"], "to-huu": ["vh", "ct"], "huynh-phu-so": ["tg"], "thich-quang-duc": ["tg"],
    "ngo-dinh-diem": ["ct"], "nguyen-van-thieu": ["ct"], "duong-van-minh": ["ct", "qs"], "nguyen-cao-ky": ["ct", "qs"],
    "bui-quang-than": ["qs"], "nguyen-van-bay": ["qs"],
    /* Sau 1975 */
    "nguyen-van-linh": ["ct"], "vo-van-kiet": ["ct"], "phan-van-khai": ["ct"], "le-duc-anh": ["ct", "qs"], "nguyen-phu-trong": ["ct"],
    "tong-bi-thu-doi-moi": ["ct"], "kim-ngoc": ["ct"], "pham-tuan": ["kh", "qs"], "trinh-cong-son": ["nt"], "hoang-tuy": ["kh"],
    "ngo-bao-chau": ["kh"], "thich-nhat-hanh": ["tg", "vh"],
    /* Thế giới */
    "phat-thich-ca": ["tg"], "lao-tu": ["tg"], "khong-tu": ["tg", "kh"], "giesu": ["tg"], "hoi-giao": ["tg", "ct"], "a-duc": ["ct", "tg"],
    "tan-thuy-hoang": ["ct"], "alexandros": ["qs", "ct"], "julius-caesar": ["ct", "qs"], "charlemagne": ["ct"], "ly-bach": ["vh"],
    "thanh-cat-tu-han": ["qs", "ct"], "hot-tat-liet": ["ct"], "martin-luther": ["tg"], "leonardo-da-vinci": ["nt", "kh"],
    "michelangelo": ["nt"], "shakespeare": ["vh"], "galileo": ["kh"], "newton": ["kh"], "washington": ["ct", "qs"],
    "jefferson": ["ct"], "napoleon": ["qs", "ct"], "beethoven": ["nt"], "darwin": ["kh"], "lincoln": ["ct"], "pasteur": ["kh"],
    "tolstoy": ["vh"], "tu-hy-thai-hau": ["ct"], "ly-hong-chuong": ["ct"], "khang-huu-vi-luong-khai-sieu": ["ct", "kh"],
    "cach-mang-tan-hoi": ["cm", "ct"], "marie-curie": ["kh"], "einstein": ["kh"], "picasso": ["nt"], "gandhi": ["cm", "tg"],
    "lenin": ["cm", "ct"], "stalin": ["ct"], "hitler": ["ct"], "churchill": ["ct"], "roosevelt": ["ct"], "de-gaulle": ["ct", "qs"],
    "mao-trach-dong": ["ct", "cm"], "chu-an-lai": ["ct"], "tuong-gioi-thach": ["ct", "qs"], "vien-the-khai": ["ct"], "tran-doc-tu": ["cm", "kh"],
    "kennedy": ["ct"], "fidel-castro": ["cm", "ct"], "mandela": ["cm", "ct"], "mlk": ["cm", "tg"], "gorbachev": ["ct"],
    "dang-tieu-binh": ["ct"], "ly-quang-dieu": ["ct"], "theodore-roosevelt": ["ct"], "wilson": ["ct"], "truman": ["ct"],
    "eisenhower": ["ct", "qs"], "lyndon-johnson": ["ct"], "nixon": ["ct"], "ford": ["ct"], "carter": ["ct"], "reagan": ["ct"],
    "bush-cha": ["ct"], "clinton": ["ct"], "bush-con": ["ct"], "obama": ["ct"], "trump": ["ct"], "biden": ["ct"],
    "luu-thieu-ky": ["ct"], "hoa-quoc-phong": ["ct"], "ho-dieu-bang": ["ct"], "trieu-tu-duong": ["ct"], "giang-trach-dan": ["ct"],
    "ly-bang": ["ct"], "chu-dung-co": ["ct"], "ho-cam-dao": ["ct"], "on-gia-bao": ["ct"], "tap-can-binh": ["ct"],
    "ly-khac-cuong": ["ct"], "ly-cuong": ["ct"]
  }
};
