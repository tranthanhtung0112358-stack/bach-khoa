/* Hình đợt 23 – Nhi khoa ít gặp / hiếm gặp */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';
const C=[Y,O,R,P,D,B,K];
const S=t=>t.split(';').map((x,i)=>{const [a,b]=x.split('|');return [a.trim(),(b||'').trim(),C[i%C.length]]});

/* ---- Sơ sinh ---- */
M('nec','Viêm ruột hoại tử sơ sinh',S('Sinh non, nhẹ cân|Sữa công thức;Thiếu máu ruột + vi khuẩn|;Viêm hoại tử thành ruột|;Chướng bụng, dịch dạ dày mật, phân máu|;Thủng, sốc|'),
[['Bell / X-quang',['Hơi trong thành ruột (đặc hiệu)','Hơi TM cửa','Khí tự do → thủng'],G],['Điều trị nội',['Nhịn ăn, sonde dạ dày dẫn lưu','Kháng sinh TM (ampicillin + gentamicin','+ metronidazol) 7–14 ngày','Nuôi TM, X-quang mỗi 6–12 giờ'],B],['Phẫu thuật / phòng',['Thủng / xấu đi: mổ cắt ruột hoại tử','hoặc dẫn lưu phúc mạc','Phòng: sữa mẹ, tăng sữa từ từ, probiotic'],R]],
'Viêm ruột hoại tử ở trẻ sinh non do thiếu máu ruột và vi khuẩn, gây chướng bụng, dịch dạ dày mật, phân máu; hơi trong thành ruột trên X-quang. Nhịn ăn, kháng sinh; mổ khi thủng. Sữa mẹ giúp phòng bệnh.');

M('thieuvitk','Xuất huyết do thiếu vitamin K ở trẻ nhỏ',S('Dự trữ thấp|Qua rau ít, sữa mẹ ít vitamin K;Yếu tố II, VII, IX, X ↓|;Sớm (<24 giờ)|Mẹ dùng thuốc chống động kinh;Kinh điển (2–7 ngày)|;Muộn (2–12 tuần)|Xuất huyết nội sọ – bú mẹ, ứ mật'),
[['Chẩn đoán',['PT, aPTT kéo dài; tiểu cầu bình thường','Đáp ứng nhanh với vitamin K'],G],['Điều trị',['Vitamin K1 1–2 mg TM chậm / dưới da','Chảy máu nặng: huyết tương tươi / PCC','Xuất huyết nội sọ: hội chẩn ngoại thần kinh'],R],['Phòng',['Vitamin K1 1 mg tiêm bắp ngay sau sinh','(0,5 mg cho <1500 g)','Trẻ vàng da kéo dài: kiểm tra ứ mật'],B]],
'Trẻ sơ sinh dự trữ vitamin K thấp, giảm các yếu tố II, VII, IX, X; thể muộn gây xuất huyết nội sọ ở trẻ bú mẹ. Tiêm vitamin K1 1 mg ngay sau sinh để phòng; điều trị vitamin K1 tĩnh mạch.');

M('hitphansu','Hội chứng hít phân su',S('Thai già tháng, suy thai|;Phân su trong nước ối|;Hít vào đường thở|;Tắc nghẽn + viêm hóa học + bất hoạt surfactant|;Tăng áp phổi|'),
[['Phòng sinh',['Không hút khí quản thường quy','Trẻ không khỏe: hồi sức chuẩn, thông khí','trong phút đầu','Hút khí quản chỉ khi tắc nghẽn'],G],['Điều trị',['O₂, CPAP / thở máy','Surfactant (bơm / rửa)','Kháng sinh khi nghi nhiễm khuẩn'],B],['Biến chứng',['Tràn khí màng phổi','PPHN: NO hít, ECMO'],R]],
'Hít phân su ở thai già tháng hoặc suy thai gây tắc nghẽn đường thở, viêm hóa học, bất hoạt surfactant và tăng áp phổi. Không hút khí quản thường quy; hỗ trợ hô hấp, surfactant, NO hít khi tăng áp phổi.');

M('hie','Bệnh não thiếu oxy – thiếu máu cục bộ',S('Ngạt chu sinh|;Thiếu O₂ – thiếu máu não|;Tổn thương nguyên phát|;Pha tiềm tàng 6 giờ|Cửa sổ điều trị;Tổn thương thứ phát (6–72 giờ)|'),
[['Tiêu chuẩn hạ thân nhiệt',['≥36 tuần, ≤6 giờ tuổi','pH ≤7,0 / BE ≤ −16 hoặc Apgar ≤5 lúc','10 phút / cần hồi sức','Bệnh não vừa – nặng (Sarnat)'],G],['Hạ thân nhiệt điều trị',['33,5°C × 72 giờ, làm ấm 0,5°C/giờ','Bắt đầu trong 6 giờ','Theo dõi aEEG, co giật'],R],['Hỗ trợ',['Thông khí, tránh tăng / hạ CO₂','Glucose, HA bình thường','MRI ngày 4–7'],B]],
'Bệnh não thiếu oxy – thiếu máu cục bộ sau ngạt chu sinh; pha tiềm tàng 6 giờ là cửa sổ điều trị trước tổn thương thứ phát. Hạ thân nhiệt điều trị 33,5°C trong 72 giờ, bắt đầu trước 6 giờ tuổi.');

M('pphn','Tăng áp phổi dai dẳng sơ sinh',S('Sức cản phổi không giảm sau sinh|;Hít phân su, nhiễm khuẩn, thoát vị hoành|;Shunt phải → trái|Qua ống ĐM, lỗ bầu dục;Giảm oxy nặng|SpO₂ trước – sau ống chênh >3–5%'),
[['Chẩn đoán',['Siêu âm tim: shunt phải → trái, áp lực','ĐM phổi cao','Loại trừ tim bẩm sinh tím'],G],['Điều trị',['O₂, thở máy nhẹ nhàng, surfactant','NO hít 20 ppm','Duy trì HA hệ thống (vận mạch)','Tránh toan, hạ thân nhiệt, kích thích'],B],['Thất bại',['Chỉ số oxy hóa >40 → ECMO','Sildenafil, milrinon'],R]],
'Tăng áp phổi dai dẳng sơ sinh khi sức cản phổi không giảm sau sinh, shunt phải sang trái qua ống động mạch và lỗ bầu dục gây giảm oxy nặng. NO hít, duy trì huyết áp hệ thống, ECMO khi thất bại.');

M('uonvanss','Uốn ván sơ sinh',S('Cắt rốn không vô trùng|Mẹ chưa tiêm vaccine;Độc tố tetanospasmin|;Ngày 3–14|;Bỏ bú, cứng hàm|;Co cứng, co giật|Tử vong cao'),
[['Điều trị',['HTIG 500 UI tiêm bắp','Metronidazol','Diazepam / midazolam, MgSO₄','Phòng yên tĩnh, nuôi qua sonde, thở máy'],R],['Chăm sóc rốn',['Cắt lọc rốn','Kháng sinh'],B],['Phòng',['Tiêm vaccine uốn ván cho phụ nữ có thai','Đỡ đẻ sạch, cắt rốn vô trùng'],G]],
'Uốn ván sơ sinh do cắt rốn không vô trùng ở trẻ có mẹ chưa tiêm vaccine; ngày 3–14 trẻ bỏ bú, cứng hàm, co cứng, co giật. Huyết thanh kháng độc tố, metronidazol, kiểm soát co cứng; phòng bằng tiêm vaccine cho mẹ.');

