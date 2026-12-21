#!/usr/bin/env python3
"""Baut die Modul-Escape-Rooms (LF4 M5, LF2 M14) aus vorlage.html + Daten + SVG-Szene.
Aufruf: python3 tools/escape-modul/bauen.py   (im Repo-Root)"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from uebersetzungen import T, UI, LANGS
HIER = pathlib.Path(__file__).parent
ROOT = HIER.parent.parent
V = (HIER / "vorlage.html").read_text(encoding="utf-8")

def hot(i, x, y, lab):
    return (f'<g class="hot" data-i="{i}" tabindex="0" role="button" aria-label="Station {i+1}: {lab}">'
            f'<circle class="ring" cx="{x}" cy="{y}" r="24"/><circle class="kern" cx="{x}" cy="{y}" r="24"/>'
            f'<text class="n" x="{x}" y="{y+8}">{i+1}</text><text class="lab" x="{x}" y="{y+46}">{lab}</text></g>')

# ---------------------------------------------------------------- LF4 M5: Grundriss
def szene_lf4(labels):
    pos = [(330, 378), (400, 300), (230, 175), (560, 175), (140, 338)]
    s = '''<svg viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grundriss des Möbelhauses Nordlicht">
<defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2c5a8c" stroke-width=".6" opacity=".55"/></pattern>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a4a"/><stop offset="1" stop-color="#061629"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ff9f1c"/></linearGradient></defs>
<rect width="800" height="460" fill="url(#bg)"/><rect width="800" height="460" fill="url(#g)"/>
<rect x="38" y="28" width="724" height="404" rx="6" fill="#0d3357" fill-opacity=".55" stroke="#cfe6ff" stroke-width="5"/>
<rect x="340" y="426" width="120" height="12" fill="#061629"/><path d="M340 432H460" stroke="#ffd43b" stroke-width="5" stroke-dasharray="10 6"/>
<text x="400" y="452" fill="#ffd43b" font-size="14" font-weight="700" text-anchor="middle" font-family="Segoe UI,Arial">▲ EINGANG</text>
<!-- Wandregale -->
<g fill="#2f6aa3" stroke="#9dc3e6" stroke-width="2"><rect x="56" y="40" width="688" height="22" rx="3"/><rect x="48" y="80" width="22" height="230" rx="3"/><rect x="730" y="80" width="22" height="200" rx="3"/></g>
<text x="400" y="56" fill="#dcecff" font-size="12" text-anchor="middle" font-family="Segoe UI,Arial">Wandregale (hoch)</text>
<!-- Arena: Warenträger steigen nach aussen an -->
<g stroke="#9dc3e6" stroke-width="2"><rect x="150" y="105" width="150" height="26" rx="3" fill="#3a78b5"/><rect x="170" y="140" width="110" height="20" rx="3" fill="#4d8fd0"/>
<rect x="500" y="105" width="150" height="26" rx="3" fill="#3a78b5"/><rect x="520" y="140" width="110" height="20" rx="3" fill="#4d8fd0"/>
<rect x="150" y="215" width="130" height="30" rx="3" fill="#3a78b5"/><rect x="520" y="215" width="130" height="30" rx="3" fill="#3a78b5"/>
<rect x="110" y="270" width="90" height="26" rx="3" fill="#4d8fd0"/><rect x="600" y="270" width="90" height="26" rx="3" fill="#4d8fd0"/>
<rect x="260" y="270" width="80" height="24" rx="3" fill="#4d8fd0"/><rect x="460" y="270" width="80" height="24" rx="3" fill="#4d8fd0"/></g>
<!-- Faszinationspunkt -->
<circle cx="400" cy="185" r="40" fill="#143f6b" stroke="url(#gold)" stroke-width="4" stroke-dasharray="3 6"/>
<path d="M400 150l9 22 24 2-18 16 6 24-21-13-21 13 6-24-18-16 24-2z" fill="url(#gold)"/>
<text x="400" y="244" fill="#ffe27a" font-size="13" font-weight="700" text-anchor="middle" font-family="Segoe UI,Arial">Faszinationspunkt</text>
<!-- Kasse + Ruhezone -->
<rect x="620" y="378" width="120" height="40" rx="6" fill="#1b7f5a" stroke="#8ff0c5" stroke-width="2"/><text x="680" y="403" fill="#fff" font-size="14" font-weight="700" text-anchor="middle" font-family="Segoe UI,Arial">Kasse</text>
<rect x="60" y="330" width="160" height="40" rx="8" fill="#7a4fb5" fill-opacity=".8" stroke="#d4b6ff" stroke-width="2"/>
<!-- Laufweg Loop -->
<path d="M400 420 V330 H110 V95 H690 V330 H500 V420" fill="none" stroke="#ffd43b" stroke-width="4" stroke-dasharray="12 9" opacity=".85"/>
<g fill="#ffd43b"><path d="M110 250l-8 12h16z"/><path d="M400 95l-12-8v16z" transform="translate(120 0)"/><path d="M690 200l8-12h-16z" transform="rotate(180 690 200)"/><path d="M300 330l12-8v16z" transform="rotate(180 300 330)"/></g>
'''
    for i, (x, y) in enumerate(pos):
        s += hot(i, x, y, labels[i])
    return s + '</svg>'

# ---------------------------------------------------------------- LF2 M14: Spielwarenladen am Abend
def szene_lf2(labels):
    pos = [(400, 322), (610, 150), (150, 205), (255, 372), (660, 345)]
    s = '''<svg viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spielwarenhaus Sternschnuppe kurz vor Ladenschluss">
<defs><linearGradient id="wand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1240"/><stop offset="1" stop-color="#3a1b4f"/></linearGradient>
<linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3f26"/><stop offset="1" stop-color="#3b2214"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
<rect width="800" height="460" fill="url(#wand)"/>
<!-- Schaufenster mit Schnee -->
<rect x="300" y="26" width="200" height="110" rx="8" fill="#0c0a26" stroke="#c9b6ff" stroke-width="4"/>
<g fill="#fff" opacity=".9"><circle cx="330" cy="50" r="2.5"/><circle cx="372" cy="80" r="2"/><circle cx="410" cy="45" r="3"/><circle cx="450" cy="98" r="2.5"/><circle cx="480" cy="62" r="2"/><circle cx="350" cy="115" r="2"/><circle cx="430" cy="120" r="3"/></g>
<path d="M304 132q40-14 80-4t110 0v4H304z" fill="#fff"/>
<!-- Uhr -->
<circle cx="62" cy="76" r="32" fill="#fff8e1" stroke="#ffd43b" stroke-width="5"/><path d="M62 76V54M62 76l18 10" stroke="#222" stroke-width="5" stroke-linecap="round"/><text x="62" y="126" fill="#ffd43b" font-size="14" font-weight="700" text-anchor="middle" font-family="Segoe UI,Arial">17:30 Uhr</text>
<!-- Lichterkette -->
<path d="M0 18Q100 52 200 18T400 18T600 18T800 18" fill="none" stroke="#333" stroke-width="2"/>
<g><circle cx="50" cy="34" r="6" fill="#ff5d5d"/><circle cx="150" cy="37" r="6" fill="#ffd43b"/><circle cx="250" cy="30" r="6" fill="#51cf66"/><circle cx="350" cy="36" r="6" fill="#4dabf7"/><circle cx="550" cy="36" r="6" fill="#ff5d5d"/><circle cx="650" cy="30" r="6" fill="#ffd43b"/><circle cx="750" cy="37" r="6" fill="#51cf66"/></g>
<!-- Boden -->
<rect y="300" width="800" height="160" fill="url(#boden)"/><g stroke="#2a180d" stroke-width="2" opacity=".6"><path d="M0 340H800M0 385H800M0 430H800"/></g>
<!-- Weihnachtsbaum -->
<rect x="140" y="268" width="20" height="34" fill="#5a3a22"/>
<path d="M150 90l-46 70h26l-44 62h30l-52 62h172l-52-62h30l-44-62h26z" fill="#1e7a46"/><path d="M150 90l-30 46h60zM150 150l-40 56h80z" fill="#2da35f" opacity=".6"/>
<path d="M150 62l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffd43b"/>
<g><circle cx="120" cy="190" r="6" fill="#ff5d5d"/><circle cx="170" cy="170" r="6" fill="#4dabf7"/><circle cx="140" cy="232" r="6" fill="#ffd43b"/><circle cx="190" cy="248" r="6" fill="#ff5d5d"/><circle cx="105" cy="262" r="6" fill="#51cf66"/></g>
<circle cx="150" cy="190" r="110" fill="url(#glow)" opacity=".35"/>
<!-- Regal mit Spielzeug -->
<rect x="540" y="90" width="150" height="190" rx="6" fill="#5b3a8c" stroke="#d4b6ff" stroke-width="3"/><path d="M540 152H690M540 214H690" stroke="#d4b6ff" stroke-width="3"/>
<rect x="556" y="116" width="34" height="34" rx="4" fill="#ff5d5d"/><rect x="598" y="124" width="30" height="26" rx="4" fill="#4dabf7"/><circle cx="660" cy="134" r="16" fill="#ffd43b"/>
<path d="M560 212v-40l22-16 22 16v40z" fill="#51cf66"/><circle cx="640" cy="196" r="17" fill="#ff922b"/><rect x="662" y="180" width="18" height="32" rx="3" fill="#cc5de8"/>
<rect x="560" y="236" width="40" height="38" rx="6" fill="#4dabf7"/><circle cx="640" cy="256" r="19" fill="#ff5d5d"/><rect x="662" y="240" width="20" height="34" rx="3" fill="#ffd43b"/>
<!-- Beratungssessel -->
<rect x="215" y="332" width="90" height="46" rx="14" fill="#b23a48"/><rect x="205" y="318" width="22" height="62" rx="10" fill="#8a2a36"/><rect x="293" y="318" width="22" height="62" rx="10" fill="#8a2a36"/><rect x="225" y="310" width="70" height="30" rx="10" fill="#cf4b5b"/>
<!-- Kasse / Theke -->
<rect x="590" y="330" width="150" height="76" rx="8" fill="#3d2b6b" stroke="#d4b6ff" stroke-width="3"/><rect x="612" y="300" width="64" height="36" rx="5" fill="#222" stroke="#aaa" stroke-width="2"/><rect x="622" y="308" width="44" height="14" fill="#51cf66"/>
<rect x="696" y="310" width="30" height="22" rx="3" fill="#ff5d5d"/><path d="M696 321h30M711 310v22" stroke="#ffd43b" stroke-width="3"/>
<!-- Kunde -->
<ellipse cx="400" cy="372" rx="48" ry="9" fill="#000" opacity=".3"/>
<rect x="372" y="262" width="56" height="100" rx="22" fill="#2b7bd6"/><circle cx="400" cy="236" r="26" fill="#ffd2a8"/><path d="M374 230q26-34 52 0z" fill="#5a3a22"/>
<circle cx="391" cy="238" r="3" fill="#222"/><circle cx="409" cy="238" r="3" fill="#222"/><path d="M392 249q8 6 16 0" fill="none" stroke="#b5533c" stroke-width="2.5" stroke-linecap="round"/>
<path d="M375 284l-24 34M425 284l22 22" stroke="#2b7bd6" stroke-width="14" stroke-linecap="round"/><rect x="432" y="298" width="26" height="22" rx="3" fill="#ffd43b"/>
<g font-family="Segoe UI,Arial" font-weight="700" font-size="15"><rect x="430" y="196" width="150" height="30" rx="14" fill="#fff"/><path d="M440 226l-10 12 24-12z" fill="#fff"/><text x="505" y="216" fill="#222" text-anchor="middle">Hmm … welche nehme ich?</text></g>
'''
    for i, (x, y) in enumerate(pos):
        s += hot(i, x, y, labels[i])
    return s + '</svg>'

# ---------------------------------------------------------------- Daten
LF4 = dict(
    titel="Escape Room – Das Möbelhaus Nordlicht | LF 4 Modul 5: Raumaufteilung und Laufwege",
    kopf="Escape Room · Möbelhaus Nordlicht", lftxt="Lernfeld 4 · Waren präsentieren · Modul 5: Raumaufteilung und Laufwege",
    bg1="#061629", bg2="#14497a", ak="#ffd43b", ak2="#ff9f1c",
    story=("<b>Samstag, 7:30 Uhr – Eröffnung in 20 Minuten!</b> Das neue Möbelhaus Nordlicht öffnet gleich. Doch der Chef hat die "
           "Lagertür mit dem Zahlencode gesichert – und ist im Stau. Seine Zettel mit dem Code hat er im Laden versteckt: "
           "an <b>fünf Stellen im Grundriss</b>. Tippt auf die gelben Punkte, löst die Aufgaben und sammelt <b>5 Ziffern</b>. "
           "Die Reihenfolge ist die der Stationen 1 bis 5. Die Uhr startet mit eurer ersten Station. <b>Ihr habt 20 Minuten!</b>"),
    tresor="🔒 Die Lagertür", minuten=20,
    siegTitel="Geschafft – das Möbelhaus ist eröffnet!",
    siegText="Die Tür springt auf, die Kunden strömen herein – und dank guter Raumaufteilung finden sie alles.",
    verlorenText="Die Kunden stehen vor verschlossener Tür. Aber: Jede Station, die ihr gelöst habt, bleibt Lernstoff. Auf ein Neues!",
    stationen=[
     dict(name="Eingang: Flächen", kurz="Kunden-, Waren- und übrige Fläche", ziffer="4",
      intro="Am Eingang hängt der Flächenplan. Ordnet zu, welche Fläche gemeint ist.",
      tipp="Kundenfläche = alles, wo der Kunde geht. Warenfläche = wo die Ware steht. Übrige Verkaufsfläche = Service.",
      aufg=[dict(t="match", q="Zu welcher Fläche gehört das?", rows=[["Laufwege, Ein- und Ausgänge, Treppen","Kundenfläche"],["Regale und Warenträger mit Ware","Warenfläche"],["Kassen, Anprobe und Ruhezonen","übrige Verkaufsfläche"]], opts=["Kundenfläche","Warenfläche","übrige Verkaufsfläche"]),
            dict(t="luecke", q="Zu welcher Fläche gehören die Laufwege?", o=["Kundenfläche","Warenfläche","übrige Verkaufsfläche","Lagerfläche"], r=0)]),
     dict(name="Mitte: Wegeführung", kurz="Kreuz, Stern, Koje, Loop", ziffer="1",
      intro="Auf dem Boden kleben Pfeile. Welches Prinzip steckt dahinter?",
      tipp="Zwangsumlauf = der Kunde kann nicht abweichen. Loop = Rundweg, kein Stück doppelt.",
      aufg=[dict(t="match", q="Ordnet die Begriffe den Erklärungen zu.", rows=[["Kreuzprinzip","Gänge kreuzen sich rechtwinklig"],["Sternprinzip","Wege führen von einem Mittelpunkt weg"],["Kojenprinzip","viele Nischen mit engem Kontakt zur Ware"],["Loop","Rundweg durch den ganzen Laden"]]),
            dict(t="mc", q="Bei welcher Wegeführung kann der Kunde nicht vom Weg abweichen?", o=["Zwangsumlauf","Loop","Kreuzprinzip","Sternprinzip"], r=0)]),
     dict(name="Regale: Warenträger", kurz="Höhe, Gänge, Arenaprinzip", ziffer="7",
      intro="Der Azubi hat die Regale umgestellt. Passt das so?",
      tipp="Niedrig in der Mitte, damit man den ganzen Laden sieht. Arena = wie ein Stadion.",
      aufg=[dict(t="mc", q="Wie hoch sollten Warenträger in der Ladenmitte höchstens sein?", o=["etwa 1,00 m","etwa 1,50 m","etwa 2,20 m","so hoch wie möglich"], r=1),
            dict(t="mc", q="Beim Arenaprinzip …", o=["sind alle Regale gleich hoch","steigen die Warenträger nach außen an","stehen die höchsten Regale in der Mitte","gibt es keine Wandregale"], r=1),
            dict(t="luecke", q="Bei der Anordnung der Warenträger achtet man auf ___ Gänge ohne Barrieren.", o=["breite","schmale","dunkle","enge"], r=0)]),
     dict(name="Stern: Faszinationspunkt", kurz="Blickfang, der Wege unterbricht", ziffer="2",
      intro="In der Mitte glänzt die große Deko mit Ware.",
      tipp="Das Wort sagt es schon: Kunden sind fasziniert und gehen tiefer in den Laden.",
      aufg=[dict(t="mc", q="Was ist ein Faszinationspunkt?", o=["Dekoration mit Ware, die lange Wege unterbricht und Blicke anzieht","ein Notausgang","die Kasse","ein Lager"], r=0),
            dict(t="mc", q="Ein Möbelhaus führt Kunden mit Pfeilen am Boden durch alle Abteilungen, Abkürzungen gibt es nicht. Welche Wegeführung ist das?", o=["Zwangsumlauf","Kreuzprinzip","Sternprinzip","Kojenprinzip"], r=0)]),
     dict(name="Sofa-Ecke: Barrierefrei", kurz="Hilfen für ältere Kunden", ziffer="9",
      intro="Frau Petersen (82) möchte in Ruhe einkaufen. Was hilft ihr?",
      tipp="Denkt an Sitzen, Lesen und Platz zum Gehen.",
      aufg=[dict(t="multi", q="Welche zwei Maßnahmen helfen älteren Kunden?", o=["Sitzmöglichkeiten","größere Preisschilder","engere Gänge","Waren nur in der Reckzone","lautere Musik"], r=[0,1]),
            dict(t="luecke", q="Ziel einer guten Raumaufteilung ist ein flüssiger ___.", o=["Kundenstrom","Lagerbestand","Rabatt","Nachtdienst"], r=0)]),
    ],
    labels=["Eingang","Mitte","Regale","Blickfang","Sofa-Ecke"],
    out="LF4_M_5_Escape_Room.html", szene=szene_lf4)

LF2 = dict(
    titel="Escape Room – Spielwarenhaus Sternschnuppe | LF 2 Modul 14: Der Kaufabschluss",
    kopf="Escape Room · Spielwarenhaus Sternschnuppe", lftxt="Lernfeld 2 · Verkaufsgespräche kundenorientiert führen · Modul 14: Der Kaufabschluss",
    bg1="#120a2e", bg2="#4a2380", ak="#ff8fa3", ak2="#ffd43b",
    story=("<b>23. Dezember, 17:30 Uhr – in 30 Minuten ist Ladenschluss!</b> Das Spielwarenhaus Sternschnuppe ist voll. Die letzten Kunden "
           "zögern noch, und die Geschenke-Kasse (der Tresor mit den Gutscheinen) ist verriegelt. Die Chefin hat den Code in <b>fünf "
           "Verkaufssituationen</b> versteckt: Wer den Kaufabschluss richtig führt, bekommt je eine Ziffer. Tippt auf die rosa Punkte! "
           "Die Uhr startet mit eurer ersten Station. <b>Ihr habt 20 Minuten!</b>"),
    tresor="🎁 Die Geschenke-Kasse", minuten=20,
    siegTitel="Frohe Weihnachten – die Kasse ist offen!",
    siegText="Alle Kunden gehen zufrieden mit ihren Geschenken nach Hause. Ihr habt den Kaufabschluss gemeistert.",
    verlorenText="Der Laden schließt und die Kasse bleibt zu. Schaut euch die Stationen noch einmal an und versucht es erneut!",
    stationen=[
     dict(name="Kunde: Kaufsignale", kurz="sprachlich oder körpersprachlich?", ziffer="3",
      intro="Der Kunde in der Mitte schaut schon die ganze Zeit auf das Spielzeug. Erkennt ihr seine Kaufsignale?",
      tipp="Sprachlich = der Kunde sagt/fragt etwas. Körpersprachlich = der Körper verrät es, ohne Worte.",
      aufg=[dict(t="match", q="Welches Kaufsignal ist das?", rows=[["Der Kunde fragt: „Kann ich mit Kreditkarte bezahlen?“","sprachliches Kaufsignal"],["Der Kunde greift unbewusst nach seinem Geldbeutel","körpersprachliches Kaufsignal"],["Der Kunde fragt nach der Lieferzeit","sprachliches Kaufsignal"],["Der Kunde nickt zustimmend","körpersprachliches Kaufsignal"]], opts=["sprachliches Kaufsignal","körpersprachliches Kaufsignal"])]),
     dict(name="Regal: Abschlusstechniken", kurz="Beispielsätze zuordnen", ziffer="8",
      intro="Am Regal übt ihr die Sätze für den Abschluss.",
      tipp="Zwei positive Möglichkeiten = Alternative. Wichtigste Vorzüge noch einmal nennen = Zusammenfassung.",
      aufg=[dict(t="match", q="Welche Technik passt zum Satz?", rows=[["„Möchten Sie den Artikel gleich mitnehmen oder nutzen Sie unseren Lieferservice?“","Alternativfrage"],["„Das Modell ist leicht, robust und passt genau in Ihr Budget.“","Zusammenfassung"],["„Ich empfehle Ihnen dieses Set, weil es für Kinder ab 4 Jahren geeignet ist.“","Empfehlung"],["„Von den drei Modellen passen nur zwei zu Ihrem Budget.“","Verringerung der Auswahl"]], opts=["Alternativfrage","Zusammenfassung","Empfehlung","Verringerung der Auswahl"])]),
     dict(name="Baum: Grundwissen", kurz="Wie viele Techniken? Wozu?", ziffer="5",
      intro="Unter dem Weihnachtsbaum liegt der Spickzettel der Chefin – mit Fragen.",
      tipp="Das Lehrbuch nennt: Ja-Fragen, Verringerung der Auswahl, Alternativfrage, Zusammenfassung, Empfehlung, direkte Kaufaufforderung.",
      aufg=[dict(t="mc", q="Wie viele Abschlusstechniken nennt das Lehrbuch?", o=["Drei","Vier","Fünf","Sechs"], r=3),
            dict(t="mc", q="Wozu dient die Verringerung der Auswahl?", o=["Um Regalplatz zu sparen","Um dem Kunden die Wahl zu erleichtern und die Entscheidung zu beschleunigen","Um teurere Ware zu verkaufen","Um den Kunden zu verwirren"], r=1)]),
     dict(name="Sessel: Empfehlung", kurz="Unsicherer Kunde, kein Druck", ziffer="0",
      intro="Eine Kundin sitzt unsicher im Sessel und fragt: „Was würden Sie nehmen?“",
      tipp="Der Verkäufer muss seinen Rat fachlich begründen. Und: kein Druck!",
      aufg=[dict(t="mc", q="Wann setzt der Verkäufer die Empfehlung ein?", o=["Bei jedem Kunden","Wenn der Kunde unsicher ist und nach seiner Meinung fragt","Wenn der Kunde es eilig hat","Nie"], r=1),
            dict(t="mc", q="Was gilt bei der direkten Kaufaufforderung?", o=["Möglichst viel Druck ausüben","Vorsicht, den Kunden nicht unter Druck setzen","Immer einen Rabatt anbieten","Sie ist verboten"], r=1)]),
     dict(name="Kasse: Bekräftigung", kurz="Kaufkater verhindern", ziffer="6",
      intro="Der Kunde zahlt – aber er schaut plötzlich zweifelnd. Jetzt hilft die Bekräftigung der Kaufentscheidung.",
      tipp="Drei Wege: Kaufmotiv unterstützen, Umtausch erwähnen, langlebige Qualität bestätigen.",
      aufg=[dict(t="luecke", q="Bereut der Kunde den Kauf direkt nach dem Abschluss, spricht man vom …", o=["Kaufkater","Kaufmotiv","Kaufsignal","Kaufvertrag"], r=0),
            dict(t="multi", q="Welche drei Wege gehören zur Bekräftigung der Kaufentscheidung?", o=["Das Kaufmotiv unterstützen","Auf die Umtauschmöglichkeit hinweisen","Die langlebige Qualität bestätigen","Sagen, dass es nichts Besseres gab","Den Kunden schnell aus dem Laden drängen"], r=[0,1,2])]),
    ],
    labels=["Kunde","Regal","Weihnachtsbaum","Sessel","Kasse"],
    out="LF2_M_14_Escape_Room.html", szene=szene_lf2)

def sammle(raeume):
    """Alle deutschen Texte in fester Reihenfolge (Index = Schlüssel in uebersetzungen.T)."""
    S, L = [], []
    for d in raeume:
        for k in ("story", "tresor", "siegTitel", "siegText", "verlorenText"): S.append(d[k])
        for s in d["stationen"]:
            S += [s["name"], s["kurz"], s["intro"], s["tipp"]]
            for a in s["aufg"]:
                S.append(a["q"])
                if a["t"] == "match":
                    S += [r[1] for r in a["rows"]]; L += [r[0] for r in a["rows"]]
                else: S += a["o"]
    out = []
    for x in S + L:
        if x not in out: out.append(x)
    return out

ALLE = sammle([LF4, LF2])
assert len(ALLE) == len(T), (len(ALLE), len(T))
DE2TR = {de: T[i] for i, de in enumerate(ALLE)}

for d in (LF4, LF2):
    mein = set(sammle([d]))
    tr = {code: {de: v[j] for de, v in DE2TR.items() if de in mein} for j, (code, _, _) in enumerate(LANGS)}
    ui = {k: v for k, v in UI.items()}
    data = dict(minuten=d["minuten"], siegTitel=d["siegTitel"], siegText=d["siegText"], verlorenText=d["verlorenText"], stationen=d["stationen"], story=d["story"], tresor=d["tresor"], tr=tr, ui=ui, langs=[[c, n, r] for c, n, r in LANGS])
    h = V
    for k, v in {"__TITEL__": d["titel"], "__KOPF__": d["kopf"], "__LFTXT__": d["lftxt"], "__BG1__": d["bg1"], "__BG2__": d["bg2"],
                 "__AK__": d["ak"], "__AK2__": d["ak2"], "__STORY__": d["story"], "__TRESORNAME__": d["tresor"],
                 "__SZENE__": d["szene"](d["labels"]), "__DATA__": json.dumps(data, ensure_ascii=False)}.items():
        h = h.replace(k, v)
    (ROOT / d["out"]).write_text(h, encoding="utf-8")
    print("geschrieben:", d["out"], len(h))
