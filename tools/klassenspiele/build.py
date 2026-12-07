# -*- coding: utf-8 -*-
"""Baut die Klassenspiele für den Reiter Verkäufer:
     materials/klassenspiele/Fachbegriff-Tabu.html
     materials/klassenspiele/Begriffs-Domino_Kasse.html
     materials/klassenspiele/Reklamations-Karten.html
     materials/klassenspiele/Wer-bin-ich_WiSo.html
   Jede Datei: Spielen (Beamer/Handy) · Karten drucken · Für die Lehrkraft,
   Sprachwahl DE + ES PT RU (V26/1) · VI AR TR (V26/2) · UK.
   Aufruf: python3 tools/klassenspiele/build.py   (aus dem Repo-Ordner)"""
import json, os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
import daten as D

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'materials', 'klassenspiele')
os.makedirs(OUT, exist_ok=True)
esc = lambda s: html.escape(s, quote=False)

from vorlage import CSS, TPL, langs_js

# ---------------------------------------------------------------- Druck: ganze A4-Seiten, gemeinsame Schnittlinien
PRINT_CSS = r'''
.seite{width:19cm;break-after:page;page-break-after:always}
.seite:last-child{break-after:auto;page-break-after:auto}
.blatt-kopf{height:.7cm;font-size:9pt;color:#444;display:flex;justify-content:space-between;align-items:center;gap:8px}
.blatt-kopf .u{display:inline;margin:0 0 0 4px;font-size:1em}
.blatt{display:grid;width:19cm;height:26.6cm;border-top:1.2px dashed #555;border-left:1.2px dashed #555}
.blatt>.k{font-size:11pt;border-right:1.2px dashed #555;border-bottom:1.2px dashed #555;overflow:hidden;padding:.3cm .35cm;display:flex;flex-direction:column;justify-content:center;text-align:center;min-width:0;min-height:0}
.k .u{font-size:.82em;color:#333;margin-top:1px}
.k .u[dir=rtl]{text-align:inherit}
.k .ui{display:inline;font-weight:400}
.k .kk{display:flex;justify-content:space-between;gap:6px;font-size:.77em;color:#666;text-align:left;margin-bottom:auto}
.k .kk .ui{display:inline}
.k .pic{font-size:2.35em;line-height:1.1}
.k .pic.big{font-size:3.1em;margin-top:auto}
.k .term{font-size:1.72em;font-weight:800;line-height:1.1;hyphens:auto;overflow-wrap:anywhere}
.k .term.sm{font-size:1.23em;line-height:1.2}
.k .term+.u{font-size:1.09em}
.k .tx{font-size:1em;margin-top:6px;margin-bottom:auto}
.tabu-k .kt{display:flex;align-items:center;justify-content:center;gap:10px;margin:2px 0 auto;text-align:left}
.tabu-k .lfk{background:#1d2433;color:#fff;border-radius:99px;padding:0 7px}
.tabu-k .vb{border:2px solid #c0392b;border-radius:8px;padding:3px 6px 4px;background:#fdf0ef}
.tabu-k .vh{font-size:.86em;font-weight:800;color:#9b1c1c}
.tabu-k .vw{display:grid;grid-template-columns:1fr 1fr;gap:1px 8px;font-size:1em}
.tabu-k .vw b{color:#9b1c1c;text-decoration:line-through}
.tabu-k .vw .u{font-size:.82em;color:#5b2222}
.dom-k{flex-direction:row!important;padding:0!important}
.dom-k>div{display:flex;flex-direction:column;justify-content:center;padding:.2cm .3cm}
.dom-k .e{flex:1.55 1 0;min-width:0;border-right:2.5px dotted #888;font-size:1em;text-align:left}
.dom-k .b{flex:1 1 0;min-width:0;background:#fff7e0;align-items:center}
.dom-k .b .pic{font-size:1.8em}
.dom-k .bt{font-size:1.36em;font-weight:800;line-height:1.1;hyphens:auto;overflow-wrap:anywhere}
.dom-k .b .u{font-size:.9em}
.dom-k .e .u{font-size:.92em;margin-top:3px}
/* randlos: ganze A4-Seite, Schnittlinien = schwarze Fugen zwischen den Karten */
.seite.voll{width:210mm;height:296.5mm;overflow:hidden}
.blatt.voll{width:210mm;height:296.5mm;border:0;background:#000;gap:.7mm}
.blatt.voll>.k{border:0;background:#fff}
.blatt.voll .dom-k .e{padding-left:.65cm}
.blatt.voll .dom-k .b{padding-right:.65cm;background:#fff7e0}
.rk.ku{border-left:12px solid #2f6fb3!important}.rk.er{border-left:12px solid #d9822b!important}
.wer-k .knick{border-bottom:1.5px dotted #888;padding-bottom:4px;font-size:.82em;color:#666;margin-bottom:auto}
.wer-k .knick .ui{display:inline}
.wer-k .term{font-size:1.9em}
.wer-k .tx{color:#333;text-align:left}
@media print{#print{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
'''

