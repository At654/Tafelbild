# -*- coding: utf-8 -*-
"""Bastelbogen LF2 M4–M15 „Die Treppe des Verkaufsgesprächs“ – Schwarz-Weiß-Druck.

Erzeugt (Ordner materials/bastelboegen/LF_02/):
  LF2_M04_M15_Bastelbogen_Treppe_des_Verkaufsgespraechs.pdf        Lehrerseite (A4 hoch) + Treppe + Schnittbogen (A4 quer)
  LF2_M04_M15_Bastelbogen_Treppe_des_Verkaufsgespraechs_V26_2.pdf   Klassensatz V26-2: Treppe + Schnittbogen + Sprachhilfe (DE · VI · AR · TR)
  LF2_M04_M15_Treppe_des_Verkaufsgespraechs_Smartboard.pdf          Smartboard 16:9: S. 1 „So sieht es am Ende aus“, S. 2 Lösung

Aufruf:  python3 tools/bastelboegen/lf2_treppe/build.py      (Repo-Ordner; braucht Node + Playwright)
"""
import os, subprocess, html, tempfile, json

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(ROOT, 'materials', 'bastelboegen', 'LF_02')
BASE = 'LF2_M04_M15_Bastelbogen_Treppe_des_Verkaufsgespraechs'
SMART = 'LF2_M04_M15_Treppe_des_Verkaufsgespraechs_Smartboard'
E = html.escape

# ---------------------------------------------------------------- Inhalte
# Phasen in richtiger Reihenfolge: (Emoji, Deutsch, VI, AR, TR, Buchstabe des passenden Satzes)
PHASEN = [
    ('👋', 'Kontakt aufnehmen', 'tiếp cận khách hàng', 'التواصل مع الزبون', 'temas kurmak', 'B'),
    ('❓', 'Bedarf ermitteln', 'tìm hiểu nhu cầu', 'تحديد الحاجة', 'ihtiyacı belirlemek', 'F'),
    ('🧥', 'Ware vorlegen', 'giới thiệu hàng', 'عرض السلعة', 'ürünü göstermek', 'D'),
    ('💡', 'Verkaufs­argumente nennen', 'nêu lý lẽ bán hàng', 'ذكر حجج البيع', 'satış argümanlarını söylemek', 'A'),
    ('💶', 'Preis nennen', 'nói giá', 'ذكر السعر', 'fiyatı söylemek', 'H'),
    ('🤔', 'Einwände behandeln', 'xử lý phản đối', 'التعامل مع الاعتراضات', 'itirazlara cevap vermek', 'E'),
    ('➕', 'Ergänzungen anbieten', 'giới thiệu hàng bổ sung', 'تقديم منتجات مكمّلة', 'tamamlayıcı ürün önermek', 'I'),
    ('🤝', 'Kauf abschließen', 'chốt việc mua hàng', 'إتمام الشراء', 'satışı tamamlamak', 'C'),
    ('😊', 'Verab\u00adschieden und Service', 'chào tạm biệt và dịch vụ', 'التوديع والخدمة', 'uğurlamak ve hizmet', 'G'),
]
# Reihenfolge der Klappen auf dem Schnittbogen (gemischt, wie bisher): Stufennummern
KLAPPEN_MIX = [5, 1, 8, 3, 9, 6, 2, 7, 4]

