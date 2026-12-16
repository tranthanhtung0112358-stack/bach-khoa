/* Hình minh họa đợt 4 */
(function(){
const {W,NUM}=window.YK_SVG;
const BG='<rect width="100%" height="100%" fill="#fbfaf7"/>';
const box=(x,y,w,h,fill,stroke,title,sub,tc)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}"/><text x="${w/2}" y="${sub?24:h/2+5}" text-anchor="middle" font-size="14.5" font-weight="700" fill="${tc||'#1f2a2e'}">${title}</text>${(sub||[]).map((t,i)=>`<text x="${w/2}" y="${44+i*17}" text-anchor="middle" font-size="12.5" fill="${tc||'#3a4a48'}">${t}</text>`).join('')}</g>`;
const arr=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#5a6b69" stroke-width="2.5" marker-end="url(#ah)"/>`;
Object.assign(window.YK_FIG,{

/* ---------- PHẢN VỆ ---------- */
phanve:[W('900 560',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Vị trí tiêm adrenalin</text>
<path d="M90 70 L170 70 Q186 72 186 100 L190 480 L150 480 L140 200 L120 480 L80 480 L84 100 Q84 72 90 70Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M84 70 L190 70 L192 150 L82 150Z" fill="url(#gown)" stroke="#5b87ad"/>
<ellipse cx="172" cy="250" rx="16" ry="44" fill="#e5372a" opacity=".35"/>
<circle cx="172" cy="250" r="7" fill="#c0392b" stroke="#fff" stroke-width="2"/>
<path d="M260 210 L186 246" stroke="#5b6770" stroke-width="7" stroke-linecap="round"/><rect x="250" y="196" width="60" height="22" rx="6" fill="#f5c84a" stroke="#9a7b1f" transform="rotate(-26 250 196)"/>
<g font-size="13" fill="#1f2a2e"><text x="40" y="510" font-weight="700">Mặt trước ngoài đùi</text><text x="40" y="528">Tiêm bắp, xuyên qua quần áo được</text><text x="40" y="546" fill="#4a5a58">Hấp thu nhanh hơn tiêm cánh tay, dưới da</text></g>
<line x1="330" y1="40" x2="330" y2="540" stroke="#dfe3df" stroke-width="2"/>
<text x="360" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Trình tự xử trí</text>
${box(360,52,500,58,'#fde6dd','#f0a58a','Nghi phản vệ: da – niêm + hô hấp / tụt HA / tiêu hóa nặng',['hoặc tụt HA – co thắt phế quản ngay sau dị nguyên'],'#7a2a14')}
${arr(610,112,610,132)}
${box(360,134,500,74,'#c0392b','#8e2229','ADRENALIN TIÊM BẮP NGAY',['0,01 mg/kg – người lớn 0,5 mg, trẻ em tối đa 0,3 mg','Nhắc lại mỗi 5 phút'],'#ffffff')}
${arr(610,210,610,230)}
${box(360,232,240,92,'#e3e8fb','#9aa8ea','Nằm ngửa, nâng chân',['Không để ngồi/đứng dậy','Khó thở: nửa ngồi','Có thai: nghiêng trái'],'#26306e')}
${box(620,232,240,92,'#e6f6ef','#8fd3b5','Oxy + dịch nhanh',['NaCl 0,9% 1–2 L (người lớn)','20 mL/kg (trẻ em)','Gọi hỗ trợ'],'#0b5a40')}
${arr(610,326,610,346)}
${box(360,348,500,74,'#fdf4dc','#e6c36a','Không đáp ứng sau 2–3 liều tiêm bắp',['Truyền adrenalin TM 0,1 µg/kg/phút, chỉnh theo HA','Dùng chẹn beta: thêm glucagon TM'],'#5a3f00')}
${arr(610,424,610,444)}
${box(360,446,500,74,'#eef1f0','#b9c6c4','Hỗ trợ – không thay adrenalin',['Kháng histamin, corticoid, salbutamol khí dung','Theo dõi ≥6–12 giờ (phản ứng hai pha)'],'#3a4a48')}`),'Xử trí sốc phản vệ: adrenalin tiêm bắp mặt trước ngoài đùi là bước đầu tiên và quan trọng nhất.'],

/* ---------- RẮN CẮN ---------- */
ranthankinh:[W('900 560',`${BG}
${[0,1].map(i=>{const o=i*450;const N=i===0;return `<g transform="translate(${o} 0)">
<text x="30" y="34" font-size="18" font-weight="700" fill="${N?'#7a3fb0':'#b23a14'}">${N?'Rắn độc thần kinh':'Rắn độc máu (rắn lục)'}</text>
<text x="30" y="54" font-size="13" fill="#4a5a58">${N?'Hổ mang, hổ chúa, cạp nia, rắn biển':'Lục tre, chàm quạp, lục núi'}</text>
${N?`<path d="M60 150 C100 110 160 110 190 140 C220 170 260 170 300 140 C330 116 370 120 390 150" stroke="#2a2a2a" stroke-width="26" fill="none" stroke-linecap="round"/>
${[80,130,180,230,280,330,375].map(x=>`<path d="M${x} ${x%100<50?128:140} l0 22" stroke="#f2f2f2" stroke-width="9" opacity=".9"/>`).join('')}
<ellipse cx="398" cy="150" rx="22" ry="15" fill="#2a2a2a"/><circle cx="406" cy="145" r="3" fill="#fff"/>`:`<path d="M60 150 C100 110 160 110 190 140 C220 170 260 170 300 140 C330 116 360 120 376 146" stroke="#3f9b4a" stroke-width="26" fill="none" stroke-linecap="round"/>
<path d="M368 132 L410 150 L368 168 Z" fill="#3f9b4a"/><circle cx="392" cy="146" r="3.5" fill="#f5c84a"/><path d="M60 150 C100 110 160 110 190 140" stroke="#c0392b" stroke-width="5" fill="none" opacity=".6"/>`}
<g transform="translate(30 200)">
<text font-size="15" font-weight="700" fill="#1f2a2e">Tại chỗ</text>
<text y="22" font-size="13.5" fill="#3a4a48">${N?'Cạp nia: gần như không đau, không sưng':'Đau dữ dội, sưng nề lan nhanh lên gốc chi'}</text>
<text y="40" font-size="13.5" fill="#3a4a48">${N?'Hổ mang: sưng đau, hoại tử tiến triển':'Bọng nước xuất huyết, bầm tím, hoại tử'}</text>
<text y="74" font-size="15" font-weight="700" fill="#1f2a2e">Toàn thân</text>
<text y="96" font-size="13.5" fill="#3a4a48">${N?'Sụp mi → nhìn đôi → nuốt khó, nói khó':'Rối loạn đông máu: chảy máu chân răng,'}</text>
<text y="114" font-size="13.5" fill="#3a4a48">${N?'→ yếu cổ, chi → liệt cơ hô hấp':'tiểu máu, xuất huyết tiêu hóa, xuất huyết não'}</text>
<text y="148" font-size="15" font-weight="700" fill="#1f2a2e">Theo dõi</text>
<text y="170" font-size="13.5" fill="#3a4a48">${N?'Sụp mi, dung tích sống, SpO₂ – ít nhất 24 giờ':'20WBCT mỗi 6 giờ, chu vi chi, tiểu cầu'}</text>
<text y="204" font-size="15" font-weight="700" fill="#1f2a2e">Cứu sống</text>
<text y="226" font-size="13.5" fill="#3a4a48">${N?'Thở máy kịp thời + huyết thanh đặc hiệu':'Huyết thanh kháng nọc rắn lục đặc hiệu'}</text>
<text y="244" font-size="13.5" fill="#3a4a48">${N?'Băng ép bất động (cạp nia, rắn biển)':'KHÔNG băng ép, không garo'}</text>
</g></g>`}).join('')}
<line x1="450" y1="20" x2="450" y2="470" stroke="#dfe3df" stroke-width="2"/>
<g transform="translate(30 482)"><rect width="840" height="62" rx="12" fill="#fde6dd" stroke="#f0a58a"/>
<text x="16" y="25" font-size="14.5" font-weight="700" fill="#b23a14">Không làm: rạch, hút nọc, garo thắt chặt, đắp lá/thuốc lá, chườm đá, chích điện</text>
<text x="16" y="47" font-size="13" fill="#5a2a1a">Nên làm: trấn an, bất động chi bằng nẹp, tháo nhẫn vòng, chuyển ngay đến nơi có huyết thanh và máy thở</text></g>`),'So sánh hai nhóm rắn độc thường gặp ở Việt Nam và các việc nên/không nên làm khi sơ cứu.'],

/* ---------- PHOSPHO HỮU CƠ ---------- */
photpho:[W('900 540',`${BG}
<text x="24" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Hội chứng cường cholinergic</text>
<circle cx="200" cy="110" r="44" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M156 102 C152 60 248 56 244 102 C226 84 176 84 156 102Z" fill="#3a2a22"/>
<circle cx="184" cy="110" r="7" fill="#fff" stroke="#8a6a52"/><circle cx="184" cy="110" r="1.6" fill="#111"/>
<circle cx="216" cy="110" r="7" fill="#fff" stroke="#8a6a52"/><circle cx="216" cy="110" r="1.6" fill="#111"/>
<path d="M186 136 Q200 144 214 136" stroke="#a25a4a" stroke-width="3" fill="none"/>
<path d="M200 142 q-3 10 0 16 q3 -6 0 -16Z M178 120 q-3 8 0 12 q3 -4 0 -12Z" fill="#7cc4ea"/>
<path d="M140 160 L260 160 Q290 170 286 230 L276 380 L124 380 L114 230 Q110 170 140 160Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M160 200 C150 240 160 280 190 290 M240 200 C250 240 240 280 210 290" stroke="#e79aa1" stroke-width="16" fill="none" opacity=".7"/>
${[[170,226],[182,252],[228,230],[218,256]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#3b8fc0" opacity=".7"/>`).join('')}
<path d="M200 300 q16 10 0 20 q-16 10 0 20" stroke="#a87a4a" stroke-width="5" fill="none"/>
${[[130,200],[270,210],[140,330],[262,320]].map(p=>`<path d="M${p[0]-8} ${p[1]} l5 -6 l5 6 l5 -6" stroke="#c0392b" stroke-width="2" fill="none"/>`).join('')}
${NUM(140,104,1,'#3b4fb8')}${NUM(260,240,2,'#3b4fb8')}${NUM(146,340,3,'#c0392b')}
<g transform="translate(330 70)">
<g><rect x="-10" y="-22" width="270" height="214" rx="12" fill="#e3e8fb" stroke="#9aa8ea"/>
<text font-size="15" font-weight="700" fill="#26306e">Muscarin (1, 2)</text>
<g font-size="13" fill="#26306e"><text y="24">• Co đồng tử nhỏ như đầu đinh ghim</text><text y="44">• Chảy nước dãi, nước mắt, mồ hôi</text><text y="64">• Tăng tiết đờm dãi phế quản</text><text y="84">• Co thắt phế quản – ran rít, ran ẩm</text><text y="104">• Nhịp chậm, tụt HA</text><text y="124">• Nôn, đau quặn, tiêu chảy</text><text y="144">• Tiểu không tự chủ</text><text y="170" font-weight="700">→ đáp ứng ATROPIN</text></g></g>
<g transform="translate(290 0)"><rect x="-10" y="-22" width="240" height="214" rx="12" fill="#fde6dd" stroke="#f0a58a"/>
<text font-size="15" font-weight="700" fill="#7a2a14">Nicotin (3)</text>
<g font-size="13" fill="#7a2a14"><text y="24">• Máy cơ, rung giật bó cơ</text><text y="44">• Yếu cơ, liệt</text><text y="64">• Liệt cơ hô hấp</text><text y="84">• Nhịp nhanh, THA</text><text y="118" font-weight="700">Trung ương</text><text y="138">• Lú lẫn, co giật, hôn mê</text><text y="170" font-weight="700">→ atropin không tác dụng</text></g></g>
</g>
<g transform="translate(330 316)"><rect x="-10" y="-22" width="530" height="188" rx="12" fill="#e6f6ef" stroke="#8fd3b5"/>
<text font-size="15.5" font-weight="700" fill="#0b5a40">Mục tiêu "thấm atropin" – gấp đôi liều mỗi 5 phút đến khi đạt</text>
<g font-size="14" fill="#0b5a40"><text y="30">✓ Phổi hết ran, đờm dãi khô</text><text y="56">✓ Nhịp tim &gt;80 lần/phút</text><text y="82">✓ HA tâm thu &gt;80 mmHg</text><text x="260" y="30">✓ Da – nách khô</text><text x="260" y="56">✓ Đồng tử không còn co nhỏ</text></g>
<text y="122" font-size="13" fill="#3a4a48">Theo dõi hội chứng trung gian (24–96 giờ): yếu cơ gấp cổ, cơ gốc chi, liệt hô hấp</text>
<text y="142" font-size="13" fill="#3a4a48">Tránh succinylcholin khi đặt nội khí quản (liệt kéo dài)</text></g>`),'Phân biệt triệu chứng muscarin và nicotin trong ngộ độc phospho hữu cơ, và các mục tiêu khi dùng atropin.']
});
window.YK_FIG.ranluc=window.YK_FIG.ranthankinh;
})();
