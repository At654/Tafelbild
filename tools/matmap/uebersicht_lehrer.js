#!/usr/bin/env node
/* Trägt in uebersicht_daten.js (Reiter Verkäufer) bei jedem Modul ein – nur für die Lehreransicht (Kategorie „weiteres“,
   in der Schülerversion ?stu=1 ausgeblendet):
   - die passende KLA-Lern-App (Start an der Tafel, Schüler kommen per QR-Code)
   - das passende Kahoot-Quiz der KLA-Quiz-Arena (Tafel)
   Zuordnung wie im Stundenplan (stundenplan_material.json, gebaut von tools/matmap/auto.js).
   Außerdem bei den Klassenspielen das Feld „fit“: für welche Lernfelder und Module sich das Spiel eignet.
   Mehrfaches Ausführen ist unschädlich (kein Doppeleintrag).
   Aufruf: node tools/matmap/uebersicht_lehrer.js   (aus dem Repo-Ordner) */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const NUETZ = 'materials/nützliches/';
const up = path.join(ROOT, 'uebersicht_daten.js');
const raw = fs.readFileSync(up, 'utf8');
const UEB = JSON.parse(raw.slice(raw.indexOf('=') + 1).trim().replace(/;$/, ''));
const MAT = JSON.parse(fs.readFileSync(path.join(ROOT, 'stundenplan_material.json'), 'utf8')).mat;
const OK_LANG = UEB.langs.concat(['tr']).filter(l => l !== 'ti'); /* Tigrinya wird nicht mehr gebraucht */

