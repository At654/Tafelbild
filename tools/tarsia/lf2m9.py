# -*- coding: utf-8 -*-
"""Tarsia LF2 M9 (Merkmal und Kundennutzen): Bastelbögen mit Deutsch + einer zweiten Sprache (AR, VI, TR) in jedem Viereck.
Aufruf: python3 tools/tarsia/lf2m9.py  -> _tarsia_AR.html usw.;  dann node tools/tarsia/pdf.js"""
import os, html, itertools
ROOT = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.abspath(os.path.join(ROOT, '..', '..', 'i18n', 'fonts'))
# Übersetzungen  de: (ar, vi, tr)
T = {
 'Gore-Tex-Membran': ('غشاء غور-تكس', 'màng Gore-Tex', 'Gore-Tex membran'),
 'Akku mit 5.000 mAh': ('بطارية 5000 مللي أمبير', 'pin 5.000 mAh', '5.000 mAh pil'),
 'Edelstahl': ('فولاذ مقاوم للصدأ', 'thép không gỉ', 'paslanmaz çelik'),
 'bei 40 °C waschbar': ('قابل للغسل على 40 درجة', 'giặt được ở 40 °C', '40 °C’de yıkanabilir'),
 'Energieeffizienzklasse A': ('فئة كفاءة الطاقة A', 'hạng tiết kiệm năng lượng A', 'enerji verimliliği sınıfı A'),
 'Klettverschluss': ('إغلاق لاصق (فيلكرو)', 'khóa dán (Velcro)', 'cırt cırt'),
 'rutschfeste Sohle': ('نعل مانع للانزلاق', 'đế chống trơn', 'kaymaz taban'),
 'Bio-Baumwolle': ('قطن عضوي', 'bông hữu cơ', 'organik pamuk'),
 'spülmaschinenfest': ('آمن لغسالة الصحون', 'dùng được máy rửa bát', 'bulaşık makinesinde yıkanabilir'),
 'faltbar': ('قابل للطي', 'gấp được', 'katlanabilir'),
 'LED-Leuchtmittel': ('مصباح LED', 'bóng đèn LED', 'LED ampul'),
 '3 Jahre Garantie': ('ضمان 3 سنوات', 'bảo hành 3 năm', '3 yıl garanti'),
 'Sie bleiben bei Regen trocken.': ('تبقون جافين عند المطر.', 'Anh/chị khô ráo khi trời mưa.', 'Yağmurda kuru kalırsınız.'),
 'Sie kommen ohne Aufladen durch den Tag.': ('تقضون يومكم دون إعادة شحن.', 'Anh/chị dùng cả ngày không cần sạc.', 'Gün boyu şarj etmeden idare edersiniz.'),
 'Sie haben viele Jahre Freude an dem Topf.': ('تستمتعون بالقدر سنوات طويلة.', 'Anh/chị dùng nồi vui vẻ nhiều năm.', 'Tencereyi yıllarca keyifle kullanırsınız.'),
 'Sie sparen Zeit und Geld für die Reinigung.': ('توفّرون الوقت والمال في التنظيف.', 'Anh/chị tiết kiệm thời gian và tiền giặt.', 'Temizlikte zaman ve para tasarruf edersiniz.'),
 'Sie sparen jedes Jahr Stromkosten.': ('توفّرون كل سنة تكاليف الكهرباء.', 'Mỗi năm anh/chị tiết kiệm tiền điện.', 'Her yıl elektrik masrafından tasarruf edersiniz.'),
 'Ihr Kind kann die Schuhe allein anziehen.': ('يستطيع طفلكم ارتداء الحذاء بمفرده.', 'Con anh/chị tự đi giày được.', 'Çocuğunuz ayakkabıyı kendisi giyebilir.'),
 'Sie stehen auch auf nassem Boden sicher.': ('تقفون بأمان حتى على أرض مبللة.', 'Anh/chị đứng vững cả trên sàn ướt.', 'Islak zeminde de güvenle durursunuz.'),
 'Sie tragen es mit gutem Gewissen.': ('ترتدونه بضمير مرتاح.', 'Anh/chị mặc với lương tâm thanh thản.', 'Vicdanınız rahat giyersiniz.'),
 'Sie sparen sich das Abwaschen von Hand.': ('توفّرون على أنفسكم الغسيل باليد.', 'Anh/chị khỏi phải rửa bằng tay.', 'Elde bulaşık yıkamaktan kurtulursunuz.'),
 'Sie können ihn platzsparend verstauen.': ('يمكنكم تخزينه مع توفير المساحة.', 'Anh/chị cất gọn, tiết kiệm chỗ.', 'Yer kaplamadan kaldırabilirsiniz.'),
 'Sie müssen die Lampe kaum noch wechseln.': ('نادرًا ما تحتاجون إلى تغيير المصباح.', 'Anh/chị hầu như không phải thay bóng.', 'Ampulü neredeyse hiç değiştirmezsiniz.'),
 'Sie sind lange auf der sicheren Seite.': ('تكونون في أمان لمدة طويلة.', 'Anh/chị yên tâm trong thời gian dài.', 'Uzun süre güvendesiniz.'),
}
PAIRS = [('Gore-Tex-Membran','Sie bleiben bei Regen trocken.'),('Akku mit 5.000 mAh','Sie kommen ohne Aufladen durch den Tag.'),('Edelstahl','Sie haben viele Jahre Freude an dem Topf.'),
 ('bei 40 °C waschbar','Sie sparen Zeit und Geld für die Reinigung.'),('Energieeffizienzklasse A','Sie sparen jedes Jahr Stromkosten.'),('Klettverschluss','Ihr Kind kann die Schuhe allein anziehen.'),
 ('rutschfeste Sohle','Sie stehen auch auf nassem Boden sicher.'),('Bio-Baumwolle','Sie tragen es mit gutem Gewissen.'),('spülmaschinenfest','Sie sparen sich das Abwaschen von Hand.'),
 ('faltbar','Sie können ihn platzsparend verstauen.'),('LED-Leuchtmittel','Sie müssen die Lampe kaum noch wechseln.'),('3 Jahre Garantie','Sie sind lange auf der sicheren Seite.')]
