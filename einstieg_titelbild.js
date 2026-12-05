/* Titelseite für die Live-Einstiege: großes Foto (Unsplash) + Einstiegsfrage, bevor das Spiel startet.
   Einbinden mit <script src="einstieg_titelbild.js"></script> vor </body>.
   Erscheint nur an der Tafel / beim ersten Öffnen – nicht auf Schüler-Handys, die per QR (?s=…) beitreten.
   Nach „Los geht’s“ bleibt sie in diesem Browser-Tab weg; neuer Tab = Titelseite wieder da.
   Daten: E = Datei → Modul-Schlüssel, M = Schlüssel → {c: Kopfzeile, t: Titel, q: Einstiegsfrage, p: Unsplash-Foto, n: Fotograf, u: Unsplash-Name}. */
(function(){
  if(window.__etb)return;window.__etb=1;
  if(/[?&]s=/.test(location.search))return;
  var E={"Englisch_M_10_Einstieg_live.html": "Englisch_M_10", "Englisch_M_11_Einstieg_live.html": "Englisch_M_11", "Englisch_M_12_Einstieg_live.html": "Englisch_M_12", "Englisch_M_1_Einstieg_live.html": "Englisch_M_1", "Englisch_M_2_Einstieg_live.html": "Englisch_M_2", "Englisch_M_3_Einstieg_live.html": "Englisch_M_3", "Englisch_M_4_Einstieg_live.html": "Englisch_M_4", "Englisch_M_5_Einstieg_live.html": "Englisch_M_5", "Englisch_M_6_Einstieg_live.html": "Englisch_M_6", "Englisch_M_7_Einstieg_live.html": "Englisch_M_7", "Englisch_M_8_Einstieg_live.html": "Englisch_M_8", "Englisch_M_9_Einstieg_live.html": "Englisch_M_9", "Fachlager_Mathe_Dreisatz_Einstieg.html": "Fachlager_Mathe_Dreisatz", "LF1_M_10_Einstieg_live.html": "LF1_M_10", "LF1_M_10_Einstieg_live_uebersetzt.html": "LF1_M_10", "LF1_M_11_Einstieg_live.html": "LF1_M_11", "LF1_M_11_Einstieg_live_uebersetzt.html": "LF1_M_11", "LF1_M_12_Einstieg_live_uebersetzt.html": "LF1_M_12", "LF1_M_13_Einstieg_live.html": "LF1_M_13", "LF1_M_2_Einstieg_live.html": "LF1_M_2", "LF1_M_3_Einstieg_live.html": "LF1_M_3", "LF1_M_4_Einstieg_live.html": "LF1_M_4", "LF1_M_7_Einstieg_live_uebersetzt.html": "LF1_M_7", "LF1_M_8_Einstieg_live_uebersetzt.html": "LF1_M_8", "LF1_M_9_Einstieg_live_uebersetzt.html": "LF1_M_9", "LF2_M_10_Einstieg_live.html": "LF2_M_10", "LF2_M_10_Einstieg_live_uebersetzt.html": "LF2_M_10", "LF2_M_11_Einstieg_live.html": "LF2_M_11", "LF2_M_11_Einstieg_live_uebersetzt.html": "LF2_M_11", "LF2_M_12_Einstieg_live.html": "LF2_M_12", "LF2_M_12_Einstieg_live_uebersetzt.html": "LF2_M_12", "LF2_M_13_Einstieg_live.html": "LF2_M_13", "LF2_M_13_Einstieg_live_uebersetzt.html": "LF2_M_13", "LF2_M_14_Einstieg_live.html": "LF2_M_14", "LF2_M_14_Einstieg_live_uebersetzt.html": "LF2_M_14", "LF2_M_15_Einstieg_live.html": "LF2_M_15", "LF2_M_15_Einstieg_live_uebersetzt.html": "LF2_M_15", "LF2_M_1_Einstieg_live_uebersetzt.html": "LF2_M_1", "LF2_M_2_Einstieg_live.html": "LF2_M_2", "LF2_M_2_Einstieg_live_uebersetzt.html": "LF2_M_2", "LF2_M_3_Einstieg_live.html": "LF2_M_3", "LF2_M_3_Einstieg_live_uebersetzt.html": "LF2_M_3", "LF2_M_4_Einstieg_live.html": "LF2_M_4", "LF2_M_4_Einstieg_live_uebersetzt.html": "LF2_M_4", "LF2_M_5_Einstieg_live.html": "LF2_M_5", "LF2_M_5_Einstieg_live_uebersetzt.html": "LF2_M_5", "LF2_M_6_Einstieg_live.html": "LF2_M_6", "LF2_M_6_Einstieg_live_uebersetzt.html": "LF2_M_6", "LF2_M_7_Einstieg_live.html": "LF2_M_7", "LF2_M_7_Einstieg_live_uebersetzt.html": "LF2_M_7", "LF2_M_8_Einstieg_live.html": "LF2_M_8", "LF2_M_8_Einstieg_live_uebersetzt.html": "LF2_M_8", "LF2_M_9_Einstieg_live.html": "LF2_M_9", "LF2_M_9_Einstieg_live_uebersetzt.html": "LF2_M_9", "LF3_M_10_Einstieg_live.html": "LF3_M_10", "LF3_M_11_Einstieg_live.html": "LF3_M_11", "LF3_M_12_Einstieg_live.html": "LF3_M_12", "LF3_M_13_Einstieg_live.html": "LF3_M_13", "LF3_M_14_Einstieg_live.html": "LF3_M_14", "LF3_M_15_Einstieg_live.html": "LF3_M_15", "LF3_M_16_Einstieg_live.html": "LF3_M_16", "LF3_M_17_Einstieg_live.html": "LF3_M_17", "LF3_M_18_Einstieg_live.html": "LF3_M_18", "LF3_M_1_Einstieg_live.html": "LF3_M_1", "LF3_M_2_Einstieg_live.html": "LF3_M_2", "LF3_M_3_Einstieg_live.html": "LF3_M_3", "LF3_M_4_Einstieg_live.html": "LF3_M_4", "LF3_M_5_Einstieg_live.html": "LF3_M_5", "LF3_M_6_Einstieg_live.html": "LF3_M_6", "LF3_M_7_Einstieg_live.html": "LF3_M_7", "LF3_M_8_Einstieg_live.html": "LF3_M_8", "LF3_M_9_Einstieg_live.html": "LF3_M_9", "LF4_M_10_Einstieg_live.html": "LF4_M_10", "LF4_M_11_Einstieg_live.html": "LF4_M_11", "LF4_M_1_Einstieg_live.html": "LF4_M_1", "LF4_M_2_Einstieg_live.html": "LF4_M_2", "LF4_M_3_Einstieg_live.html": "LF4_M_3", "LF4_M_4_Einstieg_live.html": "LF4_M_4", "LF4_M_5_Einstieg_live.html": "LF4_M_5", "LF4_M_6_Einstieg_live.html": "LF4_M_6", "LF4_M_7_Einstieg_live.html": "LF4_M_7", "LF4_M_8_Einstieg_live.html": "LF4_M_8", "LF4_M_9_Einstieg_live.html": "LF4_M_9", "LF5_Einstieg_-_Werbe-Check.html": "LF5_Werbe-Check", "LF5_M_10_Digitaler_Einstieg.html": "LF5_M_10", "LF5_M_10_Einstieg_live.html": "LF5_M_10", "LF5_M_11_Digitaler_Einstieg.html": "LF5_M_11", "LF5_M_11_Einstieg_live.html": "LF5_M_11", "LF5_M_1_Digitaler_Einstieg.html": "LF5_M_1", "LF5_M_1_Einstieg_live.html": "LF5_M_1", "LF5_M_2_Digitaler_Einstieg.html": "LF5_M_2", "LF5_M_2_Einstieg_live.html": "LF5_M_2", "LF5_M_3_Digitaler_Einstieg.html": "LF5_M_3", "LF5_M_3_Einstieg_live.html": "LF5_M_3", "LF5_M_4_Digitaler_Einstieg.html": "LF5_M_4", "LF5_M_4_Einstieg_live.html": "LF5_M_4", "LF5_M_5_Digitaler_Einstieg.html": "LF5_M_5", "LF5_M_5_Einstieg_live.html": "LF5_M_5", "LF5_M_6_Digitaler_Einstieg.html": "LF5_M_6", "LF5_M_6_Einstieg_live.html": "LF5_M_6", "LF5_M_7_Digitaler_Einstieg.html": "LF5_M_7", "LF5_M_7_Einstieg_live.html": "LF5_M_7", "LF5_M_8_Digitaler_Einstieg.html": "LF5_M_8", "LF5_M_8_Einstieg_live.html": "LF5_M_8", "LF5_M_9_Digitaler_Einstieg.html": "LF5_M_9", "LF5_M_9_Einstieg_live.html": "LF5_M_9", "LF7_M_10_Einstieg_live.html": "LF7_M_10", "LF7_M_11_Einstieg_live.html": "LF7_M_11", "LF7_M_12_Einstieg_live.html": "LF7_M_12", "LF7_M_13_Einstieg_live.html": "LF7_M_13", "LF7_M_14_Einstieg_live.html": "LF7_M_14", "LF7_M_1_Einstieg_live.html": "LF7_M_1", "LF7_M_2_Einstieg_live.html": "LF7_M_2", "LF7_M_3_Einstieg_live.html": "LF7_M_3", "LF7_M_5_Einstieg_live.html": "LF7_M_5", "LF7_M_6_Einstieg_live.html": "LF7_M_6", "LF7_M_7_Einstieg_live.html": "LF7_M_7", "LF7_M_8_Einstieg_live.html": "LF7_M_8", "LF7_M_9_Einstieg_live.html": "LF7_M_9", "LF8_M_2_Einstieg_Verdaechtigen-Galerie.html": "LF8_M_2", "LF8_M_3_Einstieg_Ladenwert-Auktion.html": "LF8_M_3", "LF8_M_4_Einstieg_Jahres-Kassenbon.html": "LF8_M_4", "LF9_Einstieg_-_Was_steckt_im_Preis.html": "LF9", "WPF-Grafiken_M_1_Einstieg_live.html": "WPF-Grafiken_M_1", "WPF-Grafiken_M_2_Einstieg_live.html": "WPF-Grafiken_M_2", "WPF-Grafiken_M_3_Einstieg_live.html": "WPF-Grafiken_M_3", "WPF-Grafiken_M_4_Einstieg_live.html": "WPF-Grafiken_M_4", "WPF-Grafiken_M_5_Einstieg_live.html": "WPF-Grafiken_M_5", "WPF-Grafiken_M_6_Einstieg_live.html": "WPF-Grafiken_M_6", "WiSo1_M_10_Einstieg_live.html": "WiSo1_M_10", "WiSo1_M_11_Einstieg_live.html": "WiSo1_M_11", "WiSo1_M_12_Einstieg_live.html": "WiSo1_M_12", "WiSo1_M_2_Einstieg_live.html": "WiSo1_M_2", "WiSo1_M_5_Einstieg_live.html": "WiSo1_M_5", "WiSo1_M_6_Einstieg_live.html": "WiSo1_M_6", "WiSo1_M_7_Einstieg_live.html": "WiSo1_M_7", "WiSo1_M_8_Einstieg_live.html": "WiSo1_M_8", "WiSo1_M_9_Einstieg_live.html": "WiSo1_M_9", "WiSo2_M_10_Einstieg.html": "WiSo2_M_10", "WiSo2_M_11_Einstieg.html": "WiSo2_M_11", "WiSo2_M_1_Einstieg.html": "WiSo2_M_1", "WiSo2_M_2_Einstieg.html": "WiSo2_M_2", "WiSo2_M_3_Einstieg.html": "WiSo2_M_3", "WiSo2_M_4_Einstieg.html": "WiSo2_M_4", "WiSo2_M_5_Einstieg.html": "WiSo2_M_5", "WiSo2_M_6_Einstieg.html": "WiSo2_M_6", "WiSo2_M_7_Einstieg.html": "WiSo2_M_7", "WiSo2_M_8_Einstieg.html": "WiSo2_M_8", "WiSo2_M_9_Einstieg.html": "WiSo2_M_9"};
  var M={
"Englisch_M_1": {
"c": "Englisch · Termin 1",
"t": "Welcome to our shop",
"q": "A tourist walks into your shop. What is the very first thing you say?",
"p": "photo-1787209516537-a8e66a1b4360",
"n": "Unzer",
"u": "unzer"
},
"Englisch_M_2": {
"c": "Englisch · Termin 2",
"t": "Numbers, prices and paying",
"q": "“That’s 19.99, please.” – Can you say prices in English without stopping?",
"p": "photo-1628527304948-06157ee3c8a6",
"n": "Towfiqu barbhuiya",
"u": "towfiqu999999"
},
"Englisch_M_3": {
"c": "Englisch · Termin 3",
"t": "What are you looking for?",
"q": "A customer looks lost in your shop. Which English question helps fast?",
"p": "photo-1525562723836-dca67a71d5f1",
"n": "Cam Morin",
"u": "camorin13"
},
"Englisch_M_4": {
"c": "Englisch · Termin 4",
"t": "Presenting a product",
"q": "Which product from your shop can you sell in English – in only three sentences?",
"p": "photo-1768225286074-9039931bb9d3",
"n": "Nguyễn Duy Hưng",
"u": "hungnguyenvn"
},
"Englisch_M_5": {
"c": "Englisch · Termin 5",
"t": "“It’s too expensive!”",
"q": "A customer says: “It’s too expensive!” – What do you answer?",
"p": "photo-1571907483091-fbe746bee132",
"n": "Angèle Kamp",
"u": "angelekamp"
},
"Englisch_M_6": {
"c": "Englisch · Termin 6",
"t": "Quick Five – vor der Übungsklausur 1",
"q": "Five quick questions – how much English do you still remember?",
"p": "photo-1471107340929-a87cd0f5b5f3",
"n": "Aaron Burden",
"u": "aaronburden"
},
"Englisch_M_7": {
"c": "Englisch · Termin 7",
"t": "“It’s too expensive!”",
"q": "“I can get this cheaper online!” – How do you keep this customer?",
"p": "photo-1698128255721-f9a9ad2da830",
"n": "Julio Lopez",
"u": "juliolopez"
},
"Englisch_M_8": {
"c": "Englisch · Termin 8",
"t": "AIDA in English",
"q": "Which ad made YOU want to buy something – and why?",
"p": "photo-1760180139823-527522243bae",
"n": "Robert Likovszki",
"u": "rlphoto"
},
"Englisch_M_9": {
"c": "Englisch · Termin 9",
"t": "AIDA in English",
"q": "What does an ad need so that you stop and look?",
"p": "photo-1735599302895-b9dc6db92c1f",
"n": "Jahanzeb Ahsan",
"u": "jahan_photobox"
},
"Englisch_M_10": {
"c": "Englisch · Termin 10",
"t": "Poster day: our ad campaign",
"q": "If our class made an ad campaign – which product would you choose?",
"p": "photo-1563050860-87d45eaaeabb",
"n": "Jonne",
"u": "jiihu"
},
"Englisch_M_11": {
"c": "Englisch · Termin 11",
"t": "Quick Five – vor der Übungsklausur 2",
"q": "Five questions, five minutes – are you ready for the practice test?",
"p": "photo-1704265586142-db3e17d0dea0",
"n": "William Warby",
"u": "wwarby"
},
"Englisch_M_12": {
"c": "Englisch · Termin 12",
"t": "Quick Five – vor der Pitch-Challenge",
"q": "Could you sell a product in English in only 60 seconds?",
"p": "photo-1527261834078-9b37d35a4a32",
"n": "Matthias Wagner",
"u": "matwag"
},
"Fachlager_Mathe_Dreisatz": {
"c": "Fachlageristen · Mathematik",
"t": "Lager-Chaos",
"q": "3 Paletten wiegen 1.500 kg. Wie schwer sind 7 Paletten – ohne Taschenrechner?",
"p": "photo-1672552226380-486fe900b322",
"n": "Arum Visuals",
"u": "arumvisuals"
},
"LF1_M_2": {
"c": "LF 1 · Modul 2",
"t": "Die Weltreise der Jeans",
"q": "Deine Jeans war schon in mehr Ländern als du. Wie viele Länder schätzt du?",
"p": "photo-1565084888279-aca607ecce0c",
"n": "Waldemar Brandt",
"u": "waldemarbrandt67w"
},
"LF1_M_3": {
"c": "LF 1 · Modul 3",
"t": "Wünsch dir was!",
"q": "Du hast 100 € geschenkt bekommen. Was kaufst du zuerst – und was brauchst du wirklich?",
"p": "photo-1483985988355-763728e1935b",
"n": "freestocks",
"u": "freestocks"
},
"LF1_M_4": {
"c": "LF 1 · Modul 4",
"t": "Was steht fest?",
"q": "Du hast nur 20 € für den Einkauf. Wie bekommst du am meisten dafür?",
"p": "photo-1604742760532-62e31dde1c74",
"n": "Liuba Bilyk",
"u": "ibilyk"
},
"LF1_M_7": {
"c": "LF 1 · Modul 7",
"t": "Outlet-Tour",
"q": "Warum kaufen wir im Laden – und nicht direkt beim Hersteller in der Fabrik?",
"p": "photo-1610891015188-5369212db097",
"n": "Lalit Kumar",
"u": "klalit"
},
"LF1_M_8": {
"c": "LF 1 · Modul 8",
"t": "Sortiments-Detektive",
"q": "Wie viele verschiedene Artikel hat ein großer Supermarkt? 500, 5.000 oder 50.000?",
"p": "photo-1604719312566-8912e9227c6a",
"n": "Franki Chamaki",
"u": "franki"
},
"LF1_M_9": {
"c": "LF 1 · Modul 9",
"t": "Wo eröffnen wir?",
"q": "Du eröffnest einen Laden. Wo muss er stehen, damit viele Kunden kommen?",
"p": "photo-1531152369337-1d0b0b9ef20d",
"n": "Artur Kraft",
"u": "kraft"
},
"LF1_M_10": {
"c": "LF 1 · Modul 10",
"t": "Der große Umbau",
"q": "Laden, Online-Shop oder Automat – wo kaufst du am liebsten ein?",
"p": "photo-1441986300917-64674bd600d8",
"n": "Clark Street Mercantile",
"u": "mercantile"
},
"LF1_M_11": {
"c": "LF 1 · Modul 11",
"t": "Ziel-Tauziehen",
"q": "Mehr Gewinn oder glückliche Mitarbeiter – was ist für einen Betrieb wichtiger?",
"p": "photo-1517164850305-99a3e65bb47e",
"n": "Anna Samoylova",
"u": "hagalnaud"
},
"LF1_M_12": {
"c": "LF 1 · Modul 12",
"t": "Organisations-Arena",
"q": "Wer ist in deinem Betrieb eigentlich der Chef vom Chef?",
"p": "photo-1572021335469-31706a17aaef",
"n": "Jud Mackrill",
"u": "judmackrill"
},
"LF1_M_13": {
"c": "LF 1 · Modul 13",
"t": "Folien-Fails",
"q": "Was macht eine Präsentation so richtig langweilig?",
"p": "photo-1540575467063-178a50c2df87",
"n": "Headway",
"u": "headwayio"
},
"LF2_M_1": {
"c": "LF 2 · Modul 1",
"t": "Kommunizieren",
"q": "Ein Kunde sagt kein Wort. Woran merkst du trotzdem, was er denkt?",
"p": "photo-1604881988758-f76ad2f7aac1",
"n": "Priscilla Du Preez 🇨🇦",
"u": "priscilladupreez"
},
"LF2_M_2": {
"c": "LF 2 · Modul 2",
"t": "Der Körper lügt nicht",
"q": "Verschränkte Arme, Blick zur Tür – was will dieser Kunde dir sagen?",
"p": "photo-1758272422784-edca5840e4c6",
"n": "Vitaly Gariev",
"u": "silverkblack"
},
"LF2_M_3": {
"c": "LF 2 · Modul 3",
"t": "Theke, Regal oder Stange?",
"q": "Bäckerei-Theke, Supermarkt-Regal oder Mode an der Stange – wo brauchst du am meisten Beratung?",
"p": "photo-1711672284661-bd70e38f31b2",
"n": "Elisha Terada",
"u": "elishaterada"
},
"LF2_M_4": {
"c": "LF 2 · Modul 4",
"t": "Die ersten sieben Sekunden",
"q": "In welchen ersten Sekunden entscheidet ein Kunde, ob er bleibt oder geht?",
"p": "photo-1528698827591-e19ccd7bc23d",
"n": "Tem Rysh",
"u": "tem_rysh"
},
"LF2_M_5": {
"c": "LF 2 · Modul 5",
"t": "Der Eisberg im Einkaufswagen",
"q": "Warum kauft jemand Markenschuhe für 150 €, wenn es auch welche für 30 € gibt?",
"p": "photo-1519832064761-bbc1d76d4ef8",
"n": "Alexander Hafemann",
"u": "mlenny"
},
"LF2_M_6": {
"c": "LF 2 · Modul 6",
"t": "Wer fragt, führt",
"q": "Wer fragt, der führt. Stimmt das auch im Verkaufsgespräch?",
"p": "photo-1556742049-0cfed4f6a45d",
"n": "Clay Banks",
"u": "claybanks"
},
"LF2_M_7": {
"c": "LF 2 · Modul 7",
"t": "Fragen oder zeigen?",
"q": "Fragen oder gleich etwas zeigen – was hilft dem Kunden schneller?",
"p": "photo-1638378853112-d084cc3628e2",
"n": "Vlad Vasnetsov",
"u": "vladvictoria"
},
"LF2_M_8": {
"c": "LF 2 · Modul 8",
"t": "Reden ist Silber, zeigen ist Gold",
"q": "Warum verkauft sich ein Produkt besser, wenn der Kunde es anfassen darf?",
"p": "photo-1525562723836-dca67a71d5f1",
"n": "Cam Morin",
"u": "camorin13"
},
"LF2_M_9": {
"c": "LF 2 · Modul 9",
"t": "Na und?",
"q": "„Der Akku hält 12 Stunden.“ – Na und? Was hat der Kunde davon?",
"p": "photo-1557767382-97b28f5488e7",
"n": "Andreas Haslinger",
"u": "andreas_haslinger"
},
"LF2_M_10": {
"c": "LF 2 · Modul 10",
"t": "Der nackte Preis",
"q": "Wie sagst du einen hohen Preis, ohne dass der Kunde erschrickt?",
"p": "photo-1766595898967-22c61e0be796",
"n": "Damian Kamp",
"u": "damiankamp"
},
"LF2_M_11": {
"c": "LF 2 · Modul 11",
"t": "Einwand-Hagel",
"q": "„Das ist mir zu teuer!“ – Ist das das Ende vom Verkaufsgespräch?",
"p": "photo-1758600435260-0ff6e67f42a9",
"n": "Vitaly Gariev",
"u": "silverkblack"
},
"LF2_M_12": {
"c": "LF 2 · Modul 12",
"t": "Der laute Kunde",
"q": "Ein Kunde wird laut und schimpft. Was tust du in den ersten 10 Sekunden?",
"p": "photo-1622566359362-539a508d6af5",
"n": "Yogendra Singh",
"u": "yogendras31"
},
"LF2_M_13": {
"c": "LF 2 · Modul 13",
"t": "Was fehlt noch?",
"q": "Neue Schuhe gekauft – was fehlt dem Kunden jetzt noch?",
"p": "photo-1636262899511-dc5865c774dc",
"n": "Ervan M Wirawan",
"u": "ervan_me"
},
"LF2_M_14": {
"c": "LF 2 · Modul 14",
"t": "Kaufsignal-Radar",
"q": "Woran merkst du, dass ein Kunde jetzt kaufen will?",
"p": "photo-1556740738-b6a63e27c4df",
"n": "Blake Wisz",
"u": "blakewisz"
},
"LF2_M_15": {
"c": "LF 2 · Modul 15",
"t": "Der letzte Satz",
"q": "Was ist der letzte Satz, den ein Kunde in deinem Laden hören soll?",
"p": "photo-1760565030346-4b947220fe3a",
"n": "Iuliia Pilipeichenko",
"u": "pilipeichenko"
},
"LF3_M_1": {
"c": "LF 3 · Modul 1",
"t": "Bon-Röntgen",
"q": "Was steht eigentlich alles auf einem Kassenbon?",
"p": "photo-1634733988138-bf2c3a2a13fa",
"n": "Towfiqu barbhuiya",
"u": "towfiqu999999"
},
"LF3_M_2": {
"c": "LF 3 · Modul 2",
"t": "Der Schein bleibt draußen",
"q": "Ein Kunde gibt dir einen 50-€-Schein. Wann legst du ihn in die Kasse – und warum erst dann?",
"p": "photo-1620202304714-23f7b437d856",
"n": "Lukasz Radziejewski",
"u": "radziejewski"
},
"LF3_M_3": {
"c": "LF 3 · Modul 3",
"t": "Fühlen – Sehen – Kippen",
"q": "Würdest du einen falschen 20-€-Schein erkennen? Wie?",
"p": "photo-1621378864046-0122e4a415a5",
"n": "Ibrahim Boran",
"u": "ibrahimboran"
},
"LF3_M_4": {
"c": "LF 3 · Modul 4",
"t": "Bar, Karte oder Handy?",
"q": "Bar, Karte oder Handy – wie bezahlst du am liebsten?",
"p": "photo-1509017174183-0b7e0278f1ec",
"n": "Jonas Leupe",
"u": "jonasleupe"
},
"LF3_M_5": {
"c": "LF 3 · Modul 5",
"t": "Kassen-Notfall",
"q": "Die Kasse fällt aus und die Schlange wird lang. Was jetzt?",
"p": "photo-1584614207146-a64524f5806a",
"n": "John Cameron",
"u": "john_cameron"
},
"LF3_M_6": {
"c": "LF 3 · Modul 6",
"t": "Stimmt die Kasse?",
"q": "Abends fehlen 10 € in der Kasse. Wer muss das bezahlen?",
"p": "photo-1564986410613-97e0b371efe5",
"n": "Dan Meyers",
"u": "dmey503"
},
"LF3_M_7": {
"c": "LF 3 · Modul 7",
"t": "Ampel-Alarm",
"q": "Ein 12-Jähriger will ein Handy für 400 € kaufen. Darfst du es verkaufen?",
"p": "photo-1758611973525-b5a86f468b5e",
"n": "Vitaly Gariev",
"u": "silverkblack"
},
"LF3_M_8": {
"c": "LF 3 · Modul 8",
"t": "Gültig oder geplatzt?",
"q": "Ein Preisschild zeigt 9 € statt 90 €. Muss der Laden für 9 € verkaufen?",
"p": "photo-1571907483086-3c0ea40cc16d",
"n": "Angèle Kamp",
"u": "angelekamp"
},
"LF3_M_9": {
"c": "LF 3 · Modul 9",
"t": "Wann macht es Klick?",
"q": "Wann genau hast du etwas gekauft – beim Bezahlen oder schon vorher?",
"p": "photo-1521791136064-7986c2920216",
"n": "Cytonn Photography",
"u": "cytonn_photography"
},
"LF3_M_10": {
"c": "LF 3 · Modul 10",
"t": "Haben oder gehören?",
"q": "Du leihst deinem Freund dein Fahrrad. Wem gehört es jetzt?",
"p": "photo-1485965120184-e220f721d03e",
"n": "Robert Bye",
"u": "robertbye"
},
"LF3_M_11": {
"c": "LF 3 · Modul 11",
"t": "Kassen-Blitz digital",
"q": "Wie schnell kannst du Wechselgeld im Kopf rechnen?",
"p": "photo-1633158829585-23ba8f7c8caf",
"n": "Towfiqu barbhuiya",
"u": "towfiqu999999"
},
"LF3_M_12": {
"c": "LF 3 · Modul 12",
"t": "Die Kilopreis-Maschine",
"q": "100 g kosten 1,20 €. Was kostet ein Kilo – schaffst du es in 5 Sekunden?",
"p": "photo-1753091122032-ddfb454849cc",
"n": "User_Pascal",
"u": "user_pascal"
},
"LF3_M_13": {
"c": "LF 3 · Modul 13",
"t": "Ein Prozent zuerst",
"q": "Wenn du 1 % kennst, kennst du alles. Stimmt das?",
"p": "photo-1759722144224-29aef270b0a9",
"n": "Declan Sun",
"u": "declansun"
},
"LF3_M_14": {
"c": "LF 3 · Modul 14",
"t": "Rabatt-Duell",
"q": "20 % Rabatt oder 15 € weniger – was ist das bessere Angebot?",
"p": "photo-1580828343064-fde4fc206bc6",
"n": "Markus Spiske",
"u": "markusspiske"
},
"LF3_M_15": {
"c": "LF 3 · Modul 15",
"t": "Steuer-Detektive",
"q": "Wie viel vom Preis an der Kasse bekommt eigentlich der Staat?",
"p": "photo-1586769852836-bc069f19e1b6",
"n": "Markus Winkler",
"u": "markuswinkler"
},
"LF3_M_16": {
"c": "LF 3 · Modul 16",
"t": "Die Durchschnitts-Falle",
"q": "Die Durchschnittsnote ist 3. Heißt das, alle haben eine 3?",
"p": "photo-1634117622592-114e3024ff27",
"n": "Алекс Арцибашев",
"u": "lxrcbsv"
},
"LF3_M_17": {
"c": "LF 3 · Modul 17",
"t": "Wer zahlt wie viel?",
"q": "Drei Freunde bestellen Pizza für 36 €. Ist „jeder zahlt gleich viel“ immer fair?",
"p": "photo-1542834369-f10ebf06d3e0",
"n": "Brenna Huff",
"u": "brenna_lynn"
},
"LF3_M_18": {
"c": "LF 3 · Modul 18",
"t": "Countdown Kassenschluss",
"q": "Ladenschluss in 5 Minuten – stimmt deine Kasse?",
"p": "photo-1504197832061-98356e3dcdcf",
"n": "Thomas Bormans",
"u": "thomasbormans"
},
"LF4_M_1": {
"c": "LF 4 · Modul 1",
"t": "Kiste oder Kaffeeduft?",
"q": "Warum riecht es in manchen Läden nach Kaffee, obwohl sie gar keinen verkaufen?",
"p": "photo-1521017432531-fbd92d768814",
"n": "Petr Sevcovic",
"u": "sevcovic23"
},
"LF4_M_2": {
"c": "LF 4 · Modul 2",
"t": "Der unsichtbare Verkäufer",
"q": "Musik, Licht, Duft – wer verkauft im Laden eigentlich mit?",
"p": "photo-1441984904996-e0b6ba687e04",
"n": "Clark Street Mercantile",
"u": "mercantile"
},
"LF4_M_3": {
"c": "LF 4 · Modul 3",
"t": "Stehenbleiben oder weitergehen?",
"q": "Bei welchem Schaufenster bleibst du stehen – und warum?",
"p": "photo-1696409461620-f5d0f5991504",
"n": "Eric Prouzet",
"u": "eprouzet"
},
"LF4_M_4": {
"c": "LF 4 · Modul 4",
"t": "Der stumme Verkäufer",
"q": "Kein Verkäufer weit und breit – wie verkauft die Ware sich trotzdem selbst?",
"p": "photo-1604719312566-8912e9227c6a",
"n": "Franki Chamaki",
"u": "franki"
},
"LF4_M_5": {
"c": "LF 4 · Modul 5",
"t": "Der Labyrinth-Markt",
"q": "Warum findest du die Milch im Supermarkt fast immer ganz hinten?",
"p": "photo-1578916171728-46686eac8d58",
"n": "Nathália Rosa",
"u": "nathaliarosa"
},
"LF4_M_6": {
"c": "LF 4 · Modul 6",
"t": "Rechts gewinnt",
"q": "Laufen Kunden im Laden eher nach rechts oder nach links?",
"p": "photo-1559765286-04431a159534",
"n": "Krisztina Papp",
"u": "almapapi"
},
"LF4_M_7": {
"c": "LF 4 · Modul 7",
"t": "Was gehört zusammen?",
"q": "Warum steht der Grill neben der Grillkohle – und nicht bei den Möbeln?",
"p": "photo-1534177616072-ef7dc120449d",
"n": "Vincent Keiman",
"u": "vincent_keiman_nl"
},
"LF4_M_8": {
"c": "LF 4 · Modul 8",
"t": "Augenhöhe ist Kaufhöhe",
"q": "Welche Produkte stehen im Regal auf Augenhöhe – und warum gerade die?",
"p": "photo-1604719312566-8912e9227c6a",
"n": "Franki Chamaki",
"u": "franki"
},
"LF4_M_9": {
"c": "LF 4 · Modul 9",
"t": "Breit, tief oder flach?",
"q": "Breit, tief oder flach – wie viel Auswahl wünschst du dir im Laden?",
"p": "photo-1580116270858-8a0d62b15426",
"n": "Heather McKean",
"u": "hjmckean"
},
"LF4_M_10": {
"c": "LF 4 · Modul 10",
"t": "Der Grundpreis-Trick",
"q": "Die kleine Packung ist billiger – aber ist sie auch günstiger?",
"p": "photo-1710383934725-0895f9f20298",
"n": "Bernd 📷 Dittrich",
"u": "hdbernd"
},
"LF4_M_11": {
"c": "LF 4 · Modul 11",
"t": "Was die Packung verrät",
"q": "Was verrät dir der Strichcode auf einer Packung?",
"p": "photo-1640090330138-4360e82a690c",
"n": "COSMOH",
"u": "cosmoh"
},
"LF5_Werbe-Check": {
"c": "LF 5 · Werbung",
"t": "Werbe-Check",
"q": "Welche Werbung hast du heute schon gesehen – und an welche erinnerst du dich?",
"p": "photo-1582760548598-0bccdf815aa2",
"n": "James Ting",
"u": "jamesting"
},
"LF5_M_1": {
"c": "LF 5 · Modul 1",
"t": "Werbung und Werbearten",
"q": "Warum gibt ein Betrieb viel Geld für Werbung aus, obwohl der Eintritt nichts kostet?",
"p": "photo-1734313237467-1f93eb3abbe0",
"n": "Hailey Tong",
"u": "haileytong"
},
"LF5_M_2": {
"c": "LF 5 · Modul 2",
"t": "Werbegrundsätze und Botschaft",
"q": "Welche Werbung lügt – und woran merkst du das?",
"p": "photo-1513757378314-e46255f6ed16",
"n": "Kate Trysh",
"u": "katetrysh"
},
"LF5_M_3": {
"c": "LF 5 · Modul 3",
"t": "Werbemittel und Werbeträger",
"q": "Plakat, Radio oder Instagram – wo erreicht Werbung dich am besten?",
"p": "photo-1690883793939-f8cca2f28ee0",
"n": "Julian",
"u": "julianchrist"
},
"LF5_M_4": {
"c": "LF 5 · Modul 4",
"t": "Der Werbeplan",
"q": "Du hast 10.000 € für Werbung. Wofür gibst du das Geld aus?",
"p": "photo-1435527173128-983b87201f4d",
"n": "Eric Rothermel",
"u": "erothermel"
},
"LF5_M_5": {
"c": "LF 5 · Modul 5",
"t": "Werbeerfolgskontrolle",
"q": "Hat sich die Werbung gelohnt? Woran kann man das messen?",
"p": "photo-1591696205602-2f950c417cb9",
"n": "Markus Winkler",
"u": "markuswinkler"
},
"LF5_M_6": {
"c": "LF 5 · Modul 6",
"t": "Verkaufsförderung und PR",
"q": "Gratis-Probe, Gewinnspiel, Aktion – warum verschenken Läden etwas?",
"p": "photo-1794983964176-022bf25d9fef",
"n": "Naturalist Boat",
"u": "naturalist_boat"
},
"LF5_M_7": {
"c": "LF 5 · Modul 7",
"t": "Kundenbindung heute",
"q": "Wie viele Kundenkarten und Apps hast du – und was wissen die über dich?",
"p": "photo-1560472355-536de3962603",
"n": "Stephen Phillips - Hostreviews.co.uk",
"u": "hostreviews"
},
"LF5_M_8": {
"c": "LF 5 · Modul 8",
"t": "Das UWG",
"q": "„Nur heute! Letzte Chance!“ – Darf Werbung so etwas einfach sagen?",
"p": "photo-1532795986-dbef1643a596",
"n": "Justin Lim",
"u": "justinlim"
},
"LF5_M_9": {
"c": "LF 5 · Modul 9",
"t": "Verpackung",
"q": "Welche Verpackung landet bei dir sofort im Müll?",
"p": "photo-1562077981-4d7eafd44932",
"n": "Jas Min",
"u": "filmbetrachterin"
},
"LF5_M_10": {
"c": "LF 5 · Modul 10",
"t": "Warenzustellung",
"q": "„Lieferung sofort und zur Wunschzeit“ – warum ist das für einen Laden so schwer?",
"p": "photo-1665521032636-e8d2f6927053",
"n": "Jan Kopřiva",
"u": "jxk"
},
"LF5_M_11": {
"c": "LF 5 · Modul 11",
"t": "Teamarbeit",
"q": "Was macht ein Team richtig gut – und was macht es kaputt?",
"p": "photo-1752650735509-58f11eaa2e10",
"n": "Vitaly Gariev",
"u": "silverkblack"
},
"LF7_M_1": {
"c": "LF 7 · Modul 1",
"t": "Der Fahrer drängelt",
"q": "Der Fahrer hat es eilig: „Schnell unterschreiben!“ – Unterschreibst du sofort?",
"p": "photo-1532635026-d12867005472",
"n": "Elevate",
"u": "elevatebeer"
},
"LF7_M_2": {
"c": "LF 7 · Modul 2",
"t": "Zahlendreher",
"q": "Bestellt: 120 Stück. Geliefert: 102 Stück. Wem fällt der Zahlendreher auf?",
"p": "photo-1684695749267-233af13276d0",
"n": "Alberto Rodríguez",
"u": "albertorodriguez"
},
"LF7_M_3": {
"c": "LF 7 · Modul 3",
"t": "Die Rüge-Uhr",
"q": "Die Ware ist kaputt. Wie viel Zeit hast du, um dich zu beschweren?",
"p": "photo-1582668155461-b6c27ceca8c3",
"n": "Paper Textures",
"u": "inthemakingstudio"
},
"LF7_M_5": {
"c": "LF 7 · Modul 5",
"t": "Kalender-Klick",
"q": "Die Ware sollte am Montag kommen – es ist Freitag. Was kannst du jetzt tun?",
"p": "photo-1633526543814-9718c8922b7a",
"n": "Towfiqu barbhuiya",
"u": "towfiqu999999"
},
"LF7_M_6": {
"c": "LF 7 · Modul 6",
"t": "Lager-Wimmelbild",
"q": "Was läuft in diesem Lager alles falsch?",
"p": "photo-1792678481304-c835b4da7e79",
"n": "Luke Merrill",
"u": "lukemerrill"
},
"LF7_M_7": {
"c": "LF 7 · Modul 7",
"t": "Was ist hier passiert?",
"q": "Joghurt im Lager vergessen – wer bemerkt es zuerst und was kostet das?",
"p": "photo-1605371924599-2d0365da1ae0",
"n": "Dennis Siqueira",
"u": "densiq"
},
"LF7_M_8": {
"c": "LF 7 · Modul 8",
"t": "Schilder-Blitz",
"q": "Welches Warnschild im Lager kennst du – und was bedeutet es?",
"p": "photo-1578986568309-707ef1017f69",
"n": "Markus Spiske",
"u": "markusspiske"
},
"LF7_M_9": {
"c": "LF 7 · Modul 9",
"t": "Bestandskurve live",
"q": "Wann muss das Lager neu bestellen, damit nie etwas fehlt?",
"p": "photo-1587293852726-70cdb56c2866",
"n": "CHUTTERSNAP",
"u": "chuttersnap"
},
"LF7_M_10": {
"c": "LF 7 · Modul 10",
"t": "Halb gegen Halb",
"q": "Am Monatsanfang ist das Lager voll, am Ende leer. Wie viel liegt im Durchschnitt drin?",
"p": "photo-1584568694489-f71bdbac55e2",
"n": "Mick Haupt",
"u": "rocinante_11"
},
"LF7_M_11": {
"c": "LF 7 · Modul 11",
"t": "Rangliste",
"q": "Brot oder Wintermantel – was bleibt länger im Lager liegen?",
"p": "photo-1604644401890-0bd678c83788",
"n": "Markus Spiske",
"u": "markusspiske"
},
"LF7_M_12": {
"c": "LF 7 · Modul 12",
"t": "Kettenreaktion",
"q": "Ware im Lager kostet Geld. Warum eigentlich – sie liegt doch nur da?",
"p": "photo-1705771423441-f2f635e892dc",
"n": "Robert Stump",
"u": "stumpie10"
},
"LF7_M_13": {
"c": "LF 7 · Modul 13",
"t": "Fall Rucksack City",
"q": "Im Computer stehen 50 Rucksäcke, im Regal nur 43. Wo sind die anderen?",
"p": "photo-1622560481156-01fc7e1693e6",
"n": "Wiser by the Mile",
"u": "wiserbythemile"
},
"LF7_M_14": {
"c": "LF 7 · Modul 14",
"t": "Prüfungs-Radar",
"q": "Bist du bereit für die Prüfung? Was kannst du schon – und was noch nicht?",
"p": "photo-1754548930574-6a995e5eb5a7",
"n": "Jakub Żerdzicki",
"u": "jakubzerdzicki"
},
"LF8_M_2": {
"c": "LF 8 · Modul 2",
"t": "Die Verdächtigen-Galerie",
"q": "312 Paar Socken sind weg. Wer oder was steckt dahinter?",
"p": "photo-1585499583264-491df5142e83",
"n": "Nick Page",
"u": "nickpage"
},
"LF8_M_3": {
"c": "LF 8 · Modul 3",
"t": "Ladenwert-Auktion",
"q": "Was ist ein ganzer Laden eigentlich wert? Rate mal!",
"p": "photo-1676181739859-08330dea8999",
"n": "Wesley Tingey",
"u": "wesleyphotography"
},
"LF8_M_4": {
"c": "LF 8 · Modul 4",
"t": "Der Jahres-Kassenbon",
"q": "Viel verkauft – aber hat sich das Jahr wirklich gelohnt?",
"p": "photo-1648823161626-0e839927401b",
"n": "Am",
"u": "mahathirr"
},
"LF9": {
"c": "LF 9 · Preise kalkulieren",
"t": "Was steckt in 49,99 €?",
"q": "Eine Jacke kostet 49,99 €. Wie viel davon bekommt eigentlich der Laden?",
"p": "photo-1571907483091-fbe746bee132",
"n": "Angèle Kamp",
"u": "angelekamp"
},
"WPF-Grafiken_M_1": {
"c": "WPF Grafiken · Modul 1",
"t": "Der Blitz-Blick",
"q": "Wie viel verstehst du von einer Grafik in nur 5 Sekunden?",
"p": "photo-1551288049-bebda4e38f71",
"n": "Luke Chesser",
"u": "lukechesser"
},
"WPF-Grafiken_M_2": {
"c": "WPF Grafiken · Modul 2",
"t": "Ein Stück vom Kuchen",
"q": "Wer bekommt das größte Stück vom Kuchen?",
"p": "photo-1554298128-c916518a4b34",
"n": "sheri silver",
"u": "sheri_silver"
},
"WPF-Grafiken_M_3": {
"c": "WPF Grafiken · Modul 3",
"t": "Plus bleibt Plus",
"q": "Mehr verkauft als letztes Jahr – ist das immer ein Grund zum Feiern?",
"p": "photo-1634117622592-114e3024ff27",
"n": "Алекс Арцибашев",
"u": "lxrcbsv"
},
"WPF-Grafiken_M_4": {
"c": "WPF Grafiken · Modul 4",
"t": "Erst Zeile, dann Spalte",
"q": "Wie findest du in einer riesigen Tabelle schnell die richtige Zahl?",
"p": "photo-1783115259399-3a5a3e0e4592",
"n": "Gorilla ROI Data Connector",
"u": "gorillaroi"
},
"WPF-Grafiken_M_5": {
"c": "WPF Grafiken · Modul 5",
"t": "Stimmt das wirklich?",
"q": "Grafiken können lügen. Wie erkennst du den Trick?",
"p": "photo-1586769852836-bc069f19e1b6",
"n": "Markus Winkler",
"u": "markuswinkler"
},
"WPF-Grafiken_M_6": {
"c": "WPF Grafiken · Modul 6",
"t": "Geld gegen Ware",
"q": "Geld gegen Ware – wer gibt in der Wirtschaft wem was?",
"p": "photo-1518458028785-8fbcd101ebb9",
"n": "Alexander Grey",
"u": "sharonmccutcheon"
},
"WiSo1_M_2": {
"c": "WiSo 1 · Modul 2",
"t": "Würdest du unterschreiben?",
"q": "Dein Ausbildungsvertrag liegt vor dir. Würdest du sofort unterschreiben?",
"p": "photo-1450101499163-c8848c66ca85",
"n": "Scott Graham",
"u": "amstram"
},
"WiSo1_M_5": {
"c": "WiSo 1 · Modul 5",
"t": "Wie weit kann ich kommen?",
"q": "Verkäuferin, Filialleiterin, Chefin? Wie weit kannst du mit deiner Ausbildung kommen?",
"p": "photo-1658669742598-2f70354c3326",
"n": "Kanhaiya Sharma",
"u": "kanhaiyasharma"
},
"WiSo1_M_6": {
"c": "WiSo 1 · Modul 6",
"t": "Weihnachtsstress im Frischemarkt",
"q": "Weihnachten im Laden: Darf der Chef sagen, dass du jeden Tag länger bleiben musst?",
"p": "photo-1733747402323-65b860afa9c1",
"n": "Peter Schulz",
"u": "visionaryconcepts"
},
"WiSo1_M_7": {
"c": "WiSo 1 · Modul 7",
"t": "Mythos oder Recht?",
"q": "„Azubis müssen Überstunden machen.“ – Mythos oder Recht?",
"p": "photo-1633613286848-e6f43bbafb8d",
"n": "Towfiqu barbhuiya",
"u": "towfiqu999999"
},
"WiSo1_M_8": {
"c": "WiSo 1 · Modul 8",
"t": "Was steht mir zu?",
"q": "Wie viel Urlaub und Geld stehen dir in der Ausbildung zu?",
"p": "photo-1507525428034-b723cf961d3e",
"n": "Sean Oulashin",
"u": "oulashin"
},
"WiSo1_M_9": {
"c": "WiSo 1 · Modul 9",
"t": "Warnstreik am Donnerstag",
"q": "Warnstreik am Donnerstag – darfst du als Azubi mitstreiken?",
"p": "photo-1788924645771-9be11d21bb0d",
"n": "Matthew Larsen",
"u": "matthew_larsen"
},
"WiSo1_M_10": {
"c": "WiSo 1 · Modul 10",
"t": "Wer redet mit?",
"q": "Wer redet im Betrieb mit, wenn der Chef etwas Neues plant?",
"p": "photo-1554902843-260acd0993f8",
"n": "CoWomen",
"u": "cowomen"
},
"WiSo1_M_11": {
"c": "WiSo 1 · Modul 11",
"t": "Die Azubi-Stimme",
"q": "Wer setzt sich in deinem Betrieb für die Azubis ein?",
"p": "photo-1569617084133-26942bb441f2",
"n": "Tim Mossholder",
"u": "timmossholder"
},
"WiSo1_M_12": {
"c": "WiSo 1 · Modul 12",
"t": "Mein gutes Recht",
"q": "Dein Recht ist verletzt – wohin gehst du jetzt?",
"p": "photo-1623008946073-ad1c850ad0dd",
"n": "Melody Ayres-Griffiths",
"u": "melodyayresgriffiths"
},
"WiSo2_M_1": {
"c": "WiSo 2 · Modul 1",
"t": "Wer zahlt?",
"q": "Du bist krank, hast einen Unfall, wirst alt – wer bezahlt das alles?",
"p": "photo-1519692933481-e162a57d6721",
"n": "Osman Rana",
"u": "osmanrana"
},
"WiSo2_M_2": {
"c": "WiSo 2 · Modul 2",
"t": "Krank – und dann?",
"q": "Krank am Montag – was musst du jetzt sofort tun?",
"p": "photo-1518964392857-88332d1cf619",
"n": "Rex Pickar",
"u": "rexpickar"
},
"WiSo2_M_3": {
"c": "WiSo 2 · Modul 3",
"t": "Wer zahlt meine Rente?",
"q": "Wer zahlt eigentlich deine Rente – du selbst oder jemand anderes?",
"p": "photo-1508963493744-76fce69379c0",
"n": "Matt Bennett",
"u": "mbennettphoto"
},
"WiSo2_M_4": {
"c": "WiSo 2 · Modul 4",
"t": "Fair oder nicht?",
"q": "Ist es fair, dass alle gleich viel in die Krankenkasse zahlen müssen?",
"p": "photo-1734640672449-0d65faceb323",
"n": "Gaétan Marceau Caron",
"u": "gmarceau"
},
"WiSo2_M_5": {
"c": "WiSo 2 · Modul 5",
"t": "Arbeitsunfall – ja oder nein?",
"q": "Auf dem Weg zur Arbeit mit dem Fahrrad gestürzt – ist das ein Arbeitsunfall?",
"p": "photo-1780732659576-7b43ec8d51e2",
"n": "Sergej *****",
"u": "skstrannik"
},
"WiSo2_M_6": {
"c": "WiSo 2 · Modul 6",
"t": "Was bleibt netto?",
"q": "Brutto 1.000 € – wie viel landet am Ende auf deinem Konto?",
"p": "photo-1631511258193-252ab3da6b8b",
"n": "Sasun Bughdaryan",
"u": "sasun1990"
},
"WiSo2_M_7": {
"c": "WiSo 2 · Modul 7",
"t": "Darf der das fragen?",
"q": "Im Vorstellungsgespräch: „Sind Sie schwanger?“ – Darf der das fragen?",
"p": "photo-1686771416282-3888ddaf249b",
"n": "Mina Rad",
"u": "miinrad"
},
"WiSo2_M_8": {
"c": "WiSo 2 · Modul 8",
"t": "Zeugnis-Code knacken",
"q": "„Sie war stets bemüht.“ – Ist das ein gutes oder ein schlechtes Zeugnis?",
"p": "photo-1589330694653-ded6df03f754",
"n": "Lewis Keegan",
"u": "skillscouter"
},
"WiSo2_M_9": {
"c": "WiSo 2 · Modul 9",
"t": "Ist die Kündigung wirksam?",
"q": "Kündigung per WhatsApp – ist die wirksam?",
"p": "photo-1526045612212-70caf35c14df",
"n": "freestocks",
"u": "freestocks"
},
"WiSo2_M_10": {
"c": "WiSo 2 · Modul 10",
"t": "10 Stellen im Lager",
"q": "10 Stellen im Lager – wer bekommt den Job und warum?",
"p": "photo-1664382953403-fc1ac77073a0",
"n": "Centre for Ageing Better",
"u": "ageing_better"
},
"WiSo2_M_11": {
"c": "WiSo 2 · Modul 11",
"t": "Dienstplan-Check",
"q": "Montag Spätschicht, Dienstag Frühschicht – ist dieser Dienstplan erlaubt?",
"p": "photo-1435527173128-983b87201f4d",
"n": "Eric Rothermel",
"u": "erothermel"
}
};
  var f="";try{f=decodeURIComponent(location.pathname.split("/").pop()||"");}catch(e){}
  var d=M[E[f]];if(!d)return;
  var SK="etb:"+f;try{if(sessionStorage.getItem(SK)==="1")return;}catch(e){}
  var UTM="?utm_source=klassen_tafel&utm_medium=referral";
  var img="https://images.unsplash.com/"+d.p+"?auto=format&fit=crop&w=1920&q=75";
  var css=document.createElement("style");
  css.textContent=
   "#etb{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;background:#13275a linear-gradient(135deg,#13275a,#b0246f);color:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;overflow:hidden;opacity:1;transition:opacity .35s}"+
   "#etb{zoom:calc(1/var(--tz,1))}"+
   "#etb.weg{opacity:0;pointer-events:none}"+
   "#etb .etb-bg{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transform:scale(1.04);transition:opacity .8s,transform 8s ease-out}"+
   "#etb .etb-bg.da{opacity:1;transform:scale(1)}"+
   "#etb .etb-sch{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.15) 0%,rgba(0,0,0,.05) 30%,rgba(0,0,0,.55) 62%,rgba(0,0,0,.85) 100%)}"+
   "#etb .etb-in{position:relative;width:100%;max-width:1400px;margin:0 auto;padding:clamp(20px,4vw,56px) clamp(20px,5vw,72px) clamp(28px,6vh,72px);box-sizing:border-box}"+
   "#etb .etb-chip{display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.18);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-weight:700;font-size:clamp(14px,1.4vw,20px);letter-spacing:.03em}"+
   "#etb,#etb *{box-sizing:border-box;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;text-transform:none;letter-spacing:normal}"+
   "#etb h1{margin:.35em 0 .2em;font-size:clamp(28px,4.2vw,64px);line-height:1.05;font-weight:800;text-shadow:0 2px 16px rgba(0,0,0,.5)}"+
   "#etb .etb-lab{margin-top:clamp(10px,2vh,24px);font-size:clamp(14px,1.3vw,19px);font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:#ffd36b}"+
   "#etb .etb-q{margin:.25em 0 0;max-width:30em;font-size:clamp(22px,3vw,46px);line-height:1.22;font-weight:650;text-shadow:0 2px 14px rgba(0,0,0,.6)}"+
   "#etb .etb-los{margin-top:clamp(18px,3.5vh,40px);display:inline-flex;align-items:center;gap:.5em;padding:.6em 1.3em;border:0;border-radius:14px;background:#ffd36b;color:#13275a;font-family:inherit;font-weight:800;font-size:clamp(18px,1.8vw,28px);line-height:1.1;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35);touch-action:manipulation}"+
   "#etb .etb-los:hover,#etb .etb-los:focus-visible{background:#fff;outline:3px solid #ffd36b;outline-offset:3px}"+
   "#etb .etb-cr{position:absolute;right:12px;bottom:8px;font-size:12px;color:rgba(255,255,255,.75)}"+
   "#etb .etb-cr a{color:inherit}"+
   "@media (prefers-reduced-motion:reduce){#etb,#etb .etb-bg{transition:none}}";
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
  function zeigen(){
    if(document.getElementById("etb"))return;
    document.head.appendChild(css);
    var o=el("div");o.id="etb";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label",d.t);o.lang="de";
    var bg=el("div","etb-bg"),sch=el("div","etb-sch"),inn=el("div","etb-in");
    var pic=new Image();pic.onload=function(){bg.style.backgroundImage="url('"+img+"')";bg.className="etb-bg da";};pic.src=img;
    var btn=el("button","etb-los","Los geht’s  →");btn.type="button";
    var lab=el("div","etb-lab","Einstiegsfrage");
    var q=el("p","etb-q",d.q);
    if(/^Englisch/.test(E[f])){lab.textContent="Warm-up question";btn.textContent="Let’s go  →";q.lang="en";}
    inn.appendChild(el("span","etb-chip",d.c));inn.appendChild(el("h1",null,d.t));inn.appendChild(lab);inn.appendChild(q);inn.appendChild(btn);
    var cr=el("div","etb-cr");cr.appendChild(document.createTextNode("Foto: "));
    var a1=el("a",null,d.n);a1.href="https://unsplash.com/@"+d.u+UTM;a1.target="_blank";a1.rel="noopener";
    var a2=el("a",null,"Unsplash");a2.href="https://unsplash.com/"+UTM;a2.target="_blank";a2.rel="noopener";
    cr.appendChild(a1);cr.appendChild(document.createTextNode(" / "));cr.appendChild(a2);
    o.appendChild(bg);o.appendChild(sch);o.appendChild(inn);o.appendChild(cr);
    document.body.appendChild(o);
    var zu=function(){try{sessionStorage.setItem(SK,"1");}catch(e){}o.className="weg";document.removeEventListener("keydown",kd,true);setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o);},400);};
    var kd=function(e){if(e.key==="Enter"||e.key==="Escape"||e.key===" "){e.preventDefault();e.stopPropagation();zu();}};
    btn.onclick=zu;document.addEventListener("keydown",kd,true);
    setTimeout(function(){try{btn.focus({preventScroll:true});}catch(e){}},50);
  }
  if(document.body)zeigen();else document.addEventListener("DOMContentLoaded",zeigen);
})();
