/* Karten mischen und umdrehen (EBBE und Krötenwanderung).
   Markierung im HTML: data-dk="Platz" data-dv="Wert" (leer = verdeckt) an jeder Karte,
   data-fertig="1" am Behälter, wenn dort nichts mehr verdeckt ist, data-spaeter = erst nach dem Umdrehen zeigen. */
window.Effekte=(function(){
"use strict";
const KURZ=650,SPANNUNG=3000,ABSTAND=260,MISCHEN=2200;
const stand=new Map(),laeuft=new Map();let erstes=true,frei=0;
const ruhig=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const st=document.createElement('style');
st.textContent=`
.fx-dreh{animation:fxDreh var(--fxd) ease-in-out var(--fxv) both!important;position:relative}
.fx-dreh::after{content:var(--fx-zeichen,'🐦');position:absolute;inset:0;border-radius:inherit;display:flex;align-items:center;justify-content:center;font-size:1.6em;
 background:var(--fx-ruecken,repeating-linear-gradient(45deg,#14264f 0 7px,#1f3a70 7px 14px));border:3px solid #fff;pointer-events:none;animation:fxWeg var(--fxd) linear var(--fxv) both}
.fx-dreh.fx-lang{animation-name:fxLang!important;z-index:6}
.fx-dreh.fx-lang::after{animation-name:fxWegLang}
@keyframes fxDreh{0%{transform:scaleX(1)}50%{transform:scaleX(0) scale(1.1)}100%{transform:scaleX(1)}}
@keyframes fxWeg{0%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes fxLang{0%{transform:none}10%{transform:translateY(-8px) rotate(-7deg) scale(1.15)}20%{transform:translateY(-8px) rotate(7deg) scale(1.2)}30%{transform:translateY(-8px) rotate(-7deg) scale(1.25)}40%{transform:translateY(-8px) rotate(5deg) scale(1.3)}
 50%{transform:translateY(-10px) scale(1.35);filter:drop-shadow(0 0 14px #ffd34d)}72%{transform:translateY(-10px) scaleX(0) scaleY(1.45)}92%{transform:translateY(-6px) scale(1.4);filter:drop-shadow(0 0 18px #ffd34d)}100%{transform:none}}
@keyframes fxWegLang{0%,71.9%{opacity:1}72%,100%{opacity:0}}
.fx-spaeter{animation:fxEin .5s ease var(--fxv) both}
@keyframes fxEin{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
#fxMisch{position:fixed;inset:0;z-index:50;background:rgba(8,14,32,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;color:#fff;font:900 30px system-ui,sans-serif}
#fxMisch .p{position:relative;width:90px;height:126px}
#fxMisch .p i{position:absolute;inset:0;border-radius:12px;border:4px solid #fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:40px;
 background:var(--fx-ruecken,repeating-linear-gradient(45deg,#14264f 0 7px,#1f3a70 7px 14px));box-shadow:0 3px 8px #0008;animation:fxMischen .55s ease-in-out ${Math.floor(MISCHEN/550)} both}
@keyframes fxMischen{0%,100%{transform:translate(0,0)}50%{transform:translate(var(--x),var(--y)) rotate(var(--r))}}`;
document.head.appendChild(st);

function mischen(){
  if(ruhig)return;
  const alt=document.getElementById('fxMisch');if(alt)alt.remove();
  const o=document.createElement('div');o.id='fxMisch';o.setAttribute('role','status');
  let k='';for(let i=0;i<8;i++){const l=i%2?1:-1;k+=`<i style="--x:${l*(70+i*6)}px;--y:${-12+i*3}px;--r:${l*(8+i*2)}deg;animation-delay:${i*.06}s">${getComputedStyle(document.body).getPropertyValue('--fx-zeichen').replace(/['"\s]/g,'')||'🐦'}</i>`;}
  o.innerHTML=`<div class="p">${k}</div><div>Es wird gemischt …</div>`;
  document.body.appendChild(o);frei=Date.now()+MISCHEN;setTimeout(()=>o.remove(),MISCHEN);
}
/* neue Runde: alles vergessen und mischen */
function neueRunde(){stand.clear();laeuft.clear();erstes=false;mischen();}

/* nach jedem Neuzeichnen aufrufen */
function anwenden(root){
  const jetzt=Date.now(),neu=[];
  root.querySelectorAll('[data-dk]').forEach(el=>{
    const k=el.dataset.dk,v=el.dataset.dv;
    if(stand.get(k)!==v){if(!erstes&&v!=='')neu.push(el);else laeuft.delete(k);stand.set(k,v);}
  });
  erstes=false;
  if(!ruhig){
    /* nacheinander umdrehen; die letzte Karte eines fertigen Tisches langsam und ganz zum Schluss */
    const lang=new Set();
    root.querySelectorAll('[data-fertig="1"]').forEach(g=>{const l=neu.filter(el=>g.contains(el));if(l.length)lang.add(l[l.length-1]);});
    let t=Math.max(jetzt,frei);
    neu.filter(el=>!lang.has(el)).forEach(el=>{laeuft.set(el.dataset.dk,{ab:t,d:KURZ,lang:false});t+=neu.length>1?ABSTAND:0;});
    if(lang.size&&neu.length>lang.size)t+=KURZ;
    lang.forEach(el=>{laeuft.set(el.dataset.dk,{ab:t,d:SPANNUNG,lang:true});t+=SPANNUNG*.6;});
  }
  /* auch nach erneutem Zeichnen an derselben Stelle weiterlaufen */
  root.querySelectorAll('[data-dk]').forEach(el=>{
    const a=laeuft.get(el.dataset.dk);if(!a||el.dataset.dv==='')return;
    if(jetzt>=a.ab+a.d){laeuft.delete(el.dataset.dk);el.classList.remove('fx-dreh','fx-lang');return;}
    if(el.fx===a)return;el.fx=a;
    el.style.setProperty('--fxd',a.d+'ms');el.style.setProperty('--fxv',(a.ab-jetzt)+'ms');
    el.classList.add('fx-dreh');el.classList.toggle('fx-lang',a.lang);
  });
  const r=rest();
  if(r>0)root.querySelectorAll('[data-spaeter]').forEach(el=>{if(el.fx)return;el.fx=true;el.style.setProperty('--fxv',r+'ms');el.classList.add('fx-spaeter');});
}
/* Millisekunden, bis die letzte Karte liegt */
function rest(){let e=0;laeuft.forEach(a=>{e=Math.max(e,a.ab+a.d);});return Math.max(0,e-Date.now());}
return {anwenden,neueRunde,rest};
})();
