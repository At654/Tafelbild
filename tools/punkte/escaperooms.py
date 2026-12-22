#!/usr/bin/env python3
"""Escape-Rooms an punkte_konto.js anschließen: je Rätsel zählt der erste Versuch (idempotent)."""
import glob, re
import einzelstuecke as E
from anschliessen import ROOT, tag

def solo(f):
    """Skript-Tag ohne Live-Kennzeichen einsetzen (die Seite läuft auf dem Gerät der Schüler)."""
    p = ROOT / f
    s = p.read_text(encoding='utf-8')
    if 'punkte_konto.js' not in s:
        s = re.sub(r'(<meta charset=[^>]*>|<head[^>]*>)', lambda x: x.group(1) + '\n' + tag(f).replace(' data-pkk-live', ''), s, count=1)
        p.write_text(s, encoding='utf-8')

P = {}
for f in ('LF3_Escape_Room_-_Kassensturz.html', 'LF3_Escape_Room_-_Kassensturz_mehrsprachig.html', 'WiSo1_Escape_Room_B.html',
          'WiSo2_Escape_Room_1.html', 'WiSo2_Escape_Room_2.html', 'LF4_Escape_Room_-_Das_Deko-Lager.html',
          'WPF-Methoden_Escape_Room_-_Der_Methodenkoffer.html'):
    P[f] = [('const r=(a===q[2]);', "ALTwindow.PKK&&PKK.urteil(i+'_'+j,r?1:0);"),
            ('fertig=true;', 'ALTwindow.PKK&&PKK.fertig(ST.reduce(function(n,s){return n+s.f.length},0));')]
for f in ('LF5_M_8_Escape_Room.html', 'LF2_Escape_Room_1_-_Der_Testkaeufer.html', 'LF2_Escape_Room_2_-_Die_Reklamation_um_17-55_Uhr.html'):
    P[f] = [('if (Number(sel.value) === s.richtig){', "window.PKK&&PKK.urteil('s'+i,Number(sel.value)===s.richtig?1:0);\n    ALT"),
            ('document.getElementById("ende").style.display = "block";', 'window.PKK&&PKK.fertig(STATIONEN.length);\n      ALT')]
for f in ('LF4_M_5_Escape_Room.html', 'LF2_M_14_Escape_Room.html'):
    P[f] = [('box.classList.remove("ok","nein");', "window.PKK&&PKK.urteil(offen+'_'+k,ok?1:0);\n    ALT"),
            ('if(vorbei&&!ENDEBEREITS)return; vorbei=true;', 'ALTwindow.PKK&&PKK.fertig(DATA.stationen.reduce(function(n,s){return n+s.aufg.length},0));')]
for f in ('LF1_Escape_Room_Frischmarkt_LF1.html', 'LF1_Escape_Room_2_-_Die_neue_Filiale.html', 'LF1_Escape_Room_2_-_Die_neue_Filiale_mehrsprachig.html'):
    P[f] = [('if(ans[`p${pi}i${ii}`]===it.a) right++;', "window.PKK&&PKK.urteil(st.id+':'+pi+':'+ii,ans[`p${pi}i${ii}`]===it.a?1:0); ALT"),
            ('else if(view==="result") app.innerHTML = vResult();',
             'else if(view==="result"){ app.innerHTML = vResult(); window.PKK&&PKK.fertig(STATIONS.reduce((n,s)=>n+(s.parts||[]).reduce((m,p)=>m+p.items.length,0),0)); }')]

if __name__ == '__main__':
    n = 0
    for f, v in P.items():
        solo(f)
        n += bool(E.anwenden(f, v))
    print(n, 'von', len(P), 'angeschlossen')