PRINT_JS = r'''
/* optionale Übersetzung (Häkchen „Alle Texte übersetzen“); inl=1 → in der Zeile */
function PU(o,inl){if(!$('#pue')||!$('#pue').checked||lang==='de'||!o||!o[lang])return '';
 return (inl?' / ':'')+'<span class="u'+(inl?' ui':'')+'" lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>'+esc(o[lang])+'</span>';}
/* Karten auf ganze A4-Seiten verteilen: cols × rows, gemeinsame gestrichelte Schnittlinien */
function blaetter(K,cols,rows,titel,hinweis){const n=cols*rows,P=Math.ceil(K.length/n);let h='';
 for(let p=0;p<P;p++){const s=K.slice(p*n,p*n+n);while(s.length<n)s.push('<div class="k"></div>');
  h+='<div class="seite"><div class="blatt-kopf"><span>✂ '+esc(titel)+(P>1?' · Seite '+(p+1)+'/'+P:'')+'</span><span>✂ '+esc((hinweis||DATA.ui.schneiden).de)+PU(hinweis||DATA.ui.schneiden,1)+'</span></div>'
   +'<div class="blatt" style="grid-template-columns:repeat('+cols+',minmax(0,1fr));grid-template-rows:repeat('+rows+',minmax(0,1fr))">'+s.join('')+'</div></div>';}
 return h;}
/* Schrift verkleinern, falls ein Text nicht in die Karte passt */
function fitPrint(){const pr=$('#print');const old=pr.getAttribute('style')||'';
 pr.setAttribute('style','display:block;position:absolute;left:-10000px;top:0');
 pr.querySelectorAll('.blatt>.k, .dom-k>div').forEach(k=>{const b=parseFloat(getComputedStyle(k).fontSize);let f=100;while(k.scrollHeight>k.clientHeight+1&&f>60){f-=4;k.style.fontSize=(b*f/100)+'px';}});
 pr.setAttribute('style',old);}
/* Sprachwahl direkt beim Drucken */
function printLang(){const sel=$('#plang');if(!sel)return;sel.innerHTML=LANGS.map(l=>'<option value="'+l[0]+'"'+(l[0]===lang?' selected':'')+'>'+l[1]+(l[2]?' ('+l[2]+')':'')+'</option>').join('');
 sel.onchange=()=>{lang=sel.value;try{localStorage.setItem(KEY,lang)}catch(e){}langbar();render();};}
'''

PRINTOPTS = '''<div class="row" style="margin:8px 0 12px;gap:18px">
 <label>🌍 Sprache: <select id="plang" style="font:inherit;padding:4px 8px"></select></label>
 <label><input type="checkbox" id="pue"%s> %s</label></div>'''

