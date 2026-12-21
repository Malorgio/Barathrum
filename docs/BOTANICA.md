# Botânica e alquimia: diagnóstico e proposta

20/12/2026. As fases 3 a 5 estão no jogo (`src/v8/89c-flora.js` e `src/v8/89d-herbario.js`; prévias `previas/39-flora-no-chao.jpg` e `previas/40-herbario.jpg`); o resto da proposta ainda não.

## O que existe

| Planta | Onde | Regra | Uso |
|---|---|---|---|
| "Erva" | plantação a oeste (dois pontos), o Círculo Ancestral, restos de inimigos, mina | ponto fixo que volta em 60 a 90 segundos, ou sem limite | vale como curativo |
| "Erva medicinal" | mesma plantação | sem limite; só custa fadiga | venda (13 cobres) |
| "Erva rara" | Círculo Ancestral | volta em 90 segundos | é a mesma erva, contada em dobro |
| Erva amarga | plantação | uma vez, na missão | entrega à benzedeira |
| "Cogumelos" | dois bosques | metade de chance a cada gesto | sopa, venda (11 cobres) |
| "Frutos" | dois bosques | idem | ração, venda (8 cobres) |
| Capim, trigo, couve, árvores | mapa inteiro | decoração | nenhum |

- Nenhuma planta tem modelo próprio no chão: colhe-se um ponto invisível.
- Há 2 receitas com planta: remédio (2 ervas) e sopa. Nenhuma tem erro, toxicidade, duração ou contraindicação.
- A estação muda preço e rendimento, mas não o que nasce. Hora e chuva não mudam nada.
- As 4 doenças (febre, infecção, mal do pântano, tosse) somem com o mesmo remédio.
- Comida já estraga por dia; erva não.
- Compram planta: Marta, Mestra Iria, Tobias e Bento. Preço varia por estoque, estação e clima. Só existe um mercado; ainda não há outra cidade construída.

## Proposta

**Catálogo: 18 espécies.** As 12 primeiras cabem no mapa de hoje.

| Espécie | Lugar | Quando | Raridade | Cru | Preparado | Preço-base |
|---|---|---|---|---|---|---:|
| Fecha-cedo | beira de estrada | dia; fecha antes da tempestade | comum | avisa o tempo | chá contra a tosse | 3 |
| Mel-de-sino | praça e hortas | colheita | comum | engana a fome | mel com cera para ferida | 5 |
| Branca-de-cova | cemitério | madrugada | incomum | sono leve | durma melhor, acorde lento | 14 |
| Amarga | plantação | o ano todo, com dono | comum | náusea | baixa a febre | 6 |
| Pano-verde | margem do lago | degelo | comum | estanca pouco | curativo que não infecciona | 7 |
| Salsa-d'água | margem do lago | degelo | incomum | boa | limpa a sede ruim | 9 |
| **Salsa-do-afogado** | ao lado da anterior | degelo | incomum | **veneno** | veneno de lâmina | 22 |
| Orelha-de-viúva | tronco morto | depois da chuva | comum | comida | sopa | 8 |
| **Orelha-fria** | tronco morto à sombra | depois da chuva | incomum | **veneno lento** | isca para fera | 15 |
| Raiz-de-ferro | montanha | inverno | rara | amarga | fôlego; cobra do coração | 34 |
| Resina de pinho | bosque | o ano todo | comum | cola | vela, tocha, incenso | 6 |
| Pálida do Círculo Ancestral | entre as pedras | madrugada, 3 por estação | lendária | nada | ver na névoa; ela também vê você | 140 |
| Febre-do-brejo, capim de enxofre | Brejo | com o bioma | — | — | mal do pântano | — |
| Musgo de brasa, flor de cinza | Brasal | com o bioma | — | — | frio, queimadura | — |
| Cristaleira, sombra-de-pedra | Salar, Ossada | com o bioma | — | — | sede, calor | — |

**Parecidas com veneno.** Salsa-do-afogado tem talo com mancha escura e cheira a lodo; orelha-fria não tem anel e a seiva escurece. O sinal está sempre no modelo. Quem aprendeu passa a lê-lo também no herbário.

