import pathlib
from _h import V, sprachhilfe_maumau
import json
v = V("basis/Sortiments-Mau-Mau.html", "LF4_M8_Regalzonen-Mau-Mau.html")
v.rep("<title>Sortiments-Mau-Mau</title>", "<title>Regalzonen-Mau-Mau – LF 4 Warenplatzierung</title>")
v.rep("NSP.kopf('🃏 Sortiments-Mau-Mau','LF 4 Sortiment · Warengruppen');", "NSP.kopf('🃏 Regalzonen-Mau-Mau','LF 4 · Modul 8 · Warenplatzierung');")
v.rep("NSP.hilfe('Sortiments-Mau-Mau',REGELN)", "NSP.hilfe('Regalzonen-Mau-Mau',REGELN)")
v.rep("titel:'🃏 Sortiments-Mau-Mau',intro:'Leg Karten ab: gleiche Warengruppe oder gleiche Preislage.", "titel:'🃏 Regalzonen-Mau-Mau',intro:'Leg Karten ab: gleiche Regalzone oder gleiche Preislage.")
v.rep("<b>Ware</b> mit <b>Warengruppe</b> (Farbe)", "<b>Ware</b> mit passender <b>Regalzone</b> (Farbe)")
v.rep("gleiche Warengruppe ODER gleiche Preislage", "gleiche Regalzone ODER gleiche Preislage")
v.rep("Welche Ware gehört in welche Warengruppe? Stelle dir das Regal im Supermarkt vor.", "Welche Ware gehört in welche Regalzone? 🙌 Reckzone (ganz oben) · 👀 Sichtzone (Augenhöhe, Markenware) · ✋ Greifzone (Hüfthöhe, Alltagsware) · ⬇️ Bückzone (unten, schwere Ware) · 🛒 Kassenzone (Quengelware).")
v.rep("du wünschst dir eine Warengruppe.", "du wünschst dir eine Regalzone.")
v.rep("gleiche Warengruppe oder gleiche Preislage nötig", "gleiche Regalzone oder gleiche Preislage nötig")
v.rep("Welche Warengruppe wünschst du dir?", "Welche Regalzone wünschst du dir?")
GR="var GR={r:{n:'Reckzone',c:'#0891b2',ic:'🙌'},s:{n:'Sichtzone',c:'#2563eb',ic:'👀'},g:{n:'Greifzone',c:'#16a34a',ic:'✋'},b:{n:'Bückzone',c:'#b45309',ic:'⬇️'},k:{n:'Kassenzone',c:'#db2777',ic:'🛒'}};\n"
W={
"r":[["🎄","Weihnachtsdeko",1],["🎈","Luftballons",1],["🕯️","Kerzen",1],["🎁","Geschenkpapier",1],["👒","Strohhut",2],["🧻","Küchenrolle 12er",2],["🍽️","Partyteller",1],["🪅","Konfetti",1]],
"s":[["🌸","Markenparfüm",3],["☕","Markenkaffee",2],["🕶️","Sonnenbrille",3],["🍫","Praline",2],["🫒","Olivenöl",3],["📱","Handyhülle",2],["🧴","Premium-Shampoo",2],["⌚","Armbanduhr",3]],
"g":[["🥛","Milch",1],["🍞","Brot",1],["🍝","Nudeln",1],["🪥","Zahnpasta",1],["🧈","Butter",1],["🍚","Reis",1],["🥚","Eier",2],["🍯","Honig",2]],
"b":[["💧","Wasserkasten",2],["🐱","Katzenstreu",2],["🧺","Waschpulver",3],["🥔","Kartoffelsack",2],["🐕","Hundefutter",3],["🪴","Blumenerde",2],["👶","Windel-Großpack",3],["🥤","Getränkekiste",2]],
"k":[["🍬","Bonbons",1],["🍫","Schokoriegel",1],["🔋","Batterien",1],["📰","Zeitschrift",1],["🍭","Lutscher",1],["🩹","Pflaster",1],["🐻","Fruchtgummi",1],["🖊️","Kugelschreiber",1]]}
v.span("var GR={", "var app=document.getElementById('app'),G;", GR+"var W="+json.dumps(W,ensure_ascii=False)+";\n")
v.rep("['f','t','e','d'].forEach(function(g){", "['r','s','g','b'].forEach(function(g){")
v.rep("var best=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a];})[0]||'f';", "var best=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a];})[0]||'g';")
T = pathlib.Path(__file__).parent / "tr"
exec(open(T/"mau_rules.py",encoding="utf-8").read())
sprachhilfe_maumau(v, T/"mau_words.txt", MR, ["vi","ar","tr","es","pt","ru"], "r")
v.save()
