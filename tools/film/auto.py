#!/usr/bin/env python3
"""Baut für jedes Modul (LF, WiSo, WPF) einen Videoeinstieg mit Stopp-Fragen und je Fach einen Fehlersuch-Film.
Quelle sind die übersetzten Vorstunden-Blitze (materials/vorstunden-blitz), es wird nichts neu übersetzt.

  python3 tools/film/auto.py seiten                 Daten (film/auto/*.js) und HTML-Seiten
  python3 tools/film/auto.py ton <Stimmen> <de,vi>  fehlende Tonspuren sprechen (je Sprache ein Prozess möglich)
  python3 tools/film/auto.py dauer                  Szenendauer aus den Tonspuren eintragen
  python3 tools/film/auto.py uebersicht             Links in uebersicht_daten.js (mehrfach ausführbar)"""
import json, pathlib, random, re, subprocess, sys, tempfile, time, wave, collections
R = pathlib.Path(__file__).resolve().parents[2]
L = ['de', 'vi', 'ar', 'tr', 'es', 'pt', 'uk', 'ru']
TON = 'audio/film/a'
FERTIG = {f'LF4_M_{n}' for n in range(6, 11)}          # von Hand gebaut
def m(s):
    p = s.split('|'); assert len(p) == 8, s; return dict(zip(L, p))
