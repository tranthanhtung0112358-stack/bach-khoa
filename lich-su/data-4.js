/* Sử Việt — dữ liệu phần 4: mở rộng thời cận đại (1858 – 1945) và hiện đại (1945 – nay) */
window.SU = window.SU || { entries: [] };

Object.assign(SU.sources, {
  UNHCR: { tier: "B", ten: "The State of the World's Refugees 2000: Fifty Years of Humanitarian Action", tacgia: "Cao ủy Liên Hợp Quốc về người tị nạn (UNHCR)", xb: "Oxford University Press, 2000; chương 4 về người tị nạn Đông Dương", mota: "Báo cáo chính thức của UNHCR, có số liệu về người di cư bằng đường biển từ Việt Nam 1975–1995.", url: "https://www.unhcr.org" },
  BYT:   { tier: "A", ten: "Báo cáo và thông cáo về dịch COVID-19", tacgia: "Bộ Y tế Việt Nam", xb: "Cổng thông tin Bộ Y tế, 2020–2023", mota: "Số liệu chính thức về ca mắc, tử vong và tiêm chủng.", url: "https://moh.gov.vn" }
});

SU.entries.push(
/* ================= CẬN ĐẠI 1858 – 1945 ================= */
{ id: "ham-nghi", t: "Vua Hàm Nghi", k: "nhan-vat", p: "phap-thuoc", y: 1871, y2: 1944, yl: "1871 – 1944",
  s: "Vị vua thiếu niên rời kinh thành, ban chiếu Cần Vương, bị bắt và lưu đày sang Algérie.",
  b: ["Hàm Nghi (Nguyễn Phúc Ưng Lịch) được phe chủ chiến Tôn Thất Thuyết, Nguyễn Văn Tường đưa lên ngôi năm 1884, khi mới 13 tuổi. Sau cuộc phản công thất bại ở kinh thành Huế (7/1885), vua rời kinh ra Tân Sở, xuống chiếu Cần Vương kêu gọi văn thân, sĩ phu và nhân dân chống Pháp.",
     "Vua cùng nghĩa quân hoạt động ở miền núi Quảng Bình – Hà Tĩnh hơn ba năm. Cuối năm 1888, do Trương Quang Ngọc phản bội, vua bị bắt, rồi bị đày sang Algérie. Tại đây ông học hội họa, điêu khắc và trở thành họa sĩ; ông mất năm 1944."],
  ev: ["su-lieu"], src: ["DNTL", "LSVN:6", "TDBK"], rel: ["can-vuong", "thanh-thai-duy-tan"] },

{ id: "thanh-thai-duy-tan", t: "Vua Thành Thái, Duy Tân và khởi nghĩa năm 1916", k: "nhan-vat", p: "phap-thuoc", y: 1889, y2: 1916, yl: "1889 – 1916",
  s: "Hai vị vua yêu nước bị thực dân Pháp phế truất và lưu đày.",
  b: ["Vua Thành Thái (trị vì 1889–1907) có tư tưởng canh tân, tỏ thái độ bất hợp tác với Pháp; năm 1907, Pháp ép ông thoái vị với lý do 'mắc bệnh tâm thần', đưa con ông là Vĩnh San mới 8 tuổi lên ngôi, hiệu Duy Tân.",
     "Năm 1916, vua Duy Tân liên kết với Thái Phiên, Trần Cao Vân (Việt Nam Quang phục hội) chuẩn bị khởi nghĩa ở Trung Kỳ, dựa vào binh lính người Việt được Pháp mộ đi chiến đấu ở châu Âu. Kế hoạch bị lộ; Thái Phiên, Trần Cao Vân bị xử chém, vua bị bắt và đày sang đảo Réunion cùng vua cha. Duy Tân mất năm 1945 trong một tai nạn máy bay ở châu Phi."],
  ev: ["su-lieu"], src: ["LSVN:7", "DCLS:2", "TDBK"], rel: ["ham-nghi", "phan-boi-chau"] },

{ id: "nam-1908", t: "Chống thuế Trung Kỳ và vụ Hà thành đầu độc (1908)", k: "su-kien", p: "phap-thuoc", y: 1908, yl: "1908",
  s: "Hai sự kiện tiêu biểu cho làn sóng đấu tranh mới đầu thế kỷ XX.",
  b: ["Đầu năm 1908, phong trào chống thuế, chống sưu dịch bùng nổ ở Quảng Nam rồi lan ra các tỉnh Trung Kỳ, với hàng vạn người kéo đến tòa sứ, tòa công sứ đòi giảm sưu thuế. Pháp đàn áp đẫm máu; nhiều nhà Duy Tân bị bắt, Trần Quý Cáp bị xử chém, Phan Châu Trinh, Huỳnh Thúc Kháng bị đày ra Côn Đảo.",
     "Ngày 27/6/1908, một nhóm binh lính và đầu bếp người Việt bỏ thuốc độc vào thức ăn của lính Pháp ở Hà Nội, dự định phối hợp với nghĩa quân Đề Thám đánh chiếm thành. Kế hoạch bị lộ; nhiều người tham gia bị xử tử."],
  ev: ["su-lieu"], src: ["LSVN:7", "DCLS:2"], rel: ["phan-chau-trinh", "yen-the"] },

{ id: "khoi-nghia-thai-nguyen", t: "Khởi nghĩa Thái Nguyên (1917)", k: "su-kien", p: "phap-thuoc", y: 1917, y2: 1918, yl: "30/8/1917 – 1918",
  s: "Cuộc binh biến của lính khố xanh, chiếm tỉnh lỵ Thái Nguyên trong gần một tuần.",
  b: ["Đêm 30/8/1917, binh lính khố xanh do Đội Cấn (Trịnh Văn Cấn) chỉ huy, cùng tù chính trị trong đó có Lương Ngọc Quyến, nổi dậy chiếm trại lính, nhà lao và tỉnh lỵ Thái Nguyên, tuyên bố Thái Nguyên độc lập, dùng cờ năm sao.",
     "Nghĩa quân giữ được tỉnh lỵ khoảng một tuần, rồi rút vào rừng tiếp tục chiến đấu. Đầu năm 1918, Đội Cấn bị thương nặng và tự sát, cuộc khởi nghĩa kết thúc."],
  ev: ["su-lieu"], src: ["LSVN:7", "DCLS:2"], rel: ["phan-boi-chau"] },

{ id: "phong-trao-1919-1926", t: "Phong trào dân tộc dân chủ 1919 – 1926", k: "su-kien", p: "phap-thuoc", y: 1919, y2: 1926, yl: "1919 – 1926",
  s: "Tư sản, tiểu tư sản và công nhân bước lên vũ đài chính trị với nhiều hình thức đấu tranh mới.",
  b: ["Tư sản Việt Nam phát động phong trào chấn hưng hàng nội hóa, tẩy chay tư sản Hoa kiều (1919), chống độc quyền cảng Sài Gòn (1923); Đảng Lập hiến của Bùi Quang Chiêu ra đời (1923). Báo chí tiến bộ như 'Chuông rè', 'An Nam trẻ' xuất hiện.",
     "Ngày 19/6/1924, Phạm Hồng Thái ném bom mưu sát Toàn quyền Merlin ở Sa Diện (Quảng Châu). Năm 1925, phong trào đòi thả Phan Bội Châu; năm 1926, lễ tang Phan Châu Trinh được tổ chức khắp cả nước. Công nhân Ba Son bãi công (8/1925), ngăn tàu Pháp chở lính sang đàn áp cách mạng Trung Quốc."],
  ev: ["su-lieu"], src: ["LSVN:8", "DCLS:2"], rel: ["phan-boi-chau", "phan-chau-trinh", "nguyen-ai-quoc"] },

{ id: "xo-viet-nghe-tinh", t: "Phong trào Xô viết Nghệ Tĩnh", k: "su-kien", p: "phap-thuoc", y: 1930, y2: 1931, yl: "1930 – 1931",
  s: "Đỉnh cao của cao trào cách mạng 1930 – 1931, lập chính quyền tự quản ở nhiều làng xã.",
  b: ["Trong bối cảnh khủng hoảng kinh tế thế giới, từ tháng 5/1930, nông dân Nghệ An, Hà Tĩnh dưới sự lãnh đạo của Đảng liên tiếp biểu tình đòi giảm sưu thuế. Ngày 12/9/1930, khoảng 8.000 nông dân Hưng Nguyên biểu tình; Pháp cho máy bay ném bom, làm chết hơn 200 người.",
     "Chính quyền thực dân ở nhiều xã tan rã; các Xô viết (ủy ban tự quản) được lập, chia ruộng công, bãi bỏ thuế thân, xóa nợ, tổ chức đời sống mới. Từ giữa năm 1931, phong trào bị đàn áp khốc liệt và tạm lắng."],
  ev: ["su-lieu"], src: ["VKD", "LSD", "LSVN:9"], rel: ["thanh-lap-dang", "tran-phu"] },

{ id: "tran-phu", t: "Trần Phú", k: "nhan-vat", p: "phap-thuoc", y: 1904, y2: 1931, yl: "1904 – 1931",
  s: "Tổng Bí thư đầu tiên của Đảng Cộng sản Đông Dương, người soạn Luận cương chính trị tháng 10/1930.",
  b: ["Trần Phú quê ở Đức Thọ (Hà Tĩnh), từng dạy học, tham gia Hội Phục Việt, sau đó sang Quảng Châu dự lớp huấn luyện của Nguyễn Ái Quốc và học tại Trường Đại học Phương Đông (Moskva).",
     "Tháng 10/1930, tại Hội nghị Trung ương lần thứ nhất ở Hương Cảng, ông được bầu làm Tổng Bí thư. Tháng 4/1931, ông bị bắt ở Sài Gòn; bị tra tấn, ông mất ngày 6/9/1931 tại nhà thương Chợ Quán, để lại lời nhắn: 'Hãy giữ vững chí khí chiến đấu'."],
  ev: ["su-lieu"], src: ["LSD", "TDBK", "LSVN:9"], rel: ["thanh-lap-dang", "xo-viet-nghe-tinh"] },

{ id: "phong-trao-dan-chu-1936", t: "Phong trào dân chủ 1936 – 1939", k: "su-kien", p: "phap-thuoc", y: 1936, y2: 1939, yl: "1936 – 1939",
  s: "Thời kỳ đấu tranh công khai, hợp pháp, tận dụng chính sách cởi mở của Mặt trận Nhân dân Pháp.",
  b: ["Năm 1936, Mặt trận Nhân dân lên cầm quyền ở Pháp, nới lỏng một số chính sách thuộc địa. Đảng chủ trương lập Mặt trận Thống nhất Nhân dân Phản đế Đông Dương (sau là Mặt trận Dân chủ Đông Dương), đòi tự do, dân chủ, cơm áo, hòa bình.",
     "Phong trào Đông Dương đại hội thu thập nguyện vọng của nhân dân; các cuộc mít tinh đón phái viên Godart (1937), cuộc mít tinh lớn ở Khu Đấu Xảo Hà Nội ngày 1/5/1938. Báo chí công khai bằng tiếng Việt và tiếng Pháp phát triển mạnh; Hội Truyền bá Quốc ngữ được thành lập (1938). Tháng 9/1939, Chiến tranh thế giới thứ hai bùng nổ, Pháp chuyển sang đàn áp."],
  ev: ["su-lieu"], src: ["VKD", "LSD", "LSVN:9"], rel: ["thanh-lap-dang", "khoi-nghia-1940", "tho-moi"] },

{ id: "khoi-nghia-1940", t: "Khởi nghĩa Bắc Sơn, Nam Kỳ và binh biến Đô Lương", k: "su-kien", p: "phap-thuoc", y: 1940, y2: 1941, yl: "9/1940 – 1/1941",
  s: "Ba cuộc nổi dậy vũ trang mở đầu thời kỳ đấu tranh giành chính quyền.",
  b: ["Tháng 9/1940, Nhật vào Đông Dương. Nhân lúc Pháp thua chạy qua Bắc Sơn (Lạng Sơn), ngày 27/9/1940 nhân dân Bắc Sơn khởi nghĩa, lập đội du kích Bắc Sơn, tiền thân của Cứu quốc quân.",
     "Đêm 22 rạng 23/11/1940, khởi nghĩa Nam Kỳ nổ ra ở nhiều tỉnh; lá cờ đỏ sao vàng lần đầu tiên xuất hiện. Cuộc khởi nghĩa bị đàn áp khốc liệt, nhiều lãnh đạo như Nguyễn Văn Cừ, Hà Huy Tập, Nguyễn Thị Minh Khai bị xử bắn năm 1941. Ngày 13/1/1941, binh lính ở đồn Chợ Rạng (Đô Lương, Nghệ An) do Đội Cung chỉ huy nổi dậy, nhưng nhanh chóng thất bại."],
  ev: ["su-lieu"], src: ["VKD", "LSD", "LSVN:9"], rel: ["viet-minh", "phong-trao-dan-chu-1936"] },

{ id: "tho-moi", t: "Thơ mới, Tự Lực văn đoàn và văn học 1930 – 1945", k: "van-hoa", p: "phap-thuoc", y: 1932, y2: 1945, yl: "1932 – 1945",
  s: "Cuộc cách tân lớn của văn học Việt Nam bằng chữ Quốc ngữ.",
  b: ["Năm 1932, bài 'Tình già' của Phan Khôi đăng trên Phụ nữ tân văn mở đầu phong trào Thơ mới, phá bỏ niêm luật thơ cũ, đề cao cái tôi cá nhân. Các nhà thơ tiêu biểu: Thế Lữ, Xuân Diệu, Huy Cận, Hàn Mặc Tử, Chế Lan Viên, Nguyễn Bính, Lưu Trọng Lư. Năm 1942, Hoài Thanh và Hoài Chân xuất bản 'Thi nhân Việt Nam'.",
     "Tự Lực văn đoàn (Nhất Linh, Khái Hưng, Hoàng Đạo, Thạch Lam…) với các tờ báo Phong Hóa, Ngày Nay chủ trương cải cách xã hội, đấu tranh cho tự do cá nhân. Văn học hiện thực phát triển mạnh với Nguyễn Công Hoan, Ngô Tất Tố, Vũ Trọng Phụng, Nam Cao."],
  ev: ["su-lieu"], src: ["TDBK", "LSVN:9"], rel: ["chu-quoc-ngu", "phong-trao-dan-chu-1936"] },

{ id: "bao-dai", t: "Bảo Đại – vị vua cuối cùng", k: "nhan-vat", p: "phap-thuoc", y: 1913, y2: 1997, yl: "1913 – 1997",
  s: "Hoàng đế cuối cùng của triều Nguyễn, thoái vị ngày 30/8/1945.",
  b: ["Bảo Đại (Nguyễn Phúc Vĩnh Thụy) lên ngôi năm 1926 nhưng sang Pháp du học, năm 1932 mới về nước chấp chính. Sau khi Nhật đảo chính Pháp, ông tuyên bố độc lập dưới sự bảo trợ của Nhật (3/1945).",
     "Ngày 30/8/1945, ông thoái vị tại Ngọ Môn (Huế), trao ấn kiếm cho phái đoàn Chính phủ lâm thời, với câu nói: 'Làm dân một nước tự do hơn làm vua một nước nô lệ'. Ông được mời làm Cố vấn tối cao, rồi ở lại nước ngoài. Năm 1949, ông trở thành Quốc trưởng Quốc gia Việt Nam; năm 1955 bị Ngô Đình Diệm phế truất qua cuộc trưng cầu dân ý. Ông mất tại Paris năm 1997."],
  ev: ["su-lieu"], src: ["LSVN:9", "LSVN:10", "TDBK"], rel: ["cach-mang-thang-tam", "quoc-gia-viet-nam", "nhat-dao-chinh"] },

/* ================= HIỆN ĐẠI 1945 – 1975 ================= */
{ id: "nam-bo-khang-chien", t: "Nam Bộ kháng chiến", k: "su-kien", p: "khang-chien", y: 1945, yl: "23/9/1945",
  s: "Quân Pháp trở lại đánh chiếm Sài Gòn chỉ ba tuần sau ngày độc lập.",
  b: ["Được quân Anh (vào giải giáp quân Nhật ở phía nam vĩ tuyến 16) hậu thuẫn, rạng sáng 23/9/1945 quân Pháp đánh chiếm trụ sở chính quyền cách mạng ở Sài Gòn. Nhân dân Nam Bộ đứng lên kháng chiến.",
     "Cả nước hướng về Nam Bộ; nhiều đoàn quân 'Nam tiến' từ miền Bắc, miền Trung lên đường chi viện. Phía bắc vĩ tuyến 16, quân Tưởng Giới Thạch vào giải giáp quân Nhật cùng các đảng phái thân Tưởng gây nhiều khó khăn cho chính quyền mới."],
  ev: ["su-lieu"], src: ["LSVN:10", "LSD"], rel: ["tuyen-ngon-doc-lap", "nam-1946"] },

{ id: "quoc-gia-viet-nam", t: "Quốc gia Việt Nam (1949 – 1955)", k: "trieu-dai", p: "khang-chien", y: 1949, y2: 1955, yl: "1949 – 1955",
  s: "Chính thể do Pháp lập ra với Bảo Đại làm Quốc trưởng, trong khuôn khổ Liên hiệp Pháp.",
  b: ["Ngày 8/3/1949, Hiệp định Élysée giữa Tổng thống Pháp Vincent Auriol và Bảo Đại công nhận 'nước Việt Nam độc lập' trong Liên hiệp Pháp, nhưng Pháp vẫn nắm quân sự, ngoại giao và tài chính. Quốc gia Việt Nam được Mỹ, Anh và nhiều nước phương Tây công nhận năm 1950.",
     "Sau Hiệp định Genève, Thủ tướng Ngô Đình Diệm củng cố quyền lực ở miền Nam; tháng 10/1955 tổ chức trưng cầu dân ý phế truất Bảo Đại và chuyển chính thể thành Việt Nam Cộng hòa."],
  ev: ["su-lieu"], src: ["LSVN:10", "LSVN:11", "DCLS:3"], rel: ["bao-dai", "viet-nam-cong-hoa"] },

{ id: "viet-bac-1947", t: "Chiến dịch Việt Bắc thu – đông 1947", k: "su-kien", p: "khang-chien", y: 1947, yl: "7/10 – 19/12/1947",
  s: "Làm thất bại cuộc tấn công lớn của Pháp nhằm tiêu diệt cơ quan đầu não kháng chiến.",
  b: ["Ngày 7/10/1947, Pháp huy động khoảng 12.000 quân tấn công Việt Bắc theo ba mũi: quân dù nhảy xuống Bắc Kạn, Chợ Mới; bộ binh theo đường số 4 từ Lạng Sơn lên Cao Bằng; thủy quân theo sông Lô, sông Gâm.",
     "Quân và dân Việt Bắc chặn đánh khắp nơi, tiêu biểu là trận Đoan Hùng, Khe Lau trên sông Lô và phục kích trên đường số 4 (Bông Lau). Sau 75 ngày đêm, quân Pháp phải rút khỏi Việt Bắc; kế hoạch 'đánh nhanh thắng nhanh' bị phá sản."],
  ev: ["su-lieu"], src: ["LSVN:10", "LSD"], rel: ["khang-chien-chong-phap", "bien-gioi-1950"] },

{ id: "bien-gioi-1950", t: "Chiến dịch Biên giới thu – đông 1950", k: "su-kien", p: "khang-chien", y: 1950, yl: "16/9 – 14/10/1950",
  s: "Chiến dịch tiến công lớn đầu tiên của quân đội Việt Nam, khai thông biên giới Việt – Trung.",
  b: ["Mở màn bằng trận Đông Khê (16–18/9/1950), quân đội Việt Nam dùng lối 'đánh điểm, diệt viện', tiêu diệt hai binh đoàn Lơ Pa-giơ và Sác-tông trên đường số 4 ở khu vực Cốc Xá, Đông Khê.",
     "Quân Pháp phải rút khỏi Cao Bằng, Thất Khê, Lạng Sơn và một loạt vị trí dọc đường số 4. Chiến dịch giải phóng tuyến biên giới dài khoảng 750 km, nối liền căn cứ địa Việt Bắc với Trung Quốc và các nước xã hội chủ nghĩa, đưa cuộc kháng chiến sang giai đoạn chủ động tiến công."],
  ev: ["su-lieu"], src: ["LSVN:10", "LSD"], rel: ["viet-bac-1947", "dien-bien-phu", "vo-nguyen-giap"] },

{ id: "giai-phong-thu-do", t: "Giải phóng Thủ đô Hà Nội", k: "su-kien", p: "khang-chien", y: 1954, yl: "10/10/1954",
  s: "Quân đội nhân dân Việt Nam tiếp quản Hà Nội sau Hiệp định Genève.",
  b: ["Theo Hiệp định Genève, quân Pháp rút khỏi Hà Nội trong thời hạn quy định. Sáng 10/10/1954, các đơn vị Đại đoàn Quân Tiên phong (Đại đoàn 308) tiến vào tiếp quản Thủ đô; chiều cùng ngày, lễ chào cờ được tổ chức tại cột cờ Hà Nội.",
     "Cuộc tập kết chuyển quân theo Hiệp định kéo dài 300 ngày; Hải Phòng là nơi cuối cùng quân Pháp rút khỏi miền Bắc (16/5/1955). Trong cùng thời gian, khoảng 800.000 – 1 triệu người, phần lớn là giáo dân, di cư từ Bắc vào Nam."],
  ev: ["su-lieu"], src: ["LSVN:12", "LSD", "DCLS:3"], rel: ["hiep-dinh-geneve", "chua-mot-cot"] },

{ id: "dong-khoi", t: "Phong trào Đồng khởi (1959 – 1960)", k: "su-kien", p: "khang-chien", y: 1960, yl: "17/1/1960",
  s: "Nhân dân miền Nam nổi dậy phá thế kìm kẹp, dẫn đến sự ra đời của Mặt trận Dân tộc Giải phóng.",
  b: ["Sau Nghị quyết 15 của Trung ương (1/1959), phong trào nổi dậy bùng lên ở nhiều nơi. Ngày 17/1/1960, Đồng khởi nổ ra ở Mỏ Cày (Bến Tre) dưới sự lãnh đạo của Nguyễn Thị Định, rồi lan ra khắp Nam Bộ, Tây Nguyên và Trung Trung Bộ.",
     "'Đội quân tóc dài' với các cuộc đấu tranh chính trị của phụ nữ trở thành nét đặc trưng. Ngày 20/12/1960, Mặt trận Dân tộc Giải phóng miền Nam Việt Nam được thành lập."],
  ev: ["su-lieu"], src: ["VKD", "LSVN:12", "LSD"], rel: ["khang-chien-chong-my", "ap-bac"] },

{ id: "ap-bac", t: "Trận Ấp Bắc", k: "su-kien", p: "khang-chien", y: 1963, yl: "2/1/1963",
  s: "Trận đánh chứng minh quân Giải phóng có thể đánh bại chiến thuật 'trực thăng vận', 'thiết xa vận'.",
  b: ["Ngày 2/1/1963, tại ấp Bắc (Cai Lậy, Mỹ Tho), một lực lượng nhỏ quân Giải phóng đẩy lùi cuộc hành quân của quân đội Việt Nam Cộng hòa có cố vấn Mỹ chỉ huy, được yểm trợ bởi trực thăng, xe bọc thép M113 và pháo binh.",
     "Nhiều trực thăng bị bắn rơi hoặc hư hỏng. Báo chí Mỹ đưa tin rộng rãi, đặt ra nghi vấn về hiệu quả của chiến lược 'chiến tranh đặc biệt'. Sau trận này, phong trào 'thi đua Ấp Bắc, giết giặc lập công' lan rộng."],
  ev: ["su-lieu"], src: ["LSVN:12", "DCLS:3"], rel: ["khang-chien-chong-my", "dong-khoi"] },

{ id: "bien-co-phat-giao-1963", t: "Biến cố Phật giáo năm 1963", k: "su-kien", p: "khang-chien", y: 1963, yl: "5 – 11/1963",
  s: "Phong trào phản đối chính sách kỳ thị tôn giáo của chính quyền Ngô Đình Diệm, góp phần dẫn tới cuộc đảo chính 1/11/1963.",
  b: ["Ngày 8/5/1963, tại Huế, chính quyền cấm treo cờ Phật giáo nhân lễ Phật đản; lực lượng an ninh nổ súng vào đám đông ở Đài phát thanh Huế, làm chết nhiều người. Phong trào đấu tranh của Phật tử lan rộng khắp miền Nam.",
     "Ngày 11/6/1963, Hòa thượng Thích Quảng Đức tự thiêu tại ngã tư Phan Đình Phùng – Lê Văn Duyệt (Sài Gòn) để phản đối. Tháng 8/1963, lực lượng đặc biệt tấn công các chùa. Khủng hoảng làm Mỹ mất lòng tin vào chính quyền Diệm; ngày 1/11/1963, các tướng lĩnh đảo chính, anh em Ngô Đình Diệm, Ngô Đình Nhu bị giết."],
  ev: ["su-lieu"], src: ["LSVN:12", "DCLS:3"], rel: ["viet-nam-cong-hoa"] },

{ id: "vinh-bac-bo-1964", t: "Sự kiện Vịnh Bắc Bộ", k: "su-kien", p: "khang-chien", y: 1964, yl: "8/1964",
  s: "Cái cớ để Mỹ ném bom miền Bắc và leo thang chiến tranh.",
  b: ["Ngày 2/8/1964, tàu khu trục Maddox của Mỹ đụng độ với tàu phóng lôi Việt Nam Dân chủ Cộng hòa trong Vịnh Bắc Bộ. Mỹ tuyên bố một vụ tấn công thứ hai vào đêm 4/8; các tài liệu giải mật sau này (công bố năm 2005) cho thấy vụ thứ hai đã không xảy ra.",
     "Ngày 5/8/1964, máy bay Mỹ ném bom nhiều mục tiêu ven biển miền Bắc; quân dân miền Bắc bắn rơi nhiều máy bay, bắt sống phi công Everett Alvarez. Ngày 7/8, Quốc hội Mỹ thông qua Nghị quyết Vịnh Bắc Bộ, trao cho Tổng thống quyền mở rộng chiến tranh. Tháng 3/1965, Mỹ đưa thủy quân lục chiến đổ bộ Đà Nẵng."],
  ev: ["su-lieu"], src: ["LSVN:13", "DCLS:3"], rel: ["khang-chien-chong-my"] },

{ id: "mau-than-1968", t: "Tổng tiến công và nổi dậy Tết Mậu Thân 1968", k: "su-kien", p: "khang-chien", y: 1968, yl: "đêm 30 rạng 31/1/1968",
  s: "Đợt tấn công đồng loạt vào các đô thị miền Nam, làm thay đổi cục diện chính trị của cuộc chiến.",
  b: ["Đêm giao thừa Tết Mậu Thân, quân Giải phóng đồng loạt tấn công Sài Gòn (Tòa Đại sứ Mỹ, Dinh Độc Lập, Bộ Tổng Tham mưu, sân bay Tân Sơn Nhất), Huế và hàng chục thị xã, căn cứ. Tại Huế, cuộc chiến kéo dài khoảng 25 ngày.",
     "Về quân sự, lực lượng tấn công chịu tổn thất rất lớn và không giữ được các đô thị. Về chính trị, cuộc tổng tiến công làm lung lay ý chí tiếp tục chiến tranh ở Mỹ: Tổng thống Johnson tuyên bố hạn chế ném bom miền Bắc và không ra tranh cử nhiệm kỳ mới; hòa đàm Paris bắt đầu tháng 5/1968.",
     "Trong biến cố Mậu Thân ở Huế, nhiều thường dân đã bị sát hại; sau này người ta phát hiện nhiều hố chôn tập thể. Cùng năm, ngày 16/3/1968, lính Mỹ thảm sát 504 dân thường ở Sơn Mỹ (Quảng Ngãi)."],
  ev: ["su-lieu", "tranh-luan"], src: ["LSVN:13", "LSD", "DCLS:3"], note: "Số thương vong và trách nhiệm trong các vụ thường dân bị giết ở Huế năm 1968 vẫn là vấn đề được tranh luận giữa các nguồn tư liệu khác nhau.", rel: ["khang-chien-chong-my", "hiep-dinh-paris"] },

{ id: "chinh-phu-cach-mang-lam-thoi", t: "Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam", k: "trieu-dai", p: "khang-chien", y: 1969, y2: 1976, yl: "6/6/1969 – 1976",
  s: "Chính quyền của lực lượng cách mạng ở miền Nam, một bên ký kết Hiệp định Paris.",
  b: ["Ngày 6/6/1969, Đại hội đại biểu quốc dân miền Nam thành lập Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam do kiến trúc sư Huỳnh Tấn Phát làm Chủ tịch; Nguyễn Thị Bình làm Bộ trưởng Ngoại giao, trưởng đoàn tại hòa đàm Paris.",
     "Sau ngày 30/4/1975, Chính phủ cách mạng lâm thời quản lý miền Nam cho đến khi nước Cộng hòa xã hội chủ nghĩa Việt Nam được thành lập (7/1976)."],
  ev: ["su-lieu"], src: ["LSVN:13", "LSD"], rel: ["hiep-dinh-paris", "thong-nhat"] },

{ id: "dien-bien-phu-tren-khong", t: "Trận 'Điện Biên Phủ trên không'", k: "su-kien", p: "khang-chien", y: 1972, yl: "18 – 29/12/1972",
  s: "12 ngày đêm quân dân miền Bắc đánh trả cuộc tập kích chiến lược bằng máy bay B-52 (chiến dịch Linebacker II).",
  b: ["Ngày 18/12/1972, Mỹ mở cuộc tập kích đường không quy mô lớn bằng B-52 vào Hà Nội, Hải Phòng nhằm gây sức ép tại bàn đàm phán. Phố Khâm Thiên, Bệnh viện Bạch Mai bị đánh phá nặng nề.",
     "Lực lượng phòng không, không quân miền Bắc đánh trả quyết liệt. Phía Việt Nam công bố bắn rơi 81 máy bay, trong đó có 34 chiếc B-52; phía Mỹ thừa nhận mất 15 chiếc B-52. Ngày 30/12/1972, Mỹ tuyên bố ngừng ném bom từ vĩ tuyến 20 trở ra và trở lại đàm phán; Hiệp định Paris được ký một tháng sau."],
  ev: ["su-lieu", "tranh-luan"], src: ["LSVN:13", "LSD"], note: "Số máy bay bị bắn rơi khác nhau giữa số liệu Việt Nam và Mỹ; ứng dụng nêu cả hai.", rel: ["hiep-dinh-paris", "khang-chien-chong-my"] },

{ id: "hai-chien-hoang-sa-1974", t: "Hải chiến Hoàng Sa năm 1974", k: "su-kien", p: "khang-chien", y: 1974, yl: "19/1/1974",
  s: "Trung Quốc dùng vũ lực chiếm nhóm đảo Lưỡi Liềm, hoàn tất việc chiếm toàn bộ quần đảo Hoàng Sa.",
  b: ["Từ năm 1956, Trung Quốc chiếm nhóm đảo phía đông (An Vĩnh) của quần đảo Hoàng Sa; Việt Nam Cộng hòa quản lý nhóm đảo phía tây (Lưỡi Liềm). Ngày 19/1/1974, hải quân Việt Nam Cộng hòa giao chiến với hải quân Trung Quốc gần các đảo Quang Hòa, Duy Mộng, Hữu Nhật.",
     "Hộ tống hạm Nhật Tảo bị đánh chìm; 74 quân nhân Việt Nam Cộng hòa hy sinh. Trung Quốc chiếm toàn bộ quần đảo Hoàng Sa. Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam ra tuyên bố về chủ quyền và giải quyết tranh chấp bằng thương lượng."],
  ev: ["su-lieu"], src: ["LSVN:13", "LSVN:14"], rel: ["hoang-sa-truong-sa", "viet-nam-cong-hoa"] },

/* ================= HIỆN ĐẠI 1975 – NAY ================= */
{ id: "bao-cap", t: "Thời kỳ bao cấp", k: "su-kien", p: "hien-dai", y: 1976, y2: 1986, yl: "1976 – 1986",
  s: "Mười năm kinh tế kế hoạch hóa tập trung trên cả nước, với tem phiếu, 'ngăn sông cấm chợ' và khủng hoảng kéo dài.",
  b: ["Sau thống nhất, mô hình kế hoạch hóa tập trung được áp dụng trên cả nước: cải tạo công thương nghiệp tư bản tư doanh ở miền Nam (1978), hợp tác hóa nông nghiệp, phân phối hàng hóa theo tem phiếu, cấm vận chuyển hàng hóa tự do giữa các địa phương.",
     "Cấm vận của Mỹ, chiến tranh biên giới và sự cắt giảm viện trợ làm tình hình thêm khó khăn. Cuộc điều chỉnh 'giá – lương – tiền' năm 1985 thất bại; lạm phát năm 1986 lên tới 774,7%. Thực tiễn đó buộc phải đổi mới tư duy kinh tế."],
  ev: ["su-lieu"], src: ["VKD", "LSVN:14"], rel: ["thong-nhat", "doi-moi", "thuyen-nhan"] },

{ id: "thuyen-nhan", t: "Làn sóng di cư bằng đường biển sau 1975", k: "su-kien", p: "hien-dai", y: 1975, y2: 1996, yl: "1975 – 1996",
  s: "Hàng trăm nghìn người rời Việt Nam bằng thuyền, trở thành một vấn đề nhân đạo quốc tế.",
  b: ["Sau năm 1975, đặc biệt trong các năm 1978–1979 và cuối thập niên 1980, nhiều người rời Việt Nam bằng đường biển vì lý do chính trị, kinh tế và căng thẳng Việt – Trung. Theo UNHCR, khoảng 800.000 người đã đến được các nước trong khu vực trong giai đoạn 1975–1995; số người thiệt mạng trên biển không thể thống kê chính xác.",
     "Hội nghị quốc tế ở Genève (7/1979) dẫn tới Chương trình Ra đi có trật tự (ODP) cho phép di cư hợp pháp. Năm 1989, Kế hoạch hành động toàn diện (CPA) được thông qua để sàng lọc và hồi hương; các trại tị nạn cuối cùng ở Đông Nam Á đóng cửa vào giữa thập niên 1990."],
  ev: ["su-lieu"], src: ["UNHCR", "LSVN:14"], img: "e-thuyen-nhan", rel: ["bao-cap", "chien-tranh-bien-gioi"] },

{ id: "gac-ma-1988", t: "Sự kiện Gạc Ma", k: "su-kien", p: "hien-dai", y: 1988, yl: "14/3/1988",
  s: "Trung Quốc tấn công và chiếm bãi đá Gạc Ma thuộc quần đảo Trường Sa.",
  b: ["Đầu năm 1988, Trung Quốc đưa lực lượng hải quân xuống quần đảo Trường Sa. Ngày 14/3/1988, khi các chiến sĩ hải quân Việt Nam đang bảo vệ cờ Tổ quốc trên bãi đá Gạc Ma, tàu Trung Quốc nổ súng tấn công.",
     "64 chiến sĩ Việt Nam hy sinh, ba tàu vận tải bị bắn chìm hoặc bị hỏng. Trung Quốc chiếm Gạc Ma và một số bãi đá khác. Việt Nam giữ được các bãi Cô Lin, Len Đao. Khu tưởng niệm chiến sĩ Gạc Ma được xây dựng tại Cam Lâm (Khánh Hòa) năm 2017."],
  ev: ["su-lieu"], src: ["LSVN:14", "LSVN:15"], rel: ["hoang-sa-truong-sa", "hai-chien-hoang-sa-1974"] },

{ id: "le-duan", t: "Lê Duẩn", k: "nhan-vat", p: "hien-dai", y: 1907, y2: 1986, yl: "1907 – 1986",
  s: "Người đứng đầu Đảng lâu nhất (1960–1986), lãnh đạo kháng chiến chống Mỹ và giai đoạn đầu sau thống nhất.",
  b: ["Lê Duẩn quê ở Triệu Phong (Quảng Trị), tham gia cách mạng từ thập niên 1920, bị tù ở Côn Đảo. Trong kháng chiến chống Pháp, ông là Bí thư Xứ ủy Nam Bộ, Bí thư Trung ương Cục miền Nam.",
     "Năm 1960, ông được bầu làm Bí thư thứ nhất Ban Chấp hành Trung ương; từ năm 1976 là Tổng Bí thư Đảng Cộng sản Việt Nam cho đến khi mất (7/1986). Giai đoạn ông lãnh đạo sau 1975 cũng là thời kỳ kinh tế khủng hoảng, mở đường cho đổi mới."],
  ev: ["su-lieu"], src: ["LSD", "TDBK"], rel: ["khang-chien-chong-my", "bao-cap"] },

{ id: "pham-van-dong", t: "Phạm Văn Đồng", k: "nhan-vat", p: "hien-dai", y: 1906, y2: 2000, yl: "1906 – 2000",
  s: "Thủ tướng lâu năm nhất (1955–1987), trưởng đoàn Việt Nam Dân chủ Cộng hòa tại Hội nghị Genève 1954.",
  b: ["Phạm Văn Đồng quê ở Đức Tân (Mộ Đức, Quảng Ngãi), tham gia Hội Việt Nam Cách mạng Thanh niên, bị tù ở Côn Đảo (1929–1936). Năm 1954, ông dẫn đầu phái đoàn Việt Nam Dân chủ Cộng hòa tại Hội nghị Genève.",
     "Ông làm Thủ tướng Chính phủ từ 1955 đến 1976, Thủ tướng nước Cộng hòa xã hội chủ nghĩa Việt Nam 1976–1981 và Chủ tịch Hội đồng Bộ trưởng 1981–1987. Ông mất năm 2000."],
  ev: ["su-lieu"], src: ["LSD", "TDBK"], rel: ["hiep-dinh-geneve", "thong-nhat"] },

{ id: "truong-chinh", t: "Trường Chinh", k: "nhan-vat", p: "hien-dai", y: 1907, y2: 1988, yl: "1907 – 1988",
  s: "Tổng Bí thư hai lần (1941–1956 và 1986), nhà lý luận của Đảng, người góp phần khởi xướng Đổi Mới.",
  b: ["Trường Chinh (Đặng Xuân Khu) quê ở Xuân Trường (Nam Định). Ông là Tổng Bí thư từ 1941, tác giả 'Đề cương về văn hóa Việt Nam' (1943) và 'Kháng chiến nhất định thắng lợi' (1947). Năm 1956, ông thôi chức Tổng Bí thư do những sai lầm trong cải cách ruộng đất.",
     "Ông giữ chức Chủ tịch Ủy ban Thường vụ Quốc hội (1960–1981), Chủ tịch Hội đồng Nhà nước (1981–1987). Sau khi Lê Duẩn mất, ông làm Tổng Bí thư (7–12/1986), chỉ đạo chuẩn bị đường lối đổi mới trình Đại hội VI."],
  ev: ["su-lieu"], src: ["LSD", "TDBK"], rel: ["cai-cach-ruong-dat", "doi-moi"] },

{ id: "nguyen-van-linh", t: "Nguyễn Văn Linh", k: "nhan-vat", p: "hien-dai", y: 1915, y2: 1998, yl: "1915 – 1998",
  s: "Tổng Bí thư thời kỳ đầu Đổi Mới (1986–1991).",
  b: ["Nguyễn Văn Linh (Nguyễn Văn Cúc) quê ở Hưng Yên, hoạt động chủ yếu ở miền Nam, từng là Bí thư Trung ương Cục miền Nam. Sau 1975, ông là Bí thư Thành ủy Thành phố Hồ Chí Minh, ủng hộ các thử nghiệm 'xé rào' trong sản xuất.",
     "Tại Đại hội VI (12/1986), ông được bầu làm Tổng Bí thư. Ông nổi tiếng với loạt bài 'Những việc cần làm ngay' ký bút danh N.V.L đăng trên báo Nhân Dân (1987–1990), phê phán tiêu cực trong bộ máy."],
  ev: ["su-lieu"], src: ["LSD", "TDBK", "LSVN:15"], rel: ["doi-moi"] },

{ id: "vo-van-kiet", t: "Võ Văn Kiệt", k: "nhan-vat", p: "hien-dai", y: 1922, y2: 2008, yl: "1922 – 2008",
  s: "Thủ tướng 1991–1997, người thúc đẩy các công trình hạ tầng lớn và hội nhập quốc tế.",
  b: ["Võ Văn Kiệt quê ở Vĩnh Long, tham gia hai cuộc kháng chiến ở Nam Bộ. Sau 1975, ông là Bí thư Thành ủy Thành phố Hồ Chí Minh, rồi Phó Chủ tịch Hội đồng Bộ trưởng.",
     "Trong thời gian làm Thủ tướng (1991–1997), ông chỉ đạo xây dựng đường dây tải điện 500 kV Bắc – Nam (hoàn thành 1994), cải tạo Quốc lộ 1, thúc đẩy bình thường hóa quan hệ với Mỹ và gia nhập ASEAN (1995)."],
  ev: ["su-lieu"], src: ["TDBK", "LSVN:15"], rel: ["hoi-nhap", "doi-moi"] },

{ id: "hien-phap", t: "Các bản Hiến pháp Việt Nam", k: "van-ban", p: "hien-dai", y: 1946, y2: 2025, yl: "1946 – 2025",
  s: "Năm bản Hiến pháp: 1946, 1959, 1980, 1992 và 2013, cùng các lần sửa đổi.",
  b: ["Hiến pháp 1946 (9/11/1946) là Hiến pháp đầu tiên, ghi nhận quyền tự do dân chủ và chế độ dân chủ cộng hòa. Hiến pháp 1959 thể chế hóa nhiệm vụ xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh thống nhất. Hiến pháp 1980 là Hiến pháp của nước Việt Nam thống nhất, mang đậm dấu ấn cơ chế tập trung bao cấp.",
     "Hiến pháp 1992 thể chế hóa đường lối Đổi Mới, thừa nhận kinh tế nhiều thành phần; được sửa đổi năm 2001. Hiến pháp 2013 đề cao quyền con người, quyền công dân. Năm 2025, Quốc hội sửa đổi, bổ sung một số điều của Hiến pháp 2013 để phục vụ việc tổ chức chính quyền địa phương hai cấp."],
  ev: ["su-lieu"], src: ["QH", "LSVN:15"], rel: ["nam-1946", "thong-nhat", "sap-xep-2025"] },

{ id: "covid-19", t: "Đại dịch COVID-19 ở Việt Nam", k: "su-kien", p: "hien-dai", y: 2020, y2: 2022, yl: "2020 – 2022",
  s: "Từ kiểm soát chặt chẽ năm 2020 đến làn sóng Delta năm 2021 và chiến lược thích ứng an toàn.",
  b: ["Ca bệnh đầu tiên được ghi nhận ngày 23/1/2020. Năm 2020, Việt Nam kiểm soát dịch tương đối hiệu quả nhờ truy vết, cách ly tập trung và đóng cửa biên giới sớm.",
     "Từ tháng 4/2021, biến thể Delta bùng phát mạnh, đặc biệt ở Thành phố Hồ Chí Minh và các tỉnh phía Nam; nhiều địa phương giãn cách xã hội kéo dài theo Chỉ thị 16. Chiến dịch tiêm chủng lớn nhất lịch sử được triển khai. Ngày 11/10/2021, Chính phủ ban hành Nghị quyết 128/NQ-CP về thích ứng an toàn, linh hoạt, kiểm soát hiệu quả dịch. Theo Bộ Y tế, cả nước ghi nhận hơn 43.000 ca tử vong."],
  ev: ["su-lieu"], src: ["BYT", "QH"], note: "Sự kiện gần đây, chưa có trong các bộ thông sử; số liệu lấy theo công bố của Bộ Y tế.", rel: ["hoi-nhap", "sap-xep-2025"] }
);
