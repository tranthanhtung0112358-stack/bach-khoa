/* Hình đợt 10 – các dấu hiệu khám còn lại */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const esc=s=>String(s).replace(/&(?!amp;|lt;|gt;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||13}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${esc(s)}</text>`;
const H=(s)=>T(24,34,s,{fs:17,fw:700,c:'#0f5c5a'});
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="${w||3}" marker-end="url(#ah)"/>`;
const card=(x,y,w,h,title,lines,tc,bg)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="${bg||'#fff'}" stroke="#d7e2e0"/>${T(14,26,title,{fw:700,c:tc||'#1f2a2e'})}${lines.map((l,i)=>T(14,50+i*20,l,{fs:12.5})).join('')}</g>`;
const panel=(x,y,w,h,title,inner,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fw:700,c:tc||'#1f2a2e'})}${inner}</g>`;
/* sóng mạch: n nhịp, biên độ từng nhịp amps[], dx khoảng cách */
const pulse=(x0,y0,amps,dx,c)=>{let d=`M${x0} ${y0}`;amps.forEach((a,i)=>{const x=x0+i*dx;d+=` L${x+dx*0.12} ${y0} C${x+dx*0.2} ${y0-a} ${x+dx*0.3} ${y0-a} ${x+dx*0.38} ${y0-a*0.55} Q${x+dx*0.45} ${y0-a*0.65} ${x+dx*0.52} ${y0-a*0.4} Q${x+dx*0.75} ${y0-a*0.05} ${x+dx} ${y0}`});return `<path d="${d}" fill="none" stroke="${c||'#c0392b'}" stroke-width="2.6"/>`};
/* nhịp thở: sóng sin */
const resp=(x0,y0,w,a,n,c,dash)=>{let d=`M${x0} ${y0}`;for(let i=0;i<=n*20;i++){const x=x0+w*i/(n*20);d+=` L${x.toFixed(1)} ${(y0-a*Math.sin(2*Math.PI*i/20)).toFixed(1)}`}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" ${dash?'stroke-dasharray="5 4"':''}/>`};
/* tâm thanh đồ: các khối âm */
const pcg=(x0,y0,w,blocks)=>`<line x1="${x0}" y1="${y0}" x2="${x0+w}" y2="${y0}" stroke="#9aa9a7"/>`+blocks.map(b=>b.t==='bar'?`<rect x="${x0+b.x}" y="${y0-b.h}" width="${b.w||5}" height="${b.h*2}" rx="2" fill="${b.c||'#1f2a2e'}"/>`:b.t==='zz'?`<path d="${Array.from({length:Math.round(b.w/5)},(_,i)=>`${i?'L':'M'}${x0+b.x+i*5} ${y0+(i%2?b.h:-b.h)}`).join(' ')}" fill="none" stroke="${b.c||'#c0392b'}" stroke-width="1.8"/>`:'').join('');
const X=(id,svg,cap)=>{window.YK_FIG[id]=[svg,cap]};

X('ran',W('900 506',`${BG}${H('Các tiếng bất thường ở phổi – hình dạng âm và ý nghĩa')}
${[['Ran nổ (crackles)','Ngắn, gián đoạn, cuối thì hít vào','Viêm phổi, phù phổi, xơ phổi (ran "velcro")','#c0392b',[{t:'bar',x:150,h:16,w:3},{t:'bar',x:168,h:20,w:3},{t:'bar',x:181,h:14,w:3},{t:'bar',x:196,h:18,w:3},{t:'bar',x:206,h:12,w:3}]],
['Ran ẩm (to hạt)','Lục bục, đổi sau ho; hai thì','Viêm phế quản, giãn phế quản, ứ đọng đờm','#d35400',[{t:'bar',x:40,h:12,w:6},{t:'bar',x:90,h:16,w:6},{t:'bar',x:140,h:14,w:6},{t:'bar',x:250,h:12,w:6},{t:'bar',x:300,h:15,w:6}]],
['Ran rít – ran ngáy','Liên tục, âm nhạc; thì thở ra','Hen, COPD (rít: âm cao – ngáy: âm trầm)','#2471a3',[{t:'zz',x:230,w:120,h:10,c:'#2471a3'}]],
['Thở rít (stridor)','Âm cao, thì HÍT VÀO, rõ ở cổ','Tắc đường hô hấp trên: phù thanh quản, dị vật – CẤP CỨU','#8e44ad',[{t:'zz',x:30,w:170,h:16,c:'#8e44ad'}]],
['Tiếng cọ màng phổi','Thô ráp; hai thì, không đổi khi ho','Viêm màng phổi (giai đoạn đầu, ít dịch)','#7d6608',[{t:'zz',x:170,w:50,h:13,c:'#7d6608'},{t:'zz',x:250,w:50,h:13,c:'#7d6608'}]]].map((r,i)=>`<g transform="translate(30 ${56+i*80})"><rect width="840" height="70" rx="12" fill="#fff" stroke="#d7e2e0"/>
${T(14,26,r[0],{fw:700,c:r[3]})}${T(14,48,r[1],{fs:12})}
<g transform="translate(300 8)"><rect width="350" height="54" rx="8" fill="#f4f7f6"/><rect x="0" y="0" width="200" height="54" rx="8" fill="#e6f1ef"/>${T(8,14,'hít vào',{fs:10,c:'#5a6b69'})}${T(208,14,'thở ra',{fs:10,c:'#5a6b69'})}${pcg(0,32,350,r[4])}</g>
${T(664,30,r[2].length>26?r[2].slice(0,r[2].lastIndexOf(' ',26)):r[2],{fs:11.5})}${r[2].length>26?T(664,48,r[2].slice(r[2].lastIndexOf(' ',26)+1),{fs:11.5}):''}</g>`).join('')}`),
'Hình dạng âm tượng trưng của các tiếng bất thường ở phổi theo thì hô hấp: ran nổ (ngắn, cuối thì hít vào), ran ẩm, ran rít – ngáy (liên tục, thì thở ra), thở rít thanh quản (thì hít vào – cấp cứu) và tiếng cọ màng phổi.');

X('barre',W('900 546',`${BG}${H('Nghiệm pháp Barré (chi trên) và Mingazzini (chi dưới)')}
${panel(30,60,410,280,'Barré chi trên – trôi sấp tay',`<g transform="translate(205 160)">
<circle cx="0" cy="-70" r="28" fill="url(#skin)" stroke="#b77c55"/>
<path d="M-40 -38 L40 -38 L46 70 L-46 70Z" fill="url(#gown)" stroke="#5b87ad"/>
<path d="M-34 -30 L-180 -30" stroke="#f0c29c" stroke-width="16" stroke-linecap="round"/>
<path d="M34 -30 L120 -16 L170 18" stroke="#e8b48e" stroke-width="16" stroke-linecap="round" fill="none"/>
<path d="M34 -30 L180 -30" stroke="#7fb3d5" stroke-width="2" stroke-dasharray="5 4"/>
${arr('M175 -20 L182 8','#c0392b',2.5)}
${T(-180,-50,'Bên lành: giữ ngang',{fs:12})}${T(30,62,'Bên liệt: sấp, trôi xuống',{fs:12,c:'#c0392b',fw:700})}</g>`)}
${panel(460,60,410,280,'Mingazzini chi dưới – nằm ngửa',`<g transform="translate(40 120)">
<rect x="0" y="120" width="330" height="20" rx="6" fill="#d5dde3"/>
<path d="M0 110 L120 110" stroke="#7fa9d0" stroke-width="30"/>
<path d="M120 104 L170 40 L250 40" stroke="#f0c29c" stroke-width="16" stroke-linecap="round" fill="none"/>
<path d="M120 116 L165 80 L235 100" stroke="#e8b48e" stroke-width="16" stroke-linecap="round" fill="none" opacity=".9"/>
<path d="M165 80 L250 80" stroke="#7fb3d5" stroke-width="2" stroke-dasharray="5 4"/>
${arr('M246 86 L240 104','#c0392b',2.5)}
${T(180,24,'Háng – gối gập 90°',{fs:12})}${T(160,152,'Bên liệt: cẳng chân hạ dần',{fs:12,c:'#c0392b',fw:700})}</g>`)}
${card(30,355,840,110,'Cách làm và ý nghĩa',['Nhắm mắt, giữ tư thế 20–30 giây. Dương tính khi một bên trôi, sấp hoặc hạ dần → liệt nhẹ kiểu trung ương (bó tháp)','Phát hiện liệt nhẹ mà nghiệm pháp cơ lực thông thường dễ bỏ sót','Trôi lên – ra ngoài gợi ý tổn thương tiểu não hoặc mất cảm giác sâu'],'#0f5c5a')}`),
'Barré chi trên: duỗi hai tay ra trước, lòng bàn tay ngửa, nhắm mắt; bên liệt sấp và trôi xuống. Mingazzini: nằm ngửa, háng – gối gập 90°; cẳng chân bên liệt hạ dần.');

X('machhut',W('900 446',`${BG}${H('Mạch hụt – chênh lệch giữa nhịp tim và nhịp mạch')}
${panel(30,60,840,200,'Nghe tim và bắt mạch quay đồng thời',`<g transform="translate(20 0)">
${T(10,68,'Tim (ECG)',{fs:12,fw:700})}
<path d="M110 80 ${[0,60,95,175,215,290,330,390,445,520,570,630,680].map(x=>`L${130+x} 80 l4 -36 l5 46 l4 -10`).join(' ')} L800 80" fill="none" stroke="#1f2a2e" stroke-width="2"/>
${T(10,150,'Mạch quay',{fs:12,fw:700,c:'#c0392b'})}
${[0,60,95,175,215,290,330,390,445,520,570,630,680].map((x,i)=>{const miss=[2,4,6,10,12].includes(i);const bx=137+x;return miss?`<circle cx="${bx}" cy="182" r="7" fill="none" stroke="#c0392b" stroke-width="2"/>`:`<path d="M${bx-4} 160 C${bx+4} 128 ${bx+12} 128 ${bx+16} 144 Q${bx+20} 140 ${bx+24} 148 Q${bx+34} 158 ${bx+46} 160" fill="none" stroke="#c0392b" stroke-width="2.6"/>`}).join('')}
<line x1="110" y1="160" x2="820" y2="160" stroke="#c0392b" stroke-width="1" opacity=".35"/>
${T(400,196,'○ nhát bóp không tạo được sóng mạch',{fs:11.5,c:'#c0392b'})}</g>`)}
${card(30,275,410,110,'Cơ chế',['Nhát bóp đến sớm, đổ đầy thất ngắn →','thể tích nhát bóp quá nhỏ, không truyền','được tới mạch ngoại vi'])}
${card(460,275,410,110,'Gặp trong',['Rung nhĩ (mạch hụt >10 lần/phút)','Ngoại tâm thu dày','→ Đếm tần số tim bằng nghe tim / ECG'],'#c0392b')}`),
'Đếm đồng thời tần số tim (nghe tim) và tần số mạch quay: một số nhát bóp đến sớm không tạo sóng mạch. Mạch hụt điển hình trong rung nhĩ – phải đếm tần số tim, không dựa vào mạch.');

X('machluanphien',W('900 446',`${BG}${H('Mạch luân phiên và mạch nghịch thường – so sánh')}
${panel(30,60,840,150,'Mạch luân phiên: nhịp ĐỀU, biên độ mạnh – yếu xen kẽ',`<g transform="translate(20 0)">${pulse(20,125,[48,24,48,24,48,24,48,24,48,24,48],68,'#c0392b')}
${T(20,140,'mạnh',{fs:11,c:'#c0392b'})}${T(86,140,'yếu',{fs:11,c:'#2471a3'})}</g>`)}
${card(30,225,410,160,'Mạch luân phiên',['• Suy thất trái NẶNG (tiên lượng xấu)','• Đo HA: hạ dần băng quấn – lúc đầu chỉ','  nghe thấy nhịp mạnh (một nửa số nhịp)','• Phân biệt nhịp đôi (ngoại tâm thu','  xen kẽ): nhịp KHÔNG đều'],'#c0392b')}
${card(460,225,410,160,'Mạch nghịch thường (khác cơ chế)',['• Biên độ giảm theo THÌ HÍT VÀO','• HA tâm thu giảm >10 mmHg khi hít vào','• Chèn ép tim, hen nặng, COPD nặng,','  thuyên tắc phổi lớn'],'#2471a3')}`),
'Mạch luân phiên: nhịp đều nhưng biên độ mạnh – yếu xen kẽ từng nhát, dấu hiệu suy thất trái nặng. Khác mạch nghịch thường (biên độ giảm theo thì hít vào) và nhịp đôi (nhịp không đều).');

X('cotang',W('900 466',`${BG}${H('Tiếng cọ màng ngoài tim – ba thành phần')}
${panel(30,60,840,150,'Tâm thanh đồ: cọ thì tâm nhĩ – tâm thu – đầu tâm trương',`<g transform="translate(40 90)">${pcg(0,0,760,[{t:'bar',x:60,h:22,w:6},{t:'bar',x:200,h:18,w:6},{t:'bar',x:440,h:22,w:6},{t:'bar',x:580,h:18,w:6},
{t:'zz',x:20,w:30,h:10,c:'#c0392b'},{t:'zz',x:90,w:80,h:12,c:'#c0392b'},{t:'zz',x:225,w:45,h:10,c:'#c0392b'},{t:'zz',x:400,w:30,h:10,c:'#c0392b'},{t:'zz',x:470,w:80,h:12,c:'#c0392b'},{t:'zz',x:605,w:45,h:10,c:'#c0392b'}])}
${T(52,40,'T1',{fs:12,fw:700})}${T(192,40,'T2',{fs:12,fw:700})}${T(10,-26,'nhĩ',{fs:11,c:'#c0392b'})}${T(100,-26,'tâm thu',{fs:11,c:'#c0392b'})}${T(220,-26,'tâm trương',{fs:11,c:'#c0392b'})}</g>`)}
${card(30,225,410,180,'Đặc điểm khi nghe',['• Thô ráp, sột soạt như cọ giấy nhám','• Rõ nhất bờ trái xương ức, ngồi cúi','  người ra trước, thở ra hết','• Không lan, thay đổi theo thời gian','• Còn khi nín thở (≠ cọ màng phổi)'])}
${card(460,225,410,180,'Nguyên nhân',['• Viêm màng ngoài tim cấp (virus) – kèm','  đau ngực giảm khi ngồi cúi, ECG ST','  chênh lên lan tỏa, PR chênh xuống','• Sau nhồi máu cơ tim, Dressler','• Ure máu cao, lupus, lao, ung thư'],'#c0392b')}`),
'Tiếng cọ màng ngoài tim có thể gồm ba thành phần (thì tâm nhĩ, tâm thu, đầu tâm trương), nghe rõ khi bệnh nhân ngồi cúi người ra trước; vẫn còn khi nín thở.');

X('tienggomnt',W('900 446',`${BG}${H('Tiếng gõ màng ngoài tim – viêm co thắt màng ngoài tim')}
${panel(30,60,840,140,'Âm đầu tâm trương, SỚM hơn và CAO hơn T3',`<g transform="translate(40 85)">${pcg(0,0,760,[{t:'bar',x:60,h:22,w:6},{t:'bar',x:200,h:18,w:6},{t:'bar',x:250,h:20,w:6,c:'#c0392b'},{t:'bar',x:440,h:22,w:6},{t:'bar',x:580,h:18,w:6},{t:'bar',x:630,h:20,w:6,c:'#c0392b'}])}
${T(52,40,'T1',{fs:12,fw:700})}${T(192,40,'T2',{fs:12,fw:700})}${T(238,40,'gõ',{fs:12,fw:700,c:'#c0392b'})}${T(205,-28,'0,06–0,12 giây sau T2',{fs:11.5,c:'#c0392b'})}</g>`)}
${card(30,215,410,170,'Cơ chế',['Màng ngoài tim xơ cứng (± vôi hóa) →','thất đổ đầy nhanh đầu tâm trương rồi','DỪNG ĐỘT NGỘT → tiếng gõ','Kèm: TM cổ nổi, dấu Kussmaul (TM cổ','nổi hơn khi hít vào), gan to, cổ trướng'])}
${card(460,215,410,170,'Chẩn đoán',['• Nguyên nhân: lao (VN), sau phẫu thuật','  tim, xạ trị, viêm màng ngoài tim tái','  diễn','• CT / MRI tim: màng ngoài tim dày >4 mm','• Phân biệt: bệnh cơ tim hạn chế'],'#0f5c5a')}`),
'Tiếng gõ màng ngoài tim là âm đầu tâm trương xuất hiện sớm hơn và cao hơn T3, do thất đổ đầy bị dừng đột ngột bởi màng ngoài tim xơ cứng – dấu hiệu của viêm co thắt màng ngoài tim.');

X('carvallo',W('900 446',`${BG}${H('Dấu Carvallo – âm thổi hở van ba lá tăng khi hít vào')}
${panel(30,60,410,200,'Thở ra',`<g transform="translate(20 80)">${pcg(0,40,370,[{t:'bar',x:20,h:20,w:6},{t:'zz',x:34,w:120,h:8,c:'#2471a3'},{t:'bar',x:160,h:16,w:6},{t:'bar',x:200,h:20,w:6},{t:'zz',x:214,w:120,h:8,c:'#2471a3'},{t:'bar',x:340,h:16,w:6}])}${T(0,110,'Âm thổi tâm thu nhỏ',{fs:12})}</g>`)}
${panel(460,60,410,200,'Hít vào sâu',`<g transform="translate(20 80)">${pcg(0,40,370,[{t:'bar',x:20,h:20,w:6},{t:'zz',x:34,w:120,h:20,c:'#c0392b'},{t:'bar',x:160,h:16,w:6},{t:'bar',x:200,h:20,w:6},{t:'zz',x:214,w:120,h:20,c:'#c0392b'},{t:'bar',x:340,h:16,w:6}])}${T(0,110,'Âm thổi TĂNG cường độ',{fs:12,fw:700,c:'#c0392b'})}</g>`,'#c0392b')}
${card(30,275,840,110,'Cơ chế và ý nghĩa',['Hít vào → áp lực lồng ngực âm → máu về tim phải tăng → dòng hở qua van ba lá tăng','Giúp phân biệt âm thổi tim phải (hở ba lá: mỏm ức, tăng khi hít vào) với hở van hai lá (mỏm tim, lan nách, không tăng)','Kèm: sóng v lớn ở TM cổ, gan đập theo nhịp tim'],'#0f5c5a')}`),
'Âm thổi tâm thu của hở van ba lá tăng cường độ khi hít vào sâu (dấu Carvallo) do máu về tim phải tăng; giúp phân biệt với âm thổi hở van hai lá.');

X('thobung',W('900 466',`${BG}${H('Thở nghịch thường ngực – bụng (liệt / mỏi cơ hoành)')}
${panel(30,60,410,230,'Bình thường – ngực và bụng cùng chiều',`<g transform="translate(20 50)">${resp(10,60,360,24,3,'#2471a3')}${resp(10,140,360,24,3,'#0f5c5a')}${T(10,28,'Ngực',{fs:12,c:'#2471a3',fw:700})}${T(10,108,'Bụng',{fs:12,c:'#0f5c5a',fw:700})}</g>`)}
${panel(460,60,410,230,'Nghịch thường – NGƯỢC chiều',`<g transform="translate(20 50)">${resp(10,60,360,24,3,'#2471a3')}${resp(10,140,360,-24,3,'#c0392b')}${T(10,28,'Ngực nở',{fs:12,c:'#2471a3',fw:700})}${T(10,108,'Bụng lõm vào khi hít vào',{fs:12,c:'#c0392b',fw:700})}</g>`,'#c0392b')}
${card(30,305,840,100,'Ý nghĩa – dấu hiệu sắp ngừng thở',['Cơ hoành liệt / mỏi → bị kéo lên khi hít vào → thành bụng lõm. Gặp: mỏi cơ hô hấp (COPD, hen nặng), liệt cơ hoành hai bên,','Guillain–Barré, nhược cơ, tổn thương tủy cổ cao. Kèm dung tích sống <15–20 ml/kg → cân nhắc đặt nội khí quản / thở máy','Phân biệt: mảng sườn di động (một vùng thành ngực lõm khi hít vào sau chấn thương)'],'#c0392b')}`),
'Bình thường ngực và bụng cùng nở khi hít vào. Khi cơ hoành liệt hoặc mỏi, bụng lõm vào trong khi ngực nở – dấu hiệu suy hô hấp sắp ngừng thở.');

X('hoover',W('900 466',`${BG}${H('Dấu Hoover – hai nghĩa khác nhau')}
${panel(30,60,410,260,'1. Lồng ngực (COPD nặng)',`<g transform="translate(205 150)">
<path d="M-110 -70 Q0 -100 110 -70 L130 60 Q0 80 -130 60Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M-120 40 Q0 -10 120 40" stroke="#b77c55" stroke-width="2" fill="none"/>
${arr('M-120 34 L-82 22','#c0392b',3)}${arr('M120 34 L82 22','#c0392b',3)}
<path d="M-60 -30 Q0 -50 60 -30" stroke="#7fb3d5" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
${T(-110,96,'Bờ sườn dưới bị kéo VÀO khi hít vào',{fs:12,c:'#c0392b',fw:700})}</g>`)}
${panel(460,60,410,260,'2. Thần kinh (liệt chức năng)',`<g transform="translate(30 70)">
<rect x="0" y="120" width="350" height="18" rx="6" fill="#d5dde3"/>
<path d="M0 108 L130 108" stroke="#7fa9d0" stroke-width="28"/>
<path d="M130 100 L330 100" stroke="#f0c29c" stroke-width="15" stroke-linecap="round"/>
<path d="M130 116 L270 50" stroke="#e8b48e" stroke-width="15" stroke-linecap="round"/>
<path d="M300 112 L300 92" stroke="#2471a3" stroke-width="10" stroke-linecap="round"/>
${arr('M310 126 L310 150','#2471a3',2.5)}
${T(190,30,'Nâng chân lành',{fs:12})}${T(160,170,'Gót chân "liệt" ấn xuống tay khám',{fs:12,c:'#2471a3',fw:700})}</g>`)}
${card(30,335,410,70,'COPD: cơ hoành dẹt do phổi căng giãn',['co lại kéo bờ sườn vào trong'],'#c0392b')}
${card(460,335,410,70,'Liệt thực thể: không có lực ấn xuống;',['có lực ấn → gợi ý liệt chức năng'],'#2471a3')}`),
'Hai dấu hiệu cùng tên Hoover: ở COPD nặng, bờ sườn dưới bị kéo vào khi hít vào do cơ hoành dẹt; trong thần kinh, khi nâng chân lành, gót chân "liệt" ấn xuống tay người khám gợi ý liệt chức năng.');

X('lhermitte',W('900 446',`${BG}${H('Dấu Lhermitte – cảm giác điện giật khi cúi cổ')}
<g transform="translate(60 60)">
<circle cx="130" cy="70" r="40" fill="url(#skin)" stroke="#b77c55" transform="rotate(30 130 140)"/>
<path d="M110 120 Q120 180 120 300" stroke="#7fa9d0" stroke-width="70" stroke-linecap="round" fill="none"/>
<path d="M150 100 Q140 180 130 300" stroke="#f1c40f" stroke-width="4" fill="none"/>
<path d="M132 220 L100 300 M132 220 L160 300 M128 160 L80 210 M128 160 L190 210" stroke="#f1c40f" stroke-width="3" stroke-dasharray="6 4"/>
${arr('M210 60 Q230 100 200 130','#c0392b',3)}
${T(230,90,'Cúi cổ',{fs:12.5,fw:700,c:'#c0392b'})}
${T(200,240,'Như điện giật lan dọc',{fs:12})}${T(200,258,'cột sống xuống tứ chi',{fs:12})}</g>
${card(430,60,440,150,'Cơ chế',['Tổn thương cột sau tủy cổ (mất myelin)','→ tăng nhạy cảm cơ học khi kéo căng','tủy lúc cúi cổ'])}
${card(430,225,440,150,'Nguyên nhân',['• Đa xơ cứng (kinh điển)','• Thoái hóa – thoát vị đĩa đệm cột sống cổ','• Thiếu vitamin B12 (thoái hóa tủy kết hợp)','• Sau xạ trị vùng cổ; u tủy cổ → MRI'],'#c0392b')}`),
'Cúi cổ gây cảm giác như điện giật lan dọc cột sống xuống tứ chi, do tổn thương cột sau tủy cổ. Kinh điển trong đa xơ cứng; cũng gặp trong bệnh lý tủy cổ và thiếu vitamin B12.');

X('phuniem',W('900 446',`${BG}${H('Phù niêm trước xương chày (bệnh da do Basedow)')}
<g transform="translate(60 60)">
${[0,170].map((dx,i)=>`<g transform="translate(${dx} 0)"><path d="M30 0 L100 0 L104 230 Q110 260 150 270 L150 290 L20 290 L26 230Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M40 110 Q66 96 96 112 L100 200 Q66 214 34 200Z" fill="#d9a066" opacity=".75" stroke="#b07a3e"/>
${Array.from({length:14},(_,k)=>`<circle cx="${44+(k%5)*12}" cy="${122+Math.floor(k/5)*24}" r="2" fill="#8a5a2a"/>`).join('')}</g>`).join('')}
${T(20,320,'Mảng dày, sần "vỏ cam", không lõm khi ấn',{fs:12.5,fw:700})}</g>
${card(470,60,400,140,'Đặc điểm',['• Mặt trước cẳng chân, hai bên','• Màu hồng – nâu vàng, lỗ chân lông rõ','• Ấn KHÔNG để lại dấu lõm (≠ phù','  do suy tim, thận hư)'])}
${card(470,215,400,160,'Ý nghĩa',['• Lắng đọng glycosaminoglycan','• Gần như luôn kèm bệnh mắt Basedow','  (lồi mắt) và TRAb hiệu giá cao','• Bộ ba: bướu giáp – lồi mắt – phù niêm','• Điều trị: corticoid bôi băng kín'],'#0f5c5a')}`),
'Mảng da dày, sần như vỏ cam ở mặt trước cẳng chân, ấn không lõm; biểu hiện ngoài tuyến giáp của Basedow, gần như luôn đi kèm bệnh mắt Basedow.');

X('lesertrelat',W('900 446',`${BG}${H('Dấu Leser–Trélat – dày sừng tiết bã bùng phát')}
<g transform="translate(60 60)">
<path d="M40 0 Q160 -20 280 0 L300 290 L20 290Z" fill="url(#skin2)" stroke="#b77c55"/>
${Array.from({length:34},(_,k)=>{const x=60+((k*67)%210),y=30+((k*41)%240),r=6+(k%4)*2;return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.75}" fill="#7a5238" opacity=".85" stroke="#4e3322"/><path d="M${x-r*0.5} ${y-1} h${r} M${x-r*0.4} ${y+2} h${r*0.8}" stroke="#a37857" stroke-width="1"/>`}).join('')}
${T(70,320,'Hàng chục mảng "dán lên da" xuất hiện trong vài tuần',{fs:12})}</g>
${card(430,60,440,140,'Đặc điểm',['• Dày sừng tiết bã bình thường: rất hay gặp','  ở người cao tuổi, lành tính','• Leser–Trélat: số lượng / kích thước TĂNG','  ĐỘT NGỘT, thường ở lưng, ngực, kèm ngứa'])}
${card(430,215,440,160,'Ý nghĩa – cận u',['• Ung thư biểu mô tuyến dạ dày (hay gặp','  nhất), đại tràng, vú, phổi; u lympho','• Thường đi cùng gai đen ác tính','• Tầm soát: nội soi tiêu hóa, CT','• Giá trị còn tranh luận ở người rất già'],'#c0392b')}`),
'Dày sừng tiết bã xuất hiện đột ngột với số lượng lớn (dấu Leser–Trélat) là hội chứng cận u, kinh điển với ung thư biểu mô tuyến dạ dày; thường đi cùng gai đen ác tính.');

X('hbhtdc',W('900 446',`${BG}${H('Hồng ban hoại tử di chuyển – u tiết glucagon')}
<g transform="translate(60 60)">
<rect x="0" y="0" width="330" height="270" rx="16" fill="url(#skin2)"/>
${[[90,90,58],[230,70,46],[170,190,64],[60,210,40]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#e74c3c" opacity=".3"/><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="none" stroke="#c0392b" stroke-width="5" stroke-dasharray="10 5" opacity=".75"/><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]*0.55}" fill="#a7744a" opacity=".55"/>`).join('')}
${T(10,298,'Bờ đỏ có bọng nước – trợt, vảy; trung tâm lành để lại thâm',{fs:12})}</g>
${card(430,60,440,150,'Đặc điểm',['• Vùng tì đè, nếp gấp: bẹn, mông, đáy chậu,','  quanh miệng','• Lan dần ra ngoài, lành ở trung tâm,','  tiến triển theo chu kỳ 7–14 ngày'])}
${card(430,225,440,150,'Hội chứng glucagonoma',['• Kèm: đái tháo đường mới, sụt cân,','  viêm lưỡi – môi, huyết khối, trầm cảm','• Glucagon máu >500 pg/mL; CT tụy','• Phân biệt: thiếu kẽm, pellagra, suy gan'],'#c0392b')}`),
'Hồng ban hoại tử di chuyển: mảng đỏ có bờ bọng nước – trợt lan dần ra ngoài, trung tâm lành, ở vùng nếp gấp; dấu hiệu da kinh điển của u tiết glucagon ở tụy.');

X('phanungpm',W('900 466',`${BG}${H('Phản ứng thành bụng và cảm ứng phúc mạc')}
${panel(30,60,270,250,'Phản ứng thành bụng',`<g transform="translate(135 150)"><path d="M-110 30 Q0 -20 110 30 L110 80 L-110 80Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M-40 -60 Q-20 -30 -10 -4" stroke="url(#glove)" stroke-width="22" stroke-linecap="round" fill="none"/>
${arr('M30 -50 L10 -10','#2471a3',2.5)}${T(-110,-92,'Ấn nhẹ → cơ co cứng',{fs:12})}${T(-110,-75,'chống lại, đau tăng',{fs:12})}</g>`)}
${panel(315,60,270,250,'Cảm ứng phúc mạc',`<g transform="translate(135 150)"><path d="M-110 30 Q0 -20 110 30 L110 80 L-110 80Z" fill="url(#skin2)" stroke="#b77c55"/>
<circle cx="0" cy="15" r="30" fill="url(#pain)"/>
${T(-110,-92,'Ấn bất kỳ vùng nào cũng',{fs:12})}${T(-110,-75,'đau, đau nhất ở ổ viêm',{fs:12})}</g>`)}
${panel(600,60,270,250,'Co cứng thành bụng',`<g transform="translate(135 150)"><path d="M-110 20 L110 20 L110 80 L-110 80Z" fill="url(#skin2)" stroke="#b77c55"/>
${[-80,-40,0,40,80].map(x=>`<path d="M${x} 26 L${x} 74" stroke="#b77c55" stroke-width="2"/>`).join('')}
${T(-110,-92,'Bụng cứng như gỗ',{fs:12,fw:700,c:'#c0392b'})}${T(-110,-75,'thường trực, không tự ý',{fs:12})}</g>`,'#c0392b')}
${card(30,325,840,80,'Ý nghĩa: viêm phúc mạc → khám ngoại khoa cấp cứu',['Thủng tạng rỗng (co cứng như gỗ, mất vùng đục trước gan), viêm ruột thừa vỡ, viêm phúc mạc mật. Người già, dùng corticoid,','đang thở máy hoặc dùng giảm đau mạnh có thể không có dấu hiệu rõ – không được loại trừ dựa trên khám đơn thuần'],'#c0392b')}`),
'Mức độ kích thích phúc mạc tăng dần: phản ứng thành bụng (co cơ khi ấn), cảm ứng phúc mạc (đau khi ấn bất kỳ vùng nào), co cứng thành bụng (cứng như gỗ – thủng tạng rỗng).');

X('hoithoganc',W('900 446',`${BG}${H('Các mùi hơi thở có giá trị chẩn đoán')}
${[['Mùi gan (fetor hepaticus)','Mùi chuột chết, ngọt – mốc','Dimethyl sulfide do gan suy không chuyển hóa','→ Suy gan nặng, bệnh não gan','#7d6608'],
['Mùi ure','Mùi khai, như amoniac / nước tiểu','Ure trong nước bọt bị phân hủy thành NH₃','→ Suy thận nặng, hội chứng ure máu cao','#2471a3'],
['Mùi ceton','Mùi táo chín, dung dịch tẩy móng','Aceton bay hơi qua phổi','→ Nhiễm toan ceton ĐTĐ, nhịn đói, rượu','#d35400'],
['Mùi khác','Tỏi: ngộ độc phospho hữu cơ, arsen','Hạnh nhân đắng: cyanid','Thối: áp xe phổi, giãn phế quản','#c0392b']].map((r,i)=>panel(30+(i%2)*430,60+Math.floor(i/2)*165,410,150,r[0],`
<g transform="translate(330 70)">${[0,1,2].map(k=>`<path d="M${-20+k*14} 30 q-8 -14 0 -26 q8 -14 0 -28" fill="none" stroke="${r[4]}" stroke-width="2.4" opacity="${.9-k*.25}"/>`).join('')}</g>
${T(14,52,r[1],{fs:12.5,fw:700})}${T(14,76,r[2],{fs:12})}${T(14,100,r[3],{fs:12,c:r[4],fw:700})}`,r[4])).join('')}`),
'Mùi gan (mùi chuột chết, ngọt – mốc) gặp trong suy gan nặng và bệnh não gan; cần phân biệt với mùi ure (suy thận), mùi ceton (nhiễm toan ceton) và các mùi gợi ý ngộ độc.');
window.YK_FIG.hoithoure=window.YK_FIG.hoithoganc;

X('suongure',W('900 446',`${BG}${H('Sương ure trên da – dấu hiệu hiếm của ure máu rất cao')}
<g transform="translate(60 60)">
<circle cx="150" cy="70" r="56" fill="#d8c4b0" stroke="#a8907a"/>
<path d="M60 140 Q150 116 240 140 L262 300 L38 300Z" fill="#d8c4b0" stroke="#a8907a"/>
${Array.from({length:90},(_,k)=>`<circle cx="${60+((k*53)%190)}" cy="${30+((k*37)%260)}" r="${1.4+(k%3)*0.6}" fill="#ffffff" opacity=".95"/>`).join('')}
${T(20,324,'Lớp tinh thể trắng như bột mịn',{fs:12})}</g>
${card(400,60,470,150,'Đặc điểm',['• Tinh thể ure kết tủa trên da khi mồ hôi bay hơi','• Mặt, cổ, thân mình; da khô, ngứa','• Gặp khi ure máu rất cao (thường >70 mmol/L)','• Hiếm gặp từ khi có lọc máu sẵn có'])}
${card(400,225,470,150,'Xử trí',['• Dấu hiệu suy thận giai đoạn cuối chưa được','  điều trị → chỉ định lọc máu','• Tìm kèm: viêm màng ngoài tim, bệnh não,','  toan chuyển hóa, tăng kali'],'#c0392b')}`),
'Sương ure là lớp tinh thể ure trắng mịn kết tủa trên da khi mồ hôi bay hơi, gặp khi ure máu rất cao ở suy thận giai đoạn cuối chưa lọc máu.');

X('cruveilhier',W('900 466',`${BG}${H('Tiếng thổi Cruveilhier–Baumgarten – tăng áp lực tĩnh mạch cửa')}
<g transform="translate(40 60)">
<path d="M40 0 Q170 -18 300 0 L318 80 Q330 220 312 330 L28 330 Q10 220 22 80Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.6"/>
<path d="M60 40 Q130 10 200 30 Q250 50 260 110 Q200 130 120 120 Q60 100 60 40Z" fill="url(#liver)" opacity=".85"/>
<circle cx="170" cy="200" r="5" fill="#a86a48"/>
<path d="M170 196 Q160 150 150 110" stroke="#2471a3" stroke-width="5" fill="none"/>
${[[170,200,110,150],[170,200,230,150],[170,200,110,260],[170,200,230,260],[170,200,170,290]].map(l=>`<path d="M${l[0]} ${l[1]} Q${(l[0]+l[2])/2+15} ${(l[1]+l[3])/2} ${l[2]} ${l[3]}" stroke="#2e86c1" stroke-width="3.5" fill="none" opacity=".8"/>`).join('')}
<circle cx="190" cy="168" r="20" fill="none" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="4 3"/>
${T(214,164,'nghe ở đây',{fs:12,c:'#c0392b',fw:700})}
${T(36,200,'TM rốn tái thông',{fs:11.5,c:'#2471a3',fw:700})}
${T(70,318,'"Đầu sứa" quanh rốn',{fs:12})}</g>
${card(410,60,460,170,'Đặc điểm',['• Tiếng thổi TĨNH MẠCH liên tục, êm, vù vù','• Nghe vùng thượng vị – quanh rốn','• Tăng khi hít vào / làm Valsalva; giảm khi','  ấn ống nghe mạnh vùng trên rốn','• Có thể sờ thấy rung miu'])}
${card(410,245,460,160,'Ý nghĩa',['• Tái thông TM rốn do tăng áp lực TM cửa →','  shunt cửa – chủ qua thành bụng','• Xơ gan (Cruveilhier–Baumgarten)','• Phân biệt: tiếng thổi ĐM (tâm thu) do','  hẹp ĐM thận / ĐM mạc treo, phình ĐMC'],'#c0392b')}`),
'Tiếng thổi tĩnh mạch liên tục vùng thượng vị – quanh rốn do tĩnh mạch rốn tái thông trong tăng áp lực tĩnh mạch cửa (xơ gan), thường kèm tuần hoàn bàng hệ "đầu sứa".');

X('daubungsauan',W('900 466',`${BG}${H('Đau bụng sau ăn do thiếu máu mạc treo mạn ("đau thắt bụng")')}
${panel(30,60,410,230,'Diễn biến đau theo bữa ăn',`<g transform="translate(30 50)">
<line x1="0" y1="140" x2="350" y2="140" stroke="#9aa9a7"/><line x1="0" y1="140" x2="0" y2="10" stroke="#9aa9a7"/>
<path d="M0 135 L40 135 Q70 135 90 60 Q120 30 160 60 Q200 110 240 132 L350 135" fill="#e74c3c" fill-opacity=".18" stroke="#c0392b" stroke-width="3"/>
<path d="M40 140 L40 10" stroke="#0f5c5a" stroke-width="2" stroke-dasharray="5 4"/>
${T(46,24,'Ăn',{fs:12,fw:700,c:'#0f5c5a'})}${T(80,164,'15–30 ph',{fs:11.5})}${T(200,164,'kéo dài 1–3 giờ',{fs:11.5})}</g>`)}
${panel(460,60,410,230,'Cơ chế',`<g transform="translate(40 50)">
<path d="M30 0 L30 170" stroke="#c0392b" stroke-width="14"/>
<path d="M30 40 Q80 40 120 70" stroke="#c0392b" stroke-width="7" fill="none"/>
<path d="M30 90 Q80 90 120 120" stroke="#c0392b" stroke-width="7" fill="none"/>
<ellipse cx="62" cy="42" rx="10" ry="5" fill="#f4d03f" stroke="#b7950b"/><ellipse cx="62" cy="91" rx="10" ry="5" fill="#f4d03f" stroke="#b7950b"/>
${T(130,74,'Thân tạng – mạc treo tràng trên',{fs:12})}${T(130,124,'hẹp do xơ vữa',{fs:12})}
${T(130,160,'Nhu cầu O₂ ruột tăng sau ăn',{fs:12,fw:700,c:'#c0392b'})}</g>`)}
${card(30,305,840,100,'Bộ ba kinh điển và tiếp cận',['Đau bụng sau ăn + sợ ăn + sụt cân; thường người lớn tuổi, hút thuốc, có xơ vữa nơi khác; khám bụng ít dấu hiệu, có thể nghe tiếng thổi','CTA bụng / siêu âm Doppler mạc treo; điều trị: đặt stent hoặc phẫu thuật bắc cầu','Thiếu máu mạc treo CẤP: đau dữ dội KHÔNG tương xứng khám bụng, rung nhĩ – lactat tăng → cấp cứu'],'#c0392b')}`),
'Đau bụng xuất hiện 15–30 phút sau ăn, kéo dài 1–3 giờ do hẹp xơ vữa động mạch thân tạng – mạc treo tràng trên; bệnh nhân sợ ăn và sụt cân.');

X('tieurahoi',W('900 446',`${BG}${H('Tiểu ra hơi và tiểu dưỡng chấp – nước tiểu bất thường')}
${panel(30,60,410,230,'Tiểu ra hơi (pneumaturia)',`<g transform="translate(80 50)"><path d="M0 10 L0 150 Q0 170 20 170 L100 170 Q120 170 120 150 L120 10" fill="#fdf5d0" stroke="#8a8a8a" stroke-width="2"/>
${[[30,140,6],[60,120,5],[90,150,7],[45,90,4],[80,70,6],[60,40,5]].map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#fff" stroke="#9fb8c8" stroke-width="1.5"/>`).join('')}
${T(150,60,'Bọt khí khi đi tiểu',{fs:12})}${T(150,80,'± phân trong nước tiểu',{fs:12})}</g>`)}
${panel(460,60,410,230,'Tiểu dưỡng chấp (chyluria)',`<g transform="translate(80 50)"><path d="M0 10 L0 150 Q0 170 20 170 L100 170 Q120 170 120 150 L120 10" fill="#f5f2ea" stroke="#8a8a8a" stroke-width="2"/>
<path d="M2 60 L118 60 L118 150 Q118 168 100 168 L20 168 Q2 168 2 150Z" fill="#fbfaf5"/>
${T(150,60,'Nước tiểu trắng đục',{fs:12})}${T(150,80,'như nước vo gạo / sữa,',{fs:12})}${T(150,100,'tăng sau bữa nhiều mỡ',{fs:12})}</g>`)}
${card(30,305,410,90,'Nguyên nhân tiểu ra hơi',['Rò bàng quang – ruột: viêm túi thừa đại tràng sigma,','ung thư, Crohn; nhiễm khuẩn sinh hơi (ĐTĐ) → CT'],'#c0392b')}
${card(460,305,410,90,'Nguyên nhân tiểu dưỡng chấp',['Giun chỉ bạch huyết (vùng dịch tễ), u, chấn thương','→ Sudan III (+), triglycerid niệu; tìm ấu trùng về đêm'],'#0f5c5a')}`),
'Tiểu ra hơi gợi ý rò bàng quang – ruột (viêm túi thừa, ung thư) hoặc nhiễm khuẩn sinh hơi. Tiểu dưỡng chấp (nước tiểu trắng đục như sữa) do rò bạch huyết vào đường niệu, kinh điển do giun chỉ.');
window.YK_FIG.tieuduongchap=window.YK_FIG.tieurahoi;
})();
