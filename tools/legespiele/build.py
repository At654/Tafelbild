# -*- coding: utf-8 -*-
"""Baut die Legespiele für LF 2 und LF 4 (je: Spielen digital · Karten drucken · Für die Lehrkraft).
     materials/bastelboegen/LF_02/LF2_M06_Legespiel_Trimino_Fragetechnik.html
     materials/bastelboegen/LF_02/LF2_M04_Legespiel_Treppe_Gespraechsphasen.html
     materials/bastelboegen/LF_02/LF2_M15_Legespiel_Quartett_Service.html
     materials/bastelboegen/LF_04/LF4_M07_Legespiel_Quartett_Warentraeger.html
     materials/bastelboegen/LF_04/LF4_M08_Legespiel_Domino_Regalzonen.html
     materials/bastelboegen/LF_04/LF4_M10_Legespiel_Loop_Grundpreis.html
   Aufruf: python3 tools/legespiele/build.py   (aus dem Repo-Ordner)"""
import json, os, sys, html, random
from decimal import Decimal, ROUND_HALF_UP
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'klassenspiele'))
sys.path.insert(0, HERE)
import daten as D
from vorlage import CSS, TPL, langs_js

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
esc = lambda s: html.escape(s, quote=False)

EXTRA_CSS = r'''
.tri-wrap{text-align:center}
.tri-wrap svg{max-width:100%;height:auto}
svg text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Ethiopic","Noto Sans Arabic",sans-serif}
.stairs{display:flex;flex-direction:column-reverse;gap:6px;margin:12px 0}
.stair{background:#fff;border:2px solid var(--acc);border-radius:10px;padding:8px 12px;max-width:640px}
.stair .nr{display:inline-block;background:var(--acc);color:#fff;border-radius:99px;width:1.8em;text-align:center;font-weight:800;margin-right:6px}
.stair .s{display:block;margin-top:4px;padding:6px 8px;background:#fff7e0;border-radius:8px;font-style:italic}
.stair.cur{border-style:dashed;opacity:.8}
.qcard{border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);max-width:420px;margin:12px auto}
.qcard .hd{color:#fff;padding:8px 12px;font-weight:700;font-size:.9em}
.qcard .bd{padding:14px;text-align:center}
.qcard .ic{font-size:3em}
.qcard .tx{font-size:1.5em;font-weight:800}
.qcard .lb{font-size:.75em;color:var(--mut);text-transform:uppercase;letter-spacing:.06em}
.qbtns{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.qbtns button{border:0;border-radius:12px;padding:12px;color:#fff;font:inherit;font-weight:700;cursor:pointer;text-align:left}
.qbtns button.wrong{animation:shake .35s}
.qgroups{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin-top:14px}
.qgroups .g{background:#fff;border-radius:12px;border-top:6px solid;padding:8px 10px;font-size:.9em;min-height:80px}
.qgroups .g b{display:block;margin-bottom:4px}
.pq{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0}
.pq.c4{grid-template-columns:1fr 1fr 1fr 1fr}.pq.c4 .tx{font-size:11pt}
.pqc{border:1.5px dashed #888;min-height:6.5cm;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column}
.pqc .hd{color:#fff;padding:4px 8px;font-size:9pt;font-weight:700;display:flex;justify-content:space-between;gap:4px}
.pqc .bd{flex:1;padding:6px 8px;text-align:center;display:flex;flex-direction:column;justify-content:center}
.pqc .ic{font-size:20pt}
.pqc .tx{font-size:12pt;font-weight:800;hyphens:auto;overflow-wrap:anywhere}
.pqc .u{font-size:9.5pt}
.pqc .lb{font-size:8pt;color:#666;text-transform:uppercase}
.pqc ul{margin:0;padding:4px 8px 6px 20px;font-size:7.5pt;text-align:left;border-top:1px solid #ddd}
.pqc li.me{font-weight:800}
.ptri{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ptri svg{width:100%;height:auto;break-inside:avoid;page-break-inside:avoid}
.pl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0}
.plc{border:1.5px dashed #888;min-height:4.3cm;padding:6px 9px;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column;justify-content:space-between}
.plc .hab{font-size:13pt;font-weight:800}
.plc .wer{border-top:2px solid #333;padding-top:5px;font-size:10.5pt}
.plc .st{display:inline-block;background:#000;color:#fff;border-radius:6px;padding:1px 8px;font-size:9pt;font-weight:700;margin-bottom:4px}
.loopcard{background:#fff;border-radius:16px;box-shadow:0 3px 10px rgba(0,0,0,.1);padding:18px;margin:12px 0}
.loopcard .hab{font-size:1.6em;font-weight:800}
.loopcard .wer{border-top:3px solid var(--acc);margin-top:10px;padding-top:10px;font-size:1.3em}
.rech{background:#eef7f0;border-radius:10px;padding:8px 12px;margin-top:8px}
'''

