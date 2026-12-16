/* Hình đợt 22 – Sản phụ khoa ít gặp / hiếm gặp */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';
const C=[Y,O,R,P,D,B,K];
const S=t=>t.split(';').map((x,i)=>{const [a,b]=x.split('|');return [a.trim(),(b||'').trim(),C[i%C.length]]});

M('nhautiendao','Rau tiền đạo',S('Yếu tố nguy cơ|Sẹo mổ cũ, đa sản, IVF, hút thuốc;Rau bám đoạn dưới tử cung|;Đoạn dưới giãn ra (quý 3)|;Ra máu đỏ tươi, không đau|Tái diễn;Nguy cơ rau cài răng lược|Khi có sẹo mổ'),
[['Chẩn đoán',['Siêu âm đầu dò âm đạo (an toàn)','KHÔNG khám âm đạo bằng tay','Bờ rau cách lỗ trong CTC <2 cm: bám thấp'],G],['Xử trí',['Ra máu nhiều: hồi sức, mổ lấy thai','Ổn định: theo dõi, corticoid <34 tuần,','anti-D Rh(–)','Mổ chủ động 36–37 tuần'],B],['Có sẹo mổ cũ',['Tầm soát rau cài răng lược (siêu âm,','MRI)','Chuẩn bị máu, đa chuyên khoa'],R]],
'Rau tiền đạo là rau bám ở đoạn dưới tử cung, gây ra máu đỏ tươi không đau, tái diễn ở quý 3. Siêu âm đầu dò âm đạo chẩn đoán, không khám âm đạo bằng tay; mổ lấy thai chủ động khoảng 36–37 tuần.');

M('raubongnon','Rau bong non',S('Yếu tố nguy cơ|THA, tiền sản giật, chấn thương, cocain;Rau bong trước khi sổ thai|;Máu tụ sau rau|;Đau bụng, tử cung co cứng|"Gỗ";Suy thai, DIC, sốc|'),
[['Lâm sàng',['Ra máu sẫm (có thể ẩn)','Tử cung tăng trương lực, cơn co dày','Siêu âm KHÔNG loại trừ'],G],['Xử trí',['Hồi sức, truyền máu; theo dõi đông máu','(fibrinogen <2 g/L: nặng)','Thai sống, suy thai: mổ lấy thai cấp cứu','Thai chết: sinh đường âm đạo nếu ổn'],R],['Biến chứng',['DIC, băng huyết sau sinh','Tử cung Couvelaire','Suy thận cấp'],B]],
'Rau bong non là rau bong trước khi sổ thai, tạo máu tụ sau rau, đau bụng, tử cung co cứng như gỗ, suy thai, DIC. Siêu âm không loại trừ được; hồi sức, mổ lấy thai cấp cứu khi thai còn sống mà suy.');

M('thuyentacoi','Thuyên tắc ối',S('Nước ối vào tuần hoàn mẹ|Chuyển dạ, mổ lấy thai;Phản ứng giống phản vệ|;Tăng áp phổi cấp – suy thất phải|;Giảm oxy, trụy mạch|;DIC|'),
[['Nhận diện',['Đột ngột: khó thở, tím, tụt HA, co giật','Ngừng tim trong / ngay sau chuyển dạ','DIC, chảy máu ồ ạt'],G],['Xử trí',['Hồi sinh tim phổi (đẩy tử cung sang trái)','Lấy thai trong 4–5 phút khi ngừng tim','(≥20 tuần)','A-OK: atropin, ondansetron, ketorolac (tranh luận)','Truyền máu 1:1:1, fibrinogen'],R],['Hỗ trợ',['Tăng co bóp thất phải, NO hít','ECMO','Chẩn đoán lâm sàng – loại trừ'],B]],
'Thuyên tắc ối khi nước ối vào tuần hoàn mẹ gây phản ứng giống phản vệ, tăng áp phổi cấp, suy thất phải, trụy mạch và DIC. Hồi sinh tim phổi, lấy thai trong 4–5 phút khi ngừng tim, truyền máu tỷ lệ.');

