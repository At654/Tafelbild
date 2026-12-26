# Zeilen "Nummer¦vi¦ar¦tr¦uk¦es¦pt¦ru" (stdin) -> tm/<name>.json   Aufruf: zu.py <offen.json> <name>
import json,sys,os
de=json.load(open(sys.argv[1]));o={}
for line in sys.stdin.read().split('\n'):
    if not line.strip():continue
    p=line.split('¦')
    if len(p)!=8:sys.exit('falsch: '+line[:80])
    o[de[int(p[0])]]=p[1:]
json.dump(o,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tm',sys.argv[2]+'.json'),'w'),ensure_ascii=False,indent=0)
print(len(o))
