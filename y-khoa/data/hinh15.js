/* Hình đợt 15 – Ngoại khoa thường gặp */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';

/* ---- Bụng cấp ---- */
M('tacruot','Tắc ruột – cơ học hay liệt, có thắt nghẹt không?',[
['Nguyên nhân','Dính (sau mổ), thoát vị, u, xoắn',Y],['Ruột trên chỗ tắc giãn','Ứ dịch – hơi',O],['Mất dịch vào lòng ruột','Nôn → mất nước, rối loạn điện giải',B],['Áp lực thành ruột ↑','Giảm tưới máu',P],
['Thắt nghẹt','Hoại tử, thủng',R],['Viêm phúc mạc, sốc','',K]],
[['Tứ chứng',['Đau quặn, nôn, bí trung đại tiện, chướng','Tắc cao: nôn sớm, chướng ít','Tắc thấp (đại tràng): chướng nhiều, nôn muộn'],G],['Dấu thắt nghẹt → mổ ngay',['Đau liên tục, sốt, mạch nhanh','Phản ứng phúc mạc, lactat ↑','CT: thành ruột không ngấm thuốc,','dịch mạc treo, dấu xoáy (xoắn)'],R],['Tắc do dính không biến chứng',['Nhịn ăn, sonde dạ dày, bù dịch','Gastrografin: tiên lượng + điều trị','Không đỡ sau 48–72 giờ → mổ'],B]],
'Tắc ruột làm ruột trên chỗ tắc giãn, ứ dịch hơi, mất nước điện giải; tăng áp lực thành ruột dẫn đến thắt nghẹt, hoại tử và thủng. Dấu hiệu thắt nghẹt là chỉ định mổ cấp cứu.');

M('thungloet','Thủng ổ loét dạ dày – tá tràng',[
['Ổ loét','H. pylori, NSAID, hút thuốc',Y],['Thủng thành','Mặt trước tá tràng hay gặp',R],['Dịch vị vào ổ bụng','Viêm phúc mạc hóa học',O],['Đau dữ dội đột ngột','"Như dao đâm", bụng cứng như gỗ',D],
['Viêm phúc mạc nhiễm khuẩn','Sau 6–12 giờ',P],['Sốc nhiễm khuẩn','',K]],
[['Chẩn đoán',['X-quang đứng: liềm hơi dưới hoành','(~75%)','CT bụng nhạy hơn: khí tự do, dịch','Mất vùng đục trước gan'],G],['Điều trị',['Hồi sức, sonde dạ dày, PPI TM, KS','Mổ khâu lỗ thủng ± đắp mạc nối','(Graham) – nội soi hoặc mở','Diệt H. pylori sau mổ'],R],['Điều trị bảo tồn (Taylor)',['Chọn lọc: trẻ, đến sớm, ổn định,','thủng đã bít trên CT','Theo dõi sát, mổ nếu xấu đi'],B]],
'Ổ loét thủng làm dịch vị tràn vào ổ bụng gây viêm phúc mạc hóa học rồi nhiễm khuẩn. Liềm hơi dưới hoành trên X-quang; điều trị chủ yếu là khâu lỗ thủng và đắp mạc nối.');

M('vdm','Sỏi ống mật chủ – viêm đường mật cấp',[
['Sỏi ống mật chủ','Từ túi mật / tại chỗ (VN: giun, sỏi sắc tố)',Y],['Tắc mật','Áp lực đường mật ↑',O],['Vi khuẩn ngược dòng','E. coli, Klebsiella',R],['Trào ngược vào máu','Áp lực >20 cmH₂O',D],
['Viêm đường mật','Charcot: sốt – đau – vàng da',P],['Sốc nhiễm khuẩn','Reynolds: + sốc + lú lẫn',K]],
[['Tokyo 2018',['Độ I nhẹ: đáp ứng điều trị nội','Độ II: BC >12 hoặc <4, sốt ≥39, ≥75 tuổi,','bilirubin ≥85','Độ III: suy cơ quan'],G],['Điều trị',['Kháng sinh: ceftriaxon + metronidazol','(nặng: piperacillin-tazobactam)','Dẫn lưu mật: ERCP – độ III cấp cứu','(≤24 giờ), độ II sớm'],R],['Sau đó',['Lấy sỏi qua ERCP','Cắt túi mật nội soi cùng đợt nằm viện','Thất bại ERCP: PTBD'],B]],
'Sỏi ống mật chủ gây tắc mật, tăng áp lực đường mật và nhiễm khuẩn ngược dòng, vi khuẩn trào vào máu. Dẫn lưu mật (ERCP) là điều trị then chốt, cấp cứu khi viêm đường mật nặng.');

M('vtc','Viêm tụy cấp',[
['Nguyên nhân','Sỏi mật, rượu, tăng TG, sau ERCP',Y],['Hoạt hóa trypsin trong tụy','Tự tiêu hóa',R],['Viêm tại chỗ','Phù kẽ / hoại tử',O],['Phản ứng viêm toàn thân','SIRS',P],
['Suy cơ quan','Phổi, thận, tim mạch',D],['Biến chứng tại chỗ','Ổ dịch, hoại tử nhiễm khuẩn',K]],
[['Chẩn đoán (≥2/3)',['Đau thượng vị lan sau lưng','Lipase / amylase >3 lần giới hạn trên','Hình ảnh điển hình (CT sau 72 giờ','nếu cần đánh giá)'],G],['Mức độ (Atlanta)',['Nhẹ: không suy cơ quan','Trung bình: suy cơ quan <48 giờ','hoặc biến chứng tại chỗ','Nặng: suy cơ quan >48 giờ'],R],['Điều trị',['Ringer lactat vừa phải (không quá mức)','Giảm đau, cho ăn sớm qua đường miệng','Không KS dự phòng','Sỏi + viêm đường mật: ERCP ≤24 giờ'],B]],
'Trypsin hoạt hóa sớm trong tụy gây tự tiêu hóa, viêm tại chỗ và phản ứng viêm toàn thân, có thể dẫn đến suy cơ quan và hoại tử. Mức độ theo Atlanta; truyền dịch vừa phải, cho ăn sớm, không kháng sinh dự phòng.');

