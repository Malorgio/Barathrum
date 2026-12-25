# Vila do Nevoeiro e mosteiro dos escribas

Pedido de Felipe, 23/12/2026: a vila antiga não sai do jogo; vira encontro de rotas comerciais em outro ponto da ilha, com layout relido e menos procedural. No lugar da catedral, um mosteiro dos monges de Cuthbert, ordem de escribas, com biblioteca.

**Está no jogo desde 23/12/2026:** o exterior da vila e do mosteiro, com relevo, chão, estradas, colisão, luz de noite e tela de chegada ([fotos do jogo](../previas/nevoeiro-mosteiro/no-jogo/)). Interiores e livros em 23/12; onze moradores, som, placas e ponto no mapa em 24/12, ainda por testar no jogo. Prova dos postos e caminhos: `python3 ferramentas/nevoeiro-prova-gente.py`. Ver "No jogo".

## O lugar

Jogo x −4000, z 320, a 56 m de altura, no capim do oeste.

![mapa](../previas/nevoeiro-mosteiro/mapa.jpg)

| Rota | Estado | Até a cidade, por estrada |
|---|---|---|
| Aldermere (leste) | já existe | 4,1 km |
| Derradeira (oeste) | já existe | 3,1 km |
| Salmoura (sul, pelo brejo) | já existe; sai 220 m a oeste do largo | 5,3 km |
| Ferrugal (norte) | no jogo desde 23/12: a Descida do Ferro, 420 m. A junção antiga, a leste, continua | 3,7 km (pela junção a leste, cerca de 4,35) |

**Por que ali.** É o único ponto fora das cidades onde três estradas do jogo já quase se tocam, e fica a meio caminho de quatro cidades. Tem um morro ao sul para o mosteiro. Atrás do morro o chão cai uns 35 m até o Vale Afogado: é onde a névoa junta de madrugada sem precisar de explicação.

**O que foi descartado.** Um cruzamento ao norte (3359, −1936), a 1,5 km de Aurelia e na planície de cinza: seria bairro dela. Outro a sudeste (3477, 1642), a 1,5 km de Ukhumar e em terra seca, sem névoa.

## Vila do Nevoeiro e Aldermere

Até hoje os dois nomes eram o mesmo lugar: "A Vila do Nevoeiro" era a alcunha de Aldermere, na origem do mapa.

**Decidido:** são dois lugares.

- **Aldermere** fica onde está, com a planta aprovada, a Rua do Sal, os saves e as missões. O começo do jogo sai de lá: ver [COMECO-NO-VALE.md](COMECO-NO-VALE.md).
- **Vila do Nevoeiro** passa a ser a vila do cruzamento, relida, e a primeira vila de quem começa o jogo. A Lagoa da Revelação fica logo abaixo do mosteiro.
- Aldermere passa a ser **a das Torres**: o texto da província já diz que é pelas torres que o povo acha a própria porta.
- A igreja de St. Cuthbert de Aldermere mantém o nome até Felipe decidir, como igreja filha: os monges do cruzamento rezam lá. A ordem e a igreja principal ficam no mosteiro.
- Morador nenhum do elenco antigo muda de casa nem de nome.

**Aprovado por Felipe em 23/12/2026:** o ponto no mapa e a alcunha. `NOMES.md` já está atualizado; no jogo, a troca entra junto com a vila.

## A vila

![planta](../previas/nevoeiro-mosteiro/planta.jpg)

23 casas e um mercado coberto, desenhados um a um em `planta.js`. Nenhuma casa repete outra: mudam medida, altura, material, cobertura, vãos e o que está na frente.

**Passar.** Quem vem de Aldermere vê primeiro o mosteiro no morro, sozinho, e só depois a vila. A rua entra pela barreira, passa a cocheira, faz a curva e abre no largo. Sai entre o ferrador e a Casa dos Pesos, passa oficinas e o lavadouro, e termina no Abrigo, que tem telhado, banco e a faca na corrente, como todo abrigo da ilha.

