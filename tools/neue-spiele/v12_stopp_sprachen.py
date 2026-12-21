import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent / "tr"))
from _h import V, sprachhilfe_stopp
exec(open(pathlib.Path(__file__).parent/"tr"/"stopp_vi.py",encoding="utf-8").read())
exec(open(pathlib.Path(__file__).parent/"tr"/"stopp_ar.py",encoding="utf-8").read())
exec(open(pathlib.Path(__file__).parent/"tr"/"stopp_tr.py",encoding="utf-8").read())
exec(open(pathlib.Path(__file__).parent/"tr"/"stopp_rules.py",encoding="utf-8").read())
v = V("basis/Stopp-Kundenfehler.html", "Stopp-Kundenfehler.html")
assert len(VI)==len(AR)==len(TRK)==39
sprachhilfe_stopp(v, {"vi":VI,"ar":AR,"tr":TRK}, R, ["vi","ar","tr"])
v.save()
