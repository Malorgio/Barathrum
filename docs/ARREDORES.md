# Arredores das sete cidades

Proposta de mapa e fichas. No jogo: Ukhumar (23/12) e a vinha de Aurelia (25/12); o resto é proposta ou prévia. O texto sai de `previas/arredores-mapa/arredores.json` pelo `ficha.py`; as pranchas, do mesmo arquivo. Mude lá e gere de novo.

![A ilha](../previas/arredores-mapa/0-ilha.jpg)

## O que vale para todas

- Nenhum campo é enfeite: tem dono, estação, gente trabalhando e um preço que muda quando ele para.
- Toda estrada tem quem passa: carroça, peregrino, guarda, caçador.
- Cada arredor tem um perigo comum e um raro, e o raro avisa antes.
- A cidade não acaba numa linha: rua, terra trabalhada, terra pobre, bioma.
- Moeda é prata. Lumen é metal raro que emite luz, nunca moeda.

## Como ler as pranchas

Traço cheio é estrada que já existe no jogo; o último trecho antes de cada cidade foi aproximado. Tracejado é estrada prevista no mapa da ilha. Os círculos pontilhados são as três primeiras faixas da transição. As coordenadas são metros na planta da cidade: `u` para dentro pela porta, `v` para a direita de quem entra.


## 1. Aurelia

*a Imperial: vinha, oliveira e vinícola na terra de cinza.* Quem chega encontra cheiro de uva pisada, azeite e poeira de estrada, antes de ver a cúpula.

![Aurelia](../previas/arredores-mapa/1-aurelia.jpg)

**Transição:** 0 m: porta e muralha → 20 a 340 m: vinha, olival, horta de muro → 340 a 420 m: última fileira, muro caído → 420 m em diante: Planície da Cinza.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **Vinha da Casa** | Família Aûre da Casa | Uva para o vinho de guilda; colheita de fim de verão, poda no inverno | Vespa, foice e capataz | Cada vara tem a cova cercada de pedra, porque a cinza guarda o orvalho e o vento leva o resto. | -322, 72 |
| 2 | **Vinícola: lagar, adega e azeite** | Família Aûre da Casa | Pisa, prensa de viga, adega escavada, mó de azeite; compra, venda e cama no palheiro | Gás de mosto na adega fechada; barril com veneno | A casa cresceu por dote. Cada ala é de uma noiva, e uma das alas está trancada. | -234, 70 |
| 3 | **Olival das Dívidas** | Doze famílias, com penhor no Fórum | Azeite de luz e de mesa; colheita com vara e pano no outono | Cobrador armado | Cada árvore vale uma dívida. Chapa de bronze pregada no tronco diz de quem. | -140, 92 |
| 4 | **Vinha de Baixo** | Arrendada pela guilda do vinho | Uva barata para a tropa e a caravana | Pedra que cai do aqueduto | Os arcos fazem sombra de meio-dia. É ali que se come e se combina o roubo. | -262, -150 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 5 | **Tanque e canal de rega** | Guilda da água | A água é aberta por hora e por fileira; quem paga menos rega à noite | Faca entre vizinhos | A sétima comporta tem lacre de chumbo desde que a sétima bica secou. | -216, -52 |
| 6 | **Marco do Selo** | Cidade | Peso e selo de carga antes da porta | Fiscal que cobra duas vezes | Sete sulcos na pedra; o último foi raspado. | -306, -29 |
| 7 | **Estábulo e provisões da caravana** | Guilda dos carroceiros | Cavalo de estrada, eixo, ração, escolta | Ladrão de arreio | A tábua lista quem partiu. Ninguém apaga os que não chegaram. | -112, -46 |
| 8 | **Mercado de gente** | Mercador com licença do Fórum | Venda de devedor; comprar, soltar, denunciar ou passar reto | Guarda do mercador | A cidade chama de contrato. A jaula fica fora do muro para não sujar a praça. | -108, 34 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 9 | **Cruzamento da forca, com altar** | Cidade; o altar é de ninguém | Execução rara; vela e pão no altar | Corvo, e quem vem buscar o corpo | A trave tem marca de corda de um lado só. | -404, -24 |
| 10 | **Mausoléu Aûre** | Família Aûre | Enterro com nome dito na praça e vinho derramado na terra | Parente armado | Há sete nichos e oito nomes. | -164, 140 |
| 11 | **Anfiteatro** | Cidade | Luta, teatro e julgamento | A luta | A arquibancada olha para a muralha, e não para o campo. | 52, 134 |
| 12 | **Oliveira da Primeira Dívida** | Disputada por dois ramos Aûre | Casamento, juramento e cobrança são feitos ao pé dela | O juramento | É mais velha que a muralha. O bronze pregado nela já sumiu dentro da madeira. | -200, 24 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 13 | **Valeta dos ladrões de vinho** | Bando sem nome | Saída do vinho roubado; comprar barato ou denunciar | Emboscada à noite; cachorro calado é o sinal | Vão pela valeta porque a guarda só olha a estrada. | -352, 150 |
| 14 | **Fileira que ninguém poda** | Abandonada | Uva boa e de graça | Coisa do além, rara; antes, o vento para e a fileira continua mexendo | Dá fruto fora de época. Quem trabalha ao lado canta para não ouvir. | -432, 58 |

