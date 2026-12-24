# -*- coding: utf-8 -*-
"""GTA-Auftakt LF4: Die Wiederholungsfragen kamen aus LF2 (hatte V26/1 nicht).
Stattdessen die LF1-Wiederholung aus dem LF2-Auftakt (gleiche Sprachen)."""
import re
def lies(f): return open(f, encoding='utf-8').read()
def fragen(t):
    """Textstücke der Wiederholungsfragen: von '{wh:true' bis zum Ende des Erklärtexts."""
    r = []
    for m in re.finditer(r'\{wh:true,', t):
        e = re.compile(r'\n\s*e:X\("(?:[^"\\]|\\.)*"(?:,"(?:[^"\\]|\\.)*")*\)\}').search(t, m.start()).end()
        r.append((m.start(), e))
    return r
a = lies('LF2_M_1_GTA_Auftakt_live.html'); f = 'LF4_M_1_GTA_Auftakt_live.html'; b = lies(f)
qa, qb = fragen(a), fragen(b)
assert len(qa) >= len(qb) > 0, (len(qa), len(qb))
neu = [a[s:e] for s, e in qa[:len(qb)]]
for (s, e), x in reversed(list(zip(qb, neu))): b = b[:s] + x + b[e:]
b = b.replace('wh:"Wiederholung LF 2"', 'wh:"Wiederholung LF 1"')
open(f, 'w', encoding='utf-8').write(b)
print(len(qa), len(qb)); [print(re.search(r'q:X\("([^"]*)"', x).group(1)) for x in neu]
