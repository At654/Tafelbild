# -*- coding: utf-8 -*-
"""Einstiegsfragen LF6, 7, 9, 10: nur Stoff aus früheren Lernfeldern (Reihenfolge 6, 7, 9, 10, 8), kein WiSo.
Zu frühe oder fachfremde Fragen werden durch übersetzte Fragen aus LF3 ersetzt,
falsch beschriftete bekommen die richtige Herkunft. Nur auf unveränderten Dateien ausführen."""
import json, re, glob, html, subprocess, os
from druck import druck
from tausch_wiso import pdf_loesung

SPRACHEN = ('ar', 'vi', 'tr', 'uk', 'ru', 'pt', 'es')

def T_lesen(t, name):
    i = t.index(name) + len(name)
    while t[i] in ' =': i += 1
    d, l = json.JSONDecoder().raw_decode(t[i:])
    return d, i, i + l

def quelle(datei, key, kw):
    t = open(datei, encoding='utf-8').read()
    T = T_lesen(t, 'const T')[0]
    sk = key[:-2] + '.s'
    txt = lambda k: html.unescape(re.search(r'data-k="%s">([^<]*)<' % re.escape(k), t).group(1))
    ohne = lambda s: re.sub(r'^\s*\d\.\d+[a-z]?\s*(?:\(\d\)\s*)?', '', s)
    return {'q': ohne(txt(key)), 's': txt(sk), 'kw': kw,
            'tq': {l: ohne(T[key][l]) for l in SPRACHEN}, 'ts': {l: T[sk][l] for l in SPRACHEN}, 'tag': 'LF 3'}

Q = lambda m, k, kw: quelle(f'LF3_M_{m}_Loesungen_mehrsprachig.html', k, kw)
# alte Frage -> (neue Frage, in welchen Lernfeldern zu früh/fachfremd)
TAUSCH = {
 'Was ist ein Mitbestimmungsrecht des Betriebsrats? Nenne ein Beispiel.': (Q(10, 'a41_3e.q', [['bestohlen', 'opfer']]), (6, 7, 9, 10)),
 'Wer erlässt die Unfallverhütungsvorschriften?': (Q(2, 'a4_3.q', [['falsch']]), (6, 7, 9, 10)),
 'Was ist die Formel für den Bruttoverkaufspreis mit Kalkulationsfaktor?': (Q(15, 'a4_5.q', [['re:297(?:[,.]50?)?']]), (7,)),
 'Nenne zwei Ziele einer Preissenkung.': (Q(13, 'a44_1.q', [['re:62[,.]93']]), (7,)),
 'Wer haftet nach dem Produkthaftungsgesetz?': (Q(2, 'a4_8.q', [['falsch', 'storn', 'aufbewahr']]), (7,)),
 'Was bedeutet Inventurdifferenz?': (Q(12, 'a6_3.q', [['re:6[,.]90?']]), (9, 10)),
 'Was ist der Unterschied zwischen Inventur und Inventar?': (Q(13, 'a44_2.q', [['re:1[. ]?236']]), (9,)),
 'Wie lange darf die Probezeit in der Ausbildung dauern?': (Q(12, 'a44_1.q', [['re:88[,.]80?']]), (9,)),
}
# Kurzfassungen in einzelnen Lösungsblättern
TAUSCH['Was ist die Inventurdifferenz?'] = TAUSCH['Was bedeutet Inventurdifferenz?']
TAUSCH['Unterschied zwischen Inventur und Inventar?'] = TAUSCH['Was ist der Unterschied zwischen Inventur und Inventar?']
NR = r'(?:1\.[1-5]|A[1-9])'
HERKUNFT = {'LF 1/WiSo': 'LF 3', 'WiSo': 'LF 3', 'LF 3/LF 9': 'LF 3', 'LF 4/LF 9': 'LF 4', 'LF 10': 'LF 3'}

def etikett(s):
    """Falsche Herkunftsangabe korrigieren (auch in Übersetzungen)."""
    s = re.sub(r'(\([^()·]{1,30}·\s*)(LF 1/WiSo|WiSo|LF 3/LF 9|LF 4/LF 9|LF 10)\)', lambda m: m[1] + HERKUNFT[m[2]] + ')', s)
    return re.sub(r'\(((?:aus|từ) )WiSo\)', r'(\1LF 3)', s)