**Missões:**

- Colheita: a chuva de cinza vem em três dias e falta gente
- Escolta de vinho até Aldermere
- A dívida da vinícola e a ala trancada
- Veneno em barril: quem pôs e quem vai beber
- Casamento entre duas famílias de vinha
- A jaula na porta: comprar, soltar ou denunciar

**Economia:** Vende vinho e azeite. Precisa de trigo, ferro de foice e sal. Vindima perdida sobe o vinho em toda a ilha; guerra de água sobe o azeite.


## 2. Aldermere

*a Vila do Nevoeiro: trigo no vale, moinho e vida rural.* Quem chega encontra o som da mó, o cheiro de palha e, atrás da cerca viva, as torres da igreja.

![Aldermere](../previas/arredores-mapa/2-aldermere.jpg)

**Transição:** 0 a 70 m: ruas e hortas da vila → 70 a 150 m: rio, moinho, curral, celeiro → 150 a 480 m: trigo e cevada em faixas → 480 m em diante: mata, serra e capim solto.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **Trigal do Vale** | A vila, em faixas por família | Semeia no outono, colhe no alto verão; pão da ilha inteira | Ver o 12 | Colhem cantando baixo. Quando a mata cala, eles também calam. | 70, 316 |
| 2 | **Cevada do Vento** | Cervejaria e taverna | Cerveja e ração | Corvo | A faixa mais larga era de uma família que saiu numa noite. | -296, 104 |
| 3 | **Pomar de maçã e hortas** | Viúvas da vila | Maçã, sidra, erva de panela | Javali | Uma macieira por filho nascido. Há mais macieiras que filhos. | 238, 104 |
| 4 | **Moinho d'água** | Família do moleiro | Moer, vender farinha, dormir no sótão | A roda | A roda para sozinha com o rio cheio. O moleiro não explica, manda esperar. | 92, 108 |
| 5 | **Curral, pasto e feno** | Vila em comum | Leite, lã, carne; feno em monte no verão | Fera na cerca | O feno fica longe das casas desde o incêndio. | -300, -44 |
| 6 | **Celeiro e forno comunal** | Vila; a chave roda por semana | Guardar grão, assar, dívida de semente | Rato e ladrão de semente | A tábua da semente tem nome de gente morta que ainda deve. | -66, 140 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 7 | **Árvore grande do cruzamento, com altar** | De ninguém | Sombra, vela, recado de estrada | Quem espera na sombra | Na vela se deixa o nome de quem viaja. Volta-se para apagar. | -62, 330 |
| 8 | **Velha ponte de pedra** | Vila | Já existe, partida; consertar abre a carroça para o trigal | Queda e correnteza | Caiu no meio do dia, sem carga. | -14, 121 |
| 9 | **Acampamento de caçadores** | Três caçadores | Carne, pele, rastro, aviso de fera | Armadilha armada | Só acampam de costas para a mata. | 352, -46 |
| 10 | **Margem dos sapos** | Crianças da vila | Pesca miúda; sapo diz chuva, vagalume diz hora | Lodo fundo | Quando os sapos param juntos, é hora de sair da água. | -168, 162 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 11 | **Cemitério e mausoléu da igreja** | Igreja; família antiga | Enterro, nome, flor | Cova aberta à noite | O mausoléu atrás da igreja abre para dentro do morro. | 42, -70 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 12 | **Trigo alto à noite** | De quem estiver dentro | Atalho de 300 m que ninguém da vila usa | Fera e coisa do além; antes, uma trilha se abre no trigo sem vento | De manhã acham trigo deitado em roda e nenhum rastro de entrada. | 112, 428 |
| 13 | **Espantalhos com roupa de morto** | Famílias enlutadas | Roupa boa, se tiver coragem | Um deles não está sempre no mesmo lugar | Vestem o espantalho com a roupa do último enterro, para o corvo reconhecer. | -168, 372 |
| 14 | **Ossos na cerca** | Aviso dos caçadores | Ler o osso diz que fera é e há quantos dias | A fera | Quem pendura o osso não assina. | -216, -128 |

