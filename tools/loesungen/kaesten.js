#!/usr/bin/env node
/* Liest die Nachlese- und Merkkästen samt Übersetzungen aus den Arbeitsblättern (LF1,3,4,6-10)
   und schreibt kaesten.json: { "LF6_M_2": { html, T:{i1:{ar,tr,uk,es,pt,ru,vi}} } }.
   Aufruf aus dem Repo-Ordner: node tools/loesungen/kaesten.js */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..');
const LANGS = ['ar', 'tr', 'uk', 'es', 'pt', 'ru', 'vi'];
const all = fs.readdirSync(ROOT).filter(f => /^LF(\d+|X)_M_\d+_(Arbeitsblatt_online_[A-Z-]+|Digitales_Arbeitsblatt)\.html$/.test(f));
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), out = {};
  await p.route(u => u.protocol !== 'file:', r => r.abort());
  const mods = fs.readdirSync(ROOT).map(f => /^(LF(1|3|4|6|7|8|9|10)_M_\d+)_Loesungen_mehrsprachig\.html$/.exec(f)).filter(Boolean).map(m => m[1]);
  for (const mod of mods) {
    const files = all.filter(f => f.startsWith(mod + '_')).sort((a, c) => c.length - a.length);
    const merged = [], tm = {};
    for (const f of files) {
      await p.goto('file://' + path.join(ROOT, f)); await p.waitForTimeout(150);
      const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
      const mt = /var TR = (\{.*?\});\s*\n/s.exec(src), ml = /LORDER = \[(.*?)\]/.exec(src);
      const TRS = mt ? JSON.parse(mt[1]) : null, LOS = ml ? [...ml[1].matchAll(/"(\w\w)"/g)].map(x => x[1]) : null;
      const r = await p.evaluate(([TRS, LOS]) => {
        const norm = s => s.replace(/\s+/g, ' ').trim();
        const get = k => {
          if (typeof TX !== 'undefined' && TX[k] && typeof LI !== 'undefined') return Object.fromEntries(Object.entries(LI).map(([l, i]) => [l, TX[k][i]]));
          if (TRS && LOS && TRS[k]) return Object.fromEntries(LOS.map((l, i) => [l, TRS[k][i]]));
          return null;
        };
        const tm = {};
        document.querySelectorAll('[data-k]').forEach(e => { const t = get(e.dataset.k); const de = norm(e.textContent); if (t && de) tm[de] = t; });
        if (typeof GLOSS !== 'undefined' && typeof LI !== 'undefined') GLOSS.forEach(g => tm[norm(g[0])] = Object.fromEntries(Object.entries(LI).map(([l, i]) => [l, g[i + 1]])));
        // Abschnitte: Lese-Karte bzw. alles ab „Zum Nachlesen“ bis zur nächsten Aufgabe, dazu alle Merkkästen
        const teile = [];
        const card = document.querySelector('.card.read');
        if (card) teile.push(...card.children);
        else {
          const h = [...document.querySelectorAll('h2,h3')].find(x => /Nachlesen/.test(x.textContent));
          for (let e = h; e; e = e.nextElementSibling) { if (e !== h && e.tagName === 'H2') break; teile.push(e); }
        }
        document.querySelectorAll('.merke').forEach(m => { if (!teile.some(t => t === m || t.contains(m))) teile.push(m); });
        const blocks = [];
        const unit = e => {
          const de = norm(e.textContent), ks = e.matches('[data-k]') ? [e] : [...e.querySelectorAll('[data-k]')];
          if (de && ks.length && !tm[de]) { // Satz-für-Satz-Übersetzungen zu einer Zeile zusammensetzen
            const ts = ks.map(k => get(k.dataset.k)), o = {};
            if (ts.every(Boolean)) { for (const l in ts[0]) if (ts.every(x => x[l])) o[l] = ts.map(x => x[l]).join(' '); tm[de] = o; }
          }
          return de;
        };
        for (const e of teile) {
          if (e.matches('#reading,script,style,input,button,textarea,.tips,.fb,details')) continue;
          if (/Wortspeicher:/.test(e.textContent) && e.querySelector('#gloss') && typeof GLOSS_DE !== 'undefined') { blocks.push({ t: 'ws', items: GLOSS_DE.map(norm) }); continue; }
          if (e.tagName === 'TABLE') {
            const rows = [...e.rows].map(r => [...r.cells].map(c => c.querySelector('input,textarea,select') ? '' : unit(c)));
            blocks.push({ t: 'tab', rows, head: e.rows[0] && e.rows[0].cells[0] && e.rows[0].cells[0].tagName === 'TH' }); continue;
          }
          if (e.matches('h2,h3')) { blocks.push({ t: 'h', de: unit(e) }); continue; }
          const k = e.matches('[data-k]') ? [e] : [...e.querySelectorAll('[data-k]')].filter(x => !x.parentElement.closest('[data-k]') || !e.contains(x.parentElement.closest('[data-k]')));
          const lines = k.length ? k.map(unit).filter(Boolean) : [unit(e)].filter(Boolean);
          if (e.matches('table')) continue;
          const tabs = e.querySelectorAll('table');
          if (tabs.length) { tabs.forEach(tb => blocks.push({ t: 'tab', rows: [...tb.rows].map(r => [...r.cells].map(unit)), head: true })); continue; }
          if (lines.length) blocks.push({ t: e.matches('.merke,.box') ? 'box' : 'p', lines, ids: k.map(x => x.dataset.k) });
        }
        return { blocks, tm };
      }, [TRS, LOS]);
      for (const [de, t] of Object.entries(r.tm)) { const o = tm[de] || (tm[de] = {}); for (const l in t) if (t[l] && !o[l]) o[l] = t[l]; }
      if (!merged.length) merged.push(...r.blocks);
    }
    out[mod] = { blocks: merged, tm };
  }
  await b.close();
  fs.writeFileSync(process.argv[2] || 'kaesten.json', JSON.stringify(out));
  const miss = new Set(); let units = 0;
  for (const [m, o] of Object.entries(out)) {
    const lines = o.blocks.flatMap(x => x.t === 'h' ? [x.de] : x.t === 'tab' ? x.rows.flat() : x.t === 'ws' ? x.items : x.lines);
    if (!lines.length) console.log('leer', m);
    for (const de of lines) if (/[A-Za-zÄÖÜäöü]{3}/.test(de)) { units++; const t = o.tm[de] || {}; if (LANGS.some(l => !t[l])) miss.add(m + ' | ' + de); }
  }
  console.log('Module', Object.keys(out).length, 'Zeilen', units, 'ohne Übersetzung', miss.size, [...miss].join('').length);
  fs.writeFileSync((process.argv[2] || 'kaesten.json') + '.miss', [...miss].join('\n'));
})();
