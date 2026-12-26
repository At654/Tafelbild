// Fehlende Sprachen in Selbsttests ergänzen (Format TRN+LK, dazu PRUEFUNG.tr).
//   node tools/selbsttest-mehr/m.js offen <vi,ar,…> <Datei...>  -> fehlende deutsche Texte (JSON)
//   node tools/selbsttest-mehr/m.js bauen <vi,ar,…> <Datei...>  -> ergänzt die Sprachen
// Übersetzungen: tm/<name>.<sprache>.json ({deutsch: übersetzt}); vorhandene Selbsttests werden mitgenutzt.
const fs=require('fs'),path=require('path'),vm=require('vm');
const NAMEN={es:'Español',pt:'Português',ru:'Русский',uk:'Українська',vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe'};
const RT=/(var TRN=)(\{.*?\})(;?\s*(?:var |<\/script>))/s, RU=/(\bUI=)(\{[^{}]*\})/, RP=/(window\.PRUEFUNG=)(\{.*\})(;?\s*<\/script>)/, RL=/var LK=(\[[^\]]*\]),NM=(\{[^}]*\})/;
const ev=s=>vm.runInNewContext('('+s+')');
const TM={};for(const l in NAMEN)TM[l]={};
const merk=(l,d,t)=>{if(t&&typeof t==='string'&&typeof d==='string'&&TM[l][d]===undefined)TM[l][d]=t};
const dir=path.join(__dirname,'tm');
for(const f of fs.readdirSync(dir).sort()){const l=f.split('.').at(-2);for(const [d,t] of Object.entries(JSON.parse(fs.readFileSync(path.join(dir,f)))))TM[l][d]=t}
const paare=o=>{if(!o||typeof o!=='object')return;
  if(o.tr&&typeof o.tr==='object')for(const l in o.tr)if(TM[l])for(const k in o.tr[l]){const d=o[k],t=o.tr[l][k];if(Array.isArray(d))d.forEach((x,i)=>merk(l,x,t&&t[i]));else merk(l,d,t)}
  if(typeof o.de==='string')for(const l in TM)merk(l,o.de,o[l]);
  for(const k in o)if(k!=='tr')paare(o[k])};
for(const f of fs.readdirSync('.').filter(f=>/Selbsttest.*\.html$/.test(f)).sort()){
  const h=fs.readFileSync(f,'utf8');
  try{const a=RT.exec(h),lk=RL.exec(h);if(a&&lk){const L=ev(lk[1]);for(const re of [RT,RU]){const x=re.exec(h);if(x)for(const [d,v] of Object.entries(ev(x[2])))L.forEach((l,i)=>TM[l]&&merk(l,d,v[i]))}}
    const p=RP.exec(h);if(p)paare(ev(p[2]));
    const D=/var D = (\{.*\});\s*$/m.exec(h);if(D)paare(ev(D[1]))}catch(e){}
}
const txt=s=>typeof s==='string'&&/[a-zäöü]{2}/i.test(s);
const [cmd,neu,...files]=process.argv.slice(2);const offen={};
for(const f of files){
  let h=fs.readFileSync(f,'utf8');const lk=RL.exec(h);if(!RT.test(h)||!lk)throw new Error(f+': anderes Format');
  const L=ev(lk[1]),N=ev(lk[2]),dazu=neu.split(',').filter(l=>!L.includes(l));if(!dazu.length)continue;
  let fehlt=0;const need=(l,d)=>{if(TM[l][d]!==undefined)return TM[l][d];if(txt(d)){(offen[d]??=new Set()).add(l);fehlt++;return ''}return d};
  const spalten=T=>{for(const k in T)if(Array.isArray(T[k])){while(T[k].length<L.length)T[k].push('');for(const l of dazu)T[k].push(need(l,k))}return T};
  for(const re of [RT,RU])h=h.replace(re,(m,x,y,z)=>x+JSON.stringify(spalten(ev(y)))+(typeof z==='string'?z:''));
  h=h.replace(RL,()=>'var LK='+JSON.stringify(L.concat(dazu))+',NM='+JSON.stringify({...N,...Object.fromEntries(dazu.map(l=>[l,NAMEN[l]]))}));
  h=h.replace(RP,(m,x,y,z)=>{const P=ev(y);const walk=o=>{if(!o||typeof o!=='object')return;if(o.tr){const v=o.tr[L[0]];if(v)for(const l of dazu){if(o.tr[l])continue;const u={};for(const k in v){const d=o[k];u[k]=Array.isArray(d)?d.map(s=>s===null?null:need(l,s)):need(l,d)}o.tr[l]=u}}for(const k in o)if(k!=='tr')walk(o[k])};walk(P);return x+JSON.stringify(P)+z});
  if(cmd==='bauen'){if(fehlt)throw new Error(f+': '+fehlt+' Texte ohne Übersetzung');fs.writeFileSync(f,h)}
}
if(cmd==='offen')console.log(JSON.stringify(Object.entries(offen).map(([d,s])=>[d,[...s]])));
