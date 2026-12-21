import pathlib, re
D = pathlib.Path(__file__).parent.parent.parent / "materials" / "neue-spiele"
class V:
    """Variante aus einer Basis-Datei: Texte ersetzen, speichern."""
    def __init__(self, basis, ziel):
        pth = (pathlib.Path(__file__).parent / basis) if basis.startswith("basis/") else (D / basis)
        self.s = pth.read_text(encoding="utf-8"); self.ziel = ziel
    def rep(self, old, new, n=1):
        assert self.s.count(old) >= 1, "nicht gefunden: " + old[:70]
        self.s = self.s.replace(old, new) if n == 0 else self.s.replace(old, new, n)
        return self
    def span(self, start, end, new):
        a = self.s.index(start); b = self.s.index(end, a)
        self.s = self.s[:a] + new + self.s[b:]
        return self
    def save(self):
        (D / self.ziel).write_text(self.s, encoding="utf-8"); print("gebaut:", self.ziel)

import json as _json
def sprachhilfe_stopp(v, trc, trr, codes):
    """Übersetzungen (Satz, Erklärung, Besser) unter dem deutschen Text; trc/trr: {lang: [...]}"""
    v.rep("/* [Situation, Satz, istFehler, Erklärung, bessere Formulierung] */", "/* [Situation, Satz, istFehler, Erklärung, bessere Formulierung] */\nvar TRC=" + _json.dumps(trc, ensure_ascii=False) + ";var TRR=" + _json.dumps(trr, ensure_ascii=False) + ";")
    v.rep("var app=document.getElementById('app'),G;", "S.forEach(function(s,i){s[5]=i;});\nfunction trs(s,k){var t=G&&G.lang&&TRC[G.lang];return t?t[s[5]][k]:'';}\nvar app=document.getElementById('app'),G;")
    v.rep("document.getElementById('hrg').onclick=function(){NSP.hilfe(", "document.getElementById('hrg').onclick=function(){NSP.hilfe(") # Anker prüfen
    import re
    v.s = re.sub(r"NSP\.hilfe\(('[^']*'),REGELN\)", r"NSP.hilfe(\1,NSP.rl(REGELN,TRR,typeof G!=='undefined'&&G?G.lang:'de'))", v.s, count=1)
    v.rep("optionen:[{id:'zeit'", "optionen:[NSP.spr(" + _json.dumps(codes) + "),{id:'zeit'")
    v.rep("G={pl:pl,deck:", "G={lang:o.sprache||'de',pl:pl,deck:")
    v.rep("+NSP.esc(s[1])+'</div>';", "+NSP.esc(s[1])+'</div>'+NSP.tl(trs(s,0),G.lang);")
    v.rep("<b>Warum ist das ein Fehler?</b> '+NSP.esc(s[3])+'<br><br><b class=\"r\">Besser:</b> '+NSP.esc(s[4])", "<b>Warum ist das ein Fehler?</b> '+NSP.esc(s[3])+NSP.tl(trs(s,1),G.lang)+'<br><br><b class=\"r\">Besser:</b> '+NSP.esc(s[4])+NSP.tl(trs(s,2),G.lang)")
    v.rep("<b>Warum ist das gut?</b> '+NSP.esc(s[3])", "<b>Warum ist das gut?</b> '+NSP.esc(s[3])+NSP.tl(trs(s,1),G.lang)")
    # Erklärungs-Auswahl: Übersetzung unter jeder Option
    v.rep("var o=[s[3]],rest=NSP.shuffle(S.filter(function(x){return x[2]&&x[3]!==s[3];}));o.push(rest[0][3]);o.push(rest[1][3]);o=NSP.shuffle(o);",
          "var rest=NSP.shuffle(S.filter(function(x){return x[2]&&x[3]!==s[3];})),o=NSP.shuffle([s,rest[0],rest[1]]);")
    v.rep("'<button class=\"btn\" data-o=\"'+k+'\" style=\"white-space:normal;text-align:left\">'+NSP.esc(t)+'</button>'", "'<button class=\"btn\" data-o=\"'+k+'\" style=\"white-space:normal;text-align:left\">'+NSP.esc(t[3])+NSP.tl(trs(t,1),G.lang)+'</button>'")
    v.rep("if(o[+b.dataset.o]===s[3]){", "if(o[+b.dataset.o]===s){")

