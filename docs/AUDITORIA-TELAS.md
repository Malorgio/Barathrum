# Auditoria das telas, fase 1: inventário e fichas

22/12/2026. Base: branch `ambiente/edificios`, commit f7eb23f, antes da troca de nomes. Nada foi corrigido: esta fase só levanta e propõe.

As fotos são do jogo rodando, em 1920×1080 e 2880×1800, em `previas/auditoria-telas/`. A página `previas/auditoria-telas/index.html` mostra ficha e foto lado a lado.

**Achados:** 6 críticos, 12 altos, 17 médios, 9 baixos, em 35 telas e 9 pontos gerais.

Severidade: crítica quebra a identidade ou vaza sobre o jogo; alta é elemento desatualizado visível; média é tratamento inconsistente; baixa é resíduo fora do jogo ou detalhe.

## Segunda auditoria (fase 6, 22/12/2026)

As fichas abaixo contam como era antes. Refeitas em foto no jogo de hoje: 01, 02, 04, 05, 10, 16, 17, 18, 20 a 22, 24 a 30 e a entrada no jogo. Os defeitos anotados nelas não aparecem mais. O logo metálico fica, por ser pedido seu.

| Achado novo | Situação |
|---|---|
| Mapa do vale: nomes por cima do castelo, da água e da seta do jogador; "bosque morto" escrito duas vezes | corrigido |
| Caminhos: as colunas fora do foco quase não se liam | corrigido |
| Fogueira: "0 almas" solto longe de "Reparar" quando nada está gasto | corrigido: diz que nada está gasto |
| Entrada no jogo: HUD vazia e aviso de roupa por cima da foto que some | corrigido |
| Receita de conserto ainda fala em "preço de anão" | sai na recriação total |

Não refeitas nesta rodada: 03, 06, 07, 08, 09, 11 a 15, 19, 23, 31 (viagem entre cidades) e 32 a 35. As de criação, origem, bestiário, morte e devolução foram fotografadas na fase 4, no mesmo dia. Só o tamanho 1920×1080 foi visto.

### Fase 7 (23/12/2026)

Branch `interface/telas-fase7`, fotos em `previas/telas-fase7/`. Fotografadas no jogo: 03, 06, 07, 08, 09, 11 a 15, 19, 23, 31 (só a entrada na cripta), 34 e 35, em 1920×1080. A luta foi com o Guardião da Cripta, com golpes e morte dados por comando.

| Achado | Situação |
|---|---|
| Logos aprovados por Felipe em 23/12 | no lugar: ferro no carregamento, brasa no título; o branco não aparece em tela nenhuma |
| Brasa do logo animada na cor da cena, sobre o logo branco vetorizado (pedido de 23/12) | ajustada três vezes a pedido dele: entra em ferro, na luz e na cor do lago; a brasa desperta depois, com fogo baixo, fagulhas e fumaça. `previas/telas-fase7/logo-brasa.mp4`; aprovada por Felipe em 23/12 |
| Afogamento: "O peito pede ar" escrito em cima da tecla "puxar" | corrigido: sobe |
| Afogamento: "Lugar conhecido: a lagoa" aparecia no preto | corrigido: cala até o fim da abertura |
| Dica do começo sobre faixa escura | corrigido: só texto |
| Luta de chefe: a fala dele no meio da tela, com o nome repetido | corrigido: logo acima da barra, sem o nome |
| "Ponto de skill" | corrigido: "Ponto de habilidade" |

O que a fase 7 deixou em aberto foi visto na fase 8, menos o controle de verdade.

### Fase 8 (23/12/2026)

Branch `interface/telas-fase8`, fotos em 2880×1800 em `previas/telas-fase8/` (resumo: `00-resumo.jpg`). Fotografadas no jogo: criação, origem, abertura, HUD, diálogo, mochila, três mapas, personagem, Caminhos, diário, bestiário, receitas, mercado, baú, item, pausa, ajustes, fogueira, devolução, morte, acordar e a passagem para cinco cidades e para a província. Todas se leem.