M('viemtuimat','Sỏi túi mật và viêm túi mật cấp',[
['Sỏi kẹt cổ túi mật','',Y],['Túi mật căng','Viêm hóa học',O],['Bội nhiễm','',R],['Viêm túi mật cấp','Murphy (+), sốt',D],
['Biến chứng','Hoại thư, thủng, áp xe',K]],
[['Tokyo 2018',['Lâm sàng: Murphy, đau HSP, khối','Toàn thân: sốt, CRP, BC tăng','Siêu âm: thành dày >4 mm, dịch quanh túi,','Murphy siêu âm'],G],['Điều trị',['Cắt túi mật nội soi sớm (<72 giờ, có thể','đến 7 ngày) cho độ I–II','Kháng sinh','Độ III / nguy cơ cao: dẫn lưu túi mật qua da'],R],['Viêm túi mật không sỏi',['Bệnh nặng ICU, bỏng, nuôi TM','Nguy cơ hoại thư cao','→ dẫn lưu túi mật qua da'],B]],
'Sỏi kẹt cổ túi mật làm túi mật căng, viêm và bội nhiễm. Cắt túi mật nội soi sớm cho viêm túi mật độ I–II; độ III hoặc nguy cơ phẫu thuật cao thì dẫn lưu túi mật qua da.');

M('thoatvinghet','Thoát vị bẹn – đùi nghẹt',[
['Khối thoát vị','Qua lỗ thoát vị hẹp',Y],['Nghẹt','Không đẩy lên được, đau',O],['Ứ trệ TM, phù','Vòng thắt chặt hơn',R],['Thiếu máu ĐM','Hoại tử ruột (sau 4–6 giờ)',D],
['Thủng, viêm phúc mạc','',K]],
[['Nhận diện',['Khối đau, căng, không đẩy lên được','Da đỏ, tắc ruột kèm theo','Thoát vị đùi: phụ nữ lớn tuổi, nguy cơ','nghẹt cao nhất'],G],['Xử trí',['Mổ CẤP CỨU','Không cố đẩy khi đã có dấu thắt nghẹt','(nguy cơ đẩy ruột hoại tử vào ổ bụng)','Đánh giá sức sống ruột; cắt nếu hoại tử'],R],['Mổ chương trình',['Thoát vị bẹn có triệu chứng','Lichtenstein (lưới) hoặc nội soi TEP/TAPP','Thoát vị đùi: mổ sớm dù không triệu chứng'],B]],
'Khối thoát vị kẹt qua lỗ hẹp gây ứ trệ tĩnh mạch, phù, rồi thiếu máu động mạch và hoại tử ruột. Thoát vị nghẹt là chỉ định mổ cấp cứu; thoát vị đùi có nguy cơ nghẹt cao nhất.');

M('tri','Bệnh trĩ',[
['Đệm mạch máu hậu môn','Bình thường',G],['Rặn, táo bón, có thai','Áp lực ↑',Y],['Dây chằng nâng đỡ giãn','Đệm sa xuống',O],['Trĩ nội','Chảy máu đỏ tươi, không đau',R],
['Trĩ ngoại huyết khối','Đau cấp, khối tím',D]],
[['Phân độ trĩ nội',['I: chảy máu, không sa','II: sa, tự lên','III: sa, phải đẩy lên','IV: sa thường xuyên'],G],['Điều trị',['Mọi độ: chất xơ, nước, tránh rặn','Flavonoid (diosmin) đợt cấp','Độ I–III: thắt vòng cao su','Độ III–IV: phẫu thuật (Milligan–Morgan,','Longo, khâu triệt mạch THD)'],B],['Lưu ý',['Chảy máu ở người >45–50 tuổi:','nội soi đại tràng loại trừ ung thư','Huyết khối trĩ ngoại <72 giờ: rạch lấy','huyết khối'],R]],
'Trĩ là đệm mạch máu hậu môn bị sa xuống do giãn dây chằng nâng đỡ khi áp lực tăng. Trĩ nội phân 4 độ; chảy máu ở người trên 45–50 tuổi cần nội soi loại trừ ung thư.');

M('apxehaumon','Áp xe và rò cạnh hậu môn',[
['Nhiễm trùng tuyến hậu môn','Ở đường lược',Y],['Lan theo khoang','Quanh hậu môn, ngồi – trực tràng',O],['Áp xe','Sưng đau, sốt',R],['Vỡ / rạch','',P],
['Đường rò','~30–50% sau áp xe',D]],
[['Áp xe',['Rạch dẫn lưu sớm (không chờ "chín")','Kháng sinh khi: ĐTĐ, suy giảm miễn dịch,','viêm mô tế bào lan rộng','Hoại thư Fournier: cắt lọc cấp cứu'],R],['Rò – phân loại Parks',['Gian cơ thắt (hay gặp nhất)','Xuyên cơ thắt','Trên cơ thắt, ngoài cơ thắt','Quy tắc Goodsall định hướng lỗ trong'],G],['Phẫu thuật rò',['Rò thấp: mở ngỏ đường rò','Rò cao: seton, LIFT, vạt niêm mạc','Bảo tồn cơ thắt – tránh mất tự chủ','Rò phức tạp: nghĩ Crohn, lao'],B]],
'Nhiễm trùng tuyến hậu môn ở đường lược lan theo các khoang tạo áp xe; sau áp xe có thể hình thành đường rò. Áp xe cần rạch dẫn lưu sớm; phẫu thuật rò phải bảo tồn cơ thắt.');

