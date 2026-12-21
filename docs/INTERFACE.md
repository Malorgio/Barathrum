# Interface: diagnóstico, proposta e custo

Auditoria feita no jogo rodando, janela de 1280 × 765 pontos (2560 × 1530 pixels). Imagens em `previas/04` e `previas/05` (hoje) e `previas/06` a `10` (proposta). As propostas são estudos em HTML (`docs/estudos`), ainda fora do jogo.

## O que está errado hoje

| Tela | Problema | Proposta |
|---|---|---|
| HUD | globo e barras quase somem; palavras de estado flutuam sobre as pessoas; cinto parece caixa de site | globo com sangue em aro de ferro; barra, desenho e palavra juntos; só aparece o que pesa agora |
| Menu principal | lista sem foco; configurações invadem o título | Continuar primeiro, com dia e lugar; foco em brasa |
| Criação | formulário; SPECIAL cortado embaixo | corpo no centro, escolhas à esquerda, efeito embaixo |
| Pausa | contida e boa, mas lista solta | mesma linguagem do menu; diz desde quando não salva |
| Mochila | funciona; nomes estouram a caixa; botões de aplicativo; muito espaço morto | grade, corpo e texto numa página só |
| Personagem | formulário com botões de mais; lista cortada embaixo | entalhes, efeito do próximo ponto, doença e roupa separadas da base |
| Caminhos | cartões ligados por linhas, cara de painel | raiz, sino e pedra desenhados |
| Mapa | retângulos tracejados, losangos e nomes sobrepostos; não mostra a lagoa; outras telas abrem por cima | pergaminho desenhado; boato em traço fraco, lugar visto em traço firme |
| Diário | janela pequena, sem separar assuntos | registro em páginas: missões, pessoas, pacto, canção |
| Bestiário | boa estrutura; nomes são só um traço | silhueta cheia e ponto de interrogação para o não visto |
| Diálogo | cartão cobre a cena; sem rosto, sem memória | câmera aproxima, fala embaixo, rosto livre, teste de Carisma visível |
| Comércio | a melhor tela hoje | troca de material e foco; a ordem fica |
| Fogueira | cinco botões numa lista | cena em volta do fogo, custo e hora visíveis |
| Configurações e comandos | controles de navegador | linhas com foco em brasa e uma frase por opção |

## Regras do conjunto

- Demon's Souls decide os conflitos: fundo quase vazio, linha fina de metal, uma única coisa acesa. Nada dele é copiado.
- Pedra escura por trás, marfim no texto, bronze nas linhas. Brasa só em foco, perigo e ferida.
- Cinzel nos títulos, Alegreya na leitura, Alegreya Sans nos números e teclas. As três já estão dentro do arquivo.
- Uma moldura só: a linha que morre nas pontas e a cunha de ferro. Sem cartão dentro de cartão.
- Mochila, Corpo, Caminhos, Mapa, Diário e Bestiário viram páginas do mesmo livro. Isso também acaba com telas abertas uma sobre a outra.
- Cor nunca informa sozinha: sempre há seta, número ou palavra.

## Custo

- Nenhuma biblioteca ou fonte nova. Usa a textura de pedra que o jogo já carrega.
- HUD só muda o desenho quando o valor muda; o sangue se move por transformação, sem refazer a tela.
- Personagem em 3D só desenha com a página aberta.
- Meta a medir em cada fase: menos de 1 ms por quadro no HUD e nenhuma queda de FPS ao abrir uma página.

## Pendências conhecidas

- Vários objetos 3D são simples demais para a página nova (adaga, martelo, garrafa). A tela os expõe; precisam de modelo melhor.
- O rosto dos moradores de perto limita o diálogo com câmera próxima.
- Controle e toque ainda não foram testados com aparelho real.

# Segunda auditoria: diante de Demon's Souls

20/12/2026. Estudei as 113 miniaturas da galeria (Game UI Database, 455), lado a lado, por categoria, e fotografei 18 telas do jogo. Hoje: `previas/28-interface-hoje-completa.jpg`. Proposta: `previas/29-hud-contido.jpg`. No jogo: `previas/30-hud-no-jogo.jpg` e `previas/33-paineis-no-jogo.jpg`.

## O que a referência faz

- A tela fica quase toda preta ou quase toda mundo. Há uma coisa acesa por vez.
- Uma moldura só, com lista à esquerda e o objeto grande à direita.
- O foco é luz atrás da linha, nunca um botão.
- Barras finíssimas num canto; chefe embaixo, com nome pequeno.
- Morte e vitória: uma linha de texto larga, sem caixa.
- Conversa sobre a cena, com quem fala visível.

## Onde estamos longe

