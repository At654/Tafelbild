/* Lernspiel-Modus: 'solo' = allein am Handy/iPad spielbar (Tagesplan: Alleinlernen möglich),
   'team' = nur als Team-/Wettkampfspiel (Smartboard, Live mit QR, Brett-/Kartenspiel in der Gruppe),
   'both' = beides möglich (digital allein + gedruckt/Beamer im Team) */
window.spielModus=function(m){
  if(m.c!=='lernspiel')return '';
  var k=(m.u||'')+' '+(m.label||'');
  if(/Lernkartei|Werkstatt|Generator/.test(k)&&!/Preisschild/.test(k))return 'solo';
  if(/Fragen-Showdown|Foto-Memory|Palette_packen/.test(k))return 'both';
  if(/neue-spiele\//.test(m.u||'')){return /Kniffel|Lagerlauf|Karriereleiter|Mau-Mau|Quartett|Schnaeppchenjagd/.test(m.u)?'both':'team';}
  if(/Live|Klassenspiel|Teamspiel|Zweierteams|Brettspiel|Haendler-Spiel|Händler-Spiel|Loop|Bingo|Tabu|Begriffs-Domino|Reklamations-Karten|Wer-bin-ich|Würfel|Himmel-und-Hoelle|Quartett|Domino|Fragen-Sortierer|Englisch_Activity|Karten drucken|Offline-Spiel|Ladenmacher/i.test(k))return 'team';
  if(/bastelboegen\//.test(m.u||'')||/drucken \+ digital/.test(m.label||''))return 'both';
  return 'solo';
}
window.SM_BADGE={solo:['👤','Allein spielbar'],team:['👥','Team-/Wettkampfspiel am Smartboard'],both:['👤👥','Allein oder im Team']};
