# Hilfen: Zahlenformat, Aufgaben-Generatoren mit automatisch berechneter Lösung
from fractions import Fraction as F
import random

def de(x, nd=None):
    """Deutsche Zahl: 1.234,5 – akzeptiert int/float/Fraction."""
    x = F(x).limit_denominator(100000)
    if x.denominator == 1:
        return f"{int(x):,}".replace(",", ".")
    d = x.denominator
    for p in (2, 5):
        while d % p == 0: d //= p
    assert d == 1, f"nicht endlich: {x}"
    s = f"{float(x):.4f}".rstrip("0").rstrip(".")
    ip, fp = s.split(".")
    return f"{int(ip):,}".replace(",", ".") + "," + fp

def v(x, u=""):
    return de(x) + (" " + u if u else "")

def rnd1(x):  # gerundet auf 1 Stelle (für Quoten ohne glatten Wert)
    return F(round(float(x) * 10), 10)

# --- Rechenwege --------------------------------------------------------------
def sol_pw(G, p, uG="", uP=None):
    uP = uG if uP is None else uP
    G, p = F(G), F(p); a = G / 100; P = G * p / 100
    return (f"100 % = {v(G,uG)} → 1 % = {v(G,uG)} : 100 = {v(a,uG)} → {de(p)} % = {de(a)} · {de(p)} = {v(P,uP)}", P)

def sol_ps(P, G, u="", rund=False):
    P, G = F(P), F(G); q = P / G; p = q * 100
    if rund: p = rnd1(p)
    return (f"{de(P)} : {de(G)} = {de(q) if not rund else '≈ '+de(round(float(q),4))} → · 100 = {'≈ ' if rund else ''}{de(p)} %", p)

def sol_gw(P, p, uP="", uG=None):
    uG = uP if uG is None else uG
    P, p = F(P), F(p); a = P / p; G = a * 100
    return (f"{de(p)} % = {v(P,uP)} → 1 % = {v(P,uP)} : {de(p)} = {de(a)} → 100 % = {de(a)} · 100 = {v(G,uG)}", G)

# --- Aufgabe -----------------------------------------------------------------
class Aufg:
    def __init__(self, text, sol, scaf=None, kind=None, ans=None, lines=2, nums=None, u=""):
        self.text, self.sol, self.scaf, self.kind, self.ans, self.lines, self.nums, self.u = text, sol, scaf, kind, ans, lines, nums, u

def mk(kind, ctx, G=None, P=None, p=None, u="", ug=None, up=None, scaf=True, lines=2, rund=False):
    """ctx: Text mit {G} {P} {Pn} {p}. kind: pw | ps | gw. u = Einheit, ug/up = abweichende Einheit von G bzw. P."""
    uG = u if ug is None else ug; uP = u if up is None else up
    if kind == "pw":
        s, ans = sol_pw(G, p, uG, uP); P = ans
        sc = [("100 %", v(G, uG)), ("1 %", "______"), (f"{de(p)} %", "______")]
    elif kind == "ps":
        s, ans = sol_ps(P, G, u, rund); p = ans
        sc = [("Teil : Ganzes", f"{de(P)} : {de(G)} = ______"), ("· 100", "______ %")]
    else:
        s, ans = sol_gw(P, p, uP, uG); G = ans
        sc = [(f"{de(p)} %", v(P, uP)), ("1 %", "______"), ("100 %", "______")]
    fm = dict(G=v(G, uG) if G is not None else "", P=v(P, uP) if P is not None else "", Pn=de(P) if P is not None else "", p=de(p) if p is not None else "")
    t = ctx.format(**fm)
    return Aufg(t, s, sc if scaf else None, kind, ans, lines, dict(G=G, P=P, p=p), u if kind != "gw" else uP)

def free(text, sol, lines=3, scaf=None):
    return Aufg(text, sol, scaf, None, None, lines)

# --- Quiz-Optionen mit typischen Fehlern ------------------------------------
def quiz_from(a, seed=1):
    """Mehrfachwahl aus einer Aufgabe (pw/ps/gw): richtige Antwort + 3 typische Fehler."""
    n = a.nums; k = a.kind; u = a.u; r = random.Random(seed + hash(a.text) % 997)
    G, P, p = [None if n[x] is None else F(n[x]) for x in "GPp"]
    if k == "pw":
        ok = P; bad = [G * p, G / p, G + p, G * p / 10, P * 10, G - p]
        fmt = lambda x: v(x, u)
    elif k == "ps":
        ok = p; bad = [P / G, 100 - p, p * 10, p / 10, G / P, p + 10]
        fmt = lambda x: de(x) + " %"
    else:
        ok = G; bad = [P * p, P * p / 100, P / p, P + p, G * 10, P * 10]
        fmt = lambda x: v(x, u)
    opts = [ok]
    for b in bad:
        try:
            b = F(b).limit_denominator(1000)
            if b != ok and b > 0 and all(F(b) != o for o in opts) and len(de(b)) < 14:
                opts.append(b)
        except Exception: pass
        if len(opts) == 4: break
    while len(opts) < 4: opts.append(ok + F(len(opts)) * (ok / 10 if ok >= 10 else 1))
    r.shuffle(opts)
    return dict(q=a.text, o=[fmt(o) for o in opts], k=opts.index(ok), x=a.sol)

def fehlertext(kind):
    return {"pw": "Typischer Fehler: G und p einfach mal nehmen (G · p) und das „durch 100“ vergessen.",
            "ps": "Typischer Fehler: Ganzes durch Teil teilen statt Teil durch Ganzes, oder „· 100“ vergessen.",
            "gw": "Typischer Fehler: P mit p malnehmen. Richtig: erst auf 1 % (teilen), dann mal 100."}[kind]
