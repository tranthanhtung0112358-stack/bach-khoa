---
name: lam-ung-dung-hoc
description: Làm mới, sửa, hoặc thêm tính năng cho các ứng dụng học tập "Bách khoa" của TOM (Lịch sử, Địa lý, Thiên văn, Kinh tế học, Y khoa, Khai cuộc cờ vua, Hệ thống PAO) hoặc một ứng dụng học mới cùng kiểu. Ứng dụng là web app cài ra màn hình chính iPhone/PC (PWA) trên GitHub Pages repo tranthanhtung0112358-stack/bach-khoa, có tự ghi nhận đã đọc, lộ trình mây 3D kiểu Duolingo/chess.com, hình tượng và hình nền riêng từng môn, nhắc học mỗi ngày bằng thông báo đẩy qua Cloudflare Worker. Dùng khi TOM nhắc tới các ứng dụng này, muốn tạo ứng dụng học mới, đổi giao diện, lộ trình, thông báo, hoặc cài lên điện thoại/PC.
---

# Làm ứng dụng học "Bách khoa"

## 0. Quy tắc làm việc với TOM (bắt buộc)
- Nói **tiếng Việt**, giải thích dễ hiểu, từng bước có đánh số. TOM là bác sĩ (Huế), dùng **iPhone** và PC **Windows** (máy TOM-SAWYER; phiên đám mây không điều khiển được máy này → chỉ hướng dẫn).
- **Luôn gửi ảnh/video xem trước để duyệt, chờ TOM nói "đưa lên" rồi mới đẩy lên GitHub / cập nhật artifact.** Với thay đổi lớn có thể đẩy trang xem thử riêng `xem-thu.html` (không đụng bản chính) — nhưng nếu TOM dặn "duyệt trước khi đưa lên" thì chỉ gửi ảnh.
- Sửa lỗi của tính năng TOM đã duyệt thì được đẩy luôn, rồi báo rõ.
- Cập nhật artifact Claude ("Học Khai Cuộc Cờ Vua", slug `e69338a1-e6a1-4e0d-8576-67d91ad9b6d2`) **chỉ khi TOM đồng ý rõ ràng** (hỏi một câu riêng ở cuối tin nhắn). Dùng `publish_files` với `base_version` mới nhất từ `get_artifact`.
- Chống phóng to khi chạm đúp **chỉ áp dụng cho ứng dụng cờ vua**.
- Huấn luyện viên trong ứng dụng cờ vua dùng ảnh của chính TOM (`hlv.jpg`, nhãn "HLV TOM"). Không đặt tên gợi tới người thật khác (đã từ chối "LIEM LE", "HLV LEE").
- Không dán khóa bí mật vào chat; khóa đi qua `request_credential` hoặc phần Network secrets của môi trường.

- Làm ứng dụng mới từ **video / tài liệu ghi nhớ** (như Hệ thống PAO): theo skill `video-thanh-ung-dung` (lấy dữ liệu trên PC, cắt ảnh từ video, hồ sơ, thẻ Anki, đưa vào Bách khoa, triển khai Worker qua phiên phụ).