# ---------------------------------------------------------------- Spiel-Logik (JS)
JS_TABU = r'''
const S={teams:[{n:'Team A',p:0},{n:'Team B',p:0}],cur:0,deck:shuffle(DATA.karten.map((_,i)=>i)),i:0,run:false,sh:false};
function card(){return DATA.karten[S.deck[S.i%S.deck.length]];}
function renderGame(){
 const c=card();
 $('#game').innerHTML=`
 <div class="score">${S.teams.map((t,k)=>`<div class="t ${k===S.cur?'cur':''}"><span>${t.n}</span><b>${t.p}</b></div>`).join('')}</div>
 <div class="row" style="margin-top:12px">
  <div class="timer" id="tm">1:00</div>
  <button class="btn" id="go" ${S.run?'disabled':''}>▶ Runde starten (60 s)</button>
  <span style="color:var(--mut)">dran: <b>${S.teams[S.cur].n}</b></span>
 </div>
 <div class="big" id="card">${S.run||S.sh?`
   <span class="tag">${esc(c.lf)}</span>
   <div style="font-size:2.6em">${c.ic}</div><div class="term" style="margin-top:8px">${esc(c.b.de)}</div>${U(c.b)}
   <div class="tabu">${c.v.map(w=>'<span>'+esc(w.de)+U(w)+'</span>').join('')}</div>`
  :`<div style="font-size:1.3em;color:var(--mut)">Karte verdeckt – nur die erklärende Person schaut hin.<br><br><button class="btn grey" id="peek">👁 Karte zeigen (ohne Zeit)</button></div>`}
 </div>
 <div class="row" style="justify-content:center">
  <button class="btn ok" id="ok" ${S.run?'':'disabled'}>✓ Erraten (+1)</button>
  <button class="btn bad" id="tb" ${S.run?'':'disabled'}>✗ Tabu-Wort gesagt</button>
  <button class="btn grey" id="sk" ${S.run||S.sh?'':'disabled'}>↷ Überspringen</button>
 </div>
 <div class="box" style="margin-top:16px"><h3>🧱 Satzanfänge (Wortgeländer)</h3><div class="help">${DATA.satz.map(s=>'<span>'+esc(s)+'</span>').join('')}</div></div>
 <div class="row"><button class="btn grey" id="rs">↺ Punkte zurücksetzen</button>
  <label>Team-Namen: <input id="n0" value="${esc(S.teams[0].n)}" size="10"> <input id="n1" value="${esc(S.teams[1].n)}" size="10"></label></div>`;
 const next=()=>{S.i++;S.sh=false;renderGame();};
 $('#go').onclick=()=>{S.run=true;S.sh=false;renderGame();startTimer(60,()=>{S.run=false;S.cur=1-S.cur;S.i++;renderGame();});};
 $('#ok').onclick=()=>{S.teams[S.cur].p++;next();};
 $('#tb').onclick=()=>{next();};
 $('#sk').onclick=()=>{next();};
 const pk=$('#peek');if(pk)pk.onclick=()=>{S.sh=true;renderGame();};
 $('#rs').onclick=()=>{S.teams.forEach(t=>t.p=0);renderGame();};
 $('#n0').onchange=e=>{S.teams[0].n=e.target.value||'Team A';renderGame();};
 $('#n1').onchange=e=>{S.teams[1].n=e.target.value||'Team B';renderGame();};
 showT();
}
function buildPrint(){
 const K=DATA.karten.map(c=>`<div class="k tabu-k"><div class="kk"><span class="lfk">${esc(c.lf)}</span><span>🚫 Fachbegriff-Tabu</span></div>
  <div class="kt"><span class="pic">${c.ic}</span><div><div class="term">${esc(c.b.de)}</div>${U(c.b)}</div></div>
  <div class="vb"><div class="vh">🚫 ${esc(DATA.ui.verboten.de)}${PU(DATA.ui.verboten,1)}</div>
  <div class="vw">${c.v.map(w=>'<div><b>'+esc(w.de)+'</b>'+PU(w)+'</div>').join('')}</div></div></div>`);
 $('#print').innerHTML=blaetter(K,2,4,'Fachbegriff-Tabu');fitPrint();
 $('#pinfo').textContent=DATA.karten.length+' Karten · 8 pro Seite';
}
'''

