import json,glob,sys,re
# usage: digest.py "LF2 Modul 6 " -> compact German Q/A list from Quiz-Arena
Q='materials/nützliches/KLA-Quiz-Arena/Quizze/'
pat=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 14
for f in sorted(glob.glob(Q+pat+'*.json')):
    d=json.load(open(f)); print('##',f.split('/')[-1][:60])
    k=0
    for q in d['qs']:
        de=lambda o:(o or {}).get('de','') if isinstance(o,dict) else str(o)
        t=q['ty']
        if t=='info':continue
        if t=='mc': s=de(q['q'])+' => '+' / '.join(de(o['t']) for o in q['o'] if o.get('ok'))
        elif t=='match': s='PAARE: '+'; '.join(de(p['l'])+'='+de(p['r']) for p in q['pr'])
        elif t=='tf': s=de(q['q'])+' => '+str(q.get('ok'))
        elif t=='num': s=de(q['q'])+' => '+str(q.get('ans'))
        else: s=de(q['q'])
        print('-',s[:230]); k+=1
        if k>=n:break
