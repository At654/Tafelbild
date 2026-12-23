/* Modul-Überblick für Live-Einstiege: bebilderte Folien mit Piktogrammen, Deutsch + gewählte Sprache.
   Einbinden vor </body>:  <script src="ueberblick/<modul>.js"></script><script src="einstieg_ueberblick.js"></script>
   Die Datendatei setzt window.UEBERBLICK = {kicker, slides:[...]}. Texte sind Arrays in der Reihenfolge von LANG.
   Knopf „Überblick“ an der Tafel und auf den Handys; ?ue=1 öffnet ihn sofort. */
(function(){
"use strict";
var D=window.UEBERBLICK;if(!D||window.__ueb)return;window.__ueb=1;
var LANG=[["de","🇩🇪 Deutsch"],["es","🇪🇸 Español"],["pt","🇵🇹 Português"],["vi","🇻🇳 Tiếng Việt"],["ar","🇸🇦 العربية"],["tr","🇹🇷 Türkçe"],["ru","🇷🇺 Русский"],["uk","🇺🇦 Українська"]];
var BTN=["Überblick","Resumen","Resumo","Tổng quan","نظرة عامة","Genel bakış","Обзор","Огляд"];
var lang=0,i=0,ov=null,x0=null;
try{var sv=localStorage.getItem("ueb_lang");LANG.forEach(function(l,n){if(l[0]===sv)lang=n;});}catch(e){}

/* ---------- Piktogramme (100×100) ---------- */
var K='#1B1340',S='stroke="'+K+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
function svg(b,vb){return '<svg viewBox="'+(vb||'0 0 100 100')+'" aria-hidden="true"><g '+S+'>'+b+'</g></svg>';}
function r(x,y,w,h,f,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||4)+'" fill="'+f+'"/>';}
function c(x,y,rr,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="'+f+'"/>';}
function p(d,f){return '<path d="'+d+'" fill="'+(f||'none')+'"/>';}
var Y='#FFD23F',P='#FF3D81',C='#27C3F2',M='#2FD493',V='#7B4DFF',O='#FF8A3D',W='#fff';
var I={
 bag:p('M20 34h60l6 58H14z',Y)+p('M36 44V24a14 14 0 0 1 28 0v20')+c(50,66,15,P)+p('M50 57l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z',W),
 poster:r(22,8,56,84,W)+r(30,16,40,30,C)+c(58,26,6,Y)+p('M30 46l13-15 10 11 8-7 9 11z',M)+p('M32 58h36M32 68h36M32 78h22'),
 column:p('M26 20h48v68H26z',M)+p('M20 20q30-22 60 0z',V)+r(18,86,64,10,V)+r(33,30,34,42,W)+p('M40 42h20M40 52h20M40 62h12'),
 spot:r(8,20,84,60,V,8)+p('M40 36l26 14-26 14z',Y),
 radio:p('M28 34L72 10')+r(8,34,84,56,O,10)+c(33,62,17,W)+c(33,62,6,K)+p('M62 50h20M62 62h20')+c(72,77,5,Y),
 ad:r(10,18,80,68,W)+p('M18 30h64')+r(18,40,30,26,P)+p('M56 42h26M56 52h26M56 62h26M18 76h64'),
 paper:r(14,14,62,74,W)+p('M76 30h12v48q0 10-12 10',C)+p('M24 28h42')+r(24,38,20,18,Y)+p('M52 40h14M52 52h14M24 66h42M24 76h42'),
 cheese:p('M10 62L70 24q20 8 20 30v30H10z',Y)+p('M10 62h80')+c(34,73,6,O)+c(62,72,8,O)+c(64,46,6,O),
 counter:r(10,52,80,38,C)+p('M10 52q4-34 40-34t40 34z','#E8F8FF')+p('M22 52l16-14 12 14M54 52l14-16 14 16',Y),
 eye:p('M6 50q44-48 88 0-44 48-88 0z',W)+c(50,50,19,C)+c(50,50,8,K),
 ear:p('M34 84q-6-12-12-24-8-48 30-48 30 2 28 32-2 16-14 24-8 8-8 18-4 14-24-2z',O)+p('M40 42q0-16 16-16 14 2 12 16-4 8-12 14M42 56q12 0 6 14'),
 tongue:p('M12 34q38 26 76 0',P)+p('M30 45v24q0 22 20 22t20-22V45q-20 10-40 0z',P)+p('M50 52v24'),
 nose:p('M46 10q0 34-22 58 0 16 18 14 8 12 18 0 18 2 16-14-12-10-12-22',"#FFC9A8")+p('M78 36q10 8 0 16t0 16M90 30q12 10 0 22t0 22'),
 hand:p('M30 92q-6-14-18-30-4-10 5-11 6 0 13 11V22q0-7 7-7t7 7v24V12q0-7 7-7t7 7v34V18q0-7 7-7t7 7v32V32q0-7 7-7t7 7v32q0 18-10 28z','#FFC9A8'),
 tv:p('M36 8l14 18 16-18')+r(8,26,84,58,V,10)+r(18,36,48,38,C)+c(79,44,4,Y)+c(79,60,4,Y)+p('M28 84l-6 10M72 84l6 10'),
 web:c(50,50,40,C)+p('M10 50h80M50 10q-42 40 0 80M50 10q42 40 0 80M18 28q32 14 64 0M18 72q32-14 64 0'),
 bus:r(8,20,84,56,M,12)+r(16,30,20,20,W)+r(40,30,20,20,W)+r(64,30,20,20,W)+r(16,56,68,12,Y)+c(28,78,10,K)+c(72,78,10,K),
 shop:r(14,42,72,50,W)+p('M10 42l8-28h64l8 28q-10 12-20 0-10 12-20 0-10 12-20 0-10 12-20 0z',P)+r(22,58,26,22,C)+r(58,58,18,34,Y),
 shirt:p('M32 14L8 32l12 18 10-6v44h40V44l10 6 12-18-24-18q-18 16-36 0z',P)+c(62,48,7,Y),
 target:c(50,50,42,W)+c(50,50,28,P)+c(50,50,13,W)+c(50,50,3,K),
 bulb:p('M34 66q-20-16-14-36 8-22 30-22t30 22q6 20-14 36v10H34z',Y)+r(36,76,28,8,W)+r(40,84,20,8,W)+p('M42 48l8 10 8-10M50 58v18'),
 megaphone:p('M12 40h18l44-26v72L30 60H12z',Y)+p('M22 60l8 30h14l-8-28')+p('M84 36q10 14 0 28'),
 check:c(50,50,42,M)+'<path d="M28 52l15 15 30-32" fill="none" stroke="#fff" stroke-width="11"/>'
};

/* ---------- Texte ---------- */
function T(a,cls){var de='<span class="de">'+a[0]+'</span>';
  if(!lang)return '<span class="t '+(cls||'')+'">'+de+'</span>';
  var x=a[lang];return '<span class="t '+(cls||'')+'">'+de+(x&&x!==a[0]?'<span class="x" dir="auto" lang="'+LANG[lang][0]+'">'+x+'</span>':'')+'</span>';}
function ico(n){return '<span class="ico">'+svg(I[n])+'</span>';}
function card(it,n){return '<div class="kc k'+(n%4)+'" style="--d:'+n*.12+'s">'+ico(it.i)+(it.i2?'<span class="arrow">▼</span>'+ico(it.i2):'')+T(it.t,"h")+(it.s?T(it.s):'')+'</div>';}
var R={
 cards:function(s){return '<div class="grid n'+s.items.length+'">'+s.items.map(card).join('')+'</div>';},
 versus:function(s){return '<div class="vs">'+card(s.left,0)+'<div class="plus">+</div>'+card(s.right,1)+'</div>';},
 sum:function(s){return '<div class="sum">'+s.items.map(function(it,n){return (n?'<div class="plus">'+(n===s.items.length-1?'=':'+')+'</div>':'')+card(it,n);}).join('')+'</div>';}
};

var CSS='#ueb{position:fixed;inset:0;z-index:2147483000;background:linear-gradient(150deg,#FFF3D1,#FFFDF6 45%,#E6DBFF);color:#1B1340;display:flex;flex-direction:column;font-family:Nunito,"Noto Sans Arabic",system-ui,Arial,sans-serif;font-size:clamp(17px,min(1.9vw,3.1vh),38px);direction:ltr}'
+'#ueb *{box-sizing:border-box}#ueb header{display:flex;flex-wrap:wrap;gap:.35em;align-items:center;padding:.5em .8em;background:#1B1340}'
+'#ueb header b{color:#FFD23F;margin-right:auto;font-size:.75em}#ueb button{font:inherit;font-weight:800;cursor:pointer;color:#1B1340;border:3px solid #1B1340;border-radius:99px;background:#fff;padding:.15em .7em;min-height:40px}'
+'#ueb header button{font-size:14px;border-color:#fff;flex:none}#ueb header button.on{background:#FFD23F;border-color:#FFD23F}'
+'#ueb header{padding-right:64px;position:relative}#ueb header [data-a=x]{position:absolute;right:10px;top:8px}@media(max-width:700px){#ueb header{padding-right:.8em}#ueb header [data-a=x]{position:static}}'
+'#ueb main{flex:1;overflow:auto;padding:1em 3vw;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:.9em;text-align:center}'
+'#ueb .t{display:block;line-height:1.22}#ueb .de{display:block;font-weight:800;font-size:1em;color:#1B1340;margin:0;line-height:1.22;text-align:center;opacity:1}#ueb .t{text-align:center}#ueb .x{display:block;font-size:.86em;font-weight:600;color:#7A1F86;margin-top:.15em}'
+'#ueb .title .de{font-size:2em;font-weight:900}#ueb .h .de{font-size:1.25em;font-weight:900}'
+'#ueb .grid{display:grid;gap:.9em;width:100%;max-width:1500px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}#ueb .n2{--n:2}#ueb .n3{--n:3}#ueb .n4{--n:4}#ueb .n5{--n:5}#ueb .n6{--n:3}'
+'#ueb .vs,#ueb .sum{display:flex;gap:1em;align-items:stretch;justify-content:center;width:100%;max-width:1400px}#ueb .vs>.kc,#ueb .sum>.kc{flex:1}#ueb .plus{align-self:center;font-size:2.4em;font-weight:900;color:#FF3D81}'
+'#ueb .kc{background:#fff;border:4px solid #1B1340;border-radius:22px;box-shadow:6px 6px 0 #1B1340;padding:.8em .6em;display:flex;flex-direction:column;align-items:center;gap:.4em;animation:uebin .45s var(--d) both}'
+'#ueb .k0{border-top:14px solid #FF3D81}#ueb .k1{border-top:14px solid #27C3F2}#ueb .k2{border-top:14px solid #2FD493}#ueb .k3{border-top:14px solid #7B4DFF}'
+'#ueb .ico{display:block;width:clamp(64px,min(13vw,24vh),260px);aspect-ratio:1}#ueb .n6 .ico{width:clamp(56px,min(9vw,15vh),160px)}#ueb .ico svg{width:100%;height:100%}#ueb .arrow{color:#FF3D81;line-height:1}'
+'#ueb .arrow~.ico{width:clamp(56px,min(8vw,13vh),140px)}#ueb .ico:has(~.arrow){width:clamp(56px,min(8vw,13vh),140px)}'
+'#ueb .merke{background:#FFD23F;border:4px solid #1B1340;border-radius:99px;padding:.45em 1.2em;box-shadow:5px 5px 0 #1B1340;max-width:1200px}'
+'#ueb footer{display:flex;align-items:center;justify-content:center;gap:.8em;padding:.5em;flex-wrap:wrap}#ueb footer button{font-size:1.1em;min-width:3em}#ueb .go{background:#2FD493}'
+'#ueb .dots{display:flex;gap:6px}#ueb .dots i{width:12px;height:12px;border-radius:50%;border:3px solid #1B1340}#ueb .dots i.on{background:#FF3D81}'
+'body.ueb-offen #pkkSw,body.ueb-offen #uebbtn{display:none}'
+'@keyframes uebin{from{opacity:0;transform:translateY(24px) scale(.95)}}@media(prefers-reduced-motion:reduce){#ueb .kc{animation:none}}'
+'@media(max-width:700px){#ueb{font-size:16px}#ueb header{flex-wrap:nowrap;overflow-x:auto}#ueb header b{display:none}#ueb header [data-a=x]{order:-1}#ueb .kc{padding:.6em .4em}#ueb .grid{--n:2}#ueb .vs,#ueb .sum{flex-direction:column;align-items:center}#ueb .vs>.kc,#ueb .sum>.kc{width:100%}#ueb .ico{width:84px}#ueb .title .de{font-size:1.5em}#ueb .h .de{font-size:1.05em}#ueb .merke{border-radius:20px}}'
+'#uebbtn{position:fixed;right:12px;bottom:84px;z-index:39;font:800 16px Nunito,system-ui,sans-serif;background:#FFD23F;color:#1B1340;border:3px solid #1B1340;border-radius:99px;padding:10px 18px;box-shadow:3px 3px 0 #1B1340;cursor:pointer;min-height:46px}';

function draw(){
  var s=D.slides[i],n=D.slides.length;
  ov.querySelector("header").innerHTML='<b>'+D.kicker+'</b>'+LANG.map(function(l,k){return '<button data-l="'+k+'" class="'+(k===lang?'on':'')+'" aria-pressed="'+(k===lang)+'">'+l[1]+'</button>';}).join('')+'<button data-a="x" aria-label="Schließen">✕</button>';
  var m=ov.querySelector("main");
  m.innerHTML=T(s.title,"title")+R[s.type](s)+(s.merke?'<div class="merke">'+T(s.merke,"h")+'</div>':'');
  m.scrollTop=0;var on=ov.querySelector('header .on');if(on&&on.parentNode.scrollWidth>on.parentNode.clientWidth)on.parentNode.scrollLeft=on.offsetLeft-80;
  ov.querySelector("footer").innerHTML='<button data-a="p"'+(i?'':' disabled style="opacity:.35"')+' aria-label="Zurück">◀</button><span class="dots">'+D.slides.map(function(_,k){return '<i class="'+(k===i?'on':'')+'"></i>';}).join('')+'</span>'
    +(i<n-1?'<button data-a="n" aria-label="Weiter">▶</button>':'<button data-a="x" class="go">🚀 Los geht’s!</button>');
}
function go(d){var j=Math.max(0,Math.min(D.slides.length-1,i+d));if(j!==i){i=j;draw();}}
function close(){if(ov){ov.remove();ov=null;document.body.classList.remove("ueb-offen");document.removeEventListener("keydown",key,true);}}
function key(e){var k=e.key;if(k==="ArrowRight"||k===" "||k==="PageDown")go(1);else if(k==="ArrowLeft"||k==="PageUp")go(-1);else if(k==="Escape")close();else return;e.preventDefault();e.stopPropagation();}
function open(){
  if(ov)return;i=0;ov=document.createElement("div");ov.id="ueb";ov.setAttribute("role","dialog");ov.innerHTML="<header></header><main></main><footer></footer>";
  ov.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.dataset.l){lang=+b.dataset.l;try{localStorage.setItem("ueb_lang",LANG[lang][0]);}catch(_){}label();draw();}
    else if(b.dataset.a==="n")go(1);else if(b.dataset.a==="p")go(-1);else close();});
  ov.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;},{passive:true});
  ov.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>60)go(d<0?1:-1);},{passive:true});
  document.addEventListener("keydown",key,true);document.body.appendChild(ov);document.body.classList.add("ueb-offen");draw();
}
var btn=document.createElement("button");
function label(){btn.textContent="📖 "+BTN[0]+(lang?" · "+BTN[lang]:"");}
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
btn.id="uebbtn";btn.type="button";btn.onclick=open;label();document.body.appendChild(btn);
if(/[?&#]ue=1/.test(location.href))open();
})();
