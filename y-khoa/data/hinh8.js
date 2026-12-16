/* Hình minh họa đợt 8 – dấu hiệu da, mắt, cổ, bụng nhìn thấy được */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||14}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${s}</text>`;
const H=(x,y,s)=>T(x,y,s,{fs:17,fw:700,c:'#0f5c5a'});
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="${w||3}" marker-end="url(#ah)"/>`;
const card=(x,y,w,h,title,lines,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fw:700,c:tc||'#1f2a2e'})}${lines.map((l,i)=>T(14,50+i*21,l,{fs:13})).join('')}</g>`;
const face=(cx,cy,r)=>`<ellipse cx="${cx}" cy="${cy}" rx="${r*0.82}" ry="${r}" fill="url(#skin)" stroke="#b77c55" stroke-width="1.6"/>
<ellipse cx="${cx-r*0.32}" cy="${cy-r*0.12}" rx="${r*0.13}" ry="${r*0.07}" fill="#fff" stroke="#6b5a4c"/><circle cx="${cx-r*0.32}" cy="${cy-r*0.12}" r="${r*0.05}" fill="#3a2a20"/>
<ellipse cx="${cx+r*0.32}" cy="${cy-r*0.12}" rx="${r*0.13}" ry="${r*0.07}" fill="#fff" stroke="#6b5a4c"/><circle cx="${cx+r*0.32}" cy="${cy-r*0.12}" r="${r*0.05}" fill="#3a2a20"/>
<path d="M${cx} ${cy-r*0.08} L${cx-r*0.08} ${cy+r*0.22} Q${cx} ${cy+r*0.27} ${cx+r*0.08} ${cy+r*0.22}" fill="none" stroke="#a86a48" stroke-width="1.6"/>
<path d="M${cx-r*0.22} ${cy+r*0.48} Q${cx} ${cy+r*0.58} ${cx+r*0.22} ${cy+r*0.48}" fill="none" stroke="#a5503c" stroke-width="2.2"/>`;
const panel=(x,y,w,h,title,inner,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fw:700,c:tc||'#1f2a2e'})}${inner}</g>`;

