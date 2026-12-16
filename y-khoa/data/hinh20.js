/* Hình đợt 20 – Nội khoa ít gặp / hiếm gặp: hô hấp, cơ xương khớp, truyền nhiễm */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';
const C=[Y,O,R,P,D,B,K];
const S=t=>t.split(';').map((x,i)=>{const [a,b]=x.split('|');return [a.trim(),(b||'').trim(),C[i%C.length]]});

/* ---- Hô hấp ---- */
M('gianpq','Giãn phế quản',S('Tổn thương ban đầu|Lao, viêm phổi nặng, suy giảm miễn dịch;Vòng xoắn Cole|Nhiễm trùng – viêm – tổn thương;Giãn không hồi phục|;Ho khạc đờm mạn|Đợt cấp;Ho ra máu|'),
[['Chẩn đoán – nguyên nhân',['HRCT: đường kính PQ > ĐM kèm theo','(dấu "nhẫn có hạt")','Ig, ABPA (IgE, Aspergillus), xơ nang','Lao cũ (Việt Nam)'],G],['Điều trị',['Vật lý trị liệu hô hấp, dẫn lưu tư thế','Cấy đờm định kỳ (Pseudomonas)','≥3 đợt cấp/năm: macrolid dài hạn','Diệt Pseudomonas khi mới phân lập'],B],['Đợt cấp',['Kháng sinh 14 ngày theo cấy đờm','Ho ra máu nhiều: nút ĐM phế quản'],R]],
'Giãn phế quản hình thành qua vòng xoắn nhiễm trùng – viêm – tổn thương sau một tổn thương ban đầu (ở Việt Nam thường do lao). HRCT chẩn đoán; vật lý trị liệu hô hấp và macrolid dài hạn khi đợt cấp thường xuyên.');

M('apxephoi','Áp xe phổi',S('Hít sặc|Rượu, động kinh, răng miệng xấu;Vi khuẩn kỵ khí|± tụ cầu, Klebsiella;Viêm phổi hoại tử|;Ổ áp xe có mức khí – dịch|Phân thùy sau thùy trên, đỉnh thùy dưới;Khạc đờm mủ thối|'),
[['Chẩn đoán',['X-quang / CT: hang thành dày, mức khí – dịch','Phân biệt: lao, ung thư hoại tử, nấm','Nội soi khi không đáp ứng / nghi u'],G],['Điều trị',['Amoxicillin-clavulanat / ampicillin-','sulbactam hoặc clindamycin','4–6 tuần, đến khi X-quang cải thiện','Dẫn lưu tư thế'],B],['Can thiệp',['Ổ >6 cm, không đáp ứng','Dẫn lưu qua da','Phẫu thuật (hiếm)'],R]],
'Áp xe phổi thường sau hít sặc ở người nghiện rượu, động kinh, răng miệng xấu; vi khuẩn kỵ khí gây viêm phổi hoại tử với hang có mức khí – dịch. Kháng sinh phủ kỵ khí kéo dài 4–6 tuần.');

M('kphoi','Ung thư phổi',S('Hút thuốc lá|Radon, amiăng, ô nhiễm;Ung thư không tế bào nhỏ|~85%: tuyến, vảy;Tế bào nhỏ|~15%, lan nhanh;Triệu chứng|Ho, ho máu, sụt cân, khàn;Cận u – di căn|Não, xương, gan, thượng thận'),
[['Chẩn đoán',['CT ngực có cản quang, PET-CT','Sinh thiết: nội soi PQ / EBUS / xuyên thành','Đột biến: EGFR, ALK, ROS1, KRAS…','PD-L1; MRI não'],G],['Điều trị NSCLC',['Giai đoạn sớm: phẫu thuật ± bổ trợ','(osimertinib nếu EGFR)','III không mổ: hóa xạ → durvalumab','Di căn: thuốc nhắm đích / miễn dịch'],B],['Tầm soát',['CT liều thấp hằng năm','50–80 tuổi, ≥20 bao-năm','Còn hút / bỏ <15 năm'],R]],
'Ung thư phổi liên quan chủ yếu đến thuốc lá; không tế bào nhỏ chiếm 85%. Xét nghiệm đột biến (EGFR, ALK…) và PD-L1 quyết định điều trị nhắm đích hoặc miễn dịch; tầm soát bằng CT liều thấp ở người nguy cơ cao.');

M('ild','Bệnh phổi kẽ',S('Xơ phổi vô căn (IPF)|Người già, nam, hút thuốc;Mô liên kết|Xơ cứng bì, viêm đa cơ, VKDT;Viêm phổi quá mẫn|Chim, nấm mốc;Nghề nghiệp, thuốc|Amiodaron, methotrexat;Xơ hóa – giảm khuếch tán|Ran "velcro", ngón tay dùi trống'),
[['Chẩn đoán',['HRCT: UIP (tổ ong đáy phổi dưới màng phổi)','Hô hấp ký: hạn chế, DLCO giảm','Tự kháng thể, tiền sử phơi nhiễm','Hội chẩn đa chuyên khoa'],G],['Điều trị',['IPF / xơ hóa tiến triển: nintedanib,','pirfenidon','Viêm phổi quá mẫn: tránh dị nguyên, corticoid','Mô liên kết: ức chế miễn dịch'],B],['Chung',['Oxy, phục hồi chức năng hô hấp','Vaccine','Ghép phổi','IPF: tránh corticoid'],R]],
'Bệnh phổi kẽ gồm xơ phổi vô căn, do mô liên kết, viêm phổi quá mẫn, nghề nghiệp và thuốc; xơ hóa làm giảm khuếch tán, ran velcro. HRCT kiểu UIP gợi ý IPF; thuốc chống xơ cho xơ hóa tiến triển.');

