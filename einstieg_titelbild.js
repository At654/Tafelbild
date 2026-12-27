/* Titelseite für die Live-Einstiege: großes Foto (Unsplash) + Einstiegsfrage, bevor das Spiel startet.
   Einbinden mit <script src="einstieg_titelbild.js"></script> vor </body>.
   Erscheint nur an der Tafel / beim ersten Öffnen. Auf Schüler-Handys (Beitritt per QR, ?s=…) erscheint stattdessen oben eine kleine Karte mit der Einstiegsfrage –
   übersetzt in die Sprache, die im Spiel gewählt wird (AR, VI, UK, ES, PT; sonst Deutsch), mit eigenen Sprachknöpfen als Rückfall.
   Nach „Los geht’s“ bleibt sie in diesem Browser-Tab weg; neuer Tab = Titelseite wieder da.
   Daten: E = Datei → Modul-Schlüssel, M = Schlüssel → {c: Kopfzeile, t: Titel, q: Einstiegsfrage, p: Unsplash-Foto, n: Fotograf, u: Unsplash-Name},
   T = Schlüssel → Übersetzungen der Einstiegsfrage {ar, vi, uk, es, pt}. */
(function(){
  if(window.__etb)return;window.__etb=1;
  var E={"Englisch_M_10_Einstieg_live.html": "Englisch_M_10", "Englisch_M_11_Einstieg_live.html": "Englisch_M_11", "Englisch_M_12_Einstieg_live.html": "Englisch_M_12", "Englisch_M_1_Einstieg_live.html": "Englisch_M_1", "Englisch_M_2_Einstieg_live.html": "Englisch_M_2", "Englisch_M_3_Einstieg_live.html": "Englisch_M_3", "Englisch_M_4_Einstieg_live.html": "Englisch_M_4", "Englisch_M_5_Einstieg_live.html": "Englisch_M_5", "Englisch_M_6_Einstieg_live.html": "Englisch_M_6", "Englisch_M_7_Einstieg_live.html": "Englisch_M_7", "Englisch_M_8_Einstieg_live.html": "Englisch_M_8", "Englisch_M_9_Einstieg_live.html": "Englisch_M_9", "Fachlager_Mathe_Dreisatz_Einstieg.html": "Fachlager_Mathe_Dreisatz", "LF1_M_10_Einstieg_live.html": "LF1_M_10", "LF1_M_10_Einstieg_live_uebersetzt.html": "LF1_M_10", "LF1_M_11_Einstieg_live.html": "LF1_M_11", "LF1_M_11_Einstieg_live_uebersetzt.html": "LF1_M_11", "LF1_M_12_Einstieg_live_uebersetzt.html": "LF1_M_12", "LF1_M_13_Einstieg_live.html": "LF1_M_13", "LF1_M_2_Einstieg_live.html": "LF1_M_2", "LF1_M_3_Einstieg_live.html": "LF1_M_3", "LF1_M_4_Einstieg_live.html": "LF1_M_4", "LF1_M_7_Einstieg_live_uebersetzt.html": "LF1_M_7", "LF1_M_8_Einstieg_live_uebersetzt.html": "LF1_M_8", "LF1_M_9_Einstieg_live_uebersetzt.html": "LF1_M_9", "LF2_M_10_Einstieg_live.html": "LF2_M_10", "LF2_M_10_Einstieg_live_uebersetzt.html": "LF2_M_10", "LF2_M_11_Einstieg_live.html": "LF2_M_11", "LF2_M_11_Einstieg_live_uebersetzt.html": "LF2_M_11", "LF2_M_12_Einstieg_live.html": "LF2_M_12", "LF2_M_12_Einstieg_live_uebersetzt.html": "LF2_M_12", "LF2_M_13_Einstieg_live.html": "LF2_M_13", "LF2_M_13_Einstieg_live_uebersetzt.html": "LF2_M_13", "LF2_M_14_Einstieg_live.html": "LF2_M_14", "LF2_M_14_Einstieg_live_uebersetzt.html": "LF2_M_14", "LF2_M_15_Einstieg_live.html": "LF2_M_15", "LF2_M_15_Einstieg_live_uebersetzt.html": "LF2_M_15", "LF2_M_1_Einstieg_live_uebersetzt.html": "LF2_M_1", "LF2_M_2_Einstieg_live.html": "LF2_M_2", "LF2_M_2_Einstieg_live_uebersetzt.html": "LF2_M_2", "LF2_M_3_Einstieg_live.html": "LF2_M_3", "LF2_M_3_Einstieg_live_uebersetzt.html": "LF2_M_3", "LF2_M_4_Einstieg_live.html": "LF2_M_4", "LF2_M_4_Einstieg_live_uebersetzt.html": "LF2_M_4", "LF2_M_5_Einstieg_live.html": "LF2_M_5", "LF2_M_5_Einstieg_live_uebersetzt.html": "LF2_M_5", "LF2_M_6_Einstieg_live.html": "LF2_M_6", "LF2_M_6_Einstieg_live_uebersetzt.html": "LF2_M_6", "LF2_M_7_Einstieg_live.html": "LF2_M_7", "LF2_M_7_Einstieg_live_uebersetzt.html": "LF2_M_7", "LF2_M_8_Einstieg_live.html": "LF2_M_8", "LF2_M_8_Einstieg_live_uebersetzt.html": "LF2_M_8", "LF2_M_9_Einstieg_live.html": "LF2_M_9", "LF2_M_9_Einstieg_live_uebersetzt.html": "LF2_M_9", "LF3_M_10_Einstieg_live.html": "LF3_M_10", "LF3_M_11_Einstieg_live.html": "LF3_M_11", "LF3_M_12_Einstieg_live.html": "LF3_M_12", "LF3_M_13_Einstieg_live.html": "LF3_M_13", "LF3_M_14_Einstieg_live.html": "LF3_M_14", "LF3_M_15_Einstieg_live.html": "LF3_M_15", "LF3_M_16_Einstieg_live.html": "LF3_M_16", "LF3_M_17_Einstieg_live.html": "LF3_M_17", "LF3_M_18_Einstieg_live.html": "LF3_M_18", "LF3_M_1_Einstieg_live.html": "LF3_M_1", "LF3_M_2_Einstieg_live.html": "LF3_M_2", "LF3_M_3_Einstieg_live.html": "LF3_M_3", "LF3_M_4_Einstieg_live.html": "LF3_M_4", "LF3_M_5_Einstieg_live.html": "LF3_M_5", "LF3_M_6_Einstieg_live.html": "LF3_M_6", "LF3_M_7_Einstieg_live.html": "LF3_M_7", "LF3_M_8_Einstieg_live.html": "LF3_M_8", "LF3_M_9_Einstieg_live.html": "LF3_M_9", "LF4_M_10_Einstieg_live.html": "LF4_M_10", "LF4_M_11_Einstieg_live.html": "LF4_M_11", "LF4_M_1_Einstieg_live.html": "LF4_M_1", "LF4_M_2_Einstieg_live.html": "LF4_M_2", "LF4_M_3_Einstieg_live.html": "LF4_M_3", "LF4_M_4_Einstieg_live.html": "LF4_M_4", "LF4_M_5_Einstieg_live.html": "LF4_M_5", "LF4_M_6_Einstieg_live.html": "LF4_M_6", "LF4_M_7_Einstieg_live.html": "LF4_M_7", "LF4_M_8_Einstieg_live.html": "LF4_M_8", "LF4_M_9_Einstieg_live.html": "LF4_M_9", "LF5_Einstieg_-_Werbe-Check.html": "LF5_Werbe-Check", "LF5_M_10_Digitaler_Einstieg.html": "LF5_M_10", "LF5_M_10_Einstieg_live.html": "LF5_M_10", "LF5_M_11_Digitaler_Einstieg.html": "LF5_M_11", "LF5_M_11_Einstieg_live.html": "LF5_M_11", "LF5_M_1_Digitaler_Einstieg.html": "LF5_M_1", "LF5_M_1_Einstieg_live.html": "LF5_M_1", "LF5_M_2_Digitaler_Einstieg.html": "LF5_M_2", "LF5_M_2_Einstieg_live.html": "LF5_M_2", "LF5_M_3_Digitaler_Einstieg.html": "LF5_M_3", "LF5_M_3_Einstieg_live.html": "LF5_M_3", "LF5_M_4_Digitaler_Einstieg.html": "LF5_M_4", "LF5_M_4_Einstieg_live.html": "LF5_M_4", "LF5_M_5_Digitaler_Einstieg.html": "LF5_M_5", "LF5_M_5_Einstieg_live.html": "LF5_M_5", "LF5_M_6_Digitaler_Einstieg.html": "LF5_M_6", "LF5_M_6_Einstieg_live.html": "LF5_M_6", "LF5_M_7_Digitaler_Einstieg.html": "LF5_M_7", "LF5_M_7_Einstieg_live.html": "LF5_M_7", "LF5_M_8_Digitaler_Einstieg.html": "LF5_M_8", "LF5_M_8_Einstieg_live.html": "LF5_M_8", "LF5_M_9_Digitaler_Einstieg.html": "LF5_M_9", "LF5_M_9_Einstieg_live.html": "LF5_M_9", "LF7_M_10_Einstieg_live.html": "LF7_M_10", "LF7_M_11_Einstieg_live.html": "LF7_M_11", "LF7_M_12_Einstieg_live.html": "LF7_M_12", "LF7_M_13_Einstieg_live.html": "LF7_M_13", "LF7_M_14_Einstieg_live.html": "LF7_M_14", "LF7_M_1_Einstieg_live.html": "LF7_M_1", "LF7_M_2_Einstieg_live.html": "LF7_M_2", "LF7_M_3_Einstieg_live.html": "LF7_M_3", "LF7_M_5_Einstieg_live.html": "LF7_M_5", "LF7_M_6_Einstieg_live.html": "LF7_M_6", "LF7_M_7_Einstieg_live.html": "LF7_M_7", "LF7_M_8_Einstieg_live.html": "LF7_M_8", "LF7_M_9_Einstieg_live.html": "LF7_M_9", "LF8_M_2_Einstieg_Verdaechtigen-Galerie.html": "LF8_M_2", "LF8_M_3_Einstieg_Ladenwert-Auktion.html": "LF8_M_3", "LF8_M_4_Einstieg_Jahres-Kassenbon.html": "LF8_M_4", "LF9_Einstieg_-_Was_steckt_im_Preis.html": "LF9", "WPF-Grafiken_M_1_Einstieg_live.html": "WPF-Grafiken_M_1", "WPF-Grafiken_M_2_Einstieg_live.html": "WPF-Grafiken_M_2", "WPF-Grafiken_M_3_Einstieg_live.html": "WPF-Grafiken_M_3", "WPF-Grafiken_M_4_Einstieg_live.html": "WPF-Grafiken_M_4", "WPF-Grafiken_M_5_Einstieg_live.html": "WPF-Grafiken_M_5", "WPF-Grafiken_M_6_Einstieg_live.html": "WPF-Grafiken_M_6", "WiSo1_M_10_Einstieg_live.html": "WiSo1_M_10", "WiSo1_M_11_Einstieg_live.html": "WiSo1_M_11", "WiSo1_M_12_Einstieg_live.html": "WiSo1_M_12", "WiSo1_M_2_Einstieg_live.html": "WiSo1_M_2", "WiSo1_M_5_Einstieg_live.html": "WiSo1_M_5", "WiSo1_M_6_Einstieg_live.html": "WiSo1_M_6", "WiSo1_M_7_Einstieg_live.html": "WiSo1_M_7", "WiSo1_M_8_Einstieg_live.html": "WiSo1_M_8", "WiSo1_M_9_Einstieg_live.html": "WiSo1_M_9", "WiSo2_M_10_Einstieg.html": "WiSo2_M_10", "WiSo2_M_11_Einstieg.html": "WiSo2_M_11", "WiSo2_M_1_Einstieg.html": "WiSo2_M_1", "WiSo2_M_2_Einstieg.html": "WiSo2_M_2", "WiSo2_M_3_Einstieg.html": "WiSo2_M_3", "WiSo2_M_4_Einstieg.html": "WiSo2_M_4", "WiSo2_M_5_Einstieg.html": "WiSo2_M_5", "WiSo2_M_6_Einstieg.html": "WiSo2_M_6", "WiSo2_M_7_Einstieg.html": "WiSo2_M_7", "WiSo2_M_8_Einstieg.html": "WiSo2_M_8", "WiSo2_M_9_Einstieg.html": "WiSo2_M_9", "Fachlager_Prozent_T01_Einstieg_live.html": "Fachlager_Prozent_T01", "Fachlager_Prozent_T02_Einstieg_live.html": "Fachlager_Prozent_T02", "Fachlager_Prozent_T03_Einstieg_live.html": "Fachlager_Prozent_T03", "Fachlager_Prozent_T04_Einstieg_live.html": "Fachlager_Prozent_T04", "Fachlager_Prozent_T05_Einstieg_live.html": "Fachlager_Prozent_T05", "Fachlager_Prozent_T06_Einstieg_live.html": "Fachlager_Prozent_T06", "Fachlager_Prozent_T07_Einstieg_live.html": "Fachlager_Prozent_T07", "Fachlager_Prozent_T08_Einstieg_live.html": "Fachlager_Prozent_T08", "Fachlager_Prozent_T09_Einstieg_live.html": "Fachlager_Prozent_T09", "Fachlager_Prozent_T10_Einstieg_live.html": "Fachlager_Prozent_T10"};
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
},
"Fachlager_Prozent_T01": {
"c": "Fachlageristen · Prozentrechnung · Termin 1","t": "Prozent im Lager","q": "Das Hochregal ist zu 75 % voll. Ist das fast leer, halb voll oder fast voll?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T02": {
"c": "Fachlageristen · Prozentrechnung · Termin 2","t": "Prozent im Lager: Prozentwert","q": "Das Lager hat 2.400 m². 35 % davon sind Regalfläche. Sind das mehr oder weniger als 1.000 m²?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T03": {
"c": "Fachlageristen · Prozentrechnung · Termin 3","t": "Prozent im Lager: Prozentsatz","q": "48 von 640 Positionen sind falsch gepackt. Ist das viel oder wenig?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T04": {
"c": "Fachlageristen · Prozentrechnung · Termin 4","t": "Prozent im Lager: Grundwert","q": "18 Paletten sind defekt. Das sind 6 % aller Paletten. Wie viele Paletten hat das Lager?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T05": {
"c": "Fachlageristen · Prozentrechnung · Termin 5","t": "Prozent im Lager: Alles gemischt","q": "Drei Aufgaben, eine Zahl fehlt jedes Mal: Was ist gesucht – das Ganze, der Teil oder die Prozentzahl?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T06": {
"c": "Fachlageristen · Prozentrechnung · Termin 6","t": "Prozent im Lager: Rabatt, Skonto, Mehrwertsteuer","q": "Der Stapler kostet netto 10.000 €. Wie viel zahlst du mit 19 % Mehrwertsteuer?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T07": {
"c": "Fachlageristen · Prozentrechnung · Termin 7","t": "Prozent im Lager: Veränderung","q": "Der Preis steigt um 20 %, dann sinkt er um 20 %. Ist er danach wieder wie am Anfang?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T08": {
"c": "Fachlageristen · Prozentrechnung · Termin 8","t": "Prozent im Lager: Kennzahlen","q": "Ihr leitet das Lager. Woran seht ihr, ob es gut läuft – ohne jede Palette zu zählen?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T09": {
"c": "Fachlageristen · Prozentrechnung · Termin 9","t": "Prozent im Lager: Wiederholung vor der Übungsklausur","q": "Welche Prozentaufgabe ist für dich noch die schwerste: Teil, Ganzes, Prozentzahl, Preis oder Veränderung?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"},
"Fachlager_Prozent_T10": {
"c": "Fachlageristen · Prozentrechnung · Termin 10","t": "Prozent im Lager: Zinsen","q": "Der Betrieb leiht sich 20.000 € für einen Stapler. Was kostet das Leihen pro Jahr bei 6 %?","p": "photo-1672552226380-486fe900b322","n": "Arum Visuals","u": "arumvisuals"}
};
  var f="";try{f=decodeURIComponent(location.pathname.split("/").pop()||"");}catch(e){}
  var d=M[E[f]];if(!d)return;
  /* ---- Handy (Beitritt per QR, ?s=…): Karte mit der Einstiegsfrage in der gewählten Sprache ---- */
  if(/[?&]s=/.test(location.search)){handy();return;}
  function handy(){
    var T={
"Englisch_M_1": {
"ar": "سائح يدخل متجرك. ما أول شيء تقوله له؟",
"vi": "Một khách du lịch bước vào cửa hàng của bạn. Câu đầu tiên bạn nói là gì?",
"uk": "Турист заходить у твій магазин. Що ти скажеш першим?",
"es": "Un turista entra en tu tienda. ¿Qué es lo primero que dices?",
"pt": "Um turista entra na tua loja. Qual é a primeira coisa que dizes?"
},
"Englisch_M_2": {
"ar": "„That’s 19.99, please.“ – هل تستطيع قول الأسعار بالإنجليزية دون توقف؟",
"vi": "„That’s 19.99, please.“ – Bạn có nói được giá tiền bằng tiếng Anh mà không ngập ngừng không?",
"uk": "„That’s 19.99, please.“ – Чи можеш ти називати ціни англійською без зупинок?",
"es": "„That’s 19.99, please.“ – ¿Puedes decir precios en inglés sin parar?",
"pt": "„That’s 19.99, please.“ – Consegues dizer preços em inglês sem parar?"
},
"Englisch_M_3": {
"ar": "زبون يبدو تائهًا في المتجر. أي سؤال بالإنجليزية يساعده بسرعة؟",
"vi": "Một khách hàng trông bối rối trong cửa hàng. Câu hỏi tiếng Anh nào giúp họ nhanh nhất?",
"uk": "Покупець у магазині виглядає розгубленим. Яке питання англійською швидко допоможе?",
"es": "Un cliente parece perdido en la tienda. ¿Qué pregunta en inglés le ayuda rápido?",
"pt": "Um cliente parece perdido na loja. Que pergunta em inglês ajuda rápido?"
},
"Englisch_M_4": {
"ar": "أي منتج من متجرك تستطيع بيعه بالإنجليزية – في ثلاث جمل فقط؟",
"vi": "Bạn có thể bán sản phẩm nào của cửa hàng bằng tiếng Anh – chỉ trong ba câu?",
"uk": "Який товар зі свого магазину ти можеш продати англійською – лише трьома реченнями?",
"es": "¿Qué producto de tu tienda puedes vender en inglés – con solo tres frases?",
"pt": "Que produto da tua loja consegues vender em inglês – com só três frases?"
},
"Englisch_M_5": {
"ar": "زبون يقول: „It’s too expensive!“ – بماذا تجيب؟",
"vi": "Khách hàng nói: „It’s too expensive!“ – Bạn trả lời thế nào?",
"uk": "Покупець каже: „It’s too expensive!“ – Що ти відповіси?",
"es": "Un cliente dice: „It’s too expensive!“ – ¿Qué le respondes?",
"pt": "Um cliente diz: „It’s too expensive!“ – O que respondes?"
},
"Englisch_M_6": {
"ar": "خمسة أسئلة سريعة – كم تتذكر من الإنجليزية؟",
"vi": "Năm câu hỏi nhanh – bạn còn nhớ bao nhiêu tiếng Anh?",
"uk": "П’ять швидких питань – скільки англійської ти ще пам’ятаєш?",
"es": "Cinco preguntas rápidas – ¿cuánto inglés recuerdas todavía?",
"pt": "Cinco perguntas rápidas – quanto inglês ainda te lembras?"
},
"Englisch_M_7": {
"ar": "„أستطيع شراءه أرخص على الإنترنت!“ – كيف تحتفظ بهذا الزبون؟",
"vi": "„Tôi mua trên mạng còn rẻ hơn!“ – Làm sao bạn giữ được khách hàng này?",
"uk": "„В інтернеті я куплю це дешевше!“ – Як утримати цього покупця?",
"es": "„¡En internet lo compro más barato!“ – ¿Cómo mantienes a este cliente?",
"pt": "„Na internet compro isto mais barato!“ – Como manténs este cliente?"
},
"Englisch_M_8": {
"ar": "أي إعلان جعلك ترغب في شراء شيء – ولماذا؟",
"vi": "Quảng cáo nào đã khiến BẠN muốn mua một thứ gì đó – và tại sao?",
"uk": "Яка реклама змусила ТЕБЕ захотіти щось купити – і чому?",
"es": "¿Qué anuncio te dio ganas de comprar algo – y por qué?",
"pt": "Que anúncio te fez querer comprar alguma coisa – e porquê?"
},
"Englisch_M_9": {
"ar": "ماذا يحتاج الإعلان حتى تتوقف وتنظر إليه؟",
"vi": "Một quảng cáo cần gì để bạn dừng lại và nhìn?",
"uk": "Що потрібно рекламі, щоб ти зупинився і подивився?",
"es": "¿Qué necesita un anuncio para que te pares a mirarlo?",
"pt": "Do que precisa um anúncio para parares e olhares?"
},
"Englisch_M_10": {
"ar": "لو صنع صفّنا حملة إعلانية – أي منتج ستختار؟",
"vi": "Nếu lớp mình làm một chiến dịch quảng cáo – bạn sẽ chọn sản phẩm nào?",
"uk": "Якби наш клас робив рекламну кампанію – який товар ти б обрав?",
"es": "Si nuestra clase hiciera una campaña publicitaria – ¿qué producto elegirías?",
"pt": "Se a nossa turma fizesse uma campanha publicitária – que produto escolherias?"
},
"Englisch_M_11": {
"ar": "خمسة أسئلة في خمس دقائق – هل أنت مستعد للاختبار التجريبي؟",
"vi": "Năm câu hỏi, năm phút – bạn đã sẵn sàng cho bài kiểm tra thử chưa?",
"uk": "П’ять питань, п’ять хвилин – ти готовий до пробної контрольної?",
"es": "Cinco preguntas, cinco minutos – ¿estás listo para el examen de práctica?",
"pt": "Cinco perguntas, cinco minutos – estás pronto para o teste de treino?"
},
"Englisch_M_12": {
"ar": "هل تستطيع بيع منتج بالإنجليزية في 60 ثانية فقط؟",
"vi": "Bạn có thể bán một sản phẩm bằng tiếng Anh chỉ trong 60 giây không?",
"uk": "Чи зможеш ти продати товар англійською лише за 60 секунд?",
"es": "¿Podrías vender un producto en inglés en solo 60 segundos?",
"pt": "Conseguias vender um produto em inglês em só 60 segundos?"
},
"Fachlager_Mathe_Dreisatz": {
"ar": "3 منصات نقالة تزن 1500 كغ. كم تزن 7 منصات – بدون آلة حاسبة؟",
"vi": "3 pallet nặng 1.500 kg. 7 pallet nặng bao nhiêu – không dùng máy tính?",
"uk": "3 палети важать 1 500 кг. Скільки важать 7 палет – без калькулятора?",
"es": "3 palés pesan 1.500 kg. ¿Cuánto pesan 7 palés – sin calculadora?",
"pt": "3 paletes pesam 1.500 kg. Quanto pesam 7 paletes – sem calculadora?"
},
"LF1_M_2": {
"ar": "بنطال الجينز الخاص بك زار بلدانًا أكثر منك. كم بلدًا تتوقع؟",
"vi": "Chiếc quần jeans của bạn đã đi qua nhiều nước hơn bạn. Bạn đoán bao nhiêu nước?",
"uk": "Твої джинси побували в більшій кількості країн, ніж ти. Скільки країн, як думаєш?",
"es": "Tus vaqueros han estado en más países que tú. ¿Cuántos países crees?",
"pt": "As tuas calças de ganga já estiveram em mais países do que tu. Quantos países achas?"
},
"LF1_M_3": {
"ar": "حصلت على 100 يورو هدية. ماذا تشتري أولًا – وماذا تحتاج فعلًا؟",
"vi": "Bạn được tặng 100 €. Bạn mua gì trước – và bạn thật sự cần gì?",
"uk": "Тобі подарували 100 €. Що ти купиш першим – і що тобі справді потрібно?",
"es": "Te han regalado 100 €. ¿Qué compras primero – y qué necesitas de verdad?",
"pt": "Recebeste 100 € de presente. O que compras primeiro – e do que precisas mesmo?"
},
"LF1_M_4": {
"ar": "معك 20 يورو فقط للتسوق. كيف تحصل على أكبر قدر مقابلها؟",
"vi": "Bạn chỉ có 20 € để đi mua sắm. Làm sao để mua được nhiều nhất?",
"uk": "У тебе лише 20 € на покупки. Як отримати за них якомога більше?",
"es": "Solo tienes 20 € para la compra. ¿Cómo consigues lo máximo?",
"pt": "Só tens 20 € para as compras. Como consegues o máximo com eles?"
},
"LF1_M_7": {
"ar": "لماذا نشتري من المتجر – وليس مباشرة من المصنع؟",
"vi": "Tại sao chúng ta mua ở cửa hàng – mà không mua trực tiếp ở nhà máy?",
"uk": "Чому ми купуємо в магазині – а не прямо на фабриці у виробника?",
"es": "¿Por qué compramos en la tienda – y no directamente en la fábrica?",
"pt": "Porque compramos na loja – e não diretamente na fábrica?"
},
"LF1_M_8": {
"ar": "كم صنفًا مختلفًا في سوبرماركت كبير؟ 500 أم 5000 أم 50000؟",
"vi": "Một siêu thị lớn có bao nhiêu mặt hàng khác nhau? 500, 5.000 hay 50.000?",
"uk": "Скільки різних товарів має великий супермаркет? 500, 5 000 чи 50 000?",
"es": "¿Cuántos artículos distintos tiene un supermercado grande? ¿500, 5.000 o 50.000?",
"pt": "Quantos artigos diferentes tem um supermercado grande? 500, 5.000 ou 50.000?"
},
"LF1_M_9": {
"ar": "ستفتح متجرًا. أين يجب أن يكون حتى يأتي زبائن كثيرون؟",
"vi": "Bạn mở một cửa hàng. Nó phải nằm ở đâu để có nhiều khách đến?",
"uk": "Ти відкриваєш магазин. Де він має бути, щоб приходило багато покупців?",
"es": "Abres una tienda. ¿Dónde tiene que estar para que vengan muchos clientes?",
"pt": "Vais abrir uma loja. Onde tem de ficar para virem muitos clientes?"
},
"LF1_M_10": {
"ar": "متجر أم متجر إلكتروني أم آلة بيع – أين تفضّل الشراء؟",
"vi": "Cửa hàng, cửa hàng online hay máy bán hàng tự động – bạn thích mua ở đâu nhất?",
"uk": "Магазин, інтернет-магазин чи автомат – де ти найбільше любиш купувати?",
"es": "Tienda, tienda online o máquina expendedora – ¿dónde prefieres comprar?",
"pt": "Loja, loja online ou máquina automática – onde preferes comprar?"
},
"LF1_M_11": {
"ar": "ربح أكثر أم موظفون سعداء – ما الأهم للشركة؟",
"vi": "Nhiều lợi nhuận hơn hay nhân viên hạnh phúc – điều gì quan trọng hơn với doanh nghiệp?",
"uk": "Більше прибутку чи щасливі працівники – що важливіше для підприємства?",
"es": "Más beneficio o empleados felices – ¿qué es más importante para una empresa?",
"pt": "Mais lucro ou funcionários felizes – o que é mais importante para uma empresa?"
},
"LF1_M_12": {
"ar": "من هو مدير المدير في شركتك؟",
"vi": "Ai là sếp của sếp trong công ty của bạn?",
"uk": "Хто у твоїй фірмі начальник твого начальника?",
"es": "¿Quién es el jefe del jefe en tu empresa?",
"pt": "Quem é o chefe do chefe na tua empresa?"
},
"LF1_M_13": {
"ar": "ما الذي يجعل العرض التقديمي مملًا جدًا؟",
"vi": "Điều gì làm một bài thuyết trình thật sự nhàm chán?",
"uk": "Що робить презентацію по-справжньому нудною?",
"es": "¿Qué hace que una presentación sea realmente aburrida?",
"pt": "O que torna uma apresentação mesmo aborrecida?"
},
"LF2_M_1": {
"tr": "Müşteri hiç konuşmuyor. Ne düşündüğünü yine de nasıl anlarsın?",
"ru": "Клиент не говорит ни слова. Как всё же понять, о чём он думает?",
"ar": "زبون لا يقول كلمة. كيف تعرف رغم ذلك ما يفكر فيه؟",
"vi": "Khách hàng không nói một lời. Làm sao bạn vẫn biết họ đang nghĩ gì?",
"uk": "Покупець не каже ні слова. Як ти все одно зрозумієш, що він думає?",
"es": "Un cliente no dice ni una palabra. ¿Cómo sabes aun así lo que piensa?",
"pt": "Um cliente não diz uma palavra. Como percebes mesmo assim o que ele pensa?"
},
"LF2_M_2": {
"tr": "Kollar kavuşturulmuş, bakış kapıda – bu müşteri sana ne demek istiyor?",
"ru": "Скрещённые руки, взгляд на дверь – что хочет сказать этот клиент?",
"ar": "ذراعان متشابكتان، ونظرة نحو الباب – ماذا يريد هذا الزبون أن يقول لك؟",
"vi": "Khoanh tay, nhìn ra cửa – khách hàng này muốn nói gì với bạn?",
"uk": "Схрещені руки, погляд на двері – що цей покупець хоче тобі сказати?",
"es": "Brazos cruzados, mirada hacia la puerta – ¿qué quiere decirte este cliente?",
"pt": "Braços cruzados, olhar para a porta – o que este cliente te quer dizer?"
},
"LF2_M_3": {
"tr": "Fırın tezgâhı, market rafı ya da askıda moda – en çok nerede danışmaya ihtiyaç duyarsın?",
"ru": "Прилавок булочной, полка супермаркета или одежда на вешалке – где вам больше всего нужна консультация?",
"ar": "منضدة المخبز، رف السوبرماركت أو ملابس على العلّاقة – أين تحتاج أكثر إلى الاستشارة؟",
"vi": "Quầy bánh mì, kệ siêu thị hay quần áo trên giá treo – ở đâu cần tư vấn nhiều nhất?",
"uk": "Прилавок пекарні, полиця супермаркету чи одяг на вішаках – де потрібно найбільше консультації?",
"es": "Mostrador de panadería, estantería del súper o ropa en percha – ¿dónde hace falta más asesoramiento?",
"pt": "Balcão da padaria, prateleira do supermercado ou roupa no cabide – onde é preciso mais aconselhamento?"
},
"LF2_M_4": {
"tr": "Bir müşteri hangi ilk saniyelerde kalacağına ya da gideceğine karar verir?",
"ru": "За какие первые секунды клиент решает, остаться или уйти?",
"ar": "في أي ثوانٍ أولى يقرر الزبون أن يبقى أو يذهب؟",
"vi": "Trong những giây đầu tiên nào khách hàng quyết định ở lại hay đi?",
"uk": "За які перші секунди покупець вирішує, залишитися чи піти?",
"es": "¿En qué primeros segundos decide un cliente si se queda o se va?",
"pt": "Em que primeiros segundos o cliente decide se fica ou se vai embora?"
},
"LF2_M_5": {
"tr": "30 €'luk ayakkabı varken biri neden 150 €'luk marka ayakkabı alır?",
"ru": "Почему кто-то покупает брендовую обувь за 150 €, если есть и за 30 €?",
"ar": "لماذا يشتري شخص حذاءً ماركة بـ 150 يورو، بينما يوجد حذاء بـ 30 يورو؟",
"vi": "Tại sao có người mua giày hàng hiệu 150 €, khi cũng có giày 30 €?",
"uk": "Чому хтось купує брендові кросівки за 150 €, якщо є й за 30 €?",
"es": "¿Por qué alguien compra zapatillas de marca por 150 €, si las hay por 30 €?",
"pt": "Porque é que alguém compra ténis de marca por 150 €, se também há por 30 €?"
},
"LF2_M_6": {
"tr": "Soran yönetir. Bu satış konuşmasında da geçerli mi?",
"ru": "Кто спрашивает, тот ведёт. Верно ли это и в разговоре продажи?",
"ar": "من يسأل يقود. هل هذا صحيح أيضًا في محادثة البيع؟",
"vi": "Ai hỏi, người đó dẫn dắt. Điều này có đúng trong cuộc bán hàng không?",
"uk": "Хто питає, той веде розмову. Чи це правда і в розмові з покупцем?",
"es": "Quien pregunta, dirige. ¿Es verdad también en una venta?",
"pt": "Quem pergunta, conduz. Isto também é verdade numa venda?"
},
"LF2_M_7": {
"tr": "Sormak mı, hemen bir şey göstermek mi – müşteriye hangisi daha çabuk yardım eder?",
"ru": "Спросить или сразу показать – что быстрее поможет клиенту?",
"ar": "أن تسأل أم أن تعرض شيئًا فورًا – ما الذي يساعد الزبون أسرع؟",
"vi": "Hỏi hay cho xem ngay – điều gì giúp khách hàng nhanh hơn?",
"uk": "Запитати чи одразу щось показати – що швидше допоможе покупцю?",
"es": "¿Preguntar o enseñar algo enseguida – qué ayuda más rápido al cliente?",
"pt": "Perguntar ou mostrar logo alguma coisa – o que ajuda o cliente mais depressa?"
},
"LF2_M_8": {
"tr": "Müşteri ürüne dokunabildiğinde ürün neden daha iyi satılır?",
"ru": "Почему товар продаётся лучше, когда клиент может его потрогать?",
"ar": "لماذا يُباع المنتج أفضل عندما يُسمح للزبون بلمسه؟",
"vi": "Tại sao một sản phẩm bán chạy hơn khi khách được cầm thử?",
"uk": "Чому товар продається краще, коли покупцю можна його потримати?",
"es": "¿Por qué un producto se vende mejor cuando el cliente puede tocarlo?",
"pt": "Porque é que um produto vende melhor quando o cliente lhe pode tocar?"
},
"LF2_M_9": {
"tr": "„Pil 12 saat dayanıyor.“ – Ee? Müşteriye ne faydası var?",
"ru": "«Аккумулятор держит 12 часов». – Ну и что? Что это даёт клиенту?",
"ar": "„البطارية تدوم 12 ساعة.“ – وماذا بعد؟ ما الفائدة للزبون؟",
"vi": "„Pin dùng được 12 giờ.“ – Thì sao? Khách hàng được lợi gì?",
"uk": "„Акумулятор тримає 12 годин.“ – І що? Яка з цього користь покупцю?",
"es": "„La batería dura 12 horas.“ – ¿Y qué? ¿Qué gana el cliente con eso?",
"pt": "„A bateria dura 12 horas.“ – E depois? O que ganha o cliente com isso?"
},
"LF2_M_10": {
"tr": "Müşteriyi korkutmadan yüksek bir fiyatı nasıl söylersin?",
"ru": "Как назвать высокую цену, не напугав клиента?",
"ar": "كيف تقول سعرًا مرتفعًا دون أن يخاف الزبون؟",
"vi": "Làm sao nói một giá cao mà khách không bị giật mình?",
"uk": "Як назвати високу ціну, щоб покупець не злякався?",
"es": "¿Cómo dices un precio alto sin que el cliente se asuste?",
"pt": "Como dizes um preço alto sem o cliente se assustar?"
},
"LF2_M_11": {
"tr": "„Bu bana çok pahalı!“ – Satış konuşmasının sonu mu?",
"ru": "«Для меня это слишком дорого!» – Это конец разговора продажи?",
"ar": "„هذا غالٍ جدًا عليّ!“ – هل هذه نهاية محادثة البيع؟",
"vi": "„Cái này đắt quá với tôi!“ – Đó có phải là kết thúc cuộc bán hàng không?",
"uk": "„Для мене це надто дорого!“ – Це кінець розмови про продаж?",
"es": "„¡Esto es demasiado caro para mí!“ – ¿Es el final de la venta?",
"pt": "„Isto é caro demais para mim!“ – É o fim da venda?"
},
"LF2_M_12": {
"tr": "Bir müşteri sesini yükseltip söyleniyor. İlk 10 saniyede ne yaparsın?",
"ru": "Клиент кричит и ругается. Что вы делаете в первые 10 секунд?",
"ar": "زبون يرفع صوته ويشتم. ماذا تفعل في أول 10 ثوانٍ؟",
"vi": "Một khách hàng to tiếng và chửi mắng. Bạn làm gì trong 10 giây đầu tiên?",
"uk": "Покупець голосно кричить і лається. Що ти робиш у перші 10 секунд?",
"es": "Un cliente grita y se queja. ¿Qué haces en los primeros 10 segundos?",
"pt": "Um cliente fala alto e reclama. O que fazes nos primeiros 10 segundos?"
},
"LF2_M_13": {
"tr": "Yeni ayakkabı alındı – müşteriye şimdi ne eksik?",
"ru": "Куплены новые туфли – чего клиенту ещё не хватает?",
"ar": "اشترى حذاءً جديدًا – ماذا ينقص الزبون الآن؟",
"vi": "Khách vừa mua giày mới – bây giờ họ còn thiếu gì?",
"uk": "Нове взуття куплене – чого ще бракує покупцю?",
"es": "Ha comprado zapatos nuevos – ¿qué le falta ahora al cliente?",
"pt": "Comprou sapatos novos – o que falta agora ao cliente?"
},
"LF2_M_14": {
"tr": "Müşterinin şimdi almak istediğini neyden anlarsın?",
"ru": "Как понять, что клиент сейчас хочет купить?",
"ar": "كيف تعرف أن الزبون يريد الشراء الآن؟",
"vi": "Làm sao bạn nhận ra khách hàng bây giờ muốn mua?",
"uk": "Як ти помітиш, що покупець зараз хоче купити?",
"es": "¿Cómo notas que un cliente quiere comprar ahora?",
"pt": "Como percebes que o cliente quer comprar agora?"
},
"LF2_M_15": {
"tr": "Mağazanda müşterinin duyması gereken son cümle hangisi?",
"ru": "Какая последняя фраза должна прозвучать клиенту в вашем магазине?",
"ar": "ما الجملة الأخيرة التي يجب أن يسمعها الزبون في متجرك؟",
"vi": "Câu cuối cùng khách hàng nên nghe trong cửa hàng của bạn là gì?",
"uk": "Яке останнє речення має почути покупець у твоєму магазині?",
"es": "¿Cuál es la última frase que un cliente debe oír en tu tienda?",
"pt": "Qual é a última frase que um cliente deve ouvir na tua loja?"
},
"LF3_M_1": {
"ar": "ماذا يُكتب كله على إيصال الدفع؟",
"vi": "Trên hóa đơn mua hàng có ghi những gì?",
"uk": "Що взагалі написано на касовому чеку?",
"es": "¿Qué pone en realidad en un tique de caja?",
"pt": "O que está escrito afinal num talão de caixa?"
},
"LF3_M_2": {
"ar": "زبون يعطيك ورقة 50 يورو. متى تضعها في الصندوق – ولماذا في ذلك الوقت فقط؟",
"vi": "Khách đưa bạn tờ 50 €. Khi nào bạn bỏ nó vào két – và tại sao lúc đó?",
"uk": "Покупець дає тобі купюру 50 €. Коли ти кладеш її в касу – і чому саме тоді?",
"es": "Un cliente te da un billete de 50 €. ¿Cuándo lo metes en la caja – y por qué justo entonces?",
"pt": "Um cliente dá-te uma nota de 50 €. Quando a pões na caixa – e porquê só nessa altura?"
},
"LF3_M_3": {
"ar": "هل ستعرف ورقة 20 يورو مزيفة؟ كيف؟",
"vi": "Bạn có nhận ra tờ 20 € giả không? Bằng cách nào?",
"uk": "Чи впізнаєш ти фальшиву купюру 20 €? Як?",
"es": "¿Reconocerías un billete falso de 20 €? ¿Cómo?",
"pt": "Reconhecerias uma nota falsa de 20 €? Como?"
},
"LF3_M_4": {
"ar": "نقدًا أم بالبطاقة أم بالهاتف – كيف تفضّل الدفع؟",
"vi": "Tiền mặt, thẻ hay điện thoại – bạn thích trả bằng cách nào?",
"uk": "Готівкою, карткою чи телефоном – як ти найбільше любиш платити?",
"es": "Efectivo, tarjeta o móvil – ¿cómo prefieres pagar?",
"pt": "Dinheiro, cartão ou telemóvel – como preferes pagar?"
},
"LF3_M_5": {
"ar": "الصندوق تعطّل والطابور يطول. ماذا الآن؟",
"vi": "Máy tính tiền bị hỏng và hàng người xếp hàng ngày càng dài. Làm gì bây giờ?",
"uk": "Каса зламалася, а черга стає довгою. Що робити?",
"es": "La caja deja de funcionar y la cola se hace larga. ¿Y ahora qué?",
"pt": "A caixa avariou e a fila está cada vez maior. E agora?"
},
"LF3_M_6": {
"ar": "في المساء تنقص 10 يورو في الصندوق. من يجب أن يدفعها؟",
"vi": "Buổi tối két thiếu 10 €. Ai phải trả số tiền đó?",
"uk": "Увечері в касі бракує 10 €. Хто має це заплатити?",
"es": "Por la noche faltan 10 € en la caja. ¿Quién tiene que pagarlos?",
"pt": "À noite faltam 10 € na caixa. Quem tem de pagar?"
},
"LF3_M_7": {
"ar": "طفل عمره 12 سنة يريد شراء هاتف بـ 400 يورو. هل يُسمح لك ببيعه؟",
"vi": "Một em 12 tuổi muốn mua điện thoại 400 €. Bạn có được bán không?",
"uk": "12-річний хлопець хоче купити телефон за 400 €. Чи можна тобі його продати?",
"es": "Un niño de 12 años quiere comprar un móvil de 400 €. ¿Puedes vendérselo?",
"pt": "Um rapaz de 12 anos quer comprar um telemóvel de 400 €. Podes vendê-lo?"
},
"LF3_M_8": {
"ar": "بطاقة السعر تُظهر 9 يورو بدلًا من 90 يورو. هل يجب على المتجر البيع بـ 9 يورو؟",
"vi": "Bảng giá ghi 9 € thay vì 90 €. Cửa hàng có phải bán với giá 9 € không?",
"uk": "На ціннику 9 € замість 90 €. Чи мусить магазин продати за 9 €?",
"es": "Una etiqueta marca 9 € en vez de 90 €. ¿Tiene la tienda que venderlo por 9 €?",
"pt": "Uma etiqueta mostra 9 € em vez de 90 €. A loja tem de vender por 9 €?"
},
"LF3_M_9": {
"ar": "متى اشتريت الشيء بالضبط – عند الدفع أم قبل ذلك؟",
"vi": "Chính xác khi nào bạn đã mua – lúc trả tiền hay trước đó?",
"uk": "Коли саме ти щось купив – під час оплати чи ще раніше?",
"es": "¿Cuándo exactamente has comprado algo – al pagar o antes?",
"pt": "Quando exatamente compraste uma coisa – ao pagar ou já antes?"
},
"LF3_M_10": {
"ar": "تُعير صديقك دراجتك. لمن هي الآن؟",
"vi": "Bạn cho bạn mình mượn xe đạp. Bây giờ xe là của ai?",
"uk": "Ти позичаєш другові свій велосипед. Кому він тепер належить?",
"es": "Le prestas tu bici a un amigo. ¿De quién es ahora?",
"pt": "Emprestas a tua bicicleta a um amigo. De quem é agora?"
},
"LF3_M_11": {
"ar": "ما مدى سرعتك في حساب الباقي في رأسك؟",
"vi": "Bạn tính tiền thối nhẩm nhanh đến mức nào?",
"uk": "Як швидко ти рахуєш решту в голові?",
"es": "¿Qué tan rápido calculas el cambio de memoria?",
"pt": "Quão rápido consegues calcular o troco de cabeça?"
},
"LF3_M_12": {
"ar": "100 غرام بسعر 1,20 يورو. كم سعر الكيلو – هل تستطيع في 5 ثوانٍ؟",
"vi": "100 g giá 1,20 €. Một ký giá bao nhiêu – bạn làm được trong 5 giây không?",
"uk": "100 г коштують 1,20 €. Скільки коштує кілограм – встигнеш за 5 секунд?",
"es": "100 g cuestan 1,20 €. ¿Cuánto cuesta un kilo – lo logras en 5 segundos?",
"pt": "100 g custam 1,20 €. Quanto custa um quilo – consegues em 5 segundos?"
},
"LF3_M_13": {
"ar": "إذا عرفت 1 %، فأنت تعرف كل شيء. هل هذا صحيح؟",
"vi": "Biết 1 % là biết tất cả. Có đúng không?",
"uk": "Якщо знаєш 1 %, то знаєш усе. Це правда?",
"es": "Si sabes el 1 %, lo sabes todo. ¿Es verdad?",
"pt": "Se sabes 1 %, sabes tudo. Isto é verdade?"
},
"LF3_M_14": {
"ar": "خصم 20 % أم 15 يورو أقل – أيهما العرض الأفضل؟",
"vi": "Giảm 20 % hay bớt 15 € – ưu đãi nào tốt hơn?",
"uk": "Знижка 20 % чи на 15 € менше – яка пропозиція краща?",
"es": "20 % de descuento o 15 € menos – ¿cuál es la mejor oferta?",
"pt": "20 % de desconto ou menos 15 € – qual é a melhor oferta?"
},
"LF3_M_15": {
"ar": "كم من السعر عند الصندوق تأخذه الدولة؟",
"vi": "Trong giá tiền trả ở quầy, nhà nước nhận được bao nhiêu?",
"uk": "Скільки з ціни на касі отримує держава?",
"es": "¿Cuánto del precio en caja se lleva en realidad el Estado?",
"pt": "Quanto do preço na caixa recebe afinal o Estado?"
},
"LF3_M_16": {
"ar": "المعدل هو 3. هل يعني هذا أن الجميع حصل على 3؟",
"vi": "Điểm trung bình là 3. Có phải ai cũng được điểm 3 không?",
"uk": "Середня оцінка – 3. Чи означає це, що всі мають 3?",
"es": "La nota media es 3. ¿Significa que todos tienen un 3?",
"pt": "A nota média é 3. Isso quer dizer que todos têm 3?"
},
"LF3_M_17": {
"ar": "ثلاثة أصدقاء يطلبون بيتزا بـ 36 يورو. هل „كل واحد يدفع نفس المبلغ“ عادل دائمًا؟",
"vi": "Ba người bạn đặt pizza 36 €. „Mỗi người trả như nhau“ lúc nào cũng công bằng sao?",
"uk": "Троє друзів замовляють піцу за 36 €. Чи завжди чесно, щоб „кожен платив однаково“?",
"es": "Tres amigos piden pizza por 36 €. ¿Es siempre justo que „cada uno pague lo mismo“?",
"pt": "Três amigos pedem pizza por 36 €. „Cada um paga o mesmo“ é sempre justo?"
},
"LF3_M_18": {
"ar": "المتجر يغلق بعد 5 دقائق – هل صندوقك صحيح؟",
"vi": "Còn 5 phút nữa đóng cửa – két tiền của bạn có khớp không?",
"uk": "До закриття 5 хвилин – чи сходиться твоя каса?",
"es": "Faltan 5 minutos para cerrar – ¿cuadra tu caja?",
"pt": "Faltam 5 minutos para fechar – a tua caixa está certa?"
},
"LF4_M_1": {
"ar": "لماذا تفوح رائحة القهوة في بعض المتاجر، مع أنها لا تبيع القهوة؟",
"vi": "Tại sao có cửa hàng thơm mùi cà phê, dù họ không hề bán cà phê?",
"uk": "Чому в деяких магазинах пахне кавою, хоча вони її взагалі не продають?",
"es": "¿Por qué algunas tiendas huelen a café aunque no venden café?",
"pt": "Porque é que algumas lojas cheiram a café, mesmo sem venderem café?",
"tr": "Bazı mağazalar hiç kahve satmadığı hâlde neden kahve kokuyor?",
"ru": "Почему в некоторых магазинах пахнет кофе, хотя кофе там вообще не продают?"
},
"LF4_M_2": {
"ar": "الموسيقى، الضوء، الرائحة – من يساعد أيضًا في البيع داخل المتجر؟",
"vi": "Âm nhạc, ánh sáng, mùi hương – ai cũng đang „bán hàng“ trong cửa hàng?",
"uk": "Музика, світло, запах – хто ще продає в магазині?",
"es": "Música, luz, aroma – ¿quién más vende en la tienda?",
"pt": "Música, luz, cheiro – quem mais está a vender na loja?",
"tr": "Müzik, ışık, koku – mağazada aslında kim satışa yardım ediyor?",
"ru": "Музыка, свет, запах – кто ещё на самом деле продаёт в магазине?"
},
"LF4_M_3": {
"ar": "عند أي واجهة عرض تتوقف – ولماذا؟",
"vi": "Bạn dừng lại trước tủ kính trưng bày nào – và tại sao?",
"uk": "Біля якої вітрини ти зупиняєшся – і чому?",
"es": "¿Delante de qué escaparate te paras – y por qué?",
"pt": "Em que montra paras – e porquê?",
"tr": "Hangi vitrinin önünde durursun – neden?",
"ru": "У какой витрины вы останавливаетесь – и почему?"
},
"LF4_M_4": {
"ar": "لا يوجد بائع قريب – كيف تبيع البضاعة نفسها رغم ذلك؟",
"vi": "Không có người bán ở gần – làm sao hàng hóa vẫn tự bán được?",
"uk": "Поруч жодного продавця – як товар усе одно продає себе сам?",
"es": "No hay ningún vendedor cerca – ¿cómo se vende la mercancía sola?",
"pt": "Não há nenhum vendedor por perto – como é que a mercadoria se vende sozinha?",
"tr": "Ortalıkta satıcı yok – mal kendini yine de nasıl satıyor?",
"ru": "Вокруг ни одного продавца – как товар всё равно продаёт себя сам?"
},
"LF4_M_5": {
"ar": "لماذا تجد الحليب في السوبرماركت دائمًا تقريبًا في الخلف؟",
"vi": "Tại sao sữa trong siêu thị hầu như luôn nằm tận phía sau?",
"uk": "Чому молоко в супермаркеті майже завжди стоїть у самому кінці?",
"es": "¿Por qué la leche en el supermercado casi siempre está al fondo?",
"pt": "Porque é que o leite no supermercado está quase sempre lá ao fundo?",
"tr": "Süpermarkette süt neden neredeyse hep en arkada?",
"ru": "Почему молоко в супермаркете почти всегда стоит в самом конце?"
},
"LF4_M_6": {
"ar": "هل يمشي الزبائن في المتجر غالبًا إلى اليمين أم إلى اليسار؟",
"vi": "Trong cửa hàng, khách thường đi về bên phải hay bên trái?",
"uk": "Покупці в магазині частіше йдуть праворуч чи ліворуч?",
"es": "En la tienda, ¿los clientes van más hacia la derecha o hacia la izquierda?",
"pt": "Na loja, os clientes vão mais para a direita ou para a esquerda?"
},
"LF4_M_7": {
"ar": "لماذا توضع الشواية بجانب فحم الشواء – وليس عند الأثاث؟",
"vi": "Tại sao bếp nướng đặt cạnh than nướng – mà không đặt cạnh đồ nội thất?",
"uk": "Чому гриль стоїть поруч із вугіллям – а не біля меблів?",
"es": "¿Por qué la barbacoa está junto al carbón – y no junto a los muebles?",
"pt": "Porque é que o grelhador está ao lado do carvão – e não ao lado dos móveis?"
},
"LF4_M_8": {
"ar": "أي منتجات توضع على الرف بمستوى العين – ولماذا هي بالذات؟",
"vi": "Sản phẩm nào được đặt trên kệ ngang tầm mắt – và tại sao lại là chúng?",
"uk": "Які товари стоять на полиці на рівні очей – і чому саме вони?",
"es": "¿Qué productos están en la estantería a la altura de los ojos – y por qué justo esos?",
"pt": "Que produtos ficam na prateleira à altura dos olhos – e porquê esses?"
},
"LF4_M_9": {
"ar": "واسع أم عميق أم قليل – كم تريد من الاختيار في المتجر؟",
"vi": "Rộng, sâu hay ít – bạn muốn có bao nhiêu lựa chọn trong cửa hàng?",
"uk": "Широкий, глибокий чи малий – який вибір ти хочеш бачити в магазині?",
"es": "Amplio, profundo o escaso – ¿cuánta variedad quieres en la tienda?",
"pt": "Largo, profundo ou pouco – quanta escolha queres na loja?"
},
"LF4_M_10": {
"ar": "العبوة الصغيرة أرخص – لكن هل هي أوفر فعلًا؟",
"vi": "Gói nhỏ rẻ hơn – nhưng nó có thật sự kinh tế hơn không?",
"uk": "Маленька упаковка дешевша – але чи вона справді вигідніша?",
"es": "El paquete pequeño es más barato – ¿pero es realmente más económico?",
"pt": "A embalagem pequena é mais barata – mas é mesmo mais económica?"
},
"LF4_M_11": {
"ar": "ماذا يخبرك الباركود على العبوة؟",
"vi": "Mã vạch trên bao bì cho bạn biết điều gì?",
"uk": "Що тобі розповідає штрихкод на упаковці?",
"es": "¿Qué te dice el código de barras de un paquete?",
"pt": "O que te diz o código de barras numa embalagem?"
},
"LF5_Werbe-Check": {
"ar": "أي إعلان رأيت اليوم – وأي إعلان تتذكره؟",
"vi": "Hôm nay bạn đã thấy quảng cáo nào – và bạn còn nhớ cái nào?",
"uk": "Яку рекламу ти вже бачив сьогодні – і яку пам’ятаєш?",
"es": "¿Qué publicidad has visto hoy – y de cuál te acuerdas?",
"pt": "Que publicidade já viste hoje – e de qual te lembras?"
},
"LF5_M_1": {
"ar": "لماذا تنفق شركة مالًا كثيرًا على الإعلانات، مع أن الدخول مجاني؟",
"vi": "Tại sao một doanh nghiệp chi nhiều tiền cho quảng cáo, dù vào cửa miễn phí?",
"uk": "Чому підприємство витрачає багато грошей на рекламу, хоча вхід безкоштовний?",
"es": "¿Por qué una empresa gasta mucho dinero en publicidad, si la entrada es gratis?",
"pt": "Porque é que uma empresa gasta muito dinheiro em publicidade, se a entrada é grátis?"
},
"LF5_M_2": {
"ar": "أي إعلان يكذب – وكيف تعرف ذلك؟",
"vi": "Quảng cáo nào nói dối – và làm sao bạn nhận ra?",
"uk": "Яка реклама бреше – і як ти це помічаєш?",
"es": "¿Qué publicidad miente – y cómo lo notas?",
"pt": "Que publicidade mente – e como percebes isso?"
},
"LF5_M_3": {
"ar": "ملصق أم راديو أم إنستغرام – أين يصل إليك الإعلان بشكل أفضل؟",
"vi": "Áp phích, radio hay Instagram – quảng cáo đến với bạn tốt nhất ở đâu?",
"uk": "Плакат, радіо чи Instagram – де реклама найкраще до тебе доходить?",
"es": "Cartel, radio o Instagram – ¿dónde te llega mejor la publicidad?",
"pt": "Cartaz, rádio ou Instagram – onde é que a publicidade te chega melhor?"
},
"LF5_M_4": {
"ar": "معك 10000 يورو للإعلانات. على ماذا تنفقها؟",
"vi": "Bạn có 10.000 € cho quảng cáo. Bạn chi tiền vào việc gì?",
"uk": "У тебе є 10 000 € на рекламу. На що ти їх витратиш?",
"es": "Tienes 10.000 € para publicidad. ¿En qué los gastas?",
"pt": "Tens 10.000 € para publicidade. Em que gastas o dinheiro?"
},
"LF5_M_5": {
"ar": "هل كان الإعلان مفيدًا؟ كيف يمكن قياس ذلك؟",
"vi": "Quảng cáo có hiệu quả không? Có thể đo điều đó bằng cách nào?",
"uk": "Чи окупилася реклама? Як це можна виміряти?",
"es": "¿Valió la pena la publicidad? ¿Cómo se puede medir?",
"pt": "A publicidade valeu a pena? Como se pode medir isso?"
},
"LF5_M_6": {
"ar": "عينة مجانية، مسابقة، عرض خاص – لماذا تهدي المتاجر أشياء؟",
"vi": "Hàng dùng thử miễn phí, trò chơi trúng thưởng, khuyến mãi – tại sao cửa hàng tặng đồ?",
"uk": "Безкоштовна проба, розіграш, акція – чому магазини щось дарують?",
"es": "Muestra gratis, sorteo, oferta – ¿por qué las tiendas regalan cosas?",
"pt": "Amostra grátis, sorteio, promoção – porque é que as lojas oferecem coisas?"
},
"LF5_M_7": {
"ar": "كم بطاقة عملاء وتطبيقًا لديك – وماذا تعرف عنك؟",
"vi": "Bạn có bao nhiêu thẻ khách hàng và ứng dụng – và chúng biết gì về bạn?",
"uk": "Скільки в тебе карток покупця й застосунків – і що вони про тебе знають?",
"es": "¿Cuántas tarjetas de cliente y apps tienes – y qué saben de ti?",
"pt": "Quantos cartões de cliente e apps tens – e o que sabem sobre ti?"
},
"LF5_M_8": {
"ar": "„اليوم فقط! الفرصة الأخيرة!“ – هل يُسمح للإعلان أن يقول هذا ببساطة؟",
"vi": "„Chỉ hôm nay! Cơ hội cuối cùng!“ – Quảng cáo có được nói như vậy không?",
"uk": "„Тільки сьогодні! Останній шанс!“ – Чи можна рекламі просто так це казати?",
"es": "„¡Solo hoy! ¡Última oportunidad!“ – ¿Puede la publicidad decir eso sin más?",
"pt": "„Só hoje! Última oportunidade!“ – A publicidade pode dizer isto assim?"
},
"LF5_M_9": {
"ar": "أي تغليف ترميه فورًا في القمامة؟",
"vi": "Bao bì nào bạn vứt ngay vào thùng rác?",
"uk": "Яка упаковка в тебе одразу летить у смітник?",
"es": "¿Qué envase tiras enseguida a la basura?",
"pt": "Que embalagem vai logo para o teu lixo?"
},
"LF5_M_10": {
"ar": "„التوصيل فورًا وفي الوقت الذي أريده“ – لماذا هذا صعب جدًا على المتجر؟",
"vi": "„Giao ngay và đúng giờ tôi muốn“ – tại sao điều này rất khó với cửa hàng?",
"uk": "„Доставка одразу й у зручний для мене час“ – чому це так складно для магазину?",
"es": "„Entrega ya y a la hora que yo quiera“ – ¿por qué es tan difícil para una tienda?",
"pt": "„Entrega já e à hora que eu quero“ – porque é que isto é tão difícil para uma loja?"
},
"LF5_M_11": {
"ar": "ما الذي يجعل الفريق جيدًا جدًا – وما الذي يدمّره؟",
"vi": "Điều gì làm một nhóm làm việc thật tốt – và điều gì phá hỏng nó?",
"uk": "Що робить команду по-справжньому хорошою – а що її руйнує?",
"es": "¿Qué hace que un equipo funcione muy bien – y qué lo destruye?",
"pt": "O que torna uma equipa mesmo boa – e o que a estraga?"
},
"LF7_M_1": {
"ar": "السائق مستعجل: „وقّع بسرعة!“ – هل توقّع فورًا؟",
"vi": "Tài xế đang vội: „Ký nhanh đi!“ – Bạn có ký ngay không?",
"uk": "Водій поспішає: „Швидко підпишіть!“ – Ти підпишеш одразу?",
"es": "El conductor tiene prisa: „¡Firme rápido!“ – ¿Firmas enseguida?",
"pt": "O motorista está com pressa: „Assine depressa!“ – Assinas logo?"
},
"LF7_M_2": {
"ar": "الطلب: 120 قطعة. التسليم: 102 قطعة. من يلاحظ الخطأ في الأرقام؟",
"vi": "Đặt hàng: 120 cái. Giao: 102 cái. Ai phát hiện ra lỗi đảo số?",
"uk": "Замовлено: 120 штук. Доставлено: 102 штуки. Хто помітить переставлені цифри?",
"es": "Pedido: 120 unidades. Entregado: 102 unidades. ¿Quién nota los números cambiados?",
"pt": "Encomendado: 120 peças. Entregue: 102 peças. Quem nota os números trocados?"
},
"LF7_M_3": {
"ar": "البضاعة مكسورة. كم لديك من الوقت لتقديم شكوى؟",
"vi": "Hàng bị hỏng. Bạn có bao nhiêu thời gian để khiếu nại?",
"uk": "Товар пошкоджений. Скільки часу в тебе є, щоб поскаржитися?",
"es": "La mercancía está rota. ¿Cuánto tiempo tienes para reclamar?",
"pt": "A mercadoria está estragada. Quanto tempo tens para reclamar?"
},
"LF7_M_5": {
"ar": "كان يجب أن تصل البضاعة يوم الإثنين – اليوم جمعة. ماذا يمكنك أن تفعل الآن؟",
"vi": "Hàng đáng lẽ đến vào thứ Hai – hôm nay đã là thứ Sáu. Bây giờ bạn có thể làm gì?",
"uk": "Товар мав прийти в понеділок – а вже п’ятниця. Що ти можеш зробити зараз?",
"es": "La mercancía tenía que llegar el lunes – ya es viernes. ¿Qué puedes hacer ahora?",
"pt": "A mercadoria devia chegar na segunda – já é sexta. O que podes fazer agora?"
},
"LF7_M_6": {
"ar": "ما الأخطاء الموجودة في هذا المستودع؟",
"vi": "Trong kho này có những gì sai?",
"uk": "Що на цьому складі зроблено неправильно?",
"es": "¿Qué está mal en este almacén?",
"pt": "O que está mal neste armazém?"
},
"LF7_M_7": {
"ar": "لبن منسي في المستودع – من يلاحظ أولًا وكم يكلّف ذلك؟",
"vi": "Sữa chua bị bỏ quên trong kho – ai phát hiện trước và việc đó tốn bao nhiêu?",
"uk": "Йогурт забули на складі – хто помітить першим і скільки це коштує?",
"es": "Yogur olvidado en el almacén – ¿quién lo nota primero y cuánto cuesta?",
"pt": "Iogurte esquecido no armazém – quem nota primeiro e quanto custa isso?"
},
"LF7_M_8": {
"ar": "أي لافتة تحذير في المستودع تعرفها – وماذا تعني؟",
"vi": "Bạn biết biển cảnh báo nào trong kho – và nó có nghĩa gì?",
"uk": "Який попереджувальний знак на складі ти знаєш – і що він означає?",
"es": "¿Qué señal de advertencia del almacén conoces – y qué significa?",
"pt": "Que sinal de aviso do armazém conheces – e o que significa?"
},
"LF7_M_9": {
"ar": "متى يجب أن يطلب المستودع بضاعة جديدة، حتى لا ينقص شيء أبدًا؟",
"vi": "Khi nào kho phải đặt hàng mới để không bao giờ thiếu hàng?",
"uk": "Коли склад має робити нове замовлення, щоб нічого ніколи не бракувало?",
"es": "¿Cuándo tiene que pedir el almacén para que nunca falte nada?",
"pt": "Quando é que o armazém tem de encomendar para nunca faltar nada?"
},
"LF7_M_10": {
"ar": "في بداية الشهر المستودع ممتلئ، وفي النهاية فارغ. كم يوجد فيه في المتوسط؟",
"vi": "Đầu tháng kho đầy, cuối tháng kho trống. Trung bình trong kho có bao nhiêu?",
"uk": "На початку місяця склад повний, наприкінці – порожній. Скільки там у середньому?",
"es": "A principio de mes el almacén está lleno, al final vacío. ¿Cuánto hay de media?",
"pt": "No início do mês o armazém está cheio, no fim vazio. Quanto há lá em média?"
},
"LF7_M_11": {
"ar": "الخبز أم معطف الشتاء – ما الذي يبقى مدة أطول في المستودع؟",
"vi": "Bánh mì hay áo khoác mùa đông – thứ nào nằm trong kho lâu hơn?",
"uk": "Хліб чи зимове пальто – що довше лежить на складі?",
"es": "Pan o abrigo de invierno – ¿qué se queda más tiempo en el almacén?",
"pt": "Pão ou casaco de inverno – o que fica mais tempo no armazém?"
},
"LF7_M_12": {
"ar": "البضاعة في المستودع تكلّف مالًا. لماذا – إنها موضوعة هناك فقط؟",
"vi": "Hàng trong kho tốn tiền. Tại sao – nó chỉ nằm đó thôi mà?",
"uk": "Товар на складі коштує гроші. Чому – він же просто лежить?",
"es": "La mercancía en el almacén cuesta dinero. ¿Por qué – si solo está ahí?",
"pt": "A mercadoria no armazém custa dinheiro. Porquê – se só está lá parada?"
},
"LF7_M_13": {
"ar": "في الحاسوب 50 حقيبة ظهر، وعلى الرف 43 فقط. أين الباقي؟",
"vi": "Máy tính ghi 50 ba lô, trên kệ chỉ có 43. Số còn lại ở đâu?",
"uk": "У комп’ютері 50 рюкзаків, а на полиці лише 43. Де інші?",
"es": "En el ordenador hay 50 mochilas, en la estantería solo 43. ¿Dónde están las demás?",
"pt": "No computador há 50 mochilas, na prateleira só 43. Onde estão as outras?"
},
"LF7_M_14": {
"ar": "هل أنت مستعد للامتحان؟ ماذا تعرف الآن – وماذا لا تعرف بعد؟",
"vi": "Bạn đã sẵn sàng cho kỳ thi chưa? Bạn đã biết gì – và chưa biết gì?",
"uk": "Ти готовий до іспиту? Що ти вже вмієш – а що ще ні?",
"es": "¿Estás listo para el examen? ¿Qué sabes ya – y qué todavía no?",
"pt": "Estás pronto para o exame? O que já sabes – e o que ainda não?"
},
"LF8_M_2": {
"ar": "312 زوجًا من الجوارب اختفت. من أو ما السبب؟",
"vi": "312 đôi tất đã biến mất. Ai hoặc cái gì đứng sau chuyện này?",
"uk": "Зникли 312 пар шкарпеток. Хто або що за цим стоїть?",
"es": "Han desaparecido 312 pares de calcetines. ¿Quién o qué está detrás?",
"pt": "Desapareceram 312 pares de meias. Quem ou o quê está por trás disto?"
},
"LF8_M_3": {
"ar": "كم تساوي قيمة متجر كامل؟ خمّن!",
"vi": "Cả một cửa hàng thật ra đáng giá bao nhiêu? Đoán thử xem!",
"uk": "Скільки взагалі коштує цілий магазин? Вгадай!",
"es": "¿Cuánto vale en realidad una tienda entera? ¡Adivina!",
"pt": "Quanto vale afinal uma loja inteira? Adivinha!"
},
"LF8_M_4": {
"ar": "بيعنا كثيرًا – لكن هل كانت السنة مربحة فعلًا؟",
"vi": "Bán được nhiều – nhưng năm nay có thật sự có lời không?",
"uk": "Продали багато – але чи справді рік був вигідним?",
"es": "Se vendió mucho – ¿pero de verdad valió la pena el año?",
"pt": "Vendemos muito – mas o ano compensou mesmo?"
},
"LF9": {
"ar": "سترة سعرها 49,99 يورو. كم يأخذ المتجر من هذا المبلغ؟",
"vi": "Một chiếc áo khoác giá 49,99 €. Cửa hàng thật sự nhận được bao nhiêu?",
"uk": "Куртка коштує 49,99 €. Скільки з цього насправді отримує магазин?",
"es": "Una chaqueta cuesta 49,99 €. ¿Cuánto se queda en realidad la tienda?",
"pt": "Um casaco custa 49,99 €. Quanto disso fica realmente para a loja?"
},
"WPF-Grafiken_M_1": {
"ar": "كم تفهم من رسم بياني في 5 ثوانٍ فقط؟",
"vi": "Bạn hiểu được bao nhiêu từ một biểu đồ chỉ trong 5 giây?",
"uk": "Скільки ти зрозумієш із графіка лише за 5 секунд?",
"es": "¿Cuánto entiendes de un gráfico en solo 5 segundos?",
"pt": "Quanto percebes de um gráfico em só 5 segundos?"
},
"WPF-Grafiken_M_2": {
"ar": "من يحصل على أكبر قطعة من الكعكة؟",
"vi": "Ai nhận được miếng bánh lớn nhất?",
"uk": "Хто отримує найбільший шматок пирога?",
"es": "¿Quién se lleva el trozo más grande del pastel?",
"pt": "Quem fica com a maior fatia do bolo?"
},
"WPF-Grafiken_M_3": {
"ar": "بعنا أكثر من السنة الماضية – هل هذا دائمًا سبب للاحتفال؟",
"vi": "Bán được nhiều hơn năm ngoái – lúc nào cũng là lý do để ăn mừng sao?",
"uk": "Продали більше, ніж торік – це завжди привід святкувати?",
"es": "Hemos vendido más que el año pasado – ¿siempre es motivo para celebrar?",
"pt": "Vendemos mais do que no ano passado – é sempre motivo para festejar?"
},
"WPF-Grafiken_M_4": {
"ar": "كيف تجد الرقم الصحيح بسرعة في جدول ضخم؟",
"vi": "Làm sao tìm nhanh con số đúng trong một bảng rất lớn?",
"uk": "Як швидко знайти потрібне число у величезній таблиці?",
"es": "¿Cómo encuentras rápido el número correcto en una tabla enorme?",
"pt": "Como encontras depressa o número certo numa tabela enorme?"
},
"WPF-Grafiken_M_5": {
"ar": "الرسوم البيانية قد تكذب. كيف تكتشف الحيلة؟",
"vi": "Biểu đồ có thể nói dối. Làm sao bạn nhận ra mánh khóe?",
"uk": "Графіки можуть брехати. Як розпізнати хитрість?",
"es": "Los gráficos pueden mentir. ¿Cómo descubres el truco?",
"pt": "Os gráficos podem mentir. Como descobres o truque?"
},
"WPF-Grafiken_M_6": {
"ar": "المال مقابل البضاعة – من يعطي ماذا لمن في الاقتصاد؟",
"vi": "Tiền đổi lấy hàng – trong nền kinh tế ai đưa gì cho ai?",
"uk": "Гроші в обмін на товар – хто кому що дає в економіці?",
"es": "Dinero a cambio de mercancía – ¿quién da qué a quién en la economía?",
"pt": "Dinheiro em troca de mercadoria – quem dá o quê a quem na economia?"
},
"WiSo1_M_2": {
"ar": "عقد التدريب المهني أمامك. هل ستوقّع فورًا؟",
"vi": "Hợp đồng học nghề nằm trước mặt bạn. Bạn có ký ngay không?",
"uk": "Перед тобою твій договір про навчання. Ти підпишеш одразу?",
"es": "Tienes delante tu contrato de formación. ¿Lo firmarías enseguida?",
"pt": "O teu contrato de formação está à tua frente. Assinavas logo?"
},
"WiSo1_M_5": {
"ar": "بائع، مدير فرع، مدير؟ إلى أي مدى يمكنك أن تصل بتدريبك؟",
"vi": "Nhân viên bán hàng, quản lý chi nhánh, giám đốc? Với nghề này bạn có thể tiến xa đến đâu?",
"uk": "Продавець, керівник філії, директор? Як далеко ти можеш зайти зі своєю професією?",
"es": "¿Vendedor, jefe de tienda, director? ¿Hasta dónde puedes llegar con tu formación?",
"pt": "Vendedor, gerente de loja, diretor? Até onde podes chegar com a tua formação?"
},
"WiSo1_M_6": {
"ar": "عيد الميلاد في المتجر: هل يحق للمدير أن يقول إنك يجب أن تبقى أطول كل يوم؟",
"vi": "Giáng sinh ở cửa hàng: Sếp có được bảo bạn phải ở lại lâu hơn mỗi ngày không?",
"uk": "Різдво в магазині: чи може шеф сказати, що ти мусиш щодня залишатися довше?",
"es": "Navidad en la tienda: ¿puede el jefe decir que tienes que quedarte más tiempo cada día?",
"pt": "Natal na loja: o chefe pode dizer que tens de ficar mais tempo todos os dias?"
},
"WiSo1_M_7": {
"ar": "„المتدربون يجب أن يعملوا ساعات إضافية.“ – خرافة أم حق؟",
"vi": "„Học viên học nghề phải làm thêm giờ.“ – Lời đồn hay quyền?",
"uk": "„Учні мусять працювати понаднормово.“ – Міф чи право?",
"es": "„Los aprendices tienen que hacer horas extra.“ – ¿Mito o derecho?",
"pt": "„Os aprendizes têm de fazer horas extra.“ – Mito ou direito?"
},
"WiSo1_M_8": {
"ar": "كم يحق لك من الإجازة والمال أثناء التدريب؟",
"vi": "Trong thời gian học nghề bạn được bao nhiêu ngày nghỉ phép và bao nhiêu tiền?",
"uk": "Скільки відпустки й грошей тобі належить під час навчання?",
"es": "¿Cuántas vacaciones y cuánto dinero te corresponden en la formación?",
"pt": "Quantas férias e quanto dinheiro tens direito na formação?"
},
"WiSo1_M_9": {
"ar": "إضراب تحذيري يوم الخميس – هل يحق لك كمتدرب أن تشارك؟",
"vi": "Đình công cảnh báo vào thứ Năm – là học viên, bạn có được tham gia không?",
"uk": "Попереджувальний страйк у четвер – чи можна тобі як учню страйкувати?",
"es": "Huelga de advertencia el jueves – ¿puedes hacer huelga como aprendiz?",
"pt": "Greve de aviso na quinta-feira – como aprendiz, podes fazer greve?"
},
"WiSo1_M_10": {
"ar": "من له رأي في الشركة عندما يخطط المدير لشيء جديد؟",
"vi": "Ai được góp ý trong công ty khi sếp dự định điều gì mới?",
"uk": "Хто має право голосу у фірмі, коли шеф планує щось нове?",
"es": "¿Quién opina en la empresa cuando el jefe planea algo nuevo?",
"pt": "Quem tem voz na empresa quando o chefe planeia algo novo?"
},
"WiSo1_M_11": {
"ar": "من يدافع عن المتدربين في شركتك؟",
"vi": "Ai đứng ra bảo vệ học viên học nghề trong công ty bạn?",
"uk": "Хто у твоїй фірмі захищає учнів?",
"es": "¿Quién defiende a los aprendices en tu empresa?",
"pt": "Quem defende os aprendizes na tua empresa?"
},
"WiSo1_M_12": {
"ar": "انتُهك حقك – إلى أين تذهب الآن؟",
"vi": "Quyền của bạn bị vi phạm – bây giờ bạn đi đâu?",
"uk": "Твоє право порушили – куди ти тепер підеш?",
"es": "Han violado tu derecho – ¿a dónde vas ahora?",
"pt": "O teu direito foi violado – para onde vais agora?"
},
"WiSo2_M_1": {
"ar": "تمرض، أو يحدث لك حادث، أو تكبر في السن – من يدفع كل هذا؟",
"vi": "Bạn bị ốm, bị tai nạn, về già – ai trả tiền cho tất cả những điều này?",
"uk": "Ти захворів, потрапив в аварію, постарів – хто за все це платить?",
"es": "Te enfermas, tienes un accidente, te haces mayor – ¿quién paga todo eso?",
"pt": "Ficas doente, tens um acidente, ficas velho – quem paga tudo isto?"
},
"WiSo2_M_2": {
"ar": "مريض يوم الإثنين – ماذا يجب أن تفعل الآن فورًا؟",
"vi": "Bị ốm vào thứ Hai – bây giờ bạn phải làm gì ngay?",
"uk": "Захворів у понеділок – що ти мусиш зробити одразу?",
"es": "Enfermo el lunes – ¿qué tienes que hacer enseguida?",
"pt": "Doente na segunda-feira – o que tens de fazer logo?"
},
"WiSo2_M_3": {
"ar": "من يدفع معاشك التقاعدي – أنت بنفسك أم شخص آخر؟",
"vi": "Ai trả lương hưu cho bạn – chính bạn hay người khác?",
"uk": "Хто платить твою пенсію – ти сам чи хтось інший?",
"es": "¿Quién paga tu pensión – tú mismo u otra persona?",
"pt": "Quem paga a tua reforma – tu próprio ou outra pessoa?"
},
"WiSo2_M_4": {
"ar": "هل من العدل أن يدفع الجميع نفس المبلغ لصندوق التأمين الصحي؟",
"vi": "Mọi người đều phải đóng bảo hiểm y tế như nhau – điều đó có công bằng không?",
"uk": "Чи справедливо, що всі мусять платити до лікарняної каси однаково?",
"es": "¿Es justo que todos tengan que pagar lo mismo al seguro médico?",
"pt": "É justo que todos tenham de pagar o mesmo ao seguro de saúde?"
},
"WiSo2_M_5": {
"ar": "سقطت عن الدراجة في الطريق إلى العمل – هل هذا حادث عمل؟",
"vi": "Bị ngã xe đạp trên đường đi làm – đó có phải là tai nạn lao động không?",
"uk": "Упав з велосипеда дорогою на роботу – це нещасний випадок на роботі?",
"es": "Te caes de la bici de camino al trabajo – ¿es un accidente laboral?",
"pt": "Caíste da bicicleta a caminho do trabalho – é um acidente de trabalho?"
},
"WiSo2_M_6": {
"ar": "1000 يورو إجمالي – كم يصل في النهاية إلى حسابك؟",
"vi": "Lương gộp 1.000 € – cuối cùng bao nhiêu tiền vào tài khoản của bạn?",
"uk": "1 000 € брутто – скільки зрештою прийде на твій рахунок?",
"es": "1.000 € brutos – ¿cuánto llega al final a tu cuenta?",
"pt": "1.000 € brutos – quanto chega no fim à tua conta?"
},
"WiSo2_M_7": {
"ar": "في مقابلة العمل: „هل أنتِ حامل؟“ – هل يحق له أن يسأل هذا؟",
"vi": "Trong buổi phỏng vấn: „Chị có đang mang thai không?“ – Người ta có được hỏi vậy không?",
"uk": "На співбесіді: „Ви вагітні?“ – Чи можна таке питати?",
"es": "En la entrevista de trabajo: „¿Está usted embarazada?“ – ¿Puede preguntar eso?",
"pt": "Na entrevista de emprego: „Está grávida?“ – Ele pode perguntar isso?"
},
"WiSo2_M_8": {
"ar": "„كانت تبذل جهدها دائمًا.“ – هل هذه شهادة عمل جيدة أم سيئة؟",
"vi": "„Cô ấy luôn cố gắng.“ – Đó là giấy chứng nhận làm việc tốt hay xấu?",
"uk": "„Вона завжди намагалася.“ – Це добра чи погана характеристика з роботи?",
"es": "„Siempre se esforzó.“ – ¿Es un buen o un mal certificado de trabajo?",
"pt": "„Ela esforçou-se sempre.“ – É um bom ou um mau certificado de trabalho?"
},
"WiSo2_M_9": {
"ar": "الفصل من العمل عبر واتساب – هل هو صالح؟",
"vi": "Bị cho nghỉ việc qua WhatsApp – có hiệu lực không?",
"uk": "Звільнення через WhatsApp – воно дійсне?",
"es": "Despido por WhatsApp – ¿es válido?",
"pt": "Despedimento por WhatsApp – é válido?"
},
"WiSo2_M_10": {
"ar": "10 وظائف في المستودع – من يحصل على الوظيفة ولماذا؟",
"vi": "10 vị trí trong kho – ai được nhận việc và tại sao?",
"uk": "10 вакансій на складі – хто отримає роботу і чому?",
"es": "10 puestos en el almacén – ¿quién consigue el trabajo y por qué?",
"pt": "10 vagas no armazém – quem fica com o emprego e porquê?"
},
"WiSo2_M_11": {
"ar": "الإثنين نوبة مسائية، الثلاثاء نوبة صباحية – هل جدول العمل هذا مسموح؟",
"vi": "Thứ Hai ca chiều, thứ Ba ca sáng – lịch làm việc này có được phép không?",
"uk": "У понеділок пізня зміна, у вівторок рання – чи дозволений такий графік?",
"es": "Lunes turno de tarde, martes turno de mañana – ¿está permitido este horario?",
"pt": "Segunda turno da tarde, terça turno da manhã – este horário é permitido?"
},
"Fachlager_Prozent_T01": {"ar": "الرف العالي ممتلئ بنسبة 75 %. هل هو شبه فارغ أم نصف ممتلئ أم شبه ممتلئ؟", "vi": "Kệ cao đã đầy 75 %. Gần trống, đầy một nửa hay gần đầy?", "uk": "Висотний стелаж заповнений на 75 %. Майже порожній, наполовину чи майже повний?", "es": "La estantería alta está llena al 75 %. ¿Casi vacía, a la mitad o casi llena?", "pt": "A estante alta está a 75 % cheia. Quase vazia, meio cheia ou quase cheia?"},
"Fachlager_Prozent_T02": {"ar": "يبلغ حجم المستودع 2400 م². 35 % منها مساحة رفوف. هل هذا أكثر أم أقل من 1000 م²؟", "vi": "Kho rộng 2.400 m². 35 % là diện tích kệ. Nhiều hơn hay ít hơn 1.000 m²?", "uk": "Склад має 2 400 м². 35 % – площа стелажів. Це більше чи менше за 1 000 м²?", "es": "El almacén tiene 2.400 m². El 35 % es superficie de estanterías. ¿Más o menos de 1.000 m²?", "pt": "O armazém tem 2.400 m². 35 % é área de prateleiras. É mais ou menos de 1.000 m²?"},
"Fachlager_Prozent_T03": {"ar": "48 من أصل 640 بندًا تم تعبئتها بشكل خاطئ. هل هذا كثير أم قليل؟", "vi": "48 trong 640 mặt hàng bị đóng gói sai. Nhiều hay ít?", "uk": "48 із 640 позицій упаковано неправильно. Це багато чи мало?", "es": "48 de 640 posiciones están mal embaladas. ¿Es mucho o poco?", "pt": "48 de 640 posições estão mal embaladas. É muito ou pouco?"},
"Fachlager_Prozent_T04": {"ar": "18 منصة نقالة تالفة، وهذا يمثل 6 % من كل المنصات. كم منصة في المستودع؟", "vi": "18 pallet bị hỏng, chiếm 6 % tổng số pallet. Kho có bao nhiêu pallet?", "uk": "18 палет пошкоджені – це 6 % усіх палет. Скільки палет на складі?", "es": "18 palés están dañados: es el 6 % de todos. ¿Cuántos palés tiene el almacén?", "pt": "18 paletes estão danificadas: é 6 % de todas. Quantas paletes tem o armazém?"},
"Fachlager_Prozent_T05": {"ar": "ثلاث مسائل، وفي كل مرة رقم ناقص: ما المطلوب – الكل أم الجزء أم النسبة المئوية؟", "vi": "Ba bài toán, mỗi lần thiếu một số: cần tìm gì – cả khối, phần hay phần trăm?", "uk": "Три задачі, щоразу бракує одного числа: що шукаємо – ціле, частину чи відсоток?", "es": "Tres problemas, siempre falta un número: ¿qué se busca: el total, la parte o el porcentaje?", "pt": "Três problemas, falta sempre um número: o que se procura – o todo, a parte ou a percentagem?"},
"Fachlager_Prozent_T06": {"ar": "يبلغ سعر الرافعة الشوكية 10000 € صافيًا. كم تدفع مع ضريبة القيمة المضافة 19 %؟", "vi": "Xe nâng giá 10.000 € chưa thuế. Bạn trả bao nhiêu khi có 19 % thuế?", "uk": "Навантажувач коштує 10 000 € нетто. Скільки ти заплатиш із 19 % ПДВ?", "es": "La carretilla cuesta 10.000 € neto. ¿Cuánto pagas con el 19 % de IVA?", "pt": "O empilhador custa 10.000 € líquido. Quanto pagas com 19 % de IVA?"},
"Fachlager_Prozent_T07": {"ar": "يرتفع السعر بنسبة 20 % ثم ينخفض بنسبة 20 %. هل يعود إلى ما كان عليه؟", "vi": "Giá tăng 20 %, rồi giảm 20 %. Có về lại như ban đầu không?", "uk": "Ціна зростає на 20 %, потім падає на 20 %. Чи вона знову така, як спочатку?", "es": "El precio sube un 20 % y luego baja un 20 %. ¿Vuelve a ser como al principio?", "pt": "O preço sobe 20 % e depois desce 20 %. Volta a ser como no início?"},
"Fachlager_Prozent_T08": {"ar": "أنتم تديرون المستودع. كيف تعرفون أن العمل جيد دون عدّ كل منصة؟", "vi": "Bạn quản lý kho. Làm sao biết kho chạy tốt mà không đếm từng pallet?", "uk": "Ви керуєте складом. Як побачити, що все добре, не рахуючи кожну палету?", "es": "Diriges el almacén. ¿Cómo ves que va bien sin contar cada palé?", "pt": "Diriges o armazém. Como vês que corre bem sem contar cada palete?"},
"Fachlager_Prozent_T09": {"ar": "أي مسألة نسبة مئوية لا تزال الأصعب عليك: الجزء أم الكل أم النسبة أم السعر أم التغيّر؟", "vi": "Dạng bài phần trăm nào còn khó nhất với bạn: phần, cả khối, tỷ lệ, giá hay sự thay đổi?", "uk": "Яка задача на відсотки для тебе найважча: частина, ціле, відсоток, ціна чи зміна?", "es": "¿Qué problema de porcentajes te cuesta más: parte, total, porcentaje, precio o variación?", "pt": "Qual problema de percentagens é o mais difícil para ti: parte, todo, percentagem, preço ou variação?"},
"Fachlager_Prozent_T10": {"ar": "تقترض الشركة 20000 € لشراء رافعة. كم تكلف الفائدة سنويًا بنسبة 6 %؟", "vi": "Công ty vay 20.000 € mua xe nâng. Lãi 6 % một năm là bao nhiêu?", "uk": "Фірма позичає 20 000 € на навантажувач. Скільки коштують відсотки за рік при 6 %?", "es": "La empresa pide prestados 20.000 € para una carretilla. ¿Cuánto cuestan los intereses al año al 6 %?", "pt": "A empresa pede emprestado 20.000 € para um empilhador. Quanto custam os juros por ano a 6 %?"}
}[E[f]]||{};
    var EN=/^Englisch/.test(E[f]);
    var NAMEN={de:"Deutsch",ar:"العربية",vi:"Tiếng Việt",uk:"Українська",es:"Español",pt:"Português"};
    var LAB={de:EN?"Warm-up question":"Einstiegsfrage",ar:"سؤال البداية",vi:"Câu hỏi khởi động",uk:"Питання для початку",es:"Pregunta de inicio",pt:"Pergunta de partida"};
    var ERK=[["de",/^(deutsch|german|de)$/i],["ar",/^(العربية|عربي|arabic|ar|arabisch)$/i],["vi",/^(tiếng việt|vietnamese|vi|vietnamesisch)$/i],["uk",/^(українська|ukrainian|uk|ukrainisch)$/i],["es",/^(español|spanish|es|spanisch)$/i],["pt",/^(português|portuguese|pt|portugiesisch)$/i],["x",/^(türkçe|русский|ትግርኛ|tigrinya|english|en|tr|ru|ti)$/i]];
    /* Türkisch und Russisch nur dort, wo die Einstiegsfrage dafür übersetzt ist */
    var ZUSATZ=[["tr","Türkçe","Başlangıç sorusu",/^(türkçe|turkish|tr|türkisch)$/i,/türkçe|türkisch|turkish/i],["ru","Русский","Вопрос для начала",/^(русский|russian|ru|russisch)$/i,/русский|russisch|russian/i]].filter(function(z){return T[z[0]];});
    ZUSATZ.forEach(function(z){NAMEN[z[0]]=z[1];LAB[z[0]]=z[2];ERK.unshift([z[0],z[3]]);});
    var LK="etb:lang",ZK="etb:zu:"+f,L="de",zu=false;
    try{L=sessionStorage.getItem(LK)||"de";zu=sessionStorage.getItem(ZK)==="1";}catch(e){}
    var st=document.createElement("style");
    st.textContent="#etbH{all:initial;display:block;box-sizing:border-box;margin:8px auto;max-width:720px;width:calc(100% - 16px);padding:10px 12px 10px 14px;border-radius:12px;background:#fff7dc;border:2px solid #ffd36b;color:#13275a;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;position:relative;z-index:5}"+
     "#etbH *{box-sizing:border-box;font-family:inherit}"+
     "#etbH .k{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#8a6200}"+
     "#etbH .k span{flex:1}"+
     "#etbH .x{border:0;background:#13275a;color:#fff;border-radius:999px;min-width:30px;height:30px;font-size:15px;cursor:pointer;padding:0 10px}"+
     "#etbH .q{margin:6px 0 0;font-size:19px;line-height:1.35;font-weight:700}"+
     "#etbH .o{margin:6px 0 0;font-size:14px;line-height:1.35;color:#555}"+
     "#etbH .o.ue{margin:4px 0 0;font-size:17px;line-height:1.35;font-weight:500;color:#8a2c8f;font-family:Georgia,'Noto Naskh Arabic','Noto Serif',serif;text-align:start}"+
     "#etbH .s{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}"+
     "#etbH .s button{border:1px solid #c9b46b;background:#fff;color:#13275a;border-radius:999px;padding:4px 10px;font-size:13px;cursor:pointer}"+
     "#etbH .s button.on{background:#13275a;color:#fff;border-color:#13275a}"+
     "#etbH.zu .q,#etbH.zu .o,#etbH.zu .s{display:none}"+
     "@media(prefers-color-scheme:dark){#etbH{background:#2b2410;color:#fff2c4;border-color:#8a6200}#etbH .o{color:#cbbf95}#etbH .o.ue{color:#e3a6ff}#etbH .s button{background:#1c1a12;color:#fff2c4}}";
    var box=document.createElement("div");box.id="etbH";box.lang="de";
    function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
    function zeichne(){
      box.innerHTML="";box.className=zu?"zu":"";
      var k=mk("div","k");var lab=mk("span",null,"💬 "+LAB.de+(L!=="de"&&LAB[L]?" · "+LAB[L]:""));lab.dir="ltr";
      var x=mk("button","x",zu?"▾":"×");x.type="button";x.setAttribute("aria-label",zu?"Frage zeigen":"Frage einklappen");
      x.onclick=function(){zu=!zu;try{sessionStorage.setItem(ZK,zu?"1":"0");}catch(e){}zeichne();};
      k.appendChild(lab);k.appendChild(x);box.appendChild(k);
      var tr=L!=="de"&&T[L];
      var q=mk("p","q",d.q);q.lang=EN?"en":"de";q.dir="ltr";box.appendChild(q);
      if(tr){var o=mk("p","o ue",tr);o.lang=L;o.dir="auto";box.appendChild(o);}
      var s=mk("div","s");
      ["de","ar","vi","uk","es","pt"].concat(ZUSATZ.map(function(z){return z[0];})).forEach(function(c){var b=mk("button",c===L?"on":"",c==="de"&&EN?"English":NAMEN[c]);b.type="button";b.lang=c;b.setAttribute("data-etb","1");b.onclick=function(){setze(c);};s.appendChild(b);});
      box.appendChild(s);
    }
    function setze(c){if(!c||c===L)return;L=c;try{sessionStorage.setItem(LK,L);}catch(e){}zeichne();}
    function aus(c){c=String(c||"").trim().toLowerCase().split(/[-_]/)[0];for(var i=0;i<ERK.length;i++){if(ERK[i][0]===c||ERK[i][1].test(c))return ERK[i][0]==="x"?"de":ERK[i][0];}return null;}
    var SUB=[["de",/deutsch|german/i],["ar",/العربية|عربي|arabisch|arabic/i],["vi",/tiếng việt|vietnamesisch|vietnamese/i],["uk",/українська|ukrainisch|ukrainian/i],["es",/español|spanisch|spanish/i],["pt",/português|portugiesisch|portuguese/i],["x",/türkçe|русский|ትግርኛ|tigrinya|türkisch|russisch|english|englisch/i]];
    ZUSATZ.forEach(function(z){SUB.unshift([z[0],z[4]]);});
    function ausText(t){t=String(t||"").trim();if(!t||t.length>48)return null;var hit=null;for(var i=0;i<SUB.length;i++)if(SUB[i][1].test(t)){if(hit&&hit!==SUB[i][0])return null;hit=SUB[i][0];}return hit==="x"?"de":hit;}
    /* Sprachwahl im Spiel mitbekommen: Klick auf einen Sprachknopf, Auswahlliste, oder <html lang> */
    document.addEventListener("click",function(ev){
      var el=ev.target&&ev.target.closest?ev.target.closest("button,a,[role=button],[role=option],label,li,option"):null;
      if(!el||el.getAttribute("data-etb"))return;
      var c=null;var la=el.getAttribute("lang");if(la)c=aus(la);
      if(!c)c=ausText(el.textContent);
      if(!c){var v=el.getAttribute("data-lang")||el.getAttribute("data-l")||el.value;if(v)c=aus(v);}
      if(c)setze(c);
    },true);
    document.addEventListener("change",function(ev){var t=ev.target;if(!t||t.tagName!=="SELECT")return;var c=aus(t.value);if(!c&&t.selectedOptions&&t.selectedOptions[0])c=ausText(t.selectedOptions[0].textContent);if(c)setze(c);},true);
    var root=document.documentElement;
    function vonHtml(){var c=aus(root.getAttribute("lang"));if(c&&(c!=="de"||L!=="de"))setze(c);}
    function vonTr(){var v=root.getAttribute("data-trlang");if(v!=null){var c=v?aus(v):"de";if(c)setze(c);}}
    try{new MutationObserver(function(m){m.forEach(function(r){if(r.attributeName==="data-trlang")vonTr();else vonHtml();});}).observe(root,{attributes:true,attributeFilter:["lang","data-trlang"]});}catch(e){}
    function rein(){
      if(!document.body)return;
      if(!document.getElementById("etbH-css"))
        {st.id="etbH-css";document.head.appendChild(st);}
      if(box.parentNode!==document.body||document.body.firstChild!==box)document.body.insertBefore(box,document.body.firstChild);
    }
    zeichne();
    var start=function(){rein();vonHtml();try{new MutationObserver(function(){if(!document.getElementById("etbH"))rein();}).observe(document.body,{childList:true});}catch(e){}};
    if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
  }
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
