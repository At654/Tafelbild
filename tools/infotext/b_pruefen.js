// Format B: klickt Українська und zählt die angezeigten Übersetzungen. node tools/infotext/b_pruefen.js DATEI.html ...
const path=require('path');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fehler=0;
  for(const f of process.argv.slice(2)){
    const p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
    await p.goto('file://'+path.resolve(f));
    await p.evaluate(()=>{document.querySelector('.pill[data-l="uk"]').click();const s=document.querySelector('#set');if(s)s.hidden=false;document.querySelector('#segMode [data-m="under"]').click();});
    const r=await p.evaluate(()=>({card:document.querySelectorAll('.card.read .tl').length,gloss:document.querySelectorAll('#gloss tr').length,undef:/undefined/.test(document.querySelector('#gloss').textContent)}));
    console.log(f.slice(0,24),JSON.stringify(r),err.join(' '));if(!r.card||r.undef||err.length)fehler++;await p.close();}
  console.log('Fehler:',fehler);await b.close();process.exit(fehler?1:0);})();
