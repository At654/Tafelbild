// LF2/LF3/LF6-Online-Blätter (var TR/LORDER): fehlende es, pt, ru, uk ergänzen. node tools/komplett/a.js liste|bauen
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');
const L=['es','pt','ru','uk'];
const norm=s=>s.replace(/\s+/g,' ').trim();
const tm={};const merke=(d,l,v)=>{if(d&&v)(tm[d]||(tm[d]={}))[l]=tm[d][l]||v};
for(const dir of ['tools/infotext/tm','tools/komplett/tm'])for(const f of fs.readdirSync(dir).sort((a,b)=>(b.startsWith('a_'))-(a.startsWith('a_'))))Object.entries(JSON.parse(fs.readFileSync(path.join(dir,f)))).forEach(([d,v])=>{if(v&&typeof v==='object'&&!Array.isArray(v))for(const l in v)merke(norm(d),l,v[l])});
global.window={};require(path.resolve('uebersicht_daten.js'));const files=new Set();const w=o=>{if(Array.isArray(o))o.forEach(w);else if(o&&typeof o==='object'){if(o.c==='online')files.add(o.u);else Object.values(o).forEach(w)}};w(window.UEB.groups);
// Varianten mit digitalem Einstieg (nicht in der Übersicht als eigene Kachel)
for(const f of fs.readdirSync('.'))if(/^LF[236]_M_\d+_Arbeitsblatt_online_.*Einstieg-digital\.html$/.test(f))files.add(f);
const parse=s=>{const a=s.search(/var TR\s*=\s*\{/);const i=s.indexOf('{',a);let d=0,q=false;for(let j=i;j<s.length;j++){const c=s[j];if(q){if(c==='\\')j++;else if(c==='"')q=false;}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'&&!--d)return {i,e:j+1,TR:JSON.parse(s.slice(i,j+1))}}};
(async()=>{
  const b=await chromium.launch(),p=await b.newPage(),docs=[];
  for(const f of [...files].filter(f=>/^LF[236]_/.test(f))){
    const s=fs.readFileSync(f,'utf8'),r=parse(s),order=JSON.parse(/var LORDER = (\[[^\]]*\])/.exec(s)[1]);
    await p.goto('file://'+path.resolve(f));
    const de=await p.evaluate(()=>{const o={};document.querySelectorAll('[data-k]').forEach(e=>{const c=e.cloneNode(true);c.querySelectorAll('[data-k],.tl,.tlb').forEach(x=>x.remove());o[e.dataset.k]=c.textContent});return o});
    for(const k in r.TR)order.forEach((l,i)=>merke(norm(de[k]||''),l,r.TR[k][i]));
    docs.push({f,s,r,order,de});
  }
  await b.close();
  const todo=new Map();let ohne=0;
  for(const {f,s,r,order,de} of docs){
    let neu=0,offen=0;
    for(const k in r.TR){const d=norm(de[k]||''),t=r.TR[k];
      for(const l of L){const i=order.indexOf(l);if(t[i])continue;
        const x=tm[d]&&tm[d][l];
        if(x){while(t.length<order.length)t.push('');t[i]=x;neu++;}
        else if(!d)ohne++;
        else{offen++;const m=todo.get(d)||new Set();m.add(l);todo.set(d,m);}}}
    if(process.argv[2]==='bauen'){fs.writeFileSync(f,s.slice(0,r.i)+JSON.stringify(r.TR).replace(/<\//g,'<\\/')+s.slice(r.e));console.log(f,'neu',neu,'offen',offen);}
  }
  const arr=[...todo].map(([d,m])=>[L.filter(l=>m.has(l)).join(),d]);
  if(process.argv[2]!=='bauen')fs.writeFileSync(path.join(os.tmpdir(),'a_todo.json'),JSON.stringify(arr));
  const g={};for(const [k,d] of arr){g[k]=g[k]||[0,0];g[k][0]++;g[k][1]+=d.split(' ').length}
  const by={};for(const d of docs){const lf=d.f.slice(0,3);by[lf]=by[lf]||new Set();for(const k in d.r.TR){const x=norm(d.de[k]||'');if(todo.has(x))by[lf].add(x)}}
  console.log('Dateien',docs.length,'offen',arr.length,'ohne dt. Text',ohne,JSON.stringify(g),Object.fromEntries(Object.entries(by).map(([k,v])=>[k,[v.size,[...v].join(' ').split(' ').length]])));
})();
