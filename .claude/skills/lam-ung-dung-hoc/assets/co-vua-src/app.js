/*@@CORE*/
// ================= CHESS ENGINE =================
const FILES='abcdefgh';
const KN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const KG=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const DIAG=[[-1,-1],[-1,1],[1,-1],[1,1]], ORTH=[[-1,0],[1,0],[0,-1],[0,1]];
const isW=p=>p===p.toUpperCase();
const colorOf=p=>p?(isW(p)?'w':'b'):null;
const sqName=i=>FILES[i&7]+(8-(i>>3));
function startPos(){
  const rows=['rnbqkbnr','pppppppp','........','........','........','........','PPPPPPPP','RNBQKBNR'];
  const b=[];for(const r of rows)for(const c of r)b.push(c==='.'?null:c);
  return {b,turn:'w',castle:{K:1,Q:1,k:1,q:1},ep:-1};
}
function attacked(pos,sq,by){
  const b=pos.b,r=sq>>3,c=sq&7,W=by==='w';
  const pr=W?r+1:r-1;
  if(pr>=0&&pr<8)for(const dc of [-1,1]){const cc=c+dc;if(cc>=0&&cc<8&&b[pr*8+cc]===(W?'P':'p'))return true;}
  const N=W?'N':'n',K=W?'K':'k',B=W?'B':'b',R=W?'R':'r',Q=W?'Q':'q';
  for(const [dr,dc] of KN){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===N)return true;}
  for(const [dr,dc] of KG){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===K)return true;}
  for(const [dirs,P1] of [[DIAG,B],[ORTH,R]]){
    for(const [dr,dc] of dirs){let rr=r+dr,cc=c+dc;
      while(rr>=0&&rr<8&&cc>=0&&cc<8){const p=b[rr*8+cc];if(p){if(p===P1||p===Q)return true;break;}rr+=dr;cc+=dc;}}
  }
  return false;
}
function inCheck(pos,color){const k=pos.b.indexOf(color==='w'?'K':'k');return k>=0&&attacked(pos,k,color==='w'?'b':'w');}
function make(pos,m){
  const np={b:pos.b.slice(),turn:pos.turn==='w'?'b':'w',castle:Object.assign({},pos.castle),ep:-1};
  const b=np.b,p=b[m.from],W=isW(p);
  b[m.to]=m.promo?(W?m.promo.toUpperCase():m.promo):p;b[m.from]=null;
  if(m.ep)b[(m.from&~7)+(m.to&7)]=null;
  if(m.castle==='K'){b[m.to-1]=b[m.to+1];b[m.to+1]=null;}
  if(m.castle==='Q'){b[m.to+1]=b[m.to-2];b[m.to-2]=null;}
  if(m.double)np.ep=(m.from+m.to)/2;
  if(p==='K'){np.castle.K=0;np.castle.Q=0;}
  if(p==='k'){np.castle.k=0;np.castle.q=0;}
  for(const s of [m.from,m.to]){if(s===63)np.castle.K=0;if(s===56)np.castle.Q=0;if(s===7)np.castle.k=0;if(s===0)np.castle.q=0;}
  return np;
}
function gen(pos){
  const b=pos.b,us=pos.turn,them=us==='w'?'b':'w',out=[];
  const add=(f,t,x)=>{const m={from:f,to:t,piece:b[f],capture:!!b[t],cap:b[t]};if(x)Object.assign(m,x);out.push(m);};
  for(let sq=0;sq<64;sq++){
    const p=b[sq];if(!p||colorOf(p)!==us)continue;
    const r=sq>>3,c=sq&7,t=p.toLowerCase();
    if(t==='p'){
      const d=us==='w'?-1:1,start=us==='w'?6:1,last=us==='w'?0:7,r1=r+d;
      const addP=to=>{if(r1===last){for(const pr of ['q','r','b','n'])add(sq,to,{promo:pr});}else add(sq,to);};
      if(r1>=0&&r1<8&&!b[r1*8+c]){addP(r1*8+c);if(r===start&&!b[(r+2*d)*8+c])add(sq,(r+2*d)*8+c,{double:true});}
      for(const dc of [-1,1]){const cc=c+dc;if(cc<0||cc>7||r1<0||r1>7)continue;const to=r1*8+cc;
        if(b[to]&&colorOf(b[to])===them)addP(to);
        else if(to===pos.ep)add(sq,to,{ep:true,capture:true,cap:us==='w'?'p':'P'});}
    }else if(t==='n'||t==='k'){
      for(const [dr,dc] of (t==='n'?KN:KG)){const rr=r+dr,cc=c+dc;if(rr<0||rr>7||cc<0||cc>7)continue;const to=rr*8+cc;if(!b[to]||colorOf(b[to])===them)add(sq,to);}
      if(t==='k'){
        const home=us==='w'?60:4;
        if(sq===home&&!attacked(pos,home,them)){
          const R=us==='w'?'R':'r',ks=us==='w'?'K':'k',qs=us==='w'?'Q':'q';
          if(pos.castle[ks]&&!b[home+1]&&!b[home+2]&&b[home+3]===R&&!attacked(pos,home+1,them)&&!attacked(pos,home+2,them))add(sq,home+2,{castle:'K'});
          if(pos.castle[qs]&&!b[home-1]&&!b[home-2]&&!b[home-3]&&b[home-4]===R&&!attacked(pos,home-1,them)&&!attacked(pos,home-2,them))add(sq,home-2,{castle:'Q'});
        }
      }
    }else{
      const dirs=t==='b'?DIAG:t==='r'?ORTH:DIAG.concat(ORTH);
      for(const [dr,dc] of dirs){let rr=r+dr,cc=c+dc;
        while(rr>=0&&rr<8&&cc>=0&&cc<8){const to=rr*8+cc;if(b[to]){if(colorOf(b[to])===them)add(sq,to);break;}add(sq,to);rr+=dr;cc+=dc;}}
    }
  }
  return out.filter(m=>!inCheck(make(pos,m),us));
}
function toSan(pos,m,all){
  let s;
  if(m.castle)s=m.castle==='K'?'O-O':'O-O-O';
  else{
    const t=m.piece.toUpperCase();
    if(t==='P'){s=(m.capture?FILES[m.from&7]+'x':'')+sqName(m.to)+(m.promo?'='+m.promo.toUpperCase():'');}
    else{
      s=t;
      const amb=all.filter(o=>o!==m&&o.piece===m.piece&&o.to===m.to);
      if(amb.length){
        const sf=amb.some(o=>(o.from&7)===(m.from&7)),sr=amb.some(o=>(o.from>>3)===(m.from>>3));
        if(!sf)s+=FILES[m.from&7];else if(!sr)s+=(8-(m.from>>3));else s+=sqName(m.from);
      }
      s+=(m.capture?'x':'')+sqName(m.to);
    }
  }
  const np=make(pos,m);
  if(inCheck(np,np.turn))s+=gen(np).length?'+':'#';
  return s;
}
function legal(pos){const ms=gen(pos);for(const m of ms)m.san=toSan(pos,m,ms);return ms;}
const norm=s=>s.replace(/[+#!?]/g,'').replace(/0/g,'O').trim();
function findMove(pos,san){const n=norm(san);return legal(pos).find(m=>norm(m.san)===n);}

// ================= OPENING DATA =================
const OS5='e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3';   // Sicilian Mở sau 5.Nc3
const NC ='e4 c5 Nf3 Nc6 d4 cxd4 Nxd4';           // 2...Nc6
const E6 ='e4 c5 Nf3 e6 d4 cxd4 Nxd4';            // 2...e6

const LIB=[
{sec:'Phòng thủ Sicilian (1.e4 c5)',star:true,sic:true,groups:[
 {n:'Najdorf (5...a6)',side:'b',desc:'Biến thể nổi tiếng và sắc bén nhất của Sicilian.',lines:[
  {n:'6.Bg5 – Biến chính',m:`${OS5} a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7 g4 b5`,
   plan:'<b>Trắng</b>: đẩy g4-g5 đuổi Mã f6, sau đó f5 phá tốt e6 và tấn công Vua Đen.<br><b>Đen</b>: phản công cánh Hậu (nơi Vua Trắng nhập thành) bằng ...b5-b4 đuổi Mã c3, ...Bb7 đánh tốt e4, cột c nửa mở cho Xe.'},
  {n:'6.Bg5 – Tốt độc (Poisoned Pawn)',m:`${OS5} a6 Bg5 e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6`,
   plan:'Đen ăn tốt b2 và giữ được hơn quân nhưng Hậu bị đuổi. <b>Trắng</b> thí tốt để phát triển nhanh, mở cột f tấn công. <b>Đen</b> phải phòng thủ chính xác rồi tận dụng tốt thừa. Biến lý thuyết rất nặng – học kỹ từng nước!'},
  {n:'6.Be3 – Tấn công Anh (6...e5)',m:`${OS5} a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4 b5 g5 b4`,
   plan:'Nhập thành khác cánh → cuộc đua tấn công. <b>Trắng</b>: g4-g5, h4-h5. <b>Đen</b>: ...b5-b4, ...a5-a4, Xe vào cột c. Đen luôn phải kiểm soát ô d5 (Tượng e6, Mã d7-f6).'},
  {n:'6.Be3 – Tấn công Anh (6...e6)',m:`${OS5} a6 Be3 e6 f3 b5 Qd2 Nbd7 g4 h6 O-O-O Bb7 h4 b4`,
   plan:'Cấu trúc Scheveningen. ...h6 làm chậm g5. <b>Đen</b> phản công nhanh bằng ...b4, ...d5 hoặc ...Nc5. <b>Trắng</b> phá bằng g5 (có thể thí quân).'},
  {n:'6.Be2 – Biến cổ điển',m:`${OS5} a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6 Qd2 Nbd7 a4 Rc8`,
   plan:'Thế cờ chiến lược. <b>Trắng</b> chiếm ô d5 (Nd5) và chơi a4 hạn chế ...b5. <b>Đen</b> dùng cột c, tìm thời điểm đẩy ...d5 để giải phóng.'},
  {n:'6.Bc4 – Tấn công Fischer–Sozin',m:`${OS5} a6 Bc4 e6 Bb3 b5 O-O Be7 Qf3 Qc7 Qg3 O-O Bh6 Ne8`,
   plan:'<b>Trắng</b> nhắm vào ô e6/g7 bằng Tượng b3 và Hậu g3, có thể thí quân ở e6. <b>Đen</b> phòng thủ chặt rồi ...b4, ...Bb7 phản công tốt e4.'},
 ]},
 {n:'Rồng – Dragon (5...g6)',side:'b',desc:'Tượng g7 trên đường chéo dài – vũ khí phản công cực mạnh.',lines:[
  {n:'Tấn công Nam Tư – 9.Bc4',m:`${OS5} g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 h4 h5`,
   plan:'<b>Trắng</b>: h4-h5, Bh6 đổi Tượng g7 rồi chiếu hết dọc cột h. <b>Đen</b>: ...h5 chặn tấn công, Mã e5-c4, Xe c8 – thường thí đổi chất ...Rxc3 phá vỡ thế Vua Trắng.'},
  {n:'Tấn công Nam Tư – 9.O-O-O d5',m:`${OS5} g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6 Bd4 e5 Bc5 Be6`,
   plan:'Đen phá trung tâm ngay bằng thí tốt ...d5. Quân Đen hoạt động mạnh, cột b mở chĩa vào Vua Trắng. Trắng phải chơi chính xác (Ne4, h4...).'},
  {n:'Rồng cổ điển – 6.Be2',m:`${OS5} g6 Be2 Bg7 O-O O-O Be3 Nc6 Nb3 Be6 f4 Qc8`,
   plan:'Thế yên tĩnh hơn. Đen phát triển nhẹ nhàng, nhắm ...d5 hoặc ...Bc4 đổi Tượng; Trắng có thể f5 đuổi Tượng e6.'},
  {n:'Rồng cấp tốc – Maroczy Bind',m:`${NC} g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Bd7 Qd2 Nxd4 Bxd4 Bc6`,
   plan:'Trắng siết không gian bằng tốt c4–e4. Đen đổi quân để giảm áp lực, chuẩn bị ...a5, ...Nd7-c5 và phá bằng ...b5 hoặc ...f5.'},
  {n:'Rồng cấp tốc – 5.Nc3',m:`${NC} g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 d6 f3 Bd7 Qd2 Nxd4 Bxd4 b5`,
   plan:'Đen thường đổi Mã d4 rồi phản công bằng ...b5-b4, ...a5-a4 đuổi Tượng b3.'},
 ]},
 {n:'Scheveningen & Cổ điển',side:'b',desc:'Cấu trúc d6–e6 vững chắc và hệ thống ...Nc6 cổ điển.',lines:[
  {n:'Scheveningen – Tấn công Keres',m:`${OS5} e6 g4 h6 h4 Nc6 Rg1 h5 gxh5 Nxh5 Bg5 Nf6`,
   plan:'Trắng đẩy tốt g ngay nước 6 để đuổi Mã f6. Đen trả đòn bằng ...h6/...h5 tranh ô và giữ Mã hoạt động.'},
  {n:'Scheveningen – Biến cổ điển',m:`${OS5} e6 Be2 Be7 O-O O-O f4 Nc6 Be3 a6 a4 Qc7 Kh1 Re8`,
   plan:'<b>Trắng</b>: Qe1-g3, f5 hoặc e5 tấn công cánh Vua. <b>Đen</b>: giữ vững, chờ phá ...e5 hoặc ...d5, Xe e8 giữ e6.'},
  {n:'Cổ điển – Richter–Rauzer',m:`${OS5} Nc6 Bg5 e6 Qd2 a6 O-O-O Bd7 f4 b5`,
   plan:'Trắng ghim Mã f6, nhập thành cánh Hậu, tấn công bằng f4–e5. Đen phản công ...b5-b4, có thể chấp nhận tốt chồng f sau Bxf6.'},
  {n:'Cổ điển – Sozin/Velimirović',m:`${OS5} Nc6 Bc4 e6 Be3 Be7 Qe2 a6 O-O-O Qc7 Bb3 Na5 g4 b5`,
   plan:'Tấn công Velimirović: Trắng đẩy g4-g5 và hay thí quân ở e6/d5. Đen đổi Tượng b3 bằng Mã a5 và phản công ...b4.'},
 ]},
 {n:'Sveshnikov & Kalashnikov (...Nc6, ...e5)',side:'b',desc:'Đen chấp nhận điểm yếu d5 đổi lấy hoạt tính.',lines:[
  {n:'Sveshnikov – 9.Bxf6 (biến chính)',m:`${NC} Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5 Bd3 Be6 O-O Bxd5 exd5 Ne7`,
   plan:'Đen có cặp Tượng, tốt f5 phá trung tâm. Trắng giữ ô d5 và Mã a3 tìm đường về (c2-e3). Đen nhắm ...Bg7, ...e4, ...f4.'},
  {n:'Sveshnikov – 9.Nd5',m:`${NC} Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5 a4 bxa4 Rxa4 a5`,
   plan:'Thế chiến lược: Trắng giữ Mã d5 mạnh và đánh cánh Hậu (a4). Đen đổi Tượng đen, chơi ...Rb8, ...g6/...f5.'},
  {n:'Kalashnikov',m:`${NC} e5 Nb5 d6 N1c3 a6 Na3 b5 Nd5 Nge7`,
   plan:'Giống Sveshnikov nhưng Mã g8 có thể ra e7. Đen chơi ...Nxd5, ...f5 phá trung tâm.'},
 ]},
 {n:'Taimanov, Kan & Bốn Mã (2...e6)',side:'b',desc:'Hệ thống ...e6 linh hoạt, ít lý thuyết bắt buộc.',lines:[
  {n:'Taimanov – Tấn công Anh',m:`${E6} Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3 Ne5 Nb3 b5`,
   plan:'Hậu c7 + Tượng b4 gây áp lực lên c3/e4. Đen phản công nhanh cánh Hậu bằng ...b5-b4, Mã e5-c4.'},
  {n:'Taimanov – 5.Nb5',m:`${E6} Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3 Be7 Be2 O-O O-O b6`,
   plan:'Trắng tạo cấu trúc Maroczy (c4+e4). Đen chơi "nhím" (Hedgehog): ...b6, ...Bb7, chờ phá ...d5 hoặc ...b5.'},
  {n:'Kan – 5.Bd3',m:`${E6} a6 Bd3 Nf6 O-O Qc7 Qe2 d6 c4 g6 Nc3 Bg7 Rd1 O-O`,
   plan:'Đen phát triển Tượng ra g7, cấu trúc nhím. Trắng giữ không gian; Đen chờ ...Nbd7, ...b6 và phá ...b5/...d5.'},
  {n:'Sicilian Bốn Mã',m:`${E6} Nf6 Nc3 Nc6 Ndb5 Bb4 a3 Bxc3+ Nxc3 d5 exd5 exd5 Bd3 O-O O-O`,
   plan:'Đen có tốt d5 cô lập nhưng quân hoạt động tốt. Trắng có cặp Tượng, nhắm vào tốt d5.'},
 ]},
 {n:'Chống Sicilian (Anti-Sicilian)',side:'b',desc:'Các cách Trắng tránh Sicilian Mở – Đen cần biết cách đối phó.',lines:[
  {n:'Alapin 2.c3 – 2...Nf6',m:'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7',
   plan:'Đen tấn công tốt e5 ngay, đổi quân để giảm sức ép. Trắng thường có tốt d4 cô lập; Đen phong tỏa ô d5.'},
  {n:'Alapin 2.c3 – 2...d5',m:'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6 Be3 cxd4 cxd4 Be7',
   plan:'Hậu Đen ra sớm nhưng an toàn vì c3 lấy ô của Mã. Đen gây áp lực lên tốt d4 cô lập.'},
  {n:'Gambit Smith–Morra',m:'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 h3 O-O',
   plan:'Đen nhận tốt, phát triển chắc chắn (...e6, ...Be7), đóng cột d bằng ...e5. Hơn 1 tốt nếu sống sót qua giai đoạn đầu.'},
  {n:'Sicilian Đóng',m:'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e6 Qd2 Rb8 Nge2 Nd4 O-O b5',
   plan:'Trắng chuẩn bị f4-f5 tấn công cánh Vua. Đen phản công cánh Hậu: ...Rb8, ...b5-b4, Mã d4 chiếm tiền đồn.'},
  {n:'Tấn công Grand Prix',m:'e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O Nxb5 Nxb5 d6',
   plan:'Đen đổi lấy Tượng b5 bằng Mã d4, có cặp Tượng. Sau đó ...a6 đuổi Mã, ...Nf6, ...O-O.'},
  {n:'Rossolimo 3.Bb5',m:'e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 dxc6 d3 Qe7 Nbd2 Nf6',
   plan:'Đen có cặp Tượng nhưng tốt chồng c. Đen kiểm soát d4 bằng ...e5, ...c4 và chơi ...Nd7-f8-e6.'},
  {n:'Biến Moscow 3.Bb5+ Bd7',m:'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 O-O',
   plan:'Đổi Tượng sớm, Trắng lập cấu trúc Maroczy. Đen chơi ...Rfc8, ...a6, ...b5 phá thế bind.'},
  {n:'Biến Moscow 3.Bb5+ Nd7',m:'e4 c5 Nf3 d6 Bb5+ Nd7 d4 Nf6 Nc3 cxd4 Qxd4 e5 Qd3 h6 O-O Be7',
   plan:'Đen giữ cặp Tượng, ...a6 đuổi Tượng b5, ...b5 chiếm không gian.'},
 ]},
]},
{sec:'Khai cuộc mở (1.e4 e5)',groups:[
 {n:'Ý & Hai Mã',side:'w',desc:'Tượng c4 nhắm vào ô yếu f7.',lines:[
  {n:'Giuoco Piano (Pianissimo)',m:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3',
   plan:'Thế chậm, chiến lược. Trắng chuẩn bị Nbd2-f1-g3, d4. Đen chơi ...h6, ...Re8, ...Be6.'},
  {n:'Hai Mã – 4.Ng5',m:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6',
   plan:'Đen thí tốt để phát triển nhanh và đuổi quân Trắng. Đừng đi ...Nxd5? – Trắng có Nxf7 (Fried Liver)!'},
  {n:'Gambit Evans',m:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7',
   plan:'Trắng thí tốt b để đánh trung tâm bằng c3–d4 nhanh. Đen phải phát triển an toàn rồi trả tốt khi cần.'},
 ]},
 {n:'Ruy Lopez (Tây Ban Nha)',side:'w',desc:'3.Bb5 – khai cuộc cổ điển nhất.',lines:[
  {n:'Ruy Lopez đóng – Chigorin',m:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7',
   plan:'Trắng: Nbd2-f1-g3, d5 chiếm không gian, tấn công cánh Vua. Đen: phản công cánh Hậu ...c4, ...Nc6.'},
  {n:'Phòng thủ Berlin',side:'b',m:'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8',
   plan:'"Bức tường Berlin": đổi Hậu sớm, Đen có cặp Tượng và thế rất khó phá. Trắng có đa số tốt cánh Vua.'},
  {n:'Tấn công Marshall',side:'b',m:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3',
   plan:'Đen thí tốt để tấn công dữ dội vào Vua Trắng: ...Bg4, ...Rae8. Trắng phải phòng thủ cực kỳ chính xác.'},
 ]},
 {n:'Scotch, Petrov & khác',side:'w',desc:'',lines:[
  {n:'Khai cuộc Scotch',m:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6',
   plan:'Trắng mở trung tâm sớm, đẩy e5 chiếm không gian. Đen phản công tốt c4 và phát triển ...g6, ...Bg7.'},
  {n:'Phòng thủ Petrov',side:'b',m:'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4',
   plan:'Khai cuộc đối xứng vững chắc. Lưu ý: không ăn ngay 3...Nxe4? vì 4.Qe2! Đen giữ Mã e4 tiền đồn.'},
  {n:'Phòng thủ Philidor',side:'b',m:'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4',
   plan:'Đen giữ tốt e5 vững chắc, thế cờ thụ động nhưng chắc chắn. Kế hoạch ...b6, ...Bb7, ...Re8.'},
  {n:'Gambit Vua – Kieseritzky',m:'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4 Nh5',
   plan:'Trắng thí tốt f để mở cột f và chiếm trung tâm. Đen giữ tốt thừa nhưng phải cẩn thận ô f7.'},
  {n:'Khai cuộc Vienna',m:'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5',
   plan:'Trắng chuẩn bị f4 như Gambit Vua nhưng đã phát triển Mã. Đen phản công ở trung tâm bằng ...d5.'},
 ]},
]},
{sec:'Phòng thủ khác chống 1.e4',groups:[
 {n:'Phòng thủ Pháp (1...e6)',side:'b',desc:'Vững chắc, phản công trung tâm bằng ...c5.',lines:[
  {n:'Winawer',m:'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4',
   plan:'Đen thí tốt cánh Vua để phản công trung tâm và cột c. Cực kỳ sắc bén.'},
  {n:'Biến Tiến (Advance)',m:'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5',
   plan:'Đen tấn công chuỗi tốt Trắng ở gốc d4, khóa cánh Hậu bằng ...c4 và chiếm ô b3.'},
  {n:'Tarrasch',m:'e4 e6 d4 d5 Nd2 c5 exd5 Qxd5 Ngf3 cxd4 Bc4 Qd6 O-O Nf6 Nb3 Nc6 Nbxd4 Nxd4 Nxd4 a6',
   plan:'Đen chấp nhận Hậu ra sớm, Trắng dẫn phát triển. Đen chơi ...Be7, ...O-O, ...e5 cân bằng.'},
  {n:'Cổ điển – Steinitz',m:'e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5',
   plan:'Đen phá chuỗi tốt bằng ...c5 và ...f6. Trắng tấn công cánh Vua.'},
 ]},
 {n:'Caro-Kann (1...c6)',side:'b',desc:'Chuẩn bị ...d5 mà không khóa Tượng c8.',lines:[
  {n:'Biến Tiến (Advance)',m:'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Nd7 O-O Ne7',
   plan:'Tượng f5 ra ngoài chuỗi tốt trước khi đi ...e6. Đen phá bằng ...c5.'},
  {n:'Biến cổ điển 4...Bf5',m:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7',
   plan:'Thế cờ rất vững. Trắng chiếm không gian cánh Vua (h5); Đen nhập thành và phá bằng ...c5.'},
  {n:'Tấn công Panov',m:'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O O-O',
   plan:'Trắng có tốt d4 cô lập (IQP) và thế tấn công. Đen phong tỏa ô d5 và đổi quân.'},
 ]},
 {n:'Các phòng thủ khác',side:'b',desc:'',lines:[
  {n:'Scandinavian 2...Qxd5',m:'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4',
   plan:'Hậu đứng a5 an toàn, Đen phát triển Tượng ra ngoài rồi đóng thế bằng ...c6/...e6.'},
  {n:'Pirc – Tấn công Áo',m:'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Na6 O-O c5 d5 Rb8',
   plan:'Đen để Trắng chiếm trung tâm bằng 3 tốt rồi phản công bằng ...c5 và ...b5.'},
  {n:'Alekhine – Biến hiện đại',m:'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 h3 Bh5 Nc3 O-O Be3 d5',
   plan:'Đen mời tốt Trắng tiến lên rồi tấn công chúng. ...d5 khóa trung tâm, Đen chơi cánh Hậu.'},
 ]},
]},
{sec:'Khai cuộc Hậu (1.d4)',groups:[
 {n:'Gambit Hậu (1.d4 d5 2.c4)',side:'b',desc:'',lines:[
  {n:'QGD – Biến chính thống',m:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5',
   plan:'Đen giải phóng thế cờ bằng đổi quân (...Nd5) rồi đẩy ...e5. Thế rất vững.'},
  {n:'QGD – Biến đổi (Trắng)',side:'w',m:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nge2 Re8',
   plan:'Trắng chuẩn bị "tấn công thiểu số" b4-b5 tạo điểm yếu ở c6, hoặc f3–e4 ở trung tâm.'},
  {n:'QGA – Gambit Hậu nhận (Trắng)',side:'w',m:'d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 dxc5 Qxd1 Rxd1 Bxc5',
   plan:'Trắng lấy lại tốt dễ dàng và dẫn phát triển. Có thể đổi Hậu sớm để chơi tàn cuộc dễ.'},
  {n:'Phòng thủ Slav',m:'d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7',
   plan:'Đen giữ Tượng c8 hoạt động (Bf5), cấu trúc rất vững. Trắng đẩy e4 khi được.'},
  {n:'Semi-Slav – Meran',m:'d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 O-O a6',
   plan:'Đen chiếm không gian cánh Hậu bằng ...b5, chuẩn bị ...c5 phá trung tâm.'},
 ]},
 {n:'Hệ Ấn Độ (1.d4 Nf6)',side:'b',desc:'',lines:[
  {n:'Nimzo-Ấn – Cổ điển 4.Qc2',m:'d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7 e3 d6',
   plan:'Trắng có cặp Tượng, Đen kiểm soát ô e4 bằng Tượng b7 và Mã f6.'},
  {n:'Nimzo-Ấn – Rubinstein 4.e3',m:'d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7',
   plan:'Đen gây sức ép lên tốt c3/d4. Trắng muốn đẩy e4 với cặp Tượng.'},
  {n:'Grünfeld – Biến đổi',m:'d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O',
   plan:'Trắng có trung tâm tốt lớn, Đen tấn công nó bằng quân: Tượng g7, ...c5, ...Nc6, ...Bg4.'},
  {n:'Queen\'s Indian',m:'d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5',
   plan:'Đen kiểm soát e4/d5 từ xa, cấu trúc chắc chắn.'},
  {n:'Benoni hiện đại',m:'d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8',
   plan:'Đen có đa số tốt cánh Hậu (...b5), Trắng có đa số trung tâm (e5). Rất năng động.'},
 ]},
 {n:'Hệ thống của Trắng',side:'w',desc:'',lines:[
  {n:'Hệ thống London',m:'d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6',
   plan:'Dựng thế "kim tự tháp" c3–d4–e3, Tượng f4 ra trước. Kế hoạch Ne5, Qe2, tấn công cánh Vua.'},
  {n:'Catalan',m:'d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7',
   plan:'Tượng g2 chĩa vào cánh Hậu Đen. Trắng gây sức ép lâu dài lên c6/b7.'},
  {n:'Hà Lan Leningrad (Đen)',side:'b',m:'d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 a5',
   plan:'Đen kiểm soát e4, kế hoạch ...e5, ...Qf7/...Qh5 tấn công cánh Vua.'},
 ]},
]},
{sec:'Phòng thủ Ấn Độ cổ – King\'s Indian (1.d4 Nf6 2.c4 g6)',star:true,groups:[
 {n:'KID Cổ điển (5.Nf3 O-O 6.Be2 e5)',side:'b',desc:'Hệ chính: Đen để Trắng chiếm trung tâm rồi phản công bằng ...e5 và ...f5.',lines:[
  {n:'Mar del Plata 9.Ne1',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5',
   plan:'Trung tâm khóa sau d5. <b>Trắng</b> tấn công cánh Hậu: c5, Nd3, cột c. <b>Đen</b> đánh thẳng vào Vua: ...f5-f4, ...g5-g4, ...Nf6, ...Ng6. Ai nhanh hơn sẽ thắng – cuộc đua kinh điển nhất của cờ vua.'},
  {n:'Bayonet 9.b4',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 Nh5 Re1 f5 Ng5 Nf6 Bf3 c6',
   plan:'<b>Trắng</b> lấy không gian cánh Hậu ngay bằng b4 rồi c5. <b>Đen</b> nhảy ...Nh5 để đẩy ...f5 sớm; Ng5 của Trắng nhắm ô e6. Đen phải kết hợp phòng thủ cánh Hậu với phản công cánh Vua.'},
  {n:'9.Nd2 – hệ a3-b4',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Nd2 a5 a3 Nd7 Rb1 f5 b4 Kh8',
   plan:'<b>Trắng</b> chuẩn bị b4 bằng a3 và Rb1. <b>Đen</b> chặn bằng ...a5, rồi ...f5 và ...Kh8 dọn đường cho Xe và Mã. Thế cờ chậm, nặng về kế hoạch.'},
  {n:'Petrosian 7.d5',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 a5 Bg5 h6 Bh4 Na6 Nd2 Qe8 O-O Nh7',
   plan:'<b>Trắng</b> khóa trung tâm ngay và ghim Mã f6 để làm chậm ...f5. <b>Đen</b> gỡ ghim bằng ...h6, ...Qe8, ...Nh7 rồi mới đẩy ...f5; Mã a6 sẵn sàng sang c5.'},
  {n:'Gligorić 7.Be3',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 Be3 Ng4 Bg5 f6 Bh4 Nc6 d5 Ne7 Nd2 h5',
   plan:'<b>Trắng</b> giữ linh hoạt trung tâm, Tượng e3 chặn ...Ng4. <b>Đen</b> đuổi Tượng bằng ...Ng4, ...f6, rồi ...h5, ...g5 giành không gian cánh Vua.'},
  {n:'Biến đổi 7.dxe5',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 Qxd8 Rxd8 Bg5 Re8 Nd5 Nxd5 cxd5 c6 Bc4 cxd5 Bxd5 Nd7',
   plan:'Đổi Hậu sớm, Trắng mong thế cờ tàn hơi tốt hơn. <b>Đen</b> chỉ cần phát triển chính xác (...Re8, ...c6, ...Nd7-f6/c5) là cân bằng – nắm kỹ để không thua oan.'},
 ]},
 {n:'Sämisch (5.f3)',side:'b',desc:'Trắng củng cố e4 bằng f3, thường nhập thành dài rồi tấn công cánh Vua.',lines:[
  {n:'6.Be3 e5 7.d5 – khóa trung tâm',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 c6 Qd2 cxd5 cxd5 a6',
   plan:'<b>Trắng</b>: Qd2, O-O-O, g4-h4-h5 mở cột h. <b>Đen</b>: mở cột c bằng ...cxd5, chuẩn bị ...b5 tấn công Vua Trắng ở cánh Hậu.'},
  {n:'Gambit 6...c5',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 dxc5 dxc5 Qxd8 Rxd8 Bxc5 Nc6',
   plan:'Đen thí tốt c5 để đổi Hậu và lấy hoạt tính: Mã c6, Tượng g7, Xe cột d – Trắng khó giữ được tốt thừa.'},
  {n:'Panno 6...Nc6',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 Nc6 Nge2 a6 Qd2 Rb8 h4 h5 O-O-O b5',
   plan:'<b>Đen</b> chuẩn bị ...b5 phá cánh Hậu nơi Vua Trắng nhập thành. <b>Trắng</b> đẩy h4-h5, g4 mở cột h. Đua tấn công hai cánh!'},
 ]},
 {n:'Bốn tốt & Averbakh',side:'b',desc:'Trắng xây trung tâm lớn (Bốn tốt) hoặc ghim sớm Bg5 (Averbakh).',lines:[
  {n:'Bốn tốt 5.f4 – biến chính',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Re8 e5 dxe5 fxe5 Ng4 Bg5 Qb6',
   plan:'Trắng đẩy tốt quá xa – <b>Đen</b> phá ngay bằng ...c5, ...e6, ...Re8 rồi đánh vào tốt e5. Thế cờ cực kỳ sắc, tính toán từng nước.'},
  {n:'Averbakh 6.Bg5',m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 h6 Be3 e6 Qd2 exd5 exd5 Kh7',
   plan:'<b>Trắng</b> dùng Bg5 chặn ...e5 và chuẩn bị Qd2 tấn công h6. <b>Đen</b> đáp ...c5 kiểu Benoni, ...h6 đuổi Tượng và ...Kh7 giữ cánh Vua.'},
 ]},
 {n:'Fianchetto (Trắng g3)',side:'b',desc:'Trắng phát triển Tượng g2 – thế cờ thầm lặng, nhiều chiến lược.',lines:[
  {n:'Cổ điển 6...Nbd7',m:'d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6 h3 Qb6',
   plan:'<b>Đen</b> giữ ...e5, ...c6 vững chắc, Hậu b6 gây sức ép lên d4/b2. <b>Trắng</b> có thêm không gian; cả hai tìm thời điểm đổi ở trung tâm.'},
  {n:'Panno – Yugoslav 6...Nc6',m:'d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6 d5 Na5 Nd2 c5 Qc2 Rb8 b3 b5',
   plan:'<b>Đen</b> phản công cánh Hậu bằng ...Na5, ...c5, ...Rb8, ...b5 – mở cột b. <b>Trắng</b> giữ chắc rồi tận dụng Tượng g2 trên đường chéo dài.'},
 ]},
 {n:'Ấn Độ cổ thật – Old Indian (2...d6)',side:'b',desc:'Đen chơi ...d6, ...e5 không fianchetto – đơn giản, dễ nhớ.',lines:[
  {n:'Hệ chính 3...e5',m:'d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 e4 Be7 Be2 O-O O-O c6 Re1 a6',
   plan:'<b>Đen</b> giữ trung tâm e5 bằng ...Nbd7, ...c6, rồi ...a6-b5 hoặc ...Re8, ...Bf8. <b>Trắng</b> có thêm không gian, thường đẩy d5 hoặc mở cột d.'},
 ]},
]},
{sec:'Khai cuộc cánh (1.c4, 1.Nf3)',groups:[
 {n:'Anh & Réti',side:'w',desc:'',lines:[
  {n:'Anh – Sicilian đảo ngược',m:'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O',
   plan:'Trắng chơi Sicilian với thêm 1 nước. Kế hoạch a3, b4 mở rộng cánh Hậu, Tượng g2 nhắm b7.'},
  {n:'Anh – Đối xứng',m:'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e6 O-O Nge7 d3 O-O',
   plan:'Thế cờ chiến lược, tranh ô d5. Trắng thường chơi a3, Rb1, b4.'},
  {n:'Khai cuộc Réti',m:'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6',
   plan:'Hai Tượng fianchetto kiểm soát trung tâm từ xa. Trắng linh hoạt chọn d4 hoặc e4 sau.'},
 ]},
]},
];

// Bình luận theo vị trí (chuỗi nước đi từ đầu)
const COMMENTS_RAW={
 'e4':'Trắng chiếm trung tâm, mở đường cho Hậu và Tượng f1 – nước khai cuộc phổ biến nhất.',
 'd4':'Trắng chiếm trung tâm bằng tốt Hậu – thường dẫn tới thế cờ chiến lược, đóng hơn 1.e4.',
 'c4':'Khai cuộc Anh: kiểm soát ô d5 từ cánh.',
 'Nf3':'Khai cuộc Réti: phát triển quân, chưa vội cam kết tốt trung tâm.',
 'e4 c5':'⭐ Phòng thủ Sicilian! Đen tranh ô d4 bằng tốt cánh, tạo thế cờ mất cân bằng – cách phản công mạnh nhất chống 1.e4.',
 'e4 c5 Nf3':'Nước chính: chuẩn bị d4 mở trung tâm (Sicilian Mở).',
 'e4 c5 Nf3 d6':'Kiểm soát ô e5, chuẩn bị ...Nf6. Con đường tới Najdorf, Rồng, Scheveningen, Cổ điển.',
 'e4 c5 Nf3 d6 d4':'Trắng mở trung tâm – Sicilian Mở.',
 'e4 c5 Nf3 d6 d4 cxd4':'Đen đổi tốt cánh (c) lấy tốt trung tâm (d): Đen thừa một tốt trung tâm và có cột c nửa mở.',
 'e4 c5 Nf3 d6 d4 cxd4 Nxd4':'Mã chiếm trung tâm, Trắng dẫn trước về phát triển và không gian.',
 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6':'Tấn công tốt e4, buộc Trắng phát triển Mã c3 để bảo vệ.',
 [OS5]:'Vị trí xuất phát của Sicilian Mở. Đen chọn hệ thống: ...a6 (Najdorf), ...g6 (Rồng), ...e6 (Scheveningen), ...Nc6 (Cổ điển).',
 [OS5+' a6']:'NAJDORF! Nước tinh tế: kiểm soát ô b5 (không cho Mã/Tượng Trắng vào), chuẩn bị ...e5 hoặc ...e6 và ...b5. Vũ khí của Fischer và Kasparov.',
 [OS5+' a6 Bg5']:'Biến chính sắc bén nhất: ghim Mã f6, chuẩn bị f4 và Qf3.',
 [OS5+' a6 Bg5 e6']:'Mở đường cho Tượng f8, chuẩn bị ...Be7 để gỡ ghim.',
 [OS5+' a6 Bg5 e6 f4']:'Trắng dọa e5 đuổi Mã f6 và mở cột f.',
 [OS5+' a6 Bg5 e6 f4 Qb6']:'Biến TỐT ĐỘC: Hậu Đen dọa ăn tốt b2 và tấn công Mã d4. Cực kỳ sắc bén!',
 [OS5+' a6 Bg5 e6 f4 Qb6 Qd2 Qxb2']:'Đen ăn tốt nhưng Hậu có thể bị vây – mỗi nước đều phải chính xác.',
 [OS5+' a6 Bg5 e6 f4 Be7']:'Phát triển, gỡ ghim. Đen chuẩn bị ...Qc7, ...Nbd7, ...b5.',
 [OS5+' a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O']:'Trắng nhập thành cánh Hậu – sẽ dùng tốt g, f tấn công.',
 [OS5+' a6 Be3']:'Tấn công Anh: kế hoạch f3, Qd2, O-O-O rồi g4-g5 tấn công cánh Vua.',
 [OS5+' a6 Be3 e5']:'Đẩy Mã d4 đi, chiếm không gian. Đổi lại ô d5 thành điểm yếu – Đen phải luôn canh ô này!',
 [OS5+' a6 Be3 e5 Nb3 Be6']:'Tượng kiểm soát ô d5 quan trọng.',
 [OS5+' a6 Be3 e6']:'Cấu trúc Scheveningen: Đen giữ thế linh hoạt, chuẩn bị ...b5.',
 [OS5+' a6 Be2']:'Biến cổ điển, yên tĩnh: Trắng nhập thành gần và chơi chiến lược.',
 [OS5+' a6 Bc4']:'Tấn công Fischer–Sozin: Tượng nhắm vào ô e6 và f7.',
 [OS5+' a6 Bc4 e6']:'Chặn đường chéo của Tượng c4.',
 [OS5+' g6']:'Biến RỒNG 🐉: Tượng sẽ lên g7, kiểm soát đường chéo dài a1–h8.',
 [OS5+' g6 Be3 Bg7 f3']:'Tấn công Nam Tư: f3 ngăn ...Ng4, chuẩn bị Qd2, O-O-O, h4-h5 mở cột h.',
 [OS5+' g6 Be3 Bg7 f3 O-O Qd2 Nc6']:'Hai bên sắp nhập thành khác cánh → cuộc đua tấn công!',
 [OS5+' g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5']:'Thí tốt phá trung tâm ngay – cách phản công sắc bén nhất.',
 [OS5+' g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4']:'Tượng kiểm soát ô d5 và nhắm ô f7.',
 [OS5+' g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8']:'Xe vào cột c nửa mở – chuẩn bị thí đổi chất ...Rxc3.',
 [OS5+' g6 Be2']:'Biến cổ điển: Trắng nhập thành gần, chơi chậm.',
 [OS5+' e6']:'Scheveningen: tốt d6–e6 tạo "trung tâm nhỏ" vững chắc và linh hoạt.',
 [OS5+' e6 g4']:'Tấn công Keres! Đẩy g4-g5 để đuổi Mã f6 ngay lập tức.',
 [OS5+' Nc6']:'Sicilian Cổ điển: phát triển tự nhiên, thêm áp lực lên d4.',
 [OS5+' Nc6 Bg5']:'Tấn công Richter–Rauzer: ghim Mã, chuẩn bị Qd2 và O-O-O.',
 [OS5+' Nc6 Bc4']:'Tấn công Sozin: Tượng nhắm ô e6/f7.',
 'e4 c5 Nf3 Nc6':'Phát triển Mã, giữ linh hoạt: Sveshnikov, Rồng cấp tốc, Kalashnikov...',
 [NC]:'Sicilian Mở với 2...Nc6.',
 [NC+' Nf6 Nc3 e5']:'SVESHNIKOV: Đen chấp nhận lỗ hổng d5 và tốt d6 lạc hậu để giành thời gian và quân hoạt động.',
 [NC+' Nf6 Nc3 e5 Ndb5']:'Mã dọa nhảy vào ô d6 – chiếu và chĩa vào nhiều quân.',
 [NC+' Nf6 Nc3 e5 Ndb5 d6']:'Chặn ô d6.',
 [NC+' Nf6 Nc3 e5 Ndb5 d6 Bg5']:'Ghim Mã f6 – chuẩn bị đổi để chiếm ô d5.',
 [NC+' Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5']:'Đen đuổi Mã ra biên a3 – quân này sẽ mất nhiều thời gian quay lại.',
 [NC+' Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6']:'Tốt chồng f nhưng Đen có cặp Tượng và sẽ phá trung tâm bằng ...f5.',
 [NC+' e5']:'Kalashnikov: giống Sveshnikov nhưng chưa đi ...Nf6.',
 [NC+' g6']:'Rồng cấp tốc: chưa đi ...d6 nên sau này Đen có thể đẩy thẳng ...d5, tiết kiệm một nước.',
 [NC+' g6 c4']:'Maroczy Bind: tốt c4+e4 siết chặt ô d5, Trắng chiếm không gian.',
 'e4 c5 Nf3 e6':'Hệ thống ...e6 (Taimanov, Kan, Bốn Mã): linh hoạt, cấu trúc vững chắc.',
 [E6+' Nc6']:'Taimanov: Mã c6 gây áp lực d4, Hậu thường lên c7.',
 [E6+' a6']:'Kan: ...a6 ngăn Nb5/Bb5, cực kỳ linh hoạt.',
 [E6+' Nf6 Nc3 Nc6']:'Sicilian Bốn Mã.',
 [E6+' Nf6 Nc3 Nc6 Ndb5 Bb4']:'Ghim Mã c3 và chuẩn bị ...d5.',
 'e4 c5 c3':'Alapin: chuẩn bị d4 để có trung tâm tốt hoàn chỉnh – tránh lý thuyết Sicilian Mở.',
 'e4 c5 c3 Nf6':'Tấn công e4 ngay, tận dụng việc c3 lấy mất ô của Mã b1.',
 'e4 c5 c3 d5':'Phá trung tâm; Hậu Đen ra d5 an toàn vì Trắng không có Nc3.',
 'e4 c5 d4 cxd4 c3':'Gambit Smith–Morra: thí tốt đổi lấy phát triển nhanh và các cột c, d mở.',
 'e4 c5 Nc3':'Chuẩn bị Sicilian Đóng (g3, Bg2) hoặc Grand Prix (f4).',
 'e4 c5 Nc3 Nc6 g3':'Sicilian Đóng: Trắng chơi chậm, sau đó tấn công cánh Vua bằng f4-f5.',
 'e4 c5 Nc3 Nc6 f4':'Tấn công Grand Prix: tốt f4 chuẩn bị tấn công nhanh cánh Vua.',
 'e4 c5 Nf3 Nc6 Bb5':'Rossolimo: dọa đổi Tượng lấy Mã c6 làm hỏng cấu trúc tốt Đen.',
 'e4 c5 Nf3 d6 Bb5':'Biến Moscow: chiếu sớm để đổi quân, tránh lý thuyết Najdorf/Rồng.',
 'e4 e5':'Đáp lại đối xứng, tranh trung tâm.',
 'e4 e5 Nf3':'Tấn công tốt e5 và phát triển quân.',
 'e4 e5 Nf3 Nc6':'Bảo vệ e5 bằng cách phát triển Mã.',
 'e4 e5 Nf3 Nc6 Bb5':'Ruy Lopez (Tây Ban Nha) – gây áp lực gián tiếp lên tốt e5 qua Mã c6.',
 'e4 e5 Nf3 Nc6 Bb5 a6':'Biến Morphy: hỏi Tượng ngay.',
 'e4 e5 Nf3 Nc6 Bb5 Nf6':'Phòng thủ Berlin – "bức tường" nổi tiếng của Kramnik.',
 'e4 e5 Nf3 Nc6 Bc4':'Khai cuộc Ý – Tượng nhắm ô f7 yếu.',
 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5':'Tấn công ô f7! Đen phải đáp ...d5.',
 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4':'Gambit Evans: thí tốt b để chiếm trung tâm với tempo.',
 'e4 e5 Nf3 Nc6 d4':'Khai cuộc Scotch – mở trung tâm ngay.',
 'e4 e5 Nf3 Nf6':'Phòng thủ Petrov – phản công đối xứng.',
 'e4 e5 Nf3 d6':'Phòng thủ Philidor – giữ e5 bằng tốt.',
 'e4 e5 f4':'Gambit Vua – thí tốt f để mở cột f và chiếm trung tâm.',
 'e4 e5 Nc3':'Khai cuộc Vienna.',
 'e4 e6':'Phòng thủ Pháp – vững chắc, chuẩn bị ...d5.',
 'e4 e6 d4 d5 Nc3 Bb4':'Winawer: ghim Mã c3, gây áp lực lên e4.',
 'e4 e6 d4 d5 e5':'Biến Tiến: Trắng chiếm không gian; Đen tấn công gốc chuỗi tốt bằng ...c5.',
 'e4 e6 d4 d5 Nd2':'Tarrasch: tránh ghim ...Bb4.',
 'e4 c6':'Caro-Kann – chuẩn bị ...d5 mà không khóa Tượng c8.',
 'e4 c6 d4 d5 e5':'Biến Tiến: Đen đưa Tượng ra f5 trước khi đi ...e6.',
 'e4 c6 d4 d5 exd5 cxd5 c4':'Tấn công Panov – dẫn tới thế tốt d cô lập.',
 'e4 d5':'Scandinavian – thách thức trung tâm ngay lập tức.',
 'e4 Nf6':'Phòng thủ Alekhine – mời Trắng đẩy tốt đi quá xa.',
 'e4 d6':'Pirc – để Trắng chiếm trung tâm rồi phản công.',
 'd4 d5':'Đối xứng – tranh trung tâm.',
 'd4 d5 c4':'Gambit Hậu – thí tốt c để kéo tốt d5 khỏi trung tâm.',
 'd4 d5 c4 e6':'QGD – giữ vững d5.',
 'd4 d5 c4 dxc4':'QGA – nhận gambit; Đen sẽ không cố giữ tốt mà phát triển nhanh.',
 'd4 d5 c4 c6':'Phòng thủ Slav – bảo vệ d5 mà vẫn để Tượng c8 tự do.',
 'd4 d5 Bf4':'Hệ thống London – dựng thế vững, dễ học.',
 'd4 Nf6':'Hệ thống Ấn Độ – kiểm soát e4 bằng quân.',
 'd4 Nf6 c4 g6':'Với ...g6: King\'s Indian hoặc Grünfeld.',
 'd4 Nf6 c4 g6 Nc3 Bg7 e4':'King\'s Indian – Đen nhường trung tâm, phản công bằng ...e5 hoặc ...c5.',
 'd4 Nf6 c4 g6 Nc3 d5':'Grünfeld – tấn công trung tâm Trắng bằng quân.',
 'd4 Nf6 c4 e6 Nc3 Bb4':'Nimzo-Ấn – ghim Mã c3, dọa làm hỏng cấu trúc tốt Trắng.',
 'd4 Nf6 c4 e6 Nf3 b6':'Queen\'s Indian – Tượng sẽ ra b7 hoặc a6.',
 'd4 Nf6 c4 e6 g3':'Catalan – Tượng g2 chĩa vào cánh Hậu.',
 'd4 Nf6 c4 c5 d5':'Benoni – mất cân bằng tốt, rất năng động.',
 'd4 f5':'Phòng thủ Hà Lan – tranh ô e4 từ cánh.',
};
/*@@ENDDATA*/
const COMMENTS={};for(const k in COMMENTS_RAW)COMMENTS[k.split(' ').map(norm).join(' ')]=COMMENTS_RAW[k];

// Build lines
const ALL=[],BUILD_ERR=[];
const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/gi,'-').toLowerCase();
function buildLine(str){
  let pos=startPos();const positions=[pos],moves=[],sans=[];
  for(const tk of str.trim().split(/\s+/)){
    const m=findMove(pos,tk);
    if(!m)throw new Error('Nước không hợp lệ "'+tk+'" sau: '+sans.join(' '));
    moves.push(m);sans.push(norm(m.san));pos=make(pos,m);positions.push(pos);
  }
  return {positions,moves,sans};
}
LIB.forEach(sec=>sec.groups.forEach(g=>{
  g.sec=sec;g.lines=g.lines.filter(l=>{
    try{Object.assign(l,buildLine(l.m));}catch(e){BUILD_ERR.push(g.n+' / '+l.n+': '+e.message);return false;}
    l.group=g;l.side=l.side||g.side;l.sic=!!sec.sic;l.id=slug(g.n+'_'+l.n);ALL.push(l);return true;
  });
}));
/*@@ENDCORE*/

// ---------- biểu tượng ----------
const ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC={
  target:ic('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),
  bulb:ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>'),
  book:ic('<path d="M12 6c-2-1.6-4.8-2-8-1.6v13.2c3.2-.4 6 0 8 1.6 2-1.6 4.8-2 8-1.6V4.4C16.8 4 14 4.4 12 6z"/><path d="M12 6v13.2"/>'),
  autoplay:ic('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>'),
  dice:ic('<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r=".8" fill="currentColor"/><circle cx="15" cy="15" r=".8" fill="currentColor"/><circle cx="15" cy="9" r=".8" fill="currentColor"/><circle cx="9" cy="15" r=".8" fill="currentColor"/>'),
  redo:ic('<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>'),
  next:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  first:ic('<path d="M6 5v14M18 6l-8 6 8 6z"/>'),
  prev:ic('<path d="M16 6l-8 6 8 6z"/>'),
  fwd:ic('<path d="M8 6l8 6-8 6z"/>'),
  last:ic('<path d="M18 5v14M6 6l8 6-8 6z"/>'),
  play:ic('<path d="M7 5l12 7-12 7z"/>'),
  pause:ic('<path d="M8 5v14M16 5v14"/>'),
  vol:ic('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>'),
  mute:ic('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9l4 6M21 9l-4 6"/>'),
  arrow:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check:ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>')
};

// ---------- hình minh họa: thế cờ đặc trưng của từng khai cuộc ----------
function keyPlyOf(l){
  const m=l.n.match(/(\d+)\.(\.\.)?\s*([A-Za-z][^\s–\-,()]*)/);
  if(m){const p=(+m[1]-1)*2+(m[2]?1:0);if(l.sans[p]&&l.sans[p]===norm(m[3]))return p+1;}
  return 0;
}
function groupKey(g){
  const ls=g.lines;if(!ls.length)return 0;
  const a=ls[0].sans;let k=0;
  while(k<a.length&&ls.every(l=>l.sans[k]===a[k]))k++;
  if(ls.length===1)k=keyPlyOf(ls[0])||Math.min(a.length,10);
  if(k<2)k=Math.min(a.length,2);
  return Math.min(k,a.length);
}
function lineKey(l){
  const k=keyPlyOf(l);if(k)return k;
  const g=groupKey(l.group);
  return l.group.lines.length>1?Math.min(l.sans.length,g+1):g;
}
function seqText(moves,k){
  let t='';for(let i=0;i<k;i++)t+=(i%2===0?(i?' ':'')+(i/2+1)+'.':' ')+moves[i].san;
  return t;
}
function diagram(pos,mv,flip,label){
  const W={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
  let s=`<svg viewBox="0 0 8 8" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||'Thế cờ'}">`;
  for(let sq=0;sq<64;sq++){
    const r=sq>>3,c=sq&7,x=flip?7-c:c,y=flip?7-r:r;
    s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${(r+c)%2?'#c8722f':'#f3d6a6'}"/>`;
    if(mv&&(mv.from===sq||mv.to===sq))s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#ffff33" fill-opacity=".45"/>`;
  }
  for(let sq=0;sq<64;sq++){
    const p=pos.b[sq];if(!p)continue;
    const r=sq>>3,c=sq&7,x=flip?7-c:c,y=flip?7-r:r,wt=isW(p);
    s+=`<use href="#pc-${wt?'w':'b'}${p.toLowerCase()}" x="${x+.04}" y="${y+.04}" width=".92" height=".92"/>`;
  }
  if(mv){
    const f={x:flip?7-(mv.from&7):(mv.from&7),y:flip?7-(mv.from>>3):(mv.from>>3)},t={x:flip?7-(mv.to&7):(mv.to&7),y:flip?7-(mv.to>>3):(mv.to>>3)};
    const x1=f.x+.5,y1=f.y+.5,x2=t.x+.5,y2=t.y+.5,len=Math.hypot(x2-x1,y2-y1),k=(len-.35)/len;
    s+=`<defs><marker id="dm" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="#2f6fd6"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x1+(x2-x1)*k}" y2="${y1+(y2-y1)*k}" stroke="#2f6fd6" stroke-width=".18" stroke-linecap="round" opacity=".9" marker-end="url(#dm)"/>`;
  }
  return s+'</svg>';
}

// Câu đố bẫy khai cuộc: m = các nước trước câu đố, s = lời giải (nước người giải đi trước, xen kẽ nước đáp của đối thủ)
const TRAPS=[
 {id:'t-fool',n:'Chiếu hết kẻ ngốc',k:'mate',lv:1,m:'f3 e5 g4',s:'Qh4#',d:'Trắng mở toang đường chéo e1–h4. Đen chiếu hết ngay ở nước thứ hai.'},
 {id:'t-scholar',n:'Chiếu hết học trò',k:'mate',lv:1,m:'e4 e5 Bc4 Nc6 Qh5 Nf6',s:'Qxf7#',d:'Hậu và Tượng cùng nhắm ô f7 chỉ có Vua bảo vệ.'},
 {id:'t-caro',n:'Chiếu hết ngạt thở trong Caro-Kann',k:'mate',lv:1,m:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6',s:'Nd6#',d:'Tốt e7 bị ghim vào Vua, Mã nhảy d6 chiếu hết.'},
 {id:'t-budapest',n:'Bẫy Budapest',k:'mate',lv:2,m:'d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4',s:'Nd3#',d:'Trắng tham ăn Tượng, quên rằng Vua e1 bị vây bởi chính quân mình.'},
 {id:'t-petrov',n:'Bẫy Petrov: chiếu mở',k:'win',lv:2,m:'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6',s:'Nc6+',d:'Mã rời e5 tạo chiếu mở bằng Hậu e2 và đồng thời đánh Hậu d8.'},
 {id:'t-siberian',n:'Bẫy Siberia (Smith-Morra)',k:'win',lv:2,m:'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3',s:'Nd4',d:'Mã d4 đánh Hậu e2 và mở đường cho đòn Qh2 chiếu hết.'},
 {id:'t-elephant',n:'Bẫy Con voi (Gambit Hậu)',k:'win',lv:2,m:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5',s:'Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8',d:'Bỏ Hậu để chiếu bằng Tượng b4, rồi lấy lại cả Hậu và hơn một Mã.'},
 {id:'t-lasker',n:'Bẫy Lasker (Phản gambit Albin)',k:'win',lv:3,m:'d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4',s:'exf2+ Ke2 fxg1=N+',d:'Phong cấp thành Mã có chiếu: nước phong cấp hiếm gặp nhất trong khai cuộc.'},
 {id:'t-legal',n:'Chiếu hết Légal',k:'mate',lv:3,m:'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6',s:'Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',d:'Bỏ Hậu để ba quân nhẹ chiếu hết Vua đen.'},
 {id:'t-blackburne',n:'Bẫy Blackburne Shilling',k:'mate',lv:3,m:'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5',s:'Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#',d:'Trắng ăn tốt e5 và phải trả giá: Hậu đen đánh g2, e4 rồi Mã chiếu hết.'},
 {id:'t-englund',n:'Bẫy Englund',k:'mate',lv:3,m:'d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3',s:'Bb4 Qd2 Bxc3 Qxc3 Qc1#',d:'Ghim Tượng c3 vào Vua rồi Hậu đen chiếu hết ở c1.'},
 {id:'t-noah',n:'Bẫy Con thuyền Nô-ê (Ruy Lopez)',k:'win',lv:3,m:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4',s:'c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4',d:'Chuỗi tốt a6–b5–c4 nhốt Tượng b3 như con thuyền mắc cạn.'}
];

// ---------- kho câu đố: mức độ, kỹ năng, câu đố mỗi ngày ----------
const SKILL={mate:'Chiếu hết',win:'Thắng quân',dev:'Phát triển quân',center:'Tranh chấp trung tâm',castle:'Nhập thành',trade:'Đổi quân, bắt quân',plan:'Kế hoạch trung cuộc'};
const LVN={1:'Cơ bản',2:'Nâng cao',3:'Cực khó'};
const PUZ=[];
TRAPS.forEach(t=>{
  try{
    const L=buildLine(t.m+' '+t.s),p=t.m.trim().split(/\s+/).length,side=p%2?'b':'w';
    const l=Object.assign(L,{n:t.n,id:'pz-'+t.id,side,plan:t.d,sic:false});
    l.group={n:'Bẫy khai cuộc',desc:t.d,sec:{sec:'Câu đố bẫy khai cuộc'},lines:[l],side};
    PUZ.push({id:t.id,line:l,start:p,end:L.sans.length,lv:t.lv,skill:t.k,trap:true,name:t.n,side});
  }catch(e){console.error(t.id,e);}
});
function skillOf(m){
  if(m.castle)return 'castle';if(m.san.endsWith('#'))return 'mate';if(m.capture)return 'trade';
  const t=m.piece.toLowerCase(),f=m.from&7,r=m.from>>3;
  if(t==='p'&&f>=2&&f<=5)return 'center';if((t==='n'||t==='b')&&(r===0||r===7))return 'dev';return 'plan';
}
ALL.forEach(l=>{
  const L=l.sans.length,ok=i=>(i%2===0)===(l.side==='w');
  const pick=(lo,hi,need,lv)=>{for(let i=Math.min(hi,L-need);i>=lo;i--)if(ok(i)){PUZ.push({id:l.id+'~'+lv,line:l,start:i,end:i+need,lv,skill:skillOf(l.moves[i]),name:l.group.n+' – '+l.n,side:l.side});return;}};
  pick(4,9,1,1);pick(8,17,3,2);pick(12,40,5,3);
});
let PZ={rating:800,solved:0,tried:0,streak:0,best:0,done:{},daily:{}};
try{Object.assign(PZ,JSON.parse(localStorage.getItem('okc_puzzle')||'{}'));}catch(e){}
PZ.done=PZ.done||{};PZ.daily=PZ.daily||{};
const savePZ=()=>{try{localStorage.setItem('okc_puzzle',JSON.stringify(PZ));}catch(e){}};
const PZF={lv:0,skill:''};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function dailyPZ(){
  const d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
  const pool=PUZ.filter(p=>p.lv>=2);return pool[(n*7919)%pool.length];
}
const pzPool=()=>PUZ.filter(p=>(!PZF.lv||p.lv===PZF.lv)&&(!PZF.skill||p.skill===PZF.skill));
function startPuzzle(pz,daily){
  if(!pz){const pool=pzPool(),fresh=pool.filter(p=>!PZ.done[p.id]);const src=fresh.length?fresh:pool;pz=src[Math.floor(Math.random()*src.length)];}
  const l=pz.line,p=pz.start;
  stopAuto();S.token++;S.mode='practice';
  const pre=l.sans.slice(0,p).join(' ');
  S.pLines=l.group.lines.filter(x=>x.sans.length>p&&x.sans.slice(0,p).join(' ')===pre);
  S.pTitle=pz.trap?pz.name:'Câu đố khai cuộc';S.line=l;
  S.positions=l.positions.slice(0,p+1);S.moves=l.moves.slice(0,p);S.hist=l.sans.slice(0,p);
  S.mistakes=0;S.usedHint=false;S.done=false;S.busy=false;S.lastOpp=null;S.side=pz.side;S.flip=false;resetUI();
  S.puzzle={pz,line:l,start:p,end:pz.end,daily:daily===true,chest:typeof daily==='string'?daily:null,n:PZ.tried+1};
  const k=Math.ceil((pz.end-p)/2),lm=l.moves[p-1];
  setStatus('your',`${pz.trap?`<b>${pz.name}.</b> `:''}${lm?`Đối thủ vừa đi <b>${fmtPly(p-1,lm.san)}</b>. `:''}${pz.skill==='mate'?'Hãy tìm đòn chiếu hết':pz.skill==='win'?'Hãy tìm đòn thắng quân':'Hãy tìm nước đi đúng lý thuyết'}${k>1?` (${k} nước)`:''}.`);
  renderAll();
}
function finishPuzzle(){
  S.done=true;S.busy=false;
  const ok=S.mistakes===0&&!S.usedHint,pz=S.puzzle.pz,gain=[0,8,12,20][pz.lv];
  PZ.tried++;
  if(ok){PZ.solved++;PZ.streak++;PZ.best=Math.max(PZ.best,PZ.streak);PZ.rating+=gain;PZ.done[pz.id]=1;}else{PZ.streak=0;PZ.rating=Math.max(100,PZ.rating-8);}
  if(ok&&S.puzzle.chest){PZ.chest[S.puzzle.chest]=1;}markDay();
  if(S.puzzle.daily)PZ.daily[today()]=ok?2:Math.max(PZ.daily[today()]||0,1);
  savePZ();snd(ok?'done':'ok');
  setStatus(ok?'done':'ok',ok?`<b>Chính xác!</b> ${pz.trap?pz.line.plan:`Đúng lý thuyết ${pz.line.group.n} – ${pz.line.n}.`} Điểm câu đố +${gain}.`
    :`Đã đi xong, nhưng có ${S.mistakes} lần sai${S.usedHint?' và dùng gợi ý':''}. Điểm câu đố −8. Thử giải lại để ghi nhớ nhé.`);
  renderAll();
}
function pzHub(){
  const dp=dailyPZ(),dd=PZ.daily[today()];
  const sk=Object.keys(SKILL).map(k=>{const all=PUZ.filter(p=>p.skill===k&&(!PZF.lv||p.lv===PZF.lv));if(!all.length)return '';const s=all.filter(p=>PZ.done[p.id]).length;
    return `<button class="sk ${PZF.skill===k?'on':''}" data-pzsk="${k}"><span>${SKILL[k]}</span><small>${s}/${all.length}</small><i><u style="width:${s/all.length*100}%"></u></i></button>`;}).join('');
  return `<button class="daily ${dd===2?'ok':''}" data-a="pdaily"><span class="dl">Câu đố hôm nay</span><span class="dn">${LVN[dp.lv]} · ${SKILL[dp.skill]}</span><span class="ds">${dd===2?'✓ Đã giải':dd===1?'Chưa giải trọn – thử lại':'Chưa giải'}</span></button>
    <div class="lvrow">${[0,1,2,3].map(v=>`<button data-pzlv="${v}" class="${PZF.lv===v?'on':''}">${v?LVN[v]:'Tất cả'}</button>`).join('')}</div>
    <div class="skills"><button class="sk ${!PZF.skill?'on':''}" data-pzsk=""><span>Mọi kỹ năng</span><small>${pzPool().filter(p=>PZ.done[p.id]).length}/${pzPool().length}</small></button>${sk}</div>`;
}

// ---------- đấu với máy ----------
const PV={p:100,n:320,b:330,r:500,q:900,k:0};
function evalW(pos){
  let s=0;const b=pos.b;
  for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const t=p.toLowerCase(),w=isW(p),r=i>>3,c=i&7;
    let v=PV[t];const cen=(3.5-Math.abs(c-3.5))+(3.5-Math.abs(r-3.5));
    if(t==='n'||t==='b')v+=cen*6;else if(t==='p')v+=(w?6-r:r-1)*5+((c===3||c===4)?cen*4:0);else if(t==='q')v+=cen*2;
    else if(t==='k')v+=((w?r===7:r===0)&&(c<=2||c>=6))?30:0;
    s+=w?v:-v;}
  return s;
}
const ordr=ms=>ms.sort((x,y)=>(y.capture?PV[y.cap.toLowerCase()]*10-PV[y.piece.toLowerCase()]:0)-(x.capture?PV[x.cap.toLowerCase()]*10-PV[x.piece.toLowerCase()]:0));
function search(pos,d,a,b,ply){
  const ms=gen(pos);if(!ms.length)return inCheck(pos,pos.turn)?-99999+ply:0;
  if(d<=0){const e=evalW(pos);return pos.turn==='w'?e:-e;}
  ordr(ms);for(const m of ms){const v=-search(make(pos,m),d-1,-b,-a,ply+1);if(v>a)a=v;if(a>=b)break;}
  return a;
}
function engineMove(pos,d,noise){
  const ms=ordr(gen(pos));let best=ms[0],a=-Infinity;
  for(const m of ms){const v=-search(make(pos,m),d-1,-Infinity,-a+(noise||0),1)+(noise?Math.random()*noise:0);if(v>a){a=v;best=m;}}
  return best;
}
let EYE=false;try{EYE=localStorage.getItem('okc_eye')==='1';}catch(e){}
let BOTLV='kha';try{BOTLV=localStorage.getItem('okc_botlv')||'kha';}catch(e){}
function inBook(){const h=S.hist.length;return ALL.some(x=>x.sans.length>=h&&S.hist.every((s,i)=>x.sans[i]===s));}
function bookNext(){
  const h=S.hist.length,L=S.line;
  if(L.sans.length>h&&S.hist.every((s,i)=>L.sans[i]===s))return {san:L.sans[h],src:'theo biến '+L.n};
  const c=ALL.filter(x=>x.sans.length>h&&S.hist.every((s,i)=>x.sans[i]===s));
  if(c.length){const x=c[Math.floor(Math.random()*c.length)];return {san:x.sans[h],src:'theo lý thuyết '+x.group.n};}
  return null;
}
function startBot(l){
  l=l||S.line;if(!ALL.includes(l))l=ALL.find(x=>x.id===S.lastReal)||ALL[0];stopAuto();S.token++;S.mode='bot';S.puzzle=null;S.line=l;
  S.positions=[startPos()];S.moves=[];S.hist=[];S.done=false;S.busy=false;S.side=effSide(l);S.hintMove=null;resetUI();
  setStatus('info',`Bạn cầm quân <b>${sideName(S.side)}</b>, máy chơi theo khai cuộc <b>${l.group.n} – ${l.n}</b>. Bấm con mắt để xem gợi ý từng nước.`);
  botStep();
}
function botHint(){
  S.hintMove=null;if(S.mode!=='bot'||S.done||curPos().turn!==S.side)return;
  const bk=bookNext();let m=bk&&findMove(curPos(),bk.san),src=bk&&bk.src;
  if(!m){const e=engineMove(curPos(),2);m=legal(curPos()).find(x=>x.from===e.from&&x.to===e.to&&x.promo===e.promo);src='máy gợi ý';}
  S.hintMove={m,src};S.arrows=EYE?[{from:m.from,to:m.to,c:'g'}]:[];
}
function botStep(){
  const pos=curPos(),ms=gen(pos);
  if(!ms.length){S.done=true;S.busy=false;const mate=inCheck(pos,pos.turn);
    setStatus(mate?(pos.turn===S.side?'bad':'done'):'info',mate?(pos.turn===S.side?'Máy chiếu hết. Thử ván mới nhé!':'<b>Bạn thắng!</b> Chiếu hết máy.'):'Hòa (hết nước đi).');snd(mate&&pos.turn!==S.side?'done':'ok');renderAll();return;}
  if(pos.turn===S.side){botHint();renderAll();return;}
  S.busy=true;renderAll();const tk=S.token;
  setTimeout(()=>{
    if(tk!==S.token)return;
    const p=curPos(),bk=bookNext();let m=bk&&findMove(p,bk.san);
    if(!m){const e=BOTLV==='de'?engineMove(p,1,140):engineMove(p,3);m=legal(p).find(x=>x.from===e.from&&x.to===e.to&&x.promo===e.promo);}
    else m=legal(p).find(x=>x.from===m.from&&x.to===m.to&&x.promo===m.promo);
    const h=S.hist.length;resetUI();pushPractice(m,true);S.busy=false;
    setStatus('opp',`Máy đi <b>${fmtPly(h,m.san)}</b> – ${descMove(m)}${bk?' (theo lý thuyết)':''}.`);
    botStep();
  },550);
}
function botUserMove(m,dragged){
  const h=S.hist.length,hm=S.hintMove&&S.hintMove.m,fromBook=!!bookNext();
  resetUI();pushPractice(m,!dragged);
  const same=hm&&hm.from===m.from&&hm.to===m.to;
  S.flash={sq:m.to,type:same||!fromBook?'ok':'bad'};
  setStatus(same?'ok':'your',`Bạn đi <b>${fmtPly(h,m.san)}</b>.${!same&&hm?` Gợi ý là <b>${fmtPly(h,hm.san)}</b> (${S.hintMove.src}).`:''}${fromBook&&!inBook()?' Bạn đã rời lý thuyết khai cuộc.':''}`);
  botStep();
}
function botUndo(){
  if(S.busy||S.moves.length<1)return;S.token++;
  let k=S.moves.length%2===(S.side==='w'?0:1)?2:1;k=Math.min(k,S.moves.length);
  S.moves.length-=k;S.hist.length-=k;S.positions.length-=k;S.done=false;resetUI();
  setStatus('info','Đã đi lại. Đến lượt bạn.');botStep();
}
function botPanel(){
  const opts=LIB.map(sec=>sec.groups.map(g=>`<optgroup label="${g.n}">${g.lines.map(l=>`<option value="${l.id}" ${l===S.line?'selected':''}>${l.n}</option>`).join('')}</optgroup>`).join('')).join('');
  return `<label class="sel"><span>Khai cuộc</span><select id="botOpen">${opts}</select></label>
    <label class="sel"><span>Sức máy</span><select id="botLv"><option value="de" ${BOTLV==='de'?'selected':''}>Dễ</option><option value="kha" ${BOTLV==='kha'?'selected':''}>Khá</option></select></label>`;
}

const EYEI=ic('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),EYEOFF=ic('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>');
function renderCoach(){
  const pos=curPos(),t=pos.turn,bh=$('bh'),pg=$('prog'),hb=$('bhint');hb.innerHTML='';
  if(S.puzzle){
    const pz=S.puzzle.pz;
    bh.innerHTML=`<i class="sqi ${S.side}"></i>${S.puzzle.daily?'Câu đố hôm nay':LVN[pz.lv]} · ${SKILL[pz.skill]}`;
    pg.innerHTML=`<span class="big">${PZ.rating}</span><span class="track"><i style="width:${PZ.tried?Math.round(PZ.solved/PZ.tried*100):0}%"></i></span><span class="side">${PZ.solved}/${PZ.tried} đúng <span class="flame">${PZ.streak?'Chuỗi '+PZ.streak:''}</span></span>`;
    return;
  }
  if(S.mode==='bot'){
    bh.innerHTML=`<i class="sqi ${t}"></i>${S.done?'Ván đã kết thúc':t===S.side?'Lượt của bạn':'Máy đang nghĩ…'}`;
    if(!S.done&&t===S.side&&S.hintMove)hb.innerHTML=`<button class="eye ${EYE?'on':''}" data-a="eye" type="button">${EYE?EYEI:EYEOFF}<span>${EYE?`Gợi ý: <b>${fmtPly(S.hist.length,S.hintMove.m.san)}</b> <small>(${S.hintMove.src})</small>`:'Bấm con mắt để xem gợi ý nước đi'}</span></button>`;
    const bk=inBook();
    pg.innerHTML=`<span class="side">Nước ${Math.ceil(S.hist.length/2)}</span><span class="track"><i style="width:${Math.min(100,S.hist.length/Math.max(1,S.line.sans.length)*100)}%"></i></span><span class="side">${bk?'Đang theo lý thuyết':'Đã rời lý thuyết'}</span>`;
    return;
  }
  bh.innerHTML=S.mode==='study'?`<i class="sqi ${t}"></i>${S.line.n}`:`<i class="sqi ${t}"></i>${t===S.side?'Lượt của bạn':'Đối thủ đi'}`;
  const len=S.line.moves.length,cur=S.mode==='study'?S.idx:S.hist.length;
  pg.innerHTML=`<span class="side">Nước ${cur}/${len}</span><span class="track"><i style="width:${len?cur/len*100:0}%"></i></span><span class="side">${S.mode==='study'?'Học':'Luyện tập'}</span>`;
}
// ---------- lộ trình các chặng (đường học uốn lượn) ----------
const UCOL=[['#58cc02','#46a302'],['#1cb0f6','#1899d6'],['#ce82ff','#a568cc'],['#ff9600','#e08600'],['#ff4b4b','#d93d3d'],['#2bdcc1','#1fb59d']];
let DAYS=[];try{DAYS=JSON.parse(localStorage.getItem('okc_days')||'[]')||[];}catch(e){}
function markDay(){const t=today();if(!DAYS.includes(t)){DAYS.push(t);DAYS=DAYS.slice(-400);try{localStorage.setItem('okc_days',JSON.stringify(DAYS));}catch(e){}}}
function streakDays(){let n=0;const d=new Date();for(;;){const k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(DAYS.includes(k)){n++;d.setDate(d.getDate()-1);}else if(n===0&&k===today()){d.setDate(d.getDate()-1);}else break;}return n;}
const xp=()=>ALL.reduce((s,l)=>s+(isRead(l)?10:0)+(mastery(l)>=1?10:0)+(mastery(l)===2?20:0),0)+PZ.solved*5;
PZ.chest=PZ.chest||{};
function pathNodes(){
  const units=[];let gi=0;
  LIB.forEach((sec,si)=>sec.groups.forEach(g=>{
    const nodes=[];
    g.lines.forEach((l,i)=>{nodes.push({type:'line',l,g,done:isRead(l)||mastery(l)>0,gold:mastery(l)===2});if(i===2&&g.lines.length>4)nodes.push({type:'chest',g,id:g.n+'#a',done:!!PZ.chest[g.n+'#a']});});
    nodes.push({type:'chest',g,id:g.n+'#b',done:!!PZ.chest[g.n+'#b']});
    nodes.push({type:'trophy',g,done:g.lines.every(l=>mastery(l)>=1)});
    units.push({g,sec,si,gi:gi++,nodes});
  }));
  let first=-1,k=0;units.forEach(u=>u.nodes.forEach(n=>{n.k=k++;if(first<0&&!n.done)first=n.k;}));
  units.forEach(u=>u.nodes.forEach(n=>{n.cur=n.k===first;n.lock=first>=0&&n.k>first&&!n.done;}));
  return units;
}
const CHEST='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 28h48v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#b86b1e"/><path d="M8 28a24 14 0 0 1 48 0z" fill="#d98a2b"/><path d="M8 28h48v6H8z" fill="#8a4b12"/><rect x="27" y="26" width="10" height="14" rx="2" fill="#ffd34d" stroke="#8a4b12" stroke-width="2"/><path d="M14 30v24M50 30v24" stroke="#8a4b12" stroke-width="3"/></svg>';
const TROPHY='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 10h24v14a12 12 0 0 1-24 0z" fill="#ffd34d" stroke="#c98c00" stroke-width="2"/><path d="M20 14H11a9 9 0 0 0 10 12M44 14h9a9 9 0 0 1-10 12" fill="none" stroke="#c98c00" stroke-width="3"/><path d="M28 36h8v8h-8z" fill="#e0a500"/><path d="M20 46h24v6H20z" fill="#c98c00"/><path d="M28 18l2 4 4 .6-3 3 .7 4-3.7-2-3.7 2 .7-4-3-3 4-.6z" fill="#fff6c9"/></svg>';
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="#52656d"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#52656d" stroke-width="2.6"/></svg>';
const OFFS=[0,52,104,52,0,-52,-104,-52];
const KNIGHT3D=(()=>{let ex='';for(let i=8;i>=1;i--)ex+=`<use href="#pc-wn" x="${14+i*0.55}" y="${4+i*0.75}" width="92" height="92" filter="url(#kext)"/>`;
  return `<svg class="k3d" viewBox="0 0 120 140" aria-hidden="true"><defs>
  <radialGradient id="kpedTop" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#cfd8e0"/><stop offset="1" stop-color="#8ea0b0"/></radialGradient>
  <linearGradient id="kpedSide" x1="0" x2="1"><stop offset="0" stop-color="#6f8293"/><stop offset=".45" stop-color="#c3ced8"/><stop offset="1" stop-color="#5d6f80"/></linearGradient>
  <linearGradient id="kshine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <filter id="kblur"><feGaussianBlur stdDeviation="2.5"/></filter><filter id="kext"><feColorMatrix values="0 0 0 0 .38  0 0 0 0 .45  0 0 0 0 .55  0 0 0 1 0"/></filter></defs>
  <ellipse cx="60" cy="131" rx="42" ry="8" fill="#0b3054" opacity=".45" filter="url(#kblur)"/>
  <path d="M22 112v10c0 6 17 10 38 10s38-4 38-10v-10z" fill="url(#kpedSide)"/>
  <ellipse cx="60" cy="112" rx="38" ry="10" fill="url(#kpedTop)" stroke="#8ea0b0" stroke-width="1"/>
  <g transform="translate(0 18)">${ex}<use href="#pc-wn" x="14" y="4" width="92" height="92"/>
  <path d="M50 22c-8 4-14 13-15 24 4-7 10-12 18-15z" fill="url(#kshine)" opacity=".8"/></g></svg>`;})();
const CL=[[20,46,15],[34,31,17],[54,24,20],[73,32,17],[84,48,14],[66,56,18],[42,58,19],[22,57,12]];
function cloud(fill,shade,line){
  const c=(dy,f)=>CL.map(([x,y,r])=>`<circle cx="${x}" cy="${y+dy}" r="${r}" fill="${f}"/>`).join('');
  return `<svg class="cl" viewBox="0 0 100 84" aria-hidden="true">${c(7,shade)}${c(0,line)}${CL.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r-2.4}" fill="${fill}"/>`).join('')}<ellipse cx="44" cy="30" rx="16" ry="7" fill="#fff" opacity=".55"/></svg>`;
}
const TOWER='<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="140" rx="54" ry="10" fill="#fff" opacity=".7"/><path d="M28 132h64l-6-70H34z" fill="#eef4fa" stroke="#9fb8cc" stroke-width="2"/><path d="M24 62h72v-22H82v10H70V40H50v10H38V40H24z" fill="#f7fbff" stroke="#9fb8cc" stroke-width="2"/><rect x="50" y="92" width="20" height="40" rx="10" fill="#7a99b3"/><rect x="40" y="70" width="10" height="14" rx="5" fill="#7a99b3"/><rect x="70" y="70" width="10" height="14" rx="5" fill="#7a99b3"/><path d="M60 40V14" stroke="#9fb8cc" stroke-width="3"/><path d="M60 14l22 7-22 7z" fill="#ff4b4b"/></svg>';
const PAGODA='<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="140" rx="54" ry="10" fill="#fff" opacity=".7"/><rect x="38" y="104" width="44" height="32" fill="#f3e3c3" stroke="#b9894b" stroke-width="2"/><path d="M18 106q42-14 84 0l-10-12H28z" fill="#c0392b"/><rect x="44" y="72" width="32" height="24" fill="#f3e3c3" stroke="#b9894b" stroke-width="2"/><path d="M24 74q36-14 72 0l-9-11H33z" fill="#c0392b"/><rect x="50" y="46" width="20" height="20" fill="#f3e3c3" stroke="#b9894b" stroke-width="2"/><path d="M32 48q28-14 56 0l-8-10H40z" fill="#c0392b"/><path d="M60 38V16" stroke="#d4a017" stroke-width="3"/><circle cx="60" cy="14" r="5" fill="#ffd24a"/><rect x="54" y="116" width="12" height="20" rx="6" fill="#8a5a2b"/></svg>';
const SUN=`<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="#ffcc33">${Array.from({length:12},(_,i)=>'<path d="M60 6l7 22h-14z" transform="rotate('+(i*30)+' 60 60)"/>').join("")}</g><circle cx="60" cy="60" r="30" fill="#ffd24a" stroke="#e0a500" stroke-width="3"/><g transform="translate(43 42) scale(.017)"><use href="#pc-bk" width="2048" height="2048"/></g></svg>`;
const TIPS=['Mỗi ngày đi một chặng, khai cuộc sẽ thành phản xạ.','Đọc kỹ ý tưởng của từng biến, đừng chỉ học thuộc nước đi.','Mở rương câu đố để luyện mắt nhìn đòn chiến thuật.','Giành cúp cuối chặng bằng cách tự đi lại cả nhóm biến.'];
function renderPath(){
  const units=pathNodes(),all=[];units.forEach(u=>u.nodes.forEach(n=>{n.u=u;all.push(n);}));
  const done=all.filter(n=>n.done).length,tot=all.length;
  const FW=$('path').clientWidth||390,W=Math.min(FW,680),ox=Math.floor((FW-W)/2),T=W<500?118:140,H2=T/2,amp=Math.max(1,Math.min(3,Math.floor((W/2-58)/H2)));
  const cyc=[];for(let i=0;i<amp;i++)cyc.push(i);for(let i=amp;i>-amp;i--)cyc.push(i);for(let i=-amp;i<0;i++)cyc.push(i);
  const BOT=330,HT=Math.ceil((BOT+all.length*H2+260)/H2)*H2,cx=ox+W/2;
  const pos=n=>({x:cx+cyc[n.k%cyc.length]*H2,y:HT-BOT-n.k*H2});
  let h=`<div class="ptitle"><button class="pback" data-a="pback" aria-label="Về bàn cờ">${ic('<path d="M15 5l-7 7 7 7"/>')}</button><h2>Lộ trình khai cuộc</h2><button class="pback" data-a="bell" aria-label="Nhắc mỗi ngày">${ic('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>')}</button></div><div class="phead"><span class="pst fire" title="Chuỗi ngày học">${ic('<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>')}${streakDays()}</span><span class="pst gem" title="Điểm kinh nghiệm">${ic('<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 18 3-18"/>')}${xp()} XP</span><span class="pst pz" title="Điểm câu đố">${ic('<path d="M10 3h4v3a2 2 0 1 0 0 4v1h3v4h-1a2 2 0 1 0 0 4h1v2H7v-5h1a2 2 0 1 0 0-4H7V6h3z"/>')}${PZ.rating}</span><span class="pst pct">${Math.round(done/tot*100)}%</span></div>
  <div class="pcoach"><img src="hlv.jpg" alt="HLV TOM"><p>${TIPS[(new Date().getDate())%TIPS.length]}</p></div>`;
  h+=`<div class="pmap" style="width:${FW}px;height:${HT}px"><svg class="pbg" width="${FW}" height="${HT}" aria-hidden="true"><defs><pattern id="dia" patternUnits="userSpaceOnUse" width="${T}" height="${T}" x="${cx-H2}" y="${(HT-BOT)%T-H2}"><rect width="${T}" height="${T}" fill="#2f86d2"/><path d="M${H2} 0L${T} ${H2}L${H2} ${T}L0 ${H2}z" fill="#3b93dd"/></pattern>
    <pattern id="wood" patternUnits="userSpaceOnUse" width="${T}" height="${T}" x="${cx-H2}" y="${(HT-BOT)%T-H2}"><rect width="${T}" height="${T}" fill="#b9732f"/><path d="M${H2} 0L${T} ${H2}L${H2} ${T}L0 ${H2}z" fill="#d99a52"/></pattern>
    <linearGradient id="fadeW" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="wm"><rect x="0" y="${HT-BOT-T*1.5}" width="${FW}" height="${T*3}" fill="url(#fadeW)"/></mask></defs>
    <rect width="${FW}" height="${HT}" fill="url(#dia)"/>
    <path d="M${cx-T} ${HT-BOT-T*1.0}L${cx+T} ${HT-BOT+T}L${cx-T} ${HT-BOT+T*3}L${cx-T*3} ${HT-BOT+T}z" fill="url(#wood)"/></svg>`;
  // trang trí: mây bồng và công trình ở bên trống
  units.forEach(u=>{
    const mid=u.nodes[Math.floor(u.nodes.length/2)],p=pos(mid),left=p.x>cx-1?true:false,dk=u.gi%4;
    const art=u.gi===0?'':(u.gi%2?'<img class="d3" src="thap.png" alt="">':'<img class="d3" src="den.png" alt="">');
    const dx=left?Math.max(ox+8,p.x-T*1.6-150):Math.min(ox+W-158,p.x+T*0.9);
    if(art)h+=`<div class="pdeco" style="left:${dx}px;top:${p.y-150}px">${art}</div>`;
    const f=u.nodes[0],pf=pos(f),sl=pf.x>cx-1;
    h+=`<div class="usign ${sl?'l':'r'}" style="--c:${UCOL[u.gi%UCOL.length][0]};--cd:${UCOL[u.gi%UCOL.length][1]};top:${pf.y-28}px;${sl?`right:${FW-pf.x+H2+6}px`:`left:${pf.x+H2+6}px`}"><small>CHẶNG ${u.gi+1}</small><b>${u.g.n}</b><span class="ubar"><i style="width:${u.nodes.filter(n=>n.done).length/u.nodes.length*100}%"></i></span><button class="ubook" data-ub="${u.gi}" aria-label="Lý thuyết ${u.g.n}">${ic('<path d="M12 6c-2-1.6-4.8-2-8-1.6v13.2c3.2-.4 6 0 8 1.6 2-1.6 4.8-2 8-1.6V4.4C16.8 4 14 4.4 12 6z"/><path d="M12 6v13.2"/>')}</button></div>`;
  });
  all.forEach(n=>{
    const p=pos(n);let cls='nd t-'+n.type,inner='';
    if(n.done)cls+=' done';if(n.lock)cls+=' lock';if(n.cur)cls+=' cur';
    const cl=`<img class="cl3" src="${n.done?'may-vang.png':'may-trang.png'}" alt="">`;
    if(n.type==='line')inner=n.done?'<b class="nchk">✓</b>':(n.cur?'':`<b class="nnum">${n.k+1}</b>`);
    else inner=`<span class="nic">${n.type==='chest'?CHEST:TROPHY}</span>`;
    const lab=n.type==='line'?n.l.n:n.type==='chest'?'Rương câu đố':'Kiểm tra chặng';
    h+=`<div class="nwrap${n.cur?' hascur':''}" style="left:${p.x}px;top:${p.y}px;--sz:${T*0.86}px">${n.cur?`<span class="token"><img src="ma-3d-moi.png" alt=""><span class="tbub">${PS(n.type==='line'?(n.l.moves[lineKey(n.l)-1]||{piece:'N'}).piece.toUpperCase():'N')}</span></span>`:''}<button class="${cls}" data-nk="${n.k}" aria-label="Chặng ${n.k+1}: ${lab}${n.done?' – đã xong':n.lock?' – chưa mở':''}">${cl}${inner}</button></div>`;
  });
  h+=`<div class="pend" style="top:${HT-BOT-all.length*H2-200}px">${TROPHY}<p>Hoàn thành mọi chặng để thành bậc thầy khai cuộc!</p></div></div>
  <div class="pfoot"><div class="pscore"><b>${xp()}</b><span>XP</span><i><u style="width:${Math.round(done/tot*100)}%"></u></i><em>${done}/${tot}</em></div>
  <div class="pbtns"><button class="plist" data-a="plib" aria-label="Thư viện">${ic('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/>')}</button><button class="pgo" data-a="pgo">${done?'Học tiếp':'Bắt đầu học'}</button></div></div>`;
  $('path').innerHTML=h;$('path')._units=units;
}
addEventListener('resize',()=>{if(document.body.classList.contains('pathmode'))renderPath();});
function nodeSheet(n){
  const sh=$('sheet');let body='';
  if(n.type==='line'){const l=n.l,k=lineKey(l);
    body=`<span class="sfig">${diagram(l.positions[k],l.moves[k-1],effSide(l)==='b','Thế cờ '+l.n)}</span><div><small>${n.g.n}</small><h4>${l.n}</h4><p>${seqText(l.moves,k)}</p>
      <div class="sbtn"><button class="btn pri" data-go="study">${n.done?'Ôn lại':'Bắt đầu học'} +10 XP</button><button class="btn" data-go="practice">Luyện tập</button><button class="btn" data-go="bot">Đấu máy</button></div></div>`;}
  else if(n.type==='chest')body=`<span class="sfig big">${CHEST}</span><div><small>${n.g.n}</small><h4>Rương câu đố</h4><p>Giải đúng một câu đố của chặng này để mở rương và nhận +5 XP.</p><div class="sbtn"><button class="btn pri" data-go="chest">Mở rương</button></div></div>`;
  else body=`<span class="sfig big">${TROPHY}</span><div><small>${n.g.n}</small><h4>Kiểm tra chặng</h4><p>Tự đi quân cả nhóm biến; đối thủ chọn biến ngẫu nhiên. Xong mọi biến là giành cúp.</p><div class="sbtn"><button class="btn pri" data-go="trophy">Bắt đầu kiểm tra</button></div></div>`;
  sh.innerHTML=`<div class="sbody">${n.lock?'<p class="slock">Chặng này chưa mở. Hoàn thành các chặng trước để mở khóa.</p>':body}<button class="sclose" aria-label="Đóng">${ic('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>`;
  sh.hidden=false;sh._n=n;
}
function showPath(on){
  document.body.classList.toggle('pathmode',on);$('path').hidden=!on;$('sheet').hidden=true;
  try{localStorage.setItem('okc_view',on?'path':'board');}catch(e){}
  if(on){renderPath();const c=$('path').querySelector('.nd.cur');if(c)c.scrollIntoView({block:'center'});else scrollTo(0,document.body.scrollHeight);}
}

function renderCard(){
  const l=S.line,el=$('card');
  if(S.mode==='practice'&&!S.done){el.style.display='none';return;}
  el.style.display='';
  const k=lineKey(l),flip=effSide(l)==='b',seq=seqText(l.moves,k);
  el.dataset.k=k;
  el.innerHTML=`<span class="fig">${diagram(l.positions[k],l.moves[k-1],flip,'Thế cờ đặc trưng sau '+seq)}</span>
    <span><h4>THẾ CỜ ĐẶC TRƯNG</h4><span class="kl">${seq}</span><p>${l.group.desc||l.group.sec.sec}</p><span class="go">Xem trên bàn cờ ${IC.arrow}</span></span>`;
}

if(BUILD_ERR.length)console.error(BUILD_ERR);

// ================= APP =================
const NAMES={p:'Tốt',n:'Mã',b:'Tượng',r:'Xe',q:'Hậu',k:'Vua'};
const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟︎'};
const PS=p=>`<svg viewBox="0 0 45 45" aria-hidden="true"><use href="#pc-${isW(p)?'w':'b'}${p.toLowerCase()}"/></svg>`;
const $=id=>document.getElementById(id);
const boardEl=$('board');
const sideName=s=>s==='w'?'Trắng':'Đen';
let P={};try{P=JSON.parse(localStorage.getItem('okc_progress_v1')||'{}')||{};}catch(e){P={};}
const saveP=()=>{try{localStorage.setItem('okc_progress_v1',JSON.stringify(P));}catch(e){}};
let RD={};try{RD=JSON.parse(localStorage.getItem('okc_read_v1')||'{}')||{};}catch(e){RD={};}
const saveRD=()=>{try{localStorage.setItem('okc_read_v1',JSON.stringify(RD));}catch(e){}};
const isRead=l=>!!RD[l.id]||mastery(l)>0;
function setRead(l,on){if(on)RD[l.id]=Date.now();else delete RD[l.id];saveRD();}
// Tự ghi nhận đã đọc: cộng dồn thời gian biến đang mở trên màn hình (bỏ qua lúc khóa máy, chuyển ứng dụng)
const READ_MS=2*60*1000;let RT=null,RACC=0;
const leftMin=a=>Math.max(1,Math.ceil((READ_MS-a)/60000));
function startReadTimer(){
  if(RT){clearInterval(RT);RT=null;}RACC=0;const l=S.line;if(!l||isRead(l))return;
  let t=Date.now(),lm=leftMin(0);
  RT=setInterval(()=>{
    if(S.line!==l){clearInterval(RT);RT=null;return;}
    const now=Date.now(),d=now-t;t=now;if(document.visibilityState==='visible'&&d<5000)RACC+=d;
    if(RACC>=READ_MS){clearInterval(RT);RT=null;setRead(l,true);updateLib();return;}
    const m=leftMin(RACC);if(m!==lm){lm=m;updateLib();}
  },1000);
}
let sideOverride=null,soundOn=true;
try{const st=JSON.parse(localStorage.getItem('okc_prefs')||'{}');sideOverride=st.side||null;if(st.sound===false)soundOn=false;}catch(e){}
const savePrefs=()=>{try{localStorage.setItem('okc_prefs',JSON.stringify({side:sideOverride,sound:soundOn}));}catch(e){}};

const S={mode:'study',line:null,side:'b',flip:false,idx:0,pLines:[],pTitle:'',moves:[],positions:[],hist:[],
  busy:false,done:false,mistakes:0,wrong:0,hint:0,usedHint:false,token:0,sel:null,targets:[],arrows:[],hintSq:null,
  flash:null,anim:null,auto:null,status:{type:'info',html:''},lastOpp:null};
const effSide=l=>sideOverride||l.side;
const mastery=l=>{const r=P[l.id];return !r?0:(r.streak>=3?2:1);};

function curPos(){return S.mode==='study'?S.line.positions[S.idx]:S.positions[S.positions.length-1];}
function lastMove(){if(S.mode==='study')return S.idx>0?S.line.moves[S.idx-1]:null;return S.moves[S.moves.length-1]||null;}
function bottomWhite(){return (S.side==='w')!==S.flip;}
function vis(sq){const r=sq>>3,c=sq&7;return bottomWhite()?{x:c,y:r}:{x:7-c,y:7-r};}
function fmtPly(i,san){return i%2===0?`${i/2+1}. ${san}`:`${(i+1)/2}... ${san}`;}
function descMove(m){
  if(m.castle)return m.castle==='K'?'Nhập thành cánh Vua':'Nhập thành cánh Hậu';
  const t=m.piece.toLowerCase();
  let s=`${NAMES[t]} ${sqName(m.from)}→${sqName(m.to)}`;
  if(m.capture)s+=`, ăn ${NAMES[m.cap.toLowerCase()]}`+(m.ep?' (bắt tốt qua đường)':'');
  if(m.promo)s+=`, phong ${NAMES[m.promo]}`;
  if(m.san.endsWith('#'))s+=', CHIẾU HẾT';else if(m.san.endsWith('+'))s+=', chiếu';
  return s;
}

// ---------- sound ----------
let actx;
function snd(type){
  if(!soundOn)return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;
    const f={move:440,cap:260,bad:140,ok:620,done:880}[type]||440;
    o.type=type==='bad'?'sawtooth':'triangle';o.frequency.setValueAtTime(f,t);
    if(type==='done')o.frequency.linearRampToValueAtTime(1320,t+.3);
    g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+(type==='done'?.45:.13));
    o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+.5);
  }catch(e){}
}
const moveSnd=m=>snd(m.capture?'cap':'move');

// ---------- rendering ----------
function renderAll(){renderBoard();renderBars();renderPanel();renderCard();renderCoach();updateLib();}
function renderBoard(){
  const pos=curPos(),lm=lastMove(),bw=bottomWhite();
  const chk=inCheck(pos,pos.turn)?pos.b.indexOf(pos.turn==='w'?'K':'k'):-1;
  let h='';
  for(let vr=0;vr<8;vr++)for(let vc=0;vc<8;vc++){
    const sq=bw?vr*8+vc:(7-vr)*8+(7-vc),r=sq>>3,c=sq&7;
    let x='';
    if(lm&&(lm.from===sq||lm.to===sq))x+='<div class="ov lm"></div>';
    if(S.sel===sq)x+='<div class="ov sel"></div>';
    if(S.hintSq===sq)x+='<div class="ov hint"></div>';
    if(chk===sq)x+='<div class="ov chk"></div>';
    if(S.flash&&S.flash.sq===sq)x+=`<div class="ov fl ${S.flash.type}"></div>`;
    if(vc===0)x+=`<span class="cr rk">${8-r}</span>`;
    if(vr===7)x+=`<span class="cr fl2">${FILES[c]}</span>`;
    const p=pos.b[sq];
    if(p)x+=`<span class="pc ${isW(p)?'w':'b'}">${PS(p)}</span>`;
    if(S.targets.includes(sq))x+=p?'<div class="ring"></div>':'<div class="dot"></div>';
    h+=`<div class="sq ${(r+c)%2===0?'l':'d'}" data-sq="${sq}">${x}</div>`;
  }
  if(S.arrows.length){
    const col={g:'#81b64c',r:'#e5484d',b:'#4ea3ff'};
    h+='<svg class="arrows" viewBox="0 0 8 8"><defs>'+Object.entries(col).map(([k,v])=>`<marker id="ah${k}" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="${v}"/></marker>`).join('')+'</defs>';
    for(const a of S.arrows){
      const f=vis(a.from),t=vis(a.to),x1=f.x+.5,y1=f.y+.5,x2=t.x+.5,y2=t.y+.5,len=Math.hypot(x2-x1,y2-y1),k=(len-.4)/len;
      h+=`<line x1="${x1}" y1="${y1}" x2="${x1+(x2-x1)*k}" y2="${y1+(y2-y1)*k}" stroke="${col[a.c]}" stroke-width=".2" stroke-linecap="round" opacity=".85" marker-end="url(#ah${a.c})"/>`;
    }
    h+='</svg>';
  }
  boardEl.innerHTML=h;
  S.flash=null;
  if(S.anim){
    const {from,to}=S.anim;S.anim=null;
    const el=boardEl.querySelector(`[data-sq="${to}"] .pc`);
    if(el){
      const f=vis(from),t=vis(to);
      el.style.transition='none';el.style.zIndex=20;
      el.style.transform=`translate(${(f.x-t.x)*100}%,${(f.y-t.y)*100}%)`;
      void el.offsetWidth;
      el.style.transition='transform .22s ease';el.style.transform='';
    }
  }
}
function renderBars(){
  const pos=curPos(),init={p:8,n:2,b:2,r:2,q:1},val={p:1,n:3,b:3,r:5,q:9};
  const cnt={w:{},b:{}};for(const p of pos.b)if(p){const c=colorOf(p),t=p.toLowerCase();cnt[c][t]=(cnt[c][t]||0)+1;}
  const mat=c=>Object.keys(val).reduce((s,t)=>s+(cnt[c][t]||0)*val[t],0);
  const bar=(color,isUser)=>{
    const opp=color==='w'?'b':'w';let cap='';
    for(const t of ['q','r','b','n','p']){const miss=init[t]-(cnt[opp][t]||0);for(let i=0;i<miss;i++)cap+=PS(opp==='w'?t.toUpperCase():t);}
    const diff=mat(color)-mat(opp);
    const who=isUser?'Bạn':'Đối thủ';
    return `<div class="ava ${color}">${PS(color==='w'?'K':'k')}</div>
      <div class="pname">${who}<small>Quân ${sideName(color)}</small></div>
      <div class="pcap">${cap}${diff>0?`<em>+${diff}</em>`:''}</div>
      <div class="turn ${pos.turn===color?'on':''}">${pos.turn===color?'● Đến lượt':'Chờ'}</div>`;
  };
  const bottom=bottomWhite()?'w':'b',top=bottom==='w'?'b':'w';
  $('barBot').innerHTML=bar(bottom,bottom===S.side);
  $('barTop').innerHTML=bar(top,top===S.side);
}
function setStatus(type,html){S.status={type,html};}
function renderPanel(){
  const l=S.line;
  $('crumb').textContent=S.mode==='practice'&&S.pLines.length>1?`${l.group.sec.sec} › Luyện cả nhóm`:`${l.group.sec.sec} › ${l.group.n}`;
  $('title').textContent=S.mode==='practice'?S.pTitle:l.n;
  $('mTitle').innerHTML='';{const sm=document.createElement('small');sm.textContent=$('crumb').textContent;$('mTitle').append(sm,$('title').textContent);}
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.mode===(S.puzzle?'puzzle':S.mode)));
  document.querySelectorAll('[data-side]').forEach(b=>b.classList.toggle('on',(b.dataset.side==='auto'&&!sideOverride)||b.dataset.side===sideOverride));
  $('soundBtn').innerHTML=soundOn?IC.vol:IC.mute;
  const st=$('status');st.className='status '+S.status.type;st.innerHTML=S.status.html;
  // comment
  const hist=S.mode==='study'?l.sans.slice(0,S.idx):S.hist;
  let cm='';
  for(let k=hist.length;k>=1;k--){const key=hist.slice(0,k).join(' ');if(COMMENTS[key]){cm=`<span class="ck">Sau ${fmtPly(k-1,(S.mode==='study'?l.moves:S.moves)[k-1].san)}:</span> ${COMMENTS[key]}`;break;}}
  if(!cm&&hist.length===0)cm=`<span class="ck">${l.group.n}:</span> ${l.group.desc||'Chọn ▶ để bắt đầu xem từng nước.'}`;
  $('comment').innerHTML=cm;
  // controls
  const c=$('controls'),cta=$('cta');
  const B=(a,ic,t,cls)=>`<button class="btn ${cls||''}" data-a="${a}" title="${t}">${ic}<span>${t}</span></button>`;
  if(S.mode==='bot'){
    cta.innerHTML=botPanel();
    c.innerHTML=B('eye',EYE?EYEI:EYEOFF,EYE?'Ẩn gợi ý':'Hiện gợi ý',EYE?'on':'')+B('bundo',IC.prev,'Đi lại')+B('bnew',IC.redo,'Ván mới')+B('bswap',IC.next,'Đổi bên');
  }else if(S.puzzle){
    cta.innerHTML=(S.done?`<button class="btn pri" data-a="pnext">Câu đố tiếp theo</button>`:'')+pzHub();
    c.innerHTML=S.done?B('pretry',IC.redo,'Giải lại')+B('pstudy',IC.book,'Xem biến này')+B('pnext',IC.next,'Câu tiếp')
      :B('hint',IC.bulb,'Gợi ý')+B('pretry',IC.redo,'Làm lại')+B('pstudy',IC.book,'Xem đáp án')+B('pskip',IC.next,'Bỏ qua');
  }else if(S.mode==='study'){
    cta.innerHTML=`<button class="btn pri" data-a="practice">Luyện biến này</button>`;
    c.innerHTML=B('first',IC.first,'Đầu')+B('prev',IC.prev,'Lùi')+B('auto',S.auto?IC.pause:IC.autoplay,S.auto?'Dừng':'Tự chạy')+B('next',IC.fwd,'Tiến')+B('last',IC.last,'Cuối');
  }else if(!S.done){
    cta.innerHTML='';
    c.innerHTML=B('hint',IC.bulb,'Gợi ý')+B('restart',IC.redo,'Làm lại')+B('study',IC.book,'Xem đáp án');
  }else{
    cta.innerHTML=`<button class="btn pri" data-a="restart">Luyện lại</button>`;
    c.innerHTML=B('restart',IC.redo,'Luyện lại')+B('nextline',IC.next,'Biến tiếp')+B('review',IC.dice,'Ôn ngẫu nhiên');
  }
  $('hideLbl').style.display=S.mode==='study'?'':'none';
  renderMoves();
  $('plan').innerHTML=(S.mode==='study'||S.done)&&l.plan?`<h4>Ý tưởng và kế hoạch</h4>${l.plan}`:'';
}
function renderMoves(){
  const study=S.mode==='study',moves=study?S.line.moves:S.moves,shown=study?S.idx:moves.length;
  const hide=study&&$('hideFuture').checked;
  const role=c=>c===S.side?'Bạn':'Đối thủ';
  let h=`<div class="mhead"><span></span><span>Trắng (${role('w')})</span><span>Đen (${role('b')})</span></div>`;
  const cell=i=>{
    if(i>=moves.length){
      const waiting=!study&&!S.done&&i===moves.length&&!S.busy;
      return waiting?`<div class="mc wait ${(i%2?'b':'w')===S.side?'you':'opp'}">… lượt ${role(i%2?'b':'w').toLowerCase()}</div>`:'<div class="mc empty"></div>';
    }
    const m=moves[i],col=i%2?'b':'w',you=col===S.side;
    const cls=['mc',you?'you':'opp'];
    if(i===shown-1)cls.push('cur');
    if(study&&i>=shown){cls.push('fut');if(hide)cls.push('hid');}
    return `<div class="${cls.join(' ')}" data-i="${i}"><span class="rl">${you?'Bạn':'Đối thủ'}</span><span class="san">${m.san}</span><span class="ds">${descMove(m)}</span></div>`;
  };
  const total=Math.max(moves.length+(!study&&!S.done?1:0),1);
  for(let i=0;i<total;i+=2)h+=`<div class="mrow"><div class="mnum">${i/2+1}.</div>${cell(i)}${cell(i+1)}</div>`;
  const el=$('moves');el.innerHTML=h;
  const cur=el.querySelector('.mc.cur')||el.querySelector('.mc.wait');
  if(cur){const top=cur.offsetTop-el.offsetTop;if(top<el.scrollTop||top>el.scrollTop+el.clientHeight-50)el.scrollTop=top-el.clientHeight/2;}
}

// ---------- library ----------
function buildLib(){
  let h='';
  LIB.forEach((sec,si)=>{
    h+=`<div class="sec ${sec.star?'star':''}"><div class="sec-h">${sec.sec}</div>`;
    sec.groups.forEach((g,gi)=>{
      const k=groupKey(g),l0=g.lines[0];
      const th=l0?diagram(l0.positions[k],l0.moves[k-1],g.side==='b','Thế cờ '+g.n):'';
      h+=`<details class="grp" ${sec.star&&gi===0?'open':''} data-g="${si}-${gi}"><summary><span class="thumb">${th}</span><span><span class="gname">${g.n}</span>${g.desc?`<span class="gdesc">${g.desc}</span>`:''}<span class="gbar"><span class="meter"><i></i></span><span class="gprog"></span></span></span><button class="gp" data-gp="${si}-${gi}" title="Luyện cả nhóm – đối thủ chọn biến ngẫu nhiên" aria-label="Luyện cả nhóm">${IC.target}</button></summary><div class="lns">`;
      g.lines.forEach(l=>{h+=`<div class="ln" data-id="${l.id}"><span class="badge"></span><span class="nm">${l.n}</span><button class="pr" data-pr="${l.id}" title="Luyện ngay" aria-label="Luyện ngay">${IC.target}</button></div>`;});
      h+='</div></details>';
    });
    h+='</div>';
  });
  $('libList').innerHTML=h;
}
function updateLib(){
  document.querySelectorAll('.ln').forEach(el=>{
    const l=ALL.find(x=>x.id===el.dataset.id);
    el.querySelector('.badge').className='badge m'+mastery(l)+(isRead(l)?' rd':'');
    el.classList.toggle('read',isRead(l));
    el.classList.toggle('active',S.line===l);
  });
  LIB.forEach((sec,si)=>sec.groups.forEach((g,gi)=>{
    const el=document.querySelector(`details[data-g="${si}-${gi}"] .gprog`);
    if(el){const t=g.lines.length,r=g.lines.filter(isRead).length,n=g.lines.filter(l=>mastery(l)===2).length,pc=t?Math.round(r/t*100):0;el.innerHTML=`<b>${pc}%</b> đã đọc${n?` · ${n} thuộc`:''}`;const bar=el.parentNode.querySelector('.meter i');if(bar)bar.style.width=pc+'%';el.closest('details').classList.toggle('full',t>0&&r===t);}
  }));
  const m=ALL.filter(l=>mastery(l)===2).length,sic=ALL.filter(l=>l.sic),ms=sic.filter(l=>mastery(l)===2).length;
  const rr=ALL.filter(isRead).length,rp=ALL.length?Math.round(rr/ALL.length*100):0;
  $('stats').innerHTML=`<span class="pill">Đã đọc <b>${rp}%</b><span class="meter"><i style="width:${rp}%"></i></span></span><span class="pill">Đã thuộc <b>${m}/${ALL.length}</b><span class="meter"><i style="width:${ALL.length?m/ALL.length*100:0}%"></i></span></span><span class="pill">Câu đố <b>${PZ.rating}</b></span>`;
  const rb=$('readBtn');if(rb&&S.line){const on=isRead(S.line);rb.classList.toggle('on',on);rb.innerHTML=on?IC.check+' Đã đọc · bấm để bỏ':IC.check+' Đánh dấu đã đọc · tự ghi nhận sau ~'+leftMin(RACC)+' phút';}
}

// ---------- modes ----------
function resetUI(){S.sel=null;S.targets=[];S.arrows=[];S.hintSq=null;S.flash=null;S.anim=null;}
function stopAuto(){if(S.auto){clearInterval(S.auto);S.auto=null;}}
function openLine(l,idx){
  markDay();stopAuto();S.token++;S.mode='study';S.puzzle=null;S.hintMove=null;S.line=l;if(ALL.includes(l))S.lastReal=l.id;S.side=effSide(l);S.idx=idx||0;S.done=false;resetUI();
  startReadTimer();
  setStatus('info',`<b>Chế độ Học</b> – bạn cầm quân <b>${sideName(S.side)}</b>. Bấm ▶ (hoặc phím →) để xem từng nước, hoặc tự đi quân trên bàn cờ để đoán nước tiếp theo.`);
  renderAll();
}
function studyGo(i,anim){
  const n=Math.max(0,Math.min(S.line.moves.length,i));
  if(n===S.idx)return;
  resetUI();
  if(n===S.idx+1){const m=S.line.moves[S.idx];if(anim!==false)S.anim={from:m.from,to:m.to};moveSnd(m);}
  S.idx=n;
  if(n>0){const m=S.line.moves[n-1],col=(n-1)%2?'b':'w';
    setStatus(col===S.side?'your':'opp',`Bước ${n}/${S.line.moves.length}: <b>${col===S.side?'Bạn':'Đối thủ'}</b> (${sideName(col)}) đi <b>${fmtPly(n-1,m.san)}</b> – ${descMove(m)}.`+(n===S.line.moves.length?'<br>Hết biến. Hãy bấm <b>Luyện biến này</b> để kiểm tra trí nhớ!':''));}
  else setStatus('info','Vị trí ban đầu. Bấm ▶ để xem nước đầu tiên.');
  if(n>=S.line.moves.length)stopAuto();
  renderAll();
}
function toggleAuto(){
  if(S.auto){stopAuto();renderPanel();return;}
  if(S.idx>=S.line.moves.length)S.idx=0;
  S.auto=setInterval(()=>studyGo(S.idx+1),1300);studyGo(S.idx+1);
}
function startPractice(lines,title){
  stopAuto();S.token++;S.mode='practice';S.puzzle=null;S.pLines=lines;S.pTitle=title||lines[0].n;S.line=lines[0];
  S.positions=[startPos()];S.moves=[];S.hist=[];S.mistakes=0;S.usedHint=false;S.done=false;S.busy=false;S.lastOpp=null;
  S.side=effSide(lines[0]);resetUI();
  startReadTimer();
  step();
}
function pCands(){const h=S.hist.length;return S.pLines.filter(l=>l.sans.length>h&&S.hist.every((s,i)=>l.sans[i]===s));}
function pushPractice(m,anim){
  const pos=curPos();S.moves.push(m);S.hist.push(norm(m.san));S.positions.push(make(pos,m));
  if(anim)S.anim={from:m.from,to:m.to};moveSnd(m);
}
function step(){
  const c=pCands();
  if(S.puzzle&&(S.hist.length>=S.puzzle.end||!c.length)){finishPuzzle();return;}
  if(!c.length){finish();return;}
  const pos=curPos();
  if(pos.turn===S.side){
    S.wrong=0;S.hint=0;S.hintSq=null;
    const pre=S.lastOpp?`Đối thủ (${sideName(S.lastOpp.col)}) vừa đi <b>${S.lastOpp.txt}</b> – ${S.lastOpp.ds}.<br>`:(S.moves.length?'':'Bạn đi trước. ');
    if(!S.status||S.status.type!=='ok'||S.lastOpp)setStatus('your',`${pre}<b>Đến lượt bạn</b> (${sideName(S.side)}): hãy đi nước tiếp theo của khai cuộc.`);
    renderAll();
  }else{
    S.busy=true;
    setStatus('opp',`${S.status.type==='ok'?S.status.html+'<br>':''}Đối thủ đang đi...`);
    renderAll();
    const tk=S.token;
    setTimeout(()=>{
      if(tk!==S.token)return;
      const l=c[Math.floor(Math.random()*c.length)],h=S.hist.length,m=findMove(curPos(),l.sans[h]);
      S.lastOpp={col:curPos().turn,txt:fmtPly(h,m.san),ds:descMove(m)};
      resetUI();pushPractice(m,true);S.busy=false;step();
    },650);
  }
}
function expectedMove(){
  const c=pCands();if(!c.length)return null;
  c.sort((a,b)=>mastery(a)-mastery(b));
  return findMove(curPos(),c[0].sans[S.hist.length]);
}
function practiceUserMove(m,dragged){
  const h=S.hist.length,c=pCands(),s=norm(m.san);
  if(c.some(l=>l.sans[h]===s)){
    resetUI();pushPractice(m,!dragged);S.flash={sq:m.to,type:'ok'};S.lastOpp=null;
    setStatus('ok',`✔ Chính xác! Bạn đi <b>${fmtPly(h,m.san)}</b> – ${descMove(m)}.`);
    step();
  }else{
    S.mistakes++;S.wrong++;S.sel=null;S.targets=[];S.flash={sq:m.to,type:'bad'};snd('bad');
    if(S.wrong>=3){
      const em=expectedMove();S.arrows=[{from:em.from,to:em.to,c:'r'}];S.usedHint=true;
      setStatus('bad',`✗ Sai ${S.wrong} lần. Nước đúng là <b>${fmtPly(h,em.san)}</b> – ${descMove(em)}. Hãy đi theo mũi tên.`);
    }else setStatus('bad',`✗ <b>${m.san}</b> không phải nước trong khai cuộc này. Thử lại! (${S.wrong}/3) – bấm Gợi ý nếu cần.`);
    renderAll();
  }
}
function hint(){
  if(S.mode!=='practice'||S.done||S.busy||curPos().turn!==S.side)return;
  const em=expectedMove();if(!em)return;
  S.usedHint=true;S.hint++;
  if(S.hint===1){S.hintSq=em.from;setStatus('your',`Gợi ý: hãy di chuyển quân <b>${NAMES[em.piece.toLowerCase()]}</b> ở ô <b>${sqName(em.from)}</b>.`);}
  else{S.hintSq=null;S.arrows=[{from:em.from,to:em.to,c:'b'}];setStatus('your',`Nước đúng: <b>${fmtPly(S.hist.length,em.san)}</b> – ${descMove(em)}.`);}
  renderAll();
}
function finish(){
  S.done=true;S.busy=false;
  const fin=S.pLines.filter(l=>l.sans.length===S.hist.length&&S.hist.every((s,i)=>l.sans[i]===s));
  const perfect=S.mistakes===0&&!S.usedHint;let streak=0;
  fin.forEach(l=>{const r=P[l.id]||{runs:0,perfect:0,streak:0};r.runs++;if(perfect){r.perfect++;r.streak++;}else r.streak=0;r.last=Date.now();P[l.id]=r;streak=r.streak;});
  saveP();fin.forEach(l=>{if(!RD[l.id])RD[l.id]=Date.now();});saveRD();
  if(fin[0])S.line=fin[0];
  snd('done');
  const last=S.lastOpp?`Đối thủ đi nước cuối <b>${S.lastOpp.txt}</b>.<br>`:'';
  setStatus('done',`${last}<b>Hoàn thành biến "${S.line.n}"!</b><br>`+
    (perfect?'Hoàn hảo – không sai nước nào! ':`Số lần sai: <b>${S.mistakes}</b>${S.usedHint?' (có dùng gợi ý/đáp án)':''}. `)+
    `<br>Chuỗi đúng liên tiếp: <b>${streak}/3</b> ${streak>=3?'<b>Đã thuộc!</b>':'(cần 3 lần hoàn hảo liên tiếp để tính là thuộc)'}`);
  renderAll();
}
function review(sicOnly){
  const pool=ALL.filter(l=>!sicOnly||l.sic);
  const w=pool.map(l=>{const r=P[l.id];const st=r?r.streak:0;const days=r?(Date.now()-r.last)/864e5:5;return (st>=3?.25:1)/(1+st)+Math.min(days,7)*.04;});
  let x=Math.random()*w.reduce((a,b)=>a+b,0),i=0;while(i<pool.length-1&&(x-=w[i])>0)i++;
  startPractice([pool[i]]);
}

// ---------- board interaction ----------
function canPick(p){
  if(!p)return false;const pos=curPos();
  if(S.mode==='practice'||S.mode==='bot')return !S.busy&&!S.done&&colorOf(p)===S.side&&pos.turn===S.side;
  return colorOf(p)===pos.turn&&S.idx<S.line.moves.length;
}
function select(sq){S.sel=sq;S.targets=legal(curPos()).filter(m=>m.from===sq).map(m=>m.to);renderBoard();}
function deselect(){S.sel=null;S.targets=[];renderBoard();}
function tryMove(from,to,dragged){
  const pos=curPos(),cands=legal(pos).filter(m=>m.from===from&&m.to===to);
  if(!cands.length){deselect();return;}
  let m=cands[0];
  if(cands.length>1){m=cands.find(x=>x.promo==='q');}
  S.sel=null;S.targets=[];
  if(S.mode==='practice'){practiceUserMove(m,dragged);return;}
  if(S.mode==='bot'){botUserMove(m,dragged);return;}
  const exp=S.line.sans[S.idx];
  if(norm(m.san)===exp){stopAuto();studyGo(S.idx+1,!dragged);S.flash={sq:m.to,type:'ok'};renderBoard();
    // máy tự đi nước tiếp theo của đối thủ, không phải chờ bấm Tiến
    const n=S.idx,l=S.line,tk=++S.token;
    if(n<l.moves.length&&((n%2)?'b':'w')!==S.side)setTimeout(()=>{if(tk===S.token&&S.mode==='study'&&S.line===l&&S.idx===n)studyGo(n+1);},600);}
  else{
    snd('bad');S.flash={sq:m.to,type:'bad'};const em=S.line.moves[S.idx];S.arrows=[{from:em.from,to:em.to,c:'g'}];
    setStatus('bad',`✗ ${m.san} không phải nước tiếp theo của biến. Nước đúng: <b>${fmtPly(S.idx,em.san)}</b> – ${descMove(em)} (xem mũi tên).`);
    renderAll();
  }
}
/* Xác định ô theo phần tử dưới con trỏ: đúng cả khi trang được phóng to (zoom) trên màn hình PC lớn */
const ZM=()=>parseFloat(getComputedStyle(document.body).zoom)||1;
function sqFromPoint(x,y){
  const els=document.elementsFromPoint?document.elementsFromPoint(x,y):[];
  for(const el of els){const s=el.closest&&el.closest('[data-sq]');if(s&&boardEl.contains(s))return +s.dataset.sq;}
  if(ZM()!==1)return null;
  const r=boardEl.getBoundingClientRect();
  const vc=Math.floor((x-r.left)/r.width*8),vr=Math.floor((y-r.top)/r.height*8);
  if(vc<0||vc>7||vr<0||vr>7)return null;
  return bottomWhite()?vr*8+vc:(7-vr)*8+(7-vc);
}
let drag=null;
boardEl.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const sq=sqFromPoint(e.clientX,e.clientY);if(sq==null)return;
  e.preventDefault();
  if(actx&&actx.state==='suspended')actx.resume();
  if(S.sel!=null&&S.targets.includes(sq)){tryMove(S.sel,sq,false);return;}
  const p=curPos().b[sq];
  if(canPick(p)){
    const wasSel=S.sel===sq;select(sq);
    const el=boardEl.querySelector(`[data-sq="${sq}"] .pc`);
    drag={sq,x:e.clientX,y:e.clientY,moved:false,wasSel,el,ghost:null};
    boardEl.setPointerCapture(e.pointerId);
  }else if(S.sel!=null)deselect();
});
boardEl.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
  if(!drag.moved){
    drag.moved=true;
    const g=document.createElement('span');g.className='pc ghost '+(isW(curPos().b[drag.sq])?'w':'b');
    const size=boardEl.clientWidth/8;g.style.width=g.style.height=size+'px';g.style.inset='auto';
    g.innerHTML=drag.el.innerHTML;document.body.appendChild(g);drag.ghost=g;drag.el.classList.add('lift');
  }
  drag.ghost.style.left=e.clientX/ZM()+'px';drag.ghost.style.top=e.clientY/ZM()+'px';
});
const endDrag=e=>{
  if(!drag)return;const d=drag;drag=null;
  if(d.ghost)d.ghost.remove();
  if(!d.moved){if(d.wasSel)deselect();return;}
  const to=sqFromPoint(e.clientX,e.clientY);
  if(to!=null&&to!==d.sq&&S.targets.includes(to))tryMove(d.sq,to,true);
  else renderBoard();
};
boardEl.addEventListener('pointerup',endDrag);
boardEl.addEventListener('pointercancel',()=>{if(drag){if(drag.ghost)drag.ghost.remove();drag=null;renderBoard();}});

