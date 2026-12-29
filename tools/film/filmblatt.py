#!/usr/bin/env python3
"""Papiervariante zu den Modulfilmen LF4 M6–10: ein Blatt zum Mitschreiben mit Wortliste in 7 Sprachen.
Aufruf im Repo-Ordner:  python3 tools/film/filmblatt.py   (braucht playwright für Python oder Node)"""
import json, pathlib, subprocess, html
R = pathlib.Path(__file__).resolve().parent.parent.parent
SPR = ['vi', 'ar', 'tr', 'es', 'pt', 'uk', 'ru']
NAMEN = ['Tiếng Việt', 'العربية', 'Türkçe', 'Español', 'Português', 'Українська', 'Русский']
BOX = '☐ '
BLAETTER = {
 6: ('Verkaufszonen', 'Warum steht die Milch ganz hinten?', [
    ('Kreuze an: Wie laufen die meisten Kunden?', BOX+'rechts herum &nbsp; '+BOX+'links herum &nbsp;&nbsp;|&nbsp;&nbsp; '+BOX+'außen &nbsp; '+BOX+'durch die Mitte'),
    ('Schreibe zwei verkaufsstarke Zonen auf.', 2),
    ('Schreibe zwei verkaufsschwache Zonen auf.', 2),
    ('Mit was kann man eine schwache Zone aufwerten?', 1)]),
 7: ('Warenträger und Platzierungsarten', 'Warum steht die Tomatensoße neben den Nudeln?', [
    ('Schreibe drei Warenträger auf.', 3),
    ('Verbundplatzierung heißt: Artikel, die sich …………………………, stehen zusammen.', 0),
    ('Chips stehen im Regal und auch an der Kasse. Wie heißt das?', 1)]),
 8: ('Regalzonen und Regalplatzierung', 'Warum steht das teure Müsli vor deinen Augen?', [
    ('Trage die vier Regalzonen ein (von oben nach unten).', 4),
    ('Kreuze an: Was gehört in die Sichtzone?', BOX+'schwere Ware &nbsp; '+BOX+'Ware mit viel Gewinn &nbsp; '+BOX+'Eigenmarken'),
    ('Band oder Block? Senkrecht über alle Zonen heißt …………………………platzierung.', 0)]),
 9: ('Sortiment im Verkaufsraum', 'Nur Socken oder fast alles: Welcher Laden ist besser?', [
    ('Breit heißt: viele …………………………', 0),
    ('Tief heißt: große …………………………', 0),
    ('Sportgeschäft: Schreibe je ein Beispiel für Kern-, Rand- und Saisonsortiment auf.', 3),
    ('Nenne einen Vorteil der Eigenmarke.', 1)]),
 10: ('Preisauszeichnung', 'Müsli A (375 g, 2,25 €) oder Müsli B (500 g, 2,75 €): Was ist günstiger?', [
    ('Was steht auf dem Preisschild? Schreibe vier Angaben auf.', 4),
    ('Rechne den Grundpreis für Müsli A und Müsli B.', 2),
    ('Am Regal 1,99 €, an der Kasse 2,49 €. Kann die Kundin 1,99 € verlangen?', BOX+'ja &nbsp; '+BOX+'nein')]),
}
CSS = """@page{size:A4;margin:12mm 14mm}body{font:12.5pt/1.35 'DejaVu Sans',sans-serif;margin:0}
h1{font-size:17pt;margin:0}h2{font-size:12.5pt;margin:8px 0 2px}.kopf{display:flex;justify-content:space-between;border-bottom:2px solid #000;padding-bottom:5px;margin-bottom:6px}
.z{border-bottom:1px solid #888;height:22px}table{width:100%;border-collapse:collapse;font-size:8.5pt;margin-top:4px}
td,th{border:1px solid #999;padding:2px 3px;text-align:left;vertical-align:top}.kasten{border:2px solid #000;border-radius:8px;padding:7px 10px}"""
for n, (titel, raetsel, aufgaben) in BLAETTER.items():
    szenen = json.loads((R/'tools'/'film'/f'lf4m{n}.json').read_text(encoding='utf-8'))
    teile = [f'<div class="kopf"><h1>LF 4 · Modul {n}: {titel}<br><small>Filmblatt</small></h1><div>Name: ……………………<br>Datum: ……………………</div></div>',
             f'<div class="kasten"><b>Vor dem Film – das Rätsel:</b> {raetsel}<br><b>Mein Tipp:</b><div class="z"></div></div>']
    for i, (frage, platz) in enumerate(aufgaben, 1):
        teile.append(f'<h2>{i}. {frage}</h2>')
        if isinstance(platz, str): teile.append(f'<div>{platz}</div>')
        else: teile.append('<div class="z"></div>' * platz)
    teile.append('<h2>Nach dem Film: Mein Tipp war &nbsp; '+BOX+'richtig &nbsp; '+BOX+'teilweise richtig &nbsp; '+BOX+'falsch</h2>')
    begriffe = [x for s in szenen for x in s['items']]
    teile.append('<h2>Wortliste</h2><table><tr><th>Deutsch</th>' + ''.join(f'<th>{x}</th>' for x in NAMEN) + '</tr>' +
        ''.join('<tr><td><b>'+html.escape(b['l']['de'])+'</b></td>' + ''.join(
            f'<td dir="{"rtl" if k=="ar" else "ltr"}">{html.escape(b["l"][k])}</td>' for k in SPR) + '</tr>' for b in begriffe) + '</table>')
    (R/f'LF4_M_{n}_Filmblatt.html').write_text(f'<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>LF 4 M {n} Filmblatt</title><style>{CSS}</style>{"".join(teile)}', encoding='utf-8')
# Fehlersuch-Film: Blatt zum Mitschreiben
fs = json.loads((R/'tools'/'film'/'lf4fehler.json').read_text(encoding='utf-8'))
teile = ['<div class="kopf"><h1>LF 4 · Fehlersuch-Film<br><small>Wiederholung vor der Klausur</small></h1><div>Name: ……………………<br>Datum: ……………………</div></div>',
         '<div class="kasten">Im Laden sind <b>fünf Fehler</b>. Schreibe zu jeder Station den Fehler und deine Verbesserung auf.</div>']
for i in range(1, 6):
    teile.append(f'<h2>Station {i}</h2><div>Fehler:</div><div class="z"></div><div class="z"></div><div>So ist es richtig:</div><div class="z"></div><div class="z"></div>')
(R/'LF4_Fehlersuch_Filmblatt.html').write_text(f'<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Fehlerblatt</title><style>{CSS}</style>{"".join(teile)}', encoding='utf-8')
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();
for(const n of [6,7,8,9,10]){await p.goto('file://'+process.argv[1]+'/LF4_M_'+n+'_Filmblatt.html');
await p.pdf({path:process.argv[1]+'/LF4_M_'+n+'_Filmblatt.pdf',preferCSSPageSize:true,printBackground:true});}await p.goto('file://'+process.argv[1]+'/LF4_Fehlersuch_Filmblatt.html');await p.pdf({path:process.argv[1]+'/LF4_Fehlersuch_Filmblatt.pdf',preferCSSPageSize:true});await b.close();})();"""
subprocess.run(['node', '-e', js, str(R)], check=True)
for n in BLAETTER: (R/f'LF4_M_{n}_Filmblatt.html').unlink()
(R/'LF4_Fehlersuch_Filmblatt.html').unlink()