/* ---- Ung thư tiêu hóa ---- */
M('ungthudtt','Ung thư đại trực tràng',[
['Polyp tuyến','APC → KRAS → p53',Y],['Loạn sản','Mất ổn định vi vệ tinh (MSI)',O],['Ung thư biểu mô tuyến','',R],['Xâm lấn thành','T1–T4',D],
['Hạch – di căn','Gan, phổi',K]],
[['Biểu hiện',['Đại tràng phải: thiếu máu thiếu sắt','Đại tràng trái: thay đổi thói quen,','tắc ruột','Trực tràng: phân máu, mót rặn'],G],['Chẩn đoán – giai đoạn',['Nội soi đại tràng + sinh thiết','CT ngực – bụng – chậu; CEA','Trực tràng: MRI chậu','MSI/MMR, RAS, BRAF'],B],['Điều trị',['Đại tràng: phẫu thuật + hạch; giai đoạn III','hóa trị bổ trợ (FOLFOX/CAPOX)','Trực tràng tiến triển: hóa xạ trị tân bổ trợ','TNT, cắt toàn bộ mạc treo trực tràng'],R]],
'Phần lớn ung thư đại trực tràng phát triển từ polyp tuyến qua chuỗi đột biến; biểu hiện khác nhau theo vị trí. Tầm soát bằng nội soi từ 45–50 tuổi giúp phát hiện và cắt polyp sớm.');

M('ungthudd','Ung thư dạ dày',[
['H. pylori','Viêm teo dạ dày',Y],['Dị sản ruột','',O],['Loạn sản','',R],['Ung thư biểu mô tuyến','Ruột / lan tỏa (tế bào nhẫn)',D],
['Di căn','Hạch Virchow, buồng trứng, phúc mạc',K]],
[['Chẩn đoán',['Nội soi + sinh thiết (≥6 mảnh)','CT ngực – bụng; siêu âm nội soi','Nội soi ổ bụng (T3–T4: di căn phúc mạc)','HER2, MSI, PD-L1'],G],['Điều trị',['Sớm: cắt dưới niêm mạc qua nội soi (ESD)','Tiến triển: cắt dạ dày + nạo hạch D2','+ hóa trị chu phẫu FLOT','Di căn: hóa trị ± kháng HER2 / miễn dịch'],B],['Phòng',['Diệt H. pylori','Nội soi tầm soát ở người nguy cơ cao','(tiền sử gia đình, viêm teo, dị sản)'],R]],
'Ung thư dạ dày phát triển theo chuỗi Correa: viêm dạ dày do H. pylori, viêm teo, dị sản ruột, loạn sản rồi ung thư. Ung thư sớm có thể cắt qua nội soi; tiến triển cần cắt dạ dày nạo hạch D2 và hóa trị chu phẫu.');

M('apxegans','Áp xe gan – xử trí ngoại khoa',[
['Áp xe gan vi khuẩn','Đường mật, Klebsiella (ĐTĐ)',R],['Áp xe gan amip','Entamoeba histolytica',O],['Sốt, đau HSP','Gan to, rung gan (+)',Y],['Biến chứng','Vỡ vào phúc mạc, màng phổi, MNT',D]],
[['Phân biệt',['Vi khuẩn: nhiều ổ, người già, bệnh mật,','cấy máu (+)','Amip: thường 1 ổ thùy phải, nam trẻ,','huyết thanh amip (+), mủ "sô-cô-la"'],G],['Điều trị',['Vi khuẩn: KS 4–6 tuần + chọc hút /','dẫn lưu qua da khi >5 cm','Amip: metronidazol → thuốc diệt lòng','ruột; chọc hút khi dọa vỡ'],B],['Phẫu thuật',['Vỡ áp xe, viêm phúc mạc','Dẫn lưu qua da thất bại','Ổ nhiều vách, nguyên nhân đường mật cần xử lý'],R]],
'Áp xe gan vi khuẩn (thường từ đường mật, Klebsiella ở người ĐTĐ) và áp xe gan amip. Kháng sinh kèm chọc hút hoặc dẫn lưu qua da là chính; phẫu thuật khi vỡ hoặc dẫn lưu thất bại.');

/* ---- Chấn thương ---- */
M('atls','Đa chấn thương – tiếp cận theo ATLS',[
['Đánh giá ban đầu','Xác định và xử trí đe dọa tính mạng',R],['A – đường thở','+ bảo vệ cột sống cổ',D],['B – hô hấp','Tràn khí áp lực, mảng sườn',O],['C – tuần hoàn','Cầm máu, truyền máu',R],
['D – thần kinh','GCS, đồng tử',P],['E – bộc lộ','Chống hạ thân nhiệt',B],['Đánh giá thứ phát','Khám từ đầu đến chân',G]],
[['Năm khoang mất máu',['"Trên sàn và thêm 4": ngoài cơ thể,','ngực, bụng, khung chậu – sau phúc mạc,','xương dài','eFAST tìm dịch ổ bụng, MNT, màng phổi'],R],['Hồi sức kiểm soát tổn thương',['Truyền máu tỷ lệ 1:1:1','Tranexamic acid 1 g trong 3 giờ đầu','HA chấp nhận thấp (tâm thu 80–90)','nếu không có chấn thương sọ não'],D],['Tam giác tử vong',['Hạ thân nhiệt','Toan chuyển hóa','Rối loạn đông máu','→ phẫu thuật kiểm soát tổn thương'],K]],
'Tiếp cận đa chấn thương theo ATLS: đánh giá ban đầu ABCDE để xử trí ngay các đe dọa tính mạng, sau đó đánh giá thứ phát. Hồi sức kiểm soát tổn thương: truyền máu tỷ lệ 1:1:1, tranexamic acid sớm, tránh tam giác tử vong.');

