/* Hình đợt 17 – Nhi khoa thường gặp */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';

/* ---- Sơ sinh ---- */
M('hoisucss','Hồi sức sơ sinh – phút vàng',[
['Đủ tháng? Thở / khóc? Trương lực?','Đánh giá ban đầu',G],['Bước đầu','Lau khô, ủ ấm, tư thế, hút khi cần',B],['Không thở / thở nấc / HR <100','',O],['Thông khí áp lực dương','Trong 60 giây đầu (phút vàng)',R],
['HR <60 sau 30 giây TKAL hiệu quả','',D],['Ép tim 3:1 + O₂ 100%','',D],['HR vẫn <60','Adrenalin TM',K]],
[['Thông khí',['Khí trời (≥35 tuần) / FiO₂ 0,21–0,3 (non)','Tần số 40–60 lần/phút','Đánh giá lồng ngực, HR','MR SOPA khi không hiệu quả'],B],['Ép tim',['2 ngón cái, 1/3 dưới xương ức','3 ép : 1 thổi (90 : 30 / phút)','Đặt NKQ / mask thanh quản trước ép'],R],['Thuốc',['Adrenalin 0,01–0,03 mg/kg TM (rốn)','(qua NKQ 0,05–0,1 mg/kg)','NaCl 0,9% 10 ml/kg nếu mất máu','Kẹp rốn muộn ≥60 giây khi ổn'],D]],
'Hồi sức sơ sinh theo các bước: lau khô ủ ấm, thông khí áp lực dương trong phút vàng, ép tim 3:1 khi nhịp tim dưới 60 sau thông khí hiệu quả, adrenalin khi vẫn không cải thiện.');

M('vdss','Vàng da sơ sinh',[
['Tan máu sinh lý','HC đời sống ngắn, nhiều',Y],['Gan chưa trưởng thành','UGT1A1 thấp',O],['Chu trình ruột – gan ↑','',P],['Bilirubin gián tiếp ↑','',R],
['Vàng da nhân','Tổn thương nhân xám',K]],
[['Bệnh lý khi',['Xuất hiện <24 giờ','Tăng nhanh >85 µmol/L/ngày','Bilirubin trực tiếp >17–34 µmol/L','Kéo dài >2 tuần (đủ tháng)'],R],['Nguyên nhân',['Bất đồng nhóm máu ABO / Rh','Thiếu G6PD, hồng cầu hình cầu','Nhiễm khuẩn, bú kém','Ứ mật: teo đường mật (phân bạc màu!)'],P],['Điều trị',['Chiếu đèn theo biểu đồ AAP 2022','(tuổi giờ, tuổi thai, yếu tố nguy cơ)','Thay máu khi đến ngưỡng / dấu thần kinh','Teo đường mật: Kasai trước 60 ngày'],B]],
'Vàng da sơ sinh sinh lý do tan máu nhiều, gan chưa trưởng thành và tăng chu trình ruột – gan. Vàng da xuất hiện trước 24 giờ, tăng nhanh, bilirubin trực tiếp tăng hoặc kéo dài là bệnh lý; nguy cơ vàng da nhân.');

M('suyhhss','Suy hô hấp sơ sinh và bệnh màng trong',[
['Sinh non','<34 tuần',Y],['Thiếu surfactant','',O],['Xẹp phế nang','Sức căng bề mặt ↑',R],['Giảm thông khí, shunt','Rên rỉ, co kéo, tím',D],
['X-quang','Lưới hạt, khí phế quản đồ',P]],
[['Phân biệt',['Thở nhanh thoáng qua (mổ, đủ tháng)','Hít phân su (ối xanh, già tháng)','Viêm phổi sơ sinh, tràn khí','Tim bẩm sinh, thoát vị hoành'],G],['Điều trị',['CPAP sớm từ phòng sinh (5–8 cmH₂O)','Surfactant: FiO₂ >0,30 trên CPAP','(LISA / INSURE)','Caffein citrat (<30 tuần)'],B],['Phòng',['Corticoid trước sinh 24–34 tuần','Đánh giá Silverman','SpO₂ mục tiêu 90–95% (non)'],R]],
'Trẻ sinh non thiếu surfactant làm phế nang xẹp, gây suy hô hấp (bệnh màng trong). CPAP sớm và surfactant khi cần; corticoid trước sinh giúp phòng bệnh.');

M('nkss','Nhiễm khuẩn sơ sinh',[
['Sớm (<72 giờ)','Lây từ mẹ: GBS, E. coli',R],['Muộn (>72 giờ)','Bệnh viện: tụ cầu, Klebsiella',O],['Triệu chứng không đặc hiệu','Bú kém, li bì, thân nhiệt bất ổn',P],['Nhiễm khuẩn huyết – viêm màng não','',D]],
[['Yếu tố nguy cơ mẹ',['Ối vỡ >18 giờ, sốt trong chuyển dạ','GBS (+) không dự phòng','Viêm màng ối, sinh non'],G],['Xét nghiệm',['Cấy máu trước kháng sinh','Công thức máu, CRP (lặp lại 24–48 giờ)','Chọc dịch não tủy khi cấy (+) / nghi','Kaiser sepsis calculator'],B],['Kháng sinh',['Sớm: ampicillin + gentamicin','Muộn: theo dịch tễ khoa (vancomycin +','kháng Gram âm)','Viêm màng não: liều não, cefotaxim'],R]],
'Nhiễm khuẩn sơ sinh sớm (lây từ mẹ, GBS và E. coli) và muộn (bệnh viện) có triệu chứng không đặc hiệu. Cấy máu trước kháng sinh; ampicillin + gentamicin cho nhiễm khuẩn sớm.');

M('hadhss','Hạ đường huyết sơ sinh',[
['Nguy cơ','Mẹ ĐTĐ, non tháng, nhẹ cân, lạnh',Y],['Dự trữ thấp / cường insulin','',O],['Glucose <2,6 mmol/L','',R],['Run, li bì, ngừng thở, co giật','Có thể không triệu chứng',D]],
[['Sàng lọc nhóm nguy cơ',['Đo glucose trước bữa bú 2–3 giờ đầu','Bú sớm trong giờ đầu','Duy trì thân nhiệt'],G],['Xử trí',['Không triệu chứng: bú / gel dextrose 40%','0,5 ml/kg xoa niêm mạc má','Triệu chứng / glucose <1,5–2: glucose 10%','2 ml/kg TM → truyền 4–6 mg/kg/phút'],R],['Kéo dài >48–72 giờ',['Cường insulin, suy tuyến yên','Insulin, cortisol, GH khi hạ đường','Nhu cầu glucose >8 mg/kg/phút: nghi','cường insulin'],B]],
'Hạ đường huyết sơ sinh do dự trữ thấp hoặc cường insulin (mẹ ĐTĐ), có thể không triệu chứng. Sàng lọc nhóm nguy cơ, bú sớm; glucose 10% 2 ml/kg tĩnh mạch khi có triệu chứng.');

