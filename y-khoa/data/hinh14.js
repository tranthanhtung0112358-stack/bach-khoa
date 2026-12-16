/* Hình đợt 14 – Nội khoa thường gặp (phần 2) */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';

/* ---- Tiêu hóa – gan mật ---- */
M('loetdd','Loét dạ dày – tá tràng: mất cân bằng yếu tố tấn công và bảo vệ',[
['H. pylori','Viêm, tăng tiết acid (tá tràng)',R],['NSAID, aspirin','Ức chế COX → giảm prostaglandin',O],['Hàng rào niêm mạc ↓','Nhầy, bicarbonat, tưới máu',P],['Acid – pepsin','Tổn thương lan sâu',D],
['Ổ loét','Đau thượng vị theo bữa ăn',B],['Biến chứng','Chảy máu, thủng, hẹp môn vị',K]],
[['Chẩn đoán',['Nội soi + sinh thiết (loét dạ dày: loại trừ ung thư)','Test H. pylori: urease, thở C13, kháng nguyên phân','Ngưng PPI 2 tuần trước test'],G],['Diệt H. pylori (Maastricht VI)',['Bốn thuốc có bismuth 14 ngày:','PPI + bismuth + tetracyclin + metronidazol','Kiểm tra diệt trừ ≥4 tuần sau điều trị'],B],['Dự phòng do NSAID',['Dùng PPI khi phải dùng NSAID kéo dài','Ưu tiên ức chế COX-2 chọn lọc','Tránh phối hợp NSAID + chống đông'],R]],
'Loét dạ dày – tá tràng do mất cân bằng giữa yếu tố tấn công (acid, pepsin, H. pylori, NSAID) và yếu tố bảo vệ (lớp nhầy, bicarbonat, prostaglandin, tưới máu); biến chứng gồm chảy máu, thủng, hẹp môn vị.');

M('gerd','Bệnh trào ngược dạ dày – thực quản',[
['Cơ thắt thực quản dưới','Giãn thoáng qua, giảm trương lực',O],['Thoát vị hoành','Béo phì, có thai',Y],['Trào ngược acid','Ợ nóng, ợ chua',R],['Viêm thực quản','Phân độ LA A–D',P],
['Barrett','Dị sản ruột',D],['Ung thư biểu mô tuyến','Thực quản',K]],
[['Chẩn đoán',['Điển hình: điều trị thử PPI 8 tuần','Nội soi khi có báo động: nuốt khó, sụt cân,','thiếu máu, >60 tuổi','pH – trở kháng 24 giờ khi không đáp ứng'],G],['Điều trị',['Giảm cân, nâng đầu giường, không ăn trước','ngủ 3 giờ, bỏ thuốc lá','PPI trước ăn sáng 30–60 phút','Barrett: nội soi giám sát định kỳ'],B]],
'Trào ngược do giãn thoáng qua cơ thắt thực quản dưới, thoát vị hoành; viêm thực quản kéo dài có thể dẫn đến Barrett và ung thư biểu mô tuyến thực quản.');

M('ibs','Hội chứng ruột kích thích – rối loạn tương tác ruột – não',[
['Trục ruột – não','Căng thẳng, lo âu',P],['Tăng cảm nội tạng','Ngưỡng đau thấp',O],['Rối loạn vận động','Nhanh hoặc chậm',B],['Hệ vi sinh, sau nhiễm trùng','Viêm vi thể',Y],
['Đau bụng liên quan đại tiện','IBS-C / IBS-D / IBS-M',G]],
[['Rome IV',['Đau bụng ≥1 ngày/tuần trong 3 tháng','kèm ≥2: liên quan đại tiện, thay đổi số','lần, thay đổi hình dạng phân','Khởi phát ≥6 tháng'],G],['Loại trừ khi có báo động',['>50 tuổi, phân máu, sụt cân, thiếu máu,','triệu chứng về đêm, tiền sử gia đình','ung thư → nội soi đại tràng','Calprotectin phân, celiac'],R],['Điều trị',['Chế độ ăn low-FODMAP, chất xơ hòa tan','Chống co thắt (mebeverin)','IBS-D: loperamid, rifaximin','IBS-C: macrogol; chống trầm cảm 3 vòng liều thấp'],B]],
'Hội chứng ruột kích thích là rối loạn tương tác ruột – não với tăng cảm nội tạng và rối loạn vận động ruột; chẩn đoán theo Rome IV sau khi loại trừ dấu hiệu báo động.');

M('vgc','Viêm gan C mạn – có thể chữa khỏi',[
['Lây qua máu','Tiêm chích, truyền máu, thủ thuật',Y],['Cấp tính ít triệu chứng','~75% thành mạn',O],['Viêm gan mạn','ALT dao động',R],['Xơ gan','Sau 20–30 năm (~20%)',D],
['Ung thư gan','1–4%/năm khi đã xơ gan',K],['Ngoài gan','Cryoglobulin, VCT, ĐTĐ',P]],
[['Chẩn đoán',['Anti-HCV sàng lọc','HCV RNA xác nhận nhiễm hiện tại','Đánh giá xơ hóa: FIB-4, APRI, Fibroscan'],G],['Điều trị (pangenotype)',['Sofosbuvir/velpatasvir 12 tuần','hoặc glecaprevir/pibrentasvir 8 tuần','SVR12 (HCV RNA âm 12 tuần) = khỏi','Kiểm tra HBsAg trước (nguy cơ bùng phát HBV)'],B],['Sau điều trị',['Đã xơ gan: vẫn tầm soát ung thư gan','mỗi 6 tháng','Có thể tái nhiễm – không có vaccine'],R]],
'Viêm gan C lây qua máu, phần lớn thành mạn và tiến triển chậm đến xơ gan, ung thư gan. Thuốc kháng virus trực tiếp pangenotype chữa khỏi trên 95% trường hợp.');

M('masld','Bệnh gan nhiễm mỡ liên quan rối loạn chuyển hóa (MASLD)',[
['Kháng insulin','Béo phì, ĐTĐ típ 2, rối loạn lipid',Y],['Tích mỡ trong tế bào gan','>5% (gan nhiễm mỡ đơn thuần)',O],['MASH','Viêm, phồng bóng tế bào',R],['Xơ hóa','Yếu tố tiên lượng chính',D],
['Xơ gan, ung thư gan','',K],['Tim mạch','Nguyên nhân tử vong hàng đầu',P]],
[['Chẩn đoán',['Gan nhiễm mỡ (siêu âm) + ≥1 yếu tố','chuyển hóa tim mạch','Rượu <20 g/ngày (nữ), <30 g (nam)','Loại trừ nguyên nhân khác'],G],['Phân tầng xơ hóa',['FIB-4 <1,3: nguy cơ thấp','1,3–2,67: Fibroscan (≥8 kPa → chuyên khoa)','>2,67: nguy cơ cao'],B],['Điều trị',['Giảm 7–10% cân nặng (cải thiện viêm, xơ)','Hoạt động thể lực, Địa Trung Hải','GLP-1 RA, SGLT2i ở bệnh nhân ĐTĐ','Resmetirom cho MASH xơ hóa F2–F3'],R]],
'MASLD là tích mỡ trong gan liên quan kháng insulin, có thể tiến triển thành viêm gan nhiễm mỡ (MASH), xơ hóa và xơ gan. Mức độ xơ hóa (FIB-4, Fibroscan) quyết định tiên lượng.');