# Satz-Kärtchen: Buchstabe -> (Deutsch, VI, AR, TR)
SAETZE = {
    'A': ('Die Jacke ist wasser­dicht – so bleiben Sie auch bei Regen trocken.',
          'Áo khoác không thấm nước – trời mưa anh/chị vẫn khô ráo.',
          'السترة مقاومة للماء – فتبقى جافًا حتى تحت المطر.',
          'Ceket su geçirmez – yağmurda bile kuru kalırsınız.'),
    'B': ('Guten Tag! Schauen Sie sich gern in Ruhe um.',
          'Xin chào! Anh/chị cứ thoải mái xem hàng nhé.',
          'مرحبًا! تفضّل بالتجوّل براحتك.',
          'İyi günler! Rahatça bakabilirsiniz.'),
    'C': ('Möchten Sie die Jacke in Blau oder in Schwarz?',
          'Anh/chị muốn lấy áo màu xanh hay màu đen?',
          'هل تريد السترة باللون الأزرق أم الأسود؟',
          'Ceketi mavi mi yoksa siyah mı istersiniz?'),
    'D': ('Hier habe ich zwei Modelle für Sie. Fühlen Sie mal das Material.',
          'Đây là hai mẫu cho anh/chị. Anh/chị sờ thử chất liệu nhé.',
          'إليك موديلين. المس القماش.',
          'Size iki model getirdim. Kumaşa bir dokunun.'),
    'E': ('Ja, der Preis ist höher. Dafür ist die Jacke sehr robust.',
          'Vâng, giá cao hơn. Nhưng áo khoác rất bền.',
          'نعم، السعر أعلى. لكن السترة متينة جدًا.',
          'Evet, fiyatı daha yüksek. Ama ceket çok dayanıklı.'),
    'F': ('Wofür möchten Sie die Jacke tragen?',
          'Anh/chị muốn mặc áo khoác vào dịp nào?',
          'لأي غرض تريد ارتداء السترة؟',
          'Ceketi ne için giymek istiyorsunuz?'),
    'G': ('Vielen Dank für Ihren Einkauf! Bei Fragen kommen Sie gern wieder.',
          'Cảm ơn anh/chị đã mua hàng! Có thắc mắc cứ quay lại nhé.',
          'شكرًا لتسوّقك! إذا كانت لديك أسئلة فمرحبًا بعودتك.',
          'Alışverişiniz için teşekkürler! Sorunuz olursa yine bekleriz.'),
    'H': ('Die wasser­dichte Jacke kostet 89 Euro – und hält viele Jahre.',
          'Áo khoác không thấm nước giá 89 euro – và dùng được nhiều năm.',
          'السترة المقاومة للماء سعرها 89 يورو – وتدوم سنوات طويلة.',
          'Su geçirmez ceket 89 euro – ve uzun yıllar dayanır.'),
    'I': ('Dazu passt ein Imprägnier­spray, damit die Jacke lange dicht bleibt.',
          'Kèm theo là bình xịt chống thấm để áo chống nước được lâu.',
          'يناسبها بخاخ عازل للماء لتبقى السترة مقاومة للماء طويلًا.',
          'Yanına su itici sprey uyar; ceket uzun süre su geçirmez kalır.'),
}

T = {  # Texte: (DE, VI, AR, TR)
    'auftrag': ('Klebe die Klappen in der richtigen Reihenfolge auf die Treppe. Klebe unter jede Klappe den passenden Satz.',
                'Dán các nắp gập lên cầu thang theo đúng thứ tự. Dán câu phù hợp dưới mỗi nắp.',
                'الصق الأغطية على الدرج بالترتيب الصحيح. الصق تحت كل غطاء الجملة المناسبة.',
                'Kapakları merdivene doğru sırayla yapıştır. Her kapağın altına uygun cümleyi yapıştır.'),
    'kleben': ('Die Klappen nur oben auf der Rückseite festkleben (oberer Rand, ca. 1 cm). So kannst du sie am Ende hochklappen und den Satz darunter lesen.',
               'Chỉ bôi keo ở mép trên mặt sau của nắp (khoảng 1 cm). Như vậy cuối cùng bạn có thể lật nắp lên và đọc câu bên dưới.',
               'ضع الغراء على الحافة العلوية فقط من ظهر الغطاء (حوالي 1 سم). هكذا يمكنك في النهاية رفع الغطاء وقراءة الجملة تحته.',
               'Kapakları sadece arka yüzün üst kenarından yapıştır (yaklaşık 1 cm). Böylece sonunda kapağı kaldırıp altındaki cümleyi okuyabilirsin.'),
    'ziel': ('zufriedene Kunden', 'khách hàng hài lòng', 'زبائن راضون', 'memnun müşteriler'),
    'klappen': ('Klappen (Phasen)', 'nắp gập (các giai đoạn)', 'الأغطية (المراحل)', 'kapaklar (aşamalar)'),
    'saetze': ('Satz-Kärtchen', 'thẻ câu', 'بطاقات الجمل', 'cümle kartları'),
    'hilfe': ('Sprachhilfe: Die Sätze in deiner Sprache', 'Hỗ trợ ngôn ngữ: các câu bằng tiếng của bạn',
              'مساعدة لغوية: الجمل بلغتك', 'Dil yardımı: cümleler kendi dilinde'),
}

