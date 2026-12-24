"""O que os geradores de inimigos têm em comum: ler, trocar com conferência, tirar import e export."""
import re
le = lambda p: open(p, encoding='utf8').read()
def troca(s, *pares):
    for a, b in pares:
        assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
    return s
def limpa(s):
    s = re.sub(r'^import .*$', '', s, flags=re.M); s = re.sub(r'^Object\.assign\(ESC.*$', '', s, flags=re.M)
    return re.sub(r'\bexport (?=const|let|class|function|async)', '', s)
def meio(s, a, b): i = s.index(a); return s[i:s.index(b, i)]
rec = lambda s: '\n'.join('    ' + l for l in s.strip().split('\n'))