## 1. Cấu trúc
- Repo `tranthanhtung0112358-stack/bach-khoa`, nhánh `main`, đẩy thẳng (không PR). Site: `https://tranthanhtung0112358-stack.github.io/bach-khoa/<app>/`. Có `.nojekyll`, trang mở chung `index.html`.
- Mỗi ứng dụng một thư mục: `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `lo-trinh.js`, `nhac.js`, `may-trang.png`, `may-vang.png`, `den.png`, `thap.png`, `hinh-tuong.png` (+ dữ liệu, ảnh `img/`).
- Ứng dụng cờ vua được **dựng từ nguồn**: `assets/co-vua-src/shell.html` + `app.js`:
  `(cat shell.html; echo '<script>window.NHAC_APP="co-vua";</script>'; echo '<script src="nhac.js"></script>'; echo '<script>'; cat app.js; echo '</script>'; echo '<script src="dong-bo.js"></script>'; echo '</body></html>') > co-vua/index.html` (dong-bo.js phải nạp SAU app.js vì DB_CFG khai báo cuối app.js)
  Nhớ tăng nhãn phiên bản "bản dd/mm/yyyy · lần N" trong shell.html. Bản nguồn mới nhất luôn chép lại vào skill này.
- **Hệ thống PAO** (`pao/`): ghi nhớ số 00–99 theo mã Dominic (0=O 1=A 2=B 3=C 4=D 5=E 6=S 7=G 8=H 9=N). Danh sách gốc của TOM: PC `Desktop\03_Học tập - Rèn luyện\Cung điện trí nhớ\00 Hệ PAO\He_thong_PAO_00-99.md`; 100 đoạn video `pao_dominic_NN.mp4` trong media Anki (bộ `PAO_video_DOMINIC.apkg`). Ứng dụng: thẻ ôn kiểu Anki SM-2 (Lại/Khó/Được/Dễ, bước 1–10 phút, độ dễ 250%), bảng 00–99, hồ sơ nhân vật (`info.json`), ghép số, tốc độ. Ảnh riêng từng mục cắt từ khung video 854×480: `img/NN_p.jpg` (chân dung, khung 20%, ô 44,104–252,346), `img/NN_a.jpg` (cảnh hành động, ô 295,58–813,345, bỏ viền đen, chọn khung nét nhất trong 40–70%), `img/NN_o.jpg` (đồ vật, khung 88%, ô 185,215–293,318); TOM muốn ảnh Người làm nền thẻ (mờ trước khi lật); video nén `vid/NN.mp4` (480p, ~45 MB, SW không lưu video). Lộ trình: 10 chặng, mây = đã đọc hồ sơ (`#so-NN`). Mục **Phản xạ** (`#phan-xa`, lớp CSS `px*`/`ga*`/`th*`): thẻ 📋 Giáo án 48 bài (7 cấp; cấp 7 là thi thử nhiều phần `m:'thi'`, parts) + 8 chế độ: Số → Hình, Hình → Số (gõ hoặc chọn 1/4), Khớp hay không, Ghép bộ P·A·O, Thứ tự hình (Random Images, 5 điểm/hàng), Tìm chỗ đổi, Thi số nhanh (hàng 12/6/0), Số chớp; thống kê tốc độ từng số + 10 số chậm nhất. Lưu `pao-px` ({rec, t, ga}) và `pao-px-ui`, KHÔNG đồng bộ (chỉ từng máy). Mục **Tốc độ**: 4 kiểu (cảnh chữ/cảnh 3 ảnh → 6 số, 1 hình → 2 số, 6 số → chọn cảnh) × 30/60/120/300 giây, kỷ lục `meta.sb[kiểu-giây]` (đồng bộ qua pao-cfg), gõ sai hiện đáp án từng phần. Từ ngữ mức thuộc: Chưa học · Đang học · Mới thuộc (<21 ngày) · Thuộc lâu. Hành động đã rút gọn (22/12/2026, TOM duyệt; TB 3,6 chữ, động từ + nét riêng, khớp ảnh/video); đồ vật cũng rút gọn (TOM duyệt; mảng `O_CU`). Nguyên tắc TOM dặn: ảnh chỉ tương đối, đặt tên theo NHÂN VẬT, không theo ảnh. Mảng `A_CU` giữ bản cũ để tự đổi thẻ còn bản cũ, không đè bản TOM tự sửa. Chuỗi ngày học 🔥 ở `meta.days`/`meta.bestStreak`. Luyện thẻ có 4 bộ (nút `#dkbar`): PAO (lịch ở chính E[i]) và P, A, O riêng (lịch ở `E[i].sP/sA/sO`, thẻ mới/ngày `meta.nd_p/nd_a/nd_o`; hàm `C(i)` trả lịch của bộ đang chọn). Lưới Mức thuộc 00–99 có ảnh nhỏ từng số, rê chuột hiện ảnh lớn (bộ PAO 3 ảnh). Cung điện: ảnh nhỏ mọi thẻ (`cdTh`, cắt vùng chính theo `tc`), ảnh nhà `cover`, Bệnh viện dùng ảnh TOM gửi ở `pao/cd/bv/` (trường `ib`). Mục **Cung điện** (`#cung-dien`, mã `cd*`): 19 cung điện thật của TOM nạp từ `pao/cung-dien.json` (914 vị trí, 6 nhóm Nhà cửa → Đường phố → Bệnh viện → Danh lam thắng cảnh → Tỉnh thành → Quốc gia, trường `go` = thứ tự nhóm; `hints`/`secs`/`video` theo từng vị trí). Nguồn: PC `OneDrive\Desktop\03_Học tập - Rèn luyện\Cung điện trí nhớ\` (tệp `Lo_trinh_*.md`, video) và `Bộ Não Thứ Hai\30 Resources\Cung điện trí nhớ\` (bảng `| # | Mốc | …`). Tăng `v` trong json để cập nhật cung điện chưa bị TOM sửa (`own`). Lưu `pao-cd` (đồng bộ mapLast). Video nén 720p ở Cloudflare R2, bucket `bach-khoa-video`, địa chỉ công khai `https://pub-fe9fc1596df941aeb2302a7696287a0c.r2.dev/` (`v/<slug>-<n>.mp4`). Ảnh từng vị trí ở `img/<slug>/<số>.jpg` (640px; 16 cung điện cắt từ video ở giây giữa câu thuyết minh, 63 tỉnh và 133 xã lấy ảnh có sẵn trong dự án). Trong json: `clip[i]=[phần video, giây bắt đầu, độ dài]` (ứng dụng tua video R2 tới đó, tự dừng; không cắt tệp riêng), `say[i]` = lời thuyết minh, `img:1`. Mốc giờ lấy từ `index.html` của dự án HyperFrames trên PC (`05_Dự án lập trình\<Tên>Video`, thẻ `<audio id="vo-lNN|vo-dNN" data-start data-duration>`), 195 quốc gia tính lại theo `_build/build.py`; Lakeside theo cột "Khung" trong `diem.json`. Chưa có mốc: Bệnh viện Huế (không có dự án), 63 tỉnh và 133 xã (dựng theo chặng, cần tính lại theo build.py). Tải lên R2: thêm tạm route `/up/*` (khóa `UPLOAD_KEY`, ràng buộc R2 `VIDEO`) vào Worker rồi gỡ ngay khi xong. container không vào được r2.dev, đọc qua API `/r2/buckets/.../objects/<key>`. Lệnh dài trên PC bị từ chối: ghi tệp bằng Write `_host` rồi chạy tệp. Lấy tệp từ PC: gói gzip+base64 rồi chuyển qua `/api/sync/put` (code tạm) → `get` ở container → xóa khóa KV. Cũng có bản artifact Claude "Hệ thống PAO" (slug `18ad91fa-a616-4203-a1c4-5d7b49a17cbc`, lưu bằng db) — hai bản không chung dữ liệu.
- **Không đặt tên lớp CSS `.lt`, `.lt-*`, `.db-sh`, `.nh-sh` trong ứng dụng**: trùng với lo-trinh.js/dong-bo.js/nhac.js (đã gặp: `.lt` của PAO biến thành lớp phủ che cả trang).
- Thư mục `staging/` (bị loại trừ khỏi git) chỉ là chỗ làm tạm; mất khi container mới.

