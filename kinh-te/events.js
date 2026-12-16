/* Ngày này trong kinh tế: [tháng, ngày, nội dung, id mục liên quan] */
window.EVT = [
[1, 1, 'Năm 1999: đồng euro ra đời (ban đầu ở dạng phi tiền mặt)', 'ty-gia'],
[1, 11, 'Năm 2007: Việt Nam trở thành thành viên thứ 150 của WTO', 'toan-cau-hoa'],
[1, 13, 'Năm 1981: Chỉ thị 100 về khoán sản phẩm trong nông nghiệp', 'bao-cap'],
[2, 3, 'Năm 1994: Mỹ bãi bỏ lệnh cấm vận thương mại với Việt Nam', 'doi-moi'],
[3, 9, 'Năm 1776: "Của cải của các dân tộc" của Adam Smith được xuất bản', 'vi-vi-mo'],
[3, 15, 'Ngày Quyền của người tiêu dùng thế giới', 'cau'],
[4, 5, 'Năm 1988: Nghị quyết 10 (Khoán 10) đổi mới quản lý kinh tế nông nghiệp', 'doi-moi'],
[5, 1, 'Ngày Quốc tế Lao động', 'that-nghiep'],
[5, 4, 'Năm 2025: Nghị quyết 68 về phát triển kinh tế tư nhân', 'co-cau-vn'],
[5, 6, 'Ngày truyền thống ngành Ngân hàng Việt Nam (1951)', 'ngan-hang-trung-uong'],
[6, 5, 'Ngày Môi trường thế giới', 'kinh-te-moi-truong'],
[7, 1, 'Năm 2025: Việt Nam bắt đầu vận hành 34 tỉnh, thành phố', 'thach-thuc-vn'],
[7, 11, 'Ngày Dân số thế giới', 'thach-thuc-vn'],
[7, 28, 'Năm 2000: phiên giao dịch chứng khoán đầu tiên ở Việt Nam (2 mã REE, SAM)', 'trai-phieu-co-phieu'],
[8, 15, 'Năm 1971: Tổng thống Nixon chấm dứt việc đổi đô la ra vàng', 'lich-su-tien'],
[9, 14, 'Năm 1960: OPEC được thành lập tại Baghdad', 'doc-quyen-nhom'],
[9, 15, 'Năm 2008: Lehman Brothers nộp đơn phá sản', 'khung-hoang-2008'],
[10, 13, 'Ngày Doanh nhân Việt Nam', 'co-cau-vn'],
[10, 16, 'Ngày Lương thực thế giới', 'doi-moi'],
[10, 17, 'Ngày Quốc tế Xóa nghèo', 'phat-trien'],
[10, 24, 'Năm 1929: "Thứ Năm Đen" – thị trường chứng khoán New York bắt đầu sụp đổ', 'chu-ky'],
[10, 29, 'Năm 1929: "Thứ Ba Đen" – mở màn Đại suy thoái', 'chu-ky'],
[10, 31, 'Ngày Tiết kiệm thế giới', 'ngan-sach'],
[11, 9, 'Năm 1989: Bức tường Berlin sụp đổ, khép lại kỷ nguyên kinh tế kế hoạch ở Đông Âu', 'he-thong-kinh-te'],
[12, 10, 'Lễ trao giải Nobel tại Stockholm, trong đó có giải Kinh tế', 'truong-phai'],
[12, 12, 'Năm 2015: Thỏa thuận Paris về khí hậu được thông qua', 'kinh-te-moi-truong'],
[12, 18, 'Năm 1986: Đại hội VI bế mạc, mở ra công cuộc Đổi Mới', 'doi-moi'],
[12, 23, 'Năm 1913: Mỹ ban hành đạo luật thành lập Cục Dự trữ Liên bang (Fed)', 'ngan-hang-trung-uong']
];
window.TODAY = function (d, ALL) {
  const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const les = ALL[((n % ALL.length) + ALL.length) % ALL.length];
  const ev = window.EVT.find(e => e[0] === d.getMonth() + 1 && e[1] === d.getDate()) || null;
  return { les, ev };
};
