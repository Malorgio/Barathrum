# Inimigos e combate: fichas

Fase 2, 24/12/2026. Vem do [estudo dos vídeos](ESTUDO-INIMIGOS-COMBATE.md), aprovado por Felipe com **desenho próprio** das armaduras. **Só o Cavaleiro Errante está no jogo, na `main` desde 24/12** (o que entrou e o que falta: `previas/inimigos/LEIA.md`). Todo número é proposta: só a prévia e o teste no jogo confirmam.

## Régua

- **Tamanho no jogo:** medido no jogo em 25/12, o protagonista tem 2,05 m no topo da cabeça. Todo inimigo da prévia (corpo de 1,78 m) é multiplicado por `V8.REGUA`=1,15, um número só, em `src/v8/00b-regua.js`: corpo, arma, passada, raio e distâncias de decisão. Gundar fica fora (6,47 m).
- **Jogador na prévia:** 1,78 m, vida 100, fôlego 300, anda a 4 m/s, corre a 6,5 m/s, golpe leve de 0,46 s, esquiva de 0,52 s (mais longa com placa), aparar com janela de 0,3 s.
- **Pressa de quem corre (31/12):** as velocidades de corrida destas fichas são da prévia, com o jogador correndo a 6,5 m/s. No jogo ele corre a 8,4 desde 28/12, então quem corre é multiplicado por `V8.PRESSA`=8,4/6,4, em `src/v8/00b-regua.js`: matilha e bocas de fogo (trote e galope), urso, javali, assassinos, mercenários, caçador e os lobos, javalis e ursos do vale. Chão e movimento sobem juntos, para o pé não escorregar. Golpe, aviso, ronda, vazios, esqueletos, ogro e cavaleiro ficam como estão.
- **Tempos** em segundos: aviso (antecipação) · ativo · recuperação. **Dano** em % da vida cheia do jogador, sem armadura. **Fôlego** é o que o bloqueio cobra, em % do total.
- **Origem do tempo:** V1 a V4 são os vídeos do estudo; "próprio" é proposta sem referência em vídeo.

## Regras para todos

1. **Aviso mínimo de 0,45 s**, sempre visível no corpo. Fora da tela, um som avisa 0,5 s antes.
2. **Giro com passos.** Até 90° por segundo com couro, 60° com placa, e só na primeira metade do aviso. Depois a mira trava.
3. **Dano só quando a arma toca**, no tempo ativo. Encostar no corpo não fere.
4. **A recuperação não gira nem se cancela.** É a janela do jogador.
5. **Nunca o mesmo golpe três vezes.** O intervalo entre golpes varia de 0,6 a 1,8 s: nada de metrônomo.
6. **Fôlego do inimigo.** Ele também cansa: depois de um combo, recua com a guarda alta por 1,5 a 3 s.
7. **Bando:** no máximo dois atacam ao mesmo tempo, e nunca no mesmo instante (0,4 s de distância). Os outros têm papel: fechar saída, mirar, chamar, carregar.
8. **Quem está no chão não apanha.** Depois de derrubado, o jogador tem 0,5 s livres ao ficar de pé.
9. **Vida não substitui repertório.** Nenhum inimigo comum passa de 260 de vida.
10. **Fugir vale.** Todo inimigo tem limite de território e volta ao posto.
11. **O corpo fica.** Arma, escudo e elmo se soltam e podem ser pegos.

### Postura, defesa e ferida

| Assunto | Regra |
|---|---|
| Postura | cada golpe tira postura; volta 8 por segundo depois de 2 s sem apanhar. Sem barra: o corpo mostra, com guarda baixa e passo curto |
| Postura quebrada | joelho no chão por 2,2 s; o jogador pode dar um golpe forte |
| Bloquear | gasta fôlego, empurra 0,3 a 1,5 m e treme o escudo; sem fôlego, a guarda abre por 1,2 s |
| Bater em escudo | a arma do jogador fica baixa por 0,35 s (V4) |
| Aparar | só arma de uma mão e só onde a ficha diz; errar custa 0,6 s aberto |
| Esquiva por peso | couro rola em 0,6 s (V2); malha, 0,7 s; placa dá passo lateral de 0,45 s e paga mais 0,35 s |
| Cabeça | dano × 1,5 sem elmo; com elmo fechado, × 1,1, e tonteia com arma de impacto |
| Braço da arma | três golpes: dano dele cai 25% |
| Perna | três golpes: anda 30% mais devagar e perde a investida |
| Sangramento | corte sem placa sangra 1 por segundo por 8 s; pano estanca |
| Placa contra corte | tira 60% do corte, 35% da estocada, 10% do impacto. Junta e axila não são cobertas |

