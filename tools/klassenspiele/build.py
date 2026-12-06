# -*- coding: utf-8 -*-
"""Baut die Klassenspiele für den Reiter Verkäufer:
     materials/klassenspiele/Fachbegriff-Tabu.html
     materials/klassenspiele/Begriffs-Domino_Kasse.html
     materials/klassenspiele/Reklamations-Karten.html
     materials/klassenspiele/Wer-bin-ich_WiSo.html
   Jede Datei: Spielen (Beamer/Handy) · Karten drucken · Für die Lehrkraft,
   Sprachwahl DE + ES PT RU TI (V26/1) · VI AR TR (V26/2) · UK.
   Aufruf: python3 tools/klassenspiele/build.py   (aus dem Repo-Ordner)"""
import json, os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
import daten as D

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'materials', 'klassenspiele')
os.makedirs(OUT, exist_ok=True)
esc = lambda s: html.escape(s, quote=False)

from vorlage import CSS, TPL, langs_js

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
   <div class="term" style="margin-top:8px">${esc(c.b.de)}</div>${U(c.b)}
   <div class="tabu">${c.v.map(w=>'<span>'+esc(w)+'</span>').join('')}</div>`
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
 $('#print').innerHTML='<div class="pcards">'+DATA.karten.map(c=>`<div class="pc"><div class="lf">Fachbegriff-Tabu · ${esc(c.lf)}</div>
  <div class="term">${esc(c.b.de)}</div>${U(c.b)}
  <div class="verb"><b>Verboten:</b> ${c.v.map(esc).join(' · ')}</div></div>`).join('')+'</div>';
 $('#pinfo').textContent=DATA.karten.length+' Karten · 8 pro Seite';
}
'''

JS_DOMINO = r'''
/* Stein i = [Erklärung von Begriff i | Begriff i+1]  → Kette schließt sich zum Kreis */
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
 <div class="row"><span class="tag">${S.chain.length} / ${N} Steine</span><span>Fehler: <b>${S.fehler}</b></span>
  <label style="margin-left:auto"><input type="checkbox" id="ue" ${S.ue?'checked':''}> Erklärungen übersetzen</label>
  <button class="btn grey" id="neu">↺ Neu starten</button></div>
 <div class="chain">${S.chain.map((i,k)=>stone(i,k===S.chain.length-1?'new':'')).join('')}</div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Kreis geschlossen!</b> Der letzte Begriff „${esc(DATA.steine[S.chain[0]].b.de)}“ passt zur Erklärung auf dem ersten Stein.<br>Fehler: ${S.fehler}</div>`:`
 <div class="box"><div>Welche Erklärung passt zu</div><div class="need">${esc(DATA.steine[need].b.de)}</div>${U(DATA.steine[need].b)}</div>
 <div class="opts">${rest.map(i=>`<button class="opt" data-i="${i}">${esc(DATA.steine[i].e.de)}${S.ue?U(DATA.steine[i].e):''}</button>`).join('')}</div>`}`;
 $('#ue').onchange=e=>{S.ue=e.target.checked;renderGame();};
 $('#neu').onclick=()=>{newGame();renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(i===need){S.chain.push(i);renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');document.querySelector('.tag+span b').textContent=S.fehler;}});
}
function buildPrint(){
 const ue=$('#pue')&&$('#pue').checked;
 const order=shuffle(DATA.steine.map((_,i)=>i));
 $('#print').innerHTML='<h3 style="margin:0 0 6px">Begriffs-Domino „Rund um die Kasse“ – ausschneiden und mischen</h3>'+order.map(i=>{const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
  return `<div class="pstone"><div class="e">${esc(a.e.de)}${ue?U(a.e):''}</div><div class="b">${esc(b.b.de)}${U(b.b)}</div></div>`;}).join('');
 $('#pinfo').textContent=N+' Steine (gemischt)';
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
 let h='<div class="pcards">'+DATA.kunden.map(k=>`<div class="pc k"><div class="lf">Reklamations-Karten · Kundenkarte</div><div style="font-size:26pt">${k.ic}</div><div class="term" style="font-size:18pt">${esc(k.n.de)}</div>${U(k.n)}<div class="verb">${esc(k.t.de)}${U(k.t)}</div></div>`).join('')+'</div>';
 h+='<div class="pcards pbreak">'+DATA.ereignisse.map(e=>`<div class="pc e"><div class="lf">Reklamations-Karten · Ereigniskarte</div><div style="font-size:26pt">${e.ic}</div><div class="term" style="font-size:15pt">${esc(e.t.de)}</div>${U(e.t)}</div>`).join('')+'</div>';
 h+='<div class="psheet pbreak"><h2>Sätze für den Verkäufer</h2><ol>'+DATA.saetze.map(s=>'<li style="margin:6px 0">'+B(s)+'</li>').join('')+'</ol><h2>Checkliste für die Beobachter</h2><ul style="list-style:none;padding:0">'+DATA.check.map(c=>'<li style="margin:8px 0">☐ '+B(c)+'</li>').join('')+'</ul></div>';
 $('#print').innerHTML=h;$('#pinfo').textContent=DATA.kunden.length+' Kundenkarten · '+DATA.ereignisse.length+' Ereigniskarten · Satz- und Checkliste';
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
 $('#print').innerHTML='<div class="pcards">'+DATA.rollen.map(r=>`<div class="pc"><div class="lf">Wer bin ich? · WiSo · Stirnkarte (oben knicken)</div><div style="font-size:28pt">${r.ic}</div>
  <div class="term" style="font-size:19pt">${esc(r.n.de)}</div>${U(r.n)}<div class="verb" style="font-size:10.5pt;color:#444">${esc(r.h.de)}${U(r.h)}</div></div>`).join('')+'</div>'
  +'<div class="psheet pbreak"><h2>Fragen-Hilfe</h2><ol>'+DATA.fragen.map(f=>'<li style="margin:8px 0">'+B(f)+'</li>').join('')+'</ol></div>';
 $('#pinfo').textContent=DATA.rollen.length+' Stirnkarten + Fragen-Hilfe';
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
<li><b>Zweisprachig:</b> Begriffe stehen immer mit Übersetzung. Für schwächere Lernende beim Druck „Erklärungen übersetzen“ anhaken.</li>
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
         chips=['Alle LF', 'Sprachförderung', '16 Karten'], js=JS_TABU, lk=LK_TABU, printopts='',
         data=dict(regeln=D.TABU_REGELN, satz=D.SATZANFAENGE,
                   karten=[dict(b=b, v=v, lf=lf) for b, v, lf in D.TABU])),
    dict(datei='Begriffs-Domino_Kasse.html', titel='Begriffs-Domino „Rund um die Kasse“', ico='🁫', acc='#1f7a6d', acc2='#165a50',
         sub='Begriff passt an Erklärung – zweisprachig. Die Kette schließt sich zum Kreis.',
         chips=['LF 3', 'Wiederholung', 'DaZ', '12 Steine'], js=JS_DOMINO, lk=LK_DOMINO,
         printopts='<p><label><input type="checkbox" id="pue"> Erklärungen auch übersetzen (leichtere Fassung)</label></p>',
         data=dict(regeln=D.DOMINO_REGELN, steine=[dict(b=b, e=e) for b, e in D.DOMINO])),
    dict(datei='Reklamations-Karten.html', titel='Reklamations-Karten', ico='🎭', acc='#7a3fb0', acc2='#5d2e88',
         sub='Kunden- und Ereigniskarte ziehen und das Reklamationsgespräch spielen.',
         chips=['LF 10', 'LF 2', 'Rollenspiel', '6 + 8 Karten'], js=JS_REKLA, lk=LK_REKLA, printopts='',
         data=dict(regeln=D.REKLA_REGELN, saetze=D.SAETZE, check=D.CHECKLISTE,
                   kunden=[dict(n=n, t=t, ic=ic) for n, t, ic in D.KUNDEN],
                   ereignisse=[dict(t=t, h=h, ic=ic) for t, h, ic in D.EREIGNISSE])),
    dict(datei='Wer-bin-ich_WiSo.html', titel='Wer bin ich? – Rollen in der Ausbildung', ico='🤔', acc='#2c5aa0', acc2='#20437a',
         sub='Stirnkarte mit Rolle (Ausbilder, Betriebsrat, IHK …) – mit Ja/Nein-Fragen erraten.',
         chips=['WiSo', 'Duales System', '12 Rollen'], js=JS_WER, lk=LK_WER, printopts='',
         data=dict(regeln=D.WER_REGELN, fragen=D.FRAGEN,
                   rollen=[dict(n=n, h=h, ic=ic) for n, h, ic in D.ROLLEN])),
]

for sp in SPIELE:
    sp['data']['ui'] = D.UI
    css = CSS.replace('__ACC__', sp['acc']).replace('__ACC2__', sp['acc2'])
    out = (TPL.replace('__CSS__', css).replace('__TITLE__', esc(sp['titel'])).replace('__ICO__', sp['ico'])
           .replace('__SUB__', esc(sp['sub'])).replace('__CHIPS__', ''.join('<span class="chip">%s</span>' % esc(c) for c in sp['chips']))
           .replace('__PRINTOPTS__', sp['printopts']).replace('__LK__', sp['lk']).replace('__GAME__', sp['datei'])
           .replace('__JS__', sp['js']).replace('__LANGS__', langs_js(D.L)).replace('__DATA__', json.dumps(sp['data'], ensure_ascii=False)))
    assert '__' not in out.replace('__tzBar', ''), [x for x in ['__CSS__', '__JS__', '__DATA__'] if x in out]
    open(os.path.join(OUT, sp['datei']), 'w', encoding='utf-8').write(out)
    print('gebaut:', sp['datei'], len(out) // 1024, 'KB')