// ---------- UI events ----------
$('cta').addEventListener('click',e=>{
  const lv=e.target.closest('[data-pzlv]');if(lv){PZF.lv=+lv.dataset.pzlv;renderPanel();return;}
  const sk=e.target.closest('[data-pzsk]');if(sk){PZF.skill=sk.dataset.pzsk;startPuzzle();return;}
});
$('cta').addEventListener('change',e=>{
  if(e.target.id==='botOpen'){const l=ALL.find(x=>x.id===e.target.value);if(l)startBot(l);}
  if(e.target.id==='botLv'){BOTLV=e.target.value;try{localStorage.setItem('okc_botlv',BOTLV);}catch(_){}}
});
$('bubble').addEventListener('click',e=>{if(e.target.closest('[data-a=eye]'))$('controls').querySelector('[data-a=eye]').click();});
['controls','cta'].forEach(id=>$(id).addEventListener('click',e=>{
  const a=e.target.closest('[data-a]');if(!a)return;
  switch(a.dataset.a){
    case 'first':stopAuto();studyGo(0);break;
    case 'prev':stopAuto();studyGo(S.idx-1);break;
    case 'next':stopAuto();studyGo(S.idx+1);break;
    case 'last':stopAuto();studyGo(S.line.moves.length);break;
    case 'auto':toggleAuto();break;
    case 'practice':startPractice([S.line]);break;
    case 'hint':hint();break;
    case 'restart':startPractice(S.pLines,S.pTitle);break;
    case 'study':openLine(S.line,S.hist.length);break;
    case 'nextline':{const g=S.line.group.lines,i=g.indexOf(S.line);startPractice([g[(i+1)%g.length]]);break;}
    case 'review':review(S.line.sic);break;
    case 'pnext':case 'pskip':startPuzzle();break;
    case 'pdaily':startPuzzle(dailyPZ(),true);break;
    case 'pretry':startPuzzle(S.puzzle.pz,S.puzzle.daily);break;
    case 'eye':EYE=!EYE;try{localStorage.setItem('okc_eye',EYE?'1':'0');}catch(e){}S.arrows=EYE&&S.hintMove?[{from:S.hintMove.m.from,to:S.hintMove.m.to,c:'g'}]:[];renderAll();break;
    case 'bundo':botUndo();break;
    case 'bnew':startBot(S.line);break;
    case 'bswap':sideOverride=(S.side==='w'?'b':'w');savePrefs();startBot(S.line);break;
    case 'pstudy':openLine(S.puzzle.line,S.puzzle.end);break;
  }
}));
$('moves').addEventListener('click',e=>{
  const c=e.target.closest('.mc[data-i]');if(!c||S.mode!=='study')return;
  stopAuto();S.idx=+c.dataset.i;studyGo(+c.dataset.i+1,false);
});
$('hideFuture').addEventListener('change',renderMoves);
$('card').addEventListener('click',()=>{const k=+$('card').dataset.k||0;if(S.mode!=='study')openLine(S.line,k);else{stopAuto();S.idx=Math.max(0,k-1);studyGo(k,false);}if(innerWidth<=860)$('board').scrollIntoView({behavior:'smooth',block:'center'});});
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.mode===(S.puzzle?'puzzle':S.mode))return;
  if(b.dataset.mode==='bot')startBot(S.line);else if(b.dataset.mode==='puzzle')startPuzzle();else if(b.dataset.mode==='practice')startPractice([S.line]);else openLine(S.line);
}));
document.querySelectorAll('[data-side]').forEach(b=>b.addEventListener('click',()=>{
  sideOverride=b.dataset.side==='auto'?null:b.dataset.side;savePrefs();
  if(S.mode==='practice')startPractice(S.pLines,S.pTitle);else{S.side=effSide(S.line);resetUI();renderAll();}
}));
$('flipBtn').addEventListener('click',()=>{S.flip=!S.flip;renderBoard();renderBars();});
$('soundBtn').addEventListener('click',()=>{soundOn=!soundOn;savePrefs();renderPanel();});
$('libList').addEventListener('click',e=>{
  const gp=e.target.closest('[data-gp]');
  if(gp){e.preventDefault();e.stopPropagation();const [si,gi]=gp.dataset.gp.split('-').map(Number);const g=LIB[si].groups[gi];startPractice(g.lines,'Luyện cả nhóm: '+g.n);closeDrawer();return;}
  const pr=e.target.closest('[data-pr]');
  if(pr){e.stopPropagation();startPractice([ALL.find(l=>l.id===pr.dataset.pr)]);closeDrawer();return;}
  const ln=e.target.closest('.ln');if(ln){openLine(ALL.find(l=>l.id===ln.dataset.id));closeDrawer();}
});
$('search').addEventListener('input',e=>{
  const q=slug(e.target.value.trim());
  document.querySelectorAll('#libList details').forEach(d=>{
    let any=false;const gm=slug(d.querySelector('.gname').textContent).includes(q);
    d.querySelectorAll('.ln').forEach(el=>{const ok=!q||gm||slug(el.textContent).includes(q);el.style.display=ok?'':'none';any=any||ok;});
    d.style.display=any?'':'none';if(q&&any)d.open=true;
  });
});
const closeDrawer=()=>{if(document.body.classList.contains('drawer')){document.body.classList.remove('drawer');window.scrollTo({top:0,behavior:'smooth'});}};
$('menuBtn').addEventListener('click',()=>document.body.classList.add('drawer'));
$('closeBtn').addEventListener('click',()=>document.body.classList.remove('drawer'));
$('backdrop').addEventListener('click',()=>document.body.classList.remove('drawer'));
$('revSic').addEventListener('click',()=>{review(true);closeDrawer();});
$('revAll').addEventListener('click',()=>{review(false);closeDrawer();});
// mở khóa âm thanh trên iOS/Android ở lần chạm đầu
document.addEventListener('pointerdown',()=>{try{if(!soundOn)return;actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();}catch(e){}},{passive:true});
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  const k=e.key;
  if(S.mode==='study'){
    if(k==='ArrowRight'){stopAuto();studyGo(S.idx+1);e.preventDefault();}
    else if(k==='ArrowLeft'){stopAuto();studyGo(S.idx-1);e.preventDefault();}
    else if(k==='Home'){stopAuto();studyGo(0);}
    else if(k==='End'){stopAuto();studyGo(S.line.moves.length);}
  }
  if(k==='f'||k==='F'){S.flip=!S.flip;renderBoard();renderBars();}
  if(k==='h'||k==='H'){if(S.mode==='bot'){EYE=!EYE;S.arrows=EYE&&S.hintMove?[{from:S.hintMove.m.from,to:S.hintMove.m.to,c:'g'}]:[];renderAll();}else hint();}
  if((k==='r'||k==='R')&&S.mode==='practice'){if(S.puzzle)startPuzzle(S.puzzle.pz,S.puzzle.daily);else startPractice(S.pLines,S.pTitle);}
});

