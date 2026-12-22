#!/usr/bin/env python3
"""Seiten mit eigenem Aufbau an punkte_konto.js anschließen (je Datei einzeln, idempotent)."""
import pathlib, re, sys
from anschliessen import ROOT, JOIN, tag

P = {}   # Datei -> [(alt, neu), ...]; "neu" darf "ALT" enthalten (Stelle bleibt stehen)

def u(id_, wert):
    return 'window.PKK&&PKK.urteil(%s,%s);' % (id_, wert)

QUIZ_M9 = ('const sol=q.sol,ok=sel===sol;\n', 'ALT' + u("'q'+q.id", 'ok?1:0') + '\n')
STUFEN = ('else{const pos=S.rk?S.rk.indexOf(me.pid)+1:0,tp=S.tr?S.tr.indexOf(m[1])+1:0;\n',
    'ALT' + 'STAIR.forEach((x,i)=>{' + u("'s2-'+i", 'me.as[2][i]==="012"?1:0') + '});'
    'CHAIN.forEach((x,i)=>{const a=me.as[3][i]||"";' + u("'s3v-'+i", 'a[0]==="0"?1:0') + u("'s3n-'+i", 'a[1]==="0"?1:0') + '});'
    'SORT.forEach((x,i)=>{' + u("'s6-'+i", 'me.as[6][i]!==undefined&&+me.as[6][i]===x.k?1:0') + '});window.PKK&&PKK.fertig();\n')
P['LF2_M_9_Story_Kaufhaus_Kranich.html'] = [QUIZ_M9, STUFEN]
P['LF4_M_2_Story_Kaufhaus_Kranich.html'] = [QUIZ_M9, STUFEN]
P['LF2_M_12_Story_Kaufhaus_Kranich.html'] = [
    ('{const ok=sel===0;\n', 'ALT' + u("'q'+q.id", 'ok?1:0') + '\n'),
    ('else{const pos=S.rk?S.rk.indexOf(me.pid)+1:0,tp=S.tr?S.tr.indexOf(m[1])+1:0;\n',
     'ALT[2,3,6].forEach(p=>PICK[p].items.forEach((x,i)=>{' + u("p+'-'+i", 'me.as[p][i]!==undefined&&+me.as[p][i]===x.k?1:0') + '}));window.PKK&&PKK.fertig();\n')]
P['LF2_M_6_Fragen-Sortierer.html'] = [
    ('ok=sel===v.sol;\n', 'ALTif(!mineQ)' + u("'v'+v.i", 'ok?1:0') + '\n'),
    ('const pos=S.rk?S.rk.indexOf(me.pid)+1:0;\n',
     'ALTCARDS.forEach((c,i)=>{' + u("'c'+i", 'me.a[i]!==undefined&&+me.a[i]===c.k?1:0') + '});window.PKK&&PKK.fertig();\n')]
P['LF3_Blitzkasse_Live.html'] = [
    ('const sc=(S.sc&&S.sc[me.pid])||[0,"–",0,-1],ok=sc[3],sol=S.sol?(me.pro?S.sol.p:S.sol.b):null;\n',
     'ALT    ' + u("'q'+S.q", 'ok===1?1:ok===2?0.5:0') + '\n'),
    ('P.innerHTML=top()+`<h2>Feierabend!</h2>', 'window.PKK&&PKK.fertig();ALT')]
P['WiSo1_M_6_Nacht-Schicht_live.html'] = [
    ('if(A!=null){ok=scoreOf(qi,A,0,false,false).ok;}\n    const g=sc?sc[2]:0;\n', 'ALT    ' + u("'q'+qi", 'ok?1:g>0?0.5:0') + '\n'),
    ('if(S.m==="start"){', 'if(S.m==="win")window.PKK&&PKK.fertig();\n    ALT')]
P['LF3_M_1-2_Kassen-Quiz_live.html'] = [
    ('const res=a==null?', u("'q'+ST.qi", 'ok?1:0') + 'ALT'),
    ('if(ST.ph==="end"){const r=rankOf();', 'ALTwindow.PKK&&PKK.fertig();')]

