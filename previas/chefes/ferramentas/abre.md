# Chefes de Barathrum

**Fichas: 23/12/2026.** Gundar foi aprovado por Felipe em 23/12 e está no jogo, na `main`, ainda sem a aprovação dele jogando; o que falta nele está em `previas/chefes/LEIA.md`. Os outros doze são só ficha. Cada um depende de prévia própria e do sim de Felipe, um por vez.

Este arquivo é gerado: os dados estão em `previas/chefes/ferramentas/fichas_a.py` e `fichas_b.py`, o texto de abertura em `abre.md`, e `python3 previas/chefes/ferramentas/gerar.py` refaz tudo. Desenho de escala: `previas/chefes/0-escala-todos.jpg`.

Todos os números são **alvo de projeto**. Nenhum foi jogado nem medido.

## O que o jogo tem hoje, com franqueza

**Serve e fica**

| O quê | Onde |
|---|---|
| Barra de chefe aprovada, nome sem caixa, rastro do último golpe | `83-contido.js`, `89j-hud.js` |
| Chefe vencido no save, missão, fala e boato depois | `defeatedBosses`, `V8.saveExtra`, `V8.espalha` |
| Zona própria de cada arena, colisão e câmera que não entra na rocha | `88i`, `88l`, `88o`, `88r` |
| `V8.fere`, com direção, empurrão, queda e som gravado | `61-vida.js` |
| Marca no chão e dano por ângulo dos bichos | `58-marcas.js`, `61-vida.js` |
| Perna com IK para corpo de gente | `50-andar.js` |
| Carcaça que fica no mundo e se examina | `62-ecologia.js` |

**Precisa ser refeito**

| Defeito | Onde se vê |
|---|---|
| Os chefes de cidade são o corpo humano comum em escala 1,3 a 1,45, com tinta e adereço. O maior passa pouco de 2,5 m: todos reprovam na regra de escala | `makeEnemy`, `88f`, `88i`, `88l`, `88o`, `88r` |
| Viram para o jogador no mesmo quadro: giro no eixo, durante o golpe também | laço de inimigos em `game-source.html` |
| Dois golpes. Um dá dano por distância, sem olhar direção; o outro é um círculo vermelho que cresce no chão | `updateBosses` |
| Fase é mais velocidade e mais dano, nada além | `updateBossPhases`, `bossPhaseTick` |
| As duas rotinas de fase rodam juntas e somam os aumentos | as mesmas |
| O golpe do inimigo é sorteado no dado e pode "errar" encostado em você | `damagePlayer` |
| O parry apara qualquer coisa, até uma pancada no chão | `parryT` |
| Som de luta de chefe feito por código (`bellTone`, `noiseBurst`); não há trilha de chefe | todos |
| Sem agarrão, ponto fraco, dano por região, queda, levantar nem morte com peso | todos |
| Falas longas no meio da luta | `showDialogue` nos cinco |

Conclusão: arena, missão, save e barra se aproveitam. Corpo, animação, golpes, cérebro, som e fase são novos, em arquivos próprios (`src/v8/9xa-chefe-*.js`), sem mexer no laço dos inimigos comuns.

## Decisões desta fase

- **Os chefes que já existem não somem.** Gundar e Ambrósio dão corpo novo a encontros que estão no jogo. Damião sai da lista de condenados e vira chefe. O Sétimo Selo, o rosto sem dono, a que chamam de Acidente, o Guardião e o Bispo Oco ficam nos lugares deles e também precisam de corpo novo; é trabalho à parte.
- **O além não é explicado.** Só dois dos treze são coisa do além, os mesmos dois das masmorras aprovadas. Nos outros, ninguém no jogo sabe por que são tão grandes, e as falas não respondem. Sino e névoa aparecem como objeto e tempo, nunca como causa.
- **Seis chefes do interior,** um por bioma, em masmorras já aprovadas. Onde a ficha aprovada põe uma pessoa no comando (contador, herdeiro, sacerdote, sargento, mestra, capitão), ela continua, do tamanho de gente: é a luta do lugar, não chefe colossal.
- **Apertado de verdade,** pela exceção da regra: Fumeiro, Barco sob o Monte e a primeira fase de Damião e Ambrósio.
- **Primeiro da fila: Gundar, em Ferrugal.** A luta é numa câmara nova, abaixo do salão do veio, que já está no jogo. As outras sessões ativas não mexem na mina. Depois: Ambrósio, Urgal, Dona Funda, Cássio, Hallvard e Damião, conforme cada arena fica pronta.

