# Wahlpflicht: Methoden (M1–8) und Grafiken (M1–6) deutsch + spanisch, LFX (M1–6) deutsch

beide("WPF-Methoden_M_1", [
  mc("Welche Lernmethode hilft Sara am meisten?", ["Sich selbst abfragen, z. B. mit Lernkarten", "Das Heft fünfmal durchlesen", "Alles bunt markieren", "In der Nacht vorher alles lernen"], 0,
     "Abrufen (sich selbst testen) wirkt am besten. Wiederlesen fühlt sich nur gut an.", sit="Sara möchte sich auf die Klassenarbeit zu den Ausbildungsrechten vorbereiten."),
  mc("Was bedeutet „verteilt lernen“?", ["Den Stoff auf mehrere kurze Einheiten an verschiedenen Tagen verteilen", "Alles an einem Tag lernen",
     "Den Stoff an Freunde verteilen", "Nur in der Schule lernen"], 0, "Kurze Einheiten an mehreren Tagen bleiben besser im Langzeitgedächtnis."),
  mc("Was ist richtig?", ["Drei Stichworte reichen.", "Ich schreibe eine ganze Seite.", "Ich nenne fünf Regeln, sicher ist sicher.", "Ich lasse die Aufgabe weg."], 0,
     "„Nennen“ verlangt nur eine Aufzählung. Mehr als verlangt bringt keine Punkte.", sit="In der Prüfung steht: „Nennen Sie drei Feedbackregeln. (3 Punkte)“"),
  mc("Was verlangt der Operator „erläutern“?", ["Erklären und ein Beispiel geben", "Nur ein Wort aufschreiben", "Ankreuzen", "Abschreiben"], 0,
     "Erläutern = erklären + Beispiel. Nennen = aufzählen."),
], [
  T(sit="Sara quiere prepararse para el examen sobre los derechos en la formación.", f="¿Qué método ayuda más a Sara?", o=["Preguntarse a sí misma, p. ej. con fichas",
    "Leer el cuaderno cinco veces", "Marcar todo de colores", "Estudiar todo la noche anterior"], e="Recordar (ponerse a prueba) funciona mejor. Releer solo da buena sensación."),
  T(f="¿Qué significa «aprender de forma repartida»?", o=["Repartir la materia en varias sesiones cortas en días distintos", "Aprender todo en un día",
    "Repartir la materia entre amigos", "Aprender solo en la escuela"], e="Sesiones cortas en varios días se quedan mejor en la memoria a largo plazo."),
  T(sit="En el examen pone: «Nombre tres reglas del feedback. (3 puntos)»", f="¿Qué es correcto?", o=["Bastan tres palabras clave.", "Escribo una página entera.",
    "Nombro cinco reglas, por si acaso.", "Me salto la tarea."], e="«Nennen» pide solo una enumeración. Escribir más no da puntos."),
  T(f="¿Qué pide el operador «erläutern»?", o=["Explicar y dar un ejemplo", "Escribir solo una palabra", "Marcar con una cruz", "Copiar"],
    e="Erläutern = explicar + ejemplo. Nennen = enumerar."),
])

beide("WPF-Methoden_M_2", [
  reihe("Bringe die 5-Gang-Lesetechnik in die richtige Reihenfolge.", ["Überfliegen: Überschrift, Anfang, Ende, Bilder", "Fragen an den Text stellen",
        "Gründlich lesen und Absätze gliedern", "Schlüsselwörter markieren und zusammenfassen", "Prüfen, ob die Fragen beantwortet sind, und wiederholen"],
        "Erst den Überblick, dann Fragen, dann gründlich lesen, markieren und zum Schluss wiederholen."),
  mc("Wie viel eines Textes solltest du ungefähr markieren?", ["Höchstens ein Zehntel", "Die Hälfte", "Alles", "Nichts"], 0, "Wer alles markiert, findet das Wichtige nicht mehr."),
  mc("Was ist ein Schlüsselwort?", ["Ein Wort, ohne das der Satz seinen Sinn verliert", "Das längste Wort im Satz", "Jedes Fremdwort", "Das erste Wort im Absatz"], 0,
     "Schlüsselwörter tragen die wichtigste Information."),
  mc("Was ist wichtig?", ["Genau zwei Vorteile nennen – Stichworte reichen", "Möglichst viele Vorteile aufschreiben", "Nachteile nennen", "Eine Zeichnung machen"], 0,
     "Die Aufgabe genau lesen: Zahl und Operator zeigen, was verlangt ist.", sit="In einer Prüfungsaufgabe steht: „Nennen Sie zwei Vorteile der Kartenzahlung. (2 Punkte)“"),
], [
  T(f="Ordena la técnica de lectura en 5 pasos.", schritte=["Leer por encima: título, inicio, final, imágenes", "Hacer preguntas al texto",
    "Leer a fondo y dividir en párrafos", "Marcar palabras clave y resumir", "Comprobar si las preguntas tienen respuesta y repasar"],
    e="Primero la visión general, luego preguntas, lectura a fondo, marcar y al final repasar."),
  T(f="¿Cuánto de un texto deberías marcar más o menos?", o=["Como máximo una décima parte", "La mitad", "Todo", "Nada"], e="Quien marca todo ya no encuentra lo importante."),
  T(f="¿Qué es una palabra clave?", o=["Una palabra sin la que la frase pierde su sentido", "La palabra más larga de la frase", "Cualquier palabra extranjera", "La primera palabra del párrafo"],
    e="Las palabras clave llevan la información más importante."),
  T(sit="En una tarea de examen pone: «Nombre dos ventajas del pago con tarjeta. (2 puntos)»", f="¿Qué es importante?", o=["Nombrar exactamente dos ventajas; bastan palabras clave",
    "Escribir el mayor número posible de ventajas", "Nombrar desventajas", "Hacer un dibujo"], e="Leer bien la tarea: el número y el operador muestran lo que se pide."),
])

