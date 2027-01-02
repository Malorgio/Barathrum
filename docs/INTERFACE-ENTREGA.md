# Interface nova: entrega

01/01/2027, branch `interface/redesenho`. Pedido de Felipe: redesenho de toda a interface, com auditoria e protótipos antes. Protótipos aprovados no mesmo dia ("Pode programar"), com I e C numa tela só. A auditoria de onde saíram as notas de antes está em [AUDITORIA-INTERFACE.md](AUDITORIA-INTERFACE.md).

## 1. Telas, antes e depois

A nota de antes é a da auditoria. **A nota de depois é de Felipe**; aqui fica só o que mudou.

| Tela | Antes | O que é agora | Arquivo |
|---|---:|---|---|
| Inventário e personagem | 7,5 e 4 | uma tela: corpo, mochila e ficha; C troca só a ficha | `89zz7-mochila.js` |
| Baú | 2 | dois lados iguais, item por item | `89zzzy3-telas-mundo.js` |
| Ofício | 4 | o que dá para fazer vem primeiro; ingrediente com imagem e quantia | `89zzzy3` |
| Fogueira | 6 | lista simples, com o mundo à vista | `89zzzy3` |
| Fogo azul | 5 | oito atributos e "o que muda", antes e depois | `89zz9-ficha.js` |
| Pausa | 6 | menu fixo à esquerda; Ajustes e Teclas ao lado | `89zzzy4-telas-pausa-caderno.js` |
| Fragmentos e Bestiário | 4 | um caderno: o que li, gente, bichos, preços | `89zzzy4` |
| Conversa | 5 | fala e respostas juntas embaixo, com número | `89zzzy4` |
| Quem fez | 4 | "Roteiro, Criação e Direção por Felipe Malorgio" | `89k-titulo.js`, `game-source.html` |
| HUD | 8 | dez casas, 1 a 0; `-` e `=` são do minimapa | `89zzz33-hud-10-casas.js` |
| Loja | 8 | igual ao inventário, com a mesma comparação | `74-mercado.js` |
| Criação | 8,5; rosto 3 | povo, ofício e rosto com as cabeças dos modelos de Felipe | `89ma-criacao.js` |
| Mapa | 8 | o mesmo mapa, com as abas no alto | `89zzzy4` |
| Abertura, morte, passagem, livro | 7 a 8 | sem mudança | |

## 2. O que saiu, e por quê

- A ficha de 13 casas em sete tamanhos: repetia o que o inventário já dizia.
- As telas separadas de Fragmentos e Bestiário: três lugares para a mesma pergunta.
- "Guardar / retirar gear", que levava todas as armas de uma vez.
- "Controles", que escondia som e imagem dentro da lista de teclas.
- O campo de procurar comando: com quatro abas, a lista inteira cabe na tela.
- O retrato 3D do fogo azul: não ajudava a escolher o ponto.
- A tecla 0 como "guardar a arma": a barra já usava o 0 para a montaria. Guardar fica em `\`.
- "Construção: Sascha Vykos", nos créditos.

## 3. Duas regras que mudaram, com o sim de Felipe

1. O que está no corpo não ocupa espaço na mochila. O peso continua contando.
2. O baú guarda um item por vez, com desgaste e idade da comida. O que já estava no baú antigo passa para o novo na primeira vez que ele abre.

## 4. Sistema de desenho

[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). Casa de item, lista, ficha, botão, aba e legenda do pé são as mesmas em todas as telas. Medidas em 1440×900, com escala única (`--b-escala`).

## 5. Caminhos mais curtos

| Tarefa | Antes | Agora |
|---|---|---|
| Pôr um item no cinto | arrastar, sem aviso | escolher e apertar 6, 7, 8 ou 9 |
| Comparar com o que se veste | I, C e volta | escolher o item |
| Guardar uma arma só no baú | não dava | escolher e Enter |
| Guardar todo o ofício no baú | um botão por linha | R |
| Mudar o volume | pausa, Controles, rolar até o fim | pausa, Ajustes |
| Ver um bicho depois de ler um fragmento | fechar, N | seta para o lado |
| Da mochila ao mapa | fechar, M | E, E, E ou M |
| Preparar comida no fogo | levantar, X | "Cozinhar e preparar", na própria fogueira |

## 6. O que falta

- **Sistema Carmesim (02/01/2027, visual aprovado por Felipe):** está no branch `teste/interface-sistema`. Telas, teclado e cliques simulados passaram na nuvem sem erro. No Mac de Felipe, na bateria, 1440 × 900, Lagoa da Revelação, parado: 30 quadros por segundo com e sem ele (o jogo trava em 30, então a folga não aparece). As brasas do botão principal somem com "reduzir movimento" ligado, de propósito. Falta medir em luta, corrida e cidade, e juntar à versão do jogo.

- FPS com as telas abertas, medido no M1 na tomada, com o jogo de Felipe fechado.
- Passar todas as telas com um controle de verdade. A navegação foi provada só por teclado e clique.
- "Vozes" não virou ajuste: no jogo elas não têm canal próprio de som. Está em "Passos e golpes".
- A cabeça escolhida ainda não aparece no corpo durante o jogo: espera o esqueleto novo (`teste/esqueleto`).
- **Nada disto vai à `main` sem ordem de Felipe.**
