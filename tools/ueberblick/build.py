# -*- coding: utf-8 -*-
"""Baut die Lernfeld-Überblicke  LFx_Ueberblick_V26-1.html  (ES · PT · RU · TI)  und  LFx_Ueberblick_V26-2.html  (VI · AR · TR)
   für alle Lernfelder außer LF 4 (LF 4 hat eine handgebaute Fassung, die nur das Zusatzskript bekommt).
   Vorlage für Leiste, Musik, Handy-Ansicht: LF4_Ueberblick_V26-1.html (Stand vor dem Zusatzskript).
   Daten: uebersicht_daten.js (Module + Übersetzungen) und uebersicht_tr.js (Türkisch).
   Aufruf:  python3 tools/ueberblick/build.py            (Repo-Ordner)  """
import json, re, html, os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
os.chdir(ROOT)
raw = open('uebersicht_daten.js', encoding='utf-8').read()
U = json.loads(raw[raw.index('=') + 1:].strip().rstrip(';'))
r = open('uebersicht_tr.js', encoding='utf-8').read()
TRK = json.loads(r[r.index('window.UEB_TR=') + len('window.UEB_TR='):].strip().rstrip(';'))['tr']
UL = U['langs']  # vi ar uk ti pt es ru

def tr_of(text, code):
    if code == 'tr': return TRK.get(text) or text
    return U['tr'].get(text, [None] * 7)[UL.index(code)] or text

# Oberflächentexte je Sprache
UI = {
 'ueb':  {'es': 'Resumen', 'pt': 'Resumo', 'ru': 'Обзор', 'ti': 'ሓፈሻዊ ርድኢት', 'vi': 'Tổng quan', 'ar': 'نظرة عامة', 'tr': 'Genel bakış'},
 'lf':   {'es': 'Campo de aprendizaje', 'pt': 'Campo de aprendizagem', 'ru': 'Учебное поле', 'ti': 'ትምህርታዊ ዓውዲ', 'vi': 'Lĩnh vực học tập', 'ar': 'مجال التعلم', 'tr': 'Öğrenme alanı'},
 'modul': {'es': 'Módulo', 'pt': 'Módulo', 'ru': 'Модуль', 'ti': 'ሞጁል', 'vi': 'Mô-đun', 'ar': 'الوحدة', 'tr': 'Modül'},
 'module': {'es': 'Módulos', 'pt': 'Módulos', 'ru': 'Модули', 'ti': 'ሞጁላት', 'vi': 'Mô-đun', 'ar': 'وحدات', 'tr': 'Modül'},
 'o_h':  {'es': 'Todos los módulos de un vistazo', 'pt': 'Todos os módulos num relance', 'ru': 'Все модули – обзор', 'ti': 'ኩሎም ሞጁላት ብሓጺሩ', 'vi': 'Tất cả mô-đun trong một cái nhìn', 'ar': 'جميع الوحدات في لمحة', 'tr': 'Tüm modüller bir bakışta'},
 'o_qr': {'es': 'Escanea el código QR: allí puedes elegir tu idioma.', 'pt': 'Leia o código QR – lá você pode escolher o idioma.', 'ru': 'Отсканируй QR-код – там можно выбрать язык.', 'ti': 'QR-ኮድ ስካን ግበር – ኣብኡ ቋንቋኻ ክትመርጽ ትኽእል።', 'vi': 'Quét mã QR – ở đó bạn có thể chọn ngôn ngữ.', 'ar': 'امسح رمز QR – هناك يمكنك اختيار لغتك.', 'tr': 'QR kodunu tara – orada dilini seçebilirsin.'},
}
LANGNAME = {'es': '🇪🇸 Español', 'pt': '🇵🇹 Português', 'ru': '🇷🇺 Русский', 'ti': '🇪🇷 ትግርኛ', 'vi': '🇻🇳 Tiếng Việt', 'ar': '🇸🇦 العربية', 'tr': '🇹🇷 Türkçe'}
KLASSEN = {'V26/1': ['es', 'pt', 'ru', 'ti'], 'V26/2': ['vi', 'ar', 'tr']}

tpl = open('LF4_Ueberblick_V26-1.html', encoding='utf-8').read()
if 'ueberblick_zusatz.js' in tpl:
    sys.exit('Vorlage ist schon gepatcht – bitte zuerst die generierten Dateien bauen (git stash / Reihenfolge).')
a = tpl.index('const TR='); b = tpl.index('/* ---------- Player ---------- */')
head, player = tpl[:a], tpl[b:]

