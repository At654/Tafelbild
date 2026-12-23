#!/usr/bin/env python3
"""„Neue Spiele“ (nsp.js): 1 Punkt ab 80 % richtigen Antworten je Spieler (idempotent)."""
from anschliessen import ROOT

N = 'materials/neue-spiele/'

def ersetze(f, alt, neu, anzahl=1):
    p = ROOT / (N + f)
    s = p.read_text(encoding='utf-8')
    if neu in s:
        return
    assert s.count(alt) == anzahl, (f, alt, s.count(alt))
    p.write_text(s.replace(alt, neu), encoding='utf-8')

for f in ('Fachwort-Dobble.html', 'LF7_M6-9_Lager-Dobble.html'):
    ersetze(f, "G.pl[i].score-=1;G.lock[i]=1;", "NSP.quiz(G.pl[i],false);G.pl[i].score-=1;G.lock[i]=1;")
    ersetze(f, "var i=G.cur;G.pl[i].score+=1;", "var i=G.cur;NSP.quiz(G.pl[i],true);G.pl[i].score+=1;")
for f in ('Kalkulations-Kniffel.html', 'LF9_M4-5_Zuschlags-Kniffel.html'):
    ersetze(f, "if(ok){pts=f.p+G.bon[0];", "NSP.quiz(G.pl[G.cur],!!ok);if(ok){pts=f.p+G.bon[0];")
for f in ('Kassen-Klingel.html', 'LF3_M15_Rabatt-Klingel.html'):
    ersetze(f, "G.pl[i].score+=cards.length;", "NSP.quiz(G.pl[i],true);G.pl[i].score+=cards.length;")
    ersetze(f, "G.lock[i]=now+3000;", "NSP.quiz(G.pl[i],false);G.lock[i]=now+3000;")
for f in ('LF2_M11_Einwand-Stopp.html', 'Stopp-Kundenfehler.html'):
    ersetze(f, "if(o[+b.dataset.o]===s){", "NSP.quiz(G.pl[i],o[+b.dataset.o]===s);if(o[+b.dataset.o]===s){")
    ersetze(f, "NSP.stat('(Kein Fehler) '", "NSP.quiz(G.pl[i],false);NSP.stat('(Kein Fehler) '")
for f in ('LF6_M7-8_Bezugs-Auktion.html', 'Schnaeppchenjagd.html'):
    ersetze(f, "if(i!==null&&gew>=0)NSP.snd.ok();", "if(i!==null)NSP.quiz(G.pl[i],gew>=0);if(i!==null&&gew>=0)NSP.snd.ok();")
ersetze('brett.js', "if(ok){G.pl[G.cur].score+=(opts.pts||2);", "NSP.quiz(G.pl[G.cur],!!ok);if(ok){G.pl[G.cur].score+=(opts.pts||2);")

ersetze('nsp.js', "SPIEL_MAX=2;", "SPIEL_MAX=1;")
ersetze('nsp.js', """/* Rang → Punkte (1. = 2, 2. = 1,5, 3. = 1, danach 0,5; Mindestens 0,5 fürs Mitspielen) */
NSP.rangPunkte=function(pl){return pl.filter(function(p){return !p.bot;}).map(function(p){var r=pl.filter(function(q){return q.score>p.score;}).length;return {name:p.name,pts:Math.max(.5,SPIEL_MAX-.5*r),team:!!NSP.teamModus};});};
NSP.kontoAnteil=function(card,anteil,name){if(!window.PKK)return;NSP.konto(card,[{name:name||'Team',pts:window.PKK.punkte(anteil),max:3,team:true}]);};""",
"""/* 1 Punkt ab 80 % richtigen Antworten. Spiele melden jede Antwort mit NSP.quiz(spieler, richtig). */
NSP.quiz=function(p,ok){if(!p)return;p.qn=(p.qn||0)+1;if(ok)p.qr=(p.qr||0)+1;};
var AB80='Ab 80 % richtigen Antworten gibt es 1 Punkt.';
function hinweis(card,t){if(card&&window.PKK&&window.PKK.an())card.insertAdjacentHTML('beforeend','<div class="konto nur-schueler"><p>🏅 '+NSP.esc(t)+'</p></div>');}
NSP.quizPunkte=function(pl){return pl.filter(function(p){return !p.bot&&p.qn>0&&p.qr/p.qn>=0.8-1e-9;}).map(function(p){return {name:p.name+' ('+p.qr+'/'+p.qn+' richtig)',pts:1,team:!!NSP.teamModus};});};
NSP.kontoAnteil=function(card,anteil,name){if(!window.PKK)return;if(anteil>=0.8-1e-9)NSP.konto(card,[{name:name||'Team',pts:1,team:true}]);else hinweis(card,AB80);};""")
ersetze('nsp.js', "NSP.konto(kk,NSP.rangPunkte(pl));};",
        "if(pl.some(function(p){return !p.bot&&p.qn>0;})){var q=NSP.quizPunkte(pl);if(q.length)NSP.konto(kk,q);else hinweis(kk,AB80);}};")
