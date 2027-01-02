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
 ('Stadt_Land_Ware', '🔤', 'Stadt, Land, Ware', 'Ein Buchstabe, vier Felder: Fachwörter finden und gegenseitig prüfen. 2 bis 8 Personen.'),
 ('Punktewand', '🧱', 'Die Punktewand', 'Thema und Punktzahl wählen, Fachfragen beantworten. 1 bis 8 Personen oder Teams.'),
 ('Vier_auf_dem_Regal', '🔴', 'Vier auf dem Regal', 'Vier in eine Reihe, vorher eine Fachfrage. 2 Personen oder Teams.'),
 ('Versteckt_im_Regal', '📦', 'Versteckt im Regal', 'Waren per Koordinate suchen. 2 Personen oder Teams.'),
 ('Volle_Tuete', '🛍️', 'Volle Tüte', 'Fachwörter Buchstabe für Buchstabe raten. 1 bis 6 Personen.'),
 ('Halt_an_Kasse_3', '✋', 'Halt an Kasse 3!', 'Verkaufen, Ausweis oder Stopp? Jugendschutz, Falschgeld, Zahlung, Reklamation. 1 bis 6 Personen.'),
 ('Stolperfalle', '⚠️', 'Stolperfalle', 'Gefahren und Fehler in Verkaufsraum, Lager und Kasse finden. 1 bis 6 Personen.'),
 ('Regalprofi', '📦', 'Regalprofi', 'Ware in Reck-, Sicht-, Griff- und Bückzone räumen, MHD beachten. 1 bis 6 Personen.'),
 ('Heute_bist_du_der_Chef', '👔', 'Heute bist du der Chef', 'Gemeinsam entscheiden: Umsatz, Kundschaft und Team im Blick. 1 bis 6 Personen.'),
 ('Die_Kundschaft_hat_gesprochen', '🗣️', 'Die Kundschaft hat gesprochen', 'Teams raten die häufigsten Antworten. 2 bis 6 Teams.'),
 ('Gruender-Buehne', '🎤', 'Gründer-Bühne', 'Ein Produkt vorstellen, die anderen investieren Spielgeld. 2 bis 6 Teams.'),
 ('Merken_und_Flitzen', '🏃', 'Merken und Flitzen', 'Fachsatz kurz ansehen und aus dem Kopf schreiben. 1 bis 6 Personen.'),
 ('Wer_flunkert', '🤥', 'Wer flunkert?', 'Drei Aussagen, eine ist falsch. 1 bis 6 Teams.'),
 ('Filialfieber', '🏬', 'Filialfieber', 'Handelsketten erobern die Stadt: Personal verteilen, Werbung machen, Fachfragen beantworten. 2 bis 5 Teams.'),
 ('Tauziehen_im_Lager', '🪢', 'Tauziehen im Lager', 'Zwei Teams ziehen mit richtigen Antworten am Seil. 2 bis 8 Personen.'),
]
LANG6 = ['vi', 'ar', 'es', 'pt', 'uk']
NEU = ('Stadt_Land_Ware', 'Punktewand', 'Vier_auf_dem_Regal', 'Versteckt_im_Regal', 'Volle_Tuete', 'Filialfieber')
FIT = {'Stadt_Land_Ware': 'Wortschatz, ohne Fachfragen.', 'Volle_Tuete': 'Rechtschreibung und Fachwörter, Fachfragen wählbar.',
       'Punktewand': 'Wiederholung aus LF 1 bis LF 5 und WiSo 1.'}
# Druckfassungen (nur Deutsch)
DRUCK = {'Halt_an_Kasse_3': 'Spiel_Kasse3_Druck.pdf', 'Regalprofi': 'Spiel_Regalprofi_Druck.pdf',
         'Merken_und_Flitzen': 'Spiel_Laufdiktat_Druck.pdf', 'Wer_flunkert': 'Spiel_Flunkern_Druck.pdf'}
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
    lang = [] if 'Lager' in datei else LANG6 + ['ru'] if datei == 'Filialfieber' else LANG6 if datei in NEU else ALLE
    mods.append({'id': f'S{nr}', 'label': icon, 'title': titel, 'blurb': text,
                 'mats': [{'u': u, 'label': f'{titel} (Spielen · mehrere Geräte oder eins)', 't': 'web', 'lang': lang, 'mt': mt, 'c': 'lernspiel', 'gruen': 1}],
                 'fit': FIT[datei] if datei in FIT else 'Deutsch, mit Lagerfragen.' if 'Lager' in datei else 'Mit Fachfragen aus LF 1 bis LF 5 oder WiSo 1 (wählbar) oder ohne.'})
for datei, pdf in DRUCK.items():
    u, d = f'materials/klassenspiele/Spiel_{datei}.html', f'materials/klassenspiele/{pdf}'
    m = next(m for m in mods if any(x['u'] == u for x in m['mats']))
    if not any(x['u'] == d for x in m['mats']):
        m['mats'].append({'u': d, 'label': f"{m['title']} (Ausdrucken, mit Lösungen)", 't': 'pdf', 'lang': [], 'mt': mt, 'c': 'lernspiel'})
    if d not in M['files']:
        M['files'].append(d)
p.write_text('window.UEB=' + json.dumps(U, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
mpfad.write_text(json.dumps(M, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('eingetragen')