| Achado | Situação |
|---|---|
| A tela "De volta" existia e nada no jogo a chamava | corrigido em `89ze-devolvido.js`: a 870 m da costa vem o aviso; oito segundos além dos 900 m e a névoa devolve à fogueira, sem as almas. Testado nadando a partir de 890 m, duas vezes. Não vale com o `god` ou o `fly` ligados |
| Bestiário: ogros, Rei Afogado e dragão cortados na gravura | corrigido: a gravura se ajusta ao corpo; traço de 640 px no lugar de 256 |
| Passagem para "A província" mostrava a catedral de Aldermere | corrigido: o píer do lago, quadro do vídeo da abertura |
| Chegada a Salmoura anunciava "O Vale de Barathrum" | corrigido: longe do vale vale o nome da cidade, e a passagem não o repete |
| HUD: a quantidade aparecia duas vezes, uma por cima do ícone | corrigido: só ao lado do nome |
| "Pegar comida perdido na morte" | corrigido: "Pegar o que deixou ao morrer: comida" |

**Ajustes pedidos por Felipe em 23/12:**

- **Passagem:** no lugar da alcunha, um parágrafo de história. São quatro por lugar (cinco cidades, Aldermere e a província, 28 textos) em `89zf-historia.js`, sorteados sem repetir antes de acabar. Texto ainda não lido segura a tela pelo tempo da leitura; "seguir" passa antes. Letra menor a pedido dele. Interior e cripta continuam com a dica.
- **Morte:** faixa escura atrás da letra e vermelho mais claro.
- **Devolução:** a névoa clareia a tela por oito segundos enquanto a pessoa insiste, e se desfaz se ela volta. "De volta / eles te devolveram" saiu; agora "O mar não te quis / você acorda onde a fogueira ainda arde", sobre o lago.
- **Nado no mar:** a cabeça ficava 16 cm abaixo da onda; corrigido em `84f-costa.js`.

Observado, sem mexer: o aviso de água gelada apareceu uma vez numa encosta da província e não se repetiu.

Falta: controle de verdade (depende de Felipe) e o desempenho com o Mac na tomada.

### Desempenho

Medido na praça, às 11 h, imagem em 1600×900, com o Mac na bateria entre 20% e 13%: os números absolutos valem pouco.

- A lógica do jogo custa 1 a 2 ms por quadro. O desenho custa de 10 a 21 ms de processador e o resto é a placa. Resolução pela metade ajuda pouco: o peso está na quantidade de triângulos e na sombra.
- **Feito (`src/v8/89zd-leve.js`):** 50 malhas do tamanho da vila viraram 253 pedaços que a câmera pode ignorar, e a posição de quem está parado não é mais recalculada. Triângulos por quadro: de 2,42 para 1,86 milhões, em média de quatro direções. Alternando os dois modos na mesma partida, o quadro caiu de 33,2 para 31,4 ms. A imagem é a mesma. `?inteiro` na página volta ao modo antigo, para comparar.
- **Falta para os 30 firmes:** corpos dos moradores (330 mil triângulos com a sombra), serra ao longe (113 mil), troncos (159 mil com a sombra) e a sombra em si. Pedem versões leves ao longe, com prévia.

## Decisões que são suas

1. **Logo.** Decidido em 23/12/2026: valem os dois que Felipe mandou, o branco e o de brasa (`assets/telas/logo/`).
2. **Losango do HUD.** A ordem muda para arma em cima, escudo à esquerda, munição à direita e item embaixo. A tocha, que hoje fica em cima, passa para o espaço de item?

## Ordem proposta

1. Carregamento, título e passagem entre lugares (01 a 05, 31).
2. HUD e fila única de mensagens (09 a 16).
3. Menus e telas do sistema (06, 07, 17 a 30, 33 a 35).
4. Limpeza do que é velho, com registro.

## Pontos gerais

