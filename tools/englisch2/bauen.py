# -*- coding: utf-8 -*-
"""Baut Englisch Termin 13–20 ins Repo-Root. Aufruf: python3 tools/englisch2/bauen.py <Arbeitsordner>"""
import json, re, sys
from pathlib import Path
from docx.shared import Pt, Mm, RGBColor
from daten import M, ANW
from papier import *
import digital, arbeit
from uebung import UEB
from zusatz import Z

ROOT = Path(__file__).resolve().parents[2]
TMP = Path(sys.argv[1])
BUCHST = "ABCDEFGH"


# ---------------------------------------------------------------- Einstieg live
def live(m):
    vorlage = (ROOT / "Englisch_M_9_Einstieg_live.html").read_text(encoding="utf-8")
    runden = []
    for r in m["runden"]:
        t, q = r[0], r[1]
        x = dict(t=t, q=q, why="", hint="", sec=25, pro=False)
        if t == "pair":
            x.update(pairs=r[2], sec=45, hint="Wähle zu jedem Wort die passende Bedeutung.", why=", ".join(f"{a} = {b}" for a, b in r[2]))
        elif t == "mc":
            x.update(opts=r[2], a=r[3], why="Richtig: " + r[2][r[3]])
        elif t == "gap":
            x.update(ok=r[2], why="Richtig: " + r[2][0], hint="Welches Wort fehlt?", sec=30)
        elif t == "type":
            x.update(sec=60, pro=True, why="Beispiel: " + r[2], hint="Ein Satz auf Englisch.")
        elif t == "cloud":
            x.update(hint="Ein Wort.", sec=30)
        runden.append(x)
    cfg = dict(id=f"e{m['n']}", termin=m["n"], title=m["titel"], intro=f"{m['de']}. Etwa 8 Minuten.", rounds=runden)
    neu, n = re.subn(r"^const CFG=.*;$", lambda _: "const CFG=" + json.dumps(cfg, ensure_ascii=False).replace("</", "<\\/") + ";", vorlage, count=1, flags=re.M)
    assert n == 1
    neu = neu.replace("<title>Englisch · Termin 9 · AIDA in English</title>", f"<title>Englisch · Termin {m['n']} · {m['titel']}</title>")
    assert f"Termin {m['n']} ·" in neu and "AIDA in English" not in neu
    (ROOT / f"Englisch_M_{m['n']}_Einstieg_live.html").write_text(neu, encoding="utf-8")


# ---------------------------------------------------------------- Einstieg Papier (2x je Seite)
def einstieg_block(d, m, L):
    absatz(d, f"Einstieg · Termin {m['n']} · {m['titel']}" + (" – Lösung" if L else ""), fett=True, groesse=12, farbe=BLAU, nach=0, zusammen=True)
    absatz(d, "Name: ____________________        ca. 8 Minuten · erst allein, dann vergleichen", groesse=9, nach=3, zusammen=True)
    for i, r in enumerate(m["runden"], 1):
        t, q = r[0], r[1]
        absatz(d, f"{i}. {q}", fett=True, groesse=10, vor=3, nach=1, zusammen=True)
        if t == "pair":
            rechts = mische([b for _, b in r[2]], f"{m['n']}{i}")
            absatz(d, "   ".join(f"{BUCHST[j]} {w}" for j, w in enumerate(rechts)), groesse=10, nach=1, zusammen=True)
            absatz(d, "    ".join(f"{a}: " + (BUCHST[rechts.index(b)] if L else "___") for a, b in r[2]), groesse=10, farbe=ROT if L else None, zusammen=True)
        elif t == "mc":
            absatz(d, "    ".join(("☒ " if L and j == r[3] else "☐ ") + o for j, o in enumerate(r[2])), groesse=10, zusammen=True)
        elif t == "gap":
            absatz(d, "→ " + (r[2][0] if L else "______________________"), groesse=10, farbe=ROT if L else None, zusammen=True)
        else:
            absatz(d, "→ " + (("z. B. " + r[2]) if L and r[2] else "_______________________________________________________________"), groesse=10, vor=4, farbe=ROT if L and r[2] else None, zusammen=True)