/* ---- Hô hấp ---- */
M('divat','Dị vật đường thở',S('Trẻ 1–3 tuổi|Hạt, đồ chơi nhỏ;Hội chứng xâm nhập|Ho sặc đột ngột;Thanh quản – khí quản|Thở rít, tắc hoàn toàn;Phế quản (phải hay gặp)|Khò khè một bên;Biến chứng muộn|Viêm phổi tái diễn'),
[['Tắc hoàn toàn',['<1 tuổi: 5 vỗ lưng + 5 ấn ngực','≥1 tuổi: Heimlich (ấn bụng)','Mất ý thức: CPR, nhìn miệng trước khi thổi','KHÔNG móc mù'],R],['Tắc không hoàn toàn',['Để trẻ ho, tư thế thoải mái','Chuyển viện có nội soi','Không can thiệp gây tắc hoàn toàn'],B],['Chẩn đoán – điều trị',['X-quang hít vào – thở ra: bẫy khí','Nội soi phế quản ống cứng lấy dị vật','Ho sặc + khò khè một bên → nội soi'],G]],
'Dị vật đường thở hay gặp ở trẻ 1–3 tuổi, hội chứng xâm nhập với ho sặc đột ngột; ở phế quản gây khò khè một bên. Tắc hoàn toàn: vỗ lưng – ấn ngực (dưới 1 tuổi) hoặc Heimlich; nội soi phế quản ống cứng lấy dị vật.');

M('hoga','Ho gà',S('Bordetella pertussis|;Giai đoạn viêm long|1–2 tuần, lây mạnh nhất;Ho cơn kịch phát|Tiếng rít, nôn sau ho;Trẻ <3 tháng|Ngừng thở, tím – không có tiếng rít;Biến chứng|Viêm phổi, tăng áp phổi, bệnh não'),
[['Chẩn đoán',['PCR dịch tỵ hầu','Lympho tăng cao (>20 G/L: nặng)'],G],['Điều trị',['Azithromycin 10 mg/kg × 1 ngày rồi','5 mg/kg × 4 ngày (<1 tháng: 10 mg/kg × 5 ngày)','Trẻ <3–6 tháng: nhập viện, monitor','Bạch cầu rất cao: thay máu'],R],['Phòng',['Tiêm Tdap cho mẹ 27–36 tuần (bảo vệ','sơ sinh)','Vaccine DTaP đúng lịch','Dự phòng người tiếp xúc: azithromycin'],B]],
'Ho gà do Bordetella pertussis, ho cơn kịch phát có tiếng rít; trẻ dưới 3 tháng có thể chỉ ngừng thở, tím, nguy cơ tử vong cao. Azithromycin, nhập viện trẻ nhỏ; tiêm Tdap cho mẹ khi mang thai bảo vệ sơ sinh.');

M('mumpnhi','Tràn mủ màng phổi trẻ em',S('Viêm phổi|Phế cầu, tụ cầu vàng;Tràn dịch cận viêm phổi|;Mủ – vách hóa|;Sốt kéo dài dù kháng sinh|;Tổ chức hóa|'),
[['Chẩn đoán',['Siêu âm: lượng dịch, vách hóa','Chọc dịch: mủ, Gram, cấy, PCR'],G],['Điều trị',['Kháng sinh TM (phủ phế cầu, tụ cầu)','Dẫn lưu màng phổi ống nhỏ','+ urokinase / tPA khi vách hóa','VATS khi thất bại'],B],['Tiên lượng',['Trẻ em hồi phục chức năng phổi tốt','X-quang về bình thường sau vài tháng'],R]],
'Tràn mủ màng phổi ở trẻ tiến triển từ tràn dịch cận viêm phổi đến vách hóa, sốt kéo dài dù đã dùng kháng sinh. Siêu âm đánh giá; dẫn lưu kèm tiêu sợi huyết trong màng phổi khi vách hóa.');

M('napthanhmon','Viêm nắp thanh môn',S('Hib (giảm nhờ vaccine)|Liên cầu, tụ cầu;Viêm phù nắp thanh môn|;Sốt cao, đau họng dữ dội|;4D|Chảy nước dãi, khó nuốt, khó thở, khàn;Tắc đường thở đột ngột|'),
[['Nhận diện',['Trẻ ngồi chồm ra trước, há miệng','Vẻ nhiễm độc','X-quang nghiêng: dấu "ngón cái"'],G],['Xử trí',['KHÔNG khám họng bằng đè lưỡi, không','nằm ngửa, không gây khóc','Đặt NKQ tại phòng mổ bởi người có kinh','nghiệm (sẵn mở khí quản)'],R],['Sau đặt',['Ceftriaxon TM','Dự phòng rifampicin cho người tiếp xúc (Hib)'],B]],
'Viêm nắp thanh môn (Hib, liên cầu, tụ cầu) gây sốt cao, chảy nước dãi, khó nuốt, khó thở, trẻ ngồi chồm ra trước; có thể tắc đường thở đột ngột. Không khám họng, đặt nội khí quản tại phòng mổ, ceftriaxon.');

M('xonang','Xơ nang',S('Đột biến CFTR|Lặn;Kênh Cl⁻ bất thường|;Dịch tiết đặc|;Phổi|Nhiễm trùng tái diễn, giãn PQ, Pseudomonas;Tụy, ruột, sinh dục|Phân mỡ, tắc ruột phân su, vô sinh nam'),
[['Chẩn đoán',['Test mồ hôi: Cl⁻ ≥60 mmol/L','Gen CFTR','Sàng lọc sơ sinh (IRT)'],G],['Điều trị',['Vật lý trị liệu hô hấp, NaCl ưu trương,','dornase alfa','Men tụy, vitamin tan trong dầu','Điều biến CFTR (elexacaftor-tezacaftor-','ivacaftor)'],B],['Nhiễm trùng',['Diệt Pseudomonas sớm','Tobramycin khí dung'],R]],
'Xơ nang do đột biến CFTR làm kênh clo bất thường, dịch tiết đặc gây nhiễm trùng phổi tái diễn, suy tụy, tắc ruột phân su. Test mồ hôi chẩn đoán; thuốc điều biến CFTR thay đổi diễn tiến bệnh.');

M('pcd','Rối loạn vận động lông chuyển nguyên phát',S('Đột biến gen lông chuyển|Lặn;Thanh thải nhầy kém|;Viêm mũi xoang, viêm tai giữa mạn|;Giãn phế quản|;Kartagener|Đảo ngược phủ tạng (~50%)'),
[['Gợi ý',['Suy hô hấp sơ sinh đủ tháng không rõ','Ho ướt quanh năm từ nhỏ','Chảy mũi quanh năm','Đảo ngược phủ tạng'],G],['Chẩn đoán',['NO mũi thấp','Kính hiển vi điện tử, video tốc độ cao','Gen'],B],['Điều trị',['Vật lý trị liệu hô hấp','Kháng sinh theo cấy','Theo dõi thính lực'],R]],
'Rối loạn vận động lông chuyển nguyên phát làm thanh thải nhầy kém, gây viêm mũi xoang, viêm tai giữa mạn, giãn phế quản; khoảng một nửa có đảo ngược phủ tạng (Kartagener). NO mũi thấp, vật lý trị liệu hô hấp.');

/* ---- Tim mạch ---- */
M('kawasaki','Bệnh Kawasaki',S('Trẻ <5 tuổi|;Viêm mạch hệ thống cỡ vừa|;Sốt ≥5 ngày|;Tiêu chuẩn lâm sàng|Mắt, môi, ban, chi, hạch;Phình ĐM vành|~25% nếu không điều trị'),
[['Tiêu chuẩn (sốt ≥5 ngày + ≥4/5)',['Viêm kết mạc không chảy mủ','Môi đỏ nứt, lưỡi dâu tây','Ban đa dạng','Phù, đỏ bàn tay – chân → bong da đầu ngón','Hạch cổ ≥1,5 cm một bên'],G],['Điều trị',['IVIG 2 g/kg truyền 10–12 giờ (trong 10 ngày)','Aspirin 30–50 mg/kg/ngày → 3–5 mg/kg/ngày','Nguy cơ cao: thêm corticoid','Kháng IVIG: lặp lại, infliximab'],R],['Theo dõi',['Siêu âm tim lúc chẩn đoán, 2 và 6 tuần','Kawasaki không điển hình: CRP, siêu âm','Hoãn vaccine sống 11 tháng'],B]],
'Kawasaki là viêm mạch cỡ vừa ở trẻ dưới 5 tuổi: sốt ≥5 ngày kèm viêm kết mạc, biến đổi môi miệng, ban, biến đổi đầu chi, hạch cổ; nguy cơ phình động mạch vành. IVIG 2 g/kg kèm aspirin trong 10 ngày đầu.');