beide("WPF-Methoden_M_3", [
  mc("Was tust du zuerst?", ["Cluster bilden und Oberbegriffe finden", "Alle Ideen wegwerfen", "Die längste Idee auswählen", "Eine neue Sammlung beginnen"], 0,
     "Erst ordnen: Zusammengehöriges in Gruppen (Cluster) mit Oberbegriff.", sit="Nach einem Brainstorming zur Weihnachtsaktion liegen 30 Ideenkarten durcheinander."),
  mc("Was steht in der Mitte einer Mindmap?", ["Das Thema", "Ein Schlüsselwort von einem Ast", "Der Name des Lehrers", "Nichts"], 0, "Thema in die Mitte, Schlüsselwörter auf die Äste."),
  mc("Wie viele Hauptäste sind für eine Mindmap sinnvoll?", ["Vier bis sieben", "Einer", "Zwanzig", "So viele wie möglich"], 0, "Vier bis sieben Hauptäste bleiben übersichtlich."),
  mc("Was ist beim Strukturlegen besonders wichtig?", ["Pfeile mit Verben, die die Beziehungen zeigen", "Möglichst kleine Schrift", "Alle Karten in eine Reihe", "Keine Pfeile"], 0,
     "Die Pfeile mit Verben zeigen, wie die Begriffe zusammenhängen."),
], [
  T(sit="Después de una lluvia de ideas para la campaña de Navidad hay 30 tarjetas desordenadas.", f="¿Qué haces primero?", o=["Formar grupos (clusters) y buscar conceptos generales",
    "Tirar todas las ideas", "Elegir la idea más larga", "Empezar una nueva recogida"], e="Primero ordenar: juntar lo que va junto en grupos con un concepto general."),
  T(f="¿Qué va en el centro de un mapa mental?", o=["El tema", "Una palabra clave de una rama", "El nombre del profesor", "Nada"], e="El tema en el centro, palabras clave en las ramas."),
  T(f="¿Cuántas ramas principales son razonables en un mapa mental?", o=["De cuatro a siete", "Una", "Veinte", "Todas las posibles"], e="De cuatro a siete ramas se ven claras."),
  T(f="¿Qué es especialmente importante al ordenar tarjetas en estructura (Strukturlegen)?", o=["Flechas con verbos que muestran las relaciones", "Letra muy pequeña",
    "Todas las tarjetas en una fila", "Sin flechas"], e="Las flechas con verbos muestran cómo se relacionan los conceptos."),
])

beide("WPF-Methoden_M_4", [
  mc("Welche Quelle ist am zuverlässigsten?", ["Die Website der IHK", "Ein Kommentar in einem Forum", "Ein Werbevideo", "Ein anonymer Social-Media-Post"], 0,
     "Offizielle, fachkundige Stellen sind zuverlässiger als anonyme Beiträge.", sit="Tim sucht Informationen, wie lange seine Probezeit in der Ausbildung dauern darf."),
  mc("Welche Prüffrage deckt den Haken am schnellsten auf?", ["Welches Interesse steckt dahinter?", "Wie bunt ist die Seite?", "Wie viele Bilder hat sie?", "Ist die Schrift groß?"], 0,
     "Wer verkaufen will, übertreibt oft – die Frage nach dem Interesse zeigt das.", sit="Eine Website schreibt: „Unser Energydrink macht dich 40 % schlauer!“"),
  mc("Warum musst du Antworten eines KI-Chatbots prüfen?", ["Weil KI Fehler oder veraltete Zahlen liefern kann", "Weil KI nie antwortet", "Weil KI verboten ist", "Gar nicht, KI ist immer richtig"], 0,
     "KI reiht wahrscheinliche Wörter aneinander – ein Gegencheck mit einer zweiten Quelle ist nötig."),
  mehr("Welche zwei Angaben gehören in eine Quellenangabe aus dem Internet?", ["Die Internetadresse", "Das Abrufdatum", "Die Farbe der Website", "Dein Passwort", "Die Uhrzeit deines Unterrichts"], [0, 1],
       "Herausgeber, Titel, Adresse und Abrufdatum."),
], [
  T(sit="Tim busca información sobre cuánto puede durar su periodo de prueba en la formación.", f="¿Qué fuente es la más fiable?", o=["La página web de la IHK",
    "Un comentario en un foro", "Un vídeo publicitario", "Una publicación anónima en redes sociales"], e="Las instituciones oficiales y expertas son más fiables que los comentarios anónimos."),
  T(sit="Una página web escribe: «¡Nuestra bebida energética te hace un 40 % más listo!»", f="¿Qué pregunta descubre la trampa más rápido?", o=["¿Qué interés hay detrás?",
    "¿Qué colorida es la página?", "¿Cuántas imágenes tiene?", "¿Es grande la letra?"], e="Quien quiere vender exagera a menudo; la pregunta por el interés lo muestra."),
  T(f="¿Por qué tienes que comprobar las respuestas de un chatbot de IA?", o=["Porque la IA puede dar errores o cifras antiguas", "Porque la IA nunca responde",
    "Porque la IA está prohibida", "No hace falta, la IA siempre acierta"], e="La IA une palabras probables; hace falta comprobarlo con una segunda fuente."),
  T(f="¿Qué dos datos van en una cita de una fuente de Internet?", o=["La dirección web", "La fecha de consulta", "El color de la página", "Tu contraseña", "La hora de tu clase"],
    e="Editor, título, dirección y fecha de consulta."),
])

