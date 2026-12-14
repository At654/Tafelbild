#!/usr/bin/env python3
"""Baut aus der Dreisatz-Einstiegs-Vorlage (Fachlager_Mathe_Dreisatz_Einstieg.html) 10 Live-Einstiege Prozentrechnung.
   Gerüst (QR, MQTT, Quiz, Musik, Hilfe) bleibt unverändert; nur Inhalte und Beschriftungen werden ersetzt."""
import os, sys, json, re
from ein_inhalt import E, W
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
TPL = open(os.path.join(ROOT, "Fachlager_Mathe_Dreisatz_Einstieg.html"), encoding="utf-8").read()
LANGS = [("vi", "Tiếng Việt"), ("pt", "Português"), ("ar", "العربية"), ("es", "Español"), ("uk", "Українська")]

JS = r'''/* =========================================================
   Inhalte: Mathe Fachlageristen – Prozentrechnung, Termin __N__ (erzeugt mit tools/fachlager_prozent/build_einstieg.py)
   Zahlen, Schritte und Begriffe wie im Arbeitsblatt Termin __N__.
   ========================================================= */
const D=__D__;
const GLOSS=__GLOSS__;
const LANGS=__LANGS__;
const fmt=n=>String(Math.round(n*100)/100).replace(".",",");
const POLL=[];
D.poll.forEach((p,i)=>POLL.push(Object.assign({ph:1,d:30,t:D.pollName+" "+(i+1)},p)));
POLL.push(Object.assign({key:"f1",ph:3,d:30,t:"Die Falle"},D.falle));
D.blitz.forEach((b,i)=>POLL.push({key:"b"+(i+1),ph:3,d:15,t:D.blitzName,q:b[0],o:b[1],k:b[2],x:b[3]}));
function idxOf(ph){const o=[];POLL.forEach((p,i)=>{if(p.ph===ph)o.push(i);});return o;}
const PHASES=["Start",D.pollName,"Begriffe","Die Falle","Merken","Prüfungs-Check","Sieger"];
const DUR=30,DURPRO=45;
const qDur=Q=>Q.d||(Q.pro?DURPRO:DUR);
const STEPS=D.steps;
const HINGE=D.hinge;
const QUIZ=D.quiz;
const MERK=D.merk.map(m=>`<div class="merk">${m}</div>`).join("");

/* Bilder (inline-SVG, Farben aus den Tokens) */
function mannSVG(){return "";}
function ladderHTML(L,step){
  const out=[];L.rows.forEach((r,i)=>{const on=step>=Math.min(i+1,3);
    if(i>0)out.push(`<div class="larr ${on?"":"hid"}">↓ ${h(L.arrows[i-1]||"")}</div>`);
    out.push(`<div class="lrow ${on?"":"hid"}">${h(r[0])}<small>${h(r[1]||"")}</small></div>`);});
  return `<div class="ladder">${out.join("")}</div>`;}
function streifenSVG(d){
  const x0=10,bw=360,pw=Math.max(3,bw*Math.min(d.p,100)/100),xm=Math.max(60,Math.min(x0+pw,300));
  let t="";for(let i=1;i<10;i++)t+=`<line x1="${x0+bw*i/10}" y1="52" x2="${x0+bw*i/10}" y2="58" stroke="currentColor" stroke-width="1"/>`;
  return `<svg viewBox="0 0 380 96" style="width:100%;max-width:560px;background:var(--surface);border-radius:10px;margin:8px 0" role="img" aria-label="${h(d.titel)}">
   <text x="10" y="15" font-size="12" font-weight="700" fill="currentColor">${h(d.titel)}</text>
   <rect x="${x0}" y="34" width="${bw}" height="26" fill="var(--kauf-soft)" stroke="currentColor" stroke-width="1.3"/>
   <rect x="${x0}" y="34" width="${pw}" height="26" fill="var(--ok)" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/>${t}
   <text x="${x0}" y="29" font-size="10" fill="currentColor">0 %</text><text x="${x0+bw}" y="29" font-size="10" text-anchor="end" fill="currentColor">100 %</text>
   <text x="${xm}" y="29" font-size="12" font-weight="800" text-anchor="middle" fill="var(--verk)">${h(d.ptxt)}</text>
   <text x="${Math.max(70,Math.min(x0+pw/2,250))}" y="78" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ok)">${d.pw?"P = "+h(d.pw):""}</text>
   <text x="${x0+bw}" y="78" font-size="11" font-weight="700" text-anchor="end" fill="var(--kauf)">G = ${h(d.g)}</text></svg>`;}
function hunderterSVG(d){
  let s="";for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;s+=`<rect x="${10+c*13}" y="${24+(9-r)*13}" width="13" height="13" fill="${i<d.n?"var(--ok)":"var(--surface)"}" fill-opacity="${i<d.n?.6:1}" stroke="currentColor" stroke-width=".6"/>`;}
  return `<svg viewBox="0 0 300 166" style="width:100%;max-width:420px;background:var(--surface);border-radius:10px;margin:8px 0" role="img" aria-label="${h(d.titel)}"><text x="10" y="15" font-size="12" font-weight="700" fill="currentColor">${h(d.titel)}</text>${s}
   <text x="156" y="60" font-size="13" fill="currentColor">${d.n} von 100 Feldern</text><text x="156" y="82" font-size="13" fill="currentColor">${d.n}/100 = ${fmt(d.n/100)}</text><text x="156" y="108" font-size="22" font-weight="800" fill="var(--verk)">${d.n} %</text></svg>`;}
function bildHTML(b){return !b?"":b.kind==="hunderter"?hunderterSVG(b):streifenSVG(b);}
function graphsSVG(){return bildHTML(D.bild);}
const LAD_REV=D.leiter2;

/* =========================================================
   Erklärungsseite in einfacher Sprache (Handy, Tafel, ?hilfe=1)
   ========================================================= */
const HILFE_SPIEL=[
 {ph:0,t:"Start",b:`<p>Scanne den QR-Code mit dem Handy.</p><p>Gib einen Spitznamen ein. Dein echter Name ist nicht nötig.</p><p>Dann wartest du. Die Lehrkraft startet.</p>`},
 {ph:1,t:D.pollName,b:`<p>Du bekommst eine Frage zum Lager. Tippe eine Antwort an. Rechne im Kopf. Aufschreiben ist erlaubt.</p><p>Du hast 30 Sekunden.</p><p class="muted">Du darfst raten. Falsch sein ist hier nicht schlimm. Danach rechnen wir es richtig.</p>`},
 {ph:2,t:"Begriffe",b:`<p>Die Lehrkraft zeigt Schritt für Schritt, wie die Rechnung geht. Du siehst die Schritte auf der Tafel und auf deinem Handy.</p><p>Am Ende kommt eine kleine Frage. Du siehst sofort, ob es stimmt.</p>`},
 {ph:3,t:"Die Falle",b:`<p>Auch hier tippst du zuerst eine Vermutung. Dann sagt die Lehrkraft die Lösung.</p><p>Danach kommt der <b>${h(D.blitzName)}</b>: 6 Fragen, 15 Sekunden pro Frage.</p>`},
 {ph:4,t:"Merken",b:`<p>Hier stehen die wichtigsten Sätze. Lies sie in Ruhe. Du brauchst sie gleich für das Arbeitsblatt.</p>`},
 {ph:5,t:"Prüfungs-Check",b:`<p>Jetzt kommen 8 Fragen. Lies die Frage genau. Tippe <b>eine</b> Antwort an.</p><p><b>Richtig ist wichtiger als schnell.</b> Für richtige Antworten bekommst du Punkte.</p><p>Fragen mit <span class="pro">Profi</span> sind schwerer. Du darfst sie auch auslassen.</p>`},
 {ph:6,t:"Sieger",b:`<p>Du siehst deinen Platz und deine Punkte. Danach geht es im Arbeitsblatt weiter.</p>`}];
const HILFE_WORT=D.worte.map(id=>GLOSS[id]).filter(Boolean).map(g=>[g.t,g.e,g.b]);
function hilfeHTML(ph,tab){
  const spiel=HILFE_SPIEL.map(s=>`<details class="hs" ${s.ph===ph?"open":""} id="hs${s.ph}"><summary>${s.ph===ph?"Jetzt: ":""}${h(s.t)}</summary>${s.b}</details>`).join("");
  const wort=HILFE_WORT.map(w=>`<div class="hw"><b>${h(w[0])}</b><div>${h(w[1])}</div><div class="muted">Beispiel: ${h(w[2])}</div></div>`).join("")+`<h3 style="margin-top:16px">Das Bild lesen</h3>${graphsSVG()}`;
  const spr=`<p class="muted">Wörter aus diesem Termin in fünf Sprachen. Ohne Gewähr – frag im Zweifel nach.</p>`+D.worte.map(id=>GLOSS[id]).filter(Boolean).map(g=>`<div class="hw"><b>${h(g.t)}</b>${LANGS.map(l=>g.l[l[0]]?`<div ${l[0]==="ar"?'dir="rtl" style="text-align:right"':""}><span class="muted">${l[1]}:</span> ${h(g.l[l[0]])}</div>`:"").join("")}</div>`).join("");
  return `<div class="hhead"><h2 style="margin:0">Erklärung</h2><button class="pri" id="hClose">Zurück</button></div>
   <div class="htabs"><button data-t="s" class="${tab==="s"?"on":""}">So geht es</button><button data-t="w" class="${tab==="w"?"on":""}">Wörter einfach erklärt</button><button data-t="l" class="${tab==="l"?"on":""}">Wörter in 5 Sprachen</button></div>
   <div class="hbody">${tab==="s"?spiel:tab==="w"?wort:spr}</div>`;}
function openHilfe(ph,standalone){
  let box=$("help");if(!box){box=document.createElement("div");box.id="help";document.body.appendChild(box);}
  let tab="s";
  const draw=()=>{box.innerHTML=hilfeHTML(ph,tab);box.hidden=false;
    box.querySelectorAll(".htabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;draw();box.scrollTop=0;});
    const c=$("hClose");if(standalone)c.remove();else c.onclick=()=>{box.hidden=true;};};
  draw();box.scrollTop=0;}

'''