# ------------------------------------------------------------------ gemeinsame JS-Teile
JS_DOMINO = r'''
const N=DATA.steine.length;
const S={chain:[],fehler:0,ue:false};
function stone(i,cls){const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
 return `<div class="stone ${cls||''}"><div class="e">${esc(a.e.de)}${S.ue?U(a.e):''}</div><div class="b">${esc(b.b.de)}${U(b.b)}</div></div>`;}
function newGame(){S.chain=[Math.floor(Math.random()*N)];S.fehler=0;}
newGame();
function renderGame(){
 const last=S.chain[S.chain.length-1];const need=(last+1)%N;const fertig=S.chain.length===N;
 const rest=shuffle(DATA.steine.map((_,i)=>i).filter(i=>S.chain.indexOf(i)<0));
 $('#game').innerHTML=`
 <div class="row"><span class="tag">${S.chain.length} / ${N} Steine</span><span>Fehler: <b id="fz">${S.fehler}</b></span>
  <label style="margin-left:auto"><input type="checkbox" id="ue" ${S.ue?'checked':''}> Erklärungen übersetzen</label>
  <button class="btn grey" id="neu">↺ Neu starten</button></div>
 <div class="chain">${S.chain.map((i,k)=>stone(i,k===S.chain.length-1?'new':'')).join('')}</div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Kreis geschlossen!</b> „${esc(DATA.steine[S.chain[0]].b.de)}“ passt zur Erklärung auf dem ersten Stein. Fehler: ${S.fehler}</div>`:`
 <div class="box"><div>Welche Erklärung passt zu</div><div class="need">${esc(DATA.steine[need].b.de)}</div>${U(DATA.steine[need].b)}</div>
 <div class="opts">${rest.map(i=>`<button class="opt" data-i="${i}">${esc(DATA.steine[i].e.de)}${S.ue?U(DATA.steine[i].e):''}</button>`).join('')}</div>`}`;
 $('#ue').onchange=e=>{S.ue=e.target.checked;renderGame();};
 $('#neu').onclick=()=>{newGame();renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(i===need){S.chain.push(i);renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 const ue=$('#pue')&&$('#pue').checked;
 const order=shuffle(DATA.steine.map((_,i)=>i));
 $('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – ausschneiden und mischen</h3><div class="pdom">'+order.map(i=>{const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
  return `<div class="pstone"><div class="e">${esc(a.e.de)}${ue?U(a.e):''}</div><div class="b">${esc(b.b.de)}${U(b.b)}</div></div>`;}).join('')+'</div>';
 $('#pinfo').textContent=N+' Steine (gemischt)';
}
'''

JS_QUARTETT = r'''
const G=DATA.gruppen;
const S={deck:[],i:0,fehler:0,got:G.map(()=>[])};
function neu(){S.deck=shuffle([].concat(...G.map((g,gi)=>g.k.map((_,ki)=>[gi,ki]))));S.i=0;S.fehler=0;S.got=G.map(()=>[]);}
neu();
const BUCH='ABCDEFGH';
function cardHtml(gi,ki){const g=G[gi],c=g.k[ki];
 return `<div class="qcard"><div class="hd" style="background:${g.col}">${g.ic} ${esc(g.n.de)} · ${BUCH[gi]}${ki+1}</div>
  <div class="bd">${c.lb?`<div class="lb">${esc(c.lb)}</div>`:''}<div class="ic">${c.ic||g.ic}</div><div class="tx">${esc(c.t.de)}</div>${U(c.t)}</div></div>`;}
function renderGame(){
 const fertig=S.i>=S.deck.length;
 $('#game').innerHTML=`
 <div class="row"><span class="tag">${S.i} / ${S.deck.length} Karten</span><span>Fehler: <b id="fz">${S.fehler}</b></span>
  <button class="btn grey" id="neu" style="margin-left:auto">↺ Neu mischen</button></div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle Quartette komplett!</b> Fehler: ${S.fehler}</div>`:`
 <p style="text-align:center;margin:10px 0 0">Zu welcher Gruppe gehört diese Karte?</p>
 ${cardHtml(...S.deck[S.i])}
 <div class="qbtns">${G.map((g,gi)=>`<button data-g="${gi}" style="background:${g.col}">${g.ic} ${esc(g.n.de)}${U(g.n)}</button>`).join('')}</div>`}
 <div class="qgroups">${G.map((g,gi)=>`<div class="g" style="border-color:${g.col}"><b>${g.ic} ${esc(g.n.de)} (${S.got[gi].length}/4)</b>${S.got[gi].map(ki=>'✓ '+esc(g.k[ki].t.de)).join('<br>')}</div>`).join('')}</div>`;
 $('#neu').onclick=()=>{neu();renderGame();};
 document.querySelectorAll('.qbtns button').forEach(b=>b.onclick=()=>{const [gi,ki]=S.deck[S.i];
  if(+b.dataset.g===gi){S.got[gi].push(ki);S.i++;renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 const nk=G.length*4;let h='<div class="pq'+(nk<=16?' c4':'')+'">';
 G.forEach((g,gi)=>g.k.forEach((c,ki)=>{h+=`<div class="pqc"><div class="hd" style="background:${g.col}"><span>${g.ic} ${esc(g.n.de)}</span><span>${BUCH[gi]}${ki+1}</span></div>
  <div class="bd">${c.lb?`<div class="lb">${esc(c.lb)}</div>`:''}<div class="ic">${c.ic||g.ic}</div><div class="tx">${esc(c.t.de)}</div>${U(c.t)}${lang!=='de'?'<div class="u" style="font-size:8pt">'+U(g.n)+'</div>':''}</div>
  <ul>${g.k.map((x,j)=>`<li class="${j===ki?'me':''}">${BUCH[gi]}${j+1} ${esc(x.t.de)}</li>`).join('')}</ul></div>`;}));
 $('#print').innerHTML=h+'</div>';
 $('#pinfo').textContent=nk+' Karten · '+(nk<=16?16:12)+' pro Seite';
}
'''

