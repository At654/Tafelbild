#!/usr/bin/env node
/* Baut den Plakat-Führerschein (HTML) und die Druckbögen (PDF).
   Aufruf:  node tools/plakat/build.js        (Repo-Ordner; braucht Playwright für die PDFs) */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const { L, NAMES, FLAG, G, U } = require('./texte.js');
const tpl = fs.readFileSync(path.join(__dirname, 'fuehrerschein.tpl.html'), 'utf8');
const data = JSON.stringify({ L, NAMES, FLAG, G, U }).replace(/</g, '\\u003c');
fs.writeFileSync(path.join(ROOT, 'Plakat_Fuehrerschein.html'), tpl.replace('/*DATA*/null', data));
console.log('Plakat_Fuehrerschein.html gebaut');

/* ---------- Druckbögen (PDF) ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CSS = `
@font-face{font-family:"NotoAr";src:url("file://${ROOT}/i18n/fonts/noto-sans-arabic-arabic-400-normal.woff2") format("woff2");font-weight:400}
@font-face{font-family:"NotoAr";src:url("file://${ROOT}/i18n/fonts/noto-sans-arabic-arabic-700-normal.woff2") format("woff2");font-weight:700}
@page{size:A4;margin:11mm 12mm}
*{box-sizing:border-box}
body{margin:0;font:10pt/1.3 "DejaVu Sans",Arial,sans-serif;color:#1d1d1f}
h1{font:700 19pt Georgia,"DejaVu Serif",serif;margin:0;color:#13275a}
h2{font:700 12pt Georgia,"DejaVu Serif",serif;margin:8pt 0 3pt;color:#13275a}
.sub{font-size:8.5pt;color:#4b5a86;margin:1pt 0 0}
.page{page-break-after:always}.page:last-child{page-break-after:auto}
.fields{display:flex;gap:14pt;margin:7pt 0 6pt;font-size:9.5pt}.fields span{flex:1;border-bottom:1px solid #777;padding-bottom:1pt}
table{border-collapse:collapse;width:100%}
td,th{border:1px solid #9a927c;padding:3pt 5pt;vertical-align:top}
th{background:#13275a;color:#fff;font-size:9pt}
.ck td{page-break-inside:avoid}
.box{width:20pt;text-align:center;font-size:17pt;line-height:1;color:#13275a}
.nr{width:18pt;text-align:center;font:700 13pt Georgia,serif;color:#b8901c}
.de b{font-size:10.5pt}
.tl{font-size:8pt;color:#33437a;line-height:1.25;margin-top:1.2pt}
.tl i{unicode-bidi:isolate;direction:ltr;display:inline-block;font-style:normal;font-weight:700;color:#7a6a2a;margin-right:3pt}
[dir=rtl]{font-family:"NotoAr","DejaVu Sans",Arial,sans-serif;text-align:right}
.cell{width:64pt;height:21pt}
.sketch{border:1.5px dashed #888;height:34mm;margin-top:6pt;position:relative}
.sketch span{position:absolute;left:5pt;top:3pt;font-size:8pt;color:#777}
.lines div{border-bottom:1px solid #aaa;height:15pt}
.small{font-size:8pt;color:#555}
.frame{background:#fbf4dc;border:1px solid #d8c987;padding:3pt 6pt;margin:4pt 0;font-size:8.5pt}
`;
const rt = l => (l === 'ar' ? ' dir="rtl"' : '');
const tl = (o, langs, bold) => langs.map(l => `<div class="tl"${rt(l)}><i>${l.toUpperCase()}</i>${bold ? '<b>' + esc(o.n[l]) + '</b> – ' + esc(o.r[l]) : esc(o[l])}</div>`).join('');
const one = (o, langs) => esc(o.de) + langs.map(l => `<div class="tl"${rt(l)}><i>${l.toUpperCase()}</i>${esc(o[l])}</div>`).join('');

function checkPage(langs) {
  const rows = G.map((g, i) => `<tr class="ck"><td class="box">☐</td><td class="nr">${i + 1}</td><td><div class="de"><b>${esc(g.n.de)}</b><br>${esc(g.r.de)}</div>${tl(g, langs, true)}</td></tr>`).join('');
  return `<div class="page"><h1>${esc(U.chk.de)}</h1>${langs.map(l => `<div class="sub"${rt(l)}>${esc(U.chk[l])}</div>`).join('')}
  <div class="fields"><span>${esc(U.grp.de)}</span><span>${esc(U.topic.de)}</span></div>
  <table>${rows}</table>
  <div class="sketch"><span>${esc(U.sketch.de)}</span></div></div>`;
}
function gwPage(langs) {
  const head = '<tr><th style="width:36%"></th>' + [1, 2, 3, 4, 5, 6].map(n => `<th>${esc(U.poster.de)} ${n}</th>`).join('') + '</tr>';
  const rows = G.map((g, i) => `<tr><td><b>${i + 1} · ${esc(g.n.de)}</b>${langs.map(l => `<div class="tl"${rt(l)}><i>${l.toUpperCase()}</i>${esc(g.n[l])}</div>`).join('')}</td>${'<td class="cell"></td>'.repeat(6)}</tr>`).join('');
  const sum = `<tr><td><b>${esc(U.sum.de)}</b> (max. 12)</td>${'<td class="cell" style="height:24pt"></td>'.repeat(6)}</tr>`;
  const lines = n => '<div class="lines">' + '<div></div>'.repeat(n) + '</div>';
  return `<div class="page"${langs.length > 3 ? ' style="zoom:.84"' : ''}><h1>${esc(U.gw.de)}</h1>${langs.map(l => `<div class="sub"${rt(l)}>${esc(U.gw[l])}</div>`).join('')}
  <p style="margin:6pt 0 2pt">${one(U.gwHow, langs)}</p><div class="frame"><b>${esc(U.gwKey.de)}</b>${langs.map(l => `<div class="tl"${rt(l)}><i>${l.toUpperCase()}</i>${esc(U.gwKey[l])}</div>`).join('')}</div>
  <table>${head}${rows}${sum}</table>
  <h2>${esc(U.good.de)}</h2>${langs.map(l => `<div class="tl"${rt(l)}>${esc(U.good[l])}</div>`).join('')}${lines(2)}
  <h2>${esc(U.tip.de)}</h2>${langs.map(l => `<div class="tl"${rt(l)}>${esc(U.tip[l])}</div>`).join('')}${lines(2)}
  <div class="frame">${one(U.frame, langs)}</div></div>`;
}
const doc = (body, title) => `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>${body}</body></html>`;

const SETS = [
  { file: 'Plakat_Checkliste_Klassensatz_V26-1_DE-ES-PT-RU-UK.pdf', langs: ['es', 'pt', 'ru', 'uk'] },
  { file: 'Plakat_Checkliste_Klassensatz_V26-2_DE-VI-AR-TR.pdf', langs: ['vi', 'ar', 'tr'] },
  { file: 'Plakat_Checkliste_DE.pdf', langs: [] },
];

/* ---------- Plakat-Aufträge ---------- */
const { X, A, B, C, D } = require('./auftrag.js');
function auftragPage(kind, langs) {
  const P = { A, B, C, D }[kind], lg = langs;
  const T1 = (o) => esc(o.de) + lg.map(l => `<div class="tl"${rt(l)}><i>${l.toUpperCase()}</i>${esc(o[l])}</div>`).join('');
  const head = `<h1>${esc(P.title.de)}</h1>` + lg.map(l => `<div class="sub"${rt(l)}>${esc(P.title[l])}</div>`).join('');
  const body = kind !== 'B'
    ? `<h2>${esc(X.muss.de)}</h2><table>${P.items.map((o, i) => `<tr><td class="nr">${i + 1}</td><td>${T1(o)}</td><td class="box">☐</td></tr>`).join('')}</table>`
    : `<h2>AIDA</h2><table>${P.aida.map(r => `<tr><td class="nr">${r[0]}</td><td><b>${esc(r[1].de)}</b>${lg.map(l => `<span class="tl" style="display:inline"${rt(l)}> · ${esc(r[1][l])}</span>`).join('')}</td><td>${T1(r[2])}</td><td class="box">☐</td></tr>`).join('')}</table><div class="frame">${T1(P.check)}</div>`;
  const steps = [P.s1, X.s2, X.s3, P.s4 || X.s4];
  return `<div class="page"${lg.length ? ' style="zoom:' + ((lg.length > 3 ? .76 : .84) - (kind === 'C' || kind === 'D' ? .1 : 0)) + '"' : ''}>${head}
  <div class="fields"><span>${esc(U.grp.de)}</span><span>${esc(U.topic.de)}</span></div>
  <p style="margin:4pt 0">${T1(P.task)}</p>
  ${body}
  <h2>${esc(X.so.de)}${lg.map(l => `<span class="tl" style="display:inline"${rt(l)}> · ${esc(X.so[l])}</span>`).join('')}</h2>
  <table>${steps.map((o, i) => `<tr><td class="nr">${i + 1}</td><td>${T1(o)}</td></tr>`).join('')}</table>
  <div class="frame"><b>${esc(X.focus.de)}</b> ${esc(P.foc.de)}${lg.map(l => `<div class="tl"${rt(l)}><i>${l.toUpperCase()}</i>${esc(X.focus[l])} ${esc(P.foc[l])}</div>`).join('')}</div>
  <div class="sketch" style="height:40mm"><span>${esc(U.sketch.de)}</span></div></div>`;
}
const AUF = [];
['A', 'B', 'C', 'D'].forEach(k => SETS.forEach(s => AUF.push({ file: `Plakat_Auftrag_${{ A: 'Betrieb', B: 'Werbung', C: 'Wahl', D: 'Sozialversicherung' }[k]}_${s.file.replace('Plakat_Checkliste_', '').replace('Klassensatz_', '')}`, html: doc(auftragPage(k, s.langs), 'Plakat-Auftrag') })));
const { handout } = require('./handreichung.js');
(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.log('Playwright fehlt – keine PDFs'); return; }
  const b = await chromium.launch(); const p = await b.newPage();
  const jobs = SETS.map(s => ({ file: s.file, html: doc(checkPage(s.langs) + gwPage(s.langs), 'Plakat-Checkliste') }));
  AUF.forEach(a => jobs.push(a));
  jobs.push({ file: 'Plakat_Lehrerhandreichung.pdf', html: doc(handout(esc, G), 'Plakat-Führerschein – Lehrerhandreichung') });
  for (const j of jobs) {
    const tmp = path.join(ROOT, '.plakat_tmp.html'); fs.writeFileSync(tmp, j.html);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.pdf({ path: path.join(ROOT, j.file), format: 'A4', printBackground: true, preferCSSPageSize: true });
    fs.unlinkSync(tmp); console.log(j.file);
  }
  await b.close();
})();