M('sinhnon','Trẻ sinh non – nhẹ cân',[
['Sinh <37 tuần','Rất non <32, cực non <28',Y],['Hô hấp','Bệnh màng trong, ngừng thở, BPD',B],['Thần kinh','Xuất huyết não thất',P],['Tiêu hóa','Viêm ruột hoại tử',R],
['Mắt','Bệnh võng mạc sinh non',O],['Thân nhiệt, đường huyết','Hạ thân nhiệt, hạ đường',D]],
[['Chăm sóc',['Giữ ấm: túi nilon, Kangaroo','Sữa mẹ sớm, tăng dần','Caffein phòng ngừng thở','Hạn chế O₂ quá mức (SpO₂ 90–95%)'],G],['Sàng lọc',['ROP: <32 tuần / <1500 g','Siêu âm xuyên thóp','Thính lực','Thiếu máu, còi xương'],B],['Theo dõi',['Tuổi hiệu chỉnh đến 2 tuổi','Tiêm chủng theo tuổi thật','Phát triển tâm vận'],R]],
'Trẻ sinh non – nhẹ cân có nguy cơ biến chứng nhiều cơ quan: hô hấp, xuất huyết não thất, viêm ruột hoại tử, bệnh võng mạc. Giữ ấm, sữa mẹ, hạn chế oxy quá mức, sàng lọc định kỳ.');

/* ---- Hô hấp – tai mũi họng ---- */
M('vpnhi','Viêm phổi trẻ em',[
['Tác nhân theo tuổi','Virus (<5 tuổi), phế cầu, Mycoplasma',Y],['Viêm phế nang','',O],['Thở nhanh, co kéo','Dấu hiệu chính',R],['Giảm oxy máu','',D]],
[['Thở nhanh (WHO)',['<2 tháng: ≥60 lần/phút','2–12 tháng: ≥50','1–5 tuổi: ≥40','Rút lõm lồng ngực → viêm phổi nặng'],G],['Nguy hiểm toàn thân → nhập viện',['Không uống được, nôn mọi thứ','Co giật, li bì','SpO₂ <90–92%, tím, thở rên','Trẻ <2 tháng'],R],['Kháng sinh',['Ngoại trú: amoxicillin 80–90 mg/kg/ngày','× 5 ngày','Nội trú: ampicillin / ceftriaxon','Mycoplasma (≥5 tuổi): macrolid'],B]],
'Viêm phổi trẻ em: dấu hiệu chính là thở nhanh theo ngưỡng tuổi và rút lõm lồng ngực. Dấu hiệu nguy hiểm toàn thân cần nhập viện; amoxicillin liều cao là lựa chọn ngoại trú.');

M('vtpq','Viêm tiểu phế quản',[
['RSV','Trẻ <2 tuổi, đỉnh 2–6 tháng',Y],['Viêm, hoại tử biểu mô','',O],['Tắc tiểu phế quản','Nhầy, phù',R],['Khò khè, ran, thở nhanh','Bẫy khí',P],
['Ngừng thở','Non tháng, <2 tháng',D]],
[['Nguy cơ nặng',['<3 tháng, sinh non','Tim bẩm sinh, bệnh phổi mạn','Suy giảm miễn dịch'],G],['Điều trị – hỗ trợ',['Hút mũi, chia nhỏ bữa','O₂ khi SpO₂ <90–92%','HFNC / CPAP khi suy hô hấp','Dịch qua sonde nếu bú kém'],B],['KHÔNG khuyến cáo thường quy',['Salbutamol, adrenalin khí dung','Corticoid','Kháng sinh','Vật lý trị liệu hô hấp'],R]],
'Viêm tiểu phế quản do RSV ở trẻ dưới 2 tuổi gây viêm, hoại tử biểu mô và tắc tiểu phế quản. Điều trị chủ yếu hỗ trợ (hút mũi, oxy, HFNC); không dùng thường quy giãn phế quản, corticoid, kháng sinh.');

M('croup','Viêm thanh khí quản cấp (croup)',[
['Parainfluenza','6 tháng – 3 tuổi',Y],['Phù hạ thanh môn','Chỗ hẹp nhất',O],['Ho ông ổng, khàn','',R],['Thở rít thì hít vào','',D]],
[['Mức độ (Westley)',['Nhẹ: thở rít khi khóc','Vừa: thở rít khi nghỉ, co kéo','Nặng: kích thích, li bì, tím'],G],['Điều trị',['Dexamethason 0,15–0,6 mg/kg uống','liều duy nhất (mọi mức độ)','Vừa – nặng: adrenalin khí dung','(L-adrenalin 1:1000, 0,5 ml/kg, tối đa 5 ml)','Theo dõi ≥2–4 giờ sau adrenalin'],B],['Phân biệt',['Viêm nắp thanh môn: sốt cao, chảy','nước dãi, ngồi chồm – không khám họng','Dị vật đường thở; viêm khí quản do vi khuẩn'],R]],
'Croup do parainfluenza gây phù hạ thanh môn, ho ông ổng, khàn tiếng và thở rít thì hít vào. Dexamethason liều duy nhất cho mọi mức độ; adrenalin khí dung khi vừa – nặng.');

M('henthe','Hen trẻ em',[
['Cơ địa dị ứng','Viêm da, dị ứng',Y],['Viêm đường thở','',O],['Co thắt phế quản','Khò khè tái diễn',R],['Cơn hen','Virus, dị nguyên, gắng sức',D]],
[['Chẩn đoán',['≤5 tuổi: khò khè tái diễn, đáp ứng','điều trị thử, không nguyên nhân khác','≥6 tuổi: hô hấp ký có hồi phục'],G],['Dự phòng (GINA)',['≤5 tuổi: ICS liều thấp hằng ngày','6–11 tuổi: ICS ± LABA; MART','Buồng đệm + mặt nạ cho trẻ nhỏ','Kiểm tra kỹ thuật hít'],B],['Cơn hen cấp',['Salbutamol MDI + buồng đệm','(≤5 tuổi 2–6 nhát; ≥6 tuổi 4–10 nhát)','Prednisolon 1–2 mg/kg (tối đa 40)','MgSO₄ TM khi nặng'],R]],
'Hen trẻ em là viêm đường thở trên cơ địa dị ứng với khò khè tái diễn. Trẻ nhỏ chẩn đoán dựa vào đáp ứng điều trị thử; dự phòng bằng ICS và dùng buồng đệm đúng kỹ thuật.');

