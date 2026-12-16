/* Hình minh họa đợt 5 – dấu hiệu khám bụng, thận, kiểu thở, mạch, cơ xương khớp */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||14}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${s}</text>`;
const H=(x,y,s,c)=>T(x,y,s,{fs:17,fw:700,c:c||'#0f5c5a'});
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="${w||3}" marker-end="url(#ah)"/>`;
const leg=(x,y,items)=>items.map((t,i)=>`${NUM(x,y+i*34,i+1)}${T(x+22,y+5+i*34,t,{fs:13.5})}`).join('');
/* thân người nằm ngửa nhìn từ trước (bụng) */
const torso=(ox,oy,s)=>`<g transform="translate(${ox} ${oy}) scale(${s||1})">
<path d="M40 0 Q120 -14 200 0 L214 60 Q222 150 210 240 Q200 300 190 330 L50 330 Q40 300 30 240 Q18 150 26 60Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M60 70 Q120 100 180 70" fill="none" stroke="#c48b66" stroke-width="1.3" stroke-dasharray="5 4"/>
<circle cx="120" cy="200" r="4.5" fill="#a86a48"/>
<path d="M54 290 Q120 318 186 290" fill="none" stroke="#c48b66" stroke-width="1.2"/>
</g>`;

Object.assign(window.YK_FIG,{

/* ===== McBURNEY + ROVSING + CƠ THẮT LƯNG ===== */
mcburney:[W('900 540',`${BG}
${H(24,34,'Điểm McBurney và các nghiệm pháp viêm ruột thừa')}
${torso(40,70,1.3)}
<g transform="translate(40 70) scale(1.3)">
<circle cx="56" cy="292" r="5" fill="#2c3e50"/><circle cx="184" cy="292" r="5" fill="#2c3e50"/>
<path d="M120 200 L56 292" stroke="#2c3e50" stroke-width="1.6" stroke-dasharray="6 4"/>
<circle cx="77" cy="261" r="26" fill="url(#pain)"/>
<circle cx="77" cy="261" r="6" fill="#c0392b" stroke="#fff" stroke-width="2"/>
<path d="M200 270 q-30 -20 -60 -50 q-30 -25 -55 -10" fill="none" stroke="#2471a3" stroke-width="2.4" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<ellipse cx="170" cy="268" rx="22" ry="14" fill="url(#glove)" stroke="#2d7d97"/>
</g>
${NUM(172,430,1)}${NUM(96,486,2)}${NUM(300,372,3,'#2471a3')}
<g transform="translate(470 60)">
${T(0,10,'Cách xác định',{fw:700,fs:15})}
${leg(12,40,['Điểm McBurney: 1/3 ngoài – 2/3 trong','Gai chậu trước trên phải (mốc ngoài)','Dấu Rovsing: ấn hố chậu TRÁI → đau bên PHẢI'])}
<rect x="0" y="160" width="400" height="300" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,188,'Dấu cơ thắt lưng chậu (nằm nghiêng trái)',{fw:700,fs:14})}
<g transform="translate(30 210)">
<path d="M10 60 Q60 30 140 40 L190 46" fill="none" stroke="#b77c55" stroke-width="26" stroke-linecap="round"/>
<path d="M190 46 L300 70" stroke="#d9a079" stroke-width="22" stroke-linecap="round"/>
<path d="M300 70 L340 140" stroke="#d9a079" stroke-width="18" stroke-linecap="round"/>
<circle cx="190" cy="46" r="10" fill="#c0392b" opacity=".6"/>
${arr('M300 110 Q330 90 345 60','#2471a3',3)}
${T(10,100,'Duỗi thụ động háng phải',{fs:12.5})}
${T(10,120,'→ đau hố chậu phải/hông lưng',{fs:12.5,c:'#c0392b'})}
</g>
${T(16,370,'Dấu cơ bịt: gấp háng – gối 90°, xoay trong',{fw:700,fs:14})}
${T(16,394,'→ đau hạ vị phải: ruột thừa thể tiểu khung',{fs:13,c:'#c0392b'})}
${T(16,424,'Đau quanh rốn → khu trú hố chậu phải sau 6–24 giờ',{fs:12.5})}
</g>`),'Điểm McBurney nằm trên đường nối rốn – gai chậu trước trên phải, cách gai chậu 1/3. Dấu Rovsing: ấn và giữ hố chậu trái gây đau hố chậu phải. Dấu cơ thắt lưng chậu gợi ý ruột thừa sau manh tràng; dấu cơ bịt gợi ý ruột thừa trong tiểu khung.'],

/* ===== KHÁM CỔ TRƯỚNG ===== */
khamco:[W('900 520',`${BG}
${H(24,34,'Khám cổ trướng: gõ đục thay đổi theo tư thế và dấu sóng vỗ')}
<g transform="translate(30 70)">
${T(0,10,'A. Nằm ngửa',{fw:700})}
<clipPath id="cA"><ellipse cx="190" cy="120" rx="170" ry="70"/></clipPath><ellipse cx="190" cy="120" rx="170" ry="70" fill="url(#skin2)"/><g clip-path="url(#cA)"><path d="M0 125 Q40 150 100 168 Q190 182 280 168 Q340 150 380 125 L380 200 L0 200Z" fill="url(#fluid)"/></g><ellipse cx="190" cy="120" rx="170" ry="70" fill="none" stroke="#b77c55" stroke-width="1.5"/>
<g fill="#f6e7d6" stroke="#c48b66"><circle cx="150" cy="100" r="18"/><circle cx="190" cy="92" r="18"/><circle cx="230" cy="100" r="18"/><circle cx="170" cy="126" r="16"/><circle cx="212" cy="126" r="16"/></g>
${T(150,70,'Ruột nổi: gõ TRONG',{fs:12.5,c:'#2471a3'})}
${T(100,215,'Hai bên mạn sườn: gõ ĐỤC',{fs:12.5,c:'#1f5f9c'})}
<path d="M40 150 L40 120" stroke="#1f5f9c" stroke-width="2.5" stroke-dasharray="4 3"/>
<path d="M340 150 L340 120" stroke="#1f5f9c" stroke-width="2.5" stroke-dasharray="4 3"/>
</g>
<g transform="translate(470 70)">
${T(0,10,'B. Nghiêng phải (chờ 30–60 giây)',{fw:700})}
<ellipse cx="190" cy="120" rx="170" ry="70" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M200 52 Q350 70 355 120 Q350 175 210 188 Q240 120 200 52Z" fill="url(#fluid)"/>
<g fill="#f6e7d6" stroke="#c48b66"><circle cx="90" cy="110" r="18"/><circle cx="130" cy="96" r="18"/><circle cx="120" cy="134" r="17"/><circle cx="160" cy="118" r="17"/></g>
${T(40,70,'Bên trên: chuyển thành TRONG',{fs:12.5,c:'#2471a3'})}
${T(110,225,'Bên dưới (phải): ĐỤC – ranh giới di chuyển',{fs:12.5,c:'#1f5f9c'})}
</g>
<g transform="translate(30 320)">
${T(0,10,'C. Dấu sóng vỗ (cổ trướng nhiều)',{fw:700})}
<ellipse cx="190" cy="100" rx="170" ry="62" fill="url(#skin2)" stroke="#b77c55"/>
<rect x="176" y="40" width="28" height="110" rx="10" fill="url(#sleeve)" stroke="#8a9aa5"/>
${T(150,180,'Trợ thủ đặt bờ tay giữa bụng',{fs:12.5})}
<ellipse cx="40" cy="100" rx="16" ry="26" fill="url(#glove)" stroke="#2d7d97"/>
<ellipse cx="342" cy="100" rx="16" ry="26" fill="url(#glove)" stroke="#2d7d97"/>
${arr('M70 100 Q190 70 310 100','#c0392b',2.5)}
${T(20,150,'Búng một bên',{fs:12.5})}${T(290,150,'Cảm nhận sóng',{fs:12.5})}
</g>
<g transform="translate(470 330)">
<rect width="400" height="170" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,28,'Chọc dò dịch cổ trướng',{fw:700})}
${T(16,54,'• Vị trí: hố chậu trái, 1/3 ngoài đường rốn – gai chậu',{fs:13})}
${T(16,78,'• SAAG ≥11 g/L → tăng áp cửa',{fs:13})}
${T(16,102,'• BC đa nhân ≥250/mm³ → viêm phúc mạc tiên phát',{fs:13})}
${T(16,126,'• Cấy: bơm dịch vào chai cấy máu tại giường',{fs:13})}
${T(16,150,'• Siêu âm phát hiện từ ~100 mL dịch',{fs:13})}
</g>`),'Cổ trướng: ruột nổi lên trên nên vùng quanh rốn gõ trong, hai mạn sườn gõ đục; khi nghiêng người, vùng đục di chuyển xuống phía thấp (nghiệm pháp nhạy nhất). Dấu sóng vỗ cần trợ thủ chặn sóng thành bụng, gặp khi dịch nhiều.'],

/* ===== GAN TO ===== */
ganto:[W('900 520',`${BG}
${H(24,34,'Khám gan: gõ chiều cao gan và sờ bờ dưới')}
<g transform="translate(40 60)">
<path d="M40 30 Q150 0 260 30 L276 100 Q284 230 268 380 L52 380 Q36 230 24 100Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M38 112 Q150 150 262 112" fill="none" stroke="#c48b66" stroke-width="1.3" stroke-dasharray="5 4"/>
<path d="M30 70 Q60 52 150 62 Q200 70 205 120 Q160 178 92 190 Q40 200 28 160Z" fill="url(#liver)" opacity=".82"/>
<line x1="80" y1="60" x2="80" y2="196" stroke="#fff" stroke-width="2.4"/>
<line x1="70" y1="62" x2="90" y2="62" stroke="#fff" stroke-width="2.4"/><line x1="70" y1="194" x2="90" y2="194" stroke="#fff" stroke-width="2.4"/>
${T(92,132,'12–15 cm',{fs:13,fw:700,c:'#fff'})}
<ellipse cx="76" cy="320" rx="24" ry="14" fill="url(#glove)" stroke="#2d7d97"/>
${arr('M76 300 L80 214','#2471a3',3)}
${T(110,316,'Bắt đầu từ hố chậu phải',{fs:12.5,c:'#2471a3'})}
${T(110,334,'đi dần lên theo nhịp thở',{fs:12.5,c:'#2471a3'})}
</g>
${NUM(100,108,1)}${NUM(150,250,2)}${NUM(116,380,3,'#2471a3')}
<g transform="translate(380 70)">
${leg(10,10,['Bờ trên: gõ ở khoang liên sườn 5 đường giữa đòn','Bờ dưới: gõ/sờ; gan to khi chiều cao >15 cm','Sờ từ hố chậu phải – không bỏ sót gan rất to'])}
<rect x="0" y="120" width="480" height="300" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,148,'Mô tả gan to',{fw:700})}
${T(16,174,'• Bờ: sắc (xơ gan) – tù (ứ huyết)',{fs:13})}
${T(16,198,'• Mặt: nhẵn – lổn nhổn (xơ gan nốt, u, di căn)',{fs:13})}
${T(16,222,'• Mật độ: mềm – chắc – cứng như đá (ung thư)',{fs:13})}
${T(16,246,'• Đau: viêm gan cấp, ứ huyết, áp xe',{fs:13})}
${T(16,270,'• Đập theo nhịp tim: hở van ba lá nặng',{fs:13})}
${T(16,294,'• Phản hồi gan – tĩnh mạch cổ (+): suy tim phải',{fs:13})}
${T(16,328,'Gan sa (khí phế thũng, tràn dịch màng phổi phải):',{fs:13,fw:700})}
${T(16,350,'sờ thấy bờ dưới nhưng chiều cao gan bình thường',{fs:13})}
${T(16,384,'Gan to + lách to → tăng áp cửa, bệnh máu, sốt rét…',{fs:13,c:'#c0392b'})}
</g>`),'Gõ xác định bờ trên và bờ dưới gan ở đường giữa đòn (bình thường khoảng 6–12 cm). Khi sờ, bắt đầu từ hố chậu phải và đi dần lên theo nhịp thở để không bỏ sót gan rất to; mô tả bờ, mặt, mật độ và mức đau.'],

/* ===== LÁCH TO – PHÂN ĐỘ HACKETT ===== */
lachto:[W('900 520',`${BG}
${H(24,34,'Lách to: hướng sờ và phân độ Hackett')}
<g transform="translate(40 60)">
<path d="M40 30 Q150 0 260 30 L276 100 Q284 230 268 400 L52 400 Q36 230 24 100Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M38 112 Q150 150 262 112" fill="none" stroke="#c48b66" stroke-width="1.3" stroke-dasharray="5 4"/>
<circle cx="150" cy="250" r="4.5" fill="#a86a48"/>
<path d="M232 90 Q275 120 262 200 Q240 300 180 360 Q150 330 200 250 Q220 170 205 110Z" fill="url(#spleen)" opacity=".55"/>
<path d="M205 150 l14 6 M200 190 l15 5 M190 230 l15 4" stroke="#fff" stroke-width="2"/>
${T(205,172,'khía',{fs:11,c:'#fff'})}
<g stroke="#5b2a5c" stroke-width="1.4" stroke-dasharray="5 4">
<line x1="20" y1="124" x2="280" y2="124"/><line x1="20" y1="187" x2="280" y2="187"/><line x1="20" y1="250" x2="280" y2="250"/><line x1="20" y1="325" x2="280" y2="325"/><line x1="20" y1="398" x2="280" y2="398"/></g>
${['I','II','III','IV','V'].map((r,i)=>T(286,[128,191,254,329,398][i],r,{fs:14,fw:700,c:'#6b2f6c'})).join('')}
<ellipse cx="60" cy="380" rx="24" ry="14" fill="url(#glove)" stroke="#2d7d97"/>
${arr('M70 366 Q140 260 226 150','#2471a3',3)}
</g>
<g transform="translate(400 70)">
<rect width="470" height="200" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,28,'Phân độ Hackett (sốt rét)',{fw:700})}
${T(16,54,'0: không sờ thấy kể cả khi hít sâu',{fs:13})}
${T(16,76,'I: sờ thấy dưới bờ sườn khi hít sâu',{fs:13})}
${T(16,98,'II: đến giữa đường bờ sườn – rốn (đường giữa đòn)',{fs:13})}
${T(16,120,'III: đến ngang rốn',{fs:13})}
${T(16,142,'IV: dưới rốn, đến giữa rốn – khớp mu',{fs:13})}
${T(16,164,'V: xuống hố chậu',{fs:13})}
<rect y="220" width="470" height="210" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,248,'Phân biệt lách to với thận trái to',{fw:700})}
${T(16,274,'• Lách có khía, di động theo nhịp thở',{fs:13})}
${T(16,298,'• Không đưa được tay vào giữa lách và bờ sườn',{fs:13})}
${T(16,322,'• Gõ đục; thận gõ trong do đại tràng nằm trước',{fs:13})}
${T(16,346,'• Thận chạm thắt lưng, bập bềnh thận (+)',{fs:13})}
${T(16,380,'Tư thế: nằm ngửa rồi nghiêng phải 45° (Schuster)',{fs:13,c:'#2471a3'})}
${T(16,404,'Sờ chéo từ hố chậu phải lên hạ sườn trái',{fs:13,c:'#2471a3'})}
</g>`),'Lách to phát triển chéo từ hạ sườn trái xuống phía hố chậu phải, nên sờ theo hướng ngược lại từ hố chậu phải lên. Phân độ Hackett dùng trong sốt rét; bờ trước lách có khía giúp phân biệt với thận trái to.'],

/* ===== CHẠM THẬN – BẬP BỀNH ===== */
chamthan:[W('900 500',`${BG}
${H(24,34,'Chạm thận – bập bềnh thận (khám hai tay)')}
<g transform="translate(40 70)">
<rect x="0" y="230" width="460" height="22" rx="6" fill="#d9dfe3"/>
<path d="M20 230 Q40 120 160 110 L380 112 Q440 120 450 230Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<ellipse cx="250" cy="185" rx="58" ry="34" fill="#b24a4a" opacity=".75"/>
<path d="M250 160 q-14 25 0 50" fill="none" stroke="#fff" stroke-width="2"/>
${T(212,190,'Thận',{fs:13,fw:700,c:'#fff'})}
<path d="M180 248 Q250 270 320 248 L320 300 Q250 318 180 300Z" fill="url(#glove)" stroke="#2d7d97"/>
${T(186,332,'Tay sau: đặt góc sườn – sống lưng, hất lên',{fs:12.5})}
${arr('M250 296 L250 228','#c0392b',3.4)}
<path d="M190 80 Q250 60 320 80 L322 112 Q250 96 188 112Z" fill="url(#glove)" stroke="#2d7d97"/>
${T(186,52,'Tay trước: đặt hạ sườn, cảm nhận khối chạm vào',{fs:12.5})}
${arr('M250 120 L250 146','#2471a3',2.6)}
</g>
<g transform="translate(540 80)">
<rect width="330" height="370" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,30,'Cách làm',{fw:700})}
${T(16,56,'1. Bệnh nhân nằm ngửa, hít sâu',{fs:13})}
${T(16,78,'2. Chạm thắt lưng: tay sau đẩy nhẹ,',{fs:13})}
${T(34,98,'tay trước cảm nhận khối',{fs:13})}
${T(16,120,'3. Bập bềnh: hất nhanh – khối chạm',{fs:13})}
${T(34,140,'tay trước rồi rơi về tay sau',{fs:13})}
${T(16,176,'Thận to gặp trong',{fw:700})}
${T(16,200,'• Thận ứ nước – ứ mủ (sỏi, u chèn)',{fs:13})}
${T(16,222,'• Thận đa nang (hai bên)',{fs:13})}
${T(16,244,'• U thận (người lớn), u Wilms (trẻ em)',{fs:13})}
${T(16,266,'• Áp xe quanh thận',{fs:13})}
${T(16,302,'Bước tiếp theo: siêu âm thận',{fs:13,fw:700,c:'#2471a3'})}
${T(16,334,'Thận bình thường thường không sờ thấy',{fs:12.5,c:'#5a6b69'})}
${T(16,352,'(trừ cực dưới thận phải ở người gầy)',{fs:12.5,c:'#5a6b69'})}
</g>`),'Khám thận bằng hai tay: một tay đặt ở góc sườn – sống lưng đẩy hoặc hất lên, tay kia đặt ở hạ sườn trước cảm nhận khối thận chạm vào (chạm thắt lưng) hoặc nảy lên rồi rơi lại (bập bềnh thận).'],

/* ===== RUNG THẬN ===== */
rungthan:[W('900 480',`${BG}
${H(24,34,'Rung thận (vỗ góc sườn – sống lưng)')}
<g transform="translate(60 60)">
<path d="M80 20 Q200 -10 320 20 L340 120 Q350 260 330 400 L70 400 Q50 260 60 120Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<line x1="200" y1="20" x2="200" y2="400" stroke="#c48b66" stroke-width="2" stroke-dasharray="6 5"/>
<path d="M90 190 Q150 230 200 230" fill="none" stroke="#c48b66" stroke-width="1.6"/>
<path d="M310 190 Q250 230 200 230" fill="none" stroke="#c48b66" stroke-width="1.6"/>
<ellipse cx="140" cy="230" rx="30" ry="46" fill="#b24a4a" opacity=".35"/>
<ellipse cx="260" cy="236" rx="30" ry="46" fill="#b24a4a" opacity=".35"/>
<circle cx="140" cy="244" r="40" fill="url(#pain)"/>
<rect x="104" y="226" width="72" height="44" rx="14" fill="url(#glove)" stroke="#2d7d97"/>
<rect x="114" y="160" width="52" height="50" rx="14" fill="url(#glove)" stroke="#2d7d97" transform="rotate(-8 140 185)"/>
${arr('M140 150 L140 216','#c0392b',3.4)}
${T(206,214,'Xương sườn 12',{fs:12})}${T(206,390,'Cột sống',{fs:12})}
</g>
<g transform="translate(470 80)">
<rect width="400" height="340" rx="14" fill="#fff" stroke="#d7e2e0"/>
${T(16,30,'Cách làm',{fw:700})}
${T(16,56,'• Bệnh nhân ngồi; đặt lòng bàn tay trái lên góc',{fs:13})}
${T(30,76,'giữa xương sườn 12 và cột sống',{fs:13})}
${T(16,98,'• Vỗ vừa phải bằng bờ trụ nắm tay phải',{fs:13})}
${T(16,120,'• So sánh hai bên; dương tính khi đau nhói',{fs:13})}
${T(16,158,'Dương tính gợi ý',{fw:700})}
${T(16,182,'• Viêm thận bể thận',{fs:13})}
${T(16,204,'• Cơn đau quặn thận – thận ứ nước cấp',{fs:13})}
${T(16,226,'• Áp xe thận/quanh thận, nhồi máu thận',{fs:13})}
${T(16,262,'Rung thận (+) + sốt ở người có sỏi niệu quản',{fs:13,fw:700,c:'#c0392b'})}
${T(16,284,'→ nghĩ viêm thận bể thận tắc nghẽn',{fs:13,c:'#c0392b'})}
${T(16,306,'→ siêu âm, giải áp khẩn',{fs:13,c:'#c0392b'})}
</g>`),'Vỗ nhẹ vừa phải lên mu bàn tay đặt ở góc sườn – sống lưng; so sánh hai bên. Đau nhói gợi ý viêm thận bể thận hoặc thận ứ nước cấp.'],

/* ===== KIỂU THỞ ===== */
cheyne:[W('900 560',`${BG}
${H(24,34,'Các kiểu thở bất thường')}
${(()=>{const rows=[
['Bình thường','12–20 lần/phút, đều','M0 0 '+Array.from({length:12},(_,i)=>`Q${i*60+15} -22 ${i*60+30} 0 Q${i*60+45} 22 ${i*60+60} 0`).join(' ')],
['Kussmaul','Sâu, đều – toan chuyển hóa','M0 0 '+Array.from({length:9},(_,i)=>`Q${i*80+20} -40 ${i*80+40} 0 Q${i*80+60} 40 ${i*80+80} 0`).join(' ')],
['Cheyne–Stokes','Tăng – giảm dần → ngừng (suy tim)',(()=>{let d='M0 0',x=0;[[6,8],[12,8],[20,8],[26,8],[20,8],[12,8],[6,8]].forEach(([a,w])=>{d+=` Q${x+w*1.5} ${-a} ${x+w*3} 0 Q${x+w*4.5} ${a} ${x+w*6} 0`;x+=w*6});d+=` L${x+130} 0`;x+=130;[[6,8],[12,8],[20,8],[26,8],[20,8],[12,8],[6,8]].forEach(([a,w])=>{d+=` Q${x+w*1.5} ${-a} ${x+w*3} 0 Q${x+w*4.5} ${a} ${x+w*6} 0`;x+=w*6});return d})()],
['Biot (thất điều)','Không đều, ngừng bất kỳ (hành não)',(()=>{let d='M0 0',x=0;[[18,7],[8,5],[0,60],[24,9],[14,6],[0,30],[10,6],[22,8],[0,80],[16,7],[6,5],[20,8]].forEach(([a,w])=>{if(!a){d+=` L${x+w} 0`;x+=w}else{d+=` Q${x+w*1.5} ${-a} ${x+w*3} 0 Q${x+w*4.5} ${a} ${x+w*6} 0`;x+=w*6}});return d})()],
['Thở nhanh nông','>24 lần/phút, nông (viêm phổi)','M0 0 '+Array.from({length:24},(_,i)=>`Q${i*30+7} -10 ${i*30+15} 0 Q${i*30+22} 10 ${i*30+30} 0`).join(' ')]];
return rows.map((r,i)=>`<g transform="translate(24 ${78+i*94})"><rect width="852" height="82" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,r[0],{fw:700,fs:15,c:'#0f5c5a'})}${T(14,50,r[1],{fs:12.5,c:'#3a4a48'})}<g transform="translate(320 44) scale(0.62 1)"><line x1="0" y1="0" x2="850" y2="0" stroke="#e1e7e6"/><path d="${r[2]}" fill="none" stroke="#c0392b" stroke-width="2.6"/></g></g>`).join('')})()}
`),'Hình dạng đường hô hấp theo thời gian. Kussmaul: sâu, đều (toan chuyển hóa). Cheyne–Stokes: biên độ tăng rồi giảm theo chu kỳ, xen ngừng thở (suy tim, tổn thương bán cầu). Biot: không đều hoàn toàn (tổn thương hành não, báo hiệu ngừng thở).'],