M('kepvai','Kẹt vai',S('Thai to, mẹ ĐTĐ, béo phì|;Vai trước kẹt sau khớp mu|;Dấu "con rùa"|Đầu thụt lại;Biến chứng thai|Liệt đám rối cánh tay, ngạt;Biến chứng mẹ|Băng huyết, rách'),
[['HELPERR',['H: gọi trợ giúp','E: đánh giá cắt tầng sinh môn','L: McRoberts (gập đùi lên bụng)','P: ấn trên xương mu'],R],['Tiếp theo',['E: thủ thuật xoay trong (Rubin, Woods)','R: lấy tay sau','R: lật sấp (Gaskin)','Không kéo mạnh đầu, không ấn đáy tử cung'],B],['Sau sinh',['Khám đám rối cánh tay, xương đòn','Ghi lại thời gian, thủ thuật'],G]],
'Kẹt vai khi vai trước kẹt sau khớp mu, dấu hiệu con rùa; biến chứng liệt đám rối cánh tay, ngạt. Xử trí theo HELPERR: McRoberts, ấn trên xương mu, thủ thuật xoay trong, lấy tay sau; không kéo mạnh đầu.');

M('quangay','Thai quá ngày',S('≥42 tuần|Tính đúng tuổi thai (siêu âm quý 1);Lão hóa rau|;Thiểu ối|;Hội chứng quá ngày|Hít phân su, thai to;Thai lưu tăng|'),
[['Theo dõi từ 41 tuần',['CTG, chỉ số ối 2 lần/tuần','Ối giảm → chấm dứt thai'],G],['Khởi phát chuyển dạ',['Đề nghị khởi phát ở 41 tuần','(giảm thai chết, không tăng mổ)','CTC chưa thuận: misoprostol, bóng'],B]],
'Thai quá ngày (≥42 tuần) gây lão hóa rau, thiểu ối, hít phân su, tăng nguy cơ thai lưu. Theo dõi CTG và chỉ số ối từ 41 tuần; khởi phát chuyển dạ ở 41 tuần giảm thai chết.');

M('hellp','Hội chứng HELLP',S('Thể nặng tiền sản giật|;Tan máu|LDH >600, mảnh vỡ HC;Men gan tăng|AST, ALT >70;Tiểu cầu giảm|<100 G/L;Biến chứng|Máu tụ dưới bao gan, DIC, suy thận'),
[['Lâm sàng',['Đau thượng vị / hạ sườn phải','Buồn nôn, mệt','HA có thể chỉ tăng nhẹ'],G],['Xử trí',['MgSO₄, hạ áp','Chấm dứt thai kỳ (≥34 tuần: ngay;','<34 tuần ổn định: corticoid 48 giờ)','Truyền tiểu cầu trước mổ khi <50'],R],['Biến chứng nặng',['Vỡ máu tụ dưới bao gan: sốc → mổ','Theo dõi sau sinh 48–72 giờ'],B]],
'HELLP là thể nặng của tiền sản giật gồm tan máu, men gan tăng, tiểu cầu giảm; có thể đau thượng vị khi huyết áp chỉ tăng nhẹ. MgSO₄, hạ áp, chấm dứt thai kỳ; cảnh giác vỡ máu tụ dưới bao gan.');

