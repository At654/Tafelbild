#!/usr/bin/env python3
"""Spiele ohne richtig/falsch: Sieger bekommt 1 Punkt (idempotent)."""
from anschliessen import ROOT
from escaperooms import solo

def ersetze(f, alt, neu):
    p = ROOT / f
    s = p.read_text(encoding='utf-8')
    if neu in s:
        return
    assert s.count(alt) == 1, (f, alt, s.count(alt))
    p.write_text(s.replace(alt, neu), encoding='utf-8')

# punkte_konto.js: PKK.sieger(fn)
K = 'punkte_konto.js'
ersetze(K, "  function teams(fn){\n", """  /* Spiele ohne richtig/falsch: fn() liefert am Ende die Namen der Sieger, sonst null. Jeder Sieger: 1 Punkt. */
  var gewinner=false;
  function sieger(fn){
    gewinner=eins=true;lange=false;MAX=1;
    teams(function(){var l=fn();return l&&l.map(function(n){return {name:n,r:1,n:1,sieg:true};});});
  }
  function teams(fn){
""")
ersetze(K, "return t.n>0&&punkte(t.r/t.n)>0;", "return t.sieg||t.n>0&&punkte(t.r/t.n)>0;")
ersetze(K, "gut.forEach(function(t){var d=document.createElement('div');d.style.marginBottom='8px';box.appendChild(d);feld(d,t.r,t.n,t.name);});",
        "gut.forEach(function(t){var d=document.createElement('div');d.style.marginBottom='8px';box.appendChild(d);feld(d,t.r,t.n,t.name,t.sieg);});")
ersetze(K, "function feld(box,r,n,team){", "function feld(box,r,n,team,sieg){")
ersetze(K, "var pp=punkte(n>0?r/n:0),", "var pp=sieg?1:punkte(n>0?r/n:0),")
ersetze(K, """'</b><div>'+Math.round(r*10)/10+' / '+n+' '+esc(T(7))+' ('+Math.floor(n>0?100*r/n:0)+' %) → <strong>'""",
        """'</b><div>'+(sieg?'🏆 Gewonnen':Math.round(r*10)/10+' / '+n+' '+esc(T(7))+' ('+Math.floor(n>0?100*r/n:0)+' %)')+' → <strong>'""")
ersetze(K, "(eins?'mindestens 80 % richtig: 1 Punkt · sonst 0':", "(gewinner?'Der Sieger bekommt 1 Punkt':eins?'mindestens 80 % richtig: 1 Punkt · sonst 0':")
ersetze(K, "teams:teams,", "teams:teams,sieger:sieger,")
ersetze(K, "mehrere Codes nacheinander */", "mehrere Codes nacheinander\n     PKK.sieger(fn)       -> Spiele ohne richtig/falsch: je Sieger ein Buchungsfeld, 1 Punkt */")

# „Neue Spiele“ ohne Fragen
ersetze('materials/neue-spiele/nsp.js', "else hinweis(kk,AB80);}};",
        """else hinweis(kk,AB80);}
 else if(/Mau-Mau|Quartett|Handels-Runde|Winterjacken/i.test(decodeURIComponent(location.pathname))){var top=Math.max.apply(null,pl.map(function(p){return p.score;}));
  var w=pl.filter(function(p){return !p.bot&&p.score===top;}).map(function(p){return {name:p.name+' (Sieg)',pts:1,team:!!NSP.teamModus};});if(w.length)NSP.konto(kk,w);}};""")

def haken(code):
    return 'window.PKK&&PKK.sieger(function(){' + code + '});'

memory = haken('return DATA.paare.length&&M.found.length===DATA.paare.length?M.teams.filter(t=>t.p===Math.max(...M.teams.map(x=>x.p))).map(t=>t.n):null')
for f in ('materials/bastelboegen/SPIELE/Foto-Memory.html', 'materials/bastelboegen/LF_02/LF2_M02_Legespiel_Memory_Koerpersprache.html'):
    p = ROOT / f
    s = p.read_text(encoding='utf-8')
    if 'PKK.sieger' not in s:
        zeile = next(z for z in s.split('\n') if z.startswith('const M={cards:[]'))
        ersetze(f, zeile + '\n', zeile + '\n' + memory + '\n')
    solo(f)

f = 'LF4_Farb-Memory_Spiel.html'
ersetze(f, "teams=[],cur=0,pending=null;", "teams=[],cur=0,pending=null;\n" +
        haken("if(mode!=='team'||!teams.length||$('ende').style.display!=='block')return null;var top=Math.max.apply(null,teams.map(function(t){return t.pt}));return teams.filter(function(t){return t.pt===top}).map(function(t){return t.n})"))
solo(f)

f = 'Englisch_Activity.html'
ersetze(f, "if(!T||!T.code)T=fresh();\n", "if(!T||!T.code)T=fresh();\n  " +
        haken('if(T.ph!=="end")return null;const sc=T.sc.slice(0,T.nT),top=Math.max(...sc);return top>0?sc.map((v,i)=>v===top?"Team "+TN[i]:null).filter(Boolean):null') + '\n')
solo(f)

f = 'Modulübergreifend/Englisch_Activity_Module_1-4.html'
ersetze(f, "gained=0,showDe=true;", "gained=0,showDe=true;\n" +
        haken("if(!teams.length||$('end').classList.contains('hide'))return null;const top=Math.max(...teams.map(t=>t.p));return top>0?teams.filter(t=>t.p===top).map(t=>t.n):null"))
solo(f)

# Fachgespräch-Lotto hat richtig/falsch: je Team ab 80 % 1 Punkt
for f in ('materials/fachgespräch/Fachgespraech_Lotto_Kugeln.html',):
    ersetze(f, 'function showWinner(){', 'window.PKK&&PKK.teams(function(){if($("win").classList.contains("hidden"))return null;return GRP.slice(0,ST.opt.nGroups).map((g,i)=>{const l=recs.filter(r=>!r.joker&&r.g===i&&r.rating);return {name:"Team "+g.n,r:l.filter(r=>r.rating==="ok").length,n:l.length};});});\nfunction showWinner(){')
    solo(f)
ersetze(K, "Lernkartei-Box|Ladenmacher|", "Lernkartei-Box|Ladenmacher|Fachgespraech_Lotto|")
print('ok')
