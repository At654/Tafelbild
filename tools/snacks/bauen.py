#!/usr/bin/env python3
"""Baut LF1_Snacks_Daten.js und LF2_Snacks_Daten.js (Übersetzungen nach deutschem Text, Kundendialoge, Worterklärungen).
Aufruf im Repo-Ordner:  python3 tools/snacks/bauen.py
es/pt/uk der Fragen und Antworten stammen aus der Kranich-Rallye (fragen_es_pt_uk.json)."""
import json, pathlib, subprocess
H = pathlib.Path(__file__).parent
R = H.parent.parent
D = json.loads(subprocess.check_output(['node', '-e', "global.window=global;require(process.argv[1]);process.stdout.write(JSON.stringify(window.KV_DATA))", str(R / 'LF2_Klausurtrainer_Daten.js')]))
L = ('de', 'vi', 'ar', 'tr', 'es', 'pt', 'uk')
def daten(lf):
    return json.loads(subprocess.check_output(['node', '-e', "global.window=global;require(process.argv[1]);process.stdout.write(JSON.stringify(window.KV_DATA))", str(R / f'{lf}_Klausurtrainer_Daten.js')]))
def lies(D, praefix, sprachen, T):
    """Liest <praefix><lang>.txt (T Begriff~Erklärung, P Beispielsatz, E Merksatz, Q Frage|Antworten|Merksatz)."""
    def add(lang, de, text):
        assert text.strip(), (lang, de)
        T.setdefault(lang, {})[de] = text.strip()
    terms = {f"T{t['i']}": t for t in D['TERMS']}
    ph = {f"P{p.get('m', p['id'])}": p['ex'] for p in D['PH']}
    mc = {q['i']: q for q in D['MC']}
    for lang in sprachen:
        for line in (H / f'{praefix}{lang}.txt').read_text(encoding='utf-8').splitlines():
            key, rest = line.split('|', 1)
            if key[0] == 'T':
                t, d = rest.split('~'); add(lang, terms[key]['t']['de'], t); add(lang, terms[key]['d']['de'], d)
            elif key[0] == 'P':
                add(lang, ph[key]['de'], rest)
            elif key[0] == 'E':
                add(lang, mc[int(key[1:])]['e']['de'], rest)
            else:
                q = mc[int(key[1:])]; frage, antw, merk = rest.split('|'); a = antw.split(' / ')
                assert len(a) == len(q['o']), key
                add(lang, q['q']['de'], frage); add(lang, q['e']['de'], merk)
                for o, x in zip(q['o'], a): add(lang, o['de'], x)
def dialoge(datei):
    DIA = {}
    for line in (H / datei).read_text(encoding='utf-8').splitlines():
        if line.startswith('#'):
            m, wer, ware = line[1:].split('|'); d = DIA[int(m)] = {'wer': wer, 'ware': ware, 'a': {}}; continue
        key, rest = line.split('|', 1)
        teile = rest.split('¦'); assert len(teile) == len(L), (m, key, len(teile))
        t = dict(zip(L, teile))
        if key == 'K': d['k'] = t
        elif key.isupper(): d['a'][key] = {'t': t}
        else: d['a'][key.upper()]['r'] = t
    for d in DIA.values(): d['a'] = [d['a'][k] for k in 'ABC']
    return DIA
# Schwere Wörter in einfachem Deutsch: "Wortstamm|Erklärung"
W = dict(l.split('|') for l in (H / 'woerter.txt').read_text(encoding='utf-8').splitlines())
import re, time, sys
sys.path.insert(0, str(H))
import selbsttests as ST
ALLE = ('vi', 'ar', 'tr', 'es', 'pt', 'uk', 'ru')
U = (R / 'uebersicht_daten.js').read_text(encoding='utf-8')
U = json.loads(U[U.index('=') + 1:].strip().rstrip(';'))
SEKTION = {'LF%d' % i: 'LF%d' % i for i in range(1, 11)}
SEKTION.update({'WiSo1': 'WISO1', 'WiSo2': 'WISO2', 'WPF-Methoden': 'WPF-M', 'WPF-Grafiken': 'WPF-G', 'LFX': 'WPF-X'})
NAMEN = {fach: {int(re.sub(r'\D', '', m['id'])): m['title'] for g in U['groups'] for x in g['sections'] if x['id'] == sek for m in x['modules']} for fach, sek in SEKTION.items()}
BILD = {l.split()[0]: l.split()[1:] for l in (H / 'emojis.txt').read_text(encoding='utf-8').splitlines()}

