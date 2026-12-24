# Introdução: roteiro e quadros

Prévia, fase 1. **Nada disto está no jogo.** Espera o sim de Felipe. Quadros em 2560×1600, a tela do MacBook Air M1, em `imagens/`.

## Segundo a segundo

| Tempo | Imagem | Som | Quadro |
|---|---|---|---|
| 0,0 a 1,2 s | Preto absoluto | Silêncio | `1-preto` |
| 1,2 s | A luz entra rasante pela esquerda, na batida | Primeiro tambor, sozinho, com cauda de vale | `2-luz-entra` |
| 1,2 a 4,2 s | A luz anda pela parede e acha as letras; cinza cai no feixe. O nome não se move | Corda grave entra como pedra arrastada | |
| 4,2 s | Nome completo legível; a brasa acende só nas rachas | Segundo tambor, mais longe; metal distante, uma vez | `3a` ou `3b` |
| 4,2 a 7,0 s | O nome fica | A cauda morre; silêncio | |
| 7,0 a 7,8 s | A luz passa e a parede volta ao preto | Silêncio | |
| 7,8 s | A heráldica surge do escuro, na batida | Tambores em camadas, caixa de pele, corda em repetição curta | `4a` ou `4b` |
| 9,8 / 10,8 / 11,8 s | O brasão parado, só o fogo dele respira | As três notas do tema; um sino grave responde | |
| 13,3 a 14,8 s | A pedra escurece e a névoa do lago aparece por trás | O tambor recua | |
| 14,8 s | O lago, vivo: névoa, água, fogueira, corvo no píer | O tema abre: corda, metal grave, coro baixo; vento do lago por baixo | |
| 16,0 s | O nome Barathrum, em ferro, na metade alta; a brasa acorda devagar | Tambor | |
| 17,5 s | O menu, na metade baixa. Já responde | A música desce para o laço baixo | `5-abertura-e-menu` |
| Depois | Laço de alguns minutos, sem repetir o ponto alto | Tema espaçado, corvo ou sino longe | |
| Escolha | A tela escurece como pedra, em 1,2 s | Tambor final, abafado | |

## Pular

- Na primeira vez, a sequência passa inteira. Depois, qualquer tecla, clique ou botão do controle pula tudo.
- A imagem vai ao lago em 0,5 s. A música não corta: cruza para o trecho do lago com um tambor.
- Se o jogo ainda estiver montando, aparecem o lago e o nome, e o menu entra quando puder responder, como hoje.

## Tempo de abertura

Pela medida de 22/12, com o Mac livre, o menu aparece em 11 a 12 s. O plano é a sequência tocar durante essa montagem:

- **Primeira vez:** menu aos 17,5 s, uns 6 s depois de hoje.
- **Pulando:** nenhum atraso previsto.
- A montagem trava a página por instantes. Por isso o logo e a heráldica devem ir ao jogo como vídeo, igual ao lago. Isso ainda não foi medido.

## O tema

Três notas: **ré, mi bemol, lá grave**. Sobe meio tom e afunda. Ritmo do tambor: longa, curta, longa, e uma pausa maior que as três juntas.

| Forma | Como soa |
|---|---|
| Só tambor (logo) | O ritmo, sem nota |
| Completa (heráldica e abertura) | Corda e metal grave nas três notas, coro baixo sustentando o ré |
| Quebrada (morte) | As duas primeiras notas, lentas; a terceira não vem |

## Imagens: o que existe e o que é proposta

- **Logo do estúdio:** nenhum arquivo foi encontrado no repositório, no histórico dele nem no Mac. `3a` (ferro cravado, letra desenhada para esta prévia) e `3b` (talhado na pedra, letra Cinzel, licença OFL) são propostas.
- **Heráldica:** não há arquivo aprovado com esse nome. `4a` usa o ícone aprovado do jogo, `assets/icone/original.webp`, inteiro, sem mudar cor nem proporção; só a beira da parede some no escuro. `4b` é símbolo novo: escudo, espada, montanha e olho.
- **Logo do jogo:** o arquivo e a animação atuais, sem alteração; muda só o lugar.
- **Lago:** a cena da prévia aprovada, com outra câmera. A fogueira foi acesa na beira do pátio, 11 m à frente do lugar dela na prévia, para se ver da praia. No jogo isso pede gravar o vídeo do lago de novo.

## Som: o que há e o que falta

Quem fez esta prévia não grava instrumento. Som calculado não será apresentado como gravação.

**Coleção da Universidade de Iowa** ([página](https://theremin.music.uiowa.edu/MIS.html)): notas soltas tocadas por músicos, em câmara sem eco. O site diz que podem ser usadas em qualquer projeto, sem restrição; não é uma licença CC0 nem CC BY. Nada foi baixado. Lista proposta, 18 arquivos, 36,8 MB:

| Som | Notas | Tamanho |
|---|---|---|
| Violoncelo, arco | ré2, mi♭2, lá2 | 4,5 MB |
| Contrabaixo, arco | ré1, mi♭1, lá1 | 3,4 MB |
| Trombone baixo | lá1, ré2, mi♭2 | 2,0 MB |
| Trompa | lá2, ré3, mi♭3 | 2,3 MB |
| Tuba | ré1, lá1 | 1,0 MB |
| Tantã de 40 polegadas, batido e com arco | | 23,3 MB |
| Blocos de granito (foco do menu) | dois | 0,3 MB |

**Coro:** [ensaio de coro masculino na catedral de Vannes](https://freesound.org/s/657761/), de kevp888, CC BY 4.0, 46 s, 12,8 MB. Serve de referência; para o jogo, falta saber que obra cantam e se o coro autorizou.

**Tambor de guerra:** nenhuma gravação que sirva foi encontrada nesta busca. O pacote "Big drums" do Freesound (608674) foi recusado: é feito de ruído branco.

**Recomendado:** um percussionista e um coro pequeno de vozes graves gravam as partes principais, com partitura e guia feitas aqui; as notas de Iowa montam a guia. É o caminho que atende ao tambor de sala real e ao coro de vozes reais.

## Desempenho

Só há quadros parados. Fluidez **não medida**. Um quadro do relevo em 2560×1600 levou cerca de 0,28 s para desenhar: mais um motivo para ir como vídeo.

## Refazer

`python3 previas/lago-da-revelacao/servidor.py 8797`, na raiz, e abrir `previas/introducao/quadro.html?forma=ferro` (ou `talhado`, `brasao`), `heraldica.html` e `abertura.html` num navegador com WebGL.
