"""Zeichen der vier Varianten (Originaldateien in originale/, Rest vereinfacht gezeichnet, viewBox 100x100).
Je Zeichen: (Name, SVG, Bedeutung, Namen [VI,PT,AR,ES,UK,RU,TR], Bedeutungen [VI,PT,AR,ES,UK,RU,TR])."""

import base64, pathlib
from ru_tr import RU_TR
def original(name,x=0,w=100):
    d=base64.b64encode((pathlib.Path(__file__).parent/"originale"/(name+".svg")).read_bytes()).decode()
    return f'<image x="{x}" y="{x}" width="{w}" height="{w}" href="data:image/svg+xml;base64,{d}"/>'

def text(x,y,s,size,fill="#000",extra=""):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" {extra}>{s}</text>'
def linie(d,farbe="#000",w=6,fill="none"):
    return f'<path d="{d}" fill="{fill}" stroke="{farbe}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def kreis(x,y,r,fill): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'
def rechteck(x,y,w,h,fill,rx=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"/>'

# ---------- A: Umwelt- und Gütezeichen ----------
def stern(x,y): return text(x,y,"★",9,"#fff")
A=[
("Recycling-Code 04 PE-LD",
 linie("M36 30 L50 10 L66 34 M76 48 L88 66 L60 70 M40 70 L12 66 L28 40 M66 34 l-13 -2 M66 34 l2 -13 M60 70 l9 -10 M60 70 l10 9 M28 40 l1 13 M28 40 l-12 6","#16803c",7)+text(50,56,"04",24)+text(50,95,"PE-LD",19),
 "Folie aus PE-LD: sortenrein recyceln.",
 ["Mã tái chế 04","Código de reciclagem 04","رمز التدوير ٠٤","Código de reciclaje 04","Код переробки 04"],
 ["Màng PE-LD: tái chế riêng theo loại.","Película PE-LD: reciclar separada por material.","غلاف PE-LD: يعاد تدويره مفروزًا حسب النوع.","Lámina PE-LD: reciclar separada por material.","Плівка PE-LD: переробляти окремо."]),
("Blauer Engel",
 kreis(50,50,47,"#1668b3")+kreis(50,50,37,"#fff")+kreis(50,31,8,"#1668b3")+linie("M50 42 V66 M50 66 L40 80 M50 66 L60 80 M50 48 C38 46 28 38 26 28 M50 48 C62 46 72 38 74 28","#1668b3",7),
 "Umweltzeichen: Das Produkt ist umweltfreundlich.",
 ["Thiên thần xanh","Anjo Azul","الملاك الأزرق","Ángel Azul","Блакитний ангел"],
 ["Nhãn môi trường: sản phẩm thân thiện với môi trường.","Rótulo ecológico: o produto é amigo do ambiente.","علامة بيئية: المنتج صديق للبيئة.","Etiqueta ecológica: el producto respeta el medio ambiente.","Екологічний знак: продукт безпечний для довкілля."]),
("Bio-Siegel",
 '<path d="M27 8 H73 L96 50 L73 92 H27 L4 50 Z" fill="#fff" stroke="#3a9a2e" stroke-width="7"/>'+text(50,60,"Bio",34,"#111")+text(50,77,"nach EG-Öko",9,"#3a9a2e"),
 "Deutsches Siegel für Lebensmittel aus Öko-Landbau.",
 ["Nhãn Bio của Đức","Selo Bio alemão","ختم Bio الألماني","Sello Bio alemán","Німецький знак Bio"],
 ["Nhãn của Đức cho thực phẩm hữu cơ.","Selo alemão para alimentos biológicos.","ختم ألماني للأغذية العضوية.","Sello alemán para alimentos ecológicos.","Німецький знак для органічних продуктів."]),
("EU-Bio-Logo",
 rechteck(3,18,94,64,"#8cbf26",4)+"".join(stern(x,y) for x,y in [(16,55),(28,43),(42,35),(57,32),(72,35),(85,41),(74,53),(63,63),(50,70),(38,68),(27,65)])+linie("M16 55 C40 46 60 46 86 40","#fff",2),
 "EU-Zeichen für Bio-Lebensmittel (Blatt aus Sternen).",
 ["Logo Bio của EU","Logótipo Bio da UE","شعار العضوية الأوروبي","Logotipo ecológico de la UE","Біо-логотип ЄС"],
 ["Dấu của EU cho thực phẩm hữu cơ (chiếc lá bằng sao).","Símbolo da UE para alimentos biológicos (folha de estrelas).","رمز الاتحاد الأوروبي للأغذية العضوية (ورقة من النجوم).","Símbolo de la UE para alimentos ecológicos (hoja de estrellas).","Знак ЄС для органічних продуктів (листок із зірок)."]),
("Grüner Punkt",
 kreis(50,50,46,"#8cc63f")+'<path d="M50 4 A46 46 0 0 0 50 96 C28 88 24 62 40 48 C54 36 74 40 92 30 A46 46 0 0 0 50 4 Z" fill="#00703c"/>'+linie("M20 74 C24 40 56 30 92 30","#fff",5),
 "Der Hersteller bezahlt für das Recycling der Verpackung.",
 ["Chấm xanh","Ponto Verde","النقطة الخضراء","Punto Verde","Зелена крапка"],
 ["Nhà sản xuất trả tiền tái chế bao bì.","O fabricante paga a reciclagem da embalagem.","الشركة المصنعة تدفع تكلفة تدوير العبوة.","El fabricante paga el reciclaje del envase.","Виробник платить за переробку упаковки."]),
("Fairtrade",
 rechteck(10,3,80,94,"#111",10)+'<path d="M50 14 A28 28 0 0 0 50 70 C38 60 38 46 50 40 C62 34 62 22 50 14 Z" fill="#8cc63f"/><path d="M50 14 C62 22 62 34 50 40 C38 46 38 60 50 70 A28 28 0 0 0 50 14 Z" fill="#00a3e0"/>'+kreis(58,27,6,"#111")+text(50,88,"FAIRTRADE",12,"#fff"),
 "Fairer Handel: bessere Preise für die Bauern.",
 ["Thương mại công bằng","Comércio justo","التجارة العادلة","Comercio justo","Чесна торгівля"],
 ["Thương mại công bằng: nông dân được giá tốt hơn.","Comércio justo: melhores preços para os agricultores.","تجارة عادلة: أسعار أفضل للمزارعين.","Comercio justo: mejores precios para los agricultores.","Чесна торгівля: кращі ціни для фермерів."]),
("GS-Zeichen",
 rechteck(6,6,88,88,"#fff")+'<rect x="6" y="6" width="88" height="88" fill="none" stroke="#111" stroke-width="5"/>'+text(50,55,"GS",44)+text(50,72,"geprüfte",12)+text(50,86,"Sicherheit",12),
 "Geprüfte Sicherheit: Eine unabhängige Stelle hat geprüft.",
 ["Dấu GS","Marca GS","علامة GS","Marca GS","Знак GS"],
 ["An toàn đã kiểm định bởi cơ quan độc lập.","Segurança testada por uma entidade independente.","أمان مفحوص من جهة مستقلة.","Seguridad comprobada por un organismo independiente.","Безпеку перевірила незалежна установа."]),
("CE-Zeichen",
 rechteck(3,15,94,70,"#ffdd00",8)+linie("M44 28 A23 23 0 1 0 44 72 M84 28 A23 23 0 1 0 84 72 M62 50 H78","#111",8),
 "Der Hersteller sagt: EU-Regeln sind erfüllt. Kein Gütezeichen!",
 ["Dấu CE","Marcação CE","علامة CE","Marcado CE","Знак CE"],
 ["Nhà sản xuất tự khai: đúng quy định EU. Không phải nhãn chất lượng!","O fabricante declara: cumpre as regras da UE. Não é selo de qualidade!","الشركة المصنعة تعلن: يطابق قواعد الاتحاد الأوروبي. ليست علامة جودة!","El fabricante declara: cumple las normas de la UE. ¡No es sello de calidad!","Виробник заявляє: правила ЄС виконані. Це не знак якості!"]),
("Mehrweg",
 kreis(50,50,47,"#0a7a5a")+linie("M22 38 A32 32 0 0 1 76 32 M78 62 A32 32 0 0 1 24 68 M76 32 l1 -15 M76 32 l-15 0 M24 68 l-1 15 M24 68 l15 0","#fff",7)+'<path d="M45 26 h10 v9 c6 4 8 8 8 14 v22 h-26 v-22 c0 -6 2 -10 8 -14 Z" fill="#fff"/>',
 "Die Verpackung wird gereinigt und wieder befüllt.",
 ["Bao bì dùng lại","Embalagem retornável","عبوة قابلة لإعادة الاستخدام","Envase retornable","Багаторазова упаковка"],
 ["Bao bì được rửa sạch và đổ đầy lại.","A embalagem é lavada e enchida de novo.","تُغسل العبوة وتُعبأ من جديد.","El envase se limpia y se vuelve a llenar.","Упаковку миють і наповнюють знову."]),
]

# ---------- B: Sicherheitszeichen ----------
def verbot(innen): return kreis(50,50,47,"#fff")+innen+'<circle cx="50" cy="50" r="42" fill="none" stroke="#d0021b" stroke-width="10"/>'+linie("M21 21 L79 79","#d0021b",10)
def warnung(innen): return '<path d="M50 6 L96 88 H4 Z" fill="#ffd200" stroke="#111" stroke-width="7" stroke-linejoin="round"/>'+innen
def gebot(innen): return kreis(50,50,47,"#0057a8")+innen
def feld(farbe,innen): return rechteck(4,4,92,92,farbe,7)+innen
def figur(farbe,d,x,y): return kreis(x,y,8,farbe)+linie(d,farbe,8)
B=[
("Rauchen verboten",verbot(rechteck(24,52,40,10,"#111")+rechteck(68,52,8,10,"#111")+linie("M62 46 c-12 -8 10 -10 0 -22","#111",5)),
 "Verbotszeichen (rot): Hier nicht rauchen.",
 ["Cấm hút thuốc","Proibido fumar","ممنوع التدخين","Prohibido fumar","Палити заборонено"],
 ["Biển cấm (đỏ): không hút thuốc.","Sinal de proibição (vermelho): não fumar.","علامة منع (حمراء): ممنوع التدخين.","Señal de prohibición (roja): no fumar.","Заборонний знак (червоний): не палити."]),
("Essen und Trinken verboten",verbot('<path d="M32 34 h22 l-4 36 h-14 Z" fill="#111"/>'+linie("M68 28 V74 M62 28 V42 q6 6 12 0 V28","#111",4)),
 "Verbotszeichen: Hier nicht essen und trinken.",
 ["Cấm ăn uống","Proibido comer e beber","ممنوع الأكل والشرب","Prohibido comer y beber","Не їсти й не пити"],
 ["Biển cấm: không ăn uống ở đây.","Sinal de proibição: não comer nem beber aqui.","علامة منع: لا تأكل ولا تشرب هنا.","Señal de prohibición: no comer ni beber aquí.","Заборонний знак: тут не їсти й не пити."]),
("Allgemeine Warnung",warnung(rechteck(45,34,10,30,"#111")+kreis(50,76,6,"#111")),
 "Warnzeichen (gelb): Achtung, Gefahr!",
 ["Cảnh báo chung","Perigo geral","تحذير عام","Advertencia general","Загальне попередження"],
 ["Biển cảnh báo (vàng): chú ý, nguy hiểm!","Sinal de aviso (amarelo): atenção, perigo!","علامة تحذير (صفراء): انتبه، خطر!","Señal de advertencia (amarilla): ¡atención, peligro!","Попереджувальний знак (жовтий): увага, небезпека!"]),
("Rutschgefahr",warnung(figur("#111","M54 54 L44 66 L62 70 L68 80 M46 64 L30 62 M52 56 L68 52",62,45)+linie("M24 80 H52","#111",4)),
 "Warnzeichen: Der Boden ist glatt.",
 ["Nguy cơ trơn trượt","Piso escorregadio","خطر الانزلاق","Suelo resbaladizo","Слизька підлога"],
 ["Biển cảnh báo: sàn trơn.","Sinal de aviso: o chão está escorregadio.","علامة تحذير: الأرض زلقة.","Señal de advertencia: el suelo resbala.","Попередження: підлога слизька."]),
("Gabelstapler",warnung(linie("M36 72 V52 H52 L60 68 V72 M70 46 V76 H82","#111",6)+kreis(40,76,7,"#111")+kreis(60,76,7,"#111")),
 "Warnzeichen: Hier fahren Gabelstapler.",
 ["Xe nâng","Empilhador","رافعة شوكية","Carretilla elevadora","Навантажувач"],
 ["Biển cảnh báo: có xe nâng chạy.","Sinal de aviso: aqui circulam empilhadores.","علامة تحذير: تعمل هنا رافعات شوكية.","Señal de advertencia: circulan carretillas.","Попередження: тут їздять навантажувачі."]),
("Handschuhe tragen",gebot('<path d="M34 80 V60 L22 46 q4 -7 11 -1 l5 6 V24 q5 -7 9 0 v20 h2 V18 q5 -7 9 0 v26 h2 V23 q5 -7 9 0 v23 h2 V34 q5 -7 9 0 v30 q-2 12 -12 16 Z" fill="#fff"/>'),
 "Gebotszeichen (blau): Schutzhandschuhe tragen.",
 ["Đeo găng tay","Usar luvas","ارتدِ القفازات","Usar guantes","Носити рукавиці"],
 ["Biển bắt buộc (xanh dương): đeo găng tay bảo hộ.","Sinal de obrigação (azul): usar luvas de proteção.","علامة إلزامية (زرقاء): ارتدِ قفازات الحماية.","Señal de obligación (azul): usar guantes de protección.","Наказовий знак (синій): носити захисні рукавиці."]),
("Sicherheitsschuhe tragen",gebot('<path d="M32 22 H52 V50 L76 58 q8 4 6 14 H32 Z" fill="#fff"/>'+rechteck(32,76,50,6,"#fff",2)),
 "Gebotszeichen (blau): Sicherheitsschuhe tragen.",
 ["Đi giày bảo hộ","Usar calçado de segurança","ارتدِ حذاء السلامة","Usar calzado de seguridad","Носити захисне взуття"],
 ["Biển bắt buộc (xanh dương): đi giày bảo hộ.","Sinal de obrigação (azul): usar calçado de segurança.","علامة إلزامية (زرقاء): ارتدِ حذاء السلامة.","Señal de obligación (azul): usar calzado de seguridad.","Наказовий знак (синій): носити захисне взуття."]),
("Notausgang",feld("#00843d",rechteck(60,18,26,64,"#fff")+figur("#fff","M36 34 L32 54 L44 64 L40 82 M32 54 L18 70 M36 38 L22 44 M36 38 L50 50",42,23)),
 "Rettungszeichen (grün): Hier geht es nach draußen.",
 ["Lối thoát hiểm","Saída de emergência","مخرج الطوارئ","Salida de emergencia","Аварійний вихід"],
 ["Biển cứu hộ (xanh lá): lối ra ngoài.","Sinal de emergência (verde): saída por aqui.","علامة إنقاذ (خضراء): من هنا الخروج.","Señal de salvamento (verde): por aquí se sale.","Рятувальний знак (зелений): тут вихід назовні."]),
("Feuerlöscher",feld("#d0021b",rechteck(36,34,28,52,"#fff",8)+rechteck(44,24,12,10,"#fff")+linie("M44 22 H66 M44 28 C28 28 26 44 26 56","#fff",5)),
 "Brandschutzzeichen (rot): Hier ist der Feuerlöscher.",
 ["Bình chữa cháy","Extintor","طفاية الحريق","Extintor","Вогнегасник"],
 ["Biển phòng cháy (đỏ): ở đây có bình chữa cháy.","Sinal de incêndio (vermelho): aqui está o extintor.","علامة حريق (حمراء): هنا طفاية الحريق.","Señal contra incendios (roja): aquí está el extintor.","Пожежний знак (червоний): тут вогнегасник."]),
]

# ---------- C: Pflege- und Verpackungszeichen ----------
def kachel(farbe,innen): return rechteck(1,1,98,98,farbe,10)+innen
C=[
("Waschen 30 °C",kachel("#bfe1ff",linie("M10 30 L22 84 H78 L90 30 M10 34 q10 10 20 0 t20 0 t20 0 t20 0")+text(50,70,"30",26)),
 "Höchstens mit 30 Grad waschen.",
 ["Giặt ở 30 °C","Lavar a 30 °C","الغسل بدرجة ٣٠","Lavar a 30 °C","Прати при 30 °C"],
 ["Giặt tối đa ở 30 độ.","Lavar no máximo a 30 graus.","اغسل بدرجة ٣٠ كحد أقصى.","Lavar como máximo a 30 grados.","Прати максимум при 30 градусах."]),
("Bleichen erlaubt",kachel("#e6d6ff",linie("M50 16 L90 82 H10 Z")),
 "Das Dreieck: Bleichen ist erlaubt.",
 ["Được tẩy","Pode usar branqueador","التبييض مسموح","Se puede usar lejía","Можна вибілювати"],
 ["Hình tam giác: được dùng thuốc tẩy.","O triângulo: pode usar branqueador.","المثلث: التبييض مسموح.","El triángulo: se puede usar lejía.","Трикутник: вибілювати можна."]),
("Bügeln",kachel("#ffd0b0",linie("M10 76 H90 V60 C88 40 74 36 56 36 H32 M10 76 C14 56 30 52 90 52")+kreis(50,65,5,"#000")),
 "Bügeln erlaubt (1 Punkt: nicht heiß).",
 ["Là (ủi)","Passar a ferro","الكي","Planchar","Прасувати"],
 ["Được là (1 chấm: không quá nóng).","Pode passar a ferro (1 ponto: pouco quente).","يمكن الكي (نقطة واحدة: حرارة منخفضة).","Se puede planchar (1 punto: poco calor).","Можна прасувати (1 крапка: не гаряче)."]),
("Trockner",kachel("#fff0a0",'<rect x="14" y="14" width="72" height="72" fill="none" stroke="#000" stroke-width="6"/><circle cx="50" cy="50" r="29" fill="none" stroke="#000" stroke-width="6"/>'+kreis(50,50,6,"#000")),
 "Darf in den Trockner.",
 ["Máy sấy","Máquina de secar","مجفف الملابس","Secadora","Сушильна машина"],
 ["Được cho vào máy sấy.","Pode ir à máquina de secar.","يمكن وضعه في المجفف.","Se puede meter en la secadora.","Можна сушити в сушильній машині."]),
("Chemische Reinigung",kachel("#c8f0c0",'<circle cx="50" cy="50" r="36" fill="none" stroke="#000" stroke-width="6"/>'+text(50,66,"P",46)),
 "Kreis mit P: professionelle Reinigung.",
 ["Giặt khô","Limpeza a seco","التنظيف الجاف","Limpieza en seco","Хімчистка"],
 ["Vòng tròn chữ P: giặt ở tiệm chuyên nghiệp.","Círculo com P: limpeza profissional.","دائرة فيها P: تنظيف عند المختصين.","Círculo con P: limpieza profesional.","Коло з P: професійна чистка."]),
("Zerbrechlich",kachel("#ffc4d6",linie("M26 12 H74 C74 42 66 54 50 54 C34 54 26 42 26 12 Z M50 54 V86 M32 88 H68 M56 14 L46 28 L56 34 L48 46")),
 "Vorsicht, die Ware kann brechen.",
 ["Dễ vỡ","Frágil","قابل للكسر","Frágil","Крихке"],
 ["Cẩn thận, hàng dễ vỡ.","Cuidado, a mercadoria pode partir.","احذر، البضاعة قابلة للكسر.","Cuidado, la mercancía se puede romper.","Обережно, товар може розбитися."]),
("Vor Nässe schützen",kachel("#a8e6e6",linie("M10 54 C14 6 86 6 90 54 Z",fill="#000")+linie("M50 54 V82 q0 11 -12 9 M22 66 l-4 12 M74 66 l-4 12 M88 66 l-4 12")),
 "Das Paket muss trocken bleiben.",
 ["Tránh ẩm ướt","Proteger da humidade","يحفظ من البلل","Proteger de la humedad","Берегти від вологи"],
 ["Kiện hàng phải được giữ khô.","A embalagem tem de ficar seca.","يجب أن يبقى الطرد جافًا.","El paquete debe mantenerse seco.","Посилка має залишатися сухою."]),
("Oben",kachel("#e8c9a0",linie("M32 68 V20 M18 34 L32 18 L46 34 M68 68 V20 M54 34 L68 18 L82 34 M16 84 H84",w=7)),
 "Pfeile nach oben: Paket nicht umdrehen.",
 ["Hướng lên trên","Este lado para cima","هذا الجانب للأعلى","Este lado hacia arriba","Верх"],
 ["Mũi tên lên: không lật ngược kiện hàng.","Setas para cima: não virar a embalagem.","السهمان للأعلى: لا تقلب الطرد.","Flechas arriba: no voltear el paquete.","Стрілки вгору: не перевертати."]),
("Zerbrechliches nicht werfen: Handhabung mit Sorgfalt",kachel("#d9d9d9",linie("M16 58 q4 -10 14 -4 l12 8 h16 M14 74 q16 16 40 8 l28 -14 q6 -8 -4 -10 l-20 8")+rechteck(34,12,34,32,"#000",3)),
 "Hände und Paket: vorsichtig tragen.",
 ["Nhẹ tay","Manusear com cuidado","تعامل بحذر","Manipular con cuidado","Поводитися обережно"],
 ["Tay đỡ kiện hàng: mang cẩn thận.","Mãos e caixa: transportar com cuidado.","يدان وطرد: احمله بحذر.","Manos y paquete: llevar con cuidado.","Руки й коробка: нести обережно."]),
]
C[8]=("Vorsichtig tragen",)+C[8][1:]

# ---------- Originalzeichen einsetzen ----------
def neu(z,bilder): 
    for i,b in bilder.items(): z[i]=(z[i][0],b)+z[i][2:]
neu(B,{i:original(n) for i,n in enumerate(["p002","p022","w001","w011","w014","m009","m008","e001","f001"])})
neu(C,{i:kachel(f,original(n,8,84)) for i,(n,f) in enumerate([("wash-30","#bfe1ff"),("bleach","#e6d6ff"),("iron-low","#ffd0b0"),("tumble-dry-low","#fff0a0"),("dry-clean-pce","#c8f0c0")])})

neu(A,{3:original("eu-bio",1,98),4:original("gruener-punkt",2,96),5:original("fairtrade",2,96),
       6:original("gs",2,96),7:original("ce",12,76)})

# ---------- D: Rettungszeichen ----------
def rettung(name,code,satz,namen,saetze): return (name,original(code),satz,namen,saetze)
D=[
rettung("Erste Hilfe","e003","Hier gibt es Erste Hilfe (Verbandkasten).",["Sơ cứu","Primeiros socorros","الإسعافات الأولية","Primeros auxilios","Перша допомога"],
 ["Ở đây có đồ sơ cứu.","Aqui há primeiros socorros.","هنا توجد الإسعافات الأولية.","Aquí hay primeros auxilios.","Тут є перша допомога."]),
rettung("Notausgang","e001","Hier geht es nach draußen.",["Lối thoát hiểm","Saída de emergência","مخرج الطوارئ","Salida de emergencia","Аварійний вихід"],
 ["Lối ra ngoài khi khẩn cấp.","Saída para o exterior.","من هنا الخروج.","Por aquí se sale.","Тут вихід назовні."]),
rettung("Sammelstelle","e007","Hier treffen sich alle nach der Räumung.",["Điểm tập trung","Ponto de encontro","نقطة التجمع","Punto de reunión","Місце збору"],
 ["Mọi người tập trung ở đây sau khi sơ tán.","Todos se juntam aqui depois da evacuação.","يتجمع الجميع هنا بعد الإخلاء.","Aquí se reúnen todos tras la evacuación.","Тут усі збираються після евакуації."]),
rettung("Notruftelefon","e004","Telefon für den Notruf.",["Điện thoại khẩn cấp","Telefone de emergência","هاتف الطوارئ","Teléfono de emergencia","Аварійний телефон"],
 ["Điện thoại để gọi cấp cứu.","Telefone para pedir socorro.","هاتف لطلب النجدة.","Teléfono para pedir ayuda.","Телефон для екстреного виклику."]),
rettung("Defibrillator (AED)","e010","Gerät bei Herzstillstand.",["Máy khử rung tim","Desfibrilhador","جهاز إزالة الرجفان","Desfibrilador","Дефібрилятор"],
 ["Máy dùng khi tim ngừng đập.","Aparelho para paragem cardíaca.","جهاز لحالة توقف القلب.","Aparato para una parada cardíaca.","Прилад при зупинці серця."]),
rettung("Augenspüleinrichtung","e011","Hier die Augen ausspülen.",["Chỗ rửa mắt","Lava-olhos","غسول العين","Lavaojos","Пристрій для промивання очей"],
 ["Rửa mắt ở đây.","Lavar os olhos aqui.","اغسل عينيك هنا.","Aquí se lavan los ojos.","Тут промивають очі."]),
rettung("Notdusche","e012","Dusche, wenn Gefahrstoffe auf der Haut sind.",["Vòi tắm khẩn cấp","Chuveiro de emergência","دش الطوارئ","Ducha de emergencia","Аварійний душ"],
 ["Tắm ngay khi hóa chất dính lên da.","Duche se houver químicos na pele.","استحم إذا وصلت مواد خطرة إلى الجلد.","Ducha si hay productos químicos en la piel.","Душ, якщо на шкірі небезпечні речовини."]),
rettung("Krankentrage","e013","Hier liegt eine Trage für Verletzte.",["Cáng cứu thương","Maca","نقالة","Camilla","Ноші"],
 ["Có cáng cho người bị thương.","Há uma maca para feridos.","هنا نقالة للمصابين.","Aquí hay una camilla para heridos.","Тут ноші для поранених."]),
rettung("Arzt","e009","Hier gibt es ärztliche Hilfe.",["Bác sĩ","Médico","طبيب","Médico","Лікар"],
 ["Ở đây có bác sĩ giúp.","Aqui há ajuda médica.","هنا توجد مساعدة طبية.","Aquí hay ayuda médica.","Тут є лікарська допомога."]),
]

VARIANTEN=[("umwelt","Umwelt und Siegel",A),("sicherheit","Sicherheit im Lager",B),("pflege","Pflege und Verpackung",C),("rettung","Rettungszeichen",D)]

# Russisch und Türkisch anhängen
for (_,_,z),neue in zip(VARIANTEN,RU_TR):
    assert len(z)==len(neue)
    z[:]=[(n,s,e,t+[ru,tr],b+[rub,trb]) for (n,s,e,t,b),(ru,rub,tr,trb) in zip(z,neue)]
