# Lago da Revelação

Pedido de Felipe, 22/12/2026: redesenhar o lago onde o afogado acorda e fazer dele a tela de início. O lago Ness é referência de atmosfera e geografia; nenhum lugar real nem criatura famosa é copiado. Prévia em `previas/lago-da-revelacao/`. **Nada disto está no jogo.**

**Exigência de 24/12:** aos pés da Vila do Nevoeiro nova, às margens da região do charco; cena e textos da missão a readequar ([COMECO-NO-VALE.md](COMECO-NO-VALE.md)).

**Lugar decidido em 23/12:** Vale Afogado, com a trilha para a Vila do Nevoeiro, não para Aldermere. Onde este documento diz "lado de Aldermere", vale [COMECO-NO-VALE.md](COMECO-NO-VALE.md).

## Estado

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Concept da tela de início em 16:9: lago, título e menu na mesma imagem | Pronta na prévia em 22/12: `imagens/tela-de-inicio.jpg` |
| 2 | Lago jogável: margem, água, ruína, píer e trilha, a pé e em primeira pessoa | Em prévia desde 22/12: anda, colide e foi medida; faltas listadas abaixo |
| 3 | Hora e clima: madrugada, dia, entardecer, noite, tempestade e névoa, em vídeo com som | Em prévia desde 22/12 |
| 4 | O afogado acorda: tutorial sem texto | Em prévia desde 22/12: joga do acordar à estrada, sem texto |
| 5 | Auditoria com veto e encaixe no jogo | Por fazer |

## Fase 1: a imagem

Madrugada cinzenta, vista da praia de cascalho negro. Lago longo e estreito entre encostas de pinheiro. À direita, sobre a rocha, a torre partida e a empena da capela com a janela vazia; uma luz acesa na torre, sem explicação. Píer podre com corvo no poste e lamparina apagada, barco virado com uma tábua arrombada, e a pedra de nome dentro da água. Ilhota de pinheiros ao fundo.

O que se move: câmera em deriva quase imperceptível, onda, névoa, nuvem, a luz da torre e um corvo que cruza a cada 46 s. O menu segue o estilo aprovado, sem painel e sem o escurecimento que a tela de hoje põe atrás do texto.

**Medido** em 22/12 no MacBook Air M1, 1920×1080, na bateria, janela visível, máquina sem outra cópia do jogo: **59 FPS** de média em 600 quadros (95% dos quadros em até 17,4 ms); custo de 19,3 ms por quadro com a placa esvaziada a cada quadro. 106 desenhos e 1,98 milhão de triângulos por quadro, contando o reflexo. É a prévia sozinha: dentro do jogo o custo será outro. Não foi medida sessão longa com a máquina quente.

**Falta na fase 1:** no menu da prévia só Novo jogo funciona, e leva ao modo de andar; o som entra na fase 3; as copas do carvalho e da encosta não têm folha caída nem casca de perto.

## Fase 2: lago jogável

Abra a prévia com `?modo=andar`, ou escolha Novo jogo no menu. W A S D anda, Shift corre, mouse olha (clique antes), E acende a fogueira, F mostra os números.

**O que há:** praia de cascalho; píer andável; trilha de 170 m pela margem direita até a ruína; pátio com a fogueira de contemplação (espada cravada, fagulha azul que cresce quando acesa); torre com porta, aberta por dentro; trilha de 87 m que sobe para o lado de Aldermere, com poste e pedra de marco; pegadas da água ao píer; rede com peixe seco; marca do nível antigo da água nas pedras. A vista se acostuma ao escuro de costas para a claridade e debaixo da mata.

**Provado** em 22/12, com o piso e a colisão da prévia (603 obstáculos): praia à ruína, pátio, dentro da torre, trilha da vila e píer, todos até o fim. As trilhas foram percorridas nos dois sentidos só no terreno, sem obstáculos (`prova.mjs`). Rampa máxima de 30%.

