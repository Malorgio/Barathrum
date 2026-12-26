# Recriação total, fase 1: o documento

> **Abandonado por ordem de Felipe, 26/12/2026.** Será revisto no futuro, só quando ele tocar no assunto. Nada daqui foi aprovado: não usar como regra, nome, número ou elenco. A prioridade é concluir a ilha e os NPCs.

26/12/2026. Só documento: **nada aqui está no jogo**, e nenhuma linha de código mudou. O resumo do pedido está em [RECRIACAO.md](RECRIACAO.md).

## 1. O que vale

O pedido da recriação é de 22/12. Em 25/12 Felipe mudou a direção: sandbox, sem missões, para sempre. **Onde os dois brigam, vale o de 25/12.**

| Assunto | Pedido de 22/12 | Vale agora |
|---|---|---|
| História | 100 missões em cinco atos, com finais | **nenhuma missão**; a história está em item, lugar e encontro (parte 8) |
| Moeda | prata, e Lumen em outros trechos | **Lume**, a única: compra, repara e sobe de nível |
| Nível | experiência por missão e descoberta | Lume gasto na fogueira |
| Drake | resgatado numa missão do Ato III | deixado por um dos nove reis |
| Matar inocente | prisão | jura de vingança e paladino |
| Fauna | animais comuns por bioma | **fauna corrupta** ([CRIATURAS.md](CRIATURAS.md)); bicho comum só como presa e ambiente |
| Perturbação alta | abre um final | abre lugar, fala e encontro |
| Começo | quinze missões | só o começo do afogado ensina |

Continuam de pé, do pedido de 22/12: gente nova, sem anões, camada do além, sete povos, cinco origens, cinco atributos, oito ofícios, perícia por uso, sobrevivência que nunca é vencida e nada de magia.

## 2. O que sai

| O quê | Quanto há hoje no jogo | Destino |
|---|---|---|
| Elenco antigo | 51 em Aldermere, 16 em Ferrugal, 10 em Aurelia, 10 em Derradeira, 8 em Ukhumar, 12 e duas crianças em Salmoura | sai cidade por cidade, quando a gente nova dela estiver pronta. Nenhuma cidade fica vazia |
| Anões | Borin, Dwalin e Thrain, na forja de Aldermere; falas em `game-source.html`, `35-elenco.js` e `74-mercado.js` | saem primeiro, e a forja passa a ser de gente Rugal |
| SPECIAL | sete atributos, de 1 a 10 | cinco atributos, de 0 a 20 |
| Dado | tabela de armas e 19 módulos | a lâmina acerta se encosta; a conversa abre por saber, fama e presença, sem sorteio |
| Sorte e crítico sorteado | atributo L | sai; golpe forte vem de costas, aparo ou postura quebrada |
| Bardo e Bruxo | dois dos cinco ofícios atuais | saem; o Bruxo também por não haver magia |
| Sino e névoa como explicação | a palavra "sino" aparece em 75 módulos, contando os usos legítimos | fica onde é objeto de igreja ou clima; sai onde explica morte, volta ou criatura |
| Áudios por gravar | 102 falas em `voz/falas.jsonl` | não gravar: são de gente que sai |

**Quem fica, na minha proposta:** quem Felipe aprovou ou viu nascer depois de 22/12. São Seu Tomé, a gente da Vila do Nevoeiro (11), a de Hrafnvik (10), Gundar e os inimigos com nome. Ver a pergunta 1.

## 3. A camada do além

**Regras**

1. Ninguém entende. Cada povo dá um nome ao mesmo ser, e cada nome acerta um pedaço e erra o resto.
2. O jogo nunca confirma. Nem item, nem carga, nem bestiário diz o que eles são.
3. Névoa e sino não respondem nada. O que sustenta o mundo é **penitência**: gente pagando pelo que não fez, e gente vivendo disso.
4. Todo ser dá sinal antes e tem saída que não seja a luta.

**Quatro naturezas.** O jogador percebe pelo que muda em volta, nunca por aviso.