T = {
 'raetsel': m('Das Rätsel|Câu đố|اللغز|Bilmece|El enigma|O enigma|Загадка|Загадка'),
 'heute': m('Heute geht es um:|Hôm nay chúng ta học về:|موضوع اليوم:|Bugünkü konumuz:|Hoy vamos a ver:|Hoje o tema é:|Сьогодні тема:|Сегодня тема:'),
 'ratet': m('Ratet zuerst!|Hãy đoán trước!|خمّنوا أولاً!|Önce tahmin edin!|¡Primero adivinad!|Primeiro adivinhem!|Спочатку вгадайте!|Сначала угадайте!'),
 'merke': m('Merke dir|Hãy nhớ|تذكّر|Aklında tut|Recuerda|Lembra-te|Запам’ятай|Запомни'),
 'antwort': m('Richtig ist:|Đáp án đúng:|الصحيح:|Doğrusu:|Lo correcto es:|O correto é:|Правильно:|Правильно:'),
 'passt': m('Was passt zu:|Cái gì đi với:|ما الذي يناسب:|Şununla ne eşleşir:|¿Qué corresponde a:|O que corresponde a:|Що відповідає:|Что соответствует:'),
 'ja': m('Das stimmt.|Đúng.|هذا صحيح.|Doğru.|Es verdad.|É verdade.|Це правда.|Это верно.'),
 'nein': m('Das stimmt nicht.|Sai.|هذا غير صحيح.|Yanlış.|Es falso.|É falso.|Це неправда.|Это неверно.'),
 'ende': m('Das Wichtigste|Điều quan trọng nhất|أهم النقاط|En önemliler|Lo más importante|O mais importante|Найважливіше|Самое важное'),
 'mission': m('Super! Jetzt kennst du die wichtigsten Punkte. Deine Mission: Erkläre einen davon deiner Nachbarin oder deinem Nachbarn.|Tuyệt! Bây giờ bạn đã biết những điểm quan trọng nhất. Nhiệm vụ: hãy giải thích một điểm cho bạn ngồi bên cạnh.|رائع! الآن تعرف أهم النقاط. مهمتك: اشرح واحدة منها لمن يجلس بجانبك.|Süper! Artık en önemli noktaları biliyorsun. Görevin: birini yanındakine anlat.|¡Genial! Ya conoces lo más importante. Tu misión: explica un punto a la persona de al lado.|Boa! Já conheces o mais importante. A tua missão: explica um ponto a quem está ao teu lado.|Чудово! Тепер ти знаєш найважливіше. Твоє завдання: поясни один пункт сусідові по парті.|Отлично! Теперь ты знаешь самое важное. Твоя задача: объясни один пункт соседу по парте.'),
 'fehler': m('Fehlersuche|Tìm lỗi|البحث عن الأخطاء|Hata avı|Busca el error|Caça ao erro|Пошук помилок|Поиск ошибок'),
 'fstart': m('Willkommen zur Fehlersuche. Fünfmal wird etwas Falsches behauptet. Findest du heraus, was wirklich richtig ist?|Chào mừng đến với trò tìm lỗi. Có năm lần người ta nói sai. Bạn có tìm ra điều đúng không?|أهلاً بكم في البحث عن الأخطاء. ستسمع خمسة ادعاءات خاطئة. هل تعرف ما هو الصحيح؟|Hata avına hoş geldin. Beş kez yanlış bir şey söylenecek. Doğrusunu bulabilir misin?|Bienvenidos a la caza de errores. Cinco veces se dice algo falso. ¿Descubres lo que es correcto?|Bem-vindos à caça ao erro. Cinco vezes vai ser dito algo falso. Descobres o que está certo?|Вітаємо в пошуку помилок. П’ять разів прозвучить неправда. Чи знайдеш ти правильну відповідь?|Добро пожаловать в поиск ошибок. Пять раз прозвучит неправда. Найдёшь ли ты правильный ответ?'),
 'behauptet': m('Jemand behauptet:|Có người nói:|يدّعي أحدهم:|Biri şöyle diyor:|Alguien afirma:|Alguém afirma:|Хтось стверджує:|Кто-то утверждает:'),
 'stimmt': m('Das ist falsch. Was ist richtig?|Điều đó sai. Vậy đáp án đúng là gì?|هذا خطأ. فما الصحيح؟|Bu yanlış. Doğrusu ne?|Eso es falso. ¿Qué es lo correcto?|Isso está errado. O que está certo?|Це неправильно. Що правильно?|Это неверно. Что правильно?'),
 'fende': m('Fehlersuche beendet. Schau dir die richtigen Antworten noch einmal an. So bist du gut vorbereitet für die Klausur.|Đã tìm xong lỗi. Hãy xem lại các đáp án đúng. Như vậy bạn chuẩn bị tốt cho bài thi.|انتهى البحث عن الأخطاء. انظر مرة أخرى إلى الإجابات الصحيحة. هكذا تكون مستعداً للاختبار.|Hata avı bitti. Doğru cevaplara bir daha bak. Böylece sınava hazır olursun.|Fin de la caza de errores. Mira otra vez las respuestas correctas. Así estarás preparado para el examen.|Fim da caça ao erro. Vê outra vez as respostas certas. Assim ficas preparado para o teste.|Пошук помилок завершено. Переглянь ще раз правильні відповіді. Так ти добре підготуєшся до контрольної.|Поиск ошибок окончен. Посмотри ещё раз правильные ответы. Так ты хорошо подготовишься к контрольной.'),
}
FARBEN = ['#0f766e', '#6b2d7a', '#8a4b08', '#8f1d3a']
ZEICHEN = ['💡', '🔑', '⭐', '🎯']

def ohne_profi(t):
    """„Profi: …“ kennzeichnet im Blitz die schwere Frage; im Film stört es."""
    if not t['de'].startswith('Profi:'): return t
    return {l: re.sub(r'^[^:：]{1,20}[:：]\s*', '', v) for l, v in t.items()}
def alle(x):
    """immer ein Text je Sprache"""
    if isinstance(x, dict): return {l: str(x.get(l) or x.get('de', '')) for l in L}
    return {l: str(x) for l in L}
def cat(*teile): return {l: ' '.join(t[l] for t in teile) for l in L}
def punkt(t): return {l: v if v.rstrip().endswith(('.', '?', '!', '؟', ':')) else v + '.' for l, v in t.items()}

def blitze():
    for f in (R / 'materials' / 'vorstunden-blitz').glob('*_Vorstunden-Blitz.html'):
        code = f.name.replace('_Vorstunden-Blitz.html', '')
        if code.startswith(('Englisch', 'Mathe')): continue
        B = json.loads(re.search(r'window\.BLITZ=(\{.*?\});?\s*</script>', f.read_text(encoding='utf-8'), re.S).group(1).rstrip(';'))
        yield code, B
