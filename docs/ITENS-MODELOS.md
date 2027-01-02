# Modelos dos itens raros, épicos e únicos

O ícone aprovado é a referência. Esta tabela diz como cada modelo estava antes (1/1/2027) e o que faltava.
Fotos: `python3 ferramentas/foto/raros.py` escreve os roteiros `nuvem/raros-*.json`; cada linha da folha traz ícone, corpo, mão de perto, costas e chão.

## Armas: o que se via antes

Nenhuma das 25 lembrava o ícone. Todas dividiam o mesmo aço claro e liso e o mesmo cabo de madeira clara.

| Item | Como estava | O que o ícone pede |
|---|---|---|
| estilete | agulha com cabo dourado | punhal negro, guarda em cruz, pedra roxa |
| sabre | lâmina lisa e cruz simples | lâmina larga cor de areia, lavrada, copo e franja |
| khopesh | facão branco | gancho fechado de ferro gasto |
| espadaArmar | espada lisa | aço negro, pomo em aro, fio lavrado |
| espadaLonga | espada lisa | pedra azul no pomo e na guarda |
| bispoEspada | lâmina branca, guarda dourada curva | guarda reta em cruz, latão velho |
| dragaoGarra | espada lisa | lâmina de espinhos negros, penas no punho |
| maca | flanges pequenas | cabeça em estrela, larga e pesada |
| estrela | bola presa no cabo | bola de espinhos na corrente |
| mangual | mangual de celeiro, dois paus | bola de gomos na corrente, pano rasgado |
| marteloGuerra | martelo de bico fino | bloco grande com bico cônico |
| macaGuerra | bola dourada lisa | sol lavrado com cinco torres |
| badalo | bastão de ponta redonda | sino deitado, chaves e sinetas |
| machado | uma folha pequena | duas folhas lavradas |
| machadoLenhador | machado de lenha comum | cabeça rude amarrada em X, cabo de tronco, quarenta riscos |
| machadoDanes | folha pequena | meia-lua grande, cabeça de ave, pena |
| casteloMachado | folha pequena | folha larga e contrapeso de pontas |
| glaive | faca na haste | meia-lua dupla, argola e pano |
| alabarda | cabeça pequena | meia-lua, cruz de pontas, pano azul |
| montanhaLanca | ponta pequena | ponta longa farpada, cruzeta, pano azul |
| partasana | ponta larga lisa | ponta longa, meia-lua, pano vermelho |
| bicoCorvo | martelo de bico fino | cabeça de corvo inteira, com penas |
| arcoComposto | arco claro com fitas coloridas | recurvo de chifre lavrado, duas cordas |
| arcoLongo | vara lisa | madeira escura lavrada, punho verde |
| besta | caixa lisa | braços de ferro, manivela, virote grosso |

## Anéis, colares, relíquias e escudo: o que se via antes

Não tinham modelo no corpo nem no chão: só o globo marcava o lugar.

| Item | O que o ícone pede | Modelo agora |
|---|---|---|
| anGuarda | portão sobre o aro negro, porta entreaberta | sim |
| anParteira | feto de osso e carne preso por garras, gotas claras | sim |
| anVerdugo | aro largo de ferro com quatro talhos vermelhos | sim |
| anNoiva | aliança de ouro velho com anzol | sim |
| sininho | coleira de couro com sino pequeno | sim |
| peSal | losango de bronze com cristais de sal | sim |
| peCulpa | cravo de ferro com a ponta suja, no cordão | sim |
| palida | flor de seis pétalas pálidas, com haste | sim (relíquia: só no chão) |
| esc_porta | porta rachada de tábuas, umbo e argola, seis cortes por dentro | sim |

Coroas, elmos, luvas, botas, capas e armaduras de corpo estão com `teste/armaduras`.

## Peso do modelo (triângulos; uma chamada de desenho cada, antes e depois)

| Arma | Antes | Agora | Arma | Antes | Agora |
|---|---|---|---|---|---|
| estilete | 1394 | 5836 | sabre | 3030 | 3692 |
| khopesh | 8568 | 2800 | espadaArmar | 6932 | 6572 |
| arcoComposto | 7644 | 1592 | maca | 3702 | 3070 |
| espadaLonga | 8700 | 6484 | estrela | 3524 | 3962 |
| glaive | 5256 | 4296 | mangual | 2012 | 4630 |
| marteloGuerra | 3084 | 3590 | arcoLongo | 2244 | 1532 |
| macaGuerra | 6700 | 5440 | machado | 5818 | 3070 |
| alabarda | 9762 | 4490 | machadoDanes | 3918 | 4254 |
| besta | 6266 | 2544 | montanhaLanca | 7300 | 2980 |
| partasana | 7478 | 5896 | badalo | 3514 | 9072 |
| bicoCorvo | 8384 | 8976 | bispoEspada | 7990 | 6288 |
| casteloMachado | 5292 | 3584 | dragaoGarra | 9036 | 10070 |

Soma das 24: 137548 antes, 114720 agora. machadoLenhador: 2620 agora, sem medida de antes. Quadros por segundo não medidos.