| Natureza | O que ela faz com o lugar | Quem já tem ficha |
|---|---|---|
| Da mata | tira o nome das coisas; a trilha volta ao mesmo ponto | Tecelã de Pele, Corvo de Boca Humana |
| Do fogo | guarda o que queimou; a cinza está morna sem fogo | Anjo de Cinza |
| Do alto | conta quem está embaixo; os bichos olham para cima juntos | Coisa do Telhado, O que Anda na Névoa |
| Da fundura | devolve o que recebeu, trocado; a água vai contra o vento | Boca do Fundo, Santo Afogado, Mãe do Charco |

Cavaleiro sem Rosto, Pastor de Ossos, Filho da Boca e O Décimo Segundo ficam sem natureza de propósito: nem os povos concordam.

**Como cada povo os chama**

| Povo | Da mata | Do fogo | Do alto | Da fundura |
|---|---|---|---|---|
| Alder | os Sem-Cerca | o Que Ficou | o Olheiro | a Margem |
| Aûre | os Não Registrados | o Juro | o Credor | o Fundo de Garantia |
| Rugal | a Praga Mansa | a Brasa Velha | o Capataz | o Turno de Baixo |
| Ukhur | os Mal Regados | a Hora Sem Sombra | a Décima Terceira | a Água que Lembra |
| Derradeira | os Faltando | os Apagados | o que Confere | a Cova Aberta |
| Salmoura | o Limo | o Sal Preto | a Gaivota Grande | o Dono da Rede |
| Hrafir | os Calados | a Pira Longa | o Corvo de Cima | o Remador |

### Perturbação

Conta escondida, de 0 a 100. O jogador nunca vê número nem barra: vê o corpo e o mundo.

| Faixa | O que muda | O que abre |
|---|---|---|
| 0 a 19 | nada | |
| 20 a 39 | sonho nítido ao dormir; um bicho olha antes da hora | o sonho mostra um lugar que existe |
| 40 a 59 | sua sombra atrasa; a rua diz o seu nome | Memórias e Ecos falam frases inteiras |
| 60 a 79 | veia escura na mão; gente encurta a conversa; som sem dono | portas e trilhas que quem está limpo não vê |
| 80 a 100 | reflexo errado; criança chora; a borda da visão se move | seres que atacariam deixam passar, e alguns oferecem troca |

- **Sobe:** ver um ser de perto (6), ferida dele (4), carregar coisa dele (1 por hora de jogo), dormir em lugar marcado (8), ler ou ouvir o que não devia (3).
- **Desce:** fogueira de contemplação (25 por descanso), enterrar ou devolver o que se levou (10), dias limpos (2 por dia). Bebida só esconde os sinais, por uma noite.
- **Nunca mata sozinha** e nunca tira o controle do jogador.
- **Maldições:** Penitente e Aceso só começam acima de 60, por um ato do jogador, nunca por acúmulo.

## 4. Os povos

Cada cidade responde a uma penitência. É ela que decide do que se fala, o que se esconde e quem lucra.

| Povo e cidade | Penitência | Quem paga | Quem lucra |
|---|---|---|---|
| Alder, Aldermere | culpa herdada: responde-se pelo juramento do avô | quem nasceu depois | quem guarda a lista dos juramentos |
| Aûre, Aurelia | o corpo como dívida: penhora-se braço, voz, sono | o endividado e o filho dele | o banco, que nunca cobra o último pedaço |
| Rugal, Ferrugal | trabalho repetido como oração | quem bate ferro que ninguém encomendou | quem vende esse ferro |
| Ukhur, Ukhumar | o pecado que não se cometeu: a água secou, alguém tem de ter feito | a família sorteada no ano | quem abre a comporta |
| Derradeira | silêncio como castigo: nome riscado não se diz | quem ainda se lembra | quem escreve o livro |
| Salmoura | voto vendido: paga-se outro para cumprir a pena | o pobre, que cumpre várias | o corretor de votos |
| Hrafir, Hrafnvik | voto quebrado: quem voltou do mar sem os outros | o que sobreviveu | a casa que herdou os barcos |
| Vila do Nevoeiro | luz como prisão: a lamparina não pode apagar | quem vigia a chama | os escribas, que contam as noites |