M('svttre','Nhịp nhanh kịch phát trên thất ở trẻ em',S('Đường phụ (AVRT)|Hay gặp ở trẻ;Nhũ nhi >220 lần/phút|Trẻ lớn >180;Không thay đổi theo hoạt động|;Nhũ nhi: suy tim nếu kéo dài|Bú kém, xanh tái'),
[['Ổn định',['Nghiệm pháp phế vị: túi đá lên mặt','(nhũ nhi), Valsalva (trẻ lớn)','Adenosin 0,1 mg/kg (tối đa 6 mg) bolus','nhanh → 0,2 mg/kg (tối đa 12 mg)'],B],['Không ổn định',['Sốc điện đồng bộ 0,5–1 J/kg','→ 2 J/kg'],R],['Lâu dài',['Chẹn beta / flecainid dự phòng','Triệt đốt qua catheter (trẻ lớn)','Nhiều trẻ nhũ nhi tự khỏi sau 1 tuổi'],G]],
'Nhịp nhanh kịch phát trên thất ở trẻ thường do đường phụ, tần số trên 220 lần/phút ở nhũ nhi, có thể gây suy tim. Nghiệm pháp phế vị (túi đá lên mặt), adenosin; sốc điện đồng bộ khi không ổn định.');

M('vcmnhi','Viêm cơ tim trẻ em',S('Virus|Enterovirus, adenovirus, parvovirus B19;Viêm – hoại tử cơ tim|;Biểu hiện không đặc hiệu|Mệt, nôn, đau bụng, khó thở;Suy tim, loạn nhịp|;Tối cấp|Sốc tim'),
[['Gợi ý',['Nhịp nhanh không tương xứng sốt','Gan to, ran phổi','Sau nhiễm virus'],G],['Đánh giá',['Troponin, NT-proBNP, ECG','Siêu âm tim, MRI tim'],B],['Điều trị',['Hỗ trợ suy tim','Tối cấp: vận mạch, ECMO','IVIG: bằng chứng hạn chế','Hạn chế thể thao 3–6 tháng'],R]],
'Viêm cơ tim ở trẻ thường do virus, biểu hiện không đặc hiệu (mệt, nôn, đau bụng) dẫn đến suy tim, loạn nhịp; thể tối cấp gây sốc tim. Nghĩ đến khi nhịp nhanh không tương xứng sốt; hỗ trợ tuần hoàn, ECMO khi cần.');

M('suytimtre','Suy tim trẻ em',S('Nhũ nhi|Tim bẩm sinh shunt lớn;Trẻ lớn|Viêm cơ tim, bệnh cơ tim, thấp tim;Tăng gánh thể tích / giảm co bóp|;Bú kém, vã mồ hôi khi bú, chậm lớn|;Thở nhanh, gan to|'),
[['Đánh giá',['Ross (nhũ nhi)','X-quang: tim to','Siêu âm tim, NT-proBNP'],G],['Điều trị',['Lợi tiểu: furosemid 1 mg/kg','Ức chế men chuyển, chẹn beta','Tăng năng lượng (sữa đặc năng lượng)','Điều trị nguyên nhân (đóng shunt)'],B],['Cấp',['O₂ thận trọng ở shunt trái → phải','Thuốc tăng co bóp: milrinon, dobutamin'],R]],
'Suy tim trẻ em ở nhũ nhi thường do tim bẩm sinh shunt lớn, trẻ lớn do viêm cơ tim, bệnh cơ tim; nhũ nhi bú kém, vã mồ hôi khi bú, chậm lớn, thở nhanh, gan to. Lợi tiểu, tăng năng lượng, điều trị nguyên nhân.');

M('tga','Chuyển gốc động mạch',S('ĐMC xuất phát từ thất phải|ĐM phổi từ thất trái;Hai vòng tuần hoàn song song|;Tím nặng ngay sau sinh|;Phụ thuộc trộn máu|Ống ĐM, lỗ bầu dục, TLT'),
[['Chẩn đoán',['Tím không cải thiện với O₂','X-quang: "quả trứng nằm ngang"','Siêu âm tim'],G],['Cấp cứu',['PGE₁ giữ ống ĐM mở','Phá vách liên nhĩ bằng bóng (Rashkind)','khi trộn máu kém'],R],['Phẫu thuật',['Chuyển đổi động mạch (Jatene) trong','2 tuần đầu'],B]],
'Chuyển gốc động mạch tạo hai vòng tuần hoàn song song, tím nặng ngay sau sinh, sống được nhờ trộn máu. PGE₁ giữ ống động mạch, phá vách liên nhĩ bằng bóng; phẫu thuật chuyển đổi động mạch trong 2 tuần đầu.');

M('hlhs','Hội chứng thiểu sản tim trái',S('Thất trái, van hai lá, van chủ, ĐMC thiểu sản|;Tuần hoàn hệ thống phụ thuộc ống ĐM|;Ống đóng (ngày 2–3)|;Sốc, toan nặng|Mạch yếu tứ chi'),
[['Cấp cứu',['PGE₁ duy trì ống ĐM','Tránh O₂ cao, tăng thông khí (tăng','lưu lượng phổi, giảm tưới máu hệ thống)','Cân bằng Qp/Qs'],R],['Phẫu thuật 3 giai đoạn',['Norwood (sơ sinh)','Glenn (4–6 tháng)','Fontan (2–4 tuổi)','Ghép tim'],B],['Sàng lọc',['SpO₂ sơ sinh trước – sau ống','Siêu âm tim thai'],G]],
'Hội chứng thiểu sản tim trái: tuần hoàn hệ thống phụ thuộc ống động mạch, khi ống đóng (ngày 2–3) trẻ sốc, toan nặng. PGE₁, tránh oxy cao; phẫu thuật 3 giai đoạn Norwood – Glenn – Fontan.');

/* ---- Thận – tiết niệu ---- */
M('henoch','Viêm mạch IgA (Henoch – Schönlein)',S('Sau nhiễm khuẩn hô hấp|Trẻ 3–10 tuổi;Lắng đọng IgA thành mạch nhỏ|;Ban xuất huyết sờ thấy|Mông, chi dưới;Đau khớp, đau bụng|Lồng ruột;Viêm thận|Tiểu máu, protein niệu'),
[['Chẩn đoán',['Ban xuất huyết sờ thấy + ≥1: đau bụng,','khớp, sinh thiết IgA, thận','Tiểu cầu, đông máu BÌNH THƯỜNG'],G],['Điều trị',['Phần lớn tự khỏi','Giảm đau (paracetamol / NSAID nếu thận bình','thường)','Đau bụng nặng: prednisolon','Viêm thận nặng: corticoid ± ức chế miễn dịch'],B],['Theo dõi',['Nước tiểu, HA ít nhất 6 tháng','Đau bụng dữ dội → siêu âm (lồng ruột)'],R]],
'Viêm mạch IgA ở trẻ 3–10 tuổi sau nhiễm khuẩn hô hấp: ban xuất huyết sờ thấy ở mông và chi dưới, đau khớp, đau bụng (nguy cơ lồng ruột), viêm thận; tiểu cầu và đông máu bình thường. Phần lớn tự khỏi; theo dõi nước tiểu 6 tháng.');

M('akinhi','Tổn thương thận cấp ở trẻ em',S('Trước thận|Mất nước (tiêu chảy) – hay gặp nhất;Tại thận|HUS, VCT, thuốc;Sau thận|Van niệu đạo sau, sỏi;Creatinin ↑, thiểu niệu|pRIFLE / KDIGO'),
[['Đánh giá',['Cân nặng, dấu mất nước','Nước tiểu, siêu âm','Creatinin theo tuổi'],G],['Xử trí',['Bù dịch nếu thiếu → đánh giá đáp ứng','Quá tải: hạn chế dịch, furosemid','Chỉnh liều thuốc','Điều trị tăng K'],B],['Lọc máu',['Quá tải >10–20% cân nặng','Tăng K kháng trị, toan nặng','Ure rất cao, không đái'],R]],
'Tổn thương thận cấp ở trẻ thường do trước thận (mất nước do tiêu chảy), tại thận (HUS, viêm cầu thận, thuốc) hoặc sau thận (van niệu đạo sau). Quá tải dịch trên 10–20% cân nặng là chỉ định lọc máu.');

