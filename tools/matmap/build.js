#!/usr/bin/env node
/* Baut stundenplan_material.json: Dateiliste + Material-Zuordnung (Modul -> Arbeitsblatt-PDF und Links) für stundenplan.html.
   Quelle: die vom Stundenplan bereits eingetragenen Links (nur wenn die Datei existiert) + alle Materialien aus uebersicht_daten.js.
   Zusätzlich automatisch: Modul-Dateien aus dem Hauptordner (LFx_M_y_…, WiSo1_M_…, WPF-…_M_…), die Spiele der Modul-Wiederholung
   (materials/nützliches/12-Modul-Wiederholung), Quiz-Arena-Quizze („Kahoot“), KLA-Lern-Apps und das Glücksrad je Modul sowie
   übrige Dateien eines Lernfelds/Bereichs (Übungsklausuren, Spiele …) beim ganzen Teil.
   Aufruf:  node tools/matmap/build.js        (nach neuen Materialien oder neuer uebersicht_daten.js erneut ausführen)
   Voraussetzung: Playwright (die Dateien werden direkt aus dem Repo-Ordner geliefert, kein Webserver nötig). */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const AUTO = require('./auto.js');
const ROOT = path.resolve(__dirname, '..', '..');
const EXT = /\.(html?|pdf|pptx?|docx?|xlsx?)$/i;
function walk(dir, rel, out) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (f.name.startsWith('.')) continue;
    const r = rel ? rel + '/' + f.name : f.name;
    if (f.isDirectory()) { if (['materials', 'Modulübergreifend'].includes(rel.split('/')[0] || f.name)) walk(path.join(dir, f.name), r, out); }
    else if (EXT.test(f.name)) out.push(r);
  }
}
(async () => {
  const files = []; walk(ROOT, '', files); files.sort();
  const has = new Set(files);
  const b = await chromium.launch(); const pg = await b.newPage();
  await pg.route(/^https?:\/\/(?!local\.test\/)/, r => r.abort());
  await pg.route('http://local.test/**', r => {
    const u = new URL(r.request().url()), f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (/stundenplan_material\.json$/.test(f) || !f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    const ct = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream';
    return r.fulfill({ status: 200, headers: { 'content-type': ct }, body: fs.readFileSync(f) });
  });
  await pg.goto('http://local.test/stundenplan.html', { waitUntil: 'load' }); await pg.waitForTimeout(2000);
  const cur = await pg.evaluate(() => JSON.parse(JSON.stringify(state.mat)));
  const keys = await pg.evaluate(() => { const k = []; Object.keys(CAT).forEach(p => CAT[p].items.forEach(i => k.push(p + '.' + i.id))); return k; });
  await b.close();
  const raw = fs.readFileSync(path.join(ROOT, 'uebersicht_daten.js'), 'utf8');
  const U = JSON.parse(raw.slice(raw.indexOf('=') + 1).trim().replace(/;$/, ''));
  const KMAP = { 'MATHE.B1': 'MATHE.M2', 'MATHE.D1': 'MATHE.M3', 'MATHE.G1': 'MATHE', ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => ['MATHE.P' + (i + 1), 'MATHE.M4'])) };
  const mat = {};
  const base = u => String(u || '').split('?')[0]; /* Links mit ?quiz=… (Quiz-Arena) zählen über ihre Datei */
  const ok = u => /^https?:/i.test(u) || has.has(base(u));
  Object.keys(cur).forEach(k => {
    const e = cur[k], links = [];
    (e.links || []).forEach(l => { if (l.u && ok(l.u) && !links.some(x => x.u === l.u)) links.push({ l: l.l, u: l.u }); });
    mat[k] = { pdf: e.pdf && ok(e.pdf) ? e.pdf : '', links };
  });
  U.groups.forEach(g => g.sections.forEach(s => s.modules.forEach(m => {
    let k = s.id + '.' + m.id; k = KMAP[k] || k;
    if (!keys.includes(k) && k !== 'MATHE') return;
    const e = mat[k] || (mat[k] = { pdf: '', links: [] });
    m.mats.forEach(x => {
      if (!has.has(base(x.u))) return;
      if (x.c === 'aufgaben' && /\.pdf$/i.test(x.u) && !e.pdf) { e.pdf = x.u; return; }
      if (x.u === e.pdf || e.links.some(l => l.u === x.u)) return;
      e.links.push({ l: x.c === 'loesung' && !/^Termin/.test(x.label) ? 'Lösungen (PDF)' : x.label, u: x.u });
    });
  })));
  /* Zusatz-Zuordnungen für Schlüssel ohne eigenes Modul in der Übersicht */
  const EXTRA = { 'WISO2.X1': [['Kärtchen Modul 1 „Wer zahlt?“ (TR · VI · AR)', 'WiSo2_M_1_Kaertchen_VI-AR-TR.pdf'], ['Plakat-Auftrag: Expertenplakat Sozialversicherung – Klassensatz V26-1: ES · PT · RU · UK', 'Plakat_Auftrag_Sozialversicherung_V26-1_DE-ES-PT-RU-UK.pdf'], ['Plakat-Auftrag: Expertenplakat Sozialversicherung – Klassensatz V26-2: VI · AR · TR', 'Plakat_Auftrag_Sozialversicherung_V26-2_DE-VI-AR-TR.pdf'], ['Plakat-Auftrag: Expertenplakat Sozialversicherung (nur Deutsch)', 'Plakat_Auftrag_Sozialversicherung_DE.pdf']] };
  Object.keys(EXTRA).forEach(k => { const e = mat[k] || (mat[k] = { pdf: '', links: [] }); EXTRA[k].forEach(([l, u]) => { if (has.has(u) && !e.links.some(x => x.u === u)) e.links.push({ l, u }); }); });
  AUTO(files, has, keys, mat);
  /* Lösungen und Lehrerhandreichungen ans Ende */
  Object.values(mat).forEach(e => { const t = /l[öo]e?sung|lehrerhandreichung/i, mv = l => t.test(l.l) && !/^Termin/.test(l.l); e.links = e.links.filter(l => !mv(l)).concat(e.links.filter(mv)); });
  const out = { built: new Date().toISOString().slice(0, 10) + '.' + Date.now().toString(36), files, mat };
  fs.writeFileSync(path.join(ROOT, 'stundenplan_material.json'), JSON.stringify(out));
  const n = Object.values(mat).reduce((a, e) => a + e.links.length, 0);
  console.log('Dateien:', files.length, '· Schlüssel:', Object.keys(mat).length, '· Links:', n);
})();