def einstieg_papier(m):
    d = doc()
    for k in range(2):
        einstieg_block(d, m, False)
        if k == 0:
            absatz(d, "✂ " + "- " * 62, groesse=9, vor=10, nach=10, mitte=True)
    pdf(d, ROOT / f"Englisch_M_{m['n']}_Einstieg.pdf", TMP)


# ---------------------------------------------------------------- Arbeitsblatt
def blatt(m, L):
    n = m["n"]
    d = doc(fuss=f"Englisch · Termin {n}")
    kopf_blatt(d, m["titel"], f"Passt zu: {m['lf']} ({m['de']})", f"Arbeitsblatt – Termin {n}" + (" · Lösungen" if L else ""))
    if L:
        einstieg_block(d, m, True)
    else:
        kasten(d, "Das kann ich danach", ["☐ " + z for z in m["ziele"]], farbe="F2F2F2")
        absatz(d, "Merke: " + m["merke"], kursiv=True, groesse=10, vor=3)
    aufgabe(d, "Aufgabe 1  What fits?", ANW["match"][0], "★ Basis")
    rechts = mische([a for _, a in m["match"]], n)
    for j, a in enumerate(rechts):
        absatz(d, f"{BUCHST[j]}  {a}", groesse=10.5, nach=0, zusammen=True)
    tabelle(d, [["Nr.", "Sentence", "Letter"]] + [[i, q, (BUCHST[rechts.index(a)],) if L else ""] for i, (q, a) in enumerate(m["match"], 1)], [12, 140, 22])
    g = m["gap"]
    aufgabe(d, "Aufgabe 2  The dialogue", ANW["gap"][0] + " Wörter: " + " · ".join(g["woerter"]), "★ Basis")
    for i, (wer, text, lo) in enumerate(g["zeilen"], 1):
        p = absatz(d, wer + ": ", fett=True, nach=4, zusammen=i < len(g["zeilen"]))
        a, z = text.split("___")
        p.add_run(a)
        r = p.add_run(f"({i}) " + (lo if L else "____________"))
        if L:
            r.font.color.rgb = ROT
        p.add_run(z)
    titel, text, tf = m["lese"]
    aufgabe(d, "Aufgabe 3  " + titel, "Read the text. True or false?", "★★ Plus")
    kasten(d, titel, [text], farbe="FFFFFF")
    tabelle(d, [["Sentence", "true / false"]] + [[q, ("true" if w else "false",) if L else ""] for q, w in tf], [144, 30])
    aufgabe(d, "Aufgabe 4  Put it in order", ANW["order"][0] + " (1–5)", "★★ Plus")
    tabelle(d, [["Sentence", "Nr."]] + [[q, (str(m["order"].index(q) + 1),) if L else ""] for q in mische(m["order"], n)], [156, 18])
    aufgabe(d, "Aufgabe 5  Role play", ANW["role"][0], "★ Basis")
    tabelle(d, [["Role " + a for a, _ in m["rollen"]], [b for _, b in m["rollen"]]], [87, 87])
    aufgabe(d, "Aufgabe 6  Your dialogue", ANW["write"][0], "★★ Plus")
    linien(d, 4, "Individuelle Lösung. Muster: Aufgabe 2 und 4." if L else None)
    zz = Z[n]
    aufgabe(d, "Aufgabe 7  What do you say?", "Kreuze die beste Antwort an.", "★ Basis")
    zeilen = [["Situation", "Answer"]]
    for i, (q, r, f1, f2) in enumerate(zz["situation"]):
        zeilen.append([q, "\n".join(("☒ " if L and o == r else "☐ ") + o for o in mische([r, f1, f2], f"{n}s{i}"))])
    tabelle(d, zeilen, [78, 96], groesse=10)
    aufgabe(d, "Aufgabe 8  Build the sentence", "Bringe die Wörter in die richtige Reihenfolge und schreibe den Satz.", "★★ Plus")
    for i, satz in enumerate(zz["bauen"], 1):
        absatz(d, f"{i}.  " + "  /  ".join(mische(satz.split(), f"{n}b{i}")), zusammen=True)
        linien(d, 1, satz if L else None)
    aufgabe(d, "Aufgabe 9  Role play: the customer reacts", "Arbeitet zu zweit: Eine Person liest den Kunden vor, die andere kreuzt die beste Antwort an und spricht sie laut. Dann ohne Blatt nachspielen.", "★★ Plus")
    zeilen = [["Customer says …", "You answer …"]]
    for i, (k, r, f1, f2) in enumerate(zz["dialog"]):
        zeilen.append([k, "\n".join(("☒ " if L and o == r else "☐ ") + o for o in mische([r, f1, f2], f"{n}d{i}"))])
    tabelle(d, zeilen, [66, 108], groesse=10)
    aufgabe(d, "Aufgabe 10  Help your customer", "Eine Kundin spricht kein Deutsch. Sage es auf Englisch.", "★★ Plus")
    for de_, en in zz["mediation"]:
        absatz(d, "„" + de_ + "“", zusammen=True)
        linien(d, 1, en if L else None)
    aufgabe(d, "Aufgabe 11  Role play in groups of three", "Spielt die Szene dreimal, jede Person ist einmal jede Rolle. " + zz["spiel2"][2], "★★★ Profi")
    tabelle(d, [["Role A", "Role B"], [zz["spiel2"][0], zz["spiel2"][1]]], [87, 87])
    absatz(d, "Beobachtungsbogen (Rolle C):", fett=True, vor=4, zusammen=True)
    tabelle(d, [["The assistant …", "1", "2", "3"]] + [[x, "☐", "☐", "☐"] for x in ("said hello and goodbye", "was friendly and calm", "asked a question", "offered a solution", "spoke in full sentences")], [129, 15, 15, 15])
    kasten(d, "Für Profis ★★★ (freiwillig)", [m["profi"]])
    linien(d, 3, "Individuelle Lösung: freundlich, vollständige Sätze." if L else None)
    pdf(d, ROOT / f"Englisch_M_{n}{'_Loesungen' if L else ''}.pdf", TMP)


