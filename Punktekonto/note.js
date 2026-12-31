/* Zeugnispunkte und Note je Lernfeld – gemeinsam genutzt von Punktekonto/index.html (Schüler) und Lehreransicht/punktekonto.html.
   Gewichtung für alle: Klausuren 40 %, Fachgespräch 20 %, Lerneinsatz (alles übrige) 40 %.
   Alte Regel: Selbsttests höchstens 3 Punkte; der Vorstunden-Blitz (1 Punkt) zählt dort mit.
   Neue Punkteregel (V26/1 ab LF5, V26/2 ab LF3): je Modul 5 (Arbeitsblatt + Heft) + 5 (Selbsttest, gebuchte Punkte werden anteilig umgerechnet) + 3 (Spiele) Punkte,
   Arbeitshaltung 20 % des Lerneinsatzes (40 % davon Anwesenheit, 60 % Mitarbeit). Note nach dem Schlüssel unten. */
(function(g){
  var GEW={klausur:40,fg:20,le:40};
  var NEU_AB={'V26/1':5,'V26/2':3};                    /* neue Regel ab diesem Lernfeld */
  var MODULE={LF1:13,LF2:15,LF3:18,LF4:11,LF5:11,LF6:14,LF7:14,LF8:4,LF9:9,LF10:10};
  function neu(klasse,lf){var m=String(lf).match(/^LF(\d+)$/);return !!(m&&NEU_AB[klasse]&&Number(m[1])>=NEU_AB[klasse]);}
  function gewVon(){return GEW;}
  var TEST_NEU=5,SPIEL_NEU=3;                          /* je Modul nach der neuen Regel */
  function ahMax(lf){return Math.round(MODULE[lf]*13/4);} /* = 20 % des Lerneinsatzes */
  function leMax(klasse,lf){return neu(klasse,lf)?MODULE[lf]*13+ahMax(lf):(LE_MAX[lf]||170);}
  var NOTEN=[[92,1],[81,2],[67,3],[50,4],[30,5]];
  var KL_FEST={ENG:1,LF1:2,LF2:2,LF3:2,LF4:1,LF5:1,LF8:1};   /* übrige Lernfelder: je Klasse einstellbar (Standard 1) */
  var LE_MAX={LF2:200,ENG:60};                                /* Lerneinsatz (Teil I) laut Papier-Punktekonto, sonst 170 P */
  function noteVon(p){for(var i=0;i<NOTEN.length;i++)if(p>=NOTEN[i][0])return NOTEN[i][1];return 6;}
  var LFX_WPF=['V26/4'];                               /* in diesen Klassen zählt Lernfeld X zum Wahlpflichtfach */
  function lfVon(t,klasse){
    var m=String(t||'').match(/^(ENG|LFX|LF\d+|WiSo\d|WPF-[A-Za-z]+)(?=\s|$)/);if(!m)return '';
    if(m[1]==='LFX')return LFX_WPF.indexOf(klasse)>=0?'WPF-LFX':'';
    return m[1];
  }
  function r1(x){return Math.round(x*10)/10;}
  var SPIEL_JE_MODUL=5;                                /* Spiele (Kahoot, Lern-Apps, Live-Einstiege, Escape Rooms) höchstens so viele Punkte je Modul */
  var TEST_MAX=3;                                      /* ein Selbsttest bringt höchstens 3 Punkte */
  /* ältere Einträge mit 4 oder mehr Höchstpunkten werden anteilig auf 3 umgerechnet */
  function testPunkte(e){var p=Number(e.punkte)||0,m=Number(e.max_punkte!=null?e.max_punkte:e.max)||0;return m>TEST_MAX?p*TEST_MAX/m:Math.min(TEST_MAX,p);}
  function istBlitz(e){return e.kategorie==='selbsttest'&&/Vorstunden-Blitz/.test(e.titel||'');}
  function testModul(e){var m=String(e.titel||'').match(/^(\S+ [MC]\d+) · /);return m?m[1]:'';}
  /* kürzt Blitz-Punkte (und deren Höchstwert), wenn der Selbsttest-Bereich des Moduls sonst über TEST_MAX läge */
  function deckeln(liste){
    var da={};
    liste.forEach(function(e){var k=testModul(e);if(k&&e.kategorie==='selbsttest'&&!istBlitz(e))da[k]=(da[k]||0)+testPunkte(e);});
    return liste.map(function(e){
      var k=testModul(e);if(!k||!istBlitz(e))return e;
      var p=Number(e.punkte)||0,neu=Math.max(0,Math.min(p,TEST_MAX-(da[k]||0)));da[k]=(da[k]||0)+neu;
      if(neu===p)return e;
      var c={},x;for(x in e)c[x]=e[x];c.punkte=neu;
      ['max','max_punkte'].forEach(function(f){if(c[f]!=null)c[f]=Math.max(0,Number(c[f])-(p-neu));});
      return c;
    });
  }
  /* Lerneinsatz-Punkte: Spiele mit Modulnummer im Titel ("M3", "Modul 3") werden je Modul bei SPIEL_JE_MODUL gedeckelt */
  function leSumme(liste){
    var p=0,sp={};
    deckeln(liste).forEach(function(e){
      var m=e.kategorie==='spiel'&&String(e.titel||'').match(/(?:^|[^A-Za-z0-9])(?:Modul|M|C)[ _]?(\d+)(?![0-9])/);
      if(m)sp[m[1]]=(sp[m[1]]||0)+Number(e.punkte);else p+=e.kategorie==='selbsttest'?testPunkte(e):Number(e.punkte);
    });
    for(var k in sp)p+=Math.min(SPIEL_JE_MODUL,sp[k]);
    return p;
  }
  var MODUL_RE=/(?:^|[^A-Za-z0-9])(?:Modul|M|C)[ _]?(\d+)(?![0-9])/;
  var BEREICH={arbeitsblatt:'ab',selbsttest:'st',spiel:'sp'};
  /* neue Regel: je Modul Arbeitsblatt (3) + Arbeitsheft (2), Selbsttest (anteilig auf 5) und Spiele (höchstens 3); beantragte Punkte (Aufgaben u. a.) zählen zusätzlich; Arbeitshaltung nach Länge des Lernfelds */
  function leSummeNeu(liste,lf){
    var p=0,ah=0,b={},ab={},bl={};
    function mx(e){return Number(e.max_punkte!=null?e.max_punkte:e.max)||0;}
    liste.forEach(function(e){
      var w=Number(e.punkte)||0;
      if(e.kategorie==='arbeitshaltung'){
        var teil=ahMax(lf)*(/anwesen|pünktlich/i.test(e.titel)?0.4:0.6);
        ah+=mx(e)>0?Math.min(1,w/mx(e))*teil:Math.min(teil,w);return;
      }
      var m=String(e.titel||'').match(MODUL_RE),a=BEREICH[e.kategorie];
      if(m&&istBlitz(e)){bl[m[1]]=(bl[m[1]]||0)+w;return;}   /* feste Punkte, nicht anteilig umrechnen */
      if(m&&a==='ab'){   /* je Modul Arbeitsblatt 3 und Arbeitsheft 2 Punkte */
        var blatt=/arbeitsblatt/i.test(e.titel),heft=/arbeitsheft/i.test(e.titel),teilmax=heft&&!blatt?2:blatt&&heft?5:3;
        var y=ab[m[1]]||(ab[m[1]]={});
        y[teilmax]=(y[teilmax]||0)+(mx(e)>0?Math.min(1,w/mx(e))*teilmax:w);return;
      }
      if(!m||!a){p+=a==='st'?testPunkte(e):w;return;}
      var x=b[m[1]+a]||(b[m[1]+a]={a:a,p:0,m:0,ohne:false});
      x.p+=w;x.m+=mx(e);if(!(mx(e)>0))x.ohne=true;
    });
    for(var k in b){var x=b[k],g5=x.a==='st'?TEST_NEU:x.a==='sp'?SPIEL_NEU:5,v=(x.a==='sp'||x.ohne)?Math.min(g5,x.p):Math.min(1,x.p/x.m)*g5;
      if(x.a==='st'){var n=k.slice(0,-2);v=Math.min(TEST_NEU,v+(bl[n]||0));delete bl[n];}p+=v;}
    for(var rest in bl)p+=Math.min(TEST_NEU,bl[rest]);
    for(var mo in ab){var z=0;for(var t in ab[mo])z+=Math.min(Number(t),ab[mo][t]);p+=Math.min(5,z);}
    return p+Math.min(ahMax(lf),ah);
  }
  /* Zwischenstand nach der neuen Regel: gemessen nur an den Modulen bis zum höchsten, in dem schon etwas eingetragen ist
     (ausgelassene Module davor zählen mit). Arbeitshaltung nur, soweit eingetragen. Ändert die Note nicht. */
  function bisher(liste,lf,lep){
    var mod=0,ah={};
    liste.forEach(function(e){
      if(e.kategorie==='arbeitshaltung'){var a=/anwesen|pünktlich/i.test(e.titel);ah[a?'a':'v']=ahMax(lf)*(a?0.4:0.6);return;}
      var m=String(e.titel||'').match(MODUL_RE);if(m)mod=Math.max(mod,Math.min(MODULE[lf],Number(m[1])));
    });
    var max=mod*13+(ah.a||0)+(ah.v||0);
    return max?{p:r1(Math.min(lep,max)),max:r1(max)}:null;
  }
  /* Spielepunkte (zählen nicht zur Note): weitere Erfolge („· Extra“), Spiele ohne Lernfeld und alles über dem Höchstwert je Modul. */
  function istExtra(e){return e.kategorie==='spiel'&&/ · Extra /.test(e.titel||'');}
  function istNurSpiel(e,klasse){return e.kategorie==='spiel'&&(istExtra(e)||!lfVon(e.titel,klasse));}
  function spielePunkte(entries,klasse){
    var liste=[],p=0,mod={},ueber=0;
    entries.forEach(function(e){
      if(e.kategorie!=='spiel')return;
      if(istNurSpiel(e,klasse)){liste.push(e);p+=Number(e.punkte)||0;return;}
      var lf=lfVon(e.titel,klasse),m=String(e.titel).match(MODUL_RE);
      if(m){var k=lf+' '+m[1],x=mod[k]||(mod[k]={p:0,max:neu(klasse,lf)?SPIEL_NEU:SPIEL_JE_MODUL});x.p+=Number(e.punkte)||0;}
    });
    for(var k in mod)ueber+=Math.max(0,mod[k].p-mod[k].max);
    return {liste:liste,ueber:r1(ueber),p:r1(p+ueber)};
  }
  /* einst: {LF6:2,...} (Einstellungen der Klasse) */
  function klausurAnzahl(lf,einst){if(KL_FEST[lf])return KL_FEST[lf];var n=einst&&Number(einst[lf]);return n===2?2:1;}
  /* entries: Einträge einer Person (alle Lernfelder); max = max_punkte oder max */
  function berechne(entries,lf,n,klasse){
    var gew=gewVon(klasse,lf);
    var en=entries.filter(function(e){return lfVon(e.titel,klasse)===lf&&!istExtra(e);}),kp=[];
    function mx(e){return e.max_punkte!=null?Number(e.max_punkte):(e.max!=null?Number(e.max):0);}
    for(var i=1;i<=n;i++){var k=en.filter(function(e){return e.kategorie==='klausur'&&e.titel===lf+' · Klausur '+i;})[0];
      kp.push(k&&mx(k)>0?Math.min(100,Number(k.punkte)/mx(k)*100):null);}
    var da=kp.filter(function(x){return x!==null;});
    var klP=da.length?da.reduce(function(a,b){return a+b;},0)/da.length:null,klVoll=da.length===n;
    var fgp=0,fgm=0;en.forEach(function(e){if(e.kategorie==='fachgespraech'){fgp+=Number(e.punkte);fgm+=mx(e);}});
    var fgP=fgm>0?Math.min(100,fgp/fgm*100):null;
    var max=leMax(klasse,lf),lep=0,lan=0;
    var lel=en.filter(function(e){return e.kategorie!=='klausur'&&e.kategorie!=='fachgespraech';});lep=neu(klasse,lf)?leSummeNeu(lel,lf):leSumme(lel);lan=lel.length;
    var leP=lan?Math.min(100,lep/max*100):null;
    var sw=0,sg=0;
    if(klP!==null){sw+=gew.klausur;sg+=gew.klausur*klP;}
    if(fgP!==null){sw+=gew.fg;sg+=gew.fg*fgP;}
    if(leP!==null){sw+=gew.le;sg+=gew.le*leP;}
    var ges=sw?r1(sg/sw):null;
    return {gew:gew,bisher:lan&&neu(klasse,lf)?bisher(lel,lf,lep):null,neu:neu(klasse,lf),kp:kp,klP:klP,fgP:fgP,leP:leP,lep:lep,max:max,punkte:ges,note:ges===null?null:noteVon(ges),voll:klVoll&&fgP!==null&&leP!==null};
  }
  g.PKNote={istNurSpiel:istNurSpiel,spielePunkte:spielePunkte,deckeln:deckeln,neu:neu,gewVon:gewVon,leMax:leMax,SPIEL_JE_MODUL:SPIEL_JE_MODUL,leSumme:leSumme,GEW:GEW,NOTEN:NOTEN,KL_FEST:KL_FEST,LE_MAX:LE_MAX,noteVon:noteVon,lfVon:lfVon,r1:r1,klausurAnzahl:klausurAnzahl,berechne:berechne};
})(window);
