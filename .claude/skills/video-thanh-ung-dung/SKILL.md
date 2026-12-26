---
name: video-thanh-ung-dung
description: Biến một video/tài liệu học thuộc lòng của TOM (hệ thống PAO, cung điện trí nhớ, danh sách cần nhớ…) thành ứng dụng học có thẻ ôn kiểu Anki, hồ sơ chi tiết, ảnh/video cắt từ video gốc, rồi đưa thành bản PWA cho iPhone + PC trong bộ "Bách khoa" (lộ trình, đồng bộ, nhắc học). Dùng khi TOM nói "làm phần mềm từ video…", "hệ thống hóa video…", "thêm ảnh/video vào thẻ", "làm bản PC và iPhone", hoặc sửa ứng dụng Hệ thống PAO.
---

# Từ video ghi nhớ → ứng dụng học (iPhone + PC)

Quy trình này đã làm trọn một lần với **Hệ thống PAO** (20/12/2026). Đi theo đúng thứ tự, bỏ qua bước nào TOM đã có.
Đọc kèm skill `lam-ung-dung-hoc` (cấu trúc PWA Bách khoa, lộ trình, đồng bộ, nhắc học, kiểm tra).

## 0. Quy tắc với TOM (bắt buộc)
- Tiếng Việt, dễ hiểu. TOM dùng **từ xa trên điện thoại**, rất ngại phải bấm duyệt trên PC → tự làm tối đa, gom các câu hỏi lại.
- **Gửi dàn ý để duyệt trước khi viết code** khi bắt đầu ứng dụng mới (TOM đã yêu cầu).
- **Gửi ảnh xem trước, chờ TOM nói "đưa lên"** rồi mới đẩy nhánh `main` / triển khai Worker. Muốn lưu việc dở thì đẩy nhánh riêng (vd `pao-xem-thu`), không đụng `main`.
- Nội dung kiến thức: không bịa. Nhân vật/chi tiết không xác minh được → ghi rõ "chưa xác minh", để ô ghi chú cho TOM. Dữ liệu gốc của TOM có chỗ nhầm → giữ nguyên, thêm dòng "Lưu ý".

## 1. Hỏi ngay từ đầu (một tin nhắn)
1. Dữ liệu gốc nằm đâu (video, ghi chú Obsidian, Anki)? — nếu TOM nói "ở phiên cũ / trên PC" → làm mục 2.
2. Hệ mã dùng gì (vd PAO **Dominic** 0=O 1=A 2=B 3=C 4=D 5=E 6=S 7=G 8=H 9=N, hay Major)?
3. Muốn bản artifact xem nhanh trước, hay làm thẳng bản PWA Bách khoa?