M('vutc','Vỡ tử cung',S('Sẹo mổ cũ|Thử sinh sau mổ;Chuyển dạ đình trệ, oxytocin quá liều|;Dấu dọa vỡ|Vòng Bandl, đau liên tục;Vỡ|Mất cơn co, sờ thấy thai dưới da bụng;Sốc, suy thai|'),
[['Nhận diện',['CTG bất thường (nhịp chậm kéo dài)','sớm nhất','Đau liên tục giữa các cơn co','Ngôi thai lùi lên, chảy máu'],G],['Xử trí',['Mổ cấp cứu lấy thai','Khâu tử cung / cắt tử cung','Hồi sức, truyền máu'],R],['Phòng',['Theo dõi sát thử sinh sau mổ','Không dùng misoprostol khi có sẹo','Thận trọng oxytocin'],B]],
'Vỡ tử cung thường xảy ra trên sẹo mổ cũ hoặc chuyển dạ đình trệ; nhịp tim thai chậm kéo dài là dấu hiệu sớm nhất. Mổ cấp cứu lấy thai, khâu hoặc cắt tử cung.');

M('raucairang','Rau cài răng lược (phổ rau bám bất thường)',S('Sẹo mổ cũ + rau tiền đạo|Nguy cơ cao nhất;Thiếu màng rụng|;Gai rau xâm nhập cơ tử cung|Cài – bám – xuyên;Băng huyết ồ ạt khi bóc rau|'),
[['Chẩn đoán trước sinh',['Siêu âm: mất vùng sáng sau rau, hồ máu','Doppler: tăng sinh mạch','MRI hỗ trợ'],G],['Kế hoạch',['Sinh tại trung tâm đa chuyên khoa','Mổ chủ động 34–35+6 tuần','Mổ dọc thân tử cung, KHÔNG bóc rau','→ cắt tử cung để nguyên rau'],R],['Chuẩn bị',['Máu, bóng chèn ĐM chậu','Niệu quản (đặt JJ)','Bảo tồn chọn lọc'],B]],
'Rau cài răng lược khi gai rau xâm nhập cơ tử cung do thiếu màng rụng, nguy cơ cao nhất khi có sẹo mổ kèm rau tiền đạo; bóc rau gây băng huyết ồ ạt. Mổ chủ động tại trung tâm đa chuyên khoa, cắt tử cung để nguyên rau.');

M('thailuu','Thai lưu',S('Nguyên nhân|Rau, nhiễm trùng, dị tật, bệnh mẹ;Thai chết trong tử cung|;Mất cử động thai|;Lưu lâu >4 tuần|Rối loạn đông máu'),
[['Đánh giá nguyên nhân',['Xét nghiệm: Kleihauer, TORCH, giang mai,','kháng phospholipid, đường huyết, TSH','Giải phẫu bệnh rau, tử thiết, karyotype'],G],['Chấm dứt thai',['Mifepriston + misoprostol','Sẹo mổ cũ: thận trọng misoprostol','Đông máu trước thủ thuật'],B],['Hỗ trợ',['Tâm lý, chăm sóc tang chế','Ức chế tiết sữa','Tư vấn lần có thai sau'],R]],
'Thai lưu do nguyên nhân từ rau, nhiễm trùng, dị tật hoặc bệnh mẹ; lưu lâu có nguy cơ rối loạn đông máu. Tìm nguyên nhân, chấm dứt thai bằng mifepriston và misoprostol, hỗ trợ tâm lý.');

M('xoanbt','Xoắn u buồng trứng',S('U buồng trứng 5–10 cm|U quái, kích thích buồng trứng;Xoắn cuống|;Ứ trệ TM → thiếu máu ĐM|;Đau đột ngột dữ dội, nôn|;Hoại tử buồng trứng|'),
[['Chẩn đoán',['Siêu âm: buồng trứng to, phù, dấu xoáy','Doppler bình thường KHÔNG loại trừ'],G],['Xử trí',['Nội soi cấp cứu','Tháo xoắn bảo tồn buồng trứng (kể cả','có vẻ tím đen)','Bóc u'],R]],
'U buồng trứng 5–10 cm dễ xoắn cuống, ứ trệ tĩnh mạch rồi thiếu máu động mạch, đau đột ngột dữ dội kèm nôn. Doppler bình thường không loại trừ; nội soi cấp cứu tháo xoắn bảo tồn buồng trứng.');

