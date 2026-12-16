/* Hình minh họa đợt 6 */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||14}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${s}</text>`;
const H=(x,y,s)=>T(x,y,s,{fs:17,fw:700,c:'#0f5c5a'});
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="${w||3}" marker-end="url(#ah)"/>`;
const card=(x,y,w,h,title,lines,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fw:700,c:tc||'#1f2a2e'})}${lines.map((l,i)=>T(14,50+i*21,l,{fs:13})).join('')}</g>`;
const snd=(x,h,w,c)=>`<rect x="${x-w/2}" y="${-h}" width="${w}" height="${2*h}" rx="2" fill="${c||'#2c3e50'}"/>`;
Object.assign(window.YK_FIG,{

/* ===== T3 – T4 ===== */
t3t4:[W('900 480',`${BG}
${H(24,34,'Tiếng T3 và T4 trên tâm thanh đồ (nghe bằng phần chuông ở mỏm, nằm nghiêng trái)')}
${[['Bình thường',[[60,34,'S1'],[230,26,'S2'],[400,34,'S1'],[570,26,'S2']],[]],
['T3 – "Ken-tuc-ky"',[[60,34,'S1'],[230,26,'S2'],[400,34,'S1'],[570,26,'S2']],[[300,14,'S3'],[640,14,'S3']]],
['T4 – "Ten-nes-see"',[[60,34,'S1'],[230,26,'S2'],[400,34,'S1'],[570,26,'S2']],[[22,14,'S4'],[362,14,'S4']]]].map((r,i)=>`<g transform="translate(24 ${70+i*110})"><rect width="852" height="96" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,28,r[0],{fw:700,c:'#0f5c5a'})}<g transform="translate(190 52)"><line x1="0" y1="0" x2="650" y2="0" stroke="#e1e7e6"/>${r[1].map(s=>snd(s[0],s[1],10)+T(s[0],48,s[2],{fs:12,a:'middle'})).join('')}${r[2].map(s=>snd(s[0],s[1],8,'#c0392b')+T(s[0],-22,s[2],{fs:12,fw:700,c:'#c0392b',a:'middle'})).join('')}</g></g>`).join('')}
${card(24,400,420,70,'T3 – đầu tâm trương (đổ đầy nhanh)',['Bệnh lý ở người >40 tuổi: suy tim EF giảm, hở van nặng'],'#c0392b')}
${card(456,400,420,70,'T4 – cuối tâm trương (nhĩ co)',['Thất cứng: THA, hẹp chủ; mất khi rung nhĩ'],'#c0392b')}`),'T3 xuất hiện ngay sau T2 (đổ đầy thất nhanh vào thất giãn); T4 xuất hiện ngay trước T1 (nhĩ co bóp vào thất cứng). Nghe bằng phần chuông đặt nhẹ ở mỏm tim, bệnh nhân nằm nghiêng trái.'],

/* ===== MẠCH CORRIGAN ===== */
corrigan:[W('900 460',`${BG}
${H(24,34,'Hở van động mạch chủ: mạch Corrigan và các dấu hiệu ngoại vi')}
<g transform="translate(40 70)"><rect width="420" height="170" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(14,26,'Sóng mạch: nảy mạnh – chìm sâu',{fw:700})}
<g transform="translate(20 140)"><line x1="0" y1="0" x2="380" y2="0" stroke="#e1e7e6"/>
${[0,1,2,3].map(i=>`<path d="M${i*95} 0 L${i*95+14} -96 L${i*95+40} -10 L${i*95+95} 0" fill="none" stroke="#c0392b" stroke-width="2.6"/>`).join('')}
<line x1="0" y1="-96" x2="380" y2="-96" stroke="#c0392b" stroke-dasharray="4 4"/>${T(300,-102,'HA tâm thu cao',{fs:11.5,c:'#c0392b'})}
${T(240,18,'HA tâm trương rất thấp → hiệu áp rộng',{fs:11.5})}</g></g>
<g transform="translate(40 260)">
${card(0,0,420,180,'Khám',['• Nâng cao tay bệnh nhân, sờ mặt trước cẳng tay','  → mạch "búa nước" đập mạnh rồi xẹp nhanh','• Thổi tâm trương nhẹ, giảm dần ngay sau T2','  ở bờ trái xương ức (ổ Erb), ngồi cúi ra trước,','  thở ra hết','• Thổi Austin Flint: rền tâm trương ở mỏm'])}</g>
${card(480,70,390,370,'Nhóm dấu hiệu ngoại vi (hở chủ mạn nặng)',['• de Musset: gật đầu theo nhịp tim','• Quincke: mạch mao mạch giường móng','  khi ấn nhẹ đầu móng','• Traube: tiếng "súng bắn" ở ĐM đùi','• Duroziez: ép ống nghe vào ĐM đùi →','  thổi tâm thu – tâm trương','• Hill: HA tâm thu chân cao hơn tay','  >60 mmHg','• Müller: lưỡi gà đập theo nhịp tim','','Hở chủ CẤP: không có các dấu này –','phù phổi, sốc → mổ cấp cứu'],'#0f5c5a')}`),'Hở chủ mạn nặng: thể tích tống máu lớn, máu dội ngược kỳ tâm trương gây hiệu áp rộng – mạch nảy mạnh và xẹp nhanh (Corrigan) cùng loạt dấu hiệu ngoại vi.'],

/* ===== CO KÉO CƠ HÔ HẤP PHỤ ===== */
cokeo:[W('900 500',`${BG}
${H(24,34,'Co kéo cơ hô hấp phụ – dấu hiệu tăng công hô hấp')}
<g transform="translate(60 60)">
<circle cx="200" cy="60" r="50" fill="url(#skin)" stroke="#b77c55"/>
<path d="M160 100 L150 140 L250 140 L240 100" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M60 150 Q200 120 340 150 L360 400 L40 400Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M168 104 L130 150 M232 104 L270 150" stroke="#b5654a" stroke-width="7" stroke-linecap="round" opacity=".7"/>
<ellipse cx="200" cy="152" rx="18" ry="10" fill="#a2603f" opacity=".6"/>
${[200,236,272,308].map(y=>`<path d="M80 ${y} Q130 ${y+8} 180 ${y}" fill="none" stroke="#a2603f" stroke-width="2"/><path d="M220 ${y} Q270 ${y+8} 320 ${y}" fill="none" stroke="#a2603f" stroke-width="2"/>`).join('')}
<path d="M90 340 Q200 380 310 340" fill="none" stroke="#a2603f" stroke-width="3"/>
${NUM(92,124,1)}${NUM(200,182,2)}${NUM(345,240,3)}${NUM(345,350,4)}${NUM(268,48,5)}
</g>
${card(500,70,370,260,'Dấu hiệu',['1. Cơ ức đòn chũm – bậc thang co khi hít vào','2. Rút lõm hõm trên ức, trên đòn','3. Rút lõm khoang liên sườn','4. Rút lõm dưới sườn (trẻ em: rút lõm lồng ngực)','5. Phập phồng cánh mũi, thở chúm môi','• Tư thế "kiềng ba chân", nói ngắt quãng','• Thở bụng nghịch thường = mệt cơ'])}
${card(500,345,370,130,'Sắp kiệt sức – cần hỗ trợ thông khí',['• Nhịp thở giảm dần dù vẫn khó thở','• Thở bụng nghịch thường, phổi im lặng','• Lơ mơ, lú lẫn (tăng CO₂)'],'#c0392b')}`),'Khi tải hô hấp tăng, bệnh nhân huy động cơ ức đòn chũm, cơ bậc thang và có rút lõm hõm trên ức, khoang liên sườn, dưới sườn. Nhịp thở chậm dần, thở bụng nghịch thường hoặc rối loạn ý thức báo hiệu sắp kiệt sức.'],

/* ===== CẦU BÀNG QUANG ===== */
cauBQ:[W('900 480',`${BG}
${H(24,34,'Cầu bàng quang – phân biệt với cổ trướng khi gõ')}
<g transform="translate(40 60)">${T(0,10,'Cầu bàng quang',{fw:700})}
<path d="M40 30 Q140 10 240 30 L254 120 Q262 250 250 360 L30 360 Q18 250 26 120Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<circle cx="140" cy="180" r="4" fill="#a86a48"/>
<path d="M60 340 Q60 220 140 210 Q220 220 220 340Z" fill="#f4d35e" opacity=".7" stroke="#c9a227" stroke-width="2"/>
<path d="M60 340 Q60 220 140 210 Q220 220 220 340" fill="none" stroke="#1f5f9c" stroke-width="3" stroke-dasharray="7 5"/>
${T(76,300,'Gõ ĐỤC',{fw:700,c:'#1f5f9c'})}${T(86,320,'hình vòm',{fs:12.5,c:'#1f5f9c'})}
${T(150,80,'trên: gõ trong',{fs:12.5,c:'#2471a3'})}
</g>
<g transform="translate(330 60)">${T(0,10,'Cổ trướng',{fw:700})}
<path d="M40 30 Q140 10 240 30 L254 120 Q262 250 250 360 L30 360 Q18 250 26 120Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M26 130 Q20 250 30 360 L70 360 Q60 250 64 130Z" fill="url(#fluid)" opacity=".8"/>
<path d="M254 130 Q262 250 250 360 L210 360 Q220 250 216 130Z" fill="url(#fluid)" opacity=".8"/>
${T(80,200,'Quanh rốn: TRONG',{fs:12.5,c:'#2471a3'})}
${T(4,400,'Hai bên mạn sườn: ĐỤC',{fs:12.5,c:'#1f5f9c'})}
</g>
${card(630,70,250,380,'Cầu bàng quang',['• Khối tròn nhẵn, căng','  đường giữa hạ vị','• Ấn tức, buồn tiểu','• Gõ đục, bờ trên lồi','• Hết sau đặt sonde','','Siêu âm bàng quang:','tồn lưu >300 mL','= bí tiểu','','Người già: có thể biểu','hiện lú lẫn, kích động','hoặc tiểu rỉ liên tục'])}`),'Cầu bàng quang là khối căng ở hạ vị, gõ đục hình vòm lõm lên trên. Cổ trướng ngược lại: quanh rốn gõ trong, hai bên mạn sườn gõ đục.'],

/* ===== BƯỚU CỔ ===== */
buouco:[W('900 480',`${BG}
${H(24,34,'Khám bướu cổ')}
<g transform="translate(40 60)">${T(0,10,'Sờ từ phía sau, cổ hơi cúi',{fw:700})}
<circle cx="190" cy="110" r="70" fill="url(#skin)" stroke="#b77c55"/>
<path d="M140 170 L130 260 L250 260 L240 170" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M60 260 Q190 230 320 260 L330 380 L50 380Z" fill="url(#gown)" stroke="#5b87ad"/>
<path d="M190 205 m-46 0 q0 -18 22 -20 q16 0 24 14 q8 -14 24 -14 q22 2 22 20 q0 26 -22 30 q-16 2 -24 -10 q-8 12 -24 10 q-22 -4 -22 -30z" fill="#d97b6c" opacity=".75" stroke="#a94e40"/>
<path d="M120 200 q-20 6 -26 30 M260 200 q20 6 26 30" stroke="#3f9fc0" stroke-width="16" stroke-linecap="round" fill="none" opacity=".85"/>
${arr('M190 260 L190 214','#2471a3',2.6)}${T(200,250,'Di động lên khi NUỐT',{fs:12.5,c:'#2471a3'})}
</g>
<g transform="translate(430 60)">${T(0,10,'Dấu Pemberton (bướu chìm sau xương ức)',{fw:700})}
<circle cx="120" cy="100" r="46" fill="#c46a6a" stroke="#8a3c3c"/>
<path d="M40 160 L200 160 L206 225 L34 225Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M60 160 L20 40 M180 160 L220 40" stroke="url(#skin2)" stroke-width="26" stroke-linecap="round"/>
<path d="M98 140 L96 175 M142 140 L144 175" stroke="#5b2a5c" stroke-width="5"/>
${T(240,100,'Giơ hai tay lên cao',{fs:12.5})}${T(240,122,'→ mặt đỏ tím, TM cổ nổi,',{fs:12.5,c:'#c0392b'})}${T(240,144,'khó thở',{fs:12.5,c:'#c0392b'})}
</g>
${card(430,300,440,130,'Phân độ WHO và đánh giá',['0: không sờ thấy • 1: sờ thấy, không nhìn thấy','2: nhìn thấy khi cổ ở tư thế bình thường','Chèn ép: khàn tiếng, khó thở, nuốt khó'])}`),'Tuyến giáp di động lên theo động tác nuốt – giúp phân biệt với khối khác ở cổ. Sờ từ phía sau với cổ hơi cúi. Dấu Pemberton dương tính gợi ý bướu chìm sau xương ức chèn ép lối vào lồng ngực.'],

/* ===== LỒI MẮT – VON GRAEFE ===== */
loimat:[W('900 460',`${BG}
${H(24,34,'Lồi mắt và các dấu mắt trong bệnh Basedow')}
${[['Bình thường',-22,0],['Co mi (Dalrymple)',-44,0],['Von Graefe (nhìn xuống)',-34,18]].map((r,i)=>`<g transform="translate(${30+i*285} 70)"><rect width="270" height="190" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(12,24,r[0],{fs:13,fw:700})}
<g transform="translate(135 112)"><clipPath id="eye${i}"><path d="M-95 0 Q0 -70 95 0 Q0 70 -95 0Z"/></clipPath>
<path d="M-95 0 Q0 -70 95 0 Q0 70 -95 0Z" fill="#fff" stroke="#8a6a55" stroke-width="2"/>
<g clip-path="url(#eye${i})"><circle cx="0" cy="${r[2]}" r="30" fill="#7b5a3c"/><circle cx="0" cy="${r[2]}" r="12" fill="#1c1c1c"/><circle cx="8" cy="${r[2]-8}" r="4" fill="#fff"/>
${i?`<rect x="-26" y="${r[1]}" width="52" height="${r[2]-30-r[1]}" fill="#c0392b" opacity=".18"/>`:''}
<rect x="-100" y="-80" width="200" height="${80+r[1]}" fill="url(#skin)"/></g>
<path d="M-95 0 Q0 ${r[1]*2.2} 95 0" fill="none" stroke="#8a6a55" stroke-width="2.4"/>
${i?T(0,62,'lộ củng mạc phía trên',{fs:12,a:'middle',c:'#c0392b'}):T(0,62,'mi trên che bờ trên mống mắt',{fs:12,a:'middle',c:'#5a6b69'})}
</g></g>`).join('')}
<g transform="translate(30 280)"><rect width="300" height="170" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(12,24,'Nhìn nghiêng – thước Hertel',{fs:12.5,fw:700})}
<path d="M40 140 Q60 60 120 50 L150 52 Q170 70 160 140Z" fill="url(#skin)" stroke="#b77c55"/>
<circle cx="168" cy="92" r="22" fill="#fff" stroke="#8a6a55"/><circle cx="182" cy="92" r="9" fill="#7b5a3c"/>
<line x1="130" y1="60" x2="130" y2="130" stroke="#2c3e50" stroke-width="2"/>
<line x1="130" y1="92" x2="192" y2="92" stroke="#c0392b" stroke-width="2" marker-end="url(#ah)"/>${T(200,96,'>18–20 mm',{fs:12.5,c:'#c0392b'})}
${T(60,160,'Bờ ngoài ổ mắt → đỉnh giác mạc',{fs:11.5})}</g>
${card(345,280,525,170,'Ý nghĩa',['• Lồi mắt hai bên: bệnh mắt Basedow thường gặp nhất','• Một bên: vẫn hay do Basedow – loại trừ u hốc mắt, viêm mô tế bào','  hốc mắt, rò động mạch cảnh – xoang hang (lồi mắt đập)','• Cảnh báo thị thần kinh bị chèn ép: giảm thị lực, mất sắc đỏ,','  dấu Marcus Gunn → cấp cứu','• Bỏ thuốc lá – yếu tố quan trọng nhất'],'#0f5c5a')}`),'Trong bệnh Basedow: co mi lộ củng mạc phía trên khi nhìn thẳng (Dalrymple), mi trên chậm theo khi nhìn xuống (von Graefe), lồi mắt đo bằng thước Hertel từ bờ ngoài ổ mắt đến đỉnh giác mạc.'],

/* ===== HỘI CHỨNG TIỂU NÃO ===== */
tieunao:[W('900 480',`${BG}
${H(24,34,'Hội chứng tiểu não – các nghiệm pháp')}
<g transform="translate(40 60)"><rect width="400" height="200" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Ngón tay chỉ mũi',{fw:700})}
<circle cx="60" cy="110" r="34" fill="url(#skin)" stroke="#b77c55"/>
<path d="M360 110 C300 60 260 160 220 90 C190 50 160 150 130 100 C110 80 100 120 94 108" fill="none" stroke="#c0392b" stroke-width="2.6" marker-end="url(#ah)"/>
<circle cx="360" cy="110" r="8" fill="url(#glove)" stroke="#2d7d97"/>
${T(150,180,'Run tăng khi gần đích, sai tầm – quá tầm',{fs:12.5,c:'#c0392b'})}</g>
<g transform="translate(460 60)"><rect width="400" height="200" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Dáng đi thất điều',{fw:700})}
${[[60,150],[110,110],[150,160],[210,100],[250,165],[310,105],[350,150]].map((p,i)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="18" ry="9" fill="#a86a48" opacity=".75" transform="rotate(${i%2?-20:20} ${p[0]} ${p[1]})"/>`).join('')}
${T(80,192,'Chân dang rộng, lảo đảo "say rượu"',{fs:12.5})}</g>
${card(40,280,400,180,'DANISH',['D – mất liên động (vỗ sấp ngửa bàn tay vụng)','A – thất điều (gót chân – đầu gối, đi nối gót)','N – rung giật nhãn cầu (nhìn về bên tổn thương)','I – run ý định','S – nói khó, ngắt từng âm tiết','H – giảm trương lực, phản xạ con lắc'],'#0f5c5a')}
${card(460,280,400,180,'Lưu ý',['• Tổn thương bán cầu tiểu não → triệu chứng','  CÙNG BÊN','• Romberg âm tính (mất thăng bằng cả khi mở','  mắt) – khác thất điều cảm giác sâu','• Cấp: nghĩ đột quỵ tiểu não → MRI (CT kém','  nhạy với hố sau)'])}`),'Nghiệm pháp ngón tay chỉ mũi cho thấy run tăng dần khi gần đích; dáng đi chân dang rộng, lảo đảo. Câu nhớ DANISH; tổn thương bán cầu tiểu não gây triệu chứng cùng bên.'],

