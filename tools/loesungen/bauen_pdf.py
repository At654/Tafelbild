#!/usr/bin/env python3
"""Lösungsblatt mit Sprachumschalter direkt aus dem Lösungs-PDF (für Module ohne digitales Arbeitsblatt).
Aufruf: python3 tools/loesungen/bauen_pdf.py 4 1 2 3
pdf/lf<n>_mNN.txt   Inhalt: "H Überschrift", "Q Frage", "L Zeile zur Frage", "S Lösung", "K Kopf | Kopf", "R Zelle | Zelle"
pdf/lf<n>_tr*.txt   Deutsch¦tr¦ar¦vi¦uk¦ru¦es¦pt
Gleiche deutsche Sätze werden aus dem Online-Arbeitsblatt übernommen. Fehlt etwas: Ausgabe nach stdout, Exit 1."""
import glob, html, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HIER))
ORD = ['tr', 'ar', 'vi', 'uk', 'ru', 'es', 'pt']
NAMEN = [('de', 'Deutsch'), ('ar', 'العربية'), ('tr', 'Türkçe'), ('uk', 'Українська'), ('es', 'Español'), ('pt', 'Português'), ('ru', 'Русский'), ('vi', 'Tiếng Việt')]
CSS = re.search(r'const CSS = `(.*?)`;', open(f'{HIER}/bauen.js', encoding='utf-8').read(), re.S)[1]
JS = '''function zeige(l){
  if(l!=="de"&&!NAMEN.includes(l))l="de";
  document.querySelectorAll(".tl").forEach(e=>e.remove());
  if(l!=="de")document.querySelectorAll("[data-k]").forEach(e=>{const t=T[e.dataset.k];if(!t)return;const s=document.createElement("span");s.className="tl";s.lang=l;s.dir=l==="ar"?"rtl":"ltr";s.textContent=t[l];e.appendChild(s);});
  document.querySelectorAll("#leiste button").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
  try{localStorage.setItem("loesSprache",l)}catch(e){}
}
document.getElementById("leiste").onclick=e=>{const b=e.target.closest("button");if(b)zeige(b.dataset.l)};
let start="de";try{start=localStorage.getItem("loesSprache")||"de"}catch(e){}
zeige(start);'''
norm = lambda s: ' '.join(s.split())

def online(lf, m):
    d = {}
    for p in glob.glob(f'{ROOT}/LF{lf}_M_{m}_Arbeitsblatt_online_*RU-ES-PT.html'):
        h = open(p, encoding='utf-8').read()
        tr = json.loads(re.search(r'var TR = (\{.*?\});\s*\n', h, re.S)[1])
        lo = re.findall(r'"(\w\w)"', re.search(r'LORDER = \[(.*?)\]', h)[1])
        for k, x in re.findall(r'data-k="(\d+)">(.*?)</span>', h, re.S):
            if k in tr:
                de = norm(html.unescape(re.sub('<[^>]+>', '', x)))
                d[de] = [tr[k][lo.index(l)] for l in ORD]
    return d

def main():
    lf, *ms = sys.argv[1:]
    tm = {}
    for f in sorted(glob.glob(f'{HIER}/pdf/lf{lf}_tr*.txt')):
        for z in open(f, encoding='utf-8').read().split('\n'):
            if z:
                t = z.split('¦'); assert len(t) == 8, z[:80]
                tm[t[0]] = t[1:]
    fehlt = []
    for m in ms:
        on = online(lf, m); T = {}; out = []; offen = []; n = 0
        def el(tag, de, cls=''):
            nonlocal n
            a = f' class="{cls}"' if cls else ''
            if re.search(r'[A-Za-zÄÖÜäöü]{3}', de):
                v = on.get(de) if all(on.get(de) or [""]) else tm.get(de)
                if not v or not all(v):
                    if de not in fehlt: fehlt.append(de)
                    return f'<{tag}{a}>{html.escape(de)}</{tag}>'
                n += 1; T[f'k{n}'] = dict(zip(ORD, v))
                a += f' data-k="k{n}"'
            return f'<{tag}{a}>{html.escape(de)}</{tag}>'
        zeilen = [z for z in open(f'{HIER}/pdf/lf{lf}_m{m.zfill(2) if m.isdigit() else m.lower()}.txt', encoding='utf-8').read().split('\n') if z.strip()]
        titel = zeilen[0][2:]
        offene = None
        def zu(neu):
            nonlocal offene
            if offene != neu:
                if offene: out.append({'sol': '</div>', 'tab': '</table>'}[offene])
                if neu == 'sol': out.append('<div class="sol">' + el('b', 'Musterlösung'))
                if neu == 'tab': out.append('<table>')
                offene = neu
        karte = False
        for z in zeilen[1:]:
            art, text = z[0], norm(z[2:])
            if art == 'H':
                zu(None)
                if karte: out.append('</section>')
                out.append('<section class="card">' + el('h2', text)); karte = True
            elif art == 'Q': zu(None); out.append(el('div', text, 'q qt'))
            elif art == 'L': zu(None); out.append(el('div', text, 'wahl'))
            elif art == 'S': zu('sol'); out.append(el('div', text))
            elif art in 'KR':
                zu('tab'); tag = 'th' if art == 'K' else 'td'
                out.append('<tr>' + ''.join(el(tag, c.strip()) for c in z[2:].split('|')) + '</tr>')
            else: raise SystemExit('unbekannt: ' + z)
        zu(None)
        if karte: out.append('</section>')
        kopf = el('h1', titel); blatt = el('p', 'Lösungsblatt')
        if fehlt: continue
        seite = f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LF {lf} · {html.escape(titel)} · Lösungen</title>
<style>{CSS}</style>
<link rel="stylesheet" href="ipad_touch.css">
</head>
<body>
<nav id="leiste" aria-label="Sprache">{''.join(f'<button type="button" data-l="{c}">{x}</button>' for c, x in NAMEN)}</nav>
<main>
{kopf}
{blatt}
{chr(10).join(out)}
</main>
<script>
const NAMEN={json.dumps([c for c, _ in NAMEN])};
const T={json.dumps(T, ensure_ascii=False).replace('<', chr(92) + 'u003c')};
{JS}
</script>
</body>
</html>
'''
        open(f'{ROOT}/LF{lf}_M_{m}_Loesungen_mehrsprachig.html', 'w', encoding='utf-8').write(seite)
        print('✔ Modul', m, len(T), 'Texte', file=sys.stderr)
    if fehlt:
        print('\n'.join(fehlt)); raise SystemExit(1)
main()