beide("WPF-Methoden_M_5", [
  mc("Wie behandelst du eine Aufgabe, die wichtig, aber nicht dringend ist?", ["Einen festen Termin dafür einplanen", "Sofort alles stehen und liegen lassen", "Weglassen", "An andere abgeben"], 0,
     "Eisenhower: wichtig, nicht dringend (B) → einplanen. Wichtig und dringend (A) → sofort."),
  mc("Welches Ziel ist SMART formuliert?", ["„Ich lerne bis zum 31.03. jeden Montag und Donnerstag 30 Minuten mit Lernkarten.“", "„Ich will besser werden.“",
     "„Irgendwann lerne ich mehr.“", "„Ich lerne ganz viel.“"], 0, "SMART: spezifisch, messbar, attraktiv, realistisch, terminiert."),
  mc("Wie viel deiner Zeit solltest du im Tagesplan ungefähr verplanen?", ["Etwa 60 %", "100 %", "10 %", "Gar nichts"], 0, "Der Rest ist Puffer für Unerwartetes."),
  mc("Was ist ein Wenn-dann-Plan?", ["Eine feste Verbindung von Situation und Handlung", "Ein Dienstplan", "Ein Kassenbericht", "Ein Wunschzettel"], 0,
     "Beispiel: „Wenn ich aus der Schule komme, lerne ich 20 Minuten Vokabeln.“"),
], [
  T(f="¿Cómo tratas una tarea importante pero no urgente?", o=["Le reservo una cita fija", "Lo dejo todo enseguida", "La dejo", "Se la doy a otros"],
    e="Eisenhower: importante, no urgente (B) → planificar. Importante y urgente (A) → enseguida."),
  T(f="¿Qué objetivo está formulado de forma SMART?", o=["«Hasta el 31.03. estudio cada lunes y jueves 30 minutos con fichas.»", "«Quiero mejorar.»",
    "«Algún día estudiaré más.»", "«Estudio muchísimo.»"], e="SMART: específico, medible, atractivo, realista, con fecha."),
  T(f="¿Qué parte de tu tiempo deberías planificar más o menos en el plan del día?", o=["Alrededor del 60 %", "El 100 %", "El 10 %", "Nada"], e="El resto es margen para lo imprevisto."),
  T(f="¿Qué es un plan «si… entonces»?", o=["Una unión fija entre una situación y una acción", "Un plan de turnos", "Un informe de caja", "Una lista de deseos"],
    e="Ejemplo: «Si llego de la escuela, estudio 20 minutos de vocabulario.»"),
])

beide("WPF-Methoden_M_6", [
  mc("Welcher Satz ist eine Ich-Botschaft?", ["„Ich musste allein kassieren und war gestresst. Sag bitte Bescheid, wenn du später kommst.“", "„Du bist immer zu spät!“",
     "„Typisch, auf dich kann man sich nicht verlassen.“", "„Du nervst.“"], 0, "Ich-Botschaft: Beobachtung, Gefühl, Wunsch.",
     sit="Deine Kollegin kam heute 30 Minuten zu spät. Du musstest allein kassieren."),
  reihe("Bringe die Teile einer Ich-Botschaft in die richtige Reihenfolge.", ["Beobachtung", "Gefühl", "Wunsch"], "Erst sagen, was passiert ist, dann wie es dir ging, dann was du dir wünschst."),
  mc("Welches Feedback ist konkret?", ["„Heute standen um 10 Uhr noch drei Kartons im Gang.“", "„Du bist unordentlich.“", "„Alles schlecht.“", "„Mach mal besser.“"], 0,
     "Konkretes Feedback beschreibt eine Beobachtung, keine Bewertung der Person."),
  mc("Was tust du, wenn du Feedback bekommst?", ["Zuhören, nachfragen, danken", "Sofort widersprechen", "Beleidigt weggehen", "Den anderen kritisieren"], 0,
     "Feedback ist ein Geschenk – erst verstehen, dann entscheiden, was man annimmt."),
], [
  T(sit="Tu compañera llegó hoy 30 minutos tarde. Tuviste que cobrar sola.", f="¿Qué frase es un mensaje en primera persona (Ich-Botschaft)?",
    o=["«Tuve que cobrar sola y estaba estresada. Avísame, por favor, si vas a llegar tarde.»", "«¡Siempre llegas tarde!»", "«Típico, no se puede contar contigo.»", "«Me molestas.»"],
    e="Mensaje en primera persona: observación, sentimiento, deseo."),
  T(f="Ordena las partes de un mensaje en primera persona.", schritte=["Observación", "Sentimiento", "Deseo"], e="Primero lo que pasó, luego cómo te sentiste, luego lo que deseas."),
  T(f="¿Qué feedback es concreto?", o=["«Hoy a las 10 todavía había tres cajas en el pasillo.»", "«Eres desordenado.»", "«Todo mal.»", "«Hazlo mejor.»"],
    e="Un feedback concreto describe una observación, no valora a la persona."),
  T(f="¿Qué haces cuando recibes feedback?", o=["Escuchar, preguntar, dar las gracias", "Contradecir enseguida", "Irte ofendido", "Criticar al otro"],
    e="El feedback es un regalo: primero entender, luego decidir qué aceptas."),
])

