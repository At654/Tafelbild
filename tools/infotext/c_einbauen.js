// Trägt die Infotext-Übersetzungen in var TR ein (LF1 M5–M7, WiSo1, WPF) und ergänzt die Sprachknöpfe.
// Vorher c_liste.js laufen lassen (schreibt den Plan). node tools/infotext/c_einbauen.js
const fs=require('fs'),path=require('path'),os=require('os');
const L=['uk','ru','pt','vi','es','ar','tr'];
const FL={uk:['🇺🇦','Українська'],ru:['🇷🇺','Русский'],pt:['🇵🇹','Português'],vi:['🇻🇳','Tiếng Việt'],es:['🇪🇸','Español'],ar:['🇸🇦','العربية'],tr:['🇹🇷','Türkçe']};
const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
const plan=JSON.parse(fs.readFileSync(path.join(os.tmpdir(),'infotext_plan.json')));
for(const [f,r] of Object.entries(plan)){
  if(r.byLang||!r.items.length){console.log('unverändert',f,r.items.length);continue;}
  let s=fs.readFileSync(f,'utf8');
  const a=s.search(/var TR\s*=\s*\{/);let i=s.indexOf('{',a),d=0,q=false,e=-1;
  for(let j=i;j<s.length;j++){const c=s[j];if(q){if(c==='\\')j++;else if(c==='"')q=false;}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'&&!--d){e=j+1;break;}}
  const TR=JSON.parse(s.slice(i,e));let offen=0,neu=0;
  for(const it of r.items){const t=TR[it.id]||(TR[it.id]={de:it.de});
    for(const l of L)if(!t[l]){const x=tm[it.de]&&tm[it.de][l];if(x){t[l]=x;neu++;}else offen++;}}
  s=s.slice(0,i)+JSON.stringify(TR).replace(/<\//g,'<\\/')+s.slice(e);
  const m=s.match(/var FLAGS = (\{[^}]*\});/),F=JSON.parse(m[1]);
  const add=L.filter(l=>!F[l]);add.forEach(l=>F[l]=FL[l][0]);
  s=s.replace(m[0],()=>'var FLAGS = '+JSON.stringify(F)+';').replace(/var RTL_LANGS = \{[^}]*\};/,'var RTL_LANGS = {"ar": true};');
  const pills=add.map(l=>`<button class="lang-pill" type="button" data-lang="${l}" aria-pressed="false">${FL[l][0]} ${FL[l][1]}</button>`).join('');
  const last=[...s.matchAll(/<button class="lang-pill"[^>]*>[^<]*<\/button>/g)].pop();
  const p=last.index+last[0].length;s=s.slice(0,p)+pills+s.slice(p);
  fs.writeFileSync(f,s);console.log(f,'Sätze',r.items.length,'neu',neu,'offen',offen,'Knöpfe +',add.join(','));
}
