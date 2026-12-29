#!/usr/bin/env python3
"""Baut den „Vorstunden-Blitz“ (5-Minuten-Wiederholung) je Modul und trägt ihn in uebersicht_daten.js ein.
Quelle: Quizze der KLA Quiz-Arena; WiSo2 M1 und LFX aus den Selbsttests; Fachlager-Mathe aus gen.js.
Mehrfach ausführbar. Aufruf aus dem Repo-Ordner: python3 tools/vorstunden-blitz/build.py"""
import json, pathlib, re, time, html

R = pathlib.Path(__file__).resolve().parents[2]
OUT = R / 'materials' / 'vorstunden-blitz'
QUIZ = R / 'materials' / 'nützliches' / 'KLA-Quiz-Arena' / 'Quizze'
REIHE = ['de', 'vi', 'ar', 'uk', 'es', 'pt', 'ru', 'tr']          # kein Tigrinya

up = R / 'uebersicht_daten.js'
raw = up.read_text(encoding='utf-8')
U = json.loads(raw[raw.index('=') + 1:].strip().rstrip(';'))
MOD = {(s['id'], m['id']): m for g in U['groups'] for s in g['sections'] for m in s['modules']}

def rein(o):
    """Bilder, Zeiten und Tigrinya weglassen."""
    if isinstance(o, dict):
        return {k: rein(v) for k, v in o.items() if k not in ('img', 'cr', 'time', 'id', 'ti')}
    return [rein(x) for x in o] if isinstance(o, list) else o

def aus_quiz(datei):
    return [rein(q) for q in json.loads(datei.read_text(encoding='utf-8'))['qs']
            if q['ty'] in ('mc', 'tf', 'match', 'puzzle', 'num')]

def js_var(datei, name):
    s = datei.read_text(encoding='utf-8')
    i = s.index('var %s = ' % name) + len('var %s = ' % name)
    return json.JSONDecoder().raw_decode(s[i:])[0]

def aus_selbsttest(de, es=None):
    mc, mc2 = js_var(de, 'MC'), js_var(es, 'MC') if es else None
    z, z2 = js_var(de, 'ZUORD'), js_var(es, 'ZUORD') if es else None
    t = lambda a, b: dict(de=a, es=b) if es else dict(de=a)
    out = []
    for i, f in enumerate(mc):
        g = mc2[i] if es else f
        q = dict(ty='mc', q=t(f['f'], g['f']), o=[dict(t=t(o, g['o'][k]), ok=int(k == f['r'])) for k, o in enumerate(f['o'])])
        if f.get('e'):
            q['x'] = t(f['e'], g.get('e', ''))
        out.append(q)
    frage = dict(de='Was gehört zusammen?', es='¿Qué va junto?') if es else dict(de='Was gehört zusammen?')
    paare, gesehen = [], set()
    for i, p in enumerate(z):                                     # gleiche rechte Seiten wären mehrdeutig
        if p['e'] in gesehen:
            continue
        gesehen.add(p['e'])
        g = z2[i] if es else p
        paare.append(dict(l=t(p['b'], g['b']), r=t(p['e'], g['e'])))
    if len(paare) >= 3:
        out.append(dict(ty='match', q=frage, pr=paare))
    return out

# (Abschnitt, Modul) -> Dateiname-Stamm, Kurzcode
ART = [('LF%d' % n, 'LF%d' % n, 'LF%d_M_' % n, 'LF%d Modul' % n) for n in range(1, 11)] + [
    ('WISO1', 'WiSo1', 'WiSo1_M_', 'WiSo1 Modul'), ('WISO1', 'WiSo1', 'WiSo1_C_', 'WiSo1Zusatz Modul'),
    ('WISO2', 'WiSo2', 'WiSo2_M_', 'WiSo2 Modul'), ('WPF-M', 'WPF-Methoden', 'WPF-Methoden_M_', 'WPFMethoden Modul'),
    ('WPF-G', 'WPF-Grafiken', 'WPF-Grafiken_M_', 'WPFGrafiken Modul'), ('WPF-R', 'WPF-Rechenfit', 'WPF-Rechenfit_M_', 'WPFRechenfit Modul'),
    ('WPF-X', 'LFX', 'LFX_M_', None), ('ENG', 'Englisch', 'Englisch_M_', 'Englisch Modul')]
