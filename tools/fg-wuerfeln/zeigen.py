#!/usr/bin/env python3
"""Zeigt die deutschen Fragen eines Lernfelds: zeigen.py 3"""
import json, pathlib, sys
q = pathlib.Path(__file__).resolve().parents[2] / "materials" / "fachgespräch" / "Fachgespraech_Kartenziehen_LF1-10.html"
s = q.read_text(encoding="utf-8")
D, _ = json.JSONDecoder().raw_decode(s, s.index("const DATA = ") + 13)
for i, x in enumerate(D[int(sys.argv[1]) - 1]["q"]):
    print(f"{i+1}. {x['q']} | " + " ~ ".join(x["a"]))
