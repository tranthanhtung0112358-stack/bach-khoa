/* Hình đợt 19 – Nội khoa ít gặp / hiếm gặp: thần kinh, thận, nội tiết, độc chất, dị ứng */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';
const C=[Y,O,R,P,D,B,K];
const S=t=>t.split(';').map((x,i)=>{const [a,b]=x.split('|');return [a.trim(),(b||'').trim(),C[i%C.length]]});

/* ---- Thần kinh ---- */
M('gbs','Hội chứng Guillain – Barré',S('Nhiễm trùng trước 1–4 tuần|Campylobacter, virus;Bắt chước phân tử|Kháng thể kháng ganglioside;Mất myelin / tổn thương sợi trục|;Liệt mềm hướng lên, đối xứng|Mất phản xạ;Suy hô hấp, rối loạn thần kinh tự chủ|'),
[['Chẩn đoán',['Dịch não tủy: phân ly đạm – tế bào','(protein ↑, tế bào <50) sau tuần 1','Điện cơ: mất myelin / sợi trục','Miller Fisher: liệt vận nhãn, thất điều, anti-GQ1b'],G],['Theo dõi – nguy cơ thở máy',['Dung tích sống <20 ml/kg','Quy tắc 20/30/40 (VC / MIP / MEP)','Liệt hành não, không nâng được đầu','EGRIS'],R],['Điều trị',['IVIG 0,4 g/kg × 5 ngày','hoặc thay huyết tương 5 lần','Corticoid KHÔNG hiệu quả','Dự phòng huyết khối, đau'],B]],
'Guillain–Barré là bệnh đa dây thần kinh tự miễn sau nhiễm trùng, liệt mềm hướng lên đối xứng, mất phản xạ, có thể suy hô hấp. Dịch não tủy phân ly đạm – tế bào; IVIG hoặc thay huyết tương, không dùng corticoid.');

M('nhuocco','Nhược cơ',S('Kháng thể kháng thụ thể acetylcholin|(hoặc MuSK, LRP4);Giảm dẫn truyền thần kinh – cơ|;Yếu cơ dao động|Tăng khi gắng sức, chiều;Mắt → toàn thân|Sụp mi, nhìn đôi;Cơn nhược cơ|Suy hô hấp'),
[['Chẩn đoán',['Kháng thể AChR / MuSK','Điện cơ: kích thích lặp lại giảm biên độ','Test túi đá (sụp mi)','CT ngực: u tuyến ức'],G],['Điều trị',['Pyridostigmin','Prednisolon, azathioprin','Cắt tuyến ức (AChR+, <65 tuổi)','Efgartigimod, eculizumab (kháng trị)'],B],['Cơn nhược cơ',['Theo dõi dung tích sống, đặt NKQ sớm','IVIG / thay huyết tương','Tránh: aminoglycosid, quinolon, macrolid,','magie, chẹn beta'],R]],
'Nhược cơ do kháng thể kháng thụ thể acetylcholin làm giảm dẫn truyền thần kinh – cơ, yếu cơ dao động tăng khi gắng sức. Cơn nhược cơ cần IVIG hoặc thay huyết tương; tránh thuốc làm nặng bệnh.');

M('wilson','Bệnh Wilson',S('Đột biến ATP7B|Lặn;Không thải đồng qua mật|Ceruloplasmin ↓;Đồng tích tụ gan|Viêm gan, xơ gan, suy gan cấp;Não|Run, loạn trương lực, tâm thần;Mắt|Vòng Kayser–Fleischer'),
[['Nghĩ đến khi',['<40 tuổi có bệnh gan / thần kinh không rõ','Suy gan cấp + tan máu Coombs (–),','ALP thấp'],G],['Chẩn đoán (Leipzig)',['Ceruloplasmin <0,2 g/L','Đồng niệu 24 giờ >100 µg','Vòng K–F (khám đèn khe)','Đồng trong gan, gen ATP7B'],B],['Điều trị suốt đời',['Thải đồng: D-penicillamin / trientin','Kẽm (duy trì, không triệu chứng)','Suy gan cấp: ghép gan','Tầm soát anh chị em ruột'],R]],
'Wilson do đột biến ATP7B làm đồng không thải được qua mật, tích tụ ở gan, não, mắt. Nghĩ đến ở người dưới 40 tuổi có bệnh gan hoặc thần kinh không rõ nguyên nhân; điều trị thải đồng suốt đời.');

M('parkinson','Bệnh Parkinson',S('Thoái hóa neuron dopamin|Chất đen;Thể Lewy|α-synuclein;Thiếu dopamin thể vân|;Run nghỉ, đơ cứng, chậm vận động|Bắt đầu một bên;Triệu chứng không vận động|Mất khứu, táo bón, RBD, trầm cảm'),
[['Chẩn đoán (MDS)',['Chậm vận động + run nghỉ / đơ cứng','Đáp ứng rõ với levodopa','Cờ đỏ: ngã sớm, liệt nhìn dọc, rối loạn','tự chủ nặng sớm → Parkinson không điển hình'],G],['Điều trị',['Levodopa/carbidopa (hiệu quả nhất)','Đồng vận dopamin, ức chế MAO-B','Biến chứng: dao động, loạn động','→ COMT-I, amantadin, DBS'],B],['Lưu ý',['Không ngưng levodopa đột ngột','Tránh haloperidol, metoclopramid','Loạn thần: quetiapin, clozapin'],R]],
'Parkinson do thoái hóa neuron dopamin ở chất đen với thể Lewy, gây run nghỉ, đơ cứng, chậm vận động bắt đầu một bên, kèm triệu chứng không vận động. Levodopa hiệu quả nhất; tránh thuốc chẹn dopamin.');

M('saSut','Sa sút trí tuệ',S('Alzheimer|~60%: amyloid, tau;Mạch máu|;Thể Lewy|Ảo giác, dao động, Parkinson;Trán – thái dương|Thay đổi nhân cách, người trẻ;Nguyên nhân hồi phục|B12, suy giáp, não úng thủy, trầm cảm'),
[['Đánh giá',['MMSE / MoCA','B12, TSH, giang mai, HIV, điện giải, Ca','MRI sọ não','Phân biệt mê sảng (cấp, dao động)'],G],['Điều trị',['Ức chế cholinesterase: donepezil,','rivastigmin, galantamin','Memantin (vừa – nặng)','Lecanemab, donanemab (Alzheimer sớm)'],B],['Chăm sóc',['Hỗ trợ người chăm sóc','Tránh kháng cholinergic, benzodiazepin','Thể Lewy: rất nhạy thuốc an thần kinh'],R]],
'Sa sút trí tuệ gồm Alzheimer, mạch máu, thể Lewy, trán – thái dương; luôn tìm nguyên nhân có thể hồi phục. Ức chế cholinesterase, memantin; tránh thuốc kháng cholinergic.');

M('vmnnl','Viêm màng não người lớn',S('Phế cầu, não mô cầu|Listeria (>50 tuổi, suy giảm miễn dịch);S. suis (Việt Nam)|;Viêm khoang dưới nhện|;Sốt, đau đầu, cứng gáy, rối loạn ý thức|;Biến chứng|Điếc, phù não, tử vong'),
[['Xử trí ban đầu',['Cấy máu → dexamethason → kháng sinh','(trong 1 giờ)','CT trước chọc dịch khi: GCS <10, dấu','khu trú, co giật mới, suy giảm miễn dịch'],R],['Kháng sinh',['Ceftriaxon 2 g × 2 + vancomycin','>50 tuổi / suy giảm miễn dịch: + ampicillin','(Listeria)','Dexamethason 10 mg mỗi 6 giờ × 4 ngày'],B],['Dịch não tủy vi khuẩn',['BC >1000, đa nhân','Protein ↑, glucose <0,4 lần máu','Lactat >3,5 mmol/L'],G]],
'Viêm màng não vi khuẩn ở người lớn do phế cầu, não mô cầu, Listeria và ở Việt Nam S. suis. Kháng sinh trong 1 giờ kèm dexamethason; không trì hoãn kháng sinh vì chờ CT.');