**Fala.** Uma ou duas marcas por conversa, nunca aula.

| Povo | Diz | Abençoa | Insulta | Não faz |
|---|---|---|---|---|
| Alder | "molhado": quem voltou estranho; "seco": quem nunca perdeu ninguém | "que a margem te segure" | "filho de valeta" | dizer nome de afogado dentro de casa |
| Aûre | "pesado": importante; "leve": sem crédito; "selado": resolvido | "que teu nome pese" | "moeda falsa" | quebrar selo alheio |
| Rugal | "fole": mentiroso que infla; "brasa": raiva contida; "escória": inútil | "que o ferro te reconheça" | "mão de manteiga" | assobiar na mina |
| Ukhur | "seco": cruel; "canal": caminho certo; "duna": promessa que anda | "que a água te encontre" | "boca de areia" | desperdiçar água diante de ancião |
| Derradeira | "contado": vivo; "faltando": sumido; "cova aberta": dívida antiga | "volta contado" | "nome apagado" | dormir sem dizer onde estará amanhã |
| Salmoura | "salgar": conservar e mentir bem; "maré baixa": verdade exposta | "que o lago te devolva" | "peixe de terra" | pesar sal escondido |
| Hrafir | "calado": perigo chegando; "remo": trabalho honesto; "gelo fino": palavra fraca | "que o corvo te veja" | "sem remo" | rir de quem o mar levou |

"Seco" quer dizer uma coisa em Aldermere e outra em Ukhumar. É de propósito: um forasteiro erra.

### Gente nova: como nasce

- **Tamanho:** 12 pessoas com nome por cidade, 16 em Aldermere e Aurelia. O resto é povo sem nome, com rotina.
- **Ficha curta:** o que quer hoje, o que esconde, a quem deve, o que faz quando o jogador mata alguém e o que carrega no corpo, que é o que deixa ao morrer.
- **Sem missão:** ninguém pede nada. A pessoa vende, ensina, mente, abriga, denuncia ou foge.
- **Nome na regra do povo**, e nenhum repetido do elenco antigo.

| Povo | Regra do nome | Exemplos (nome e papel) |
|---|---|---|
| Alder | nome curto e o lugar ou o juramento | Edric Vau-Velho, balseiro; Wenna do Terceiro Marco, guarda a lista; Osric Palha, fossa e esterco |
| Aûre | nome e casa; o endividado perde a casa | Livia Corvane, penhorista; Marcen Sem-Casa, voz penhorada; Tálio Verrane, corta mármore |
| Rugal | nome de uma pancada e a peça que fez primeiro | Brug Dobradiça, ferreira; Hald Cunha, escora de mina; Mog Três-Pregos, cozinha do turno |
| Ukhur | nome e a hora em que nasceu | Darime da Quinta, mede água; Farun da Véspera, perfumista; Sahet Sem-Hora, a sorteada |
| Derradeira | nome e quantas vezes voltou | Celso Duas-Voltas, guia; Nadir Nunca-Foi, escreve o livro; Bruna Uma-Volta, dona da estalagem |
| Salmoura | nome e o que conserta | Odila Remenda-Vela; Caio Conta-Voto, corretor; Mirta Pena-Dupla, cumpre a pena de quatro |
| Hrafir | nome e o barco | Sigrun do Lontra, carpinteira; Orm do Sem-Volta, sobreviveu sozinho; Yrsa do Corvo Pardo, diz a lei |

## 5. As origens

Só gente, sem raça fantástica. Origem muda corpo, rosto, voz de esforço, roupa inicial e como cada povo recebe o jogador. Nunca muda valor moral.

| Origem | Corpo | Atributos | Aguenta | Sofre |
|---|---|---|---|---|
| Alder | alto, ruivo, pele clara | +1 Vigor, +1 Presença, −1 Destreza | frio úmido | calor |
| Aûre | oliva, cabelo escuro ondulado, atlético | +1 Mente, +1 Presença, −1 Vigor | calor seco | frio extremo |
| Hrafir | muito alto, loiro, osso grande | +1 Força, +1 Vigor, −1 Mente | frio; perturbação do alto | calor; doença de brejo |
| Rugal | mais baixo, osso largo, testa forte, mão enorme | +2 Força, −1 Presença | veneno; trabalho longo | calor; nado longo |
| Ukhur | moreno, cabelo e barba negros, enxuto | +1 Mente, +1 Destreza, −1 Força | calor e sede; perturbação da fundura | frio |

