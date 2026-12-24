"""Zeigt die noch nicht übersetzten Infotext-Sätze („Zum Nachlesen“) der genannten Blätter, nummeriert.
Aufruf: python3 tools/infotext/liste.py DATEI.html ...   (schreibt außerdem /tmp-Liste für einbauen.py)"""
import sys,re,json,glob,os,html
from common import *
tm=load_tm(); todo=[]
for f in sys.argv[1:]:
    for k,de,have in segments(f):
        need=[l for l in LANGS if l not in have and l not in tm.get(de,{})]
        if need and de not in todo: todo.append(de)
json.dump(todo,open(TODO,'w'),ensure_ascii=False)
for i,d in enumerate(todo): print(f'{i}|{d}')