def schluessel(code):
    fach, art, nr = code.rsplit('_', 2); return (fach, art != 'M', int(nr))

def zahl(v):
    return (f'{v:,.2f}'.replace(',', ' ').replace('.', ',').replace(' ', '.').removesuffix(',00'))

def punkte_aus(q, rnd):
    """Aus einer Blitz-Frage: Kernaussage (Ton/Text), Schlagwort fürs Bild und Stopp-Frage. None = ungeeignet."""
    erkl = alle(q['x']) if q.get('x') else None
    if q['ty'] == 'mc':
        ok = [o for o in q['o'] if o.get('ok')]; falsch = [o for o in q['o'] if not o.get('ok')]
        if len(ok) != 1 or not falsch: return None
        richtig = alle(ok[0]['t']); opt = [richtig] + [alle(o['t']) for o in rnd.sample(falsch, min(2, len(falsch)))]
        frage = ohne_profi(alle(q['q'])); text = erkl or cat(frage, punkt(cat(T['antwort'], richtig)))
        d = {'gross': richtig['de']}
    elif q['ty'] == 'match':
        paare = q['pr'][:3]
        if len(paare) < 2: return None
        frage = {l: f"{T['passt'][l]} „{alle(paare[0]['l'])[l]}“?" for l in L}
        opt = [alle(p['r']) for p in paare]
        text = cat(*[punkt({l: f"{alle(p['l'])[l]}: {alle(p['r'])[l]}" for l in L}) for p in paare])
        d = {'paare': [[alle(p['l'])['de'], alle(p['r'])['de']] for p in paare], 'gross': f"{alle(paare[0]['l'])['de']}: {opt[0]['de']}"}
        erkl = None
    elif q['ty'] == 'num' and isinstance(q.get('ans'), (int, float)):
        a = q['ans']; frage = alle(q['q'])
        werte = [a, round(a * 1.2, 2) if a else 1, round(a * .8, 2) if a else 2]
        if len(set(map(zahl, werte))) < 3: return None
        opt = [alle(zahl(v)) for v in werte]
        text = cat(frage, punkt(cat(T['antwort'], opt[0])))
        d = {'gross': (erkl['de'] if erkl else opt[0]['de'])}
    else: return None
    reihen = list(range(len(opt))); rnd.shuffle(reihen)
    f = {'q': frage, 'o': [opt[k] for k in reihen], 'ok': reihen.index(0)}
    if erkl: f['erkl'] = erkl
    d.update(text=text, frage=f, typ=q['ty'], richtig=opt[0], falsch=opt[1:], hat_x=bool(erkl))
    return d

def waehle(B, rnd, n):
    k = [p for q in B['q'] if (p := punkte_aus(q, rnd))]
    rang = lambda p: 0 if p['typ'] == 'match' else 1 if p['typ'] == 'mc' and p['hat_x'] else 2 if p['typ'] == 'mc' else 3
    gut = sorted(range(len(k)), key=lambda i: (rang(k[i]) if rang(k[i]) != 0 else 1.5, i))
    wahl = gut[:n]
    paar = [i for i in range(len(k)) if k[i]['typ'] == 'match']
    if paar and paar[0] not in wahl: wahl = wahl[:n - 1] + paar[:1]
    return [k[i] for i in sorted(wahl)]

def szene(bg, icon, titel, text, bild, **mehr):
    return dict(bg=bg, icon=icon, titel=titel, text=text, items=[], bild=bild, **mehr)

def modulfilm(code, B):
    rnd = random.Random(code); P = waehle(B, rnd, 4); titel = alle(B['titel']); foto = B.get('foto')
    tipp = {'q': P[0]['frage']['q'], 'o': P[0]['frage']['o'], 'ok': None}
    S = [szene('#1d3f8f', '❓', T['raetsel'], cat(T['heute'], punkt(titel), tipp['q'], T['ratet']), 'a_start', gross=titel['de'], foto=foto, frage=tipp)]
    for i, p in enumerate(P):
        mehr = {'zeichen': ZEICHEN[i], 'gross': p['gross'], 'frage': p['frage']}
        if 'paare' in p: mehr['paare'] = p['paare']
        S.append(szene(FARBEN[i], ZEICHEN[i], {l: f"{T['merke'][l]} {i+1}/{len(P)}" for l in L}, p['text'], 'a_punkt', **mehr))
    S.append(szene('#1d3f8f', '🏁', T['ende'], T['mission'], 'a_ende', liste=[p['richtig']['de'] for p in P], foto=foto, ton=TON + '/gemeinsam/mission_{l}.mp3'))
    return S

