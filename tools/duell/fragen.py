#!/usr/bin/env python3
"""Baut materials/klassenspiele/duell/fragen.js aus den Vorstunden-Blitzen (MC und Richtig/Falsch).
Aufruf aus dem Repo-Ordner: python3 tools/duell/fragen.py"""
import glob, hashlib, json, pathlib, re

R = pathlib.Path(__file__).resolve().parents[2]
L = ['de', 'vi', 'ar', 'es', 'pt', 'uk', 'ru', 'tr']
THEMEN = ['LF1', 'LF2', 'LF3', 'LF4', 'LF5', 'LF6', 'LF7', 'LF8', 'LF9', 'LF10', 'LFX',
          'WiSo1', 'WiSo2', 'WPF-Methoden', 'WPF-Grafiken', 'WPF-Rechenfit']
text = lambda o: {l: o[l] for l in L if o.get(l)}
aus, gesehen = {t: [] for t in THEMEN}, set()
for f in sorted(glob.glob(str(R / 'materials/vorstunden-blitz/*.html'))):
    thema = pathlib.Path(f).name.split('_')[0]
    if thema not in aus:
        continue
    s = pathlib.Path(f).read_text(encoding='utf-8')
    d = json.JSONDecoder().raw_decode(s[s.index('window.BLITZ=') + 13:])[0]
    for q in d['q']:
        if q['ty'] not in ('mc', 'tf'):
            continue
        i = hashlib.sha1(q['q']['de'].encode()).hexdigest()[:8]
        e = {'i': i, 'f': text(q['q'])}
        if q['ty'] == 'mc':
            richtig = [k for k, o in enumerate(q['o']) if o['ok']]
            if len(richtig) != 1:
                continue
            e['o'], e['r'] = [text(o['t']) for o in q['o']], richtig[0]
            i = hashlib.sha1((q['q']['de'] + e['o'][e['r']]['de']).encode()).hexdigest()[:8]
            e['i'] = i
        else:
            e['r'] = 0 if q['ok'] else 1          # ohne 'o': Richtig / Falsch
        if q.get('x'):
            e['x'] = text(q['x'])
        if i not in gesehen:
            gesehen.add(i)
            aus[thema].append(e)
# Eigene Prüfungsfragen für die Prüfungs-Varianten
from pruefung import K, K2, K3, K4
ueb = {}
for f in sorted(glob.glob(str(R / 'tools/duell/pruefung_ueb*.txt'))):
    for zeile in pathlib.Path(f).read_text(encoding='utf-8').splitlines():
        if zeile.startswith('#'):
            nr = int(zeile[1:])
        elif zeile:
            l, *teile = zeile.split('|')
            assert len(teile) == 6 and l not in ueb.setdefault(nr, {}), (nr, l)
            ueb[nr][l] = teile
nr = 0
for thema, fragen in [p for k in (K, K2, K3, K4) for p in zip(['ZP', 'APW', 'APV', 'APS'], k.values())]:
    aus.setdefault(thema, [])
    for f, richtig, falsch, x in fragen:
        nr += 1
        de = [f, richtig, *falsch, x]
        assert sorted(ueb[nr]) == sorted(L[1:]), nr
        t = [dict(de=de[k], **{l: de[k] if ueb[nr][l][k] == '=' else ueb[nr][l][k] for l in L[1:]}) for k in range(6)]
        aus[thema].append({'i': hashlib.sha1((f + richtig).encode()).hexdigest()[:8], 'f': t[0], 'o': t[1:5], 'r': 0, 'x': t[5]})
assert nr == len(ueb)

# Zusatzfragen 1. Lehrjahr (extra.py)
from extra import RECHNEN, WISSEN
def neu(thema, f, o, x):
    i = hashlib.sha1((f['de'] + o[0]['de']).encode()).hexdigest()[:8]
    assert i not in gesehen, f['de']
    gesehen.add(i)
    aus[thema].append({'i': i, 'f': f, 'o': o, 'r': 0, 'x': x})
for f, o, x in RECHNEN:
    neu('WPF-Rechenfit', dict(zip(L, f)), [{'de': a} for a in o], {'de': x})
for thema, fragen in WISSEN.items():
    for t in fragen:
        d = [dict(zip(L, z)) for z in t]
        neu(thema, d[0], d[1:5], d[5])

z = R / 'materials/klassenspiele/duell/fragen.js'
z.write_text('/* erzeugt mit tools/duell/fragen.py */\nwindow.DUELL_FRAGEN=' + json.dumps(aus, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print({k: len(v) for k, v in aus.items()}, z.stat().st_size)
