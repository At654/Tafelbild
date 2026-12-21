import pathlib
from _h import V, sprachhilfe_maumau
T = pathlib.Path(__file__).parent / "tr"
exec(open(T/"mau_rules.py",encoding="utf-8").read())
v = V("basis/Sortiments-Mau-Mau.html", "Sortiments-Mau-Mau.html")
sprachhilfe_maumau(v, T/"mau_words.txt", MR, ["vi","ar","tr","es","pt","ru"], "w"); v.save()
