# -*- coding: utf-8 -*-
"""Spiele und Bastelbögen, Runde 3 – nutzt Vorlage und Engines aus build.py / build2.py.
   Spiele:  LF 3 M 2 Kassen-Rallye · LF 9 M 4 Kalkulations-Treppe · Prüfung P 3 Wahr oder falsch?
            LF 4 M 8 Regal-Detektiv · LF 2 M 11 Würfel-Verkaufsgespräch · LF 3 M 1 Bon-Detektiv
            Fachlageristen: Palette packen · Klassenspiele: Kreuzworträtsel-Generator, Faltwürfel-Werkstatt
   Basteln: Drehscheiben (LF 2 M 6, LF 2 M 11, LF 10 M 5) · Leporello (LF 2 M 4, LF 9 M 4)
            Klappkarten-Lapbook (LF 4 M 9) · Himmel und Hölle (LF 2 M 1) · Mini-Laden (LF 4 M 5)
            Preisschild-Werkstatt (LF 4 M 10) · Lernkartei-Box (Prüfung P 4)
            Plakat-Puzzle: Druckoption in den Strukturlege-Spielen (build2.py)
   Aufruf: python3 tools/legespiele/build3.py   (aus dem Repo-Ordner)"""
import os, sys, random, html
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build as B
import build2 as B2
import daten as D1
import daten2 as D2
import daten3 as D
from build import box, ablauf, esc, VERTIEFUNG, PO_LOES

L2 = ['vi', 'ar', 'tr']
L6 = D.L6

B.EXTRA_CSS += r'''
.stufe{display:grid;grid-template-columns:1fr 160px 60px;gap:8px;align-items:center;background:#fff;border-radius:10px;padding:6px 10px;margin:5px 0;border-left:6px solid var(--acc)}
.stufe input{font:inherit;font-size:1.1em;padding:6px;border:2px solid #c9d0dc;border-radius:8px;width:100%;text-align:right}
.stufe input.ok{border-color:var(--ok);background:#e6f4ea}.stufe input.bad{border-color:var(--bad);background:#fff1f1}
.wf{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.wf button{font-size:1.6em;padding:22px}
.scene{max-width:1000px;margin:0 auto;display:block;width:100%;height:auto;background:#fff;border-radius:14px;cursor:crosshair}
.dice{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.die{border-radius:18px;color:#fff;padding:16px;text-align:center;min-height:150px;display:flex;flex-direction:column;justify-content:center}
.die .lb{font-size:.8em;opacity:.9;text-transform:uppercase}.die .v{font-size:1.5em;font-weight:800}.die .u{color:rgba(255,255,255,.9)}
.die.roll{animation:roll .5s}@keyframes roll{0%{transform:rotate(0) scale(.8)}50%{transform:rotate(180deg) scale(1.1)}100%{transform:rotate(360deg) scale(1)}}
@media(max-width:700px){.dice{grid-template-columns:1fr}}
.bons{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
.bon{background:#fff;font-family:ui-monospace,Menlo,Consolas,monospace;padding:12px;border-radius:4px;box-shadow:0 2px 6px rgba(0,0,0,.15);font-size:.9em}
.bon .z{display:flex;justify-content:space-between;padding:3px 4px;border-radius:4px;cursor:pointer}.bon .z:hover{background:#eef3fb}
.bon .z.bad{background:#fde8e8;text-decoration:line-through}.bon .z.wrong{animation:shake .35s}
.bon .kopf{text-align:center;border-bottom:1px dashed #999;margin-bottom:6px;padding-bottom:4px}
.bon.done{outline:3px solid var(--ok)}
.kw{border-collapse:collapse;margin:8px auto}.kw td{width:30px;height:30px;border:1px solid #333;text-align:center;font-weight:800;position:relative;padding:0}
.kw td.x{border:0;background:none}.kw td sup{position:absolute;top:1px;left:2px;font-size:9px;font-weight:400}
.pal{display:grid;gap:1px;background:#bbb;border:3px solid #8a5a2b;max-width:600px;margin:10px auto;touch-action:manipulation}
.pal div{background:#f3e3c9;aspect-ratio:1;cursor:pointer}
.lepo{display:flex;gap:10px;overflow-x:auto;padding:6px 2px}
.lp{flex:0 0 220px;background:#fff;border-radius:12px;padding:12px;border-top:6px solid var(--acc);box-shadow:0 1px 3px rgba(0,0,0,.1)}
.lp .nr{font-weight:800;color:var(--acc)}.lp .v{font-size:1.25em;font-weight:800;margin:6px 0}
.flip{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.fc{background:#fff;border-radius:12px;min-height:120px;padding:12px;display:flex;flex-direction:column;justify-content:center;text-align:center;cursor:pointer;border:2px solid #d5dae3}
.fc.auf{background:#fff7e0;border-color:#e0a800}
.mini{position:relative;background:#fff;border:6px solid #444;margin:10px auto;max-width:900px;aspect-ratio:20/14;background-image:linear-gradient(#e5e8ee 1px,transparent 1px),linear-gradient(90deg,#e5e8ee 1px,transparent 1px);background-size:5% 7.142857%;touch-action:none}
.mini .tl{position:absolute;border:2px solid #333;border-radius:4px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:.72em;font-weight:700;cursor:grab;overflow:hidden;line-height:1.05;user-select:none}
.etik{background:#fff;border:2px solid #222;border-radius:6px;padding:8px 10px;width:260px;font-family:system-ui,sans-serif}
.etik .a{font-weight:800}.etik .m{font-size:.85em;color:#444}.etik .p{font-size:2.2em;font-weight:900;text-align:right}.etik .g{font-size:.85em;border-top:1px solid #999;margin-top:4px;padding-top:3px}
.kartei{max-width:520px;margin:10px auto}.kk{background:#fff;border-radius:16px;min-height:200px;padding:20px;display:flex;flex-direction:column;justify-content:center;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.1);cursor:pointer}
.faecher{display:flex;gap:6px;justify-content:center;margin:8px 0}.faecher span{background:#fff;border-radius:8px;padding:6px 12px;border:2px solid #d5dae3}.faecher span.on{border-color:var(--acc);font-weight:800}
/* Druck */
.pfo div{overflow-wrap:anywhere;hyphens:auto}
.pwf{display:grid;grid-template-columns:repeat(3,1fr)}
.pwf>div{border:1.5px dashed #888;min-height:4.2cm;padding:8px 10px;position:relative;display:flex;flex-direction:column;justify-content:center;text-align:center;break-inside:avoid}
.pwf .s{font-size:11.5pt;font-weight:700}.pwf .u{font-size:9pt}.pwf .lsg{position:absolute;right:4px;bottom:2px;font-size:7pt;color:#999;transform:rotate(180deg)}
.pbon{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.pbon .bon{box-shadow:none;border:1px solid #999;font-size:9.5pt;break-inside:avoid}
.plepo{display:grid;grid-template-columns:repeat(4,6.7cm) .8cm;grid-auto-rows:8.9cm}
.plepo .p{border:1.5px dashed #666;padding:8px 9px;display:flex;flex-direction:column;overflow:hidden}
.plepo .p .nr{font-size:20pt;font-weight:900;color:#bbb}.plepo .p .t{font-size:13pt;font-weight:800}.plepo .p .v{font-size:13pt;font-weight:700;margin:6px 0;font-style:italic}
.plepo .p .u{font-size:9pt}.plepo .p .lin{margin-top:auto;border-top:1px solid #999;padding-top:2px;font-size:8pt;color:#777;height:1.4cm}
.plepo .tab{background:repeating-linear-gradient(45deg,#eee,#eee 4px,#ccc 4px,#ccc 8px);border:1.5px dashed #666;font-size:7pt;writing-mode:vertical-rl;text-align:center}
.pklapp{display:grid;grid-template-columns:repeat(3,1fr);column-gap:.3cm;row-gap:.25cm}
.pklapp .k{border:1.5px solid #333;break-inside:avoid}
.pklapp .lei{height:.7cm;background:repeating-linear-gradient(45deg,#eee,#eee 4px,#ccc 4px,#ccc 8px);font-size:7pt;text-align:center;line-height:.7cm;border-bottom:1px dashed #333}
.pklapp .v,.pklapp .h{height:2.75cm;padding:5px 7px;display:flex;flex-direction:column;justify-content:center;text-align:center;overflow:hidden}
.pklapp .v{font-size:13pt;font-weight:800;border-bottom:1.5px dashed #333}.pklapp .h{font-size:9.5pt}.pklapp .u{font-size:8.5pt}
.ppal{display:grid;grid-template-columns:1fr 1fr;gap:.6cm}
.pkart{display:grid;grid-template-columns:repeat(3,6.3cm);grid-auto-rows:6.6cm;justify-content:center}
.pkart div{border:1px dashed #888;padding:8px;display:flex;flex-direction:column;justify-content:center;text-align:center;overflow:hidden}
.pkart .a{font-size:14pt;font-weight:800}.pkart .b{font-size:11pt}.pkart .u{font-size:9pt}.pkart .nr{font-size:7pt;color:#999}
.pps{display:grid;grid-template-columns:repeat(3,1fr);gap:.3cm}.pps .etik{width:auto;break-inside:avoid}
'''

# ------------------------------------------------------------------ gemeinsame JS-Helfer
JS_FO = r'''
/* Text in SVG per foreignObject (bricht um, kann RTL) */
function fo(x,y,w,h,inner,st){return `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="pfo" style="width:${w}px;height:${h}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;line-height:1.12;${st||''}">${inner}</div></foreignObject>`;}
function UT(o,fs){if(!o||lang==='de'||!o[lang])return '';return `<div style="font-size:${fs}px;color:#555;font-weight:400"${lang==='ar'?' dir="rtl"':''}>${esc(o[lang])}</div>`;}
'''

JS_KALK = r'''
const ST=DATA.stufen;
function r2(x){return Math.round((x+1e-9)*100)/100;}
function f2(x){return x.toFixed(2).replace('.',',');}
function aufgabe(){const w=DATA.waren[Math.floor(Math.random()*DATA.waren.length)];const bp=r2(5+Math.random()*75);
 const hk=[25,30,40,50,60][Math.floor(Math.random()*5)],g=[5,8,10,12,15,20][Math.floor(Math.random()*6)],u=w[1];
 const v=[bp];v.push(r2(bp*hk/100));v.push(r2(v[0]+v[1]));v.push(r2(v[2]*g/100));v.push(r2(v[2]+v[3]));v.push(r2(v[4]*u/100));v.push(r2(v[4]+v[5]));
 return {w:w[0],hk,g,u,v};}
const S={a:aufgabe(),ein:[],geprueft:false,punkte:0,runden:0};
function renderGame(){const a=S.a;
 $('#game').innerHTML=`<div class="box"><b>${esc(a.w.de)}</b>${U(a.w)} · Bezugspreis <b>${f2(a.v[0])} €</b> · Handlungskosten <b>${a.hk} %</b> · Gewinn <b>${a.g} %</b> · Umsatzsteuer <b>${a.u} %</b>
 <div class="row" style="margin-top:6px"><span class="tag">Richtig gelöst: ${S.punkte} / ${S.runden}</span></div></div>
 ${ST.map((s,i)=>`<div class="stufe" style="margin-left:${(6-i)*0}px"><div><b>${esc(s.de)}</b>${U(s)}${i%2?`<small style="color:var(--mut)"> (${[0,a.hk,0,a.g,0,a.u][i]} %)</small>`:''}</div>
  ${i===0?`<input value="${f2(a.v[0])}" disabled>`:`<input data-i="${i}" inputmode="decimal" value="${esc(S.ein[i]||'')}" placeholder="0,00" class="${S.geprueft?(Math.abs(parseFloat(String(S.ein[i]||'').replace(',','.'))-a.v[i])<0.005?'ok':'bad'):''}">`}<span>€</span></div>`).reverse().join('')}
 <div class="row"><button class="btn" id="pr">✔ ${esc(DATA.kui.pruefen.de)}</button><button class="btn grey" id="nx">↻ ${esc(DATA.kui.neu.de)}</button><button class="btn grey" id="lw">💡 Lösungsweg</button></div>
 <div id="lsg"></div>`;
 document.querySelectorAll('.stufe input[data-i]').forEach(x=>x.oninput=()=>{S.ein[+x.dataset.i]=x.value;});
 $('#pr').onclick=()=>{S.geprueft=true;const ok=ST.every((_,i)=>i===0||Math.abs(parseFloat(String(S.ein[i]||'').replace(',','.'))-a.v[i])<0.005);
  if(ok&&!S.gezaehlt){S.punkte++;S.gezaehlt=true;}renderGame();if(ok)$('#lsg').innerHTML='<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alles richtig!</b></div>';};
 $('#nx').onclick=()=>{S.a=aufgabe();S.ein=[];S.geprueft=false;S.gezaehlt=false;S.runden++;renderGame();};
 $('#lw').onclick=()=>{$('#lsg').innerHTML=`<div class="rech">${f2(a.v[0])} · ${a.hk} : 100 = ${f2(a.v[1])} → ${f2(a.v[2])} € · ${a.g} : 100 = ${f2(a.v[3])} → ${f2(a.v[4])} € · ${a.u} : 100 = ${f2(a.v[5])} → <b>${f2(a.v[6])} €</b><br>Kontrolle mit Faktoren: ${f2(a.v[0])} · ${(1+a.hk/100).toFixed(2).replace('.',',')} · ${(1+a.g/100).toFixed(2).replace('.',',')} · ${(1+a.u/100).toFixed(2).replace('.',',')} ≈ ${f2(a.v[0]*(1+a.hk/100)*(1+a.g/100)*(1+a.u/100))} € (kleine Abweichung durch Runden möglich)</div>`;};
}
function buildPrint(){const n=Math.max(1,Math.min(12,+($('#pn')?$('#pn').value:6)||6));const A=[];for(let i=0;i<n;i++)A.push(aufgabe());
 const tab=(a,k,lsg)=>`<div style="break-inside:avoid;border:1px solid #999;border-radius:6px;padding:6px 8px"><b>${k}. ${esc(a.w.de)}</b>${U(a.w)}<div style="font-size:10pt">Bezugspreis ${f2(a.v[0])} € · HK ${a.hk} % · Gewinn ${a.g} % · USt ${a.u} %</div>
  <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-top:4px">${ST.map((s,i)=>`<tr><td style="padding:2px 4px;border-bottom:1px solid #ddd">${esc(s.de)}${lang!=='de'&&s[lang]?' <span style="color:#666;font-size:8.5pt">'+esc(s[lang])+'</span>':''}</td><td style="width:2.6cm;border-bottom:1px solid #999;text-align:right;padding-right:4px">${i===0||lsg?f2(a.v[i])+' €':''}</td></tr>`).join('')}</table></div>`;
 $('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – Aufgaben</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:.35cm">'+A.map((a,k)=>tab(a,k+1,false)).join('')+'</div>'
  +'<div class="pbreak"><h3 style="margin:0 0 6px">Lösungen</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:.35cm">'+A.map((a,k)=>tab(a,k+1,true)).join('')+'</div></div>';
 $('#pinfo').textContent=n+' Aufgaben (jedes Mal neue Zahlen) + Lösungsblatt';
}
'''

