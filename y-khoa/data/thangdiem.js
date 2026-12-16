/* Thang điểm lâm sàng – máy tính tương tác
   Mỗi mục: it = danh sách tiêu chí. {l,o:[[điểm,'mô tả']]} = chọn một; {l,p} = đánh dấu nếu có.
   res(s,v) trả [mức, diễn giải] với mức: ok | mid | high. Mục tính theo công thức dùng num/fn. */
(function(){
const R=(cls,t)=>[cls,t];
window.YK_SCORES=[
/* ===== THẦN KINH ===== */
{id:'gcs',k:'tk',t:'Thang điểm hôn mê Glasgow (GCS)',e:'Glasgow Coma Scale',it:[
 {l:'Mở mắt (E)',o:[[4,'Mở mắt tự nhiên'],[3,'Mở khi gọi'],[2,'Mở khi kích thích đau'],[1,'Không mở']]},
 {l:'Đáp ứng lời nói (V)',o:[[5,'Định hướng đúng'],[4,'Lú lẫn, trả lời sai'],[3,'Nói từ không thích hợp'],[2,'Âm thanh vô nghĩa, rên'],[1,'Không đáp ứng']]},
 {l:'Đáp ứng vận động (M)',o:[[6,'Làm đúng theo lệnh'],[5,'Đáp ứng đúng chỗ kích thích đau'],[4,'Co tay rụt lại khi đau'],[3,'Gấp cứng chi trên (mất vỏ)'],[2,'Duỗi cứng chi (mất não)'],[1,'Không đáp ứng']]}],
 res:(s,v)=>{const t=`E${v[0]}V${v[1]}M${v[2]} = ${s}. `;return s<=8?R('high',t+'Nặng – hôn mê: cân nhắc đặt nội khí quản bảo vệ đường thở'):s<=12?R('mid',t+'Trung bình'):R('ok',t+'Nhẹ')},
 s:[['Ứng dụng',['Đánh giá và theo dõi ý thức trong chấn thương sọ não, đột quỵ, ngộ độc, hôn mê chuyển hóa.','Luôn ghi riêng từng thành phần (ví dụ E2V3M5) – cùng tổng điểm nhưng tiên lượng khác nhau; M có giá trị tiên lượng mạnh nhất.']],
 ['Lưu ý – hạn chế',['Đặt nội khí quản/không nói được: ghi V = "T", không cộng gộp tùy tiện.','Kích thích đau tiêu chuẩn: ấn móng tay, ấn cơ thang, ấn hõm trên ổ mắt. Ghi đáp ứng tốt nhất của bên tốt nhất.','Trẻ <2 tuổi dùng thang Glasgow nhi (phần V thay đổi).']],
 ['Nguồn',['Teasdale & Jennett, Lancet 1974; cập nhật hướng dẫn chấm điểm 2014.']]],q:['GCS bao nhiêu thì xếp chấn thương sọ não nặng?','GCS ≤8.']},

{id:'nihss',k:'tk',t:'Thang điểm đột quỵ NIHSS',e:'NIH Stroke Scale',it:[
 {l:'1a. Mức ý thức',o:[[0,'Tỉnh táo'],[1,'Ngủ gà, đánh thức bằng kích thích nhẹ'],[2,'Lơ mơ, cần kích thích mạnh hoặc lặp lại'],[3,'Hôn mê, chỉ đáp ứng phản xạ hoặc không đáp ứng']]},
 {l:'1b. Hỏi tháng hiện tại và tuổi',o:[[0,'Đúng cả hai'],[1,'Đúng một'],[2,'Sai cả hai']]},
 {l:'1c. Làm theo lệnh (nhắm – mở mắt, nắm – mở tay)',o:[[0,'Làm đúng cả hai'],[1,'Làm đúng một'],[2,'Không làm được']]},
 {l:'2. Vận nhãn ngang',o:[[0,'Bình thường'],[1,'Liệt nhìn một phần'],[2,'Lệch mắt cưỡng bức hoặc liệt nhìn hoàn toàn']]},
 {l:'3. Thị trường',o:[[0,'Không mất thị trường'],[1,'Bán manh một phần'],[2,'Bán manh hoàn toàn'],[3,'Bán manh hai bên (kể cả mù vỏ)']]},
 {l:'4. Liệt mặt',o:[[0,'Bình thường'],[1,'Nhẹ (rãnh mũi má mờ, mất cân đối khi cười)'],[2,'Một phần (liệt gần hoàn toàn nửa mặt dưới)'],[3,'Hoàn toàn (cả trên và dưới, một hoặc hai bên)']]},
 {l:'5a. Vận động tay trái (giữ 90° ngồi / 45° nằm trong 10 giây)',o:[[0,'Không trôi'],[1,'Trôi nhưng không chạm giường'],[2,'Có cố chống trọng lực nhưng rơi chạm giường'],[3,'Không chống được trọng lực, rơi ngay'],[4,'Không cử động']]},
 {l:'5b. Vận động tay phải',o:[[0,'Không trôi'],[1,'Trôi nhưng không chạm giường'],[2,'Có cố chống trọng lực nhưng rơi chạm giường'],[3,'Không chống được trọng lực, rơi ngay'],[4,'Không cử động']]},
 {l:'6a. Vận động chân trái (giữ 30° trong 5 giây)',o:[[0,'Không trôi'],[1,'Trôi nhưng không chạm giường'],[2,'Có cố chống trọng lực nhưng rơi chạm giường'],[3,'Không chống được trọng lực'],[4,'Không cử động']]},
 {l:'6b. Vận động chân phải',o:[[0,'Không trôi'],[1,'Trôi nhưng không chạm giường'],[2,'Có cố chống trọng lực nhưng rơi chạm giường'],[3,'Không chống được trọng lực'],[4,'Không cử động']]},
 {l:'7. Thất điều chi (ngón tay – mũi, gót – gối)',o:[[0,'Không'],[1,'Ở một chi'],[2,'Ở hai chi']]},
 {l:'8. Cảm giác',o:[[0,'Bình thường'],[1,'Giảm nhẹ – vừa'],[2,'Mất nặng hoặc hoàn toàn']]},
 {l:'9. Ngôn ngữ',o:[[0,'Bình thường'],[1,'Mất ngôn ngữ nhẹ – vừa'],[2,'Mất ngôn ngữ nặng'],[3,'Câm, mất ngôn ngữ toàn bộ hoặc hôn mê']]},
 {l:'10. Rối loạn vận ngôn',o:[[0,'Bình thường'],[1,'Nhẹ – vừa, vẫn hiểu được'],[2,'Nặng, không hiểu được hoặc câm']]},
 {l:'11. Triệt tiêu – lãng quên nửa bên',o:[[0,'Không'],[1,'Ở một phương thức cảm giác'],[2,'Nặng hoặc ở nhiều phương thức']]}],
 res:s=>s===0?R('ok','0 – không có thiếu hụt đo được'):s<=4?R('ok',s+' – đột quỵ nhẹ'):s<=15?R('mid',s+' – trung bình'):s<=20?R('high',s+' – trung bình – nặng'):R('high',s+' – nặng'),
 s:[['Ứng dụng',['Lượng hóa thiếu hụt thần kinh, theo dõi diễn tiến, quyết định tiêu sợi huyết/lấy huyết khối. NIHSS ≥6 gợi ý tắc mạch lớn.','Đột quỵ nhẹ không gây tàn phế (NIHSS ≤5) có thể không cần tiêu sợi huyết; NIHSS ≤3 hoặc TIA nguy cơ cao → kháng kết tập kép 21 ngày.']],
 ['Lưu ý – hạn chế',['Chấm theo đáp ứng đầu tiên, không gợi ý. Chi bị cắt cụt/khớp cứng: ghi "không đánh giá được", không cộng.','Thiên về tuần hoàn trước và bán cầu ưu thế; đánh giá thấp đột quỵ tuần hoàn sau và xuất huyết não (không phản ánh tăng áp lực nội sọ).']],
 ['Nguồn',['Brott và cs., Stroke 1989; NINDS.']]],q:['NIHSS bao nhiêu gợi ý tắc mạch lớn?','≥6 điểm (cần chụp CTA).']},

{id:'ichscore',k:'tk',t:'Thang điểm ICH (xuất huyết não)',e:'ICH Score',it:[
 {l:'Glasgow lúc vào viện',o:[[0,'13–15'],[1,'5–12'],[2,'3–4']]},
 {l:'Thể tích khối máu tụ ≥30 mL (ABC/2)',p:1},{l:'Máu vào não thất',p:1},{l:'Vị trí dưới lều',p:1},{l:'Tuổi ≥80',p:1}],
 res:s=>{const m=[0,13,26,72,97,100,100][s];return R(s>=3?'high':s>=2?'mid':'ok',`${s} điểm – tử vong 30 ngày khoảng ${m}% (số liệu gốc)`)},
 s:[['Ứng dụng',['Phân tầng tiên lượng, chuẩn hóa giao tiếp và nghiên cứu.']],['Lưu ý – hạn chế',['Không dùng đơn độc để quyết định ngừng điều trị – dễ thành "lời tiên tri tự ứng nghiệm". AHA khuyến cáo hồi sức tích cực ít nhất 24 giờ đầu.']],['Nguồn',['Hemphill và cs., Stroke 2001.']]],q:['Thành phần nào của ICH score có thể được 2 điểm?','GCS 3–4.']},

{id:'mrs',k:'tk',t:'Thang điểm Rankin cải biên (mRS)',e:'Modified Rankin Scale',it:[
 {l:'Mức độ phụ thuộc',o:[[0,'Không triệu chứng'],[1,'Có triệu chứng nhưng không tàn tật đáng kể, làm được mọi việc thường ngày'],[2,'Tàn tật nhẹ: không làm được mọi hoạt động trước đây nhưng tự chăm sóc được'],[3,'Tàn tật vừa: cần trợ giúp một phần nhưng tự đi được'],[4,'Tàn tật khá nặng: không tự đi được, cần trợ giúp sinh hoạt'],[5,'Tàn tật nặng: nằm liệt giường, tiểu không tự chủ, cần chăm sóc liên tục'],[6,'Tử vong']]}],
 res:s=>s<=2?R('ok',`mRS ${s} – độc lập chức năng`):s<=4?R('mid',`mRS ${s} – phụ thuộc`):R('high',`mRS ${s}`),
 s:[['Ứng dụng',['Kết cục chuẩn ở 90 ngày sau đột quỵ; mRS 0–2 được coi là kết cục tốt. Cũng dùng đánh giá mức tàn tật trước đột quỵ khi cân nhắc tái tưới máu.']],['Nguồn',['van Swieten và cs., Stroke 1988.']]],q:['Kết cục tốt trong các thử nghiệm đột quỵ thường là mRS bao nhiêu?','mRS 0–2 ở ngày 90.']},

{id:'hunthess',k:'tk',t:'Phân độ Hunt – Hess (xuất huyết dưới nhện)',e:'Hunt and Hess grade',it:[
 {l:'Lâm sàng',o:[[1,'Độ I: không triệu chứng hoặc đau đầu nhẹ, cứng gáy nhẹ'],[2,'Độ II: đau đầu vừa – nặng, cứng gáy, không thiếu hụt thần kinh ngoài liệt dây sọ'],[3,'Độ III: ngủ gà, lú lẫn hoặc thiếu hụt khu trú nhẹ'],[4,'Độ IV: lơ mơ, liệt nửa người vừa – nặng, có thể duỗi cứng sớm'],[5,'Độ V: hôn mê sâu, duỗi cứng mất não, hấp hối']]}],
 res:s=>s<=2?R('ok',`Độ ${s} – tiên lượng tương đối tốt`):s===3?R('mid','Độ III'):R('high',`Độ ${s} – tiên lượng xấu`),
 s:[['Ứng dụng',['Tiên lượng và lên kế hoạch can thiệp phình mạch. Bổ sung bằng thang WFNS (dựa trên GCS) và thang Fisher cải biên (dự báo co thắt mạch).']],['Nguồn',['Hunt & Hess, J Neurosurg 1968.']]],q:['Xuất huyết dưới nhện kèm lú lẫn, thiếu hụt khu trú nhẹ là Hunt–Hess độ mấy?','Độ III.']},

{id:'wfns',k:'tk',t:'Phân độ WFNS (xuất huyết dưới nhện)',e:'WFNS grade',it:[
 {l:'GCS và thiếu hụt vận động',o:[[1,'Độ I: GCS 15, không thiếu hụt vận động'],[2,'Độ II: GCS 13–14, không thiếu hụt vận động'],[3,'Độ III: GCS 13–14, có thiếu hụt vận động'],[4,'Độ IV: GCS 7–12, có hoặc không thiếu hụt'],[5,'Độ V: GCS 3–6']]}],
 res:s=>s<=3?R(s<=2?'ok':'mid',`WFNS độ ${s}`):R('high',`WFNS độ ${s} – xuất huyết dưới nhện mức độ nặng ("poor grade")`),
 s:[['Ứng dụng',['Khách quan hơn Hunt–Hess vì dựa trên GCS. Độ IV–V được xếp là "poor grade".']],['Nguồn',['Drake, J Neurosurg 1988.']]],q:['WFNS độ IV tương ứng GCS bao nhiêu?','GCS 7–12.']},

{id:'abcd2',k:'tk',t:'Thang điểm ABCD² (cơn thiếu máu não thoáng qua)',e:'ABCD2 score',it:[
 {l:'Tuổi ≥60',p:1},{l:'HA ≥140/90 mmHg lúc đánh giá đầu tiên',p:1},
 {l:'Triệu chứng lâm sàng',o:[[0,'Khác'],[1,'Rối loạn lời nói không kèm yếu liệt'],[2,'Yếu liệt một bên']]},
 {l:'Thời gian triệu chứng',o:[[0,'<10 phút'],[1,'10–59 phút'],[2,'≥60 phút']]},{l:'Đái tháo đường',p:1}],
 res:s=>s<=3?R('ok',`${s} – nguy cơ thấp (đột quỵ 2 ngày ~1%)`):s<=5?R('mid',`${s} – nguy cơ trung bình (~4,1%)`):R('high',`${s} – nguy cơ cao (~8,1%)`),
 s:[['Ứng dụng',['Phân tầng nguy cơ đột quỵ sớm sau TIA.']],['Lưu ý – hạn chế',['Hướng dẫn hiện nay (AHA, ESO) khuyến cáo đánh giá khẩn mọi TIA bằng hình ảnh mạch máu và MRI, không chỉ dựa vào ABCD². Hẹp ĐM cảnh, rung nhĩ làm tăng nguy cơ dù điểm thấp.']],['Nguồn',['Johnston và cs., Lancet 2007.']]],q:['Yếu tố nào trong ABCD² được 2 điểm?','Yếu liệt một bên; thời gian ≥60 phút.']},

/* ===== TIM MẠCH ===== */
{id:'killip',k:'tm',t:'Phân độ Killip (nhồi máu cơ tim)',e:'Killip classification',it:[
 {l:'Lâm sàng',o:[[1,'I: không có dấu hiệu suy tim'],[2,'II: ran ẩm ≤½ phế trường, T3, TM cổ nổi'],[3,'III: phù phổi cấp (ran >½ phế trường)'],[4,'IV: sốc tim (HA tâm thu <90, giảm tưới máu)']]}],
 res:s=>{const m={1:'6%',2:'17%',3:'38%',4:'81%'}[s];return R(s===1?'ok':s===2?'mid':'high',`Killip ${['','I','II','III','IV'][s]} – tử vong bệnh viện ~${m} (số liệu gốc 1967, hiện nay thấp hơn nhiều nhờ tái tưới máu)`)},
 s:[['Ứng dụng',['Tiên lượng nhanh tại giường ở bệnh nhân nhồi máu cơ tim; là thành phần của thang GRACE.']],['Nguồn',['Killip & Kimball, Am J Cardiol 1967.']]],q:['Killip III là gì?','Phù phổi cấp.']},

{id:'timi',k:'tm',t:'Thang điểm TIMI (đau thắt ngực không ổn định / NSTEMI)',e:'TIMI risk score UA/NSTEMI',it:[
 {l:'Tuổi ≥65',p:1},{l:'≥3 yếu tố nguy cơ bệnh mạch vành',p:1},{l:'Hẹp mạch vành đã biết ≥50%',p:1},{l:'Dùng aspirin trong 7 ngày qua',p:1},{l:'≥2 cơn đau thắt ngực trong 24 giờ',p:1},{l:'ST lệch ≥0,5 mm',p:1},{l:'Tăng chất chỉ điểm tim',p:1}],
 res:s=>{const m=s<=1?'4,7':s===2?'8,3':s===3?'13,2':s===4?'19,9':s===5?'26,2':'40,9';return R(s<=2?'ok':s<=4?'mid':'high',`${s} điểm – biến cố (tử vong, nhồi máu, tái thông khẩn) 14 ngày ~${m}%`)},
 s:[['Ứng dụng',['Phân tầng nguy cơ NSTE-ACS; điểm cao hưởng lợi nhiều hơn từ chiến lược can thiệp sớm.']],['Lưu ý',['ESC khuyến cáo GRACE để quyết định thời điểm chụp mạch; TIMI dễ tính tại giường.']],['Nguồn',['Antman và cs., JAMA 2000.']]],q:['TIMI UA/NSTEMI có bao nhiêu tiêu chí?','7 tiêu chí, mỗi tiêu chí 1 điểm.']},

{id:'heart',k:'tm',t:'Thang điểm HEART (đau ngực tại cấp cứu)',e:'HEART score',it:[
 {l:'H – Bệnh sử',o:[[0,'Ít nghi ngờ'],[1,'Nghi ngờ vừa'],[2,'Nghi ngờ cao']]},
 {l:'E – ECG',o:[[0,'Bình thường'],[1,'Rối loạn tái cực không đặc hiệu, block nhánh, dày thất trái, nhịp máy'],[2,'ST chênh xuống có ý nghĩa']]},
 {l:'A – Tuổi',o:[[0,'<45'],[1,'45–64'],[2,'≥65']]},
 {l:'R – Yếu tố nguy cơ',o:[[0,'Không có'],[1,'1–2 yếu tố'],[2,'≥3 yếu tố hoặc bệnh xơ vữa đã biết']]},
 {l:'T – Troponin lần đầu',o:[[0,'≤ ngưỡng bình thường'],[1,'1–3 lần ngưỡng'],[2,'>3 lần ngưỡng']]}],
 res:s=>s<=3?R('ok',`${s} – nguy cơ thấp (MACE 6 tuần ~1,7%): cân nhắc cho về, theo dõi ngoại trú`):s<=6?R('mid',`${s} – trung bình (~16,6%): theo dõi, làm thêm thăm dò`):R('high',`${s} – cao (~50%): xử trí xâm lấn sớm`),
 s:[['Ứng dụng',['Quyết định xuất viện an toàn ở bệnh nhân đau ngực không có ST chênh lên.']],['Lưu ý',['Kết hợp với quy trình troponin hs 0/1 giờ hoặc 0/2 giờ.']],['Nguồn',['Six và cs., Neth Heart J 2008; Backus và cs. 2013.']]],q:['HEART bao nhiêu được xếp nguy cơ thấp?','0–3 điểm.']},

{id:'cha2ds2va',k:'tm',t:'Thang điểm CHA₂DS₂-VA (rung nhĩ)',e:'CHA2DS2-VA (ESC 2024)',it:[
 {l:'Suy tim (hoặc rối loạn chức năng thất trái)',p:1},{l:'Tăng huyết áp',p:1},
 {l:'Tuổi',o:[[0,'<65'],[1,'65–74'],[2,'≥75']]},
 {l:'Đái tháo đường',p:1},{l:'Tiền sử đột quỵ / TIA / huyết khối tắc mạch',p:2},{l:'Bệnh mạch máu (nhồi máu cơ tim, bệnh ĐM ngoại biên, mảng xơ vữa ĐM chủ)',p:1}],
 res:s=>s===0?R('ok','0 – không cần chống đông'):s===1?R('mid','1 – nên cân nhắc chống đông (IIa)'):R('high',s+' – khuyến cáo chống đông (I)'),
 s:[['Ứng dụng',['ESC 2024 bỏ yếu tố giới nữ (thang CHA₂DS₂-VASc cũ cộng 1 điểm cho nữ).','Không áp dụng cho rung nhĩ kèm van cơ học hoặc hẹp hai lá vừa – nặng: luôn chống đông bằng kháng vitamin K.']],['Nguồn',['ESC Guidelines for AF 2024.']]],q:['ESC 2024 đã bỏ yếu tố nào khỏi CHA₂DS₂-VASc?','Giới nữ (Sc).']},

{id:'hasbled',k:'tm',t:'Thang điểm HAS-BLED (nguy cơ chảy máu)',e:'HAS-BLED',it:[
 {l:'H – THA không kiểm soát (HA tâm thu >160 mmHg)',p:1},{l:'A – Chức năng thận bất thường (lọc máu, ghép thận, creatinin ≥200 µmol/L)',p:1},{l:'A – Chức năng gan bất thường (xơ gan, bilirubin >2 lần, men gan >3 lần)',p:1},{l:'S – Tiền sử đột quỵ',p:1},{l:'B – Tiền sử chảy máu hoặc cơ địa chảy máu',p:1},{l:'L – INR dao động (thời gian trong ngưỡng <60%)',p:1},{l:'E – Tuổi >65',p:1},{l:'D – Thuốc: kháng tiểu cầu, NSAID',p:1},{l:'D – Rượu ≥8 đơn vị/tuần',p:1}],
 res:s=>s>=3?R('high',s+' – nguy cơ chảy máu cao: sửa các yếu tố thay đổi được, theo dõi sát (không phải lý do để ngừng chống đông)'):R('ok',s+' – nguy cơ thấp – trung bình'),
 s:[['Ứng dụng',['Nhận diện và sửa các yếu tố nguy cơ chảy máu thay đổi được (HA, thuốc, rượu, INR).']],['Nguồn',['Pisters và cs., Chest 2010.']]],q:['HAS-BLED ≥3 có nghĩa là phải ngừng chống đông?','Không – nghĩa là cần sửa yếu tố nguy cơ và theo dõi sát hơn.']},

/* ===== HÔ HẤP – HUYẾT KHỐI ===== */
{id:'wellsdvt',k:'hh',t:'Thang điểm Wells – huyết khối tĩnh mạch sâu',e:'Wells score for DVT',it:[
 {l:'Ung thư đang hoạt động (điều trị trong 6 tháng hoặc điều trị giảm nhẹ)',p:1},{l:'Liệt, yếu hoặc bó bột chi dưới gần đây',p:1},{l:'Nằm liệt giường >3 ngày hoặc đại phẫu trong 12 tuần',p:1},{l:'Đau khu trú dọc đường đi tĩnh mạch sâu',p:1},{l:'Sưng toàn bộ chân',p:1},{l:'Bắp chân sưng >3 cm so với bên kia (đo dưới lồi củ chày 10 cm)',p:1},{l:'Phù ấn lõm chỉ ở chân có triệu chứng',p:1},{l:'Tĩnh mạch nông bàng hệ (không phải giãn tĩnh mạch)',p:1},{l:'Tiền sử huyết khối tĩnh mạch sâu',p:1},{l:'Có chẩn đoán khác ít nhất cũng có khả năng như huyết khối tĩnh mạch sâu',p:-2}],
 res:s=>s>=2?R('high',s+' – có khả năng: siêu âm Doppler tĩnh mạch'):R('ok',s+' – ít khả năng: làm D-dimer, âm tính thì loại trừ'),
 s:[['Nguồn',['Wells và cs., NEJM 2003.']]],q:['Tiêu chí nào trừ 2 điểm trong Wells DVT?','Có chẩn đoán khác có khả năng tương đương hoặc cao hơn.']},

{id:'wellspe',k:'hh',t:'Thang điểm Wells – thuyên tắc phổi',e:'Wells score for PE',it:[
 {l:'Dấu hiệu lâm sàng của huyết khối tĩnh mạch sâu',p:3},{l:'Thuyên tắc phổi là chẩn đoán nhiều khả năng nhất',p:3},{l:'Nhịp tim >100 lần/phút',p:1.5},{l:'Bất động ≥3 ngày hoặc phẫu thuật trong 4 tuần',p:1.5},{l:'Tiền sử huyết khối tĩnh mạch sâu / thuyên tắc phổi',p:1.5},{l:'Ho ra máu',p:1},{l:'Ung thư',p:1}],
 res:s=>s>4?R('high',s+' – có khả năng thuyên tắc phổi (>4): chụp CT mạch phổi'):R('ok',s+' – ít khả năng (≤4): D-dimer (hiệu chỉnh theo tuổi)'),
 s:[['Ứng dụng',['Mô hình 3 mức: <2 thấp, 2–6 trung bình, >6 cao. Xác suất thấp + PERC âm tính có thể loại trừ không cần D-dimer.']],['Nguồn',['Wells và cs., Thromb Haemost 2000.']]],q:['Ngưỡng Wells PE phân đôi "có khả năng"?','>4 điểm.']},

{id:'spesi',k:'hh',t:'Thang điểm sPESI (thuyên tắc phổi rút gọn)',e:'Simplified PESI',it:[
 {l:'Tuổi >80',p:1},{l:'Ung thư',p:1},{l:'Bệnh tim – phổi mạn tính (suy tim, bệnh phổi mạn)',p:1},{l:'Nhịp tim ≥110 lần/phút',p:1},{l:'HA tâm thu <100 mmHg',p:1},{l:'SpO₂ <90%',p:1}],
 res:s=>s===0?R('ok','0 – nguy cơ thấp (tử vong 30 ngày ~1%): cân nhắc điều trị ngoại trú/xuất viện sớm'):R('high',s+' – không thuộc nguy cơ thấp (~10,9%): đánh giá thất phải và troponin'),
 s:[['Nguồn',['Jiménez và cs., Arch Intern Med 2010; ESC 2019.']]],q:['sPESI = 0 có ý nghĩa gì?','Nguy cơ thấp, có thể cân nhắc điều trị ngoại trú.']},

{id:'curb65',k:'hh',t:'Thang điểm CURB-65 (viêm phổi cộng đồng)',e:'CURB-65',it:[
 {l:'C – Lú lẫn mới xuất hiện',p:1},{l:'U – Ure máu >7 mmol/L',p:1},{l:'R – Nhịp thở ≥30 lần/phút',p:1},{l:'B – HA tâm thu <90 hoặc tâm trương ≤60 mmHg',p:1},{l:'65 – Tuổi ≥65',p:1}],
 res:s=>s<=1?R('ok',s+' – tử vong <3%: cân nhắc điều trị ngoại trú'):s===2?R('mid','2 – ~9%: nhập viện'):R('high',s+' – 15–40%: viêm phổi nặng, cân nhắc ICU'),
 s:[['Nguồn',['Lim và cs., Thorax 2003; BTS.']]],q:['CURB-65 bao nhiêu nên nhập viện?','≥2 điểm.']},

{id:'centor',k:'hh',t:'Thang điểm Centor – McIsaac (viêm họng)',e:'Centor/McIsaac score',it:[
 {l:'Amidan sưng hoặc có xuất tiết',p:1},{l:'Hạch cổ trước sưng đau',p:1},{l:'Sốt >38 °C',p:1},{l:'Không ho',p:1},
 {l:'Tuổi',o:[[1,'3–14'],[0,'15–44'],[-1,'≥45']]}],
 res:s=>s<=1?R('ok',s+' – nguy cơ liên cầu nhóm A thấp: không xét nghiệm, không kháng sinh'):s<=3?R('mid',s+' – làm test nhanh/cấy họng, chỉ dùng kháng sinh nếu dương tính'):R('high',s+' – nguy cơ cao: test nhanh hoặc điều trị theo kinh nghiệm'),
 s:[['Liều thuốc tham khảo',['Amoxicillin 50 mg/kg/ngày (tối đa 1 g) một lần hoặc chia 2, 10 ngày; Penicillin V 250 mg × 2–3 (trẻ) / 500 mg × 2 (người lớn); Benzathin penicillin G 600.000 UI (<27 kg) hoặc 1,2 triệu UI TB một liều.']],['Nguồn',['McIsaac và cs., CMAJ 1998; IDSA 2012.']]],q:['Thang McIsaac trừ điểm khi nào?','Tuổi ≥45: −1 điểm.']},

/* ===== HỒI SỨC – CẢNH BÁO SỚM ===== */
{id:'qsofa',k:'hs',t:'qSOFA (sàng lọc nhiễm khuẩn huyết)',e:'quick SOFA',it:[{l:'Nhịp thở ≥22 lần/phút',p:1},{l:'Rối loạn ý thức (GCS <15)',p:1},{l:'HA tâm thu ≤100 mmHg',p:1}],
 res:s=>s>=2?R('high',s+' – nguy cơ kết cục xấu cao: đánh giá rối loạn chức năng cơ quan (SOFA), lactat'):R('ok',s+' – chưa loại trừ nhiễm khuẩn huyết'),
 s:[['Lưu ý',['SSC 2021 khuyến cáo không dùng qSOFA đơn độc để sàng lọc so với SIRS, NEWS hay MEWS.']],['Nguồn',['Seymour và cs., JAMA 2016.']]],q:['qSOFA gồm ba tiêu chí nào?','Thở ≥22, rối loạn ý thức, HA tâm thu ≤100.']},

{id:'news2',k:'hs',t:'Thang điểm cảnh báo sớm NEWS2',e:'National Early Warning Score 2',it:[
 {l:'Nhịp thở (lần/phút)',o:[[3,'≤8'],[1,'9–11'],[0,'12–20'],[2,'21–24'],[3,'≥25']]},
 {l:'SpO₂ – thang 1 (%)',o:[[3,'≤91'],[2,'92–93'],[1,'94–95'],[0,'≥96']]},
 {l:'Thở khí trời hay oxy',o:[[0,'Khí trời'],[2,'Đang thở oxy']]},
 {l:'HA tâm thu (mmHg)',o:[[3,'≤90'],[2,'91–100'],[1,'101–110'],[0,'111–219'],[3,'≥220']]},
 {l:'Mạch (lần/phút)',o:[[3,'≤40'],[1,'41–50'],[0,'51–90'],[1,'91–110'],[2,'111–130'],[3,'≥131']]},
 {l:'Ý thức',o:[[0,'Tỉnh (A)'],[3,'Lú lẫn mới, đáp ứng lời nói, đau hoặc không đáp ứng (C/V/P/U)']]},
 {l:'Nhiệt độ (°C)',o:[[3,'≤35,0'],[1,'35,1–36,0'],[0,'36,1–38,0'],[1,'38,1–39,0'],[2,'≥39,1']]}],
 res:(s,v)=>s>=7?R('high',s+' – NGUY CƠ CAO: đáp ứng cấp cứu, báo đội hồi sức, theo dõi liên tục'):s>=5?R('high',s+' – trung bình: bác sĩ đánh giá khẩn, theo dõi tối thiểu mỗi giờ'):v.includes(3)?R('mid',s+' – có một chỉ số 3 điểm: bác sĩ đánh giá khẩn tại khoa'):s>=1?R('ok',s+' – thấp: điều dưỡng đánh giá, theo dõi tối thiểu mỗi 4–6 giờ'):R('ok','0 – theo dõi tối thiểu mỗi 12 giờ'),
 s:[['Ứng dụng',['Phát hiện sớm bệnh nhân xấu đi trên khoa phòng; dùng được cho bệnh nhân đột quỵ cấp, nhiễm khuẩn.','Thang SpO₂ 2 (đích 88–92%) dành cho suy hô hấp tăng CO₂ đã xác định – máy tính này dùng thang 1.']],['Nguồn',['Royal College of Physicians, NEWS2 (2017).']]],q:['NEWS2 bao nhiêu là nguy cơ cao?','≥7 điểm.']},

/* ===== TIÊU HÓA – GAN ===== */
{id:'childpugh',k:'th',t:'Phân loại Child – Pugh',e:'Child–Turcotte–Pugh',it:[
 {l:'Bilirubin toàn phần (µmol/L)',o:[[1,'<34'],[2,'34–50'],[3,'>50']]},
 {l:'Albumin (g/L)',o:[[1,'>35'],[2,'28–35'],[3,'<28']]},
 {l:'INR',o:[[1,'<1,7'],[2,'1,7–2,3'],[3,'>2,3']]},
 {l:'Cổ trướng',o:[[1,'Không'],[2,'Ít – kiểm soát bằng thuốc'],[3,'Vừa – nhiều / kháng trị']]},
 {l:'Bệnh não gan',o:[[1,'Không'],[2,'Độ I–II'],[3,'Độ III–IV']]}],
 res:s=>s<=6?R('ok',`${s} – Child A (sống 1 năm ~100%, 2 năm ~85%)`):s<=9?R('mid',`${s} – Child B (~80% / ~60%)`):R('high',`${s} – Child C (~45% / ~35%)`),
 s:[['Ứng dụng',['Tiên lượng xơ gan, chỉnh liều thuốc chuyển hóa qua gan, đánh giá nguy cơ phẫu thuật.','Xơ gan ứ mật nguyên phát dùng ngưỡng bilirubin khác (17–68 / 68–170 / >170 µmol/L).']],['Nguồn',['Pugh và cs., Br J Surg 1973.']]],q:['Child–Pugh C là bao nhiêu điểm?','10–15 điểm.']},

{id:'meldna',k:'th',t:'MELD-Na (bệnh gan giai đoạn cuối)',e:'MELD-Na',num:[['cr','Creatinin','µmol/L',1],['bil','Bilirubin toàn phần','µmol/L',1],['inr','INR','',0.01],['na','Natri máu','mmol/L',1]],chk:[['hd','Lọc máu ≥2 lần trong tuần qua (hoặc lọc liên tục ≥24 giờ)']],
 fn:v=>{if(!(v.cr>0&&v.bil>0&&v.inr>0&&v.na>0))return null;let cr=v.cr/88.4,bil=v.bil/17.1,inr=v.inr;cr=Math.min(Math.max(cr,1),4);if(v.hd)cr=4;bil=Math.max(bil,1);inr=Math.max(inr,1);let m=0.957*Math.log(cr)+0.378*Math.log(bil)+1.120*Math.log(inr)+0.643;m=Math.round(m*10*10)/10;let na=Math.min(Math.max(v.na,125),137);let f=m>11?m+1.32*(137-na)-0.033*m*(137-na):m;f=Math.round(f);const mort=f<10?'~2%':f<20?'~6%':f<30?'~20%':f<40?'~53%':'~71%';return [f,f>=20?'high':f>=10?'mid':'ok',`MELD-Na ${f} – tử vong 90 ngày ước tính ${mort} (theo số liệu MELD kinh điển)`]},
 s:[['Ứng dụng',['Ưu tiên ghép gan; tiên lượng trước TIPS, phẫu thuật ở bệnh nhân xơ gan.','Từ 2023 UNOS chuyển sang MELD 3.0 (thêm giới tính, albumin) – MELD-Na vẫn được dùng rộng rãi.']],['Cách tính',['Đổi đơn vị: creatinin µmol/L ÷ 88,4; bilirubin µmol/L ÷ 17,1. Giá trị <1 lấy bằng 1; creatinin tối đa 4 mg/dL; natri giới hạn 125–137 mmol/L.']],['Nguồn',['Kim và cs., NEJM 2008; OPTN 2016.']]],q:['Khi nào MELD-Na hiệu chỉnh theo natri?','Khi MELD ban đầu >11.']},

{id:'blatchford',k:'th',t:'Thang điểm Glasgow – Blatchford (xuất huyết tiêu hóa trên)',e:'Glasgow–Blatchford score',it:[
 {l:'Ure máu (mmol/L)',o:[[0,'<6,5'],[2,'6,5–7,9'],[3,'8,0–9,9'],[4,'10,0–24,9'],[6,'≥25']]},
 {l:'Hemoglobin (g/L)',o:[[0,'Nam ≥130 / Nữ ≥120'],[1,'Nam 120–129'],[3,'Nam 100–119'],[1,'Nữ 100–119'],[6,'<100 (cả hai giới)']]},
 {l:'HA tâm thu (mmHg)',o:[[0,'≥110'],[1,'100–109'],[2,'90–99'],[3,'<90']]},
 {l:'Mạch ≥100 lần/phút',p:1},{l:'Đi ngoài phân đen',p:1},{l:'Ngất',p:2},{l:'Bệnh gan',p:2},{l:'Suy tim',p:2}],
 res:s=>s<=1?R('ok',s+' – nguy cơ rất thấp: có thể xử trí ngoại trú, nội soi sau'):s<=6?R('mid',s+' – nhập viện, nội soi trong 24 giờ'):R('high',s+' – nguy cơ cao cần can thiệp (truyền máu, nội soi can thiệp, phẫu thuật)'),
 s:[['Ứng dụng',['Đánh giá trước nội soi; dùng để xác định bệnh nhân có thể cho về an toàn (≤1 điểm theo khuyến cáo quốc tế).']],['Nguồn',['Blatchford và cs., Lancet 2000; ACG 2021.']]],q:['GBS bao nhiêu cho phép xử trí ngoại trú?','0–1 điểm.']},

{id:'rockall',k:'th',t:'Thang điểm Rockall đầy đủ (sau nội soi)',e:'Complete Rockall score',it:[
 {l:'Tuổi',o:[[0,'<60'],[1,'60–79'],[2,'≥80']]},
 {l:'Sốc',o:[[0,'Không (mạch <100, HA tâm thu ≥100)'],[1,'Mạch ≥100, HA tâm thu ≥100'],[2,'HA tâm thu <100']]},
 {l:'Bệnh kèm theo',o:[[0,'Không'],[2,'Suy tim, bệnh tim thiếu máu, bệnh nặng khác'],[3,'Suy thận, suy gan, ung thư di căn']]},
 {l:'Chẩn đoán nội soi',o:[[0,'Mallory–Weiss hoặc không thấy tổn thương'],[1,'Các chẩn đoán khác'],[2,'Ung thư đường tiêu hóa trên']]},
 {l:'Dấu hiệu chảy máu gần đây',o:[[0,'Không, hoặc chỉ có chấm đen'],[2,'Máu trong ống tiêu hóa, cục máu đông bám, mạch máu lộ hoặc đang phun']]}],
 res:s=>s<=2?R('ok',s+' – nguy cơ thấp (tái chảy máu và tử vong thấp)'):s<=7?R('mid',s+' – trung bình'):R('high',s+' – cao (tử vong có thể >25–40%)'),
 s:[['Nguồn',['Rockall và cs., Gut 1996.']]],q:['Rockall đầy đủ khác Rockall lâm sàng ở chỗ nào?','Có thêm hai thành phần nội soi: chẩn đoán và dấu hiệu chảy máu gần đây.']},

{id:'bisap',k:'th',t:'Thang điểm BISAP (viêm tụy cấp)',e:'BISAP',it:[
 {l:'B – Ure máu >8,9 mmol/L (BUN >25 mg/dL)',p:1},{l:'I – Rối loạn ý thức',p:1},{l:'S – SIRS (≥2 tiêu chuẩn)',p:1},{l:'A – Tuổi >60',p:1},{l:'P – Tràn dịch màng phổi',p:1}],
 res:s=>s>=3?R('high',s+' – tăng nguy cơ tử vong (~5–20%) và suy tạng: theo dõi tích cực'):R('ok',s+' – nguy cơ thấp (tử vong <2%)'),
 s:[['Ứng dụng',['Tính trong 24 giờ đầu; đơn giản hơn Ranson (cần 48 giờ) và APACHE II.']],['Nguồn',['Wu và cs., Gut 2008.']]],q:['BISAP gồm những yếu tố nào?','Ure >8,9 mmol/L, rối loạn ý thức, SIRS, tuổi >60, tràn dịch màng phổi.']},

{id:'alvarado',k:'th',t:'Thang điểm Alvarado (viêm ruột thừa)',e:'Alvarado score',it:[
 {l:'Đau di chuyển xuống hố chậu phải',p:1},{l:'Chán ăn',p:1},{l:'Buồn nôn / nôn',p:1},{l:'Đau hố chậu phải',p:2},{l:'Phản ứng dội',p:1},{l:'Sốt ≥37,3 °C',p:1},{l:'Bạch cầu >10 G/L',p:2},{l:'Bạch cầu đa nhân chuyển trái (>75%)',p:1}],
 res:s=>s<=4?R('ok',s+' – ít khả năng viêm ruột thừa'):s<=6?R('mid',s+' – nghi ngờ: chẩn đoán hình ảnh (siêu âm, CT)'):R('high',s+' – khả năng cao: hội chẩn ngoại khoa'),
 s:[['Nguồn',['Alvarado, Ann Emerg Med 1986; WSES Jerusalem guidelines 2020.']]],q:['Điểm Alvarado tối đa?','10 điểm.']},

/* ===== SẢN ===== */
{id:'apgar',k:'san',t:'Chỉ số Apgar',e:'Apgar score',it:[
 {l:'Màu da',o:[[0,'Tím hoặc tái toàn thân'],[1,'Thân hồng, đầu chi tím'],[2,'Hồng hào toàn thân']]},
 {l:'Nhịp tim',o:[[0,'Không có'],[1,'<100 lần/phút'],[2,'≥100 lần/phút']]},
 {l:'Phản xạ (kích thích)',o:[[0,'Không đáp ứng'],[1,'Nhăn mặt'],[2,'Khóc, ho, hắt hơi']]},
 {l:'Trương lực cơ',o:[[0,'Mềm nhũn'],[1,'Gấp chi ít'],[2,'Cử động tích cực']]},
 {l:'Hô hấp',o:[[0,'Không thở'],[1,'Chậm, không đều, khóc yếu'],[2,'Khóc to, thở tốt']]}],
 res:s=>s>=7?R('ok',s+' – bình thường'):s>=4?R('mid',s+' – thấp vừa: hỗ trợ, đánh giá lại'):R('high',s+' – rất thấp'),
 s:[['Lưu ý',['Đánh giá ở phút 1 và 5 (tiếp tục mỗi 5 phút đến 20 phút nếu <7). Không dùng Apgar để quyết định bắt đầu hồi sức – hồi sức dựa vào nhịp thở, nhịp tim, trương lực ngay sau sinh.']],['Nguồn',['Apgar 1953; AAP/ACOG 2015.']]],q:['Có chờ chỉ số Apgar phút 1 để bắt đầu hồi sức không?','Không.']},

{id:'bishop',k:'san',t:'Chỉ số Bishop (đánh giá cổ tử cung)',e:'Bishop score',it:[
 {l:'Độ mở cổ tử cung (cm)',o:[[0,'Đóng'],[1,'1–2'],[2,'3–4'],[3,'≥5']]},
 {l:'Độ xóa (%)',o:[[0,'0–30'],[1,'40–50'],[2,'60–70'],[3,'≥80']]},
 {l:'Độ lọt (so với gai hông)',o:[[0,'−3'],[1,'−2'],[2,'−1, 0'],[3,'+1, +2']]},
 {l:'Mật độ cổ tử cung',o:[[0,'Chắc'],[1,'Trung bình'],[2,'Mềm']]},
 {l:'Hướng cổ tử cung',o:[[0,'Sau'],[1,'Trung gian'],[2,'Trước']]}],
 res:s=>s>=8?R('ok',s+' – cổ tử cung thuận lợi: khởi phát chuyển dạ bằng oxytocin/bấm ối nhiều khả năng thành công'):s>=6?R('mid',s+' – trung gian'):R('high',s+' – không thuận lợi: cần làm chín muồi cổ tử cung (misoprostol, dinoproston, bóng Foley)'),
 s:[['Liều thuốc tham khảo',['Misoprostol 25 µg đặt âm đạo mỗi 3–6 giờ (hoặc 25 µg uống mỗi 2 giờ) – không dùng khi có sẹo mổ tử cung.','Oxytocin truyền khởi đầu 1–2 mUI/phút, tăng 1–2 mUI/phút mỗi 30 phút (tối đa thường 20–40 mUI/phút).']],['Nguồn',['Bishop, Obstet Gynecol 1964; ACOG.']]],q:['Bishop bao nhiêu được coi là thuận lợi?','≥8 điểm.']},

/* ===== NHI ===== */
{id:'silverman',k:'nhi',t:'Chỉ số Silverman (suy hô hấp sơ sinh)',e:'Silverman–Andersen score',it:[
 {l:'Di động ngực – bụng',o:[[0,'Cùng chiều'],[1,'Ngực di động kém hơn bụng'],[2,'Ngược chiều (bập bênh)']]},
 {l:'Co kéo cơ liên sườn',o:[[0,'Không'],[1,'Ít'],[2,'Rõ']]},
 {l:'Lõm hõm ức',o:[[0,'Không'],[1,'Ít'],[2,'Rõ']]},
 {l:'Phập phồng cánh mũi',o:[[0,'Không'],[1,'Ít'],[2,'Rõ']]},
 {l:'Thở rên',o:[[0,'Không'],[1,'Nghe bằng ống nghe'],[2,'Nghe bằng tai thường']]}],
 res:s=>s<=3?R('ok',s+' – không hoặc suy hô hấp nhẹ'):s<=6?R('mid',s+' – suy hô hấp vừa: hỗ trợ hô hấp (CPAP)'):R('high',s+' – suy hô hấp nặng, dọa ngừng thở'),
 s:[['Lưu ý',['Điểm càng cao càng nặng (ngược với Apgar). Kết hợp SpO₂ trước – sau ống động mạch, khí máu.']],['Nguồn',['Silverman & Andersen, Pediatrics 1956.']]],q:['Silverman ≥7 có ý nghĩa gì?','Suy hô hấp nặng.']},

{id:'westley',k:'nhi',t:'Thang điểm Westley (viêm thanh khí quản – croup)',e:'Westley croup score',it:[
 {l:'Ý thức',o:[[0,'Bình thường, kể cả ngủ'],[5,'Mất định hướng']]},
 {l:'Tím tái',o:[[0,'Không'],[4,'Khi kích thích'],[5,'Khi nằm yên']]},
 {l:'Thở rít',o:[[0,'Không'],[1,'Khi kích thích'],[2,'Khi nằm yên']]},
 {l:'Thông khí',o:[[0,'Bình thường'],[1,'Giảm'],[2,'Giảm nhiều']]},
 {l:'Co kéo',o:[[0,'Không'],[1,'Nhẹ'],[2,'Vừa'],[3,'Nặng']]}],
 res:s=>s<=2?R('ok',s+' – nhẹ: Dexamethason uống, cho về'):s<=7?R('mid',s+' – trung bình: Dexamethason + khí dung Adrenalin, theo dõi'):s<=11?R('high',s+' – nặng: Adrenalin khí dung nhắc lại, nhập viện'):R('high',s+' – dọa suy hô hấp: hồi sức, chuẩn bị đặt ống nội khí quản cỡ nhỏ hơn'),
 s:[['Liều thuốc tham khảo',['Dexamethason 0,15–0,6 mg/kg uống/TB/TM một liều (tối đa 16 mg).','Adrenalin khí dung: 0,5 mL/kg dung dịch 1:1.000 (tối đa 5 mL) – theo dõi ≥2 giờ sau vì có thể tái phát.']],['Nguồn',['Westley và cs., Am J Dis Child 1978.']]],q:['Liều dexamethason trong croup?','0,15–0,6 mg/kg một liều (tối đa 16 mg).']},

/* ===== CHẤN THƯƠNG – BỎNG ===== */
{id:'baux',k:'ct',t:'Chỉ số Baux cải biên (bỏng)',e:'Revised Baux score',num:[['age','Tuổi','năm',1],['tbsa','Diện tích bỏng (độ II trở lên)','%',1]],chk:[['inh','Bỏng đường hô hấp']],
 fn:v=>{if(!(v.age>=0&&v.tbsa>=0)||isNaN(v.age)||isNaN(v.tbsa))return null;const s=Math.round(v.age+v.tbsa+(v.inh?17:0));return [s,s>=130?'high':s>=100?'mid':'ok',`Baux cải biên ${s}. `+(s>=130?'Tiên lượng rất nặng (ngưỡng tử vong 50% ở nhiều trung tâm khoảng 110–130).':s>=100?'Nguy cơ tử vong đáng kể.':'Nguy cơ tử vong thấp – trung bình.')]},
 s:[['Ứng dụng',['Ước lượng tiên lượng tử vong do bỏng; hỗ trợ tư vấn gia đình và phân loại. Chỉ số Baux cổ điển = tuổi + %diện tích; ngưỡng ~140 được coi là "không sống sót" trong dữ liệu cũ.']],['Nguồn',['Osler và cs., J Trauma 2010.']]],q:['Bỏng đường hô hấp cộng thêm bao nhiêu điểm vào Baux cải biên?','17 điểm.']},

/* ===== CHĂM SÓC – DỰ PHÒNG ===== */
{id:'braden',k:'cs',t:'Thang điểm Braden (nguy cơ loét tì đè)',e:'Braden scale',it:[
 {l:'Nhận thức cảm giác',o:[[1,'Mất hoàn toàn'],[2,'Rất hạn chế'],[3,'Hạn chế nhẹ'],[4,'Không suy giảm']]},
 {l:'Độ ẩm da',o:[[1,'Ẩm liên tục'],[2,'Rất ẩm'],[3,'Thỉnh thoảng ẩm'],[4,'Hiếm khi ẩm']]},
 {l:'Hoạt động',o:[[1,'Nằm liệt giường'],[2,'Ngồi xe lăn'],[3,'Thỉnh thoảng đi lại'],[4,'Đi lại thường xuyên']]},
 {l:'Vận động (đổi tư thế)',o:[[1,'Bất động hoàn toàn'],[2,'Rất hạn chế'],[3,'Hạn chế nhẹ'],[4,'Không hạn chế']]},
 {l:'Dinh dưỡng',o:[[1,'Rất kém'],[2,'Có thể không đủ'],[3,'Đầy đủ'],[4,'Rất tốt']]},
 {l:'Ma sát và trượt',o:[[1,'Có vấn đề'],[2,'Có thể có vấn đề'],[3,'Không có vấn đề']]}],
 res:s=>s<=9?R('high',s+' – nguy cơ rất cao'):s<=12?R('high',s+' – nguy cơ cao'):s<=14?R('mid',s+' – nguy cơ trung bình'):s<=18?R('mid',s+' – nguy cơ nhẹ'):R('ok',s+' – không có nguy cơ đáng kể'),
 s:[['Ứng dụng',['Điểm càng thấp càng nguy cơ. Can thiệp: đổi tư thế mỗi 2 giờ, đệm giảm áp, chăm sóc da, tối ưu dinh dưỡng.']],['Nguồn',['Bergstrom và cs., Nurs Res 1987.']]],q:['Braden bao nhiêu là nguy cơ cao?','10–12 (≤9 rất cao).']},

{id:'morse',k:'cs',t:'Thang điểm té ngã Morse',e:'Morse Fall Scale',it:[
 {l:'Tiền sử té ngã (trong 3 tháng hoặc lần nhập viện này)',p:25},{l:'Có ≥2 chẩn đoán bệnh',p:15},
 {l:'Dụng cụ hỗ trợ đi lại',o:[[0,'Không / nằm giường / có điều dưỡng hỗ trợ'],[15,'Nạng, gậy, khung tập đi'],[30,'Vịn vào đồ đạc khi đi']]},
 {l:'Đang truyền dịch / có đường truyền TM',p:20},
 {l:'Dáng đi',o:[[0,'Bình thường / nằm giường / xe lăn'],[10,'Yếu'],[20,'Suy giảm']]},
 {l:'Nhận thức',o:[[0,'Biết rõ khả năng của mình'],[15,'Đánh giá quá mức / quên giới hạn của bản thân']]}],
 res:s=>s>=45?R('high',s+' – nguy cơ té ngã cao: áp dụng gói biện pháp phòng ngã'):s>=25?R('mid',s+' – nguy cơ thấp – trung bình'):R('ok',s+' – không có nguy cơ đáng kể'),
 s:[['Lưu ý',['Ngưỡng nguy cơ cao thay đổi theo cơ sở (45 hoặc 51). Đánh giá lại khi thay đổi tình trạng, sau té ngã, khi chuyển khoa.']],['Nguồn',['Morse và cs., Can J Aging 1989.']]],q:['Tiền sử té ngã được bao nhiêu điểm trong thang Morse?','25 điểm.']}
];
})();