M('chuatrung','Chửa trứng',S('Thụ tinh bất thường|Toàn phần 46XX (bố); bán phần 69XXY;Nguyên bào nuôi tăng sinh|;hCG rất cao|Nôn nghén nặng, cường giáp;Tử cung to hơn tuổi thai|Ra máu;Ung thư nguyên bào nuôi|'),
[['Chẩn đoán',['Siêu âm: "chùm nho" / "bão tuyết"','βhCG rất cao','Giải phẫu bệnh'],G],['Điều trị',['Hút buồng tử cung','Anti-D Rh(–)','Cắt tử cung: lớn tuổi, đủ con'],B],['Theo dõi hCG',['Hằng tuần đến âm tính 3 lần','Sau đó hằng tháng (toàn phần 6 tháng)','Tránh thai hiệu quả','hCG bình nguyên / tăng → GTN'],R]],
'Chửa trứng do thụ tinh bất thường, nguyên bào nuôi tăng sinh, hCG rất cao gây nôn nghén nặng, cường giáp, tử cung to. Hút buồng tử cung, theo dõi hCG đến âm tính để phát hiện ung thư nguyên bào nuôi.');

M('gtn','Ung thư nguyên bào nuôi',S('Sau chửa trứng (50%)|Sẩy, đẻ thường;hCG bình nguyên / tăng|;Xâm lấn cơ tử cung|Chửa trứng xâm nhập, choriocarcinoma;Di căn|Phổi, âm đạo, não, gan'),
[['Chẩn đoán (FIGO)',['hCG bình nguyên 4 lần trong 3 tuần','hoặc tăng 3 lần trong 2 tuần','Không cần sinh thiết (nguy cơ chảy máu)','X-quang ngực, CT'],G],['Phân tầng WHO',['≤6: nguy cơ thấp → methotrexat /','actinomycin D đơn trị','≥7: nguy cơ cao → EMA-CO'],B],['Tiên lượng',['Rất nhạy hóa trị – khỏi gần 100%','(nguy cơ thấp)','Theo dõi hCG 12 tháng'],R]],
'Ung thư nguyên bào nuôi thường sau chửa trứng, hCG bình nguyên hoặc tăng, xâm lấn cơ tử cung và di căn phổi. Chẩn đoán theo FIGO không cần sinh thiết; rất nhạy hóa trị.');

M('pcos','Hội chứng buồng trứng đa nang',S('Kháng insulin|;Tăng LH, androgen|;Rối loạn phóng noãn|Kinh thưa;Cường androgen|Mụn, rậm lông;Nguy cơ chuyển hóa|ĐTĐ, rối loạn lipid, nội mạc'),
[['Rotterdam (≥2/3)',['Rối loạn phóng noãn','Cường androgen (lâm sàng / sinh hóa)','Buồng trứng đa nang trên siêu âm /','AMH cao','Loại trừ: tuyến giáp, prolactin, CAH'],G],['Điều trị',['Giảm cân 5–10%','Thuốc tránh thai: kinh, mụn, rậm lông','Metformin: chuyển hóa','Muốn có thai: letrozol'],B],['Theo dõi',['Đường huyết, lipid','Bảo vệ nội mạc (progestin nếu vô kinh)','Ngưng thở khi ngủ, trầm cảm'],R]],
'PCOS liên quan kháng insulin, tăng LH và androgen, gây rối loạn phóng noãn, cường androgen và nguy cơ chuyển hóa. Chẩn đoán theo Rotterdam; giảm cân, thuốc tránh thai, letrozol khi muốn có thai.');

