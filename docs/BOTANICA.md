# Botânica e alquimia: diagnóstico e proposta

20/12/2026. As fases 3 e 4 estão no jogo (`src/v8/89c-flora.js`, prévia `previas/39-flora-no-chao.jpg`); o resto da proposta ainda não.

## O que existe

| Planta | Onde | Regra | Uso |
|---|---|---|---|
| "Erva" | plantação a oeste (dois pontos), Stonerange, restos de inimigos, mina | ponto fixo que volta em 60 a 90 segundos, ou sem limite | vale como curativo |
| "Erva medicinal" | mesma plantação | sem limite; só custa fadiga | venda (13 cobres) |
| "Erva rara" | Stonerange | volta em 90 segundos | é a mesma erva, contada em dobro |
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
| Pálida de Stonerange | entre as pedras | madrugada, 3 por estação | lendária | nada | ver na névoa; ela também vê você | 140 |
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
| 5 a 10 | 0% |

## O que entrou nas fases 3 e 4

- **Doze espécies no chão**, cada uma com modelo próprio: as doze primeiras do catálogo. As do Brejo, do Brasal, do Salar e da Ossada esperam os biomas.
- **Lugar, estação e hora**: 55 manchas espalhadas pelo mapa. A espécie some fora da estação dela. Branca-de-cova e Pálida só se colhem de madrugada; Fecha-cedo fecha à noite e quando vem tempestade; os fungos só aparecem no dia seguinte à chuva. Fora da hora, a planta pode ser examinada, mas não colhida.
- **Mancha com número**: cada mancha tem de 2 a 4 plantas. A colhida vira talo cortado e volta depois de 2 a 6 dias, conforme a espécie. As Pálidas renascem só quando a estação vira.
- **Colher**: a colheita cansa um pouco e tem uma pausa entre uma planta e outra. Correndo, a planta se perde. Na primeira vez, a mensagem descreve o sinal da planta. Colher a Amarga de dia pode ser visto por alguém.
- **Mercadoria**: cada espécie entra na mochila com peso, preço e ícone próprios. Fresca dura 2 dias; resina e raiz-de-ferro, 12. A feirante compra todas; a Mestra Iria compra as que curam.
- **Desempenho**: uma chamada de desenho por espécie, e só para as espécies com mancha a menos de 90 m. Medido: 60 FPS nos campos do sul e no bosque morto; praça da vila 38,9 (antes, entre 31 e 35).
- **Save**: guarda quanto sobrou em cada mancha, quando foi colhida e o último dia de chuva. Testado: colher, salvar e recarregar mantém tudo.
- **Limitações**: os modelos são simples, de poucas partes. Ainda não há herbário, preparo nem efeito ao comer; isso é das fases 5 a 7.
