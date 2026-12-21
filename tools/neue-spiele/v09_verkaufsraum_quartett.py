import pathlib
from _h import V, sprachhilfe_quartett
import json
v = V("basis/Quartett-Kaufvertrag.html", "LF4_M1-11_Quartett-Verkaufsraum.html")
v.rep("<title>Quartett Kaufvertrag</title>", "<title>Quartett Verkaufsraum – LF 4 Warenpräsentation</title>")
v.rep("NSP.kopf('🃏 Quartett Kaufvertrag','WiSo · Kaufvertrag · LF 3 / LF 10');", "NSP.kopf('🃏 Quartett Verkaufsraum','LF 4 · Module 1–11 · Verkaufsraum & Warenpräsentation');")
v.rep("NSP.hilfe('Quartett Kaufvertrag',REGELN)", "NSP.hilfe('Quartett Verkaufsraum',REGELN)")
v.rep("(je 4 Karten, z. B. „Rechte bei Mängeln“)", "(je 4 Karten, z. B. „Regalzonen“)")
v.rep("„Hast du <i>Minderung</i>?“", "„Hast du <i>Greifzone</i>?“")
v.rep("titel:'🃏 Quartett Kaufvertrag'", "titel:'🃏 Quartett Verkaufsraum'")
GR=[
["Sinne im Verkaufsraum","#2563eb",[["Sehen","Beleuchtung, Farben und Dekoration lenken den Blick auf die Ware."],["Hören","Musik und Ansagen beeinflussen Stimmung und Verweildauer."],["Riechen","Duft von Brot oder Kaffee weckt Kauflust."],["Fühlen","Anfassen und Ausprobieren erhöht die Kaufbereitschaft."]]],
["Schaufenster","#7c3aed",[["Blickfang","Das Schaufenster soll Passanten ansprechen und in den Laden locken."],["Dekoration","Passende Requisiten, Farben und Licht in Szene setzen die Ware."],["Schaufensterwechsel","Neu gestalten, damit die Auslage frisch und aktuell wirkt."],["Preisauszeichnung im Fenster","Wichtige Ware mit Preis – Kunden sehen sofort, was sie kostet."]]],
["Verkaufsformen","#0d9488",[["Bedienung","Verkäufer berät und reicht die Ware – typisch für Juwelier."],["Selbstbedienung","Kunde nimmt sich die Ware selbst – typisch im Supermarkt."],["Vorwahl","Kunde sucht aus, dann hilft das Personal an der Kasse."],["Fernverkauf (Online)","Kauf ohne Verkaufsraum, z. B. per Webshop."]]],
["Zonen im Verkaufsraum","#dc2626",[["Eingangszone","Erster Eindruck: Aktionsware und einladende Gestaltung."],["Hauptlaufweg","Hauptweg durch den Laden, auf dem die meisten Kunden gehen."],["Kassenzone","Bereich am Ausgang mit Impulsartikeln, Wartezeit der Kunden."],["Stopp-Zone (Totzone)","Ecken und Randbereiche, die Kunden wenig besuchen."]]],
["Warenträger","#ea580c",[["Regal","Standard-Träger für Ware – flexibel verstellbar."],["Gondel","Freistehendes Doppelregal mit Gängen auf beiden Seiten."],["Tisch / Wühltisch","Für Sonderangebote oder Restposten zum Durchsuchen."],["Kleiderständer","Hängende Ware wie Jacken und Hemden."]]],
["Regalzonen","#b45309",[["Reckzone","Ganz oben: Reserveware, schwer erreichbar."],["Sichtzone","Augenhöhe: Markenware und Neuheiten, höchster Umsatz."],["Greifzone","Hüfthöhe: leicht erreichbar, Alltagsware."],["Bückzone","Unten: schwere und große Packungen."]]],
["Platzierungsarten","#16a34a",[["Horizontale Platzierung","Gleiche Ware nebeneinander auf einer Ebene."],["Vertikale Platzierung","Gleiche Ware von oben nach unten durch alle Regalzonen."],["Blockplatzierung","Viel Ware einer Art in einem großen Block – wirkt wie Masse."],["Zweitplatzierung","Ware wird zusätzlich an einer zweiten Stelle platziert."]]],
["Preisauszeichnung","#db2777",[["Preisangabenverordnung","Gesetz: Endpreise einschließlich Mehrwertsteuer müssen angegeben werden."],["Grundpreis","Preis je 1 kg oder 1 Liter – Vergleich von Waren möglich."],["Preisschild am Regal","Regalschild mit Preis und Artikelbezeichnung."],["Elektronisches Preisschild","Digitales Display, Preise sind per Klick änderbar."]]]]
assert len(GR)==8 and all(len(g[2])==4 for g in GR)
v.span("var GR=[", "var app=document.getElementById('app'),G;", "var GR="+json.dumps(GR,ensure_ascii=False)+";\n")
T = pathlib.Path(__file__).parent / "tr"
exec(open(T/"quartett_vr.py",encoding="utf-8").read()); exec(open(T/"quartett_rules.py",encoding="utf-8").read())
sprachhilfe_quartett(v, VR, QR, ["vi","ar","tr","es","pt","ru"], "Regalzonen", "Greifzone")
v.save()
