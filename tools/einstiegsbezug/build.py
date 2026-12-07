# -*- coding: utf-8 -*-
"""Baut alle Fassungen „Einstieg digital“ (PDF + HTML) und die Übersicht
einstieg_varianten.json für den Stundenplan.

Aufruf:  python3 tools/einstiegsbezug/build.py
"""
import os, re, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import daten, pdf, html_ab

SUFFIX = '_Einstieg-digital'


def html_sheets(m):
    out = []
    for f in sorted(os.listdir(ROOT)):
        if not f.endswith('.html') or SUFFIX in f:
            continue
        if f == m + '.html' or (f.startswith(m + '_') and re.search(r'Digitales_Arbeitsblatt|Arbeitsblatt_online|Online-Fassung|Interaktives_Arbeitsblatt', f)):
            out.append(f)
    return out


def main():
    os.chdir(ROOT)
    karte = {}
    for m, e in daten.M.items():
        ent = {'digital': e['dig'], 'einstieg': e['datei'], 'dateien': {}}
        dst = m + SUFFIX + '.pdf'
        msg = pdf.build_pdf(m + '.pdf', dst, e['r'])
        print(m, 'PDF', msg or 'ok')
        ent['dateien'][m + '.pdf'] = dst
        for f in html_sheets(m):
            d = f[:-5] + SUFFIX + '.html'
            rp = e['r'] + daten.H.get(m, [])
            if f == m + '.html' and 'lf4' in e:
                rp = [rp[0], (rp[1][0],) + e['lf4']] + rp[2:]
            log = html_ab.build_html(f, d, rp)
            bad = [x for x in log if 'ohne' in x or 'nicht' in x]
            hits = sum(int(x.rsplit('×', 1)[1]) for x in log if '×' in x)
            print('   ', f, '→', hits, 'Treffer', bad or '')
            ent['dateien'][f] = d
        karte[m] = ent
    with open('einstieg_varianten.json', 'w', encoding='utf-8') as fh:
        json.dump(karte, fh, ensure_ascii=False, indent=1)
    print(len(karte), 'Module')


if __name__ == '__main__':
    main()
