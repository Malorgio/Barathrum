# Fogo e luz, sons, biomas e spawn: auditoria e proposta

20/12/2026. Lido no código e visto no jogo. Nada da parte "Proposta" está no jogo.

## 1. Fogo e luz

| O que existe | Como é hoje |
|---|---|
| Fogueira da praça | dois cones amarelos lisos, faíscas em pontos; queima para sempre, sem lenha |
| Tochas de parede, tocha do cinto, fogueiras secundárias | um cone; todas crescem e encolhem na mesma onda |
| Vela | bolinha acesa |
| Braseiros do píer, abrigos da estrada, caldeirão dos ladrões | chama de verdade, com turbulência própria (feita para a lagoa) |
| Luz | seis luzes servem o mundo inteiro, escolhidas por distância; nenhuma projeta sombra e todas atravessam parede |
| Tocha do jogador | dura em segundos; vento e chuva gastam mais, tempestade apaga; a água não apaga, e o gesto de acender (meio segundo) é igual no frio, na chuva e no vento |
| Calor | fogueira aquece e seca; chuva enfraquece |
| Denúncia | lobo teme a tocha; cada criatura da névoa reage de um jeito; gente e ladrão não reagem |
| Som | uma gravação real de 16 s, sem direção, somada a estalos sintéticos |

**Proposta**
1. Levar a chama da lagoa para todas as fontes, com tamanho, vento, chuva e brasa próprios. Remover os cones.
2. Tocha: gesto que demora mais com frio, chuva e vento; apagar na água, denunciar para gente e ladrão.
3. Fogueira com lenha que acaba e vira brasa; lampião e lamparina com vidro e óleo.
4. Uma luz com sombra por cena, a mais importante perto do jogador, medida antes de ficar. Parede passa a barrar as outras por cômodo.
5. Labareda e incêndio com aviso, área e consequência. Depois, a luz antiga.

Limite: 6 luzes sem sombra e 1 com sombra; 400 faíscas num lote só; até 2 ms por quadro.

## 2. Sons da natureza

| O que existe | Como é hoje |
|---|---|
| Gravações | 15 antigas e as da fauna e da água, com crédito em `assets/sons/creditos.json` |
| Camadas contínuas | vento, chuva, grilo, água, fogo, murmúrio e passos: uma gravação de 8 a 16 s cada |
| Direção | bichos e criaturas têm direção, distância, abafamento e eco; as camadas contínuas só mudam de volume |
| Vento | o mesmo em copa, pedra, telhado e campo |
| Chuva | a mesma em folha, pedra e telhado; dentro de casa só fica mais baixa |
| Passo | a mesma gravação em todo piso |
| Pássaro, sapo, inseto por estação | só grilo, corvo e coruja |
| Sintético | estalo de fogo, gota, corda, golpe, parte dos sinos e avisos |
| Trovão | gravado e atrasado em relação ao raio, de 0,6 a 2,4 s ao acaso, e não pela distância |

**Proposta**
1. Vento, chuva, água, trovão e neve por lugar, com direção e laço cruzado sem emenda.
2. Passo por piso: pedra, madeira, lama, neve, folha e água rasa.
3. Pássaro e inseto por hora e estação; grilo que cala perto de criatura.
4. Névoa, câmara antiga e assinatura de cada cidade.
5. Trocar o sintético restante. Volume por categoria.

Precisa baixar cerca de 45 gravações CC0 do Freesound, uns 4 MB no jogo. A lista, com autor e licença, vai para aprovação antes.

## 3. Cinco biomas

Lugar de cada um em `previas/19-mapa-cinco-biomas.jpg`.

| Bioma | Onde e por quê | Cobra | Dá | Quem compra |
|---|---|---|---|---|
| Pântano | no Brejo dos Devolvidos, onde o rio do oeste perde força | febre e direção | erva, veneno, turfa | benzedeira, Salmoura |
| Pradarias | ao sul de Sete Selos, entre o rio e a serra | distância e exposição | grão, gado, cavalo | Sete Selos, vila, Derradeira |
| Deserto rochoso | na Terra das Pedras em Pé; a serra do leste segura a chuva | água e sombra | pedra, pigmento, metal | Ukhumar, Ferrugal |
| Deserto de sal | braço seco do lago, entre Salmoura e Ukhumar | sede e olhos | sal, salitre, relíquia | Salmoura, Sete Selos |
| Montanha vulcânica | a leste de Ferrugal; explica a forja que não apaga e a Planície da Cinza | calor e ar | enxofre, obsidiana | Ferrugal, Sete Selos |

**O que muda no plano:** três já ocupam regiões previstas; pradaria e sal são novas. Cada um só começa quando a estrada que leva até ele existir. A ordem que sugiro é pântano, sal, vulcão, pradarias e deserto rochoso, porque pântano e sal ficam perto da estrada de Salmoura, que já está pronta.

## 4. Spawn

| O que existe | Como é hoje |
|---|---|
| Zonas hostis | nascem quando se entra no raio, a qualquer hora; só o Círculo Ancestral depende da noite |
| Criaturas da névoa | aparecem também ao meio-dia de céu limpo |
| Ladrões hostis | não existem; há um bando de gente com nome nas ruínas do nordeste |
| Animais | 13 grupos com território, fome e reposição por dias: já funciona como ecologia |
| Nascer na cara | proibido a menos de 17 m, e a menos de 30 m se estiver à vista |
| Morte | o lugar fica vazio de 4 a 8 dias; a ferida de quem recuou permanece |
| Noite | deixa criaturas mais certeiras; não troca quem manda no lugar |
| Sino e fogueira | o sino enfraquece criatura; a fogueira só pesa no medo do lobo |

**Proposta**
1. Cada território ganha dois donos: um de dia, outro de noite e na névoa densa.
2. De dia, ladrões em duas gargantas da estrada: cobram pedágio, negociam, recuam.
3. Ao anoitecer, aviso em sequência: gente recolhe, lampião acende, pássaro cala, e só então a criatura sai.
4. Ao amanhecer ou com o sino, a criatura se desfaz na névoa.
5. Fogueira, tocha e sino com regra única de afastar e atrair.
6. Reputação muda quem procura o jogador. Biomas entram depois.

Limite: 24 ativos, 8 pensando a cada quadro.

## 5. Ordem entre os quatro

1. Fogo: é o mais visível e os outros dependem dele.
2. Spawn: usa a regra da luz.
3. Sons: avisa o que o spawn faz.
4. Biomas: usam os três.