**Comerciar.** O largo não é praça redonda: é o alargamento de um cruzamento, com o mercado coberto no meio e nove bancas. A balança pública tem gravadas as medidas das cidades, e nenhuma combina. Quatro mercadorias se encontram: sal de Salmoura, ferro de Ferrugal, lã e cevada do capim, papel e vela para o mosteiro.

**Ficar uma noite.** Três preços: a Estalagem da Passagem, com pátio, galeria e estábulo; a Casa dos Muleteiros, cama de palha por uma moeda; e a hospedaria do mosteiro, seis camas, paga em trabalho ou em papel.

| Hora | O que muda |
|---|---|
| Madrugada | a névoa enche o vale; só o morro e os telhados ficam de fora |
| Manhã | sobe até o largo e abre por volta das nove; bancas armando |
| Tarde | ar limpo; do scriptorium se vê até o brejo |
| Noite | a estalagem é a luz mais forte; no morro, uma vela em cada mesa |

## O mosteiro

![planta do mosteiro](../previas/nevoeiro-mosteiro/mosteiro.jpg)

![corte](../previas/nevoeiro-mosteiro/corte.jpg)

Terraço a 9,2 m acima da rua. Igreja de 46 m, baixa e pesada, de arco redondo: galilé de três arcos, torre de escada redonda, transepto, abside e torre do cruzeiro de 27 m.

| Parte | Uso |
|---|---|
| Portaria | arco de carroça e postigo; livro aberto de pedra no frontão, sinal da ordem |
| Claustro | 28 × 28 m, colunas em par, poço e um teixo |
| Sala capitular; dormitório em cima | escada direto para a igreja |
| Refeitório; scriptorium em cima | catorze mesas, uma janela para cada |
| Torre dos Livros | a biblioteca: redonda, três andares; só se entra pelo scriptorium |
| Celeiro; hospedaria em cima | porta para fora do claustro: o hóspede não cruza com o silêncio |
| Cozinha | afastada, por causa do fogo e dos livros |
| Enfermaria, horta, apiário, pomar, cemitério | o que a casa come, cura e enterra; as cruzes são iguais e o nome fica no livro |

**A ordem.** Copiam o que os viajantes contam. Não corrigem versão nenhuma: quando duas não combinam, copiam as duas e guardam lado a lado. É por isso que a biblioteca fica num cruzamento.

### "Padrão das igrejas de hoje": como foi lido

Foi lido como **o mesmo nível de modelagem e textura das construções novas do projeto** (Aurelia, Salmoura, Derradeira, Ferrugal), e não como arquitetura contemporânea. Pedra em foto, junta, moldura, contraforte, cachorro sob a cornija e telha uma a uma, no vocabulário medieval do jogo. Se a ideia era outra, muda só o exterior.

## Enquadramentos

| | Foto | De onde |
|---|---|---|
| A | ![chegada](../previas/nevoeiro-mosteiro/fotos/chegada.jpg) | a chegada de Aldermere, à tarde |
| B | ![largo](../previas/nevoeiro-mosteiro/fotos/largo.jpg) | o largo de manhã, com o mosteiro por cima dos telhados |
| C | ![subida](../previas/nevoeiro-mosteiro/fotos/subida.jpg) | a Ladeira dos Escribas |
| D | ![névoa](../previas/nevoeiro-mosteiro/fotos/nevoa.jpg) | o mosteiro sobre a névoa, de madrugada |

## Os livros

Tema tirado do que já está escrito: **P** = textos da província (`src/v8/89zf-historia.js`), **H** = `barathrum-historia.md`. **N** = novo, para dar voz à ordem. Sem nome próprio, sem explicar o que há na névoa, sem final de história.

