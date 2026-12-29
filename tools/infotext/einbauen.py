"""Liest neue Übersetzungen (Zeilen „nr¦Sprache1¦Sprache2…“, erste Zeile „#uk ru pt es“) zur Liste von liste.py,
legt sie in tm/<paket>.json ab und baut alle vorhandenen Übersetzungen in die Blätter ein.
Aufruf: python3 tools/infotext/einbauen.py PAKET EINGABE.txt DATEI.html ..."""
import sys,json,re,os
from common import *
NAMEN={'ar':'العربية','vi':'Tiếng Việt','tr':'Türkçe','es':'Español','pt':'Português','ru':'Русский','uk':'Українська'}

def lesen(paket,eingabe):
    todo=json.load(open(TODO)); neu={}; langs=None
    for z in open(eingabe,encoding='utf-8').read().split('\n'):
        if not z.strip(): continue
        if z.startswith('#'): langs=z[1:].split(); continue
        t=z.split('¦'); assert len(t)==len(langs)+1,('Feldzahl',z)
        neu[todo[int(t[0])]]={l:x.strip() for l,x in zip(langs,t[1:])}
    fehlt=[i for i,d in enumerate(todo) if d not in neu]
    assert not fehlt,('nicht übersetzt',fehlt)
    pfad=os.path.join(HIER,'tm',paket+'.json')
    alt=json.load(open(pfad,encoding='utf-8')) if os.path.exists(pfad) else {}
    for d,v in neu.items(): alt.setdefault(d,{}).update(v)
    json.dump(alt,open(pfad,'w',encoding='utf-8'),ensure_ascii=False,indent=0)

def bauen(f,tm):
    s=open(f,encoding='utf-8').read()
    tr,a,b=read_tr(s); o=order(s)
    reihe=[l for l,_ in sorted(o.items(),key=lambda x:x[1])]
    infos=info_keys(s)
    for l in LANGS:
        if l not in reihe and any(l in tm.get(de,{}) for _,de in infos): reihe.append(l)
    for k,de in infos:
        v=tr.setdefault(k,[])
        v+=['']*(len(reihe)-len(v))
        for l,t in tm.get(de,{}).items():
            if l in reihe and not v[reihe.index(l)]: v[reihe.index(l)]=t
    s=s[:a]+json.dumps(tr,ensure_ascii=False)+s[b:]
    lj=json.dumps(reihe)
    lnames='{'+', '.join(f'{l}:{json.dumps(NAMEN[l],ensure_ascii=False)}' for l in reihe)+'}'
    s,n=re.subn(r'var LANGNAME = \{[^}]*\};(?: var LORDER = \[[^\]]*\];)?',lambda m:f'var LANGNAME = {lnames}; var LORDER = {lj};',s); assert n==1,(f,'LANGNAME')
    s,n=re.subn(r'function text\(k\)\{.*',lambda m:'function text(k){ var t = TR[k]; return t ? (t[LORDER.indexOf(lang)] || "") : ""; }',s); assert n==1,(f,'text')
    s=s.replace('if (mode==="inline") s.setAttribute("data-cur", text(s.getAttribute("data-k"))); else','if (mode==="inline" && text(s.getAttribute("data-k"))) s.setAttribute("data-cur", text(s.getAttribute("data-k"))); else')
    s=s.replace('var t = text(el.getAttribute("data-k"));\n','var t = text(el.getAttribute("data-k"));\n    if (!t){ hide(); return; }\n') if 'if (!t){ hide(); return; }' not in s else s
    s=re.sub(r'if \(s\.lang===[^)]*\) lang=s\.lang;','if (LORDER.indexOf(s.lang)>=0) lang=s.lang;',s)
    assert 'LORDER.indexOf(s.lang)' in s,(f,'restore')
    # Sprachknöpfe
    da=re.findall(r'data-setlang="(\w+)"',s)
    neu=''.join(f'\n      <button type="button" data-setlang="{l}" lang="{l}" aria-pressed="false">{NAMEN[l]}</button>' for l in reihe if l not in da)
    if neu:
        i=s.rindex('data-setlang="'); i=s.index('</button>',i)+9
        s=s[:i]+neu+s[i:]
    open(f,'w',encoding='utf-8').write(s)

if __name__=='__main__':
    paket,eingabe,*files=sys.argv[1:]
    if eingabe!='-': lesen(paket,eingabe)
    tm=load_tm()
    for f in files: bauen(f,tm)
    rest=sum(1 for f in files for k,de,h in segments(f) for l in LANGS if l not in h)
    print(len(files),'Dateien, offene Stellen:',rest)
