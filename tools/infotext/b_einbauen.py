"""Format B (LF7–LF10): baut die ukrainischen Übersetzungen (tm/*.json) ein, Liste vorher mit b_liste.js.
Aufruf: python3 tools/infotext/b_einbauen.py PAKET EINGABE.txt ('-' = nur einbauen)"""
import sys,json,re,os
from common import *
from einbauen import lesen
paket,eingabe=sys.argv[1:]
if eingabe!='-': lesen(paket,eingabe)
tm=load_tm()
plan=json.load(open(os.path.join(os.path.dirname(TODO),'infotext_plan.json'),encoding='utf-8'))
offen=0
for f,r in plan.items():
    s=open(f,encoding='utf-8').read()
    def teil(name,fn):
        global s
        i=s.index(f'\nconst {name}=')+len(name)+8
        obj,end=json.JSONDecoder().raw_decode(s,i)
        fn(obj); s=s[:i]+json.dumps(obj,ensure_ascii=False)+s[end:]
    def setze(v,pos,de):
        global offen
        t=tm.get(de,{}).get('uk')
        if not t: offen+=1; t=''
        v+=['']*(pos+1-len(v)); v[pos]=t
    teil('TX',lambda o:[setze(o[k],6,de) for k,de in r['tx'].items()])
    teil('GLOSS',lambda o:[setze(o[int(i)],7,de) for i,de in r['gl'].items()])
    if r['wt']: teil('WTX',lambda o:[setze(o[w],6,de) for w,de in r['wt'].items()])
    if 'uk:6' not in s:
        s,n=re.subn(r'(const LI=\{[^}]*ru:5)\}',r'\1,uk:6}',s); assert n==1,(f,'LI')
    if 'data-l="uk"' not in s:
        s,n=re.subn(r'(\n\s*)(<button class="pill" data-l="ru">[^<]*</button>)',lambda m:m.group(1)+m.group(2)+m.group(1)+'<button class="pill" data-l="uk">🇺🇦 Українська</button>',s); assert n==1,(f,'pill')
    open(f,'w',encoding='utf-8').write(s)
print(len(plan),'Dateien, offene Stellen:',offen)