| Livro | O que conta | Fonte |
|---|---|---|
| Livro dos Que Voltaram | os primeiros que tentaram a estrada e acordaram junto à fogueira, sem as coisas e sem uma palavra | H |
| Os Três Dias da Água Preta | o inverno em que o rio congelou por dentro; quatro copistas, quatro contas diferentes dos dias | H |
| A Tábua da Taverna | as contas de Aldermere, copiadas risco por risco por quem não sabe lê-las | P |
| Das Covas de Reserva | o costume das duas covas antes da geada e da cevada que se planta na que sobra | P |
| Rol das Torres | quatro gerações de pedreiros e a medida de cada torre de Aldermere | P |
| O Martelo e o Morto | a ferramenta do morto refeita para a criança, e as brigas de família por ferro | P |
| Pão da Galeria Velha | registro do desconto por pão sumido, ano a ano; o desconto nunca mudou de valor | P |
| A Cadeira Coberta | os sete selos de Aurelia, e um inventário que conta sempre sete cadeiras e seis almofadas | P |
| Da Largura da Via | por que a estrada foi feita para oito em linha, com o desenho da marcha | P |
| A Água dos Bairros Vazios | o caminho do aqueduto casa por casa, inclusive nas que não têm dono | P |
| Data, Roupa, Pedido | cópia do livro de entradas de Derradeira, com a coluna em branco copiada em branco | P |
| Casas de Costas | plantas de Derradeira em que ninguém desenhou o lado oeste | P |
| A Conta dos Tijolos | as marcas de Ukhumar e a soma da água, conferida três vezes | P |
| Um Palmo por Dia | manual das varredoras da estrada do deserto | P |
| Sentenças de Verão | processos sobre a sombra da tamareira, todos curtos | P |
| Os Riscos da Estaca | as famílias de Salmoura e o assoalho que sobe um palmo | P |
| Pontes, em Voz Baixa | a contagem dos barqueiros; a última folha foi pedida de volta e não devolvida | P |
| Sete Mapas da Mesma Ilha | os mapas que discordam, encadernados juntos sem correção | P |
| Léguas | a tabela dos marcos e a linha que cruza num descampado | P |
| A Faca do Abrigo | os motivos da corrente, um por fogueira | P |
| Regra da Casa | "Copie o que ouviu, não o que entendeu"; horas, cera, silêncio, e o que fazer quando duas versões chegam na mesma noite | N |
| Livro da Portaria | quem entrou e o que veio procurar; o último nome da folha é o do jogador | N |

**Como se lê.** Três ou quatro ficam abertos sobre as mesas; o resto, na estante, abre pelo título. O jogador pode trocar: conta uma viagem na portaria e ganha acesso a um andar da torre. É sugestão para a fase de gente e missões, não está feita.

Amostra, *Regra da Casa*:

> Copie o que ouviu, não o que entendeu. Se o viajante se cala no meio, deixe o espaço do tamanho do silêncio. Se outro chega com a mesma história e ela não é a mesma, abra folha nova. A primeira não se risca.

## Fase 2: o que está modelado

Página: `previas/nevoeiro-mosteiro/trecho/index.html` (por servidor local; `?v=` escolhe a vista). O relevo é o do jogo.

| ![fachada](../previas/nevoeiro-mosteiro/fotos/fachada.jpg) | ![portal](../previas/nevoeiro-mosteiro/fotos/portal.jpg) |
|---|---|
| fachada oeste e torre da escada | a galilé |
| ![norte](../previas/nevoeiro-mosteiro/fotos/norte.jpg) | ![abside](../previas/nevoeiro-mosteiro/fotos/abside.jpg) |
| nave e braço norte | abside e torre do cruzeiro |
| ![claustro](../previas/nevoeiro-mosteiro/fotos/claustro.jpg) | ![livros](../previas/nevoeiro-mosteiro/fotos/livros.jpg) |
| claustro | scriptorium e Torre dos Livros |
| ![portaria](../previas/nevoeiro-mosteiro/fotos/portaria.jpg) | ![estalagem](../previas/nevoeiro-mosteiro/fotos/estalagem.jpg) |
| portaria | estalagem e estábulo |
| ![rua](../previas/nevoeiro-mosteiro/fotos/rua.jpg) | ![noite](../previas/nevoeiro-mosteiro/fotos/noite.jpg) |
| Rua da Passagem, vindo do oeste | a estalagem à noite |

