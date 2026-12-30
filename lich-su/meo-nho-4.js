/* Mẹo ghi nhớ — đợt 4: các sự kiện lớn. PAO dùng linh hoạt:
   tr: một câu chuyện liền mạch, [[NN|chữ]] là chỗ số NN ẩn trong cảnh.
   so: [mốc, NN, chỗ ẩn trong chuyện, phần mượn: P người · A hành động · O đồ vật] */
(() => { const M = {
"hai-ba-trung": {
  tr: "Nợ nước thù nhà, Trưng Trắc tung cả [[40|bộ bài tây]] lên trời: mỗi lá bài rơi xuống hóa một nữ binh cưỡi voi. Lá bài nào cũng bốc cháy thành [[65|con ngựa lửa]], phi xuyên qua 65 cánh cổng thành. Ba năm sau Mã Viện tới. Sương dày như tấm màn ảo thuật, quân Hán [[43|đi xuyên qua tường]] lũy Cấm Khê. Màn mở ra: voi còn đó, Hai Bà đã hóa thành dòng sông Hát.",
  so: [["Năm 40: dấy binh", "40", "Bộ bài tung lên trời hóa nữ binh.", "O"], ["65 thành", "65", "Ngựa lửa phi qua 65 cổng.", "O"], ["Năm 43: thất bại", "43", "Quân Hán đi xuyên tường trong màn sương.", "A"]] },
"ngo-quyen": {
  tr: "Dương Đình Nghệ ngã xuống, bên cạnh còn [[37|điếu xì gà]] cháy dở của kẻ phản chủ Kiều Công Tiễn. Ngô Quyền lần theo khói thuốc mà trừ kẻ ấy. Rồi ông vung [[38|chiếc búa thần Sấm]]: mỗi nhát, một cây cọc bịt sắt cắm phập xuống đáy sông. Nước rút, thuyền Hoằng Tháo mắc cạn như cá trên thớt. Xuân sau, [[39|một cú đá]] mở tung cổng Cổ Loa, vua lên ngôi. Vài năm sau vua ngả lưng xuống [[44|chiếc nệm]], ngủ mãi, và mười hai sứ quân thức dậy.",
  so: [["937: Kiều Công Tiễn làm phản", "37", "Điếu xì gà tố cáo kẻ phản chủ.", "O"], ["938: Bạch Đằng", "38", "Búa thần đóng cọc xuống sông.", "O"], ["939: xưng vương", "39", "Cú đá mở cổng Cổ Loa.", "A"], ["944: vua mất", "44", "Chiếc nệm vua ngủ mãi.", "O"]] },
"ly-thuong-kiet": {
  tr: "Không ngồi chờ giặc, Lý Thường Kiệt [[75|trải tấm bản đồ]] rồi châm lửa vào ba cái tên Khâm, Liêm, Ung: giấy cháy tới đâu, kho lương Tống cháy tới đó. Giặc nổi giận kéo sang. Sông Như Nguyệt bỗng dựng đứng thành bức tường bạc. Tướng Tống ghé mắt vào [[77|kính thiên văn]] nhìn sang bờ nam, chỉ thấy một vầng trăng khổng lồ đang đọc thơ: Nam quốc sơn hà.",
  so: [["1075: đánh trước", "75", "Trải bản đồ, đốt ba cái tên.", "A"], ["1077: Như Nguyệt", "77", "Soi kính thiên văn thấy trăng (NGUYỆT) đọc thơ.", "O"]] },
"khang-chien-mong-nguyen": {
  tr: "Lần đầu, Thăng Long bỏ trống. Vua Trần ngồi ở Đông Bộ Đầu [[58|thả câu]]; cần cong vút, kéo lên cả đoàn kỵ binh Mông Cổ ướt như chuột. Lần hai, giặc túm được ông già râu bạc [[85|Havelock Ellis]], quát: quân Trần đâu? Ông há miệng chỉ vào HÀM: ở Hàm Tử, đúng chỗ các ông vừa nuốt vào. Giặc hóc xương từ đó. Lần ba, dòng Bạch Đằng giơ chân như đô vật, [[88|giáng một đòn]] từ trên cao: cả đoàn thuyền úp bụng xuống hàng cọc.",
  so: [["1258: lần thứ nhất", "58", "Vua thả câu ở Đông Bộ Đầu.", "A"], ["1285: lần thứ hai", "85", "Havelock Ellis há miệng chỉ vào hàm (Hàm Tử).", "P"], ["1288: lần thứ ba", "88", "Dòng sông giáng đòn đô vật lên thuyền giặc.", "A"]] },
"khoi-nghia-lam-son": {
  tr: "Đói lả trên núi Chí Linh, Lê Lợi nhìn xa thấy Nghệ An trải ra như [[24|tấm váy trắng]] phơi giữa đồng. Nguyễn Chích bảo: đất trống đấy, vào đó mà lớn lên. Hai năm sau quân ra Bắc, giậm chân theo [[26|nhịp “Baby One More Time”]]: giậm một lần, đất ĐỘNG ở Tốt; giậm lần nữa, đất ĐỘNG ở Chúc. Thêm một năm, ải Chi Lăng hiện ra như [[27|ô cửa sổ máy tính]]. Liễu Thăng thò đầu qua xem, cửa sổ sập, màn hình tắt phụt.",
  so: [["1424: vào Nghệ An", "24", "Tấm váy trắng trải giữa đồng.", "O"], ["1426: Tốt Động, Chúc Động", "26", "Giậm nhịp hai lần, đất động hai nơi.", "A"], ["1427: Chi Lăng", "27", "Ô cửa sổ Windows sập xuống.", "O"]] },
"cach-mang-thang-tam": {
  tr: "Nhật đầu hàng, đất nước như thùng [[19|thuốc nổ]] chờ mồi lửa. Ngày 19, ngòi cháy ở Nhà hát Lớn Hà Nội, nổ bung ra một rừng cờ đỏ. Mảnh cờ bay vào Huế, vướng lên [[23|chiếc váy xanh]] của sông Hương, cả dòng sông đổi sang màu đỏ. Hai hôm sau, đường phố Sài Gòn hóa [[25|phím đàn]]: triệu bước chân giẫm lên vang thành hành khúc. Ngày 30, ở Ngọ Môn, ấn vàng của vua bay một đường cong, [[30|lọt rổ]]: hết thời quân chủ.",
  so: [["19/8: Hà Nội", "19", "Thùng thuốc nổ bung ra cờ đỏ.", "O"], ["23/8: Huế", "23", "Váy xanh của sông Hương nhuộm đỏ.", "O"], ["25/8: Sài Gòn", "25", "Đường phố thành phím đàn.", "O"], ["30/8: Bảo Đại thoái vị", "30", "Ấn vàng bay lọt rổ.", "A"]] },
"dien-bien-phu": {
  tr: "Lòng chảo là [[54|chiếc ghế sofa]] khổng lồ, De Castries ngả lưng, chân gác lên 49 cái gối là 49 cứ điểm. Chiều 13/3, mấy [[13|chai rượu]] trên kệ bỗng rung lanh canh: pháo ở trên núi! Từ đó mỗi ngày một người lính chụp [[56|một bức ảnh]] con hào, bức nào hào cũng gần chiếc ghế hơn. Đến bức thứ 56, con hào chui lên ngay dưới sofa, bộc phá đồi A1 hất tung tất cả, và lá cờ cắm vào chỗ ngồi còn ấm.",
  so: [["Năm 1954", "54", "Lòng chảo là chiếc sofa.", "O"], ["13/3: mở màn", "13", "Chai rượu rung vì pháo.", "O"], ["56 ngày đêm", "56", "56 bức ảnh con hào.", "O"]] },
"hiep-dinh-geneve": {
  tr: "Chín đoàn chen nhau trên [[54|một chiếc sofa]] chật cứng. Ngồi không vừa, họ rạch đôi ghế. Vết rạch chạy thẳng về Việt Nam thành sông Bến Hải; hai bờ như hai quai của [[17|chiếc cúp]], mỗi bên nắm một quai, đó là vĩ tuyến 17. Họ hẹn hai năm sau ghép lại, trao nhau [[56|bức ảnh]] chụp chung làm tin. Tháng 7/1956 mở ra xem: ảnh trắng xóa, không ai tới.",
  so: [["Năm 1954", "54", "Chiếc sofa bị rạch đôi.", "O"], ["Vĩ tuyến 17", "17", "Chiếc cúp hai quai.", "O"], ["7/1956: không tổng tuyển cử", "56", "Bức ảnh trắng xóa.", "O"]] },
"hiep-dinh-paris": {
  tr: "Quanh chiếc bàn tròn ở Paris không ai chịu nhìn ai, chỉ có [[68|chiếc máy tạo giọng nói]] đều đều đọc suốt gần năm năm. Tháng Chạp 1972, bom B-52 làm điện phụt tắt, máy im bặt. Trong im lặng, một bàn tay đặt [[73|ống nghe]] lên ngực hòa bình: tim còn đập! Bút được đưa ra, chữ ký rơi xuống ngày 27/1. Lính Mỹ có 60 ngày cho [[60|điệu nhảy chia tay]] rồi lên máy bay.",
  so: [["1968: bắt đầu họp", "68", "Máy tạo giọng nói đọc mãi.", "O"], ["1973: ký", "73", "Ống nghe đặt lên ngực hòa bình.", "O"], ["Rút quân trong 60 ngày", "60", "Điệu nhảy chia tay.", "A"]] },
"ba-trieu": {
  ve: ["Núi Nưa voi trắng gầm vang,", "Cưỡi cơn gió mạnh, đạp ngang sóng trào.", "Hai trăm bốn tám năm nào,", "Vàng son áo giáp, xông vào quân Ngô."],
  tr: "Trên núi Nưa, Bà Triệu dạy cả voi học [[48|kung fu]]: con voi trắng một ngà đứng tấn, đất rung ba dặm. Bà vung tay, gió mạnh cuộn thành yên ngựa; bà giậm chân, sóng dữ dâng thành bậc thang. Lục Dận không dám lên, chỉ đứng dưới núi rải tiền, dụ từng người đi xuống. Cuối cùng chỉ còn voi đứng tấn một mình trên núi Tùng, và cơn gió ấy tới nay chưa tắt.",
  so: [["Năm 248", "48", "Voi học kung fu như trong phim Kung Fu Panda.", "O"]],
  lt: [["Triệu – Ngô", "TRIỆU người theo Bà, giặc NGÔ nghê sợ hãi."], ["Lục Dận", "“LỤC túi” lấy tiền ra dụ dỗ."]] },
"ly-nam-de": {
  ve: ["Long Hưng Lý Bí dựng cờ,", "Vạn Xuân tên nước, ước mơ dài lâu.", "Đầm sâu Dạ Trạch đêm thâu,", "Thuyền con Quang Phục trên đầu sóng xô."],
  tr: "Lý Bí tung [[42|cú sút cong vồng]], Tiêu Tư bay vèo qua biên giới. Hai năm sau ông lên ngôi hoàng đế, gối đầu trên [[44|chiếc nệm]] thêu hai chữ Vạn Xuân, mơ nước mình xanh mãi vạn mùa. Trần Bá Tiên theo nước lũ tràn vào, nệm trôi tới đầm Dạ Trạch. Triệu Quang Phục nằm lên nệm làm thuyền, đêm đêm bơi ra cướp trại. Sáu mươi năm sau, tướng Tùy giương [[02|cây cung]], mũi tên xé nệm làm đôi: bông bay trắng trời như buổi cuối xuân.",
  so: [["542: khởi nghĩa", "42", "Cú sút tiễn Tiêu Tư.", "A"], ["544: nước Vạn Xuân", "44", "Chiếc nệm thêu chữ Vạn Xuân.", "O"], ["602: mất nước", "02", "Cung tên xé nệm.", "O"]],
  lt: [["Dạ Trạch", "DẠ là đêm, TRẠCH là đầm: đêm ra đánh từ đầm."], ["Hai họ Lý, một họ Triệu", "Nam Đế → Việt Vương → Phật Tử."]] },
"mai-thuc-loan": {
  ve: ["Hoan Châu gánh vải oằn vai,", "Vua Đen đứng dậy, họ Mai dựng thành.", "Vạn An lũy đất còn xanh,", "Bảy hai hai ấy, lưu danh muôn đời."],
  tr: "Trưa Hoan Châu, đoàn người oằn lưng gánh vải. Một người da đen như than đặt gánh xuống, bóc một quả: bên trong không phải hạt mà là [[22|một quả bom]] nhỏ. Ầm! Vỏ vải đỏ rợp trời, hạt đen bay thẳng vào phủ Tống Bình. Dân reo: Vua Đen! Tướng Đường men bờ biển kéo sang nhặt từng hạt ném đi. Nhưng hạt nào rơi xuống đất Nghệ cũng nảy thành cây.",
  so: [["Năm 722", "22", "Quả bom giấu trong quả vải.", "O"]],
  lt: [["Hắc Đế", "HẮC là đen: hạt vải đen."], ["Số 722", "Hai số 2 cuối như hai đầu quang gánh."]] },
"phung-hung": {
  ve: ["Đường Lâm có bậc anh hào,", "Tay không quật hổ, vây vào Tống Bình.", "Bố là cha, Cái mẹ mình,", "Đại Vương Bố Cái, nghĩa tình nước non."],
  tr: "Con hổ Đường Lâm vồ người rơm, ai ngờ người rơm [[66|đấm trả]]: đó là Phùng Hưng! Tiếng đấm vang tới phủ Tống Bình. Ông kéo quân đến vây, không đánh, chỉ ngồi ăn cơm nắm nhìn vào. Cao Chính Bình sợ đến nhẹ bẫng cả người, chân rời khỏi đất, cứ thế [[91|bay lên Mặt Trăng]] và không về nữa. Phủ trống không, dân ùa vào ôm ông, người gọi Bố, người gọi Cái.",
  so: [["Khoảng 766: khởi nghĩa", "66", "Người rơm đấm hổ.", "A"], ["791: kết thúc", "91", "Cao Chính Bình bay lên Mặt Trăng.", "A"]],
  lt: [["Bố Cái", "BỐ là cha, CÁI là mẹ (như “con dại cái mang”)."]] },
"khuc-thua-du": {
  ve: ["Nhà Đường gió lạnh xiêu xiêu,", "Hồng Châu họ Khúc sớm chiều dựng xây.", "Khoan dung, giản dị từ đây,", "Chín linh năm ấy, trời mây ửng hồng."],
  tr: "Nhà Đường ngủ gật. Khúc Thừa Dụ nhặt [[05|chiếc mũ]] Tiết độ sứ rơi dưới đất, đội lên, bước vào phủ như vào nhà mình; không ai dám hỏi. Con ông là Khúc Hạo dùng gót chân [[07|sút bọ cạp]] lật ngửa cả cuốn sổ thuế, trang sau ghi bốn chữ khoan, giản, an, lạc. Cháu ông mải khoe mũ mới của nhà Lương, quên khóa cửa. Nam Hán bước vào, [[30|ném chiếc mũ]] ra khỏi phủ.",
  so: [["905: tự chủ", "05", "Chiếc mũ nhặt được.", "O"], ["907: Khúc Hạo cải cách", "07", "Cú sút bọ cạp lật sổ thuế.", "A"], ["930: Nam Hán chiếm", "30", "Ném chiếc mũ đi.", "A"]],
  lt: [["Dụ – Hạo – Mỹ", "Ba đời: DỤ được ghế, HẠO cải cách, MỸ mất nước."]] },
"loan-12-su-quan": {
  ve: ["Vua Ngô vừa khuất bóng trời,", "Mười hai ông nổi, mỗi nơi một vùng.", "Cờ lau phất dậy trùng trùng,", "Họ Đinh gom lại, về chung một nhà."],
  tr: "Vua Ngô nằm xuống [[44|chiếc nệm]]. Nệm vừa lún, mười hai cái đồng hồ báo thức cùng réo: mười hai ông choàng dậy, ông nào cũng chụp lên đầu một cái mũ vua. Từ Hoa Lư, cậu bé chăn trâu phất bông lau rồi [[67|phóng lao]] mười hai lượt, mười hai cái mũ rơi. Ông nung chúng thành một chiếc vương miện. Cả nước nín thở, rồi [[68|một giọng nói]] vang khắp núi: Đại Cồ Việt!",
  so: [["944: Ngô Quyền mất", "44", "Chiếc nệm đánh thức 12 ông.", "O"], ["967: dẹp xong", "67", "Phóng lao rụng 12 chiếc mũ.", "A"], ["968: lên ngôi", "68", "Giọng nói vang: Đại Cồ Việt.", "O"]],
  lt: [["12 sứ quân", "Như 12 con giáp giành nhau một cái chuồng."]] },
"hoi-nghi-dien-hong": {
  ve: ["Cam kia bóp nát trong tay,", "Bình Than trẻ nhỏ hẹn ngày xuất quân.", "Diên Hồng tóc bạc vua gần,", "Một lời hô ĐÁNH, muôn dân đồng lòng."],
  tr: "Ở Bình Than, vua cho cậu bé Quốc Toản quả cam rồi bảo về. Cậu tức nghẹn, bóp nát: tia nước cam bắn vọt đi, tắt ngấm [[82|điếu thuốc]] trên môi sứ giặc. Ba năm sau, điện Diên Hồng trắng xóa những chòm râu. Vua hỏi: hòa hay đánh? Cụ [[85|Havelock Ellis]] ngồi lẫn trong đám bô lão cũng vứt sách, đập chiếu cùng mọi người: ĐÁNH! Mái ngói bật tung, bay thẳng lên ải Bắc.",
  so: [["1282: Bình Than", "82", "Nước cam tắt điếu thuốc.", "O"], ["1285: Diên Hồng", "85", "Havelock Ellis lẫn trong đám bô lão.", "P"]],
  lt: [["Bình Than trước, Diên Hồng sau", "THAN đen nhóm trước, rồi mới HỒNG rực."]] },
"bach-dang-1288": {
  ve: ["Triều lên giặc đuổi thuyền ta,", "Triều xuôi cọc nhọn nhô ra đầy sông.", "Lửa bè đỏ rực mênh mông,", "Mười hai tám tám chiến công rạng ngời."],
  tr: "Bà hàng nước bến Rừng rót đầy chén trà, bảo: trà đầy thì nhử, trà vơi thì đánh. Nguyễn Khoái quấn [[88|chiếc khăn]] đô vật lên đầu, ra trước mũi giặc chửi một câu rồi vờ khóc chạy. Ô Mã Nhi tức tối đuổi theo. Bà nhấp một ngụm, sông vơi một thước. Ngụm cuối cùng, rừng cọc mọc lên như răng cá sấu, ngậm chặt sáu trăm thuyền. Người ta vớt Ô Mã Nhi lên, [[09|bộ quân phục]] còn nhỏ nước, đúng ngày 9 tháng 4.",
  so: [["Năm 1288", "88", "Chiếc khăn đô vật của Nguyễn Khoái.", "O"], ["Ngày 9/4", "09", "Bộ quân phục ướt sũng.", "O"]],
  lt: [["Ba lần Bạch Đằng", "938 Ngô Quyền, 981 Lê Hoàn, 1288 Trần Hưng Đạo."]] },
"che-bong-nga": {
  ve: ["Bồng Nga sóng dữ tràn ra,", "Thăng Long mấy bận, xót xa lầu vàng.", "Chín mươi sông Luộc dàn hàng,", "Súng gầm một phát, tan hoang bão bùng."],
  tr: "Một tập [[71|hồ sơ tuyệt mật]] bay về Đồ Bàn, trong ghi một dòng: Thăng Long không khóa cửa. Chế Bồng Nga theo sóng vào, lấy sạch, ra về. Vua Duệ Tông giận dữ kéo quân đi, giương [[77|kính thiên văn]] soi thành Đồ Bàn: trống trơn! Vua hớn hở bước vào, vì kính không soi được quân phục trong bụi. Năm 90, sông Luộc kín thuyền Chiêm giống hệt nhau. Một hàng binh chỉ tay. Hỏa súng [[90|bào]] đúng con thuyền ấy thành vụn gỗ, và bão tắt.",
  so: [["1371: vào Thăng Long", "71", "Hồ sơ mật báo cửa không khóa.", "O"], ["1377: Duệ Tông tử trận", "77", "Kính thiên văn soi thành trống.", "O"], ["1390: Bồng Nga tử trận", "90", "Con thuyền bị bào thành vụn gỗ.", "A"]],
  lt: [["Khát Chân", "Người tướng KHÁT chiến thắng, CHÂN không lùi."]] },
"chi-lang-xuong-giang": {
  ve: ["Chi Lăng cửa Quỷ mù sương,", "Liễu Thăng mất mạng bên đường Mã Yên.", "Xương Giang giặc vỡ triền miên,", "Vương Thông xin hội, bình yên nước nhà."],
  tr: "Ngày nào Liễu Thăng cũng thắng, thắng dễ đến phát chán, vì Trần Lựu cứ đánh là chạy. Ngày 10 tháng 10, hắn bỏ cả đại quân, một mình một ngựa vượt lên núi Mã Yên. Bùn ngậm chặt vó ngựa. Từ vách đá, [[10|một phát bắn tỉa]], và cái đầu kiêu ngạo rơi đúng xuống yên ngựa đá. Mười vạn quân phía sau như [[27|chiếc máy tính]] mất ổ cứng, đứng đơ giữa đồng Xương Giang. Mộc Thạnh ở xa thấy màn hình đen, rút phích cắm chạy về nước.",
  so: [["10/10: chém Liễu Thăng", "10", "Phát bắn tỉa từ vách đá (chỉ là hình ảnh).", "A"], ["Năm 1427", "27", "Đại quân đơ như máy tính hỏng.", "O"]],
  lt: [["Mã Yên", "Yên ngựa: ngựa mất chủ, chỉ còn YÊN."], ["Xương Giang", "Nơi giặc bỏ XƯƠNG bên sông."]] },
"trinh-nguyen": {
  ve: ["Bảy phen Trịnh Nguyễn tranh hùng,", "Sông Gianh rạch nước thành vùng đôi nơi.", "Lũy Thầy chắn núi ngang trời,", "Trăm năm anh Bắc, em thời ở Nam."],
  tr: "Hai nhà thông gia giành nhau một chiếc bánh chưng. Năm 27, họ Trịnh [[27|mở cửa sổ]] ném hòn đá đầu tiên. Họ Nguyễn xây ngay một bức tường, gọi là lũy Thầy. Bảy lần nhảy tường, bảy lần u đầu. Lần cuối, năm 72, họ Trịnh liều [[72|nhảy dù]], gió Quảng Bình thổi ngược, rơi về đúng bờ bắc. Mệt quá, hai nhà lấy sông Gianh làm sợi lạt, cắt đôi chiếc bánh, ăn riêng hơn trăm năm.",
  so: [["1627: đánh lần đầu", "27", "Mở cửa sổ (Windows) ném đá.", "O"], ["1672: lần cuối", "72", "Nhảy dù qua lũy.", "A"]],
  lt: [["7 lần, 45 năm", "Từ 27 đến 72: hai số viết ngược nhau!"], ["Sông Gianh", "GIÀNH nhau mãi nên lấy sông GIANH chia đôi."]] },
"khoi-nghia-tay-son": {
  ve: ["Tây Sơn ba ngọn lửa hồng,", "Đuổi Xiêm, phá Trịnh, non sông một nhà.", "Quang Trung mất sớm, xót xa,", "Anh em chia rẽ, sơn hà đổi ngôi."],
  tr: "Ba anh em mở tập [[71|hồ sơ mật]] ghi kho thóc nhà giàu, đêm đến mang chia cho người nghèo. Nguyễn Nhạc tự chui vào cũi cho khiêng vào thành Quy Nhơn, nửa đêm bẻ cũi, [[78|còng tay]] quân giữ thành, rồi lên ngôi vua. Nguyễn Huệ ra Bắc, cắn chiếc [[86|bánh donut]] và để lại cho chúa Trịnh đúng cái lỗ. Tết 89, ông cưỡi [[89|chiến hạm]] chạy trên cạn, húc tan quân Thanh. Nhưng ba anh em lại xé cờ làm ba. Năm 02, [[02|một mũi tên]] của Nguyễn Ánh xuyên qua cả ba mảnh.",
  so: [["1771: dựng cờ", "71", "Hồ sơ ghi kho thóc nhà giàu.", "O"], ["1778: Nhạc xưng đế", "78", "Còng tay quân giữ thành.", "A"], ["1786: diệt Trịnh", "86", "Chúa Trịnh còn cái lỗ bánh donut.", "O"], ["1789: thắng Thanh", "89", "Chiến hạm chạy trên cạn.", "O"], ["1802: sụp đổ", "02", "Mũi tên xuyên ba mảnh cờ.", "O"]],
  lt: [["Nhạc – Huệ – Lữ", "NHẠC nổi lên, HUỆ nở rộ, LỮ hành phương Nam."]],
  cung: { pal: "tom-cypress-creek", ten: "Cypress Creek (Lạch bách ven hồ)", start: 0, t: "Phong trào Tây Sơn 1771–1802", sc: [
    { l: "Cây cau", y: "1771", s: "O", t: "1771: ba anh em dựng cờ ở Tây Sơn thượng đạo.", h: "Ba buồng cau chín đỏ là ba anh em. Trên thân cau dán tập hồ sơ mật ghi kho thóc nhà giàu.", n: "Buồng cau rụng lăn tới chân cột đèn." },
    { l: "Trụ đèn", y: "", s: "", t: "1773: Nguyễn Nhạc vào cũi, chiếm thành Quy Nhơn.", h: "Cái cũi treo lủng lẳng trên trụ đèn. Đèn tắt, cũi bật tung, cổng thành mở.", n: "Người trong cũi nhảy xuống lối gạch." },
    { l: "Lối gạch cong", y: "1785", s: "P", t: "19/1/1785: thắng quân Xiêm ở Rạch Gầm – Xoài Mút.", h: "Lối gạch cong hóa sông Tiền, xoài chín nổ như bom. Havelock Ellis ôm sách ướt chạy lên bờ.", n: "Nước rút, hiện ra lối vườn." },
    { l: "Lối vườn", y: "1786", s: "O", t: "1786: ra Bắc phù Lê diệt Trịnh.", h: "Dọc lối vườn treo toàn bánh donut. Chúa Trịnh cầm cái lỗ bánh, ngơ ngác.", n: "Mùi bánh bay tới bàn lửa." },
    { l: "Bàn lửa", y: "1789", s: "O", t: "Tết Kỷ Dậu 1789: đại phá quân Thanh.", h: "Trên bàn lửa, chiến hạm lao qua đống tro, quân Thanh nhảy khỏi bàn chạy tán loạn.", n: "Một tàn lửa bay ra bờ hồ, tắt." },
    { l: "Bờ hồ lau", y: "1792", s: "O", t: "1792: vua Quang Trung mất.", h: "Giữa đám lau trắng nổi một chiếc mũ hai sừng không người đội. Mặt hồ lặng im.", n: "Mũ trôi về phía tiếng thác." },
    { l: "Thác đá", y: "1802", s: "O", t: "1802: Nguyễn Ánh thắng, Tây Sơn sụp đổ.", h: "Một mũi tên từ đỉnh thác bắn xuống, xuyên ba mảnh cờ đang trôi.", n: "" }] } },
"rach-gam-xoai-mut": {
  ve: ["Rạch Gầm gầm tiếng đêm thâu,", "Xoài rơi xuống nước, thuyền đâu? Chìm rồi.", "Tám lăm giặc bỏ thây trôi,", "Vua Xiêm khiếp vía đứng ngồi không yên."],
  tr: "Ba trăm thuyền Xiêm xuôi sông Tiền, vừa chèo vừa ngủ. Nguyễn Huệ biến khúc sông thành ống pháo: đầu này Rạch Gầm là nắp, đầu kia Xoài Mút là đáy, ở giữa nhồi [[19|thuốc nổ]], hẹn đúng ngày 19 tháng 1. GẦM một tiếng! Những trái XOÀI nổ tung, dòng sông MÚT sạch thuyền giặc. Trên cù lao, cụ [[85|Havelock Ellis]] vắt cuốn sách ướt, lẩm bẩm: từ nay người Xiêm sợ Tây Sơn như sợ cọp.",
  so: [["Ngày 19/1", "19", "Khúc sông nhồi thuốc nổ.", "O"], ["Năm 1785", "85", "Havelock Ellis vắt sách ướt.", "P"]],
  lt: [["Gầm – Mút", "GẦM lên rồi MÚT sạch."]] },
"phap-xam-luoc": {
  ve: ["Năm mươi tám, súng cửa Hàn,", "Sáu hai mất đất, lệ tràn miền Đông.", "Tám tư đặt bút ký xong,", "Cả non cả nước, trong vòng tay Tây."],
  tr: "Năm 58, tàu Pháp húc vào Đà Nẵng như húc phải [[58|tảng băng]], kẹt cứng năm tháng, đành vòng vào Gia Định. Triều đình vẫn [[62|ngủ mê]] như công chúa trong rừng, tay mơ màng ký mất ba tỉnh miền Đông. Năm 67, [[67|con rồng]] Cửu Long bị lấy nốt khúc đuôi miền Tây, không một tiếng súng. Hai viên tướng Pháp ra Hà Nội, cả hai đều rách như giấy ở Cầu GIẤY. Nhưng năm 84, giữa đêm, [[84|ngọn đèn]] soi bản Patenôtre: chiếc ấn bạc chảy thành một vũng lạnh.",
  so: [["1858: Đà Nẵng", "58", "Tàu Pháp mắc tảng băng.", "O"], ["1862: mất ba tỉnh miền Đông", "62", "Triều đình ngủ mê.", "A"], ["1867: mất ba tỉnh miền Tây", "67", "Con rồng Cửu Long mất đuôi.", "O"], ["1884: Patenôtre", "84", "Ngọn đèn soi hiệp ước.", "O"]],
  lt: [["Chiếc ấn chảy", "Khi ký hiệp ước 1884, chiếc ấn do nhà Thanh ban cho vua Nguyễn bị nấu chảy."], ["62 – 74 – 83 – 84", "Bốn hòa ước: Nhâm Tuất, Giáp Tuất, Quý Mùi, Giáp Thân."]],
  cung: { pal: "tom-pointe-aux-chenes", ten: "Pointe aux Chenes (Mũi sồi ven vịnh)", start: 0, t: "Pháp xâm lược 1858–1884", sc: [
    { l: "Cột đèn sắt", y: "1858", s: "O", t: "1/9/1858: Pháp nổ súng ở Đà Nẵng, bị cầm chân.", h: "Con tàu nhỏ đâm vào chân cột đèn, chân cột là tảng băng lạnh toát. Tàu kẹt cứng.", n: "Tàu lùi lại, vướng vào rêu." },
    { l: "Sồi rủ rêu", y: "1859", s: "", t: "2/1859: chiếm thành Gia Định.", h: "Rêu rủ xuống thành lưới, bắt lấy tòa thành Gia Định bé như tổ chim.", n: "Tổ chim rơi tõm xuống hồ bơi." },
    { l: "Hồ bơi", y: "1862", s: "A", t: "5/6/1862: Hòa ước Nhâm Tuất, mất ba tỉnh miền Đông và Côn Lôn.", h: "Triều đình nằm phao ngủ mê, ba chiếc phao phía đông trôi đi mất.", n: "Phao trôi ra cầu tàu." },
    { l: "Cầu tàu", y: "1867", s: "O", t: "6/1867: mất nốt ba tỉnh miền Tây.", h: "Con rồng chín đầu bị buộc vào cầu tàu, Phan Thanh Giản đứng lặng nhìn.", n: "Dây buộc kéo lên hiên trắng." },
    { l: "Hiên vòm trắng", y: "1873", s: "O", t: "1873: Garnier đánh Hà Nội; Nguyễn Tri Phương mất; Garnier chết ở Cầu Giấy.", h: "Bác sĩ đưa ống nghe, Nguyễn Tri Phương gạt đi, không chịu băng bó. Ngoài hiên, tờ giấy tên Garnier bị xé.", n: "Mảnh giấy bay tới gốc sồi nghiêng." },
    { l: "Sồi nghiêng", y: "1882", s: "O", t: "1882: Rivière chiếm Hà Nội; Hoàng Diệu tuẫn tiết.", h: "Cây sồi nghiêng mình cúi chào. Dưới gốc, điếu thuốc của Rivière vừa cháy hết thì hắn cũng ngã ở Cầu Giấy.", n: "Khói bay vào cửa vòm." },
    { l: "Cửa vòm gỗ", y: "1884", s: "O", t: "1883 – 1884: Harmand rồi Patenôtre, mất quyền độc lập.", h: "Hai tờ giấy đóng chéo lên cửa vòm. Ngọn đèn treo trên cao soi vũng bạc của chiếc ấn chảy.", n: "" }] } },
"khang-chien-nam-ky": {
  ve: ["Gò Công Trương Định đứng đầu,", "Không nghe chiếu chỉ, giữ cầu giữ sông.", "Cỏ Nam còn mọc trên đồng,", "Là còn Trung Trực, còn không chịu hàng."],
  tr: "Trưa Nhật Tảo, một chiếc ghe cưới áp sát tàu Espérance. Chú rể Nguyễn Trung Trực ôm con tàu, [[61|vật ngã]] nó xuống sông như đô vật, lửa đỏ rực trời. Ở Gò Công, lệnh bãi binh của vua gửi tới, Trương Định treo lên cành cây: tờ lệnh [[64|chảy nhão như chiếc đồng hồ]] của Dalí. Giờ của triều đình đã hết, giờ của dân bắt đầu. Ông ngã xuống năm 64. Bốn năm sau, Trung Trực bị chém ở Rạch Giá, nhưng [[68|giọng nói]] vẫn vang lên từ mặt đất: nhổ hết cỏ nước Nam đi đã!",
  so: [["1861: Nhật Tảo", "61", "Vật ngã tàu Espérance.", "A"], ["1864: Trương Định hy sinh", "64", "Tờ lệnh chảy như đồng hồ Dalí.", "O"], ["1868: Kiên Giang", "68", "Giọng nói từ cỏ.", "O"]],
  lt: [["Espérance", "Nghĩa là “Hy vọng”: hy vọng của Pháp cháy trên sông."]] },
"can-vuong": {
  ve: ["Tám lăm súng nổ kinh thành,", "Vua ra Tân Sở, chiếu dành muôn dân.", "Ba Đình, Bãi Sậy xa gần,", "Hương Khê mười một mùa xuân kiên cường."],
  tr: "Đêm kinh thành Huế nổ súng, sách vở bay trắng trời, cụ [[85|Havelock Ellis]] chạy theo nhặt từng trang. Vua Hàm Nghi 14 tuổi bắt được một trang trắng, lên Tân Sở viết hai chữ CẦN VƯƠNG. Trang giấy hóa ba con chim: một con đậu Ba Đình, một con chui Bãi Sậy, một con bay lên Hương Khê. Năm 88, kẻ phản bội bịt mắt vua bằng [[88|chiếc khăn]], đưa vua sang bên kia biển. Con chim Hương Khê vẫn hót, hút nghĩa quân về như [[96|nam châm]], đến năm 96 mới lặng.",
  so: [["1885: chiếu Cần Vương", "85", "Havelock Ellis nhặt trang giấy.", "P"], ["1888: vua bị bắt", "88", "Chiếc khăn bịt mắt.", "O"], ["1896: Hương Khê kết thúc", "96", "Tiếng chim hút như nam châm.", "O"]],
  lt: [["Ba cuộc lớn", "Đình – Sậy – Khê: từ đình làng, qua bãi sậy, vào khe núi."]] },
"yen-the": {
  ve: ["Hùm thiêng Yên Thế giữ rừng,", "Hai lần Pháp phải xin ngừng chiến tranh.", "Ba mươi năm lá rừng xanh,", "Một ba bội phản, tan tành giấc mơ."],
  tr: "Năm 84, giữa rừng tối Yên Thế có người [[84|thắp một ngọn đèn]]. Hùm thiêng Đề Thám nằm canh ngọn đèn ấy. Pháp vào, rừng khép lại; Pháp mệt, xin hòa, lần thứ hai còn khúm núm dâng [[97|một giỏ cam]]. Hùm ăn cam, trồng hạt, dựng làng Phồn Xương. Nhưng ngay sau Tết năm 13, có ba kẻ xách [[13|chai rượu]] đến xin ngủ nhờ. Rượu cạn, đèn tắt, hùm thiêng không dậy nữa.",
  so: [["1884: nổi dậy", "84", "Thắp đèn trong rừng.", "A"], ["1897: hòa lần hai", "97", "Giỏ cam xin hòa.", "O"], ["1913: Đề Thám bị giết", "13", "Chai rượu của kẻ phản.", "O"]],
  lt: [["Nắm rồi Thám", "Đề NẮM nắm trước, Đề THÁM thay sau."]] },
"dong-kinh-nghia-thuc": {
  ve: ["Hàng Đào số bốn trống vang,", "Chữ ta dễ học, cả làng cùng hay.", "Cúp hề, thẳng thắn một tay,", "Trường tan chín tháng, gió lay nghìn nhà."],
  tr: "Số 4 Hàng Đào treo biển: ai vào lớp, xin để búi tóc ngoài cửa. [[07|Cú sút gót]] đầu tiên đá văng búi tó, cú thứ hai đá văng chồng sách tám vế. Búi tó bay qua Hồ Gươm, cả phố cười, đàn bà con gái cũng xách bút đi học. Mùa xuân mở cửa, mùa đông lính Pháp tới khóa. Nhưng búi tó đã bay mất rồi, chẳng ai đi nhặt lại.",
  so: [["Năm 1907", "07", "Cú sút đá văng búi tó.", "A"]],
  lt: [["Tháng 3 → tháng 12", "Chín tháng, như mang thai một thời đại mới."]] },
"thanh-lap-dang": {
  ve: ["Ba dòng suối nhỏ một nơi,", "Cửu Long hợp lại rạng ngời một sông.", "Ba hai ngày ấy nhớ không:", "Ba nhà, hai sách, một lòng dựng xây."],
  tr: "Năm 29, ba nhóm thợ cùng đóng thuyền. Nhóm nào cũng cắm trước mũi thuyền bạn một [[29|tấm biển STOP]], thành ra ba con thuyền đứng im giữa sóng. Đầu năm 30, ở Cửu Long, có người nhổ cả ba tấm biển, ghép lại làm ván cho một con thuyền lớn. Buồm kéo lên, neo vung một đường cong [[30|gọn như bóng vào rổ]]. Trên bàn chỉ còn hai trang giấy: Chánh cương và Sách lược.",
  so: [["1929: ba tổ chức", "29", "Ba tấm biển STOP.", "O"], ["1930: hợp nhất", "30", "Neo thuyền gọn như bóng vào rổ.", "A"]],
  lt: [["Ngày 3/2", "3 tổ chức, 2 văn kiện (Chánh cương, Sách lược vắn tắt)."]] },
"xo-viet-nghe-tinh": {
  ve: ["Nghệ An trống giục liên hồi,", "Nông dân xé thuế, cùng ngồi chia công.", "Hưng Nguyên tháng chín máu hồng,", "Ba mươi đỏ lửa trong lòng quê hương."],
  tr: "Giá thóc rơi, thuế thì không. Tiếng trống đình nổi lên, người làng này [[30|ném]] tiếng trống sang làng kia, làng kia đón lấy rồi ném tiếp, cho tới khi cả Nghệ Tĩnh là một mặt trống. Ngày 12 tháng 9 ở Hưng Nguyên, bụi đường [[12|tô đỏ]] tám nghìn gương mặt. Máy bay tới, hơn hai trăm người nằm lại. Đêm ấy lý trưởng bỏ trốn, dân thắp đuốc, tự chia ruộng, tự mở lớp học chữ.",
  so: [["Năm 1930", "30", "Ném tiếng trống như chuyền bóng.", "A"], ["Ngày 12/9: Hưng Nguyên", "12", "Bụi tô đỏ gương mặt.", "A"]],
  lt: [["Xô viết", "Dân XÔ đổ lý trưởng, tự VIẾT luật làng."]] },
"viet-minh": {
  ve: ["Suối Lê, núi Mác non xanh,", "Việt Minh một ngọn cờ lành gọi dân.", "Bốn tư ba bốn người quân,", "Hai ngày hai trận, vang gần vang xa."],
  tr: "Sau ba mươi năm [[41|đi nhờ]] tàu xe khắp thế giới, một người về tới cột mốc 108, ngồi xuống bàn đá Pác Bó. Tháng 5 ấy, nông dân, thợ, học trò, nhà buôn cùng bước lên một chuyến xe, biển đề hai chữ Việt Minh. Cuối năm 44, trong rừng đại ngàn, 34 chiến sĩ cuộn [[44|nệm lá]] làm ba lô, giả lính vào đồn Phai Khắt, hôm sau vào Nà Ngần: hai đồn mất mà không kịp hiểu vì sao.",
  so: [["1941: lập Việt Minh", "41", "Chuyến xe đi nhờ về nước.", "A"], ["1944: Đội Tuyên truyền Giải phóng quân", "44", "Cuộn nệm làm ba lô.", "O"]],
  lt: [["22/12 và 34", "22 cộng 12 bằng 34 chiến sĩ!"]] },
"nan-doi-1945": {
  ve: ["Bốn lăm Ất Dậu đồng trơ,", "Đay xanh thay lúa, trẻ thơ lả dần.", "Thóc trong kho giặc khóa gần,", "Phá kho cứu đói, người dân vùng lên."],
  tr: "Mùa đông ấy, người làm ra hạt gạo lại không có gạo. Lúa bị nhổ, đay mọc lên; thóc nằm trong kho, ngoài cửa là súng. Trên đường ra thành phố, một cụ già tựa [[45|đôi nạng]], đi vài bước lại dừng, nhường chút cháo cuối cùng cho đứa bé. Sáng ra chỉ còn đôi nạng dựa gốc cây. Dân làng cầm đôi nạng ấy lên, đi phá cửa kho thóc.",
  so: [["Năm 1945", "45", "Đôi nạng dựa gốc cây.", "O"]],
  lt: [["Ất Dậu", "Năm gà mà không còn hạt thóc."]] },
"khang-chien-chong-phap": {
  ve: ["Chín năm kháng chiến trường kỳ,", "Từ trong nhà cháy ra đi núi rừng.", "Năm mươi biên giới tưng bừng,", "Năm tư cờ thắng vang lừng Điện Biên."],
  tr: "Đêm 19/12/1946, đèn Hà Nội phụt tắt. Người lính tự vệ ôm trái nổ [[46|lao như cầu thủ bóng bầu dục]] qua từng bức tường đục thủng. Anh chạy lên Việt Bắc, nghe [[47|tiếng kèn]] giặc hụt hơi trong rừng. Anh đập vỡ [[50|viên đá]] Đông Khê, biên giới mở ra. Chín năm chạy, giày rách, áo vá, cuối cùng anh lao tới lòng chảo và ngồi phịch xuống [[54|chiếc sofa]] của De Castries: tới đích!",
  so: [["1946: toàn quốc kháng chiến", "46", "Lao qua tường như cầu thủ.", "A"], ["1947: Việt Bắc", "47", "Tiếng kèn giặc hụt hơi.", "O"], ["1950: Biên giới", "50", "Đập vỡ viên đá Đông Khê.", "O"], ["1954: Điện Biên Phủ", "54", "Ngồi phịch xuống sofa của tướng giặc.", "O"]],
  lt: [["46 – 47 – 50 – 54", "Lửa Thủ đô, rừng Việt Bắc, núi Biên giới, chảo Điện Biên."]] },
"viet-bac-1947": {
  ve: ["Thu đông bốn bảy rừng sâu,", "Dù rơi, giặc lạc biết đâu mà tìm.", "Sông Lô tàu giặc đắm chìm,", "Bảy lăm ngày ấy, lặng im tháo lui."],
  tr: "Tháng 10 năm 47, lính dù Pháp vừa rơi xuống Bắc Kạn vừa [[47|phồng má thổi kèn]] ăn mừng, tưởng túi áo đã có cả chính phủ. Rừng nuốt mất tiếng kèn. Trên sông Lô, bụi lau nào cũng thò ra một nòng pháo. Trên đường số 4, đèo Bông Lau bay đầy bông trắng và khói xe cháy. Bảy mươi lăm ngày sau, chiếc kèn méo mó thổi được đúng một bài: rút lui.",
  so: [["Năm 1947", "47", "Phồng má thổi kèn từ trên trời xuống.", "A"]],
  lt: [["Ba gọng kìm", "Trời (dù) – đường số 4 – sông Lô: gọng nào cũng gãy."]] },
"bien-gioi-1950": {
  ve: ["Đông Khê đánh trước một đòn,", "Hai đoàn giặc cứu, không còn lối ra.", "Năm mươi mở cửa sơn hà,", "Đường biên thông suốt, nối ta với người."],
  tr: "Đường số 4 là chuỗi hạt đeo cổ của quân Pháp, mỗi đồn là một viên đá quý. Quân ta không giật cả chuỗi, chỉ bóp nát [[50|viên đá]] ở giữa: Đông Khê. Hai viên hai đầu hoảng hốt lăn đi tìm nhau: Lepage từ dưới lên, Charton từ trên xuống. Chúng gặp nhau trong sương Cốc Xá, và cùng rơi xuống vực. Chuỗi đứt, 750 cây số biên giới bật mở như cánh cổng.",
  so: [["Năm 1950", "50", "Bóp nát viên đá Đông Khê.", "O"]],
  lt: [["Đánh điểm, diệt viện", "Đánh một viên, hai viên tự lăn tới."]] },
"dong-khoi": {
  ve: ["Bến Tre trống mõ vang rừng,", "Bập dừa làm súng, giặc dừng bước chân.", "Sáu mươi Đồng khởi toàn dân,", "Đội quân tóc ấy muôn phần hiên ngang."],
  tr: "Đêm Mỏ Cày, các chị các má đội [[60|nón rộng vành]] như đi dự hội, dưới vành nón giấu truyền đơn. Mõ nổi lên, bập dừa bôi đen thành súng, ống lói nổ thành đại bác. Lính trong đồn nhìn ra chỉ thấy tóc: tóc dài như sông, chảy tới đâu, đồn rỗng tới đó. Cuối năm 60, dòng sông tóc ấy tết lại thành một bím: Mặt trận Dân tộc Giải phóng.",
  so: [["Năm 1960", "60", "Nón rộng vành giấu truyền đơn.", "O"]],
  lt: [["17/1 → 20/12", "Đầu năm nổi dậy, cuối năm có Mặt trận."]] },
"mau-than-1968": {
  ve: ["Mậu Thân pháo Tết nổ giòn,", "Huế hai lăm buổi, không còn mùa xuân.", "Khăn tang trắng xóa nhà dân,", "Bên kia người Mỹ đổi dần niềm tin."],
  tr: "Đêm giao thừa, [[68|giọng nói]] trên đài đọc thơ chúc Tết. Pháo Tết chưa dứt, súng đã nổ ở hàng chục đô thị. Ở Huế, chiếc đồng hồ dừng lại 25 ngày; hoa mai rụng, khăn tang trắng. Bên kia đại dương, trong phòng khách một gia đình Mỹ, [[31|tấm khiên]] mang chữ “sắp thắng” rơi khỏi tường, vỡ đôi. Thành phố thì giành lại được, niềm tin thì không.",
  so: [["Năm 1968", "68", "Giọng nói đọc thơ chúc Tết.", "O"], ["Rạng sáng 31/1", "31", "Tấm khiên niềm tin vỡ đôi.", "O"]],
  lt: [["Ba đợt", "Tết – tháng 5 – tháng 8: mỗi đợt yếu dần."]] },
"dien-bien-phu-tren-khong": {
  ve: ["Mười hai đêm trắng Thủ đô,", "Pháo đài bay rớt xuống hồ Ngọc Hà.", "Bảy hai vang khắp gần xa,", "Khâm Thiên tang trắng, lệ nhòa trong mưa."],
  tr: "Gần Noel năm 72, trên trời Hà Nội có những con tàu khổng lồ không chở quà mà chở bom. Trong hầm, người lính ra đa căng mắt lọc từng vệt nhiễu. Một tia lửa vọt lên. Con tàu gãy đôi, chìm vào đêm như [[34|tàu Titanic]], một mảnh rơi xuống hồ Ngọc Hà. Những [[72|chiếc dù]] nở trắng. Phố Khâm Thiên chít khăn tang, sáng hôm sau vẫn đi đào hầm. Đến ngày thứ mười hai, bầu trời trống, chiếc ghế ở Paris lại có người ngồi.",
  so: [["Năm 1972", "72", "Những chiếc dù nở trắng.", "O"], ["34 chiếc B-52 (số liệu Việt Nam)", "34", "B-52 chìm như Titanic.", "O"]],
  lt: [["12 – 12", "12 ngày đêm trong tháng 12."]] },
"giai-phong-mien-nam": {
  ve: ["Buôn Mê một phát trúng tim,", "Huế rồi Đà Nẵng, im lìm tháo lui.", "Ba mươi tháng Bốn reo vui,", "Bảy lăm Nam Bắc ngậm ngùi sum vầy."],
  tr: "Tây Nguyên là [[75|đỉnh Everest]] của miền Nam: ai đứng trên ấy sẽ thấy hết. Tướng Sài Gòn canh sườn Pleiku, còn quân ta đi vòng ra sau. Ngày 10 tháng 3, [[10|một phát bắn tỉa]] trúng tim: Buôn Ma Thuột. Cả đỉnh núi lở. Tuyết lở cuốn phăng Huế, Đà Nẵng, tràn qua Xuân Lộc, thành năm dòng thác đổ về Sài Gòn. Trưa 30 tháng 4, xe tăng húc cổng, lá cờ [[30|bay lên gọn như bóng vào rổ]] trên nóc Dinh Độc Lập.",
  so: [["Năm 1975", "75", "Tây Nguyên là đỉnh Everest.", "O"], ["10/3: Buôn Ma Thuột", "10", "Phát bắn tỉa trúng tim.", "A"], ["30/4", "30", "Lá cờ bay lên như bóng vào rổ.", "A"]],
  lt: [["Từ trên xuống dưới", "Tây Nguyên → Huế → Đà Nẵng → Sài Gòn: tuyết lở từ núi ra biển rồi xuôi Nam."], ["10/3 → 30/4", "Khoảng 55 ngày đêm (tính từ 4/3)."]],
  cung: { pal: "tom-dunsmuir", ten: "Dunsmuir (Nhà thép mái đỏ trên núi)", start: 8, t: "Mùa Xuân 1975", sc: [
    { l: "Tượng bạc", y: "", s: "", t: "1/1975: mất Phước Long, Mỹ không can thiệp.", h: "Tượng bạc đội mũ lính Mỹ bị xô mà vẫn khoanh tay đứng im.", n: "Tượng đổ, lăn vào cánh cửa." },
    { l: "Cửa chấm tròn", y: "10", s: "A", t: "10/3: Buôn Ma Thuột.", h: "Một phát bắn tỉa trúng chấm tròn giữa cửa, hạt cà phê tuôn ra ào ào.", n: "Hạt cà phê lăn tới đèn LOVE." },
    { l: "Đèn LOVE", y: "26", s: "O", t: "26/3: giải phóng Huế.", h: "Đèn LOVE đổi thành chữ HUẾ, bộ đồ bó đỏ trùm lên đèn nên cả phòng đỏ rực.", n: "Ánh đỏ hắt vào máy giặt." },
    { l: "Máy giặt đôi", y: "29", s: "O", t: "29/3: giải phóng Đà Nẵng.", h: "Hai máy giặt quay tít sóng Đà Nẵng, dán biển STOP mà không ai dừng được.", n: "Nước tràn lên thang gác." },
    { l: "Thang gác lửng", y: "21", s: "O", t: "21/4: Xuân Lộc vỡ, Nguyễn Văn Thiệu từ chức.", h: "Cánh cửa thép trên đầu thang bật tung, một chiếc áo choàng đen vội vã xuống thang ra đi.", n: "Vạt áo quét qua nền gạch." },
    { l: "Gạch hoa xanh", y: "30", s: "A", t: "11 giờ 30 ngày 30/4: xe tăng vào Dinh Độc Lập.", h: "Chiếc xe tăng 390 húc vỡ gạch hoa, lá cờ bay lên gọn như bóng vào rổ.", n: "" }] } },
"chien-tranh-bien-gioi": {
  ve: ["Tây Nam giặc đốt xóm làng,", "Đầu năm bảy chín, ta sang cứu người.", "Tháng hai phía Bắc lửa ngời,", "Vị Xuyên đá trắng, một đời không quên."],
  tr: "Cửa sau nhà, một kẻ gieo tang tóc cho chính anh em mình rồi tràn sang Ba Chúc. Cuối năm 78, chủ nhà [[78|còng tay]] hắn, đi thẳng tới Phnom Penh mở cửa ngục: những người gầy như que bước ra ánh sáng. Chưa kịp về ăn Tết trọn, sáng 17 tháng 2 năm 79, cửa trước bị [[79|cây gậy]] nện: cả dãy biên giới phía Bắc cùng rung. Dân quân lấy lưng chèn cửa suốt một tháng. Kẻ kia bỏ về, nhưng đá Vị Xuyên còn nung thành vôi nhiều năm.",
  so: [["1978: phản công Tây Nam", "78", "Còng tay kẻ gieo tang tóc.", "A"], ["1979: biên giới phía Bắc", "79", "Gậy golf nện cửa trước.", "O"]],
  lt: [["7/1 và 17/2", "7 rồi 17: cách nhau khoảng 40 ngày, cửa sau rồi cửa trước."]] },
"doi-moi": {
  ve: ["Xếp hàng tem phiếu trước sau,", "Tám mươi sáu đến, cùng nhau cởi dần.", "Khoán mười ruộng đến tay dân,", "Gạo ra bốn biển, mâm gần mâm xa."],
  tr: "Cả nước xếp hàng mua một chiếc [[86|bánh donut]]; đến lượt mình thì chỉ còn cái lỗ. Cuối năm 86, có người nói to: sao không để ai cũng được làm bánh? Dây trói rơi lả tả. Khoán 10 trao ruộng về từng nhà, bác nông dân buộc [[88|chiếc khăn]] lên đầu, xắn quần, lúa đổ đầy sân. Năm 89, gạo lên [[89|con tàu lớn]] ra khơi bán cho thế giới, còn tem phiếu thì gấp thành thuyền giấy thả theo sau.",
  so: [["1986: Đại hội VI", "86", "Chỉ còn cái lỗ bánh donut.", "O"], ["1988: Khoán 10", "88", "Chiếc khăn buộc đầu.", "O"], ["1989: xuất khẩu gạo, bỏ tem phiếu", "89", "Con tàu chở gạo.", "O"]],
  lt: [["Khoán 100 → Khoán 10", "Số nhỏ đi mà quyền của dân lớn lên (1981 → 1988)."]] },
"khang-chien-chong-my": {
  ve: ["Đơn phương, Đặc biệt qua rồi,", "Sang bài Cục bộ, lại ngồi thở than.", "Việt Nam hóa cũng chẳng an,", "Bảy lăm hết cuộc, giang san một nhà."],
  tr: "Năm 54, một nhát kéo cắt đôi [[54|chiếc sofa]] của cả nhà. Nửa phía Nam, người Mỹ đổi cách ngồi bốn lần. Đầu tiên thuê người ngồi hộ. Rồi cho cố vấn ngồi kèm. Năm 65 sốt ruột, tự nhảy vào trên [[65|lưng ngựa lửa]], đốt cháy cả ghế. Cuối cùng mệt lả, trả ghế: Việt Nam hóa. Năm 73, bác sĩ đặt [[73|ống nghe]] phán: về nhà thôi. Hai năm sau, từ [[75|đỉnh núi]] Tây Nguyên, dải Trường Sơn thành sợi chỉ khâu hai nửa ghế lại.",
  so: [["1954: chia cắt", "54", "Chiếc sofa bị cắt đôi.", "O"], ["1965: Mỹ đổ quân", "65", "Nhảy vào trên ngựa lửa.", "O"], ["1973: Mỹ rút", "73", "Ống nghe bác sĩ.", "O"], ["1975: thống nhất", "75", "Từ đỉnh núi khâu lại.", "O"]],
  lt: [["Bốn chiến lược", "Một mình (Đơn phương) – có thầy (Đặc biệt) – tự đánh (Cục bộ) – giao lại (Việt Nam hóa)."]],
  cung: { pal: "tom-dunsmuir", ten: "Dunsmuir (Nhà thép mái đỏ trên núi)", start: 0, t: "Kháng chiến chống Mỹ 1954–1975", sc: [
    { l: "Vòng xoay", y: "1954", s: "O", t: "1954: đất nước tạm chia hai ở vĩ tuyến 17.", h: "Giữa vòng xoay, một chiếc sofa bị cắt đôi. Xe chỉ được đi một nửa vòng.", n: "Nửa ghế trượt vào cửa gara." },
    { l: "Cửa gara", y: "1960", s: "O", t: "1960: Đồng khởi, Mặt trận Dân tộc Giải phóng ra đời.", h: "Cửa gara cuốn lên, một dòng tóc dài đội nón rộng vành ùa ra, gõ mõ vang trời.", n: "Tiếng mõ lan lên bậc cỏ." },
    { l: "Bậc cỏ", y: "1963", s: "O", t: "1961 – 1965: “Chiến tranh đặc biệt”; Ấp Bắc 1963.", h: "Trên bậc cỏ, chiếc xe tuần lộc chở cố vấn Mỹ bị cỏ quấn chân, trực thăng rơi lộp độp.", n: "Cỏ dẫn tới cây cầu." },
    { l: "Cầu gỗ", y: "1965", s: "O", t: "1965: quân Mỹ đổ bộ Đà Nẵng, “Chiến tranh cục bộ”.", h: "Đoàn ngựa lửa phi qua cầu gỗ, cầu bốc khói.", n: "Ngựa nhảy xuống bồn nước cho nguội." },
    { l: "Bồn sục", y: "1968", s: "O", t: "1968: Tổng tiến công Mậu Thân.", h: "Bồn nước sôi sùng sục đêm giao thừa, một giọng nói đọc thơ chúc Tết từ đáy bồn.", n: "Hơi nước bay tới lò sưởi." },
    { l: "Lò sưởi hiên", y: "1972", s: "O", t: "1972: Quảng Trị và Điện Biên Phủ trên không.", h: "Ống khói lò sưởi phóng tên lửa, từng chiếc dù trắng rơi xuống hiên.", n: "Dù mắc vào tấm buồm." },
    { l: "Buồm che nắng", y: "1973", s: "O", t: "27/1/1973: Hiệp định Paris, Mỹ rút quân.", h: "Bác sĩ đặt ống nghe lên cánh buồm: hết sốt! Lính Mỹ lên buồm về nước.", n: "Gió thổi buồm sang mái che." },
    { l: "Mái che xe", y: "1975", s: "O", t: "1975: Tổng tiến công mùa Xuân, thống nhất.", h: "Trên mái che dựng đỉnh núi tuyết, một chiếc xe tăng cắm cờ trên chóp, hai nửa sofa khâu liền.", n: "" }] } }
};
window.SU = window.SU || {}; SU.meo = SU.meo || {};
for (const id in M) SU.meo[id] = Object.assign(SU.meo[id] || { ve: [], so: [], lt: [] }, M[id]); })();