M('ctbung','Chấn thương bụng kín – vỡ lách, vỡ gan',[
['Cơ chế','Tai nạn giao thông, ngã',Y],['Tạng đặc','Lách, gan → chảy máu',R],['Tạng rỗng','Ruột → viêm phúc mạc (muộn)',O],['Huyết động','Quyết định hướng xử trí',D]],
[['Huyết động KHÔNG ổn định',['FAST (+) → mổ cấp cứu','FAST (–) → tìm nguồn khác (khung chậu,','ngực)','REBOA / nút mạch theo khả năng'],R],['Huyết động ổn định',['CT có cản quang','Vỡ lách / gan độ thấp – vừa: điều trị bảo tồn','Thoát thuốc cản quang: nút mạch','Theo dõi Hb, khám bụng nhắc lại'],B],['Lưu ý',['Sau cắt lách: vaccine phế cầu,','não mô cầu, Hib','Tổn thương tạng rỗng dễ bỏ sót trên CT','"Dấu dây an toàn" → nghi ruột, cột sống'],G]],
'Chấn thương bụng kín gây chảy máu tạng đặc (lách, gan) hoặc thủng tạng rỗng. Huyết động quyết định hướng xử trí: không ổn định với FAST dương tính thì mổ; ổn định thì CT và điều trị bảo tồn hoặc nút mạch.');

M('thaubung','Vết thương thấu bụng',[
['Vết thương đâm / hỏa khí','',Y],['Thủng phúc mạc','',O],['Tổn thương tạng','Ruột, gan, mạch máu',R],['Chảy máu / viêm phúc mạc','',D]],
[['Mổ ngay',['Huyết động không ổn định','Viêm phúc mạc','Lòi mạc nối / ruột','Hỏa khí xuyên phúc mạc'],R],['Vết đâm, huyết động ổn',['Thăm dò vết thương / CT','Khám bụng nhắc lại tuần tự','Nội soi ổ bụng chẩn đoán','Không rút vật đâm tại hiện trường'],B],['Chung',['Kháng sinh, tiêm phòng uốn ván','Ruột lòi: phủ gạc ẩm, không đẩy vào'],G]],
'Vết thương thấu bụng có thể gây chảy máu hoặc viêm phúc mạc. Huyết động không ổn định, viêm phúc mạc, lòi tạng hoặc vết thương hỏa khí là chỉ định mổ ngay.');

M('chanthuongnguc','Chấn thương ngực – tràn máu, tràn khí màng phổi',[
['Chấn thương ngực','Gãy sườn',Y],['Tràn khí màng phổi','Có thể áp lực',B],['Tràn máu màng phổi','Mạch liên sườn, phổi',R],['Mảng sườn di động','Hô hấp đảo ngược',O],
['Đụng dập phổi','Giảm oxy tiến triển',P],['Chèn ép tim','Tam chứng Beck',D]],
[['Đe dọa tính mạng (ABC)',['Tràn khí áp lực: giải áp kim','Tràn khí mở: băng 3 cạnh','Tràn máu ồ ạt; chèn ép tim; mảng sườn','Tắc đường thở'],R],['Mở ngực cấp cứu',['Dẫn lưu ra >1500 ml ngay','Hoặc >200 ml/giờ trong 2–4 giờ','Huyết động không ổn dù hồi sức'],D],['Dẫn lưu màng phổi',['KLS 4–5 đường nách giữa – trước','(tam giác an toàn)','Tràn máu: ống 28–32 Fr','Giảm đau tốt (gãy sườn): phong bế'],B]],
'Chấn thương ngực gây tràn khí, tràn máu màng phổi, mảng sườn di động, đụng dập phổi và chèn ép tim. Dẫn lưu ra trên 1500 ml ngay hoặc trên 200 ml/giờ kéo dài là chỉ định mở ngực.');

M('ctsn','Chấn thương sọ não',[
['Tổn thương nguyên phát','Lúc va chạm',R],['Máu tụ ngoài màng cứng','Khoảng tỉnh, hình thấu kính',D],['Máu tụ dưới màng cứng','Hình liềm, người già',O],['Tăng áp lực nội sọ','Phù não',P],
['Tổn thương thứ phát','Thiếu O₂, tụt HA → phòng được',B],['Thoát vị não','Cushing: HA ↑, mạch chậm',K]],
[['Phân loại GCS',['Nhẹ 13–15 · Vừa 9–12 · Nặng ≤8','GCS ≤8: đặt nội khí quản','Canadian CT Head Rule cho nhẹ'],G],['Phòng tổn thương thứ phát',['SpO₂ >94%, PaCO₂ 35–40','HA tâm thu ≥100–110','Đầu cao 30°, cổ thẳng','Natri, glucose, nhiệt độ bình thường'],B],['Tăng ALNS / dọa thoát vị',['Mannitol 0,5–1 g/kg hoặc NaCl ưu','trương','Tăng thông khí ngắn (cầu nối)','Mổ lấy máu tụ: ngoài màng cứng >30 ml,','lệch đường giữa >5 mm'],R]],
'Chấn thương sọ não gồm tổn thương nguyên phát (máu tụ ngoài và dưới màng cứng, dập não) và tổn thương thứ phát do thiếu oxy, tụt huyết áp – phòng được. Kiểm soát áp lực nội sọ và mổ lấy máu tụ khi có chỉ định.');