MATHE = {'B1': ['bruch'], 'G1': ['groessen'], 'D1': ['dreisatz'], 'P1': ['anteil'], 'P2': ['prozentwert'], 'P3': ['prozentsatz'],
         'P4': ['grundwert'], 'P5': ['prozentwert', 'prozentsatz', 'grundwert'], 'P6': ['rabatt'], 'P7': ['veraenderung'],
         'P8': ['kennzahlen'], 'P9': ['prozentwert', 'prozentsatz', 'grundwert', 'rabatt', 'veraenderung'],
         'P10': ['prozentwert', 'prozentsatz', 'grundwert', 'dreisatz']}

SEITE = '''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titel}</title>
<link rel="stylesheet" href="blitz.css">
<script src="../../punkte_konto.js"></script>
<link rel="stylesheet" href="../../ipad_touch.css">
</head>
<body>
<main></main>
<script src="../../qrlib.js"></script>
<script>window.BLITZ={daten};</script>
{gen}<script src="blitz.js"></script>
<script src="../../tafel_zoom.js"></script>
</body>
</html>
'''

# Übersetzungen, die in den Quellen fehlen: {deutscher Text: {Sprache: Übersetzung}}
TR = json.loads((pathlib.Path(__file__).parent / 'uebersetzungen.json').read_text(encoding='utf-8'))

def uebersetzen(o):
    if isinstance(o, dict):
        if isinstance(o.get('de'), str):
            for l, v in TR.get(o['de'], {}).items():
                if not o.get(l):
                    o[l] = v
            return
        o = list(o.values())
    if isinstance(o, list):
        for v in o:
            uebersetzen(v)

# Hintergrundfoto je Seite (Unsplash)
FOTOS = json.loads((pathlib.Path(__file__).parent / 'fotos.json').read_text(encoding='utf-8'))

jetzt = int(time.time())
ziel, fehlt = [], []
for (sec, mid), m in MOD.items():
    nr = re.sub(r'\D', '', mid)
    d = stamm = None
    if sec == 'MATHE':
        if mid in MATHE:
            stamm, code, d = 'Mathe_%s_' % mid, 'Mathe ' + mid, dict(gen=MATHE[mid], langs=REIHE)
    else:
        for s, kurz, praefix, quiz in ART:
            buchst = praefix[-2]
            if s != sec or (sec == 'WISO1' and buchst != mid[0]):
                continue
            stamm, code = praefix + nr + '_', '%s %s%s' % (kurz, mid[0], nr)
            treffer = sorted(QUIZ.glob('%s %s - *.json' % (quiz, nr))) if quiz else []
            if treffer:
                d = dict(q=aus_quiz(treffer[0]))
            elif sec in ('WPF-X', 'WISO2'):
                es = R / ('%s%sSelbsttest_ES.html' % (praefix, nr + '_'))
                d = dict(q=aus_selbsttest(R / ('%sSelbsttest.html' % stamm), es if es.exists() else None))
    if not d:
        if sec in ('MATHE', 'ENG') or sec.startswith(('LF', 'WISO', 'WPF')):
            fehlt.append(sec + ' ' + mid)
        continue
    d.update(code=code, titel=dict(de=m['title']))
    uebersetzen(d)
    d['foto'] = FOTOS.get(stamm[:-1])
    if 'q' in d:
        d['langs'] = [l for l in REIHE if l == 'de' or all(l in q['q'] for q in d['q'])]
    name = stamm + 'Vorstunden-Blitz.html'
    daten = json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    (OUT / name).write_text(SEITE.format(titel=html.escape('Vorstunden-Blitz · %s · %s' % (code, m['title'])), daten=daten,
                                         gen='<script src="gen.js"></script>\n' if 'gen' in d else ''), encoding='utf-8')
    andere = [l for l in d['langs'] if l != 'de']
    u = 'materials/vorstunden-blitz/' + name
    alt = next((x for x in m['mats'] if x['u'] == u), None)
    m['mats'] = [x for x in m['mats'] if not x['u'].startswith('materials/vorstunden-blitz/')]
    m['mats'].append(dict(u=u, label='🔁 Vorstunden-Blitz: 5-Minuten-Wiederholung' + (' (DE · %s)' % ' · '.join(l.upper() for l in andere) if andere else ''),
                          t='web', lang=andere, mt=alt['mt'] if alt else jetzt, c='lernspiel'))
    m['mats'].append(dict(u=u + '?papier=1', label='🖨 Vorstunden-Blitz auf Papier (Arbeitsblatt + Lösung)',
                          t='web', lang=andere, mt=alt['mt'] if alt else jetzt, c='lernspiel'))
    ziel.append(name)

up.write_text('window.UEB=' + json.dumps(U, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(ziel), 'Seiten gebaut. Ohne Spiel:', ', '.join(fehlt))
