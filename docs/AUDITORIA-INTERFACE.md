# Auditoria da interface pelo que o jogador precisa fazer

01/01/2027, branch `interface/redesenho`. Pedido de Felipe: considerar todas as necessidades e mostrar protótipos **antes** de implementar. Fotos do jogo no MacBook Air M1, 1440×900; título, opções e estados na nuvem. Protótipos em `previas/interface-total/prototipos/`. **Nada daqui entra no jogo sem o sim de Felipe.** A auditoria de 31/12 (`AUDITORIA-UX.md`) olhou o desenho; esta olha a tarefa.

## O que o jogador precisa fazer, e quanto custa hoje

| Necessidade | Hoje | Problema | Proposta |
|---|---|---|---|
| Pôr um item no cinto (teclas 6 a 9) | arrastar, ou clicar no item sem nenhum aviso | nada na tela diz que dá; as casas não mostram a tecla | escolher o item e apertar 6, 7, 8 ou 9; botão "Pôr no cinto"; casas acesas e com número |
| Trocar arma ou armadura sabendo o que muda | I compara, mas não mostra o corpo; C mostra o corpo, mas só lista nomes | vai e volta entre duas telas | corpo, mochila e comparação na mesma tela |
| Saber o que está vestido | 13 casas em 7 tamanhos na C; riscos dourados na I | a mesma informação em dois códigos | uma coluna de casas iguais; o que está no corpo sai da mochila |
| Saber se a carga vai pesar | na I, uma barra; na C, outra | o efeito só aparece na C | uma barra só, e a ficha avisa antes: "a carga passa para média" |
| Saber o que um atributo faz | 8 linhas na C e uma lista de armas | a lista mostra quase sempre uma arma; sobra vazio no meio da tela | escolher o atributo acende na mochila as armas que crescem com ele |
| Curar fome, frio, doença | estado na C, item na I | o estado não diz qual item da mochila resolve | cada estado traz o remédio ao lado |
| Trocar munição | tecla 3 ou Y, sem casa em tela nenhuma | não se vê o que está em uso | casa de munição junto das mãos |
| Guardar no baú | tabela de texto; cada linha passa a pilha inteira; armas e vestes vão todas juntas | não dá para guardar uma arma só; sem imagem nem peso | dois lados iguais, mochila e baú, item por item |
| Cozinhar e fabricar | lista só de nomes; o que falta é texto corrido | não se vê o que dá para fazer agora | o que dá vem primeiro; ingredientes com imagem e quanto você tem |
| Descansar, reparar, cozinhar na fogueira | cinco caixas que não existem em outra tela; símbolos genéricos | desenho à parte | a mesma lista das outras telas, com o mundo à vista |
| Subir de nível | a ficha C com sinais de + e − | mostra 13 casas que não servem ali; não diz o que o ponto muda | só atributos e "o que muda", com antes e depois |
| Comprar e vender | igual ao inventário | aprovado | manter; só não compara com o que está vestido |
| Achar quem vende, quanto custa, o que já li, que bicho é | Fragmentos (J), Bestiário (N), gente e preços no fim de Fragmentos | três lugares, telas vazias e muito texto | um caderno com quatro páginas: o que li, gente, bichos, preços |
| Conversar | respostas longe da fala, no meio da tela | o olho vai e volta; a primeira opção some quando em foco | fala e respostas juntas embaixo, com número |
| Mudar som e imagem jogando | a pausa só tem "Controles", com os ajustes numa aba de dentro | quem procura som não acha | "Ajustes" e "Teclas" na pausa |
| Ver comandos do controle | lista só de teclado e mouse | o jogo lê o controle, a tela não diz | coluna do controle em Teclas; a legenda do pé troca conforme o aparelho |

## Tela por tela

| Tela | Nota hoje | Decisão |
|---|---:|---|
| Abertura e menu | 8 | manter |
| Quem fez | 4 | **erro:** diz "Direção, mundo e história: Felipe" e "Construção: Sascha Vykos"; a frase pedida é "Roteiro, Criação e Direção por Felipe Malorgio" |
| Criação: povo e ofício | 8,5 | manter, com as figuras dos modelos de Felipe |
| Criação: rosto | 3 | trocar pelas cabeças dos modelos, com cor de cabelo e barba |
| HUD | 8 | manter: 10 casas, `-` e `=` no minimapa |
| Inventário | 7,5 | juntar com a ficha |
| Personagem (C) | 4 | refazer |
| Loja e forja | 8 | manter; trazer a comparação nova |
| Mapa | 8 | manter; as teclas do pé com o desenho das outras telas |
| Fragmentos e Bestiário | 4 | juntar no caderno |
| Receitas | 4 | refazer |
| Baú | 2 | refazer |
| Fogueira | 6 | refazer com a lista comum |
| Fogueira azul | 5 | refazer |
| Conversa | 5 | refazer a posição das respostas |
| Livro | 7 | manter; "Virar a folha" e "Fechar" com tecla ao lado |
| Pausa | 6 | pôr Ajustes e Teclas |
| Morte e loading | 8 | manter |

## Uma tela ou duas para I e C

Recomendação: **uma tela** (protótipos 1, 2 e 3). Corpo à esquerda, mochila no meio, ficha à direita. I abre no item, C abre na pessoa; muda só o painel da direita. Antes de auditar eu recomendava duas; mudei porque equipar e comparar é a tarefa mais repetida e pede os dois lados à vista. A versão em duas telas (4 e 5) fica para comparar: respira mais, mas mantém o vai e volta.

## Regras que valem em todas

- Lista, casa, ficha, botão, aba e legenda do pé são sempre os mesmos.
- Enter faz o principal, Esc volta um passo, Q e E trocam de aba, Delete joga fora com pergunta.
- Vermelho só para o que piora, verde só para o que melhora, dourado para o que está escolhido.
- Nenhuma tela esconde uma função atrás de arrastar ou de clique direito: tudo tem botão e tecla.

## Muda regra, e precisa do sim de Felipe

- O que está no corpo deixa de ocupar espaço na mochila.
- O baú passa a guardar item por item, inclusive uma arma só.

## Ainda sem prova

- Controle físico: não testado.
- Tempo de abertura e quadros por segundo das telas novas: só depois de programadas.
- Comandos, morte e loading avaliados pelas fotos de 31/12.
- Números dos protótipos são exemplo.