M('songthai','Song thai',S('Hai trứng (2/3)|Hai bánh rau, hai buồng ối;Một trứng|Tùy thời điểm phân chia;Một bánh rau hai buồng ối|Truyền máu song thai (TTTS);Một buồng ối|Dây rốn quấn nhau;Biến chứng mẹ|Tiền sản giật, sinh non, băng huyết'),
[['Xác định số bánh rau',['Siêu âm quý 1 (11–14 tuần)','Dấu lambda: hai bánh rau','Dấu chữ T: một bánh rau'],G],['Theo dõi',['Một bánh rau: siêu âm 2 tuần/lần từ','16 tuần (TTTS)','Hai bánh rau: 4 tuần/lần','Aspirin phòng tiền sản giật'],B],['Thời điểm sinh',['Hai bánh rau: 37–38 tuần','Một bánh rau hai buồng ối: 36–37 tuần','Một buồng ối: mổ 32–34 tuần','TTTS: laser'],R]],
'Song thai hai trứng có hai bánh rau; song thai một trứng có thể một bánh rau với nguy cơ truyền máu song thai, hoặc một buồng ối với nguy cơ dây rốn quấn nhau. Xác định số bánh rau ở quý 1 quyết định lịch theo dõi.');

M('ngoingang','Ngôi ngang – ngôi mặt',S('Ngôi ngang|Đa sản, rau tiền đạo, dị dạng tử cung;Không thể sinh đường âm đạo|;Sa tay, sa dây rốn|Khi ối vỡ;Ngôi mặt|Đầu ngửa tối đa;Cằm sau|Không lọt được'),
[['Ngôi ngang',['Xoay thai ngoài từ 37 tuần','Chuyển dạ: mổ lấy thai','Ối vỡ: kiểm tra sa dây rốn'],R],['Ngôi mặt',['Cằm trước: có thể sinh đường âm đạo','Cằm sau: mổ lấy thai','Không dùng giác hút'],B]],
'Ngôi ngang không thể sinh đường âm đạo, nguy cơ sa tay, sa dây rốn khi ối vỡ; xoay thai ngoài hoặc mổ lấy thai. Ngôi mặt cằm trước có thể sinh đường dưới, cằm sau phải mổ.');

M('loncuc','Lộn tử cung',S('Kéo dây rốn quá mức|Rau bám đáy;Đáy tử cung lộn vào trong|;Đau dữ dội, băng huyết|;Sốc|Thần kinh phế vị – không tương xứng mất máu'),
[['Xử trí ngay',['Gọi hỗ trợ','Đẩy tử cung lại bằng tay NGAY (Johnson)','KHÔNG bóc rau trước khi đẩy','Ngưng oxytocin; giãn tử cung (terbutalin,','nitroglycerin)'],R],['Sau khi đẩy',['Oxytocin giữ tử cung co','Bóc rau','Thất bại: thủy áp lực / phẫu thuật (Huntington)'],B]],
'Lộn tử cung do kéo dây rốn quá mức khi rau bám đáy, đáy tử cung lộn vào trong gây đau dữ dội, băng huyết và sốc không tương xứng mất máu. Đẩy tử cung lại ngay bằng tay, chưa bóc rau.');

M('rhmc','Bất đồng nhóm máu mẹ – con',S('Mẹ Rh(–), con Rh(+)|;Hồng cầu thai vào máu mẹ|Sinh, sẩy, thủ thuật;Mẹ tạo anti-D (IgG)|;Lần có thai sau|Kháng thể qua rau;Tan máu thai|Thiếu máu, phù thai'),
[['Dự phòng',['Anti-D 300 µg ở 28 tuần','Trong 72 giờ sau sinh con Rh(+)','Sau sẩy, thai ngoài tử cung, chọc ối,','chấn thương'],G],['Mẹ đã có kháng thể',['Theo dõi hiệu giá','Doppler đỉnh tâm thu ĐM não giữa thai','(thiếu máu)','Truyền máu trong tử cung'],B],['Sau sinh',['Vàng da sớm, thiếu máu','Chiếu đèn, thay máu','Bất đồng ABO: nhẹ hơn, con đầu cũng bị'],R]],
'Mẹ Rh âm tạo anti-D sau khi tiếp xúc hồng cầu thai Rh dương; ở lần có thai sau, kháng thể qua rau gây tan máu, phù thai. Dự phòng anti-D lúc 28 tuần và trong 72 giờ sau sinh.');

