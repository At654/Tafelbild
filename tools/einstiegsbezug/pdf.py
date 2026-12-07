# -*- coding: utf-8 -*-
"""Erzeugt aus <Modul>.pdf die Fassung <Modul>_Einstieg-digital.pdf.

Die Aufgabe zum Einstieg wird zeilengenau ausgetauscht: alter Text raus,
neuer Text an dieselbe Stelle (gleiche Schrift, Größe, Farbe). Tabellen,
Linien und Antwortfelder bleiben, damit Lösungen und Punkte gleich bleiben.
"""
import os, re
import pymupdf

FONTDIR = '/usr/share/fonts/truetype/liberation'
RIGHT = 533  # rechter Satzspiegel der Arbeitsblätter


def norm(s):
    s = s.replace(' ', ' ').replace(' ', ' ')
    return re.sub(r'\s+', ' ', s).strip()


def lines_of(doc):
    out = []
    for pi, p in enumerate(doc):
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                spans = [s for s in l['spans'] if s['text'].strip()]
                if not spans:
                    continue
                t = norm(''.join(s['text'] for s in l['spans']))
                out.append(dict(p=pi, bbox=pymupdf.Rect(l['bbox']), t=t, spans=spans))
    return out


def is_head(x):
    s = x['spans'][0]
    return 'Bold' in s['font'] and s['size'] > 11.5 and s['color'] == 0x1f4e79


def find_run(L, rng, alt):
    """Folge aufeinanderfolgender Zeilen (gleiche Seite), deren Text zusammen = alt."""
    a = norm(alt)
    for i in rng:
        if not a.startswith(L[i]['t']) and L[i]['t'] != a:
            continue
        acc = L[i]['t']
        j = i
        while acc != a and len(acc) < len(a) and j + 1 in rng and L[j + 1]['p'] == L[i]['p']:
            j += 1
            acc = acc + ' ' + L[j]['t']
        if acc == a:
            return list(range(i, j + 1))
    return None


def find_in_head(L, rng, alt):
    a = norm(alt)
    for i in rng:
        if is_head(L[i]) and a in L[i]['t']:
            return i
    return None


def section(L, i):
    s = i
    while s > 0 and not is_head(L[s]):
        s -= 1
    e = i + 1
    while e < len(L) and not is_head(L[e]):
        e += 1
    return range(s, e)


FONTS = {k: pymupdf.Font(fontfile=os.path.join(FONTDIR, f)) for k, f in {
    (0, 0): 'LiberationSans-Regular.ttf', (1, 0): 'LiberationSans-Bold.ttf',
    (0, 1): 'LiberationSans-Italic.ttf', (1, 1): 'LiberationSans-BoldItalic.ttf'}.items()}


