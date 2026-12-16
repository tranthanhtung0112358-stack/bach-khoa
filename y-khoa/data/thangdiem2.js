/* Thang điểm – đợt 2 (14 máy tính) */
(function(){
const R=(cls,t)=>[cls,t];
const ok=x=>typeof x==='number'&&!isNaN(x);
window.YK_SCORES.push(
/* ===== TIM MẠCH ===== */
{id:'grace',k:'tm',t:'Thang điểm GRACE (hội chứng vành cấp – tử vong nội viện)',e:'GRACE risk score',pt:['Thang điểm GRACE'],
 num:[['age','Tuổi','năm',1],['hr','Nhịp tim','lần/phút',1],['sbp','HA tâm thu','mmHg',1],['cr','Creatinin máu','µmol/L',1],['killip','Phân độ Killip (1–4)','',1]],
 chk:[['arrest','Ngừng tim khi nhập viện'],['st','ST chênh (lệch đoạn ST)'],['enz','Tăng men tim (troponin)']],
 fn:v=>{if(![v.age,v.hr,v.sbp,v.cr,v.killip].every(ok)||v.killip<1||v.killip>4)return null;
  const a=v.age,h=v.hr,s=v.sbp,c=v.cr/88.4;
  let p=a<30?0:a<40?8:a<50?25:a<60?41:a<70?58:a<80?75:a<90?91:100;
  p+=h<50?0:h<70?3:h<90?9:h<110?15:h<150?24:h<200?38:46;
  p+=s<80?58:s<100?53:s<120?43:s<140?34:s<160?24:s<200?10:0;
  p+=c<0.4?1:c<0.8?4:c<1.2?7:c<1.6?10:c<2?13:c<4?21:28;
  p+=[0,20,39,59][Math.round(v.killip)-1];
  if(v.arrest)p+=39;if(v.st)p+=28;if(v.enz)p+=14;
  return [p,p>140?'high':p>108?'mid':'ok',`GRACE ${p}. `+(p>140?'Nguy cơ cao (tử vong nội viện >3%): NSTE-ACS – chụp mạch vành sớm trong 24 giờ.':p>108?'Nguy cơ trung bình (1–3%).':'Nguy cơ thấp (<1%).')]},
 s:[['Ứng dụng',['Phân tầng nguy cơ hội chứng vành cấp không ST chênh lên; GRACE >140 là một tiêu chí chụp mạch vành xâm lấn sớm (<24 giờ) theo ESC 2023.','Bảng điểm trong máy tính là mô hình tử vong nội viện (Granger 2003); GRACE 2.0 trực tuyến tính liên tục và ước tử vong 6 tháng – 3 năm.']],['Nguồn',['Granger và cs., Arch Intern Med 2003; ESC ACS 2023.']]],
 q:['Ngưỡng GRACE chỉ định can thiệp sớm trong 24 giờ ở NSTE-ACS?','>140 điểm.']},

/* ===== HỒI SỨC ===== */
{id:'sofa',k:'hs',t:'Thang điểm SOFA (suy đa tạng – Sepsis-3)',e:'Sequential Organ Failure Assessment',pt:['Thang điểm SOFA'],it:[
 {l:'Hô hấp – PaO₂/FiO₂ (mmHg)',o:[[0,'≥400'],[1,'<400'],[2,'<300'],[3,'<200 kèm hỗ trợ hô hấp'],[4,'<100 kèm hỗ trợ hô hấp']]},
 {l:'Đông máu – Tiểu cầu (G/L)',o:[[0,'≥150'],[1,'<150'],[2,'<100'],[3,'<50'],[4,'<20']]},
 {l:'Gan – Bilirubin (µmol/L)',o:[[0,'<20'],[1,'20–32'],[2,'33–101'],[3,'102–204'],[4,'>204']]},
 {l:'Tim mạch',o:[[0,'HA trung bình ≥70 mmHg'],[1,'HA trung bình <70 mmHg'],[2,'Dopamin ≤5 hoặc dobutamin (bất kỳ liều)'],[3,'Dopamin >5 hoặc adrenalin/noradrenalin ≤0,1 µg/kg/phút'],[4,'Dopamin >15 hoặc adrenalin/noradrenalin >0,1 µg/kg/phút']]},
 {l:'Thần kinh – GCS',o:[[0,'15'],[1,'13–14'],[2,'10–12'],[3,'6–9'],[4,'<6']]},
 {l:'Thận – Creatinin (µmol/L) hoặc nước tiểu',o:[[0,'<110'],[1,'110–170'],[2,'171–299'],[3,'300–440 hoặc nước tiểu <500 mL/ngày'],[4,'>440 hoặc nước tiểu <200 mL/ngày']]}],
 res:s=>s>=15?R('high',s+' – suy đa tạng rất nặng (tử vong ước tính >80% theo dữ liệu gốc)'):s>=10?R('high',s+' – suy đa tạng nặng (tử vong ~40–50%)'):s>=2?R('mid',s+' – có rối loạn chức năng cơ quan. Nếu tăng ≥2 so với nền do nhiễm trùng → nhiễm khuẩn huyết (Sepsis-3; tử vong ~10%)'):R('ok',s+' – rối loạn chức năng cơ quan tối thiểu'),
 s:[['Ứng dụng',['Sepsis-3: nhiễm khuẩn huyết = nhiễm trùng + SOFA tăng ≥2 điểm (giả định SOFA nền = 0 nếu không biết bệnh nền).','Theo dõi động học SOFA trong 48–96 giờ đầu có giá trị tiên lượng hơn một lần đo.','Năm 2025 có đề xuất SOFA-2 (cập nhật tiêu chí tim mạch, thận, hô hấp) – máy tính này theo SOFA gốc.']],['Nguồn',['Vincent và cs., Intensive Care Med 1996; Singer và cs. (Sepsis-3), JAMA 2016.']]],
 q:['Định nghĩa nhiễm khuẩn huyết theo Sepsis-3?','Nhiễm trùng kèm SOFA tăng ≥2 điểm.']},

{id:'apache2',k:'hs',t:'APACHE II (độ nặng bệnh nhân hồi sức)',e:'APACHE II score',pt:['APACHE II'],it:[
 {l:'Nhiệt độ trung tâm (°C)',o:[[4,'≥41'],[3,'39–40,9'],[1,'38,5–38,9'],[0,'36–38,4'],[1,'34–35,9'],[2,'32–33,9'],[3,'30–31,9'],[4,'≤29,9']]},
 {l:'HA trung bình (mmHg)',o:[[4,'≥160'],[3,'130–159'],[2,'110–129'],[0,'70–109'],[2,'50–69'],[4,'≤49']]},
 {l:'Nhịp tim (lần/phút)',o:[[4,'≥180'],[3,'140–179'],[2,'110–139'],[0,'70–109'],[2,'55–69'],[3,'40–54'],[4,'≤39']]},
 {l:'Nhịp thở (lần/phút)',o:[[4,'≥50'],[3,'35–49'],[1,'25–34'],[0,'12–24'],[1,'10–11'],[2,'6–9'],[4,'≤5']]},
 {l:'Oxy hóa: FiO₂ ≥0,5 → A-aDO₂; FiO₂ <0,5 → PaO₂ (mmHg)',o:[[4,'A-aDO₂ ≥500'],[3,'A-aDO₂ 350–499'],[2,'A-aDO₂ 200–349'],[0,'A-aDO₂ <200 hoặc PaO₂ >70'],[1,'PaO₂ 61–70'],[3,'PaO₂ 55–60'],[4,'PaO₂ <55']]},
 {l:'pH máu động mạch',o:[[4,'≥7,70'],[3,'7,60–7,69'],[1,'7,50–7,59'],[0,'7,33–7,49'],[2,'7,25–7,32'],[3,'7,15–7,24'],[4,'<7,15']]},
 {l:'Natri máu (mmol/L)',o:[[4,'≥180'],[3,'160–179'],[2,'155–159'],[1,'150–154'],[0,'130–149'],[2,'120–129'],[3,'111–119'],[4,'≤110']]},
 {l:'Kali máu (mmol/L)',o:[[4,'≥7,0'],[3,'6,0–6,9'],[1,'5,5–5,9'],[0,'3,5–5,4'],[1,'3,0–3,4'],[2,'2,5–2,9'],[4,'<2,5']]},
 {l:'Creatinin (µmol/L) – điểm nhân đôi nếu suy thận cấp',o:[[4,'≥305'],[8,'≥305 kèm suy thận cấp'],[3,'177–304'],[6,'177–304 kèm suy thận cấp'],[2,'133–176'],[4,'133–176 kèm suy thận cấp'],[0,'53–132'],[2,'<53']]},
 {l:'Hematocrit (%)',o:[[4,'≥60'],[2,'50–59,9'],[1,'46–49,9'],[0,'30–45,9'],[2,'20–29,9'],[4,'<20']]},
 {l:'Bạch cầu (G/L)',o:[[4,'≥40'],[2,'20–39,9'],[1,'15–19,9'],[0,'3–14,9'],[2,'1–2,9'],[4,'<1']]},
 {l:'Glasgow (điểm = 15 − GCS)',o:[[0,'GCS 15'],[1,'14'],[2,'13'],[3,'12'],[4,'11'],[5,'10'],[6,'9'],[7,'8'],[8,'7'],[9,'6'],[10,'5'],[11,'4'],[12,'3']]},
 {l:'Tuổi',o:[[0,'≤44'],[2,'45–54'],[3,'55–64'],[5,'65–74'],[6,'≥75']]},
 {l:'Bệnh mạn tính nặng (xơ gan, suy tim NYHA IV, COPD nặng, lọc máu, suy giảm miễn dịch)',o:[[0,'Không'],[2,'Có – nhập ICU sau mổ chương trình'],[5,'Có – bệnh nội khoa hoặc sau mổ cấp cứu']]}],
 res:s=>{const m=s<=4?'~4%':s<=9?'~8%':s<=14?'~15%':s<=19?'~25%':s<=24?'~40%':s<=29?'~55%':s<=34?'~75%':'~85%';return s>=25?R('high',`${s} – rất nặng, tử vong ước tính ${m}`):s>=15?R('mid',`${s} – nặng, tử vong ước tính ${m}`):R('ok',`${s} – tử vong ước tính ${m}`)},
 s:[['Ứng dụng',['Dùng giá trị xấu nhất trong 24 giờ đầu nằm ICU; chủ yếu cho nghiên cứu, so sánh chất lượng, không dùng để quyết định điều trị từng cá nhân.','Tỷ lệ tử vong ở đây là ước tính thô theo nhóm điểm; công thức gốc còn hiệu chỉnh theo chẩn đoán nhập viện.']],['Nguồn',['Knaus và cs., Crit Care Med 1985.']]],
 q:['Khi tính APACHE II, điểm creatinin thay đổi thế nào nếu có suy thận cấp?','Nhân đôi.']},

/* ===== HÔ HẤP ===== */
{id:'geneva',k:'hh',t:'Thang điểm Geneva cải tiến (khả năng thuyên tắc phổi)',e:'Revised Geneva score',pt:['Thang điểm Geneva cải tiến'],it:[
 {l:'Tuổi >65',p:1},{l:'Tiền sử huyết khối TM sâu hoặc thuyên tắc phổi',p:3},{l:'Phẫu thuật (gây mê toàn thân) hoặc gãy chi dưới trong 1 tháng',p:2},{l:'Ung thư đang hoạt động (hoặc khỏi <1 năm)',p:2},{l:'Đau một bên chi dưới',p:3},{l:'Ho ra máu',p:2},
 {l:'Nhịp tim (lần/phút)',o:[[0,'<75'],[3,'75–94'],[5,'≥95']]},
 {l:'Đau khi ấn dọc tĩnh mạch sâu chi dưới và phù một bên',p:4}],
 res:s=>s>=11?R('high',s+' – xác suất cao (~74%): chụp CT mạch phổi (không dùng D-dimer để loại trừ)'):s>=4?R('mid',s+' – xác suất trung bình (~28%): D-dimer (ngưỡng theo tuổi), dương tính → CT mạch phổi'):R('ok',s+' – xác suất thấp (~8%): D-dimer (± PERC) để loại trừ'),
 s:[['Ứng dụng',['Thay thế Wells, không phụ thuộc đánh giá chủ quan "chẩn đoán khác ít khả năng hơn".','Ngưỡng D-dimer theo tuổi: tuổi × 10 µg/L (FEU) ở người >50 tuổi.']],['Nguồn',['Le Gal và cs., Ann Intern Med 2006; ESC PE 2019.']]],
 q:['Điểm Geneva cải tiến cho nhịp tim ≥95?','5 điểm.']},

{id:'psi',k:'hh',t:'PSI/PORT (chỉ số nặng viêm phổi cộng đồng)',e:'Pneumonia Severity Index',pt:['PSI/PORT'],
 num:[['age','Tuổi','năm',1]],
 chk:[['nu','Nữ (−10)'],['nh','Sống ở viện dưỡng lão (+10)'],['ca','Ung thư (+30)'],['liver','Bệnh gan (+20)'],['chf','Suy tim (+10)'],['cvd','Bệnh mạch máu não (+10)'],['renal','Bệnh thận (+10)'],['ams','Rối loạn ý thức (+20)'],['rr','Nhịp thở ≥30 lần/phút (+20)'],['sbp','HA tâm thu <90 mmHg (+20)'],['t','Nhiệt độ <35 °C hoặc ≥40 °C (+15)'],['p','Mạch ≥125 lần/phút (+10)'],['ph','pH <7,35 (+30)'],['bun','Ure ≥11 mmol/L (BUN ≥30 mg/dL) (+20)'],['na','Natri <130 mmol/L (+20)'],['glu','Glucose ≥14 mmol/L (+10)'],['hct','Hematocrit <30% (+10)'],['o2','PaO₂ <60 mmHg hoặc SpO₂ <90% (+10)'],['ef','Tràn dịch màng phổi (+10)']],
 fn:v=>{if(!ok(v.age))return null;const w={nh:10,ca:30,liver:20,chf:10,cvd:10,renal:10,ams:20,rr:20,sbp:20,t:15,p:10,ph:30,bun:20,na:20,glu:10,hct:10,o2:10,ef:10};
  let s=Math.round(v.age)-(v.nu?10:0),any=false;for(const k in w)if(v[k]){s+=w[k];any=true}
  if(v.age<50&&!any)return [s,'ok','Nhóm I (tuổi <50, không bệnh nền, không bất thường) – tử vong ~0,1%: điều trị ngoại trú'];
  return s<=70?[s,'ok',`${s} – nhóm II, tử vong ~0,6%: ngoại trú`]:s<=90?[s,'mid',`${s} – nhóm III, tử vong ~0,9–2,8%: ngoại trú có theo dõi hoặc nằm viện ngắn`]:s<=130?[s,'high',`${s} – nhóm IV, tử vong ~8–9%: nhập viện`]:[s,'high',`${s} – nhóm V, tử vong ~27–29%: nhập viện, cân nhắc ICU`]},
 s:[['Ứng dụng',['Quyết định nơi điều trị viêm phổi cộng đồng; ATS/IDSA 2019 ưu tiên PSI hơn CURB-65. Luôn kết hợp đánh giá lâm sàng (khả năng uống thuốc, hoàn cảnh xã hội, SpO₂).']],['Nguồn',['Fine và cs., NEJM 1997; ATS/IDSA 2019.']]],
 q:['PSI nhóm nào nên nhập viện?','Nhóm IV–V (>90 điểm).']},

{id:'light',k:'hh',t:'Tiêu chuẩn Light (dịch thấm – dịch tiết màng phổi)',e:"Light's criteria",pt:['Tiêu chuẩn Light (máy tính)'],
 num:[['pp','Protein dịch màng phổi','g/L',0.1],['sp','Protein máu','g/L',0.1],['pl','LDH dịch màng phổi','U/L',1],['sl','LDH máu','U/L',1],['uln','Giới hạn trên bình thường của LDH máu','U/L',1]],
 fn:v=>{if(![v.pp,v.sp,v.pl,v.sl,v.uln].every(ok)||!v.sp||!v.sl||!v.uln)return null;const a=v.pp/v.sp,b=v.pl/v.sl,c=v.pl>2/3*v.uln;const n=(a>0.5)+(b>0.6)+c;
  const t=`Tỷ protein ${a.toFixed(2).replace('.',',')}; tỷ LDH ${b.toFixed(2).replace('.',',')}; LDH dịch ${c?'>':'≤'} 2/3 giới hạn trên. `;
  return n?[n+'/3','high',t+'DỊCH TIẾT (≥1 tiêu chí). Nếu bệnh nhân suy tim đang dùng lợi tiểu: kiểm tra chênh albumin máu – dịch >12 g/L gợi ý dịch thấm.']:[ '0/3','ok',t+'DỊCH THẤM – tìm suy tim, xơ gan, hội chứng thận hư.']},
 s:[['Ứng dụng',['Dịch tiết khi có ≥1 trong 3: protein dịch/máu >0,5; LDH dịch/máu >0,6; LDH dịch >2/3 giới hạn trên của LDH máu.','Độ nhạy ~98% cho dịch tiết nhưng ~25% dịch thấm (nhất là suy tim dùng lợi tiểu) bị xếp nhầm thành dịch tiết.']],['Nguồn',['Light và cs., Ann Intern Med 1972.']]],
 q:['Cách xử lý khi tiêu chuẩn Light nghi nhầm dịch tiết ở bệnh nhân suy tim dùng lợi tiểu?','Tính chênh albumin máu – dịch: >12 g/L ủng hộ dịch thấm.']},

/* ===== TIÊU HÓA ===== */
{id:'ranson',k:'th',t:'Tiêu chuẩn Ranson (viêm tụy cấp không do sỏi mật)',e:"Ranson's criteria",pt:['Ranson'],it:[
 {l:'Lúc nhập viện: Tuổi >55',p:1},{l:'Lúc nhập viện: Bạch cầu >16 G/L',p:1},{l:'Lúc nhập viện: Glucose >11,1 mmol/L',p:1},{l:'Lúc nhập viện: LDH >350 U/L',p:1},{l:'Lúc nhập viện: AST >250 U/L',p:1},
 {l:'Trong 48 giờ: Hematocrit giảm >10%',p:1},{l:'Trong 48 giờ: Ure tăng >1,8 mmol/L',p:1},{l:'Trong 48 giờ: Calci <2 mmol/L',p:1},{l:'Trong 48 giờ: PaO₂ <60 mmHg',p:1},{l:'Trong 48 giờ: Kiềm thiếu (BE) >4 mmol/L',p:1},{l:'Trong 48 giờ: Dịch tồn đọng ước tính >6 L',p:1}],
 res:s=>s>=7?R('high',s+' – tử vong rất cao (gần 100% trong dữ liệu gốc)'):s>=5?R('high',s+' – tử vong ~40%'):s>=3?R('mid',s+' – viêm tụy nặng, tử vong ~15%'):R('ok',s+' – nhẹ, tử vong <3%'),
 s:[['Ứng dụng',['Cần đủ 48 giờ mới tính hết – hạn chế lớn; hiện nay ưu tiên BISAP, tiêu chuẩn Atlanta sửa đổi (suy tạng kéo dài >48 giờ) và theo dõi SIRS/ure/hematocrit.','Viêm tụy do sỏi mật dùng bộ ngưỡng khác (tuổi >70, bạch cầu >18…).']],['Nguồn',['Ranson và cs., Surg Gynecol Obstet 1974.']]],
 q:['Ranson bao nhiêu điểm được coi là viêm tụy nặng?','≥3 điểm.']},

{id:'forrest',k:'th',t:'Phân loại Forrest (loét dạ dày – tá tràng chảy máu)',e:'Forrest classification',pt:['Phân loại Forrest'],it:[
 {l:'Hình ảnh ổ loét khi nội soi (chọn một) – số hiển thị là mã phân loại, không phải điểm',o:[[1,'Ia – máu phun thành tia'],[2,'Ib – rỉ máu'],[3,'IIa – mạch máu lộ, không chảy máu'],[4,'IIb – cục máu đông bám'],[5,'IIc – đáy có chấm sắc tố'],[6,'III – đáy sạch']]}],
 res:s=>({1:R('high','Forrest Ia – nguy cơ chảy máu lại ~55–90% nếu không can thiệp: cầm máu qua nội soi (phối hợp hai phương pháp) + PPI liều cao 72 giờ'),2:R('high','Forrest Ib – nguy cơ chảy máu lại ~55%: cầm máu nội soi + PPI liều cao 72 giờ'),3:R('high','Forrest IIa – nguy cơ chảy máu lại ~43%: cầm máu nội soi + PPI liều cao 72 giờ'),4:R('mid','Forrest IIb – nguy cơ ~22%: cân nhắc lấy cục máu đông và điều trị tổn thương bên dưới; PPI liều cao'),5:R('ok','Forrest IIc – nguy cơ ~10%: không cần can thiệp nội soi; PPI uống'),6:R('ok','Forrest III – nguy cơ <5%: PPI uống, có thể cho ăn sớm, ra viện sớm')})[s]||R('ok',''),
 s:[['Liều thuốc tham khảo',['Sau cầm máu nội soi tổn thương nguy cơ cao: Esomeprazol/Pantoprazol 80 mg TM, sau đó 8 mg/giờ × 72 giờ (hoặc 40 mg TM × 2 lần/ngày); sau đó PPI uống liều đôi đến 14 ngày rồi một lần/ngày.']],['Nguồn',['Forrest và cs., Lancet 1974; ESGE 2021; ACG 2021.']]],
 q:['Forrest IIc có cần cầm máu qua nội soi?','Không – nguy cơ chảy máu lại thấp, chỉ PPI uống.']},

/* ===== NHI ===== */
{id:'pram',k:'nhi',t:'PRAM – Đánh giá mức độ cơn hen trẻ em',e:'Pediatric Respiratory Assessment Measure',pt:['PRAM (hen trẻ em)'],it:[
 {l:'SpO₂ (khí trời)',o:[[0,'≥95%'],[1,'92–94%'],[2,'<92%']]},
 {l:'Co kéo hõm trên ức',o:[[0,'Không'],[2,'Có']]},
 {l:'Co kéo cơ bậc thang',o:[[0,'Không'],[2,'Có']]},
 {l:'Thông khí (rì rào phế nang)',o:[[0,'Bình thường'],[1,'Giảm ở đáy phổi'],[2,'Giảm lan tỏa'],[3,'Mất hoặc rất ít']]},
 {l:'Khò khè',o:[[0,'Không'],[1,'Chỉ thì thở ra'],[2,'Cả hít vào và thở ra'],[3,'Nghe được không cần ống nghe hoặc phổi im lặng']]}],
 res:s=>s>=8?R('high',s+' – cơn hen nặng: salbutamol + ipratropium liên tục, corticoid toàn thân, cân nhắc magie sulfat, hội chẩn hồi sức'):s>=4?R('mid',s+' – cơn hen trung bình: salbutamol mỗi 20 phút × 3 + ipratropium, corticoid toàn thân'):R('ok',s+' – cơn hen nhẹ: salbutamol, cân nhắc corticoid; đánh giá lại sau 1 giờ'),
 s:[['Ứng dụng',['Trẻ 2–17 tuổi tại cấp cứu; đánh giá lúc vào và sau mỗi đợt điều trị để quyết định nhập viện.']],['Nguồn',['Ducharme và cs., J Pediatr 2008.']]],
 q:['PRAM bao nhiêu điểm là cơn hen nặng?','8–12 điểm.']},

{id:'pews',k:'nhi',t:'PEWS – Điểm cảnh báo sớm nhi khoa (Brighton)',e:'Pediatric Early Warning Score',pt:['PEWS'],it:[
 {l:'Hành vi',o:[[0,'Chơi, tỉnh táo phù hợp'],[1,'Ngủ'],[2,'Kích thích, quấy'],[3,'Li bì/lú lẫn hoặc đáp ứng đau giảm']]},
 {l:'Tim mạch',o:[[0,'Hồng, làm đầy mao mạch 1–2 giây'],[1,'Tái hoặc làm đầy mao mạch 3 giây'],[2,'Xám hoặc làm đầy mao mạch 4 giây hoặc nhịp tim cao hơn bình thường ≥20'],[3,'Xám, nổi vân tím hoặc làm đầy mao mạch ≥5 giây hoặc nhịp tim cao hơn bình thường ≥30 hoặc nhịp chậm']]},
 {l:'Hô hấp',o:[[0,'Bình thường, không co kéo'],[1,'Thở nhanh hơn bình thường >10, dùng cơ hô hấp phụ, hoặc FiO₂ 30%/oxy 3 L/phút'],[2,'Thở nhanh hơn bình thường >20, co kéo, hoặc FiO₂ 40%/oxy 6 L/phút'],[3,'Thở chậm hơn bình thường ≥5 kèm co kéo, thở rên, hoặc FiO₂ 50%/oxy 8 L/phút']]},
 {l:'Khí dung mỗi 15 phút',p:2},{l:'Nôn kéo dài sau phẫu thuật',p:2}],
 res:(s,v)=>{const any3=v.slice(0,3).some(x=>x===3);return s>=5||any3?R('high',s+' – báo bác sĩ ngay, đánh giá trong vòng 15 phút, cân nhắc gọi đội cấp cứu nhanh/hồi sức'):s>=3?R('mid',s+' – tăng tần suất theo dõi, báo bác sĩ phụ trách đánh giá'):R('ok',s+' – theo dõi thường quy')},
 s:[['Ứng dụng',['Phát hiện sớm trẻ nằm viện đang xấu đi; ngưỡng báo động khác nhau giữa các bệnh viện – áp dụng theo quy trình đơn vị.','Cần bảng nhịp tim/nhịp thở bình thường theo tuổi khi chấm.']],['Nguồn',['Monaghan, Paediatr Nurs 2005.']]],
 q:['Khi nào PEWS cần báo động dù tổng điểm thấp?','Khi bất kỳ thành phần nào đạt 3 điểm.']},

/* ===== CHẤN THƯƠNG ===== */
{id:'rts',k:'ct',t:'Revised Trauma Score (RTS)',e:'Revised Trauma Score',pt:['Revised Trauma Score (RTS)'],
 num:[['gcs','Glasgow','điểm',1],['sbp','HA tâm thu','mmHg',1],['rr','Nhịp thở','lần/phút',1]],
 fn:v=>{if(![v.gcs,v.sbp,v.rr].every(ok)||v.gcs<3||v.gcs>15)return null;
  const g=v.gcs>=13?4:v.gcs>=9?3:v.gcs>=6?2:v.gcs>=4?1:0;const b=v.sbp>89?4:v.sbp>=76?3:v.sbp>=50?2:v.sbp>=1?1:0;const r=v.rr>29?3:v.rr>=10?4:v.rr>=6?2:v.rr>=1?1:0;
  const rts=Math.round((0.9368*g+0.7326*b+0.2908*r)*100)/100,t=g+b+r;
  return [String(rts).replace('.',','),t<12?'high':'ok',`Mã hóa GCS ${g}, HA ${b}, nhịp thở ${r}; T-RTS (phân loại) = ${t}/12. `+(t<12?'T-RTS <12: chuyển trung tâm chấn thương.':'Không có rối loạn sinh lý theo RTS.')+' RTS càng thấp tiên lượng càng nặng (thang 0–7,84).']},
 s:[['Ứng dụng',['Phân loại trước viện (T-RTS = tổng mã 0–12) và tính xác suất sống trong phương pháp TRISS (kết hợp ISS, tuổi).']],['Nguồn',['Champion và cs., J Trauma 1989.']]],
 q:['T-RTS bao nhiêu thì nên chuyển trung tâm chấn thương?','<12 (theo hướng dẫn gốc; nhiều hệ thống dùng ≤11).']},

{id:'iss',k:'ct',t:'Injury Severity Score (ISS)',e:'Injury Severity Score',pt:['Injury Severity Score (ISS)'],
 num:[['h','Đầu – cổ (AIS 0–6)','',1],['f','Mặt (AIS 0–6)','',1],['c','Ngực (AIS 0–6)','',1],['a','Bụng – tạng chậu (AIS 0–6)','',1],['x','Chi – khung chậu (AIS 0–6)','',1],['e','Bên ngoài – da (AIS 0–6)','',1]],
 fn:v=>{const a=['h','f','c','a','x','e'].map(k=>v[k]);if(!a.every(ok)||a.some(x=>x<0||x>6))return null;
  if(a.some(x=>x===6))return [75,'high','Có tổn thương AIS 6 → ISS = 75 (tổn thương không sống được).'];
  const t=[...a].sort((p,q)=>q-p).slice(0,3);const s=t.reduce((p,x)=>p+x*x,0);
  return [s,s>=25?'high':s>=16?'mid':'ok',`ISS ${s} (bình phương ba vùng nặng nhất: ${t.join(', ')}). `+(s>=25?'Đa chấn thương rất nặng.':s>=16?'Chấn thương nặng (ISS ≥16 – ngưỡng "major trauma").':s>=9?'Trung bình.':'Nhẹ.')]},
 s:[['Ứng dụng',['Mỗi vùng lấy AIS cao nhất (1 nhẹ – 2 trung bình – 3 nặng – 4 rất nặng – 5 nguy kịch – 6 không sống được); ISS = tổng bình phương của ba vùng khác nhau nặng nhất (0–75).','Chủ yếu dùng hồi cứu cho thống kê, nghiên cứu, đánh giá chất lượng (TRISS); cần chẩn đoán đầy đủ tổn thương.']],['Nguồn',['Baker và cs., J Trauma 1974.']]],
 q:['Cách tính ISS?','Tổng bình phương AIS cao nhất của ba vùng cơ thể nặng nhất; có AIS 6 thì ISS = 75.']},

/* ===== CHĂM SÓC – DỰ PHÒNG ===== */
{id:'caprini',k:'cs',t:'Thang điểm Caprini (nguy cơ huyết khối tĩnh mạch – ngoại khoa)',e:'Caprini score',pt:['Caprini'],it:[
 {l:'Tuổi',o:[[0,'≤40'],[1,'41–60'],[2,'61–74'],[3,'≥75']]},
 {l:'Phẫu thuật nhỏ (dự kiến)',p:1},{l:'BMI >25 kg/m²',p:1},{l:'Phù chân',p:1},{l:'Giãn tĩnh mạch',p:1},{l:'Có thai hoặc sau sinh',p:1},{l:'Tiền sử thai chết lưu không rõ nguyên nhân, sẩy thai liên tiếp',p:1},{l:'Thuốc tránh thai/liệu pháp hormon',p:1},{l:'Nhiễm khuẩn huyết <1 tháng',p:1},{l:'Bệnh phổi nặng (kể cả viêm phổi) <1 tháng; chức năng phổi bất thường',p:1},{l:'Nhồi máu cơ tim cấp',p:1},{l:'Suy tim <1 tháng',p:1},{l:'Bệnh viêm ruột',p:1},{l:'Bệnh nhân nội khoa đang nằm tại giường',p:1},
 {l:'Phẫu thuật nội soi khớp',p:2},{l:'Phẫu thuật lớn mở/nội soi >45 phút',p:2},{l:'Ung thư (hiện tại hoặc trước đây)',p:2},{l:'Nằm tại giường >72 giờ',p:2},{l:'Bó bột bất động',p:2},{l:'Catheter tĩnh mạch trung tâm',p:2},
 {l:'Tiền sử huyết khối TM',p:3},{l:'Tiền sử gia đình huyết khối TM',p:3},{l:'Yếu tố V Leiden/đột biến prothrombin 20210A',p:3},{l:'Kháng đông lupus/kháng thể kháng cardiolipin',p:3},{l:'Tăng homocystein máu',p:3},{l:'Giảm tiểu cầu do heparin (HIT)',p:3},{l:'Bệnh tăng đông khác',p:3},
 {l:'Đột quỵ <1 tháng',p:5},{l:'Thay khớp háng/gối chương trình',p:5},{l:'Gãy xương háng, khung chậu, chi dưới',p:5},{l:'Tổn thương tủy sống cấp <1 tháng',p:5}],
 res:s=>s>=5?R('high',s+' – nguy cơ cao (~6%): LMWH/heparin + biện pháp cơ học; cân nhắc kéo dài 4 tuần sau mổ ung thư vùng bụng – chậu'):s>=3?R('mid',s+' – nguy cơ trung bình (~3%): LMWH/heparin liều dự phòng (hoặc cơ học nếu nguy cơ chảy máu cao)'):s>=1?R('ok',s+' – nguy cơ thấp (~1,5%): biện pháp cơ học (băng ép, máy ép hơi)'):R('ok','0 – nguy cơ rất thấp: vận động sớm'),
 s:[['Liều thuốc tham khảo',['Enoxaparin 40 mg tiêm dưới da mỗi ngày (bắt đầu 12 giờ trước hoặc 6–12 giờ sau mổ); Heparin không phân đoạn 5.000 UI tiêm dưới da mỗi 8–12 giờ (suy thận nặng). Luôn đánh giá nguy cơ chảy máu trước.']],['Nguồn',['Caprini, Dis Mon 2005; ACCP 2012 (ngoại khoa không chỉnh hình).']]],
 q:['Caprini ≥5 điểm dự phòng huyết khối thế nào?','Thuốc chống đông (LMWH/heparin) kết hợp biện pháp cơ học.']},

{id:'barthel',k:'cs',t:'Chỉ số Barthel (mức độ độc lập trong sinh hoạt hằng ngày)',e:'Barthel Index',pt:['Chỉ số Barthel'],it:[
 {l:'Ăn uống',o:[[0,'Không tự ăn được'],[5,'Cần giúp (cắt thức ăn, phết bơ…)'],[10,'Tự lập']]},
 {l:'Tắm',o:[[0,'Phụ thuộc'],[5,'Tự lập']]},
 {l:'Vệ sinh cá nhân (rửa mặt, chải tóc, đánh răng, cạo râu)',o:[[0,'Cần giúp'],[5,'Tự lập']]},
 {l:'Mặc quần áo',o:[[0,'Phụ thuộc'],[5,'Cần giúp, tự làm được khoảng một nửa'],[10,'Tự lập (kể cả cài nút, khóa kéo, dây giày)']]},
 {l:'Đại tiện',o:[[0,'Không tự chủ (hoặc cần thụt)'],[5,'Thỉnh thoảng không tự chủ'],[10,'Tự chủ']]},
 {l:'Tiểu tiện',o:[[0,'Không tự chủ hoặc đặt sonde không tự xử lý được'],[5,'Thỉnh thoảng không tự chủ'],[10,'Tự chủ']]},
 {l:'Sử dụng nhà vệ sinh',o:[[0,'Phụ thuộc'],[5,'Cần giúp một phần'],[10,'Tự lập']]},
 {l:'Di chuyển giường – ghế',o:[[0,'Không thể, không giữ được thăng bằng ngồi'],[5,'Cần giúp nhiều (1–2 người), ngồi được'],[10,'Cần giúp ít (lời nói hoặc thể chất)'],[15,'Tự lập']]},
 {l:'Đi lại trên mặt phẳng',o:[[0,'Không di chuyển được hoặc <50 m'],[5,'Tự lập với xe lăn >50 m'],[10,'Đi với sự giúp đỡ của một người >50 m'],[15,'Tự lập (có thể dùng gậy) >50 m']]},
 {l:'Lên xuống cầu thang',o:[[0,'Không thể'],[5,'Cần giúp'],[10,'Tự lập']]}],
 res:s=>s===100?R('ok','100 – độc lập hoàn toàn'):s>=91?R('ok',s+' – phụ thuộc nhẹ'):s>=61?R('mid',s+' – phụ thuộc trung bình'):s>=21?R('high',s+' – phụ thuộc nặng'):R('high',s+' – phụ thuộc hoàn toàn'),
 s:[['Ứng dụng',['Đánh giá chức năng sau đột quỵ, chấn thương, người cao tuổi; theo dõi tiến bộ phục hồi chức năng và lập kế hoạch chăm sóc, ra viện.','Chấm theo những gì bệnh nhân thực sự làm, không theo khả năng có thể làm.']],['Nguồn',['Mahoney & Barthel, Md State Med J 1965.']]],
 q:['Barthel 100 điểm nghĩa là gì?','Độc lập hoàn toàn trong 10 hoạt động sinh hoạt cơ bản.']}
);
})();