M('viemnaonl','Viêm não',S('Virus|HSV-1 (hay gặp nhất), VNNB, enterovirus;Tự miễn|Anti-NMDAR, LGI1;Viêm nhu mô não|;Sốt + thay đổi ý thức, hành vi|Co giật, dấu khu trú'),
[['Chẩn đoán',['Dịch não tủy: tăng lympho, protein','PCR HSV, kháng thể VNNB IgM','MRI: HSV – thái dương trong','Điện não đồ'],G],['Điều trị',['Acyclovir 10 mg/kg mỗi 8 giờ NGAY khi','nghi (14–21 ngày)','Chống co giật, kiểm soát phù não','PCR HSV âm sớm có thể giả → lặp lại'],R],['Tự miễn',['Nghĩ đến khi rối loạn tâm thần, co giật,','rối loạn vận động','Kháng thể trong máu + dịch não tủy','Corticoid, IVIG, thay huyết tương'],B]],
'Viêm não do virus (HSV-1 hay gặp nhất) hoặc tự miễn, biểu hiện sốt kèm thay đổi ý thức, hành vi, co giật. Acyclovir ngay khi nghi ngờ HSV; nghĩ viêm não tự miễn khi có rối loạn tâm thần, rối loạn vận động.');

M('xhdmn','Xuất huyết dưới nhện – tiếp cận nội khoa',S('Vỡ phình mạch|~85%;Đau đầu "như sét đánh"|Đỉnh <1 phút;Co thắt mạch|Ngày 3–14;Não úng thủy, tái vỡ|;Hạ natri|Mất muối não / SIADH'),
[['Chẩn đoán',['CT không cản quang (trong 6 giờ nhạy ~100%)','CT âm + nghi → chọc dịch: xanthochromia','CTA tìm phình mạch','Hunt–Hess, WFNS, Fisher'],G],['Xử trí',['Can thiệp phình mạch sớm (coil / kẹp)','trong 24–72 giờ','HA tâm thu <160 trước can thiệp','Nimodipin 60 mg mỗi 4 giờ × 21 ngày'],R],['Theo dõi',['Co thắt: Doppler xuyên sọ, thiếu máu','muộn → giữ đẳng tích, tăng HA','Não úng thủy: dẫn lưu não thất','Na⁺: tránh hạn chế dịch'],B]],
'Xuất huyết dưới nhện chủ yếu do vỡ phình mạch, đau đầu như sét đánh. Can thiệp phình mạch sớm để tránh tái vỡ; nimodipin phòng thiếu máu muộn do co thắt mạch; theo dõi não úng thủy và hạ natri.');

M('ms','Xơ cứng rải rác',S('Tự miễn – mất myelin TKTW|Phụ nữ trẻ;Tổn thương rải rác|Không gian và thời gian;Viêm thần kinh thị|Đau khi liếc mắt;Rối loạn cảm giác, vận động|Lhermitte, Uhthoff;Thể tái phát – thuyên giảm → tiến triển|'),
[['McDonald 2017',['Lan tỏa theo không gian và thời gian','MRI: quanh não thất, cạnh vỏ, hạ lều, tủy','Dải oligoclonal trong dịch não tủy'],G],['Đợt cấp',['Methylprednisolon 1 g/ngày × 3–5 ngày','Không đáp ứng: thay huyết tương'],B],['Điều trị thay đổi diễn tiến',['Ocrelizumab, natalizumab, ofatumumab','Fingolimod, cladribin','Interferon beta, glatiramer'],R]],
'Xơ cứng rải rác là bệnh tự miễn mất myelin hệ thần kinh trung ương, tổn thương lan tỏa theo không gian và thời gian, thường ở phụ nữ trẻ. Methylprednisolon cho đợt cấp; thuốc thay đổi diễn tiến bệnh.');

M('cjd','Bệnh Creutzfeldt–Jakob',S('Prion|Protein gấp sai;Tản phát (85%), di truyền, mắc phải|;Thoái hóa xốp não|;Sa sút nhanh + giật cơ|;Tử vong|<1 năm'),
[['Chẩn đoán',['MRI DWI: "dải băng vỏ não", nhân đuôi','RT-QuIC dịch não tủy (đặc hiệu cao)','Protein 14-3-3','Điện não: sóng nhọn chu kỳ'],G],['Xử trí',['Không có điều trị đặc hiệu','Chăm sóc giảm nhẹ','Báo cáo dịch tễ'],B],['Kiểm soát lây nhiễm',['Dụng cụ phẫu thuật thần kinh: quy trình','khử prion đặc biệt','Không hiến máu, mô'],R]],
'Creutzfeldt–Jakob do prion gây thoái hóa xốp não, sa sút trí tuệ tiến triển nhanh kèm giật cơ, tử vong trong vòng 1 năm. MRI DWI và RT-QuIC dịch não tủy giúp chẩn đoán.');

M('huntington','Bệnh Huntington',S('Lặp CAG gen HTT|Trội, hiện tượng tiền di truyền;Thoái hóa nhân đuôi|;Múa giật|;Rối loạn tâm thần|Trầm cảm, tự sát;Sa sút trí tuệ|'),
[['Chẩn đoán',['Lâm sàng + tiền sử gia đình','Xét nghiệm gen: CAG ≥40','MRI: teo nhân đuôi'],G],['Điều trị triệu chứng',['Múa giật: tetrabenazin, deutetrabenazin','Tâm thần: SSRI, an thần kinh','Vật lý trị liệu, ngôn ngữ'],B],['Tư vấn di truyền',['Xét nghiệm tiền triệu chứng cần tư vấn','Sàng lọc nguy cơ tự sát','Lựa chọn sinh sản'],R]],
'Huntington do lặp CAG trên gen HTT (di truyền trội), thoái hóa nhân đuôi gây múa giật, rối loạn tâm thần và sa sút trí tuệ. Điều trị triệu chứng; tư vấn di truyền trước xét nghiệm tiền triệu chứng.');

M('nmosd','Rối loạn phổ viêm tủy thị thần kinh (NMOSD)',S('Kháng thể AQP4|Tế bào hình sao;Viêm thần kinh thị nặng|Hai bên;Viêm tủy cắt ngang dài|≥3 đốt;Hội chứng vùng postrema|Nấc, nôn khó cầm;Tái phát nặng|Tàn phế'),
[['Chẩn đoán',['Anti-AQP4 IgG (+)','Âm tính: kiểm tra anti-MOG','MRI tủy: tổn thương dài ≥3 đốt'],G],['Đợt cấp',['Methylprednisolon liều cao','Thay huyết tương sớm'],B],['Phòng tái phát',['Eculizumab, inebilizumab, satralizumab','Rituximab, azathioprin','Thuốc điều trị MS (interferon, fingolimod)','có thể làm NẶNG NMOSD'],R]],
'NMOSD do kháng thể anti-AQP4, viêm thần kinh thị nặng, viêm tủy cắt ngang dài trên 3 đốt và hội chứng vùng postrema. Phân biệt với xơ cứng rải rác vì một số thuốc MS làm bệnh nặng hơn.');

