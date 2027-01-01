#!/usr/bin/env python3
"""Baut die Geburtstagsstunden: index.html (digitale Tafel) und je Klasse ein Druck-PDF (Papiervariante)."""
import json, html, pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'materials/nützliches/Geburtstagsstunde'
SPR = ['es', 'pt', 'ru', 'uk', 'vi', 'ar', 'tr']
NAME = dict(zip(SPR, ['Español', 'Português', 'Русский', 'Українська', 'Tiếng Việt', 'العربية', 'Türkçe']))
KLASSEN = {'V26-1': ['es', 'pt', 'ru', 'uk'], 'V26-2': ['vi', 'ar', 'tr']}

# Reihenfolge je Eintrag: de, es, pt, ru, uk, vi, ar, tr
def T(*a): return dict(zip(['de'] + SPR, a))

W = {
 'glueck': T('Alles Gute zum Geburtstag!', '¡Feliz cumpleaños!', 'Feliz aniversário!', 'С днём рождения!', 'З днем народження!', 'Chúc mừng sinh nhật!', 'عيد ميلاد سعيد!', 'Doğum günün kutlu olsun!'),
 'plakat': T('Schreib deinen Glückwunsch auf das Plakat – in deiner Sprache.', 'Escribe tu felicitación en el cartel, en tu idioma.', 'Escreve os teus parabéns no cartaz, na tua língua.', 'Напиши поздравление на плакате на своём языке.', 'Напиши привітання на плакаті своєю мовою.', 'Viết lời chúc lên tấm áp phích bằng tiếng của bạn.', 'اكتب تهنئتك على اللوحة بلغتك.', 'Afişe kendi dilinde bir kutlama yaz.'),
 'monat': T('In welchem Monat hast du Geburtstag?', '¿En qué mes es tu cumpleaños?', 'Em que mês fazes anos?', 'В каком месяце у тебя день рождения?', 'У якому місяці в тебе день народження?', 'Bạn sinh vào tháng mấy?', 'في أي شهر عيد ميلادك؟', 'Doğum günün hangi ayda?'),
 'schlange': T('Stellt euch nach dem Geburtstag in eine Reihe (Januar bis Dezember) – ohne zu sprechen.', 'Poneos en fila según vuestro cumpleaños (de enero a diciembre), sin hablar.', 'Formem uma fila por data de aniversário (de janeiro a dezembro), sem falar.', 'Встаньте в ряд по дням рождения (с января по декабрь) без слов.', 'Станьте в ряд за днями народження (з січня до грудня) без слів.', 'Xếp hàng theo ngày sinh (từ tháng 1 đến tháng 12), không được nói.', 'اصطفّوا حسب تاريخ الميلاد (من يناير إلى ديسمبر) دون كلام.', 'Doğum gününe göre sıraya girin (ocaktan aralığa), konuşmadan.'),
 'beratung': T('Das Geburtstagskind ist Kunde. Ihr seid das Verkaufsteam: Fragt nach Wünschen und empfehlt ein Geschenk bis 15 Euro mit einem Zusatzartikel.', 'Quien cumple años es el cliente. Sois el equipo de venta: preguntad sus deseos y recomendad un regalo de hasta 15 euros con un artículo adicional.', 'O aniversariante é o cliente. Vocês são a equipa de venda: perguntem os desejos e recomendem um presente até 15 euros com um artigo adicional.', 'Именинник — покупатель. Вы — продавцы: спросите о желаниях и предложите подарок до 15 евро и дополнительный товар.', 'Іменинник — покупець. Ви — продавці: запитайте про бажання й запропонуйте подарунок до 15 євро та додатковий товар.', 'Người có sinh nhật là khách hàng. Các bạn là nhóm bán hàng: hỏi mong muốn và gợi ý một món quà tối đa 15 euro kèm một sản phẩm bổ sung.', 'صاحب عيد الميلاد هو الزبون. أنتم فريق البيع: اسألوا عن رغباته واقترحوا هدية حتى ١٥ يورو مع سلعة إضافية.', 'Doğum günü olan müşteridir. Siz satış ekibisiniz: isteklerini sorun ve 15 avroya kadar bir hediye ile ek bir ürün önerin.'),
 'packen': T('Verpackt eine Kleinigkeit als Geschenk. Das Geburtstagskind wählt die schönste Verpackung.', 'Envolved un detalle como regalo. Quien cumple años elige el envoltorio más bonito.', 'Embrulhem uma pequena coisa para oferecer. O aniversariante escolhe o embrulho mais bonito.', 'Упакуйте мелочь в подарок. Именинник выбирает самую красивую упаковку.', 'Запакуйте дрібничку як подарунок. Іменинник обирає найгарнішу упаковку.', 'Gói một món đồ nhỏ làm quà. Người có sinh nhật chọn gói quà đẹp nhất.', 'غلّفوا شيئًا صغيرًا كهدية. صاحب عيد الميلاد يختار أجمل تغليف.', 'Küçük bir şeyi hediye paketi yapın. Doğum günü olan en güzel paketi seçer.'),
 'karte': T('Schreib dem Geburtstagskind eine Karte mit einem netten Satz.', 'Escribe una tarjeta con una frase bonita a quien cumple años.', 'Escreve um cartão com uma frase simpática ao aniversariante.', 'Напиши имениннику открытку с добрыми словами.', 'Напиши іменинникові листівку з добрими словами.', 'Viết một tấm thiệp với một câu dễ thương cho người có sinh nhật.', 'اكتب لصاحب عيد الميلاد بطاقة فيها جملة لطيفة.', 'Doğum günü olana güzel bir cümleyle kart yaz.'),
 'runde': T('Abschluss: Jedes Geburtstagskind darf sich eine Karte vorlesen (wenn es möchte).', 'Final: quien cumple años puede leer en voz alta una tarjeta (si quiere).', 'Para terminar: o aniversariante pode ler um cartão em voz alta (se quiser).', 'В конце: именинник может прочитать одну открытку вслух (если хочет).', 'Наприкінці: іменинник може прочитати одну листівку вголос (якщо хоче).', 'Kết thúc: người có sinh nhật có thể đọc to một tấm thiệp (nếu muốn).', 'في الختام: يمكن لصاحب عيد الميلاد أن يقرأ بطاقة بصوت عالٍ (إن أراد).', 'Kapanış: Doğum günü olan isterse bir kartı yüksek sesle okur.'),
}
# Redemittel und Satzanfänge
R = [
 T('Für welche Freizeit soll das Geschenk sein?', '¿Para qué afición es el regalo?', 'Para que passatempo é o presente?', 'Для какого увлечения подарок?', 'Для якого захоплення подарунок?', 'Món quà dành cho sở thích nào?', 'لأي هواية تكون الهدية؟', 'Hediye hangi hobi için olsun?'),
 T('Welche Farbe mögen Sie?', '¿Qué color le gusta?', 'De que cor gosta?', 'Какой цвет вам нравится?', 'Який колір вам подобається?', 'Anh/chị thích màu gì?', 'ما اللون الذي تحبه؟', 'Hangi rengi seversiniz?'),
 T('Ich empfehle Ihnen …, weil …', 'Le recomiendo …, porque …', 'Recomendo-lhe …, porque …', 'Я советую вам …, потому что …', 'Раджу вам …, тому що …', 'Tôi gợi ý cho anh/chị …, vì …', 'أنصحك بـ … لأن …', 'Size … öneririm, çünkü …'),
 T('Dazu passt sehr gut …', 'Con esto combina muy bien …', 'Combina muito bem com …', 'К этому отлично подходит …', 'До цього чудово пасує …', 'Đi kèm rất hợp là …', 'ويناسبها جدًا …', 'Bunun yanına … çok yakışır.'),
]
K = [
 T('Ich finde gut, dass du …', 'Me gusta que tú …', 'Gosto que tu …', 'Мне нравится, что ты …', 'Мені подобається, що ти …', 'Mình thích là bạn …', 'يعجبني أنك …', 'Senin … olman çok güzel.'),
 T('Ich wünsche dir für dein neues Lebensjahr …', 'Para tu nuevo año te deseo …', 'Para o teu novo ano desejo-te …', 'В новом году жизни желаю тебе …', 'У новому році життя бажаю тобі …', 'Tuổi mới mình chúc bạn …', 'أتمنى لك في عامك الجديد …', 'Yeni yaşında sana … dilerim.'),
]
# (Titel, Minuten, Text-Schlüssel, Redemittel)
STUNDEN = {
 'ueberraschung': ('Überraschung: Der Geburtstagskunde', [
   ('Einstieg: Glückwünsche in allen Sprachen', 5, 'plakat', []), ('Geschenkberatung', 10, 'beratung', R),
   ('Geschenkservice', 7, 'packen', []), ('Komplimentkarten', 5, 'karte', K)]),
 'nachfeier': ('Nachfeier: Die Geburtstagsfiliale', [
   ('Einstieg: Geburtstagskalender', 5, 'schlange', []), ('Beratung: je Geburtstagskind ein Team', 12, 'beratung', R),
   ('Geschenkservice', 8, 'packen', []), ('Komplimentkarten', 7, 'karte', K), ('Glückwunsch-Runde', 3, 'runde', [])]),
}
esc = html.escape
def satz(x, langs):
    z = ''.join(f'<span class="u" data-l="{l}" lang="{l}" dir="{"rtl" if l=="ar" else "ltr"}">{esc(x[l])}</span>' for l in langs)
    return f'<span class="de">{esc(x["de"])}</span>{z}'

