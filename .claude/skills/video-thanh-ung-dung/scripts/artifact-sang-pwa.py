# Mẫu: chuyển trang artifact PAO (đọc /home/user/pao-app/index.html) thành pao/index.html kiểu PWA Bách khoa.
# Làm app mới: sao chép, đổi đường dẫn, khóa localStorage (pao-*) và app id "pao". Mỗi rep() phải khớp đúng 1 chỗ.
import re
h=open('/home/user/pao-app/index.html',encoding='utf8').read()
def rep(o,n,cnt=1):
    global h
    assert h.count(o)==cnt,(h.count(o),o[:80]); h=h.replace(o,n)
# head
rep(h[h.index('<meta name="claude:search"'):h.index('<link rel="preconnect"')],
 '<meta name="theme-color" content="#b42a30">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="PAO">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n')
rep('<meta name="viewport" content="width=device-width, initial-scale=1">','<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">')
rep('header{background:var(--band);color:#fff;padding:10px max(4vw,16px)}','header{background:var(--band);color:#fff;padding:calc(10px + env(safe-area-inset-top)) max(4vw,16px,env(safe-area-inset-right)) 10px max(4vw,16px,env(safe-area-inset-left))}')
rep('#sync{font-size:13px;opacity:.85}','.hb{background:rgba(255,255,255,.16);border:0;color:#fff;min-height:40px;padding:6px 12px;border-radius:999px;font-size:15px}\n.rdbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0 4px}.rdchip{font-size:14px;font-weight:600;color:var(--mut)}.rdchip.on{color:var(--g)}\n.rdbtn{min-height:40px;padding:6px 14px;font-size:14px}.rdbtn.on{background:var(--g);color:#fff;border-color:var(--g)}\n.hl button.rd span::after{content:" ✓";color:var(--g)}.hl button[aria-current].rd span::after{color:#fff}')
rep('<a href="#luyen">Luyện thẻ</a>','<a href="#luyen">Luyện thẻ</a><a href="#lo-trinh">Lộ trình</a>')
rep('<span id="sync">Lưu trên máy này</span>\n<claude-header></claude-header>','<span class="row" style="gap:6px"><button class="hb" id="bsync" type="button" aria-label="Đồng bộ điện thoại và PC">🔄 Đồng bộ</button><button class="hb" id="bbell" type="button" aria-label="Nhắc học mỗi ngày">🔔</button></span>')
# storage
s0=h.index("try{const s=JSON.parse(localStorage.getItem(LS)"); s1=h.index("/* ---------- views ---------- */")
h=h[:s0]+r'''var hs=0;
const K_THE='pao-the',K_CFG='pao-cfg',K_DOC='pao-doc';
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let DOC=rd(K_DOC)||{};
function loadAll(){const t=rd(K_THE)||{};E.forEach((e,i)=>{const x=t[pad(i)];if(x)Object.assign(e,x)});const c=rd(K_CFG);if(c&&c.c)meta={...meta,...c.c};DOC=rd(K_DOC)||{}}
loadAll();
const saveLocal=()=>{const t={};E.forEach((e,i)=>{t[pad(i)]=e});wr(K_THE,t);wr(K_CFG,{c:meta})};
const put=i=>{E[i].last=Date.now();saveLocal()};
const putMeta=()=>{meta.last=Date.now();saveLocal()};
const saveDoc=()=>wr(K_DOC,DOC);

'''+h[s1:]
rep("const L='OABCDESGHN',DAY=864e5,LS='pao-v1';","const L='OABCDESGHN',DAY=864e5,LS='pao-ui';")
rep("function route(){const h=location.hash.slice(1);const v=views.includes(h)?h:'luyen';",
    "function route(){const h=location.hash.slice(1),m=h.match(/^so-(\\d\\d)$/);if(m)hs=+m[1];const v=m?'ho-so':views.includes(h)?h:'luyen';")
rep("document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v));",
    "document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+(h==='lo-trinh'?h:v)));")
rep("function showHS(i){hs=(i+100)%100;if(location.hash!=='#ho-so')location.hash='ho-so';renderHS();$('hd').scrollIntoView({block:'start',behavior:'smooth'})}",
    "function showHS(i){hs=(i+100)%100;const t='#so-'+pad(hs);if(location.hash!==t)location.hash=t;else renderHS();setTimeout(()=>$('hd').scrollIntoView({block:'start',behavior:'smooth'}),30)}")
