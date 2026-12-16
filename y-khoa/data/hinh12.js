/* Hình đợt 12 – Sinh lý và Sinh lý bệnh: sơ đồ cơ chế, đồ thị */
(function(){
const {W}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const esc=s=>String(s).replace(/&(?!amp;|lt;|gt;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||12.5}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${esc(s)}</text>`;
const H=s=>T(24,34,s,{fs:17,fw:700,c:'#0f5c5a'});
const card=(x,y,w,h,title,lines,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#d7e2e0"/>${T(14,26,title,{fs:13,fw:700,c:tc||'#1f2a2e'})}${lines.map((l,i)=>T(14,50+i*19,l,{fs:12})).join('')}</g>`;
const wrap=(t,n)=>{const w=String(t).split(' ');const L=[];let cur='';const ind=(t.match(/^\s*/)||[''])[0];w.forEach(x=>{if((cur+' '+x).trim().length>n&&cur.trim()){L.push(cur);cur=ind+'  '+x}else cur=cur?cur+' '+x:x});if(cur)L.push(cur);return L};
const X=(id,h,body,cap)=>{window.YK_FIG[id]=[W(`900 ${h+46}`,BG+body),cap]};
/* chuỗi cơ chế: các bước [nhãn, phụ đề, màu], tối đa 4 bước / hàng, đi zig-zag */
function chain(y0,steps,per){
  per=per||4;const bw=(840-(per-1)*30)/per,nc=Math.floor((bw-24)/6.25);
  const subs=steps.map(st=>st[1]?wrap(st[1],nc):[]);const tit=steps.map(st=>wrap(st[0],Math.floor((bw-24)/7.3)).map(x=>x.trim()));const tl=Math.max(...tit.map(x=>x.length));const bh=36+(tl-1)*17+Math.max(...subs.map(x=>x.length))*16+6;let s='';
  steps.forEach((st,i)=>{
    const row=Math.floor(i/per),k=i%per,col=row%2?per-1-k:k;
    const x=30+col*(bw+30),y=y0+row*(bh+34),c=st[2]||'#0f5c5a';
    s+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${x}" y="${y}" width="6" height="${bh}" rx="3" fill="${c}"/>`;
    tit[i].forEach((l,j)=>{s+=T(x+16,y+25+j*17,l,{fs:13,fw:700,c})});const so=(tit[i].length-1)*17;subs[i].forEach((l,j)=>{s+=T(x+16,y+44+so+j*16,l,{fs:11.5})});
    if(i<steps.length-1){const nr=Math.floor((i+1)/per);
      if(nr===row){const dir=row%2?-1:1;const ax=dir>0?x+bw+3:x-3;s+=`<path d="M${ax} ${y+bh/2} l${dir*22} 0" stroke="#7a8a88" stroke-width="2.5" marker-end="url(#ah)"/>`}
      else s+=`<path d="M${x+bw/2} ${y+bh+3} l0 26" stroke="#7a8a88" stroke-width="2.5" marker-end="url(#ah)"/>`;}
  });
  const rows=Math.ceil(steps.length/per);return [s,y0+rows*(bh+34)-34];
}
function M(id,title,steps,cards,cap,per){let _c=cards;
  const [cs,yEnd]=chain(56,steps,per);let y=yEnd+18;
  let n=cards.length,cw=(840-(n-1)*16)/n;cards=cards.map(c=>[c[0],c[1].flatMap(l=>wrap(l,Math.floor((cw-28)/6.15))),c[2]]);const mh=Math.max(...cards.map(c=>c[1].length));const ch=42+mh*19;
  let s=H(title)+cs;cards.forEach((c,i)=>{s+=card(30+i*(cw+16),y,cw,ch,c[0],c[1],c[2])});
  X(id,y+ch+18,s,cap);
}
/* trục đồ thị */
const axes=(x0,y0,w,h,xl,yl)=>`<line x1="${x0}" y1="${y0}" x2="${x0+w}" y2="${y0}" stroke="#5a6b69" stroke-width="1.6" marker-end="url(#ah)"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-h}" stroke="#5a6b69" stroke-width="1.6" marker-end="url(#ah)"/>${T(x0+w,y0+20,xl,{fs:11.5,a:'end'})}${T(x0-6,y0-h-8,yl,{fs:11.5})}`;

window.YK_MECH={M,X,T,H,card,axes,wrap,chain,BG};
/* ===== SINH LÝ BỆNH ===== */
M('soc','Sinh lý bệnh sốc – từ giảm tưới máu đến suy đa tạng',[
['Giảm cung cấp O₂ mô','DO₂ = CO × CaO₂','#c0392b'],['Bù trừ giao cảm','Nhịp nhanh, co mạch, da lạnh','#d35400'],['RAA – ADH','Giữ muối nước, thiểu niệu','#d35400'],['Chuyển hóa yếm khí','Lactat ↑ (>2 mmol/L)','#8e44ad'],
['Mất bù','Tụt HA, rối loạn ý thức','#c0392b'],['Tổn thương nội mô','Thoát mạch, vi huyết khối','#8e44ad'],['Suy đa tạng','Thận, phổi, gan, đông máu','#922b21'],['Sốc không hồi phục','Chết tế bào lan rộng','#1f2a2e']],
[['Giảm thể tích',['Mất máu, mất dịch','CVP ↓, CO ↓, SVR ↑','→ bù dịch, cầm máu'],'#2471a3'],['Tim',['Nhồi máu, rối loạn nhịp','CVP ↑, CO ↓, SVR ↑','→ vận mạch – tăng co bóp'],'#c0392b'],['Phân bố',['Nhiễm khuẩn, phản vệ','CO ↑/bình thường, SVR ↓','→ dịch + noradrenalin'],'#8e44ad'],['Tắc nghẽn',['Thuyên tắc phổi, chèn ép','tim, tràn khí áp lực','→ giải phóng tắc nghẽn'],'#d35400']],
'Chuỗi diễn tiến của sốc từ giảm cung cấp oxy mô, qua giai đoạn bù trừ, đến chuyển hóa yếm khí và suy đa tạng; bốn nhóm sốc phân biệt bằng huyết động (CVP, cung lượng tim, sức cản mạch hệ thống).');

X('phu',430,`${H('Sinh lý bệnh phù – cân bằng Starling ở mao mạch')}
<g transform="translate(40 60)">
<rect x="0" y="80" width="460" height="70" rx="35" fill="#fadbd8" stroke="#c0392b" stroke-width="2"/>
${T(10,170,'Đầu ĐM',{fs:12,fw:700,c:'#922b21'})}${T(400,170,'Đầu TM',{fs:12,fw:700,c:'#1f618d'})}
${[60,140].map(x=>`<path d="M${x} 115 l0 -80" stroke="#c0392b" stroke-width="3" marker-end="url(#ah)"/>`).join('')}
${[320,400].map(x=>`<path d="M${x} 30 l0 80" stroke="#2471a3" stroke-width="3" marker-end="url(#ah)"/>`).join('')}
<path d="M230 160 l0 60" stroke="#27ae60" stroke-width="3" marker-end="url(#ah)"/>
${T(30,22,'Lọc ra (Pc thắng)',{fs:12,c:'#c0392b',fw:700})}${T(290,22,'Tái hấp thu (πc thắng)',{fs:12,c:'#2471a3',fw:700})}
${T(160,244,'Phần dư → bạch huyết',{fs:12,c:'#1e8449',fw:700})}
${T(150,120,'Pc (thủy tĩnh) – πc (keo)',{fs:12,fw:700})}
<rect x="0" y="270" width="460" height="56" rx="10" fill="#f4f7f6"/>
${T(14,294,'Dòng lọc = Kf × [(Pc − Pi) − σ(πc − πi)]',{fs:13,fw:700,c:'#0f5c5a'})}${T(14,314,'Phù khi lọc ra vượt khả năng dẫn lưu bạch huyết',{fs:12})}</g>
${card(530,60,340,85,'1. Tăng áp lực thủy tĩnh (Pc ↑)',['Suy tim, quá tải, huyết khối TM sâu,','xơ gan (tăng áp cửa)'],'#c0392b')}
${card(530,155,340,85,'2. Giảm áp lực keo (πc ↓)',['Albumin <25 g/L: thận hư, xơ gan,','suy dinh dưỡng, bệnh ruột mất protein'],'#2471a3')}
${card(530,250,340,85,'3. Tăng tính thấm (Kf ↑, σ ↓)',['Viêm, nhiễm khuẩn huyết, bỏng,','phản vệ, ARDS – dịch giàu protein'],'#8e44ad')}
${card(530,345,340,85,'4. Tắc bạch huyết',['Giun chỉ, sau nạo hạch / xạ trị, u –','phù cứng, không lõm (phù bạch huyết)'],'#1e8449')}`,
'Cân bằng Starling: áp lực thủy tĩnh đẩy dịch ra khỏi mao mạch, áp lực keo kéo dịch vào. Phù xảy ra khi tăng áp lực thủy tĩnh, giảm áp lực keo, tăng tính thấm hoặc tắc dẫn lưu bạch huyết.');

M('nkh','Nhiễm khuẩn huyết và sốc nhiễm khuẩn – cơ chế',[
['Ổ nhiễm khuẩn','Vi khuẩn, độc tố (LPS)','#c0392b'],['Nhận diện PAMP','TLR trên đại thực bào','#d35400'],['Bão cytokin','TNF-α, IL-1, IL-6','#d35400'],['Tổn thương nội mô','NO ↑ → giãn mạch','#8e44ad'],
['Thoát mạch','Giảm thể tích tương đối','#8e44ad'],['Hoạt hóa đông máu','Vi huyết khối → DIC','#922b21'],['Rối loạn ty thể','Mô không dùng được O₂','#1f618d'],['Suy đa tạng','SOFA tăng ≥2 điểm','#1f2a2e']],
[['Định nghĩa Sepsis-3',['Nhiễm khuẩn huyết: nhiễm trùng + rối','loạn chức năng cơ quan (SOFA ≥2)','Sốc: cần vận mạch giữ MAP ≥65 và','lactat >2 dù đã bù đủ dịch'],'#c0392b'],['Gói giờ đầu (SSC)',['Lactat; cấy máu trước kháng sinh','Kháng sinh phổ rộng trong 1 giờ','Dịch tinh thể 30 ml/kg nếu tụt HA / lactat ≥4','Noradrenalin nếu MAP <65 sau bù dịch'],'#0f5c5a']],
'Đáp ứng của cơ thể với nhiễm khuẩn: nhận diện mầm bệnh, giải phóng cytokin, tổn thương nội mô, giãn mạch, thoát mạch, rối loạn đông máu và rối loạn sử dụng oxy, dẫn đến suy đa tạng.');

X('suyhohap',430,`${H('Năm cơ chế giảm oxy máu và chênh lệch A–a')}
${[['Giảm thông khí','A–a BÌNH THƯỜNG, PaCO₂ ↑','Quá liều opioid, bệnh thần kinh cơ','Đáp ứng O₂ tốt','#2471a3'],
['Giảm FiO₂','A–a bình thường','Độ cao, ngạt khói','Đáp ứng O₂ tốt','#7d6608'],
['Bất xứng V/Q','A–a TĂNG – hay gặp nhất','COPD, hen, thuyên tắc phổi, viêm phổi','Đáp ứng O₂ tốt','#0f5c5a'],
['Shunt (V/Q = 0)','A–a tăng','ARDS, phù phổi, xẹp phổi, shunt tim','KHÔNG cải thiện với O₂ 100%','#c0392b'],
['Rối loạn khuếch tán','A–a tăng, nặng khi gắng sức','Bệnh phổi kẽ, khí phế thũng','Đáp ứng O₂','#8e44ad']].map((r,i)=>`<g transform="translate(30 ${56+i*62})"><rect width="840" height="54" rx="10" fill="#fff" stroke="#d7e2e0"/><rect width="6" height="54" rx="3" fill="${r[4]}"/>${T(18,22,r[0],{fs:13,fw:700,c:r[4]})}${T(18,42,r[1],{fs:12})}${T(300,22,r[2],{fs:12})}${T(300,42,r[3],{fs:12,fw:700})}</g>`).join('')}
${card(30,370,840,60,'A–a = [FiO₂ × (760 − 47) − PaCO₂/0,8] − PaO₂ ; bình thường ≈ tuổi/4 + 4 mmHg (khí trời)',[],'#0f5c5a')}`,
'Năm cơ chế giảm oxy máu: giảm thông khí và giảm FiO₂ (chênh lệch A–a bình thường), bất xứng thông khí – tưới máu, shunt và rối loạn khuếch tán (A–a tăng). Shunt không cải thiện khi thở oxy 100%.');

X('kali',440,`${H('Rối loạn kali máu – các thay đổi ECG theo mức độ')}
${[['K⁺ thấp <3,0','Sóng T dẹt, sóng U, ST chênh xuống, QT(U) dài','#2471a3','M0 40 L30 40 l6 -36 l6 46 l4 -10 L70 40 Q85 32 100 40 Q112 26 124 40 L200 40'],
['Bình thường','PR, QRS, T bình thường','#0f5c5a','M0 40 L30 40 l6 -36 l6 46 l4 -10 L70 40 Q90 18 110 40 L200 40'],
['K⁺ 5,5–6,5','Sóng T cao nhọn, hẹp đáy','#d35400','M0 40 L30 40 l6 -36 l6 46 l4 -10 L76 40 L90 0 L104 40 L200 40'],
['K⁺ 6,5–8','PR dài, P dẹt, QRS giãn rộng','#c0392b','M0 40 L20 40 Q24 36 28 40 L50 40 l10 -30 l12 46 l10 -16 L100 40 L112 4 L126 40 L200 40'],
['K⁺ >8','Dạng sóng hình sin → rung thất / vô tâm thu','#922b21','M0 40 Q25 -10 50 40 Q75 90 100 40 Q125 -10 150 40 Q175 90 200 40']].map((r,i)=>`<g transform="translate(30 ${56+i*66})"><rect width="520" height="58" rx="10" fill="#fff" stroke="#d7e2e0"/>${T(14,24,r[0],{fs:13,fw:700,c:r[2]})}${T(14,44,r[1],{fs:11.5})}<g transform="translate(310 6) scale(1 .95)"><path d="${r[3]}" fill="none" stroke="${r[2]}" stroke-width="2.4"/></g></g>`).join('')}
${card(570,56,300,200,'Tăng kali – xử trí',['1. Ổn định màng: calci gluconat','   10% 10–30 ml TM (khi có ECG','   thay đổi)','2. Dịch chuyển vào tế bào: insulin','   nhanh 10 UI + glucose; salbutamol','3. Thải: lợi tiểu quai, resin,','   LỌC MÁU nếu kháng trị'],'#c0392b')}
${card(570,266,300,174,'Hạ kali – lưu ý',['• Bù đường uống nếu được','• TM ngoại vi ≤10 mmol/giờ','  (TTTM ≤20, có monitor)','• Luôn bù MAGIE nếu thấp –','  hạ K kháng trị','• Tìm nguyên nhân: lợi tiểu, nôn'],'#2471a3')}`,
'Thay đổi ECG theo mức kali máu: hạ kali gây T dẹt và sóng U; tăng kali gây T cao nhọn, rồi PR dài, QRS giãn và dạng sin trước khi rung thất. Kèm nguyên tắc xử trí.');

M('viem','Viêm cấp – chuỗi phản ứng mạch máu và tế bào',[
['Tổn thương mô','Vi khuẩn, hoại tử, chấn thương','#c0392b'],['Chất trung gian','Histamin, PG, leukotrien, bổ thể','#d35400'],['Giãn mạch','Nóng, đỏ','#d35400'],['Tăng tính thấm','Phù (sưng)','#8e44ad'],
['Bạch cầu xuyên mạch','Lăn – dính – xuyên – hóa ứng động','#2471a3'],['Thực bào','Bạch cầu đa nhân → đại thực bào','#2471a3'],['Kết cục','Hồi phục / áp xe / viêm mạn / xơ hóa','#1f2a2e']],
[['5 dấu hiệu kinh điển',['Rubor (đỏ), calor (nóng)','Tumor (sưng), dolor (đau)','Functio laesa (mất chức năng)'],'#c0392b'],['Toàn thân',['Sốt (IL-1, IL-6, TNF → PGE₂)','Bạch cầu tăng, CRP, procalcitonin','Máu lắng tăng (fibrinogen)'],'#0f5c5a'],['Viêm mạn',['Lympho, đại thực bào, tương bào','U hạt: lao, sarcoidosis','Xơ hóa, tân mạch'],'#8e44ad']],
'Viêm cấp gồm phản ứng mạch máu (giãn mạch, tăng tính thấm) và phản ứng tế bào (bạch cầu xuyên mạch, thực bào), biểu hiện bằng năm dấu hiệu kinh điển và đáp ứng toàn thân.');

M('sotslb','Cơ chế sốt – nâng điểm điều nhiệt ở vùng dưới đồi',[
['Chất gây sốt ngoại sinh','LPS, vi khuẩn, virus','#c0392b'],['Chất gây sốt nội sinh','IL-1, IL-6, TNF-α','#d35400'],['Vùng dưới đồi','COX-2 → PGE₂','#8e44ad'],['Điểm điều nhiệt ↑','Ví dụ 37 → 39°C','#8e44ad'],
['Pha tăng nhiệt','Rét run, co mạch, da lạnh','#2471a3'],['Pha đỉnh','Nóng, da đỏ','#c0392b'],['Pha hạ nhiệt','Vã mồ hôi, giãn mạch','#0f5c5a']],
[['Hạ sốt',['Paracetamol, NSAID ức chế COX','→ hạ điểm điều nhiệt','Chườm ấm (không chườm lạnh)'],'#0f5c5a'],['Sốt khác tăng thân nhiệt',['Say nóng, cường giáp, thuốc:','điểm điều nhiệt BÌNH THƯỜNG','→ thuốc hạ sốt KHÔNG hiệu quả,','cần làm mát tích cực'],'#c0392b']],
'Chất gây sốt nội sinh kích thích vùng dưới đồi tạo PGE₂, nâng điểm điều nhiệt; cơ thể sinh nhiệt (rét run) để đạt điểm mới. Tăng thân nhiệt (say nóng) không thay đổi điểm điều nhiệt nên thuốc hạ sốt không hiệu quả.');

M('xovua','Xơ vữa động mạch – từ rối loạn nội mô đến biến cố',[
['Tổn thương nội mô','THA, hút thuốc, ĐTĐ, LDL','#c0392b'],['LDL vào nội mạc','Bị oxy hóa','#d35400'],['Đại thực bào','Ăn LDL-ox → tế bào bọt','#d35400'],['Vệt mỡ','Từ tuổi thanh niên','#7d6608'],
['Tế bào cơ trơn di cư','Tạo mũ xơ','#8e44ad'],['Mảng xơ vữa','Lõi lipid + mũ xơ','#8e44ad'],['Vỡ mảng (mũ mỏng)','→ huyết khối','#922b21'],['Biến cố','NMCT, đột quỵ, thiếu máu chi','#1f2a2e']],
[['Mảng ổn định',['Mũ xơ dày, lõi nhỏ','Hẹp dần → đau thắt ngực ổn định'],'#0f5c5a'],['Mảng không ổn định',['Mũ mỏng, lõi lipid lớn, viêm','Vỡ → huyết khối → HCVC'],'#c0392b'],['Can thiệp',['Statin: ổn định mảng, LDL ↓','Kháng tiểu cầu, bỏ thuốc lá','Kiểm soát HA, đường huyết'],'#2471a3']],
'Xơ vữa bắt đầu từ tổn thương nội mô, LDL bị oxy hóa trong nội mạc, đại thực bào thành tế bào bọt, tạo vệt mỡ rồi mảng xơ vữa. Vỡ mảng mũ mỏng gây huyết khối và biến cố cấp.');

X('canxi',430,`${H('Điều hòa calci máu – PTH, vitamin D và calcitonin')}
<g transform="translate(40 60)">
<rect x="160" y="0" width="160" height="56" rx="12" fill="#0f5c5a"/>${T(240,24,'Ca²⁺ máu ↓',{fs:13,fw:700,c:'#fff',a:'middle'})}${T(240,44,'→ tuyến cận giáp',{fs:11.5,c:'#fff',a:'middle'})}
<rect x="170" y="100" width="140" height="44" rx="22" fill="#8e44ad"/>${T(240,128,'PTH ↑',{fs:14,fw:700,c:'#fff',a:'middle'})}
<path d="M240 58 L240 96" stroke="#7a8a88" stroke-width="2.5" marker-end="url(#ah)"/>
${[['Xương',['Hủy xương →','giải phóng Ca, PO₄'],10,'#7d6608'],['Thận',['Tái hấp thu Ca ↑','Thải PO₄ ↑','Hoạt hóa vitamin D'],170,'#2471a3'],['Ruột',['Calcitriol →','hấp thu Ca ↑'],330,'#d35400']].map(r=>`<path d="M240 146 L${r[2]+70} 196" stroke="#7a8a88" stroke-width="2" marker-end="url(#ah)"/><g transform="translate(${r[2]} 200)"><rect width="140" height="96" rx="12" fill="#fff" stroke="${r[3]}" stroke-width="2"/>${T(12,24,r[0],{fs:13,fw:700,c:r[3]})}${r[1].map((l,j)=>T(12,46+j*17,l,{fs:11.5})).join('')}</g>`).join('')}
${T(0,326,'→ Ca²⁺ máu tăng trở lại (phản hồi âm)',{fs:12,fw:700,c:'#0f5c5a'})}</g>
${card(540,60,330,180,'Tăng calci',['• Cường cận giáp nguyên phát (ngoại trú)','• Ung thư: PTHrP, di căn xương, đa u tủy','  (nội trú, Ca rất cao)','• Lâm sàng: "sỏi – xương – bụng – tâm thần"','• Xử trí: NaCl 0,9%, bisphosphonat,','  calcitonin; QT ngắn trên ECG'],'#c0392b')}
${card(540,250,330,180,'Hạ calci – hạ magie',['• Sau phẫu thuật tuyến giáp / cận giáp,','  thiếu vitamin D, viêm tụy, truyền máu','  lượng lớn (citrat)','• Chvostek, Trousseau, co giật, QT dài','• Hiệu chỉnh: Ca + 0,02 × (40 − albumin g/L)','• Hạ Mg gây hạ Ca kháng trị → bù Mg'],'#2471a3')}`,
'Khi calci máu giảm, PTH tăng tác động lên xương (hủy xương), thận (tái hấp thu calci, hoạt hóa vitamin D) và gián tiếp lên ruột (tăng hấp thu calci), đưa calci máu trở lại bình thường.');

M('dic','Đông máu rải rác trong lòng mạch (DIC)',[
['Bệnh nền','Nhiễm khuẩn, sản khoa, ung thư, chấn thương','#c0392b'],['Yếu tố mô lộ ra','Hoạt hóa đông máu toàn thân','#d35400'],['Thrombin tạo quá mức','Fibrin lắng đọng vi mạch','#8e44ad'],['Vi huyết khối','Thiếu máu cục bộ cơ quan','#8e44ad'],
['Tiêu thụ','Tiểu cầu ↓, fibrinogen ↓, yếu tố ↓','#2471a3'],['Tiêu sợi huyết thứ phát','D-dimer ↑↑','#2471a3'],['Chảy máu','Rỉ máu chỗ chọc kim, niêm mạc','#922b21']],
[['Xét nghiệm (ISTH ≥5 = DIC rõ)',['Tiểu cầu <100 (1), <50 (2)','D-dimer tăng vừa (2), nhiều (3)','PT kéo dài 3–6 giây (1), >6 (2)','Fibrinogen <1 g/L (1)'],'#0f5c5a'],['Điều trị',['ĐIỀU TRỊ BỆNH NỀN là chính','Chảy máu: tiểu cầu (<50), huyết tương','tươi đông lạnh, tủa lạnh (fib <1,5)','Huyết khối nổi trội: heparin'],'#c0392b']],
'DIC: bệnh nền làm hoạt hóa đông máu toàn thân, tạo vi huyết khối gây suy cơ quan, đồng thời tiêu thụ tiểu cầu và yếu tố đông máu gây chảy máu. Điều trị bệnh nền là then chốt.');

X('chanthuongcm',420,`${H('Đáp ứng chuyển hóa sau chấn thương – pha Ebb và Flow')}
<g transform="translate(50 60)">${axes(0,240,500,210,'Thời gian','')}
<line x1="0" y1="150" x2="500" y2="150" stroke="#9aa9a7" stroke-dasharray="5 4"/>${T(430,144,'nền',{fs:11})}
<path d="M0 150 L30 150 L50 200 Q80 210 110 190 Q150 60 220 70 Q330 90 420 130 Q470 145 500 148" fill="none" stroke="#c0392b" stroke-width="3"/>
<rect x="30" y="0" width="80" height="240" fill="#2471a3" opacity=".08"/><rect x="110" y="0" width="260" height="240" fill="#c0392b" opacity=".06"/><rect x="370" y="0" width="130" height="240" fill="#27ae60" opacity=".08"/>
${T(40,20,'Ebb',{fs:13,fw:700,c:'#1f618d'})}${T(40,36,'24–48 giờ',{fs:11})}${T(200,20,'Flow (dị hóa)',{fs:13,fw:700,c:'#922b21'})}${T(200,36,'3–10 ngày',{fs:11})}${T(380,20,'Đồng hóa',{fs:13,fw:700,c:'#1e8449'})}${T(380,36,'tuần – tháng',{fs:11})}
${T(30,268,'Chấn thương',{fs:11.5,fw:700})}</g>
${card(590,60,280,110,'Ebb – "sốc"',['Giảm chuyển hóa, giảm tiêu','thụ O₂, giảm tưới máu','→ hồi sức'],'#1f618d')}
${card(590,180,280,140,'Flow – tăng dị hóa',['Catecholamin, cortisol,','glucagon ↑ → tăng đường máu,','kháng insulin, phân giải protein','(cân bằng nitơ âm), sốt'],'#922b21')}
${card(590,330,280,90,'Ứng dụng',['Kiểm soát đường huyết, dinh','dưỡng sớm qua đường ruột'],'#1e8449')}`,
'Sau chấn thương, pha Ebb (24–48 giờ) giảm chuyển hóa; pha Flow tăng dị hóa do hormon stress (tăng đường máu, phân giải protein); cuối cùng là pha đồng hóa phục hồi.');

M('mods','Hội chứng suy đa tạng (MODS)',[
['Tác nhân khởi phát','Nhiễm khuẩn, chấn thương, viêm tụy, bỏng','#c0392b'],['Viêm toàn thân','Cytokin, bổ thể, bạch cầu','#d35400'],['Rối loạn vi tuần hoàn','Nội mô, vi huyết khối','#8e44ad'],['Thiếu O₂ tế bào','Rối loạn ty thể','#8e44ad'],
['Phổi: ARDS','PaO₂/FiO₂ ↓','#2471a3'],['Thận: AKI','Creatinin ↑, thiểu niệu','#2471a3'],['Gan – đông máu','Bilirubin ↑, tiểu cầu ↓','#2471a3'],['Tim mạch – thần kinh','Tụt HA, GCS ↓','#1f2a2e']],
[['Đánh giá – thang SOFA',['6 cơ quan: hô hấp, đông máu, gan,','tim mạch, thần kinh, thận (0–4 điểm)','Tử vong tăng theo số cơ quan suy'],'#0f5c5a'],['Nguyên tắc',['Kiểm soát nguồn bệnh','Hỗ trợ cơ quan: thở máy bảo vệ phổi,','lọc máu, vận mạch; dinh dưỡng'],'#c0392b']],
'Suy đa tạng là hậu quả của phản ứng viêm toàn thân và rối loạn vi tuần hoàn, dẫn đến thiếu oxy tế bào và suy lần lượt các cơ quan; đánh giá bằng thang SOFA.');

/* ===== SINH LÝ ===== */
M('huyetap','Điều hòa huyết áp: HA = Cung lượng tim × Sức cản ngoại vi',[
['HA giảm','Ví dụ mất máu','#c0392b'],['Thụ thể áp lực','Xoang cảnh, quai ĐMC','#d35400'],['Giao cảm ↑','Nhịp ↑, co bóp ↑, co mạch','#d35400'],['Thận: renin ↑','Giảm tưới máu tiểu ĐM vào','#8e44ad'],
['Angiotensin II','Co mạch mạnh','#8e44ad'],['Aldosteron','Giữ Na⁺, nước, thải K⁺','#2471a3'],['ADH','Giữ nước, co mạch','#2471a3'],['HA trở về bình thường','Phản hồi âm','#0f5c5a']],
[['Điều hòa nhanh (giây)',['Phản xạ áp lực – thần kinh tự chủ'],'#d35400'],['Trung hạn (phút – giờ)',['Hệ RAA, ADH'],'#8e44ad'],['Dài hạn (ngày)',['Thận: cân bằng muối – nước','(natri niệu do áp lực), ANP'],'#2471a3'],['Đích thuốc hạ áp',['ƯCMC/ƯCTT, chẹn beta, lợi tiểu,','chẹn kênh calci (giãn mạch)'],'#0f5c5a']],
'Huyết áp bằng cung lượng tim nhân sức cản ngoại vi. Khi huyết áp giảm, phản xạ áp lực (nhanh), hệ renin – angiotensin – aldosteron và ADH (trung hạn) và thận (dài hạn) phối hợp đưa huyết áp trở lại.');

X('acidbase',440,`${H('Tiếp cận khí máu – 5 bước')}
${[['1','pH','<7,35 toan · >7,45 kiềm','#0f5c5a'],['2','Rối loạn nguyên phát','PaCO₂ cùng chiều pH → chuyển hóa (HCO₃⁻); ngược chiều → hô hấp','#2471a3'],['3','Bù trừ có phù hợp?','Toan CH: PaCO₂ dự kiến = 1,5×HCO₃⁻ + 8 ± 2 (Winter) · Kiềm CH: PaCO₂ ↑ 0,7 mỗi 1 HCO₃⁻','#8e44ad'],['4','Khoảng trống anion','AG = Na⁺ − (Cl⁻ + HCO₃⁻); bình thường 8–12; hiệu chỉnh: + 2,5 × (4 − albumin g/dL)','#d35400'],['5','Delta gap (nếu AG tăng)','ΔAG/ΔHCO₃⁻ <1 → kèm toan AG bình thường · >2 → kèm kiềm chuyển hóa','#c0392b']].map((r,i)=>`<g transform="translate(30 ${56+i*52})"><rect width="840" height="44" rx="10" fill="#fff" stroke="#d7e2e0"/><circle cx="24" cy="22" r="14" fill="${r[3]}"/>${T(24,27,r[0],{fs:13,fw:700,c:'#fff',a:'middle'})}${T(48,27,r[1],{fs:13,fw:700,c:r[3]})}${T(240,27,r[2],{fs:11.5})}</g>`).join('')}
${card(30,330,410,110,'Toan chuyển hóa AG TĂNG – "MUDPILES"',['Methanol, Ure (suy thận), DKA, Paraldehyd/','Propylen glycol, INH/sắt, Lactat, Ethylen','glycol, Salicylat'],'#c0392b')}
${card(460,330,410,110,'Toan AG bình thường (tăng Cl⁻)',['Tiêu chảy, toan ống thận, truyền nhiều','NaCl 0,9%, thuốc ức chế CA','Kiềm CH: nôn, lợi tiểu, cường aldosteron'],'#2471a3')}`,
'Năm bước đọc khí máu: pH, rối loạn nguyên phát, kiểm tra bù trừ (công thức Winter), khoảng trống anion có hiệu chỉnh albumin, và delta gap để phát hiện rối loạn phối hợp.');

X('frank',430,`${H('Định luật Frank–Starling và các yếu tố quyết định cung lượng tim')}
<g transform="translate(60 60)">${axes(0,300,420,280,'Tiền gánh (thể tích cuối tâm trương)','Thể tích nhát bóp')}
<path d="M10 290 Q120 120 250 80 Q340 60 410 58" fill="none" stroke="#0f5c5a" stroke-width="3"/>
<path d="M10 295 Q140 200 260 165 Q340 150 410 150" fill="none" stroke="#c0392b" stroke-width="3"/>
<path d="M10 285 Q100 70 230 40 Q330 25 410 22" fill="none" stroke="#2471a3" stroke-width="2.5" stroke-dasharray="6 4"/>
${T(300,50,'Bình thường',{fs:12,fw:700,c:'#0f5c5a'})}${T(300,142,'Suy tim (co bóp ↓)',{fs:12,fw:700,c:'#c0392b'})}${T(250,16,'Inotrop dương',{fs:12,fw:700,c:'#2471a3'})}
<circle cx="120" cy="190" r="6" fill="#c0392b"/>${T(130,210,'Vùng đáp ứng dịch',{fs:11.5})}
<circle cx="360" cy="152" r="6" fill="#c0392b"/>${T(300,182,'Phần phẳng: thêm dịch',{fs:11.5})}${T(300,198,'→ chỉ gây sung huyết',{fs:11.5})}</g>
${card(540,60,330,170,'CO = Tần số tim × Thể tích nhát bóp',['Thể tích nhát bóp phụ thuộc:','• Tiền gánh (độ căng sợi cơ cuối','  tâm trương)','• Sức co bóp (inotrop)','• Hậu gánh (sức cản tống máu)'],'#0f5c5a')}
${card(540,240,330,190,'Ứng dụng',['• Test nâng chân thụ động: thể tích','  nhát bóp tăng >10% → đáp ứng dịch','• Suy tim: đường cong dẹt – lợi tiểu','  giảm sung huyết mà ít giảm CO','• Giảm hậu gánh (giãn mạch) và tăng','  co bóp dịch đường cong lên trên'],'#c0392b')}`,
'Đường cong Frank–Starling: tăng tiền gánh làm tăng thể tích nhát bóp đến một ngưỡng; ở tim suy đường cong dẹt, thêm dịch chủ yếu gây sung huyết. Thuốc tăng co bóp dịch đường cong lên trên.');

M('dongmau','Sinh lý cầm máu – từ tiểu cầu đến cục máu fibrin',[
['Tổn thương mạch','Co mạch tức thì','#c0392b'],['Tiểu cầu bám dính','Qua vWF – GPIb','#d35400'],['Hoạt hóa – kết tập','ADP, TXA₂; GPIIb/IIIa','#d35400'],['Nút tiểu cầu','Cầm máu kỳ đầu','#7d6608'],
['Yếu tố mô + VIIa','Con đường ngoại sinh (PT)','#8e44ad'],['Khuếch đại','VIII, IX, XI (nội sinh – aPTT)','#8e44ad'],['Xa + Va → thrombin','Fibrinogen → fibrin','#2471a3'],['Cục máu ổn định','XIIIa liên kết chéo','#0f5c5a']],
[['Đích thuốc',['Aspirin: COX → TXA₂','Clopidogrel/ticagrelor: P2Y12','Warfarin: II, VII, IX, X (vitamin K)','Heparin: AT-III; DOAC: Xa / IIa'],'#c0392b'],['Chống đông tự nhiên',['Antithrombin, protein C – S','Tiêu sợi huyết: plasmin → D-dimer','Thiếu → huyết khối (thrombophilia)'],'#0f5c5a'],['Xét nghiệm',['PT/INR: VII (ngoại sinh), chung','aPTT: VIII, IX, XI, XII (nội sinh)','Tiểu cầu, fibrinogen, D-dimer'],'#2471a3']],
'Cầm máu kỳ đầu tạo nút tiểu cầu (bám dính qua vWF, kết tập qua GPIIb/IIIa); cầm máu kỳ hai tạo thrombin và fibrin qua dòng thác đông máu. Kèm đích tác dụng của các thuốc chống huyết khối.');

X('natri',440,`${H('Tiếp cận hạ natri máu theo áp lực thẩm thấu và thể tích')}
<g transform="translate(30 56)">
<rect x="300" y="0" width="240" height="44" rx="22" fill="#0f5c5a"/>${T(420,27,'Na⁺ <135 mmol/L',{fs:14,fw:700,c:'#fff',a:'middle'})}
${[['ALTT máu bình thường / tăng','Tăng đường huyết, mannitol,','tăng lipid / protein (giả)',0,'#7d6608'],['ALTT máu THẤP <275','→ thật sự hạ Na nhược trương','Đánh giá thể tích dịch',290,'#2471a3'],['Na niệu & ALTT niệu','ALTT niệu <100: uống nhiều nước,','ăn ít muối (bia)',580,'#8e44ad']].map(r=>`<path d="M420 46 L${r[3]+130} 80" stroke="#7a8a88" stroke-width="2" marker-end="url(#ah)"/><g transform="translate(${r[3]} 84)"><rect width="260" height="80" rx="12" fill="#fff" stroke="${r[4]}" stroke-width="2"/>${T(12,24,r[0],{fs:12.5,fw:700,c:r[4]})}${T(12,44,r[1],{fs:11.5})}${T(12,62,r[2],{fs:11.5})}</g>`).join('')}
${[['Giảm thể tích','Na niệu <20: mất ngoài thận','Na niệu >20: lợi tiểu thiazid,','suy thượng thận','#c0392b'],['Đẳng tích','SIADH (Na niệu >30, ALTT','niệu >100), suy giáp, suy','thượng thận thứ phát','#2471a3'],['Tăng thể tích','Suy tim, xơ gan, thận hư,','suy thận','→ hạn chế nước','#1e8449']].map((r,i)=>`<path d="M420 166 L${i*290+130} 196" stroke="#7a8a88" stroke-width="2" marker-end="url(#ah)"/><g transform="translate(${i*290} 200)"><rect width="260" height="96" rx="12" fill="#fff" stroke="${r[4]}" stroke-width="2"/>${T(12,24,r[0],{fs:12.5,fw:700,c:r[4]})}${T(12,44,r[1],{fs:11.5})}${T(12,62,r[2],{fs:11.5})}${T(12,80,r[3],{fs:11.5})}</g>`).join('')}
${card(0,310,840,74,'⚠ Tốc độ điều chỉnh: tăng Na ≤8–10 mmol/L/24 giờ (nguy cơ cao: ≤8) để tránh hủy myelin cầu não',['Có triệu chứng nặng (co giật, hôn mê): NaCl 3% 150 ml TM trong 20 phút, lặp lại đến khi Na tăng 4–6 mmol/L'],'#c0392b')}</g>`,
'Tiếp cận hạ natri máu: kiểm tra áp lực thẩm thấu máu, đánh giá thể tích dịch và natri niệu (giảm thể tích, đẳng tích như SIADH, tăng thể tích). Không tăng natri quá 8–10 mmol/L trong 24 giờ.');

X('traodoikhi',430,`${H('Đường cong phân ly oxy – hemoglobin')}
<g transform="translate(70 60)">${axes(0,300,420,280,'PaO₂ (mmHg)','SaO₂ (%)')}
${[20,40,60,80].map(p=>`<line x1="${p*4}" y1="300" x2="${p*4}" y2="306" stroke="#5a6b69"/>${T(p*4,322,String(p),{fs:11,a:'middle'})}`).join('')}
${[50,75,90,100].map(s=>`${T(-8,300-s*2.6+4,String(s),{fs:11,a:'end'})}`).join('')}
${(()=>{const f=(p,p50)=>100*Math.pow(p,2.7)/(Math.pow(p,2.7)+Math.pow(p50,2.7));const mk=(p50,c,d)=>`<path d="${Array.from({length:106},(_,i)=>`${i?'L':'M'}${i*4} ${(300-f(i,p50)*2.6).toFixed(1)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${d?2.2:3}" ${d?'stroke-dasharray="6 4"':''}/>`;return mk(26.7,'#0f5c5a')+mk(20,'#2471a3',1)+mk(34,'#c0392b',1)})()}
<line x1="240" y1="300" x2="240" y2="66" stroke="#9aa9a7" stroke-dasharray="3 3"/><line x1="0" y1="66" x2="240" y2="66" stroke="#9aa9a7" stroke-dasharray="3 3"/>
<circle cx="240" cy="66" r="5" fill="#0f5c5a"/>${T(248,86,'PaO₂ 60 ≈ SaO₂ 90%',{fs:11.5,fw:700})}
<circle cx="107" cy="170" r="5" fill="#0f5c5a"/>${T(116,180,'P50 = 26,7',{fs:11.5,fw:700})}
${T(46,108,'Lệch trái',{fs:12,fw:700,c:'#2471a3'})}${T(250,170,'Lệch phải',{fs:12,fw:700,c:'#c0392b'})}</g>
${card(540,60,330,170,'Lệch PHẢI (nhả O₂ cho mô)',['• Toan (pH ↓ – hiệu ứng Bohr)','• PaCO₂ ↑, nhiệt độ ↑','• 2,3-DPG ↑ (thiếu máu mạn, độ cao)','• Gắng sức'],'#c0392b')}
${card(540,240,330,190,'Lệch TRÁI (giữ O₂)',['• Kiềm, hạ thân nhiệt, 2,3-DPG ↓','• CO (carboxyHb), HbF, methemoglobin','Ý nghĩa: dưới PaO₂ 60 mmHg đường','cong dốc – SaO₂ giảm nhanh; SpO₂','bình thường không loại trừ ngộ độc CO'],'#2471a3')}`,
'Đường cong phân ly oxy hình chữ S: trên PaO₂ 60 mmHg đường cong phẳng (SaO₂ ≥90%), dưới mức này SaO₂ giảm nhanh. Toan, tăng CO₂, sốt, 2,3-DPG làm lệch phải; kiềm, CO, HbF làm lệch trái.');

M('locct','Lọc cầu thận và chức năng các đoạn ống thận',[
['Cầu thận','Lọc ~180 L/ngày; MLCT ~120 ml/ph','#0f5c5a'],['Ống lượn gần','Hấp thu 65% Na, glucose, HCO₃⁻','#2471a3'],['Quai Henle nhánh lên','NKCC2 – đích lợi tiểu quai','#8e44ad'],['Ống lượn xa','NCC – đích thiazid','#d35400'],
['Ống góp','ENaC – aldosteron; ADH – kênh nước','#c0392b'],['Nước tiểu','1–2 L/ngày','#1f2a2e']],
[['Tự điều hòa MLCT',['Tiểu ĐM vào giãn (prostaglandin)','Tiểu ĐM ra co (angiotensin II)','NSAID + ƯCMC + lợi tiểu = "bộ ba','nguy hiểm" gây suy thận cấp'],'#c0392b'],['Đánh giá',['Creatinin (muộn), eGFR CKD-EPI','Cystatin C; albumin niệu','FENa <1%: trước thận'],'#0f5c5a'],['Đích lợi tiểu',['Gần: acetazolamid; SGLT2i','Henle: furosemid','Xa: thiazid; góp: spironolacton'],'#2471a3']],
'Cầu thận lọc huyết tương; ống lượn gần tái hấp thu phần lớn, quai Henle tạo gradient cô đặc, ống lượn xa và ống góp tinh chỉnh dưới tác dụng aldosteron và ADH. Mỗi đoạn là đích của một nhóm lợi tiểu.',3);

M('duoidoiyen','Trục dưới đồi – tuyến yên – tuyến đích (phản hồi âm)',[
['Dưới đồi','TRH, CRH, GnRH, GHRH','#0f5c5a'],['Tuyến yên trước','TSH, ACTH, LH/FSH, GH, PRL','#2471a3'],['Tuyến đích','Giáp, thượng thận, sinh dục','#8e44ad'],['Hormon ngoại vi','T4, cortisol, testosteron','#d35400'],
['Phản hồi âm','Ức chế dưới đồi + tuyến yên','#c0392b']],
[['Đọc xét nghiệm',['Nguyên phát (tại tuyến đích):','hormon đích ↓, hormon yên ↑','Thứ phát (tuyến yên): cả hai ↓'],'#0f5c5a'],['Tuyến yên sau',['ADH: giữ nước (đái tháo nhạt khi thiếu)','Oxytocin: co tử cung, tiết sữa'],'#2471a3'],['Ngoại lệ – prolactin',['Dopamin ức chế PRL','Cắt cuống tuyến yên → PRL TĂNG','Thuốc chống loạn thần → PRL ↑'],'#c0392b']],
'Dưới đồi tiết hormon giải phóng kích thích tuyến yên trước, tuyến yên kích thích tuyến đích; hormon ngoại vi phản hồi âm lên cả hai tầng. Sự kết hợp hormon yên và hormon đích phân biệt suy nguyên phát với thứ phát.',5);

M('thuongthansl','Tuyến thượng thận – các lớp và hormon',[
['Lớp cầu','Aldosteron (RAA, K⁺)','#2471a3'],['Lớp bó','Cortisol (ACTH)','#d35400'],['Lớp lưới','Androgen (DHEA)','#8e44ad'],['Tủy','Adrenalin, noradrenalin','#c0392b']],
[['Thừa',['Cường aldosteron: THA + hạ K','Cushing: béo trung tâm, rạn đỏ tím','U tủy thượng thận: cơn THA, vã mồ hôi,','hồi hộp, đau đầu'],'#c0392b'],['Thiếu',['Addison: mệt, tụt HA, hạ Na, tăng K,','sạm da','Suy thứ phát (dừng corticoid): không','tăng K, không sạm da'],'#2471a3'],['Cơn suy thượng thận cấp',['Sốc, đau bụng, hạ Na','Hydrocortison 100 mg TM ngay','Không chờ xét nghiệm'],'#922b21']],
'Ba lớp vỏ thượng thận tiết aldosteron, cortisol, androgen; tủy tiết catecholamin. Kèm các hội chứng thừa và thiếu hormon tương ứng.');

M('tuyengiapsl','Tuyến giáp – tổng hợp và điều hòa hormon',[
['Bắt giữ iod','Kênh NIS','#0f5c5a'],['Oxy hóa – gắn iod','TPO (đích kháng giáp)','#2471a3'],['Ghép đôi','T4 (chủ yếu), T3','#8e44ad'],['Ngoại vi','T4 → T3 (deiodinase)','#d35400'],
['Tác dụng','Chuyển hóa ↑, nhịp tim ↑','#c0392b'],['Phản hồi âm','T4/T3 ↑ ức chế TSH','#1f2a2e']],
[['Đọc xét nghiệm',['TSH ↓, FT4 ↑: cường giáp nguyên phát','TSH ↑, FT4 ↓: suy giáp nguyên phát','TSH ↑, FT4 bình thường: suy giáp dưới','lâm sàng'],'#0f5c5a'],['Thuốc',['Methimazol, PTU: ức chế TPO','PTU, chẹn beta, corticoid: giảm','chuyển T4 → T3 (bão giáp)','Iod liều cao: ức chế giải phóng'],'#2471a3'],['Bệnh nặng',['Hội chứng T3 thấp (euthyroid sick)','Không điều trị; xét nghiệm lại khi','hồi phục'],'#8e44ad']],
'Tuyến giáp bắt giữ iod, oxy hóa và gắn iod nhờ TPO để tạo T4 và T3; T4 chuyển thành T3 ở ngoại vi. TSH là xét nghiệm sàng lọc tốt nhất vì nhạy với phản hồi âm.');

M('tieuhoasl','Tiêu hóa – hấp thu dọc ống tiêu hóa',[
['Miệng – dạ dày','Amylase, pepsin, HCl, yếu tố nội','#0f5c5a'],['Tá tràng','Sắt, calci, folat; dịch tụy + mật','#2471a3'],['Hỗng tràng','Phần lớn glucid, protein, lipid','#8e44ad'],['Hồi tràng cuối','Vitamin B12, muối mật','#d35400'],
['Đại tràng','Nước, điện giải; acid béo chuỗi ngắn','#c0392b']],
[['Ứng dụng',['Cắt dạ dày → thiếu B12 (mất yếu tố nội),','thiếu sắt','Cắt hồi tràng / Crohn → thiếu B12,','tiêu chảy muối mật, sỏi mật'],'#c0392b'],['Kém hấp thu',['Celiac: tá tràng – hỗng tràng (thiếu sắt)','Suy tụy ngoại tiết: phân mỡ, thiếu','vitamin A, D, E, K'],'#0f5c5a']],
'Mỗi đoạn ống tiêu hóa hấp thu những chất khác nhau: sắt, calci và folat ở tá tràng; phần lớn chất dinh dưỡng ở hỗng tràng; vitamin B12 và muối mật ở hồi tràng cuối; nước ở đại tràng.');

X('diensinhlytim',430,`${H('Điện thế hoạt động tế bào cơ tim và tương ứng ECG')}
<g transform="translate(60 60)">${axes(0,250,420,230,'Thời gian','mV')}
<path d="M0 220 L50 220 L58 40 L70 60 Q120 70 200 90 Q240 110 260 200 L280 220 L420 220" fill="none" stroke="#c0392b" stroke-width="3"/>
${[['0',56,30,'Na⁺ vào nhanh'],['1',72,52,'K⁺ ra (ngắn)'],['2',140,64,'Bình nguyên: Ca²⁺ vào'],['3',262,150,'K⁺ ra – tái cực'],['4',340,212,'Nghỉ (−90 mV)']].map(r=>`<circle cx="${r[1]}" cy="${r[2]}" r="11" fill="#0f5c5a"/>${T(r[1],r[2]+4,r[0],{fs:11.5,fw:700,c:'#fff',a:'middle'})}`).join('')}
<g transform="translate(0 270)"><path d="M0 30 L40 30 Q46 22 52 30 L60 30 l4 -30 l6 38 l4 -8 L120 30 Q170 4 220 30 L420 30" fill="none" stroke="#1f2a2e" stroke-width="2"/>${T(56,54,'QRS ≈ pha 0',{fs:11})}${T(150,54,'ST ≈ pha 2; T ≈ pha 3',{fs:11})}</g></g>
${card(540,60,330,200,'Các pha',['0: Na⁺ vào nhanh – khử cực','1: tái cực sớm (K⁺ ra)','2: bình nguyên – Ca²⁺ vào cân bằng K⁺','3: tái cực (K⁺ ra)','4: điện thế nghỉ; ở nút xoang pha 4','   tự khử cực chậm (dòng If)'],'#0f5c5a')}
${card(540,270,330,160,'Đích thuốc chống loạn nhịp',['I: chẹn Na⁺ (pha 0) – flecainid','II: chẹn beta (pha 4 nút xoang)','III: chẹn K⁺ (pha 3) – amiodaron','   → QT dài','IV: chẹn Ca²⁺ – verapamil, diltiazem'],'#c0392b')}`,
'Điện thế hoạt động cơ tim gồm 5 pha (0–4) do dòng Na⁺, Ca²⁺ và K⁺; pha 0 tương ứng QRS, pha 2 tương ứng ST, pha 3 tương ứng sóng T. Mỗi nhóm thuốc chống loạn nhịp (Vaughan Williams) tác động vào một pha.');

M('sinhlythai','Thay đổi sinh lý khi mang thai',[
['Tim mạch','Thể tích máu ↑ 40–50%, CO ↑','#c0392b'],['Huyết học','Thiếu máu sinh lý; tăng đông','#8e44ad'],['Hô hấp','Thông khí ↑; PaCO₂ ~30 (kiềm HH)','#2471a3'],['Thận','MLCT ↑ 50%; creatinin ↓','#0f5c5a'],
['Tiêu hóa','Trào ngược, táo bón','#d35400'],['Nội tiết','hCG, kháng insulin nửa sau thai kỳ','#7d6608']],
[['Hệ quả lâm sàng',['Creatinin 80 µmol/L là BẤT THƯỜNG ở thai','PaCO₂ 40 mmHg = suy hô hấp sắp tới','Nằm ngửa → hạ HA do chèn TM chủ dưới','→ nghiêng trái / đẩy tử cung sang trái'],'#c0392b'],['Nguy cơ',['Huyết khối TM tăng 5 lần (hậu sản cao nhất)','Đái tháo đường thai kỳ (24–28 tuần)','Dạ dày chậm rỗng → hít sặc khi gây mê'],'#0f5c5a']],
'Các thay đổi sinh lý khi mang thai về tim mạch, huyết học, hô hấp, thận, tiêu hóa và nội tiết, kèm hệ quả khi diễn giải xét nghiệm và xử trí cấp cứu ở phụ nữ có thai.');

M('chuyentiepss','Tuần hoàn chuyển tiếp ở trẻ sơ sinh',[
['Thai nhi','Phổi xẹp, sức cản phổi cao','#8e44ad'],['Shunt thai','Ống TM, lỗ bầu dục, ống ĐM','#8e44ad'],['Nhịp thở đầu tiên','Phổi nở, sức cản phổi ↓','#2471a3'],['Kẹp rốn','Sức cản hệ thống ↑','#2471a3'],
['Đóng lỗ bầu dục','Áp lực nhĩ trái > phải','#0f5c5a'],['Đóng ống ĐM','PaO₂ ↑, PGE₂ ↓ (24–72 giờ)','#0f5c5a']],
[['Bất thường',['Tăng áp phổi tồn tại (PPHN): shunt phải','→ trái, SpO₂ trước – sau ống chênh >3%','Tim bẩm sinh phụ thuộc ống ĐM: truyền','PGE₁ giữ ống mở'],'#c0392b'],['Thích nghi khác',['Điều nhiệt: dễ hạ thân nhiệt (mỡ nâu)','Hạ đường huyết sau sinh','Vàng da sinh lý (ngày 2–7)'],'#0f5c5a']],
'Lúc sinh, phổi nở làm sức cản phổi giảm, kẹp rốn làm sức cản hệ thống tăng; lỗ bầu dục và ống động mạch đóng lại. Tồn tại tăng áp phổi hoặc tim bẩm sinh phụ thuộc ống động mạch làm chuyển tiếp thất bại.');
})();