## 2. PWA dùng được khi không có mạng
- `assets/sw-mau.js`: trang chính network-first (chờ 4 giây, lưu `index.html`), tệp phụ cache-first + cập nhật nền; có `push` + `notificationclick`.
- **Mỗi lần phát hành: tăng `CACHE` trong sw.js** và thêm mọi tệp mới vào `CORE`.
- **Không được** để bước `activate` chờ tải nhiều ảnh (đã gây lỗi: SW kẹt "activating" → iPhone không hiện thông báo). Tải ảnh chạy nền / qua message `cache-images`.
- Trang đăng ký: `navigator.serviceWorker.register('sw.js').then(r=>r.update())`.
- Manifest: `id`, `start_url ./index.html`, `scope ./`, `display standalone`, `lang vi`, icon 192/512; `<link rel="apple-touch-icon">`.

## 2b. Màn hình PC lớn (từ 22/12/2026, TOM yêu cầu cân đối ở độ phân giải cao)
- Mọi ứng dụng có `<style id="pc-zoom">` trong `<head>`: `body{zoom}` 1.15 (≥1600px) · 1.3 (≥2000px) · 1.5 (≥2400px). Ứng dụng mới cũng phải có.
- Mã dựa vào toạ độ chuột phải chịu được zoom: cờ vua dùng `elementsFromPoint` để tìm ô và chia `clientX/ZM()` cho quân đang kéo (đã sửa trong `co-vua-src/app.js`). Thử bằng Playwright 2560×1440: bấm chọn 8/8 ô, kéo quân trúng ô đích.
- PAO có thêm: Tốc độ 2 cột, Phản xạ có cột bên (≥1100px).