# ---------------------------------------------------------------- CSS
CSS = r'''
@page { margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: 'Noto Sans', 'DejaVu Sans', sans-serif; color: #000; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.ar { font-family: 'Noto Sans Arabic', 'Noto Sans', sans-serif; direction: rtl; unicode-bidi: isolate; }
.emo { font-family: 'Noto Color Emoji'; filter: grayscale(1) contrast(1.15); }
.page { position: relative; overflow: hidden; page-break-after: always; break-after: page; }
.page:last-child { page-break-after: auto; break-after: auto; }
.quer { width: 297mm; height: 210mm; padding: 8mm 10mm; }
.hoch { width: 210mm; height: 297mm; padding: 10mm 12mm; page: hoch; }
.kopf { display: flex; align-items: center; gap: 4mm; border-bottom: 0.6mm solid #000; padding-bottom: 2mm; }
.badge { border: 0.4mm solid #000; border-radius: 2mm; padding: 0.6mm 2.4mm; font-weight: 700; font-size: 10.5pt; }
.titel { font-weight: 700; font-size: 17pt; flex: 1; }
.name { font-size: 10.5pt; }
.seite { font-size: 9.5pt; margin-left: 4mm; }
.fuss { position: absolute; left: 10mm; right: 10mm; bottom: 5mm; font-size: 7.5pt; color: #444; display: flex; justify-content: space-between; }
.auftrag { font-size: 10.5pt; font-weight: 700; margin-top: 2.5mm; }
.ue { font-size: 8.5pt; font-weight: 400; color: #222; line-height: 1.3; }
.ue.ar { text-align: right; direction: rtl; }
.hoch .titel { font-size: 15pt; }

/* Treppe */
.treppe { position: relative; }
.stufe { position: absolute; background: #fff; border: 0.45mm solid #000; }
.platz { position: absolute; border: 0.35mm dashed #777; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 7.5pt; color: #888; line-height: 1.5; text-align: center; }
.nr { position: absolute; width: 8mm; height: 8mm; border-radius: 50%; border: 0.5mm solid #000; background: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12pt; }
.ziel { position: absolute; left: 0; top: 0; }
.ziel .z1 { font-size: 22pt; font-weight: 800; line-height: 1.1; }
.ziel .z1 small { font-size: 13pt; font-weight: 700; display: block; letter-spacing: 0.3pt; }
.ziel .zu { font-size: 11pt; line-height: 1.35; margin-top: 1mm; }
.pfeil { position: absolute; }

/* Schnittbogen */
.abschn { font-weight: 700; font-size: 12.5pt; margin-top: 4mm; }
.abschn .ue { font-size: 8pt; font-weight: 400; margin-left: 2mm; }
.reihe { display: flex; justify-content: space-between; margin-top: 2mm; }
.karte { width: 28mm; height: 42mm; position: relative; }
.karte.klappe { height: 50mm; }
.klappe { border: 0.45mm solid #000; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 1.2mm; }
.klappe .emo { font-size: 17pt; line-height: 1.1; }
.klappe b { font-size: 10.5pt; line-height: 1.15; margin-top: 1mm; hyphens: manual; }
.klappe .kue { font-size: 6.2pt; line-height: 1.2; color: #222; margin-top: 0.8mm; }
.satz { border: 0.4mm dashed #000; padding: 1.6mm 1.4mm 4mm; display: flex; align-items: center; justify-content: center; text-align: center; }
.satz .t { font-size: 11.5pt; line-height: 1.2; hyphens: manual; }
.satz .bu { position: absolute; right: 1.4mm; bottom: 0.9mm; font-size: 7pt; font-weight: 700; color: #333; }
.hinweis { margin-top: 3mm; border: 0.45mm solid #000; border-radius: 2mm; padding: 2mm 3mm; display: flex; gap: 4mm; align-items: center; }
.hinweis .txt { font-size: 11pt; font-weight: 700; line-height: 1.3; }
.hinweis .txt .ue { font-size: 8pt; font-weight: 400; display: block; margin-top: 0.6mm; }

/* Sprachhilfe */
table.hilfe { border-collapse: collapse; width: 100%; margin-top: 3mm; font-size: 9pt; }
table.hilfe th, table.hilfe td { border: 0.3mm solid #000; padding: 1.4mm 2mm; vertical-align: top; text-align: left; line-height: 1.3; }
table.hilfe th { background: #e6e6e6; }
table.hilfe td.bu { font-weight: 700; text-align: center; width: 7mm; }
table.hilfe td.ar, table.hilfe th.ar { text-align: right; }

/* Lehrerseite */
.lp h2 { font-size: 12.5pt; margin: 4mm 0 1.5mm; }
.lp p, .lp li { font-size: 10pt; line-height: 1.38; }
.lp ol { margin: 0; padding-left: 6mm; }
.lp .box { border: 0.4mm solid #000; border-radius: 2mm; padding: 2mm 3mm; font-size: 9.5pt; line-height: 1.35; }
.lp table { border-collapse: collapse; width: 100%; font-size: 9.5pt; }
.lp td, .lp th { border: 0.3mm solid #000; padding: 1.2mm 2mm; text-align: left; }
.lp th { background: #e6e6e6; }

/* Smartboard */
.board { width: 338.67mm; height: 190.5mm; padding: 8mm 11mm; page: board; background: #fff; }
.board .titel { font-size: 24pt; }
.board .kopf { border-color: #1f4e9c; }
.board .badge { background: #1f4e9c; color: #fff; border-color: #1f4e9c; font-size: 13pt; }
.board .stufe { background: #eef3fb; border-color: #1f4e9c; }
.board .nr { background: #1f4e9c; color: #fff; border-color: #1f4e9c; }
.board .klappe { background: #fff; padding: 1mm; }
.board .klappe b { font-size: 12pt; }
.board .klappe .emo, .board .loes .emo { filter: none; }
.board .klappe .emo { font-size: 22pt; }
.board .loes { position: absolute; background: #fff; border: 0.45mm solid #1f4e9c; display: flex; flex-direction: column; overflow: hidden; }
.board .loes .ph { background: #1f4e9c; color: #fff; font-weight: 700; font-size: 9.5pt; line-height: 1.15; text-align: center; padding: 1mm 0.8mm; }
.board .loes .st { flex: 1; font-size: 10.5pt; line-height: 1.2; padding: 1.2mm 1.2mm 3.6mm; text-align: center; display: flex; align-items: center; justify-content: center; }
.board .loes .bu { position: absolute; right: 1.2mm; bottom: 0.7mm; font-size: 7pt; font-weight: 700; color: #1f4e9c; }
@page hoch { size: 210mm 297mm; margin: 0; }
@page board { size: 338.67mm 190.5mm; margin: 0; }
'''

