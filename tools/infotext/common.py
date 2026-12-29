import re,json,glob,os,html
HIER=os.path.dirname(os.path.abspath(__file__))
TODO=os.path.join(os.environ.get('TMPDIR','/tmp'),'infotext_todo.json')
LANGS=['uk','ru','pt','vi','es','ar','tr']
ENDE=r'^\s*(Aufgabe|Station|Selbstcheck|Exit|Teil|✏️|Jetzt|Übung)'

def load_tm():
    tm={}
    for f in sorted(glob.glob(os.path.join(HIER,'tm','*.json'))):
        for de,v in json.load(open(f,encoding='utf-8')).items(): tm.setdefault(de,{}).update(v)
    return tm

def read_tr(s):
    """TR-Objekt {schlüssel: [..]} und seine Position im Quelltext."""
    i=re.search(r'var TR ?= ?',s).end()
    obj,end=json.JSONDecoder().raw_decode(s,i)
    return obj,i,end

def order(s):
    """Reihenfolge der Sprachen in den TR-Arrays, aus der Funktion text()."""
    lo=re.search(r'var LORDER = (\[[^\]]*\])',s)
    if lo: return {l:i for i,l in enumerate(json.loads(lo.group(1)))}
    m=re.search(r'function text\(k\)\{.*',s).group(0)
    if 'IDX' in m: return json.loads(re.search(r'var IDX = (\{.*?\});',s).group(1))
    found=re.findall(r'lang===?"(\w+)" \? t\[(\d)\]',m)
    d={l:int(n) for l,n in found}
    rest=re.search(r':\s*t\[(\d)\]\)',m)
    buttons=re.findall(r'data-setlang="(\w+)"',s)
    if rest:
        for b in buttons:
            if b not in d: d[b]=int(rest.group(1))
    if not d:
        obj=re.search(r'\{((?:\w+:\d,? ?)+)\}',m)
        d={l:int(n) for l,n in re.findall(r'(\w+):(\d)',obj.group(1))}
    return d

def info_keys(s):
    """data-k der Elemente im Abschnitt „Zum Nachlesen“ mit deutschem Text."""
    body=s[s.index('<body'):]
    start=None
    heads=list(re.finditer(r'<h([1-4])[^>]*>(.*?)</h\1>',body,re.S))
    for n,h in enumerate(heads):
        if 'Zum Nachlesen' in h.group(2):
            start=h.start(); stop=len(body)
            for x in heads[n+1:]:
                if re.match(ENDE,html.unescape(re.sub('<[^>]+>','',x.group(2)))): stop=x.start(); break
            break
    if start is None: return []
    part=body[start:stop].split('<script')[0]
    out=[]
    for m in re.finditer(r'<(\w+)[^>]*\bdata-k="([^"]+)"[^>]*>(.*?)</\1>',part,re.S):
        de=html.unescape(re.sub('<[^>]+>','',m.group(3))).strip()
        if de: out.append((m.group(2),de))
    return out

def segments(f):
    s=open(f,encoding='utf-8').read()
    tr,_,_=read_tr(s); o=order(s)
    for k,de in info_keys(s):
        v=tr.get(k,[])
        have=[l for l,i in o.items() if i<len(v) and v[i]]
        yield k,de,have
