"""Baut Deutschland_verstehen_Tafel.html (Smartboard-Präsentation). Texte kommen aus bauen.py, Fotos von Unsplash (bilder/)."""
import base64, json, pathlib, re, sys
import ton

hier = pathlib.Path(__file__).resolve().parent
quelle = (hier / "bauen.py").read_text(encoding="utf-8")
ns = {}
exec(quelle[:quelle.index("\nCSS =")], ns)
K = ns["K"]

# je Thema: Kachel-Symbol, 5 Piktogramme, 3 Antworten (de, vi), Nummer der richtigen
Z = [
("🎓", "🏫🏪 ✍️ 📒 🏛️ 🥇", [("In der Berufsschule und im Betrieb", "Ở trường nghề và ở công ty"), ("Nur in der Berufsschule", "Chỉ ở trường nghề"), ("Nur im Betrieb", "Chỉ ở công ty")], 0),
("🤝", "👩‍💼 🧒 📛 👥 🚫", [("„Hi, was brauchst du?“", "“Chào, bạn cần gì?”"), ("„Guten Tag! Kann ich Ihnen helfen?“", "“Xin chào! Tôi giúp gì được cho quý khách?”"), ("Nichts sagen und warten", "Không nói gì, chỉ đợi")], 1),
("💬", "🙅 💡 👀 📏 ❓", [("Nur nicken und lächeln", "Chỉ gật đầu và mỉm cười"), ("Weggehen", "Bỏ đi"), ("„Entschuldigung, können Sie das bitte wiederholen?“", "“Xin lỗi, quý khách nhắc lại được không?”")], 2),
("♻️", "💶 🔄 🗑️ 🫧 🧾", [("Geld extra für Flasche oder Dose. Man bekommt es zurück.", "Tiền trả thêm cho vỏ chai hoặc lon. Được hoàn lại."), ("Ein Rabatt an der Kasse", "Giảm giá ở quầy"), ("Eine Steuer, die man nicht zurückbekommt", "Một loại thuế không được hoàn")], 0),
("🔞", "🚫 🍺 🥃 🚬 🪪", [("„Kein Problem, hier bitte.“", "“Không sao, đây ạ.”"), ("„Ohne Ausweis darf ich Ihnen das nicht verkaufen.“", "“Không có giấy tờ, tôi không được bán.”"), ("„Kommen Sie morgen wieder.“", "“Mai quay lại nhé.”")], 1),
("💳", "💵 🏦 📅 📲 🎁", [("Es gibt keinen Unterschied.", "Không khác gì nhau."), ("girocard geht nur online.", "girocard chỉ dùng trên mạng."), ("girocard: Geld geht direkt vom Konto. Kreditkarte: später.", "girocard trừ tiền ngay, thẻ tín dụng trừ sau.")], 2),
("🔁", "✅ 🤗 ❌ 🔧 🌐", [("Reklamation: Die Ware hat einen Fehler.", "Khiếu nại: hàng có lỗi."), ("Umtausch aus Kulanz", "Đổi hàng vì thiện chí"), ("Gar nichts, Pech gehabt", "Không làm gì cả")], 0),
("🚪", "🔒 🎉 🏷️ 🧴 🌳", [("Eine Apotheke", "Hiệu thuốc"), ("Ein Geschäft für Körperpflege, Putzmittel, Babysachen", "Cửa hàng đồ chăm sóc cơ thể, tẩy rửa, em bé"), ("Ein Restaurant", "Nhà hàng")], 1),
("🖼️", "🌾 🧵 🏃 🙇 🐦", [("Ware, die sich sehr gut verkauft, heißt „Renner“.", "Hàng bán rất chạy gọi là “Renner”."), ("Ein „Renner“ ist ein Sportschuh.", "“Renner” là giày thể thao."), ("Ein „Renner“ ist ein schneller Kunde.", "“Renner” là khách đi nhanh.")], 0),
("🛍️", "🔒 📆 🎪 📈 😓", [("Weil alles gratis ist", "Vì mọi thứ miễn phí"), ("Weil sonntags die Läden normalerweise zu sind", "Vì bình thường Chủ nhật cửa hàng đóng cửa"), ("Weil nur Kinder einkaufen dürfen", "Vì chỉ trẻ em được mua")], 1),
("👦", "😊 🙅 👶 🪙 👨‍👩‍👧", [("Ja, immer", "Được, luôn luôn"), ("Ja, wenn es 50 € dabei hat", "Được, nếu có 50 €"), ("Nein, unter 7 Jahren nicht", "Không, dưới 7 tuổi thì không")], 2),
("🎄", "🥓 🪙 🎁 🕯️ 🎅", [("Wurst oder Käse in dünnen Scheiben", "Xúc xích hoặc phô mai thái lát"), ("Ein Zuschlag beim Preis", "Phụ phí vào giá"), ("Ein Weihnachtsgeschenk", "Quà Giáng sinh")], 0),
("🚚", "🗺️ 🇩🇰 💸 📦 🧱", [("Weil sie dort arbeiten", "Vì họ làm việc ở đó"), ("Weil manche Waren dort billiger sind", "Vì một số hàng ở đó rẻ hơn"), ("Weil es in Dänemark keine Läden gibt", "Vì Đan Mạch không có cửa hàng")], 1),
("✏️", "🔍 🏭 🤝 👁️ ⚠️", [("Kunde und Verkäufer", "Khách và người bán"), ("Schüler und Lehrer", "Học sinh và giáo viên"), ("Arbeitgeber und Gewerkschaft", "Giới chủ và công đoàn")], 2),
]
assert len(K) == len(Z)

themen = []
for i, (k, z) in enumerate(zip(K, Z), 1):
    t, tv, s, sv, zeilen, satz, satzv, f, fv = k
    bild = base64.b64encode((hier / "bilder" / f"{i}.jpg").read_bytes()).decode()
    symbol, piktos, antworten, richtig = z
    piktos = piktos.split()
    assert len(piktos) == len(zeilen) == 5, (t, piktos)
    m = re.search(r" \(((?:Lehrbuch|Arbeitsheft) S\. [^)]*)\)$", s)
    seite, s = (m[1], s[:m.start()]) if m else ("", s)
    if i == 8: seite = "Arbeitsheft S. 35–37"
    themen.append(dict(seite=seite, t=t, tv=tv, s=s, sv=sv, z=zeilen, satz=satz, satzv=satzv, f=f, fv=fv,
                       sym=symbol, p=piktos, a=antworten, r=richtig, bild="data:image/jpeg;base64," + bild))

wurzel = hier.parents[1]
texte = []
for d in themen:
    texte += [d["s"], d["satz"], d["f"]] + [z[0] for z in d["z"]] + [a[0] for a in d["a"]]
audio = ton.vertonen(texte, sys.argv[1] if len(sys.argv) > 1 else None)
html = (hier / "vorlage.html").read_text(encoding="utf-8")
html = html.replace("/*TOUCH*/", (wurzel / "ipad_touch.css").read_text(encoding="utf-8"))
html = html.replace("/*DATEN*/", json.dumps(themen, ensure_ascii=False).replace("</", "<\\/"))
html = html.replace("/*TON*/", json.dumps(audio, ensure_ascii=False))
(wurzel / "materials" / "nützliches" / "Deutschland-verstehen" / "index.html").write_text(html, encoding="utf-8")