M('vtgiua','Viêm tai giữa cấp',[
['Nhiễm virus hô hấp trên','',Y],['Rối loạn vòi nhĩ','',O],['Ứ dịch tai giữa bội nhiễm','Phế cầu, H. influenzae, M. catarrhalis',R],['Màng nhĩ phồng, đỏ','Đau tai, sốt',D],
['Biến chứng','Viêm xương chũm, viêm màng não mủ',K]],
[['Chẩn đoán',['Màng nhĩ PHỒNG (dấu hiệu đặc hiệu nhất)','hoặc chảy mủ tai mới','+ triệu chứng cấp (đau tai, sốt)'],G],['Kháng sinh ngay khi',['<6 tháng','<2 tuổi viêm hai bên','Chảy mủ tai, triệu chứng nặng','Còn lại: có thể theo dõi 48–72 giờ'],R],['Thuốc',['Amoxicillin 80–90 mg/kg/ngày','Dùng KS 30 ngày trước / kèm viêm kết mạc:','amoxicillin-clavulanat','<2 tuổi: 10 ngày; ≥2 tuổi: 5–7 ngày'],B]],
'Viêm tai giữa cấp do ứ dịch tai giữa bội nhiễm sau nhiễm virus hô hấp trên. Màng nhĩ phồng là dấu hiệu đặc hiệu nhất; amoxicillin liều cao là kháng sinh đầu tay.');

M('vhong','Viêm họng – viêm amidan cấp ở trẻ em',[
['Virus','~70–80%',B],['Liên cầu nhóm A','5–15 tuổi',R],['Biến chứng sau nhiễm','Thấp tim, VCT',D],['Biến chứng mủ','Áp xe quanh amidan',O]],
[['Gợi ý liên cầu',['Sốt, xuất tiết amidan, hạch cổ trước','đau, không ho (Centor / McIsaac)','Test nhanh kháng nguyên / cấy họng','Ho, chảy mũi, loét miệng → virus'],G],['Điều trị liên cầu',['Amoxicillin 50 mg/kg/ngày (tối đa 1 g)','× 10 ngày','Dị ứng: cephalosporin thế hệ 1 /','macrolid','Benzathin penicillin tiêm bắp 1 liều'],B],['Lưu ý',['Mục tiêu chính: phòng thấp tim','Bạch cầu đơn nhân (EBV): ban khi','dùng amoxicillin, lách to','Chảy nước dãi, cứng hàm → áp xe'],R]],
'Phần lớn viêm họng ở trẻ do virus; liên cầu nhóm A gặp ở trẻ 5–15 tuổi và có thể gây thấp tim. Xác định liên cầu bằng test nhanh hoặc cấy; amoxicillin 10 ngày để phòng thấp tim.');

M('cumnhi','Cúm trẻ em',[
['Virus cúm A/B','',Y],['Sốt cao đột ngột','Ho, đau cơ, mệt',O],['Biến chứng','Viêm phổi, viêm tai giữa, viêm cơ',R],['Nặng','Viêm não, viêm cơ tim',D]],
[['Nhóm nguy cơ cao',['<5 tuổi (đặc biệt <2 tuổi)','Hen, bệnh tim, thần kinh cơ','Suy giảm miễn dịch, béo phì'],G],['Oseltamivir (5 ngày)',['≥1 tuổi: ≤15 kg 30 mg × 2','15–23 kg 45 mg × 2; 23–40 kg 60 mg × 2','>40 kg 75 mg × 2','<1 tuổi: 3 mg/kg × 2'],B],['Lưu ý',['Tránh aspirin (hội chứng Reye)','Vaccine cúm hằng năm từ 6 tháng tuổi','(lần đầu <9 tuổi: 2 liều)'],R]],
'Cúm ở trẻ em gây sốt cao đột ngột, có thể biến chứng viêm phổi, viêm cơ, viêm não. Oseltamivir theo cân nặng cho nhóm nguy cơ cao hoặc bệnh nặng; tránh aspirin.');

/* ---- Tiêu hóa – dinh dưỡng ---- */
M('tieuchay','Tiêu chảy cấp và mất nước ở trẻ em',[
['Rotavirus, Norovirus','E. coli, Shigella',Y],['Mất nước – điện giải','',O],['Đánh giá mất nước','Phác đồ A – B – C',R],['Biến chứng','Sốc, suy thận, rối loạn điện giải',D]],
[['Phác đồ A (không mất nước)',['ORS sau mỗi lần đi ngoài','(<2 tuổi 50–100 ml; 2–10 tuổi 100–200 ml)','Kẽm 10–20 mg × 10–14 ngày','Tiếp tục ăn, bú'],G],['Phác đồ B (có mất nước)',['ORS 75 ml/kg trong 4 giờ','Đánh giá lại sau 4 giờ'],B],['Phác đồ C (mất nước nặng)',['Ringer lactat 100 ml/kg','<12 tháng: 30 ml/kg trong 1 giờ → 70 ml/kg','trong 5 giờ','≥12 tháng: 30 phút → 2,5 giờ'],R]],
'Tiêu chảy cấp ở trẻ chủ yếu do virus; trọng tâm là đánh giá mức độ mất nước và bù dịch theo phác đồ A, B, C của WHO, kèm bổ sung kẽm và tiếp tục cho ăn.');

M('taobon','Táo bón chức năng ở trẻ em',[
['Đau khi đi ngoài','',Y],['Nín nhịn','',O],['Ứ phân, phân cứng','Trực tràng giãn',R],['Són phân','Vòng xoắn',D]],
[['Rome IV',['≥2 trong 1 tháng (≤4 tuổi) / 2 tháng:','≤2 lần/tuần, nín nhịn, đau, phân to,','khối phân trực tràng, són phân'],G],['Điều trị',['Tháo phân: PEG 1–1,5 g/kg/ngày × 3–6','ngày','Duy trì: PEG 0,4–0,8 g/kg/ngày ≥2 tháng','Tập đi vệ sinh sau ăn, chất xơ, nước'],B],['Báo động – nghĩ thực thể',['Chậm ra phân su >48 giờ (Hirschsprung)','Chậm lớn, chướng bụng, nôn mật','Bất thường cột sống, phản xạ','Suy giáp, celiac'],R]],
'Táo bón chức năng ở trẻ thường do đau khi đi ngoài dẫn đến nín nhịn, tạo vòng xoắn ứ phân. Tháo phân và duy trì bằng PEG kéo dài; chậm ra phân su gợi ý Hirschsprung.');