M('vur','Trào ngược bàng quang – niệu quản',S('Đoạn niệu quản trong thành bàng quang ngắn|Bẩm sinh;Nước tiểu trào ngược lên thận|;Nhiễm khuẩn tiết niệu sốt|;Sẹo thận|THA, suy thận'),
[['Chẩn đoán',['VCUG: phân độ I–V','DMSA: sẹo thận'],G],['Điều trị',['Độ thấp: theo dõi, nhiều trường hợp','tự khỏi','Kháng sinh dự phòng (độ cao, nhiễm','khuẩn tái diễn)','Điều trị rối loạn đi tiểu, táo bón'],B],['Phẫu thuật',['Độ IV–V, nhiễm khuẩn đột phá','Tiêm nội soi (Deflux) / cắm lại niệu quản'],R]],
'Trào ngược bàng quang – niệu quản do đoạn niệu quản trong thành bàng quang ngắn, gây nhiễm khuẩn tiết niệu có sốt và sẹo thận. Chụp bàng quang ngược dòng phân độ; theo dõi, kháng sinh dự phòng hoặc phẫu thuật.');

M('hus','Hội chứng tan máu ure máu cao',S('E. coli sinh độc tố Shiga (O157:H7)|Tiêu chảy máu;Độc tố tổn thương nội mô|Thận;Vi huyết khối|;Bộ ba|Tan máu vi mạch, giảm tiểu cầu, suy thận cấp;Thần kinh|Co giật'),
[['Chẩn đoán',['Mảnh vỡ HC, LDH ↑, Coombs (–)','Tiểu cầu giảm, creatinin tăng','Cấy phân, PCR Shiga toxin','Không tiêu chảy → HUS không điển hình'],G],['Điều trị',['Hỗ trợ: dịch, truyền HC khi cần','Lọc máu (~50%)','TRÁNH kháng sinh, thuốc cầm tiêu chảy','Không điển hình: eculizumab'],R],['Tiên lượng',['Phần lớn hồi phục thận','Theo dõi HA, protein niệu lâu dài'],B]],
'HUS ở trẻ chủ yếu do E. coli sinh độc tố Shiga sau tiêu chảy máu: tan máu vi mạch, giảm tiểu cầu, suy thận cấp. Điều trị hỗ trợ, lọc máu khi cần; tránh kháng sinh và thuốc cầm tiêu chảy.');

M('bartter','Hội chứng Bartter',S('Đột biến kênh quai Henle|NKCC2, ROMK, ClC-Kb;Mất muối|Như dùng furosemid;Kiềm chuyển hóa hạ K|;Cường aldosteron thứ phát|HA bình thường;Calci niệu cao|Vôi hóa thận'),
[['Phân biệt',['Gitelman: ống xa (như thiazid), hạ Mg,','calci niệu THẤP, khởi phát muộn','Loại trừ nôn ẩn, lạm dụng lợi tiểu'],G],['Điều trị',['Bù K, NaCl','NSAID (indomethacin)','Thuốc lợi tiểu giữ K'],B]],
'Hội chứng Bartter do đột biến kênh ở quai Henle, mất muối như dùng furosemid, kiềm chuyển hóa hạ kali, cường aldosteron thứ phát với huyết áp bình thường, calci niệu cao. Bù kali, NaCl, indomethacin.');

/* ---- Tiêu hóa ---- */
M('hpnhi','Nhiễm Helicobacter pylori ở trẻ em',S('Lây trong gia đình|;Viêm dạ dày|;Loét tá tràng|Ít hơn người lớn;Thiếu máu thiếu sắt kháng trị|;ITP|'),
[['Chỉ định xét nghiệm (ESPGHAN)',['KHÔNG xét nghiệm cho đau bụng chức năng','Nội soi khi nghi bệnh thực thể','Thiếu sắt kháng trị, ITP mạn'],G],['Điều trị',['Theo kháng sinh đồ (kháng clarithromycin','cao)','PPI + amoxicillin + clarithromycin /','metronidazol 14 ngày','Kiểm tra lại sau ≥4 tuần'],B]],
'H. pylori ở trẻ lây trong gia đình, gây viêm dạ dày, ít khi loét; không xét nghiệm cho đau bụng chức năng. Chỉ định nội soi khi nghi bệnh thực thể; điều trị theo kháng sinh đồ 14 ngày.');

M('vgnhi','Viêm gan virus ở trẻ em',S('Viêm gan A|Phân – miệng, tự khỏi;Viêm gan B|Mẹ – con: >90% thành mạn ở sơ sinh;Viêm gan E|;Viêm gan C|Mẹ – con;Viêm gan B mạn|Xơ gan, ung thư gan về sau'),
[['Phòng viêm gan B',['Vaccine trong 24 giờ sau sinh','Mẹ HBsAg (+): + HBIG trong 12 giờ','Mẹ tải lượng cao: tenofovir từ 28 tuần','Kiểm tra HBsAg, anti-HBs lúc 9–12 tháng'],R],['Viêm gan A',['Hỗ trợ','Suy gan cấp hiếm','Vaccine'],G],['Viêm gan B mạn ở trẻ',['Theo dõi ALT, HBV DNA, HBeAg','Điều trị khi viêm hoạt động','(entecavir, tenofovir)'],B]],
'Viêm gan B lây mẹ – con có hơn 90% thành mạn ở trẻ sơ sinh, nguy cơ xơ gan và ung thư gan về sau. Vaccine trong 24 giờ sau sinh kèm HBIG nếu mẹ HBsAg dương tính; viêm gan A thường tự khỏi.');

/* ---- Thần kinh ---- */
M('vnnb','Viêm não Nhật Bản',S('Virus VNNB|Muỗi Culex, lợn;Trẻ 2–15 tuổi|Mùa hè;Viêm não|Đồi thị, hạch nền;Sốt cao, co giật, hôn mê|;Di chứng|~30–50%'),
[['Chẩn đoán',['IgM VNNB dịch não tủy','MRI: đồi thị hai bên'],G],['Điều trị hỗ trợ',['Hạ sốt, chống co giật','Chống phù não (mannitol, đầu cao)','Hô hấp, dinh dưỡng','Phục hồi chức năng sớm'],B],['Phòng',['Vaccine VNNB (tiêm chủng mở rộng)','Diệt muỗi, chuồng lợn xa nhà'],R]],
'Viêm não Nhật Bản ở trẻ 2–15 tuổi vào mùa hè, tổn thương đồi thị và hạch nền, sốt cao, co giật, hôn mê, di chứng nhiều. Không có thuốc đặc hiệu; điều trị hỗ trợ và phòng bằng vaccine.');

M('hsvnao','Viêm não do Herpes simplex',S('HSV-1 (trẻ lớn) / HSV-2 (sơ sinh)|;Thùy thái dương|;Sốt, co giật cục bộ, thay đổi hành vi|;Tử vong cao nếu không điều trị|'),
[['Chẩn đoán',['PCR HSV dịch não tủy (lặp lại nếu âm','sớm)','MRI thái dương','Điện não: sóng nhọn chu kỳ thái dương'],G],['Điều trị',['Acyclovir TM ngay khi nghi','Sơ sinh: 20 mg/kg mỗi 8 giờ × 21 ngày','Trẻ lớn: 10–15 mg/kg mỗi 8 giờ × 14–21 ngày','Đủ nước (độc thận)'],R],['Sau đó',['Sơ sinh: acyclovir uống 6 tháng','Viêm não anti-NMDAR thứ phát (tái phát','triệu chứng sau vài tuần)'],B]],
'Viêm não do HSV tổn thương thùy thái dương, sốt, co giật cục bộ, thay đổi hành vi; tử vong cao nếu không điều trị. Acyclovir tĩnh mạch ngay khi nghi ngờ; sơ sinh 21 ngày rồi uống duy trì 6 tháng.');