JS_DOMINO = r'''
/* Stein i = [Erklärung von Begriff i | Begriff i+1]  → Kette schließt sich zum Kreis */
const N=DATA.steine.length;
const S={chain:[],fehler:0,ue:false};
function stone(i,cls){const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
 return `<div class="stone ${cls||''}"><div class="e">${esc(a.e.de)}${S.ue?U(a.e):''}</div><div class="b">${b.ic} ${esc(b.b.de)}${U(b.b)}</div></div>`;}
function newGame(){S.chain=[Math.floor(Math.random()*N)];S.fehler=0;}
newGame();
function renderGame(){
 const last=S.chain[S.chain.length-1];const need=(last+1)%N;const fertig=S.chain.length===N;
 const rest=shuffle(DATA.steine.map((_,i)=>i).filter(i=>S.chain.indexOf(i)<0));
 $('#game').innerHTML=`
 <div class="row"><span class="tag">${S.chain.length} / ${N} Steine</span><span>Fehler: <b>${S.fehler}</b></span>
  <label style="margin-left:auto"><input type="checkbox" id="ue" ${S.ue?'checked':''}> Erklärungen übersetzen</label>
  <button class="btn grey" id="neu">↺ Neu starten</button></div>
 <div class="chain">${S.chain.map((i,k)=>stone(i,k===S.chain.length-1?'new':'')).join('')}</div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Kreis geschlossen!</b> Der letzte Begriff „${esc(DATA.steine[S.chain[0]].b.de)}“ passt zur Erklärung auf dem ersten Stein.<br>Fehler: ${S.fehler}</div>`:`
 <div class="box"><div>Welche Erklärung passt zu</div><div class="need">${DATA.steine[need].ic} ${esc(DATA.steine[need].b.de)}</div>${U(DATA.steine[need].b)}</div>
 <div class="opts">${rest.map(i=>`<button class="opt" data-i="${i}">${esc(DATA.steine[i].e.de)}${S.ue?U(DATA.steine[i].e):''}</button>`).join('')}</div>`}`;
 $('#ue').onchange=e=>{S.ue=e.target.checked;renderGame();};
 $('#neu').onclick=()=>{newGame();renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(i===need){S.chain.push(i);renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');document.querySelector('.tag+span b').textContent=S.fehler;}});
}
function buildPrint(){
 const order=shuffle(DATA.steine.map((_,i)=>i));
 const K=order.map(i=>{const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
  return `<div class="k dom-k"><div class="e">${esc(a.e.de)}${U(a.e)}</div><div class="b"><span class="pic">${b.ic}</span><div class="bt">${esc(b.b.de)}</div>${U(b.b)}</div></div>`;});
 $('#print').innerHTML='<div class="seite voll"><div class="blatt voll" style="grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr))">'+K.join('')+'</div></div>';fitPrint();
 $('#pinfo').textContent=N+' Steine (gemischt) · 1 volle Seite ohne Rand – an den schwarzen Linien ausschneiden';
}
'''