JS_WF = r'''
const S={ord:shuffle(DATA.karten.map((_,i)=>i)),i:0,antw:null,p:0};
function renderGame(){const fertig=S.i>=S.ord.length;const k=fertig?null:DATA.karten[S.ord[S.i]];
 $('#game').innerHTML=`<div class="row"><span class="tag">${Math.min(S.i+1,S.ord.length)} / ${S.ord.length}</span><span>Richtig: <b>${S.p}</b></span><button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.4em">🎉 <b>${S.p} von ${S.ord.length} richtig!</b></div>`:`
 <div class="big"><div class="term" style="font-size:1.7em">${esc(k.s.de)}</div>${U(k.s)}</div>
 ${S.antw==null?`<div class="wf"><button class="btn ok" data-a="1">✔ ${esc(DATA.wui.wahr.de)}${U(DATA.wui.wahr)}</button><button class="btn bad" data-a="0">✘ ${esc(DATA.wui.falsch.de)}${U(DATA.wui.falsch)}</button></div>`
 :`<div class="box" style="border-left:8px solid ${S.antw===k.w?'var(--ok)':'var(--bad)'}"><b>${S.antw===k.w?'✅ Richtig!':'❌ Leider nicht.'}</b> ${esc(k.e.de)}${U(k.e)}<div class="row" style="margin-top:8px"><button class="btn" id="wt">Weiter ➜</button></div></div>`}`}`;
 $('#neu').onclick=()=>{S.ord=shuffle(S.ord);S.i=0;S.antw=null;S.p=0;renderGame();};
 document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{S.antw=+b.dataset.a;if(S.antw===k.w)S.p++;renderGame();});
 const wt=$('#wt');if(wt)wt.onclick=()=>{S.i++;S.antw=null;renderGame();};
}
function buildPrint(){$('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – '+DATA.karten.length+' Behauptungskarten (Lösung klein in der Ecke)</h3><div class="pwf">'
 +shuffle(DATA.karten.map((_,i)=>i)).map(i=>{const k=DATA.karten[i];return `<div><div class="s">${esc(k.s.de)}</div>${U(k.s)}<div class="lsg">${k.w?'wahr':'falsch'} – ${esc(k.e.de)}</div></div>`;}).join('')+'</div>'
 +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:.4cm;margin-top:.4cm;break-inside:avoid">'+['wahr','falsch'].map((w,j)=>`<div style="border:3px solid ${j?'#d64545':'#1f9d55'};border-radius:10px;text-align:center;padding:.5cm;font-size:30pt;font-weight:900;color:${j?'#d64545':'#1f9d55'}">${j?'✘ FALSCH':'✔ WAHR'}<div style="font-size:12pt;color:#555">${esc((j?DATA.wui.falsch:DATA.wui.wahr)[lang]||'')}</div></div>`).join('')+'</div>';
 $('#pinfo').textContent=DATA.karten.length+' Karten + 2 Schilder für die Seiten im Raum';}
'''

JS_REGAL = r'''
const F=DATA.fehler;const S={found:[],miss:0,zeig:false};
function sceneSvg(marks,loes){return `<svg class="scene" viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg">${DATA.svg}
 ${DATA.zonen.map((z,i)=>`<text x="30" y="${[100,240,380,520][i]}" transform="rotate(-90 30 ${[100,240,380,520][i]})" text-anchor="middle" font-size="17" fill="#666" font-weight="700">${esc(z.de)}</text>`).join('')}
 ${F.map((f,i)=>(marks.indexOf(i)>-1||loes)?`<circle cx="${f.x}" cy="${f.y}" r="${f.r}" fill="none" stroke="#d64545" stroke-width="6"/><circle cx="${f.x+f.r*.7}" cy="${f.y-f.r*.7}" r="16" fill="#d64545"/><text x="${f.x+f.r*.7}" y="${f.y-f.r*.7+6}" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">${i+1}</text>`:'').join('')}</svg>`;}
function renderGame(){const fertig=S.found.length===F.length;
 $('#game').innerHTML=`<div class="row"><span class="tag">${S.found.length} / ${F.length} ${esc(DATA.rui.gefunden.de)}</span><span>Daneben: <b>${S.miss}</b></span>
  <button class="btn grey" id="zg" style="margin-left:auto">💡 Alle zeigen</button><button class="btn grey" id="neu">↺ Neu</button></div>
 ${fertig?'<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle 8 Fehler gefunden!</b></div>':''}
 <div id="sc">${sceneSvg(S.found,S.zeig)}</div>
 <ol>${S.found.map(i=>`<li value="${i+1}"><b>${esc(F[i].t.de)}</b>${U(F[i].t)} – ${esc(F[i].e.de)}${U(F[i].e)}</li>`).join('')}</ol>`;
 $('#zg').onclick=()=>{S.zeig=!S.zeig;renderGame();};$('#neu').onclick=()=>{S.found=[];S.miss=0;S.zeig=false;renderGame();};
 const sv=$('#sc svg');sv.onclick=e=>{const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());
  const i=F.findIndex(f=>Math.hypot(f.x-p.x,f.y-p.y)<=f.r);if(i>-1){if(S.found.indexOf(i)<0)S.found.push(i);}else S.miss++;renderGame();};
}
function buildPrint(){$('#print').innerHTML='<h3 style="margin:0 0 4px">'+esc(DATA.titel)+'</h3>'+sceneSvg([],false).replace('class="scene"','style="width:18cm;height:auto"')
 +'<table style="width:100%;border-collapse:collapse;margin-top:6px;font-size:10pt">'+[1,2,3,4,5,6,7,8].map(n=>`<tr><td style="width:.7cm;border-bottom:1px solid #999">${n}.</td><td style="border-bottom:1px solid #999;height:.75cm">Fehler: </td><td style="border-bottom:1px solid #999">Das mache ich: </td></tr>`).join('')+'</table>'
 +'<div class="pbreak"><h3 style="margin:0 0 4px">Lösung</h3>'+sceneSvg([],true).replace('class="scene"','style="width:13cm;height:auto"')+'<ol style="font-size:10pt">'+F.map(f=>`<li><b>${esc(f.t.de)}</b>${lang!=='de'?' ('+esc(f.t[lang]||'')+')':''} – ${esc(f.e.de)}</li>`).join('')+'</ol></div>';
 $('#pinfo').textContent='Suchbild + Lösungsblatt';}
'''

JS_NETZ = r'''
/* Würfelnetz (Kreuz) mit 7 Klebelaschen, Maße in cm*100 */
function netz(faces,col,s){s=s||420;const P=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];const T=40;let g='';
 const tab=(x1,y1,x2,y2,nx,ny)=>{const dx=(x2-x1),dy=(y2-y1);const a=[x1+dx*.15+nx*T,y1+dy*.15+ny*T],b=[x2-dx*.15+nx*T,y2-dy*.15+ny*T];return `<polygon points="${x1},${y1} ${a} ${b} ${x2},${y2}" fill="#eee" stroke="#666" stroke-dasharray="5 4"/>`;};
 const X=(c)=>c*s+T,Y=(r)=>r*s+T;
 g+=tab(X(1),Y(0),X(1),Y(1),-1,0)+tab(X(2),Y(0),X(2),Y(1),1,0)+tab(X(1),Y(2),X(1),Y(3),-1,0)+tab(X(2),Y(2),X(2),Y(3),1,0)+tab(X(3),Y(1),X(4),Y(1),0,-1)+tab(X(3),Y(2),X(4),Y(2),0,1)+tab(X(0),Y(1),X(0),Y(2),-1,0);
 faces.forEach((f,i)=>{const [c,r]=P[i];g+=`<rect x="${X(c)}" y="${Y(r)}" width="${s}" height="${s}" fill="${f.bg||'#fff'}" stroke="#222" stroke-width="3"/>`
  +fo(X(c)+12,Y(r)+12,s-24,s-24,f.html,'font-size:'+(s/11)+'px');});
 return `<svg viewBox="0 0 ${4*s+2*T} ${3*s+2*T}" style="width:${(4*s+2*T)/100}cm;height:${(3*s+2*T)/100}cm" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;}
'''

JS_WUERFEL = JS_FO + JS_NETZ + r'''
const W=DATA.wuerfel,K=['kunde','ware','einwand'];const S={w:[0,0,0],roll:false};
function wurf(){S.w=K.map(k=>Math.floor(Math.random()*6));}
wurf();
function renderGame(){
 $('#game').innerHTML=`<div class="row"><button class="btn" id="go" style="font-size:1.3em">🎲 Würfeln</button><button class="btn grey" id="tm2">⏱️ 3 Minuten</button><span class="timer" id="tm"></span></div>
 <div class="dice" style="margin-top:12px">${K.map((k,i)=>`<div class="die ${S.roll?'roll':''}" style="background:${W[k].col}"><div class="lb">${esc(W[k].n.de)}</div><div class="v">${esc(W[k].s[S.w[i]].de)}</div>${U(W[k].s[S.w[i]])}</div>`).join('')}</div>
 <div class="box" style="margin-top:12px"><b>Methoden-Spickzettel:</b> Ja-aber · Gegenfrage · Vergleich · Umkehr (Bumerang) · Preis aufteilen</div>`;
 S.roll=false;
 $('#go').onclick=()=>{wurf();S.roll=true;stopTimer();renderGame();};$('#tm2').onclick=()=>startTimer(180);showT();
}
function buildPrint(){$('#print').innerHTML='<h3 style="margin:0 0 4px">'+esc(DATA.titel)+' – 3 Faltwürfel ausschneiden, falten, kleben</h3>'+K.map((k,i)=>`<div style="break-inside:avoid;margin-bottom:.2cm"><b>${esc(W[k].n.de)}</b> ${lang!=='de'?esc(W[k].n[lang]||''):''}`+netz(W[k].s.map(x=>({bg:i===0?'#eaf1fb':i===1?'#e6f4ef':'#fbeaea',html:`<div style="font-weight:800">${esc(x.de)}</div>${UT(x,30)}`})),W[k].col,400)+'</div>').join('');
 $('#pinfo').textContent='3 Würfelnetze (Kundentyp, Ware, Einwand)';}
'''

JS_FALTW = JS_FO + JS_NETZ + r'''
const FK='faltwuerfel:v1';
const VOR={kunden:['eilig','unsicher','sparsam','Besserwisser','schweigsam','redselig'],zahlung:['bar','Girocard','Kreditkarte','Handy (kontaktlos)','Gutschein','Rechnung / Kauf auf Raten'],
 rechte:['Recht auf Ausbildungsvergütung','Recht auf Urlaub','Recht auf Freistellung für die Berufsschule','Recht auf ein Zeugnis','Pflicht: Berichtsheft führen','Pflicht: Weisungen befolgen'],
 fragen:['offene Frage','geschlossene Frage','Alternativfrage','Suggestivfrage','rhetorische Frage','Gegenfrage']};
let W=(function(){try{return JSON.parse(localStorage.getItem(FK))}catch(e){return null}})()||{titel:'Kundentypen',f:VOR.kunden.slice(),farbe:'#2c5aa0'};
function sv(){try{localStorage.setItem(FK,JSON.stringify(W))}catch(e){}}
function renderGame(){
 $('#game').innerHTML=`<div class="box ws"><h3>🎲 Eigenen Faltwürfel bauen</h3>
 <p>Titel: <input type="text" id="t" value="${esc(W.titel)}"></p>
 <p>Vorlage laden: ${Object.keys(VOR).map(k=>`<button class="btn grey" data-v="${k}" style="padding:6px 10px">${{kunden:'Kundentypen',zahlung:'Zahlungsarten',rechte:'Rechte und Pflichten Azubi',fragen:'Fragearten'}[k]}</button>`).join(' ')}</p>
 <table>${W.f.map((x,i)=>`<tr><td style="width:5em">Seite ${i+1}</td><td><input type="text" data-i="${i}" value="${esc(x)}"></td></tr>`).join('')}</table>
 <p>Farbe: <input type="color" id="c" value="${W.farbe}"></p>
 <div class="row"><button class="btn ok" id="dr">🖨️ Drucken (2 Würfel pro Seite)</button><button class="btn" id="wu">🎲 Probewurf</button><span id="erg" style="font-size:1.3em;font-weight:800"></span></div></div>
 <div class="box" style="overflow-x:auto">${netz(W.f.map(x=>({bg:'#fff',html:`<b>${esc(x)}</b>`})),W.farbe,300)}</div>`;
 $('#t').oninput=e=>{W.titel=e.target.value;sv();};$('#c').onchange=e=>{W.farbe=e.target.value;sv();};
 document.querySelectorAll('[data-i]').forEach(x=>{x.oninput=()=>{W.f[+x.dataset.i]=x.value;sv();};x.onchange=renderGame;});
 document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{W.f=VOR[b.dataset.v].slice();W.titel=b.textContent;sv();renderGame();});
 $('#dr').onclick=()=>{buildPrint();window.print();};$('#wu').onclick=()=>{$('#erg').textContent='→ '+W.f[Math.floor(Math.random()*6)];};
}
function buildPrint(){const n=netz(W.f.map(x=>({bg:'#fff',html:`<div style="font-weight:800">${esc(x)}</div>`})),W.farbe,420);
 $('#print').innerHTML=`<h3 style="margin:0 0 4px">${esc(W.titel)} – Faltwürfel (2 Stück)</h3>${n}<div style="height:.3cm"></div>${n}`;$('#pinfo').textContent='2 Würfelnetze auf 1 Seite';}
'''

