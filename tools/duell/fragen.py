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
z = R / 'materials/klassenspiele/duell/fragen.js'
z.write_text('/* erzeugt mit tools/duell/fragen.py */\nwindow.DUELL_FRAGEN=' + json.dumps(aus, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print({k: len(v) for k, v in aus.items()}, z.stat().st_size)
