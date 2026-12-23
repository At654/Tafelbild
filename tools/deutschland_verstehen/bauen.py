"""Baut Deutschland_verstehen_Karten.html (eine A4-Seite je Thema, Deutsch/Vietnamesisch)."""
import html, pathlib

# Titel, Titel_vi, Situation, Situation_vi, Zeilen[(de, vi)], Satz, Satz_vi, Frage, Frage_vi
K = [
("Ausbildung, IHK und Noten", "Học nghề, IHK và điểm số",
 "Lan bekommt in der Berufsschule eine 1. Ist das gut oder schlecht?",
 "Lan được điểm 1 ở trường nghề. Đó là điểm tốt hay xấu?",
 [("Die Ausbildung hat <b>zwei Lernorte</b>: den Betrieb und die Berufsschule. Das heißt <b>duales System</b>.", "Học nghề có <b>hai nơi học</b>: công ty và trường nghề. Đây gọi là <b>hệ thống kép</b>."),
  ("Du hast einen <b>Ausbildungsvertrag</b> mit dem Betrieb.", "Bạn ký <b>hợp đồng học nghề</b> với công ty."),
  ("Im <b>Berichtsheft</b> schreibst du, was du gelernt hast.", "Bạn ghi vào <b>sổ báo cáo học nghề</b> những gì đã học."),
  ("Die <b>IHK</b> (Industrie- und Handelskammer) macht die Prüfungen.", "<b>IHK</b> (Phòng Công nghiệp và Thương mại) tổ chức các kỳ thi."),
  ("Noten: <b>1 ist die beste</b> Note, 6 ist die schlechteste.", "Điểm: <b>1 là điểm cao nhất</b>, 6 là điểm thấp nhất.")],
 "Ich mache eine Ausbildung zur Verkäuferin / zum Verkäufer.", "Tôi đang học nghề bán hàng.",
 "Wo lernst du in der Ausbildung?", "Trong thời gian học nghề, bạn học ở đâu?"),
("Sie oder du?", "Dùng “Sie” hay “du”?",
 "Eine Kundin, etwa 50 Jahre alt, sucht den Kaffee. Wie sprichst du sie an?",
 "Một khách hàng khoảng 50 tuổi đang tìm cà phê. Bạn xưng hô với bà ấy thế nào?",
 [("Erwachsene Kunden: immer <b>Sie</b>.", "Khách hàng người lớn: luôn dùng <b>Sie</b>."),
  ("Kinder: <b>du</b>. Jugendliche ab etwa 16 Jahren: <b>Sie</b>.", "Trẻ em: <b>du</b>. Thiếu niên từ khoảng 16 tuổi: <b>Sie</b>."),
  ("Mit Namen: <b>Frau</b> oder <b>Herr</b> + <b>Familienname</b> (nicht Vorname).", "Khi gọi tên: <b>Frau</b> (bà/chị) hoặc <b>Herr</b> (ông/anh) + <b>họ</b> (không dùng tên riêng)."),
  ("Im Team sagen viele „du“. Warte, bis man es dir anbietet, oder frag.", "Trong nhóm làm việc nhiều người dùng “du”. Hãy đợi họ đề nghị, hoặc hỏi trước."),
  ("„Du“ zu einem fremden Erwachsenen ist unhöflich.", "Dùng “du” với người lớn không quen là bất lịch sự.")],
 "Guten Tag, kann ich Ihnen helfen?", "Xin chào, tôi có thể giúp gì cho quý khách?",
 "Schreib auf: Wie begrüßt du eine erwachsene Kundin?", "Hãy viết: bạn chào một khách hàng nữ người lớn thế nào?"),
("Höflich, aber klar sprechen", "Nói lịch sự nhưng rõ ràng",
 "Ein Kunde will etwas, das du nicht machen darfst. Was tust du?",
 "Khách muốn một điều mà bạn không được phép làm. Bạn làm gì?",
 [("In Deutschland darf man freundlich <b>Nein</b> sagen.", "Ở Đức, bạn được phép nói <b>Không</b> một cách lịch sự."),
  ("Erst Verständnis, dann der Grund, dann eine <b>Lösung</b>.", "Trước tiên thông cảm, rồi nêu lý do, rồi đưa ra <b>giải pháp</b>."),
  ("<b>Blickkontakt</b> ist höflich und zeigt Interesse.", "<b>Nhìn vào mắt</b> là lịch sự và thể hiện sự quan tâm."),
  ("Halte <b>Abstand</b>: etwa eine Armlänge oder mehr.", "Giữ <b>khoảng cách</b>: khoảng một cánh tay hoặc hơn."),
  ("Nicht verstanden? <b>Nachfragen</b> ist gut. Nicht nur nicken.", "Chưa hiểu? <b>Hỏi lại</b> là tốt. Đừng chỉ gật đầu.")],
 "Es tut mir leid, das geht leider nicht. Aber ich kann Ihnen … anbieten.", "Tôi xin lỗi, việc đó không được. Nhưng tôi có thể đề nghị quý khách …",
 "Du hast den Kunden nicht verstanden. Was sagst du?", "Bạn không hiểu khách nói gì. Bạn sẽ nói gì?"),
("Das Pfand", "Tiền đặt cọc vỏ chai",
 "Eine Kundin kauft eine Flasche Wasser. Auf dem Schild steht 0,49 €. An der Kasse bezahlt sie 0,74 €. Warum?",
 "Một khách hàng mua một chai nước. Trên bảng giá ghi 0,49 €. Ở quầy thu ngân, khách trả 0,74 €. Tại sao?",
 [("Pfand ist Geld <b>extra</b> für die Flasche oder Dose.", "Pfand là tiền trả <b>thêm</b> cho vỏ chai hoặc lon."),
  ("Du bringst die leere Flasche zurück. Dann bekommst du das Geld wieder.", "Khi trả lại vỏ chai rỗng, bạn được nhận lại số tiền đó."),
  ("<b>Einweg:</b> einmal benutzen, dann recyceln. Pfand: 25 Cent.", "<b>Einweg:</b> dùng một lần rồi tái chế. Tiền cọc: 25 xu."),
  ("<b>Mehrweg:</b> waschen und wieder füllen. Pfand oft 8 oder 15 Cent.", "<b>Mehrweg:</b> được rửa sạch và đóng lại nhiều lần. Tiền cọc thường là 8 hoặc 15 xu."),
  ("Der <b>Pfandautomat</b> gibt einen <b>Pfandbon</b>. An der Kasse gibt es dafür Geld.", "<b>Máy trả vỏ chai</b> in ra một <b>phiếu</b>. Đưa phiếu ở quầy thu ngân để nhận tiền.")],
 "Dazu kommen 25 Cent Pfand.", "Cộng thêm 25 xu tiền cọc vỏ chai.",
 "Erkläre einem Kunden auf Deutsch: Was ist Pfand?", "Hãy giải thích cho khách bằng tiếng Đức: Pfand là gì?"),
("Jugendschutz", "Bảo vệ thanh thiếu niên",
 "Ein 17-Jähriger will eine Flasche Wodka kaufen. Darfst du sie verkaufen?",
 "Một người 17 tuổi muốn mua một chai vodka. Bạn có được bán không?",
 [("Unter 16 Jahren: <b>kein Alkohol</b>.", "Dưới 16 tuổi: <b>không được mua đồ uống có cồn</b>."),
  ("Ab 16: <b>Bier, Wein, Sekt</b>.", "Từ 16 tuổi: <b>bia, rượu vang, vang nổ</b>."),
  ("Ab 18: <b>Schnaps (Branntwein)</b>, auch in Mixgetränken und Pralinen.", "Từ 18 tuổi: <b>rượu mạnh</b>, kể cả trong đồ uống pha và sô-cô-la nhân rượu."),
  ("Ab 18: <b>Zigaretten und E-Zigaretten</b>.", "Từ 18 tuổi: <b>thuốc lá và thuốc lá điện tử</b>."),
  ("Unsicher? Lass dir den <b>Ausweis</b> zeigen. Ohne Ausweis: nicht verkaufen.", "Không chắc? Yêu cầu xem <b>giấy tờ tùy thân</b>. Không có giấy tờ: không bán.")],
 "Darf ich bitte Ihren Ausweis sehen?", "Tôi có thể xem giấy tờ tùy thân của quý khách không?",
 "Ein Kunde hat keinen Ausweis dabei. Was sagst du?", "Khách không mang giấy tờ. Bạn nói gì?"),
("Bezahlen an der Kasse", "Thanh toán tại quầy thu ngân",
 "Ein Kunde sagt: „Mit Karte, bitte.“ Welche Karte kann das sein?",
 "Khách nói: “Trả bằng thẻ.” Đó có thể là thẻ gì?",
 [("Viele Kunden bezahlen noch <b>bar</b> mit Scheinen und Münzen.", "Nhiều khách vẫn trả <b>tiền mặt</b> bằng tiền giấy và tiền xu."),
  ("<b>girocard:</b> Das Geld geht direkt vom Konto ab.", "<b>girocard:</b> tiền được trừ thẳng từ tài khoản."),
  ("<b>Kreditkarte:</b> Das Geld wird später abgebucht.", "<b>Thẻ tín dụng:</b> tiền được trừ sau."),
  ("<b>Kontaktlos:</b> Karte oder Handy an das Gerät halten, manchmal mit <b>PIN</b>.", "<b>Không tiếp xúc:</b> đưa thẻ hoặc điện thoại lại gần máy, đôi khi phải nhập <b>mã PIN</b>."),
  ("<b>Gutschein:</b> Mit ihm bezahlt man Ware. Er gilt meist 3 Jahre.", "<b>Phiếu quà tặng:</b> dùng để mua hàng, thường có hạn 3 năm.")],
 "Zahlen Sie bar oder mit Karte?", "Quý khách trả tiền mặt hay bằng thẻ?",
 "Was ist der Unterschied zwischen girocard und Kreditkarte?", "girocard và thẻ tín dụng khác nhau thế nào?"),
("Umtausch oder Reklamation?", "Đổi hàng hay khiếu nại?",
 "Eine Kundin will einen Pullover zurückgeben. Er ist nicht kaputt, die Farbe gefällt ihr nicht.",
 "Một khách muốn trả lại áo len. Áo không hỏng, chỉ là khách không thích màu.",
 [("Ware <b>ohne Fehler</b>: Im Laden gibt es <b>kein Recht</b> auf Umtausch.", "Hàng <b>không lỗi</b>: mua ở cửa hàng thì khách <b>không có quyền</b> đòi đổi."),
  ("Viele Geschäfte tauschen trotzdem um. Das heißt <b>Kulanz</b>.", "Nhiều cửa hàng vẫn đổi. Đó gọi là <b>Kulanz</b> (thiện chí)."),
  ("Ware <b>mit Fehler</b>: <b>Reklamation</b>. Der Kunde hat Rechte, meist 2 Jahre lang.", "Hàng <b>có lỗi</b>: <b>khiếu nại</b>. Khách có quyền, thường trong 2 năm."),
  ("Zuerst: <b>reparieren</b> oder <b>neue Ware</b> liefern.", "Trước tiên: <b>sửa chữa</b> hoặc <b>giao hàng mới</b>."),
  ("<b>Online</b> gekauft: meist 14 Tage <b>Widerruf</b>, auch ohne Fehler.", "Mua <b>trực tuyến</b>: thường được <b>hủy trong 14 ngày</b>, kể cả khi hàng không lỗi.")],
 "Aus Kulanz tauschen wir den Pullover um. Haben Sie den Kassenbon?", "Chúng tôi đổi áo vì thiện chí. Quý khách có hóa đơn không?",
 "Der Pullover hat ein Loch. Ist das Umtausch oder Reklamation?", "Áo len bị thủng. Đó là đổi hàng hay khiếu nại?"),
("Geschäfte und der Sonntag", "Các loại cửa hàng và ngày Chủ nhật",
 "Am Sonntag will eine Familie einkaufen. Der Supermarkt ist zu. Warum?",
 "Chủ nhật, một gia đình muốn đi mua sắm. Siêu thị đóng cửa. Tại sao?",
 [("Am <b>Sonntag</b> sind die meisten Geschäfte <b>geschlossen</b>. Das ist ein Gesetz.", "<b>Chủ nhật</b> hầu hết cửa hàng <b>đóng cửa</b>. Đó là luật."),
  ("<b>Verkaufsoffener Sonntag:</b> an wenigen Sonntagen darf man öffnen.", "<b>Chủ nhật mở bán:</b> chỉ một vài Chủ nhật được phép mở cửa."),
  ("<b>Discounter</b> (z. B. Aldi, Lidl): wenig Auswahl, niedrige Preise.", "<b>Discounter</b> (ví dụ Aldi, Lidl): ít lựa chọn, giá rẻ."),
  ("<b>Drogerie:</b> Körperpflege, Putzmittel, Babysachen. Keine Apotheke.", "<b>Drogerie:</b> đồ chăm sóc cơ thể, chất tẩy rửa, đồ em bé. Không phải hiệu thuốc."),
  ("<b>„Grüne Wiese“:</b> große Märkte am Stadtrand, keine echte Wiese.", "<b>“Grüne Wiese”</b> (nghĩa đen: bãi cỏ xanh): siêu thị lớn ở ngoại ô, không phải bãi cỏ thật.")],
 "Am Sonntag haben wir geschlossen.", "Chủ nhật chúng tôi đóng cửa.",
 "Was ist eine Drogerie?", "Drogerie là gì?"),
]

