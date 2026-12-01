# -*- coding: utf-8 -*-
"""Baut LF3/LF4/LF5_Klausurtrainer.html + _Daten.js aus tools/klausurtrainer/inhalte.py.
   Engine: LF2_Klausurtrainer.html (Lernkarten, Quiz, Lücken, Sprachumschalter je Frage, Fortschritt in LocalStorage).
   Oberflächentexte: vi/ar aus dem LF-2-Trainer, es/pt/ru/ti aus dem LF-1-Trainer, tr hier.
   Aufruf:  python3 tools/klausurtrainer/build.py   (aus dem Repo-Ordner)"""
import os, re, json, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
os.chdir(ROOT); sys.path.insert(0, os.path.dirname(__file__))
import inhalte

def node_ui(path, pre):
    s = open(path, encoding='utf-8').read()
    i = s.index('const UI='); j = s.index('const LV=')
    code = (pre + s[i:j] + ';console.log(JSON.stringify(UI))')
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True).stdout)

ui2 = node_ui('LF2_Klausurtrainer.html', "const T=(de,vi,ar)=>({de,vi,ar});")
ui1 = node_ui('LF1_Klausurtrainer_M5-12.html', '')
UI = {}
for k in set(ui1) | set(ui2):
    d = {}
    for src in (ui1.get(k, {}), ui2.get(k, {})):
        d.update(src)
    UI[k] = d

TR = {  # Türkisch (maschinell)
 'sAll': 'Hepsi', 'tkarten': 'Öğrenme kartları', 'tquiz': 'Quiz', 'tluecke': 'Boşluklar',
 'prog': 'Sınav çalışması %{p} öğrenildi', 'progquiz': 'Quiz %{p} öğrenildi', 'progkarten': 'Kartların %{p} kadarı bilindi', 'progluecke': 'Boşluklar %{p} öğrenildi',
 'barnote': 'çalışılan %{a} · doğru %{p}', 'flip': 'Çevirmek için karta dokun', 'know': 'Bildim', 'again': 'Tekrar', 'next': 'Devam',
 'ok': 'Doğru!', 'bad': 'Maalesef yanlış.', 'right': 'Doğrusu:', 'qof': 'Soru {i} / {n}', 'cof': 'Kart {i} / {n}', 'done': 'Tamamlandı!',
 'result': '{n} sorudan {o} tanesini doğru yaptın.', 'restart': 'Baştan başla', 'reset': 'İlerlemeyi sil', 'resetq': 'Bu cihazdaki ilerleme gerçekten silinsin mi?',
 'langl': 'Dil', 'alldone': '🎉 Hepsini tamamladın – sınavda başarılar!', 'fill': 'Uygun kelimeyi seç:',
 'lv0': 'Hazır', 'lv1': 'Yolda', 'lv2': 'Neredeyse profesyonel', 'lv3': 'Uzman', 'lv4': 'Sınav profesyoneli', 'none': 'Bu seçimde görev yok.',
}
for k, v in TR.items():
    UI.setdefault(k, {'de': k})['tr'] = v
# {p}-Platzhalter: in den Türkisch-Texten oben steht "%{p}" (Prozentzeichen vor der Zahl) – Standardform bei Türkisch
TITLE = {'de': 'Klausurtrainer LF {n}', 'vi': 'Luyện thi LF {n}', 'ar': 'التدريب على امتحان LF {n}', 'tr': 'Sınav antrenörü LF {n}', 'es': 'Entrenador de examen LF {n}', 'pt': 'Treino para o teste LF {n}', 'ru': 'Тренажёр к контрольной LF {n}', 'ti': 'ተለማመድ ፈተና LF {n}'}
BACK = {'tr': 'Ders programına dön'}
S1 = {'de': 'Klausur 1', 'vi': 'Bài kiểm tra 1', 'ar': 'الامتحان 1', 'tr': 'Sınav 1', 'es': 'Examen 1', 'pt': 'Teste 1', 'ru': 'Контрольная 1', 'ti': 'ፈተና 1'}
S2 = {k: v.replace('1', '2') for k, v in S1.items()}

raw = open('uebersicht_daten.js', encoding='utf-8').read()
U = json.loads(raw[raw.index('=') + 1:].strip().rstrip(';'))
r = open('uebersicht_tr.js', encoding='utf-8').read()
TRK = json.loads(r[r.index('window.UEB_TR=') + len('window.UEB_TR='):].strip().rstrip(';'))['tr']
def lf_name(de, code):
    if code == 'de': return de
    if code == 'tr': return TRK.get(de, de)
    return U['tr'].get(de, [None] * 7)[U['langs'].index(code)] or de