beide("WPF-Methoden_M_7", [
  mc("Was unterscheidet ein Team von einer bloßen Gruppe?", ["Ein gemeinsames Ziel und geteilte Verantwortung", "Mehr Personen", "Ein lauterer Chef", "Gar nichts"], 0,
     "Ein Team arbeitet gemeinsam an einem Ziel und trägt Verantwortung zusammen."),
  mc("Welche Methode passt?", ["Kartenabfrage – jede Person schreibt ihre Ideen auf Karten", "Nur der Lauteste spricht", "Abstimmung ohne Ideen", "Niemand sagt etwas"], 0,
     "Bei der Kartenabfrage kommen auch stille Personen zu Wort.", sit="Im Team sagen immer dieselben zwei Personen etwas. Die anderen sind still, haben aber gute Ideen."),
  mc("Welche Regel gilt beim Brainstorming?", ["Erst sammeln, dann bewerten", "Jede Idee sofort kritisieren", "Nur eine Idee pro Person", "Nur die Teamleitung darf Ideen nennen"], 0,
     "Kritik bremst die Ideen – bewertet wird erst danach."),
  mc("Welche Rolle übernimmt Jonas?", ["Zeitwächter", "Protokollführer", "Teamleitung", "Trittbrettfahrer"], 0, "Der Zeitwächter achtet auf die Zeit und sagt Zwischenzeiten an.",
     sit="Jonas schaut in der Teamsitzung auf die Uhr und sagt: „Noch zehn Minuten für diesen Punkt.“"),
], [
  T(f="¿Qué distingue un equipo de un simple grupo?", o=["Un objetivo común y responsabilidad compartida", "Más personas", "Un jefe que grita más", "Nada"],
    e="Un equipo trabaja junto por un objetivo y comparte la responsabilidad."),
  T(sit="En el equipo siempre hablan las mismas dos personas. Las demás callan, pero tienen buenas ideas.", f="¿Qué método encaja?",
    o=["Consulta con tarjetas: cada persona escribe sus ideas en tarjetas", "Solo habla el que grita más", "Votar sin ideas", "Nadie dice nada"],
    e="Con las tarjetas también participan las personas calladas."),
  T(f="¿Qué regla vale en la lluvia de ideas?", o=["Primero recoger, luego valorar", "Criticar cada idea enseguida", "Solo una idea por persona", "Solo la jefa del equipo da ideas"],
    e="La crítica frena las ideas; se valora después."),
  T(sit="En la reunión, Jonas mira el reloj y dice: «Quedan diez minutos para este punto.»", f="¿Qué rol asume Jonas?", o=["Guardián del tiempo", "Secretario del acta", "Jefe del equipo", "Aprovechado"],
    e="El guardián del tiempo controla el tiempo y anuncia los tiempos intermedios."),
])

beide("WPF-Methoden_M_8", [
  reihe("Bringe die Teile einer Präsentation in die richtige Reihenfolge.", ["Einstieg: Begrüßung, Thema, Überblick", "Hauptteil mit rotem Faden", "Schluss: Zusammenfassung, Dank, Fragen"],
        "Der Schluss bleibt am längsten im Gedächtnis."),
  mc("Was rätst du Mia?", ["Schrift Arial mindestens 24 pt, wenig Text, leicht getönter Hintergrund", "Kleine Schreibschrift auf dunkelrotem Grund", "Möglichst viel Text", "Gar keine Folien"], 0,
     "Folien müssen auch in der letzten Reihe gut lesbar sein.", sit="Mia hat ihre Folien in 12-pt-Schreibschrift auf dunkelrotem Hintergrund gestaltet."),
  mc("Was ist das wichtigste Mittel der Körpersprache beim Präsentieren?", ["Blickkontakt", "Hände in den Taschen", "Auf die Folie schauen", "Schnell sprechen"], 0,
     "Blickkontakt bindet die Zuhörer."),
  mc("Wofür steht das „I“ in der SIE-Analyse?", ["Interessen der Zuhörer", "Inhalt der Folien", "Internet", "Information des Lehrers"], 0,
     "Bei der Vorbereitung denkt man vor allem an die Zuhörer: Situation, Interessen, Erwartungen."),
], [
  T(f="Ordena las partes de una presentación.", schritte=["Inicio: saludo, tema, visión general", "Parte principal con hilo conductor", "Final: resumen, agradecimiento, preguntas"],
    e="El final es lo que más tiempo se recuerda."),
  T(sit="Mia ha hecho sus diapositivas con letra cursiva de 12 pt sobre fondo rojo oscuro.", f="¿Qué le aconsejas a Mia?",
    o=["Letra Arial de al menos 24 pt, poco texto, fondo ligeramente tintado", "Letra cursiva pequeña sobre fondo rojo oscuro", "Mucho texto", "Ninguna diapositiva"],
    e="Las diapositivas deben leerse bien también en la última fila."),
  T(f="¿Cuál es el medio más importante del lenguaje corporal al presentar?", o=["El contacto visual", "Las manos en los bolsillos", "Mirar la diapositiva", "Hablar rápido"],
    e="El contacto visual mantiene la atención del público."),
  T(f="¿Qué significa la «I» en el análisis SIE?", o=["Intereses del público", "Contenido de las diapositivas", "Internet", "Información del profesor"],
    e="Al preparar se piensa sobre todo en el público: situación, intereses, expectativas."),
])

