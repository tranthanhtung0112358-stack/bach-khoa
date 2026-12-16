/* Hình đợt 18 – Nội khoa ít gặp / hiếm gặp: tim mạch, tiêu hóa, gan mật, huyết học */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';
/* S: chuỗi rút gọn "Tiêu đề|phụ đề;..." với màu xoay vòng */
const C=[Y,O,R,P,D,B,K];
const S=t=>t.split(';').map((x,i)=>{const [a,b]=x.split('|');return [a.trim(),(b||'').trim(),C[i%C.length]]});

/* ---- Tim mạch ---- */
M('vntm','Viêm nội tâm mạc nhiễm khuẩn',S('Tổn thương nội mạc|Van bệnh, van nhân tạo, tiêm chích;Huyết khối vô khuẩn|Tiểu cầu – fibrin;Vi khuẩn bám|Tụ cầu, liên cầu, Enterococcus;Sùi|Phá hủy van – hở van cấp;Thuyên tắc – miễn dịch|Não, lách, thận; Osler, Janeway, Roth'),
[['Duke 2023',['Chính: cấy máu điển hình ≥2 lần,','hình ảnh sùi / áp xe (siêu âm, PET-CT)','Phụ: yếu tố thuận lợi, sốt, mạch máu,','miễn dịch, vi sinh không điển hình'],G],['Kháng sinh 4–6 tuần',['Cấy máu 3 bộ TRƯỚC kháng sinh','Theo kinh nghiệm: ampicillin + cloxacillin','+ gentamicin (van tự nhiên)','Van nhân tạo: vancomycin + gentamicin + rifampicin'],B],['Phẫu thuật sớm',['Suy tim do hở van','Nhiễm trùng không kiểm soát (áp xe,','nấm, vi khuẩn kháng)','Sùi >10 mm kèm thuyên tắc'],R]],
'Vi khuẩn bám vào huyết khối vô khuẩn trên nội mạc tổn thương, tạo sùi phá hủy van và gây thuyên tắc, hiện tượng miễn dịch. Chẩn đoán theo Duke 2023; kháng sinh kéo dài và phẫu thuật sớm khi có chỉ định.');

M('vmnt','Viêm màng ngoài tim cấp',S('Nguyên nhân|Virus (hay gặp), lao, ure, sau NMCT, ung thư;Viêm lá thành – lá tạng|;Đau ngực kiểu màng ngoài tim|Giảm khi ngồi cúi;Tràn dịch|;Chèn ép tim|Tam chứng Beck, mạch nghịch'),
[['Chẩn đoán (≥2/4)',['Đau ngực điển hình','Tiếng cọ màng ngoài tim','ECG: ST chênh lên lan tỏa lõm, PR chênh xuống','Tràn dịch mới / nặng thêm'],G],['Điều trị',['Aspirin 750–1000 mg × 3 hoặc ibuprofen','600 mg × 3 (1–2 tuần, giảm dần)','+ Colchicin 0,5 mg × 1–2 × 3 tháng','Hạn chế gắng sức'],B],['Nguy cơ cao → nhập viện',['Sốt >38°C, tràn dịch lượng nhiều,','chèn ép tim','Không đáp ứng NSAID 1 tuần','Viêm cơ tim kèm (troponin ↑), chống đông'],R]],
'Viêm màng ngoài tim cấp phần lớn do virus, gây đau ngực giảm khi ngồi cúi, tiếng cọ và ST chênh lên lan tỏa. NSAID kèm colchicin giảm tái phát; cảnh giác chèn ép tim.');

M('blocknt','Block nhĩ thất',S('Độ I|PR >200 ms, mọi P đều dẫn;Độ II Mobitz I|PR dài dần rồi rớt nhịp (tại nút);Độ II Mobitz II|PR cố định, rớt đột ngột (dưới His);Độ III|Phân ly nhĩ – thất hoàn toàn;Hậu quả|Ngất (Adams–Stokes), đột tử'),
[['Nguyên nhân',['Thoái hóa hệ dẫn truyền (người già)','NMCT thành dưới (thường thoáng qua)','Thuốc: chẹn beta, chẹn Ca, digoxin','Tăng K⁺, Lyme, viêm cơ tim, sarcoid'],G],['Xử trí nhịp chậm có triệu chứng',['Atropin 1 mg TM (tối đa 3 mg) – kém','hiệu quả với block dưới His','Adrenalin / dopamin truyền','Tạo nhịp qua da → qua TM'],R],['Máy tạo nhịp vĩnh viễn',['Mobitz II, block độ III, block cao độ','Không cần: độ I, Mobitz I không','triệu chứng','Loại trừ nguyên nhân hồi phục trước'],B]],
'Block nhĩ thất từ độ I đến độ III; Mobitz II và block độ III nằm dưới bó His, nguy cơ ngất và đột tử, cần máy tạo nhịp vĩnh viễn. Loại trừ nguyên nhân hồi phục như thuốc và tăng kali trước.');

M('pvst','Nhịp nhanh kịch phát trên thất',S('Vòng vào lại|Nút nhĩ thất (AVNRT) / đường phụ (AVRT);Khởi phát – kết thúc đột ngột|150–250 lần/phút;QRS hẹp, đều|P ẩn / sau QRS;Ổn định?|Đánh giá huyết động'),
[['Không ổn định',['Sốc điện đồng bộ 50–100 J'],R],['Ổn định',['1. Nghiệm pháp phế vị cải tiến (nâng','chân sau Valsalva)','2. Adenosin 6 mg bolus nhanh → 12 mg','3. Verapamil / diltiazem / chẹn beta'],B],['Lâu dài',['Triệt đốt qua catheter (thành công >95%)','WPW + rung nhĩ: TRÁNH adenosin,','chẹn Ca, digoxin → procainamid / sốc điện'],G]],
'Nhịp nhanh kịch phát trên thất do vòng vào lại qua nút nhĩ thất hoặc đường phụ, QRS hẹp đều, khởi phát và kết thúc đột ngột. Nghiệm pháp phế vị, adenosin; triệt đốt điều trị khỏi.');

M('bctgian','Bệnh cơ tim giãn',S('Nguyên nhân|Di truyền, rượu, viêm cơ tim, hóa trị, chu sinh;Thất trái giãn|EF giảm;Suy tim tâm thu|;Hở van chức năng|;Loạn nhịp thất|Đột tử'),
[['Đánh giá',['Siêu âm tim: thất giãn, EF ≤40%','Loại trừ bệnh mạch vành (chụp vành / CT)','MRI tim: xơ hóa (LGE), viêm','Tầm soát gia đình nếu di truyền'],G],['Điều trị',['4 trụ cột suy tim (ARNI, chẹn beta,','MRA, SGLT2i)','Ngưng rượu, độc tố','Chống đông nếu huyết khối / rung nhĩ'],B],['Thiết bị',['ICD: EF ≤35% sau ≥3 tháng điều trị tối ưu','CRT: QRS ≥150 ms dạng block nhánh trái','Ghép tim giai đoạn cuối'],R]],
'Bệnh cơ tim giãn với thất trái giãn và giảm EF, do di truyền, rượu, viêm cơ tim, hóa trị hoặc chu sinh. Điều trị như suy tim EF giảm; ICD và CRT khi có chỉ định.');