## Regras que valem para os treze

**Como ler as tabelas.** Quadros a 30 por segundo. "q 40 a 44" é o intervalo em que a arma fere, e só onde ela passa. Dano e fôlego são em % da barra cheia, no nível do lugar e com armadura média. Punição é quantos golpes de espada (0,46 s) cabem na recuperação. A esquiva do jogo dura 0,52 s.

**Máquina de estados**

| Estado | Entra quando | Sai para |
|---|---|---|
| Patrulha | ninguém no território | Alerta |
| Alerta | ouve ou vê; para e procura, 2 a 4 s | Apresentação, ou Patrulha |
| Apresentação | o jogador passa a entrada; só na primeira vez, depois versão de 2 s | Escolha |
| Escolha | fim de recuperação; 0,3 a 0,9 s andando | golpe da faixa em que o jogador está |
| Antecipação | gira no máximo 60° por segundo na primeira metade; na segunda, trava a mira | Acerto, sempre |
| Acerto | dano só pela arma ou membro, no quadro da tabela | Recuperação |
| Recuperação | não gira, não cancela | Escolha |
| Agarrão | a mão tocou o jogador no quadro ativo; se errou, Recuperação | Recuperação |
| Postura quebrada | dano sustentado; a barra de postura não aparece, o corpo mostra | Crítico, ou Levantar |
| Troca de fase | limiar de vida, ao fim do golpe em curso | Escolha, com repertório novo |
| Morte e carcaça | vida zerada | fica no mundo e no save |

**Escolha por distância.** Colado: área ao redor ou agarrão. Perto: rápido e varredura. Meio: frontal. Longe: avanço e à distância. Atrás há mais de 0,8 s: golpe de trás. Nunca o mesmo golpe três vezes seguidas; o mais pesado espera 8 s.

**Peso.** O corpo anda pela animação: o deslocamento sai do pé plantado, não o contrário. Giro parado custa passos. IK de pés pela altura do chão e de mãos no cabo da arma e na parede. Física secundária com limite de ângulo e amortecimento, sem tremor.

**Interrupção.** Só quebra de postura, crítico e o ponto fraco indicado na ficha param um golpe. Dano comum reage na região, por cima da animação.

**Jogador.** Bloquear golpe frontal pesado empurra 1,5 m e treme o escudo; sem fôlego, cai de costas. Parry só em golpe rápido e onde a ficha diz. Dois erros seguidos matam; por isso nenhum golpe seguido prende quem está no chão.

**Câmera.** Alvo a 60% da altura do chefe, distância de 6 a 9 m conforme o tamanho, e abre mais 1,5 m em golpe de área. Chefe entre câmera e jogador fica translúcido. A trava pode ir ao ponto fraco com o direcional.

**Trilha.** Cinco camadas da mesma música: quase silêncio, tensão, tema, fase final, corte na morte. A música desce 6 dB quando o chefe antecipa. Só gravação ou músico; nada sintetizado. Não há nenhuma gravação escolhida ainda: cada som será pedido a Felipe com nome, origem e tamanho.

**Desempenho, metas não medidas.** Até 90 mil triângulos no chefe de perto, até 12 desenhos, 60 ossos, 3 luzes sem sombra e uma com sombra, 400 partículas. Alvo: 30 FPS no MacBook Air M1 com música e arena quebrando.

**Reprova sozinho:** golpe sem antecipação, dano por encostar, giro no eixo, pé que escorrega, fase que só muda número, três golpes repetidos, recompensa mágica.