M('ganruou','Bệnh gan do rượu',[
['Rượu','>40 g/ngày (nam) kéo dài',Y],['Chuyển hóa ethanol','Acetaldehyd, stress oxy hóa',O],['Gan nhiễm mỡ','Hồi phục khi cai',B],['Viêm gan do rượu','Vàng da, sốt, gan to đau',R],
['Xơ gan','',D],['Biến chứng ngoài gan','Wernicke, viêm tụy, bệnh cơ tim',P]],
[['Viêm gan do rượu nặng',['AST/ALT >1,5 (AST thường <400)','Maddrey (DF) ≥32 hoặc MELD >20','→ prednisolon 40 mg × 28 ngày','Lille ngày 7 >0,45: ngưng corticoid'],R],['Hỗ trợ',['Cai rượu hoàn toàn – quan trọng nhất','Thiamin TRƯỚC khi truyền glucose','Dinh dưỡng 35–40 kcal/kg/ngày','Baclofen / acamprosat hỗ trợ cai'],G]],
'Chuyển hóa rượu tạo acetaldehyd và stress oxy hóa, gây gan nhiễm mỡ, viêm gan do rượu và xơ gan. Viêm gan do rượu nặng (Maddrey ≥32) có thể dùng corticoid; cai rượu là then chốt.');

M('soimat','Sỏi mật và các biến chứng',[
['Mật quá bão hòa','Cholesterol (4F: nữ, béo, 40, sinh đẻ)',Y],['Sỏi túi mật','Phần lớn không triệu chứng',O],['Cơn đau quặn mật','Sỏi kẹt cổ túi mật thoáng qua',B],['Viêm túi mật cấp','Murphy (+), sốt',R],
['Sỏi ống mật chủ','Vàng da tắc mật',P],['Viêm đường mật','Charcot / Reynolds',D],['Viêm tụy do sỏi','',K]],
[['Chẩn đoán',['Siêu âm: đầu tay cho túi mật','Tokyo 2018: viêm túi mật, đường mật','MRCP / siêu âm nội soi khi nghi sỏi OMC'],G],['Điều trị',['Viêm túi mật: KS + cắt túi mật nội soi','sớm trong 72 giờ (đến 7 ngày)','Viêm đường mật: KS + ERCP dẫn lưu','(nặng: trong 24 giờ)'],R],['Không triệu chứng',['Thường theo dõi','Cắt khi túi mật sứ, sỏi >3 cm, polyp','>1 cm'],B]],
'Mật quá bão hòa tạo sỏi túi mật; sỏi gây cơn đau quặn mật, viêm túi mật cấp, sỏi ống mật chủ, viêm đường mật và viêm tụy. Siêu âm là thăm dò đầu tay.');

M('xhthtren','Xuất huyết tiêu hóa trên',[
['Loét dạ dày – tá tràng','Nguyên nhân hàng đầu',R],['Giãn TM thực quản','Xơ gan, tăng áp cửa',D],['Khác','Mallory–Weiss, viêm trợt, ung thư',Y],['Nôn máu, phân đen','Ure tăng',O],
['Đánh giá huyết động','Shock index, Glasgow–Blatchford',B],['Nội soi trong 24 giờ','Chẩn đoán + cầm máu',G]],
[['Hồi sức',['2 đường truyền lớn, nhóm máu','Truyền khi Hb <7 (bệnh tim <8)','Tránh truyền quá mức (giãn TM)'],R],['Không do giãn TM',['PPI TM liều cao trước – sau nội soi','Forrest Ia–IIb: cầm máu nội soi kép','Tái chảy máu: nội soi lại → nút mạch','Diệt H. pylori'],B],['Do giãn TM',['Terlipressin + kháng sinh dự phòng','(ceftriaxon 1 g/ngày)','Thắt vòng cao su trong 12 giờ','Thất bại: TIPS / ống Blakemore'],D]],
'Xuất huyết tiêu hóa trên chủ yếu do loét dạ dày – tá tràng và giãn tĩnh mạch thực quản. Hồi sức hạn chế truyền máu, đánh giá nguy cơ, nội soi sớm; điều trị khác nhau giữa chảy máu do loét và do giãn tĩnh mạch.');

M('xhthduoi','Xuất huyết tiêu hóa dưới',[
['Túi thừa đại tràng','Chảy máu ồ ạt, không đau',R],['Bệnh trĩ','Máu đỏ tươi sau đại tiện',O],['Ung thư đại trực tràng','Người >50 tuổi',D],['Viêm đại tràng','Thiếu máu, nhiễm trùng, viêm ruột',P],
['Dị dạng mạch','Người già',B]],
[['Đánh giá',['Loại trừ XHTH trên khi có tụt HA','(10–15% phân máu đỏ là XHTH trên)','Thăm trực tràng, Oakland score'],G],['Chẩn đoán – can thiệp',['Huyết động ổn: nội soi đại tràng sau','chuẩn bị ruột trong 24 giờ','Không ổn: CTA → nút mạch'],R],['Lưu ý',['Phần lớn tự cầm','Ngưng thuốc chống đông theo nguy cơ','Tái phát → phẫu thuật cắt đoạn'],B]],
'Xuất huyết tiêu hóa dưới thường do túi thừa, trĩ, ung thư, viêm đại tràng và dị dạng mạch. Khi tụt huyết áp, cần loại trừ xuất huyết tiêu hóa trên; chụp CTA giúp định vị để nút mạch.');

M('tieuchaynl','Tiêu chảy nhiễm khuẩn ở người lớn',[
['Độc tố tiết','Tả, ETEC – phân nước lượng lớn',B],['Xâm nhập niêm mạc','Shigella, Campylobacter – lỵ',R],['Virus','Norovirus – nôn nổi trội',O],['Mất nước – điện giải','Toan chuyển hóa, hạ K',P],
['Biến chứng','Suy thận, HUS (EHEC)',D]],
[['Đánh giá',['Mức độ mất nước','Soi – cấy phân khi: máu, sốt cao,','nặng, kéo dài >7 ngày, suy giảm miễn dịch'],G],['Bù dịch',['ORS áp lực thẩm thấu thấp','Mất nước nặng: Ringer lactat TM','Tả: bù lượng lớn, theo cân nặng'],B],['Kháng sinh',['Lỵ / sốt cao: azithromycin','(ciprofloxacin kháng nhiều)','Không dùng khi nghi EHEC (tăng HUS)','Loperamid: tránh khi lỵ'],R]],
'Tiêu chảy nhiễm khuẩn qua cơ chế độc tố tiết (phân nước) hoặc xâm nhập niêm mạc (lỵ). Bù dịch là trọng tâm; kháng sinh chỉ khi có chỉ định.');

