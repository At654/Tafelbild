/* Zeugnispunkte und Note je Lernfeld – gemeinsam genutzt von Punktekonto/index.html (Schüler) und Lehreransicht/punktekonto.html.
   Gewichtung: Klausuren 50 %, Fachgespräch 20 %, Lerneinsatz (alles übrige) 30 %. Note nach dem Schlüssel unten. */
(function(g){
  var GEW={klausur:50,fg:20,le:30};
  var NOTEN=[[92,1],[81,2],[67,3],[50,4],[30,5]];
  var KL_FEST={LF1:2,LF2:2,LF3:2,LF4:1,LF5:1,LF8:1};   /* übrige Lernfelder: je Klasse einstellbar (Standard 1) */
  var LE_MAX={LF2:200};                                /* Lerneinsatz (Teil I) laut Papier-Punktekonto, sonst 170 P */
  function noteVon(p){for(var i=0;i<NOTEN.length;i++)if(p>=NOTEN[i][0])return NOTEN[i][1];return 6;}
  function lfVon(t){var m=String(t||'').match(/^(LF\d+|WiSo\d|WPF-[A-Za-z]+)(?=\s|$)/);return m?m[1]:'';}
  function r1(x){return Math.round(x*10)/10;}
  var SPIEL_JE_MODUL=5;                                /* Spiele (Kahoot, Lern-Apps, Live-Einstiege, Escape Rooms) höchstens so viele Punkte je Modul */
  /* Lerneinsatz-Punkte: Spiele mit Modulnummer im Titel ("M3", "Modul 3") werden je Modul bei SPIEL_JE_MODUL gedeckelt */
  function leSumme(liste){
    var p=0,sp={};
    liste.forEach(function(e){
      var m=e.kategorie==='spiel'&&String(e.titel||'').match(/(?:^|[^A-Za-z0-9])(?:Modul|M|C)[ _]?(\d+)(?![0-9])/);
      if(m)sp[m[1]]=(sp[m[1]]||0)+Number(e.punkte);else p+=Number(e.punkte);
    });
    for(var k in sp)p+=Math.min(SPIEL_JE_MODUL,sp[k]);
    return p;
  }
  /* einst: {LF6:2,...} (Einstellungen der Klasse) */
  function klausurAnzahl(lf,einst){if(KL_FEST[lf])return KL_FEST[lf];var n=einst&&Number(einst[lf]);return n===2?2:1;}
  /* entries: Einträge einer Person (alle Lernfelder); max = max_punkte oder max */
  function berechne(entries,lf,n){
    var en=entries.filter(function(e){return lfVon(e.titel)===lf;}),kp=[];
    function mx(e){return e.max_punkte!=null?Number(e.max_punkte):(e.max!=null?Number(e.max):0);}
    for(var i=1;i<=n;i++){var k=en.filter(function(e){return e.kategorie==='klausur'&&e.titel===lf+' · Klausur '+i;})[0];
      kp.push(k&&mx(k)>0?Math.min(100,Number(k.punkte)/mx(k)*100):null);}
    var da=kp.filter(function(x){return x!==null;});
    var klP=da.length?da.reduce(function(a,b){return a+b;},0)/da.length:null,klVoll=da.length===n;
    var fgp=0,fgm=0;en.forEach(function(e){if(e.kategorie==='fachgespraech'){fgp+=Number(e.punkte);fgm+=mx(e);}});
    var fgP=fgm>0?Math.min(100,fgp/fgm*100):null;
    var max=LE_MAX[lf]||170,lep=0,lan=0;
    var lel=en.filter(function(e){return e.kategorie!=='klausur'&&e.kategorie!=='fachgespraech';});lep=leSumme(lel);lan=lel.length;
    var leP=lan?Math.min(100,lep/max*100):null;
    var sw=0,sg=0;
    if(klP!==null){sw+=GEW.klausur;sg+=GEW.klausur*klP;}
    if(fgP!==null){sw+=GEW.fg;sg+=GEW.fg*fgP;}
    if(leP!==null){sw+=GEW.le;sg+=GEW.le*leP;}
    var ges=sw?r1(sg/sw):null;
    return {kp:kp,klP:klP,fgP:fgP,leP:leP,lep:lep,max:max,punkte:ges,note:ges===null?null:noteVon(ges),voll:klVoll&&fgP!==null&&leP!==null};
  }
  g.PKNote={SPIEL_JE_MODUL:SPIEL_JE_MODUL,leSumme:leSumme,GEW:GEW,NOTEN:NOTEN,KL_FEST:KL_FEST,LE_MAX:LE_MAX,noteVon:noteVon,lfVon:lfVon,r1:r1,klausurAnzahl:klausurAnzahl,berechne:berechne};
})(window);