M('hcm','Bệnh cơ tim phì đại',S('Đột biến gen sarcomer|Di truyền trội;Dày thất trái ≥15 mm|Không giải thích được;Tắc nghẽn đường ra|SAM van hai lá;Rối loạn chức năng tâm trương|;Loạn nhịp thất|Đột tử ở người trẻ, vận động viên'),
[['Khám',['Thổi tâm thu tăng khi Valsalva, đứng dậy','Giảm khi ngồi xổm, nâng chân','(ngược hẹp chủ)'],G],['Điều trị',['Chẹn beta / verapamil','Mavacamten (ức chế myosin)','Tránh giãn mạch, lợi tiểu liều cao,','digoxin, mất nước','Cắt cơ vách / gây nhồi máu vách bằng cồn'],B],['Phòng đột tử',['Đánh giá nguy cơ (ESC HCM Risk-SCD)','ICD: ngừng tim, nhịp nhanh thất, nguy cơ cao','Tầm soát người thân bậc 1'],R]],
'Bệnh cơ tim phì đại do đột biến gen sarcomer, dày thất trái, có thể tắc nghẽn đường ra do chuyển động ra trước của van hai lá. Thổi tâm thu tăng khi Valsalva; nguyên nhân đột tử ở người trẻ.');

M('tadmp','Tăng áp động mạch phổi',S('Nhóm 1|ĐM phổi nguyên phát, mô liên kết, tim bẩm sinh;Nhóm 2–3|Bệnh tim trái, bệnh phổi (hay gặp nhất);Nhóm 4|Thuyên tắc phổi mạn (CTEPH);Tái cấu trúc tiểu ĐM phổi|;Suy tim phải|'),
[['Chẩn đoán',['Siêu âm tim: vận tốc hở ba lá >2,8 m/s','Thông tim phải: mPAP >20 mmHg,','PVR >2 Wood (tiền mao mạch)','Xạ hình V/Q loại trừ CTEPH'],G],['Nhóm 1 – thuốc đặc hiệu',['Ức chế PDE5 (sildenafil, tadalafil)','Đối kháng endothelin (ambrisentan)','Prostacyclin, sotatercept','Phối hợp sớm'],B],['Nhóm khác',['Nhóm 2–3: điều trị bệnh nền','CTEPH: bóc nội mạc ĐM phổi,','nong bóng, riociguat'],R]],
'Tăng áp động mạch phổi được phân 5 nhóm; nhóm 2–3 (bệnh tim trái, bệnh phổi) hay gặp nhất. Chẩn đoán xác định bằng thông tim phải; thuốc đặc hiệu dành cho nhóm 1.');

M('amyloidtim','Bệnh tim amyloid',S('Lắng đọng amyloid|ATTR (transthyretin) / AL (chuỗi nhẹ);Dày thành thất|Điện thế thấp trên ECG;Rối loạn tâm trương|Suy tim EF bảo tồn;Dấu hiệu ngoài tim|Ống cổ tay hai bên, hẹp ống sống'),
[['Gợi ý',['Dày thất nhưng điện thế QRS thấp','Siêu âm: biến dạng dọc giảm, chừa mỏm','MRI: LGE lan tỏa dưới nội mạc','Không dung nạp thuốc hạ áp'],G],['Chẩn đoán',['Chuỗi nhẹ tự do, điện di miễn dịch','(loại trừ AL)','Xạ hình xương 99mTc-PYP độ 2–3 +','không có chuỗi nhẹ → ATTR'],B],['Điều trị',['ATTR: tafamidis, acoramidis','AL: hóa trị (daratumumab-CyBorD)','Lợi tiểu thận trọng'],R]],
'Amyloid lắng đọng ở tim (ATTR hoặc AL) gây dày thành thất với điện thế QRS thấp, suy tim EF bảo tồn. Xạ hình xương kèm loại trừ chuỗi nhẹ giúp chẩn đoán ATTR không cần sinh thiết.');

M('brugada','Hội chứng Brugada',S('Đột biến kênh Na⁺|SCN5A;Rối loạn tái cực thất phải|;ECG type 1|ST chênh vòm ≥2 mm V1–V2;Rung thất|Khi ngủ, sốt;Đột tử|Nam giới Đông Nam Á'),
[['Chẩn đoán',['Type 1 tự phát hoặc khi sốt','Test ajmalin / flecainid','Ghi V1–V2 ở KLS 2–3'],G],['Phòng',['Hạ sốt tích cực','Tránh thuốc chẹn Na⁺, rượu nhiều','(brugadadrugs.org)'],B],['ICD',['Ngừng tim được cứu sống','Ngất do loạn nhịp + type 1 tự phát','Quinidin khi bão điện học'],R]],
'Hội chứng Brugada do rối loạn kênh natri, ECG type 1 với ST chênh vòm ở V1–V2, nguy cơ rung thất khi ngủ hoặc sốt; gặp nhiều ở nam giới Đông Nam Á. Hạ sốt, tránh thuốc chẹn kênh natri; ICD khi nguy cơ cao.');

M('qtdai','Hội chứng QT dài bẩm sinh',S('Đột biến kênh ion|LQT1 (KCNQ1), LQT2, LQT3;QT kéo dài|QTc >480 ms;Xoắn đỉnh|Torsades de pointes;Ngất, đột tử|LQT1: bơi; LQT2: tiếng động; LQT3: ngủ'),
[['Chẩn đoán',['Điểm Schwartz','QTc (Bazett) nam >450, nữ >460 bất thường','Xét nghiệm gen, tầm soát gia đình'],G],['Điều trị',['Chẹn beta (nadolol, propranolol)','Tránh thuốc kéo dài QT (crediblemeds)','Giữ K⁺, Mg²⁺ bình thường','ICD khi ngừng tim / ngất dù chẹn beta'],B],['Xoắn đỉnh cấp',['MgSO₄ 2 g TM','Sốc điện nếu mất mạch','Tăng tần số (tạo nhịp, isoproterenol)','ở QT dài mắc phải'],R]],
'QT dài bẩm sinh do đột biến kênh ion, nguy cơ xoắn đỉnh, ngất và đột tử với yếu tố khởi phát khác nhau theo thể. Chẹn beta, tránh thuốc kéo dài QT; MgSO₄ cắt xoắn đỉnh.');

M('takotsubo','Hội chứng Takotsubo',S('Stress cảm xúc / thể chất|Phụ nữ sau mãn kinh;Bão catecholamin|;Giảm vận động mỏm|"Bình bạch tuộc";Giống NMCT cấp|ST chênh, troponin tăng nhẹ;Hồi phục|Vài ngày – tuần'),
[['Chẩn đoán',['Chụp vành: KHÔNG tắc nghẽn tương xứng','Bất thường vận động vượt vùng cấp máu','1 mạch','InterTAK score'],G],['Điều trị',['Hỗ trợ như suy tim','Tắc nghẽn đường ra: tránh thuốc tăng co','bóp, dùng chẹn beta, dịch','Huyết khối mỏm: chống đông'],B],['Biến chứng',['Sốc tim, phù phổi','Huyết khối thất trái','Loạn nhịp (QT dài)','Tái phát ~5–10%'],R]],
'Takotsubo do bão catecholamin sau stress, giảm vận động mỏm thất trái giống hình bình bạch tuộc; biểu hiện giống nhồi máu cơ tim nhưng không có tắc mạch vành tương xứng và thường hồi phục.');

