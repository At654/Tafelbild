#!/usr/bin/env python3
"""Baut Arbeitsblätter + Lösungen (PDF) für Prozentrechnung – Fachkräfte für Lagerlogistik.
   Kopf wie bei den Verkäufer-Arbeitsblättern (Name/Datum – Titel – KLA-Logo)."""
import os, sys, re
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle,
                                KeepTogether, Flowable, Image, PageBreak)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas as rlcanvas

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, "..", ".."))
LOGO = os.path.join(HERE, "logo_fkl.png")
FD = "/usr/share/fonts/truetype/crosextra/"
pdfmetrics.registerFont(TTFont("C", FD + "Carlito-Regular.ttf")); pdfmetrics.registerFont(TTFont("C-B", FD + "Carlito-Bold.ttf"))
pdfmetrics.registerFont(TTFont("C-I", FD + "Carlito-Italic.ttf")); pdfmetrics.registerFont(TTFont("C-BI", FD + "Carlito-BoldItalic.ttf"))
pdfmetrics.registerFont(TTFont("DJ", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DJ-B", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("C", normal="C", bold="C-B", italic="C-I", boldItalic="C-BI")
registerFontFamily("DJ", normal="DJ", bold="DJ-B", italic="DJ", boldItalic="DJ-B")

BLUE = colors.HexColor("#2f6db5"); DK = colors.HexColor("#1f3b5c"); GRN = colors.HexColor("#1f7a3f"); ORG = colors.HexColor("#c2410c"); GB = colors.HexColor("#1f5fae")
SYM = re.compile("([→←↓↑✓☐≈≠≥≤])")
def sym(t): return SYM.sub(r'<font name="DJ">\1</font>', t)

def S(name, **kw):
    base = dict(fontName="C", fontSize=9.6, leading=12.2, textColor=colors.black)
    base.update(kw); return ParagraphStyle(name, **base)
st = dict(
    body=S("body"), small=S("small", fontSize=8.4, leading=10.4, textColor=colors.HexColor("#444444")),
    h1=S("h1", fontName="C-B", fontSize=15.5, leading=18, textColor=BLUE, spaceBefore=6, spaceAfter=1),
    sub=S("sub", fontSize=8.6, leading=10.5, textColor=colors.HexColor("#666666"), spaceAfter=4),
    h2=S("h2", fontName="C-B", fontSize=11.2, leading=13.5, textColor=BLUE, spaceBefore=7, spaceAfter=2, keepWithNext=1),
    hint=S("hint", fontName="C-I", fontSize=8.8, leading=10.8, textColor=colors.HexColor("#555555"), spaceAfter=3, keepWithNext=1),
    box=S("box", fontSize=9.3, leading=11.8), boxh=S("boxh", fontName="C-B", fontSize=9.6, leading=12, textColor=DK),
    task=S("task", fontSize=9.7, leading=12.2), cell=S("cell", fontSize=9.2, leading=11.4), cellc=S("cellc", fontSize=9.6, leading=12, alignment=TA_CENTER),
    sol=S("sol", fontSize=8.8, leading=10.8), hc=S("hc", fontName="C-B", fontSize=9.4, leading=11.5, alignment=TA_CENTER),
)
def P(t, s="body"): return Paragraph(sym(t), st[s] if isinstance(s, str) else s)

# ---------------- Flowables -------------------------------------------------
class Lines(Flowable):
    def __init__(self, n, width, gap=15): super().__init__(); self.n, self.w, self.gap = n, width, gap; self.height = n * gap
    def wrap(self, aw, ah): return self.w, self.height
    def draw(self):
        c = self.canv; c.setStrokeColor(colors.HexColor("#999999")); c.setLineWidth(0.5)
        for i in range(self.n): y = self.height - (i + 1) * self.gap + 3; c.line(0, y, self.w, y)

class Hunderter(Flowable):
    def __init__(self, filled, cell=3.3 * mm, label=None, w=None):
        super().__init__(); self.f, self.cell, self.label = filled, cell, label; self.size = cell * 10
        self.width = w or self.size + 4; self.height = self.size + (10 if label else 2)
    def wrap(self, aw, ah): return self.width, self.height
    def draw(self):
        c = self.canv; y0 = 2 if not self.label else 12; k = 0
        for r in range(10):
            for q in range(10):
                x = q * self.cell; y = y0 + (9 - r) * self.cell
                on = k < self.f; k += 1
                c.setFillColor(colors.HexColor("#8fd0a4") if on else colors.white); c.setStrokeColor(colors.HexColor("#6b7a8a")); c.setLineWidth(0.4)
                c.rect(x, y, self.cell, self.cell, fill=1, stroke=1)
        if self.label:
            c.setFillColor(colors.HexColor("#333333")); c.setFont("C-B", 8.6); c.drawString(0, 1, self.label)

class Streifen(Flowable):
    def __init__(self, g, pw, p, ptxt, titel, width=172 * mm, **kw):
        super().__init__(); self.g, self.pw, self.p, self.ptxt, self.titel, self.w = g, pw, p, ptxt, titel, width; self.height = 54
    def wrap(self, aw, ah): return self.w, self.height
    def draw(self):
        c = self.canv; x0, x1 = 8, self.w - 8; W = x1 - x0; by, bh = 14, 15
        c.setFont("C-B", 9); c.setFillColor(DK); c.drawString(x0, 46, self.titel)
        c.setStrokeColor(colors.HexColor("#6b7a8a")); c.setLineWidth(0.6)
        c.setFillColor(colors.HexColor("#cfe0f5")); c.rect(x0, by, W, bh, fill=1, stroke=1)
        pw = max(2, W * min(self.p, 100) / 100)
        c.setFillColor(colors.HexColor("#8fd0a4")); c.rect(x0, by, pw, bh, fill=1, stroke=1)
        c.setStrokeColor(colors.HexColor("#8aa0b8")); c.setLineWidth(0.3)
        for i in range(1, 10): c.line(x0 + W * i / 10, by, x0 + W * i / 10, by + 4)
        c.setFont("C", 8); c.setFillColor(colors.HexColor("#444444")); c.drawString(x0, by + bh + 3, "0 %"); c.drawRightString(x1, by + bh + 3, "100 %")
        c.setFillColor(ORG); c.setFont("C-B", 9.5); xm = max(x0 + 40, min(x0 + pw, x1 - 60)); c.drawCentredString(xm, by + bh + 3, self.ptxt)
        c.setStrokeColor(ORG); c.setLineWidth(0.8); c.line(x0 + pw, by + bh, x0 + pw, by + bh + 3)
        c.setFont("C-B", 9); c.setFillColor(GRN); c.drawCentredString(max(x0 + 28, min(x0 + pw / 2, x1 - 90)) if pw > 40 else x0 + 30, by - 9, ("P = " + self.pw) if self.pw else "")
        c.setFillColor(GB); c.drawRightString(x1, by - 9, "G = " + self.g)

class Leiter(Flowable):
    def __init__(self, rows, arrows, width=172 * mm): super().__init__(); self.rows, self.arrows, self.w = rows, arrows, width; self.rh, self.gap = 18, 13; self.height = len(rows) * self.rh + (len(rows) - 1) * self.gap + 2
    def wrap(self, aw, ah): return self.w, self.height
    def draw(self):
        c = self.canv; bw = 98 * mm; y = self.height - self.rh - 1
        for i, (txt, tag) in enumerate(self.rows):
            c.setFillColor(colors.white); c.setStrokeColor(BLUE); c.setLineWidth(1.1); c.roundRect(0, y, bw, self.rh, 4, fill=1, stroke=1)
            c.setFillColor(colors.black); c.setFont("C-B", 11); c.drawString(8, y + 5.5, txt)
            c.setFillColor(colors.HexColor("#555555")); c.setFont("C-I", 8.6); c.drawString(bw + 8, y + 6, tag)
            if i < len(self.rows) - 1:
                ay = y - self.gap; c.setStrokeColor(ORG); c.setFillColor(ORG); c.setLineWidth(1.4); xm = 18
                c.line(xm, y, xm, ay + 3); p = c.beginPath(); p.moveTo(xm - 3.5, ay + 6); p.lineTo(xm + 3.5, ay + 6); p.lineTo(xm, ay + 1); p.close(); c.drawPath(p, fill=1, stroke=0)
                if i < len(self.arrows) and self.arrows[i]: c.setFont("C-B", 10); c.drawString(xm + 8, ay + 3.5, self.arrows[i])
            y -= self.rh + self.gap

class BoxIcon(Flowable):
    def __init__(self): super().__init__(); self.width, self.height = 11 * mm, 9 * mm
    def wrap(self, a, b): return self.width, self.height
    def draw(self):
        c = self.canv; w, h = self.width, self.height
        c.setFillColor(colors.HexColor("#c8873a")); c.setStrokeColor(colors.HexColor("#7a4a12")); c.setLineWidth(0.7); c.rect(1, 0.5, w - 2, h - 2.5, fill=1, stroke=1)
        c.setFillColor(colors.HexColor("#e0a653")); c.rect(1, h - 4.2, w - 2, 3.4, fill=1, stroke=1)
        c.setFillColor(colors.HexColor("#f1deb4")); c.rect(w / 2 - 1.3, 0.5, 2.6, h - 2.5, fill=1, stroke=0)

# ---------------- Kopf / Seitenrahmen ---------------------------------------
def kopf(zeile2, titel):
    left = Table([[BoxIcon()], [P("Name:", "cell")], [P("Datum:", "cell")]], colWidths=[44 * mm], rowHeights=[11 * mm, 8.5 * mm, 8.5 * mm])
    left.setStyle(TableStyle([("LINEBELOW", (0, 1), (0, 1), 0.4, colors.HexColor("#999999")), ("VALIGN", (0, 0), (-1, -1), "BOTTOM"), ("LEFTPADDING", (0, 0), (-1, -1), 3), ("TOPPADDING", (0, 0), (-1, -1), 0)]))
    mid = Table([[P("<b>Mathematik – Fachkräfte für Lagerlogistik</b>", st["hc"])], [P(zeile2, S("m2", fontSize=9, alignment=TA_CENTER))], [P(f"<b>{titel}</b>", st["hc"])]],
                colWidths=[102 * mm], rowHeights=[10 * mm, 8.5 * mm, 9.5 * mm])
    mid.setStyle(TableStyle([("LINEBELOW", (0, 0), (0, 1), 0.5, colors.black), ("VALIGN", (0, 0), (-1, -1), "MIDDLE")]))
    t = Table([[left, mid, Image(LOGO, 24 * mm, 24 * mm)]], colWidths=[46 * mm, 104 * mm, 28 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 0.8, colors.black), ("LINEAFTER", (0, 0), (0, 0), 0.8, colors.black), ("LINEAFTER", (1, 0), (1, 0), 0.8, colors.black),
                           ("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("ALIGN", (2, 0), (2, 0), "CENTER"), ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2)]))
    return t

class NumCanvas(rlcanvas.Canvas):
    foot = ""
    def __init__(self, *a, **k): super().__init__(*a, **k); self._saved = []
    def showPage(self): self._saved.append(dict(self.__dict__)); self._startPage()
    def save(self):
        n = len(self._saved)
        for s in self._saved:
            self.__dict__.update(s); self.setFont("C", 8); self.setFillColor(colors.HexColor("#777777"))
            self.drawString(15 * mm, 9 * mm, self.foot); self.drawRightString(A4[0] - 15 * mm, 9 * mm, f"Seite {self._pageNumber} / {n}")
            super().showPage()
        super().save()

def doc_build(path, story, foot):
    NumCanvas.foot = foot
    d = BaseDocTemplate(path, pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm, topMargin=12 * mm, bottomMargin=15 * mm,
                        title=foot, author="Katrin", creator="KLA Bremerhaven")
    d.addPageTemplates([PageTemplate(id="p", frames=[Frame(d.leftMargin, d.bottomMargin, d.width, d.height, 0, 0, 0, 0)])])
    d.build(story, canvasmaker=NumCanvas)

FW = A4[0] - 30 * mm

# ---------------- Bausteine ---------------------------------------------------
def box(titel, zeilen, bg="#e8f0fa", border="#7ea6d8"):
    rows = [[P(f"<b>{titel}</b>", "boxh")]] + [[P(z, "box")] for z in zeilen]
    t = Table(rows, colWidths=[FW]); t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), colors.HexColor(bg)), ("BOX", (0, 0), (-1, -1), 0.7, colors.HexColor(border)),
        ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7), ("TOPPADDING", (0, 0), (-1, -1), 1.6), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.6)])); return t

