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
def schreibe(lf, D, T, DIA, extra, module):
    # Prüfen: jeder Text hat jede Sprache (aus den Daten selbst oder aus den Übersetzungen)
    alle = [x for t in D['TERMS'] for x in (t['t'], t['d'])] + [p['ex'] for p in D['PH']] + [x for q in D['MC'] for x in [q['q'], q['e']] + q['o']]
    fehlt = [(l, x['de']) for x in alle for l in L[1:] if not x.get(l) and x['de'] not in T.get(l, {})]
    assert not fehlt, fehlt[:5]
    assert sorted(DIA) == list(module)
    (R / f'{lf}_Snacks_Daten.js').write_text('/* erzeugt von tools/snacks/bauen.py – nicht von Hand ändern */\nwindow.SNACK=' + json.dumps({'T': T, 'DIA': DIA, 'W': W, **extra}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    print(lf, 'ok:', len(alle), 'Texte je Sprache,', len(DIA), 'Module')

# LF 2
D, T = daten('LF2'), {}
lies(D, '', ('tr', 'es', 'pt', 'uk'), T)
for f in json.loads((H / 'fragen_es_pt_uk.json').read_text(encoding='utf-8')):
    for t in [f['q']] + f['o']:
        for lang in ('es', 'pt', 'uk'): T[lang][t['de']] = t[lang]
schreibe('LF2', D, T, dialoge('dialoge.txt'), {}, range(1, 16))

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
schreibe('LF1', D, T, dialoge('lf1_dialoge.txt'), {'MT': MT, 'MQ': MQ}, range(1, 13))
