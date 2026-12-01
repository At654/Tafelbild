# -*- coding: utf-8 -*-
"""Baut die 20 Warenkarten (LF 2 Modul 10, Doppelstunde 2) als HTML (6 Karten pro A4-Seite, 2x3, gestrichelte Schnittlinien) + Lösungsblatt.
   Aufruf:  python3 tools/lf2m10/waren.py   -> schreibt tools/lf2m10/_waren.html und _loesung.html
   PDF:     node tools/lf2m10/pdf.js        (Playwright, A4)"""
import os,html
ROOT=os.path.dirname(os.path.abspath(__file__))
FONTS=os.path.abspath(os.path.join(ROOT,'..','..','i18n','fonts'))

# Piktogramme (eigene SVGs, 200x200) – wo es kein passendes Emoji gibt
def svg(inner): return f'<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">{inner}</svg>'
S='stroke="#1f2a44" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'
SV={
'waschmaschine':svg(f'<rect x="30" y="20" width="140" height="165" rx="12" fill="#e8eef7" {S}/><rect x="42" y="30" width="116" height="26" rx="6" fill="#fff" {S}/><circle cx="62" cy="43" r="6" fill="#e63946"/><circle cx="82" cy="43" r="6" fill="#2a9d8f"/><circle cx="100" cy="122" r="48" fill="#a8dadc" {S}/><circle cx="100" cy="122" r="32" fill="#457b9d" {S}/><path d="M78 125q11-14 22 0t22 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
'kuehlschrank':svg(f'<rect x="50" y="12" width="100" height="178" rx="10" fill="#e8eef7" {S}/><line x1="50" y1="78" x2="150" y2="78" {S}/><line x1="66" y1="38" x2="66" y2="62" {S}/><line x1="66" y1="96" x2="66" y2="136" {S}/><circle cx="125" cy="30" r="5" fill="#2a9d8f"/>'),
'mikrowelle':svg(f'<rect x="12" y="50" width="176" height="110" rx="12" fill="#e8eef7" {S}/><rect x="26" y="64" width="102" height="82" rx="8" fill="#a8dadc" {S}/><circle cx="158" cy="80" r="12" fill="#fff" {S}/><rect x="146" y="106" width="24" height="12" rx="4" fill="#e63946" stroke="#1f2a44" stroke-width="4"/><rect x="146" y="126" width="24" height="12" rx="4" fill="#fff" stroke="#1f2a44" stroke-width="4"/>'),
'staubsauger':svg(f'<circle cx="75" cy="130" r="48" fill="#e8eef7" {S}/><circle cx="75" cy="130" r="14" fill="#457b9d" {S}/><path d="M118 112 Q158 90 150 48 L178 30" fill="none" {S}/><rect x="166" y="22" width="26" height="14" rx="5" fill="#e63946" {S}/><rect x="20" y="172" width="150" height="14" rx="7" fill="#2a9d8f" {S}/>'),
'buerostuhl':svg(f'<rect x="58" y="14" width="84" height="76" rx="14" fill="#2a9d8f" {S}/><rect x="52" y="96" width="96" height="26" rx="10" fill="#2a9d8f" {S}/><line x1="100" y1="122" x2="100" y2="158" {S}/><path d="M50 184 L100 158 L150 184" fill="none" {S}/><circle cx="48" cy="188" r="8" fill="#1f2a44"/><circle cx="152" cy="188" r="8" fill="#1f2a44"/><circle cx="100" cy="190" r="8" fill="#1f2a44"/>'),
'kaffeevollautomat':svg(f'<rect x="34" y="14" width="132" height="172" rx="12" fill="#e8eef7" {S}/><rect x="50" y="30" width="100" height="40" rx="6" fill="#1f2a44"/><circle cx="66" cy="50" r="6" fill="#2a9d8f"/><rect x="86" y="46" width="52" height="8" rx="4" fill="#a8dadc"/><rect x="82" y="84" width="36" height="24" rx="4" fill="#9a6a3a" {S}/><rect x="64" y="128" width="72" height="50" rx="6" fill="#fff" {S}/><path d="M78 135h44v22q-22 14-44 0z" fill="#8a5a2b"/>'),
'gartengrill':svg(f'<path d="M26 92 A74 74 0 0 0 174 92 Z" fill="#e63946" {S}/><line x1="20" y1="92" x2="180" y2="92" {S}/><line x1="64" y1="142" x2="50" y2="190" {S}/><line x1="136" y1="142" x2="150" y2="190" {S}/><line x1="100" y1="168" x2="100" y2="190" {S}/><path d="M72 76 q-8-24 8-40 q-2 18 14 26 q4-18 16-26 q4 22-6 36" fill="#f4a261" stroke="#1f2a44" stroke-width="4" stroke-linejoin="round"/>'),
'bohrmaschine':svg(f'<rect x="24" y="48" width="104" height="48" rx="12" fill="#f4a261" {S}/><rect x="128" y="62" width="30" height="20" rx="4" fill="#cfd6e2" {S}/><rect x="158" y="68" width="30" height="8" rx="3" fill="#8d99ae" {S}/><path d="M52 96 L44 168 Q44 178 54 178 L78 178 Q88 178 90 168 L98 96" fill="#1f2a44" {S}/><circle cx="76" cy="68" r="8" fill="#fff" {S}/>'),
}
# (de, ar, tr, vi, Preis, Jahre, Piktogramm-Emoji oder svg-Schlüssel, Farbe)
W=[
("Matratze","مرتبة","Yatak","Nệm",690,10,"🛏️","#dbe7ff"),
("Winterjacke","جاكيت شتوي","Kışlık mont","Áo khoác mùa đông",249,5,"🧥","#e2f0ff"),
("Kaffeevollautomat","آلة قهوة أوتوماتيكية","Tam otomatik kahve makinesi","Máy pha cà phê tự động",549,7,"svg:kaffeevollautomat","#f6e8da"),
("Wanderschuhe","أحذية للمشي في الجبال","Trekking ayakkabısı","Giày đi bộ đường dài",189,4,"🥾","#e4f2dc"),
("Waschmaschine","غسالة","Çamaşır makinesi","Máy giặt",599,12,"svg:waschmaschine","#ddeaf7"),
("Kinderfahrrad","دراجة أطفال","Çocuk bisikleti","Xe đạp trẻ em",299,3,"🚲","#ffe9d6"),
("Smartphone","هاتف ذكي","Akıllı telefon","Điện thoại thông minh",899,3,"📱","#e8e1ff"),
("Bürostuhl","كرسي مكتب","Ofis koltuğu","Ghế văn phòng",420,10,"svg:buerostuhl","#dcf3ee"),
("Laptop","حاسوب محمول","Dizüstü bilgisayar","Máy tính xách tay",799,4,"💻","#e6e9f2"),
("Fernseher","تلفزيون","Televizyon","Ti vi",649,8,"📺","#efe3f4"),
("Staubsauger","مكنسة كهربائية","Elektrikli süpürge","Máy hút bụi",279,8,"svg:staubsauger","#fde8e6"),
("Sofa","أريكة","Kanepe","Ghế sofa",1290,12,"🛋️","#f7ecd6"),
("Rucksack","حقيبة ظهر","Sırt çantası","Ba lô",89,6,"🎒","#fbe3d3"),
("Armbanduhr","ساعة يد","Kol saati","Đồng hồ đeo tay",129,10,"⌚","#e5ecf5"),
("Kopfhörer","سماعات رأس","Kulaklık","Tai nghe",149,3,"🎧","#e9e4fb"),
("Mikrowelle","ميكروويف","Mikrodalga fırın","Lò vi sóng",99,10,"svg:mikrowelle","#e3f1ec"),
("Kühlschrank","ثلاجة","Buzdolabı","Tủ lạnh",549,12,"svg:kuehlschrank","#dff0f7"),
("Gartengrill","شواية حدائق","Bahçe mangalı","Bếp nướng ngoài trời",349,8,"svg:gartengrill","#fbe6d9"),
("Koffer","حقيبة سفر","Bavul","Va li",159,8,"🧳","#f3e6d6"),
("Bohrmaschine","مثقاب كهربائي","Matkap","Máy khoan",129,10,"svg:bohrmaschine","#fbefd3"),
]
def eur(n): return f'{n:,.0f}'.replace(',','.')+' €'
def eur2(x): return f'{x:,.2f}'.replace(',','X').replace('.',',').replace('X','.')+' €'
def pic(p):
    return SV[p[4:]] if p.startswith('svg:') else f'<div class="emo">{p}</div>'
def jahre(n):
    return (f'{n} Jahre', f'{n} سنوات', f'{n} yıl', f'{n} năm')
CSS=f'''
@font-face{{font-family:"NSA";font-weight:400;src:url("file://{FONTS}/noto-sans-arabic-arabic-400-normal.woff2") format("woff2")}}
@font-face{{font-family:"NSA";font-weight:700;src:url("file://{FONTS}/noto-sans-arabic-arabic-700-normal.woff2") format("woff2")}}
@page{{size:A4;margin:0}}
*{{box-sizing:border-box}}
body{{margin:0;font-family:"Liberation Sans","DejaVu Sans",Arial,sans-serif;color:#14213d}}
.seite{{width:210mm;height:297mm;padding:5mm;page-break-after:always;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);overflow:hidden}}
.k{{border:.35mm dashed #000;padding:2.6mm 3mm;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}}
.top{{display:flex;justify-content:space-between;align-items:center;font-size:6.5pt;color:#000;font-weight:700}}
.top .nr{{background:#fff;color:#000;border:.5mm solid #000;border-radius:99px;padding:.6mm 3mm;font-size:8pt}}
.mid{{display:flex;gap:3mm;align-items:center;margin:2mm 0 2.4mm}}
.bild{{background:#fff!important;border:.7mm solid #000;filter:grayscale(1) contrast(1.15);flex:none;width:32mm;height:32mm;border-radius:6mm;display:flex;align-items:center;justify-content:center;padding:2mm}}
.emo{{font-family:"Noto Color Emoji";font-size:21mm;line-height:1}}
.name{{flex:1;min-width:0}}
.name .de{{font-size:17pt;font-weight:800;line-height:1.05}}
.name .l{{font-size:10.5pt;font-weight:700;color:#000;margin-top:.5mm;line-height:1.15}}
.ar{{direction:rtl;font-family:"NSA","DejaVu Sans",sans-serif;font-size:13pt!important}}
.row{{display:flex;gap:2.5mm;align-items:stretch}}
.preis{{flex:none;width:33mm;text-align:center;font-size:27pt;font-weight:800;color:#000;line-height:1;display:flex;flex-direction:column;justify-content:center}}
.preis small{{display:block;font-size:7pt;color:#000;font-weight:700;margin-top:1.2mm;line-height:1.2}}
.dauer{{flex:1;min-width:0;background:#fff;border:.9mm solid #000;border-radius:2.5mm;padding:1.2mm 2mm;text-align:center}}
.dauer .de{{font-size:8.5pt;font-weight:800}}
.dauer .j{{font-size:16pt;font-weight:800;color:#000;line-height:1.1}}
.dauer .l{{font-size:7.4pt;font-weight:700;color:#000;line-height:1.25}}
table{{border-collapse:collapse;width:100%;margin-top:auto;table-layout:fixed}}
th{{background:#e3e3e3;color:#000;padding:1mm 1mm;font-size:7pt;vertical-align:top;border:.35mm solid #000;line-height:1.2}}
th .a{{direction:rtl;font-family:"NSA",sans-serif;font-size:7.5pt}}
td{{height:15mm;border:.35mm solid #14213d;background:#fff}}
'''
HEAD='''<table><tr><th><b>Preis</b><br><span class="a">السعر</span> · Fiyat · Giá</th><th><b>pro Jahr</b><br><span class="a">في السنة</span> · Yıllık · Mỗi năm</th><th><b>pro Monat</b><br><span class="a">في الشهر</span> · Aylık · Mỗi tháng</th><th><b>pro Tag</b><br><span class="a">في اليوم</span> · Günlük · Mỗi ngày</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>'''
def karte(i,w):
    de,ar,tr,vi,preis,j,p,col=w
    jd,ja,jt,jv=jahre(j)
    return f'''<div class="k">
<div class="top"><span>LF 2 · Modul 10 · Cent pro Tag</span><span class="nr">Warenkarte {i} / 20</span></div>
<div class="mid"><div class="bild" style="background:{col}">{pic(p)}</div>
<div class="name"><div class="de">{html.escape(de)}</div><div class="l ar">{ar}</div><div class="l">{tr}</div><div class="l">{vi}</div></div></div>
<div class="row"><div class="preis">{eur(preis)}<small>Preis · <span class="ar" style="font-size:7.5pt!important">السعر</span> · Fiyat · Giá</small></div>
<div class="dauer"><div class="de">Übliche Nutzungsdauer</div><div class="j">{jd}</div>
<div class="l ar" style="font-size:9pt!important">مدة الاستخدام المعتادة: {ja}</div><div class="l">Olağan kullanım süresi: {jt}</div><div class="l">Thời gian sử dụng thông thường: {jv}</div></div></div>
{HEAD}
</div>'''
def seiten():
    return ''.join('<section class="seite">'+''.join(karte(k+n+1,w) for n,w in enumerate(W[k:k+6]))+'</section>' for k in range(0,len(W),6))
open(os.path.join(ROOT,'_waren.html'),'w',encoding='utf-8').write('<!doctype html><html lang="de"><meta charset="utf-8"><title>Warenkarten LF2 M10</title><style>'+CSS+'</style><body>'+seiten()+'</body></html>')
# Lösungsblatt
rows=''.join(f'<tr><td>{i+1}</td><td>{html.escape(w[0])}</td><td>{eur(w[4])}</td><td>{w[5]}</td><td>{eur2(w[4]/w[5])}</td><td>{eur2(w[4]/w[5]/12)}</td><td>{round(w[4]/w[5]/365*100)} Cent</td></tr>' for i,w in enumerate(W))
LCSS=CSS+'''.l1{padding:14mm}h1{font-size:20pt;margin:0 0 3mm}table.l{width:100%;table-layout:auto;margin:4mm 0}table.l th{background:#14213d;color:#fff;font-size:10pt;padding:2mm 3mm;text-align:left}table.l td{height:auto;padding:2mm 3mm;border:1px solid #9aa6b4;font-size:10.5pt}p{font-size:10.5pt;line-height:1.45;margin:2mm 0}'''
open(os.path.join(ROOT,'_loesung.html'),'w',encoding='utf-8').write(f'''<!doctype html><html lang="de"><meta charset="utf-8"><title>Lösungen Warenkarten</title><style>{LCSS}</style><body><section class="l1" style="width:210mm;padding:14mm">
<h1>LF 2 · Modul 10 · Warenkarten – Lösungen (nur für die Lehrkraft)</h1>
<p>Verkleinerungsmethode (Divisionsmethode): Preis : Jahre = pro Jahr · pro Jahr : 12 = pro Monat · pro Jahr : 365 = pro Tag (gerundet).</p>
<table class="l"><tr><th>Karte</th><th>Ware</th><th>Preis</th><th>Jahre</th><th>pro Jahr</th><th>pro Monat</th><th>pro Tag</th></tr>{rows}</table>
<p><b>Stolperstellen für die Klasse:</b> Smartphone (Karte 7), Laptop (9), Kopfhörer (15) und Kinderfahrrad (6): Die Nutzungsdauer ist kurz oder wird vom Kind bestimmt – auf zehn Jahre zu rechnen wäre unehrlich. Frage: „Ab welcher Nutzungsdauer würdet ihr als Kunde misstrauisch?“</p>
<p>Zu den acht Original-Karten aus dem Einstiegsmaterial (Karten 1–8) kommen zwölf neue Waren. Die Nutzungsdauern sind übliche, runde Annahmen für den Unterricht.</p></section></body></html>''')
print('ok')
