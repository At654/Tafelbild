# Spielekiste: ein Spiel = eine Datei `materials/klassenspiele/kiste/<id>.js`

Der Kern `kit.js` macht Start, Raum/QR, Computer-Mitspieler, Sprachwahl, Netz, Chat, Ende, Punktekonto.
Die Seiten baut `bauen.py` (schon erledigt). Nur die eigene `<id>.js` anlegen, nichts anderes ändern.

```js
(function(){
const W=Kiste.W; // W(de,vi,ar,es,pt,uk,ru,tr) – de,vi,ar,es,pt,uk Pflicht; ru,tr wenn möglich (sonst Rückfall auf de)
Kiste.spiel({
  icon:'👻', name:W(...), kurz:W(...),           // Name: eigener Titel, in allen Sprachen
  regeln:W('<li>..</li><li>..</li>', ...),       // <li>-Liste, leichte Sprache, kurze Sätze
  min:1, max:6,
  geheim:false,    // true, wenn Spieler verschiedene Dinge sehen (dann Weitergabe-Vorhang an einem Gerät)
  nurDeutsch:false,
  botPause:1100,
  start(n, ctx){ return s; },   // s = reines JSON (kein DOM, keine Funktionen). ctx.rnd(n) 0..n-1, ctx.misch(arr), ctx.klasse, ctx.spieler[{name,bot}]
  dran(s){ return [i]; },       // wer JETZT ziehen darf (auch mehrere gleichzeitig möglich). Solange nicht Ende: nie leer
  zug(s, i, a, ctx){ },         // a anwenden; ungültig -> return false und s unverändert
  sicht(s, i){ return s; },     // optional: was Spieler i sehen darf (i=-1: Tafel, die nicht mitspielt)
  bot(s, i, ctx){ return a; },  // gültiger Zug für Computer-Spieler i (darf nur wissen, was ein fairer Spieler weiß, soweit sinnvoll)
  ende(s){ return null; },      // oder {sieger:[i,..]} oder {coop:true, gewonnen:bool} oder {remis:true}; optional text:W(..), vars:{}
  zeichne(el, s, api){ }        // s ist die Sicht. el.innerHTML setzen und Klicks binden.
  // api: ich (Index, -1 = Tafel), darf (bool), spieler, lokal (Objekt für Auswahl-Zustand, je Runde leer), neu() (neu zeichnen),
  //      send(a), t(W-Objekt, {x:1}) ersetzt {x}, esc(text), ton(hz, sek), klasse (bool), lang, ende,
  //      frage(cb): Unterrichtsversion zeigt eine Fachfrage; cb(true|false), ohne Fragen cb(null).
});
})();
```

Regeln für Spiele:
- Nur die Spielidee eines Vorbilds übernehmen. Eigener Name, eigene Figuren, eigene Zeichnungen (Inline-SVG/CSS/Emoji), eigene Regeltexte. Keine Originaltitel, -figuren, -grafiken, auch nicht im Code oder in Kommentaren.
- Fachfrage sinnvoll einbauen: nur `if(api.klasse)` vor dem eigenen Zug `api.frage(ok=>api.send({...,bonus:ok===true}))` – richtig = kleiner Vorteil, falsch = normaler oder kleiner Nachteil, nie festhängen. Bei `ok===null` normal weiter. Der Computer braucht keine Frage.
- Unterricht: Sprache einfach und freundlich, Berufsschule Verkauf (Norddeutschland), kein Alkohol/Gewalt. Private Version (`!api.klasse`) ist für Erwachsene; dieselbe Datei.
- Handy zuerst (360 px breit, kein Querscrollen), Knöpfe mind. 44 px, Arabisch ist rtl: Spielbretter mit `dir="ltr"`.
- Farben: dunkler Hintergrund #0e1a38, Karten #19294f, Gelb #ffd34d. Klassen mit eigenem Präfix, CSS per <style> aus der JS-Datei einfügen.
- Fremde Texte (Namen, Eingaben) immer `api.esc`.
- Test: `node tools/kiste/test.js <id>` muss grün sein (viele Computer-Partien bis zum Ende), danach einmal im Browser ansehen (Playwright, `file://`, Unterrichtsseite und Screenshot 390px; „An einem Gerät spielen“ + Computer-Mitspieler).