### Estados

Rotina → **alerta** (para, vira a cabeça, 1 a 2 s) → **investiga** (vai até o som, 8 a 15 s) → **aproxima** → **luta** → **recua ou reagrupa** → **foge, rende-se ou morre** → **volta ao posto** (andando, nunca teleportado).

## Onde cada um vive

| Lugar | Moram ali | Raros |
|---|---|---|
| Aldermere, a das Torres | Cavaleiro (rota do sino), patrulha | O que Anda na Névoa |
| Aurelia, a Imperial | Cavaleiro (rota da vinha), Destacamento, Duelista | — |
| Ferrugal, a da Forja | Cavaleiro (rota da mina), Brutamontes, Desertor | Anjo de Cinza |
| Ukhumar, a do Zigurate | Lanceiro de fronteira, Caçador de recompensa | Boca do Fundo |
| Derradeira, a da Fronteira | Destacamento, Desertor, Vazio de armadura | Pastor de Ossos |
| Salmoura, a do Sal | Assassinos, Vazio afogado | Santo Afogado |
| Hrafnvik, a dos Corvos | Cavaleiro (rota do corvo), Caçadores | Corvo de Boca Humana |
| Vila do Nevoeiro | Assassinos | Coisa do Telhado, Cavaleiro sem Rosto |
| Vale Afogado e charcos | Vazios | Mãe do Charco |
| Montanha dos monges | nenhum bando; só peregrinos | Cavaleiro sem Rosto |
| Interior profundo | Vazio esquelético | Filho da Boca, Boca do Fundo |
| Camalote, Mesuviel, Terapoli | **em aberto:** ainda não há ficha desses lugares no projeto. Sugestão: Caçadores em Camalote, Mercenários em Terapoli, nada em Mesuviel até o lugar existir | — |

O Vazio nunca divide vale com patrulha: soldado queima charco.

## 1. Cavaleiro Errante

**Primeira prévia.** Peregrino de armadura completa, brasão raspado, que anda de cidade em cidade. Duelo limpo.

| Medida | Valor | Medida | Valor |
|---|---|---|---|
| Altura | 1,86 m, 1,92 m com elmo | Vida | 240 |
| Massa | 82 kg, mais 34 kg de ferro | Postura | 100 |
| Anda / avança / corre | 1,3 / 2,1 / 4,2 m/s | Dano por golpe | 14 a 34% |
| Visão | 24 m à frente, 110°; viseira baixa: 80° | Audição | fraca: 9 m |

**Rotina.** Anda de dia pela estrada, para em poço, igreja, ponte e cemitério. Tira o elmo para beber, reza de pé, dorme sentado contra um muro com a espada no colo. **Não ataca quem passa.** Desafia quem saca arma, quem fecha a ponte ou quem mexe em túmulo.

**Território.** 40 m em volta do altar, da ponte ou do poço onde parou. Não passa dali e não persegue. Dá as costas só depois de o jogador sair.

### Armadura, de baixo para cima

Desenho próprio, base em arnês de campanha do século XV. Peso total estimado: 34 kg.

| Peça | Material e cor | Desgaste | kg |
|---|---|---|---|
| Gibão acolchoado | linho cru, ocre sujo, aparece em axila, cotovelo e barra | graxa e suor na gola | 3,5 |
| Malha | anéis de ferro em axila, virilha e saia | anéis faltando no lado esquerdo | 6 |
| Peitoral e costas | aço escuro, aresta central, uma lâmina no ventre | amassado fundo no lado do coração, martelado de volta | 6,5 |
| Gorjal | três lâminas | ferrugem na borda | 1 |
| Espaldar esquerdo | maior, com guarda-pescoço | cortes de espada | 1,8 |
| Espaldar direito | menor, para erguer o braço | polido pelo uso | 1,2 |
| Braçais, cotoveleiras, manoplas | aço; dedos em lâminas | couro da palma gasto | 3,5 |
| Saia de lâminas e duas escarcelas | aço, presas por correia | uma correia trocada por corda | 2,5 |
| Coxotes, joelheiras, grevas, sabatões | aço; barro até a canela | risco de pedra na ponta do pé | 6,5 |
| Elmo com viseira | aço, crista baixa, fenda única | brasão raspado na testa | 2,6 |
| Cinto, bainha, bolsa | couro | nó no lugar da fivela | 1 |
| Capa | lã, vinho escuro quase preto | rasgada e molhada na barra; cobre só as costas | 2 |

