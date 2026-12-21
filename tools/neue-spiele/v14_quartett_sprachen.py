import pathlib, shutil
from _h import V, sprachhilfe_quartett
T = pathlib.Path(__file__).parent / "tr"
exec(open(T/"quartett_kv.py",encoding="utf-8").read()); exec(open(T/"quartett_vr.py",encoding="utf-8").read()); exec(open(T/"quartett_rules.py",encoding="utf-8").read())
B = pathlib.Path(__file__).parent / "basis"
for src, dst in (("Quartett-Kaufvertrag.html","Quartett-Kaufvertrag.html"),("LF4_M1-11_Quartett-Verkaufsraum.html","LF4_M1-11_Quartett-Verkaufsraum.html")):
    if not (B/src).exists(): shutil.copy(pathlib.Path(__file__).parent.parent.parent/"materials"/"neue-spiele"/src, B/src)
v = V("basis/Quartett-Kaufvertrag.html", "Quartett-Kaufvertrag.html")
sprachhilfe_quartett(v, KV, QR, ["vi","ar","tr"], "Rechte bei Mängeln", "Minderung"); v.save()
