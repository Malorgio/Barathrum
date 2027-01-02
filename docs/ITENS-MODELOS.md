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

Anéis refeitos em 02/01/2027 (triângulos no chão): anParteira 5538, anVerdugo 9356, anGuarda 3536. Na mão, todos os adornos do corpo continuam numa chamada só. O anel acompanha o dedo quando a mão fecha (`89zt1-raros-adornos.js`, `dobra` e `acompanha`): lê o mesmo deslocamento de pele que fecha a mão. Com o esqueleto novo (osso de dedo), usa o osso, e isso ainda não foi visto.

Prancha: `previas/itens/prancha-aneis.jpg`. Fotos dos modelos usadas no catálogo: `previas/itens/modelos/`.

### O que ainda não está bom

- anParteira: no dedo, a figura é pequena demais para se ler de longe; as mãos são mais lisas que as do ícone.
- anGuarda: na mão vê-se mais a moldura do que a porta.
- anNoiva: aro liso, sem o desgaste gravado do ícone.
- machadoLenhador: tiras de couro um pouco soltas da cabeça.
- Arcos: guardados, continuam na mão esquerda. A causa parece estar em `89zz4-gestos.js`, que só guarda arma presa ao pulso direito. Avisado à conversa do esqueleto.
- Quadros por segundo não medidos.

`conferir` (02/01/2027): nada de fora. `tabela`: 3 buracos, os apitos do drake, da quimera e do cavalo de chama, sem preço.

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

## Mudança de rumo de Felipe (02/01/2027)

"Só faça os 3D de itens vestíveis que aparecerão no personagem. Os itens não devem cair no chão, apenas ser indicados por globos de luz. Concentre os esforços em armas, roupas, armaduras e elmos."

- **Chão:** nenhum item tem modelo no chão. Queda, largada da bolsa e item solto pelo mundo mostram só o globo, no ponto exato de pegar (`89zq-globos.js`, `89zz5-catalogo.js`). Erva e planta de colher continuam como planta. As colunas "no chão" das pranchas antigas não valem mais.
- **Armas comuns e escudos:** 18 armas e 4 escudos refeitos pelo ícone em `41d-comuns.js`, de 550 a 6.516 triângulos, uma chamada de desenho cada. Funda e tocha ficaram como estavam: são montadas e animadas em `89zzf-funda.js` e `89zzq-corpo-vivo.js`.
- **Roupas, armaduras e elmos:** com `teste/armaduras`.
- Nas hastes longas a cabeça é menor que a do ícone: o ícone encurta o cabo para caber no quadro.
- **Escudos, segunda volta (Felipe: "e escudos"):** aro chato rebitado, corpo abaulado, ferro escuro, tábuas desiguais, lascas e riscos. Redondo 6.516 triângulos, tampa 5.092, pavês 4.268, porta 3.724, broquel 3.380. Ficou abaixo do ícone: o ferro é liso, sem as marcas de martelo, e a madeira é menos gasta.

## Tamanho das armas e dos escudos no corpo (02/01/2027, em teste)

O corpo tem 2,07 m. `89zzz21-escala-armas.js` encolhia as armas até 22%, para medidas de gente de 1,75 m. Agora o alvo é a peça real vezes 1,18, e as de duas mãos ficam no alto da faixa. A conta entra na geometria: mão, costas, bainha, inimigo e segunda mão leem a mesma medida. O cabo quase não engrossa (6%).

| Arma, em metros | antes | agora |
|---|---|---|
| Montante | 1,35 | 1,82 |
| Machado de duas mãos | 1,12 | 1,62 |
| Machado dinamarquês | 1,25 | 1,76 |
| Martelo de guerra | 0,78 | 1,32 |
| Machado de guerra | 0,75 | 1,12 |
| Maça de flange | 0,60 | 0,98 |
| Picareta de guerra | 0,80 | 1,20 |
| Bico de corvo | 1,45 | 1,78 |
| Alabarda | 1,95 | 2,42 |
| Remo | 0,87 | 1,95 |

Escudos: broquel 0,42 para 0,48; redondo 0,84 para 1,00; pavês 1,24 para 1,38; tampa 0,72 para 0,84; porta 0,86 para 1,12; pequeno 0,80 para 0,90; grande 1,12 para 1,28. O machado de duas mãos e o martelo de guerra passam a descansar no ombro. Fotos: `proporcao`.