**Armas.** Espada de armar gasta (0,95 m) e escudo de madeira com borda de ferro, pintura raspada. Pesos à parte: 1,3 e 3,2 kg.

**Silhueta.** Um ombro mais alto que o outro, capa só atrás, elmo em cunha.

### Golpes

| Golpe | Origem | Aviso | Ativo | Recuperação | Alcance | Dano | Fôlego | Resposta |
|---|---|---|---|---|---|---|---|---|
| Corte de cima | V1, golpe A | 0,54 | 0,23 | 0,74 | 2,3 m | 20 | 14 | esquiva, bloqueio; **dá para aparar** |
| Três tempos: 1º | V1, golpe A | 0,54 | 0,23 | 0,32 | 2,3 m | 16 | 12 | bloqueio; dá para aparar |
| Três tempos: 2º | V4 | 0,45 | 0,25 | 0,30 | 2,4 m | 16 | 12 | bloqueio |
| Três tempos: 3º, **atrasado** | V1, golpe B | 1,18 | 0,26 | 1,08 | 2,5 m | 26 | 22 | esperar: quem rola cedo apanha |
| Vertical pesado | V1, golpe B | 1,38 | 0,24 | 1,35 | 2,5 m | 34 | 35 | passo lateral; não dá para aparar |
| Avanço com escudo | próprio | 0,60 | 0,45 | 0,80 | 2,5 m (corpo anda 1,5 m) | 14, derruba sem guarda | 30 | sair do eixo |
| Chute | próprio | 0,45 | 0,10 | 0,60 | 1,3 m | 6, abre a guarda | 25 | recuar; castiga escudo parado |
| Pomo | próprio | 0,45 | 0,08 | 0,50 | 1,0 m | 9, tonteia 0,6 s | 10 | não colar nele |
| Aparar e responder | próprio | guarda baixa por 0,7 | 0,30 | 0,60 | 1,8 m | 30 | — | não atacar quando ele baixa o escudo de propósito |
| Recuo com escudo | próprio | — | — | 1,5 a 3 | — | — | — | pressionar: ele não recupera fôlego apanhando |

**Tática.** Mede a distância em círculo por 2 a 3 s, com o escudo alto (V4). Colado: pomo ou chute. A 2 m: três tempos. A 2,5 m: escudo. Longe: espera. O pesado só vem se o jogador ficar parado.

**Por vida.** Abaixo de 50% larga o escudo rachado e usa a espada com as duas mãos: aviso 0,1 s mais curto, mas sem bloqueio. Abaixo de 15% apoia a espada no chão uma vez: **poupar é possível**, e ele vira contato na estrada.

**Reações.** Leve 0,35 s, só a região · pesada 0,7 s, um passo atrás · postura quebrada 2,2 s · derrubado 5,4 s: dois passos perdidos, senta, bate as costas, vira, fica de quatro e sobe apoiado na espada · morte 3,9 s: joelho, tenta subir, não consegue, solta escudo e espada, tomba de bruços; a capa assenta depois (V1).

**Não chama ajuda. Não foge.** **Saque:** espada, escudo, uma peça da armadura (a que não foi quebrada), 8 a 20 de prata, uma carta ou lembrança de quem ele procura.

| Rota | Marca | Diferença |
|---|---|---|
| Sino, Aldermere | badalo sem voz no cinto | para a cada sino; luta mais paciente |
| Vinha, Aurelia | pano vinho no braço | mais estocada, menos escudo |
| Mina, Ferrugal | aço com fuligem, maça | menos alcance, quebra mais postura |
| Corvo, Hrafnvik | pele no ombro, machado | escudo redondo, avanço mais longo |

**Som, a pedir a Felipe:** passo de sabatão em terra e pedra, lâmina contra lâmina ao andar, respiração dentro do elmo, corte no ar, metal em madeira, metal em metal, queda com ferro. Nada escolhido ainda.

## 2. Vazios

Mortos que andam. Lentos, vazios de vontade, presos ao lugar onde afundaram.

