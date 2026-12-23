#!/usr/bin/env python3
"""Baut lernspiel_titelbild.js (Titelseite mit Foto für alle Lernspiele) und bindet es in jedes Lernspiel ein.
Quelle der Spiele: alle Einträge der Kategorie „lernspiel“ in uebersicht_daten.js.
Fotos: aus einstieg_titelbild.js (gleiches Modul) oder – wenn dort keins ist – aus EXTRA unten (Unsplash).
Aufruf nach neuen Lernspielen:  python3 tools/lernspiele/titelbild.py"""
import json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
TAG = 'lernspiel_titelbild.js'
PKB = 'punktekonto_buchen.js'   # Punkte automatisch ins Punktekonto buchen
SEND = 'lernspiel_senden.js'   # Senden-Knopf am Ende – nur für Selbsttests, nicht für Lernspiele

# Zusätzliche Fotos (Unsplash) für Module ohne Einstiegsfoto: Schlüssel -> (Foto-ID, Fotograf, Unsplash-Name)
P = {
 'W1': ('photo-1587293852726-70cdb56c2866', 'CHUTTERSNAP', 'chuttersnap'),
 'W2': ('photo-1586528116311-ad8dd3c8310d', 'Adrian Sulyok', 'sulyok_imaging'),
 'W3': ('photo-1684695749267-233af13276d0', 'Alberto Rodríguez', 'albertorodriguez'),
 'W4': ('photo-1672552226380-486fe900b322', 'Arum Visuals', 'arumvisuals'),
 'W5': ('photo-1644079446600-219068676743', 'Lance Chang', 'carmendis'),
 'W8': ('photo-1749244768351-2726dc23d26c', 'Russ Murray', 'russmurray'),
 'W9': ('photo-1549194388-f61be84a6e9e', 'CHUTTERSNAP', 'chuttersnap'),
 'W10': ('photo-1627915589334-14a3c3e3a741', 'CPG.IO', 'cpgio'),
 'C1': ('photo-1648201637025-1c77b9be3013', 'Aaron Lefler', 'alefler'),
 'C2': ('photo-1554224154-26032ffc0d07', 'Kelly Sikkema', 'kellysikkema'),
 'C3': ('photo-1554224155-8d04cb21cd6c', 'Kelly Sikkema', 'kellysikkema'),
 'C4': ('photo-1649209979970-f01d950cc5ed', 'FIN', 'fin21'),
 'C5': ('photo-1625225233840-695456021cde', 'Mediamodifier', 'mediamodifier'),
 'C6': ('photo-1711344397160-b23d5deaa012', 'dostonxd', 'dostonxd'),
 'C7': ('photo-1564939558297-fc396f18e5c7', 'StellrWeb', 'stellrweb'),
 'C8': ('photo-1634733988138-bf2c3a2a13fa', 'Towfiqu barbhuiya', 'towfiqu999999'),
 'C9': ('photo-1648201188793-418f2b9b4b32', 'Aaron Lefler', 'alefler'),
 'C10': ('photo-1554224155-3a58922a22c3', 'Kelly Sikkema', 'kellysikkema'),
 'C11': ('photo-1746221331496-a87689fc8eb9', 'maks_d', 'maks_d'),
 'C12': ('photo-1710776531873-fa1c10b7a68f', 'Joachim Schnürle', 'joa70'),
 'K1': ('photo-1641029956071-272caab5857a', 'sq lim', 'sql'),
 'K2': ('photo-1770392171407-28f7de0aa258', 'JEaLiFe Pictures', 'jealife_pictures'),
 'K3': ('photo-1785224929598-a654c009b07f', 'Adhitya Sibikumar', 'adhitya_2505'),
 'K4': ('photo-1761281195177-58c97b44899b', 'David Trinks', 'dtrinksrph'),
 'K5': ('photo-1696489622168-f748267d5ba4', 'Qihao Wang', 'tommyskywalker'),
 'K6': ('photo-1682050800512-419cb6712a76', '0xk', '0xk'),
 'K7': ('photo-1771575521357-f6c9237fe16f', 'Adhitya Sibikumar', 'adhitya_2505'),
 'S1': ('photo-1522202176988-66273c2fd55f', 'Brooke Cagle', 'brookecagle'),
 'S2': ('photo-1523240795612-9a054b0db644', 'Priscilla Du Preez', 'priscilladupreez'),
 'S3': ('photo-1543269865-cbf427effbad', 'Brooke Cagle', 'brookecagle'),
 'S4': ('photo-1652305500057-0fcb348b62aa', 'Denise Jans', 'dmjdenise'),
 'S5': ('photo-1460518451285-97b6aa326961', 'Alexis Brown', 'alexisrbrown'),
 'S6': ('photo-1758270704763-22072a90d3b6', 'Vitaly Gariev', 'silverkblack'),
 'S7': ('photo-1758270705518-b61b40527e76', 'Vitaly Gariev', 'silverkblack'),
 'S8': ('photo-1758270705317-3ef6142d306f', 'Vitaly Gariev', 'silverkblack'),
 'S9': ('photo-1565598621680-94ac0c22b148', 'Van Tay Media', 'vantaymedia'),
 'P1': ('photo-1571907483086-3c0ea40cc16d', 'Angèle Kamp', 'angelekamp'),
 'P2': ('photo-1594968973184-9040a5a79963', 'Artem Beliaikin', 'belart84'),
 'P5': ('photo-1607082349566-187342175e2f', 'Tamanna Rumee', 'tamanna_rumee'),
 'P6': ('photo-1607083206968-13611e3d76db', 'Tamanna Rumee', 'tamanna_rumee'),
 'P7': ('photo-1721219175520-89c0b0461da7', 'Benjamin Cheng', 'benjamin_photography'),
 'P8': ('photo-1771250625094-ea7cdd5c959e', 'mindeurle lee', 'wholesee'),
 'R1': ('photo-1546213290-e1b492ab3eee', 'Korie Cull', 'korie'),
 'R2': ('photo-1567958451986-2de427a4a0be', 'Alexander Faé', 'alexfae'),
 'R3': ('photo-1556742049-0cfed4f6a45d', 'Clay Banks', 'claybanks'),
 'R4': ('photo-1556740772-1a741367b93e', 'Blake Wisz', 'blakewisz'),
 'R5': ('photo-1580674287405-80cd77a2fee2', 'Claudio Schwarz', 'purzlbaum'),
 'R6': ('photo-1594518746417-4b9aad17489c', 'Christina Hawkins', 'gx2000'),
 'R7': ('photo-1614068980741-4daf681dffb6', 'Tom Official', 'tomofficial'),
 'R8': ('photo-1721152531086-70a0d0bb33f9', 'Kate Trysh', 'katetrysh'),
 'V1': ('photo-1782998307726-f93ec14eda24', 'Jesse Paul', 'jesseapaul'),
 'V2': ('photo-1667964267136-c0256d70b7a3', 'Ernie Journeys', 'erniejourneys'),
 'T1': ('photo-1450101499163-c8848c66ca85', 'Scott Graham', 'amstram'),
 'T2': ('photo-1603796846097-bee99e4a601f', 'Romain Dancre', 'romaindancre'),
 'T3': ('photo-1775163024488-e88e4a71179f', 'Olena Kholina', 'sixtynice'),
 'T4': ('photo-1681505531034-8d67054e07f6', 'Amina Atar', 'minaslens'),
 'L1': ('photo-1614064641938-3bbee52942c7', 'FlyD', 'flyd2069'),
 'L2': ('photo-1774898989484-0b9becf69efb', 'Sasun Bughdaryan', 'sasun1990'),
 'G1': ('photo-1675116731363-c17d957f3444', 'Zac Wolff', 'zacwolff'),
 'G2': ('photo-1548337138-e87d889cc369', 'Nicholas Doherty', 'nrdoherty'),
}
EXTRA = {
 'LF1_M_1': 'K2', 'LF1_M_5': 'R5', 'LF1_M_6': 'G1',
 'LF6_M_1': 'W1', 'LF6_M_2': 'W2', 'LF6_M_3': 'R6', 'LF6_M_4': 'W4', 'LF6_M_5': 'T3', 'LF6_M_6': 'C2', 'LF6_M_7': 'C1',
 'LF6_M_8': 'C9', 'LF6_M_9': 'C5', 'LF6_M_10': 'W10', 'LF6_M_11': 'T4', 'LF6_M_12': 'W3', 'LF6_M_13': 'W5', 'LF6_M_14': 'W8',
 'LF7_M_4': 'T2',
 'LF9_M_1': 'C7', 'LF9_M_2': 'C11', 'LF9_M_3': 'C4', 'LF9_M_4': 'C12', 'LF9_M_5': 'C6', 'LF9_M_6': 'P5', 'LF9_M_7': 'P1', 'LF9_M_8': 'P8', 'LF9_M_9': 'P7',
 'LF10_M_1': 'K4', 'LF10_M_2': 'K1', 'LF10_M_3': 'R7', 'LF10_M_4': 'R1', 'LF10_M_5': 'R8', 'LF10_M_6': 'K6', 'LF10_M_7': 'R2', 'LF10_M_8': 'K7', 'LF10_M_9': 'R4', 'LF10_M_10': 'R3',
 'WPF-Methoden_M_1': 'S5', 'WPF-Methoden_M_2': 'S9', 'WPF-Methoden_M_3': 'S4', 'WPF-Methoden_M_4': 'S2', 'WPF-Methoden_M_5': 'S3', 'WPF-Methoden_M_6': 'S1', 'WPF-Methoden_M_7': 'S8', 'WPF-Methoden_M_8': 'S6',
 'WPF-Rechenfit_M_1': 'C3', 'WPF-Rechenfit_M_2': 'C10', 'WPF-Rechenfit_M_3': 'P6', 'WPF-Rechenfit_M_4': 'C8', 'WPF-Rechenfit_M_5': 'W9', 'WPF-Rechenfit_M_6': 'K5', 'WPF-Rechenfit_M_7': 'S7', 'WPF-Rechenfit_M_8': 'K3',
 'LFX_M_1': 'L1', 'LFX_M_2': 'L2', 'LFX_M_3': 'P2', 'LFX_M_4': 'T1', 'LFX_M_5': 'S4', 'LFX_M_6': 'G2',
 'WiSo1_M_1': 'S2', 'WiSo1_M_3': 'T2', 'WiSo1_M_4': 'T1', 'WiSo1_C1': 'S1', 'WiSo1_C2': 'V1', 'WiSo1_C3': 'V2', 'WiSo1_C4': 'R7',
}
ALIAS = {'Englisch_Activity_Module_1-4.html': 'Englisch_M_4', 'Fachlager_Mathe_Dreisatz_Haendler-Spiel.html': 'Fachlager_Mathe_Dreisatz'}
SEC = {'LF': 'Lernfeld ', 'WISO': 'WiSo ', 'WPF-M': 'WPF Methoden', 'WPF-G': 'WPF Grafiken', 'WPF-R': 'WPF Rechenfit', 'WPF-X': 'WPF', 'ENG': 'Englisch', 'MATHE': 'Mathe Fachlageristen'}