M('gerdnhi','Trào ngược dạ dày – thực quản ở trẻ nhũ nhi',[
['Trào ngược sinh lý','Đỉnh 4 tháng, hết ~12 tháng',G],['Cơ thắt chưa trưởng thành','Bữa ăn thể tích lớn',O],['Bệnh trào ngược','Kèm biến chứng',R]],
[['Trào ngược sinh lý',['Trẻ vẫn tăng cân tốt, vui vẻ','Trấn an, không cần thuốc','Tránh cho ăn quá nhiều'],G],['Bệnh trào ngược',['Chậm tăng cân, quấy khóc khi bú','Viêm thực quản, viêm phổi hít','Thử chia nhỏ bữa, sữa đặc','Thử loại đạm sữa bò 2–4 tuần'],B],['Báo động',['Nôn vọt (hẹp phì đại môn vị)','Nôn mật (ruột xoay bất toàn – cấp cứu)','Thóp phồng, li bì, sốt','Khởi phát sau 6 tháng'],R]],
'Trào ngược ở trẻ nhũ nhi phần lớn sinh lý và tự hết khoảng 12 tháng tuổi. Bệnh trào ngược khi có biến chứng; nôn vọt hoặc nôn mật là dấu hiệu báo động.');

M('sdd','Suy dinh dưỡng',[
['Cung cấp không đủ','Bệnh lý kèm theo',Y],['Gầy còm','Cân nặng/chiều cao < −2 SD',O],['Thấp còi','Chiều cao/tuổi < −2 SD',B],['Suy dinh dưỡng cấp nặng','< −3 SD, MUAC <115 mm, phù',R]],
[['10 bước WHO (cấp nặng)',['1–2: hạ đường huyết, hạ thân nhiệt','3: mất nước – ReSoMal, thận trọng dịch','4–5: điện giải, nhiễm trùng (KS thường quy)','6–7: vi chất; F-75 rồi F-100 / RUTF'],R],['Hội chứng nuôi ăn lại',['Hạ phospho, kali, magie','Suy tim','→ Tăng năng lượng từ từ, theo dõi','điện giải'],D],['Phòng',['Bú mẹ hoàn toàn 6 tháng','Ăn dặm đúng','Theo dõi biểu đồ tăng trưởng'],G]],
'Suy dinh dưỡng gồm gầy còm, thấp còi và suy dinh dưỡng cấp nặng (< −3 SD, MUAC <115 mm hoặc phù). Điều trị theo 10 bước WHO; cảnh giác hội chứng nuôi ăn lại.');

M('coixuong','Còi xương thiếu vitamin D',[
['Thiếu nắng, bú mẹ không bổ sung','',Y],['Vitamin D ↓','Hấp thu Ca ↓',O],['PTH ↑','Phospho ↓',R],['Khoáng hóa sụn tăng trưởng kém','',D],
['Biến dạng xương','Chuỗi hạt sườn, chân vòng kiềng',P]],
[['Chẩn đoán',['25(OH)D <30 nmol/L (thiếu)','ALP ↑, phospho ↓, PTH ↑','X-quang cổ tay: đầu xương loe, hình chén'],G],['Điều trị',['Vitamin D 2000 IU/ngày × ≥12 tuần','(hoặc liều cao duy nhất)','+ Calci 500 mg/ngày','Duy trì 400 IU/ngày'],B],['Dự phòng',['Trẻ bú mẹ: vitamin D 400 IU/ngày từ','sơ sinh','Hạ calci máu: co giật, co thắt thanh','quản → calci TM'],R]],
'Thiếu vitamin D làm giảm hấp thu calci, tăng PTH, giảm phospho, khoáng hóa sụn tăng trưởng kém gây biến dạng xương. Trẻ bú mẹ cần bổ sung vitamin D 400 IU/ngày từ sơ sinh.');

M('beophi','Béo phì trẻ em',[
['Năng lượng dư thừa','Ít vận động, màn hình',Y],['BMI ≥95 bách phân vị','',O],['Kháng insulin','Gai đen',R],['Biến chứng','ĐTĐ típ 2, MASLD, ngưng thở khi ngủ, THA',D]],
[['Đánh giá',['BMI theo tuổi – giới','Thấp + béo phì → nghĩ nội tiết (suy','giáp, Cushing) / di truyền','HbA1c, lipid, ALT từ 10 tuổi'],G],['Điều trị',['Can thiệp hành vi cả gia đình','Giảm đồ uống có đường, màn hình','<2 giờ','Vận động ≥60 phút/ngày'],B],['Thuốc (≥12 tuổi, AAP 2023)',['GLP-1 RA (semaglutid)','Phẫu thuật giảm cân: béo phì nặng','≥13 tuổi'],R]],
'Béo phì trẻ em do năng lượng dư thừa, dẫn đến kháng insulin và biến chứng sớm (ĐTĐ típ 2, gan nhiễm mỡ, ngưng thở khi ngủ). Trẻ thấp kèm béo phì cần nghĩ nguyên nhân nội tiết.');

/* ---- Truyền nhiễm ---- */
M('sxh','Sốt xuất huyết Dengue ở trẻ em',[
['Giai đoạn sốt','Ngày 1–3',O],['Giai đoạn nguy hiểm','Ngày 3–7: thoát huyết tương',R],['Dấu hiệu cảnh báo','Li bì, đau bụng, nôn, gan to, Hct ↑',D],['Sốc','Mạch nhanh, HA kẹt, chi lạnh',K],
['Hồi phục','Tái hấp thu – quá tải',B]],
[['Sốc SXH (Bộ Y tế)',['Ringer lactat / NaCl 0,9% 15–20 ml/kg','trong 1 giờ','Sốc nặng (không đo được HA): 20 ml/kg','trong 15–30 phút','Đánh giá lại huyết động + Hct'],R],['Không đáp ứng',['Cao phân tử 10–20 ml/kg','Hct giảm + huyết động xấu → chảy máu','trong → truyền máu','Theo dõi quá tải (gan to, khó thở)'],D],['Tránh',['Aspirin, ibuprofen','Tiêm bắp','Truyền dịch quá mức khi hồi phục'],B]],
'Sốt xuất huyết Dengue ở trẻ có 3 giai đoạn; nguy hiểm nhất là ngày 3–7 với thoát huyết tương. Sốc Dengue cần bù dịch theo cân nặng và đánh giá lại liên tục bằng huyết động và Hct.');

M('tcm','Bệnh tay chân miệng',[
['EV71, Coxsackie A16','',Y],['Loét miệng, phát ban tay chân','',O],['Thần kinh – EV71','Giật mình, run chi, yếu liệt',R],['Thần kinh thực vật','Mạch nhanh, vã mồ hôi, THA',D],
['Suy tim – phù phổi','',K]],
[['Phân độ (Bộ Y tế)',['1: loét miệng ± ban','2a: giật mình <2 lần/30 phút','2b: giật mình ≥2 lần/30 phút, run chi,','sốt cao khó hạ, mạch >150','3: thần kinh thực vật · 4: sốc, phù phổi'],G],['Điều trị',['Độ 1: ngoại trú, theo dõi','2a: phenobarbital','2b: IVIG 1 g/kg + phenobarbital','3: milrinon, thở máy'],R],['Theo dõi dấu hiệu chuyển độ',['Sốt ≥39°C khó hạ','Giật mình, li bì, nôn','Đi loạng choạng, run chi','→ Tái khám ngay'],B]],
'Tay chân miệng do enterovirus; EV71 có thể gây biến chứng thần kinh, rối loạn thần kinh thực vật, suy tim – phù phổi. Phân độ theo Bộ Y tế hướng dẫn điều trị; IVIG từ độ 2b.');

