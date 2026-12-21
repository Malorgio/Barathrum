"""Converte as juntas extraídas (anim.json, espaço do rig: Z cima, +Y frente, esquerda -X)
para o espaço do corpo de Barathrum (Y cima, +Z frente, esquerda -X), normaliza pela altura
do quadril em pé, reamostra a 15 quadros por segundo e grava Int16 em base64 num arquivo JS."""
import json, sys, base64, struct
d = json.load(open(sys.argv[1])); out = sys.argv[2]
CLIPES = sys.argv[3].split(',')
J = ['raiz', 'col1', 'ombl', 'cotl', 'punl', 'maol', 'ombr', 'cotr', 'punr', 'maor', 'qual', 'torl', 'bicol', 'polol', 'quar', 'torr', 'bicor', 'polor']
# referência: em pé, Idle_Loop quadro 0
q0 = d['Idle_Loop']['quadros'][0]
CHAO = (q0['torl'][2] + q0['torr'][2]) / 2 - 0.045   # tornozelo fica ~4,5 cm acima do chão
QUAD = (q0['qual'][2] + q0['quar'][2]) / 2 - CHAO      # altura da articulação do quadril em pé
conv = lambda p: ((p[0]) / QUAD, (p[2] - CHAO) / QUAD, (p[1]) / QUAD)   # unidades: altura do quadril = 1
dados = {}; meta = {}
for nome in CLIPES:
    Q = d[nome]['quadros']; n = len(Q); passo = 2  # 30 -> 15 fps
    idx = list(range(0, n, passo))
    if idx[-1] != n - 1: idx.append(n - 1)
    arr = []
    for i in idx:
        q = Q[i]
        for k in J:
            for v in conv(q[k]): arr.append(max(-32767, min(32767, round(v * 8000))))
    dados[nome] = base64.b64encode(struct.pack('<%dh' % len(arr), *arr)).decode()
    meta[nome] = len(idx)
js = '/* ---------- ANIMAÇÕES DE REFERÊNCIA (dados) ----------\n' \
     '   Universal Animation Library, de Quaternius (CC0), no arquivo arp-body_retargeted.blend\n' \
     '   que Felipe mandou: juntas extraídas por ferramentas/anima/, já no espaço do corpo de\n' \
     '   Barathrum, em unidades de altura do quadril, 15 quadros por segundo, Int16 / 8000.\n' \
     '   Ordem das juntas: ' + ' '.join(J) + ' */\n' \
     'V8.ANIMA_DADOS={juntas:' + json.dumps(J) + ',fps:15,quadros:' + json.dumps(meta) + ',b64:' + json.dumps(dados) + '};\n'
open(out, 'w').write(js)
print('chão', round(CHAO, 3), 'quadril', round(QUAD, 3), 'bytes', len(js))