def fehlerfilm(fach, module, rnd):
    mit = [(c, B) for c, B in module if any(q['ty'] == 'mc' for q in B['q'])]
    if len(mit) < 1: return None
    kand = []
    for c, B in mit:
        k = [p for q in B['q'] if q['ty'] == 'mc' and (p := punkte_aus(q, rnd))]
        rnd.shuffle(k); k.sort(key=lambda p: not p['hat_x']); kand.append(k)
    wahl = []; runde = 0
    while len(wahl) < 5 and runde < 6:
        for k in kand[::max(1, len(kand) // 5)] if runde == 0 else kand:
            if len(wahl) < 5 and runde < len(k) and k[runde] not in wahl: wahl.append(k[runde])
        runde += 1
    if len(wahl) < 5: return None
    S = [szene('#1d3f8f', '🕵️', T['fehler'], T['fstart'], 'a_start', gross=T['fehler']['de'], foto=mit[0][1].get('foto'))]
    for i, p in enumerate(wahl):
        f = dict(p['frage']); falsch = p['falsch'][0]
        f['q'] = cat(T['stimmt'], f['q'])
        S.append(szene(FARBEN[i % 4], '🕵️', {l: f"{T['fehler'][l]} {i+1}/5" for l in L},
                       cat(T['behauptet'], p['frage']['q'], punkt(falsch)), 'a_fehler', oben=p['frage']['q']['de'], gross=falsch['de'], frage=f))
    S.append(szene('#1d3f8f', '🏆', T['ende'], T['fende'], 'a_ende', liste=[p['richtig']['de'] for p in wahl], ton=TON + '/gemeinsam/fende_{l}.mp3'))
    return S

def plan():
    """Name -> Angaben. Der Name ist zugleich Datei- und Tonordner."""
    mods = sorted(blitze(), key=lambda x: schluessel(x[0]))
    out = {}; fach = collections.OrderedDict()
    for code, B in mods:
        fach.setdefault(code.rsplit('_', 2)[0], []).append((code, B))
        if code in FERTIG: continue
        html = f'{code}_Film.html'
        if (R / html).exists() and 'film/auto/' not in (R / html).read_text(encoding='utf-8'): html = f'{code}_Stoppfilm.html'
        out[code] = {'html': html, 'code': code, 'titel': alle(B['titel']), 'szenen': modulfilm(code, B)}
    for f, ms in fach.items():
        if f == 'LF4': continue                             # von Hand gebaut
        S = fehlerfilm(f, ms, random.Random(f))
        if not S: continue
        nr = [int(c.rsplit('_', 1)[1]) for c, _ in ms if '_M_' in c]
        name = f'{f}_Module_{min(nr)}-{max(nr)}_-_Fehlersuch-Film'
        out[name] = {'html': name + '.html', 'fach': f, 'titel': T['fehler'], 'szenen': S, 'module': [c for c, _ in ms]}
    return out

def clip(name, i, s):
    return s['ton'] if 'ton' in s else f'{TON}/{name}/{{l}}_{i}.mp3'

def schreibe(name, szenen):
    (R / 'film' / 'auto' / f'{name}.js').write_text('/* erzeugt von tools/film/auto.py */\nwindow.FILM=' +
        json.dumps({'name': 'a/' + name, 'szenen': szenen}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
def lade(name):
    s = (R / 'film' / 'auto' / f'{name}.js').read_text(encoding='utf-8')
    return json.loads(s[s.index('window.FILM=') + 12:].rstrip().rstrip(';'))['szenen']

def seiten():
    (R / 'film' / 'auto').mkdir(parents=True, exist_ok=True)
    P = plan()
    for name, a in P.items():
        # eigene Grafiken eines Lernfelds (modulfilm_<fach>.js): ersetzen die Merk-Szenen
        eigen = ''
        if 'code' in a:
            fach, typ, nr = a['code'].rsplit('_', 2); nr = nr if typ == 'M' else typ.lower() + nr; js = R / f'modulfilm_{fach.lower()}.js'
            if js.exists():
                eigen = f'\n<script src="{js.name}"></script>'
                for i, s in enumerate(a['szenen'][1:5], 1): s['bild'] = f'{fach.lower()}_{nr}_{i}'
        schreibe(name, [dict(s, dauer=12) for s in a['szenen']])
        art = 'Fehlersuch-Film' if 'fach' in a else 'Videoeinstieg'
        (R / a['html']).write_text(f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{name.replace('_', ' ')} – {art}</title>
<link rel="stylesheet" href="modulfilm.css">
<link rel="stylesheet" href="ipad_touch.css">
</head>
<body>
<div id="app"></div>
<noscript>Bitte JavaScript einschalten.</noscript>
<script>window.LIVE_NS="modulfilm1";</script>
<script src="punkte_konto.js" data-pkk-live></script>
<script src="live_net.js"></script>
<script src="uebersicht_qr.js"></script>
<script src="film/auto/{name}.js"></script>
<script src="modulfilm_auto.js"></script>{eigen}
<script src="modulfilm.js"></script>
</body>
</html>
''', encoding='utf-8')
    print(len(P), 'Filme,', sum('fach' in a for a in P.values()), 'davon Fehlersuche')

RECHNEN = {  # mal · geteilt durch · plus · minus · gleich
    'de': ('mal', 'geteilt durch', 'plus', 'minus', 'gleich'), 'vi': ('nhân', 'chia', 'cộng', 'trừ', 'bằng'),
    'ar': ('ضرب', 'على', 'زائد', 'ناقص', 'يساوي'), 'tr': ('çarpı', 'bölü', 'artı', 'eksi', 'eşittir'),
    'es': ('por', 'dividido entre', 'más', 'menos', 'igual a'), 'pt': ('vezes', 'a dividir por', 'mais', 'menos', 'igual a'),
    'uk': ('помножити на', 'поділити на', 'плюс', 'мінус', 'дорівнює'), 'ru': ('умножить на', 'разделить на', 'плюс', 'минус', 'равно')}
FORMEL = re.compile(r'(?<=[\d%€)]) *([·×:+−–=-]) +(?=[\d(])')
def rechnen(text, l):
    w = RECHNEN[l]
    idx = {'·': 0, '×': 0, ':': 1, '+': 2, '−': 3, '–': 3, '-': 3, '=': 4}
    return FORMEL.sub(lambda m_: f' {w[idx[m_.group(1)]]} ', text)
def sprich(text, l):
    text = rechnen(text, l)
    text = re.sub(r'[„“”«»"’\']', '', text).replace('→', ', ').replace(' · ', ' ').replace('–', ', ')
    text = re.sub(r'[\U0001F000-\U0001FAFF☀-➿️]', '', text)
    return text.lower() if l == 'uk' else text

def ton(ordner, sprachen):
    from piper import PiperVoice, SynthesisConfig
    sys.path.insert(0, str(R / 'tools' / 'film'))
    from bauen_stimmen import STIMMEN
    jobs = {}
    for f in sorted((R / 'film' / 'auto').glob('*.js')):
        for i, s in enumerate(lade(f.stem)): jobs[clip(f.stem, i, s)] = s['text']
    with tempfile.TemporaryDirectory() as tmp:
        wav = str(pathlib.Path(tmp) / 'a.wav')
        for l in sprachen:
            modell = next((pathlib.Path(ordner) / f'vits-piper-{STIMMEN[l]}').glob('*.onnx'))
            stimme = PiperVoice.load(str(modell), config_path=str(modell) + '.json'); n = 0
            for muster, text in jobs.items():
                ziel = R / muster.replace('{l}', l)
                if ziel.exists(): continue
                ziel.parent.mkdir(parents=True, exist_ok=True)
                with wave.open(wav, 'wb') as w: stimme.synthesize_wav(sprich(text[l], l), w, syn_config=SynthesisConfig(length_scale=1.1))
                subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '22050', '-b:a', '24k', str(ziel) + '.teil.mp3'], check=True)
                pathlib.Path(str(ziel) + '.teil.mp3').rename(ziel); n += 1
                if n % 100 == 0: print(l, n, flush=True)
            print(l, 'fertig', n, flush=True)

def dauer():
    cache = {}
    def sek(p):
        # feste Bitrate: Dauer folgt aus der Dateigröße
        if p not in cache: cache[p] = (R / p).stat().st_size * 8 / 24000
        return cache[p]
    for f in sorted((R / 'film' / 'auto').glob('*.js')):
        S = lade(f.stem)
        for i, s in enumerate(S):
            s['dauer'] = round(max(sek(clip(f.stem, i, s).replace('{l}', l)) for l in L) + 1.0, 2)
        schreibe(f.stem, S)
    print('Dauern eingetragen')

def uebersicht():
    P = plan(); p = R / 'uebersicht_daten.js'; s = p.read_text(encoding='utf-8'); a = s.index('=') + 1
    d = json.loads(s[a:].rstrip().rstrip(';')); ende = s[len(s.rstrip().rstrip(';')):]
    ls = L[1:]; mt = int(time.time()); wo = {}
    for g in d['groups']:
        if g['id'] in ('ENG', 'FACH'): continue
        for sec in g['sections']:
            for mod in sec.get('modules', []):
                for x in mod['mats']:
                    m_ = re.match(r'materials/vorstunden-blitz/(.+)_Vorstunden-Blitz\.html', x['u'])
                    if m_: wo.setdefault(m_.group(1), mod)
    def dazu(mod, neu, vorn):
        da = {x['u'] for x in mod['mats']}
        neu = [dict(u=u, label=lab, t='web', lang=ls, mt=mt, c=c) for u, lab, c in neu if u not in da]
        if vorn:
            i = next((k + 1 for k, x in enumerate(mod['mats']) if x.get('c') == 'aufgaben'), 0); mod['mats'][i:i] = neu
        else: mod['mats'] += neu
        return len(neu)
    n = 0; ohne = []
    for name, info in P.items():
        h = info['html']
        if 'code' in info:
            mod = wo.get(info['code'])
            if not mod: ohne.append(name); continue
            t = info['titel']['de']
            n += dazu(mod, [(h, f'🎬 Videoeinstieg mit Stopp-Fragen: {t} (Handy per QR · 8 Sprachen)', 'einstieg'),
                            (h + '?solo=1', f'🎬 Videoeinstieg: {t} – allein ansehen', 'einstieg'),
                            (f'Filmblatt.html?f={name}', '🖨 Filmblatt zum Videoeinstieg (Papier, mit Sprachwahl)', 'einstiegsmat')], True)
        else:
            mods = [wo[c] for c in info['module'] if c in wo]
            if not mods: ohne.append(name); continue
            t = info['fach']
            n += dazu(mods[-1], [(h, f'🕵️ Fehlersuch-Film {t}: Wiederholung vor der Klausur (Handy per QR · 8 Sprachen)', 'lernspiel'),
                                 (h + '?solo=1', f'🕵️ Fehlersuch-Film {t} – allein spielen', 'lernspiel'),
                                 (f'Filmblatt.html?f={name}', f'🖨 Fehlersuch-Film {t} auf Papier (mit Sprachwahl)', 'lernspiel')], False)
    p.write_text(s[:a] + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ende, encoding='utf-8')
    print(n, 'Links neu; ohne Platz:', ohne)

if __name__ == '__main__':
    w = sys.argv[1]
    if w == 'ton': ton(sys.argv[2], sys.argv[3].split(','))
    else: {'seiten': seiten, 'dauer': dauer, 'uebersicht': uebersicht}[w]()
