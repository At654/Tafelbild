# Inhalte der 10 Live-Einstiege (Smartboard + Handys). Zahlen und Rechenwege wie in den Arbeitsblättern.
from fractions import Fraction as F
from lib import *
import random

# ---- Wörter: einfache Erklärung + Übersetzung (VI PT AR ES UK; kein Tigrinya) ---------------------------------------
W = {
 "grundwert": ("Grundwert G", "Das Ganze. Es sind immer 100 %.", "1.200 Plätze im Lager = 100 %.", dict(vi="giá trị gốc (cả khối, 100 %)", pt="valor base (o todo, 100 %)", ar="القيمة الأساسية (الكل، 100 %)", es="valor base (el total, 100 %)", uk="основа (ціле, 100 %)")),
 "prozentwert": ("Prozentwert P", "Der Teil vom Ganzen.", "900 Plätze sind belegt.", dict(vi="giá trị phần trăm (phần)", pt="valor percentual (a parte)", ar="القيمة النسبية (الجزء)", es="valor porcentual (la parte)", uk="відсоткове значення (частина)")),
 "prozentsatz": ("Prozentsatz p", "Die Zahl vor dem %-Zeichen.", "75 % der Plätze sind belegt.", dict(vi="tỷ lệ phần trăm", pt="taxa percentual", ar="النسبة المئوية", es="porcentaje (tasa)", uk="відсоткова ставка (відсоток)")),
 "prozent": ("Prozent", "„Von Hundert“. 1 % ist 1 von 100.", "50 % = die Hälfte.", dict(vi="phần trăm", pt="por cento", ar="بالمئة (٪)", es="por ciento", uk="відсоток")),
 "bruch": ("Bruch", "Ein Teil vom Ganzen als Zahl: oben Zähler, unten Nenner.", "3/4 = drei von vier Teilen.", dict(vi="phân số", pt="fração", ar="كسر", es="fracción", uk="дріб")),
 "dezimal": ("Dezimalzahl", "Eine Zahl mit Komma.", "3/4 = 0,75.", dict(vi="số thập phân", pt="número decimal", ar="عدد عشري", es="número decimal", uk="десятковий дріб")),
 "probe": ("Probe", "Du prüfst, ob das Ergebnis passt.", "35 % von 2.400 muss kleiner als 2.400 sein.", dict(vi="thử lại (kiểm tra)", pt="verificação", ar="التحقق", es="comprobación", uk="перевірка")),
 "faktor": ("Faktor", "Die Zahl, mit der du malnimmst.", "+19 % → Faktor 1,19.", dict(vi="hệ số", pt="fator", ar="معامل", es="factor", uk="множник")),
 "rabatt": ("Rabatt", "Preisnachlass. Es wird billiger.", "25 % Rabatt auf 80 € → 60 €.", dict(vi="giảm giá", pt="desconto", ar="خصم", es="descuento", uk="знижка")),
 "skonto": ("Skonto", "Nachlass, wenn du schnell bezahlst.", "3 % Skonto auf 1.200 € → 1.164 €.", dict(vi="chiết khấu thanh toán sớm (Skonto)", pt="desconto por pagamento antecipado (Skonto)", ar="خصم الدفع المبكر (Skonto)", es="descuento por pronto pago (Skonto)", uk="знижка за дострокову оплату (Skonto)")),
 "aufschlag": ("Aufschlag", "Es wird teurer.", "40 % Aufschlag auf 50 € → 70 €.", dict(vi="phụ phí (tăng giá)", pt="acréscimo", ar="زيادة (علاوة)", es="recargo", uk="надбавка")),
 "mwst": ("Mehrwertsteuer (MwSt)", "Steuer auf den Preis. Meist 19 %.", "Netto 100 € → Brutto 119 €.", dict(vi="thuế giá trị gia tăng (MwSt)", pt="imposto sobre o valor acrescentado (IVA)", ar="ضريبة القيمة المضافة", es="impuesto sobre el valor añadido (IVA)", uk="податок на додану вартість (ПДВ)")),
 "netto": ("netto", "Preis ohne Mehrwertsteuer.", "100 € netto.", dict(vi="chưa gồm thuế (net)", pt="líquido (sem imposto)", ar="الصافي (بدون ضريبة)", es="neto (sin impuesto)", uk="нетто (без податку)")),
 "brutto": ("brutto", "Preis mit Mehrwertsteuer.", "119 € brutto.", dict(vi="đã gồm thuế (brutto)", pt="bruto (com imposto)", ar="الإجمالي (مع الضريبة)", es="bruto (con impuesto)", uk="брутто (з податком)")),
 "zunahme": ("Zunahme", "Es wird mehr.", "Aufträge: 1.250 → 1.500.", dict(vi="tăng", pt="aumento", ar="زيادة", es="aumento", uk="збільшення")),
 "abnahme": ("Abnahme", "Es wird weniger.", "Retouren: 80 → 60.", dict(vi="giảm", pt="diminuição", ar="انخفاض", es="disminución", uk="зменшення")),
 "ppunkt": ("Prozentpunkt", "Der Abstand zwischen zwei Prozentzahlen.", "60 % → 75 % = +15 Prozentpunkte.", dict(vi="điểm phần trăm", pt="ponto percentual", ar="نقطة مئوية", es="punto porcentual", uk="відсотковий пункт")),
 "kennzahl": ("Kennzahl", "Eine Zahl, die etwas im Lager misst. Meist in Prozent.", "Auslastung = belegt : alle.", dict(vi="chỉ số", pt="indicador", ar="مؤشر", es="indicador", uk="показник")),
 "auslastung": ("Auslastung", "Wie voll ist das Lager?", "1.449 von 1.800 Plätzen = 80,5 %.", dict(vi="mức sử dụng", pt="taxa de ocupação", ar="نسبة الإشغال", es="grado de ocupación", uk="завантаженість")),
 "schwund": ("Schwund", "Ware, die verloren geht oder kaputtgeht.", "3.675 € Schwund bei 245.000 € Warenwert.", dict(vi="hao hụt", pt="quebra (perdas)", ar="الفاقد", es="merma", uk="втрати")),
 "kapital": ("Kapital K", "Das Geld, das angelegt oder geliehen wird.", "Kredit über 20.000 €.", dict(vi="vốn", pt="capital", ar="رأس المال", es="capital", uk="капітал")),
 "zins": ("Zinsen Z", "Der Preis für geliehenes Geld.", "6 % von 20.000 € = 1.200 € im Jahr.", dict(vi="tiền lãi", pt="juros", ar="الفائدة", es="interés", uk="відсотки")),
 "zinssatz": ("Zinssatz p", "Prozent pro Jahr.", "6 % pro Jahr.", dict(vi="lãi suất", pt="taxa de juro", ar="سعر الفائدة", es="tipo de interés", uk="відсоткова ставка")),
}

# ---- Hilfen für Fragen ---------------------------------------------------------------------------------------------
def qa(q, o, k, x, pro=False, pz=None, d=None):
    r = dict(q=q, o=o, k=k, x=x)
    if pro: r["pro"] = 1
    if pz: r["pz"] = pz
    if d: r["d"] = d
    return r
def pro(d): d["pro"] = 1; return d
def Qpw(ctx, G, p, u="", **kw): return quiz_from(mk("pw", ctx, G=G, p=p, u=u, **kw))
def Qps(ctx, P, G, u="", **kw): return quiz_from(mk("ps", ctx, P=P, G=G, u=u, **kw))
def Qgw(ctx, P, p, u="", **kw): return quiz_from(mk("gw", ctx, P=P, p=p, u=u, **kw))
def lad(*rows, arr=()): return dict(rows=[list(r) for r in rows], arrows=list(arr))
def poll(key, q, o, k, fe, fet, ll, x): return dict(key=key, q=q, o=o, k=k, fe=fe, fet=fet, lad=ll, x=x)
def gpp(items):
    """Blitz: Was ist gesucht? items: (text, 'G'|'P'|'p')"""
    O = ["G (das Ganze)", "P (der Teil)", "p (die Prozentzahl)"]; ix = {"G": 0, "P": 1, "p": 2}
    why = {"G": "Gesucht ist das Ganze (G). Gegeben: P und p.", "P": "Gesucht ist der Teil (P). Gegeben: G und p.", "p": "Gesucht ist die Prozentzahl (p). Gegeben: P und G."}
    return [[t, O, ix[k], why[k]] for t, k in items]
def chg_items(pairs):
    out = []
    for a, n in pairs:
        q = (F(n) - F(a)) / F(a) * 100; sg = "+" if q > 0 else "−"; c = f"{sg}{de(abs(q))} %"
        d = abs(F(n) - F(a)); wrong = [f"{sg}{de(rnd1(d / F(n) * 100))} %", f"{'−' if q > 0 else '+'}{de(abs(q))} %", f"{sg}{de(d)} %"]
        o = [c] + [w for w in wrong if w != c][:2]; random.Random(a).shuffle(o)
        out.append([f"{de(a)} → {de(n)}: Um wie viel Prozent?", o, o.index(c), f"Differenz {de(d)} : alt {de(a)} = {de(d / F(a))} → {c}."])
    return out