# generischer Teil: TR/LANGS/L/card/build
GEN = r'''const TR=__TR__;
const LANGS=__LANGS__; // [{c,n,i}]
const KLASSE='__KLASSE__';
const FILE='__FILE__';
const LI={de:0};LANGS.forEach(l=>LI[l.c]=l.i);
let lang='de';
const ST={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const L=(k,suf='')=>{const e=TR[k];let h='<span class="de">'+e[0]+suf+'</span>';
  if(lang!=='de')h+='<span class="tr"'+(lang==='ar'?' dir="rtl"':'')+'>'+e[LI[lang]]+suf+'</span>';return h;};
const MODS=__MODS__;
const ICON='__ICON__';
function card(i,nr,tt){return `<div class="card" style="animation-delay:${.15+i*.3}s"><div class="nr" style="font-size:2.4em">${nr}</div><div class="tt" style="font-size:2.3em">${tt}</div></div>`;}
function build(){
 const S=[];
 const n=MODS.length;
 S.push({d:12,h:`
<div style="flex:1;display:flex;align-items:center;gap:4%">
 <div style="flex:1.4">
  <span class="tag">${L('ueb')} · ${KLASSE}</span>
  <h1 style="font-size:4.6em">${L('lf',' __NR__')}</h1>
  <h2 style="margin-top:.5em">${L('name')}</h2>
  <p class="sub" style="font-size:1.7em">${L('desc')}</p>
  <p class="sub" style="font-size:1.8em;color:#ffb703">${n} ${lang==='de'?'Module':TR.module[LI[lang]]}</p>
 </div>
 <div style="flex:.7;text-align:center;font-size:12em;line-height:1">${ICON}</div>
</div>`});
 const per=6;
 for(let p=0;p<n;p+=per){
  const part=MODS.slice(p,p+per);
  S.push({d:18,h:`<span class="tag">${L('lf',' __NR__')} · ${L('modul',' '+part[0].n+(part.length>1?'–'+part[part.length-1].n:''))}</span>
<div class="grid" style="grid-template-columns:repeat(${part.length>4?3:2},1fr);align-content:start;margin-top:.4em">
 ${part.map((m,i)=>card(i,L('modul',' '+m.n),L('t'+m.n))).join('')}
</div>`});
 }
 const big=n>12;
 const ov=m=>`<div class="ov"><div class="t" style="font-size:${big?'1.05':'1.25'}em"><b>M${m.n}</b>${L('t'+m.n)}</div></div>`;
 S.push({d:0,last:true,h:`<div style="display:flex;align-items:baseline;gap:.6em;margin-bottom:.4em"><h2 style="margin:0;font-size:2.8em">${L('o_h')}</h2><span class="tag" style="margin:0">${KLASSE}</span></div>
<div class="row" style="align-items:flex-start;gap:2.5%">
 <div style="flex:2.3"><div class="ovgrid">${MODS.map(ov).join('')}</div></div>
 <div class="qrbox" style="flex:.75;font-size:1.25em">${window.UB_QR?UB_QR(UB_URL(FILE)):''}${L('o_qr')}<small>${window.UB_URL?UB_URL(FILE):''}</small></div>
</div>`});
 return S;
}

'''

def deck(lf_group, klasse):
    codes = KLASSEN[klasse]
    langs = [{'c': c, 'n': LANGNAME[c], 'i': k + 1} for k, c in enumerate(codes)]
    nr = lf_group['id'][2:]
    mods = [m for s in lf_group['sections'] for m in s['modules']]
    mn = []
    TRd = {}
    def put(key, de):
        TRd[key] = [html.escape(de, quote=False)] + [html.escape(tr_of(de, c), quote=False) for c in codes]
    put('name', lf_group['name']); put('desc', lf_group['desc'])
    for m in mods:
        k = int(re.sub(r'\D', '', m['id']))
        mn.append({'n': k}); put('t%d' % k, m['title'])
    for key, d in UI.items():
        TRd[key] = [{'ueb': 'Überblick', 'lf': 'Lernfeld', 'modul': 'Modul', 'module': 'Module', 'o_h': 'Alle Module im Überblick', 'o_qr': 'QR-Code scannen – dort kannst du die Sprache einstellen.'}[key]] + [d[c] for c in codes]
    fname = 'LF%s_Ueberblick_%s.html' % (nr, klasse.replace('/', '-'))
    g = (GEN.replace('__TR__', json.dumps(TRd, ensure_ascii=False)).replace('__LANGS__', json.dumps(langs, ensure_ascii=False))
         .replace('__KLASSE__', klasse).replace('__FILE__', fname).replace('__MODS__', json.dumps(mn)).replace('__ICON__', lf_group['icon']).replace('__NR__', nr))
    out = head + g + player.replace('lf4ueb', 'lf%sueb' % nr)
    name = lf_group['name']
    out = out.replace('<title>Lernfeld 4 – Waren präsentieren · Überblick V26/1</title>', '<title>Lernfeld %s – %s · Überblick %s</title>' % (nr, html.escape(name, quote=False), klasse))
    out = re.sub(r'<div style="font-size:8em">🛍️</div>\s*<h1>Lernfeld 4<br>Waren präsentieren</h1>\s*<p>Überblick V26/1',
                 '<div style="font-size:8em">%s</div>\n    <h1>Lernfeld %s<br>%s</h1>\n    <p>Überblick %s' % (lf_group['icon'], nr, html.escape(name, quote=False), klasse), out)
    assert 'Waren präsentieren' not in out.replace('Waren präsentieren' if nr == '4' else '§§', ''), 'LF4-Reste in ' + fname
    # Zusatzskript einbinden
    out = out.replace('<script>\nconst TR=', '<script src="uebersicht_qr.js"></script>\n<script src="ueberblick_zusatz.js"></script>\n<script>\nconst TR=', 1)
    assert 'ueberblick_zusatz.js' in out
    open(fname, 'w', encoding='utf-8').write(out)
    return fname, nr, len(mods)

res = []
for g in U['groups']:
    if re.fullmatch(r'LF\d+', g['id']) and g['id'] != 'LF4':
        for k in KLASSEN:
            res.append(deck(g, k))
print(len(res), 'Dateien:', [r[0] for r in res])