# (alt, neu) für das Gerüst – jede Stelle muss genau einmal vorkommen
REPL = [
 ('<title>Lager-Chaos – Dreisatz-Einstieg</title>', '<title>__APP__ – Termin __N__</title>'),
 ('<h1>Lager-Chaos</h1>', '<h1>__APP__ · Termin __N__</h1>'),
 ('new BroadcastChannel("dreisatz-einstieg")', 'new BroadcastChannel("fl-prozent__N__")'),
 ('const NS="dreisatz1/";', 'const NS="flprozent__N__/";'),
 ('const KEY="dreisatz_tafel";', 'const KEY="flprozent__N___tafel";'),
 ('const KEY="dreisatz_p_"+roomCode', 'const KEY="flprozent__N___p_"+roomCode'),
 ('<h2 class="big">Willkommen im Lager-Chaos!</h2>', '<h2 class="big">Willkommen bei „${D.titel}“!</h2>'),
 ('3. Gleich stellt der Lagerleiter die erste Frage.', '3. Gleich kommt die erste Frage.'),
 ('placeholder="https://…/dreisatz-einstieg/"', 'placeholder="https://…/"'),
 ('<button class="pri" id="bGo">Los: Paletten-Poker →</button>', '<button class="pri" id="bGo">Los: ${D.pollName} →</button>'),
 ('${isF?"Achtung, Falle!":"Paletten-Poker: erst schätzen, dann rechnen"}', '${isF?D.falleTitle:D.pollTitle}'),
 ('${isF?"Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Je-desto-Blitz: 6 Situationen, 15 Sekunden pro Situation.":"Der Lagerleiter stellt zwei Fragen. Tippt am Handy eure Vermutung. Rechnen im Kopf ist erlaubt."}', '${isF?D.falleIntro:D.pollIntro}'),
 ('Eure Tipps: ${F} von ${N} haben „plus“ gerechnet.', 'Eure Tipps: ${F} von ${N} haben ${D.stat.label}.'),
 ('<span>plus</span>', '<span>${D.stat.bar}</span>'),
 ('<span class="satz" style="font-size:1.1rem">Das geht nicht: Der Preis wächst nicht um 2 €. Er wächst <b>mit</b> der Menge. Dafür brauchen wir den Dreisatz.</span>', '<span class="satz" style="font-size:1.1rem">${D.stat.expl}</span>'),
 ('<h2 class="big">Wie rechnet man das richtig? Der Dreisatz</h2>', '<h2 class="big">${D.begTitle}</h2>'),
 ('${T.b>=4?`<div class="merk" style="font-size:1.2rem">Dieser Dreisatz heißt <span class="term">proportional</span> <span class="alt">(je mehr, desto mehr)</span>.</div>`:""}', '${T.b>=4?`<div class="merk" style="font-size:1.2rem">${D.stepsEnd}</div>`:""}'),
 ('<div>${graphsSVG()}<div style="margin-top:10px">${ladderHTML(LAD_REV,3)}</div>\n      <p class="muted">Weiter im Arbeitsblatt: Dreisatz im Lager – proportional, Teil A.</p></div></div>', '<div>${graphsSVG()}<div style="margin-top:10px">${LAD_REV?ladderHTML(LAD_REV,3):""}</div>\n      <p class="muted">${D.weiter}</p></div></div>'),
 ('<p class="muted" style="text-align:center">Weiter im Arbeitsblatt: Dreisatz im Lager – proportional.</p>', '<p class="muted" style="text-align:center">${D.weiter}</p>'),
 ('<span>Lager-Chaos · ${roomCode}</span>', '<span>Termin __N__ · ${roomCode}</span>'),
 ('<h2>Willkommen im Lager-Chaos!</h2>', '<h2>Willkommen!</h2>'),
 ('${MERK}${graphsSVG()}`;return;}', '${MERK}${graphsSVG()}${LAD_REV?ladderHTML(LAD_REV,3):""}`;return;}'),
 ('<p>Weiter geht es im Arbeitsblatt <b>Dreisatz im Lager</b>. Danke fürs Mitmachen!</p>', '<p>${D.weiter} Danke fürs Mitmachen!</p>'),
 ('(S.ph===3?`<h2>Achtung, Falle!</h2><p>Gleich kommt eine Frage. Schau an die Tafel.</p>`:`<h2>Paletten-Poker</h2><p>Gleich kommt die erste Frage. <b>Erst schätzen, dann rechnen.</b></p>`)', '(S.ph===3?`<h2>${D.falleTitle}</h2><p>Gleich kommt eine Frage. Schau an die Tafel.</p>`:`<h2>${D.pollName}</h2><p>Gleich kommt die erste Frage. <b>Erst schätzen, dann rechnen.</b></p>`)'),
 ('let html=top+`<h2>Der Dreisatz</h2>`;', 'let html=top+`<h2>${D.begKurz}</h2>`;'),
 ('if(b>=4){html+=`<div class="merk">Das ist ein <span class="term">proportionaler</span> Dreisatz <span class="alt">(je mehr, desto mehr)</span>.</div>', 'if(b>=4){html+=`<div class="merk">${D.stepsEnd}</div>'),
 ('document.title="Lager-Chaos – Erklärung"', 'document.title="__APP__ – Erklärung"'),
]