# ---------------------------------------------------------------- Grafiken
KREIS = '''<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Kreisdiagramm Zahlungsarten">
<text x="210" y="18" font-size="14" font-weight="700" text-anchor="middle">Zahlungsarten an der Kasse (Anteil am Umsatz)</text>
<circle cx="110" cy="120" r="80" fill="#1F4E79"/>
<path d="M110,120 L110,40 A80,80 0 0,1 157,184.7 Z" fill="#C00000"/>
<path d="M110,120 L157,184.7 A80,80 0 0,1 63,184.7 Z" fill="#f59f00"/>
<g font-size="13"><rect x="230" y="60" width="14" height="14" fill="#C00000"/><text x="252" y="72">Karte 40 %</text>
<rect x="230" y="90" width="14" height="14" fill="#f59f00"/><text x="252" y="102">Handy 20 %</text>
<rect x="230" y="120" width="14" height="14" fill="#1F4E79"/><text x="252" y="132">Bargeld ? %</text></g>
<text x="230" y="170" font-size="12" fill="#555">Gesamtumsatz: 80.000 €</text></svg>'''

SAEULEN = '''<svg viewBox="0 0 440 240" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Säulendiagramm Umsatz">
<text x="220" y="18" font-size="14" font-weight="700" text-anchor="middle">Umsatz der Hafenhaus GmbH (in Tausend €)</text>
<line x1="50" y1="200" x2="420" y2="200" stroke="#333"/><line x1="50" y1="200" x2="50" y2="30" stroke="#333"/>
<g font-size="11" fill="#555" text-anchor="end"><text x="44" y="204">0</text><text x="44" y="144">200</text><text x="44" y="84">400</text></g>
<g fill="#1F4E79"><rect x="80" y="80" width="60" height="120"/><rect x="180" y="65" width="60" height="135"/><rect x="280" y="50" width="60" height="150"/></g>
<g font-size="13" text-anchor="middle"><text x="110" y="74">400</text><text x="210" y="59">450</text><text x="310" y="44">500</text>
<text x="110" y="218">2024</text><text x="210" y="218">2025</text><text x="310" y="218">2026</text></g></svg>'''

beide("WPF-Grafiken_M_1", [
  mc("Wie hoch war der Umsatz 2025?", ["450.000 €", "450 €", "4.500 €", "45.000 €"], 0, "Die Einheit steht im Titel: „in Tausend €“ → 450 × 1.000 = 450.000 €.", bild=SAEULEN),
  mc("Welches Diagramm zeigt eine Entwicklung über die Zeit am besten?", ["Liniendiagramm", "Kreisdiagramm", "Schaubild mit Kästen", "Tabelle ohne Zahlen"], 0,
     "Linien zeigen den Verlauf. Kreise zeigen Anteile an einem Ganzen."),
  mc("Was prüfst du beim Grafik-Check zuerst?", ["Den Titel", "Die Farbe", "Die Schriftart", "Die Seitenzahl"], 0, "Titel → Einheit → Legende → Quelle."),
  mc("Wozu dient die Legende?", ["Sie zeigt, welches Muster oder welche Farbe zu welcher Reihe gehört.", "Sie nennt den Verfasser.", "Sie ist nur Dekoration.", "Sie zeigt die Seitenzahl."], 0,
     "Die Legende erklärt Farben und Muster."),
], [
  T(f="¿Cuánto fue la facturación en 2025?", e="La unidad está en el título: «in Tausend €» (en miles de €) → 450 × 1.000 = 450.000 €."),
  T(f="¿Qué gráfico muestra mejor una evolución en el tiempo?", o=["Gráfico de líneas", "Gráfico circular", "Esquema con cajas", "Tabla sin números"],
    e="Las líneas muestran la evolución. Los círculos muestran partes de un todo."),
  T(f="¿Qué compruebas primero al revisar un gráfico?", o=["El título", "El color", "El tipo de letra", "El número de página"], e="Título → unidad → leyenda → fuente."),
  T(f="¿Para qué sirve la leyenda?", o=["Muestra qué patrón o color pertenece a cada serie.", "Nombra al autor.", "Es solo decoración.", "Muestra el número de página."],
    e="La leyenda explica colores y patrones."),
])

beide("WPF-Grafiken_M_2", [
  rech("Wie viel Prozent des Umsatzes werden bar bezahlt?", 40, "100 % − 40 % − 20 % = 40 %", einheit="%", bild=KREIS, tipp="Alle Teile eines Kreises ergeben 100 %."),
  rech("Wie viel Euro Umsatz werden mit dem Handy bezahlt?", 16000, "80.000 € : 100 × 20 = 16.000 €", bild=KREIS),
  rech("Wie viel Prozent der Kunden zahlen bar?", 30, "24 × 100 : 80 = 30 %", einheit="%", sit="Von 80 Kunden zahlen heute 24 bar."),
  rech("Wie viele Kunden waren es insgesamt?", 900, "63 Kunden = 7 % → 63 : 7 × 100 = 900 Kunden", einheit="Kunden", sit="63 Kunden sind 7 % aller Kunden eines Tages."),
], [
  T(f="¿Qué porcentaje de la facturación se paga en efectivo?", e="100 % − 40 % − 20 % = 40 %."),
  T(f="¿Cuántos euros de facturación se pagan con el móvil?"),
  T(sit="De 80 clientes, hoy 24 pagan en efectivo.", f="¿Qué porcentaje de los clientes paga en efectivo?"),
  T(sit="63 clientes son el 7 % de todos los clientes de un día.", f="¿Cuántos clientes hubo en total?"),
])

