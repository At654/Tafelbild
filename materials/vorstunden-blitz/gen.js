/* Rechenaufgaben für die Fachlager-Mathe-Module (Zufallszahlen, Ergebnis immer glatt). */
(function(){
function z(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function w(l){return l[z(0,l.length-1)];}
function r2(x){return Math.round(x*100)/100;}
function de(x){return String(r2(x)).replace('.',',');}
function A(text,ans,weg,extra){var q={ty:'num',q:{de:text},ans:r2(ans),x:{de:weg}};if(extra)for(var k in extra)q[k]=extra[k];return q;}
var G={
 bruch:function(){var n=w([3,4,5,6,8,10]),a=z(1,n-1),m=n*z(3,12);
  return w([
   function(){return A(a+'/'+n+' von '+m+' Paketen sind kontrolliert. Wie viele Pakete sind das?',m/n*a,m+' : '+n+' · '+a+' = '+m/n*a);},
   function(){var b=z(1,n-1),s=a+b;return A('Rechne: '+a+'/'+n+' + '+b+'/'+n+' = ? (als Bruch, z. B. 3/4)',s/n,a+'/'+n+' + '+b+'/'+n+' = '+s+'/'+n,{roh:1,zeig:s+'/'+n,tol:0.001});},
   function(){var f=z(2,5);return A('Erweitern: '+a+'/'+n+' = ?/'+n*f+' (nur die Zahl oben)',a*f,'oben und unten mal '+f+': '+a*f+'/'+n*f);}])();},
 groessen:function(){var u=w([['m','cm',100],['cm','mm',10],['kg','g',1000],['t','kg',1000],['l','ml',1000],['km','m',1000]]),v=w([0.5,1.5,2,2.5,3,4.25,7,12]);
  return Math.random()<0.5?A(de(v)+' '+u[0]+' = ? '+u[1],v*u[2],de(v)+' · '+u[2]+' = '+de(v*u[2])):A(de(v*u[2])+' '+u[1]+' = ? '+u[0],v,de(v*u[2])+' : '+u[2]+' = '+de(v));},
 dreisatz:function(){
  if(Math.random()<0.65){var a=z(2,8),b=z(9,20),p=w([1.5,2,2.5,3,4,6]);return A(a+' Kartons wiegen '+de(a*p)+' kg. Wie viel kg wiegen '+b+' Kartons?',b*p,de(a*p)+' : '+a+' = '+de(p)+' ; '+de(p)+' · '+b+' = '+de(b*p));}
  var x=w([[2,12,4],[3,8,4],[4,6,3],[6,4,8],[5,12,6],[8,6,4]]);return A(x[0]+' Mitarbeiter entladen einen LKW in '+x[1]+' Stunden. Wie viele Stunden brauchen '+x[2]+' Mitarbeiter?',x[0]*x[1]/x[2],x[0]+' · '+x[1]+' = '+x[0]*x[1]+' ; : '+x[2]+' = '+de(x[0]*x[1]/x[2]));},
 anteil:function(){var x=w([[1,2,50],[1,4,25],[3,4,75],[1,5,20],[2,5,40],[1,10,10],[3,10,30],[1,20,5]]);
  return Math.random()<0.5?A(x[0]+'/'+x[1]+' = ? %',x[2],x[0]+' : '+x[1]+' · 100 = '+x[2]+' %'):A(x[2]+' von 100 Paletten sind beschädigt. Wie viel Prozent sind das?',x[2],x[2]+' von 100 = '+x[2]+' %');},
 prozentwert:function(){var g=z(2,40)*20,p=w([5,10,15,20,25,30,40,75]);return A('Wie viel sind '+p+' % von '+g+' Paketen?',g*p/100,g+' : 100 · '+p+' = '+de(g*p/100));},
 prozentsatz:function(){var g=w([20,40,50,80,200,400,500]),p=w([5,10,15,20,25,30,40,60]),v=g*p/100;return A(v+' von '+g+' Sendungen kommen zu spät. Wie viel Prozent sind das?',p,v+' · 100 : '+g+' = '+p+' %');},
 grundwert:function(){var g=z(2,30)*20,p=w([5,10,20,25,40,50]),v=g*p/100;return A(p+' % des Bestands sind '+v+' Stück. Wie groß ist der ganze Bestand?',g,v+' : '+p+' · 100 = '+g);},
 rabatt:function(){var g=z(2,30)*50,p=w([2,3,5,10,20]),m=w(['r','s','u']);
  if(m==='u')return A('Netto '+g+' €, dazu 19 % Umsatzsteuer. Wie hoch ist der Bruttopreis in €?',g*1.19,g+' · 1,19 = '+de(g*1.19)+' €');
  return A(g+' €, '+p+' % '+(m==='r'?'Rabatt':'Skonto')+'. Wie viel € zahlst du?',g*(100-p)/100,g+' · '+(100-p)+' : 100 = '+de(g*(100-p)/100)+' €');},
 veraenderung:function(){var g=w([40,50,80,200,400,500]),p=w([5,10,20,25,50]),hoch=Math.random()<0.5,n=g*(100+(hoch?p:-p))/100;
  return A('Gestern '+g+' Pakete, heute '+n+' Pakete. Um wie viel Prozent ist die Menge '+(hoch?'gestiegen':'gesunken')+'?',p,'Unterschied '+Math.abs(n-g)+' · 100 : '+g+' = '+p+' %');},
 kennzahlen:function(){
  return w([
   function(){var a=z(5,30)*20,e=z(5,30)*20;return A('Anfangsbestand '+a+' Stück, Endbestand '+e+' Stück. Durchschnittlicher Lagerbestand?',(a+e)/2,'('+a+' + '+e+') : 2 = '+de((a+e)/2));},
   function(){var d=w([50,100,200,250]),h=w([4,5,6,8,10,12]);return A('Wareneinsatz '+d*h+' Stück, durchschnittlicher Lagerbestand '+d+' Stück. Umschlagshäufigkeit?',h,d*h+' : '+d+' = '+h);},
   function(){var h=w([4,5,6,8,9,10,12]);return A('Umschlagshäufigkeit '+h+'. Durchschnittliche Lagerdauer in Tagen (360 Tage)?',360/h,'360 : '+h+' = '+de(360/h));}])();}
};
window.blitzGen=function(arten,n){var l=[],da={},i=0,v=0;while(l.length<n&&v<300){var q=G[arten[i++%arten.length]]();v++;if(!da[q.q.de]){da[q.q.de]=1;l.push(q);}}return l;};
})();