JS_BON = r'''
const BS=DATA.bons;const S={ok:{},fehler:0,info:{}};
function eur(c){return c==null?'':(c<0?'−':'')+(Math.abs(c)/100).toFixed(2).replace('.',',');}
function bonHtml(b,bi,klick){return `<div class="bon ${S.ok[bi]?'done':''}"><div class="kopf"><b>MARKT AM DEICH</b><br>Bon ${bi+1} · 20.10.</div>
 ${b.z.map((z,zi)=>`<div class="z ${S.ok[bi]&&zi===b.f?'bad':''}" ${klick?`data-b="${bi}" data-z="${zi}"`:''}><span>${esc(z[0])}</span><span>${eur(z[1])}</span></div>`).join('')}
 ${klick&&!S.ok[bi]?`<div class="row" style="margin-top:6px"><button class="btn grey" data-b="${bi}" data-z="-1" style="padding:6px 10px">✔ ${esc(DATA.bui.ok.de)}</button></div>`:''}
 ${S.ok[bi]?`<div class="rech" style="font-family:system-ui">✅ ${esc(b.e.de)}${U(b.e)}</div>`:''}</div>`;}
function renderGame(){const n=Object.keys(S.ok).length;
 $('#game').innerHTML=`<div class="row"><span class="tag">${n} / ${BS.length} Bons geprüft</span><span>Fehlversuche: <b>${S.fehler}</b></span><button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>
 ${n===BS.length?'<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle Bons geprüft!</b></div>':''}
 <div class="bons" style="margin-top:10px">${BS.map((b,i)=>bonHtml(b,i,true)).join('')}</div>`;
 $('#neu').onclick=()=>{S.ok={};S.fehler=0;renderGame();};
 document.querySelectorAll('[data-z]').forEach(el=>el.onclick=()=>{const bi=+el.dataset.b,zi=+el.dataset.z;if(S.ok[bi])return;
  if(zi===BS[bi].f){S.ok[bi]=1;renderGame();}else{S.fehler++;el.classList.remove('wrong');void el.offsetWidth;el.classList.add('wrong');}});
}
function buildPrint(){const sv=S.ok;S.ok={};
 let h='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – Welche Zeile ist falsch? (Ein Bon ist richtig.)</h3><div class="pbon">'+BS.map((b,i)=>bonHtml(b,i,false)).join('')+'</div>';
 h+='<div class="pgap" style="break-inside:avoid"><h3 style="margin:0 0 4px">Lösungen (abschneiden!)</h3><ol style="font-size:9.5pt">'+BS.map(b=>`<li>${esc(b.e.de)}</li>`).join('')+'</ol></div>';
 S.ok=sv;$('#print').innerHTML=h;$('#pinfo').textContent=BS.length+' Bons + Lösungen auf 1 Seite';}
'''

JS_KREUZ = r'''
const KK='kreuzwort:v1';
const BEI='Inventur | Zählen, Messen, Wiegen aller Waren\nSkonto | Nachlass für schnelle Zahlung\nRabatt | Preisnachlass, z. B. für große Mengen\nGrundpreis | Preis je 1 kg oder 1 l\nKasse | Hier bezahlt der Kunde\nRegal | Warenträger mit Böden\nSortiment | alle Waren eines Geschäfts\nBon | Beleg über den Einkauf\nPfand | Geld für Flaschen zurück\nEtikett | Schild mit Preis und Infos';
let W=(function(){try{return JSON.parse(localStorage.getItem(KK))}catch(e){return null}})()||{titel:'Kreuzworträtsel Warenwirtschaft',txt:BEI};
function sv(){try{localStorage.setItem(KK,JSON.stringify(W))}catch(e){}}
function norm(w){return w.toUpperCase().replace(/ß/g,'SS').replace(/[^A-ZÄÖÜ]/g,'');}
function bauen(){const E=W.txt.split('\n').map(z=>z.split('|')).filter(z=>z[0]&&z[1]).map(z=>({w:norm(z[0]),h:z[1].trim(),o:z[0].trim()})).filter(e=>e.w.length>1);
 E.sort((a,b)=>b.w.length-a.w.length);const N=60,G={},P=[];const at=(x,y)=>G[x+','+y];
 function passt(w,x,y,d){let kreuz=0;for(let i=0;i<w.length;i++){const cx=x+(d?0:i),cy=y+(d?i:0),c=at(cx,cy);
   if(c){if(c!==w[i])return -1;kreuz++;}else{const n1=d?at(cx-1,cy):at(cx,cy-1),n2=d?at(cx+1,cy):at(cx,cy+1);if(n1||n2)return -1;}}
  const vx=x-(d?0:1),vy=y-(d?1:0),nx=x+(d?0:w.length),ny=y+(d?w.length:0);if(at(vx,vy)||at(nx,ny))return -1;return kreuz;}
 function setz(e,x,y,d){for(let i=0;i<e.w.length;i++)G[(x+(d?0:i))+','+(y+(d?i:0))]=e.w[i];P.push({e,x,y,d});}
 const raus=[];E.forEach((e,k)=>{if(k===0){setz(e,30,30,0);return;}let best=null;
  P.forEach(p=>{for(let i=0;i<p.e.w.length;i++)for(let j=0;j<e.w.length;j++){if(p.e.w[i]!==e.w[j])continue;const d=1-p.d;
   const x=p.d?p.x-j:p.x+i,y=p.d?p.y+i:p.y-j;const k2=passt(e.w,x,y,d);if(k2>0&&(!best||k2>best.k))best={x,y,d,k:k2};}});
  if(best)setz(e,best.x,best.y,best.d);else raus.push(e.o);});
 const ks=Object.keys(G).map(k=>k.split(',').map(Number));const x0=Math.min(...ks.map(k=>k[0])),y0=Math.min(...ks.map(k=>k[1])),x1=Math.max(...ks.map(k=>k[0])),y1=Math.max(...ks.map(k=>k[1]));
 const start={};let nr=0;P.slice().sort((a,b)=>a.y-b.y||a.x-b.x).forEach(p=>{const k=p.x+','+p.y;if(!start[k])start[k]=++nr;p.nr=start[k];});
 return {G,P,x0,y0,x1,y1,start,raus};}
function gitter(R,lsg,cs){let h=`<table class="kw" style="${cs?`font-size:${cs*0.55}px`:''}">`;for(let y=R.y0;y<=R.y1;y++){h+='<tr>';for(let x=R.x0;x<=R.x1;x++){const c=R.G[x+','+y];
  h+=c?`<td style="${cs?`width:${cs}px;height:${cs}px`:''}">${R.start[x+','+y]?`<sup>${R.start[x+','+y]}</sup>`:''}${lsg?c:''}</td>`:`<td class="x" style="${cs?`width:${cs}px;height:${cs}px`:''}"></td>`;}h+='</tr>';}return h+'</table>';}
function hinweise(R){const w=R.P.filter(p=>!p.d).sort((a,b)=>a.nr-b.nr),s=R.P.filter(p=>p.d).sort((a,b)=>a.nr-b.nr);
 return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><b>Waagerecht →</b><ol style="padding-left:0;list-style:none">${w.map(p=>`<li><b>${p.nr}</b> ${esc(p.e.h)} (${p.e.w.length})</li>`).join('')}</ol></div>
  <div><b>Senkrecht ↓</b><ol style="padding-left:0;list-style:none">${s.map(p=>`<li><b>${p.nr}</b> ${esc(p.e.h)} (${p.e.w.length})</li>`).join('')}</ol></div></div>`;}
function renderGame(){const R=bauen();
 $('#game').innerHTML=`<div class="box ws"><h3>✏️ Kreuzworträtsel bauen</h3><p>Titel: <input type="text" id="t" value="${esc(W.titel)}"></p>
 <p style="color:var(--mut)">Eine Zeile pro Wort: <b>Lösungswort | Hinweis</b>. Umlaute bleiben, ß wird SS. 8–15 Wörter klappen am besten.</p>
 <textarea id="tx" rows="12" style="width:100%;font:inherit;padding:8px;border-radius:8px;border:1px solid #c9d0dc">${esc(W.txt)}</textarea>
 <div class="row" style="margin-top:8px"><button class="btn" id="ak">🔄 Neu anordnen</button><button class="btn ok" id="dr">🖨️ Drucken</button><button class="btn grey" id="bs">Beispiel laden</button></div>
 ${R.raus.length?`<div class="hint">Passte nicht ins Gitter: <b>${R.raus.map(esc).join(', ')}</b> – andere Wörter ergänzen oder „Neu anordnen“.</div>`:''}</div>
 <div class="box" style="overflow-x:auto">${gitter(R,true)}${hinweise(R)}</div>`;
 $('#t').oninput=e=>{W.titel=e.target.value;sv();};$('#tx').oninput=e=>{W.txt=e.target.value;sv();};$('#tx').onchange=renderGame;
 $('#ak').onclick=()=>{const z=W.txt.split('\n');W.txt=shuffle(z).join('\n');sv();renderGame();};
 $('#bs').onclick=()=>{W.txt=BEI;sv();renderGame();};$('#dr').onclick=()=>{buildPrint();window.print();};
}
function buildPrint(){const R=bauen();const b=R.x1-R.x0+1;const cs=Math.min(30,Math.floor(680/b));
 $('#print').innerHTML=`<h2 style="margin:0">${esc(W.titel)}</h2>${gitter(R,false,cs)}${hinweise(R)}<div class="pbreak"><h3>Lösung</h3>${gitter(R,true,Math.min(22,cs))}</div>`;
 $('#pinfo').textContent=R.P.length+' Wörter + Lösung';}
'''

JS_PAL = r'''
const KA=DATA.kartons,C=12,R=8;const S={t:0,rot:false,teile:[],antw:'',fertig:{}};
function belegt(){const g={};S.teile.forEach((p,i)=>{for(let x=0;x<p.w;x++)for(let y=0;y<p.h;y++)g[(p.x+x)+','+(p.y+y)]=i;});return g;}
function renderGame(){const k=KA[S.t];const w=S.rot?k.b:k.l,h=S.rot?k.l:k.b;const g=belegt();const n=S.teile.length;
 const lagen=Math.floor((180-15)/k.h);
 $('#game').innerHTML=`<div class="tabs2">${KA.map((x,i)=>`<button class="btn ${i===S.t?'':'off'}" data-t="${i}">${S.fertig[i]?'✅ ':''}Karton ${x.n}: ${x.l*10} × ${x.b*10} cm</button>`).join('')}</div>
 <div class="row"><span class="tag">${n} Kartons auf der Lage · Ziel: ${k.ziel}</span><button class="btn grey" id="rot">↻ Drehen (${w*10} × ${h*10})</button><button class="btn grey" id="lee">Leeren</button></div>
 <div class="pal" style="grid-template-columns:repeat(${C},1fr)">${Array.from({length:C*R},(_,i)=>{const x=i%C,y=Math.floor(i/C),j=g[x+','+y];
  return `<div data-x="${x}" data-y="${y}" style="${j!=null?`background:hsl(${(j*47)%360},55%,62%)`:''}"></div>`;}).join('')}</div>
 ${n===k.ziel?`<div class="box">🎉 <b>Optimal: ${k.ziel} Kartons pro Lage!</b><p>Die Palette darf mit Ware höchstens 1,80 m hoch sein. Die Palette selbst ist 15 cm hoch, ein Karton ${k.h} cm.<br>
  Wie viele Kartons passen auf die ganze Palette? <input id="an" inputmode="numeric" value="${esc(S.antw)}" style="font:inherit;width:6em;padding:4px"> <button class="btn" id="pr">Prüfen</button> <span id="fb"></span></p></div>`:''}`;
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.t=+b.dataset.t;S.teile=[];S.rot=false;S.antw='';renderGame();});
 $('#rot').onclick=()=>{S.rot=!S.rot;renderGame();};$('#lee').onclick=()=>{S.teile=[];renderGame();};
 document.querySelectorAll('.pal div').forEach(el=>el.onclick=()=>{const x=+el.dataset.x,y=+el.dataset.y;const j=g[x+','+y];
  if(j!=null){S.teile.splice(j,1);renderGame();return;}
  if(x+w>C||y+h>R){el.style.background='#f4a5a5';return;}for(let a=0;a<w;a++)for(let b=0;b<h;b++)if(g[(x+a)+','+(y+b)]!=null){el.style.background='#f4a5a5';return;}
  S.teile.push({x,y,w,h});renderGame();});
 const pr=$('#pr');if(pr)pr.onclick=()=>{S.antw=$('#an').value;const ok=+S.antw===k.ziel*lagen;
  $('#fb').innerHTML=ok?`✅ Richtig: ${lagen} Lagen (${lagen} · ${k.h} cm = ${lagen*k.h} cm + 15 cm = ${lagen*k.h+15} cm) · ${k.ziel} · ${lagen} = ${k.ziel*lagen} Kartons`:'❌ Tipp: (180 cm − 15 cm) : '+k.h+' cm = ? Lagen – abrunden!';if(ok)S.fertig[S.t]=1;};
}
function buildPrint(){const cm=.8;const gr=(k)=>`<div style="break-inside:avoid"><b>Karton ${k.n}: ${k.l*10} × ${k.b*10} × ${k.h} cm</b><br>
 <svg viewBox="0 0 ${C*10} ${R*10}" style="width:${C*cm}cm;height:${R*cm}cm;margin:3px 0" xmlns="http://www.w3.org/2000/svg"><rect width="${C*10}" height="${R*10}" fill="#f3e3c9" stroke="#8a5a2b" stroke-width="1.5"/>${Array.from({length:C-1},(_,i)=>`<line x1="${(i+1)*10}" y1="0" x2="${(i+1)*10}" y2="${R*10}" stroke="#bbb" stroke-width=".4"/>`).join('')}${Array.from({length:R-1},(_,i)=>`<line x1="0" y1="${(i+1)*10}" x2="${C*10}" y2="${(i+1)*10}" stroke="#bbb" stroke-width=".4"/>`).join('')}</svg>
 <div style="font-size:10pt">Kartons pro Lage: …………… · Lagen: (180 − 15) : ${k.h} = …………… · Kartons gesamt: ……………</div></div>`;
 const aus=KA.map(k=>`<div style="display:flex;flex-wrap:wrap;gap:0;margin:2px 0">${Array.from({length:k.ziel},()=>`<div style="width:${k.l*cm}cm;height:${k.b*cm}cm;border:1px dashed #555;font-size:8pt;display:flex;align-items:center;justify-content:center;background:#fff">${k.n}</div>`).join('')}</div>`).join('');
 $('#print').innerHTML='<h3 style="margin:0 0 4px">'+esc(DATA.titel)+' – Europalette 120 × 80 cm (1 Kästchen = 10 cm)</h3><div class="ppal">'+KA.map(gr).join('')+'</div>'
  +'<h3 class="pgap" style="margin:8px 0 2px">Kartons zum Ausschneiden (gleicher Maßstab)</h3>'+aus
  +'<p style="font-size:9pt;margin-top:6px"><b>Lösung:</b> '+KA.map(k=>`${k.n}: ${k.ziel} pro Lage · ${Math.floor(165/k.h)} Lagen · ${k.ziel*Math.floor(165/k.h)} Kartons`).join(' | ')+'</p>';
 $('#pinfo').textContent='4 Aufgaben + Kartons zum Ausschneiden';}
'''