PART = {}
for a, b in PAIRS: PART[a] = b; PART[b] = a
# Quadrate wie auf dem Original-Bogen (Reihe für Reihe), Kanten (oben, rechts, unten, links); None = leer
SQ = [
 ('Edelstahl', 'Sie können ihn platzsparend verstauen.', None, 'Sie stehen auch auf nassem Boden sicher.'),
 (None, None, 'spülmaschinenfest', 'Sie kommen ohne Aufladen durch den Tag.'),
 ('Sie müssen die Lampe kaum noch wechseln.', 'Sie haben viele Jahre Freude an dem Topf.', 'Sie tragen es mit gutem Gewissen.', 'Sie sparen Zeit und Geld für die Reinigung.'),
 ('Sie bleiben bei Regen trocken.', 'rutschfeste Sohle', None, None),
 ('Sie sparen sich das Abwaschen von Hand.', None, 'Sie sind lange auf der sicheren Seite.', 'bei 40 °C waschbar'),
 (None, 'Ihr Kind kann die Schuhe allein anziehen.', '3 Jahre Garantie', None),
 ('LED-Leuchtmittel', 'Klettverschluss', None, 'Energieeffizienzklasse A'),
 ('Gore-Tex-Membran', None, 'Akku mit 5.000 mAh', 'Bio-Baumwolle'),
 ('faltbar', 'Sie sparen jedes Jahr Stromkosten.', None, None),
]
def check():
    """Löst das Puzzle (Drehungen erlaubt) – prüft, dass die Quadrate wirklich zusammenpassen."""
    rot = lambda s, k: s[k:] + s[:k]
    def ok(a, b):  # a und b stoßen aneinander
        return (a is None and b is None) or (a is not None and b is not None and PART.get(a) == b)
    sol = []
    def rec(pos, used, grid):
        if pos == 9: sol.append(list(grid)); return True
        r, c = divmod(pos, 3)
        for i in range(9):
            if i in used: continue
            for k in range(4):
                e = rot(SQ[i], k)  # (T,R,B,L)
                if r == 0 and e[0] is not None: continue
                if r == 2 and e[2] is not None: continue
                if c == 0 and e[3] is not None: continue
                if c == 2 and e[1] is not None: continue
                if r > 0 and not ok(grid[pos - 3][2], e[0]): continue
                if c > 0 and not ok(grid[pos - 1][1], e[3]): continue
                grid.append(None); grid[pos] = e
                if rec(pos + 1, used | {i}, grid): return True
                grid.pop()
        return False
    g = [None] * 0
    res = rec(0, set(), [])
    return res
