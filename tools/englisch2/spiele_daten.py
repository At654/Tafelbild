# -*- coding: utf-8 -*-
"""Inhalte: 2 Live-Spiele und 2 Escape Rooms zu Englisch Termin 13–18."""

# (Satz der Kundschaft / Frage, richtige Antwort, falsch, falsch, deutsche Hilfe)
SHOP = [
 ("Your checkout doesn't take my card!", "I'm sorry. Can you pay cash?", "Then go to another shop.", "Yes, it is a card.", "Die Karte geht nicht."),
 ("Can I buy this wine? I'm 15.", "I'm afraid I can't sell you this.", "Sure, have fun.", "Here is your change.", "Die Person ist 15 und will Wein."),
 ("You gave me the wrong change.", "I'm sorry. Let me check.", "No, I never do that.", "Do you need a bag?", "Falsches Wechselgeld."),
 ("Is there an offer on these shoes?", "Yes, they are 20 % off.", "Yes, they are shoes.", "No, I'm not.", "Gibt es ein Angebot?"),
 ("The shirt was 30 euros. It is half price. What do I pay?", "15 euros.", "30 euros.", "60 euros.", "halber Preis"),
 ("My new lamp is broken.", "I'm sorry to hear that.", "That is nice.", "See you on Friday.", "Die Lampe ist kaputt."),
 ("I want to speak to the manager!", "Of course. One moment, please.", "No way.", "I am the customer.", "Filialleitung"),
 ("I don't like the colour. Can I get my money back?", "I'm afraid not, but you can exchange it.", "Yes, always.", "Buy a new one.", "Gefällt nur nicht."),
 ("This hairdryer is faulty.", "We can repair it or give you a new one.", "Bad luck.", "Please gift-wrap it.", "Ware ist fehlerhaft."),
 ("Can you deliver the fridge?", "Yes, we can deliver it on Friday.", "Yes, we are cold.", "No, I'm Kim.", "Lieferung"),
 ("What time do you close?", "We close at 8 p.m.", "We close the door.", "In Bremerhaven.", "Ladenschluss"),
 ("Can you gift-wrap it, please?", "Of course.", "I'm afraid I'm a gift.", "Sign here, please.", "Als Geschenk einpacken"),
 ("Driver: Just sign, please! I'm in a hurry.", "One moment. I have to count the boxes.", "OK, no problem.", "We are closed.", "Erst prüfen!"),
 ("One box is wet and damaged.", "Please write that on the delivery note.", "Put it in the shop window.", "Give it to a customer.", "Beschädigter Karton"),
 ("The receipt? I haven't got one.", "Then I can't give you money back, sorry.", "Great, here is 50 euros.", "You must go to jail.", "Ohne Bon"),
 ("Thank you for your help!", "You're welcome. Have a nice day!", "I'm declined.", "Same to the box.", "Verabschiedung"),
]

# Delivery Race: Satz (Wörter werden gemischt), deutsche Hilfe
RACE = [
 ("Your card has been declined .", "Ihre Karte wurde abgelehnt."),
 ("Can I see your ID , please ?", "Darf ich Ihren Ausweis sehen?"),
 ("These jeans are 25 % off .", "Diese Jeans sind um 25 % reduziert."),
 ("The sale ends on Saturday .", "Der Ausverkauf endet am Samstag."),
 ("I'm sorry to hear that .", "Das tut mir leid."),
 ("Do you have the receipt ?", "Haben Sie den Kassenbon?"),
 ("You can exchange it within 14 days .", "Sie können es innerhalb von 14 Tagen umtauschen."),
 ("I can give you a voucher .", "Ich kann Ihnen einen Gutschein geben."),
 ("Can you spell your name , please ?", "Können Sie Ihren Namen buchstabieren?"),
 ("We will deliver it on Friday .", "Wir liefern es am Freitag."),
 ("Two boxes are missing .", "Zwei Kartons fehlen."),
 ("Can you sign here , please ?", "Können Sie hier unterschreiben?"),
]

