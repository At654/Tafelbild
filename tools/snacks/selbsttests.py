"""Inhalte für die Häppchen aus den Selbsttests (LF 3–10, WiSo, WPF) und LF 1 Modul 13."""
import json, pathlib, re, subprocess
R = pathlib.Path(__file__).resolve().parent.parent.parent

def lies(datei):
    return json.loads(subprocess.check_output(['node', '-e', "process.stdout.write(JSON.stringify(require('./tools/snacks/auslesen.js')(process.argv[1])))", datei], cwd=R))

def add(T, lang, de, text):
    if text and text.strip() and text != de:
        T.setdefault(lang, {})[de] = text.strip()

def de(x):
    return {'de': x.strip()}

def pruefung(d, T, fragen, sit, m):
    for a in (d.get('PRUEFUNG') or {}).get('aufgaben', []):
        if a['typ'] != 'mc':
            continue
        e = {'q': de(a['f']), 'o': [de(x) for x in a['o']], 'r': a['r'], 'e': de(a.get('e', '')), 'm': m}
        for lang, t in (a.get('tr') or {}).items():
            add(T, lang, a['f'].strip(), t.get('f'))
            add(T, lang, a.get('e', '').strip(), t.get('e'))
            add(T, lang, a.get('situation', '').strip(), t.get('situation'))
            for o, x in zip(a['o'], t.get('o', [])):
                add(T, lang, o.strip(), x)
        if a.get('situation'):
            sit.append({**e, 's': de(a['situation'])})
        else:
            fragen.append(e)

def modul(fach, m, T):
    basis = R / f'{fach}_M_{m}_Selbsttest.html'
    mehr = R / f'{fach}_M_{m}_Selbsttest_mehrsprachig.html'
    es = R / f'{fach}_M_{m}_Selbsttest_ES.html'
    datei = mehr if mehr.exists() else basis
    d = lies(datei.name)
    info, fragen, sit = [], [], []
    mc, zu = d.get('MC') or [], d.get('ZUORD') or []
    kategorien = len({z['e'] for z in zu}) < len(zu)   # Zuordnung zu wenigen Kategorien: als Frage stellen
    if kategorien:
        arten = list(dict.fromkeys(z['e'] for z in zu))
        for z in zu:
            fragen.append({'q': de(z['b']), 'o': [de(a) for a in arten], 'r': arten.index(z['e']), 'e': de('')})
    else:
        info = [{'t': de(z['b']), 'd': de(z['e'])} for z in zu]
    fragen = [{'q': de(q['f']), 'o': [de(x) for x in q['o']], 'r': q['r'], 'e': de(q.get('e', ''))} for q in mc] + fragen
    pruefung(d, T, fragen, sit, m)
    if 'TRN' in d:
        lk = json.loads(re.search(r'LK=(\[[^\]]*\])', datei.read_text(encoding='utf-8')).group(1))
        for k, v in d['TRN'].items():
            for lang, x in zip(lk, v):
                add(T, lang, k.strip(), x)
        # Schlüssel in TRN stimmen nach Leerzeichen-Normalisierung überein
        norm = {re.sub(r'\s+', ' ', k).strip(): v for k, v in d['TRN'].items()}
        for text in [x['de'] for i in info for x in (i['t'], i['d'])] + [x['de'] for q in fragen for x in [q['q'], q['e']] + q['o']]:
            for lang, x in zip(lk, norm.get(re.sub(r'\s+', ' ', text), [])):
                add(T, lang, text, x)
    if es.exists():
        s = lies(es.name)
        smc, szu = s.get('MC') or [], s.get('ZUORD') or []
        for q, p in zip(mc, smc):
            if q['r'] != p['r'] or len(q['o']) != len(p['o']):
                print('  Achtung: Spanisch passt nicht', fach, m, q['f'][:40]); continue
            add(T, 'es', q['f'].strip(), p['f']); add(T, 'es', q.get('e', '').strip(), p.get('e'))
            for o, x in zip(q['o'], p['o']):
                add(T, 'es', o.strip(), x)
        for z, p in zip(zu, szu):
            add(T, 'es', z['b'].strip(), p['b']); add(T, 'es', z['e'].strip(), p['e'])
        pruefung(s, T, [], [], m)   # Übersetzungen der Prüfungsaufgaben stehen in der _ES-Datei
    return {'info': info, 'fragen': fragen, 'sit': sit}