for f in ('LF4_M_10_Haendler-Spiel_Grundpreis.html', 'Fachlager_Mathe_Dreisatz_Haendler-Spiel.html'):
    P[f] = [('const mine=st.result.scores && st.result.scores[name];\n',
             'ALT    window.PKK&&PKK.urteil("r"+st.roundNo,mine&&mine.correct?1:0);\n'),
            ("} else if(st.phase==='ende'){\n", 'ALT      window.PKK&&PKK.fertig();\n')]

for f in ('LF1_M_12_index.html', 'LF1_M_12_Einstieg_live_uebersetzt.html'):
    P[f] = [('\'<div class="note \'+(mine===Q.a?"ok":"bad")', '(window.PKK&&PKK.urteil(Q.q,mine===Q.a?1:0),\'<div class="note \')+(mine===Q.a?"ok":"bad")'),
            ('const r=myRes();\n      m.innerHTML=\'<div class="kicker">Finale</div>\'', 'window.PKK&&PKK.fertig();ALT')]
ALLE = {'LF1_M_12_index.html', 'LF1_M_12_Einstieg_live_uebersetzt.html'}   # Stelle kommt mehrfach vor

P['materials/nützliches/KLA-Quiz-Arena/index.html'] = [
    ('const q=curQ(),i=curQi();\n    if(S.pa&&!self())',
     'if(window.PKK&&M.fb&&M.fb.ok!=null)PKK.urteil(M.fb.q,M.fb.ok===1?1:M.fb.ok===2?0.5:0);\n    if(window.PKK&&(S.ph==="end"||M.ss==="done"))PKK.fertig();\n    ALT')]
P['WiSo1_M_1_index.html'] = [
    ('const right=my&&my.c===it.exp;\n', 'ALT        window.PKK&&PKK.urteil(ph+"-"+i,right?1:0);\n'),
    ('const ph=st.phase;\n', 'ALT    if(ph==="score")window.PKK&&PKK.fertig();\n')]

P['LF2_Stopp-Szene.html'] = [
    ('if(!tried){tried=true;if(i===0)score++;}', 'ALTwindow.PKK&&PKK.urteil("s"+m,i===0?1:0);'),
    ("if(view==='menu'){\n", 'ALT    if(window.PKK&&PKK.anzahl()>=Object.keys(DIA).length)PKK.fertig();\n')]
P['LF2_Satzbaukasten.html'] = [
    ("state=built.map(p=>p.t).join(' ')===answer()?'ok':'no';", "ALTwindow.PKK&&PKK.urteil('s'+m,state==='ok'&&!hints?1:0);"),
    ('if(m===null){\n', 'ALT    if(window.PKK&&PKK.anzahl()>=Object.keys(DIA).length)PKK.fertig();\n')]
P['LF2_QR-Rallye.html'] = [
    ("onclick:e=>{if(i!==q.r){", "onclick:e=>{window.PKK&&PKK.urteil('st'+nr,i===q.r?1:0);if(i!==q.r){"),
    ('if(count===ST.length){', 'ALTwindow.PKK&&PKK.fertig();')]

def anwenden(f, paare):
    p = ROOT / f
    s = p.read_text(encoding='utf-8')
    if any(k in s for k in ('PKK.urteil', 'PKK.fertig', 'PKK.zeige', 'PKK.melde')):
        return True
    for alt, neu in paare:
        if s.count(alt) != 1 and not (f in ALLE and 'note' in alt and s.count(alt)):
            print('FEHLT', f, repr(alt[:70]), s.count(alt))
            return False
        s = s.replace(alt, neu.replace('ALT', alt))
    s = JOIN.sub(lambda x: x.group(1) + x.group(3) + '+(window.PKK?PKK.q():' + x.group(2) * 2 + ')', s)
    if 'punkte_konto.js' not in s:
        s = re.sub(r'(<meta charset=[^>]*>|<head[^>]*>)', lambda x: x.group(1) + '\n' + (tag(f).replace(' data-pkk-live', '') if f.startswith(('LF2_Stopp', 'LF2_Satz', 'LF2_QR')) else tag(f)), s, count=1)
    p.write_text(s, encoding='utf-8')
    return True

if __name__ == '__main__':
    n = sum(anwenden(f, v) for f, v in P.items())
    print(n, 'von', len(P), 'angeschlossen')
