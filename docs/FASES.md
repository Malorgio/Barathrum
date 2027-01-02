# Todas as fases que faltam

> **Aberto, 01/01/2027:** câmera presa no corpo na versão instalada; reproduzido, sem conserto. Ver o topo de [CONTINUAR.md](CONTINUAR.md).

**25/12: Felipe tirou itens da lista** (recriação total, céu e noite estrelada, entre outros) **e decidiu que não haverá missões, para sempre**. A lista que vale está em [CONTINUAR.md](CONTINUAR.md), "Lista de trabalho decidida por Felipe".

Atualizado em 01/01/2027. **O status que vale é o quadro abaixo;** as tabelas por frente guardam o histórico, e algumas linhas são de 23/12. Tudo o que está pronto fica na `main` (regra em `CONTINUAR.md`, "Uma versão só"). Uma tabela por frente, com o estado real de cada fase. Para começar a trabalhar, leia antes [CONTINUAR.md](CONTINUAR.md).

**Como ler o estado**
- **Aprovada:** Felipe aprovou.
- **Espera Felipe:** está pronta na prévia; não avance sem o sim dele.
- **Em obra:** começou e não terminou.
- **Por fazer:** não começou.

**Desde 22/12 à tarde a aprovação é automática:** onde está "Espera Felipe", siga a opção recomendada (regra em `CONTINUAR.md`).

Cada fase só começa com a anterior aprovada. Prévia aprovada não quer dizer que entrou no jogo: a coluna "Onde está" diz isso.


## Status em 01/01/2027

App instalado: `71dd5e04`, do branch `interface/redesenho`, em 01/01/2027, 19h29. A `main` ainda não tem a interface nova nem o rosto novo.

### O que entrou desde o app de 29/12 (`5851a786`)