JS_TRIMINO = r'''
/* Geometrie: großes Dreieck aus 9 kleinen (Seitenlänge 3). Innere Kanten tragen Begriff | Gegenstück, äußere ★. */
function geom(Sz){const T=[];
 if(DATA.form==='sq'){const g=DATA.n||3;for(let r=0;r<g;r++)for(let c=0;c<g;c++)T.push([[c*Sz,r*Sz],[c*Sz,(r+1)*Sz],[(c+1)*Sz,(r+1)*Sz],[(c+1)*Sz,r*Sz]]);return T;}
 const n=DATA.n||3,h=Sz*Math.sqrt(3)/2,W=n*Sz;
 for(let r=0;r<n;r++)for(let i=0;i<=r;i++){const ax=W/2+(i-r/2)*Sz;T.push([[ax,r*h],[ax-Sz/2,(r+1)*h],[ax+Sz/2,(r+1)*h]]);}
 for(let r=1;r<n;r++)for(let j=0;j<r;j++){const x=W/2+(j-r/2)*Sz;T.push([[x,r*h],[x+Sz/2,(r+1)*h],[x+Sz,r*h]]);}
 return T;}
function gsize(Sz){const n=DATA.n||3;return DATA.form==='sq'?[n*Sz,n*Sz]:[n*Sz,n*Sz*Math.sqrt(3)/2];}
const KEY_=(p,q)=>{const a=p.map(v=>v.toFixed(1)).join(','),b=q.map(v=>v.toFixed(1)).join(',');return a<b?a+'|'+b:b+'|'+a;};
function texte(){const T=geom(100),E={};
 T.forEach((P,ti)=>P.forEach((_,e)=>{const k=KEY_(P[e],P[(e+1)%P.length]);(E[k]=E[k]||[]).push([ti,e]);}));
 const inner=Object.keys(E).filter(k=>E[k].length===2).sort();
 const tx=T.map(P=>P.map(()=>null));
 inner.forEach((k,n)=>{const kp=DATA.kanten[n],p=DATA.paare[kp.p];const[x,y]=E[k];
  tx[x[0]][x[1]]=kp.f?p.b:p.a;tx[y[0]][y[1]]=kp.f?p.a:p.b;});
 return {T,tx};}
function wrap(s,n){const w=String(s).split(' '),L=[];let c='';w.forEach(x=>{if(c&&(c+' '+x).length>n){L.push(c);c=x;}else c=c?c+' '+x:x;});if(c)L.push(c);return L;}
function triSvg(P,tx,o){o=o||{};const fs=o.fs||12,K=P.length,C=[P.reduce((a,p)=>a+p[0],0)/K,P.reduce((a,p)=>a+p[1],0)/K];
 let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${o.fill||'#fff'}" stroke="#222" stroke-width="${o.sw||1.5}" ${o.dash?'stroke-dasharray="6 4"':''}/>`;
 for(let e=0;e<K;e++){const A=P[e],B=P[(e+1)%K],len=Math.hypot(B[0]-A[0],B[1]-A[1]),M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  let n=[M[0]-C[0],M[1]-C[1]];const nl=Math.hypot(n[0],n[1]);n=[n[0]/nl,n[1]/nl];
  const deg=Math.atan2(-n[0],n[1])*180/Math.PI;const t=tx[e];
  if(!t){s+=`<text transform="translate(${M[0]-n[0]*fs*1.1},${M[1]-n[1]*fs*1.1}) rotate(${deg})" text-anchor="middle" font-size="${fs*1.3}" fill="#bbb">★</text>`;continue;}
  const cpl=Math.max(10,Math.floor(len*0.78/(fs*0.6)));
  const de=wrap(t.de,cpl).map(x=>[x,fs,'#111',700,0]);
  const tr=(o.lang&&o.lang!=='de'&&t[o.lang])?wrap(t[o.lang],Math.floor(cpl*1.15)).map(x=>[x,fs*0.82,'#555',400,1]):[];
  const lines=tr.concat(de);let y=-fs*0.45;const out=[];
  for(let i=lines.length-1;i>=0;i--){out.unshift([lines[i],y]);y-=lines[i][1]*1.15;}
  s+=`<g transform="translate(${M[0]},${M[1]}) rotate(${deg})">`+out.map(([l,yy])=>`<text x="0" y="${yy.toFixed(1)}" text-anchor="middle" font-size="${l[1].toFixed(1)}" font-weight="${l[3]}" fill="${l[2]}"${o.lang==='ar'&&l[4]?' direction="rtl"':''}>${esc(l[0])}</text>`).join('')+'</g>';}
 return s;}
function loesungSvg(Sz,fs){const lg='de';const T=geom(Sz),{tx}=texte();const [gw,gh]=gsize(Sz);
 return `<svg viewBox="-4 -4 ${gw+8} ${gh+8}" xmlns="http://www.w3.org/2000/svg">${T.map((P,i)=>triSvg(P,tx[i],{fs:fs,lang:lg})).join('')}</svg>`;}
const S={ord:shuffle(DATA.paare.map((_,i)=>i)),i:0,fehler:0,zeig:false};
function renderGame(){
 const fertig=S.i>=S.ord.length;const p=fertig?null:DATA.paare[S.ord[S.i]];
 const rest=shuffle(S.ord.slice(S.i));
 $('#game').innerHTML=`
 <div class="box"><b>Digital üben:</b> Wähle zu jedem Begriff das passende Gegenstück – so wie die Kanten beim Trimino zusammenpassen. Danach siehst du das fertige Lösungsbild.</div>
 <div class="row"><span class="tag">${S.i} / ${S.ord.length} Kanten</span><span>Fehler: <b id="fz">${S.fehler}</b></span>
  <button class="btn grey" id="zg" style="margin-left:auto">🧩 Lösungsbild ${S.zeig?'ausblenden':'zeigen'}</button><button class="btn grey" id="neu">↺ Neu</button></div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle Kanten passen!</b> Fehler: ${S.fehler}</div>`:`
 <div class="box" style="text-align:center"><div class="need">${esc(p.a.de)}</div>${U(p.a)}</div>
 <div class="opts">${rest.map(k=>`<button class="opt" data-k="${k}">${esc(DATA.paare[k].b.de)}${U(DATA.paare[k].b)}</button>`).join('')}</div>`}
 ${fertig||S.zeig?`<div class="box tri-wrap">${loesungSvg(300,10)}</div>`:''}`;
 $('#zg').onclick=()=>{S.zeig=!S.zeig;renderGame();};
 $('#neu').onclick=()=>{S.ord=shuffle(S.ord);S.i=0;S.fehler=0;renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(+b.dataset.k===S.ord[S.i]){S.i++;renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function layout(N,sq,W,H){let best=null;
 for(let c=2;c<=12;c++){const r=Math.ceil(N/c);const s=sq?Math.min(W/c,H/r):Math.min(W/((c+1)/2),H/(r*Math.sqrt(3)/2));if(!best||s>best.s+1e-9)best={c,r,s};}
 return best;}
function buildPrint(){
 const {T,tx}=texte();const sq=DATA.form==='sq',N=T.length;
 const L=layout(N,sq,27.4,17.6);const Sz=300,h=sq?Sz:Sz*Math.sqrt(3)/2;
 const fs=10.5*Math.min(sq?1.6:1.3,9.3/L.s);
 const ord=shuffle(T.map((_,i)=>i));let svg='';
 ord.forEach((i,k)=>{const row=Math.floor(k/L.c),col=k%L.c,y=row*h;let P;
  if(sq){const x=col*Sz;P=[[x,y],[x,y+Sz],[x+Sz,y+Sz],[x+Sz,y]];}
  else{const x=col*Sz/2;P=(col+row)%2===0?[[x+Sz/2,y],[x,y+h],[x+Sz,y+h]]:[[x,y],[x+Sz/2,y+h],[x+Sz,y]];}
  const K=P.length,r=DATA.drehung[i]%K;svg+=triSvg(P,P.map((_,e)=>tx[i][(e+r)%K]),{fs:fs,lang:lang,sw:1.6});});
 const vw=sq?L.c*Sz:(L.c+1)*Sz/2,vh=L.r*h;
 const loes=$('#ploes')?$('#ploes').checked:true;
 $('#print').innerHTML='<style>@page{size:A4 landscape;margin:0.8cm}</style><h3 style="margin:0 0 4px;font-size:11pt">'+esc(DATA.titel)+' – entlang der Linien ausschneiden ('+N+' Teile)</h3>'
  +`<svg style="width:${(vw/Sz*L.s).toFixed(2)}cm;height:${(vh/Sz*L.s).toFixed(2)}cm;display:block" viewBox="-3 -3 ${vw+6} ${vh+6}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`
  +(loes?'<div class="pbreak tri-wrap"><h3 style="margin:0">Lösung (für die Lehrkraft)</h3><div style="height:16.8cm">'+loesungSvg(300,11).replace('<svg ','<svg style="height:100%;width:auto" ')+'</div></div>':'')+(window.extraPrint?extraPrint():'');
 $('#pinfo').textContent=N+(sq?' Quadrate':' Dreiecke')+' auf 1 Seite (Querformat)'+(loes?' + Lösungsblatt':'');
}
'''