JS_REKLA = r'''
const S={k:null,e:null,hint:false};
function draw(){S.k=Math.floor(Math.random()*DATA.kunden.length);S.e=Math.floor(Math.random()*DATA.ereignisse.length);S.hint=false;}
function renderGame(){
 const k=S.k!=null?DATA.kunden[S.k]:null,e=S.e!=null?DATA.ereignisse[S.e]:null;
 $('#game').innerHTML=`
 <div class="row"><button class="btn" id="draw">🎴 Karten ziehen</button>
  <div class="timer" id="tm">3:00</div><button class="btn grey" id="go" ${k?'':'disabled'}>▶ 3 Minuten</button></div>
 ${k?`<div class="cards2" style="margin-top:14px">
  <div class="kcard k"><div class="lbl">Kundenkarte</div><div class="ic">${k.ic}</div><h4>${esc(k.n.de)}</h4>${U(k.n)}<p>${esc(k.t.de)}${U(k.t)}</p></div>
  <div class="kcard e"><div class="lbl">Ereigniskarte</div><div class="ic">${e.ic}</div><h4 style="font-size:1.2em">${esc(e.t.de)}</h4>${U(e.t)}</div>
 </div>
 <div class="row" style="margin-top:8px"><button class="btn grey" id="hb">💡 Lösungshinweis ${S.hint?'ausblenden':'zeigen'}</button></div>
 ${S.hint?`<div class="hint">${esc(e.h)}</div>`:''}`:`<div class="big" style="color:var(--mut)">Klicke auf „Karten ziehen“.</div>`}
 <div class="cards2" style="margin-top:14px">
  <div class="box phr"><h3>🗣️ Sätze für den Verkäufer</h3><ul>${DATA.saetze.map(s=>'<li>'+B(s)+'</li>').join('')}</ul></div>
  <div class="box check"><h3>👀 Checkliste für die Beobachter</h3>${DATA.check.map(c=>'<label><input type="checkbox"><span>'+B(c)+'</span></label>').join('')}</div>
 </div>`;
 $('#draw').onclick=()=>{stopTimer();draw();renderGame();};
 $('#go').onclick=()=>startTimer(180);
 showT();
 const hb=$('#hb');if(hb)hb.onclick=()=>{S.hint=!S.hint;stopTimer();renderGame();};
}
function buildPrint(){
 const KU=DATA.kunden.map(k=>`<div class="k rk ku"><div class="kk"><span>👤 ${esc(DATA.ui.kunde.de)}${PU(DATA.ui.kunde,1)}</span><span>🎭 Reklamation</span></div>
  <div class="pic big">${k.ic}</div><div class="term">${esc(k.n.de)}</div>${U(k.n)}<div class="tx">${esc(k.t.de)}${PU(k.t)}</div></div>`);
 const ER=DATA.ereignisse.map(e=>`<div class="k rk er"><div class="kk"><span>⚡ ${esc(DATA.ui.ereignis.de)}${PU(DATA.ui.ereignis,1)}</span><span>🎭 Reklamation</span></div>
  <div class="pic big">${e.ic}</div><div class="term sm">${esc(e.t.de)}</div>${U(e.t)}</div>`);
 let h=blaetter(KU,2,3,'Reklamations-Karten · Kundenkarten')+blaetter(ER,2,4,'Reklamations-Karten · Ereigniskarten');
 h+='<div class="seite psheet"><h2>🗣️ '+esc(DATA.ui.saetze.de)+PU(DATA.ui.saetze,1)+'</h2><ol>'+DATA.saetze.map(s=>'<li style="margin:6px 0">'+B(s)+'</li>').join('')+'</ol><h2>👀 '+esc(DATA.ui.check.de)+PU(DATA.ui.check,1)+'</h2><ul style="list-style:none;padding:0">'+DATA.check.map(c=>'<li style="margin:8px 0">☐ '+B(c)+'</li>').join('')+'</ul></div>';
 $('#print').innerHTML=h;fitPrint();$('#pinfo').textContent=DATA.kunden.length+' Kundenkarten (1 Seite) · '+DATA.ereignisse.length+' Ereigniskarten (1 Seite) · Satz- und Checkliste';
}
'''