M('osa','Hội chứng ngưng thở khi ngủ',S('Béo phì, cổ to|Hàm nhỏ, amidan to;Xẹp đường thở trên khi ngủ|;Ngưng thở – giảm thở|Giảm O₂, thức giấc;Buồn ngủ ban ngày|Ngáy to;Biến chứng|THA kháng trị, rung nhĩ, tai nạn'),
[['Sàng lọc – chẩn đoán',['STOP-BANG ≥3','Đa ký giấc ngủ / đa ký hô hấp tại nhà','AHI: nhẹ 5–15, vừa 15–30, nặng >30'],G],['Điều trị',['CPAP – đầu tay','Giảm cân; tirzepatid (béo phì)','Dụng cụ đẩy hàm','Tránh rượu, an thần trước ngủ'],B],['Lưu ý',['Gây mê: nguy cơ đường thở','Lái xe: buồn ngủ','Kích thích thần kinh hạ thiệt'],R]],
'Ngưng thở khi ngủ do xẹp đường thở trên khi ngủ, gây giảm oxy, thức giấc nhiều lần, buồn ngủ ban ngày, tăng huyết áp kháng trị. Đa ký giấc ngủ chẩn đoán; CPAP là điều trị đầu tay.');

M('ards','Hội chứng suy hô hấp cấp tiến triển (ARDS)',S('Tổn thương phổi trực tiếp / gián tiếp|Viêm phổi, sepsis, viêm tụy, hít sặc;Tổn thương màng phế nang – mao mạch|;Phù phổi giàu protein|;Shunt, giảm compliance|;Giai đoạn xơ hóa|'),
[['Berlin / định nghĩa toàn cầu',['Trong 1 tuần','Thâm nhiễm hai bên','Không giải thích hoàn toàn bởi suy tim','P/F ≤300 (nhẹ), ≤200 (vừa), ≤100 (nặng)'],G],['Thở máy bảo vệ phổi',['Vt 4–8 ml/kg cân nặng lý tưởng','Pplat ≤30, driving pressure ≤15','PEEP theo bảng / FiO₂','Nằm sấp ≥16 giờ khi P/F <150'],B],['Bổ sung',['Cân bằng dịch hạn chế','Giãn cơ sớm khi nặng (chọn lọc)','Corticoid (viêm phổi nặng)','ECMO VV khi kháng trị'],R]],
'ARDS do tổn thương màng phế nang – mao mạch sau tác nhân trực tiếp hoặc gián tiếp, gây phù phổi giàu protein, shunt và giảm compliance. Thở máy bảo vệ phổi, nằm sấp khi P/F dưới 150, ECMO khi kháng trị.');

M('sarcoid','Sarcoidosis',S('Đáp ứng miễn dịch quá mức|Kháng nguyên chưa rõ;U hạt không bã đậu|;Hạch rốn phổi hai bên|;Phổi, da, mắt|Hồng ban nút, viêm màng bồ đào;Tim, thần kinh|Block AV, đột tử'),
[['Chẩn đoán',['X-quang: hạch rốn phổi hai bên','Sinh thiết (EBUS): u hạt không bã đậu','Loại trừ lao, nấm, u lympho','ACE, calci tăng'],G],['Điều trị',['Nhiều trường hợp tự lui','Corticoid khi tổn thương tạng quan trọng','Methotrexat, anti-TNF (kháng trị)'],B],['Tầm soát',['ECG, Holter (tim)','Khám mắt','Calci, chức năng thận'],R]],
'Sarcoidosis là bệnh u hạt không bã đậu, thường gặp hạch rốn phổi hai bên, tổn thương phổi, da, mắt, có thể tim và thần kinh. Sinh thiết và loại trừ lao; nhiều trường hợp tự lui.');

M('namphoi','Bệnh phổi do nấm (Aspergillus, Talaromyces)',S('Aspergillus|Hít bào tử;U nấm|Trong hang cũ (lao);Aspergillus xâm lấn|Giảm BC hạt, ghép;ABPA|Hen, xơ nang;Talaromyces|HIV, CD4 thấp (Đông Nam Á)'),
[['Aspergillus xâm lấn',['CT: dấu quầng (halo), liềm khí','Galactomannan','Voriconazol / isavuconazol'],R],['U nấm / mạn tính',['Ho máu tái diễn','Kháng thể Aspergillus','Phẫu thuật / nút mạch; itraconazol'],B],['ABPA',['IgE >1000, IgE đặc hiệu','Giãn PQ trung tâm','Prednisolon ± itraconazol'],G]],
'Bệnh phổi do Aspergillus gồm u nấm (trong hang lao cũ), thể xâm lấn (người giảm bạch cầu hạt, ghép) và ABPA (người hen); Talaromyces gặp ở người HIV CD4 thấp tại Đông Nam Á. Voriconazol cho thể xâm lấn.');

M('gpa','U hạt với viêm đa mạch',S('ANCA – PR3|;Viêm mạch nhỏ hoại tử – u hạt|;Tai mũi họng|Viêm xoang, mũi yên ngựa;Phổi|Nốt, hang, xuất huyết phế nang;Thận|Viêm cầu thận tiến triển nhanh'),
[['Chẩn đoán',['PR3-ANCA (c-ANCA)','Sinh thiết: viêm mạch hoại tử, u hạt','CT xoang, ngực; nước tiểu'],G],['Cảm ứng',['Corticoid + rituximab (hoặc','cyclophosphamid)','Thay huyết tương: xuất huyết phế nang','nặng (chọn lọc)','Avacopan giảm corticoid'],R],['Duy trì',['Rituximab mỗi 6 tháng','Dự phòng PCP (cotrimoxazol)','Theo dõi tái phát'],B]],
'GPA là viêm mạch nhỏ hoại tử có u hạt, liên quan PR3-ANCA, tổn thương tai mũi họng, phổi và thận. Cảm ứng bằng corticoid kèm rituximab; duy trì rituximab, dự phòng PCP.');