M('antinmdar','Viêm não tự miễn (anti-NMDAR)',S('Phụ nữ trẻ|U quái buồng trứng;Kháng thể anti-NMDAR|;Tiền triệu giống cúm|;Rối loạn tâm thần → co giật|;Rối loạn vận động, tự chủ, giảm ý thức|Nhai, múa vờn miệng'),
[['Chẩn đoán',['Anti-NMDAR trong dịch não tủy (nhạy','hơn máu)','Dịch não tủy: tăng lympho','MRI thường bình thường, điện não "delta','brush"'],G],['Điều trị',['Bậc 1: methylprednisolon + IVIG / thay','huyết tương','Bậc 2: rituximab, cyclophosphamid','Cắt bỏ u quái'],B],['Lưu ý',['Hay bị chẩn đoán nhầm loạn thần','Siêu âm / MRI vùng chậu tìm u','Hồi phục chậm nhưng tốt'],R]],
'Viêm não anti-NMDAR hay gặp ở phụ nữ trẻ (liên quan u quái buồng trứng), diễn tiến từ rối loạn tâm thần đến co giật, rối loạn vận động và tự chủ. Miễn dịch trị liệu sớm và cắt u quái.');

M('als','Xơ cứng cột bên teo cơ (ALS)',S('Thoái hóa neuron vận động|Trên và dưới;Yếu cơ không đối xứng|;Teo cơ, rung giật bó cơ|Neuron dưới;Tăng phản xạ, Babinski|Neuron trên;Liệt hành não, suy hô hấp|'),
[['Chẩn đoán',['Lâm sàng neuron vận động trên + dưới','Điện cơ (Gold Coast)','Không rối loạn cảm giác, cơ vòng','Loại trừ bệnh tủy cổ, bệnh thần kinh vận động'],G],['Điều trị',['Riluzol, edaravon','Tofersen (đột biến SOD1)','Thở máy không xâm nhập','Mở thông dạ dày (PEG)'],B],['Chăm sóc',['Đa chuyên khoa','Lập kế hoạch chăm sóc trước','Giảm nhẹ'],R]],
'ALS là thoái hóa cả neuron vận động trên và dưới, gây yếu teo cơ, rung giật bó cơ kèm tăng phản xạ, cuối cùng liệt hành não và suy hô hấp; không rối loạn cảm giác. Riluzol, thở máy không xâm nhập, chăm sóc đa chuyên khoa.');

/* ---- Thận ---- */
M('iga','Bệnh thận IgA',S('IgA1 thiếu galactose|;Tự kháng thể – phức hợp miễn dịch|;Lắng đọng gian mạch|;Tiểu máu đại thể|Ngay sau nhiễm khuẩn hô hấp;Tiến triển|~30% suy thận sau 20 năm'),
[['Chẩn đoán',['Sinh thiết: IgA gian mạch (MEST-C)','Bổ thể bình thường','Tiểu máu "đồng thời" nhiễm trùng (khác','VCT sau liên cầu: 1–3 tuần)'],G],['Điều trị',['Ức chế RAA, SGLT2i','Sparsentan','Protein niệu >1 g sau tối ưu: budesonid','giải phóng đích / corticoid','Kiểm soát HA <120–130'],B],['Tiên lượng xấu',['Protein niệu >1 g/ngày','THA, eGFR giảm','Xơ hóa trên sinh thiết'],R]],
'Bệnh thận IgA do lắng đọng phức hợp miễn dịch IgA ở gian mạch, tiểu máu đại thể ngay khi nhiễm khuẩn hô hấp. Ức chế RAA, SGLT2i; protein niệu kéo dài trên 1 g/ngày tiên lượng xấu.');

M('thanhunl','Hội chứng thận hư người lớn',S('Bệnh cầu thận màng|Anti-PLA2R;Xơ hóa cầu thận ổ – đoạn|;Tổn thương tối thiểu|;Thứ phát|ĐTĐ, lupus, amyloid, HBV, thuốc;Protein niệu >3,5 g|Phù, tăng lipid, huyết khối'),
[['Chẩn đoán',['Sinh thiết thận (thường cần)','Anti-PLA2R (+): màng nguyên phát','(có thể không cần sinh thiết)','Tìm nguyên nhân thứ phát'],G],['Điều trị',['Hỗ trợ: ức chế RAA, lợi tiểu, statin','Chống đông khi albumin <20–25 (màng)','Màng: rituximab ± calcineurin','Tối thiểu / FSGS: corticoid'],B],['Biến chứng',['Huyết khối TM thận','Nhiễm trùng','Suy thận cấp'],R]],
'Hội chứng thận hư ở người lớn chủ yếu do bệnh cầu thận màng, FSGS, tổn thương tối thiểu và nguyên nhân thứ phát. Anti-PLA2R gợi ý bệnh màng nguyên phát; chống đông khi albumin rất thấp.');

M('rta','Toan ống thận',S('Type 1 (xa)|Không tiết H⁺ – pH niệu >5,5;Type 2 (gần)|Không hấp thu HCO₃⁻ – Fanconi;Type 4|Thiếu / kháng aldosteron – tăng K⁺;Toan chuyển hóa AG bình thường|'),
[['Đặc điểm',['Type 1: hạ K, sỏi thận, Sjögren, lupus','Type 2: hạ K, nhuyễn xương, tenofovir,','đa u tủy','Type 4: TĂNG K, ĐTĐ, ƯCMC, spironolacton'],G],['Đánh giá',['Khoảng trống anion niệu (Na + K − Cl)','Dương → giảm thải NH₄⁺ (thận)','Âm → mất HCO₃⁻ qua tiêu hóa'],B],['Điều trị',['Type 1: kiềm (citrat kali)','Type 2: bicarbonat liều cao + kali','Type 4: hạ K, fludrocortison, ngưng thuốc'],R]],
'Toan ống thận gây toan chuyển hóa AG bình thường: type 1 (ống xa, pH niệu >5,5, sỏi), type 2 (ống gần, Fanconi), type 4 (thiếu/kháng aldosteron, tăng kali). Khoảng trống anion niệu giúp phân biệt với mất qua tiêu hóa.');

M('vctcap','Viêm cầu thận tiến triển nhanh',S('Type I|Kháng màng đáy (anti-GBM);Type II|Phức hợp miễn dịch (lupus, IgA, sau nhiễm);Type III|ANCA (vi thể, GPA);Liềm tế bào|>50% cầu thận;Suy thận trong vài ngày – tuần|'),
[['Chẩn đoán khẩn',['Anti-GBM, ANCA, ANA, C3/C4','Sinh thiết thận khẩn','Ho ra máu → hội chứng phổi – thận'],G],['Điều trị',['Methylprednisolon xung 500–1000 mg × 3','+ cyclophosphamid / rituximab','Thay huyết tương: anti-GBM, xuất huyết','phế nang lan tỏa'],R],['Tiên lượng',['Creatinin lúc chẩn đoán càng cao càng','xấu','Điều trị trước khi cần lọc máu'],B]],
'Viêm cầu thận tiến triển nhanh với liềm tế bào, suy thận trong vài ngày – tuần; type I anti-GBM, type II phức hợp miễn dịch, type III ANCA. Sinh thiết khẩn và điều trị ức chế miễn dịch sớm.');

M('vtlupus','Viêm thận lupus',S('Phức hợp miễn dịch|Anti-dsDNA;Lắng đọng cầu thận|;Phân loại ISN/RPS I–VI|;Class III–IV|Tăng sinh – nặng nhất;Class V|Màng – hội chứng thận hư'),
[['Sinh thiết khi',['Protein niệu ≥0,5 g/ngày','Cặn nước tiểu hoạt động','Creatinin tăng không giải thích'],G],['Cảm ứng (III–IV)',['Methylprednisolon xung → prednisolon','+ mycophenolat hoặc cyclophosphamid','liều thấp (Euro-Lupus)','± belimumab / voclosporin / obinutuzumab'],B],['Nền tảng',['Hydroxychloroquin cho mọi bệnh nhân','Ức chế RAA, kiểm soát HA','Duy trì ≥3 năm'],R]],
'Viêm thận lupus do lắng đọng phức hợp miễn dịch, phân loại ISN/RPS; class III–IV tăng sinh nặng nhất. Cảm ứng bằng corticoid kèm mycophenolat hoặc cyclophosphamid; hydroxychloroquin cho mọi bệnh nhân.');