JS_DREH = JS_FO + r'''
/* Drehscheibe: unten Begriffe außen + Antworten innen, oben Deckscheibe mit Fenster. 1 cm = 100 */
const PA=DATA.paare,N=PA.length,RA=750,RI=590,RW=575;
function sektor(r1,r2,a1,a2){const p=(r,a)=>[(r*Math.sin(a*Math.PI/180)).toFixed(1),(-r*Math.cos(a*Math.PI/180)).toFixed(1)];
 return `M${p(r2,a1)} A${r2},${r2} 0 0 1 ${p(r2,a2)} L${p(r1,a2)} A${r1},${r1} 0 0 0 ${p(r1,a1)}Z`;}
function unten(){let g=`<circle r="${RA}" fill="#fff" stroke="#222" stroke-width="4"/><circle r="${RI}" fill="none" stroke="#999" stroke-width="2"/>`;
 PA.forEach((p,i)=>{const a=i*360/N;g+=`<line x1="0" y1="0" x2="${(RA*Math.sin((a+180/N)*Math.PI/180)).toFixed(1)}" y2="${(-RA*Math.cos((a+180/N)*Math.PI/180)).toFixed(1)}" stroke="#ccc" stroke-width="2"/>`
  +`<g transform="rotate(${a})">${fo(-230,-RA+8,460,RI<RA?RA-RI-14:100,`<div style="font-weight:800;font-size:36px">${esc(p.a.de)}</div>${UT(p.a,24)}`)}`
  +`${fo(-150,-RI+25,300,270,`<div style="font-size:33px;font-weight:700">${esc(p.b.de)}</div>${UT(p.b,26)}`)}</g>`;});
 return g+`<circle r="18" fill="#fff" stroke="#222" stroke-width="3"/>`;}
function oben(titel){const w=180/N*0.8;return `<path d="M0,${-RW} A${RW},${RW} 0 1 1 0,${RW} A${RW},${RW} 0 1 1 0,${-RW}Z ${sektor(290,RW-20,-w,w)}" fill="#fdf6e3" fill-rule="evenodd" stroke="#222" stroke-width="4"/>
 <path d="${sektor(290,RW-20,-w,w)}" fill="none" stroke="#d64545" stroke-width="3" stroke-dasharray="10 8"/>
 <polygon points="-34,${-RW+4} 34,${-RW+4} 0,${-RW-40}" fill="#d64545"/>
 ${fo(-330,60,660,320,`<div style="font-weight:800;font-size:44px">${esc(titel)}</div><div style="font-size:28px;color:#666">Drehe die untere Scheibe. Erst überlegen – dann im Fenster prüfen!</div>`)}
 <circle r="18" fill="#fff" stroke="#222" stroke-width="3"/>`;}
const S={k:0,quiz:false};
function renderGame(){const a=-S.k*360/N;
 $('#game').innerHTML=`<div class="row"><button class="btn" id="l">◀</button><button class="btn" id="r">▶</button><label><input type="checkbox" id="q" ${S.quiz?'checked':''}> Fenster zudecken (Quiz)</label></div>
 <div style="text-align:center"><svg viewBox="-780 -800 1560 1580" style="width:100%;max-width:620px" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(${a})" style="transition:transform .5s">${unten()}</g>${oben(DATA.titel)}
 ${S.quiz?`<path d="${sektor(290,RW-20,-180/N*.8,180/N*.8)}" fill="#e0a800" id="dk" style="cursor:pointer"/>`:''}</svg></div>
 <div class="box" style="text-align:center"><b>${esc(PA[S.k].a.de)}</b>${U(PA[S.k].a)}</div>`;
 $('#l').onclick=()=>{S.k=(S.k-1+N)%N;renderGame();};$('#r').onclick=()=>{S.k=(S.k+1)%N;renderGame();};
 $('#q').onchange=e=>{S.quiz=e.target.checked;renderGame();};const dk=$('#dk');if(dk)dk.onclick=()=>{dk.remove();};
}
function buildPrint(){$('#print').innerHTML='<style>@page{size:A4 landscape;margin:.8cm}</style><h3 style="margin:0 0 2px;font-size:11pt">'+esc(DATA.titel)+' – Drehscheibe: beide Scheiben ausschneiden, Fenster (rot gestrichelt) herausschneiden, mit Musterklammer in der Mitte verbinden</h3>'
 +`<div style="display:flex;gap:.3cm;align-items:center"><svg viewBox="-760 -760 1520 1520" style="width:15.2cm;height:15.2cm" xmlns="http://www.w3.org/2000/svg">${unten()}</svg>
 <svg viewBox="-620 -620 1240 1240" style="width:12.4cm;height:12.4cm" xmlns="http://www.w3.org/2000/svg">${oben(DATA.titel)}</svg></div>`;
 $('#pinfo').textContent='Untere Scheibe + Deckscheibe auf 1 Seite (Querformat)';}
'''

JS_LEPO = r'''
const PN=DATA.panels;const S={i:0};
function renderGame(){
 $('#game').innerHTML=`<p>So sieht dein Leporello aus – blättere durch und lies jeden Schritt laut vor:</p>
 <div class="lepo">${PN.map((p,i)=>`<div class="lp" style="${i===S.i?'outline:3px solid var(--acc)':''}"><div class="nr">${i+1}</div><b>${esc(p.t.de)}</b>${U(p.t)}<div class="v">${esc(p.v.de)}</div>${U(p.v)}${p.x?`<div style="font-size:.85em;color:var(--mut);margin-top:6px">${esc(p.x.de)}</div>${U(p.x)}`:''}</div>`).join('')}</div>
 <div class="row"><button class="btn" id="vo">◀</button><button class="btn" id="na">▶</button><span>Schritt ${S.i+1} / ${PN.length}</span></div>`;
 $('#vo').onclick=()=>{S.i=Math.max(0,S.i-1);renderGame();};$('#na').onclick=()=>{S.i=Math.min(PN.length-1,S.i+1);renderGame();};
 const el=document.querySelectorAll('.lp')[S.i];if(el)el.scrollIntoView({block:'nearest',inline:'center'});
}
function buildPrint(){const rows=[PN.slice(0,4),PN.slice(4,8)];
 $('#print').innerHTML='<style>@page{size:A4 landscape;margin:.7cm}</style><h3 style="margin:0 0 3px;font-size:10.5pt">'+esc(DATA.titel)+' – Leporello: beide Streifen ausschneiden, Streifen 2 auf die Lasche kleben, im Zickzack falten</h3><div class="plepo">'
 +rows.map((r,ri)=>r.map((p,i)=>`<div class="p"><div class="nr">${ri*4+i+1}</div><div class="t">${esc(p.t.de)}</div>${U(p.t)}<div class="v">${esc(p.v.de)}</div>${U(p.v)}${p.x?`<div style="font-size:9pt;color:#444">${esc(p.x.de)}</div>${U(p.x)}`:''}<div class="lin">${esc(DATA.notiz)}</div></div>`).join('')+(ri===0?'<div class="tab">Klebelasche</div>':'<div></div>')).join('')+'</div>';
 $('#pinfo').textContent='8 Felder auf 1 Seite (Querformat)';}
'''

JS_KLAPP = r'''
const KS=DATA.karten;const S={auf:{}};
function renderGame(){
 $('#game').innerHTML=`<p>Tippe auf eine Klappe, um die Erklärung zu sehen. Erst selbst erklären, dann aufklappen!</p>
 <div class="flip">${KS.map((k,i)=>`<div class="fc ${S.auf[i]?'auf':''}" data-i="${i}">${S.auf[i]?`<div>${esc(k.h.de)}</div>${U(k.h)}`:`<div style="font-weight:800;font-size:1.2em">${esc(k.t.de)}</div>${U(k.t)}`}</div>`).join('')}</div>`;
 document.querySelectorAll('.fc').forEach(c=>c.onclick=()=>{const i=+c.dataset.i;S.auf[i]=!S.auf[i];renderGame();});
}
function buildPrint(){
 $('#print').innerHTML='<h3 style="margin:0 0 3px;font-size:10.5pt">'+esc(DATA.titel)+' – Klappkarten: ausschneiden, an der gestrichelten Linie nach hinten falten (Rückseiten zusammenkleben), grauen Streifen ins Heft/Lapbook kleben, Klappe hochheben</h3><div class="pklapp">'
 +KS.map(k=>`<div class="k"><div class="lei">hier kleben</div><div class="v">${esc(k.t.de)}${U(k.t)}</div><div class="h"><div>${esc(k.h.de)}</div>${U(k.h)}<div style="margin-top:auto;font-size:8pt;color:#777;text-align:left">Beispiel aus meinem Betrieb: ……………</div></div></div>`).join('')+'</div>';
 $('#pinfo').textContent=KS.length+' Klappkarten auf 1 Seite';}
'''

JS_HH = JS_FO + r'''
const A=DATA.aufgaben,FB=DATA.farben;const S={f:null,z:null};
function hh(Sz){const h=Sz/2,q=Sz/4;let g=`<rect x="0" y="0" width="${Sz}" height="${Sz}" fill="#fff" stroke="#222" stroke-width="4"/>`;
 const ecken=[[0,0],[Sz,0],[Sz,Sz],[0,Sz]];const mids=[[h,0],[Sz,h],[h,Sz],[0,h]];
 ecken.forEach((e,i)=>{const m1=mids[(i+3)%4],m2=mids[i];g+=`<polygon points="${e} ${m1} ${m2}" fill="${FB[i].c}" fill-opacity=".35"/>`;
  const cx=(e[0]+m1[0]+m2[0])/3,cy=(e[1]+m1[1]+m2[1])/3;g+=fo(cx-Sz*.09,cy-Sz*.05,Sz*.18,Sz*.1,`<div style="font-weight:800;font-size:${Sz/30}px">${esc(FB[i].n.de)}</div>${UT(FB[i].n,Sz/42)}`);});
 g+=`<polygon points="${mids.join(' ')}" fill="none" stroke="#222" stroke-width="2"/><rect x="${q}" y="${q}" width="${h}" height="${h}" fill="none" stroke="#222" stroke-width="2"/>
  <line x1="0" y1="0" x2="${Sz}" y2="${Sz}" stroke="#222" stroke-width="1.5"/><line x1="${Sz}" y1="0" x2="0" y2="${Sz}" stroke="#222" stroke-width="1.5"/>
  <line x1="${h}" y1="0" x2="${h}" y2="${Sz}" stroke="#222" stroke-width="1.5"/><line x1="0" y1="${h}" x2="${Sz}" y2="${h}" stroke="#222" stroke-width="1.5"/>`;
 /* 8 Zahlen in den Spitzen der Raute, 8 Aufgaben im inneren Quadrat – jeweils direkt darunter */
 const Z=[[h-q*.35,q*.62,0],[h+q*.35,q*.62,0],[Sz-q*.62,h-q*.35,90],[Sz-q*.62,h+q*.35,90],[h+q*.35,Sz-q*.62,180],[h-q*.35,Sz-q*.62,180],[q*.62,h+q*.35,270],[q*.62,h-q*.35,270]];
 const I=[0,0,90,90,180,180,270,270];
 Z.forEach((z,i)=>{g+=`<text x="${z[0]}" y="${z[1]}" transform="rotate(${z[2]} ${z[0]} ${z[1]})" text-anchor="middle" dominant-baseline="middle" font-size="${Sz/14}" font-weight="900">${i+1}</text>`;});
 I.forEach((rot,i)=>{const w=q*.5,hh2=q*.5,cx=h+(i%2?1:-1)*q*.27,cy=q*1.3;g+=`<g transform="rotate(${rot} ${h} ${h})">${fo(cx-w/2,cy-hh2/2,w,hh2,`<div style="font-size:${Sz/64}px;font-weight:700">${i+1}. ${esc(A[i].de)}</div>${UT(A[i],Sz/80)}`)}</g>`;});
 return g;}
function renderGame(){
 $('#game').innerHTML=`<div class="box"><b>1. Wähle eine Farbe:</b> <div class="row" style="margin-top:6px">${FB.map((f,i)=>`<button class="btn" data-f="${i}" style="background:${f.c};color:#222">${esc(f.n.de)}${U(f.n)}</button>`).join('')}</div>
 ${S.f!=null?`<p><b>2. Wähle eine Zahl:</b></p><div class="row">${A.map((_,i)=>`<button class="btn grey" data-z="${i}">${i+1}</button>`).join('')}</div>`:''}</div>
 ${S.z!=null?`<div class="big"><div class="term" style="font-size:1.6em">${esc(A[S.z].de)}</div>${U(A[S.z])}<p>Antworte auf Deutsch – die anderen hören zu.</p></div>`:''}
 <details><summary>Faltvorlage ansehen</summary><svg viewBox="-10 -10 1820 1820" style="width:100%;max-width:520px" xmlns="http://www.w3.org/2000/svg">${hh(1800)}</svg></details>`;
 document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{S.f=+b.dataset.f;S.z=null;renderGame();});
 document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{S.z=+b.dataset.z;renderGame();});
}
function buildPrint(){$('#print').innerHTML='<h3 style="margin:0 0 4px">'+esc(DATA.titel)+'</h3><svg viewBox="-10 -10 1820 1820" style="width:18cm;height:18cm" xmlns="http://www.w3.org/2000/svg">'+hh(1800)+'</svg>'
 +'<ol style="font-size:10pt">'+DATA.regeln.map(r=>'<li>'+B(r)+'</li>').join('')+'</ol>';$('#pinfo').textContent='Faltvorlage 18 × 18 cm + Anleitung auf 1 Seite';}
'''