/* ===== MẠCH NGHỊCH THƯỜNG ===== */
machnghich:[W('900 480',`${BG}
${H(24,34,'Mạch nghịch thường: HA tâm thu giảm >10 mmHg khi hít vào')}
<g transform="translate(60 70)">
<rect width="780" height="240" rx="12" fill="#fff" stroke="#d7e2e0"/>
<rect x="250" y="10" width="240" height="220" fill="#e8f2fb"/>
${T(310,32,'HÍT VÀO',{fw:700,c:'#2471a3'})}${T(80,32,'THỞ RA',{fw:700})}${T(560,32,'THỞ RA',{fw:700})}
<line x1="20" y1="70" x2="760" y2="70" stroke="#c0392b" stroke-dasharray="6 4"/>${T(24,64,'120 mmHg',{fs:12,c:'#c0392b'})}
<line x1="20" y1="104" x2="760" y2="104" stroke="#2471a3" stroke-dasharray="6 4"/>${T(24,98,'105 mmHg',{fs:12,c:'#2471a3'})}
${(()=>{let d='M100 200',x=100;for(let i=0;i<11;i++){const inh=x>230&&x<480;const top=inh?104:70;d+=` L${x+12} ${top} L${x+26} ${top+40} L${x+34} ${top+30} L${x+60} 200`;x+=60}return `<path d="${d}" fill="none" stroke="#2c3e50" stroke-width="2.6"/>`})()}
${T(500,228,'Chênh 15 mmHg → dương tính',{fs:13,fw:700,c:'#c0392b'})}
</g>
<g transform="translate(60 330)">
<rect width="380" height="130" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(14,26,'Cách đo bằng huyết áp kế',{fw:700})}
${T(14,50,'1. Xả rất chậm; ghi mức đầu tiên nghe',{fs:13})}
${T(30,70,'Korotkoff chỉ ở thì thở ra',{fs:13})}
${T(14,92,'2. Ghi mức nghe được ở cả hai thì',{fs:13})}
${T(14,114,'3. Hiệu số >10 mmHg = dương tính',{fs:13})}
</g>
<g transform="translate(460 330)">
<rect width="380" height="130" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(14,26,'Nguyên nhân',{fw:700})}
${T(14,50,'• Chèn ép tim (kèm tam chứng Beck)',{fs:13})}
${T(14,72,'• Hen nặng, đợt cấp COPD nặng',{fs:13})}
${T(14,94,'• Thuyên tắc phổi lớn, tràn khí áp lực',{fs:13})}
${T(14,116,'• Sốc giảm thể tích',{fs:13})}
</g>`),'Trong chèn ép tim, khi hít vào máu về thất phải tăng đẩy vách liên thất sang trái, làm giảm thể tích tống máu thất trái và HA tâm thu. Chênh lệch giữa thở ra và hít vào trên 10 mmHg là mạch nghịch thường.'],

