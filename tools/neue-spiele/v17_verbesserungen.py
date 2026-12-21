#!/usr/bin/env python3
"""Letzter Schritt nach allen Generatoren: spielspezifische Verbesserungen (idempotent).
Gemeinsames (Punktekonto, Zoom/Tafel, Vorlesen, Spielstand, Druck) steckt in nsp.js/nsp.css/brett.js."""
import pathlib
D = pathlib.Path(__file__).parent.parent.parent / "materials" / "neue-spiele"

def patch(name, pairs):
    p = D / name; s = p.read_text(encoding="utf-8")
    for old, new, tag in pairs:
        if tag in s: continue
        assert s.count(old) == 1, (name, old[:60], s.count(old))
        s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")

# Stopp-Spiele: "ohne Zeitdruck" + Fehlerstatistik
for n in ("Stopp-Kundenfehler.html", "LF2_M11_Einwand-Stopp.html"):
    patch(n, [
        ("[[20,'Lang (20 s)'],", "[[60,'Ohne Zeitdruck (60 s)'],[20,'Lang (20 s)'],", "Ohne Zeitdruck"),
        (" sb();\n document.getElementById('res').innerHTML='<div class=\"res '+cls", " sb();NSP.stat(String(s[1]).slice(0,110),cls==='ok');\n document.getElementById('res').innerHTML='<div class=\"res '+cls", "NSP.stat("),
        ("NSP.toast('❌ '+NSP.esc(G.pl[i].name)+': Hier ist gar kein Fehler! −2');", "NSP.stat('(Kein Fehler) '+String(s[1]).slice(0,100),false);NSP.toast('❌ '+NSP.esc(G.pl[i].name)+': Hier ist gar kein Fehler! −2');", "(Kein Fehler)"),
    ])

# Detektiv-Spiele: Punktekonto + Statistik der schwierigen Fragen
for n in ("Raetsel-Regal.html", "LF10_M4-5_Reklamations-Detektiv.html"):
    patch(n, [
        ("else{G.att++;NSP.snd.fail();", "else{G.att++;NSP.stat(String(f.q).slice(0,110),false);NSP.snd.fail();", "NSP.stat("),
        ("</ul></div><div class=\"row\" style=\"justify-content:center;margin-top:12px\">", "</ul></div><div id=\"kto\"></div><div class=\"row\" style=\"justify-content:center;margin-top:12px\">", 'id="kto"'),
        ("Anderer Fall</button></div></div>';}", "Anderer Fall</button></div></div>';var _k=document.getElementById('kto');NSP.kontoAnteil(_k,p,'Team');var _st=NSP.statHtml();if(_st)_k.insertAdjacentHTML('beforebegin',_st);}", "NSP.kontoAnteil"),
    ])

# Druck: Quartett
for n in ("Quartett-Kaufvertrag.html", "LF4_M1-11_Quartett-Verkaufsraum.html"):
    patch(n, [("</body>", "<script>NSP.druckBtn(function(){NSP.druck(document.title.replace(/^[^A-Za-z]+/,''),CARDS.map(function(c){return cardH(c,false);}),'.q{--gc:#2563eb;border:3px solid var(--gc);border-radius:14px;padding:8px 10px;min-height:34mm}.q .gn{background:var(--gc);color:#fff;border-radius:7px;padding:1px 8px;font-size:11px;font-weight:800;display:inline-block}.q b{display:block;font-size:15px;margin:3px 0 2px}.q span{font-size:12px;display:block}',3);});</script></body>", "NSP.druckBtn")])

# Druck: Dobble (31 Karten à 6 Wörter)
for n in ("Fachwort-Dobble.html", "LF7_M6-9_Lager-Dobble.html"):
    patch(n, [("</body>", "<script>NSP.druckBtn(function(){NSP.druck(document.title.replace(/^[^A-Za-z]+/,''),LINES.map(function(l,idx){var P=pos(6);return '<div class=\"rund\" style=\"position:relative;aspect-ratio:1;border:4px solid #14213d;border-radius:50%\">'+l.map(function(s,j){return '<div style=\"position:absolute;left:'+P[j][0]+'%;top:'+P[j][1]+'%;transform:translate(-50%,-50%);width:34%;text-align:center;font-size:11px;line-height:1.05\"><div style=\"font-size:22px\">'+T[s][0]+'</div><b>'+NSP.esc(T[s][1])+'</b></div>';}).join('')+'</div>';}),'',3);});</script></body>", "NSP.druckBtn")])
print("v17 ok")
