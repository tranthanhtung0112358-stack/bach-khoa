/* Sử Việt — ảnh đợt 5: bổ sung ảnh còn thiếu (Wikimedia Commons, giấy phép tự do) */
window.SU = window.SU || { entries: [] };
{
const C = t => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(t.replace(/ /g, "_"));
const P = "Phạm vi công cộng", top = "center 18%";
const add = (k, cap, by, lic, file, o) => SU.images[k] = Object.assign({ cap, by, lic, page: C(file), portrait: true, pos: top }, o || {});
add("n-nguyen-luong-bang", "Nguyễn Lương Bằng tại Liên Xô, thời ông làm Đại sứ", "Khuyết danh", P, "Nguyen Luong Bang at Soviet.jpg", { portrait: false, pos: "center" });
add("n-ho-tung-mau", "Phan Bội Châu (phải), Hồ Tùng Mậu (giữa) và Ngô Thành (trái); ảnh lưu trong hồ sơ của Phủ Toàn quyền Đông Dương", "Khuyết danh", P, "Phan Bội Châu (phải) với Hồ Tùng Mậu (giữa) và Ngô Thành (trái).png", { pos: "center 35%" });
add("n-ho-dac-di", "Bộ trưởng Nguyễn Văn Huyên và Bác sĩ Hồ Đắc Di năm 1948", "Khuyết danh", P, "Minister Nguyễn Văn Huyên and Dr. Hồ Đắc Di, 1948.jpg", { portrait: false, pos: "center 30%" });
add("n-nong-duc-manh", "Tổng Bí thư Nông Đức Mạnh năm 2010", "Văn phòng Báo chí Tổng thống Nga", "CC BY 4.0", "Nong Duc Manh 2010.jpg");
add("n-nguyen-du", "Tượng đại thi hào Nguyễn Du (tác phẩm hiện đại)", "Long Phan ZZZ", "CC BY-SA 4.0", "Tượng Đại thi hào Nguyễn Du.jpg", { portrait: false, pos: "center 45%" });
add("n-ho-xuan-huong", "Hình vẽ Hồ Xuân Hương trên bìa sách 'Giai nhân di mặc' (Hà Nội, 1916)", "Nguyễn Hữu Tiến sưu tập", P, "Ho Xuan Huong.png", { pos: "center 40%" });
add("n-le-thanh-tong", "Tượng đồng vua Lê Thánh Tông (tác phẩm hiện đại)", "Duyphuong (Wikipedia tiếng Việt)", P, "Vua Lê Thánh Tông (tượng đồng).JPG", { pos: "center 30%" });
Object.assign(SU.entryImg, {
  "nguyen-luong-bang": "n-nguyen-luong-bang", "ho-tung-mau": "n-ho-tung-mau", "ho-dac-di": "n-ho-dac-di",
  "tong-bi-thu-doi-moi": ["n-do-muoi", "n-le-kha-phieu", "n-nong-duc-manh"],
  "nguyen-du": "n-nguyen-du", "ho-xuan-huong": "n-ho-xuan-huong", "le-thanh-tong": "n-le-thanh-tong", "luat-hong-duc": "n-le-thanh-tong"
});
}