/* ===== PHALEN – TINEL ===== */
phalen:[W('900 480',`${BG}
${H(24,34,'Nghiệm pháp Phalen và Tinel (hội chứng ống cổ tay)')}
<g transform="translate(60 70)">
${T(0,10,'A. Phalen – gấp cổ tay tối đa 60 giây',{fw:700})}
<path d="M40 280 L150 150 L170 160 L70 290Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M300 280 L190 150 L170 160 L270 290Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M150 150 Q140 80 170 60 Q200 80 190 150Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M156 140 Q150 90 170 70 M184 140 Q190 90 170 70" fill="none" stroke="#c48b66"/>
<circle cx="170" cy="155" r="30" fill="url(#pain)"/>
${T(210,110,'Hai mu tay áp vào nhau',{fs:12.5})}
${T(10,320,'(+) tê bì ngón 1, 2, 3 và nửa ngoài ngón 4',{fs:12.5,c:'#c0392b'})}
</g>
<g transform="translate(470 70)">
${T(0,10,'B. Tinel – gõ thần kinh giữa ở cổ tay',{fw:700})}
<path d="M20 230 L250 210 Q300 205 330 180 L380 150 L388 166 L340 200 L390 196 L392 212 L340 222 L388 236 L384 252 L330 246 Q300 262 250 262 L20 282Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M60 246 L330 226" stroke="#e0c34a" stroke-width="5"/>
${T(80,300,'Thần kinh giữa',{fs:12.5,c:'#9a7b1f'})}
<g transform="rotate(-20 230 150)"><rect x="200" y="70" width="12" height="90" rx="4" fill="#7f8c8d"/><rect x="186" y="56" width="40" height="22" rx="6" fill="#95a5a6"/></g>
${arr('M262 168 L250 214','#c0392b',3)}
${T(250,120,'Gõ tại nếp cổ tay',{fs:12.5})}
${T(20,340,'(+) dị cảm lan xuống các ngón',{fs:12.5,c:'#c0392b'})}

</g>`),'Phalen: giữ hai cổ tay gấp tối đa trong 60 giây. Tinel: gõ lên thần kinh giữa ở nếp cổ tay. Dương tính khi xuất hiện tê bì hoặc dị cảm vùng thần kinh giữa chi phối (ngón 1–3 và nửa ngoài ngón 4). Nghiệm pháp Durkan (ấn ống cổ tay 30 giây) nhạy nhất; xác định bằng điện cơ – dẫn truyền thần kinh.'],

