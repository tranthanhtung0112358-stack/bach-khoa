/* Mẹo ghi nhớ — đợt 6 trở đi, cách ghi gọn (SU.mnGon):
   #id   v = vè lục bát, câu cách nhau bằng " / "   t = câu chuyện, số viết {mã|cụm từ|P,A hoặc O|mốc}   l = điều cần nhớ = liên tưởng
   Vè và hình ảnh đặt ra để nhớ; mốc phải khớp bài trong data-*.js / world-*.js. */
window.SU = window.SU || {}; SU.meo = SU.meo || {};
SU.mnGon = s => s.trim().split(/\n(?=#)/).forEach(k => {
  const m = { ve: [], so: [], lt: [] }, d = k.split("\n"), id = d[0].slice(1).trim();
  d.slice(1).forEach(x => { const c = x[0], r = x.slice(2).trim();
    if (c === "v") m.ve = r.split(" / ").map((l, i, a) => l + (i === a.length - 1 ? "." : ","));
    if (c === "l") { const i = r.indexOf(" = "); m.lt.push([r.slice(0, i), r.slice(i + 3)]); }
    if (c === "t") m.tr = r.replace(/\{(\d\d)\|([^|{}]+)\|([PAO])\|([^{}]+)\}/g, (_, n, t, p, y) => { m.so.push([y, n, t[0].toUpperCase() + t.slice(1) + ".", p]); return `[[${n}|${t}]]`; }); });
  if (!SU.meo[id]) SU.meo[id] = m;
});
SU.mnGon(`
#van-hoa-son-vi
v Sơn Vi đồi cọ săn mồi / Đá cuội ghè cạnh, người ngồi hái rau
t Trên đồi Lâm Thao, người xưa nhặt hòn cuội, ghè một cái, hai cái, thành dao. Đang ghè thì {23|chiếc váy xanh|O|23.000 năm trước: bắt đầu} ai phơi bay ngang, vướng vào bụi cây. Mãi sau, năm 1968, người ta đào lên, áp hòn cuội vào {68|máy tạo giọng nói|O|Năm 1968: phát hiện}, và hòn đá cất tiếng: "Tôi già nhất đấy."
l SƠN VI = SƠN là núi, VI là vây: người tiền sử vây thú trên đồi núi
#van-hoa-hoa-binh
v Hòa Bình hang đá tối om / Mưa rơi ngoài cửa, trong hòm có rau
t Bà Colani chui vào hang, áo váy dính đầy vỏ ốc. Bà vừa phủi vừa hát, giọng vang như {26|Britney|P|Năm 1926: Colani khảo sát}, dơi bay tán loạn. Sáu năm sau, các học giả kéo tới Hà Nội họp. Một {32|chú chó nhỏ|O|Năm 1932: đặt tên văn hóa Hòa Bình} tha khúc xương đặt giữa bàn, thế là cả phòng đồng thanh gọi tên: Hòa Bình!
l Hang Hòa Bình = Hòa bình thì ở yên một chỗ: người ta bắt đầu biết trồng trọt sơ khai
#van-hoa-bac-son
v Bắc Sơn mài lưỡi rìu trơn / Đá mòn rãnh đẹp còn hơn chữ đề
t Ở vùng núi đá Lạng Sơn có một người không chịu ghè đá nữa mà ngồi mài. Mài đến nỗi hòn đá lõm thành hai rãnh song song như đường ray. Cả hang chê mất thì giờ, cho đến khi rìu của người ấy chặt cây ngọt như chém chuối.
l Dấu Bắc Sơn = Hai rãnh song song trên đá: vết "chữ ký" của người chăm mài
l Hòa Bình → Bắc Sơn = Trước GHÈ, sau MÀI
#luong-ha
v Hai sông ôm một đồng bằng / Chữ in lên đất, luật khằng lên bia
t Giữa hai con sông, người ta viết bằng que sậy lên đất sét ướt. Ai viết sai thì nặn lại, ai kiện nhau thì ra xem cột đá đen của vua Hammurabi: mắt đền mắt, răng đền răng. Vua khoác {92|chiếc mũ hai sừng|O|Năm 1792 TCN: Hammurabi lên ngôi} đứng cạnh cột, hai cái sừng chỉ về hai con sông.
l LƯỠNG HÀ = LƯỠNG là hai, HÀ là sông: Tigris và Euphrates
l Chữ hình nêm = Que sậy ấn xuống như đóng nêm vào đất
#ai-cap
v Sông Nin tặng đất phù sa / Vua xây tháp nhọn làm nhà ngàn năm
t Pharaoh muốn xây nhà ở cho đời sau, nên thợ xếp đá cao tới nỗi mây phải đi vòng. Một người thợ mệt quá úp {60|chiếc mũ rộng vành|O|Khoảng 2560 TCN: Đại kim tự tháp} lên chóp tháp rồi ngủ. Hai nghìn năm trăm năm sau, nữ hoàng Kleopatra nhìn thành Alexandria lần cuối. Rắn bò vào giỏ quả, {30|quả bóng cuối cùng rơi qua rổ|A|Năm 30 TCN: thuộc La Mã}, hết trận: Ai Cập về tay La Mã.
l Ai Cập và sông Nile = Nước lên là đi xây tháp, nước xuống là đi cày
#an-do-co-dai
v Phố xưa thẳng tắp Ấn Hà / Số không ra đấy, Phật Đà cũng sinh
t Thành Harappa có phố thẳng tắp, nhà nào cũng có cống. Ngày kia Alexandros cưỡi ngựa tới bờ sông, gặp đàn voi của vua Porus. Quân lính hoảng, đứng hát lạc giọng như {26|Britney|P|Năm 326 TCN: Alexandros tới sông Hydaspes}, rồi đòi về nhà. Người Ấn ở lại, vẽ một vòng tròn trống rỗng trên cát và gọi nó là số 0.
l Số 0 của Ấn Độ = Tay KHÔNG mà làm nên cả hệ đếm
#van-hoa-phung-nguyen
v Phùng Nguyên trồng lúa bên sông / Gốm hoa, vòng ngọc, chút đồng mới nung
t Bên sông Hồng, một cô gái Phùng Nguyên đeo vòng ngọc, tay nặn gốm. Lò gốm nóng quá, viên đá xanh trong lò chảy ra giọt đỏ óng: đồng! Cả làng xúm lại. Năm 1959, nhà khảo cổ rà {59|chiếc máy đo|O|Năm 1959: khai quật} trên nền đất ấy, kim nhảy bật lên.
l PHÙNG NGUYÊN = Khởi NGUYÊN của thời đồng, mở đường cho Đông Sơn
#trung-hoa-thuong-chu
v Thương bói mai rùa xem trời / Chu phong chư hầu, rối bời chiến tranh
t Vua Thương hơ mai rùa trên lửa, rùa nứt thành chữ. Vua Chu đọc được chữ "đổi", bèn kéo quân tới Mục Dã, ôm {46|quả bóng bầu dục|O|Năm 1046 TCN: Chu thay Thương} chạy thẳng vào cung. Rồi các nước nhỏ cướp bóng của nhau suốt mấy trăm năm. Khổng Tử đi từng nước xin họ ngừng, không ai nghe.
l Thứ tự = Thương → Chu → Xuân Thu → Chiến Quốc: BUÔN (thương) trước, đánh nhau sau
l Giáp cốt = Mai rùa và xương thú là "giấy viết" đầu tiên
#van-hoa-sa-huynh
v Sa Huỳnh cát trắng chôn chum / Khuyên tai hai thú nằm trùm bên trong
t Bãi cát Quảng Ngãi, sóng rút, ló ra một chiếc vung. Rồi hai chiếc, rồi cả một kho chum. Viên quan nghiêm trang mặc {09|bộ quân phục|O|Năm 1909: phát hiện kho chum} đi kiểm hàng, mở nắp ra mới biết: đây là nghĩa địa. Ông lặng lẽ bỏ mũ, đậy nắp lại.
l SA HUỲNH = SA là cát, HUỲNH là vàng: chum nằm trong cát vàng miền Trung
l Ba văn hóa thời kim khí = Bắc Đông Sơn, Trung Sa Huỳnh, Nam Óc Eo (muộn hơn)
#hy-lap-co-dai
v Dân bầu, dân nói, dân nghe / Thầy ngồi hỏi mãi dưới che bóng đền
t Ở Olympia, lực sĩ chạy đua, trên khán đài có người ngậm {76|tẩu thuốc|O|Năm 776 TCN: Thế vận hội đầu tiên} ghi kết quả. Quân Ba Tư kéo sang phá hội. Người lính Marathon chạy một mạch về báo tin thắng, tay cầm {90|chiếc bào gỗ|O|Năm 490 TCN: trận Marathon} vì vội quá vớ nhầm gươm. Athens mừng, họp cả thành ở quảng trường, ai cũng được giơ tay.
l Athens và Sparta = Athens dùng LỜI, Sparta dùng LAO
#van-hoa-dong-son
v Đông Sơn trống đánh vang rền / Lúa đầy đồng Mã, thuyền lên sông Hồng
t Bên sông Mã, một ông câu cá thấy bờ lở, lòi ra lưỡi rìu xanh gỉ. Ông gõ thử: keng! Dưới đất có tiếng trống đáp lại. Năm ấy là 1924, một quý cô mặc {24|chiếc váy trắng|O|Năm 1924: phát hiện} đứng nhìn, thốt lên: "Cả một kho báu!" Trống nối tiếng trống, từ sông Mã ra sông Hồng.
l Đồ đồng Đông Sơn = ĐÔNG Sơn, đồ ĐỒNG, trống ĐỒNG: ba chữ na ná
#van-lang
v Trăm con một bọc nở ra / Con trưởng làm vua, nước nhà Văn Lang
t Bà Âu Cơ mở bọc, trăm đứa trẻ chạy ùa ra. Năm mươi đứa theo cha xuống biển, năm mươi đứa theo mẹ lên núi, đứa lớn ở lại Phong Châu làm vua. Vua chia nước 15 bộ như chia 15 chiếc bánh chưng, rồi truyền ngôi 18 lần.
l 15 bộ, 18 đời = Mười lăm trăng tròn, mười tám tuổi trưởng thành
l Lạc hầu, Lạc tướng = HẦU việc nước là quan văn, TƯỚNG là quan võ
#quoc-hieu
v Văn Lang, Âu Lạc, Vạn Xuân / Cồ Việt, Đại Việt mấy lần đổi tên
t Một ông già khắc dấu ngồi ở cổng nước. Khách đầu tiên đặt hai chữ Vạn Xuân, ngồi {44|ngủ quên trên nệm|A|Năm 544: Vạn Xuân} cả nghìn mùa xuân. Khách sau hét to đến nỗi phải dùng {68|máy tạo giọng nói|O|Năm 968: Đại Cồ Việt} mới đọc hết chữ Đại Cồ Việt. Người thứ ba bỏ bớt chữ Cồ, ngả lưng trên {54|chiếc sofa|O|Năm 1054: Đại Việt} cười: Đại Việt, gọn! Gia Long đến sau cùng, cầm {04|cây rìu|O|Năm 1804: Việt Nam} khắc hai chữ Việt Nam.
l Chuỗi tên nước = Văn – Âu – Vạn – Cồ – Việt – Ngu – Việt – Việt Nam
l Đại NGU = Chữ Ngu ở đây là yên vui, không phải khờ dại
#kinh-do
v Phong Châu xuống ốc Cổ Loa / Hoa Lư ra tới bao la Thăng Long
t Kinh đô là một ông khách hay dọn nhà. Ông ở đồi Phong Châu, chán đồi thì chui vào vỏ ốc Cổ Loa. Ốc chật, ông vào hang núi Hoa Lư. Núi tối, ông {10|bắn một phát|A|Năm 1010: Thăng Long} gọi rồng chở ra Thăng Long. Ông Hồ Quý Ly kéo ông vào thành đá Tây Đô ít năm, cuối cùng ông xuôi xuống Huế nghe ca, rồi lại về Hà Nội.
l Thứ tự kinh đô = Đồi – Ốc – Núi – Rồng – Đá – Sông Hương – Rồng
#lao-tu
v Lão ông cưỡi chú trâu xanh / Năm nghìn chữ để lại thành đạo kinh
t Ông thủ thư già chán cảnh đấu đá, cưỡi trâu đi về phía mặt trời lặn. Lính gác cửa ải chặn lại: "Cụ viết gì đi đã rồi hãy đi." Cụ viết năm nghìn chữ, đưa cho, rồi biến mất trong bụi. Con trâu chẳng vội chút nào.
l VÔ VI = Không làm trái tự nhiên, như nước chảy chỗ trũng
l Lão và Khổng = Lão khuyên BUÔNG, Khổng khuyên GIỮ LỄ
#phat-thich-ca
v Hoàng cung bỏ lại sau lưng / Bồ đề gốc ấy, sáng bừng tâm can
t Đêm yên tĩnh, thái tử hai mươi chín tuổi nhìn vợ con lần cuối. Trước cổng thành có {29|tấm biển dừng lại|O|29 tuổi: xuất gia}, ngựa vẫn bước qua. Sáu năm sau, dưới gốc bồ đề, sao mai mọc, người ngồi mỉm cười: đã hiểu.
l 29 – 35 – 80 = Ra đi, giác ngộ, nhập niết bàn: 29 + 6 năm khổ hạnh = 35, rồi 45 năm giảng đạo
#khong-tu
v Thầy Khổng xe ngựa một mình / Nước nào cũng khách, dân tình khổ thay
t Chiếc xe ngựa cọc cạch chở một ông thầy và mấy chục học trò. Đến nước nào ông cũng giảng về chữ Nhân, chủ nhà khen hay rồi đóng cửa. Ông già đi, chống {79|cây gậy|O|Năm 479 TCN: mất} về nước Lỗ dạy học. Hơn nghìn năm sau, vua Lý Thánh Tông mời ông vào Văn Miếu ngồi, cho đọc lại {70|cuốn sách|O|Năm 1070: Văn Miếu thờ Khổng Tử}.
l Năm chữ của Nho gia = Nhân – Nghĩa – Lễ – Trí – Tín, đếm trên năm ngón tay
#ba-tu
v Ba Tư đất rộng mênh mang / Ngựa trạm nối trạm, thư sang vạn ngày
t Vua Cyrus vào Babylon mà không đốt nhà nào, dân ngạc nhiên đến mức đứng xem như xem {39|cú đá không chạm người|O|Năm 539 TCN: chiếm Babylon}. Cháu chắt ông thì khác, cứ đòi sang đánh Hy Lạp. Thua ở Marathon, thua ở Salamis, rồi Alexandros đuổi tới tận nhà, ném {31|chiếc khiên|O|Năm 331 TCN: Gaugamela} vỡ cả ngai vàng.
l Cyrus – Darius – Xerxes = Người LẬP, người XẾP, người LIỀU
#la-ma-cong-hoa
v Voi leo núi tuyết trắng phau / Thắng luôn ba trận, trận sau lại nhường
t Hannibal dắt voi qua núi tuyết. Voi trượt chân, ngồi bệt trượt xuống Italia như cầu trượt. Quân La Mã thua tan tác ở Cannae, nhưng không chịu hàng. Họ cho Scipio vượt biển, giương {02|cây cung|O|Năm 202 TCN: trận Zama} nhắm đúng nhà Hannibal ở Zama. Năm 146, Carthage chỉ còn là bãi đất trống, có {46|quả bóng|O|Năm 146 TCN: phá Carthage} lăn qua lăn lại.
l Ba lần Punic = Giành đảo – voi qua núi – xóa sổ Carthage
#trong-dong-ngoc-lu
v Đắp đê gặp mặt trời đồng / Mười bốn cánh sáng giữa vòng chim bay
t Dân làng Ngọc Lũ đang đắp đê thì cuốc chạm phải mặt trời. Mặt trời bằng đồng, mười bốn cánh, chim bay quanh. Lũ trẻ trèo lên nhún như {93|ngựa gỗ thể dục|O|Năm 1893: tìm thấy}, trống kêu tùng một tiếng, cả làng quỳ xuống.
l NGỌC LŨ = Viên NGỌC trồi lên khi chống LŨ (đắp đê)
#alexandros
v Tuổi hai mươi đã xưng vương / Mười ba năm ngựa dọc đường viễn chinh
t Chàng trai hai mươi tuổi lên ngôi, bước đi như trên {36|sàn catwalk|O|Năm 336 TCN: lên ngôi}, bước một phát sang châu Á. Mỗi nơi đi qua chàng đặt một thành phố và đặt luôn tên mình. Đến sông Hydaspes, voi chặn đường, lính ngồi xuống không đi nữa. Chàng quay về Babylon, sốt, {23|bỏ lại mọi thứ|A|Năm 323 TCN: mất} khi mới ba mươi hai tuổi.
l Alexandria = Cứ thấy thành phố tên này là biết ông đã đi qua
#a-duc
v Thắng xong máu nhuộm đầy sông / Vua buông gươm xuống, đem lòng khắc bia
t Thắng trận Kalinga, vua Ashoka đi giữa cánh đồng, không nghe tiếng reo, chỉ nghe tiếng khóc. Vua tháo {61|đai vô địch|O|Khoảng 261 TCN: chiến tranh Kalinga} ném xuống sông. Từ đó vua không khắc tên trận đánh lên đá nữa, mà khắc lời khuyên: đừng giết, hãy thương nhau.
l A DỤC = Bỏ tham DỤC chiến tranh, theo đạo pháp
l Cột bốn sư tử = Biểu tượng của Ấn Độ ngày nay lấy từ cột của Ashoka
#au-lac
v Âu – Lạc hai họ một nhà / Nỏ thần lẫy mất, sơn hà cũng rơi
t Người Âu trên núi và người Lạc dưới đồng góp gạo thổi cơm chung, đặt tên nồi cơm là Âu Lạc. Vua có cây nỏ thần, thử bắn {57|quyển sách dày|O|Năm 257 TCN: lên ngôi} thủng cả trăm trang. Chàng rể ở nhờ lấy trộm lẫy nỏ. Lúc giặc tới, vua vịn {79|cây gậy|O|Năm 179 TCN: mất nước} chạy ra biển, sau lưng lông ngỗng trắng đường.
l ÂU LẠC = ÂU Việt + LẠC Việt
#co-loa
v Thành xây như ốc cuộn tròn / Ba vòng hào nước vẫn còn quanh co
t Ban ngày xây, ban đêm thành đổ. Vua hỏi rùa vàng, rùa cười: "Xem con ốc mà xây." Vua thả con ốc xuống đất, nó bò tới đâu đào hào tới đó, xoắn ba vòng. Giặc vào tới vòng hai đã chóng mặt.
l CỔ LOA = LOA là ốc: thành ốc ba vòng
l 8 – 6,5 – 1,6 km = Vòng ngoài tám, vòng giữa sáu rưỡi, vòng trong bé tí
#tan-thuy-hoang
v Sáu nước gộp lại làm chung / Chữ chung, cân cũng một khung một vành
t Doanh Chính xếp sáu nước như sáu cái bát rồi úp thành một chồng, khoác {21|áo choàng đen|O|Năm 221 TCN: thống nhất} tự gọi là Hoàng đế đầu tiên. Ông bắt cả nước viết chung một chữ, đo chung một thước. Ai cãi, sách bị ném vào lửa. Ông lại sai người tìm thuốc trường sinh, nhưng giữa đường đi tuần thì mất. Tiếng {10|phát súng|O|Năm 210 TCN: mất} đầu tiên của khởi nghĩa vang lên năm sau.
l THỦY HOÀNG = THỦY là đầu tiên: hoàng đế đầu tiên, nhưng đời sau chẳng kịp đếm tới ba
#nha-han
v Lưu Bang áo vải lên ngôi / Bốn trăm năm Hán, đất trời mở mang
t Lưu Bang vây Hạng Vũ, bốn bề hát bài ca nước Sở. Hạng Vũ nghe hát rơi nước mắt, buông {02|cây cung|O|Năm 202 TCN: lập nhà Hán}. Nhà Hán dựng lên, vươn tay dài ra khắp nơi. Năm 111, bàn tay ấy cầm {11|vợt tennis|O|Năm 111 TCN: diệt Nam Việt} đập xuống Nam Việt, chia thành chín quận như chín ô sân.
l Người HÁN, chữ HÁN = Đều gọi theo tên triều đại này
#nam-viet
v Triệu Đà nuốt gọn Loa thành / Trăm mười một trước, Hán giành phương Nam
t Triệu Đà gửi con trai sang làm rể, gửi cả nụ cười. Con mang lẫy nỏ về, cha chống {79|cây gậy|O|Khoảng 179 TCN: chiếm Âu Lạc} ung dung bước vào Cổ Loa. Ông sống rất thọ, tới lúc mất thì con cháu yếu dần. Nhà Hán giao bóng một quả thật mạnh, {11|cây vợt|O|Năm 111 TCN: Hán diệt Nam Việt} của Nam Việt gãy đôi.
l 179 và 111 TCN = 179 mất nỏ, 111 ba cây cọc đứng: hơn nghìn năm Bắc thuộc bắt đầu
#con-duong-to-lua
v Lạc đà lắc chuông cát bay / Tơ đi, ngọc lại, tháng ngày nối nhau
t Trương Khiên đi sứ, bị giữ mười năm, trốn được vẫn đi tiếp, vung {38|cây búa|O|Năm 138 TCN: Trương Khiên lên đường} gõ mở từng cánh cửa sa mạc. Sau ông, lạc đà nối đuôi nhau chở lụa. Thầy Huyền Trang đi ngược chiều, gánh kinh. Marco Polo đi qua, mắt tròn xoe như xem {71|hồ sơ tuyệt mật|O|Năm 1271: Marco Polo khởi hành}, về kể chẳng ai tin.
l Tơ lụa trên biển = Tàu ghé Óc Eo, Champa, rồi Hội An, Vân Đồn
#julius-caesar
v Qua sông, xúc xắc đã gieo / Năm năm sau đó dao theo sát người
t Caesar đứng bên suối Rubicon. Luật cấm mang quân qua. Ông lên {49|chiếc xe chiến|O|Năm 49 TCN: vượt Rubicon}, nhắm mắt phóng: "Xúc xắc đã gieo!" Ông thành chủ La Mã, sửa cả lịch. Năm năm sau, ông bước vào Viện Nguyên lão, ngồi xuống như ngồi lên {44|tấm nệm êm|O|Năm 44 TCN: bị ám sát}, không biết quanh mình toàn dao.
l CAESAR → Kaiser, Sa hoàng = Tên một người thành tước hiệu của vua
#de-quoc-la-ma
v Đường nào cũng dẫn về Rôm / Hai trăm năm lặng, rồi chồm bão giông
t Octavianus đổi tên thành Augustus, gõ {27|máy tính|O|Năm 27 TCN: Augustus} tính sổ cả Địa Trung Hải. Roma cháy, người ta cứu lửa bằng {64|bức tranh đồng hồ chảy|O|Năm 64: Roma cháy}. Vesuvius nổ, tro phủ Pompeii, một ông còn nguyên tư thế chống {79|cây gậy|O|Năm 79: Pompeii}. Một đồng tiền vàng La Mã lăn mãi, lăn mãi, tới tận Óc Eo.
l 476 = 4 – 7 – 6: bốn phía đánh vào, Tây La Mã đổ
#kito-giao
v Từ trong hầm mộ bước ra / Ba trăm mười ba, đạo ca rộn ràng
t Ban đầu tín đồ phải họp trong hầm mộ, vẽ hình con cá làm mật hiệu. Vua Nero đổ cho họ tội đốt Roma. Hơn hai trăm năm sau, hoàng đế Constantinus mở nắp hầm, mời họ lên uống {13|chai rượu|O|Năm 313: sắc lệnh Milan} mừng. Rồi các giám mục ngồi quanh {25|cây đàn piano|O|Năm 325: công đồng Nicaea}, chỉnh cho cả đạo hát chung một nốt.
l 313 = Ba – một – ba: đọc xuôi ngược như nhau, cửa mở cả hai phía
#giesu
v Máng rơm sinh đứa trẻ hiền / Dạy người thương cả người ghen ghét mình
t Một người thợ mộc xứ Galilê ngồi trên thuyền kể chuyện hạt cải, chuyện con chiên lạc. Người ta theo ông đông dần. Tổng trấn Pilatus rửa tay, còn đồi Golgotha dựng cây thập giá. Ba mươi mấy năm sống mà cả thế giới lấy đó làm mốc đếm năm.
l Công nguyên = Đếm từ năm được cho là Giê-su sinh; thật ra ông sinh sớm hơn vài năm
#oc-eo
v Óc Eo kênh thẳng ra khơi / Đồng tiền La Mã lạc nơi miệt vườn
t Năm 1944, ông Malleret trải {44|tấm nệm|O|Năm 1944: khai quật} giữa ruộng An Giang nằm nghỉ, lưng cộm một cái. Ông moi lên: đồng tiền vàng có mặt hoàng đế La Mã! Dưới lớp bùn là cả một thành phố cảng, kênh đào thẳng tắp, thuyền Ấn Độ và Trung Hoa từng gặp nhau ở đây.
l ÓC EO = Cảng "EO" thắt giữa hai đường biển Ấn Độ – Trung Hoa
#cham-pa
v Tháp Chăm gạch đỏ rêu phong / Đồ Bàn bảy mốt, gió lồng tượng tiên
t Khu Liên nổi dậy, đội {92|chiếc mũ tướng|O|Năm 192: lập Lâm Ấp} và dựng nước bên biển. Tháp gạch mọc lên, không ai tìm thấy mạch vữa. Vũ nữ đá múa ngàn năm ở Mỹ Sơn. Năm 1471 cổng Đồ Bàn mở toang, người ta tìm thấy {71|một tập hồ sơ|O|Năm 1471: Đồ Bàn thất thủ} ghi lại những điệu múa còn dở.
l Lâm Ấp → Hoàn Vương → Chiêm Thành = Ba tên của cùng một nước Chăm Pa trong sử cũ
#tam-quoc
v Ngụy, Ngô, Thục đứng chân kiềng / Sông Xích lửa cháy, ba miền chia nhau
t Một cái vạc ba chân: chân Ngụy to, chân Ngô ướt, chân Thục gầy. Trên sông Xích Bích, thuyền Tào Tháo xích vào nhau, lửa bén, Tào Tháo ngồi trên {08|chiếc lá cuối cùng|O|Năm 208: Xích Bích} trôi vào bờ. Trong lúc ba nhà đánh nhau, ở Cửu Chân, Bà Triệu cưỡi voi ra trận, bụi bay như {48|trong phim võ thuật|O|Năm 248: Bà Triệu}.
l Vị trí = Ngụy Bắc, Ngô Đông, Thục Tây; nước ta khi ấy thuộc NGÔ
#chau-my
v Vàng đầy một phòng chuộc vua / Vua thì vẫn chết, vàng thua lòng người
t Người Aztec xây kinh đô giữa hồ, nơi đại bàng đậu trên xương rồng. Cortés tới, người ta tưởng thần. Hai năm sau, thành đổ, một kẻ khoác {21|áo choàng đen|O|Năm 1521: Aztec sụp đổ} bước trên đống gạch, theo sau là bệnh đậu mùa. Ở Peru, vua Inca trả một phòng đầy vàng, chỉ đổi được {32|tiếng chó sủa|O|Năm 1532: Pizarro bắt vua Inca} trong đêm bị bắt.
l MAYA – AZTEC – INCA = Rừng – Hồ – Núi
#byzantine
v Nửa Đông sống tới nghìn năm / Mái vòm thờ thánh trăng rằm soi nghiêng
t Constantinus cắt băng khánh thành thủ đô mới, ném {30|quả bóng rổ|O|Năm 330: Constantinopolis} qua eo biển từ châu Âu sang châu Á. Justinianus định chạy trốn bạo loạn, hoàng hậu Theodora giữ áo lại: "Áo tím là tấm vải liệm đẹp!" Ông ở lại, xây mái vòm Hagia Sophia cao như treo từ trời, {37|khói thuốc|O|Năm 537: Hagia Sophia} bay lên mãi không chạm trần.
l 330 – 1453 = Mở cửa bằng số tròn, đóng cửa bằng đại bác Ottoman
#tay-la-ma-sup-do
v Rợ qua sông lạnh ùa vào / Bảy sáu, ngôi báu lặng chào lần sau
t Người Goth chạy trốn quân Hung, xin qua sông Danube. La Mã cho qua mà không cho ăn. Họ nổi giận, năm 410 kéo thẳng vào Roma, {10|tiếng nổ|O|Năm 410: Roma bị cướp phá} rung cả bảy ngọn đồi. Năm 476, Odoacer nhìn cậu hoàng đế bé con, rít {76|tẩu thuốc|O|Năm 476: Tây La Mã sụp đổ} rồi bảo: "Cháu về quê đi." Thế là hết một đế quốc.
l Romulus Augustulus = Tên người lập ra Roma nằm đúng ở ông vua cuối
#hoi-giao
v Hai hai rời phố ra đi / Lịch Hồi từ đó khắc ghi năm đầu
t Đêm khuya, Muhammad rời Mecca. Quân đuổi theo tới cửa hang, thấy mạng nhện còn nguyên nên bỏ đi. Đàn chim giật mình bay lên như {22|quả bom|O|Năm 622: Hijra} lông vũ. Tám năm sau ông trở lại Mecca, phá tượng thần mà tha cho người. {32|Con chó|O|Năm 632: mất} canh cổng nằm im, gió sa mạc đổi chiều.
l 622 = Năm 1 của Hồi lịch, tính từ chuyến ĐI chứ không phải ngày SINH
#nha-duong
v Trường An trăm phố đèn hoa / An Nam đô hộ, nước ta oằn mình
t Lý Uyên mở tiệc ở Trường An, khách từ bốn phương tới đông như hội. Nhưng ở phương Nam, năm 679, quan Đường đặt An Nam đô hộ phủ, chống {79|cây gậy|O|Năm 679: An Nam đô hộ phủ} gõ đòi thuế. Năm 755, An Lộc Sơn, viên tướng béo múa rất dẻo, bất ngờ trèo lên {75|đỉnh núi|O|Năm 755: loạn An Lộc Sơn} hô phản. Nhà Đường lăn từ đỉnh xuống.
l Thịnh → loạn → suy = 755 là đỉnh: qua đỉnh thì chỉ còn dốc xuống
#ly-bach
v Trăng rơi đầy chén rượu nồng / Thi tiên cúi nhặt, thơ bồng bềnh trôi
t Lý Bạch say, vua gọi vào cung viết thơ, ông chìa chân nhờ quan lớn cởi giày. Quan giận, ông cười rồi bỏ đi. Đêm ấy ông nằm trên {62|guồng quay sợi|O|Năm 762: mất} của ánh trăng, kéo từng sợi sáng dệt thành thơ: cúi đầu nhớ cố hương.
l Thi TIÊN và Thi THÁNH = Lý Bạch bay trên trời, Đỗ Phủ khóc dưới đất
#charlemagne
v Giáng sinh tròn trịa tám trăm / Vương miện hoàng đế đặt cằm vua Frank
t Đêm Giáng sinh năm 800, vua Charles quỳ cầu nguyện. Giáo hoàng rón rén từ sau đặt vương miện lên đầu. Vua ngẩng lên, giật mình kêu {00|cứu tôi với|A|Năm 800: đăng quang}! Mười bốn năm sau ông nằm xuống ở Aachen, mơ mình lạc vào {14|xứ thần tiên|O|Năm 814: mất}, nơi châu Âu vẫn còn là một.
l 25/12/800 = Quà Giáng sinh to nhất: một đế quốc
#phong-kien-tay-au
v Vua ban đất, chúa giữ thành / Nông nô cày cuốc, phần dành được bao
t Vua chia bánh cho công tước, công tước bẻ cho bá tước, tới tay nông nô chỉ còn vụn. William từ Normandie vượt biển, đấm một cú ngoạn mục như {66|Stallone|P|Năm 1066: chinh phục Anh}, lấy luôn cả ổ bánh nước Anh. Rồi dịch hạch tới, người cày hiếm đi, nông nô lần đầu dám mặc cả miếng bánh.
l Ba đẳng cấp = Người CẦU nguyện, người CHIẾN đấu, người CÀY cấy: ba chữ C
#angkor
v Ăng-co đá xếp thành sen / Nụ cười bốn mặt đứng bên rừng già
t Vua Jayavarman II lên núi Kulen, giương {02|cây cung|O|Năm 802: lập đế quốc} bắn một mũi lên trời: từ nay ta là vua các vua. Ba trăm năm sau, Suryavarman II rót {13|chai rượu|O|Năm 1113: khởi công Angkor Wat} xuống móng, đá mọc lên thành năm bông sen. Rồi rừng già ôm lại tất cả, chỉ chừa những khuôn mặt mỉm cười.
l Angkor WAT và THOM = WAT là đền, THOM là lớn (kinh thành lớn)
#khuong-viet
v Khuông Việt giúp nước nhà Đinh / Tiễn sang sứ Tống, tâm tình thành thơ
t Sư Ngô Chân Lưu bước vào Hoa Lư. Vua Đinh mở {71|một tập hồ sơ|O|Năm 971: phong Tăng thống} đọc: từ nay thầy là Khuông Việt Đại sư. Sứ Tống tới chơi, sư đãi trà. Lúc sứ về, sư đọc bài từ tiễn, tiếng ngâm bay xa đến nỗi sứ quay lại nhìn ba lần, giấu nước mắt trong {87|hòm quà|O|Năm 987: từ tiễn Lý Giác}.
l KHUÔNG VIỆT = KHUÔNG là giúp: người giúp nước Việt
#van-hanh
v Vạn Hạnh nhìn thấu cơ trời / Dạy nên chú tiểu, một đời làm vua
t Trong chùa có chú tiểu nghịch, viết thơ lên lưng tượng. Sư Vạn Hạnh không mắng, chỉ bảo: "Thằng bé này sẽ khác." Năm 1009, sư lấy {09|bộ quân phục|O|Năm 1009: phò Lý Công Uẩn} của chú tiểu năm xưa ra giặt, may thêm con rồng, đưa cho mặc. Chú tiểu ấy là Lý Công Uẩn.
l VẠN HẠNH = Muôn (vạn) đức hạnh, dạy ra một ông vua
#nha-tong
v Tống giàu giấy bạc, la bàn / Hai phen xâm lược, hai màn thua ta
t Triệu Khuông Dận đang ngủ, lính khoác áo vàng lên người, đội cho {60|chiếc mũ rộng|O|Năm 960: lập nhà Tống}, tỉnh dậy đã là vua. Nhà Tống giỏi buôn bán, in sách, chế thuốc súng, nhưng ra trận thì vụng. Năm 981 vung {81|gậy bóng chày|O|Năm 981: thua Lê Hoàn} đánh nước ta, trượt. Năm 1077 dòm qua {77|ống kính thiên văn|O|Năm 1077: thua ở Như Nguyệt} thấy sông Như Nguyệt mà không qua nổi.
l 981 và 1077 = Thua hai Lý do: Lê Hoàn và LÝ Thường Kiệt
#hoa-lu
v Hoa Lư núi đá làm thành / Bốn hai năm đứng, tranh giành chẳng lay
t Thợ xây thành Hoa Lư nhàn nhất nước: núi đã xây sẵn, chỉ việc trám các khe. Lính gác hét một tiếng, vách núi nhắc lại như {68|máy tạo giọng nói|O|Năm 968: định đô}. Bốn mươi hai năm sau, vua {10|bắn một phát|A|Năm 1010: dời đô} báo hiệu dọn nhà. Núi nhắc lại lời chào lần cuối.
l HOA LƯ = Cờ HOA LAU của Đinh Bộ Lĩnh ở LƯ giữa núi
`);
