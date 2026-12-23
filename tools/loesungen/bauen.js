#!/usr/bin/env node
/* Baut Lösungsblätter mit Sprachumschalter: LF<n>_M_<m>_Loesungen_mehrsprachig.html
   Inhalt und AR/VI/UK/TR kommen aus dem digitalen Arbeitsblatt, ES/PT/RU aus texte/*.txt.
   Aufruf: node tools/loesungen/bauen.js 3 1 2 3 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const auszug = require('./auszug.js'), lade = require('./uebersetzungen.js');
const ROOT = path.resolve(__dirname, '..', '..');
const LANGS = [['de', 'Deutsch'], ['ar', 'العربية'], ['tr', 'Türkçe'], ['uk', 'Українська'], ['es', 'Español'], ['pt', 'Português'], ['ru', 'Русский'], ['vi', 'Tiếng Việt']];
const CSS = `body{margin:0;background:#f3f5f8;color:#1a1a1a;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.5}
#leiste{position:sticky;top:0;z-index:9;background:#fff;border-bottom:1px solid #c8c8c8;padding:8px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#leiste button{font:inherit;font-size:15px;padding:8px 12px;min-height:44px;border:1px solid #1F4E79;border-radius:6px;background:#fff;color:#1F4E79;cursor:pointer}
#leiste button.on{background:#1F4E79;color:#fff;font-weight:bold}
main{max-width:860px;margin:0 auto;padding:12px}
.card{background:#fff;border-radius:10px;padding:14px 16px;margin:12px 0;box-shadow:0 1px 3px rgba(0,0,0,.1);overflow-x:auto}
h1{font-size:1.4em;color:#1F4E79}h2{font-size:1.15em;color:#1F4E79;margin-top:0}
.q{margin:14px 0;border-top:1px solid #e3e3e3;padding-top:10px}.qt{font-weight:bold}
.sol{background:#eaf5ea;border-left:5px solid #2e7d32;border-radius:4px;padding:8px 10px;margin-top:6px}
.sol>b{display:block;font-size:.85em;color:#2e7d32}
.wahl{margin:4px 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:6px 8px;text-align:left;vertical-align:top}
img,svg{max-width:100%;height:auto}
.tl{display:block;color:#1F4E79;font-style:italic;font-weight:normal;font-size:.95em;margin-top:2px}
@media print{#leiste{display:none}body{background:#fff}.card{box-shadow:none;break-inside:avoid-page}}`;
(async () => {
  const [lf, ...ms] = process.argv.slice(2), tm = lade(), b = await chromium.launch();
  let fehlt = 0;
  for (const m of ms) {
    const r = await auszug(b, lf, m), T = {};
    for (const [k, de] of Object.entries(r.texts)) {
      const v = r.vorhanden[k] || {}, n = tm[de];
      T[k] = { ar: v.ar, tr: v.tr, uk: v.uk, vi: v.vi, es: n && n[0], pt: n && n[1], ru: n && n[2] };
      for (const l of Object.keys(T[k])) { if (!T[k][l]) { fehlt++; console.error('fehlt', m + ':' + k, l); } else T[k][l] = T[k][l].replace(/⏎/g, '<br>'); }
    }
    const titel = r.texts.h1 + ' · Lösungen';
    const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LF ${lf} · ${titel}</title>
<style>${CSS}</style>
<link rel="stylesheet" href="ipad_touch.css">
</head>
<body>
<nav id="leiste" aria-label="Sprache">${LANGS.map(([c, n]) => `<button type="button" data-l="${c}">${n}</button>`).join('')}</nav>
<main>
<p data-k="sub">${r.texts.sub}</p>
<h1 data-k="h1">${r.texts.h1}</h1>
<p><b>Lösungsblatt</b></p>
${r.html}
</main>
<script>
const T=${JSON.stringify(T).replace(/</g, '\\u003c')};
function zeige(l){
  if(l!=="de"&&!(l in T.h1))l="de";
  document.querySelectorAll(".tl").forEach(e=>e.remove());
  if(l!=="de")document.querySelectorAll("[data-k]").forEach(e=>{const t=T[e.dataset.k];if(!t||!t[l])return;const s=document.createElement("span");s.className="tl";s.lang=l;s.dir=l==="ar"?"rtl":"ltr";s.innerHTML=t[l];e.appendChild(s);});
  document.querySelectorAll("#leiste button").forEach(b=>{b.classList.toggle("on",b.dataset.l===l);b.setAttribute("aria-pressed",b.dataset.l===l);});
  try{localStorage.setItem("loesung_lang",l);}catch(e){}
}
document.querySelectorAll("#leiste button").forEach(b=>b.onclick=()=>zeige(b.dataset.l));
let start="de";try{start=localStorage.getItem("loesung_lang")||"de";}catch(e){}
zeige(start);
</script>
<script src="tafel_zoom.js"></script>
</body>
</html>
`;
    fs.writeFileSync(path.join(ROOT, `LF${lf}_M_${m}_Loesungen_mehrsprachig.html`), html);
    console.log('✔ Modul', m, Object.keys(T).length, 'Texte');
  }
  await b.close();
  if (fehlt) { console.error(fehlt, 'Übersetzungen fehlen'); process.exitCode = 1; }
})();
