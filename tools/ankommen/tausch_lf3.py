# -*- coding: utf-8 -*-
"""Tauscht in LF3 die WiSo-Fragen im Teil „Ankommen“ gegen Fragen aus früheren LF3-Modulen.
Die neue Frage samt Lösung, Tipps und Übersetzungen kommt unverändert aus dem Quellmodul.
Einmal laufen lassen:  python3 tools/ankommen/tausch_lf3.py   (im Repo-Ordner)"""
import json, re, os, html
import pymupdf

# (Zielmodul, Fragennummer): (Quellmodul, Fragennummer dort, Herkunftsangabe)
PLAN = {
    (2, '1.5'): (1, '1.4', 'LF 1'),
    (4, '1.4'): (2, '1.2', 'Modul 1'),
    (5, '1.5'): (3, '1.1', 'Modul 2'),
    (6, '1.5'): (4, '1.2', 'Modul 3'),
    (7, '1.5'): (5, '1.2', 'Modul 4'),
    (8, '1.5'): (6, '1.1', 'Modul 5'),
    (9, '1.5'): (7, '1.3', 'Modul 6'),
    (10, '1.5'): (8, '1.3', 'Modul 7'),
    (12, '1.5'): (10, '1.2', 'Modul 9'),
    (13, '1.5'): (9, '1.1', 'Modul 8'),
    (15, '1.5'): (10, '1.3', 'Modul 9'),
    (16, '1.5'): (12, '1.1', 'Modul 11'),
    (17, '1.4'): (13, '1.2', 'Modul 12'),
}
PRAEFIX = re.compile(r'^\d\.\d\s*(\([^)]*\)\s*)?')
ITEM = re.compile(r'\{id:"(a1_\w+)",g:"a1".*?\bsol:"(?:[^"\\]|\\.)*"\}', re.S)

def lies(f): return open(f, encoding='utf-8').read()
def schreib(f, t): open(f, 'w', encoding='utf-8').write(t)

def jsonblock(t, anfang):
    i = t.index(anfang) + len(anfang)
    obj, n = json.JSONDecoder().raw_decode(t[i:])
    return obj, i, i + n

QF = re.compile(r'''(?<![\w])("?q"?: ?)("(?:[^"\\]|\\.)*")''')
def feld(obj, name):
    m = re.search(rf'''[{{,]\s*"?{name}"?: ?("(?:[^"\\]|\\.)*")''', obj)
    return json.loads(m.group(1))

def items(t):
    """Nummer -> (id, Anfang, Ende, Quelltext der Aufgabe); JS- und JSON-Schreibweise"""
    r = {}
    for m in re.finditer(r'\{"?id"?: ?"(a1_\w+)"', t):
        ende = re.compile(r'''"?sol"?: ?"(?:[^"\\]|\\.)*"\s*\}''').search(t, m.start()).end()
        obj = t[m.start():ende]
        r[feld(obj, 'q')[:3]] = (m.group(1), m.start(), ende, obj)
    return r

def wg_lesen(t, qid):
    if 'const WG={"' in t:
        return jsonblock(t, 'const WG=')[0].get(qid)
    m = re.search(rf'^{qid}:(\[\[.*?\]\]),?$', t, re.M)
    return m and json.loads(m.group(1))

def wg_setzen(t, qid, wg):
    if 'const WG={"' in t:
        d, a, b = jsonblock(t, 'const WG=')
        d.pop(qid, None)
        if wg: d[qid] = wg
        return t[:a] + json.dumps(d, ensure_ascii=False) + t[b:]
    t = re.sub(rf'^{qid}:\[\[.*?\]\],?\n', '', t, flags=re.M)
    if wg:
        t = t.replace('const WG={\n', f'const WG={{\n{qid}:{json.dumps(wg, ensure_ascii=False)},\n', 1)
    return t

def quelle(mod, nr):
    d = lies(f'LF3_M_{mod}_Digitales_Arbeitsblatt.html')
    qid, _, _, obj = items(d)[nr]
    tx = jsonblock(d, 'const TX=')[0]
    lo = jsonblock(lies(f'LF3_M_{mod}_Loesungen_mehrsprachig.html'), 'const T=')[0]
    return dict(id=qid, obj=obj, tx=tx, lo=lo, wg=wg_lesen(d, qid), text=PRAEFIX.sub('', feld(obj, 'q')))

def teile(q, qid):
    """Schlüssel-Endungen einer Frage: q, s, h0, h1, …"""
    return sorted(k[len(qid) + 1:] for k in q if re.fullmatch(rf'{qid}\.(q|s|h\d)', k))