M('silic','Bệnh bụi phổi silic',S('Hít bụi silic tự do|Khai thác đá, mỏ, đá nhân tạo;Đại thực bào ăn silic|;Viêm – xơ hóa|;Nốt thùy trên|Vôi hóa vỏ trứng hạch;Khối xơ hóa lớn|'),
[['Chẩn đoán',['Tiền sử nghề nghiệp','X-quang / CT: nốt nhỏ thùy trên','Phân loại ILO'],G],['Biến chứng',['Lao (nguy cơ tăng nhiều lần)','Ung thư phổi','COPD, tự miễn','Suy hô hấp mạn'],R],['Xử trí',['Ngừng phơi nhiễm','Tầm soát – điều trị lao tiềm ẩn','Không có thuốc chống xơ đặc hiệu','Bảo hộ lao động, bệnh nghề nghiệp'],B]],
'Bụi silic bị đại thực bào thực bào gây viêm và xơ hóa, nốt thùy trên, vôi hóa vỏ trứng hạch; nguy cơ lao và ung thư phổi tăng. Ngừng phơi nhiễm, tầm soát lao; là bệnh nghề nghiệp.');

M('eospneu','Viêm phổi tăng bạch cầu ái toan',S('Cấp|Khởi phát thuốc lá mới, suy hô hấp;Mạn|Phụ nữ, hen – "âm bản phù phổi";Thứ phát|Ký sinh trùng (Löffler), thuốc, EGPA;Ái toan dịch rửa PQ >25%|'),
[['Chẩn đoán',['BAL: ái toan >25%','Ái toan máu (mạn) – có thể bình thường','ở thể cấp','Tìm ký sinh trùng, thuốc, ANCA'],G],['Điều trị',['Corticoid đáp ứng nhanh, rõ','Thể mạn: hay tái phát khi giảm liều','Ngưng thuốc / điều trị ký sinh trùng'],B],['EGPA',['Hen + ái toan + viêm mạch','MPO-ANCA (~40%)','Mepolizumab'],R]],
'Viêm phổi tăng bạch cầu ái toan cấp (sau hút thuốc lá mới) và mạn (thâm nhiễm ngoại vi "âm bản phù phổi"), thứ phát do ký sinh trùng, thuốc, EGPA. Dịch rửa phế quản có ái toan trên 25%; đáp ứng corticoid rõ.');

/* ---- Cơ xương khớp – miễn dịch ---- */
M('lupus','Lupus ban đỏ hệ thống',S('Di truyền, nội tiết, môi trường|Phụ nữ tuổi sinh đẻ;Rối loạn thanh thải tế bào chết|;Tự kháng thể|ANA, anti-dsDNA, anti-Sm;Phức hợp miễn dịch – bổ thể ↓|;Đa cơ quan|Da, khớp, thận, máu, thần kinh'),
[['EULAR/ACR 2019',['ANA ≥1:80 (bắt buộc)','+ ≥10 điểm từ các tiêu chí lâm sàng','và miễn dịch','Anti-dsDNA, C3/C4 theo dõi hoạt động'],G],['Điều trị',['Hydroxychloroquin cho MỌI bệnh nhân','Corticoid liều thấp nhất, ngắn nhất','Ức chế miễn dịch: MMF, azathioprin','Belimumab, anifrolumab'],B],['Lưu ý',['Chống nắng','Khám mắt khi dùng hydroxychloroquin','Có thai: kế hoạch, anti-Ro (block tim','thai), kháng phospholipid'],R]],
'Lupus là bệnh tự miễn hệ thống với tự kháng thể (ANA, anti-dsDNA), phức hợp miễn dịch và giảm bổ thể, tổn thương đa cơ quan. Hydroxychloroquin cho mọi bệnh nhân, giảm tối đa corticoid.');

M('vcsdk','Viêm cột sống dính khớp',S('HLA-B27|Nam trẻ;Viêm điểm bám gân|;Viêm khớp cùng chậu|;Đau lưng kiểu viêm|Cứng sáng, đỡ khi vận động;Dính cột sống|"Cây tre"'),
[['Đau lưng kiểu viêm',['<40 tuổi, khởi phát từ từ','Đỡ khi vận động, không đỡ khi nghỉ','Đau về đêm','Kèm viêm màng bồ đào, vảy nến, viêm ruột'],G],['Chẩn đoán',['MRI khớp cùng chậu (phù tủy xương)','X-quang khớp cùng chậu','HLA-B27, CRP','ASAS'],B],['Điều trị',['NSAID liên tục – đầu tay','Tập luyện','Anti-TNF / anti-IL-17 / JAK','DMARD cổ điển không hiệu quả cho cột sống'],R]],
'Viêm cột sống dính khớp liên quan HLA-B27, viêm khớp cùng chậu và điểm bám gân, đau lưng kiểu viêm ở nam trẻ, có thể dính cột sống. NSAID đầu tay; anti-TNF hoặc anti-IL-17 khi không đáp ứng.');