JS_TREPPE = r'''
const P=DATA.phasen,N=P.length;
const S={stufen:[],saetze:[],fehler:0};
function renderGame(){
 const s1=S.stufen.length<N,fertig=!s1&&S.saetze.length===N;
 let pool,frage;
 if(s1){pool=shuffle(P.map((_,i)=>i).filter(i=>S.stufen.indexOf(i)<0));frage=`Welche Phase ist <b>Stufe ${S.stufen.length+1}</b>?`;}
 else if(!fertig){pool=shuffle(P.map((_,i)=>i).filter(i=>S.saetze.indexOf(i)<0));frage=`Welcher Satz passt zu Stufe ${S.saetze.length+1}: <b>${esc(P[S.saetze.length].p.de)}</b>?`;}
 $('#game').innerHTML=`
 <div class="row"><span class="tag">${s1?'Schritt 1: Treppe bauen':'Schritt 2: Sätze zuordnen'}</span><span>Fehler: <b id="fz">${S.fehler}</b></span>
  <button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.2em">🎉 <b>Die Treppe steht!</b> Lest das Gespräch jetzt von unten nach oben laut vor. Fehler: ${S.fehler}</div>`:`
 <div class="box">${frage}</div>
 <div class="opts">${pool.map(i=>`<button class="opt" data-i="${i}">${s1?esc(P[i].p.de)+U(P[i].p):esc(P[i].s.de)+U(P[i].s)}</button>`).join('')}</div>`}
 <div class="stairs">${S.stufen.map((i,k)=>`<div class="stair" style="margin-left:${k*5}%"><span class="nr">${k+1}</span><b>${esc(P[i].p.de)}</b>${U(P[i].p)}${S.saetze.indexOf(k)>-1?`<span class="s">${esc(P[k].s.de)}${U(P[k].s)}</span>`:''}</div>`).join('')}</div>`;
 $('#neu').onclick=()=>{S.stufen=[];S.saetze=[];S.fehler=0;renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  const ok=s1?i===S.stufen.length:i===S.saetze.length;
  if(ok){(s1?S.stufen:S.saetze).push(i);renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 const a=shuffle(P.map((_,i)=>i)),b=shuffle(P.map((_,i)=>i));
 $('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – Phasen-Karten (blau) und Satz-Karten (gelb)</h3><div class="pcards">'
  +a.map(i=>`<div class="pc" style="min-height:2.9cm;padding:6px 10px;border-left:10px solid #2c5aa0"><div class="lf">Phase</div><div class="term" style="font-size:16pt">${esc(P[i].p.de)}</div>${U(P[i].p)}</div>`).join('')+'</div>'
  +'<div class="pcards pgap">'+b.map(i=>`<div class="pc" style="min-height:2.9cm;padding:6px 10px;border-left:10px solid #e0a800"><div class="lf">Satz aus dem Gespräch</div><div style="font-size:13pt;font-style:italic">${esc(P[i].s.de)}</div>${U(P[i].s)}</div>`).join('')+'</div>';
 $('#pinfo').textContent='8 Phasen-Karten + 8 Satz-Karten';
}
'''