![geral](../previas/nevoeiro-mosteiro/fotos/geral.jpg)

**Feito:** o exterior inteiro da igreja, das alas e das casas, o largo e a rua, quatro horas do dia.

**Não feito:** interiores (as janelas são vidro com luz desenhada), sons, moradores próprios. As pessoas nas fotos são corpos da prévia de Ferrugal, só para escala.

**Peso:** 3,05 milhões de triângulos na versão de perto e 0,46 milhão na de longe, sem a mata. Essa é a versão cheia, que não entra no jogo; a leve está na fase 3.

## Fase 3: a versão leve

Página: `previas/nevoeiro-mosteiro/trecho/index.html?leve`. Pacote pronto: `ferramentas/assados/nevoeiro.bin`, 14,7 MB, no mesmo formato de Ferrugal.

**Como refazer:** `python3 ferramentas/servidor.py` e abrir `/previas/nevoeiro-mosteiro/leve/assar.html`.

| | Cheia | Leve |
|---|---|---|
| Obra, versão de perto | 3,05 milhões de triângulos | 1,28 milhão, e só as quadras a menos de 26 m aparecem assim |
| A meia distância (26 a 60 m) | 0,46 milhão | 0,22 milhão |
| De longe | não havia | 0,14 milhão, em quadras de 32 m |
| Tudo na tela, com mata, chão e sombra | 6,5 a 11,7 milhões | 0,8 a 1,3 milhão |
| Só a vila, sem sombra, por vista | não medido | 88 a 333 mil triângulos e 113 a 366 desenhos, antes dos últimos acertos |

**Quadros por segundo** no MacBook Air M1, na bateria, a 1600×900, numa caminhada de 22 s da estrada até o mosteiro, com o computador livre:

| | Cheia | Leve, duas corridas |
|---|---|---|
| Média | 29,3 | 36,6 e 37,4 |
| 1% dos quadros mais lentos | 51 ms | 34 ms |

**Falta confirmar:** depois dessa medida entraram a sombra das quadras de longe e os abetos completos até 60 m, que pesam um pouco mais. As corridas seguintes pegaram o computador ocupado por outros programas (a própria versão cheia caiu para 6,5) e foram descartadas. É a prévia, não o jogo: dentro dele a medida tem de ser refeita.

Escondendo só a vila, o quadro fica de 0 a 3 ms mais curto; o resto do tempo é mata, chão, céu e sombra da prévia.

Lado a lado, cheia em cima e leve embaixo: [chegada](../previas/nevoeiro-mosteiro/leve/fotos/chegada.jpg) · [largo](../previas/nevoeiro-mosteiro/leve/fotos/largo.jpg) · [fachada](../previas/nevoeiro-mosteiro/leve/fotos/fachada.jpg) · [claustro](../previas/nevoeiro-mosteiro/leve/fotos/claustro.jpg) · [geral](../previas/nevoeiro-mosteiro/leve/fotos/geral.jpg)

**O que mudou por dentro:**
- As peças que só aparecem de perto eram criadas em dobro na igreja, nas alas e no mercado. Agora saem uma vez.
- De longe, o telhado é uma chapa lisa com as fiadas de placa desenhadas no material.
- O ruído de sujeira e musgo virou textura pronta, e a cena é desenhada de perto para longe.
- Mata, capim e chão da prévia foram repartidos em quadras. No jogo eles já existem, por outro caminho.

**Diferenças que ficam:** a meia distância somem venezianas pequenas, e os abetos distantes são mais simples.

## No jogo

| ![largo](../previas/nevoeiro-mosteiro/no-jogo/largo.jpg) | ![portaria](../previas/nevoeiro-mosteiro/no-jogo/portaria.jpg) |
|---|---|
| ![fachada](../previas/nevoeiro-mosteiro/no-jogo/fachada.jpg) | ![rua](../previas/nevoeiro-mosteiro/no-jogo/rua.jpg) |