/* ---- Thận ---- */
M('aki','Tổn thương thận cấp',[
['Trước thận','Giảm tưới máu',B],['Tại thận','Hoại tử ống, viêm thận kẽ, VCT',R],['Sau thận','Tắc nghẽn',O],['MLCT giảm đột ngột','Creatinin tăng, thiểu niệu',P],
['Biến chứng','K⁺ ↑, toan, quá tải, ure ↑',D],['Hồi phục / bệnh thận mạn','',K]],
[['KDIGO',['Creatinin ↑ ≥26,5 µmol/L trong 48 giờ','hoặc ≥1,5 lần nền trong 7 ngày','hoặc nước tiểu <0,5 ml/kg/giờ × 6 giờ','Giai đoạn 1–3'],G],['Xử trí',['Đánh giá thể tích; siêu âm loại trừ tắc','Ngưng thuốc độc thận (NSAID, aminoglycosid,','cản quang); chỉnh liều thuốc','Cân bằng dịch, theo dõi K⁺'],B],['Lọc máu cấp (AEIOU)',['Acid: toan nặng','Electrolyte: K⁺ kháng trị','Intoxication: ngộ độc lọc được','Overload, Uremia'],R]],
'Tổn thương thận cấp phân thành trước thận, tại thận và sau thận; định nghĩa và phân giai đoạn theo KDIGO. Chỉ định lọc máu cấp theo AEIOU.');

M('nktn','Nhiễm khuẩn tiết niệu',[
['Vi khuẩn ngược dòng','E. coli (~80%)',R],['Viêm bàng quang','Tiểu buốt, tiểu dắt',O],['Viêm thận – bể thận','Sốt, đau hông lưng',D],['Nhiễm khuẩn huyết','Tắc nghẽn → thận ứ mủ',K]],
[['Không biến chứng (nữ)',['Nitrofurantoin 5 ngày','hoặc fosfomycin 3 g liều duy nhất','Không cần cấy nước tiểu'],G],['Biến chứng / viêm thận – bể thận',['Cấy nước tiểu trước kháng sinh','Ceftriaxon TM / quinolon','Siêu âm: loại trừ tắc nghẽn, áp xe','Tắc nghẽn → dẫn lưu khẩn'],R],['Không điều trị',['Vi khuẩn niệu không triệu chứng','TRỪ: phụ nữ có thai, trước thủ thuật','tiết niệu có chảy máu niêm mạc'],B]],
'Nhiễm khuẩn tiết niệu chủ yếu do E. coli ngược dòng, từ viêm bàng quang đến viêm thận – bể thận và nhiễm khuẩn huyết. Khi có tắc nghẽn cần dẫn lưu khẩn.');

M('btdtd','Bệnh thận đái tháo đường',[
['Tăng đường huyết, THA','',Y],['Tăng lọc cầu thận','Tiểu ĐM ra co (Ang II)',O],['Dày màng đáy','Xơ hóa gian mạch (Kimmelstiel–Wilson)',R],['Albumin niệu','A2 → A3',P],
['MLCT giảm','Bệnh thận mạn tiến triển',D]],
[['Sàng lọc hằng năm',['ACR (albumin/creatinin niệu) + eGFR','Típ 2: từ lúc chẩn đoán','Típ 1: sau 5 năm'],G],['Bốn trụ cột bảo vệ thận',['ƯCMC / ƯCTT liều tối đa','SGLT2i (eGFR ≥20)','Finerenon nếu còn albumin niệu','GLP-1 RA (semaglutid)'],B],['Nghĩ nguyên nhân khác khi',['Không có bệnh võng mạc','Tiểu máu, protein niệu tăng nhanh','MLCT giảm nhanh → sinh thiết'],R]],
'Tăng đường huyết và tăng áp cầu thận gây tăng lọc, dày màng đáy, xơ hóa gian mạch, albumin niệu và giảm MLCT tiến triển. Bốn trụ cột bảo vệ thận: ức chế RAA, SGLT2i, finerenon, GLP-1 RA.');

M('soitnnoi','Sỏi tiết niệu – điều trị nội khoa',[
['Nước tiểu quá bão hòa','Uống ít nước',Y],['Sỏi calci oxalat','~80%; acid uric, struvit, cystin',O],['Sỏi di chuyển','Niệu quản',R],['Cơn đau quặn thận','Lan xuống bẹn, tiểu máu',D],
['Tắc nghẽn ± nhiễm trùng','Thận ứ mủ – cấp cứu',K]],
[['Chẩn đoán',['CT không cản quang liều thấp (chuẩn)','Siêu âm: thai, trẻ em','Tổng phân tích nước tiểu, creatinin'],G],['Cơn đau quặn',['NSAID là đầu tay','Sỏi <10 mm: chẹn alpha (tamsulosin)','hỗ trợ tống sỏi','Sốt + tắc: dẫn lưu (JJ / mở thận)'],R],['Phòng tái phát',['Uống nước >2,5 L/ngày','Giảm muối, đạm động vật','Không giảm calci ăn vào','Citrat kali; acid uric: kiềm hóa'],B]],
'Nước tiểu quá bão hòa tạo sỏi, chủ yếu calci oxalat. Sỏi di chuyển gây đau quặn thận; tắc nghẽn kèm nhiễm trùng là cấp cứu cần dẫn lưu.');

/* ---- Nội tiết ---- */
M('basedow','Bệnh Basedow và cơn bão giáp',[
['Kháng thể TRAb','Kích thích thụ thể TSH',P],['Tuyến giáp tăng tổng hợp','Bướu lan tỏa, tiếng thổi',O],['Nhiễm độc giáp','T4, T3 ↑, TSH ↓',R],['Ngoài tuyến giáp','Lồi mắt, phù niêm',B],
['Cơn bão giáp','Sau nhiễm trùng, phẫu thuật',D]],
[['Điều trị',['Methimazol (PTU: 3 tháng đầu thai kỳ)','Chẹn beta: propranolol','I-131 hoặc phẫu thuật nếu tái phát','Theo dõi: mất bạch cầu hạt (sốt, đau họng)'],G],['Cơn bão giáp (Burch–Wartofsky ≥45)',['PTU 500–1000 mg → 250 mg mỗi 4 giờ','Iod 1 giờ SAU kháng giáp','Hydrocortison 100 mg mỗi 8 giờ','Propranolol; hạ sốt (tránh aspirin)'],R]],
'Kháng thể TRAb kích thích thụ thể TSH gây cường giáp, bướu lan tỏa và bệnh mắt Basedow. Cơn bão giáp là cấp cứu: PTU, iod sau kháng giáp 1 giờ, corticoid, chẹn beta.');

M('suygiap','Suy giáp và hôn mê phù niêm',[
['Viêm giáp Hashimoto','Anti-TPO (+)',P],['Sau điều trị I-131, phẫu thuật','',Y],['T4 giảm','TSH tăng (nguyên phát)',O],['Chuyển hóa chậm','Mệt, sợ lạnh, tăng cân, táo bón',B],
['Hôn mê phù niêm','Hạ thân nhiệt, giảm ý thức',D]],
[['Điều trị',['Levothyroxin 1,6 µg/kg/ngày lúc đói','Người già / bệnh tim: bắt đầu 12,5–25 µg','Kiểm tra TSH sau 6–8 tuần','Có thai: tăng liều 25–30%'],G],['Hôn mê phù niêm',['Hydrocortison TRƯỚC levothyroxin','(loại trừ suy thượng thận)','Levothyroxin TM liều nạp 200–400 µg','Sưởi ấm thụ động, hỗ trợ hô hấp'],R]],
'Suy giáp nguyên phát (chủ yếu Hashimoto) làm giảm T4, tăng TSH, chậm chuyển hóa. Hôn mê phù niêm: dùng hydrocortison trước levothyroxin tĩnh mạch.');

