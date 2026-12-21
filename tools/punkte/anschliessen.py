#!/usr/bin/env python3
"""Schließt Live-Einstiege, Lern-Apps und Spiele an das Punktekonto an (punkte_konto.js).
Idempotent: kann nach neu gebauten Seiten erneut laufen. Ausgabe: welche Seiten (noch) keine Buchung haben."""
import pathlib, re, subprocess, collections

ROOT = pathlib.Path(__file__).resolve().parents[2]

def dateien():
    out = subprocess.check_output(['git', 'ls-files', '-z', '*.html'], cwd=ROOT).decode().split('\0')
    return [f for f in out if f]

def inline_js(s):
    return '\n'.join(m for m in re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>', s, re.S) if 'QR8bitByte' not in m[:400])

# ---------- Anschlüsse je Bauart: (Name, Bedingung, Regex der Einfügestelle, Code danach) ----------
MRES = ('einstieg',
        lambda j: 'function mRes(' in j,
        r'const sent=store\("[^"]*:sent:"\+CFG\.id,undefined,true\)\|\|\{\};(?:PSENT=sent;PST=st;)?',
        "PKK.runden({anzahl:CFG.runden.length,stand:()=>({rid:st.rid,cur:st.cur,rev:st.rev}),antwort:i=>sent[st.rid+\":\"+i],wert:(i,v)=>PKK.mres(CFG.runden[i],v)});")
ENGLISCH = ('englisch',
        lambda j: 'function isScored(r)' in j and 'function pairHits(' in j,
        r'const sent=store\("englive:sent:"\+CFG\.id\+":"\+code,undefined,true\)\|\|\{\};',
        "PKK.runden({anzahl:CFG.rounds.length,stand:()=>({rid:st.rid,cur:st.ph===\"end\"?CFG.rounds.length:st.cur,rev:st.ph===\"rev\"}),antwort:i=>sent[st.rid+\":\"+i],"
        "wert:(i,v)=>{const r=CFG.rounds[i];if(!isScored(r))return null;if(v==null)return 0;return r.t===\"pair\"?pairHits(r,v)/r.pairs.length:(isRight(r,v)?1:0);}});")
LF5 = ('lf5',
        lambda j: 'const ROUNDS=CFG.rounds;' in j and 'function score(r,v)' in j,
        r'const saveMe=\(\)=>store\(KEY,ME\);\s*let ST=null[^\n]*?;(?=\n)',
        "\n  PKK.runden({anzahl:NR,stand:()=>ST&&{rid:CODE,cur:ST.ri,rev:ST.rev},antwort:i=>ME.ans[i],wert:(i,v)=>isScored(ROUNDS[i])?(v==null?0:score(ROUNDS[i],v)/100):null});")
LFX = ('lfx',
        lambda j: 'const QUIZ=CFG.mode==="quiz";' in j and 'lfxlive:sent:' in j,
        r'let sent=store\("lfxlive:sent:"\+CFG\.id,undefined,true\)\|\|\{\};let R=rounds\(null\);',
        "PKK.runden({anzahl:()=>R.length,stand:()=>({rid:st.rid,cur:st.cur,rev:st.rev}),antwort:i=>sent[st.rid+\":\"+i],"
        "wert:(i,v)=>{const r=R[i];if(!r)return null;if(r.typ===\"lesen\")return r.fragen.filter((f,k)=>v&&v[k]===f.ok).length/r.fragen.length;return r.ok==null?null:(v===r.ok?1:0);}});")
QUIZ = ('pruefungscheck',
        lambda j: re.search(r'const QUIZ=(\[|D\.quiz)', j) and re.search(r'qSel\[q\]=\+', j),
        r'let S=null,lastKey="",pending=null[^;\n]*?qSel=\{\}[^\n]*?;(?=\n)',
        "\n  let pkPh=null;PKK.runden({anzahl:QUIZ.length,stand:()=>{if(!S)return null;if(S.qOpen)pkPh=S.ph;return {rid:roomCode,cur:S.q,rev:!S.qOpen,schluss:S.q>=0&&pkPh!==null&&S.ph!==pkPh};},"
        "antwort:i=>qSel[i],wert:(i,v)=>v===QUIZ[i].k?1:0});")
GTA = ('gta',
        lambda j: 'function corrOf(s)' in j,
        r'if\(S\.lang&&!LK\.includes\(S\.lang\)\)S\.lang=null;',
        "\n  PKK.runden({anzahl:STEPS.length,stand:()=>({rid:\"x\",cur:S.i,rev:S.rev}),antwort:i=>S.my[i],wert:(i,v)=>{const c=corrOf(STEPS[i]);return c<0?null:(v===c?1:0);}});")
ARTEN = [MRES, ENGLISCH, LF5, LFX, QUIZ, GTA]

# Beitritts-Link: "?s="+CODE  ->  "?s="+CODE+PKK.q()
JOIN = re.compile(r'(\?[sr]=("|\')\+)(T\.code|S\.code|ST\.code|G\.code|ROOM|code|c)(?![\w.])(?!\+\(window\.PKK)')

def tag(f):
    return '<script src="%spunkte_konto.js" data-pkk-live></script>' % ('../' * f.count('/'))

def main():
    bilanz = collections.defaultdict(list)
    for f in dateien():
        if re.search(r'Selbsttest|Arbeitsblatt|Online-Fassung|Klausur', f):
            continue
        p = ROOT / f
        s = p.read_text(encoding='utf-8', errors='surrogateescape')
        j = inline_js(s)
        for name, passt, stelle, code in ARTEN:
            if not passt(j):
                continue
            if 'PKK.runden(' in s:
                bilanz[name].append(f)
                break
            m = list(re.finditer(stelle, s))
            if len(m) != 1:
                bilanz['FEHLT ' + name].append(f)
                break
            s = s[:m[0].end()] + code + s[m[0].end():]
            s = JOIN.sub(lambda x: x.group(1) + x.group(3) + '+(window.PKK?PKK.q():' + x.group(2) * 2 + ')', s)
            s = re.sub(r"(u\.search=)'\?s='\+code;", r"\1'?s='+code+(window.PKK?PKK.q():'');", s)
            if 'punkte_konto.js' not in s:
                assert re.search(r'<head[^>]*>', s), f
                s = re.sub(r'(<meta charset=[^>]*>|<head[^>]*>)', lambda x: x.group(1) + '\n' + tag(f), s, count=1)
            p.write_text(s, encoding='utf-8', errors='surrogateescape')
            bilanz[name].append(f)
            break
        else:
            if re.search(r'mqtt|broker\.', s, re.I):
                bilanz['ohne Anschluss (live)'].append(f)
    for k, v in bilanz.items():
        print(len(v), k)
        if k.startswith(('FEHLT', 'ohne')):
            for x in v:
                print('     ', x)

if __name__ == '__main__':
    main()