No jogo desde 24/12, num charco do Vale Afogado: Esfarrapado (vida 75, postura 28), Ossada (45 e 15) e Soldado (110 e 45). Detalhes em `previas/inimigos/vazio/LEIA.md`.

| Variante | Altura | Massa | Vida | Postura | Anda / investe | Dano |
|---|---|---|---|---|---|---|
| De armadura, escudo quebrado | 1,72 m | 85 kg | 110 | 45 | 0,8 / 2,2 m/s | 14 |
| Afogado inchado | 1,75 m | 120 kg | 140 | 60 | 0,6 / 1,6 m/s | 16 |
| Esquelético | 1,70 m | 30 kg | 45 | 15 | 1,0 / 2,8 m/s | 10 |
| Preso em raiz | 1,2 m acima da lama | — | 80 | — | não anda | 12 |

**Corpos da prévia:** Soldado é o de armadura, Ossada é o esquelético; Esfarrapado, de pele e osso, ainda não tem números próprios. O inchado e o preso em raiz não têm corpo na versão atual.

**Visão** 7 m, turva; **audição** 14 m: o som da lama os chama. **Rotina:** andam em volta do lugar onde morreram; de dia, parados com água na cintura. **Território:** 25 m, só no charco.

| Golpe | Aviso | Ativo | Recuperação | Dano | Leitura |
|---|---|---|---|---|---|
| Agarrão de dois braços | 0,90 | 0,30 | 1,40 | 18 | braços abertos, passo atrás solta |
| Golpe descendente | 0,80 | 0,15 | 1,30 | 16 | a arma crava na lama |
| Investida tropeçando | 0,60 | 0,70 | 1,60 | 12 | cai se errar |
| Cuspe de lama e bile | 0,70 | 0,20 | 0,90 | 4, suja a vista por 3 s | cabeça vai para trás |
| Agarrar tornozelo, caído | 0,50 | 0,20 | 1,00 | 6, prende 0,8 s | mão sai da lama com bolha antes |

**Tática:** nenhuma. O perigo é o número e a lama: ela corta a velocidade do jogador em 40%. **Levanta uma vez** depois de cair, salvo se a cabeça ou as pernas foram destruídas ou queimadas. **Ajuda:** não chama; o barulho atrai. **Fuga:** só de fogo, 4 m. **Morte:** desaba e afunda devagar. **Saque:** ferrugem, moeda antiga, fivela, às vezes o nome dele.

## 3. Assassinos de Emboscada

Bando de quatro a seis. Couro escuro, pano no rosto, adaga, machadinha, rede, corda e besta curta.

| Medida | Valor | Medida | Valor |
|---|---|---|---|
| Altura / massa | 1,65 a 1,78 m / 65 kg | Vida / postura | 60 / 25 |
| Anda / corre | 1,6 / 5,8 m/s | Visão / audição | 26 m / 20 m |

**Rotina:** acampam sem fogo a 200 m da estrada, vigiam em turnos, vendem na vila de dia, de cara limpa. **Território:** 120 m de estrada, com árvore ou beco. **Sinal antes:** pássaro cala, galho quebra, sombra onde não devia. Sempre um dos três, 4 a 8 s antes.

| Golpe | Origem | Aviso | Ativo | Recuperação | Dano |
|---|---|---|---|---|---|
| Corte rápido e recuo | V2 | 0,45 | 0,10 | 0,40 | 11, sangra |
| Dois cortes | V2 | 0,45 | 0,10 + 0,10 | 0,55 | 9 + 9 |
| Salto com adaga | V2 | 0,55 | 0,45 | 0,80 | 20 |
| Rede | próprio | 0,70 | 0,40 | 1,20 | 0, prende a perna 2 s; corta-se golpeando |
| Besta curta, de perto | próprio | 0,80 | 0,05 | 2,60 recarga | 22 |
| Cinza no rosto | próprio | 0,50 | 0,20 | 0,70 | 0, solta a trava de alvo por 2,5 s |
| Golpe nas costas | próprio | 0,60 | 0,10 | 0,60 | 26, só se o jogador está ocupado |

**Tática:** um atrai, dois fecham pelos lados, um fica alto. **Fuga:** com dois caídos, somem. Se caiu o chefe, um volta para puxar o corpo. **Ajuda:** assobio curto. **Morte:** silenciosa, mão na ferida. **Saque:** adaga, rede, 5 a 15 de prata, o que roubaram.

