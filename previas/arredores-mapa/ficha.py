"""Escreve docs/ARREDORES.md a partir de arredores.json. Uso: python3 previas/arredores-mapa/ficha.py (na raiz do repositório)"""
import json
A=json.load(open('previas/arredores-mapa/arredores.json'));K={'P':'Quem produz','G':'Estrada e gente','R':'Ruína e memória','D':'Perigo'}
up=lambda s:s[0].upper()+s[1:];o=[]
o.append('''# Arredores das sete cidades

Proposta de mapa e fichas. **Nada daqui está no jogo.** O texto sai de `previas/arredores-mapa/arredores.json` pelo `ficha.py`; as pranchas, do mesmo arquivo. Mude lá e gere de novo.

![A ilha](../previas/arredores-mapa/0-ilha.jpg)

## O que vale para todas

- Nenhum campo é enfeite: tem dono, estação, gente trabalhando e um preço que muda quando ele para.
- Toda estrada tem quem passa: carroça, peregrino, guarda, caçador.
- Cada arredor tem um perigo comum e um raro, e o raro avisa antes.
- A cidade não acaba numa linha: rua, terra trabalhada, terra pobre, bioma.
- Moeda é prata. Lumen é metal raro que emite luz, nunca moeda.

## Como ler as pranchas

Traço cheio é estrada que já existe no jogo; o último trecho antes de cada cidade foi aproximado. Tracejado é estrada prevista no mapa da ilha. Os círculos pontilhados são as três primeiras faixas da transição. As coordenadas são metros na planta da cidade: `u` para dentro pela porta, `v` para a direita de quem entra.
''')
for i,c in enumerate(A,1):
    s=c['n'];f=f"{i}-{s.lower()}.jpg"
    o.append(f"\n## {i}. {s}\n\n*{c['al']}: {c['sub']}.* Quem chega encontra {c['chega']}.\n\n![{s}](../previas/arredores-mapa/{f})\n")
    if c.get('previsto'):o.append(f"> {c['previsto']}\n")
    o.append('**Transição:** '+' → '.join(f"{a}: {b}" for a,b in c['trans'])+'.\n')
    for k in 'PGRD':
        o.append(f"\n### {K[k]}\n\n| Nº | Lugar | Dono | Uso | Perigo | História | u, v |\n|---|---|---|---|---|---|---|")
        for n,l in enumerate(c['l'],1):
            if l['c']==k:o.append(f"| {n} | **{l['t']}** | {up(l['d'])} | {up(l['u'])} | {up(l['r'])} | {l['h']} | {l['p'][0]}, {l['p'][1]} |")
    o.append('\n**Missões:**\n\n'+'\n'.join('- '+m for m in c['mis'])+f"\n\n**Economia:** {c['eco']}\n")
o.append('''
## O que o pedido e os documentos dizem diferente

| Assunto | O que achei | O que segui |
|---|---|---|
| Nome da cidade imperial | O pedido fala em Taurelia; `NOMES.md` fala em Aurelia | Aurelia |
| Maré de Salmoura | O lago não tem saída para o mar | «Maré do lago»: o nível sobe e desce com vento e nascente. **Falta confirmar** |
| Rio de Aldermere | No jogo é um plano de água curto, com ponte partida | O rio inteiro e o moinho são proposta |
| Fiorde de Hrafnvik | Não está no relevo da ilha | Planta de `HRAFNVIK.md`, lugar A |
| Norte de Derradeira | `DERRADEIRA-FORTIFICADA.md` diz que v cresce «para a esquerda (norte)», mas quem vai para oeste tem o norte à direita | O norte; o cemitério fica ao sul |
| Aqueduto de Aurelia | Na prévia da cidade ele sai e vira para longe da estrada | Vira para o lado da estrada e passa sobre a Vinha de Baixo. **Aprovado por Felipe em 22/12/2026** |
| Gente com nome | As pessoas do jogo serão recriadas | Só família e ofício, sem nome próprio |
''')
open('docs/ARREDORES.md','w').write('\n'.join(o))