## Armas redesenhadas e textura nova (02/01/2027, em teste)
Felipe: "achei as armas mal modeladas", "texturas mais bem resolvidas e modelos mais limpos". Vale também para as comuns.
- `src/v8/41d-pesadas.js`: montante, machado de duas mãos, machado dinamarquês, martelo, machado, maça, picareta, bico de corvo e alabarda, desenhados de novo pelo ícone. De 2.836 a 10.230 triângulos, uma chamada de desenho cada.
- Lavrado: saiu o desenho por conta, que virava rachadura, e entrou `assets/textures/item_lavrado.jpg` (99 KB, 512 x 512), feito por `ferramentas/texturas/lavrado.swift`. Vai no canal azul da textura que a armaria já usava. Muda em tudo que usa a matéria `gravado`.
- Metal das raras e comuns mais escuro e com menos mancha; chanfro de lâmina com luz corrida, sem facetas; penas em folha, foscas.
- Ainda abaixo do ícone: o montante tem espinhos mais regulares e menos camadas; a cabeça do martelo é menor; arcos, bestas, lanças e cabos comuns só mudaram de cor.
- Visto só na bancada de modelos. No jogo, ainda não; fluidez não medida.

## Medida por classe (02/01/2027, em teste)
Felipe: o ícone é encurtado para caber no quadro. Ele manda na forma e no material; a medida vem do nome da arma, com diferença clara entre as classes. Vale para espadas e machados. Substitui os tamanhos da seção anterior nestas armas. Tabela `CLASSE` em `src/v8/89zzz21-escala-armas.js`, corpo de 2,07 m; lâmina e cabo têm escala separada.

| Classe | Armas | Comprimento |
|---|---|---:|
| Adaga | adaga, estilete, punhal, misericórdia | 0,41 a 0,50 m |
| Faca longa | seax, facão | 0,57 e 0,68 m |
| Espada curta | gládio, curta de milícia (a quebrada tem 0,68) | 0,78 e 0,82 m |
| Uma mão | khopesh, falcione, sabre, de armar, do fundador | 0,98 a 1,21 m |
| Longa | espada longa (lâmina 1,18, cabo 0,37) | 1,55 m |
| Montante | Morgathil | 1,98 m |
| Machadinha | | 0,50 m |
| Machado de lenha | | 0,86 m |
| Machado de guerra | | 1,16 m |
| Machado de duas mãos | | 1,62 m |
| Machado dinamarquês | | 1,92 m |

Dano, alcance e duração iguais. Visto na bancada; no jogo ainda não.

## Três armas trocadas (02/01/2027, em teste)

Pedido de Felipe: saem Garra do dragão (Montante), Bico de corvo e Estilete; entram estas.

| Sai | Entra | Código novo | Comprimento | Triângulos | Números |
|---|---|---|---:|---:|---|
| Montante `dragaoGarra` | Flambergue | `flambergue` | 1,98 m | 7300 | os mesmos do montante; 1373 Lume |
| Bico de corvo `bicoCorvo` | Machado de guerra | `machadoGuerra` | 1,46 m | 7366 | os mesmos do bico; 521 Lume |
| Estilete `estilete` | Espada bastarda | `espadaBastarda` | 1,35 m | 3998 | novos, entre a de armar e a longa: dano 43, 0,52 s, alcance 2,8 m; 258 Lume |

- Quem tinha a antiga recebe a nova, pela troca do catálogo (`SAI`, em `89zz5-catalogo.js`). As fichas antigas ficam no código só para isso; modelo e ícone saíram.
- Saque, passagem, ofício, donos, cartas e golpes apontam para as novas. O bônus de golpe certeiro do estilete saiu com ele.
- Ícones: as três artes que Felipe mandou em 02/01/2027, recortadas com `ferramentas/icones/recorta.swift`. Os modelos foram refeitos por elas: a arte dá a forma, o tipo dá o tamanho.
- Falta fora desta frente (`89zz4-gestos.js`, do esqueleto): pôr `espadaBastarda` em `TEM`, para ela ter bainha.
- O machado antigo `machado` segue com o nome "Machado de guerra de barba longa".

## Anéis fora da mão (02/01/2027)

Felipe: "nao precisa ter aneis na mao com modelos". Os quatro anéis raros não são mais desenhados no dedo; item, efeito e ícone ficam. Periapto e diadema continuam no corpo.
