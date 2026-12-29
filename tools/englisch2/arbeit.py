# -*- coding: utf-8 -*-
"""Übungsklausur/Klausur im Hausformat (45 Minuten, 40 Punkte + 5 Bonus).

Die Inhalte der echten Klausur liegen bewusst NICHT im Repo (öffentlich)."""
from docx.shared import Pt, Mm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from papier import *

SPRUECHE = [("Deutsch", "Gut vorbereitet – jetzt lieferst du!"), ("English", "Well prepared – now you deliver!"),
            ("Español", "Bien preparado – ¡ahora te toca a ti!"), ("Português", "Bem preparado – agora é a tua vez!"),
            ("Українська", "Добре підготувався – тепер твоя черга!"), ("العربية", "أنت مستعد جيدًا – الآن دورك!"),
            ("Türkçe", "İyi hazırlandın – şimdi sıra sende!")]
BUCHST = "ABCDEFGHIJ"


def _koeder(p, text):
    if not text:
        return
    r = p.add_run(" " + text)
    r.font.size = Pt(1)
    r.font.color.rgb = RGBColor(255, 255, 255)


def _titel(d, nr, text, punkte, koeder):
    p = absatz(d, f"{nr}. Aufgabe: {text}  ({punkte} Punkte)", fett=True, groesse=11.5, vor=6, nach=2, zusammen=True)
    _koeder(p, koeder)


