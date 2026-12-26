# Setzt in uebersicht_daten.js "lang" und das Sprachkürzel-Label passend zu var LK der Selbsttest-Dateien.
#   python3 tools/selbsttest-mehr/uebersicht.py <Datei...>
import re,sys,json
ORD=['vi','ar','tr','uk','es','pt','ru']
s=open('uebersicht_daten.js').read();n=0
for f in sys.argv[1:]:
    t=open(f).read();m=re.search(r'var LK=(\[[^\]]*\])',t)
    lk=json.loads(m.group(1)) if m else re.findall(r'class="sp" data-l="(\w+)"',t)
    L=[l for l in ORD if l in lk]
    def fix(m):
        global n;n+=1
        o=re.sub(r'"lang":\[[^\]]*\]','"lang":'+json.dumps(L,separators=(',',':')),m.group(0))
        return re.sub(r'\(DE( · [A-Z]{2})+\)','(DE · '+' · '.join(l.upper() for l in L)+')',o)
    s=re.sub(r'\{[^{}]*"u":"'+re.escape(f)+r'"[^{}]*\}',fix,s)
open('uebersicht_daten.js','w').write(s);print(n,'Einträge')
