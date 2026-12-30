#!/usr/bin/env python3
"""Trägt die Spielekiste in uebersicht_daten.js (Klassenspiele) und stundenplan_material.json ein (mehrfach ausführbar)."""
import json, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]
ALLE = ['vi', 'ar', 'es', 'pt', 'uk', 'ru', 'tr']
# Datei, Zeichen, Titel, Text, deutsch-nur
SPIELE = [
 ('Nachts_im_Kaufhaus', '🔦', 'Nachts im Kaufhaus', 'Alle zusammen suchen den Langfinger im Markt mit unsichtbaren Regalwänden. 1 bis 6 Personen.'),
 ('Ladenschluss', '🕗', 'Ladenschluss!', 'Alle zusammen bringen die Ware ins Regal, bevor es 20 Uhr ist. 1 bis 6 Personen.'),
 ('Pssst', '🤫', 'Pssst! Nur Geräusche', 'Eine Person macht Geräusche und Gesten, die anderen raten. 2 bis 6 Personen.'),
 ('Der_erste_Laden', '🏪', 'Der erste Laden', 'Waren holen, Regalpläne merken, den eigenen Laden einrichten. 1 bis 4 Personen.'),
 ('Moewenmarkt-Domino', '🐣', 'Möwenmarkt-Domino', 'Warenkärtchen passend anlegen und Punkte sammeln. 1 bis 4 Personen.'),
 ('Das_unsichtbare_Lager', '📦', 'Das unsichtbare Lager', 'Für Fachlageristen: Aufträge holen, unsichtbare Regalwände merken, Lagerfragen. 1 bis 4 Personen.'),
 ('Deckwort', '🕵️', 'Deckwort', 'Zwei Teams finden Wörter mit nur einem Hinweiswort. 2 bis 8 Personen.'),
 ('Von_mau_bis_wow', '🌟', 'Von mau bis wow', 'Antworten ausdenken und gemeinsam von 1 bis 10 sortieren. 3 bis 8 Personen.'),
]
p = R / 'uebersicht_daten.js'
s = p.read_text(encoding='utf-8')
U = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
mods = next(g for g in U['groups'] if g['id'] == 'SPIELE')['sections'][-1]['modules']
mt = int(time.time())
mpfad = R / 'stundenplan_material.json'
M = json.loads(mpfad.read_text(encoding='utf-8'))
for datei, icon, titel, text in SPIELE:
    u = f'materials/klassenspiele/Spiel_{datei}.html'
    if u not in M['files']:
        M['files'].append(u)
    if any(x['u'] == u for m in mods for x in m['mats']):
        continue
    nr = max(int(m['id'][1:]) for m in mods) + 1
    lang = [] if 'Lager' in datei else ALLE
    mods.append({'id': f'S{nr}', 'label': icon, 'title': titel, 'blurb': text,
                 'mats': [{'u': u, 'label': f'{titel} (Spielen · mehrere Geräte oder eins)', 't': 'web', 'lang': lang, 'mt': mt, 'c': 'lernspiel', 'gruen': 1}],
                 'fit': 'Deutsch, mit Lagerfragen.' if 'Lager' in datei else 'Mit Fachfragen aus LF 1, LF 2, LF 4 oder WiSo 1 (wählbar) oder ohne.'})
p.write_text('window.UEB=' + json.dumps(U, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
mpfad.write_text(json.dumps(M, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('eingetragen')