const mtime = f => { try { return Math.floor(fs.statSync(path.join(ROOT, f)).mtimeMs / 1000); } catch (e) { return 0; } };
function quizLangs(file) {
  try {
    const d = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
    const q = (d.qs || []).find(x => x.q && typeof x.q === 'object');
    return q ? Object.keys(q.q).filter(l => OK_LANG.includes(l)) : [];
  } catch (e) { return []; }
}
function appLangs(file) {
  try { return (JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')).sprachen || []).filter(l => OK_LANG.includes(l)); } catch (e) { return []; }
}

/* Modul im Reiter Verkäufer (Gruppen ohne eigenen Reiter) zu einem Stundenplan-Schlüssel wie LF1.M1, WISO1.C2, ENG.E3 */
const MODS = {};
UEB.groups.filter(g => !g.tab).forEach(g => g.sections.forEach(s => s.modules.forEach(m => { MODS[s.id + '.' + m.id] = m; })));

/* Lern-Apps zu WPF Lernfeld X kennt der Stundenplan nicht – hier direkt zuordnen */
const SRC = Object.entries(MAT).map(([k, e]) => [k, { links: e.links.slice() }]);
const AD = path.join(ROOT, NUETZ, 'KLA-Lern-Apps', 'Apps');
fs.readdirSync(AD).filter(f => /^WPF-LFX-M\d+/.test(f)).forEach(f => {
  let a; try { a = JSON.parse(fs.readFileSync(path.join(AD, f), 'utf8')); } catch (e) { return; }
  const t = ((a.titel && (a.titel.de || a.titel)) || f).toString().replace(/^.*?–\s*/, '');
  const s = (a.sprachen || []).filter(x => x !== 'de' && x !== 'ti').map(x => x.toUpperCase());
  SRC.push(['WPF-X.M' + a.modul, { links: [{ l: 'Lern-App: ' + t + (s.length ? ' – DE · ' + s.join(' · ') : '') + ' (Tafel)', u: NUETZ + 'KLA-Lern-Apps/index.html?a=Apps/' + f + '&tafel=1' }] }]);
});

function solo(a) {
  const name = a.label.replace(/ – an der Tafel starten \(Schüler per QR\)$/, '').replace(/ \(Quiz-Arena an der Tafel\)$/, '');
  return { u: a.k === 'app' ? a.u.replace('tafel=1', 'solo=1') : a.u + '&solo=1', label: name + ' – allein spielen', t: 'web', lang: a.lang, mt: a.mt, c: 'lernspiel', k: 'solo' };
}
let n = { app: 0, quiz: 0, solo: 0, fit: 0 };
for (const [key, e] of SRC) {
  const mo = MODS[key]; if (!mo) continue;
  const add = [];
  e.links.forEach(l => {
    const u = String(l.u);
    if (u.startsWith(NUETZ + 'KLA-Lern-Apps/index.html?') && /[?&]tafel=1/.test(u)) {
      const f = NUETZ + 'KLA-Lern-Apps/' + decodeURIComponent(u.match(/[?&]a=([^&]+)/)[1]);
      add.push({ u, label: l.l.replace(/ \(Tafel\)$/, '').replace(/ – (DE|\d Sprachen)\b.*$/, '') + ' – an der Tafel starten (Schüler per QR)', t: 'web', lang: appLangs(f), mt: mtime(f), c: 'weiteres', k: 'app' });
    } else if (u.startsWith(NUETZ + 'KLA-Quiz-Arena/index.html?quiz=') && !/[?&]solo=1/.test(u)) {
      const f = NUETZ + 'KLA-Quiz-Arena/' + decodeURIComponent(u.split('quiz=')[1]);
      add.push({ u, label: l.l.replace(/ \(Quiz-Arena, Tafel\)$/, '').replace(/ – (DE|EN|\d Sprachen)\b.*$/, '') + ' (Quiz-Arena an der Tafel)', t: 'web', lang: quizLangs(f), mt: mtime(f), c: 'weiteres', k: 'quiz' });
    }
  });
  if (!add.length) continue;
  /* dazu je ein Eintrag zum Alleine-Spielen – auch in der Schüleransicht sichtbar */
  add.slice().forEach(a => add.push(solo(a)));
  /* alte Einträge dieser Art ersetzen, neue vor die übrigen „weiteres“-Einträge setzen: erst Lern-App, dann Kahoot */
  mo.mats = mo.mats.filter(x => !add.some(a => a.u === x.u));
  add.sort((a, b) => (a.k === 'app' ? 0 : 1) - (b.k === 'app' ? 0 : 1));
  const at = mo.mats.findIndex(x => x.c === 'weiteres');
  add.forEach(a => { n[a.k]++; delete a.k; });
  mo.mats.splice(at < 0 ? mo.mats.length : at, 0, ...add);
}

/* Klassenspiele: wofür eignet sich das Spiel? */
const FIT = {
  S1: 'Gemischte Wiederholung über alle Lernfelder: LF 2 (Verkaufsgespräch) · LF 3 M 1–4 (Kassenbon, Wechselgeld, Barzahlung) · LF 4 M 7–8 (Regal) · LF 5 M 6 (Sonderangebot) · LF 6 M 4 (Lieferant) · LF 7 M 1 (Lieferschein), M 7 (MHD) · LF 8 M 1 (Inventur) · LF 9 M 6 (Rabatt) · LF 10 M 4–5 (Reklamation, Umtausch, Gewährleistung) · WiSo 1 M 2 (Ausbildungsvertrag), M 10 (Betriebsrat). Eigene Begriffe lassen sich für jedes Modul ergänzen.',
  S2: 'LF 3 M 1–6 (Kasse und Kassenbon, Kassieren, Bargeld und Falschgeld, Karte/Handy/Gutschein, Storno, Kassenabrechnung) · LF 10 M 2 (Kasse mit besonderen Situationen) · WPF Rechenfit M 6 (Kasse).',
  S3: 'LF 10 M 3 (Beschwerden), M 4 (Umtausch, Kulanz, Reklamation), M 5 (Rechte bei mangelhafter Ware) · LF 10 M 7 (Kundentypen) und M 10 (Fachgespräch-Generalprobe) · LF 2 M 12 (Beschwerden) · LF 7 M 4 (Rechte des Käufers).',
  S4: 'WiSo 1 M 1 (duales System), M 2–3 (Ausbildungsvertrag, Rechte und Pflichten), M 5 (Prüfung/IHK), M 8–9 (Tarifvertrag, Streik), M 10–11 (Betriebsrat, JAV) · WiSo 2 M 2–4 (Krankenkasse, Agentur für Arbeit), M 9 (Arbeitsgericht), M 10 (Gewerbeaufsicht) · WPF Lernfeld X M 4 (Behörden).',
  S5: 'Jedes Lernfeld und Modul – besonders zur Wiederholung vor Klausuren und für Verkürzer/Starke, die selbst ein Legespiel bauen.',
  S6: 'LF 4 M 1–11 (Verkaufsraum, Warenträger, Regalzonen, Preisauszeichnung) · LF 7 M 1–8 (Wareneingang, Lager, Warenpflege) · LF 1 M 13 (Mein Ausbildungsbetrieb) · Englisch E1 und E4 (Fotos auf Englisch benennen).',
  S7: 'Jedes Lernfeld und Modul – Fachbegriffe des Moduls eintragen; gut als Wiederholung oder Hausaufgabe.',
  S8: 'Vorlagen: LF 10 M 7 (Kundentypen) · LF 3 M 4 (Zahlungsarten) · WiSo 1 M 3 (Rechte und Pflichten Azubi) · LF 2 M 6 (Fragetechnik). Eigene Würfel für jedes Modul möglich.'
};
const SP = UEB.groups.find(g => g.id === 'SPIELE');
if (SP) SP.sections.forEach(s => s.modules.forEach(m => { if (FIT[m.id]) { m.fit = FIT[m.id]; n.fit++; } }));

fs.writeFileSync(up, 'window.UEB=' + JSON.stringify(UEB) + ';\n');
console.log('eingetragen:', JSON.stringify(n));