| Tela | Problema visto | Tratamento | Ordem |
|---|---|---|---:|
| Morte | **defeito:** "VOCÊ MORREU" quebra em duas linhas e sai cortado à esquerda | uma linha larga, carmesim, sem caixa | 1 |
| HUD | em paz, globo, arma e frase continuam na tela; com problema, seis linhas de estado | em paz, quase nada; com problema, só o que mais pesa | 1 |
| Chefe e inimigo | barra existe; não consegui fotografá-la em luta | barra fina, rastro do último golpe, uma por vez | 2 |
| Criação | formulário de botões; SPECIAL cortado embaixo | lista à esquerda, corpo no centro | 3 |
| Classe | título sobe para fora da tela; texto miúdo | cinco nomes, um texto só, do escolhido | 3 |
| Personagem | linha com botão de mais; lista cortada embaixo | documento em três colunas | 4 |
| Caminhos | vinte cartões em grade | desenho de raiz e sino | 4 |
| Fogueira | seis botões empilhados, um vermelho | lista curta ao lado do fogo | 5 |
| Diálogo | a caixa cobre quem fala | câmera de lado, fala embaixo | 5 |
| Diário e bestiário | botão de fechar em toda a largura | mesma página, tecla no rodapé | 6 |
| Mapa | retângulos tracejados e nomes sobrepostos | mesma mão da planta da vila | 6 |
| Mochila | boa estrutura; casas vazias pesam mais que os itens | objeto grande à direita, linhas mais apagadas | 4 |
| Loja, pausa, configurações, título | as mais próximas do alvo | ajuste de foco e respiro | 7 |

## Estado

| Fase | Estado |
|---|---:|
| 1. Estudo e auditoria | 100%; a galeria foi vista em miniaturas, não em tamanho cheio |
| 2. Regras visuais | 70%: as de cima continuam valendo |
| 3 e 4. HUD, chefe e morte | 100% no jogo; falta testar com controle e toque |
| Fogueira, diário, caminhos, personagem, bestiário | nova moldura no jogo; teclado testado |
| Receitas e baú | mesma moldura, sem foto de conferência |
| Criação, classe, mochila, mapa, diálogo e ícones | 0% nesta segunda rodada |

## Comandos no esquema Skyrim + souls e HUD no estilo souls (21/12/2026)

**Aprovado pelo Felipe em 21/12/2026.**

Pedido do Felipe: comandos como os do Skyrim, combate de souls, e HUD no estilo do Demon's Souls. A HUD é um desenho próprio nessa linha, não cópia da arte do jogo. Prévias: `previas/70-hud-souls-praca.png` e `previas/71-hud-souls-luta.png`.

### Teclado e mouse (padrão; tudo continua remapeável)

| Ação | Tecla | De onde vem |
|---|---|---|
| Andar | W A S D | Skyrim |
| Correr | segurar Shift | Skyrim |
| Esquivar | toque curto em Shift (menos de 0,21 s), ou Option | botão de rolar dos souls |
| Saltar | Espaço | Skyrim |
| Agachar | Control | Skyrim |
| Ataque leve | clique | souls (R1) |
| Ataque pesado | segurar o clique | ataque forte do Skyrim, R2 dos souls |
| Bloquear; no tempo certo, apara | clique direito | souls (L1) |
| Travar no alvo | clique do meio, ou Q | souls (R3) |
| Ativar, falar, pegar | E | Skyrim |
| Usar o item do cinto | R | Dark Souls no PC |
| Cruz das mãos | ↑ tocha · ← escudo · → arma · ↓ próximo item (ou roda do mouse) | direcional dos souls |
| Primeira ou terceira pessoa | F | Skyrim |
| Personagem | Tab (ou C) | Skyrim |
| Mochila | I (ou B) | Skyrim |
| Mapa | M | Skyrim |
| Diário | J (ou L) | Skyrim |
| Habilidades | K (ou P) | — |
| Bestiário, ajuda, modo da HUD, pausa | N, H, U, Esc | — |

O duplo toque em W A S D para rolar ficou desligado por padrão, porque a esquiva agora é o toque em Shift. Quem já tinha ajuste salvo mantém o dele.

### Controle

O controle segue o padrão souls:

- RB: ataque leve; segurar carrega. RT: ataque pesado.
- LB: bloquear. LT: aparar.
- B: toque curto esquiva, segurar corre.
- A: ativar. X: usar item. Y: saltar.
- R3: travar no alvo. L3: agachar.
- Direcional: ↑ tocha, → arma, ↓ item. ← troca o escudo; segurado por meio segundo, alterna a câmera.

### HUD souls (`src/v8/83c-souls.js`)

- **No alto, à esquerda:** a barra de vida (vermelha) e a de fôlego (verde) crescem com o máximo do personagem. As duas mostram o rastro claro do golpe, que escorre depois de 0,7 s. A vida pulsa abaixo de 25%. Uma barra fina âmbar mostra o combustível da tocha enquanto ela está acesa. As queixas do corpo (frio, fome, molhado…) aparecem logo abaixo.
- **Embaixo, à esquerda:** a cruz das mãos, com os ícones renderizados do próprio inventário. A tecla de cada casa aparece no canto. Ao lado ficam o nome da arma e do escudo, o item do cinto e a tecla de usar. Aparecem também a munição e o desgaste das armas improvisadas.
- **Embaixo, à direita:** as almas num quadro, que brilha quando sobem, com os cobres embaixo.
- **Chefe:** a barra fica longa, embaixo, no centro.
- **Sem bússola**, como nos souls.
- **O estilo anterior** (globo de sangue e bússola) continua em Ajustes > Interface > Estilo > Barathrum.
