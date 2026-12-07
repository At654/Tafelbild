"""Kompakte Autorenhilfe für KLA-Lern-Apps.
Jeder übersetzbare Text = ein String mit 8 Teilen, getrennt durch '|':
de | uk | ru | es | pt | tr | ar | vi
"""
LANGS=['de','uk','ru','es','pt','tr','ar','vi']
APPS=[]
def t(s):
    p=[x.strip() for x in s.split('|')]
    if len(p)!=8: raise ValueError(f'{len(p)} Teile statt 8: {s[:90]}')
    return dict(zip(LANGS,[x.replace('\\n','\n') for x in p]))
def I(emoji,text): return {'typ':'info','bild':emoji,'text':t(text)}
def Pr(frage,opts,richtig,erkl): return {'frage':t(frage),'optionen':[t(o) for o in opts],'richtig':richtig,'erklaerung':t(erkl)}
def S(frage,ecken,karten,profi=None):
    a={'typ':'sortier','frage':t(frage),'ecken':[{'id':i,'name':t(n)} for i,n in ecken],
       'karten':[{'emoji':e,'ziel':z,'text':t(x)} for z,e,x in karten]}
    if profi:a['profi']=profi
    return a
def P(frage,paare,profi=None):
    a={'typ':'paare','frage':t(frage),'paare':[{'a':t(x),'b':t(y)} for x,y in paare]}
    if profi:a['profi']=profi
    return a
def F(frage,emoji,aussagen,profi=None):
    L=[]
    for x in aussagen:
        d={'falsch':x[0],'text':t(x[1])}
        if len(x)>2:d['warum']=t(x[2])
        L.append(d)
    a={'typ':'fehler','frage':t(frage),'bild':emoji,'aussagen':L}
    if profi:a['profi']=profi
    return a
def R(frage,schritte,warum,profi=None):
    a={'typ':'reihenfolge','frage':t(frage),'schritte':[{'text':t(s)} for s in schritte],'warum':t(warum)}
    if profi:a['profi']=profi
    return a
def L(frage,satz,loes,abl,warum=None):
    a={'typ':'luecke','frage':t(frage),'satz':t(satz),'loesungen':[{'de':w} for w in loes],'ablenker':[{'de':w} for w in abl]}
    if warum:a['warum']=t(warum)
    return a
def B(frage,szene,punkte,warum=None,profi=None):
    """Zuordnung auf Bild: punkte = [(x,y,'Beschriftung|…'), …] auf 400×260 (siehe SZENE in index.html)"""
    a={'typ':'bild','frage':t(frage),'szene':szene,'punkte':[{'x':x,'y':y,'text':t(s)} for x,y,s in punkte]}
    if warum:a['warum']=t(warum)
    if profi:a['profi']=profi
    return a
def ADD(id,*aufgaben):
    """hängt Aufgaben hinten an eine vorhandene App an (Nummern der alten Aufgaben bleiben gleich)"""
    for a in APPS:
        if a['id']==id: a['aufgaben'].extend(aufgaben); return
    raise KeyError(id)
def Q(frage,opts,richtig,erkl,profi=None):
    a={'typ':'quiz','frage':t(frage),'optionen':[t(o) for o in opts],'richtig':richtig,'erklaerung':t(erkl)}
    if profi:a['profi']=profi
    return a
def App(id,titel,lf,modul,merk,aufgaben,datei=None):
    APPS.append({'id':id,'titel':{'de':titel},'lf':lf,'modul':modul,'sprachen':LANGS[:],'profi':True,
                 'merksatz':t(merk),'aufgaben':aufgaben,'__datei':datei})
FF='Zwei Sätze sind falsch. Finde sie.|Два речення хибні. Знайди їх.|Два предложения неверны. Найди их.|Dos frases son falsas. Encuéntralas.|Duas frases estão erradas. Encontra-as.|İki cümle yanlış. Bul.|جملتان خاطئتان. جِدهما.|Có hai câu sai. Hãy tìm.'
PZ='Was gehört zusammen?|Що до чого належить?|Что к чему относится?|¿Qué va junto?|O que combina?|Hangisi hangisiyle eşleşir?|ما الذي يتطابق؟|Cái nào đi với cái nào?'
MS='Ergänze den Merksatz.|Доповни правило.|Дополни правило.|Completa la regla.|Completa a regra.|Kuralı tamamla.|أكمل القاعدة.|Hoàn thành câu ghi nhớ.'
BT='Was ist wo? Ordne die Begriffe dem Bild zu.|Що де? Признач поняття до малюнка.|Что где? Соотнеси понятия с картинкой.|¿Qué está dónde? Asigna los términos a la imagen.|O que está onde? Liga os termos à imagem.|Ne nerede? Kavramları resimle eşleştir.|ما مكان كل شيء؟ اربط المفاهيم بالصورة.|Cái gì ở đâu? Gắn các khái niệm vào hình.'
RF='Bring die Schritte in die richtige Reihenfolge.|Розстав кроки в правильному порядку.|Расставь шаги в правильном порядке.|Ordena los pasos.|Ordena os passos.|Adımları doğru sıraya koy.|رتّب الخطوات بالترتيب الصحيح.|Sắp xếp các bước theo đúng thứ tự.'
def N(s): return '|'.join([s]*8)
