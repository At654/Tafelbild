/* Liest aus LF<n>_M_<m>_Digitales_Arbeitsblatt.html den Inhalt fürs Lösungsblatt:
   Karten der Aufgaben (ohne Eingabefelder und Lese-Übung), Musterlösungen und vorhandene Übersetzungen. */
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
module.exports = async (browser, lf, m) => {
  const p = await browser.newPage();
  await p.goto('file://' + path.join(ROOT, `LF${lf}_M_${m}_Digitales_Arbeitsblatt.html`));
  const r = await p.evaluate(() => {
    const cards = [];
    const sol = Object.fromEntries(ITEMS.map(i => [i.id, i.sol]));
    for (const c of document.querySelector('main').children) {
      if (!c.matches('.card') || c.matches('.meta,.read,#res,#submitCard')) continue;
      const keys = [...c.querySelectorAll('[data-k]')].map(e => e.dataset.k);
      if (keys.some(k => /^(a7_h|a8_h|submit_|res_|can_h)/.test(k))) continue;
      if (!keys.some(k => /^(a\d|wk|vt_|ges_|vb|vk|ge\d|th_|merke)/.test(k))) continue;
      const d = c.cloneNode(true);
      d.querySelectorAll('.q').forEach(q => {
        const id = q.id.replace(/^q_/, '');
        q.querySelectorAll('textarea,input,select,details,.row,.fb,.bulb,.tips,.self,button.b').forEach(e => e.remove());
        if (sol[id]) { const s = document.createElement('div'); s.className = 'sol'; s.innerHTML = `<b data-k="sol_lbl">Musterlösung</b><div data-k="${id}.s"></div>`; s.lastChild.innerHTML = sol[id]; q.appendChild(s); }
      });
      d.querySelectorAll('button').forEach(b => { const x = document.createElement('div'); x.className = 'wahl'; x.innerHTML = b.innerHTML; for (const a of b.attributes) if (a.name.startsWith('data-')) x.setAttribute(a.name, a.value); b.replaceWith(x); });
      d.querySelectorAll('script,textarea,input,select,.noprint,.fb,.row').forEach(e => e.remove());
      cards.push(d.innerHTML);
    }
    const doc = new DOMParser().parseFromString('<body>' + cards.map(h => `<section class="card">${h}</section>`).join('') + '</body>', 'text/html');
    const texts = {};
    for (const k of ['sub', 'h1']) texts[k] = document.querySelector(`[data-k="${k}"]`).textContent.trim();
    doc.querySelectorAll('[data-k]').forEach(e => { const c = e.cloneNode(true); c.querySelectorAll('br').forEach(b => b.replaceWith('⏎')); texts[e.dataset.k] = c.textContent.replace(/\s+/g, ' ').trim(); });
    const vorhanden = {};
    for (const k in texts) if (TX[k]) vorhanden[k] = { ar: TX[k][0], vi: TX[k][1], uk: TX[k][2], tr: TX[k][4] };
    const css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n');
    return { html: doc.body.innerHTML, texts, vorhanden, css };
  });
  await p.close();
  return r;
};
