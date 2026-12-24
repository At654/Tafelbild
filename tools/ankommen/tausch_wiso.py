# -*- coding: utf-8 -*-
"""WiSo: im Ankommen nur noch WiSo-Fragen. Ersetzt LF- und Methoden-Fragen
in Arbeitsblatt-PDF, Lösungs-PDF, interaktivem Blatt und Online-Fassungen."""
import json, re, os, glob, html
import pymupdf
from druck import druck, NORM

# Kürzel: (Frage, Antwort, Antwort spanisch, Modul, um das es geht)
F = {
 'vertrag': ('Nenne eine Sache, die in deinem Ausbildungsvertrag steht.', 'z. B. Dauer, Probezeit, Vergütung, Urlaub', 'p. ej. duración, periodo de prueba, remuneración, vacaciones', None),
 'dauer': ('Wie lange dauert deine Ausbildung, wenn nichts dazwischenkommt?', 'als Verkäuferin oder Verkäufer 2 Jahre', 'como vendedor/a, 2 años', 1),
 'tage': ('An welchen Wochentagen bist du in der Berufsschule?', 'eigene Antwort', 'respuesta propia', 1),
 'stelle': ('Welche Stelle trägt Ausbildungsverträge in Bremerhaven in ein Verzeichnis ein?', 'die Industrie- und Handelskammer (IHK)', 'la Cámara de Industria y Comercio (IHK)', 1),
 'plan': ('Was legt der Ausbildungsrahmenplan fest?', 'was der Betrieb wann vermitteln muss', 'qué debe enseñar la empresa y cuándo', 1),
 'probe': ('Wie lange darf die Probezeit höchstens dauern?', '4 Monate', '4 meses', 2),
 'nichtig': ('Nenne eine Vereinbarung, die im Ausbildungsvertrag nichtig ist.', 'z. B. Vertragsstrafe, Zahlung für die Ausbildung', 'p. ej. una penalización contractual, pagar por la formación', 2),
 'zustimmen': ('Wer muss zustimmen, wenn der Azubi noch nicht 18 ist?', 'die gesetzlichen Vertreter (meist die Eltern)', 'los representantes legales (normalmente los padres)', 2),
 'nachweis': ('Wo darfst du deinen Ausbildungsnachweis schreiben?', 'am Arbeitsplatz, in der Arbeitszeit', 'en el puesto de trabajo, en horario laboral', 3),
 'krank': ('Wie lange wird die Vergütung bei Krankheit weitergezahlt?', '6 Wochen', '6 semanas', 3),
 'pflichten': ('Nenne zwei Pflichten des Azubis.', 'z. B. Lernpflicht, Berufsschule besuchen, Ausbildungsnachweis führen, Weisungen befolgen', 'p. ej. aprender, asistir a la escuela profesional, llevar el cuaderno de formación, seguir las instrucciones', 3),
 'kuendigung': ('Wann darf ein Azubi nach der Probezeit mit vier Wochen Frist kündigen?', 'wenn er die Ausbildung aufgibt oder einen anderen Beruf lernen will', 'si abandona la formación o quiere aprender otra profesión', 4),
 'zeugnis': ('Was steht zusätzlich im qualifizierten Zeugnis?', 'Angaben zu Verhalten und Leistung', 'datos sobre la conducta y el rendimiento', 4),
 'nachts': ('Bis wie viel Uhr dürfen Jugendliche im Einzelhandel arbeiten?', 'bis 20 Uhr', 'hasta las 20 h', 6),
 'pause': ('Wie viel Pause brauchen Jugendliche bei mehr als sechs Stunden Arbeit?', '60 Minuten', '60 minutos', 6),
 'urlaub': ('Wie viel Urlaub gibt das Bundesurlaubsgesetz mindestens?', '24 Werktage', '24 días laborables', 7),
 'ruhe': ('Wie lange muss die Ruhezeit für Erwachsene mindestens sein?', '11 Stunden', '11 horas', 7),
 'mutter': ('Wie lange dürfen Mütter nach der Geburt nicht arbeiten?', '8 Wochen (bei Früh- und Mehrlingsgeburten 12)', '8 semanas (12 en partos prematuros y múltiples)', 7),
 'partner': ('Wer sind die beiden Tarifpartner im Einzelhandel?', 'die Gewerkschaft ver.di und der Handelsverband (Arbeitgeberverband)', 'el sindicato ver.di y la asociación de comercio (patronal)', 8),
 'entgelt': ('Was regelt der Entgelttarifvertrag?', 'die Höhe von Lohn, Gehalt und Ausbildungsvergütung', 'el importe de sueldos, salarios y remuneración de los aprendices', 8),
}
PLAN = {
 'WiSo1_M_1': {4: 'vertrag'}, 'WiSo1_M_2': {4: 'dauer', 5: 'tage'}, 'WiSo1_M_3': {5: 'stelle'},
 'WiSo1_M_4': {5: 'plan'}, 'WiSo1_M_5': {5: 'nichtig'}, 'WiSo1_M_6': {5: 'krank'},
 'WiSo1_M_7': {4: 'kuendigung', 5: 'zeugnis'}, 'WiSo1_M_8': {4: 'zustimmen', 5: 'pflichten'},
 'WiSo1_M_9': {4: 'nachts', 5: 'zeugnis'}, 'WiSo1_M_10': {4: 'pause', 5: 'krank'},
 'WiSo1_M_11': {4: 'urlaub', 5: 'mutter'}, 'WiSo1_M_12': {4: 'entgelt', 5: 'ruhe'},
 'WiSo2_M_2': {4: 'ruhe'}, 'WiSo2_M_3': {4: 'pause'}, 'WiSo2_M_4': {4: 'urlaub'},
 'WiSo2_M_5': {4: 'kuendigung'}, 'WiSo2_M_6': {5: 'partner'}, 'WiSo2_M_8': {4: 'nachts'},
 'WiSo2_M_9': {4: 'pflichten'}, 'WiSo2_M_10': {5: 'mutter'},
}
def marke(mod, k):
    m = F[k][3]
    if m is None: return ''
    return ' (1. Jahr)' if mod.startswith('WiSo2') else f' (Modul {m})'

