# -*- coding: utf-8 -*-
"""WPF (Methoden, Grafiken, LFX): im Ankommen nur noch WPF-Fragen."""
import json, re, html, os
import pymupdf
from druck import NORM
from druck import druck
from tausch_wiso import pdf_loesung

# ---------- Methoden: (Frage, Lösung) ----------
M = {
 'kartei': ('Was ist eine Lernkartei? Erkläre kurz.', 'Karten mit Frage vorne und Antwort hinten; man fragt sich selbst ab'),
 'abstand': ('Lernst du besser an einem langen Abend oder an mehreren kurzen Tagen?', 'an mehreren kurzen Tagen'),
 'verteilt': ('Was bringt verteiltes Lernen? (Modul 1)', 'man behält den Stoff länger'),
 'gut': ('Nenne eine Lernmethode, die gut wirkt. (Modul 1)', 'sich selbst abfragen'),
 'karte': ('Wohin kommt eine Lernkarte, die du nicht gewusst hast? (Modul 1)', 'zurück in Fach 1'),
 'erl': ('Was verlangt der Operator „erläutern“? (Modul 1)', 'erklären und ein Beispiel geben'),
 'mark': ('Wie viel eines Textes markierst du höchstens? (Modul 2)', 'höchstens ein Zehntel'),
 'gang': ('Wie heißt der erste Gang der 5-Gang-Lesetechnik? (Modul 2)', 'Überfliegen'),
 'mind': ('Was steht in der Mitte einer Mindmap? (Modul 3)', 'das Thema'),
 'cluster': ('Unterschied zwischen Cluster und Strukturlegen? (Modul 3)', 'Cluster: Ideen frei sammeln; Strukturlegen: Begriffe ordnen'),
 'ki': ('Warum musst du Zahlen aus einer KI-Antwort prüfen? (Modul 4)', 'die KI kann falsche Zahlen erfinden'),
 'quelle': ('Was gehört in eine Quellenangabe aus dem Internet? (Modul 4)', 'z. B. Name der Seite, Adresse (URL), Abrufdatum'),
 'smart': ('Wofür steht das T in SMART? (Modul 5)', 'terminiert: mit festem Termin'),
 'wichtig': ('Was tust du mit wichtigen, nicht dringenden Aufgaben? (Modul 5)', 'einen Termin planen'),
 'feedback': ('Nenne zwei Regeln für das Annehmen von Feedback. (Modul 6)', 'z. B. zuhören, nicht rechtfertigen, nachfragen, danken'),
 'zuhoeren': ('Was heißt „aktiv zuhören“? (Modul 6)', 'zuwenden, nachfragen, mit eigenen Worten wiederholen'),
}
METHODEN = {1: {'1.2': 'kartei', '1.3': 'abstand'}, 2: {'5.': 'verteilt', '6.': 'gut'}, 3: {'4.': 'karte', '5.': 'erl'},
    4: {'4.': 'mark', '5.': 'gang'}, 5: {'4.': 'mind', '5.': 'cluster'}, 6: {'4.': 'ki', '5.': 'quelle'},
    7: {'4.': 'smart', '5.': 'wichtig'}, 8: {'4.': 'feedback', '5.': 'zuhoeren'}}
def methoden():
    for n, fr in METHODEN.items():
        for nr, k in fr.items():
            q, a = M[k]
            muster = rf'^\s*{re.escape(nr)}\s.*(\((WiSo|LF)|$)'
            druck(f'WPF-Methoden_M_{n}.pdf', nr, q, muster=muster)
            pdf_loesung(f'WPF-Methoden_M_{n}_Loesungen.pdf', nr.rstrip('.'), q, a) if n > 1 else pdf_loesung(f'WPF-Methoden_M_1_Loesungen.pdf', nr, q, a)
    f = 'WPF-Methoden_M_1_Online-Fassung_Portugiesisch.html'
    t = open(f, encoding='utf-8').read()
    pt = {'kartei': 'O que é um ficheiro de estudo com cartões? Explica brevemente.', 'abstand': 'Aprendes melhor numa noite longa ou em vários dias curtos?'}
    i = t.index('var TR = ') + 9; d, l = json.JSONDecoder().raw_decode(t[i:])
    for nr, k in METHODEN[1].items():
        m = re.search(rf'<span class="qn">{re.escape(nr)}</span>(.*?)</p>', t, re.S)
        if not m: print('  nicht in', f, nr); continue
        ids = re.findall(r'data-id="([\w-]+)"', m.group(1))
        neu = f' <span class="tr" tabindex="0" data-id="{ids[0]}">{M[k][0]}</span>'
        t = t[:m.start(1)] + neu + t[m.end(1):]
        d[ids[0]] = {'de': M[k][0], 'pt': pt[k]}
    i = t.index('var TR = ') + 9; _, l = json.JSONDecoder().raw_decode(t[i:])
    open(f, 'w', encoding='utf-8').write(t[:i] + json.dumps(d, ensure_ascii=False) + t[i + l:])

