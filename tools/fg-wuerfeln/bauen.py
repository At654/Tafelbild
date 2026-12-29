#!/usr/bin/env python3
"""Baut die Würfelrunde; die Fragen kommen aus dem Kartenziehen LF 1–10."""
import json, pathlib
hier = pathlib.Path(__file__).resolve().parent
fg = hier.parents[1] / "materials" / "fachgespräch"
quelle = (fg / "Fachgespraech_Kartenziehen_LF1-10.html").read_text(encoding="utf-8")
daten, _ = json.JSONDecoder().raw_decode(quelle, quelle.index("const DATA = ") + 13)
seite = (hier / "vorlage.html").read_text(encoding="utf-8").replace(
    "__DATA__", json.dumps(daten, ensure_ascii=False).replace("</", "<\\/"))
(fg / "Fachgespraech_Wuerfeln_LF1-10.html").write_text(seite, encoding="utf-8")