/* ===== LACHMAN – NGĂN KÉO ===== */
ngankeo:[W('900 460',`${BG}
${H(24,34,'Nghiệm pháp Lachman và ngăn kéo trước (dây chằng chéo trước)')}
<g transform="translate(40 70)">
${T(0,10,'A. Lachman – gối gấp 20–30°',{fw:700})}
<rect x="0" y="260" width="420" height="16" rx="5" fill="#d9dfe3"/>
<path d="M20 200 L210 150" stroke="#d9a079" stroke-width="46" stroke-linecap="round"/>
<path d="M210 150 L400 230" stroke="#e7b58f" stroke-width="40" stroke-linecap="round"/>
<ellipse cx="150" cy="150" rx="40" ry="26" fill="url(#glove)" stroke="#2d7d97"/>
${T(100,110,'Giữ cố định đùi',{fs:12.5})}
<ellipse cx="270" cy="190" rx="38" ry="26" fill="url(#glove)" stroke="#2d7d97"/>
${arr('M270 214 L250 140','#c0392b',3.4)}
${T(270,250,'Kéo mâm chày ra trước',{fs:12.5,c:'#c0392b'})}
${T(0,310,'(+) mâm chày trượt nhiều, không có điểm dừng chắc',{fs:12.5})}
</g>
<g transform="translate(480 70)">
${T(0,10,'B. Ngăn kéo trước – gối gấp 90°',{fw:700})}
<rect x="0" y="300" width="380" height="16" rx="5" fill="#d9dfe3"/>
<path d="M20 290 L170 120" stroke="#d9a079" stroke-width="46" stroke-linecap="round"/>
<path d="M170 120 L230 290" stroke="#e7b58f" stroke-width="40" stroke-linecap="round"/>
<rect x="200" y="280" width="80" height="24" rx="8" fill="#e7b58f"/>
<ellipse cx="200" cy="170" rx="44" ry="24" fill="url(#glove)" stroke="#2d7d97" transform="rotate(70 200 170)"/>
${arr('M220 170 L290 150','#c0392b',3.4)}
${T(260,130,'Kéo ra trước',{fs:12.5,c:'#c0392b'})}
${T(240,330,'Ngồi đè giữ bàn chân',{fs:12})}
${T(0,360,'(+) trượt >5 mm so với gối lành',{fs:12.5})}
</g>`),'Lachman (nhạy nhất): gối gấp 20–30°, một tay giữ đùi, tay kia kéo đầu trên xương chày ra trước. Ngăn kéo trước: gối gấp 90°, ngồi giữ bàn chân, kéo xương chày ra trước. So sánh với gối lành.'],