M('myxoma','U nhầy nhĩ trái',S('U nguyên phát lành tính hay gặp nhất|;Bám vách liên nhĩ|Hố bầu dục;Tắc van hai lá động|Thay đổi theo tư thế;Thuyên tắc|Não, ngoại vi;Toàn thân|Sốt, sụt cân, IL-6 ↑'),
[['Lâm sàng',['Khó thở, ngất theo tư thế','"Tumor plop" đầu tâm trương','Giống hẹp hai lá'],G],['Chẩn đoán',['Siêu âm tim (qua thực quản)','MRI tim','Tái phát / nhiều ổ: phức hợp Carney'],B],['Điều trị',['Phẫu thuật cắt bỏ sớm (nguy cơ thuyên','tắc, đột tử)','Theo dõi siêu âm hằng năm'],R]],
'U nhầy nhĩ trái là u tim nguyên phát lành tính hay gặp nhất, bám vào vách liên nhĩ, gây tắc van hai lá theo tư thế, thuyên tắc và triệu chứng toàn thân. Cần phẫu thuật cắt bỏ sớm.');

M('vcmtoicap','Viêm cơ tim tối cấp',S('Virus / tự miễn / thuốc ức chế miễn dịch|;Viêm cơ tim lan tỏa|;Suy tim cấp nặng|EF giảm sâu, thất không giãn;Sốc tim, loạn nhịp|;Hồi phục tốt nếu qua được|'),
[['Chẩn đoán',['Troponin tăng cao, ECG thay đổi','Siêu âm: EF giảm, thành dày (phù)','MRI tim (tiêu chuẩn Lake Louise)','Sinh thiết cơ tim: tế bào khổng lồ, ái toan'],G],['Hỗ trợ tuần hoàn',['Vận mạch, tăng co bóp','ECMO VA sớm khi sốc kháng trị','Impella','Chuyển trung tâm có ECMO'],R],['Điều trị nguyên nhân',['Tế bào khổng lồ / ái toan / do thuốc','ức chế điểm kiểm soát: corticoid liều cao','Tránh gắng sức 3–6 tháng'],B]],
'Viêm cơ tim tối cấp gây suy tim nặng, sốc tim và loạn nhịp; nếu được hỗ trợ tuần hoàn (ECMO) qua giai đoạn cấp thì hồi phục tốt. Sinh thiết cơ tim giúp phát hiện thể cần corticoid.');

M('takayasu','Viêm động mạch Takayasu',S('Phụ nữ trẻ châu Á|<40 tuổi;Viêm u hạt thành ĐM lớn|ĐMC và nhánh;Hẹp – tắc – phình|;"Bệnh mạch vô mạch"|Mất mạch tay, chênh HA hai tay'),
[['Lâm sàng',['Đau cách hồi tay, chóng mặt','Chênh HA tâm thu hai tay >10 mmHg','Tiếng thổi ĐM dưới đòn, ĐMC','THA do hẹp ĐM thận'],G],['Chẩn đoán',['CTA / MRA ĐMC','PET-CT: hoạt động viêm','CRP, máu lắng (không luôn tăng)'],B],['Điều trị',['Prednisolon 0,5–1 mg/kg','+ methotrexat / tocilizumab / anti-TNF','Can thiệp mạch khi bệnh ổn định','Đo HA ở chi không hẹp'],R]],
'Takayasu là viêm u hạt động mạch lớn ở phụ nữ trẻ châu Á, gây hẹp – tắc – phình ĐMC và các nhánh, mất mạch tay, chênh huyết áp hai tay. Corticoid kèm thuốc ức chế miễn dịch.');

/* ---- Tiêu hóa ---- */
M('ucrc','Viêm loét đại trực tràng chảy máu',S('Rối loạn miễn dịch niêm mạc|Di truyền, hệ vi sinh;Viêm liên tục từ trực tràng|Chỉ niêm mạc;Tiêu chảy máu, mót rặn|;Đợt cấp nặng|Truelove–Witts;Biến chứng|Phình đại tràng nhiễm độc, ung thư'),
[['Đánh giá',['Nội soi + sinh thiết (Mayo)','Calprotectin phân','Loại trừ nhiễm trùng (C. difficile, CMV)'],G],['Điều trị',['Nhẹ – vừa: 5-ASA (mesalazin) uống + đặt','Đợt cấp: corticoid (budesonid MMX)','Duy trì: thiopurin, sinh học (anti-TNF,','vedolizumab, ustekinumab), JAK'],B],['Đợt cấp nặng',['Methylprednisolon TM','Ngày 3 không đáp ứng (Oxford):','infliximab / ciclosporin','Thất bại → cắt toàn bộ đại tràng'],R]],
'Viêm loét đại trực tràng là viêm niêm mạc liên tục từ trực tràng lên, gây tiêu chảy máu. 5-ASA cho nhẹ – vừa; đợt cấp nặng dùng corticoid tĩnh mạch, cứu vãn bằng infliximab/ciclosporin hoặc cắt đại tràng.');

M('crohn','Bệnh Crohn',S('Viêm xuyên thành|Từ miệng đến hậu môn;Tổn thương nhảy cóc|Hồi tràng cuối hay gặp;Đau bụng, tiêu chảy, sụt cân|;Biến chứng|Hẹp, rò, áp xe;Ngoài ruột|Khớp, da, mắt'),
[['Chẩn đoán',['Nội soi đại tràng – hồi tràng: loét','sâu, "đá lát"','MRI ruột non, nội soi viên nang','Sinh thiết: u hạt không bã đậu','Phân biệt LAO RUỘT ở Việt Nam'],G],['Điều trị',['Cảm ứng: corticoid / budesonid','Vừa – nặng: sinh học sớm (anti-TNF,','ustekinumab, risankizumab)','5-ASA ít hiệu quả','BỎ THUỐC LÁ'],B],['Ngoại khoa',['Hẹp, rò, áp xe','Cắt đoạn tối thiểu (tái phát)','Rò hậu môn phức tạp: seton + anti-TNF'],R]],
'Crohn là viêm xuyên thành, tổn thương nhảy cóc ở bất kỳ đoạn nào của ống tiêu hóa, hay gặp hồi tràng cuối; biến chứng hẹp, rò, áp xe. Ở Việt Nam cần phân biệt với lao ruột.');

M('apxegan','Áp xe gan (amip – vi khuẩn)',S('Vi khuẩn|Đường mật, Klebsiella, ĐTĐ;Amip|Entamoeba – từ đại tràng qua TM cửa;Ổ hoại tử mủ gan|;Sốt, đau HSP, gan to|;Vỡ|Phúc mạc, màng phổi, màng tim'),
[['Phân biệt',['Amip: nam trẻ, 1 ổ thùy phải,','huyết thanh (+)','Vi khuẩn: người già, nhiều ổ, cấy máu (+)','Klebsiella: lan mắt, màng não'],G],['Điều trị',['Amip: metronidazol 750 mg × 3 × 7–10','ngày → diệt kén lòng ruột','Vi khuẩn: ceftriaxon + metronidazol','4–6 tuần'],B],['Dẫn lưu',['Ổ >5 cm, dọa vỡ, không đáp ứng','Chọc hút / dẫn lưu qua da','Phẫu thuật khi vỡ'],R]],
'Áp xe gan vi khuẩn (thường từ đường mật, Klebsiella ở người ĐTĐ) và amip (từ đại tràng theo tĩnh mạch cửa). Kháng sinh kèm chọc hút hoặc dẫn lưu khi ổ lớn hoặc dọa vỡ.');