beide("WPF-Grafiken_M_3", [
  rech("Um wie viel Prozent ist der Umsatz von 2024 bis 2026 gestiegen?", 25, "(500 − 400) × 100 : 400 = 25 %", einheit="%", bild=SAEULEN,
       tipp="Grundwert ist der alte Wert (2024)."),
  rech("Um wie viel Prozent ist die Kundenzahl gesunken?", 10, "(800 − 720) × 100 : 800 = 10 %", einheit="%", sit="Die Kundenzahl sinkt von 800 auf 720 pro Tag."),
  mc("Wie beschreibst du diese Veränderung richtig?", ["Um 6 Prozentpunkte gestiegen", "Um 6 % gestiegen", "Um 36 % gestiegen", "Gesunken"], 0,
     "Der Unterschied zwischen zwei Prozentzahlen wird in Prozentpunkten angegeben.", sit="Der Anteil der Kartenzahlungen steigt von 30 % auf 36 %."),
  mc("Was bedeutet 0 % in einem Diagramm „Veränderung zum Vorjahr“?", ["Genauso viel wie im Vorjahr", "Kein Umsatz", "Der Laden war zu", "Doppelt so viel"], 0,
     "0 % Veränderung = gleicher Wert wie im Vorjahr."),
], [
  T(f="¿En qué porcentaje subió la facturación de 2024 a 2026?", e="El valor base es el valor antiguo (2024)."),
  T(sit="El número de clientes baja de 800 a 720 al día.", f="¿En qué porcentaje bajó el número de clientes?"),
  T(sit="La parte de pagos con tarjeta sube del 30 % al 36 %.", f="¿Cómo describes correctamente este cambio?", o=["Subió 6 puntos porcentuales", "Subió un 6 %", "Subió un 36 %", "Bajó"],
    e="La diferencia entre dos porcentajes se da en puntos porcentuales."),
  T(f="¿Qué significa 0 % en un gráfico «variación respecto al año anterior»?", o=["Lo mismo que el año anterior", "Ninguna facturación", "La tienda estaba cerrada", "El doble"],
    e="0 % de variación = el mismo valor que el año anterior."),
])

TAB_WOCHE = tabelle(["Tag", "Umsatz", "Kunden"], [["Donnerstag", "5.400 €", "300"], ["Freitag", "6.300 €", "350"], ["Samstag", "8.100 €", "450"]], ["Insgesamt", "19.800 €", "1.100"])

beide("WPF-Grafiken_M_4", [
  rech("Wie hoch ist der Durchschnittsbon am Freitag?", 18.00, "6.300 € : 350 Kunden = 18,00 €", bild=TAB_WOCHE),
  rech("Wie hoch ist der Durchschnittsbon für alle drei Tage?", 18.00, "19.800 € : 1.100 Kunden = 18,00 €", bild=TAB_WOCHE, tipp="Summe Umsatz durch Summe Kunden."),
  rech("Wie hoch ist der Umsatz je m²?", 3000, "450.000 € : 150 m² = 3.000 €", sit="Die Textilabteilung hat 150 m² und macht 450.000 € Umsatz im Jahr."),
  mc("Wo steht in einer Tabelle meist der Grundwert (das Ganze)?", ["In der Summenzeile („Insgesamt“)", "In der Kopfzeile", "In der Fußnote", "Gar nicht"], 0,
     "Die Summenzeile enthält das Ganze = 100 %."),
], [
  T(f="¿Cuál es el tique medio del viernes?"),
  T(f="¿Cuál es el tique medio de los tres días?", e="Suma de la facturación dividida por la suma de clientes."),
  T(sit="La sección textil tiene 150 m² y factura 450.000 € al año.", f="¿Cuál es la facturación por m²?"),
  T(f="¿Dónde está normalmente en una tabla el valor base (el todo)?", o=["En la fila de totales («Insgesamt»)", "En la fila de cabecera", "En la nota al pie", "En ninguna parte"],
    e="La fila de totales contiene el todo = 100 %."),
])

beide("WPF-Grafiken_M_5", [
  mc("Wie ist die Aussage „Der Umsatz ist 2026 gesunken.“ zu bewerten?", ["Falsch – die Richtung ist verdreht.", "Richtig", "Steht nicht in der Grafik", "Übertrieben, aber richtig"], 0,
     "Von 450 auf 500 Tausend € ist der Umsatz gestiegen.", bild=SAEULEN),
  mc("Wie ist die Aussage „Der Umsatz ist gestiegen, weil die Werbung besser war.“ zu bewerten?", ["Kann man aus der Grafik nicht ableiten", "Richtig", "Falsch", "Übertrieben"], 0,
     "Die Grafik zeigt Zahlen, aber keine Gründe.", bild=SAEULEN),
  mc("Was bewirkt eine y-Achse, die bei 7,5 statt bei 0 beginnt?", ["Unterschiede wirken größer, als sie sind.", "Nichts", "Alles wirkt kleiner", "Die Grafik wird genauer"], 0,
     "Eine abgeschnittene Achse übertreibt Unterschiede."),
  mc("Was gehört in die Einleitung einer Grafikbeschreibung?", ["Titel, Quelle, Zeitraum, Einheit", "Deine Meinung", "Das Fazit", "Nur die höchste Zahl"], 0,
     "Einleitung – Beschreibung – Fazit."),
], [
  T(f="¿Cómo se valora la frase «La facturación bajó en 2026»?", o=["Falsa: la dirección está al revés.", "Correcta", "No está en el gráfico", "Exagerada pero correcta"],
    e="De 450 a 500 mil € la facturación subió."),
  T(f="¿Cómo se valora la frase «La facturación subió porque la publicidad fue mejor»?", o=["No se puede deducir del gráfico", "Correcta", "Falsa", "Exagerada"],
    e="El gráfico muestra cifras, pero no motivos."),
  T(f="¿Qué provoca un eje y que empieza en 7,5 en lugar de 0?", o=["Las diferencias parecen mayores de lo que son.", "Nada", "Todo parece más pequeño", "El gráfico es más exacto"],
    e="Un eje cortado exagera las diferencias."),
  T(f="¿Qué va en la introducción de una descripción de gráfico?", o=["Título, fuente, periodo, unidad", "Tu opinión", "La conclusión", "Solo la cifra más alta"],
    e="Introducción – descripción – conclusión."),
])

