/* Hình đợt 9 – sơ đồ tiếp cận triệu chứng cơ năng và hội chứng */
(function(){
const {W}=window.YK_SVG;
const esc=s=>String(s).replace(/&(?!amp;|lt;|gt;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||12.5}" font-weight="${(o&&o.fw)||400}" fill="${(o&&o.c)||'#1f2a2e'}" ${o&&o.a?`text-anchor="${o.a}"`:''}>${esc(s)}</text>`;
const PAL=['#0f5c5a','#2471a3','#8e44ad','#d35400','#c0392b','#7d6608'];
/* F(tiêu đề, gốc, nhánh[[tên, [dòng]]], báo động[], xét nghiệm[]) */
function F(title,root,br,red,tests){
  const n=br.length,gap=14,bw=(840-gap*(n-1))/n;
  const maxL=Math.max(...br.map(b=>b[1].length));
  const bh=44+maxL*19+8, by=140;
  let s=`<rect width="100%" height="100%" fill="#fbfaf7"/>${T(24,34,title,{fs:17,fw:700,c:'#0f5c5a'})}`;
  const rw=Math.min(840,Math.max(400,root.length*7.6+60));s+=`<rect x="${450-rw/2}" y="52" width="${rw}" height="46" rx="23" fill="#0f5c5a"/>${T(450,81,root,{fs:14,fw:700,c:'#fff',a:'middle'})}`;
  br.forEach((b,i)=>{
    const x=30+i*(bw+gap),c=b[2]||PAL[i%PAL.length],cx=x+bw/2;
    s+=`<path d="M450 98 C450 ${by-24} ${cx} ${by-30} ${cx} ${by-4}" fill="none" stroke="${c}" stroke-width="2.2" marker-end="url(#ah)" opacity=".85"/>`;
    s+=`<rect x="${x}" y="${by}" width="${bw}" height="${bh}" rx="12" fill="#fff" stroke="#d7e2e0"/><rect x="${x}" y="${by}" width="${bw}" height="32" rx="12" fill="${c}"/><rect x="${x}" y="${by+20}" width="${bw}" height="12" fill="${c}"/>`;
    s+=T(x+12,by+21,b[0],{fs:13,fw:700,c:'#fff'});
    b[1].forEach((l,j)=>{s+=T(x+12,by+52+j*19,l,{fs:12,fw:/^[A-ZĐ0-9].*:$/.test(l)?700:400})});
  });
  let y=by+bh+16;const L=Math.max(red.length,tests.length),ch=40+L*19+6;
  s+=`<g transform="translate(30 ${y})"><rect width="413" height="${ch}" rx="12" fill="#fdf2f0" stroke="#f0c4bd"/>${T(14,25,'⚠ Dấu hiệu báo động',{fs:13.5,fw:700,c:'#c0392b'})}${red.map((l,j)=>T(14,48+j*19,'• '+l,{fs:12})).join('')}</g>`;
  s+=`<g transform="translate(457 ${y})"><rect width="413" height="${ch}" rx="12" fill="#eef6f5" stroke="#c6dedb"/>${T(14,25,'Thăm dò đầu tay',{fs:13.5,fw:700,c:'#0f5c5a'})}${tests.map((l,j)=>T(14,48+j*19,'• '+l,{fs:12})).join('')}</g>`;
  return W(`900 ${y+ch+44}`,s);
}
const X=(id,svg,cap)=>{window.YK_FIG[id]=[svg,cap]};

X('khotho',F('Tiếp cận khó thở','Khó thở: cấp hay mạn?',[
['Hô hấp',['Hen, COPD đợt cấp','Viêm phổi','Tràn khí màng phổi','Tràn dịch màng phổi','Bệnh phổi kẽ (mạn)']],
['Tim mạch',['Suy tim – phù phổi cấp','Hội chứng vành cấp','Chèn ép tim','Rối loạn nhịp nhanh','Bệnh van tim']],
['Mạch phổi',['Thuyên tắc phổi','Tăng áp phổi']],
['Ngoài tim phổi',['Thiếu máu nặng','Toan chuyển hóa (Kussmaul)','Thần kinh cơ (GBS, nhược cơ)','Dị vật, phù thanh quản','Lo âu (loại trừ cuối cùng)']]],
['SpO₂ <90%, thở >30 l/ph, co kéo cơ hô hấp phụ','Nói không thành câu, tím, lơ mơ','Tụt HA, đau ngực, thở rít thanh quản','Phổi im lặng (hen nặng)'],
['SpO₂, khí máu ĐM, lactat','ECG, troponin, NT-proBNP; D-dimer (Wells/Geneva)','X-quang ngực; siêu âm tại giường (BLUE, tim)','Công thức máu, đường huyết, điện giải']),
'Phân nhóm nguyên nhân khó thở theo cơ quan, kèm dấu hiệu báo động và thăm dò đầu tay. Siêu âm phổi – tim tại giường giúp phân biệt nhanh phù phổi, tràn khí, tràn dịch và chèn ép tim.');

X('homau',F('Tiếp cận ho ra máu','Đúng là ho ra máu? (loại trừ chảy máu mũi họng, nôn máu)',[
['Nhiễm trùng',['Lao phổi (hàng đầu ở VN)','Giãn phế quản','Áp xe phổi','Nấm Aspergillus (u nấm)','Viêm phế quản']],
['U',['Ung thư phế quản','U carcinoid','Di căn phổi']],
['Tim – mạch',['Thuyên tắc phổi','Hẹp van hai lá','Phù phổi cấp (bọt hồng)','Dị dạng ĐM–TM phổi']],
['Khác',['Rối loạn đông máu, thuốc','chống đông','Viêm mạch (GPA,','Goodpasture)','Chấn thương, thủ thuật']]],
['Ho ra máu nặng: >100–200 ml/24 giờ','Suy hô hấp, tụt HA – nguy cơ chính là NGẠT','Nằm nghiêng về bên phổi chảy máu','Nội soi phế quản / chụp và nút ĐM phế quản'],
['X-quang ngực, CT ngực có cản quang (CTA)','AFB đờm, GeneXpert','Công thức máu, đông máu, nhóm máu','Nội soi phế quản; nước tiểu (viêm mạch)']),
'Bước đầu tiên là xác định đúng ho ra máu. Ở Việt Nam luôn nghĩ đến lao và giãn phế quản; nguy hiểm tính mạng là ngạt do máu tràn ngập đường thở.');

X('hoihop',F('Tiếp cận hồi hộp – đánh trống ngực','ECG lúc có triệu chứng là chìa khóa',[
['Rối loạn nhịp',['Ngoại tâm thu nhĩ / thất','Rung nhĩ, cuồng nhĩ','Nhịp nhanh kịch phát trên thất','Nhịp nhanh thất','Hội chứng WPW']],
['Bệnh tim cấu trúc',['Bệnh van tim (sa van hai lá)','Bệnh cơ tim','Suy tim']],
['Ngoài tim',['Cường giáp','Thiếu máu, sốt, mất nước','Hạ đường huyết','U tủy thượng thận','Cà phê, rượu, thuốc','kích thích, salbutamol']],
['Tâm lý',['Cơn hoảng sợ','Lo âu','(chẩn đoán loại trừ)']]],
['Kèm ngất / gần ngất, đau ngực, khó thở','Hồi hộp khi gắng sức','Tiền sử gia đình đột tử <40 tuổi','Bệnh tim cấu trúc đã biết'],
['ECG 12 chuyển đạo (QT, sóng delta, Brugada)','Holter 24–48 giờ / máy ghi biến cố','Công thức máu, TSH, điện giải, đường huyết','Siêu âm tim nếu nghi bệnh tim cấu trúc']),
'Hồi hộp thường lành tính (ngoại tâm thu, lo âu), nhưng phải tìm rối loạn nhịp nguy hiểm khi kèm ngất, khởi phát khi gắng sức hoặc có tiền sử gia đình đột tử.');

X('ngat',F('Tiếp cận ngất','Mất ý thức thoáng qua, tự hồi phục hoàn toàn',[
['Phản xạ (hay gặp nhất)',['Phế vị: đứng lâu, đau, sợ','Tình huống: ho, tiểu, đại tiện','Xoang cảnh: quay cổ, cạo râu','Tiền triệu: vã mồ hôi, buồn nôn']],
['Hạ HA tư thế',['Mất nước, chảy máu','Thuốc hạ áp, lợi tiểu','Bệnh thần kinh tự chủ','(ĐTĐ, Parkinson)','HA tâm thu giảm ≥20 mmHg']],
['Tim (nguy hiểm)',['Rối loạn nhịp: blốc AV cao độ,','nhịp nhanh thất, QT dài','Hẹp chủ khít, bệnh cơ tim','phì đại tắc nghẽn','Thuyên tắc phổi, bóc tách ĐMC']]],
['Ngất khi gắng sức hoặc khi nằm','Không có tiền triệu, kèm hồi hộp / đau ngực','Bệnh tim cấu trúc, ECG bất thường','Tiền sử gia đình đột tử; chấn thương nặng do ngã'],
['ECG 12 chuyển đạo (bắt buộc)','HA nằm – đứng; đường huyết mao mạch','Hb, troponin nếu nghi; siêu âm tim','Holter / máy ghi biến cố cài dưới da']),
'Ba nhóm nguyên nhân ngất: phản xạ (lành tính, hay gặp), hạ huyết áp tư thế và do tim (nguy hiểm). Phân biệt với động kinh, hạ đường huyết, TIA (không phải ngất thật).');

X('daudau',F('Tiếp cận đau đầu','Nguyên phát hay thứ phát? – sàng lọc dấu hiệu báo động',[
['Nguyên phát',['Đau đầu căng cơ','Migraine ± tiền triệu','Đau đầu từng cụm','Đau đầu do lạm dụng thuốc']],
['Thứ phát – mạch máu',['Xuất huyết dưới nhện','(đau "như sét đánh")','Huyết khối TM não','Bóc tách ĐM cảnh – sống','Viêm ĐM thái dương (>50 tuổi)']],
['Thứ phát – khác',['Viêm màng não, viêm não','U não, áp xe (tăng ALNS)','Tăng HA cấp cứu','Glôcôm góc đóng cấp','Ngộ độc CO']]],
['SNOOP: triệu chứng toàn thân, sốt, ung thư, HIV','Dấu thần kinh khu trú, giảm ý thức, co giật','Khởi phát đột ngột, đỉnh <1 phút','>50 tuổi khởi phát mới; thay đổi kiểu đau; phù gai'],
['CT sọ không cản quang (nghi XHDN: trong 6 giờ)','Chọc dịch não tủy nếu CT âm tính mà nghi','XHDN / viêm màng não (sau khi loại trừ khối choán chỗ)','Máu lắng/CRP (viêm ĐM thái dương), soi đáy mắt']),
'Phần lớn đau đầu là nguyên phát. Nhiệm vụ của bác sĩ là sàng lọc dấu hiệu báo động (SNOOP) để không bỏ sót xuất huyết dưới nhện, viêm màng não, huyết khối tĩnh mạch não.');

X('chongmat',F('Tiếp cận chóng mặt','Chóng mặt quay (vertigo) hay choáng váng / mất thăng bằng?',[
['Ngoại biên',['BPPV: vài giây, khi đổi tư thế','(Dix–Hallpike +)','Viêm thần kinh tiền đình','Ménière: ù tai, giảm thính lực','Rung giật nhãn cầu ngang,','ức chế khi nhìn cố định']],
['Trung ương (nguy hiểm)',['Nhồi máu / xuất huyết tiểu não','Nhồi máu thân não','Đa xơ cứng, u góc cầu tiểu não','Migraine tiền đình','HINTS gợi ý trung ương']],
['Không phải vertigo',['Choáng váng: hạ HA tư thế,','rối loạn nhịp, thiếu máu,','hạ đường huyết','Mất thăng bằng: bệnh đa','dây thần kinh, Parkinson']]],
['Không đứng / đi được, đau đầu – cổ dữ dội','Nhìn đôi, nói khó, nuốt khó, yếu – tê nửa người','Rung giật nhãn cầu dọc hoặc đổi hướng','Test head impulse BÌNH THƯỜNG trong hội chứng tiền đình cấp'],
['Khám HINTS (Head Impulse – Nystagmus – Test of Skew)','Dix–Hallpike / supine roll test','ECG, đường huyết, HA nằm – đứng','MRI DWI khi nghi trung ương (CT kém nhạy hố sau)']),
'Câu hỏi đầu tiên: có thật là chóng mặt quay không. Với hội chứng tiền đình cấp, khám HINTS giúp phát hiện đột quỵ hố sau nhạy hơn CT sọ.');

X('sot',F('Tiếp cận sốt','Sốt cấp (<2 tuần) hay sốt kéo dài chưa rõ nguyên nhân?',[
['Nhiễm trùng',['Hô hấp, tiết niệu, tiêu hóa','Sốt xuất huyết Dengue','Sốt rét, thương hàn, mò','Lao, áp xe sâu','Viêm nội tâm mạc']],
['Viêm – tự miễn',['Lupus, Still người lớn','Viêm ĐM thái dương','Viêm mạch']],
['Ác tính',['U lympho, bạch cầu cấp','Ung thư thận, gan']],
['Khác',['Do thuốc','Huyết khối TM sâu','Cường giáp, say nóng','Hội chứng an thần kinh','ác tính']]],
['Tụt HA, thở nhanh, lơ mơ (qSOFA ≥2) → nhiễm khuẩn huyết','Cứng gáy, ban xuất huyết, giảm bạch cầu hạt','Dengue: đau bụng, nôn nhiều, chảy máu, Hct tăng','Trẻ <3 tháng, suy giảm miễn dịch'],
['Công thức máu, CRP/procalcitonin, lactat','Cấy máu 2 mẫu TRƯỚC kháng sinh','NS1/IgM Dengue, KSTSR, tổng phân tích nước tiểu','X-quang ngực; siêu âm bụng; siêu âm tim nếu có tiếng thổi']),
'Phân nhóm nguyên nhân sốt: nhiễm trùng, viêm – tự miễn, ác tính và nguyên nhân khác. Ưu tiên nhận diện nhiễm khuẩn huyết và biến chứng sốt xuất huyết Dengue.');

X('ho',F('Tiếp cận ho','Thời gian ho: cấp <3 tuần – bán cấp 3–8 tuần – mạn >8 tuần',[
['Ho cấp',['Nhiễm virus hô hấp trên','Viêm phế quản cấp','Viêm phổi','Đợt cấp hen / COPD','Thuyên tắc phổi, suy tim','Hít dị vật']],
['Ho bán cấp',['Ho sau nhiễm trùng','Ho gà','Viêm xoang']],
['Ho mạn',['Hội chứng chảy dịch mũi sau','Hen (thể ho)','Trào ngược dạ dày – thực quản','Thuốc ức chế men chuyển','Lao, ung thư phổi, giãn PQ','Bệnh phổi kẽ']]],
['Ho ra máu, sụt cân, sốt về chiều, ra mồ hôi đêm','Người hút thuốc >40 tuổi ho mới / thay đổi kiểu ho','Khó thở, khàn tiếng kéo dài, nuốt khó','Ho sặc khi ăn uống'],
['X-quang ngực (ho >3 tuần hoặc có báo động)','AFB / GeneXpert đờm','Hô hấp ký có test giãn phế quản','Ngưng ức chế men chuyển 4 tuần; điều trị thử']),
'Phân loại ho theo thời gian. Ho mạn ở người không hút thuốc, X-quang bình thường thường do chảy dịch mũi sau, hen, trào ngược hoặc thuốc ức chế men chuyển; ở Việt Nam luôn loại trừ lao.');

X('non',F('Tiếp cận nôn – buồn nôn','Cấp hay mạn? Có đau bụng? Có dấu thần kinh?',[
['Tiêu hóa',['Viêm dạ dày ruột','Tắc ruột, hẹp môn vị','Viêm tụy, viêm túi mật','Viêm ruột thừa','Liệt dạ dày (ĐTĐ)']],
['Thần kinh',['Tăng áp lực nội sọ','(nôn vọt, đau đầu)','Viêm màng não','Migraine','Chóng mặt tiền đình']],
['Chuyển hóa – nội tiết',['Nhiễm toan ceton ĐTĐ','Tăng ure, tăng calci','Suy thượng thận','Có thai, nghén nặng']],
['Thuốc – khác',['Hóa trị, opioid, digoxin','Rượu, ngộ độc','Nhồi máu cơ tim thành dưới','Tâm lý, chứng ăn uống']]],
['Nôn ra máu / dịch bã cà phê, nôn ra phân','Bụng chướng, đau dữ dội, phản ứng phúc mạc','Đau đầu dữ dội, cứng gáy, dấu thần kinh khu trú','Mất nước nặng, rối loạn điện giải'],
['Điện giải, ure, creatinin, đường huyết, ceton','βhCG ở phụ nữ tuổi sinh đẻ','Lipase, chức năng gan; ECG (>50 tuổi, ĐTĐ)','X-quang bụng đứng / CT bụng; CT sọ nếu báo động']),
'Nôn có thể xuất phát từ tiêu hóa, thần kinh, chuyển hóa hoặc thuốc. Luôn thử thai ở phụ nữ tuổi sinh đẻ, làm ECG ở người lớn tuổi hoặc ĐTĐ (nhồi máu thành dưới).');

X('nuotkho',F('Tiếp cận nuốt khó','Vị trí: hầu họng (khó bắt đầu nuốt) hay thực quản (vướng sau xương ức)?',[
['Hầu họng',['Đột quỵ, Parkinson, ALS','Nhược cơ, viêm đa cơ','Túi thừa Zenker','Sặc, ho khi nuốt,','trào ngược lên mũi']],
['Thực quản – cơ học',['Chất RẮN, tiến triển nhanh:','ung thư thực quản','Hẹp do trào ngược, vòng','Schatzki, viêm TQ ái toan','Chèn ép từ ngoài']],
['Thực quản – vận động',['Cả rắn và LỎNG từ đầu:','co thắt tâm vị (achalasia)','Co thắt TQ lan tỏa','Xơ cứng bì']]],
['Sụt cân, thiếu máu, nôn ra máu','Nuốt khó tiến triển nhanh ở người >50 tuổi','Viên thức ăn mắc kẹt – không nuốt được nước bọt','Viêm phổi hít tái diễn'],
['Nội soi thực quản – dạ dày (đầu tay) + sinh thiết','Chụp thực quản cản quang (Zenker, achalasia)','Đo áp lực thực quản độ phân giải cao','Đánh giá nuốt (đột quỵ) trước khi cho ăn đường miệng']),
'Phân biệt nuốt khó hầu họng và thực quản; ở thực quản, nuốt khó với chất rắn tiến triển gợi ý tắc cơ học (ung thư), cả rắn và lỏng từ đầu gợi ý rối loạn vận động (co thắt tâm vị).');

X('tieuchaytc',F('Tiếp cận tiêu chảy','Cấp (<14 ngày) hay mạn (>4 tuần)? Phân nước hay có máu?',[
['Cấp – phân nước',['Virus (Rota, Noro)','Tả, E. coli sinh độc tố','Ngộ độc thức ăn','(độc tố tụ cầu: 1–6 giờ)','Thuốc, kháng sinh']],
['Cấp – có máu (lỵ)',['Shigella, Campylobacter','Salmonella, EHEC','Lỵ amip','C. difficile (sau KS)','Thiếu máu cục bộ ĐT']],
['Mạn',['Hội chứng ruột kích thích','Viêm ruột mạn (Crohn, UC)','Kém hấp thu: celiac, tụy','Cường giáp, ung thư ĐT','Lao ruột, HIV']]],
['Mất nước nặng, tụt HA, thiểu niệu','Phân máu, sốt cao, đau bụng nhiều','>65 tuổi, suy giảm miễn dịch, mới dùng KS','Mạn: sụt cân, tiêu chảy về đêm, thiếu máu, >50 tuổi'],
['Đánh giá mất nước; điện giải, ure, creatinin','Soi – cấy phân khi có máu, sốt, kéo dài','Độc tố C. difficile nếu mới dùng kháng sinh','Mạn: calprotectin phân, TSH, nội soi đại tràng']),
'Phân loại tiêu chảy theo thời gian và tính chất phân. Bù nước là trọng tâm; kháng sinh chỉ khi lỵ, nghi tả nặng hoặc cơ địa nguy cơ.');

X('taoboncn',F('Tiếp cận táo bón','Mới xuất hiện hay mạn tính? Có dấu hiệu báo động?',[
['Chức năng (hay gặp)',['Táo bón chức năng','Ruột kích thích thể táo bón','Rối loạn đại tiện','(co thắt sàn chậu)']],
['Thực thể',['Ung thư đại trực tràng','Hẹp, trĩ, nứt hậu môn','Tắc ruột']],
['Toàn thân – thuốc',['Suy giáp, tăng calci, hạ kali','ĐTĐ, Parkinson, tổn thương tủy','Opioid, kháng cholinergic,','sắt, chẹn kênh calci','Ít vận động, ít xơ, ít nước']]],
['Khởi phát mới ở người >50 tuổi','Phân máu, thiếu máu thiếu sắt, sụt cân','Tiền sử gia đình ung thư đại trực tràng','Bí trung đại tiện, bụng chướng, nôn → tắc ruột'],
['Thăm trực tràng (bắt buộc)','Công thức máu, TSH, calci, đường huyết','Nội soi đại tràng nếu có báo động','X-quang bụng (ứ phân, tắc ruột)']),
'Phần lớn táo bón là chức năng hoặc do thuốc. Táo bón mới khởi phát ở người lớn tuổi hoặc có dấu hiệu báo động cần nội soi đại tràng để loại trừ ung thư.');

X('tieumau',F('Tiếp cận tiểu máu','Tiểu máu thật? (loại trừ myoglobin, Hb, thuốc, kinh nguyệt)',[
['Cầu thận',['Hồng cầu biến dạng, trụ HC','Protein niệu kèm theo','Bệnh thận IgA','Viêm cầu thận sau nhiễm','liên cầu, lupus, ANCA']],
['Thận – ngoài cầu thận',['Sỏi thận','U thận','Thận đa nang','Nhồi máu thận','Hoại tử nhú thận']],
['Đường niệu dưới',['Viêm bàng quang','Ung thư bàng quang','(hút thuốc, >40 tuổi)','Tăng sinh / ung thư','tiền liệt tuyến']]],
['Tiểu máu đại thể không đau ở người >40 tuổi → ung thư','Tiểu máu kèm phù, tăng HA, creatinin tăng','Cục máu đông gây bí tiểu','Đau quặn thận kèm sốt (thận ứ mủ)'],
['Tổng phân tích nước tiểu + soi cặn (HC biến dạng)','Creatinin, protein/creatinin niệu, cấy nước tiểu','Siêu âm hệ tiết niệu; CT tiết niệu (urography)','Soi bàng quang nếu nguy cơ ung thư']),
'Phân biệt tiểu máu nguồn gốc cầu thận (hồng cầu biến dạng, trụ hồng cầu, protein niệu) với ngoài cầu thận. Tiểu máu đại thể không đau ở người trên 40 tuổi phải nghĩ đến ung thư đường niệu.');

X('thieunieu',F('Tiếp cận thiểu niệu – vô niệu','<0,5 ml/kg/giờ ×6 giờ (thiểu niệu); <100 ml/24 giờ (vô niệu)',[
['Trước thận',['Mất nước, chảy máu','Sốc, suy tim','Xơ gan (HC gan thận)','NSAID, ức chế men chuyển','Na niệu <20, FENa <1%']],
['Tại thận',['Hoại tử ống thận cấp','(thiếu máu, thuốc cản quang,','aminoglycosid, tiêu cơ vân)','Viêm cầu thận cấp','Viêm thận kẽ do thuốc']],
['Sau thận',['Bí tiểu: phì đại tiền liệt','tuyến, cục máu đông','Sỏi niệu quản hai bên','U vùng chậu','Ống thông tiểu tắc']]],
['Kali >6,5 mmol/L hoặc thay đổi ECG','Phù phổi, quá tải dịch không đáp ứng lợi tiểu','Toan chuyển hóa nặng (pH <7,15)','Ure rất cao: viêm màng ngoài tim, bệnh não'],
['Đặt / bơm rửa ống thông tiểu; siêu âm bàng quang','Siêu âm thận (ứ nước?)','Creatinin, ure, điện giải, khí máu','Tổng phân tích nước tiểu, Na niệu, FENa/FEUrea']),
'Tiếp cận thiểu niệu theo ba nhóm trước thận – tại thận – sau thận. Luôn loại trừ tắc nghẽn bằng ống thông tiểu và siêu âm; nhận diện chỉ định lọc máu cấp cứu.');

X('sutcan',F('Tiếp cận sụt cân không chủ ý','>5% cân nặng trong 6–12 tháng',[
['Ác tính',['Ung thư tiêu hóa, phổi','Gan, tụy','U lympho, bạch cầu']],
['Nội tiết – chuyển hóa',['Cường giáp','Đái tháo đường','Suy thượng thận']],
['Nhiễm trùng',['Lao','HIV','Ký sinh trùng']],
['Khác',['Trầm cảm, sa sút trí tuệ','COPD, suy tim mạn','Kém hấp thu, viêm ruột','Răng miệng, thuốc, rượu']]],
['Sốt, mồ hôi đêm, hạch to','Ho ra máu, nuốt khó, phân đen, thiếu máu','Khối sờ được','Sụt cân nhanh >10% trong 6 tháng'],
['Công thức máu, máu lắng/CRP, chức năng gan – thận','TSH, HbA1c, albumin, HIV','X-quang ngực, siêu âm bụng','Nội soi tiêu hóa / CT theo định hướng lâm sàng']),
'Sụt cân không chủ ý trên 5% cần tìm nguyên nhân ác tính, nội tiết, nhiễm trùng (lao, HIV) và tâm thần – thần kinh. Ở người cao tuổi, trầm cảm và vấn đề răng miệng là nguyên nhân thường gặp.');

X('metmoi',F('Tiếp cận mệt mỏi','Mệt mỏi hay yếu cơ thật sự? Kéo dài bao lâu?',[
['Thực thể',['Thiếu máu','Suy giáp, ĐTĐ,','suy thượng thận','Suy tim, COPD, suy thận','Viêm gan, ung thư']],
['Tâm thần – giấc ngủ',['Trầm cảm, lo âu','Ngưng thở khi ngủ','Mất ngủ, làm ca đêm']],
['Thuốc – lối sống',['Chẹn beta, an thần,','kháng histamin','Rượu, chất kích thích','Quá tải công việc']],
['Khác',['Hội chứng mệt mỏi mạn','Sau nhiễm virus','Đau xơ cơ']]],
['Sụt cân, sốt, mồ hôi đêm','Yếu cơ khách quan (không chỉ mệt)','Khó thở khi gắng sức, đau ngực','Ý tưởng tự sát (sàng lọc trầm cảm)'],
['Công thức máu, ferritin, máu lắng/CRP','TSH, đường huyết, HbA1c, điện giải, calci','Chức năng gan – thận, tổng phân tích nước tiểu','PHQ-9; STOP-BANG (ngưng thở khi ngủ)']),
'Mệt mỏi là triệu chứng không đặc hiệu: tìm nguyên nhân thực thể bằng bộ xét nghiệm cơ bản, đồng thời sàng lọc trầm cảm và rối loạn giấc ngủ. Phân biệt với yếu cơ thật sự.');

X('daukhop',F('Tiếp cận đau khớp','Một khớp hay nhiều khớp? Viêm hay cơ học?',[
['Một khớp – cấp',['Viêm khớp nhiễm khuẩn','(cấp cứu!)','Gút, giả gút','Chấn thương, chảy máu','khớp']],
['Nhiều khớp – viêm',['Viêm khớp dạng thấp','(nhỏ, đối xứng, cứng sáng','>1 giờ)','Lupus, viêm khớp vảy nến','Viêm cột sống dính khớp','Viêm khớp sau nhiễm (virus)']],
['Cơ học – không viêm',['Thoái hóa khớp: đau khi','vận động, cứng sáng','<30 phút, khớp gối, háng,','ngón xa','Đau xơ cơ, viêm gân']]],
['Một khớp sưng nóng đỏ kèm sốt → chọc hút dịch khớp','Không chịu tải được sau chấn thương','Triệu chứng toàn thân: sốt, sụt cân, ban','Yếu cơ, tê bì – nghĩ chèn ép thần kinh'],
['Chọc dịch khớp: tế bào, nhuộm Gram, cấy, tinh thể','Máu lắng/CRP, acid uric, RF, anti-CCP, ANA','X-quang khớp; siêu âm khớp','HLA-B27 khi nghi viêm cột sống']),
'Hai câu hỏi then chốt: một khớp hay nhiều khớp, viêm hay cơ học. Một khớp sưng nóng đỏ cấp phải loại trừ viêm khớp nhiễm khuẩn bằng chọc hút dịch khớp.');

X('ngua',F('Tiếp cận ngứa toàn thân','Có tổn thương da tiên phát không?',[
['Bệnh da',['Mày đay, chàm','Ghẻ (ngứa về đêm,','kẽ ngón, lây người nhà)','Vảy nến, khô da','(người cao tuổi)']],
['Bệnh toàn thân',['Ứ mật: PBC, tắc mật,','ứ mật thai kỳ','Suy thận mạn','Cường / suy giáp','Thiếu sắt']],
['Huyết học – ung thư',['U lympho Hodgkin','Đa hồng cầu (ngứa','sau tắm nước ấm)','Ung thư tạng đặc']],
['Thần kinh – thuốc',['Opioid, thuốc','Bệnh thần kinh','Tâm lý (chẩn đoán','loại trừ)']]],
['Sụt cân, sốt, mồ hôi đêm, hạch to','Vàng da, nước tiểu sẫm','Ngứa kéo dài >6 tuần không rõ nguyên nhân','Ngứa ở 3 tháng cuối thai kỳ (lòng bàn tay – chân)'],
['Công thức máu, ferritin','Chức năng gan (ALP, GGT, bilirubin), acid mật','Ure, creatinin, TSH, đường huyết','X-quang ngực / siêu âm bụng nếu nghi ác tính']),
'Ngứa không có tổn thương da tiên phát gợi ý nguyên nhân toàn thân: ứ mật, suy thận, nội tiết, huyết học hoặc ung thư (Hodgkin). Đừng bỏ sót ghẻ.');

X('hachto',F('Tiếp cận hạch to','Khu trú hay toàn thân? Đặc điểm hạch?',[
['Nhiễm trùng',['Viêm hạch phản ứng','Lao hạch (cổ, dò mủ)','EBV, CMV, HIV','Mèo cào, giang mai']],
['Ác tính',['U lympho','Bạch cầu cấp / mạn','Di căn: thượng đòn trái','(ổ bụng), cổ (vùng đầu cổ)']],
['Tự miễn – khác',['Lupus, viêm khớp dạng thấp','Sarcoidosis','Kikuchi','Thuốc (phenytoin)']]],
['Hạch >2 cm, cứng, dính, không đau','Hạch thượng đòn ở bất kỳ tuổi nào','Kéo dài >4–6 tuần không giảm','Triệu chứng B: sốt, mồ hôi đêm, sụt cân >10%'],
['Công thức máu + phết máu ngoại vi, LDH','Siêu âm hạch; X-quang ngực','HIV, EBV, Mantoux / IGRA','Sinh thiết TRỌN hạch (hạch to nhất)']),
'Hạch to khu trú thường do nhiễm trùng vùng dẫn lưu. Hạch thượng đòn, cứng, dính, kéo dài hoặc kèm triệu chứng B cần sinh thiết trọn hạch.');

X('vangda',F('Tiếp cận hội chứng vàng da','Bilirubin gián tiếp hay trực tiếp ưu thế?',[
['Trước gan (gián tiếp)',['Tan máu','Gilbert','Tái hấp thu khối máu tụ','Thiếu máu hồng cầu to']],
['Tại gan (hỗn hợp)',['Viêm gan virus, rượu, thuốc','Xơ gan','Ứ mật trong gan: PBC,','nhiễm trùng huyết, thai kỳ']],
['Sau gan (trực tiếp)',['Sỏi ống mật chủ','Ung thư đầu tụy,','đường mật, bóng Vater','Viêm đường mật xơ hóa']]],
['Tam chứng Charcot: sốt – đau HSP – vàng da','INR tăng, lơ mơ → suy gan cấp','Vàng da không đau, túi mật to (Courvoisier)','Thiếu máu nặng, tiểu Hb'],
['Bilirubin TP/TT, AST/ALT, ALP/GGT, INR, albumin','Công thức máu, hồng cầu lưới, LDH, haptoglobin','HBsAg, anti-HCV, IgM anti-HAV/HEV','Siêu âm: đường mật giãn → MRCP / ERCP / CT']),
'Phân loại vàng da theo vị trí: trước gan (tan máu), tại gan, sau gan (tắc mật). Siêu âm đường mật quyết định hướng tiếp theo.');

X('xhth',F('Tiếp cận xuất huyết tiêu hóa','Trên (trên góc Treitz) hay dưới?',[
['XHTH trên',['Nôn máu, phân đen','Loét dạ dày – tá tràng','Giãn TM thực quản (xơ gan)','Mallory–Weiss','Ung thư, viêm trợt','Ure/creatinin tăng']],
['XHTH dưới',['Phân máu đỏ tươi','Trĩ, túi thừa đại tràng','Ung thư đại trực tràng','Viêm ruột, thiếu máu ĐT','Dị dạng mạch']],
['Đánh giá mức độ',['Glasgow–Blatchford:','=0 → ngoại trú được','Rockall sau nội soi','Forrest (loét)','Shock index >1 = nặng']]],
['Mạch >100, HA tâm thu <100, da lạnh','Hb giảm nhanh, cần truyền máu','Xơ gan (nghi vỡ giãn TM)','Phân máu đỏ lượng lớn kèm tụt HA → XHTH trên ồ ạt'],
['2 đường truyền lớn, nhóm máu, Hb, đông máu','Truyền máu khi Hb <7 g/dL (bệnh tim: <8)','PPI TM; xơ gan: terlipressin + KS dự phòng','Nội soi trong 24 giờ (xơ gan nặng: 12 giờ)']),
'Phân biệt xuất huyết tiêu hóa trên và dưới, đánh giá mức độ bằng thang Glasgow–Blatchford/Rockall. Hồi sức trước, nội soi sớm để chẩn đoán và cầm máu.');

X('hcxh',F('Tiếp cận hội chứng xuất huyết','Kiểu xuất huyết gợi ý cơ chế',[
['Tiểu cầu / thành mạch',['Chấm, nốt, mảng xuất huyết','Chảy máu niêm mạc:','chân răng, cam, rong kinh','Giảm TC: ITP, Dengue, BC cấp','Thành mạch: Schönlein–Henoch']],
['Đông máu',['Tụ máu sâu, chảy máu khớp','Chảy máu muộn sau nhổ răng','Hemophilia A/B','Thiếu vitamin K, suy gan','Thuốc chống đông']],
['Hỗn hợp',['Đông máu nội mạch rải rác','(nhiễm khuẩn huyết, sản khoa,','ung thư)','Bệnh von Willebrand']]],
['Xuất huyết não – màng não (đau đầu, lơ mơ)','Xuất huyết tiêu hóa, tiểu máu đại thể','Tiểu cầu <20 G/L, INR rất cao','Kèm sốt, thiếu máu tan máu, suy thận → TTP/HUS'],
['Công thức máu + phết máu (mảnh vỡ HC)','PT/INR, aPTT, fibrinogen, D-dimer','Chức năng gan; Dengue NS1/IgM','Định lượng yếu tố VIII/IX, vWF; tủy đồ nếu nghi']),
'Kiểu xuất huyết giúp định hướng cơ chế: xuất huyết dưới da – niêm mạc gợi ý tiểu cầu/thành mạch, tụ máu sâu và chảy máu khớp gợi ý rối loạn đông máu.');

X('hctanmau',F('Tiếp cận thiếu máu tan máu','Bằng chứng tan máu → Coombs trực tiếp',[
['Coombs (+): miễn dịch',['Tự miễn kháng thể nóng','(lupus, CLL, thuốc)','Ngưng kết tố lạnh','(Mycoplasma, EBV)','Truyền nhầm nhóm máu']],
['Coombs (–): tại HC',['Thalassemia (hay gặp ở VN)','Thiếu G6PD (sau thuốc,','đậu tằm)','Hồng cầu hình cầu','Bệnh HbE']],
['Coombs (–): ngoài HC',['Vi mạch: TTP, HUS, DIC','(mảnh vỡ hồng cầu)','Van tim cơ học','Sốt rét, nhiễm khuẩn','Rắn độc, ong đốt']]],
['Hb giảm nhanh, suy tim, tiểu Hb sẫm màu','Mảnh vỡ HC + giảm TC + suy thận/thần kinh → TTP','Tan máu cấp sau thuốc ở nam (G6PD)','Suy thận cấp kèm tiểu Hb'],
['Hồng cầu lưới, LDH, haptoglobin, bilirubin GT','Phết máu ngoại vi (mảnh vỡ, HC hình cầu)','Coombs trực tiếp','Điện di Hb, định lượng G6PD, ADAMTS13']),
'Bằng chứng tan máu (hồng cầu lưới tăng, LDH tăng, haptoglobin giảm, bilirubin gián tiếp tăng), sau đó phân loại bằng test Coombs trực tiếp.');

X('thieumau',F('Tiếp cận hội chứng thiếu máu','Phân loại theo MCV và hồng cầu lưới',[
['HC nhỏ (MCV <80 fL)',['Thiếu sắt (ferritin thấp)','Thalassemia (HC nhỏ','nhưng số lượng HC cao)','Bệnh mạn tính','Thiếu máu nguyên HC sắt']],
['HC bình thường (80–100)',['Mất máu cấp, tan máu','(hồng cầu lưới tăng)','Suy thận mạn, bệnh mạn','Suy tủy, xâm lấn tủy','(hồng cầu lưới giảm)']],
['HC to (MCV >100)',['Thiếu B12 / folat','Rượu, bệnh gan','Suy giáp','Rối loạn sinh tủy','Thuốc (methotrexat)']]],
['Hb <7 g/dL hoặc triệu chứng: đau ngực, khó thở','Thiếu máu kèm giảm 3 dòng (suy tủy, BC cấp)','Đang chảy máu, huyết động không ổn','Thiếu sắt ở nam / phụ nữ mãn kinh → nội soi'],
['Công thức máu: Hb, MCV, MCH, RDW','Hồng cầu lưới, phết máu ngoại vi','Ferritin, sắt, TIBC; B12, folat','Điện di Hb; tủy đồ nếu giảm 3 dòng']),
'Thiếu máu được phân loại theo MCV (hồng cầu nhỏ – bình thường – to) và đáp ứng hồng cầu lưới. Thiếu sắt ở nam giới hoặc phụ nữ mãn kinh cần tìm nguồn mất máu tiêu hóa.');
window.YK_FIG.daxanh=window.YK_FIG.thieumau;

X('thanhu',F('Hội chứng thận hư','Protein niệu >3,5 g/24 giờ + albumin <30 g/L ± phù, tăng lipid',[
['Nguyên phát',['Tổn thương tối thiểu','(trẻ em, đáp ứng corticoid)','Xơ hóa cầu thận ổ – đoạn','Bệnh cầu thận màng','(anti-PLA2R)']],
['Thứ phát',['Đái tháo đường','Lupus (class V)','Amyloidosis, đa u tủy','Viêm gan B, C; HIV','NSAID, thuốc']],
['Biến chứng',['Huyết khối (TM thận, TM sâu)','Nhiễm trùng (phế cầu)','Suy thận cấp','Tăng lipid máu','Suy dinh dưỡng']]],
['Đau hông lưng, tiểu máu đột ngột → huyết khối TM thận','Sốt, đau bụng → viêm phúc mạc nguyên phát','Thiểu niệu, creatinin tăng nhanh','Albumin <20 g/L (nguy cơ huyết khối cao)'],
['Protein/creatinin niệu, albumin, lipid máu','Creatinin, đường huyết, HbA1c','ANA, C3/C4, HBsAg, anti-HCV, HIV, anti-PLA2R','Siêu âm thận; sinh thiết thận ở người lớn']),
'Hội chứng thận hư gồm protein niệu ngưỡng thận hư, giảm albumin, phù và tăng lipid. Người lớn thường cần sinh thiết thận; luôn tìm nguyên nhân thứ phát và theo dõi huyết khối, nhiễm trùng.');

X('hcvct',F('Hội chứng viêm cầu thận','Tiểu máu (HC biến dạng, trụ HC) + phù + tăng HA ± suy thận',[
['Bổ thể GIẢM',['Sau nhiễm liên cầu','(1–3 tuần sau viêm họng)','Lupus','Viêm cầu thận màng tăng sinh','Cryoglobulin (viêm gan C)']],
['Bổ thể bình thường',['Bệnh thận IgA','(tiểu máu ngay sau nhiễm','virus đường hô hấp)','Viêm mạch ANCA','Anti-GBM (Goodpasture)']],
['Tiến triển nhanh (RPGN)',['Creatinin tăng gấp đôi','trong vài ngày – tuần','Liềm tế bào trên sinh thiết','→ cấp cứu thận học','Corticoid xung ± lọc HT']]],
['Creatinin tăng nhanh trong vài ngày','Ho ra máu kèm suy thận (hội chứng phổi – thận)','Tăng HA nặng, phù phổi, bệnh não','Thiểu niệu, tăng kali'],
['Tổng phân tích nước tiểu + soi cặn','Creatinin, protein/creatinin niệu','C3, C4, ASLO, ANA, anti-dsDNA, ANCA, anti-GBM','Sinh thiết thận (khẩn nếu RPGN)']),
'Hội chứng viêm cầu thận: tiểu máu nguồn gốc cầu thận, phù, tăng huyết áp. Định lượng bổ thể giúp phân loại; suy thận tiến triển nhanh là cấp cứu cần sinh thiết khẩn.');

X('hcure',F('Hội chứng ure máu cao','Suy thận nặng (thường MLCT <15) → tích tụ độc chất',[
['Thần kinh',['Mệt, lơ mơ, run vỗ cánh','Co giật, hôn mê','Bệnh đa dây thần kinh','Chân không yên']],
['Tim – phổi',['Viêm màng ngoài tim','(tiếng cọ)','Phù phổi, tràn dịch','màng phổi','Tăng HA']],
['Tiêu hóa – da',['Chán ăn, buồn nôn, nôn','Hơi thở mùi ure','Xuất huyết tiêu hóa','Ngứa, sương ure (hiếm)']],
['Huyết học – chuyển hóa',['Thiếu máu (giảm EPO)','Rối loạn chức năng TC','Toan chuyển hóa','Tăng K⁺, tăng phospho']]],
['Viêm màng ngoài tim do ure','Bệnh não do ure (lơ mơ, co giật)','Kali >6,5 mmol/L, toan nặng không đáp ứng','Quá tải dịch kháng lợi tiểu → LỌC MÁU CẤP'],
['Ure, creatinin, MLCT (eGFR)','Điện giải, khí máu, calci, phospho','Công thức máu; ECG (tăng K, viêm MNT)','Siêu âm thận (kích thước: cấp hay mạn)']),
'Hội chứng ure máu cao gồm biểu hiện đa cơ quan khi suy thận nặng. Viêm màng ngoài tim, bệnh não, tăng kali và quá tải dịch kháng trị là chỉ định lọc máu cấp cứu.');

X('nhiemtrungnd',F('Hội chứng nhiễm trùng – nhiễm độc','Sốt + toàn trạng nhiễm độc → tìm ổ nhiễm và đánh giá nhiễm khuẩn huyết',[
['Biểu hiện',['Sốt cao, rét run (hoặc hạ thân','nhiệt ở người già)','Môi khô, lưỡi bẩn, hơi thở hôi','Mệt lả, vật vã, li bì','Mạch nhanh, thở nhanh']],
['Tìm ổ nhiễm',['Hô hấp, tiết niệu, đường mật','Da – mô mềm, ổ áp xe','Màng não, nội tâm mạc','Ống thông, catheter','Melioidosis (ĐTĐ, VN)']],
['Nhiễm khuẩn huyết',['qSOFA: thở ≥22, HATT ≤100,','thay đổi ý thức','SOFA tăng ≥2 = nhiễm khuẩn','huyết','Sốc: vận mạch + lactat >2']]],
['Tụt HA, lactat >2 mmol/L','Rối loạn ý thức, thiểu niệu','Ban xuất huyết lan nhanh (não mô cầu)','Giảm bạch cầu hạt, suy giảm miễn dịch'],
['Cấy máu 2 mẫu trước KS; cấy bệnh phẩm ổ nhiễm','Công thức máu, CRP, procalcitonin, lactat','Chức năng gan – thận, đông máu, khí máu','Kháng sinh trong 1 giờ; bù dịch 30 ml/kg nếu tụt HA']),
'Hội chứng nhiễm trùng – nhiễm độc: sốt kèm toàn trạng nhiễm độc. Nhiệm vụ là tìm ổ nhiễm, đánh giá nhiễm khuẩn huyết (qSOFA/SOFA) và cho kháng sinh sớm trong giờ đầu.');

X('canu',F('Hội chứng cận u','Biểu hiện xa khối u, không do xâm lấn hay di căn',[
['Nội tiết',['SIADH (hạ Na) – UT phổi','tế bào nhỏ','Tăng calci (PTHrP) – UT','biểu mô vảy','Cushing do ACTH lạc chỗ','Hạ đường huyết (IGF-2)']],
['Thần kinh',['Lambert–Eaton (anti-VGCC)','Thoái hóa tiểu não','Viêm não hệ viền','Bệnh thần kinh cảm giác','(anti-Hu)']],
['Da – cơ',['Viêm da cơ','Gai đen ác tính','Leser–Trélat','Hồng ban hoại tử di chuyển','(u glucagon)']],
['Huyết học',['Trousseau: viêm TM di chuyển','(UT tụy)','Đa hồng cầu (UT thận, gan)','Đông máu nội mạch']]],
['Có thể xuất hiện TRƯỚC khi phát hiện u','Hạ Na hoặc tăng Ca nặng – rối loạn ý thức','Yếu cơ gốc chi cải thiện khi gắng sức (Lambert–Eaton)','Huyết khối không rõ nguyên nhân, tái diễn'],
['Điện giải, calci, đường huyết, cortisol/ACTH','Kháng thể cận u thần kinh (anti-Hu, Yo, VGCC)','CT ngực – bụng – chậu; PET-CT','Tầm soát ung thư theo tuổi, giới']),
'Hội chứng cận u là biểu hiện ở xa do hormon hoặc kháng thể của khối u gây ra, có thể xuất hiện trước khi u được phát hiện. Ung thư phổi tế bào nhỏ là nguyên nhân kinh điển.');

X('hctrungthat',F('Hội chứng trung thất','Triệu chứng do chèn ép cấu trúc trung thất + vị trí khối',[
['Trung thất trước',['"4T": Thymoma','Teratoma / u tế bào mầm','Thyroid (bướu chìm)','Terrible lymphoma']],
['Trung thất giữa',['Hạch: lao, sarcoidosis,','u lympho, di căn','Nang phế quản','Phình quai ĐMC']],
['Trung thất sau',['U thần kinh','(neurinoma, neuroblastoma)','Thực quản','Thoát vị hoành']],
['Chèn ép',['TM chủ trên: phù áo khoác','Khí quản: khó thở, khò khè','Thần kinh quặt ngược: khàn','Thần kinh hoành: nấc','Giao cảm: Horner']]],
['Hội chứng TM chủ trên: phù mặt – cổ, TM cổ nổi','Thở rít (chèn ép khí quản)','Nhược cơ đi kèm thymoma','Nguy cơ ngừng tim khi gây mê nằm ngửa (khối trước lớn)'],
['X-quang ngực thẳng – nghiêng','CT ngực có cản quang','AFP, βhCG (u tế bào mầm), LDH','Sinh thiết (CT hướng dẫn, nội soi trung thất)']),
'Hội chứng trung thất gồm triệu chứng chèn ép (tĩnh mạch chủ trên, khí quản, thần kinh) kèm khối u theo vị trí trước – giữa – sau. Trung thất trước nghĩ đến "4T".');

X('ngoaithap',F('Hội chứng ngoại tháp','Tổn thương hạch nền: giảm động hoặc tăng động',[
['Hội chứng Parkinson',['Run khi nghỉ (4–6 Hz)','"Vê thuốc lào"','Đơ cứng kiểu bánh xe răng cưa','Chậm vận động','Mất ổn định tư thế']],
['Tăng động',['Múa giật (Huntington,','Sydenham)','Múa vờn, múa vung','Loạn trương lực cơ','Run vô căn (khi tư thế)']],
['Nguyên nhân thứ phát',['Thuốc: an thần kinh,','metoclopramid','Nhồi máu ổ khuyết hạch nền','Wilson (người trẻ <40)','Ngộ độc CO, mangan']]],
['Sốt cao + đơ cứng + rối loạn ý thức sau thuốc an thần kinh','→ hội chứng an thần kinh ác tính (CK tăng)','Ngã sớm, liệt nhìn dọc → liệt trên nhân tiến triển','Khởi phát <40 tuổi → tầm soát Wilson'],
['Rà soát thuốc (ngưng thuốc gây ngoại tháp)','Ceruloplasmin, đồng niệu 24 giờ, vòng Kayser–Fleischer','MRI sọ não','Test đáp ứng levodopa']),
'Hội chứng ngoại tháp: giảm động (Parkinson: run khi nghỉ, đơ cứng, chậm vận động) hoặc tăng động (múa giật, loạn trương lực). Luôn rà soát thuốc và tầm soát Wilson ở người trẻ.');

X('hccuonggiap',F('Hội chứng cường giáp (nhiễm độc giáp)','TSH ↓, FT4 / FT3 ↑ → tìm nguyên nhân',[
['Triệu chứng',['Hồi hộp, nhịp nhanh, rung nhĩ','Sụt cân dù ăn nhiều','Run tay, sợ nóng, vã mồ hôi','Tiêu chảy, kinh thưa','Yếu cơ gốc chi']],
['Basedow',['Bướu lan tỏa có tiếng thổi','Lồi mắt, phù niêm trước','xương chày','TRAb (+)','Xạ hình: tăng bắt lan tỏa']],
['Nguyên nhân khác',['Bướu đa nhân / nhân độc','Viêm giáp bán cấp (đau,','xạ hình bắt giảm)','Viêm giáp sau sinh','Amiodaron, uống hormon']]],
['Cơn bão giáp: sốt >40°C, mạch >140, kích động','Rung nhĩ đáp ứng thất nhanh, suy tim','Liệt chu kỳ hạ kali (nam giới châu Á)','Lồi mắt đe dọa thị lực'],
['TSH, FT4, FT3','TRAb; siêu âm tuyến giáp (Doppler)','Xạ hình tuyến giáp (Tc-99m / I-131)','ECG, công thức máu, chức năng gan trước ATD']),
'Hội chứng cường giáp: TSH giảm, FT4/FT3 tăng. Phân biệt Basedow (TRAb dương, xạ hình tăng bắt lan tỏa) với viêm giáp (xạ hình bắt giảm) và bướu nhân độc.');
})();