M('cothattamvi','Co thắt tâm vị (achalasia)',S('Mất neuron đám rối cơ ruột|;Cơ thắt dưới không giãn|;Mất nhu động thực quản|;Nuốt khó cả rắn và lỏng|Ợ thức ăn không tiêu;Thực quản giãn|Nguy cơ ung thư'),
[['Chẩn đoán',['Đo áp lực độ phân giải cao (Chicago v4)','– type I, II, III','X-quang: "mỏ chim"','Nội soi loại trừ giả co thắt (ung thư)'],G],['Điều trị',['Nong bóng hơi','Mổ cơ Heller nội soi + chống trào ngược','POEM qua nội soi (type III ưu tiên)','Botox: người già nguy cơ cao'],B]],
'Mất neuron đám rối cơ ruột làm cơ thắt dưới không giãn và mất nhu động, gây nuốt khó cả rắn và lỏng. Đo áp lực thực quản độ phân giải cao chẩn đoán và phân type; điều trị nong bóng, Heller hoặc POEM.');

M('ktdd','Ung thư dạ dày – tiếp cận nội khoa',S('H. pylori → viêm teo → dị sản|;Ung thư biểu mô tuyến|;Giai đoạn|TNM: CT, siêu âm nội soi;Tiến triển / di căn|Điều trị toàn thân'),
[['Sàng lọc – phát hiện sớm',['Diệt H. pylori','Nội soi nhuộm màu ở người nguy cơ','Theo dõi viêm teo, dị sản (OLGA/OLGIM)'],G],['Điều trị toàn thân',['Chu phẫu: FLOT','Di căn HER2 (+): trastuzumab + hóa trị','PD-L1 CPS ≥5: nivolumab + hóa trị','Claudin 18.2: zolbetuximab'],B],['Hỗ trợ',['Dinh dưỡng, giảm đau','Hẹp môn vị: stent','Chảy máu: nội soi, xạ trị'],R]],
'Ung thư dạ dày theo chuỗi Correa từ viêm teo do H. pylori. Điều trị toàn thân dựa trên dấu ấn sinh học (HER2, PD-L1, Claudin 18.2); hóa trị chu phẫu FLOT cho giai đoạn mổ được.');

M('ktdtt','Ung thư đại trực tràng – tầm soát và điều trị toàn thân',S('Polyp tuyến|;Ung thư|;Phân tầng phân tử|MSI, RAS, BRAF, HER2;Điều trị bổ trợ / di căn|'),
[['Tầm soát (45–75 tuổi)',['Nội soi đại tràng mỗi 10 năm','FIT hằng năm','Tiền sử gia đình bậc 1: từ 40 tuổi','Lynch: từ 20–25 tuổi'],G],['Toàn thân',['Bổ trợ giai đoạn III: CAPOX / FOLFOX','(3–6 tháng)','Di căn: FOLFOX/FOLFIRI','+ anti-EGFR (RAS hoang dại, bên trái)','hoặc bevacizumab'],B],['MSI-H / dMMR',['Miễn dịch (pembrolizumab) đầu tay','Trực tràng dMMR: dostarlimab có thể','tránh phẫu thuật'],R]],
'Tầm soát ung thư đại trực tràng từ 45 tuổi bằng nội soi hoặc FIT. Điều trị toàn thân phụ thuộc phân tầng phân tử: MSI-H dùng miễn dịch, RAS hoang dại bên trái thêm anti-EGFR.');

M('cdiff','Viêm đại tràng do Clostridioides difficile',S('Kháng sinh|Rối loạn hệ vi sinh;C. difficile phát triển|;Độc tố A, B|;Tiêu chảy, viêm giả mạc|;Nặng|Phình đại tràng nhiễm độc'),
[['Chẩn đoán',['Tiêu chảy ≥3 lần/24 giờ + dùng KS','GDH + độc tố / PCR','Nặng: BC >15 G/L, creatinin >133'],G],['Điều trị',['Fidaxomicin 200 mg × 2 × 10 ngày (ưu tiên)','hoặc vancomycin uống 125 mg × 4','Tối cấp: vancomycin 500 mg × 4 + metronidazol TM','Ngưng kháng sinh gây bệnh'],B],['Tái phát',['Fidaxomicin / vancomycin giảm dần','Bezlotoxumab','Ghép vi sinh vật phân','Rửa tay xà phòng (cồn không diệt bào tử)'],R]],
'Kháng sinh làm rối loạn hệ vi sinh, C. difficile phát triển tiết độc tố gây viêm đại tràng giả mạc. Fidaxomicin hoặc vancomycin uống; ghép vi sinh vật phân cho tái phát nhiều lần.');

M('whipple','Bệnh Whipple',S('Tropheryma whipplei|;Nam trung niên|;Thâm nhiễm đại thực bào|PAS (+) niêm mạc ruột non;Kém hấp thu|Tiêu chảy, sụt cân;Đa cơ quan|Khớp (sớm), thần kinh, tim'),
[['Gợi ý',['Đau khớp nhiều năm trước triệu chứng','tiêu hóa','Sụt cân, tiêu chảy, hạch to','Thần kinh: rung giật cơ mắt – hàm'],G],['Chẩn đoán',['Sinh thiết tá tràng: đại thực bào PAS (+)','PCR T. whipplei'],B],['Điều trị',['Ceftriaxon 2 tuần','→ cotrimoxazol 12 tháng','(hoặc doxycyclin + hydroxychloroquin)'],R]],
'Bệnh Whipple do Tropheryma whipplei, thâm nhiễm đại thực bào PAS dương tính ở niêm mạc ruột non gây kém hấp thu, kèm đau khớp, tổn thương thần kinh, tim. Điều trị ceftriaxon rồi cotrimoxazol kéo dài.');

M('celiac','Bệnh celiac',S('Gluten (lúa mì, lúa mạch)|HLA-DQ2/DQ8;Phản ứng miễn dịch|Transglutaminase mô;Teo nhung mao ruột non|Tá tràng – hỗng tràng;Kém hấp thu|Thiếu sắt, folat, loãng xương'),
[['Chẩn đoán',['Anti-tTG IgA + IgA toàn phần','(khi đang ăn gluten)','Sinh thiết tá tràng: Marsh'],G],['Biểu hiện',['Tiêu chảy, đầy bụng, sụt cân','Thiếu máu thiếu sắt kháng trị','Viêm da dạng herpes','Tăng men gan'],B],['Điều trị',['Chế độ ăn không gluten suốt đời','Bổ sung vi chất','Không đáp ứng: tuân thủ kém / celiac kháng trị'],R]],
'Celiac là phản ứng miễn dịch với gluten ở người mang HLA-DQ2/DQ8, gây teo nhung mao ruột non và kém hấp thu. Chẩn đoán bằng anti-tTG IgA và sinh thiết tá tràng khi đang ăn gluten.');

