/* Hình đợt 21 – Ngoại khoa ít gặp / hiếm gặp */
(function(){
const {M}=window.YK_MECH;
const R='#c0392b',O='#d35400',P='#8e44ad',B='#2471a3',G='#0f5c5a',Y='#7d6608',D='#922b21',K='#1f2a2e';
const C=[Y,O,R,P,D,B,K];
const S=t=>t.split(';').map((x,i)=>{const [a,b]=x.split('|');return [a.trim(),(b||'').trim(),C[i%C.length]]});

/* ---- Tiêu hóa ---- */
M('xoansigma','Xoắn đại tràng sigma',S('Đại tràng sigma dài, mạc treo hẹp|Người già, táo bón;Xoắn quanh trục mạc treo|;Tắc ruột quai kín|Chướng bụng rất lớn;Thiếu máu thành ruột|;Hoại tử, thủng|'),
[['Chẩn đoán',['X-quang: "hạt cà phê", "chữ U ngược"','CT: dấu xoáy mạc treo','Phân biệt xoắn manh tràng'],G],['Không hoại tử',['Tháo xoắn qua nội soi + đặt ống','thông hậu môn','Mổ cắt đại tràng sigma chương trình','(tái phát >50%)'],B],['Mổ cấp cứu',['Viêm phúc mạc, hoại tử','Nội soi thấy niêm mạc tím đen','Hartmann'],R]],
'Đại tràng sigma dài với mạc treo hẹp xoắn quanh trục gây tắc ruột quai kín, chướng bụng rất lớn, thiếu máu thành ruột. Tháo xoắn qua nội soi khi chưa hoại tử, sau đó cắt đại tràng chương trình vì tái phát cao.');

M('tuithua','Viêm túi thừa đại tràng',S('Túi thừa|Áp lực lòng ruột ↑, chế độ ăn ít xơ;Tắc cổ túi, vi thủng|;Viêm túi thừa|Đau hố chậu trái (phương Tây) / phải (châu Á);Biến chứng|Áp xe, thủng, rò, hẹp'),
[['Phân loại Hinchey',['I: áp xe cạnh đại tràng','II: áp xe chậu, xa','III: viêm phúc mạc mủ','IV: viêm phúc mạc phân'],G],['Điều trị',['Không biến chứng: theo dõi, KS chọn lọc','Áp xe >3–4 cm: dẫn lưu qua da','III–IV: phẫu thuật (rửa nội soi / Hartmann /','cắt nối kèm hồi tràng ra da)'],B],['Sau đó',['Nội soi đại tràng sau 6–8 tuần (loại trừ ung','thư nếu chưa)','Chế độ ăn nhiều chất xơ'],R]],
'Viêm túi thừa đại tràng do tắc cổ túi và vi thủng; ở châu Á hay gặp đại tràng phải. Phân loại Hinchey hướng dẫn: kháng sinh chọn lọc, dẫn lưu áp xe, phẫu thuật khi viêm phúc mạc.');

M('tmmtcap','Thiếu máu mạc treo ruột cấp',S('Thuyên tắc / huyết khối ĐM mạc treo tràng trên|;Thiếu máu niêm mạc|Đau dữ dội, khám bụng ít dấu hiệu;Hoại tử xuyên thành|;Viêm phúc mạc, sốc|'),
[['Chẩn đoán',['Đau KHÔNG tương xứng với khám','CTA bụng ngay','Lactat tăng muộn'],G],['Điều trị',['Heparin TM ngay','Tái thông: lấy huyết khối mở /','can thiệp nội mạch','Cắt ruột hoại tử, mổ nhìn lại 24–48 giờ'],R],['Tiên lượng',['Tử vong 50–80%','Chẩn đoán trong 6 giờ cải thiện','Hội chứng ruột ngắn sau cắt rộng'],B]],
'Thuyên tắc hoặc huyết khối động mạch mạc treo tràng trên gây thiếu máu từ niêm mạc đến hoại tử xuyên thành. Đau không tương xứng khám bụng; CTA ngay, heparin, tái thông và cắt ruột hoại tử.');

M('giunoongmat','Giun chui ống mật',S('Giun đũa|Vệ sinh kém;Chui qua bóng Vater|;Đau quặn thượng vị dữ dội|"Đau đột ngột, bụng mềm";Biến chứng|Viêm đường mật, viêm tụy, áp xe gan'),
[['Chẩn đoán',['Đau dữ dội nhưng bụng mềm – không','tương xứng','Siêu âm: hình ống trong đường mật','(dấu "đường ray")'],G],['Điều trị',['Giảm đau, chống co thắt','Albendazol 400 mg liều duy nhất','(sau khi giun ra khỏi đường mật)','ERCP lấy giun khi không ra / biến chứng'],B],['Phòng',['Tẩy giun định kỳ','Vệ sinh ăn uống'],R]],
'Giun đũa chui qua bóng Vater vào đường mật gây đau quặn thượng vị dữ dội trong khi bụng mềm. Siêu âm thấy hình ống trong đường mật; chống co thắt, ERCP lấy giun khi cần.');

M('heppm','Hẹp phì đại môn vị',S('Trẻ 2–8 tuần tuổi|Nam, con đầu;Phì đại cơ môn vị|;Nôn vọt không mật|Sau bú, đói ngay;Kiềm chuyển hóa hạ Cl⁻, hạ K⁺|;Mất nước, sụt cân|'),
[['Chẩn đoán',['Sờ "u ô liu" thượng vị','Siêu âm: cơ dày ≥3–4 mm, dài ≥15–17 mm','Khí máu: kiềm, hạ Cl, hạ K'],G],['Hồi sức TRƯỚC mổ',['Bù dịch NaCl 0,9% + glucose + KCl','Mục tiêu: Cl >100, HCO₃⁻ <28','Không phải cấp cứu ngoại khoa'],R],['Phẫu thuật',['Mở cơ môn vị Ramstedt (nội soi / mở)','Cho bú lại sau vài giờ'],B]],
'Hẹp phì đại môn vị ở trẻ 2–8 tuần tuổi, phì đại cơ môn vị gây nôn vọt không mật, kiềm chuyển hóa hạ clo, hạ kali. Siêu âm chẩn đoán; hồi sức điện giải trước rồi mới mở cơ môn vị.');

M('hepmonvi','Hẹp môn vị',S('Loét tá tràng mạn|Hoặc ung thư hang vị;Xơ hóa – phù nề|;Ứ đọng dạ dày|Nôn thức ăn cũ;Mất nước, kiềm chuyển hóa|Hạ Cl, hạ K;Suy dinh dưỡng|'),
[['Chẩn đoán',['Lắc óc ách lúc đói','Nội soi + sinh thiết (loại trừ ung thư)','X-quang cản quang: dạ dày giãn'],G],['Xử trí',['Đặt sonde dạ dày, rửa','Bù dịch, điện giải, dinh dưỡng','PPI TM'],B],['Can thiệp',['Do loét: nong bóng nội soi','Thất bại: nối vị tràng / cắt dạ dày','Do ung thư: cắt dạ dày / stent'],R]],
'Hẹp môn vị do loét tá tràng mạn hoặc ung thư hang vị gây ứ đọng dạ dày, nôn thức ăn cũ, kiềm chuyển hóa hạ clo. Nội soi sinh thiết loại trừ ung thư; nong bóng hoặc phẫu thuật.');

M('tvsaumo','Thoát vị thành bụng – thoát vị sau mổ',S('Yếu tố nguy cơ|Nhiễm trùng vết mổ, béo phì, hút thuốc;Đóng cân không bền|;Khối phồng thành bụng|Tăng khi ho, rặn;Nghẹt|'),
[['Đánh giá',['CT bụng: kích thước lỗ, mất chỗ','Phân loại EHS'],G],['Điều trị',['Mổ chương trình: đặt lưới','(sau cơ / trong phúc mạc)','Lỗ lớn: tách thành phần','Tối ưu trước mổ: giảm cân, bỏ thuốc lá'],B],['Phòng',['Đóng cân "mũi nhỏ – khoảng ngắn"','(tỷ lệ chỉ/vết mổ 4:1)','Lưới dự phòng ở người nguy cơ cao'],R]],
'Thoát vị sau mổ do đóng cân không bền, nguy cơ tăng khi nhiễm trùng vết mổ, béo phì, hút thuốc. CT đánh giá; mổ đặt lưới, tối ưu yếu tố nguy cơ trước mổ; đóng cân kỹ thuật mũi nhỏ để phòng.');

M('apxetondu','Áp xe tồn dư sau mổ',S('Mổ viêm phúc mạc|Rò miệng nối;Dịch nhiễm khuẩn khu trú|Dưới hoành, Douglas, giữa các quai;Sốt kéo dài, liệt ruột|Ngày 5–7 sau mổ;Nhiễm khuẩn huyết|'),
[['Chẩn đoán',['CT bụng có cản quang','Tìm rò miệng nối'],G],['Điều trị',['Dẫn lưu qua da dưới hướng dẫn CT/siêu âm','Kháng sinh theo cấy mủ','Ổ nhỏ <3 cm: kháng sinh đơn thuần'],B],['Mổ lại',['Dẫn lưu thất bại, nhiều ổ','Rò miệng nối có viêm phúc mạc'],R]],
'Áp xe tồn dư sau mổ viêm phúc mạc hoặc do rò miệng nối, hay ở dưới hoành, túi cùng Douglas, giữa các quai ruột; gây sốt kéo dài ngày 5–7. CT chẩn đoán; dẫn lưu qua da kèm kháng sinh.');

M('ogilvie','Hội chứng Ogilvie (giả tắc đại tràng cấp)',S('Bệnh nặng, sau mổ, thuốc|Opioid, kháng cholinergic;Rối loạn thần kinh tự chủ|;Giãn đại tràng không có tắc cơ học|Manh tràng;Manh tràng >12 cm|Nguy cơ thủng'),
[['Chẩn đoán',['CT: giãn đại tràng, không có vị trí tắc','Loại trừ tắc cơ học, C. difficile'],G],['Điều trị',['Bảo tồn: nhịn ăn, sonde, ống thông hậu môn,','ngưng opioid, điều chỉnh K, Mg','Neostigmin 2 mg TM (monitor, atropin sẵn)','Nội soi giải áp'],B],['Phẫu thuật',['Thủng, thiếu máu','Thất bại các biện pháp trên','Mở manh tràng ra da / cắt đại tràng'],R]],
'Hội chứng Ogilvie là giãn đại tràng cấp không có tắc cơ học, gặp ở bệnh nhân nặng, sau mổ, dùng opioid; manh tràng trên 12 cm có nguy cơ thủng. Bảo tồn, neostigmin, nội soi giải áp.');

M('gist','U mô đệm đường tiêu hóa (GIST)',S('Tế bào kẽ Cajal|Đột biến KIT / PDGFRA;Dạ dày (60%), ruột non|;U dưới niêm mạc|;Chảy máu, khối bụng|'),
[['Chẩn đoán',['Siêu âm nội soi + sinh thiết','Hóa mô miễn dịch: CD117 (KIT), DOG1','CT phân giai đoạn'],G],['Điều trị',['Phẫu thuật cắt R0 (không nạo hạch)','Nguy cơ cao: imatinib bổ trợ 3 năm','Không cắt được / di căn: imatinib'],B],['Nguy cơ tái phát',['Kích thước, chỉ số nhân chia, vị trí','Vỡ u trong mổ: nguy cơ rất cao'],R]],
'GIST xuất phát từ tế bào kẽ Cajal với đột biến KIT hoặc PDGFRA, hay gặp ở dạ dày. CD117 và DOG1 dương tính; phẫu thuật cắt R0 không cần nạo hạch, imatinib bổ trợ khi nguy cơ cao.');

M('utoha','Ung thư ống hậu môn',S('HPV 16|Suy giảm miễn dịch, HIV;Ung thư biểu mô vảy|;Chảy máu, đau, khối hậu môn|;Hạch bẹn|'),
[['Chẩn đoán',['Sinh thiết','MRI chậu, CT, PET-CT','HIV'],G],['Điều trị',['Hóa xạ trị (Nigro): 5-FU/capecitabin','+ mitomycin + xạ trị','Bảo tồn cơ thắt'],B],['Phẫu thuật',['Còn sót / tái phát sau hóa xạ:','cắt cụt trực tràng qua ngả bụng – tầng','sinh môn'],R]],
'Ung thư ống hậu môn chủ yếu là biểu mô vảy liên quan HPV 16. Hóa xạ trị (Nigro) là điều trị đầu tay, bảo tồn cơ thắt; phẫu thuật cắt cụt khi còn sót hoặc tái phát.');

M('tvbit','Thoát vị bịt',S('Phụ nữ già, gầy|"Thoát vị bà già";Ruột qua lỗ bịt|;Tắc ruột|Khó sờ thấy khối;Đau mặt trong đùi|Dấu Howship–Romberg'),
[['Chẩn đoán',['Tắc ruột non ở phụ nữ già gầy, không','mổ cũ','CT: quai ruột giữa cơ lược và cơ bịt'],G],['Điều trị',['Mổ cấp cứu','Hoại tử ruột thường gặp (chẩn đoán muộn)','Đóng lỗ bịt / đặt lưới'],R]],
'Thoát vị bịt hay gặp ở phụ nữ già gầy, ruột chui qua lỗ bịt gây tắc ruột, khó sờ thấy khối, đau mặt trong đùi (dấu Howship–Romberg). CT chẩn đoán; mổ cấp cứu, hoại tử ruột thường gặp.');

/* ---- Gan mật tụy ---- */
M('hccmo','Ung thư gan – chỉ định cắt gan',S('HCC khu trú|BCLC 0–A;Chức năng gan còn tốt|Child–Pugh A;Không tăng áp cửa đáng kể|;Thể tích gan còn lại đủ|≥30% (xơ gan ≥40%)'),
[['Đánh giá trước mổ',['Child–Pugh, MELD, ICG R15','CT thể tích gan còn lại','Tăng áp cửa: tiểu cầu <100, giãn TM'],G],['Lựa chọn',['Cắt gan theo giải phẫu','Đốt sóng cao tần: u ≤3 cm','Ghép gan: tiêu chuẩn Milan (1 u ≤5 cm','hoặc ≤3 u ≤3 cm)'],B],['Tăng thể tích gan còn lại',['Nút TM cửa','ALPPS'],R]],
'Cắt gan cho HCC khi u khu trú, chức năng gan còn tốt (Child–Pugh A), không tăng áp cửa đáng kể và thể tích gan còn lại đủ. Đốt sóng cao tần cho u nhỏ; ghép gan theo tiêu chuẩn Milan.');

M('udautuy','Ung thư đầu tụy – bóng Vater',S('Ung thư biểu mô tuyến|Hút thuốc, ĐTĐ mới, viêm tụy mạn;Tắc ống mật chủ|Vàng da không đau;Túi mật to|Courvoisier;Xâm lấn mạch|Quyết định cắt được'),
[['Đánh giá',['CT tụy 3 pha','CA 19-9','Siêu âm nội soi + sinh thiết','Phân loại: cắt được / ranh giới / không'],G],['Điều trị',['Cắt khối tá tụy (Whipple)','Hóa trị bổ trợ mFOLFIRINOX','Ranh giới: hóa trị tân bổ trợ','Không cắt được: stent đường mật, hóa trị'],B],['Bóng Vater',['Tiên lượng tốt hơn','Vàng da dao động, chảy máu'],R]],
'Ung thư đầu tụy gây vàng da không đau do tắc ống mật chủ, túi mật to; xâm lấn mạch quyết định khả năng cắt. Cắt khối tá tụy kèm hóa trị bổ trợ mFOLFIRINOX; ung thư bóng Vater tiên lượng tốt hơn.');

M('nanggiatuy','Nang giả tụy',S('Sau viêm tụy cấp / mạn|;Ổ dịch quanh tụy|<4 tuần;Nang có vỏ xơ|≥4 tuần;Biến chứng|Nhiễm trùng, chảy máu (giả phình), chèn ép'),
[['Phân loại (Atlanta)',['Ổ dịch quanh tụy cấp → nang giả','Ổ hoại tử cấp → hoại tử có vỏ (WON)'],G],['Chỉ định can thiệp',['Có triệu chứng: đau, chèn ép, tắc','Nhiễm trùng','Không dựa vào kích thước đơn thuần'],B],['Phương pháp',['Dẫn lưu qua nội soi (siêu âm nội soi,','stent kim loại)','Hoại tử nhiễm trùng: tiếp cận từng bước','Giả phình: nút mạch'],R]],
'Nang giả tụy hình thành sau viêm tụy khi ổ dịch có vỏ xơ sau 4 tuần. Can thiệp khi có triệu chứng hoặc nhiễm trùng, ưu tiên dẫn lưu qua siêu âm nội soi; giả phình động mạch cần nút mạch.');

M('nangomc','Nang ống mật chủ',S('Nối mật – tụy bất thường|;Trào ngược dịch tụy vào đường mật|;Giãn đường mật|Todani I–V;Tam chứng|Đau, vàng da, khối HSP;Ung thư đường mật|'),
[['Chẩn đoán',['Siêu âm, MRCP','Todani: I (hay gặp nhất) – V (Caroli)'],G],['Điều trị',['Cắt bỏ nang + nối ống gan – hỗng tràng','Roux-en-Y','Không nối nang – ruột (nguy cơ ung thư)'],B],['Lưu ý',['Biến chứng: viêm tụy, viêm đường mật,','sỏi','Theo dõi lâu dài sau mổ'],R]],
'Nang ống mật chủ do nối mật – tụy bất thường, dịch tụy trào ngược làm giãn đường mật, nguy cơ ung thư đường mật. Cắt bỏ nang và nối ống gan – hỗng tràng Roux-en-Y.');

M('spn','U đặc giả nhú tụy',S('Phụ nữ trẻ|20–30 tuổi;U lớn, giới hạn rõ|Đặc – nang, xuất huyết;Ít triệu chứng|Đau, khối bụng;Ác tính thấp|'),
[['Chẩn đoán',['CT / MRI: khối đặc – nang, vỏ rõ','β-catenin nhân (+)'],G],['Điều trị',['Phẫu thuật cắt bỏ hoàn toàn','Tiên lượng rất tốt (>95% sống 5 năm)'],B]],
'U đặc giả nhú tụy gặp ở phụ nữ trẻ, khối lớn giới hạn rõ, cấu trúc đặc – nang có xuất huyết, ác tính thấp. Phẫu thuật cắt bỏ hoàn toàn, tiên lượng rất tốt.');

M('mirizzi','Hội chứng Mirizzi',S('Sỏi kẹt cổ túi mật / ống túi mật|;Chèn ép ống gan chung|;Vàng da tắc mật|;Rò túi mật – đường mật|Csendes I–V'),
[['Chẩn đoán',['MRCP / ERCP','Thường phát hiện trong mổ'],G],['Điều trị',['Mổ mở / nội soi kinh nghiệm','I: cắt túi mật (bán phần)','Rò: sửa đường mật, nối mật – ruột'],B],['Lưu ý',['Nguy cơ tổn thương đường mật cao','Loại trừ ung thư túi mật'],R]],
'Hội chứng Mirizzi do sỏi kẹt cổ túi mật chèn ép ống gan chung gây vàng da tắc mật, có thể tạo rò túi mật – đường mật. Nguy cơ tổn thương đường mật cao khi mổ.');

/* ---- Chấn thương ---- */
M('mangsuon','Mảng sườn di động',S('≥3 xương sườn liền nhau|Gãy ≥2 chỗ mỗi xương;Hô hấp đảo ngược|;Đụng dập phổi bên dưới|Nguyên nhân giảm O₂ chính;Suy hô hấp|'),
[['Xử trí',['Giảm đau tích cực: phong bế ngoài màng','cứng / cơ dựng sống','O₂, vật lý trị liệu hô hấp','Thở máy khi suy hô hấp'],R],['Cố định xương sườn',['Phẫu thuật sớm (<72 giờ)','Giảm thời gian thở máy, viêm phổi'],B],['Theo dõi',['Đụng dập phổi tiến triển 24–48 giờ','Hạn chế dịch quá mức'],G]],
'Mảng sườn di động khi ≥3 xương sườn liền nhau gãy hai chỗ, gây hô hấp đảo ngược; đụng dập phổi bên dưới là nguyên nhân chính giảm oxy. Giảm đau tích cực, cố định xương sườn sớm khi phù hợp.');

M('ctthan','Chấn thương thận',S('Chấn thương kín / xuyên|;Tiểu máu|;Phân độ AAST I–V|;Đa số điều trị bảo tồn|'),
[['Đánh giá',['CT có thì muộn (đường tiết)','Chỉ định CT: tiểu máu đại thể, vi thể +','tụt HA, cơ chế giảm tốc mạnh'],G],['Điều trị',['Huyết động ổn: bảo tồn (độ I–IV)','Thoát cản quang: nút mạch','Rò nước tiểu: JJ'],B],['Mổ',['Huyết động không ổn','Máu tụ lan rộng, đập','Độ V đứt cuống'],R]],
'Chấn thương thận phân độ AAST I–V trên CT có thì muộn; phần lớn điều trị bảo tồn khi huyết động ổn. Nút mạch khi thoát thuốc cản quang; mổ khi huyết động không ổn định.');

M('chenepkhoang','Hội chứng chèn ép khoang',S('Gãy xương, tái tưới máu, bột chặt|Bỏng, tiêm truyền;Áp lực khoang ↑|;Tưới máu mao mạch ↓|;Thiếu máu cơ – thần kinh|6 giờ;Hoại tử, tiêu cơ vân|Co rút Volkmann'),
[['Chẩn đoán LÂM SÀNG',['Đau không tương xứng, tăng khi duỗi','thụ động','Khoang căng cứng','Mất mạch, liệt: MUỘN'],G],['Đo áp lực',['ΔP = HA tâm trương − áp lực khoang','ΔP <30 mmHg → rạch cân','Hữu ích ở bệnh nhân hôn mê'],B],['Xử trí',['Tháo bột, băng','Chi ngang tim (không nâng cao)','Rạch cân KHẨN tất cả khoang','Theo dõi CK, myoglobin'],R]],
'Áp lực khoang tăng làm giảm tưới máu mao mạch, thiếu máu cơ – thần kinh, hoại tử sau khoảng 6 giờ. Chẩn đoán lâm sàng (đau khi duỗi thụ động); ΔP dưới 30 mmHg là chỉ định rạch cân khẩn.');

M('khungchau','Gãy khung chậu',S('Năng lượng cao|;Mất vững vòng chậu|Ép trước sau, ép bên, cắt dọc;Chảy máu|Đám rối TM trước xương cùng (85%);Sốc mất máu|Tử vong cao;Tổn thương phối hợp|Niệu đạo, bàng quang, trực tràng'),
[['Hồi sức',['Đai khung chậu ngang mấu chuyển lớn','Truyền máu 1:1:1, tranexamic acid','Không lắc khung chậu nhiều lần'],R],['Cầm máu',['Chèn gạc sau phúc mạc','Nút mạch (thoát cản quang ĐM)','REBOA','Cố định ngoài'],D],['Tổn thương niệu đạo',['Máu miệng sáo → KHÔNG đặt sonde tiểu','Chụp niệu đạo ngược dòng','Mở bàng quang ra da'],B]],
'Gãy khung chậu mất vững gây chảy máu (chủ yếu đám rối tĩnh mạch trước xương cùng), sốc mất máu. Đai khung chậu, truyền máu tỷ lệ, chèn gạc sau phúc mạc hoặc nút mạch; máu miệng sáo thì không đặt sonde tiểu.');

M('vobq','Vỡ bàng quang',S('Gãy khung chậu / đấm khi căng|;Trong phúc mạc|Vỡ vòm – bàng quang căng;Ngoài phúc mạc|Gãy khung chậu (hay gặp);Tiểu máu đại thể|'),
[['Chẩn đoán',['Chụp bàng quang CT ngược dòng','(≥350 ml cản quang)'],G],['Điều trị',['Trong phúc mạc: MỔ khâu','Ngoài phúc mạc: sonde tiểu 10–14 ngày','(mổ nếu cổ bàng quang, mảnh xương)'],B]],
'Vỡ bàng quang trong phúc mạc (vỡ vòm khi bàng quang căng) cần mổ khâu; ngoài phúc mạc (do gãy khung chậu) thường chỉ cần đặt sonde tiểu. Chụp CT bàng quang ngược dòng để chẩn đoán.');

M('cttuy','Chấn thương tụy – tá tràng',S('Lực ép thượng vị vào cột sống|Tay lái xe đạp, vô lăng;Tổn thương ống tụy|;Rò dịch tụy|Biểu hiện muộn;Thủng tá tràng sau phúc mạc|'),
[['Chẩn đoán',['CT có thể bỏ sót sớm → lặp lại','Amylase / lipase tăng','MRCP / ERCP đánh giá ống tụy'],G],['Điều trị',['Không tổn thương ống: bảo tồn, dẫn lưu','Đứt ống ở thân – đuôi: cắt tụy đuôi','Đầu tụy – tá tràng phức tạp: kiểm soát','tổn thương, dẫn lưu'],B]],
'Chấn thương tụy – tá tràng do lực ép thượng vị vào cột sống (tay lái xe đạp); tổn thương ống tụy và thủng tá tràng sau phúc mạc dễ chẩn đoán muộn. Đứt ống ở thân – đuôi thường cắt tụy đuôi.');

M('bonghoachat','Bỏng hóa chất',S('Acid|Hoại tử đông – tự giới hạn;Kiềm|Hoại tử hóa lỏng – thấm sâu, nặng hơn;Tiếp xúc kéo dài|Tổn thương tiếp diễn;Toàn thân|Hydrofluoric acid: hạ Ca'),
[['Xử trí ban đầu',['Cởi bỏ quần áo, chải bột khô','Rửa nước sạch lượng lớn ≥30 phút','(kiềm: lâu hơn)','KHÔNG trung hòa'],R],['Mắt',['Rửa liên tục đến pH 7–7,5','Khám nhãn khoa khẩn'],D],['Đặc biệt',['Hydrofluoric acid: calci gluconat gel /','tiêm tại chỗ, theo dõi Ca, ECG','Phenol: polyethylen glycol'],B]],
'Bỏng acid gây hoại tử đông tự giới hạn, bỏng kiềm gây hoại tử hóa lỏng thấm sâu và nặng hơn. Rửa nước lượng lớn tối thiểu 30 phút, không trung hòa; acid hydrofluoric cần calci gluconat.');

M('vocoh','Vỡ cơ hoành',S('Chấn thương kín / xuyên|Bên trái hay gặp;Tạng bụng lên ngực|;Suy hô hấp|;Chẩn đoán muộn|Thoát vị nghẹt sau nhiều năm'),
[['Chẩn đoán',['X-quang: sonde dạ dày trên ngực','CT: dấu "cổ áo", tạng tiếp xúc thành ngực','Nội soi ổ bụng (vết thương xuyên ngực','bụng trái)'],G],['Điều trị',['Mổ khâu cơ hoành','Cấp: qua đường bụng','Muộn: qua đường ngực'],B]],
'Vỡ cơ hoành (thường bên trái) cho tạng bụng lên lồng ngực gây suy hô hấp, dễ chẩn đoán muộn đến khi thoát vị nghẹt. CT hoặc nội soi chẩn đoán; mổ khâu cơ hoành.');

M('dungdaptim','Đụng dập tim',S('Lực ép ngực|Vô lăng;Tổn thương cơ tim|Thất phải;Loạn nhịp|;Suy bơm|;Vỡ tim, van|Hiếm'),
[['Đánh giá',['ECG + troponin cho mọi chấn thương','ngực nghi ngờ','Cả hai bình thường: loại trừ'],G],['Xử trí',['Bất thường: theo dõi monitor 24–48 giờ','Siêu âm tim khi huyết động không ổn','Điều trị loạn nhịp, suy tim'],B]],
'Đụng dập tim do lực ép ngực, tổn thương cơ tim (thường thất phải), gây loạn nhịp và suy bơm. ECG và troponin bình thường cho phép loại trừ; bất thường thì theo dõi monitor 24–48 giờ.');

M('eodmc','Tổn thương eo động mạch chủ',S('Giảm tốc đột ngột|Tai nạn tốc độ cao;Eo ĐMC (dây chằng động mạch)|Điểm cố định;Rách thành|;Phần lớn tử vong tại chỗ|'),
[['Chẩn đoán',['X-quang: trung thất rộng >8 cm, mất','cửa sổ chủ – phế','CTA ngực'],G],['Điều trị',['Kiểm soát HA: tâm thu 100–120,','nhịp <100 (chẹn beta)','Can thiệp nội mạch (TEVAR) – ưu tiên','Thứ tự ưu tiên trong đa chấn thương'],R]],
'Giảm tốc đột ngột làm rách thành động mạch chủ ở eo (điểm cố định dây chằng động mạch); phần lớn tử vong tại chỗ. Trung thất rộng trên X-quang, CTA xác định; kiểm soát huyết áp và TEVAR.');

M('vuilap','Hội chứng vùi lấp (chèn ép kéo dài)',S('Chi bị đè ép lâu|Sập nhà, động đất;Thiếu máu – hoại tử cơ|;Giải phóng chèn ép|Tái tưới máu;Myoglobin, K⁺ vào máu|;Suy thận cấp, ngừng tim|'),
[['Trước khi giải phóng',['Truyền NaCl 0,9% 1–1,5 L/giờ','Chuẩn bị điều trị tăng K','Garo tạm thời (chọn lọc)'],R],['Sau giải phóng',['Dịch duy trì nước tiểu 200–300 ml/giờ','Theo dõi K⁺, CK, ECG','Lọc máu sớm','Hội chứng khoang'],D],['Lưu ý',['Ngừng tim đột ngột khi vừa giải phóng','("tử vong mỉm cười")'],B]],
'Chi bị đè ép lâu gây hoại tử cơ; khi giải phóng, myoglobin và kali tràn vào máu gây suy thận cấp, ngừng tim. Truyền dịch trước khi giải phóng, duy trì nước tiểu cao, lọc máu sớm.');

M('fes','Hội chứng thuyên tắc mỡ',S('Gãy xương dài, xương chậu|;Hạt mỡ vào tuần hoàn|;Thuyên tắc vi mạch + viêm|24–72 giờ;Bộ ba|Suy hô hấp, lú lẫn, ban xuất huyết'),
[['Gurd (1 chính + 4 phụ)',['Chính: suy hô hấp, thần kinh, ban','xuất huyết (nách, kết mạc)','Phụ: sốt, nhịp nhanh, vàng da, giảm tiểu','cầu, mỡ trong nước tiểu'],G],['Điều trị',['Hỗ trợ hô hấp','Cố định xương sớm (phòng)','Corticoid: không khuyến cáo thường quy'],B],['Hình ảnh',['MRI não: "bầu trời sao" (DWI)','CT ngực: kính mờ'],R]],
'Thuyên tắc mỡ sau gãy xương dài 24–72 giờ với bộ ba suy hô hấp, lú lẫn, ban xuất huyết ở nách và kết mạc. Điều trị hỗ trợ; cố định xương sớm giúp phòng ngừa.');

M('acl','Đứt dây chằng chéo trước',S('Xoay gối khi chân cố định|Thể thao;Tiếng "rắc", sưng nhanh|Tràn máu khớp;Lỏng gối|;Tổn thương phối hợp|Sụn chêm, dây chằng bên trong'),
[['Khám',['Lachman (nhạy nhất)','Ngăn kéo trước','Pivot shift','MRI xác định'],G],['Điều trị',['Ít vận động: phục hồi chức năng','Vận động viên, lỏng gối: tái tạo dây','chằng (gân bán gân, gân bánh chè)'],B],['Biến chứng nếu không điều trị',['Rách sụn chêm','Thoái hóa khớp sớm'],R]],
'Đứt dây chằng chéo trước do xoay gối khi chân cố định, tiếng rắc và sưng nhanh do tràn máu khớp. Lachman nhạy nhất, MRI xác định; tái tạo dây chằng cho người vận động nhiều.');

/* ---- Nhiễm trùng ngoại khoa ---- */
M('fournier','Hoại thư Fournier',S('ĐTĐ, rượu, suy giảm miễn dịch|;Nhiễm khuẩn hỗn hợp|Từ tiết niệu, hậu môn, da;Viêm cân hoại tử tầng sinh môn|;Lan nhanh|Bìu, dương vật, thành bụng;Sốc nhiễm khuẩn|'),
[['Nhận diện',['Đau dữ dội, sưng đỏ, da tím đen','Lạo xạo dưới da','Đau vượt quá dấu hiệu bên ngoài'],G],['Điều trị',['Cắt lọc rộng KHẨN, lặp lại mỗi 24–48 giờ','Kháng sinh: piperacillin-tazobactam /','carbapenem + clindamycin + vancomycin','Hồi sức sốc'],R],['Sau đó',['Hậu môn nhân tạo (nếu cần)','Liệu pháp áp lực âm','Tạo hình che phủ'],B]],
'Hoại thư Fournier là viêm cân hoại tử tầng sinh môn do nhiễm khuẩn hỗn hợp, lan rất nhanh, gặp ở người ĐTĐ, nghiện rượu. Cắt lọc rộng khẩn và lặp lại, kháng sinh phổ rộng kèm clindamycin.');

M('vxtx','Viêm xương tủy xương',S('Đường máu|Trẻ em – hành xương;Lan kế cận / sau gãy hở, mổ|;Tụ cầu vàng|;Viêm – hoại tử xương|Mảnh xương chết;Mạn tính|Đường rò'),
[['Chẩn đoán',['MRI nhạy nhất (sớm)','X-quang thay đổi sau 10–14 ngày','Sinh thiết / cấy xương','CRP, máu lắng theo dõi'],G],['Cấp tính',['Kháng sinh 4–6 tuần','Trẻ em: chuyển uống sớm','Dẫn lưu áp xe dưới màng xương'],B],['Mạn tính',['Cắt lọc lấy mảnh xương chết','Kháng sinh theo cấy','Ghép xương, Ilizarov'],R]],
'Viêm xương tủy xương theo đường máu (trẻ em, hành xương) hoặc lan kế cận sau gãy hở, phẫu thuật; thường do tụ cầu vàng. MRI phát hiện sớm; cấp tính dùng kháng sinh kéo dài, mạn tính cần cắt lọc mảnh xương chết.');

M('hoaithuhoi','Hoại thư sinh hơi',S('Clostridium perfringens|Vết thương bẩn, dập nát;Độc tố α|;Hoại tử cơ lan nhanh|Vài giờ;Hơi trong mô|Lạo xạo;Sốc nhiễm độc, tan máu|'),
[['Nhận diện',['Đau dữ dội, sưng nề tăng nhanh','Dịch nâu, mùi hôi ngọt','Lạo xạo, hơi trên X-quang'],G],['Điều trị',['Cắt lọc rộng / cắt cụt KHẨN','Penicillin G + clindamycin','Oxy cao áp (hỗ trợ, không trì hoãn mổ)'],R],['Phòng',['Cắt lọc vết thương dập nát kỹ','Không khâu kín vết thương bẩn'],B]],
'Hoại thư sinh hơi do Clostridium perfringens trong vết thương dập nát, độc tố α gây hoại tử cơ lan nhanh trong vài giờ, có hơi trong mô, sốc nhiễm độc. Cắt lọc hoặc cắt cụt khẩn, penicillin kèm clindamycin.');

M('vcanhoaitu','Viêm cân hoại tử',S('Type I đa vi khuẩn|ĐTĐ, tầng sinh môn;Type II liên cầu nhóm A|Người khỏe;Vibrio vulnificus|Hải sản, nước mặn, xơ gan;Lan theo cân|;Sốc nhiễm độc|'),
[['Nhận diện sớm',['Đau KHÔNG tương xứng','Phù cứng vượt quá vùng đỏ','Bọng nước, hoại tử da, mất cảm giác','LRINEC hỗ trợ (không loại trừ)'],G],['Điều trị',['Mổ thăm dò – cắt lọc khẩn ("ngón tay','thăm dò")','Carbapenem / piperacillin + clindamycin','+ vancomycin','Vibrio: doxycyclin + ceftazidim'],R],['Sau đó',['Cắt lọc lại 24 giờ','IVIG (liên cầu nhóm A – sốc nhiễm độc)'],B]],
'Viêm cân hoại tử type I đa vi khuẩn, type II liên cầu nhóm A, hoặc Vibrio vulnificus ở người xơ gan sau tiếp xúc hải sản; lan theo cân, sốc nhiễm độc. Đau không tương xứng là dấu hiệu sớm; mổ cắt lọc khẩn.');

M('uxuong','U xương ác tính',S('Sarcom xương|Tuổi dậy thì, quanh gối;Ewing|Thân xương, trẻ em;Đau xương về đêm, sưng|;Gãy xương bệnh lý|;Di căn phổi|'),
[['Hình ảnh',['Sarcom xương: tia mặt trời, tam giác Codman','Ewing: "vỏ hành"','MRI toàn bộ xương, CT ngực'],G],['Sinh thiết',['Tại trung tâm sẽ phẫu thuật','Đường sinh thiết nằm trong vùng cắt'],B],['Điều trị',['Hóa trị tân bổ trợ → phẫu thuật bảo tồn','chi → hóa trị bổ trợ','Ewing: nhạy xạ trị'],R]],
'U xương ác tính hay gặp: sarcom xương (tuổi dậy thì, quanh gối) và Ewing (thân xương, trẻ em); đau xương về đêm, gãy xương bệnh lý. Sinh thiết tại trung tâm phẫu thuật; hóa trị tân bổ trợ rồi phẫu thuật bảo tồn chi.');

/* ---- Thần kinh ---- */
M('unao','U não',S('Nguyên phát|U thần kinh đệm, màng não, tuyến yên;Di căn|Phổi, vú, hắc tố (hay gặp nhất);Tăng áp lực nội sọ|Đau đầu sáng, nôn, phù gai;Động kinh, dấu khu trú|;Thoát vị não|'),
[['Chẩn đoán',['MRI có tiêm thuốc','Tìm u nguyên phát (CT ngực – bụng)','Sinh thiết / phẫu thuật: mô bệnh học +','phân tử (IDH, MGMT)'],G],['Xử trí',['Phù quanh u: dexamethason','Động kinh: levetiracetam','Phẫu thuật cắt tối đa an toàn'],B],['Glioblastoma',['Phẫu thuật → xạ trị + temozolomid','(Stupp)','Di căn: phẫu thuật / xạ phẫu / xạ toàn não'],R]],
'U não gồm nguyên phát (u thần kinh đệm, màng não, tuyến yên) và di căn (hay gặp nhất). MRI chẩn đoán; dexamethason giảm phù, phẫu thuật cắt tối đa an toàn; glioblastoma theo phác đồ Stupp.');

M('phinhnao','Phình động mạch não vỡ',S('Phình hình túi|Đa giác Willis;Yếu tố nguy cơ|THA, hút thuốc, gia đình;Vỡ → xuất huyết dưới nhện|;Tái vỡ sớm|Tử vong cao;Co thắt mạch|Ngày 3–14'),
[['Can thiệp sớm (<24–72 giờ)',['Nút coil nội mạch (ưu tiên khi phù hợp)','Kẹp cổ túi phình','Giảm tái vỡ'],R],['Trước can thiệp',['HA tâm thu <160','Tranexamic acid ngắn hạn: chọn lọc','Nimodipin'],B],['Phình chưa vỡ',['Đánh giá nguy cơ: PHASES','Kích thước, vị trí, tuổi','Bỏ thuốc lá, kiểm soát HA'],G]],
'Phình động mạch não hình túi ở đa giác Willis khi vỡ gây xuất huyết dưới nhện, nguy cơ tái vỡ sớm và co thắt mạch. Can thiệp nút coil hoặc kẹp túi phình sớm trong 24–72 giờ.');

M('naoungthuy','Não úng thủy',S('Tắc nghẽn|U, hẹp cống Sylvius;Thông|Sau xuất huyết, viêm màng não;Áp lực bình thường|Người già;Giãn não thất|;Tăng ALNS / thoát vị|'),
[['Não úng thủy áp lực bình thường',['Tam chứng: rối loạn dáng đi, sa sút','trí tuệ, tiểu không tự chủ','Chọc tháo dịch thử (tap test)','Dẫn lưu não thất – ổ bụng'],G],['Cấp tính',['Dẫn lưu não thất ra ngoài (EVD)','Nội soi mở thông sàn não thất III','(tắc nghẽn)'],R],['Dẫn lưu VP',['Biến chứng: tắc, nhiễm trùng,','dẫn lưu quá mức','Trẻ em: kiểm tra vòng đầu, thóp'],B]],
'Não úng thủy do tắc nghẽn, thông hoặc áp lực bình thường (người già: rối loạn dáng đi, sa sút trí tuệ, tiểu không tự chủ). Cấp tính dẫn lưu não thất; dẫn lưu não thất – ổ bụng hoặc nội soi mở thông sàn não thất III.');

M('apxenao','Áp xe não',S('Lan kế cận|Viêm xoang, tai giữa, răng;Đường máu|Tim bẩm sinh tím, VNTM;Chấn thương, phẫu thuật|;Viêm não khu trú → vỏ áp xe|;Tam chứng|Sốt, đau đầu, dấu khu trú (<50%)'),
[['Chẩn đoán',['MRI: viền ngấm thuốc, DWI hạn chế','khuếch tán (phân biệt u)','KHÔNG chọc dịch não tủy (nguy cơ thoát vị)'],G],['Điều trị',['Chọc hút / dẫn lưu định vị (>2,5 cm)','Ceftriaxon + metronidazol (± vancomycin)','6–8 tuần','Điều trị ổ nguyên phát'],B],['Lưu ý',['Suy giảm miễn dịch: Toxoplasma, nấm,','Nocardia','Chống động kinh'],R]],
'Áp xe não do lan kế cận (xoang, tai, răng), đường máu (tim bẩm sinh tím, viêm nội tâm mạc) hoặc sau chấn thương. MRI chẩn đoán; không chọc dịch não tủy; chọc hút dẫn lưu kèm kháng sinh 6–8 tuần.');

M('avm','Dị dạng động – tĩnh mạch não',S('Bẩm sinh|;Thông nối ĐM – TM trực tiếp|Ổ dị dạng;Xuất huyết não|Người trẻ;Động kinh, đau đầu|;Hội chứng cướp máu|'),
[['Đánh giá',['MRI, chụp mạch số hóa xóa nền (DSA)','Spetzler–Martin (kích thước, vùng chức','năng, dẫn lưu TM sâu)'],G],['Điều trị',['Phẫu thuật vi phẫu (độ I–II)','Xạ phẫu (nhỏ, vùng sâu)','Nút mạch (hỗ trợ)','Chưa vỡ: cân nhắc theo dõi (ARUBA)'],B]],
'Dị dạng động – tĩnh mạch não là thông nối trực tiếp động – tĩnh mạch bẩm sinh, gây xuất huyết não ở người trẻ, động kinh. Phân độ Spetzler–Martin hướng dẫn phẫu thuật, xạ phẫu hoặc nút mạch.');

M('duoingua','Hội chứng chùm đuôi ngựa',S('Thoát vị đĩa đệm lớn trung tâm|U, áp xe, máu tụ;Chèn ép rễ thắt lưng – cùng|;Tê vùng yên ngựa|;Bí tiểu – rối loạn cơ vòng|;Yếu chân hai bên|'),
[['Báo động',['Bí tiểu / tiểu không tự chủ tràn đầy','Tê vùng yên ngựa','Giảm trương lực cơ thắt hậu môn','Đau rễ hai bên'],R],['Xử trí',['MRI CẤP CỨU','Phẫu thuật giải ép trong 24–48 giờ','Đo nước tiểu tồn lưu'],D],['Tiên lượng',['Mổ trước bí tiểu hoàn toàn: tốt hơn','Di chứng cơ vòng, sinh dục'],B]],
'Hội chứng chùm đuôi ngựa do chèn ép rễ thắt lưng – cùng (thường thoát vị đĩa đệm lớn trung tâm), gây tê vùng yên ngựa, bí tiểu, yếu chân hai bên. MRI cấp cứu và phẫu thuật giải ép sớm.');

M('moyamoya','Bệnh moyamoya',S('Hẹp tiến triển đoạn tận ĐM cảnh trong|;Mạng tuần hoàn bàng hệ|"Làn khói thuốc";Trẻ em: thiếu máu não|Khi khóc, thổi;Người lớn: xuất huyết|'),
[['Chẩn đoán',['DSA, MRA','Đánh giá tưới máu'],G],['Điều trị',['Phẫu thuật tái tạo mạch: bắc cầu trực','tiếp (STA–MCA) / gián tiếp (EDAS)','Aspirin (thể thiếu máu)','Tránh tăng thông khí, mất nước'],B]],
'Moyamoya là hẹp tiến triển đoạn tận động mạch cảnh trong với mạng bàng hệ dạng làn khói thuốc; trẻ em biểu hiện thiếu máu não, người lớn thường xuất huyết. Phẫu thuật tái tạo mạch.');

/* ---- Tiết niệu ---- */
M('xoantinhhoan','Xoắn tinh hoàn',S('Dị tật "quả lắc chuông"|Dậy thì, sơ sinh;Xoắn thừng tinh|;Thiếu máu tinh hoàn|;Đau đột ngột dữ dội|Tinh hoàn nằm cao, ngang;Mất tinh hoàn|Sau 6 giờ'),
[['Lâm sàng',['Mất phản xạ da bìu','Prehn (–): nâng không đỡ đau','TWIST score'],G],['Xử trí – THỜI GIAN LÀ TINH HOÀN',['Nghi ngờ cao → mổ thăm dò ngay, KHÔNG','chờ siêu âm','Tháo xoắn bằng tay (tạm thời)','Cố định CẢ HAI tinh hoàn'],R],['Phân biệt',['Viêm mào tinh hoàn: từ từ, sốt, Prehn (+)','Xoắn mấu phụ: "chấm xanh"'],B]],
'Xoắn tinh hoàn do dị tật quả lắc chuông, gây thiếu máu tinh hoàn, mất tinh hoàn sau khoảng 6 giờ. Nghi ngờ cao thì mổ thăm dò ngay, không chờ siêu âm; cố định cả hai tinh hoàn.');

M('kttl','Ung thư tuyến tiền liệt',S('Tuổi, gia đình, BRCA2|;Ung thư biểu mô tuyến|Vùng ngoại vi;Thường không triệu chứng|;Di căn xương|Đau xương, chèn ép tủy'),
[['Chẩn đoán',['PSA, thăm trực tràng','MRI đa thông số (PI-RADS)','Sinh thiết đích','Gleason / ISUP; PSMA-PET'],G],['Khu trú',['Nguy cơ thấp: theo dõi tích cực','Cắt tuyến tiền liệt toàn bộ / xạ trị','± ức chế androgen'],B],['Di căn',['Ức chế androgen + ARPI (enzalutamid,','abirateron, apalutamid)','Kháng cắt tinh hoàn: docetaxel, PARPi,','Lu-PSMA'],R]],
'Ung thư tuyến tiền liệt ở vùng ngoại vi, thường không triệu chứng; di căn xương. PSA, MRI đa thông số, sinh thiết đích; nguy cơ thấp theo dõi tích cực, di căn dùng ức chế androgen kèm ARPI.');

M('kbq','Ung thư bàng quang',S('Hút thuốc lá|Hóa chất (anilin);Ung thư biểu mô đường niệu|;Tiểu máu đại thể không đau|;Không xâm lấn cơ (75%)|;Xâm lấn cơ|'),
[['Chẩn đoán',['Soi bàng quang','Cắt u qua niệu đạo (TURBT) – chẩn đoán','và điều trị','CT niệu đồ'],G],['Không xâm lấn cơ',['TURBT + bơm hóa chất 1 liều sau mổ','Nguy cơ trung bình – cao: BCG bơm','bàng quang','Soi bàng quang theo dõi'],B],['Xâm lấn cơ',['Hóa trị tân bổ trợ (cisplatin) → cắt','bàng quang toàn bộ','Bảo tồn: TURBT + hóa xạ trị','Di căn: enfortumab + pembrolizumab'],R]],
'Ung thư bàng quang liên quan thuốc lá, biểu hiện tiểu máu đại thể không đau. TURBT chẩn đoán và điều trị; không xâm lấn cơ dùng BCG, xâm lấn cơ cần hóa trị tân bổ trợ rồi cắt bàng quang toàn bộ.');

M('hepnieudao','Hẹp niệu đạo',S('Chấn thương|Ngã ngồi, gãy khung chậu;Thủ thuật|Đặt sonde, nội soi;Viêm|Lậu, xơ hóa;Xơ hóa – hẹp|;Tiểu khó, tia yếu|Bí tiểu'),
[['Chẩn đoán',['Niệu dòng đồ','Chụp niệu đạo ngược dòng + xuôi dòng','Soi niệu đạo'],G],['Điều trị',['Ngắn (<2 cm): xẻ niệu đạo trong','Tái phát / dài: tạo hình niệu đạo','(nối tận – tận, niêm mạc miệng)','Bí tiểu: mở bàng quang ra da'],B]],
'Hẹp niệu đạo do chấn thương, thủ thuật hoặc viêm gây xơ hóa, tiểu khó, tia yếu, bí tiểu. Chụp niệu đạo xác định; đoạn ngắn xẻ niệu đạo trong, tái phát hoặc đoạn dài cần tạo hình.');

M('vtbttacnghen','Viêm thận bể thận tắc nghẽn',S('Sỏi, u, hẹp|Tắc niệu quản;Nhiễm khuẩn trên chỗ tắc|;Thận ứ mủ|;Nhiễm khuẩn huyết|;Sốc|'),
[['Chẩn đoán',['Sốt + đau hông lưng + ứ nước thận','CT / siêu âm'],G],['Xử trí CẤP CỨU',['Giải áp: JJ niệu quản / mở thận ra da','Kháng sinh TM: ceftriaxon / carbapenem','Hồi sức sốc','Tán sỏi SAU khi hết nhiễm trùng'],R]],
'Tắc niệu quản (sỏi, u, hẹp) kèm nhiễm khuẩn tạo thận ứ mủ, nhiễm khuẩn huyết. Cấp cứu giải áp bằng JJ hoặc mở thận ra da kèm kháng sinh; tán sỏi sau khi hết nhiễm trùng.');

M('priapism','Cương dương vật kéo dài',S('Thiếu máu (dòng chảy thấp)|Hồng cầu hình liềm, thuốc tiêm, an thần kinh;Ứ máu thể hang|;Cương cứng, đau >4 giờ|;Xơ hóa, rối loạn cương|Cấp cứu;Dòng chảy cao|Sau chấn thương, không đau'),
[['Phân biệt',['Khí máu thể hang: tối, pH thấp → thiếu máu','Đỏ tươi, PO₂ cao → dòng chảy cao','Siêu âm Doppler'],G],['Thể thiếu máu (cấp cứu)',['Chọc hút máu thể hang','Tiêm phenylephrin 100–500 µg mỗi','3–5 phút (theo dõi HA)','Thất bại: tạo shunt'],R],['Dòng chảy cao',['Không cấp cứu','Theo dõi / nút mạch chọn lọc'],B]],
'Cương dương vật kéo dài thể thiếu máu (dòng chảy thấp) gây ứ máu thể hang, đau, là cấp cứu: chọc hút và tiêm phenylephrin. Thể dòng chảy cao sau chấn thương không đau, không cấp cứu.');

M('vovathang','Vỡ vật hang',S('Gập dương vật khi cương|Quan hệ tình dục;Rách bao trắng|;Tiếng "rắc", xẹp nhanh|;Bầm tím "quả cà tím"|;Tổn thương niệu đạo|~10–20%'),
[['Chẩn đoán',['Lâm sàng','Siêu âm / MRI khi không rõ','Máu miệng sáo → soi niệu đạo'],G],['Điều trị',['Phẫu thuật khâu bao trắng sớm (<24 giờ)','Sửa niệu đạo nếu tổn thương','Giảm rối loạn cương, cong dương vật'],B]],
'Vỡ vật hang do gập dương vật khi cương làm rách bao trắng, tiếng rắc, xẹp nhanh, bầm tím. Phẫu thuật khâu bao trắng sớm; kiểm tra niệu đạo khi có máu miệng sáo.');

/* ---- Tim mạch – lồng ngực ---- */
M('phinhdmcb','Phình động mạch chủ bụng',S('Nam >65 tuổi, hút thuốc|THA, gia đình;Thoái hóa thành ĐMC|;Đường kính ≥3 cm|Dưới ĐM thận;Lớn dần|;Vỡ|Đau bụng – lưng, tụt HA, khối đập'),
[['Tầm soát – theo dõi',['Siêu âm nam 65–75 tuổi từng hút thuốc','3–3,9 cm: mỗi 3 năm; 4–4,9: mỗi năm','5–5,4: mỗi 3–6 tháng'],G],['Chỉ định can thiệp',['≥5,5 cm (nam), ≥5,0 cm (nữ)','Tăng >1 cm/năm','Có triệu chứng','EVAR hoặc mổ mở'],B],['Vỡ phình',['Hạ HA cho phép (tâm thu 70–90)','Chuyển thẳng phòng mổ / EVAR','Không trì hoãn chụp nếu huyết động','không ổn'],R]],
'Phình động mạch chủ bụng do thoái hóa thành mạch, hay gặp ở nam trên 65 tuổi hút thuốc; lớn dần và có thể vỡ. Tầm soát bằng siêu âm; can thiệp khi ≥5,5 cm ở nam, ≥5,0 cm ở nữ.');

M('boctachA','Bóc tách động mạch chủ type A – phẫu thuật',S('THA, Marfan, van hai mảnh|;Rách nội mạc ĐMC lên|;Lòng giả lan rộng|;Biến chứng|Chèn ép tim, hở chủ cấp, NMCT, đột quỵ;Tử vong 1–2%/giờ|'),
[['Chẩn đoán',['Đau xé ngực lan lưng','Chênh HA hai tay, mất mạch','CTA ngực – bụng; siêu âm tim tại giường','Stanford A: liên quan ĐMC lên'],G],['Trước mổ',['Tâm thu 100–120 mmHg, nhịp <60','Chẹn beta TM (esmolol, labetalol) TRƯỚC','rồi giãn mạch','Không chống đông, kháng tiểu cầu'],R],['Phẫu thuật cấp cứu',['Thay ĐMC lên ± quai','Bảo tồn / thay van chủ','Type B không biến chứng: nội khoa;','biến chứng: TEVAR'],B]],
'Bóc tách động mạch chủ type A (Stanford) liên quan ĐMC lên, tử vong 1–2% mỗi giờ do chèn ép tim, hở chủ cấp, nhồi máu cơ tim. Kiểm soát huyết áp, nhịp tim bằng chẹn beta và phẫu thuật cấp cứu.');

M('kphoimo','Ung thư phổi – phẫu thuật',S('NSCLC giai đoạn I–II, IIIA chọn lọc|;Đánh giá chức năng|FEV1, DLCO, gắng sức;Đánh giá hạch trung thất|PET-CT, EBUS;Cắt thùy phổi + nạo hạch|'),
[['Khả năng chịu đựng',['FEV1 và DLCO dự đoán sau mổ >60%: ổn','<30%: nguy cơ cao','VO₂ max <10 ml/kg/phút: chống chỉ định'],G],['Lựa chọn',['Cắt thùy (chuẩn) qua nội soi (VATS) / robot','U ≤2 cm ngoại vi: cắt phân thùy','Không mổ được: xạ trị định vị thân (SBRT)'],B],['Chu phẫu',['Tân bổ trợ: hóa – miễn dịch','(nivolumab + hóa trị)','Bổ trợ: osimertinib (EGFR), atezolizumab'],R]],
'Phẫu thuật ung thư phổi không tế bào nhỏ giai đoạn sớm cần đánh giá chức năng hô hấp và hạch trung thất. Cắt thùy qua nội soi kèm nạo hạch là chuẩn; SBRT cho người không mổ được; điều trị chu phẫu theo dấu ấn.');

M('tkmptaiphat','Tràn khí màng phổi tự phát tái phát',S('Bóng khí đỉnh phổi|Nam cao gầy, hút thuốc;Vỡ bóng khí|;Tràn khí|;Tái phát|~30% sau lần đầu'),
[['Chỉ định phẫu thuật',['Tái phát cùng bên / lần đầu bên đối diện','Hai bên đồng thời','Dò khí kéo dài >3–5 ngày','Nghề nghiệp: phi công, thợ lặn'],G],['Phẫu thuật VATS',['Cắt bóng khí','+ Làm dính màng phổi (cơ học / bóc','màng phổi thành)','Tái phát sau mổ <5%'],B],['Không mổ được',['Gây dính bằng hóa chất qua ống','dẫn lưu (bột talc)'],R]],
'Tràn khí màng phổi tự phát do vỡ bóng khí đỉnh phổi, tái phát khoảng 30%. Phẫu thuật nội soi cắt bóng khí kèm làm dính màng phổi khi tái phát, dò khí kéo dài hoặc yếu tố nghề nghiệp.');

M('tos','Hội chứng lối thoát ngực',S('Xương sườn cổ, cơ bậc thang|Tư thế, lặp lại;Chèn ép bó mạch thần kinh|;Thần kinh (95%)|Tê bì bờ trụ, yếu tay;TM|Huyết khối TM dưới đòn (Paget–Schroetter);ĐM|Thiếu máu tay, thuyên tắc'),
[['Chẩn đoán',['Test Adson, Roos (EAST)','X-quang cổ (xương sườn cổ)','Siêu âm Doppler động tác, điện cơ'],G],['Điều trị',['Thần kinh: vật lý trị liệu, tư thế','TM: chống đông ± tiêu sợi huyết, cắt','xương sườn 1','ĐM: phẫu thuật giải ép, sửa mạch'],B]],
'Hội chứng lối thoát ngực do chèn ép bó mạch thần kinh (xương sườn cổ, cơ bậc thang), phần lớn thể thần kinh; thể tĩnh mạch gây huyết khối tĩnh mạch dưới đòn, thể động mạch gây thiếu máu tay. Vật lý trị liệu hoặc phẫu thuật giải ép.');

M('utrungthat','U trung thất',S('Trước|4T: tuyến ức, quái, giáp, lymphoma;Giữa|Nang phế quản, hạch;Sau|U thần kinh;Chèn ép|TM chủ trên, khí quản, thần kinh'),
[['Đánh giá',['CT ngực có cản quang, MRI','AFP, βhCG, LDH (u tế bào mầm)','Kháng thể AChR (u tuyến ức)'],G],['Điều trị',['U tuyến ức: cắt tuyến ức toàn bộ','U tế bào mầm không seminoma: hóa trị','Lymphoma: sinh thiết → hóa trị','U thần kinh: phẫu thuật'],B],['Gây mê',['Khối trung thất trước lớn: nguy cơ tắc','đường thở, trụy mạch khi khởi mê','→ giữ tự thở, sẵn sàng ECMO'],R]],
'U trung thất định hướng theo vị trí: trước (4T), giữa (nang, hạch), sau (u thần kinh). Dấu ấn khối u, sinh thiết; khối trung thất trước lớn có nguy cơ tắc đường thở và trụy mạch khi khởi mê.');

M('leriche','Hội chứng Leriche',S('Xơ vữa chạc ba ĐMC – chậu|;Tắc ĐMC bụng đoạn cuối|;Bộ ba|Đau cách hồi mông – đùi, rối loạn cương, mất mạch bẹn;Teo cơ chi dưới|'),
[['Chẩn đoán',['ABI giảm hai bên','CTA ĐMC – chậu'],G],['Điều trị',['Bỏ thuốc lá, statin, kháng tiểu cầu','Can thiệp nội mạch (stent chạc ba)','Bắc cầu ĐMC – hai ĐM đùi'],B]],
'Hội chứng Leriche là tắc xơ vữa đoạn cuối động mạch chủ bụng – chạc ba chậu, gây đau cách hồi mông – đùi, rối loạn cương, mất mạch bẹn. Can thiệp nội mạch hoặc bắc cầu ĐMC – hai động mạch đùi.');

/* ---- Ngoại nhi ---- */
M('hirschsprung','Bệnh Hirschsprung',S('Không có tế bào hạch|Đám rối thần kinh ruột;Đoạn vô hạch co thắt|Trực tràng – sigma;Chậm phân su >48 giờ|;Táo bón, chướng bụng|;Viêm ruột – đại tràng|Nguy hiểm'),
[['Chẩn đoán',['X-quang cản quang: vùng chuyển tiếp','Đo áp lực hậu môn trực tràng: mất phản','xạ ức chế','Sinh thiết hút trực tràng (chuẩn)'],G],['Điều trị',['Thụt rửa đại tràng','Phẫu thuật hạ đại tràng (Soave,','Swenson, Duhamel), qua hậu môn'],B],['Viêm ruột – đại tràng',['Sốt, chướng, tiêu chảy hôi','Rửa đại tràng, kháng sinh','Có thể xảy ra cả sau mổ'],R]],
'Hirschsprung do không có tế bào hạch ở đám rối thần kinh ruột, đoạn vô hạch co thắt gây chậm ra phân su trên 48 giờ, táo bón, chướng bụng. Sinh thiết hút trực tràng chẩn đoán; phẫu thuật hạ đại tràng.');

M('dthamtt','Dị tật hậu môn trực tràng',S('Bất thường phát triển phôi|;Thể thấp / cao|Dựa vào vị trí túi cùng;Rò|Tầng sinh môn, niệu đạo, tiền đình;Dị tật kèm|VACTERL'),
[['Đánh giá',['Khám tầng sinh môn sau sinh (chờ 24 giờ','để thấy rò)','X-quang nằm sấp (cross-table)','Tầm soát VACTERL: tim, thận, cột sống'],G],['Điều trị',['Thể thấp / rò tầng sinh môn: tạo hình','hậu môn sớm','Thể cao: hậu môn nhân tạo → PSARP','→ đóng hậu môn nhân tạo'],B]],
'Dị tật hậu môn trực tràng do bất thường phát triển phôi, phân thể thấp/cao, có thể có rò; hay kèm dị tật VACTERL. Thể thấp tạo hình sớm; thể cao làm hậu môn nhân tạo trước rồi PSARP.');

M('vrttre','Viêm ruột thừa trẻ em',S('Tắc lòng ruột thừa|Sỏi phân, tăng sản lympho;Viêm|;Đau quanh rốn → hố chậu phải|Trẻ nhỏ không điển hình;Vỡ sớm|Trẻ <5 tuổi: mạc nối ngắn'),
[['Đánh giá',['Pediatric Appendicitis Score / Alvarado','Siêu âm đầu tay (đường kính >6 mm)','MRI khi siêu âm không kết luận'],G],['Điều trị',['Cắt ruột thừa nội soi','Kháng sinh trước mổ','Vỡ có đám quánh: kháng sinh ± dẫn lưu,','cắt sau'],B],['Lưu ý',['Trẻ nhỏ: dễ chẩn đoán muộn, tỷ lệ vỡ cao','Phân biệt: viêm hạch mạc treo, lồng ruột'],R]],
'Viêm ruột thừa ở trẻ em do tắc lòng ruột thừa; trẻ nhỏ biểu hiện không điển hình và vỡ sớm do mạc nối ngắn. Thang điểm kèm siêu âm đầu tay; cắt ruột thừa nội soi.');

M('teothucquan','Teo thực quản',S('Bất thường tách khí – thực quản|;Thể C (~85%)|Túi cùng trên + rò khí quản đoạn dưới;Trước sinh|Đa ối;Sau sinh|Sùi bọt, sặc khi bú;Dị tật kèm|VACTERL'),
[['Chẩn đoán',['Không đặt được sonde dạ dày (cuộn','trong túi cùng)','X-quang: sonde cuộn; hơi dạ dày → có rò dưới'],G],['Trước mổ',['Hút túi cùng liên tục (Replogle)','Nằm đầu cao, nhịn bú','Siêu âm tim (quai ĐMC)'],B],['Phẫu thuật',['Thắt rò + nối thực quản tận – tận','Khoảng cách dài: trì hoãn','Biến chứng: hẹp, trào ngược, rò'],R]],
'Teo thực quản do bất thường tách khí – thực quản, thể C (túi cùng trên kèm rò khí – thực quản đoạn dưới) chiếm 85%; trẻ sùi bọt, sặc khi bú, không đặt được sonde dạ dày. Hút túi cùng liên tục và phẫu thuật nối thực quản.');

M('kasai','Teo đường mật – phẫu thuật Kasai',S('Viêm xơ hóa đường mật ngoài gan|;Vàng da kéo dài >2 tuần|;Phân bạc màu, nước tiểu sẫm|;Xơ gan mật|Nhanh'),
[['Chẩn đoán sớm',['Bilirubin trực tiếp tăng ở trẻ vàng da','>2 tuần','Thẻ màu phân','Siêu âm: dấu thừng tam giác, túi mật teo','Chụp đường mật trong mổ'],G],['Phẫu thuật Kasai',['Nối rốn gan – hỗng tràng','Trước 60 ngày tuổi: kết quả tốt nhất','Viêm đường mật sau mổ: kháng sinh'],R],['Ghép gan',['Kasai thất bại','Nguyên nhân hàng đầu ghép gan trẻ em'],B]],
'Teo đường mật là viêm xơ hóa đường mật ngoài gan, vàng da kéo dài trên 2 tuần kèm phân bạc màu, tiến triển nhanh đến xơ gan. Phẫu thuật Kasai trước 60 ngày tuổi; thất bại thì ghép gan.');

M('tvchbs','Thoát vị cơ hoành bẩm sinh',S('Khuyết cơ hoành|Bochdalek – sau bên trái;Tạng bụng lên ngực|;Thiểu sản phổi|;Tăng áp phổi|;Suy hô hấp ngay sau sinh|Bụng lõm hình thuyền'),
[['Hồi sức sau sinh',['Đặt NKQ ngay – KHÔNG bóp bóng mask','Sonde dạ dày giải áp','Thông khí nhẹ nhàng, chấp nhận tăng CO₂','Mục tiêu SpO₂ trước ống >85%'],R],['Tăng áp phổi',['NO hít','ECMO khi thất bại'],D],['Phẫu thuật',['Khi ổn định (trì hoãn)','Khâu / vá cơ hoành','Trước sinh: FETO (nặng)'],B]],
'Thoát vị cơ hoành bẩm sinh (thường Bochdalek sau bên trái) cho tạng bụng lên ngực gây thiểu sản phổi và tăng áp phổi, suy hô hấp ngay sau sinh. Đặt nội khí quản ngay, không bóp bóng mask; phẫu thuật khi ổn định.');
})();