**Missões:**

- Colheita antes da chuva, com gente a menos
- O moinho parado
- Trigo queimado: raio, vizinho ou aviso
- Fera no trigal
- Dívida de semente de um morto
- A criança que espantava pássaro não voltou

**Economia:** Vende pão, farinha, cerveja e maçã. Precisa de ferro de arado, sal e azeite de luz. Moinho parado encarece o pão nas sete cidades.


## 3. Ukhumar

*a do Zigurate: a cidade anterior, enterrada na areia.* Quem chega encontra sede; depois um pedaço de coluna que sai da duna e tem o mesmo desenho do portão.

![Ukhumar](../previas/arredores-mapa/3-ukhumar.jpg)

**Transição:** 0 a 150 m: muralha, jardim, canal → 150 a 300 m: tamareira, poço, cova de pigmento → 300 a 700 m: Ukhumar de Baixo, dunas → 700 m em diante: Terra das Pedras em Pé.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 7 | **Oásis: poço, tamareira e altar** | Família do poço | Água por prata, tâmara, vela e oferenda de água | Guarda armado; água negada | O poço baixa quando a cidade enche o jardim. | -240, 292 |
| 8 | **Cova de pigmento** | Guilda da cor | Azul e ocre para a ilha inteira | Pó no pulmão; desabamento | O melhor azul não vem da cova: vem moído da ruína. | -396, 180 |
| 9 | **Hortas do canal** | O zigurate | Cebola, cevada, figo, por hora de água | Castigo por água desviada | A comporta tem dois guardas e um deles olha para dentro. | -168, -14 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 10 | **Rota de duna: jaulas sob pano** | Mercador de gente | Soltar, comprar, seguir até o comprador | Seis homens e cão | O pano é contra o sol, dizem. É contra os olhos. | -560, 96 |
| 11 | **Fila dos peregrinos** | Irmandade da estrada | Companhia, água trocada, rumor | Febre | Andam em número par. Se vira ímpar, param. | -186, -290 |
| 12 | **Caçadores do deserto** | Um casal e o filho | Couro, carne seca, rota segura | Cobra guardada em cesto | Montam a tenda sempre longe do osso grande. | -60, 560 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **Ukhumar de Baixo** | O zigurate diz que não existe | Escavação, abrigo do vento, pedra gravada | Teto que cede | As ruas batem com as da cidade de hoje, um andar abaixo. | 392, -40 |
| 2 | **Templo sem teto** | Sacerdote que vai lá escondido | Abrigo; pigmento antigo na parede | Escorpião | Só o rosto dos fundadores foi arrancado. | 520, -150 |
| 3 | **Canal seco** | A cidade cala | Caminho coberto entre a ruína e o muro | Areia que desce | Está seco de um lado só. Alguém fechou. | 250, -74 |
| 4 | **Mausoléu Ukhur enterrado** | Linhagem Ukhur | Nome gravado, objeto antigo sem magia | Túmulo já aberto por saqueador | O selo foi quebrado por dentro. | 560, 70 |
| 5 | **Relógio de sol de pedra** | De ninguém | Diz a hora em que a sombra mostra a entrada | Sol do meio-dia | Tem treze horas. | 300, 130 |
| 6 | **Campo dos nomes ao vento** | Famílias da cidade | Enterro em areia, com pedra gravada e nome dito para o vento | Duna que descobre | Alguns nomes foram gravados antes da morte. | 60, 330 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 13 | **Duna que anda** | O vento | Cobre ou descobre uma entrada conforme o dia | Soterrar; coisa do além, rara; antes, a areia canta de baixo | Já andou contra o vento. | 500, 330 |
| 14 | **Saqueadores** | Bando do mapa falso | Compram e vendem objeto; o mapa que vendem mata | Emboscada no poço | O chefe nunca entra na ruína. | 668, -180 |
| 15 | **Osso de lagarto e de caravana** | Aviso | Sombra, sucata, marca de rota | Predador de tocaia | As carroças estão viradas todas para o mesmo lado. | 190, -470 |