M('peutz','Hội chứng Peutz–Jeghers',S('Đột biến STK11|Trội nhiễm sắc thể thường;Polyp hamartoma|Ruột non chủ yếu;Đốm sắc tố|Môi, niêm mạc miệng;Biến chứng|Lồng ruột, chảy máu;Ung thư|Tiêu hóa, tụy, vú, buồng trứng'),
[['Chẩn đoán',['≥2 polyp hamartoma PJ','Đốm sắc tố + tiền sử gia đình','Xét nghiệm STK11'],G],['Giám sát',['Nội soi dạ dày, đại tràng, viên nang','ruột non từ 8 tuổi, mỗi 1–3 năm','Cắt polyp >1–1,5 cm (phòng lồng ruột)'],B],['Ung thư',['MRI / siêu âm nội soi tụy từ 30 tuổi','Vú, cổ tử cung, buồng trứng, tinh hoàn'],R]],
'Peutz–Jeghers do đột biến STK11, polyp hamartoma chủ yếu ở ruột non kèm đốm sắc tố môi – miệng; nguy cơ lồng ruột và nhiều loại ung thư. Giám sát nội soi từ 8 tuổi.');

M('zes','Hội chứng Zollinger–Ellison',S('U tiết gastrin|Tá tràng, tụy (tam giác gastrinoma);Gastrin ↑ → acid ↑↑|;Loét nhiều ổ, vị trí lạ|Hỗng tràng;Tiêu chảy|Acid bất hoạt lipase;MEN1|~25%'),
[['Chẩn đoán',['Gastrin máu >10 lần (ngưng PPI an toàn)','pH dạ dày <2','Test kích thích secretin','Gallium-68 DOTATATE PET'],G],['Điều trị',['PPI liều cao','Phẫu thuật cắt u nếu khu trú','Di căn: somatostatin analog'],B],['Nghĩ đến khi',['Loét nhiều ổ, tái phát, kháng trị','Loét kèm tiêu chảy','Không có H. pylori / NSAID','Tăng calci (MEN1)'],R]],
'U tiết gastrin gây tăng tiết acid, loét nhiều ổ ở vị trí bất thường kèm tiêu chảy; khoảng 25% liên quan MEN1. Gastrin máu tăng rất cao, test secretin; PPI liều cao và cắt u.');

M('tmmtnoi','Thiếu máu mạc treo – tiếp cận nội khoa',S('Thuyên tắc ĐM mạc treo tràng trên|Rung nhĩ (~50%);Huyết khối ĐM|Xơ vữa;Không tắc mạch (NOMI)|Sốc, vận mạch, lọc máu;Huyết khối TM mạc treo|Tăng đông;Hoại tử ruột|Lactat ↑ (muộn)'),
[['Nghi ngờ',['Đau dữ dội KHÔNG tương xứng khám bụng','Rung nhĩ, xơ vữa, người già','Lactat bình thường KHÔNG loại trừ'],G],['Chẩn đoán',['CTA bụng – ngay','D-dimer bình thường gần như loại trừ'],B],['Điều trị',['Heparin TM ngay','Can thiệp nội mạch / phẫu thuật tái thông','Phẫu thuật cắt ruột hoại tử, mổ nhìn lại','NOMI: papaverin trong ĐM'],R]],
'Thiếu máu mạc treo do thuyên tắc, huyết khối động mạch, nguyên nhân không tắc mạch hoặc huyết khối tĩnh mạch. Đau dữ dội không tương xứng khám bụng; chụp CTA ngay, heparin và tái thông sớm.');

/* ---- Gan mật – tụy ---- */
M('hcc','Ung thư biểu mô tế bào gan',S('Viêm gan B, C, rượu, MASLD|;Xơ gan|~80% HCC trên nền xơ gan;Khối gan|;Phân giai đoạn BCLC|'),
[['Chẩn đoán',['Tầm soát: siêu âm ± AFP mỗi 6 tháng','CT / MRI 4 pha: ngấm thuốc thì động','mạch, thải thuốc thì muộn (LI-RADS 5)','Không cần sinh thiết khi điển hình'],G],['BCLC 2022',['0–A: cắt gan, đốt sóng cao tần, ghép','gan (Milan)','B: nút mạch hóa chất (TACE)','C: atezolizumab + bevacizumab / durvalumab + tremelimumab'],B],['Phòng',['Vaccine viêm gan B','Kháng virus HBV, HCV','Kiểm soát rượu, chuyển hóa'],R]],
'Ung thư biểu mô tế bào gan phần lớn phát triển trên nền xơ gan do viêm gan B, C, rượu, MASLD. Chẩn đoán bằng hình ảnh điển hình (LI-RADS 5); điều trị theo giai đoạn BCLC.');

M('alf','Suy gan cấp',S('Nguyên nhân|Paracetamol, viêm gan virus (B, E), thuốc, nấm;Hoại tử tế bào gan lan rộng|;Rối loạn đông máu|INR ≥1,5;Bệnh não gan|Phù não;Suy đa tạng|'),
[['Định nghĩa',['INR ≥1,5 + bệnh não gan','Trên gan không xơ, <26 tuần','Tối cấp <7 ngày'],G],['Xử trí',['N-acetylcystein (cả nguyên nhân khác','paracetamol)','Phù não: đầu cao, NaCl ưu trương, Na 145–155','Không điều chỉnh INR thường quy','Kháng virus nếu HBV'],B],['Ghép gan (King\'s College)',['Liên hệ trung tâm ghép SỚM','Paracetamol: pH <7,3 / INR >6,5 +','creatinin >300 + bệnh não gan III–IV','Không paracetamol: INR >6,5 hoặc ≥3/5 tiêu chí'],R]],
'Suy gan cấp do hoại tử tế bào gan lan rộng (paracetamol, viêm gan virus, thuốc) gây rối loạn đông máu và bệnh não gan trên gan không xơ. Liên hệ trung tâm ghép sớm theo tiêu chuẩn King\'s College.');

M('sanlagan','Sán lá gan lớn',S('Fasciola|Ăn rau thủy sinh sống (rau ngổ, cải xoong);Ấu trùng xuyên thành ruột|;Di chuyển qua nhu mô gan|Ổ áp xe – "đường hầm";Vào đường mật|Tắc mật, viêm đường mật'),
[['Lâm sàng',['Đau HSP, sốt, mẩn ngứa','Bạch cầu ái toan tăng cao','Miền Trung Việt Nam lưu hành'],G],['Chẩn đoán',['Huyết thanh ELISA Fasciola','CT / siêu âm: ổ giảm âm hình chùm nho,','dạng đường hầm','Trứng trong phân (giai đoạn đường mật)'],B],['Điều trị',['Triclabendazol 10 mg/kg × 1–2 liều','Praziquantel KHÔNG hiệu quả','ERCP lấy sán trong đường mật'],R]],
'Sán lá gan lớn lây qua ăn rau thủy sinh sống, ấu trùng xuyên qua nhu mô gan tạo ổ dạng đường hầm rồi vào đường mật. Bạch cầu ái toan tăng; triclabendazol là thuốc điều trị (praziquantel không hiệu quả).');