M('fabry','Bệnh Fabry',S('Thiếu α-galactosidase A|Liên kết X;Tích tụ Gb3|Nội mô, thận, tim, thần kinh;Đau đầu chi|Trẻ em;U mạch da, giảm tiết mồ hôi|;Protein niệu, phì đại thất, đột quỵ sớm|'),
[['Gợi ý',['Đau bỏng rát đầu chi từ nhỏ','Đục giác mạc hình xoáy','Phì đại thất trái không giải thích','Đột quỵ người trẻ'],G],['Chẩn đoán',['Nam: hoạt tính α-Gal A','Nữ: xét nghiệm gen GLA','Lyso-Gb3'],B],['Điều trị',['Enzyme thay thế (agalsidase)','Migalastat (đột biến phù hợp)','Bảo vệ thận, tim'],R]],
'Fabry do thiếu α-galactosidase A (liên kết X) làm tích tụ Gb3 ở nội mô, thận, tim, thần kinh: đau đầu chi, u mạch da, protein niệu, phì đại thất, đột quỵ sớm. Liệu pháp thay thế enzyme.');

M('alport','Hội chứng Alport',S('Đột biến collagen IV|COL4A5 (liên kết X);Màng đáy cầu thận bất thường|Tách lớp;Tiểu máu kéo dài|;Điếc tiếp nhận|;Bất thường mắt|Lồi giác mạc trước;Suy thận|Nam trẻ'),
[['Chẩn đoán',['Tiền sử gia đình, tiểu máu, điếc','Gen COL4A3/4/5','Sinh thiết: màng đáy tách lớp'],G],['Điều trị',['Ức chế RAA sớm làm chậm tiến triển','SGLT2i','Ghép thận'],B],['Lưu ý',['Sau ghép: có thể anti-GBM (hiếm)','Tầm soát gia đình'],R]],
'Alport do đột biến collagen IV làm màng đáy cầu thận bất thường, gây tiểu máu kéo dài, điếc tiếp nhận, bất thường mắt và suy thận ở nam trẻ. Ức chế RAA sớm làm chậm tiến triển.');

M('goodpasture','Hội chứng Goodpasture (bệnh kháng màng đáy)',S('Kháng thể anti-GBM|Collagen IV α3;Màng đáy cầu thận + phế nang|;Viêm cầu thận liềm|Suy thận nhanh;Xuất huyết phế nang|Ho ra máu;Yếu tố|Hút thuốc, hít hóa chất'),
[['Chẩn đoán',['Anti-GBM huyết thanh','Sinh thiết: IgG lắng đọng dạng dải','(thẳng) dọc màng đáy','ANCA (+) đồng thời ~30%'],G],['Điều trị khẩn',['Thay huyết tương hằng ngày','+ methylprednisolon + cyclophosphamid','Lọc máu khi cần'],R],['Tiên lượng',['Lọc máu lúc chẩn đoán + liềm 100% →','ít hồi phục thận','Ít tái phát'],B]],
'Kháng thể anti-GBM tấn công màng đáy cầu thận và phế nang, gây viêm cầu thận liềm và xuất huyết phế nang. Thay huyết tương khẩn kèm corticoid và cyclophosphamid.');

/* ---- Nội tiết ---- */
M('pheo','U tủy thượng thận (Pheochromocytoma)',S('U tế bào ưa crôm|Tủy thượng thận / cận hạch;Tiết catecholamin|;Cơn THA|Đau đầu, vã mồ hôi, hồi hộp;Biến chứng|Bệnh cơ tim, đột quỵ, cơn kịch phát;Di truyền ~40%|MEN2, VHL, NF1, SDH'),
[['Chẩn đoán',['Metanephrin tự do huyết tương / niệu','24 giờ (tăng >3 lần)','CT / MRI thượng thận','68Ga-DOTATATE nếu nghi cận hạch'],G],['Chuẩn bị mổ',['CHẸN ALPHA TRƯỚC (phenoxybenzamin,','doxazosin) 10–14 ngày','Sau đó chẹn beta nếu nhịp nhanh','Không chẹn beta trước alpha'],R],['Phẫu thuật',['Cắt thượng thận nội soi','Dịch, muối trước mổ','Hạ HA, hạ đường huyết sau mổ','Xét nghiệm gen'],B]],
'U tủy thượng thận tiết catecholamin gây cơn tăng huyết áp với đau đầu, vã mồ hôi, hồi hộp. Metanephrin chẩn đoán; chẹn alpha trước rồi mới chẹn beta trước khi mổ.');

M('suythuongthan','Suy thượng thận và cơn suy thượng thận cấp',S('Nguyên phát (Addison)|Tự miễn, lao, xuất huyết;Thứ phát|Ngưng corticoid, bệnh tuyến yên;Thiếu cortisol ± aldosteron|;Mệt, sụt cân, tụt HA|Hạ Na; tăng K (nguyên phát);Cơn cấp|Sốc, đau bụng, nôn'),
[['Chẩn đoán',['Cortisol 8 giờ sáng <140 nmol/L gợi ý','Test Synacthen: cortisol <500 sau 30–60 phút','ACTH cao (nguyên phát) / thấp (thứ phát)'],G],['Cơn cấp – KHÔNG chờ xét nghiệm',['Hydrocortison 100 mg TM ngay','→ 200 mg/24 giờ','NaCl 0,9% 1 L giờ đầu','Glucose nếu hạ đường huyết'],R],['Duy trì',['Hydrocortison 15–25 mg/ngày chia 2–3','Fludrocortison (nguyên phát)','"Quy tắc ngày ốm": gấp đôi liều','Thẻ cảnh báo, ống tiêm khẩn cấp'],B]],
'Suy thượng thận nguyên phát (Addison) hoặc thứ phát gây thiếu cortisol, mệt, tụt huyết áp, hạ natri. Cơn suy thượng thận cấp: hydrocortison 100 mg tĩnh mạch ngay, không chờ xét nghiệm.');

M('conn','Cường aldosteron nguyên phát',S('U tuyến tiết aldosteron / tăng sản hai bên|;Aldosteron ↑, renin ↓|;Giữ Na⁺, thải K⁺|;THA kháng trị|Hạ K (không luôn có);Tổn thương tim, thận|'),
[['Sàng lọc khi',['THA kháng trị, THA + hạ K','THA + u thượng thận phát hiện tình cờ','THA + ngưng thở khi ngủ'],G],['Chẩn đoán',['Tỷ số aldosteron/renin tăng','Xác nhận: test truyền muối','CT thượng thận','Lấy máu TM thượng thận chọn lọc → một bên?'],B],['Điều trị',['Một bên: cắt thượng thận nội soi','Hai bên: spironolacton / eplerenon','Bù kali'],R]],
'Cường aldosteron nguyên phát (u tuyến hoặc tăng sản hai bên) gây tăng huyết áp kháng trị, hạ kali. Sàng lọc bằng tỷ số aldosteron/renin; lấy máu tĩnh mạch thượng thận chọn lọc để quyết định phẫu thuật.');

