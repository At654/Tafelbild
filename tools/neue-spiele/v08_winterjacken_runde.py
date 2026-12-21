from _h import V
v = V("basis/Handels-Runde.html", "LF9_M7_Winterjacken-Runde.html")
v.rep("<title>Handels-Runde – Markt und Preis</title>", "<title>Winterjacken-Runde – LF 9 Preisgestaltung</title>")
v.rep("NSP.kopf('🏪 Handels-Runde','WiSo · Markt und Preis · LF 1 / LF 9 · Gewinn');", "NSP.kopf('🧥 Winterjacken-Runde','LF 9 · Modul 7 · Preisgestaltung & Gewinn');")
v.rep("NSP.hilfe('Handels-Runde',REGELN)", "NSP.hilfe('Winterjacken-Runde',REGELN)")
v.rep("die <b>Thermosflasche „Frosti“</b>", "die <b>Winterjacke „Polar“</b>")
v.rep("Eine Influencerin zeigt „Frosti“.", "Eine Influencerin trägt „Polar“.")
v.rep("Einkauf: <b>8 € pro Stück</b>. Fixkosten: <b>40 € pro Woche</b> (Miete, Strom). Nicht verkaufte Flaschen kosten <b>0,50 € Lagerkosten</b> pro Stück.", "Einkauf: <b>30 € pro Jacke</b>. Fixkosten: <b>150 € pro Woche</b> (Miete, Strom, Personal). Nicht verkaufte Jacken kosten <b>2 € Lagerkosten</b> pro Stück.")
v.rep("var EK=800,FIX=4000,LAGER=50,START=30000;", "var EK=3000,FIX=15000,LAGER=200,START=100000;")
v.s = v.s.replace("Flaschen","Jacken").replace("Flasche","Jacke")
v.rep("Thermosflasche","Winterjacke",0) if "Thermosflasche" in v.s else None
EV = """var EREIGNISSE=[
 {t:'❄️ Kälteeinbruch',d:'Über Nacht wird es eisig – viele Kunden brauchen jetzt eine warme Jacke.',f:1.5,hi:2,lim:99},
 {t:'🍂 Milder Herbst',d:'Es bleibt warm. Kaum jemand denkt an Winterjacken.',f:.7,hi:-2,lim:99},
 {t:'🚚 Streik beim Spediteur',d:'Jedes Geschäft kann nur höchstens 20 Jacken bestellen.',f:1,hi:0,lim:20},
 {t:'📱 Influencer-Hype',d:'Eine Influencerin trägt „Polar“. Mehr Kunden, höhere Zahlungsbereitschaft.',f:1.6,hi:3,lim:99},
 {t:'🏷️ Black Friday',d:'Alle suchen Schnäppchen. Viele Kunden, aber sie achten stark auf den Preis.',f:1.5,hi:-3,lim:99},
 {t:'💻 Preisvergleichsportal',d:'Kunden vergleichen im Internet und achten stark auf den Preis.',f:1.1,hi:-3,lim:99},
 {t:'🌧️ Dauerregen',d:'Schlechtes Wetter: weniger Kunden kommen in die Stadt.',f:.8,hi:0,lim:99},
 {t:'🎄 Weihnachtsgeschäft',d:'Geschenke! Viele Kunden – gute Zeit für den Verkauf.',f:1.4,hi:2,lim:99},
 {t:'😐 Ganz normale Woche',d:'Kein besonderes Ereignis.',f:1,hi:0,lim:99}];
"""
v.span("var EREIGNISSE=[", "var app=document.getElementById('app'),G;", EV)
v.rep("titel:'🏪 Handels-Runde',intro:'Eure Geschäfte verkaufen dieselbe Ware. Entscheidet Menge und Preis – das billigste Geschäft verkauft zuerst. Wer macht den größten Gewinn?'", "titel:'🧥 Winterjacken-Runde',intro:'Eure Modegeschäfte verkaufen dieselbe Winterjacke. Entscheidet Menge und Preis – das billigste Geschäft verkauft zuerst. Wer macht den größten Gewinn?'")
v.rep("var N=Math.round(55*e.f),lo=600,hi=1700+e.hi*100;", "var N=Math.round(36*e.f),lo=4500,hi=11000+e.hi*500;")
v.rep("Math.min(max,60)", "Math.min(max,40)")
v.rep("Math.min(20,max)", "Math.min(12,max)", 2) if v.s.count("Math.min(20,max)")>=1 else None
v.rep("money(1200)", "money(7000)")
v.rep('max="2400" step="50" value="1200"', 'max="12000" step="250" value="7000"')
v.rep('<div class="big" id="vm">20</div>', '<div class="big" id="vm">12</div>')
v.rep("(Streik, Schulanfang …)", "(Streik, Kälteeinbruch …)")
v.save()