JS_LOOP = r'''
const K=DATA.karten,N=K.length,UI=DATA.ui;
function frageHtml(k){const c=K[k];return `${esc(UI.wer.de)} <b>${esc(c.menge)} ${esc(c.w.de)}</b> für <b>${esc(c.preis)}</b>${c.pfand?' ('+esc(UI.pfand.de)+')':''}?`
 +(lang!=='de'?`<span class="u"${lang==='ar'?' dir="rtl"':''}>${esc(UI.wer[lang])} ${esc(c.menge)} ${esc(c.w[lang])} – ${esc(c.preis)}${c.pfand?' ('+esc(UI.pfand[lang])+')':''}</span>`:'');}
const S={i:0,fehler:0,last:null};
function renderGame(){
 const fertig=S.i>=N;
 const habe=S.i===0?'START':K[S.i-1].ans;
 const opts=fertig?[]:shuffle([S.i].concat(shuffle(K.map((_,j)=>j).filter(j=>j!==S.i)).slice(0,3)));
 $('#game').innerHTML=`
 <div class="row"><span class="tag">Karte ${Math.min(S.i+1,N)} / ${N}</span><span>Fehler: <b id="fz">${S.fehler}</b></span>
  <button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>
 ${S.last!=null?`<div class="rech">✅ ${esc(K[S.last].rech)}</div>`:''}
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Der Loop ist geschlossen!</b> Die START-Karte sagt: „${esc(UI.habe.de)} ${esc(K[N-1].ans)}.“ Fehler: ${S.fehler}</div>`:`
 <div class="loopcard"><div class="hab">${S.i===0?'<span class="tag">START</span>':esc(UI.habe.de)+': '+esc(habe)}</div>
  <div class="wer">${frageHtml(S.i)}</div></div>
 <p>Wer hat das Ergebnis? Tippe auf die richtige Karte:</p>
 <div class="opts">${opts.map(j=>`<button class="opt" data-j="${j}" style="text-align:center;font-size:1.3em;font-weight:700">${esc(UI.habe.de)}: ${esc(K[j].ans)}</button>`).join('')}</div>`}`;
 $('#neu').onclick=()=>{S.i=0;S.fehler=0;S.last=null;renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;
  if(j===S.i){S.last=S.i;S.i++;renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 $('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – '+N+' Karten ausschneiden</h3><div class="pl">'+K.map((c,k)=>`<div class="plc">
  <div>${k===0?'<span class="st">START</span><br>':''}<span class="hab">${esc(UI.habe.de)}: ${esc(K[(k-1+N)%N].ans)}</span>${k===0?'<div style="font-size:9pt;color:#666">(am Ende: „… – Ende!“)</div>':''}</div>
  <div class="wer">${frageHtml(k)}</div></div>`).join('')+'</div>';
 $('#pinfo').textContent=N+' Karten';
}
'''