M('pthcuong','Cường cận giáp',S('Nguyên phát|U tuyến (85%), tăng sản;PTH ↑ → Ca ↑, PO₄ ↓|;"Sỏi – xương – bụng – tâm thần"|;Thứ phát|Bệnh thận mạn, thiếu vitamin D;Tam phát|PTH tự chủ sau CKD kéo dài'),
[['Chẩn đoán nguyên phát',['Ca ↑ + PTH ↑ (hoặc không ức chế)','Calci niệu 24 giờ (loại trừ FHH)','Định vị: siêu âm, sestamibi, PET-choline'],G],['Phẫu thuật khi',['Có triệu chứng','Ca > giới hạn trên 0,25 mmol/L','Loãng xương, sỏi, eGFR <60','<50 tuổi'],B],['Không mổ',['Cinacalcet','Bisphosphonat (xương)','Uống nước, tránh lợi tiểu thiazid','Sau mổ: hội chứng xương đói'],R]],
'Cường cận giáp nguyên phát (thường do u tuyến) gây tăng PTH, tăng calci, giảm phospho; thứ phát do bệnh thận mạn, thiếu vitamin D. Phẫu thuật khi có triệu chứng hoặc đủ tiêu chuẩn.');

M('cushing','Hội chứng Cushing',S('Ngoại sinh|Corticoid – hay gặp nhất;Bệnh Cushing|U tuyến yên tiết ACTH;ACTH lạc chỗ|Ung thư phổi tế bào nhỏ, carcinoid;Thượng thận|U tuyến, ung thư;Cortisol thừa|Béo trung tâm, rạn đỏ tím, yếu cơ gốc'),
[['Sàng lọc (≥2 test)',['Ức chế dexamethason 1 mg qua đêm','(cortisol >50 nmol/L)','Cortisol nước bọt nửa đêm','Cortisol tự do niệu 24 giờ'],G],['Định nguyên nhân',['ACTH thấp → thượng thận (CT)','ACTH bình thường/cao → MRI tuyến yên,','lấy máu xoang đá dưới','Hạ K nặng → ACTH lạc chỗ'],B],['Điều trị',['Phẫu thuật nguyên nhân','Metyrapon, osilodrostat, ketoconazol','Sau mổ: thay thế glucocorticoid tạm thời'],R]],
'Hội chứng Cushing do corticoid ngoại sinh (hay gặp nhất), u tuyến yên tiết ACTH, ACTH lạc chỗ hoặc u thượng thận. Sàng lọc bằng ít nhất 2 test; ACTH giúp định nguyên nhân.');

M('nhangiap','Nhân giáp – ung thư tuyến giáp',S('Nhân giáp|Rất phổ biến, phần lớn lành;TSH|Thấp → xạ hình (nhân nóng);Siêu âm TI-RADS|;FNA – Bethesda|;Ung thư|Thể nhú (~85%), nang, tủy, không biệt hóa'),
[['FNA khi (TI-RADS)',['TR5 ≥1 cm · TR4 ≥1,5 cm','TR3 ≥2,5 cm','Đặc điểm nghi: giảm âm, bờ không đều,','vi vôi hóa, cao > rộng'],G],['Bethesda',['II lành: theo dõi','III–IV: lặp FNA / xét nghiệm phân tử /','phẫu thuật','V–VI: phẫu thuật'],B],['Điều trị ung thư biệt hóa',['Cắt thùy / toàn bộ tuyến giáp','I-131 theo nguy cơ','Ức chế TSH theo nguy cơ','Theo dõi thyroglobulin'],R]],
'Nhân giáp rất phổ biến, phần lớn lành tính. Đánh giá bằng TSH và siêu âm TI-RADS quyết định chọc hút tế bào; kết quả theo Bethesda. Ung thư thể nhú chiếm khoảng 85%, tiên lượng tốt.');

M('viemgiap','Viêm tuyến giáp',S('Bán cấp (De Quervain)|Sau virus, đau tuyến giáp;Không đau / sau sinh|Tự miễn;Pha nhiễm độc giáp|Giải phóng hormon dự trữ;Pha suy giáp|;Hồi phục|Phần lớn'),
[['Phân biệt với Basedow',['Xạ hình: bắt GIẢM (Basedow: tăng)','TRAb (–)','Bán cấp: máu lắng rất cao, đau'],G],['Điều trị',['Chẹn beta cho triệu chứng','KHÔNG dùng kháng giáp tổng hợp','Bán cấp: NSAID; đau nhiều: prednisolon','Suy giáp kéo dài: levothyroxin'],B],['Khác',['Do amiodaron (type 1 / 2)','Do ức chế điểm kiểm soát miễn dịch','Hashimoto (suy giáp mạn)'],R]],
'Viêm tuyến giáp (bán cấp có đau, không đau, sau sinh) giải phóng hormon dự trữ gây nhiễm độc giáp thoáng qua, sau đó suy giáp, phần lớn hồi phục. Xạ hình bắt giảm; không dùng thuốc kháng giáp.');

M('porphyria','Porphyria',S('Thiếu enzym tổng hợp hem|Cấp từng cơn: PBG deaminase;Yếu tố khởi phát|Thuốc, rượu, nhịn đói, kinh nguyệt;Tích tụ ALA, PBG|;Đau bụng dữ dội|Không có dấu thực thể;Thần kinh – tâm thần|Liệt, co giật, hạ Na'),
[['Gợi ý',['Đau bụng dữ dội + hạ Na + rối loạn tâm thần','Nước tiểu sẫm màu khi để ra ánh sáng','Mổ bụng trắng nhiều lần'],G],['Chẩn đoán',['PBG niệu tăng cao trong cơn'],B],['Điều trị',['Hemin TM','Glucose 300–400 g/ngày (trong khi chờ)','Ngưng thuốc khởi phát','Givosiran (tái phát nhiều)'],R]],
'Porphyria cấp từng cơn do thiếu enzym tổng hợp hem, cơn khởi phát bởi thuốc, rượu, nhịn đói; đau bụng dữ dội không dấu thực thể, triệu chứng thần kinh – tâm thần, hạ natri. PBG niệu tăng cao; hemin tĩnh mạch.');

M('todauchi','To đầu chi',S('U tuyến yên tiết GH|;IGF-1 ↑|;Phì đại xương, mô mềm|Tay chân to, hàm nhô;Chuyển hóa|ĐTĐ, THA, ngưng thở khi ngủ;Bệnh tim, ung thư đại tràng|'),
[['Chẩn đoán',['IGF-1 tăng theo tuổi','GH không ức chế <1 µg/L sau NPDN 75 g','MRI tuyến yên'],G],['Điều trị',['Phẫu thuật qua xương bướm','Somatostatin analog (octreotid)','Pegvisomant','Xạ trị'],B],['Theo dõi',['Nội soi đại tràng','Siêu âm tim','Thị trường (chèn giao thoa thị giác)'],R]],
'To đầu chi do u tuyến yên tiết GH, tăng IGF-1 gây phì đại xương và mô mềm, kèm rối loạn chuyển hóa, bệnh tim và nguy cơ ung thư đại tràng. Phẫu thuật qua xương bướm là điều trị đầu tay.');

M('prolactinoma','U tuyến yên tiết prolactin',S('U tuyến yên hay gặp nhất|;Prolactin ↑|;Ức chế GnRH|;Nữ: vô kinh, tiết sữa|Nam: giảm ham muốn, rối loạn cương;Macroadenoma|Nhìn mờ, bán manh hai thái dương'),
[['Chẩn đoán',['Loại trừ: có thai, thuốc (an thần kinh,','metoclopramid), suy giáp, suy thận','MRI tuyến yên','"Hook effect" khi u lớn: pha loãng mẫu'],G],['Điều trị',['Cabergolin (đầu tay)','Bromocriptin (khi muốn có thai)','Phẫu thuật: không đáp ứng, không dung nạp'],B],['Lưu ý',['Đáp ứng thuốc ngay cả u lớn','Theo dõi thị trường','Prolactin tăng nhẹ do chèn cuống'],R]],
'U tiết prolactin là u tuyến yên hay gặp nhất, ức chế GnRH gây vô kinh, tiết sữa ở nữ và giảm ham muốn ở nam. Loại trừ có thai, thuốc, suy giáp; cabergolin là điều trị đầu tay, kể cả u lớn.');