M('chanthuongtuy','Chấn thương cột sống – tủy sống',[
['Chấn thương','Ngã cao, tai nạn',Y],['Tổn thương cột sống','Mất vững',O],['Tổn thương tủy nguyên phát','',R],['Thứ phát','Phù, thiếu máu, tụt HA',P],
['Sốc tủy','Mất phản xạ dưới tổn thương',D],['Sốc thần kinh','Tụt HA + mạch chậm (≥T6)',K]],
[['Đánh giá',['Bất động cột sống (giảm di chuyển)','NEXUS / Canadian C-spine rule','ASIA A–E (mất toàn bộ / không toàn bộ)','CT cột sống; MRI tủy'],G],['Hồi sức',['MAP 85–90 mmHg trong 7 ngày','Sốc thần kinh: dịch + noradrenalin','± atropin','Tổn thương C3–C5: suy hô hấp (thần kinh hoành)'],R],['Điều trị',['Giải ép – cố định sớm (<24 giờ)','KHÔNG khuyến cáo methylprednisolon','thường quy','Dự phòng huyết khối, loét tì đè'],B]],
'Chấn thương tủy gồm tổn thương nguyên phát và thứ phát (phù, thiếu máu, tụt huyết áp). Duy trì MAP 85–90 mmHg, xử trí sốc thần kinh, giải ép sớm; không dùng methylprednisolon thường quy.');

M('bong','Bỏng và bỏng điện',[
['Tổn thương nhiệt','Vùng hoại tử – ứ trệ – xung huyết',R],['Tăng tính thấm toàn thân','Bỏng >20% diện tích',O],['Thoát dịch','Sốc bỏng (24 giờ đầu)',B],['Tăng chuyển hóa','Nhiễm trùng',P],
['Bỏng điện','Tổn thương sâu > bề mặt',D]],
[['Đánh giá',['Diện tích: quy tắc số 9, lòng bàn tay 1%','(không tính độ I)','Độ sâu: nông / sâu một phần / toàn bộ','Bỏng hô hấp: lông mũi cháy, khàn → NKQ sớm'],G],['Bù dịch – Parkland',['4 ml × kg × %TBSA Ringer lactat','1/2 trong 8 giờ đầu (từ lúc bỏng)','1/2 trong 16 giờ sau','Mục tiêu nước tiểu 0,5 ml/kg/giờ'],R],['Bỏng điện',['ECG, theo dõi loạn nhịp','CK, myoglobin niệu → tiêu cơ vân','Mục tiêu nước tiểu 1–2 ml/kg/giờ','Hội chứng khoang → rạch cân'],D]],
'Bỏng gây tổn thương tại chỗ và tăng tính thấm toàn thân, thoát dịch dẫn đến sốc bỏng. Bù dịch theo công thức Parkland; bỏng điện có tổn thương sâu hơn bề mặt, nguy cơ loạn nhịp và tiêu cơ vân.');

/* ---- Chấn thương chỉnh hình ---- */
M('coxuongdui','Gãy cổ xương đùi',[
['Người già, loãng xương','Ngã nhẹ',Y],['Gãy trong bao khớp','Đứt nguồn máu chỏm',R],['Hoại tử chỏm, không liền','Garden III–IV',D],['Gãy ngoài bao (liên mấu)','Liền tốt',B]],
[['Lâm sàng',['Chân ngắn, xoay ngoài','Không đứng được','X-quang khung chậu thẳng + nghiêng','Nghi ngờ mà X-quang âm: MRI'],G],['Điều trị',['Garden I–II: kết hợp xương vít','Garden III–IV người già: thay khớp','(bán phần / toàn phần)','Liên mấu chuyển: đinh nội tủy / DHS'],B],['Chăm sóc chu phẫu',['Mổ trong 24–48 giờ','Giảm đau (phong bế thần kinh đùi)','Dự phòng huyết khối, mê sảng','Điều trị loãng xương sau mổ'],R]],
'Gãy cổ xương đùi ở người già loãng xương; gãy trong bao khớp dễ đứt nguồn máu nuôi chỏm, gây hoại tử và không liền. Garden III–IV ở người già thường thay khớp; mổ sớm trong 24–48 giờ.');

M('gayho','Gãy xương hở – phân loại Gustilo',[
['Gãy xương + vết thương','Thông với ổ gãy',Y],['Nhiễm bẩn','',O],['Tổn thương phần mềm','',R],['Nguy cơ nhiễm trùng','Viêm xương',D]],
[['Gustilo–Anderson',['I: vết thương <1 cm, sạch','II: 1–10 cm, tổn thương mô mềm vừa','IIIA: phần mềm đủ che xương','IIIB: cần vạt che · IIIC: tổn thương mạch'],G],['Xử trí ban đầu',['Kháng sinh TRONG 1 GIỜ: cefazolin','(III: + gentamicin)','Uốn ván','Phủ gạc ẩm, nẹp, chụp ảnh vết thương'],R],['Phẫu thuật',['Cắt lọc trong 12–24 giờ','Cố định ngoài / nội tủy','Che phủ phần mềm trong 72 giờ – 7 ngày'],B]],
'Gãy xương hở thông ổ gãy với môi trường ngoài, nguy cơ nhiễm trùng cao. Phân loại Gustilo; kháng sinh trong 1 giờ, cắt lọc sớm, cố định và che phủ phần mềm.');