**De onde sai cada coisa.** Nunca editar à mão os arquivos gerados.

| Arquivo | O que é |
|---|---|
| `ferramentas/nevoeiro-planta.js` | molde da planta: relevo, estradas, o que é chão da vila, colisão, luzes ao longe. Gera `src/v8/16n-nevoeiro.js` |
| `ferramentas/nevoeiro-obra.js` | molde da obra: materiais, chão, três níveis de detalhe (26 m, 60 m, longe), árvores. Gera `src/v8/88w-nevoeiro.js` |
| `ferramentas/nevoeiro.py` | junta os dois moldes com as peças da prévia e copia os dados para `assets/nevoeiro-nova/` |
| `previas/nevoeiro-mosteiro/leve/assar.html` | assa a geometria, o chão (sombra e luz dos lampiões) e a grade de colisão de 20 cm |

**Mudou uma peça da vila?** 1. `python3 ferramentas/servidor.py 8791` e abrir `/previas/nevoeiro-mosteiro/leve/assar.html` até o título dizer "pronto". 2. `python3 ferramentas/nevoeiro.py`. 3. `python3 build.py`.

As fotos de textura de Ferrugal passaram a um pacote separado, `ferrugal-fotos`, que as duas cidades usam.

**Conferido em 23/12, noite**, em cópia separada do jogo (roteiros em `ferramentas/foto/nevoeiro/`):

- Abre e carrega em 7 a 9 s, sem erro de JavaScript; salvar e Continuar voltam ao mesmo ponto, no adro do mosteiro. As outras cidades (Aurelia, Ukhumar, Ferrugal, Derradeira, Salmoura) continuam abrindo.
- Seis percursos simulados com a colisão do jogo, todos livres: a estrada de ponta a ponta, a Descida do Ferro, a Ladeira até a igreja, a estalagem, o cemitério e o pomar. Maior degrau no chão: 18 cm, na entrada do mosteiro. A carroça coberta fica no meio do traçado, no largo, e passa-se por fora dela.
- Quadro no MacBook Air M1, janela de 1440×900, seis pontos, parado: 16,7 ms na densidade 1 (o teto da tela); 17 a 23 ms na densidade 2, contra 17 a 18 ms sem a vila. Meta: 33 ms. Uma corrida em cada densidade, sem gente nem bichos em volta; repetir quando houver moradores.

### O congelamento ao aparecer (24/12)

A vila travava o jogo no quadro em que aparecia: 113 chamadas de textura de uma vez. Agora `V8.aquece` (`src/v8/87-fotos.js`) prepara um material por quadro e sobe no máximo duas texturas por quadro, e só então a vila é mostrada.

Versão final, medida em 24/12 às 14h30, em três pares seguidos, um teste por vez (1440×900, chegando de fora):

| | Antes | Depois |
|---|---|---|
| Quadro em que a vila aparece | 430, 773 e 878 ms | 99, 161 e 134 ms |
| Tranco dos programas, um a três segundos antes | 306, 712 e 314 ms | não apareceu |
| Carga inteira | 6,7, 9,6 e 17,6 s | 10,1, 8,5 e 22,4 s |

No terceiro par o Mac já estava mais lento. **O que continua acima de 150 ms:** logo depois da chegada, antes da etapa mudada, há quadros de 163 a 191 ms, que também existem na versão de antes (165 a 245 ms) e não foram investigados. Com o Mac sobrecarregado, mais cedo no mesmo dia, o quadro da vila teve mediana de 454 ms, contra 1259 ms antes, e uma de 11 medidas deu 6129 ms, sem causa conhecida; não se repetiu às 14h30.

**Depois de juntar a `main` das 14h45** (Vazios, Escudeiro, roupas), duas medidas do quadro da vila deram 274 e 213 ms, com o Mac mais lento (quadro mediano de 42 a 45 ms, contra 23 e 31 nas duas mais rápidas da tabela) e sem par com a versão de antes. Repetir com o Mac livre.