# Übersetzungen der Fragen aus vorhandenen Dateien einsammeln: Deutsch -> {Sprache: Text}
TR = {}
def merke(de, sp, text):
    if text: TR.setdefault(norm(de), {}).setdefault(sp, text)
def norm(s): return re.sub(r'\W', '', re.sub(r'\((?:Modul|LF|Lernfeld)[^)]*\)', '', html.unescape(s))).lower()
def jsonnach(t, i): return json.JSONDecoder().raw_decode(t[i:])
for f in glob.glob('WiSo1_M_*_Online-Fassung_*.html'):
    t = open(f, encoding='utf-8').read()
    d = jsonnach(t, t.index('var TR = ') + 9)[0]
    for v in d.values():
        for sp, x in v.items():
            if sp != 'de': merke(v['de'], sp, x)
for f in glob.glob('WiSo1_M_*_Interaktives_*.html'):
    t = open(f, encoding='utf-8').read()
    for m in re.finditer(r'"q": (\{"d": )', t):
        q = jsonnach(t, m.start(1))[0]; merke(q['d'], 'es', q['s'])
# Die Online-Fassungen teilen eine Frage oft in mehrere Sätze
merke(F['vertrag'][0], 'es', 'Menciona una cosa que figura en tu contrato de formación.')
merke(F['vertrag'][0], 'pt', 'Indica uma coisa que consta no teu contrato de formação.')
merke(F['vertrag'][0], 'uk', 'Назви одну річ, яка записана у твоєму договорі про навчання.')
merke(F['vertrag'][0], 'ru', 'Назови одну вещь, которая записана в твоём договоре об обучении.')
merke(F['vertrag'][0], 'vi', 'Hãy nêu một điều ghi trong hợp đồng đào tạo của bạn.')
merke(F['vertrag'][0], 'ar', 'اذكر شيئًا واحدًا مكتوبًا في عقد تدريبك.')
merke(F['vertrag'][0], 'tr', 'Meslek eğitimi sözleşmende yazan bir şeyi söyle.')

