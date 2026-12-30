#!/usr/bin/env python3
"""Baut materials/klassenspiele/ebbe/fragen_lf4.js aus den LF4-Selbsttests (M 1-11).
Je Text: [de, es, pt, ru, vi, ar, tr, uk]."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
aus = []
for n in range(1, 12):
    s = (ROOT / f'LF4_M_{n}_Selbsttest_mehrsprachig.html').read_text(encoding='utf-8')
    mc = json.loads(re.search(r'var MC = (\[.*?\]);\n', s).group(1))
    trn = json.JSONDecoder().raw_decode(s[s.index('var TRN=') + 8:])[0]
    t = lambda de: [de] + trn.get(de, [])
    for q in mc:
        aus.append({'m': n, 'f': t(q['f']), 'o': [t(o) for o in q['o']], 'r': q['r'], 'e': t(q.get('e', ''))})
ziel = ROOT / 'materials/klassenspiele/ebbe/fragen_lf4.js'
ziel.write_text('/* erzeugt mit tools/ebbe/fragen.py */\nwindow.EBBE_FRAGEN=' + json.dumps(aus, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(aus), 'Fragen;', sum(len(q['e']) == 8 for q in aus), 'mit übersetzter Erklärung')

# LF 3 (M 1-18) und LF 5 (M 1-11): gleiche Spaltenfolge wie LF 4
dec = json.JSONDecoder()
SPALTEN = ['es', 'pt', 'ru', 'vi', 'ar', 'tr', 'uk']
def lies(s, marke):
    return dec.raw_decode(s[s.index(marke) + len(marke):].lstrip())[0]
def reihe(de, je):
    return [de] + [je.get(l) or '' for l in SPALTEN]
def schreibe(lf, liste):
    z = ROOT / f'materials/klassenspiele/ebbe/fragen_lf{lf}.js'
    z.write_text(f'/* erzeugt mit tools/ebbe/fragen.py */\nwindow.EBBE_FRAGEN_LF{lf}=' + json.dumps(liste, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    print(f'LF{lf}:', len(liste), 'Fragen')

lf3 = []
for n in range(1, 19):
    s = (ROOT / f'LF3_M_{n}_Selbsttest_mehrsprachig.html').read_text(encoding='utf-8')
    trn, lk = lies(s, 'var TRN='), lies(s, 'var LK=')
    t = lambda de: reihe(de, dict(zip(lk, trn.get(de, []))))
    for q in lies(s, 'var MC = '):
        lf3.append({'m': n, 'f': t(q['f']), 'o': [t(o) for o in q['o']], 'r': q['r'], 'e': t(q.get('e', ''))})
schreibe(3, lf3)

lf5 = []
for n in range(1, 12):
    s = (ROOT / f'LF5_M_{n}_Selbsttest_mehrsprachig.html').read_text(encoding='utf-8')
    for q in lies(s, 'window.PRUEFUNG=')['aufgaben']:
        if q['typ'] != 'mc':
            continue
        def t(fn):
            return reihe(fn(q), {l: fn(x) for l, x in q['tr'].items()})
        lf5.append({'m': n, 'f': t(lambda x: ' '.join(v for v in (x.get('situation'), x['f']) if v)),
                    'o': [t(lambda x, i=i: x['o'][i]) for i in range(len(q['o']))], 'r': q['r'], 'e': t(lambda x: x.get('e', ''))})
schreibe(5, lf5)