**O que ajustei:** no pedido, Rugal ganhava +2, Hrafir e Ukhur +1, e Alder e Aûre dois +1. Agora toda origem soma +1. "Corpo" virou Força ou Vigor.

## 6. O sistema

### Atributos

Cinco, de 0 a 20, começando em 10. **Do 10 ao 16 rendem bem; do 16 ao 20, metade.**

| Atributo | Governa | Perícias |
|---|---|---|
| Força | dano corpo a corpo, carga | Combate, Carga, Arrombar |
| Destreza | custo da esquiva, tiro, silêncio | Furtividade, Esquiva, Arquearia, Fechaduras |
| Vigor | vida, fôlego | Vida, Fôlego, Resistência |
| Mente | preparo, conserto, leitura | Alquimia, Cura, Reparo, Coleta |
| Presença | preço, fama, medo | Blefar, Intimidar, Negociar |

**Medidas para a primeira prova.** São pontos de partida, a acertar jogando.

| Valor do atributo | 8 | 10 | 13 | 16 | 20 |
|---|---|---|---|---|---|
| Vida (Vigor) | 88 | 100 | 124 | 148 | 164 |
| Fôlego (Vigor) | 92 | 100 | 112 | 124 | 132 |
| Correndo sem parar | 55 s | 60 s | 67 s | 74 s | 79 s |
| Fôlego em luta contínua | 28 s | 30 s | 34 s | 37 s | 40 s |
| Dano (Força) | ×0,92 | ×1,00 | ×1,09 | ×1,18 | ×1,24 |
| Carga (Força) | 25 kg | 30 kg | 37,5 kg | 45 kg | 55 kg |

Os 60 s correndo e os 30 s em luta são os números que Felipe pediu em 25/12.

**Esquiva pela carga**

| Carga | Movimento | Protegido no giro | Fôlego com Destreza 10 e 20 |
|---|---|---|---|
| até 30% | passo rápido ou rolamento longo | 0,40 s | 20 e 15 |
| 30 a 70% | rolamento | 0,33 s | 24 e 18 |
| 70 a 100% | rolamento pesado | 0,22 s | 30 e 23 |
| acima de 100% | não rola, não corre | nada | |

### Nível, de 0 a 30

- **Sobe na fogueira, com Lume.** Cada nível dá 1 ponto de atributo.
- **Custo do nível n:** 100 × n^1,5, arredondado.

| Nível | 1 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Custo | 100 | 1.120 | 3.160 | 5.810 | 8.940 | 12.500 | 16.430 |
| Total gasto | 100 | 2.820 | 14.260 | 37.810 | 76.080 | 131.310 | 205.470 |

- **Falta medir quanto Lume uma hora de jogo rende.** Sem isso, o custo é só a forma da curva. Metas: nível 10 perto de 8 horas, 20 perto de 25, 30 perto de 60.
- Bicho fraco rende cada vez menos para quem subiu: repetir não compensa.

### Por que ninguém quebra o jogo

1. **Os pontos não chegam para tudo.** No nível 30 são 81 pontos, e o teto dos cinco atributos é 100.
2. **O topo é cerca de 2,5 vezes o começo**, não dez. A conta: Força e Vigor em 20 multiplicam dano e vida por 2,03; mesmo com dois talentos de 10%, que a lista abaixo nem tem, daria 2,49.
3. **Lobo continua perigoso.** Uma mordida que tira 9% da vida no começo tira 5,5% no nível 30. Quatro lobos ainda matam.
4. **A arma do começo serve até o fim.** Item muda alcance, peso, ritmo e tipo de dano. O conserto e a afiação têm limite.
5. **A sobrevivência não se vence.** Resistência no máximo segura 40% do desgaste, nunca tudo.

