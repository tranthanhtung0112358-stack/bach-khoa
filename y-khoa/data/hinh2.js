/* Hình minh họa đợt 2 */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const L=(x,y,title,sub)=>`<g transform="translate(${x} ${y})"><text font-size="15" font-weight="700" fill="#1f2a2e">${title}</text>${(sub||[]).map((t,i)=>`<text y="${19+i*18}" font-size="13" fill="#4a5a58">${t}</text>`).join('')}</g>`;
Object.assign(window.YK_FIG,{

/* ---------- TĨNH MẠCH CỔ ---------- */
tmco:[W('900 500',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Đo áp lực tĩnh mạch cảnh (JVP)</text>
<path d="M60 444 L430 444" stroke="#a7b4c0" stroke-width="10" stroke-linecap="round"/>
<path d="M118 258 L304 444" stroke="#c9d2da" stroke-width="16" stroke-linecap="round"/>
<g transform="rotate(45 250 330)">
<path d="M150 300 L330 300 Q346 336 330 372 L150 372 Q132 336 150 300Z" fill="url(#gown)" stroke="#5b87ad"/>
<rect x="104" y="318" width="54" height="36" rx="12" fill="url(#skin)" stroke="#b77c55"/>
<circle cx="82" cy="334" r="30" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M54 340 C50 368 92 376 108 356 C92 358 74 356 54 340Z" fill="#3a2a22"/>
<path d="M112 330 C126 332 140 334 156 340" stroke="#3b4fb8" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M156 340 C180 344 200 346 224 348" stroke="#3b4fb8" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/>
<path d="M232 318 C260 312 296 316 300 340 C302 362 270 372 246 364 C228 356 222 330 232 318Z" fill="url(#heart)" stroke="#8e2229" opacity=".9"/>
<ellipse cx="252" cy="332" rx="14" ry="12" fill="#5b6fd6" stroke="#2c3a8e"/>
</g>
<circle cx="232" cy="272" r="6" fill="#1f2a2e"/>
<line x1="60" y1="233" x2="370" y2="233" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="232" y1="272" x2="370" y2="272" stroke="#1f2a2e" stroke-width="1.5" stroke-dasharray="3 4"/>
<line x1="262" y1="333" x2="370" y2="333" stroke="#3b4fb8" stroke-width="1.5" stroke-dasharray="3 4"/>
<line x1="360" y1="233" x2="360" y2="272" stroke="#c0392b" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>
<line x1="360" y1="272" x2="360" y2="333" stroke="#3b4fb8" stroke-width="3" marker-end="url(#ah)"/>
<text x="372" y="257" font-size="14" font-weight="700" fill="#c0392b">≤ 3–4 cm</text>
<text x="372" y="307" font-size="14" font-weight="700" fill="#3b4fb8">+ 5 cm</text>
${NUM(190,214,1,'#3b4fb8')}${NUM(214,296,2,'#1f2a2e')}${NUM(292,352,3,'#3b4fb8')}
<text x="96" y="472" font-size="13" fill="#4a5a58">Đầu cao 30–45°, quay nhẹ sang trái, chiếu đèn tiếp tuyến</text>
<g transform="translate(470 70)">
${L(0,0,'1 Đỉnh cột máu TM cảnh trong phải',['Đường kẻ ngang qua đỉnh dao động'])}
${L(0,62,'2 Góc Louis (góc ức)',['Mốc cố định, cao hơn nhĩ phải ~5 cm'])}
${L(0,124,'3 Nhĩ phải',['Áp lực nhĩ phải ≈ chiều cao đo được + 5 cm'])}
<text y="200" font-size="15" font-weight="700" fill="#1f2a2e">Sóng tĩnh mạch cảnh</text>
<path d="M0 290 L30 290 Q40 230 52 262 Q58 272 64 268 Q72 300 88 300 Q104 300 112 246 Q122 230 132 270 Q140 300 160 290 L190 290 Q200 230 212 262 Q218 272 224 268 Q232 300 248 300 Q264 300 272 246 Q282 230 292 270 Q300 300 330 290" stroke="#3b4fb8" stroke-width="3" fill="none"/>
<g font-size="14" font-weight="700" fill="#c0392b"><text x="36" y="226">a</text><text x="60" y="258">c</text><text x="80" y="318">x</text><text x="114" y="230">v</text><text x="132" y="306">y</text></g>
<text y="342" font-size="13" fill="#4a5a58">a: nhĩ co · c: van ba lá đóng · x: nhĩ giãn</text>
<text y="360" font-size="13" fill="#4a5a58">v: máu về nhĩ khi van đóng · y: van ba lá mở</text>
<text y="386" font-size="13" fill="#4a5a58">a lớn: tăng áp phổi · mất a: rung nhĩ · v lớn: hở ba lá</text>
</g>`),'Cách đo áp lực tĩnh mạch cảnh so với góc Louis và hình dạng các sóng tĩnh mạch.'],

/* ---------- MURPHY ---------- */
murphy:[W('900 480',`${BG}
<path d="M80 40 Q260 20 440 40 L460 450 L60 450 Z" fill="url(#skin)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M90 70 Q260 140 430 70" fill="none" stroke="#c88f7a" stroke-width="3" stroke-dasharray="6 5"/>
<path d="M90 160 Q170 230 252 196 Q330 228 430 160" fill="none" stroke="#d8c9b4" stroke-width="8" stroke-linecap="round"/>
<path d="M96 120 C130 110 230 106 300 128 C330 140 320 186 270 200 C210 216 140 214 104 196 Z" fill="url(#liver)" stroke="#5a2618" stroke-width="1.5" opacity=".92"/>
<path d="M206 196 C204 226 214 252 236 254 C256 254 262 228 252 198 Z" fill="#6fae4f" stroke="#3b6d22" stroke-width="1.5"/>
<path d="M216 210 C218 232 226 244 238 244" stroke="#c8e3b5" stroke-width="3" fill="none"/>
<path d="M204 196 C204 226 214 252 236 254" stroke="#e5372a" stroke-width="10" opacity=".25" fill="none"/>
<path d="M300 300 Q260 300 236 262" stroke="url(#sleeve)" stroke-width="34" stroke-linecap="round" fill="none"/>
<path d="M222 246 Q244 236 262 254 Q270 274 252 286 Q228 294 216 278 Q208 262 222 246Z" fill="url(#glove)" stroke="#2a7b96"/>
<path d="M226 248 L222 226 M236 244 L236 222 M248 246 L252 226" stroke="#2a7b96" stroke-width="6" stroke-linecap="round"/>
<path d="M150 70 L150 104" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/>
<path d="M370 70 L370 104" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/>
<text x="182" y="96" font-size="13" fill="#0b63a8" font-weight="700">cơ hoành hạ khi hít vào</text>
<ellipse cx="232" cy="236" rx="30" ry="22" fill="url(#pain)"/>
${NUM(196,232,1,'#3b6d22')}${NUM(296,262,2)}${NUM(120,82,3,'#0b63a8')}
<text x="80" y="476" font-size="13" fill="#4a5a58">Bên trái hình là bên phải bệnh nhân</text>
<g transform="translate(500 70)">
${L(0,0,'1 Túi mật viêm',['Dưới bờ sườn phải, giao bờ ngoài cơ thẳng bụng'])}
${L(0,64,'2 Ngón tay ấn sâu, giữ yên',['Bảo bệnh nhân hít sâu từ từ'])}
${L(0,128,'3 Gan – túi mật hạ xuống',['Túi mật viêm chạm vào đầu ngón tay'])}
<g transform="translate(0 210)"><rect x="-10" y="-22" width="380" height="96" rx="12" fill="#fde6dd" stroke="#f0a58a"/>
<text font-size="15" font-weight="700" fill="#b23a14">Murphy (+)</text>
<text y="22" font-size="13.5" fill="#5a2a1a">Bệnh nhân đột ngột ngừng hít vào vì đau.</text>
<text y="42" font-size="13.5" fill="#5a2a1a">Làm tương tự bên trái không đau.</text>
<text y="62" font-size="13" fill="#7a4a3a">Độ nhạy ~60–70%, giảm ở người già</text></g>
</g>`),'Cơ chế dấu Murphy: túi mật viêm hạ xuống chạm tay người khám khi bệnh nhân hít sâu.'],

/* ---------- NGÓN TAY DÙI TRỐNG ---------- */
duitrong:[W('900 470',`${BG}
<text x="30" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Góc Lovibond (nhìn nghiêng)</text>
<g transform="translate(40 70)">
<text font-size="15" font-weight="700" fill="#0f8c7e">Bình thường</text>
<path d="M0 120 L150 120 Q200 120 214 100 Q222 82 206 72 L150 62 L0 62 Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M140 62 Q178 54 206 72" stroke="#e8d9cc" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M140 62 Q178 54 206 72" stroke="#b9a08c" stroke-width="1.5" fill="none"/>
<line x1="80" y1="62" x2="140" y2="62" stroke="#0f8c7e" stroke-width="2.5"/><line x1="140" y1="62" x2="196" y2="50" stroke="#0f8c7e" stroke-width="2.5"/>
<text x="120" y="44" font-size="14" font-weight="700" fill="#0f8c7e">~160°</text>
</g>
<g transform="translate(40 250)">
<text font-size="15" font-weight="700" fill="#c0392b">Dùi trống</text>
<path d="M0 120 L120 120 Q150 124 190 132 Q232 130 236 100 Q238 64 204 50 Q170 40 140 54 L0 62 Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M140 54 Q190 30 230 74" stroke="#e8d9cc" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M140 54 Q190 30 230 74" stroke="#b9a08c" stroke-width="1.5" fill="none"/>
<line x1="80" y1="58" x2="140" y2="54" stroke="#c0392b" stroke-width="2.5"/><line x1="140" y1="54" x2="186" y2="34" stroke="#c0392b" stroke-width="2.5"/>
<text x="108" y="26" font-size="14" font-weight="700" fill="#c0392b">&gt;180°</text>
<text x="0" y="160" font-size="13" fill="#4a5a58">Đốt xa phình to, móng khum như mặt kính đồng hồ</text>
</g>
<line x1="450" y1="40" x2="450" y2="440" stroke="#dfe3df" stroke-width="2"/>
<text x="480" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Dấu Schamroth</text>
<g transform="translate(500 80)">
<text font-size="15" font-weight="700" fill="#0f8c7e">Bình thường – có cửa sổ</text>
<path d="M0 40 L120 40 Q150 40 158 60 L150 70 Q140 64 120 66 L0 66Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M0 120 L120 120 Q150 120 158 100 L150 90 Q140 96 120 94 L0 94Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M150 70 L166 80 L150 90 L136 80 Z" fill="#fbfaf7" stroke="#0f8c7e" stroke-width="2.5"/>
<path d="M190 80 L172 80" stroke="#0f8c7e" stroke-width="2.5" marker-end="url(#ah)"/><text x="196" y="85" font-size="13" fill="#0f8c7e">khe hình thoi</text>
</g>
<g transform="translate(500 260)">
<text font-size="15" font-weight="700" fill="#c0392b">Dùi trống – mất cửa sổ</text>
<path d="M0 40 L110 40 Q140 34 160 50 Q168 70 156 78 Q130 74 110 76 L0 70Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M0 124 L110 124 Q140 130 160 114 Q168 94 156 86 Q130 90 110 88 L0 94Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M190 82 L166 82" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ah)"/><text x="196" y="87" font-size="13" fill="#c0392b">hai móng chạm sát</text>
</g>
<text x="480" y="436" font-size="13" fill="#4a5a58">Áp mặt lưng đốt xa hai ngón cùng tên vào nhau</text>`),'Hai cách nhận diện ngón tay dùi trống tại giường: góc Lovibond và dấu Schamroth.'],

/* ---------- CHÈN ÉP TIM ---------- */
chenep:[W('900 520',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Dịch màng ngoài tim chèn ép buồng tim phải</text>
<ellipse cx="220" cy="230" rx="170" ry="160" fill="url(#fluid)" opacity=".75"/>
<ellipse cx="220" cy="230" rx="170" ry="160" fill="none" stroke="#c9a37a" stroke-width="6"/>
<path d="M120 170 C130 120 200 104 250 130 C300 150 330 200 320 260 C312 320 270 350 220 340 C170 330 130 290 122 240 Z" fill="url(#heart)" stroke="#8e2229" stroke-width="1.5"/>
<path d="M126 210 C150 200 176 212 182 236 C186 262 170 292 140 288 C128 270 122 240 126 210Z" fill="#c78a8a" stroke="#8e2229" stroke-width="1.5"/>
<path d="M140 228 C156 230 164 246 160 266" stroke="#8e2229" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
<path d="M200 180 C250 170 296 206 296 256 C296 300 260 324 228 316 C204 296 196 230 200 180Z" fill="#b23a3f" opacity=".55"/>
<path d="M70 230 L112 230" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/><path d="M220 404 L220 352" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/><path d="M372 230 L332 230" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/>
<text x="230" y="380" font-size="13" fill="#123f6a" font-weight="700">dịch màng ngoài tim</text>
${NUM(150,250,1,'#8e2229')}${NUM(250,260,2,'#8e2229')}
<g font-size="13" fill="#4a5a58"><text x="40" y="420">1 Thất phải xẹp đầu tâm trương, nhĩ phải xẹp cuối tâm trương</text><text x="40" y="440">2 Thất trái đổ đầy kém, vách liên thất lệch trái khi hít vào</text></g>
<g transform="translate(470 70)">
<text font-size="16" font-weight="700" fill="#1f2a2e">Tam chứng Beck</text>
<g transform="translate(0 20)"><rect width="120" height="86" rx="12" fill="#fde6dd" stroke="#f0a58a"/><text x="60" y="38" text-anchor="middle" font-size="22" font-weight="800" fill="#b23a14">HA ↓</text><text x="60" y="66" text-anchor="middle" font-size="12.5" fill="#5a2a1a">Tụt huyết áp</text></g>
<g transform="translate(135 20)"><rect width="120" height="86" rx="12" fill="#e3e8fb" stroke="#9aa8ea"/><path d="M40 70 C44 50 54 34 74 22" stroke="#3b4fb8" stroke-width="7" fill="none" stroke-linecap="round"/><text x="60" y="80" text-anchor="middle" font-size="12.5" fill="#26306e">TM cổ nổi</text></g>
<g transform="translate(270 20)"><rect width="120" height="86" rx="12" fill="#eef1f0" stroke="#b9c6c4"/><text x="60" y="40" text-anchor="middle" font-size="20" font-weight="800" fill="#7a8a88">♪ ♪</text><text x="60" y="66" text-anchor="middle" font-size="12.5" fill="#3a4a48">Tiếng tim mờ</text></g>
<text y="140" font-size="16" font-weight="700" fill="#1f2a2e">Mạch nghịch thường</text>
<path d="M0 220 L20 220 L28 170 L36 220 L70 220 L78 180 L86 220 L120 220 L128 196 L136 220 L170 220 L178 202 L186 220 L220 220 L228 178 L236 220 L270 220 L278 172 L286 220 L330 220" stroke="#c0392b" stroke-width="2.5" fill="none"/>
<path d="M110 236 L210 236" stroke="#0b63a8" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="120" y="254" font-size="12.5" fill="#0b63a8">hít vào: HA tâm thu ↓ &gt;10 mmHg</text>
<text y="292" font-size="16" font-weight="700" fill="#1f2a2e">Luân phiên điện học trên ECG</text>
<path d="M0 360 L20 360 L26 300 L32 376 L38 360 L80 360 L86 330 L92 368 L98 360 L140 360 L146 300 L152 376 L158 360 L200 360 L206 330 L212 368 L218 360 L260 360 L266 300 L272 376 L278 360 L330 360" stroke="#1f2a2e" stroke-width="2" fill="none"/>
<text y="400" font-size="12.5" fill="#4a5a58">Biên độ QRS cao – thấp xen kẽ do tim đung đưa trong dịch</text>
</g>`),'Sinh lý bệnh chèn ép tim và các dấu hiệu lâm sàng – ECG chính.'],

/* ---------- BÓC TÁCH ĐM CHỦ ---------- */
boctach:[W('900 515',`${BG}
${[0,1].map(i=>{const o=i*450;const A=i===0;return `<g transform="translate(${o} 0)">
<text x="30" y="474" font-size="17" font-weight="700" fill="${A?'#c0392b':'#0f5c5a'}">${A?'Stanford A – có ĐM chủ lên':'Stanford B – không có ĐM chủ lên'}</text>
<path d="M150 430 L150 230 C150 120 220 80 270 80 C330 80 360 120 360 180 L360 460" fill="none" stroke="#e3a3a3" stroke-width="56" stroke-linecap="round"/>
<path d="M150 430 L150 230 C150 120 220 80 270 80 C330 80 360 120 360 180 L360 460" fill="none" stroke="#c45c5c" stroke-width="58" stroke-linecap="round" opacity=".25"/>
<path d="M206 98 L200 52 M262 82 L262 34 M314 92 L326 48" stroke="#d98a8a" stroke-width="16" stroke-linecap="round"/>
<ellipse cx="150" cy="436" rx="34" ry="10" fill="#f4dede" stroke="#c45c5c"/>
${A?`<path d="M136 420 L136 230 C136 140 200 100 268 98 C320 98 346 130 348 186 L348 460" fill="none" stroke="#7a1f2b" stroke-width="20" opacity=".55"/>
<path d="M128 420 L128 230 C128 132 196 90 268 88 C326 88 354 124 356 186 L356 460" fill="none" stroke="#fbfaf7" stroke-width="2.5"/>`:`<path d="M346 150 C350 200 350 300 348 460" fill="none" stroke="#7a1f2b" stroke-width="20" opacity=".55"/>
<path d="M356 150 C360 200 360 300 358 460" fill="none" stroke="#fbfaf7" stroke-width="2.5"/>`}
<circle cx="${A?148:340}" cy="${A?300:156}" r="9" fill="#fff" stroke="#c0392b" stroke-width="3"/>
<text x="${A?36:236}" y="${A?304:160}" font-size="13" fill="#c0392b" font-weight="700">chỗ rách</text>
<text x="70" y="250" font-size="13" fill="#4a5a58">ĐM chủ lên</text><text x="326" y="390" font-size="13" fill="#4a5a58" text-anchor="end">ĐM chủ xuống</text>
<text x="300" y="24" font-size="12" fill="#4a5a58">ĐM dưới đòn trái</text>
<g transform="translate(30 498)"><text font-size="14" font-weight="700" fill="${A?'#c0392b':'#0f5c5a'}">${A?'Phẫu thuật cấp cứu':'Nội khoa; TEVAR khi có biến chứng'}</text></g>
</g>`}).join('')}
<line x1="450" y1="20" x2="450" y2="500" stroke="#dfe3df" stroke-width="2"/>
<g transform="translate(196 286)"><rect width="18" height="14" fill="#e3a3a3"/><text x="26" y="12" font-size="13" fill="#4a5a58">Lòng thật</text><rect y="24" width="18" height="14" fill="#a1525c"/><text x="26" y="36" font-size="13" fill="#4a5a58">Lòng giả</text></g>`),'Phân loại Stanford dựa vào việc có tổn thương ĐM chủ lên hay không – quyết định phẫu thuật cấp cứu.'],

/* ---------- BẢN ĐỒ ĐAU NGỰC ---------- */
daunguc:[W('900 520',`${BG}
<path d="M240 40 Q300 60 360 40 L372 70 Q480 76 510 130 L520 480 L80 480 L90 130 Q120 76 228 70 Z" fill="url(#skin)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M90 130 Q60 200 70 300 L100 300 Q110 220 120 160" fill="url(#skin)" stroke="#b77c55"/>
<path d="M510 130 Q540 200 530 300 L500 300 Q490 220 480 160" fill="url(#skin)" stroke="#b77c55"/>
<ellipse cx="300" cy="190" rx="70" ry="60" fill="#e5372a" opacity=".55"/>
<path d="M360 200 Q440 220 500 280" stroke="#e5372a" stroke-width="18" opacity=".45" fill="none" stroke-linecap="round"/>
<path d="M300 140 Q300 90 300 60" stroke="#e5372a" stroke-width="16" opacity=".45" fill="none" stroke-linecap="round"/>
<path d="M368 92 Q420 100 460 120" stroke="#7a3fb0" stroke-width="16" opacity=".55" fill="none" stroke-linecap="round"/>
<rect x="286" y="110" width="28" height="170" rx="12" fill="#e08a00" opacity=".45"/>
<ellipse cx="430" cy="260" rx="46" ry="60" fill="#2f6fd0" opacity=".35"/>
<ellipse cx="190" cy="360" rx="58" ry="40" fill="#3b8f4a" opacity=".45"/>
<path d="M170 330 Q150 220 160 110" stroke="#3b8f4a" stroke-width="12" opacity=".4" fill="none" stroke-dasharray="8 6"/>
${NUM(300,190,1,'#c0392b')}${NUM(418,106,2,'#7a3fb0')}${NUM(300,300,3,'#e08a00')}${NUM(440,260,4,'#2f6fd0')}${NUM(190,360,5,'#3b8f4a')}
<text x="80" y="506" font-size="13" fill="#4a5a58">Bên trái hình là bên phải bệnh nhân</text>
<g transform="translate(560 60)">
${L(0,0,'1 Hội chứng vành cấp',['Đè nặng sau xương ức, lan hàm, vai – tay trái'])}
${L(0,62,'2 Viêm màng ngoài tim',['Lan bờ cơ thang trái; giảm khi ngồi cúi'])}
${L(0,124,'3 Thực quản – trào ngược',['Rát bỏng sau xương ức, liên quan ăn, nằm'])}
${L(0,186,'4 Màng phổi – thuyên tắc phổi',['Nhói một bên, tăng khi hít sâu, ho'])}
${L(0,248,'5 Túi mật',['Hạ sườn phải, lan bả vai phải'])}
<g transform="translate(0 312)"><rect x="-10" y="-22" width="330" height="80" rx="12" fill="#eef1f0" stroke="#b9c6c4"/><text font-size="15" font-weight="700" fill="#1f2a2e">Bóc tách ĐM chủ</text><text y="22" font-size="13" fill="#4a5a58">Đau xé dữ dội, đỉnh ngay lập tức,</text><text y="40" font-size="13" fill="#4a5a58">lan ra lưng giữa hai bả vai</text></g>
</g>`),'Vị trí và hướng lan điển hình của đau ngực theo nguyên nhân – chỉ mang tính gợi ý, không thay thế ECG và troponin.']
});
})();
