/* Hängt neue Übersetzungen an texte/<datei>.txt an. Eingabezeilen: Modul:Schlüssel¦es¦pt¦ru
   Aufruf: node tools/loesungen/aufnehmen.js 3 neu.txt texte/lf3_a.txt */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const auszug = require('./auszug.js'), lade = require('./uebersetzungen.js');
(async () => {
  const [lf, ein, aus] = process.argv.slice(2);
  const b = await chromium.launch(), cache = {}, out = [];
  for (const l of fs.readFileSync(ein, 'utf8').split('\n').filter(x => x.trim())) {
    const [ref, ...tr] = l.split('¦'); const [m, k] = ref.split(':');
    cache[m] = cache[m] || await auszug(b, lf, m);
    const de = cache[m].texts[k];
    if (!de || tr.length !== 3) { console.error('FEHLER', l.slice(0, 60)); process.exitCode = 1; continue; }
    out.push([de, ...tr].join('¦'));
  }
  await b.close();
  fs.mkdirSync(path.dirname(path.resolve(__dirname, aus)), { recursive: true });
  fs.appendFileSync(path.resolve(__dirname, aus), out.join('\n') + '\n');
  console.log(out.length, 'Zeilen');
})();
