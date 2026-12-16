/* =====================================================================
   SỬ VIỆT TRA CỨU — TỆP DÀNH CHO BẠN TỰ THÊM MỤC MỚI
   Mở tệp này bằng Notepad (chuột phải > Mở bằng > Notepad), sửa, lưu lại
   (chọn mã hóa UTF-8), rồi mở lại index.html là thấy mục mới.

   CÁCH LÀM: chép nguyên khối mẫu ở dưới (từ dấu { đến dấu },), dán vào
   giữa hai dòng "BẮT ĐẦU" và "KẾT THÚC", rồi sửa nội dung.

   GIẢI THÍCH CÁC Ô:
   id   : mã mục, viết không dấu, nối bằng gạch ngang, không trùng mục khác
          (ví dụ "chien-thang-ham-rong"). Link sẽ là index.html#muc-<id>
   t    : tên mục (có dấu)
   k    : loại mục, chọn một trong:
          "su-kien", "nhan-vat", "trieu-dai", "van-hoa", "khao-co",
          "dia-danh", "van-ban", "chuyen-de"
   p    : thời kỳ, chọn một trong:
          "tien-su", "dung-nuoc", "bac-thuoc", "tu-chu", "ly-tran", "le-so",
          "phan-tranh", "tay-son", "nguyen", "phap-thuoc", "khang-chien", "hien-dai"
          Mục LỊCH SỬ THẾ GIỚI dùng: "tg-co-dai", "tg-trung-dai", "tg-can-dai",
          "tg-hien-dai" (mục sẽ hiện trong tab Thế giới). Có thể thêm ô
          vn: [["id-muc-viet-nam", "giải thích liên hệ"]] để nối với mục Việt Nam.
   y    : năm bắt đầu (số; trước Công nguyên thì ghi số âm, ví dụ -179)
   y2   : năm kết thúc (không bắt buộc)
   yl   : năm hiển thị, viết tự do (ví dụ "3 – 4/4/1965")
   s    : một câu tóm tắt
   b    : các đoạn văn, mỗi đoạn trong một cặp dấu "..." cách nhau dấu phẩy
   db   : (không bắt buộc) diễn biến: mỗi mốc là ["thời gian", "nội dung"]
   yn   : (không bắt buộc) ý nghĩa lịch sử
   ev   : mức chứng cứ, một hoặc nhiều trong:
          "su-lieu", "khao-co", "truyen-thuyet", "tranh-luan"
   src  : nguồn, dùng các mã có sẵn: "TT" (Toàn thư), "CM" (Cương mục),
          "DNTL" (Đại Nam thực lục), "LSVN:13" (Lịch sử Việt Nam tập 13),
          "TDBK" (Từ điển bách khoa), "DCLS:2", "LSD", "VKD", "HCM", "QH"...
          (xem đủ danh sách ở tab "Nguồn tham khảo")
   note : (không bắt buộc) lưu ý sử học
   rel  : (không bắt buộc) id các mục liên quan

   LƯU Ý: chữ trong dấu "..." không được chứa dấu " ; nếu cần, dùng dấu '
   Nếu trang trắng sau khi sửa, thường là thiếu dấu phẩy hoặc dấu ngoặc.
   ===================================================================== */
window.SU = window.SU || { entries: [] };

SU.entries.push(
/* ---------- BẮT ĐẦU: dán các mục mới của bạn ở dưới dòng này ---------- */



/* ---------- KẾT THÚC ---------- */
);

/* ---------- MẪU ĐỂ CHÉP (không xóa, không sửa khối này) ----------
{ id: "ten-muc-khong-dau", t: "Tên mục", k: "su-kien", p: "khang-chien", y: 1965, yl: "3 – 4/4/1965",
  s: "Một câu tóm tắt.",
  b: ["Đoạn thứ nhất.",
     "Đoạn thứ hai."],
  db: [["3/4/1965", "Mốc thứ nhất."], ["4/4/1965", "Mốc thứ hai."]],
  yn: "Ý nghĩa lịch sử.",
  ev: ["su-lieu"], src: ["LSVN:13"], rel: ["chien-tranh-pha-hoai"] },
------------------------------------------------------------------ */