def rueckblick():
    d = doc(fuss="Englisch · Termin 20")
    kopf_blatt(d, "Look back", "Nach der Klausur", "Arbeitsblatt – Termin 20")
    aufgabe(d, "Aufgabe 1  Das kann ich jetzt", "Kreuze an.")
    tabelle(d, [["I can …", "😀", "😐", "🙁"]] + [[z, "", "", ""] for z in (
        "… say that a card does not work.", "… explain an offer and a discount.", "… react to a complaint.",
        "… say the difference between exchange and refund.", "… answer the phone in a shop.", "… check a delivery.")], [126, 16, 16, 16])
    aufgabe(d, "Aufgabe 2  Station game: Customer and assistant", "Zieht eine Situation. Spielt sie 2 Minuten. Die dritte Person gibt ein Lob und einen Tipp.")
    tabelle(d, [["Nr.", "Situation"]] + [[i, s] for i, s in enumerate((
        "The card is declined. The customer is embarrassed.", "A jacket is 50 % off. The customer asks for the price.",
        "A toy is broken. The customer is angry.", "A customer wants money back without a receipt.",
        "A customer phones and wants a delivery on Friday.", "A driver is in a hurry. One box is missing."), 1)], [12, 162])
    aufgabe(d, "Aufgabe 3  Mein Rückblick", "Schreibe je einen Satz: Das war gut. / Das war schwer. / Das brauche ich im Betrieb.")
    linien(d, 6)
    pdf(d, ROOT / "Englisch_M_20.pdf", TMP)


for m in M:
    live(m)
    einstieg_papier(m)
for m in M[:6]:
    blatt(m, False)
    blatt(m, True)
    (ROOT / f"Englisch_M_{m['n']}_Arbeitsblatt_digital.html").write_text(digital.modul(m), encoding="utf-8")
for m in M:
    (ROOT / "materials" / "vorstunden-blitz" / f"Englisch_M_{m['n']}_Vorstunden-Blitz.html").write_text(
        digital.blitz(m["n"]).replace('href="ipad_touch.css"', 'href="../../ipad_touch.css"').replace('src="eng_buchen.js"', 'src="../../eng_buchen.js"').replace('src="tafel_zoom.js"', 'src="../../tafel_zoom.js"'), encoding="utf-8")
rueckblick()
pdf(arbeit.bauen(UEB), ROOT / "Englisch_Uebungsklausur_3.pdf", TMP)
pdf(arbeit.bauen(UEB, loesung=True), ROOT / "Englisch_Uebungsklausur_3_-_Musterloesung.pdf", TMP)
print("fertig")