**Missões:**

- Escavar por contrato do zigurate ou contra ele
- Água dentro da ruína: quem fechou o canal
- O azul que vem da parede
- Um nome para gravar antes da morte
- Saqueador com mapa falso
- A jaula sob o pano

**Economia:** Vende pigmento, tâmara, couro e objeto antigo. Precisa de trigo, azeite e madeira. Canal aberto baixa o preço da água; escavação proibida sobe o do azul.


## 4. Ferrugal

*a da Forja: a taverna da estrada é a porta de verdade.* Quem chega encontra fogo no passo, depois a fumaça, depois o barulho da taverna.

![Ferrugal](../previas/arredores-mapa/4-ferrugal.jpg)

**Transição:** 0 a 130 m: terraços, forja, mina → 130 a 260 m: taverna, estábulo, depósitos → 260 a 480 m: carvoaria, corte de lenha, escória → 480 m em diante: pinheiral, neve, passo.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 7 | **Depósito de carvão e minério** | Guilda da forja | Carga, peso, provisão, trabalho de turno | Desabar da pilha | A balança pesa a favor da casa. Todos sabem quanto. | 190, 96 |
| 8 | **Carvoarias** | Famílias carvoeiras | Carvão para a forja; o forno queima nove dias | Queimadura, fumaça que dá sono | Dormem em turnos para o monte não respirar sozinho. | 30, 356 |
| 9 | **Corte de lenha** | Concessão da guilda | Escora de mina, lenha de inverno | Tora solta; lobo | Há um círculo de árvores que ninguém marca. | 326, -40 |
| 10 | **Escória e lavagem** | Catadores | Catar ferro no refugo | Água que queima a mão | A cidade velha está embaixo da escória. | -140, 120 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **A Conta Aberta: taverna e estalagem** | A viúva que sabe todo nome e toda conta | Cama em galeria, comida, rumor, contrato, banho quente pago | Briga de fole e de dívida | O salão tem 38 × 16 m, maior que casa de guilda menor. Quem não passa por aqui não entra na cidade. | 166, 150 |
| 2 | **Estábulo e ferraria de estrada** | Arrendados pela viúva | Ferradura, eixo, reparo, mula de carga | Coice e fagulha | O ferreiro foi expulso da guilda e trabalha melhor que ela. | 230, 196 |
| 3 | **Jaula do condenado** | Guilda da mina | Falar, dar água, soltar, testemunhar | Frio; a guilda anota quem para | Espera julgamento há mais tempo que a pena. | 110, 60 |
| 4 | **Velha ponte do degelo** | Cidade | Única passagem de carroça na cheia | Gelo na pedra | Um martelo foi emparedado na última pedra. | 92, 238 |
| 5 | **Torre de sinal do passo** | Dois vigias | Acende para a caravana; subir revela o arredor | Vento | Acendeu uma vez sem ninguém em cima. | 470, 300 |
| 6 | **Caçadores da montanha** | Irmãos Rugal | Pele, gordura contra o frio, trilha | Urso | Não caçam acima da linha da neve. | -250, 270 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 11 | **Forca do cruzamento** | Guilda | Aviso a quem vem de Derradeira | Lobo embaixo | A corda é trocada todo ano, usada ou não. | 330, 250 |
| 12 | **Túmulos Rugal** | Famílias Rugal | Enterro com martelo batido uma vez e bebida derramada | Nevasca | Os que a mina não devolveu têm martelo, mas não têm cova. | -60, -210 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 13 | **Caverna do urso** | Uma ursa velha | Pele, gordura, atalho para a galeria | Osso na entrada é o sinal | Ela não entra além da primeira curva. | -350, -60 |
| 14 | **Trilha do turno que não voltou** | A mina | Achar o mineiro sumido | Nevasca; coisa do além, rara; antes, marteladas no ritmo do turno | As pegadas saem da mina. Nenhuma entra. | -110, -350 |