M('vkhopnk','Viêm khớp nhiễm khuẩn',S('Đường máu|Tụ cầu vàng (hay gặp nhất), lậu;Vi khuẩn vào khớp|;Viêm, enzym phá sụn|Trong vài ngày;Một khớp sưng nóng đỏ đau|Gối hay gặp;Sepsis|'),
[['Chẩn đoán',['Chọc dịch khớp TRƯỚC kháng sinh','BC >50.000 (đa nhân >90%) gợi ý','Gram, cấy dịch khớp, cấy máu','Tinh thể không loại trừ nhiễm khuẩn'],G],['Điều trị',['Kháng sinh TM theo kinh nghiệm:','cloxacillin / cefazolin (+ vancomycin nếu','nguy cơ MRSA); lậu: ceftriaxon','Thời gian 4–6 tuần'],B],['Dẫn lưu',['Chọc hút lặp lại / nội soi rửa khớp','Khớp háng: phẫu thuật','Khớp nhân tạo: chuyên khoa'],R]],
'Viêm khớp nhiễm khuẩn (thường tụ cầu vàng) phá hủy sụn trong vài ngày; một khớp sưng nóng đỏ đau cấp phải chọc dịch khớp trước kháng sinh. Kháng sinh tĩnh mạch kèm dẫn lưu khớp.');

M('xcb','Xơ cứng bì hệ thống',S('Tổn thương mạch máu|Raynaud;Tự miễn|Anti-Scl-70, anti-centromere, anti-RNA pol III;Xơ hóa|Da, phổi, ống tiêu hóa;Lan tỏa vs khu trú (CREST)|;Biến chứng|Bệnh phổi kẽ, tăng áp phổi, cơn thận'),
[['Gợi ý',['Raynaud + ngón tay sưng, cứng da','Mao mạch nếp móng bất thường','Loét đầu ngón'],G],['Tầm soát',['Hô hấp ký, DLCO, HRCT (phổi kẽ)','Siêu âm tim hằng năm (tăng áp phổi)','HA tại nhà (cơn thận)'],B],['Điều trị theo cơ quan',['Phổi kẽ: MMF, nintedanib, tocilizumab','Cơn thận: ƯCMC (tránh corticoid liều cao)','Raynaud: chẹn Ca, iloprost','Trào ngược: PPI'],R]],
'Xơ cứng bì hệ thống gồm tổn thương mạch máu (Raynaud), tự miễn và xơ hóa da, phổi, ống tiêu hóa. Tầm soát bệnh phổi kẽ, tăng áp phổi; cơn thận xơ cứng bì điều trị bằng ƯCMC.');

M('vdcvdc','Viêm đa cơ – viêm da cơ',S('Viêm cơ tự miễn|;Yếu cơ gốc chi đối xứng|Khó leo cầu thang, chải đầu;Da (viêm da cơ)|Heliotrope, Gottron, chữ V;CK tăng|;Kèm|Phổi kẽ (anti-Jo-1), ung thư'),
[['Chẩn đoán',['CK, aldolase','Kháng thể đặc hiệu viêm cơ','MRI cơ, điện cơ, sinh thiết cơ'],G],['Tầm soát ung thư',['Đặc biệt viêm da cơ người lớn','(anti-TIF1γ, anti-NXP2)','CT ngực – bụng – chậu, nội soi, vú, buồng trứng'],R],['Điều trị',['Corticoid liều cao','+ methotrexat / azathioprin / MMF','IVIG (kháng trị, da)','Phổi kẽ tiến triển nhanh (anti-MDA5): tích cực'],B]],
'Viêm đa cơ – viêm da cơ là viêm cơ tự miễn, yếu cơ gốc chi đối xứng, CK tăng; viêm da cơ kèm ban heliotrope, sẩn Gottron. Tầm soát ung thư và bệnh phổi kẽ; corticoid kèm thuốc ức chế miễn dịch.');

M('behcet','Bệnh Behçet',S('Viêm mạch đa dạng|Mọi kích thước;HLA-B51|Con đường tơ lụa;Loét miệng tái diễn|;Loét sinh dục|;Mắt, da, mạch, thần kinh|Viêm màng bồ đào, huyết khối'),
[['Tiêu chuẩn (ICBD)',['Loét miệng, loét sinh dục, mắt (2 điểm)','Da, thần kinh, mạch máu (1 điểm)','Pathergy (+) (1 điểm)','≥4 điểm'],G],['Điều trị',['Loét miệng: colchicin, apremilast','Mắt: azathioprin, anti-TNF','Huyết khối: ức chế miễn dịch là chính','Phình ĐM phổi: nguy cơ ho máu'],B]],
'Behçet là viêm mạch đa dạng liên quan HLA-B51, loét miệng và sinh dục tái diễn, tổn thương mắt, da, mạch máu, thần kinh. Chẩn đoán theo ICBD; điều trị theo cơ quan bị tổn thương.');

M('gca','Viêm động mạch tế bào khổng lồ',S('>50 tuổi|;Viêm u hạt ĐM lớn – vừa|ĐM thái dương, ĐMC;Đau đầu mới, đau khi nhai|;Mù đột ngột|Thiếu máu thần kinh thị;Đau đa cơ dạng thấp|~50%'),
[['Chẩn đoán',['Máu lắng, CRP tăng cao','Siêu âm ĐM thái dương: "dấu quầng"','Sinh thiết ĐM thái dương','PET-CT (thể ĐM lớn)'],G],['Điều trị NGAY',['Prednisolon 40–60 mg/ngày','Rối loạn thị giác: methylprednisolon','500–1000 mg × 3 ngày','KHÔNG chờ sinh thiết'],R],['Duy trì',['Tocilizumab giảm corticoid','Aspirin (cân nhắc)','Theo dõi phình ĐMC'],B]],
'Viêm động mạch tế bào khổng lồ ở người trên 50 tuổi, đau đầu mới, đau khi nhai, nguy cơ mù đột ngột; máu lắng và CRP tăng cao. Corticoid ngay, không chờ sinh thiết.');

