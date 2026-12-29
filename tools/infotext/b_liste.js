// Format B (LF7–LF10): zeigt noch nicht ins Ukrainische übersetzte Infotext-Sätze. node tools/infotext/b_liste.js DATEI.html ...
const fs=require('fs'),path=require('path'),os=require('os');
const {chromium}=require('playwright');
(async()=>{
  const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
  const b=await chromium.launch(),p=await b.newPage(),todo=[],plan={};
  for(const f of process.argv.slice(2)){
    await p.goto('file://'+path.resolve(f));
    const r=await p.evaluate(()=>{
      const out={tx:{},gl:{},wt:{}};
      const add=(k,de)=>{if(TX[k]&&!TX[k][6]&&de&&de.trim())out.tx[k]=de.replace(/\[\[|\]\]|\{\{|\}\}/g,'').replace(/\s+/g,' ').trim();};
      document.querySelectorAll('.card.read [data-k]').forEach(e=>{const c=e.cloneNode(true);c.querySelectorAll('.tl,.tlb,[data-k]').forEach(x=>x.remove());add(e.dataset.k,c.textContent);});
      READ.forEach((s,i)=>{['t','task','x','q'].forEach(n=>add(`r${i}.${n}`,s[n]));s.o.forEach((o,j)=>add(`r${i}.o${j}`,o));});
      add('wg_h','Wortgeländer');add('ws_h','Wortspeicher');
      GLOSS.forEach((r,i)=>{if(!r[7])out.gl[i]=r[0];});
      Object.keys(WTX).forEach(w=>{if(!WTX[w][6])out.wt[w]=w;});
      return out;});
    plan[f]=r;
    for(const g of ['tx','gl','wt'])for(const de of Object.values(r[g]))if(!(tm[de]&&tm[de].uk)&&!todo.includes(de))todo.push(de);
  }
  await b.close();
  const t=os.tmpdir();fs.writeFileSync(path.join(t,'infotext_todo.json'),JSON.stringify(todo));fs.writeFileSync(path.join(t,'infotext_plan.json'),JSON.stringify(plan));
  todo.forEach((d,i)=>console.log(i+'|'+d));
})();