**Regras**
1. Mancha com número: colhida, mostra talo cortado e volta em dias ou na estação seguinte.
2. Colher tem gesto, ferramenta e cuidado; correndo, estraga.
3. Herbário no bestiário: forma, depois nome, depois efeito e perigo. Aprende-se com Quitéria, Ymra, Iria, livro ou erro.
4. Preparos na fogueira, na cozinha da taverna e na bancada da benzedeira: secar, ferver, moer, misturar com gordura, sal ou cera.
5. Todo efeito tem duração, toxicidade acumulada e contraindicação com doença, frio ou fome.
6. Fresca estraga em 2 dias, seca dura 12, preparada vale mais e pesa menos.
7. Veneno em gente tem testemunha e reputação.
8. Preço por cidade só entra quando a segunda cidade existir; até lá, por comprador, estação e doença na vila.

Limite: uma chamada de desenho por espécie visível, até 6 por quadro, até 1 ms.

| Fase | Estado |
|---|---:|
| 1. Auditoria | 100% |
| 2. Bíblia da flora | 100%, aprovada |
| 3. Plantas no mundo | 100% |
| 4. Colheita e rebrota | 100% |
| 5. Herbário | 100% |
| 6. Preparos | feito no código, sem teste no jogo |
| 7. Efeitos | feito no código para os oito preparados de cura e comida, sem teste no jogo |
| 8. Veneno com testemunha | feito no código, sem teste no jogo |
| 9 e 10 | 0% |

## O que entrou nas fases 3 e 4

- **Doze espécies no chão**, cada uma com modelo próprio: as doze primeiras do catálogo. As do Brejo, do Brasal, do Salar e da Ossada esperam os biomas.
- **Lugar, estação e hora**: 55 manchas espalhadas pelo mapa. A espécie some fora da estação dela. Branca-de-cova e Pálida só se colhem de madrugada; Fecha-cedo fecha à noite e quando vem tempestade; os fungos só aparecem no dia seguinte à chuva. Fora da hora, a planta pode ser examinada, mas não colhida.
- **Mancha com número**: cada mancha tem de 2 a 4 plantas. A colhida vira talo cortado e volta depois de 2 a 6 dias, conforme a espécie. As Pálidas renascem só quando a estação vira.
- **Colher**: a colheita cansa um pouco e tem uma pausa entre uma planta e outra. Correndo, a planta se perde. Na primeira vez, a mensagem descreve o sinal da planta. Colher a Amarga de dia pode ser visto por alguém.
- **Mercadoria**: cada espécie entra na mochila com peso, preço e ícone próprios. Fresca dura 2 dias; resina e raiz-de-ferro, 12. A feirante compra todas; a Mestra Iria compra as que curam.
- **Desempenho**: uma chamada de desenho por espécie, e só para as espécies com mancha a menos de 90 m. Medido: 60 FPS nos campos do sul e no bosque morto; praça da vila 38,9 (antes, entre 31 e 35).
- **Save**: guarda quanto sobrou em cada mancha, quando foi colhida e o último dia de chuva. Testado: colher, salvar e recarregar mantém tudo.
- **Limitações**: os modelos são simples, de poucas partes. Ainda não há preparo nem efeito ao comer; isso é das fases 6 e 7.

## O que entrou na fase 5

- **Herbário dentro do bestiário**: um quarto grupo, "Plantas", com as doze espécies. Cada ficha tem gravura feita do próprio modelo do chão e cinco campos: forma, onde e quando, o que vale, efeito e perigo.
- **Três degraus**: 1, forma (olhou ou colheu uma vez); 2, nome (colheu três vezes); 3, efeito e perigo (alguém ensinou). Cada campo só aparece no degrau dele; antes disso, a ficha diz o que falta fazer.
- **O nome é o que você sabe**: antes do degrau 2, a planta aparece pela forma ("flor amarela rente ao chão") no chão, na mensagem da colheita, na mochila e na banca. A partir do 2, pelo nome.
- **As parecidas enganam**: até alguém ensinar, a salsa-do-afogado se chama "salsa-d'água" e a orelha-fria se chama "orelha-de-viúva", em todo lugar. No herbário ela só aparece depois de vista, e com o nome errado. O sinal continua no modelo, e a feira paga mais por ela.
- **Quem ensina**: Dona Quitéria (flores, amarga e as salsas), Mestra Iria (o que cura e as salsas; cobra 10 cobres) e Ymra (fungos, raiz, resina e a Pálida). Na conversa, "Mostrar uma erva" lista o que está na mochila. Quitéria e Ymra ficam com uma planta como pagamento. Quem ensina uma das parecidas ensina as duas. Ninguém ensina a quem tem a relação muito ruim com ela.
- **Save**: o degrau fica em `eco.know` (chaves `h:<espécie>`), que o save já guardava. Testado: aprender, salvar, zerar e recarregar devolve o degrau. Novo jogo começa sem nada.
- **Desempenho**: nada roda por quadro. A gravura é desenhada uma vez, ao abrir a ficha.
- **Ainda não**: aprender por livro e por erro (comer a planta errada). O erro depende dos efeitos da fase 7.

