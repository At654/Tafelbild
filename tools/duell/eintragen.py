#!/usr/bin/env python3
"""Trägt das Möwen-Duell in uebersicht_daten.js (Klassenspiele) und stundenplan_material.json ein (mehrfach ausführbar)."""
import json, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]
u = 'materials/klassenspiele/Spiel_Moewen-Duell.html'
titel = 'Möwen-Duell'
p = R / 'uebersicht_daten.js'
s = p.read_text(encoding='utf-8')
U = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
mods = next(g for g in U['groups'] if g['id'] == 'SPIELE')['sections'][-1]['modules']
if not any(x['u'] == u for m in mods for x in m['mats']):
    nr = max(int(m['id'][1:]) for m in mods) + 1
    mods.append({'id': f'S{nr}', 'label': '🐦', 'title': titel,
                 'blurb': 'Quiz-Duell zu zweit, auch von zu Hause: per Link herausfordern und abwechselnd spielen.',
                 'mats': [{'u': u, 'label': f'{titel} (Spielen · zu zweit, auch zu Hause)', 't': 'web',
                           'lang': ['vi', 'ar', 'es', 'pt', 'uk', 'ru', 'tr'], 'mt': int(time.time()), 'c': 'lernspiel', 'gruen': 1}],
                 'fit': 'Wiederholung aus LF 1 bis LF 10, WiSo und WPF (wählbar).'})
    p.write_text('window.UEB=' + json.dumps(U, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
# Prüfungs-Varianten im selben Eintrag
for datei, name in [('Zwischenpruefung', 'Zwischenprüfung'), ('Abschlusspruefung', 'Abschlussprüfung')]:
    v = f'materials/klassenspiele/Spiel_Moewen-Duell_{datei}.html'
    U = json.loads(p.read_text(encoding='utf-8').split('=', 1)[1].rstrip().rstrip(';'))
    mods = next(g for g in U['groups'] if g['id'] == 'SPIELE')['sections'][-1]['modules']
    mod = next(m for m in mods if any(x['u'] == u for x in m['mats']))
    if not any(x['u'] == v for x in mod['mats']):
        mod['mats'].append(dict(mod['mats'][0], u=v, label=f'{titel} {name} (Spielen · Prüfungsvorbereitung)', mt=int(time.time())))
        p.write_text('window.UEB=' + json.dumps(U, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    M2 = json.loads((R / 'stundenplan_material.json').read_text(encoding='utf-8'))
    if v not in M2['files']:
        M2['files'].append(v)
        (R / 'stundenplan_material.json').write_text(json.dumps(M2, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
mpfad = R / 'stundenplan_material.json'
M = json.loads(mpfad.read_text(encoding='utf-8'))
if u not in M['files']:
    M['files'].append(u)
    mpfad.write_text(json.dumps(M, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('eingetragen')
