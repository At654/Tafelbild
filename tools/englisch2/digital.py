# -*- coding: utf-8 -*-
"""Digitale Arbeitsblätter (mit Rollenspiel und automatischer Buchung) und Vorstunden-Blitz."""
import json
import pathlib
from daten import M, LANGS, ANW
from zusatz import Z
from papier import mische

VORLAGE = r"""<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITEL__</title>
<style>
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:#f4f6f9;color:#1b2428;font:18px/1.45 Arial,Helvetica,sans-serif}
header{background:#1f4e79;color:#fff;padding:14px 16px}header h1{margin:0;font-size:22px}header p{margin:2px 0 0;font-size:14px}
main{max-width:820px;margin:0 auto;padding:12px}section{background:#fff;border:1px solid #d5dbe3;border-radius:10px;padding:14px;margin:0 0 14px}
h2{font-size:19px;color:#1f4e79;margin:0 0 4px}.anw{margin:0 0 10px}.hilfe{color:#555;font-size:16px}
button,select,input,textarea{font:inherit}button{border:1px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:8px;padding:8px 14px;cursor:pointer;min-height:44px}
button.an,button.haupt{background:#1f4e79;color:#fff}select,textarea{border:1px solid #9aa6b5;border-radius:6px;padding:6px;max-width:100%;min-height:42px;background:#fff;color:#1b2428}
textarea{width:100%}.z{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:7px 0;border-bottom:1px solid #eee}
.ok{background:#ddf0e4}.no{background:#f8e1de}#sprachen{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.erg{font-weight:bold;font-size:20px}
.blase{max-width:85%;padding:10px 14px;border-radius:14px;margin:6px 0;background:#eef2f7}.ich{margin-left:auto;background:#dcefe3}.wahl{display:block;width:100%;text-align:left;margin:6px 0}
.chip{margin:3px}.satz{min-height:48px;border:2px dashed #9aa6b5;border-radius:8px;padding:8px;margin:4px 0}.mood{font-size:28px}
@media print{#sprachen,button{display:none}}
</style><link rel="stylesheet" href="ipad_touch.css"></head><body>
<header><h1>__TITEL__</h1><p>Englisch · English for Retail Sales · __UNTER__</p></header>
<main><div id="sprachen"></div><div id="inhalt"></div>
<section><button class="haupt" id="pruefen">Fertig: prüfen und Punkte buchen</button> <button id="neu">Neu anfangen</button><p class="erg" id="ergebnis"></p><div id="buchen"></div></section></main>
<script src="eng_buchen.js"></script>
<script>
const D=__DATEN__;
const KEY="eng2b-"+D.id;let st={};try{st=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
let lang=st.lang||"";
const $=(i)=>document.getElementById(i);
function el(t,a,...k){const n=document.createElement(t);for(const x in a||{}){if(x.startsWith("on"))n[x]=a[x];else n.setAttribute(x,a[x])}n.append(...k.filter(k=>k!=null));return n}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
let pruef=[];
function anw(k){const w=el("div",{class:"anw"},D.anw[k][0]);const i=D.langs.findIndex(l=>l[0]===lang);if(i>=0)w.append(el("div",{class:"hilfe",dir:"auto"},D.anw[k][1+i]));return w}
function sec(titel,k,text){const s=el("section",{},el("h2",{},titel));if(k)s.append(anw(k));if(text)s.append(el("p",{},text));$("inhalt").append(s);return s}
function wahl(id,opts,ok){const s=el("select",{"aria-label":"Antwort"},el("option",{value:""},"– ? –"),...opts.map(o=>el("option",{value:o},o)));s.value=st[id]||"";s.onchange=()=>{st[id]=s.value;s.className="";save()};pruef.push(()=>{const r=s.value===ok;s.className=r?"ok":"no";return r});return s}
function frei(id,zeilen){const t=el("textarea",{rows:zeilen,"aria-label":"Deine Antwort"});t.value=st[id]||"";t.oninput=()=>{st[id]=t.value;save()};return t}
function sprich(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
/* Rollenspiel: Die Kundschaft reagiert. Nur der erste Versuch je Schritt zählt. */
function rollenspiel(s){
  st.dlg=st.dlg||{i:0,erst:[],mood:2};const box=el("div",{});s.append(box);
  function mal(hinweis){
    box.innerHTML="";const d=st.dlg;box.append(el("div",{class:"mood"},"Customer: "+["😠","🙁","😐","🙂","😀"][d.mood]));
    D.dialog.slice(0,d.i+1).forEach((z,i)=>{box.append(el("div",{class:"blase"},z.k," ",el("button",{"aria-label":"Vorlesen",onclick:()=>sprich(z.k)},"🔊")));if(i<d.i)box.append(el("div",{class:"blase ich"},z.r))});
    if(hinweis)box.append(el("p",{class:"no"},hinweis));
    if(d.i<D.dialog.length)D.dialog[d.i].o.forEach(o=>box.append(el("button",{class:"wahl",onclick:()=>{const z=D.dialog[d.i],r=o===z.r;if(d.erst[d.i]==null)d.erst[d.i]=r;d.mood=Math.max(0,Math.min(4,d.mood+(r?1:-1)));if(r){sprich(o);d.i++;save();mal()}else{save();mal("The customer is not happy. Try again!")}}},o)));
    else box.append(el("p",{class:"ok"},"Great! The customer is happy. Now play it with a partner, without looking."),el("button",{onclick:()=>{st.dlg={i:0,erst:d.erst,mood:2};save();mal()}},"Play again"));
  }
  mal();
  D.dialog.forEach((_,i)=>pruef.push(()=>st.dlg.erst[i]===true));
}
function satzbau(s){
  D.bauen.forEach((b,n)=>{const id="b"+n;st[id]=st[id]||[];const satz=el("div",{class:"satz"}),chips=el("div",{});
    const mal=()=>{satz.textContent=st[id].map(i=>b.w[i]).join(" ");satz.className="satz";chips.innerHTML="";b.w.forEach((w,i)=>{if(!st[id].includes(i))chips.append(el("button",{class:"chip",onclick:()=>{st[id].push(i);save();mal()}},w))})};
    s.append(satz,chips,el("button",{onclick:()=>{st[id].pop();save();mal()}},"← Zurück"));mal();
    pruef.push(()=>{const r=satz.textContent===b.s;satz.className="satz "+(r?"ok":"no");return r})});
}
function zeichne(){
  pruef=[];$("inhalt").innerHTML="";$("ergebnis").textContent="";$("buchen").innerHTML="";
  const b=$("sprachen");b.innerHTML="";[["","Deutsch"],...D.langs].forEach(([c,n])=>b.append(el("button",{class:c===lang?"an":"",onclick:()=>{lang=c;st.lang=c;save();zeichne()}},n)));
  let nr=0;const h=t=>(++nr)+" · "+t;
  if(D.match){const s=sec(h("Match"),"match");D.match.forEach((m,i)=>s.append(el("div",{class:"z"},el("span",{},m[0]),wahl("m"+i,D.matchOpts,m[1]))))}
  if(D.gap){const s=sec(h("Dialogue"),"gap");D.gap.forEach((g,i)=>{const[a,z]=g[1].split("___");s.append(el("p",{},el("b",{},g[0]+": "),a,wahl("g"+i,D.gapOpts,g[2]),z))})}
  if(D.situation){const s=sec(h("What do you say?"),null,"Wähle die beste Antwort.");D.situation.forEach((q,i)=>s.append(el("p",{},q[0]),wahl("s"+i,q[1],q[2])))}
  if(D.lese){const s=sec(h(D.lese[0]),"read");s.append(el("p",{},D.lese[1]));D.lese[2].forEach((q,i)=>s.append(el("div",{class:"z"},el("span",{},q[0]),wahl("t"+i,["true","false"],q[1]?"true":"false"))))}
  if(D.order){const s=sec(h("In order"),"order");const n=D.order.map((_,i)=>String(i+1));D.orderMix.forEach((q,i)=>s.append(el("div",{class:"z"},el("span",{},q),wahl("o"+i,n,String(D.order.indexOf(q)+1)))))}
  if(D.bauen){const s=sec(h("Build the sentence"),null,"Tippe die Wörter in der richtigen Reihenfolge an.");satzbau(s)}
  if(D.dialog){const s=sec(h("Role play: the customer reacts"),null,"Antworte dem Kunden. Mit 🔊 hörst du ihn.");rollenspiel(s)}
  if(D.rollen){const s=sec(h("Role play with a partner"),"role");D.rollen.forEach(r=>s.append(el("p",{},el("b",{},r[0]+": "),r[1])));
    s.append(el("p",{},el("b",{},"Szene 2 (zu dritt): "),D.spiel2[0]+" — "+D.spiel2[1]+" "+D.spiel2[2]));let t=null;const u=el("b",{},"3:00");
    s.append(el("button",{onclick:()=>{clearInterval(t);let r=180;t=setInterval(()=>{r--;u.textContent=Math.floor(r/60)+":"+String(r%60).padStart(2,"0");if(r<=0){clearInterval(t);u.textContent="Stop! Swap roles."}},1000)}},"⏱ Timer starten")," ",u)}
  if(D.mediation){const s=sec(h("Help your customer"),null,"Sage es auf Englisch. Vergleiche dann mit der Lösung.");D.mediation.forEach((q,i)=>s.append(el("p",{},"„"+q[0]+"“"),frei("me"+i,1),el("details",{},el("summary",{},"Lösung"),q[1])))}
  if(D.schreib){const s=sec(h("Your dialogue"),"write");s.append(frei("w",7),el("p",{},el("b",{},"★★★ Profi: "),D.profi),frei("p",5))}
}
$("pruefen").onclick=()=>{const r=pruef.map(f=>f());const p=r.filter(Boolean).length;$("ergebnis").textContent=p+" von "+r.length+" richtig ("+Math.round(p/r.length*100)+" %)";ENGB.buche($("buchen"),D.pkTitel,D.pkKat,p,r.length,D.pkMax)};
$("neu").onclick=()=>{if(confirm("Alle Antworten löschen?")){st={lang};save();zeichne()}};
zeichne();
</script><script src="tafel_zoom.js"></script></body></html>
"""