JS_WER = r'''
const S={deck:shuffle(DATA.rollen.map((_,i)=>i)),i:0,ok:0,sk:0,show:false,solved:null};
function renderGame(){
 $('#game').innerHTML=`
 <div class="row"><button class="btn" id="go">📱 Rolle ziehen (Handy an die Stirn)</button>
  <span class="tag">erraten: ${S.ok}</span><span class="tag" style="background:#8a93a3">übersprungen: ${S.sk}</span></div>
 ${S.solved!=null?`<div class="big"><div style="font-size:2.2em">${DATA.rollen[S.solved].ic}</div><div class="term" style="font-size:1.9em">${esc(DATA.rollen[S.solved].n.de)}</div>${U(DATA.rollen[S.solved].n)}
  <p style="font-size:1.15em">${esc(DATA.rollen[S.solved].h.de)}${U(DATA.rollen[S.solved].h)}</p></div>`:''}
 <div class="box"><h3>❓ Fragen-Hilfe für die ratende Person</h3><ol>${DATA.fragen.map(f=>'<li style="margin:5px 0">'+B(f)+'</li>').join('')}</ol></div>
 <div class="box"><h3>🗂️ Alle Rollen im Spiel</h3><div class="help">${DATA.rollen.map(r=>'<span>'+r.ic+' '+esc(r.n.de)+'</span>').join('')}</div></div>
 ${S.show?over():''}`;
 $('#go').onclick=()=>{S.show=true;renderGame();};
 if(S.show){
  $('#ja').onclick=()=>{S.ok++;S.solved=cur();S.i++;S.show=false;renderGame();};
  $('#nein').onclick=()=>{S.sk++;S.solved=cur();S.i++;S.show=false;renderGame();};
  $('#zu').onclick=()=>{S.show=false;renderGame();};
 }
}
function cur(){return S.deck[S.i%S.deck.length];}
function over(){const r=DATA.rollen[cur()];
 return `<div class="over"><div class="ic">${r.ic}</div><div class="term">${esc(r.n.de)}</div>${U(r.n)}
  <p style="font-size:1.2em;max-width:700px;opacity:.9">Tipp für die anderen: ${esc(r.h.de)}</p>
  <div class="row"><button class="btn ok" id="ja">✓ Erraten</button><button class="btn" id="nein">↷ Aufgeben</button><button class="btn" id="zu">✕</button></div></div>`;}
function buildPrint(){
 const K=DATA.rollen.map(r=>`<div class="k wer-k"><div class="knick">▲ ${esc(DATA.ui.stirn.de)}${PU(DATA.ui.stirn,1)} ▲</div>
  <div class="pic big">${r.ic}</div><div class="term">${esc(r.n.de)}</div>${U(r.n)}
  <div class="tx">💡 <b>${esc(DATA.ui.tipp.de)}:</b> ${esc(r.h.de)}${PU(r.h)}</div></div>`);
 $('#print').innerHTML=blaetter(K,2,3,'Wer bin ich? · Stirnkarten')
  +'<div class="seite psheet"><h2>❓ '+esc(DATA.ui.fragen.de)+PU(DATA.ui.fragen,1)+'</h2><ol>'+DATA.fragen.map(f=>'<li style="margin:8px 0">'+B(f)+'</li>').join('')+'</ol></div>';
 fitPrint();$('#pinfo').textContent=DATA.rollen.length+' Stirnkarten (2 Seiten) + Fragen-Hilfe';
}
'''

# ---------------------------------------------------------------- Lehrkraft-Seiten
def lk_box(titel, inhalt):
    return '<div class="box"><h3>%s</h3>%s</div>' % (titel, inhalt)

LK_TABU = lk_box('⏱️ Ablauf (ca. 20 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>3 min</td><td>Regeln, Teams bilden</td><td>2 Teams. Die Satzanfänge an die Tafel – sie sind das Wortgeländer.</td></tr>
<tr><td>12 min</td><td>Spielrunden à 60 s</td><td>Erklärende Person steht mit dem Rücken zur Tafel oder nutzt das Handy. Teams wechseln automatisch nach Ablauf der Zeit.</td></tr>
<tr><td>5 min</td><td>Sicherung</td><td>Drei schwierige Begriffe gemeinsam als Satz an die Tafel: „Ein … ist …, wenn …“.</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>Einstieg / DaZ:</b> Sprache wählen – die Übersetzung steht klein unter dem Begriff. Die erklärende Person darf die Übersetzung lesen, muss aber auf Deutsch erklären.</li>
<li><b>Stark / Verkürzer:</b> ohne Übersetzung und zusätzlich mit der Regel „kein Satz unter 6 Wörtern“ oder Fachbegriff mit Beispiel aus dem eigenen Betrieb erklären.</li>
<li><b>Ruhige Variante:</b> Zweierteams ziehen gedruckte Karten am Tisch.</li></ul>''') + \
 lk_box('📚 Begriffe in diesem Satz', '<p>' + ' · '.join('%s (%s)' % (esc(b['de']), lf) for b, v, lf in D.TABU) + '</p>')

LK_DOMINO = lk_box('⏱️ Ablauf (ca. 15–20 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>2 min</td><td>Steine austeilen</td><td>Gedruckt: ein Satz pro Gruppe (3–4 Personen), oder digital am Beamer gemeinsam.</td></tr>
<tr><td>10 min</td><td>Kette legen</td><td>Jede Erklärung wird vorgelesen, bevor der Stein liegt (Sprechanlass!).</td></tr>
<tr><td>5 min</td><td>Kontrolle</td><td>Die Kette ist richtig, wenn sie sich zum Kreis schließt. Gruppen lesen sich die Kette gegenseitig vor.</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>Zweisprachig:</b> Begriffe stehen immer mit Übersetzung. Beim Druck sind auch die Erklärungen übersetzt, sobald eine Sprache gewählt ist.</li>
<li><b>Stark / Verkürzer:</b> Nach dem Legen zu drei Begriffen einen Kundendialog an der Kasse schreiben.</li>
<li><b>Wettbewerb:</b> Welche Gruppe schließt den Kreis zuerst mit den wenigsten Fehlern?</li></ul>''') + \
 lk_box('✅ Lösung (Kette)', '<ol>' + ''.join('<li><b>%s</b> – %s</li>' % (esc(b['de']), esc(e['de'])) for b, e in D.DOMINO) + '</ol>')