FLAG = {'de': '🇩🇪', 'vi': '🇻🇳', 'ar': '🌐', 'tr': '🇹🇷', 'es': '🇪🇸', 'pt': '🇵🇹', 'ru': '🌐', 'ti': '🌐'}
LNAME = {'de': 'Deutsch', 'vi': 'Tiếng Việt', 'ar': 'العربية', 'tr': 'Türkçe', 'es': 'Español', 'pt': 'Português', 'ru': 'Русский', 'ti': 'ትግርኛ'}
SHORT = {'de': 'DE', 'vi': 'VI', 'ar': 'ع', 'tr': 'TR', 'es': 'ES', 'pt': 'PT', 'ru': 'RU', 'ti': 'TI'}

def tx(de, trans, langs):
    d = {'de': de}
    if trans:
        parts = trans.split('|') if trans != '=' else ['='] * len(langs)
        assert len(parts) == len(langs), (de[:40], len(parts), len(langs))
        for l, p in zip(langs, parts):
            d[l] = de if p == '=' else p
    return d

engine = open('LF2_Klausurtrainer.html', encoding='utf-8').read()

def build(cfg):
    n, langs = cfg['nr'], cfg['langs']
    L = ['de'] + langs
    terms, mc, lk = [], [], []
    for i, (k, ic, de, trans, d) in enumerate(cfg['TERMS'], 1):
        terms.append({'i': i, 'k': k, 'ic': ic, 't': tx(de, trans, langs), 'd': {'de': d}})
    for i, (k, ic, q, qt, opts, ri, e) in enumerate(cfg['MC'], 1):
        mc.append({'i': i, 'k': k, 'ic': ic, 'q': tx(q, qt, langs), 'o': [tx(a, b, langs) for a, b in opts], 'r': ri, 'e': {'de': e}})
    for i, (k, ic, s, st, words, ri) in enumerate(cfg['LK'], 1):
        lk.append({'i': i, 'k': k, 'ic': ic, 's': tx(s, st, langs), 'w': [{'de': w} for w in words], 'r': ri})
    data = {'langs': L, 'PH': [], 'HV': [], 'TERMS': terms, 'MC': mc, 'LK': lk}
    open(f'LF{n}_Klausurtrainer_Daten.js', 'w', encoding='utf-8').write(
        f'/* Klausurtrainer LF {n} – Inhalte (erzeugt mit tools/klausurtrainer/build.py; Übersetzungen maschinell, bitte gegenlesen) */\nwindow.KV_DATA=' + json.dumps(data, ensure_ascii=False) + ';\n')
    # --- UI für diese Sprachen
    ui = {}
    for k, d in UI.items():
        ui[k] = {l: d[l] for l in L if l in d}
        ui[k].setdefault('de', d.get('de', k))
    ui['title'] = {l: TITLE[l].format(n=n) for l in L}
    ui['sub'] = {l: lf_name(cfg['name'], l) for l in L}
    ui['back'] = {l: (UI['back'].get(l) or BACK.get(l) or UI['back']['de']) for l in L}
    ui['s1'] = {l: S1[l] for l in L}; ui['s2'] = {l: S2[l] for l in L}
    fehl = sorted({(k, l) for k in ('sAll','tkarten','tquiz','tluecke','prog','progquiz','progkarten','progluecke','barnote','flip','know','again','next','ok','bad','right','qof','cof','done','result','restart','reset','resetq','langl','alldone','fill','lv0','lv1','lv2','lv3','lv4','none') for l in L if l not in ui.get(k, {})})
    if fehl: print('LF', n, 'UI fehlt (Rückfall Deutsch):', fehl)
    sc = [[0, 'sAll']] + ([[1, 's1'], [2, 's2']] if 2 in cfg['scopes'] else [])
    h = engine
    def sub(a, b, cnt=1):
        nonlocal h
        assert h.count(a) == cnt, ('Anker', a[:60], h.count(a))
        h = h.replace(a, b)
    sub('<title>Klausurtrainer LF 2 – Verkaufsgespräche kundenorientiert führen</title>', f'<title>Klausurtrainer LF {n} – {cfg["name"]}</title>')
    sub('font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Arabic",sans-serif', 'font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Arabic","Noto Sans Ethiopic",sans-serif')
    sub('<style>\n:root{', '<style>\n@font-face{font-family:"Noto Sans Ethiopic";font-weight:400;src:url(i18n/fonts/noto-sans-ethiopic-ethiopic-400-normal.woff2) format("woff2");font-display:swap}\n@font-face{font-family:"Noto Sans Ethiopic";font-weight:700;src:url(i18n/fonts/noto-sans-ethiopic-ethiopic-700-normal.woff2) format("woff2");font-display:swap}\n@font-face{font-family:"Noto Sans Arabic";font-weight:400;src:url(i18n/fonts/noto-sans-arabic-arabic-400-normal.woff2) format("woff2");font-display:swap}\n@font-face{font-family:"Noto Sans Arabic";font-weight:700;src:url(i18n/fonts/noto-sans-arabic-arabic-700-normal.woff2) format("woff2");font-display:swap}\n:root{')
    sub('<a class="back" href="../index.html" id="back">', '<a class="back" href="stundenplan.html" id="back">')
    sub('LF2_Klausurtrainer_Daten.js', f'LF{n}_Klausurtrainer_Daten.js', 2)
    # UI-Block ersetzen
    a = h.index("const T=(de,vi,ar)=>({de,vi,ar});"); b = h.index('/* ===== Speicher')
    block = ("const T=(de,vi,ar)=>({de,vi,ar});\n"
             "if(!window.KV_DATA){document.getElementById('app').innerHTML='<div class=\"card\">⚠️ LF%s_Klausurtrainer_Daten.js fehlt (muss im selben Ordner liegen wie diese Datei).</div>';throw new Error('KV_DATA fehlt');}\n"
             "let {TERMS,MC,LK}=window.KV_DATA;const PH=[],HV=[];\n"
             "const OFF=new Set((new URLSearchParams(location.search).get('x')||'').split(',').filter(Boolean));\n"
             "TERMS=TERMS.filter(x=>!OFF.has('fc'+x.i));MC=MC.filter(x=>!OFF.has('mc'+x.i));LK=LK.filter(x=>!OFF.has('lk'+x.i));\n"
             "const UI=%s;\nconst LV=['🌱','⭐','🚀','🏆','🎉'];\nconst LANGS=%s;\nconst FLAG=%s;\nconst LNAME=%s;\nconst SHORT=%s;\nconst SCOPES=%s;\n\n") % (
             n, json.dumps(ui, ensure_ascii=False), json.dumps(L), json.dumps({l: FLAG[l] for l in L}, ensure_ascii=False), json.dumps({l: LNAME[l] for l in L}, ensure_ascii=False), json.dumps({l: SHORT[l] for l in L}, ensure_ascii=False), json.dumps(sc))
    h = h[:a] + block + h[b:]
    sub("const KEY='lf2_trainer_v1'", f"const KEY='lf{n}_trainer_v1'")
    sub("const FALL=['karten','quiz','luecke','reihe'];", "const FALL=['karten','quiz','luecke'];")
    sub("const S={tab:'phasen',", "const S={tab:'karten',")
    sub("const RE=new RegExp(", "const RE=HV.length?new RegExp(")
    sub("[A-Za-zÄÖÜäöüß]*','g');\nfunction mark(s){return esc(s)", "[A-Za-zÄÖÜäöüß]*','g'):null;\nfunction mark(s){if(!RE)return esc(s);return esc(s)")
    sub("const X=(tx,l,m)=>l==='de'?D(tx.de,m):`<span lang=\"${l}\" dir=\"${l==='ar'?'rtl':'ltr'}\">${esc(tx[l])}</span>`;", "const X=(tx,l,m)=>(l==='de'||!tx[l])?D(tx.de,m):`<span lang=\"${l}\" dir=\"${l==='ar'?'rtl':'ltr'}\">${esc(tx[l])}</span>`;")
    sub("const two=(tx,l,m)=>l==='de'?D(tx.de,m):", "const two=(tx,l,m)=>(l==='de'||!tx[l])?D(tx.de,m):")
    sub("${l==='de'?'':`<span class=\"alt\"> · ${X(it.w[ri],l)}</span>`}", "${(l==='de'||!it.w[ri][l])?'':`<span class=\"alt\"> · ${X(it.w[ri],l)}</span>`}")
    sub("const TABS=[['phasen','🗺️'],['karten','🃏'],['quiz','❓'],['luecke','✏️'],['reihe','🔢']].filter(x=>x[0]==='phasen'||F.includes(x[0]));", "const TABS=[['karten','🃏'],['quiz','❓'],['luecke','✏️']].filter(x=>F.includes(x[0]));")
    sub("const scopes=[[0,'sAll'],[1,'s1'],[2,'s2']];", "const scopes=SCOPES;")
    sub('$(\'app\').innerHTML=`<div class="chips" style="margin-top:0">${scopes.map(', '$(\'app\').innerHTML=`${scopes.length<2?\'\':\'<div class="chips" style="margin-top:0">\'+scopes.map(')
    sub('</button>`).join(\'\')}</div>\n <div class="prog">', '</button>`).join(\'\')+\'</div>\'}\n <div class="prog">')
    sub("const body=S.tab==='phasen'?viewPhasen():S.tab==='karten'", "const body=S.tab==='karten'")
    sub("?viewKarten():S.tab==='quiz'?viewQuiz():S.tab==='luecke'?viewLuecke():viewReihe();", "?viewKarten():S.tab==='quiz'?viewQuiz():viewLuecke();")
    sub("const K0=['1','2'].includes(Q.get('k'))?+Q.get('k'):0;", "const K0=SCOPES.some(s=>s[0]===+Q.get('k'))&&+Q.get('k')>0?+Q.get('k'):0;")
    assert h.count('<meta charset="utf-8">') == 1
    open(f'LF{n}_Klausurtrainer.html', 'w', encoding='utf-8').write(h)
    return len(terms), len(mc), len(lk)

for cfg in (inhalte.LF3, inhalte.LF4, inhalte.LF5):
    print('LF', cfg['nr'], build(cfg))