O que sobra no quadro da vila é o primeiro desenho da geometria (1665 envios, sem textura). Repartir por peças ou por material foi testado e piorou: vários quadros seguidos de 100 a 340 ms. A preparação leva cerca de 3 a 5 s, com a vila ainda escondida. As fotos de antes e depois batem.

**Ferrugal, Aurelia e a geometria (24/12, à tarde).** O mesmo conserto foi posto em Ferrugal e Aurelia, e `V8.aquece` passou a enviar também a geometria aos poucos (`V8.sobeMalhas`), menos o detalhe de perto, que sobe quando alguém chega. Vale para a vila também. O número é o pior quadro no momento em que a cidade aparece ou logo depois:

| | Antes | Só materiais e texturas | Com a geometria |
|---|---|---|---|
| Ferrugal | 1567 e 1261 ms | 555 ms | 234 e 305 ms |
| Aurelia | 668 e 638 ms | 456 ms | 143 ms |
| Vila do Nevoeiro | (tabela acima) | 252 ms | 147 ms |

São uma ou duas medidas por caso e a velocidade do Mac variou entre elas: em Aurelia e na vila, a coluna da direita pegou o Mac mais rápido, então parte da diferença vem daí. Uma medida da vila com o Mac muito lento (quadro mediano de 152 ms) deu 473 ms. Ferrugal continua acima da meta de 150 ms. No meio da carga ainda há quadros de 200 a 550 ms, que também existiam antes e não foram investigados. As fotos de antes e depois batem nas duas cidades, do alto e de perto, sem erro de JavaScript. Um dos testes de foto de Aurelia bateu no limite de tempo antes de o jogo ficar pronto, sem causa conhecida; repetido, passou.

**Na `main` de 25/12**, uma medida da vila, com moradores e som: pior quadro depois de ela aparecer, 98 ms; um de 300 ms pouco antes. Ferrugal e Aurelia abriram inteiras e sem erro, iguais às fotos de antes.

**Outras cidades, medidas no jogo antes de qualquer mudança (Ferrugal e Aurelia foram mudadas depois, acima):**

| Cidade | Pior quadro | O que há nele |
|---|---|---|
| Ferrugal | 1124 ms, Mac normal | o mesmo problema: 116 chamadas de textura, 646 ms |
| Aurelia | 622 ms, Mac lento | o mesmo: 119 chamadas, 309 ms |
| Ukhumar, com os arredores | 8353 e 4724 ms; depois 530 ms | os dois primeiros quase sem textura, com espera de programas; o terceiro, 63 chamadas, 239 ms |
| Salmoura | 9003 ms, Mac lento | 127 chamadas, 328 ms; o resto não é textura. A raiz fica visível antes do `compileAsync` |
| Hrafnvik | 11307 ms, Mac lento | 108 chamadas, 29 ms; idem |
| Derradeira | 937 ms, Mac lento | já sobe em partes (`aquece` próprio); 18 chamadas, 69 ms |

**Falta:** jogar de verdade ali (câmera em beco, combate, bicho entrando na vila); ver no jogo os onze moradores, as placas e o som, feitos em 24/12.

Conferido em 23/12: nenhuma casa invade rua nem outra casa; a Ladeira tem no máximo 15% de rampa e a Descida do Ferro 18%; desnível sob as casas de até 1,1 m, resolvido no embasamento.

## Portas adentro

No jogo desde 23/12. Felipe pediu "Interiores e livros"; pôr no jogo não é aprovação do desenho.

| ![nave](../previas/nevoeiro-mosteiro/interiores/nave.jpg) | ![altar](../previas/nevoeiro-mosteiro/interiores/altar.jpg) |
|---|---|
| ![noite](../previas/nevoeiro-mosteiro/interiores/noite.jpg) | ![scriptorium](../previas/nevoeiro-mosteiro/interiores/script.jpg) |
| ![torre](../previas/nevoeiro-mosteiro/interiores/torre0.jpg) | ![galeria](../previas/nevoeiro-mosteiro/interiores/torre2.jpg) |
| ![salão](../previas/nevoeiro-mosteiro/interiores/salao.jpg) | ![quarto](../previas/nevoeiro-mosteiro/interiores/quarto.jpg) |

