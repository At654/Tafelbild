// LF1 M5–M7, WiSo1- und WPF-Online-Fassungen: alle Sätze in TR ergänzen. node tools/komplett/c.js liste|bauen
const fs=require('fs'),path=require('path'),os=require('os');
const L=['uk','ru','pt','vi','es','ar','tr'];
const FL={uk:['🇺🇦','Українська'],ru:['🇷🇺','Русский'],pt:['🇵🇹','Português'],vi:['🇻🇳','Tiếng Việt'],es:['🇪🇸','Español'],ar:['🇸🇦','العربية'],tr:['🇹🇷','Türkçe']};
const tm={};for(const d of [path.join(__dirname,'..','infotext','tm'),path.join(__dirname,'tm')])for(const f of fs.readdirSync(d))Object.entries(JSON.parse(fs.readFileSync(path.join(d,f)))).forEach(([k,v])=>{if(typeof v==='object')Object.assign(tm[k]||(tm[k]={}),v)});
const norm=s=>s.replace(/\s+/g,' ').trim();
global.window={};require(path.resolve('uebersicht_daten.js'));const files=new Set();const w=o=>{if(Array.isArray(o))o.forEach(w);else if(o&&typeof o==='object'){if(o.c==='online')files.add(o.u);else Object.values(o).forEach(w)}};w(window.UEB.groups);
const parse=s=>{const a=s.search(/var TR\s*=\s*\{/);if(a<0)return null;let i=s.indexOf('{',a),d=0,q=false;for(let j=i;j<s.length;j++){const c=s[j];if(q){if(c==='\\')j++;else if(c==='"')q=false;}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'&&!--d){try{return {i,e:j+1,TR:JSON.parse(s.slice(i,j+1))}}catch(x){return null}}}return null;};
const todo=new Map(),docs=[];
for(const f of files){if(/_leicht/.test(f))continue;const s=fs.readFileSync(f,'utf8'),r=parse(s);if(r&&Object.values(r.TR)[0].de)docs.push([f,s,r]);}
for(const [,,r] of docs)for(const t of Object.values(r.TR)){const d=norm(t.de);for(const l of L)if(t[l])(tm[d]||(tm[d]={}))[l]=tm[d][l]||t[l];}
for(const [f,s0,r] of docs){
  let s=s0,neu=0,offen=0;
  for(const t of Object.values(r.TR)){const d=norm(t.de);if(!/[a-zäöü]{3}/i.test(d))continue;
    for(const l of L)if(!t[l]){const x=tm[d]&&tm[d][l];if(x){t[l]=x;neu++;}else{offen++;const m=todo.get(d)||new Set();m.add(l);todo.set(d,m);}}}
  if(process.argv[2]!=='bauen')continue;
  s=s.slice(0,r.i)+JSON.stringify(r.TR).replace(/<\//g,'<\\/')+s.slice(r.e);
  const m=s.match(/var FLAGS = (\{[^}]*\});/),F=JSON.parse(m[1]);
  const add=L.filter(l=>!F[l]);add.forEach(l=>F[l]=FL[l][0]);
  s=s.replace(m[0],()=>'var FLAGS = '+JSON.stringify(F)+';').replace(/var RTL_LANGS = \{[^}]*\};/,'var RTL_LANGS = {"ar": true};');
  const pills=add.map(l=>`<button class="lang-pill" type="button" data-lang="${l}" aria-pressed="false">${FL[l][0]} ${FL[l][1]}</button>`).join('');
  const last=[...s.matchAll(/<button class="lang-pill"[^>]*>[^<]*<\/button>/g)].pop();
  if(add.length){const p=last.index+last[0].length;s=s.slice(0,p)+pills+s.slice(p);}
  fs.writeFileSync(f,s);console.log(f,'neu',neu,'offen',offen,'Knöpfe +',add.join(','));
}
const arr=[...todo].map(([d,s])=>[L.filter(l=>s.has(l)).join(','),d]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
fs.writeFileSync(path.join(os.tmpdir(),'c_todo.json'),JSON.stringify(arr));
const g={};arr.forEach(([k,d])=>{g[k]=g[k]||[0,0];g[k][0]++;g[k][1]+=d.split(' ').length});console.log('Dateien',docs.length,'offen',arr.length,JSON.stringify(g));