M('men','Đa u tuyến nội tiết (MEN 1, MEN 2)',S('MEN1 – gen menin|"3P": cận giáp, tụy, tuyến yên;MEN2A – RET|Ung thư tủy giáp, pheo, cận giáp;MEN2B – RET|Ung thư tủy giáp, pheo, u thần kinh niêm mạc, thể Marfan'),
[['MEN1',['Cường cận giáp (sớm nhất, hay gặp nhất)','U thần kinh nội tiết tụy (gastrinoma,','insulinoma)','U tuyến yên (prolactinoma)'],G],['MEN2',['Ung thư tủy giáp: calcitonin','Cắt tuyến giáp dự phòng theo đột biến','RET (2B: trước 1 tuổi)','Loại trừ pheo TRƯỚC mọi phẫu thuật'],B],['Tầm soát',['Xét nghiệm gen người thân','Giám sát hormon, hình ảnh định kỳ'],R]],
'MEN1 (gen menin) gồm u cận giáp, tụy, tuyến yên; MEN2 (gen RET) gồm ung thư tủy giáp, u tủy thượng thận, kèm cường cận giáp (2A) hoặc u thần kinh niêm mạc (2B). Loại trừ pheo trước mọi phẫu thuật.');

M('daithaonhat','Đái tháo nhạt',S('Trung ương|Thiếu ADH (chấn thương, phẫu thuật, u);Do thận|Kháng ADH (lithium, tăng Ca, hạ K);Không cô đặc nước tiểu|;Đa niệu >3 L, khát nhiều|ALTT niệu thấp;Tăng Na⁺|Khi không uống đủ'),
[['Chẩn đoán',['ALTT niệu <300, ALTT máu cao','Copeptin','Test nhịn nước → desmopressin:','tăng ALTT niệu >50% → trung ương'],G],['Điều trị',['Trung ương: desmopressin','Do thận: thiazid, giảm muối, ngưng lithium','(amilorid)','Phân biệt uống nhiều nguyên phát'],B],['Lưu ý',['Sau phẫu thuật tuyến yên: đáp ứng ba pha','Desmopressin quá liều → hạ Na','Không cắt nước bệnh nhân ĐTN'],R]],
'Đái tháo nhạt trung ương (thiếu ADH) hoặc do thận (kháng ADH) gây đa niệu nước tiểu loãng, tăng natri khi không uống đủ. Test nhịn nước – desmopressin hoặc copeptin phân biệt; desmopressin cho thể trung ương.');

/* ---- Độc chất – môi trường ---- */
M('paraquat','Ngộ độc paraquat',S('Uống paraquat|Thuốc diệt cỏ;Tạo gốc tự do|Chu trình oxy hóa – khử;Loét miệng – thực quản|;Suy thận, gan (ngày 1–5)|;Xơ phổi|Tử vong cao'),
[['Đánh giá',['Test dithionit nước tiểu (xanh)','Nồng độ paraquat máu','>20 ml dung dịch 20%: thường tử vong'],G],['Xử trí',['Rửa dạ dày sớm, than hoạt / đất Fuller','Lọc máu hấp phụ sớm (trong 4–6 giờ)','HẠN CHẾ OXY (tăng tổn thương phổi)','chỉ khi SpO₂ <85–88%'],R],['Khác',['Corticoid + cyclophosphamid: bằng chứng hạn chế','Chăm sóc giảm nhẹ khi xơ phổi'],B]],
'Paraquat tạo gốc tự do qua chu trình oxy hóa – khử, gây loét miệng, suy thận, gan và xơ phổi, tỷ lệ tử vong cao. Rửa dạ dày, than hoạt, lọc máu hấp phụ sớm; hạn chế oxy vì làm nặng tổn thương phổi.');

M('methanol','Ngộ độc methanol (rượu giả)',S('Methanol|Rượu pha cồn công nghiệp;Alcohol dehydrogenase|;Acid formic|;Toan chuyển hóa AG tăng nặng|Khoảng trống thẩm thấu ↑;Mù|"Bão tuyết", tổn thương thị thần kinh'),
[['Nghi ngờ',['Uống rượu không rõ nguồn gốc, nhiều','người cùng bị','Nhìn mờ, toan nặng, thở Kussmaul','12–24 giờ sau uống'],G],['Điều trị',['Fomepizol (hoặc ethanol) ức chế ADH','Lọc máu: toan nặng, mù, methanol >50 mg/dL','Bicarbonat khi pH <7,3','Acid folic / leucovorin'],R],['Báo cáo',['Báo y tế dự phòng – cảnh báo cộng đồng','Xét nghiệm người uống cùng'],B]],
'Methanol (rượu giả) chuyển hóa thành acid formic gây toan chuyển hóa AG tăng nặng và mù. Fomepizol hoặc ethanol ức chế alcohol dehydrogenase, lọc máu sớm; báo cáo để tìm người uống cùng.');

M('socnhiet','Say nắng – sốc nhiệt',S('Gắng sức / môi trường nóng|;Sinh nhiệt > thải nhiệt|;Thân nhiệt >40°C|;Rối loạn thần kinh trung ương|Mê sảng, co giật, hôn mê;Suy đa tạng|Tiêu cơ vân, DIC, suy thận, gan'),
[['Phân biệt',['Kiệt sức do nóng: tỉnh, <40°C','Sốc nhiệt: rối loạn ý thức + >40°C','Đo nhiệt độ trung tâm (trực tràng)'],G],['Làm mát NGAY',['Ngâm nước lạnh – nhanh nhất (gắng sức)','Phun nước + quạt (cổ điển)','Mục tiêu <39°C trong 30 phút','Ngừng ở 38,5–39°C tránh hạ thân nhiệt'],R],['Lưu ý',['Thuốc hạ sốt KHÔNG hiệu quả','Theo dõi CK, creatinin, đông máu, gan','"Làm mát trước, vận chuyển sau"'],B]],
'Sốc nhiệt khi thân nhiệt trên 40°C kèm rối loạn thần kinh trung ương, dẫn đến suy đa tạng. Làm mát ngay (ngâm nước lạnh) đưa nhiệt độ dưới 39°C trong 30 phút; thuốc hạ sốt không hiệu quả.');

M('ongdot','Ong đốt',S('Nọc ong|Melittin, phospholipase, amin;Phản vệ|Kể cả 1 vết đốt;Ngộ độc trực tiếp|Nhiều vết đốt (ong vò vẽ);Tan máu, tiêu cơ vân|;Suy thận cấp, suy gan|'),
[['Phân loại',['Phản vệ: adrenalin tiêm bắp ngay','Ong vò vẽ >20 vết (người lớn) /','>10 (trẻ): nhập viện, theo dõi ≥48–72 giờ'],G],['Xử trí độc tính',['Bù dịch, mục tiêu nước tiểu','1–2 ml/kg/giờ','Theo dõi CK, creatinin, Hb, nước tiểu','Lọc máu sớm khi suy thận / tiêu cơ vân nặng'],R],['Tại chỗ',['Lấy ngòi (ong mật)','Chườm lạnh','Kháng histamin'],B]],
'Nọc ong gây phản vệ (kể cả một vết đốt) hoặc ngộ độc trực tiếp khi bị nhiều vết đốt (ong vò vẽ): tan máu, tiêu cơ vân, suy thận cấp. Nhập viện theo dõi, bù dịch, lọc máu sớm khi cần.');