M('still','Bệnh Still người lớn',S('Tự viêm|IL-1, IL-18;Sốt cao từng cơn|>39°C, hằng ngày;Ban màu cá hồi|Theo cơn sốt;Đau khớp, đau họng|;Ferritin rất cao|Biến chứng HLH'),
[['Yamaguchi (chẩn đoán loại trừ)',['Chính: sốt, đau khớp, ban, BC >10 G/L','(đa nhân >80%)','Phụ: đau họng, hạch, gan lách to, men gan','Loại trừ nhiễm trùng, ác tính, tự miễn'],G],['Gợi ý',['Ferritin rất cao, ferritin glycosyl hóa','<20%','RF, ANA (–)'],B],['Điều trị',['NSAID, corticoid','Anakinra, canakinumab, tocilizumab','Methotrexat','Theo dõi HLH'],R]],
'Still người lớn là bệnh tự viêm với sốt cao từng cơn, ban màu cá hồi, đau khớp, bạch cầu và ferritin tăng rất cao. Chẩn đoán loại trừ theo Yamaguchi; chặn IL-1, IL-6 khi cần.');

M('pmr','Đau đa cơ dạng thấp',S('>50 tuổi|;Viêm bao hoạt dịch, túi thanh dịch|;Đau – cứng đai vai, đai chậu|Cứng sáng >45 phút;Máu lắng, CRP ↑|;Liên quan GCA|'),
[['Chẩn đoán',['Lâm sàng + viêm tăng','CK bình thường (khác viêm cơ)','Siêu âm: viêm túi thanh dịch dưới mỏm','cùng vai'],G],['Điều trị',['Prednisolon 12,5–25 mg/ngày','Đáp ứng rất nhanh (vài ngày)','Giảm liều chậm 1–2 năm','Methotrexat / sarilumab giảm corticoid'],B],['Cảnh giác',['Hỏi triệu chứng GCA (đau đầu, nhìn mờ)','Không đáp ứng corticoid → xem lại','chẩn đoán (ung thư, VKDT)'],R]],
'Đau đa cơ dạng thấp ở người trên 50 tuổi gây đau cứng đai vai và đai chậu, viêm tăng nhưng CK bình thường; đáp ứng rất nhanh với prednisolon liều thấp. Cảnh giác viêm động mạch tế bào khổng lồ kèm theo.');

M('igg4','Bệnh liên quan IgG4',S('Thâm nhiễm tương bào IgG4|Xơ hóa dạng xoáy;Tụy|Viêm tụy tự miễn type 1;Đường mật|;Tuyến lệ, nước bọt|Mikulicz;Sau phúc mạc, thận|Giả u'),
[['Chẩn đoán',['IgG4 máu tăng (không đặc hiệu)','Sinh thiết: tương bào IgG4 >10/HPF,','xơ hóa dạng xoáy, viêm TM tắc','Loại trừ ung thư'],G],['Điều trị',['Prednisolon 0,6 mg/kg × 2–4 tuần, giảm dần','Đáp ứng rất tốt','Tái phát: rituximab, inebilizumab'],B],['Lưu ý',['Dễ nhầm ung thư tụy, đường mật','→ tránh phẫu thuật không cần thiết'],R]],
'Bệnh liên quan IgG4 là thâm nhiễm tương bào IgG4 kèm xơ hóa ở nhiều cơ quan (tụy, đường mật, tuyến lệ – nước bọt, sau phúc mạc), dễ nhầm ung thư. Đáp ứng rất tốt với corticoid.');

/* ---- Truyền nhiễm ---- */
M('whitmore','Bệnh Whitmore (Melioidosis)',S('Burkholderia pseudomallei|Đất, nước – mùa mưa;Đường vào|Da, hít, uống;Yếu tố nguy cơ|ĐTĐ (hàng đầu), rượu, suy thận;Viêm phổi, áp xe nhiều cơ quan|Gan, lách, tiền liệt tuyến;Nhiễm khuẩn huyết|Tử vong cao'),
[['Nghĩ đến khi',['ĐTĐ + viêm phổi / sepsis nặng','Áp xe gan – lách nhiều ổ','Nông dân, mùa mưa'],G],['Điều trị',['Tấn công ≥10–14 ngày: ceftazidim','hoặc meropenem','Duy trì 3–6 tháng: cotrimoxazol liều cao','Dẫn lưu ổ áp xe'],R],['Lưu ý',['Kháng tự nhiên aminoglycosid,','cephalosporin thế hệ 1–2','Báo phòng xét nghiệm (an toàn sinh học)','Tái phát nếu duy trì không đủ'],B]],
'Melioidosis do Burkholderia pseudomallei trong đất, nước; người ĐTĐ nguy cơ cao nhất. Viêm phổi, áp xe nhiều cơ quan, nhiễm khuẩn huyết; ceftazidim hoặc meropenem tấn công, cotrimoxazol duy trì 3–6 tháng.');