rep("let INFO=null,hs=0,hnT=null,qa=null;","let INFO=null,hnT=null,qa=null;")
rep("`<button data-i=\"${i}\"${i===hs?' aria-current=\"true\"':''}><b>${pad(i)}</b>","`<button data-i=\"${i}\"${DOC[pad(i)]?' class=\"rd\"':''}${i===hs?' aria-current=\"true\"':''}><b>${pad(i)}</b>")
rep("<div class=\"hsimg\">${vid(i)}</div>","<div class=\"rdbar\"><span class=\"rdchip\" id=\"rdc\"></span><button type=\"button\" class=\"rdbtn\" data-rd>✓ Đánh dấu đã đọc</button></div>\n<div class=\"hsimg\">${vid(i)}</div>")
rep("<div class=\"row\" style=\"margin-top:12px\"><button id=\"hp\">","<div class=\"rdbar\"><button type=\"button\" class=\"rdbtn\" data-rd>✓ Đánh dấu đã đọc</button></div>\n<div class=\"row\" style=\"margin-top:12px\"><button id=\"hp\">")
rep("$('hp').onclick=()=>showHS(i-1);$('hx').onclick=()=>showHS(i+1);$('he').onclick=()=>openEd(i)}",
r"""$('hp').onclick=()=>showHS(i-1);$('hx').onclick=()=>showHS(i+1);$('he').onclick=()=>openEd(i);readUI(i)}
/* Tự ghi nhận đã đọc hồ sơ: ở lại khoảng 2 phút (màn hình đang hiện) hoặc bấm nút */
const READ_MS=2*60*1000;let RT=null;
function readUI(i){const k=pad(i),box=$('hd'),draw=acc=>{const on=!!DOC[k];$('rdc').textContent=on?'✓ Đã đọc hồ sơ này':`Đang đọc · còn khoảng ${Math.max(1,Math.ceil((READ_MS-(acc||0))/6e4))} phút`;$('rdc').classList.toggle('on',on);
box.querySelectorAll('[data-rd]').forEach(b=>{b.classList.toggle('on',on);b.textContent=on?'Bỏ đánh dấu':'✓ Đánh dấu đã đọc'});renderHL()};
const tog=()=>{if(RT){clearInterval(RT);RT=null}if(DOC[k])delete DOC[k];else DOC[k]=Date.now();saveDoc();draw()};
box.querySelectorAll('[data-rd]').forEach(b=>b.onclick=tog);draw(0);if(RT){clearInterval(RT);RT=null}if(DOC[k])return;
let acc=0,t=Date.now(),lm=-1;RT=setInterval(()=>{if(hs!==i||!/^#so-/.test(location.hash)){clearInterval(RT);RT=null;return}
const n=Date.now(),d=n-t;t=n;if(document.visibilityState==='visible'&&d<5000)acc+=d;const m=Math.ceil((READ_MS-acc)/6e4);if(m!==lm){lm=m;draw(acc)}
if(acc>=READ_MS){clearInterval(RT);RT=null;DOC[k]=Date.now();saveDoc();draw()}},1000)}""")
a=h.index("/* ---------- account sync ---------- */"); b=h.index("}\n</script>\n</body>",a)
h=h[:a]+r"""/* ---------- PWA: chạy khi không có mạng, đồng bộ, nhắc học ---------- */
window.PAO_RELOAD=()=>{loadAll();E.forEach(migrate);undo=null;$('npd').value=String(npd());renderAll();if(!shown)next();if(/^#so-/.test(location.hash))renderHS()};
$('bsync').onclick=()=>window.DongBo?DongBo.open():null;
$('bbell').onclick=()=>window.Nhac?Nhac.open():null;
const inFrame=(()=>{try{return window.top!==window}catch(_){return true}})();
if(!inFrame&&'serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}})}
"""+h[b:]
i0=h.index("addEventListener('claude:export'"); i1=h.index("\n",i0); h=h[:i0]+h[i1+1:]
assert 'setSync' not in h and 'claude' not in h.replace('claude-','x'), [l[:80] for l in h.split('\n') if 'setSync' in l or 'claude' in l][:5]
rep("</script>\n</body>","""</script>
<script>window.LT_CFG={theme:{bg:'#b42a30',bg2:'#bd363c',ink:'#d9545a',bar:'#7e1a1f',bar2:'#6b1519',foot:'#6b1519',pat:'diamond'},title:"Lộ trình PAO",home:"#luyen",token:"hinh-tuong.png",
units(){const L='OABCDESGHN',D=(()=>{try{return JSON.parse(localStorage.getItem('pao-doc'))||{}}catch(e){return{}}})(),P=window.PAO_NAMES||[];
return Array.from({length:10},(_,d)=>({name:`Số ${d}0–${d}9 · chữ ${L[d]}`,items:Array.from({length:10},(_,j)=>{const k=String(d*10+j).padStart(2,'0');return{id:k,t:k+' · '+(P[d*10+j]||''),done:!!D[k],href:'#so-'+k}})}))}};
window.NHAC_NEXT=()=>{let D={};try{D=JSON.parse(localStorage.getItem('pao-doc'))||{}}catch(e){}for(let i=0;i<100;i++){const k=String(i).padStart(2,'0');if(!D[k])return{t:'Số '+k+' · '+((window.PAO_NAMES||[])[i]||''),href:'#so-'+k}}return{t:'Ôn thẻ PAO hôm nay',href:'#luyen'}};</script>
<script>window.NHAC_APP="pao";</script>
<script src="nhac.js"></script>
<script>window.DB_CFG={app:"pao",keys:{'pao-the':'mapLast','pao-cfg':'mapLast','pao-doc':'mapMax'},apply(){window.PAO_RELOAD&&window.PAO_RELOAD()}};</script>
<script src="dong-bo.js"></script>
<script src="lo-trinh.js"></script>
</body>""")
rep("const E=RAW.map(","window.PAO_NAMES=RAW.map(r=>r[0]);\nconst E=RAW.map(")
open('/home/user/bach-khoa/pao/index.html','w',encoding='utf8').write(h)
print('ok',len(h))