/* ===== SCHOBER ===== */
schober:[W('900 460',`${BG}
${H(24,34,'Nghiệm pháp Schober (độ giãn cột sống thắt lưng)')}
<g transform="translate(60 60)">
${T(30,10,'Đứng thẳng',{fw:700})}
<path d="M40 30 Q100 20 160 30 L170 360 L30 360Z" fill="url(#skin2)" stroke="#b77c55"/>
<line x1="100" y1="30" x2="100" y2="360" stroke="#c48b66" stroke-dasharray="5 4"/>
<circle cx="70" cy="300" r="5" fill="#a86a48"/><circle cx="130" cy="300" r="5" fill="#a86a48"/>
<line x1="70" y1="300" x2="130" y2="300" stroke="#a86a48" stroke-dasharray="3 3"/>
<circle cx="100" cy="300" r="6" fill="#c0392b"/><circle cx="100" cy="200" r="6" fill="#c0392b"/>
<line x1="186" y1="200" x2="186" y2="300" stroke="#2c3e50" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/>
${T(196,256,'10 cm',{fw:700})}
${T(150,330,'Hố thắt lưng',{fs:12})}${T(150,346,'(ngang L5)',{fs:12})}
</g>
<g transform="translate(380 60)">
${T(30,10,'Cúi tối đa, gối thẳng',{fw:700})}
<path d="M20 340 Q30 140 150 80 Q230 50 300 110 L280 140 Q220 100 160 130 Q80 180 90 340Z" fill="url(#skin2)" stroke="#b77c55"/>
<circle cx="62" cy="290" r="6" fill="#c0392b"/><circle cx="98" cy="150" r="6" fill="#c0392b"/>
<path d="M40 290 Q50 200 80 150" fill="none" stroke="#2c3e50" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/>
${T(0,206,'≥15 cm',{fw:700,c:'#0f8a5f'})}
</g>
<g transform="translate(690 90)">
<rect width="190" height="250" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(12,28,'Đánh giá',{fw:700})}
${T(12,54,'Bình thường:',{fs:13})}${T(12,74,'tăng ≥5 cm',{fs:13,fw:700,c:'#0f8a5f'})}
${T(12,104,'Giảm: tăng <4–5 cm',{fs:13,c:'#c0392b'})}
${T(12,136,'• Viêm cột sống',{fs:12.5})}${T(22,154,'dính khớp',{fs:12.5})}
${T(12,176,'• Thoái hóa nặng',{fs:12.5})}
${T(12,198,'• Co cơ do đau',{fs:12.5})}${T(22,216,'cấp (tạm thời)',{fs:12.5})}
</g>`),'Đánh dấu điểm ngang hai hố thắt lưng (L5) và điểm trên đó 10 cm khi đứng thẳng; đo lại khi cúi tối đa với gối thẳng. Bình thường khoảng cách tăng thêm ít nhất 5 cm.'],