def sprachhilfe_regeln(v, trr, codes, ziel_tr=None, ziel_anker=None, gstart="G={pl:pl,"):
    """Nur Regeln (und optional die Zielzeile) übersetzen; Spiel selbst ist sprachfrei (Zahlen)."""
    import re
    v.rep("document.getElementById('hrg').onclick=", "var TRR=" + _json.dumps(trr, ensure_ascii=False) + ";var TRZ=" + _json.dumps(ziel_tr or {}, ensure_ascii=False) + ";\ndocument.getElementById('hrg').onclick=")
    v.s = re.sub(r"NSP\.hilfe\(('[^']*'),REGELN\)", r"NSP.hilfe(\1,NSP.rl(REGELN,TRR,typeof G!=='undefined'&&G?G.lang:'de'))", v.s, count=1)
    v.rep("optionen:[", "optionen:[NSP.spr(" + _json.dumps(codes) + "),")
    v.rep(gstart, "G={lang:o.sprache||'de',pl:pl,")
    if ziel_anker:
        v.rep(ziel_anker, ziel_anker[:-len("</div>")] + "'+(TRZ[G.lang]?NSP.tl(TRZ[G.lang].replace('{X}',NSP.eur(G.ziel)),G.lang):'')+'</div>")

def sprachhilfe_quartett(v, tr, qr, codes, A, B):
    """tr: {lang:{'g':[...],'c':[[name,text]...]}}; qr: Regeln mit {A},{B}-Platzhaltern"""
    rules = {k: [r.replace("{A}", A.get(k, A["de"]) if isinstance(A, dict) else A).replace("{B}", B) for r in lst] for k, lst in qr.items()}
    import re
    v.rep("var app=document.getElementById('app'),G;", "var TRQ=" + _json.dumps(tr, ensure_ascii=False) + ";var TRR=" + _json.dumps(rules, ensure_ascii=False) + ";\nfunction tq(c){var t=G&&G.lang&&TRQ[G.lang];return t?t.c[c.id]:null;}\nfunction tg(g){var t=G&&G.lang&&TRQ[G.lang];return t?NSP.tl(t.g[g],G.lang):'';}\nvar app=document.getElementById('app'),G;")
    v.s = re.sub(r"NSP\.hilfe\(('[^']*'),REGELN\)", r"NSP.hilfe(\1,NSP.rl(REGELN,TRR,typeof G!=='undefined'&&G?G.lang:'de'))", v.s, count=1)
    v.rep("regeln:REGELN},start);", "regeln:REGELN,optionen:[NSP.spr(" + _json.dumps(codes) + ")]},start);")
    v.rep("function start(pl){", "function start(pl,o){")
    v.rep("G={pile:d,pl:pl,", "G={lang:(o&&o.sprache)||'de',pile:d,pl:pl,")
    # Karte: Name + Text übersetzt
    v.rep("'</span><b>'+NSP.esc(c.n)+'</b><span>'+NSP.esc(c.t)+'</span></div>';}", "'</span><b>'+NSP.esc(c.n)+'</b><span>'+NSP.esc(c.t)+'</span>'+(tq(c)?'<span class=\"tl\" lang=\"'+G.lang+'\"'+(G.lang==='ar'?' dir=\"rtl\"':'')+'><b>'+NSP.esc(tq(c)[0])+'</b> – '+NSP.esc(tq(c)[1])+'</span>':'')+'</div>';}")
    v.rep("<h4>'+GR[g][0]+' <small", "<h4>'+GR[g][0]+tg(g)+' <small")
    v.rep("Hast du „'+NSP.esc(c.n)+'“?</button>", "Hast du „'+NSP.esc(c.n)+'“?'+(tq(c)?'<small class=\"tl\" style=\"display:block\">'+NSP.esc(tq(c)[0])+'</small>':'')+'</button>")

