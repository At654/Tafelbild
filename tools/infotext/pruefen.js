// Prüft im Browser: Sprachknöpfe, Übersetzung im Infotext sichtbar, keine Skriptfehler. Aufruf: node tools/infotext/pruefen.js DATEI.html ...
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),c=await b.newContext();await c.route(/^https?:/,r=>r.abort());let bad=0;
for(const f of process.argv.slice(2)){const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(f));
const r={};for(const l of ['uk','ru','pt','es','ar','vi','tr']){const btn=p.locator(`[data-setlang="${l}"], .langbar [data-lang="${l}"]`).first();
 if(!await btn.count()){r[l]='-';continue;} await btn.evaluate(e=>e.click());
 await p.evaluate(()=>{const m=document.querySelector('[data-setmode="inline"]');if(m)m.click();});
 r[l]=await p.locator('[data-cur], .tl').count();}
if(err.length||Object.values(r).some(x=>x===0)){bad++;}
console.log(f.slice(0,22),JSON.stringify(r),err.join(';'));await p.close();}
await b.close();console.log('Fehler:',bad);})();