## 4. Destacamento de Soldados

Cinco: escudeiro, lanceiro, besteiro, sargento com corneta e carregador.

| Papel | Vida | Postura | Anda / corre | Golpe principal (aviso · ativo · rec.) | Dano |
|---|---|---|---|---|---|
| Escudeiro | 120 | 70 | 1,3 / 4,4 m/s | empurrão 0,50 · 0,15 · 0,70; espada curta 0,50 · 0,12 · 0,50 | 8 / 13 |
| Lanceiro | 95 | 40 | 1,4 / 4,8 m/s | estocada 0,60 · 0,12 · 0,65, alcance 3,2 m | 17 |
| Besteiro | 75 | 30 | 1,4 / 5,0 m/s | tiro 1,10 com ordem em voz alta; recarga 3,2 | 24 |
| Sargento | 130 | 60 | 1,4 / 4,8 m/s | espada 0,48 · 0,13 · 0,55; corneta 1,50 | 16 |
| Carregador | 50 | 20 | 1,2 / 5,4 m/s | não luta: foge com a comida | — |

Altura de 1,68 a 1,82 m; 70 a 85 kg, mais 12 a 20 kg de equipamento. **Visão** 30 m; **audição** 16 m. **Rotina:** ronda de dia, fogueira e turno de noite, sopa às seis. **Território:** a estrada entre dois postos.

**Formação:** escudo à frente, lança 1,2 m atrás por cima do ombro, besta no alto. Parede avança a 0,9 m/s; em campo aberto vira semicírculo. **O lanceiro nunca passa do escudo.** **Sargento morto:** recuam de costas, juntos. **Corneta:** chega reforço em 90 s, se ela tocar até o fim.

**Por provisão:** atacam carroça, aldeia menor ou acampamento quando o posto está com fome. O jogador pode **negociar, entregar, lutar ou seguir o rastro** até o posto. Matar patrulha sobe preço, dobra guarda e tira confiança da cidade. **Rendem-se** abaixo de 25% de vida, se o sargento caiu. **Saque:** uniforme (usar é crime), virotes, ração, ordem escrita.

## 5. Mercenários

Lutam por preço. Cada um tem **patrão, valor e limite**, e o jogador pode saber os três perguntando.

| Tipo | Vida | Postura | Golpe que o define (aviso · ativo · rec.) | Dano | Preço para abrir caminho | Limite |
|---|---|---|---|---|---|---|
| Espadachim de estrada | 110 | 45 | três cortes 0,45 · 0,12 · 0,50 | 14 | 25 de prata | 40% de vida |
| Brutamontes de machado | 190 | 90 | machado seguro no alto 1,10 · 0,15 · 1,20 | 34 | 60 | 20% |
| Lanceiro de fronteira | 105 | 45 | estocada dupla 0,55 · 0,12 · 0,60 | 16 | 30 | 40% |
| Besteiro profissional | 80 | 30 | tiro 0,90; escudo de pé no chão; recarga 2,8 | 26 | 40 | se alguém chega a 4 m |
| Escudeiro de aluguel | 140 | 80 | guarda e empurrão 0,50 · 0,15 · 0,70 | 9 | 20 | quando o contratante cai |
| Caçador de recompensa | 130 | 55 | laço 0,70 · 0,30 · 1,00 e maça | 15 | o dobro da recompensa | não mata: quer vivo |
| Desertor | 90 | 35 | terra nos olhos 0,45 · 0,15 · 0,60 | 13 | comida | 50%, foge |
| Duelista de cidade | 100 | 40 | estocada 0,45 · 0,08 · 0,45; apara e responde | 18 | não aceita em público | primeiro sangue |

Altura de 1,66 a 1,98 m (brutamontes); 65 a 120 kg; andam a 1,4 m/s e correm de 4,2 a 5,6 m/s. **Visão** 25 m; **audição** 15 m. **Rotina:** taverna, mural de contrato, escolta. **Patrão morto:** foge, negocia ou troca de lado. **Pago:** abre caminho e avisa do próximo. **Humilhado:** volta em 3 a 6 dias com dois amigos. **Morte:** xinga, pede água; não é igual ao soldado. **Saque:** contrato com o nome do patrão.

## 6. Caçadores dos Bosques

Dupla ou trio, com cão ou corvo de aviso. Lã verde e marrom, arco longo, faca.