M('sotmo','Sốt mò (Scrub typhus)',S('Orientia tsutsugamushi|Ấu trùng mò đốt;Viêm mạch nhỏ lan tỏa|;Vết loét (eschar)|Nách, bẹn, thắt lưng;Sốt, đau đầu, hạch|;Biến chứng|Viêm phổi, viêm não, suy đa tạng'),
[['Chẩn đoán',['Tìm vết loét đen kỹ (vùng kín đáo)','IgM ELISA, PCR','Tiểu cầu giảm, men gan tăng'],G],['Điều trị',['Doxycyclin 100 mg × 2 × 7 ngày','Có thai, trẻ nhỏ: azithromycin','Nặng: doxycyclin TM ± azithromycin','Đáp ứng trong 24–48 giờ'],B],['Gợi ý',['Sốt + vết loét ở người đi rừng, làm ruộng','Không đáp ứng beta-lactam'],R]],
'Sốt mò do Orientia tsutsugamushi truyền qua ấu trùng mò, viêm mạch nhỏ lan tỏa; vết loét đen (eschar) ở vùng kín đáo là dấu hiệu gợi ý. Doxycyclin đáp ứng nhanh trong 24–48 giờ.');

M('lepto','Bệnh leptospira',S('Nước tiểu chuột, gia súc|Lội nước, ngập lụt;Xâm nhập qua da, niêm|;Pha nhiễm khuẩn huyết|Sốt, đau cơ bắp chân, sung huyết kết mạc;Pha miễn dịch|;Thể Weil|Vàng da + suy thận + xuất huyết'),
[['Chẩn đoán',['MAT, IgM ELISA, PCR (tuần 1)','CK tăng, giảm tiểu cầu','Suy thận kèm hạ K (không thiểu niệu)'],G],['Điều trị',['Nhẹ: doxycyclin 100 mg × 2 × 7 ngày','Nặng: penicillin G / ceftriaxon TM','Lọc máu sớm khi suy thận','Xuất huyết phổi: thở máy'],R],['Phòng',['Ủng, găng khi lội nước','Doxycyclin 200 mg/tuần dự phòng khi','phơi nhiễm cao'],B]],
'Leptospira lây từ nước tiểu chuột, gia súc qua da khi lội nước; sốt, đau cơ bắp chân, sung huyết kết mạc; thể nặng Weil gồm vàng da, suy thận, xuất huyết. Doxycyclin hoặc penicillin, lọc máu sớm.');

M('uonvan','Uốn ván',S('Clostridium tetani|Vết thương bẩn, rốn sơ sinh;Tetanospasmin|;Ức chế neuron ức chế|GABA, glycin;Cứng hàm → co cứng toàn thân|Cười nhăn, ưỡn cong;Cơn co giật, rối loạn thần kinh tự chủ|'),
[['Điều trị',['Huyết thanh: HTIG 3000–6000 UI tiêm','bắp (hoặc SAT)','Metronidazol 500 mg mỗi 6–8 giờ','Cắt lọc vết thương'],R],['Kiểm soát co cứng',['Phòng yên tĩnh, tối','Benzodiazepin liều cao','MgSO₄ (co cứng + thần kinh tự chủ)','Mở khí quản sớm, giãn cơ, thở máy'],B],['Phòng',['Bệnh không tạo miễn dịch → tiêm vaccine','đủ liều sau khỏi','Dự phòng theo vết thương và tiền sử','tiêm chủng'],G]],
'Độc tố tetanospasmin ức chế neuron ức chế gây cứng hàm rồi co cứng toàn thân, cơn co giật, rối loạn thần kinh tự chủ. Huyết thanh kháng độc tố, metronidazol, cắt lọc, kiểm soát co cứng; tiêm vaccine sau khỏi.');

M('dai','Bệnh dại và dự phòng sau phơi nhiễm',S('Virus dại|Chó (VN), mèo, dơi;Theo dây thần kinh về não|Ủ bệnh 1–3 tháng;Viêm não|Sợ nước, sợ gió, kích động;Liệt|;Tử vong gần 100%|'),
[['Phân độ WHO',['I: tiếp xúc, liếm da lành → không cần','II: cắn sướt, không chảy máu → vaccine','III: cắn chảy máu, liếm niêm mạc / vết','thương → vaccine + huyết thanh'],G],['Xử trí vết thương',['Rửa xà phòng dưới vòi nước 15 phút','Sát khuẩn povidon','Không khâu kín ngay','Uốn ván, kháng sinh khi cần'],R],['Dự phòng',['Vaccine: tiêm bắp ngày 0, 3, 7, 14–28','(hoặc trong da phác đồ rút gọn)','Huyết thanh (RIG) thấm quanh vết thương','Theo dõi con vật 10 ngày'],B]],
'Virus dại theo dây thần kinh về não gây viêm não với sợ nước, sợ gió, tử vong gần như 100%. Dự phòng sau phơi nhiễm theo phân độ WHO: rửa vết thương 15 phút, vaccine và huyết thanh kháng dại cho độ III.');

M('thuonghan','Thương hàn',S('Salmonella Typhi|Thức ăn, nước nhiễm;Xâm nhập mảng Peyer|;Nhiễm khuẩn huyết|Sốt tăng dần hình bậc thang;Tuần 2|Mạch nhiệt phân ly, đào ban, lách to;Tuần 3|Xuất huyết, thủng ruột'),
[['Chẩn đoán',['Cấy máu (tuần 1) – tiêu chuẩn','Cấy tủy xương nhạy nhất','Widal: giá trị thấp'],G],['Điều trị',['Kháng quinolon phổ biến (Đông Nam Á)','Azithromycin 1 g/ngày × 7 ngày','Nặng: ceftriaxon 2 g/ngày','Dexamethason: thể não, sốc'],B],['Biến chứng',['Thủng ruột (hồi tràng) → mổ','Xuất huyết tiêu hóa','Người lành mang mầm bệnh (túi mật)'],R]],
'Salmonella Typhi xâm nhập mảng Peyer gây nhiễm khuẩn huyết, sốt tăng dần, mạch nhiệt phân ly; tuần 3 có thể xuất huyết, thủng ruột. Cấy máu chẩn đoán; azithromycin hoặc ceftriaxon do kháng quinolon phổ biến.');