PAGE_QUER = '@page { size: 297mm 210mm; margin: 0; }'


def emo(e):
    return f'<span class="emo">{e}</span>'


def kopf(rechts, badge='LF2 · M 4–15', name=True):
    n = '<span class="name">Name: ____________________</span>' if name else ''
    return (f'<div class="kopf"><span class="badge">{badge}</span><span class="titel">Die Treppe des Verkaufsgesprächs</span>'
            f'{n}<span class="seite">{rechts}</span></div>')


def fuss(rechts=''):
    return f'<div class="fuss"><span>LF2 M4–M15 · Treppe des Verkaufsgesprächs – Bastelbogen</span><span>{rechts}</span></div>'


def treppe(w, h, modus, ue=False, kw=28.0, kh=50.0):
    """Treppe mit 9 Stufen, Maße in mm. modus: 'druck' (leere Klebeplätze), 'fertig' (Klappen zu), 'loesung'."""
    sw = w / 9
    top0, top8 = h - (kh + 8), 12.5
    rise = (top0 - top8) / 8
    px = (sw - kw) / 2
    o = [f'<div class="treppe" style="width:{w}mm;height:{h}mm">']
    # Ziel
    zu = ''
    if ue:
        zu = (f'<div class="zu">{E(T["ziel"][1])}<br><span class="ar">{E(T["ziel"][2])}</span><br>{E(T["ziel"][3])}</div>')
    o.append(f'<div class="ziel"><div class="z1"><small>Ziel:</small>zufriedene Kunden {emo("🎉")}</div>{zu}</div>')
    for i in range(9):
        x = i * sw
        t = top0 - i * rise
        o.append(f'<div class="stufe" style="left:{x:.2f}mm;top:{t:.2f}mm;width:{sw+0.45:.2f}mm;height:{h-t:.2f}mm"></div>')
        o.append(f'<div class="nr" style="left:{x+sw/2-4:.2f}mm;top:{t-9.5:.2f}mm">{i+1}</div>')
        cx, cy = x + px, t + 2.2
        e, de, vi, ar, tr, bu = PHASEN[i]
        if modus == 'druck':
            o.append(f'<div class="platz" style="left:{cx:.2f}mm;top:{cy:.2f}mm;width:{kw}mm;height:{kh}mm">1. Satz<br>2. Klappe ↑</div>')
        elif modus == 'fertig':
            o.append(f'<div class="karte klappe" style="position:absolute;left:{cx:.2f}mm;top:{cy:.2f}mm;width:{kw}mm;height:{kh}mm">'
                     f'{emo(e)}<b>{de}</b></div>')
        else:
            s = SAETZE[bu][0]
            o.append(f'<div class="loes" style="left:{cx:.2f}mm;top:{cy:.2f}mm;width:{kw}mm;height:{kh}mm">'
                     f'<div class="ph">{emo(e)} {de}</div><div class="st">„{s}“</div><span class="bu">{bu}</span></div>')
    o.append('</div>')
    return ''.join(o)