| Ponto | Severidade | O que é |
|---|---|---|
| Ícone antigo no app instalado | alta | `/Applications/Barathrum.app` traz `app/icon.png` com o sino chapado e o letreiro antigo. O ícone que o Mac mostra (`electron.icns`) é o aprovado. O `icon.png` já não existe no repositório: some na próxima vez que o app for montado do zero. |
| Quatro HUDs antigos no código | resolvido em 22/12 | `78-hud.js`, `82-tela.js`, `89i` e o HUD da base continuam sendo criados e atualizados, escondidos por estilo. Custam trabalho por quadro e podem voltar a aparecer. |
| Sem fila de mensagens | crítica | Lugar, aviso, dica, fala e objetivo têm cada um o seu relógio e nenhum espera o outro. |
| Conta de dados na tela durante a luta | crítica | Cada golpe escreve a regra no centro: "Guardião da Cripta errou — 1+6=7 vs CA 12 — errou feio". Foto 16b. Cobre a luta e quebra a imersão; proposta: sai da tela e fica só no console de teste. |
| Som de interface sintético | média | O som de página do mapa pede uma gravação ("pagina") que não existe na pasta de sons: hoje fica mudo. Outros toques ainda são gerados por código. |
| Voz de leitura do sistema | média | A narração antiga usa a voz do computador (`narrSpeak`). Decidir se sai junto com os sons sintéticos. |
| Interfaces diferentes em outras branches | média | `v8/corpo-luz-territorio` tem outra versão de Comandos, da tela e da base; `botanica/efeitos` e `botanica/veneno` têm outra mochila. Juntar sem olhar traz tela velha de volta. |
| Estudos e prévias superados | resolvido em 22/12 (`previas/arquivo/LEIA.md`) | `docs/estudos/` (hud, hud-contido, mapa, menu, mochila) e as prévias 04 a 09, 11, 18, 28 a 30, 33 e 73 a 77. Proposta: mover para `previas/arquivo/` com uma lista, sem apagar. |
| Documentos com regras vencidas | baixa | `docs/INTERFACE.md` e `docs/AUDITORIA-INTERFACE.md` ainda descrevem versões passadas do HUD. |

## Fichas

### 01. Tela que aparece enquanto o jogo carrega — crítica

- **Onde vive:** `game-source.html` (`#title`, menu e estilos de base) — em todas as versões, também no app instalado
- **Estado:** desatualizada
- **Defeitos:**
  - É o título antigo inteiro: preto e vermelho, letras espaçadas, a frase "eles não nos prendem. eles nos devolvem." que você mandou tirar.
  - O menu parece pronto, mas não responde até o jogo terminar de carregar. Neste Mac levou de 25 a 99 s, conforme o que mais estava rodando.
  - O "ALMAS" do HUD velho e a linha de teclas antigas vazam embaixo.
- **Proposta:** Uma cena só com o título: foto real do vale, filtrada, ocupando a tela; a chama da lamparina no terço de baixo, acendendo conforme carrega, sem barra e sem número; nenhum item de menu até responder. Quando o jogo fica pronto, a mesma imagem vira a cena viva.
- **Preservar:** nada: esta tela sai inteira
- **Custo e risco:** Baixo. É página estática antes do jogo; risco pequeno.
- **Prova:** [00-carregando 1920](../previas/auditoria-telas/1920/00-carregando.jpg), [00-carregando 2880](../previas/auditoria-telas/2880/00-carregando.jpg)

### 02. Título — alta

- **Onde vive:** `89k-titulo.js`
- **Estado:** vigente
- **Defeitos:**
  - Logo em Cinzel com degradê metálico e brilho; a regra nova pede Uncial Antiqua sem degradê ou o logo ornamental aprovado.
  - O mundo atrás fica quase preto: não se lê a cena.
- **Proposta:** Mundo vivo visível (vale ao entardecer, chama perto), logo no terço de cima, menu em uma coluna à esquerda embaixo, foco em faixa de luz que some.
- **Preservar:** o logo metálico foi pedido seu ("logo metálico como protagonista"): só muda com a sua ordem
- **Custo e risco:** Médio. A luz da cena custa quadro: medir no M1.
- **Prova:** [01-titulo 1920](../previas/auditoria-telas/1920/01-titulo.jpg), [01-titulo 2880](../previas/auditoria-telas/2880/01-titulo.jpg)

### 03. Como jogar, a partir do título — alta

- **Onde vive:** `89k-titulo.js` + `game-source.html`
- **Estado:** duplicada
- **Defeitos:**
  - Caixa com moldura de aço: painel de aplicativo.
  - O texto passa da altura e o começo fica cortado.
  - Repete o que a tela Comandos já faz.
- **Proposta:** Some como tela própria e passa a abrir a mesma tela Comandos.
- **Preservar:** —
- **Custo e risco:** Baixo.
- **Prova:** [02-como-jogar 1920](../previas/auditoria-telas/1920/02-como-jogar.jpg), [02-como-jogar 2880](../previas/auditoria-telas/2880/02-como-jogar.jpg)

### 04. Configurações, a partir do título — média

- **Onde vive:** `89k-titulo.js` + `89m-telas.js`
- **Estado:** duplicada
- **Defeitos:**
  - Mesma lista da pausa, com moldura diferente.
  - Foco em bloco carmim sólido.
