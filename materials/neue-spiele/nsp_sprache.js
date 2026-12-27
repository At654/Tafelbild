/* Übersetzung unter dem deutschen Text für Spiele mit Wörterbuch tr/<Spiel>.js (+ tr/_gemein.js).
   Wörterbuch: NSPTR = { "deutscher Text": [vi,ar,tr,uk,es,pt,ru] }  · Zahlen stehen als # */
(function(){
var NSP=window.NSP,L=['vi','ar','tr','uk','es','pt','ru'],busy=false;
var KOPF=/^[^A-Za-zÄÖÜäöüß0-9„"#]+/;
function norm(s){return s.replace(/\s+/g,' ').trim().replace(/\d+(?:[.,]\d+)*/g,'#');}
function suche(text,i){
 var D=window.NSPTR||{},roh=text.replace(/\s+/g,' ').trim(),zahlen=roh.match(/\d+(?:[.,]\d+)*/g)||[],k=norm(roh);
 var e=D[roh]||D[k]||D[roh.replace(KOPF,'')]||D[norm(roh.replace(KOPF,''))];
 if(!e){var m=roh.match(/^(.*?) (ist dran|gewinnt!|setzt eine Runde aus\.)$/);if(m&&D[m[2]])return m[1].replace(KOPF,'')+' '+D[m[2]][i];}
 if(!e||!e[i])return '';
 var n=D[roh]||D[roh.replace(KOPF,'')]?null:zahlen.slice(),j=0;
 return n?e[i].replace(/#/g,function(){var z=n[j++];return z===undefined?'#':z;}):e[i];
}
function lauf(){
 var i=L.indexOf(NSP.lang);if(i<0||busy)return;busy=true;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,liste=[];
 while((n=w.nextNode())){var p=n.parentElement;if(!p||n._tr===n.nodeValue+NSP.lang||p.closest('script,style,svg,.nsp-tr,.tl,option,textarea,[data-o="sprache"]'))continue;liste.push(n);}
 liste.forEach(function(n){
  n._tr=n.nodeValue+NSP.lang;
  if(n._el){n._el.remove();n._el=null;}
  var t=suche(n.nodeValue,i);if(!t)return;
  var s=document.createElement('span');s.className='nsp-tr';s.lang=NSP.lang;s.dir=NSP.lang==='ar'?'rtl':'ltr';s.textContent=t;
  n.parentNode.insertBefore(s,n.nextSibling);n._el=s;});
 busy=false;
}
NSP.uebersetzen=function(lang){
 NSP.lang=lang;
 document.querySelectorAll('.nsp-tr').forEach(function(x){x.remove();});
 lauf();
};
var st=document.createElement('style');st.textContent='.nsp-tr{display:block;font-size:.82em;font-weight:600;line-height:1.3;color:#0f4c81;background:#eaf4ff;border-radius:6px;padding:1px 6px;margin:2px 0}button .nsp-tr{background:rgba(255,255,255,.9)}';
document.head.appendChild(st);
new MutationObserver(function(){lauf();}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