def _seite(titel, unter, daten):
    daten.update(anw=ANW, langs=LANGS)
    js = json.dumps(daten, ensure_ascii=False).replace("</", "<\\/")
    return VORLAGE.replace("__TITEL__", titel).replace("__UNTER__", unter).replace("__DATEN__", js)


def modul(m):
    n = m["n"]
    z = Z[n]
    return _seite(f"Termin {n}: {m['titel']}", m["lf"], dict(
        id=n, pkTitel=f"ENG M{n} · Arbeitsblatt", pkKat="arbeitsblatt", pkMax=3,
        match=m["match"], matchOpts=mische([a for _, a in m["match"]], n),
        gap=m["gap"]["zeilen"], gapOpts=m["gap"]["woerter"], lese=m["lese"], order=m["order"], orderMix=mische(m["order"], n),
        situation=[[q, mische([r, a, b], f"{n}s{i}"), r] for i, (q, r, a, b) in enumerate(z["situation"])],
        bauen=[dict(s=s, w=mische(s.split(), f"{n}b{i}")) for i, s in enumerate(z["bauen"], 1)],
        dialog=[dict(k=k, r=r, o=mische([r, a, b], f"{n}d{i}")) for i, (k, r, a, b) in enumerate(z["dialog"])],
        rollen=m["rollen"], spiel2=z["spiel2"], mediation=z["mediation"], schreib=True, profi=m["profi"]))


