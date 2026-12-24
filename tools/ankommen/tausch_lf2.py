# -*- coding: utf-8 -*-
"""LF2: WiSo-Frage (Nr. 5) im Ankommen ersetzen – steht nur im Druck-PDF und im Lösungsblatt.
Quelle: Frage samt Lösung und Übersetzungen aus dem Lösungsblatt eines anderen LF2-Moduls."""
import json, re, html
from druck import druck
PLAN = {2: (15, 4, 'LF 1'), 3: (9, 4, 'LF 1'), 4: (2, 2, 'Modul 1')}
PLAN.update({n: (n - 2, 2, f'Modul {n - 3}') for n in range(5, 16)})
BLOCK = re.compile(r'<div class="q qt" data-k="(\w+)">(.*?)</div>\s*<div class="sol"><b data-k="\w+">.*?</b>\s*<div data-k="(\w+)">(.*?)</div>', re.S)
PRAEFIX = re.compile(r'^\s*\d\s*\.\s*(\([^)]*\)\s*)?')

def lies(n):
    f = f'LF2_M_{n}_Loesungen_mehrsprachig.html'
    t = open(f, encoding='utf-8').read()
    i = t.index('const T=') + 8
    d, l = json.JSONDecoder().raw_decode(t[i:])
    return f, t, d, i, i + l

def frage(t, nr):
    return next(m for m in BLOCK.finditer(t) if m.group(2).startswith(f'{nr}. '))

QUELLEN = {}
for n, (m, nr, marke) in PLAN.items():
    _, t, d, _, _ = lies(m); b = frage(t, nr)
    QUELLEN[n] = (html.unescape(PRAEFIX.sub('', b.group(2))), b.group(4), d[b.group(1)], d[b.group(3)], marke)

for n, (de, sol, tq, ts, marke) in QUELLEN.items():
    f, t, d, a, e = lies(n)
    b = frage(t, 5)
    qk, sk = b.group(1), b.group(3)
    d[qk] = {k: f'5. ({marke}) ' + PRAEFIX.sub('', v) for k, v in tq.items()}
    d[sk] = ts
    t = t[:a] + json.dumps(d, ensure_ascii=False) + t[e:]
    for key, wert in ((qk, f'5. ({marke}) {html.escape(de, quote=False)}'), (sk, sol)):
        t = re.sub(rf'(data-k="{key}">).*?(</div>)', lambda m: m.group(1) + wert + m.group(2), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
    druck(f'LF2_M_{n}.pdf', '5.', f'({marke}) {de}')
    print(n, marke, de, '|', sol)