Object.assign(window.YK_FIG,{

bancanhbuom:[W('900 460',`${BG}
${H(24,34,'Ban cánh bướm (lupus) và chẩn đoán phân biệt')}
${panel(30,60,270,260,'Lupus – CHỪA rãnh mũi má',`<g>${face(135,150,90)}
<path d="M70 150 Q100 130 128 150 Q135 170 135 150 Q140 130 142 150 Q170 130 200 150 Q195 185 160 180 Q142 175 135 165 Q128 175 110 180 Q75 185 70 150Z" fill="#e0505a" opacity=".55"/>
<path d="M118 160 Q122 182 112 196 M152 160 Q148 182 158 196" stroke="#fff" stroke-width="5" opacity=".9"/></g>`,'#c0392b')}
${panel(315,60,270,260,'Viêm da cơ – ban heliotrope',`<g>${face(135,150,90)}
<ellipse cx="106" cy="134" rx="26" ry="16" fill="#8e44ad" opacity=".45"/><ellipse cx="164" cy="134" rx="26" ry="16" fill="#8e44ad" opacity=".45"/>
<path d="M75 165 Q135 200 195 165" stroke="#c0392b" stroke-width="10" opacity=".25" fill="none"/></g>`,'#6c3483')}
${panel(600,60,270,260,'Trứng cá đỏ (rosacea)',`<g>${face(135,150,90)}
<ellipse cx="135" cy="168" rx="70" ry="30" fill="#e74c3c" opacity=".3"/>
${[[95,165],[110,178],[160,170],[175,160],[135,180],[120,162]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#c0392b"/>`).join('')}</g>`,'#a04000')}
${card(30,335,840,110,'Gợi ý phân biệt',['Lupus: ban đỏ phẳng/hơi gồ, chừa rãnh mũi – má, nặng sau phơi nắng; kèm loét miệng, rụng tóc, đau khớp → ANA, anti-dsDNA','Viêm da cơ: tím hồng quanh mắt kèm phù, có thể vượt rãnh mũi má; sẩn Gottron ở khớp ngón; yếu cơ gốc chi','Trứng cá đỏ: có sẩn – mụn mủ, giãn mạch, đỏ bừng; viêm da dầu: có ở rãnh mũi má, có vảy'],'#0f5c5a')}`),'Ban cánh bướm của lupus phủ hai gò má và sống mũi nhưng chừa rãnh mũi – má. Viêm da cơ có ban tím hồng quanh mắt (heliotrope); trứng cá đỏ có sẩn – mụn mủ và giãn mạch.'],

gaiden:[W('900 420',`${BG}
${H(24,34,'Gai đen (acanthosis nigricans)')}
${panel(30,60,300,300,'Gáy cổ – vị trí thường gặp nhất',`<g transform="translate(150 175)">
<path d="M-70 -110 Q0 -150 70 -110 L80 30 Q0 50 -80 30Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M-90 30 Q0 60 90 30 L120 110 L-120 110Z" fill="url(#gown)" stroke="#5b87ad"/>
<path d="M-74 -20 Q0 0 74 -20 L78 30 Q0 50 -78 30Z" fill="#5a3b28" opacity=".55"/>
${[-6,4,14,24].map(y=>`<path d="M-70 ${y} Q0 ${y+16} 70 ${y}" stroke="#3b2516" stroke-width="1.2" fill="none" opacity=".6"/>`).join('')}
</g>`)}
${panel(345,60,240,300,'Nách – bẹn – nếp gấp',`<g transform="translate(120 170)"><path d="M-80 -90 Q-10 -110 60 -70 L70 100 L-90 100Z" fill="url(#skin2)" stroke="#b77c55"/>
<ellipse cx="0" cy="-40" rx="46" ry="30" fill="#5a3b28" opacity=".5"/>
${[[-20,-50],[10,-36],[-6,-28]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#7a5238"/>`).join('')}
${T(-60,40,'Dày, sẫm màu,',{fs:12.5})}${T(-60,60,'mềm như nhung',{fs:12.5})}</g>`)}
${card(600,60,270,300,'Ý nghĩa',['Thường gặp nhất:','• Kháng insulin – béo phì,','  tiền ĐTĐ, ĐTĐ típ 2','• Buồng trứng đa nang','','Thể ÁC TÍNH (hiếm):','• Khởi phát nhanh, lan rộng,','  cả niêm mạc, lòng bàn tay','• Ung thư dạ dày → tầm soát','','Xét nghiệm: HbA1c, lipid'],'#0f5c5a')}`),'Da dày, sẫm màu, mềm như nhung ở gáy, nách, bẹn; chủ yếu liên quan kháng insulin. Khởi phát đột ngột, lan rộng ở người gầy sút gợi ý thể ác tính (ung thư dạ dày).'],

xanthoma:[W('900 440',`${BG}
${H(24,34,'Các thể u vàng và rối loạn lipid tương ứng')}
${panel(30,60,200,220,'U vàng mi mắt',`<g transform="translate(100 130)"><path d="M-80 0 Q0 -50 80 0 Q0 50 -80 0Z" fill="#fff" stroke="#8a6a55" stroke-width="2"/><circle r="24" fill="#6b4a32"/><circle r="9" fill="#111"/>
<path d="M-82 -6 Q-60 -40 -30 -30" stroke="url(#skin)" stroke-width="14" fill="none"/>
<ellipse cx="-62" cy="-22" rx="18" ry="9" fill="#f1c40f" opacity=".85"/><ellipse cx="-60" cy="22" rx="14" ry="7" fill="#f1c40f" opacity=".75"/></g>
${T(14,205,'Góc trong mi',{fs:12})}`)}
${panel(245,60,200,220,'U vàng gân Achilles',`<g transform="translate(100 112) scale(.78)"><path d="M-30 -90 L20 -90 L30 40 Q40 60 70 70 L70 90 L-40 90 Z" fill="url(#skin2)" stroke="#b77c55"/>
<ellipse cx="22" cy="10" rx="14" ry="30" fill="#e6c25a" stroke="#b7922e"/></g>
${T(14,205,'Tăng cholesterol gia đình',{fs:12})}`)}
${panel(460,60,200,220,'U vàng phát ban',`<g transform="translate(100 130)"><rect x="-80" y="-60" width="160" height="110" rx="12" fill="url(#skin2)"/>
${[[-50,-30],[-20,-40],[10,-20],[40,-36],[-40,10],[0,0],[30,20],[55,-5],[-10,30]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#e74c3c" opacity=".35"/><circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#f4d03f"/>`).join('')}</g>
${T(14,205,'TG rất cao → viêm tụy!',{fs:12,c:'#c0392b'})}`)}
${panel(675,60,200,220,'Nếp gấp lòng bàn tay',`<g transform="translate(100 118) scale(.82)"><path d="M-60 -70 Q0 -90 60 -70 L66 70 Q0 86 -66 70Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M-50 -20 Q0 -40 50 -30 M-55 10 Q0 0 55 20 M-10 -60 Q-20 0 -30 70" stroke="#e1b12c" stroke-width="4" fill="none"/></g>
${T(14,205,'Rối loạn betalipoprotein',{fs:12})}`)}
${card(30,295,845,130,'Bước tiếp theo',['• Bilan lipid lúc đói, TSH, đường huyết, chức năng gan (ứ mật – PBC), protein niệu (thận hư)','• U vàng gân + LDL rất cao → tăng cholesterol gia đình: tầm soát người thân, statin liều cao ± ezetimib/PCSK9i','• U vàng phát ban → hạ triglycerid khẩn để phòng viêm tụy cấp'],'#0f5c5a')}`),'U vàng mi mắt (xanthelasma), u vàng gân (tăng cholesterol gia đình), u vàng phát ban (triglycerid rất cao – nguy cơ viêm tụy), u vàng nếp gấp lòng bàn tay (rối loạn betalipoprotein).'],

gottron:[W('900 420',`${BG}
${H(24,34,'Sẩn Gottron (viêm da cơ) – so với lupus ở mu tay')}
${['Viêm da cơ: tổn thương TRÊN khớp','Lupus: tổn thương GIỮA các khớp, chừa khớp'].map((t,i)=>panel(30+i*430,60,410,250,t,`<g transform="translate(80 60)">
<path d="M10 170 L10 70 Q10 56 22 56 L22 0 Q22 -10 34 -10 Q46 -10 46 0 L46 50 L58 -8 Q58 -20 70 -20 Q82 -20 82 -8 L82 50 L94 0 Q94 -12 106 -12 Q118 -12 118 0 L118 56 L130 20 Q130 8 142 8 Q154 8 154 20 L154 110 Q154 170 110 180 L50 180 Q10 180 10 170Z" fill="url(#skin2)" stroke="#b77c55"/>
${(i?[[34,26],[70,16],[106,22],[142,46],[34,-2],[70,-12],[106,-6]]:[[34,12],[70,2],[106,8],[142,32],[34,48],[70,46],[106,48],[142,64]]).map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="9" ry="6" fill="${i?'#d35400':'#8e44ad'}" opacity=".7"/>`).join('')}
</g>${T(250,120,i?'Ban đỏ ở đốt ngón,':'Sẩn tím đỏ có vảy',{fs:12.5})}${T(250,140,i?'khớp được chừa':'ở khớp bàn – ngón',{fs:12.5})}`,i?'#d35400':'#6c3483')).join('')}
${card(30,325,700,85,'Kèm theo ở viêm da cơ',['Ban heliotrope quanh mắt, ban chữ V cổ – ngực, giãn mao mạch nếp móng, "bàn tay thợ máy"','Yếu cơ gốc chi → tầm soát ung thư và bệnh phổi kẽ'],'#0f5c5a')}`),'Sẩn Gottron là sẩn tím đỏ có vảy ở mặt duỗi các khớp ngón tay – đặc hiệu viêm da cơ. Lupus ngược lại: tổn thương ở giữa các khớp, chừa khớp.'],

livedo:[W('900 420',`${BG}
${H(24,34,'Mạng xanh tím: livedo reticularis và livedo racemosa')}
${panel(30,60,410,240,'Reticularis – vòng KHÉP KÍN, đều',`<g transform="translate(30 50)"><rect width="350" height="170" rx="10" fill="url(#skin2)"/>
${Array.from({length:12},(_,i)=>`<circle cx="${40+(i%4)*90}" cy="${40+Math.floor(i/4)*50}" r="28" fill="none" stroke="#7d3c98" stroke-width="5" opacity=".55"/>`).join('')}</g>`)}
${panel(460,60,410,240,'Racemosa – vòng HỞ, không đều',`<g transform="translate(30 50)"><rect width="350" height="170" rx="10" fill="url(#skin2)"/>
<path d="M20 40 q30 -30 60 0 t60 10 M150 30 q20 40 60 20 M60 100 q40 -20 70 10 q20 30 60 10 M230 90 q30 -40 70 0 M40 150 q50 -10 90 10 M200 140 q40 20 90 -10" stroke="#5b2c6f" stroke-width="5" fill="none" opacity=".65"/></g>`,'#c0392b')}
${card(30,315,410,95,'Reticularis',['Sinh lý khi lạnh (mất khi làm ấm); trong sốc:','"điểm mạng xanh tím" quanh gối = giảm tưới máu'])}
${card(460,315,410,95,'Racemosa – luôn bệnh lý',['Kháng phospholipid (Sneddon: + đột quỵ), viêm mạch,','thuyên tắc cholesterol, calciphylaxis'],'#c0392b')}`),'Livedo reticularis là các vòng lưới khép kín, đều, có thể sinh lý khi lạnh. Livedo racemosa có vòng hở, không đều, dai dẳng và luôn là bệnh lý (hội chứng kháng phospholipid, viêm mạch, thuyên tắc cholesterol).'],

cullen:[W('900 440',`${BG}
${H(24,34,'Dấu Cullen và Grey Turner – xuất huyết sau phúc mạc')}
<g transform="translate(40 60)">
<path d="M40 0 Q170 -18 300 0 L318 80 Q330 220 312 340 L28 340 Q10 220 22 80Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<circle cx="170" cy="170" r="5" fill="#a86a48"/>
<circle cx="170" cy="170" r="40" fill="#6c3483" opacity=".35"/><circle cx="170" cy="170" r="26" fill="#2e86c1" opacity=".2"/>
<path d="M18 150 Q30 200 26 280 L60 280 Q56 200 50 150Z" fill="#6c3483" opacity=".4"/>
<path d="M322 150 Q310 200 314 280 L280 280 Q284 200 290 150Z" fill="#6c3483" opacity=".4"/>
${NUM(226,150,1)}${NUM(20,120,2)}${NUM(318,120,2)}</g>
${card(400,60,470,170,'Vị trí',['1. Cullen: bầm tím quanh rốn','2. Grey Turner: bầm tím hai bên mạn sườn – hông','• Thường xuất hiện muộn 24–72 giờ','• Độ nhạy thấp – không dùng để loại trừ'])}
${card(400,245,470,180,'Nguyên nhân',['• Viêm tụy cấp hoại tử – xuất huyết (dấu hiệu nặng)','• Vỡ chửa ngoài tử cung (Cullen)','• Vỡ phình ĐM chủ bụng','• Chảy máu sau phúc mạc do thuốc chống đông','• Chấn thương: gãy khung chậu, vỡ thận','→ CT bụng xác định nguyên nhân'],'#c0392b')}`),'Máu từ khoang sau phúc mạc lan tới da quanh rốn (Cullen) hoặc hai bên mạn sườn (Grey Turner), thường xuất hiện muộn. Kinh điển trong viêm tụy cấp hoại tử – xuất huyết.'],

virchow:[W('900 440',`${BG}
${H(24,34,'Hạch Virchow và nốt Sister Mary Joseph – dấu hiệu di căn')}
<g transform="translate(40 60)">
<circle cx="190" cy="50" r="42" fill="url(#skin)" stroke="#b77c55"/>
<path d="M160 88 L156 120 L224 120 L220 88" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M50 130 Q190 104 330 130 L350 360 L30 360Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M70 130 Q130 118 170 126 M310 130 Q250 118 210 126" stroke="#c48b66" stroke-width="2" fill="none"/>
<circle cx="250" cy="116" r="14" fill="#a04040" opacity=".75" stroke="#7a2a2a"/>
<circle cx="190" cy="300" r="10" fill="#8e2a2a" stroke="#5a1a1a"/>
<path d="M210 300 C 230 220 250 180 250 130" stroke="#7fb3d5" stroke-width="3" stroke-dasharray="6 4" fill="none"/>
${NUM(282,104,1)}${NUM(214,326,2)}
${T(260,220,'ống ngực',{fs:12,c:'#2471a3'})}</g>
${card(430,60,440,180,'1. Hạch Virchow (thượng đòn TRÁI)',['• Nơi ống ngực đổ vào hợp lưu TM','• Ung thư ổ bụng: dạ dày (kinh điển), tụy, đại tràng,','  buồng trứng, tinh hoàn; u lympho; lao','• Thượng đòn phải: phổi, thực quản, trung thất','• Hạch thượng đòn to ở người lớn → sinh thiết'],'#c0392b')}
${card(430,255,440,170,'2. Nốt Sister Mary Joseph (rốn)',['• Nốt cứng ở rốn, có thể loét, rỉ dịch','• Di căn từ dạ dày, buồng trứng, đại tràng, tụy','• Thường kèm di căn phúc mạc – tiên lượng xấu','• Phân biệt: thoát vị rốn, lạc nội mạc ở rốn'],'#c0392b')}`),'Hạch thượng đòn trái (Virchow) nhận bạch huyết từ ổ bụng qua ống ngực – gợi ý ung thư ổ bụng, kinh điển là dạ dày. Nốt di căn ở rốn (Sister Mary Joseph) gợi ý ung thư tiến triển trong ổ bụng – chậu.'],

randa:[W('900 420',`${BG}
${H(24,34,'Rạn da: hội chứng Cushing và rạn da thông thường')}
${panel(30,60,410,260,'Cushing: ĐỎ TÍM, RỘNG >1 cm',`<g transform="translate(30 50)"><rect width="350" height="190" rx="12" fill="url(#skin2)"/>
${[40,110,180,250].map((x,i)=>`<path d="M${x} 20 Q${x+30} 95 ${x+10} 175" stroke="#8e2a6a" stroke-width="${16+i%2*4}" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}</g>`,'#8e2a6a')}
${panel(460,60,410,260,'Thông thường: TRẮNG BẠC/HỒNG, HẸP',`<g transform="translate(30 50)"><rect width="350" height="190" rx="12" fill="url(#skin2)"/>
${[50,90,130,170,210,250,290].map(x=>`<path d="M${x} 30 Q${x+14} 95 ${x+4} 165" stroke="#f6eee6" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>`)}
${card(30,335,410,75,'Kèm: bầm tím dễ, yếu cơ gốc chi, da mỏng',['→ Sàng lọc: ức chế dexamethason 1 mg qua đêm'],'#8e2a6a')}
${card(460,335,410,75,'Tăng cân nhanh, dậy thì, có thai, tập tạ',['→ Không cần thăm dò nội tiết'])}`),'Rạn da của hội chứng Cushing có màu đỏ tím, rộng trên 1 cm, kèm da mỏng và bầm tím dễ. Rạn da thông thường (tăng cân, dậy thì, có thai) màu trắng bạc hoặc hồng nhạt, hẹp.'],

argyll:[W('900 440',`${BG}
${H(24,34,'Bất thường đồng tử: Argyll Robertson, Adie, Horner, liệt dây III')}
${[['Argyll Robertson','Nhỏ, không đều; mất phản xạ ánh sáng, còn co khi nhìn gần',3.5,0,'Giang mai thần kinh, ĐTĐ'],
['Adie (trương lực)','To một bên, phản xạ ánh sáng rất kém; co chậm khi nhìn gần',15,0,'Phụ nữ trẻ, lành tính'],
['Horner','Nhỏ một bên + sụp mi nhẹ + giảm tiết mồ hôi',3.5,-10,'Tổn thương giao cảm'],
['Liệt dây III','Giãn + sụp mi nặng + mắt "xuống – ra ngoài"',16,4,'Phình ĐM thông sau!']].map((r,i)=>panel(30+(i%2)*430,60+Math.floor(i/2)*180,410,165,r[0],`<g transform="translate(130 95)">${[-60,60].map((dx,j)=>`<g transform="translate(${dx} 0)"><clipPath id="pe${i}${j}"><path d="M-50 0 Q0 -36 50 0 Q0 36 -50 0Z"/></clipPath><path d="M-50 0 Q0 -36 50 0 Q0 36 -50 0Z" fill="#fff" stroke="#8a6a55" stroke-width="1.8"/><g clip-path="url(#pe${i}${j})"><circle cx="${j===0&&i===3?-10:0}" cy="${j===0&&i===3?8:0}" r="20" fill="#6a8fb3"/>${j===0&&i===0?'<path d="M-3 -4 L4 -3 L3 4 L-4 3Z" fill="#111"/>':`<circle cx="${j===0&&i===3?-10:0}" cy="${j===0&&i===3?8:0}" r="${j===0?r[2]*0.75:6*0.75}" fill="#111"/>`}${j===0&&r[3]?`<rect x="-60" y="-40" width="120" height="${40+r[3]}" fill="url(#skin)"/>`:''}</g></g>`).join('')}</g>
${T(250,80,'Mắt trái bình thường',{fs:11,c:'#5a6b69'})}${T(14,148,r[1],{fs:11.5})}${T(250,104,r[4],{fs:11.5,fw:700,c:i===3?'#c0392b':'#0f5c5a'})}`)).join('')}`),'So sánh các bất thường đồng tử ở mắt phải (bên trái hình): Argyll Robertson (nhỏ, không đều, phân ly ánh sáng – nhìn gần), Adie (to, trương lực), Horner (nhỏ kèm sụp mi nhẹ), liệt dây III (giãn, sụp mi nặng, mắt lệch xuống – ra ngoài – nghĩ phình ĐM thông sau).'],

finkelstein:[W('900 400',`${BG}
${H(24,34,'Nghiệm pháp Finkelstein (viêm bao gân de Quervain)')}
<g transform="translate(60 60)">
<path d="M0 150 L240 150 L240 210 L0 210Z" fill="url(#skin2)" stroke="#b77c55"/>
<g transform="rotate(25 240 180)"><path d="M240 140 L360 140 Q390 150 390 180 Q390 220 360 222 L240 222Z" fill="url(#skin2)" stroke="#b77c55"/>
${[150,170,190,210].map(y=>`<path d="M300 ${y} Q360 ${y-2} 372 ${y+8}" stroke="#b77c55" fill="none"/>`).join('')}
<path d="M260 160 Q300 180 330 196" stroke="#c48b66" stroke-width="12" stroke-linecap="round" opacity=".7"/></g>
<circle cx="236" cy="152" r="24" fill="url(#pain)"/>
${arr('M380 240 Q395 262 370 280','#2471a3',3)}
${T(240,120,'Mỏm trâm quay – đau chói',{fs:12.5,c:'#c0392b'})}
${T(240,300,'Nghiêng cổ tay về phía xương trụ',{fs:12.5,c:'#2471a3'})}
${T(20,250,'Ngón cái gập trong lòng bàn tay',{fs:12})}</g>
${card(560,60,310,300,'Ý nghĩa',['• Viêm bao gân khoang duỗi thứ','  nhất (dạng dài – duỗi ngắn ngón cái)','• Phụ nữ sau sinh, cho con bú','  (bế con), dùng điện thoại nhiều','','Phân biệt: thoái hóa khớp thang –','bàn ngón cái (grind test)','','Điều trị: nẹp ngón cái – cổ tay,','NSAID, tiêm corticoid bao gân'],'#0f5c5a')}`),'Gập ngón cái vào lòng bàn tay, nắm các ngón lại rồi nghiêng cổ tay về phía xương trụ; đau chói ở mỏm trâm quay gợi ý viêm bao gân de Quervain.'],

trankhiduoida:[W('900 420',`${BG}
${H(24,34,'Tràn khí dưới da và tràn khí trung thất')}
<g transform="translate(40 60)">
<circle cx="170" cy="60" r="52" fill="url(#skin)" stroke="#b77c55"/>
<path d="M118 70 Q110 110 130 130 L210 130 Q230 110 222 70" fill="url(#skin)" stroke="#b77c55"/>
<path d="M40 140 Q170 112 300 140 L320 330 L20 330Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
${Array.from({length:40},(_,i)=>`<circle cx="${60+((i*53)%230)}" cy="${80+((i*37)%220)}" r="${3+(i%3)}" fill="#fff" stroke="#9fb8c8" stroke-width="1.2"/>`).join('')}
<ellipse cx="170" cy="230" rx="50" ry="70" fill="#d4e6f1" opacity=".35" stroke="#7fb3d5" stroke-dasharray="5 4"/>
${T(126,236,'trung thất',{fs:12,c:'#2471a3'})}</g>
${card(400,60,470,165,'Khám',['• Sờ: lạo xạo như bóp bóng bọt / giẫm tuyết','• Sưng phồng mặt – cổ – ngực, mí mắt sưng híp','• Dấu Hamman: lạo xạo đồng thì nhịp tim (tràn khí','  trung thất); đánh dấu ranh giới để theo dõi'])}
${card(400,240,470,165,'Tìm nguyên nhân bên dưới',['• Tràn khí màng phổi (chấn thương, ống dẫn lưu tắc)','• Vỡ thực quản (Boerhaave sau nôn) – CẤP CỨU','• Vỡ khí – phế quản, sau thủ thuật, thở máy','• Nhiễm trùng sinh hơi (hoại thư) – nhiễm độc nặng'],'#c0392b')}`),'Khí lan vào mô dưới da cho cảm giác lạo xạo khi sờ, có thể lan rộng mặt – cổ – ngực. Bản thân tràn khí dưới da thường lành tính; điều quan trọng là tìm nguyên nhân (tràn khí màng phổi, vỡ thực quản, vỡ khí – phế quản).'],

vangdacm:[W('900 420',`${BG}
${H(24,34,'Vàng da – củng mạc và vàng da do caroten')}
${panel(30,60,270,240,'Vàng da thật',`<g transform="translate(135 130)"><path d="M-95 0 Q0 -60 95 0 Q0 60 -95 0Z" fill="#f4d03f" stroke="#8a6a55" stroke-width="2"/><circle r="28" fill="#6b4a32"/><circle r="11" fill="#111"/></g>${T(14,220,'Củng mạc VÀNG (sớm nhất)',{fs:12.5,fw:700,c:'#b7950b'})}`,'#b7950b')}
${panel(315,60,270,240,'Vàng da do caroten',`<g transform="translate(135 130)"><path d="M-95 0 Q0 -60 95 0 Q0 60 -95 0Z" fill="#fff" stroke="#8a6a55" stroke-width="2"/><circle r="28" fill="#6b4a32"/><circle r="11" fill="#111"/></g>${T(14,210,'Củng mạc TRẮNG; vàng lòng',{fs:12.5,fw:700})}${T(14,228,'bàn tay (gấc, cà rốt, đu đủ)',{fs:12.5})}`)}
${card(600,60,270,240,'Khám',['• Dưới ánh sáng tự nhiên','• Củng mạc, dưới lưỡi,','  lòng bàn tay','• Thấy khi bilirubin','  >43–50 µmol/L','• Nước tiểu sẫm, phân bạc','  màu → tắc mật'])}
${card(30,315,840,95,'Tiếp cận',['Bilirubin trực tiếp/gián tiếp, AST/ALT, ALP/GGT, INR • Tan máu: hồng cầu lưới, LDH, haptoglobin','Bili trực tiếp tăng → siêu âm: mật giãn (tắc ngoài gan – MRCP/ERCP) hay không (trong gan)'],'#0f5c5a')}`),'Vàng da thật làm vàng củng mạc trước tiên (khám dưới ánh sáng tự nhiên). Vàng da do caroten chỉ vàng da, nhất là lòng bàn tay, củng mạc vẫn trắng.'],

samdaaddison:[W('900 400',`${BG}
${H(24,34,'Sạm da trong bệnh Addison (suy thượng thận nguyên phát)')}
${panel(30,60,270,250,'Nếp gấp lòng bàn tay',`<g transform="translate(135 140)"><path d="M-80 -80 Q0 -100 80 -80 L86 80 Q0 96 -86 80Z" fill="#c99a74" stroke="#9a6b48"/>
<path d="M-70 -20 Q0 -44 70 -30 M-74 14 Q0 2 74 24 M-14 -74 Q-26 0 -36 80" stroke="#4a2c18" stroke-width="5" fill="none"/></g>`)}
${panel(315,60,270,250,'Niêm mạc miệng – lợi',`<g transform="translate(135 145)"><path d="M-90 -30 Q0 -70 90 -30 Q100 30 0 70 Q-100 30 -90 -30Z" fill="#e8a0a0" stroke="#a85c5c"/>
${[-60,-30,0,30,60].map(x=>`<rect x="${x-12}" y="-36" width="24" height="26" rx="5" fill="#fffaf0" stroke="#ccc"/>`).join('')}
<ellipse cx="-50" cy="20" rx="22" ry="10" fill="#5d4037" opacity=".6"/><ellipse cx="40" cy="30" rx="18" ry="9" fill="#5d4037" opacity=".55"/></g>`)}
${card(600,60,270,250,'Cơ chế – kèm theo',['ACTH (POMC/MSH) tăng →','kích thích tế bào sắc tố','• Vùng ma sát: khuỷu, gối,','  khớp ngón, sẹo mới','• Mệt, sụt cân, tụt HA tư thế','• Hạ Na⁺, tăng K⁺','','Thứ phát: KHÔNG sạm da'],'#0f5c5a')}
${card(30,325,840,60,'Ở Việt Nam cần nghĩ đến lao thượng thận (vôi hóa), bên cạnh tự miễn',[],'#c0392b')}`),'Sạm da do ACTH tăng cao chỉ gặp ở suy thượng thận nguyên phát: rõ ở nếp gấp lòng bàn tay, vùng ma sát, niêm mạc miệng – lợi.']
});
window.YK_FIG.marymj=window.YK_FIG.virchow;
window.YK_FIG.adie=window.YK_FIG.argyll;
window.YK_FIG.hamman=window.YK_FIG.trankhiduoida;
window.YK_FIG.hccushing=window.YK_FIG.randa;
})();