M('dili','Viêm gan do thuốc',S('Thuốc / thảo dược|Kháng lao, amox-clav, NSAID, thuốc nam;Độc trực tiếp hoặc đặc ứng|;Tế bào gan / ứ mật / hỗn hợp|R = (ALT/ULN)/(ALP/ULN);Vàng da|Định luật Hy: tử vong ~10%'),
[['Phân loại R',['R ≥5: tế bào gan','R ≤2: ứ mật','2–5: hỗn hợp','RUCAM đánh giá quan hệ nhân quả'],G],['Xử trí',['Ngưng thuốc nghi ngờ – quan trọng nhất','Loại trừ virus, tự miễn, tắc mật','NAC cho suy gan cấp không do','paracetamol'],B],['Thuốc kháng lao',['Ngưng khi ALT >3 lần + triệu chứng','hoặc >5 lần không triệu chứng','Dùng lại tuần tự khi ALT <2 lần'],R]],
'Viêm gan do thuốc (bao gồm thuốc nam, thảo dược) theo kiểu tế bào gan, ứ mật hoặc hỗn hợp theo chỉ số R. Ngưng thuốc nghi ngờ là quan trọng nhất; vàng da kèm men gan tăng cao (định luật Hy) tiên lượng nặng.');

M('vtm','Viêm tụy mạn',S('Rượu, hút thuốc|Di truyền, tắc nghẽn;Viêm tái diễn → xơ hóa|;Đau bụng mạn|;Suy tụy ngoại tiết|Phân mỡ;Suy tụy nội tiết|ĐTĐ típ 3c'),
[['Chẩn đoán',['CT: vôi hóa tụy, giãn ống tụy','MRCP, siêu âm nội soi','Elastase phân giảm'],G],['Điều trị',['Bỏ rượu, thuốc lá','Giảm đau bậc thang','Men tụy (lipase 40.000–50.000 U/bữa)','Insulin'],B],['Biến chứng',['Nang giả tụy','Hẹp ống mật, tá tràng','Ung thư tụy (nguy cơ tăng)','Huyết khối TM lách'],R]],
'Viêm tụy tái diễn dẫn đến xơ hóa, gây đau bụng mạn, suy tụy ngoại tiết (phân mỡ) và nội tiết (ĐTĐ típ 3c). Bỏ rượu, thuốc lá; bổ sung men tụy, insulin.');

M('hemochromatosis','Bệnh nhiễm sắc tố sắt',S('Đột biến HFE|C282Y;Hepcidin ↓ → hấp thu sắt ↑|;Quá tải sắt|Gan, tim, tụy, khớp;"ĐTĐ đồng đen"|Xơ gan, ĐTĐ, sạm da'),
[['Chẩn đoán',['TSAT >45%, ferritin tăng','Xét nghiệm HFE','MRI gan định lượng sắt','Ferritin >1000: đánh giá xơ gan'],G],['Điều trị',['Trích máu 500 ml/tuần','Mục tiêu ferritin 50–100 µg/L','Thải sắt nếu không trích máu được'],B],['Lưu ý',['Tránh vitamin C, bổ sung sắt, rượu','Sò ốc sống (Vibrio vulnificus)','Tầm soát người thân bậc 1'],R]],
'Đột biến HFE làm giảm hepcidin, tăng hấp thu sắt gây quá tải sắt ở gan, tim, tụy, khớp (xơ gan, ĐTĐ, sạm da). Trích máu định kỳ đến ferritin 50–100 µg/L.');

M('buddchiari','Hội chứng Budd–Chiari',S('Tăng đông|Bệnh tăng sinh tủy (JAK2), PNH, thuốc tránh thai;Tắc đường ra TM gan|TM gan → TM chủ dưới;Sung huyết gan|Gan to đau;Cổ trướng|Protein dịch cao (SAAG ≥1,1)'),
[['Chẩn đoán',['Siêu âm Doppler TM gan','CT / MRI: thùy đuôi phì đại','Tìm nguyên nhân tăng đông (JAK2, PNH)'],G],['Điều trị bậc thang',['Chống đông ngay','Nong / đặt stent đoạn hẹp','TIPS','Ghép gan'],B]],
'Hội chứng Budd–Chiari là tắc đường ra tĩnh mạch gan, thường do tăng đông (bệnh tăng sinh tủy, PNH), gây sung huyết gan, gan to đau, cổ trướng. Điều trị bậc thang: chống đông, nong stent, TIPS, ghép gan.');

M('aih','Viêm gan tự miễn',S('Phụ nữ|;Tự kháng thể|ANA, ASMA (type 1); anti-LKM1 (type 2);IgG tăng|;Viêm gan mạn / cấp|Có thể suy gan cấp;Xơ gan|'),
[['Chẩn đoán',['Tự kháng thể, IgG tăng','Sinh thiết: viêm vách ngăn, tương bào,','hình hoa hồng','Loại trừ virus, thuốc'],G],['Điều trị',['Prednisolon + azathioprin','(budesonid nếu chưa xơ gan)','Kiểm tra TPMT trước azathioprin','Duy trì ≥2–3 năm'],B],['Kháng trị',['Mycophenolat, tacrolimus','Ghép gan'],R]],
'Viêm gan tự miễn hay gặp ở phụ nữ, có tự kháng thể và tăng IgG, biểu hiện từ viêm gan mạn đến suy gan cấp. Prednisolon kèm azathioprin đáp ứng tốt.');

M('pbc','Viêm đường mật nguyên phát (PBC)',S('Phụ nữ trung niên|;Tự miễn – AMA (+)|;Phá hủy ống mật nhỏ trong gan|;Ứ mật|ALP tăng, ngứa, mệt;Xơ gan|'),
[['Chẩn đoán',['ALP tăng + AMA (+) (>95%)','Không cần sinh thiết khi điển hình','Siêu âm loại trừ tắc mật ngoài gan'],G],['Điều trị',['Acid ursodeoxycholic 13–15 mg/kg/ngày','Đáp ứng kém: obeticholic acid,','elafibranor, seladelpar'],B],['Kèm theo',['Ngứa: cholestyramin, rifampicin','Loãng xương, thiếu vitamin tan trong dầu','Sjögren, bệnh tuyến giáp'],R]],
'PBC là bệnh tự miễn phá hủy ống mật nhỏ trong gan, chủ yếu ở phụ nữ trung niên, ALP tăng và AMA dương tính. Acid ursodeoxycholic là điều trị nền tảng.');

M('psc','Viêm đường mật xơ hóa nguyên phát',S('Nam trẻ|Liên quan viêm loét đại tràng (~70%);Viêm xơ hóa đường mật trong – ngoài gan|;Hẹp – giãn xen kẽ|"Chuỗi hạt";Ứ mật|;Biến chứng|Ung thư đường mật, đại tràng'),
[['Chẩn đoán',['MRCP: hẹp – giãn dạng chuỗi hạt','ALP tăng','Loại trừ nguyên nhân thứ phát (IgG4)'],G],['Theo dõi',['Nội soi đại tràng hằng năm (có UC)','MRI + CA 19-9 hằng năm (ung thư mật)','Siêu âm túi mật (polyp)'],B],['Điều trị',['Chưa có thuốc thay đổi diễn tiến','Hẹp ưu thế: nong ERCP + chải tế bào','Ghép gan'],R]],
'PSC là viêm xơ hóa đường mật trong và ngoài gan, hay gặp ở nam trẻ có viêm loét đại tràng; MRCP thấy hẹp – giãn dạng chuỗi hạt. Nguy cơ ung thư đường mật và đại tràng cần theo dõi định kỳ.');