def pdf_loesung(f, nr, frage, antwort):
    """Ersetzt Frage und die darunter stehende Lösung im Lösungs-PDF."""
    doc = pymupdf.open(f)
    for seite in doc:
        z = [l for b in seite.get_text('dict')['blocks'] for l in b.get('lines', [])]
        txt = [''.join(s['text'] for s in l['spans']) for l in z]
        kopf = next((i for i, x in enumerate(txt) if 'Ankommen' in x), None)
        if kopf is None: continue
        for i in range(kopf + 1, len(z)):
            if re.match(rf'\s*{re.escape(str(nr).rstrip("."))}(\.|\s)', txt[i]): break
        else: continue
        j = i + 1; loes = []
        while j < len(z) and not re.match(r'\s*\d\.\s|\s*\d\.\d\s|Aufgabe|.*· Lösungen|WiSo ·', txt[j]):
            if txt[j].strip(): loes.append(z[j])
            j += 1
        assert loes, (f, nr)
        erste = loes[0]; farbe = erste['spans'][0]['color']; gr = erste['spans'][0]['size']
        x, y = erste['bbox'][0], erste['spans'][0]['origin'][1]
        for l in [z[i]] + loes: seite.add_redact_annot(pymupdf.Rect(l['bbox']), fill=None)
        seite.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
        norm_ = pymupdf.Font(fontfile=NORM)
        r = pymupdf.Rect(z[i]['bbox'])
        for text, px, py, g, c in ((f'{nr}{"" if "." in str(nr) else "."} {frage}', r.x0, z[i]['spans'][0]['origin'][1], z[i]['spans'][-1]['size'], z[i]['spans'][-1]['color']), (antwort, x, y, gr, farbe)):
            while norm_.text_length(text, g) > seite.rect.width - px - 45 and g > 8: g -= 0.1
            assert norm_.text_length(text, g) <= seite.rect.width - px - 45, (f, text)
            tw = pymupdf.TextWriter(seite.rect, color=pymupdf.sRGB_to_pdf(c))
            tw.append((px, py), text, font=norm_, fontsize=g)
            tw.write_text(seite)
        doc.subset_fonts(); doc.save(f + '.neu', garbage=4, deflate=True); doc.close(); os.replace(f + '.neu', f)
        return
    raise SystemExit(f'{f}: {nr} nicht gefunden')

def interaktiv(f, nr, k, mk):
    t = open(f, encoding='utf-8').read()
    i = t.find(f'{{"id": "a1-{nr}"')
    if i < 0: print('  nicht in', f, nr); return
    d, l = jsonnach(t, i)
    de, a, a_es, _ = F[k]
    d['q'] = {'d': de + mk, 's': TR[norm(de)]['es'] + mk}
    d['model'] = {'d': a, 's': a_es}
    d.pop('kw', None); d.pop('min', None); d['type'] = 's'; d['kw'] = []; d['min'] = 0
    t = t[:i] + json.dumps(d, ensure_ascii=False) + t[i + l:]
    open(f, 'w', encoding='utf-8').write(t)

def online(f, nr, k, mk):
    t = open(f, encoding='utf-8').read()
    start = t.find('>Ankommen')
    ende = t.index('</section>', start)
    m = next((m for m in re.finditer(r'<p class="q"><span class="qn">(\d)\.</span>(.*?)</p>', t[start:ende], re.S) if m.group(1) == str(nr)), None)
    if not m: print('  nicht in', f, nr); return
    ids = re.findall(r'data-id="([\w-]+)"', m.group(2))
    a, b = start + m.start(2), start + m.end(2)
    de = F[k][0]
    neu = f' <span class="tr" tabindex="0" data-id="{ids[0]}">{html.escape(de + mk, quote=False)}</span>'
    t = t[:a] + neu + t[b:]
    i = t.index('var TR = ') + 9
    d, l = jsonnach(t, i)
    d[ids[0]] = {sp: (de + mk if sp == 'de' else TR[norm(de)].get(sp, '') + mk) for sp in d[ids[0]]}
    for x in ids[1:]: d.pop(x, None)
    t = t[:i] + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + t[i + l:]
    open(f, 'w', encoding='utf-8').write(t)

MUSTER_ALT = r'\((LF|Lernfeld|Methodenmodul)'
for mod, fragen in (PLAN.items() if __name__ == "__main__" else []):
    for nr, k in fragen.items():
        de, a, _, _ = F[k]; mk = marke(mod, k)
        druck(mod + '.pdf', f'{nr}.', de + mk, muster=rf'^\s*{nr}\.\s.*' + MUSTER_ALT)
        pdf_loesung(mod + '_Loesungen.pdf', nr, de + mk, a)
        for f in glob.glob(mod + '_Interaktives_*.html'): interaktiv(f, nr, k, mk)
        for f in glob.glob(mod + '_Online-Fassung_*.html'): online(f, nr, k, mk)
        print(mod, nr, de + mk)

# Zwei ältere portugiesische Fassungen mit eigenem Dateinamen
merke(F['dauer'][0], 'pt', 'Quanto tempo dura a tua formação, se nada a interromper?')
if __name__ == '__main__':
    online('WiSo1_M_1_Modul_1_Portugiesich.html', 4, 'vertrag', '')
    online('WiSo1_M_2_index.html', 4, 'dauer', marke('WiSo1_M_2', 'dauer'))
