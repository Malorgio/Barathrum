# Roupa dos povos: pranchas

Fase 1, feita em 23/12/2026. Sete pranchas (`alder.jpg`, `aure.jpg`, `rugl.jpg`, `ukhur.jpg`, `hrafir.jpg`, `salmoura.jpg`, `derradeira.jpg`): trabalho, festa e luto, homem e mulher, frente e costas, com detalhe à direita. Fora do jogo.

| Povo | Trabalho | Festa | Luto |
|---|---|---|---|
| Alder | lã em espinha, linho, avental de cânhamo, gorro, coifa | túnica com barra bordada, vestido com fita | hábito preto; vestido preto com linho no peito |
| Aûre | túnica clara; hábito oliva; bota e sandália | faixa vinho drapeada sobre pedra clara | faixa preta sobre hábito; véu vinho |
| Rugl | feltro grosso, avental de forja, luva, bota de pelo | ocre e ruivo com barra bordada | cinza de carvão, capuz |
| Ukhùr | ocre e anil, véu, calça larga, sandália | manto anil, uma conta de Lumen | branco cru |
| Hrafir | capa de couro oleado, gorro de pele, luva | capa de lã, gola de pele, broche de osso ou bronze | tudo escuro, gola de pele preta |
| Salmoura | remendo, sal na barra, rede no ombro | azul e verde-mar | preto com sal, coifa crua |
| Derradeira | capa de névoa cinza, muito remendo | verde e ruivo, com um remendo ou dois | a mesma capa de névoa sobre o preto |

Escolhas minhas, que o pedido não traz e Felipe pode trocar: luto branco em Ukhumar e véu vinho no luto de Aurelia.

## Como funciona

- `prancha.js`: corpo, tecido, mantos e o ajuste entre camadas. Cada peça mede a que está por baixo e se afasta o necessário (`anota` e `assenta`), sem esmagar as duas faces do pano.
- `trajes.js`: cores e lista de peças de cada povo.
- Barra de lama, sal, remendo, cinto e bordado saem do material. Capa, faixa, gola de pele, broche, rede e sandália são feitos aqui.
- Do corpo só se desenham rosto, pescoço, mão e pé. O resto é sempre roupa, com a camisa de linho como primeira camada.

## Refazer

1. `python3 -I ferramentas/roupa_baixar.py PECAS`
2. `python3 -I ferramentas/roupa.py MAKEHUMAN/data PECAS PELOS previas/roupas`
3. `python3 ferramentas/roupa_prancha.py previas/roupas prancha.html`; na página, `povo('aure')`, depois `cena('trabalho')` ou `perto('trabalho')` (também `festa` e `luto`).

**Licença:** confira a linha `license` dentro de cada `.mhclo`. Três peças de pacotes livres (bota de couro, túnica micênica e uma sandália) traziam AGPL no próprio arquivo e ficaram de fora.

## Falta

- Roupa de viagem, cama e banho; criança; velho; variação entre moradores.
- Ferramenta de ofício, bolso, botão de osso, costura à vista.
- Defeitos: avental de forja do homem sem alça; bota de pelo com recorte da calça na frente; barra da túnica comprida arredondada demais; capa larga, com dobra tímida; manga do vestido larga para trabalho; calça de Aûre com dois furinhos atrás do tornozelo.
- Antes do jogo: reduzir o avental (27 mil faces) e o hábito; cobrir a marca do autor na sola da bota; pesos de osso para andar, sentar e montar (fase 3); medir no M1.