/* ---- Huyết học ---- */
M('lxmcap','Lơ xê mi cấp',S('Đột biến tế bào gốc tạo máu|;Tế bào non ≥20% tủy|;Suy tủy|Thiếu máu, nhiễm trùng, xuất huyết;Thâm nhiễm|Lợi, gan lách, thần kinh;Cấp cứu|Bạch cầu tăng cao, ly giải u, DIC (APL)'),
[['Chẩn đoán',['Phết máu, tủy đồ','Dấu ấn miễn dịch (AML / ALL)','Di truyền tế bào, đột biến (FLT3, NPM1)'],G],['Cấp cứu',['APL (M3) – DIC: ATRA NGAY khi nghi','Ly giải u: dịch, allopurinol / rasburicase','Sốt giảm BC hạt: KS phổ rộng trong 1 giờ','BC >100 G/L: hạ bạch cầu'],R],['Điều trị',['AML: 7+3 (cytarabin + anthracyclin)','APL: ATRA + arsenic trioxid','ALL: đa hóa trị; Ph(+): TKI','Ghép tế bào gốc đồng loại'],B]],
'Lơ xê mi cấp do tế bào non chiếm ≥20% tủy gây suy tủy và thâm nhiễm. Cấp cứu gồm APL có DIC (ATRA ngay), hội chứng ly giải u, sốt giảm bạch cầu hạt và bạch cầu tăng rất cao.');

M('cml','Lơ xê mi kinh dòng tủy',S('Nhiễm sắc thể Philadelphia|t(9;22) – BCR-ABL1;Tyrosin kinase hoạt hóa liên tục|;Bạch cầu tăng đủ các giai đoạn|Lách to;Giai đoạn mạn → tăng tốc → chuyển cấp|'),
[['Chẩn đoán',['BC tăng, đủ dòng tủy, ưa base tăng','BCR-ABL1 (PCR) / Ph trên tủy','Lách to'],G],['Điều trị',['TKI: imatinib, nilotinib, dasatinib','Theo dõi BCR-ABL1 IS mỗi 3 tháng','Đáp ứng phân tử sâu: có thể ngưng TKI'],B],['Lưu ý',['Tuân thủ thuốc quyết định tiên lượng','Tương tác thuốc (CYP3A4)','Đột biến T315I: ponatinib, asciminib'],R]],
'CML do chuyển đoạn Philadelphia tạo BCR-ABL1 hoạt hóa tyrosin kinase liên tục, bạch cầu tăng đủ các giai đoạn và lách to. TKI giúp kiểm soát bệnh lâu dài.');

M('dauutuy','Đa u tủy xương',S('Tương bào ác tính|;Protein M|;CRAB|Calci ↑, suy thận, thiếu máu, tổn thương xương;Nhiễm trùng|Giảm Ig bình thường'),
[['Chẩn đoán (IMWG)',['Tương bào tủy ≥10% + CRAB hoặc','SLiM (≥60% tương bào, FLC ≥100, >1 ổ MRI)','Điện di, cố định miễn dịch, FLC','CT / PET toàn thân liều thấp'],G],['Điều trị',['Đủ điều kiện ghép: D-VRd → ghép tự thân','Không ghép: DRd / D-VRd','Bisphosphonat / denosumab','Duy trì lenalidomid'],B],['Cấp cứu',['Tăng calci: dịch, bisphosphonat','Suy thận trụ: dịch, điều trị nhanh','Chèn ép tủy: dexamethason, xạ trị','Tăng độ nhớt: thay huyết tương'],R]],
'Đa u tủy là tương bào ác tính tiết protein M, biểu hiện CRAB (tăng calci, suy thận, thiếu máu, tổn thương xương). Điều trị bộ ba – bộ bốn có daratumumab, ghép tự thân khi đủ điều kiện.');

M('ulympho','U lympho (Hodgkin và không Hodgkin)',S('Tế bào lympho ác tính|;Hạch to không đau|;Triệu chứng B|Sốt, mồ hôi đêm, sụt cân >10%;Hodgkin|Reed–Sternberg, lan liên tục;Không Hodgkin|DLBCL hay gặp nhất, lan không liên tục'),
[['Chẩn đoán',['Sinh thiết TRỌN hạch (không chọc hút','kim nhỏ)','PET-CT phân giai đoạn (Lugano)','LDH, HBV, HCV, HIV'],G],['Điều trị',['Hodgkin: ABVD / BV-AVD ± xạ trị','DLBCL: R-CHOP / Pola-R-CHP','Thể chậm (nang): theo dõi hoặc rituximab','Tái phát: CAR-T, ghép'],B],['Lưu ý',['Kháng virus dự phòng HBV với rituximab','Ly giải u','Dạ dày MALT: diệt H. pylori'],R]],
'U lympho gồm Hodgkin (tế bào Reed–Sternberg, lan liên tục) và không Hodgkin (DLBCL hay gặp nhất). Sinh thiết trọn hạch, phân giai đoạn bằng PET-CT; R-CHOP cho DLBCL.');

M('g6pd','Thiếu men G6PD',S('Di truyền liên kết X|Nam giới;NADPH ↓|Mất bảo vệ chống oxy hóa;Tác nhân oxy hóa|Thuốc, đậu tằm, nhiễm trùng;Tan máu cấp nội mạch|Tiểu sẫm màu;Thể Heinz, tế bào bị cắn|'),
[['Thuốc / chất cần tránh',['Primaquin, tafenoquin, dapson','Rasburicase, xanh methylen','Sulfonamid, nitrofurantoin','Đậu tằm, long não'],R],['Chẩn đoán',['Định lượng G6PD (sau tan máu 2–3 tháng','có thể bình thường giả)','Phết máu: thể Heinz, tế bào bị cắn'],G],['Điều trị',['Ngưng tác nhân','Truyền máu khi nặng','Bù dịch phòng suy thận','Vàng da sơ sinh: chiếu đèn, thay máu'],B]],
'Thiếu G6PD (di truyền liên kết X) làm giảm NADPH, hồng cầu mất bảo vệ chống oxy hóa và tan máu cấp khi gặp thuốc, đậu tằm, nhiễm trùng. Phòng bằng tránh tác nhân oxy hóa.');

M('hemophilia','Hemophilia',S('Di truyền liên kết X|A: thiếu VIII; B: thiếu IX;aPTT kéo dài|PT, tiểu cầu bình thường;Chảy máu khớp, cơ|;Bệnh khớp do chảy máu|;Chảy máu nội sọ|'),
[['Mức độ',['Nặng <1% · vừa 1–5% · nhẹ 5–40%','Nặng: chảy máu tự phát'],G],['Điều trị',['Yếu tố VIII / IX đậm đặc','Dự phòng định kỳ cho thể nặng','Emicizumab (A) tiêm dưới da','Nhẹ: desmopressin (A), tranexamic acid'],B],['Lưu ý',['Chất ức chế (kháng thể): rFVIIa, aPCC','Tránh tiêm bắp, NSAID, aspirin','Chảy máu đầu: bù yếu tố TRƯỚC khi CT'],R]],
'Hemophilia A (thiếu yếu tố VIII) và B (thiếu IX) di truyền liên kết X, aPTT kéo dài, chảy máu khớp và cơ. Bù yếu tố đông máu hoặc emicizumab; chảy máu đầu thì bù yếu tố trước khi chụp CT.');

