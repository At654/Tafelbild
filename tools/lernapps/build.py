import json,glob,os,sys,importlib.util,re
sys.path.insert(0,os.path.dirname(__file__))
import la
ROOT='materials/nützliches/KLA-Lern-Apps/'
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__),'src_*.py'))):
    spec=importlib.util.spec_from_file_location(os.path.basename(f)[:-3],f);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
fotos=json.load(open(os.path.join(os.path.dirname(__file__),'fotos.json')))
names=[]
for a in la.APPS:
    datei=a.pop('__datei') or a['id'].upper().replace('-','_')
    if a['id'] in fotos: a['foto']=fotos[a['id']]
    # check
    for x in a['aufgaben']:
        if x['typ']=='luecke':
            n=len(re.findall(r'\{\d+\}',x['satz']['de']));assert n==len(x['loesungen']),a['id']
        if x['typ']=='bild':
            assert x['szene'] and 2<=len(x['punkte'])<=10,a['id']
            for q in x['punkte']: assert 0<=q['x']<=400 and 0<=q['y']<=260,a['id']
        if x['typ']=='quiz':
            r=x['richtig'] if isinstance(x['richtig'],list) else [x['richtig']]
            assert max(r)<len(x['optionen']),a['id']
    json.dump(a,open(ROOT+'Apps/'+datei+'.json','w'),ensure_ascii=False,separators=(',',':'))
    names.append(datei)
print(len(la.APPS),'Apps gebaut;',sum(1 for a in la.APPS if 'foto' in a),'mit Foto')
ORD=['1','2','3','4','5','6','7','8','9','10','WiSo 1','WiSo 2','WPF Methoden','WPF Grafiken','WPF Rechenfit','WPF Bonus LF X']
alle=[]
for f in glob.glob(ROOT+'Apps/*.json'):
    if f.endswith('katalog.json'):continue
    d=json.load(open(f));lf=str(d.get('lf'));m=str(d.get('modul'))
    mn=int(re.sub(r'\D','',m) or 0)+(100 if m.startswith('C') else 0)
    alle.append(((ORD.index(lf) if lf in ORD else 99),mn,'Apps/'+os.path.basename(f)))
alle.sort()
open(ROOT+'Apps/katalog.json','w').write('{"apps":[\n'+',\n'.join(' {"datei":%s}'%json.dumps(x[2],ensure_ascii=False) for x in alle)+'\n]}\n')
print(len(alle),'im Katalog')
