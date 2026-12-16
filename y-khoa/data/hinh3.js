/* Hình minh họa đợt 3 */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const L=(x,y,title,sub)=>`<g transform="translate(${x} ${y})"><text font-size="15" font-weight="700" fill="#1f2a2e">${title}</text>${(sub||[]).map((t,i)=>`<text y="${19+i*18}" font-size="13" fill="#4a5a58">${t}</text>`).join('')}</g>`;
const limb=(d,w)=>`<path d="${d}" stroke="#d9a079" stroke-width="${w+2}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="url(#skin2)" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const hammer=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-3" y="0" width="6" height="58" rx="3" fill="#5b6770"/><path d="M-16 -6 L16 -6 L12 6 L-12 6Z" fill="#c0392b"/></g>`;
Object.assign(window.YK_FIG,{

/* ---------- PHẢN XẠ GÂN XƯƠNG ---------- */
phanxa:[W('900 540',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Vị trí gõ phản xạ và khoanh tủy tương ứng</text>
<circle cx="250" cy="92" r="34" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M216 84 C214 52 288 48 284 84 C268 70 232 70 216 84Z" fill="#3a2a22"/>
<rect x="236" y="122" width="28" height="20" fill="url(#skin)"/>
<path d="M190 140 L310 140 Q326 150 322 200 L314 300 L186 300 L178 200 Q174 150 190 140Z" fill="url(#gown)" stroke="#5b87ad"/>
${limb('M190 150 C160 180 150 220 156 250 C160 280 190 300 214 316',20)}
${limb('M310 150 C340 180 350 220 344 250 C340 280 310 300 286 316',20)}
${limb('M214 300 L206 420 L204 500',26)}
${limb('M286 300 L294 420 L296 500',26)}
<path d="M196 500 L180 512 L214 512Z" fill="url(#skin)"/><path d="M304 500 L320 512 L286 512Z" fill="url(#skin)"/>
<circle cx="156" cy="250" r="9" fill="#2f6fd0" stroke="#fff" stroke-width="2.5"/>
<circle cx="200" cy="298" r="9" fill="#7a3fb0" stroke="#fff" stroke-width="2.5"/>
<circle cx="350" cy="214" r="9" fill="#0f8c7e" stroke="#fff" stroke-width="2.5"/>
<circle cx="292" cy="420" r="9" fill="#e08a00" stroke="#fff" stroke-width="2.5"/>
<circle cx="203" cy="490" r="9" fill="#c0392b" stroke="#fff" stroke-width="2.5"/>
${hammer(118,228,-60)}
<line class="ld" x1="165" y1="250" x2="420" y2="90" stroke="#9aa" stroke-dasharray="3 4"/>
<line x1="209" y1="298" x2="420" y2="160" stroke="#9aa" stroke-dasharray="3 4"/>
<line x1="359" y1="214" x2="420" y2="230" stroke="#9aa" stroke-dasharray="3 4"/>
<line x1="301" y1="420" x2="420" y2="300" stroke="#9aa" stroke-dasharray="3 4"/>
<line x1="212" y1="490" x2="420" y2="370" stroke="#9aa" stroke-dasharray="3 4"/>
<g transform="translate(430 86)">
<g><circle r="9" fill="#2f6fd0"/><text x="18" y="5" font-size="15" font-weight="700" fill="#1f2a2e">Nhị đầu – C5, C6</text><text x="18" y="24" font-size="13" fill="#4a5a58">Gõ lên ngón cái đặt trên gân ở nếp khuỷu</text></g>
<g transform="translate(0 70)"><circle r="9" fill="#7a3fb0"/><text x="18" y="5" font-size="15" font-weight="700" fill="#1f2a2e">Trâm quay – C5, C6</text><text x="18" y="24" font-size="13" fill="#4a5a58">Mỏm trâm quay, cẳng tay tư thế trung gian</text></g>
<g transform="translate(0 140)"><circle r="9" fill="#0f8c7e"/><text x="18" y="5" font-size="15" font-weight="700" fill="#1f2a2e">Tam đầu – C7</text><text x="18" y="24" font-size="13" fill="#4a5a58">Gân trên mỏm khuỷu, khuỷu gấp 90°</text></g>
<g transform="translate(0 210)"><circle r="9" fill="#e08a00"/><text x="18" y="5" font-size="15" font-weight="700" fill="#1f2a2e">Gối – L3, L4</text><text x="18" y="24" font-size="13" fill="#4a5a58">Gân bánh chè, gối gấp nhẹ, chân thả lỏng</text></g>
<g transform="translate(0 280)"><circle r="9" fill="#c0392b"/><text x="18" y="5" font-size="15" font-weight="700" fill="#1f2a2e">Gót – S1</text><text x="18" y="24" font-size="13" fill="#4a5a58">Gân Achille, gập mu bàn chân nhẹ</text></g>
<g transform="translate(-10 336)"><rect width="440" height="92" rx="12" fill="#eef1f0" stroke="#b9c6c4"/>
<text x="14" y="26" font-size="14" font-weight="700" fill="#1f2a2e">Phân độ: 0 · 1+ · 2+ (bình thường) · 3+ · 4+ (kèm clonus)</text>
<text x="14" y="50" font-size="13" fill="#4a5a58">Mẹo nhớ "1–2 gót, 3–4 gối, 5–6 nhị đầu, 7–8 tam đầu"</text>
<text x="14" y="70" font-size="13" fill="#4a5a58">Phản xạ yếu: làm nghiệm pháp Jendrassik (móc tay kéo mạnh)</text></g>
</g>`),'Năm phản xạ gân xương chính và khoanh tủy tương ứng – dùng để định khu tổn thương rễ thần kinh.'],

/* ---------- HORNER ---------- */
horner:[W('900 520',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Hội chứng Horner bên phải bệnh nhân</text>
<ellipse cx="200" cy="230" rx="130" ry="160" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M76 190 C70 90 330 80 324 190 C300 130 250 112 200 112 C150 112 100 130 76 190Z" fill="#3a2a22"/>
<g><ellipse cx="146" cy="220" rx="34" ry="14" fill="#fff" stroke="#8a6a52"/><circle cx="146" cy="222" r="11" fill="#5a3b2b"/><circle cx="146" cy="222" r="3" fill="#111"/>
<path d="M110 214 Q146 196 182 214" fill="url(#skin2)" stroke="#8a6a52" stroke-width="1.5"/><path d="M110 214 Q146 205 182 214" stroke="#8a6a52" stroke-width="2" fill="none"/></g>
<g><ellipse cx="254" cy="220" rx="34" ry="16" fill="#fff" stroke="#8a6a52"/><circle cx="254" cy="220" r="12" fill="#5a3b2b"/><circle cx="254" cy="220" r="6.5" fill="#111"/>
<path d="M218 208 Q254 192 290 208" stroke="#8a6a52" stroke-width="2" fill="none"/></g>
<path d="M190 240 Q200 290 186 300 Q200 308 214 300" stroke="#b77c55" stroke-width="2" fill="none"/>
<path d="M162 336 Q200 352 238 336" stroke="#a25a4a" stroke-width="4" fill="none" stroke-linecap="round"/>
${[[262,280],[284,300],[250,316],[290,248],[270,346]].map(p=>`<path d="M${p[0]} ${p[1]} q-5 9 0 13 q5 -4 0 -13Z" fill="#7cc4ea" stroke="#3b8fc0"/>`).join('')}
${NUM(100,192,1,'#c0392b')}${NUM(118,250,2,'#c0392b')}${NUM(110,320,3,'#c0392b')}
<text x="70" y="420" font-size="13" fill="#4a5a58">Nửa mặt bên bệnh khô, không có mồ hôi</text>
<g transform="translate(430 70)">
${L(0,0,'1 Sụp mi nhẹ 1–2 mm',['Liệt cơ Müller; mi dưới hơi nâng'])}
${L(0,58,'2 Co đồng tử',['Rõ hơn trong tối; giãn chậm khi tắt đèn'])}
${L(0,116,'3 Mất mồ hôi nửa mặt',['Khi tổn thương neuron 1 hoặc 2'])}
<text y="196" font-size="15" font-weight="700" fill="#1f2a2e">Đường giao cảm 3 neuron</text>
<g transform="translate(0 214)">
<rect width="128" height="46" rx="10" fill="#e3e8fb" stroke="#9aa8ea"/><text x="64" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#26306e">Neuron 1</text><text x="64" y="37" text-anchor="middle" font-size="11.5" fill="#26306e">Dưới đồi → tủy C8–T2</text>
<path d="M134 23 L156 23" stroke="#3b4fb8" stroke-width="2.5" marker-end="url(#ah)"/>
<rect x="160" width="128" height="46" rx="10" fill="#fde6dd" stroke="#f0a58a"/><text x="224" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#7a2a14">Neuron 2</text><text x="224" y="37" text-anchor="middle" font-size="11.5" fill="#7a2a14">Đỉnh phổi → hạch cổ</text>
<path d="M294 23 L316 23" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ah)"/>
<rect x="320" width="128" height="46" rx="10" fill="#e6f6ef" stroke="#8fd3b5"/><text x="384" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a40">Neuron 3</text><text x="384" y="37" text-anchor="middle" font-size="11.5" fill="#0b5a40">ĐM cảnh trong → mắt</text>
<g font-size="12.5" fill="#4a5a58"><text y="72">Wallenberg,</text><text y="89">tổn thương tủy cổ</text><text x="160" y="72">U Pancoast, chấn</text><text x="160" y="89">thương đám rối, catheter</text><text x="320" y="72">Bóc tách ĐM cảnh,</text><text x="320" y="89">xoang hang</text></g>
</g>
<g transform="translate(-10 336)"><rect width="460" height="64" rx="12" fill="#fde6dd" stroke="#f0a58a"/><text x="14" y="26" font-size="14" font-weight="700" fill="#b23a14">Horner mới + đau cổ – mặt cùng bên</text><text x="14" y="47" font-size="13" fill="#5a2a1a">Nghĩ bóc tách ĐM cảnh trong – chụp CTA/MRA cấp cứu</text></g>
</g>`),'Ba dấu hiệu của hội chứng Horner và vị trí tổn thương theo đường giao cảm ba neuron.'],

/* ---------- LASÈGUE ---------- */
lasegue:[W('900 480',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Nghiệm pháp nâng chân thẳng (Lasègue)</text>
<rect x="30" y="336" width="520" height="22" rx="8" fill="#e3e9ef" stroke="#a7b4c0"/><rect x="30" y="356" width="520" height="8" fill="#7f8c99"/>
<circle cx="72" cy="310" r="22" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M50 306 C48 284 92 280 96 300 C82 296 64 296 50 306Z" fill="#3a2a22"/>
<path d="M94 300 L240 300 Q252 316 244 334 L94 334 Q84 318 94 300Z" fill="url(#gown)" stroke="#5b87ad"/>
${limb('M246 326 L420 330 L470 324',24)}
<path d="M246 316 L420 150" stroke="#d9a079" stroke-width="28" stroke-linecap="round"/>
<path d="M246 316 L420 150" stroke="url(#skin2)" stroke-width="26" stroke-linecap="round"/>
<path d="M420 150 L436 122 L446 128 L432 156Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M250 318 C300 260 360 214 412 160" stroke="#f5c84a" stroke-width="4" fill="none" stroke-dasharray="6 4"/>
<path d="M262 290 C300 250 350 210 400 168" stroke="#e5372a" stroke-width="16" opacity=".35" fill="none" stroke-linecap="round"/>
<path d="M330 330 A84 84 0 0 0 310 262" fill="none" stroke="#1f2a2e" stroke-width="1.5"/>
<text x="338" y="300" font-size="15" font-weight="700" fill="#1f2a2e">30–70°</text>
<path d="M470 120 L410 120" stroke="#2a7b96" stroke-width="0"/>
<path d="M500 200 Q520 160 470 110" stroke="#0b63a8" stroke-width="3.5" fill="none" marker-end="url(#ah)"/>
<text x="508" y="196" font-size="13" fill="#0b63a8" font-weight="700">gập mu chân</text><text x="508" y="214" font-size="13" fill="#0b63a8">(Bragard) tăng đau</text>
<path d="M280 150 Q320 120 360 140" stroke="#0b63a8" stroke-width="3.5" fill="none" marker-end="url(#ah)"/>
<text x="150" y="112" font-size="13" fill="#0b63a8" font-weight="700">nâng thụ động, giữ gối duỗi</text>
${NUM(300,244,1,'#c0392b')}${NUM(252,354,2,'#9a7b1f')}
<g transform="translate(600 80)">
${L(0,0,'1 Đau lan dưới gối',['Mặt sau đùi – cẳng chân','= kích thích rễ L5/S1'])}
${L(0,84,'2 Dây thần kinh tọa',['Bị kéo căng khi nâng chân'])}
${L(0,150,'Định khu rễ',['L4: yếu duỗi gối, giảm PX gối','L5: yếu duỗi ngón cái, đi gót khó','S1: đi mũi khó, mất PX gót'])}
<g transform="translate(-10 268)"><rect width="270" height="96" rx="12" fill="#fde6dd" stroke="#f0a58a"/><text x="14" y="26" font-size="14" font-weight="700" fill="#b23a14">Cờ đỏ chùm đuôi ngựa</text><text x="14" y="47" font-size="13" fill="#5a2a1a">Bí tiểu, tê vùng yên ngựa,</text><text x="14" y="65" font-size="13" fill="#5a2a1a">yếu hai chân tiến triển</text><text x="14" y="83" font-size="13" fill="#5a2a1a">→ MRI cấp cứu</text></g>
</g>`),'Kỹ thuật nâng chân thẳng: đau lan dưới gối ở góc 30–70° gợi ý chèn ép rễ thắt lưng – cùng.'],

/* ---------- CHVOSTEK – TROUSSEAU ---------- */
chvostek:[W('900 470',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Dấu Chvostek</text>
<path d="M120 120 C120 70 200 60 240 80 C280 96 296 140 290 180 L300 230 L282 236 L286 262 C286 290 260 306 230 300 L210 330 L130 330 C110 280 110 200 120 120Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M120 120 C116 80 180 52 240 74 C220 90 180 92 150 110 C136 118 126 128 120 150Z" fill="#3a2a22"/>
<ellipse cx="162" cy="184" rx="16" ry="22" fill="#d99a72" stroke="#b77c55"/>
<path d="M244 166 q14 -4 22 4" stroke="#5a3b2b" stroke-width="3" fill="none"/>
<path d="M246 260 Q262 266 276 258" stroke="#a25a4a" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M180 200 C200 210 220 230 250 250" stroke="#f5c84a" stroke-width="3" stroke-dasharray="5 4" fill="none"/>
<path d="M180 200 C200 190 226 176 250 172" stroke="#f5c84a" stroke-width="3" stroke-dasharray="5 4" fill="none"/>
<path d="M150 70 L196 192" stroke="url(#sleeve)" stroke-width="24" stroke-linecap="round"/>
<path d="M188 182 Q204 176 210 194 Q208 210 194 210 Q182 204 188 182Z" fill="url(#glove)" stroke="#2a7b96"/>
<path d="M280 248 l14 -6 M284 262 l16 2 M276 274 l12 10" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>
${NUM(214,214,1)}${NUM(316,262,2,'#c0392b')}
<g font-size="13" fill="#1f2a2e"><text x="40" y="370"><tspan font-weight="700">1</tspan> Gõ dây VII: ~2 cm trước bình tai, dưới cung gò má</text><text x="40" y="390"><tspan font-weight="700" fill="#c0392b">2</tspan> Co giật cơ quanh miệng, cánh mũi cùng bên</text><text x="40" y="414" fill="#5a6b69">Có ở 10–25% người bình thường – giá trị thấp</text></g>
<line x1="450" y1="40" x2="450" y2="440" stroke="#dfe3df" stroke-width="2"/>
<text x="480" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Dấu Trousseau</text>
<rect x="500" y="90" width="120" height="70" rx="14" fill="#4a6fa8" stroke="#2c4a7a"/>
<rect x="520" y="104" width="80" height="42" rx="8" fill="#6f92c8"/>
<path d="M560 160 L560 200" stroke="#2c4a7a" stroke-width="4"/><circle cx="560" cy="214" r="16" fill="#2c4a7a"/>
${limb('M480 125 L640 125',44)}
<rect x="500" y="90" width="120" height="70" rx="14" fill="#4a6fa8" stroke="#2c4a7a" opacity=".95"/>
<path d="M640 108 Q700 100 740 130 Q760 150 744 170 Q720 186 690 170 L650 146Z" fill="url(#skin2)" stroke="#b77c55"/>
${[[730,128,766,150],[738,140,774,166],[736,154,766,182],[728,164,752,192]].map(f=>`<path d="M${f[0]} ${f[1]} L${f[2]} ${f[3]}" stroke="#d9a079" stroke-width="13" stroke-linecap="round"/><path d="M${f[0]} ${f[1]} L${f[2]} ${f[3]}" stroke="url(#skin2)" stroke-width="11" stroke-linecap="round"/>`).join('')}
<path d="M700 160 L746 196" stroke="#d9a079" stroke-width="14" stroke-linecap="round"/><path d="M700 160 L746 196" stroke="url(#skin2)" stroke-width="12" stroke-linecap="round"/>
<path d="M660 220 Q700 250 740 222" stroke="#c0392b" stroke-width="3" fill="none" marker-end="url(#ah)"/>
${NUM(560,72,1)}${NUM(790,150,2,'#c0392b')}
<g font-size="13" fill="#1f2a2e"><text x="480" y="300"><tspan font-weight="700">1</tspan> Bơm băng đo HA trên HA tâm thu ~20 mmHg, giữ 3 phút</text><text x="480" y="320"><tspan font-weight="700" fill="#c0392b">2</tspan> Co quắp "bàn tay người đỡ đẻ":</text><text x="496" y="338">gấp cổ tay và khớp bàn – ngón, duỗi liên đốt,</text><text x="496" y="356">khép ngón cái</text><text x="480" y="382" fill="#5a6b69">Đặc hiệu hơn Chvostek (chỉ ~1–4% người bình thường)</text><text x="480" y="410" font-weight="700" fill="#b23a14">Gặp trong: hạ calci, hạ magie, kiềm máu</text></g>`),'Hai dấu hiệu tăng kích thích thần kinh – cơ trong hạ calci máu.'],

/* ---------- HUYẾT THANH VIÊM GAN B ---------- */
vgb:[W('900 500',`${BG}
${[0,1].map(i=>{const o=i*450;const chronic=i===1;
const X=t=>40+t*3.6, Y=v=>360-v*2.4;
const curve=(pts)=>pts.map((p,j)=>(j?'L':'M')+X(p[0])+' '+Y(p[1])).join(' ');
const lines=chronic?[
 ['#c0392b','HBsAg',[[0,0],[8,40],[14,90],[30,95],[60,92],[100,90]]],
 ['#e08a00','HBeAg',[[0,0],[8,30],[14,70],[40,72],[60,55],[80,20],[100,10]]],
 ['#7a3fb0','Anti-HBc',[[0,0],[14,0],[22,60],[34,100],[100,100]]],
 ['#0f8c7e','Anti-HBe',[[0,0],[70,0],[86,50],[100,60]]]
]:[
 ['#c0392b','HBsAg',[[0,0],[6,40],[12,90],[22,80],[30,20],[36,0],[100,0]]],
 ['#e08a00','HBeAg',[[0,0],[8,30],[14,70],[22,30],[28,0],[100,0]]],
 ['#7a3fb0','Anti-HBc',[[0,0],[12,0],[20,60],[30,100],[100,100]]],
 ['#0f8c7e','Anti-HBe',[[0,0],[26,0],[34,50],[60,60],[100,45]]],
 ['#2f6fd0','Anti-HBs',[[0,0],[38,0],[46,40],[60,70],[100,75]]]
];
return `<g transform="translate(${o} 0)">
<text x="40" y="36" font-size="17" font-weight="700" fill="${chronic?'#c0392b':'#0f5c5a'}">${chronic?'Chuyển mạn tính':'Nhiễm cấp, khỏi bệnh'}</text>
<line x1="40" y1="360" x2="410" y2="360" stroke="#7a8a88" stroke-width="1.5"/><line x1="40" y1="360" x2="40" y2="90" stroke="#7a8a88" stroke-width="1.5"/>
${chronic?`<rect x="${X(22)}" y="96" width="${X(100)-X(22)}" height="264" fill="#c0392b" opacity=".05"/><text x="${X(30)}" y="386" font-size="12" fill="#c0392b">HBsAg tồn tại &gt;6 tháng</text>`:`<rect x="${X(36)}" y="96" width="${X(46)-X(36)}" height="264" fill="#7a3fb0" opacity=".08"/><text x="${X(30)}" y="386" font-size="12" fill="#7a3fb0">"cửa sổ": chỉ anti-HBc (+)</text>`}
${lines.map(l=>`<path d="${curve(l[2])}" stroke="${l[0]}" stroke-width="3" fill="none" stroke-linejoin="round"/>`).join('')}
<g font-size="12" fill="#4a5a58"><text x="40" y="406">0</text><text x="${X(25)-8}" y="406">3 tháng</text><text x="${X(50)-8}" y="406">6 tháng</text><text x="${X(100)-30}" y="406">${chronic?'nhiều năm':'1 năm'}</text></g>
<text x="40" y="80" font-size="12" fill="#4a5a58">nồng độ</text>
</g>`}).join('')}
<line x1="450" y1="20" x2="450" y2="420" stroke="#dfe3df" stroke-width="2"/>
<g transform="translate(40 444)" font-size="13" fill="#1f2a2e">
${[['#c0392b','HBsAg'],['#e08a00','HBeAg'],['#7a3fb0','Anti-HBc (IgM sớm → IgG)'],['#0f8c7e','Anti-HBe'],['#2f6fd0','Anti-HBs (bảo vệ)']].map((l,i)=>`<g transform="translate(${[0,120,240,480,600][i]} 0)"><rect y="-10" width="22" height="5" rx="2" fill="${l[0]}"/><text x="28" y="-3">${l[1]}</text></g>`).join('')}
<text y="30" fill="#4a5a58">Sơ đồ minh họa xu hướng, không theo thang đo thật. Anti-HBc tồn tại suốt đời sau nhiễm.</text>
</g>`),'Diễn biến các dấu ấn huyết thanh viêm gan B trong nhiễm cấp tự khỏi và khi chuyển mạn tính.']
});
})();
