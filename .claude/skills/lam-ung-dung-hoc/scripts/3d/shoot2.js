const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
for(const q of process.argv.slice(2)){const p=await b.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error')e.push(m.text())});
await p.goto('file://'+process.cwd()+'/'+(process.env.SCENE||'scene.html')+'?'+q);await p.waitForFunction(()=>window.DONE,null,{timeout:90000}).catch(()=>{});
const d=await p.evaluate(()=>window.DONE);const name='sc_'+q.replace(/[^a-z0-9]+/gi,'_')+'.png';if(d)fs.writeFileSync(name,Buffer.from(d.split(',')[1],'base64'));console.log(q,name,e.slice(0,2));await p.close();}
await b.close()})();