LK_REKLA = lk_box('⏱️ Ablauf (ca. 30 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>5 min</td><td>Sätze üben</td><td>Die Sätze für den Verkäufer laut im Chor sprechen, in der eigenen Sprache nachlesen.</td></tr>
<tr><td>3 × 7 min</td><td>Rollenspiel-Runden</td><td>Dreiergruppen: Kunde, Verkäufer, Beobachter. Karten ziehen, 3 min spielen, 2 min Feedback mit der Checkliste, Rollen tauschen.</td></tr>
<tr><td>5 min</td><td>Auswertung</td><td>Ein Paar spielt vor. Klasse klärt mit dem Lösungshinweis: Mangel – ja oder nein? Welches Recht hat der Kunde?</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>DaZ:</b> Satzliste in der eigenen Sprache neben sich legen; zuerst die Kundin „mit wenig Deutsch“ spielen lassen.</li>
<li><b>Stark / Verkürzer:</b> „Der Besserwisser“ + Gewährleistungsfall (Schuhe, Pullover) – Rechtslage korrekt erklären (§ 437, § 477 BGB).</li></ul>''') + \
 lk_box('💡 Lösungshinweise zu den Ereigniskarten', '<table><tr><th>Ereignis</th><th>Hinweis</th></tr>' + ''.join('<tr><td>%s %s</td><td>%s</td></tr>' % (ic, esc(t['de']), esc(h)) for t, h, ic in D.EREIGNISSE) + '</table>')

LK_WER = lk_box('⏱️ Ablauf (ca. 15–20 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>3 min</td><td>Fragen-Hilfe besprechen</td><td>Die Fragen gemeinsam lesen. Wichtig: nur Ja/Nein-Fragen.</td></tr>
<tr><td>12 min</td><td>Spiel in Kleingruppen</td><td>Handy an die Stirn (Knopf „Rolle ziehen“) oder gedruckte Stirnkarten (oben knicken, mit Klammer oder Stirnband). Die anderen dürfen den Tipp vorlesen, wenn es nach 10 Fragen nicht klappt.</td></tr>
<tr><td>5 min</td><td>Sicherung</td><td>Tafelbild: Wer gehört <i>in</i> den Betrieb (Azubi, Ausbilder, Betriebsrat, JAV) – wer steht <i>außerhalb</i> (IHK, Berufsschule, Gewerkschaft, Arbeitgeberverband, Ämter, Gericht)?</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>DaZ:</b> Die Fragen-Hilfe in der eigenen Sprache nutzen; Rollen vorher als Liste an der Tafel.</li>
<li><b>Stark / Verkürzer:</b> Nach dem Erraten in einem Satz erklären, welches Gesetz zur Rolle passt (BBiG, BetrVG, JArbSchG, Tarifvertragsgesetz).</li></ul>''')


# ---------------------------------------------------------------- Seiten bauen
def regeln(lst):
    return lst


