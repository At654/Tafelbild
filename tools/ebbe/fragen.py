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