/* ===== TỦY CẮT NGANG – MỐC KHOANH DA ===== */
tuyctngang:[W('900 520',`${BG}
${H(24,34,'Mốc cảm giác khoanh da – xác định mức tổn thương tủy')}
<g transform="translate(60 50)">
<circle cx="150" cy="50" r="38" fill="url(#skin)" stroke="#b77c55"/>
<path d="M60 100 Q150 80 240 100 L250 300 Q245 360 230 420 L70 420 Q55 360 50 300Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M60 100 L20 260 L40 264 L72 150 M240 100 L280 260 L260 264 L228 150" fill="url(#skin2)" stroke="#b77c55"/>
${[[132,'T4','Núm vú'],[175,'T6','Mũi ức'],[240,'T10','Rốn'],[318,'L1','Nếp bẹn']].map(r=>`<line x1="48" y1="${r[0]}" x2="252" y2="${r[0]}" stroke="#2471a3" stroke-width="2" stroke-dasharray="6 4"/>${T(262,r[0]+5,r[1]+' – '+r[2],{fs:13.5,fw:700,c:'#2471a3'})}`).join('')}
<circle cx="110" cy="132" r="4" fill="#a86a48"/><circle cx="190" cy="132" r="4" fill="#a86a48"/><circle cx="150" cy="240" r="4" fill="#a86a48"/>
<rect x="50" y="242" width="200" height="178" fill="#c0392b" opacity=".13"/>
${T(70,400,'Mất cảm giác dưới mức T10',{fs:12.5,c:'#c0392b'})}
</g>
${card(450,70,420,200,'Hội chứng tủy cắt ngang',['• Liệt dưới mức tổn thương: sốc tủy (mềm) →','  liệt cứng, tăng phản xạ, Babinski','• Mất mọi loại cảm giác dưới một mức ngang rõ','• Rối loạn cơ tròn: bí tiểu → tiểu không tự chủ','• Trên T6: tăng phản xạ tự chủ (THA kịch phát)','• C3–C5: liệt cơ hoành'])}
${card(450,285,420,200,'Cấp cứu',['• Nghi chèn ép tủy (u di căn, áp xe, tụ máu):','  MRI toàn bộ cột sống trong vài giờ','• U di căn: dexamethason, xạ trị/phẫu thuật','• Đặt sonde tiểu, dự phòng huyết khối – loét','• Viêm tủy lan ≥3 đốt: nghĩ NMOSD (AQP4)'],'#c0392b')}`),'Các mốc khoanh da hay dùng: T4 ngang núm vú, T6 mũi ức, T10 rốn, L1 nếp bẹn. Mức mất cảm giác ngang rõ kèm liệt và rối loạn cơ tròn gợi ý tủy cắt ngang – cần MRI cột sống cấp cứu.'],

