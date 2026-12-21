# Auditoria da interface — souls-like limpa

Feita em 21/12/2026, no MacBook Air M1, janela 1280×765, na branch `interface/hud-aaa`. Cada tela foi aberta no jogo de teste e fotografada (fotos em `previas/auditoria/`). Referências: Demon's Souls (remake), Dark Souls III e Elden Ring, tela por tela, e o mapa da província em `docs/referencias/mapa-provincia.jpg`.

## O que a referência ensina

1. **O mundo vem primeiro.** Nos Souls, quase nada tampa o jogo. Diálogo é legenda, aviso é uma faixa fina, título de lugar some sozinho. Caixa com moldura só aparece em escolha que trava o jogo (sim/não).
2. **Gradiente no lugar de caixa.** Onde o texto precisa de fundo, usa-se uma faixa escura que se apaga nas pontas (horizontal para avisos, de baixo para legendas, da esquerda para menus laterais). O texto nunca fica numa caixa com borda.
3. **Uma camada por vez.** Ao abrir um menu, a HUD, as dicas e os avisos somem. Nunca duas telas se sobrepõem.
4. **Hierarquia por letra, não por moldura.** Título em versalete (Cinzel), texto em serifa (Alegreya), números em sem-serifa (Alegreya Sans). Cor: osso para ler, bronze para apoio, carmesim só para foco e perigo.
5. **Movimento calmo.** Tudo entra e sai por esmaecimento de 200 a 400 ms. Nada quica, nada cresce.

## Defeitos encontrados (com prova)

| # | Defeito | Prova | Gravidade |
|---|---|---|---|
| 1 | **Telas empilham.** A pausa abre por cima do menu da fogueira, do título do mapa e da dica; a morte aparece sobre a fogueira; Personagem e Fragmentos ficam por cima do mapa; o Bestiário fica por baixo do mapa do vale. Não há gerente de telas. | `18-fogueira`, `19-morte`, `04`, `06`, `07` | Alta |
| 2 | **Mapa em dois níveis pela mesma tecla:** M abre a vila, o segundo M troca para o vale e só o terceiro fecha. Não é defeito, mas confunde; vira Q/E para nível e M para fechar (fase 5). | `03` → `07` | Média |
| 3 | **Receitas e Ofício quebrada:** o texto de cada receita cai numa coluna de uma palavra por linha e o botão "Fazer" fica por cima do texto. | `13-receitas` | Alta |
| 4 | **Aviso de outra tela vaza:** a resposta do mercado ("Marta da Praça — Fechado. Volta com luz.") aparece numa caixa por cima da pausa. | `10-mercado` | Média |
| 5 | **Dica do tutorial em caixa com moldura**, com o aviso de item colado em cima e o botão "PULAR" em outra caixa no canto. Três blocos disputando o centro. | `16-dica` | Média |
| 6 | **Diálogo em caixa grande** no meio de baixo da tela, tampando o personagem e o NPC. | `09-dialogo` | Média |
| 7 | **HUD com cara de brinquedo** (molduras de aço, cravos, medalhão): pedido de troca por uma minimalista. | `01` | Média |
| 8 | **Nome da arma repetido:** "Espada gasta · Escudo grande" em cima da cruz e "Espada gasta" no aviso central ao mesmo tempo. | `01` | Baixa |
| 9 | **Perícias cortadas** no rodapé da tela Personagem: a última linha sai da tela. | `04` | Baixa |
| 10 | **Mochila em "caixa dentro de caixa":** painel com moldura, grade com moldura, cinto com moldura. | `02` | Baixa |

## Tela por tela