/* ===== PATRICK (FABER) ===== */
patrick:[W('900 440',`${BG}
${H(24,34,'Nghiệm pháp Patrick – FABER (gấp – dạng – xoay ngoài)')}
<g transform="translate(40 60)">
<rect x="0" y="300" width="520" height="18" rx="6" fill="#d9dfe3"/>
<path d="M20 270 Q60 250 140 250 L200 252" stroke="#e7b58f" stroke-width="54" stroke-linecap="round" fill="none"/>
<path d="M200 262 L480 270" stroke="#d9a079" stroke-width="36" stroke-linecap="round"/>
<path d="M200 240 L330 120" stroke="#d9a079" stroke-width="38" stroke-linecap="round"/>
<path d="M330 120 L360 250" stroke="#e7b58f" stroke-width="32" stroke-linecap="round"/>
<ellipse cx="372" cy="262" rx="20" ry="12" fill="#e7b58f"/>
${T(380,240,'Gót đặt lên gối đối bên',{fs:12})}
<ellipse cx="330" cy="104" rx="30" ry="18" fill="url(#glove)" stroke="#2d7d97"/>
${arr('M342 22 L334 76','#c0392b',3)}
${T(352,50,'Ấn gối xuống giường',{fs:12.5,c:'#c0392b'})}
<ellipse cx="170" cy="224" rx="28" ry="16" fill="url(#glove)" stroke="#2d7d97"/>
${T(60,200,'Giữ gai chậu đối bên',{fs:12.5})}
<circle cx="205" cy="250" r="30" fill="url(#pain)"/>
<circle cx="150" cy="292" r="26" fill="#9b59b6" opacity=".35"/>
</g>
<g transform="translate(600 80)">
<rect width="280" height="300" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(14,28,'Đọc kết quả',{fw:700})}
<circle cx="24" cy="56" r="8" fill="#e5372a" opacity=".6"/>${T(40,61,'Đau bẹn – trước háng:',{fs:13})}
${T(40,81,'bệnh khớp háng',{fs:13,fw:700})}
<circle cx="24" cy="112" r="8" fill="#9b59b6" opacity=".6"/>${T(40,117,'Đau mông – sau:',{fs:13})}
${T(40,137,'khớp cùng chậu',{fs:13,fw:700})}
${T(14,176,'Viêm khớp cùng chậu:',{fs:13,fw:700})}
${T(14,198,'viêm cột sống dính khớp,',{fs:13})}
${T(14,218,'nhiễm khuẩn (sau sinh, lao,',{fs:13})}
${T(14,238,'Brucella, Whitmore)',{fs:13})}
${T(14,272,'Xác định: MRI khớp cùng chậu',{fs:12.5,c:'#2471a3'})}
</g>`),'Bệnh nhân nằm ngửa, đặt gót chân lên gối đối bên (tư thế số 4); giữ gai chậu đối bên và ấn nhẹ gối xuống. Đau vùng bẹn gợi ý bệnh khớp háng, đau vùng mông gợi ý khớp cùng chậu.'],