M('hadh','Hạ đường huyết',[
['Glucose <3,9 mmol/L','Mức 2: <3,0',R],['Phản ứng giao cảm','Run, vã mồ hôi, hồi hộp, đói',O],['Thiếu glucose não','Lú lẫn, co giật, hôn mê',D],['Nguyên nhân','Insulin, sulfonylurea, rượu, suy gan – thận',P]],
[['Quy tắc 15–15',['Tỉnh: 15 g đường nhanh','Kiểm tra lại sau 15 phút','Lặp lại đến khi >3,9; sau đó ăn bữa','có tinh bột'],G],['Không tỉnh',['Glucose 30% 50 ml TM (hoặc 10%','150–200 ml)','Glucagon 1 mg tiêm bắp nếu không có','đường truyền'],R],['Lưu ý',['Sulfonylurea: hạ đường huyết kéo dài','→ truyền glucose, theo dõi ≥24 giờ','± octreotid','Tam chứng Whipple khi không ĐTĐ'],B]],
'Hạ đường huyết gây triệu chứng giao cảm và thiếu glucose não. Xử trí theo quy tắc 15–15 khi tỉnh, glucose ưu trương tĩnh mạch hoặc glucagon khi không tỉnh.');

M('hhs','Tăng áp lực thẩm thấu do tăng đường huyết (HHS)',[
['ĐTĐ típ 2, người già','Nhiễm trùng, thuốc',Y],['Insulin còn ít','Đủ ức chế tạo ceton',O],['Đường huyết rất cao','>33 mmol/L',R],['Lợi niệu thẩm thấu','Mất nước nặng 8–12 L',P],
['ALTT >320 mOsm/kg','Rối loạn ý thức',D],['Huyết khối, tử vong','Cao hơn DKA',K]],
[['Chẩn đoán',['Glucose >30 mmol/L','ALTT hiệu dụng >320','pH >7,3, HCO₃⁻ >15, ceton thấp'],G],['Điều trị',['Dịch là chính: NaCl 0,9% 1 L/giờ đầu','Insulin liều thấp 0,05 UI/kg/giờ chỉ khi','glucose ngừng giảm với dịch','Giảm ALTT 3–8 mOsm/kg/giờ (tránh phù não)'],R],['Kèm',['Bù kali','Dự phòng huyết khối (heparin TLPT)','Tìm và điều trị yếu tố khởi phát'],B]],
'HHS xảy ra ở người ĐTĐ típ 2 có lượng insulin đủ ngăn tạo ceton nhưng không đủ kiểm soát đường huyết, gây mất nước nặng và tăng áp lực thẩm thấu. Bù dịch là trọng tâm; điều chỉnh từ từ.');

M('lipid','Rối loạn lipid máu – mục tiêu LDL theo nguy cơ',[
['LDL-C','Nguyên nhân chính của xơ vữa',R],['Đánh giá nguy cơ','SCORE2, bệnh tim mạch, ĐTĐ, CKD',O],['Mục tiêu LDL','Theo nhóm nguy cơ',P],['Statin cường độ cao','Nền tảng',B],
['Chưa đạt','+ ezetimib → PCSK9i',G]],
[['Mục tiêu LDL (ESC)',['Rất cao: <1,4 mmol/L và giảm ≥50%','Cao: <1,8','Trung bình: <2,6','Thấp: <3,0'],G],['Statin cường độ cao',['Atorvastatin 40–80 mg','Rosuvastatin 20–40 mg','Theo dõi: đau cơ, CK nếu có triệu chứng;','ALT trước điều trị'],B],['Triglycerid',['>10 mmol/L: nguy cơ viêm tụy','→ fibrat, chế độ ăn rất ít mỡ, bỏ rượu','Icosapent ethyl giảm biến cố'],R]],
'LDL-C là nguyên nhân chính của xơ vữa; mục tiêu điều trị dựa trên nhóm nguy cơ tim mạch. Statin cường độ cao là nền tảng, thêm ezetimib rồi PCSK9i nếu chưa đạt mục tiêu.');

M('loangxuong','Loãng xương',[
['Mất cân bằng tái tạo xương','Hủy > tạo',O],['Thiếu estrogen','Mãn kinh',P],['Thứ phát','Corticoid, cường giáp, CKD',Y],['Mật độ xương ↓','T-score ≤ −2,5',R],
['Gãy xương do chấn thương nhẹ','Cổ xương đùi, đốt sống, cổ tay',D]],
[['Chẩn đoán',['DXA: T-score ≤ −2,5','Hoặc gãy xương do chấn thương nhẹ','FRAX: nguy cơ gãy 10 năm'],G],['Điều trị',['Calci 1000–1200 mg + vitamin D','Bisphosphonat (alendronat, zoledronat)','Denosumab: không ngưng đột ngột','Nguy cơ rất cao: teriparatid / romosozumab'],B],['Lưu ý',['Alendronat: uống lúc đói, đứng 30 phút','Hoại tử xương hàm, gãy không điển hình','(hiếm) – cân nhắc nghỉ thuốc sau 3–5 năm'],R]],
'Loãng xương do mất cân bằng tái tạo xương (hủy nhiều hơn tạo), thường do thiếu estrogen sau mãn kinh hoặc thứ phát. Chẩn đoán bằng DXA hoặc gãy xương do chấn thương nhẹ.');

M('dtdt1nl','Đái tháo đường típ 1 ở người lớn',[
['Tự miễn','Anti-GAD, IA-2, ZnT8',P],['Phá hủy tế bào beta','',R],['Thiếu insulin tuyệt đối','Peptid C thấp',D],['Nguy cơ DKA','Khởi phát hoặc bỏ insulin',K]],
[['Nhận diện ở người lớn',['LADA: khởi phát chậm, không béo phì','Nhanh cần insulin, kháng thể (+)','Đừng nhầm típ 2 – nguy cơ DKA'],G],['Insulin nền – bữa',['Nền: glargin / degludec','Bữa: insulin nhanh theo carbohydrat','Bơm insulin, CGM (TIR >70%)','Không bao giờ ngưng insulin nền'],B],['Ngày ốm',['Tiếp tục insulin, đo ceton','Uống đủ nước','Ceton ≥1,5 hoặc nôn → nhập viện'],R]],
'Đái tháo đường típ 1 do tự miễn phá hủy tế bào beta, thiếu insulin tuyệt đối. Ở người lớn dễ nhầm với típ 2; luôn duy trì insulin nền để tránh DKA.');

/* ---- Huyết học ---- */
M('thieusat','Thiếu máu thiếu sắt',[
['Mất máu mạn','Kinh nguyệt, tiêu hóa',R],['Cung cấp – hấp thu kém','Celiac, cắt dạ dày, giun móc',Y],['Nhu cầu tăng','Có thai, trẻ lớn nhanh',O],['Dự trữ sắt cạn','Ferritin ↓',P],
['Thiếu máu HC nhỏ nhược sắc','MCV ↓, RDW ↑',D]],
[['Chẩn đoán',['Ferritin <30 µg/L (có viêm: <100 + TSAT <20%)','Tìm nguyên nhân: nam / mãn kinh →','nội soi trên + dưới'],G],['Bù sắt',['Uống 40–65 mg sắt nguyên tố cách ngày','(hấp thu tốt hơn)','Hb tăng ~10 g/L sau 2–4 tuần','Tiếp tục 3 tháng sau khi Hb bình thường'],B],['Sắt TM',['Không dung nạp / kém hấp thu','Bệnh thận mạn, suy tim, có thai','3 tháng cuối','Ferric carboxymaltose'],R]],
'Thiếu sắt do mất máu mạn, hấp thu kém hoặc nhu cầu tăng, dẫn đến cạn dự trữ và thiếu máu hồng cầu nhỏ. Thiếu sắt ở nam giới hoặc phụ nữ mãn kinh cần nội soi tìm nguồn mất máu.');