| Tela | Hoje | Na referência | Decisão para Barathrum | Usabilidade |
|---|---|---|---|---|
| **Título** | Nome em aço no centro, menu em versalete, névoa (aprovado em prévia) | DeS: nome no centro, menu pequeno embaixo | Mantém. | Setas e Enter; o foco sempre visível; Continuar é o primeiro. |
| **HUD, explorando** | Aço, cravos, medalhão, almas em anel | DeS/ER: três barras finas no alto à esquerda, cruz embaixo à esquerda, almas embaixo à direita | **Minimalista:** vida 5 px, fôlego 3 px, tocha 2 px (só acesa), cor chapada com 1 px de contorno escuro; nada de medalhão. Cruz de 4 losangos **com 6 px de distância**, contorno de 1 px, a **tecla de cada um dentro da própria célula**. Almas: só o número, embaixo à direita. Fora de luta, com tudo cheio, as barras esmaecem. | Teclas sempre visíveis na cruz; tamanho escala com a opção "Tamanho da interface". |
| **HUD, luta e chefe** | Barra do chefe embaixo, nome em Cinzel | Barra larga e fina embaixo, nome à esquerda em cima dela | Igual, 6 px, sem moldura; dano acumulado à direita, some em 2 s. | O nome do chefe usa a mesma letra dos títulos. |
| **Aviso de interação** | Tecla + texto no centro de baixo | ER: "E: Falar" pequeno, sem caixa | Igual, numa faixa em gradiente horizontal muito leve. | A tecla mostrada é a configurada. |
| **Item recebido** | Texto solto, às vezes colado na dica | ER: faixa em gradiente no centro de baixo, com ícone e nome | Faixa horizontal com o ícone 3D, nome e quantidade; até 3 em fila, cada um some em 3 s. | Fila: nunca dois avisos no mesmo lugar. |
| **Lugar descoberto** | Título em letras + linha | ER: nome grande no centro, com fio embaixo, some sozinho | Igual, sem caixa. | Não bloqueia controle. |
| **Dica do tutorial** | Caixa com moldura + "PULAR" em outra caixa | DS/ER: faixa fina no alto, some sozinha | **Faixa em gradiente no terço de cima**, com "A névoa ensina" pequeno e a frase; "Pular tutorial" vira só uma tecla escrita na própria faixa. | Nunca no mesmo lugar do aviso de item. |
| **Diálogo com escolhas** | Caixa grande com moldura no centro | ER: legenda embaixo, nome pequeno acima; escolhas numa lista curta à direita, sem caixa | **Legenda:** nome do NPC em versalete pequeno, a fala embaixo sobre gradiente de baixo; **escolhas** em lista à direita do centro, sobre gradiente lateral, com o foco marcado por um traço carmesim. | Setas/W-S/roda escolhem, Enter ou E confirma, Esc sai; número 1–9 escolhe direto; teste de atributo marcado em bronze ("Carisma 6+"). |
| **Falas soltas na rua** | Legenda pequena | DS: legenda pequena | Mantém, com o mesmo gradiente da legenda. | Legendas podem ser desligadas. |
| **Mercado** | Painel com moldura | DS: lista à esquerda, descrição à direita, fundo escurecido | Lista à esquerda sobre gradiente lateral, descrição do item com ícone 3D à direita; preço em cobres alinhado. | Comprar e vender em abas por teclas Q/E; quantidade com ←/→. |
| **Fogueira** | Lista com descrições, outras telas por cima | DeS Nexus/ER Graça: menu à esquerda, mundo à direita | Igual, e **exclusiva**: nada abre por cima, nem a pausa. Animação de sentar ao chegar (pedido anterior). | Esc levanta da fogueira. |
| **Morte** | "A NÉVOA TE LEVOU" sobre a fogueira e a dica | DeS/DS: palavra carmesim numa faixa escura no centro | Faixa preta em gradiente horizontal no meio da tela, a frase em carmesim; ao voltar, o personagem se levanta da fogueira com "A Morte não garante fuga". | Tudo mais some; um único botão: acordar na fogueira. |
| **Pausa** | Lista à esquerda sobre gradiente (bom) | ER: menu escurece o mundo | Mantém, e passa a fechar as outras telas antes de abrir. | Esc abre e fecha. |
| **Configurações e Comandos** | Lista legível com teclas | ER: lista com abas | Mantém; tira as caixas das linhas, deixa só a tecla com contorno. | Restaurar padrão confirma antes. |
| **Mochila** | Caixa dentro de caixa | ER: categorias no alto, grade à esquerda, descrição à direita, mundo escurecido | Sem moldura externa; grade com células de contorno de 1 px; corpo do personagem à esquerda; descrição à direita sobre gradiente. | Tab fecha; filtros com Q/E; busca continua. |
| **Mapa** | Pergaminho simples da vila e do vale | ER: mapa ilustrado em tela cheia, marcadores, legenda embaixo | Três níveis no mesmo traço gravado do mapa da província (montanhas em hachura, florestas em árvores, rios desenhados, nomes em Cinzel com legenda em itálico): **Vila → Vale → Província**. O losango carmesim marca onde você está. | M abre e **fecha**; Q/E trocam de nível; roda aproxima. |
| **Personagem** | Lista SPECIAL boa, por cima do mapa, perícias cortadas | DS: atributos à esquerda, efeitos à direita | Tela exclusiva; perícias em duas colunas para caber. | + e − nas setas. |
| **Caminhos** | Cinco colunas legíveis | ER: árvore simples | Mantém. | Foco por setas. |
| **Fragmentos** | Lista clara, por cima do mapa | DS: lista de itens-chave | Tela exclusiva. | — |
| **Bestiário** | Lista com linhas vazias, por baixo do mapa | ER: lista + ficha | Tela exclusiva; só lista o que já foi visto. | — |
| **Receitas** | Quebrada | DS: lista + requisitos | Lista à esquerda, requisitos e "Fazer" à direita. | Enter faz. |