def texte(m):
    for i in m['info']:
        yield i['t']; yield i['d']
    for q in m['fragen'] + m.get('sit', []):
        yield q['q']; yield from q['o']
        if q['e']['de']: yield q['e']
        if 's' in q: yield q['s']

def schreibe(fach, T, module):
    """Schreibt snacks/<fach>_daten.js. Angeboten werden nur Sprachen, in denen fast alle Texte vorliegen."""
    # Zahlen, Formeln und Abkürzungen (GTIN, · 1,07) brauchen keine Übersetzung
    alle = [x for m in module.values() for x in texte(m) if re.search('[a-zäöüß]{3}', x['de'])]
    quote = {l: sum(1 for x in alle if x.get(l) or x['de'] in T.get(l, {})) / len(alle) for l in ALLE}
    sprachen = [l for l in ALLE if quote[l] >= 0.75]
    benutzt = {x['de'] for x in alle}
    T = {l: {k: v for k, v in T.get(l, {}).items() if k in benutzt} for l in sprachen}
    for n, m in module.items():
        m['titel'] = NAMEN[fach].get(n, '')
    (R / 'snacks').mkdir(exist_ok=True)
    (R / 'snacks' / f'{fach}_daten.js').write_text('/* erzeugt von tools/snacks/bauen.py – nicht von Hand ändern */\nwindow.SNACK=' + json.dumps({'fach': fach, 'sprachen': sprachen, 'M': module, 'T': T, 'W': W}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    name = {'LFX': 'WPF-X'}.get(fach, fach).replace('LF', 'LF ', 1) if fach.startswith('LF') and fach != 'LFX' else {'LFX': 'WPF Datenschutz', 'WiSo1': 'WiSo 1', 'WiSo2': 'WiSo 2', 'WPF-Methoden': 'WPF Methoden', 'WPF-Grafiken': 'WPF Grafiken'}.get(fach, fach)
    (R / f'{fach}_Snacks.html').write_text(SEITE.replace('@NAME@', name).replace('@FACH@', fach), encoding='utf-8')
    print(f"{fach:13} {len(module):2} Module · {len(alle):4} Texte · " + ' '.join(f'{l}:{quote[l]:.0%}' for l in sprachen))

SEITE = '''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Kranich-Häppchen · @NAME@</title>
<link rel="stylesheet" href="snacks.css">
<link rel="stylesheet" href="ipad_touch.css">
</head>
<body>
<header><button id="zurueck" type="button">⬅️ Module</button><b>🐦 Kranich-Häppchen · @NAME@</b><span id="titel">Lernen wie im Chat</span><div id="bar"><i></i></div></header>
<main id="chat" aria-live="polite"></main>
<script src="snacks/@FACH@_daten.js" charset="utf-8"></script>
<script src="snacks/@FACH@_audio.js" charset="utf-8"></script>
<script src="punkte_konto.js" charset="utf-8"></script>
<script src="snacks.js" charset="utf-8"></script>
<script src="qr_button.js"></script>
<script src="tafel_zoom.js"></script>
</body>
</html>
'''

def klausurtrainer_module(D, MT, MQ, DIA):
    """LF 1 und LF 2: Begriffe und Fragen aus dem Klausurtrainer, dazu die Kundendialoge."""
    module = {}
    for n, d in DIA.items():
        info = [{'ic': t['ic'], 't': t['t'], 'd': t['d']} for t in D['TERMS'] if (MT[t['i']] if MT else t['m']) == n]
        info += [{'ic': '🗣️', 't': {'de': 'So klingt das', 'vi': 'Ví dụ', 'ar': 'مثال', 'tr': 'Örnek', 'es': 'Así suena', 'pt': 'É assim que soa', 'uk': 'Приклад'}, 'd': p['ex']} for p in D['PH'] if p.get('m', p['id']) == n]
        fragen = [{'ic': q['ic'], 'q': q['q'], 'o': q['o'], 'r': q['r'], 'e': q['e'], 'profi': bool(MQ) and q['i'] > 100} for q in D['MC'] if (MQ[q['i']] if MQ else q['m']) == n]
        module[n] = {'info': info, 'fragen': fragen, 'dia': d, 'wer': d['wer'], 'ware': d['ware']}
    return module

# LF 2
D, T = daten('LF2'), {}
lies(D, '', ('tr', 'es', 'pt', 'uk'), T)
for f in json.loads((H / 'fragen_es_pt_uk.json').read_text(encoding='utf-8')):
    for t in [f['q']] + f['o']:
        for lang in ('es', 'pt', 'uk'): T[lang][t['de']] = t[lang]
schreibe('LF2', T, klausurtrainer_module(D, None, None, dialoge('dialoge.txt')))
# Die LF2-Lern-Apps (kranich_kit.js) lesen diese Datei
(R / 'LF2_Snacks_Daten.js').write_text('/* erzeugt von tools/snacks/bauen.py – nicht von Hand ändern */\nwindow.SNACK=' + json.dumps({'T': T, 'DIA': dialoge('dialoge.txt'), 'W': W}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')

# LF 1: es/pt/uk stehen schon in den Daten; die Daten kennen keine Modulnummer je Begriff/Frage
D, T = daten('LF1'), {}
lies(D, 'lf1_', ('vi', 'ar', 'tr'), T)
def zuordnung(bereiche):
    return {i: m for m, ids in bereiche.items() for i in ids}
MT = zuordnung({1: range(1, 5), 2: range(5, 8), 3: range(8, 12), 4: (12, 13), 5: range(14, 18), 6: range(18, 21), 7: range(21, 24),
                8: range(24, 32), 9: range(32, 35), 10: range(35, 38), 11: range(38, 43), 12: range(43, 49)})
MQ = zuordnung({1: (1, 2, 101), 2: (3, 4, 5), 3: (6, 7, 8, 9, 102), 4: (10, 11), 5: (12, 13, 103), 6: (14, 15, 16, 104), 7: (17, 18, 19, 105),
                8: (*range(20, 27), 107), 9: (27, 28, 29, 106, 110), 10: (30, 31, 32), 11: (33, 34, 35, 108), 12: (36, 37, 38, 39, 109)})
assert set(MT) == {t['i'] for t in D['TERMS']} and set(MQ) == {q['i'] for q in D['MC']}
module = klausurtrainer_module(D, MT, MQ, dialoge('lf1_dialoge.txt'))
# Modul 13 (Präsentieren) gibt es nur im Selbsttest
d = ST.lies('LF1_M_13_Selbsttest_mehrsprachig.html')
einheit = d['D'] if isinstance(d['D'], dict) else next(x for x in d['D'] if x['n'] == 13)
fragen = []
for q in einheit['mc']:
    ids = q['id']
    for lang, tab in d['TR'].items():
        for de_, i in zip([q['f']] + q['o'], ids):
            ST.add(T, lang, de_, tab.get(i))
    fragen.append({'q': {'de': q['f']}, 'o': [{'de': x} for x in q['o']], 'r': q['r'], 'e': {'de': ''}})
module[13] = {'info': [], 'fragen': fragen, 'sit': [], 'wer': '👩‍🎓', 'ware': '🎤'}
schreibe('LF1', T, module)

# Alle übrigen Fächer aus den Selbsttests
for fach, bilder in BILD.items():
    T, module = {}, {}
    nummern = sorted({int(re.search(r'_M_(\d+)_', f.name).group(1)) for f in R.glob(f'{fach}_M_*_Selbsttest*.html')})
    for i, n in enumerate(nummern):
        module[n] = {**ST.modul(fach, n, T), 'wer': ['👩', '👨', '🧔', '👩‍🦱', '👨‍🦳', '👵'][i % 6], 'ware': bilder[(n - 1) % len(bilder)]}
    if fach == 'LFX':   # für WPF Datenschutz gibt es keine _ES-Selbsttests
        T['es'] = json.loads((H / 'lfx_es.json').read_text(encoding='utf-8'))
    schreibe(fach, T, module)
