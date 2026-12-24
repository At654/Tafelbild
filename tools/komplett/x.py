# LFX: alle DATA.SEG-Texte ohne Ukrainisch auflisten (liste) bzw. aus tm_x/*.json einbauen (bauen).
import json,re,sys,glob,os
H=os.path.dirname(os.path.abspath(__file__))
def lade():
    for n in range(1,7):
        f=f'LFX_M_{n}_Arbeitsblatt_online.html';s=open(f,encoding='utf-8').read()
        i=s.index('var DATA=')+9;D,e=json.JSONDecoder().raw_decode(s,i);yield f,s,i,e,D
def tm():
    t={}
    for p in sorted(glob.glob(H+'/tm/x*.json'))+[H+'/../infotext/tm/x_uk.json']:
        for d,v in json.load(open(p,encoding='utf-8')).items():t[d]=v['uk'] if isinstance(v,dict) else v
    return t
def segs(D):
    S=D['SEG'];T=D['T']
    it=S.items() if isinstance(S,dict) else enumerate(S)
    for k,d in it:
        x=T.get(str(k)) if isinstance(T,dict) else (T[int(k)] if int(k)<len(T) else None)
        yield k,(d if isinstance(d,str) else d['de']),x
if sys.argv[1]=='liste':
    t=tm();todo=[]
    for f,s,i,e,D in lade():
        for k,d,x in segs(D):
            if not (x and x.get('uk')) and d not in t and re.search('[A-Za-zÄÖÜäöü]{3}',d) and d not in todo:todo.append(d)
    json.dump(todo,open('/tmp/x_todo.json','w'),ensure_ascii=False);print(len(todo))
else:
    t=tm()
    for f,s,i,e,D in lade():
        neu=offen=0;T=D['T']
        for k,d,x in segs(D):
            if x and x.get('uk'):continue
            if d in t:
                if x is None:
                    x={}
                    if isinstance(T,dict):T[str(k)]=x
                    else:
                        while len(T)<=int(k):T.append(None)
                        T[int(k)]=x
                x['uk']=t[d];neu+=1
            elif re.search('[A-Za-zÄÖÜäöü]{3}',d):offen+=1
        s=s[:i]+json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[e:]
        open(f,'w',encoding='utf-8').write(s);print(f,'neu',neu,'offen',offen)