M('serotonin','Hội chứng serotonin',S('Thuốc tăng serotonin|SSRI, SNRI, tramadol, linezolid, MAOI;Phối hợp / quá liều|;Kích thích thần kinh – cơ|Rung giật, tăng phản xạ (chi dưới);Thần kinh tự chủ|Sốt, vã mồ hôi, nhịp nhanh, tiêu chảy;Thay đổi ý thức|Khởi phát nhanh <24 giờ'),
[['Hunter',['Rung giật tự phát','Rung giật cảm ứng + kích động / vã mồ hôi','Rung giật nhãn cầu + kích động','Run + tăng phản xạ; tăng trương lực + sốt >38'],G],['Phân biệt',['An thần kinh ác tính: chậm (ngày), đơ cứng','"ống chì", giảm phản xạ','Kháng cholinergic: da khô, đồng tử giãn'],B],['Điều trị',['Ngưng thuốc','Benzodiazepin','Cyproheptadin 12 mg → 2 mg mỗi 2 giờ','Sốt >41°C: an thần, giãn cơ, NKQ'],R]],
'Hội chứng serotonin do phối hợp hoặc quá liều thuốc tăng serotonin, khởi phát nhanh với rung giật, tăng phản xạ, sốt, rối loạn ý thức. Ngưng thuốc, benzodiazepin, cyproheptadin; phân biệt hội chứng an thần kinh ác tính.');

M('cyanid','Ngộ độc cyanid',S('Ngạt khói cháy|Sắn, hạnh nhân đắng, hóa chất;Ức chế cytochrom oxidase|;Tế bào không dùng được O₂|;Toan lactic nặng|Lactat >8 mmol/L;Co giật, hôn mê, ngừng tim|SpO₂ có thể bình thường'),
[['Nghi ngờ',['Ngạt khói kín + rối loạn ý thức','Lactat rất cao, SvO₂ cao (máu TM đỏ tươi)','Khởi phát nhanh'],G],['Điều trị',['O₂ 100%','Hydroxocobalamin 5 g TM trong 15 phút','(nước tiểu đỏ)','Natri thiosulfat'],R],['Lưu ý',['Nitrit tạo methemoglobin: tránh khi','ngạt khói (kèm CO)','Sắn: ngâm, luộc kỹ'],B]],
'Cyanid ức chế cytochrom oxidase làm tế bào không dùng được oxy, gây toan lactic nặng, co giật, ngừng tim; gặp trong ngạt khói cháy, ăn sắn. Oxy 100% và hydroxocobalamin tĩnh mạch.');

M('canoc','Ngộ độc cá nóc',S('Tetrodotoxin|Gan, buồng trứng, da cá nóc;Chẹn kênh Na⁺|;Tê môi, lưỡi|10–45 phút;Liệt hướng lên|;Suy hô hấp|Tỉnh táo dù liệt'),
[['Phân độ',['1: tê quanh miệng','2: tê lan, liệt vận động sớm','3: liệt mềm, suy hô hấp, tụt HA','4: hôn mê, ngừng tim'],G],['Xử trí',['Không có thuốc giải độc','Than hoạt nếu đến sớm','Đặt NKQ – thở máy sớm khi liệt','Hồi phục hoàn toàn trong 24–72 giờ'],R],['Lưu ý',['Bệnh nhân tỉnh dù không cử động được','→ an thần khi thở máy','Ngừng tim: hồi sức kéo dài'],B]],
'Tetrodotoxin trong cá nóc chẹn kênh natri gây tê quanh miệng rồi liệt hướng lên, suy hô hấp trong khi bệnh nhân vẫn tỉnh. Không có thuốc giải độc; thở máy hỗ trợ, hồi phục hoàn toàn trong 24–72 giờ.');

M('coc','Ngộ độc cóc',S('Bufadienolid|Da, gan, trứng cóc;Ức chế Na⁺/K⁺-ATPase|Như digoxin;Tiêu hóa|Nôn, đau bụng;Loạn nhịp|Nhịp chậm, block AV, rung thất;Tăng K⁺|Tiên lượng xấu'),
[['Đánh giá',['ECG liên tục','Kali máu (tăng = nặng)','Nồng độ digoxin (phản ứng chéo)'],G],['Xử trí',['Than hoạt sớm','Atropin cho nhịp chậm','Tạo nhịp tạm thời','Digoxin Fab (nếu có): hiệu quả'],R],['Thận trọng',['Calci TM khi tăng K: còn tranh luận','Điều trị tăng K bằng insulin – glucose','Theo dõi ít nhất 12–24 giờ'],B]],
'Bufadienolid trong cóc ức chế Na⁺/K⁺-ATPase như digoxin, gây nôn, nhịp chậm, block nhĩ thất, rung thất và tăng kali. Than hoạt, atropin, tạo nhịp; kháng thể digoxin Fab nếu có.');

M('langon','Ngộ độc lá ngón',S('Gelsemium elegans|Ăn nhầm lá, uống rượu ngâm;Alkaloid (koumin, gelsemin)|Ức chế thần kinh;Chóng mặt, nhìn đôi, sụp mi|Giãn đồng tử;Yếu cơ, co giật|;Suy hô hấp|Nguyên nhân tử vong'),
[['Lâm sàng',['Khởi phát nhanh (30 phút – 1 giờ)','Sụp mi, nhìn đôi, đồng tử giãn','Yếu cơ hô hấp'],G],['Xử trí',['Rửa dạ dày, than hoạt sớm','Đặt NKQ – thở máy sớm','Co giật: benzodiazepin','Không có thuốc giải độc đặc hiệu'],R],['Lưu ý',['Hay gặp ở miền núi phía Bắc','Thở máy kịp thời → hồi phục tốt'],B]],
'Alkaloid lá ngón (Gelsemium elegans) ức chế thần kinh gây chóng mặt, nhìn đôi, sụp mi, giãn đồng tử, yếu cơ và suy hô hấp. Không có thuốc giải độc; thở máy kịp thời thì hồi phục tốt.');

M('namdoc','Ngộ độc nấm độc',S('Khởi phát muộn >6 giờ|Amanita – amatoxin (nguy hiểm);Pha tiêu hóa|Tiêu chảy, nôn 6–24 giờ;Pha "lui bệnh" giả|;Suy gan cấp|Ngày 2–4;Khởi phát sớm <6 giờ|Thường lành tính hơn'),
[['Nguyên tắc',['Khởi phát >6 giờ = nghi amatoxin','đến khi chứng minh ngược lại','Mang mẫu nấm, ảnh','Tìm người ăn cùng'],R],['Amatoxin',['Than hoạt đa liều','Silibinin TM / N-acetylcystein','Bù dịch tích cực','Suy gan: liên hệ ghép gan'],D],['Khởi phát sớm',['Muscarin: vã mồ hôi, chảy nước bọt,','nhịp chậm → atropin','Tiêu hóa đơn thuần: bù dịch'],B]],
'Ngộ độc nấm khởi phát muộn trên 6 giờ cần nghi amatoxin (Amanita): pha tiêu hóa, giai đoạn lui bệnh giả, rồi suy gan cấp ngày 2–4. Than hoạt đa liều, silibinin hoặc NAC, liên hệ ghép gan.');

