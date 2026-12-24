#!/usr/bin/env python3
"""Setzt Info-/Merkkästen und ausführliche Musterlösungen samt Übersetzung in die
LF*_Loesungen_mehrsprachig.html ein. Kann beliebig oft laufen; nach jedem Neubau der
Blätter (bauen.js / bauen_pdf.py) erneut ausführen:

    node tools/loesungen/kaesten.js /tmp/kaesten.json
    python3 tools/loesungen/kaesten_einbauen.py /tmp/kaesten.json
"""
import json, re, sys, glob, os, html

D = 'tools/loesungen/kaesten/'
L = ['tr', 'ar', 'vi', 'uk', 'ru', 'es', 'pt']           # Spaltenfolge der Textdateien
kj = json.load(open(sys.argv[1]))
units = json.load(open(D + 'units.json'))
ws_norm = lambda s: ' '.join(s.split())

def cols(line):
    p = line.rstrip('\n').split('¦')
    assert len(p) == 8, line[:60]
    return p[0], {l: t.replace('\\n', '\n') for l, t in zip(L, p[1:])}

nr = {}                                                   # Infotexte LF2/5/X: ID -> Übersetzung
for f in glob.glob(D + 'lf*.txt'):
    nr.update(cols(x) for x in open(f, encoding='utf-8'))
rest = dict(cols(x) for x in open(D + 'rest.txt', encoding='utf-8'))
extra, patches = {}, {}
for x in open(D + 'extra.txt', encoding='utf-8'):
    k, t = cols(x); m, de = k.split('|', 1)
    extra.setdefault(m, []).append((de, t))
for f in sorted(glob.glob(D + 'antworten*.txt')):
    for x in open(f, encoding='utf-8'):
        k, t = cols(x); m, key, de = k.split('|', 2)
        patches.setdefault(m, []).append((key, de.replace('\\n', '\n'), t))

same = lambda s: {l: s for l in L}
NACH = dict(zip(L, ['Okuma', 'للقراءة', 'Đọc thêm', 'До читання', 'К чтению', 'Para repasar', 'Para reler']))
tip5 = next(x[1] for x in units['LF5_M_1']['u'] if x[1].startswith('Tipp'))

CSS = ('<style>.kasten h3{color:#1F4E79;font-size:1.05em;margin:14px 0 4px}.kasten p{margin:6px 0}'
       '.kasten .box{background:#fff6df;border-left:5px solid #b7791f;border-radius:4px;padding:8px 10px;margin:8px 0}'
       '.kasten table{margin:8px 0}.ml{white-space:pre-line}.zusatz{margin-top:8px}</style>')

class Sheet:
    def __init__(s): s.n, s.T = 0, {}
    def el(s, tag, de, t, cls=''):
        c = f' class="{cls}"' if cls else ''
        if not t:
            return f'<{tag}{c}>{html.escape(de, False)}</{tag}>'
        s.n += 1; k = f'kt{s.n}'; s.T[k] = t
        return f'<{tag}{c} data-k="{k}">{html.escape(de, False)}</{tag}>'

fehlt = []
def box(mod, s):
    out, hat_h = [], False
    if mod in units:
        for i, (typ, de) in enumerate(units[mod]['u']):
            t = nr.get('TIP5' if mod.startswith('LF5') and de == tip5 else f'{mod}.{i}')
            if not t: fehlt.append((mod, de))
            if typ == 'h': out.append(s.el('h3', de, t)); hat_h = True
            elif typ == 'ws':
                out.append(s.el('p', 'Wortspeicher', {l: v for l, v in zip(L, ['Sözcük listesi', 'قائمة الكلمات', 'Kho từ', 'Словничок', 'Словарик', 'Glosario', 'Glossário'])}, 'wsl'))
                out.append(s.el('p', de, t))
            elif typ == 'm': out.append(s.el('div', de, t, 'box'))
            else: out.append(s.el('p', de, t))
    elif mod in kj:
        o = kj[mod]
        def tr(de):
            t = dict(o['tm'].get(de) or {})
            for l, v in (rest.get(de) or {}).items(): t.setdefault(l, v)
            if re.search(r'[A-Za-zÄÖÜäöü]{3}', de) and any(l not in t for l in L): fehlt.append((mod, de))
            return t
        for b in o['blocks']:
            if b['t'] == 'h': out.append(s.el('h3', b['de'], tr(b['de']))); hat_h = True
            elif b['t'] == 'ws':
                ts = [tr(x) for x in b['items']]
                out.append(s.el('p', 'Wortspeicher: ' + ' · '.join(b['items']),
                                {l: ' · '.join(t.get(l, x) for t, x in zip(ts, b['items'])) for l in L}))
            elif b['t'] == 'tab':
                rows = []
                for i, r in enumerate(b['rows']):
                    tag = 'th' if i == 0 and b.get('head') else 'td'
                    rows.append('<tr>' + ''.join(s.el(tag, c, tr(c) if c else None) for c in r) + '</tr>')
                out.append('<table>' + ''.join(rows) + '</table>')
            else:
                zeilen = ''.join(s.el('p', x, tr(x)) for x in b['lines'])
                out.append(f'<div class="box">{zeilen}</div>' if b['t'] == 'box' else zeilen)
    out += [s.el('p', de, t, 'ml') for de, t in extra.get(mod, [])]
    if not out: return ''
    if not hat_h: out.insert(0, s.el('h2', 'Zum Nachlesen', NACH))
    return '<!--kasten--><section class="card kasten">' + ''.join(out) + '</section><!--/kasten-->\n'