def key_of(f):
    if f in ALIAS:
        return ALIAS[f]
    m = re.match(r'(.+?_[MC]_\d+)', f)
    return (m.group(1) if m else f).replace('_C_', '_C')


def sec_label(sid, mid):
    for k, v in SEC.items():
        if sid.startswith(k):
            num = sid[len(k):]
            mm = re.match(r'([A-Z])(\d+)', mid)
            mod = ('Modul ' + mm.group(2)) if mm and mm.group(1) == 'M' else ('Baustein ' + mm.group(2) if mm else mid)
            return (v + num).strip() + ' · ' + mod
    return sid + ' · ' + mid


def main():
    s = open(os.path.join(ROOT, 'einstieg_titelbild.js'), encoding='utf-8').read()
    EM = json.loads(re.search(r'var M=(\{.*?\});\n', s, re.S).group(1))
    raw = open(os.path.join(ROOT, 'uebersicht_daten.js'), encoding='utf-8').read()
    U = json.loads(raw[raw.index('=') + 1:].strip().rstrip(';'))
    data, miss = {}, []
    for g in U['groups']:
        for sc in g['sections']:
            for m in sc['modules']:
                for x in m['mats']:
                    if x.get('c') != 'lernspiel':
                        continue
                    u = x['u']
                    f = u.split('/')[-1]
                    k = key_of(f)
                    if k in EXTRA:
                        p, n, un = P[EXTRA[k]]
                    elif k in EM:
                        p, n, un = EM[k]['p'], EM[k]['n'], EM[k]['u']
                    else:
                        miss.append(u)
                        continue
                    data[f] = {'c': sec_label(sc['id'], m['id']), 't': m.get('title') or '', 'p': p, 'n': n, 'u': un}
                    path = os.path.join(ROOT, u)
                    if not os.path.exists(path):
                        miss.append(u + ' (Datei fehlt)')
                        continue
                    h = open(path, encoding='utf-8').read()
                    if TAG not in h:
                        src = ('../' * u.count('/')) + TAG
                        tag = f'<script src="{src}"></script>\n'
                        z = h.rfind('tafel_zoom.js"></script>')
                        if z >= 0:
                            z = h.index('\n', z) + 1
                            h = h[:z] + tag + h[z:]
                        else:
                            z = h.rfind('</body>')
                            h = h[:z] + tag + h[z:]
                        open(path, 'w', encoding='utf-8').write(h)
                    h = open(path, encoding='utf-8').read()
                    engine = 'function renderEnd' in h and 'id="main"' in h
                    if SEND not in h and engine and 'Selbsttest' in u:
                        src = ('../' * u.count('/')) + SEND
                        z = h.index('\n', h.index(TAG)) + 1
                        h = h[:z] + f'<script src="{src}"></script>\n' + h[z:]
                        open(path, 'w', encoding='utf-8').write(h)
                    h = open(path, encoding='utf-8').read()
                    if PKB not in h and engine:
                        src = ('../' * u.count('/')) + PKB
                        z = h.index('\n', h.index(SEND if SEND in h else TAG)) + 1
                        h = h[:z] + f'<script src="{src}"></script>\n' + h[z:]
                        open(path, 'w', encoding='utf-8').write(h)
    tpl = open(os.path.join(os.path.dirname(__file__), 'titelbild_vorlage.js'), encoding='utf-8').read()
    js = tpl.replace('/*DATA*/{}', json.dumps(data, ensure_ascii=False, sort_keys=True))
    open(os.path.join(ROOT, TAG), 'w', encoding='utf-8').write(js)
    print('Spiele mit Titelbild:', len(data))
    if miss:
        print('ohne Foto:', *miss, sep='\n  ')


if __name__ == '__main__':
    main()