M('ttp','Ban xuất huyết giảm tiểu cầu huyết khối (TTP)',S('Thiếu ADAMTS13|Tự kháng thể;Đa phân vWF siêu lớn|;Huyết khối vi mạch|;Tan máu vi mạch + giảm tiểu cầu|Mảnh vỡ HC;Thiếu máu não, tim, thận|'),
[['Nhận diện',['Mảnh vỡ HC + tiểu cầu thấp + LDH ↑','Coombs (–)','PLASMIC score ≥6 → điều trị ngay','ADAMTS13 <10%'],G],['Điều trị cấp cứu',['Thay huyết tương NGAY (không chờ','ADAMTS13)','Corticoid','Caplacizumab','Rituximab'],R],['Tránh',['Truyền tiểu cầu (trừ chảy máu đe dọa','tính mạng)'],D]],
'TTP do thiếu ADAMTS13, đa phân vWF siêu lớn gây huyết khối vi mạch, tan máu vi mạch và giảm tiểu cầu. Là cấp cứu: thay huyết tương ngay, corticoid, caplacizumab; tránh truyền tiểu cầu.');

M('hlh','Hội chứng thực bào máu (HLH)',S('Yếu tố khởi phát|EBV, nhiễm trùng, lymphoma, tự miễn;Hoạt hóa miễn dịch quá mức|Lympho T, đại thực bào;Bão cytokin|;Thực bào tế bào máu|;Suy đa tạng|'),
[['HLH-2004 (≥5/8)',['Sốt; lách to; giảm ≥2 dòng','TG ≥3 mmol/L / fibrinogen ≤1,5','Ferritin ≥500 (thường >10.000)','Thực bào máu; NK giảm; sCD25 ↑'],G],['Điều trị',['Dexamethason + etoposid (HLH-94)','Điều trị nguyên nhân','Anakinra / ruxolitinib','Ghép tủy (thể nguyên phát)'],B],['Gợi ý',['Sốt kéo dài + ferritin rất cao','Giảm tế bào máu tiến triển','HScore hỗ trợ chẩn đoán'],R]],
'HLH là hoạt hóa miễn dịch quá mức sau nhiễm trùng (EBV), lymphoma hoặc tự miễn, gây bão cytokin, thực bào tế bào máu và suy đa tạng; ferritin tăng rất cao. Điều trị dexamethason, etoposid và điều trị nguyên nhân.');

M('suytuy','Suy tủy xương (thiếu máu bất sản)',S('Tự miễn tế bào T|Thuốc, virus, benzen;Tế bào gốc tạo máu ↓|;Tủy nghèo tế bào|<25%;Giảm 3 dòng|Nhiễm trùng, chảy máu, thiếu máu'),
[['Chẩn đoán',['Sinh thiết tủy: nghèo tế bào, thay mỡ','Loại trừ: PNH, MDS, thiếu B12, xâm lấn tủy','Mức độ: nặng (BC hạt <0,5), rất nặng (<0,2)'],G],['Điều trị',['<40 tuổi có người cho phù hợp: ghép tủy','Còn lại: ATG + ciclosporin + eltrombopag','Hỗ trợ: truyền máu (lọc BC, chiếu xạ)'],B],['Lưu ý',['Kháng sinh sớm khi sốt','Thải sắt khi truyền nhiều','Theo dõi tiến triển MDS / PNH'],R]],
'Suy tủy xương chủ yếu do tự miễn tế bào T tấn công tế bào gốc, tủy nghèo tế bào, giảm 3 dòng. Ghép tủy cho người trẻ có người cho phù hợp; còn lại ATG, ciclosporin, eltrombopag.');

M('waldenstrom','Bệnh Waldenström',S('U lympho tương bào|Đột biến MYD88 L265P;IgM đơn dòng|;Tăng độ nhớt|Nhìn mờ, đau đầu, chảy máu niêm;Bệnh thần kinh, cryoglobulin|;Thiếu máu, gan lách hạch to|'),
[['Chẩn đoán',['IgM đơn dòng + tủy thâm nhiễm lympho','tương bào','MYD88 L265P'],G],['Điều trị',['Chỉ khi có triệu chứng','Bendamustin – rituximab / BTK (zanubrutinib)','Tăng độ nhớt: thay huyết tương'],B],['Lưu ý',['Rituximab có thể tăng IgM thoáng qua','(flare) → thay huyết tương trước nếu IgM cao'],R]],
'Waldenström là u lympho tương bào tiết IgM đơn dòng (đột biến MYD88), gây tăng độ nhớt, bệnh thần kinh, thiếu máu. Điều trị khi có triệu chứng; thay huyết tương khi tăng độ nhớt.');

M('vwd','Bệnh von Willebrand',S('Thiếu / bất thường vWF|Hay gặp nhất trong rối loạn đông máu di truyền;Tiểu cầu bám dính kém|;Yếu tố VIII ↓|vWF mang VIII;Chảy máu niêm mạc|Cam, rong kinh, sau nhổ răng'),
[['Phân loại',['Type 1: giảm số lượng (~75%)','Type 2: bất thường chức năng (2A, 2B,','2M, 2N)','Type 3: gần như không có'],G],['Chẩn đoán',['vWF:Ag, vWF hoạt tính, FVIII','Tỷ lệ hoạt tính/kháng nguyên <0,7: type 2','aPTT có thể bình thường'],B],['Điều trị',['Desmopressin (type 1) – test trước','Tranexamic acid','Cô đặc vWF/FVIII (type 3, phẫu thuật)','Rong kinh: thuốc tránh thai, vòng LNG'],R]],
'Von Willebrand là rối loạn đông máu di truyền hay gặp nhất, thiếu hoặc bất thường vWF làm tiểu cầu bám dính kém, gây chảy máu niêm mạc. Desmopressin cho type 1; cô đặc vWF cho type 3.');

M('pnh','Đái huyết sắc tố kịch phát ban đêm (PNH)',S('Đột biến PIG-A mắc phải|;Mất protein neo GPI|CD55, CD59;Bổ thể ly giải HC|Tan máu nội mạch;Bộ ba|Tan máu, huyết khối, suy tủy'),
[['Chẩn đoán',['Dòng chảy tế bào: mất CD55/CD59,','FLAER','Coombs (–), LDH ↑, haptoglobin ↓','Hemosiderin niệu'],G],['Biến chứng',['Huyết khối vị trí bất thường: TM gan','(Budd–Chiari), TM mạc treo, xoang não','Suy thận, tăng áp phổi'],R],['Điều trị',['Ức chế C5: eculizumab, ravulizumab','Ức chế C3 / yếu tố B (iptacopan)','Vaccine não mô cầu TRƯỚC điều trị','Ghép tủy: thể nặng'],B]],
'PNH do đột biến PIG-A mắc phải, hồng cầu mất CD55/CD59 nên bị bổ thể ly giải, gây tan máu nội mạch, huyết khối vị trí bất thường và suy tủy. Ức chế bổ thể, tiêm vaccine não mô cầu trước điều trị.');
})();
