"""Baut materials/klassenspiele/Symbole_Sudoku.pdf (Prüfungszeichen als 9x9-Bildersudoku). Aufruf im Repo-Stamm."""
import random
from playwright.sync_api import sync_playwright

S='stroke="#000" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"'
T='font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle"'
BOTTICH=f'<path d="M10 30 L22 84 H78 L90 30" {S}/><path d="M10 34 q10 10 20 0 t20 0 t20 0 t20 0" {S}/><text x="50" y="70" font-size="26" {T}>30</text>'
SYM=[
 ("Waschen 30 °C",BOTTICH,"Höchstens mit 30 Grad waschen.",
  ["Giặt ở 30 °C","Lavar a 30 °C","الغسل بدرجة ٣٠","Lavar a 30 °C","Прати при 30 °C"]),
 ("Bügeln",f'<path d="M10 76 H90 V60 C88 40 74 36 56 36 H32 M10 76 C14 56 30 52 90 52" {S}/><circle cx="50" cy="65" r="5"/>',"Bügeln erlaubt (1 Punkt: nicht heiß).",
  ["Là (ủi)","Passar a ferro","الكي","Planchar","Прасувати"]),
 ("Trockner",f'<rect x="14" y="14" width="72" height="72" {S}/><circle cx="50" cy="50" r="29" {S}/><circle cx="50" cy="50" r="6"/>',"Darf in den Trockner.",
  ["Máy sấy","Máquina de secar","مجفف الملابس","Secadora","Сушильна машина"]),
 ("Recycling 04 PE-LD",f'<path d="M36 30 L50 10 L66 34 M76 48 L88 66 L60 70 M40 70 L12 66 L28 40" {S}/><path d="M66 34 l-13 -2 M66 34 l2 -13 M60 70 l9 -10 M60 70 l10 9 M28 40 l1 13 M28 40 l-12 6" {S}/><text x="50" y="55" font-size="24" {T}>04</text><text x="50" y="95" font-size="19" {T}>PE-LD</text>',"Folie aus PE-LD: sortenrein recyceln.",
  ["Tái chế","Reciclagem","إعادة التدوير","Reciclaje","Переробка"]),
 ("Zerbrechlich",f'<path d="M26 12 H74 C74 42 66 54 50 54 C34 54 26 42 26 12 Z M50 54 V86 M32 88 H68" {S}/><path d="M56 14 L46 28 L56 34 L48 46" {S}/>',"Vorsicht, die Ware kann brechen.",
  ["Dễ vỡ","Frágil","قابل للكسر","Frágil","Крихке"]),
 ("Vor Nässe schützen",f'<path d="M10 54 C14 6 86 6 90 54 Z" fill="#000"/><path d="M50 54 V82 q0 11 -12 9" {S}/><path d="M22 66 l-4 12 M74 66 l-4 12 M88 66 l-4 12" {S}/>',"Das Paket muss trocken bleiben.",
  ["Tránh ẩm ướt","Proteger da humidade","يحفظ من البلل","Proteger de la humedad","Берегти від вологи"]),
 ("Erste Hilfe",'<rect x="12" y="12" width="76" height="76" rx="6" fill="#555"/><path d="M40 22 H60 V40 H78 V60 H60 V78 H40 V60 H22 V40 H40 Z" fill="#fff"/>',"Rettungszeichen (grün): Hier gibt es Hilfe.",
  ["Sơ cứu","Primeiros socorros","إسعافات أولية","Primeros auxilios","Перша допомога"]),
 ("Rauchen verboten",f'<circle cx="50" cy="50" r="39" fill="none" stroke="#000" stroke-width="9"/><rect x="24" y="52" width="40" height="10" fill="#000"/><rect x="68" y="52" width="8" height="10" fill="#000"/><path d="M62 46 c-12 -8 10 -10 0 -22" {S}/><path d="M22 22 L78 78" stroke="#000" stroke-width="9"/>',"Verbotszeichen (rot): Hier nicht rauchen.",
  ["Cấm hút thuốc","Proibido fumar","ممنوع التدخين","Prohibido fumar","Палити заборонено"]),
 ("Warnung",'<path d="M50 8 L94 86 H6 Z" fill="#ccc" stroke="#000" stroke-width="8" stroke-linejoin="round"/><rect x="45" y="34" width="10" height="28" fill="#000"/><circle cx="50" cy="73" r="6"/>',"Warnzeichen (gelb): Achtung, Gefahr!",
  ["Cảnh báo","Aviso de perigo","تحذير","Advertencia","Попередження"]),
]
def svg(i): return f'<svg viewBox="0 0 100 100">{SYM[i-1][1]}</svg>'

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