## 3. Tự ghi nhận đã đọc
- Đếm thời gian mục đang mở và màn hình đang hiện (bỏ qua lúc khóa máy): **2 phút** (`READ_MS = 2*60*1000`) là đánh dấu đã đọc.
- Luôn có **nút "✓ Đánh dấu đã đọc"** (bấm lại để bỏ) ở đầu và cuối bài; hiển thị % chương / toàn bộ.
- Khóa localStorage: pao `pao-doc` (hồ sơ đã đọc, map), thẻ `pao-the` (map {NN:{…, last}}), cài đặt `pao-cfg`; lich-su `bk-read`, dia-ly `dl-read`, thien-van `tv-read`, kinh-te `kt-read`, y-khoa `yk-learn` (mảng), cờ vua `okc_read_v1`.

## 4. Lộ trình mây 3D (`assets/lo-trinh.js`)
- Mở bằng `#lo-trinh`; thêm link "Lộ trình" vào thanh điều hướng. Cấu hình trước khi nạp script:
```html
<script>window.LT_CFG={title:"Lộ trình X",home:"#trang-chu",token:"hinh-tuong.png",
 theme:{bg:'#1f7fb8',ink:'#5fb3e3',bar:'#0e5a8a',bar2:'#0b4d77',foot:'#0b4d77',pat:'waves'},
 units(){/* [{name, items:[{id,t,done,href}]}] */}};</script>
<script>window.NHAC_APP="x";</script><script src="nhac.js"></script><script src="lo-trinh.js"></script>
```
- `pat`: `diamond | dongson | waves | stars | grid | plus | money | body`, hoặc `img:'nen.jpg'` (ảnh lặp dọc).
- Chủ đề đã duyệt: Lịch sử đỏ sơn mài `dongson`; Địa lý biển `waves`; Thiên văn trời sao `stars`; Kinh tế `money` (tờ đô la + núi châu báu); Y khoa `img: nen-y-khoa.jpg` (bộ xương + cơ quan chi tiết + điện tâm đồ, tạo bằng Canva AI).
- Hình tượng (`hinh-tuong.png`, ô bo góc do TOM gửi): đầu rồng / thuyền buồm / kính thiên văn / đồng xu vàng / bác sĩ. Cờ vua: quân mã 3D `ma-3d-moi.png`.
- Mây: trắng = chưa đọc, vàng = đã đọc; dải tên chặng nằm ngang giữa hai chặng (GAP=2), tránh bị che.

## 5. Nhắc học mỗi ngày (thông báo đẩy)
- Máy chủ: Cloudflare Worker **`bach-khoa-nhac`** (tài khoản của TOM, account `dac031d5655916a2353e87128b7afece`, subdomain `ach-hoa-ich-u--pp.workers.dev`), KV `NHAC_SUBS` (`211a75caf7604d8f85ca8808851a87bd`), cron `0 * * * *`, giờ VN = UTC+7. Mã: `assets/worker.js`.
  - API: `GET /api/key`, `POST /api/subscribe {app, sub, hour, next:{t,url}}`, `/api/unsubscribe {endpoint}`, `/api/test {app, sub, next}`. CORS chỉ cho github.io.
  - Bí mật `VAPID_PRIVATE` (secret_text) **chỉ** nằm trên Cloudflare; khóa công khai đã nhúng trong `nhac.js`. Nếu tạo lại khóa VAPID thì mọi đăng ký cũ hỏng → người dùng phải bật lại.
  - Triển khai: `PUT /accounts/{A}/workers/scripts/bach-khoa-nhac` multipart (`metadata` + phần tên `worker.js` có `filename=worker.js`). Khi cập nhật mã mà không đổi bí mật: dùng `keep_bindings: ["secret_text"]` trong metadata.
  - Khóa API: Network secret cho `api.cloudflare.com` (header Authorization, Bearer) trên môi trường "bach-khoa"; curl **không** tự thêm header. Kiểm tra: `curl https://api.cloudflare.com/client/v4/user/tokens/verify`. Nếu báo "Invalid format for Authorization header" → khóa dán sai (thừa chữ/lệnh curl), hướng dẫn TOM "Roll" khóa rồi bấm nút Copy.
  - Xem ai đã đăng ký: liệt kê khóa KV (metadata `{h, app}`).