M('suis','Nhiễm liên cầu lợn (Streptococcus suis)',S('Ăn tiết canh, thịt lợn ốm|Giết mổ lợn;Vết xước da, đường tiêu hóa|;Viêm màng não mủ|Điếc thường gặp;Nhiễm khuẩn huyết|Ban xuất huyết hoại tử;Sốc nhiễm độc|Suy đa tạng, DIC'),
[['Chẩn đoán',['Tiền sử ăn tiết canh, tiếp xúc lợn','Cấy máu, dịch não tủy','PCR S. suis'],G],['Điều trị',['Ceftriaxon 2 g mỗi 12 giờ','(viêm màng não 10–14 ngày)','Dexamethason giảm điếc','Hồi sức sốc, DIC'],R],['Phòng',['Không ăn tiết canh, thịt lợn ốm chết','Găng tay khi giết mổ','Nấu chín kỹ'],B]],
'Streptococcus suis lây qua ăn tiết canh, thịt lợn ốm hoặc giết mổ, gây viêm màng não mủ (hay để lại điếc), nhiễm khuẩn huyết với ban xuất huyết hoại tử, sốc nhiễm độc. Ceftriaxon kèm dexamethason.');

M('smaria','Sốt rét',S('Plasmodium falciparum / vivax|Muỗi Anopheles;Giai đoạn gan|Vivax: thể ngủ;Hồng cầu|Cơn sốt rét – rét, sốt, vã mồ hôi;Sốt rét ác tính|P. falciparum: HC bám nội mô;Biến chứng|Thể não, suy thận, toan, hạ đường huyết'),
[['Chẩn đoán',['Lam máu giọt dày – mỏng, test nhanh','Mật độ ký sinh trùng','Hỏi tiền sử đi vùng dịch tễ'],G],['Điều trị (Bộ Y tế)',['Falciparum không biến chứng: DHA –','piperaquin (theo kháng thuốc vùng)','Ác tính: artesunat TM 2,4 mg/kg giờ 0,','12, 24 rồi hằng ngày','Vivax: + primaquin (kiểm tra G6PD)'],R],['Sốt rét ác tính',['Hạ đường huyết (đặc biệt có thai, quinin)','Không bù dịch quá mức (phù phổi)','Lọc máu khi suy thận'],B]],
'Plasmodium phát triển ở gan rồi hồng cầu gây cơn sốt rét; P. falciparum làm hồng cầu bám nội mô gây sốt rét ác tính (thể não, suy thận, toan). Artesunat tĩnh mạch cho thể ác tính; primaquin cho vivax sau kiểm tra G6PD.');

M('vnnbnl','Viêm não Nhật Bản ở người lớn',S('Virus VNNB|Muỗi Culex, lợn là ổ chứa;Phần lớn không triệu chứng|;Viêm não|Đồi thị, hạch nền, thân não;Sốt, rối loạn ý thức, co giật|Hội chứng Parkinson;Di chứng|Thần kinh, tâm thần'),
[['Chẩn đoán',['IgM VNNB dịch não tủy (MAC-ELISA)','MRI: tổn thương đồi thị hai bên','Dịch não tủy: tăng lympho'],G],['Điều trị',['Không có thuốc kháng virus đặc hiệu','Hỗ trợ: kiểm soát co giật, phù não,','hô hấp','Phục hồi chức năng'],B],['Phòng',['Vaccine VNNB','Diệt muỗi, ngủ màn'],R]],
'Viêm não Nhật Bản do virus truyền qua muỗi Culex, phần lớn không triệu chứng; thể viêm não tổn thương đồi thị, hạch nền gây rối loạn ý thức, co giật, di chứng nặng. Không có thuốc đặc hiệu; phòng bằng vaccine.');

M('bachhaunl','Bạch hầu ở người lớn',S('Corynebacterium diphtheriae|Giọt bắn;Giả mạc họng|Trắng xám, dính, dễ chảy máu;Độc tố|;Tắc đường thở|Cổ bạnh;Viêm cơ tim, viêm dây thần kinh|Tuần 2–6'),
[['Điều trị',['Huyết thanh kháng độc tố (SAD) càng sớm','càng tốt (theo mức độ)','Penicillin / erythromycin 14 ngày','Cách ly'],R],['Theo dõi',['ECG hằng ngày (viêm cơ tim)','Đường thở: mở khí quản khi tắc','Liệt màn hầu, thần kinh'],B],['Dự phòng',['Người tiếp xúc: erythromycin + tiêm','vaccine','Tiêm nhắc Td mỗi 10 năm'],G]],
'Bạch hầu do độc tố của Corynebacterium diphtheriae, giả mạc trắng xám dính ở họng, nguy cơ tắc đường thở, viêm cơ tim và viêm dây thần kinh. Huyết thanh kháng độc tố sớm kèm kháng sinh; dự phòng người tiếp xúc.');