M('soi','Bệnh sởi',[
['Virus sởi','Lây rất mạnh (R0 12–18)',Y],['Tiền chứng','Sốt, ho, chảy mũi, viêm kết mạc',O],['Koplik','Niêm mạc má',R],['Phát ban','Sau tai → mặt → thân',D],
['Biến chứng','Viêm phổi, viêm não, tiêu chảy',K]],
[['Điều trị',['Hỗ trợ; cách ly đến 4 ngày sau phát ban','Vitamin A: <6 tháng 50.000 IU;','6–11 tháng 100.000; ≥12 tháng 200.000','× 2 ngày'],G],['Biến chứng',['Viêm phổi (bội nhiễm) – tử vong chính','Viêm thanh quản, viêm tai','Viêm não (sớm), SSPE (muộn nhiều năm)'],R],['Phòng',['Vaccine MR/MMR: 9 tháng và 18 tháng','Dự phòng sau phơi nhiễm: vaccine trong','72 giờ / IVIG trong 6 ngày'],B]],
'Sởi lây rất mạnh, giai đoạn tiền chứng sốt – ho – chảy mũi – viêm kết mạc, hạt Koplik, rồi phát ban từ sau tai xuống. Vitamin A theo tuổi giảm biến chứng; tiêm vaccine 2 mũi để phòng.');

M('thuydau','Thủy đậu',[
['Virus varicella-zoster','Lây qua hô hấp, dịch bọng',Y],['Phát ban nhiều lứa tuổi','Dát → sẩn → bọng → vảy',O],['Bội nhiễm da','Liên cầu, tụ cầu',R],['Nặng','Viêm phổi, viêm não, tiểu não',D]],
[['Điều trị',['Hỗ trợ: cắt móng, kháng histamin','Paracetamol (TRÁNH aspirin – Reye;','tránh NSAID – nhiễm trùng da nặng)','Cách ly đến khi đóng vảy hết'],G],['Acyclovir',['Trẻ >12 tuổi, bệnh da – phổi mạn,','dùng corticoid','Uống trong 24 giờ: 20 mg/kg × 4 lần','Suy giảm miễn dịch / biến chứng: TM'],B],['Phòng',['Vaccine 2 liều (12–15 tháng, 4–6 tuổi)','VZIG cho người suy giảm miễn dịch,','sơ sinh có mẹ mắc quanh sinh'],R]],
'Thủy đậu do VZV, ban nhiều lứa tuổi tiến triển từ dát đến bọng nước rồi đóng vảy. Tránh aspirin và NSAID; acyclovir cho nhóm nguy cơ hoặc biến chứng.');

M('vmnmu','Viêm màng não mủ ở trẻ em',[
['Vi khuẩn theo tuổi','<3 tháng: GBS, E. coli; lớn: phế cầu, Hib, NMC',Y],['Viêm khoang dưới nhện','',O],['Phù não, tăng ALNS','',R],['Biến chứng','Điếc, động kinh, não úng thủy',D]],
[['Lâm sàng',['Sốt, nôn, li bì, co giật','Nhũ nhi: thóp phồng, bỏ bú','Trẻ lớn: cứng gáy, Kernig','Ban xuất huyết → não mô cầu'],G],['Dịch não tủy',['Đục, BC tăng (đa nhân)','Protein ↑, glucose ↓ (<0,4 so với máu)','Nhuộm Gram, cấy, PCR','CT trước chọc nếu dấu khu trú, phù gai'],B],['Điều trị',['<3 tháng: ampicillin + cefotaxim','≥3 tháng: ceftriaxon 100 mg/kg/ngày','± vancomycin','Dexamethason 0,15 mg/kg × 4 ngày (Hib,','phế cầu) trước / cùng liều KS đầu'],R]],
'Viêm màng não mủ do vi khuẩn thay đổi theo tuổi. Chọc dịch não tủy chẩn đoán; kháng sinh sớm theo tuổi, dexamethason trước hoặc cùng liều kháng sinh đầu giảm di chứng điếc.');

M('nkhnhi','Nhiễm khuẩn huyết trẻ em',[
['Ổ nhiễm khuẩn','',Y],['Đáp ứng viêm toàn thân','',O],['Rối loạn tuần hoàn','Nhịp nhanh, CRT >2 giây',R],['Sốc nhiễm khuẩn','Sốc lạnh hay gặp ở trẻ',D],
['Suy đa tạng','Phoenix ≥2',K]],
[['Giờ đầu (SSC nhi 2020)',['Cấy máu, lactat','Kháng sinh trong 1 giờ (sốc) / 3 giờ','Dịch 10–20 ml/kg, đến 40–60 ml/kg','giờ đầu – đánh giá quá tải sau mỗi liều'],R],['Vận mạch',['Adrenalin hoặc noradrenalin','Có thể qua TM ngoại vi khi chưa có','TM trung tâm','Hydrocortison khi kháng trị'],D],['Không đủ ICU',['Không bolus dịch nếu không tụt HA','(FEAST)','Dịch duy trì, theo dõi sát'],B]],
'Nhiễm khuẩn huyết ở trẻ dẫn đến rối loạn tuần hoàn (thường sốc lạnh) và suy đa tạng. Kháng sinh trong 1 giờ khi sốc, bolus dịch có đánh giá quá tải, adrenalin hoặc noradrenalin sớm.');

/* ---- Tim mạch ---- */
M('tbskhongtim','Tim bẩm sinh không tím – shunt trái → phải',[
['Thông liên thất','Hay gặp nhất',R],['Thông liên nhĩ','',O],['Còn ống động mạch','Non tháng',P],['Tăng lưu lượng phổi','Suy tim, viêm phổi tái diễn',D],
['Tăng áp phổi','',K],['Eisenmenger','Đảo shunt → tím',K]],
[['Khám',['TLT: thổi toàn tâm thu KLS 3–4 trái','TLN: T2 tách đôi cố định','Còn ống ĐM: thổi liên tục dưới đòn trái,','mạch nảy mạnh'],G],['Điều trị',['Suy tim: lợi tiểu, dinh dưỡng','Còn ống ĐM non tháng: ibuprofen,','paracetamol','Đóng: thông tim (dù) / phẫu thuật'],B],['Thời điểm',['TLT lỗ nhỏ: thường tự đóng','Suy tim kháng trị / tăng áp phổi → can','thiệp sớm, trước Eisenmenger'],R]],
'Các tim bẩm sinh không tím (thông liên thất, thông liên nhĩ, còn ống động mạch) có shunt trái sang phải, gây tăng lưu lượng phổi, suy tim, tăng áp phổi, cuối cùng đảo shunt (Eisenmenger) nếu không can thiệp kịp.');

