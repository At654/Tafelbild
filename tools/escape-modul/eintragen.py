#!/usr/bin/env python3
"""Trägt die Modul-Escape-Rooms in uebersicht_daten.js und stundenplan_material.json ein (mehrfach ausführbar)."""
import json, pathlib, time, datetime
R = pathlib.Path(__file__).parent.parent.parent
RAUEME = [("LF4", "M5", "LF4_M_5_Escape_Room.html", "Escape Room: Möbelhaus Nordlicht (20 Min., DE · ES · PT · UK · AR · VI · RU · TR)"),
          ("LF2", "M14", "LF2_M_14_Escape_Room.html", "Escape Room: Spielwarenhaus Sternschnuppe (20 Min., DE · ES · PT · UK · AR · VI · RU · TR)")]
up = R / "uebersicht_daten.js"; raw = up.read_text(encoding="utf-8")
U = json.loads(raw[raw.index("=") + 1:].strip().rstrip(";"))
mp = R / "stundenplan_material.json"; M = json.loads(mp.read_text(encoding="utf-8"))
now = int(time.time())
for lf, mod, f, label in RAUEME:
    ziel = None
    for g in U["groups"]:
        for s in g["sections"]:
            if s["id"] == lf:
                for m in s["modules"]:
                    if m["id"] == mod: ziel = m
    assert ziel, (lf, mod)
    ziel["mats"] = [x for x in ziel["mats"] if x["u"] != f]
    e = {"u": f, "label": label, "t": "web", "lang": ["es","pt","uk","ar","vi","ru","tr"], "mt": now, "c": "lernspiel"}
    at = next((i for i, x in enumerate(ziel["mats"]) if x.get("c") == "weiteres"), None)
    ziel["mats"].insert(at, e) if at is not None else ziel["mats"].append(e)
    me = M["mat"].setdefault(f"{lf}.{mod}", {"pdf": "", "links": []})
    me["links"] = [x for x in me["links"] if x["u"] != f] + [{"l": label, "u": f}]
    if f not in M["files"]: M["files"].append(f)
M["files"].sort(); M["built"] = datetime.date.today().isoformat() + ".escape-modul"
U["built"] = datetime.date.today().isoformat()
up.write_text("window.UEB=" + json.dumps(U, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
mp.write_text(json.dumps(M, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("eingetragen")