M('baonao','Bại não',S('Tổn thương não chưa trưởng thành|Trước, trong, sau sinh;Không tiến triển|;Rối loạn vận động – tư thế|;Thể co cứng (~80%)|Hai chi dưới, nửa người, tứ chi;Kèm|Động kinh, chậm trí tuệ, thị giác'),
[['Nguyên nhân',['Sinh non (xuất huyết não thất, nhuyễn','chất trắng)','Ngạt chu sinh, nhiễm trùng, vàng da nhân'],G],['Phân loại chức năng',['GMFCS I–V'],B],['Can thiệp',['Phục hồi chức năng đa chuyên khoa sớm','Co cứng: botulinum, baclofen','Phẫu thuật chỉnh hình','Dinh dưỡng, chăm sóc hô hấp'],R]],
'Bại não là rối loạn vận động – tư thế do tổn thương não chưa trưởng thành, không tiến triển; thể co cứng chiếm khoảng 80%, kèm động kinh, chậm trí tuệ. Phục hồi chức năng sớm; botulinum, baclofen cho co cứng.');

M('cpt','Chậm phát triển tâm vận động',S('Chậm ≥2 lĩnh vực|<5 tuổi;Vận động thô – tinh, ngôn ngữ, cá nhân – xã hội|;Nguyên nhân|Di truyền, chu sinh, chuyển hóa, môi trường;Mốc báo động|'),
[['Mốc báo động',['Không cười đáp ứng lúc 3 tháng','Không ngồi lúc 9 tháng','Không đi lúc 18 tháng','Không nói từ đơn lúc 16 tháng; mất kỹ năng'],R],['Đánh giá',['Thính lực, thị lực','Sàng lọc tự kỷ (M-CHAT)','Microarray, Fragile X','TSH, chuyển hóa, MRI khi chỉ định'],G],['Can thiệp',['Can thiệp sớm, đa chuyên khoa','Ngôn ngữ, vận động, hoạt động trị liệu'],B]],
'Chậm phát triển tâm vận động khi chậm từ 2 lĩnh vực trở lên ở trẻ dưới 5 tuổi. Nhận diện mốc báo động, đánh giá thính lực, thị lực, sàng lọc tự kỷ, xét nghiệm di truyền; can thiệp sớm đa chuyên khoa.');

M('duchenne','Loạn dưỡng cơ Duchenne',S('Đột biến dystrophin|Liên kết X – trẻ trai;Màng sợi cơ dễ tổn thương|;Yếu cơ gốc chi 3–5 tuổi|Gowers (+), phì đại bắp chân giả;Mất khả năng đi lại|~12 tuổi;Bệnh cơ tim, suy hô hấp|'),
[['Chẩn đoán',['CK tăng rất cao (>10 lần)','Gen DMD','Sinh thiết cơ (ít cần)'],G],['Điều trị',['Corticoid (prednisolon / deflazacort,','vamorolone)','Exon-skipping (đột biến phù hợp)','Liệu pháp gen'],B],['Chăm sóc',['Tim: ƯCMC, theo dõi','Hô hấp: thở máy không xâm nhập','Cột sống, dinh dưỡng','Thận trọng gây mê (succinylcholin)'],R]],
'Duchenne do đột biến dystrophin (liên kết X), yếu cơ gốc chi từ 3–5 tuổi, dấu Gowers, phì đại bắp chân giả, mất khả năng đi lại khoảng 12 tuổi. CK tăng rất cao; corticoid, chăm sóc tim – hô hấp.');

M('sma','Teo cơ tủy sống (SMA)',S('Mất SMN1|Lặn;Thoái hóa neuron vận động sừng trước|;Yếu cơ, giảm trương lực|Trẻ "mềm nhũn";Type 1 (<6 tháng)|Không ngồi được;Suy hô hấp|'),
[['Gợi ý',['Trẻ mềm nhũn, ánh mắt tỉnh táo','Mất phản xạ','Rung giật bó cơ lưỡi'],G],['Chẩn đoán',['Gen SMN1 (mất đồng hợp tử)','Số bản SMN2 (tiên lượng)','Sàng lọc sơ sinh'],B],['Điều trị (càng sớm càng tốt)',['Nusinersen (tiêm nội tủy)','Onasemnogene (liệu pháp gen)','Risdiplam (uống)','Hỗ trợ hô hấp, dinh dưỡng'],R]],
'SMA do mất SMN1 làm thoái hóa neuron vận động sừng trước, trẻ mềm nhũn nhưng ánh mắt tỉnh táo; type 1 khởi phát trước 6 tháng. Xét nghiệm gen; điều trị sớm bằng nusinersen, liệu pháp gen hoặc risdiplam.');

M('adem','Viêm não tủy rải rác cấp (ADEM)',S('Sau nhiễm virus / vaccine|;Tự miễn – mất myelin|;Bệnh não cấp|Thay đổi ý thức, hành vi;Dấu thần kinh đa ổ|;Đơn pha|'),
[['Chẩn đoán',['MRI: tổn thương chất trắng lớn, rải rác','hai bên, chất xám sâu','Anti-MOG (+) ~50%','Loại trừ viêm não nhiễm trùng'],G],['Điều trị',['Methylprednisolon 30 mg/kg/ngày','(tối đa 1 g) × 3–5 ngày → giảm dần','Không đáp ứng: IVIG / thay huyết tương'],B],['Tiên lượng',['Phần lớn hồi phục tốt','Tái phát: nghĩ MOGAD, MS'],R]],
'ADEM là bệnh tự miễn mất myelin sau nhiễm virus hoặc vaccine, gây bệnh não cấp kèm dấu thần kinh đa ổ, thường đơn pha. MRI tổn thương chất trắng rải rác; methylprednisolon liều cao, phần lớn hồi phục tốt.');

M('reye','Hội chứng Reye',S('Aspirin + nhiễm virus|Cúm, thủy đậu;Rối loạn chức năng ty thể|;Gan nhiễm mỡ vi thể|Men gan, NH₃ ↑;Bệnh não cấp|Nôn, li bì, co giật;Phù não|'),
[['Đặc điểm',['Không vàng da','Hạ đường huyết, NH₃ cao','Loại trừ rối loạn chuyển hóa bẩm sinh'],G],['Xử trí',['Hỗ trợ: glucose, kiểm soát phù não','Điều chỉnh đông máu'],B],['Phòng',['KHÔNG dùng aspirin cho trẻ <16 tuổi','(trừ Kawasaki, theo chỉ định)'],R]],
'Hội chứng Reye liên quan dùng aspirin khi nhiễm virus (cúm, thủy đậu), rối loạn ty thể gây gan nhiễm mỡ vi thể và bệnh não cấp với phù não, không vàng da. Không dùng aspirin cho trẻ dưới 16 tuổi.');

/* ---- Nội tiết – chuyển hóa – di truyền ---- */
M('iem','Rối loạn chuyển hóa bẩm sinh',S('Thiếu enzym|Lặn;Tích tụ chất độc / thiếu sản phẩm|;Trẻ bình thường lúc sinh|;Vài ngày sau bú|Bú kém, nôn, li bì, co giật;Mùi bất thường|Siro (MSUD), chuột (PKU)'),
[['Xét nghiệm cấp',['Glucose, khí máu, AG, lactat','NH₃ (>150 µmol/L: nghĩ chu trình ure)','Ceton niệu, acid amin, acid hữu cơ niệu','Lưu mẫu trước điều trị'],G],['Xử trí cấp',['Ngưng protein, glucose 10% liều cao','(chống dị hóa)','NH₃ cao: natri benzoat / phenylbutyrat,','lọc máu','Carnitin, vitamin'],R],['Phòng',['Sàng lọc sơ sinh (PKU, suy giáp...)','PKU: chế độ ăn hạn chế phenylalanin','suốt đời'],B]],
'Rối loạn chuyển hóa bẩm sinh do thiếu enzym: trẻ bình thường lúc sinh, vài ngày sau bú xuất hiện bú kém, nôn, li bì, co giật, mùi bất thường. NH₃, khí máu, lưu mẫu; ngưng protein, glucose liều cao chống dị hóa.');

