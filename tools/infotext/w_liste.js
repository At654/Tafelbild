// Lesetexte „Zum Nachlesen“ der interaktiven WiSo-Blätter (window.DATA, kind read). node tools/infotext/w_liste.js DATEI.html ...
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');
const L=['uk','ru','pt','vi','es','ar','tr'];
(async()=>{
  const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
  const b=await chromium.launch(),p=await b.newPage(),plan={},todo=new Set();
  for(const f of process.argv.slice(2)){
    await p.goto('file://'+path.resolve(f));
    plan[f]=await p.evaluate(()=>{const c=s=>s.replace(/\[\[|\]\]|\{\{|\}\}/g,'').replace(/\s+/g,' ').trim();
      return window.DATA.tasks.filter(t=>t.kind==='read').map(t=>({id:t.id,title:c(t.title.d),info:(t.info||[]).map(x=>c(x.d)),wsp:(window.DATA.wsp||[]).map(x=>c(x.d)),secs:t.secs.map(s=>({h:c(s.h.d),sents:s.sents.map(x=>c(x.d))}))}));});
    for(const t of plan[f])for(const d of [t.title,...t.info,...t.wsp,...t.secs.flatMap(s=>[s.h,...s.sents])]){const n=L.filter(l=>l!=='es'&&!(tm[d]&&tm[d][l]));if(n.length)todo.add(d);}
  }
  await b.close();
  fs.writeFileSync(path.join(os.tmpdir(),'infotext_wplan.json'),JSON.stringify(plan));
  fs.writeFileSync(path.join(os.tmpdir(),'infotext_wtodo.json'),JSON.stringify([...todo]));
  console.log('offen',todo.size,'Wörter',[...todo].join(' ').split(' ').length);
  [...todo].forEach((d,i)=>console.log(i+'|'+d));
})();
