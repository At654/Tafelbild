import pathlib
from _h import V, sprachhilfe_handel
exec(open(pathlib.Path(__file__).parent/"tr"/"handel_tr.py",encoding="utf-8").read())
v = V("basis/Handels-Runde.html", "Handels-Runde.html")
sprachhilfe_handel(v, HR, HE, ["vi","ar","tr","es","pt","ru"]); v.save()
