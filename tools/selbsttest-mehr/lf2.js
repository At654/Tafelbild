// Sprachen in den LF2-Selbsttests ergänzen (Format: feste <span class="tr tr-xx">, var D, PRUEFUNG.tr).
//   node tools/selbsttest-mehr/lf2.js offen <Datei...>  -> fehlende deutsche Texte (JSON)
//   node tools/selbsttest-mehr/lf2.js bauen <Datei...>  -> ergänzt es, pt, ru, uk
// Übersetzungen: tm/<name>.<sprache>.json ({deutsch: übersetzt}).
const fs=require('fs'),path=require('path');
const ALT=['ar','vi','tr'],NEU=['es','pt','ru','uk'],NAMEN={es:'Español',pt:'Português',ru:'Русский',uk:'Українська'};
const TM={};for(const l of NEU)TM[l]={};
const dir=path.join(__dirname,'tm');
for(const f of fs.readdirSync(dir).sort()){const l=f.split('.').at(-2);if(TM[l])Object.assign(TM[l],JSON.parse(fs.readFileSync(path.join(dir,f))))}
const txt=s=>typeof s==='string'&&/[a-zäöü]{2}/i.test(s);
const [cmd,...files]=process.argv.slice(2);const offen={};
const einmal=(h,a,b,f)=>{if(!h.includes(a))throw new Error(f+': fehlt '+a.slice(0,60));return h.split(a).join(b)};
for(const f of files){
  let h=fs.readFileSync(f,'utf8');if(h.includes('data-l="uk"'))continue;
  let fehlt=0;
  const need=(l,d)=>{if(TM[l][d]!==undefined)return TM[l][d];if(txt(d)){(offen[d]??=new Set()).add(l);fehlt++;return ''}return d};
  // 1. feste Spans
  const grp=/<span class="tr tr-ar" lang="ar" dir="rtl">((?:(?!<\/span>).)*)<\/span><span class="tr tr-vi" lang="vi">((?:(?!<\/span>).)*)<\/span><span class="tr tr-tr" lang="tr">((?:(?!<\/span>).)*)<\/span>/gs;
  const [kopf,rest]=[h.slice(0,h.indexOf('<script')),h.slice(h.indexOf('<script'))];
  const neuKopf=kopf.replace(grp,(m,a,v,t,off)=>{
    const vor=kopf.slice(0,off).split(/<(?:div|p|h1|h2|th|button|label|td)\b[^>]*>/).at(-1);
    const de=vor.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
    return m+NEU.map(l=>'<span class="tr tr-'+l+'" lang="'+l+'">'+need(l,de)+'</span>').join('')});
  h=neuKopf+rest;
  // 2. var D
  h=h.replace(/(var D = )(\{.*\});[ \t]*$/m,(m,x,y)=>{const D=JSON.parse(y);
    const walk=o=>{if(!o||typeof o!=='object')return;if(typeof o.de==='string'){for(const l of NEU)o[l]=need(l,o.de);return}for(const k in o)if(k!=='TEXT_TR')walk(o[k])};walk(D);
    const voll=D.TEXT.map((s,i)=>s+(i<D.LUECKEN.length?'('+(i+1)+')':'')).join('');
    for(const l of NEU)D.TEXT_TR[l]=need(l,voll);
    return x+JSON.stringify(D)+';'});
  // 3. Prüfungsteil
  h=h.replace(/(window\.PRUEFUNG=)(\{.*\})(;?\s*<\/script>)/,(m,x,y,z)=>{const P=JSON.parse(y);
    const walk=o=>{if(!o||typeof o!=='object')return;if(o.tr){const v=o.tr.ar;for(const l of NEU){const u={};for(const k in v){const d=o[k];u[k]=Array.isArray(d)?d.map(s=>s===null?null:need(l,s)):need(l,d)}o.tr[l]=u}}for(const k in o)if(k!=='tr')walk(o[k])};walk(P);return x+JSON.stringify(P)+z});
  // 4. Darstellung und Skript
  const alle=ALT.concat(NEU);
  h=einmal(h,'html[data-lang="tr"] .tr-tr{display:block}',['tr',...NEU].map(l=>'html[data-lang="'+l+'"] .tr-'+l).join(', ')+'{display:block}',f);
  h=einmal(h,'html[data-lang="tr"] .speicher .w .tr-tr{display:block}',['tr',...NEU].map(l=>'html[data-lang="'+l+'"] .speicher .w .tr-'+l).join(', ')+'{display:block}',f);
  h=h.replace(/(<button type="button" class="sp" data-l="tr"[^>]*>Türkçe<\/button>)/,(m)=>m+NEU.map(l=>'\n    <button type="button" class="sp" data-l="'+l+'" aria-pressed="false" lang="'+l+'">'+NAMEN[l]+'</button>').join(''));
  const sp=(expr,l)=>'<span class="tr tr-'+l+'" lang="'+l+'">\'+esc('+expr+'.'+l+')+\'</span>';
  h=h.replace(/function bi\(x\)\{.*\}$/m,()=>"function bi(x){ return esc(x.de) + '"+'<span class="tr tr-ar" lang="ar" dir="rtl">\'+esc(x.ar)+\'</span>'+['vi','tr',...NEU].map(l=>sp('x',l)).join('')+"'; }");
  h=h.replace(/function optHTML\(value, x\)\{.*\}$/m,()=>"function optHTML(value, x){ return '<option value=\"'+esc(value)+'\" data-de=\"'+esc(x.de)+'\""+alle.map(l=>' data-'+l+"=\"'+esc(x."+l+")+'\"").join('')+">'+esc(x.de)+'</option>'; }");
  h=h.replace(/'<option value="" data-de="'\+esc\(D\.UI\.(\w+)\.de\)\+'".*?<\/option>'/g,(m,k)=>"optHTML(\"\", D.UI."+k+")");
  const lu=(l)=>'<span class="tr tr-'+l+'" lang="'+l+'"><b>\'+esc(D.UI.lueckentrans.'+l+')+\'</b><br>\'+esc(D.TEXT_TR.'+l+')+\'</span>';
  h=einmal(h,"esc(D.TEXT_TR.tr)+'</span>';","esc(D.TEXT_TR.tr)+'</span>"+NEU.map(lu).join('')+"';",f);
  h=einmal(h,'s==="tr"||s==="de"','s==="tr"||s==="de"||'+NEU.map(l=>'s==="'+l+'"').join('||'),f);
  if(cmd==='bauen'){if(fehlt)throw new Error(f+': '+fehlt+' Texte ohne Übersetzung');fs.writeFileSync(f,h)}
}
if(cmd==='offen')console.log(JSON.stringify(Object.entries(offen).map(([d,s])=>[d,[...s]])));
