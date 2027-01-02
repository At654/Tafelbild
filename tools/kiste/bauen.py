#!/usr/bin/env python3
"""Baut je Spiel zwei Seiten: Unterrichtsversion (materials/klassenspiele/) und private Version (privat-spiele/)."""
from pathlib import Path
R = Path(__file__).resolve().parents[2]
# id: (Dateiname Unterricht, Titel)
SPIELE = {
    'kaufhaus': ('Spiel_Nachts_im_Kaufhaus.html', 'Nachts im Kaufhaus'),
    'ladenschluss': ('Spiel_Ladenschluss.html', 'Ladenschluss!'),
    'pssst': ('Spiel_Pssst.html', 'Pssst! Nur Geräusche'),
    'ersterladen': ('Spiel_Der_erste_Laden.html', 'Der erste Laden'),
    'domino': ('Spiel_Moewenmarkt-Domino.html', 'Möwenmarkt-Domino'),
    'lager': ('Spiel_Das_unsichtbare_Lager.html', 'Das unsichtbare Lager'),
    'deckwort': ('Spiel_Deckwort.html', 'Deckwort'),
    'maubiswow': ('Spiel_Von_mau_bis_wow.html', 'Von mau bis wow'),
    'stadtland': ('Spiel_Stadt_Land_Ware.html', 'Stadt, Land, Ware'),
    'punktewand': ('Spiel_Punktewand.html', 'Die Punktewand', 'klasse'),
    'vierreihe': ('Spiel_Vier_auf_dem_Regal.html', 'Vier auf dem Regal'),
    'versteck': ('Spiel_Versteckt_im_Regal.html', 'Versteckt im Regal'),
    'volletuete': ('Spiel_Volle_Tuete.html', 'Volle Tüte', 'klasse'),
    'muehle': ('', 'Mühle', 'privat'),
    'dame': ('', 'Dame', 'privat'),
    'hafenrennen': ('', 'Hafenrennen', 'privat'),
    'neuland': ('Spiel_Filialfieber.html', 'Neuland'),
    'kasse': ('Spiel_Halt_an_Kasse_3.html', 'Halt an Kasse 3!', 'klasse'),
    'wimmel': ('Spiel_Stolperfalle.html', 'Stolperfalle', 'klasse'),
    'regal': ('Spiel_Regalprofi.html', 'Regalprofi', 'klasse'),
    'chef': ('Spiel_Heute_bist_du_der_Chef.html', 'Heute bist du der Chef', 'klasse'),
    'kundschaft': ('Spiel_Die_Kundschaft_hat_gesprochen.html', 'Die Kundschaft hat gesprochen', 'klasse'),
    'pitch': ('Spiel_Gruender-Buehne.html', 'Gründer-Bühne', 'klasse'),
    'laufdiktat': ('Spiel_Merken_und_Flitzen.html', 'Merken und Flitzen', 'klasse'),
    'flunkern': ('Spiel_Wer_flunkert.html', 'Wer flunkert?', 'klasse'),
    'tauziehen': ('Spiel_Tauziehen_im_Lager.html', 'Tauziehen im Lager', 'klasse'),
}
def seite(sid, titel, klasse):
    if klasse and sid == 'neuland': titel = 'Filialfieber'
    base = '' if klasse else '../materials/klassenspiele/'
    root = '../../' if klasse else '../'
    zus = (f'<script src="{base}kiste/fragen.js"></script>\n<script src="{root}punkte_konto.js"></script>\n' if klasse
           else '<script src="zugang.js"></script>\n')
    return f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{titel}{'' if klasse else ' (privat)'}</title>
<link rel="stylesheet" href="{base}kiste/kit.css">
<link rel="stylesheet" href="{root}ipad_touch.css">
</head>
<body>
<main id="app"></main>
<script>window.KISTE_MODUS="{'klasse' if klasse else 'privat'}";window.LIVE_NS="kiste-{sid}";</script>
<script src="{root}live_net.js"></script>
<script src="{root}qrlib.js"></script>
{zus}<script src="{base}kiste/kit.js"></script>
<script src="{base}kiste/{sid}.js"></script>
</body>
</html>
'''
n = 0
for sid, (datei, titel, *nur) in SPIELE.items():
    if nur != ['privat']:
        (R / 'materials/klassenspiele' / datei).write_text(seite(sid, titel, True), encoding='utf-8'); n += 1
    if nur != ['klasse']:
        (R / 'privat-spiele' / f'{sid}.html').write_text(seite(sid, titel, False), encoding='utf-8'); n += 1
print(n, 'Seiten')