M('thal','Thalassemia',[
['Đột biến gen globin','α hoặc β',P],['Mất cân bằng chuỗi','Chuỗi thừa kết tủa',O],['Sinh hồng cầu không hiệu quả','Tan máu',R],['Thiếu máu HC nhỏ','HC số lượng cao, Mentzer <13',D],
['Tăng sinh tủy','Biến dạng xương, lách to',B],['Quá tải sắt','Truyền máu + tăng hấp thu',K]],
[['Chẩn đoán',['MCV thấp, ferritin bình thường','Điện di Hb: HbA2 >3,5% (β-thal trait)','Xét nghiệm gen (α-thal)','Bệnh HbE phổ biến ở Việt Nam'],G],['Điều trị thể nặng',['Truyền máu duy trì Hb trước truyền 9–10,5','Thải sắt: deferasirox, deferoxamin','(ferritin >1000)','Ghép tủy; luspatercept'],B],['Phòng bệnh',['Sàng lọc trước kết hôn, trước sinh','Tư vấn di truyền','KHÔNG bù sắt khi không thiếu sắt'],R]],
'Đột biến gen globin gây mất cân bằng chuỗi, sinh hồng cầu không hiệu quả và tan máu; thể nặng cần truyền máu định kỳ và thải sắt. Sàng lọc trước kết hôn giúp phòng bệnh.');

M('itp','Xuất huyết giảm tiểu cầu miễn dịch (ITP)',[
['Tự kháng thể','Chống glycoprotein tiểu cầu',P],['Tiểu cầu bị phá hủy ở lách','',R],['Sản xuất giảm tương đối','',O],['Tiểu cầu <100 G/L','Chấm, mảng xuất huyết',D]],
[['Chẩn đoán loại trừ',['Phết máu: chỉ giảm tiểu cầu','Loại trừ: HIV, HCV, H. pylori, lupus,','thuốc, giả giảm (EDTA)','Tủy đồ khi >60 tuổi hoặc bất thường'],G],['Chỉ định điều trị',['Tiểu cầu <30 hoặc có chảy máu','Prednisolon 1 mg/kg hoặc dexamethason','40 mg × 4 ngày','Chảy máu nặng: IVIG + truyền tiểu cầu'],R],['Mạn tính',['TPO-RA: eltrombopag, romiplostim','Rituximab','Cắt lách (sau 12 tháng)'],B]],
'Tự kháng thể gắn lên tiểu cầu khiến tiểu cầu bị phá hủy ở lách. ITP là chẩn đoán loại trừ; điều trị khi tiểu cầu dưới 30 G/L hoặc có chảy máu.');

M('daonguoc','Chảy máu do thuốc chống đông và đảo ngược tác dụng',[
['Đánh giá mức chảy máu','Nặng: huyết động, nội sọ, cơ quan',R],['Xác định thuốc – giờ uống cuối','Chức năng thận',O],['Ngưng thuốc','Cầm máu tại chỗ',B],['Thuốc đảo ngược','Theo loại chống đông',D]],
[['Warfarin',['Vitamin K 5–10 mg TM chậm','+ PCC 4 yếu tố 25–50 UI/kg','(ưu tiên hơn huyết tương tươi)','Mục tiêu INR <1,5'],G],['DOAC',['Dabigatran: idarucizumab 5 g','Kháng Xa: andexanet alfa','Không có: PCC 50 UI/kg','Than hoạt nếu uống <2–4 giờ'],B],['Heparin',['Protamin 1 mg / 100 UI heparin','trong 2–3 giờ trước','Heparin TLPT: đảo ngược một phần'],R]],
'Chảy máu nặng khi dùng chống đông: ngưng thuốc, hồi sức, cầm máu và dùng thuốc đảo ngược đặc hiệu – vitamin K kèm PCC cho warfarin, idarucizumab cho dabigatran, andexanet cho thuốc kháng Xa, protamin cho heparin.');

/* ---- Thần kinh ---- */
M('btkngvdtd','Bệnh thần kinh ngoại biên do đái tháo đường',[
['Tăng đường huyết kéo dài','',Y],['Tổn thương sợi trục','Vi mạch, chuyển hóa',O],['Kiểu "găng – tất"','Đối xứng, từ xa đến gần',R],['Mất cảm giác bảo vệ','',P],
['Loét bàn chân','Nhiễm trùng, cắt cụt',D],['Thần kinh tự chủ','Hạ HA tư thế, liệt dạ dày',B]],
[['Khám tầm soát hằng năm',['Monofilament 10 g','Âm thoa 128 Hz (rung)','Phản xạ gót, cảm giác đau'],G],['Đau thần kinh',['Pregabalin / gabapentin','Duloxetin','Amitriptylin (tránh ở người già)','Kiểm soát đường huyết'],B],['Chăm sóc bàn chân',['Kiểm tra chân hằng ngày','Giày phù hợp, cắt móng đúng cách','Loét: giảm tì đè, cắt lọc, kháng sinh','khi nhiễm trùng'],R]],
'Tăng đường huyết kéo dài tổn thương sợi trục theo kiểu găng – tất, mất cảm giác bảo vệ dẫn đến loét bàn chân. Tầm soát hằng năm bằng monofilament và âm thoa.');

M('bppv','Chóng mặt tư thế kịch phát lành tính (BPPV)',[
['Sỏi tai bong ra','Từ soan nang',O],['Rơi vào ống bán khuyên','Ống sau (~90%)',P],['Đổi tư thế đầu','Dịch nội dịch chuyển động',B],['Chóng mặt quay <1 phút','Rung giật nhãn cầu',R]],
[['Chẩn đoán',['Dix–Hallpike: rung giật xoay – lên trên,','có tiềm thời, mỏi dần','Supine roll test: ống ngang','Không có dấu thần kinh, không ù tai'],G],['Điều trị',['Nghiệm pháp Epley (ống sau)','Barbecue / Gufoni (ống ngang)','Thuốc tiền đình ít tác dụng','Tái phát ~30%'],B],['Nghĩ trung ương khi',['Rung giật dọc thuần túy, không mỏi','Kèm đau đầu, dấu thần kinh','Không đáp ứng nghiệm pháp'],R]],
'Sỏi tai bong ra rơi vào ống bán khuyên, gây chóng mặt quay ngắn khi đổi tư thế đầu. Chẩn đoán bằng Dix–Hallpike; điều trị bằng nghiệm pháp Epley.');