def sprachhilfe_maumau(v, words_file, rules, codes, art):
    """art: 'w' (Warengruppe) oder 'r' (Regalzone). Übersetzung des Warennamens auf der Karte, Wörterliste in den Regeln."""
    import re
    langs = ["vi", "ar", "tr", "es", "pt", "ru"]
    rows = [l.rstrip("\n").split("|") for l in open(words_file, encoding="utf-8") if l.strip()]
    dic = {lg: {r[0]: r[1 + i] for r in rows} for i, lg in enumerate(langs) if lg in codes}
    rl = {}
    for lg in codes:
        z = rules[lg]["Z"][art]
        rl[lg] = [(r if isinstance(r, str) else r[art]).replace("{Z}", z) for r in rules[lg]["r"]]
    v.rep("var app=document.getElementById('app'),G;", "var TRN=" + _json.dumps(dic, ensure_ascii=False) + ";var TRR=" + _json.dumps(rl, ensure_ascii=False) + ";\nfunction tn(k){var t=G&&G.lang&&TRN[G.lang];return t&&t[k]?t[k]:'';}\nfunction glossar(){if(!(G&&G.lang&&G.lang!=='de'))return '';var gs=Object.keys(GR).map(function(g){return '<b>'+GR[g].n+'</b> = '+NSP.esc(tn(GR[g].n));});return '<div class=\"tl\" lang=\"'+G.lang+'\"'+(G.lang==='ar'?' dir=\"rtl\"':'')+'>'+gs.join(' · ')+'</div>';}\nvar app=document.getElementById('app'),G;")
    v.s = re.sub(r"NSP\.hilfe\(('[^']*'),REGELN\)", r"NSP.hilfe(\1,NSP.rl(REGELN,TRR,typeof G!=='undefined'&&G?G.lang:'de').concat(typeof G!=='undefined'&&G&&G.lang&&G.lang!=='de'?[glossar()]:[]))", v.s, count=1)
    v.rep("regeln:REGELN},start);", "regeln:REGELN,optionen:[NSP.spr(" + _json.dumps(codes) + ")]},start);")
    v.rep("function start(pl){G={pl:pl,", "function start(pl,o){G={lang:(o&&o.sprache)||'de',pl:pl,")
    v.rep("'</span><span class=\"n\">'+NSP.esc(c.n)+'</span><span class=\"pr\">'", "'</span><span class=\"n\">'+NSP.esc(c.n)+'</span>'+(tn(c.n)?'<span class=\"tn\">'+NSP.esc(tn(c.n))+'</span>':'')+'<span class=\"pr\">'")
    v.rep("</style>", ".k .tn{font-size:.66rem;font-weight:800;color:#0f4c81;background:#eaf4ff;border-radius:6px;padding:1px 3px;line-height:1.1;text-align:center;max-width:100%}\n</style>")

def sprachhilfe_handel(v, hr, he, codes):
    import re
    v.rep("var app=document.getElementById('app'),G;", "var TRR=" + _json.dumps(hr, ensure_ascii=False) + ";var TRE=" + _json.dumps(he, ensure_ascii=False) + ";\nEREIGNISSE.forEach(function(e,i){e.i=i;});\nvar app=document.getElementById('app'),G;")
    v.s = re.sub(r"NSP\.hilfe\(('[^']*'),REGELN\)", r"NSP.hilfe(\1,NSP.rl(REGELN,TRR,typeof G!=='undefined'&&G?G.lang:'de'))", v.s, count=1)
    v.rep("teams:true,regeln:REGELN},start);", "teams:true,regeln:REGELN,optionen:[NSP.spr(" + _json.dumps(codes) + ")]},start);")
    v.rep("function start(pl){", "function start(pl,o){")
    v.rep("G={pl:pl,w:0,", "G={lang:(o&&o.sprache)||'de',pl:pl,w:0,")
    v.rep("<p style=\"margin:0;font-size:1.15rem\">'+e.d+'</p>'+", "<p style=\"margin:0;font-size:1.15rem\">'+e.d+'</p>'+(TRE[G.lang]?NSP.tl(TRE[G.lang][e.i][0]+' – '+TRE[G.lang][e.i][1],G.lang):'')+")
