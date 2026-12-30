/* Sử Việt — đợt 16: viết sâu các sự kiện lớn. Chỉ bổ sung vào SU.extra.
   sk: phân tích sự kiện [[nhãn, nội dung]] · gt: giai thoại và câu nói */
window.SU = window.SU || { entries: [] }; SU.extra = SU.extra || {};
(() => { const T = {
"hai-ba-trung": {
  bc: "Nhà Hán đặt quận, huyện nhưng còn để các Lạc tướng người Việt cai quản dân mình. Tô Định siết luật, vơ vét của cải, đụng thẳng tới quyền lợi của họ.",
  sk: [["Nguyên nhân", "Ách cai trị của Tô Định; chồng Trưng Trắc là Thi Sách bị giết (chi tiết này sử cũ và thư tịch Trung Hoa chép khác nhau)."], ["Phía ta", "Lạc tướng và dân các quận Giao Chỉ, Cửu Chân, Nhật Nam, Hợp Phố; nhiều nữ tướng được thờ như Thánh Thiên, Lê Chân, Bát Nàn."], ["Phía Hán", "Mã Viện, khoảng hai vạn quân và 2.000 thuyền xe theo Hậu Hán thư."], ["Vì sao thắng nhanh", "Nổ ra đúng lúc lòng dân căm phẫn, các nơi cùng hưởng ứng."], ["Vì sao thất bại", "Lực lượng mới tập hợp, chưa có quân đội thường trực; Mã Viện dày dạn trận mạc."]],
  gt: [["Lời thề sông Hát", "Thiên Nam ngữ lục (thế kỷ XVII) kể: “Một xin rửa sạch nước thù, / Hai xin đem lại nghiệp xưa họ Hùng, / Ba kẻo oan ức lòng chồng, / Bốn xin vẻn vẹn sở công lênh này.”"], ["Cột đồng Mã Viện", "Tương truyền Mã Viện dựng cột đồng khắc lời đe dọa; người Việt đi qua ném đá lấp kín."]] },
"ba-trieu": {
  bc: "Nhà Đông Ngô thời Tam Quốc vơ vét Giao Châu để nuôi chiến tranh, bắt cả nghìn thợ thủ công đưa về Kiến Nghiệp.",
  nb: ["Người phụ nữ thứ hai sau Hai Bà Trưng cầm quân đánh giặc phương Bắc.", "Sử Trung Quốc cũng nhận: Giao Châu “chấn động”.", "Gắn với núi Nưa, núi Tùng ở Thanh Hóa."],
  db: [["Khoảng 226", "Sinh ở vùng Quan Yên, Cửu Chân (Thanh Hóa)."], ["Trước 248", "Lên núi Nưa cùng anh Triệu Quốc Đạt chiêu mộ nghĩa quân."], ["248", "Đánh phá các thành ấp ở Cửu Chân rồi lan ra Giao Chỉ."], ["248", "Lục Dận đem khoảng 8.000 quân sang, vừa đánh vừa mua chuộc thủ lĩnh địa phương."], ["248", "Bà hy sinh ở núi Tùng (Hậu Lộc)."]],
  sk: [["Nguyên nhân", "Thuế khóa, lao dịch nặng nề của nhà Ngô."], ["Phía ta", "Nghĩa quân miền núi và ven biển Cửu Chân."], ["Phía Ngô", "Thứ sử Lục Dận, cháu danh tướng Lục Tốn."], ["Vì sao thất bại", "Đối phương dùng tiền của chia rẽ, nghĩa quân bị cô lập."]],
  gt: [["Lời nói của Bà", "“Tôi chỉ muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ, chém cá kình ở biển Đông… chứ không chịu cúi đầu cong lưng làm tì thiếp cho người.”"], ["Câu hát ru", "“Ru con con ngủ cho lành, / Để mẹ gánh nước rửa bành con voi. / Muốn coi lên núi mà coi, / Coi bà Triệu tướng cưỡi voi đánh cồng.”"]],
  yn: "Giữ ngọn lửa chống Bắc thuộc sau hai thế kỷ im ắng và để lại hình tượng người phụ nữ Việt không chịu khuất phục." },
"ly-nam-de": {
  bc: "Nhà Lương chia nhỏ châu quận, chỉ trao chức lớn cho họ quý tộc. Người giỏi như Tinh Thiều bị xếp chức canh cổng thành, tức giận bỏ về theo Lý Bí.",
  nb: ["Lần đầu người Việt xưng đế.", "Quốc hiệu Vạn Xuân: mong đất nước tươi mãi vạn mùa xuân.", "Triệu Quang Phục mở lối đánh du kích đầm lầy."],
  sk: [["Phía ta", "Lý Bí (Lý Bôn), Phạm Tu, Tinh Thiều, Triệu Túc, Triệu Quang Phục."], ["Phía Lương", "Tiêu Tư, sau là Trần Bá Tiên (người về sau lập ra nhà Trần ở Trung Quốc)."], ["Cách đánh", "Lý Nam Đế dàn trận giữ thành nên thua; Triệu Quang Phục ẩn trong đầm, đêm ra đánh nên thắng."], ["Vì sao mất nước", "Anh em họ Lý và họ Triệu tranh ngôi, Lý Phật Tử cuối cùng hàng nhà Tùy."]],
  gt: [["Dạ Trạch Vương", "Triệu Quang Phục ở đầm Dạ Trạch lau sậy um tùm, ngày tắt khói lửa, đêm chèo thuyền độc mộc ra cướp trại giặc."], ["Móng rồng", "Truyền thuyết: thần cho Triệu Việt Vương móng rồng cài lên mũ, giặc thấy là sợ. Nhã Lang, con Lý Phật Tử, lấy con gái ông rồi đánh tráo, giống chuyện Trọng Thủy."]] },
"mai-thuc-loan": {
  bc: "Thời Khai Nguyên, nhà Đường ở đỉnh cao. Dân An Nam gánh cống nạp, đi phu xa xôi.",
  nb: ["Nhà vua xuất thân nghèo khó, da đen, nên gọi là Mai Hắc Đế.", "Liên kết được với Lâm Ấp và Chân Lạp."],
  sk: [["Nguyên nhân", "Sưu dịch và cống nạp; dân gian gắn với việc gánh quả vải."], ["Phía ta", "Dân Hoan Châu và các châu lân cận; sử Trung Quốc nói tới hàng chục vạn người."], ["Phía Đường", "Dương Tư Húc, một hoạn quan nổi tiếng tàn bạo, và Quang Sở Khách."], ["Vì sao thất bại", "Bị đánh bất ngờ theo đường ven biển cũ của Mã Viện."]],
  gt: [["Gánh vải", "Bài hát dân gian than chuyện gánh vải nộp cho nhà Đường. Nhiều nhà nghiên cứu cho rằng việc cống vải từ Hoan Châu sang Trường An khó xảy ra thật."]],
  note: "Một số nhà sử học, trong đó có Phan Huy Lê, cho rằng khởi nghĩa kéo dài gần 10 năm (713 – 722) chứ không chỉ trong năm 722." },
"phung-hung": {
  bc: "Sau loạn An Lộc Sơn, nhà Đường yếu đi. Đô hộ Cao Chính Bình đánh thuế rất nặng.",
  nb: ["Hào trưởng đất Đường Lâm (Sơn Tây), nổi tiếng khỏe.", "Được dân tôn là Bố Cái Đại Vương."],
  db: [["Khoảng 766 – 779", "Khởi nghĩa ở Đường Lâm, làm chủ một vùng Phong Châu."], ["Khoảng 791", "Vây phủ Tống Bình; Cao Chính Bình lo sợ, sinh bệnh mà chết."], ["Sau khi chiếm phủ", "Phùng Hưng cai trị ít lâu rồi mất; con là Phùng An nối nghiệp."], ["791", "Triệu Xương sang làm Đô hộ, Phùng An ra hàng."]],
  sk: [["Phía ta", "Ba anh em Phùng Hưng, Phùng Hải, Phùng Dĩnh."], ["Phía Đường", "Cao Chính Bình."], ["Cách đánh", "Theo kế của Đỗ Anh Hàn: vây lâu ngày cho địch tự rã."], ["Kết quả", "Giành quyền tự chủ được vài năm."]],
  gt: [["Đánh hổ ở Đường Lâm", "Truyện kể ông lấy rơm bện hình người dụ hổ tới, rồi đứng im giả làm người rơm và quật chết hổ."], ["Bố Cái là gì?", "Tiếng Việt cổ “bố” là cha, “cái” là mẹ: vị vua như cha mẹ của dân. Đây là một trong những dấu vết tiếng Việt sớm nhất trong tên hiệu."]],
  yn: "Chứng tỏ người Việt có thể tự cai quản đất mình, chuẩn bị cho họ Khúc hơn một thế kỷ sau." },
"khuc-thua-du": {
  bc: "Nhà Đường rối loạn, sắp đổ (907). Tiết độ sứ ở nhiều nơi tự lập.",
  nb: ["Giành tự chủ mà không cần trận đánh lớn.", "Khúc Hạo là nhà cải cách hành chính đầu tiên của nước ta.", "Phương châm: khoan, giản, an, lạc."],
  sk: [["Thời cơ", "Tiết độ sứ Độc Cô Tổn bị giáng chức, phủ Tống Bình không người đứng đầu."], ["Cách làm", "Mang danh quan nhà Đường, làm việc của người tự chủ."], ["Cải cách của Khúc Hạo", "Chia lại lộ, phủ, châu, giáp, xã; bình quân thuế ruộng, tha lực dịch, lập sổ hộ khẩu."], ["Vì sao mất", "Khúc Thừa Mỹ dựa vào nhà Lương xa xôi, coi thường Nam Hán ở gần."]],
  gt: [["Khoan, giản, an, lạc", "Toàn thư khen: chính sự cốt khoan dung, giản dị, nhân dân đều được yên vui."]] },
"ngo-quyen": {
  bc: "Trung Quốc chia năm xẻ bảy thời Ngũ đại Thập quốc. Nam Hán ở Quảng Đông muốn chiếm lại Giao Châu.",
  nb: ["Lần đầu dùng trận địa cọc trên sông Bạch Đằng.", "Trận thắng chỉ trong một con nước triều.", "Chấm dứt thời Bắc thuộc hơn 1.000 năm."],
  sk: [["Phía ta", "Ngô Quyền, Dương Tam Kha, Ngô Xương Ngập, Đỗ Cảnh Thạc."], ["Phía Nam Hán", "Hoằng Tháo chỉ huy thủy quân; vua Lưu Cung đóng ở cửa biển làm viện binh."], ["Cách đánh", "Đóng cọc nhọn bịt sắt; nước lên dùng thuyền nhẹ nhử qua; nước rút thì quay lại đánh."], ["Vì sao thắng", "Trừ nội phản trước, đoán đúng đường địch, hiểu thủy triều."]],
  gt: [["Lời bàn trước trận", "Toàn thư chép ông nói: “Hoằng Tháo là đứa trẻ khờ dại, đem quân từ xa đến, quân lính mỏi mệt… lại nghe Công Tiễn đã chết, không có người làm nội ứng, đã mất vía trước rồi.”"]] },
"loan-12-su-quan": {
  nb: ["Mười hai vùng cát cứ trên đất Bắc Bộ và Thanh Hóa.", "Kéo dài hơn 20 năm sau khi Ngô Quyền mất.", "Kết thúc nhờ Đinh Bộ Lĩnh vừa đánh vừa liên kết."],
  bc: "Nhà Ngô mới lập được 5 năm, bộ máy còn mỏng. Các hào trưởng có quân riêng nên khi vua mất, ai cũng muốn làm chủ.",
  sk: [["12 sứ quân", "Ngô Xương Xí, Đỗ Cảnh Thạc, Trần Lãm, Kiều Công Hãn, Nguyễn Khoan, Ngô Nhật Khánh, Lý Khuê, Nguyễn Thủ Tiệp, Lã Đường, Nguyễn Siêu, Kiều Thuận, Phạm Bạch Hổ."], ["Cách dẹp loạn", "Liên kết Trần Lãm; dụ hàng Phạm Bạch Hổ, Ngô Nhật Khánh; đánh Đỗ Cảnh Thạc, Nguyễn Siêu."], ["Vì sao Đinh Bộ Lĩnh thắng", "Hoa Lư hiểm trở, quân kỷ luật, biết dùng hôn nhân và chiêu hàng."]],
  yn: "Bài học đầu tiên của thời tự chủ: nước vừa giành lại được, nếu chia rẽ sẽ mời ngoại xâm." },
"ly-thuong-kiet": {
  nb: ["Lần đầu quân Việt đánh sang đất Tống để tự vệ.", "Thành Ung Châu bị hạ sau 42 ngày.", "Kết thúc bằng hòa đàm, giữ thể diện cho cả hai bên."],
  db: [["10/1075", "Lý Thường Kiệt đi đường thủy, Tôn Đản đi đường bộ, hơn 10 vạn quân đánh sang."], ["1/1076", "Hạ Khâm Châu, Liêm Châu, rồi vây Ung Châu."], ["3/1076", "Hạ thành Ung Châu; Tô Giám tự thiêu; quân ta rút về."], ["Cuối 1076", "Quách Quỳ, Triệu Tiết đem khoảng 10 vạn quân tiến sang."], ["1/1077", "Tống tới sông Như Nguyệt, hai lần vượt sông đều bị đẩy lùi."], ["Mùa xuân 1077", "Quân ta đánh úp trại Triệu Tiết; giảng hòa, quân Tống rút."]],
  sk: [["Nguyên nhân", "Tống lập kho lương ở Ung, Khâm, Liêm, cấm buôn bán với Đại Việt."], ["Cách đánh", "“Tiên phát chế nhân” rồi lui về phòng thủ, đắp lũy đất và rào tre dài hàng chục km."], ["Vì sao Tống thua", "Thủy quân bị Lý Kế Nguyên chặn ở Đông Kênh, không chở quân qua sông được; bệnh dịch, thiếu lương."], ["Kết quả", "Quân Tống tổn thất nặng, nhiều người chết vì bệnh; về sau đàm phán trả lại đất Quảng Nguyên."]],
  gt: [["Nam quốc sơn hà", "Tương truyền đêm đêm tiếng ngâm từ đền Trương Hống, Trương Hát bên sông vọng ra: “Nam quốc sơn hà Nam đế cư, / Tiệt nhiên định phận tại thiên thư. / Như hà nghịch lỗ lai xâm phạm, / Nhữ đẳng hành khan thủ bại hư.”"], ["Bài lộ bố", "Trước khi đánh sang, ông cho niêm yết lời kể tội phép “thanh miêu” của nhà Tống, nên dân Tống ít chống cự."]] },
"khang-chien-mong-nguyen": {
  bc: "Đế quốc Mông Cổ trải từ Thái Bình Dương tới Đông Âu. Đại Việt nằm trên đường đánh vòng Nam Tống và xuống Đông Nam Á.",
  nb: ["Ba lần bỏ trống Thăng Long, ba lần giành lại.", "Hai lần sau, quân Nguyên lên tới hàng chục vạn theo sử cũ.", "Vua, tướng, dân đều cùng đánh."],
  sk: [["Phía ta", "Trần Thái Tông, Thánh Tông, Nhân Tông; Trần Hưng Đạo, Quang Khải, Nhật Duật, Khánh Dư, Phạm Ngũ Lão."], ["Phía địch", "Ngột Lương Hợp Thai (1258); Thoát Hoan, Toa Đô, Ô Mã Nhi (1285, 1288)."], ["Cách đánh", "Vườn không nhà trống, cắt lương, chờ địch mệt và đau ốm rồi phản công."], ["Vì sao thắng", "Trên dưới đồng lòng; địch không quen khí hậu, sông nước; mất thuyền lương năm 1288."]],
  gt: [["Sát Thát", "Quân sĩ thích lên tay hai chữ “Sát Thát” (giết giặc Thát)."], ["Trần Bình Trọng", "Bị bắt năm 1285, ông thét: “Ta thà làm quỷ nước Nam còn hơn làm vương đất Bắc.”"], ["Thơ vua Trần Nhân Tông", "“Xã tắc lưỡng hồi lao thạch mã, / Sơn hà thiên cổ điện kim âu” (Xã tắc hai phen chồn ngựa đá, non sông nghìn thuở vững âu vàng)."]] },
"hoi-nghi-dien-hong": {
  bc: "Nhà Nguyên vừa diệt Nam Tống (1279), đòi mượn đường đánh Chiêm Thành. Ai cũng biết giặc sẽ tới.",
  nb: ["Bình Than hỏi quý tộc, Diên Hồng hỏi dân.", "Có thể coi là cuộc hỏi ý dân sớm nhất trong sử Việt.", "Phá lệ: các bô lão ngồi vào nơi vốn chỉ của triều đình."],
  db: [["11/1282", "Hội nghị Bình Than: phục chức Trần Khánh Dư; Trần Quốc Toản bóp nát quả cam."], ["1283", "Trần Hưng Đạo làm Quốc công Tiết chế."], ["Đầu 1285", "Hội nghị Diên Hồng, các bô lão hô “Đánh!”."], ["1/1285", "Quân Nguyên vượt biên giới."]],
  sk: [["Câu hỏi", "Nên hòa hay nên đánh?"], ["Trả lời", "Toàn thư: “Vạn người cùng nói như từ một miệng.”"], ["Ý nghĩa thật", "Ngô Sĩ Liên cho rằng vua hỏi để xem lòng dân, và để các bô lão về truyền lại ý chí đó."]],
  gt: [["Phá cường địch, báo hoàng ân", "Lá cờ sáu chữ của Trần Quốc Toản: phá giặc mạnh, báo ơn vua."]],
  yn: "Tạo sự đồng thuận toàn dân trước cuộc chiến lớn nhất thời Trần." },
"bach-dang-1288": {
  bc: "Lần thứ ba sang, quân Nguyên mất thuyền lương ở Vân Đồn, đói và ốm, đành chia đường thủy, bộ rút về.",
  nb: ["Lần thứ ba bãi cọc Bạch Đằng được dùng trong lịch sử (sau 938 và 981).", "Hơn 400 chiến thuyền địch bị bắt theo Toàn thư."],
  db: [["2/1288", "Trần Khánh Dư đánh tan thuyền lương ở Vân Đồn."], ["3/1288", "Thoát Hoan rút khỏi Thăng Long về Vạn Kiếp."], ["Đầu 4/1288", "Quân dân đóng cọc ở các cửa Chanh, Kênh, Rút."], ["Sáng 9/4/1288", "Nguyễn Khoái khiêu chiến rồi giả thua, nhử thuyền giặc."], ["Trưa 9/4/1288", "Triều rút, thuyền mắc cọc; bè lửa và quân mai phục đánh ra."], ["Chiều 9/4/1288", "Ô Mã Nhi, Phàn Tiếp, Tích Lệ Cơ bị bắt."]],
  sk: [["Phía ta", "Trần Hưng Đạo chỉ huy, hai vua Trần đem quân tới tiếp ứng."], ["Phía Nguyên", "Ô Mã Nhi, Phàn Tiếp, đoàn thuyền khoảng 600 chiếc."], ["Cách đánh", "Nhử địch, chặn đầu, khóa đuôi, đốt giữa, khi nước xuống."], ["Kết quả", "Thủy quân Nguyên bị xóa sổ, cánh bộ của Thoát Hoan chạy qua Lạng Sơn bị phục kích."]],
  gt: [["Bà bán nước", "Truyền thuyết Quảng Yên: một bà hàng nước chỉ cho Hưng Đạo Vương giờ nước lên xuống. Miếu Vua Bà nay còn cạnh cây lim Giếng Rừng."]],
  yn: "Chấm dứt tham vọng của nhà Nguyên với Đại Việt; Hốt Tất Liệt chuẩn bị đánh lần thứ tư nhưng mất năm 1294 nên bãi binh." },
"che-bong-nga": {
  bc: "Nhà Trần suy yếu, vua quan hưởng lạc. Chiêm Thành có vua giỏi và thủy quân mạnh.",
  nb: ["Nhiều lần đánh tới tận Thăng Long.", "Vua Trần Duệ Tông là vua Đại Việt hiếm hoi tử trận.", "Trận cuối thay đổi nhờ hỏa khí và một người chỉ điểm."],
  sk: [["Phía Chiêm", "Chế Bồng Nga, tướng La Ngai."], ["Phía Trần", "Trần Duệ Tông, Hồ Quý Ly, Trần Khát Chân."], ["Bước ngoặt 1390", "Hàng binh Ba Lậu Kê chỉ thuyền của vua Chiêm; quân Trần tập trung hỏa súng bắn vào đó."], ["Kết quả", "La Ngai rút về cướp ngôi; Chiêm Thành suy yếu dần."]],
  gt: [["Đêm nhận thủ cấp", "Vua Trần Nghệ Tông đang ngủ, giật mình tưởng giặc tới. Thấy đầu Chế Bồng Nga, vua nói mình với Bồng Nga cầm cự đã lâu, nay mới gặp mặt, như Hán Cao Tổ thấy đầu Hạng Vũ."]] },
"khoi-nghia-lam-son": {
  bc: "Nhà Minh đô hộ hà khắc: thu thuế nặng, bắt người tài, đốt sách, ép đổi phong tục.",
  nb: ["Mười năm, từ núi rừng Thanh Hóa đến toàn quốc.", "Đánh thành kết hợp viết thư dụ hàng.", "Tha hơn 8 vạn quân Minh theo cách nói của Bình Ngô đại cáo và sử cũ."],
  sk: [["Phía ta", "Lê Lợi, Nguyễn Trãi, Nguyễn Chích, Trần Nguyên Hãn, Lê Sát, Đinh Lễ, Nguyễn Xí."], ["Phía Minh", "Trần Trí, Phương Chính, Vương Thông, Liễu Thăng, Mộc Thạnh."], ["Cách đánh", "Vào Nghệ An làm bàn đạp; “vây thành diệt viện”; “tâm công”."], ["Vì sao thắng", "Kiên trì, được lòng dân, biết đổi hướng đúng lúc và biết kết thúc chiến tranh."]],
  gt: [["Lê Lai cứu chúa", "Lê Lai mặc áo vua phá vòng vây chịu chết thay. Câu “Hăm mốt Lê Lai, hăm hai Lê Lợi” nhắc hai ngày giỗ liền nhau."], ["Lương sơn hết sạch", "Bình Ngô đại cáo: “Khi Linh Sơn lương hết mấy tuần, / Khi Khôi Huyện quân không một đội.”"]] },
"chi-lang-xuong-giang": {
  bc: "Vương Thông bị vây ở Đông Quan, nhà Minh gửi hơn 10 vạn viện binh theo hai đường.",
  nb: ["Mẫu mực của lối “vây thành diệt viện”.", "Diệt tổng binh giặc ngay ngày thứ ba sau khi qua ải."],
  sk: [["Phía ta", "Lê Sát, Lưu Nhân Chú, Trần Lựu, Đinh Liệt, Trần Nguyên Hãn."], ["Phía Minh", "Liễu Thăng, Lương Minh, Hoàng Phúc, Thôi Tụ; cánh Vân Nam của Mộc Thạnh."], ["Cách đánh", "Trần Lựu vờ thua liên tiếp, làm Liễu Thăng chủ quan dẫn 100 kỵ binh lên trước rồi sa vào bùn lầy có mai phục."], ["Kết quả", "Đạo quân lớn bị xóa sổ, đạo kia tự rút, Vương Thông hết hy vọng."]],
  gt: [["Đại cáo kể trận", "“Ngày mười tám, trận Chi Lăng, Liễu Thăng thất thế; / Ngày hai mươi, trận Mã Yên, Liễu Thăng cụt đầu.”"], ["Quỷ Môn Quan", "Ải Chi Lăng xưa gọi là cửa quỷ: “mười người đi, một người về”."]] },
"trinh-nguyen": {
  bc: "Hai họ cùng gốc phò Lê, lại là thông gia. Cả hai đều xưng thờ vua Lê, nhưng mỗi bên có quân, thuế và triều đình riêng.",
  nb: ["Bảy lần đánh lớn trong 45 năm mà bất phân thắng bại.", "Sông Gianh chia nước hơn 100 năm.", "Súng của Hà Lan giúp Trịnh, súng Bồ Đào Nha giúp Nguyễn."],
  sk: [["Phía Trịnh", "Đông quân hơn, voi và thuyền nhiều, nhưng phải tiếp tế xa."], ["Phía Nguyễn", "Ít quân, có lũy Thầy, đại bác tốt, đánh gần nhà."], ["Vì sao bất phân thắng bại", "Công khó hơn thủ: lũy Thầy chắn từ núi ra biển."], ["Hệ quả", "Hai Đàng khác nhau cả giọng nói, chế độ thuế và cách ăn ở; Đàng Trong tiến về phía Nam."]],
  gt: [["Mâm hai đáy", "Đào Duy Từ khuyên chúa Nguyễn trả sắc vua Lê giấu trong mâm hai đáy, kèm câu đố chữ ngầm nói: “Ta không nhận sắc.”"], ["Câu ca lũy Thầy", "“Khôn ngoan qua cửa sông La, / Dễ ai có cánh bay qua Lũy Thầy.”"]] },
"khoi-nghia-tay-son": {
  bc: "Đàng Trong bị quyền thần Trương Phúc Loan lộng hành, tiền kẽm mất giá, thuế nặng. Đàng Ngoài đói kém, kiêu binh hoành hành.",
  nb: ["Từ khởi nghĩa nông dân thành triều đại.", "Trong 18 năm lật đổ cả Nguyễn, Trịnh, Lê; đánh thắng Xiêm và Thanh.", "Ưu thế là tốc độ, voi chiến, thủy quân."],
  sk: [["Ba anh em", "Nguyễn Nhạc (Quy Nhơn), Nguyễn Huệ (Phú Xuân), Nguyễn Lữ (Gia Định)."], ["Khẩu hiệu ban đầu", "Lấy của nhà giàu chia cho người nghèo; đuổi Trương Phúc Loan, phò hoàng tôn Dương."], ["Vì sao thắng nhanh", "Được dân nghèo, người Thượng, thương nhân người Hoa ủng hộ; tài cầm quân của Nguyễn Huệ."], ["Vì sao sụp đổ", "Anh em bất hòa, Quang Trung mất sớm, vua kế còn nhỏ, Nguyễn Ánh có đất Gia Định trù phú."]],
  gt: [["Vào thành trong cũi", "Năm 1773, Nguyễn Nhạc tự ngồi vào cũi cho người khiêng nộp. Đêm đến ông phá cũi, mở cổng thành Quy Nhơn đón quân."], ["Quân ó", "Lúc xung trận nghĩa quân hò hét vang trời, dân gọi là “quân ó”."]] },
"rach-gam-xoai-mut": {
  bc: "Nguyễn Ánh nhiều lần thua phải chạy sang Xiêm. Vua Xiêm Chakri muốn nhân dịp này mở rộng thế lực xuống Gia Định.",
  nb: ["Một trong những trận thủy chiến lớn nhất lịch sử nước ta.", "Phần lớn đạo quân 5 vạn tan rã trong chưa đầy một ngày.", "Nguyễn Huệ khi ấy khoảng 32 tuổi."],
  db: [["7/1784", "Quân Xiêm khoảng 5 vạn theo hai đường thủy, bộ tiến sang."], ["Cuối 1784", "Chiếm gần nửa đất Gia Định, cướp bóc dân chúng."], ["1/1785", "Nguyễn Huệ vào, đóng ở Mỹ Tho, xem địa hình."], ["Rạng sáng 19/1/1785", "Nhử địch từ Trà Tân tới; pháo hai bờ và cù lao Thới Sơn bắn chéo, thuyền chặn hai đầu."], ["Sau trận", "Quân Xiêm còn vài nghìn người chạy bộ về nước; Nguyễn Ánh lại lưu vong."]],
  sk: [["Phía Tây Sơn", "Khoảng 2 vạn quân, đại bác đặt trên bờ và cù lao."], ["Phía Xiêm", "Chiêu Tăng, Chiêu Sương chỉ huy, 300 chiến thuyền."], ["Cách đánh", "Chọn khúc sông rộng có cù lao, khóa hai đầu, đánh giữa."], ["Vì sao thắng", "Dân oán quân Xiêm; địch chủ quan, đi đêm theo nước xuôi."]],
  gt: [["Sợ như sợ cọp", "Sử nhà Nguyễn cũng ghi: từ trận ấy, người Xiêm ngoài miệng nói khoác mà trong bụng sợ quân Tây Sơn như sợ cọp."]],
  yn: "Đập tan cuộc can thiệp của Xiêm, giữ vững vùng đất Nam Bộ." },
"phap-xam-luoc": {
  bc: "Pháp cần thị trường và căn cứ để cạnh tranh với Anh. Cớ công khai là bảo vệ giáo sĩ và đòi tự do buôn bán.",
  nb: ["26 năm, bốn hòa ước chính: 1862, 1874, 1883, 1884.", "Mất nước từng mảnh: Đông Nam Kỳ, Tây Nam Kỳ, Bắc Kỳ, rồi cả nước.", "Hai tướng Pháp đều chết ở Cầu Giấy."],
  sk: [["Phía Pháp", "Tàu hơi nước, súng nạp hậu, pháo bắn xa; thường chỉ vài nghìn quân."], ["Phía ta", "Quân đông nhưng súng cũ, tập luyện ít; dân tự lập nghĩa binh."], ["Sai lầm lớn", "Không phản công khi địch yếu (1860); chủ hòa; tách triều đình khỏi dân."], ["Vì sao mất nước", "Lạc hậu về kỹ thuật, tài chính cạn kiệt, không canh tân, không có đồng minh thực sự."]],
  gt: [["Đại bác chào cửa Hàn", "Pháp tưởng đánh Đà Nẵng xong sẽ thẳng ra Huế. Năm tháng sau họ vẫn ở bán đảo Sơn Trà, lính chết vì dịch bệnh nhiều hơn vì đạn."], ["Chạy giặc", "Nguyễn Đình Chiểu viết: “Tan chợ vừa nghe tiếng súng Tây, / Một bàn cờ thế phút sa tay.”"]] },
"khang-chien-nam-ky": {
  bc: "Triều đình đã ký hòa, bỏ dân lại. Người Nam Kỳ tự tổ chức đánh giặc trên sông rạch của mình.",
  nb: ["Trương Định chọn dân thay vì chọn chức quan.", "Trận Nhật Tảo: lần đầu nghĩa quân đốt cháy tàu Pháp.", "Thơ văn Đồ Chiểu là vũ khí tinh thần."],
  sk: [["Phía ta", "Trương Định (Gò Công), Nguyễn Trung Trực (Tân An, Kiên Giang), Võ Duy Dương (Đồng Tháp Mười), Nguyễn Hữu Huân (Mỹ Tho)."], ["Phía Pháp", "Bonard, De La Grandière; tay sai như Huỳnh Công Tấn, Trần Bá Lộc."], ["Cách đánh", "Du kích đầm lầy, đánh úp đồn, đốt tàu."], ["Vì sao thất bại", "Không có triều đình hỗ trợ, bị chỉ điểm, các nhóm chiến đấu riêng rẽ."]],
  gt: [["Bốn chữ Bình Tây Đại nguyên soái", "Vua gọi Trương Định đi An Hà nhận chức. Dân dựng đàn phong ông làm Bình Tây Đại nguyên soái, ông ở lại."], ["Hai câu thơ khen Nguyễn Trung Trực", "Huỳnh Mẫn Đạt viết: “Hỏa hồng Nhật Tảo oanh thiên địa, / Kiếm bạt Kiên Giang khấp quỷ thần.”"], ["Văn tế nghĩa sĩ Cần Giuộc", "“Thà thác mà đặng câu địch khái, về theo tổ phụ cũng vinh; hơn còn mà chịu chữ đầu Tây, ở với man di rất khổ.”"]] },
"can-vuong": {
  bc: "Hiệp ước 1884 đặt cả nước dưới quyền Pháp. Phe chủ chiến còn quân, còn kho Tân Sở và một vị vua trẻ.",
  nb: ["Cần Vương nghĩa là giúp vua.", "Hai giai đoạn: có vua Hàm Nghi (1885 – 1888) và không còn vua (1888 – 1896).", "Mỗi cuộc có lối đánh riêng: Ba Đình giữ lũy, Bãi Sậy du kích, Hương Khê có tổ chức nhất."],
  sk: [["Lãnh đạo", "Văn thân, sĩ phu yêu nước."], ["Ba Đình", "Đinh Công Tráng, Phạm Bành: lũy tre, hào sâu giữa đồng, cầm cự 34 ngày cuối với vài nghìn quân Pháp."], ["Bãi Sậy", "Nguyễn Thiện Thuật: tản nhỏ trong lau sậy Hưng Yên."], ["Hương Khê", "Phan Đình Phùng, Cao Thắng: 15 quân thứ, tự chế súng."], ["Vì sao thất bại", "Không thống nhất toàn quốc, mục tiêu phò vua không còn hợp thời."]],
  gt: [["Vua Hàm Nghi 14 tuổi", "Ngày 5/7/1885, vua rời kinh thành trên kiệu trong tiếng súng, để lại phía sau hoàng gia và kho tàng bị cướp phá."]] },
"yen-the": {
  bc: "Rừng Yên Thế nhiều nông dân lưu tán. Pháp cấp đất cho điền chủ và chiếm làng của họ.",
  nb: ["Gần 30 năm, dài nhất thời chống Pháp.", "Không theo chiếu Cần Vương, nông dân tự đánh để giữ đất.", "Hai lần buộc Pháp giảng hòa."],
  sk: [["Phía ta", "Đề Nắm, Đề Thám, Cả Trọng, Cả Dinh, bà Ba Cẩn."], ["Phía Pháp", "Galliéni, Bataille; năm 1909 huy động khoảng 15.000 người."], ["Cách đánh", "Công sự ẩn trong rừng: Hố Chuối, Đồng Hom; đánh gần rồi biến mất."], ["Vì sao thất bại", "Bó hẹp trong một vùng, lực lượng chênh lệch, bị phản bội."]],
  gt: [["Trận Hố Chuối", "Cuối năm 1890, đầu 1891, quân Pháp ba lần đánh vào Hố Chuối đều bị đẩy ra vì không nhìn thấy đồn nằm đâu."]] },
"dong-kinh-nghia-thuc": {
  bc: "Khánh Ứng Nghĩa Thục của Fukuzawa Yukichi ở Nhật làm sĩ phu Hà Nội phấn khởi. Khoa cử cũ không còn dùng được nữa.",
  nb: ["Dạy miễn phí: “nghĩa thục” là trường vì việc nghĩa.", "Có lớp cho phụ nữ, có cô giáo.", "Lúc đông có khoảng 500 đến 1.000 học sinh, tùy nguồn."],
  db: [["Đầu 1907", "Lương Văn Can, Nguyễn Quyền, Lê Đại, Hoàng Tăng Bí bàn việc mở trường."], ["3/1907", "Khai giảng ở nhà số 4 Hàng Đào."], ["5/1907", "Được cấp phép chính thức."], ["Giữa 1907", "Mở rộng ra các vùng quanh Hà Nội; in sách, diễn thuyết, bình văn."], ["12/1907", "Bị rút giấy phép, đóng cửa."], ["1908", "Sau vụ Hà thành đầu độc, nhiều thầy giáo bị bắt, đày Côn Đảo."]],
  sk: [["Bốn ban", "Giáo dục, Tài chính, Cổ động, Trước tác."], ["Dạy gì", "Quốc ngữ, địa lý, toán, vệ sinh, thể dục, công dân; bỏ lối văn tám vế."], ["Vì sao bị đóng cửa", "Pháp gọi đây là “lò phiến loạn” ở Bắc Kỳ."], ["Để lại", "Văn minh tân học sách, Quốc dân độc bản; phong trào mở hiệu buôn hàng nội."]],
  gt: [["Bài vè cắt tóc", "“Tay trái cầm lược, / Tay phải cầm kéo, / Cúp hề! Cúp hề! / Thẳng thẳng cho khéo!”"], ["Đông như hội", "Ca dao Hà Nội: “Buổi diễn thuyết người đông như hội, / Kỳ bình văn khách tới như mưa.”"]],
  yn: "Cuộc vận động văn hóa mới đầu tiên ở quy mô lớn, đặt nền cho chữ Quốc ngữ và nền giáo dục hiện đại." },
"thanh-lap-dang": {
  bc: "Yên Bái sắp nổ ra rồi thất bại, phong trào công nhân tăng nhanh. Ba nhóm cộng sản cùng giành ảnh hưởng, dễ chia rẽ.",
  nb: ["Họp bí mật ở Cửu Long, trong những ngày giáp và sau Tết Canh Ngọ.", "Hai văn kiện rất ngắn gọn: Chánh cương vắn tắt, Sách lược vắn tắt.", "Ngày 3/2 được chọn làm ngày kỷ niệm từ năm 1960."],
  sk: [["Người dự", "Nguyễn Ái Quốc; Trịnh Đình Cửu, Nguyễn Đức Cảnh (Đông Dương Cộng sản Đảng); Châu Văn Liêm, Nguyễn Thiệu (An Nam Cộng sản Đảng)."], ["Đường lối", "Làm “tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”."], ["Vì sao cần hợp nhất", "Ba tổ chức tranh giành quần chúng, công kích nhau."]] },
"xo-viet-nghe-tinh": {
  bc: "Khủng hoảng 1929 – 1933 làm giá gạo sụt, thuế không giảm. Nghệ Tĩnh đất xấu, thiên tai nhiều, lại có nhà máy ở Vinh – Bến Thủy.",
  nb: ["Lần đầu nông dân tự quản làng xã.", "Hình ảnh trống, cờ, đuốc của từng đoàn biểu tình.", "Ngày 12/9 thành ngày Xô viết Nghệ Tĩnh."],
  sk: [["Lực lượng", "Công nhân Vinh – Bến Thủy và nông dân các huyện Hưng Nguyên, Nam Đàn, Thanh Chương."], ["Phía Pháp", "Máy bay ném bom, lính lê dương, đồn bốt, đốt làng."], ["Đã làm được", "Chia ruộng công, bỏ thuế thân, mở lớp Quốc ngữ, bài trừ mê tín."], ["Vì sao thất bại", "Nổ ra cục bộ, chưa có thời cơ; mắc khuynh hướng “tả” nặng đấu tranh giai cấp."]],
  gt: [["Bài ca cách mạng", "“Trên gió cả cờ đào phất thẳng, / Dưới đất bằng giấy trắng tung ra, / Giữa thành một trận xông pha…” là thơ vè nổi tiếng thời ấy."]] },
"viet-minh": {
  bc: "Pháp thua Đức (1940), Nhật vào Đông Dương: dân ta “một cổ hai tròng”.",
  nb: ["Tên đầy đủ: Việt Nam Độc lập Đồng minh.", "Các hội đều mang tên Cứu quốc: nông dân, phụ nữ, thanh niên…", "Có liên hệ với cơ quan OSS của Mỹ năm 1945."],
  sk: [["Chủ trương", "Tạm gác khẩu hiệu ruộng đất, đặt giải phóng dân tộc lên trên hết."], ["Cờ", "Cờ đỏ sao vàng, xuất hiện lần đầu trong Nam Kỳ khởi nghĩa 1940."], ["Cách làm", "Xây cơ sở từ Cao Bằng, lập căn cứ rồi đội vũ trang nhỏ."], ["Vì sao thành công", "Khẩu hiệu phá kho thóc trúng lòng dân đói; chớp thời cơ Nhật hàng."]],
  gt: [["Mười chính sách của Việt Minh", "Viết bằng thơ lục bát cho dễ thuộc: “Việt Nam độc lập đồng minh / Có bản chương trình đánh Nhật, đánh Tây.”"], ["Hai trận đầu", "Phai Khắt và Nà Ngần: 34 chiến sĩ cải trang làm lính dõng vào đồn, không ai hy sinh."]] },
"nan-doi-1945": {
  bc: "Đông Dương bị Nhật, Pháp cùng vơ vét. Đồng minh đánh bom đường sắt, gạo miền Nam không ra được miền Bắc.",
  nb: ["Nặng nhất ở Thái Bình, Nam Định, Hải Dương, Ninh Bình.", "Ở Thái Bình, có làng mất hơn một nửa số dân.", "Nghĩa trang Hợp Thiện (Hà Nội) là nơi tưởng niệm."],
  db: [["1942 – 1944", "Bắt nông dân bán thóc giá rẻ, nhổ lúa trồng đay, thầu dầu."], ["Mùa thu 1944", "Bão lụt, mất mùa ở Bắc Bộ."], ["Đông 1944 – 1945", "Rét đậm; người đói kéo về thành phố, chết dọc đường."], ["3 – 5/1945", "Nạn đói đỉnh điểm; dân theo Việt Minh phá kho thóc."], ["Từ 6/1945", "Vụ lúa chiêm và cứu trợ làm nạn đói bớt dần."], ["9/1945", "Chính phủ mới coi “giặc đói” là việc số một, kêu gọi nhịn ăn góp gạo."]],
  sk: [["Nguyên nhân do người", "Trưng thu lúa gạo, dùng gạo làm chất đốt, cấm chở gạo ra Bắc."], ["Nguyên nhân tự nhiên", "Bão, lụt, rét."], ["Hậu quả", "Hàng trăm nghìn đến khoảng hai triệu người chết."]],
  gt: [["Hũ gạo cứu đói", "Chủ tịch Hồ Chí Minh đề nghị cứ mười ngày nhịn ăn một bữa, đem gạo cứu dân nghèo, và làm trước."], ["Trong thơ văn", "Bài “Đói!” của Bàng Bá Lân và truyện “Vợ nhặt” của Kim Lân kể về những ngày này."]],
  yn: "Bi kịch lớn nhất của dân thường Việt Nam trong Chiến tranh thế giới thứ hai và là lý do trực tiếp khiến quần chúng đứng lên tháng 8/1945." },
"cach-mang-thang-tam": {
  bc: "Nhật đầu hàng ngày 15/8, quân Đồng minh chưa tới: một khoảng trống quyền lực chỉ vài tuần.",
  nb: ["Giành chính quyền cả nước trong khoảng 15 ngày, ít đổ máu.", "“Thời cơ ngàn năm có một”.", "Kết thúc chế độ quân chủ."],
  sk: [["Lực lượng", "Chính trị là chính (Việt Minh, thanh niên, công nhân), vũ trang hỗ trợ."], ["Đối phương", "Quân Nhật mất tinh thần; chính phủ Trần Trọng Kim không chống lại."], ["Ba thành phố quyết định", "Hà Nội 19/8, Huế 23/8, Sài Gòn 25/8."], ["Vì sao thắng", "Chuẩn bị 15 năm, đúng thời cơ, dân căm phẫn vì nạn đói."]],
  gt: [["Dù phải đốt cháy cả dãy Trường Sơn", "Ở lán Nà Nưa, khi đang ốm nặng, Hồ Chí Minh nói đại ý: dù hy sinh tới đâu, dù phải đốt cháy cả dãy Trường Sơn cũng kiên quyết giành cho được độc lập."], ["Cuộc mít tinh bị “đổi chủ”", "Ngày 17/8, công chức Hà Nội mít tinh ủng hộ chính phủ Trần Trọng Kim; người của Việt Minh lên giành diễn đàn, thả cờ đỏ sao vàng từ Nhà hát Lớn."]] },
"khang-chien-chong-phap": {
  bc: "Nước mới độc lập đã phải đối phó quân Tưởng ở miền Bắc, quân Pháp ở miền Nam, giặc đói và giặc dốt.",
  nb: ["Chín năm: từ gậy tầm vông tới đại bác.", "Ba giai đoạn: cầm cự, giằng co, phản công.", "Từ 1950 Pháp dựa vào tiền Mỹ, ta nhận viện trợ Trung Quốc, Liên Xô."],
  sk: [["Đường lối", "Toàn dân, toàn diện, lâu dài, tự lực cánh sinh."], ["Các chiến dịch mốc", "Việt Bắc 1947, Biên giới 1950, Hòa Bình 1951 – 1952, Tây Bắc 1952, Điện Biên Phủ 1954."], ["Phía Pháp", "Bảy tổng chỉ huy lần lượt thay nhau, trong đó có De Lattre, Salan, Navarre."], ["Vì sao thắng", "Dân góp người góp gạo; Pháp chia quân giữ đất, càng giữ rộng càng mỏng."]],
  gt: [["Lời kêu gọi 19/12/1946", "“Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”"], ["Châu chấu đá voi", "“Nay tuy châu chấu đấu voi, / Nhưng mai voi sẽ bị lòi ruột ra.” là câu ca được Hồ Chí Minh nhắc lại năm 1951."]] },
"viet-bac-1947": {
  bc: "Sau Hà Nội, chính phủ rút lên núi rừng Việt Bắc. Pháp muốn bắt trọn cơ quan đầu não trước mùa đông.",
  nb: ["75 ngày đêm.", "Chiến dịch phản công lớn đầu tiên của quân đội trẻ.", "Ta loại khoảng 6.000 quân địch theo số liệu Việt Nam."],
  sk: [["Phía Pháp", "Tướng Salan; dù chụp xuống Bắc Kạn, hai gọng kìm đường số 4 và sông Lô."], ["Phía ta", "Các đại đội độc lập, tiểu đoàn tập trung, dân quân."], ["Cách đánh", "Bẻ gãy từng gọng kìm: sông Lô, đường số 4, đường số 3."], ["Kết quả", "Pháp phải chuyển sang đánh lâu dài, “dùng người Việt đánh người Việt”."]],
  gt: [["Suýt bị bắt", "Quân dù rơi xuống Bắc Kạn đúng lúc nhiều cơ quan đang ở gần. Cụ Nguyễn Văn Tố, Bộ trưởng, bị bắt và sát hại."], ["Trường ca Sông Lô", "Văn Cao viết bản trường ca sau chiến thắng này."]],
  yn: "Bảo toàn cơ quan đầu não, chứng minh kháng chiến lâu dài là có thể." },
"bien-gioi-1950": {
  bc: "Cách mạng Trung Quốc thắng lợi năm 1949. Chỉ cần mở được biên giới là nhận được viện trợ.",
  nb: ["Lần đầu ta chủ động mở chiến dịch lớn.", "Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận.", "Đường số 4 được lính Pháp gọi là “con đường chết”."],
  sk: [["Phía ta", "Khoảng 3 vạn quân, Võ Nguyên Giáp chỉ huy, có cố vấn Trần Canh."], ["Phía Pháp", "Tướng Carpentier; hai binh đoàn Lepage và Charton."], ["Cách đánh", "Không đánh Cao Bằng ngay mà đánh Đông Khê, chờ viện binh ra khỏi công sự."], ["Kết quả", "Loại hơn 8.000 quân, khai thông 750 km biên giới, thủng hành lang Đông – Tây."]],
  gt: [["La Văn Cầu", "Bị thương nát cánh tay ở Đông Khê, anh nhờ đồng đội chặt đứt cho khỏi vướng rồi ôm bộc phá xông lên."], ["Chống gậy lên non", "Trên đài quan sát, Hồ Chí Minh làm bài thơ mở đầu bằng ý “chống gậy lên non xem trận địa”."]],
  yn: "Giành quyền chủ động chiến lược ở chiến trường chính Bắc Bộ." },
"dien-bien-phu": {
  bc: "Tướng Navarre muốn 18 tháng xoay chuyển thế trận. Điện Biên Phủ được dựng làm “con nhím”, mời quân ta tới đánh.",
  nb: ["56 ngày đêm.", "Hơn 26 vạn dân công, hàng vạn xe đạp thồ.", "49 cứ điểm, ba phân khu."],
  sk: [["Phía ta", "Bốn đại đoàn bộ binh và đại đoàn công pháo 351, khoảng 5 vạn quân."], ["Phía Pháp", "De Castries, hơn 16.000 quân, 2 sân bay, xe tăng, pháo 155 mm."], ["Cách đánh", "Đào hàng trăm km chiến hào siết dần, pháo giấu trong hầm núi, cắt sân bay."], ["Vì sao thắng", "Quyết định “đánh chắc”; kéo được pháo lên núi; hậu cần khổng lồ."], ["Tổn thất", "Phía ta cũng hy sinh hàng nghìn người, đợt 2 ác liệt nhất."]],
  gt: [["Ba người anh hùng", "Phan Đình Giót lấp lỗ châu mai, Tô Vĩnh Diện lấy thân chèn pháo, Bế Văn Đàn lấy vai làm giá súng."], ["Piroth", "Chỉ huy pháo binh Pháp Piroth từng khoe pháo ta bắn không quá ba phát sẽ bị diệt; sau đợt 1 ông tự sát bằng lựu đạn."], ["Thơ Tố Hữu", "“Năm mươi sáu ngày đêm khoét núi, ngủ hầm, mưa dầm, cơm vắt.”"]] },
"hiep-dinh-geneve": {
  bc: "Các nước lớn muốn hạ nhiệt sau chiến tranh Triều Tiên. Điện Biên Phủ thất thủ đúng một ngày trước phiên họp Đông Dương.",
  nb: ["Lần đầu nước ta dự hội nghị quốc tế nhiều bên lớn.", "75 ngày thương lượng, ranh giới là điều gay go nhất.", "300 ngày để hai bên chuyển quân."],
  sk: [["Trưởng đoàn", "Phạm Văn Đồng (Việt Nam Dân chủ Cộng hòa), Mendès France (Pháp), Chu Ân Lai, Molotov, Eden."], ["Tranh cãi về vĩ tuyến", "Ta đề nghị vĩ tuyến 13 rồi 16, Pháp đòi 18; chốt ở 17."], ["Được", "Pháp rút, miền Bắc hòa bình, độc lập được công nhận."], ["Chưa được", "Đất nước chia đôi tạm thời, tổng tuyển cử không diễn ra."]],
  gt: [["Đồng hồ dừng lại", "Hạn cuối là 24 giờ ngày 20/7. Đồng hồ được cho dừng lại, văn bản thực ra ký vào rạng sáng 21/7."], ["Hai dòng người", "Khoảng 800 nghìn đến gần một triệu người đi vào Nam; hơn một trăm nghìn người tập kết ra Bắc."]] },
"khang-chien-chong-my": {
  bc: "Tổng tuyển cử không diễn ra, đất nước chia hai trong Chiến tranh Lạnh. Mỹ coi miền Nam là tiền đồn chống cộng.",
  nb: ["21 năm, qua 5 đời tổng thống Mỹ.", "Bốn chiến lược Mỹ: Đơn phương, Đặc biệt, Cục bộ, Việt Nam hóa.", "Lúc đông nhất có hơn 54 vạn quân Mỹ (1969)."],
  sk: [["1954 – 1960", "“Chiến tranh đơn phương”: tố cộng, diệt cộng → Đồng khởi."], ["1961 – 1965", "“Chiến tranh đặc biệt”: cố vấn Mỹ, trực thăng, ấp chiến lược → Ấp Bắc, Bình Giã."], ["1965 – 1968", "“Chiến tranh cục bộ”: quân Mỹ tìm diệt → Vạn Tường, Mậu Thân."], ["1969 – 1973", "“Việt Nam hóa chiến tranh” → 1972, Hiệp định Paris."], ["Tổn thất", "Hàng triệu người Việt ở cả hai miền chết; hơn 58.000 lính Mỹ tử trận; hậu quả bom mìn, chất độc còn tới nay."]],
  gt: [["Lời dặn năm 1966", "“Không có gì quý hơn độc lập, tự do.”"], ["Hai câu thơ chúc Tết 1969", "“Vì độc lập, vì tự do, / Đánh cho Mỹ cút, đánh cho ngụy nhào.”"]],
  note: "Cuộc chiến có nhiều tên gọi: Kháng chiến chống Mỹ, cứu nước ở Việt Nam; Chiến tranh Việt Nam ở nước ngoài. Con số thương vong khác nhau giữa các nguồn." },
"dong-khoi": {
  bc: "Luật 10/59 cho xử tử hình tại chỗ. Cơ sở cách mạng miền Nam mất phần lớn cán bộ.",
  nb: ["Chuyển từ giữ gìn lực lượng sang tiến công.", "“Ba mũi giáp công”: chính trị, quân sự, vận động binh lính.", "Khẩu hiệu “Một tấc không đi, một ly không rời”."],
  sk: [["Nơi mở đầu", "Ba xã điểm Định Thủy, Phước Hiệp, Bình Khánh (Mỏ Cày)."], ["Vũ khí", "Gậy, dao, súng giả bằng bập dừa, tiếng trống mõ."], ["Đội quân tóc dài", "Phụ nữ bế con, chèo thuyền lên quận đấu tranh trực diện."], ["Kết quả", "Hàng trăm xã thoát khỏi quyền kiểm soát của Sài Gòn; Mặt trận ra đời 20/12/1960."]],
  gt: [["Súng trời Bến Tre", "Người dân đốt ống lói bằng khí đá nổ to như súng, làm đồn địch tưởng có đại quân."]],
  yn: "Làm phá sản “chiến tranh đơn phương”, mở ra thế tiến công của cách mạng miền Nam." },
"mau-than-1968": {
  bc: "Mỹ có nửa triệu quân và luôn nói sắp thắng. Năm 1968 lại là năm bầu cử tổng thống Mỹ.",
  nb: ["Đánh cùng lúc hàng chục tỉnh thành ngay trong ngày Tết.", "Thắng về chính trị, trả giá rất đắt về quân sự.", "Người dân thường chịu mất mát lớn, nhất là ở Huế."],
  sk: [["Phía Giải phóng", "Dùng biệt động đánh thẳng vào các mục tiêu đầu não, hy vọng dân nổi dậy theo."], ["Phía Mỹ và Sài Gòn", "Bị bất ngờ nhưng giành lại các đô thị sau vài ngày; Huế mất 25 ngày."], ["Vì sao không giữ được", "Lực lượng mỏng, đợt nổi dậy không như dự kiến, lộ cơ sở, đánh tiếp đợt 2, 3 khi đã hết bất ngờ."], ["Hệ quả", "Dư luận Mỹ đổi chiều; Johnson bỏ tranh cử; hòa đàm Paris."]],
  gt: [["Thơ chúc Tết làm hiệu lệnh", "“Xuân này hơn hẳn mấy xuân qua, / Thắng trận tin vui khắp nước nhà. / Nam Bắc thi đua đánh giặc Mỹ, / Tiến lên! Toàn thắng ắt về ta!”"], ["Cronkite đổi ý", "Người dẫn chương trình nổi tiếng nhất nước Mỹ, Walter Cronkite, nói cuộc chiến đang bế tắc. Nhiều người Mỹ từ đó hết tin vào chiến thắng."], ["Lệch một ngày Tết", "Do hai miền dùng lịch khác nhau, một số tỉnh miền Trung nổ súng sớm một ngày."]] },
"dien-bien-phu-tren-khong": {
  bc: "Thỏa thuận tháng 10/1972 bị phía Mỹ và Sài Gòn đòi sửa. Nixon vừa tái cử, muốn ép ký bằng bom.",
  nb: ["12 ngày đêm cuối năm 1972.", "Cuộc ném bom bằng B-52 lớn nhất từ sau Thế chiến II.", "Lần đầu nhiều B-52 bị bắn rơi trong thời gian ngắn."],
  sk: [["Phía Mỹ", "Khoảng 200 B-52, khoảng 700 lần chiếc, cùng hàng nghìn lần chiếc máy bay chiến thuật (Linebacker II)."], ["Phía ta", "Tên lửa SAM-2, MiG-21, cao xạ; ra đa “vạch nhiễu tìm thù”."], ["Cách đánh", "Đã nghiên cứu cách đánh B-52 từ nhiều năm; giữ tên lửa cho B-52."], ["Tổn thất dân thường", "Từ khoảng 1.600 đến hơn 2.300 người chết, tùy nguồn; riêng Khâm Thiên gần 300 người trong đêm 26/12."], ["Kết quả", "Mỹ trở lại bàn đàm phán, ký Hiệp định ngày 27/1/1973."]],
  gt: [["Lời tiên đoán", "Theo hồi ức tướng Phùng Thế Tài, Hồ Chí Minh nói từ 1967: Mỹ chỉ chịu thua sau khi thua trên bầu trời Hà Nội."], ["Hồ Hữu Tiệp", "Một mảnh B-52 rơi xuống hồ nhỏ ở làng Ngọc Hà, nay vẫn còn giữa khu dân cư."]],
  yn: "Buộc Mỹ ký Hiệp định Paris, tạo bước ngoặt để đi tới thống nhất." },
"hiep-dinh-paris": {
  bc: "Mậu Thân làm Mỹ tìm lối ra. Hai bên vừa đánh vừa đàm suốt gần năm năm.",
  nb: ["Cuộc đàm phán dài nhất: hơn 200 phiên công khai, hàng chục cuộc gặp riêng.", "Nguyễn Thị Bình là người phụ nữ duy nhất ký.", "9 chương, 23 điều."],
  sk: [["Bốn bên", "Việt Nam Dân chủ Cộng hòa, Mỹ, Việt Nam Cộng hòa, Chính phủ Cách mạng lâm thời."], ["Nút thắt", "Quân miền Bắc có phải rút không, chính quyền Sài Gòn có tồn tại không."], ["Điểm chính", "Mỹ rút hết trong 60 ngày, trao trả tù binh, ngừng bắn tại chỗ."], ["Hạn chế", "Không quy định rõ quân miền Bắc; cả hai phía tố nhau vi phạm, chiến sự tiếp tục."]],
  gt: [["Cãi nhau về cái bàn", "Các bên tranh luận hơn hai tháng về hình dạng bàn họp, cuối cùng chọn bàn tròn lớn kèm hai bàn nhỏ."], ["Đánh cho Mỹ cút", "Ta gọi giai đoạn này là “đánh cho Mỹ cút”, để sau đó “đánh cho ngụy nhào”."]] },
"giai-phong-mien-nam": {
  bc: "Mỹ đã rút, viện trợ cho Sài Gòn bị cắt giảm. Phước Long mất tháng 1/1975 mà Mỹ không can thiệp.",
  nb: ["55 ngày đêm, ba chiến dịch: Tây Nguyên, Huế – Đà Nẵng, Hồ Chí Minh.", "Kế hoạch hai năm rút còn hai tháng.", "Năm cánh quân cùng vào Sài Gòn."],
  sk: [["Phía ta", "Văn Tiến Dũng, Phạm Hùng, Lê Đức Thọ, Trần Văn Trà, Lê Trọng Tấn; 5 quân đoàn."], ["Phía Sài Gòn", "Khoảng một triệu quân trên giấy, thiếu nhiên liệu, đạn, mất tinh thần."], ["Đòn điểm huyệt", "Nghi binh ở Pleiku, Kon Tum rồi đánh bất ngờ Buôn Ma Thuột."], ["Vì sao nhanh", "Lệnh rút Tây Nguyên gây hoảng loạn dây chuyền; ta chớp thời cơ."]],
  gt: [["Hai xe tăng", "Xe 843 húc cổng phụ bị mắc lại, xe 390 húc đổ cổng chính. Bùi Quang Thận cắm cờ lên nóc Dinh lúc 11 giờ 30."], ["Trường Sa cùng tháng", "Từ 14 đến 29/4, Hải quân bí mật giải phóng các đảo ở Trường Sa do quân đội Sài Gòn đóng giữ."]] },
"chien-tranh-bien-gioi": {
  bc: "Trung Quốc và Liên Xô đối đầu; Khmer Đỏ được Trung Quốc ủng hộ, còn Việt Nam ký hiệp ước với Liên Xô tháng 11/1978.",
  nb: ["Hai mặt trận cùng lúc, sau 1975 chưa đầy bốn năm.", "Hơn 3.000 dân thường bị giết ở Ba Chúc.", "Vị Xuyên được gọi là “lò vôi thế kỷ”."],
  sk: [["Tây Nam", "Phản công từ 23/12/1978, giải phóng Phnom Penh 7/1/1979, sau đó ở lại 10 năm."], ["Phía Bắc", "Khoảng 60 vạn quân Trung Quốc được huy động theo số liệu Việt Nam; đánh vào 6 tỉnh biên giới."], ["Ai giữ biên giới", "Chủ yếu là bộ đội địa phương, công an vũ trang và dân quân; chủ lực đang ở Campuchia."], ["Hệ quả", "Bị cấm vận, cô lập hơn 10 năm; bình thường hóa với Trung Quốc năm 1991."]],
  gt: [["Sống bám đá, chết hóa đá", "Câu khắc trên báng súng của liệt sĩ Nguyễn Viết Ninh ở Vị Xuyên: “Sống bám đá, chết hóa đá, thành bất tử.”"], ["Pháo đài Đồng Đăng", "Nhiều chiến sĩ và người dân cố thủ trong pháo đài cũ đến những ngày cuối."]],
  note: "Số quân và thương vong của các bên được công bố rất khác nhau." },
"doi-moi": {
  bc: "Lạm phát năm 1986 lên tới khoảng 775%. Viện trợ Liên Xô giảm, dân xếp hàng tem phiếu, có nơi đói giáp hạt.",
  nb: ["Từ kế hoạch hóa sang kinh tế nhiều thành phần.", "Ba chương trình: lương thực, hàng tiêu dùng, hàng xuất khẩu.", "“Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật.”"],
  sk: [["Người mở đường", "Kim Ngọc (khoán hộ 1966), Hải Phòng, Long An, TP Hồ Chí Minh với các vụ “xé rào”."], ["Người quyết", "Trường Chinh chuẩn bị, Nguyễn Văn Linh lãnh đạo thực hiện."], ["Ba cú hích", "Khoán 10, bỏ hai giá, Luật Đầu tư nước ngoài."], ["Kết quả", "Từ nhập gạo thành nước xuất khẩu hàng đầu; tỷ lệ nghèo giảm mạnh."], ["Còn vướng", "Tham nhũng, chênh lệch giàu nghèo, môi trường."]],
  gt: [["Cởi trói", "Dân gọi nôm na các chính sách ấy là “cởi trói”: ai cũng được làm ăn."], ["Mua như cướp, bán như cho", "Câu nói thời bao cấp về giá thu mua của nhà nước, lý do phải bỏ hai giá."]] }
};
for (const id in T) SU.extra[id] = Object.assign(SU.extra[id] || {}, T[id]); })();
