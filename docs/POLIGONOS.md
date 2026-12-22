# Auditoria de polígonos: diagnóstico

20/12/2026. Contado com `ferramentas/inventario.py`, que anota a linha de origem de cada malha. A contagem é anterior à casa da viúva. Fotos: `previas/21-piores-low-poly.jpg`.

## Mapa de calor

| Lugar | Peças | Caixas puras | Sem relevo |
|---|---:|---:|---:|
| Praça e casas | 4.664 | 1.902 | 2.113 |
| Campos e cercas | 918 | 606 | 327 |
| Masmorra do castelo | 203 | 92 | 157 |
| Catedral por dentro | 168 | 70 | 99 |
| Cripta | 127 | 51 | 68 |
| Mina | 125 | 70 | 46 |
| Cemitério | 111 | 91 | 37 |
| Taverna | 84 | 36 | 41 |
| Castelo | 76 | 34 | 33 |
| Montanha | 74 | 7 | 51 |
| Círculo Ancestral | 60 | 19 | 39 |
| Cada casa por dentro (4) | 46 a 48 | 36 a 37 | 13 a 14 |

São 6.904 peças ativas, e 3.189 (46%) são caixas puras. A vila concentra 68% do total.

Orçamento de hoje: cerca de 1,1 milhão de triângulos e 400 a 530 chamadas de desenho por quadro na praça. O limite está nas chamadas, não nos triângulos: dá para ter mais forma se as peças forem fundidas por matéria.

## Fichas dos piores casos

| Gravidade | Caso | Defeito | Saída |
|---|---|---|---|
| Crítico | Casas da vila, 12 fora a da viúva | parede de caixa com textura de tijolo ou trama, telhado em degraus, porta pintada | remodelar com as peças da casa da viúva |
| Crítico | Casas por dentro (3), taverna e cabana | móvel e parede em caixa | idem, com porta real |
| Crítico | Ferramentas na mão dos moradores | lâmina é placa quadrada | malha própria por ferramenta |
| Crítico | Masmorras, cripta e mina | paredes de caixa com textura de tábua | alvenaria e rocha próprias |
| Alto | Bancas e poço | postes grossos em caixa, toldo reto, poço em placas | remodelar e fundir |
| Alto | Torre do castelo | cilindro facetado com manchas | fiadas de pedra, ameias, ruína |
| Alto | Círculo Ancestral e túmulos | megálito e lápide em caixa | pedra erodida, inclinada, com musgo |
| Alto | Fachada da capela | tábua com veio de pedra azulada | alvenaria e portal |
| Alto | Ogro | corpo em blocos lisos | corpo novo |
| Médio | Trigo e couve | espiga em losango chapado | talo e espiga em cartão com recorte |
| Médio | Cercas, mourões e lona do acampamento | caixa com quina viva | madeira rachada, lona com caimento |
| Aceitável | Serra ao longe, rochas, corpo e rosto, animais, fogo | lidos na distância certa | manter |

## Bíblia de modelagem (a régua)

A régua é a casa da viúva:

1. Silhueta primeiro: nada reto por mais de 2 m sem empeno, junta ou desgaste.
2. Quina quebrada em toda madeira e pedra ao alcance da mão.
3. Textura de matéria real, com relevo; nenhuma caixa recebe textura de outra coisa.
4. Parede com espessura; porta com dobradiça; colisão refeita junto com a peça.
5. Uma casa completa: até 8 chamadas de desenho para a estrutura, 25 mil triângulos.
6. Três estados para item: no chão, na mão e na bolsa.
7. Cada família só fecha com prévia aprovada e FPS medido.

## Ordem e estado

| Fase | Estado |
|---|---:|
| 1. Auditoria | 100% |
| 2. Bíblia de modelagem | 100%, aguarda aprovação |
| 3. Primeiro plano: mãos, armas, escudos, tocha, ferramentas | 10% |
| 4. Vila e interiores | 8% (1 de 13 casas) |
| 5. Estrada, campos e natureza | 0% |
| 6. Personagem, criatura e animal | 50% (gente e animais feitos; faltam ogro e criaturas da névoa) |
| 7. Itens e móveis | 15% (14 objetos novos) |
| 8. Masmorra, ruína e megálito | 0% |
| 9. Reauditoria antes e depois | 0% |
| 10. M1, GitHub e app | quando ordenado |
