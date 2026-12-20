#!/usr/bin/env python3
"""Ergänzt in den mehrsprachigen Selbsttests LF5-10 die Übersetzungen der Erklärungen und Fehlertypen
(Ergebnisbildschirm, AR · VI · TR · ES · PT · RU) und erweitert das Übersetzungs-Skript im Ergebnis.
Quelle: ergebnis.txt (deutsch|ar|vi|tr|es|pt|ru). Vorher: node tools/selbsttest-pruefung/ergebnis_tr/fehlende.js
Aufruf aus dem Repo-Hauptordner: python3 tools/selbsttest-pruefung/ergebnis_tr/anwenden.py"""
import json, re, pathlib, sys

HERE = pathlib.Path(__file__).parent
REPO = HERE.parents[2]
LK = ["ar", "vi", "tr", "es", "pt", "ru"]

OLD = 'var ft=lo.querySelector(".ft");if(ft&&/nicht beantwortet/.test(ft.textContent))add(ft,T("nicht beantwortet"),"after");}'
NEW = ('var ft=lo.querySelector(".ft");if(ft){var fx=ft.textContent.replace(/^Fehlertyp:\\s*/,"").trim();'
       'var ftt=T(fx);if(ftt)add(ft,(fx==="nicht beantwortet"?"":T("Fehlertyp")+": ")+ftt,"after");}'
       'var tn=[];for(var q=0;q<lo.childNodes.length;q++){if(lo.childNodes[q].nodeType===3&&lo.childNodes[q].nodeValue.trim())tn.push(lo.childNodes[q].nodeValue.trim());}'
       'if(tn.length>1){var et=T(tn[tn.length-1]);if(et)add(lo,et);}}')

WORT = {
    "Modul": ["الوحدة", "Mô-đun", "Modül", "Módulo", "Módulo", "Модуль"],
    "LB S.": ["الكتاب المدرسي ص.", "SGK tr.", "Ders kitabı s.", "Libro de texto p.", "Manual p.", "Учебник, с."],
    "Lehrbuch S.": ["الكتاب المدرسي ص.", "SGK tr.", "Ders kitabı s.", "Libro de texto p.", "Manual p.", "Учебник, с."],
    "LF": ["مجال التعلّم", "lĩnh vực học tập", "öğrenme alanı", "campo de aprendizaje", "campo de aprendizagem", "учебная область"],
}
NIE = ["أبدًا", "Không bao giờ", "Asla", "Nunca", "Nunca", "Никогда"]
ALT = ["قديم", "cũ", "eski", "antiguo", "antigo", "старая цена"]


def muster(s):
    """Texte, die nur aus einem Wort und Zahlen/Paragrafen bestehen, regelbasiert übersetzen."""
    m = re.match(r"^(Modul|LB S\.|Lehrbuch S\.|LF)\s+(.*)$", s)
    if m and re.match(r"^[\d.,–; ]+\.?$", m.group(2)):
        return [w + " " + m.group(2) for w in WORT[m.group(1)]]
    m = re.match(r"^Nie · (.*)$", s)
    if m:
        return [w + " · " + m.group(1) for w in NIE]
    m = re.match(r"^alt = (.*)$", s)
    if m:
        return [w + " = " + m.group(1) for w in ALT]
    return None


def lade():
    d = {}
    for l in (HERE / "ergebnis.txt").read_text(encoding="utf-8").splitlines():
        if l.strip():
            p = l.split("|")
            assert len(p) == 7, l
            d[p[0]] = p[1:]
    return d


def main():
    tr = lade()
    je = json.load(open("/tmp/fehlende_je_datei.json", encoding="utf-8"))
    geaendert, ohne = 0, set()
    for f, fehlt in je.items():
        pfad = REPO / f
        t = pfad.read_text(encoding="utf-8")
        i = t.find("var TRN=")
        d, e = json.JSONDecoder().raw_decode(t, i + 8)
        assert t[i + 8:e] == json.dumps(d, ensure_ascii=False), f
        neu = 0
        for s in fehlt:
            v = tr.get(s) or muster(s)
            if not v:
                ohne.add(s)
                continue
            if s not in d:
                d[s] = v
                neu += 1
        t = t[:i + 8] + json.dumps(d, ensure_ascii=False) + t[e:]
        if OLD in t:
            t = t.replace(OLD, NEW)
        elif NEW not in t:
            sys.exit("Überlagerungs-Skript nicht gefunden in " + f)
        pfad.write_text(t, encoding="utf-8")
        geaendert += 1
    print(geaendert, "Dateien; ohne Übersetzung:", sorted(ohne))


main()
