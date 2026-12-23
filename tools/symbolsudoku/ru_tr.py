"""Russisch und Türkisch je Zeichen, gleiche Reihenfolge wie in daten.py: (Name RU, Bedeutung RU, Name TR, Bedeutung TR)."""

RU_TR = [
# A: Umwelt und Siegel
[
("Код переработки 04","Плёнка из PE-LD: перерабатывать отдельно.","Geri dönüşüm kodu 04","PE-LD folyo: türüne göre ayrı geri dönüştürülür."),
("Голубой ангел","Экологический знак: товар безопасен для окружающей среды.","Mavi Melek","Çevre işareti: ürün çevre dostudur."),
("Немецкий знак Bio","Немецкий знак для органических продуктов.","Alman Bio mührü","Organik tarım gıdaları için Alman işareti."),
("Био-логотип ЕС","Знак ЕС для органических продуктов (листок из звёзд).","AB organik logosu","Organik gıdalar için AB işareti (yıldızlardan yaprak)."),
("Зелёная точка","Производитель платит за переработку упаковки.","Yeşil Nokta","Üretici, ambalajın geri dönüşümü için ödeme yapar."),
("Fairtrade","Справедливая торговля: лучшие цены для фермеров.","Fairtrade","Adil ticaret: çiftçiler için daha iyi fiyatlar."),
("Знак GS","Проверенная безопасность: проверено независимой организацией.","GS işareti","Test edilmiş güvenlik: bağımsız bir kurum kontrol etti."),
("Знак CE","Производитель заявляет: правила ЕС выполнены. Это не знак качества!","CE işareti","Üretici beyan eder: AB kurallarına uygundur. Kalite işareti değildir!"),
("Многоразовая упаковка","Упаковку моют и наполняют снова.","Depozitolu (yeniden dolum) ambalaj","Ambalaj yıkanır ve yeniden doldurulur."),
],
# B: Sicherheit im Lager
[
("Курить запрещено","Запрещающий знак (красный): здесь не курить.","Sigara içmek yasaktır","Yasak işareti (kırmızı): burada sigara içilmez."),
("Есть и пить запрещено","Запрещающий знак: здесь нельзя есть и пить.","Yemek ve içmek yasaktır","Yasak işareti: burada yemek ve içmek yasaktır."),
("Общее предупреждение","Предупреждающий знак (жёлтый): внимание, опасность!","Genel uyarı","Uyarı işareti (sarı): dikkat, tehlike!"),
("Скользкий пол","Предупреждающий знак: пол скользкий.","Kayma tehlikesi","Uyarı işareti: zemin kaygandır."),
("Вилочный погрузчик","Предупреждающий знак: здесь ездят погрузчики.","Forklift","Uyarı işareti: burada forkliftler çalışır."),
("Носить перчатки","Предписывающий знак (синий): носить защитные перчатки.","Eldiven takın","Zorunluluk işareti (mavi): koruyucu eldiven takın."),
("Носить защитную обувь","Предписывающий знак (синий): носить защитную обувь.","İş güvenliği ayakkabısı giyin","Zorunluluk işareti (mavi): iş güvenliği ayakkabısı giyin."),
("Аварийный выход","Спасательный знак (зелёный): здесь выход наружу.","Acil çıkış","Acil durum işareti (yeşil): dışarıya çıkış buradan."),
("Огнетушитель","Пожарный знак (красный): здесь огнетушитель.","Yangın söndürücü","Yangın işareti (kırmızı): yangın söndürücü burada."),
],
# C: Pflege und Verpackung
[
("Стирка при 30 °C","Стирать максимум при 30 градусах.","30 °C'de yıkama","En fazla 30 derecede yıkayın."),
("Отбеливать можно","Треугольник: отбеливать разрешено.","Ağartma serbest","Üçgen: ağartıcı kullanılabilir."),
("Глажка","Гладить можно (1 точка: не горячо).","Ütüleme","Ütülenebilir (1 nokta: sıcak değil)."),
("Сушильная машина","Можно сушить в сушильной машине.","Kurutma makinesi","Kurutma makinesine konabilir."),
("Химчистка","Круг с буквой P: профессиональная чистка.","Kuru temizleme","P harfli daire: profesyonel temizlik."),
("Хрупкое","Осторожно, товар может разбиться.","Kırılabilir","Dikkat, mal kırılabilir."),
("Беречь от влаги","Посылка должна оставаться сухой.","Nemden koruyun","Paket kuru kalmalıdır."),
("Верх","Стрелки вверх: не переворачивать.","Bu taraf yukarı","Yukarı oklar: paketi ters çevirmeyin."),
("Обращаться осторожно","Руки и коробка: нести осторожно.","Dikkatli taşıyın","Eller ve paket: dikkatli taşıyın."),
],
# D: Rettungszeichen
[
("Первая помощь","Здесь есть первая помощь (аптечка).","İlk yardım","Burada ilk yardım (ecza çantası) var."),
("Аварийный выход","Здесь выход наружу.","Acil çıkış","Dışarıya çıkış buradan."),
("Место сбора","Здесь все собираются после эвакуации.","Toplanma yeri","Tahliyeden sonra herkes burada toplanır."),
("Аварийный телефон","Телефон для экстренного вызова.","Acil telefon","Acil çağrı için telefon."),
("Дефибриллятор (AED)","Прибор при остановке сердца.","Defibrilatör (AED)","Kalp durmasında kullanılan cihaz."),
("Устройство для промывания глаз","Здесь промывают глаза.","Göz yıkama istasyonu","Gözler burada yıkanır."),
("Аварийный душ","Душ, если на коже опасные вещества.","Acil duş","Tehlikeli maddeler cilde bulaşırsa duş alın."),
("Носилки","Здесь носилки для пострадавших.","Sedye","Yaralılar için sedye burada."),
("Врач","Здесь есть врачебная помощь.","Doktor","Burada tıbbi yardım var."),
],
]