beide("WPF-Grafiken_M_6", [
  mc("Welcher Strom im Wirtschaftskreislauf ist das?", ["Geldstrom vom Haushalt zum Unternehmen (Konsumausgaben)", "Güterstrom zum Unternehmen", "Geldstrom zum Haushalt (Lohn)", "Güterstrom zum Haushalt"], 0,
     "Der Kunde zahlt für Waren: Geld fließt zum Unternehmen.", sit="Ein Kunde bezahlt in der Hafenhaus GmbH seinen Einkauf mit Kreditkarte."),
  mc("Welcher Strom ist der Gegenstrom zur Arbeitsleistung?", ["Löhne und Gehälter", "Konsumgüter", "Konsumausgaben", "Steuern"], 0, "Geld fließt immer gegen die Leistung."),
  mc("Was zeigt der Schnittpunkt von Angebots- und Nachfragekurve?", ["Den Gleichgewichtspreis", "Den höchsten Preis", "Den Angebotsüberschuss", "Die Kosten"], 0,
     "Im Schnittpunkt sind Angebot und Nachfrage gleich."),
  mc("Welche Diagrammart passt, um die Kundenzahlen von sechs Tagen zu vergleichen?", ["Säulendiagramm", "Kreisdiagramm", "Schaubild mit Pfeilen", "Gar keines"], 0,
     "Säulen eignen sich zum Vergleichen von Werten."),
], [
  T(sit="Un cliente paga su compra en Hafenhaus GmbH con tarjeta de crédito.", f="¿Qué flujo del circuito económico es?", o=["Flujo de dinero del hogar a la empresa (gastos de consumo)",
    "Flujo de bienes hacia la empresa", "Flujo de dinero hacia el hogar (salario)", "Flujo de bienes hacia el hogar"], e="El cliente paga por mercancía: el dinero va a la empresa."),
  T(f="¿Qué flujo es el contrario al trabajo realizado?", o=["Salarios y sueldos", "Bienes de consumo", "Gastos de consumo", "Impuestos"], e="El dinero siempre va en sentido contrario a la prestación."),
  T(f="¿Qué muestra el punto de corte de las curvas de oferta y demanda?", o=["El precio de equilibrio", "El precio más alto", "El exceso de oferta", "Los costes"],
    e="En el punto de corte oferta y demanda son iguales."),
  T(f="¿Qué tipo de gráfico sirve para comparar el número de clientes de seis días?", o=["Gráfico de columnas", "Gráfico circular", "Esquema con flechas", "Ninguno"],
    e="Las columnas sirven para comparar valores."),
])

# ---------------------------------------------------------------- LFX (nur deutsch verlinkt)
setze("LFX_M_1_Selbsttest.html", [
  mc("Was machst du richtig?", ["Bildschirm sperren", "Den PC anlassen – ist ja nur kurz", "Das Passwort auf einen Zettel am Bildschirm schreiben", "Den Kunden die Kundendaten zeigen"], 0,
     "Datensicherheit: Unbefugte dürfen keine Daten sehen.", sit="Du gehst kurz in die Pause. Am Kassen-PC ist die Kundendatei geöffnet."),
  mc("Ist das erlaubt?", ["Nein – Kundendaten dürfen ohne Einwilligung nicht an Dritte gegeben werden.", "Ja, wenn sie dafür bezahlen.", "Ja, immer.", "Nur an Freunde."], 0,
     "Datenschutz (DSGVO): Weitergabe nur mit Einwilligung.", sit="Eine fremde Firma möchte die Kundenliste der Hafenhaus GmbH für Werbung kaufen."),
  mehr("Welche zwei Maßnahmen dienen der Datensicherheit?", ["Tägliche Datensicherung", "Virenschutz aktualisieren", "Passwort an alle verschicken", "Daten offen auf den Tisch legen", "Kein Passwort benutzen"], [0, 1],
       "Datensicherheit schützt Daten vor Verlust und fremdem Zugriff."),
  mc("Welches Gesetz regelt den Datenschutz in Europa?", ["Die Datenschutz-Grundverordnung (DSGVO)", "Das Jugendarbeitsschutzgesetz", "Das Handelsgesetzbuch", "Das Ladenschlussgesetz"], 0,
     "Die DSGVO gilt in der ganzen EU."),
])

setze("LFX_M_2_Selbsttest.html", [
  reihe("Ordne nach dem EVA-Prinzip.", ["Eingabe: Ware an der Kasse scannen", "Verarbeitung: Die Kasse bildet die Summe", "Ausgabe: Der Kassenbon wird gedruckt"],
        "Eingabe – Verarbeitung – Ausgabe."),
  mc("Was ist ein Intranet?", ["Ein internes Netzwerk nur für Mitarbeiter", "Das öffentliche Internet", "Ein Kassenbon", "Ein Drucker"], 0, "Im Intranet stehen z. B. Dienstpläne und Anweisungen."),
  mc("Wo findest du die Information am besten?", ["Im Intranet des Betriebs", "In einer Suchmaschine im Internet", "In der Tageszeitung", "Im Radio"], 0,
     "Firmeninterne Informationen stehen im Intranet.", sit="Du möchtest wissen, wann du nächste Woche Dienst hast."),
  mc("Welcher Vorgang ist eine Eingabe?", ["Neue Ware im System erfassen", "Eine Liste ausdrucken", "Den Bon drucken", "Die Summe am Bildschirm anzeigen"], 0, "Erfassen = Eingabe."),
])

