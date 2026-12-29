/* Automatische Zusatz-Zuordnungen für stundenplan_material.json (aufgerufen von build.js).
   Ergänzt je Modul (nur wenn die Datei existiert und noch nicht verlinkt ist):
   - Dateien aus dem Hauptordner nach dem Namensschema LFx_M_y_…, WiSo1_M_y_…, WiSo2_M_y_…, WPF-Methoden_M_y_… usw.
   - Spiele der Modul-Wiederholung aus materials/nützliches/12-Modul-Wiederholung (auch Klassensätze V26-1/-2/-4)
   - Quiz-Arena-Quizze („Kahoot“, Tafel) aus materials/nützliches/KLA-Quiz-Arena/Quizze
   - KLA-Lern-Apps (Tafel starten / allein üben) aus materials/nützliches/KLA-Lern-Apps/Apps
   - Glücksrad zur Modul-Wiederholung (Tafel)
   und je ganzem Teil (LF 1, WiSo 1 …) die übrigen Dateien des Teils im Hauptordner (Übungsklausuren, Spiele, Trainer …).
   Bezeichnungen mit „(Tafel)“, „Lösung“ oder „Lehrerhandreichung“ sind nur für die Lehrkraft und erscheinen nicht in der Schüleransicht. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const NUETZ = 'materials/nützliches/';

/* ae/oe/ue aus Dateinamen wieder zu Umlauten (ohne Steuer, Lagerdauer, Vertrauen, aktuell, Quelle …) */
const SPECIAL = { Bestandsgroessen: 'Bestandsgrößen', aeussere: 'äußere', Aeussere: 'Äußere', Grosser: 'Großer', Groesse: 'Größe' };
function umlaut(s) {
  return s.split(/(\s+)/).map(w => {
    if (SPECIAL[w]) return SPECIAL[w];
    if (/^(zuerst|Zuerst|Bauer|Mauer|Feuer)/.test(w)) return w;
    return w.replace(/Ae/g, 'Ä').replace(/Oe/g, 'Ö').replace(/Ue/g, 'Ü').replace(/(?<![aeiouAEIOU])ae/g, 'ä').replace(/(?<![aeiouAEIOU])oe/g, 'ö')
      .replace(/(?<![aeiouqAEIOUQ])ue(?!ll)/g, 'ü');
  }).join('');
}
const LANGS = /^(DE|AR|VI|TR|ES|PT|RU|UK|TI|EN|FA|BS)$/;
/* Dateiname (ohne Präfix) -> lesbare Bezeichnung, Sprachkürzel am Ende als „(DE · AR · …)“ */
function pretty(rest, ext) {
  let s = rest.replace(/([aou])_(?=[a-z])/g, (m, v) => ({ a: 'ä', o: 'ö', u: 'ü' })[v]); /* LF5_Pru_fungstraining_-_Lo_sungen… */
  let langs = '';
  const m = s.match(/_((?:[A-Z]{2}[-_])*[A-Z]{2})$/);
  if (m && m[1].split(/[-_]/).every(x => LANGS.test(x))) { langs = m[1].split(/[-_]/).join(' · '); s = s.slice(0, -m[0].length); }
  s = s.replace(/_-_/g, ' – ').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  s = umlaut(s).replace(/^Kärtchen$/, 'Kärtchen mit Piktogrammen').replace(/^Selbsttest mehrsprachig$/, 'Selbsttest mehrsprachig')
    .replace(/Formulierungshilfe DS1 DS2/, 'Formulierungshilfe DS 1 + 2').replace(/ DS(\d)\b/, ' (DS $1)');
  if (langs) s += ' (' + langs + ')';
  if (/^pdf$/i.test(ext)) s += ' (PDF)';
  return s;
}
const PART_OF = { WiSo1: 'WISO1', WiSo2: 'WISO2', 'WPF-Methoden': 'WPF-M', 'WPF-Grafiken': 'WPF-G', 'WPF-Rechenfit': 'WPF-R', WiSo: 'WISO1', WPF: 'WPF-M' };
const partKey = p => /^LF\d+$/.test(p) ? p : PART_OF[p] || '';
/* Modul-Schlüssel des Stundenplans; WiSo 2 Modul 1 heißt dort X1 */
function modKey(part, nr, keys) {
  const p = partKey(part); if (!p) return '';
  nr = String(nr).replace(/^0+(?=\d)/, '');
  let k = p + '.' + (/^C/i.test(nr) ? 'C' + nr.slice(1) : 'M' + nr);
  if (k === 'WISO2.M1') k = 'WISO2.X1';
  return keys.includes(k) ? k : '';
}

