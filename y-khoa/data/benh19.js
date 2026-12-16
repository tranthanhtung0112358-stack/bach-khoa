/* Đợt 19 – Nội cơ sở: dấu hiệu tiêu hóa, tim mạch, hô hấp, thận – tiết niệu */
(function(){
const S=(id,k,f,t,e,dn,kham,yn,q,r)=>({id,c:'ncs',k,f,t,e,pt:[t],r:r||[],s:[['Định nghĩa – cơ chế',dn],['Cách khám',kham],['Ý nghĩa lâm sàng',yn]],q});
window.YK_D.push(
/* ===== TIÊU HÓA ===== */
S('phanungpm','dth',1,'Phản ứng – cảm ứng phúc mạc','Peritoneal signs: guarding, rigidity, rebound',
['Phúc mạc thành bị kích thích (máu, mủ, dịch tiêu hóa, nước tiểu) → phản xạ co cơ thành bụng qua thần kinh thân thể (T7–L1).',B('Phản ứng thành bụng')+' (guarding): co cơ khi ấn – có thể tự chủ (lo lắng) hoặc không tự chủ. '+B('Co cứng thành bụng')+' (rigidity): cứng liên tục "như gỗ", kể cả khi không ấn – viêm phúc mạc toàn thể. '+B('Cảm ứng phúc mạc')+': đau khi rung/đè ép thả đột ngột (Blumberg), đau khi ho, khi gõ, khi lắc giường.'],
['Bệnh nhân nằm ngửa, gối hơi co, tay ấm, khám '+B('từ vùng không đau đến vùng đau')+', quan sát nét mặt.','Gõ nhẹ để đánh giá cảm ứng (ít gây đau hơn Blumberg), yêu cầu ho, đi lại/nhảy nhẹ (trẻ em – "dấu hiệu gót chân").','Phân biệt phản ứng tự chủ: đánh lạc hướng (vừa hỏi chuyện vừa ấn, ấn bằng ống nghe), thở ra.'],
[B('Co cứng toàn bụng')+' kèm nằm im không dám thở mạnh: '+B('thủng tạng rỗng')+' (ổ loét – "bụng cứng như gỗ"), viêm phúc mạc toàn thể → X quang/CT tìm hơi tự do, hội chẩn ngoại khoa cấp.','Dấu hiệu phúc mạc có thể '+B('mờ nhạt')+' ở: người cao tuổi, dùng corticoid/ức chế miễn dịch, thành bụng nhão, béo phì, hôn mê, tổn thương tủy, trẻ nhỏ, sau dùng giảm đau mạnh (không nên trì hoãn giảm đau vì sợ che lấp – bằng chứng cho thấy giảm đau không làm sai chẩn đoán).','Ngược lại: viêm tụy, viêm ruột thừa sau manh tràng, thiếu máu mạc treo giai đoạn sớm có thể khám bụng mềm dù bệnh nặng.'],
['Bối cảnh nào làm dấu hiệu phúc mạc mờ nhạt?','Người cao tuổi, dùng corticoid/ức chế miễn dịch, béo phì, hôn mê, tổn thương tủy.'],['vptm','daubung','vrt']),

S('mcburney','dth',1,'Điểm McBurney','McBurney point tenderness',
['Điểm nối '+B('1/3 ngoài và 2/3 trong')+' của đường nối gai chậu trước trên phải với rốn – tương ứng vị trí gốc ruột thừa thường gặp; đau khu trú do viêm lan tới phúc mạc thành.'],
['Ấn sâu từ từ bằng 2–3 ngón tay tại điểm McBurney, so sánh với bên trái; kết hợp các điểm/dấu khác: Rovsing, cơ thắt lưng chậu, cơ bịt, cảm ứng phúc mạc hố chậu phải; thăm trực tràng (ruột thừa thể tiểu khung).','Diễn tiến điển hình: đau quanh rốn/thượng vị (phúc mạc tạng – T10) '+B('chuyển xuống hố chậu phải')+' sau 6–24 giờ (phúc mạc thành), chán ăn, buồn nôn sau đau, sốt nhẹ.'],
['Ấn đau điểm McBurney là dấu hiệu quan trọng của '+B('viêm ruột thừa')+' nhưng vị trí thay đổi: ruột thừa sau manh tràng (đau hông lưng, dấu cơ thắt lưng chậu), tiểu khung (đau trên mu, tiểu buốt, thăm trực tràng đau), '+B('phụ nữ có thai')+' (bị đẩy lên cao), dưới gan.','Kết hợp thang điểm Alvarado/AIR và hình ảnh (siêu âm, CT) để quyết định.','Chẩn đoán phân biệt đau hố chậu phải: viêm hạch mạc treo, viêm túi thừa manh tràng, Crohn hồi tràng, sỏi niệu quản phải, chửa ngoài tử cung, xoắn/vỡ nang buồng trứng, viêm phần phụ.'],
['Vị trí điểm McBurney?','Điểm nối 1/3 ngoài và 2/3 trong đường nối gai chậu trước trên phải với rốn.'],['vrt','alvarado','rovsing']),

S('ganto','dth',1,'Gan to','Hepatomegaly',
['Bờ dưới gan sờ thấy &gt;1–2 cm dưới bờ sườn phải đường giữa đòn kèm '+B('chiều cao gan (gõ) &gt;12–15 cm')+' ở đường giữa đòn. Gan sa (khí phế thũng, tràn dịch màng phổi phải) sờ thấy nhưng chiều cao bình thường.'],
['Gõ xác định bờ trên (thường khoang liên sườn 5 đường giữa đòn) và bờ dưới; '+B('sờ từ hố chậu phải lên')+' (tránh bỏ sót gan rất to) theo nhịp thở – bệnh nhân hít sâu, gan chạm vào đầu ngón tay; "nghiệm pháp cào" bằng ống nghe nếu thành bụng dày.','Mô tả: kích thước, '+B('bờ')+' (sắc – xơ gan, tù – ứ huyết), '+B('mặt')+' (nhẵn hay lổn nhổn – xơ gan nốt lớn, u, di căn), '+B('mật độ')+' (mềm, chắc, cứng như đá – ung thư), đau (viêm gan cấp, ứ huyết, áp xe), '+B('đập theo nhịp tim')+' (hở ba lá nặng), tiếng thổi (ung thư gan, viêm gan rượu cấp), dấu phản hồi gan – tĩnh mạch cổ.'],
['Nguyên nhân: '+B('ứ huyết')+' (suy tim phải, viêm màng ngoài tim co thắt, Budd–Chiari), '+B('viêm')+' (viêm gan virus, rượu, gan nhiễm mỡ), '+B('thâm nhiễm')+' (u – di căn, lymphoma, lơ xê mi, amyloid, nhiễm sắc tố sắt, bệnh tích lũy), '+B('nhiễm trùng – ký sinh trùng')+' (áp xe, sán lá gan, nang sán chó, sốt rét, thương hàn, Whitmore, lao), tăng sinh tủy.','Gan to rất lớn (&gt;20 cm/xuống hố chậu): di căn gan, u lympho, gan nhiễm mỡ nặng, suy tim phải lâu năm, amyloid, bệnh tăng sinh tủy.','Gan to kèm lách to → tăng áp cửa, bệnh máu, nhiễm trùng (sốt rét, thương hàn, leishmania), bệnh tích lũy. Siêu âm là bước đầu.'],
['Vì sao nên bắt đầu sờ gan từ hố chậu phải?','Để không bỏ sót bờ dưới của gan rất to.'],['tmco','tangapcua','hcc']),

S('lachto','dth',1,'Lách to','Splenomegaly',
['Lách bình thường không sờ thấy; sờ thấy lách thường nghĩa là to gấp 2–3 lần. Gõ vùng đục lách (khoang Traube) thay đổi.'],
['Bệnh nhân nằm ngửa rồi nghiêng phải 45° (tư thế Schuster); sờ '+B('từ hố chậu phải hướng chéo lên hạ sườn trái')+' theo nhịp thở; phân biệt với thận trái to: lách '+B('có bờ răng cưa (khía lách)')+', di động theo nhịp thở, '+B('không đưa được tay vào giữa lách và bờ sườn')+', gõ đục, không chạm thắt lưng (thận chạm thắt lưng, gõ trong do đại tràng phía trước).','Phân độ Hackett (sốt rét): 0 – không sờ thấy; I – sờ thấy khi hít sâu; II – đến đường giữa rốn – bờ sườn; III – đến rốn; IV – dưới rốn; V – đến hố chậu.'],
['Nguyên nhân: '+B('tăng áp cửa')+' (xơ gan, huyết khối TM cửa – TM lách), '+B('nhiễm trùng')+' (sốt rét, thương hàn, tăng bạch cầu đơn nhân, viêm nội tâm mạc, lao, leishmania, HIV), '+B('bệnh máu')+' (thalassemia, tan máu, u lympho, lơ xê mi, bệnh tăng sinh tủy), '+B('viêm – tự miễn')+' (lupus, viêm khớp dạng thấp – Felty, sarcoidosis, Still), thâm nhiễm (amyloid, Gaucher).',B('Lách rất to')+' (qua đường giữa/hố chậu): '+B('lơ xê mi kinh dòng tủy, xơ tủy, sốt rét mạn, thalassemia, leishmania nội tạng')+', u lympho.','Lách to → nguy cơ '+B('vỡ lách')+' (tránh thể thao va chạm – tăng bạch cầu đơn nhân), cường lách (giảm ba dòng). Siêu âm xác định kích thước (&gt;13 cm là to).'],
['Đặc điểm khám giúp phân biệt lách to với thận trái to?','Lách có khía, di động theo thở, không đưa được tay giữa lách và bờ sườn, gõ đục, không chạm thắt lưng.'],['tangapcua','cml','thalnhi','smaria']),

S('khamco','dth',1,'Khám cổ trướng','Examination for ascites',
['Dịch tự do trong khoang phúc mạc; phát hiện lâm sàng khi &gt;500–1.500 mL (siêu âm phát hiện từ ~100 mL).'],
['Nhìn: bụng to bè hai bên ("bụng ếch") khi nằm, rốn lồi, tuần hoàn bàng hệ, thoát vị rốn.',B('Gõ đục vùng thấp')+' (hai bên mạn sườn), trong vùng quanh rốn (ruột nổi lên); '+B('đục thay đổi theo tư thế')+' (shifting dullness – nghiêng sang một bên, vùng đục di chuyển; nhạy nhất ~83%).',B('Dấu sóng vỗ')+' (fluid wave – cần trợ thủ đặt cạnh bàn tay giữa bụng chặn rung thành bụng; đặc hiệu, gặp khi cổ trướng lượng nhiều).','Dấu "vũng nước" (puddle sign – cổ trướng ít, tư thế bò) ít dùng. Siêu âm xác nhận và hướng dẫn chọc dò.'],
[B('Chọc dò dịch cổ trướng chẩn đoán')+' cho mọi cổ trướng mới, nhập viện, xấu đi: '+B('chênh albumin huyết thanh – dịch (SAAG)')+' ≥11 g/L → tăng áp cửa (xơ gan, suy tim, Budd–Chiari); &lt;11 g/L → ung thư phúc mạc, lao, viêm tụy, hội chứng thận hư; '+B('protein dịch')+' (&gt;25 g/L với SAAG cao → nguồn gốc tim/sau xoang); '+B('bạch cầu đa nhân ≥250/mm³ → viêm phúc mạc nhiễm khuẩn tiên phát')+' (kháng sinh ngay); cấy (bơm vào chai cấy máu tại giường), tế bào học, ADA.','Vị trí chọc: hố chậu trái (1/3 ngoài đường nối rốn – gai chậu trước trên), tránh vết mổ – mạch thượng vị; rối loạn đông máu ở xơ gan không chống chỉ định thường quy.'],
['Ngưỡng SAAG gợi ý cổ trướng do tăng áp cửa?','SAAG ≥11 g/L (1,1 g/dL).'],['tangapcua','xogan','vptm']),

S('rovsing','dth',2,'Dấu Rovsing','Rovsing sign',
['Ấn sâu hố chậu '+B('trái')+' gây đau ở hố chậu '+B('phải')+' – do đẩy hơi/dịch ngược dòng trong đại tràng về manh tràng, hoặc kéo căng phúc mạc thành bị viêm.'],
['Bệnh nhân nằm ngửa; ấn sâu từ từ và giữ ở hố chậu trái (hoặc ấn dồn ngược dọc đại tràng xuống); hỏi đau ở đâu – dương tính khi đau hố chậu phải.'],
['Gợi ý '+B('viêm ruột thừa')+' (độ nhạy thấp ~30–40%, độ đặc hiệu khá ~85%); dùng kết hợp các dấu hiệu khác và hình ảnh.','Âm tính không loại trừ viêm ruột thừa.'],
['Cách làm dấu Rovsing?','Ấn sâu hố chậu trái gây đau hố chậu phải.'],['mcburney','vrt','cothatlung']),

S('cothatlung','dth',2,'Dấu cơ thắt lưng chậu – cơ bịt','Psoas and obturator signs',
['Ruột thừa viêm (hoặc ổ áp xe, máu tụ) nằm sát cơ thắt lưng chậu (sau manh tràng) hoặc cơ bịt trong (trong tiểu khung) – kéo căng cơ gây đau.'],
[B('Dấu cơ thắt lưng chậu')+': bệnh nhân nằm nghiêng trái, người khám '+B('duỗi thụ động háng phải')+' (hoặc nằm ngửa, gấp háng phải chống lại sức cản) → đau hố chậu phải/hông lưng.',B('Dấu cơ bịt')+': nằm ngửa, gấp háng và gối phải 90°, '+B('xoay trong háng')+' → đau hạ vị phải.','Bệnh nhân viêm ruột thừa sau manh tràng thường nằm co chân phải để giảm đau.'],
['Dấu cơ thắt lưng dương tính: '+B('viêm ruột thừa sau manh tràng')+', áp xe cơ thắt lưng chậu (lao cột sống, tụ cầu, Whitmore – sốt, đau háng, gấp háng cố định), máu tụ sau phúc mạc (chống đông, vỡ phình ĐM chủ bụng), viêm thận bể thận.','Dấu cơ bịt: viêm ruột thừa tiểu khung, áp xe vùng chậu, thoát vị bịt.'],
['Dấu cơ thắt lưng dương tính gợi ý ruột thừa ở vị trí nào?','Sau manh tràng.'],['mcburney','vrt','tvbit']),

S('blumberg','dth',2,'Dấu Blumberg','Blumberg sign (rebound tenderness)',
['Đau tăng đột ngột khi '+B('thả tay nhanh')+' sau khi ấn sâu từ từ – do phúc mạc thành bị viêm bật trở lại; biểu hiện của '+B('cảm ứng phúc mạc')+'.'],
['Ấn sâu, chậm vào vùng nghi ngờ (thường hố chậu phải), giữ vài giây rồi '+B('thả tay đột ngột')+'; quan sát nét mặt – dương tính khi đau tăng lúc thả.','Gây đau đáng kể – nhiều tác giả ưu tiên '+B('gõ nhẹ')+' hoặc yêu cầu ho (dấu ho) để đánh giá cảm ứng phúc mạc nhẹ nhàng hơn và chính xác tương đương.'],
['Gợi ý viêm phúc mạc khu trú (viêm ruột thừa – hố chậu phải) hoặc toàn thể; kết hợp co cứng thành bụng.','Độ đặc hiệu không cao khi đơn độc – có thể dương tính trong viêm dạ dày ruột, viêm hạch mạc treo; cần đặt trong bối cảnh lâm sàng.'],
['Dấu Blumberg phản ánh điều gì?','Cảm ứng phúc mạc – phúc mạc thành bị viêm.'],['phanungpm','mcburney','vrt']),

S('runvocanh','dth',2,'Run vỗ cánh','Asterixis (flapping tremor)',
['Không phải run thật mà là '+B('giật cơ âm tính')+': mất trương lực cơ duỗi cổ tay thoáng qua, không đều, do rối loạn chức năng não chuyển hóa (amoniac, ure, CO₂).'],
['Bệnh nhân '+B('duỗi thẳng hai tay ra trước, ngửa cổ tay tối đa (bàn tay hướng lên), xòe các ngón')+' và giữ ít nhất 30 giây → bàn tay '+B('gập xuống đột ngột rồi duỗi lên lại')+' như vỗ cánh, không đều, thường hai bên.','Cách khác: yêu cầu nắm chặt ngón tay người khám (thấy nắm – buông nhịp nhàng), thè lưỡi, nhắm mắt chặt; bệnh nhân hôn mê không làm được.'],
['Gợi ý '+B('bệnh não gan')+' (độ II theo West Haven – kèm lú lẫn, ngủ gà, rối loạn định hướng), nhưng không đặc hiệu: '+B('ure máu cao, tăng CO₂ máu (suy hô hấp mạn)')+', hạ Mg/Na/K, thuốc (phenytoin, valproat, gabapentin, an thần), suy tim nặng.','Khi bệnh não gan: tìm yếu tố khởi phát (xuất huyết tiêu hóa, nhiễm khuẩn – viêm phúc mạc, táo bón, rối loạn điện giải, thuốc an thần, lợi tiểu quá mức); điều trị lactulose, rifaximin.','Run vỗ cánh một bên: tổn thương cấu trúc não (đồi thị, đột quỵ).'],
['Ngoài bệnh não gan, kể hai nguyên nhân gây run vỗ cánh.','Ure máu cao và tăng CO₂ máu (cùng rối loạn điện giải, thuốc).'],['xogan','suytbgan','hcure']),

S('hoithoganc','dth',2,'Hơi thở mùi gan','Fetor hepaticus',
['Mùi hơi thở '+B('ngòn ngọt – mốc, như táo thối/lưu huỳnh')+' do '+B('dimethyl sulfide')+' (và mercaptan) từ ruột không được gan chuyển hóa, đi tắt qua shunt cửa – chủ, thải qua phổi.'],
['Ngửi hơi thở bệnh nhân khi thở ra; thường đi kèm vàng da, run vỗ cánh, rối loạn ý thức, các dấu hiệu suy tế bào gan và tăng áp cửa.'],
['Gợi ý '+B('suy gan nặng/xơ gan có shunt cửa – chủ')+', thường kèm '+B('bệnh não gan')+' (nhưng không tương quan chặt với mức độ).','Phân biệt mùi hơi thở khác: '+B('ceton (mùi trái cây – táo chín)')+' trong nhiễm toan ceton/nhịn đói; '+B('mùi ure – khai (amoniac)')+' trong ure máu cao; mùi rượu; mùi tỏi (ngộ độc phospho hữu cơ, arsen); hạnh nhân đắng (cyanid); hôi thối (áp xe phổi, giãn phế quản – kỵ khí); mùi phân (tắc ruột, rò dạ dày – đại tràng).'],
['Chất chính gây hơi thở mùi gan?','Dimethyl sulfide (đi tắt qua shunt cửa – chủ).'],['suytbgan','alf','hoithoure']),

S('cullen','dth',3,'Dấu Cullen – Grey Turner','Cullen and Grey Turner signs',
['Bầm tím da do máu/dịch viêm xuất huyết từ khoang sau phúc mạc lan theo các lớp mô: '+B('quanh rốn')+' (Cullen – qua dây chằng liềm/tròn) và '+B('hai bên hông – mạn sườn')+' (Grey Turner – qua mạc ngang).'],
['Quan sát vùng quanh rốn và hai mạn sườn – thắt lưng; thường xuất hiện '+B('muộn 24–72 giờ')+' sau khởi phát.'],
['Kinh điển trong '+B('viêm tụy cấp hoại tử – xuất huyết')+' (~1–3%) – dấu hiệu nặng, tử vong cao.','Nguyên nhân khác: '+B('vỡ chửa ngoài tử cung')+' (Cullen), vỡ phình ĐM chủ bụng, chảy máu sau phúc mạc do chống đông, chấn thương (gãy khung chậu, vỡ thận), xuất huyết bao cơ thẳng bụng, thủng tá tràng.','Không đặc hiệu, độ nhạy thấp – không dùng để loại trừ; CT bụng xác định nguyên nhân.'],
['Dấu Grey Turner nằm ở vị trí nào và kinh điển trong bệnh gì?','Bầm tím hai bên mạn sườn – kinh điển trong viêm tụy cấp hoại tử xuất huyết.'],['vtc','tngtc','phinhdmcb']),

S('marymj','dth',3,'Nốt Sister Mary Joseph','Sister Mary Joseph nodule',
['Nốt di căn ung thư tại '+B('rốn')+' – lan qua bạch huyết, tĩnh mạch quanh rốn, dây chằng tròn, hoặc trực tiếp từ phúc mạc.'],
['Nốt cứng ở rốn, có thể loét, rỉ dịch/máu, đôi khi đau; kích thước vài mm – vài cm. Phân biệt thoát vị rốn, u hạt rốn, lạc nội mạc tử cung ở rốn (đau theo chu kỳ kinh), nhiễm trùng.'],
['Gợi ý '+B('ung thư tiến triển trong ổ bụng – chậu')+': '+B('dạ dày')+', buồng trứng, đại tràng, tụy (thường gặp nhất); thường kèm di căn phúc mạc – tiên lượng xấu.','Có thể là biểu hiện đầu tiên của ung thư – sinh thiết nốt, CT bụng – chậu, nội soi, CA 125/CEA/CA 19-9.'],
['Nốt Sister Mary Joseph là di căn tại đâu và từ ung thư nào thường gặp?','Di căn tại rốn – thường từ ung thư dạ dày, buồng trứng, đại tràng, tụy.'],['ktdd','nangbt','virchow']),

S('virchow','dth',3,'Hạch Virchow (dấu Troisier)','Virchow node (Troisier sign)',
['Hạch thượng đòn '+B('trái')+' to (hạch Virchow) – nơi '+B('ống ngực')+' đổ vào hợp lưu TM cảnh trong – dưới đòn trái, nhận bạch huyết từ ổ bụng; dấu Troisier = phát hiện hạch này.'],
['Khám hố thượng đòn hai bên từ phía sau, bệnh nhân hơi cúi đầu, làm nghiệm pháp Valsalva/ho đẩy hạch lên; mô tả kích thước, mật độ (cứng – di căn), di động, đau.'],
['Hạch thượng đòn trái: '+B('ung thư ổ bụng')+' – '+B('dạ dày')+' (kinh điển), tụy, đại tràng, gan – đường mật, buồng trứng, tinh hoàn, thận; u lympho; lao.','Hạch thượng đòn phải: ung thư phổi, thực quản, trung thất.',B('Hạch thượng đòn to ở người lớn luôn là bất thường')+' (nguy cơ ác tính ~50–90% ở người &gt;40 tuổi) – sinh thiết (chọc hút tế bào/sinh thiết lõi) và tìm u nguyên phát.'],
['Hạch Virchow ở vị trí nào và gợi ý điều gì?','Hố thượng đòn trái – gợi ý ung thư ổ bụng (kinh điển: dạ dày).'],['hachto','ktdd','marymj']),

S('cruveilhier','dth',3,'Tiếng thổi Cruveilhier–Baumgarten','Cruveilhier–Baumgarten murmur',
['Tiếng thổi tĩnh mạch '+B('liên tục, êm, như tiếng vo ve')+' nghe ở vùng thượng vị – quanh rốn, do dòng máu chảy qua '+B('tĩnh mạch rốn tái thông')+' (dây chằng tròn) giãn lớn trong '+B('tăng áp tĩnh mạch cửa')+'.'],
['Nghe bằng phần chuông ống nghe vùng mũi ức – thượng vị – rốn; tăng khi hít vào, Valsalva, đứng; giảm khi ấn mạnh vùng giữa rốn và mũi ức; có thể sờ thấy rung miu; đi kèm '+B('"đầu sứa" (caput medusae)')+' – tĩnh mạch quanh rốn giãn tỏa ra.','Phân biệt dòng chảy tĩnh mạch thành bụng: tăng áp cửa – dòng chảy '+B('từ rốn tỏa ra')+' (trên rốn hướng lên, dưới rốn hướng xuống); tắc TM chủ dưới – dòng ở dưới rốn chảy '+B('hướng lên')+'.'],
['Gợi ý '+B('tăng áp cửa (thường do xơ gan)')+' với tuần hoàn bàng hệ qua TM rốn – có thể kèm hội chứng Cruveilhier–Baumgarten.','Phân biệt tiếng thổi ĐM vùng bụng: hẹp ĐM thận (THA ở người trẻ/xơ vữa – thổi tâm thu – tâm trương cạnh rốn), hẹp ĐM tạng, phình ĐM chủ bụng, ung thư gan – viêm gan rượu (thổi ĐM trên gan).'],
['Tiếng thổi Cruveilhier–Baumgarten do dòng máu qua cấu trúc nào?','Tĩnh mạch rốn tái thông (trong tăng áp tĩnh mạch cửa).'],['tangapcua','xogan']),

/* ===== TIM MẠCH ===== */
S('t3t4','dtm',1,'Tiếng T3 – T4','Third and fourth heart sounds (gallops)',
['Tiếng tim '+B('tần số thấp')+' kỳ tâm trương. '+B('T3')+': đầu tâm trương, ngay sau T2 – máu đổ nhanh vào thất trong pha đầy thất nhanh, thất giãn/quá tải thể tích. '+B('T4')+': cuối tâm trương, ngay trước T1 – nhĩ co đẩy máu vào thất '+B('cứng, kém giãn')+' (cần có nhĩ co → '+B('không có T4 khi rung nhĩ')+').','Nhịp ba nghe như "Ken-tuc-ky" (T3) hoặc "Ten-nes-see" (T4); có cả hai và nhịp nhanh – ngựa phi tổng hợp.'],
['Nghe bằng '+B('phần chuông')+', đặt nhẹ tại mỏm tim, bệnh nhân '+B('nằm nghiêng trái')+', thở ra (T3, T4 thất trái); T3/T4 thất phải nghe ở bờ trái xương ức dưới, tăng khi hít vào.'],
[B('T3')+': bình thường ở trẻ em, người trẻ &lt;40 tuổi, vận động viên, có thai; '+B('bệnh lý ở người &gt;40 tuổi')+' – '+B('suy tim tâm thu (EF giảm)')+' (giá trị chẩn đoán và tiên lượng – đặc hiệu cao), hở hai lá/hở chủ nặng, shunt trái – phải lớn, tăng cung lượng (cường giáp, thiếu máu).',B('T4')+': luôn bệnh lý (trừ người cao tuổi có thể gặp) – thất trái dày cứng: '+B('THA, hẹp van ĐM chủ, bệnh cơ tim phì đại')+', thiếu máu cục bộ cơ tim cấp (nhồi máu), suy tim EF bảo tồn.'],
['Vì sao không nghe được T4 ở bệnh nhân rung nhĩ?','T4 do nhĩ co bóp – rung nhĩ mất co bóp nhĩ hiệu quả.'],['tiengtim','suytim','hcm']),

S('machhut','dtm',1,'Mạch hụt','Pulse deficit',
['Tần số tim nghe ở mỏm '+B('lớn hơn')+' tần số mạch quay đếm cùng lúc – một số nhát bóp có thể tích tống máu quá nhỏ (thời gian đổ đầy ngắn) không tạo được sóng mạch ngoại vi.'],
['Hai người: một người nghe tim ở mỏm, người kia đếm mạch quay '+B('cùng lúc trong trọn 1 phút')+'; mạch hụt = tần số tim − tần số mạch.'],
['Gặp điển hình trong '+B('rung nhĩ đáp ứng thất nhanh')+' (nhịp không đều hoàn toàn), ngoại tâm thu dày (nhất là ngoại tâm thu sớm), nhịp nhanh.','Ý nghĩa: '+B('đếm mạch quay đơn thuần đánh giá thấp tần số tim')+' – dùng tần số nghe tim hoặc ECG để đánh giá kiểm soát tần số; mạch hụt lớn gợi ý kiểm soát tần số chưa tốt.'],
['Cách đo mạch hụt?','Hai người đếm cùng lúc trong 1 phút: tần số nghe tim tại mỏm trừ tần số mạch quay.'],['rungnhi','hoihop']),

S('machnghich','dtm',2,'Mạch nghịch thường','Pulsus paradoxus',
['HA tâm thu '+B('giảm &gt;10 mmHg khi hít vào')+' (bình thường giảm &lt;10). Cơ chế (chèn ép tim): khi hít vào, máu về thất phải tăng nhưng màng ngoài tim căng hạn chế → vách liên thất bị đẩy sang trái ("phụ thuộc lẫn nhau giữa hai thất"), giảm đổ đầy thất trái và thể tích tống máu.'],
['Đo bằng huyết áp kế: bơm cao rồi xả thật chậm; ghi mức áp lực khi '+B('lần đầu nghe tiếng Korotkoff chỉ ở thì thở ra')+' và mức khi '+B('nghe được ở cả hai thì')+' – hiệu số &gt;10 mmHg là dương tính.','Nặng có thể sờ thấy mạch yếu/mất khi hít vào; trên đường HA động mạch xâm lấn, sóng dao động theo hô hấp; theo dõi SpO₂ – dạng sóng dao động.'],
['Nguyên nhân: '+B('chèn ép tim')+' (dấu hiệu quan trọng – kèm tam chứng Beck), '+B('hen phế quản nặng')+' và đợt cấp COPD nặng (áp lực lồng ngực dao động lớn – thậm chí &gt;20–25 mmHg báo hiệu cơn rất nặng), thuyên tắc phổi lớn, tràn khí màng phổi áp lực, sốc giảm thể tích, béo phì nặng, viêm màng ngoài tim co thắt (ít gặp).','Có thể vắng mặt trong chèn ép tim khi có: hở chủ nặng, thông liên nhĩ, thất trái dày cứng – áp lực tâm trương cao, tràn dịch khu trú, thở máy áp lực dương.'],
['Định nghĩa mạch nghịch thường?','HA tâm thu giảm >10 mmHg khi hít vào.'],['chenep','beck','hen']),

S('beck','dtm',2,'Tam chứng Beck','Beck triad',
['Ba dấu hiệu của '+B('chèn ép tim cấp')+': (1) '+B('tụt HA')+' (giảm đổ đầy thất), (2) '+B('tĩnh mạch cổ nổi')+' (tăng áp lực nhĩ phải), (3) '+B('tiếng tim mờ')+' (dịch màng ngoài tim cách âm).'],
['Khám mạch, HA (đo mạch nghịch thường), quan sát tĩnh mạch cổ (có thể không nổi nếu giảm thể tích kèm – chảy máu trong chấn thương), nghe tim; dấu Kussmaul (tĩnh mạch cổ tăng khi hít vào – hay gặp hơn trong co thắt).',B('Siêu âm tim tại giường (FAST/POCUS)')+': dịch màng ngoài tim + '+B('đè sụp nhĩ phải/thất phải thì tâm trương')+', TM chủ dưới giãn không xẹp theo hô hấp.'],
['Gặp đủ tam chứng chỉ ở số ít (thường trong '+B('chèn ép cấp')+' – vết thương tim, vỡ thành tim sau nhồi máu, bóc tách ĐM chủ type A); chèn ép bán cấp (ung thư, lao, ure máu cao, suy giáp) thường có nhịp nhanh, khó thở, mạch nghịch thường là chính.','ECG: điện thế thấp, '+B('so le điện học')+' (QRS thay đổi biên độ luân phiên).','Xử trí: '+B('chọc tháo màng ngoài tim')+' (dưới siêu âm) hoặc mở cửa sổ màng ngoài tim; bù dịch tạm thời; '+B('tránh thở máy áp lực dương và lợi tiểu')+'; chấn thương – mở ngực; bóc tách – mổ (không chọc rộng).'],
['Ba thành phần của tam chứng Beck?','Tụt huyết áp, tĩnh mạch cổ nổi, tiếng tim mờ.'],['chenep','machnghich','tmco']),

S('cotang','dtm',2,'Tiếng cọ màng ngoài tim','Pericardial friction rub',
['Tiếng sột soạt, '+B('thô ráp như cọ giấy nhám/da mới')+', do hai lá màng ngoài tim viêm cọ xát; điển hình có '+B('ba thành phần')+' (nhĩ thu, thất thu, thất trương đầy nhanh) – thường chỉ nghe 1–2 thành phần.'],
['Nghe bằng '+B('phần màng ép chặt')+' ở bờ trái xương ức dưới – mỏm, bệnh nhân '+B('ngồi cúi người ra trước, thở ra hết')+'; tiếng cọ thay đổi theo thời gian, tư thế, có thể thoáng qua – nghe lại nhiều lần.','Phân biệt '+B('tiếng cọ màng phổi')+': mất khi bệnh nhân nín thở (cọ màng ngoài tim vẫn còn theo nhịp tim).'],
['Đặc hiệu cho '+B('viêm màng ngoài tim cấp')+' (một trong các tiêu chuẩn chẩn đoán cùng đau ngực kiểu màng ngoài tim – đau tăng khi nằm, đỡ khi cúi ra trước; ST chênh lên lan tỏa lõm – PR chênh xuống; tràn dịch mới).','Nguyên nhân: virus/vô căn, sau nhồi máu (sớm hoặc Dressler muộn), ure máu cao, lao, bệnh tự miễn, ung thư, sau phẫu thuật tim.','Tiếng cọ có thể mất khi tràn dịch nhiều.'],
['Tư thế nghe tiếng cọ màng ngoài tim tốt nhất?','Ngồi cúi ra trước, thở ra hết, nghe bằng phần màng ép chặt ở bờ trái xương ức.'],['vmnt','daunguc']),

S('machluanphien','dtm',2,'Mạch luân phiên','Pulsus alternans',
['Mạch '+B('đều về nhịp')+' nhưng '+B('biên độ mạnh – yếu xen kẽ')+' từng nhát; phản ánh '+B('suy chức năng tâm thu thất trái nặng')+' (co bóp cơ tim luân phiên do rối loạn chu kỳ calci nội bào).'],
['Sờ mạch quay/đùi với áp lực nhẹ; rõ hơn khi đo HA – xả chậm: lúc đầu chỉ nghe được nhát mạnh (tần số bằng nửa nhịp tim), xả tiếp nghe được cả nhát yếu; dễ thấy trên đường HA động mạch.','Phân biệt '+B('mạch đôi do ngoại tâm thu')+' (nhịp không đều – nhát yếu đến sớm) và '+B('so le điện học')+' (ECG – chèn ép tim).'],
['Gợi ý '+B('suy tim tâm thu nặng')+' (EF rất thấp) – tiên lượng xấu; thường kèm T3, nhịp ngựa phi.','Có thể xuất hiện sau ngoại tâm thu, nhịp nhanh, hẹp chủ nặng, bệnh cơ tim phì đại tắc nghẽn.'],
['Mạch luân phiên gợi ý tình trạng gì?','Suy chức năng tâm thu thất trái nặng.'],['suytim','t3t4']),

S('corrigan','dtm',3,'Mạch Corrigan và nhóm dấu hiệu hở chủ','Corrigan pulse and peripheral signs of aortic regurgitation',
['Hở van ĐM chủ nặng mạn tính: thể tích tống máu lớn → '+B('HA tâm thu cao, tâm trương rất thấp')+' (hiệu áp rộng); máu dội ngược về thất trái kỳ tâm trương.'],
[B('Mạch Corrigan (mạch "nảy mạnh – chìm sâu", "búa nước")')+': nâng cao tay bệnh nhân, sờ mặt trước cẳng tay – mạch đập mạnh rồi xẹp nhanh.','Các dấu hiệu ngoại vi kinh điển: '+B('dấu de Musset')+' (gật đầu theo nhịp tim), '+B('dấu Quincke')+' (mạch mao mạch ở giường móng khi ấn nhẹ đầu móng), '+B('dấu Traube')+' (tiếng "súng bắn" nghe ở ĐM đùi), '+B('dấu Duroziez')+' (ép ống nghe vào ĐM đùi nghe thổi tâm thu – tâm trương), '+B('dấu Hill')+' (HA tâm thu ở chân cao hơn tay &gt;60 mmHg), dấu Müller (lưỡi gà đập).','Nghe tim: '+B('thổi tâm trương')+' nhẹ, cao, giảm dần, ngay sau T2 ở bờ trái xương ức (khoang liên sườn 3 – ổ Erb), nghe rõ khi ngồi cúi ra trước thở ra; thổi Austin Flint (rền tâm trương giữa – muộn ở mỏm).'],
['Nguyên nhân hở chủ: bệnh van hai lá van ĐM chủ, thấp tim, viêm nội tâm mạc, giãn gốc ĐM chủ (Marfan, THA, viêm cột sống dính khớp, giang mai), bóc tách ĐM chủ (cấp – không có các dấu hiệu ngoại vi, sốc).','Các dấu hiệu ngoại vi chỉ gặp ở hở chủ '+B('mạn tính nặng')+'; hở chủ cấp nặng: phù phổi, sốc, hiệu áp không rộng – cấp cứu phẫu thuật. Hiệu áp rộng còn gặp ở cường giáp, thiếu máu, có thai, còn ống ĐM, rò động – tĩnh mạch, sốt.','Siêu âm tim định lượng; phẫu thuật khi có triệu chứng hoặc EF ≤55%, thất trái giãn (đường kính cuối tâm thu &gt;50 mm).'],
['Kể ba dấu hiệu ngoại vi của hở chủ nặng mạn tính.','Mạch Corrigan, dấu de Musset, dấu Quincke (cùng Traube, Duroziez, Hill).'],['tiengtim','vntm','boctach']),

S('tienggomnt','dtm',3,'Tiếng gõ màng ngoài tim','Pericardial knock',
['Tiếng tim '+B('đầu tâm trương, sắc, cao')+' (sớm hơn và cao hơn T3) do đổ đầy thất đột ngột dừng lại vì '+B('màng ngoài tim xơ cứng, vôi hóa')+' bao quanh.'],
['Nghe ở mỏm và bờ trái xương ức bằng phần màng; thường 0,06–0,12 giây sau T2.','Kèm dấu hiệu viêm màng ngoài tim co thắt: '+B('tĩnh mạch cổ nổi với hõm y sâu (dấu Friedreich)')+', '+B('dấu Kussmaul')+' (TM cổ tăng khi hít vào), gan to, '+B('cổ trướng nhiều không tương xứng với phù chân')+', mạch nghịch thường (ít).'],
['Gợi ý '+B('viêm màng ngoài tim co thắt')+': nguyên nhân – '+B('lao')+' (hàng đầu ở nước đang phát triển), sau phẫu thuật tim, xạ trị trung thất, sau viêm màng ngoài tim virus, bệnh tự miễn, ure máu cao.','Dễ chẩn đoán nhầm xơ gan (cổ trướng, gan to) – luôn khám tĩnh mạch cổ ở bệnh nhân "xơ gan" không rõ nguyên nhân.','Chẩn đoán: CT/MRI (màng ngoài tim dày &gt;4 mm, vôi hóa), siêu âm tim (vách liên thất "nảy", thay đổi dòng qua van theo hô hấp), thông tim (dạng "căn bậc hai"); điều trị: cắt màng ngoài tim; thể viêm sớm – chống viêm.'],
['Tiếng gõ màng ngoài tim gợi ý bệnh nào và nguyên nhân hàng đầu ở Việt Nam?','Viêm màng ngoài tim co thắt – nguyên nhân hàng đầu là lao.'],['vmnt','tmco','laongoaiphoi']),

S('carvallo','dtm',3,'Dấu Carvallo','Carvallo sign',
['Âm thổi '+B('tăng cường độ khi hít vào sâu')+' – đặc điểm của âm thổi tim phải (hở van ba lá) do hít vào làm tăng máu về tim phải.'],
['Nghe âm thổi toàn tâm thu ở '+B('bờ trái xương ức dưới')+' (ổ van ba lá), so sánh khi hít vào sâu và thở ra; kèm sóng v lớn ở tĩnh mạch cổ, gan to đập theo nhịp tim (hở ba lá nặng), phù.'],
['Dấu Carvallo dương tính giúp phân biệt '+B('hở van ba lá')+' với hở hai lá (thổi ở mỏm, lan nách, không tăng khi hít vào) và thông liên thất.','Nguyên nhân hở ba lá: thứ phát (giãn thất phải do tăng áp phổi, suy tim trái, bệnh phổi mạn – thường gặp nhất), nguyên phát (viêm nội tâm mạc ở người tiêm chích, thấp tim, Ebstein, dây điện cực máy tạo nhịp, carcinoid).','Âm thổi khác tăng khi hít vào: hẹp ba lá, hẹp – hở van ĐM phổi.'],
['Dấu Carvallo giúp nhận biết âm thổi của van nào?','Van ba lá (âm thổi tăng khi hít vào sâu).'],['tiengtim','tadmp','vntm']),

/* ===== HÔ HẤP ===== */
S('cokeo','dhh',1,'Co kéo cơ hô hấp phụ','Use of accessory respiratory muscles',
['Khi tải hô hấp tăng hoặc cơ hoành yếu/kém hiệu quả, bệnh nhân huy động cơ hô hấp phụ: '+B('hít vào')+' – cơ ức đòn chũm, cơ bậc thang, cơ thang, cơ ngực; '+B('thở ra')+' – cơ thành bụng (thở ra gắng sức).'],
['Quan sát cơ ức đòn chũm – bậc thang co khi hít vào, '+B('rút lõm hõm trên ức, trên đòn, khoang liên sườn')+', dưới sườn (trẻ em – rút lõm lồng ngực), phập phồng cánh mũi, tư thế ngồi chống tay về phía trước ("tư thế kiềng ba chân"), thở chúm môi (COPD – tạo PEEP nội sinh), nói ngắt quãng (chỉ nói được từng từ/câu ngắn).','Đếm nhịp thở trọn 1 phút, SpO₂, mạch, ý thức.'],
['Dấu hiệu '+B('suy hô hấp/tăng công hô hấp')+' nặng – gặp trong cơn hen nặng, đợt cấp COPD, viêm phổi, phù phổi, tắc nghẽn đường thở trên (thở rít + rút lõm), bệnh thần kinh – cơ.',B('Dấu hiệu kiệt sức sắp ngừng thở')+': nhịp thở giảm dần dù vẫn khó thở, '+B('thở bụng nghịch thường')+', ngủ gà – lú lẫn (tăng CO₂), phổi im lặng (hen) → chuẩn bị hỗ trợ thông khí/đặt nội khí quản.','Ở trẻ em: rút lõm lồng ngực là tiêu chí viêm phổi nặng (IMCI); dùng thang Silverman (sơ sinh), Westley (croup), PRAM (hen).'],
['Dấu hiệu nào cho thấy bệnh nhân suy hô hấp sắp kiệt sức?','Nhịp thở giảm dần, thở bụng nghịch thường, rối loạn ý thức, phổi im lặng.'],['suyhohapcap','khotho','silverman']),

S('kussmaul','dhh',2,'Thở Kussmaul','Kussmaul breathing',
['Thở '+B('sâu, đều, nhanh vừa')+' ("đói khí") – bù trừ hô hấp cho '+B('toan chuyển hóa')+' bằng cách thải CO₂ (PaCO₂ dự kiến theo Winter = 1,5 × HCO₃⁻ + 8 ± 2).'],
['Quan sát biên độ hô hấp tăng rõ (lồng ngực – bụng nâng hạ lớn), có thể không khó thở chủ quan; ngửi hơi thở (ceton – mùi trái cây; ure); khí máu, khoảng trống anion, ceton, lactat, đường huyết, creatinin.'],
['Nguyên nhân (toan chuyển hóa khoảng trống anion tăng – "MUDPILES"/"GOLDMARK"): '+B('nhiễm toan ceton đái tháo đường')+' (kinh điển), toan lactic (sốc, metformin), '+B('suy thận – ure máu cao')+', '+B('ngộ độc methanol, ethylen glycol')+', salicylat (kèm kiềm hô hấp), toan ceton do rượu/nhịn đói.','Dễ bị nhầm là bệnh phổi (cơn hen, viêm phổi) – đặc biệt ở trẻ em nhiễm toan ceton; '+B('phổi nghe trong')+' gợi ý nguyên nhân chuyển hóa.','Khi đặt nội khí quản bệnh nhân toan nặng, phải đặt máy thở '+B('thông khí phút cao')+' để duy trì bù trừ (nguy cơ toan tụt nhanh – ngừng tim).'],
['Thở Kussmaul là đáp ứng bù trừ của rối loạn gì?','Toan chuyển hóa (thải CO₂).'],['dka','acidbase','methanol']),

S('cheyne','dhh',2,'Thở Cheyne–Stokes','Cheyne–Stokes respiration',
['Nhịp thở '+B('tăng dần rồi giảm dần biên độ')+' (crescendo – decrescendo), sau đó '+B('ngừng thở')+' 10–30 giây, lặp lại theo chu kỳ 30–90 giây; do '+B('chậm trễ vòng phản hồi')+' giữa thay đổi CO₂ ở phổi và trung tâm hô hấp (tuần hoàn chậm) cùng tăng nhạy cảm với CO₂.'],
['Quan sát bệnh nhân ít nhất 2–3 phút (thường rõ khi ngủ, nằm ngửa); kết hợp theo dõi SpO₂ (dao động theo chu kỳ); đa ký giấc ngủ: ngưng thở trung ương.'],
['Nguyên nhân: '+B('suy tim nặng')+' (EF giảm – tiên lượng xấu), '+B('tổn thương não hai bán cầu/gian não')+' (đột quỵ, tăng áp lực nội sọ), ure máu cao, độ cao, opioid; có thể gặp ở người cao tuổi khỏe mạnh khi ngủ.','Điều trị bệnh nền (tối ưu suy tim), oxy, CPAP; tránh thông khí servo thích ứng (ASV) ở suy tim EF ≤45% (tăng tử vong – SERVE-HF).'],
['Đặc điểm của thở Cheyne–Stokes?','Biên độ thở tăng dần rồi giảm dần, xen các khoảng ngừng thở theo chu kỳ.'],['suytim','dotquy','biot']),

S('thobung','dhh',2,'Thở nghịch thường ngực – bụng','Paradoxical (thoracoabdominal) breathing',
['Bình thường khi hít vào, cơ hoành co hạ xuống → '+B('bụng phồng ra')+' cùng lúc lồng ngực nở. '+B('Thở bụng nghịch thường')+': khi hít vào, '+B('bụng lõm vào')+' trong khi ngực nở – cơ hoành mệt/liệt bị kéo lên thụ động bởi áp lực âm trong lồng ngực.'],
['Đặt một tay lên ngực, một tay lên bụng, quan sát ở tư thế nằm ngửa (rõ hơn) và ngồi; đo FVC nằm – ngồi (giảm &gt;25% khi nằm gợi ý yếu cơ hoành hai bên).','Phân biệt '+B('mảng sườn di động')+' (chấn thương – một đoạn thành ngực lõm vào khi hít vào).'],
[B('Dấu hiệu nặng')+': '+B('mệt cơ hô hấp – sắp ngừng thở')+' trong suy hô hấp (hen, COPD) → cần hỗ trợ thông khí.',B('Yếu/liệt cơ hoành hai bên')+': bệnh thần kinh – cơ (Guillain–Barré, nhược cơ, ALS, Duchenne, viêm cơ), tổn thương tủy cổ cao C3–5, tổn thương thần kinh hoành (sau phẫu thuật tim, u trung thất); khó thở tăng rõ khi nằm (khó thở khi nằm không do tim) và khi xuống nước.','Theo dõi FVC (&lt;20 mL/kg), áp lực hít vào tối đa (NIF &gt; −30 cmH₂O) ở Guillain–Barré/nhược cơ để quyết định đặt nội khí quản ("quy tắc 20/30/40").'],
['Thở bụng nghịch thường ở bệnh nhân hen nặng có ý nghĩa gì?','Mệt cơ hô hấp – nguy cơ ngừng thở, cần hỗ trợ thông khí.'],['cokeo','suyhohapcap','mangsuon']),

S('trankhiduoida','dhh',2,'Tràn khí dưới da','Subcutaneous emphysema',
['Không khí lọt vào mô dưới da – thường từ phổi/đường thở/thực quản qua trung thất hoặc thành ngực, hoặc do vi khuẩn sinh hơi.'],
['Sờ thấy '+B('lạo xạo như bóp bóng bọt/giẫm tuyết')+' dưới tay; sưng phồng mặt – cổ – ngực ("người Michelin" khi nặng), mí mắt sưng híp; nghe ống nghe đè lên có tiếng lép bép; X quang/CT: dải khí trong mô mềm.','Đánh dấu ranh giới lan để theo dõi tiến triển; khám tìm '+B('dấu Hamman')+' (tràn khí trung thất), tràn khí màng phổi.'],
['Nguyên nhân: '+B('tràn khí màng phổi')+' (chấn thương, gãy sườn, sau đặt dẫn lưu – ống tuột lỗ bên/tắc, thở máy áp lực cao), '+B('vỡ khí – phế quản')+' (chấn thương, rò khí lớn kéo dài), '+B('vỡ thực quản')+' (Boerhaave sau nôn – cấp cứu, sau nội soi), tràn khí trung thất tự phát (hen, ho, hít ma túy, nôn), phẫu thuật/thủ thuật vùng cổ – ngực – răng hàm mặt, '+B('nhiễm trùng sinh hơi')+' (hoại thư sinh hơi, viêm cân hoại tử – kèm nhiễm độc nặng).','Bản thân tràn khí dưới da thường lành tính, tự hấp thu; nguy hiểm là '+B('nguyên nhân bên dưới')+' (tràn khí áp lực, vỡ thực quản) và hiếm khi chèn ép đường thở. Xử trí nguyên nhân (dẫn lưu màng phổi, kiểm tra ống dẫn lưu).'],
['Nguyên nhân tràn khí dưới da cần loại trừ khẩn cấp sau nôn dữ dội?','Vỡ thực quản (hội chứng Boerhaave).'],['tkmp','hamman','hoaithuhoi']),

S('biot','dhh',3,'Thở Biot','Biot (ataxic) breathing',
['Nhịp thở '+B('hoàn toàn không đều')+' về biên độ và tần số, xen các cơn ngừng thở không theo quy luật (khác Cheyne–Stokes có chu kỳ tăng – giảm đều đặn); do tổn thương trung tâm hô hấp ở '+B('hành não')+'.'],
['Quan sát kiểu thở kéo dài; kèm đánh giá ý thức (GCS), đồng tử, phản xạ thân não. Các kiểu thở theo mức tổn thương: Cheyne–Stokes (bán cầu/gian não) → tăng thông khí trung ương (cuống não) → thở ngừng – hít dài (apneustic – cầu não) → '+B('thở Biot/thất điều (hành não)')+' → ngừng thở.'],
['Gợi ý '+B('tổn thương hành não')+': '+B('tụt kẹt hạnh nhân tiểu não')+' (tăng áp lực nội sọ), xuất huyết/nhồi máu thân não, chấn thương, ngộ độc opioid nặng, viêm màng não – não.','Báo hiệu '+B('ngừng thở sắp xảy ra')+' – cần bảo vệ đường thở, thông khí cơ học và xử trí tăng áp lực nội sọ khẩn cấp.'],
['Thở Biot gợi ý tổn thương ở vị trí nào?','Hành não (trung tâm hô hấp) – báo hiệu ngừng thở sắp xảy ra.'],['cheyne','tangapcua','gcs']),

S('hoover','dhh',3,'Dấu Hoover','Hoover sign (respiratory)',
['Trong '+B('khí phế thũng/COPD nặng')+': cơ hoành bị dẹt (phổi căng giãn) – khi co lại kéo bờ sườn dưới '+B('vào trong')+' thay vì nâng ra ngoài khi hít vào.','(Lưu ý: "dấu Hoover" trong thần kinh là nghiệm pháp phát hiện liệt cơ năng chi dưới – khác hoàn toàn.)'],
['Đặt hai bàn tay lên bờ sườn dưới hai bên, ngón cái hướng về mũi ức; khi hít vào, bình thường hai ngón cái tách xa nhau; '+B('dấu Hoover dương tính: bờ sườn dưới di chuyển vào trong, hai ngón cái gần lại')+'.','Kèm các dấu hiệu căng giãn phổi: lồng ngực hình thùng, gõ vang, vùng đục tim mất, khí quản ngắn (khoảng sụn giáp – hõm ức &lt;3 khoát ngón), thở chúm môi, rì rào phế nang giảm.'],
['Gợi ý '+B('căng giãn phổi nặng')+' (COPD/khí phế thũng) – liên quan tắc nghẽn nặng, nguy cơ đợt cấp.','Có thể dương tính trong đợt cấp hen nặng; một bên – liệt cơ hoành một bên, tràn dịch/tràn khí màng phổi lượng nhiều.'],
['Dấu Hoover hô hấp phản ánh bất thường gì?','Cơ hoành dẹt do phổi căng giãn – bờ sườn dưới bị kéo vào trong khi hít vào.'],['copd','cokeo']),

S('hamman','dhh',3,'Dấu Hamman','Hamman sign (mediastinal crunch)',
['Tiếng '+B('lạo xạo, lép bép đồng thì với nhịp tim')+' nghe ở vùng trước tim – do khí trong trung thất bị tim co bóp ép vào.'],
['Nghe ở bờ trái xương ức – mỏm tim, rõ hơn khi bệnh nhân nằm nghiêng trái; tiếng thay đổi theo tư thế và hô hấp; kèm tràn khí dưới da vùng cổ – ngực, giọng nói mũi; X quang/CT: viền khí quanh tim, trung thất ("dấu cơ hoành liên tục").'],
['Gợi ý '+B('tràn khí trung thất')+': tự phát (người trẻ – hen, ho/nôn dữ dội, Valsalva, hít ma túy) – thường lành tính, tự khỏi; thứ phát – '+B('vỡ thực quản (Boerhaave)')+' (sau nôn, đau ngực dữ dội, sốt, tràn dịch màng phổi trái – cấp cứu phẫu thuật), vỡ khí – phế quản (chấn thương), sau thủ thuật nội soi – đặt nội khí quản, thở máy.','Có thể nghe kèm tràn khí màng phổi trái.','Xử trí theo nguyên nhân; nghi vỡ thực quản – chụp thực quản cản quang tan trong nước/CT có uống cản quang, nhịn ăn, kháng sinh, hội chẩn phẫu thuật.'],
['Dấu Hamman là dấu hiệu của tình trạng gì?','Tràn khí trung thất.'],['trankhiduoida','trungthat','daunguc']),

/* ===== THẬN – TIẾT NIỆU ===== */
S('chamthan','dthan',1,'Chạm thận – bập bềnh thận','Ballottement of the kidney',
['Thận bình thường thường không sờ thấy (trừ cực dưới thận phải ở người gầy). Thận to sờ được bằng hai nghiệm pháp:'],
[B('Chạm thắt lưng (chạm thận)')+': bệnh nhân nằm ngửa; một tay đặt ở góc sườn – sống lưng (vùng thắt lưng), tay kia đặt ở hạ sườn trước; tay sau đẩy nhẹ lên – '+B('tay trước cảm nhận khối chạm vào')+'.',B('Bập bềnh thận')+': hai tay như trên, tay sau hất nhẹ nhanh lên → khối chạm tay trước rồi rơi trở lại tay sau như "bập bềnh"; làm theo nhịp thở (hít sâu).','Phân biệt thận to với lách to (bên trái), gan to (bên phải): thận '+B('chạm thắt lưng, bập bềnh, gõ trong ở phía trước')+' (đại tràng nằm trước), không có khía, có thể đưa tay vào giữa khối và bờ sườn.'],
['Nguyên nhân thận to: '+B('thận ứ nước – ứ mủ')+' (sỏi, u chèn ép), '+B('thận đa nang')+' (hai bên – di truyền trội, THA, tiểu máu, nang gan), u thận (người lớn – ung thư biểu mô tế bào thận: tiểu máu, đau hông lưng, khối – bộ ba hiếm khi đủ; trẻ em – u Wilms), thận phì đại bù trừ, thâm nhiễm (u lympho, amyloid), áp xe quanh thận.','Siêu âm thận là bước đầu.'],
['Đặc điểm khám phân biệt thận to với lách to?','Thận chạm thắt lưng, bập bềnh, gõ trong phía trước (đại tràng che), không có khía lách.'],['rungthan','ctthan','vtbttacnghen']),

S('rungthan','dthan',1,'Rung thận','Costovertebral angle tenderness',
['Đau khi '+B('vỗ/rung vùng góc sườn – sống lưng')+' do thận/bao thận bị căng – viêm (viêm thận bể thận, ứ nước cấp).'],
['Bệnh nhân ngồi; đặt lòng bàn tay trái lên góc sườn – sống lưng (giữa xương sườn 12 và cột sống), dùng bờ trụ nắm tay phải '+B('vỗ nhẹ vừa phải')+' lên mu tay trái; so sánh hai bên. Dương tính khi bệnh nhân đau nhói.','Tránh vỗ quá mạnh; người cao tuổi/đái tháo đường có thể không đau rõ.'],
['Dương tính: '+B('viêm thận bể thận')+' (kèm sốt, rét run, tiểu buốt – có thể không), '+B('cơn đau quặn thận – thận ứ nước cấp')+' (sỏi niệu quản), áp xe thận/quanh thận, nhồi máu thận.','Âm tính không loại trừ; phân biệt đau cơ – cột sống thắt lưng (đau khi ấn cạnh sống, khi vận động), viêm túi mật, viêm ruột thừa sau manh tràng, zona trước khi phát ban, viêm phổi thùy dưới.','Rung thận dương tính kèm sốt ở bệnh nhân sỏi – cần loại trừ '+B('viêm thận bể thận tắc nghẽn')+' (siêu âm – giải áp khẩn).'],
['Rung thận dương tính kèm sốt ở bệnh nhân sỏi niệu quản cần nghĩ gì?','Viêm thận bể thận tắc nghẽn – cấp cứu giải áp.'],['vtbttacnghen','soiniequan','nktn']),

S('cauBQ','dthan',1,'Cầu bàng quang','Palpable distended bladder (urinary retention)',
['Bàng quang căng đầy nước tiểu do '+B('bí tiểu')+' nổi lên trên khớp mu thành khối tròn ở hạ vị (sờ thấy khi &gt;150–300 mL ở người gầy; thường &gt;500 mL).'],
['Nhìn: khối phồng tròn đường giữa hạ vị. Sờ: '+B('khối tròn nhẵn, căng, bờ trên lồi, ấn đau tức – buồn tiểu')+'. Gõ: '+B('đục hình vòm, lõm lên trên')+' (phân biệt cổ trướng – đục hai bên, trong quanh rốn). Hết sau khi đặt sonde.',B('Siêu âm bàng quang tại giường')+': đo thể tích nước tiểu tồn lưu (&gt;300 mL – bí tiểu đáng kể; tồn lưu sau tiểu &gt;100–200 mL – bất thường).'],
['Nguyên nhân bí tiểu: '+B('tắc nghẽn')+' (phì đại/ung thư tiền liệt tuyến – thường gặp nhất ở nam, hẹp niệu đạo, sỏi, cục máu đông, táo bón – khối phân), '+B('thuốc')+' (kháng cholin, kháng histamin, opioid, chống trầm cảm ba vòng, giao cảm – thuốc cảm cúm, gây tê tủy sống), '+B('thần kinh')+' (tổn thương tủy, '+B('hội chứng chùm đuôi ngựa')+', đái tháo đường, Parkinson, xơ cứng rải rác), sau mổ, nhiễm trùng (viêm tuyến tiền liệt, herpes).','Bí tiểu ở người già có thể biểu hiện bằng '+B('lú lẫn, kích động')+' hoặc tiểu rỉ liên tục (tiểu không tự chủ do tràn đầy).','Xử trí: '+B('đặt sonde tiểu')+' (thông qua niệu đạo; mở thông bàng quang trên xương mu nếu không đặt được); theo dõi đa niệu sau giải phóng tắc nghẽn; tìm nguyên nhân, alpha-blocker (tamsulosin) trước khi rút sonde thử.'],
['Đặc điểm gõ giúp phân biệt cầu bàng quang với cổ trướng?','Cầu bàng quang đục hình vòm lõm lên trên ở hạ vị; cổ trướng đục hai bên mạn sườn, trong quanh rốn.'],['bph','duoingua','thieunieu']),

S('hoithoure','dthan',2,'Hơi thở mùi ure','Uremic fetor',
['Hơi thở có '+B('mùi khai như nước tiểu/amoniac – mùi cá')+' do ure trong nước bọt bị vi khuẩn phân giải thành amoniac, cùng dimethylamin – trimethylamin tích tụ.'],
['Ngửi hơi thở; thường kèm vị kim loại trong miệng, buồn nôn, chán ăn, viêm miệng; các dấu hiệu khác của hội chứng ure máu cao (da xanh xám – vàng rơm, ngứa, phù, run vỗ cánh, tiếng cọ màng ngoài tim).'],
['Gợi ý '+B('ure máu cao')+' trong '+B('bệnh thận giai đoạn cuối')+' hoặc suy thận cấp nặng – thường khi ure rất cao (&gt;30–40 mmol/L).','Là một trong các biểu hiện của hội chứng ure máu cao có chỉ định '+B('lọc máu')+' (cùng viêm màng ngoài tim, bệnh não, xuất huyết, nôn không kiểm soát).','Phân biệt mùi hơi thở khác: ceton (trái cây – nhiễm toan ceton), mùi gan (dimethyl sulfide – suy gan), hôi thối (áp xe phổi, răng miệng), trimethylamin niệu (bệnh di truyền – "mùi cá").'],
['Hơi thở mùi ure gợi ý cần can thiệp gì ở bệnh nhân bệnh thận mạn?','Đánh giá chỉ định lọc máu (hội chứng ure máu cao).'],['hcure','aki','hoithoganc']),

S('suongure','dthan',3,'Sương ure trên da','Uremic frost',
['Lớp tinh thể ure '+B('trắng, mịn như sương muối')+' đọng trên da (mặt, cổ, thân) khi '+B('ure máu cực cao')+' (thường &gt;70–100 mmol/L): nồng độ ure trong mồ hôi cao, mồ hôi bay hơi để lại tinh thể.'],
['Quan sát lớp bột trắng trên da, nhất là vùng nhiều mồ hôi (mặt, râu, trán); kèm các dấu hiệu ure máu cao nặng: rối loạn ý thức, run vỗ cánh, tiếng cọ màng ngoài tim, xuất huyết, hơi thở mùi ure, thở Kussmaul (toan).'],
['Dấu hiệu của '+B('bệnh thận giai đoạn cuối chưa được lọc máu')+' – hiện rất hiếm gặp nhờ lọc máu sớm; gặp ở nơi thiếu điều kiện tiếp cận điều trị thay thế thận.','Chỉ định '+B('lọc máu cấp cứu')+'.'],
['Sương ure gặp khi nào?','Ure máu cực cao ở bệnh thận giai đoạn cuối chưa được lọc máu.'],['hcure','hoithoure'])
);
})();