**Missões:**

- Briga na Conta Aberta: apartar, apostar ou bater
- Dívida de hospedagem de um morto
- Escolta que parte da taverna
- O mineiro sumido
- Banho e cura de frio para quem desceu tarde
- O condenado que ninguém julga

**Economia:** Vende ferro, ferramenta e carvão. Precisa de pão, vinho, peixe seco e azeite. Mina parada encarece foice, arado e prego em toda parte.


## 5. Derradeira

*a da Fronteira: o cemitério é maior que o campo.* Quem chega encontra calçamento que acaba antes da cidade e, primeira coisa à vista, cruzes.

![Derradeira](../previas/arredores-mapa/5-derradeira.jpg)

**Transição:** 0 a 170 m: morro, igreja, paliçada → 170 a 330 m: cemitério de fora, campo pobre → 330 a 560 m: casas vazias, lamparinas apagadas → 560 m em diante: brejo, névoa, falésia.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **Cemitério de Fora** | Igreja e coveiros | O trabalho da cidade: nome escrito, depois a cova | Cova rasa na chuva | Metade das covas é de gente que vivia longe daqui. | 96, 176 |
| 2 | **Batata e centeio** | Nove famílias | Comida que mal chega ao inverno | Praga e fome | Plantam uma fileira a mais, para quem falta. | 268, -122 |
| 3 | **Corte de turfa** | Quem aguenta | Fogo barato; o que a turfa guarda aparece | Afundar | A turfa devolve corpo com a roupa inteira. | 548, 390 |
| 4 | **Oficina de lápide** | Irmãos canteiros | Gravar, restaurar nome, vender marco | Pó | Têm lápides prontas com o nome em branco. | -10, 96 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 5 | **Lamparinas da estrada** | Eram da província | Reacender uma a uma; cada luz encurta a noite do caminho | Escuro entre duas luzes | Apagaram da última para a primeira. | 262, 6 |
| 6 | **Marco do nome riscado** | Província | Distância até Aldermere | Nenhum | Riscaram o nome da cidade. O número está certo. | 438, -10 |
| 7 | **Paliçada remendada** | Cidade | Tábua, prego e vigia por comida | A falha do lado do mar | Uma das portas usadas no remendo ainda tem número. | 142, -46 |
| 8 | **Praça vazia: poço, forca e jaula** | Cidade | Água; um condenado e ninguém para julgar | O condenado | Ele diz o nome certo de quem passa. | 26, -22 |
| 9 | **Ponte que apodrece** | De ninguém | Única travessia seca do brejo | Tábua que cede | Sapo e vagalume só de um lado. | 418, 262 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 10 | **Casas com nome na porta** | Famílias que saíram | Abrigo, lenha, carta | Chão podre; alguém mora numa delas | A mesa de uma está posta. | 560, -84 |
| 11 | **Mausoléu sem família** | Sem herdeiro vivo | Abrigo; nome a restaurar | Laje solta | A vela de dentro está sempre nova. | 214, 262 |
| 12 | **Altar de quem falta** | Quem espera | Vela, sapato, aviso de névoa | Noite | Os sapatos estão virados para fora. | 356, 66 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 13 | **Onde a trilha acaba** | A névoa | Nenhum que se conheça | Coisa do além, rara; antes, a lama mostra pegada fresca saindo do fim | Quem mediu a trilha achou um tamanho por dia. | 596, 540 |
| 14 | **Ossos na lama** | Aviso | Diz o que caça ali | Cão solto, faminto | O corvo não pousa neles. | 320, 340 |

**Missões:**

- O nome que falta na lápide
- A casa vazia com a mesa posta
- Reacender as lamparinas
- A família fora da paliçada
- O condenado que sabe nomes
- A turfa devolveu alguém

**Economia:** Vende turfa, lápide e trabalho de cova. Precisa de tudo. Quando a caravana falha, a cidade come semente e o preço do pão dobra.


## 6. Salmoura

*a do Sal: o caminho da manhã some à tarde.* Quem chega encontra gaivota antes de água, brilho de sal antes de telhado.

![Salmoura](../previas/arredores-mapa/6-salmoura.jpg)