- Ứng dụng: `assets/nhac.js` (`window.NHAC_APP` bắt buộc; `window.NHAC_NEXT()` tùy chọn). Chuông 🔔 ở thanh tiêu đề lộ trình; `Nhac.open()` mở bảng: chọn giờ, bật (tự gửi thử), gửi thử, tắt. Mỗi lần mở ứng dụng cập nhật "bài tiếp theo".
- iPhone: chỉ chạy trong bản đã "Thêm vào MH chính" (iOS 16.4+), mỗi ứng dụng bật riêng. PC: Chrome/Edge, cho trình duyệt chạy nền, bật thông báo Windows.
- Muốn thử từ container: thêm host `bach-khoa-nhac.ach-hoa-ich-u--pp.workers.dev` vào môi trường (update_environment); Node `fetch` không qua proxy → dùng `curl`.

## 5b. Đồng bộ tiến độ điện thoại ↔ PC (`assets/dong-bo.js`)
- Cùng Worker `bach-khoa-nhac`: `POST /api/sync/get {app, code}` → `{data, ts}`; `POST /api/sync/put {app, code, data}`. KV `BK_SYNC` (`c1c736c9062b4a7f8677b54183ab7e93`, binding `SYNC`), khóa `sync:<app>:<băm mã>`. Mã đồng bộ 8 ký tự [A-Z0-9], lưu ở localStorage `dongbo` (chung mọi ứng dụng: trên PC nhập 1 lần; trên iPhone mỗi ứng dụng ngoài MH chính nhập 1 lần).
- Khai báo TRƯỚC khi nạp: `window.DB_CFG={app, keys:{'khóa-localStorage':'mapMax'|'mapLast'|'setArr'|'puzzle'}, apply?()}`; PAO: `keys:{'pao-the':'mapLast','pao-cfg':'mapLast','pao-doc':'mapMax'}`, `apply()` gọi `PAO_RELOAD`. Thứ tự script ở 5 ứng dụng: `nhac.js` → DB_CFG → `dong-bo.js` → `lo-trinh.js` (để nút 🔄 hiện trong lộ trình).
- **Tự nối không cần nhập mã** (từ 21/12/2026): Worker ghi `near:<băm mạng>` = mã (IPv4 hoặc khối IPv6 /64, 60 ngày) mỗi lần get/put; `POST /api/sync/near` trả mã của mạng đang dùng. Máy chưa có mã → hỏi near, có thì dùng (`linked`), không có thì tự tạo mã `auto:true`; máy mã `auto` mỗi lần sync vẫn hỏi near và chuyển sang mã của máy khác (dữ liệu được gộp). Mã nhập tay không bao giờ tự đổi. Nút "Tắt" lưu `{off:true}`. Hạn chế: máy ở mạng khác (4G) không tự nối được → dùng mã dự phòng. Không thử trọn vòng từ container được (IP ra ngoài đổi mỗi kết nối) → thử bằng Playwright `context.route` giả lập.
- Tự đồng bộ: khi mở (1,5 giây), khi rời ứng dụng, 5 phút/lần. Gộp: hợp các bài đã đọc, lấy tiến độ mới hơn. Không có `apply()` thì tải lại trang nếu có thay đổi trong 15 giây đầu. Bỏ đánh dấu có thể bị khôi phục (không lưu xóa).
- Cập nhật mã Worker mà giữ bí mật VAPID: metadata `keep_bindings:["secret_text"]` + khai báo lại các binding còn lại (SUBS, SYNC, VAPID_PUBLIC, VAPID_SUBJECT).
- Thử từ container: Playwright `chromium.launch({proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost'},args:['--ignore-certificate-errors']})`. Xóa khóa thử trong KV sau khi thử.

## 5c. Địa chỉ cũ trên Cloudflare (đã chuyển hướng)
- 3 Worker cũ `bach-khoa-lich-su`, `bach-khoa-dia-ly`, `bach-khoa-thien-van` (…ach-hoa-ich-u--pp.workers.dev) từng chứa bản cũ của ứng dụng. Từ 19/12/2026 chúng chỉ còn: chuyển hướng 302 sang GitHub Pages + `sw.js` "tự hủy" (gỡ service worker cũ, đưa cửa sổ sang địa chỉ mới). Đã tắt cron. Bản mã cũ lưu ở `assets/worker-cu/*.raw` (dạng multipart) nếu cần khôi phục; binding KV/bí mật cũ vẫn giữ (keep_bindings).
- Nếu TOM thấy ứng dụng "thiếu tính năng" trên một máy: kiểm tra địa chỉ cài đặt (⋯ → Thông tin ứng dụng); nếu là workers.dev → gỡ và cài lại từ github.io.