### Perícias

Cinco degraus, sem número: **cru, treinado, firme, mestre, lembrado**. O último quer dizer que outros falam de você.

- Sobem por **uso com risco**: a mesma fechadura, alvo ou freguês conta uma vez.
- Sobem também por **ensino**, que custa Lume, tempo ou confiança.
- **O atributo dá o teto:** 8 para treinado, 11 para firme, 14 para mestre, 17 para lembrado.

### Talentos

Um a cada 3 níveis: dez na vida inteira. Exigem perícia e atributo, nunca só nível. Mudam o que se pode fazer mais do que somam número.

| Atributo | Talentos propostos |
|---|---|
| Força | **Braço que não solta:** golpe pesado não é interrompido por golpe leve. **Peso do avô:** armadura de placa cansa menos. **Pé na porta:** arromba correndo, com barulho. **Mão trocada:** a arma das costas sai no meio da sequência |
| Destreza | **Passo de quem deve:** primeiro passo sem som. **Flecha guardada:** recupera flecha inteira do corpo. **Costas alheias:** ataque por trás pega em pé. **Queda ensinada:** cair rolando poupa a perna |
| Vigor | **Estômago de cerco:** come carne passada sem adoecer. **Fôlego de fundo:** mais tempo debaixo d'água. **Sono em pé:** descansa sentado, sem cama. **Casca:** a primeira ferida grave do dia não sangra |
| Mente | **Olho de boticário:** separa remédio de veneno antes de colher. **Remendo honesto:** conserta em campo sem perder material. **Dose certa:** tônico sem ressaca. **Ler o corpo:** vê a ferida do inimigo na postura |
| Presença | **Voz de portão:** um inimigo humano ferido pode se render. **Fiado:** a loja vende contra o seu nome. **Cara limpa:** blefe vale mesmo com fama ruim. **Nome que pesa:** povo de fora já ouviu falar |

### Os oito ofícios

Origem e treino, não gaiola: qualquer um aprende tudo depois.

| Ofício | Atributos | Benefício | Leva |
|---|---|---|---|
| Mercenário | +2 Força, −2 Mente | *novo:* humano hesita antes do primeiro golpe | espada curta, escudo de madeira, capa de chuva, 35 Lume |
| Caçador | +2 Destreza, −2 Presença | *novo:* lê rastro fresco | arco curto, 30 flechas, faca de esfolar, armadilha, 30 Lume |
| Erudito | +2 Mente, −2 Força | Negociar em treinado | pena, tinta, mapa, punhal, 100 Lume |
| Artífice | +2 Força, −2 Destreza | Reparo em treinado; item dura 15% mais | martelo, couro batido, pedra de amolar |
| Cavaleiro | **+2 Vigor, −2 Destreza** | *novo:* fama entre os Alder; dívida entre os Aûre | placas, espada longa, escudo de ferro |
| Arauto | +2 Presença, −2 Mente | lê corvo e céu: sabe do tempo e do perigo antes | machado curto, capa de lã, ponta de arpão |
| Druida | +2 Mente, −2 Vigor | Alquimia em treinado | foice, odre, semente rara, véu de areia |
| Coveiro | +2 Vigor, −2 Presença | aguenta doença e perturbação | pá, lamparina, manto |

**Mudei o Cavaleiro.** O pedido dava +2 Destreza e −2 Vigor a quem começa de placas: teria menos vida e fôlego que os outros debaixo da armadura mais pesada.

Conferido: as 40 combinações de origem e ofício somam os mesmos 51 pontos, com atributo entre 7 e 14.

## 7. Sobrevivência

Decide a rota, não só o inventário. Sem número: o corpo avisa.

| O que falta | O corpo mostra | Custa | Resolve |
|---|---|---|---|
| Comida | mão tremendo, passo curto | menos dano; depois, vida que não volta | comer; carne crua adoece |
| Água | voz rouca, tosse | fôlego volta devagar | beber; água de brejo adoece |
| Calor | encolhe, sopra as mãos | fôlego menor | fogo, roupa seca |
| Frescor | suor, passo arrastado | sede em dobro | sombra, água, véu |
| Sono | pisca, a cabeça cai | esquiva atrasa | dormir; café e tônico só adiam |
| Ferida | mão na ferida, sangue no chão | sangra, infecciona, atrai bicho | curativo limpo, costura |
| Doença | tosse, pele | um atributo cai enquanto durar | descanso e remédio certo |