/* ===== CHẤM – MẢNG XUẤT HUYẾT ===== */
xuathuyetda:[W('900 460',`${BG}
${H(24,34,'Xuất huyết dưới da: phân loại và nghiệm pháp kính')}
${[['Chấm xuất huyết','<2 mm',()=>Array.from({length:26},(_,i)=>`<circle cx="${30+((i*37)%180)}" cy="${40+((i*53)%90)}" r="2.2" fill="#a3201e"/>`).join('')],
['Ban xuất huyết','2 mm – 1 cm',()=>Array.from({length:10},(_,i)=>`<circle cx="${40+((i*47)%170)}" cy="${45+((i*61)%85)}" r="${5+i%4}" fill="#9b2335" opacity=".85"/>`).join('')],
['Mảng bầm','>1 cm',()=>`<path d="M60 70 Q110 30 170 60 Q200 110 140 140 Q70 150 50 110Z" fill="#6c3483" opacity=".7"/><path d="M80 80 Q120 60 160 80 Q170 110 130 125 Q90 128 80 100Z" fill="#2e86c1" opacity=".35"/>`]].map((r,i)=>`<g transform="translate(${30+i*285} 60)"><rect width="270" height="210" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(12,24,r[0],{fw:700})}${T(12,44,r[1],{fs:12.5,c:'#5a6b69'})}<g transform="translate(20 50)"><rect width="230" height="140" rx="10" fill="url(#skin2)"/>${r[2]()}</g></g>`).join('')}
<g transform="translate(30 290)"><rect width="400" height="160" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(12,24,'Nghiệm pháp kính (ấn lam kính)',{fw:700})}
<rect x="20" y="40" width="160" height="100" rx="8" fill="url(#skin2)"/><circle cx="70" cy="90" r="20" fill="#e74c3c" opacity=".5"/><circle cx="130" cy="90" r="14" fill="#9b2335"/>
<rect x="40" y="58" width="120" height="64" rx="4" fill="#dff3fb" opacity=".55" stroke="#7fb3d5"/>
${T(196,72,'Ban đỏ giãn mạch: MẤT khi ấn',{fs:12.5})}${T(196,100,'Xuất huyết: KHÔNG mất',{fs:12.5,fw:700,c:'#9b2335'})}${T(196,128,'Sờ thấy gồ → viêm mạch',{fs:12.5})}</g>
${card(450,290,420,160,'Cấp cứu: ban xuất huyết + sốt',['• Nhiễm não mô cầu (ban hoại tử lan nhanh)','  → kháng sinh ngay, không chờ xét nghiệm','• Nhiễm khuẩn huyết – DIC, sốt xuất huyết Dengue','• Xét nghiệm: tiểu cầu, lam máu, PT, aPTT, fibrinogen'],'#c0392b')}`),'Chấm xuất huyết <2 mm, ban xuất huyết 2 mm–1 cm, mảng bầm >1 cm. Xuất huyết không mất khi ấn kính, khác ban đỏ do giãn mạch; ban xuất huyết sờ thấy gồ gợi ý viêm mạch.'],

