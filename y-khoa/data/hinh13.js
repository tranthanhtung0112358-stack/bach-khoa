/* Hình đợt 13 – Nội khoa thường gặp (tim mạch, hô hấp, nội tiết, gan, thận, thần kinh) */
(function(){
const {M}=window.YK_MECH;

M('tha','Tăng huyết áp – cơ chế và tổn thương cơ quan đích',[
['Yếu tố nguy cơ','Muối, béo phì, rượu, di truyền, tuổi','#7d6608'],['Giao cảm – RAA ↑','Co mạch, giữ muối nước','#d35400'],['Tăng sức cản ngoại vi','Tái cấu trúc thành mạch','#c0392b'],['Tim','Phì đại thất trái → suy tim, NMCT','#922b21'],
['Não','Đột quỵ, sa sút trí tuệ','#8e44ad'],['Thận','Albumin niệu → bệnh thận mạn','#2471a3'],['Mắt – mạch máu','Bệnh võng mạc, phình – bóc tách ĐMC','#1f618d']],
[['Chẩn đoán (ESC 2024)',['HA phòng khám ≥140/90 (lặp lại)','Holter HA 24 giờ ≥130/80; tại nhà ≥135/85','Tìm THA thứ phát: trẻ <40 tuổi, kháng trị,','hạ K (cường aldosteron)'],'#0f5c5a'],['Điều trị',['Mục tiêu tâm thu 120–129 nếu dung nạp','Khởi đầu phối hợp liều thấp: ƯCMC/ƯCTT','+ chẹn kênh calci ± lợi tiểu thiazid-like','Kháng trị: thêm spironolacton'],'#2471a3'],['Cấp cứu THA',['HA ≥180/110 + tổn thương cơ quan đích','Giảm ≤25% MAP trong giờ đầu','(trừ bóc tách ĐMC: <120 trong 20 phút)'],'#c0392b']],
'Tăng huyết áp do tương tác yếu tố nguy cơ, hệ giao cảm và RAA, dẫn đến tổn thương cơ quan đích ở tim, não, thận, mắt và mạch máu; kèm tiêu chuẩn chẩn đoán và nguyên tắc điều trị.');

M('stemi','Nhồi máu cơ tim cấp ST chênh lên – thời gian là cơ tim',[
['Vỡ mảng xơ vữa','Hoạt hóa tiểu cầu','#c0392b'],['Huyết khối tắc hoàn toàn','ĐM vành thủ phạm','#922b21'],['Thiếu máu xuyên thành','ST chênh lên','#d35400'],['Hoại tử lan dần','Từ dưới nội tâm mạc ra ngoài','#8e44ad'],
['Biến chứng sớm','Rung thất, sốc tim, block AV','#c0392b'],['Biến chứng cơ học','Vỡ thành tự do, vỡ vách, hở hai lá cấp','#922b21'],['Tái cấu trúc','Suy tim, phình thất','#2471a3']],
[['Chẩn đoán',['Đau ngực >20 phút + ST chênh lên ≥1 mm','ở 2 chuyển đạo liên tiếp (V2–V3:','≥2 mm nam, ≥1,5 mm nữ) hoặc block','nhánh trái mới; troponin không chờ'],'#0f5c5a'],['Tái tưới máu',['PCI tiên phát nếu cửa – bóng ≤120 phút','từ chẩn đoán (lý tưởng ≤90 phút)','Không kịp: tiêu sợi huyết trong 10 phút','(tenecteplase) rồi chuyển PCI'],'#c0392b'],['Thuốc',['Aspirin 150–300 mg nhai','+ ticagrelor 180 mg / clopidogrel 600 mg','Heparin không phân đoạn khi PCI','Statin liều cao; O₂ chỉ khi SpO₂ <90%'],'#2471a3']],
'Nhồi máu cơ tim ST chênh lên do huyết khối tắc hoàn toàn động mạch vành; hoại tử lan dần theo thời gian. Tái tưới máu sớm bằng PCI tiên phát hoặc tiêu sợi huyết quyết định tiên lượng.');

M('suytim','Suy tim – vòng xoắn bệnh lý và trụ cột điều trị',[
['Tổn thương cơ tim','NMCT, THA, bệnh van, bệnh cơ tim','#c0392b'],['Cung lượng tim ↓','Giảm tưới máu','#d35400'],['Giao cảm, RAA, ADH ↑','Hoạt hóa thần kinh – thể dịch','#d35400'],['Giữ muối nước, co mạch','Tiền gánh, hậu gánh ↑','#8e44ad'],
['Tái cấu trúc thất','Xơ hóa, giãn thất','#8e44ad'],['Sung huyết','Phổi: khó thở; ngoại vi: phù','#2471a3'],['Suy tim tiến triển','Vòng xoắn bệnh lý','#922b21']],
[['Phân loại theo EF',['HFrEF: EF ≤40%','HFmrEF: 41–49%','HFpEF: ≥50% + bằng chứng cấu trúc /','NT-proBNP tăng'],'#0f5c5a'],['4 trụ cột HFrEF',['ARNI (sacubitril/valsartan) / ƯCMC','Chẹn beta (bisoprolol, carvedilol,','metoprolol succinat)','MRA (spironolacton) + SGLT2i'],'#2471a3'],['Suy tim cấp',['Ướt – ấm: lợi tiểu TM ± giãn mạch','Ướt – lạnh: vận mạch / tăng co bóp','Furosemid TM ≥ 1–2,5 lần liều uống','Thở CPAP nếu phù phổi'],'#c0392b']],
'Tổn thương cơ tim làm giảm cung lượng, hoạt hóa giao cảm và hệ RAA gây giữ muối nước, tái cấu trúc thất và sung huyết – vòng xoắn bệnh lý. Bốn trụ cột điều trị HFrEF chặn các khâu của vòng xoắn này.');

M('rungnhi','Rung nhĩ – cơ chế, nguy cơ đột quỵ và chiến lược điều trị',[
['Nền tảng nhĩ','Giãn nhĩ, xơ hóa (THA, van, tuổi)','#7d6608'],['Ổ ngoại vị','Tĩnh mạch phổi','#d35400'],['Vòng vào lại nhiều nơi','Nhĩ co bóp hỗn loạn','#c0392b'],['Ứ máu tiểu nhĩ trái','Huyết khối','#922b21'],
['Thuyên tắc','Đột quỵ (gấp 5 lần)','#8e44ad'],['Tần số thất nhanh','Suy tim, bệnh cơ tim do nhịp nhanh','#2471a3']],
[['Chống đông – CHA₂DS₂-VA',['Suy tim, THA, Tuổi ≥75 (2), ĐTĐ,','Đột quỵ/TIA (2), bệnh Mạch, tuổi 65–74','≥2 điểm: chống đông; 1: cân nhắc','Ưu tiên DOAC (trừ hẹp hai lá, van cơ học)'],'#c0392b'],['Kiểm soát tần số',['Mục tiêu <110 lần/phút lúc nghỉ','Chẹn beta, diltiazem (EF >40%)','Digoxin, amiodaron khi suy tim nặng'],'#2471a3'],['Kiểm soát nhịp',['Sốc điện nếu huyết động không ổn','Rung nhĩ <48 giờ hoặc đã chống đông','≥3 tuần → chuyển nhịp','Triệt đốt cô lập tĩnh mạch phổi'],'#0f5c5a']],
'Rung nhĩ hình thành trên nền nhĩ giãn – xơ hóa với ổ ngoại vị từ tĩnh mạch phổi; ứ máu tiểu nhĩ trái gây huyết khối và đột quỵ. Điều trị gồm chống đông theo nguy cơ, kiểm soát tần số và kiểm soát nhịp.');

M('copd','COPD – từ phơi nhiễm đến căng phồng phổi và đợt cấp',[
['Khói thuốc, khói bếp','Bụi nghề nghiệp','#7d6608'],['Viêm mạn đường thở','Bạch cầu đa nhân, đại thực bào','#d35400'],['Viêm tiểu phế quản','Tắc nghẽn, tăng tiết nhầy','#c0392b'],['Khí phế thũng','Phá hủy vách phế nang','#8e44ad'],
['Bẫy khí – căng phồng','Khó thở gắng sức','#2471a3'],['Đợt cấp','Nhiễm trùng, ô nhiễm','#922b21'],['Tâm phế mạn','Tăng áp phổi, suy tim phải','#1f2a2e']],
[['Chẩn đoán',['FEV1/FVC <0,7 sau giãn phế quản','GOLD 1–4 theo FEV1 % dự đoán','Nhóm A – B – E theo triệu chứng','(mMRC, CAT) và đợt cấp'],'#0f5c5a'],['Điều trị ổn định',['Bỏ thuốc lá, vaccine, phục hồi chức năng','LAMA + LABA là nền tảng','Thêm ICS nếu bạch cầu ái toan ≥300','và có đợt cấp'],'#2471a3'],['Đợt cấp',['SABA ± SAMA khí dung','Prednisolon 40 mg × 5 ngày','Kháng sinh nếu đờm mủ','Thở máy không xâm nhập khi pH <7,35'],'#c0392b']],
'COPD do phơi nhiễm khói bụi kéo dài gây viêm mạn đường thở và khí phế thũng, dẫn đến bẫy khí, căng phồng phổi, đợt cấp và tâm phế mạn. Chẩn đoán bằng hô hấp ký: FEV1/FVC <0,7 sau giãn phế quản.');

M('hen','Hen phế quản – viêm đường thở và co thắt hồi phục',[
['Dị nguyên, nhiễm virus','Gắng sức, lạnh, NSAID','#7d6608'],['Viêm type 2','Th2, IL-4/5/13, ái toan','#d35400'],['Co thắt phế quản','Phù niêm mạc, tăng tiết nhầy','#c0392b'],['Tắc nghẽn hồi phục','Khò khè, khó thở về đêm','#8e44ad'],
['Tái cấu trúc','Hen mạn khó kiểm soát','#2471a3'],['Cơn hen nặng','Phổi im lặng, PaCO₂ bình thường/tăng','#922b21']],
[['Chẩn đoán',['Triệu chứng thay đổi theo thời gian','FEV1 tăng ≥12% và ≥200 ml sau','giãn phế quản','Dao động PEF >10%'],'#0f5c5a'],['GINA 2024 – nền tảng',['KHÔNG dùng SABA đơn độc','Bậc 1–2: ICS-formoterol khi cần','Bậc 3–5: ICS-formoterol duy trì và','cắt cơn (MART); sinh học ở bậc 5'],'#2471a3'],['Cơn hen cấp',['Salbutamol khí dung lặp lại','+ ipratropium nếu nặng','Corticoid toàn thân sớm','MgSO₄ 2 g TM nếu đe dọa tính mạng'],'#c0392b']],
'Hen là viêm mạn đường thở (chủ yếu type 2) với co thắt phế quản hồi phục. GINA khuyến cáo không dùng SABA đơn độc; ICS-formoterol là nền tảng cả duy trì lẫn cắt cơn.');

M('vpcd','Viêm phổi mắc phải cộng đồng – đánh giá mức độ và kháng sinh',[
['Hít vi khuẩn','Phế cầu, H. influenzae, không điển hình','#c0392b'],['Viêm phế nang','Dịch tiết lấp đầy phế nang','#d35400'],['Đông đặc phổi','Ran nổ, tiếng thổi ống','#8e44ad'],['Giảm oxy máu','Shunt trong vùng đông đặc','#2471a3'],
['Biến chứng','Tràn dịch – mủ màng phổi, áp xe, sepsis','#922b21']],
[['Mức độ – CURB-65',['Lú lẫn, Ure >7 mmol/L, Thở ≥30,','HA <90/60, tuổi ≥65','0–1: ngoại trú; 2: nhập viện;','≥3: nặng – cân nhắc ICU'],'#0f5c5a'],['Kháng sinh (ATS/IDSA)',['Ngoại trú khỏe: amoxicillin','Có bệnh nền: amox-clav + macrolid','Nội trú: β-lactam + macrolid','hoặc quinolon hô hấp'],'#2471a3'],['Lưu ý Việt Nam',['Melioidosis ở người ĐTĐ: ceftazidim/','meropenem','Luôn nghĩ lao nếu kéo dài','Tụ cầu sau cúm: tạo hang'],'#c0392b']],
'Viêm phổi cộng đồng: vi khuẩn gây viêm và lấp đầy phế nang, tạo đông đặc và giảm oxy máu. Thang CURB-65 giúp quyết định nơi điều trị; chọn kháng sinh theo mức độ và yếu tố nguy cơ.',5);

M('dtd','Đái tháo đường típ 2 – kháng insulin và suy tế bào beta',[
['Béo phì, ít vận động','Di truyền','#7d6608'],['Kháng insulin','Cơ, gan, mỡ','#d35400'],['Tăng tiết bù','Tế bào beta quá tải','#d35400'],['Suy tế bào beta','Glucotoxicity, lipotoxicity','#c0392b'],
['Tăng đường huyết','Gan tăng tân tạo đường','#c0392b'],['Biến chứng mạch nhỏ','Võng mạc, thận, thần kinh','#8e44ad'],['Biến chứng mạch lớn','Mạch vành, não, ngoại biên','#922b21']],
[['Chẩn đoán (ADA)',['Glucose đói ≥7,0 mmol/L','HbA1c ≥6,5%','Glucose 2 giờ NPDN ≥11,1','Ngẫu nhiên ≥11,1 + triệu chứng'],'#0f5c5a'],['Điều trị (ADA 2025)',['Có bệnh tim mạch / thận / suy tim:','SGLT2i hoặc GLP-1 RA bất kể HbA1c','Metformin nền tảng nếu không CCĐ','Mục tiêu HbA1c <7% (cá thể hóa)'],'#2471a3'],['Theo dõi hằng năm',['Albumin niệu, eGFR, soi đáy mắt','Khám bàn chân (monofilament)','Lipid – statin cho hầu hết người','≥40 tuổi'],'#c0392b']],
'Đái tháo đường típ 2: kháng insulin ở cơ, gan, mô mỡ kèm suy dần tế bào beta, dẫn đến tăng đường huyết và biến chứng mạch nhỏ, mạch lớn. SGLT2i hoặc GLP-1 RA được ưu tiên khi có bệnh tim mạch, thận.');

M('dka','Nhiễm toan ceton do đái tháo đường (DKA)',[
['Thiếu insulin tuyệt đối','+ hormon đối kháng ↑','#c0392b'],['Tăng đường huyết','Lợi niệu thẩm thấu → mất nước','#d35400'],['Phân giải mỡ','Acid béo tự do → gan','#d35400'],['Thể ceton','β-hydroxybutyrat, acetoacetat','#8e44ad'],
['Toan AG tăng','Thở Kussmaul, nôn, đau bụng','#922b21'],['Mất K⁺ toàn cơ thể','Dù K⁺ máu bình thường / cao','#2471a3']],
[['Chẩn đoán',['Glucose >11 mmol/L (hoặc ĐTĐ đã biết)','Ceton máu ≥3 mmol/L / niệu ≥2+','pH <7,3 hoặc HCO₃⁻ <15','Tìm yếu tố khởi phát: nhiễm trùng, bỏ insulin'],'#0f5c5a'],['Điều trị theo thứ tự',['1. Dịch: NaCl 0,9% 1 L giờ đầu','2. Kali: K <3,5 → bù TRƯỚC insulin','3. Insulin TM 0,1 UI/kg/giờ','4. Glucose <14: thêm glucose 10%'],'#c0392b'],['Hết DKA và chuyển tiếp',['Ceton <0,6, pH >7,3','Tiêm insulin dưới da 1–2 giờ TRƯỚC','khi ngừng truyền','Biến chứng: phù não (trẻ em), hạ K'],'#2471a3']],
'Thiếu insulin gây tăng đường huyết và lợi niệu thẩm thấu (mất nước), phân giải mỡ tạo thể ceton gây toan chuyển hóa; kali toàn cơ thể thiếu dù kali máu có thể cao. Điều trị: dịch, kali, insulin theo đúng thứ tự.');

M('xogan','Xơ gan – tăng áp cửa và các biến chứng',[
['Nguyên nhân','HBV, HCV, rượu, MASLD','#7d6608'],['Viêm hoại tử mạn','Tế bào hình sao hoạt hóa','#d35400'],['Xơ hóa – nốt tân tạo','Cấu trúc gan đảo lộn','#c0392b'],['Tăng áp lực TM cửa','HVPG ≥10 mmHg','#922b21'],
['Giãn TM thực quản','Xuất huyết tiêu hóa','#c0392b'],['Cổ trướng','Viêm phúc mạc tự phát, HC gan thận','#2471a3'],['Suy chức năng gan','Vàng da, INR ↑, bệnh não gan','#8e44ad'],['Ung thư gan','Siêu âm ± AFP mỗi 6 tháng','#1f2a2e']],
[['Đánh giá',['Child–Pugh A/B/C; MELD-Na','Fibroscan, APRI, FIB-4','Nội soi tầm soát giãn TM thực quản'],'#0f5c5a'],['Phòng ngừa',['Chẹn beta không chọn lọc (carvedilol)','Điều trị nguyên nhân (kháng virus, cai rượu)','Cổ trướng: hạn chế muối, spironolacton','+ furosemid'],'#2471a3'],['Cấp cứu',['XHTH: terlipressin + KS + nội soi thắt','VPMNKTP: BC đa nhân ≥250 → cefotaxim','+ albumin','Bệnh não gan: lactulose + rifaximin'],'#c0392b']],
'Viêm hoại tử gan mạn dẫn đến xơ hóa và nốt tân tạo, gây tăng áp lực tĩnh mạch cửa (giãn tĩnh mạch thực quản, cổ trướng), suy chức năng gan và nguy cơ ung thư gan.');

M('ckd','Bệnh thận mạn – tiến triển và biến chứng',[
['Nguyên nhân','ĐTĐ, THA, viêm cầu thận, sỏi','#7d6608'],['Mất nephron','Nephron còn lại tăng lọc','#d35400'],['Tăng áp cầu thận','Protein niệu, xơ hóa','#c0392b'],['MLCT giảm dần','Vòng xoắn tiến triển','#922b21'],
['Thiếu máu','Giảm EPO','#8e44ad'],['Rối loạn khoáng – xương','Phospho ↑, Ca ↓, PTH ↑','#8e44ad'],['Toan, tăng K⁺, quá tải','Tim mạch – tử vong hàng đầu','#2471a3'],['Suy thận giai đoạn cuối','Lọc máu / ghép thận','#1f2a2e']],
[['Phân loại KDIGO',['G1 ≥90 · G2 60–89 · G3a 45–59','G3b 30–44 · G4 15–29 · G5 <15','A1 <3 · A2 3–30 · A3 >30 mg/mmol','(ACR) – kéo dài >3 tháng'],'#0f5c5a'],['Làm chậm tiến triển',['ƯCMC/ƯCTT liều tối đa dung nạp','SGLT2i (eGFR ≥20)','Finerenon (ĐTĐ + albumin niệu)','HA <120–130, tránh NSAID, cản quang'],'#2471a3'],['Chỉ định lọc máu',['Hội chứng ure (viêm MNT, bệnh não)','K⁺, toan, quá tải dịch kháng trị','Suy dinh dưỡng; thường eGFR <10','Chuẩn bị FAV sớm (G4)'],'#c0392b']],
'Mất nephron làm các nephron còn lại tăng lọc, gây xơ hóa và giảm MLCT tiến triển; kèm biến chứng thiếu máu, rối loạn khoáng – xương, toan, tăng kali và tim mạch. SGLT2i và ức chế RAA làm chậm tiến triển.');

M('dqtmn','Đột quỵ thiếu máu não cấp – vùng tranh tối tranh sáng',[
['Tắc mạch','Huyết khối tại chỗ / thuyên tắc từ tim','#c0392b'],['Lõi nhồi máu','Chết tế bào không hồi phục','#922b21'],['Vùng tranh tối','Còn cứu được nếu tái thông','#d35400'],['1,9 triệu neuron/phút','"Thời gian là não"','#8e44ad'],
['Phù não','Nhồi máu ác tính MCA (ngày 2–5)','#2471a3'],['Chuyển dạng xuất huyết','Sau tái thông','#1f2a2e']],
[['Đánh giá cấp',['FAST / BE-FAST; NIHSS','Glucose mao mạch ngay','CT không cản quang loại trừ xuất huyết','CTA: tắc mạch lớn → lấy huyết khối'],'#0f5c5a'],['Tái tưới máu',['Alteplase 0,9 mg/kg (tối đa 90) ≤4,5 giờ','hoặc tenecteplase 0,25 mg/kg','Lấy huyết khối cơ học ≤6 giờ; đến 24 giờ','nếu còn vùng tranh tối trên hình ảnh'],'#c0392b'],['Trước – sau tiêu sợi huyết',['HA <185/110 trước, <180/105 sau 24 giờ','Không kháng tiểu cầu 24 giờ đầu','Không tiêu huyết khối: aspirin trong 48 giờ','Minor stroke: DAPT 21 ngày'],'#2471a3']],
'Tắc mạch tạo lõi nhồi máu không hồi phục bao quanh bởi vùng tranh tối tranh sáng còn cứu được. Tiêu sợi huyết trong 4,5 giờ và lấy huyết khối cơ học cho tắc mạch lớn giúp cứu vùng này.');

M('xhn','Xuất huyết não nhu mô – khối máu tụ lan rộng',[
['Vỡ mạch nhỏ','THA (hạch nền, đồi thị, cầu não)','#c0392b'],['Khối máu tụ','Choán chỗ','#922b21'],['Lan rộng 3–6 giờ đầu','~1/3 bệnh nhân','#d35400'],['Phù quanh ổ máu tụ','Độc tính thrombin, Hb','#8e44ad'],
['Tăng áp lực nội sọ','Thoát vị não','#2471a3'],['Tràn máu não thất','Não úng thủy','#1f2a2e']],
[['Phân biệt nguyên nhân',['Vị trí sâu + THA: bệnh mạch nhỏ','Thùy não ở người già: amyloid','Người trẻ: dị dạng mạch – CTA','Thuốc chống đông'],'#0f5c5a'],['Hạn chế lan rộng',['Hạ HA tâm thu về 140 (130–150)','sớm, êm (tránh giảm >70 mmHg)','Đảo ngược chống đông: vitamin K +','PCC (warfarin); idarucizumab, andexanet'],'#c0392b'],['Ngoại khoa',['Xuất huyết tiểu não >3 cm / chèn','não thất IV → mổ lấy máu tụ','Dẫn lưu não thất khi não úng thủy','ICH score: tiên lượng tử vong'],'#2471a3']],
'Vỡ mạch nhỏ tạo khối máu tụ, có thể lan rộng trong vài giờ đầu, gây phù quanh ổ và tăng áp lực nội sọ. Hạ huyết áp sớm và đảo ngược chống đông giúp hạn chế lan rộng.');

M('tacmachphoi','Thuyên tắc phổi – từ huyết khối TM sâu đến suy thất phải',[
['Tam chứng Virchow','Ứ trệ, tổn thương nội mô, tăng đông','#7d6608'],['Huyết khối TM sâu','Chi dưới, chậu','#d35400'],['Cục máu trôi','Tắc ĐM phổi','#c0392b'],['Sức cản phổi ↑','Khoảng chết tăng, giảm O₂','#8e44ad'],
['Thất phải giãn','Vách liên thất đẩy sang trái','#922b21'],['Cung lượng tim ↓','Tụt HA, sốc, ngừng tim','#1f2a2e']],
[['Chẩn đoán',['Wells / Geneva → khả năng lâm sàng','Thấp: D-dimer (hiệu chỉnh tuổi);','PERC loại trừ','Cao: CTPA ngay; không vận chuyển','được: siêu âm tim thất phải giãn'],'#0f5c5a'],['Phân tầng (ESC)',['Nguy cơ cao: tụt HA / sốc','Trung bình: sPESI ≥1, thất phải giãn,','troponin tăng','Thấp: sPESI 0 – có thể điều trị ngoại trú'],'#2471a3'],['Điều trị',['Nguy cơ cao: tiêu sợi huyết toàn thân','(alteplase 100 mg/2 giờ)','Còn lại: heparin TLPT / DOAC','Thời gian chống đông ≥3 tháng'],'#c0392b']],
'Huyết khối tĩnh mạch sâu (theo tam chứng Virchow) trôi lên gây tắc động mạch phổi, tăng sức cản phổi, giãn thất phải và giảm cung lượng tim. Phân tầng nguy cơ quyết định tiêu sợi huyết hay chỉ chống đông.');

M('nsteacs','Hội chứng vành cấp không ST chênh lên',[
['Mảng xơ vữa nứt','Huyết khối KHÔNG tắc hoàn toàn','#c0392b'],['Thiếu máu dưới NTM','ST chênh xuống, T âm','#d35400'],['Troponin tăng → NSTEMI','Không tăng → đau thắt ngực không ổn định','#8e44ad'],['Phân tầng nguy cơ','GRACE, đáp ứng điều trị','#2471a3']],
[['Thuật toán troponin hs 0/1 giờ',['Loại trừ: troponin rất thấp lúc 0 giờ','hoặc thấp + không tăng ở 1 giờ','Xác nhận: tăng cao hoặc tăng rõ ở 1 giờ'],'#0f5c5a'],['Thời điểm chụp vành',['Ngay (<2 giờ): huyết động không ổn,','đau ngực kháng trị, loạn nhịp nguy hiểm','Sớm (<24 giờ): NSTEMI xác định, GRACE >140','Chọn lọc: nguy cơ thấp'],'#c0392b'],['Thuốc',['Aspirin + ức chế P2Y12','Fondaparinux / heparin','Chẹn beta, nitrat, statin liều cao','DAPT 12 tháng sau PCI'],'#2471a3']],
'Hội chứng vành cấp không ST chênh lên do huyết khối không tắc hoàn toàn gây thiếu máu dưới nội tâm mạc; troponin phân biệt NSTEMI với đau thắt ngực không ổn định. Nguy cơ quyết định thời điểm chụp mạch vành.');

M('vanhman','Hội chứng vành mạn – mất cân bằng cung – cầu O₂',[
['Mảng xơ vữa ổn định','Hẹp ≥70% đường kính','#c0392b'],['Gắng sức','Nhu cầu O₂ cơ tim ↑','#d35400'],['Cung cấp không đủ','Thiếu máu cục bộ','#8e44ad'],['Đau thắt ngực','Giảm khi nghỉ / nitrat','#2471a3']],
[['Chẩn đoán',['Đau ngực điển hình: 3 tiêu chí (sau ức,','do gắng sức, giảm khi nghỉ / nitrat)','Khả năng trung bình: CCTA','Hoặc nghiệm pháp gắng sức hình ảnh'],'#0f5c5a'],['Giảm triệu chứng',['Chẹn beta / chẹn kênh calci (đầu tay)','Nitrat tác dụng ngắn cắt cơn','Ivabradin, ranolazin, nitrat kéo dài'],'#2471a3'],['Phòng biến cố',['Aspirin 75–100 mg; statin, LDL <1,4','Ức chế RAA nếu THA, ĐTĐ, suy tim','Tái thông: hẹp thân chung, 3 nhánh,','triệu chứng kháng trị'],'#c0392b']],
'Mảng xơ vữa ổn định gây hẹp lòng mạch; khi gắng sức nhu cầu oxy tăng vượt cung cấp gây đau thắt ngực. Điều trị nhằm giảm triệu chứng và phòng biến cố tim mạch.');

M('hephaila','Hẹp van hai lá hậu thấp – huyết động và biến chứng',[
['Thấp tim','Viêm họng liên cầu nhóm A','#7d6608'],['Dày dính mép van','Diện tích van <1,5 cm²','#c0392b'],['Áp lực nhĩ trái ↑','Nhĩ trái giãn','#d35400'],['Tăng áp phổi','Khó thở, ho ra máu','#8e44ad'],
['Rung nhĩ','Mất nhát bóp nhĩ → mất bù','#922b21'],['Huyết khối nhĩ trái','Thuyên tắc não','#922b21'],['Suy tim phải','Gan to, phù','#2471a3']],
[['Khám',['T1 đanh, clắc mở van','Rù tâm trương mỏm, tăng tiền tâm thu','Nằm nghiêng trái, nghe bằng chuông','Rung nhĩ, gò má đỏ tím'],'#0f5c5a'],['Siêu âm tim',['Diện tích van <1,5 cm²: hẹp khít','Điểm Wilkins ≤8 → nong van bóng','qua da (PTMC)','Huyết khối nhĩ trái: chống chỉ định PTMC'],'#2471a3'],['Điều trị',['Rung nhĩ: WARFARIN (KHÔNG dùng DOAC)','Chẹn beta kéo dài tâm trương','Lợi tiểu','Dự phòng thấp: benzathin penicillin'],'#c0392b']],
'Thấp tim gây dày dính mép van hai lá, làm tăng áp lực nhĩ trái, tăng áp phổi, rung nhĩ và huyết khối nhĩ trái. Chống đông bằng warfarin (không dùng DOAC) khi có rung nhĩ.');

M('lao','Lao phổi – nhiễm, bệnh và điều trị',[
['Hít giọt bắn','M. tuberculosis','#7d6608'],['Đại thực bào phế nang','Vi khuẩn nhân lên','#d35400'],['U hạt bã đậu','Miễn dịch tế bào khống chế','#8e44ad'],['Lao tiềm ẩn','~1/4 dân số thế giới','#2471a3'],
['Tái hoạt','HIV, ĐTĐ, corticoid, suy dinh dưỡng','#c0392b'],['Lao phổi hoạt động','Hang ở đỉnh phổi','#922b21']],
[['Chẩn đoán',['Ho >2 tuần, sốt chiều, sụt cân, mồ hôi đêm','Xpert MTB/RIF Ultra (phát hiện kháng','rifampicin), AFB đờm, nuôi cấy','X-quang: thâm nhiễm, hang ở đỉnh'],'#0f5c5a'],['Phác đồ lao nhạy cảm',['2RHZE / 4RH (6 tháng)','Thử chức năng gan trước – trong','Pyridoxin phòng bệnh thần kinh (INH)','DOT, theo dõi đờm tháng 2, 5, 6'],'#2471a3'],['Lưu ý',['Rifampicin nước tiểu đỏ cam; tương','tác thuốc mạnh (tránh thai, ARV)','Lao kháng thuốc: phác đồ BPaLM','Xét nghiệm HIV cho mọi người lao'],'#c0392b']],
'Vi khuẩn lao được đại thực bào phế nang thực bào, khống chế trong u hạt (lao tiềm ẩn) và có thể tái hoạt khi suy giảm miễn dịch, tạo hang ở đỉnh phổi. Phác đồ chuẩn 2RHZE/4RH cho lao nhạy cảm.');

M('tdmp','Tràn dịch màng phổi – dịch thấm hay dịch tiết?',[
['Tạo dịch > thải dịch','Bình thường ~10 ml','#7d6608'],['Dịch thấm','Áp lực thủy tĩnh ↑ / keo ↓','#2471a3'],['Dịch tiết','Tính thấm ↑, tắc bạch huyết','#c0392b'],['Chọc dịch chẩn đoán','Tiêu chuẩn Light','#0f5c5a']],
[['Tiêu chuẩn Light (≥1 → dịch tiết)',['Protein dịch/máu >0,5','LDH dịch/máu >0,6','LDH dịch > 2/3 giới hạn trên máu'],'#0f5c5a'],['Nguyên nhân',['Thấm: suy tim, xơ gan, thận hư','Tiết: viêm phổi, LAO (ADA >40, tế bào','lympho), ung thư, thuyên tắc phổi'],'#2471a3'],['Dẫn lưu ngay',['Mủ, pH <7,2, glucose <2,2 mmol/L','Gram/cấy dương tính','Tràn máu màng phổi (Hct dịch/máu >0,5)'],'#c0392b']],
'Tràn dịch màng phổi phân thành dịch thấm (tăng áp lực thủy tĩnh, giảm áp lực keo) và dịch tiết (tăng tính thấm, tắc bạch huyết) theo tiêu chuẩn Light. Ở Việt Nam, dịch tiết ưu thế lympho với ADA cao gợi ý lao.');

M('tkmp','Tràn khí màng phổi – phân loại và xử trí',[
['Khí vào màng phổi','Vỡ bóng khí / chấn thương','#7d6608'],['Phổi xẹp','Khó thở, đau ngực đột ngột','#d35400'],['Cơ chế van','Khí vào mà không ra','#c0392b'],['Tràn khí áp lực','Trung thất đẩy lệch, tụt HA','#922b21']],
[['Phân loại',['Nguyên phát: nam trẻ, cao gầy, hút thuốc','Thứ phát: COPD, lao, xơ phổi – nặng hơn','Chấn thương / do thủ thuật'],'#0f5c5a'],['Xử trí (BTS 2023)',['Ít triệu chứng: theo dõi ngoại trú','Có triệu chứng: chọc hút kim / ống','dẫn lưu nhỏ','Tái phát / dò khí kéo dài: nội soi'],'#2471a3'],['Tràn khí áp lực',['Chẩn đoán LÂM SÀNG,','không chờ X-quang','Giải áp kim: khoang liên sườn 4–5','đường nách giữa (hoặc KLS 2 đòn giữa)','→ đặt dẫn lưu màng phổi'],'#c0392b']],
'Khí vào khoang màng phổi làm phổi xẹp; nếu cơ chế van cho khí vào mà không ra sẽ thành tràn khí màng phổi áp lực – cấp cứu cần giải áp bằng kim dựa trên lâm sàng.');
})();