LANG = {  # Kürzel: (Name, dir, Spalte in T, Anleitung)
 'AR': ('Arabisch', 'rtl', 0, 'رتّب المربعات بحيث تلتقي عند كل حافة خاصية مع فائدة الزبون المناسبة. في النهاية يتكوّن مربع كبير.', 'قص المربعات التسعة – وضع الحواف المتطابقة بجانب بعضها', 'تارسيا'),
 'VI': ('Vietnamesisch', 'ltr', 1, 'Xếp các ô vuông sao cho ở mỗi cạnh, một đặc điểm gặp đúng lợi ích của khách. Cuối cùng thành một hình vuông lớn.', 'Cắt 9 ô vuông – ghép các cạnh khớp nhau', 'Tarsia'),
 'TR': ('Türkisch', 'ltr', 2, 'Kareleri, her kenarda bir özellik ile uygun müşteri faydası buluşacak şekilde yan yana koy. Sonunda büyük bir kare oluşur.', '9 kareyi kes – birbirine uyan kenarları yan yana koy', 'Tarsia'),
}
CSS = f'''
@font-face{{font-family:"NSA";font-weight:400;src:url("file://{FONTS}/noto-sans-arabic-arabic-400-normal.woff2") format("woff2")}}
@font-face{{font-family:"NSA";font-weight:700;src:url("file://{FONTS}/noto-sans-arabic-arabic-700-normal.woff2") format("woff2")}}
@page{{size:A4;margin:0}}*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
body{{font-family:"Liberation Sans","DejaVu Sans",Arial,sans-serif;color:#1d2733}}
.page{{width:210mm;height:297mm;padding:9mm 10mm 8mm;position:relative}}
.head{{display:flex;justify-content:space-between;align-items:center;border-bottom:.6mm solid #2f6db5;padding-bottom:2mm}}
.tag{{background:#2f6db5;color:#fff;border-radius:2mm;padding:1mm 3mm;font-weight:700;font-size:10pt}}
h1{{font-size:15pt;color:#1f4e79;flex:1;margin-left:3mm}}.nm{{font-size:9pt}}
.intro{{font-size:9pt;margin:2mm 0 1mm;line-height:1.25}}.intro .t{{color:#2f6db5;font-size:8.3pt}}.intro .ar{{direction:rtl;text-align:right;font-family:"NSA",sans-serif;font-size:9.2pt}}
.grid{{display:grid;grid-template-columns:repeat(3,63.3mm);grid-template-rows:repeat(3,63.3mm);margin:2mm auto 0;width:189.9mm;border:.3mm solid #333}}
.sq{{position:relative;border:.3mm solid #333;overflow:hidden}}
.sq.a{{background:#fffbea}}.sq.b{{background:#f1f5fc}}
.sq svg{{position:absolute;inset:0;width:100%;height:100%}}
.e{{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:1.2mm}}
.e.t{{transform:rotate(180deg)}}.e.l{{transform:rotate(90deg)}}.e.r{{transform:rotate(-90deg)}}
.tx{{width:41mm;text-align:center;line-height:1.18}}
.tx .de{{font-weight:700;font-size:7.3pt}}.tx .o{{font-size:6.7pt;color:#1f4e79;margin-top:.5mm}}.tx .o.ar{{direction:rtl;font-family:"NSA",sans-serif;font-size:7.6pt;line-height:1.25}}
.foot{{position:absolute;left:10mm;right:10mm;bottom:6mm;font-size:7.5pt;color:#6b7785;display:flex;flex-direction:column;gap:1mm}}
.foot .ar{{direction:rtl;font-family:"NSA",sans-serif}}
'''
def sq_html(i, edges, col, d, rtl):
    cls = ('a' if (i + i // 3) % 2 == 0 else 'b')
    out = f'<div class="sq {cls}"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="0" y1="0" x2="100" y2="100" stroke="#c9d3e0" stroke-width=".4"/><line x1="100" y1="0" x2="0" y2="100" stroke="#c9d3e0" stroke-width=".4"/><circle cx="50" cy="50" r="1.6" fill="#b5bcc7"/></svg>'
    for side, txt in zip(('t', 'r', 'b', 'l'), edges):
        if txt is None: continue
        o = T[txt][col]
        out += f'<div class="e {side}"><div class="tx"><div class="de">{html.escape(txt)}</div><div class="o{" ar" if rtl else ""}" dir="{d}">{html.escape(o)}</div></div></div>'
    return out + '</div>'
def page(code):
    name, d, col, intro, foot, tarsia = LANG[code]
    rtl = d == 'rtl'
    sqs = ''.join(sq_html(i, e, col, d, rtl) for i, e in enumerate(SQ))
    oi = f'<div class="t{" ar" if rtl else ""}" dir="{d}">{html.escape(intro)}</div>'
    return f'''<!doctype html><html lang="de"><meta charset="utf-8"><title>Tarsia LF2 M9 DE-{code}</title><style>{CSS}</style><body><div class="page">
<div class="head"><span class="tag">LF2 · M 9</span><h1>Tarsia: Merkmal und Kundennutzen</h1><span class="nm">Name: ____________________</span></div>
<div class="intro">Lege die Quadrate so aneinander, dass an jeder Kante ein Merkmal und der passende Kundennutzen zusammenstoßen. Am Ende entsteht ein großes Quadrat. {oi}</div>
<div class="grid">{sqs}</div>
<div class="foot"><span>LF2 M9 · Verkaufsargumente – Tarsia · Deutsch + {name}</span><span>✂️ Die 9 Quadrate ausschneiden – Kanten, die zusammengehören, aneinanderlegen · <span class="{"ar" if rtl else ""}" dir="{d}">{html.escape(foot)}</span></span></div></div></body></html>'''
if __name__ == '__main__':
    assert check(), 'Puzzle nicht lösbar – Kanten falsch gelesen'
    for c in LANG:
        open(os.path.join(ROOT, f'_tarsia_{c}.html'), 'w', encoding='utf-8').write(page(c))
    print('ok, lösbar')
