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
  ["phap-loa", "Tranh minh họa Thiền sư Pháp Loa (tác phẩm hiện đại)", "center 25%"]
];
L.forEach(([id, cap, pos]) => {
  SU.images["u-" + id] = { cap, by: U, lic: "", page: "", portrait: true, pos };
  const cur = SU.entryImg[id];
  SU.entryImg[id] = cur ? [].concat(cur, "u-" + id) : "u-" + id;
});
}