M('suygiapbs','Suy giáp bẩm sinh',S('Loạn sản tuyến giáp|~85%;Rối loạn tổng hợp hormon|;Thiếu T4 thời kỳ não phát triển|;Thường không triệu chứng sơ sinh|Vàng da kéo dài, thoát vị rốn, lưỡi to;Chậm phát triển trí tuệ|Nếu không điều trị'),
[['Sàng lọc sơ sinh',['TSH máu gót chân 48–72 giờ','TSH cao → xác nhận TSH, FT4 huyết thanh','Siêu âm / xạ hình tuyến giáp'],G],['Điều trị',['Levothyroxin 10–15 µg/kg/ngày','BẮT ĐẦU TRONG 2 TUẦN ĐẦU','Nghiền viên, không trộn sữa đậu nành','Mục tiêu FT4 nửa trên bình thường'],R],['Theo dõi',['TSH, FT4 mỗi 1–2 tháng năm đầu','Đánh giá lại lúc 3 tuổi (thoáng qua?)'],B]],
'Suy giáp bẩm sinh chủ yếu do loạn sản tuyến giáp, thiếu T4 trong thời kỳ não phát triển; thường không triệu chứng lúc sinh. Sàng lọc TSH sơ sinh, levothyroxin bắt đầu trong 2 tuần đầu để tránh chậm phát triển trí tuệ.');

M('dtdt1','Đái tháo đường típ 1 trẻ em',S('Tự miễn phá hủy tế bào beta|;Thiếu insulin|;Tiểu nhiều, uống nhiều, sụt cân|Đái dầm mới;DKA|Lần đầu ~30%;Phù não|Biến chứng DKA nặng nhất'),
[['DKA trẻ em (ISPAD)',['Dịch: bolus 10–20 ml/kg khi sốc,','bù thiếu trong 24–48 giờ','Insulin 0,05–0,1 UI/kg/giờ (sau dịch 1 giờ)','Không bolus insulin, không bicarbonat'],R],['Phù não',['Đau đầu, nhịp chậm, THA, li bì','Mannitol 0,5–1 g/kg / NaCl 3%','Giảm tốc độ dịch'],D],['Điều trị lâu dài',['Insulin nền – bữa / bơm','CGM, mục tiêu HbA1c <7%','Giáo dục gia đình, trường học','Tầm soát tuyến giáp, celiac'],B]],
'Đái tháo đường típ 1 ở trẻ do tự miễn phá hủy tế bào beta, khoảng 30% khởi phát bằng DKA; phù não là biến chứng nặng nhất. Bù dịch từ từ, insulin sau dịch 1 giờ, không bolus insulin; theo dõi dấu hiệu phù não.');

M('cah','Tăng sản thượng thận bẩm sinh',S('Thiếu 21-hydroxylase|~95%;Cortisol, aldosteron ↓|;ACTH ↑ → androgen ↑|;Mất muối|Sơ sinh tuần 1–4: nôn, sốc;Nam hóa|Bé gái: bộ phận sinh dục không rõ'),
[['Chẩn đoán',['17-OH progesteron tăng','Hạ Na, tăng K, hạ đường huyết','Sàng lọc sơ sinh'],G],['Cơn mất muối',['NaCl 0,9% 20 ml/kg','Hydrocortison 50–100 mg/m² TM','Glucose, điều trị tăng K'],R],['Duy trì',['Hydrocortison 10–15 mg/m²/ngày','Fludrocortison + NaCl (nhũ nhi)','Liều stress khi ốm','Tư vấn di truyền, giới tính'],B]],
'Tăng sản thượng thận bẩm sinh chủ yếu do thiếu 21-hydroxylase, giảm cortisol và aldosteron, tăng androgen: cơn mất muối ở sơ sinh tuần 1–4, nam hóa bé gái. 17-OH progesteron chẩn đoán; hydrocortison, fludrocortison.');

M('down','Hội chứng Down',S('Trisomy 21|Tuổi mẹ cao;Đặc điểm hình thái|Mắt xếch, nếp khỉ, giảm trương lực;Tim bẩm sinh ~50%|Ống nhĩ thất;Tiêu hóa|Teo tá tràng, Hirschsprung;Khác|Suy giáp, bạch cầu cấp, Alzheimer sớm'),
[['Sàng lọc trước sinh',['Combined test 11–14 tuần','NIPT','Chẩn đoán: sinh thiết gai rau, chọc ối'],G],['Theo dõi (AAP)',['Siêu âm tim sau sinh','TSH sơ sinh, 6 tháng, rồi hằng năm','Thính lực, thị lực','Công thức máu; ngưng thở khi ngủ'],B],['Lưu ý',['Mất vững đốt đội – trục (thể thao)','Can thiệp sớm phát triển'],R]],
'Hội chứng Down do trisomy 21, kèm tim bẩm sinh (khoảng 50%, ống nhĩ thất), dị tật tiêu hóa, suy giáp, bạch cầu cấp. Sàng lọc trước sinh bằng combined test hoặc NIPT; theo dõi tim, tuyến giáp, thính lực, thị lực.');

M('turner','Hội chứng Turner',S('45,X (hoặc khảm)|;Thấp lùn|;Suy buồng trứng|Dậy thì muộn, vô sinh;Tim|Hẹp eo ĐMC, van hai mảnh;Thận|Thận móng ngựa'),
[['Gợi ý',['Sơ sinh: phù bạch huyết mu tay chân,','cổ có màng','Thấp không rõ nguyên nhân ở bé gái','Vô kinh nguyên phát'],G],['Điều trị',['Hormon tăng trưởng','Estrogen lúc 11–12 tuổi','Có Y: cắt tuyến sinh dục (u nguyên bào sinh dục)'],B],['Theo dõi',['Siêu âm tim, MRI tim (phình ĐMC)','HA, thính lực, tuyến giáp, celiac'],R]],
'Hội chứng Turner (45,X) gây thấp lùn, suy buồng trứng, hẹp eo ĐMC, van động mạch chủ hai mảnh, thận móng ngựa. Hormon tăng trưởng, estrogen ở tuổi dậy thì; theo dõi tim mạch suốt đời.');

M('prader','Hội chứng Prader–Willi',S('Mất biểu hiện vùng 15q11-13 từ bố|;Rối loạn vùng dưới đồi|;Sơ sinh|Giảm trương lực, bú kém;Sau 2 tuổi|Ăn không no, béo phì;Thấp, suy sinh dục, chậm trí tuệ|'),
[['Chẩn đoán',['Methyl hóa DNA 15q11-13'],G],['Điều trị',['Hormon tăng trưởng (sớm)','Kiểm soát môi trường ăn uống (khóa','tủ lạnh)','Hormon sinh dục'],B],['Biến chứng',['Béo phì, ĐTĐ, ngưng thở khi ngủ','Vỡ dạ dày do ăn quá mức','Khó nhận biết sốt, đau'],R]],
'Prader–Willi do mất biểu hiện vùng 15q11-13 từ bố, rối loạn vùng dưới đồi: sơ sinh giảm trương lực, bú kém; sau 2 tuổi ăn không no, béo phì. Hormon tăng trưởng sớm, kiểm soát chặt môi trường ăn uống.');

/* ---- Truyền nhiễm ---- */
M('quaibi','Quai bị',S('Virus quai bị|Giọt bắn;Viêm tuyến mang tai|Một / hai bên;Viêm tinh hoàn|Sau dậy thì;Viêm màng não, viêm tụy|;Điếc|Hiếm, một bên'),
[['Chẩn đoán',['Lâm sàng','PCR nước bọt, IgM'],G],['Điều trị',['Hỗ trợ: giảm đau, chườm','Viêm tinh hoàn: nâng bìu, giảm đau','Cách ly 5 ngày sau sưng tuyến'],B],['Phòng',['Vaccine MMR 2 liều'],R]],
'Quai bị gây viêm tuyến mang tai, biến chứng viêm tinh hoàn (sau dậy thì), viêm màng não, viêm tụy, điếc. Điều trị hỗ trợ, cách ly 5 ngày; phòng bằng vaccine MMR 2 liều.');

