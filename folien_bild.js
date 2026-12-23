/* Bildfolien mit Piktogrammen für die „Einstieg live (mehrsprachig)“-Präsentationen (LF 2).
   window.BILD(block, tx) liefert das HTML; tx(textObjekt) kommt aus der Präsentation (Tafel: Deutsch, Handy: Sprache). */
(function(){
"use strict";
var K='#1B1340',S='stroke="'+K+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
function svg(b,vb){return '<svg viewBox="'+(vb||'0 0 100 100')+'" aria-hidden="true"><g '+S+'>'+b+'</g></svg>';}
function r(x,y,w,h,f,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||4)+'" fill="'+f+'"/>';}
function c(x,y,rr,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="'+f+'"/>';}
function p(d,f){return '<path d="'+d+'" fill="'+(f||'none')+'"/>';}
var Y='#FFD23F',P='#FF3D81',C='#27C3F2',M='#2FD493',V='#7B4DFF',O='#FF8A3D',W='#fff',H='#FFC9A8';
var I={
 hands:p('M6 40l20-10 22 8-10 16q10 8 18-4l8-6 30 28-14 12-10-6-12 10-30-18-14 4-8-6z',H)+p('M46 38l20-10 28 14M58 66l10 8M48 72l9 7'),
 medal:p('M30 6l20 34 20-34h-14l-6 12-6-12z',P)+c(50,66,28,Y)+p('M50 50l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z',W),
 box:p('M10 34l40-18 40 18v42L50 94 10 76z',O)+p('M10 34l40 18 40-18M50 52v42M30 25l40 18'),
 glass:c(42,42,30,'#E8F8FF')+p('M64 64l26 26')+p('M28 42l10 10 18-20'),
 bag:p('M20 34h60l6 58H14z',Y)+p('M36 44V24a14 14 0 0 1 28 0v20')+p('M40 58q0-10 10-10t10 9q0 6-10 11v5')+c(50,83,3,K),
 euro:c(50,50,40,Y)+p('M66 32q-28-10-30 18t30 18M28 45h26M28 57h24'),
 clock:c(50,50,40,C)+c(50,50,32,W)+p('M50 28v22l16 10'),
 health:p('M50 90C2 58 8 16 32 16q14 0 18 14 4-14 18-14 24 0 30 30-4 20-48 44z',M)+p('M20 50h16l8-14 10 28 8-14h18'),
 leaf:p('M16 82Q10 16 88 14 90 86 26 78z',M)+p('M10 92Q34 56 68 36'),
 shield:p('M50 6l38 14v28q-4 32-38 46Q16 80 12 48V20z',C)+p('M32 50l12 12 24-24'),
 crown:p('M10 76L6 28l26 22 18-34 18 34 26-22-4 48z',Y)+r(10,76,80,14,O),
 heart:p('M50 90C8 62 6 36 14 24q18-22 36 4 18-26 36-4 8 12 6 26Q84 70 50 90z',P),
 friends:c(30,30,14,H)+c(70,30,14,H)+p('M8 82q0-32 22-32t22 32z',V)+p('M48 82q0-32 22-32t22 32z',C),
 mirror:'<ellipse cx="50" cy="40" rx="30" ry="34" fill="#E8F8FF"/>'+p('M50 74v20M32 94h36M36 28q6-12 18-12M80 6l3 9 9 3-9 3-3 9-3-9-9-3 9-3z',Y),
 party:p('M14 90l20-54 30 30z',O)+p('M50 34q4-18 20-22M62 48q14-10 28-6')+c(80,22,5,P)+c(46,14,5,C)+c(86,62,5,M),
 jacket:p('M34 10L12 28 6 72l16 4 4-30v46h48V46l4 30 16-4-6-44-22-18-16 14z',C)+p('M50 24v68'),
 tag:p('M8 52V10h42l42 42-40 40z',P)+c(28,30,7,W)+p('M42 70l28-28')+c(44,48,5,W)+c(66,66,5,W),
 tree:p('M50 6L22 44h14L16 72h68L64 44h14z',M)+r(42,72,16,22,O),
 ask:p('M8 14h84v54H46L22 90V68H8z',W)+p('M38 32q2-12 14-11t9 12q-2 6-11 9v5')+c(50,57,3,K),
 bulb:p('M34 66q-20-16-14-36 8-22 30-22t30 22q6 20-14 36v10H34z',Y)+r(36,76,28,8,W)+r(40,84,20,8,W),
 talk:p('M8 12h84v54H52L28 90V66H8z',M)+p('M28 32h44M28 48h30'),
 pen:r(18,10,56,80,W)+p('M30 28h32M30 42h32M30 56h18')+p('M54 82l4-16 28-28 12 12-28 28z',Y)
};
var CSS='.bild{display:grid;gap:.7em;grid-template-columns:repeat(var(--n),minmax(0,1fr));margin:.6em 0;text-align:center}'
+'.bild .kc{background:#fff;color:#1B1340;border:4px solid #1B1340;border-top-width:12px;border-radius:20px;box-shadow:5px 5px 0 #1B1340;padding:.6em .4em;display:flex;flex-direction:column;align-items:center;gap:.35em;animation:bildin .45s both}'
+'.bild .kc:nth-child(4n+1){border-top-color:#FF3D81}.bild .kc:nth-child(4n+2){border-top-color:#27C3F2}.bild .kc:nth-child(4n+3){border-top-color:#2FD493}.bild .kc:nth-child(4n){border-top-color:#7B4DFF}'
+'.bild .ico{width:clamp(56px,min(11vw,19vh),190px);aspect-ratio:1}.bild .ico svg{width:100%;height:100%;display:block}'
+'.bild .h,.bild .s{display:block;font-weight:800;line-height:1.25}.bild .s{font-weight:600;font-size:.82em}.bild span.de,.bild span.tl{display:block;text-align:center}'
+'.bild span.tl{font-size:.88em;color:#7A1F86;margin-top:.15em}'
+'.berg{max-width:1000px;margin:.4em auto;border:4px solid #1B1340;border-radius:20px;overflow:hidden;position:relative;background:#0F4C81}.berg svg{display:block;width:100%;height:auto;max-height:44vh}'
+'.berg .zeile{display:flex;gap:.8em;align-items:center;justify-content:center;padding:.5em .7em;color:#fff;font-weight:800;text-align:center}.berg .oben{background:#DDF3FF;color:#1B1340}.berg .zeile span.tl{color:inherit;display:block;font-weight:600}.berg .zeile span.de{display:block}'
+'#tmain .bild,#tmain .berg{font-size:clamp(16px,3.4vh,42px)}#tmain .bild{margin:.3em 0}#tmain .bild .ico{width:clamp(52px,13vh,210px)}#tmain .berg{max-width:1100px}#tmain .berg svg{height:34vh}'
+'@keyframes bildin{from{opacity:0;transform:translateY(20px)}}@media(prefers-reduced-motion:reduce){.bild .kc{animation:none}}'
+'@media(max-width:700px){.bild{grid-template-columns:repeat(2,minmax(0,1fr))}.bild.n1{grid-template-columns:1fr}.bild .ico{width:64px}}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

function berg(b,tx){
  var bild=svg('<rect x="-800" y="0" width="2000" height="66" fill="#DDF3FF" stroke="none"/><rect x="-800" y="66" width="2000" height="174" fill="#1D6FA5" stroke="none"/>'
    +p('M160 66L188 30l14 14 14-24 26 46z','#fff')+p('M160 66h82l60 52-22 30 20 40-70 44-78-14-40-58 30-36z','#BFE6FA')
    +'<path d="M-800 66q20-7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#fff"/>','0 0 400 240');
  return '<div class="berg"><div class="zeile oben">👀 <span>'+tx(b.oben)+'</span></div>'+bild+'<div class="zeile">🤫 <span>'+tx(b.unten)+'</span></div></div>';
}
window.BILD=function(b,tx){
  if(b.berg)return berg(b,tx);
  return '<div class="bild n'+b.c.length+'" style="--n:'+(b.c.length===6?3:b.c.length)+'">'+b.c.map(function(it){
    return '<div class="kc">'+(it.i?'<span class="ico">'+svg(I[it.i])+'</span>':'')+'<span class="h">'+tx(it.t)+'</span>'+(it.s?'<span class="s">'+tx(it.s)+'</span>':'')+'</div>';}).join('')+'</div>';
};
})();