M('afglp','Gan nhiễm mỡ cấp thai kỳ',S('Quý 3|;Rối loạn oxy hóa acid béo ty thể|Thai thiếu LCHAD;Gan nhiễm mỡ vi thể|;Suy gan cấp|Hạ đường huyết, rối loạn đông máu;Suy thận, DIC|'),
[['Swansea (≥6)',['Nôn, đau bụng, đa niệu – khát','Bệnh não, bilirubin, hạ đường huyết','Acid uric, BC tăng, men gan, NH₃','Creatinin, rối loạn đông máu'],G],['Phân biệt HELLP',['Hạ đường huyết, rối loạn đông máu','nặng → gan nhiễm mỡ cấp','HA, protein niệu → HELLP'],B],['Xử trí',['Chấm dứt thai kỳ ngay sau ổn định','Glucose, huyết tương, hồi sức','Trẻ: tầm soát rối loạn oxy hóa acid béo'],R]],
'Gan nhiễm mỡ cấp thai kỳ ở quý 3 do rối loạn oxy hóa acid béo ty thể, gây suy gan cấp với hạ đường huyết, rối loạn đông máu, suy thận. Chẩn đoán theo Swansea; chấm dứt thai kỳ ngay sau khi ổn định.');

M('ppcm','Bệnh cơ tim chu sinh',S('Tháng cuối thai kỳ – 5 tháng sau sinh|;Prolactin 16 kDa độc mạch|;EF ≤45%|;Suy tim|Khó thở, phù;Biến chứng|Huyết khối, loạn nhịp'),
[['Chẩn đoán',['Loại trừ nguyên nhân khác','Siêu âm tim, NT-proBNP'],G],['Điều trị',['Suy tim: lợi tiểu, chẹn beta','Trong thai: tránh ƯCMC, ARNI, MRA','Sau sinh: điều trị suy tim đầy đủ','Bromocriptin + chống đông (cân nhắc)'],B],['Tiên lượng',['Phần lớn hồi phục EF','Có thai lại: nguy cơ tái phát cao','(đặc biệt nếu EF chưa hồi phục)'],R]],
'Bệnh cơ tim chu sinh xuất hiện từ cuối thai kỳ đến 5 tháng sau sinh, liên quan prolactin 16 kDa độc mạch, EF ≤45%. Điều trị suy tim (tránh ƯCMC trong thai), cân nhắc bromocriptin; phần lớn hồi phục.');

M('umttk','Ứ mật trong gan thai kỳ',S('Quý 3|Estrogen, progesteron;Acid mật tăng|;Ngứa lòng bàn tay – chân|Về đêm, không ban;Nguy cơ thai|Thai chết, sinh non, phân su'),
[['Chẩn đoán',['Acid mật toàn phần >10 µmol/L','Men gan tăng','Loại trừ viêm gan khác'],G],['Điều trị',['Ursodeoxycholic acid (giảm ngứa)','Theo dõi acid mật'],B],['Thời điểm sinh (RCOG 2022)',['Acid mật ≥100: 35–36 tuần','40–99: 38–39 tuần','<40: theo sản khoa thường quy'],R]],
'Ứ mật trong gan thai kỳ ở quý 3 gây ngứa lòng bàn tay – chân về đêm, acid mật tăng, nguy cơ thai chết. Ursodeoxycholic acid giảm ngứa; thời điểm sinh dựa trên nồng độ acid mật.');