def bild(spec):
    k = spec[0]
    if k == "hunderter": return KeepTogether([Hunderter(spec[1], label=spec[2], w=FW)])
    if k == "streifen":
        d = spec[1]; return Streifen(d["g"], d["pw"], d["p"], d["ptxt"], d["titel"], FW)
    d = spec[1]; return Leiter(d["rows"], d["arrows"], FW)

def teil_prefix(titel): m = re.match(r"Teil ([A-C])", titel); return m.group(1) if m else "x"

def aufg_flow(block, a, i, pre):
    nr = f"{pre}{i}"; stil = block.get("stil")
    qtxt = P(f"<b>{nr}</b>&nbsp;&nbsp;{a.text}", "task")
    if a.scaf and stil:
        rows = [[P(f"<b>{l}</b>", "cell"), P(vv, "cell")] for l, vv in a.scaf]
        sc = Table(rows, colWidths=[24 * mm, 49 * mm]); sc.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.HexColor("#bbbbbb")), ("TOPPADDING", (0, 0), (-1, -1), 1.4), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.6), ("LEFTPADDING", (0, 0), (-1, -1), 2)]))
        left = Table([[qtxt], [P("Antwort: ______________________________", "cell")]], colWidths=[FW - 78 * mm]); left.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 1), (0, 1), 5)]))
        t = Table([[left, sc]], colWidths=[FW - 75 * mm, 75 * mm]); t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#9fb4cc")), ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (0, 0), 5), ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
        return KeepTogether([t, Spacer(1, 3)])
    if a.kind == "erkenne":
        sc = a.scaf[0]; t = Table([[qtxt, P(f"<b>{sc[0]}</b> {sc[1]}", "cell")]], colWidths=[FW - 66 * mm, 66 * mm]); t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#9fb4cc")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
        return KeepTogether([t, Spacer(1, 3)])
    if a.scaf and stil is None and a.kind == "fak": pass
    n = max(1, min(a.lines, 3)) if a.lines else 1
    fl = [qtxt, Lines(n - 1 if n > 1 else 0, FW, 15) if n > 1 else Spacer(1, 2), P("Antwort: " + "_" * 70, "cell"), Spacer(1, 4)]
    return KeepTogether(fl)