# ---------- Grafiken: (Anfang der alten Zeile, neue Frage, Lösung) ----------
GRAF = {
 1: [('1.3', 'Nenne zwei Diagrammarten, die du kennst.', 'z. B. Säulen-, Balken-, Kreis- oder Liniendiagramm'),
     ('1.4', 'Was liest du zuerst, wenn du eine Grafik anschaust?', 'die Überschrift (das Thema)')],
 2: [('g)', '20 % von 150 Artikeln', '30 Artikel'), ('h)', '5 % von 400 Kunden', '20 Kunden')],
 3: [('d)', 'Von 50 auf 60 Artikel: um wie viel Prozent mehr?', '20 %'), ('e)', 'Von 80 auf 60 Kunden: um wie viel Prozent weniger?', '25 %')],
 4: [('d)', '10, 20, 30 und 40 Kunden. Durchschnitt?', '25 Kunden'), ('e)', 'Durchschnitt von 6 €, 8 € und 10 €?', '8 €')],
 5: [('a)', 'Wie viel Prozent sind alle Stücke eines Kreisdiagramms zusammen?', '100 %'),
     ('b)', 'Nenne zwei Angaben, die zu jeder Grafik gehören.', 'z. B. Titel, Einheit, Quelle')],
 6: [('1.3', 'Nenne zwei Dinge, die eine gute Grafik haben muss.', 'z. B. Titel, Einheit, Quelle'),
     ('1.4', 'Welches Diagramm zeigt gut die Anteile an 100 %?', 'das Kreisdiagramm')],
}

TABELLE = {
 ('2', 'g)'): '19 % Umsatzsteuer', ('2', 'h)'): '2 % Skonto', ('3', 'd)'): 'Ein Artikel kostet 10,00', ('3', 'e)'): 'Ein Kunde zahlt 37,40',
 ('4', 'd)'): 'Wechselgeld 300', ('4', 'e)'): 'Eine Azubi arbeitet', ('5', 'a)'): 'Eine Kundin sagt', ('5', 'b)'): 'Nennen Sie zwei Werbemittel',
}
def tabelle(f, anfang, q, a=None):
    """Ersetzt eine Zelle (auch mehrzeilig) und im Lösungsblatt die Antwort rechts daneben oder darunter."""
    doc = pymupdf.open(f); seite = doc[0]
    z = [l for b in seite.get_text('dict')['blocks'] for l in b.get('lines', [])]
    txt = [''.join(s['text'] for s in l['spans']) for l in z]
    i = next(i for i, x in enumerate(txt) if x.strip().startswith(anfang) or re.match(rf'\w\)\s+{re.escape(anfang)}', x.strip()))
    r = pymupdf.Rect(z[i]['bbox']); teile = [z[i]]
    for l in z[i + 1:]:
        b = pymupdf.Rect(l['bbox']); s = ''.join(x['text'] for x in l['spans'])
        if abs(b.x0 - r.x0) < 3 and -2 < b.y0 - teile[-1]['bbox'][3] < 4 and not re.match(r'\s*(\w\)|Aufgabe)', s): teile.append(l)
        else: break
    unten = teile[-1]['bbox'][3]
    ant = []
    if a is not None:
        ant = [l for l in z if l not in teile and l['bbox'][0] > r.x0 + 150 and r.y0 - 3 < l['bbox'][1] < unten]
        if not ant:   # Antwort steht unter der Frage
            ant = [l for l in z if unten - 2 < l['bbox'][1] < unten + 22 and l['spans'][0]['color'] != z[i]['spans'][0]['color'] and l['bbox'][0] > r.x0 - 5][:1]
        assert ant, (f, anfang)
    stil = lambda l: (l['bbox'][0], l['spans'][-1]['origin'][1], l['spans'][-1]['size'], l['spans'][-1]['color'])
    x, y, g, c = stil(z[i])
    breite = (min(stil(l)[0] for l in ant) - x - 8) if ant and stil(ant[0])[0] > x + 150 else (350 if ant else 370)
    if ant and stil(ant[0])[0] <= x + 150: breite = 420
    stile = [stil(l) for l in ant]
    for l in teile + ant: seite.add_redact_annot(pymupdf.Rect(l['bbox']), fill=None)
    seite.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    norm = pymupdf.Font(fontfile=NORM)
    def schreib(text, x, y, g, c, breite):
        while norm.text_length(text, g) > breite and g > 8: g -= 0.1
        assert norm.text_length(text, g) <= breite, (f, text, breite)
        tw = pymupdf.TextWriter(seite.rect, color=pymupdf.sRGB_to_pdf(c)); tw.append((x, y), text, font=norm, fontsize=g); tw.write_text(seite)
    vorn = re.match(r'(\w\)\s+)', txt[i].strip())
    schreib((vorn.group(1) if vorn else '') + q, x, y, g, c, breite)
    if ant:
        ax, ay, ag, ac = stile[0]
        schreib(a, ax, ay, ag, ac, seite.rect.width - ax - 40)
    doc.subset_fonts(); doc.save(f + '.neu', garbage=4, deflate=True); doc.close(); os.replace(f + '.neu', f)

