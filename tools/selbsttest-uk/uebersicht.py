# Trägt "uk" in uebersicht_daten.js ein für die angegebenen Selbsttest-Dateien.
import re,sys
s=open('uebersicht_daten.js').read();n=0
def fix(m):
    global n
    o=m.group(0)
    if '"uk"' in o: return o
    n+=1
    o=re.sub(r'("lang":\[[^\]]*)\]',r'\1,"uk"]',o)
    return re.sub(r'(\("?[^()]*RU)\)',r'\1 · UK)',o)
for f in sys.argv[1:]:
    s=re.sub(r'\{[^{}]*"u":"'+re.escape(f)+r'"[^{}]*\}',fix,s)
open('uebersicht_daten.js','w').write(s);print(n,'Einträge')