M('bachhau','Bạch hầu',S('C. diphtheriae|Chưa tiêm vaccine;Giả mạc họng|Trắng xám, dính;Độc tố|;Tắc thanh quản|Cổ bạnh;Viêm cơ tim, liệt|Tuần 2–6'),
[['Điều trị',['Huyết thanh kháng độc tố (SAD) sớm','Penicillin / erythromycin 14 ngày','Cách ly đến 2 lần cấy âm'],R],['Theo dõi',['ECG hằng ngày','Đường thở: mở khí quản','Liệt màn hầu (sặc), liệt vận nhãn'],B],['Phòng',['DPT theo lịch','Người tiếp xúc: cấy, erythromycin, tiêm','nhắc vaccine'],G]],
'Bạch hầu ở trẻ chưa tiêm vaccine: giả mạc trắng xám dính ở họng, nguy cơ tắc thanh quản, viêm cơ tim và liệt. Huyết thanh kháng độc tố sớm, kháng sinh, cách ly; theo dõi ECG hằng ngày.');

M('laonhi','Lao trẻ em',S('Tiếp xúc nguồn lây|Người lớn trong nhà;Lao sơ nhiễm|Hạch rốn phổi;Ít vi khuẩn|Khó tìm AFB;Thể nặng ở trẻ nhỏ|Lao kê, màng não'),
[['Chẩn đoán',['Tiền sử tiếp xúc','Mantoux / IGRA','X-quang: hạch rốn phổi','Xpert dịch dạ dày, đờm kích thích, phân'],G],['Điều trị',['2RHZE/4RH (liều theo cân nặng)','Lao màng não, xương: 12 tháng + corticoid','(màng não)'],B],['Dự phòng',['BCG sơ sinh','Trẻ <5 tuổi tiếp xúc: loại trừ lao hoạt','động → điều trị lao tiềm ẩn (3HP / 6H)'],R]],
'Lao trẻ em thường lây từ người lớn trong nhà, ít vi khuẩn nên khó tìm AFB; trẻ nhỏ dễ mắc thể nặng (lao kê, màng não). Chẩn đoán dựa vào tiếp xúc, test miễn dịch, X-quang, Xpert; điều trị lao tiềm ẩn cho trẻ dưới 5 tuổi tiếp xúc.');

M('hivnhi','HIV trẻ em',S('Lây mẹ – con|Trong thai, sinh, bú;Tiến triển nhanh ở nhũ nhi|;Chậm lớn, nhiễm trùng tái diễn|;Nhiễm trùng cơ hội|PCP ở nhũ nhi'),
[['Chẩn đoán',['<18 tháng: PCR HIV DNA/RNA','(kháng thể mẹ còn)','Lúc sinh, 6 tuần, 9 tháng','≥18 tháng: kháng thể'],G],['Phòng lây mẹ – con',['Mẹ ARV, tải lượng không phát hiện','Trẻ: ARV dự phòng 6–12 tuần','Cotrimoxazol từ 6 tuần đến khi loại trừ'],B],['Điều trị',['ARV ngay khi chẩn đoán','Phác đồ có dolutegravir theo cân nặng'],R]],
'HIV ở trẻ chủ yếu lây mẹ – con, tiến triển nhanh ở nhũ nhi. Dưới 18 tháng chẩn đoán bằng PCR do kháng thể mẹ còn; phòng lây truyền bằng ARV cho mẹ và dự phòng cho trẻ; ARV ngay khi chẩn đoán.');

M('dainhi','Bệnh dại ở trẻ em',S('Chó cắn|Trẻ hay bị cắn vùng đầu mặt cổ;Gần thần kinh trung ương|Ủ bệnh ngắn hơn;Viêm não|;Tử vong gần 100%|'),
[['Phân độ III ở trẻ',['Vết cắn đầu, mặt, cổ, bàn tay','→ vaccine + huyết thanh ngay','Không chờ theo dõi con vật'],R],['Xử trí vết thương',['Rửa xà phòng dưới vòi nước 15 phút','Sát khuẩn','Huyết thanh thấm quanh vết thương'],B],['Phòng',['Giáo dục trẻ tránh chó lạ','Tiêm vaccine dại cho chó','Dự phòng trước phơi nhiễm vùng nguy cơ cao'],G]],
'Trẻ hay bị chó cắn ở đầu mặt cổ, gần thần kinh trung ương nên thời gian ủ bệnh dại ngắn hơn. Vết cắn độ III phải tiêm vaccine và huyết thanh ngay, không chờ theo dõi con vật.');

/* ---- Huyết học – ung bướu ---- */
M('bccnhi','Bạch cầu cấp trẻ em',S('ALL (~80%)|Đỉnh 2–5 tuổi;Tế bào non tràn ngập tủy|;Suy tủy|Thiếu máu, sốt, xuất huyết;Thâm nhiễm|Gan lách hạch, đau xương;Thần kinh trung ương, tinh hoàn|'),
[['Chẩn đoán',['Phết máu, tủy đồ, dấu ấn miễn dịch','Di truyền tế bào (phân tầng nguy cơ)','Dịch não tủy'],G],['Điều trị ALL',['Cảm ứng – củng cố – tăng cường – duy trì','(2–3 năm)','Dự phòng thần kinh trung ương','Khỏi bệnh ~90%'],B],['Cấp cứu',['Ly giải u: dịch, allopurinol / rasburicase','Sốt giảm BC hạt: KS trong 1 giờ','Bạch cầu tăng cao'],R]],
'Bạch cầu cấp trẻ em chủ yếu là ALL (đỉnh 2–5 tuổi), tế bào non tràn ngập tủy gây suy tủy và thâm nhiễm. Điều trị đa hóa trị 2–3 năm, khỏi bệnh khoảng 90%; xử trí ly giải u và sốt giảm bạch cầu hạt.');

M('hemonhi','Hemophilia ở trẻ em',S('Liên kết X – trẻ trai|;Chảy máu khi bắt đầu tập đi|;Chảy máu khớp|Gối, khuỷu, cổ chân;Chảy máu nội sọ|;Chất ức chế|~30% hemophilia A nặng'),
[['Dấu hiệu',['Bầm tím nhiều khi tập bò, đi','Chảy máu kéo dài sau cắt bao quy đầu,','tiêm','aPTT kéo dài'],G],['Điều trị',['Dự phòng yếu tố VIII/IX / emicizumab','từ nhỏ','Chảy máu khớp: bù yếu tố ngay, RICE','Chấn thương đầu: bù yếu tố trước CT'],B],['Chăm sóc',['Không tiêm bắp, NSAID, aspirin','Vaccine dưới da','Vật lý trị liệu khớp'],R]],
'Hemophilia ở trẻ trai biểu hiện chảy máu khi bắt đầu tập đi, chảy máu khớp, nguy cơ chảy máu nội sọ. Dự phòng yếu tố VIII/IX hoặc emicizumab từ nhỏ; chấn thương đầu bù yếu tố trước khi chụp CT.');

M('g6pdnhi','Thiếu men G6PD ở trẻ em',S('Trẻ trai|;Vàng da sơ sinh nặng|Nguy cơ vàng da nhân;Tan máu cấp|Thuốc, nhiễm trùng, long não;Tiểu sẫm màu, xanh xao|'),
[['Sơ sinh',['Sàng lọc G6PD sơ sinh','Vàng da nặng: chiếu đèn sớm, thay máu','Tránh long não, băng phiến'],G],['Tan máu cấp',['Ngưng tác nhân','Truyền máu khi Hb thấp','Bù dịch'],B],['Tránh',['Primaquin, sulfonamid, nitrofurantoin','Xanh methylen, rasburicase','Đậu tằm, băng phiến'],R]],
'Thiếu G6PD ở trẻ trai gây vàng da sơ sinh nặng và tan máu cấp khi gặp thuốc, nhiễm trùng, long não, băng phiến. Sàng lọc sơ sinh, chiếu đèn sớm; tránh các tác nhân oxy hóa.');

