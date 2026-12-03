#!/usr/bin/env python3
"""Baut materials/nützliches/KLA-Quiz-Arena/Quizze/liste.json.
Die Startseite der Quiz-Arena zeigt daraus alle fertigen Quizze, nach Lernfeld gruppiert.
Aufruf nach jedem neuen Quiz:  python3 tools/quizarena/liste.py"""
import json, os, re
D = os.path.join(os.path.dirname(__file__), '..', '..', 'materials', 'nützliches', 'KLA-Quiz-Arena', 'Quizze')
LANGS = ['ru', 'uk', 'pt', 'es', 'ar', 'tr', 'vi', 'ti']
out = []
for f in os.listdir(D):
    if not f.endswith('.json') or f == 'liste.json':
        continue
    q = json.load(open(os.path.join(D, f), encoding='utf-8'))
    qs = q.get('qs', [])
    spr = [l for l in LANGS if qs and all((x.get('q') or {}).get(l) for x in qs)]
    m = re.match(r'(LF|WiSo|WPF|Englisch|Mathe)\s*(\d*)', f, re.I)
    if m and m.group(1).upper() == 'LF':
        gruppe, gk = 'Lernfeld ' + m.group(2), int(m.group(2))
    elif m and m.group(1).lower() == 'wiso':
        gruppe, gk = 'WiSo ' + m.group(2), 100 + int(m.group(2) or 0)
    elif f.startswith('WPFMethoden'):
        gruppe, gk = 'WPF Methoden', 201
    elif f.startswith('WPFGrafiken'):
        gruppe, gk = 'WPF Grafiken', 202
    elif f.startswith('WPFRechenfit'):
        gruppe, gk = 'WPF Rechenfit', 203
    elif f.startswith('Englisch'):
        gruppe, gk = 'Englisch', 300
    else:
        gruppe, gk = 'Weitere', 999
    mm = re.search(r'Modul\s*(\d+)', f)
    if f.startswith('WiSo1Zusatz'):
        gk = 101.5; gruppe = 'WiSo 1'
    out.append({'gruppe': gruppe, 'gk': gk, 'mk': int(mm.group(1)) if mm else 0,
                'titel': q.get('title') or f[:-5], 'datei': f, 'fragen': len([x for x in qs if x.get('ty') != 'info']), 'sprachen': spr})
out.sort(key=lambda x: (x['gk'], x['mk'], x['titel']))
for x in out:
    del x['gk'], x['mk']
json.dump({'quizze': out}, open(os.path.join(D, 'liste.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('Quizze in liste.json:', len(out))