JS_MINI = r'''
const TE=DATA.teile;const W_=20,H_=14;const MK='minilanden:v1';
let L=(function(){try{return JSON.parse(localStorage.getItem(MK))}catch(e){return null}})()||null;
function startpos(){const o=[];let x=0.3,y=0.3;TE.forEach((t,ti)=>{for(let k=0;k<t.n;k++){o.push({ti,x,y,r:0});x+=t.w+.4;if(x>W_-4){x=.3;y+=2.2;}}});return o;}
if(!L||L.length!==TE.reduce((a,t)=>a+t.n,0))L=startpos();
function sv(){try{localStorage.setItem(MK,JSON.stringify(L))}catch(e){}}
function renderGame(){
 $('#game').innerHTML=`<div class="box"><ol style="margin:0">${DATA.aufg.map(a=>'<li>'+B(a)+'</li>').join('')}</ol></div>
 <div class="row"><span>Ziehen = verschieben · Doppeltippen = drehen</span><button class="btn grey" id="rs" style="margin-left:auto">↺ Zurücksetzen</button></div>
 <div class="mini" id="mb">${L.map((p,i)=>{const t=TE[p.ti];const w=p.r?t.d:t.w,h=p.r?t.w:t.d;
  return `<div class="tl" data-i="${i}" style="left:${p.x/W_*100}%;top:${p.y/H_*100}%;width:${w/W_*100}%;height:${h/H_*100}%;background:${t.c}">${esc(t.t.de)}</div>`;}).join('')}
  <div style="position:absolute;left:40%;bottom:-6px;width:15%;height:8px;background:#fff;border-left:3px solid #444;border-right:3px solid #444"></div>
  <div style="position:absolute;left:5%;bottom:-6px;width:30%;height:6px;background:#7fb3e6"></div><div style="position:absolute;left:60%;bottom:-6px;width:35%;height:6px;background:#7fb3e6"></div></div>
 <p style="text-align:center;color:var(--mut)">Unten: Eingang (Mitte) und Schaufenster (blau) · 1 Kästchen = 1 m</p>`;
 $('#rs').onclick=()=>{L=startpos();sv();renderGame();};
 const mb=$('#mb');let drag=null;
 mb.querySelectorAll('.tl').forEach(el=>{el.onpointerdown=e=>{const r=mb.getBoundingClientRect(),i=+el.dataset.i;drag={i,el,ox:e.clientX,oy:e.clientY,x:L[i].x,y:L[i].y,r};el.setPointerCapture(e.pointerId);};
  el.onpointermove=e=>{if(!drag||drag.el!==el)return;const dx=(e.clientX-drag.ox)/drag.r.width*W_,dy=(e.clientY-drag.oy)/drag.r.height*H_;
   L[drag.i].x=Math.round((drag.x+dx)*4)/4;L[drag.i].y=Math.round((drag.y+dy)*4)/4;el.style.left=L[drag.i].x/W_*100+'%';el.style.top=L[drag.i].y/H_*100+'%';};
  el.onpointerup=()=>{drag=null;sv();};el.ondblclick=()=>{const i=+el.dataset.i;L[i].r=1-L[i].r;sv();renderGame();};});
}
function buildPrint(){const m=1.2;
 const plan=`<svg viewBox="-20 -20 ${W_*100+40} ${H_*100+60}" style="width:${W_*m+.4}cm;height:${H_*m+.6}cm" xmlns="http://www.w3.org/2000/svg">${Array.from({length:W_+1},(_,i)=>`<line x1="${i*100}" y1="0" x2="${i*100}" y2="${H_*100}" stroke="#ddd" stroke-width="2"/>`).join('')}${Array.from({length:H_+1},(_,i)=>`<line x1="0" y1="${i*100}" x2="${W_*100}" y2="${i*100}" stroke="#ddd" stroke-width="2"/>`).join('')}
 <rect width="${W_*100}" height="${H_*100}" fill="none" stroke="#222" stroke-width="14"/><rect x="${W_*40}" y="${H_*100-10}" width="${W_*15}" height="20" fill="#fff"/>
 <rect x="${W_*5}" y="${H_*100-6}" width="${W_*30}" height="12" fill="#7fb3e6"/><rect x="${W_*60}" y="${H_*100-6}" width="${W_*35}" height="12" fill="#7fb3e6"/>
 <text x="${W_*47.5}" y="${H_*100+45}" text-anchor="middle" font-size="40" font-weight="700">EINGANG</text><text x="${W_*20}" y="${H_*100+45}" text-anchor="middle" font-size="34" fill="#3a78b5">Schaufenster</text><text x="${W_*77}" y="${H_*100+45}" text-anchor="middle" font-size="34" fill="#3a78b5">Schaufenster</text></svg>`;
 const teile=TE.map(t=>Array.from({length:t.n},()=>`<div style="width:${t.w*m}cm;height:${t.d*m}cm;background:${t.c};border:1.5px solid #333;font-size:8pt;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden;-webkit-print-color-adjust:exact;print-color-adjust:exact">${esc(t.t.de)}${lang!=='de'?'<span style="font-weight:400;font-size:7pt">'+esc(t.t[lang]||'')+'</span>':''}</div>`).join('')).join('');
 const pfeile=Array.from({length:10},()=>`<div style="width:${2*m}cm;height:${.8*m}cm;display:flex;align-items:center;justify-content:center;font-size:20pt;border:1px dashed #999">➜</div>`).join('');
 $('#print').innerHTML='<style>@page{size:A4 landscape;margin:.8cm}</style><h3 style="margin:0 0 3px;font-size:11pt">'+esc(DATA.titel)+' – Grundriss 20 × 14 m (1 Kästchen = 1 m)</h3>'+plan
  +'<div class="pbreak"><h3 style="margin:0 0 3px;font-size:11pt">Einrichtung ausschneiden (gleicher Maßstab) – auf den Grundriss legen oder in einen Schuhkarton kleben</h3><div style="display:flex;flex-wrap:wrap;gap:.25cm;align-items:flex-start">'+teile+pfeile+'</div>'
  +'<ol style="font-size:10pt;margin-top:6px">'+DATA.aufg.map(a=>'<li>'+B(a)+'</li>').join('')+'</ol></div>';
 $('#pinfo').textContent='Grundriss + Einrichtungsteile (2 Seiten, Querformat)';}
'''

JS_PS = r'''
const PK='preisschild:v1';const UI=DATA.pui;
let L=(function(){try{return JSON.parse(localStorage.getItem(PK))}catch(e){return null}})()||[{a:'Haferflocken',m:500,e:'g',p:'1,19'},{a:'Apfelsaft',m:1.5,e:'l',p:'2,29'}];
function sv(){try{localStorage.setItem(PK,JSON.stringify(L))}catch(e){}}
const S={m:'ws',i:0,ok:null,p:0};
function gp(x){const p=parseFloat(String(x.p).replace(',','.'));const m=+String(x.m).replace(',','.');if(!(p>0&&m>0))return null;
 const kg=(x.e==='g'||x.e==='ml')?m/1000:m;return {v:(Math.round(p/kg*100+1e-9)/100).toFixed(2).replace('.',','),b:(x.e==='g'||x.e==='kg')?'1 kg':'1 l'};}
function etik(a,m,p,g){return `<div class="etik"><div class="a">${esc(a)}</div><div class="m">${esc(m)}</div><div class="p">${esc(p)}</div><div class="g">${g?esc(g):'&nbsp;'}</div></div>`;}
function renderGame(){
 let h=`<div class="tabs2"><button class="btn ${S.m==='ws'?'':'off'}" id="m1">🏷️ Werkstatt</button><button class="btn ${S.m==='f'?'':'off'}" id="m2">🔍 Fehler-Etiketten</button></div>`;
 if(S.m==='ws'){h+=`<div class="box ws"><table><tr><th>${esc(UI.artikel.de)}</th><th>${esc(UI.menge.de)}</th><th></th><th>${esc(UI.preis.de)} (€)</th><th>Grundpreis</th><th></th></tr>
  ${L.map((x,i)=>{const g=gp(x);return `<tr><td><input type="text" data-i="${i}" data-k="a" value="${esc(x.a)}"></td><td><input type="text" data-i="${i}" data-k="m" value="${esc(x.m)}" style="width:5em"></td>
   <td><select data-i="${i}" data-k="e">${['g','kg','ml','l'].map(e=>`<option ${e===x.e?'selected':''}>${e}</option>`).join('')}</select></td><td><input type="text" data-i="${i}" data-k="p" value="${esc(x.p)}" style="width:6em"></td>
   <td>${g?g.b+' = '+g.v+' €':'–'}</td><td><button class="btn grey" data-d="${i}" style="padding:4px 8px">✕</button></td></tr>`;}).join('')}</table>
  <div class="row" style="margin-top:8px"><button class="btn" id="neu">➕ Preisschild</button><span style="color:var(--mut)">Bis zu 15 Schilder · Druck: 15 pro Seite</span></div></div>
  <div class="row">${L.map(x=>{const g=gp(x);return etik(x.a,String(x.m).replace('.',',')+' '+x.e,(x.p||'')+' €',g?g.b+' = '+g.v+' €':'');}).join('')}</div>`;}
 else{const k=DATA.fehler[S.i];if(S.i>=DATA.fehler.length)h+=`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>${S.p} von ${DATA.fehler.length} richtig!</b> <button class="btn grey" id="nf">↺ Nochmal</button></div>`;
  else h+=`<p><span class="tag">${S.i+1} / ${DATA.fehler.length}</span> Was ist an diesem Preisschild falsch?</p><div style="display:flex;justify-content:center">${etik(k.a,k.m,k.p,k.g)}</div>
  ${S.ok==null?`<div class="opts" style="margin-top:10px">${DATA.typen.map((t,j)=>`<button class="opt" data-t="${j}">${esc(t.de)}${U(t)}</button>`).join('')}</div>`
  :`<div class="box" style="border-left:8px solid ${S.ok?'var(--ok)':'var(--bad)'};margin-top:10px">${S.ok?'✅ Richtig!':'❌ Richtig wäre:'} <b>${esc(DATA.typen[k.t].de)}</b>${U(DATA.typen[k.t])}<div class="rech">${esc(k.r)}</div><button class="btn" id="wt">Weiter ➜</button></div>`}`;}
 $('#game').innerHTML=h;
 $('#m1').onclick=()=>{S.m='ws';renderGame();};$('#m2').onclick=()=>{S.m='f';renderGame();};
 if(S.m==='ws'){document.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{L[+x.dataset.i][x.dataset.k]=x.value;sv();renderGame();});
  document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{L.splice(+b.dataset.d,1);sv();renderGame();});
  $('#neu').onclick=()=>{if(L.length<15){L.push({a:'',m:'',e:'g',p:''});sv();renderGame();}};}
 else{const nf=$('#nf');if(nf)nf.onclick=()=>{S.i=0;S.p=0;S.ok=null;renderGame();};
  document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.ok=+b.dataset.t===DATA.fehler[S.i].t;if(S.ok)S.p++;renderGame();});
  const wt=$('#wt');if(wt)wt.onclick=()=>{S.i++;S.ok=null;renderGame();};}
}
function buildPrint(){const eig=L.filter(x=>x.a).map(x=>{const g=gp(x);return etik(x.a,String(x.m).replace('.',',')+' '+x.e,(x.p||'')+' €',g?g.b+' = '+g.v+' €':'');});
 $('#print').innerHTML=(eig.length?'<h3 style="margin:0 0 4px">Unsere Preisschilder</h3><div class="pps">'+eig.join('')+'</div>':'')
 +'<div class="'+(eig.length?'pgap':'')+'" style="break-inside:avoid"><h3 style="margin:0 0 4px">Fehler-Etiketten: Was ist falsch? Schreibe es darunter.</h3><div class="pps">'+DATA.fehler.map((k,i)=>`<div><b>${i+1}.</b>${etik(k.a,k.m,k.p,k.g)}<div style="border-bottom:1px solid #999;height:.7cm"></div></div>`).join('')+'</div>'
 +'<p style="font-size:9pt"><b>Lösung:</b> '+DATA.fehler.map((k,i)=>`${i+1}. ${esc(DATA.typen[k.t].de)}`).join(' · ')+'</p></div>';
 $('#pinfo').textContent=eig.length+' eigene Schilder + 6 Fehler-Etiketten';}
'''

