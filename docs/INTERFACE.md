# Interface: diagnóstico, proposta e custo

**Este arquivo é história.** O que vale desde 01/01/2027 está em [INTERFACE-ENTREGA.md](INTERFACE-ENTREGA.md), com a auditoria em [AUDITORIA-INTERFACE.md](AUDITORIA-INTERFACE.md) e as medidas em [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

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

20/12/2026. Estudei as 113 miniaturas da galeria (Game UI Database, 455), lado a lado, por categoria, e fotografei 18 telas do jogo. Hoje: `previas/arquivo/28-interface-hoje-completa.jpg`. Proposta: `previas/arquivo/29-hud-contido.jpg`. No jogo: `previas/arquivo/30-hud-no-jogo.jpg` e `previas/arquivo/33-paineis-no-jogo.jpg`.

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
| Receitas e baú | mesma moldura; conferidas em 21/12 (`previas/85-tela-receitas.jpg`, `previas/86-tela-bau.jpg`) |
| Criação, classe, mochila, mapa, diálogo e ícones | 0% nesta segunda rodada |

## Comandos Skyrim + souls (junto à HUD souls do Felipe)

A HUD que fica é a do Felipe (`89i-interface-souls.js`). Da outra sessão entraram só os comandos (`70-comandos.js`):

- **Shift:** um toque é esquiva, segurar corre.
- **Mouse:** clique esquerdo ataca, direito bloqueia, clique do meio ou Q trava a mira.
- **Cruz nas setas:** → arma, ← escudo, ↓ próximo do cinto, ↑ tocha.
- **Outras teclas:** R usa, F alterna primeira pessoa, Tab ficha, J diário.

A legenda da HUD lê as teclas configuradas (`V8.tecla`), então muda se o jogador trocar a tecla. As teclas 1-4 do cinto continuam.

## HUD única, limpa (em prévia: previas/73 a 75)

Substitui a HUD souls anterior e a antiga `#v8hud`, que se sobrepunham ("molhado" saía duas vezes, um deles por cima do losango do cinto; as letras das teclas montavam nas bordas; os ícones eram emoji). Arquivo: `src/v8/89j-hud.js`.

Cada informação fica num lugar só:

| Lugar | O quê |
|---|---|
| Topo esquerdo | Como no Demon's Souls remake: medalhão de ferro e, ao lado, barras finas emolduradas — vida em vermelho, tocha (só acesa) em âmbar no lugar do azul da magia, fôlego em verde. Rastro do golpe; recolhem fora de luta com tudo cheio. Estados em pictograma embaixo. |
| Topo direito | Almas com o ícone e o número, sem caixa, como em DeS; cobres embaixo. O objetivo aparece sob elas quando muda e some. |
| Baixo esquerdo | A cruz de losangos de DeS: quatro losangos que dividem as arestas — munição ou tocha em cima, escudo à esquerda, arma à direita, cinto embaixo, com a quantidade dentro. Aresta vermelha de fora: durabilidade da arma (direita) e o escudo (esquerda). Losango pequeno com o próximo item do cinto; nome do item embaixo. |
| Centro baixo | Aviso de interação, com a tecla em destaque. |
| Acima da borda | Barra do chefe, com o nome. |

Sem bússola: DeS não tem. Material do design system Carmesim (github.com/Malorgio/Carmesim/interface): molduras de aço forjado com volume (gradiente de luz do alto à esquerda, desgaste por ruído, cravos de bronze nas pontas, poços de obsidiana afundados), barras em trilho de aço com cravo de bronze, carmesim só na vida e na aresta da arma, medalhão com o rubi do Carmesim. Sem letras de tecla nos losangos. Ícones 3D dos itens renderizados a 256 px com luz de contorno. Some com a morte, os diálogos e as telas cheias.

## Tela de título à moda de Demon's Souls (prévia: previas/77)

Substitui o "BARATHRUM" em letras soltas sobre preto e vermelho. Arquivo: `src/v8/89k-titulo.js`.

- O mundo ao fundo quase apagado e sem cor, com névoa lenta passando por cima.
- O nome é o protagonista: grande, forjado em aço polido (faixas de reflexo, contorno escuro, sombra funda) e um lampejo que corre pelo metal a cada poucos segundos.
- Sem lema. Embaixo do nome, só o fio de bronze e aço com o selo carmesim.
- Menu centrado, pequeno, em versaletes; o item escolhido acende com uma faixa de luz quente. Os painéis (Como jogar, Configurações) ganham moldura de aço.