**Transição:** 0 a 120 m: canais e casas sobre estaca → 120 a 280 m: secador, estaleiro, armazém de sal → 280 a 560 m: salina de fora, junco, pasto de mula → 560 m em diante: capim alto e serra.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **Salina de Fora** | Famílias salineiras, por tanque | Raspa no verão, repara dique no inverno; sal da ilha | Vazante errada, sol, corte que não fecha | O tanque da ponta cristaliza de noite. | -420, 8 |
| 2 | **Montes de sal e armazém** | Balança do Sal | Sal coberto de pano, provisão, peso, carga | Ladrão de sal | Contam os montes ao pôr do sol. O número varia. | -262, -90 |
| 3 | **Secadores de peixe e redes** | Pescadores | Peixe seco, remendo de rede, trabalho por comida | Gaivota, faca | Penduram um peixe a mais, que ninguém come. | 190, -60 |
| 4 | **Junco cortado** | Cesteiras | Cesto, telhado, esteira; esconderijo | Lodo | O corte abre ruas que na manhã seguinte dobram. | 404, 18 |
| 5 | **Estaleiro pequeno** | Mestre e dois aprendizes | Canoa, reparo, breu | Fogo no breu | Nunca terminam um barco na véspera de enterro. | 262, -104 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 6 | **Caminho da manhã** | O lago | Dique que liga a salina à cidade; com a água alta, some | Ficar no meio | As estacas marcam a hora, não a distância. | -196, 96 |
| 7 | **Canal da salina** | Salineiros | Enche e esvazia tanque; entope e para tudo | Comporta | O que entope nem sempre é junco. | -352, -100 |
| 8 | **Casa-barco encalhada** | Família sem lote | Cama, sopa, passagem de canoa | Cachorro | Encalhou onde não havia água. | 486, -52 |
| 9 | **Estábulo de mula** | Carreteiros | Mula, carga, caravana de sal | Coice | A mula para sozinha antes do dique cobrir. | -164, -246 |
| 10 | **Torre de sinal** | Guarda do lago | Chama barco e caravana; subir revela o arredor | Escada podre | O sino daqui é ferramenta: marca a água, e mais nada. | 92, -196 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 11 | **Mausoléu salineiro** | Família do primeiro tanque | Enterro com rede remendada, nome dito para o lago | Margem que cai | Os corpos não mudam. É o sal, dizem. | -392, -262 |
| 12 | **Altar dos afogados** | Quem perdeu alguém | Vela, boia, nome | Nenhum | Fica virado para a terra. | 352, -196 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 13 | **Água que não devolve** | O lago | O melhor peixe | Coisa do além, rara; antes, a água fica lisa em volta do barco | Remo que cai ali não boia. | 196, 232 |
| 14 | **Rota do sal roubado** | Contrabando | Comprar barato, seguir, entregar | Faca à noite | O saco furado deixa trilha branca. Às vezes de propósito. | -520, -150 |

**Missões:**

- A hora errada no Caminho da manhã
- Sal roubado
- O barco perdido
- O canal entupido
- Rede remendada para um enterro sem corpo
- A casa-barco e o lote negado

**Economia:** Vende sal, peixe e junco. Precisa de madeira, trigo e ferro de prego. Canal entupido encarece o sal, e sem sal Hrafnvik não guarda o peixe.


## 7. Hrafnvik

*a dos Corvos: estaleiro, fumaça e pedra com nome.* Quem chega encontra fumaça de peixe, pedra molhada e um corvo em cada poste.

![Hrafnvik](../previas/arredores-mapa/7-hrafnvik.jpg)

> O fiorde ainda não está no relevo da ilha. Água e cidade seguem a planta proposta em docs/HRAFNVIK.md, lugar A.

**Transição:** 0 a 200 m: cais, terraços, estaleiro → 200 a 300 m: túmulos, cabras, lenha → 300 a 430 m: encosta de caça, torre → 430 m em diante: planalto de gelo.


