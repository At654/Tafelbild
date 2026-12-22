#!/usr/bin/env python3
"""Ältere Einzelspiele an punkte_konto.js anschließen (je Datei, idempotent)."""
import einzelstuecke as E
from escaperooms import solo

def zeige(el, r, n):
    return 'setTimeout(function(){window.PKK&&PKK.zeige(%s,%s,%s)},60);' % (el, r, n)

P = {}
P['LF3_Blitzkasse_-_Kopfrechnen_an_der_Kasse.html'] = [
    ('$("#report").innerHTML=h;', 'ALTwindow.PKK&&PKK.zeige($("#report"),S.log.reduce(function(a,l){return a+(l.ok?(l.partial?0.5:1):0)},0),n);')]
P['LF3_Blitzkasse_-_Kopfrechnen_an_der_Kasse_mehrsprachig.html'] = P['LF3_Blitzkasse_-_Kopfrechnen_an_der_Kasse.html']
P['LF5_Einstieg_-_Werbe-Check.html'] = [('function end(skip){\n', 'ALT if(!skip)' + zeige('app', 'st.hits', '11') + '\n')]
P['LF8_M_4_Einstieg_Jahres-Kassenbon.html'] = [
    ('x;i++;document.querySelectorAll', 'x;window.PKK&&PKK.urteil("z"+i,versuche?0:1);i++;document.querySelectorAll'),
    ('function ende(){\n', 'ALT  window.PKK&&PKK.fertig(ZEILEN.length);\n')]
P['LF8_Abschlussspiel_-_Der_Inventur-Krimi.html'] = [
    ('function falle(t){', 'ALTif(window.PKK&&!/^Wähle/.test(t))PKK.urteil("s"+schritt,0);'),
    ('function weiter(t,next){', 'ALTwindow.PKK&&PKK.urteil("s"+schritt,1);'),
    ('function ende(){schritt=6;', 'function ende(){window.PKK&&(PKK.urteil("s5",1),PKK.fertig(5));schritt=6;')]
for f in ('Fachlager_Prozent_DS5_Escape-Room-1_Lagerleiter.html', 'Fachlager_Prozent_DS8_Escape-Room-2_Inventur-Krimi.html'):
    P[f] = [('if(!isNaN(v)&&Math.abs(v-E.riddles[k].a)<0.006){', "window.PKK&&!isNaN(v)&&PKK.urteil('r'+k,Math.abs(v-E.riddles[k].a)<0.006?1:0);ALT"),
            ('if(st.final){clearInterval(tmr);', 'ALTwindow.PKK&&PKK.fertig(E.riddles.length);')]
P['LF2 Einstiegsspiel - Dein erster Verkauf.html'] = [
    ('function end(){\n', 'ALT  ' + zeige('stage.querySelector(".end")', 'pts()', 'MAX') + '\n')]
for f in ('LF1_M_8_Story_Kaufhaus_Seestern.html', 'LF4_M_2_Story_Das_Raetsel_von_Seestern.html'):
    P[f] = [('function rEnd(m){\n', 'ALT ' + zeige('m', 'score', 'MAX') + '\n')]
P['LF2_Kaufhaus_Kranich_-_Der_letzte_Samstag.html'] = [
    ('function auswertung(){\n', 'ALT  ' + zeige("document.getElementById('app')", 'S.points', 'S.maxPoints') + '\n')]
for f in ('LF3_Modul_1-10_-_Festival-Kasse_Deichbeat.html', 'LF3_Modul_1-10_-_Festival-Kasse_Deichbeat_mehrsprachig.html'):
    P[f] = [('function finishGame(){', 'window.PKK&&PKK.melde(function(){return S&&S.step==="final"?{r:S.pts,n:S.max,ende:true}:null});\nALT')]
P['LF9_Modul_1-9_-_Sturm_ueber_dem_Hafenstore.html'] = [
    ('function renderEnd(){\n', 'ALT  ' + zeige('app()', 'G.pts', 'G.max') + '\n')]
