#!/usr/bin/env python3
"""Abenteuer- und Story-Spiele (modulübergreifend) an punkte_konto.js anschließen (je Datei, idempotent)."""
import einzelstuecke as E
from escaperooms import solo

def zeige(r, n, el="document.getElementById('app')"):
    return 'setTimeout(function(){window.PKK&&PKK.zeige(%s,%s,%s)},60);' % (el, r, n)

def vorn(funktion, r, n, el="document.getElementById('app')"):
    return [(funktion, 'ALT' + zeige(r, n, el))]

P = {}
for f in ('LF1_Modul_1-12_-_Rettet_Kaje_7.html', 'LF1_Modul_1-12_-_Rettet_Kaje_7_mehrsprachig.html'):
    P[f] = vorn('function vResult(){', 'calc().got', 'calc().fachMax')
for f in ('LF10_Module_1-10_-_Nebel_ueber_Bremerhaven.html', 'LF7_Module_1-14_-_Das_Vermaechtnis_der_Weserforts.html'):
    P[f] = vorn('function renderEnd(){', 'G.score', 'G.max')
P['WPF-Grafiken_Module_1-6_-_Die_Zahlen-Zentrale.html'] = vorn('function renderEnd(){', 'G.points', 'G.pmax')
P['LF8_-_Projekt_Eiszeit.html'] = vorn('function rEnd(st){', 'G.pts', 'G.max')
P['LF10_Modul_3-5_-_Kein_Bon_kein_Problem.html'] = vorn('function vEnd(){', 'S.pts', 'cur().rounds.length*2')
P['LF2_Stufe_fuer_Stufe_-_Phasen_des_Verkaufsgespraechs.html'] = [
    ('function vResult() {', 'ALT ' + zeige('S.pts', 'S.max'))]
P['WiSo1_Operatoren_bis_Modul_5_-_Akte_Nordstadt.html'] = [
    ('function resultView(){const st=stats();', 'ALT' + zeige('Math.round(st.q*st.tot)', 'st.tot')),
    ('return{okA,whoOk,', 'return{tot,okA,whoOk,')]
for f in ('WiSo1_Module_6-12_-_Ladenschluss.html', 'WiSo2_Module_7-11_-_Kutter_und_Korb.html', 'WiSo2_Module_1-6_-_Bremerhaven-Experiment.html'):
    P[f] = [('function resultView(){\n', 'ALT  ' + zeige('G.wis', 'G.max', "document.getElementById('main')") + '\n')]
P['LF4_Module_1-11_-_Das_Erdbeer-Imperium.html'] = [
    ('const pct = total/max;', 'ALT\n  ' + zeige('total', 'max', "document.getElementById('app')"))]
P['WiSo1_Azubi-Start_Rechte_und_Pflichten.html'] = [
    ('function evaluate(){\n', 'window.PKK&&PKK.melde(function(){return G.quiz&&G.quiz.done?{r:G.quiz.pts,n:MC.length+GAPS.length,ende:true}:null});\nALT')]

if __name__ == '__main__':
    n = 0
    for f, v in P.items():
        solo(f)
        n += bool(E.anwenden(f, v))
    print(n, 'von', len(P), 'angeschlossen')