# Hilfstexte zum Vorstunden-Blitz: {deutscher bzw. englischer Text: {Sprache: Übersetzung}}; Antworten bleiben Englisch
TR = json.loads((pathlib.Path(__file__).parent / "blitz_uebersetzungen.json").read_text(encoding="utf-8"))
SPRACHEN = [("de", "Deutsch"), ("vi", "Tiếng Việt"), ("ar", "العربية"), ("uk", "Українська"), ("es", "Español"), ("pt", "Português"), ("ru", "Русский"), ("tr", "Türkçe")]


def blitz(n):
    """Vorstunden-Blitz vor Termin n: Wiederholung des vorigen Termins (bei 13: Stoff aus Termin 1–12)."""
    if n == 13:
        fragen = [("How can I ___ you?", "help", "go", "are"), ("“die Abteilung” is …", "the department", "the departure", "the apartment"),
                  ("“Wie viel kostet das?”", "How much is it?", "How many are you?", "How long is it?"), ("The customer says “I'm just looking.” You say:", "No problem.", "Then leave.", "Buy something!"),
                  ("“zu teuer” is …", "too expensive", "very cheap", "two euros"), ("AIDA: the last step is …", "Action", "Answer", "Advert"),
                  ("“next to” means …", "neben", "hinter", "unter"), ("13 euros 50 is …", "thirteen euros fifty", "thirty euros fifteen", "three euros five")]
    else:
        v = next((m for m in M if m["n"] == n - 1), None)
        if v is None or "voc" not in v:  # vor Termin 20: Mischung aus 13–18
            fragen = [(q, r, a, b) for k in range(13, 19, 2) for q, r, a, b in Z[k]["situation"][:3]][:8]
        else:
            vs = v["voc"]
            fragen = []
            for i in range(4):
                falsch = [x[0] for x in mische(vs, f"{n}v{i}") if x[0] != vs[i][0]][:2]
                fragen.append((f"„{vs[i][1]}“ on English is …".replace(" on English", " in English"), vs[i][0], falsch[0], falsch[1]))
            fragen += [tuple(q) for q in Z[n - 1]["situation"][:4]]
    daten = dict(t=f"ENG M{n - 1} · Vorstunden-Blitz", q=[[q, mische([r, a, b], f"{n}z{i}"), r] for i, (q, r, a, b) in enumerate(fragen)])
    texte = [x for q in daten["q"] for x in [q[0], *q[1]]] + ["Frage", "richtig", "Noch einmal", "8 Fragen, 5 Minuten. Ab 80 % gibt es 1 Punkt fürs Punktekonto.", "Start", "Drucken"]
    daten.update(foto=json.loads((pathlib.Path(__file__).parents[1] / "vorstunden-blitz" / "fotos.json").read_text(encoding="utf-8"))[f"Englisch_M_{n}"])
    daten.update(tr={x: TR[x] for x in texte if x in TR}, sprachen=SPRACHEN)
    js = json.dumps(daten, ensure_ascii=False).replace("</", "<\\/")
    return BLITZ.replace("__N__", str(n)).replace("__DATEN__", js)


