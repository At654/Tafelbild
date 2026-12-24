# -*- coding: utf-8 -*-
"""LF4 und LF5 (gemeinsam für V26/1 und V26/2): im Ankommen nur Fragen aus LF1, LF4, LF5.
Ersetzt WiSo-, LF2- und LF3-Fragen samt Lösung und Übersetzungen."""
import json, re, html, os
from druck import druck
P = PLAN = {}
def p(ziel, nr, quelle, qnr, marke): PLAN[(ziel, nr)] = (quelle, qnr, marke)
for z, nr, q, qn, m in [
 (1,'1.4','LF1_M_2','1.1','LF 1'), (1,'1.5','LF1_M_4','1.1','LF 1'),
 (2,'1.4','LF1_M_7','1.2','LF 1'), (2,'1.5','LF1_M_9','1.1','LF 1'),
 (3,'1.4','LF1_M_10','1.2','LF 1'), (3,'1.5','LF1_M_9','1.2','LF 1'),
 (4,'1.5','LF4_M_2','1.1','Modul 1'),
 (5,'1.4','LF4_M_3','1.1','Modul 2'), (5,'1.5','LF1_M_2','1.1','LF 1'),
 (6,'1.4','LF4_M_4','1.2','Modul 3'), (6,'1.5','LF1_M_4','1.1','LF 1'),
 (7,'1.5','LF4_M_5','1.2','Modul 4'),
 (8,'1.4','LF4_M_6','1.2','Modul 5'), (8,'1.5','LF4_M_3','1.3','Modul 2'),
 (9,'1.4','LF4_M_7','1.2','Modul 6'),
 (10,'1.4','LF4_M_8','1.1','Modul 7'), (10,'1.5','LF1_M_10','1.2','LF 1'),
 (11,'1.4','LF4_M_9','1.1','Modul 6'), (11,'1.5','LF1_M_12','1.1','LF 1')]:
    p(f'LF4_M_{z}', nr, q, qn, m)
for z, nr, q, qn, m in [
 (1,'5.','LF1_M_2','1.1','LF 1'), (2,'3.','LF4_M_2','1.2','LF 4'), (2,'5.','LF4_M_3','1.2','LF 4'),
 (3,'5.','LF4_M_5','1.2','LF 4'), (4,'5.','LF4_M_6','1.1','LF 4'), (5,'3.','LF4_M_7','1.1','LF 4'),
 (5,'4.','LF1_M_4','1.2','LF 1'), (7,'4.','LF4_M_11','1.1','LF 4'), (8,'5.','LF4_M_7','1.2','LF 4'),
 (9,'4.','LF4_M_6','1.2','LF 4'), (10,'4.','LF1_M_6','1.1','LF 1'), (11,'2.','LF1_M_7','1.1','LF 1')]:
    p(f'LF5_M_{z}', nr, q, qn, m)

BLOCK = re.compile(r'class="(?:q )?qt" data-k="([\w.]+)">(.*?)</div>(?:(?!class="(?:q )?qt").)*?<div class="sol"><b[^>]*>.*?</b>\s*<div(?: data-k="([\w.]+)")?>(.*?)</div>', re.S)
PRAEFIX = re.compile(r'^\s*\d\s*\.\s*\d?\s*(\([^)]*\)\s*)?')
SUFFIX = re.compile(r'\s*\((?:aus )[^)]*\)\s*$')
def rein(x): return SUFFIX.sub('', PRAEFIX.sub('', x))
def lies(f): return open(f, encoding='utf-8').read()
def schreib(f, t): open(f, 'w', encoding='utf-8').write(t)
def block(f):
    t = lies(f); i = t.index('const T=') + 8
    d, l = json.JSONDecoder().raw_decode(t[i:]); return t, d, i, i + l
def frage(t, nr):
    return next(m for m in BLOCK.finditer(t) if m.group(2).startswith(nr))
def neu_de(ziel, nr, de, marke):
    return f'{nr} ({marke}) {de}' if ziel.startswith('LF4') else f'{nr} {de} (aus {marke})'