/* ---- Phụ khoa ---- */
M('lacnmtc','Lạc nội mạc tử cung',S('Kinh nguyệt trào ngược|;Mô nội mạc ngoài tử cung|Buồng trứng, phúc mạc, vách;Viêm phụ thuộc estrogen|;Đau|Thống kinh, giao hợp đau, đau vùng chậu;Vô sinh|Nang lạc nội mạc'),
[['Chẩn đoán',['Lâm sàng + siêu âm đầu dò / MRI','Nội soi không bắt buộc','CA-125 không đặc hiệu'],G],['Điều trị nội',['NSAID','Thuốc tránh thai liên tục, dienogest','Vòng LNG','GnRH agonist / antagonist + add-back'],B],['Phẫu thuật',['Đau kháng trị','Nang lạc nội mạc >4 cm, vô sinh','Bảo tồn dự trữ buồng trứng','IVF khi vô sinh'],R]],
'Lạc nội mạc tử cung là mô nội mạc ngoài tử cung gây viêm phụ thuộc estrogen, đau (thống kinh, giao hợp đau) và vô sinh. Chẩn đoán lâm sàng kèm hình ảnh; điều trị nội tiết, phẫu thuật khi kháng trị.');

M('sasinhduc','Sa sinh dục',S('Đẻ nhiều, đẻ khó|Mãn kinh, táo bón;Yếu đáy chậu|;Sa thành trước / sau / tử cung|;Khối phồng âm đạo|Tiểu khó, tiểu không tự chủ'),
[['Phân độ POP-Q',['0–IV theo điểm sa thấp nhất','so với màng trinh'],G],['Bảo tồn',['Tập cơ sàn chậu (Kegel)','Vòng nâng (pessary)','Estrogen tại chỗ'],B],['Phẫu thuật',['Cắt tử cung đường âm đạo + treo','Treo mỏm cắt / ụ nhô (nội soi)','Đóng âm đạo (người già, không quan hệ)'],R]],
'Sa sinh dục do yếu đáy chậu sau đẻ nhiều, mãn kinh; khối phồng âm đạo kèm rối loạn tiểu tiện. Phân độ POP-Q; tập cơ sàn chậu, vòng nâng hoặc phẫu thuật.');

M('asherman','Hội chứng Asherman',S('Nạo hút buồng tử cung|Sau sinh, sẩy;Tổn thương lớp đáy nội mạc|;Dính buồng tử cung|;Vô kinh, thiểu kinh|;Vô sinh, sẩy thai|'),
[['Chẩn đoán',['Nội soi buồng tử cung (chuẩn)','Siêu âm bơm nước, HSG'],G],['Điều trị',['Gỡ dính qua nội soi buồng','Chống dính tái phát: bóng, gel','Estrogen sau mổ'],B],['Có thai sau điều trị',['Nguy cơ rau cài răng lược','Sẩy, sinh non'],R]],
'Hội chứng Asherman là dính buồng tử cung do tổn thương lớp đáy nội mạc sau nạo hút, gây vô kinh, thiểu kinh, vô sinh. Nội soi buồng tử cung chẩn đoán và gỡ dính.');

M('meigs','Hội chứng Meigs',S('U xơ buồng trứng lành tính|;Cổ trướng|;Tràn dịch màng phổi|Thường bên phải;Cắt u → hết dịch|'),
[['Đánh giá',['CA-125 có thể tăng','Loại trừ ung thư buồng trứng','Tế bào học dịch: âm tính'],G],['Điều trị',['Phẫu thuật cắt u','Cổ trướng, tràn dịch tự hết'],B]],
'Hội chứng Meigs gồm u xơ buồng trứng lành tính kèm cổ trướng và tràn dịch màng phổi (thường bên phải), hết sau khi cắt u. Cần loại trừ ung thư buồng trứng.');

M('dctc','Biến chứng dụng cụ tử cung',S('Đặt vòng|;Thủng tử cung|Lúc đặt;Tụt / lệch vòng|;Nhiễm trùng|Viêm vùng chậu 20 ngày đầu;Có thai khi mang vòng|Thai ngoài tử cung'),
[['Không thấy dây',['Siêu âm tìm vòng','Không thấy: X-quang bụng','Trong ổ bụng: nội soi lấy'],G],['Có thai khi mang vòng',['Loại trừ thai ngoài tử cung','Thấy dây: tháo vòng (giảm sẩy, nhiễm','trùng)'],B],['Nhiễm trùng',['Viêm vùng chậu: điều trị kháng sinh,','không cần tháo vòng ngay','Actinomyces: tháo nếu có triệu chứng'],R]],
'Biến chứng dụng cụ tử cung gồm thủng tử cung, tụt hoặc lệch vòng, nhiễm trùng và có thai khi mang vòng. Không thấy dây cần siêu âm tìm vòng; có thai khi mang vòng phải loại trừ thai ngoài tử cung.');