CSS = """@page{size:A4;margin:14mm}body{font-family:"DejaVu Sans",Arial,sans-serif;font-size:10.5pt;line-height:1.4;color:#111;max-width:190mm;margin:auto;padding:8px}
h1{font-size:16pt;margin:0 0 6px}table{border-collapse:collapse;width:100%;margin:6px 0}th,td{border:1px solid #999;padding:5px 7px;vertical-align:top;text-align:left;width:50%}th{background:#e8eef5}
.vi{color:#1f4e79}.box{border:2px solid #1f4e79;border-radius:8px;padding:7px 10px;margin:9px 0}.z{border-bottom:1px solid #888;height:24px}.k{break-after:page}.k:last-child{break-after:auto}"""

def vi(t):
    return f'<span class="vi" lang="vi">{t}</span>'

seiten = []
for n, (t, tv, s, sv, zeilen, satz, satzv, f, fv) in enumerate(K, 1):
    rows = "".join(f'<tr><td>{d}</td><td lang="vi">{v}</td></tr>' for d, v in zeilen)
    seiten.append(f"""<section class="k"><p>Deutschland verstehen · Karte {n} · Name: ______________________</p>
<h1>{t}<br>{vi(tv)}</h1>
<div class="box"><b>Situation:</b> {s}<br>{vi('<b>Tình huống:</b> ' + sv)}</div>
<table><tr><th>Deutsch</th><th lang="vi">Tiếng Việt</th></tr>{rows}</table>
<div class="box"><b>Und in Vietnam?</b> {vi('Còn ở Việt Nam thì sao? (Em có thể viết bằng tiếng Việt.)')}<div class="z"></div><div class="z"></div></div>
<div class="box"><b>Dein Satz im Betrieb:</b> „{satz}“<br>{vi('Nghĩa là: “' + satzv + '”')}</div>
<div class="box"><b>Check:</b> {f}<br>{vi(fv)}<div class="z"></div><div class="z"></div></div></section>""")

ziel = pathlib.Path(__file__).resolve().parents[2] / "Deutschland_verstehen_Karten.html"
ziel.write_text('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
                f'<title>Deutschland verstehen – Karten DE/VI</title><style>{CSS}</style></head><body>{"".join(seiten)}</body></html>', encoding="utf-8")