**Medido** no M1, 1920×1080, na bateria, janela visível, câmera parada, 5 s por ponto:

| Ponto | FPS médio | 95% dos quadros até | Desenhos | Triângulos |
|---|---|---|---|---|
| Praia | 53,2 | 33,3 ms | 328 | 3,1 milhões |
| Píer | 60 | 17,5 ms | 343 | 2,9 milhões |
| Trilha da ruína | 48,8 | 33,6 ms | 187 | 1,9 milhão |
| Pátio | 45,6 | 33,9 ms | 161 | 2,7 milhões |
| Ruína, olhando a praia | 43,6 | 34,0 ms | 132 | 2,8 milhões |
| Trilha da vila | 56,6 | 32,5 ms | 23 | 1,0 milhão |

**Falta:** FPS andando e com a máquina quente; terceira pessoa, que depende do corpo do jogo; enseada escondida, raiz exposta, prego e corda desfiada de perto; carvalho com folha na encosta; barco virado ainda simples de perto. Triângulos ainda altos para somar ao mundo do jogo: reduzir antes do encaixe.

## Fase 3: hora e clima

Vídeo: [`lago-hora-e-clima.mp4`](https://github.com/Malorgio/Barathrum/blob/material/lago-video/lago-hora-e-clima.mp4), no branch `material/lago-video`.

Em prévia. `clima.js` tem a tabela de sete horas (madrugada, dia, entardecer, noite, tempestade, névoa e manhã de inverno) e passa de uma para outra devagar. `som.js` tem as camadas. Na prévia, H muda a hora, P chama a perturbação e `?hora=noite` abre numa hora.

- **Noite:** o Afogado, constelação do `CEUS.md`, desenhado sobre o vale, de braços erguidos. O pé que falta no céu só aparece no reflexo da água.
- **Tempestade:** três vagas que correm para a praia, espuma, água que bate na pedra, chuva, pingo na água, chão molhado, relâmpago. O corvo some.
- **Perturbação:** um rastro largo passa longe, 26 segundos, uma vez, e os bichos calam. Nada explica.
- **Entardecer:** inseto sobre a água e lamparina mais forte na ruína. **Inverno:** gelo fino e rachado na beira, geada.
- **Peixe** que salta e deixa anel, fora da tempestade e do gelo.
- **Som:** só gravação CC0. Água, vento, pinheiro, pedra, corvo, coruja, sino e píer têm lugar no espaço. O laço é escondido por duas leituras em pontos sorteados que se cruzam. Em 22/12, com o sim de Felipe, vieram chuva, vento em pinheiro e quatro trovões do Freesound (`previas/lago-da-revelacao/sons`, 0,9 MB; créditos em `CREDITOS.md`). O trovão chega atrasado pela distância: perto estala, longe só rola. **No encaixe**, mover para `assets/sons`: o `build.py` embute no jogo tudo que há lá, por isso ainda não estão.
- **Água:** a turfa escurece pelo caminho da luz, não só pela profundidade; de lado, fica negra em meio metro. Isso apagou a linha reta que aparecia na água rasa.

FPS no M1, 1920×1080, bateria, câmera parada, 4,5 s por ponto:

| Onde | FPS médio |
|---|---|
| Título, nas sete horas | 48 a 53 |
| Píer, madrugada e névoa | 55 |
| Margem alta, noite | 48 |
| Praia, tempestade | 41 |
| Margem esquerda, dia | 40 |

Não se sabe se a outra sessão media ao mesmo tempo nessa rodada. O ponto baixo da praia (-4,6; -4,6) ficou **sem medida válida**: deu de 13 a 47 com o jogo de teste da outra sessão ligado junto. Repetir com o Mac livre.

**Vídeo:** refeito em 22/12 com chuva, trovão e pinheiro, 82 s em 1080p, montado quadro a quadro com o som gravado à parte; não serve de medida de FPS. Fica fora do repositório.

**Falta:** ouvir com fone, porque o som só foi medido, não escutado; garça e lontra (CC BY ou CC0).

## Fase 4: o afogado acorda

Em prévia (`despertar.js`; `?modo=andar&cena=despertar`, ou Novo jogo no menu). Começa onde a abertura do jogo ([ABERTURA.md](ABERTURA.md)) acaba: depois de emergir. Nenhuma palavra na tela. E, Enter ou clique usam a coisa que está na frente; ela ganha uma faixa de luz fraca.

| Momento | O que o lugar ensina |
|---|---|
| Acordar | Deitado na praia, vista fechando, som abafado, coração, tosse. Qualquer esforço levanta; parado, o corpo levanta sozinho |
| Frio | A cor some, a vista fecha, o passo encurta. Nunca mata |
| Para onde ir | Quem para vê a lamparina da ruína crescer |
| Fogo | A fagulha azul acesa sem lenha cresce e morre. Com dois feixes de galho seco (barco e trilha), pega |
| Água | A do lago embrulha a vista e quase não mata a sede. A da chuva, na pia de pedra do pátio, mata |
| Comida | Peixe seco da rede do píer. O corvo do poste voa quando alguém chega |
| Noite | Sentar ao fogo passa o dia. Quem não bebeu ou não comeu não dorme: a cabeça vira para o que falta |
| Sonho | De pé sobre a água, ruína apagada, o nome vindo de baixo. Ao acordar, o corvo está calado e há pegadas molhadas até o fogo |
| Estrada | Amanhece, o sino chama do lado de Aldermere, a trilha tem poste e pedra |

**Prova (22/12):** um robô com teclas de verdade jogou do acordar à estrada em 4 min 12 s de jogo (a noite no fogo leva 64 s). Também passaram: não tocar em nada, acender sem lenha, beber do lago, sentar sem beber, e Novo jogo pelo menu em tempo real.

**Som de fogo e passo (22/12):** gravações CC0 do Freesound, em `sons/`. O estalo da fogueira segue a chama. São oito passos e quatro de corrida no cascalho, sem repetir o mesmo em seguida; na terra saem abafados, na tábua range a madeira, na água respinga. Medido em tempo real: o fogo aceso sobe o som do pátio cerca de 8 dB.

**FPS:** sem número válido. As duas medições andando rodaram junto com o jogo de teste de outra sessão, na bateria.

**Falta:** corpo e terceira pessoa (vêm do jogo); ouvir fogo e passo com fone; o nome é um sussurro coletivo, não o nome de quem joga; contar ou calar é da vila (`ouviuNome` já fica guardado); salvar no meio; FPS com o Mac livre; alguém que nunca viu jogar sem ajuda, que é a prova que vale.

## Fase 5: auditoria e encaixe

- Veto para margem lisa, água de plástico, ruína genérica, menu com painel e som em volta que se percebe.
- O trabalho de tempo de abertura entrou na `main` em 22/12 (ab43750) e já está nesta branch. O título agora prepara os materiais do jogo atrás da foto (`ensaio`, em `src/v8/89k-titulo.js`): se o lago for cena viva no título, esse preparo precisa continuar funcionando.
- A tela de início troca a foto da praça de Aldermere, por ordem de Felipe. O carregamento usa uma foto do lago, e o lago vivo assume quando estiver pronto. Continuar mostra o nome do lugar do save; Novo jogo escurece e acorda na praia.

## Decisões abertas

| Ponto | Recomendado |
|---|---|
| O lago de hoje tem 25 m de raio, em (−62, 142); o novo tem 1,5 km | **Resolvido em 23/12:** vai para o Vale Afogado, com uns 600 m, e leva à Vila do Nevoeiro ([COMECO-NO-VALE.md](COMECO-NO-VALE.md)) |
| Carregar a cena inteira só para o título pesa na abertura | Foto primeiro, cena depois; medir antes de decidir |
| Não há carvalho com folha no repositório | Procurar um CC BY ou CC0 na fase 2; até lá, carvalho nu feito por código |