def block_flow(b, nrstart=1):
    out = [P(b["titel"], "h2")]
    if b.get("hinweis"): out.append(P(b["hinweis"], "hint"))
    typ = b["typ"]; pre = teil_prefix(b["titel"])
    if typ == "aufgaben":
        out += [aufg_flow(b, a, i + 1, pre) for i, a in enumerate(b["aufg"])]
    elif typ == "felder":
        cells = []
        for f in b["felder"]:
            cells.append([Hunderter(f, cell=3.1 * mm), P("____ / 100 = ______ = ______ %", S("fz", fontSize=8.8))])
        t = Table([[c[0] for c in cells], [c[1] for c in cells]], colWidths=[FW / 4] * 4); t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 2)]))
        out.append(t)
    elif typ == "tabelle":
        rows = [[P(f"<b>{h}</b>", "hc") for h in b["kopf"]]] + [[P(x if x else "", "cellc") for x in r] for r in b["zeilen"]]
        t = Table(rows, colWidths=[FW / 3.2] * 3, rowHeights=[14] + [16] * len(b["zeilen"]), hAlign="LEFT")
        t.setStyle(TableStyle([("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#7a8ea6")), ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dbe7f5")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE")]))
        out.append(t)
    elif typ == "blitz":
        cells = [P(f"<b>{i+1}</b>&nbsp; {q} = ________", "cell") for i, (q, a) in enumerate(b["blitz"])]
        while len(cells) % 3: cells.append("")
        rows = [cells[i:i + 3] for i in range(0, len(cells), 3)]
        t = Table(rows, colWidths=[FW / 3] * 3, rowHeights=[18] * len(rows)); t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#9fb4cc")), ("INNERGRID", (0, 0), (-1, -1), 0.3, colors.HexColor("#c4d0de")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE")]))
        out.append(t)
    elif typ == "tabellefrei":
        w = [x / sum(b["breiten"]) * FW for x in b["breiten"]]
        rows = [[P(f"<b>{h}</b>", "hc") for h in b["kopf"]]] + [[""] * len(b["kopf"]) for _ in range(b["n"])]
        t = Table(rows, colWidths=w, rowHeights=[26] + [24] * b["n"]); t.setStyle(TableStyle([("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#7a8ea6")), ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dbe7f5")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE")]))
        out.append(t)
    elif typ == "lernplan":
        rows = [[P("<b>Thema</b>", "hc"), P("<b>grün</b>", "hc"), P("<b>gelb</b>", "hc"), P("<b>rot</b>", "hc"), P("<b>Wie übe ich?</b>", "hc")]] + [[P(t, "cell"), P("☐", "cellc"), P("☐", "cellc"), P("☐", "cellc"), ""] for t in b["themen"]]
        t = Table(rows, colWidths=[72 * mm, 14 * mm, 14 * mm, 14 * mm, FW - 114 * mm], rowHeights=[14] + [17] * len(b["themen"]))
        t.setStyle(TableStyle([("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#7a8ea6")), ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dbe7f5")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                               ("BACKGROUND", (1, 1), (1, -1), colors.HexColor("#e5f4e8")), ("BACKGROUND", (2, 1), (2, -1), colors.HexColor("#fff6d6")), ("BACKGROUND", (3, 1), (3, -1), colors.HexColor("#fbe3dc"))]))
        out.append(t)
    return out

def build_ab(t):
    n = t["n"]; zeile2 = f"Prozentrechnung · Termin {n} · Dienstag, Doppelstunde (90 Min.)"
    s = [kopf(zeile2, t["titel"]), P(f"Termin {n}: {t['titel']}", "h1"),
         P(f"1 Doppelstunde (90 Min.) · Prozentrechnung · Pluspunkt Grundwissen Mathematik, Kapitel „Prozent- und Zinsrechnung“ ab S. 116", "sub"),
         box("Das kann ich danach", ["☐ " + z for z in t["ziele"]]), Spacer(1, 4)]
    if t.get("abruf"):
        rows = [[P(f"<b>{i+1}</b>&nbsp; {q}", "cell"), P("= ______________", "cell")] for i, (q, a) in enumerate(t["abruf"])]
        ab = Table(rows, colWidths=[FW - 45 * mm, 45 * mm]); ab.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.HexColor("#bbbbbb")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
        s += [P("Abruf: Das weißt du schon (3 Minuten, ohne Taschenrechner)", "h2"), ab, Spacer(1, 3)]
    s.append(box("Merkkasten", t["merk"], "#e9f4ea", "#7fb58a"))
    for b_ in t["bild"]: s += [Spacer(1, 4), bild(b_)]
    if t.get("beispiel"):
        s += [Spacer(1, 4), box(t["beispiel"][0], t["beispiel"][1], "#fff8e1", "#e0b84d")]
    s += [Spacer(1, 3), box("Wortspeicher und Satzbausteine", [t["wort"], "Antwortsatz: „… sind …“ · „… beträgt …“ · „Das sind … %.“ · Gegeben: G = … · p = … · Gesucht: P"], "#eef3f8", "#a8bdd3")]
    for b_ in t["teile"]: s += block_flow(b_)
    s += [Spacer(1, 8), KeepTogether([box("Ich-kann-Check", ["☐ " + c for c in t["check"]], "#e8f0fa", "#7ea6d8")])]
    return s

def sol_flow(t):
    n = t["n"]; s = [kopf(f"Lösungen · Prozentrechnung · Termin {n}", t["titel"]), P(f"Lösungen Termin {n}: {t['titel']}", "h1"), Spacer(1, 3)]
    if t.get("abruf"):
        s.append(P("Abruf", "h2")); s.append(Table([[P(f"<b>{i+1}</b>", "sol"), P(a, "sol")] for i, (q, a) in enumerate(t["abruf"])], colWidths=[8 * mm, FW - 8 * mm]))
    for b in t["teile"]:
        s.append(P(b["titel"], "h2")); rows = []; pre = teil_prefix(b["titel"])
        if b["typ"] == "aufgaben":
            rows = [[P(f"<b>{pre}{i+1}</b>", "sol"), P(a.sol, "sol")] for i, a in enumerate(b["aufg"])]
        elif b["typ"] == "felder": rows = [[P(f"<b>{i+1}</b>", "sol"), P(x, "sol")] for i, x in enumerate(b["sol"])]
        elif b["typ"] == "tabelle": rows = [[P(f"<b>{i+1}</b>", "sol"), P(" · ".join(r), "sol")] for i, r in enumerate(b["sol"])]
        elif b["typ"] == "blitz": rows = [[P(f"<b>{i+1}</b>", "sol"), P(f"{q} = <b>{a}</b>", "sol")] for i, (q, a) in enumerate(b["blitz"])]
        elif b["typ"] == "tabellefrei": rows = [[P("–", "sol"), P("Individuell: Fehlertyp und richtigen Rechenweg mit der Musterlösung der Übungsklausur besprechen.", "sol")]]
        elif b["typ"] == "lernplan": rows = [[P("–", "sol"), P("Individuell. Rote und gelbe Themen zuerst: passendes Arbeitsblatt (Teil A und B) und Online-Spiel wiederholen.", "sol")]]
        if rows:
            tb = Table(rows, colWidths=[9 * mm, FW - 9 * mm]); tb.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.HexColor("#c8d2de")), ("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2)])); s.append(tb)
    return s

def main(only=None):
    from ab_inhalt import TERMINE
    for t in TERMINE:
        if only and t["n"] not in only: continue
        foot = f"Fachkräfte für Lagerlogistik · Mathematik · Prozentrechnung · Termin {t['n']}: {t['titel']}"
        doc_build(os.path.join(OUT, f"Fachlager_Prozent_T{t['n']:02d}_Arbeitsblatt.pdf"), build_ab(t), foot)
        doc_build(os.path.join(OUT, f"Fachlager_Prozent_T{t['n']:02d}_Loesungen.pdf"), sol_flow(t), foot + " · Lösungen")
        print("ok", t["n"])

if __name__ == "__main__":
    main([int(x) for x in sys.argv[1:]] or None)
