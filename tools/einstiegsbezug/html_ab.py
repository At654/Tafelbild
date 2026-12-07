# -*- coding: utf-8 -*-
"""Erzeugt aus einem HTML-Arbeitsblatt die Fassung *_Einstieg-digital.html.

Deutsche Texte der Einstiegsaufgabe werden ersetzt; die Übersetzung im
Wörterbuch der Datei (TX / TR / Online-Wörterbuch) wird mit ausgetauscht.
Die Sprachreihenfolge der Wörterbücher wird aus den vorhandenen
Übersetzungen erkannt (Schrift/typische Buchstaben, Mehrheitsentscheid).
"""
import re, json
from collections import Counter, defaultdict

STR = r"""'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*\""""
ARR_RE = re.compile(r'\[\s*(?:(?:%s)\s*,\s*)+(?:%s)\s*,?\s*\]' % (STR, STR))


def unq(lit):
    q = lit[0]
    body = lit[1:-1]
    if q == '"':
        try:
            return json.loads(lit)
        except Exception:
            return body
    return re.sub(r"\\(.)", r"\1", body)


def q(s, quote):
    if quote == '"':
        return json.dumps(s, ensure_ascii=False)
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


def lits(arr):
    return re.findall(STR, arr)


def classify(s):
    if re.search(r'[\u0600-\u06FF]', s): return 'ar'
    if re.search(r'[\u1200-\u137F]', s): return 'ti'
    if re.search(r'[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]', s, re.I): return 'vi'
    if re.search(r'[\u0400-\u04FF]', s):
        if re.search(r'[іїєґ’]', s, re.I): return 'uk'
        if re.search(r'[ыэъё]', s, re.I): return 'ru'
        return 'cyr'
    if re.search(r'[ğşıĞŞİ]', s) or re.search(r'\b(ve|bir|için|ile)\b', s): return 'tr'
    if re.search(r'[ãõ]|ção|\b(não|você|vocês|uma|tua|teu|é)\b', s, re.I): return 'pt'
    if re.search(r'[ñ¿¡]|ción\b|\b(una|tu|el|los|las|es|y)\b', s, re.I): return 'es'
    if re.search(r'[äöüß]|\b(und|der|die|das)\b', s): return 'de'
    if re.search(r'\b(the|and|you|your)\b', s, re.I): return 'en'
    return '?'


def explicit_order(text):
    m = re.search(r'\bLI\s*=\s*\{([a-z]{2}\s*:\s*\d+(?:\s*,\s*[a-z]{2}\s*:\s*\d+)+)\}', text)
    if m:
        d = dict((k, int(v)) for k, v in re.findall(r'([a-z]{2})\s*:\s*(\d+)', m.group(1)))
        return [k for k, _ in sorted(d.items(), key=lambda x: x[1])]
    m = re.search(r"var LANGS=\[((?:\['[a-z]{2}','[^']*'\],?)+)\]", text)
    if m:
        return [x for x in re.findall(r"\['([a-z]{2})'", m.group(1)) if x != 'de']
    ms = re.findall(r'lang\s*===?\s*["\']([a-z]{2})["\']\s*\?\s*t\[(\d)\]', text)
    if ms:
        o = dict((int(i), l) for l, i in ms)
        n = max(o) + 2
        rest = re.search(r':\s*t\[(\d)\]\s*\)?\s*:\s*["\']', text)
        return [o.get(i, '?') for i in range(n)]
    return None


def lang_orders(text):
    """Für jede Array-Länge: Sprache je Position (Mehrheitsentscheid)."""
    votes = defaultdict(lambda: defaultdict(Counter))
    for m in ARR_RE.finditer(text):
        items = [unq(x) for x in lits(m.group(0))]
        if len(items) < 2:
            continue
        for i, s in enumerate(items):
            if len(s) > 6:
                votes[len(items)][i][classify(s)] += 1
    orders = {}
    for n, pos in votes.items():
        o = []
        for i in range(n):
            c = pos[i]
            best = [k for k, _ in c.most_common() if k not in ('?', 'cyr')]
            o.append(best[0] if best else '?')
        orders[n] = o
    ex = explicit_order(text)
    if ex:
        for n in orders:
            if n == len(ex):
                orders[n] = [e if e != '?' else orders[n][i] for i, e in enumerate(ex)]
    return orders


def compose(old_tr, new_tr, de_old_full, alt):
    """Präfix „Aufgabe 2 ·“ und Klammer-Zusatz der alten Übersetzung übernehmen."""
    pre = suf = ''
    i = de_old_full.find(alt)
    if i > 0:
        m = re.match(r'^(\D*?\d+\s*[·:.\-–]?\s*)', old_tr)
        if m:
            pre = m.group(1)
    if i >= 0 and de_old_full[i + len(alt):].strip().startswith('('):
        m = re.search(r'\s*\([^()]*\)\s*$', old_tr)
        if m:
            suf = m.group(0).rstrip()
    return pre + new_tr + suf