def digital(f, nr, src, marke):
    t = lies(f)
    zid, von, bis, _ = items(t)[nr]
    neu = src['obj'].replace(f'"{src["id"]}"', f'"{zid}"', 1)
    neu, n = QF.subn(lambda m: m.group(1) + json.dumps(f'{nr} ({marke}) {src["text"]}', ensure_ascii=False), neu, count=1)
    assert n == 1 and ('num(' not in neu or re.search(r'\bnum ?=|function num\b', t)), (f, nr)
    t = t[:von] + neu + t[bis:]
    t = wg_setzen(t, zid, src['wg'])
    tx, a, b = jsonblock(t, 'const TX=')
    for e in teile(tx, zid): del tx[f'{zid}.{e}']
    for e in teile(src['tx'], src['id']):
        v = list(src['tx'][f'{src["id"]}.{e}'])
        if e == 'q': v = [f'{nr} ({marke}) ' + PRAEFIX.sub('', x) if x else '' for x in v]
        tx[f'{zid}.{e}'] = v
    t = t[:a] + json.dumps(tx, ensure_ascii=False) + t[b:]
    t = re.sub(r'(const KEY="lf3m\d+_v)(\d+)', lambda m: m.group(1) + str(int(m.group(2)) + 1), t)
    schreib(f, t)

def loesung(f, nr, zid, src, marke):
    t = lies(f)
    d, a, b = jsonblock(t, 'const T=')
    for e in teile(d, zid): del d[f'{zid}.{e}']
    for e in teile(src['lo'], src['id']):
        v = dict(src['lo'][f'{src["id"]}.{e}'])
        if e == 'q': v = {k: f'{nr} ({marke}) ' + PRAEFIX.sub('', x) for k, x in v.items()}
        d[f'{zid}.{e}'] = v
    t = t[:a] + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + t[b:]
    sol = feld(src['obj'], 'sol')
    for key, wert in (('q', f'{nr} ({marke}) {src["text"]}'), ('s', sol)):
        t, n = re.subn(rf'(data-k="{zid}\.{key}">).*?(</div>)', lambda m: m.group(1) + wert + m.group(2), t, count=1)
        assert n == 1, (f, zid, key)
    schreib(f, t)

def online(f, nr, src, marke):
    t = lies(f)
    start = t.index('Aufgabe 1 Ankommen')
    m = re.compile(rf'(data-k="(\d+)">){re.escape(nr)} [^<]*(</span>)').search(t, start)
    k = m.group(2)
    t = t[:m.start()] + m.group(1) + html.escape(f'{nr} ({marke}) {src["text"]}', quote=False) + m.group(3) + t[m.end():]
    tr, a, b = jsonblock(t, 'var TR = ')
    v = src['tx'][f'{src["id"]}.q']           # ar, vi, uk, ti, tr
    tr[k] = [f'{nr} ({marke}) ' + PRAEFIX.sub('', v[i]) for i in (0, 1, 4)]
    t = t[:a] + json.dumps(tr, ensure_ascii=False) + t[b:]
    schreib(f, t)

def druck(f, nr, src, marke):
    doc = pymupdf.open(f)
    for seite in doc:
        for block in seite.get_text('dict')['blocks']:
            for zeile in block.get('lines', []):
                s = ''.join(x['text'] for x in zeile['spans'])
                if s.startswith(nr + ' (WiSo)'):
                    r = pymupdf.Rect(zeile['bbox'])
                    basis = zeile['spans'][0]['origin'][1]
                    seite.add_redact_annot(r, fill=None)
                    seite.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
                    fett = pymupdf.Font(fontfile='/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf')
                    norm = pymupdf.Font(fontfile='/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf')
                    rest = f' ({marke}) {src["text"]}'
                    platz = seite.rect.width - r.x0 - 56
                    gr = 10.5
                    while fett.text_length(nr, gr) + norm.text_length(rest, gr) > platz and gr > 8.5:
                        gr -= 0.1
                    assert fett.text_length(nr, gr) + norm.text_length(rest, gr) <= platz, (f, rest)
                    tw = pymupdf.TextWriter(seite.rect)
                    tw.append((r.x0, basis), nr, font=fett, fontsize=gr)
                    tw.append((r.x0 + fett.text_length(nr, gr), basis), rest, font=norm, fontsize=gr)
                    tw.write_text(seite)
                    doc.subset_fonts()
                    doc.save(f + '.neu', garbage=4, deflate=True)
                    doc.close()
                    os.replace(f + '.neu', f)
                    return
    raise SystemExit(f'{f}: Frage {nr} nicht gefunden')

# Erst alle Quellen lesen, dann schreiben
QUELLEN = {z: quelle(q[0], q[1]) for z, q in PLAN.items()}
for (mod, nr), (_, _, marke) in PLAN.items():
    src = QUELLEN[(mod, nr)]
    basis = f'LF3_M_{mod}_'
    zid = items(lies(basis + 'Digitales_Arbeitsblatt.html'))[nr][0]
    for zusatz in ('', '_Einstieg-digital'):
        for f, fn in ((basis + f'Digitales_Arbeitsblatt{zusatz}.html', digital),
                      (basis + f'Arbeitsblatt_online_DE-TR-AR-VI{zusatz}.html', online)):
            if os.path.exists(f): fn(f, nr, src, marke)
    loesung(basis + 'Loesungen_mehrsprachig.html', nr, zid, src, marke)
    druck(basis[:-1] + '.pdf', nr, src, marke)
    print(f'LF3 M{mod} {nr}: ({marke}) {src["text"]}')