/* ===== RUN VỖ CÁNH ===== */
runvocanh:[W('900 440',`${BG}
${H(24,34,'Run vỗ cánh (asterixis)')}
<g transform="translate(60 60)">
<path d="M0 200 L240 190" stroke="url(#sleeve)" stroke-width="54" stroke-linecap="round"/>
<path d="M0 200 L240 190" stroke="#d9a079" stroke-width="40" stroke-linecap="round" opacity=".9"/>
<g>
<path d="M240 170 L270 90 L284 94 L262 170 L286 80 L300 84 L278 172 L306 92 L318 98 L292 178 L318 120 L330 126 L300 196 Q270 214 240 210Z" fill="url(#skin2)" stroke="#b77c55"/>
${T(250,62,'Duỗi cổ tay, xòe ngón',{fs:12.5})}
</g>
<g opacity=".55">
<path d="M240 196 L330 250 L326 264 L240 214Z" fill="url(#skin2)" stroke="#b77c55" stroke-dasharray="4 3"/>
</g>
${arr('M340 150 Q370 200 340 250','#c0392b',3)}
${arr('M360 250 Q395 200 362 150','#2471a3',3)}
${T(380,210,'Gập xuống đột ngột rồi duỗi lên',{fs:12.5,c:'#c0392b'})}
${T(0,290,'Bệnh nhân duỗi thẳng hai tay ra trước, ngửa cổ tay tối đa, giữ ≥30 giây',{fs:13})}
</g>
<g transform="translate(60 380)">
${T(0,0,'Nguyên nhân: bệnh não gan (độ II) • ure máu cao • tăng CO₂ máu • rối loạn điện giải • thuốc (phenytoin, valproat)',{fs:13,c:'#3a4a48'})}
</g>`),'Yêu cầu bệnh nhân duỗi thẳng hai tay, ngửa cổ tay tối đa và xòe các ngón. Run vỗ cánh là các nhịp mất trương lực thoáng qua làm bàn tay gập xuống đột ngột rồi duỗi lại; gặp trong bệnh não gan, ure máu cao, tăng CO₂ máu.']
});
window.YK_FIG.kussmaul=window.YK_FIG.cheyne;
window.YK_FIG.biot=window.YK_FIG.cheyne;
window.YK_FIG.rovsing=window.YK_FIG.mcburney;
window.YK_FIG.cothatlung=window.YK_FIG.mcburney;
window.YK_FIG.blumberg=window.YK_FIG.mcburney;
})();
