from _h import V
v = V("Karriereleiter.html", "WiSo2_M1-6_Sozialversicherungs-Lauf.html")
v.rep("<title>Karriereleiter Azubi (Brettspiel)</title>", "<title>Sozialversicherungs-Lauf – WiSo Soziale Sicherung</title>")
v.rep("NSP.kopf('🪜 Karriereleiter Azubi','WiSo · Berufsbildung · Arbeitsrecht');", "NSP.kopf('🏥 Sozialversicherungs-Lauf','WiSo · Soziale Sicherung · Lohnabrechnung');")
JS = r"""BRETT.init({
 titel:'🏥 Sozialversicherungs-Lauf',intro:'Von der ersten Lohnabrechnung bis zur Rente: Sammelt Punkte mit eurem Wissen über die fünf Zweige der Sozialversicherung!',einheit:'P.',
 langLaenge:[24,40],
 zonen:[{ab:0,name:'🧾 Erste Gehaltsabrechnung',farbe:'#fde68a'},{ab:.34,name:'🏥 Absicherung im Alltag',farbe:'#bfdbfe'},{ab:.67,name:'👴 Rente & Vorsorge',farbe:'#bbf7d0'}],
 kat:{z:{ic:'🧩',n:'Fünf Zweige'},b:{ic:'💶',n:'Beiträge'},l:{ic:'🧾',n:'Lohnabrechnung'},f:{ic:'🚑',n:'Leistungen im Fall'}},
 regeln:['Jedes Team hat eine Figur. Wer dran ist, würfelt 🎲 und zieht so viele Felder vor.','Landet ihr auf einem Fragefeld, gibt es eine Frage mit Antworten. <b>Richtig: +2 Punkte und ein Feld extra.</b> Falsch: keine Punkte – die richtige Antwort wird erklärt.','⚡ Ereignisfelder: Vor- oder Zurückziehen, Pause, Punkte oder Risiko-Aufgabe (richtig +4, falsch −2).','Wer ins Ziel 🏁 kommt, bekommt Bonuspunkte (5 · 3 · 2 · 1). Das Spiel endet, wenn alle im Ziel sind.','Wer die meisten Punkte hat, gewinnt. Beratet im Team – gespielt wird reihum auf einem Gerät.'],
 fragen:{
 z:[
  q('Wie viele Zweige hat die gesetzliche Sozialversicherung?',['5','3','8'],'Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung.'),
  q('Welche Versicherung zahlt bei einer Krankheit den Arzt und das Krankenhaus?',['Krankenversicherung','Rentenversicherung','Unfallversicherung'],'Die gesetzliche Krankenversicherung übernimmt die Kosten für Behandlung, Medikamente und Krankenhaus.'),
  q('Wer ist durch die gesetzliche Unfallversicherung bei der Arbeit geschützt?',['Beschäftigte auf dem Arbeitsweg und im Betrieb','Nur der Chef','Nur Rentner'],'Arbeitsunfälle, Wegeunfälle und Berufskrankheiten sind versichert.'),
  q('Wofür ist die Arbeitslosenversicherung da?',['Sie zahlt Arbeitslosengeld und hilft bei der Jobsuche','Sie zahlt die Miete','Sie zahlt den Zahnarzt'],'Wer arbeitslos wird, bekommt bei Anspruch Arbeitslosengeld I.'),
  q('Was zahlt die Pflegeversicherung?',['Leistungen bei Pflegebedürftigkeit','Das Gehalt im Urlaub','Die Rente'],'Pflegeversicherung hilft, wenn jemand im Alltag dauerhaft Hilfe braucht (Pflegegrade).'),
  q('Welcher Zweig zahlt die gesetzliche Altersrente?',['Rentenversicherung','Krankenversicherung','Unfallversicherung'],'Die Rentenversicherung zahlt Alters-, Erwerbsminderungs- und Hinterbliebenenrente.')],
 b:[
  q('Wer zahlt die Beiträge zur Kranken-, Renten- und Arbeitslosenversicherung?',['Arbeitgeber und Arbeitnehmer etwa je zur Hälfte','Nur der Arbeitnehmer','Nur der Arbeitgeber'],'Der Beitrag wird grundsätzlich paritätisch geteilt (Zusatzbeitrag der Kasse aktuell auch geteilt).'),
  q('Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung?',['Allein der Arbeitgeber','Der Arbeitnehmer','Der Staat'],'Die Berufsgenossenschaft wird nur vom Arbeitgeber bezahlt.'),
  q('Der Rentenversicherungsbeitrag beträgt 18,6 %. Wie hoch ist der Anteil des Arbeitnehmers?',['9,3 %','18,6 %','4,65 %'],'18,6 % : 2 = 9,3 %. Der Arbeitgeber zahlt die andere Hälfte.'),
  q('Wie heißen die Abzüge für die Sozialversicherung auf dem Gehaltszettel zusammen?',['Sozialabgaben','Steuererstattung','Zuschlag'],'Sozialabgaben sind Beiträge zu Kranken-, Pflege-, Renten- und Arbeitslosenversicherung.'),
  q('Von welchem Betrag werden die Sozialabgaben berechnet?',['Vom Bruttolohn bis zur Beitragsbemessungsgrenze','Vom Nettolohn','Vom Netto nach Steuern'],'Die Beiträge sind Prozente vom Bruttoentgelt, bis zu einer Obergrenze.'),
  q('Brutto 2.000 €, Arbeitnehmeranteil Rentenversicherung 9,3 %. Wie viel wird abgezogen?',['186 €','93 €','18,60 €'],'2.000 € · 0,093 = 186 €.')],
 l:[
  q('Was ist der Bruttolohn?',['Lohn vor Abzügen','Lohn nach Abzügen','Nur der Zuschlag'],'Brutto = vereinbarter Lohn vor Steuern und Sozialabgaben.'),
  q('Was ist der Nettolohn?',['Lohn nach Abzug von Steuern und Sozialabgaben','Lohn plus Zuschläge','Lohn ohne Urlaub'],'Netto ist das, was auf dem Konto ankommt.'),
  q('Welche Abzüge gibt es neben den Sozialabgaben?',['Lohnsteuer','Mehrwertsteuer','Gewerbesteuer'],'Der Arbeitgeber behält die Lohnsteuer ein und führt sie ans Finanzamt ab.'),
  q('Brutto 1.500 €, Abzüge insgesamt 300 €. Wie hoch ist das Netto?',['1.200 €','1.800 €','300 €'],'1.500 € − 300 € = 1.200 €.'),
  q('Wie nennt man die Gesamtkosten des Arbeitgebers für einen Mitarbeiter?',['Personalkosten (Brutto plus Arbeitgeberanteil)','Netto','Sachkosten'],'Zu den Personalkosten gehören Bruttolohn und Arbeitgeberanteile zur Sozialversicherung.'),
  q('Was ist die Sozialversicherungsnummer?',['Die Nummer, unter der die Rentenversicherung deine Daten führt','Die Steuernummer','Die Kontonummer'],'Mit der Versicherungsnummer werden Rentenansprüche zugeordnet.')],
 f:[
  q('Du hast dich beim Heben im Lager verletzt. Wer ist zuständig?',['Die gesetzliche Unfallversicherung (Berufsgenossenschaft)','Die Arbeitslosenversicherung','Die Rentenversicherung'],'Bei Arbeitsunfällen zahlt die Berufsgenossenschaft Behandlung und gegebenenfalls Rente.'),
  q('Wie lange zahlt der Arbeitgeber das Gehalt bei Krankheit weiter?',['Bis zu 6 Wochen','Nur 3 Tage','Ein ganzes Jahr'],'Entgeltfortzahlung im Krankheitsfall: bis zu 6 Wochen, danach Krankengeld von der Krankenkasse.'),
  q('Nach 6 Wochen ist ein Arbeitnehmer noch krank. Wer zahlt jetzt?',['Die Krankenkasse mit Krankengeld','Der Arbeitgeber weiter voll','Das Finanzamt'],'Krankengeld ersetzt einen Teil des Einkommens.'),
  q('Ein Familienmitglied wird pflegebedürftig. Wer hilft zuerst finanziell?',['Die Pflegeversicherung','Die Arbeitsagentur','Die Rentenversicherung'],'Die Pflegekasse zahlt je nach Pflegegrad Leistungen.'),
  q('Ein Betrieb schließt. Du wirst arbeitslos. Wo meldest du dich?',['Bei der Agentur für Arbeit','Beim Finanzamt','Bei der Berufsschule'],'Man soll sich frühzeitig arbeitsuchend melden – dort wird Arbeitslosengeld beantragt.'),
  q('Was bedeutet das Solidarprinzip?',['Alle zahlen ein, wer Hilfe braucht, bekommt sie','Jeder spart nur für sich allein','Nur Reiche zahlen'],'Gesunde helfen Kranken, Junge unterstützen Rentner – das ist das Prinzip der gesetzlichen Versicherung.')]},
 ereignisse:[
  {t:'Du bekommst die erste Gehaltsabrechnung und verstehst sie sofort.',fx:'pts',v:2},{t:'Du hast die Krankmeldung zu spät abgegeben.',fx:'pts',v:-1},
  {t:'Eine Kollegin erklärt dir die Abzüge – das spart Zeit.',fx:'move',v:2},{t:'Du hast eine Grippe und bleibst eine Woche zu Hause.',fx:'skip',v:1},
  {t:'Du hast die Versicherungsnummer verlegt – Nachfrage bei der Krankenkasse.',fx:'move',v:-2},{t:'Berufsschul-Exkursion: Du darfst noch einmal würfeln.',fx:'again'},
  {t:'Du informierst dich bei der Krankenkasse über Zusatzleistungen.',fx:'pts',v:1},{t:'Freiwillige Zusatzaufgabe – traust du dich? (Risiko-Frage)',fx:'risk'},
  {t:'Ein Arbeitsunfall im Lager wurde richtig gemeldet.',fx:'pts',v:2},{t:'Lange Wartezeit am Amt.',fx:'move',v:-1},
  {t:'Du sprichst mit der JAV über deine Fragen.',fx:'pts',v:1},{t:'Rentenauskunft angefordert – gut vorbereitet!',fx:'move',v:2}]
});
"""
v.span("BRETT.init({", "</script></body></html>", JS)
v.save()
