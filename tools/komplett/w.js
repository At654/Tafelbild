// Ganzes interaktive WiSo-Arbeitsblatt (window.DATA/UI) in allen Sprachen.
// node tools/komplett/w.js liste | bauen
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');
const L=['uk','ru','pt','vi','ar','tr'];
const c=s=>s.replace(/\[\[|\]\]|\{\{|\}\}/g,'').replace(/\s+/g,' ').trim();
const FILES=fs.readdirSync('.').filter(f=>/^WiSo1_M_\d+_Interaktives_Arbeitsblatt_DE-ES\.html$/.test(f)).sort((a,b)=>a.match(/M_(\d+)/)[1]-b.match(/M_(\d+)/)[1]);
const tm={};for(const dir of ['tools/infotext/tm','tools/komplett/tm'])for(const f of fs.readdirSync(dir))Object.entries(JSON.parse(fs.readFileSync(path.join(dir,f)))).forEach(([d,v])=>{if(v&&typeof v==='object'&&!Array.isArray(v))Object.assign(tm[c(d)]||(tm[c(d)]={}),v)});
(async()=>{
  const b=await chromium.launch(),p=await b.newPage(),pairs={};
  for(const f of FILES){
    await p.goto('file://'+path.resolve(f));
    const r=await p.evaluate(()=>{const o=[],seen=new Set();(function w(x){if(x&&typeof x==='object'){if(seen.has(x))return;seen.add(x)}if(Array.isArray(x))x.forEach(w);else if(x&&typeof x==='object'){if(typeof x.d==='string'&&typeof x.s==='string')o.push([x.d,x.s]);Object.values(x).forEach(w)}})(window.DATA);Object.values(window.UI).forEach(u=>o.push([u[0],u[1]]));return o});
    pairs[f]=r.map(([d,s])=>[c(d),c(s)]);
  }
  await b.close();
  const todo=new Map();for(const f of FILES)for(const [d,s] of pairs[f]){const n=L.filter(l=>!(tm[d]&&tm[d][l]));if(n.length&&d&&!todo.has(d))todo.set(d,[n.join(),d,s,f]);}
  const arr=[...todo.values()];
  if(process.argv[2]==='liste'){
    arr.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
    fs.writeFileSync(os.tmpdir()+'/w_todo.json',JSON.stringify(arr.map(a=>a.slice(0,2))));
    const by={};arr.forEach(a=>by[a[0]]=(by[a[0]]||0)+1);console.log('offen',arr.length,'Wörter',arr.map(a=>a[1]).join(' ').split(' ').length,by);
    return;
  }
  require('./w_bauen.js')({FILES,pairs,tm,L,c});
})();