## Sistema que sustenta isso

- **Gerente de telas:** uma pilha única. Abrir uma tela fecha a anterior do mesmo nível. A ordem de prioridade é morte, depois diálogo, depois menus, depois HUD. Com qualquer tela aberta, a HUD, as dicas e os avisos esmaecem.
- **Três receitas de fundo, nenhuma caixa:**
  - `faixa`: gradiente horizontal, preto a 60% no meio e transparente nas pontas. Serve para aviso, item, morte e dica.
  - `base`: gradiente de baixo para cima, para legenda e diálogo.
  - `lado`: gradiente da esquerda para a direita, para menus e listas.
- **Rodapé de teclas único**, no canto de baixo à direita, mostra só as teclas da tela aberta.
- **Escala:** toda a interface segue `--ui` (0,8 a 1,4), na tela de Configurações.

## Ordem de aplicação (cada fase com prévia antes da `main`)

1. Gerente de telas e os defeitos 1, 2, 3, 4 e 8.
2. HUD minimalista, aviso de interação, item recebido, dica do tutorial, lugar descoberto.
3. Diálogo em legenda com escolhas laterais, mercado, morte e fogueira, com as animações de sentar e levantar.
4. Mochila sem caixas, Personagem em duas colunas, Fragmentos, Bestiário e Receitas.
5. Mapa em três níveis no traço do mapa da província.

## Aplicado (fase 1, parte da 2 e o diálogo da 3)

Prévias: `previas/auditoria/depois-*.jpg`.

- **Uma tela por vez** (`src/v8/89m-telas.js`): abriu uma tela, as outras fecham; a morte fecha tudo; a pausa não abre por cima da fogueira. Com tela aberta, HUD, dicas, avisos e legendas somem. Conferido: fogueira + Esc fica só a fogueira; a morte fecha a fogueira; abrir o mapa fecha a mochila.
- **Receitas** consertada: nome e descrição na linha, "Fazer" à direita.
- **Dica do tutorial** numa faixa em gradiente no terço de cima, sem caixa; "pular" só em texto embaixo dela, longe do aviso de item.
- **Aviso de interação** numa faixa leve; **legendas soltas** com gradiente de baixo.
- **Diálogo** sem caixa: o nome em versalete e a fala como legenda embaixo; as escolhas numa lista à direita sobre gradiente lateral que se apaga nas bordas, com traço carmesim no foco.
- **HUD minimalista:** barras finas e chapadas (vida 6 px, fôlego 4 px, tocha 3 px), sem medalhão nem material; os quatro losangos separados por 12 px, cada um com a sua tecla dentro; almas só em número, embaixo à direita; sumiu o nome repetido da arma em cima da cruz.
- **Ícones 3D** detalhados para as 30 peças da cruz (`src/v8/89l-icones.js`, `previas/78-icones-3d.jpg`).

## Aplicado (fases 3 a 5)

- **Painéis sem moldura** (mochila, mercado, baú, bestiário): o mundo escurece por gradiente lateral; botões viram texto com fio embaixo, carmesim no foco.
- **Personagem em duas colunas:** atributos à esquerda, perícias e estado do corpo à direita; nada sai da tela.
- **Mapa em três níveis** (`src/v8/89n-mapa.js`): Vila, Vale e Província. Q/E (ou ←/→) trocam, M abre e fecha. A Província é o desenho gravado do estudo `docs/estudos/mapa.html`, no traço do mapa de referência, com "você está aqui" em carmesim.
- **Fogueira** (`src/v8/89o-fogueira.js`): ao abrir, o corpo vira para o fogo e senta devagar (joelhos dobram primeiro, depois a bacia desce, por fim o tronco e os braços); ao fechar, levanta no mesmo ritmo. Não anda enquanto senta.
- **Morte:** acorda sentado junto da fogueira e levanta devagar, com "A Morte não garante fuga" numa faixa em gradiente; o nome do lugar não aparece por cima.