# ------------------------------------------------------------------ Lehrkraft-Texte
def box(t, i):
    return '<div class="box"><h3>%s</h3>%s</div>' % (t, i)


def ablauf(rows):
    return '<table><tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>' + ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % r for r in rows) + '</table>'


VERTIEFUNG = box('🚀 Vertiefung für Starke (Verkürzer)', '''<p><b>Eigene Legekarten bauen:</b> Erstellt zu diesem Thema 4 neue Karten bzw. Kanten. Schreibt zu jeder auf die Rückseite <i>„Das passt zusammen, weil …“</i>. Eine andere Gruppe legt eure Karten als Probe – stimmt die Begründung?</p>''')

LK = {}
LK['trimino'] = box('⏱️ Ablauf (ca. 25 Minuten)', ablauf([
    ('3 min', 'Einstieg', 'Merkhilfe wiederholen: <i>Am Anfang offen – in der Mitte alternativ – am Ende geschlossen.</i>'),
    ('15 min', 'Trimino legen', 'Zweier- oder Dreiergruppen, ein Satz pro Gruppe. Die ★-Kanten liegen außen.'),
    ('7 min', 'Kontrolle und Sicherung', 'Lösungsbild am Beamer (Knopf „Lösungsbild zeigen“). Jede Gruppe formuliert zu einer Frageart eine eigene Frage in wörtlicher Rede.')])) + \
    box('🎚️ Differenzierung', '<ul><li><b>DaZ:</b> Druck mit Übersetzung (VI · AR · TR) – die Übersetzung steht klein über dem deutschen Text.</li><li><b>Leichter:</b> Zuerst digital die Paare zuordnen, dann legen.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung: die 9 Kanten', '<ol>' + ''.join('<li><b>%s</b> – %s</li>' % (esc(a['de']), esc(b['de'])) for a, b in D.TRIMINO) + '</ol>')
LK['treppe'] = box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([
    ('2 min', 'Karten austeilen', 'Ein Satz (8 Phasen + 8 Sätze) pro Zweierteam.'),
    ('10 min', 'Treppe legen', 'Erst die Phasen als Treppe (unten Stufe 1), dann die Sätze auf die Stufen.'),
    ('8 min', 'Gespräch vorlesen', 'Ein Team liest die Treppe als Gespräch vor (Kunde + Verkäufer). Klasse prüft die Reihenfolge.')])) + \
    box('🎚️ Differenzierung', '<ul><li><b>DaZ:</b> Satzkarten mit Übersetzung drucken.</li><li><b>Stark:</b> Zu jeder Stufe einen eigenen Satz für ein anderes Produkt (z. B. Kaffeemaschine) schreiben – passt zu „Tipp für Schnelle“ in M 4.</li><li><b>Wiederholung:</b> Treppe passt zum Bastelbogen „Treppe des Verkaufsgesprächs“ und begleitet M 4 bis M 15.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', '<ol>' + ''.join('<li><b>%s</b> (%s) – %s</li>' % (esc(p['de']), m, esc(s['de'])) for p, s, m in D.TREPPE) + '</ol>')


def lk_quartett(gruppen, thema, extra):
    return box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([
        ('3 min', 'Regeln', 'Quartett-Regeln vorlesen, Satzmuster an die Tafel: <i>„Hast du die Karte … aus der Gruppe …?“</i>'),
        ('12 min', 'Spielen', 'Gruppen mit 3–5 Personen, ein Kartensatz pro Gruppe. Alternativ: digital am Beamer die Karten den Gruppen zuordnen.'),
        ('5 min', 'Sicherung', extra)])) + \
        box('🎚️ Differenzierung', '<ul><li><b>DaZ:</b> Druck in der Sprache der Lernenden; die Frage „Hast du …?“ muss auf Deutsch gestellt werden.</li><li><b>Leichter:</b> Karten offen auslegen und nur sortieren (Legespiel statt Quartett).</li></ul>') + VERTIEFUNG + \
        box('✅ Lösung: die Quartette', ''.join('<p><b>%s %s:</b> %s</p>' % (ic, esc(n['de']), ' · '.join(esc(k[0]['de']) for k in ks)) for n, col, ic, ks in gruppen))