def seite_treppe(ue):
    au = T['auftrag']
    kl = T['kleben']
    if ue:
        txt = (f'<div class="auftrag">{E(au[0])} <span style="font-weight:400">{E(kl[0])}</span>'
               f'<div class="ue">{E(au[1])} {E(kl[1])}</div>'
               f'<div class="ue ar">{E(au[2])} {E(kl[2])}</div>'
               f'<div class="ue">{E(au[3])} {E(kl[3])}</div></div>')
        h = 133
    else:
        txt = f'<div class="auftrag">{E(au[0])}<br><span style="font-weight:400">{E(kl[0])}</span></div>'
        h = 152
    return (f'<div class="page quer">{kopf("✂️ Treppe (S. 1/2)")}{txt}'
            f'<div style="margin-top:5mm">{treppe(277, h, "druck", ue)}</div>{fuss("Tipp: Treppe vorher farbig anmalen")}</div>')


def kleb_svg():
    # Rückseite einer Klappe: Klebestreifen oben schraffiert, Pfeil zum Hochklappen
    return ('<svg width="34mm" height="24mm" viewBox="0 0 34 24">'
            '<defs><pattern id="sr" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
            '<line x1="0" y1="0" x2="0" y2="1.6" stroke="#000" stroke-width="0.6"/></pattern></defs>'
            '<rect x="1" y="1" width="14" height="21" fill="#fff" stroke="#000" stroke-width="0.4"/>'
            '<rect x="1" y="1" width="14" height="3.5" fill="url(#sr)" stroke="#000" stroke-width="0.4"/>'
            '<text x="8" y="14" font-size="3" text-anchor="middle" font-family="Noto Sans">Rückseite</text>'
            '<path d="M 19 21 Q 26 21 26 8" stroke="#000" stroke-width="0.5" fill="none"/>'
            '<path d="M 24 10 L 26 6.5 L 28 10" stroke="#000" stroke-width="0.5" fill="none"/>'
            '<text x="30" y="16" font-size="2.6" text-anchor="middle" font-family="Noto Sans" transform="rotate(-90 30 16)">hoch</text>'
            '</svg>')