def build(n):
    d = E[n]; t = TPL
    a = t.index("/* =========================================================\n   Inhalte: Mathe")
    b = t.index("</script>", a)
    # Daten
    D = {k: v for k, v in d.items() if k not in ("tr", "frage")}
    D["titel"] = d["titel"]
    gloss = {}
    for i in d["worte"]:
        te, ei, bs, tr = W[i]; gloss[i] = dict(t=te, e=ei, b=bs, l=tr)
    js = JS.replace("__N__", str(n)).replace("__D__", json.dumps(D, ensure_ascii=False)).replace("__GLOSS__", json.dumps(gloss, ensure_ascii=False)).replace("__LANGS__", json.dumps(LANGS, ensure_ascii=False))
    js = js.replace("</", "<\\/")
    t = t[:a] + js + t[b:]
    for old, new in REPL:
        assert t.count(old) == 1, ("Stelle nicht (genau einmal) gefunden:", old[:70], t.count(old))
        t = t.replace(old, new)
    t = t.replace("__APP__", "Prozent im Lager").replace("__N__", str(n))
    return t

def main(only=None):
    out = []
    for n in sorted(E):
        if only and n not in only: continue
        fn = f"Fachlager_Prozent_T{n:02d}_Einstieg_live.html"
        open(os.path.join(ROOT, fn), "w", encoding="utf-8").write(build(n)); out.append(fn); print("ok", fn)
    return out

if __name__ == "__main__":
    main([int(x) for x in sys.argv[1:]] or None)