| Medida | Valor | Medida | Valor |
|---|---|---|---|
| Altura / massa | 1,70 a 1,84 m / 72 kg | Vida / postura | 70 / 25 |
| Anda / corre | 1,5 / 5,6 m/s | Visão / audição | 45 m / 30 m, contra o vento 12 m |

**Rotina:** armam laço ao amanhecer, conferem ao meio-dia, dormem em abrigo de galho. **Território:** o bosque, com marca de faca na casca.

| Ação | Origem | Aviso | Recuperação | Dano |
|---|---|---|---|---|
| Tiro de aviso, no chão | próprio | 1,20 | — | 0 |
| Tiro mirado | V4, mão na aljava | 1,30 | 1,10 | 20, sangra |
| Flecha pesada | próprio | 1,80 | 1,60 | 28, tira 45 de postura |
| Faca, só encurralado | próprio | 0,45 | 0,55 | 9 |
| Laço, sino de fio, buraco coberto | próprio | visível a 3 m | — | prende 1,5 s; avisa; 15 |

**Tática:** depois de **dois tiros, troca de árvore**. Nunca vem para perto. Um atira enquanto o outro se move. **Contra-jogo:** escudo, zigue-zague, tronco, seguir flecha e pegada. **Negocia** por carne, prata ou serviço. **Ajuda:** cão late, corvo levanta. **Fuga:** abaixo de 50%, para o fundo do mato. **Saque:** flechas inteiras, pele, mapa de laços.

## 7. Criaturas do Nevoeiro

Raras: **uma por território**, vista de longe antes de atacar. Nenhum dos vídeos serve de referência; cada uma precisa de estudo próprio antes da prévia. Nenhuma dá poder. Medo de luz, fogo, sino e prata é físico.

| Criatura | Corpo e tamanho | Sinal | O que faz | Ponto fraco | Custo de ver de perto | Deixa |
|---|---|---|---|---|---|---|
| **O que Anda na Névoa** | quatro pernas finas de 5 m, torso pequeno, sem rosto | passo pesado sem dono, névoa parada | pisa (aviso 1,2), espera imóvel 40 s | tornozelo; sino o faz parar | dor de ouvido por um dia | tendão longo |
| **Mãe do Charco** | 3 m de largura, metade na lama, cobre crias no dorso | choro de criança, sapos calam | puxa para baixo (0,9), manda as crias | calor; sai da água fervida | febre | gordura que não apaga |
| **Corvo de Boca Humana** | 1,1 m de altura, boca de gente no peito | repete a última fala do jogador | bica olho (0,6), chama outros inimigos com a voz deles | asa molhada | os NPCs ouvem a voz do jogador onde ele não esteve | dentes |
| **Santo Afogado** | 2,3 m, vestes de pedra e craca | sino debaixo d'água | abraço (1,1), água sobe em volta | craca das costas | sal na boca, sede em dobro | relicário quebrado |
| **Cavaleiro sem Rosto** | 1,95 m, armadura que ninguém forjou, elmo aberto e liso por dentro | passo igual ao do jogador, atrasado | luta com os golpes que o jogador mais usa | erra quando o jogador muda de hábito | não se reconhece no espelho d'água por um dia | placa sem solda |
| **Coisa do Telhado** | 1,6 m, braços de 2,4 m, telhas presas na pele | telha que cai, chaminé tapada | agarra de cima (0,8) | não desce ao chão iluminado | medo de NPC: portas fechadas | chave de quem sumiu |
| **Pastor de Ossos** | 2,6 m, curvado, conduz Vazios com cajado | sineta de rebanho sem rebanho | junta e move Vazios; quase não luta | sem o rebanho, foge | Vazios seguem o jogador por uma noite | sineta |
| **Boca do Fundo** | abertura de 4 m no chão, dentes de pedra | chão morno, vento que entra | fecha (1,0), inclina o piso | escora de viga a trava aberta | cicatriz | acesso ao que ela tapa |
| **Anjo de Cinza** | 2,8 m, asas de fuligem compacta, queima por dentro | cinza caindo sem fogo | varre (0,9), sufoca | água o endurece e racha | tosse por três dias | carvão que dura |
| **Filho da Boca** | 1,3 m, sem olhos, corre de quatro | arranhão ritmado na pedra | ataca em par, prende e chama | cega-se com som alto | sonha com o fundo | mapa de unhas na parede |

## 8. Cavalo

Animal de trabalho, não veículo. Vem **por último**: o jogo não tem montaria.

