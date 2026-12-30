# Rundenspiele – gemeinsamer Kern (`runde.js`, `runde.css`)

Jedes Spiel besteht aus:
- `runde/<id>.js` – setzt `window.SPIEL` (Logik + Oberfläche), dazu eigene Inhalte `runde/<id>_klasse.js` und `runde/<id>_privat.js` (setzen `window.INHALT`; vor `<id>.js` laden).
- `../Klasse_Spiel_<Name>.html` – Schülerversion (mehrsprachig). Der Teil `_Spiel_` im Namen sorgt für höchstens 1 Punkt im Punktekonto.
- `../../../privat-spiele/<id>.html` – private Version (nur Deutsch, ohne Punktekonto).

## window.SPIEL
```
{ id:'welle', name:'Gleiche Welle', unter:TEXT, titelbild:'<svg …>', regeln:[TEXT,…], texte:{key:TEXT},
  min:3, max:12,
  schalter:[{k:'runden',name:'Runden',std:3,werte:[[2,'2'],[3,'3']]},{k:'x',name:'…',std:false}],
  themen:{name:'Themen',liste:[['lf1','LF 1'],…],std:['lf1']},   // optional -> G.opt.themen
  start(G),                       // nur Gastgeber: G.s füllen, G.runde=1
  aktion(G,pid,a,{chef,online}),  // nur Gastgeber: G ändern; Spielende: G.phase='ende'
  neuDabei(G,pid),                // optional: Einstieg während des Spiels
  takt(G,jetzt),                  // optional, jede Sekunde; true = geändert
  sicht(G),                       // optional: öffentliche Fassung von G.s (Geheimes entfernen)
  zeige(c) -> HTML,               // für phase 'spiel' und 'ende'
  binden(c,app),                  // optional: Ereignisse nach dem Neuzeichnen
  sieger(G) -> [Namen] }          // bei phase 'ende' (Punktekonto, Pokal)
```
`G = {phase:'lobby'|'spiel'|'ende', players:[{pid,name,punkte}], opt, s, runde}`.
TEXT = `[de,es,pt,ru,vi,ar,tr,uk]` (privat reicht `['…']` oder ein String). `c.T(TEXT|key)` liefert HTML mit Übersetzung, `c.de(TEXT)` nur Deutsch.
`c = {G,s,opt,ich,chef,online,tu(a),T,de,esc,name(pid),spieler(pid),lokal,merke(),neu(),klasse,sprache,warten}`.
- Knöpfe: `<button data-tu='{"t":"x"}'>` (Attribut mit `c.esc(JSON.stringify(a))`) schickt die Aktion ab.
- Alle Aktionen tragen die Rundennummer `G.runde`; veraltete werden verworfen. **`G.runde` bei jeder neuen Runde erhöhen.**
- Textfelder brauchen `id` und `data-runde="…"`; dann überlebt das Getippte das Neuzeichnen.
- `binden` läuft nur, wenn sich das HTML geändert hat. Lokalen Zustand (Auswahl) in `c.lokal` halten, dann `c.neu()`.
- Namen und alle Eingaben mit `c.esc` ausgeben. Aktionen beim Gastgeber prüfen (Typ, Länge, Rolle).
- Aktionstypen `ping hallo join opt raus start nochmal` sind vergeben.

Seiten-Gerüst: siehe `../ebbe` bzw. eine vorhandene `Klasse_Spiel_*.html`. Reihenfolge der Skripte:
`[privat: ../../privat-spiele/zugang.js, pokal.js]`, `RUNDE_MODUS` + `LIVE_NS="runde-<id>"`, Inhalte, `<id>.js`, `live_net.js`, `qrlib.js`, `[klasse: punkte_konto.js]`, `runde.js`.

Testen ohne Netz: `?broker=bc` (mehrere Tabs im selben Browser-Kontext, weitere Personen mit `&p=2`).
