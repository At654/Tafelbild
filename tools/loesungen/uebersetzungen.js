/* Liest texte/*.txt: je Zeile  Deutsch¦Español¦Português¦Русский  */
const fs = require('fs'), path = require('path');
module.exports = () => {
  const tm = {}, dir = path.join(__dirname, 'texte');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).sort() : []) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
    if (!l.trim()) continue;
    const p = l.split('¦');
    if (p.length < 4) throw new Error(f + ': ' + l.slice(0, 80));
    tm[p[0]] = p.slice(1);
  }
  return tm;
};
