import pathlib, re
D = pathlib.Path(__file__).parent.parent.parent / "materials" / "neue-spiele"
class V:
    """Variante aus einer Basis-Datei: Texte ersetzen, speichern."""
    def __init__(self, basis, ziel):
        self.s = (D / basis).read_text(encoding="utf-8"); self.ziel = ziel
    def rep(self, old, new, n=1):
        assert self.s.count(old) >= 1, "nicht gefunden: " + old[:70]
        self.s = self.s.replace(old, new) if n == 0 else self.s.replace(old, new, n)
        return self
    def span(self, start, end, new):
        a = self.s.index(start); b = self.s.index(end, a)
        self.s = self.s[:a] + new + self.s[b:]
        return self
    def save(self):
        (D / self.ziel).write_text(self.s, encoding="utf-8"); print("gebaut:", self.ziel)