- **Proposta:** A mesma tela da pausa, sobre a cena do título.
- **Preservar:** a lista e as opções
- **Custo e risco:** Baixo.
- **Prova:** [03-config-titulo 1920](../previas/auditoria-telas/1920/03-config-titulo.jpg), [03-config-titulo 2880](../previas/auditoria-telas/2880/03-config-titulo.jpg)

### 05. Quem fez — alta

- **Onde vive:** `game-source.html` (texto) + `89k-titulo.js`
- **Estado:** desatualizada
- **Defeitos:**
  - O texto encosta no botão Voltar.
  - Diz "Som sintetizado ao vivo", o que contraria a ordem de só usar som gravado.
  - Não lista os autores CC BY que `docs/CREDITOS.md` já registra.
- **Proposta:** Rolagem lenta de créditos sobre a cena, em duas colunas (obra e autor), com as licenças completas.
- **Preservar:** —
- **Custo e risco:** Baixo. Tem peso legal: CC BY exige o crédito visível.
- **Prova:** [04-creditos 1920](../previas/auditoria-telas/1920/04-creditos.jpg), [04-creditos 2880](../previas/auditoria-telas/2880/04-creditos.jpg)

### 06. Criação de personagem — alta

- **Onde vive:** `89ma-criacao.js` — só nesta linha de branches, não está na main nem no app instalado
- **Estado:** vigente
- **Defeitos:**
  - Grade de botões retangulares e amostras de cor: linguagem de aplicativo.
  - Letra miúda e grande área morta.
  - Foco em faixa vermelha sólida.
- **Proposta:** Personagem inteiro à direita, 60% da largura, iluminado pela lamparina; à esquerda, uma lista só de atributos com valor entre setas finas; cor escolhida em pedras talhadas pequenas, sem moldura.
- **Preservar:** as opções e o personagem ao vivo
- **Custo e risco:** Médio.
- **Prova:** [05-criacao 1920](../previas/auditoria-telas/1920/05-criacao.jpg), [05-criacao 2880](../previas/auditoria-telas/2880/05-criacao.jpg)

### 07. Escolha de origem — média

- **Onde vive:** `89ma-criacao.js`
- **Estado:** vigente
- **Defeitos:**
  - Cartão com moldura.
  - Atributos em número.
- **Proposta:** Nome grande, uma frase e o equipamento no corpo do personagem; atributos em barras finas.
- **Preservar:** textos das origens
- **Custo e risco:** Baixo.
- **Prova:** [06-classe 1920](../previas/auditoria-telas/1920/06-classe.jpg), [06-classe 2880](../previas/auditoria-telas/2880/06-classe.jpg)

### 08. Abertura (afogamento) — baixa

- **Onde vive:** `80-abertura.js`
- **Estado:** vigente
- **Defeitos:**
  - As duas fotos caíram no trecho preto da cena; o resto da abertura não foi auditado aqui.
- **Proposta:** Fotografar por tempo de cena antes de propor qualquer coisa.
- **Preservar:** a abertura já aprovada
- **Custo e risco:** —
- **Prova:** [07-abertura 1920](../previas/auditoria-telas/1920/07-abertura.jpg), [07-abertura 2880](../previas/auditoria-telas/2880/07-abertura.jpg), [07b-abertura 1920](../previas/auditoria-telas/1920/07b-abertura.jpg), [07b-abertura 2880](../previas/auditoria-telas/2880/07b-abertura.jpg)

### 09. HUD em paz — alta