JS_KARTEI = r'''
const SETS=DATA.sets;const KK='lernkartei:v1';
let ST=(function(){try{return JSON.parse(localStorage.getItem(KK))}catch(e){return null}})()||{s:0,f:{}};
function sv(){try{localStorage.setItem(KK,JSON.stringify(ST))}catch(e){}}
function fach(i){return ST.f[ST.s+':'+i]||1;}
const S={k:null,auf:false};
function naechste(){const K=SETS[ST.s].k;const g=[1,2,3,4,5].map(f=>K.map((_,i)=>i).filter(i=>fach(i)===f));
 const f=g.findIndex(x=>x.length&&x.length>0&&(g.indexOf(x)<4));const pool=f>-1?g[f]:g[4];return pool.length?shuffle(pool)[0]:null;}
function renderGame(){const K=SETS[ST.s].k;if(S.k==null||S.k>=K.length)S.k=naechste();const z=[1,2,3,4,5].map(f=>K.filter((_,i)=>fach(i)===f).length);const k=K[S.k];
 $('#game').innerHTML=`<div class="row"><select id="set" style="font:inherit;padding:6px">${SETS.map((s,i)=>`<option value="${i}" ${i===ST.s?'selected':''}>${esc(s.n)} (${s.k.length})</option>`).join('')}</select><button class="btn grey" id="rs" style="margin-left:auto">↺ Fächer leeren</button></div>
 <div class="faecher">${z.map((n,i)=>`<span class="${k&&fach(S.k)===i+1?'on':''}">Fach ${i+1}: ${n}</span>`).join('')}</div>
 ${z[4]===K.length?'<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle Karten in Fach 5!</b></div>':''}
 <div class="kartei"><div class="kk" id="kk">${S.auf?`<div style="font-size:1.2em">${esc(k.b.de)}</div>${U(k.b)}`:`<div style="font-size:1.5em;font-weight:800">${esc(k.a.de)}</div>${U(k.a)}<p style="color:var(--mut)">Antwort überlegen – dann tippen</p>`}</div>
 ${S.auf?`<div class="wf"><button class="btn ok" id="ja">✔ Gewusst</button><button class="btn bad" id="nein">✘ Noch nicht</button></div>`:''}</div>`;
 $('#set').onchange=e=>{ST.s=+e.target.value;S.k=null;S.auf=false;sv();renderGame();};$('#rs').onclick=()=>{Object.keys(ST.f).filter(x=>x.indexOf(ST.s+':')===0).forEach(x=>delete ST.f[x]);sv();S.k=null;renderGame();};
 $('#kk').onclick=()=>{S.auf=true;renderGame();};
 const ja=$('#ja');if(ja){ja.onclick=()=>{ST.f[ST.s+':'+S.k]=Math.min(5,fach(S.k)+1);sv();S.k=null;S.auf=false;renderGame();};$('#nein').onclick=()=>{ST.f[ST.s+':'+S.k]=1;sv();S.k=null;S.auf=false;renderGame();};}
}
function buildPrint(){const si=+($('#pset')?$('#pset').value:0)||0;const K=SETS[si].k;const seiten=[];for(let i=0;i<K.length;i+=12)seiten.push(K.slice(i,i+12).map((k,j)=>[k,i+j]));
 const box=`<svg viewBox="0 0 1700 1900" style="width:17cm;height:19cm" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#222" stroke-width="4">
  <rect x="450" y="450" width="800" height="1000"/><rect x="450" y="0" width="800" height="450"/><rect x="450" y="1450" width="800" height="450"/><rect x="0" y="450" width="450" height="1000"/><rect x="1250" y="450" width="450" height="1000"/></g>
  <g fill="#eee" stroke="#666" stroke-dasharray="10 8" stroke-width="3">${[[450,0,-1],[1250,0,1],[450,1450,-1],[1250,1450,1]].map(([x,y,s])=>`<polygon points="${x},${y+40} ${x+s*120},${y+80} ${x+s*120},${y+370} ${x},${y+410}"/>`).join('')}</g>
  <text x="850" y="950" text-anchor="middle" font-size="60" font-weight="700">Lernkartei</text><text x="850" y="1030" text-anchor="middle" font-size="40">${esc(SETS[si].n)}</text>
  <text x="850" y="1500" text-anchor="middle" font-size="32" fill="#666">Ränder hochfalten, graue Laschen innen ankleben</text></svg>`;
 const trenner=`<div style="display:flex;gap:.2cm;margin-top:.3cm">${[1,2,3,4,5].map(n=>`<div style="width:3.3cm;height:2.6cm;border:1.5px dashed #555;text-align:center;font-weight:900;font-size:22pt;padding-top:.2cm">${n}<div style="font-size:8pt;font-weight:400">${['jeden Tag','alle 2 Tage','jede Woche','alle 2 Wochen','geschafft!'][n-1]}</div></div>`).join('')}</div>`;
 let h='';seiten.forEach((sk,p)=>{const zeilen=[];for(let r=0;r<sk.length;r+=3)zeilen.push(sk.slice(r,r+3));
  h+=`<div class="${p?'pbreak':''}"><h3 style="margin:0 0 3px;font-size:10pt">${esc(SETS[si].n)} – Vorderseiten (Blatt ${p+1})</h3><div class="pkart">${sk.map(([k,n])=>`<div><span class="nr">${n+1}</span><div class="a">${esc(k.a.de)}</div>${U(k.a)}</div>`).join('')}</div></div>`;
  h+=`<div class="pbreak"><h3 style="margin:0 0 3px;font-size:10pt">Rückseiten (Blatt ${p+1}) – beidseitig drucken, an der langen Kante wenden</h3><div class="pkart">${zeilen.map(z=>{const r=z.slice();while(r.length<3)r.push(null);return r.reverse().map(x=>x?`<div><span class="nr">${x[1]+1}</span><div class="b">${esc(x[0].b.de)}</div>${U(x[0].b)}</div>`:'<div style="border:0"></div>').join('');}).join('')}</div></div>`;});
 $('#print').innerHTML=h+'<div class="pbreak"><h3 style="margin:0 0 3px">Kartei-Schachtel und Trennkarten</h3>'+box+trenner+'</div>';
 $('#pinfo').textContent=K.length+' Karten (Vorder- und Rückseiten) + Schachtel';}
'''


# ------------------------------------------------------------------ Daten
def eur(c):
    return ('%.2f' % (c / 100)).replace('.', ',') + ' €'


def kasse_karten():
    out = []
    for p, g in D.KASSE:
        w = g - p
        q = {l: t.format(p=eur(p), g=eur(g)) for l, t in D.KASSE_UI['q'].items()}
        out.append(dict(q=q, ans=eur(w), rech='%s − %s = %s' % (eur(g), eur(p), eur(w))))
    a = [k['ans'] for k in out]
    assert len(set(a)) == len(a), a
    return out


def regal_svg():
    s = ['<rect x="0" y="0" width="1000" height="700" fill="#fbfaf6"/>', '<rect x="0" y="600" width="1000" height="100" fill="#d9d3c7"/>',
         '<rect x="60" y="20" width="880" height="590" fill="#f2efe8" stroke="#555" stroke-width="6"/>',
         '<text x="930" y="14" text-anchor="end" font-size="18" fill="#555">Heute: 20.10.</text>']
    boards = [160, 300, 440, 580]
    for b in boards:
        s.append('<rect x="60" y="%d" width="880" height="14" fill="#8a8a8a"/>' % b)
    xs = [80 + i * 95 for i in range(9)]

    def ware(x, b, h, col, txt, w=80, rot=False, extra=''):
        y = b - h
        t = '<rect x="%d" y="%d" width="%d" height="%d" rx="6" fill="%s" stroke="#333" stroke-width="2"/>' % (x, y, w, h, col)
        cx, cy = x + w / 2, y + h / 2
        t += '<text x="%g" y="%g" text-anchor="middle" font-size="15" font-weight="700" fill="#222"%s>%s</text>' % (cx, cy + 5, ' transform="rotate(180 %g %g)"' % (cx, cy) if rot else '', txt)
        return t + extra

    def schild(x, b, preis, gp):
        return ('<rect x="%d" y="%d" width="78" height="%d" fill="#fff" stroke="#333" stroke-width="1.5"/><text x="%d" y="%d" text-anchor="middle" font-size="15" font-weight="800">%s</text>' % (x + 1, b + 2, 30 if gp else 18, x + 40, b + 16, preis)
                + ('<text x="%d" y="%d" text-anchor="middle" font-size="10">%s</text>' % (x + 40, b + 29, gp) if gp else ''))
    # Reckzone: Getränkekisten (Fehler 1) + Küchenrollen
    for i, x in enumerate(xs):
        if i < 2:
            s.append('<rect x="%d" y="70" width="85" height="88" fill="#3a6ea5" stroke="#222" stroke-width="3"/>' % x + ''.join('<circle cx="%d" cy="82" r="8" fill="#9cc"/>' % (x + 12 + k * 20) for k in range(4)) + '<text x="%d" y="128" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">Wasser</text>' % (x + 42))
            s.append(schild(x, 160, '4,99 €', ''))
        else:
            s.append(ware(x, 158, 70, '#f4f4f4', 'Küchenrolle'))
            s.append(schild(x, 160, '2,49 €', ''))
    # Sichtzone: Müsli; Slot 5 ohne Schild (Fehler 2), Slot 7 Lücke (Fehler 3)
    for i, x in enumerate(xs):
        if i == 7:
            s.append(schild(x, 300, '2,79 €', '1 kg = 5,58 €'))
            continue
        s.append(ware(x, 298, 110, ['#f6c26b', '#e9967a', '#c3d98b'][i % 3], 'Müsli'))
        if i != 5:
            s.append(schild(x, 300, '2,79 €', '1 kg = 5,58 €'))
    # Greifzone: Nudeln; Slot 0 MHD (Fehler 6), Slot 3 Kopf (Fehler 4), Slot 6 Socken (Fehler 5)
    for i, x in enumerate(xs):
        if i == 6:
            s.append('<path d="M%d,%d l0,-60 l25,0 l0,40 l30,0 l0,20 z" fill="#c0392b" stroke="#222" stroke-width="2"/><text x="%d" y="%d" font-size="13" font-weight="700">Socken</text>' % (x + 10, 438, x + 8, 368))
            s.append(schild(x, 440, '1,29 €', '1 kg = 2,58 €'))
            continue
        extra = '<rect x="%d" y="%d" width="62" height="20" fill="#ffeb3b" stroke="#c00" stroke-width="2"/><text x="%d" y="%d" text-anchor="middle" font-size="11" font-weight="800" fill="#c00">MHD 12.10.</text>' % (x + 9, 395, x + 40, 409) if i == 0 else ''
        s.append(ware(x, 438, 90, '#fff3c4', 'Nudeln', rot=(i == 3), extra=extra))
        s.append(schild(x, 440, '1,29 €', '1 kg = 2,58 €'))
    # Bückzone: Reis; Slot 4 ohne Grundpreis (Fehler 7)
    for i, x in enumerate(xs):
        s.append(ware(x, 578, 95, '#e8e8e8', 'Reis'))
        s.append(schild(x, 580, '1,99 €', '' if i == 4 else '1 kg = 1,99 €'))
    # Boden: Karton (Fehler 8)
    s.append('<rect x="835" y="615" width="100" height="70" fill="#c49a6c" stroke="#333" stroke-width="3"/><text x="885" y="656" text-anchor="middle" font-size="14" font-weight="700">Karton</text>')
    return ''.join(s)


REGAL_HOT = [(165, 112, 75), (560, 330, 48), (820, 250, 55), (125 + 3 * 95, 395, 45), (125 + 6 * 95, 400, 45), (120, 400, 45), (125 + 4 * 95, 605, 40), (885, 650, 55)]



def sets_kartei():
    return [dict(n='Prüfungsmix (LF 1–10, WiSo)', k=[dict(a=a, b=b) for a, b in D2.PTRI]),
            dict(n='Sortiment (LF 4)', k=[dict(a=t, b=h) for t, h in D2.BINGO]),
            dict(n='Mängel und Rechte (LF 10)', k=[dict(a=a, b=b) for a, b in D2.TARSIA]),
            dict(n='Einwände (LF 2)', k=[dict(a=b, b=e) for b, e in D2.EINWAND_DOMINO]),
            dict(n='Bezugskalkulation (LF 6)', k=[dict(a=b, b=e) for b, e in D2.BEZUG_DOMINO[:7]]),
            dict(n='Wahr oder falsch? (Prüfung)', k=[dict(a=s, b=e) for w, s, e in D.WF])]



def dreh_regeln():
    from daten import T2
    return [T2("Schneide beide Scheiben aus. Schneide das rot gestrichelte Fenster heraus.", "Cắt hai đĩa ra. Cắt bỏ cửa sổ có viền đỏ đứt nét.", "قصّ القرصين. قصّ النافذة ذات الخط الأحمر المتقطع.", "İki diski kes. Kırmızı kesikli pencereyi kesip çıkar."),
            T2("Lege die kleine Scheibe auf die große und stecke eine Musterklammer durch die Mitte.", "Đặt đĩa nhỏ lên đĩa lớn và gắn ghim ở giữa.", "ضع القرص الصغير فوق الكبير وثبّتهما بمشبك في المنتصف.", "Küçük diski büyüğün üstüne koy ve ortasından ataş tak."),
            T2("Drehe: Der rote Pfeil zeigt einen Begriff. Erst die Antwort sagen – dann im Fenster prüfen.", "Xoay: mũi tên đỏ chỉ một thuật ngữ. Nói câu trả lời trước – rồi kiểm tra ở cửa sổ.", "أدِر: السهم الأحمر يشير إلى مصطلح. قل الجواب أولاً – ثم تحقّق في النافذة.", "Çevir: Kırmızı ok bir kavramı gösterir. Önce cevabı söyle – sonra pencereden kontrol et.")]