- **Interface:** HUD de dez casas sem massa; vida, fôlego e armadura no canto de baixo; minimapa com botões e ícones próprios; loja igual ao inventário; ficha com 13 casas de equipamento no lugar do boneco; tela de morte só com a frase e a névoa.
- **Combate:** três animações por golpe, em ordem sorteada; golpe furtivo sem indicador na tela; inimigos rápidos sem câmera lenta; Javali Atroz volta a atacar longe de onde nasceu; aviso de golpe em todas as lutas (#33, com mudança em obra: ver "Em obra").
- **Corpo:** cinco estados em três fases na tela; cabelo por sexo na criação.
- **Mundo:** ciclo de dia e noite de 90 minutos em oito fases; sol e lua dentro do céu; Aldermere do rio é a única; relevo sem paredão na beira dos setores; Portão das Pedras em morro baixo; chão de Aldermere sem manchas da vila velha.
- **Som:** trilha por lugar e hora, música de luta em quatro degraus com tema de chefe, som de descoberta de terra nova.
- **Fluidez:** teto de 30 quadros, para a placa esquentar menos (falta medir no M1).
- **Fogueiras (01/01, pedido de Felipe com três imagens):** um corpo só para toda fogueira de chão, com pedra partida, tora de casca, carvão em brasa e chão queimado (`85z-fogueira.js`); chama em línguas e faísca em risco (`86-fogo.js`); toda fogueira agora clareia o chão em volta, o que os pousos e abrigos não faziam; a azul deixou de ser um feixe branco. Fotos: `previas/fogueiras/`. A da capela ficou sem espada, por ordem dele. No app instalado desde 01/01. Falta medir o FPS no M1.
- **Masmorras colossais (01/01, pedido de Felipe com dezesseis imagens; na main pelo #66):** seis no jogo: Casa das Comportas, Mina do Degelo, Catacumba dos Aûre, Casa do Nome Riscado, Igreja de Baixo e O Sumidouro, cada uma com chefe, saída própria e planta. Falta medir a fluidez no Mac dele. Detalhe em [MASMORRAS.md](MASMORRAS.md#as-seis-colossais-01012027).
- **Gráficos, fase 1 (01/01, auditoria pedida por Felipe):** o campo de visão sai igual ao escolhido (um dono só, `V8.tickCam`; a mira do arco fecha mais, 38 em vez de 45); a resolução é refeita quando a janela muda de tamanho; a queda da placa de vídeo guarda o progresso, para o mundo e avisa (`00h-placa-caiu.js`). Falta conferir no Mac.
- **Consertos de 01/01:** as construções da Vila do Nevoeiro voltaram a aparecer; `V8.casas`, a lista de casas da cidade, tinha sido coberta pela ficha nova e quebrava o minimapa e a checagem de casa em Aldermere (`89zt2`; a tabela da ficha agora é `V8.casasFicha`).

### Em obra, em rascunho no GitHub (não pegar; fora da `main`)

| Pedido | O que traz | Falta |
|---|---|---|
| `interface/redesenho`, sem pull request | Interface nova (pedido de Felipe, 01/01): todas as telas, com I e C numa só, pelos protótipos aprovados por ele. Já contém `muse-revisao` (#31) e o que estava no Barathrum-novo | Provas em foto e teclas; controle de verdade e FPS no Mac; entrega em [INTERFACE-ENTREGA.md](INTERFACE-ENTREGA.md); só vai à `main` por ordem dele |
| `teste/esqueleto`, sem pull request | Esqueleto, postura e movimento dos corpos (pedido de 01/01) | em andamento, em outra conversa |
| `teste/rosto`, sem pull request | Rosto da criação com as cabeças dos modelos de Felipe, cor de cabelo e de barba | em andamento, em outra conversa |
| `teste/itens-raros`, sem pull request | Modelo 3D de armas, escudos e joias raras igual ao ícone; catálogo | em andamento, em outra conversa |
| `teste/armaduras`, sem pull request | Modelo 3D de armaduras e roupas | em andamento; três pilotos esperam o sim de Felipe |
| #57 `fauna/modelos-e-comportamento` | 14 bichos esculpidos, com comportamento próprio, e o ogro novo nos lugares do antigo | FPS no Mac; ogro nas ruínas do nordeste |
| #50 `corpo/subir-e-escalar` | escada contínua, sair da água pelo píer, escalar até 1,80 m | FPS, teclado e controle de verdade |
| #48 `visual/anti-pisca` | chão miúdo e árvores que crescem em vez de pipocar | olhar no Mac |
| #34 `europa/cavalo-e-previas` | 27 lugares da Europa esquecida e o cavalo do Anel | terminar a visita aos lugares; FPS |
| #32 `auditoria/chao-da-ilha` | chão sem régua, serras sem parede rasgada, saque por raridade e Sorte | olhar no Mac |
| #31 `muse-revisao` | ordem de carga dos módulos, textos dos itens e venda ao Profeta | olhar no Mac; duas divergências com `PROGRESSAO.md` a decidir |
| `consertos/derradeira-igreja` | sai o muro de dentro de Derradeira | prova |
| `combate/golpe-sem-aviso` | tira o aviso visual de golpe | prova |

### O que falta, por ordem de prioridade (gráfico e fluidez primeiro)

1. **Fluidez no M1, na tomada:** sessão longa com o teto de 30, noite, luta, Lumia, praça cheia e Aldermere do rio; aliviar Hrafnvik; tranco ao chegar no gelo; primeira entrada.
2. **Gráfico:** modelos pobres e emendas; sobrancelha serrilhada de perto; pano com caimento; cabelo que molha e balança; barranco de textura esticada e poças; barranco acima da horta no Nevoeiro; borda da lama em Salmoura.
3. **Itens:** modelo 3D de cada raro igual ao ícone; catálogo em PDF atualizado.
4. **Inimigos:** pantera, aves, bestas abissais e andarilho; afogados de margem e enforcados de estrada; os lovecraftianos e dragões que faltam; Dragão Negro a 30 FPS na luta à noite.
5. **Chefes:** os três paladinos e a jura de vingança; os nove reis com mausoléu; Gundar à espera de Felipe jogar; os doze antigos, cada um com prévia e o sim dele.
6. **Maldições** do Penitente e do Aceso; tirar a regra de prisão, que depende da jura.
7. **Gente:** reconstruir os moradores, tirados do jogo em 27/12; depois rotina, falas e as lojas com dono.
8. **Cidades:** sons e vida em Leonathar, Morkberath e Anathelion; cripta de Aldermere; rampa de carroça de Hrafnvik; auditoria de Derradeira e Ukhumar; móveis de Derradeira.
9. **Som:** mata que range, queixo batendo de frio, som próprio das montarias voadoras e do bioma frio; Felipe ouvir as trilhas e acertar volumes.
10. **Começo do jogo:** Lagoa da Revelação com geografia e textos readequados.
11. **Conferir:** queda na água e golpe do Ogro com a regra de queda; controle de verdade; tempos de espera, velocidade de andar e mergulho com Felipe jogando.

### Espera Felipe

- Ligar o Mac na tomada, com o jogo fechado, para medir.
- Jogar contra Gundar; ouvir as trilhas; ver a escotilha de Lumia.
- Salmoura: farol baixo ou alto, uma capela ou duas.
- Recantos da mata nas terras novas: ligar ou não.


## Próxima frente, por ordem de Felipe (28/12): revisão gráfica e fluidez

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Limite de resolução do M1, que os saves desligavam | Feito em 28/12: de 11 a 15 para 23 a 26 FPS no campo |
| 2 | Medir cidades, campo e litoral na tomada; achar o que mais pesa | Feito em 29/12: as doze cidades, menos Lumia, o campo e dois pontos do litoral, de dia; noite só em Salmoura |
| 3 | Chegar a 30 FPS no M1 | Em parte. De dia, em 29/12: 29 a 43 FPS nas cidades, no campo e no litoral, sem as paradas longas de chegada; com a máquina quente cai para 21 a 26. Falta folga para sessão longa, e medir noite, luta e Lumia . **31/12:** teto de 30 quadros para a placa esquentar menos (`00d-teto.js`) e roteiros de sessão longa e de noite, luta e Lumia, todos à espera da medida no M1 ([FLUIDEZ](FLUIDEZ.md)) |
| 4 | Revisão gráfica: folhagem serrilhada ao longe, modelos pobres, emendas | Em parte: folhagem ao longe feita em 29/12; faltam modelos pobres e emendas . **31/12, visual etapa 1 ([VISUAL](VISUAL.md)):** miúdo cresce em vez de pipocar; sem z-fighting nem ponto branco medidos |
| Experiência | Rosto vivo na tela, reagindo aos estados | Guardada e fora do jogo, por ordem de Felipe; as barras e os estados de antes ficam |

## Resumo

| Frente | Fase aberta agora | Próximo passo |
|---|---|---|
| Telas | 2 a 5, 7 e 8 feitas; 6 em parte; 28/12: título sem emblema e gestor de saves, aprovado por Felipe. Tudo na `main` | controle de verdade; medir na tomada e aliviar moradores, serra, troncos e sombra |
| Ilha | 2 a 4 feitas; 5 em parte; tudo na `main` desde 23/12 | gente nas terras novas; medir andando (nomes, bichos, barco, mapa e estrada Aurelia–Hrafnvik em 25/12) |
| Chefes | 3, Gundar no jogo, na `main` desde 23/12 | Felipe jogar contra Gundar e dizer se aprova; câmera que salta quando ele passa por cima do jogador; sons e trilha; os outros doze, um por vez, cada um com prévia |
| Corpos, cabelo, rosto e escudos | 26/12: onze cortes de barba, cabelo em fios, corpos atléticos, poses de guarda e de repouso, idade e cicatriz no rosto e na criação, escudos em tamanho real na mão, funda nova, salto com queda e dano por altura, carga e atributos; 28/12: arma na mão direita, tocha na esquerda com a chama na ponta, braços próprios em primeira pessoa, andar, correr, parar e golpear refeitos | medir o FPS do cabelo e da pele na tomada |
| Roupa dos povos | 1 feita (sete pranchas); 2 feita: os sete povos vestidos no jogo, na `main` (24/12); 3 feita, menos montar e nadar (24/12) | fase 4 quase fechada (24/12): falta medir o peso em Hrafnvik, montar e nadar |
| Aldermere | **trocada em 26/12 pela Aldermere do rio**, no jogo normal: rio, ilha, seis pontes, porto, muralha e 431 casas ([LEIA](../previas/aldermere-rio-e-ilha/LEIA.md)) | FPS na tomada; cripta; estradas e canais até as outras cidades |
| Leonathar e Morkberath | 1, plantas cotadas, feita em 27/12 ([LEIA](../previas/cidades-novas/LEIA.md)); 2, Leonathar: arquitetura, paisagem, terreno e colisão, feita em 27/12 ([LEIA](../previas/teropolitata/LEIA.md)); 2, Morkberath: arquitetura, terreno e colisão, feita em 27/12 ([LEIA](../previas/elysum/LEIA.md)); muralhas e moinhos refeitos em 27/12 | Nas duas: gente, sons, FPS |
| Anathelion | 1, planta cotada, e 2, prévia no jogo (relevo, porto, vulcão, casas, vegetação, água e colisão), feitas em 27/12; **ligada no jogo em 28/12** (`?morviel=0` desliga) ([ficha](ANATHELION.md)) | aliviar a vista do alto ([medidas](ANATHELION.md); o peso da Rua Coberta era o corpo do jogador, aliviado em 28/12); gente, sons, interiores, ponto de descanso |
| Lumia | 1 a 7, todos os ambientes: **aprovados** (28/12); 8, integração: `tp lumia`, fogueira azul, vento, queda, tecla E e loja do Profeta **no jogo** (28/12) ([LUMIA-NO-JOGO](LUMIA-NO-JOGO.md)) | FPS no M1 na tomada; Felipe ver as fotos da escotilha do nível -1 e decidir o acesso à câmara da haste |
| Ligações da ilha | calçamento próprio, onze pousos e Canal do Sal escritos em 27/12 | FPS na tomada; estradas das cidades novas |
| Partida de 28/12 | defeitos apontados por Felipe: estados com efeito na ficha, calor, inimigos onze vezes mais frequentes, minimapa com inimigos e recursos, textos numa coluna só, ícone na ação, HUD de três casas, andar, nadar, punho na arma, ossos e terra, lua, litoral com alga e tronco, pedra com foto natural, Lume à direita da montaria, prova da câmera de cima (item 21 do [CONTINUAR](CONTINUAR.md)) | barranco e poças do litoral; medir de novo os inimigos no sudeste; medir o FPS; Felipe jogar e dizer o que sentiu |
| Montarias voadoras | drake, quimera e cavalo de chama azul: corpos, sela, cavaleiro, chamado, voo, pouso, três apitos e comando de teste, em 28/12 ([ficha](MONTARIAS-VOADORAS.md)) | FPS; som próprio; Felipe voar com as mãos |
| Andar e correr | andar a 6,4 m/s, correr a 8,4 com animação própria; escudo às costas de quem monta, em 28/12 | Felipe jogar; rever a velocidade dos inimigos e dos cavalos |
| Bioma frio | serra ao norte de Aldermere, Dentes Brancos e arredores de Hrafnvik refeitos e no jogo em 27/12 ([ficha](SERRA-DA-GEADA-VELHA.md)) | FPS correndo e em tela cheia; som próprio |
| Mata sem Fundo | floresta antiga e trilhas aprovadas por Felipe e ligadas no jogo em 27/12 ([ficha](MATA-SEM-FUNDO.md)) | chão branco com neve; riacho e mirantes; som e bichos |
| Fundo do Seixo, o mergulho | no jogo em 27/12: baía inteira, sete baús, ar preso, câmera e colisão; caráter próprio nas outras águas ([ficha](SUBMERSO.md)) | o olhar de Felipe; Felipe mergulhar com as mãos; ruína própria na Lagoa e em Hrafnvik, se ele quiser |
| Charco das Vigias e Mata Afogada | no jogo em 27/12, provados a pé: chão, água, plantas, caminhos, fogos, nave afundada, fachos e sobrevivência por fundura ([ficha](CHARCO-E-MATA-AFOGADA.md)) | Felipe ver as fotos; sons próprios; quadro com o Mac livre |
| Vila do Nevoeiro e mosteiro | 4, em andamento: exterior, cinco interiores e 22 livros no jogo desde 23/12; som, placas e mapa em 24/12; muros, portões, arrimo da horta e estrada do lago refeitos em 28/12 | controle de verdade; barranco acima da horta; FPS com os moradores, quando voltarem |
| Moradores | tirados do jogo em 27/12 por ordem de Felipe; lojas viraram caixa | reconstruir o elenco, depois das cidades |
| Deserto de areia e rochoso | no jogo em 27/12 ([notas](DESERTO.md)) | medir FPS junto com os outros testes; decidir sobre os recantos da mata |
| Capela da Espera, a ruína da lagoa | refeita e no jogo em 27/12 ([ficha](../previas/capela-da-espera/LEIA.md)) | medir FPS junto com os outros testes |
| Lagoa da Revelação no Vale Afogado | lugar, caminho e cena em prévia, 23/12; lagoa e abertura antigas fora do jogo, 24/12 | **readequar a geografia e os textos da missão** (`COMECO-NO-VALE.md`); depois, encaixe |
| Aurelia | 5, em andamento; no jogo desde 22/12 | bicas da fonte, auditoria visual |
| Ferrugal | 5 feita: auditoria e sons em 23/12. 4 feita: interiores aprovados por Felipe em 23/12, gente nas salas e três turnos no jogo | ouvir os sons; olhar o pátio, no limite dos 30 FPS |
| Ukhumar | 3, no jogo desde 22/12 | seis casas de pátio abertas em 26/12, com o sim de Felipe; falta mais vida na rua à noite |
| Derradeira | 4 no jogo desde 25/12: estalagem por dentro, padre e noite de portão fechado; catedral que lembra Notre Dame em teste (`itens/ambiente`) | ver a catedral no jogo e medir FPS no pátio; móveis próprios |
| Salmoura | no jogo, com maré; portas fechadas com carregamento (27/12); imagem e colisão auditadas; falta o quadro | farol baixo ou alto; uma capela ou duas |
| Hrafnvik | portas fechadas com carregamento (27/12); paredões e arredores refeitos (28/12, [medidas e sobras](VISTA-DE-LONGE.md)); 5 feita: dez moradores, corvos e noite de Boca no jogo desde 23/12 | aliviar o peso: 38 a 49 ms por quadro, 2 a 6 a mais que antes dos paredões; prévia da rampa de carroça e do canal até Salmoura, decididos por Felipe em 23/12; sons (sino autorizado) |
| Arredores | Ukhumar no jogo desde 23/12, com som e interiores ([ARREDORES-UKHUMAR.md](ARREDORES-UKHUMAR.md)); a vinha de Aurelia no jogo desde 25/12; Aldermere, Ferrugal e Salmoura em prévia | ouvir o som de Ukhumar; gente na vinha; levar os outros ao jogo; prévia de Derradeira e Hrafnvik |
| Europa esquecida | primeira leva, dez lugares, no jogo desde 25/12 ([EUROPA-ESQUECIDA.md](EUROPA-ESQUECIDA.md#no-jogo)) | gente e as recompensas que dependem dela; ouvir o som; prévia dos outros 33 |
| Masmorras | 2, cripta de Aldermere em 3D; fase 1 aprovada em 23/12 | modelar a cripta em prévia |
| Som | direção nova de 28/12 ([DIRECAO-DE-AUDIO.md](DIRECAO-DE-AUDIO.md)): motor no jogo (canais, paredes, trechos longos, respiração ligada ao fôlego), música rara, vozes, respiração, tosse, frio e passo por chão; voz de robô, trilha de orquestra e passos dobrados fora | todos os trechos aprovados por Felipe em 28/12; faltam mata que range e queixo batendo de frio |
| Lago da Revelação | 1 a 4 em prévia; próxima, 5, auditoria e encaixe | `LAGO-DA-REVELACAO.md`, `previas/lago-da-revelacao/` |
| Itens | catálogo, os 291 itens com ícone pintado, bolsa em grade e chão no jogo desde 26/12 ([CATALOGO-ITENS.md](CATALOGO-ITENS.md)) | modelo 3D de cada raro igual ao ícone |
| Status, tecla E e cinto | receitas, venenos, sujeira, espera por atributo, lojas e saque no jogo desde 27/12 ([STATUS-E-CINTO.md](STATUS-E-CINTO.md)) | Felipe jogar e ajustar os tempos; animação própria de lavar-se |
| Corpo, roupa e rosto | postura de guarda, ombreira, cicatriz e corpo ferido, 26/12 | pano com caimento, cabelo que molha e balança |
| Distância e carga | cidade à frente carrega antes, 26/12 | travadas ao carregar; silhueta de longe; orçamento medido na tomada |
| Recriação total | na fila, não começada | fase 1, documento ([RECRIACAO.md](RECRIACAO.md)) |

A ordem geral é de Felipe: **mundo modelado, com textura e ambiente, primeiro; depois gente e rotinas; medir FPS por último.**

## 1. Telas

Documento: [AUDITORIA-TELAS.md](AUDITORIA-TELAS.md). Prévia: `previas/telas-fase2/`.

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Inventário e 35 fichas | Aprovada |
| 2 | Carregamento, título e passagem entre lugares | No jogo desde 22/12; falta conferir controle e refazer fotos (`CONTINUAR.md`, item 1) |
| 3 | HUD: ordem nova do losango, estado abaixo das barras, uma fila só de mensagens, conta de dados da luta fora da tela | No jogo desde 22/12; falta conferir em luta de chefe e com controle |
| 4 | Mochila, mapa, diálogo, diário, mercado, baú, pausa, morte e telas de sistema na mesma identidade | No jogo desde 22/12, com criação e origem; o que falta testar está em `CONTINUAR.md`, item 2 |
| 5 | Limpeza: quatro HUDs antigos ainda ativos no código, estudos e prévias vencidos para `previas/arquivo/`, com registro e sem apagar o aprovado | Feita em 22/12 |
| 6 | Mochila nova, topo do HUD pintado, ficha, fogueira azul e montaria | No jogo em 26/12, com classes, níveis e perigo por região ([PROGRESSAO.md](PROGRESSAO.md)); falta ajustar os números em luta |
| 7 | HUD de 28/12: três barras finas e iguais, minimapa, duas mãos com segunda arma, tocha e cura antes do cinto, montaria e Lume | No jogo em 28/12; barras aprovadas por Felipe em 28/12; falta conferir na luta de chefe |
| 8 | Mapa M a tinta e pena: Ilha, Região e Local, com as cidades como estão no jogo; Lumia sobre as nuvens na carta da Ilha; Anathelion, Leonathar e Morkberath com as estradas; folha regional e planta baixa das doze cidades | No jogo em 28/12, estendido a pedido de Felipe |
| 6 | Auditoria repetida e desempenho medido no Mac de Felipe | Em parte, 22/12 |
| 7 | Lago da Revelação em movimento no carregamento, no título e na criação; criação e origem refeitas | Na `main` desde 23/12; falta controle, mouse e medida com o Mac livre |
| 8 | Conferência em 2880×1800, devolução pela névoa jogando, viagem entre cidades, bestiário | Feita em 23/12, na `main` |
| 9 | Introdução: Malorgio Games, logo na forja, lago com menu em linha, música e passagem de pedra | Na `main` desde 24/12, aprovada por Felipe; menu, criação e começo conferidos em 24/12 com mouse e com controle simulado; falta controle de verdade, ouvir no jogo e medir com o Mac livre |

O que falta para a fase 2 entrar no jogo está no `LEIA.md` da prévia. Pontos do código: `#title` e `#loading` em `game-source.html`, `teleport()`, `82-tela.js` (ajustes, save), `89k-titulo.js`, `89ma-criacao.js`. O jogo é um bloco só de código que trava a página enquanto monta: para a fogueira acender aos poucos, o carregamento precisa ser dividido em pedaços.

## 2. A ilha

Mapa com zoom, fora do jogo: `previas/ilha-zoom/mapa.html`, feito em 23/12 e refeito em 27/12 com as cidades novas. Refazer os dados quando o relevo ou as estradas mudarem.

Documentos: `previas/ilha-mapa/LEIA.md`, `previas/ilha-fase2/LEIA.md`, [MAPA-COLOSSAL.md](MAPA-COLOSSAL.md).

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Mapa, biomas e lugar das cidades | Aprovada: **plano B**, com Ferrugal, Aurelia, Derradeira e Ukhumar em lugar novo |
| 2 | Costa e relevo em 3D, estradas novas, conversão de saves, rios | **No jogo desde 22/12.** Estradas percorridas em 23/12; os cortes de Ferrugal e Ukhumar ficaram como garganta |
| 3 | Cor e vegetação de cada bioma: neve, cinza, areia, brejo. Sumir com a borda reta entre o chão de perto e o de longe | **Feita em 23/12:** cor, plantas próprias de areia e gelo, borda conferida em (3700, −2430). O entorno das cidades segue em `ARREDORES.md` |
| 4 | Estradas entre as cidades, ponte da Caldeira, trilhas da orla | **Feita em 23/12.** Falta só Aurelia–Hrafnvik, que espera Hrafnvik entrar |
| 5 | Auditoria e FPS na travessia do gelo às dunas | **Em parte:** percurso por programa e medida parado em cinco lugares (16,6 a 23,7 ms). Falta medir andando e em sessão longa |

Está no jogo a segunda versão da ilha (plano B), com os prédios antigos das cidades. Ainda faltam: nomes da ilha, da baía, das três ilhas e das seis ruínas; a costa no mapa da província; barco no mar; gente, bicho e motivo de ir às terras novas.

## 3. Cidades

Todas seguem as mesmas cinco fases: 1. concept e planta; 2. trecho de prova; 3. cidade completa; 4. interior, gente, rotina e noite; 5. auditoria. A cidade velha só sai do jogo quando a nova estiver pronta, para nenhuma missão ficar sem dono.

### Aldermere, a das Torres

**Substituída em 26/12 pela Aldermere do rio.** O que segue é o histórico da cidade de antes, que só abre com `?aldermere=torres`.
[VILA-NEVOEIRO.md](VILA-NEVOEIRO.md) · `previas/vila-nevoeiro/` · nada no jogo

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Ruas sinuosas, praça de mercado, catedral de St. Cuthbert | Aprovada |
| 2 | Cidade inteira em prévia e trecho da Rua do Sal com materiais em foto | Feita; liberada pela aprovação automática de 22/12. Falta: medir FPS; de 776 para 700 mil triângulos; emenda de um muro; foto esticada na lenha |
| 3 | Praça e catedral, com o poço e a forja já aprovados | Por fazer |
| 4 | Nave, cemitério, taverna, gente, sino, noite de névoa | Por fazer |
| 5 | Auditoria | Por fazer |

Antes de entrar no jogo: mover ou refazer 6 moradores e 68 interações que caem dentro de volumes novos.

### Vila do Nevoeiro e mosteiro dos escribas
[VILA-MOSTEIRO.md](VILA-MOSTEIRO.md) · `previas/nevoeiro-mosteiro/` · exterior e interiores no jogo desde 23/12

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Lugar no mapa, planta da vila e do mosteiro, corte, quatro enquadramentos, lista de livros | **Aprovada em 23/12:** o ponto no mapa e a alcunha de Aldermere, "a das Torres" |
| 2 | Exterior da igreja, das alas e da vila, em prévia com fotos | Feita em 23/12 |
| 3 | Reduzir por quadra, abrir a Descida do Ferro e o terraço no relevo, pôr no jogo | **Feita em 23/12, no jogo.** Medidas e arquivos em `VILA-MOSTEIRO.md`, "No jogo" |
| 4 | Interiores: igreja, scriptorium, biblioteca, estalagem; livros legíveis; gente e noite | **Em andamento.** Interiores, livros, cama e sopa no jogo em 23/12, com luz pela hora. Interiores conferidos; o congelamento ao carregar a vila, Ferrugal e Aurelia foi reduzido em 24/12; falta gente e rotina |
| 5 | Auditoria | Por fazer |

### Lagoa da Revelação, começo do jogo
[COMECO-NO-VALE.md](COMECO-NO-VALE.md) · [LAGO-DA-REVELACAO.md](LAGO-DA-REVELACAO.md) · `previas/lagoa-no-vale/` · nada no jogo; a versão antiga saiu em 24/12 e **exige readequação da geografia e dos textos**

| Fase | O que entra | Estado |
|---|---|---|
| 1 a 4 | Lago refeito: abertura, andar, horas, o afogado acorda | em prévia |
| Lugar | Vale Afogado, trilha até a portaria, luz do mosteiro como guia; Seu Tomé espera no largo (decidido em 23/12) | em prévia, 23/12 |
| 5 | Auditoria, redução de peso, FPS e encaixe | depois ou junto da Vila do Nevoeiro |

### Aurelia, a Imperial
[SETE-SELOS-ROMA.md](SETE-SELOS-ROMA.md) · `previas/sete-selos-roma/` (a pasta ainda tem o nome antigo) · fotos no jogo em `previas/aurelia-no-jogo/`

| Fase | O que entra | Estado |
|---|---|---|
| 1 a 4 | Planta, via triunfal, fórum e cidade inteira | Aprovadas em 22/12 |
| Peso | Pacote assado de 30 MB; 3,4 milhões de vértices no total | Feito em 22/12; falta medir FPS com o Mac livre |
| No jogo | Planície da Cinza, perto de (4500, −2700); encontro do muro com o chão, colisão, moradores e missão | **No jogo desde 22/12** |
| 5 | Gente, rotinas, noite, FPS e auditoria | **Em andamento.** Feito: dez moradores com rotina, portão à noite, janelas acesas, câmbio, porão com a luta até o fim, save, e quadro medido com o Mac livre (16 a 18 ms). Falta o resto, abaixo |

Falta na fase 5:
- **Fonte:** na prévia aprovada, seis bicas correm e a sétima é seca. No jogo, a fonte inteira está seca até o fim da missão do porão, e as falas dizem isso. Voltar ao que foi aprovado: seis correndo desde o começo, a sétima só depois da missão, e as falas de acordo.
- **Auditoria visual:** musgo alaranjado na estrada da chegada.
- **Interiores:** onze casas no jogo desde 23/12; falta medir o quadro com o Mac livre.

### Ferrugal, a da Forja
[FERRUGAL-MONTES.md](FERRUGAL-MONTES.md) · `previas/ferrugal/` · no jogo desde 22/12

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Terraços, canais, boca da mina, igreja fortificada | Aprovada |
| 2 | Rua das oficinas, portal e boca da mina com material final | Feita, aprovação automática |
| 3 | Três terraços, fundições, mercado, guilda, igreja | **No jogo desde 22/12** |
| 4 | Mina, oficinas, gente, turnos, noite | **Interiores aprovados por Felipe em 23/12.** No jogo: mina, quatro salas com gente dentro, três turnos (seis mineiros novos) e luz da noite. Faltam os sons |
| 5 | Auditoria | **Feita em 23/12:** flutuantes, colisão, chão, fogo, quadro e save conferidos |

Sem anões: decidido em 22/12 ([RECRIACAO.md](RECRIACAO.md)). Pergunta: a galeria do Turno Perdido desce para dentro da mina? O relevo distante só deve ser medido de novo depois que a ilha for aprovada.

### Ukhumar, a do Zigurate
[UKHUMAR-BABILONIA.md](UKHUMAR-BABILONIA.md) · `previas/ukhumar-babilonia/`, `ukhumar-portao/`, `ukhumar-praca/` · nada no jogo

| Fase | O que entra | Estado |
|---|---|---|
| 1 e 2 | Planta; portão e via | Aprovadas |
| 3 | Praça completa, zigurate, mercado | **Espera Felipe** para entrar no mundo. Passa do teto proposto: até 800 mil triângulos e 260 desenhos, contra 600 mil e 150 |
| 4 | Ruas de pátio, muros, casas, gente, rotina, noite com braseiros | Por fazer |
| 5 | Auditoria | Por fazer |

O mapa da província ainda desenha Ukhumar com rostos. Pessoas da prévia não têm colisão.

### Derradeira, a da Fronteira
[DERRADEIRA-FORTIFICADA.md](DERRADEIRA-FORTIFICADA.md), [DERRADEIRA-FASE2.md](DERRADEIRA-FASE2.md), [DERRADEIRA-FASE3.md](DERRADEIRA-FASE3.md) · `previas/derradeira/` · no jogo desde 22/12

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Rua em declive, igreja fortificada, cemitério, paliçada, portão | Pronta |
| 2 | Poço e estalagem com material final, dia e noite | Aprovada |
| 3 | Cidade completa, colisão, estrada, terreno, perto de (−6950, 420) | Pronta no branch. **Espera Felipe** |
| 4 | Igreja-refúgio, estalagem, gente, sino, noite de portão fechado | **No jogo desde 25/12**, menos o quarto de cima da estalagem e a gravação do portão |
| 5 | Auditoria | Por fazer |

Decidido: o portão fecha de noite, com o postigo sempre destrancado; o padre chegou depois, e a cidade só passa a confiar nele se alguém velar o portão ao lado dele.

### Salmoura, a do Sal
[SALMOURA-LACUSTRE.md](SALMOURA-LACUSTRE.md) · `previas/salmoura/` · **no jogo desde 23/12**

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Canais, palafitas, mercado, salinas, farol | Aprovada em 22/12 |
| 2 | Canal do Sino: passarela, ponte, casa e barco | Aprovada em 22/12 |
| 3 | Cidade inteira: canais, mercado, armazéns, capela e farol | Aprovada em 22/12; branch `cidades/salmoura-lacustre` |
| 4 | Interiores, maré, noite e som do lugar (gente fica para depois) | Aprovada em 22/12 e no jogo em 23/12; 28 a 37 ms por quadro; sons e maré ligados em 23/12 |
| 5 | Auditoria | Imagem e colisão feitas em 23/12; falta medir e aliviar o quadro com o Mac livre |

Perguntas: farol baixo ou alto? Uma capela ou duas?

### Hrafnvik, a dos Corvos
[HRAFNVIK.md](HRAFNVIK.md) · `previas/hrafnvik/`, `previas/hrafnvik-no-jogo/` · no jogo desde 23/12

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Planta e lugar: A, em (1640, −3100) | Aprovada |
| 2 | Trecho do cais | Aprovado |
| 3 | A cidade inteira | Aprovada; no jogo desde 23/12 |
| 4 | Interiores, gente e noite de Boca, em prévia | Aprovada; interiores no jogo |
| 5 | Auditoria, já com a gente no jogo | Feita em 23/12: dez moradores, corvos, Boca, nome e mapa; no limite de 33 ms com gente. **Moradores aprovados por Felipe em 23/12.** Portas abrem e fecham desde 23/12; sons ficaram de fora |

Perguntas: como o barco chega a Salmoura, já que o lago não liga ao mar (arrastado sobre toras, ou por canal)? Entra uma rampa de carroça entre o primeiro e o segundo terraço? Faltam fotos de madeira alcatroada, telha gasta, turfa e rocha de fiorde.

## 4. Som

Documento: [MAPA-SONORO.md](MAPA-SONORO.md).

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Mapa por bioma, hora e cidade | **Espera Felipe** |
| 2 | Travessia de prova: mata, planície, Aldermere, lago, Salmoura, em vídeo com áudio | Por fazer. Precisa do sim dele para baixar 14 gravações, cerca de 6 MB |
| 3 | Assinatura de cada cidade, com distância e parede abafando | Por fazer |
| 4 | Chuva por superfície, trovão com atraso, névoa abafando, a Boca de Hrafnvik | Por fazer |
| 5 | Auditoria de ouvido: repetição, corte, clique, som sintético escondido | Por fazer |

Separado disso: gerar as vozes a partir de `voz/falas.jsonl` (102 falas).

## 5. Montanhas ([HORIZONTE.md](HORIZONTE.md))

| Fase | O que entra | Estado |
|---|---|---|
| 1 e 2 | Auditoria; nomes e silhueta | Aprovadas |
| 3 | Vale do Rio Frio | **Espera Felipe** (prévias 62 a 64). Falta o mirante na muralha norte |
| 4 | Rocha com estrato | Por fazer |
| 5 | Neve por sombra, vento e inclinação | Por fazer |
| 6 | Vegetação por altura e água de degelo | Por fazer |
| 7 | Luz, sombra de montanha e clima de pico | Por fazer |
| 8 | Níveis de detalhe, auditoria e FPS | Por fazer |

## 6. Águas ([AGUAS.md](AGUAS.md))

A fase 1, auditoria, está feita. Por fazer: 2. superfície e física; 3. natação e mergulho animados; 4. fôlego sem número; 5. Lagoa da Revelação e o começo sem texto; 6. lago e Salmoura; 7. rio, corredeira, brejo e cachoeira; 8. mar, maré e tempestade; 9. som das águas; 10. auditoria e FPS.

## 7. Céus ([CEUS.md](CEUS.md))

As fases 1 (auditoria) e 3 (nuvem com corpo) estão no jogo, sem FPS medido. Por fazer: 2. ciclo do dia e luz; 4. chuva e trovão com som gravado; 5. noite estrelada; 6. constelações desenhadas (a regra e os nomes já existem); 7. céu estranho de pacto; 8. céu por bioma e cidade; 9. som do céu; 10. auditoria e FPS.

## 8. Cor ([COR.md](COR.md))

O diagnóstico está feito. **Espera Felipe** a bíblia de cor. Por fazer, fases 3 a 10: aplicar por bioma, hora e clima, e trocar as cores de raridade.

## 9. Kit de arquitetura ([KIT-MODULAR.md](KIT-MODULAR.md))

Feitas: 1. estudo, 5. rua e praça enlameadas, 8. interiores. Por fazer: 2. texturas em foto; 3. peças com encaixe e colisão; 4. casa pobre, média e rica; 7. as cidades; 9. auditoria. A 6, vila com o kit, disputa o lugar da Aldermere nova; a proposta é que a Aldermere a substitua.

## 10. Modelagem ([POLIGONOS.md](POLIGONOS.md), [CATEDRAL-E-LOW-POLY.md](CATEDRAL-E-LOW-POLY.md))

Por fazer: mãos, armas, escudos, tocha e ferramentas; itens e móveis; estrada, campos e natureza; masmorra, ruína e megálito; ogro e criaturas da névoa; auditoria antes e depois. A igreja de St. Cuthbert que está no jogo foi aprovada em todas as fases.

## 10b. Armas e itens ([AUDITORIA-ITENS.md](AUDITORIA-ITENS.md))

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Auditoria de tudo o que existe | Feita em 22/12 |
| 2 | Concept de armas, escudos, roupas, consumíveis, miscelânea e únicos | 30 pranchas em `previas/itens/folhas/`, com a modelagem refeita em 23/12; **espera Felipe** |
| 3 | Ficha completa, quatro estados de desgaste, versão de cada cidade | Desgaste começado em espada, machado e adaga; o resto por fazer |
| 4 | Modelo para o jogo, retrato da mochila e medida no M1, uma categoria por vez, começando pelas armas | Armas, escudos e armaduras no jogo em 23/12, na `main`, com o retrato da mochila; os 63 consumíveis, 95 dos 100 diversos e roupas em camadas em 24/12; falta medir no M1 |
| 5 | Sons, animações, economia e saque real | Por fazer; depende da recriação total |

## 11. Gente

**Suspenso em 22/12:** o elenco inteiro será refeito ([RECRIACAO.md](RECRIACAO.md)). Não renomear nem criar moradores do elenco antigo.

Por fazer: rosto bom de perto, cabelo em mechas, rosto próprio dos anões, ferramenta por ofício; rotina nas terras e cidades novas. Conferência de elenco ([CONFERENCIA-ELENCO-CIDADES.md](CONFERENCIA-ELENCO-CIDADES.md)): renomear 4 moradores, ajustar 5, criar Tibúrcio, Homem da Roda, Homem da Lenha e Capitão Heitor. Espera Felipe, porque muda falas.

**Feito em 23/12, na `main`:** corpo, rosto, mãos e cabelo em malha cheia, no jogador e em quem está perto; cena do afogado refeita.

| Pedido | Documento | Próximo passo |
|---|---|---|
| Roupa dos povos | [ROUPAS-DOS-POVOS.md](ROUPAS-DOS-POVOS.md) | os sete povos no jogo; fase 3 feita em 24/12, menos montar e nadar; a 4 quase fechada em 24/12, falta medir o peso |
| Armas e itens | [ITENS-REDESIGN.md](ITENS-REDESIGN.md) | tabela, armas, escudos e armaduras no jogo em 23/12 (na `main`), com o golpe de duas mãos refeito; fichas de todos os itens em 24/12, com os cinco únicos ([ITENS-UNICOS.md](ITENS-UNICOS.md)); consumíveis (51 de 63), diversos (95 de 100) e roupas em camadas no jogo em 24/12; quatro dos cinco únicos e o escudo como item em 24/12; faltam a adaga e o equilíbrio |

## 12. Roteiro, botânica e luta

**Animações do protagonista (26/12):** corrida, furtivo, bainha, assobio e gestos de colher, beber, lenha e esfolar no jogo (`89zz4-gestos.js`). Falta Felipe jogar, controle, primeira pessoa e FPS.

**Andar e correr (26/12):** no teclado, andar é o normal e Shift corre. Falta conferir as perseguições com o jogador andando.

**Rolamento e passo atrás (26/12):** no jogo, calibrados por peso, agilidade e fôlego (`89zz4-esquiva.js`). Falta FPS com o Mac na tomada e o acerto de tempo depois que Felipe jogar.

- Eventos e missões que estão em [ROTEIRO.md](ROTEIRO.md) e não no código: gelo, cesta, sobrevoos do dragão.
- Botânica: fases 9 e 10, auditoria ([BOTANICA.md](BOTANICA.md)).
- Jogar do começo ao fim: a luta, a abertura do afogamento e as missões não foram testadas inteiras depois da troca de nomes.

## 13. Defeitos conhecidos

- Chão preto ao chegar de viagem rápida em Ferrugal: não se repetiu na medida de 23/12 (item 10 de [CONTINUAR.md](CONTINUAR.md)).
- Nome de lugar por cima do anterior depois de duas viagens rápidas seguidas.

## 14. Recriação total ([RECRIACAO.md](RECRIACAO.md))

As oito fases estão por fazer. Começa depois da modelagem da ilha e das cidades; a fase 1, só documento, pode ser adiantada.

## 15. Lago da Revelação ([LAGO-DA-REVELACAO.md](LAGO-DA-REVELACAO.md))

Tela de início e lugar onde o afogado acorda. Em prévia: 1. concept em 16:9; 2. lago jogável; 3. hora e clima com som; 4. o afogado acorda, sem texto. Por fazer: 5. auditoria e encaixe no jogo.

## 16. Desempenho, por último

Meta: 30 FPS sustentados no MacBook Air M1. Nada da ilha, das nuvens ou das cidades novas foi medido com a máquina livre. Medir com uma cópia só do jogo, janela na frente e máquina fria; depois, sessão longa com ela quente.

## 16. Chefes ([CHEFES.md](CHEFES.md))

Prévia e relato do que falta: `previas/chefes/LEIA.md`. Gundar está na `main` desde 23/12, a pedido de Felipe; juntar não é aprovar, e ele ainda não aprovou o chefe jogando.

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Leitura do combate atual, fichas dos treze chefes, 113 golpes com tempos, desenho de escala | Feita em 23/12 |
| 2 | Prévia de um chefe só: Gundar, o Capataz (Ferrugal), modelo, esqueleto e cinco imagens. Refeita em 23/12 a pedido dele: bruto acorrentado, martelo de guerra, armadura-fornalha, câmara esquecida com goteira | **Aprovada por Felipe em 23/12** |
| 3 | Gundar em movimento e no jogo: animação dos golpes, reações, fases, arena que quebra, entrada, morte; ligar a câmara à mina; peso reduzido; 42 FPS nas três fases, medido no M1 | No jogo e na `main` desde 23/12; **falta Felipe aprovar o chefe jogando.** Golpe crítico provado em 23/12: morte, recusa junto à parede, escora partindo aos 16 s e 40 a 45 FPS na cena às 17h40, 25 às 18h com o Mac lento por causa não achada, 43 às 18h12 na versão da `main`; a primeira cena depois de abrir engasgava meio segundo, porque o jogo desenhava a vila atrás da parede: com o conserto, o pior quadro caiu de 415–445 para 52–104 ms, e a câmera junto à parede mantém o jogador no quadro (na `main` desde 23/12, à noite); não provado com uma pessoa jogando nem nas fases 2 e 3 (ver `previas/chefes/LEIA.md`). Faltam os sons e a trilha |
| 4 | Os outros doze, um por vez, cada um com prévia. Damião só depois do mosteiro de Aldermere | Por fazer |
| 5 | Trilha: gravações licenciadas. Perguntar a Felipe antes de baixar, com nome, origem e tamanho | Por fazer |

## 16b. Criaturas e inimigos ([CRIATURAS.md](CRIATURAS.md))

Estado em 28/12. A ordem e os lugares estão em CRIATURAS.md. Falta som próprio em todas.

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Cavaleiro, Vazios, Escudeiro e lanceiro, Caçador, Assassinos, Mercenários, O que Anda na Névoa, Cavalo | No jogo e na `main` |
| 2 | Esqueletos, Matilha Pestilenta, Bocas de fogo, Urso Faminto, Javali atroz, Afogado, Enforcado, Mãe do Charco | No jogo e na `main` |
| 3 | Carmesim, o primeiro dragão | Pronto e **desligado em 28/12 por ordem de Felipe** (dragões fora desta etapa); `?dragoes` liga |
| 4 | Ogro e Dragão Negro | Ogro no jogo desde 26/12, 27 a 49 FPS no M1. Negro pronto e desligado (`?dragoes&negro`): 27 a 31 de dia, 15 a 27 à noite; falta chegar a 30 |
| 5 | Os outros três dragões, Memórias, Ecos e Remorso, Tormento, drakes | Fantasmas e Tormento no jogo desde 26/12; o resto por fazer |
| 6 | Três paladinos e nove reis | Por fazer |
| 7 | **Povoar a ilha** com os que já existem, por bioma, com cor própria de cada terra ([INIMIGOS-NO-MAPA.md](INIMIGOS-NO-MAPA.md)) | No jogo e na `main` desde 28/12; falta medir a pé as paradas isoladas |
| 7b | Fantasmas, Mãe do Charco e guardas das ruínas pela ilha; **O Conta-Olhos**, **O Que Puxa** e **O de Fora, preso** recriados do zero; areia das dunas sem xadrez | No jogo e na `main` desde 28/12 |
| 8 | Visual próprio das variações por bioma, além da cor | Por fazer, se Felipe achar preciso ao ver as fotos |

## 17. Masmorras ([MASMORRAS.md](MASMORRAS.md))

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Mapa com quinze masmorras, fichas, planta, corte e concept da cripta | Aprovada em 23/12 |
| 2 | Uma prova por bioma, a começar pela cripta de Aldermere | Começada em 23/12, ainda sem modelo; depende da igreja nova e do mausoléu dos arredores |
| 3 | Travessia inteira em vídeo | Não começada |
| 4 | Auditoria com veto | Não começada |
