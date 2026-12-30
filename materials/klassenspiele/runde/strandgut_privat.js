/* Strandgut – bunte maritime Motive für den Spieleabend. Alle selbst gezeichnet, Fläche 100×100. */
(function(){
const R=(x,y,w,h,f,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const L=(d,f,w)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w||5}" stroke-linecap="round" stroke-linejoin="round"/>`;
const Ring=(x,y,r,f,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
const rot='#d9483b',blau='#2f7fd1',see='#1f6fb2',himmel='#8fd0ee',gelb='#f2c230',gruen='#2f9e5b',dunkel='#33333d',grau='#9aa4b2',braun='#9a6535',sand='#e3c08a',orange='#ee8a2a',weiss='#fff',rosa='#e9879b',lila='#8a5bc4';
const welle=(y,f)=>P(`M0 ${y}q12.5 -9 25 0t25 0t25 0t25 0V100H0Z`,f||see);
const m=(w,b)=>({w,b});
window.INHALT={motive:[
m('Leuchtturm',welle(84)+P('M34 86L40 32H60L66 86Z',weiss)+P('M38 48H62L63 60H37ZM36 72H64L65 82H35Z',rot)+R(40,18,20,14,gelb)+P('M36 20L50 6L64 20Z',rot)+L('M30 20L10 14M30 28L10 34M70 20L90 14M70 28L90 34',gelb,4)),
m('Anker',Ring(50,18,9,dunkel,6)+L('M50 28V86M32 40H68',dunkel,8)+L('M16 58Q18 86 50 86T84 58',dunkel,8)+P('M8 64L16 48L28 62ZM92 64L84 48L72 62Z',dunkel)),
m('Segelboot',welle(78)+P('M14 66H86L72 84H28Z',braun)+L('M50 66V10',dunkel,4)+P('M54 14L84 60H54Z',rot)+P('M46 22L20 60H46Z',weiss)+L('M46 22L20 60H46Z',grau,2)),
m('Fisch',P('M10 50Q36 16 70 42L92 24Q84 50 92 76L70 58Q36 86 10 50Z',orange)+L('M42 30Q32 50 42 71M56 34Q48 50 56 67',weiss,7)+C(27,45,4,dunkel)+C(84,18,4,himmel)+C(16,24,5,himmel)),
m('Seestern',P('M50 8L61 36L92 38L68 58L77 88L50 71L23 88L32 58L8 38L39 36Z',orange)+C(50,50,3,gelb)+C(50,30,3,gelb)+C(70,45,3,gelb)+C(63,68,3,gelb)+C(37,68,3,gelb)+C(30,45,3,gelb)),
m('Muschel',P('M38 86L10 46Q10 14 50 12Q90 14 90 46L62 86Z',rosa)+L('M50 82V18M45 82L24 26M55 82L76 26M42 82L14 46M58 82L86 46','#b85570',3)+R(34,82,32,9,'#b85570',3)),
m('Krabbe',E(50,60,28,19,rot)+L('M26 54Q10 46 14 30M74 54Q90 46 86 30M26 66L10 74M30 74L18 88M74 66L90 74M70 74L82 88',rot,6)+P('M14 34Q0 22 12 12L14 24L20 10Q32 22 14 34ZM86 34Q100 22 88 12L86 24L80 10Q68 22 86 34Z',rot)+L('M42 43V34M58 43V34',rot,4)+C(42,31,5,weiss)+C(58,31,5,weiss)+C(42,31,2,dunkel)+C(58,31,2,dunkel)),
m('Möwe',R(44,78,14,22,braun)+E(48,56,26,17,weiss)+L('M22 50L48 54L30 68Z',grau,3)+P('M20 50L52 52L28 70L6 62Z',grau)+C(68,36,14,weiss)+P('M80 34L96 40L80 44Z',orange)+C(71,33,3,dunkel)+L('M46 72V80M56 72V80',orange,4)+L('M56 30Q50 48 62 58',weiss,10)),
m('Welle',P('M4 84Q8 30 46 18Q82 10 90 36Q94 56 74 56Q60 54 64 42Q50 38 46 54Q44 76 96 68V92H4Z',blau)+L('M16 72Q22 40 48 28Q70 20 80 34',weiss,4)+C(88,22,3,blau)+C(80,14,2.5,blau)),
m('Sonne',C(50,50,22,gelb)+L('M50 8V20M50 80V92M8 50H20M80 50H92M20 20L29 29M71 71L80 80M80 20L71 29M29 71L20 80',orange,7)+C(42,45,3,dunkel)+C(58,45,3,dunkel)+L('M40 57Q50 66 60 57',dunkel,4)),
m('Wal',P('M8 58Q10 30 46 30Q70 30 74 54Q80 50 82 36Q72 30 70 20Q82 22 85 30Q88 22 98 20Q98 32 88 37Q88 70 62 78Q30 86 14 74Z',blau)+P('M10 62Q36 70 66 62Q60 80 36 80Q18 78 10 62Z','#cfe3f5')+C(26,50,3.5,dunkel)+L('M36 28V14M36 14Q28 6 22 14M36 14Q44 6 50 14',himmel,4)),
m('Krake',E(50,34,26,24,lila)+L('M30 46Q22 70 8 66M38 54Q34 82 20 88M48 56Q44 80 50 92M60 54Q68 80 80 88M70 46Q80 70 92 66',lila,8)+C(41,34,6,weiss)+C(59,34,6,weiss)+C(41,35,3,dunkel)+C(59,35,3,dunkel)),
m('Qualle',P('M18 50Q18 10 50 10T82 50Q72 58 66 50Q58 58 50 50Q42 58 34 50Q28 58 18 50Z',rosa)+L('M28 58Q20 68 30 76T26 92M42 58Q34 68 44 76T40 92M58 58Q50 68 60 76T56 92M72 58Q64 68 74 76T70 92',rosa,4)+C(40,32,3,dunkel)+C(60,32,3,dunkel)),
m('Seepferdchen',P('M42 16Q62 6 68 26Q68 36 58 40Q74 56 60 72Q52 80 60 84Q68 84 66 76Q76 80 70 90Q56 98 46 88Q38 78 50 66Q58 56 46 46Q36 40 42 28L16 28V20Z',orange)+C(52,22,3.5,dunkel)+P('M64 46L80 52L66 62Z',gelb)+L('M46 12L48 4M58 11L64 4',orange,4)),
m('Schildkröte',E(46,54,30,23,gruen)+L('M46 32V76M20 54H72M28 38L64 70M64 38L28 70','#1f7a43',3)+C(84,48,11,'#7cc46a')+C(87,45,2.5,dunkel)+E(24,80,11,6,'#7cc46a')+E(66,80,11,6,'#7cc46a')+E(24,29,11,6,'#7cc46a')+E(66,29,11,6,'#7cc46a')),
m('Hai',P('M6 56Q30 34 56 40L66 14L72 42Q80 44 84 48L96 32L92 56L96 74L82 60Q58 76 30 68Z',grau)+P('M10 58Q30 70 60 66Q40 76 24 68Z',weiss)+C(24,52,3,dunkel)+L('M14 62L20 66L24 62L30 67L34 63',dunkel,2)+L('M40 50V60M46 50V60',dunkel,2)+welle(86)),
m('Delfin',welle(84)+P('M10 70Q16 30 52 24L58 8Q66 16 66 28Q90 40 90 64L98 58L94 76L96 86L84 76L74 82Q78 68 76 62Q66 42 40 46Q28 50 24 62L10 76Z','#5b8fb9')+C(36,37,3,dunkel)),
m('Rettungsring',Ring(50,50,30,weiss,18)+`<circle cx="50" cy="50" r="30" fill="none" stroke="#d9483b" stroke-width="18" stroke-dasharray="23.56 23.56"/>`+Ring(50,50,40,dunkel,1.5)+Ring(50,50,20,dunkel,1.5)),
m('Steuerrad',L('M50 6V94M6 50H94M19 19L81 81M81 19L19 81',braun,6)+Ring(50,50,30,braun,9)+C(50,50,11,braun)+C(50,50,5,gelb)),
m('Kompass',C(50,54,38,gelb)+C(50,54,31,weiss)+Ring(50,12,6,gelb,4)+P('M50 26L60 54H40Z',rot)+P('M50 82L60 54H40Z',blau)+C(50,54,4,dunkel)+L('M22 54H28M72 54H78',dunkel,3)),
m('Schatztruhe',P('M14 46Q14 20 50 20T86 46Z',braun)+R(14,46,72,38,braun,3)+L('M14 46H86M28 24V84M72 24V84',gelb,6)+R(43,42,14,18,gelb,2)+C(50,50,3,dunkel)),
m('Flaschenpost',welle(72)+`<g transform="rotate(-25 50 55)">${R(18,40,52,30,'#9fd8b4',12)}${R(68,48,16,14,'#9fd8b4')}${R(83,47,10,16,braun,2)}${R(28,47,30,16,weiss,2)}${L('M32 52H54M32 58H48',grau,2)}</g>`),
m('Palmeninsel',welle(80)+E(50,82,34,12,sand)+L('M50 78Q56 56 48 34',braun,8)+P('M48 34Q30 16 10 30Q30 26 48 34ZM48 34Q68 14 90 30Q70 26 48 34ZM48 34Q38 8 18 8Q38 16 48 34ZM48 34Q58 6 80 10Q60 16 48 34ZM48 34Q22 32 18 52Q32 38 48 34ZM48 34Q76 32 80 52Q66 38 48 34Z',gruen)+C(44,39,5,braun)+C(54,39,5,braun)),
m('Sandburg',R(22,50,56,36,sand)+R(12,36,20,50,sand)+R(68,36,20,50,sand)+P('M12 36V28H17V34H20V28H24V34H27V28H32V36ZM68 36V28H73V34H76V28H80V34H83V28H88V36ZM34 50V42H41V48H46V42H54V48H59V42H66V50Z',sand)+P('M42 86V70Q50 60 58 70V86Z',braun)+L('M50 42V14',braun,3)+P('M51 14L70 20L51 27Z',rot)+R(4,86,92,8,'#cfa55f',3)),
m('Eimer mit Schaufel',L('M20 44Q40 10 60 44',grau,4)+P('M18 42H62L56 88H24Z',rot)+R(16,40,48,7,'#a5342d',3)+L('M84 16L74 62',gelb,7)+L('M76 16H92',gelb,7)+P('M64 60L86 64L80 90Q68 92 62 82Z',blau)),
m('Sonnenschirm',P('M10 46Q16 10 52 10T92 46Z',rot)+P('M34 46Q38 12 52 10Q42 18 50 46ZM66 46Q70 20 52 10Q84 16 80 46Z',weiss)+L('M52 46L44 90',braun,5)+E(48,90,40,6,sand)),
m('Strandkorb',P('M24 88V22Q28 8 56 10Q78 14 78 40L70 42V58H80V88Z',sand)+P('M34 16H64V40H34Z',blau)+L('M40 16V40M50 16V40M60 16V40',weiss,4)+R(30,54,44,12,blau,3)+L('M30 70H76M30 78H76',braun,2)+R(24,88,8,6,braun)+R(70,88,8,6,braun)),
m('Liegestuhl',L('M18 14L72 88M66 46L24 88M50 88H90',braun,7)+P('M22 18L32 14L64 62L86 62L84 72L58 72Z',gelb)+L('M31 27L40 23M41 41L50 37M51 55L60 51',rot,5)),
m('Wasserball',C(50,50,38,weiss)+P('M50 50L50 12Q76 14 85 34Z',rot)+P('M50 50L85 66Q74 88 50 88Z',blau)+P('M50 50L15 66Q8 48 15 34Z',gelb)+Ring(50,50,38,dunkel,2)+C(50,50,6,weiss)+Ring(50,50,6,dunkel,2)),
m('Piratenflagge',L('M14 8V94',braun,6)+R(18,12,70,52,dunkel)+C(53,32,13,weiss)+R(45,40,16,8,weiss,2)+C(48,31,4,dunkel)+C(58,31,4,dunkel)+L('M36 48L70 60M70 48L36 60',weiss,5)),
m('U-Boot',E(50,62,40,22,gelb)+R(38,30,24,20,gelb,5)+L('M56 30V16H68',grau,5)+C(32,62,8,himmel)+C(52,62,8,himmel)+C(72,62,8,himmel)+L('M8 50V74',grau,6)+C(78,18,3,himmel)+C(84,30,4,himmel)),
m('Dampfer',welle(78)+P('M8 58H92L80 82H20Z',dunkel)+R(22,42,54,16,weiss)+R(34,22,12,20,rot)+R(56,22,12,20,rot)+R(34,22,12,6,dunkel)+R(56,22,12,6,dunkel)+C(30,50,4,blau)+C(46,50,4,blau)+C(62,50,4,blau)+C(50,12,6,grau)+C(62,7,5,grau)+C(74,14,7,grau)),
m('Ruderboot',welle(68)+P('M8 52H92Q86 78 64 78H36Q14 78 8 52Z',braun)+R(8,50,84,6,sand,2)+L('M38 40L18 86M62 40L82 86',sand,5)+E(16,88,5,9,sand)+E(84,88,5,9,sand)),
m('Angel',L('M12 90Q40 20 82 12',braun,6)+L('M82 12V62',dunkel,2)+L('M82 62V72Q82 80 74 76',grau,3)+C(28,70,8,grau)+P('M50 80Q64 68 78 80L90 70V92L78 82Q64 92 50 80Z',orange)+C(58,79,2.5,dunkel)),
m('Fischernetz',L('M16 24Q50 36 84 20M16 24Q14 70 36 86M84 20Q90 66 68 86M36 86H68M32 28L48 86M50 30L60 86M68 26L76 74M32 28L20 66M16 44Q50 56 86 42M20 66Q50 76 80 66',braun,3)+C(16,22,6,orange)+C(38,29,6,orange)+C(62,28,6,orange)+C(84,19,6,orange)),
m('Boje',welle(74)+P('M30 76L40 34H60L70 76Z',rot)+P('M35 56H65L68 66H32Z',weiss)+R(46,20,8,14,dunkel)+C(50,15,8,gelb)+L('M34 14L26 10M66 14L74 10',gelb,3)),
m('Fernrohr',`<g transform="rotate(-22 50 50)">${R(8,42,30,16,dunkel,2)}${R(36,38,28,24,braun,2)}${R(62,34,28,32,braun,3)}${R(88,32,7,36,gelb,2)}${L('M38 38V62M64 34V66',gelb,5)}</g>`+L('M50 62L34 92M50 62L68 92',dunkel,4)),
m('Taucherbrille',L('M12 44H4M88 44H96',dunkel,8)+R(12,28,76,38,blau,18)+R(19,34,28,26,'#cfe8fb',11)+R(53,34,28,26,'#cfe8fb',11)+P('M42 66Q50 48 58 66Z',blau)+L('M90 18V72Q90 86 74 84T62 76',orange,7)),
m('Schwimmflossen',P('M24 12Q36 6 40 18L44 46L48 84Q28 94 6 84L18 46Z',gruen)+P('M60 18Q64 6 76 12L82 46L94 84Q72 94 52 84L56 46Z',gruen)+E(31,26,8,11,dunkel)+E(69,26,8,11,dunkel)+L('M26 52L22 80M36 52V82M64 52V82M74 52L78 80','#1f7a43',4)),
m('Surfbrett',welle(80)+`<g transform="rotate(24 50 50)">${E(50,48,17,44,orange)}${L('M50 8V88',weiss,4)}${P('M34 40Q50 52 66 40V52Q50 64 34 52Z',blau)}</g>`),
m('Pinguin',E(50,54,28,38,dunkel)+E(50,62,18,28,weiss)+C(42,32,6,weiss)+C(58,32,6,weiss)+C(42,33,3,dunkel)+C(58,33,3,dunkel)+P('M42 40H58L50 52Z',orange)+E(38,92,11,5,orange)+E(62,92,11,5,orange)+L('M24 46Q10 60 14 72M76 46Q90 60 86 72',dunkel,8)),
m('Robbe',P('M10 84Q20 70 40 70Q48 34 62 22Q80 12 86 30Q92 46 78 52Q82 72 68 84L76 92H50L44 86L22 92L8 92Z','#7d8a9c')+C(70,28,3.5,dunkel)+C(86,36,4,dunkel)+L('M78 42L96 40M78 46L94 52',dunkel,1.5)+C(84,11,10,rot)+L('M76 8Q84 14 92 8',weiss,3)),
m('Koralle',L('M50 90V46M50 66Q28 62 26 36M26 52L12 40M50 54Q70 50 70 22M70 36L86 24M50 46Q40 30 46 14',rot,8)+E(50,92,34,7,sand)),
m('Regenwolke',C(32,40,18,grau)+C(52,30,22,grau)+C(72,42,16,grau)+R(32,40,40,18,grau)+L('M32 68L26 82M52 68L46 82M72 68L66 82M42 82L38 92M62 82L58 92',blau,5)),
m('Mond über dem Meer',R(0,0,100,100,'#14264f')+C(50,34,20,'#ffe9a8')+C(60,28,17,'#14264f')+C(18,20,3,weiss)+C(82,16,2.5,weiss)+C(78,48,2,weiss)+welle(70)+L('M42 80H58M38 89H62','#ffe9a8',3)),
m('Sonnenuntergang',R(0,0,100,62,orange)+P('M24 62A26 26 0 0 1 76 62Z',gelb)+L('M50 26V14M24 38L16 30M76 38L84 30M14 56H4M86 56H96',gelb,5)+R(0,62,100,38,see)+L('M32 72H68M38 82H62M44 92H56',gelb,4)),
m('Gewitter',C(30,36,18,dunkel)+C(52,26,22,dunkel)+C(72,38,16,dunkel)+R(30,36,42,18,dunkel)+P('M54 46L34 72H48L40 96L70 62H54L66 46Z',gelb)),
m('Lenkdrache',P('M56 6L84 34L48 66L28 30Z',rot)+P('M56 6L48 66L28 30Z',gelb)+L('M56 6L48 66M28 30L84 34',dunkel,2)+L('M48 66Q30 74 40 82T22 94',dunkel,2)+P('M32 74L42 78L34 84ZM24 88L34 92L22 98Z',blau)),
m('Windmühle',P('M34 92L40 44H60L66 92Z',weiss)+L('M34 92L40 44H60L66 92Z',grau,2)+P('M36 46L50 30L64 46Z',braun)+R(45,70,10,22,braun)+L('M22 14L78 68M78 14L22 68',dunkel,4)+L('M26 14L40 28M76 18L62 32M24 62L38 50M74 68L60 54',sand,9)+C(50,41,5,rot)),
m('Holzsteg',R(0,62,100,38,see)+L('M14 40V86M46 40V86M78 40V86',braun,7)+R(4,48,86,11,sand,2)+L('M22 48V59M38 48V59M54 48V59M70 48V59',braun,2)+L('M88 46V26',dunkel,3)+C(88,22,6,gelb)),
m('Laterne',Ring(50,14,8,dunkel,4)+P('M28 34L38 22H62L72 34Z',dunkel)+R(32,34,36,44,'#ffe9a8')+L('M32 34V78M68 34V78M50 34V78',dunkel,4)+P('M50 44Q62 60 50 68Q38 60 50 44Z',orange)+R(24,78,52,10,dunkel,3)),
m('Papagei',R(10,74,80,7,braun,3)+P('M36 70Q24 30 50 16Q72 8 74 32Q78 60 56 72Z',gruen)+P('M40 72L34 96L48 94L52 72Z',rot)+P('M70 24Q88 26 82 42Q78 34 68 36Z',gelb)+C(61,28,6,weiss)+C(62,28,3,dunkel)+P('M44 40Q36 56 50 68Q62 56 56 42Z',blau)),
m('Cocktail',P('M16 22H84L50 58Z',orange)+L('M16 22H84L50 58ZM50 58V86M32 88H68',grau,4)+L('M54 42L72 6',rot,4)+C(78,24,12,gelb)+L('M78 14V34M68 24H88',weiss,2)),
m('Fischerhütte',welle(84)+L('M26 70V92M74 70V92',braun,6)+R(20,40,60,34,rot)+P('M12 42L50 14L88 42Z',dunkel)+R(30,52,14,22,weiss)+C(64,56,8,himmel)+Ring(64,56,8,weiss,3)),
m('Kapitänsmütze',P('M14 52Q4 22 50 18T86 52Z',weiss)+L('M14 52Q4 22 50 18T86 52',grau,2)+R(16,50,68,18,dunkel,3)+P('M18 66Q50 96 82 66Z',dunkel)+Ring(50,44,5,gelb,3)+L('M50 48V60M42 54Q50 66 58 54',gelb,3)),
m('Seemannsknoten',L('M4 64H30Q62 64 66 38Q68 18 50 18T34 38Q38 64 70 64H96',braun,10)+L('M4 64H30Q62 64 66 38Q68 18 50 18T34 38Q38 64 70 64H96',sand,4)),
m('Zelt',P('M8 82L50 16L92 82Z',blau)+P('M50 16L34 82H66Z',dunkel)+P('M50 16L66 82L58 82Z',himmel)+L('M50 16V6',braun,3)+P('M51 6L64 10L51 14Z',rot)+R(4,82,92,8,gruen,3)),
m('Regenbogen',L('M10 78A40 40 0 0 1 90 78',rot,8)+L('M18 78A32 32 0 0 1 82 78',gelb,8)+L('M26 78A24 24 0 0 1 74 78',gruen,8)+L('M34 78A16 16 0 0 1 66 78',blau,8)+C(14,80,10,weiss)+C(86,80,10,weiss)+Ring(14,80,10,grau,2)+Ring(86,80,10,grau,2)),
m('Vulkan',P('M6 90L36 38H64L94 90Z',braun)+P('M36 38L42 52L48 44L54 60L60 42L64 38Z',rot)+C(42,26,9,grau)+C(56,18,11,grau)+C(70,10,7,grau)+L('M38 34L30 22M62 34L74 26',orange,4)),
m('Hummer',E(50,52,13,22,rot)+P('M42 70H58L68 90Q50 82 32 90Z',rot)+L('M40 46L22 40L18 28M60 46L78 40L82 28M38 58L22 62M62 58L78 62M40 66L28 76M60 66L72 76',rot,5)+E(17,19,10,14,rot)+E(83,19,10,14,rot)+L('M17 6V20M83 6V20',weiss,3)+L('M46 30Q40 12 32 6M54 30Q60 12 68 6',rot,2)+C(45,36,2.5,dunkel)+C(55,36,2.5,dunkel))
]};
})();