| Tipo | Altura na cernelha | Massa | Passo / trote / galope | Carga | Medo |
|---|---|---|---|---|---|
| Aldeia | 1,35 m | 320 kg | 1,5 / 3,0 / 8,5 m/s | 80 kg | alto |
| Carga | 1,60 m | 700 kg | 1,4 / 2,8 / 7,0 m/s | 160 kg | baixo |
| Viagem | 1,50 m | 450 kg | 1,7 / 3,6 / 11 m/s | 110 kg | médio |
| Guerra | 1,58 m | 560 kg | 1,6 / 3,5 / 10,5 m/s | 140 kg | baixo; teme criatura |

| Movimento | Referência no V4 | Proposta |
|---|---|---|
| Montar | 0:13,9–0:15,1, 1,2 s | 1,2 s; com placa, 2,0 s |
| Desmontar | 0:51,1–0:52,4, 1,3 s | 1,3 s; com placa, 1,8 s |
| Galope | 0:17,8–0:49, ciclo de 0,6 s | 0,6 s; cansa em 90 s |
| Virar parado | 0:15,3–0:15,9, 0,6 s | 1,2 s, com passos |
| Parar do galope | 0:49,4–0:50,3, 0,9 s | 1,4 s, garupa baixa |
| Trote, recuo, susto, empinar, combate, queda, cuidado | **não confirmado** | falta outra referência |

**Arreio:** manta, sela, barrigueira, estribo, cabeçada, freio, rédea, peitoral, alforje, bainha. Só o de guerra leva testeira de ferro. **Fôlego:** passo o dia todo; trote 25 min; galope 90 s. **Fome** 8 kg de feno por dia; **sede** 30 litros; sem isso perde um terço do fôlego. **Confiança** de 0 a 100: sobe com comida, escova e ferida tratada; cai com espora, fome e fogo. **Chamar:** assobio com alcance de 120 m, e ele vem andando, se confia. **Medo:** Vazio 15 m, fogo 8 m, sino perto, criatura 40 m: para, recua e, sem confiança, derruba. **Ferido:** foge ou deita. **Morto:** não volta; a carga fica onde caiu.

## Ordem das prévias

| Ordem | Peça | Por quê |
|---|---|---|
| 1 | Cavaleiro Errante | tem mais referência e define o peso dos outros |
| 2 | Vazio de armadura, em três corpos (Esfarrapado, Ossada, Soldado) | tutorial; reaproveita peças enferrujadas; vem em bando |
| 3 | Escudeiro e lanceiro | primeira dupla: prova a formação (prévia e luta aprovadas; no jogo e na `main` desde 24/12) |
| 4 | Caçador | prova a distância (prévia de 24/12, em `previas/inimigos/cacador/`; prévia e luta aprovadas; no jogo e na `main` desde 24/12) |
| 5 | Assassinos | prova o bando (prévia de 24/12, em `previas/inimigos/emboscada/`; aprovada em 24/12; luta aprovada por Felipe em 25/12; no jogo e na `main` desde 25/12) |
| 6 | Mercenários | prova preço e limite (prévia de 25/12, em `previas/inimigos/mercenarios/`: brutamontes de machado, duelista de cidade e caçador de recompensa; prévia aprovada por Felipe em 25/12; no jogo desde 25/12, na estrada de Aurelia; luta aprovada e ligado no jogo normal em 25/12, com o sim de Felipe) |
| 7 | O que Anda na Névoa | primeira criatura, com estudo próprio (estudo e prévia de 25/12 em `previas/inimigos/nevoa/`; prévia aprovada por Felipe em 25/12; luta no jogo feita em 25/12, numa baixada a 970 m de Aldermere, aprovada por Felipe e ligada no jogo normal em 25/12) |
| 8 | Cavalo | maior de todos (prévia de 25/12, em `previas/inimigos/cavalo/`: aldeia, viagem, carga e guerra; aprovada por Felipe em 25/12; ligado no jogo normal em 25/12, com o sim dele) |

Uma por vez. Cada uma espera o sim de Felipe.

## Dúvidas para Felipe, sem pressa

- **Camalote, Mesuviel e Terapoli** não têm ficha no projeto. São lugares novos?
- O **Cavaleiro sem Rosto** copia os hábitos do jogador. Fica no limite do "sem magia": pode ser ofício e observação, ou pode ser demais.