def element(h, key):
    return re.search(r'<(\w+)\b[^>]*?\sdata-(?:orig|k)="%s"[^>]*>(.*?)</\1>' % re.escape(key), h, re.S)

zt = dict(cols(x) for x in open(D + 'zeichnungen.txt', encoding='utf-8'))
BLAU, ROT = '#1f4e79', '#c00000'

def svg_kreislauf():
    o = ['<svg viewBox="0 0 760 330" role="img" aria-label="Einfacher Wirtschaftskreislauf" style="min-width:560px;width:100%;font-family:Arial,sans-serif">']
    for x, n in ((5, 'Unternehmen'), (585, 'Private Haushalte')):
        o.append(f'<rect x="{x}" y="20" width="170" height="290" rx="8" fill="#eaf1f9" stroke="{BLAU}" stroke-width="2"/>'
                 f'<text x="{x+85}" y="170" text-anchor="middle" font-size="17" font-weight="bold" fill="{BLAU}">{n}</text>')
    pfeile = [(60, False, BLAU, 'Güterstrom: Produktionsfaktoren', '(Arbeit, Boden, Kapital)'),
              (135, True, ROT, 'Geldstrom: Einkommen', '(Lohn, Zins, Miete, Gewinn)'),
              (210, False, ROT, 'Geldstrom: Konsumausgaben', ''),
              (285, True, BLAU, 'Güterstrom: Konsumgüter', '(Waren und Dienstleistungen)')]
    for i, (y, rechts, f, t1, t2) in enumerate(pfeile, 1):
        dash = ' stroke-dasharray="9 6"' if f == ROT else ''
        spitze = f'573,{y} 555,{y-9} 555,{y+9}' if rechts else f'187,{y} 205,{y-9} 205,{y+9}'
        o.append(f'<line x1="{187 if rechts else 203}" y1="{y}" x2="{557 if rechts else 573}" y2="{y}" stroke="{f}" stroke-width="3"{dash}/>'
                 f'<polygon points="{spitze}" fill="{f}"/>'
                 f'<circle cx="380" cy="{y}" r="13" fill="#fff" stroke="{f}" stroke-width="2"/>'
                 f'<text x="380" y="{y+5}" text-anchor="middle" font-size="14" font-weight="bold" fill="{f}">{i}</text>'
                 f'<text x="380" y="{y-22}" text-anchor="middle" font-size="14" font-weight="bold" fill="{f}">{t1} {t2}</text>')
    return ''.join(o) + '</svg>'

def svg_kurven():
    X = lambda m: 70 + m * 9
    Y = lambda p: 320 - p * 42
    o = ['<svg viewBox="0 0 660 380" role="img" aria-label="Angebots- und Nachfragekurve für Erdbeeren" style="min-width:480px;width:100%;font-family:Arial,sans-serif">']
    for p in range(8):
        o.append(f'<line x1="70" y1="{Y(p)}" x2="610" y2="{Y(p)}" stroke="#ccc"/><text x="58" y="{Y(p)+5}" text-anchor="end" font-size="14">{p}</text>')
    for m in range(0, 61, 10):
        o.append(f'<line x1="{X(m)}" y1="{Y(7)}" x2="{X(m)}" y2="{Y(0)}" stroke="#ccc"/><text x="{X(m)}" y="340" text-anchor="middle" font-size="14">{m}</text>')
    o.append(f'<path d="M70 {Y(4)}H{X(30)}V{Y(0)}" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="6 4"/>')
    for f, pts in ((BLAU, [(50, 2), (40, 3), (30, 4), (20, 5), (10, 6)]), (ROT, [(10, 2), (20, 3), (30, 4), (40, 5), (50, 6)])):
        o.append(f'<polyline points="' + ' '.join(f'{X(m)},{Y(p)}' for m, p in pts) + f'" fill="none" stroke="{f}" stroke-width="3"/>')
        o += [f'<circle cx="{X(m)}" cy="{Y(p)}" r="5" fill="{f}"/>' for m, p in pts]
    o.append(f'<text x="{X(10)+8}" y="{Y(6)-10}" font-size="15" font-weight="bold" fill="{BLAU}">Nachfrage</text>'
             f'<text x="{X(50)-8}" y="{Y(6)-10}" text-anchor="end" font-size="15" font-weight="bold" fill="{ROT}">Angebot</text>'
             f'<text x="{X(30)}" y="{Y(5.3)}" text-anchor="middle" font-size="14" font-weight="bold">Gleichgewichtspreis 4,00 €</text>'
             f'<line x1="{X(30)}" y1="{Y(5.2)}" x2="{X(30)}" y2="{Y(4.2)}" stroke="#000"/>'
             f'<text x="340" y="368" text-anchor="middle" font-size="15">Menge in kg</text>'
             f'<text transform="translate(20 180) rotate(-90)" text-anchor="middle" font-size="15">Preis in € je kg</text>')
    return ''.join(o) + '</svg>'

