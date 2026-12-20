#!/usr/bin/env python3
"""Ergänzt Arabisch, Vietnamesisch, Türkisch in den LF1-Arbeitsblättern M7-12
(und deren *_Einstieg-digital-Varianten). Idempotent. Aufruf im Repo-Root."""
import re, json, html, glob, sys
D = json.load(open("tools/lf1-sprachen/arbeitsblaetter_uebersetzungen.json", encoding="utf-8"))
UIT = {
 "mode_tap":  {"ar":"النقر","vi":"Chạm","tr":"Dokun"},
 "mode_stack":{"ar":"تحت النص","vi":"Dưới văn bản","tr":"Metnin altında"},
 "mode_off":  {"ar":"إيقاف","vi":"Tắt","tr":"Kapalı"},
 "hint":{"ar":"اضغط على جملة. ثم ترى الترجمة.","vi":"Chạm vào một câu. Em sẽ thấy bản dịch.","tr":"Bir cümleye dokun. Çeviriyi görürsün."},
 "pruef":{"ar":"اختبار الامتحان موجود في ورقة العمل المطبوعة (أسئلة الامتحان الأصلية).","vi":"Phần kiểm tra thi có trong phiếu bài tập in (câu hỏi thi gốc).","tr":"Sınav kontrolü basılı çalışma kâğıdında (orijinal sınav soruları) yer alır."},
 "nolang":{"ar":"الترجمة:","vi":"Bản dịch:","tr":"Çeviri:"},
 "print":{"ar":"طباعة","vi":"In","tr":"Yazdır"},
 "lang":{"ar":"اللغة","vi":"Ngôn ngữ","tr":"Dil"},
}
NEW = [{"c":"ar","n":"العربية","f":"🇸🇦"},{"c":"vi","n":"Tiếng Việt","f":"🇻🇳"},{"c":"tr","n":"Türkçe","f":"🇹🇷"}]
RX = re.compile(r'^  var TR=(\{.*\}), UI=(\{.*\}), LANGS=(\[.*\]);$', re.M)
miss = {}
for f in sorted(glob.glob("LF1_M_*_Arbeitsblatt_online_DE-UK-TI-PT-ES*.html")):
    s = open(f, encoding="utf-8").read()
    m = RX.search(s)
    if not m: print("kein TR:", f); continue
    TR, UI, LA = [json.loads(g) for g in m.groups()]
    de = {}
    for mm in re.finditer(r'<span class="tr" data-id="(s\d+)"[^>]*>(.*?)</span>', s, re.S):
        de[mm.group(1)] = html.unescape(re.sub(r'<[^>]+>', '', mm.group(2))).strip()
    for c in ("ar","vi","tr"):
        TR[c] = {}
        for i in sorted(set(TR["es"]) | set(de)):
            g = de.get(i)
            if g in D: TR[c][i] = D[g][c]
            else: miss.setdefault(f, set()).add(i)
    for k, v in UIT.items():
        for c, t in v.items(): UI[k][c] = t
    LA = [x for x in LA if x["c"] not in ("ar","vi","tr")]
    LA = NEW + LA
    line = "  var TR=%s, UI=%s, LANGS=%s;" % tuple(json.dumps(x, ensure_ascii=False) for x in (TR, UI, LA))
    s = s[:m.start()] + line + s[m.end():]
    if 'd.className="trs"; d.textContent=t;' in s:
        s = s.replace('d.className="trs"; d.textContent=t;', 'd.className="trs"; d.setAttribute("dir","auto"); d.textContent=t;')
    if '"<small>"+L.f+" "+esc(L.n)+"</small>"+esc(t)' in s:
        s = s.replace('"<small>"+L.f+" "+esc(L.n)+"</small>"+esc(t)', '"<small>"+L.f+" "+esc(L.n)+"</small><span dir=\\"auto\\" style=\\"display:block\\">"+esc(t)+"</span>"')
    open(f, "w", encoding="utf-8").write(s)
    print("ok", f, len(TR["ar"]))
for f, v in miss.items(): print("FEHLT", f, sorted(v)[:10], len(v))