CSS = '''*{box-sizing:border-box}body{font-family:system-ui,"Noto Sans","DejaVu Sans",sans-serif;margin:0;background:#fff8ef;color:#1f2937;line-height:1.45}
main{max-width:1000px;margin:auto;padding:16px}h1{margin:.2em 0}.de{display:block;font-weight:600}.u{display:block;color:#475569;font-size:.9em}
section{background:#fff;border:2px solid #f59e0b;border-radius:14px;padding:14px 18px;margin:14px 0}li{margin:.5em 0}'''

def web():
    st = ''
    for key, (titel, schritte) in STUNDEN.items():
        t = f'<div class="stunde" id="{key}" hidden>'
        for i, (name, mi, w, rm) in enumerate(schritte, 1):
            t += f'<section><h2>{i}. {esc(name)} <button class="uhr" data-s="{mi*60}">⏱ {mi}:00</button></h2><p>{satz(W[w], SPR)}</p>'
            if rm: t += '<ul>' + ''.join(f'<li>{satz(x, SPR)}</li>' for x in rm) + '</ul>'
            if w == 'plakat':
                t += '<div class="gruss">' + ''.join(f'<button class="g"><b lang="{l}">{esc(W["glueck"][l])}</b><small>{"Deutsch" if l=="de" else NAME[l]}</small></button>' for l in ['de'] + SPR) + '</div>'
            if w == 'schlange':
                t += f'<p>{satz(W["monat"], SPR)}</p><p class="klein">Digital: Jede Person tippt an der Tafel auf ihren Monat.</p><div class="monate">' + ''.join(f'<button class="m" data-m="{m}">{m}<b>0</b></button>' for m in 'Jan Feb März Apr Mai Juni Juli Aug Sept Okt Nov Dez'.split()) + '</div>'
            t += '</section>'
        st += t + '</div>'
    knoepfe = ''.join(f'<button class="spr" data-l="{l}" aria-pressed="false">{NAME[l]}</button>' for l in SPR)
    return f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Geburtstagsstunde</title><style>{CSS}