**Por onde se anda.** Portal oeste → igreja → escada da noite, no braço sul → scriptorium → Torre dos Livros, com caracol que se sobe andando e duas galerias. Na vila: porta da frente da estalagem → salão → escada → quarto.

**O que se faz.** Ler os 22 livros: quatro abertos nas mesas do scriptorium, um na estante do coro da igreja, dezesseis nas estantes da torre, por região, e o da portaria do lado de fora, junto à porta. O da portaria se escreve na hora: a última linha é de quem abre, e muda com quantos livros já leu. Na estalagem: sopa (4 de prata miúda), chave (12) e uma noite de sono, que salva o jogo.

![leitura](../previas/nevoeiro-mosteiro/interiores/livro.jpg)

**Leitura.** Faixa escura à esquerda, sem caixa, com o lugar atrás. Setas, A/D ou E viram a folha; Esc fecha. Um livro da estante volta para a estante. O que já foi lido fica no jogo salvo.

| Arquivo | O que é |
|---|---|
| `src/v8/88w1-livros.js` | os textos e a tela de leitura. `V8.livro(id)` abre um; `V8.estante(título,[ids])` mostra as lombadas |
| `src/v8/88w2-nevoeiro-salas.js` | portas, colisão, andares da torre, câmera, luz pela hora, cama e sopa |
| `previas/nevoeiro-mosteiro/salas/salas.js` | a modelagem das cinco salas |
| `previas/nevoeiro-mosteiro/salas/assar.html` | assa geometria, luz e colisão |

**Mudou uma sala?** Servidor na porta 8791, abrir `/previas/nevoeiro-mosteiro/salas/assar.html` até "pronto", `python3 ferramentas/nevoeiro.py`, `python3 build.py`.

**A luz** vem assada em dois canais: fogo, fixo, e dia, que muda de cor e força com a hora. Só a sala em que se está é desenhada.

**Conferido em 23/12, noite**, em cópia separada (roteiros em `ferramentas/foto/nevoeiro/`), sem erro de JavaScript:

- Estalagem inteira: entrar, sopa, chave, subir, dormir das 22 h até de manhã, descer, sair para o largo.
- Igreja: entrar, andar pela nave, cruzeiro, braço sul e nave baixa, sair para o adro.
- Livro da Portaria abre do lado de fora.
- Quadro da igreja, olhando para o altar, janela de 1440×900 na densidade 1, sem outra cópia do jogo aberta: 16,7 ms de média, 21,9 nos 5% piores. Repetido às 23h, na `main` com Hrafnvik e Ferrugal: 24,2 de média e 59,9 nos 5% piores; causa não investigada, medir de novo com o Mac livre. Scriptorium 16,7, torre 16,9 e salão 18,0, com outra cópia aberta em parte da medida. Meta: 33.

- Torre: subir o caracol andando, a primeira e a segunda galeria, abrir a estante de Salmoura, descer e voltar ao scriptorium.
- Salvar dentro do scriptorium num jogo novo e Continuar: volta à mesma sala, em 11 s, com o livro lido guardado.
- Livro pelas teclas: virar, fechar na última folha, reabrir e Esc (`sl.json`). No roteiro, a tecla tem de sair de `document.body`: mandada direto à janela, o comando antigo roda antes e dá defeito falso.
- Luz: o véu preto que o jogo põe em todo lugar fechado (`#dark`) escurecia as salas. Saiu daqui, como já tinha saído das casas de Aurelia.

![scriptorium jogando](../previas/nevoeiro-mosteiro/interiores/script-jogando.jpg)

**Ainda não conferido:**

- com controle de verdade.
