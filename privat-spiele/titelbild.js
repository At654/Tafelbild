/* Selbst gezeichnetes Titelbild: Möwe Uschi klaut Karten am Leuchtturm. */
window.TITELBILD=(function(){
const karte=(x,y,d,f,n)=>`<g transform="translate(${x} ${y}) rotate(${d})"><rect x="-22" y="-32" width="44" height="64" rx="7" fill="#fff"/><rect x="-17" y="-27" width="34" height="54" rx="4" fill="${f}"/><text y="10" text-anchor="middle" font-size="30" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${n}</text></g>`;
const sterne=[[30,30],[80,62],[140,24],[205,50],[262,18],[330,70],[385,28],[356,112],[22,108]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.6:2.6}" fill="#fff" opacity=".8"/>`).join('');
return `<svg viewBox="0 0 400 330" role="img" aria-label="Eine dicke Möwe mit Sonnenbrille klaut Spielkarten vor einem Leuchtturm">
<rect width="400" height="330" rx="22" fill="#14264f"/>${sterne}
<circle cx="330" cy="62" r="26" fill="#ffe9a8"/><circle cx="341" cy="54" r="22" fill="#14264f"/>
<path d="M62 92 L0 60 L0 124 Z" fill="#ffe9a8" opacity=".22"/>
<g><path d="M48 250 L57 108 L83 108 L92 250 Z" fill="#fff"/><path d="M55 140 H85 L87 172 H53 Z M51 204 H89 L91 232 H49 Z" fill="#e0453a"/><rect x="55" y="80" width="30" height="28" fill="#ffd34d"/><path d="M50 80 L70 62 L90 80 Z" fill="#e0453a"/><rect x="50" y="104" width="40" height="7" fill="#27365e"/></g>
<path d="M0 248 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V330 H0 Z" fill="#1f6fb2"/>
<path d="M0 278 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V330 H0 Z" fill="#17598f"/>
<g class="moewe">
<rect x="196" y="262" width="72" height="44" rx="6" fill="#8a5a34"/><ellipse cx="232" cy="262" rx="36" ry="9" fill="#b07a4a"/>
<path d="M212 240 v22 m-10 0 h20 M250 240 v22 m-10 0 h20" stroke="#f29b1d" stroke-width="7" stroke-linecap="round" fill="none"/>
<path d="M150 196 L112 178 L134 214 L108 222 L160 226 Z" fill="#8d98ad"/>
<ellipse cx="222" cy="200" rx="84" ry="54" fill="#fff"/>
<circle cx="276" cy="140" r="46" fill="#fff"/><path d="M234 170 Q262 205 300 170 Z" fill="#fff"/>
<path d="M166 176 Q232 160 262 208 Q214 250 150 214 Z" fill="#b9c2d3"/><path d="M178 208 q30 16 62 10 M170 196 q34 12 70 6" stroke="#8d98ad" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M314 140 L372 156 Q372 172 356 168 L312 164 Z" fill="#f29b1d"/><circle cx="352" cy="160" r="4" fill="#e0453a"/>
<path d="M248 120 H320 V128 Q318 148 302 148 Q288 148 286 130 H280 Q278 148 264 148 Q250 148 248 120 Z" fill="#111"/><path d="M256 126 l10 0 M294 126 l10 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<path d="M262 96 q8 -22 18 -4 q8 -18 14 2" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
</g>
${karte(352,200,18,'#d93a3a','9')}${karte(316,228,-14,'#2e9e56','−1')}${karte(150,108,-24,'#8a4bc4','11')}
</svg>`;})();
