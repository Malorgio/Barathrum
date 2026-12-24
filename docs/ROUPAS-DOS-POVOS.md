# Roupa dos povos

Pedido de Felipe em 23/12/2026. Resumo de trabalho; o texto inteiro está no arquivo particular dele, `PEDIDOS-DE-FELIPE.md`.

O pedido previa aprovação de cada prévia. No mesmo dia, depois dele, Felipe mandou seguir sem pedir aprovação: a prévia continua sendo feita e mostrada, e o trabalho segue.

## O que é

Roupa de todo dia, não armadura: trabalho, festa, luto, viagem, cama e banho. A armadura vai por cima, e a roupa continua embaixo. Nada de fantasia genérica, tecido com cara de plástico ou todo mundo vestido igual.

| Povo | Lugar | Tecido e peça | Cor e detalhe |
|---|---|---|---|
| Alder | Aldermere | lã, linho, couro mole, capa encerada, avental, bota de barro | vila inglesa medieval; festa simples, com bordado |
| Aûre | Aurelia | linho fino, lã leve, toga curta de trabalho, manto de fórum, sandália, bota de estrada | vinho, oliva, pedra clara; uma joia de família |
| Rugl | Ferrugal | lã grossa, couro, avental de forja, luva, gorro, bota de mina | contra frio e fagulha; roupa de banho quente e de taverna |
| Ukhùr | Ukhumar | algodão, linho, véu de areia, manto leve, sandália, bota de duna | azul e ocre; joia de pedra e Lumen, contida |
| Hrafir | Hrafnvik | lã pesada, pele, capa com óleo de peixe, bota de barco, gorro, luva | broche de osso ou bronze |
| Salmoura e Derradeira | as duas | roupa remendada, rede e sal no tecido, capa de névoa | luto frequente |

O pedido escreve "Taurelia"; o nome oficial em [NOMES.md](NOMES.md) é Aurelia. Perguntar a Felipe se é troca de nome.

## Como tem de ficar

- Veste corpo de homem, mulher e criança, em primeira e terceira pessoa, sem boiar nem atravessar em ombro, cintura, quadril e joelho.
- Costura, botão de osso, fivela, cordão, remendo e bainha legíveis.
- O tecido molhado escurece e pesa; lama na barra, suor, sangue e poeira.
- Andar, correr, sentar, montar, nadar e lutar sem quebrar. Capa com vento e chuva; capuz para cima e para baixo.
- Ofício reconhecível pela roupa e pela ferramenta pendurada.
- No sistema: protege de frio, calor e chuva, pesa, faz ruído, molha, rasga, conserta e custa prata. Roupa do povo errado chama atenção. Sem bônus mágico nem escondido.
- Peso medido no M1.

## Fases

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Prancha de curadoria: cada povo em trabalho, festa e luto, frente e costas. Alder primeiro, como prova | **Feita em 23/12**, os sete (`previas/roupas/`, na `main`) |
| 2 | Um povo por vez: Alder, Aûre, Rugl, Ukhùr, Hrafir, Salmoura e Derradeira | **Os sete no jogo** (na `main`): cinco em 23/12, Hrafnvik na fase 5 da cidade, Derradeira em 24/12 |
| 3 | Prova no corpo: andar, sentar, montar, chuva, primeira pessoa | **Feita em 24/12**, menos montar (o cavalo ainda não existe) e nadar ([abaixo](#prova-no-corpo)) |
| 4 | Auditoria com direito a veto | **Em andamento** desde 24/12 ([abaixo](#auditoria)) |

## Prova no corpo

24/12/2026. Um homem e uma mulher de seis povos, lado a lado, andando, correndo, sentados, de joelhos, agachados e com frio; e o jogador andando, rolando, na chuva e sentado. Roteiros em `ferramentas/foto/roupas/`.

Corrigido:

- **Vestido correndo ou de joelhos:** o pé aparecia solto, porque não havia perna debaixo da saia. Agora há canela, com meia de lã ou pele, conforme o calçado.
- **Barra da saia:** acompanha a canela, e não só a coxa. Correndo, a saia abre com a passada.
- **Avental sobre vestido:** o vestido furava o avental; o avental ficou um centímetro para fora.

Ainda se vê:

- **Andando de vestido:** uns pontinhos da canela ainda furam a saia.
- **Mulher sentada no chão:** a canela passa na frente da saia, em vez de a saia cobrir o joelho.
- **Não provado:** montar, nadar, criança em movimento, e Hrafnvik, que não estava carregada na prova.

## Auditoria

24/12/2026, com fotos no jogo (`previas/roupas/no-jogo/auditoria-*.jpg`; roteiros em `ferramentas/foto/roupas/`, com `foto=` na busca).

| Ponto | Veredito |
|---|---|
| Saia ao andar enrugava no joelho | Corrigido: o pano passa de uma perna à outra em 32 cm, e a canela a menos de 10 cm fica atrás dele. Sobra ruga leve |
| Homens de Aldermere iguais | Corrigido: comprimento e calça variam; o avental é do ofício (couro no curtume e na forja, cânhamo no forno e no moinho, nenhum no lenhador) |
| Ninguém estranhava roupa de fora | Feito: quem está a 4 m comenta. Só reação, sem mexer em preço nem guarda. Vista no jogo só a frase da máscara de coveiro |
| Manga ao correr abre no cotovelo, nos vestidos | Corrigido: a camisa sobe por dentro da manga, e o vestido fica por cima |
| Hrafnvik ainda no corpo antigo, com roupa pintada | Corrigido: os dez moradores vestem a prancha, cada um pelo ofício e pela história (`trajeHra`, em `src/v8/39b-roupa.js`). O "sete no jogo" da fase 2 só vale a partir daqui |
| Túnica e calça de homem em corpo de mulher (Ingunn, Torild, Justa, Isaura): o ombro cobria o rosto | Corrigido: a peça sem forma feminina se ajusta às medidas de quem veste |
| Mulher de saia sentada no chão mostra a canela | Não ocorre: só o jogador e Tomé usam essa pose |
| Montar, nadar e peso no M1 | Por auditar. Medida de 24/12 em Hrafnvik, dez moradores juntos, **sem veredito** (bateria em 19%, Mac carregado): roupa nova 85,5 a 102,4 ms por quadro, antiga 75,9 a 87,2; 656 triângulos a mais em 2,83 milhões e um desenho a mais. Repetir na tomada: `ferramentas/foto/roupas/peso-hrafnvik.json` |
