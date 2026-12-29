// Fügt im Lesetext der interaktiven WiSo-Blätter eine Sprachwahl ein (Übersetzung unter jedem Satz).
// Vorher w_liste.js laufen lassen. node tools/infotext/w_einbauen.js
const fs=require('fs'),path=require('path'),os=require('os');
const L=['uk','ru','pt','vi','es','ar','tr'];
const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
const plan=JSON.parse(fs.readFileSync(path.join(os.tmpdir(),'infotext_wplan.json')));
const SCRIPT=`(function(){
var N={uk:'🇺🇦 Українська',ru:'🇷🇺 Русский',pt:'🇵🇹 Português',vi:'🇻🇳 Tiếng Việt',es:'🇪🇸 Español',ar:'🇸🇦 العربية',tr:'🇹🇷 Türkçe'};
var cur='';try{cur=localStorage.getItem('infotext_lang')||''}catch(e){}
function c(s){return s.replace(/\\[\\[|\\]\\]|\\{\\{|\\}\\}/g,'').replace(/\\s+/g,' ').trim()}
function all(e,s){return [].slice.call(e.querySelectorAll(s))}
var slots=[],bars=[];
function slot(el,de,es){if(!el)return;var d=document.createElement('div');d.className='xl';d.hidden=true;el.appendChild(d);slots.push({d:d,t:Object.assign({es:es&&c(es)},XL[c(de)])})}
function show(){slots.forEach(function(s){var t=cur&&s.t[cur];s.d.hidden=!t;s.d.textContent=t||'';s.d.lang=cur;s.d.dir=cur==='ar'?'rtl':'ltr'});bars.forEach(function(b){all(b,'button').forEach(function(k){k.setAttribute('aria-pressed',String(k.dataset.xl===cur))})})}
window.DATA.tasks.filter(function(t){return t.kind==='read'}).forEach(function(t){
 var box=document.getElementById('t-'+t.id);if(!box)return;var h2=box.querySelector('h2');
 var bar=document.createElement('div');bar.className='xlbar noprint';bar.innerHTML='<b>🌍 Lesetext übersetzen:</b> '+Object.keys(N).map(function(k){return '<button type="button" data-xl="'+k+'">'+N[k]+'</button>'}).join('');
 h2.parentNode.insertBefore(bar,h2.nextSibling);bars.push(bar);
 bar.addEventListener('click',function(e){var k=e.target.closest('button');if(!k)return;cur=cur===k.dataset.xl?'':k.dataset.xl;try{localStorage.setItem('infotext_lang',cur)}catch(x){}show()});
 slot(h2,t.title.d,t.title.s);
 all(box,':scope > p').forEach(function(p,i){if(t.info&&t.info[i])slot(p,t.info[i].d,t.info[i].s)});
 var w=box.querySelector('details.wg .chips');if(w)all(w,'.chip').forEach(function(e,i){var x=window.DATA.wsp[i];if(x)slot(e,x.d,x.s)});
 all(box,'[data-sec]').forEach(function(sec,i){var s=t.secs[i];slot(sec.querySelector(':scope > b'),s.h.d,s.h.s);all(sec,'.rsent').forEach(function(e,j){slot(e,s.sents[j].d,s.sents[j].s)})});
});
show();
})();`;
const CSS='.xlbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 12px}.xlbar button{min-height:40px;padding:4px 12px;border-radius:20px;border:1.5px solid var(--ac);background:var(--acs);color:var(--ac);font:inherit;font-size:.88em;cursor:pointer}.xlbar button[aria-pressed="true"]{background:var(--ac);color:#fff}.xl{font-weight:400;font-size:.88em;color:var(--mu);line-height:1.5;margin-top:2px;overflow-wrap:anywhere}@media print{.xl,.xlbar{display:none!important}}';
for(const [f,tasks] of Object.entries(plan)){
  const XL={};let offen=0;
  for(const t of tasks)for(const d of [t.title,...t.info,...t.wsp,...t.secs.flatMap(s=>[s.h,...s.sents])]){const x=tm[d]||{};XL[d]={};L.forEach(l=>{if(l!=='es'){if(x[l])XL[d][l]=x[l];else offen++;}});}
  let s=fs.readFileSync(f,'utf8').replace(/\n?<!--infotext-->[\s\S]*<!--\/infotext-->/,'');
  const block='<!--infotext--><style>'+CSS+'</style><script>var XL='+JSON.stringify(XL).replace(/</g,'\\u003c')+';\n'+SCRIPT+'</script><!--/infotext-->';
  const i=s.lastIndexOf('</body>');s=i<0?s+'\n'+block:s.slice(0,i)+block+'\n'+s.slice(i);
  fs.writeFileSync(f,s);console.log(f,'Abschnitte',tasks.length,'offen',offen);
}