BLITZ = r"""<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Englisch · Termin __N__ · Vorstunden-Blitz</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#1b2428;font:19px/1.45 Arial,Helvetica,sans-serif}header{background:#1f4e79;color:#fff;padding:12px 16px;display:flex;justify-content:space-between}
header h1{font-size:20px;margin:0}main{max-width:700px;margin:0 auto;padding:14px}section{background:#fff;border:1px solid #d5dbe3;border-radius:10px;padding:14px}
button{font:inherit;border:2px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:10px;padding:10px 14px;min-height:48px;cursor:pointer}.o{display:block;width:100%;text-align:left;margin:8px 0}
.ok{background:#237a4b;border-color:#237a4b;color:#fff}.no{background:#f8e1de;border-color:#b3261e}
.tr{display:block;font-weight:normal;font-size:.85em;opacity:.8}#spr{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}#spr button{min-height:44px;padding:6px 10px;font-size:16px}#spr .an{background:#1f4e79;color:#fff}
body.foto::before{content:"";position:fixed;inset:0;z-index:-1;background:linear-gradient(rgba(234,242,251,.35),rgba(234,242,251,.6)),var(--foto) center/cover no-repeat}
body.druck::before{display:none}
.nachweis{width:max-content;max-width:100%;margin:0 auto 70px;padding:2px 8px;border-radius:8px;background:rgba(255,255,255,.85);font-size:12px}
.nachweis a{color:inherit}
@media print{body.foto::before,.nachweis{display:none}}
@media print{#spr,header b,button.neu{display:none}.o{border:0;padding:2px;min-height:0;color:#000}section{border:0;padding:0;margin-bottom:8px}}
</style><link rel="stylesheet" href="ipad_touch.css"></head><body>
<header><h1>⚡ Vorstunden-Blitz · Englisch Termin __N__</h1><b id="uhr">5:00</b></header><main><div id="spr"></div><div id="app"></div></main>
<script src="eng_buchen.js"></script>
<script>
const D=__DATEN__,app=document.getElementById("app");let i=0,r=0,rest=300;
function el(t,a,...k){const n=document.createElement(t);for(const x in a||{}){if(x.startsWith("on"))n[x]=a[x];else n.setAttribute(x,a[x])}n.append(...k);return n}
let lang="de";try{lang=localStorage.getItem("blitzLang")||"de"}catch(e){}if(!D.sprachen.some(x=>x[0]===lang))lang="de";
/* Text mit Hilfstext in der gewählten Sprache darunter */
function t(x){const u=lang!=="de"&&D.tr[x]&&D.tr[x][lang];return u&&u!==x?[x,el("span",{class:"tr",dir:"auto",lang:lang},u)]:[x]}
let neu=()=>{};
function sprachen(){const b=document.getElementById("spr");b.innerHTML="";D.sprachen.forEach(([c,n])=>b.append(el("button",{class:c===lang?"an":"",onclick:()=>{lang=c;try{localStorage.setItem("blitzLang",c)}catch(e){}sprachen();neu()}},n)))}
function frage(){
  document.getElementById("spr").hidden=true;app.innerHTML="";const q=D.q[i],s=el("section",{},el("p",{},...t("Frage"),(i+1)+" / "+D.q.length),el("p",{},el("b",{},...t(q[0]))));let zu=false;
  q[1].forEach(o=>s.append(el("button",{class:"o","data-o":o,onclick:e=>{if(zu)return;zu=true;const ok=o===q[2];if(ok)r++;e.currentTarget.classList.add(ok?"ok":"no");if(!ok)[...s.querySelectorAll(".o")].find(b=>b.dataset.o===q[2]).classList.add("ok");setTimeout(()=>{i++;i<D.q.length?frage():ende()},ok?600:1600)}},...t(o))));
  app.append(s);
}
function ende(){rest=0;app.innerHTML="";const b=el("div",{});app.append(el("section",{},el("h2",{},r+" von "+D.q.length+" ",...t("richtig")),b,el("button",{class:"neu",onclick:()=>location.reload()},...t("Noch einmal"))));ENGB.buche(b,D.t,"selbsttest",r,D.q.length,1)}
const P=new URLSearchParams(location.search);
if(P.has("papier")&&!P.has("s")){
  document.getElementById("uhr").textContent="Name: ______________";
  neu=()=>{app.innerHTML="";D.q.forEach((q,k)=>app.append(el("section",{},el("b",{},(k+1)+". ",...t(q[0])),...q[1].map(o=>el("div",{class:"o"},"☐ ",...t(o))))));
    app.append(el("button",{class:"neu",onclick:()=>print()},"🖨 ",...t("Drucken")))};
}else{
  neu=()=>{app.innerHTML="";app.append(el("section",{},el("p",{},...t("8 Fragen, 5 Minuten. Ab 80 % gibt es 1 Punkt fürs Punktekonto.")),el("button",{onclick:()=>{neu=()=>{};frage();setInterval(()=>{if(rest>0){rest--;document.getElementById("uhr").textContent=Math.floor(rest/60)+":"+String(rest%60).padStart(2,"0");if(!rest)ende()}},1000)}},...t("Start"))))};
}
sprachen();neu();
if(D.foto){document.body.classList.add("foto");if(P.has("papier")&&!P.has("s"))document.body.classList.add("druck");
  document.body.style.setProperty("--foto",'url("https://images.unsplash.com/'+D.foto.p+'?auto=format&fit=crop&w=1600&q=70")');
  document.body.append(el("div",{class:"nachweis"},"Foto: ",el("a",{href:"https://unsplash.com/@"+D.foto.u+"?utm_source=tafelbild&utm_medium=referral",target:"_blank",rel:"noopener"},D.foto.n)," / Unsplash"))}
</script><script src="tafel_zoom.js"></script></body></html>
"""