M('gaythandui','Gãy thân xương đùi',[
['Năng lượng cao','Người trẻ, tai nạn',Y],['Mất máu','1–1,5 L',R],['Biến chứng','Thuyên tắc mỡ (24–72 giờ)',D],['Tổn thương phối hợp','Cổ xương đùi, gối',O]],
[['Ban đầu',['ATLS, hồi sức','Kéo nẹp (Thomas): giảm đau,','giảm mất máu','Khám mạch, thần kinh'],G],['Điều trị',['Đinh nội tủy có chốt – chuẩn','Cố định trong 24 giờ giảm biến chứng phổi','Đa chấn thương nặng: cố định ngoài','(kiểm soát tổn thương)'],B],['Thuyên tắc mỡ',['Suy hô hấp + lú lẫn + ban xuất huyết','(nách, kết mạc)','Hỗ trợ hô hấp'],R]],
'Gãy thân xương đùi do chấn thương năng lượng cao, mất máu 1–1,5 L, nguy cơ thuyên tắc mỡ. Đinh nội tủy có chốt là điều trị chuẩn; cố định sớm giảm biến chứng phổi.');

M('gaydaduoiquay','Gãy đầu dưới xương quay',[
['Ngã chống tay','',Y],['Colles','Lệch ra sau – "dĩa ăn"',O],['Smith','Lệch ra trước',P],['Barton','Gãy thấu khớp',R]],
[['Đánh giá',['X-quang thẳng – nghiêng','Chiều cao, độ nghiêng xương quay','Khám thần kinh giữa'],G],['Điều trị',['Di lệch ít: nắn + bột 6 tuần','Không vững / thấu khớp: nẹp vít mặt','gan tay','Người già nhu cầu thấp: bảo tồn được'],B],['Biến chứng',['Hội chứng ống cổ tay cấp','Đứt gân duỗi dài ngón cái','Hội chứng đau vùng phức hợp','→ Tầm soát loãng xương'],R]],
'Gãy đầu dưới xương quay do ngã chống tay; gãy Colles lệch ra sau, Smith lệch ra trước, Barton thấu khớp. Đây là gãy xương "báo hiệu" loãng xương.');

M('gaycangchan','Gãy hai xương cẳng chân',[
['Chấn thương trực tiếp','Hay gãy hở (mặt trước chày ít mô mềm)',Y],['Gãy kín / hở','',O],['Chảy máu trong khoang','',R],['Hội chứng khoang','Khoang trước',D]],
[['Theo dõi hội chứng khoang',['Đau tăng khi duỗi thụ động – sớm nhất','Đo áp lực khoang: ΔP <30 mmHg','→ rạch cân 4 khoang','Mất mạch là dấu hiệu muộn'],R],['Điều trị',['Đinh nội tủy xương chày – chuẩn','Gãy hở: theo Gustilo','Bột cẳng – bàn chân cho gãy vững'],B],['Biến chứng muộn',['Chậm liền, khớp giả','Viêm xương','Can lệch'],G]],
'Gãy hai xương cẳng chân dễ là gãy hở do mặt trước xương chày ít mô mềm che phủ, và có nguy cơ hội chứng khoang cao. Đinh nội tủy xương chày là điều trị chuẩn.');

M('tratkhopvai','Trật khớp vai',[
['Ngã, dạng – xoay ngoài','',Y],['Trật ra trước (~95%)','Dấu "nhát rìu", ổ khớp rỗng',O],['Tổn thương thần kinh nách','Mất cảm giác "huy hiệu"',R],['Bankart / Hill–Sachs','→ tái phát',P]],
[['Trước nắn',['X-quang (thẳng, nghiêng Y) loại trừ gãy','Khám thần kinh nách, mạch','Trật ra sau: động kinh, điện giật'],G],['Nắn',['Kocher, Hippocrates, Cunningham,','FARES, Milch','Giảm đau / an thần thủ thuật','X-quang + khám thần kinh sau nắn'],B],['Sau nắn',['Treo tay 1–3 tuần','Tập phục hồi','Người trẻ tái phát cao → phẫu thuật','Bankart nội soi'],R]],
'Trật khớp vai ra trước chiếm khoảng 95%, có thể tổn thương thần kinh nách và tổn thương Bankart, Hill–Sachs gây tái phát. Chụp X-quang và khám thần kinh trước và sau khi nắn.');

M('thoatvidiadem','Thoát vị đĩa đệm cột sống thắt lưng',[
['Thoái hóa đĩa đệm','',Y],['Rách vòng xơ','Nhân nhầy thoát ra',O],['Chèn ép rễ','L4–L5 → rễ L5; L5–S1 → rễ S1',R],['Đau rễ','Lasègue (+)',P],
['Hội chứng đuôi ngựa','Cấp cứu',D]],
[['Định khu rễ',['L4: giảm phản xạ gối, cảm giác mặt trong','cẳng chân','L5: yếu duỗi ngón cái, mu bàn chân','S1: giảm phản xạ gót, yếu gấp bàn chân'],G],['Điều trị',['Bảo tồn 6–12 tuần (phần lớn hồi phục)','NSAID, vận động, vật lý trị liệu','Tiêm corticoid ngoài màng cứng','MRI khi kéo dài / có chỉ định mổ'],B],['Mổ',['Đuôi ngựa: mổ cấp cứu','Liệt tiến triển','Đau kháng trị >6–12 tuần'],R]],
'Thoái hóa và rách vòng xơ làm nhân nhầy thoát ra chèn ép rễ thần kinh (L5, S1 hay gặp). Phần lớn hồi phục với điều trị bảo tồn; hội chứng đuôi ngựa và liệt tiến triển cần mổ.');

