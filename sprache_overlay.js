/* Sprachauswahl für ältere Seiten: Übersetzung unter dem deutschen Text.
   Wörterbuch vorher laden: window.SPR = { "deutscher Text": [vi,ar,tr,uk,es,pt,ru] } · Zahlen stehen als # */
(function(){
var D=window.SPR;if(!D)return;
var L=['vi','ar','tr','uk','es','pt','ru'],N={vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',uk:'Українська',es:'Español',pt:'Português',ru:'Русский'};
var lang=new URLSearchParams(location.search).get('lang')||'',busy=false,K={};
try{lang=lang||localStorage.getItem('spr_overlay')||'';}catch(e){}
function norm(s){return s.replace(/\s+/g,' ').trim().replace(/\d+(?:[.,]\d+)*/g,'#');}
Object.keys(D).forEach(function(k){K[norm(k)]={v:D[k],k:k};});
function suche(text,i){
 var roh=text.replace(/\s+/g,' ').trim();if(!roh)return '';
 if(D[roh])return D[roh][i];
 var e=K[norm(roh)];if(!e)return '';
 var z=roh.match(/\d+(?:[.,]\d+)*/g)||[],j=0;
 return e.v[i].replace(/\d+(?:[.,]\d+)*/g,function(x){var a=e.k.match(/\d+(?:[.,]\d+)*/g)||[],p=a.indexOf(x);return p>=0&&z[p]!==undefined?z[p]:x;});
}
function lauf(){
 var i=L.indexOf(lang);if(i<0||busy)return;busy=true;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,liste=[];
 while((n=w.nextNode())){var p=n.parentElement;if(!p||n._tr===n.nodeValue+lang||p.closest('script,style,svg,option,select,textarea,.spr-tr'))continue;liste.push(n);}
 liste.forEach(function(n){
  n._tr=n.nodeValue+lang;if(n._el){n._el.remove();n._el=null;}
  var t=suche(n.nodeValue,i);if(!t)return;
  var s=document.createElement('span');s.className='spr-tr';s.lang=lang;s.dir=lang==='ar'?'rtl':'ltr';s.textContent=t;
  n.parentNode.insertBefore(s,n.nextSibling);n._el=s;});
 busy=false;
}
function setze(l){lang=l;try{localStorage.setItem('spr_overlay',l);}catch(e){}
 document.querySelectorAll('.spr-tr').forEach(function(x){x.remove();});lauf();}
var st=document.createElement('style');
st.textContent='.spr-tr{display:block;font-size:.85em;font-weight:500;line-height:1.3;color:#0f4c81;background:#eaf4ff;border-radius:6px;padding:1px 6px;margin:2px 0;text-transform:none;letter-spacing:0;overflow-wrap:anywhere;max-width:100%}#spr-wahl{position:fixed;left:8px;bottom:8px;z-index:2147483000;font:600 15px system-ui,sans-serif;padding:8px;border-radius:10px;border:2px solid #0f4c81;background:#fff;color:#0f4c81;max-width:46vw}@media print{#spr-wahl,.spr-tr{display:none}}';
document.head.appendChild(st);
var sel=document.createElement('select');sel.id='spr-wahl';sel.setAttribute('aria-label','Sprache / Language');
sel.innerHTML='<option value="">🌍 Deutsch</option>'+L.map(function(l){return '<option value="'+l+'">'+N[l]+'</option>';}).join('');
sel.value=L.indexOf(lang)>=0?lang:'';sel.onchange=function(){setze(sel.value);};
document.body.appendChild(sel);lauf();
new MutationObserver(function(){lauf();}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