buildLib();
openLine(ALL[0]);

// cài lên màn hình chính: lưu tệp để mở được khi không có mạng
{const f=(()=>{try{return window.top!==window}catch(_){return true}})();if(!f&&'serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});}

$('pathBtn').addEventListener('click',()=>showPath(!document.body.classList.contains('pathmode')));
$('path').addEventListener('click',e=>{
  if(e.target.closest('[data-a=pgo]')){const c=$('path').querySelector('.nd.cur');if(c)c.click();return;}
  if(e.target.closest('[data-a=pback]')){showPath(false);return;}
  if(e.target.closest('[data-a=bell]')){if(window.Nhac)Nhac.open();return;}
  if(e.target.closest('[data-a=plib]')){document.body.classList.add('drawer');return;}
  const ub=e.target.closest('[data-ub]');if(ub){const u=$('path')._units[+ub.dataset.ub];showPath(false);openLine(u.g.lines[0]);return;}
  const b=e.target.closest('[data-nk]');if(!b)return;
  const k=+b.dataset.nk;let n=null;$('path')._units.forEach(u=>u.nodes.forEach(x=>{if(x.k===k)n=x;}));if(n)nodeSheet(n);
});
$('sheet').addEventListener('click',e=>{
  if(e.target.closest('.sclose')||e.target===$('sheet')){$('sheet').hidden=true;return;}
  const g=e.target.closest('[data-go]');if(!g)return;const n=$('sheet')._n;showPath(false);
  if(g.dataset.go==='study')openLine(n.l);else if(g.dataset.go==='practice')startPractice([n.l]);else if(g.dataset.go==='bot')startBot(n.l);
  else if(g.dataset.go==='chest'){const pool=PUZ.filter(p=>!p.trap&&p.line.group===n.g);startPuzzle(pool[Math.floor(Math.random()*pool.length)],n.id);}
  else if(g.dataset.go==='trophy')startPractice(n.g.lines,'Kiểm tra chặng: '+n.g.n);
  scrollTo(0,0);
});
{let v='path';try{v=localStorage.getItem('okc_view')||'path';}catch(e){}if(v==='path')showPath(true);}

$('readBtn').addEventListener('click',()=>{if(!S.line)return;if(RT){clearInterval(RT);RT=null;}setRead(S.line,!isRead(S.line));updateLib();});

window.NHAC_NEXT=()=>{for(const u of pathNodes())for(const n of u.nodes)if(!n.done&&n.type==='line')return {t:n.g.n+' – '+n.l.n,href:''};return null;};

/* Đồng bộ tiến độ điện thoại ↔ PC */
window.DB_CFG={app:'co-vua',keys:{okc_read_v1:'mapMax',okc_progress_v1:'mapLast',okc_puzzle:'puzzle',okc_days:'setArr'},apply(){
  const g=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}};
  RD=g('okc_read_v1',{});P=g('okc_progress_v1',{});DAYS=g('okc_days',[]);
  const z=g('okc_puzzle',{});for(const k of Object.keys(PZ))delete PZ[k];Object.assign(PZ,{rating:800,solved:0,tried:0,streak:0,best:0,done:{},daily:{}},z);
  try{updateLib();}catch(e){}
  if(document.body.classList.contains('pathmode'))renderPath();
}};
$('syncBtn').addEventListener('click',()=>{if(window.DongBo)DongBo.open();});
/* tự nhận bản mới: mỗi lần quay lại ứng dụng thì kiểm tra cập nhật, có bản mới thì tải lại */(()=>{if(!("serviceWorker" in navigator))return;const had=!!navigator.serviceWorker.controller;let done=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!done){done=true;location.reload()}});const up=()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")up()});addEventListener("pageshow",e=>{if(e.persisted)up()})})();