## 2. Lấy dữ liệu gốc trên PC TOM-SAWYER
- Các phiên làm video chạy **trên PC** (environment_kind `bridge`, tag `machine-id:60762155-…`), tệp nằm trên ổ cứng, **không** có trong Drive hay phiên đám mây.
- Thư mục hay dùng: `C:\Users\Admin\OneDrive\Desktop\03_Học tập - Rèn luyện\Cung điện trí nhớ\…` (PAO: `00 Hệ PAO\He_thong_PAO_00-99.md`, video `He_thong_PAO_00-99_giong_Nguyen_Hanh.mp4`), Anki media `C:\Users\Admin\AppData\Roaming\Anki2\User 1\collection.media\` (đoạn ngắn `pao_dominic_NN.mp4`), `G:\Downloads`.
- Phiên đám mây **không mở được thư mục PC** qua Remote Control (Desktop báo `not_available`). Cách chạy được:
  1. `list_sessions` tìm phiên Claude Code đang mở trên PC (thường tên "Claude code", origin `claude_code_cli`). Nếu chưa có: nhờ TOM mở Claude Code trên PC, hoặc `start_session` target local.
  2. `send_message` vào phiên đó. Lần đầu bị từ chối → gọi `confirm_repository_trust` với digest trong lỗi (TOM bấm 1 lần), rồi gửi lại.
  3. Phiên PC đang treo câu hỏi (AskUserQuestion) → `interrupt_session` rồi **gửi lại** tin nhắn (ngắt sẽ hủy tin đang chờ).
  4. Phiên PC **không nhắn ngược được** sang mây → dặn nó: in kết quả ra câu trả lời (đọc bằng `list_events` kinds assistant/result), hoặc đăng tệp vào artifact.
- Chỉ đọc, không sửa/xóa tệp gốc; xuất bản sao vào thư mục tạm.

## 3. Chuyển tệp lớn PC → đám mây
- Phiên PC `publish_files` (chế độ patch) vào một artifact của TOM với `as` = `img/…`, `vid/…` (mỗi lần < 50 MB, lấy `base_version` mới bằng `get_artifact`). Phiên mây theo dõi bằng `get_artifact`/`list_files`, không cần nhắn qua lại.
- Phiên mây lấy về bằng `read_file` với `paths` (≤ 32 tệp, ≤ 4 MB mỗi lần → video ~0,5 MB thì 7 tệp/lần). Tệp được lưu ở `<scratchpad>/claude-0/a/…/artifact-files/<slug>/…`. Ảnh đọc qua read_file sẽ hiện thẳng vào ngữ cảnh → tốn, nên lấy **video** rồi tự cắt ảnh bằng ffmpeg.
- Nén video (chạy trên PC): `ffmpeg -i in.mp4 -vf scale=-2:480 -c:v libx264 -crf 28 -preset slow -c:a aac -ac 1 -b:a 64k -movflags +faststart NN.mp4` (~0,45 MB/đoạn).

## 4. Bản artifact xem nhanh (tùy chọn, ~1 giờ)
Trang một tệp + `info.json` + `img/` + `vid/`, khai báo `{db:{}, user:{}, ui:{claims:"all"}}`, lưu theo người dùng ở `data/users/<uid>/nNN` + `meta`. Mẫu đầy đủ chính là `pao/index.html` trước khi chuyển PWA (phần `account sync` đã bị thay ở bản PWA). PAO artifact: slug `18ad91fa-a616-4203-a1c4-5d7b49a17cbc`.
Các mục đã được TOM thích: **Luyện thẻ** (Anki) · **Bảng 00–99** (sửa, nhập/xuất `số | người | hành động | đồ vật`) · **Hồ sơ** (cuộc đời, sự nghiệp, thành tựu, tác phẩm, câu chuyện hành động/đồ vật, ghi chú, đố nhanh) · **Ghép số** (6 chữ số = 1 cảnh, gắn vị trí cung điện) · **Tốc độ** (60 giây) · **Cách học**.

## 5. Nội dung hồ sơ (`info.json`, mảng 100 phần tử)
`{y, r, life, car, ach[], works[], act, obj, note?, unverified?}` — năm sinh/mất, vai trò, cuộc đời, sự nghiệp, thành tựu, tác phẩm/dấu mốc, câu chuyện đằng sau **hành động**, chuyện về **đồ vật**, lưu ý nhầm lẫn. Viết từ kiến thức chắc chắn; người còn sống ghi "Sinh 19xx"; người đã mất gần đây ghi năm mất. Đã gặp: 04 "Odin Danger" không xác minh được; 57 Edward Grey ≠ Henry Gray (Gray's Anatomy); 72 nhảy dù là Bush cha, né giày là Bush con; 80 người chèo thuyền là Odysseus; 99 Nicholas Nickleby là trợ giáo, người đánh học trò là Squeers.

## 6. Ảnh riêng Người / Hành động / Đồ vật
- `scripts/cat-anh-pao.py <thư-mục-video> <thư-mục-ra>` → `NN_p.jpg`, `NN_a.jpg`, `NN_o.jpg` (đã đo cho mẫu video PAO 854×480: thẻ PERSON trái, khung ACTION phải, ảnh OBJECT nhỏ đè lên thẻ người).
- Video mẫu khác: lấy 1 khung, kẻ lưới 50 px bằng PIL, đo lại 3 ô, sửa hằng số đầu tệp.
- Luôn ghép **bảng ảnh nhỏ 10×10** để soát (ảnh hành động có thể tối/mờ do cảnh gốc: PAO 38, 59, 79, 97, 98).
- TOM muốn: mỗi mục có ảnh riêng (không dùng nguyên khung video), **ảnh Người làm nền thẻ** (thẻ ôn: làm mờ trước khi lật để không lộ đáp án; Bảng 00–99: nền từng thẻ), video chỉ hiện khi bấm "▶ Xem video".

## 7. Thẻ ôn kiểu Anki (SM-2) — hàm `sched()` trong `pao/index.html`
Bước học 1 → 10 phút, học lại 10 phút, tốt nghiệp 1 ngày, Dễ 4 ngày, độ dễ 250% (Lại −20%, Khó −15% & ×1,2, Dễ +15% & ×1,3), cộng phần ôn trễ, dao động ±5%, "thuộc lâu" ≥ 21 ngày, giới hạn thẻ mới/ngày (5–30), học trước ≤ 20 phút, hoàn tác (Z), ôn tự do không đổi lịch, phím Space/1–4/V. Hai chiều: Số → Hình và Hình → Số (hiện ảnh của mục được hỏi).

## 7b. Cấp độ, huy hiệu, video tự phát (TOM yêu cầu 21/12/2026)
- Mỗi 10 số là một **cấp** có tên (PAO: Người mới, Tập sự, Học trò, Thợ nhớ, Nghệ nhân, Chuyên gia, Cao thủ, Đại sư, Huyền thoại, Bậc thầy Dominic). Huy hiệu 3 bậc: **Đồng** = đọc hết 10 hồ sơ, **Bạc** = cả 10 thẻ đã tốt nghiệp (review), **Vàng** = cả 10 thẻ nhớ lâu ≥ 21 ngày. Huy hiệu vẽ bằng SVG (`medal(d,t)`), bảng 10 huy hiệu ở cột phải Luyện thẻ, hộp chúc mừng khi đạt bậc mới (`checkBadges`, lưu `meta.bdg`; lần đầu nạp thì im lặng).
- `lo-trinh.js` nhận thêm `tag` (thay chữ CHẶNG), `sub` (dòng phụ) và `badge` (SVG do ứng dụng vẽ) cho mỗi chặng; ứng dụng cũ không khai báo thì vẫn như trước.
- Lật thẻ là **tự phát video** (có tiếng vì lật là thao tác bấm; bị chặn thì phát không tiếng), công tắc "Tự phát video" lưu trong `pao-ui`.

## 8. Đưa vào bộ Bách khoa (PWA iPhone + PC)
`scripts/artifact-sang-pwa.py` là bản chuyển đổi đã dùng cho PAO (đọc trang artifact, ghi `pao/index.html`) — làm app mới thì sao chép và đổi tên khóa/đường dẫn. Danh sách việc:
1. Thư mục `<app>/`: `index.html`, `info.json`, `img/`, `vid/`, `manifest.webmanifest`, `sw.js` (từ `sw-mau.js`; CACHE tăng mỗi lần; **không** lưu `.mp4`/yêu cầu Range; `cacheImages()` tải dần ảnh), `nhac.js`, `dong-bo.js`, `lo-trinh.js`, `may-trang/vàng.png`, `den.png`, `thap.png`.
2. Biểu tượng + hình tượng: dựng bằng HTML rồi chụp Playwright (`omitBackground` cho hình tượng), xuất `icon-512/192`, `apple-touch-icon` 180, `hinh-tuong.png` ~240 px.
3. Lưu tiến độ theo khóa gộp được: `<app>-the` (map {NN:{…, last}} → `mapLast`), `<app>-cfg` (`mapLast`), `<app>-doc` (đã đọc → `mapMax`); `DB_CFG.apply` gọi hàm nạp lại. Lộ trình: 10 chặng × 10, mây vàng = đã đọc hồ sơ (`#so-NN`, tự ghi nhận 2 phút hoặc nút ✓). `NHAC_NEXT` trả số chưa đọc kế tiếp. Nút 🔄 và 🔔 trên thanh tiêu đề.
4. **Không dùng tên lớp `.lt…`, `.db-sh`, `.nh-sh`** (trùng mô-đun chung → lớp phủ che cả trang). Trên điện thoại: menu một hàng trượt ngang.
5. Trang chính `index.html` thêm thẻ; `assets/cai-bach-khoa.ps1` thêm app + tạo lại `CAI-DAT-BACH-KHOA.bat`; bộ cài riêng `CAI-DAT-<APP>.bat` (mẫu `cai-pao.ps1`; tạo .bat bằng base64 UTF-16 chia dòng 900 ký tự như trong lịch sử repo; kiểm cú pháp bằng pwsh tải từ GitHub releases).
6. `assets/worker.js`: thêm app vào `APPS`.
7. Kiểm tra: `node scripts/kiem-tra.js <app>` (skill lam-ung-dung-hoc) phải ĐẠT; chụp iPhone 13 + PC 1280, ghép, gửi TOM.
8. Sau "đưa lên": merge vào `main`, push. **Triển khai Worker**: phiên thường không có khóa Cloudflare → `create_session` trong môi trường **bach-khoa** (`env_01L5Wvo6ueVJP77Pp2V8xp5X`, có Network secret `api.cloudflare.com`) với lời dặn theo mục 5/5b skill lam-ung-dung-hoc (giữ `secret_text`, khai báo lại SUBS/SYNC/VAPID_*, thử `/api/sync/get` với app mới và một app cũ). Nhờ luôn phiên đó `curl` trang github.io thật (môi trường thường không mở được github.io). Đọc kết quả bằng `list_events` kinds `result`.
9. Gửi TOM `CAI-DAT-<APP>.bat` (SendUserFile, attach) + hướng dẫn iPhone (Safari → Chia sẻ → Thêm vào MH chính → 🔔) và đồng bộ (🔄; PC dùng chung mã, iPhone nhập mỗi app một lần).

