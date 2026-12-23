"""Baut materials/klassenspiele/Symbole_Sudoku.pdf (Prüfungszeichen als 9x9-Bildersudoku, vier Varianten). Aufruf im Repo-Stamm."""
import random
from playwright.sync_api import sync_playwright
from daten import VARIANTEN

def cands(g,i):
    r,c=divmod(i,9); used=set(g[r*9:r*9+9])|set(g[c::9])
    for a in range(r//3*3,r//3*3+3): used|=set(g[a*9+c//3*3:a*9+c//3*3+3])
    return [n for n in range(1,10) if n not in used]
def solve(g,rnd=None,limit=2):
    best=None
    for i in range(81):
        if not g[i]:
            cs=cands(g,i)
            if best is None or len(cs)<len(best[1]): best=(i,cs)
    if best is None: return [g[:]]
    i,cs=best; out=[]
    if rnd: rnd.shuffle(cs)
    for n in cs:
        g[i]=n; out+=solve(g,rnd,limit-len(out)); g[i]=0
        if len(out)>=limit: break
    return out
def puzzle(seed,clues):
    rnd=random.Random(seed); full=solve([0]*81,rnd,1)[0]; p=full[:]
    order=list(range(81)); rnd.shuffle(order)
    for i in order:
        if sum(map(bool,p))<=clues: break
        v,p[i]=p[i],0
        if len(solve(p[:]))!=1: p[i]=v
    assert len(solve(p[:]))==1
    return p,full


SAETZE=[(puzzle(7+10*k,46),puzzle(12+10*k,34)) for k in range(len(VARIANTEN))]
def svg(z,n): return f'<svg viewBox="0 0 100 100">{z[n-1][1]}</svg>'
def grid(z,g,cls="",given=None):
    cells="".join(f'<td class="{"g" if given and given[i] else ""}">{svg(z,n) if n else ""}</td>'+("</tr><tr>" if i%9==8 else "") for i,n in enumerate(g))
    cols='<colgroup><col span="3"></colgroup>'*3
    return f'<table class="s {cls}">{cols}<tbody><tr>{cells}</tr></tbody></table>'
def seiten(k):
    _,titel,z=VARIANTEN[k]; (leicht,l1),(mittel,l2)=SAETZE[k]; v="ABCD"[k]
    legend='<div class="leg">'+"".join(f'<div>{svg(z,i+1)}<span><b>{i+1} {e[0]}</b><br>{e[2]}</span></div>' for i,e in enumerate(z))+'</div>'
    def blatt(stufe,p): return f'''<section><p class="name">Name: ______________________ &nbsp; Klasse: ________</p><h1>Zeichen-Sudoku {v}: {titel} – {stufe}</h1>
<p class="auf">In jeder <b>Reihe</b>, jeder <b>Spalte</b> und jedem <b>3 × 3 Feld</b> kommt jedes Zeichen genau <b>einmal</b> vor.<br>Du kannst das Zeichen malen <u>oder</u> seine Nummer schreiben.</p>{grid(z,p)}{legend}</section>'''
    words="".join(f'<tr><td>{svg(z,i+1)}</td><td><b>{e[0]}</b></td>'+"".join(f'<td dir="auto">{w}</td>' for w in e[3])+'</tr>' for i,e in enumerate(z))
    return (blatt("Stufe 1",leicht)+blatt("Stufe 2",mittel)
      +f'<section class="wl"><h1>Wortliste {v}: {titel}</h1><table class="w"><tr><th>Zeichen</th><th>Deutsch</th><th>Tiếng Việt</th><th>Português</th><th>العربية</th><th>Español</th><th>Українська</th><th>Русский</th><th>Türkçe</th></tr>{words}</table></section>'
      +f'<section><h1>Lösungen {v}: {titel}</h1><h2>Stufe 1</h2>{grid(z,l1,"lsg",leicht)}<h2>Stufe 2</h2>{grid(z,l2,"lsg",mittel)}</section>')
html=f'''<meta charset="utf-8"><style>
@page{{size:A4;margin:10mm 12mm}} body{{font-family:Arial,sans-serif;margin:0;font-size:11pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
@page quer{{size:A4 landscape;margin:8mm}} .wl{{page:quer}} section{{break-after:page}} section:last-child{{break-after:auto}}
h1{{font-size:15pt;text-align:center;margin:1mm 0}} h2{{font-size:13pt;text-align:center;margin:3mm 0 1mm}}
.name{{text-align:right;margin:0}} .auf{{text-align:center;margin:1mm 0 4mm;line-height:1.4}}
table.s{{border-collapse:collapse;border:3px solid #000;margin:0 auto}} .s colgroup{{border:3px solid #000}}
.s tbody tr:nth-child(3n){{border-bottom:3px solid #000}}
.s td{{width:19.5mm;height:19.5mm;border:1px solid #000;padding:0;text-align:center;vertical-align:middle}}
.s svg{{width:16mm;height:16mm;display:block;margin:auto}}
.lsg td{{width:11mm;height:11mm}} .lsg svg{{width:9mm;height:9mm}} .lsg td.g{{background:#ddd}}
.leg{{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin-top:5mm;font-size:9pt}}
.leg div{{display:flex;gap:2mm;align-items:center;border:1px solid #999;padding:1.5mm}} .leg svg{{width:11mm;height:11mm;flex:none}}
table.w{{border-collapse:collapse;width:99.6%;margin:3mm auto 0;font-size:9.5pt}} .w td,.w th{{border:1px solid #777;padding:1.2mm .8mm;text-align:center;overflow-wrap:break-word}} .w svg{{width:11mm;height:11mm}}
</style>
{''.join(seiten(k) for k in range(len(VARIANTEN)))}'''
if __name__=="__main__":
    with sync_playwright() as pw:
        b=pw.chromium.launch(); pg=b.new_page(); pg.set_content(html)
        pg.pdf(path="materials/klassenspiele/Symbole_Sudoku.pdf",format="A4",print_background=True,prefer_css_page_size=True); b.close()
