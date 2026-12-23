#!/usr/bin/env python3
"""Leva a Salmoura aprovada (previas/salmoura) para o jogo.
Antes: python3 ferramentas/servidor.py e abrir /previas/salmoura/cidade/assar.html, que grava ferramentas/assados/salmoura*.
Gera src/v8/85-salmoura.js (planta e colisão) e src/v8/88c-salmoura.js (obra). Nunca editar os gerados à mão."""
import json, os, re, shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
le = lambda p: open(p, encoding='utf8').read()
B = 'previas/salmoura/'
def serie(s, i):
    """os nomes de 'const a=…,b=…;': vírgula fora de parênteses, colchetes e chaves"""
    out = [re.match(r'\w+', s[i:])[0]]; f = 0; q = None
    while i < len(s):
        c = s[i]
        if q:
            if c == '\\': i += 1
            elif c == q: q = None
        elif c in '\'"`': q = c
        elif s.startswith('/*', i): i = s.index('*/', i) + 1
        elif c in '([{': f += 1
        elif c in ')]}': f -= 1
        elif c == ';' and f == 0: break
        elif c == ',' and f == 0:
            m = re.match(r'\s*([A-Za-z_$][\w$]*)\s*=(?!=)', s[i+1:])
            if m: out.append(m[1])
        i += 1
    return out
def modulo(nome, arq, extra=()):
    """um módulo ES vira uma função que devolve o que exportava"""
    s = le(B + arq); nomes = list(extra)
    s = re.sub(r"import\s*\*\s*as\s+(\w+)\s+from\s*'[^']*?(\w+)\.js';?", lambda m: f"const {m[1]}=MOD.{m[2]};", s)
    s = re.sub(r"import\s*\{([^}]*)\}\s*from\s*'[^']*?(\w+)\.js';?", lambda m: f"const {{{m[1].replace(' as ', ':')}}}=MOD.{m[2]};", s)
    for m in re.finditer(r"export\s*\{([^}]*)\};?", s): nomes += [x.strip() for x in m[1].split(',')]
    s = re.sub(r"export\s*\{[^}]*\};?", '', s)
    # nomes exportados: funções, e consts (inclusive várias na mesma linha)
    for m in re.finditer(r"export\s+function\s+(\w+)", s): nomes.append(m[1])
    for m in re.finditer(r"export\s+(?:const|let)\s+", s): nomes += serie(s, m.end())
    s = re.sub(r"\bexport\s+(?=(?:const|let|function)\b)", '', s)
    assert not re.search(r"^\s*(import|export)\b", s, re.M), arq
    s = re.sub(r"(?m)^\s*/\*.*?\*/\s*$\n?", '', s)
    return f"  MOD.{nome}=(()=>{{{s}\n  return{{{','.join(dict.fromkeys(nomes))}}};}})();\n"
plan = le(B + 'concept/planta.js')
m = re.search(r"export const ([^;=]*?)=", plan)
corpo = ''.join([modulo('planta', 'concept/planta.js'), modulo('camadas', 'concept/camadas.js'), modulo('guarda', 'trecho/guarda.js'),
                 modulo('ligas', 'cidade/ligas.js'), modulo('salina', 'cidade/salina.js'), modulo('colide', 'trecho/colide.js')])
sol = json.loads(le('ferramentas/assados/salmoura-solidos.json'))
def curto(o):
    if isinstance(o, float): return round(o, 3)
    if isinstance(o, list): return [curto(x) for x in o]
    if isinstance(o, dict): return {k: curto(v) for k, v in o.items()}
    return o
mol = le('ferramentas/salmoura-planta.js')
for k, v in (('/*MODULOS*/', corpo), ('/*SOLIDOS*/', json.dumps(curto(sol), ensure_ascii=False, separators=(',', ':')))):
    assert mol.count(k) == 1, k; mol = mol.replace(k, v)
shutil.copy('ferramentas/salmoura-obra.js', 'src/v8/88c-salmoura.js')
open('src/v8/85-salmoura.js', 'w', encoding='utf8').write(mol)
os.makedirs('assets/salmoura-nova', exist_ok=True); shutil.copy('ferramentas/assados/salmoura.bin', 'assets/salmoura-nova/obra.bin')
for f in os.listdir(B + 'trecho/tex'):
    if f.endswith('.jpg'): shutil.copy(B + 'trecho/tex/' + f, 'assets/salmoura-nova/')
print('85', len(mol) // 1024, 'KB; sólidos', len(sol['solidos']))