M('migraine','Đau đầu migraine',[
['Tăng kích thích vỏ não','Di truyền',P],['Ức chế lan tỏa vỏ não','→ tiền triệu',O],['Hoạt hóa hệ sinh ba – mạch','CGRP giải phóng',R],['Viêm thần kinh','Đau nhói theo mạch',D],
['Nhạy cảm trung ương','Sợ ánh sáng, tiếng ồn',B]],
[['Tiêu chuẩn',['≥5 cơn, 4–72 giờ','≥2: một bên, theo mạch, vừa – nặng,','tăng khi vận động','+ buồn nôn hoặc sợ ánh sáng – tiếng ồn'],G],['Cắt cơn',['NSAID / paracetamol sớm','Triptan (tránh khi bệnh tim mạch)','Chống nôn: metoclopramid','Gepant, lasmiditan'],B],['Dự phòng (≥4 ngày/tháng)',['Propranolol, topiramat, amitriptylin','Kháng CGRP (erenumab…)','Botulinum (migraine mạn)','Tránh lạm dụng thuốc giảm đau'],R]],
'Migraine liên quan tăng kích thích vỏ não, ức chế lan tỏa vỏ não (tiền triệu) và hoạt hóa hệ sinh ba – mạch với giải phóng CGRP. Điều trị gồm cắt cơn sớm và dự phòng khi cơn thường xuyên.');

M('dongkinh','Động kinh và trạng thái động kinh',[
['Mất cân bằng kích thích – ức chế','Glutamat > GABA',P],['Phóng điện đồng bộ bất thường','',O],['Cơn cục bộ','± lan toàn thể',R],['Cơn toàn thể','Co cứng – co giật',D],
['Trạng thái động kinh','≥5 phút hoặc cơn liên tiếp',K]],
[['Trạng thái động kinh – theo thời gian',['0–5 phút: ABC, glucose, thiamin','5–20: benzodiazepin (midazolam 10 mg','bắp / lorazepam 4 mg TM), lặp 1 lần','20–40: levetiracetam 60 mg/kg / valproat'],R],['Kháng trị (>40 phút)',['Nội khí quản, gây mê: midazolam,','propofol, thiopental','Theo dõi điện não liên tục'],D],['Điều trị lâu dài',['Levetiracetam, lamotrigin, valproat','Valproat: tránh ở phụ nữ có thể có thai','Không lái xe theo quy định'],B]],
'Động kinh do mất cân bằng kích thích – ức chế gây phóng điện đồng bộ bất thường. Trạng thái động kinh cần xử trí theo thời gian: benzodiazepin, rồi thuốc chống động kinh tĩnh mạch, rồi gây mê.');

/* ---- Hồi sức – độc chất ---- */
M('paracetamol','Ngộ độc paracetamol',[
['Liều quá mức','>150 mg/kg hoặc >10 g',Y],['Glucuronid hóa bão hòa','',O],['NAPQI tích tụ','Cạn glutathion',R],['Hoại tử tế bào gan','Vùng 3 tiểu thùy',D],
['Suy gan cấp','Ngày 3–4',K]],
[['Đánh giá',['Nồng độ paracetamol ≥4 giờ sau uống','Đối chiếu đồ thị Rumack–Matthew','Uống nhiều lần / không rõ giờ: điều trị','nếu có paracetamol trong máu hoặc ALT ↑'],G],['N-acetylcystein',['Hiệu quả nhất trong 8 giờ','Phác đồ 2 túi (SNAP) hoặc 3 túi 21 giờ','Than hoạt nếu đến <1–2 giờ'],B],['Ghép gan (King\'s College)',['pH <7,3 sau bù dịch','Hoặc INR >6,5 + creatinin >300 +','bệnh não gan độ III–IV'],R]],
'Quá liều paracetamol làm bão hòa đường glucuronid hóa, NAPQI tích tụ khi cạn glutathion gây hoại tử tế bào gan. N-acetylcystein hiệu quả nhất khi dùng trong 8 giờ đầu.');

M('ngodocbzdop','Ngộ độc benzodiazepin – opioid',[
['Opioid','Đồng tử co, ức chế hô hấp',R],['Benzodiazepin','Ngủ, hô hấp thường ít bị ức chế',P],['Phối hợp / rượu','Ức chế hô hấp nặng',D],['Giảm thông khí','Toan hô hấp, ngừng thở',K]],
[['Opioid – naloxon',['0,04–0,4 mg TM, tăng dần đến 2 mg','Mục tiêu: thở đủ, KHÔNG cần tỉnh hẳn','Tác dụng ngắn hơn opioid → truyền','duy trì, theo dõi ≥6 giờ'],R],['Benzodiazepin',['Hỗ trợ hô hấp là chính','Flumazenil hạn chế: nguy cơ co giật','(dùng benzodiazepin lâu, ngộ độc 3 vòng)'],P],['Chung',['Đường thở, thông khí bóng','Glucose mao mạch','Tìm đồng ngộ độc (paracetamol)'],G]],
'Opioid gây đồng tử co và ức chế hô hấp mạnh; benzodiazepin đơn độc ít ức chế hô hấp nhưng nguy hiểm khi phối hợp. Naloxon chuẩn độ để thở đủ; flumazenil có nguy cơ gây co giật.');

M('ngodocruou','Ngộ độc rượu ethanol – và cảnh giác methanol',[
['Ethanol','Ức chế thần kinh trung ương',O],['Say cấp','Mất điều hòa, nôn, lơ mơ',R],['Biến chứng','Hít sặc, hạ đường huyết, hạ thân nhiệt',D],['Chấn thương bị che lấp','Máu tụ nội sọ',K]],
[['Xử trí ethanol',['Hỗ trợ đường thở, tư thế an toàn','Glucose mao mạch','Thiamin 100–500 mg TM trước glucose','Không cải thiện ý thức → CT sọ'],G],['Methanol (rượu giả)',['Khoảng trống thẩm thấu ↑ rồi toan AG','tăng nặng; nhìn mờ "bão tuyết"','Fomepizol / ethanol, lọc máu sớm','Acid folic'],R],['Cai rượu',['6–24 giờ sau ly rượu cuối','CIWA-Ar; benzodiazepin','Mê sảng run (48–96 giờ) – nguy hiểm'],B]],
'Ngộ độc ethanol ức chế thần kinh trung ương với nguy cơ hít sặc, hạ đường huyết, hạ thân nhiệt và che lấp chấn thương sọ não. Cần cảnh giác ngộ độc methanol (toan chuyển hóa nặng, rối loạn thị giác).');

M('suyhohapcap','Suy hô hấp cấp – típ I và típ II',[
['Típ I: giảm oxy','PaO₂ <60, PaCO₂ bình thường/thấp',B],['Bất xứng V/Q, shunt','Viêm phổi, ARDS, phù phổi',P],['Típ II: tăng CO₂','PaCO₂ >45, pH <7,35',R],['Giảm thông khí','COPD, thần kinh cơ, quá liều',O],
['Thất bại hỗ trợ','Đặt nội khí quản',K]],
[['Oxy liệu pháp',['Mục tiêu SpO₂ 94–98%','COPD / tăng CO₂: 88–92%','Oxy dòng cao qua mũi (HFNC) cho típ I'],G],['Thở máy không xâm nhập',['Đợt cấp COPD pH 7,25–7,35','Phù phổi cấp do tim (CPAP)','Đánh giá lại sau 1–2 giờ'],B],['ARDS – thở máy bảo vệ',['Vt 6 ml/kg cân nặng lý tưởng','Áp lực bình nguyên <30 cmH₂O','PEEP phù hợp; nằm sấp 16 giờ khi','P/F <150'],R]],
'Suy hô hấp típ I (giảm oxy do bất xứng thông khí – tưới máu, shunt) và típ II (tăng CO₂ do giảm thông khí). Lựa chọn oxy liệu pháp, HFNC, thở máy không xâm nhập hoặc thở máy bảo vệ phổi theo cơ chế.');