M('fallot','Tứ chứng Fallot và cơn tím',[
['Lệch vách nón ra trước','',Y],['Hẹp đường ra thất phải','Quyết định mức tím',R],['Thông liên thất rộng','ĐMC cưỡi ngựa, dày thất phải',O],['Shunt phải → trái','Tím',P],
['Cơn tím','Co thắt phễu khi khóc, gắng sức',D]],
[['Cận lâm sàng',['X-quang: tim hình chiếc ủng, phổi sáng','ECG: dày thất phải','Siêu âm tim chẩn đoán'],G],['Xử trí cơn tím',['Bế gập gối – ngực (tăng sức cản hệ thống)','O₂, dỗ trẻ yên','Morphin 0,1 mg/kg, NaCl 10 ml/kg','Propranolol TM, phenylephrin'],R],['Điều trị',['Phẫu thuật sửa toàn bộ 3–12 tháng tuổi','Cơn tím nặng sớm: shunt Blalock–Taussig','Propranolol uống phòng cơn','Phòng viêm nội tâm mạc'],B]],
'Fallot do lệch vách nón ra trước tạo hẹp đường ra thất phải, thông liên thất, ĐMC cưỡi ngựa, dày thất phải; shunt phải sang trái gây tím. Cơn tím: bế gập gối – ngực, oxy, morphin, dịch, propranolol.');

M('thaptim','Thấp tim',[
['Viêm họng liên cầu nhóm A','2–4 tuần trước',Y],['Phản ứng chéo miễn dịch','Bắt chước phân tử',O],['Viêm tim','Van hai lá, động mạch chủ',R],['Viêm khớp, múa giật','Hạt dưới da, hồng ban vòng',P],
['Bệnh van tim hậu thấp','Hẹp – hở hai lá',D]],
[['Jones 2015',['Bằng chứng nhiễm liên cầu +','2 chính hoặc 1 chính + 2 phụ','Chính: viêm tim, viêm đa khớp, múa giật,','hồng ban vòng, hạt dưới da'],G],['Điều trị',['Diệt liên cầu: penicillin / amoxicillin','Viêm khớp: aspirin / naproxen','Viêm tim nặng: prednisolon','Múa giật: carbamazepin / valproat'],B],['Phòng thấp thứ phát',['Benzathin penicillin 1,2 triệu UI mỗi 4','tuần (≥30 kg; <30 kg: 600.000 UI)','Viêm tim có di chứng van: đến 40 tuổi','hoặc suốt đời'],R]],
'Thấp tim là phản ứng miễn dịch chéo sau viêm họng liên cầu nhóm A, gây viêm tim (van), viêm khớp, múa giật; di chứng bệnh van tim. Chẩn đoán theo Jones; phòng thấp thứ phát bằng benzathin penicillin định kỳ.');

/* ---- Thận ---- */
M('thanhutre','Hội chứng thận hư trẻ em',[
['Tổn thương tối thiểu','~80%, 2–6 tuổi',Y],['Tế bào có chân','Protein niệu chọn lọc',O],['Albumin ↓','Phù mi mắt buổi sáng',R],['Biến chứng','Nhiễm trùng, huyết khối, giảm thể tích',D]],
[['Điều trị lần đầu',['Prednisolon 60 mg/m²/ngày (tối đa 60 mg)','× 4–6 tuần','→ 40 mg/m² cách ngày × 4–6 tuần','Nhạy corticoid: hết protein niệu trong 4 tuần'],B],['Tái phát / phụ thuộc',['Tái phát thường xuyên: levamisol,','cyclophosphamid, MMF, rituximab','Kháng corticoid → sinh thiết thận','(xơ hóa ổ – đoạn)'],R],['Biến chứng cần cảnh giác',['Viêm phúc mạc tiên phát (phế cầu)','Huyết khối','Giảm thể tích: đau bụng, Hct ↑','Albumin + furosemid khi phù nặng'],D]],
'Hội chứng thận hư trẻ em chủ yếu do tổn thương tối thiểu, đáp ứng tốt với prednisolon. Kháng corticoid cần sinh thiết thận; cảnh giác viêm phúc mạc tiên phát, huyết khối, giảm thể tích.');

M('vct','Viêm cầu thận cấp sau nhiễm liên cầu',[
['Viêm họng / da do liên cầu','1–3 tuần trước',Y],['Phức hợp miễn dịch','Lắng đọng cầu thận',O],['Hoạt hóa bổ thể','C3 ↓',P],['Viêm cầu thận','Tiểu máu, phù, THA',R],
['Biến chứng','Bệnh não THA, phù phổi, AKI',D]],
[['Chẩn đoán',['Nước tiểu màu xá xị, trụ hồng cầu','C3 giảm (về bình thường trong 8 tuần)','ASLO / anti-DNase B tăng'],G],['Điều trị',['Hạn chế muối – nước','Lợi tiểu furosemid','Hạ áp: nifedipin, amlodipin','Kháng sinh nếu còn nhiễm liên cầu'],B],['Sinh thiết khi',['C3 thấp kéo dài >8 tuần','Suy thận tiến triển nhanh','Protein niệu ngưỡng thận hư kéo dài'],R]],
'Sau nhiễm liên cầu 1–3 tuần, phức hợp miễn dịch lắng đọng cầu thận hoạt hóa bổ thể (C3 giảm), gây tiểu máu, phù, tăng huyết áp. Điều trị hỗ trợ; C3 phải về bình thường trong 8 tuần.');

M('nktntre','Nhiễm khuẩn tiết niệu ở trẻ em',[
['E. coli','',Y],['Trào ngược bàng quang – niệu quản','Dị tật tiết niệu',O],['Viêm thận – bể thận','Sốt có thể là triệu chứng duy nhất',R],['Sẹo thận','THA, suy thận về sau',D]],
[['Chẩn đoán',['Trẻ chưa tự tiểu: chọc hút trên xương mu','/ thông tiểu (không dùng túi để cấy)','Que thử + soi + cấy nước tiểu'],G],['Điều trị',['Uống được, ≥2–3 tháng: cephalosporin','uống / amoxicillin-clavulanat 7–14 ngày','<2 tháng / nặng: KS TM','(ampicillin + gentamicin / cefotaxim)'],B],['Hình ảnh',['Siêu âm sau đợt sốt đầu tiên','Chụp bàng quang ngược dòng (VCUG)','khi siêu âm bất thường / tái phát'],R]],
'Nhiễm khuẩn tiết niệu ở trẻ chủ yếu do E. coli, liên quan trào ngược bàng quang – niệu quản; sốt có thể là triệu chứng duy nhất. Lấy nước tiểu đúng cách, kháng sinh sớm, siêu âm sau đợt sốt đầu tiên để phòng sẹo thận.');