def style_of(span):
    f = span['font']
    c = span['color']
    return (int('Bold' in f), int('Italic' in f or 'Oblique' in f)), span['size'], \
        ((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)


def wrap(words, first_w, other_w, font, size, pre_w):
    lines, cur, w_lim = [], '', first_w - pre_w
    for w in words:
        t = (cur + ' ' + w) if cur else w
        if font.text_length(t, size) <= w_lim or not cur:
            cur = t
        else:
            lines.append(cur)
            cur, w_lim = w, other_w
    if cur:
        lines.append(cur)
    return lines


def rewrite(page, run_lines, newtext, all_boxes):
    r = pymupdf.Rect(run_lines[0]['bbox'])
    for x in run_lines[1:]:
        r |= x['bbox']
    spans = [s for x in run_lines for s in x['spans']]
    base = max(spans, key=lambda s: len(s['text']))
    (bk, size, col) = style_of(base)
    first = spans[0]
    pre, pre_style = '', None
    m = re.match(r'^(Aufgabe \d+|\d+\.\d+[a-z]?|[a-h]\))\s+(.*)$', newtext)
    if m and style_of(first)[0] != bk and len(first['text'].strip()) <= 10:
        pre, newtext, pre_style = m.group(1), m.group(2), style_of(first)
    runset = {id(x['bbox']) for x in run_lines}
    # rechte Grenze: nächster Text oder senkrechte Tabellenlinie rechts daneben
    right = RIGHT
    for ob in all_boxes:
        if ob.x0 > r.x0 + 4 and ob.y1 > r.y0 + 1 and ob.y0 < r.y1 - 1 and not any(ob == x['bbox'] for x in run_lines):
            right = min(right, ob.x0 - 4)
    for d in page.get_drawings():
        dr = d['rect']
        if dr.width < 2.5 and dr.height > 4 and dr.x0 > r.x0 + 4 and dr.y1 > r.y0 and dr.y0 < r.y1:
            right = min(right, dr.x0 - 3)
    right = max(right, r.x1)
    below = page.rect.height - 45
    for ob in all_boxes:
        if ob.y0 >= r.y1 - 1 and ob.x0 < right and ob.x1 > r.x0 and not any(ob == x['bbox'] for x in run_lines):
            below = min(below, ob.y0)
    bases = [x['spans'][0]['origin'][1] for x in run_lines]
    step = (bases[-1] - bases[0]) / (len(bases) - 1) if len(bases) > 1 else size * 1.22
    x_first = run_lines[0]['bbox'].x0
    x_cont = run_lines[1]['bbox'].x0 if len(run_lines) > 1 else x_first
    font = FONTS[bk]
    s = size
    while True:
        pre_w = (FONTS[pre_style[0]].text_length(pre + ' ', s) if pre else 0)
        if pre and len(run_lines) == 1:
            x_cont = x_first + pre_w
        lines = wrap(newtext.split(), right - x_first, right - x_cont, font, s, pre_w)
        st = step * s / size
        last = bases[0] + st * (len(lines) - 1)
        if last + s * 0.25 <= max(below, bases[-1] + s * 0.3) or s <= size * 0.72:
            break
        s *= 0.95
    page.add_redact_annot(r + (-0.3, 2, 0.3, -2), fill=False)
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE,
                          graphics=pymupdf.PDF_REDACT_LINE_ART_NONE,
                          text=pymupdf.PDF_REDACT_TEXT_REMOVE)
    if pre:
        tw = pymupdf.TextWriter(page.rect)
        tw.append((x_first, bases[0]), pre, font=FONTS[pre_style[0]], fontsize=s)
        tw.write_text(page, color=pre_style[2])
    tw = pymupdf.TextWriter(page.rect)
    for k, ln in enumerate(lines):
        x = (x_first + pre_w) if k == 0 else x_cont
        tw.append((x, bases[0] + st * k), ln, font=font, fontsize=s)
    tw.write_text(page, color=col)
    return s / size


def build_pdf(src, dst, repl):
    doc = pymupdf.open(src)
    L = lines_of(doc)
    # Abschnitt der Einstiegsaufgabe: dort, wo die längste Ersetzung steht
    longest = max(repl, key=lambda x: len(x[0]))[0]
    sec = None
    for i in range(len(L)):
        run = find_run(L, range(i, len(L)), longest)
        if run:
            sec = section(L, run[0])
            break
    if sec is None:
        return ['Abschnitt nicht gefunden: ' + longest[:50]]
    # Abschnitt kann über die Seite gehen – Kopfzeilen/Fußzeilen ignorieren wir nicht extra
    jobs, miss = [], []
    for alt, neu, _ in repl:
        run = find_run(L, sec, alt)
        if run:
            jobs.append((run, neu))
            continue
        i = find_in_head(L, sec, alt)
        if i is not None:
            jobs.append(([i], L[i]['t'].replace(norm(alt), neu)))
            continue
        miss.append(alt[:60])
    if miss:
        return ['nicht gefunden: ' + m for m in miss]
    for run, neu in jobs:
        pi = L[run[0]]['p']
        page = doc[pi]
        boxes = [pymupdf.Rect(l['bbox']) for b in page.get_text('dict')['blocks'] for l in b.get('lines', [])]
        f = rewrite(page, [L[k] for k in run], neu, boxes)
        if f < 0.8:
            miss.append('eng gesetzt (%.0f %%): %s' % (f * 100, neu[:40]))
    doc.save(dst, garbage=3, deflate=True)
    return miss