/* ---- Dị ứng ---- */
M('diungthuoc','Dị ứng thuốc – từ mày đay đến SJS/TEN và phản vệ',[
['Typ I (IgE)','Phút – giờ: mày đay, phản vệ',R],['Typ IV (tế bào T)','Ngày – tuần',O],['Ban dát sẩn','Hay gặp nhất',Y],['DRESS','Sốt, ban, ái toan, tổn thương gan',P],
['SJS / TEN','Bong da, loét niêm mạc',D]],
[['Phản vệ',['Adrenalin 0,5 mg TIÊM BẮP mặt ngoài đùi','(trẻ 0,01 mg/kg), lặp lại sau 5–15 phút','Nằm ngửa, kê chân; dịch TM','Theo dõi phản ứng pha 2'],R],['SJS / TEN',['Ngưng ngay thuốc nghi ngờ','Allopurinol, carbamazepin, sulfonamid,','lamotrigin, nevirapin','Điều trị như bỏng; SCORTEN tiên lượng'],D],['Phòng ngừa',['HLA-B*58:01 trước allopurinol','HLA-B*15:02 trước carbamazepin','(người châu Á)','Ghi rõ thuốc dị ứng vào hồ sơ'],G]],
'Dị ứng thuốc gồm phản ứng tức thì qua IgE (mày đay, phản vệ) và phản ứng muộn qua tế bào T (ban dát sẩn, DRESS, SJS/TEN). Phản vệ: adrenalin tiêm bắp ngay.');

M('mayday','Mày đay',[
['Hoạt hóa dưỡng bào','IgE hoặc không qua IgE',P],['Giải phóng histamin','',O],['Sẩn phù, ngứa','Mỗi sẩn <24 giờ',R],['Phù mạch','Lớp sâu: môi, mi mắt',D]],
[['Phân loại',['Cấp <6 tuần: nhiễm trùng, thuốc, thức ăn','Mạn ≥6 tuần: tự phát (tự miễn) hoặc','do kích thích (lạnh, áp lực, vẽ nổi da)'],G],['Điều trị bậc thang',['Kháng H1 thế hệ 2 liều chuẩn','Không đáp ứng: tăng đến 4 lần liều','Omalizumab','Ciclosporin'],B],['Báo động',['Phù mạch kèm khó thở, khàn → phản vệ','Phù mạch KHÔNG mày đay: nghĩ ƯCMC,','thiếu C1-INH (kháng histamin không hiệu quả)','Mỗi sẩn >24 giờ, để lại thâm → viêm mạch'],R]],
'Dưỡng bào giải phóng histamin gây sẩn phù ngứa thoáng qua (dưới 24 giờ) và có thể phù mạch. Điều trị bậc thang bằng kháng H1 thế hệ 2, tăng liều, rồi omalizumab.');

/* ---- Cơ xương khớp ---- */
M('thoaihoakhop','Thoái hóa khớp',[
['Tuổi, béo phì, chấn thương','Lệch trục',Y],['Tổn thương sụn khớp','Mất cân bằng tổng hợp – thoái biến',O],['Xương dưới sụn','Đặc xương, gai xương',R],['Viêm màng hoạt dịch nhẹ','',P],
['Đau khi vận động','Cứng khớp <30 phút',B]],
[['Chẩn đoán',['Lâm sàng: >45 tuổi, đau khi vận động,','cứng sáng ≤30 phút','X-quang: hẹp khe khớp, gai xương','(không cần cho chẩn đoán)'],G],['Điều trị',['Giảm cân, tập cơ tứ đầu – quan trọng nhất','NSAID bôi (gối, tay)','NSAID uống ngắn ngày; duloxetin','Tiêm corticoid nội khớp khi đợt viêm'],B],['Phẫu thuật',['Thay khớp khi đau nặng, mất chức năng','dù điều trị nội tối ưu'],R]],
'Thoái hóa khớp là tổn thương sụn khớp do mất cân bằng tổng hợp – thoái biến, kèm thay đổi xương dưới sụn và gai xương. Giảm cân và tập luyện là nền tảng điều trị.');

M('gut','Bệnh gút',[
['Acid uric máu tăng','Thải kém (90%) / sản xuất nhiều',Y],['Tinh thể urat lắng đọng','',O],['Viêm cấp','Inflammasome NLRP3, IL-1β',R],['Cơn gút','Ngón cái, sưng nóng đỏ dữ dội',D],
['Gút mạn','Hạt tô phi, sỏi urat, bệnh thận',K]],
[['Chẩn đoán',['Tinh thể hình kim, lưỡng chiết âm','Acid uric trong cơn có thể bình thường','Siêu âm: dấu đường đôi'],G],['Cơn cấp (trong 24 giờ)',['Colchicin 1 mg + 0,5 mg sau 1 giờ','NSAID hoặc prednisolon 30–35 mg','× 5 ngày','Không ngưng thuốc hạ urat đang dùng'],R],['Hạ acid uric',['Chỉ định: ≥2 cơn/năm, hạt tô phi, sỏi','Allopurinol bắt đầu 100 mg, tăng dần','Mục tiêu <360 µmol/L (<300 nếu tô phi)','Colchicin dự phòng 3–6 tháng'],B]],
'Acid uric máu tăng tạo tinh thể urat lắng đọng, kích hoạt inflammasome gây cơn viêm cấp. Điều trị cơn cấp bằng colchicin, NSAID hoặc corticoid; điều trị hạ urat theo mục tiêu.');

M('vkdt','Viêm khớp dạng thấp',[
['Yếu tố di truyền','HLA-DR4, hút thuốc',Y],['Tự kháng thể','RF, anti-CCP',P],['Viêm màng hoạt dịch','TNF, IL-6',R],['Màng máu (pannus)','Ăn mòn sụn – xương',D],
['Biến dạng khớp','Cổ cò, lệch trụ',K],['Ngoài khớp','Phổi kẽ, tim mạch, thiếu máu',B]],
[['Tiêu chuẩn ACR/EULAR 2010 (≥6/10)',['Số – loại khớp (khớp nhỏ điểm cao)','RF / anti-CCP','CRP / máu lắng','Thời gian ≥6 tuần'],G],['Điều trị (treat-to-target)',['Methotrexat là nền tảng (+ acid folic)','Corticoid ngắn hạn làm cầu nối','Chưa đạt sau 3–6 tháng: sinh học','(anti-TNF, tocilizumab) hoặc JAK'],B],['Trước thuốc sinh học',['Tầm soát lao tiềm ẩn (IGRA)','HBV, HCV','Tiêm vaccine (không vaccine sống)'],R]],
'Viêm khớp dạng thấp là viêm màng hoạt dịch tự miễn, tạo màng máu ăn mòn sụn và xương gây biến dạng khớp. Methotrexat là nền tảng; điều trị theo mục tiêu.');