setze("LFX_M_3_Selbsttest.html", [
  mc("Welche Vorschrift schützt die Kunden hier?", ["Preisangabenverordnung (Grundpreis)", "Jugendarbeitsschutzgesetz", "Betriebsverfassungsgesetz", "Arbeitszeitgesetz"], 0,
     "Der Grundpreis (z. B. je kg) macht Packungen vergleichbar.", sit="Am Regal steht bei Kaffee nicht nur der Preis der Packung, sondern auch der Preis je kg."),
  mc("Welches Recht hat der Kunde?", ["14 Tage Widerrufsrecht", "Kein Recht, gekauft ist gekauft", "Nur Gutschein", "Umtausch nur mit Kassenbon im Laden"], 0,
     "Beim Online-Kauf gilt ein 14-tägiges Widerrufsrecht.", sit="Ein Kunde hat im Onlineshop der Hafenhaus GmbH eine Jacke bestellt und möchte sie zurückgeben."),
  mc("Wer berät Verbraucher unabhängig?", ["Die Verbraucherzentrale", "Der Hersteller", "Der Verkäufer mit Provision", "Die Werbeagentur"], 0, "Verbraucherzentralen sind unabhängig."),
  mc("Welchen Nutzen haben Testergebnisse (z. B. Stiftung Warentest)?", ["Der Markt wird überschaubarer.", "Die Preise steigen.", "Waren werden verboten.", "Kein Nutzen"], 0,
     "Tests helfen Kunden beim Vergleichen."),
])

setze("LFX_M_4_Selbsttest.html", [
  mc("Wer ist zuständig?", ["Das Eichamt", "Die IHK", "Das Finanzamt", "Die Berufsgenossenschaft"], 0, "Das Eichamt prüft Waagen.",
     sit="Die Waage an der Käsetheke muss überprüft werden."),
  mc("Wer ist die zuständige Stelle für die Ausbildung und nimmt Prüfungen ab?", ["Die IHK", "Das Gewerbeaufsichtsamt", "Die Agentur für Arbeit", "Das Eichamt"], 0, "IHK = zuständige Stelle."),
  mc("Wer überwacht den Jugendarbeitsschutz?", ["Das Gewerbeaufsichtsamt", "Die IHK", "Die Krankenkasse", "Die Verbraucherzentrale"], 0, "Die Gewerbeaufsicht ist die staatliche Aufsichtsbehörde."),
  mc("Wer kontrolliert die Hygiene?", ["Die Lebensmittelüberwachung", "Das Finanzamt", "Die IHK", "Die Agentur für Arbeit"], 0, "Lebensmittelkontrolleure prüfen Hygiene und Kennzeichnung.",
     sit="In der Bäckereiabteilung der Hafenhaus GmbH steht unangemeldet eine Kontrolle vor der Tür."),
])

setze("LFX_M_5_Selbsttest.html", [
  reihe("Bringe die Phasen eines Projekts in die richtige Reihenfolge.", ["Ziel festlegen", "Planen", "Durchführen", "Abschließen und auswerten"], "Ziel – planen – durchführen – abschließen."),
  mc("Was davon ist ein Projekt?", ["Einen Online-Shop einführen", "Die Kasse täglich abrechnen", "Ware auszeichnen", "Regale auffüllen"], 0,
     "Ein Projekt ist einmalig, befristet und hat ein Ziel. Routinearbeiten sind keine Projekte."),
  mc("Was passiert in der ersten Projektsitzung?", ["Ziel vorstellen und Grobtermine planen", "Das Ergebnis präsentieren", "Die Feier planen", "Nichts"], 0, "Zu Beginn: Ziel und Zeitrahmen klären."),
  mc("Wofür ist Projektarbeit NICHT geeignet?", ["Für Routinearbeit", "Für die Neugestaltung des Service-Points", "Für die Eröffnung einer Abteilung", "Für eine Jubiläumsaktion"], 0,
     "Wiederkehrende Aufgaben brauchen kein Projekt."),
])

setze("LFX_M_6_Selbsttest.html", [
  mc("Was verbessert das Betriebsklima?", ["Anerkennung und offene Gespräche", "Beurteilungen öffentlich aushängen", "Beschwerden nur telefonisch annehmen", "Keine Pausen"], 0,
     "Wertschätzung und offene Kommunikation fördern ein gutes Klima.", sit="In der Abteilung ist die Stimmung schlecht, viele sind oft krank."),
  mc("Welche Folge hat ein gutes Betriebsklima?", ["Weniger Fehlzeiten", "Mehr Krankmeldungen", "Mehr Kündigungen", "Weniger Motivation"], 0, "Zufriedene Mitarbeiter fehlen seltener."),
  mc("Was ist ein ergonomischer Arbeitsplatz?", ["Stuhl und Stehhilfe passen zum Körper", "Der Bildschirm steht hinter dir", "Schweres Heben ohne Hilfe", "Kein Licht"], 0,
     "Ergonomie = Arbeitsplatz an den Menschen anpassen."),
  mehr("Welche zwei Angebote helfen gegen Stress?", ["Betriebssport", "Ein Entspannungskurs", "Mehr Überstunden", "Pausen streichen", "Lauter Lärm"], [0, 1],
       "Bewegung und Entspannung bauen Stress ab."),
])