/* ---- Thần kinh ---- */
M('cogiatsot','Co giật do sốt',[
['6 tháng – 5 tuổi','Tiền sử gia đình',Y],['Sốt nhanh','Thường do virus',O],['Co giật đơn thuần','Toàn thể, <15 phút, 1 lần/24 giờ',G],['Co giật phức tạp','Cục bộ, >15 phút, tái phát trong 24 giờ',R]],
[['Xử trí cơn',['Đặt nằm nghiêng, không cho gì vào miệng','>5 phút: midazolam 0,3 mg/kg nhỏ mũi /','má (tối đa 10 mg) hoặc diazepam 0,5 mg/kg','hậu môn'],R],['Đánh giá',['Tìm nguyên nhân sốt','Chọc dịch não tủy khi có dấu màng não,','<12 tháng chưa tiêm Hib/phế cầu,','đã dùng kháng sinh'],B],['Tư vấn',['Lành tính, không tổn thương não','Tái phát ~30%','Hạ sốt không ngăn được co giật','Không dùng thuốc chống động kinh dự phòng'],G]],
'Co giật do sốt gặp ở trẻ 6 tháng – 5 tuổi; phân biệt thể đơn thuần (lành tính) và phức tạp. Cắt cơn khi trên 5 phút bằng midazolam hoặc diazepam; hạ sốt không ngăn được co giật.');

M('dknhi','Động kinh trẻ em',[
['Nguyên nhân','Di truyền, cấu trúc, chuyển hóa',Y],['Cơn vắng ý thức','3 Hz gai – sóng',B],['Co thắt ở trẻ nhũ nhi (West)','Loạn nhịp cao biên độ',R],['Động kinh lành tính vùng Rolando','Cơn ban đêm, mặt',G]],
[['Đánh giá',['Điện não đồ (ngủ, mất ngủ)','MRI sọ não (cơn cục bộ, <2 tuổi)','Chuyển hóa, di truyền khi gợi ý'],G],['Thuốc',['Vắng ý thức: ethosuximid / valproat','West: ACTH / prednisolon, vigabatrin','(xơ củ)','Cục bộ: levetiracetam, oxcarbazepin'],B],['Lưu ý',['Valproat: <2 tuổi nguy cơ độc gan','Carbamazepin làm nặng cơn vắng, giật cơ','Chế độ ăn ceton khi kháng thuốc'],R]],
'Động kinh trẻ em có nhiều hội chứng điện – lâm sàng đặc trưng theo tuổi (co thắt nhũ nhi West, vắng ý thức, Rolando). Chọn thuốc theo hội chứng; carbamazepin làm nặng cơn vắng và giật cơ.');

/* ---- Nội tiết ---- */
M('daythisom','Dậy thì sớm',[
['Dấu dậy thì','Nữ <8 tuổi, nam <9 tuổi',Y],['Trung ương','Hoạt hóa trục GnRH sớm',P],['Ngoại biên','Hormon sinh dục không qua GnRH',O],['Tuổi xương tăng','Cốt hóa sớm → thấp lúc trưởng thành',R]],
[['Đánh giá',['Tuổi xương (X-quang bàn tay)','LH cơ bản / sau kích thích GnRH','Estradiol / testosteron','Siêu âm tử cung – buồng trứng'],G],['Nguyên nhân',['Nữ: phần lớn vô căn trung ương','Nam: tỷ lệ thực thể cao → MRI sọ','Ngoại biên: tăng sản thượng thận bẩm','sinh, u, McCune–Albright'],B],['Điều trị',['GnRH agonist (leuprorelin, triptorelin)','khi tiến triển nhanh, tuổi xương tăng','Điều trị nguyên nhân (u)'],R]],
'Dậy thì sớm khi có dấu dậy thì ở nữ trước 8 tuổi, nam trước 9 tuổi; phân biệt trung ương (qua GnRH) và ngoại biên. Nam giới có tỷ lệ nguyên nhân thực thể cao, cần MRI sọ não.');

/* ---- Huyết học ---- */
M('tmtsnhi','Thiếu máu thiếu sắt trẻ em',[
['Dự trữ sắt cạn','6–24 tháng',Y],['Sữa bò sớm, ăn dặm kém sắt','',O],['Giun móc','Trẻ lớn',P],['Thiếu máu HC nhỏ','Ảnh hưởng phát triển thần kinh',R]],
[['Chẩn đoán',['Hb <110 g/L (6 tháng – 5 tuổi)','MCV ↓, ferritin <12–15 µg/L','RDW ↑, phân biệt thalassemia'],G],['Điều trị',['Sắt nguyên tố 3 mg/kg/ngày','(uống 1 lần, giữa bữa)','Hồng cầu lưới tăng sau 1 tuần,','Hb sau 4 tuần','Tiếp tục 3 tháng sau khi Hb bình thường'],B],['Phòng',['Bú mẹ + sắt cho trẻ non tháng từ 2 tuần','Không sữa bò tươi trước 12 tháng','Sữa bò <500 ml/ngày','Tẩy giun định kỳ'],R]],
'Thiếu máu thiếu sắt hay gặp ở trẻ 6–24 tháng do cạn dự trữ và chế độ ăn nghèo sắt (sữa bò sớm), ở trẻ lớn có giun móc. Sắt 3 mg/kg/ngày, tiếp tục 3 tháng sau khi Hb về bình thường.');

M('thalnhi','Thalassemia trẻ em',[
['Thể nặng','Biểu hiện 6–24 tháng',R],['Thiếu máu nặng','Gan lách to',D],['Tăng sinh tủy','Bộ mặt thalassemia',O],['Quá tải sắt','Tim, gan, nội tiết',K]],
[['Truyền máu',['Chỉ định: Hb <70 g/L × 2 lần hoặc','chậm lớn, biến dạng xương','Duy trì Hb trước truyền 95–105 g/L','HC lọc bạch cầu, hòa hợp nhóm phụ'],B],['Thải sắt',['Ferritin >1000 hoặc sau 10–20 lần truyền','Deferasirox (uống), deferoxamin (TDD)','MRI T2* tim, gan'],R],['Khác',['Cắt lách: cường lách, nhu cầu truyền','>200 ml/kg/năm (sau 5 tuổi)','Ghép tế bào gốc tạo máu: khỏi bệnh','Acid folic; không bổ sung sắt'],G]],
'Thalassemia thể nặng biểu hiện từ 6–24 tháng với thiếu máu nặng, gan lách to, biến dạng xương. Truyền máu duy trì Hb trước truyền 95–105 g/L và thải sắt; ghép tế bào gốc có thể chữa khỏi.');