# ---------- LFX ----------
ORDNER = ('es', 'pt', 'ru', 'vi', 'ar', 'tr')
NEU1 = [
 (['Welche Lernmethode wirkt besser: dreimal lesen oder einmal lesen und zweimal abfragen?',
   '¿Qué método es mejor: leer tres veces o leer una vez y preguntarte dos veces?', 'Qual método é melhor: ler três vezes ou ler uma vez e testar-se duas vezes?',
   'Что лучше: прочитать три раза или прочитать один раз и два раза проверить себя?', 'Cách nào tốt hơn: đọc ba lần, hay đọc một lần và tự kiểm tra hai lần?',
   'أي طريقة أفضل: القراءة ثلاث مرات أم القراءة مرة وسؤال نفسك مرتين؟', 'Hangisi daha iyi: üç kez okumak mı, bir kez okuyup iki kez kendini sınamak mı?'],
  ['einmal lesen und zweimal abfragen', 'leer una vez y preguntarse dos veces', 'ler uma vez e testar-se duas vezes', 'один раз прочитать и два раза проверить себя',
   'đọc một lần và tự kiểm tra hai lần', 'القراءة مرة وسؤال النفس مرتين', 'bir kez okuyup iki kez kendini sınamak'], [['abfrag']]),
 (['Wohin kommt eine Lernkarte, die du nicht gewusst hast?', '¿Dónde va una tarjeta que no has sabido?', 'Para onde vai um cartão que não soubeste?',
   'Куда положить карточку, на которую ты не знал ответа?', 'Thẻ học mà bạn không trả lời được thì để vào đâu?', 'أين تضع بطاقة التعلم التي لم تعرف إجابتها؟', 'Bilemediğin öğrenme kartı nereye gider?'],
  ['zurück in Fach 1', 'vuelve al compartimento 1', 'volta para o compartimento 1', 'обратно в отделение 1', 'trở lại ngăn 1', 'تعود إلى الخانة 1', '1. bölmeye geri'], [['1', 'eins', 'erst']]),
 (['Wofür steht das T in SMART?', '¿Qué significa la T en SMART?', 'O que significa o T em SMART?', 'Что означает буква T в SMART?', 'Chữ T trong SMART nghĩa là gì?',
   'إلى ماذا يرمز الحرف T في SMART؟', 'SMART içindeki T ne anlama gelir?'],
  ['terminiert (mit festem Termin)', 'con plazo fijo', 'com prazo definido', 'с установленным сроком', 'có thời hạn rõ ràng', 'محدد بموعد', 'belirli bir süresi olan'], [['termin', 'zeit']]),
]
# Modul -> {Nummer: (Quellmodul, Aufgabenindex)}  bzw. ('neu', i)
LFX = {
 1: {'1.1': ('neu', 0), '1.2': ('neu', 1), '1.3': ('neu', 2)},
 2: {'1.1': (1, 7), '1.2': (1, 11), '1.3': (1, 14)},
 3: {'1.1': (1, 7), '1.2': (2, 13), '1.3': (2, 15)},
 4: {'1.1': (3, 7), '1.2': (1, 11), '1.3': (2, 13)},
 5: {'1.1': (4, 7), '1.3': (2, 7)},
 6: {'1.1': (5, 9), '1.2': (4, 11)},
}
def daten(f):
    t = open(f, encoding='utf-8').read(); i = t.index('var DATA=') + 9
    d, l = json.JSONDecoder().raw_decode(t[i:]); return t, d, i, i + l