def leporello_regeln():
    from daten import T2
    return [T2("Schneide beide Streifen aus und klebe Streifen 2 auf die Klebelasche.", "Cắt hai dải và dán dải 2 vào phần dán.", "قصّ الشريطين وألصق الشريط 2 على لسان اللصق.", "İki şeridi kes ve 2. şeridi yapıştırma payına yapıştır."),
            T2("Falte im Zickzack. Schreibe unten in jedes Feld deinen eigenen Satz oder dein Beispiel.", "Gấp kiểu zíc zắc. Viết câu hoặc ví dụ của bạn vào cuối mỗi ô.", "اطوِ على شكل متعرّج. اكتب جملتك أو مثالك أسفل كل خانة.", "Zikzak katla. Her kutunun altına kendi cümleni veya örneğini yaz.")]



def drehdaten(paare, titel):
    return dict(titel=titel, paare=[dict(a=a, b=b) for a, b in paare])


def lk_bastel(was, ablauf_rows, diff):
    return box('✂️ Material', '<p>' + was + '</p>') + box('⏱️ Ablauf', ablauf(ablauf_rows)) + box('🎚️ Differenzierung', '<ul>' + diff + '</ul>')


DAZ2 = B2.DAZ2
DAZ6 = '<li><b>DaZ:</b> Sprache oben wählen – Übersetzung erscheint klein unter dem deutschen Text (ES · PT · RU · VI · AR · TR), auch im Druck.</li>'
PO_ANZ = lambda n, w: '<p><label>Anzahl %s: <input type="number" id="pn" value="%d" min="1" max="12" style="width:5em;font:inherit"></label></p>' % (w, n)
DE = lambda *xs: [{'de': x} for x in xs]

# Fragearten-Drehscheibe: 8 Paare aus dem Trimino (offene … Merksatz) – nur die mit Beispiel
FRAGE8 = [p for p in D1.TRIMINO][:8]
MANGEL8 = [D2.TARSIA[i] for i in (0, 1, 2, 4, 6, 7, 8, 11)]
EINW8 = [(b, e) for b, e in D2.EINWAND_DOMINO if b['de'] not in ('Einwand', 'Vorwand', 'Personaleinwand')][:8]