SPIELE = [
    dict(datei='Fachbegriff-Tabu.html', titel='Fachbegriff-Tabu', ico='🚫', acc='#c0392b', acc2='#962d22',
         sub='Fachbegriffe erklären, ohne die verbotenen Wörter zu sagen – Sprachförderung für alle Lernfelder.',
         chips=['Alle LF', 'Sprachförderung', '16 Karten'], js=JS_TABU, lk=LK_TABU, printopts=PRINTOPTS % ('', 'Verbotene Wörter und alle weiteren Texte übersetzen (leichtere Fassung)'),
         data=dict(regeln=D.TABU_REGELN, satz=D.SATZANFAENGE,
                   karten=[dict(b=b, v=[D.WOERTER[w] for w in v], lf=lf, ic=D.TABU_IC[b['de']]) for b, v, lf in D.TABU])),
    dict(datei='Begriffs-Domino_Kasse.html', titel='Begriffs-Domino „Rund um die Kasse“', ico='🁫', acc='#1f7a6d', acc2='#165a50',
         sub='Begriff passt an Erklärung – zweisprachig. Die Kette schließt sich zum Kreis.',
         chips=['LF 3', 'Wiederholung', 'DaZ', '12 Steine'], js=JS_DOMINO, lk=LK_DOMINO,
         printopts='<div class="row" style="margin:8px 0 12px"><label>🌍 Sprache: <select id="plang" style="font:inherit;padding:4px 8px"></select></label></div><p style="color:var(--mut)">Begriffe <b>und</b> Erklärungen werden in der gewählten Sprache mitgedruckt. Die Seite wird randlos gedruckt (im Druckdialog ggf. „Ränder: keine“ wählen).</p>', css='@media print{@page{size:A4;margin:0}}',
         data=dict(regeln=D.DOMINO_REGELN, steine=[dict(b=b, e=e, ic=D.DOMINO_IC[b['de']]) for b, e in D.DOMINO])),
    dict(datei='Reklamations-Karten.html', titel='Reklamations-Karten', ico='🎭', acc='#7a3fb0', acc2='#5d2e88',
         sub='Kunden- und Ereigniskarte ziehen und das Reklamationsgespräch spielen.',
         chips=['LF 10', 'LF 2', 'Rollenspiel', '6 + 8 Karten'], js=JS_REKLA, lk=LK_REKLA, printopts=PRINTOPTS % ('', 'Kundenbeschreibungen und alle weiteren Texte übersetzen (leichtere Fassung)'),
         data=dict(regeln=D.REKLA_REGELN, saetze=D.SAETZE, check=D.CHECKLISTE,
                   kunden=[dict(n=n, t=t, ic=ic) for n, t, ic in D.KUNDEN],
                   ereignisse=[dict(t=t, h=h, ic=ic) for t, h, ic in D.EREIGNISSE])),
    dict(datei='Wer-bin-ich_WiSo.html', titel='Wer bin ich? – Rollen in der Ausbildung', ico='🤔', acc='#2c5aa0', acc2='#20437a',
         sub='Stirnkarte mit Rolle (Ausbilder, Betriebsrat, IHK …) – mit Ja/Nein-Fragen erraten.',
         chips=['WiSo', 'Duales System', '12 Rollen'], js=JS_WER, lk=LK_WER, printopts=PRINTOPTS % ('', 'Tipps und alle weiteren Texte übersetzen (leichtere Fassung)'),
         data=dict(regeln=D.WER_REGELN, fragen=D.FRAGEN,
                   rollen=[dict(n=n, h=h, ic=ic) for n, h, ic in D.ROLLEN])),
]

for sp in SPIELE:
    sp['data']['ui'] = D.UI
    css = (CSS + PRINT_CSS + sp.get('css', '')).replace('__ACC__', sp['acc']).replace('__ACC2__', sp['acc2'])
    out = (TPL.replace('__CSS__', css).replace('__TITLE__', esc(sp['titel'])).replace('__ICO__', sp['ico'])
           .replace('__SUB__', esc(sp['sub'])).replace('__CHIPS__', ''.join('<span class="chip">%s</span>' % esc(c) for c in sp['chips']))
           .replace('__PRINTOPTS__', sp['printopts']).replace('__LK__', sp['lk']).replace('__GAME__', sp['datei'])
           .replace('__JS__', PRINT_JS + sp['js'] + '\nconst _r0=renderGame;renderGame=function(){_r0();printLang();};').replace('__LANGS__', langs_js(D.L)).replace('__DATA__', json.dumps(sp['data'], ensure_ascii=False)))
    assert '__' not in out.replace('__tzBar', ''), [x for x in ['__CSS__', '__JS__', '__DATA__'] if x in out]
    open(os.path.join(OUT, sp['datei']), 'w', encoding='utf-8').write(out)
    print('gebaut:', sp['datei'], len(out) // 1024, 'KB')