module.exports = function AUTO(files, has, keys, mat) {
  const linkedAnywhere = new Set();
  Object.values(mat).forEach(e => { if (e.pdf) linkedAnywhere.add(e.pdf); e.links.forEach(l => linkedAnywhere.add(String(l.u).split('?')[0])); });
  /* Fassungen „passend zum digitalen Einstieg“ tauscht der Stundenplan selbst aus (einstieg_varianten.json) – nicht extra verlinken */
  try { const EV = JSON.parse(fs.readFileSync(path.join(ROOT, 'einstieg_varianten.json'), 'utf8')); Object.values(EV).forEach(v => Object.values(v.dateien || {}).forEach(f => linkedAnywhere.add(f))); } catch (e) { }
  const entry = k => mat[k] || (mat[k] = { pdf: '', links: [] });
  const add = (k, l, u) => { const e = entry(k); if (e.pdf === u || e.links.some(x => x.u === u)) return 0; e.links.push({ l, u }); return 1; };
  const n = { modul: 0, wdh: 0, quiz: 0, app: 0, rad: 0, teil: 0 };

  /* 1. Modul-Dateien im Hauptordner */
  files.filter(f => !f.includes('/')).forEach(f => {
    const m = f.match(/^(LF\d+|WiSo[12]|WPF-(?:Methoden|Grafiken|Rechenfit))_M_(\d+|C\d)_(.+)\.(html?|pdf)$/);
    if (!m || linkedAnywhere.has(f)) return;
    const k = modKey(m[1], m[2], keys); if (!k) return;
    n.modul += add(k, pretty(m[3], m[4]), f);
  });

  /* 2. Modul-Wiederholung (Spiele zum Ausdrucken, Klassensätze) */
  files.filter(f => f.startsWith(NUETZ + '12-Modul-Wiederholung/')).forEach(f => {
    const b = f.split('/').pop(), m = b.match(/^(LF\d+|WiSo|WPF)_([MC])(\d+)_(.+?)(?:_V26-(\d))?\.pdf$/);
    if (!m || linkedAnywhere.has(f)) return;
    const k = modKey(m[1], (m[2] === 'C' ? 'C' : '') + m[3], keys); if (!k) return;
    const ks = f.match(/Klassensaetze_V26-\d_([A-Z-]+)\//);
    const lg = ks ? ks[1].split('-').filter(x => x !== 'DE').join(' · ') : '';
    n.wdh += add(k, 'Modul-Wiederholung: ' + pretty(m[4], '').replace(/^(Schaubild für die Pinnwand|Aufstehen oder sitzen bleiben|Ich habe Wer hat|Szenen-Karussell Rollenspiel|[^ ]+) /, (x, t) => (t === 'Ich habe Wer hat' ? 'Ich habe – wer hat?' : t) + ': ') +
      (m[5] ? ' – Klassensatz V26/' + m[5] + (lg ? ' (' + lg + ')' : '') : '') + ' (PDF)', f);
  });

  /* 3. Quiz-Arena („Kahoot“) */
  const QD = path.join(ROOT, NUETZ, 'KLA-Quiz-Arena', 'Quizze');
  if (fs.existsSync(QD)) fs.readdirSync(QD).filter(f => f.endsWith('.json') && f !== 'liste.json').sort().forEach(f => {
    const m = f.match(/^(LF\d+|WiSo[12]|WiSo1Zusatz|WPFMethoden|WPFGrafiken|WPFRechenfit|Englisch) Modul (\d+) - (.+?)(?: \(([^()]+)\))?\.json$/);
    if (!m) return;
    let k = '';
    if (m[1] === 'Englisch') k = keys.includes('ENG.E' + m[2]) ? 'ENG.E' + m[2] : '';
    else if (m[1] === 'WiSo1Zusatz') k = modKey('WiSo1', 'C' + m[2], keys);
    else k = modKey(m[1].replace(/^WPF/, 'WPF-'), m[2], keys);
    if (!k) return;
    const lg = m[4] ? (/Sprachen/.test(m[4]) ? m[4] : 'DE · ' + m[4].split('-').join(' · ')) : '';
    const u = NUETZ + 'KLA-Quiz-Arena/index.html?quiz=' + ('Quizze/' + f).replace(/ /g, '%20');
    n.quiz += add(k, 'Kahoot-Quiz: ' + m[3] + (lg ? ' – ' + lg : '') + ' (Quiz-Arena, Tafel)', u);
    add(k, 'Kahoot-Quiz allein spielen: ' + m[3] + (lg ? ' – ' + lg : ''), u + '&solo=1');
  });

  /* 4. KLA-Lern-Apps (wie LearningApps) */
  const AD = path.join(ROOT, NUETZ, 'KLA-Lern-Apps', 'Apps');
  const LFMAP = { 'WiSo 1': 'WiSo1', 'WiSo 2': 'WiSo2', 'WPF Methoden': 'WPF-Methoden', 'WPF Grafiken': 'WPF-Grafiken', 'WPF Rechenfit': 'WPF-Rechenfit' };
  if (fs.existsSync(AD)) fs.readdirSync(AD).filter(f => f.endsWith('.json') && f !== 'katalog.json').sort().forEach(f => {
    let a; try { a = JSON.parse(fs.readFileSync(path.join(AD, f), 'utf8')); } catch (e) { return; }
    const lf = String(a.lf), part = /^\d+$/.test(lf) ? 'LF' + lf : LFMAP[lf];
    const k = part ? modKey(part, String(a.modul), keys) : ''; if (!k) return;
    const t = ((a.titel && (a.titel.de || a.titel)) || f).toString().replace(/^.*?–\s*/, '');
    const s = (a.sprachen || []).filter(x => x !== 'de').map(x => x.toUpperCase()).filter(x => x !== 'TI');
    const lg = s.length ? ' – DE · ' + s.join(' · ') : '';
    const u = NUETZ + 'KLA-Lern-Apps/index.html?a=Apps/' + f;
    n.app += add(k, 'Lern-App: ' + t + lg + ' (Tafel)', u + '&tafel=1');
    n.app += add(k, 'Lern-App üben (allein am Handy): ' + t, u + '&solo=1');
  });

  /* 5. Glücksrad zur Modul-Wiederholung: bei jedem Modul der Lernfelder, WiSo und WPF */
  const RAD = NUETZ + '12-Modul-Wiederholung/Gluecksrad_Modul-Wiederholung.html';
  if (has.has(RAD)) keys.filter(k => /^(LF\d+|WISO[12]|WPF-[MGR])\.(M|C)\d+$/.test(k) || k === 'WISO2.X1').forEach(k => { n.rad += add(k, 'Glücksrad Modul-Wiederholung (Tafel)', RAD); });

  /* 6. Übrige Dateien eines ganzen Teils (Hauptordner) */
  const TEIL = [[/^(LF\d+)[_ ]/, null], [/^WiSo1_/, 'WISO1'], [/^WiSo2_/, 'WISO2'], [/^WiSo_/, ['WISO1', 'WISO2']], [/^(WPF-Methoden|Methoden)_/, 'WPF-M'], [/^(WPF-Grafiken|Grafiken)_/, 'WPF-G'], [/^WPF-Rechenfit_/, 'WPF-R']];
  files.filter(f => !f.includes('/') && /\.(html?|pdf)$/i.test(f) && !linkedAnywhere.has(f)).forEach(f => {
    if (/_M_?\d|Ue?berblick|Uebersicht|^LF\d+ Modul \d/i.test(f)) return; /* Modul-Dateien, Überblicke, alte Kopien „LF2 Modul 1 - …“ */
    for (const [re, tgt] of TEIL) {
      const m = f.match(re); if (!m) continue;
      const ts = tgt ? [].concat(tgt) : [m[1]];
      const ext = f.split('.').pop(), rest = f.slice(m[0].length).replace(/\.[^.]+$/, '');
      ts.forEach(t => { if (mat[t] || keys.some(k => k.startsWith(t + '.'))) n.teil += add(t, pretty(rest.replace(/ - /g, '_-_'), ext), f); });
      break;
    }
  });
  console.log('Automatisch ergänzt:', JSON.stringify(n));
};
