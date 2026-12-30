#!/usr/bin/env python3
"""Baut Stein_Schere_Papier_Fragen.js (Fachfragen-Duell) aus den Aufgaben der KLA-Lern-Apps (LF1–LF10, WiSo 1. und 2. Lehrjahr, WPF).
Quiz -> Auswahlfrage, Fehler -> Richtig/Falsch, Paare -> "Was passt?". Erneut ausführen, wenn sich die Apps ändern."""
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parents[2]
A = R / "materials/nützliches/KLA-Lern-Apps/Apps"
SPR = ["de", "vi", "ar", "pt", "es", "uk", "tr", "ru"]
def t(x): return {s: x[s] for s in SPR if x.get(s)}
RICHTIG = dict(zip(SPR, ["Richtig", "Đúng", "صحيح", "Verdadeiro", "Verdadero", "Правильно", "Doğru", "Верно"]))
FALSCH = dict(zip(SPR, ["Falsch", "Sai", "خطأ", "Falso", "Falso", "Неправильно", "Yanlış", "Неверно"]))
WAHR = dict(zip(SPR, ["Richtig oder falsch?", "Đúng hay sai?", "صحيح أم خطأ؟", "Verdadeiro ou falso?", "¿Verdadero o falso?", "Правда чи ні?", "Doğru mu, yanlış mı?", "Верно или неверно?"]))
PASST = dict(zip(SPR, ["Was passt dazu?", "Cái nào phù hợp?", "ما الذي يناسبه؟", "O que corresponde?", "¿Qué corresponde?", "Що підходить?", "Buna ne uyar?", "Что подходит?"]))
out = []
for f in sorted(A.glob("*.json"), key=lambda f: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", f.name)]):
    m = re.match(r"(LF\d+|WiSo\d|WPF-[A-Za-z]+)-([MC])(\d+)", f.name)
    if not m: continue
    thema, modul = m[1], m[2] + m[3]
    def neu(q, o, r, z=None):
        e = {"th": thema, "m": modul, "q": q, "o": o, "r": r}
        if z: e["z"] = z
        out.append(e)
    for a in json.load(open(f, encoding="utf-8"))["aufgaben"]:
        if a["typ"] == "quiz" and isinstance(a["richtig"], int):  # Fragen mit mehreren richtigen Antworten auslassen
            neu(t(a["frage"]), [t(o) for o in a["optionen"]], a["richtig"])
        elif a["typ"] == "fehler":
            for s in a["aussagen"]:
                neu(WAHR, [RICHTIG, FALSCH], 1 if s["falsch"] else 0, t(s["text"]))
        elif a["typ"] == "paare":
            P = a["paare"]
            for i, p in enumerate(P):
                andere = []
                for k in range(1, len(P)):
                    b = P[(i + k) % len(P)]["b"]
                    if b["de"] != p["b"]["de"] and b["de"] not in [x["de"] for x in andere]: andere.append(b)
                if len(andere) >= 2: neu(PASST, [t(p["b"])] + [t(x) for x in andere[:2]], 0, t(p["a"]))
(R / "Stein_Schere_Papier_Fragen.js").write_text("/* erzeugt von tools/schnick/bauen.py – nicht von Hand ändern */\nwindow.SSP_FRAGEN=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
from collections import Counter
print(len(out), Counter(x["th"] for x in out))
for th in Counter(x["th"] for x in out):
    F = [x for x in out if x["th"] == th]
    print(th, {s: sum(all(s in o for o in [x["q"], *x["o"]]) for x in F) for s in SPR})
assert all(isinstance(x["r"], int) and 0 <= x["r"] < len(x["o"]) for x in out)
