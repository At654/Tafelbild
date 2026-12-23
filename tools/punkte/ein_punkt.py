#!/usr/bin/env python3
"""Team-/Brettspiele und Trainer an punkte_konto.js anschließen: mindestens 80 % = 1 Punkt (idempotent)."""
import re, glob
import einzelstuecke as E
from escaperooms import solo
from anschliessen import ROOT

def legespiele():
    n, fehlt = 0, []
    for f in sorted(glob.glob('materials/bastelboegen/*/*.html', root_dir=ROOT)):
        p = ROOT / f
        s = p.read_text(encoding='utf-8')
        if 'S.fehler++' not in s:
            continue
        if 'PKK.tipp' in s:
            n += 1
            continue
        neu, falsch = re.subn(r'\{S\.fehler\+\+;', '{window.PKK&&PKK.tipp(false);S.fehler++;', s)
        neu, richtig = re.subn(r'renderGame\(\);(\s*\}\s*else\s*\{window\.PKK)', r'window.PKK&&PKK.tipp(true);renderGame();\1', neu)
        neu, reset = re.subn(r'\bfehler:0\b', 'fehler:(window.PKK&&(PKK.neu(),PKK.sieg("🎉")),0)', neu)
        if falsch != richtig or reset < 1:
            fehlt.append((f, falsch, richtig, reset))
            continue
        p.write_text(neu, encoding='utf-8')
        solo(f)
        n += 1
    print(n, 'Legespiele angeschlossen; offen:', fehlt)

def t(ok):
    return 'window.PKK&&(PKK.tipp(%s),PKK.serie(10));' % ok

def u(id_, ok):
    return 'window.PKK&&(PKK.urteil(%s,%s),PKK.serie(10));' % (id_, ok)

P = {}   # Datei -> [(alt, neu)]; "ALT" = gefundene Stelle
for f in ('LF1_Klausurtrainer.html', 'LF1_Klausurtrainer_M5-12.html', 'LF1_Klausurtrainer_M8-12.html', 'LF2_Klausurtrainer.html',
          'LF3_Klausurtrainer.html', 'LF4_Klausurtrainer.html', 'LF5_Klausurtrainer.html', 'WiSo1_Klausurtrainer.html'):
    P[f] = [('function mark1(key,ok){', 'ALT' + u('key', 'ok?1:0'))]
P['LF10_Situations-Trainer.html'] = [('var ok=x.o[k][1]===null;', 'ALT' + u("'s'+cur", 'ok?1:0'))]
P['LF5_Werbe-Trainer.html'] = [('function result(ok,text,exam){', 'ALT' + t('ok'))]
P['LF6_Kaufvertrags-Trainer.html'] = [('var alle = okA && okN && okV;\n', 'ALT    if (!cur.done) ' + t('alle') + '\n')]
P['LF8_Zahlen-Trainer.html'] = [('function geschafft(ok,msg){', 'ALT' + t('ok'))]
for f in ('LF6_Beschaffungs-Rechentrainer.html', 'LF9_Kalkulations-Trainer.html'):
    P[f] = [("    versuche++;\n", 'ALT    if (versuche === 1 && !geloest) ' + t('Math.abs(v - cur.loesung) <= cur.tol && tippStufe === 0') + '\n')]
P['LF9_Kalkulations-Trainer.html'] += [
    ("if (!geloest) { st.v++; st.s = 0;", "if (!geloest && !versuche) " + t('false') + " ALT"),
    ("$('dFb').className = 'fb show ' + (p === 5 ? 'ok' : 'hint');", "for (var pk = 0; pk < 5; pk++) " + t('pk < p') + " ALT")]
P['LF7_M_14_LF7_Lagerkennzahlen-Trainer.html'] = [
    ("msg('bad','Bitte eine Zahl eingeben.');return;}\n", 'ALT  if(!a.z){a.z=1;' + t('Math.abs(v-a.r)<tol(a)') + '}\n'),
    ('function weg(){', 'ALTif(!S.a.z){S.a.z=1;' + t('false') + '}')]
P['LF2_Karteikasten.html'] = [('function rate(ok){const c=queue.shift(),b=ok?Math.min(5,box(c)+1):1;', 'ALT' + u("'k'+c.i", 'ok?1:0'))]

def haken(code):
    return 'window.PKK&&PKK.teams(function(){' + code + '});\n'

P['LF1_Modul_4_-_Wett-Quiz.html'] = [
    ('S.teams.forEach((t,k)=>{const e=S.entries[k];\n', 'ALT    t.n=(t.n||0)+1;if(e.ans===q.c)t.r=(t.r||0)+1;\n'),
    ('let S = load() || fresh();', 'ALT\n' + haken('return S.screen==="end"?S.teams.map(t=>({name:t.name,r:t.r||0,n:t.n||0})):null'))]
P['LF2_M_14_Weihnachtsmarkt-Showdown.html'] = [
    (' const ok=oi===0;\n', 'ALT S.teams[active].n=(S.teams[active].n||0)+1;if(ok)S.teams[active].r=(S.teams[active].r||0)+1;\n'),
    ('let S=null; // Spielzustand\n', 'ALT' + haken('return S&&S.phase==="end"?S.teams.map(t=>({name:t.name,r:t.r||0,n:t.n||0})):null'))]
P['WiSo1_WiSo-Activity.html'] = [
    ('const tn=t=>"Team "+TEAMS[t].n', 'window.PKK&&PKK.teams(function(){return T&&T.ph===3?T.tm.map((x,t)=>{const l=T.log.filter(e=>e.team===t);return {name:tn(t),r:l.filter(e=>e.ok).length,n:l.length}}):null});\nALT')]

P['materials/bastelboegen/PRUEF/Lernkartei-Box.html'] = [
    ("ja.onclick=()=>{", 'ALT' + u("'k'+ST.s+':'+S.k", '1')),
    ("$('#nein').onclick=()=>{", 'ALT' + u("'k'+ST.s+':'+S.k", '0'))]
P['LF4_Modul_1_-_Ladenmacher.html'] = [
    ('let S = load() || fresh();', 'ALT\n' + haken('return S.screen==="result"?[{name:"Team",r:S.sortRes.filter(Boolean).length+S.placeRes.filter(Boolean).length,n:S.sortRes.length+S.placeRes.length}]:null'))]

def stuecke():
    n, fehlt = 0, []
    for f, paare in P.items():
        p = ROOT / f
        s = p.read_text(encoding='utf-8')
        if 'PKK.serie' not in s and 'PKK.teams' not in s:
            for alt, neu in paare:
                if s.count(alt) != 1:
                    fehlt.append((f, alt[:60], s.count(alt)))
                    break
                s = s.replace(alt, neu.replace('ALT', alt))
            else:
                p.write_text(s, encoding='utf-8')
        if 'PKK.serie' in s or 'PKK.teams' in s:
            n += 1
            if f.endswith('.html'):
                solo(f)
    print(n, 'von', len(P), 'Trainer/Karteikasten; offen:', fehlt)

if __name__ == '__main__':
    legespiele()
    stuecke()