def bauen(k, loesung=False, version="", koeder=None):
    """k: Inhalt. version: 'A'–'D' mischt Reihenfolge der Antworten."""
    koeder = koeder or {}
    L = loesung
    d = doc(fuss=f"· {version} ·" if version else "")
    s = f"{k['art']}{version}"
    s0 = d.sections[0]
    s0.top_margin = s0.bottom_margin = Mm(9)
    s0.left_margin = s0.right_margin = Mm(16)
    t = d.add_table(rows=1, cols=2)
    a, b = t.rows[0].cells
    breiten_setzen(t, (146, 28))
    a.paragraphs[0].add_run("Kaufmännische Lehranstalten Bremerhaven\nBerufsbildende Schulen für Wirtschaft und Verwaltung").font.size = Pt(10)
    b.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.RIGHT
    b.paragraphs[0].add_run().add_picture(str(LOGO), width=Mm(17))
    absatz(d, "Name: ___________________    Vorname: ___________________    Klasse: _______    Datum: _______", vor=4, nach=6, groesse=10)
    tabelle(d, [["Punkte", "Prozent", "Note", "Zeichen"], ["______ / 40", "______ %", "", ""]], [44, 44, 43, 43])
    p = absatz(d, k["art"] + (" – Musterlösung" if L else ""), fett=True, groesse=16, mitte=True, vor=3, nach=0)
    if version:
        p.add_run("  " + version).font.size = Pt(7)
    absatz(d, "Englisch · " + k["themen"], mitte=True, groesse=9.5, nach=0)
    absatz(d, "45 Minuten · 5 Aufgaben · 40 Punkte", mitte=True, groesse=9.5, nach=2)
    kasten(d, "Hinweise zur Bearbeitung",
           ["• Prüfen Sie zuerst, ob Ihr Aufgabensatz alle 5 Aufgaben enthält.",
            "• Handys sind ausgeschaltet und liegen vorne bzw. in der Tasche.",
            "• Erlaubte Hilfsmittel: " + k["hilfen"]], farbe="F2F2F2")
    absatz(d, "Notenschlüssel:  1 = 100–92 %   2 = 91–81 %   3 = 80–67 %   4 = 66–50 %   5 = 49–30 %   6 = 29–0 %", groesse=9.5)

    # 1 Wortschatz
    worte = mische(k["voc"], s + "v")
    rechts = mische([de for _, de in worte] + k["voc_extra"], s + "vr")
    _titel(d, 1, "Words – Ordnen Sie zu. Zwei deutsche Wörter bleiben übrig.", 8, koeder.get(1))
    absatz(d, " · ".join(f"{BUCHST[i]} {w}" for i, w in enumerate(rechts)), zusammen=True, nach=4)
    zeilen = [["Nr.", "English", "Buchstabe", "Nr.", "English", "Buchstabe"]]
    lsg = lambda de: (BUCHST[rechts.index(de)],) if L else ""
    for i in range(4):
        x, y = worte[i], worte[i + 4]
        zeilen.append([i + 1, x[0], lsg(x[1]), i + 5, y[0], lsg(y[1])])
    tabelle(d, zeilen, [10, 52, 25, 10, 52, 25])

    # 2 Dialog
    _titel(d, 2, "Dialogue – Ergänzen Sie die Lücken. Ein Wort bleibt übrig.", 6, koeder.get(2))
    wb = mische([g[2] for g in k["gap"]] + [k["gap_extra"]], s + "g")
    absatz(d, "Wortspeicher:  " + " · ".join(wb), zusammen=True, nach=3)
    for i, (wer, text, lo) in enumerate(k["gap"]):
        p = absatz(d, f"{wer}:  ", fett=True, nach=2, zusammen=i < len(k["gap"]) - 1)
        vor, nach_ = text.split("___")
        p.add_run(vor)
        x = p.add_run(f"({i+1}) " + (lo if L else "______________"))
        if L:
            x.font.color.rgb = ROT
        p.add_run(nach_)

    # 3 Lesen
    titel, text, tf, fragen = k["lese"]
    _titel(d, 3, "Reading – a) true oder false? b) Antworten Sie kurz auf Englisch.", 8, koeder.get(3))
    kasten(d, titel, [text], farbe="FFFFFF")
    d.paragraphs[-1].paragraph_format.keep_with_next = True
    tf = mische(tf, s + "t")
    tabelle(d, [["Nr.", "a) Sentence", "true / false"]] +
            [[i + 1, q, ("true" if w else "false",) if L else ""] for i, (q, w) in enumerate(tf)], [10, 134, 30])
    absatz(d, nach=0, zusammen=True)
    tabelle(d, [["Nr.", "b) Question (je 2 Punkte)", "Answer"]] +
            [[i + 5, q, (ant,) if L else "\n"] for i, (q, ant) in enumerate(fragen)], [10, 74, 90])

    # 4 Reihenfolge
    saetze = k["order"]
    ge = mische(saetze, s + "o")
    _titel(d, 4, "A complaint – Nummerieren Sie die Sätze von 1 bis 6.", 6, koeder.get(4))
    tabelle(d, [["Satz", "Nr."]] + [[q, (str(saetze.index(q) + 1),) if L else ""] for q in ge], [154, 20])

    # 5 Schreiben
    wr = k["write"]
    _titel(d, 5, "Writing – Schreiben Sie das Gespräch auf Englisch (mindestens 6 Sätze).", 12, koeder.get(5))
    kasten(d, "Situation", [wr["situation"]], farbe="FFFFFF")
    kasten(d, "Hilfen (Wortgeländer)", [wr["hilfen"]])
    if L:
        absatz(d, "Bewertung: Begrüßung 2 · Verständnis/Entschuldigung 2 · Nachfrage 2 · passende Lösung 3 · Verabschiedung 1 · verständliches Englisch 2 Punkte. Rechtschreibfehler nicht zählen, solange der Satz verständlich ist.", farbe=ROT, groesse=10)
        absatz(d, "Beispiel: " + wr["beispiel"], farbe=ROT, groesse=10.5)
    else:
        linien(d, 8)

    pr = k["profi"]
    absatz(d, "Für Profis – Bonusaufgabe (bis zu 5 Zusatzpunkte)", fett=True, groesse=11.5, vor=6, zusammen=True)
    absatz(d, pr["frage"], zusammen=True)
    if L:
        absatz(d, pr["loesung"], farbe=ROT, groesse=10.5)
    else:
        linien(d, 3)

    if L and koeder:
        absatz(d, "Köder (nur Lehrkraft, Hinweis, kein Beweis): " +
               " · ".join(f"Aufgabe {n}: {t}" for n, t in koeder.items()), farbe=ROT, groesse=9, vor=8)
    if not L:
        absatz(d, "🧭  Geschafft!", fett=True, groesse=14, mitte=True, vor=8, zusammen=True)
        paare = [SPRUECHE[0:2], SPRUECHE[2:4], SPRUECHE[4:5] + SPRUECHE[6:7], SPRUECHE[5:6]]
        for i, paar in enumerate(paare):
            p = absatz(d, "      ".join(f"{sp}: {txt}" for sp, txt in paar), groesse=9, mitte=True, nach=0, zusammen=i < len(paare) - 1)
            if paar[0][0] == "العربية":
                rtl(p)
    return d