- **Onde vive:** `89j-hud.js`; por baixo ainda existem `78-hud`, `82-tela` (globo), `89i` (#soulsHud) e o HUD da base
- **Estado:** vigente, com quatro HUDs antigos escondidos
- **Defeitos:**
  - Losango na ordem trocada: hoje tocha ou munição em cima, escudo à esquerda, arma à direita, item embaixo. A regra é arma em cima, escudo à esquerda, munição à direita, item embaixo.
  - Falta a barra de durabilidade de cada espaço.
  - Letras de atalho dentro dos espaços.
  - Almas embaixo à direita, com "24 cobres" ao lado; a regra é almas em cima à direita, sem caixa.
  - Margem de 1,7% da largura em 1920; a regra é cerca de 3%.
  - Medidas fixas em pixel, não em proporção da tela.
  - O objetivo fica escrito o tempo todo.
  - Os HUDs antigos continuam no código, só escondidos por estilo.
- **Proposta:** Barras de 0,6% da altura a 3% da margem; losango com quatro espaços de 5,2% da altura; barra de durabilidade de 0,2% sob cada um, de bronze a âmbar e carmim; almas em cima à direita; cobres só no mercado e na mochila; objetivo aparece 5 s quando muda e some.
- **Preservar:** o tamanho contido e o centro livre, que você pediu; as barras finas já estão na altura certa
- **Custo e risco:** Médio. Mexe em algo que se vê o tempo todo; vai em prévia antes.
- **Prova:** [10-hud-paz 1920](../previas/auditoria-telas/1920/10-hud-paz.jpg), [10-hud-paz 2880](../previas/auditoria-telas/2880/10-hud-paz.jpg)

### 10. HUD ferido, com estados — média

- **Onde vive:** `89j-hud.js`
- **Estado:** vigente
- **Defeitos:**
  - Cada estado traz a palavra escrita: cinco palavras em linha.
  - O ícone de munição aparece como quadrado vazio quando troca para o arco.
- **Proposta:** Só o ícone, sob as barras; a palavra aparece 2 s quando o estado começa.
- **Preservar:** a posição, que já está certa
- **Custo e risco:** Baixo.
- **Prova:** [11-hud-ferido-estados 1920](../previas/auditoria-telas/1920/11-hud-ferido-estados.jpg), [11-hud-ferido-estados 2880](../previas/auditoria-telas/2880/11-hud-ferido-estados.jpg)

### 11. Aviso de interação — baixa

- **Onde vive:** `game-source.html` (#prompt) + `83-contido.js`
- **Estado:** vigente
- **Defeitos:**
  - Faixa escura larga atrás do texto.
- **Proposta:** Texto baixo no centro só com sombra e filete fino.
- **Preservar:** a posição
- **Custo e risco:** Baixo.
- **Prova:** [12-aviso-interacao 1920](../previas/auditoria-telas/1920/12-aviso-interacao.jpg), [12-aviso-interacao 2880](../previas/auditoria-telas/2880/12-aviso-interacao.jpg)

### 12. Item recebido — média

- **Onde vive:** `game-source.html` (flashPrompt)
- **Estado:** vigente
- **Defeitos:**
  - Usa o mesmo lugar do aviso de interação e o apaga.
- **Proposta:** Entra na fila única; ícone e nome à direita, no meio da altura, por 3 s.
- **Preservar:** o texto
- **Custo e risco:** Baixo.
- **Prova:** [13-item-recebido 1920](../previas/auditoria-telas/1920/13-item-recebido.jpg), [13-item-recebido 2880](../previas/auditoria-telas/2880/13-item-recebido.jpg)

### 13. Nome do lugar — crítica

- **Onde vive:** `game-source.html` (showLocation)
- **Estado:** vigente; nome trocado nesta entrega
- **Defeitos:**
  - Aparece ao mesmo tempo que aviso, fala e objetivo: quatro textos na tela na foto.
  - No começo do jogo cai em cima da faixa do tutorial.
  - Mostrava "A Vila".
- **Proposta:** Fila única: o nome do lugar espera a fala terminar; flutua no terço de cima e some em 4 s.
- **Preservar:** a letra e a posição
- **Custo e risco:** Médio: a fila toca em todo aviso do jogo.
- **Prova:** [14-lugar 1920](../previas/auditoria-telas/1920/14-lugar.jpg), [14-lugar 2880](../previas/auditoria-telas/2880/14-lugar.jpg)

### 14. Dica do tutorial — crítica

- **Onde vive:** `game-source.html` (startOnboarding)
- **Estado:** vigente
- **Defeitos:**
  - Faixa em cima no centro, com "PULAR ▸", na mesma área do nome do lugar.
  - Teclas em botões retangulares.
- **Proposta:** Uma linha baixa no centro, no lugar do aviso, pela fila; pula sozinha quando o jogador faz o gesto.
- **Preservar:** os textos
- **Custo e risco:** Baixo, junto com a fila.
- **Prova:** [15-dica 1920](../previas/auditoria-telas/1920/15-dica.jpg), [15-dica 2880](../previas/auditoria-telas/2880/15-dica.jpg)

### 15. Barra do chefe — alta

- **Onde vive:** `game-source.html` (showBossBar), `83-contido.js` e `89j-hud.js`
- **Estado:** vigente, com dois estilos disputando
- **Defeitos:**
  - Moldura de aço de 14 px: grossa. A regra é barra fina.
  - Dois arquivos definem o mesmo elemento.
  - As capitais do nome são grandes demais para o papel que têm.
- **Proposta:** Barra de 0,6% da altura e 40% da largura, baixa no centro, nome pequeno em cima à esquerda.
- **Preservar:** a posição
- **Custo e risco:** Baixo.
- **Prova:** [16b-chefe-barra 1920](../previas/auditoria-telas/1920/16b-chefe-barra.jpg), [16b-chefe-barra 2880](../previas/auditoria-telas/2880/16b-chefe-barra.jpg)

### 16. Diálogo — baixa

- **Onde vive:** `game-source.html` (showDialogue) + `83-contido.js`
- **Estado:** vigente
- **Defeitos:**
  - Opções numeradas e uma etiqueta "[…]" ao lado.
- **Proposta:** Opções em lista simples, com faixa de luz no foco.
- **Preservar:** legenda sem caixa nem retrato, que já segue a regra
- **Custo e risco:** Baixo.
- **Prova:** [17-dialogo 1920](../previas/auditoria-telas/1920/17-dialogo.jpg), [17-dialogo 2880](../previas/auditoria-telas/2880/17-dialogo.jpg)

### 17. Mochila — média

- **Onde vive:** `72-inventario.js`, `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Letras muito pequenas para a tela.
  - Metade da tela fica vazia.
- **Proposta:** Personagem à esquerda, lista no centro, item grande à direita; letra mínima de 1,9% da altura.
- **Preservar:** os ícones 3D e o personagem ao vivo
- **Custo e risco:** Médio. Você já devolveu a mochila uma vez: prévia antes.
- **Prova:** [18-mochila 1920](../previas/auditoria-telas/1920/18-mochila.jpg), [18-mochila 2880](../previas/auditoria-telas/2880/18-mochila.jpg)

### 18. Mapa da vila e do vale — alta

- **Onde vive:** `game-source.html` (drawMap)
- **Estado:** desatualizada
- **Defeitos:**
  - Pergaminho velho com retângulos tracejados, outro desenho que o mapa da província.
  - Nomes por cima uns dos outros (poço e praça do mercado).
  - Dizia "A Vila dos Sinos" e "A Catedral Sitiada".
- **Proposta:** Os dois níveis redesenhados na mesma gravura do mapa da província, com a marca do jogador.
- **Preservar:** a navegação entre níveis
- **Custo e risco:** Médio. Depende das cidades prontas.
- **Prova:** [19-mapa 1920](../previas/auditoria-telas/1920/19-mapa.jpg), [19-mapa 2880](../previas/auditoria-telas/2880/19-mapa.jpg), [19b-mapa-nivel 1920](../previas/auditoria-telas/1920/19b-mapa-nivel.jpg), [19b-mapa-nivel 2880](../previas/auditoria-telas/2880/19b-mapa-nivel.jpg)

### 19. Mapa da província — baixa

- **Onde vive:** `89n-mapa.js`
- **Estado:** aprovada; só os nomes mudaram e Hrafnvik entrou
- **Defeitos:**
  - Trazia a vila com o nome Barathrum, Sete Selos e as alcunhas velhas.
  - Ukhumar ainda é desenhada com rostos, e a cidade agora é a do Zigurate.
- **Proposta:** Nomes novos e Hrafnvik já entraram. Falta só trocar o desenho de Ukhumar por um zigurate, se você mandar.
- **Preservar:** todo o resto do desenho e a marca "você está aqui"
- **Custo e risco:** Baixo.
- **Prova:** [19c-mapa-nivel 1920](../previas/auditoria-telas/1920/19c-mapa-nivel.jpg), [19c-mapa-nivel 2880](../previas/auditoria-telas/2880/19c-mapa-nivel.jpg)

### 20. Personagem — média

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Coluna de números de atributo sem hierarquia.
- **Proposta:** Três grupos com título em capitais espaçadas; barras finas onde couber.
- **Preservar:** o conteúdo
- **Custo e risco:** Baixo.
- **Prova:** [20-personagem 1920](../previas/auditoria-telas/1920/20-personagem.jpg), [20-personagem 2880](../previas/auditoria-telas/2880/20-personagem.jpg)

### 21. Caminhos (habilidades) — média

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Cinco colunas de texto miúdo, sem desenho.
- **Proposta:** Uma coluna por vez, com o caminho desenhado; vizinhas apagadas.
- **Preservar:** as habilidades
- **Custo e risco:** Médio.
- **Prova:** [21-caminhos 1920](../previas/auditoria-telas/1920/21-caminhos.jpg), [21-caminhos 2880](../previas/auditoria-telas/2880/21-caminhos.jpg)

### 22. Diário — baixa

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Texto encostado no canto, resto vazio.
- **Proposta:** Coluna de leitura no centro, letra maior.
- **Preservar:** os textos
- **Custo e risco:** Baixo.
- **Prova:** [22-diario 1920](../previas/auditoria-telas/1920/22-diario.jpg), [22-diario 2880](../previas/auditoria-telas/2880/22-diario.jpg)

### 23. Bestiário — média

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Foco em bloco carmim.
  - Linhas com traços vazios para o que não se conhece.
- **Proposta:** O desconhecido some da lista; o conhecido mostra a criatura.
- **Preservar:** os textos
- **Custo e risco:** Médio, se a criatura aparecer em 3D.
- **Prova:** [23-bestiario 1920](../previas/auditoria-telas/1920/23-bestiario.jpg), [23-bestiario 2880](../previas/auditoria-telas/2880/23-bestiario.jpg)

### 24. Receitas — alta

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - O bloco do Kit passa da tela e é cortado embaixo.
- **Proposta:** Lista à esquerda e detalhe à direita, com rolagem.
- **Preservar:** as receitas
- **Custo e risco:** Baixo.
- **Prova:** [24-receitas 1920](../previas/auditoria-telas/1920/24-receitas.jpg), [24-receitas 2880](../previas/auditoria-telas/2880/24-receitas.jpg)

### 25. Mercado — média

- **Onde vive:** `74-mercado.js`
- **Estado:** vigente
- **Defeitos:**
  - Botões com borda para comprar e vender.
  - Tabela densa.
- **Proposta:** Lista com foco em faixa de luz; comprar e vender como duas abas de texto.
- **Preservar:** preços, encomendas e ícones
- **Custo e risco:** Baixo.
- **Prova:** [25-mercado 1920](../previas/auditoria-telas/1920/25-mercado.jpg), [25-mercado 2880](../previas/auditoria-telas/2880/25-mercado.jpg)

### 26. Baú — média

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - A lista é cortada embaixo.
- **Proposta:** Mesma tela da mochila, com dois lados.
- **Preservar:** —
- **Custo e risco:** Baixo.
- **Prova:** [26-bau 1920](../previas/auditoria-telas/1920/26-bau.jpg), [26-bau 2880](../previas/auditoria-telas/2880/26-bau.jpg)

### 27. Pausa — média

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Foco em bloco carmim com seta.
- **Proposta:** Mesma composição, foco em faixa de luz que some nas pontas.
- **Preservar:** a composição e o jogo visível atrás
- **Custo e risco:** Baixo.
- **Prova:** [27-pausa 1920](../previas/auditoria-telas/1920/27-pausa.jpg), [27-pausa 2880](../previas/auditoria-telas/2880/27-pausa.jpg)

### 28. Comandos — alta

- **Onde vive:** `70-comandos.js`
- **Estado:** vigente; versão diferente no app instalado e em `v8/corpo-luz-territorio`
- **Defeitos:**
  - Fundo preto quase opaco: você proibiu painel preto gigante.
  - Fileiras de botões retangulares de tecla e tarjas pretas de cabeçalho.
- **Proposta:** Vidro escuro sobre o jogo, tecla em texto claro, cabeçalho em capitais com filete.
- **Preservar:** trocar teclas pelo menu
- **Custo e risco:** Baixo.
- **Prova:** [28-comandos 1920](../previas/auditoria-telas/1920/28-comandos.jpg), [28-comandos 2880](../previas/auditoria-telas/2880/28-comandos.jpg)

### 29. Configurações — alta

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Fundo de pedra preto opaco em toda a tela.
  - Tarjas pretas em cada seção.
  - Foco em bloco carmim.
  - Opção sim ou não em barra deslizante.
- **Proposta:** Vidro escuro sobre o jogo; sim e não em palavra; faixa de luz.
- **Preservar:** as opções e as explicações curtas
- **Custo e risco:** Baixo.
- **Prova:** [29-configuracoes 1920](../previas/auditoria-telas/1920/29-configuracoes.jpg), [29-configuracoes 2880](../previas/auditoria-telas/2880/29-configuracoes.jpg)

### 30. Fogueira — média

- **Onde vive:** `89m-telas.js` + cena de descanso
- **Estado:** vigente
- **Defeitos:**
  - O menu pula de lugar entre as páginas.
  - Custos desalinhados.
  - Botões de mais e menos.
- **Proposta:** Posição fixa, embaixo à esquerda; custo em coluna alinhada à direita; setas finas.
- **Preservar:** a cena de descanso, que você pediu
- **Custo e risco:** Baixo.
- **Prova:** [30-fogueira 1920](../previas/auditoria-telas/1920/30-fogueira.jpg), [30-fogueira 2880](../previas/auditoria-telas/2880/30-fogueira.jpg), [31-fogueira-melhorar 1920](../previas/auditoria-telas/1920/31-fogueira-melhorar.jpg), [31-fogueira-melhorar 2880](../previas/auditoria-telas/2880/31-fogueira-melhorar.jpg)

### 31. Passagem entre lugares — crítica

- **Onde vive:** `game-source.html` (#loading)
- **Estado:** desatualizada
- **Defeitos:**
  - Degradê vermelho e preto com ◆ e barra dourada de aplicativo.
  - Nenhuma imagem do lugar.
  - A frase velha "Eles não nos prendem. Eles nos devolvem." ainda é uma das dicas.
- **Proposta:** Foto real do destino, filtrada; nome do lugar em cima à esquerda; frase embaixo; chama no lugar da barra.
- **Preservar:** as outras frases
- **Custo e risco:** Médio: precisa de uma foto por lugar e pesa no arquivo.
- **Prova:** [32-loading 1920](../previas/auditoria-telas/1920/32-loading.jpg), [32-loading 2880](../previas/auditoria-telas/2880/32-loading.jpg), [32b-pos-loading 1920](../previas/auditoria-telas/1920/32b-pos-loading.jpg), [32b-pos-loading 2880](../previas/auditoria-telas/2880/32b-pos-loading.jpg)

### 32. Console de teste — baixa

- **Onde vive:** `69-console.js`
- **Estado:** ferramenta, não é tela do jogador
- **Defeitos:**
  - Letra de máquina e aparência de programa.
- **Proposta:** Fica como está.
- **Preservar:** tudo
- **Custo e risco:** —
- **Prova:** [33-console 1920](../previas/auditoria-telas/1920/33-console.jpg), [33-console 2880](../previas/auditoria-telas/2880/33-console.jpg)

### 33. Captura (devolvido) — alta

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente
- **Defeitos:**
  - Quase preta.
  - O nome do lugar aparece por cima.
- **Proposta:** Mesma família da morte; a fila cala o resto.
- **Preservar:** a frase
- **Custo e risco:** Baixo.
- **Prova:** [34-captura 1920](../previas/auditoria-telas/1920/34-captura.jpg), [34-captura 2880](../previas/auditoria-telas/2880/34-captura.jpg)

### 34. Morte — média

- **Onde vive:** `83b-nevoa-te-levou.js`
- **Estado:** vigente, refeita a seu pedido
- **Defeitos:**
  - O título não está entre duas linhas.
- **Proposta:** Duas linhas horizontais finas, título grande e subtítulo entre elas, jogo visível atrás.
- **Preservar:** a frase "A névoa te levou"
- **Custo e risco:** Baixo.
- **Prova:** [35-morte 1920](../previas/auditoria-telas/1920/35-morte.jpg), [35-morte 2880](../previas/auditoria-telas/2880/35-morte.jpg)
- **Refeita em 31/12/2026, a pedido de Felipe:** só a frase, em Cinzel e caixa alta, que se junta da fumaça e se desfaz nela; a névoa fecha a vista até o preto. Saíram o aviso do Lume, a história da pena e o botão de acordar. O personagem acorda sozinho em 6,7 s; depois de 1,2 s, qualquer tecla adianta. Som: ventodeserto, ventoNeve, ventoFresta e sussurro, já creditados em [CREDITOS.md](CREDITOS.md).

### 35. Acordar — baixa

- **Onde vive:** `89m-telas.js`
- **Estado:** vigente, refeita a seu pedido
- **Defeitos:**
  - A frase some depressa sobre a cena clara.
- **Proposta:** Um segundo a mais e sombra na letra.
- **Preservar:** a cena
- **Custo e risco:** Baixo.
- **Prova:** [36-acordar 1920](../previas/auditoria-telas/1920/36-acordar.jpg), [36-acordar 2880](../previas/auditoria-telas/2880/36-acordar.jpg)