def update_dict(text, key, new_de, trs, de_old_full, alt, orders):
    pat = re.compile(r'''(["']?)%s\1\s*:\s*''' % re.escape(key))
    done = 0
    for m in reversed(list(pat.finditer(text))):
        pos = m.end()
        if pos >= len(text):
            continue
        if text[pos] == '[':
            am = ARR_RE.match(text, pos)
            if not am:
                continue
            arr = am.group(0)
            ls = lits(arr)
            items = [unq(x) for x in ls]
            order = orders.get(len(items), [])
            new_items = []
            for i, s in enumerate(items):
                lg = classify(s) if len(s) > 6 else '?'
                if lg in ('?', 'cyr') and i < len(order):
                    lg = order[i]
                elif i < len(order) and order[i] not in ('?',) and lg != order[i] and lg in ('es', 'pt', 'en', 'tr', 'de'):
                    lg = order[i]
                t = trs.get(lg)
                new_items.append(compose(s, t, de_old_full, alt) if t else (new_de if lg in ('de', 'ti', '?') else s))
            quote = ls[0][0]
            rep = '[' + ','.join(q(s, quote) for s in new_items) + ']'
            text = text[:pos] + rep + text[am.end():]
            done += 1
        elif text[pos] in '"\'' :
            sm = re.match(STR, text[pos:])
            if not sm:
                continue
            lm = list(re.finditer(r'''["']?([a-z]{2})["']?\s*:\s*\{''', text[:pos]))
            if not lm:
                continue
            lg = lm[-1].group(1)
            old = unq(sm.group(0))
            t = trs.get(lg)
            nv = compose(old, t, de_old_full, alt) if t else new_de
            text = text[:pos] + q(nv, sm.group(0)[0]) + text[pos + sm.end():]
            done += 1
        elif text[pos] == '{':
            try:
                obj, end = json.JSONDecoder().raw_decode(text, pos)
            except Exception:
                continue
            if not isinstance(obj, dict) or not all(isinstance(v, str) for v in obj.values()):
                continue
            for lg in list(obj):
                if lg == 'de':
                    obj[lg] = new_de
                elif lg in trs:
                    obj[lg] = compose(obj[lg], trs[lg], de_old_full, alt)
                else:
                    obj[lg] = new_de
            text = text[:pos] + json.dumps(obj, ensure_ascii=False) + text[end:]
            done += 1
    return text, done


def alt_regex(alt):
    parts = [re.escape(w) for w in alt.split()]
    gap = r'(?:\s|&nbsp;|</span>\s*<span[^>]*>)+'
    body = gap.join(parts)
    if len(alt) < 25:
        return re.compile(r'''(?P<pre>(?:[>'"]|<[^>]*>)\s*(?:Aufgabe\s*\d+\s*[·:]?\s*)?)(?P<x>%s)(?=\s*(?:<|['"]|\(|&nbsp;))''' % body)
    return re.compile(r'(?P<pre>)(?P<x>%s)' % body)


def key_before(text, start):
    lt = text.rfind('<', 0, start)
    gt = text.rfind('>', 0, start)
    if lt >= 0 and gt > lt and '/' not in text[lt + 1:lt + 2]:
        m = re.search(r'data-(?:k|id)="([^"]+)"', text[lt:gt])
        if m and not re.search(r'<[^>]+>', re.sub(r'<span[^>]*>|</span>', '', text[gt + 1:start])):
            return m.group(1)
    return None


def element_text(text, start):
    gt = text.rfind('>', 0, start)
    end = text.find('<', start)
    return re.sub(r'\s+', ' ', text[gt + 1:end]) if gt >= 0 and end > 0 else ''


def lf4_interactive(text, repl, orders, log):
    """LF4_M_x.html: SHEET-Daten {h:'…',intro:'…'} und TR['a2.h'] / TR['a2.i']."""
    title_alt, title_new, title_tr = repl[0]
    intro_new, intro_tr = repl[1][1], repl[1][2]
    pat = re.compile(r"(\{k:'task',id:'(\w+)',n:'Aufgabe \d+',h:')%s(',intro:')((?:\\.|[^'\\])*)(')" % re.escape(title_alt))
    m = pat.search(text)
    if not m:
        log.append('LF4-Aufgabe nicht gefunden')
        return text
    tid = m.group(2)
    text = text[:m.start()] + m.group(1) + title_new + m.group(3) + intro_new.replace("'", "\\'") + m.group(5) + text[m.end():]
    text, a = update_dict(text, tid + '.h', title_new, title_tr, title_alt, title_alt, orders)
    text, b = update_dict(text, tid + '.i', intro_new, intro_tr, '', '', orders)
    log.append('LF4 %s: Titel+Intro, Übersetzungen %d/%d' % (tid, a, b))
    return text


def build_html(src, dst, repl):
    text = open(src, encoding='utf-8').read()
    orders = lang_orders(text)
    log = []
    if re.search(r'/LF4_M_\d+\.html$', src) or re.match(r'LF4_M_\d+\.html$', src.split('/')[-1]):
        text = lf4_interactive(text, repl, orders, log)
        rest = repl[2:]
    else:
        rest = repl
    for item in rest:
        alt, neu, trs = item[:3]
        if trs is None or len(item) > 3:
            n = text.count(alt)
            text = text.replace(alt, neu)
            if len(item) > 3 and n:
                text, k = update_dict(text, item[3], neu, trs, alt, alt, orders)
                if not k:
                    log.append('ohne Übersetzung: %s' % item[3])
            log.append('%s×%d' % (alt[:28], n))
            continue
        rx = alt_regex(alt)
        jobs = []
        ms = list(rx.finditer(text))
        for m in reversed(ms):
            st, en = m.start('x'), m.end('x')
            key = key_before(text, st)
            old_full = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', element_text(text, st))).strip() if key else ''
            text = text[:st] + neu + text[en:]
            if key:
                jobs.append((key, old_full, element_text(text, st)))
        for key, old_full, new_full in jobs:
            if not trs:
                continue
            text, k = update_dict(text, key, new_full, trs, old_full or alt, alt, orders)
            if not k:
                log.append('ohne Übersetzung: %s' % key)
        log.append('%s×%d' % (alt[:28], len(ms)))
    open(dst, 'w', encoding='utf-8').write(text)
    return log
