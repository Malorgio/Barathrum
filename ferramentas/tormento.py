"""Leva o Tormento da prévia para o jogo. O corpo é o cavalo de guerra já assado (assets/cavalo/guerra.bin); aqui só vão o couro em brasa, o fogo e os movimentos dele.
Rodar depois de ferramentas/cavalo.py; depois, python3 build.py. Gera src/v8/88zl-tormento-corpo.js. A corrida noturna (88zm) é escrita à mão."""
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'tormento/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = limpa(le(Q + 'superficies.js')); lab = limpa(le(Q + 'labareda.js')); mov = limpa(le(Q + 'movimentos.js'))
lab = troca(lab, ('fazLabareda=(THREE,{es', 'fazLabareda=({es'))
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
o = '/* ---------- O TORMENTO: COURO EM BRASA, FOGO E MOVIMENTO ----------\n   Gerado por ferramentas/tormento.py a partir de previas/inimigos/tormento. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const{material,MOV:MCAV}=V8.cavalo;\n'
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'TV,materias')
o += escopo('S2', lab, '', 'fazLabareda,raizes')
o += escopo('S3', mov, 'const C=MCAV;', 'MOV')
o += '  V8.tormentoCorpo={...S1,...S2,...S3};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88zl-tormento-corpo.js', 'w', encoding='utf8').write(o)
print('88zl', len(o) // 1024, 'KB')
