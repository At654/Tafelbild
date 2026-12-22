#!/usr/bin/env python3
"""Papier-Punktekonten nach der neuen Regel (3 × 5 Punkte je Modul, 40/20/40).
   Modulnamen aus stundenplan.html (CAT_RAW). Aufruf im Repo-Root: python3 tools/punktekonto/bogen.py"""
import json, html, subprocess, tempfile, os
s = open('stundenplan.html', encoding='utf-8').read()
cat = json.JSONDecoder().raw_decode(s[s.index('const CAT_RAW=') + len('const CAT_RAW='):])[0]
# Datei -> (Lernfeld, Zusatz im Kopf)
BOGEN = {f'LF{n}_Uebersicht_Punktekonto.pdf': (f'LF{n}', '') for n in (3, 5, 6, 7, 8, 9, 10)}
BOGEN['LF4_Uebersicht_Punktekonto_V26-2.pdf'] = ('LF4', ' · Klasse V26/2')

# Entwürfe nur für die Lehrkraft: eigener Ordner (tools/matmap durchsucht ihn nicht), in keiner Schüleransicht verlinkt
ORDNER = 'lehrkraft/punktekonten'
ENTWUERFE = {'LF1': 'Lernfeld 1', 'LF2': 'Lernfeld 2', 'WISO1': 'WiSo 1', 'WISO2': 'WiSo 2', 'WPF-M': 'WPF Methoden',
             'WPF-G': 'WPF Grafiken', 'WPF-R': 'WPF Rechenfit', 'ENG': 'Englisch', 'MATHE': 'Mathematik (Lager)'}
for k, n in ENTWUERFE.items():
    BOGEN[f"{ORDNER}/{k.replace('WISO', 'WiSo')}_Punktekonto_Entwurf.pdf"] = (k, ' · Entwurf')

def module(k):
    items = [dict(m) for m in cat[k]['items']]
    if k == 'WISO2':  # Modul 1 steckt im Auftakt-Eintrag
        items[0] = {'i': 'M1', 'n': items[0]['n'].split('M 1 ', 1)[1]}
    if k == 'ENG':    # ohne Übungsklausuren (E6, E11) und Rückblick (E12)
        return [m for m in items if m['i'] not in ('E6', 'E11', 'E12')]
    if k == 'WISO1':
        return [m for m in items if m['i'][0] in 'MC']
    return [m for m in items if m['i'][0] == 'M']

def seite(lf, zusatz):
    mods = module(lf)
    zeilen = ''.join(f"<tr><td><b>{m['i']}</b> {html.escape(m['n'])}</td>" + '<td></td>' * 5 + '</tr>' for m in mods)
    le = len(mods) * 15 + 50
    note = ('Klausur(en) 40 % ______ &nbsp;·&nbsp; Fachgespräch 20 % ______ &nbsp;·&nbsp; Lerneinsatz 40 % ______'
            if lf.startswith('LF') else 'Klausur(en) ____ % ______ &nbsp;·&nbsp; Lerneinsatz ____ % ______')
    return f'''<!DOCTYPE html><html lang="de"><meta charset="utf-8"><style>
@page{{size:A4;margin:11mm}} body{{font:10.5pt/1.3 Arial,sans-serif;margin:0;color:#111}}
h1{{font-size:15pt;margin:0 0 2px;color:#13275a}} p{{margin:5px 0}}
table{{width:100%;border-collapse:collapse;margin:6px 0}} th,td{{border:1px solid #777;padding:3px 5px;height:6.2mm}}
th{{background:#e9edf7;font-size:9pt}} td:first-child{{width:42%}} tr{{break-inside:avoid}}
</style><body>
<p style="text-align:right">Name: ______________________ &nbsp; Datum: __________</p>
<h1>Mein Punktekonto {ENTWUERFE.get(lf) or lf.replace('LF', 'Lernfeld ')}{zusatz}</h1>
<p><b>{html.escape(cat[lf]['name'])}</b></p>
<p>In jedem Modul gibt es 3 × 5 = 15 Punkte. Zuerst schätzen, dann eintragen.</p>
<table><thead><tr><th>Modul</th><th>Arbeitsblatt und Arbeitsheft<br>5</th><th>Selbsttest<br>5</th><th>Spiele<br>5</th><th>Summe<br>15</th><th>geschätzt<br>15</th></tr></thead><tbody>{zeilen}</tbody></table>
<table><tr><td>Anwesenheit und Pünktlichkeit (oder Fehlzeiten geklärt und nachgeholt)</td><td style="width:18%">____ / 20</td></tr>
<tr><td>Verhalten und Mitarbeit</td><td>____ / 30</td></tr>
<tr><td style="height:11mm">Ich beantrage Punkte für: ……………………………………………………</td><td>____ Punkte</td></tr>
<tr><td><b>Lerneinsatz gesamt</b> ({len(mods)} Module und Arbeitshaltung)</td><td><b>____ / {le}</b></td></tr></table>
<p><b>Zeugnisnote:</b> {note} &nbsp;→&nbsp; Note ______</p>
<p>Note 1 ab 92 % · 2 ab 81 % · 3 ab 67 % · 4 ab 50 % · 5 ab 30 % · 6 unter 30 %</p>'''

js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const [h,o] of JSON.parse(process.argv[1])){await p.goto('file://'+h);await p.pdf({path:o,preferCSSPageSize:true,printBackground:true});}await b.close()})()"
os.makedirs(ORDNER, exist_ok=True)
with tempfile.TemporaryDirectory() as t:
    jobs = []
    for datei, (lf, z) in BOGEN.items():
        h = os.path.join(t, os.path.basename(datei) + '.html')
        open(h, 'w', encoding='utf-8').write(seite(lf, z))
        jobs.append([h, os.path.abspath(datei)])
    subprocess.run(['node', '-e', js, json.dumps(jobs)], check=True)
print('erzeugt:', ', '.join(BOGEN))