def seite_schnitt(ue):
    def h(key):
        if not ue:
            return E(T[key][0])
        return (f'{E(T[key][0])}<span class="ue">{E(T[key][1])} · <span class="ar">{E(T[key][2])}</span> · {E(T[key][3])}</span>')
    o = [f'<div class="page quer">{kopf("✂️ Schnittbogen (S. 2/2)")}']
    o.append(f'<div class="abschn">✂️ {h("klappen")}</div><div class="reihe">')
    for nr in KLAPPEN_MIX:
        e, de, vi, ar, tr, bu = PHASEN[nr - 1]
        k = (f'<div class="kue">{E(vi)}</div><div class="kue ar">{E(ar)}</div><div class="kue">{E(tr)}</div>' if ue else '')
        o.append(f'<div class="karte klappe">{emo(e)}<b>{de}</b>{k}</div>')
    o.append('</div>')
    kl = T['kleben']
    k_ue = (f'<span class="ue">{E(kl[1])}</span><span class="ue ar">{E(kl[2])}</span><span class="ue">{E(kl[3])}</span>' if ue else '')
    o.append(f'<div class="hinweis">{kleb_svg()}<div class="txt">☝ Wichtig: Klebe die Klappen nur oben auf der Rückseite fest '
             f'(oberer Rand, ca. 1 cm Klebestift). So kannst du sie am Ende hochklappen und den Satz darunter lesen.{k_ue}</div></div>')
    o.append(f'<div class="abschn">✂️ {h("saetze")}</div><div class="reihe">')
    for bu in 'ABCDEFGHI':
        o.append(f'<div class="karte satz"><span class="t">„{SAETZE[bu][0]}“</span><span class="bu">{bu}</span></div>')
    o.append('</div>')
    if ue:
        o.append('<div style="margin-top:2.5mm;font-size:9.5pt">🌍 Sprachhilfe: Die Sätze in deiner Sprache stehen auf Seite 3.</div>')
    o.append(f'{fuss()}</div>')
    return ''.join(o)


def seite_hilfe():
    hl = T['hilfe']
    o = [f'<div class="page quer">{kopf("🌍 Sprachhilfe")}',
         f'<div class="auftrag">🌍 {E(hl[0])}<div class="ue">{E(hl[1])}</div><div class="ue ar">{E(hl[2])}</div><div class="ue">{E(hl[3])}</div></div>',
         '<table class="hilfe"><tr><th></th><th>Deutsch</th><th>Tiếng Việt</th><th class="ar">العربية</th><th>Türkçe</th></tr>']
    for bu in 'ABCDEFGHI':
        de, vi, ar, tr = SAETZE[bu]
        o.append(f'<tr><td class="bu">{bu}</td><td>„{de}“</td><td>„{E(vi)}“</td><td class="ar">«{E(ar)}»</td><td>„{E(tr)}“</td></tr>')
    o.append(f'</table>{fuss()}</div>')
    return ''.join(o)