def lfx():
    quellen = {n: daten(f'LFX_M_{n}_Digitales_Arbeitsblatt.html')[1] for n in range(1, 7)}
    for n, fragen in LFX.items():
        plan = {}
        for nr, (q, i) in fragen.items():
            if q == 'neu':
                fr, an, kw = NEU1[i]
                plan[nr] = dict(q=fr, a=an, kw=kw, min=1, marke='WPF Methoden', tipp=None)
            else:
                d = quellen[q]; it = d['WS']['items'][i]
                def texte(k, d=d): return [d['SEG'][str(k)]] + [d['T'][str(k)][s] for s in ORDNER]
                fr, an = texte(it['q']), texte(it['a'])
                plan[nr] = dict(q=fr, a=an, kw=it.get('kw', []), min=it.get('min', 1), marke=f'Modul {q}', tipp=texte(it['t2']) if 't2' in it else None)
        for p in plan.values():
            p['q'] = [f'{x} ({p["marke"]})' for x in p['q']]
        for f in (f'LFX_M_{n}_Digitales_Arbeitsblatt.html', f'LFX_M_{n}_Arbeitsblatt_online.html'):
            t, d, a, e = daten(f)
            def neu(v):
                k = 1 + max(map(int, d['SEG']))
                d['SEG'][str(k)] = v[0]; d['T'][str(k)] = dict(zip(ORDNER, v[1:])); return k
            vor = [x for x in d['WS']['items'] if x['area'] == 'V']
            for nr, p in plan.items():
                it = vor[int(nr[-1]) - 1]
                it.update(q=neu(p['q']), a=neu(p['a']), kw=p['kw'], min=p['min'], chips=[])
                if p['tipp']: it['t2'] = neu(p['tipp'])
                else: it.pop('t2', None); it.pop('t1', None)
            open(f, 'w', encoding='utf-8').write(t[:a] + json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + t[e:])
        f = f'LFX_M_{n}_Loesungen_mehrsprachig.html'
        t = open(f, encoding='utf-8').read()
        bloecke = list(re.finditer(r'<div class="q qt" data-k="(\w+)">(1\.\d)[^<]*</div>\s*<div class="sol"><b data-k="\w+">[^<]*</b>\s*<div data-k="(\w+)">', t))
        keys = {m.group(2): (m.group(1), m.group(3)) for m in bloecke}
        i = t.index('const T=') + 8; d, l = json.JSONDecoder().raw_decode(t[i:])
        for nr, p in plan.items():
            qk, sk = keys[nr]
            d[qk] = {s: f'{nr} {p["q"][j + 1]}' for j, s in enumerate(ORDNER) if s in d[qk]}
            d[sk] = {s: p['a'][j + 1] for j, s in enumerate(ORDNER) if s in d[sk]}
        t = t[:i] + json.dumps(d, ensure_ascii=False) + t[i + l:]
        for nr, p in plan.items():
            qk, sk = keys[nr]
            for key, wert in ((qk, f'{nr} {p["q"][0]}'), (sk, p['a'][0])):
                t = re.sub(rf'(data-k="{key}">).*?(</div>)', lambda m: m.group(1) + html.escape(wert, quote=False) + m.group(2), t, count=1, flags=re.S)
        open(f, 'w', encoding='utf-8').write(t)
        for nr, p in plan.items():
            druck(f'LFX_M_{n}.pdf', nr, p['q'][0], muster=rf'^\s*{re.escape(nr)}\s.*\((LF|WiSo)')
        druck(f'LFX_M_{n}.pdf', '', 'Ohne Buch, ohne Handy. Die Fragen kommen aus dem Wahlpflichtbereich. Erst danach vergleichen.', muster=r'^Ohne Buch, ohne Handy')
        print('LFX', n, [p['q'][0] for p in plan.values()])

if __name__ == '__main__':
    methoden()
    for n, liste in GRAF.items():
        for nr, q, a in liste:
            if nr[0] != '1':
                alt = TABELLE[(str(n), nr)]
                tabelle(f'WPF-Grafiken_M_{n}.pdf', alt, q)
                tabelle(f'WPF-Grafiken_M_{n}_Loesungen.pdf', alt, q, a)
            else:
                druck(f'WPF-Grafiken_M_{n}.pdf', nr, q, muster=rf'^\s*{re.escape(nr)}\s')
                pdf_loesung(f'WPF-Grafiken_M_{n}_Loesungen.pdf', nr, q, a)
        print('Grafiken', n)
    lfx()