## 9. Hệ thống PAO hiện tại (để sửa nhanh)
- Trang: `https://tranthanhtung0112358-stack.github.io/bach-khoa/pao/` · thư mục `pao/` · app id `pao` · khóa `pao-the`, `pao-cfg`, `pao-doc`, giao diện `pao-ui` · CACHE `pao-v2`.
- Dữ liệu 00–99 nằm trong `RAW` đầu tệp `pao/index.html` (Người|Hành động|Đồ vật); hồ sơ `pao/info.json`; ảnh `pao/img/NN_{p,a,o}.jpg`; video `pao/vid/NN.mp4`.
- Bản artifact Claude (slug ở mục 4) là bản cũ, **không chung dữ liệu** với bản PWA.

## 10. Mục Câu chuyện trong PAO (`#cau-chuyen`)
- Mỗi cảnh của truyện treo vào một vị trí liên tiếp của cung điện. Khóa `pao-cc` (nội dung truyện) và `pao-cc-on` (lịch ôn, cảnh yếu, kết quả từng lần kể), đều `mapLast`; bản nháp `pao-cc-nhap` chỉ nằm trên máy. Xóa truyện = `{del:true,last}`.
- Truyện mẫu ở `pao/cau-chuyen.json`, lấy từ dữ liệu `lich-su/` (giữ nguồn, ghi rõ chỗ sử chép không thống nhất). `h` (hình ảnh) viết riêng cho từng vị trí của cung điện `pal`; đặt sang cung điện khác thì app để trống `h`. Năm dùng Người của 2 số cuối.
- Cung điện đang giữ truyện bị khóa ở "Đặt số vào cung điện" và "Ghép số" (`ccLock`).
- Trang Claude "Phân tích câu chuyện" (artifact `d008a664-ffca-4021-9364-f090b81bed30`, quyền `sample`) chia cảnh theo cung điện rồi xuất mã `PAO-CC1:{t,pal,start,sc:[{t,h,n,y}]}`; app nhận bằng `ccPaste`. Đổi cung điện trong `cung-dien.json` thì cập nhật cả dữ liệu trong trang đó.
- Lịch: lần kể đầu 1 ngày, sau đó theo `sched()`; kể trước hạn không đẩy lịch xa thêm; cảnh quên/lờ mờ ôn riêng từ hôm sau.
