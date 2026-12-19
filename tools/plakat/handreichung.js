/* Lehrerhandreichung „Plakat-Führerschein“ (nur Deutsch) */
exports.handout = (esc, G) => {
  const fehler = ['Titel winzig, hellgrau', 'Textwand in Mini-Schrift', 'Bild fehlt (nur ein Platzhalter)', 'Regenbogen-Farben, gelb auf weiß', 'Schiefe, sich überlappende Schriftzüge', 'Kein Absender, keine Aufforderung'];
  const f = G.map((g, i) => `<tr><td>${i + 1}</td><td><b>${esc(g.n.de)}</b></td><td>${esc(fehler[i])}</td></tr>`).join('');
  const ab = [
    ['0–5', 'Einstieg', 'Schlechtestes Plakat am Beamer (Plakat_Fuehrerschein.html, Reiter 1). Think-Pair-Share: „Was stört euch?“'],
    ['5–20', 'Fehlersuche', 'Gruppen tippen die 6 Fehler an (Beamer oder Handy). Jeder Fund zeigt den Grundsatz – in der Heimatsprache der Schüler (Sprache oben wählbar).'],
    ['20–30', 'Grundsätze sichern', 'Reiter 2 gemeinsam lesen, Checkliste (Klassensatz-PDF) austeilen. Reiter 3: Quiz „Welches Plakat ist besser?“ (ab 5 von 6 Punkten gibt es den Führerschein).'],
    ['30–40', 'Skizze', 'Auf der Checkliste (A4) planen: Titel, Bild, 3 Stichworte, Absender/Aufforderung. Die Lehrkraft gibt die Skizze frei („Starterlaubnis“). Kein A3-Bogen ohne freigegebene Skizze – das spart später die meiste Zeit.'],
    ['40–70', 'Gestalten', 'A3 oder Packpapier. Rollen in der Gruppe: Titel · Bild · Text · Farben/Aufbau. Eine Person kontrolliert mit der Checkliste.'],
    ['70–85', 'Gallery Walk', 'Plakate aufhängen, Bewertungsbogen (Seite 2 der Checkliste) ausfüllen, Klebepunkt für „klarster Titel“.'],
    ['85–90', 'Abschluss', 'Ein Satz pro Gruppe: „Das haben wir verbessert …“. Plakate hängen lassen.'],
  ].map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join('');
  const einsatz = [
    ['LF 1 M 13', 'Betriebs-Steckbrief (statt/zusätzlich zu Folien)', '1 Titel · 2 Text'],
    ['LF 5 M 2/3', 'Werbeplakat für eine Aktion mit AIDA', '3 Bild · 6 Aufforderung'],
    ['WiSo C 2', '„Geh wählen!“ (Bürgerschaftswahl 30.05.2027), mehrsprachig – Auftrag fertig', '4 Farben · 6 Aufforderung'],
    ['WiSo 2. Jahr M 1–5', 'Expertenplakate je Versicherung, Gallery Walk – Auftrag fertig', '5 Aufbau'],
    ['LF 10 M 1 / LF 3 M 3', 'Aushang für den Betrieb (Jugendschutz, Falschgeld)', 'alle 6'],
    ['Englisch E 9', 'Poster day „Our ad campaign“', 'alle 6, in Englisch'],
  ].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
  return `<div class="page"><h1>Plakat-Führerschein</h1><div class="sub">Lehrerhandreichung · Doppelstunde (90 Min.) · Verkäufer/innen</div>
  <h2>Idee</h2><p>Die Schüler lernen <b>einmal</b> die 6 Grundsätze guter Plakate und wenden sie dann bei den Plakatprojekten im Schuljahr an – jedes Mal mit <b>einem</b> Schwerpunkt-Kriterium. So bleibt der Zeitaufwand klein, und jedes Plakat ist zugleich Fach-Wiederholung. Die Kriterien sind dieselben wie in der Checkliste und im Bewertungsbogen: Die Schüler wissen vorher, woran ihr Plakat gemessen wird.</p>
  <h2>Material</h2><p>Plakat_Fuehrerschein.html (Beamer + Handys, 8 Sprachen: DE, ES, PT, RU, UK, VI, AR, TR) · Plakat_Checkliste_Klassensatz_V26-1 bzw. V26-2 (je 2 Seiten: Checkliste + Gallery-Walk-Bogen) · Plakat_Auftrag_Betrieb_… (LF 1 M 13) bzw. Plakat_Auftrag_Werbung_… (LF 5 M 2/3): 1 Seite mit Auftrag, Schritten, Pflichtinhalten und Schwerpunkt-Kriterium, sowie Plakat_Auftrag_Wahl_… (WiSo C 2) und Plakat_Auftrag_Sozialversicherung_… (WiSo 2. Jahr M 1–5); jeweils als Klassensatz V26-1/V26-2 und auf Deutsch · A3-Papier oder Packpapier, dicke Stifte, Klebepunkte, Zeitschriften/Bilder, Klebstoff.</p>
  <h2>Ablauf (90 Minuten, erstes Plakat – z. B. Betriebs-Steckbrief in LF 1 M 13)</h2><table>${ab}</table>
  <p class="small">Vorher als Arbeitsauftrag: Betrieb recherchieren (Name, Branche, 5 Stichworte, Logo oder Foto). Ab dem zweiten Plakat entfallen die ersten 30 Minuten (Führerschein ist erledigt) – dann reicht eine Wiederholung der Checkliste in 5 Minuten.</p>
  <h2>Lösung zur Fehlersuche (Reiter 1)</h2><table><tr><th>Nr.</th><th>Grundsatz</th><th>Fehler auf dem Plakat</th></tr>${f}</table></div>
  <div class="page"><h2>Hinweise zu den neuen Aufträgen</h2><ul><li><b>Wahlplakat (WiSo C 2):</b> Das Plakat wirbt für das Wählen, nicht für eine Partei (kein Parteisymbol). Vorher klären, wer in der Klasse wahlberechtigt ist: Nicht alle dürfen wählen, alle dürfen mitgestalten. Datum und Altersgrenze vorher mit dem Modul abgleichen.</li><li><b>Expertenplakate Sozialversicherung:</b> 5 Gruppen (Kranken- und Pflege-, Renten-, Arbeitslosen-, Unfallversicherung; bei kleinen Klassen Kranken- und Pflegeversicherung zusammen). Alle Plakate nutzen dasselbe Raster. Im Gallery Walk schreibt jede/r zu den anderen Versicherungen je einen Merksatz – so entsteht der Lernstoff für alle.</li></ul><h2>Bewertung</h2><p>Gallery-Walk-Bogen: 6 Kriterien × 0–2 Punkte = max. 12 Punkte. Der Fachinhalt wird getrennt beurteilt. Empfehlung: Die Gestaltung nur als Rückmeldung nutzen und nicht benoten (wie die Präsentation in LF 1 M 13); wer will, trägt Punkte ins Punktekonto ein.</p>
  <h2>Sprache und Differenzierung</h2><ul>
  <li><b>Wenig Deutsch:</b> Titel + Bilder zuerst, höchstens 3 Stichworte, Checkliste in der Heimatsprache. Ein Zusatz-Titel in der Heimatsprache ist ausdrücklich erlaubt (bei Wahl-/Aufklärungsplakaten sogar sinnvoll).</li>
  <li><b>Leistungsstark / Verkürzer:</b> Jede Gestaltungsentscheidung in 3 Sätzen begründen, Plakat zusätzlich in einer zweiten Sprache, oder Expertenplakat zu einem schwierigen Thema.</li>
  <li><b>Gallery Walk:</b> Satzbausteine auf dem Bogen („Ich sehe … · Das finde ich gut, weil … · Noch besser wäre …“), in 8 Sprachen.</li></ul>
  <h2>Weitere Einsätze im Schuljahr (Vorschläge, Schwerpunkt-Kriterium)</h2><table><tr><th>Modul</th><th>Plakat</th><th>Schwerpunkt</th></tr>${einsatz}</table>
  <p class="small">Für diese Projekte gibt es noch keine eigenen Materialien; die Checkliste und der Bewertungsbogen passen für alle.</p>
  <h2>Warum so aufgebaut?</h2><ul>
  <li>Erfolgskriterien vorher offenlegen und Feedback einplanen: nach Hattie hohe Wirkung. Der Gallery Walk gibt Feedback von Mitschülern in Minuten.</li>
  <li>Skizze vor dem Gestalten: weniger Leerlauf, weniger Überfrachtung (Cognitive Load), Plakat in 30 statt 60 Minuten.</li>
  <li>Fehlersuche statt Vortrag: Die Schüler entdecken die Regeln selbst und merken sie sich besser.</li></ul>
  <h2>Hinweis zu den Übersetzungen</h2><p class="small">Die Übersetzungen sind maschinell erstellt und noch nicht von Muttersprachlern geprüft (Stichprobe empfohlen). Tigrinya gibt es bewusst nicht mehr. Das Deutsche gilt.</p></div>`;
};