M('sotcaoactinh','Sốt cao ác tính',S('Đột biến RYR1|Di truyền trội;Thuốc mê bốc hơi, succinylcholin|;Giải phóng Ca²⁺ không kiểm soát|Lưới cơ tương;Tăng chuyển hóa cơ|EtCO₂ tăng – dấu hiệu sớm;Sốt, co cứng, tiêu cơ vân, tăng K|'),
[['Nhận diện trong mổ',['EtCO₂ tăng không giải thích','Nhịp nhanh, co cứng cơ cắn','Sốt (muộn)','Toan hỗn hợp, tăng K'],G],['Xử trí',['Ngưng thuốc gây mê bốc hơi, tăng','thông khí O₂ 100%','Dantrolen 2,5 mg/kg TM, lặp đến 10 mg/kg','Làm mát, điều trị tăng K, loạn nhịp'],R],['Sau đó',['Theo dõi ICU 24 giờ (tái phát)','Tư vấn gia đình, test co cơ','Lần sau: gây mê không kích hoạt'],B]],
'Sốt cao ác tính do đột biến RYR1, thuốc mê bốc hơi hoặc succinylcholin gây giải phóng calci không kiểm soát trong cơ. EtCO₂ tăng là dấu hiệu sớm; dantrolen tĩnh mạch ngay.');

/* ---- Dị ứng – miễn dịch ---- */
M('dress','Hội chứng DRESS',S('Thuốc|Allopurinol, carbamazepin, phenytoin, vancomycin;2–8 tuần sau dùng|;Tái hoạt HHV-6|;Sốt, ban lan rộng, phù mặt|;Ái toan ↑, tổn thương tạng|Gan, thận, phổi, tim'),
[['RegiSCAR',['Sốt, hạch to, ban >50% cơ thể','Ái toan, lympho không điển hình','Tổn thương tạng','Thời gian khỏi >15 ngày'],G],['Điều trị',['Ngưng thuốc nghi ngờ','Prednisolon 0,5–1 mg/kg, giảm chậm','(6–8 tuần)','Nặng: methylprednisolon, ciclosporin'],B],['Theo dõi',['Tái phát khi giảm corticoid nhanh','Biến chứng muộn: tự miễn (tuyến giáp,','ĐTĐ típ 1)'],R]],
'DRESS là phản ứng thuốc muộn (2–8 tuần), kèm tái hoạt HHV-6, gây sốt, ban lan rộng, phù mặt, tăng bạch cầu ái toan và tổn thương tạng. Ngưng thuốc, corticoid giảm liều chậm.');

M('sjs','Hội chứng Stevens–Johnson / hoại tử thượng bì nhiễm độc',S('Thuốc (4–28 ngày)|Allopurinol, carbamazepin, lamotrigin, sulfonamid;Tế bào T độc|Granulysin;Hoại tử thượng bì|;SJS <10% · TEN >30%|Nikolsky (+);Loét niêm mạc|Mắt, miệng, sinh dục'),
[['Xử trí',['Ngưng ngay thuốc nghi ngờ (ALDEN)','Đơn vị bỏng / ICU','Dịch, dinh dưỡng, giảm đau','Chăm sóc mắt sớm (nhãn khoa)'],R],['Điều trị đặc hiệu',['Ciclosporin','Etanercept','Corticoid / IVIG: tranh luận'],B],['SCORTEN',['Tuổi >40, ung thư, HR >120','Diện tích >10%, ure >10, glucose >14,','bicarbonat <20','Mỗi điểm tăng tử vong'],G]],
'SJS/TEN là phản ứng thuốc nặng do tế bào T độc gây hoại tử thượng bì và loét niêm mạc; SJS dưới 10%, TEN trên 30% diện tích. Ngưng thuốc ngay, chăm sóc như bỏng, chăm sóc mắt sớm.');

M('phumach','Phù mạch',S('Histamin|Kèm mày đay, phản vệ;Bradykinin|ƯCMC, di truyền, mắc phải;Phù lớp sâu da – niêm mạc|Môi, lưỡi, thanh quản;Tắc đường thở|'),
[['Histamin',['Adrenalin nếu có phản vệ','Kháng H1, corticoid'],G],['Bradykinin (không mày đay)',['Kháng histamin, corticoid, adrenalin','KHÔNG hiệu quả','Icatibant, cô đặc C1-INH','Huyết tương tươi (khi không có)'],R],['Do ƯCMC',['Ngưng vĩnh viễn ƯCMC','Có thể xảy ra sau nhiều năm dùng','Thận trọng với ƯCTT, ARNI'],B]],
'Phù mạch do histamin (kèm mày đay) hoặc bradykinin (do ƯCMC, di truyền; không mày đay). Thể bradykinin không đáp ứng kháng histamin và corticoid; dùng icatibant hoặc C1-INH; đánh giá đường thở.');

M('pmdt','Phù mạch di truyền',S('Thiếu / rối loạn C1-INH|Trội;Bradykinin ↑|;Phù tái diễn không mày đay|Da, ruột, thanh quản;Yếu tố khởi phát|Chấn thương, thủ thuật, estrogen'),
[['Chẩn đoán',['C4 giảm (sàng lọc)','C1-INH định lượng + chức năng','Type 3: C1-INH bình thường (estrogen)'],G],['Cơn cấp',['Cô đặc C1-INH TM','Icatibant tiêm dưới da','Ecallantid'],R],['Dự phòng',['Lanadelumab, berotralstat','Trước thủ thuật: C1-INH','Tránh estrogen, ƯCMC'],B]],
'Phù mạch di truyền do thiếu hoặc rối loạn C1-INH, tăng bradykinin gây phù tái diễn không mày đay ở da, ruột, thanh quản. C4 giảm gợi ý; cơn cấp dùng C1-INH hoặc icatibant.');

M('mastocytosis','Bệnh tăng dưỡng bào',S('Đột biến KIT D816V|;Dưỡng bào tích tụ|Da, tủy xương;Giải phóng chất trung gian|;Mày đay sắc tố, Darier (+)|;Phản vệ, loãng xương|'),
[['Chẩn đoán',['Tryptase nền >20 ng/mL','Sinh thiết tủy','KIT D816V'],G],['Điều trị',['Kháng H1 + H2','Ổn định dưỡng bào (cromolyn)','Bút adrenalin','Thể tiến triển: midostaurin, avapritinib'],B],['Tránh',['Yếu tố kích hoạt: nhiệt, cọ xát, rượu','Một số thuốc mê, opioid','Côn trùng đốt'],R]],
'Bệnh tăng dưỡng bào do đột biến KIT D816V, dưỡng bào tích tụ ở da và tủy, giải phóng chất trung gian gây mày đay sắc tố, phản vệ. Tryptase nền tăng; kháng H1, H2 và bút adrenalin.');

M('pid','Suy giảm miễn dịch bẩm sinh ở người lớn',S('Suy giảm miễn dịch biến thiên phổ biến (CVID)|Hay gặp nhất;Thiếu IgA|;Thiếu kháng thể|;Nhiễm trùng tái diễn|Xoang, phổi – vi khuẩn có vỏ;Tự miễn, u lympho|'),
[['Nghĩ đến khi',['Viêm phổi ≥2 lần/năm','Giãn phế quản không rõ nguyên nhân','Nhiễm trùng nặng, vi khuẩn bất thường','Tiêu chảy mạn (Giardia)'],G],['Đánh giá',['IgG, IgA, IgM','Đáp ứng vaccine (phế cầu, uốn ván)','Dòng chảy tế bào lympho B, T'],B],['Điều trị',['Globulin miễn dịch thay thế (IVIG/SCIG)','Kháng sinh dự phòng','Tránh vaccine sống'],R]],
'Suy giảm miễn dịch bẩm sinh ở người lớn chủ yếu là thiếu kháng thể (CVID), gây nhiễm trùng tái diễn do vi khuẩn có vỏ, giãn phế quản, kèm tự miễn và u lympho. Định lượng Ig và đáp ứng vaccine; thay thế globulin miễn dịch.');
})();
