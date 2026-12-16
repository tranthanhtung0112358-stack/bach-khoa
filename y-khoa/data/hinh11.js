/* Hình đợt 11 – Giải phẫu ứng dụng */
(function(){
const {W}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const esc=s=>String(s).replace(/&(?!amp;|lt;|gt;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||12.5}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${esc(s)}</text>`;
const H=s=>T(24,34,s,{fs:17,fw:700,c:'#0f5c5a'});
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="${w||3}" marker-end="url(#ah)"/>`;
const card=(x,y,w,h,title,lines,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fs:13,fw:700,c:tc||'#1f2a2e'})}${lines.map((l,i)=>T(14,50+i*19,l,{fs:12})).join('')}</g>`;
const lab=(x1,y1,x2,y2,s,c,a)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7a8a88" stroke-width="1"/><circle cx="${x1}" cy="${y1}" r="2.2" fill="#7a8a88"/>${T(x2+(a==='end'?-4:4),y2+4,s,{fs:12,c:c||'#1f2a2e',a:a==='end'?'end':null})}`;
const X=(id,h,body,cap)=>{window.YK_FIG[id]=[W(`900 ${h+46}`,BG+body),cap]};

/* 1. Tam giác Calot */
X('calot',430,`${H('Tam giác Calot và "tầm nhìn an toàn" trong cắt túi mật')}
<g transform="translate(30 50)">
<path d="M10 20 Q200 -10 420 30 Q440 60 400 80 Q250 70 120 90 Q20 90 10 20Z" fill="url(#liver)" opacity=".9"/>
${T(170,45,'Mặt dưới gan',{fs:12,c:'#fff',fw:700})}
<path d="M120 130 Q110 200 150 280 Q175 320 205 300 Q225 270 200 200 Q185 150 175 120Z" fill="#7dbb6a" stroke="#4d8a3e" stroke-width="1.6"/>
${T(150,260,'Túi mật',{fs:12,c:'#1d4416',fw:700})}
<path d="M245 90 L250 380" stroke="#4d8a3e" stroke-width="12" stroke-linecap="round"/>
<path d="M245 90 L300 85 M245 90 L195 86" stroke="#4d8a3e" stroke-width="9" stroke-linecap="round"/>
<path d="M180 130 Q215 175 248 200" stroke="#4d8a3e" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M248 200 L180 130 L182 92 Q215 88 245 92Z" fill="#f4d03f" opacity=".35" stroke="#b7950b" stroke-dasharray="5 4"/>
<path d="M330 380 L320 200 Q300 140 270 115 Q240 100 215 110" stroke="#c0392b" stroke-width="5" fill="none"/>
<path d="M232 106 Q210 125 198 150" stroke="#c0392b" stroke-width="3.5" fill="none"/>
<circle cx="214" cy="140" r="7" fill="#e8c9a6" stroke="#a37857"/>
${lab(300,85,350,60,'Ống gan phải / trái')}
${lab(250,300,300,320,'Ống mật chủ')}
${lab(248,150,330,150,'Ống gan chung')}
${lab(200,160,100,185,'Ống túi mật','#2c6e1f','end')}
${lab(205,130,100,150,'ĐM túi mật','#c0392b','end')}
${lab(325,260,345,280,'ĐM gan riêng','#c0392b')}
${lab(214,140,100,115,'Hạch Calot','#7a5238','end')}
${T(195,118,'Calot',{fs:12,fw:700,c:'#7d6608'})}</g>
${card(500,60,370,190,'Ranh giới tam giác Calot',['• Trong: ống gan chung','• Dưới: ống túi mật','• Trên: bờ dưới gan (tam giác gan – mật)','Thành phần: ĐM túi mật (± ĐM gan phải','chạy lạc chỗ), hạch Calot'])}
${card(500,265,370,165,'Critical View of Safety (Strasberg)',['1. Phẫu tích sạch mỡ – xơ tam giác Calot','2. Tách 1/3 dưới túi mật khỏi giường gan','3. Chỉ còn ĐÚNG 2 cấu trúc vào túi mật','→ Mới được kẹp – cắt; giảm tổn thương','  đường mật chính'],'#c0392b')}`,
'Tam giác Calot giới hạn bởi ống gan chung, ống túi mật và bờ dưới gan; chứa động mạch túi mật và hạch Calot. "Tầm nhìn an toàn" phải đạt được trước khi kẹp cắt để tránh tổn thương đường mật chính.');

/* 2. Đa giác Willis */
X('willis',440,`${H('Đa giác Willis và vùng cấp máu của các động mạch não')}
<g transform="translate(240 250)" fill="none" stroke-linecap="round">
<path d="M-40 -60 L-20 -120 L-30 -180 M40 -60 L20 -120 L30 -180" stroke="#2471a3" stroke-width="7"/>
<path d="M-20 -120 L20 -120" stroke="#2471a3" stroke-width="5"/>
<path d="M-40 -60 L-160 -80 M40 -60 L160 -80" stroke="#8e44ad" stroke-width="8"/>
<path d="M-40 -60 L-45 10 M40 -60 L45 10" stroke="#c0392b" stroke-width="4"/>
<path d="M-45 10 L-150 60 M45 10 L150 60" stroke="#d35400" stroke-width="7"/>
<path d="M-45 10 L0 30 L45 10" stroke="#7d6608" stroke-width="6"/>
<path d="M0 30 L0 150" stroke="#7d6608" stroke-width="9"/>
<path d="M0 150 L-30 210 M0 150 L30 210" stroke="#7d6608" stroke-width="6"/>
<circle cx="-40" cy="-60" r="9" fill="#0f5c5a"/><circle cx="40" cy="-60" r="9" fill="#0f5c5a"/>
</g>
${T(80,60,'ĐM não trước (ACA)',{c:'#2471a3',fw:700})}${T(278,135,'ĐM thông trước',{fs:11.5,c:'#2471a3'})}
${T(30,148,'ĐM não giữa (MCA)',{c:'#8e44ad',fw:700})}
${T(100,222,'ĐM cảnh trong',{fs:11.5,c:'#0f5c5a',fw:700})}
${T(300,232,'ĐM thông sau',{fs:11.5,c:'#c0392b'})}
${T(40,330,'ĐM não sau (PCA)',{c:'#d35400',fw:700})}
${T(250,350,'ĐM thân nền',{c:'#7d6608',fw:700})}${T(280,448,'ĐM đốt sống',{c:'#7d6608'})}
${card(470,55,400,125,'ACA – mặt trong bán cầu',['Liệt / mất cảm giác CHÂN > tay đối bên','Thờ ơ, tiểu không tự chủ, phản xạ nắm'],'#2471a3')}
${card(470,190,400,125,'MCA – mặt ngoài (hay tắc nhất)',['Liệt mặt – tay > chân đối bên, bán manh','Bên ưu thế: thất ngôn; bên không ưu thế:','mất nhận biết nửa người'],'#8e44ad')}
${card(470,325,400,115,'Tuần hoàn sau (đốt sống – thân nền)',['PCA: bán manh đồng danh đối bên','Thân não – tiểu não: chóng mặt, nhìn đôi,','liệt bắt chéo, thất điều; tắc thân nền → hôn mê'],'#d35400')}`,
'Đa giác Willis nối hệ cảnh trong (ACA, MCA) với hệ đốt sống – thân nền (PCA) qua ĐM thông trước và thông sau. Biểu hiện lâm sàng của đột quỵ tương ứng với vùng cấp máu của từng động mạch.');

/* 3. Ống bẹn */
X('ongben',430,`${H('Ống bẹn – thoát vị bẹn gián tiếp và trực tiếp (nhìn từ trong)')}
<g transform="translate(40 60)">
<rect x="0" y="0" width="420" height="330" rx="14" fill="#f3e3d6" stroke="#c9a88f"/>
<path d="M30 300 L390 120" stroke="#8a6a55" stroke-width="6"/>
${T(340,132,'Dây chằng',{fs:12,c:'#6b5040',fw:700})}${T(340,148,'bẹn',{fs:12,c:'#6b5040',fw:700})}
<path d="M210 330 L210 220 Q215 150 250 40" stroke="#c0392b" stroke-width="5" fill="none"/>
<path d="M204 330 L204 220 Q209 150 244 40" stroke="#2471a3" stroke-width="3" fill="none"/>
${T(258,60,'ĐM–TM thượng vị dưới',{fs:12,c:'#c0392b',fw:700})}
<path d="M200 225 L80 300 L80 150Z" fill="#f4d03f" opacity=".3" stroke="#b7950b" stroke-dasharray="5 4"/>
${T(92,212,'Tam giác',{fs:12,fw:700,c:'#7d6608'})}${T(92,228,'Hesselbach',{fs:12,fw:700,c:'#7d6608'})}
<path d="M80 150 L80 300" stroke="#a37857" stroke-width="8"/>
${T(20,140,'Bờ ngoài cơ thẳng bụng',{fs:11.5})}
<ellipse cx="300" cy="185" rx="26" ry="18" fill="#fff" stroke="#0f5c5a" stroke-width="3"/>
${T(332,180,'Lỗ bẹn sâu',{fs:12,fw:700,c:'#0f5c5a'})}
${arr('M300 185 Q260 230 160 285','#0f5c5a',3)}
${arr('M140 210 L140 260','#8e44ad',3)}
${T(262,296,'Gián tiếp: NGOÀI ĐM',{fs:12,fw:700,c:'#0f5c5a'})}${T(262,312,'thượng vị dưới',{fs:12,fw:700,c:'#0f5c5a'})}</g>
${card(490,60,380,170,'Thoát vị gián tiếp (chéo ngoài)',['• Qua lỗ bẹn sâu, đi dọc ống bẹn,','  có thể xuống bìu','• Ngoài ĐM thượng vị dưới','• Hay gặp nhất, cả nam – trẻ em (còn ống','  phúc tinh mạc); dễ nghẹt'],'#0f5c5a')}
${card(490,245,380,185,'Thoát vị trực tiếp',['• Qua tam giác Hesselbach (thành sau yếu)','• Trong ĐM thượng vị dưới; người già','• Ít khi xuống bìu, ít nghẹt','Thoát vị đùi: DƯỚI dây chằng bẹn,','phụ nữ, nguy cơ nghẹt cao'],'#8e44ad')}`,
'Nhìn từ trong ổ bụng: thoát vị bẹn gián tiếp đi qua lỗ bẹn sâu, ở ngoài ĐM thượng vị dưới; thoát vị trực tiếp đẩy qua tam giác Hesselbach, ở trong ĐM thượng vị dưới. Thoát vị đùi nằm dưới dây chằng bẹn.');

/* 4. Động mạch vành */
X('vanhgp',430,`${H('Động mạch vành và định khu nhồi máu trên ECG')}
<g transform="translate(60 60)">
<path d="M150 20 Q280 0 320 120 Q340 230 200 330 Q160 350 120 320 Q20 240 30 120 Q40 40 150 20Z" fill="url(#heart)" stroke="#8e2a2a" stroke-width="1.6"/>
<path d="M150 30 Q120 10 100 -10" stroke="#c0392b" stroke-width="12" stroke-linecap="round"/>
<path d="M175 40 Q190 140 175 320" stroke="#f1c40f" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M175 40 Q260 40 310 130 Q320 180 300 230" stroke="#2ecc71" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M140 35 Q60 60 45 160 Q50 240 110 300 Q140 320 160 322" stroke="#3498db" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M182 120 Q220 140 250 135 M185 180 Q220 200 245 205" stroke="#f1c40f" stroke-width="3.5" fill="none"/>
${T(186,210,'LAD',{fs:13,fw:700,c:'#7d6608'})}${T(280,110,'LCx',{fs:13,fw:700,c:'#1e8449'})}${T(30,120,'RCA',{fs:13,fw:700,c:'#1f618d'})}
${T(198,140,'nhánh chéo',{fs:11})}${T(108,-6,'ĐMC',{fs:12,fw:700,c:'#fff'})}</g>
<g transform="translate(450 60)"><rect width="420" height="370" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(14,26,'ST chênh lên ở chuyển đạo → vùng → ĐM thủ phạm',{fs:13,fw:700})}
${[['V1–V4','Trước vách – trước','LAD','#7d6608'],['V1–V6, I, aVL','Trước rộng','LAD đoạn gần / thân chung','#7d6608'],['I, aVL, V5–V6','Bên cao – bên','LCx / nhánh chéo','#1e8449'],['II, III, aVF','Thành dưới','RCA (80%) / LCx','#1f618d'],['V3R, V4R','Thất phải','RCA đoạn gần','#1f618d'],['ST chênh xuống V1–V3','Thành sau (V7–V9 chênh lên)','LCx / RCA','#1e8449'],['aVR chênh lên + chênh xuống lan tỏa','Thiếu máu lan tỏa','Thân chung / 3 nhánh','#c0392b']].map((r,i)=>`<g transform="translate(14 ${44+i*44})"><rect width="392" height="38" rx="8" fill="${i%2?'#fff':'#f4f7f6'}"/>${T(8,16,r[0],{fs:12,fw:700,c:r[3]})}${T(8,32,r[1]+' → '+r[2],{fs:11.5})}</g>`).join('')}
</g>`,
'Ba động mạch vành chính: LAD cấp máu thành trước – vách, LCx thành bên – sau, RCA thành dưới và thất phải. Bảng đối chiếu chuyển đạo có ST chênh lên với vùng nhồi máu và động mạch thủ phạm.');

/* 5. Tủy sống */
X('tuysong',440,`${H('Thiết đồ cắt ngang tủy sống – các bó dẫn truyền chính')}
<g transform="translate(250 235)">
<ellipse rx="190" ry="140" fill="#f7efe6" stroke="#b9a48e" stroke-width="2"/>
<path d="M-20 -10 Q-60 -110 -50 -125 Q-35 -125 -10 -40 L10 -40 Q35 -125 50 -125 Q60 -110 20 -10 Q90 20 100 70 Q90 90 60 70 Q30 40 10 30 L-10 30 Q-30 40 -60 70 Q-90 90 -100 70 Q-90 20 -20 -10Z" fill="#c9b6a0" opacity=".85"/>
<path d="M-48 -128 Q-35 -40 -6 -40 L6 -40 Q35 -40 48 -128 Q20 -138 0 -138 Q-20 -138 -48 -128Z" fill="#3498db" opacity=".55"/>
<path d="M-120 -60 Q-170 -20 -165 30 Q-130 20 -95 -15Z" fill="#c0392b" opacity=".6"/>
<path d="M120 -60 Q170 -20 165 30 Q130 20 95 -15Z" fill="#c0392b" opacity=".6"/>
<path d="M-160 50 Q-140 100 -90 120 Q-80 90 -100 60Z" fill="#27ae60" opacity=".6"/>
<path d="M160 50 Q140 100 90 120 Q80 90 100 60Z" fill="#27ae60" opacity=".6"/>
<path d="M-20 130 Q0 140 20 130 L15 100 L-15 100Z" fill="#c0392b" opacity=".35"/>
<circle r="5" fill="#fff" stroke="#999"/>
${T(0,-150,'SAU',{fs:11,a:'middle',c:'#7a8a88'})}${T(0,160,'TRƯỚC',{fs:11,a:'middle',c:'#7a8a88'})}
${T(0,-85,'Cột sau',{fs:12,fw:700,a:'middle',c:'#1f618d'})}
${lab(-140,-30,-170,-128,'',null)}${T(-222,-134,'Bó vỏ gai bên',{fs:12,fw:700,c:'#922b21'})}
${lab(-125,95,-160,130,'',null)}${T(-222,146,'Bó gai đồi thị',{fs:12,fw:700,c:'#1e8449'})}
${T(30,150,'Vỏ gai trước',{fs:11})}</g>
${card(460,55,410,120,'Ba đường dẫn truyền chính',['• Cột sau: cảm giác sâu, rung – BẮT CHÉO ở hành tủy','• Vỏ gai bên: vận động – BẮT CHÉO ở hành tủy','• Gai đồi thị: đau – nhiệt – BẮT CHÉO ngay ở tủy'],'#0f5c5a')}
${card(460,185,410,255,'Các hội chứng tủy',['Brown–Séquard (cắt nửa tủy):','  cùng bên: liệt + mất cảm giác sâu','  đối bên: mất cảm giác đau – nhiệt','Trung tâm tủy (ưỡn cổ ở người già):','  tay yếu hơn chân','Tủy trước (tắc ĐM tủy trước):','  liệt + mất đau – nhiệt, CÒN cảm giác sâu','Cột sau (thiếu B12, giang mai):','  mất cảm giác sâu, Romberg (+)'],'#c0392b')}`,
'Cắt ngang tủy sống với cột sau (cảm giác sâu), bó vỏ gai bên (vận động) và bó gai đồi thị (đau – nhiệt). Vị trí bắt chéo khác nhau giải thích các hội chứng tủy như Brown–Séquard.');

/* 6. 12 đôi dây thần kinh sọ */
X('daysotk',470,`${H('Mười hai đôi dây thần kinh sọ – chức năng và cách khám')}
${[['I','Khứu giác','Ngửi từng bên lỗ mũi'],['II','Thị giác','Thị lực, thị trường, đáy mắt, PXAS'],['III','Vận nhãn chung','Nâng mi, co đồng tử, nhìn lên – xuống – trong'],['IV','Ròng rọc','Nhìn xuống – vào trong (xuống cầu thang)'],['V','Sinh ba','Cảm giác mặt, cơ nhai, phản xạ giác mạc'],['VI','Vận nhãn ngoài','Nhìn ra ngoài (liệt: lác trong, nhìn đôi)'],['VII','Mặt','Cơ bám da mặt, vị giác 2/3 trước lưỡi'],['VIII','Tiền đình – ốc tai','Nghe (Rinne, Weber), thăng bằng'],['IX','Thiệt hầu','Phản xạ nôn (cảm giác), vị giác 1/3 sau'],['X','Lang thang','Lưỡi gà lệch về bên LÀNH, nuốt, phát âm'],['XI','Phụ','Nhún vai (cơ thang), quay đầu (ức đòn chũm)'],['XII','Hạ thiệt','Thè lưỡi lệch về bên LIỆT']].map((r,i)=>{const col=i<6?0:1,row=i%6;const c=['#2471a3','#8e44ad','#d35400','#0f5c5a'][Math.floor(i/3)];return `<g transform="translate(${30+col*425} ${55+row*62})"><rect width="415" height="54" rx="10" fill="#fff" stroke="#d7e2e0"/><circle cx="30" cy="27" r="20" fill="${c}"/>${T(30,32,r[0],{fs:13,fw:700,c:'#fff',a:'middle'})}${T(60,22,r[1],{fs:13,fw:700,c})}${T(60,41,r[2],{fs:11.5})}</g>`}).join('')}
${card(30,430,840,40,'Nhân: I–II não trước; III–IV trung não; V–VIII cầu não; IX–XII hành não → định khu tổn thương thân não',[],'#0f5c5a')}`,
'Bảng tóm tắt 12 đôi dây thần kinh sọ, chức năng và cách khám tại giường. Vị trí nhân ở trung não, cầu não, hành não giúp định khu tổn thương thân não.');

/* 7. Trung thất */
X('trungthat',430,`${H('Phân khu trung thất (thiết đồ đứng dọc) và thành phần')}
<g transform="translate(40 55)">
<path d="M60 0 L300 0 Q360 120 340 340 L20 340 Q0 120 60 0Z" fill="#fbf3ec" stroke="#b9a48e" stroke-width="2"/>
<rect x="268" y="0" width="40" height="340" rx="8" fill="#d5c4b2"/>
${Array.from({length:8},(_,i)=>`<rect x="270" y="${8+i*42}" width="36" height="34" rx="5" fill="#e8dccf" stroke="#b9a48e"/>`).join('')}
<rect x="30" y="0" width="18" height="250" rx="6" fill="#d5c4b2"/>
<line x1="38" y1="110" x2="290" y2="110" stroke="#5a6b69" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="50" y="112" width="60" height="226" fill="#f4d03f" opacity=".35"/>
<path d="M110 112 L230 112 L230 338 L110 338Z" fill="#e74c3c" opacity=".22"/>
<ellipse cx="170" cy="230" rx="62" ry="70" fill="url(#heart)" opacity=".85"/>
<rect x="230" y="112" width="38" height="226" fill="#3498db" opacity=".28"/>
${T(120,60,'TRÊN',{fs:14,fw:700,c:'#5a6b69'})}${T(54,150,'TRƯỚC',{fs:11.5,fw:700,c:'#7d6608'})}${T(140,140,'GIỮA',{fs:13,fw:700,c:'#922b21'})}${T(232,150,'SAU',{fs:11.5,fw:700,c:'#1f618d'})}
${T(0,128,'Ức',{fs:11,c:'#7a8a88'})}${T(312,130,'T4–T5',{fs:11,c:'#7a8a88'})}
${T(0,360,'Mặt phẳng góc Louis → khe đốt sống T4–T5',{fs:11.5})}</g>
${card(430,55,440,90,'Trên: tuyến ức, quai ĐMC và nhánh, TM chủ trên,',['khí quản, thực quản, ống ngực, TK hoành, X'],'#5a6b69')}
${card(430,155,440,80,'Trước: tuyến ức, hạch, mỡ',['→ u: Thymoma, Teratoma, Thyroid, Lymphoma (4T)'],'#7d6608')}
${card(430,245,440,80,'Giữa: tim – màng ngoài tim, chạc khí quản,',['hạch rốn phổi → u lympho, sarcoid, nang PQ'],'#922b21')}
${card(430,335,440,95,'Sau: thực quản, ĐMC xuống, chuỗi giao cảm,',['TM đơn, ống ngực → u thần kinh,','u thực quản, phình ĐMC'],'#1f618d')}`,
'Trung thất chia thành trung thất trên và dưới bởi mặt phẳng qua góc Louis; trung thất dưới gồm trước – giữa – sau. Vị trí khối u gợi ý bản chất (trước: 4T; giữa: hạch, nang; sau: u thần kinh).');

/* 8. Phúc mạc */
X('phucmac',440,`${H('Phúc mạc – thiết đồ đứng dọc và các tạng sau phúc mạc')}
<g transform="translate(40 50)">
<path d="M40 10 Q200 -10 330 10 L360 360 L10 360Z" fill="#fbf3ec" stroke="#b9a48e" stroke-width="2"/>
<path d="M60 40 Q150 20 200 60 Q170 100 80 100Z" fill="url(#liver)" opacity=".9"/>
<ellipse cx="170" cy="130" rx="50" ry="22" fill="#e8a0a0" stroke="#b05050"/>
${T(150,135,'Dạ dày',{fs:11,fw:700,c:'#6e2c2c'})}
<rect x="250" y="120" width="40" height="30" rx="8" fill="#f0c27b" stroke="#c48a3a"/>${T(253,140,'Tụy',{fs:11,fw:700})}
<path d="M220 135 Q260 160 300 150 L300 120 Q270 100 230 115Z" fill="#9b59b6" opacity=".2" stroke="#8e44ad" stroke-dasharray="4 3"/>
<path d="M150 152 Q130 230 150 290 Q190 300 200 260 Q205 200 185 155" fill="#f6d9a8" stroke="#c48a3a" opacity=".85"/>
${T(140,240,'Mạc nối lớn',{fs:11,fw:700,c:'#8a5a1e'})}
<path d="M300 190 Q230 220 270 270 Q230 300 300 320" stroke="#c48a3a" stroke-width="2" fill="none"/>
${[[255,210],[245,250],[262,290],[230,280]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="22" ry="12" fill="#f5b7a5" stroke="#c0392b"/>`).join('')}
${T(150,345,'Ruột non – mạc treo',{fs:11})}
<path d="M300 160 L320 160 L320 330 L300 330" fill="#d6eaf8" stroke="#2471a3"/>
${T(325,250,'ĐMC',{fs:11,c:'#2471a3'})}
${T(230,105,'Túi mạc nối',{fs:11,c:'#6c3483',fw:700})}
${T(40,380,'Đường liền: phúc mạc tạng – thành; ổ phúc mạc là khoang ảo',{fs:11.5})}</g>
${card(440,55,430,180,'Tạng SAU phúc mạc – "SAD PUCKER"',['S: tuyến thượng thận · A: ĐMC, TM chủ dưới','D: tá tràng (D2–D4) · P: tụy (trừ đuôi)','U: niệu quản · C: đại tràng lên – xuống','K: thận · E: thực quản (đoạn bụng)','R: trực tràng (1/3 giữa)'],'#0f5c5a')}
${card(440,245,430,195,'Ứng dụng',['• Thủng tá tràng D2 / tổn thương tụy: khí và','  dịch sau phúc mạc, đau lưng, ít phản ứng','• Viêm tụy: dịch vào túi mạc nối (nang giả)','• Lỗ Winslow: thủ thuật Pringle kẹp cuống gan','• Túi cùng Douglas: dịch tự do ở tư thế đứng','  – nơi đầu tiên tìm dịch (FAST)'],'#c0392b')}`,
'Thiết đồ phúc mạc với túi mạc nối, mạc nối lớn, mạc treo ruột non và các tạng nằm sau phúc mạc (gợi nhớ "SAD PUCKER"), kèm ứng dụng lâm sàng.');

/* 9. Tầng sinh môn */
X('tangsinhmon',430,`${H('Tầng sinh môn nữ – tam giác niệu dục và hậu môn, cắt tầng sinh môn')}
<g transform="translate(220 230)">
<path d="M0 -170 L170 0 L0 170 L-170 0Z" fill="#f5e1d3" stroke="#b9a48e" stroke-width="2"/>
<line x1="-170" y1="0" x2="170" y2="0" stroke="#7a8a88" stroke-dasharray="6 4"/>
<path d="M0 -170 L170 0 L-170 0Z" fill="#e8a0a0" opacity=".25"/>
<path d="M0 170 L170 0 L-170 0Z" fill="#a9cce3" opacity=".3"/>
<circle cx="0" cy="-120" r="7" fill="#c0392b"/>
<ellipse cx="0" cy="-60" rx="18" ry="40" fill="#f2b9b9" stroke="#b05050"/>
<ellipse cx="0" cy="-60" rx="6" ry="30" fill="#7a3030"/>
<circle cx="0" cy="-95" r="4" fill="#5a2a2a"/>
<rect x="-14" y="-10" width="28" height="22" rx="8" fill="#d4a373"/>
<circle cx="0" cy="70" r="16" fill="#8a5a3a" stroke="#5a3a20" stroke-width="2"/>
<path d="M-6 -22 L-90 80" stroke="#c0392b" stroke-width="3" stroke-dasharray="8 4"/>
<path d="M6 -22 L6 40" stroke="#7d6608" stroke-width="2.5" stroke-dasharray="6 4"/>
${T(-150,-60,'Tam giác',{fs:12,fw:700,c:'#922b21'})}${T(-150,-44,'niệu dục',{fs:12,fw:700,c:'#922b21'})}
${T(60,100,'Tam giác',{fs:12,fw:700,c:'#1f618d'})}${T(60,116,'hậu môn',{fs:12,fw:700,c:'#1f618d'})}
${T(20,-120,'Âm vật',{fs:11})}${T(22,-92,'Lỗ niệu đạo',{fs:11})}${T(22,-50,'Âm đạo',{fs:11})}
${T(18,4,'Thể đáy chậu',{fs:11,fw:700})}${T(20,74,'Hậu môn',{fs:11})}
${T(-170,90,'Cắt chếch bên',{fs:11.5,fw:700,c:'#c0392b'})}${T(-170,106,'~60° so với đường giữa',{fs:11,c:'#c0392b'})}
${T(12,30,'đường giữa',{fs:10.5,c:'#7d6608'})}</g>
${card(470,55,400,170,'Cấu trúc then chốt',['• Đường nối hai ụ ngồi chia hai tam giác','• Thể đáy chậu (nút trung tâm): nơi bám','  của cơ hành xốp, ngang nông, thắt ngoài','  hậu môn, nâng hậu môn','• TK thẹn: gây tê qua gai ngồi'],'#0f5c5a')}
${card(470,235,400,195,'Rách tầng sinh môn (RCOG)',['Độ 1: da – niêm mạc','Độ 2: cơ tầng sinh môn','Độ 3: cơ thắt hậu môn (3a <50% cơ thắt','  ngoài; 3b >50%; 3c cả cơ thắt trong)','Độ 4: tới niêm mạc hậu môn – trực tràng','→ Độ 3–4: khâu tại phòng mổ, KS, nhuận tràng'],'#c0392b')}`,
'Tầng sinh môn nữ chia thành tam giác niệu dục và tam giác hậu môn; thể đáy chậu là nút trung tâm. Cắt tầng sinh môn chếch bên khoảng 60° so với đường giữa giúp giảm nguy cơ rách cơ thắt hậu môn.');

/* 10. Khung chậu sản khoa */
X('khungchausk',430,`${H('Khung chậu sản khoa – eo trên và các đường kính')}
<g transform="translate(230 235)">
<path d="M-190 -20 Q-200 -140 -60 -165 Q0 -150 60 -165 Q200 -140 190 -20 Q180 110 60 150 Q0 170 -60 150 Q-180 110 -190 -20Z" fill="#efe3d3" stroke="#b9a48e" stroke-width="2"/>
<path d="M-130 -10 Q-130 -110 0 -115 Q130 -110 130 -10 Q125 90 0 105 Q-125 90 -130 -10Z" fill="#fff" stroke="#8a6a55" stroke-width="2.5"/>
<path d="M-20 -122 Q0 -135 20 -122 L14 -100 L-14 -100Z" fill="#d5c4b2"/>
${T(0,-140,'Mỏm nhô',{fs:11.5,a:'middle',fw:700})}${T(0,128,'Khớp mu',{fs:11.5,a:'middle',fw:700})}
<line x1="0" y1="-105" x2="0" y2="98" stroke="#c0392b" stroke-width="3"/>
<line x1="-130" y1="-10" x2="130" y2="-10" stroke="#2471a3" stroke-width="3"/>
<line x1="-95" y1="70" x2="95" y2="-85" stroke="#27ae60" stroke-width="2.5" stroke-dasharray="6 4"/>
${T(6,50,'Trước – sau',{fs:11.5,fw:700,c:'#c0392b'})}${T(6,66,'(nhô – hậu vệ) 10,5–11',{fs:11,c:'#c0392b'})}
${T(-120,-18,'Ngang tối đa 13 cm',{fs:11.5,fw:700,c:'#1f618d'})}
${T(60,-60,'Chéo 12',{fs:11.5,fw:700,c:'#1e8449'})}</g>
${card(470,55,400,190,'Các eo khung chậu',['Eo trên: nhô – hạ mu (đường vô danh)','  – kiểu thế lọt; hậu vệ ≈ đường kính nhô','    – hạ mu (12,5) − 1,5 cm','Eo giữa: hai gai hông (~10,5 cm) – mốc','  độ lọt (station 0)','Eo dưới: hai ụ ngồi (~11 cm); cụt – hạ mu','  (sổ thai tăng lên 11,5 khi xương cụt ngả)'],'#0f5c5a')}
${card(470,255,400,175,'Ứng dụng lâm sàng',['• Khám trong: chạm được mỏm nhô → khung','  chậu hẹp (đường kính nhô – hạ mu <11,5)','• Gai hông nhọn, vòm vệ hẹp → khung hẹp','• Bất tương xứng thai – khung chậu: chuyển','  dạ ngưng tiến triển dù cơn co tốt → mổ lấy thai'],'#c0392b')}`,
'Eo trên khung chậu với các đường kính trước – sau (nhô – hậu vệ khoảng 10,5–11 cm), ngang (13 cm) và chéo (12 cm). Đánh giá khung chậu giúp phát hiện bất tương xứng thai – khung chậu.');

/* 11. Khoang cẳng chân */
X('khoangcangchan',440,`${H('Các khoang cẳng chân (cắt ngang 1/3 giữa) và hội chứng khoang')}
<g transform="translate(230 235)">
<clipPath id="legclip"><path d="M-170 -40 Q-160 -160 0 -170 Q170 -160 175 -20 Q170 130 30 165 Q-120 170 -170 -40Z"/></clipPath>
<path d="M-170 -40 Q-160 -160 0 -170 Q170 -160 175 -20 Q170 130 30 165 Q-120 170 -170 -40Z" fill="#fde9dc" stroke="#c48b66" stroke-width="2.5"/><g clip-path="url(#legclip)">
<path d="M-60 -150 Q-20 -60 -30 -20 L60 -60 Q60 -140 20 -165Z" fill="#e74c3c" opacity=".35"/>
<path d="M60 -60 L170 -40 Q170 -130 30 -165 Q60 -140 60 -60Z" fill="#27ae60" opacity=".35"/>
<path d="M-30 -20 L60 -60 L170 -40 Q170 40 120 80 L20 40Z" fill="#8e44ad" opacity=".3"/>
<path d="M-30 -20 L20 40 L120 80 Q60 160 -20 165 Q-150 150 -170 -40 Q-120 -60 -30 -20Z" fill="#2471a3" opacity=".22"/>
</g>
<path d="M-60 -165 Q-40 -150 -30 -135 L-55 -110 Q-75 -130 -60 -165Z" fill="#f5f0e6" stroke="#8a7a66" stroke-width="2"/>
<circle cx="-45" cy="-140" r="22" fill="#f5f0e6" stroke="#8a7a66" stroke-width="2.5"/>
<circle cx="110" cy="-80" r="12" fill="#f5f0e6" stroke="#8a7a66" stroke-width="2.5"/>
${T(-90,-150,'Chày',{fs:11,fw:700,a:'end'})}${T(126,-82,'Mác',{fs:11,fw:700})}
${T(0,-110,'TRƯỚC',{fs:12,fw:700,c:'#922b21',a:'middle'})}${T(110,-120,'NGOÀI',{fs:12,fw:700,c:'#1e8449',a:'middle'})}
${T(70,20,'SAU SÂU',{fs:12,fw:700,c:'#6c3483',a:'middle'})}${T(-60,100,'SAU NÔNG',{fs:12,fw:700,c:'#1f618d',a:'middle'})}
<circle cx="0" cy="-60" r="5" fill="#f1c40f" stroke="#7d6608"/><circle cx="60" cy="-110" r="5" fill="#f1c40f" stroke="#7d6608"/><circle cx="50" cy="30" r="5" fill="#f1c40f" stroke="#7d6608"/></g>
${card(450,55,420,200,'Thành phần',['Trước: cơ chày trước, duỗi ngón; TK mác sâu,','  ĐM chày trước → cảm giác kẽ ngón 1–2','Ngoài: cơ mác dài – ngắn; TK mác nông','Sau sâu: cơ chày sau, gấp ngón; TK chày,','  ĐM chày sau – ĐM mác','Sau nông: cơ bụng chân, dép'],'#0f5c5a')}
${card(450,265,420,175,'Hội chứng khoang cấp',['• Đau KHÔNG tương xứng, đau tăng khi kéo','  duỗi thụ động cơ trong khoang – sớm nhất','• Mất mạch, tái nhợt, liệt: DẤU HIỆU MUỘN','• Áp lực khoang ≥30 mmHg hoặc ΔP (HA tâm','  trương − áp lực khoang) <30 → mở cân 4 khoang'],'#c0392b')}`,
'Cẳng chân có 4 khoang: trước, ngoài, sau nông, sau sâu. Khoang trước hay bị hội chứng khoang nhất sau gãy xương chày; đau tăng khi duỗi thụ động là dấu hiệu sớm, cần mở cân cả 4 khoang.');

/* 12. Đường thở */
X('duongtho',440,`${H('Giải phẫu đường thở trên – đặt nội khí quản và mở màng nhẫn giáp')}
<g transform="translate(115 50)">
<path d="M40 40 Q60 0 140 10 Q200 20 210 80 L215 150 Q260 180 250 260 L250 380 L170 380 L170 270 Q120 260 110 220 Q70 210 60 170 Q20 150 40 40Z" fill="#fde9dc" stroke="#c48b66" stroke-width="2"/>
<path d="M80 80 Q120 60 170 80 L175 140 Q160 160 150 190" fill="none" stroke="#e8a0a0" stroke-width="16" stroke-linecap="round"/>
<path d="M110 150 Q140 125 165 140 Q170 170 150 190 Q120 190 110 150Z" fill="#e57373" stroke="#b05050"/>
${T(118,168,'Lưỡi',{fs:11,fw:700,c:'#fff'})}
<path d="M165 175 Q175 190 170 205" stroke="#f0c27b" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M185 215 L185 380" stroke="#a9cce3" stroke-width="22"/>
<path d="M210 215 L210 380" stroke="#e8a0a0" stroke-width="18"/>
<path d="M174 228 L196 228" stroke="#c0392b" stroke-width="3"/>
<rect x="168" y="250" width="34" height="18" rx="5" fill="#d5dbdb" stroke="#7f8c8d"/>
<rect x="168" y="278" width="34" height="14" rx="5" fill="#d5dbdb" stroke="#7f8c8d"/>
<rect x="170" y="268" width="30" height="10" fill="#f1c40f" opacity=".8"/>
${lab(170,202,40,240,'Nắp thanh môn','#7d6608','end')}
${lab(176,228,40,270,'Dây thanh','#c0392b','end')}
${lab(168,258,40,300,'Sụn giáp','#5a6b69','end')}
${lab(172,273,40,330,'Màng nhẫn giáp','#b7950b','end')}
${lab(168,285,40,360,'Sụn nhẫn','#5a6b69','end')}
${T(176,400,'Khí quản',{fs:11,fw:700,c:'#1f618d'})}${T(205,415,'Thực quản',{fs:11,fw:700,c:'#922b21'})}</g>
${card(400,55,470,175,'Đặt nội khí quản',['• Tư thế "ngửi hoa": gập cổ – ngửa đầu,','  ống tai ngang hõm ức','• Lưỡi đèn cong vào thung lũng nắp thanh môn, nâng','  theo trục cán – không bẩy vào răng','• Xác nhận: EtCO₂ dạng sóng (tiêu chuẩn vàng)','• Độ sâu ở miệng ≈ 21 cm (nữ) – 23 cm (nam)'],'#0f5c5a')}
${card(400,240,470,200,'Tiên lượng khó và đường thở cứu nguy',['• LEMON: nhìn ngoài, 3–3–2, Mallampati, tắc nghẽn, cổ','• Mallampati III–IV, khoảng giáp – cằm <6 cm','• "Không đặt được – không thông khí được" (CICO):','  mở màng nhẫn giáp – dao mổ – que dẫn – ống 6.0','• Màng nhẫn giáp: lõm giữa sụn giáp và sụn nhẫn,','  sờ trước khi khởi mê ở bệnh nhân khó'],'#c0392b')}`,
'Thiết đồ đứng dọc đường thở trên: lưỡi, nắp thanh môn, dây thanh, sụn giáp, màng nhẫn giáp, sụn nhẫn; khí quản nằm trước thực quản. Màng nhẫn giáp là vị trí mở đường thở cấp cứu khi không đặt được ống, không thông khí được.');

/* 13. Couinaud */
X('couinaud',430,`${H('Phân thùy gan theo Couinaud (nhìn mặt trước)')}
<g transform="translate(30 50)">
<path d="M20 120 Q20 20 200 15 Q380 10 450 60 Q470 110 400 170 Q300 260 200 290 Q120 300 60 250 Q15 200 20 120Z" fill="url(#liver)" stroke="#7b3b2a" stroke-width="2"/>
<path d="M235 15 L215 290" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>
<path d="M120 20 L90 280" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 5"/>
<path d="M345 20 L360 220" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 5"/>
<path d="M20 150 L450 110" stroke="#fef9e7" stroke-width="2.5" stroke-dasharray="3 5"/>
${[['VIII',170,80],['VII',60,95],['VI',60,200],['V',165,210],['IVa',290,75],['IVb',285,175],['II',405,70],['III',385,155]].map(r=>`<circle cx="${r[1]}" cy="${r[2]}" r="22" fill="#fff" opacity=".9"/>${T(r[1],r[2]+5,r[0],{fs:14,fw:700,a:'middle',c:'#7b3b2a'})}`).join('')}
<circle cx="230" cy="135" r="16" fill="#f5d6c6" stroke="#7b3b2a" stroke-dasharray="3 3"/>${T(230,140,'I',{fs:13,fw:700,a:'middle',c:'#7b3b2a'})}
${T(248,312,'Đường Cantlie (TM gan giữa):',{fs:11.5,fw:700})}${T(248,328,'túi mật → TM chủ dưới',{fs:11.5})}
${T(20,330,'Ngang: mặt phẳng TM cửa phải – trái',{fs:11.5})}</g>
${card(520,55,350,180,'Nguyên tắc',['• 8 hạ phân thùy, mỗi phân thùy có cuống','  cửa riêng (TM cửa, ĐM gan, ống mật)','• TM gan phải – giữa – trái chạy GIỮA','  các phân thùy','• Gan phải: V–VIII; gan trái: II–IV','• Thùy đuôi (I): đổ thẳng vào TM chủ dưới'],'#0f5c5a')}
${card(520,245,350,185,'Ứng dụng',['• Cắt gan theo giải phẫu (ung thư gan,','  di căn), bảo tồn ≥30% gan lành','• Mô tả vị trí khối trên CT / MRI','• Hội chứng Budd–Chiari: thùy đuôi phì','  đại do dẫn lưu tĩnh mạch riêng','• Thủ thuật Pringle: kẹp cuống gan'],'#c0392b')}`,
'Gan được chia thành 8 hạ phân thùy theo Couinaud dựa trên các tĩnh mạch gan (chia dọc) và mặt phẳng tĩnh mạch cửa (chia ngang). Đường Cantlie phân chia gan phải và gan trái.');

/* 14. Ống cổ tay */
X('ongcotay',430,`${H('Ống cổ tay (cắt ngang) và vùng chi phối của thần kinh giữa')}
<g transform="translate(220 200)">
<path d="M-180 -40 Q-150 -130 0 -140 Q150 -130 180 -40 Q170 60 0 80 Q-170 60 -180 -40Z" fill="#fde9dc" stroke="#c48b66" stroke-width="2"/>
${[[-120,0],[-60,20],[0,25],[60,20],[120,0],[-90,-50],[90,-50],[0,-30]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="34" ry="26" fill="#efe6d6" stroke="#9a8a72" stroke-width="1.6"/>`).join('')}
${T(0,48,'Các xương cổ tay',{fs:11,a:'middle',c:'#6b5a44'})}
<path d="M-140 -60 Q0 -150 140 -60" stroke="#5d6d7e" stroke-width="9" fill="none"/>
${T(100,-128,'Mạc giữ gân gấp',{fs:11.5,fw:700,c:'#34495e'})}
${[[-60,-75],[-30,-70],[30,-70],[60,-75],[-45,-50],[-15,-48],[15,-48],[45,-50],[75,-55]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#fdfefe" stroke="#a6acaf" stroke-width="1.6"/>`).join('')}
<ellipse cx="0" cy="-98" rx="22" ry="12" fill="#f4d03f" stroke="#b7950b" stroke-width="2"/>
${T(0,-125,'TK giữa',{fs:12.5,fw:700,c:'#7d6608',a:'middle'})}
${lab(60,-75,150,-40,'9 gân gấp',null)}
<circle cx="-150" cy="-105" r="8" fill="#f4d03f" opacity=".0"/>
<ellipse cx="-160" cy="-92" rx="10" ry="7" fill="#f4d03f" stroke="#b7950b"/>${T(-205,-120,'TK trụ (ống Guyon)',{fs:11,c:'#7d6608'})}</g>
<g transform="translate(110 300)">
<path d="M0 120 L0 40 Q0 28 10 28 L10 -10 Q10 -20 20 -20 Q30 -20 30 -10 L30 30 L40 -20 Q40 -30 50 -30 Q60 -30 60 -20 L60 30 L70 -15 Q70 -25 80 -25 Q90 -25 90 -15 L90 36 L100 10 Q100 0 110 0 Q120 0 120 10 L120 80 Q120 120 90 125 L30 125 Q0 125 0 120Z" fill="url(#skin2)" stroke="#b77c55" transform="scale(1)"/>
<path d="M10 -10 L30 -10 L30 30 L40 -20 L60 -20 L60 30 L70 -15 L80 -20 L82 36 L60 80 L20 100 L0 60 L0 40 L10 28Z" fill="#f4d03f" opacity=".55"/>
${T(140,40,'Mặt gan tay: ngón 1, 2, 3',{fs:11.5,fw:700,c:'#7d6608'})}${T(140,58,'và nửa ngoài ngón 4',{fs:11.5,c:'#7d6608'})}</g>
${card(480,55,390,200,'Hội chứng ống cổ tay',['• Tê bì ngón 1–3, nặng về ĐÊM, đỡ khi vẩy','  tay','• Teo cơ ô mô cái, yếu dạng ngón cái','• Tinel (+) khi gõ, Phalen (+) khi gập cổ tay','• CHỪA vùng da gan tay (nhánh gan tay','  tách TRƯỚC ống cổ tay)'],'#0f5c5a')}
${card(480,265,390,165,'Yếu tố nguy cơ – thăm dò',['• Thai kỳ, suy giáp, ĐTĐ, VKDT, to đầu chi,','  lọc máu (amyloid), công việc lặp lại','• Điện cơ: xác định, phân độ','• Nẹp cổ tay ban đêm → tiêm corticoid →','  phẫu thuật giải phóng mạc giữ gân gấp'],'#c0392b')}`,
'Ống cổ tay tạo bởi các xương cổ tay và mạc giữ gân gấp, chứa thần kinh giữa cùng 9 gân gấp. Chèn ép gây tê bì ngón 1–3 và nửa ngoài ngón 4, chừa vùng gan tay.');

/* 15. Đám rối cánh tay */
X('dramcanhtay',460,`${H('Đám rối thần kinh cánh tay: Rễ – Thân – Ngành – Bó – Nhánh tận')}
<g transform="translate(40 90)" fill="none" stroke-linecap="round">
${['C5','C6','C7','C8','T1'].map((r,i)=>`<path d="M0 ${30+i*60} L90 ${30+i*60}" stroke="#2471a3" stroke-width="6"/>`).join('')}
<path d="M90 30 L180 60 M90 90 L180 60 M90 150 L180 150 M90 210 L180 240 M90 270 L180 240" stroke="#2471a3" stroke-width="6"/>
<path d="M180 60 L270 40 M180 60 L270 120 M180 150 L270 130 M180 150 L270 210 M180 240 L270 140 M180 240 L270 220" stroke="#8e44ad" stroke-width="5"/>
<path d="M270 40 L360 60 M270 130 L360 60 M270 120 L360 150 M270 210 L360 150 M270 140 L360 150 M270 220 L360 240" stroke="#d35400" stroke-width="6"/>
<path d="M360 60 L460 40 M360 60 L430 110 M360 240 L430 110 M360 240 L460 260 M360 150 L460 190 M360 150 L460 150" stroke="#0f5c5a" stroke-width="6"/>
</g>
<g transform="translate(40 90)">
${['C5','C6','C7','C8','T1'].map((r,i)=>T(-6,34+i*60,r,{fs:13,fw:700,c:'#1f618d',a:'end'})).join('')}
${T(120,-14,'RỄ – THÂN',{fs:11.5,fw:700,c:'#1f618d'})}${T(200,-14,'NGÀNH',{fs:11.5,fw:700,c:'#6c3483'})}${T(300,-14,'BÓ',{fs:11.5,fw:700,c:'#a04000'})}${T(400,-14,'NHÁNH TẬN',{fs:11.5,fw:700,c:'#0f5c5a'})}
${T(130,48,'trên',{fs:10.5})}${T(130,140,'giữa',{fs:10.5})}${T(130,232,'dưới',{fs:10.5})}
${T(330,48,'ngoài',{fs:10.5})}${T(330,140,'sau',{fs:10.5})}${T(330,232,'trong',{fs:10.5})}
${T(466,44,'Cơ bì',{fs:12.5,fw:700})}${T(440,114,'Giữa',{fs:12.5,fw:700})}${T(466,154,'Nách',{fs:12.5,fw:700})}${T(466,194,'Quay',{fs:12.5,fw:700})}${T(466,264,'Trụ',{fs:12.5,fw:700})}</g>
${card(590,75,280,190,'Tổn thương kinh điển',['Erb (C5–C6, sinh khó, ngã','vai): tay khép, xoay trong,','duỗi – "xin tiền boa"','Klumpke (C8–T1, kéo tay','lên): bàn tay vuốt ± Horner'],'#c0392b')}
${card(590,275,280,185,'Nhánh tận – dấu hiệu',['Quay: bàn tay rủ (gãy thân','xương cánh tay)','Giữa: bàn tay khỉ, "phúc lành"','Trụ: vuốt trụ, Froment (+)','Nách: mất dạng vai (trật khớp)'],'#0f5c5a')}`,
'Sơ đồ đám rối thần kinh cánh tay theo trình tự rễ – thân – ngành – bó – nhánh tận (cơ bì, nách, quay, giữa, trụ), kèm các tổn thương kinh điển như liệt Erb và Klumpke.');
})();