### Quem produz

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 1 | **Estaleiro** | Mestre de casco e a cidade | Casco de 23 m em construção; reparo, tábua, breu | Viga, água gelada | O casco tem nome desde a primeira tábua, e o dono ainda não nasceu. | 188, 6 |
| 2 | **Defumadores e varais** | Famílias Hrafir | Peixe seco para o inverno e para a troca | Fumaça, urso atraído | O corvo come primeiro. | -128, 16 |
| 3 | **Cabras na encosta** | Crianças e velhos | Leite, lã, carne; estábulo de cavalo pequeno | Queda | Uma cabra sempre volta sozinha, molhada de mar. | 256, -140 |
| 4 | **Cachoeira e moinho pequeno** | Serraria | Serra, mó, água doce | Gelo na roda | No inverno gela por fora e se ouve correr por dentro. | 127, -90 |
| 5 | **Corte e pilhas de lenha** | Cidade em mutirão | Madeira de casco e de inverno | Lobo; deslize | Empilham pela altura de um homem deitado. | -20, -268 |
| 6 | **Armazém de peixe seco** | O jarl | Provisão, conta de inverno, ração | Motim em inverno longo | A porta abre com duas chaves, de duas famílias inimigas. | -40, 24 |

### Estrada e gente

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 7 | **Estrada molhada** | Cidade | Única subida para Aurelia; carroça com corrente | Gelo na sombra, mesmo no verão | Há uma mão gravada em cada curva. A última não tem dedo. | 300, -14 |
| 8 | **Torre de sinal do fiorde** | Vigia | Fogo para o barco achar a Boca; subir revela o arredor | Vento | Contam os barcos que entram. Uma vez entrou um a mais. | -330, -120 |
| 9 | **Caçadores da encosta** | Dois Hrafir | Pele, rena, trilha | Avalanche | Deixam a primeira caça na pedra. | 120, -316 |

### Ruína e memória

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 10 | **Túmulos de barco e pedra rúnica** | Famílias Hrafir | Gravar o nome; enterro em barco | Ofender | Quem morre longe tem barco com pedras no lugar do corpo. | 222, -46 |
| 11 | **Árvore torta, altar e osso de baleia** | De todos | Oferenda antes do mar | Nenhum | Cresceu contra o vento. | -216, -112 |
| 12 | **Forca sobre a baía e prisão** | O jarl | Julgamento na maré alta | O jarl | A prisão é de madeira porque aqui ninguém tem para onde fugir. | -262, -36 |

### Perigo

| Nº | Lugar | Dono | Uso | Perigo | História | u, v |
|---|---|---|---|---|---|---|
| 13 | **A Boca que fecha** | O gelo | Passar antes que feche | Casco esmagado; o gelo estala um dia antes | Fechou uma vez em pleno verão. | -372, -116 |
| 14 | **Luz debaixo do gelo** | O fundo | Nenhum | Coisa do além, rara; antes, os corvos saem todos juntos | Acompanha o barco e apaga quando ele para. | 60, 112 |

**Missões:**

- Madeira para o casco
- A cabra perdida na encosta
- Um nome na pedra rúnica
- O barco para dentro antes da Boca fechar
- Duas chaves, um inverno
- O barco a mais

**Economia:** Vende peixe seco, barco e pele. Precisa de sal, trigo e ferro. Se a Boca fecha cedo, falta peixe de inverno em Ferrugal e em Aurelia.


## O que o pedido e os documentos dizem diferente

| Assunto | O que achei | O que segui |
|---|---|---|
| Nome da cidade imperial | O pedido fala em Taurelia; `NOMES.md` fala em Aurelia | Aurelia |
| Maré de Salmoura | O lago não tem saída para o mar | «Maré do lago»: o nível sobe e desce com vento e nascente. **Falta confirmar** |
| Rio de Aldermere | No jogo é um plano de água curto, com ponte partida | O rio inteiro e o moinho são proposta |
| Fiorde de Hrafnvik | Não está no relevo da ilha | Planta de `HRAFNVIK.md`, lugar A |
| Norte de Derradeira | `DERRADEIRA-FORTIFICADA.md` diz que v cresce «para a esquerda (norte)», mas quem vai para oeste tem o norte à direita | O norte; o cemitério fica ao sul |
| Aqueduto de Aurelia | Na prévia da cidade ele sai e vira para longe da estrada | Vira para o lado da estrada e passa sobre a Vinha de Baixo. **Aprovado por Felipe em 22/12/2026** |
| Gente com nome | As pessoas do jogo serão recriadas | Só família e ofício, sem nome próprio |