# Escape Rooms: Station = (Titel, Geschichte, Lösungswort, [(Frage, richtig, falsch, falsch)])
# Die Buchstaben der richtigen Antworten ergeben das Lösungswort.
ESC = [
 dict(nr=1, titel="Locked in the Shop", termine="Termin 13–15",
  start="It is 8 p.m. Maxikauf is closed and you are still inside! Open four locks to get out.",
  ende="The door opens. You are free!",
  stationen=[
   ("The checkout", "The first lock is on the checkout.", "CARD", [
     ("The card does not work. You say:", "Your card has been declined.", "Your card is very nice.", "Your card is free."),
     ("“Wechselgeld” in English is …", "the change", "the check", "the chance"),
     ("How old must you be to buy beer in Germany?", "16", "12", "21"),
     ("“der Kassenbon” is …", "the receipt", "the recipe", "the reception")]),
   ("The sale corner", "The second lock is next to the sale table.", "SALE", [
     ("A shirt was 40 euros. It is 50 % off. You pay …", "20 euros", "40 euros", "50 euros"),
     ("“Rabatt” is …", "the discount", "the delivery", "the display"),
     ("Buy two, get one free. You take three and pay …", "two", "one", "three"),
     ("The sale ends on Saturday. On Sunday the price is …", "normal again", "half price", "zero")]),
   ("The complaint desk", "A note says: “Be friendly to open me.”", "HELP", [
     ("A customer says: “My kettle is broken.” You say:", "I'm sorry to hear that.", "That is your problem.", "Good for you."),
     ("In LAST, the L means …", "Listen", "Leave", "Laugh"),
     ("“fehlt” is …", "missing", "broken", "free"),
     ("Which question helps?", "What exactly is the problem?", "Why are you here?", "Are you sure you are a customer?")]),
   ("The door", "The last lock is on the back door.", "DOOR", [
     ("“damaged” means …", "beschädigt", "geliefert", "bezahlt"),
     ("The customer wants the boss. “die Filialleitung” is …", "the manager", "the customer", "the driver"),
     ("“Lösung” is …", "the solution", "the situation", "the station"),
     ("At the end you say:", "Thank you and goodbye.", "Never come back.", "I don't know you.")]),
  ]),
 dict(nr=2, titel="The Missing Delivery", termine="Termin 16–18",
  start="Tomorrow is the big sale, but one pallet of goods is missing. Find it before 30 minutes are over!",
  ende="You found the pallet. It was behind the gate. The sale can start!",
  stationen=[
   ("The returns desk", "The first clue is in the returns box.", "BACK", [
     ("The customer gets money. This is a …", "refund", "repair", "receipt"),
     ("A voucher is …", "ein Gutschein", "ein Lieferschein", "ein Ausweis"),
     ("The product is faulty. The shop must …", "repair it or give a new one", "do nothing", "keep the money and the product"),
     ("For an exchange the product must be …", "unused", "broken", "old")]),
   ("The telephone", "The phone rings. It is the supplier!", "CALL", [
     ("How do you answer the phone?", "Maxikauf, Kim speaking.", "Yes? What?", "Goodbye."),
     ("“buchstabieren” is …", "to spell", "to sell", "to smell"),
     ("“Hold the line” means …", "Bleiben Sie dran.", "Legen Sie auf.", "Halten Sie die Palette."),
     ("“liefern” is …", "to deliver", "to decline", "to discount")]),
   ("The warehouse", "The next clue is in the warehouse.", "PALE", [
     ("“die Palette” is …", "the pallet", "the palace", "the packet"),
     ("FIFO means: first in, …", "first out", "last out", "no out"),
     ("“der Lieferschein” is …", "the delivery note", "the price tag", "the receipt book"),
     ("Before you sign, you …", "count the boxes", "drink a coffee", "go home")]),
   ("The gate", "One last lock: the big gate.", "GATE", [
     ("“unterschreiben” is …", "to sign", "to sing", "to send"),
     ("20 boxes ordered, 18 arrived. How many are missing?", "two", "eight", "none"),
     ("The box is wet. You say:", "This box is damaged.", "This box is delicious.", "This box is reduced."),
     ("“das Lager” is …", "the warehouse", "the checkout", "the window")]),
  ]),
]
