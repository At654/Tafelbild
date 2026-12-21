import pathlib
from _h import V, sprachhilfe_regeln
exec(open(pathlib.Path(__file__).parent/"tr"/"klingel_tr.py",encoding="utf-8").read())
v = V("basis/Kassen-Klingel.html", "Kassen-Klingel.html")
sprachhilfe_regeln(v, KASSE, ["vi","ar","tr"], KASSE_Z, "Ziel: genau '+NSP.eur(G.ziel)+' auf dem Tisch</div>")
v.save()