## O que entrou na fase 6 (sem teste no jogo)

- **Preparos** (`src/v8/89e-preparos.js`), na tela de receitas: secar cada uma das doze espécies e doze preparados, um por espécie, como na coluna "Preparado" do catálogo: chá de fecha-cedo, mel com cera, infusão de branca-de-cova, chá de amarga, curativo de pano-verde, caldo de salsa-d'água, veneno de lâmina, sopa de orelha-de-viúva, isca para fera, raiz-de-ferro moída, vela de resina e pálida curada.
- **Onde**: secar só na fogueira. Chás, caldo, sopa e vela na fogueira ou na cozinha da taverna. Mel com cera, curativo, raiz moída e pálida curada na bancada da benzedeira, com a Quitéria ao lado. Veneno e isca só na fogueira. Fora do lugar, o botão fica apagado e a receita diz onde se faz.
- **Quem prepara**: a receita só aparece para quem chegou ao degrau 3 do herbário daquela planta. Quem ensina o efeito ensina o preparo, e as parecidas não se denunciam na tela de receitas.
- **Frescor, peso e valor**: fresca dura 2 dias (já era assim); seca dura 12, pesa 60% e vale uma vez e meia. O preparado vale 1,6 vez o que entrou nele e pesa menos que as entradas. A Mestra Iria compra secas e preparados que curam, nunca o veneno nem a isca; o receptador compra o resto.
- **Ainda não**: o que cada preparado faz no corpo (fase 7), o veneno em gente com testemunha (fase 8) e o tempo que secar leva (hoje é na hora).

## O que entrou na fase 7 (sem teste no jogo)

- **Usar na mochila** (`src/v8/89f-efeitos.js`): os oito preparados de cura e comida ganham o botão Beber, Comer ou Usar, com o tempo do gesto.
- **O que cada um faz**: chá de fecha-cedo cura a tosse; mel com cera fecha a ferida e estanca o sangue; infusão de branca-de-cova tira o cansaço; chá de amarga baixa a febre; curativo de pano-verde fecha a ferida e cura a infecção; caldo de salsa-d'água mata a sede e cura o mal do pântano; sopa de orelha-de-viúva mata a fome e aquece; raiz-de-ferro moída devolve o fôlego inteiro.
- **Contraindicações**: chá de amarga em estômago vazio tira vida e fome; infusão de branca-de-cova dobrada em meio dia, ou num corpo fraco, faz mal; raiz-de-ferro sempre cobra um pouco de vida, e mais no frio.
- **Toxicidade**: cada dose de chá, infusão ou raiz soma toxicidade, que baixa sozinha com os dias. Muita erva em poucos dias revira o estômago; demais, tira vida. O corpo avisa em palavras, sem número.
- **Ficha da mochila**: cada preparado mostra o que faz e o cuidado.
- **Save**: toxicidade e a hora da última dose de cada preparado.
- **Ainda não**: isca para fera, vela de resina e pálida curada, que dependem do comportamento das feras, da luz e da névoa; comer a planta crua e aprender pelo erro.

## O que entrou na fase 8 (sem teste no jogo)

- **Veneno de lâmina** (`src/v8/89g-veneno.js`): na mochila, "Passar na lâmina" com uma arma de corte na mão (arco, besta, funda e tocha não servem). Rende três golpes com aquela arma.
- **O golpe envenena**: o corpo perde 12 de vida em 6 segundos; em chefe, metade. Se a vida zerar pelo veneno, a morte passa pelo caminho de sempre, com almas, saque e, em gente, a regra de assassinato.
- **Testemunha**: cortar gente com a lâmina suja diante de alguém baixa a confiança da vila e vira boato; a vítima, se tem nome, lembra.
- **Save**: a arma envenenada e quantos golpes restam.
- **Ainda não**: lâmina com cor de veneno; outros danos com a arma na mão, como armadilha, também gastam um golpe.