M('daulung','Đau thắt lưng – sàng lọc dấu hiệu báo động',[
['Cơ học không đặc hiệu','~90%',G],['Rễ thần kinh','Thoát vị đĩa đệm – đau lan theo rễ',B],['Hẹp ống sống','Đau cách hồi thần kinh',P],['Nguy hiểm','Nhiễm trùng, ung thư, gãy, đuôi ngựa',R]],
[['Dấu hiệu báo động',['Bí tiểu, tê vùng yên ngựa → MRI cấp','Sốt, tiêm chích, ung thư, sụt cân','Chấn thương, loãng xương, corticoid','Đau về đêm, liệt tiến triển'],R],['Không báo động',['Không chụp phim trong 6 tuần đầu','Vận động sớm, tránh nằm nghỉ','NSAID ngắn ngày, nhiệt','Vật lý trị liệu'],G],['Đau rễ',['Phần lớn cải thiện trong 6–12 tuần','Gabapentinoid ít hiệu quả','Phẫu thuật: liệt tiến triển, đau','kháng trị'],B]],
'Phần lớn đau thắt lưng là cơ học không đặc hiệu, tự cải thiện. Nhiệm vụ chính là sàng lọc dấu hiệu báo động như hội chứng đuôi ngựa, nhiễm trùng, ung thư, gãy xương.');

/* ---- Truyền nhiễm ---- */
M('cum','Cúm',[
['Virus cúm A/B','Giọt bắn',Y],['Nhân lên ở biểu mô hô hấp','Ủ bệnh 1–4 ngày',O],['Khởi phát đột ngột','Sốt cao, đau cơ, ho',R],['Biến chứng','Viêm phổi do virus, bội nhiễm tụ cầu',D]],
[['Nhóm nguy cơ cao',['≥65 tuổi, có thai, trẻ <5 tuổi','Bệnh mạn tính, suy giảm miễn dịch','Béo phì nặng'],G],['Oseltamivir',['75 mg × 2 lần/ngày × 5 ngày','Bắt đầu trong 48 giờ (nặng / nguy cơ cao:','dùng bất kể thời điểm)','Chỉnh liều khi suy thận'],B],['Phòng',['Vaccine cúm hằng năm','Dự phòng sau phơi nhiễm cho nguy cơ cao'],R]],
'Virus cúm nhân lên ở biểu mô hô hấp, gây sốt cao đột ngột, đau cơ, ho; biến chứng nặng là viêm phổi. Oseltamivir cho nhóm nguy cơ cao hoặc bệnh nặng; tiêm vaccine hằng năm.');

M('covid','COVID-19',[
['SARS-CoV-2','Gắn ACE2',Y],['Pha virus','Tuần đầu',O],['Pha viêm','Ngày 7–10: giảm oxy',R],['Viêm phổi, ARDS','Huyết khối',D]],
[['Pha virus – nguy cơ cao',['Nirmatrelvir/ritonavir trong 5 ngày','(chú ý tương tác thuốc)','Remdesivir 3 ngày'],B],['Cần oxy (pha viêm)',['Dexamethason 6 mg × 10 ngày','+ tocilizumab / baricitinib khi nặng','Heparin dự phòng; nằm sấp tỉnh'],R],['KHÔNG',['Corticoid khi không cần oxy','Kháng sinh thường quy','Ivermectin, hydroxychloroquin'],K]],
'COVID-19 gồm pha virus (tuần đầu, dùng kháng virus cho nhóm nguy cơ cao) và pha viêm (giảm oxy, dùng dexamethason và thuốc điều hòa miễn dịch).');

M('laongoaiphoi','Lao ngoài phổi',[
['Lan theo đường máu','Bạch huyết',Y],['Lao hạch','Hay gặp nhất – cổ',O],['Lao màng phổi','Dịch lympho, ADA ↑',B],['Lao màng não','Nặng nhất',D],
['Lao xương – cột sống','Pott',P],['Lao phúc mạc, màng ngoài tim','',R]],
[['Chẩn đoán',['Bệnh phẩm tại chỗ: Xpert, nuôi cấy','Sinh thiết: u hạt bã đậu','ADA dịch màng (>40 U/L)','Luôn tìm lao phổi kèm, xét nghiệm HIV'],G],['Điều trị',['2RHZE/4RH cho phần lớn','Lao màng não, xương khớp: 12 tháng','(2RHZE/10RH)'],B],['Corticoid kèm',['Lao màng não (dexamethason)','Lao màng ngoài tim (cân nhắc)'],R]],
'Lao ngoài phổi lan theo đường máu và bạch huyết, hay gặp nhất là lao hạch và màng phổi; nặng nhất là lao màng não. Lao màng não và xương khớp điều trị 12 tháng kèm corticoid khi có chỉ định.');

M('hivaids','Nhiễm HIV/AIDS',[
['Lây truyền','Tình dục, máu, mẹ – con',Y],['Nhiễm CD4','Virus nhân lên',O],['Nhiễm cấp','Hội chứng giống cúm',R],['Giai đoạn tiềm ẩn','CD4 giảm dần',P],
['AIDS','CD4 <200 – nhiễm trùng cơ hội',D]],
[['Điều trị ARV',['Bắt đầu NGAY khi chẩn đoán','TLD: tenofovir + lamivudin + dolutegravir','Mục tiêu tải lượng virus không phát','hiện (K=K: không lây)'],G],['Dự phòng nhiễm trùng cơ hội',['CD4 <200: cotrimoxazol (PCP)','CD4 <100: sàng lọc CrAg (cryptococcus)','INH dự phòng lao','Lao màng não / cryptococcus:','trì hoãn ARV'],R],['Dự phòng',['PrEP cho người nguy cơ cao','PEP trong 72 giờ sau phơi nhiễm','Bao cao su, điều trị mẹ – con'],B]],
'HIV nhiễm tế bào CD4 và làm giảm dần CD4; khi dưới 200 tế bào/µL xuất hiện nhiễm trùng cơ hội (AIDS). Bắt đầu ARV ngay khi chẩn đoán, dự phòng nhiễm trùng cơ hội theo CD4.');

M('sxhnl','Sốt xuất huyết Dengue ở người lớn',[
['Giai đoạn sốt','Ngày 1–3: NS1 (+)',O],['Giai đoạn nguy hiểm','Ngày 3–7: thoát huyết tương',R],['Dấu hiệu cảnh báo','Đau bụng, nôn nhiều, Hct ↑ + TC ↓',D],['Sốc Dengue','HA kẹt, chi lạnh',K],
['Giai đoạn hồi phục','Tái hấp thu dịch – nguy cơ quá tải',B]],
[['Phân độ (Bộ Y tế 2023)',['Dengue; có dấu hiệu cảnh báo;','Dengue nặng (sốc, xuất huyết nặng,','suy tạng)','Theo dõi Hct, tiểu cầu hằng ngày'],G],['Bù dịch',['Cảnh báo: Ringer lactat 5–7 ml/kg/giờ','Sốc: 15–20 ml/kg/giờ, đánh giá lại','Không cải thiện → cao phân tử','Giảm dần khi Hct giảm, huyết động ổn'],R],['Tránh',['Aspirin, NSAID, tiêm bắp','Corticoid','Truyền tiểu cầu khi không xuất huyết','Bù dịch quá mức ở giai đoạn hồi phục'],B]],
'Sốt xuất huyết Dengue có 3 giai đoạn: sốt, nguy hiểm (thoát huyết tương ngày 3–7) và hồi phục. Nhận diện dấu hiệu cảnh báo, bù dịch theo Hct và huyết động, tránh quá tải ở giai đoạn hồi phục.');
})();