M('ohss','Hội chứng quá kích buồng trứng',S('Kích thích buồng trứng (IVF)|hCG khởi động;VEGF ↑|;Tăng tính thấm mạch|;Buồng trứng to, cổ trướng|Cô đặc máu;Huyết khối, suy thận|'),
[['Phân độ',['Nhẹ: căng bụng, buồng trứng to','Trung bình: cổ trướng siêu âm','Nặng: Hct >45%, thiểu niệu, cổ trướng','căng, tràn dịch màng phổi'],G],['Xử trí',['Dịch, albumin','Chọc tháo cổ trướng','Dự phòng huyết khối','Theo dõi cân nặng, vòng bụng, nước tiểu'],B],['Phòng',['Khởi động GnRH agonist thay hCG','Trữ phôi toàn bộ','Cabergolin'],R]],
'Quá kích buồng trứng sau kích thích IVF do VEGF tăng làm tăng tính thấm mạch, buồng trứng to, cổ trướng, cô đặc máu, nguy cơ huyết khối. Dịch, albumin, chọc tháo cổ trướng; phòng bằng khởi động GnRH agonist, trữ phôi.');

M('vokinh','Vô kinh',S('Nguyên phát|Chưa có kinh ở 15 tuổi;Thứ phát|Mất kinh ≥3 tháng;Tử cung – đường ra|Asherman, bất sản;Buồng trứng|PCOS, suy buồng trứng sớm;Dưới đồi – tuyến yên|Stress, sụt cân, prolactin'),
[['Bước đầu',['βhCG (luôn đầu tiên)','TSH, prolactin, FSH, LH, estradiol','Thử progestin'],G],['FSH cao',['Suy buồng trứng','Nguyên phát: karyotype (Turner)'],B],['FSH thấp / bình thường',['Vô kinh vùng dưới đồi (tập luyện, ăn ít)','U tuyến yên → MRI','PCOS (LH/FSH, androgen)'],R]],
'Vô kinh nguyên phát (chưa có kinh ở 15 tuổi) hoặc thứ phát (mất kinh ≥3 tháng) do tử cung – đường ra, buồng trứng hoặc dưới đồi – tuyến yên. Luôn thử βhCG đầu tiên; FSH phân biệt suy buồng trứng với nguyên nhân trung ương.');

M('poi','Suy buồng trứng sớm',S('<40 tuổi|;Tự miễn, di truyền, hóa – xạ trị|Turner, tiền đột biến FMR1;Cạn nang noãn|;Vô kinh, bốc hỏa|FSH >25 IU/L × 2;Nguy cơ|Loãng xương, tim mạch'),
[['Chẩn đoán',['Thiểu kinh / vô kinh ≥4 tháng','FSH >25 IU/L (2 lần cách 4 tuần)','Karyotype, FMR1, kháng thể thượng thận'],G],['Điều trị',['Liệu pháp hormon thay thế đến tuổi','mãn kinh tự nhiên','Calci, vitamin D'],B],['Sinh sản',['Có thai tự nhiên 5–10%','Xin noãn','Trữ noãn trước hóa trị'],R]],
'Suy buồng trứng sớm khi cạn nang noãn trước 40 tuổi, do tự miễn, di truyền hoặc hóa – xạ trị; FSH tăng, vô kinh, nguy cơ loãng xương và tim mạch. Hormon thay thế đến tuổi mãn kinh tự nhiên.');
})();