/* ---- Tiết niệu ---- */
M('soiniequan','Sỏi thận – niệu quản và cơn đau quặn thận',[
['Sỏi di chuyển','3 chỗ hẹp sinh lý niệu quản',Y],['Tắc niệu quản','Tăng áp lực bể thận',O],['Cơn đau quặn','Hông lưng lan bẹn, vật vã',R],['Ứ nước thận','',P],
['Nhiễm trùng trên tắc','Thận ứ mủ – cấp cứu',D]],
[['Chẩn đoán',['CT không cản quang liều thấp','Siêu âm: ứ nước (thai, trẻ em)','Tổng phân tích nước tiểu: tiểu máu'],G],['Chỉ định can thiệp',['Sốt + tắc → dẫn lưu (JJ / mở thận ra da)','Suy thận, thận độc nhất','Đau kháng trị','Sỏi >10 mm hoặc không ra sau 4–6 tuần'],R],['Phương pháp',['Niệu quản: nội soi tán sỏi','Thận <2 cm: tán ngoài cơ thể / nội soi','ống mềm','Thận >2 cm: lấy sỏi qua da (PCNL)'],B]],
'Sỏi di chuyển gây tắc niệu quản ở các chỗ hẹp sinh lý, tạo cơn đau quặn thận và ứ nước thận. Sốt kèm tắc nghẽn (thận ứ mủ) là cấp cứu dẫn lưu; chọn phương pháp lấy sỏi theo kích thước và vị trí.');

M('bph','Tăng sinh lành tính tuyến tiền liệt và bí tiểu cấp',[
['Tuổi, DHT','',Y],['Tăng sinh vùng chuyển tiếp','',O],['Tắc nghẽn','Yếu tố tĩnh + động (alpha)',R],['Triệu chứng đường tiểu dưới','Tiểu khó, đêm, gấp',P],
['Biến chứng','Bí tiểu cấp, sỏi, suy thận',D]],
[['Đánh giá',['IPSS, thăm trực tràng','PSA (sau tư vấn), creatinin','Siêu âm thể tích, nước tiểu tồn lưu','Niệu dòng đồ'],G],['Điều trị',['Chẹn alpha (tamsulosin): tác dụng nhanh','Ức chế 5α-reductase: tuyến >40 ml','(tác dụng sau 6 tháng)','Phẫu thuật: TURP, HoLEP'],B],['Bí tiểu cấp',['Đặt sonde tiểu, theo dõi đa niệu sau','giải tắc','Chẹn alpha → thử rút sonde sau 2–3 ngày','Thất bại / tái phát → phẫu thuật'],R]],
'Tăng sinh vùng chuyển tiếp tuyến tiền liệt gây tắc nghẽn (tĩnh và động), triệu chứng đường tiểu dưới, bí tiểu cấp. Chẹn alpha tác dụng nhanh; ức chế 5α-reductase cho tuyến lớn.');

/* ---- Mạch máu ---- */
M('tmchi','Thiếu máu chi cấp tính',[
['Huyết khối thuyên tắc','Rung nhĩ',R],['Huyết khối tại chỗ','Trên nền xơ vữa',O],['Tắc ĐM đột ngột','6P',D],['Hoại tử cơ – thần kinh','6 giờ',K]],
[['6P',['Pain – đau, Pallor – nhợt','Pulselessness – mất mạch','Paresthesia – dị cảm (sớm)','Paralysis – liệt, Poikilothermia – lạnh'],G],['Rutherford',['I: chi sống được','IIa: đe dọa – cứu được nếu xử trí kịp','IIb: đe dọa ngay (liệt nhẹ) → tái thông ngay','III: không hồi phục → cắt cụt'],R],['Xử trí',['Heparin TM ngay (bolus 5000 UI)','Lấy huyết khối Fogarty / tiêu sợi huyết','qua catheter','Sau tái thông: theo dõi hội chứng khoang'],B]],
'Tắc động mạch chi đột ngột (thuyên tắc từ tim hoặc huyết khối tại chỗ) gây thiếu máu cấp với dấu hiệu 6P. Phân độ Rutherford quyết định tái thông; heparin ngay khi chẩn đoán.');

M('paddm','Bệnh động mạch chi dưới mạn tính',[
['Xơ vữa','Hút thuốc, ĐTĐ',Y],['Hẹp tắc ĐM','',O],['Đau cách hồi','',R],['Thiếu máu chi trầm trọng','Đau khi nghỉ, loét, hoại tử',D]],
[['Chẩn đoán',['ABI ≤0,9','>1,4: mạch không ép được (ĐTĐ, CKD)','→ chỉ số ngón chân','Siêu âm Doppler, CTA'],G],['Điều trị',['Bỏ thuốc lá, tập đi bộ có giám sát','Aspirin / clopidogrel; statin','Rivaroxaban 2,5 mg × 2 + aspirin','Cilostazol cải thiện quãng đi'],B],['Tái thông',['Thiếu máu chi trầm trọng','Đau cách hồi ảnh hưởng nặng','Can thiệp nội mạch / bắc cầu'],R]],
'Xơ vữa gây hẹp tắc động mạch chi dưới, biểu hiện từ đau cách hồi đến thiếu máu chi trầm trọng. Chẩn đoán bằng ABI ≤0,9; điều trị gồm bỏ thuốc lá, tập luyện, kháng tiểu cầu, statin và tái thông khi cần.');

M('gianTM','Giãn tĩnh mạch chi dưới',[
['Suy van TM','Hiển lớn, hiển bé',O],['Trào ngược','Tăng áp lực TM',R],['Giãn TM','Nặng chân, phù chiều',P],['Biến đổi da','Sạm, chàm, xơ mỡ',D],
['Loét TM','Mắt cá trong',K]],
[['CEAP',['C1 mạng nhện · C2 giãn TM','C3 phù · C4 biến đổi da','C5 loét đã lành · C6 loét đang tiến triển'],G],['Điều trị',['Vớ áp lực, nâng chân','Thuốc trợ TM (diosmin)','Can thiệp nội TM: laser / sóng cao tần','Tiêm xơ bọt'],B],['Loét TM',['Băng ép là then chốt','Kiểm tra ABI trước băng ép','Can thiệp trào ngược giúp lành nhanh'],R]],
'Suy van tĩnh mạch gây trào ngược và tăng áp lực tĩnh mạch, dẫn đến giãn tĩnh mạch, phù, biến đổi da và loét. Phân loại CEAP; băng ép và can thiệp nội tĩnh mạch là điều trị chính.');