E = {}
# =========================== T1 ===========================
E[1] = dict(
 titel="Prozent im Lager", frage="Das Hochregal ist zu 75 % voll. Ist das fast leer, halb voll oder fast voll?",
 tr=dict(ar="الرف العالي ممتلئ بنسبة 75 %. هل هو شبه فارغ أم نصف ممتلئ أم شبه ممتلئ؟", vi="Kệ cao đã đầy 75 %. Gần trống, đầy một nửa hay gần đầy?", uk="Висотний стелаж заповнений на 75 %. Майже порожній, наполовину чи майже повний?", es="La estantería alta está llena al 75 %. ¿Casi vacía, a la mitad o casi llena?", pt="A estante alta está a 75 % cheia. Quase vazia, meio cheia ou quase cheia?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Fragen zu Anteilen im Lager. Tippt am Handy eure Vermutung. Rechnen im Kopf ist erlaubt.",
 poll=[poll("w1", "Ein Hochregal hat 1.200 Plätze. 900 sind belegt. Wie viel Prozent sind das ungefähr?", ["25 %", "50 %", "75 %", "90 %"], 2, 3, "haben 90 % gewählt (die 900 als Prozent gelesen).",
            lad(["1.200 Plätze → 100 %", "das Ganze"], ["300 Plätze → 25 %", "ein Viertel"], ["900 Plätze → 75 %", "drei Viertel"], arr=[": 4", "· 3"]), "900 von 1.200 = 3/4 = 0,75 = 75 %."),
       poll("w2", "Von 50 Paletten sind 10 beschädigt. Wie viel Prozent sind das?", ["5 %", "10 %", "20 %", "50 %"], 2, 1, "haben einfach 10 % gewählt (die Zahl übernommen).",
            lad(["50 Paletten → 100 %", "das Ganze"], ["1 Palette → 2 %", "100 : 50 = 2"], ["10 Paletten → 20 %", "10 · 2 %"], arr=[": 50", "· 10"]), "1 Palette sind 2 %. 10 Paletten sind 20 %.")],
 stat=dict(label="die Zahl aus der Aufgabe einfach als Prozent genommen", bar="Zahl übernommen", expl="Das geht nicht. Prozent sagt immer: von Hundert. Wir müssen das Ganze auf 100 umrechnen."),
 begTitle="Wie geht das richtig? Anteile und Prozent", begKurz="Anteile und Prozent",
 steps=[["1", "Das Ganze bestimmen", "Grundwert G", "Das Ganze sind alle Plätze: 1.200 Plätze = 100 %."], ["2", "Den Teil bestimmen", "Prozentwert P", "Der Teil sind die belegten Plätze: 900 Plätze."],
        ["3", "Als Bruch schreiben und kürzen", "Anteil", "900/1.200 = 3/4."], ["4", "In Prozent umwandeln", "Prozentsatz p", "3 : 4 = 0,75 → · 100 = 75 %. Antwort: 75 % der Plätze sind belegt."]],
 stepsEnd="<b>Prozent heißt „von Hundert“.</b> 75 % = 75/100 = 0,75 = 3/4.",
 hinge=qa("Wie wandelst du den Bruch 3/4 in Prozent um?", ["3 · 4 = 12", "3 : 4 = 0,75 · 100 = 75 %", "3 + 4 = 7 %"], 1, "Zähler durch Nenner: 3 : 4 = 0,75. Dann mal 100 = 75 %."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Umwandel-Blitz: 6 Fragen, 15 Sekunden pro Frage.",
 falle=dict(q="Was ist größer: 1/4 oder 20 %?", o=["1/4", "20 %", "beide gleich"], k=0, fe=1, fet="haben 20 % gewählt (1/4 mit der Zahl 4 verwechselt).", hint="Zwei Begründungen einsammeln: Warum 20 %? Warum 1/4? Dann auflösen.", x="1/4 = 0,25 = 25 %. 25 % ist größer als 20 %.", pz="Wie viel Prozent ist 1/8? Wie rechnest du das im Kopf?"),
 blitzName="Umwandel-Blitz",
 blitz=[["1/2 in Prozent?", ["25 %", "50 %", "75 %"], 1, "1/2 = 0,5 = 50 %."], ["0,25 in Prozent?", ["2,5 %", "25 %", "0,25 %"], 1, "0,25 · 100 = 25 %."], ["Wie viel ist 3/4 in Prozent?", ["34 %", "75 %", "7,5 %"], 1, "3 : 4 = 0,75 = 75 %."],
        ["10 % als Bruch?", ["1/100", "1/10", "10/1"], 1, "10 % = 10/100 = 1/10."], ["Wie viel Prozent ist 1/5?", ["15 %", "20 %", "5 %"], 1, "1 : 5 = 0,2 = 20 %."], ["0,6 in Prozent?", ["6 %", "60 %", "0,6 %"], 1, "0,6 · 100 = 60 %."]],
 merk=["<b>Prozent</b> heißt „von Hundert“. 1 % = 1/100 = 0,01.", "<span class='term'>Grundwert G</span> = das Ganze (100 %) · <span class='term'>Prozentwert P</span> = der Teil · <span class='term'>Prozentsatz p</span> = die Zahl vor dem %-Zeichen.",
       "Bruch → Dezimalzahl: <b>Zähler : Nenner</b>. Dezimalzahl → Prozent: <b>· 100</b>.", "Kopfrechnen: 50 % = die Hälfte · 25 % = ein Viertel · 10 % = : 10 · 1 % = : 100."],
 bild=dict(kind="hunderter", n=35, titel="35 von 100 Feldern = 35/100 = 0,35 = 35 %"), leiter2=None, weiter="Weiter im Arbeitsblatt: Termin 1 – Anteile und Prozente.",
 quiz=[qa("Wiederholung (Dreisatz): 4 Paletten kosten 180 €. Was kosten 7 Paletten?", ["252 €", "315 €", "720 €", "45 €"], 1, "180 € : 4 = 45 € für 1 Palette. 45 € · 7 = 315 €."),
       qa("Wie schreibst du 3/4 als Prozent?", ["34 %", "75 %", "7,5 %", "43 %"], 1, "3 : 4 = 0,75 → · 100 = 75 %."), qa("Wie schreibst du 0,2 als Prozent?", ["2 %", "0,2 %", "20 %", "200 %"], 2, "0,2 · 100 = 20 %."),
       qa("Wie schreibst du 40 % als gekürzten Bruch?", ["2/5", "4/5", "1/4", "40/1"], 0, "40/100 = 2/5 (durch 20 kürzen)."),
       qa("„Von 2.000 Teilen sind 3,5 % beschädigt.“ Was ist der Grundwert G?", ["3,5 %", "2.000 Teile", "die beschädigten Teile", "70 Teile"], 1, "Das Ganze sind alle Teile: G = 2.000 Teile (100 %)."),
       qa("Wie viel sind 10 % von 450?", ["4,5", "45", "450", "4.500"], 1, "10 % = durch 10: 450 : 10 = 45."),
       qa("Wie viel Prozent sind 3/8? (Taschenrechner erlaubt)", ["33,3 %", "37,5 %", "38 %", "83 %"], 1, "3 : 8 = 0,375 → · 100 = 37,5 %.", pro=True),
       qa("Was bedeuten 120 %?", ["weniger als das Ganze", "genau das Ganze", "mehr als das Ganze", "die Hälfte"], 2, "100 % ist das Ganze. 120 % ist mehr: 120/100 = 1,2.", pro=True)],
 worte=["prozent", "grundwert", "prozentwert", "prozentsatz", "bruch", "dezimal"])

# =========================== T2 ===========================
E[2] = dict(
 titel="Prozent im Lager: Prozentwert", frage="Das Lager hat 2.400 m². 35 % davon sind Regalfläche. Sind das mehr oder weniger als 1.000 m²?",
 tr=dict(ar="يبلغ حجم المستودع 2400 م². 35 % منها مساحة رفوف. هل هذا أكثر أم أقل من 1000 م²؟", vi="Kho rộng 2.400 m². 35 % là diện tích kệ. Nhiều hơn hay ít hơn 1.000 m²?", uk="Склад має 2 400 м². 35 % – площа стелажів. Це більше чи менше за 1 000 м²?", es="El almacén tiene 2.400 m². El 35 % es superficie de estanterías. ¿Más o menos de 1.000 m²?", pt="O armazém tem 2.400 m². 35 % é área de prateleiras. É mais ou menos de 1.000 m²?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Fragen. Tippt am Handy eure Vermutung. Rechnen im Kopf ist erlaubt.",
 poll=[poll("w1", "Ein Lager hat 2.400 m². 35 % sind Regalfläche. Wie viele m² sind das ungefähr?", ["2.435 m²", "840 m²", "8.400 m²", "84 m²"], 1, 0, "haben „plus“ gerechnet (2.400 + 35).",
            lad(["100 % → 2.400 m²", "gegeben"], ["1 % → 24 m²", "Schluss auf 1 %"], ["35 % → 840 m²", "Schluss auf das Gesuchte"], arr=[": 100", "· 35"]), "2.400 m² : 100 = 24 m² für 1 %. 24 m² · 35 = 840 m²."),
       poll("w2", "Eine Lieferung wiegt 1.250 kg. 1,2 % Schwund. Wie viel kg Schwund sind das ungefähr?", ["1,2 kg", "15 kg", "150 kg", "1.250 kg"], 1, 2, "haben 12 % statt 1,2 % gerechnet (Komma verrutscht).",
            lad(["100 % → 1.250 kg", "gegeben"], ["1 % → 12,5 kg", "Schluss auf 1 %"], ["1,2 % → 15 kg", "Schluss auf das Gesuchte"], arr=[": 100", "· 1,2"]), "1.250 kg : 100 = 12,5 kg für 1 %. 12,5 kg · 1,2 = 15 kg.")],
 stat=dict(label="mit „plus“ oder falschem Komma gerechnet", bar="falsch gerechnet", expl="Das passt nicht. 35 % sind ein <b>Teil</b> von 2.400. Wir rechnen: erst auf 1 %, dann auf p %."),
 begTitle="Wie rechnet man den Prozentwert richtig?", begKurz="Prozentwert berechnen",
 steps=[["1", "Gegeben aufschreiben", "G und p", "G = 2.400 m² (= 100 %). p = 35 %. Gesucht ist P."], ["2", "Schluss auf 1 %", "G : 100", "1 % = 2.400 m² : 100 = 24 m²."], ["3", "Schluss auf p %", "· p", "35 % = 24 m² · 35 = 840 m²."],
        ["4", "Antwortsatz und Probe", "", "Antwort: 840 m² sind Regalfläche. Probe: 35 % ist weniger als 100 %, also muss P kleiner als G sein. Das stimmt."]],
 stepsEnd="<b>Kurzform:</b> P = G · p : 100. Hier: 2.400 · 35 : 100 = 840.",
 hinge=qa("Eine Palette wiegt 240 kg. 5 % sind Verpackung. Was rechnest du zuerst?", ["240 : 100", "240 · 5", "240 + 5"], 0, "Zuerst auf 1 %: 240 kg : 100 = 2,4 kg. Dann mal 5 = 12 kg."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Blitz: Was ist gesucht? 6 Fragen, 15 Sekunden.",
 falle=dict(q="Was ist größer: 50 % von 80 oder 80 % von 50?", o=["50 % von 80", "80 % von 50", "beide gleich"], k=2, fe=1, fet="haben 80 % von 50 gewählt (die größere Prozentzahl).", hint="Zwei Begründungen einsammeln. Dann rechnen lassen: 50 % von 80 = ? und 80 % von 50 = ?", x="50 % von 80 = 40. 80 % von 50 = 40. Beim Malnehmen ist die Reihenfolge egal.", pz="Warum gilt das immer? Schreibe: p · G : 100 und G · p : 100."),
 blitzName="Blitz: Was ist gesucht?",
 blitz=gpp([("Ein Lager hat 800 m². 25 % sind Büro. Wie viele m²?", "P"), ("18 von 24 Mitarbeitern sind geschult. Wie viel Prozent?", "p"), ("Von 500 Paketen sind 10 % beschädigt. Wie viele?", "P"),
            ("12 Kartons sind 5 % der Lieferung. Wie groß ist die Lieferung?", "G"), ("1.500 von 2.000 Plätzen sind belegt. Wie viel Prozent?", "p"), ("20 % von 350 €. Wie viel Euro?", "P")]),
 merk=["Gesucht ist der <span class='term'>Teil P</span>. Gegeben: das Ganze G und die Prozentzahl p.", "<b>Weg 1:</b> 100 % = G → 1 % = G : 100 → p % = (G : 100) · p.", "<b>Weg 2 (Formel):</b> P = G · p : 100.", "<b>Probe:</b> p kleiner als 100 % → P kleiner als G."],
 bild=dict(kind="streifen", g="2.400 m²", pw="840 m²", p=35, ptxt="35 %", titel="35 % von 2.400 m² = 840 m²"), leiter2=lad(["100 % → 2.400 m²", ""], ["1 % → 24 m²", ""], ["35 % → 840 m²", ""], arr=[": 100", "· 35"]),
 weiter="Weiter im Arbeitsblatt: Termin 2 – Prozentwert berechnen.",
 quiz=[qa("Wiederholung (Termin 1): Wie viel Prozent sind 4 von 16?", ["4 %", "25 %", "40 %", "12 %"], 1, "4 von 16 = 1/4 = 0,25 = 25 %."),
       Qpw("Ein Lager hat {G} Hallenfläche. {p} % davon sind Büro. Wie viele m² sind das?", 800, 10, "m²"), Qpw("Eine Lieferung hat {G}. {p} % sind beschädigt. Wie viele Kartons?", 500, 20, "Kartons"),
       Qpw("Eine Palette wiegt {G}. {p} % davon sind Verpackung. Wie viele kg?", 240, 5, "kg"), Qpw("Das Lager führt {G}. {p} % sind Schnelldreher. Wie viele Artikel?", 1200, 35, "Artikel"),
       Qpw("Der Tank eines Staplers fasst {G}. Er ist zu {p} % gefüllt. Wie viele Liter?", 80, 65, "l"),
       pro(Qpw("Eine Lieferung wiegt {G}. Der Schwund beträgt {p} %. Wie viele kg Schwund?", 1250, F(6, 5), "kg")),
       pro(qa("2.400 m², davon 35 % Regalfläche. 40 % der Regalfläche sind Tiefkühlbereich. Wie viele m² Tiefkühlbereich?", ["336 m²", "840 m²", "960 m²", "1.440 m²"], 0, "35 % von 2.400 = 840 m². 40 % von 840 = 336 m².", pz="Wie viel Prozent der ganzen Fläche sind das? 336 : 2.400 · 100 = 14 %."))],
 worte=["prozentwert", "grundwert", "prozentsatz", "probe"])

# =========================== T3 ===========================
E[3] = dict(
 titel="Prozent im Lager: Prozentsatz", frage="48 von 640 Positionen sind falsch gepackt. Ist das viel oder wenig?",
 tr=dict(ar="48 من أصل 640 بندًا تم تعبئتها بشكل خاطئ. هل هذا كثير أم قليل؟", vi="48 trong 640 mặt hàng bị đóng gói sai. Nhiều hay ít?", uk="48 із 640 позицій упаковано неправильно. Це багато чи мало?", es="48 de 640 posiciones están mal embaladas. ¿Es mucho o poco?", pt="48 de 640 posições estão mal embaladas. É muito ou pouco?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Quoten aus dem Lager. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "Von 640 Positionen sind 48 falsch. Wie hoch ist die Fehlerquote ungefähr?", ["0,075 %", "7,5 %", "75 %", "13,3 %"], 1, 0, "haben 0,075 % gewählt („· 100“ vergessen).",
            lad(["48 : 640 = 0,075", "Teil : Ganzes"], ["0,075 · 100", "mal 100"], ["= 7,5 %", "Fehlerquote"], arr=["", ""]), "48 : 640 = 0,075 → · 100 = 7,5 %."),
       poll("w2", "Ein Lager hat 1.800 Plätze. 1.449 sind belegt. Wie hoch ist die Auslastung ungefähr?", ["50 %", "65 %", "80 %", "95 %"], 2, None, "", lad(["1.449 : 1.800 = 0,805", "Teil : Ganzes"], ["0,805 · 100", "mal 100"], ["= 80,5 %", "Auslastung"], arr=["", ""]), "1.449 : 1.800 = 0,805 → 80,5 %.")],
 stat=dict(label="das „· 100“ vergessen", bar="· 100 vergessen", expl="0,075 ist noch keine Prozentzahl. Prozent heißt von Hundert: Wir rechnen · 100."),
 begTitle="Wie rechnet man den Prozentsatz richtig?", begKurz="Prozentsatz berechnen",
 steps=[["1", "Gegeben aufschreiben", "G und P", "G = 640 Positionen (alle). P = 48 (die Fehler). Gesucht ist p."], ["2", "Teil durch Ganzes", "P : G", "48 : 640 = 0,075."], ["3", "Mal 100", "· 100", "0,075 · 100 = 7,5 %."],
        ["4", "Antwortsatz und Probe", "", "Antwort: Die Fehlerquote beträgt 7,5 %. Probe: 10 % von 640 wären 64. 48 ist weniger, also unter 10 %. Das stimmt."]],
 stepsEnd="<b>Kurzform:</b> p = P : G · 100. Erst Teil durch Ganzes, dann mal 100.",
 hinge=qa("Von 50 Paketen sind 5 beschädigt. Was rechnest du als Erstes?", ["5 : 50", "50 : 5", "5 · 50"], 0, "Teil durch Ganzes: 5 : 50 = 0,1. Dann mal 100 = 10 %."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Quoten-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="Ein Stapler war an 3 von 5 Tagen im Einsatz. Wie viel Prozent der Tage?", o=["3 %", "35 %", "60 %"], k=2, fe=0, fet="haben 3 % gewählt (die Zahl übernommen).", hint="Zwei Begründungen einsammeln. Dann: 3 : 5 = ?", x="3 : 5 = 0,6 → · 100 = 60 %.", pz="Wie viel Prozent der Tage steht er still?"),
 blitzName="Quoten-Blitz: unter oder über 50 %?",
 blitz=[["Unter, genau oder über 50 %? "+t, ["unter 50 %", "genau 50 %", "über 50 %"], k, x] for t, k, x in [("30 von 80 Paketen", 0, "30 : 80 = 37,5 % → unter 50 %."), ("60 von 120 Plätzen", 1, "60 : 120 = 50 %."), ("90 von 100 Teilen", 2, "90 : 100 = 90 % → über 50 %."),
         ("7 von 50 Kartons", 0, "7 : 50 = 14 % → unter 50 %."), ("26 von 40 Aufträgen", 2, "26 : 40 = 65 % → über 50 %."), ("45 von 90 Positionen", 1, "45 : 90 = 50 %.")]],
 merk=["Gesucht ist die <span class='term'>Prozentzahl p</span>. Gegeben: Teil P und Ganzes G.", "<b>p = P : G · 100.</b> Erst Teil durch Ganzes, dann mal 100.", "<b>Quoten:</b> Fehlerquote · Retourenquote · Auslastung · Schwundquote – alle sind Teil : Ganzes.", "<b>Probe:</b> P kleiner als G → p unter 100 %."],
 bild=dict(kind="streifen", g="640 Positionen", pw="48 Fehler", p=7.5, ptxt="7,5 %", titel="48 von 640 = 7,5 %"), leiter2=None, weiter="Weiter im Arbeitsblatt: Termin 3 – Prozentsatz berechnen.",
 quiz=[qa("Wiederholung (Termin 2): Wie viel sind 20 % von 350 kg?", ["7 kg", "70 kg", "700 kg", "17,5 kg"], 1, "350 kg : 100 = 3,5 kg für 1 %. 3,5 kg · 20 = 70 kg."),
       Qps("Ein Lager hat {G}. {Pn} sind belegt. Wie viel Prozent sind belegt?", 50, 200, "Plätze"), Qps("Von {G} sind {Pn} beschädigt. Wie viel Prozent?", 40, 400, "Kartons"),
       Qps("Von {G} sind {Pn} Retouren. Wie viel Prozent?", 100, 500, "Paketen"), Qps("Von {G} wurden {Pn} komplett am gleichen Tag geliefert. Wie hoch ist die Liefertreue?", 1175, 1250, "Aufträgen"),
       Qps("Der Warenwert beträgt {G}. Der Schwund beträgt {P}. Wie hoch ist die Schwundquote?", 3675, 245000, "€"),
       pro(qa("Woche 1: 40 Fehler bei 1.600 Positionen. Woche 2: 24 Fehler bei 1.200 Positionen. Welche Woche war besser?", ["Woche 1 (40 Fehler)", "Woche 2 (2 % statt 2,5 %)", "beide gleich", "nicht vergleichbar"], 1, "Woche 1: 40 : 1.600 = 2,5 %. Woche 2: 24 : 1.200 = 2 %. Weniger Prozent ist besser.")),
       pro(qa("Sind 17 von 90 mehr oder weniger als 20 %?", ["mehr (über 20 %)", "weniger (≈ 18,9 %)", "genau 20 %", "30 %"], 1, "20 % von 90 = 18. 17 ist weniger. 17 : 90 ≈ 0,189 = 18,9 %."))],
 worte=["prozentsatz", "prozentwert", "grundwert", "auslastung", "probe"])

# =========================== T4 ===========================
E[4] = dict(
 titel="Prozent im Lager: Grundwert", frage="18 Paletten sind defekt. Das sind 6 % aller Paletten. Wie viele Paletten hat das Lager?",
 tr=dict(ar="18 منصة نقالة تالفة، وهذا يمثل 6 % من كل المنصات. كم منصة في المستودع؟", vi="18 pallet bị hỏng, chiếm 6 % tổng số pallet. Kho có bao nhiêu pallet?", uk="18 палет пошкоджені – це 6 % усіх палет. Скільки палет на складі?", es="18 palés están dañados: es el 6 % de todos. ¿Cuántos palés tiene el almacén?", pt="18 paletes estão danificadas: é 6 % de todas. Quantas paletes tem o armazém?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Rückwärts-Fragen. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "18 Paletten sind defekt. Das sind 6 % aller Paletten. Wie viele Paletten gibt es ungefähr?", ["24", "108", "300", "1.800"], 2, 1, "haben 18 · 6 gerechnet.", lad(["6 % → 18 Paletten", "gegeben"], ["1 % → 3 Paletten", "Schluss auf 1 %"], ["100 % → 300 Paletten", "Schluss auf das Ganze"], arr=[": 6", "· 100"]), "18 : 6 = 3 Paletten für 1 %. 3 · 100 = 300 Paletten."),
       poll("w2", "60 Kartons sind 12 % der Lieferung. Wie groß ist die ganze Lieferung?", ["72", "500", "720", "5.000"], 1, 2, "haben 60 · 12 gerechnet.", lad(["12 % → 60 Kartons", "gegeben"], ["1 % → 5 Kartons", "Schluss auf 1 %"], ["100 % → 500 Kartons", "Schluss auf das Ganze"], arr=[": 12", "· 100"]), "60 : 12 = 5 Kartons für 1 %. 5 · 100 = 500 Kartons.")],
 stat=dict(label="P mit p malgenommen", bar="P · p gerechnet", expl="Das Ganze ist größer als der Teil. Aber P · p ist hier viel zu groß. Wir rechnen rückwärts: erst teilen (auf 1 %), dann mal 100."),
 begTitle="Wie rechnet man das Ganze richtig? Rückwärts!", begKurz="Grundwert berechnen",
 steps=[["1", "Gegeben aufschreiben", "P und p", "6 % = 18 Paletten. Gesucht ist G (100 %)."], ["2", "Schluss auf 1 %", "P : p", "1 % = 18 : 6 = 3 Paletten."], ["3", "Schluss auf 100 %", "· 100", "100 % = 3 · 100 = 300 Paletten."],
        ["4", "Antwortsatz und Probe", "", "Antwort: Es gibt 300 Paletten. Probe: 6 % von 300 = 18. Das stimmt."]],
 stepsEnd="<b>Kurzform:</b> G = P : p · 100. <b>Probe:</b> p % von G muss P ergeben.",
 hinge=qa("12 Kartons sind 5 % der Lieferung. Was rechnest du zuerst?", ["12 : 5", "12 · 5", "12 + 5"], 0, "Auf 1 %: 12 : 5 = 2,4. Dann mal 100 = 240."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der 1-%-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="25 % einer Menge sind 45 Stück. Wie groß ist die ganze Menge?", o=["11,25 Stück", "70 Stück", "180 Stück"], k=2, fe=0, fet="haben durch 4 geteilt statt mal 4 genommen.", hint="25 % = ein Viertel. Zwei Begründungen einsammeln.", x="25 % = ein Viertel. Das Ganze ist 4-mal so groß: 45 · 4 = 180.", pz="Wie viel sind 40 % dieser Menge?"),
 blitzName="1-%-Blitz",
 blitz=[[f"{de(p)} % = {de(P)}. Wie viel sind 1 %?", [de(F(P) / p), de(F(P) * p), de(F(P) / 100)], 0, f"1 % = {de(P)} : {de(p)} = {de(F(P) / p)}."] for P, p in [(30, 10), (40, 20), (15, 5), (60, 25), (18, 6), (27, 45)]],
 merk=["Gesucht ist das <span class='term'>Ganze G</span>. Gegeben: Teil P und Prozentzahl p. Typische Wörter: insgesamt, alle, gesamt.", "<b>Weg:</b> p % = P → 1 % = P : p → 100 % = (P : p) · 100.", "<b>Falle:</b> Nicht P · p rechnen! G muss größer als P sein.", "<b>Probe:</b> p % von G = P."],
 bild=dict(kind="streifen", g="? (gesucht)", pw="18 Paletten", p=6, ptxt="6 %", titel="6 % = 18 Paletten → 100 % = ?"), leiter2=lad(["6 % → 18 Paletten", ""], ["1 % → 3 Paletten", ""], ["100 % → 300 Paletten", ""], arr=[": 6", "· 100"]),
 weiter="Weiter im Arbeitsblatt: Termin 4 – Grundwert berechnen.",
 quiz=[qa("Wiederholung (Termin 3): Von 40 Kartons sind 7 beschädigt. Wie viel Prozent?", ["7 %", "17,5 %", "5,7 %", "28 %"], 1, "7 : 40 = 0,175 → 17,5 %."),
       Qgw("{P} sind defekt. Das sind {p} % aller Paletten. Wie viele Paletten gibt es?", 30, 10, "Paletten"), Qgw("{P} sind {p} % der Lieferung. Wie groß ist die Lieferung?", 120, 50, "Kartons"),
       Qgw("Der Lkw hat {P} geladen. Das sind {p} % der Ladekapazität. Wie viel kg kann er laden?", 60, 25, "kg"), Qgw("{P} sind belegt. Das sind {p} % aller Lagerplätze. Wie viele Plätze gibt es?", 252, 70, "Plätze"),
       Qgw("{P} sind im Einsatz. Das sind {p} % der Staplerflotte. Wie viele Stapler hat die Flotte?", 9, 75, "Stapler"),
       pro(Qgw("Der Schwund beträgt {P}. Das sind {p} % des Warenwerts. Wie hoch ist der Warenwert?", 3675, F(3, 2), "€")),
       pro(Qgw("{P} sind {p} % der gesamten Fläche. Wie groß ist die Gesamtfläche?", 3150, F(175, 2), "m²"))],
 worte=["grundwert", "prozentwert", "prozentsatz", "probe"])

# =========================== T5 ===========================
E[5] = dict(
 titel="Prozent im Lager: Alles gemischt", frage="Drei Aufgaben, eine Zahl fehlt jedes Mal: Was ist gesucht – das Ganze, der Teil oder die Prozentzahl?",
 tr=dict(ar="ثلاث مسائل، وفي كل مرة رقم ناقص: ما المطلوب – الكل أم الجزء أم النسبة المئوية؟", vi="Ba bài toán, mỗi lần thiếu một số: cần tìm gì – cả khối, phần hay phần trăm?", uk="Три задачі, щоразу бракує одного числа: що шукаємо – ціле, частину чи відсоток?", es="Tres problemas, siempre falta un número: ¿qué se busca: el total, la parte o el porcentaje?", pt="Três problemas, falta sempre um número: o que se procura – o todo, a parte ou a percentagem?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei gemischte Fragen. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "Von 750 Paletten sind 12 % beschädigt. Wie viele Paletten sind das ungefähr?", ["12", "90", "762", "9.000"], 1, 2, "haben „plus“ gerechnet (750 + 12).", lad(["100 % → 750 Paletten", "gegeben"], ["1 % → 7,5 Paletten", "Schluss auf 1 %"], ["12 % → 90 Paletten", "Schluss auf das Gesuchte"], arr=[": 100", "· 12"]), "750 : 100 = 7,5 für 1 %. 7,5 · 12 = 90."),
       poll("w2", "90 Paletten sind 12 % aller Paletten. Wie viele Paletten gibt es?", ["108", "750", "1.080", "7.500"], 1, 2, "haben 90 · 12 gerechnet.", lad(["12 % → 90 Paletten", "gegeben"], ["1 % → 7,5 Paletten", "Schluss auf 1 %"], ["100 % → 750 Paletten", "Schluss auf das Ganze"], arr=[": 12", "· 100"]), "90 : 12 = 7,5 für 1 %. 7,5 · 100 = 750.")],
 stat=dict(label="falsch gerechnet (plus oder P · p)", bar="falsch gerechnet", expl="Immer zuerst fragen: Was ist gegeben, was ist gesucht? Dann die passende Rechnung wählen."),
 begTitle="Erst erkennen, dann rechnen", begKurz="Gesucht erkennen",
 steps=[["1", "Gegeben und gesucht", "G, P, p", "Was kenne ich? Was suche ich? Das Ganze G, der Teil P oder die Prozentzahl p?"], ["2", "P gesucht", "Prozentwert", "P = G · p : 100. Beispiel: 750 · 12 : 100 = 90."], ["3", "p gesucht", "Prozentsatz", "p = P : G · 100. Beispiel: 90 : 750 · 100 = 12 %."],
        ["4", "G gesucht", "Grundwert", "G = P : p · 100. Beispiel: 90 : 12 · 100 = 750. Zum Schluss: Probe."]],
 stepsEnd="<b>Erkennungswörter:</b> „von“ → Das Ganze steht danach · „insgesamt“ → G gesucht · „wie viel Prozent“ → p gesucht.",
 hinge=qa("„25 % von 480 kg.“ Was ist gesucht?", ["G", "P", "p"], 1, "Gegeben sind G = 480 und p = 25 %. Gesucht ist der Teil P."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Erkennungs-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="„Von 4.000 Artikeln sind 80 % vorrätig. Davon werden 90 % rechtzeitig geliefert.“ Wie viel Prozent der 4.000 sind rechtzeitig?", o=["90 %", "72 %", "85 %"], k=1, fe=2, fet="haben den Mittelwert 85 % gewählt.", hint="Zwei Begründungen einsammeln. Dann: 80 % von 4.000 = ? Davon 90 % = ?", x="80 % von 4.000 = 3.200. 90 % von 3.200 = 2.880. 2.880 : 4.000 = 72 %.", pz="Allgemein: 0,8 · 0,9 = ?"),
 blitzName="Blitz: Was ist gesucht?",
 blitz=gpp([("Von 600 Paletten sind 15 % beschädigt. Wie viele?", "P"), ("Wie viel Prozent sind 30 von 120?", "p"), ("42 Artikel sind 7 % des Bestands. Wie groß ist der Bestand?", "G"), ("Das Lager spart 8 % von 15.000 €. Wie viel Euro?", "P"),
            ("9 von 12 Staplern sind einsatzbereit. Wie viel Prozent?", "p"), ("30 Kisten sind 5 % aller Kisten. Wie viele Kisten gibt es?", "G")]),
 merk=["Immer zuerst: <b>Was ist gegeben? Was ist gesucht?</b> G, P oder p.", "<span class='term'>P gesucht:</span> G · p : 100 · <span class='term'>p gesucht:</span> P : G · 100 · <span class='term'>G gesucht:</span> P : p · 100.", "<b>Erkennungswörter:</b> „von“, „insgesamt“, „wie viel Prozent“.", "Zum Schluss immer die <b>Probe</b>."],
 bild=dict(kind="streifen", g="750 Paletten", pw="90 Paletten", p=12, ptxt="12 %", titel="Dieselbe Situation, drei Fragen: P, p oder G gesucht"), leiter2=lad(["P gesucht:  G · p : 100", ""], ["p gesucht:  P : G · 100", ""], ["G gesucht:  P : p · 100", ""], arr=["", ""]),
 weiter="Weiter im Arbeitsblatt: Termin 5 – Vermischte Aufgaben (danach Escape Room 1).",
 quiz=[qa("Wiederholung (Termin 4): 18 Paletten sind 6 %. Wie viele Paletten gibt es?", ["108", "300", "3", "24"], 1, "18 : 6 = 3 (1 %). 3 · 100 = 300."),
       Qpw("Im Lager stehen {G}. {p} % sind beschädigt. Wie viele sind beschädigt?", 750, 12, "Paletten"), Qps("Von {G} sind {Pn} falsch gepackt. Wie viel Prozent?", 54, 360, "Paketen"),
       Qgw("{P} sind {p} % des Bestands. Wie groß ist der Bestand?", 42, 7, "Artikel"), Qpw("Das Lager hat {G}. {p} % sind Kühlfläche. Wie viele m²?", 640, 45, "m²"),
       Qps("Von {G} sind {Pn} fehlerhaft. Wie hoch ist die Fehlerquote?", 17, 500, "Teilen"),
       pro(qa("360 freie Plätze sind 20 % aller Plätze. Wie hoch ist die Auslastung?", ["20 %", "80 %", "1.440 %", "36 %"], 1, "Frei 20 % → belegt 100 % − 20 % = 80 %. (Das Lager hat 1.800 Plätze, 1.440 belegt.)")),
       pro(qa("Ein Kollege rechnet: „15 % von 80 = 80 : 15 · 100.“ Was stimmt?", ["Das ist richtig.", "Das ist die Rechnung für G, nicht für P. Richtig: 80 · 15 : 100 = 12.", "Man muss 80 − 15 rechnen.", "Das Ergebnis ist 533."], 1, "P = G · p : 100 = 80 · 15 : 100 = 12."))],
 worte=["grundwert", "prozentwert", "prozentsatz", "probe"])

# =========================== T6 ===========================
E[6] = dict(
 titel="Prozent im Lager: Rabatt, Skonto, Mehrwertsteuer", frage="Der Stapler kostet netto 10.000 €. Wie viel zahlst du mit 19 % Mehrwertsteuer?",
 tr=dict(ar="يبلغ سعر الرافعة الشوكية 10000 € صافيًا. كم تدفع مع ضريبة القيمة المضافة 19 %؟", vi="Xe nâng giá 10.000 € chưa thuế. Bạn trả bao nhiêu khi có 19 % thuế?", uk="Навантажувач коштує 10 000 € нетто. Скільки ти заплатиш із 19 % ПДВ?", es="La carretilla cuesta 10.000 € neto. ¿Cuánto pagas con el 19 % de IVA?", pt="O empilhador custa 10.000 € líquido. Quanto pagas com 19 % de IVA?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Preisfragen. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "Netto 200 €, Mehrwertsteuer 19 %. Wie hoch ist der Bruttopreis ungefähr?", ["219 €", "238 €", "380 €", "200,19 €"], 1, 0, "haben „plus 19“ gerechnet (200 + 19).", lad(["Netto 200 € = 100 %", "Grundwert"], ["+ 19 % → 119 %", "vermehrter Grundwert"], ["200 € · 1,19 = 238 €", "Brutto"], arr=["+ 19 %", "· 1,19"]), "200 € · 1,19 = 238 €."),
       poll("w2", "Listenpreis 80 €, Rabatt 25 %. Wie hoch ist der neue Preis?", ["55 €", "60 €", "75 €", "100 €"], 1, 0, "haben „minus 25“ gerechnet (80 − 25).", lad(["Listenpreis 80 € = 100 %", "Grundwert"], ["− 25 % → 75 %", "verminderter Grundwert"], ["80 € · 0,75 = 60 €", "neuer Preis"], arr=["− 25 %", "· 0,75"]), "80 € · 0,75 = 60 €.")],
 stat=dict(label="die Prozentzahl als Euro-Betrag gerechnet", bar="% als € gerechnet", expl="Prozent bezieht sich immer auf den Preis, nicht auf einen Euro-Betrag. Wir rechnen mit einem Faktor."),
 begTitle="Preise mit Faktor berechnen", begKurz="Faktor-Methode",
 steps=[["1", "Prozentzahl als Faktor", "Faktor", "+ 19 % → 1 + 0,19 = 1,19. − 25 % → 1 − 0,25 = 0,75."], ["2", "Alter Preis · Faktor", "mal rechnen", "Netto 200 € · 1,19 = 238 € (brutto). Liste 80 € · 0,75 = 60 €."],
        ["3", "Rückwärts: durch den Faktor", ": Faktor", "Brutto 238 € : 1,19 = 200 € (netto). Preis 60 € : 0,75 = 80 € (Liste)."], ["4", "Antwortsatz und Probe", "", "Probe: Nach „+“ muss der Preis höher sein, nach „−“ niedriger."]],
 stepsEnd="<b>Der alte Preis ist immer der Grundwert (100 %).</b> Rabatt, Skonto: Faktor kleiner als 1. Aufschlag, Mehrwertsteuer: Faktor größer als 1.",
 hinge=qa("Rabatt 20 %. Welcher Faktor passt?", ["0,20", "0,80", "1,20"], 1, "100 % − 20 % = 80 % = 0,80."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Faktor-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="Der Bruttopreis ist 119 €. Mehrwertsteuer 19 %. Wie hoch ist der Nettopreis?", o=["96,39 €", "100 €", "119,19 €"], k=1, fe=0, fet="haben 19 % vom Bruttopreis abgezogen.", hint="Zwei Begründungen einsammeln. Welcher Preis ist hier 100 %?", x="Der Nettopreis ist 100 %. Brutto ist 119 %. 119 € : 1,19 = 100 €. Nicht 19 % von 119 abziehen!", pz="Probe: 100 € · 1,19 = ?"),
 blitzName="Faktor-Blitz",
 blitz=[["Welcher Faktor? "+t, o, k, x] for t, o, k, x in [("+19 % Mehrwertsteuer", ["1,19", "0,19", "0,81"], 0, "100 % + 19 % = 119 % = 1,19."), ("−25 % Rabatt", ["0,25", "0,75", "1,25"], 1, "100 % − 25 % = 75 % = 0,75."), ("+40 % Aufschlag", ["0,40", "1,40", "0,60"], 1, "100 % + 40 % = 140 % = 1,40."),
         ("−3 % Skonto", ["0,97", "1,03", "0,03"], 0, "100 % − 3 % = 97 % = 0,97."), ("+7 % Mehrwertsteuer", ["1,07", "0,07", "0,93"], 0, "100 % + 7 % = 107 % = 1,07."), ("−18 % Rabatt", ["0,82", "1,18", "0,18"], 0, "100 % − 18 % = 82 % = 0,82.")]],
 merk=["<b>Aufschlag (+p %):</b> Preis · (1 + p/100). +19 % → <b>1,19</b>.", "<b>Abschlag (−p %):</b> Preis · (1 − p/100). −25 % → <b>0,75</b>. Skonto 3 % → <b>0,97</b>.", "<b>Rückwärts:</b> Brutto : 1,19 = Netto. Preis nach Rabatt : Faktor = Listenpreis.", "<b>Netto</b> = ohne MwSt · <b>Brutto</b> = mit MwSt."],
 bild=dict(kind="streifen", g="Netto 240 €", pw="", p=100, ptxt="Netto = 100 %", titel="Netto 240 € · 1,19 = Brutto 285,60 €"), leiter2=lad(["Netto 240 € = 100 %", ""], ["+ 19 % MwSt = 119 %", ""], ["240 € · 1,19 = 285,60 €", ""], arr=["+ 19 %", "· 1,19"]),
 weiter="Weiter im Arbeitsblatt: Termin 6 – Rabatt, Skonto, Aufschlag, Mehrwertsteuer.",
 quiz=[qa("Wiederholung (Termin 5): 18 von 24 Mitarbeitern sind geschult. Wie viel Prozent?", ["18 %", "75 %", "133 %", "6 %"], 1, "18 : 24 = 0,75 → 75 %."),
       qa("Nettopreis 500 €, Mehrwertsteuer 19 %. Wie hoch ist der Bruttopreis?", ["519 €", "595 €", "405 €", "950 €"], 1, "500 € · 1,19 = 595 €."), qa("Listenpreis 450 €, Rabatt 18 %. Wie hoch ist der neue Preis?", ["369 €", "432 €", "531 €", "81 €"], 0, "450 € · 0,82 = 369 €."),
       qa("Rechnung 6.250 €, Zahlung mit 3 % Skonto. Wie viel wird überwiesen?", ["6.062,50 €", "6.437,50 €", "187,50 €", "6.247 €"], 0, "6.250 € · 0,97 = 6.062,50 €."), qa("Einkaufspreis 62 €, Aufschlag 45 %. Wie hoch ist der Verkaufspreis?", ["107 €", "89,90 €", "27,90 €", "62,45 €"], 1, "62 € · 1,45 = 89,90 €."),
       qa("Nach 20 % Rabatt kostet ein Artikel 96 €. Wie hoch war der Preis vorher?", ["115,20 €", "120 €", "76,80 €", "116 €"], 1, "96 € : 0,80 = 120 €. Der alte Preis ist 100 %."),
       pro(qa("Rechnung 2.000 €. Angebot A: 10 % Rabatt und danach 2 % Skonto. Angebot B: 12 % Rabatt. Was ist günstiger?", ["A (1.764 €)", "B (1.760 €)", "gleich teuer", "nicht vergleichbar"], 1, "A: 2.000 · 0,90 · 0,98 = 1.764 €. B: 2.000 · 0,88 = 1.760 €.")),
       pro(qa("Brutto-Rechnung 1.904 € (19 % MwSt). Wie viel Euro Mehrwertsteuer sind das?", ["304 €", "361,76 €", "1.600 €", "19 €"], 0, "1.904 € : 1,19 = 1.600 € netto. 1.904 € − 1.600 € = 304 €."))],
 worte=["faktor", "rabatt", "skonto", "aufschlag", "mwst", "netto", "brutto"])

# =========================== T7 ===========================
E[7] = dict(
 titel="Prozent im Lager: Veränderung", frage="Der Preis steigt um 20 %, dann sinkt er um 20 %. Ist er danach wieder wie am Anfang?",
 tr=dict(ar="يرتفع السعر بنسبة 20 % ثم ينخفض بنسبة 20 %. هل يعود إلى ما كان عليه؟", vi="Giá tăng 20 %, rồi giảm 20 %. Có về lại như ban đầu không?", uk="Ціна зростає на 20 %, потім падає на 20 %. Чи вона знову така, як спочатку?", es="El precio sube un 20 % y luego baja un 20 %. ¿Vuelve a ser como al principio?", pt="O preço sobe 20 % e depois desce 20 %. Volta a ser como no início?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Fragen zu Veränderungen. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "Die Aufträge steigen von 1.250 auf 1.500. Um wie viel Prozent?", ["+16,7 %", "+20 %", "+25 %", "+250 %"], 1, 0, "haben durch den neuen Wert geteilt (250 : 1.500).", lad(["alt: 1.250 = 100 %", "Grundwert"], ["Differenz: 1.500 − 1.250 = 250", "Prozentwert"], ["250 : 1.250 = 0,2 → +20 %", "Zunahme"], arr=["+ 250", ": 1.250 · 100"]), "Der alte Wert ist 100 %. 250 : 1.250 = 0,2 = +20 %."),
       poll("w2", "Die Auslastung steigt von 60 % auf 75 %. Um wie viele Prozentpunkte?", ["+15 Prozentpunkte", "+25 Prozentpunkte", "+75 Prozentpunkte", "+1,25 Prozentpunkte"], 0, 1, "haben +25 gewählt (relativ gerechnet: 15 : 60).", lad(["60 % → 75 %", "Auslastung"], ["75 − 60 = 15", "Abstand"], ["+15 Prozentpunkte", "(relativ: 15 : 60 = +25 %)"], arr=["", ""]), "Abstand 75 − 60 = 15 Prozentpunkte. Relativ wären es +25 %.")],
 stat=dict(label="falsch bezogen oder Prozentpunkte verwechselt", bar="falsch bezogen", expl="Der alte Wert ist der Grundwert (100 %). Und: Prozentpunkte sind der Abstand zweier Prozentzahlen."),
 begTitle="Veränderung in Prozent berechnen", begKurz="Veränderung in Prozent",
 steps=[["1", "Differenz", "neu − alt", "1.500 − 1.250 = 250 (plus = Zunahme, minus = Abnahme)."], ["2", "Durch den alten Wert", "Differenz : alt", "250 : 1.250 = 0,2. Der alte Wert ist der Grundwert."], ["3", "Mal 100", "· 100", "0,2 · 100 = 20 %."],
        ["4", "Antwortsatz und Probe", "", "Antwort: Die Aufträge nehmen um 20 % zu. Probe: 1.250 · 1,20 = 1.500. Das stimmt."]],
 stepsEnd="<b>Kurzform:</b> (neu − alt) : alt · 100. <b>Prozentpunkte:</b> Abstand der Prozentzahlen: 60 % → 75 % = +15 Prozentpunkte.",
 hinge=qa("Der Bestand sinkt von 400 auf 300. Was rechnest du als Erstes?", ["300 − 400 = −100", "400 · 300", "300 : 400"], 0, "Erst die Differenz: 300 − 400 = −100. Dann −100 : 400 = −0,25 = −25 %."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Veränderungs-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="Ein Preis steigt um 20 % und sinkt danach um 20 %. Wo liegt er am Ende?", o=["wieder beim Startwert", "unter dem Startwert", "über dem Startwert"], k=1, fe=0, fet="haben „wieder gleich“ gedacht.", hint="Zwei Begründungen einsammeln. Dann mit 100 € rechnen: 100 → 120 → ?", x="100 € · 1,20 = 120 €. 120 € · 0,80 = 96 €. Der Grundwert ist beim zweiten Schritt ein anderer.", pz="Um wie viel Prozent muss der Preis von 96 € steigen, um wieder 100 € zu erreichen?"),
 blitzName="Veränderungs-Blitz",
 blitz=chg_items([(200, 250), (400, 300), (80, 100), (50, 45), (600, 660), (1200, 1380)]),
 merk=["<b>Veränderung in %:</b> (neu − alt) : alt · 100. Der <span class='term'>alte Wert</span> ist immer 100 %.", "<b>Plus = Zunahme, Minus = Abnahme.</b>", "<b>Prozentpunkte:</b> 60 % → 75 % sind +15 Prozentpunkte, relativ +25 %.", "<b>Falle:</b> +20 % und −20 % heben sich nicht auf."],
 bild=dict(kind="streifen", g="1.250 → 1.500", pw="+250", p=20, ptxt="+20 %", titel="1.250 + 250 = 1.500: Zunahme um 20 %"), leiter2=lad(["Start 100 €", ""], ["+ 20 % → 120 €", ""], ["− 20 % von 120 € → 96 €", ""], arr=["· 1,2", "· 0,8"]),
 weiter="Weiter im Arbeitsblatt: Termin 7 – Prozentuale Veränderung und Fehlerdetektiv.",
 quiz=[qa("Wiederholung (Termin 6): Netto 100 € mit 19 % Mehrwertsteuer. Brutto?", ["119 €", "100,19 €", "81 €", "190 €"], 0, "100 € · 1,19 = 119 €."),
       *[dict(q=f"Die Menge ändert sich von {de(a)} auf {de(n)}. Um wie viel Prozent?", o=c[1], k=c[2], x=c[3]) for c, (a, n) in zip(chg_items([(80, 100), (400, 300), (50, 45), (1200, 1380), (24, 27)]), [(80, 100), (400, 300), (50, 45), (1200, 1380), (24, 27)])],
       pro(qa("Der Bestand von 500 Stück steigt um 20 % und sinkt danach um 20 %. Wie viele Stück sind es am Ende?", ["500", "480", "520", "400"], 1, "500 · 1,2 = 600. 600 · 0,8 = 480. Das sind 4 % weniger als 500.")),
       pro(qa("Die Fehlerquote sinkt von 2 % auf 1,5 %. Um wie viel Prozent sinkt sie (relativ)?", ["0,5 %", "25 %", "−0,5 %", "75 %"], 1, "Abstand 0,5 Prozentpunkte. Relativ: 0,5 : 2 = 0,25 = 25 % weniger."))],
 worte=["zunahme", "abnahme", "ppunkt", "grundwert", "prozent"])

# =========================== T8 ===========================
E[8] = dict(
 titel="Prozent im Lager: Kennzahlen", frage="Ihr leitet das Lager. Woran seht ihr, ob es gut läuft – ohne jede Palette zu zählen?",
 tr=dict(ar="أنتم تديرون المستودع. كيف تعرفون أن العمل جيد دون عدّ كل منصة؟", vi="Bạn quản lý kho. Làm sao biết kho chạy tốt mà không đếm từng pallet?", uk="Ви керуєте складом. Як побачити, що все добре, не рахуючи кожну палету?", es="Diriges el almacén. ¿Cómo ves que va bien sin contar cada palé?", pt="Diriges o armazém. Como vês que corre bem sem contar cada palete?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Kennzahlen. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "Ein Lager hat 1.800 Plätze, 1.449 sind belegt. Wie hoch ist die Auslastung ungefähr?", ["60 %", "80,5 %", "95 %", "100 %"], 1, None, "", lad(["1.449 : 1.800 = 0,805", "Teil : Ganzes"], ["0,805 · 100", "mal 100"], ["= 80,5 %", "Auslastung"], arr=["", ""]), "1.449 : 1.800 = 0,805 → 80,5 %. Ziel ab 80 %: erreicht."),
       poll("w2", "62 Fehler bei 12.400 Picks. Wie hoch ist die Fehlerquote?", ["0,5 %", "5 %", "50 %", "6,2 %"], 0, 1, "haben 5 % gewählt (Komma verrutscht).", lad(["62 : 12.400 = 0,005", "Teil : Ganzes"], ["0,005 · 100", "mal 100"], ["= 0,5 %", "Fehlerquote"], arr=["", ""]), "62 : 12.400 = 0,005 → 0,5 %.")],
 stat=dict(label="das Komma falsch gesetzt", bar="Komma verrutscht", expl="Bei kleinen Quoten passiert das schnell. Tipp: Schätze zuerst. 1 % von 12.400 sind 124 – 62 ist die Hälfte davon."),
 begTitle="Kennzahlen berechnen und bewerten", begKurz="Kennzahlen",
 steps=[["1", "Teil und Ganzes finden", "P und G", "Auslastung: belegte Plätze (P) von allen Plätzen (G)."], ["2", "Teil : Ganzes · 100", "p", "1.449 : 1.800 · 100 = 80,5 %."], ["3", "Mit dem Ziel vergleichen", "Zielwert", "Ziel: ab 80 %. 80,5 % ≥ 80 % → erreicht."],
        ["4", "Ampel und Antwortsatz", "grün · gelb · rot", "Antwort: Die Auslastung beträgt 80,5 %. Das Ziel ist erreicht: grün."]],
 stepsEnd="<b>Lies genau:</b> „ab 80 %“ → 80 zählt. „Unter 2 %“ → 2 zählt nicht.",
 hinge=qa("Ziel: Fehlerquote unter 0,5 %. Ist 0,5 % erreicht?", ["ja", "nein, 0,5 % ist nicht unter 0,5 %", "kann man nicht sagen"], 1, "„Unter 0,5 %“ heißt: kleiner als 0,5 %. Genau 0,5 % reicht nicht."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Ziel-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="Ziel: Schwund unter 2 %. Der Schwund liegt bei genau 2,0 %. Ist das Ziel erreicht?", o=["Ja", "Nein"], k=1, fe=0, fet="haben „Ja“ gesagt.", hint="Zwei Begründungen einsammeln. Was heißt „unter“?", x="„Unter 2 %“ heißt: kleiner als 2 %. 2,0 % ist nicht kleiner. Ziel nicht erreicht.", pz="Wie viele Euro Schwund wären bei 245.000 € Warenwert genau 2 %?"),
 blitzName="Ziel-Blitz",
 blitz=[[t, ["Ziel erreicht", "Ziel nicht erreicht"], k, x] for t, k, x in [("Ziel: Auslastung ab 80 %. Ist: 80 %", 0, "„ab 80 %“ → 80 zählt."), ("Ziel: Schwund unter 2 %. Ist: 2 %", 1, "„unter 2 %“ → 2 zählt nicht."), ("Ziel: Fehler unter 0,5 %. Ist: 0,5 %", 1, "„unter“ → 0,5 zählt nicht."),
         ("Ziel: Lieferbereitschaft ab 96 %. Ist: 96 %", 0, "„ab 96 %“ → 96 zählt."), ("Ziel: Schwund unter 2 %. Ist: 1,9 %", 0, "1,9 % ist kleiner als 2 %."), ("Ziel: Lieferbereitschaft ab 96 %. Ist: 94 %", 1, "94 % ist kleiner als 96 %.")]],
 merk=["<b>Kennzahlen</b> vergleichen Teil und Ganzes: Teil : Ganzes · 100.", "<b>Auslastung</b> = belegt : alle · <b>Schwundquote</b> = Schwund : Warenwert · <b>Fehlerquote</b> = Fehler : Picks · <b>Lieferbereitschaft</b> = komplett : Aufträge.", "<b>Ampel:</b> Ziel erreicht → grün · knapp verfehlt → gelb · deutlich verfehlt → rot.", "Lies „ab“ und „unter“ genau."],
 bild=dict(kind="streifen", g="1.800 Plätze", pw="1.449 belegt", p=80.5, ptxt="80,5 %", titel="Auslastung: 1.449 von 1.800 Plätzen = 80,5 %"), leiter2=None, weiter="Weiter im Arbeitsblatt: Termin 8 – Lagerkennzahlen-Projekt (danach Escape Room 2).",
 quiz=[qa("Wiederholung (Termin 7): Die Menge sinkt von 400 auf 300. Um wie viel Prozent?", ["−25 %", "+25 %", "−33,3 %", "−100 %"], 0, "Differenz −100. −100 : 400 = −0,25 = −25 %."),
       Qps("Lagerauslastung: {G} Plätze, {Pn} sind belegt.", 600, 800, ""), Qps("Fehlerquote: {G} Picks, {Pn} Fehler.", 30, 2000, ""), Qps("Retourenquote: {G} Sendungen, {Pn} Retouren.", 90, 1500, ""),
       Qps("Lieferbereitschaft: {G} Aufträge, {Pn} komplett geliefert.", 480, 500, ""), Qps("Schwundquote: Warenwert {G}, Schwund {P}.", 2400, 160000, "€"),
       pro(qa("Ziel: Lieferbereitschaft 96 % bei 1.250 Aufträgen. Wie viele Aufträge müssen komplett sein?", ["1.150", "1.200", "1.240", "96"], 1, "96 % von 1.250 = 1.200 Aufträge.")),
       pro(qa("Die Auslastung steigt von 77 % auf 84 %. Wie viele Prozentpunkte sind das?", ["+7 Prozentpunkte", "+9,1 Prozentpunkte", "+7 %", "+161 Prozentpunkte"], 0, "84 − 77 = 7 Prozentpunkte."))],
 worte=["kennzahl", "auslastung", "schwund", "prozent", "ppunkt"])

# =========================== T9 ===========================
E[9] = dict(
 titel="Prozent im Lager: Wiederholung vor der Übungsklausur", frage="Welche Prozentaufgabe ist für dich noch die schwerste: Teil, Ganzes, Prozentzahl, Preis oder Veränderung?",
 tr=dict(ar="أي مسألة نسبة مئوية لا تزال الأصعب عليك: الجزء أم الكل أم النسبة أم السعر أم التغيّر؟", vi="Dạng bài phần trăm nào còn khó nhất với bạn: phần, cả khối, tỷ lệ, giá hay sự thay đổi?", uk="Яка задача на відсотки для тебе найважча: частина, ціле, відсоток, ціна чи зміна?", es="¿Qué problema de porcentajes te cuesta más: parte, total, porcentaje, precio o variación?", pt="Qual problema de percentagens é o mais difícil para ti: parte, todo, percentagem, preço ou variação?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei gemischte Fragen als Warm-up. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "1.800 Paletten, 14 % Sonderposten. Wie viele sind das ungefähr?", ["14", "252", "1.814", "2.520"], 1, 2, "haben „plus“ gerechnet (1.800 + 14).", lad(["100 % → 1.800", "gegeben"], ["1 % → 18", "Schluss auf 1 %"], ["14 % → 252", "Schluss auf das Gesuchte"], arr=[": 100", "· 14"]), "1.800 : 100 = 18. 18 · 14 = 252."),
       poll("w2", "Nettopreis 2.500 €, MwSt 19 %. Bruttopreis ungefähr?", ["2.519 €", "2.975 €", "4.750 €", "2.025 €"], 1, 0, "haben „plus 19“ gerechnet.", lad(["Netto 2.500 € = 100 %", "Grundwert"], ["+ 19 % = 119 %", "vermehrter Grundwert"], ["2.500 € · 1,19 = 2.975 €", "Brutto"], arr=["+ 19 %", "· 1,19"]), "2.500 € · 1,19 = 2.975 €.")],
 stat=dict(label="falsch gerechnet (plus statt Prozent)", bar="plus gerechnet", expl="Prozent ist immer ein Anteil vom Grundwert. Wir wählen den richtigen Weg."),
 begTitle="Die fünf Wege auf einen Blick", begKurz="Die fünf Wege",
 steps=[["1", "P gesucht", "G · p : 100", "1.800 · 14 : 100 = 252."], ["2", "p gesucht", "P : G · 100", "63 : 180 · 100 = 35 %."], ["3", "G gesucht", "P : p · 100", "84 : 12 · 100 = 700."], ["4", "Preise und Veränderung", "Faktor · (neu − alt) : alt", "· 1,19 / · 0,75 / : 1,19 · (800 − 640) : 640 = +25 %. Zum Schluss: Probe und Antwortsatz."]],
 stepsEnd="<b>Klausur-Tipp:</b> G, P, p aufschreiben · Rechenweg · Probe · Antwortsatz mit Einheit.",
 hinge=qa("Welche Rechnung passt zu: „63 von 180 sind falsch. Wie viel Prozent?“", ["180 : 63 · 100", "63 : 180 · 100", "63 · 180 : 100"], 1, "Teil durch Ganzes, dann mal 100: 63 : 180 = 0,35 → 35 %."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Misch-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="Bruttopreis 1.428 €. MwSt 19 %. Wie hoch ist der Nettopreis?", o=["1.156,68 €", "1.200 €", "1.409 €"], k=1, fe=0, fet="haben 19 % vom Bruttopreis abgezogen.", hint="Zwei Begründungen einsammeln: Welcher Preis ist 100 %?", x="Netto ist 100 %, Brutto 119 %. 1.428 € : 1,19 = 1.200 €.", pz="Wie viel Euro Mehrwertsteuer sind das?"),
 blitzName="Misch-Blitz: Was ist gesucht?",
 blitz=gpp([("Von 1.200 Artikeln sind 35 % Schnelldreher. Wie viele?", "P"), ("48 von 640 Positionen sind falsch. Wie viel Prozent?", "p"), ("84 Artikel sind 12 % des Bestands. Wie groß ist der Bestand?", "G"),
            ("3,5 % von 2.000 kg Lieferung sind Schwund. Wie viele kg?", "P"), ("1.350 von 1.500 Plätzen sind belegt. Wie viel Prozent?", "p"), ("45 Kartons sind 9 % der Lieferung. Wie groß ist die Lieferung?", "G")]),
 merk=["<b>P:</b> G · p : 100 · <b>p:</b> P : G · 100 · <b>G:</b> P : p · 100.", "<b>Preise:</b> · 1,19 (netto → brutto) · : 1,19 (brutto → netto) · · 0,75 (25 % Rabatt).", "<b>Veränderung:</b> (neu − alt) : alt · 100.", "Immer: <b>G, P, p aufschreiben · Rechenweg · Probe · Antwortsatz.</b>"],
 bild=dict(kind="streifen", g="G (Ganzes)", pw="P (Teil)", p=35, ptxt="p %", titel="Drei Größen: G = 100 %, P = Teil, p = Prozentzahl"), leiter2=lad(["P gesucht:  G · p : 100", ""], ["p gesucht:  P : G · 100", ""], ["G gesucht:  P : p · 100", ""], arr=["", ""]),
 weiter="Weiter: Übungsklausur schreiben, dann besprechen (Arbeitsblatt Termin 9).",
 quiz=[qa("Wiederholung (Termin 8): Ziel „Schwund unter 2 %“. Ist 2 % erreicht?", ["ja", "nein"], 1, "„Unter 2 %“ heißt kleiner als 2 %. Genau 2 % reicht nicht."),
       Qpw("Eine Lieferung wiegt {G}. {p} % Schwund. Wie viel kg?", 3200, F(3, 2), "kg"), Qps("Von {G} sind {Pn} falsch gepackt. Wie viel Prozent?", 63, 180, "Paketen"), Qgw("{P} sind {p} % der Lieferung. Wie groß ist die Lieferung?", 45, 9, "Kartons"),
       qa("Rechnung 4.800 €, Zahlung mit 2 % Skonto. Wie viel wird überwiesen?", ["4.704 €", "4.896 €", "96 €", "4.798 €"], 0, "4.800 € · 0,98 = 4.704 €."),
       qa("Die Aufträge steigen von 640 auf 800. Um wie viel Prozent?", ["+20 %", "+25 %", "+160 %", "+12,5 %"], 1, "Differenz 160. 160 : 640 = 0,25 = +25 %."),
       pro(qa("Brutto 1.428 € (19 % MwSt). Wie hoch ist der Nettopreis?", ["1.156,68 €", "1.200 €", "1.409 €", "1.700 €"], 1, "1.428 € : 1,19 = 1.200 €.")),
       pro(qa("Listenpreis 1.800 €, 15 % Rabatt, danach 2 % Skonto. Überweisungsbetrag?", ["1.499,40 €", "1.494 €", "1.530 €", "1.476 €"], 0, "1.800 · 0,85 = 1.530. 1.530 · 0,98 = 1.499,40 €."))],
 worte=["grundwert", "prozentwert", "prozentsatz", "faktor", "zunahme", "probe"])

# =========================== T10 ===========================
E[10] = dict(
 titel="Prozent im Lager: Zinsen", frage="Der Betrieb leiht sich 20.000 € für einen Stapler. Was kostet das Leihen pro Jahr bei 6 %?",
 tr=dict(ar="تقترض الشركة 20000 € لشراء رافعة. كم تكلف الفائدة سنويًا بنسبة 6 %؟", vi="Công ty vay 20.000 € mua xe nâng. Lãi 6 % một năm là bao nhiêu?", uk="Фірма позичає 20 000 € на навантажувач. Скільки коштують відсотки за рік при 6 %?", es="La empresa pide prestados 20.000 € para una carretilla. ¿Cuánto cuestan los intereses al año al 6 %?", pt="A empresa pede emprestado 20.000 € para um empilhador. Quanto custam os juros por ano a 6 %?"),
 pollName="Schätz-Runde", pollTitle="Schätzen: erst tippen, dann rechnen", pollIntro="Zwei Zinsfragen. Tippt am Handy eure Vermutung.",
 poll=[poll("w1", "20.000 € Kredit, Zinssatz 6 % pro Jahr. Wie hoch sind die Zinsen für ein Jahr ungefähr?", ["120 €", "1.200 €", "12.000 €", "20.006 €"], 1, 0, "haben das Komma verschoben (120 €).", lad(["Kapital 20.000 € = 100 %", "Grundwert"], ["1 % → 200 €", "Schluss auf 1 %"], ["6 % → 1.200 €", "Zinsen (Prozentwert)"], arr=[": 100", "· 6"]), "20.000 € : 100 = 200 €. 200 € · 6 = 1.200 € Zinsen."),
       poll("w2", "Auf 3.000 € gibt es 150 € Zinsen im Jahr. Wie hoch ist der Zinssatz?", ["2 %", "5 %", "20 %", "50 %"], 1, None, "", lad(["Kapital 3.000 € = 100 %", "Grundwert"], ["Zinsen 150 €", "Prozentwert"], ["150 : 3.000 = 0,05 = 5 %", "Zinssatz"], arr=["", ""]), "150 : 3.000 = 0,05 → 5 %.")],
 stat=dict(label="das Komma falsch gesetzt", bar="Komma verschoben", expl="Zinsen sind Prozentrechnung: Kapital = Grundwert, Zinsen = Prozentwert, Zinssatz = Prozentsatz."),
 begTitle="Zinsen sind Prozentrechnung", begKurz="Zinsen",
 steps=[["1", "Namen zuordnen", "K, Z, p", "Kapital K = Grundwert · Zinsen Z = Prozentwert · Zinssatz p = Prozentsatz."], ["2", "Jahreszinsen", "Z = K · p : 100", "20.000 € · 6 : 100 = 1.200 € im Jahr."], ["3", "Für Monate", "· m/12", "3 Monate: 1.200 € · 3/12 = 300 €."],
        ["4", "Rückwärts", "wie Termin 3 und 4", "p = Z : K · 100 · K = Z : p · 100. Antwortsatz und Probe."]],
 stepsEnd="<b>Für Tage:</b> Z = K · p : 100 · t/360. Dieselben Wege wie bei Termin 2 bis 4!",
 hinge=qa("Ein Kredit von 5.000 € hat 4 % Zinsen im Jahr. Was ist K?", ["5.000 €", "4 %", "200 €"], 0, "K = Kapital = Grundwert = 5.000 €. Zinssatz 4 %. Zinsen 200 €."),
 falleTitle="Achtung, Falle!", falleIntro="Gleich kommt eine Frage, bei der viele danebenliegen. Danach der Zins-Blitz: 6 Fragen, 15 Sekunden.",
 falle=dict(q="Der Zinssatz gilt pro Jahr. Wie hoch sind die Zinsen für 6 Monate bei Jahreszinsen von 1.200 €?", o=["1.200 €", "600 €", "100 €"], k=1, fe=0, fet="haben die Jahreszinsen genommen.", hint="Zwei Begründungen einsammeln. Wie viele Monate hat ein Jahr?", x="6 von 12 Monaten ist die Hälfte: 1.200 € · 6/12 = 600 €.", pz="Wie hoch sind die Zinsen für 45 Tage (Jahr = 360 Tage)?"),
 blitzName="Zins-Blitz: Was ist gesucht?",
 blitz=[[t, ["K (Kapital)", "Z (Zinsen)", "p (Zinssatz)"], k, x] for t, k, x in [("5.000 € bei 4 %: Wie viele Euro Zinsen?", 1, "Gesucht sind die Zinsen Z (Prozentwert)."), ("150 € Zinsen auf 3.000 €: Wie viel Prozent?", 2, "Gesucht ist der Zinssatz p (Prozentsatz)."), ("480 € Zinsen bei 4 %: Wie hoch ist das Kapital?", 0, "Gesucht ist das Kapital K (Grundwert)."),
         ("12.000 € bei 3 % für ein Jahr: Zinsen?", 1, "Gesucht sind die Zinsen Z."), ("90 € Zinsen auf 1.500 €: Zinssatz?", 2, "Gesucht ist der Zinssatz p."), ("360 € Zinsen bei 3 %: Kapital?", 0, "Gesucht ist das Kapital K.")]],
 merk=["<b>Zinsen sind Prozentrechnung:</b> Kapital K = Grundwert · Zinsen Z = Prozentwert · Zinssatz p = Prozentsatz.", "<b>Jahreszinsen:</b> Z = K · p : 100.", "<b>Monate:</b> Z = K · p : 100 · m/12 · <b>Tage:</b> · t/360.", "<b>Rückwärts:</b> p = Z : K · 100 · K = Z : p · 100."],
 bild=dict(kind="streifen", g="K = 20.000 €", pw="Z = 1.200 €", p=6, ptxt="6 %", titel="6 % von 20.000 € = 1.200 € Zinsen im Jahr"), leiter2=lad(["Kapital 20.000 € = 100 %", ""], ["1 % → 200 €", ""], ["6 % → 1.200 € Zinsen", ""], arr=[": 100", "· 6"]),
 weiter="Weiter: Klausur Prozentrechnung, danach Arbeitsblatt Termin 10 (Ausblick Zinsrechnung).",
 quiz=[qa("Wiederholung (Termin 9): Bruttopreis 1.428 € (19 %). Nettopreis?", ["1.200 €", "1.156,68 €", "1.409 €", "1.700 €"], 0, "1.428 € : 1,19 = 1.200 €."),
       Qpw("Ein Betrieb legt {G} für ein Jahr an. Zinssatz {p} %. Wie hoch sind die Jahreszinsen?", 5000, 4, "€"), Qpw("Kredit über {G}, Zinssatz {p} %. Wie hoch sind die Zinsen für ein Jahr?", 8000, F(5, 2), "€"),
       Qps("Auf {G} gibt es {P} Zinsen im Jahr. Wie hoch ist der Zinssatz?", 150, 3000, "€"), Qgw("Bei {p} % Zinsen gibt es {P} Zinsen im Jahr. Wie hoch ist das Kapital?", 480, 4, "€"),
       qa("9.000 € zu 4 % für 3 Monate. Wie hoch sind die Zinsen?", ["90 €", "360 €", "1.080 €", "30 €"], 0, "Jahr: 9.000 · 4 : 100 = 360 €. 3 Monate: 360 · 3/12 = 90 €."),
       pro(qa("Bank A: 3,2 % auf 25.000 €. Bank B: 3,5 % auf 22.000 €. Welche zahlt mehr Jahreszinsen?", ["Bank A (800 €)", "Bank B (770 €)", "beide gleich", "nicht vergleichbar"], 0, "A: 25.000 · 3,2 : 100 = 800 €. B: 22.000 · 3,5 : 100 = 770 €.")),
       pro(qa("Nach einem Jahr sind es mit 4 % Zinsen insgesamt 2.080 €. Wie hoch war das Kapital?", ["2.000 €", "1.996,80 €", "2.163,20 €", "2.076 €"], 0, "Faktor 1,04: 2.080 € : 1,04 = 2.000 €."))],
 worte=["kapital", "zins", "zinssatz", "prozent", "grundwert"])