SPIELE = [
    dict(datei='LF_03/LF3_M02_Spiel_Kassen-Rallye_Wechselgeld.html', titel='Kassen-Rallye „Ich habe … wer hat …?“ – Wechselgeld', ico='💶', acc='#1f7a6d', acc2='#165a50',
         sub='Loop für die ganze Klasse: Wechselgeld im Kopf oder auf Papier rechnen, bis START wieder dran ist.', chips=['LF 3', 'Modul 2', 'Spiel'],
         langs=L2, js=B2.JS_LOOP2, printopts='',
         lk=box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([('2 min', 'Hochzählen üben', 'Preis 7,35 € – gegeben 10 €: „7,35 – 7,40 – 7,50 – 8 – 10: zurück 0,05 + 0,10 + 0,50 + 2,00 = 2,65 €“'),
                                                       ('10 min', 'Loop', '16 Karten verteilen. Ohne Taschenrechner! Zeit stoppen – zweite Runde schneller?'),
                                                       ('3 min', 'Sicherung', 'Kassen-Regel: Geldschein liegen lassen, bis das Wechselgeld gezählt ist.')])) +
            box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Leichter:</b> Spielgeld zum Abzählen bereitlegen.</li></ul>') + VERTIEFUNG,
         data=dict(regeln=D.KASSE_REGELN, karten=kasse_karten(), ui=dict(habe=D.KASSE_UI['habe']))),
    dict(datei='LF_09/LF9_M04_Spiel_Kalkulations-Treppe.html', titel='Kalkulations-Treppe „Vom Bezugspreis zum Ladenpreis“', ico='🪜', acc='#7a3fb0', acc2='#5d2e88',
         sub='Vorwärtskalkulation Stufe für Stufe – jede Aufgabe mit neuen Zahlen, sofortige Rückmeldung.', chips=['LF 9', 'Modul 4', 'Spiel'],
         langs=L2, js=JS_KALK, printopts=PO_ANZ(6, 'Aufgaben'),
         lk=box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([('3 min', 'Treppe an die Tafel', 'Bezugspreis + HK = Selbstkosten + Gewinn = Netto-VK + USt = Brutto-VK. Merke: nie Prozente addieren!'),
                                                       ('12 min', 'Üben', 'Allein oder zu zweit am Handy: jede Aufgabe hat neue Zahlen. Oder Arbeitsblatt drucken (Anzahl wählbar, Lösungen auf Blatt 2).'),
                                                       ('5 min', 'Kontrolle mit Faktoren', 'Knopf „Lösungsweg“: Bezugspreis · 1,HK · 1,G · 1,19 – kleine Rundungsabweichung besprechen.')])) +
            box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Stark:</b> Rückwärts rechnen – vom Bruttoverkaufspreis zum Bezugspreis.</li><li>Passt zum Leporello „Kalkulation“ (gleiches Modul).</li></ul>'),
         data=dict(regeln=D.KALK_REGELN, stufen=D.KALK_STUFEN, waren=[[w, u] for w, u in D.KALK_WAREN], kui=D.KALK_UI)),
    dict(datei='PRUEF/Wahr-oder-falsch.html', titel='Wahr oder falsch? – Prüfungswiederholung', ico='⚖️', acc='#e08a00', acc2='#b36e00',
         sub='16 Behauptungen aus Verkauf, Warenwirtschaft und WiSo – Klasse stellt sich auf WAHR oder FALSCH.', chips=['Prüfung', 'LF 1–10 + WiSo', 'Spiel'],
         langs=L6, js=JS_WF, printopts='',
         lk=box('⚠️ Hinweis', '<p>Alle Behauptungen sind <b>selbst formuliert</b> (Lehrbuchwissen) – keine originalen IHK-Prüfungsfragen.</p>') +
            box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([('1 min', 'Raum teilen', 'Die zwei Schilder (Druck) an gegenüberliegende Wände hängen.'),
                                                      ('12 min', 'Spielen', 'Behauptung am Beamer zeigen. Alle stellen sich auf eine Seite. Eine Person begründet, dann aufdecken.'),
                                                      ('2 min', 'Sicherung', 'Welche Behauptung war am schwierigsten? Ins Heft schreiben.')])) +
            box('🎚️ Differenzierung', '<ul>' + DAZ6 + '<li><b>Stark:</b> Zu jeder falschen Behauptung die richtige Aussage formulieren.</li><li>Gedruckte Karten: Lösung steht klein und kopfüber in der Ecke – gut für Partnerarbeit.</li></ul>'),
         data=dict(regeln=D.WF_REGELN, wui=D.WF_UI, karten=[dict(w=w, s=s, e=e) for w, s, e in D.WF])),
    dict(datei='LF_04/LF4_M08_Spiel_Regal-Detektiv.html', titel='Regal-Detektiv – finde die 8 Fehler', ico='🔍', acc='#b5651d', acc2='#8a4c15',
         sub='Suchbild: Was stimmt an diesem Regal nicht? Regalzonen, Preisauszeichnung, Sicherheit, MHD.', chips=['LF 4', 'Modul 8', 'Spiel'],
         langs=L6, js=JS_REGAL, printopts='',
         lk=box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([('8 min', 'Suchen', 'Zu zweit am Handy/Tablet oder als Arbeitsblatt. Zu jedem Fehler aufschreiben: Was mache ich?'),
                                                       ('7 min', 'Besprechen', 'Am Beamer gemeinsam auflösen. Merksatz: Schweres nach unten, jede Ware mit Preis und Grundpreis, Gänge frei.')])) +
            box('🎚️ Differenzierung', '<ul>' + DAZ6 + '<li><b>Stark:</b> Im eigenen Betrieb ein Regal fotografieren und Verbesserungen notieren (Foto-Memory!).</li></ul>') +
            box('✅ Lösung', '<ol>' + ''.join('<li><b>%s</b> – %s</li>' % (esc(t['de']), esc(e['de'])) for x, y, r, t, e in D.REGAL_FEHLER) + '</ol>'),
         data=dict(regeln=D.REGAL_REGELN, svg=regal_svg(), zonen=D.REGAL_UI['zonen'], rui=D.REGAL_UI,
                   fehler=[dict(x=h[0], y=h[1], r=h[2], t=f[3], e=f[4]) for h, f in zip(REGAL_HOT, D.REGAL_FEHLER)])),
    dict(datei='LF_02/LF2_M11_Spiel_Wuerfel-Verkaufsgespraech.html', titel='Würfel-Verkaufsgespräch', ico='🎲', acc='#c0392b', acc2='#962d22',
         sub='Drei Würfel: Kundentyp, Ware, Einwand – und los geht das Rollenspiel. Mit Faltwürfeln zum Basteln.', chips=['LF 2', 'Modul 11', 'Spiel + Basteln'],
         langs=L2, js=JS_WUERFEL, printopts='',
         lk=box('⏱️ Ablauf (ca. 30 Minuten)', ablauf([('5 min', 'Würfel basteln', 'Drei Netze ausschneiden, falten, kleben (oder digital würfeln).'),
                                                       ('20 min', 'Rollenspiele', 'Zweierteams würfeln und spielen 3 Minuten (Timer). Die Klasse beobachtet: Welche Methode gegen den Einwand?'),
                                                       ('5 min', 'Feedback', 'Was hat gut geklappt? Ein Satz pro Team an die Tafel.')])) +
            box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Leichter:</b> Mit dem Domino „Einwände“ (M 11) vorher die Methoden wiederholen.</li><li><b>Stark:</b> Ohne Spickzettel spielen.</li></ul>'),
         data=dict(regeln=D.WUERFEL_REGELN, wuerfel=D.WUERFEL)),
    dict(datei='LF_03/LF3_M01_Spiel_Bon-Detektiv.html', titel='Bon-Detektiv – welche Zeile ist falsch?', ico='🧾', acc='#2c5aa0', acc2='#20437a',
         sub='6 Kassenbons nachrechnen: Summe, Rückgeld, Menge × Preis, Rabatt, Steuersatz. Ein Bon ist richtig!', chips=['LF 3', 'Modul 1', 'Spiel'],
         langs=L2, js=JS_BON, printopts='',
         lk=box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([('10 min', 'Prüfen', 'Zu zweit, mit Taschenrechner. Digital: falsche Zeile antippen. Papier: falsche Zeile markieren und richtig daneben schreiben.'),
                                                       ('5 min', 'Sicherung', 'Welche Fehler passieren an der Kasse wirklich? Wie verhindere ich sie?')])) +
            box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Stark:</b> Einen eigenen Fehler-Bon für die Klasse schreiben.</li></ul>'),
         data=dict(regeln=D.BON_REGELN, bui=D.BON_UI, bons=[dict(z=z, f=f, e=e) for z, f, e in D.BONS])),
    dict(datei='FACH/Fachlager_Palette_packen.html', titel='Palette packen – Lager-Tetris', ico='📦', acc='#8a5a2b', acc2='#6a4420',
         sub='Kartons optimal auf eine Europalette legen und ausrechnen, wie viele auf die ganze Palette passen.', chips=['Fachlageristen', 'Mathe', 'Spiel'],
         langs=D.L7, js=JS_PAL, printopts='',
         lk=box('⏱️ Ablauf (ca. 30 Minuten)', ablauf([('5 min', 'Einstieg', 'Europalette zeigen: 120 × 80 cm, 15 cm hoch, mit Ware max. ca. 1,80 m.'),
                                                       ('15 min', 'Packen', 'Digital oder mit den Papierkartons (gleicher Maßstab, ausschneiden) auf den Palettenplänen.'),
                                                       ('10 min', 'Rechnen', 'Lagen = (180 − 15) : Kartonhöhe, abrunden. Gesamt = pro Lage · Lagen. Flächen vergleichen: Palette 9600 cm².')])) +
            box('🎚️ Differenzierung', '<ul><li><b>Stark:</b> Wie viel Fläche bleibt bei Karton D frei? Warum passt kein fünfter?</li><li><b>Sprachen:</b> Regeln in 7 Sprachen, Aufgaben auf Deutsch.</li></ul>'),
         data=dict(regeln=D.PAL_REGELN, kartons=[dict(n=n, l=l, b=b, h=h, ziel=z) for n, l, b, h, z in D.PAL_KARTONS])),
    dict(datei='SPIELE/Kreuzwortraetsel-Generator.html', titel='Kreuzworträtsel-Generator', ico='✏️', acc='#1f7a6d', acc2='#165a50',
         sub='Wörter und Hinweise eintragen – das Rätsel ordnet sich selbst an. Drucken mit Lösung.', chips=['alle Lernfelder', 'Werkzeug'],
         langs=[], js=JS_KREUZ, printopts='',
         lk=box('🛠️ Wozu?', '<p>Für Verkürzer: Ein Rätsel zum aktuellen Modul bauen und der Klasse geben. Für die Lehrkraft: schnelle Wiederholung oder Vertretungsstunde.</p><p>Eingaben bleiben nur in diesem Browser gespeichert.</p>'),
         data=dict(regeln=DE('Eine Zeile pro Wort: Lösungswort | Hinweis.', 'Das Programm sucht Kreuzungen – Wörter, die nicht passen, werden angezeigt.', 'Drucken: Rätsel und Lösung auf getrennten Seiten.'))),
    dict(datei='SPIELE/Faltwuerfel-Werkstatt.html', titel='Faltwürfel-Werkstatt', ico='🎲', acc='#2c5aa0', acc2='#20437a',
         sub='Sechs Seiten beschriften – Würfelnetz mit Klebelaschen drucken. Vorlagen: Kundentypen, Zahlungsarten, Azubi-Rechte, Fragearten.', chips=['alle Lernfelder', 'Basteln'],
         langs=[], js=JS_FALTW, printopts='',
         lk=box('💡 Ideen', '<ul><li>Kundentypen-Würfel (LF 10 M 7) – würfeln und den Kundentyp spielen.</li><li>Zahlungsarten (LF 3 M 4) – Vor- und Nachteile nennen.</li><li>Rechte und Pflichten (WiSo) – Beispiel aus dem Betrieb erzählen.</li><li>Zwei Würfel kombinieren: z. B. Frageart × Ware.</li></ul>'),
         data=dict(regeln=DE('Seiten beschriften oder Vorlage laden.', 'Drucken: 2 Würfel pro Seite – ausschneiden, an allen Linien knicken, Laschen kleben.', 'Würfeln, Seite vorlesen, Aufgabe lösen.'))),
    dict(datei='LF_02/LF2_M06_Bastel_Drehscheibe_Fragearten.html', titel='Drehscheibe „Fragearten“', ico='🎡', acc='#2c5aa0', acc2='#20437a',
         sub='Bastelbogen: Begriff am Pfeil – Antwort im Fenster. Zum Selbstlernen und Abfragen.', chips=['LF 2', 'Modul 6', 'Basteln'],
         langs=L2, js=JS_DREH, printopts='',
         lk=lk_bastel('Bogen (Querformat), Schere, Musterklammer (oder Druckknopf / Pinnnadel + Korken).', [('10 min', 'Basteln', 'Scheiben ausschneiden, Fenster herausschneiden, Mitte lochen, verbinden.'), ('10 min', 'Partnerabfrage', 'A dreht, B nennt das Beispiel, A prüft im Fenster. Dann tauschen.')], DAZ2) + VERTIEFUNG,
         data=dict(regeln=dreh_regeln(), **{k: v for k, v in drehdaten(FRAGE8, 'Fragearten').items() if k != 'titel'})),
    dict(datei='LF_02/LF2_M11_Bastel_Drehscheibe_Einwaende.html', titel='Drehscheibe „Einwände behandeln“', ico='🎡', acc='#b5651d', acc2='#8a4c15',
         sub='Bastelbogen: Einwandart oder Methode am Pfeil – passender Satz im Fenster.', chips=['LF 2', 'Modul 11', 'Basteln'],
         langs=L2, js=JS_DREH, printopts='',
         lk=lk_bastel('Bogen (Querformat), Schere, Musterklammer.', [('10 min', 'Basteln', 'Scheiben ausschneiden und verbinden.'), ('10 min', 'Üben', 'Zu jeder Methode einen eigenen Satz für eine andere Ware sagen, dann im Fenster vergleichen.')], DAZ2),
         data=dict(regeln=dreh_regeln(), paare=[dict(a=a, b=b) for a, b in EINW8])),
    dict(datei='LF_10/LF10_M05_Bastel_Drehscheibe_Maengel.html', titel='Drehscheibe „Mängel und Rechte“', ico='🎡', acc='#c0392b', acc2='#962d22',
         sub='Bastelbogen: Mangelart oder Recht am Pfeil – Beispiel und Erklärung im Fenster.', chips=['LF 10', 'Modul 5', 'Basteln'],
         langs=L2, js=JS_DREH, printopts='',
         lk=lk_bastel('Bogen (Querformat), Schere, Musterklammer.', [('10 min', 'Basteln', 'Scheiben ausschneiden und verbinden.'), ('10 min', 'Fallbeispiele', 'Lehrkraft nennt einen Fall – alle drehen zur passenden Mangelart.')], DAZ2) + VERTIEFUNG,
         data=dict(regeln=dreh_regeln(), paare=[dict(a=a, b=b) for a, b in MANGEL8])),
    dict(datei='LF_02/LF2_M04_Bastel_Leporello_Verkaufsgespraech.html', titel='Leporello „Die 8 Phasen des Verkaufsgesprächs“', ico='📜', acc='#1f7a6d', acc2='#165a50',
         sub='Faltbuch: jede Phase mit Beispielsatz – unten Platz für den eigenen Satz.', chips=['LF 2', 'Modul 4–15', 'Basteln'],
         langs=L2, js=JS_LEPO, printopts='',
         lk=lk_bastel('Bogen (Querformat), Schere, Kleber.', [('10 min', 'Basteln', 'Zwei Streifen ausschneiden, zusammenkleben, im Zickzack falten.'), ('15 min', 'Eigene Sätze', 'In jedes Feld einen eigenen Satz für ein Produkt aus dem Betrieb schreiben. Partner liest vor.')], DAZ2 + '<li>Begleitet die Module 4–15 – nach jedem Modul ein Feld ergänzen.</li>'),
         data=dict(regeln=leporello_regeln(), notiz='Mein Satz:', panels=[dict(t=p, v=s) for p, s, m in D1.TREPPE])),
    dict(datei='LF_09/LF9_M04_Bastel_Leporello_Kalkulation.html', titel='Leporello „Vorwärtskalkulation“', ico='📜', acc='#7a3fb0', acc2='#5d2e88',
         sub='Faltbuch: Bezugspreis bis Bruttoverkaufspreis mit Rechenbeispiel – passt in jede Federmappe.', chips=['LF 9', 'Modul 4', 'Basteln'],
         langs=L2, js=JS_LEPO, printopts='',
         lk=lk_bastel('Bogen (Querformat), Schere, Kleber.', [('10 min', 'Basteln', 'Ausschneiden, kleben, falten.'), ('10 min', 'Eigenes Beispiel', 'Unten in jedes Feld eine eigene Rechnung mit einem anderen Produkt (z. B. Bezugspreis 50 €).')], DAZ2 + '<li>Passt zur Kalkulations-Treppe (digital, gleiches Modul).</li>'),
         data=dict(regeln=leporello_regeln(), notiz='Mein Beispiel:', panels=[dict(t=t, v={'de': v}, x=x) for t, v, x in D.LEPO_KALK])),
    dict(datei='LF_04/LF4_M09_Bastel_Klappkarten_Sortiment.html', titel='Klappkarten „Sortiment“ fürs Lapbook', ico='🗂️', acc='#7a3fb0', acc2='#5d2e88',
         sub='12 Klappkarten: vorne der Begriff, unter der Klappe die Erklärung und ein Beispiel aus dem Betrieb.', chips=['LF 4', 'Modul 9', 'Basteln'],
         langs=L6, js=JS_KLAPP, printopts='',
         lk=lk_bastel('Bogen, Schere, Kleber, Heft oder gefalteter Karton (Lapbook).', [('10 min', 'Basteln', 'Ausschneiden, mittig nach hinten falten, Rückseiten zusammenkleben, grauen Streifen einkleben.'), ('15 min', 'Beispiele', 'Zu jedem Begriff ein Beispiel aus dem eigenen Ausbildungsbetrieb notieren.')], DAZ6),
         data=dict(regeln=[{'de': 'Tippe auf eine Karte: vorne Begriff, hinten Erklärung.'}, {'de': 'Erst selbst erklären, dann aufklappen.'}],
                   karten=[dict(t=t, h=h) for t, h in D2.BINGO[:12]])),
    dict(datei='LF_02/LF2_M01_Bastel_Himmel-und-Hoelle.html', titel='Himmel und Hölle „Sag es kundenorientiert“', ico='🫳', acc='#e08a00', acc2='#b36e00',
         sub='Faltspiel: Farbe und Zahl wählen – unter der Klappe wartet eine Verkaufssituation.', chips=['LF 2', 'Modul 1', 'Basteln'],
         langs=L2, js=JS_HH, printopts='',
         lk=lk_bastel('Bogen (1 Seite), Schere. Wer die Faltung nicht kennt: Video oder Lehrkraft macht es einmal vor.', [('10 min', 'Falten', 'Nach Anleitung falten.'), ('15 min', 'Spielen', 'Zu zweit: Farbe buchstabieren, Zahl zählen, Aufgabe lösen – auf Deutsch!')], DAZ2 + '<li><b>Digital:</b> Farbe und Zahl am Beamer wählen.</li>'),
         data=dict(regeln=D.HH_REGELN, aufgaben=D.HH, farben=[dict(n=n, c=c) for n, c in D.HH_FARBEN])),
    dict(datei='LF_04/LF4_M05_Bastel_Mini-Laden.html', titel='Mini-Laden – Grundriss und Einrichtung', ico='🏬', acc='#1f7a6d', acc2='#165a50',
         sub='Laden im Maßstab 1 : 100 planen: Regale, Kasse, Umkleide und Laufweg legen – auf Papier, im Schuhkarton oder digital.', chips=['LF 4', 'Modul 5', 'Basteln'],
         langs=L6, js=JS_MINI, printopts='',
         lk=lk_bastel('Grundriss + Einrichtungsbogen (2 Seiten, Querformat), Schere, Kleber, optional Schuhkarton.', [('5 min', 'Auftrag', 'Modeladen 20 × 14 m planen.'), ('20 min', 'Einrichten', 'Teile legen, Laufweg mit Pfeilen. Digital: Teile ziehen, Doppeltippen dreht.'), ('10 min', 'Präsentieren', '1 Minute pro Gruppe: Welche Wegeführung? Wo ist der Faszinationspunkt?')], DAZ6 + '<li><b>Stark:</b> Zwei Varianten planen (Zwangsumlauf / Individualumlauf) und vergleichen.</li>'),
         data=dict(regeln=[{'de': 'Teile auf den Grundriss ziehen – Doppeltippen dreht ein Teil.'}, {'de': 'Laufweg planen und Aufgaben lösen.'}],
                   aufg=D.MINI_AUFGABEN, teile=[dict(t=t, w=w, d=d, n=n, c=c) for t, w, d, n, c in D.MINI_TEILE])),
    dict(datei='LF_04/LF4_M10_Bastel_Preisschild-Werkstatt.html', titel='Preisschild-Werkstatt', ico='🏷️', acc='#c0392b', acc2='#962d22',
         sub='Eigene Preisschilder mit Grundpreis gestalten und drucken – und Fehler auf falschen Etiketten finden.', chips=['LF 4', 'Modul 10', 'Basteln'],
         langs=L6, js=JS_PS, printopts='',
         lk=lk_bastel('Drucker, Schere – optional Preisschilder auf Karton kleben und im Klassenzimmer-„Laden“ benutzen.', [('15 min', 'Werkstatt', 'Jedes Team gestaltet 5 Preisschilder für Waren aus dem eigenen Betrieb und prüft den Grundpreis selbst nach.'), ('10 min', 'Fehler-Etiketten', 'Digital oder auf Papier: 6 Etiketten prüfen.')], DAZ6 + '<li>Grundpreis seit 2022 immer je 1 kg oder 1 l.</li>'),
         data=dict(regeln=D.PS_REGELN, pui=D.PS_UI, typen=D.PS_FEHLERTYP,
                   fehler=[dict(a=a, m=m, p=p, g=g, t=t, r={0: 'Richtig: 2,99 € : 1,5 l = 1,99 € je l.', 1: 'Seit 2022: Grundpreis je 1 kg → 7,99 € : 0,5 kg = 15,98 € je kg.', 2: 'Bei Ware nach Gewicht muss „1 kg = …“ dabeistehen.', 3: 'Füllmenge (z. B. 500 ml) muss angegeben sein.', 4: 'Grundpreis und Menge stimmen.'}[t]) for a, m, p, g, t in D.PS_FEHLER])),
    dict(datei='PRUEF/Lernkartei-Box.html', titel='Lernkartei-Box (5 Fächer)', ico='🗃️', acc='#e08a00', acc2='#b36e00',
         sub='Karten drucken, Schachtel falten – oder digital mit 5 Fächern üben. Gewusst: ein Fach weiter. Nicht gewusst: zurück in Fach 1.', chips=['Prüfung', 'alle Lernfelder', 'Basteln'],
         langs=L6, js=JS_KARTEI, printopts='<p><label>Kartensatz: <select id="pset" style="font:inherit">' + ''.join('<option value="%d">%s</option>' % (i, html.escape(s['n'])) for i, s in enumerate(sets_kartei())) + '</select></label> · beidseitig drucken (an der langen Kante wenden)</p>',
         lk=box('⚠️ Hinweis', '<p>Alle Karten sind selbst formuliert – keine originalen IHK-Prüfungsfragen.</p>') +
            lk_bastel('Karton oder dickes Papier, Schere, Kleber. Beidseitig drucken!', [('15 min', 'Basteln', 'Schachtel falten, Trennkarten 1–5 einstecken, Karten ausschneiden – alle Karten starten in Fach 1.'), ('täglich 5 min', 'Üben', 'Fach 1 jeden Tag, Fach 2 alle 2 Tage … Gewusst → ein Fach weiter, nicht gewusst → zurück in Fach 1.')], DAZ6 + '<li><b>Digital:</b> Fortschritt wird im Browser gespeichert (pro Gerät).</li>'),
         data=dict(regeln=[{'de': 'Kartensatz wählen. Frage lesen, Antwort überlegen, dann umdrehen.'}, {'de': 'Gewusst: Karte wandert ein Fach weiter. Nicht gewusst: zurück in Fach 1.'}, {'de': 'Ziel: alle Karten in Fach 5.'}],
                   sets=sets_kartei())),
]
for sp in SPIELE:
    sp['data'].setdefault('titel', sp['titel'])

if __name__ == '__main__':
    for sub in ('LF_03', 'LF_09'):
        os.makedirs(os.path.join(B.ROOT, 'materials', 'bastelboegen', sub), exist_ok=True)
    B.bauen(SPIELE)