def grid(g,cls="",given=None):
    cells="".join(f'<td class="{"g" if given and given[i] else ""}">{svg(n) if n else ""}</td>'+("</tr><tr>" if i%9==8 else "") for i,n in enumerate(g))
    cols='<colgroup><col span="3"></colgroup>'*3
    return f'<table class="s {cls}">{cols}<tbody><tr>{cells}</tr></tbody></table>'
legend='<div class="leg">'+"".join(f'<div>{svg(i+1)}<span><b>{i+1} {n}</b><br>{e}</span></div>' for i,(n,_,e,_) in enumerate(SYM))+'</div>'
def blatt(titel,p):
    return f'''<section><p class="name">Name: ______________________ &nbsp; Klasse: ________</p><h1>{titel}</h1>
<p class="auf">Fülle das Raster aus. In jeder <b>Reihe</b>, in jeder <b>Spalte</b> und in jedem <b>3 × 3 Feld</b> kommt jedes Zeichen genau <b>einmal</b> vor.<br>Du kannst das Zeichen malen <u>oder</u> seine Nummer schreiben.</p>{grid(p)}{legend}</section>'''

leicht,l1=puzzle(7,46); mittel,l2=puzzle(12,34)
words="".join(f'<tr><td>{svg(i+1)}</td><td><b>{n}</b></td>'+"".join(f'<td dir="auto">{w}</td>' for w in t)+'</tr>' for i,(n,_,_,t) in enumerate(SYM))
html=f'''<meta charset="utf-8"><style>
@page{{size:A4;margin:10mm 12mm}} body{{font-family:Arial,sans-serif;margin:0;font-size:11pt}}
section{{break-after:page}} section:last-child{{break-after:auto}}
h1{{font-size:17pt;text-align:center;margin:1mm 0}} h2{{font-size:13pt;text-align:center;margin:3mm 0 1mm}}
.name{{text-align:right;margin:0}} .auf{{text-align:center;margin:1mm 0 4mm;line-height:1.4}}
table.s{{border-collapse:collapse;border:3px solid #000;margin:0 auto}} .s colgroup{{border:3px solid #000}}
.s tbody tr:nth-child(3n){{border-bottom:3px solid #000}}
.s td{{width:19.5mm;height:19.5mm;border:1px solid #000;padding:0;text-align:center;vertical-align:middle}}
.s svg{{width:16mm;height:16mm;display:block;margin:auto}}
.lsg td{{width:11mm;height:11mm}} .lsg svg{{width:9mm;height:9mm}} .lsg td.g{{background:#ddd}}
.leg{{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin-top:5mm;font-size:9pt}}
.leg div{{display:flex;gap:2mm;align-items:center;border:1px solid #999;padding:1.5mm}} .leg svg{{width:11mm;height:11mm;flex:none}}
table.w{{border-collapse:collapse;width:100%;font-size:10pt;margin-top:4mm}} .w td,.w th{{border:1px solid #777;padding:2mm;text-align:center}} .w svg{{width:13mm;height:13mm}}
</style>
{blatt("Zeichen-Sudoku – Stufe 1 (leicht)",leicht)}
{blatt("Zeichen-Sudoku – Stufe 2 (für Profis)",mittel)}
<section><h1>Wortliste: Zeichen in meiner Sprache</h1><table class="w"><tr><th>Zeichen</th><th>Deutsch</th><th>Tiếng Việt</th><th>Português</th><th>العربية</th><th>Español</th><th>Українська</th></tr>{words}</table></section>
<section><h1>Lösungen (für die Lehrkraft)</h1><h2>Stufe 1</h2>{grid(l1,"lsg",leicht)}<h2>Stufe 2</h2>{grid(l2,"lsg",mittel)}</section>'''
if __name__=="__main__":
    with sync_playwright() as pw:
        b=pw.chromium.launch(); pg=b.new_page(); pg.set_content(html)
        pg.pdf(path="materials/klassenspiele/Symbole_Sudoku.pdf",format="A4",print_background=True,prefer_css_page_size=True); b.close()
