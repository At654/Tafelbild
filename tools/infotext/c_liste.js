// LF1- und WiSo/WPF-Online-Fassungen: Infotext-Sätze, denen Sprachen fehlen. node tools/infotext/c_liste.js DATEI.html ...
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');
const L=['uk','ru','pt','vi','es','ar','tr'];
(async()=>{
  const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
  const b=await chromium.launch(),p=await b.newPage(),plan={},todo=new Map();
  for(const f of process.argv.slice(2)){
    await p.goto('file://'+path.resolve(f));
    const src=fs.readFileSync(f,'utf8'),a=src.search(/var TR\s*=\s*\{/);
    let TRx=null;
    if(a>=0){let i=src.indexOf('{',a),d=0,q=false;for(let j=i;j<src.length;j++){const c=src[j];if(q){if(c==='\\')j++;else if(c==='"')q=false;}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'&&!--d){TRx=JSON.parse(src.slice(i,j+1));break;}}}
    const r=TRx&&await p.evaluate(TR=>{
      const byLang=!Object.values(TR)[0].de;
      let spans=[];
      if(!byLang){
        document.querySelectorAll('section').forEach(s=>{const h=s.querySelector('h2');if(h&&/Nachlesen/.test(h.textContent))spans.push(...s.querySelectorAll('[data-id]'));});
      }else{
        let on=false;
        document.querySelectorAll('h1,h2,h3,h4,p.aufg,span[data-id]').forEach(e=>{
          const t=e.textContent.trim();
          if(e.matches('h1,h2,h3,h4,p.aufg')){if(/^Zum Nachlesen/.test(t))on=true;else if(/^(Aufgabe|Aufg\.|\d+\.? Aufgabe)/.test(t))on=false;}
          else if(on)spans.push(e);});
      }
      return {byLang,items:spans.map(e=>{const id=e.getAttribute('data-id'),have={};
        if(byLang){for(const l in TR)if(TR[l][id])have[l]=TR[l][id];}else for(const l in TR[id]||{})if(l!=='de')have[l]=TR[id][l];
        return {id,de:(byLang?e.textContent:(TR[id]||{}).de||e.textContent).replace(/\s+/g,' ').trim(),have};})};
    },TRx);
    if(!r){console.error('ohne TR:',f);continue;}
    plan[f]=r;
  }
  // vorhandene Übersetzungen aus Schwesterdateien mitnutzen
  const quer={};
  for(const r of Object.values(plan))for(const it of r.items)for(const l in it.have)if(L.includes(l)){(quer[it.de]||(quer[it.de]={}))[l]=it.have[l];}
  fs.writeFileSync(path.join(__dirname,'tm','c_vorhanden.json'),JSON.stringify(quer));
  for(const d in quer)Object.assign(tm[d]||(tm[d]={}),quer[d]);
  for(const r of Object.values(plan)){
    for(const it of r.items){
      const need=L.filter(l=>!it.have[l]&&!(tm[it.de]&&tm[it.de][l]));
      if(need.length){const s=todo.get(it.de)||new Set();need.forEach(l=>s.add(l));todo.set(it.de,s);}
    }
  }
  await b.close();
  const t=os.tmpdir(),arr=[...todo.keys()];
  fs.writeFileSync(path.join(t,'infotext_todo.json'),JSON.stringify(arr));fs.writeFileSync(path.join(t,'infotext_plan.json'),JSON.stringify(plan));
  console.log('Dateien',Object.keys(plan).length,'Sätze',arr.length,'Wörter',arr.join(' ').split(/\s+/).length);
  for(const f in plan)console.log(f,plan[f].items.length,[...new Set(plan[f].items.flatMap(i=>Object.keys(i.have)))].join(','));
  arr.forEach((d,i)=>fs.appendFileSync(path.join(t,'infotext_todo.txt'),i+'|'+[...todo.get(d)].join(',')+'|'+d+'\n'));
})();
