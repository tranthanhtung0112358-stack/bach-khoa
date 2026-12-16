/* Hình minh họa tự vẽ (SVG) – đợt 1. Mỗi hình: [svg, chú thích] */
(function(){
const NUM=(x,y,n,c)=>`<g><circle cx="${x}" cy="${y}" r="13" fill="${c||'#0f5c5a'}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${n}</text></g>`;
const DEFS=`<defs>
<linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c9a4"/><stop offset="1" stop-color="#d9a079"/></linearGradient>
<linearGradient id="skin2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9b58e"/><stop offset=".5" stop-color="#f6d2b1"/><stop offset="1" stop-color="#d79d74"/></linearGradient>
<linearGradient id="gown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cdea"/><stop offset="1" stop-color="#6f9fc8"/></linearGradient>
<linearGradient id="glove" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd3e8"/><stop offset="1" stop-color="#3f9fc0"/></linearGradient>
<linearGradient id="sleeve" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef3f6"/><stop offset="1" stop-color="#c7d3dc"/></linearGradient>
<radialGradient id="pain"><stop offset="0" stop-color="#e5372a" stop-opacity=".85"/><stop offset=".6" stop-color="#e5372a" stop-opacity=".35"/><stop offset="1" stop-color="#e5372a" stop-opacity="0"/></radialGradient>
<linearGradient id="heart" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e98a8a"/><stop offset="1" stop-color="#b8343a"/></linearGradient>
<linearGradient id="lung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c6c9"/><stop offset="1" stop-color="#e79aa1"/></linearGradient>
<linearGradient id="fluid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ee" stop-opacity=".85"/><stop offset="1" stop-color="#3f87c9" stop-opacity=".9"/></linearGradient>
<linearGradient id="liver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b5674d"/><stop offset="1" stop-color="#7d3a2a"/></linearGradient>
<linearGradient id="spleen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a05c9e"/><stop offset="1" stop-color="#6b2f6c"/></linearGradient>
<linearGradient id="bowel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c9a8"/><stop offset="1" stop-color="#dfa07e"/></linearGradient>
<marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker>
<pattern id="air" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#9db7c9" stroke-width="1"/></pattern>
</defs>`;
const W=(vb,body)=>`<svg viewBox="0 0 ${vb}" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro,system-ui,sans-serif" role="img">${DEFS}${body}</svg>`;
const bed=(x,w)=>`<rect x="${x}" y="336" width="${w}" height="24" rx="9" fill="#e3e9ef" stroke="#a7b4c0"/><rect x="${x}" y="358" width="${w}" height="9" rx="3" fill="#7f8c99"/><rect x="${x+10}" y="366" width="8" height="30" fill="#6b7783"/><rect x="${x+w-18}" y="366" width="8" height="30" fill="#6b7783"/>`;
const head=(cx,cy,rot)=>`<g transform="rotate(${rot||0} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="22" fill="url(#skin2)" stroke="#b77c55"/><path d="M${cx-22} ${cy-2} C${cx-24} ${cy-26} ${cx+14} ${cy-34} ${cx+20} ${cy-12} C${cx+8} ${cy-18} ${cx-8} ${cy-14} ${cx-22} ${cy-2}Z" fill="#3a2a22"/><ellipse cx="${cx+2}" cy="${cy+3}" rx="4" ry="6" fill="#d99a72"/><path d="M${cx+10} ${cy-4} q5 2 8 0" stroke="#5a3b2b" stroke-width="2" fill="none"/></g>`;

window.YK_SVG={W,NUM,head,bed};
window.YK_FIG={
/* ---------- MÀNG NÃO: KERNIG + BRUDZINSKI ---------- */
mangnao:[W('820 470',`
<rect width="100%" height="100%" fill="#fbfaf7"/>
<text x="20" y="32" font-size="18" font-weight="700" fill="#0f5c5a">A. Dấu hiệu Kernig</text>
<text x="430" y="32" font-size="18" font-weight="700" fill="#0f5c5a">B. Dấu hiệu Brudzinski gáy</text>
<line x1="410" y1="20" x2="410" y2="450" stroke="#dfe3df" stroke-width="2"/>
${bed(16,380)}
<ellipse cx="62" cy="324" rx="40" ry="13" fill="#ffffff" stroke="#c9d2da"/>
${head(64,302,-10)}
<path d="M84 300 L210 298 Q222 312 214 334 L84 334 Q76 318 84 300Z" fill="url(#gown)" stroke="#5b87ad"/>
<path d="M96 312 L120 316 M130 306 L134 332 M160 304 L164 332 M190 302 L192 332" stroke="#5b87ad" stroke-width="1" opacity=".5"/>
<path d="M210 318 L366 320 Q378 321 380 312 L384 300 Q388 296 392 302 L390 330 L210 334Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M196 312 L190 214 Q192 192 214 190 L238 192 Q246 206 236 222 L232 310Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M214 188 L314 194 Q326 196 326 206 L318 212 L222 214 Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M318 212 L326 206 L332 172 Q336 164 342 170 L340 210 Q336 218 318 216Z" fill="url(#skin2)" stroke="#b77c55"/>
<ellipse cx="236" cy="262" rx="20" ry="46" fill="url(#pain)"/>
<ellipse cx="200" cy="328" rx="26" ry="10" fill="url(#pain)"/>
<path d="M214 214 L280 108 L292 112 L230 216Z" fill="#f2c7a3" opacity=".45" stroke="#b77c55" stroke-dasharray="5 5"/>
<path d="M332 168 Q350 120 300 92" fill="none" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/>
<path d="M150 70 L196 168" stroke="url(#sleeve)" stroke-width="30" stroke-linecap="round"/>
<path d="M186 158 Q202 150 222 168 Q232 182 220 192 Q204 196 192 186 Q180 172 186 158Z" fill="url(#glove)" stroke="#2a7b96"/>
<path d="M398 120 L354 186" stroke="url(#sleeve)" stroke-width="30" stroke-linecap="round"/>
<path d="M346 176 Q362 168 372 182 Q378 200 360 208 Q340 214 334 200 Q332 184 346 176Z" fill="url(#glove)" stroke="#2a7b96"/>
<path d="M236 312 A28 28 0 0 0 208 292" fill="none" stroke="#344" stroke-width="1.5"/><text x="246" y="300" font-size="13" fill="#233">90°</text>
<path d="M238 212 A24 24 0 0 0 216 232" fill="none" stroke="#344" stroke-width="1.5"/><text x="246" y="240" font-size="13" fill="#233">90°</text>
${NUM(176,240,1)}${NUM(318,92,2)}${NUM(268,268,3,'#c0392b')}
<g font-size="14" fill="#1f2a2e">
<text x="24" y="418">${''}<tspan font-weight="700">1</tspan> Nằm ngửa, gập háng 90° và gối 90°</text>
<text x="24" y="438"><tspan font-weight="700">2</tspan> Một tay giữ gối, tay kia duỗi cẳng chân từ từ</text>
<text x="24" y="458"><tspan font-weight="700" fill="#c0392b">3</tspan> Kháng trở + đau mặt sau đùi, thắt lưng → Kernig (+)</text>
</g>
${bed(426,380)}
<path d="M458 330 C470 300 520 296 540 304" fill="none" stroke="#c9d2da" stroke-width="2" stroke-dasharray="4 4"/>
<path d="M500 300 L618 298 Q630 312 622 334 L500 334 Q486 318 500 300Z" fill="url(#gown)" stroke="#5b87ad"/>
<path d="M482 306 L500 300 L500 318 L486 320Z" fill="url(#skin)" stroke="#b77c55"/>
${head(474,272,-38)}
<path d="M430 330 Q440 300 458 286" stroke="url(#sleeve)" stroke-width="26" stroke-linecap="round"/>
<path d="M446 278 Q466 274 470 292 Q466 304 450 302 Q438 296 446 278Z" fill="url(#glove)" stroke="#2a7b96"/>
<path d="M440 244 Q470 210 512 238" fill="none" stroke="#0b63a8" stroke-width="4" marker-end="url(#ah)"/>
<path d="M618 312 L700 322 L790 326" stroke="#e7b58f" stroke-width="22" stroke-linecap="round" opacity=".35" fill="none" stroke-dasharray="6 6"/>
<path d="M610 300 L662 238 Q676 226 690 240 L676 258 L628 330Z" fill="url(#skin2)" stroke="#b77c55"/>
<path d="M676 244 L746 318 Q752 328 762 326 L776 330 Q770 340 750 338 L700 336 L660 262Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M650 220 q12 -10 24 0 M640 232 q12 -12 26 -4" stroke="#c0392b" stroke-width="3" fill="none"/>
<path d="M680 220 q10 6 6 18" stroke="#c0392b" stroke-width="3" fill="none" marker-end="url(#ah)"/>
${NUM(456,232,1)}${NUM(712,214,2,'#c0392b')}
<g font-size="14" fill="#1f2a2e">
<text x="434" y="418"><tspan font-weight="700">1</tspan> Luồn tay dưới chẩm, gập cổ thụ động cằm về ngực</text>
<text x="434" y="438"><tspan font-weight="700" fill="#c0392b">2</tspan> Háng và gối hai bên tự co lại → Brudzinski (+)</text>
<text x="434" y="458" fill="#5a6b69">Kèm cứng gáy: cằm không chạm được ngực</text>
</g>`),'Hai nghiệm pháp kích thích màng não. Vùng đỏ là nơi đau khi dương tính; nét đứt là vị trí chi sau khi làm nghiệm pháp.'],

/* ---------- Ổ NGHE TIM ---------- */
tiengtim:[W('900 520',`
<rect width="100%" height="100%" fill="#fbfaf7"/>
<path d="M250 40 Q300 60 350 40 L360 70 Q470 74 500 120 L512 470 L138 470 L150 120 Q180 74 290 70 Z" fill="url(#skin)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M300 86 L172 76 M300 86 L428 76" stroke="#efe7dc" stroke-width="12" stroke-linecap="round"/>
<path d="M300 86 L172 76 M300 86 L428 76" stroke="#c8b9a6" stroke-width="1.5"/>
<rect x="286" y="92" width="28" height="236" rx="10" fill="#efe7dc" stroke="#c8b9a6"/>
${[0,1,2,3,4,5,6].map(i=>{const y=112+i*36;return `<path d="M286 ${y} C250 ${y-8} 196 ${y+4} 152 ${y+40}" stroke="#d8c9b4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M314 ${y} C350 ${y-8} 404 ${y+4} 448 ${y+40}" stroke="#d8c9b4" stroke-width="7" fill="none" stroke-linecap="round"/>`}).join('')}
<g font-size="12" fill="#6d5a45"><text x="226" y="132">LS II</text><text x="226" y="168">LS III</text><text x="226" y="204">LS IV</text><text x="226" y="240">LS V</text></g>
<path d="M300 200 C296 162 312 140 340 142 C356 143 362 156 356 168" fill="none" stroke="#b8343a" stroke-width="18" stroke-linecap="round"/>
<path d="M318 192 C322 170 344 160 362 150" fill="none" stroke="#4a6fd6" stroke-width="15" stroke-linecap="round"/>
<path d="M262 205 C270 175 330 170 360 190 C395 215 410 272 396 310 C362 302 300 292 270 266 C250 248 250 222 262 205Z" fill="url(#heart)" stroke="#8e2229" stroke-width="1.5" opacity=".92"/>
<path d="M300 205 C320 240 350 270 392 304" stroke="#8e2229" stroke-width="1.5" fill="none" stroke-dasharray="4 4"/>
<line x1="226" y1="80" x2="226" y2="460" stroke="#7aa" stroke-dasharray="3 6"/><line x1="374" y1="80" x2="374" y2="460" stroke="#7aa" stroke-dasharray="3 6"/>
<text x="378" y="458" font-size="12" fill="#466">đường giữa đòn trái</text>
<path d="M266 140 L260 60" stroke="#e08a00" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#ah)"/>
<path d="M398 296 L478 286" stroke="#7a3fb0" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#ah)"/>
<g stroke="#fff" stroke-width="3">
<circle cx="268" cy="140" r="16" fill="#e08a00"/><circle cx="332" cy="140" r="16" fill="#2f6fd0"/><circle cx="336" cy="178" r="14" fill="#0f8c7e"/><circle cx="320" cy="250" r="16" fill="#d0445b"/><circle cx="392" cy="290" r="16" fill="#7a3fb0"/></g>
<g font-size="13" font-weight="700" fill="#fff" text-anchor="middle"><text x="268" y="145">A</text><text x="332" y="145">P</text><text x="336" y="183">E</text><text x="320" y="255">T</text><text x="392" y="295">M</text></g>
<text x="150" y="500" font-size="13" fill="#466">Bên phải bệnh nhân</text><text x="410" y="500" font-size="13" fill="#466">Bên trái bệnh nhân</text>
<g font-size="15" fill="#1f2a2e">
<g transform="translate(540 90)"><circle r="9" fill="#e08a00"/><text x="18" y="5" font-weight="700">A – Ổ động mạch chủ</text><text x="18" y="25" font-size="13" fill="#4a5a58">LS II bờ phải xương ức. Hẹp chủ lan lên cổ</text></g>
<g transform="translate(540 150)"><circle r="9" fill="#2f6fd0"/><text x="18" y="5" font-weight="700">P – Ổ động mạch phổi</text><text x="18" y="25" font-size="13" fill="#4a5a58">LS II bờ trái xương ức. T2 mạnh: tăng áp phổi</text></g>
<g transform="translate(540 210)"><circle r="9" fill="#0f8c7e"/><text x="18" y="5" font-weight="700">E – Ổ Erb</text><text x="18" y="25" font-size="13" fill="#4a5a58">LS III bờ trái. Hở chủ: ngồi cúi, thở ra hết</text></g>
<g transform="translate(540 270)"><circle r="9" fill="#d0445b"/><text x="18" y="5" font-weight="700">T – Ổ van ba lá</text><text x="18" y="25" font-size="13" fill="#4a5a58">LS IV–V bờ trái dưới xương ức</text></g>
<g transform="translate(540 330)"><circle r="9" fill="#7a3fb0"/><text x="18" y="5" font-weight="700">M – Ổ van hai lá (mỏm tim)</text><text x="18" y="25" font-size="13" fill="#4a5a58">LS V đường giữa đòn trái. Hở hai lá lan nách;</text><text x="18" y="43" font-size="13" fill="#4a5a58">hẹp hai lá: nằm nghiêng trái, nghe bằng chuông</text></g>
<g transform="translate(540 410)" font-size="13" fill="#4a5a58"><text>Nét đứt màu: hướng lan của âm thổi</text><text y="20">Vị trí giải phẫu van ≠ vị trí nghe rõ nhất</text></g>
</g>`),'Năm ổ nghe tim trên thành ngực và hướng lan của âm thổi. Tim vẽ mờ phía sau để thấy liên quan giải phẫu.'],

/* ---------- HỘI CHỨNG PHỔI ---------- */
hcphoi:[W('840 500',`
<rect width="100%" height="100%" fill="#fbfaf7"/>
${[0,1,2].map(i=>{const o=i*280;return `<g transform="translate(${o} 0)">
<path d="M40 80 Q140 40 240 80 L252 360 Q140 392 28 360 Z" fill="#efe3d4" stroke="#b9a58c" stroke-width="2"/>
<path d="M40 352 Q80 318 136 340 Q196 318 240 352" fill="none" stroke="#9b8a77" stroke-width="3"/>
</g>`}).join('')}
<g>
<path d="M132 52 L134 120 M134 120 L104 150 M134 120 L162 150" stroke="#c7a68a" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M118 132 C70 120 52 200 56 300 Q60 336 120 330 C128 250 128 180 118 132Z" fill="url(#lung)" stroke="#c46b74" stroke-width="1.5"/>
<path d="M150 132 C200 120 222 200 218 300 Q214 336 156 330 C148 250 148 180 150 132Z" fill="url(#lung)" stroke="#c46b74" stroke-width="1.5"/>
<path d="M58 232 C80 226 106 232 121 238 L120 330 C90 336 60 330 56 300Z" fill="#e58a3a" opacity=".9"/>
<path d="M112 238 L96 268 L78 300 M96 268 L104 300 M100 254 L72 262" stroke="#5a2f12" stroke-width="3" fill="none" stroke-linecap="round"/>
<text x="140" y="30" font-size="17" font-weight="700" fill="#0f5c5a" text-anchor="middle">Hội chứng đông đặc</text>
</g>
<g transform="translate(280 0)">
<path d="M158 52 L156 120 M156 120 L126 150 M156 120 L184 150" stroke="#c7a68a" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M140 132 C92 120 70 200 72 300 Q76 336 136 330 C150 250 150 180 140 132Z" fill="url(#lung)" stroke="#c46b74" stroke-width="1.5"/>
<path d="M172 132 C204 124 220 160 222 206 C200 214 182 214 170 206 C168 180 168 150 172 132Z" fill="url(#lung)" stroke="#c46b74" stroke-width="1.5"/>
<path d="M166 352 C164 300 166 252 170 222 C190 230 214 222 240 190 C246 240 250 300 252 352 Q206 340 166 352Z" fill="url(#fluid)" stroke="#2f6fa8" stroke-width="1.5"/>
<path d="M170 222 C190 230 214 222 240 190" stroke="#123f6a" stroke-width="2.5" fill="none" stroke-dasharray="6 4"/>
<text x="190" y="290" font-size="13" fill="#fff" font-weight="700">dịch</text>
<path d="M190 48 L150 48" stroke="#0b63a8" stroke-width="3" marker-end="url(#ah)"/>
<text x="140" y="30" font-size="17" font-weight="700" fill="#0f5c5a" text-anchor="middle">Tràn dịch màng phổi (3 giảm)</text>
</g>
<g transform="translate(560 0)">
<path d="M164 52 L162 120 M162 120 L132 150 M162 120 L190 150" stroke="#c7a68a" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M42 84 Q100 70 142 90 L130 352 Q80 364 32 352Z" fill="url(#air)" stroke="none"/>
<path d="M146 134 C120 136 108 170 110 210 C112 236 132 240 146 226 C150 196 150 160 146 134Z" fill="url(#lung)" stroke="#c46b74" stroke-width="1.5"/>
<path d="M110 200 C100 160 70 120 54 100" stroke="#5a6f80" stroke-width="1.5" stroke-dasharray="3 4" fill="none"/>
<path d="M178 132 C228 120 250 200 246 300 Q242 336 184 330 C176 250 176 180 178 132Z" fill="url(#lung)" stroke="#c46b74" stroke-width="1.5"/>
<text x="56" y="250" font-size="13" fill="#335" font-weight="700">khí</text>
<path d="M124 48 L160 48" stroke="#0b63a8" stroke-width="3" marker-end="url(#ah)"/>
<text x="140" y="30" font-size="17" font-weight="700" fill="#0f5c5a" text-anchor="middle">Tràn khí màng phổi</text>
</g>
<g font-size="13.5" fill="#1f2a2e">
<g transform="translate(24 404)"><text font-weight="700">Rung thanh tăng · Gõ đục</text><text y="20">Rì rào giảm · Ran nổ, tiếng thổi ống</text><text y="40" fill="#5a6b69">Khí quản ở giữa. Nhánh phế quản sẫm</text><text y="58" fill="#5a6b69">trong vùng đông đặc = khí phế quản đồ</text></g>
<g transform="translate(304 404)"><text font-weight="700">Rung thanh giảm · Gõ đục · Rì rào mất</text><text y="20">Giới hạn trên: đường cong Damoiseau</text><text y="40" fill="#5a6b69">(cao ở nách, thấp ở cột sống)</text><text y="58" fill="#5a6b69">Khí quản bị đẩy sang bên lành (mũi tên)</text></g>
<g transform="translate(584 404)"><text font-weight="700">Rung thanh mất · Gõ vang · Rì rào mất</text><text y="20">Phổi xẹp về rốn phổi, không vân phổi</text><text y="40" fill="#5a6b69">Thể áp lực: khí quản lệch, tụt HA,</text><text y="58" fill="#5a6b69">TM cổ nổi → chọc kim giải áp ngay</text></g>
</g>`),'So sánh ba hội chứng khám phổi thường gặp. Hình nhìn từ phía trước, bên trái hình là bên phải bệnh nhân.'],

/* ---------- TĂNG ÁP CỬA ---------- */
tangapcua:[W('900 540',`
<rect width="100%" height="100%" fill="#fbfaf7"/>
<path d="M120 40 Q300 10 480 40 L500 500 Q300 530 100 500 Z" fill="url(#skin)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M296 40 L300 150" stroke="#c88f7a" stroke-width="16" stroke-linecap="round"/>
<path d="M290 70 q12 8 0 16 q-12 8 0 16 q12 8 0 16 q-12 8 0 16" stroke="#3b4fb8" stroke-width="5" fill="none"/>
<path d="M140 150 C150 110 250 104 320 132 C340 150 330 188 290 200 C230 214 160 212 140 190 Z" fill="url(#liver)" stroke="#5a2618" stroke-width="1.5"/>
${[[170,150],[200,140],[232,150],[262,142],[290,160],[190,180],[226,184],[262,178],[300,182]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#8e4a35" stroke="#5a2618" stroke-width="1"/>`).join('')}
<path d="M300 150 C330 150 360 150 390 160" stroke="#e6b39a" stroke-width="22" stroke-linecap="round" fill="none"/>
<path d="M370 120 C430 110 470 150 466 230 C462 290 420 300 400 270 C380 230 380 170 370 120Z" fill="url(#spleen)" stroke="#4a1d4b" stroke-width="1.5"/>
<path d="M392 220 C360 226 320 230 270 224" stroke="#5b3fbf" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M270 224 C262 300 262 330 268 360" stroke="#5b3fbf" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M270 224 C250 214 236 206 226 196" stroke="#5b3fbf" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M226 196 C250 170 290 150 296 116" stroke="#3b4fb8" stroke-width="5" fill="none" stroke-dasharray="2 4"/>
<path d="M230 200 C240 240 270 270 300 300" stroke="#3b4fb8" stroke-width="4" fill="none"/>
<path d="M110 360 Q300 300 490 360 L496 496 Q300 524 104 496Z" fill="url(#fluid)" opacity=".55"/>
<path d="M110 360 Q300 300 490 360" stroke="#2f6fa8" stroke-width="2" fill="none"/>
<circle cx="300" cy="300" r="7" fill="#b77c55" stroke="#7a4f33"/>
${[0,40,80,120,160,200,240,280,320].map(a=>{const r=a*Math.PI/180;const x2=300+Math.cos(r)*70,y2=300+Math.sin(r)*-60;return `<path d="M${300+Math.cos(r)*10} ${300-Math.sin(r)*10} Q${300+Math.cos(r+0.3)*40} ${300-Math.sin(r+0.3)*38} ${x2} ${y2}" stroke="#3b4fb8" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}).join('')}
<path d="M268 360 L282 470" stroke="#5b3fbf" stroke-width="8" stroke-linecap="round"/>
<path d="M272 470 q10 6 0 12 q-10 6 0 12 M290 470 q-10 6 0 12 q10 6 0 12" stroke="#3b4fb8" stroke-width="4" fill="none"/>
${NUM(330,84,1,'#3b4fb8')}${NUM(118,164,2,'#7d3a2a')}${NUM(486,190,3,'#6b2f6c')}${NUM(388,300,4,'#3b4fb8')}${NUM(150,420,5,'#2f6fa8')}${NUM(322,486,6,'#3b4fb8')}${NUM(240,240,7,'#5b3fbf')}
<g font-size="14" fill="#1f2a2e">
<g transform="translate(530 60)"><text font-weight="700">1 Giãn tĩnh mạch thực quản – phình vị</text><text y="19" font-size="13" fill="#4a5a58">Vị – thực quản: nguy cơ vỡ khi HVPG ≥12 mmHg</text></g>
<g transform="translate(530 112)"><text font-weight="700">2 Gan xơ teo nhỏ, bờ lổn nhổn</text><text y="19" font-size="13" fill="#4a5a58">Cản trở dòng máu cửa tại gan</text></g>
<g transform="translate(530 164)"><text font-weight="700">3 Lách to</text><text y="19" font-size="13" fill="#4a5a58">Cường lách → giảm tiểu cầu sớm</text></g>
<g transform="translate(530 216)"><text font-weight="700">4 Tuần hoàn bàng hệ "đầu sứa"</text><text y="19" font-size="13" fill="#4a5a58">TM cạnh rốn mở lại; máu chảy tỏa ra từ rốn</text></g>
<g transform="translate(530 268)"><text font-weight="700">5 Cổ trướng</text><text y="19" font-size="13" fill="#4a5a58">Gõ đục vùng thấp; SAAG ≥1,1 g/dL</text></g>
<g transform="translate(530 320)"><text font-weight="700">6 Giãn tĩnh mạch trực tràng</text><text y="19" font-size="13" fill="#4a5a58">Nối cửa – chủ qua TM trực tràng</text></g>
<g transform="translate(530 372)"><text font-weight="700">7 Tĩnh mạch cửa giãn</text><text y="19" font-size="13" fill="#4a5a58">Siêu âm: >13 mm, có thể đảo chiều dòng</text></g>
<g transform="translate(530 440)" font-size="13" fill="#4a5a58"><text>Tím than: tĩnh mạch hệ cửa và bàng hệ</text><text y="20">Xanh nhạt: dịch cổ trướng</text></g>
</g>`),'Các hậu quả chính của tăng áp lực tĩnh mạch cửa do xơ gan và các vòng nối cửa – chủ.'],

/* ---------- RUỘT THỪA ---------- */
rtcap:[W('880 520',`
<rect width="100%" height="100%" fill="#fbfaf7"/>
<path d="M120 30 Q300 6 480 30 L500 400 Q470 470 300 490 Q130 470 100 400 Z" fill="url(#skin)" stroke="#b77c55" stroke-width="1.5"/>
<path d="M150 380 Q300 440 450 380" fill="none" stroke="#c89c7c" stroke-width="2"/>
<circle cx="300" cy="230" r="8" fill="#b77c55" stroke="#7a4f33" stroke-width="1.5"/>
<path d="M300 40 L300 470 M120 230 L480 230" stroke="#c9a88a" stroke-dasharray="4 6"/>
<path d="M168 220 C150 250 150 330 176 360 C196 380 226 376 232 350 C240 310 236 260 210 226Z" fill="url(#bowel)" stroke="#a5684a" stroke-width="1.5" opacity=".95"/>
<path d="M176 360 C170 390 186 420 214 430" stroke="#d94b3a" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M176 340 C150 300 150 270 160 240" stroke="#d94b3a" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="3 6" opacity=".7"/>
<path d="M210 370 C240 410 270 420 300 418" stroke="#d94b3a" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="3 6" opacity=".7"/>
<circle cx="140" cy="384" r="7" fill="#1f2a2e"/><text x="94" y="410" font-size="13" fill="#1f2a2e">gai chậu trước trên</text>
<line x1="140" y1="384" x2="300" y2="230" stroke="#0f5c5a" stroke-width="2"/>
<circle cx="193" cy="333" r="14" fill="url(#pain)"/><circle cx="193" cy="333" r="6" fill="#c0392b" stroke="#fff" stroke-width="2"/>
<text x="150" y="350" font-size="12" fill="#0f5c5a">⅓</text><text x="236" y="290" font-size="12" fill="#0f5c5a">⅔</text>
<path d="M430 330 Q450 300 470 300 L478 270" stroke="url(#sleeve)" stroke-width="28" stroke-linecap="round" fill="none"/>
<path d="M398 312 Q420 290 446 306 Q458 326 440 340 Q414 350 402 336 Q392 324 398 312Z" fill="url(#glove)" stroke="#2a7b96"/>
<path d="M390 300 C340 260 290 260 236 300" stroke="#0b63a8" stroke-width="3.5" fill="none" marker-end="url(#ah)" stroke-dasharray="7 5"/>
${NUM(193,300,1,'#c0392b')}${NUM(420,270,2)}${NUM(124,250,3,'#d94b3a')}${NUM(214,452,4,'#d94b3a')}
<g font-size="14" fill="#1f2a2e">
<g transform="translate(530 60)"><text font-weight="700">1 Điểm McBurney</text><text y="19" font-size="13" fill="#4a5a58">Nối 1/3 ngoài – 2/3 trong đường từ</text><text y="37" font-size="13" fill="#4a5a58">gai chậu trước trên phải đến rốn</text></g>
<g transform="translate(530 140)"><text font-weight="700">2 Dấu Rovsing</text><text y="19" font-size="13" fill="#4a5a58">Ấn hố chậu trái, dồn hơi ngược dòng</text><text y="37" font-size="13" fill="#4a5a58">→ đau ở hố chậu phải</text></g>
<g transform="translate(530 220)"><text font-weight="700">3 Ruột thừa sau manh tràng</text><text y="19" font-size="13" fill="#4a5a58">Đau mạn sườn – hông; dấu cơ thắt lưng</text><text y="37" font-size="13" fill="#4a5a58">chậu (+), phản ứng thành bụng kín đáo</text></g>
<g transform="translate(530 300)"><text font-weight="700">4 Ruột thừa tiểu khung</text><text y="19" font-size="13" fill="#4a5a58">Đau trên mu, tiểu buốt, tiêu chảy;</text><text y="37" font-size="13" fill="#4a5a58">dấu cơ bịt (+), thăm trực tràng đau phải</text></g>
<g transform="translate(530 390)" font-size="13" fill="#4a5a58"><text>Đỏ liền: vị trí điển hình (~65% sau manh tràng</text><text y="18">thực tế; vị trí trước manh tràng ít hơn)</text><text y="40">Đỏ nét đứt: các vị trí biến thể</text></g>
</g>`),'Mốc khám viêm ruột thừa và các vị trí giải phẫu của ruột thừa giải thích triệu chứng không điển hình.'],

/* ---------- BABINSKI ---------- */
liet:[W('900 470',`
<rect width="100%" height="100%" fill="#fbfaf7"/>
<text x="30" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Cách kích thích gan bàn chân</text>
<path d="M150 440 C100 436 86 380 92 320 C96 260 92 200 104 150 C114 110 132 84 160 82 C200 80 222 110 224 150 C226 210 210 270 212 330 C214 390 200 440 150 440Z" fill="url(#skin2)" stroke="#b77c55" stroke-width="1.5"/>
${[[110,74,15],[138,62,11],[164,60,10],[188,66,9],[208,80,8]].map(t=>`<ellipse cx="${t[0]}" cy="${t[1]}" rx="${t[2]}" ry="${t[2]+5}" fill="url(#skin2)" stroke="#b77c55"/>`).join('')}
<path d="M196 410 C214 340 214 260 210 190 C206 150 180 128 116 126" stroke="#c0392b" stroke-width="4" fill="none" stroke-dasharray="9 6" marker-end="url(#ah)"/>
<rect x="220" y="408" width="70" height="10" rx="5" fill="#556" transform="rotate(-30 220 408)"/>
${NUM(250,290,1,'#c0392b')}
<text x="250" y="320" font-size="13" fill="#1f2a2e">Vạch từ gót dọc bờ ngoài,</text><text x="250" y="338" font-size="13" fill="#1f2a2e">vòng qua gốc các ngón về ngón cái</text><text x="250" y="356" font-size="13" fill="#5a6b69">(vật đầu tù, chậm, đủ mạnh)</text>
<line x1="440" y1="40" x2="440" y2="440" stroke="#dfe3df" stroke-width="2"/>
<text x="470" y="34" font-size="18" font-weight="700" fill="#0f5c5a">Đáp ứng</text>
<g transform="translate(470 70)">
<text font-size="15" font-weight="700" fill="#0f8c7e">Bình thường – các ngón gấp xuống</text>
<path d="M10 120 L40 60 Q60 40 120 50 L230 70 Q250 76 248 90 L150 104 Q80 120 40 130 Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M230 70 Q262 80 270 104 M236 84 Q258 94 262 112" stroke="#b77c55" stroke-width="10" stroke-linecap="round" fill="none"/>
<path d="M290 70 q8 20 -6 36" stroke="#0f8c7e" stroke-width="3" fill="none" marker-end="url(#ah)"/>
</g>
<g transform="translate(470 250)">
<text font-size="15" font-weight="700" fill="#c0392b">Babinski (+) – ngón cái duỗi, các ngón xòe</text>
<path d="M10 120 L40 60 Q60 40 120 50 L230 70 Q250 76 248 90 L150 104 Q80 120 40 130 Z" fill="url(#skin)" stroke="#b77c55"/>
<path d="M232 70 Q252 48 262 22" stroke="#b77c55" stroke-width="13" stroke-linecap="round" fill="none"/>
<path d="M238 84 Q262 86 276 96 M236 88 Q256 104 262 120" stroke="#b77c55" stroke-width="8" stroke-linecap="round" fill="none"/>
<path d="M286 40 q10 -22 -6 -40" stroke="#c0392b" stroke-width="3" fill="none" marker-end="url(#ah)"/>
<path d="M282 96 l18 -6 M278 118 l16 10" stroke="#c0392b" stroke-width="3" marker-end="url(#ah)"/>
</g>
<g font-size="13" fill="#4a5a58"><text x="470" y="420">Dấu hiệu tổn thương bó tháp (neuron vận động trung ương).</text><text x="470" y="440">Trẻ dưới ~1–2 tuổi có thể (+) sinh lý.</text></g>`),'Dấu hiệu Babinski: kỹ thuật kích thích và so sánh đáp ứng bình thường với đáp ứng bệnh lý.']
};
})();