**Dois limites em toda viagem:** a comida estraga e o peso cansa. Quem leva para dez dias anda como quem deve.

O Penitente não sente frio, fome nem sede, por decisão de 25/12. Não vence a sobrevivência, troca-a: só se cura em fogueira, reparo e Lume, a luz o queima em dobro e as portas se fecham.

## 8. A história sem missão

As 100 missões não voltam. O que elas contariam passa a estar parado no mundo, à espera de quem olhar.

| Antes | Agora |
|---|---|
| objetivo | um lugar visto de longe que dá vontade de ir |
| ato da história | faixa de perigo por região, lida no corpo e no equipamento de quem mora ali |
| recompensa de missão | o que o lugar guarda |
| escolha com consequência | matar, poupar, roubar, devolver, denunciar: o povo lembra e muda de porta, preço e fala |
| diário de tarefas | caderno que só guarda o que se viu e leu, sem ordem nem marca |
| final | não há; há o que o jogador deixou no mundo |

**Três faixas de perigo**

| Faixa | Níveis | Onde | O que se encontra |
|---|---|---|---|
| Estrada | 0 a 9 | Vale Afogado, Vila do Nevoeiro, arredores de Aldermere e Salmoura | ladrão, Vazio, matilha, ruína rasa |
| Terra funda | 10 a 19 | Ferrugal, Aurelia, Derradeira, Ukhumar e suas masmorras | ser do além, chefe, mercenário |
| Onde ninguém volta | 20 a 30 | gelo alto, fundo do lago, mausoléus, covis | rei, dragão, paladino |

Nada tranca a passagem. Quem for cedo encontra o corpo de quem tentou antes.

## 9. Saves

**Converter, não recomeçar.** Força vem de S, Vigor de E, Mente de I e Presença de C, com a diferença sobre 5 somada a 10. Destreza é a média de A e P. Sorte vira pontos livres. Nível acima de 30 volta como Lume. Ofício antigo vira o mais próximo: Guerreiro em Mercenário, Ladrão em Caçador, Bardo em Arauto, Bruxo em Erudito; Druida continua. A origem é escolhida ao abrir. O save antigo fica guardado em cópia.

## 10. Fases seguintes

| Fase | O que entra | Depende de |
|---|---|---|
| 2 | Corpos das cinco origens, homem e mulher, com os movimentos | sim a este documento |
| 3 | Atributos, nível, perícias, ofícios, talentos e conversão do save | medir o Lume por hora |
| 4 | Perturbação e fogueiras de contemplação | fase 3 |
| 5 | Gente nova, uma cidade por vez; **Aldermere primeiro**, com a forja sem anões | fase 2 |
| 6 | Auditoria: gente reciclada, anão escondido, sino que explica, número na tela | todas |

Saíram desta fila por já terem dono: criaturas, chefes, paladinos, reis, maldições, cavalo, itens, Lume e saque. Estão em [CONTINUAR.md](CONTINUAR.md). Esta frente só entrega a eles atributos, faixas e perturbação.

Cada fase traz prévia fora do jogo, e nenhum número de quadros por segundo é dito sem medir.

## 11. O que só Felipe decide

1. **Quem fica do elenco?** O pedido manda tirar todos. Depois dele, você aprovou Seu Tomé, e a gente da Vila do Nevoeiro e de Hrafnvik entrou no jogo. Recomendo manter esses e refazer o resto.
2. **Cavaleiro com +2 Vigor e −2 Destreza**, em vez do que estava escrito. Recomendo.
3. **O metal Lumen precisa de outro nome.** Com a moeda chamada Lume, "punhal de Lumen" confunde. Recomendo **claraço**: o mesmo metal que brilha e denuncia, sem mudar nenhum item.