main{{font-size:1.25rem}}button{{font:inherit;border:2px solid #f59e0b;background:#fff;border-radius:10px;padding:6px 14px;cursor:pointer}}
button[aria-pressed=true]{{background:#f59e0b;color:#111}}.u{{display:none}}.u.an{{display:block}}.bar{{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}}
.gruss,.monate{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}}.g b{{display:block;visibility:hidden}}.g.an b{{visibility:visible}}.m b{{display:block;font-size:2rem}}
.klein{{font-size:.85em;color:#475569}}.uhr{{font-size:.8em}}input{{font:inherit;padding:8px;width:100%;border:2px solid #cbd5e1;border-radius:10px}}#wer{{font-size:2rem;text-align:center;font-weight:700}}
</style><link rel="stylesheet" href="../../../ipad_touch.css"></head><body><main>
<h1>🎂 Geburtstagsstunde</h1>
<div class="bar"><button class="wahl" data-k="ueberraschung">{esc(STUNDEN["ueberraschung"][0])}</button><button class="wahl" data-k="nachfeier">{esc(STUNDEN["nachfeier"][0])}</button></div>
<input id="namen" placeholder="Wer wird gefeiert? (Namen eintippen)" autocomplete="off">
<div class="bar"><button id="holen">Namen aus meinem Browser holen</button></div><div class="bar" id="chips"></div><div id="wer"></div>
<div class="bar">{knoepfe}</div>
{st}
<p class="klein">Papierfassung: <a href="Geburtstagsstunde_V26-1.pdf">V26/1 (ES · PT · RU · UK)</a> · <a href="Geburtstagsstunde_V26-2.pdf">V26/2 (VI · AR · TR)</a>. Namen werden nicht gespeichert.</p>
</main><script>
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
function wahl(k){{$$('.stunde').forEach(e=>e.hidden=e.id!==k);$$('.wahl').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));}}
function wer(){{const n=$('#namen').value.trim();$('#wer').textContent=n?'🎉 '+n+' 🎉':'';}}
$('#namen').oninput=wer;
$$('.wahl').forEach(b=>b.onclick=()=>{{wahl(b.dataset.k);$('#chips').textContent='';}});
$$('.spr').forEach(b=>b.onclick=()=>{{const an=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',an);$$('.u[data-l="'+b.dataset.l+'"]').forEach(e=>e.classList.toggle('an',an));}});
$$('.g').forEach(b=>b.onclick=()=>b.classList.toggle('an'));
$$('.m').forEach(b=>b.onclick=()=>b.querySelector('b').textContent++);
/* Überraschung: Geburtstage von heute · Nachfeier: alle seit dem 1. August */
$('#holen').onclick=()=>{{let a=[];try{{a=JSON.parse(localStorage.getItem('sp_geburtstage_lokal')||'[]');}}catch(e){{}}
 const d=new Date(),md=('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),nach=!$('#nachfeier').hidden;
 const rang=g=>(g<'08'?'1':'0')+g;const l=a.filter(x=>nach?rang(x.g)<rang(md):x.g===md);
 const c=$('#chips');c.textContent=l.length?'':'Keine passenden Namen gefunden.';
 l.forEach(x=>{{const b=document.createElement('button');b.textContent=x.n+' ('+x.k+')';b.setAttribute('aria-pressed','false');b.onclick=()=>{{const an=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',an);$('#namen').value=[...c.querySelectorAll('[aria-pressed=true]')].map(e=>e.textContent.replace(/ \\(.*\\)$/,'')).join(', ');wer();}};c.appendChild(b);}});}};
let lauf;$$('.uhr').forEach(b=>b.onclick=()=>{{clearInterval(lauf);let s=+b.dataset.s;const z=()=>b.textContent='⏱ '+Math.floor(s/60)+':'+('0'+s%60).slice(-2);lauf=setInterval(()=>{{s--;z();if(s<=0){{clearInterval(lauf);b.textContent='⏰ Zeit!';}}}},1000);z();}});
wahl('ueberraschung');
</script></body></html>
'''

def papier(klasse, langs):
    seiten = []
    for key, (titel, schritte) in STUNDEN.items():
        ein = schritte[0]
        if key == 'ueberraschung':
            seiten.append(f'<div class="s quer"><h1>{satz(W["glueck"], langs)}</h1><p>{satz(W["plakat"], langs)}</p><div class="frei"></div></div>')
        else:
            mon = ''.join(f'<div class="feld">{m}</div>' for m in 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split())
            seiten.append(f'<div class="s"><h1>Unser Geburtstagskalender</h1><p>{satz(W["schlange"], langs)}</p><p>{satz(W["monat"], langs)}</p><div class="kal">{mon}</div></div>')
        seiten.append(f'<div class="s"><h2>{esc(titel)}: Rollenkarte Verkaufsteam ✂</h2><div class="karte"><p>{satz(W["beratung"], langs)}</p><ul>' + ''.join(f'<li>{satz(x, langs)}</li>' for x in R) + f'</ul></div><div class="karte"><p>{satz(W["packen"], langs)}</p></div></div>')
    k = f'<div class="karte halb"><b>🎂 Für: ______________</b><p>{satz(W["glueck"], langs)}</p>' + ''.join(f'<p>{satz(x, langs)}</p><div class="linie"></div>' for x in K) + '<p>Von: ______________</p></div>'
    seiten.append(f'<div class="s"><div class="raster">{k*4}</div></div>')
    return f'''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>{CSS}
@page{{size:A4;margin:12mm}}body{{background:#fff;font-size:11.5pt}}.s{{break-after:page}}.s:last-child{{break-after:auto}}h1 .de{{font-size:26pt}}h1 .u{{font-size:18pt}}
.frei{{height:170mm;border:3px dashed #f59e0b;border-radius:14px}}.karte{{border:2px dashed #64748b;border-radius:12px;padding:8px 14px;margin:10px 0}}
.kal{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}}.feld{{border:2px solid #f59e0b;border-radius:10px;height:42mm;padding:6px}}
.raster{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}}.raster .karte{{margin:0;font-size:9pt}}.raster p{{margin:3px 0}}.linie{{border-bottom:1px solid #64748b;height:7mm}}</style></head><body>{"".join(seiten)}</body></html>'''

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'index.html').write_text(web(), encoding='utf-8')
    js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const [h,f] of JSON.parse(process.argv[1])){await p.setContent(h);await p.pdf({path:f,preferCSSPageSize:true,printBackground:true});}await b.close();})();"
    auftrag = [[papier(k, l), str(OUT / f'Geburtstagsstunde_{k.replace("/", "-")}.pdf')] for k, l in KLASSEN.items()]
    subprocess.run(['node', '-e', js, json.dumps(auftrag)], check=True)