## 6. Hình ảnh
- Bộ quân cờ Alpha (lichess, dùng cá nhân) dạng `<symbol>`; bàn gỗ không sọc.
- 3D: three.js (npm `three@0.160`) dựng trong Chromium headless: `scripts/3d/` (`scene.html`: mây/đền/tháp; `tokens.html`: hình tượng). Chạy `npm i three@0.160 playwright` trong thư mục đó rồi `SCENE=tokens.html node shoot2.js k=drum` (launch args `--use-gl=swiftshader --enable-unsafe-swiftshader --allow-file-access-from-files`). Quân mã Staunton: STL từ repo MIT `clarkerubber/Staunton-Pieces`.
- Ảnh do TOM gửi: tách nền bằng numpy/scipy (ngưỡng màu + mặt nạ bo góc + giữ thành phần lớn nhất), lưu PNG trong suốt.
- Canva `generate-image`: ảnh đầy đủ 2048px nằm trong transcript (`mcpAppOutput.result.files[].url`, chất lượng lớn nhất); URL thumbnail đổi kích thước sẽ bị 403.

## 7. Kiểm tra trước khi đưa lên
1. `cd <thư mục chứa bach-khoa> && python3 -m http.server 8765 &` (server hay chết giữa các lượt → khởi động lại cùng lệnh test).
2. `node scripts/kiem-tra.js` → mọi dòng phải "ĐẠT" (SW activated, có lộ trình, chuông mở bảng, mở được khi tắt mạng, không lỗi JS). Ảnh `kt_<app>.png` để gửi duyệt.
2b. Trong thư mục `bach-khoa`, sau khi tăng CACHE: `node .claude/skills/lam-ung-dung-hoc/scripts/kiem-tra-cap-nhat.js <app>` → phải "ĐẠT": ứng dụng đã cài ở bản cũ tự nhận bản mới sau một lần mở lại.
3. Chụp ảnh iPhone (`devices['iPhone 13']`), ghép ngang bằng PIL, gửi bằng SendUserFile. Video: Playwright `recordVideo` → ffmpeg crop `390:664` (khung nhìn) → mp4.
4. Sau khi đẩy: đợi ~60–120 giây, `curl` trang thật thêm `?r=$RANDOM` để chắc đã cập nhật (sw.js có CACHE mới).

## 8. Hướng dẫn cài cho TOM
- iPhone: Safari → Chia sẻ → Thêm vào MH chính; mở từ biểu tượng; khi có bản mới: mở khi có mạng, vuốt tắt hẳn, mở lại.
- PC: gửi `assets/CAI-DAT-BACH-KHOA.bat` (1 tệp, bấm đúp; tạo 7 lối tắt `msedge --app=URL`; riêng PAO: `assets/CAI-DAT-PAO.bat` (nguồn `assets/cai-pao.ps1`) trên Desktop + Start Menu, nguồn ở `assets/cai-bach-khoa.ps1`). TOM đã cài được bằng cách này. Cách tay: Chrome/Edge: biểu tượng cài ở thanh địa chỉ (hoặc menu → Cài đặt trang dưới dạng ứng dụng) → ghim thanh tác vụ. Dữ liệu đã đọc PC và điện thoại không đồng bộ.

## Tự cập nhật trên PC
Biểu tượng phải mở địa chỉ `https://…github.io/bach-khoa/<app>/`, không mở tệp `file:///` (bản chép trong máy không bao giờ cập nhật). Trong sw.js, `addAll` dùng `new Request(f, { cache: "reload" })` và tệp phụ dùng `cache: "no-cache"`; thiếu hai chỗ này thì bản mới vẫn chạy tệp cũ.

## Cập nhật trên iPhone
Ứng dụng cài ra màn hình chính chỉ chạy tiếp bản trong bộ nhớ, và GitHub Pages để trang chính `max-age=600`. Vì vậy: sw.js lấy trang bằng `fetch(req.url,{cache:"no-cache"})`; mỗi index.html có đoạn "tự nhận bản mới" (khi quay lại ứng dụng: `registration.update()`, có SW mới thì `controllerchange` → tải lại). PAO hiện "Phiên bản vNN" trong ⚙️ Tùy chọn.