P['WiSo1_Mythos-Check_Ausbildung.html'] = [
    ('const NAVK={', 'window.PKK&&PKK.melde(function(){const v=Object.values(parts());return {r:v.reduce((a,x)=>a+x[0],0),n:v.reduce((a,x)=>a+x[1],0),ende:v.every(x=>x[2])};});\nALT')]

P['LF4_Modul_3_-_Das_goldene_Schaufenster.html'] = [('function rEnd(m){\n', 'ALT ' + zeige('m', 'score', 'MAX') + '\n')]
P['LF5_-_Countdown_Hafenstrasse.html'] = [('$("#bShop").onclick = renderStart;', 'ALT\n  window.PKK&&PKK.zeige(screen,Math.max(0,Math.min(pts.total,max)),max);')]
P['LF6_-_Das_Phantom_der_Geeste.html'] = [('function chapterEnd(){\n', 'ALT  setTimeout(function(){window.PKK&&PKK.zeige(view(),Math.max(0,Math.min(R.pts,R.max)),R.max)},60);\n')]
P['materials/prüfungsvorbereitung/Mission-ZP/index.html'] = [('const already=R.practice;\n',
    'ALT setTimeout(function(){const b=RUN&&RUN.xp.boss>0;window.PKK&&PKK.zeige(document.querySelector(".card.center"),b?RUN.bright:RUN.xp.game+RUN.xp.check+RUN.xp.calc,b?RUN.bossQ.length:80)},60);\n')]

# Live-Spiele mit eigenem Handy-Teil: Script-Tag mit data-pkk-live (kein solo())
LIVE = {}
LIVE['LF2_Kranich-Rallye_Live-Spiel.html'] = [
    ('const ok=my&&my[1],bonus=R.bonus.includes(me.pid);\n', "ALT        window.PKK&&PKK.urteil('t'+S.turn,ok?1:0);\n"),
    ('const w=S.rank[0];\n', 'ALT        window.PKK&&PKK.fertig(8);\n')]
# Rallye: je Ort zwei Basisaufgaben zählen (1. Versuch 1, 2. Versuch 0,5), die Profi-Aufgabe nicht
for f in ('Modulübergreifend/LF3_Kassen-Rallye_Bremerhaven.html', 'Modulübergreifend/LF4_Nachtschicht_im_Kaufhaus_Hansa.html'):
    LIVE[f] = [('if(S.ph>=2){P.innerHTML=top+',
        'if(S.ph>=2){setTimeout(function(){window.PKK&&PKK.zeige(P,Array.from(m[2]).reduce(function(a,c,i){return a+(i%3<2?(c==="2"?1:c==="3"?0.5:0):0)},0),ST.length*2)},60);P.innerHTML=top+')]

# Klingel-Alarm (Reaktionsspiel): Anteil richtiger unter den eigenen Klingel-Versuchen, mindestens 5
LIVE['LF4_Klingel-Alarm_Live-App.html'] = [
    ('if(p.ev&&p.ev.n!==seenEv){seenEv=p.ev.n;', "ALTif(p.ev.id===me.id&&p.ev.k===\"wrong\")window.PKK&&PKK.urteil('f'+p.ev.n,0);"),
    ('if(rk&&rk!==seenRv){seenRv=rk;\n', "ALT      if(p.rv.by===me.id)window.PKK&&PKK.urteil('r'+p.cid,1);\n"),
    ('lastKey="";render();}\n  net=new Net(onMsg,c=>{});', 'if(p.ph==="end")window.PKK&&PKK.fertig(5);\n    ALT')]

if __name__ == '__main__':
    n = 0
    for f, v in P.items():
        solo(f)
        n += bool(E.anwenden(f, v))
    n += sum(bool(E.anwenden(f, v)) for f, v in LIVE.items())
    print(n, 'von', len(P) + len(LIVE), 'angeschlossen')