def zerlege(q, lf):
    """'1.5 Frage (tag)' -> (Nummer, neue Frage) oder None."""
    m = re.match(rf'({NR}) (.*?)(?:\s*\([^()]*\))?$', q)
    if not m or m[2] not in TAUSCH: return None
    neu, lfs = TAUSCH[m[2]]
    return (m[1], neu) if lf in lfs else None

def marke(alt, neu):
    """Herkunft in Klammern im Stil der alten Frage."""
    m = re.search(r'\(([^()]*)\)$', alt)
    if not m: return ''
    x = m[1]
    if '·' in x: return f' ({x.split("·")[0].strip()} · {neu["tag"]})'
    w = re.match(r'(aus|từ) ', x)
    return f' ({w[1]} {neu["tag"]})' if w else f' ({neu["tag"]})'

def tx_block(t, lf, stat):
    """Blätter mit ITEMS-Liste und const TX."""
    if 'const TX' not in t: return t
    TX, a, e = T_lesen(t, 'const TX')
    li = re.search(r'\bLI=\{([^}]*)\}', t)
    spr = [x.split(':')[0].strip() for x in li[1].split(',')] if li else []
    anders = False
    for m in reversed(list(re.finditer(r'\{"id": ?"[^"]+",', t))):
        try: it, l = json.JSONDecoder().raw_decode(t[m.start():])
        except ValueError: continue
        z = zerlege(it.get('q', ''), lf) if isinstance(it.get('q'), str) else None
        if not z: continue
        nr, neu = z
        alt = it['q']
        it['q'] = f'{nr} {neu["q"]}{marke(alt, neu)}'; it['sol'] = neu['s']
        if 'kw' in it: it['kw'] = neu['kw']; it['min'] = 1
        k = it['id']
        for feld, quell, pre in (('q', 'tq', nr + ' '), ('s', 'ts', '')):
            werte = TX.get(f'{k}.{feld}')
            if werte:
                nw = []
                for i, s in enumerate(spr[:len(werte)]):
                    tag = marke(werte[i], neu) if feld == 'q' else ''
                    nw.append(pre + neu[quell][s] + tag)
                TX[f'{k}.{feld}'] = nw; anders = True
        t = t[:m.start()] + json.dumps(it, ensure_ascii=False) + t[m.start() + l:]
        stat.append(nr)
    if anders:
        TX2, a, e = T_lesen(t, 'const TX')
        t = t[:a] + json.dumps(TX, ensure_ascii=False, separators=(',', ':') if '": [' not in t[a:a + 200] else (', ', ': ')) + t[e:]
    return t

def tr_block(t, lf, stat):
    """Blätter mit <span class="tr" data-k> und var TR."""
    if 'var TR' not in t or 'data-k=' not in t: return t
    TR, a, e = T_lesen(t, 'var TR')
    order = re.search(r'LORDER = (\[[^\]]*\])', t)
    if not order or not isinstance(TR, dict): return t
    spr = json.loads(order[1]); anders = False
    def ers(m):
        nonlocal anders
        z = zerlege(html.unescape(m[3]), lf)
        if not z: return m[0]
        nr, neu = z; werte = TR[m[2]]
        TR[m[2]] = [f'{nr} {neu["tq"][s]}{marke(werte[i], neu)}' if werte[i] else '' for i, s in enumerate(spr[:len(werte)])]
        anders = True; stat.append(nr)
        return m[1] + html.escape(f'{nr} {neu["q"]}{marke(html.unescape(m[3]), neu)}', quote=False) + '<'
    t = re.sub(r'(data-k="(\d+)">)([^<]*)<', ers, t)
    if anders:
        TR2, a, e = T_lesen(t, 'var TR')
        t = t[:a] + json.dumps(TR, ensure_ascii=False, separators=(',', ':') if '":[' in t[a:a + 200] else (', ', ': ')) + t[e:]
    return t

