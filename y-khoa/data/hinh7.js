/* Hình minh họa đợt 7 */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||14}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${s}</text>`;
const H=(x,y,s)=>T(x,y,s,{fs:17,fw:700,c:'#0f5c5a'});
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="${w||3}" marker-end="url(#ah)"/>`;
const card=(x,y,w,h,title,lines,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fw:700,c:tc||'#1f2a2e'})}${lines.map((l,i)=>T(14,50+i*21,l,{fs:13})).join('')}</g>`;
const hand=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 120 L0 40 Q0 20 14 20 L14 -20 Q14 -32 24 -32 Q34 -32 34 -20 L34 14 L36 -30 Q36 -42 46 -42 Q56 -42 56 -30 L56 14 L58 -24 Q58 -36 68 -36 Q78 -36 78 -24 L78 20 L80 -8 Q80 -20 90 -20 Q100 -20 100 -8 L100 60 Q100 120 60 130 L30 130 Q0 130 0 120Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/></g>`;

Object.assign(window.YK_FIG,{

/* ===== ĐAU BỤNG THEO VÙNG ===== */
daubung:[W('900 540',`${BG}
${H(24,34,'Đau bụng: định hướng nguyên nhân theo 9 vùng')}
<g transform="translate(40 60)">
<path d="M40 0 Q190 -18 340 0 L360 80 Q372 250 350 450 L30 450 Q8 250 20 80Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<line x1="130" y1="0" x2="130" y2="450" stroke="#8a6a55" stroke-dasharray="6 4"/><line x1="250" y1="0" x2="250" y2="450" stroke="#8a6a55" stroke-dasharray="6 4"/>
<line x1="10" y1="150" x2="370" y2="150" stroke="#8a6a55" stroke-dasharray="6 4"/><line x1="10" y1="300" x2="370" y2="300" stroke="#8a6a55" stroke-dasharray="6 4"/>
<circle cx="190" cy="225" r="4" fill="#a86a48"/>
${[[70,40,'HẠ SƯỜN PHẢI',['Túi mật, đường mật','Gan, áp xe gan','Viêm phổi đáy P']],[190,40,'THƯỢNG VỊ',['Loét DD-TT, viêm tụy','NMCT thành dưới!','Bóc tách ĐM chủ']],[310,40,'HẠ SƯỜN TRÁI',['Lách, viêm tụy','Dạ dày','Viêm phổi đáy T']],
[70,190,'MẠN SƯỜN PHẢI',['Sỏi thận – niệu quản','Viêm thận bể thận']],[190,190,'QUANH RỐN',['Viêm ruột thừa sớm','Tắc ruột non','Thiếu máu mạc treo']],[310,190,'MẠN SƯỜN TRÁI',['Sỏi thận – niệu quản','Viêm thận bể thận']],
[70,340,'HỐ CHẬU PHẢI',['Viêm ruột thừa','Chửa ngoài TC','Nang/xoắn buồng trứng']],[190,340,'HẠ VỊ',['Bí tiểu, viêm BQ','Viêm vùng chậu','Dọa sẩy']],[310,340,'HỐ CHẬU TRÁI',['Viêm túi thừa sigma','Chửa ngoài TC','Xoắn sigma']]].map(r=>`${T(r[0],r[1],r[2],{fs:11.5,fw:700,a:'middle',c:'#0f5c5a'})}${r[3].map((l,i)=>T(r[0],r[1]+20+i*17,l,{fs:11,a:'middle'})).join('')}`).join('')}
</g>
${card(450,60,420,210,'Đau bụng lan tỏa – nguy hiểm',['• Viêm phúc mạc, thủng tạng rỗng','• Thiếu máu mạc treo (đau > khám)','• Tắc ruột, vỡ phình ĐM chủ bụng','• Nhiễm toan ceton, tăng calci, porphyria','• Sốt xuất huyết, nhồi máu cơ tim (người già)','• Ngộ độc chì, viêm mạch IgA'],'#c0392b')}
${card(450,285,420,230,'Luôn hỏi và làm',['• Thử thai ở mọi phụ nữ tuổi sinh đẻ','• ECG ở người >40 tuổi đau thượng vị','• Tốc độ khởi phát: đột ngột → vỡ/thủng/tắc','  mạch/xoắn','• Đau không tương xứng khám bụng mềm →','  thiếu máu mạc treo','• Người già, dùng corticoid: dấu hiệu mờ nhạt'])}`),'Chia bụng 9 vùng bằng hai đường giữa đòn và hai đường ngang (bờ sườn – gai chậu). Mỗi vùng gợi ý nhóm nguyên nhân thường gặp; luôn nghĩ đến nguyên nhân ngoài ổ bụng (nhồi máu cơ tim, viêm phổi, nhiễm toan ceton).'],

/* ===== TÍM ===== */
tim:[W('900 460',`${BG}
${H(24,34,'Tím trung ương và tím ngoại biên')}
<g transform="translate(40 60)"><rect width="400" height="250" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Tím trung ương',{fw:700,c:'#2e4a8a'})}
<circle cx="120" cy="140" r="70" fill="url(#skin)" stroke="#b77c55"/>
<path d="M90 170 Q120 190 150 170 Q120 182 90 170Z" fill="#5b5fb3" stroke="#3b3f8f"/>
<path d="M110 176 Q120 196 130 176" fill="#6c63c7"/>
${T(210,100,'• Môi, LƯỠI, niêm mạc miệng tím',{fs:12.5})}${T(210,122,'• Da ấm',{fs:12.5})}${T(210,144,'• SaO₂ giảm',{fs:12.5})}${T(210,166,'• Bệnh phổi: cải thiện',{fs:12.5})}${T(222,184,'khi thở oxy',{fs:12.5})}${T(210,206,'• Shunt P→T: không',{fs:12.5})}${T(222,224,'cải thiện',{fs:12.5})}</g>
<g transform="translate(460 60)"><rect width="400" height="250" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Tím ngoại biên',{fw:700,c:'#2e4a8a'})}
${hand(40,90,1)}
${[24,46,68,90].map((x,i)=>`<ellipse cx="${40+x}" cy="${[58,48,54,70][i]}" rx="9" ry="12" fill="#6b6fc0" opacity=".75"/>`).join('')}
${T(190,100,'• Đầu chi, móng tím',{fs:12.5})}${T(190,122,'• LƯỠI HỒNG',{fs:12.5,fw:700})}${T(190,144,'• Chi lạnh',{fs:12.5})}${T(190,166,'• Do giảm tưới máu:',{fs:12.5})}${T(202,184,'sốc, suy tim, lạnh,',{fs:12.5})}${T(202,202,'Raynaud, tắc mạch',{fs:12.5})}</g>
${card(40,325,820,120,'Không đáp ứng oxy, SpO₂ ~85% cố định, máu màu nâu sô-cô-la → METHEMOGLOBIN MÁU',['Nguyên nhân: dapson, nitrit, thuốc tê (benzocain, lidocain), primaquin, nitrat trong nước giếng (nhũ nhi)','Điều trị: xanh methylen 1–2 mg/kg TM (tránh ở người thiếu G6PD) • Tím xuất hiện khi Hb khử >5 g/dL (khó tím khi thiếu máu nặng)'],'#c0392b')}`),'Tím trung ương thấy ở môi và lưỡi, da ấm, do giảm bão hòa oxy máu động mạch. Tím ngoại biên ở đầu chi với lưỡi hồng, chi lạnh, do giảm tưới máu. Tím không đáp ứng oxy với SpO₂ khoảng 85% gợi ý methemoglobin máu.'],

/* ===== DẤU HIỆU SUY TẾ BÀO GAN ===== */
suytbgan:[W('900 520',`${BG}
${H(24,34,'Dấu hiệu bệnh gan mạn – suy tế bào gan khi khám')}
<g transform="translate(40 60)">
<circle cx="190" cy="60" r="48" fill="url(#skin)" stroke="#b77c55"/>
<path d="M170 60 Q190 64 210 60" stroke="#e6b800" stroke-width="5" opacity=".8"/>
<path d="M60 120 Q190 96 320 120 L340 300 Q340 420 320 440 L60 440 Q40 420 40 300Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
${[[110,150],[250,140],[150,190],[270,200]].map(p=>`<g transform="translate(${p[0]} ${p[1]})"><circle r="3" fill="#c0392b"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="0" y1="0" x2="${10*Math.cos(a*Math.PI/180)}" y2="${10*Math.sin(a*Math.PI/180)}" stroke="#c0392b" stroke-width="1.3"/>`).join('')}</g>`).join('')}
<ellipse cx="130" cy="230" rx="26" ry="20" fill="#f1c6a8" stroke="#b77c55"/><ellipse cx="250" cy="230" rx="26" ry="20" fill="#f1c6a8" stroke="#b77c55"/>
<path d="M60 330 Q190 420 320 330 L330 430 L50 430Z" fill="url(#fluid)" opacity=".35"/>
<circle cx="190" cy="330" r="7" fill="#a86a48"/>
${[[190,330,-60,-50],[190,330,60,-50],[190,330,-55,60],[190,330,55,60]].map(p=>`<path d="M${p[0]} ${p[1]} q${p[2]/2} ${p[3]/3} ${p[2]} ${p[3]}" stroke="#4a6fa5" stroke-width="3" fill="none"/>`).join('')}
${NUM(252,52,1)}${NUM(320,150,2)}${NUM(320,232,3)}${NUM(352,340,4)}${NUM(352,410,5)}
</g>
${card(460,60,410,250,'Trên cơ thể',['1. Vàng da – củng mạc; hơi thở mùi gan','2. Sao mạch (vùng TM chủ trên dẫn lưu)','3. Vú to ở nam; rụng lông nách – ngực','4. Tuần hoàn bàng hệ "đầu sứa" quanh rốn','5. Cổ trướng, thoát vị rốn','• Teo tinh hoàn, teo cơ, phù chân','• Run vỗ cánh, lú lẫn (bệnh não gan)'])}
${card(460,325,410,180,'Ở bàn tay',['• Bàn tay son (ô mô cái – ô mô út đỏ)','• Móng trắng Terry (giảm albumin)','• Ngón tay dùi trống','• Co rút Dupuytren (rượu)','• Run vỗ cánh khi duỗi cổ tay'])}`),'Các dấu hiệu bệnh gan mạn khi khám toàn thân: vàng da, sao mạch ở vùng tĩnh mạch chủ trên, vú to ở nam, tuần hoàn bàng hệ quanh rốn, cổ trướng; ở bàn tay: bàn tay son, móng trắng, dùi trống, co rút Dupuytren, run vỗ cánh.'],

/* ===== DẤU HIỆU VIÊM NỘI TÂM MẠC ===== */
nutosler:[W('900 480',`${BG}
${H(24,34,'Dấu hiệu ngoại vi của viêm nội tâm mạc nhiễm khuẩn')}
<g transform="translate(40 60)"><rect width="260" height="260" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Nốt Osler – ĐAU',{fw:700,c:'#c0392b'})}
${hand(80,100,1)}
<circle cx="104" cy="66" r="7" fill="#b03a5b" stroke="#fff"/><circle cx="126" cy="60" r="6" fill="#b03a5b" stroke="#fff"/><circle cx="170" cy="84" r="6" fill="#b03a5b" stroke="#fff"/>
${T(14,248,'Búp ngón – miễn dịch',{fs:12.5})}</g>
<g transform="translate(320 60)"><rect width="260" height="260" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Janeway – KHÔNG đau',{fw:700,c:'#2471a3'})}
<path d="M60 70 Q130 40 200 70 L210 200 Q130 240 50 200Z" fill="url(#skin2)" stroke="#b77c55"/>
${[[90,110,6],[110,150,8],[160,120,7],[170,170,5],[130,190,6]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#d0453a" opacity=".75"/>`).join('')}
${T(14,248,'Lòng bàn tay/chân – tắc mạch',{fs:12.5})}</g>
<g transform="translate(600 60)"><rect width="260" height="260" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Xuất huyết dạng mảnh',{fw:700})}
<path d="M80 220 L80 90 Q80 50 130 50 Q180 50 180 90 L180 220Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M92 200 L92 96 Q92 64 130 64 Q168 64 168 96 L168 200Z" fill="#f6dccb" stroke="#c48b66"/>
${[[110,120],[132,150],[150,110]].map(p=>`<line x1="${p[0]}" y1="${p[1]}" x2="${p[0]+1}" y2="${p[1]+24}" stroke="#7a1f1f" stroke-width="2.6"/>`).join('')}
${T(14,248,'Dọc theo móng',{fs:12.5})}</g>
${card(40,335,820,130,'Tiêu chuẩn Duke – đánh giá kèm theo',['Chính: cấy máu dương tính điển hình (≥2 lần), bằng chứng tổn thương nội tâm mạc trên siêu âm/PET','Phụ: yếu tố nguy cơ, sốt ≥38 °C, hiện tượng mạch máu (Janeway, thuyên tắc), hiện tượng miễn dịch (Osler, vết Roth, viêm cầu thận)','Khi nghi ngờ: cấy máu ≥3 lần trước kháng sinh, siêu âm tim (qua thực quản)'],'#0f5c5a')}`),'Nốt Osler đau ở búp ngón (hiện tượng miễn dịch); tổn thương Janeway không đau ở lòng bàn tay – chân (vi thuyên tắc); xuất huyết dạng mảnh dọc theo móng (không đặc hiệu).'],

/* ===== VÒNG KAYSER–FLEISCHER ===== */
kayser:[W('900 420',`${BG}
${H(24,34,'Vòng Kayser–Fleischer (bệnh Wilson)')}
<g transform="translate(60 60)"><rect width="380" height="300" rx="12" fill="#fff" stroke="#d7e2e0"/>
<g transform="translate(190 160)"><path d="M-160 0 Q0 -110 160 0 Q0 110 -160 0Z" fill="#fff" stroke="#8a6a55" stroke-width="2"/>
<circle r="70" fill="#5e8fb8"/><circle r="70" fill="none" stroke="#9a7b2f" stroke-width="12" opacity=".85"/>
<circle r="64" fill="none" stroke="#6b8f3e" stroke-width="3" opacity=".6"/>
<circle r="24" fill="#111"/><circle cx="10" cy="-10" r="6" fill="#fff"/></g>
${arr('M330 70 L262 104','#c0392b',2.6)}${T(240,56,'Vòng nâu vàng – xanh lục',{fs:12.5,c:'#c0392b'})}${T(240,74,'ở rìa giác mạc',{fs:12.5,c:'#c0392b'})}</g>
${card(470,60,400,300,'Ý nghĩa',['• Lắng đọng đồng ở màng Descemet','• Có ở ~95% thể thần kinh, ~50% thể gan','• Xuất hiện cực trên trước, rồi cực dưới','• Khám bằng ĐÈN KHE để phát hiện sớm','','Xét nghiệm Wilson:','• Ceruloplasmin <20 mg/dL','• Đồng niệu 24 giờ >100 µg','• Gen ATP7B','Nghĩ đến ở mọi bệnh gan/rối loạn vận động','không rõ nguyên nhân ở người <40 tuổi'],'#0f5c5a')}`),'Vòng màu nâu vàng – xanh lục ở rìa giác mạc do lắng đọng đồng ở màng Descemet; cần khám bằng đèn khe để phát hiện sớm. Gặp ở hầu hết bệnh nhân Wilson thể thần kinh.'],

/* ===== ROMBERG ===== */
romberg:[W('900 460',`${BG}
${H(24,34,'Dấu Romberg – thất điều cảm giác sâu và tiền đình')}
${[['Mở mắt: đứng vững',0,'#0f8a5f'],['Nhắm mắt: lảo đảo, ngã',1,'#c0392b']].map((r,i)=>`<g transform="translate(${60+i*250} 60)"><rect width="220" height="320" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(12,24,r[0],{fs:13,fw:700,c:r[2]})}
<g transform="translate(110 70) rotate(${r[1]?10:0} 0 240)"><circle cx="0" cy="0" r="24" fill="url(#skin)" stroke="#b77c55"/>
${r[1]?'<path d="M-12 -2 q5 4 10 0 M4 -2 q5 4 10 0" stroke="#3a2a20" stroke-width="2" fill="none"/>':'<circle cx="-8" cy="-3" r="3" fill="#3a2a20"/><circle cx="8" cy="-3" r="3" fill="#3a2a20"/>'}
<path d="M-26 30 L26 30 L30 140 L-30 140Z" fill="url(#gown)" stroke="#5b87ad"/>
<path d="M-20 140 L-8 240 M20 140 L8 240" stroke="#d9a079" stroke-width="16" stroke-linecap="round"/>
<path d="M-26 34 L-30 120 M26 34 L30 120" stroke="#d9a079" stroke-width="10" stroke-linecap="round"/></g>
${r[1]?arr('M180 110 Q200 140 186 170','#c0392b',2.6):''}
<ellipse cx="110" cy="312" rx="40" ry="6" fill="#d9dfe3"/></g>`).join('')}
${card(560,60,310,320,'Diễn giải',['Romberg DƯƠNG TÍNH:','• Thất điều cảm giác sâu (cột sau,','  bệnh thần kinh ngoại biên): thiếu','  B12, tabes, đái tháo đường','• Tiền đình: ngã về bên tổn thương','','Romberg ÂM TÍNH nhưng mất thăng','bằng cả khi mở mắt:','• Hội chứng tiểu não','','Đứng chụm chân, tay xuôi, quan sát','≥30 giây; đứng sát để đỡ khi ngã'],'#0f5c5a')}`),'Bệnh nhân đứng chụm chân; mất thăng bằng chỉ khi nhắm mắt là Romberg dương tính (thất điều cảm giác sâu hoặc tiền đình). Mất thăng bằng cả khi mở mắt gợi ý hội chứng tiểu não.'],

/* ===== TAM CHỨNG BECK ===== */
beck:[W('900 460',`${BG}
${H(24,34,'Chèn ép tim: tam chứng Beck và siêu âm tại giường')}
<g transform="translate(40 60)"><rect width="400" height="380" rx="12" fill="#fff" stroke="#d7e2e0"/>
<g transform="translate(200 200)"><ellipse rx="150" ry="130" fill="url(#fluid)" opacity=".6" stroke="#3f87c9"/>
<path d="M-70 -50 Q0 -110 70 -50 Q110 20 0 90 Q-110 20 -70 -50Z" fill="url(#heart)" stroke="#8a2a2e"/>
<path d="M-60 -40 Q-30 -60 -20 -10 Q-40 20 -60 -10Z" fill="#f2b3b3" stroke="#8a2a2e"/>
${arr('M-140 -80 L-80 -48','#1f5f9c',2.4)}${arr('M140 80 L80 50','#1f5f9c',2.4)}</g>
${T(14,30,'Dịch màng ngoài tim chèn ép',{fw:700})}
${T(14,360,'Nhĩ/thất phải bị đè sụp thì tâm trương',{fs:12.5,c:'#1f5f9c'})}</g>
${card(460,60,410,180,'Tam chứng Beck',['1. Tụt huyết áp','2. Tĩnh mạch cổ nổi','3. Tiếng tim mờ','+ Mạch nghịch thường >10 mmHg, nhịp nhanh','+ ECG: điện thế thấp, so le điện học'],'#c0392b')}
${card(460,255,410,185,'Xử trí',['• Chọc tháo màng ngoài tim dưới siêu âm','• Bù dịch tạm thời trong khi chuẩn bị','• Tránh thở máy áp lực dương, lợi tiểu','• Chấn thương: mở ngực cấp cứu','• Bóc tách ĐM chủ type A: mổ ngay','  (không chọc tháo rộng)'],'#0f5c5a')}`),'Chèn ép tim: dịch màng ngoài tim làm đè sụp buồng tim phải thì tâm trương. Tam chứng Beck gồm tụt huyết áp, tĩnh mạch cổ nổi, tiếng tim mờ; thường kèm mạch nghịch thường.'],

/* ===== MARCUS GUNN ===== */
marcusgunn:[W('900 420',`${BG}
${H(24,34,'Dấu Marcus Gunn – nghiệm pháp đèn lắc')}
${[['Chiếu mắt LÀNH (trái)',1,22,22],['Chuyển sang mắt BỆNH (phải)',0,34,34]].map((r,i)=>`<g transform="translate(40 ${60+i*170})"><rect width="820" height="150" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,r[0],{fw:700,c:i?'#c0392b':'#0f5c5a'})}
${[260,520].map((cx,j)=>`<g transform="translate(${cx} 85)"><path d="M-80 0 Q0 -55 80 0 Q0 55 -80 0Z" fill="#fff" stroke="#8a6a55" stroke-width="2"/><circle r="34" fill="#6a8fb3"/><circle r="${j?r[2]*0.5:r[3]*0.5}" fill="#111"/></g>`).join('')}
${T(220,145,'Mắt phải (bệnh)',{fs:12})}${T(485,145,'Mắt trái (lành)',{fs:12})}
<g transform="translate(${r[1]?640:120} 85)"><rect x="${r[1]?0:-60}" y="-10" width="60" height="20" rx="6" fill="#f5c84a" stroke="#9a7b1f"/>${arr(r[1]?'M0 0 L-50 0':'M0 0 L50 0','#e0a800',3)}</g>
${T(680,40,i?'Cả hai đồng tử GIÃN ra':'Cả hai đồng tử co',{fs:13,fw:700,c:i?'#c0392b':'#0f8a5f'})}</g>`).join('')}`),'Chiếu đèn mắt lành rồi chuyển nhanh sang mắt bệnh: đồng tử hai mắt giãn ra thay vì giữ co – khiếm khuyết đường hướng tâm (thị thần kinh, võng mạc) ở mắt bệnh. Kích thước hai đồng tử lúc nghỉ bằng nhau.'],

/* ===== GOWERS ===== */
gowers:[W('900 400',`${BG}
${H(24,34,'Dấu Gowers – yếu cơ gốc chi dưới')}
${[['1. Lật sấp',0],['2. Tư thế "con gấu"',1],['3. Tay chống lên gối – đùi',2],['4. Đẩy thân đứng thẳng',3]].map((r,i)=>`<g transform="translate(${30+i*215} 60)"><rect width="200" height="300" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(12,24,r[0],{fs:12.5,fw:700})}
<g transform="translate(100 200)">${[
'<circle cx="-60" cy="40" r="14" fill="url(#skin)" stroke="#b77c55"/><path d="M-46 42 L50 46" stroke="#7fa9d0" stroke-width="22" stroke-linecap="round"/><path d="M50 46 L80 48" stroke="#d9a079" stroke-width="12" stroke-linecap="round"/>',
'<circle cx="-50" cy="10" r="14" fill="url(#skin)" stroke="#b77c55"/><path d="M-40 18 L30 -20" stroke="#7fa9d0" stroke-width="22" stroke-linecap="round"/><path d="M-40 18 L-46 60 M30 -20 L46 60" stroke="#d9a079" stroke-width="12" stroke-linecap="round"/>',
'<circle cx="-10" cy="-70" r="14" fill="url(#skin)" stroke="#b77c55"/><path d="M-6 -56 L16 10" stroke="#7fa9d0" stroke-width="22" stroke-linecap="round"/><path d="M16 10 L0 60 M16 10 L30 60" stroke="#d9a079" stroke-width="12" stroke-linecap="round"/><path d="M-6 -46 L10 26" stroke="#d9a079" stroke-width="9" stroke-linecap="round"/><circle cx="10" cy="26" r="7" fill="#c0392b" opacity=".5"/>',
'<circle cx="0" cy="-130" r="14" fill="url(#skin)" stroke="#b77c55"/><path d="M0 -116 L0 -10" stroke="#7fa9d0" stroke-width="22" stroke-linecap="round"/><path d="M0 -10 L-8 60 M0 -10 L8 60" stroke="#d9a079" stroke-width="12" stroke-linecap="round"/><path d="M-4 -100 L-20 -40 M4 -100 L18 -50" stroke="#d9a079" stroke-width="9" stroke-linecap="round"/><circle cx="18" cy="-50" r="7" fill="#c0392b" opacity=".5"/>'][i]}</g></g>`).join('')}`),'Trẻ yếu cơ gốc chi dưới phải lật sấp, chống tay – chân thành tư thế "con gấu", rồi chống tay lên gối – đùi để "leo" dần lên khi đứng dậy. Kinh điển trong loạn dưỡng cơ Duchenne.'],

/* ===== TĂNG ÁP LỰC NỘI SỌ ===== */
tangalnoiso:[W('900 480',`${BG}
${H(24,34,'Hội chứng tăng áp lực nội sọ')}
<g transform="translate(40 60)"><rect width="400" height="250" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,'Phù gai thị (soi đáy mắt)',{fw:700})}
<circle cx="120" cy="140" r="90" fill="#c8582f"/><circle cx="120" cy="140" r="90" fill="url(#pain)" opacity=".3"/>
<circle cx="120" cy="140" r="30" fill="#f4c27a" stroke="#f7e0a8" stroke-width="10" opacity=".95"/>
${[0,40,80,130,180,220,260,310].map(a=>`<path d="M${120+28*Math.cos(a*Math.PI/180)} ${140+28*Math.sin(a*Math.PI/180)} Q${120+60*Math.cos((a+15)*Math.PI/180)} ${140+60*Math.sin((a+15)*Math.PI/180)} ${120+88*Math.cos(a*Math.PI/180)} ${140+88*Math.sin(a*Math.PI/180)}" stroke="#7a1414" stroke-width="3" fill="none"/>`).join('')}
${T(230,110,'• Bờ gai mờ, phù nề',{fs:12.5})}${T(230,132,'• Mạch máu bị che lấp',{fs:12.5})}${T(230,154,'• TM giãn, xuất huyết',{fs:12.5})}${T(242,172,'hình ngọn lửa',{fs:12.5})}</g>
${card(460,60,410,250,'Triệu chứng',['Tam chứng: đau đầu (nặng sáng sớm, khi ho –','rặn) • nôn vọt • phù gai thị','• Nhìn đôi – liệt dây VI ("định khu giả")','• Ý thức giảm dần','• Trẻ nhũ nhi: thóp phồng, vòng đầu tăng','','Tam chứng CUSHING (sắp thoát vị):','THA – mạch chậm – thở không đều'],'#c0392b')}
${card(40,325,830,140,'Xử trí ban đầu',['• Đầu cao 30°, cổ thẳng; đảm bảo oxy – thông khí (PaCO₂ 35–40; tăng thông khí ngắn khi sắp thoát vị)','• NaCl 3% hoặc mannitol; an thần – giảm đau, hạ sốt; tránh dịch nhược trương','• CT sọ cấp; KHÔNG chọc dò tủy sống trước khi loại trừ khối choán chỗ','• Điều trị nguyên nhân: lấy máu tụ, dẫn lưu não thất, mở sọ giải ép; corticoid chỉ cho phù quanh u'],'#0f5c5a')}`),'Phù gai thị trên soi đáy mắt: bờ gai mờ, mạch máu bị che lấp, tĩnh mạch giãn, xuất huyết hình ngọn lửa. Tam chứng Cushing (THA, mạch chậm, thở không đều) báo hiệu thoát vị não.']
});
Object.assign(window.YK_FIG,{janeway:window.YK_FIG.nutosler,xhmanhmong:window.YK_FIG.nutosler,saomach:window.YK_FIG.suytbgan,bantayson:window.YK_FIG.suytbgan,tim:window.YK_FIG.tim});
})();
