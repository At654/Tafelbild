# -*- coding: utf-8 -*-
"""Word-Bausteine für Arbeitsblätter, Einstiege und Arbeiten (Englisch 13–20)."""
import random, subprocess
from pathlib import Path
from docx import Document
from docx.shared import Pt, Mm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

LOGO = Path(__file__).with_name("kla_logo.png")
BLAU = RGBColor(0x1F, 0x4E, 0x79)
ROT = RGBColor(0xC0, 0x00, 0x00)


def mische(liste, seed):
    l = list(liste)
    r = random.Random(str(seed))
    for _ in range(20):
        r.shuffle(l)
        if l != list(liste) or len(l) < 2:
            break
    return l


def doc(fuss="", quer=False):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = (Mm(297), Mm(210)) if quer else (Mm(210), Mm(297))
    s.left_margin = s.right_margin = Mm(18)
    s.top_margin = Mm(12)
    s.bottom_margin = Mm(12)
    s.footer_distance = Mm(6)
    st = d.styles["Normal"]
    st.font.name = "Arial"
    st.element.rPr.rFonts.set(qn("w:cs"), "Arial")
    st.font.size = Pt(11)
    st.paragraph_format.space_after = Pt(2)
    st.paragraph_format.space_before = Pt(0)
    if fuss:
        p = s.footer.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        r = p.add_run(fuss)
        r.font.size = Pt(7)
        r.font.color.rgb = RGBColor(0x80, 0x80, 0x80)
    return d


def absatz(ziel, text="", fett=False, groesse=None, farbe=None, mitte=False, vor=0, nach=2, kursiv=False, zusammen=False):
    p = ziel.add_paragraph()
    f = p.paragraph_format
    f.space_before, f.space_after = Pt(vor), Pt(nach)
    f.keep_with_next = zusammen
    if mitte:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if text:
        r = p.add_run(text)
        r.bold, r.italic = fett, kursiv
        if groesse:
            r.font.size = Pt(groesse)
        if farbe:
            r.font.color.rgb = farbe
    return p


def _schattiere(zelle, farbe):
    sh = OxmlElement("w:shd")
    sh.set(qn("w:val"), "clear")
    sh.set(qn("w:fill"), farbe)
    zelle._tc.get_or_add_tcPr().append(sh)


def rtl(p):
    p._p.get_or_add_pPr().append(OxmlElement("w:bidi"))
    for r in p.runs:
        r._r.get_or_add_rPr().append(OxmlElement("w:rtl"))


def _nicht_teilen(t):
    n = len(t.rows)
    for i, row in enumerate(t.rows):
        row._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))
        if i < n - 1:
            for c in row.cells:
                for p in c.paragraphs:
                    p.paragraph_format.keep_with_next = True


def breiten_setzen(t, breiten):
    t.autofit = False
    for g, b in zip(t._tbl.tblGrid.findall(qn("w:gridCol")), breiten):
        g.set(qn("w:w"), str(int(b * 56.693)))
    for row in t.rows:
        for c, b in zip(row.cells, breiten):
            c.width = Mm(b)


def tabelle(d, zeilen, breiten, kopf=True, groesse=10.5, farbe="DCE9F5", rahmen=True, arabisch=()):
    t = d.add_table(rows=len(zeilen), cols=len(breiten))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    if rahmen:
        t.style = "Table Grid"
    for i, z in enumerate(zeilen):
        for j, wert in enumerate(z):
            c = t.cell(i, j)
            c.width = Mm(breiten[j])
            p = c.paragraphs[0]
            p.paragraph_format.space_after = Pt(1)
            rot = isinstance(wert, tuple)
            r = p.add_run(wert[0] if rot else str(wert))
            r.font.size = Pt(groesse)
            if rot:
                r.font.color.rgb = ROT
            if kopf and i == 0:
                r.bold = True
                _schattiere(c, farbe)
            elif j in arabisch:
                rtl(p)
    breiten_setzen(t, breiten)
    _nicht_teilen(t)
    return t


def kasten(d, titel, zeilen, farbe="EAF1FB", breite=174):
    t = d.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    c = t.cell(0, 0)
    c.width = Mm(breite)
    _schattiere(c, farbe)
    p = c.paragraphs[0]
    p.paragraph_format.space_after = Pt(1)
    r = p.add_run(titel)
    r.bold, r.font.size, r.font.color.rgb = True, Pt(10), BLAU
    for z in zeilen:
        q = c.add_paragraph()
        q.paragraph_format.space_after = Pt(0)
        q.add_run(z).font.size = Pt(10)
    breiten_setzen(t, [breite])
    _nicht_teilen(t)
    absatz(d, nach=0).paragraph_format.line_spacing = 0.6


def linien(d, n, loesung=None):
    if loesung:
        absatz(d, loesung, farbe=ROT, groesse=10.5, nach=4)
        return
    for i in range(n):
        p = absatz(d, vor=13, nach=0, zusammen=i < n - 1)
        b = OxmlElement("w:pBdr")
        u = OxmlElement("w:bottom")
        u.set(qn("w:val"), "single")
        u.set(qn("w:sz"), "4")
        u.set(qn("w:color"), "808080")
        b.append(u)
        # eigener Rahmen je Zeile: unterschiedlicher rechter Einzug verhindert das Zusammenfassen
        p.paragraph_format.right_indent = Pt(i % 2)
        p._p.get_or_add_pPr().insert(1, b)


def kopf_blatt(d, titel, untertitel, art):
    t = d.add_table(rows=1, cols=3)
    t.style = "Table Grid"
    for c, b in zip(t.rows[0].cells, (44, 98, 32)):
        c.width = Mm(b)
    breiten_setzen(t, (44, 98, 32))
    l, m, r = t.rows[0].cells
    l.paragraphs[0].add_run("Datum:\n\nName:").font.size = Pt(10.5)
    for i, (txt, fett, gr) in enumerate((("Englisch · English for Retail Sales", True, 11.5), (titel, False, 10.5), (art, True, 11))):
        p = m.paragraphs[0] if i == 0 else m.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        x = p.add_run(txt)
        x.bold, x.font.size = fett, Pt(gr)
    p = r.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(str(LOGO), width=Mm(22))
    if untertitel:
        absatz(d, untertitel, groesse=9, farbe=RGBColor(0x55, 0x55, 0x55), nach=4)
    else:
        absatz(d, nach=2)


def aufgabe(d, titel, anw="", stufe=""):
    p = absatz(d, titel, fett=True, groesse=12.5, farbe=BLAU, vor=7, nach=2, zusammen=True)
    if stufe:
        x = p.add_run("  " + stufe)
        x.font.size = Pt(9)
    if anw:
        absatz(d, anw, zusammen=True)


def pdf(d, ziel, arbeit):
    arbeit = Path(arbeit)
    arbeit.mkdir(parents=True, exist_ok=True)
    ziel = Path(ziel)
    dx = arbeit / (ziel.stem + ".docx")
    d.save(dx)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(ziel.parent), str(dx)],
                   check=True, stdout=subprocess.DEVNULL)
    return ziel
