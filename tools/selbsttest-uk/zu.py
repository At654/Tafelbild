# Übersetzungen "Nummer|Text" (stdin) zur Liste der deutschen Texte zuordnen und als tm/<name>.json speichern.
import json,sys,os
de=json.load(open(sys.argv[1]));o={}
for line in sys.stdin.read().split('\n'):
    if not line.strip():continue
    i,t=line.split('|',1);o[de[int(i)]]=t.replace('\\n','\n')
json.dump(o,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tm',sys.argv[2]+'.json'),'w'),ensure_ascii=False,indent=0)
print(len(o))
