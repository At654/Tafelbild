/* Zeigt die noch zu übersetzenden deutschen Texte (es, pt, ru). Aufruf: node tools/loesungen/texte.js 3 1 2 3 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const auszug = require('./auszug.js');
const lade = require('./uebersetzungen.js');
(async () => {
  const b = await chromium.launch(), tm = lade(), neu = [], seen = new Set();
  const [lf, ...ms] = process.argv.slice(2);
  for (const m of ms) { const r = await auszug(b, lf, m); for (const [k, t] of Object.entries(r.texts)) if (t && !tm[t] && !seen.has(t)) { seen.add(t); neu.push({ k: m + ':' + k, t, alt: !!r.vorhanden[k] }); } }
  await b.close();
  for (const x of neu) console.log(x.k + (x.alt ? '' : ' (!)') + '¦' + x.t);
  console.error(neu.length, 'Texte,', neu.reduce((a, x) => a + x.t.length, 0), 'Zeichen,', neu.filter(x => !x.alt).length, 'ohne AR/VI/UK/TR');
})();