def loesungen(t, lf, stat):
    """Lösungen_mehrsprachig: Frage-div mit data-k, darunter die Musterlösung."""
    if 'const T=' not in t or '<div class="q qt" data-k=' not in t: return t
    T, a, e = T_lesen(t, 'const T')
    if not all(isinstance(v, dict) for v in list(T.values())[:3]): return t
    anders = False
    for m in list(re.finditer(r'<div class="q qt" data-k="([^"]+)">([^<]*)</div>\s*<div class="sol"><b data-k="[^"]+">[^<]*</b>\s*<div data-k="([^"]+)">([^<]*)</div>', t)):
        z = zerlege(html.unescape(m[2]), lf)
        if not z: continue
        nr, neu = z
        block = m[0].replace(f'>{m[2]}</div>', f'>{html.escape(f"{nr} {neu['q']}", quote=False)}</div>', 1)
        block = block.replace(f'data-k="{m[3]}">{m[4]}</div>', f'data-k="{m[3]}">{html.escape(neu["s"], quote=False)}</div>')
        t = t.replace(m[0], block)
        T[m[1]] = {l: f'{nr} {neu["tq"][l]}' for l in T[m[1]]}
        T[m[3]] = {l: neu['ts'][l] for l in T[m[3]]}
        anders = True; stat.append(nr)
    if anders:
        T2, a, e = T_lesen(t, 'const T')
        t = t[:a] + json.dumps(T, ensure_ascii=False) + t[e:]
    return t

def lf9_tafel(t, lf, stat):
    """LF9_M_x.html: parts mit q {de,vi} und m {de,vi}."""
    for m in reversed(list(re.finditer(r'\{"q":\{"de":"A\d ', t))):
        it, l = json.JSONDecoder().raw_decode(t[m.start():])
        z = zerlege(it['q']['de'], lf)
        if not z: continue
        nr, neu = z
        de = f'{nr} {neu["q"]} (aus {neu["tag"]})'
        it['q'] = {'de': de, 'vi': f'{de}\n🇻🇳 {nr} {neu["tq"]["vi"]} (từ {neu["tag"]})'}
        it['m'] = {'de': neu['s'], 'vi': f'{neu["s"]}\n🇻🇳 {neu["ts"]["vi"]}'}
        t = t[:m.start()] + json.dumps(it, ensure_ascii=False, separators=(',', ':')) + t[m.start() + l:]
        stat.append(nr)
    return t

def pdf(f, lf, loesung):
    text = subprocess.run(['pdftotext', '-layout', f, '-'], capture_output=True, text=True).stdout
    zeilen = text.split('\n')
    for i, z in enumerate(zeilen):
        m = re.match(rf'\s*({NR})\s+(.*)', z)
        if not m: continue
        nr, q = m[1], m[2].strip()
        if '?' not in q and '.' not in q[-1:] and i + 1 < len(zeilen) or q.count('(') > q.count(')') or (not q.endswith(')') and i + 1 < len(zeilen) and re.match(r'\s*\(', zeilen[i + 1])):
            q = q + ' ' + zeilen[i + 1].strip()
        q = re.sub(r'\s+', ' ', q)
        for alt, (neu, lfs) in TAUSCH.items():
            if q.startswith(alt) and lf in lfs:
                if loesung: pdf_loesung(f, nr, neu['q'], neu['s'])
                else: druck(f, nr, neu['q'] + marke(q, neu), rf'^\s*{re.escape(nr)}\s+{re.escape(alt[:18])}')
                print(' ', f, nr, neu['q'][:50]); break
        else:
            if not loesung and etikett(q) != q:
                anfang = re.sub(r'\s*\([^()]*\)$', '', q)
                druck(f, nr, etikett(q), rf'^\s*{re.escape(nr)}\s+{re.escape(anfang[:18])}')
                print(' ', f, nr, 'Herkunft:', etikett(q)[-30:])
            elif loesung and etikett(q) != q:
                loes = []
                for w in zeilen[i + 1:]:
                    if re.match(rf'\s*{NR}\s', w) or (loes and not w.strip()): break
                    if w.strip(): loes.append(w.strip())
                assert len(loes) == 1, (f, loes)
                pdf_loesung(f, nr, etikett(q), loes[0]); print(' ', f, nr, 'Herkunft in Lösung')

if __name__ == '__main__':
    for lf in (6, 7, 9, 10):
        for f in sorted(glob.glob(f'LF{lf}_M_*.html')):
            if re.search(r'Selbsttest|Sortierer|Einstieg', f): continue
            t0 = open(f, encoding='utf-8').read(); stat = []
            t = t0
            for fn in (tx_block, tr_block, loesungen, lf9_tafel): t = fn(t, lf, stat)
            t = etikett(t)
            if t != t0:
                open(f, 'w', encoding='utf-8').write(t)
                print(f, stat or 'nur Herkunft')
        for f in sorted(glob.glob(f'LF{lf}_M_*.pdf')):
            if re.match(rf'LF{lf}_M_\d+\.pdf$', f): pdf(f, lf, False)
            elif re.match(rf'LF{lf}_M_\d+_Loesungen(_2)?\.pdf$', f): pdf(f, lf, True)