def neu_tr(ziel, nr, x, marke):
    return f'{nr} ({marke}) {rein(x)}' if ziel.startswith('LF4') else f'{nr} {rein(x)} (aus {marke})'

def quelle(mod, nr, marke):
    t, d, _, _ = block(mod + '_Loesungen_mehrsprachig.html'); b = frage(t, nr)
    return dict(de=html.unescape(rein(b.group(2))), sol=b.group(4), tq=d[b.group(1)], ts=d.get(b.group(3)), marke=marke)
Q = {k: quelle(*v) for k, v in PLAN.items()}
ALT = {}   # (Ziel, Nr) -> alte deutsche Frage

for (ziel, nr), s in Q.items():
    f = ziel + '_Loesungen_mehrsprachig.html'
    t, d, a, e = block(f)
    b = frage(t, nr)
    ALT[(ziel, nr)] = (b.group(2), b.group(4))
    qk, sk = b.group(1), b.group(3)
    if not sk:                       # Zahlenantwort ohne Übersetzungsschlüssel
        sk = f'ank{nr.strip(".").replace(".", "_")}'
        von = b.start(4) - len('<div>')
        t = t[:von] + f'<div data-k="{sk}">' + t[b.start(4):]
        a = t.index('const T=') + 8; e = a + json.JSONDecoder().raw_decode(t[a:])[1]
    d[qk] = {k: neu_tr(ziel, nr, v, s['marke']) for k, v in s['tq'].items()}
    d.pop(sk, None)
    if s['ts']: d[sk] = s['ts']
    sep = (',', ':') if '":"' in t[a:a + 200] else (', ', ': ')
    t = t[:a] + json.dumps(d, ensure_ascii=False, separators=sep) + t[e:]
    for key, wert in ((qk, html.escape(neu_de(ziel, nr, s['de'], s['marke']), quote=False)), (sk, s['sol'])):
        t, n = re.subn(rf'(data-k="{re.escape(key)}">).*?(</div>)', lambda m: m.group(1) + wert + m.group(2), t, count=1, flags=re.S)
        assert n == 1
    schreib(f, t)
    if ziel.startswith('LF4'):
        druck(ziel + '.pdf', nr, f'({s["marke"]}) {s["de"]}')
    else:
        druck(ziel + '.pdf', nr, f'{s["de"]} (aus {s["marke"]})', muster=rf'^\s*{re.escape(nr)}\s.*\(aus (WiSo|LF [23])\)')
    print(ziel, nr, s['marke'], s['de'], '| alt:', ALT[(ziel, nr)][0])

# LF5: interaktives Blatt (SHEET) und Digitales Arbeitsblatt
def jsstr(x): return "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"
for (ziel, nr), s in Q.items():
    if not ziel.startswith('LF5'): continue
    alt = html.unescape(ALT[(ziel, nr)][0])
    kern = rein(alt)
    f = ziel + '.html'; t = lies(f)
    muster = re.compile(r'\{"q":' + re.escape(json.dumps(f'{nr} {kern}', ensure_ascii=False)[:-1]) + r'(?:[^"\\]|\\.)*","m":"(?:[^"\\]|\\.)*"')
    wert = '{"q":' + json.dumps(neu_de(ziel, nr, s['de'], s['marke']), ensure_ascii=False) + ',"m":' + json.dumps(html.unescape(s['sol']), ensure_ascii=False)
    t, n = muster.subn(lambda m: wert, t, count=1); assert n == 1 or kern not in t, (f, alt)
    if not n: print('  nicht in', f, kern)
    schreib(f, t)
    f = ziel + '_Digitales_Arbeitsblatt.html'
    if os.path.exists(f):
        t = lies(f)
        z = re.compile(r"^ \{q:'" + re.escape(jsstr(kern)[1:-1]) + r".*\}(,?)$", re.M)
        t, n = z.subn(lambda m: f" {{q:{jsstr(s['de'] + ' (aus ' + s['marke'] + ')')},model:{jsstr(html.unescape(s['sol']))},rows:2}}{m.group(1)}", t, count=1)
        assert n == 1 or kern not in t, (f, kern)
        if not n: print('  nicht in', f, kern)
        schreib(f, t)
