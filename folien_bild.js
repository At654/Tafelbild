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
 pen:r(18,10,56,80,W)+p('M30 28h32M30 42h32M30 56h18')+p('M54 82l4-16 28-28 12 12-28 28z',Y),
 shirt:p('M32 14L8 32l12 18 10-6v44h40V44l10 6 12-18-24-18q-18 16-36 0z',P),
 up:r(12,58,18,34,C)+r(40,40,18,52,M)+r(68,18,18,74,Y)+p('M12 34l24-16 14 8 30-20M66 6h14v14'),
 warn:p('M50 8l44 80H6z',Y)+p('M50 38v24')+c(50,75,4,K),
 cross:c(50,50,42,P)+'<path d="M33 33l34 34M67 33L33 67" fill="none" stroke="#fff" stroke-width="11"/>',
 check:c(50,50,42,M)+'<path d="M28 52l15 15 30-32" fill="none" stroke="#fff" stroke-width="11"/>',
 stop:p('M32 8h36l24 24v36L68 92H32L8 68V32z',P)+r(26,43,48,14,W),
 ear:p('M34 84q-6-12-12-24-8-48 30-48 30 2 28 32-2 16-14 24-8 8-8 18-4 14-24-2z',O)+p('M40 42q0-16 16-16 14 2 12 16-4 8-12 14M42 56q12 0 6 14'),
 eye:p('M6 50q44-48 88 0-44 48-88 0z',W)+c(50,50,19,C)+c(50,50,8,K),
 smile:c(50,50,42,Y)+c(36,40,4,K)+c(64,40,4,K)+p('M30 60q20 24 40 0'),
 angry:c(50,50,42,O)+c(36,48,4,K)+c(64,48,4,K)+p('M26 30l18 9M74 30l-18 9M34 74q16-14 32 0'),
 mouth:p('M8 50q20-28 42-10 22-18 42 10-20 34-42 34T8 50z',P)+p('M14 52q36 12 72 0'),
 megaphone:p('M12 40h18l44-26v72L30 60H12z',Y)+p('M22 60l8 30h14l-8-28')+p('M84 36q10 14 0 28'),
 ruler:r(6,36,88,28,Y)+p('M20 36v12M34 36v18M48 36v12M62 36v18M76 36v12'),
 person:c(50,26,18,H)+p('M20 94q0-44 30-44t30 44z',C),
 shop:r(14,42,72,50,W)+p('M10 42l8-28h64l8 28q-10 12-20 0-10 12-20 0-10 12-20 0-10 12-20 0z',P)+r(22,58,26,22,C)+r(58,58,18,34,Y),
 book:p('M50 22Q30 8 8 16v66q22-8 42 6 20-14 42-6V16q-22-8-42 6z',W)+p('M50 22v66M18 34h20M18 48h20M62 34h20M62 48h20'),
 cart:p('M6 14h14l12 50h48l12-36H26',C)+c(38,80,8,K)+c(72,80,8,K),
 factory:p('M8 90V46l24 14V46l24 14V46l24 14V14h12v76z',V)+r(20,70,14,10,Y)+r(48,70,14,10,Y),
 cap:p('M4 36l46-20 46 20-46 20z',V)+p('M22 46v26q28 20 56 0V46',C)+p('M90 40v30'),
 gear:p('M42 8h16l3 12 10 5 11-7 11 11-7 11 5 10 12 3v16l-12 3-5 10 7 11-11 11-11-7-10 5-3 12H42l-3-12-10-5-11 7-11-11 7-11-5-10-12-3V43l12-3 5-10-7-11 11-11 11 7 10-5z',C)+c(50,51,15,W),
 ring:c(50,62,28,'#FFF3D1')+c(50,62,18,W)+p('M36 24h28l10 12-24 20-24-20z',C),
 tube:p('M30 18h40l-6 58H36z',C)+r(36,76,28,16,P)+r(28,8,44,10,W),
 sofa:p('M18 50V30h64v20',V)+p('M6 46h16v16h56V46h16v36H6z',P)+p('M16 82v10M84 82v10'),
 swap:p('M14 34h58L60 18M72 34L60 50',Y)+p('M86 66H28l12-16M28 66l12 16'),
 bread:p('M10 46q0-28 40-28t40 28q0 8-8 10v30H18V56q-8-2-8-10z',O)+p('M36 34v14M52 32v14M68 34v14'),
 letter:r(8,22,84,58,W)+p('M8 26l42 32 42-32')+r(68,30,16,18,P),
 gift:r(14,40,72,52,P)+r(8,28,84,16,Y)+r(43,28,14,64,C)+p('M50 28q-26-26-26-8 6 10 26 8zM50 28q26-26 26-8-6 10-26 8z',C),
 speaker:p('M16 58V46q0-34 34-34t34 34v12')+r(8,54,22,36,V,10)+r(70,54,22,36,V,10),
 cheese:p('M10 62L70 24q20 8 20 30v30H10z',Y)+p('M10 62h80')+c(34,73,6,O)+c(62,72,8,O)+c(64,46,6,O),
 pan:c(38,54,32,V)+c(38,54,22,'#E8F8FF')+p('M68 46l28-14 4 10-30 16z',O),
 card:r(8,22,84,58,C,8)+r(8,34,84,12,K)+r(18,58,20,10,Y)+p('M48 63h32'),
 truck:r(6,24,54,46,Y)+p('M60 40h20l14 18v12H60z',C)+c(24,76,10,K)+c(76,76,10,K),
 phone:r(28,6,44,88,V,8)+r(34,16,32,62,'#E8F8FF')+c(50,86,3,W),
 list:r(14,10,72,80,W)+c(30,28,5,M)+c(30,50,5,M)+c(30,72,5,M)+p('M42 28h30M42 50h30M42 72h30')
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
  return '<div class="bild n'+b.c.length+'" style="--n:'+(b.c.length>4?3:b.c.length)+'">'+b.c.map(function(it){
    return '<div class="kc">'+(it.i?'<span class="ico">'+svg(I[it.i])+'</span>':'')+'<span class="h">'+tx(it.t)+'</span>'+(it.s?'<span class="s">'+tx(it.s)+'</span>':'')+'</div>';}).join('')+'</div>';
};
})();