def seite_lehrer():
    rows = ''.join(f'<tr><td style="text-align:center"><b>{i+1}</b></td><td>{emo(p[0])} {p[1]}</td>'
                   f'<td><b>{p[5]}</b> „{SAETZE[p[5]][0]}“</td></tr>' for i, p in enumerate(PHASEN))
    return f'''<div class="page hoch lp">{kopf("✂️ Bastelbogen · Ablauf und Lösung", name=False)}
<p style="margin:2mm 0 0">Dauer: ca. 20 Minuten · Wiederholung des ganzen Verkaufsgesprächs (LF2 M 4 bis M 15) · Material: Schere, Klebestift</p>
<div class="box" style="margin-top:3mm">🖨️ <b>Druck für 20 Schüler:</b> Treppe (S. 2) und Schnittbogen (S. 3) je 20×, A4 quer, schwarz-weiß.
Klassensatz V26-2 (VI · AR · TR) mit Sprachhilfe-Seite: <i>{BASE}_V26_2.pdf</i>.<br>
📺 <b>Smartboard:</b> <i>{SMART}.pdf</i> – S. 1 zeigt, wie die Treppe am Ende aussieht, S. 2 die Lösung.</div>
<h2>Ablauf</h2>
<ol>
<li>Klappen und Satz-Kärtchen ausschneiden.</li>
<li>Smartboard S. 1 zeigen: So soll die Treppe am Ende aussehen.</li>
<li>Paare legen die Klappen in die richtige Reihenfolge (Stufe 1–9).</li>
<li>Satz-Kärtchen auf den Klebeplatz der Stufe kleben. Dann die Klappe darüber kleben – <b>nur oben auf der Rückseite</b> (ca. 1 cm Klebestift), damit man sie hochklappen kann.</li>
<li>Kontrolle mit Smartboard S. 2 (Lösung).</li>
<li>Partnercheck: Einer liest die Klappe, der andere sagt den Satz darunter auswendig, dann hochklappen und prüfen.</li>
<li>Bonus: Mit der Treppe ein kurzes Verkaufsgespräch zu einem Produkt aus dem eigenen Betrieb spielen.</li>
</ol>
<h2>🎯 Key Learning Points (prüfungsrelevant)</h2>
<ol>
<li>Ein Verkaufsgespräch hat eine feste Reihenfolge: Kontakt → Bedarf → Ware → Argumente → Preis → Einwände → Ergänzung → Abschluss → Verabschiedung.</li>
<li>Bedarf mit offenen Fragen (W-Fragen) ermitteln.</li>
<li>Verkaufsargumente: Merkmal → Vorteil → Nutzen für den Kunden.</li>
<li>Preis in die Mitte nehmen (Sandwich-Methode: Nutzen – Preis – Nutzen); Abschluss mit Alternativfrage.</li>
</ol>
<h2>Lösung</h2>
<table><tr><th style="width:12mm">Stufe</th><th style="width:58mm">Klappe</th><th>Satz-Kärtchen</th></tr>{rows}</table>
<div class="box" style="margin-top:4mm">⭐ <b>Profi-Aufgabe (Vertiefung):</b> Schreibe auf die Rückseite für jede Stufe einen eigenen Satz für ein Produkt aus deinem Betrieb und begründe bei Stufe 5, warum der Preis nicht am Anfang genannt wird.</div>
<div class="fuss" style="left:12mm;right:12mm"><span>LF2 M4–M15 · Treppe des Verkaufsgesprächs – Bastelbogen</span><span></span></div></div>'''


def seite_board(modus):
    titel = 'So sieht deine Treppe am Ende aus' if modus == 'fertig' else 'Lösung: Was steht unter der Klappe?'
    rechts = '📺 Smartboard · S. 1/2' if modus == 'fertig' else '📺 Smartboard · S. 2/2 · Lösung'
    hint = ('Die Klappen sind nur oben festgeklebt – unter jeder Klappe steht der passende Satz.' if modus == 'fertig'
            else 'Unter jeder Klappe klebt der passende Satz (Buchstabe unten rechts).')
    return (f'<div class="page board">{kopf(rechts, name=False).replace("Die Treppe des Verkaufsgesprächs", titel)}'
            f'<div style="font-size:12pt;margin-top:2mm">{hint}</div>'
            f'<div style="margin-top:4mm">{treppe(316.67, 148, modus, kw=32.5, kh=54 if modus == "fertig" else 58)}</div></div>')


def doc(pages, extra=''):
    return (f'<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>{PAGE_QUER}{CSS}{extra}</style></head>'
            f'<body>{"".join(pages)}</body></html>')


def main():
    tmp = tempfile.mkdtemp(prefix='treppe_')
    jobs = [
        (doc([seite_lehrer(), seite_treppe(False), seite_schnitt(False)]), f'{BASE}.pdf'),
        (doc([seite_treppe(True), seite_schnitt(True), seite_hilfe()]), f'{BASE}_V26_2.pdf'),
        (doc([seite_board('fertig'), seite_board('loesung')]), f'{SMART}.pdf'),
    ]
    spec = []
    for i, (h, name) in enumerate(jobs):
        p = os.path.join(tmp, f'{i}.html')
        open(p, 'w', encoding='utf-8').write(h)
        spec.append({'html': p, 'pdf': os.path.join(OUT, name)})
    subprocess.run(['node', os.path.join(HERE, 'render.js'), json.dumps(spec)], check=True)


if __name__ == '__main__':
    main()
