# -*- coding: utf-8 -*-
"""Nacharbeit: Überschrift LF4 Modul 1 und die Tipps im Ankommen (LF5) an die neuen Fragen anpassen."""
import json, re, glob, os
from druck import druck
def lies(f): return open(f, encoding='utf-8').read()
def schreib(f, t): open(f, 'w', encoding='utf-8').write(t)

# LF4 M1: Überschrift
KOPF = 'Ankommen: Was weißt du noch aus Lernfeld 1?'
TR = dict(tr="Görev 1 Isınma: 1. öğrenme alanından neler hatırlıyorsun?", ar="المهمة 1 للبداية: ماذا تتذكر من مجال التعلّم 1؟",
          vi="Bài 1 Khởi động: Em còn nhớ gì từ lĩnh vực học tập 1?", uk="Завдання 1 Розминка: що ти ще пам'ятаєш із навчального поля 1?",
          ru="Задание 1 Разминка: что ты ещё помнишь из учебного поля 1?", es="Ejercicio 1 Para empezar: ¿qué recuerdas del campo de aprendizaje 1?",
          pt="Tarefa 1 Aquecimento: o que ainda te lembras da área de aprendizagem 1?", ti="Aufgabe 1 " + KOPF)
for f in glob.glob('LF4_M_1*.html'):
    t = lies(f)
    if not re.search(r'aus Lernfeld 1 (bis 3 und WiSo|und 2)', t): continue
    t = re.sub(r'aus Lernfeld 1 (bis 3 und WiSo|und 2)\?', 'aus Lernfeld 1?', t)
    t = t.replace('Schau dir Lernfeld 1 und 2 noch einmal an.', 'Schau dir Lernfeld 1 noch einmal an.')
    if 'var TR = ' in t:
        m = re.search(r'data-k="(\d+)">Aufgabe 1 Ankommen', t)
        if m:
            a = t.index('var TR = ') + 9; d, l = json.JSONDecoder().raw_decode(t[a:])
            order = json.loads(re.search(r'var LORDER = (\[.*?\])', t).group(1))
            d[m.group(1)] = [TR[c] for c in order]
            t = t[:a] + json.dumps(d, ensure_ascii=False) + t[a + l:]
    if 'const T=' in t:
        a = t.index('const T=') + 8; d, l = json.JSONDecoder().raw_decode(t[a:])
        d['k1'] = {c: TR[c] for c in d['k1']}
        t = t[:a] + json.dumps(d, ensure_ascii=False) + t[a + l:]
    schreib(f, t)
druck('LF4_M_1.pdf', 'Aufgabe 1', KOPF, muster=r'^\s*Aufgabe 1\s+Ankommen')

# LF5: Tipps
TIPP = dict(de="Denke an die letzten Module und an Lernfeld 1 und 4. Stichworte genügen.",
  vi="Hãy nhớ lại các mô-đun trước và Lernfeld 1 và 4. Chỉ cần từ khóa.",
  tr="Önceki modülleri ve Lernfeld 1 ile 4'ü düşün. Anahtar kelimeler yeterli.",
  ar="تذكّر الوحدات السابقة و Lernfeld 1 و4. تكفي الكلمات المفتاحية.",
  uk="Згадай попередні модулі та Lernfeld 1 і 4. Достатньо ключових слів.",
  ru="Вспомни прошлые модули и Lernfeld 1 и 4. Достаточно ключевых слов.",
  es="Piensa en los módulos anteriores y en los Lernfeld 1 y 4. Bastan palabras clave.",
  pt="Pensa nos módulos anteriores e nos Lernfeld 1 e 4. Bastam palavras-chave.",
  ti="Denke an die letzten Module und an Lernfeld 1 und 4. Stichworte genügen.")
for n in (2, 3, 4, 5, 7, 8, 9, 10, 11):
    f = f'LF5_M_{n}.html'; t = lies(f)
    a = t.index('const SHEET=') + 12; d, l = json.JSONDecoder().raw_decode(t[a:])
    def find(o):
        if isinstance(o, dict):
            if o.get('id') == 'a1' and 'parts' in o:
                o['tip'] = {k: TIPP[k] for k in o['tip']}
            for v in o.values(): find(v)
        elif isinstance(o, list):
            for v in o: find(v)
    find(d)
    neu = json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    schreib(f, t[:a] + neu + t[a + l:])
    f = f'LF5_M_{n}_Digitales_Arbeitsblatt.html'
    if not os.path.exists(f): continue
    t = lies(f); s = t.index("title:['Aufgabe 1 · Ankommen"); e = t.index(' items:[', s)
    b = t[s:e]
    b = re.sub(r"tips:\[\[.*\]\],\n", "tips:[['Denke an die letzten Module und an Lernfeld 1 und 4.','Hãy nhớ lại các mô-đun trước và Lernfeld 1 và 4.'],['Kurz antworten reicht. Stichworte sind erlaubt.','Trả lời ngắn là đủ. Được dùng từ khóa.']],\n", b)
    # Satzanfänge zu ersetzten Fragen entfernen
    for weg in ('Ein Merkmal ist …', 'Ein Verkaufsargument ist …', 'Ich prüfe einen Geldschein, indem …', 'Die Probezeit dauert …'):
        b = b.replace(f",'{weg}'", '')
    schreib(f, t[:s] + b + t[e:])
