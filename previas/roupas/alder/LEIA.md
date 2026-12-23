# Roupa de Alder: prancha

Trabalho, festa e luto, homem e mulher, frente e costas. Fora do jogo.

| Ocasião | Homem | Mulher |
|---|---|---|
| Trabalho | túnica de lã em espinha, camisa de linho, calça de lã, cinto e punho de couro, gorro de feltro | vestido de lã musgo, avental de cânhamo até o joelho, coifa de linho |
| Festa | túnica ruiva com barra bordada | vestido azul com fita bordada na gola e na manga, coifa branca |
| Luto | hábito de lã preta, corda, capuz fundo | vestido preto, capuz cor de fumo, linho só no peito |

A barra enlameada sai do material, pela altura do chão. As estampas originais das peças não são usadas: só o molde e, no vestido, a fita bordada.

## Refazer

1. `python3 -I ferramentas/roupa_baixar.py PECAS`
2. `python3 -I ferramentas/roupa.py MAKEHUMAN/data PECAS PELOS previas/roupas/alder`
3. `python3 ferramentas/roupa_prancha.py previas/roupas/alder prancha.html`; na página, `cena('trabalho')`, `cena('festa')`, `cena('luto')` e `perto(...)`.

O passo 2 grava também em `tex/` as fotos originais; só ficam `bota-c`, `vestido-c`, `cab-*` e `t-*`.

## Regra

Do corpo só se desenham rosto, pescoço, mão e pé. O resto é sempre roupa, com a camisa de linho como primeira camada.

## Falta

Capa encerada e roupa de viagem; criança; variação de cor e remendo entre moradores; ferramenta de ofício; bolso, botão de osso e costura à vista; manga justa para o vestido de trabalho; feltro mais grosso na túnica de festa. Pontinhos de cabelo ainda furam o gorro. A sola da bota traz a marca do autor: cobrir antes de ir ao jogo. O avental tem 27 mil faces: reduzir. O movimento (andar, sentar, montar) é a fase 3.