M('neuroblast','U nguyên bào thần kinh',S('Mào thần kinh|Tủy thượng thận, chuỗi giao cảm;Trẻ <5 tuổi|;Khối bụng|Vượt đường giữa, vôi hóa;Di căn|Xương, tủy – "mắt gấu trúc";Cận u|Opsoclonus–myoclonus'),
[['Chẩn đoán',['VMA, HVA niệu tăng','CT / MRI, MIBG','Sinh thiết; MYCN (tiên lượng)'],G],['Điều trị theo nguy cơ',['Thấp: phẫu thuật / theo dõi','(4S ở nhũ nhi có thể tự thoái lui)','Cao: hóa trị, phẫu thuật, ghép tự thân,','xạ trị, anti-GD2'],B]],
'U nguyên bào thần kinh xuất phát từ mào thần kinh ở trẻ dưới 5 tuổi, khối bụng vượt đường giữa có vôi hóa, di căn xương gây mắt gấu trúc. VMA/HVA niệu, MIBG; điều trị theo nguy cơ, MYCN tiên lượng xấu.');

M('retino','U nguyên bào võng mạc',S('Đột biến RB1|Di truyền (hai bên) / tản phát;Trẻ <5 tuổi|;Ánh đồng tử trắng|Thay ánh đỏ;Lác|;Lan|Thị thần kinh, não'),
[['Phát hiện',['Ảnh chụp: đồng tử trắng','Test ánh đỏ ở mọi lần khám trẻ','Soi đáy mắt dưới gây mê, MRI'],G],['Điều trị',['Hóa trị ĐM mắt, toàn thân','Laser, lạnh đông','Khoét bỏ nhãn cầu (tiến triển)'],B],['Di truyền',['Thể di truyền: nguy cơ sarcom xương','Tầm soát anh chị em','Tránh xạ trị nếu được'],R]],
'U nguyên bào võng mạc do đột biến RB1 ở trẻ dưới 5 tuổi, dấu hiệu ánh đồng tử trắng thay ánh đỏ, lác. Test ánh đỏ ở mọi lần khám trẻ; hóa trị, laser, khoét bỏ nhãn cầu khi tiến triển.');

M('fanconi','Thiếu máu Fanconi',S('Đột biến sửa chữa DNA|Lặn;Suy tủy tiến triển|5–10 tuổi;Dị tật|Ngón cái, xương quay, thận, da;Thấp|;Ung thư|AML, ung thư đầu cổ'),
[['Chẩn đoán',['Test vỡ nhiễm sắc thể (DEB / MMC)','Gen FANC'],G],['Điều trị',['Ghép tế bào gốc (phác đồ giảm cường độ)','Androgen hỗ trợ'],B],['Theo dõi',['Tầm soát ung thư đầu cổ, phụ khoa','Tránh tác nhân gây độc DNA, tia X'],R]],
'Thiếu máu Fanconi do đột biến gen sửa chữa DNA, suy tủy tiến triển lúc 5–10 tuổi kèm dị tật ngón cái, xương quay, thận, nguy cơ AML và ung thư đầu cổ. Test vỡ nhiễm sắc thể chẩn đoán; ghép tế bào gốc.');

/* ---- Cấp cứu ---- */
M('honmenhi','Hôn mê trẻ em',S('Nhiễm trùng|Viêm màng não, viêm não, sốt rét;Chuyển hóa|Hạ đường huyết, DKA, chuyển hóa bẩm sinh;Ngộ độc|;Chấn thương|Kể cả bạo hành;Động kinh|Trạng thái không co giật'),
[['Ban đầu',['ABC, glucose mao mạch NGAY','GCS nhi / AVPU','Đồng tử, dấu thoát vị'],R],['Tìm nguyên nhân',['Công thức máu, khí máu, điện giải, NH₃','Ngộ độc, sốt rét (vùng dịch tễ)','CT sọ; dịch não tủy khi an toàn','Điện não'],G],['Điều trị',['Kháng sinh + acyclovir theo kinh nghiệm','khi chưa loại trừ','Kiểm soát áp lực nội sọ','Bạo hành: khám đáy mắt, xương'],B]],
'Hôn mê ở trẻ do nhiễm trùng, chuyển hóa, ngộ độc, chấn thương (kể cả bạo hành) hoặc động kinh không co giật. Đo glucose ngay, ABC; kháng sinh và acyclovir theo kinh nghiệm khi chưa loại trừ nhiễm trùng thần kinh.');

M('bongnhi','Bỏng trẻ em',S('Nước sôi|Hay gặp nhất;Da trẻ mỏng|Bỏng sâu nhanh;Diện tích theo Lund–Browder|Đầu lớn hơn người lớn;Sốc bỏng|>10% diện tích'),
[['Bù dịch',['Parkland: 3–4 ml × kg × %TBSA','+ dịch duy trì có glucose (<30 kg)','Mục tiêu nước tiểu 1 ml/kg/giờ'],R],['Đánh giá',['Lund–Browder (đầu trẻ nhỏ ~18%)','Bỏng hô hấp','Nghĩ bạo hành: bỏng đối xứng, hình','găng – tất, dấu tàn thuốc'],G],['Tại chỗ',['Làm mát nước 20 phút trong 3 giờ đầu','Giảm đau tốt','Chuyển trung tâm bỏng khi >10%'],B]],
'Bỏng trẻ em hay do nước sôi, da mỏng nên bỏng sâu nhanh; diện tích tính theo Lund–Browder (đầu chiếm tỷ lệ lớn). Bù dịch Parkland kèm dịch duy trì có glucose; cảnh giác bạo hành.');

M('diengiatnhi','Điện giật trẻ em',S('Ổ điện, dây điện|;Dòng điện qua cơ thể|;Rung thất / vô tâm thu|Ngừng tim;Bỏng điện|Sâu > bề mặt;Tiêu cơ vân, hội chứng khoang|'),
[['Tại chỗ',['Ngắt nguồn điện trước khi chạm vào','Hồi sinh tim phổi'],R],['Đánh giá',['ECG cho mọi trẻ','Điện hạ thế, không triệu chứng, ECG bình','thường → có thể cho về','Cao thế / mất ý thức / ECG bất thường →','theo dõi monitor'],G],['Bỏng điện',['CK, myoglobin niệu','Dịch duy trì nước tiểu 1–2 ml/kg/giờ','Cắn dây điện: chảy máu ĐM môi muộn (ngày 5–10)'],B]],
'Điện giật có thể gây rung thất hoặc vô tâm thu, bỏng điện sâu hơn bề mặt, tiêu cơ vân. Ngắt nguồn điện trước khi tiếp cận; ECG cho mọi trẻ; trẻ cắn dây điện có nguy cơ chảy máu động mạch môi muộn.');

M('ngodocsat','Ngộ độc sắt',S('Uống viên sắt|>20 mg/kg sắt nguyên tố;Giai đoạn 1 (0–6 giờ)|Nôn, tiêu chảy máu;Giai đoạn 2 (6–24 giờ)|Lui bệnh giả;Giai đoạn 3|Sốc, toan, suy đa tạng;Suy gan, hẹp môn vị|Muộn'),
[['Đánh giá',['Liều sắt nguyên tố (mg/kg)','<20: thường không độc; >60: nặng','Sắt huyết thanh 4–6 giờ','X-quang bụng: viên cản quang'],G],['Điều trị',['Than hoạt KHÔNG hấp phụ sắt','Rửa toàn bộ ruột (nhiều viên)','Deferoxamin TM: sắt >500 µg/dL,','triệu chứng toàn thân, toan'],R],['Lưu ý',['Nước tiểu "rượu vang" khi dùng deferoxamin','Không dùng quá 24 giờ (ARDS)'],B]],
'Ngộ độc sắt trên 20 mg/kg sắt nguyên tố qua các giai đoạn: tiêu hóa, lui bệnh giả, rồi sốc, toan, suy đa tạng. Than hoạt không hấp phụ sắt; rửa toàn bộ ruột, deferoxamin tĩnh mạch khi nặng.');
})();