M('talaromyces','Nhiễm Talaromyces marneffei',S('Nấm lưỡng hình|Đông Nam Á, chuột tre;HIV, CD4 <100|;Lan tỏa|Tủy, gan, lách, da;Sốt, sụt cân, thiếu máu|;Sẩn da hoại tử trung tâm|Giống u mềm lây'),
[['Chẩn đoán',['Cấy máu, tủy, sinh thiết da','Soi: tế bào nấm có vách ngăn','Kháng nguyên Mp1p'],G],['Điều trị',['Amphotericin B 2 tuần','→ itraconazol 10 tuần','→ dự phòng thứ phát đến CD4 >100'],B],['Lưu ý',['Khởi động ARV sau 1–2 tuần','Sàng lọc ở bệnh nhân HIV CD4 thấp'],R]],
'Talaromyces marneffei là nấm lưỡng hình ở Đông Nam Á gây nhiễm lan tỏa ở người HIV CD4 dưới 100: sốt, sụt cân, thiếu máu, sẩn da hoại tử trung tâm. Amphotericin B rồi itraconazol.');

M('cryptococcus','Viêm màng não do Cryptococcus',S('Cryptococcus neoformans|Phân chim bồ câu;HIV, CD4 <100|;Viêm màng não bán cấp|Đau đầu, sốt;Tăng áp lực nội sọ|Mù, giảm thính lực;Tử vong cao|'),
[['Chẩn đoán',['CrAg dịch não tủy / máu','Mực tàu','Đo áp lực mở dịch não tủy'],G],['Điều trị (WHO)',['Amphotericin B liposome liều đơn','10 mg/kg + flucytosin + fluconazol','× 14 ngày','→ fluconazol củng cố, duy trì'],B],['Tăng áp nội sọ',['Chọc dịch não tủy giải áp lặp lại','khi >25 cmH₂O','Trì hoãn ARV 4–6 tuần','Không dùng corticoid'],R]],
'Viêm màng não do Cryptococcus ở người HIV CD4 thấp, diễn tiến bán cấp với tăng áp lực nội sọ. CrAg chẩn đoán; amphotericin B liposome liều đơn kèm flucytosin, fluconazol; chọc dịch não tủy giải áp, trì hoãn ARV.');

M('giundaugai','Bệnh giun đầu gai – giun tròn chuột',S('Gnathostoma|Ăn cá, lươn, ếch sống;Angiostrongylus|Ốc sên, ốc bươu vàng sống;Ấu trùng di chuyển|;Da|Phù di chuyển (Gnathostoma);Thần kinh|Viêm màng não tăng ái toan'),
[['Chẩn đoán',['Ái toan máu tăng','Dịch não tủy: ái toan >10%','Huyết thanh chẩn đoán','MRI: đường hầm xuất huyết','(Gnathostoma)'],G],['Điều trị',['Gnathostoma: albendazol 21 ngày /','ivermectin','Angiostrongylus: corticoid ± albendazol','Chọc dịch não tủy giảm đau đầu'],B],['Phòng',['Không ăn gỏi cá, lươn, ếch, ốc sống','Rửa kỹ rau sống'],R]],
'Giun đầu gai (ăn cá, lươn, ếch sống) và giun tròn chuột (ăn ốc sống) gây ấu trùng di chuyển ở da và thần kinh; viêm màng não tăng bạch cầu ái toan. Albendazol, corticoid; phòng bằng ăn chín.');

M('benhthan','Bệnh than',S('Bacillus anthracis|Gia súc, da, thịt bệnh;Thể da|~95%: vảy đen không đau;Thể hô hấp|Trung thất rộng – tử vong cao;Thể tiêu hóa|Ăn thịt bệnh'),
[['Thể da',['Sẩn → bọng → loét vảy đen KHÔNG đau,','phù lớn xung quanh','Ciprofloxacin / doxycyclin 7–10 ngày'],G],['Thể toàn thân',['Kháng sinh phối hợp TM','(ciprofloxacin + meropenem + linezolid)','Kháng độc tố (raxibacumab)','Dẫn lưu dịch màng phổi'],R],['Phòng',['Không giết mổ, ăn gia súc ốm chết','Báo cáo bệnh truyền nhiễm nhóm A','Tiêm vaccine gia súc'],B]],
'Bệnh than do Bacillus anthracis từ gia súc bệnh; thể da (phổ biến nhất) có vảy đen không đau kèm phù lớn, thể hô hấp và tiêu hóa nặng. Ciprofloxacin hoặc doxycyclin; báo cáo bệnh truyền nhiễm.');

M('mpox','Đậu mùa khỉ (Mpox)',S('Virus Mpox|Tiếp xúc gần, quan hệ tình dục;Tiền triệu|Sốt, hạch to;Ban|Dát → sẩn → mụn nước → mủ → vảy;Vị trí|Sinh dục, quanh hậu môn, miệng;Biến chứng|Viêm trực tràng, bội nhiễm, mắt'),
[['Chẩn đoán',['PCR dịch tổn thương','Xét nghiệm HIV, giang mai, bệnh lây','qua đường tình dục khác'],G],['Điều trị',['Phần lớn tự khỏi 2–4 tuần','Giảm đau, chăm sóc tổn thương','Nặng / suy giảm miễn dịch: tecovirimat','(bằng chứng hạn chế)'],B],['Phòng',['Cách ly đến khi vảy bong hết, da lành','Vaccine MVA-BN cho nhóm nguy cơ','Dự phòng sau phơi nhiễm trong 4 ngày'],R]],
'Mpox lây qua tiếp xúc gần và quan hệ tình dục, sau tiền triệu sốt, hạch to là ban tiến triển từ dát đến vảy, thường ở sinh dục, hậu môn, miệng. Phần lớn tự khỏi; PCR chẩn đoán, cách ly đến khi da lành.');
})();
