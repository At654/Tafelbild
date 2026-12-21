#!/usr/bin/env python3
"""Baut LF2_Snacks_Daten.js (Übersetzungen nach deutschem Text, Kundendialoge, Worterklärungen).
Aufruf im Repo-Ordner:  python3 tools/snacks/bauen.py
es/pt/uk der Fragen und Antworten stammen aus der Kranich-Rallye (fragen_es_pt_uk.json)."""
import json, pathlib, subprocess
H = pathlib.Path(__file__).parent
R = H.parent.parent
D = json.loads(subprocess.check_output(['node', '-e', "global.window=global;require(process.argv[1]);process.stdout.write(JSON.stringify(window.KV_DATA))", str(R / 'LF2_Klausurtrainer_Daten.js')]))
terms = {f"T{t['i']}": t for t in D['TERMS']}
ph = {f"P{p['m']}": p['ex'] for p in D['PH']}
mc = {q['i']: q for q in D['MC']}
T = {}
def add(lang, de, text):
    assert text.strip(), (lang, de)
    T.setdefault(lang, {})[de] = text.strip()
for lang in ('tr', 'es', 'pt', 'uk'):
    for line in (H / f'{lang}.txt').read_text(encoding='utf-8').splitlines():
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
for f in json.loads((H / 'fragen_es_pt_uk.json').read_text(encoding='utf-8')):
    for t in [f['q']] + f['o']:
        for lang in ('es', 'pt', 'uk'): add(lang, t['de'], t[lang])
DIA = {}
L = ('de', 'vi', 'ar', 'tr', 'es', 'pt', 'uk')
for line in (H / 'dialoge.txt').read_text(encoding='utf-8').splitlines():
    if line.startswith('#'):
        m, wer, ware = line[1:].split('|'); d = DIA[int(m)] = {'wer': wer, 'ware': ware, 'a': {}}; continue
    key, rest = line.split('|', 1)
    teile = rest.split('¦'); assert len(teile) == len(L), (m, key, len(teile))
    t = dict(zip(L, teile))
    if key == 'K': d['k'] = t
    elif key.isupper(): d['a'][key] = {'t': t}
    else: d['a'][key.upper()]['r'] = t
for d in DIA.values(): d['a'] = [d['a'][k] for k in 'ABC']
# Schwere Wörter in einfachem Deutsch: "Wortstamm|Erklärung"
W = dict(l.split('|') for l in (H / 'woerter.txt').read_text(encoding='utf-8').splitlines())
# Prüfen: jeder Text hat jede Sprache
alle = [x for t in D['TERMS'] for x in (t['t'], t['d'])] + list(ph.values()) + [x for q in D['MC'] for x in [q['q'], q['e']] + q['o']]
fehlt = [(l, x['de']) for x in alle for l in ('tr', 'es', 'pt', 'uk') if x['de'] not in T[l]]
assert not fehlt, fehlt[:5]
assert sorted(DIA) == list(range(1, 16))
(R / 'LF2_Snacks_Daten.js').write_text('/* erzeugt von tools/snacks/bauen.py – nicht von Hand ändern */\nwindow.SNACK=' + json.dumps({'T': T, 'DIA': DIA, 'W': W}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print('ok', len(alle), 'Texte je Sprache,', len(W), 'Wörter')