LK['service'] = lk_quartett(D.SERVICE, 'Service', 'Prüfungstabelle an die Tafel (waren – kunden – zahlung): jede Gruppe trägt zwei Beispiele ein. Dazu ein Verabschiedungssatz in wörtlicher Rede.')
LK['waren'] = lk_quartett(D.WARENTRAEGER, 'Warenträger', 'Aufgabe 4 aus M 7 („Welcher Warenträger passt?“) mündlich lösen. Merke: wertvoll → Vitrine, hängend → Ständer, Menge → Palette oder Display.')
LK['domino'] = box('⏱️ Ablauf (ca. 15–20 Minuten)', ablauf([
    ('2 min', 'Steine austeilen', 'Ein Satz pro Gruppe (3–4 Personen) oder digital am Beamer.'),
    ('10 min', 'Kette legen', 'Jede Erklärung wird vorgelesen, bevor der Stein liegt.'),
    ('5 min', 'Sicherung', 'Prüfungsantwort an die Tafel: <i>Sichtzone – verkaufsstark, da gute Wahrnehmung. Greifzone – verkaufsstark, da leichter Zugriff. Bück- und Reckzone – verkaufsschwach, da schwer zugänglich.</i>')])) + \
    box('🎚️ Differenzierung', '<ul><li><b>DaZ:</b> beim Druck „Erklärungen auch übersetzen“ anhaken.</li><li><b>Kombination:</b> Danach das Mini-Regal (Bastelbogen M 8) mit Warenkarten bestücken.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', '<ol>' + ''.join('<li><b>%s</b> – %s</li>' % (esc(b['de']), esc(e['de'])) for b, e in D.REGALZONEN) + '</ol>')

# ------------------------------------------------------------------ Loop rechnen
def fmt(d, n=2):
    return ('{:,.%df}' % n).format(d).replace(',', 'X').replace('.', ',').replace('X', '.')


def loop_karten():
    out = []
    for w, menge, einh, preis, pfand in D.LOOP:
        p = Decimal(preis)
        m = Decimal(str(menge))
        base = 'kg' if einh in ('g', 'kg') else 'l'
        mk = m / 1000 if einh in ('g', 'ml') else m
        gp = (p / mk).quantize(Decimal('0.01'), ROUND_HALF_UP)
        mtxt = (fmt(m, 0) if m == m.to_integral() else fmt(m, 2).rstrip('0').rstrip(',')) + ' ' + einh
        umr = '' if einh in ('kg', 'l') else '%s = %s %s → ' % (mtxt, fmt(mk, 3).rstrip('0').rstrip(','), base)
        rech = '%s%s € : %s %s = %s € je %s' % (umr, fmt(p), fmt(mk, 3).rstrip('0').rstrip(','), base, fmt(gp), base)
        if pfand:
            rech += ' (Pfand 0,25 € nicht mitrechnen!)'
        out.append(dict(w=w, menge=mtxt, preis=fmt(p) + ' €', pfand=pfand, ans='%s € je %s' % (fmt(gp), base), rech=rech))
    ans = [k['ans'] for k in out]
    assert len(set(ans)) == len(ans), ans
    return out


LOOPK = loop_karten()
LK['loop'] = box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([
    ('2 min', 'Rechenweg wiederholen', '250 g = 0,25 kg → 4,49 € : 0,25 kg = 17,96 € je kg. <b>Seit 2022 nur noch je 1 kg oder 1 l!</b>'),
    ('10 min', 'Loop im Plenum', '16 Karten an 16 Personen (bei weniger: einige bekommen zwei). START liest vor, alle rechnen, wer das Ergebnis hat, ruft „Ich habe …!“. Zeit stoppen – zweite Runde schneller?'),
    ('3 min', 'Sicherung', 'Die Pfand-Karte (Mineralwasser) besprechen: Pfand gehört nicht in die Grundpreisrechnung.')])) + \
    box('🎚️ Differenzierung', '<ul><li><b>Taschenrechner</b> erlaubt; Schwächere bekommen die Karten mit runden Mengen (1 kg Mehl, 2 kg Reis, 100 g Schokolade).</li><li><b>Digital:</b> allein am Handy üben – nach jeder Karte erscheint der Rechenweg.</li><li><b>Fachlageristen:</b> Das gleiche Prinzip passt zu Prozentrechnung und Dreisatz.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung (Reihenfolge der Karten)', '<ol>' + ''.join('<li>%s %s für %s → <b>%s</b><br><small>%s</small></li>' % (esc(k['menge']), esc(k['w']['de']), esc(k['preis']), esc(k['ans']), esc(k['rech'])) for k in LOOPK) + '</ol>')

# ------------------------------------------------------------------ Trimino-Daten
rng = random.Random(26)
perm = list(range(9)); rng.shuffle(perm)
KANTEN = [dict(p=perm[n], f=rng.randint(0, 1)) for n in range(9)]
DREHUNG = [rng.randint(0, 2) for _ in range(9)]


PO_LOES = '<p><label><input type="checkbox" id="ploes" checked> Lösungsblatt mitdrucken (1 Seite extra – für Schülersätze abwählen)</label></p>'


def grp(gruppen):
    return [dict(n=n, col=col, ic=ic, k=[dict(t=t, ic=(x if len(x) <= 3 else None), lb=(x if len(x) > 3 else None)) for t, x in ks]) for n, col, ic, ks in gruppen]


