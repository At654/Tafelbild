// Druckt die von build.py erzeugten HTML-Seiten als PDF und meldet Text, der aus einem Kärtchen herausläuft.
const { chromium } = require('playwright');
(async () => {
  const spec = JSON.parse(process.argv[2]);
  const b = await chromium.launch();
  for (const s of spec) {
    const pg = await b.newPage();
    await pg.goto('file://' + s.html);
    await pg.evaluate(() => document.fonts.ready);
    const over = await pg.evaluate(() => [...document.querySelectorAll('.karte, .loes, .platz')]
      .filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)
      .map(e => e.textContent.slice(0, 40)));
    if (over.length) console.log('ÜBERLAUF in', s.pdf, over);
    await pg.pdf({ path: s.pdf, preferCSSPageSize: true, printBackground: true });
    console.log('ok', s.pdf.split('/').pop());
  }
  await b.close();
})();
