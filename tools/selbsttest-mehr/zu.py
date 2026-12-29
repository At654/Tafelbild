# Zeilen "Nummer¦Spr1¦Spr2…" (stdin) als tm/<name>.<sprache>.json speichern.
#   python3 zu.py <offen.json> <name> <vi,ar,…>
import json,sys,os
de=[e[0] for e in json.load(open(sys.argv[1]))];L=sys.argv[3].split(',');o={l:{} for l in L}
for line in sys.stdin.read().split('\n'):
    if not line.strip():continue
    p=line.split('¦');i=int(p[0])
    assert len(p)==len(L)+1,line
    for l,t in zip(L,p[1:]):o[l][de[i]]=t.replace('\\n','\n')
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tm')
for l in L:json.dump(o[l],open(f'{d}/{sys.argv[2]}.{l}.json','w'),ensure_ascii=False,indent=0)
print(len(o[L[0]]))