M('trmuMP','Tràn mủ màng phổi – xử trí ngoại khoa',[
['Viêm phổi','',Y],['Giai đoạn xuất tiết','Dịch trong',O],['Giai đoạn mủ – fibrin','Vách hóa',R],['Giai đoạn tổ chức hóa','Vỏ dày, phổi kẹt',D]],
[['Chẩn đoán',['Dịch: mủ, pH <7,2, glucose thấp,','Gram/cấy (+)','Siêu âm: vách hóa','CT: dấu tách lá màng phổi'],G],['Điều trị',['Dẫn lưu màng phổi + kháng sinh','(4–6 tuần)','Vách hóa: tPA + DNase trong màng phổi','(MIST-2)'],B],['Phẫu thuật',['VATS gỡ dính khi dẫn lưu thất bại','Giai đoạn tổ chức hóa: bóc vỏ phổi','Nghĩ lao, nấm ở Việt Nam'],R]],
'Tràn mủ màng phổi tiến triển từ giai đoạn xuất tiết, mủ – fibrin (vách hóa) đến tổ chức hóa với vỏ dày làm phổi kẹt. Dẫn lưu và kháng sinh là cơ bản; phẫu thuật nội soi khi dẫn lưu thất bại.');

/* ---- Ngoại nhi ---- */
M('longruot','Lồng ruột cấp ở trẻ em',[
['Trẻ 3 tháng – 3 tuổi','Sau nhiễm virus (mảng Peyer)',Y],['Đoạn ruột chui vào đoạn sau','Hồi – đại tràng',O],['Ứ trệ TM, phù','Phân nhầy máu',R],['Thiếu máu – hoại tử','Sau 24–48 giờ',D]],
[['Lâm sàng',['Khóc thét từng cơn, ưỡn người, bỏ bú','Nôn, phân nhầy máu "mứt dâu" (muộn)','Khối hình quả chuối, hố chậu phải rỗng'],G],['Chẩn đoán – tháo lồng',['Siêu âm: hình bia bắn / bánh sandwich','Tháo lồng bằng hơi / nước dưới hướng','dẫn (thành công ~80–90%)'],B],['Mổ',['Viêm phúc mạc, thủng, sốc','Tháo lồng thất bại','Trẻ lớn: tìm điểm dẫn đầu (Meckel, polyp,','lymphoma)'],R]],
'Lồng ruột thường gặp ở trẻ 3 tháng – 3 tuổi, đoạn hồi tràng chui vào đại tràng gây ứ trệ, phân nhầy máu và hoại tử nếu muộn. Siêu âm chẩn đoán; tháo lồng bằng hơi hoặc nước thành công phần lớn.');

M('tvbenntre','Thoát vị bẹn trẻ em',[
['Ống phúc tinh mạc còn mở','Gián tiếp',Y],['Khối phồng bẹn','Khi khóc, rặn',O],['Nguy cơ nghẹt','Cao nhất ở trẻ <1 tuổi',R],['Buồng trứng thoát vị (bé gái)','Nguy cơ xoắn',D]],
[['Chẩn đoán',['Lâm sàng; siêu âm khi nghi ngờ','Phân biệt tràn dịch màng tinh hoàn','(soi đèn sáng, không đẩy lên được)'],G],['Điều trị',['Mổ sớm sau chẩn đoán (không chờ','tự khỏi)','Thắt cao ống phúc tinh mạc','(không cần lưới)'],B],['Nghẹt',['Nắn nhẹ nếu không có dấu thắt nghẹt','→ mổ trong 24–48 giờ','Có dấu thắt nghẹt → mổ cấp cứu'],R]],
'Thoát vị bẹn trẻ em là thoát vị gián tiếp do ống phúc tinh mạc còn mở, nguy cơ nghẹt cao ở trẻ dưới 1 tuổi. Mổ thắt cao ống phúc tinh mạc sớm sau chẩn đoán.');

M('tinhhoanan','Tinh hoàn ẩn',[
['Di chuyển tinh hoàn','Từ ổ bụng xuống bìu',Y],['Dừng trên đường đi','Bụng, ống bẹn',O],['Nhiệt độ cao hơn','Tổn thương sinh tinh',R],['Nguy cơ','Vô sinh, ung thư, xoắn',D]],
[['Đánh giá',['Khám lúc trẻ ấm, thư giãn','Phân biệt tinh hoàn co rút (kéo xuống','được và ở lại)','Không sờ thấy: nội soi ổ bụng chẩn đoán','(siêu âm ít giá trị)'],G],['Điều trị',['Chờ tự xuống đến 6 tháng tuổi','Hạ tinh hoàn – cố định 6–18 tháng','Không khuyến cáo nội tiết thường quy'],B],['Lưu ý',['Hai bên không sờ thấy + lỗ tiểu lệch','→ loại trừ rối loạn phát triển giới tính','Theo dõi tự khám tinh hoàn khi lớn'],R]],
'Tinh hoàn dừng lại trên đường di chuyển từ ổ bụng xuống bìu, chịu nhiệt độ cao hơn làm tổn thương sinh tinh, tăng nguy cơ vô sinh và ung thư. Phẫu thuật hạ tinh hoàn trong khoảng 6–18 tháng tuổi.');
})();