SPIELE = [
    dict(datei='LF_02/LF2_M06_Legespiel_Trimino_Fragetechnik.html', titel='Trimino „Fragetechnik“', ico='🔺', acc='#2c5aa0', acc2='#20437a',
         sub='9 Dreiecke mit passenden Kanten zu einem Großdreieck legen: Frageart ↔ Beispiel.', chips=['LF 2', 'Modul 6', 'Legespiel'],
         langs=D.L2, js=JS_TRIMINO, lk=LK['trimino'], printopts=PO_LOES,
         data=dict(regeln=D.TRIMINO_REGELN, paare=[dict(a=a, b=b) for a, b in D.TRIMINO], kanten=KANTEN, drehung=DREHUNG)),
    dict(datei='LF_02/LF2_M04_Legespiel_Treppe_Gespraechsphasen.html', titel='Lege-Kette „Treppe des Verkaufsgesprächs“', ico='🪜', acc='#1f7a6d', acc2='#165a50',
         sub='Die 8 Phasen als Treppe legen und jedem Schritt den passenden Satz zuordnen.', chips=['LF 2', 'Modul 4–15', 'Legespiel'],
         langs=D.L2, js=JS_TREPPE, lk=LK['treppe'], printopts='',
         data=dict(regeln=D.TREPPE_REGELN, phasen=[dict(p=p, s=s, m=m) for p, s, m in D.TREPPE])),
    dict(datei='LF_02/LF2_M15_Legespiel_Quartett_Service.html', titel='Quartett „Service und Verabschiedung“', ico='🃏', acc='#7a3fb0', acc2='#5d2e88',
         sub='Vier zusammengehörige Karten sammeln: kunden-, zahlungs- und warenbezogener Service – und die Verabschiedung.', chips=['LF 2', 'Modul 15', 'Legespiel'],
         langs=D.L2, js=JS_QUARTETT, lk=LK['service'], printopts='',
         data=dict(regeln=[{k: v for k, v in r.items() if k in ('de', 'vi', 'ar', 'tr')} for r in D.QUARTETT_REGELN], gruppen=grp(D.SERVICE))),
    dict(datei='LF_04/LF4_M07_Legespiel_Quartett_Warentraeger.html', titel='Quartett „Warenträger“', ico='🃏', acc='#b5651d', acc2='#8a4c15',
         sub='Sechs Warenträger, je vier Karten: Merkmal, Aufbau, typische Ware, Beispiel.', chips=['LF 4', 'Modul 7', 'Legespiel'],
         langs=D.L4, js=JS_QUARTETT, lk=LK['waren'], printopts='',
         data=dict(regeln=D.QUARTETT_REGELN, gruppen=grp(D.WARENTRAEGER))),
    dict(datei='LF_04/LF4_M08_Legespiel_Domino_Regalzonen.html', titel='Domino „Regalzonen und Regalplatzierung“', ico='🁫', acc='#1f7a6d', acc2='#165a50',
         sub='Kette aus Begriff und Erklärung: Reck-, Sicht-, Greif- und Bückzone, Band- und Blockplatzierung, Facing …', chips=['LF 4', 'Modul 8', 'Legespiel'],
         langs=D.L4, js=JS_DOMINO, lk=LK['domino'],
         printopts='<p><label><input type="checkbox" id="pue"> Erklärungen auch übersetzen (leichtere Fassung)</label></p>',
         data=dict(regeln=D.DOMINO_REGELN, steine=[dict(b=b, e=e) for b, e in D.REGALZONEN])),
    dict(datei='LF_04/LF4_M10_Legespiel_Loop_Grundpreis.html', titel='Loop „Ich habe … wer hat …?“ – Grundpreis', ico='🔁', acc='#c0392b', acc2='#962d22',
         sub='Kettenspiel im Plenum: Grundpreise je kg oder l rechnen, bis der Loop wieder bei START ist.', chips=['LF 4', 'Modul 10', 'Legespiel'],
         langs=D.L4, js=JS_LOOP, lk=LK['loop'], printopts='',
         data=dict(regeln=D.LOOP_REGELN, karten=LOOPK, ui=D.LOOP_UI)),
]

def bauen(SPIELE):
    for sp in SPIELE:
        data = dict(sp['data'], ui_titel=None)
        data['titel'] = sp['titel']
        data.setdefault('ui', {})
        if isinstance(data['ui'], dict) and 'regeln' not in data['ui']:
            data['ui'] = dict(data['ui'], regeln=D.REGELN_TITEL)
        del data['ui_titel']
        css = (CSS + EXTRA_CSS).replace('__ACC__', sp['acc']).replace('__ACC2__', sp['acc2'])
        out = (TPL.replace('__CSS__', css).replace('__TITLE__', esc(sp['titel'])).replace('__ICO__', sp['ico'])
               .replace('__SUB__', esc(sp['sub'])).replace('__CHIPS__', ''.join('<span class="chip">%s</span>' % esc(c) for c in sp['chips']))
               .replace('__PRINTOPTS__', sp['printopts']).replace('__LK__', sp['lk']).replace('__GAME__', os.path.basename(sp['datei']))
               .replace('__JS__', sp['js']).replace('__LANGS__', langs_js(sp['langs'])).replace('__DATA__', json.dumps(data, ensure_ascii=False))
               .replace('../../tafel_zoom.js', '../../../tafel_zoom.js'))
        assert '__' not in out.replace('__tzBar', ''), sp['datei']
        ziel = os.path.join(ROOT, 'materials', 'bastelboegen', sp['datei'])
        open(ziel, 'w', encoding='utf-8').write(out)
        print('gebaut:', sp['datei'], len(out) // 1024, 'KB')


if __name__ == '__main__':
    bauen(SPIELE)
