# -*- coding: utf-8 -*-
"""Interaktive WiSo-Blätter: Übersetzungen (uk, ru, pt, vi, ar, tr) für die getauschten Fragen nachtragen.
Das Wörterbuch dort hängt am deutschen Text; die Übersetzungen stammen aus den vorhandenen Blättern."""
import json, re, glob
def nackt(s): return re.sub(r'\s+', ' ', re.sub(r'\[\[|\]\]|\{\{|\}\}', '', s)).strip()
def ohne(s): return re.sub(r'\s*\((?:Modul \d|LF \d)\)$', '', nackt(s))
def woerterbuch(t):
    i = t.find('})({"')
    if i < 0: return None
    d, l = json.JSONDecoder().raw_decode(t[i + 3:]); return d, i + 3, i + 3 + l
ALLE = {}
for f in glob.glob('WiSo1_M_*_Interaktives_*.html'):
    w = woerterbuch(open(f, encoding='utf-8').read())
    if w:
        for k, v in w[0].items(): ALLE.setdefault(ohne(k), {}).update({s: ohne(x) for s, x in v.items()})
for f in glob.glob('WiSo1_M_*_Online-Fassung_*.html'):
    t = open(f, encoding='utf-8').read(); i = t.index('var TR = ') + 9
    for v in json.JSONDecoder().raw_decode(t[i:])[0].values():
        ALLE.setdefault(ohne(v['de']), {}).update({s: ohne(x) for s, x in v.items() if s not in ('de', 'es') and x})
for de, werte in {
 'die Höhe von Lohn, Gehalt und Ausbildungsvergütung': ('розмір заробітної плати, окладу та винагороди учнів', 'размер заработной платы, оклада и вознаграждения учеников', 'o valor dos salários e da remuneração de formação', 'mức lương, tiền công và trợ cấp học nghề', 'مقدار الأجور والرواتب ومكافأة التدريب', 'ücret, maaş ve çıraklık ücretinin miktarı'),
 'die gesetzlichen Vertreter (meist die Eltern)': ('законні представники (зазвичай батьки)', 'законные представители (обычно родители)', 'os representantes legais (normalmente os pais)', 'người đại diện theo pháp luật (thường là bố mẹ)', 'الممثلون القانونيون (غالبًا الوالدان)', 'yasal temsilciler (çoğunlukla anne baba)'),
 'z. B. Lernpflicht, Berufsschule besuchen, Ausbildungsnachweis führen, Weisungen befolgen': ('напр. обовʼязок навчатися, відвідувати профшколу, вести звіт про навчання, виконувати вказівки', 'напр. обязанность учиться, посещать профшколу, вести отчёт об обучении, выполнять указания', 'p. ex. dever de aprender, frequentar a escola profissional, manter o registo da formação, seguir instruções', 'ví dụ: nghĩa vụ học tập, đi học trường nghề, ghi sổ đào tạo, làm theo chỉ dẫn', 'مثل: واجب التعلّم، حضور المدرسة المهنية، تدوين سجل التدريب، اتباع التعليمات', 'örn. öğrenme yükümlülüğü, meslek okuluna gitmek, eğitim defteri tutmak, talimatlara uymak'),
 'Angaben zu Verhalten und Leistung': ('відомості про поведінку та результати роботи', 'сведения о поведении и результатах работы', 'informações sobre o comportamento e o desempenho', 'thông tin về thái độ và thành tích', 'معلومات عن السلوك والأداء', 'davranış ve performansla ilgili bilgiler'),
}.items():
    ALLE.setdefault(de, {}).update(zip(('uk', 'ru', 'pt', 'vi', 'ar', 'tr'), werte))
for f in sorted(glob.glob('WiSo1_M_*_Interaktives_*.html')):
    t = open(f, encoding='utf-8').read(); w = woerterbuch(t)
    if not w: continue
    d, a, e = w; neu = fehlt = 0
    for m in re.finditer(r'\{"id": "a1-\d"', t):
        it = json.JSONDecoder().raw_decode(t[m.start():])[0]
        for feld in ('q', 'model'):
            if feld not in it: continue
            key = nackt(it[feld]['d'])
            if key in d: continue
            q = ALLE.get(ohne(key))
            if not q: fehlt += 1; print('  ohne Übersetzung:', f, key); continue
            marke = key[len(ohne(key)):]
            d[key] = {s: x + marke for s, x in q.items() if s in ('uk', 'ru', 'pt', 'vi', 'ar', 'tr')}; neu += 1
    open(f, 'w', encoding='utf-8').write(t[:a] + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + t[e:])
    print(f, 'neu', neu, 'fehlt', fehlt)