def zeichnung(mod, h, s):
    if mod == 'LF1_M_1':
        q, svg = ('4.1 Beschrifte das Schaubild. Schreib an die Pfeile 1 bis 4 den Strom und was fließt. '
                  'Trag in die Kästen „Unternehmen“ und „Private Haushalte“ ein.', 'q1'), svg_kreislauf()
        zeilen = [('Linker Kasten: Unternehmen · rechter Kasten: Private Haushalte', 'b1'),
                  ('1 – Güterstrom: Produktionsfaktoren (Arbeit, Boden, Kapital), von den Haushalten an die Unternehmen', 'p1'),
                  ('2 – Geldstrom: Einkommen (Lohn, Zins, Miete, Gewinn), von den Unternehmen an die Haushalte', 'p2'),
                  ('3 – Geldstrom: Konsumausgaben, von den Haushalten an die Unternehmen', 'p3'),
                  ('4 – Güterstrom: Konsumgüter (Waren und Dienstleistungen), von den Unternehmen an die Haushalte', 'p4'),
                  ('Durchgezogener Pfeil = Güterstrom · gestrichelter Pfeil = Geldstrom', 'l1')]
    elif mod == 'LF1_M_5':
        q, svg = ('4.1 Zeichne die Nachfragekurve (blau) und die Angebotskurve (rot) ins Schaubild und markiere den '
                  'Gleichgewichtspreis.', 'q5'), svg_kurven()
        zeilen = [('Die Nachfragekurve (blau) fällt, die Angebotskurve (rot) steigt. Sie schneiden sich bei 4,00 € und '
                   '30 kg: Das ist das Gleichgewicht. Waagerecht steht die Menge in kg, senkrecht der Preis in € je kg.', 'a5')]
    else:
        return h
    blk = ('<!--zusatz-->' + s.el('div', q[0], zt[q[1]], 'q qt') + '<div class="sol"><b>Musterlösung</b>'
           + f'<div style="overflow-x:auto;background:#fff">{svg}</div>'
           + ''.join(s.el('div', de, zt[k]) for de, k in zeilen) + '</div><!--/zusatz-->')
    m = re.search(r'<div class="q[^"]*"[^>]*>(?:(?!</div>).)*?\b4\.2 ', h, re.S)
    assert m, mod
    return h[:m.start()] + blk + h[m.start():]

blaetter = 0
for f in sorted(glob.glob('LF*_Loesungen_mehrsprachig.html')):
    mod = f.split('_Loesungen')[0]
    h = open(f, encoding='utf-8').read()
    h = re.sub(r'<!--kasten-->.*?<!--/kasten-->\n?', '', h, flags=re.S)
    h = re.sub(r'<!--zusatz-->.*?<!--/zusatz-->', '', h, flags=re.S)
    h = re.sub(r'<!--kt-->.*?<!--/kt-->\n?', '', h, flags=re.S)
    s = Sheet()
    for j, (key, de, t) in enumerate(patches.get(mod, [])):
        add = key.startswith('+'); key = key.lstrip('+')
        m = element(h, key)
        assert m, (mod, key)
        if add:
            end = m.end()
            if m.group(1) == 'b':
                end = re.compile(r'\s*<(\w+)\b[^>]*>.*?</\1>', re.S).match(h, end).end()
            h = h[:end] + '<!--zusatz-->' + s.el('div', de, t, 'zusatz ml') + '<!--/zusatz-->' + h[end:]
        else:
            nk = f'ka{j}'; s.T[nk] = t
            tag = m.group(1)
            h = h[:m.start()] + f'<{tag} class="ml" data-k="{nk}" data-orig="{key}">{html.escape(de, False)}</{tag}>' + h[m.end():]
    h = zeichnung(mod, h, s)
    k = box(mod, s)
    if k:
        secs = list(re.finditer(r'<section class="card">.*?</section>\n?', h, re.S))
        ziel = next((x for x in secs if re.search(r'<h2[^>]*>\s*Aufgabe 1\b', x.group(0))), secs[0])
        h = h[:ziel.end()] + k + h[ziel.end():]
    if s.n or s.T:
        js = json.dumps(s.T, ensure_ascii=False).replace('</', '<\\/')
        h = h.replace('</body>', f'<!--kt-->{CSS}<script>Object.assign(T,{js});zeige(start);</script><!--/kt-->\n</body>')
        blaetter += 1
    open(f, 'w', encoding='utf-8').write(h)
print('Blätter', blaetter, 'ohne Übersetzung', len(fehlt), fehlt[:10])
