"""Ersetzt eine Ankommen-Frage im Druck-PDF (auch wenn sie über zwei Zeilen läuft)."""
import re, os
import pymupdf
FETT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
NORM = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'

def druck(f, nr, rest, muster=None):
    doc = pymupdf.open(f)
    muster = re.compile(muster or rf'^\s*{re.escape(nr)}\s*\((?:aus )?(?:WiSo|LF ?\d|Modul \d)[^)]*\)')
    for seite in doc:
        zeilen = [l for b in seite.get_text('dict')['blocks'] for l in b.get('lines', [])]
        for i, z in enumerate(zeilen):
            s = ''.join(x['text'] for x in z['spans'])
            if not s.strip() or not muster.search(s + ' ' + (''.join(x['text'] for x in zeilen[i+1]['spans']) if i+1 < len(zeilen) and '?' not in s else '')): continue
            r = pymupdf.Rect(z['bbox']); basis = z['spans'][0]['origin'][1]
            gr0 = z['spans'][-1]['size']
            weg = [r]
            for w in zeilen[i + 1:]:            # Fortsetzungszeilen
                b = pymupdf.Rect(w['bbox']); t = ''.join(x['text'] for x in w['spans']).strip()
                if t and -2 < b.y0 - weg[-1].y1 < 4 and not re.match(r'\d\.|_|Aufgabe', t): weg.append(b)
                else: break
            for x in weg: seite.add_redact_annot(x, fill=None)
            seite.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
            fett, norm = pymupdf.Font(fontfile=FETT), pymupdf.Font(fontfile=NORM)
            platz = seite.rect.width - r.x0 - 56
            gr = gr0
            while fett.text_length(nr, gr) + norm.text_length(' ' + rest, gr) > platz and gr > 8.5: gr -= 0.1
            assert fett.text_length(nr, gr) + norm.text_length(' ' + rest, gr) <= platz, (f, rest)
            tw = pymupdf.TextWriter(seite.rect)
            tw.append((r.x0, basis), nr, font=fett, fontsize=gr)
            tw.append((r.x0 + fett.text_length(nr, gr), basis), ' ' + rest, font=norm, fontsize=gr)
            tw.write_text(seite)
            doc.subset_fonts(); doc.save(f + '.neu', garbage=4, deflate=True); doc.close()
            os.replace(f + '.neu', f)
            return
    raise SystemExit(f'{f}: Frage {nr} nicht gefunden')