M('itpnhi','Xuất huyết giảm tiểu cầu miễn dịch trẻ em',[
['Sau nhiễm virus / vaccine','1–4 tuần',Y],['Tự kháng thể','',P],['Tiểu cầu ↓ đột ngột','Trẻ khỏe, chấm xuất huyết',R],['Tự khỏi','~70–80% trong 6 tháng',G]],
[['Chẩn đoán',['Chỉ giảm tiểu cầu đơn độc','Phết máu bình thường (TC to)','Không gan lách hạch to → không cần','tủy đồ'],G],['Điều trị',['Không chảy máu / nhẹ: theo dõi','(dù TC <20)','Chảy máu niêm mạc: prednisolon','2–4 mg/kg/ngày × 5–7 ngày / IVIG 0,8–1 g/kg'],B],['Chảy máu nặng',['IVIG + methylprednisolon','Truyền tiểu cầu','Tránh aspirin, NSAID, tiêm bắp,','thể thao va chạm'],R]],
'ITP ở trẻ thường xuất hiện sau nhiễm virus, giảm tiểu cầu đột ngột ở trẻ khỏe mạnh và phần lớn tự khỏi. Không chảy máu thì theo dõi; chảy máu niêm mạc dùng corticoid hoặc IVIG.');

/* ---- Cấp cứu ---- */
M('palssoc','Sốc ở trẻ em – tiếp cận theo PALS',[
['Nhận diện sớm','Nhịp nhanh, CRT >2 giây, chi lạnh',R],['Còn bù','HA bình thường',O],['Mất bù','Tụt HA – dấu hiệu muộn',D],['Phân loại','Giảm thể tích, phân bố, tim, tắc nghẽn',P]],
[['Tụt HA ở trẻ',['Sơ sinh: tâm thu <60','1–12 tháng: <70','1–10 tuổi: <70 + (2 × tuổi)','>10 tuổi: <90'],G],['Xử trí',['O₂, đường truyền TM / trong xương','Bolus 10–20 ml/kg tinh thể, đánh giá lại','(ran, gan to → dừng)','Sốc tim: bolus 5–10 ml/kg chậm'],R],['Vận mạch',['Sốc lạnh: adrenalin 0,05–0,3 µg/kg/phút','Sốc nóng: noradrenalin','Sốc mất máu: truyền máu 10 ml/kg'],B]],
'Nhận diện sốc ở trẻ sớm qua nhịp nhanh và tưới máu kém; tụt huyết áp là dấu hiệu muộn. Bolus dịch 10–20 ml/kg có đánh giá lại, vận mạch theo kiểu sốc.');

M('phanvenhi','Sốc phản vệ trẻ em',[
['Dị nguyên','Thức ăn, thuốc, côn trùng',Y],['IgE – dưỡng bào','Histamin, tryptase',O],['Da – niêm','Mày đay, phù mạch',P],['Hô hấp','Thở rít, khò khè',R],
['Tuần hoàn','Tụt HA, sốc',D]],
[['Adrenalin tiêm bắp – NGAY',['0,01 mg/kg (1 mg/ml), tối đa 0,5 mg','Mặt ngoài đùi','Lặp lại mỗi 5 phút nếu không cải thiện','Bút tiêm: 0,15 mg (<25 kg) / 0,3 mg'],R],['Hỗ trợ',['Nằm ngửa, kê chân (khó thở: ngồi)','O₂, NaCl 0,9% 20 ml/kg','Kháng thụ thể không thay thế adrenalin','Không đáp ứng 2 liều: adrenalin truyền TM'],B],['Sau đó',['Theo dõi ≥6–12 giờ (phản ứng pha 2)','Kê bút adrenalin, kế hoạch xử trí','Chuyển khám dị ứng'],G]],
'Sốc phản vệ là phản ứng qua IgE gây tổn thương da, hô hấp, tuần hoàn. Adrenalin tiêm bắp 0,01 mg/kg ngay lập tức là điều trị then chốt; theo dõi phản ứng pha 2.');

M('ngodocnhi','Ngộ độc cấp trẻ em',[
['Thường do vô tình','1–5 tuổi',Y],['Vị thành niên','Cố ý',O],['Hội chứng ngộ độc','Gợi ý nhóm chất',P],['Thuốc nguy hiểm dù 1 viên','',R]],
[['"Một viên có thể chết"',['Chẹn kênh calci, chẹn beta','Sulfonylurea (hạ đường huyết)','Chống trầm cảm 3 vòng, opioid','Long não, methyl salicylat'],R],['Xử trí',['ABC, glucose mao mạch','Than hoạt 1 g/kg nếu <1 giờ, đường thở','an toàn','Không gây nôn','Liên hệ trung tâm chống độc'],B],['Giải độc đặc hiệu',['Paracetamol: N-acetylcystein','Opioid: naloxon 0,1 mg/kg','Sắt: deferoxamin','Phospho hữu cơ: atropin + pralidoxim'],G]],
'Ngộ độc ở trẻ nhỏ thường do vô tình, ở vị thành niên thường cố ý. Một số thuốc có thể gây tử vong dù chỉ một viên; xử trí ABC, than hoạt khi phù hợp và thuốc giải độc đặc hiệu.');

M('duoinuoc','Đuối nước',[
['Ngạt nước','',Y],['Thiếu oxy','Cơ chế chính',R],['Ngừng thở → ngừng tim','',D],['Tổn thương thứ phát','Phổi (ARDS), não',K]],
[['Hồi sức tại chỗ',['Thổi 5 hơi ngạt TRƯỚC khi ép tim','(khác người lớn)','Không cố tống nước ra','Cố định cột sống chỉ khi nghi chấn thương'],R],['Tại viện',['O₂, CPAP / thở máy','Theo dõi ≥6–8 giờ dù ổn (phù phổi muộn)','Ủ ấm; hạ thân nhiệt: hồi sức kéo dài'],B],['Phòng',['Giám sát trẻ khi gần nước','Rào ao, giếng','Dạy bơi, áo phao'],G]],
'Đuối nước gây thiếu oxy là cơ chế chính, dẫn đến ngừng thở rồi ngừng tim. Hồi sức ưu tiên thổi 5 hơi ngạt trước ép tim; theo dõi tại viện tối thiểu 6–8 giờ vì phù phổi muộn.');
})();
