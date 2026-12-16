/* Sử Việt — ảnh đợt 6: ảnh do người dùng cung cấp (nguồn và giấy phép chưa xác minh).
   Tệp ảnh: img/u-<id>.jpg. Tranh, tượng về nhân vật trước thế kỷ XIX là tác phẩm đời sau. */
window.SU = window.SU || { entries: [] };
{
const U = "tư liệu do người dùng cung cấp";
const L = [
  ["nguyen-tri-phuong", "Chân dung Nguyễn Tri Phương (tranh vẽ)", "center 20%"],
  ["hoang-dieu", "Chân dung Hoàng Diệu (tranh vẽ)", "center 25%"],
  ["hoang-van-thu", "Hoàng Văn Thụ", "center 25%"],
  ["pham-ngoc-thach", "Bác sĩ Phạm Ngọc Thạch", "center 20%"],
  ["dang-van-ngu", "Giáo sư Đặng Văn Ngữ", "center 20%"],
  ["kim-ngoc", "Kim Ngọc", "center 20%"],
  ["luong-dinh-cua", "Lương Định Của", "center 20%"],
  ["trinh-cong-son", "Nhạc sĩ Trịnh Công Sơn", "center 25%"],
  ["gia-long", "Chân dung vua Gia Long (tranh vẽ đời sau)", "center 30%"],
  ["thieu-tri", "Chân dung vua Thiệu Trị (tranh vẽ đời sau)", "center 25%"],
  ["nguyen-cong-tru", "Chân dung Nguyễn Công Trứ (tranh vẽ)", "center 25%"],
  ["nguyen-truong-to", "Nguyễn Trường Tộ", "center 25%"],
  ["ngo-thi-nham", "Tượng thờ Binh bộ Thượng thư Ngô Thì Nhậm", "center 25%"],
  ["bui-thi-xuan", "Tượng thờ Đô đốc Bùi Thị Xuân", "center 25%"],
  ["nguyen-binh-khiem", "Tượng Trạng Trình Nguyễn Bỉnh Khiêm (tác phẩm hiện đại)", "center 20%"],
  ["nguyen-hoang", "Tượng chúa Tiên Nguyễn Hoàng (tác phẩm hiện đại)", "center 25%"],
  ["dao-duy-tu", "Tượng thờ Đào Duy Từ", "center 20%"],
  ["trinh-kiem", "Tranh vẽ Trịnh Kiểm (tác phẩm đời sau)", "center 25%"],
  ["nguyen-phuc-khoat", "Tranh minh họa Võ vương Nguyễn Phúc Khoát (tác phẩm hiện đại)", "center 25%"],
  ["le-lai", "Bìa sách tranh truyện 'Lê Lai' (Lê Minh Hải, Anh Chi; NXB Kim Đồng)", "center 30%"],
  ["ngo-si-lien", "Tranh vẽ Ngô Sĩ Liên (tác phẩm hiện đại)", "center 20%"],
  ["nguyen-chich", "Tranh minh họa Nguyễn Chích (tác phẩm hiện đại)", "center 25%"],
  ["chu-van-an", "Tượng thờ Chu Văn An ở Văn Miếu – Quốc Tử Giám", "center 45%"],
  ["y-lan", "Tượng đài Hoàng Thái hậu Ỷ Lan", "center 35%"],
  ["to-hien-thanh", "Tượng Tô Hiến Thành (tác phẩm hiện đại)", "center 30%"],
  ["tran-thu-do", "Tượng Thái sư Trần Thủ Độ (tác phẩm hiện đại)", "center 25%"],
  ["le-van-huu", "Tem bưu chính 'Nhà sử học Lê Văn Hưu (1230 – 1322)' (Bưu chính Việt Nam, 2022)", "center"],
  ["tue-tinh", "Tranh vẽ danh y Tuệ Tĩnh (tác phẩm đời sau)", "center 30%"],
  ["tran-binh-trong", "Bìa sách tranh truyện 'Trần Bình Trọng' (Hiếu Minh, Lê Minh Hải; NXB Kim Đồng)", "center 30%"],
  ["huyen-tran", "Tượng thờ Công chúa Huyền Trân", "center 25%"],
  ["dinh-bo-linh", "Tem bưu chính 'Đinh Tiên Hoàng Đế (924 – 979)' (Bưu chính Việt Nam, 2024)", "center"],
  ["le-hoan", "Tượng đài vua Lê Đại Hành (tác phẩm hiện đại)", "center 20%"]
];
L.forEach(([id, cap, pos]) => {
  SU.images["u-" + id] = { cap, by: U, lic: "", page: "", portrait: true, pos };
  const cur = SU.entryImg[id];
  SU.entryImg[id] = cur ? [].concat(cur, "u-" + id) : "u-" + id;
});
}