/* ===== HỘI CHỨNG TIỀN ĐÌNH – HINTS ===== */
tiendinh:[W('900 500',`${BG}
${H(24,34,'Chóng mặt cấp liên tục: khám HINTS phân biệt ngoại biên – trung ương')}
<g transform="translate(30 60)"><rect width="840" height="230" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(16,28,'Nghiệm pháp lắc đầu (Head Impulse)',{fw:700})}
${[[150,'Bình thường / trung ương','Mắt vẫn nhìn mục tiêu',0],[560,'Ngoại biên (bên bệnh)','Mắt trôi theo đầu → giật mắt điều chỉnh',1]].map(r=>`<g transform="translate(${r[0]} 130)">
<circle cx="0" cy="0" r="56" fill="url(#skin)" stroke="#b77c55" transform="rotate(${r[3]?-25:-25})"/>
<g transform="rotate(-25)"><ellipse cx="-20" cy="-8" rx="13" ry="8" fill="#fff" stroke="#6b5a4c"/><ellipse cx="20" cy="-8" rx="13" ry="8" fill="#fff" stroke="#6b5a4c"/>
<circle cx="${r[3]?-26:-12}" cy="-8" r="5" fill="#2c3e50"/><circle cx="${r[3]?14:28}" cy="-8" r="5" fill="#2c3e50"/></g>
${arr('M-70 -70 Q-90 -20 -70 30','#2471a3',2.4)}
${r[3]?arr('M60 -60 L100 -60','#c0392b',2.6):''}
${T(-90,82,r[1],{fs:12.5,fw:700})}${T(-90,100,r[2],{fs:12,c:r[3]?'#c0392b':'#3a4a48'})}</g>`).join('')}
${T(380,130,'mục tiêu',{fs:12,c:'#5a6b69'})}<circle cx="410" cy="110" r="6" fill="#c0392b"/>
</g>
${card(30,305,410,180,'Gợi ý NGOẠI BIÊN (lành tính hơn)',['• Lắc đầu: BẤT THƯỜNG (có giật mắt điều chỉnh)','• Rung giật nhãn cầu ngang, một chiều,','  giảm khi nhìn cố định','• Không lệch trục nhãn cầu dọc (skew)','→ viêm thần kinh tiền đình'],'#0f5c5a')}
${card(460,305,410,180,'Gợi ý TRUNG ƯƠNG (đột quỵ!)',['• Lắc đầu: BÌNH THƯỜNG','• Rung giật nhãn cầu đổi chiều theo hướng nhìn','  hoặc dọc đơn thuần','• Có lệch trục nhãn cầu dọc (skew)','→ MRI (CT bỏ sót nhồi máu hố sau)'],'#c0392b')}`),'Ở bệnh nhân chóng mặt cấp liên tục có rung giật nhãn cầu: nghiệm pháp lắc đầu bất thường gợi ý tổn thương ngoại biên; nghiệm pháp lắc đầu bình thường, rung giật nhãn cầu đổi chiều hoặc lệch trục nhãn cầu dọc gợi ý đột quỵ.']
});
window.YK_FIG.vongraefe=window.YK_FIG.loimat;
})();
