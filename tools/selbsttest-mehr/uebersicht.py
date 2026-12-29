# Setzt in uebersicht_daten.js "lang" und das Sprachkürzel-Label passend zu var LK der Selbsttest-Dateien.
#   python3 tools/selbsttest-mehr/uebersicht.py <Datei...>
import re,sys,json,os
ORD=['vi','ar','tr','uk','es','pt','ru']
s=open('uebersicht_daten.js').read();n=0
for f in sys.argv[1:]:
    t=open(f).read();m=re.search(r'var LK=(\[[^\]]*\])',t)
    u=re.search(r'window\.ST_UEB=\{"L":(\[[^\]]*\])',t)
    lk=json.loads(m.group(1)) if m else re.findall(r'class="sp" data-l="(\w+)"',t)
    if u: lk=json.loads(u.group(1))+(['es'] if os.path.exists(f[:-5]+'_ES.html') else [])
    n_=re.search(r'class="sprachwahl"[^>]*>(.*?)</nav>',t)
    if n_: lk=re.findall(r'data-l="(\w+)"',n_.group(1))
    L=[l for l in ORD if l in lk]
    def fix(m):
        global n;n+=1
        o=re.sub(r'"lang":\[[^\]]*\]','"lang":'+json.dumps(L,separators=(',',':')),m.group(0))
        K='(DE · '+' · '.join(l.upper() for l in L)+')'
        if '(DE' not in o: return re.sub(r'("label":"[^"]*)"',lambda x:x.group(1)+' '+K+'"',o)
        return re.sub(r'\(DE( · [A-Z]{2})+\)',K,o)
    s=re.sub(r'\{[^{}]*"u":"'+re.escape(f)+r'"[^{}]*\}',fix,s)
open('uebersicht_daten.js','w').write(s);print(n,'Einträge')
