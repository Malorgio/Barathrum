# Barathrum: o roteiro

Versão 2, 21 de dezembro de 2026. Este arquivo guarda a alma de Barathrum: quem cada pessoa do vale é, o que quer, o que esconde, como fala e o que diz. Ele vai substituir todo o texto do jogo. A troca no código só acontece depois da sua aprovação, num PR em rascunho, sem merge.

Fontes: o repositório `Malorgio/Barathrum` (branch `main`, commit `f3717dd`), a main quest aprovada em 21/12/2026 e a proposta de side quests e eventos aprovada no mesmo dia.

## Como ler

- **[R]** já está no repositório. **[M]** está na main quest aprovada. **[S]** está na proposta de side quests e eventos aprovada. **[N]** é ideia nova deste roteiro, para aprovar ou cortar.
- **Cidade ainda não construída** aparece marcada no título da seção. A gente e os lugares de lá já existem aqui para a história, mesmo antes de existirem no chão.
- **IDs estáveis.** Toda fala tem um ID no formato `lugar.pessoa.tipo.número` (por exemplo `vila.quiteria.dia.2`). O código vai procurar a fala por esse ID. A coluna de origem diz qual campo de qual arquivo ela substitui.
- **Tipos de fala**, os mesmos campos que o elenco já usa em `src/v8/35-elenco.js` [R]: `apresentacao` (a fala de quando você chega perto, gravada em áudio), `chegada` (primeira conversa, campo `t`), `dia` (campo `d`), `noite` (campo `u`), `frio` (frio ou chuva, campo `w`), `segredo` (campo `g`), `arco.1` e `arco.2` (campo `k`).

## As regras da escrita

1. **Propósito em cada detalhe.** Toda fala leva a uma pessoa, a um lugar, a uma escolha ou a um pedaço do passado. Fala que só enfeita sai.
2. **Ninguém explica a história.** Como em Dark Souls, o passado chega em pedaços: um item, um nome gravado, duas pessoas que contam a mesma noite de jeitos diferentes. O jogador monta o resto.
3. **Gente fala como gente.** Como em The Witcher 3, cada pessoa quer uma coisa, esconde outra e às vezes mente. Ninguém delira em voz alta, ninguém faz piada boba, ninguém fala por enigma só para parecer misterioso. O estranho está nos fatos, não no jeito de falar.
4. **As falas se cruzam.** O que um diz, outro confirma, desmente ou completa. Quem segue as contradições acha as quests.
5. **Ninguém repete o que outro já disse com as mesmas palavras.** Cada pessoa tem vocabulário, ritmo e assunto próprios.

## Falas para a IA de voz

Cada personagem tem **uma fala de apresentação**, como em Diablo 2: curta, marcante, dita quando o jogador chega perto ou abre a conversa. Só essas são gravadas por enquanto; o resto aparece como texto.

Cada fala gravável vem com:
- **ID** (`voz:...`), que vira o nome do arquivo de áudio.
- **Notas de voz:** idade e corpo da voz, tom, emoção, ritmo, pausas e a pronúncia dos nomes próprios.
- Pausas escritas assim: `…` é uma pausa curta; `[pausa]` é uma pausa de um segundo ou mais.
- Sotaque de base para todos: português do Brasil, fala do interior, sem gíria moderna. Anões e gente de Ukhumar têm marcas próprias, descritas em cada ficha.

No fim do arquivo há o bloco **Para a IA de voz**, com todas as falas graváveis em JSON Lines, uma por linha, prontas para passar ao gerador. Nenhum serviço de voz foi escolhido nem usado.

## O que esta versão cobre

- O mundo, as figuras do passado, a main quest, as 25 side quests e os eventos globais.
- A ficha completa de cada morador com nome: 51 da vila, 12 de Salmoura, 5 crianças de Salmoura, os mortos lembrados, os chefes e a gente nova das quatro cidades ainda não construídas.
- As falas dos sobrevoos de Orbelkampaxis.
- Os diálogos cruzados que levam às quests.
- As falas e mensagens atuais que fogem das regras, com a substituta.
- Os textos de sistema (avisos, combate, tarefas, falas antigas do jogo base, itens e menus), todos lidos, com o que muda na Parte 9.
- O inventário de todo texto que o jogo mostra hoje está no arquivo irmão `ROTEIRO-INVENTARIO.md`, com arquivo, linha e destino de cada texto.
- Há quanto tempo a névoa desceu fica em aberto, por decisão de 21/12/2026: 46 anos pelas tábuas, cem pela história, sem explicação.

# Parte 1. O mundo

Esta parte é para quem escreve, não para o jogador. Aqui a verdade é dita inteira. No jogo ela só aparece em pedaços.

## O que o povo diz e o que é verdade

| O povo diz | A verdade | Onde o jogador descobre |
|---|---|---|
| A névoa prende a vila. [R] | A névoa guarda. O vale inteiro é o monte de Orbelkampaxis, e o Avarento não perde nada do que é dele. [M] | Ato III, no covil |
| Os sinos protegem. [R] | Os sinos marcam posse. Por isso as coisas da névoa não entram: o que está marcado já tem dono. [M] | A estola do Padre Tadeu, o livro do primeiro padre |
| Quem sai volta sem nada; quem insiste volta sem nome. [R] | A névoa devolve cada pessoa uma vez só. O que ela tira de quem insiste vai para o monte. [R + M] | O Thrain ou a Zulmira, no Ato I |
| O afogado é coisa da névoa disfarçada. [R] | Ele é o acidente deste ano de Salmoura. Coisa gasta não é mais do monte, e por isso ele passa. [M] | Salmoura, Ato II |
| A névoa desceu há cem anos. [R] | Fica em aberto, por decisão de 21/12/2026. As quarenta e seis tábuas do mastro e a idade do Seu Tomé apontam para 46 anos; a história e a catedral falam em cem. O jogo mostra os dois números e não explica. | As tábuas da Perpétua, a idade do Seu Tomé, a placa da catedral |
| O acordo é antigo, do tempo da tataravó. [R] | O acordo foi feito na câmara sob o poço, antes dos sinos, e é renovado a cada geração por quem benze. A Quitéria renovou e assinou pelo nome de outra pessoa: o do afogado. [R + M + N] | O Cobrador, no sopé da montanha |
| Cada cidade fez o seu acordo. [R] | Os seis acordos são cópias de um só, o da vila. Todos pagam a mesma coisa com nomes diferentes. [M] | O contrato de Aurelia, a cabeça de Ukhumar |

## A ordem dos acontecimentos

Ninguém no jogo conta isto em ordem. A tabela serve para que nenhuma fala contradiga outra. Há quanto tempo a névoa desceu fica em aberto: nenhuma fala diz um número que desminta o outro, e quem cita "cem anos" ou "quarenta e seis tábuas" fala só do que viu.

| Quando | O que aconteceu | Origem |
|---|---|---|
| Antes de tudo | O Primeiro Rosto chega seguindo as pedras e funda Ukhumar. Os anões cavam a serra. Existe uma igreja mais funda que a de hoje, a do mapa do Irmão Calisto, de 1180. | [R + N] |
| Antes da névoa | O Bispo Ulrico ergue a catedral. A vila velha tem estrada, feira e escola; a Catarina dá aulas lá. | [R + nome N] |
| O acordo | Na câmara sob o poço, a vila promete o vale a Orbelkampaxis em troca de não ser levada. Brígida dos Sinos assina. | [M + N] |
| O inverno da névoa | O rio congela por dentro, a água do poço fica preta três dias (o Seu Tomé bebe no segundo), e na quarta manhã a estrada não está mais lá. | [R] |
| Os primeiros devolvidos | Voltam sem roupa, sem comida e sem ferramenta. O moleiro nunca mais fala; a filha do ferreiro ri quando ouve sino. O Padre Tadeu escreve: "Eles não nos prendem. Eles nos devolvem." | [R; nome N] |
| O pacto dos sinos | Brígida manda fundir sinos, gravar o símbolo nas portas e acender vela em toda janela. | [R; nome N] |
| O mesmo inverno, em Salmoura | A primeira do acordo é dada ao lago. A cidade passa a perder uma pessoa por ano e a chamar isso de acidente. | [R] |
| Depois | O Padre Tadeu tenta sair com um grupo; param na fronteira e fundam Derradeira. Os credores compram o contrato de Aurelia. Ferrugal deixa a forja apagar uma vez e perde o turno de Mestre Gundar. A mina da vila é fechada por dentro pelo Thrain. | [R + N] |
| Noite de vento | O Bispo Ulrico tranca a catedral por dentro. O banquete de cem lugares. O Baltasar foge. | [R; nome N] |
| Dezenove invernos atrás | O marido da Dona Amélia sai para buscar lenha. | [R] |
| Anos recentes | O Capitão Heitor sai para fechar o portão norte. A Beatriz some na noite dos treze toques. O Padre Anselmo chega para uma missa e fica. A Leocádia chega a Salmoura com um caderno em branco. | [R] |
| Este ano | Salmoura amarra o afogado e o afunda. Ele se solta. O Seu Tomé acende o lume no píer, deixa o caldo e a trouxa, e volta para buscá-lo. | [M] |

## As figuras do passado

Ninguém vivo as conheceu direito. Cada uma se completa juntando itens de várias quests.

### Brígida dos Sinos
A benzedeira que fundiu os sinos e mandou acender as velas [R]. O povo diz que é a tataravó da Quitéria [R]; pela conta das tábuas, não poderia ser tão velha. A diferença fica sem explicação, por decisão de 21/12/2026. Assinou o acordo na câmara sob o poço. Ukhumar talhou o rosto dela, o segundo rosto que o Primeiro Rosto fez. Na parede da câmara há a sombra dela, com sinos no pescoço, ao lado da sombra de uma menina com uma vela.
**Pedaços:** o quinto fragmento de rosto (Ukhumar), a sombra na câmara (Ato III), as falas da Quitéria.

### Padre Tadeu
O padre que escreveu a frase da tela inicial [R]. Tentou sair com os que acreditavam nele e parou onde hoje é Derradeira. Bordou a frase na estola; do avesso, com a mesma letra tremida, bordou outra: "Devolvem para alguém."
**Pedaços:** o livro da capela (Ato III), a estola (Derradeira).

### Bispo Ulrico, o Oco
Ergueu a catedral e a trancou por dentro numa noite de vento [R]. Mandou servir um banquete de cem lugares para quem já não comia [R]. Ainda espera a congregação [R].
**Pedaços:** o cardápio (ladrões), a chave que é um livro (Ato III).

### Os primeiros devolvidos
O moleiro que nunca mais falou e a filha do ferreiro que ria quando ouvia sino [R]. A história se repete hoje no Gaspar e na Clara, e ninguém na vila comenta a semelhança.

### A primeira do acordo
Dada ao lago no ano em que a estrada sumiu, com as quarenta e seis tábuas nas costas [R]. O quadro vazio da capela é o lugar do nome dela, que nunca foi escrito [M].

### Os Sete Credores
Compraram o sino maior e o contrato de Aurelia [R]. Os nomes estão nos selos: Aurélio Prata, Bernardo Lacre, Cândida Ourives, Firmo Penhor, Heloísa Dízima, Joaquim Fiança e o sétimo, sem data de morte [N]. A Leocádia ocupava o sétimo selo e foi embora com uma cópia do livro [S].

### Mestre Gundar
Chefe do turno que deixou a forja de Ferrugal apagar uma vez. O turno não subiu [R para o turno; nome N]. É o primeiro nome da lista do Thrain e o único que não responde.

### O Primeiro Rosto
O escultor que chegou antes da névoa seguindo as pedras [R] e talhou o próprio rosto primeiro [N]. Cinco fragmentos contam a vida dele.

### Capitão Heitor
Saiu para fechar o portão norte; o portão estava fechado por fora [R]. O dente de ouro da Catarina é dele, dado depois de ele sumir [R]. Ficou em Derradeira, fechando portas à noite [S].

### Orbelkampaxis, o Avarento
Conta ouro e sinos fundidos [R]. Aceita tributo uma vez e se enfurece se pegarem do monte [R]. O vale é o monte [M]. A chama em olho de réptil do lampião é o olho dele contando as luzes [M].

## Os lugares e o que cada um guarda

| Lugar | O que guarda | Origem |
|---|---|---|
| A lagoa da abertura (⚠️ fora do jogo desde 24/12; lugar e textos a readequar, `COMECO-NO-VALE.md`) | A tábua com o nome riscado, a trouxa com o sino da Beatriz, o lume do Seu Tomé | [R + M] |
| A laje de nomes na estrada | Nomes riscados em fila; "faltam dois para acabar a laje" | [R] |
| A câmara sob o poço | Onde o acordo foi feito; as duas sombras na parede; o degrau a onze palmos abaixo da água | [R + M + S] |
| A cripta | O Guardião e o badalo; os pregos compridos que alguém tira por dentro | [R] |
| A mina da vila | A batida que responde, a mesma de Ferrugal | [R + M] |
| A catedral | O Bispo Oco, o banquete, o livro do primeiro padre | [R + M] |
| Círculo Ancestral | A terceira pedra, com o nome antigo da Ymra | [R] |
| A terra arada | Sulcos retos que, vistos da Viúva, formam uma lista de nomes | [R + S] |
| O Covil | Pedra morna, neve que não para no ombro, o monte | [R + M] |
| O Circo do Sino | A geleira que canta no degelo; o cervo branco | [R + S] |
| O Vale Afogado | Telhados que viram caminho na cheia; sinos debaixo da água | [R] |

# Parte 2. A main quest

Copiada da proposta aprovada em 21/12/2026. Marcas desta parte: [F] veio do Felipe, [R] repositório, [N] ideia nova daquela proposta, hoje aprovada.

A main quest em uma frase: o afogado era o pagamento deste ano ao lago, e por ter sido “gasto” é o único que a névoa deixa passar; ele atravessa as cinco cidades, desfaz ou mantém cada acordo e chega à montanha, onde descobre o que a vila prometeu em troca dos sinos.

Proposta aprovada em 21 de dezembro de 2026, com as cinco decisões no fim. Nada foi mudado no jogo nem no repositório.

### Como ler

Cada ideia leva uma marca de origem:

- **[F]** veio de você, na mensagem de hoje.
- **[R]** já está no repositório (código ou `docs/`), com o arquivo entre parênteses quando ajuda.
- **[N]** é ideia nova minha, para você aprovar ou cortar.

A pergunta que segura a história inteira vem do próprio jogo [R]: “Eles não nos prendem. Eles nos devolvem.” Devolvem por quê, e para quem?

### Prólogo: o afogado e o Velho

Sua abertura fica como está: o afogado escapa da morte, é encontrado nos arredores, seca a roupa, come e é resgatado pelo Velho, que o leva a Barathrum [F]. O jogo já tem quase tudo isso no chão, e esses detalhes viram as primeiras pistas da main quest.

- **Amarrado para afundar [R]** (`80-abertura.js`): pulsos, cintura com peso e tornozelo. Ninguém se afoga assim por acaso. Alguém o jogou.
- **A tábua com o nome riscado [R]**: “Riscaram o nome com força. Ainda dá para ler: é o seu.” É o mesmo costume do mastro de Salmoura, onde a Perpétua prega uma tábua por ano.
- **A trouxa com o nó dele [R]**: dentro, um sino de criança sem badalo. Alguém acendeu o lume, deixou caldo quente e foi embora antes de ele subir.
- **Os nomes da laje [R]**: nomes riscados em fila na beira da estrada, o último ainda com pó de pedra. “Faltam dois para acabar a laje.”
- **O Velho [F]** é quem volta para buscá-lo. Proponho que seja ele quem acendeu o lume e deixou o caldo [N], o que ajusta a fala atual da trouxa, que hoje aponta para a Quitéria (`ELENCO.md`). O Velho é o Seu Tomé, o velho do poço [R].

**Objetivo ao fim do prólogo:** chegar vivo à vila e descobrir quem o afogou.

### Ato I: Barathrum, a vila dos sinos

O ato termina quando o afogado atravessa a névoa e volta inteiro, provando que ele, e só ele, passa.

1. **Ser tolerado.** Os pedidos da vila já existem e viram a porta de entrada [R] (`game-source.html`): a erva amarga da benzedeira, o badalo do sineiro, a comida do velho do poço e as velas da capela. A vila o trata como coisa da névoa disfarçada [R].
2. **O badalo na cripta.** Descer à cripta, vencer o Guardião e devolver o badalo ao Elias [R]. Novo: o badalo não cabe no sino da torre. Ele cabe no sino de criança da trouxa [N]. O Elias reconhece o sino: era da Beatriz, a filha que sumiu na noite em que o badalo sumiu [R + N].
3. **A regra.** O Thrain, que guarda os nomes de cor, ou a Zulmira, a única que sai e volta, conta a regra que a vila não sabe [R] (`MAPA-COLOSSAL.md`): a névoa devolve cada pessoa uma vez só. Quem já foi devolvido passa. O afogado já foi devolvido pelo lago [R].
4. **O livro do portão.** O Davi, escondido na mata, roubou o registro do portão, onde o próprio nome saía e não voltava [R]. No livro há também o nome do afogado, com uma data de saída de anos atrás [N]. Ele já morou aqui, ou alguém com o nome dele.
5. **A estrada do sul.** Com o sino da Beatriz tocando na mão, a névoa abre a estrada de Salmoura, que já existe no jogo [R]. O afogado vai a pé ou paga o Otávio na lagoa [R].

**Chefe do ato:** o Guardião da Cripta [R].\
**O que o jogador leva:** o sino da Beatriz, a regra da névoa e a pergunta “por que meu nome estava na laje?”.

### Ato II: os seis acordos

O ato mostra que cada cidade fez o seu acordo com a névoa [R], e que todos pagam a mesma coisa com nomes diferentes [N]. Salmoura vem primeiro porque já está construída; as outras quatro ficam em ordem livre [N].

#### Salmoura: o afogado era o acidente deste ano

- **A revelação [N]:** o preço de Salmoura é uma pessoa por ano, e todos dizem que foi acidente [R]. Este ano a pessoa foi ele. A tábua da lagoa era para o mastro da Perpétua, e alguém riscou o nome antes de pregar.
- **Quem riscou [N]:** a pergunta que leva o jogador pela cidade. O caderno da Leocádia tem uma folha em outra letra, com um nome por ano [R], e o último nome é o dele. Os nove barcos do Belmiro com risco de faca na proa [R] contam quem remou até o fundo.
- **A capela e a tábua sem nome [R]** (`88d-capela.js`): escrever o próprio nome, escrever “ninguém” ou quebrar. A escolha já existe e passa a abrir a luta de jeitos diferentes, como na proposta da chefe.
- **Chefe: a primeira do acordo [R, escolhida hoje]:** uma mulher só, com o rosto de todos os acidentes, a filha da Perpétua entre eles. O quadro vazio da parede é o lugar do primeiro nome, que nunca foi escrito. Ela reconhece o afogado: ele é o único acidente que não entrou nela [N].
- **Escolha:** vencer e acabar o acordo, ou escrever o nome de outra pessoa e mantê-lo (ponto aberto na proposta da chefe).

#### As quatro cidades

| Cidade | O que o afogado descobre ali [N] | Lugar e chefe [R] | Escolha do acordo |
| --- | --- | --- | --- |
| Ferrugal | A batida que responde na mina da vila e na galeria de Ferrugal é a mesma. Quem bate do outro lado está contando o que é seu. | Galeria que respondeu; o Turno Perdido | Deixar a forja apagar (o turno preso sobe, Ferrugal perde o aço) ou mantê-la |
| Aurelia | O contrato de Aurelia é cópia de um mais velho. Uma linha diz “o que é guardado não sai”. Falta a assinatura do original. | Porão dos contratos; o Sétimo Selo | Rasgar a dívida dos que dormem fora ou cobrá-la |
| Ukhumar | A cabeça inacabada é o rosto de quem assinou o acordo da vila. Não tem rosto porque o nome foi levado. | Cabeça inacabada; o rosto sem dono | Dar ao rosto o nome que faltava, ou deixá-lo vazio |
| Derradeira | O sineiro que voltou duas vezes prova que a regra quebra: na segunda volta, a névoa leva o nome. “Quem insiste, volta sem nome” [R]. | Cemitério maior que a praça; o sineiro que voltou duas vezes | Fechar a porta aos que voltaram errados ou mantê-la aberta |

Cada cidade vencida entrega um pedaço do mesmo segredo e um caminho para a catedral [N]. O barco do Otávio sobe os rios até três estradas [R], o que permite voltar a Salmoura entre uma cidade e outra.

**O que o jogador leva:** a certeza de que os seis acordos são cópias de um só, o da vila, e o nome de quem cobra: o Cobrador, no sopé da montanha, que lembra o que a vila prometeu [R].

### Ato III: a catedral, o Cobrador e a montanha

O ato responde “devolvem para quem?”: a vila não está presa, está guardada, e quem guarda é o dragão [N].

1. **A catedral sitiada.** Com os pedaços das cidades, o afogado entra pela porta ou pelo vitral e vence o Bispo Oco [R]. A “única chave que já abriu a névoa” [R] não é de ferro: é o livro do primeiro padre, com a frase “Eles não nos prendem. Eles nos devolvem.” e, na página seguinte, o acordo inteiro [N].
2. **A igreja debaixo da nossa.** O Irmão Calisto tinha razão: o mapa dele aponta para a câmara megalítica sob o poço da praça [R]. É lá que o acordo da vila foi feito, antes dos sinos [N].
3. **O Cobrador.** No sopé da montanha, ele lê em voz alta o que a vila prometeu [R]. A Quitéria assinou por outra pessoa [R], e o nome dessa pessoa é o do afogado [N]. Por isso o nome estava no livro do portão com data antiga: a vila o prometeu antes de ele nascer, ou antes de ele chegar.
4. **A revelação [N].** Orbelkampaxis, o Avarento, guarda tudo o que é seu e não deixa nada sair do monte [R]. O vale inteiro é o monte. O anel de sinos não protege: marca o que é dele, e por isso as coisas da névoa não entram. A névoa devolve quem tenta sair porque o Avarento não perde nada. O que ela tira de quem insiste (roupa, comida, ferramentas, e por fim o nome) vai para o monte. A chama em olho de réptil do lampião é o olho dele contando as luzes: “casa apagada é casa entregue” [R + estética aprovada].
5. **Por que o afogado passa [N].** Salmoura o pagou ao lago. Coisa gasta não é mais do monte. Ele é o único ser vivo do vale que o dragão não conta.
6. **O covil.** A luta, o tributo ou a fuga com Orbelkampaxis [R: aceita tributo uma vez e se enfurece se pegarem do monte]. No monte estão as roupas dos que voltaram sem nada e uma pilha de nomes, entre eles o do afogado, o da Beatriz e o do marido da Dona Amélia [N].

**Chefes do ato:** o Bispo Oco [R] e Orbelkampaxis [R]. O Cobrador pode ser luta ou conversa [N].

### Pontos de decisão e finais

Quatro escolhas decidem o fim. O jogo guarda cada uma no save, como já faz com a tábua sem nome [R].

1. **A tábua sem nome, na capela [R]:** o próprio nome, “ninguém” ou quebrar. Muda como a primeira do acordo abre a luta e o que Salmoura pensa dele.
2. **Os acordos [N]:** em cada uma das cinco cidades, quebrar ou manter. O jogo conta quantos foram quebrados, de 0 a 5. Quebrar sempre tem preço para a cidade (sem peixe por uma estação, sem aço, sem crédito, rostos esquecidos, devolvidos errados na rua).
3. **O nome dele [N]:** no monte do dragão, pegar o próprio nome de volta ou deixá-lo lá. Pegar enfurece o Avarento [R].
4. **O que fazer com o Avarento [R + N]:** lutar, pagar o tributo uma vez ou tomar o lugar dele.

| Final [N] | Como chegar | O que acontece |
| --- | --- | --- |
| A estrada volta | Quebrar 4 ou 5 acordos, pegar o nome e matar o dragão | A névoa recua e a estrada da quarta manhã reaparece. Tudo o que o monte guardava volta de uma vez, inclusive os que voltaram errados. A vila fica livre e com medo. |
| O novo Avarento | Tomar o lugar do dragão, com qualquer número de acordos | O vale fica guardado para sempre e a névoa não leva mais ninguém. O afogado nunca sai. A chama do lampião passa a ter o olho dele. |
| Quem sai, volta sem nada | Pagar o tributo e deixar o nome no monte | Ele atravessa a névoa sozinho e chega ao mundo de fora sem nome e sem memória. A vila continua fechada. É o único final em que ele sai. |
| O acidente | Ter escrito o nome de outra pessoa na capela e manter Salmoura | Ele vira o Cobrador do próximo ciclo. Na última cena, prega uma tábua com um nome no mastro da Perpétua. |

Os quatro finais não dependem da ordem das cidades, só das escolhas. A vida dos moradores encontrados pelo caminho (Beatriz, o marido da Dona Amélia, o João da Mó) muda o epílogo de cada final [N].

### Decisões tomadas

As cinco escolhas que mudavam o resto da história foram decididas em 21 de dezembro de 2026.

1. **O Velho é o Seu Tomé**, o velho do poço [R]. Ele bebeu a água preta e sabe quando vai chover, e o poço dele leva à câmara do Ato III.
2. **Quem afogou o herói foi Salmoura.** Ele era o acidente deste ano [N], o que liga a abertura à capela.
3. **A vila prometeu o vale ao dragão.** Orbelkampaxis guarda o vale como monte [N], e é por isso que a névoa devolve, que o afogado passa e que o lampião tem o olho dele.
4. **Salmoura vem primeiro**, e Ferrugal, Aurelia, Ukhumar e Derradeira ficam em ordem livre.
5. **Os quatro finais ficam.** “Quem sai, volta sem nada” é o mais próximo do tom do jogo.

Duas coisas do jogo mudam quando a main quest entrar no código: a fala da trouxa na lagoa, que hoje dá a entender que o lume foi da Quitéria e passa a ser do Seu Tomé, e a regra “o acordo entre seis”, que passa a ser cópia de um acordo só.

# Parte 3. Side quests e eventos globais

Copiada da proposta aprovada em 21/12/2026. Os diálogos que levam a cada quest estão na Parte 6.

São 25 side quests e 22 eventos globais, todos presos a moradores e segredos que já existem. Cada side quest fecha o segredo de alguém e entrega uma de três coisas: uma pista da main quest, um preço menor para quebrar um acordo, ou uma linha diferente no epílogo. Os eventos fazem o vale andar sozinho: pelas quatro estações do jogo, pelo clima e pelas escolhas da main quest. Proposta aprovada em 21 de dezembro de 2026, com as cinco sugestões aceitas. Nada foi mudado no jogo nem no repositório.

### Decisões tomadas

1. **Tamanho:** quatro side quests em Salmoura e em Derradeira, três em Ferrugal, Aurelia e Ukhumar, e oito na vila e na estrada. Começa por Salmoura, que já está construída.
2. **O acidente do ano continua acontecendo:** enquanto o acordo de Salmoura durar, a cada ano do jogo (24 dias) um morador de Salmoura com nome morre “por acidente”. Nunca leva quem está no meio de uma quest com você.
3. **Quebrar Ukhumar faz o vale esquecer nomes:** os moradores voltam a ser só a descrição “à primeira vista” até se apresentarem de novo. Usa um sistema que o jogo já tem.
4. **Side quests amaciam o preço dos acordos:** abastecer Ferrugal de peixe, por exemplo, faz a cidade sobreviver sem a forja. Dá peso ao comércio entre praças.
5. **Crianças nunca morrem** em side quest nem em evento; o pior que acontece a elas é sumir e voltar.

### Como ler e as regras do desenho

Cada ideia leva uma marca de origem: **[R]** já está no repositório, **[M]** está na main quest aprovada, **[N]** é ideia nova para você aprovar ou cortar.

- **Ninguém explica a história.** Como em Dark Souls, o passado do vale chega em pedaços: a descrição de um item, um nome gravado, um lugar em ruína, duas pessoas que contam a mesma noite de jeitos diferentes. O jogador monta o resto.
- **Cada side quest deixa um item histórico** com descrição curta, um lugar que fica mudado e uma figura do passado que aparece sem ser apresentada.
- **Gente fala como gente.** Cada morador quer uma coisa, esconde outra e às vezes mente. Nada de delírio nem frase de efeito: o estranho está nos fatos, não no jeito de falar.
- **A side quest nunca decide a main quest.** Ela muda o que cada decisão custa e o que o epílogo conta.
- **Propósito em cada detalhe.** Item, lugar, fala ou aviso que não leva a uma pessoa, a uma escolha ou a um pedaço do passado sai da proposta.
- **Tudo fica no save com nome próprio**, como a tábua sem nome já faz [R].

#### As figuras do passado

São os “famosos” do vale: ninguém vivo os conheceu direito, mas todo mundo tem um pedaço deles. Cada um se completa juntando os itens de várias quests.

| Figura | Quem foi | Onde estão os pedaços |
| --- | --- | --- |
| Brígida dos Sinos [R + nome N] | A benzedeira que mandou fundir os sinos e acender as velas, tataravó da Quitéria | Vila, Ukhumar, câmara sob o poço |
| Padre Tadeu [R + nome N] | O padre que escreveu “Eles não nos prendem. Eles nos devolvem.” | Capela da vila, Derradeira |
| Bispo Ulrico, o Oco [R + nome N] | Construiu a catedral; ainda espera a congregação | Catedral, ladrões, Aurelia |
| Os primeiros devolvidos [R] | O moleiro que nunca mais falou e a filha do ferreiro que ria de sino | Moinho, forja, Derradeira |
| A primeira do acordo [R] | A afogada do ano em que a estrada sumiu; o nome nunca foi escrito | Salmoura |
| Os Sete Credores [R + nomes N] | Compraram o sino maior e o contrato de Aurelia; um selo sempre vago | Aurelia, Salmoura |
| Mestre Gundar [N] | Chefe do turno que deixou a forja de Ferrugal apagar e não subiu | Ferrugal, forja da vila |
| O Primeiro Rosto [N] | O escultor que talhou o primeiro rosto de Ukhumar, o próprio | Ukhumar, o Círculo Ancestral |
| Capitão Heitor [R] | Saiu para fechar o portão norte; o portão estava fechado por fora | Vila, Derradeira |
| Orbelkampaxis [R] | O Avarento; o vale é o monte dele [M] | Em toda parte, como marca de posse |

### Salmoura

Quatro quests, todas dentro do que já está construído. Juntas, elas contam a fundação da cidade e como o acidente é escolhido, sem que ninguém diga isso em voz alta.

#### A tigela pequena

**Quem:** Tilde, Domitila e Perpétua [R]. A Tilde põe uma tigela a mais todo dia e a madrinha diz que não mandou [R]. De manhã a tigela pequena está vazia. À noite, as pegadas pequenas da capela [R] vão até a porta da Domitila [N]. A Marisa diz que a tigela pequena é dela e que na capela a água é morna [R]. Quem segue as pegadas com vela, três noites seguidas, vê a Marisa levar a tigela para dentro da capela, onde alguém maior a espera na água: a filha da Perpétua, que a mãe diz que cresceu [R + N].

- **Item:** *Colher de pau pequena.* “Roída na ponta. Em Salmoura se cozinha para dez desde a noite em que nove voltaram. Ninguém chama a décima tigela de desperdício.”
- **Lugar:** a soleira da Domitila ganha uma marca de sal que ninguém varre.
- **Para a main:** contar à Perpétua faz a filha sair do corpo da primeira do acordo antes da luta: uma fase a menos, e a Perpétua deixa de pregar a tábua deste ano [M + N].
- **No epílogo:** em “A estrada volta”, a Perpétua prega uma tábua com o nome da filha e a palavra “voltou”.

#### A noite sem farol

**Quem:** Onofre e Leocádia [R]. O Onofre acende há quarenta anos; uma noite não acendeu [R]. O livro do farol tem uma linha por noite. Uma vez por ano a linha fica em branco, e foi assim na noite em que o afogado afundou [N]. No caderno da Leocádia, no mesmo dia de cada ano: “óleo, Onofre, não devido” [N].

- **Tarefa:** manter o farol aceso numa noite de névoa fechada, com pavio da Ifigênia e óleo trocado com a Benedita [R + N].
- **Item:** *Livro do farol.* “Quarenta anos de ‘aceso’. Uma vez por ano, nada. Nunca na mesma estação, para ninguém reparar.”
- **Escolha:** contar na praça (o Onofre perde a cidade e vira boato [R]) ou guardar.
- **Para a main:** é a pista que leva à folha em outra letra do caderno [M].
- **Propósito extra:** dá razão de história ao farol forte de longe, que hoje está pendente [R].

#### O décimo quinto casco

**Quem:** Ivo, Celestino e Belmiro [R]. O Ivo mergulha onde a capela afundou e volta com um prego, nunca o mesmo [R]. Cada prego saiu de um barco que remou até o fundo e voltou vazio [N]. Com doze pregos, o Celestino termina o décimo quinto casco do estaleiro [R].

- **Tarefa:** mergulhar com o fôlego que já é regra no jogo [R] e achar os pregos que faltam.
- **Item:** *Prego de casco verde.* “Celestino diz que prego não mente: entra torto onde a mão tremeu. Este entrou torto onze vezes.”
- **Figura:** o irmão do Belmiro, cujo nome está na tábua que ele herdou [R], remou o primeiro desses barcos [N].
- **Escolha:** dar o casco ao Otávio (abre a travessia até a capela por fora) ou queimá-lo na praça (o Belmiro perde quem rema para ele).

#### A brasa que não apaga

**Quem:** Dico e Severo [R]. O Dico viu alguém atiçando a brasa de noite, e não era o tio [R]. É um devolvido da casa das roupas secas em pregos [R], um dos barqueiros que fundaram Salmoura [N]. Ele não fala; só diz os nomes dos barcos da fundação.

- **Item:** *Atiçador da fundação.* “Ferro de Ferrugal, cabo de Salmoura. Quem fica, mantém.”
- **Escolha:** deixar o barqueiro descansar. O fumeiro apaga pela primeira vez em três gerações, e Salmoura passa uma noite como casa entregue [R + N].
- **Para a main:** liga a regra “casa apagada é casa entregue” [R] ao olho que conta as luzes [M].

### Ferrugal

Cidade ainda não construída no jogo. As quests partem dos anões e do ferreiro da vila, que já existem, e criam a gente de Ferrugal de que a história precisa, marcada [N].

#### Os nomes do Thrain

**Quem:** Thrain e Borin [R]. O Thrain fechou a mina com as próprias mãos e sabe de cor quem ficou [R]. O Borin é filho dele e não admite [R]. É preciso levar o velho pelo Colo da Forja, onde o fôlego acaba antes da estrada [R], até a galeria que respondeu.

- **Na galeria:** o Thrain diz os nomes em voz alta. Cada nome que a pedra responde com uma batida tira um mineiro do Turno Perdido [N]. O último nome ele não diz. O Borin diz: é o da mãe dele [N].
- **Item:** *Martelo de fechar.* “Cabo curto, cabeça gasta de um lado só. Quem fecha uma mina por dentro fica do lado de fora, e lembra.”
- **Figura:** Mestre Gundar é o primeiro nome da lista e o único que não responde [N].
- **Para a main:** o Turno Perdido luta com menos homens, e a batida da vila e a de Ferrugal se provam a mesma [M].
- **No epílogo:** pai e filho se chamam assim pela primeira vez, em qualquer final em que os dois vivam.

#### A cantina das fichas

**Quem:** Hilda Escora, viúva de desabamento que toca a cantina do turno [N; as viúvas são R]. Ferrugal tem aço e falta comida [R]. Ela pede três cargas de peixe defumado de Salmoura, o plano de comércio que o mapa já descreve [R]. Peso, validade e estrada são o custo [R].

- **Item:** *Ficha de turno.* “Cobre batido com o nome de um homem que não subiu. Vale uma tigela. Nenhuma viúva gasta a do próprio marido.”
- **Para a main:** com as três cargas entregues, deixar a forja apagar não mata Ferrugal de fome [N]. Sem elas, o preço do acordo quebrado é a cidade vazia no epílogo.
- **Propósito:** é a quest que ensina o comércio entre praças com uma razão humana.

#### A bigorna que veio nas costas

**Quem:** Borin e Martim Brasa [R]. O Borin trouxe a bigorna nas costas quando a mina fechou [R]. Em Ferrugal falta a primeira bigorna da forja, e a forja de Gundar apagou na semana em que ela saiu [N].

- **Item:** *Lasca da bigorna.* “Falta um canto na bigorna do Borin. O canto está em Ferrugal, pregado sobre a porta do turno, como quem guarda o lugar de alguém.”
- **Escolha:** devolver a bigorna (a vila fica só com o Martim, o preço do ferro sobe e a rivalidade dos dois [R] acaba em favor dele) ou guardá-la (Ferrugal desconfia de você até o fim).
- **Junto:** o Dwalin, que mente que viu a serra por dentro [R], pede para ir. Lá a mentira aparece, e ele pode ficar como aprendiz do turno [N].

### Aurelia

Cidade ainda não construída no jogo. As três quests ligam a cidade do crédito a gente que já existe em Salmoura, na vila e entre os ladrões; quem mora lá é marcado [N].

#### O sétimo selo

**Quem:** Leocádia [R] e os credores de Aurelia [N]. A Leocádia chegou a Salmoura com um caderno em branco [R]. Em Aurelia, um selo está sempre vago [R]. O escrivão reconhece a letra de uma página do caderno: é a de quem ocupava o sétimo selo e foi embora [N].

- **Item:** *Meio selo de cera.* “Sete selos fecham o contrato da cidade. Um está sempre vago. Esta é a metade que saiu com quem saiu.”
- **Figura:** os Sete Credores, cujos nomes estão nos selos da sala de contratos; seis com data de morte, um sem [N].
- **Escolha:** dizer onde ela está (Aurelia manda cobrar, e as dívidas de Salmoura passam para eles) ou queimar a página.
- **Para a main:** com as duas metades do selo, o Sétimo Selo luta incompleto [N].

#### Os que dormem fora

**Quem:** uma família posta do lado de fora à noite por dívida, como manda o acordo [R]. Dá para passar a noite com eles mantendo o lampião e o sino da arcada acesos, ou pagar a dívida com crédito, a moeda da cidade que já é regra no jogo [R].

- **Item:** *Recibo de uma noite.* “Aurelia dá recibo até de noite passada ao relento, assinado por quem sobreviveu. Os recibos dos outros ficam em branco e são guardados do mesmo jeito.”
- **Para a main:** cada família salva pesa na escolha de rasgar ou cobrar a dívida [M], e quem sobreviveu aparece no epílogo.

#### O sino vendido três vezes

**Quem:** Duarte, Lia e Cosme Fagulha [R]. O Duarte vendeu o mesmo sino três vezes ao mesmo dono [R]. Os gêmeos chegaram à vila num cesto com um sino pequeno dentro, que sumiu [R]; a Lia guarda esse sino escondido, e ele só toca perto do Cosme [R]. O cesto tinha dois sinos, um por gêmeo [N]. O do Cosme é o que o Duarte vendeu três vezes a um credor de Aurelia [N].

- **Item:** *Sino de cesto.* “Pequeno, com o selo de uma casa de Aurelia raspado por dentro. Vendido três vezes ao mesmo homem. Ele pagou as três.”
- **Escolha:** devolver o sino ao Cosme (os dois sinos tocam juntos, e os gêmeos descobrem de onde vieram) ou vendê-lo de volta ao credor.
- **No epílogo:** o Cosme, que aposta que sai do vale antes dos vinte [R], vai para Aurelia no final em que a estrada volta.

### Ukhumar

Cidade ainda não construída no jogo. Moradores novos [N]: o velho Oru, que esculpe os mortos e por isso governa [R para o cargo]; Ilen, aprendiz dele; e Ama do Pigmento, que pinta os olhos das cabeças.

#### O nome debaixo da terceira pedra

**Quem:** Ymra e Bento Forno-Frio [R]. A Ymra nasceu na vila com outro nome, que está debaixo da terceira pedra [R]. A filha do Bento saiu para as pedras há vinte anos, e ele ainda assa um pão a mais [R]. São a mesma pessoa, e só o elenco sabe disso [R].

- **Tarefa:** cavar sob a terceira pedra do Círculo Ancestral, que já existe no jogo, e depois achar em Ukhumar um rosto de moça com as mãos marcadas de forno [N]. Ela deu o rosto para passar pelas pedras e voltou com outro nome.
- **Item:** *Plaquinha de chumbo.* “Letra de criança, enterrada com cuidado de adulto. Em Ukhumar, quem troca de nome enterra o velho onde possa voltar a buscá-lo.”
- **Escolha:** contar ao Bento, contar só à Ymra, ou deixar a placa onde estava.
- **No epílogo:** o arco da Ymra já termina com o Bento levando pão quente às pedras [R]; a quest dá a esse fim um caminho jogável e o rosto em Ukhumar [N].

#### O rosto da estação

**Quem:** Oru e Ilen [N]. Ukhumar talha um rosto por estação, em vida, e o retratado nunca mais pode se olhar na água [R]. Nesta estação a escolhida é a Ilen.

- **Escolha:** deixar talhar, esconder a Ilen (as cabeças de Ukhumar esquecem um rosto naquela estação), ou oferecer o próprio rosto. Na pedra dele o rosto não fica: a pedra racha, porque a névoa não conta quem já foi gasto [M].
- **Item:** *Cinzel de cabo duplo.* “Gasto em dois lugares: um pela mão do mestre, outro pela do aprendiz que segurava junto.”
- **Para a main:** oferecer o próprio rosto revela em Ukhumar o que ele é antes de a cabeça inacabada revelar o resto [M].

#### Os fragmentos do Primeiro Rosto

**Quem:** Ama do Pigmento [N]. Ukhumar paga alto por fragmento antigo [R]. Há cinco espalhados: um no Círculo Ancestral, um na terra arada, um na câmara sob o poço, um no Brejo dos Devolvidos e um no Vale Afogado [lugares R, fragmentos N].

- **Item:** *Fragmento de rosto antigo*, cinco peças. Cada descrição conta um pedaço do Primeiro Rosto, o escultor que chegou seguindo as pedras antes da névoa [R] e talhou o próprio rosto primeiro [N]. A quinta diz: “O segundo rosto que ele talhou foi de uma mulher da vila, com sinos no pescoço.”
- **Figura:** Brígida dos Sinos aparece aqui pela primeira vez, sem nome, só pelos sinos.
- **Para a main:** os cinco fragmentos completam metade da cabeça inacabada, e a escolha de dar a ela o nome que faltava [M] passa a ter um rosto para comparar.

### Derradeira

Cidade ainda não construída no jogo. Moradores novos [N]: Madre Custódia, que está de pé na missa há mais tempo e por isso governa [R para a regra]; o Porteiro, que abre para todo devolvido; e os que voltaram errados, que moram nas casas de madeira dentro das casas de pedra sem teto [R].

#### Qual dos dois voltou

**Quem:** Rosa, Gaspar e Berta da Mó [R]. João e Gaspar entraram juntos na névoa e voltou um; a Rosa não tem certeza de qual [R]. No livro dos recebidos de Derradeira há um “João da Mó” na mesma data [N], e um homem sem voz empurra a roda do moinho de lá.

- **Item:** *Saco de farinha marcado.* “A marca do moinho da vila tem dois irmãos desenhados. Neste saco, alguém raspou um deles.”
- **Escolha:** levar o homem à vila, onde a Rosa decide quem ele é, ou deixá-lo na roda.
- **Para a main:** é o João da Mó que a main quest põe no epílogo [M].

#### A chave gasta por fora

**Quem:** Inês do Véu, Quim Meio-Copo e Lázaro [R]. O Capitão Heitor saiu para fechar o portão norte, e o portão estava fechado por fora [R]. O Quim devia ter fechado naquela noite [R]. O Lázaro desenterrou um, a pedido [R]: foi o caixão do capitão, a pedido da Inês, e estava vazio [N]. No cemitério de Derradeira há uma cova com o nome do Heitor, com data de anos depois de ele sumir [N].

- **Item:** *Chave da guarita norte.* “Gasta no lado de fora do dente. Só quem tranca de fora gasta uma chave assim.”
- **O que se descobre:** o Heitor trancou o portão por fora de propósito, para a névoa não entrar atrás dele, e ficou em Derradeira fechando portas à noite [N].
- **Escolha:** contar à Inês, levar o Quim até a cova, ou devolver a chave sem dizer nada.
- **No epílogo:** o Quim para de beber no final em que sabe; a Inês tira o luto no final em que a estrada volta.

#### A missa de pé

**Quem:** Madre Custódia [N]. Em Derradeira governa quem está de pé na missa [R], e a porta fica aberta a todo devolvido, inclusive os que voltaram errados [R]. A missa dura a noite inteira. Cada um que entra diz uma frase sobre o que perdeu. Quem se senta perde a voz.

- **Figura:** Padre Tadeu. Derradeira é a última parada dos que tentaram sair juntos [R], e foi ele quem os levou [N].
- **Item:** *Estola do Padre Tadeu.* “Bordada com a frase que todos conhecem. Do avesso, com a mesma letra tremida, outra: ‘Devolvem para alguém.’”
- **Para a main:** ficar de pé até o dia dá voto na escolha de fechar ou manter a porta [M], e a frase do avesso é a primeira pista de “devolvem para quem?”.

#### A cadeira sem pó

**Quem:** Dona Amélia [R] e um homem sem nome de Derradeira [N]. O marido dela saiu para buscar lenha há dezenove invernos, e a cadeira dele não junta pó [R]. Em Derradeira, um voltado errado só aceita sentar numa cadeira de um certo feitio e carrega um feixe de lenha que nunca solta.

- **Item:** *Feixe de lenha seca.* “Cortada há dezenove invernos e ainda seca. Quem a cortou não chegou em casa, mas a lenha não sabe disso.”
- **Atravessa a main:** o nome dele está no monte do dragão [M]. Quem leva o nome de volta no Ato III encontra o homem sentado na cadeira da Amélia no epílogo.

### Vila e estrada

Oito quests, todas em lugares que já existem. Elas plantam cedo o dragão, o Cobrador, o bispo e a benzedeira dos sinos, antes que a main quest os explique.

#### Cento e quatro marcas

**Quem:** Rui Lasca [R]. Ele marcou cem árvores na divisa; na volta havia cento e quatro [R]. As quatro marcas a mais, seguidas em ordem, levam à terra arada a sudoeste [R], cujos sulcos retos só se leem de cima [R]. As quatro marcas a mais estavam na altura de criança [R]. Lidos do alto da Viúva, os sulcos são uma lista de nomes da vila [N]. Ninguém diz quem arou.

- **Item:** *Lasca com a marca nova.* “Marca de machado, mas de ninguém da vila: corta da esquerda para a direita, como quem escreve.”
- **Para a main:** a lista dos sulcos tem a mesma ordem da lista que o Cobrador lê no Ato III [M + N]; o jogador liga as duas sozinho.

#### Onze sinos em fila

**Quem:** Jeremias Cajado [R]. Ele perdeu onze ovelhas numa noite sem sangue e achou os sinos delas em fila [R]. A fila aponta para o Covil [N]. No flanco sem neve, onde a pedra é morna [R], há lã presa nas rochas e nenhum osso.

- **Item:** *Sino de ovelha sem amassado.* “Nenhuma marca de dente nem de queda. Quem levou não comeu: guardou.”
- **Para a main:** é o primeiro sinal de que o dragão guarda, e não caça [M]. No monte, no Ato III, estão as onze ovelhas vivas.

#### O cervo branco

**Quem:** Firmino Velho-Faro [R]. Ele seguiu um cervo branco por três dias e voltou três semanas depois [R]. Seguir o cervo leva ao Circo do Sino, onde a geleira canta [R], e pula uma estação inteira do calendário, uma vez só [N].

- **Item:** *Galhada branca.* “Firmino jura que contou dezesseis pontas. Hoje são dezoito. Galhada não cresce depois de cortada.”
- **Propósito:** é a única forma de adiantar o tempo, e o preço é perder o que aconteceu na estação pulada (preços, rostos, um acidente).

#### A criança sem sombra

**Quem:** Mestra Iria e Dália [R]. A Iria anotou uma criança nascida sem sombra; ela não lembra do parto da Dália, nem a mãe; a Dália lembra [R]. Não há escolha nem perigo: é uma quest de achar e juntar.

- **Item:** *Página do caderno da parteira.* “Data, mãe, peso, hora. Embaixo, outra mão: ‘sem sombra’. Na margem, a letra da Iria, anos depois: ‘Não lembro deste parto.’”
- **Lugar:** na câmara sob o poço, no Ato III, há duas sombras pintadas na parede: uma mulher com sinos e uma menina com uma vela [N]. Ninguém diz o que isso significa.

#### O filhote na cerca

**Quem:** Zeca dos Bichos [R]. Ele trouxe um filhote de lobo para casa, levaram de noite, e ele ainda deixa comida na cerca [R]. A alcateia que cerca e conta as perdas [R] tem um lobo de orelha cortada que come dessa comida.

- **Item:** *Coleira de barbante.* “Com um sino pequeno de cerca. O barbante foi roído por fora, não por dentro.”
- **Propósito:** substitui o evento genérico “lobo entrou na vila” por um lobo com história, que só ataca se a comida parar.

#### As cartas da Zulmira

**Quem:** Zulmira e Mateus Vau [R]. Ela é a única que sai e volta, porque nunca olha se está saindo [R]; ele espera por ela e finge que não [R]. Ela carrega cartas entre moradores que já existem e cidades que ainda vão existir [N]. Metade das cartas é para gente que já morreu, e alguém assina por eles [R].

- **Propósito:** é o fio que abre as quests das outras cidades (a carta da Leocádia, o recado do Thrain, a lista da Iria).
- **Item:** *Carta sem destinatário.* “Dobrada muitas vezes e nunca entregue. A letra é a da guarita sul.” O arco dela já tem essa carta [R]; a quest só a põe no fim da linha de entregas.

#### O cardápio do bispo

**Quem:** Baltasar Panela, Catarina e Nico Coruja [R]. O Baltasar cozinhava para o bispo e fugiu na noite em que pediram um prato para muitos que já não comiam [R]. A Catarina era professora na vila velha [R]; o Nico assobia para a vila e alguém responde, o Cosme [R].

- **Item:** *Cardápio do bispo.* “Doze pratos para cem lugares à mesa. Na margem, a letra do bispo: ‘Servir mesmo assim.’”
- **Figura:** Bispo Ulrico, o Oco, aparece pela primeira vez por um papel de cozinha.
- **Para a main:** abre uma terceira entrada na catedral, pela cozinha, além da porta e do vitral [M + N].

#### O sino que só a Clara ouve

**Quem:** Clara Brasa e Elias Badalo [R]. A Clara ouve um sino que ninguém toca desde que a Beatriz sumiu [R]. É o sino da trouxa, o da Beatriz [M]. Com o sino na mão do afogado, ela para de rir na hora errada e o segue até a laje de nomes [R].

- **Item:** *Flecha da Clara.* “Empenada com cuidado e nunca atirada. Ela diz que é para o dia em que o sino parar.”
- **Para a main:** antecipa o reconhecimento do sino pelo Elias no Ato I [M].

### Eventos globais: as regras e as estações

Hoje o jogo sorteia um de seis eventos a cada 110 a 220 segundos reais enquanto o jogador está na vila [R], o que dá de três a seis avisos por dia do jogo. Proponho no máximo um aviso por dia, e cada um com nome, lugar e algo para ir ver.

**Regras de toda mensagem global [N]**

- **Nomeia alguém ou alguma coisa:** um morador, uma casa, um objeto. Nunca “a vila” nem “o povo”.
- **Deixa um gancho:** um lugar que mudou, uma pessoa com algo novo a dizer, um item que só existe enquanto o evento dura.
- **Conta um fato, não um sentimento:** “O Seu Tomé tampou o poço” em vez de “algo terrível paira no ar”.
- **Não se repete** até o gancho ser resolvido ou a estação virar. Nunca aparece no meio de luta ou de conversa.

O ano do jogo tem quatro estações de seis dias cada: inverno, degelo, colheita e a estação das cinzas [R]. Cada estação tem dois eventos.

| Estação | Mensagem | O gancho | Origem |
| --- | --- | --- | --- |
| Inverno | “Dinis Anzol voltou do lago sem a vara. Diz que o gelo estalou por baixo.” | O lago congela por dentro: dá para andar até Salmoura pelo gelo e ver os sinos do Vale Afogado embaixo. O barco do Otávio para. | Rio que congelou por dentro [R]; gelo [N] |
| Inverno, raro | “O Seu Tomé tampou o poço com uma tábua da taverna e não quis dizer por quê.” | Água preta por três dias. O nível desce e mostra o primeiro degrau da câmara do Ato III. | Água preta [R]; degrau [N] |
| Degelo | “Joana Cesta achou uma cesta dela boiando no rio, com um nome trançado no fundo que ela não trançou.” | A cheia abre os telhados do Vale Afogado como caminho. O nome na cesta é o do próximo acidente de Salmoura. | Telhados na cheia e cestas com nomes [R]; o nome [N] |
| Degelo | “Dália parou de acender as velas no meio da rua e ficou ouvindo o norte.” | A geleira canta, e só nesses dias o cervo branco aparece no Circo do Sino. | Fala da Dália [R]; cervo [N] |
| Colheita | “Na carroça da caravana veio uma mulher de mãos vermelhas de tinta. Pergunta por pedras velhas.” | Moradores das cidades ainda não construídas chegam pela caravana e abrem as quests delas na vila. | Caravana [R]; Ama do Pigmento [N] |
| Colheita | “Teresa do Arado chamou a Mestra Iria para ver o trigo. Voltaram as duas caladas.” | O trigo, que já nasce de costas para a estrada, este ano se deita todo para o Covil. | Trigo de costas [R]; Covil [N] |
| Cinzas | “Mestra Iria pendurou pano verde na porta da casa do lado leste.” | Febre das cinzas num adulto com nome. Os preparos da botânica curam; sem cura em seis dias, ele morre e o funeral é dele. | Doença no ar e preparos [R]; febre [N] |
| Cinzas | “Os corvos pousaram em fila no telhado do coveiro, um a mais que ontem.” | O Lázaro começa a cavar sem que ninguém peça. A cova tem o nome de quem vai morrer, o doente ou o acidente. | Corvos [R]; cova [N] |

**Fim de cada ano (dia 24):** “Perpétua comprou pregos do Martim Brasa. Dois.” Se o acordo de Salmoura estiver de pé, um morador de Salmoura com nome morre “por acidente” naquela semana, como o acordo manda [R + escolha 2].

#### Eventos de clima e de acaso

Raros e com condição, nunca sorteados no vazio.

- **O sino toca sozinho** [R], só quando a névoa chega ao anel ou um acordo cai: “O sino tocou sozinho. A Nina contou onze badaladas e não quis dizer o que onze queria dizer.” Em particular, ela diz: uma por casa apagada esta noite. Reacender as onze evita que contem como entregues [N].
- **Névoa fechada de três dias:** “Pipo voltou sem o recado. Disse que tinha um homem com banca onde a estrada acaba.” O Comerciante da Névoa [R] vende um item do monte, uma vez [N].
- **Alguém acorda na fogueira** [R para o costume]: “Tem um homem dormindo na fogueira da praça. Ninguém o viu chegar.” É um mineiro de Ferrugal, devolvido do lado errado, e abre a quest do Thrain [N].
- **Eclipse,** uma vez por jogo [R como ideia em CÉUS]: “Quando o sol voltou, a fumaça do Covil estava mais grossa.” A entrada do covil fica visível da Viúva [N].

### Eventos globais: as escolhas da main quest

Cada escolha da main quest muda o vale de um jeito que o jogador vê na rua, sempre por uma pessoa com nome. Os preços por praça e as moedas já são regra no código [R]; os eventos só mexem neles.

| Gatilho | Mensagem | O que muda |
| --- | --- | --- |
| Fim do Ato I: o afogado passa pela névoa [M] | “Cosme Fagulha saiu pelo portão sul atrás de você. Mateus Vau não o segurou.” | Na manhã seguinte o Cosme acorda na fogueira sem roupa e sem ferramenta. A vila vê a regra acontecer e passa a te tratar como exceção, não como ameaça. |
| Tábua sem nome na capela [R] | “Joana Cesta pergunta se é verdade que você escreveu ‘ninguém’ numa tábua de Salmoura.” | O boato que o jogo já espalha [R] chega à vila e muda confiança e preço de conhecido. |
| Acordo de Salmoura quebrado | “Dinis Anzol puxou a rede vazia três dias seguidos e foi pedir trabalho ao Bento.” | Sem peixe por uma estação [M]: preço do peixe sobe em todas as praças e o caldo da Domitila para. O acidente do ano deixa de acontecer. |
| Acordo de Ferrugal quebrado | “Martim Brasa recusou fazer pregos de caixão. Disse que o ferro está caro demais para enterrar.” | Sem aço [M]: ferramentas gastam mais rápido e o ferro sobe. Com a cantina abastecida, Ferrugal sobrevive. |
| Acordo de Aurelia quebrado | “Leocádia fechou o caderno e não abriu a porta para ninguém.” | Sem crédito [M]: a caravana perde o seguro e o assalto fica mais provável [R para o assalto]. |
| Acordo de Ukhumar quebrado | “Elias Badalo chamou a Nina de ‘menina’ e pediu desculpa sem saber por quê.” | Rostos esquecidos [M]: moradores voltam a aparecer só pela descrição “à primeira vista” até se apresentarem de novo [R para o sistema; escolha 3]. |
| Porta de Derradeira fechada | “Brás saiu do alpendre da capela pela primeira vez em três anos e ficou olhando a estrada do oeste.” | Os voltados errados vagam pelas estradas à noite. Mantida aberta, alguns chegam à vila e pedem pouso. |
| Três acordos quebrados | “A sombra passou sobre a praça ao meio-dia. Ninguém olhou para cima.” | O dragão voa sobre a vila uma vez. A chama do lampião fica mais acesa [M], e a névoa recua alguns metros em cada estrada. |
| O nome pego de volta no monte [M] | “Os sinos das ovelhas do Jeremias tocaram todos juntos, lá da montanha.” | O Avarento se enfurece [R]; a última noite antes do final é de cerco. |

#### Os sobrevoos de Orbelkampaxis

O dragão sobrevoa uma cidade de vez em quando e fala do alto, como quem confere o que é dele [N]. Cada sobrevoo tem causa: uma cidade com casas apagadas, um acordo quebrado ou um item do monte na mão do jogador. A voz de referência é a do ancião de Carmesim. As falas ficam no roteiro em Markdown.

### Mensagens de hoje que são só ruído

Estas saem do sorteio de eventos da vila [R, `game-source.html`] e de avisos gerais. Nenhuma nomeia alguém nem deixa gancho; cada uma tem substituta acima.

| Mensagem atual | Problema | Substituta |
| --- | --- | --- |
| “O sino tocou. Sozinho. Todo mundo parou. Ninguém contou as badaladas em voz alta.” | Sorteada sem causa, até seis vezes por dia | O sino só toca com causa, e a Nina conta |
| “Neblina espessa desce sobre o vale. Luz vira lei.” | Frase de efeito, sem pessoa nem lugar | Névoa de três dias com o Comerciante |
| “Caravana de fora chegou pela estrada velha! Estoque cheio e preço caindo na praça — só até amanhã.” | Tom de anúncio; contradiz a caravana de verdade, que tem horário [R] | A caravana real traz gente das cidades |
| “Funeral no cemitério do bosque. Quem aparece, a vila lembra. Quem não aparece, também.” | Funeral de ninguém | Funeral de quem morreu de febre ou de acidente |
| “Lobo faminto entrou na vila! O povo corre pras portas.” | Sorteado, sem relação com a alcateia | O lobo de orelha cortada do Zeca |
| “Corvos sobem do bosque de uma vez. Depois, nada. Pior que barulho.” | Comentário, não fato | Corvos no telhado do coveiro |

### Como tudo chega aos quatro finais

O epílogo de cada final [M] é montado com uma linha por quest terminada. A mesma quest conta coisas diferentes em finais diferentes.

| Quest | A estrada volta | O novo Avarento | Quem sai, volta sem nada | O acidente |
| --- | --- | --- | --- | --- |
| A tigela pequena | A Perpétua prega “voltou” na tábua da filha | A tigela fica posta para sempre | A Tilde continua pondo a tigela | A tábua seguinte é sua |
| A cantina das fichas | Ferrugal vende aço para fora do vale | Ferrugal nunca mais passa fome | A cantina fecha sem você | Ferrugal paga outro turno |
| O nome debaixo da terceira pedra | O Bento vai às pedras com dois pães | A Ymra fica com o nome velho | O Bento continua assando um a mais | A Ymra esquece o nome de novo |
| A chave gasta por fora | A Inês tira o luto | O Heitor continua fechando portas | O Quim para de beber | O Quim fecha o portão certo, tarde demais |
| A cadeira sem pó | O marido senta na cadeira da Amélia | A cadeira fica sem pó para sempre | A cadeira junta pó pela primeira vez | A Amélia guarda a cadeira para você |
| O sino vendido três vezes | O Cosme parte para Aurelia | A Lia toca o sino na forja | O sino fica com o credor | O sino volta ao cesto |

As outras quests entram do mesmo jeito; a tabela completa vai para o roteiro em Markdown, junto com a história de cada morador.

# Parte 4. Os sobrevoos de Orbelkampaxis

O dragão sobrevoa uma cidade de vez em quando e fala do alto, como quem confere o que é dele [S + N]. Nunca é sorteado: cada sobrevoo tem uma causa no estado do mundo, e cada fala entrega ao jogador uma informação que ele não tinha.

**Quem ele é na voz:** o Avarento não grita e não ameaça. Fala devagar, com cortesia de dono, como um velho contando moedas. Nunca diz "eu vou destruir"; diz "isto é meu". Ele não odeia ninguém. Ele conta.

**Notas de voz para todas as falas do dragão**
- Referência: a voz do ancião de Carmesim.
- Corpo: muito grave, velho, com ar sobrando no peito; uma respiração longa e audível antes de cada fala.
- Tom: calmo, cordial, quase afetuoso, como quem fala de objetos queridos. Nenhuma raiva, exceto nas falas marcadas.
- Ritmo: lento. Uma pausa curta entre as frases, uma pausa longa antes da última.
- Efeito: a fala chega do alto e um pouco atrasada em relação à sombra, como eco de montanha.
- Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis), Barathrum (ba-RA-trum), Salmoura (sal-MOU-ra), Ukhumar (u-ku-MAR), Ferrugal (fe-ru-GAL).

## Quando ele voa e o que diz

| ID | Causa no jogo | Fala | O que a fala entrega |
|---|---|---|---|
| `voz:orbelkampaxis.sobrevoo.casas` | Três casas ou mais apagadas na mesma noite, em qualquer cidade | "Uma… duas… três janelas escuras. [pausa] Casa apagada é casa entregue. Vocês mesmos escreveram isso." | Confirma que a regra das velas é dele, não da benzedeira; o jogador pode reacender as casas antes do amanhecer |
| `voz:orbelkampaxis.sobrevoo.vila` | Primeira noite em que o afogado dorme dentro do anel da vila | "Os sinos estão no lugar. As velas, quase todas. [pausa] E há uma coisa andando lá embaixo que eu não contei." | Ele não conta o afogado: primeira pista de que o herói é "gasto" |
| `voz:orbelkampaxis.sobrevoo.salmoura` | Dia 24 de cada ano, com o acordo de Salmoura de pé | "O lago pagou de novo. [pausa] Eu nunca pedi o lago. Eles é que decidiram que o lago era meu." | Salmoura inventou o próprio preço; o acidente não é exigência do dragão |
| `voz:orbelkampaxis.sobrevoo.salmoura.quebrado` | Acordo de Salmoura quebrado | "Uma tábua a menos no mastro. [pausa] Não faz falta. Eu nunca contei tábuas." | O acordo de Salmoura não protegia ninguém; o preço de quebrá-lo é só o peixe |
| `voz:orbelkampaxis.sobrevoo.ferrugal` | A forja de Ferrugal apaga | "Fumaça a menos na encosta. [pausa] O ferro continua lá dentro. Ferro não sai do monte por esfriar." | Ferrugal pode viver sem a forja se tiver comida |
| `voz:orbelkampaxis.sobrevoo.seteselos` | O contrato de Aurelia rasgado | "Papel. Selo. Assinatura. [pausa] Eles acham que eu leio. Eu só peso." | O contrato era uma cópia sem valor para ele |
| `voz:orbelkampaxis.sobrevoo.ukhumar` | A cabeça inacabada recebe um nome | "Ah. [pausa] Esse rosto eu conheço. Ela também sabia contar." | Liga a cabeça inacabada a Brígida dos Sinos sem dizer o nome |
| `voz:orbelkampaxis.sobrevoo.derradeira` | A porta de Derradeira fechada | "Fecharam a porta para os que voltaram errado. [pausa] Para onde acham que eles vão, senão para mim?" | Os voltados errados que vagam vão para o monte |
| `voz:orbelkampaxis.sobrevoo.item` | O jogador carrega um item do monte, comprado do Comerciante da Névoa | "Isso que você carrega tem o meu cheiro. [pausa] Pode ficar com ele por enquanto. Por enquanto." | O Comerciante vende o que sai do monte; o dragão sabe onde cada coisa está |
| `voz:orbelkampaxis.sobrevoo.tres` | Três acordos quebrados | "Três cidades acham que saíram da conta. [pausa] Ninguém sai da conta. Só muda de coluna." | A névoa recua, mas o dragão não perde a posse; o final "A estrada volta" exige mais |
| `voz:orbelkampaxis.sobrevoo.nome` | O afogado pega o próprio nome no monte | "Você mexeu no que é meu. [pausa] Eu não esqueço o que é meu. Nem por um inverno." (raiva contida: a primeira vez que a voz endurece) | Abre a noite de cerco antes do final |
| `voz:orbelkampaxis.sobrevoo.tributo` | O afogado paga o tributo no covil | "Uma vez. [pausa] Eu aceito uma vez. Da próxima, eu cobro." | Lembra a regra do tributo único [R] |

## Regras do sobrevoo
- No máximo um por semana do jogo, e nunca dois seguidos na mesma cidade.
- A sombra passa primeiro, a fala vem depois, e ninguém na rua olha para cima [S].
- Nenhum morador comenta o sobrevoo no mesmo dia. No dia seguinte, uma pessoa só fala dele, sempre alguém ligado à causa (o Elias depois das casas apagadas, a Perpétua depois do dia 24).

# Parte 5. As pessoas do vale

Cada ficha traz quem a pessoa é, o que quer, o que esconde, como fala e todas as falas dela, com ID. Na coluna de origem: **mantida** é a fala atual sem mudança; **reescrita** troca a fala atual e diz por quê; **nova** é fala que não existia.

Antes de se apresentar, ninguém tem nome na tela: aparece a descrição "à primeira vista" [R]. As idades, casas e ofícios vêm de `src/v8/35-elenco.js` [R].

## A vila

### Dona Quitéria, a Benzedeira
`vila.quiteria` · 67 anos · benzedeira · casebre atrás da capela · à primeira vista: "a mulher do capuz, junto à capela"

- **Voz:** fala baixo para que a outra coisa não ouça e nunca diz o nome da névoa [R]. Frases curtas, sem pressa, com autoridade de quem batizou meia vila.
- **Quer:** que a vila dure mais um inverno do jeito que está. Mudar qualquer coisa, para ela, é arriscar todos.
- **Esconde:** renovou o acordo da vila e assinou pelo nome de outra pessoa [R]; o nome era o do afogado [M].
- **História:** enterrou dois maridos e batizou meia vila [R]. Herdou o ofício de quem benzia antes dela e, com ele, a obrigação de renovar o acordo na câmara sob o poço [N]. A irmã tocava o sino antes do Elias e um dia tocou pelo lado de fora [R]. Criou a Dália como neta [R] e não deixa ninguém perguntar de onde a menina veio. Discorda da Mestra Iria em silêncio, e a Iria dela também [R].
- **Laços:** Elias, cunhado, não se falam em dia de sino; Iria, aprendiz que sabe demais; Dália, neta de criação; o Cobrador, que lhe dá prazo [R].
- **Na história:** porta de entrada do Ato I com a erva amarga [R]; no Ato III, o Cobrador lê a assinatura dela [M]; a sombra com sinos na câmara é de quem veio antes dela [S].
- **Apresentação** `voz:vila.quiteria.apresentacao`: "Fala baixo. Eu ouço bem… [pausa] e não sou a única."
- **Notas de voz:** mulher de 67 anos, voz rouca e gasta, quase sussurro sem soprar; calma de quem já enterrou muita gente. Nenhum medo na voz, só cuidado. Pronúncia: Quitéria (ki-TÉ-ria).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.quiteria.chegada | chegada | Acordou, então. Os outros não acordavam com essa cara. | t, mantida |
| vila.quiteria.dia.1 | dia | Vela acesa, boca calada. É assim que a gente dura. | d, mantida |
| vila.quiteria.dia.2 | dia | Conta os sinos. Se der um a mais, não é nosso. | d, mantida |
| vila.quiteria.dia.3 | dia | A erva amarga cresce no lado frio da cerca. Traz com raiz, senão não serve. | d, reescrita: a atual era jogo de palavras; esta leva à quest da erva [R] |
| vila.quiteria.noite | noite | De noite eu só benzo quem já está dentro. | u, mantida |
| vila.quiteria.frio | frio | Esse frio não é de tempo. É de gente faltando. | w, mantida |
| vila.quiteria.segredo | segredo | Eu já escrevi o seu nome uma vez. Com esta mão. Num lugar onde não se apaga. | g, reescrita: a atual dizia que ele era o sétimo a sair da água, o que contradiz a regra aprovada de que a névoa devolve uma vez só [M] |
| vila.quiteria.arco.1 | arco | Minha irmã tocava o sino antes do Elias. Um dia tocou pelo lado de fora. | k, mantida |
| vila.quiteria.arco.2 | arco | Achei o dedal dela na minha soleira hoje. Faz vinte anos. Leva. Eu não consigo olhar para ele. | k, reescrita: a atual contava um sonho; agora é um objeto que o jogador recebe |

### Elias Badalo, o Sineiro
`vila.elias` · 52 anos · sineiro · torre da capela · à primeira vista: "o homem de mãos grossas, ao pé do sino"

- **Voz:** um pouco surdo, responde à pergunta anterior [R]. Fala alto, conta tudo em toques.
- **Quer:** o badalo de volta, e com ele a filha.
- **Esconde:** na noite da Beatriz tocou treze vezes, e ninguém mais contou [R].
- **História:** perdeu a filha, Beatriz, de nove anos, na noite em que o badalo sumiu, e toca por ela [R]. A Beatriz corria na frente do toque para chegar antes dele [R]. Discute com o padre quem manda na corda [R] e ensina a Nina a contar os toques [R]. Achou uma corda nova com marca de mão que não era a dele [R].
- **Laços:** Quitéria, cunhada; Nina, que conta com ele; Padre Anselmo, rival da corda [R].
- **Na história:** a quest do badalo [R]; reconhece o sino da trouxa como o da Beatriz [M].
- **Apresentação** `voz:vila.elias.apresentacao`: "Fala do lado de cá! [pausa] O outro ouvido ficou lá em cima, com o sino."
- **Notas de voz:** homem de 52 anos, corpo grande, voz forte e um pouco alta demais, como quem não se ouve bem. Cansaço por baixo da força. Pronúncia: Elias (e-LI-as).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.elias.chegada | chegada | Fala do lado de cá. O outro ouvido ficou na torre. | t, mantida |
| vila.elias.dia.1 | dia | Quando a Viúva some na nuvem, o sino tem que tocar mais alto. | d, mantida |
| vila.elias.dia.2 | dia | Seis, doze, dezoito e o último. Se eu faltar um, corre. | d, mantida |
| vila.elias.dia.3 | dia | Corda nova. A velha tinha marca de mão que não era minha. | d, mantida |
| vila.elias.dia.4 | dia | Sem badalo eu bato com o martelo do Martim. Soa como panela. Eles sabem a diferença. | d, reescrita: "eu toco e eles param, por um tempo" repetia a fala 1; esta aponta para o badalo |
| vila.elias.noite | noite | O último é o que conta quem falta. Vai pra dentro. | u, mantida |
| vila.elias.frio | frio | Sino frio tem voz feia. Trinca se eu bater com raiva. | w, mantida |
| vila.elias.segredo | segredo | Na noite da Beatriz eu toquei treze. Contei depois. Ninguém mais contou. | g, mantida |
| vila.elias.arco.1 | arco | Beatriz tinha nove. Corria na frente do toque, pra chegar antes dele. | k, mantida |
| vila.elias.arco.2 | arco | Esse sino é dela. O badalo que você trouxe cabe nele, não no meu. [pausa] Então era isso que ela levava. | k, reescrita: a atual dizia ouvir o riso dela no bronze; agora fecha a revelação aprovada do Ato I [M] |

### Seu Tomé, o do Poço
`vila.tome` · 78 anos · vigia do poço · quarto dos fundos da taverna · à primeira vista: "o velho de bengala, perto do poço"

- **Voz:** conta tudo pela metade e cobra a outra metade em companhia [R]. Humor seco de velho, nunca palhaço.
- **Quer:** que o afogado viva. Já perdeu gente demais para o lago e para o poço.
- **Esconde:** foi ele quem acendeu o lume no píer, deixou o caldo e a trouxa e voltou para buscar o afogado [M]. Sabe que Salmoura o afundou e não diz, porque dizer seria contar o que a vila também paga.
- **História:** bebeu a água preta no segundo dia e desde então sabe quando vai chover [R]. O irmão desceu no poço atrás do balde; ele segurou a corda até ela ficar leve [R]. Joga dama sem tabuleiro com o Thrain [R]. Manda o Pipo com recados [R]; o recado "a fogueira era minha" [R] é dele [N].
- **Laços:** Pipo, mensageiro; Dinis, sobrinho que nunca aprendeu a nadar; Thrain, parceiro de dama [R].
- **Na história:** é o Velho da abertura [M]. O poço dele leva à câmara do Ato III [M]. A água preta é um evento de inverno [S].
- **Apresentação** `voz:vila.tome.apresentacao`: "Senta aí na pedra. Ela não morde. [pausa] O poço eu não garanto."
- **Notas de voz:** homem de 78 anos, voz fina e arranhada, com fôlego curto; ri por dentro, sem som. Sotaque do interior mais carregado que o dos outros.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.tome.chegada | chegada | Senta aí na pedra. Ela não morde. O poço eu não garanto. | t, mantida |
| vila.tome.dia.1 | dia | Neve não para no ombro do Covil. Ou a pedra é quente, ou alguém respira embaixo. | d, mantida |
| vila.tome.dia.2 | dia | A água já foi preta por três dias. Eu bebi no segundo. Não recomendo. | d, mantida |
| vila.tome.dia.3 | dia | Joguei uma moeda aí quando era moço. Ainda não ouvi bater. | d, reescrita: a atual dava um ano ("1300 e pouco") que nenhum outro texto sustenta |
| vila.tome.dia.4 | dia | O caldo estava bom? Não me olha assim. Perguntei por perguntar. | d, nova: primeira pista de que o lume foi dele [M] |
| vila.tome.noite | noite | De noite o balde sobe sozinho. Não puxa. | u, mantida |
| vila.tome.frio | frio | Meu joelho avisou ontem. Ninguém pergunta pro joelho. | w, mantida |
| vila.tome.segredo | segredo | Tem um degrau dentro do poço. Onze palmos abaixo da água. Degrau é coisa de quem sobe. | g, mantida |
| vila.tome.arco.1 | arco | Meu irmão desceu atrás do balde. Eu segurei a corda até ela ficar leve. | k, mantida |
| vila.tome.arco.2 | arco | Fui eu que acendi o fogo no píer. Eu sabia em que noite seria. Todo ano eu sei. Este ano eu fui. | k, reescrita: a atual (largar a corda) não ligava à main; esta é a confissão aprovada [M] |

### Borin, o Ferreiro
`vila.borin` · 141 anos · ferreiro · forja · à primeira vista: "o anão de barba trançada, na forja"

- **Voz:** elogia reclamando, cobra justo e faz cara de roubo [R]. Fala grave, com os erres arrastados dos anões.
- **Quer:** que o pai admita que é pai dele. Não vai pedir.
- **Esconde:** a mina não fechou; eles fecharam, com gente dentro dos dois lados [R].
- **História:** veio da serra quando a mina fechou por dentro e trouxe a bigorna nas costas [R]. Falta um canto na bigorna; o canto está em Ferrugal, pregado sobre a porta do turno [S]. Troca ferro com o Martim de madrugada, os dois fingindo que não [R]. Conta os quarenta e um nomes com o Thrain, baixo [R].
- **Laços:** Thrain, pai que não admite; Dwalin, sobrinho; Martim, rival [R].
- **Na história:** quests "Os nomes do Thrain" e "A bigorna que veio nas costas" [S]; o último nome da lista é o da mãe dele [S].
- **Apresentação** `voz:vila.borin.apresentacao`: "Mão de quem nunca segurou martelo. [pausa] Tudo bem. Alguém tem que pagar."
- **Notas de voz:** anão de 141 anos, voz muito grave e redonda, peito de forja; erres arrastados. Resmungo constante, sem raiva. Pronúncia: Borin (BÓ-rin).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.borin.chegada | chegada | Mão de quem nunca segurou martelo. Tudo bem. Alguém tem que pagar. | t, mantida |
| vila.borin.dia.1 | dia | Ferro lembra quem bateu nele. Homem também. | d, mantida |
| vila.borin.dia.2 | dia | Lâmina cega mata o dono. Traz aqui antes. | d, mantida |
| vila.borin.dia.3 | dia | Minério da montanha canta diferente. Traz que eu te mostro. | d, mantida |
| vila.borin.noite | noite | Fogo aceso não é convite. Fala logo. | u, mantida |
| vila.borin.frio | frio | Na serra isso é primavera. | w, mantida |
| vila.borin.segredo | segredo | A mina não fechou. Nós fechamos. Com gente dentro, dos dois lados. | g, mantida |
| vila.borin.arco.1 | arco | Thrain ainda conta os nomes. São quarenta e um. Eu conto com ele, baixo. | k, mantida |
| vila.borin.arco.2 | arco | Fiz quarenta e um pregos. Vou bater um por noite. Segura este até eu voltar. | k, mantida |

### Dwalin, o Ajudante
`vila.dwalin` · 58 anos · ajudante da forja · forja · à primeira vista: "o anão moço que carrega carvão"

- **Voz:** fala rápido e se gaba; para de falar perto da mina [R]. É o mais moço dos anões e quer parecer mais velho.
- **Quer:** bater ferro como o tio, e que alguém acredite que ele viu a serra.
- **Esconde:** nunca viu a serra por dentro [R]; fez uma espada sozinho, entortou, e enterrou atrás da forja [R].
- **História:** nasceu do lado de cá [R]. Ensina a Lia escondido e aposta tudo com o Cosme [R].
- **Laços:** Borin, tio; Lia, aluna escondida; Cosme, parceiro de aposta [R].
- **Na história:** vai junto na quest da bigorna e pode ficar em Ferrugal como aprendiz [S].
- **Apresentação** `voz:vila.dwalin.apresentacao`: "Cuidado com a brasa. [pausa] E com o meu tio. Dos dois, a brasa é a mais mansa."
- **Notas de voz:** anão jovem, voz grave mas ainda leve, rápida, com vontade de agradar. Pronúncia: Dwalin (DUÁ-lin).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.dwalin.chegada | chegada | Cuidado com a brasa. E com o tio. A brasa é mais mansa. | t, reescrita: tirado o "Opa!", que soava cômico |
| vila.dwalin.dia.1 | dia | Carvão, água, carvão. Um dia eu bato. Hoje, carvão. | d, mantida |
| vila.dwalin.dia.2 | dia | Apostei com o Cosme que você não volta da floresta. Não leva a mal. | d, mantida |
| vila.dwalin.dia.3 | dia | Na serra o ferro sai vermelho da pedra. Eu vi. [pausa] Meu tio viu. Dá no mesmo. | d, reescrita: a atual era piada de cabo de machado; esta planta a mentira que a quest revela [R + S] |
| vila.dwalin.noite | noite | O tio fala dormindo. Na língua velha. Uns nomes. | u, reescrita: "ronca em anão" era piada; agora aponta para a lista do Thrain |
| vila.dwalin.frio | frio | Fica perto da forja. É de graça até ele ver. | w, mantida |
| vila.dwalin.segredo | segredo | Eu fiz uma espada sozinho. Entortou. Enterrei atrás da forja, com reza e tudo. | g, mantida |
| vila.dwalin.arco.1 | arco | Vou pedir pra bater hoje. Se eu não pedir, me lembra amanhã. | k, mantida |
| vila.dwalin.arco.2 | arco | Bati. Ficou torta. Ele olhou, pendurou na parede e não disse nada. Pendurou. | k, reescrita: troca o "Nada!" exclamado por um fim mais contido |

### Thrain, o Velho
`vila.thrain` · 268 anos · guarda os nomes · forja · à primeira vista: "o anão de barba branca, sentado"

- **Voz:** fala pouco e devagar; quando cansa, responde com nomes de mortos [R].
- **Quer:** dizer todos os nomes antes de morrer, para que alguém os carregue depois.
- **Esconde:** do quadragésimo segundo não fala. Contou quarenta e um; um saiu com ele, e não era dos deles [R].
- **História:** fechou a mina com as próprias mãos e sabe de cor quem ficou [R]. Diz três nomes por noite, para não gastar [R]. Joga dama sem tabuleiro com o Seu Tomé [R].
- **Laços:** Borin, filho que ele não admite; Tomé [R].
- **Na história:** conta a regra da névoa no Ato I [M]; quest "Os nomes do Thrain" [S].
- **Apresentação** `voz:vila.thrain.apresentacao`: "Outro de pé. [pausa] Bom. Poucos ficam."
- **Notas de voz:** anão de 268 anos, a voz mais grave e mais lenta do jogo depois do dragão; sopro de pedra no fim das frases. Pronúncia: Thrain (TRÁIN).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.thrain.chegada | chegada | Outro de pé. Bom. Poucos ficam. | t, mantida |
| vila.thrain.dia.1 | dia | Nome dito não apaga. Diz o teu de vez em quando. | d, mantida |
| vila.thrain.dia.2 | dia | A névoa devolve uma vez. Uma. Quem volta pela segunda, volta sem o nome. | d, reescrita: a atual ("pedra espera") era vaga; esta é a regra que ele conta no Ato I [M] |
| vila.thrain.dia.3 | dia | Meu filho bate forte demais. O ferro não fez nada. | d, mantida |
| vila.thrain.noite | noite | Eles batem de noite. Do lado de lá. Devagar, agora. | u, mantida |
| vila.thrain.frio | frio | Frio conserva. Pergunta pros da mina. | w, mantida |
| vila.thrain.segredo | segredo | Do quarenta e dois eu não falo. Contei quarenta e um. Um saiu comigo. Não era dos nossos. | g, mantida |
| vila.thrain.arco.1 | arco | Gundar, Balin, Dori. Três por noite, pra não gastar. | k, reescrita: o primeiro nome passa a ser o de Mestre Gundar [S] |
| vila.thrain.arco.2 | arco | Hoje bateram três vezes e pararam. Bati de volta. Agora chega. | k, mantida |

### Ymra, a das Pedras
`vila.ymra` · 44 anos · druida · Círculo Ancestral · à primeira vista: "a mulher de manto verde, entre as pedras"

- **Voz:** espera o vento terminar antes de responder [R]. Precisa, sem misticismo de feira: fala de pedra, chuva e bicho como quem conhece.
- **Quer:** o nome antigo de volta, sem perder o novo.
- **Esconde:** é a filha do Bento [R]; deu o rosto em Ukhumar para passar pelas pedras [S].
- **História:** nasceu na vila com outro nome, que está debaixo da terceira pedra [R]. Troca ervas com a Quitéria na mesma pedra sem se verem [R]. Sabe o que o Cobrador cobra [R]. Trocou um favor com o Firmino [R].
- **Laços:** Bento, pai que não sabe; Quitéria; o Cobrador; Firmino [R].
- **Na história:** quest "O nome debaixo da terceira pedra" [S].
- **Apresentação** `voz:vila.ymra.apresentacao`: "Espera o vento passar. [pausa] Pronto. Agora eu te ouço."
- **Notas de voz:** mulher de 44 anos, voz média, firme e baixa, respiração audível entre frases. Pronúncia: Ymra (ÍM-ra).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.ymra.chegada | chegada | Você veio pela pedra torta. Quem conhece vem pela outra. | t, reescrita: "o corvo disse que você vinha" era misticismo vazio |
| vila.ymra.dia.1 | dia | A Serra da Cinza segura a chuva. Do outro lado, só cinza. | d, mantida |
| vila.ymra.dia.2 | dia | As pedras contam diferente dos sinos. Uma das duas mente. | d, mantida |
| vila.ymra.dia.3 | dia | Colhe com a mão esquerda. A direita já fez muita coisa. | d, mantida |
| vila.ymra.dia.4 | dia | O lobo não é mau. É pontual. | d, mantida |
| vila.ymra.noite | noite | Fica dentro do círculo. Fora dele, hoje, não há dentro. | u, mantida |
| vila.ymra.frio | frio | Neve é a única honesta. Mostra por onde passaram. | w, mantida |
| vila.ymra.segredo | segredo | A névoa não veio de fora. Saiu. Alguém abriu a boca no lugar errado. | g, mantida |
| vila.ymra.arco.1 | arco | Já fui filha do padeiro. Ele me dá bom-dia sem saber. | k, mantida |
| vila.ymra.arco.2 | arco | Ele soube hoje. Trouxe pão até aqui. Estava quente ainda. | k, mantida |

### Nuno Curtume, o Cheiroso
`vila.nuno` · 39 anos · curtidor e caçador · curtume, a oeste · à primeira vista: "o homem que cheira a couro molhado"

- **Voz:** seco; elogia bicho, não gente [R].
- **Quer:** dizer em voz alta o que fez.
- **Esconde:** o irmão, Rogério, não morreu do urso; morreu do tiro dele [R].
- **História:** caçou com o Firmino até o dia do urso e voltou com o urso e sem o irmão [R]. Compra pele do Jeremias e acusa o lobo de menos [R].
- **Laços:** Jeremias, que desconfia dele; Firmino, mestre que sabe [R]; Rogério, o irmão morto [R].
- **Na história:** a quest do cervo branco reaproxima ele do Firmino [R + S].
- **Apresentação** `voz:vila.nuno.apresentacao`: "Não respira fundo. [pausa] E a gente se entende."
- **Notas de voz:** homem de 39 anos, voz seca e áspera, sem calor, frases cortadas. Pronúncia: Nuno (NÚ-no).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.nuno.chegada | chegada | Não respira fundo e a gente se entende. | t, mantida |
| vila.nuno.dia.1 | dia | Um golpe só, no pescoço. Pele furada é pano de chão. | d, mantida |
| vila.nuno.dia.2 | dia | Vento nas costas é bicho na frente avisado. | d, reescrita: "rindo" dava ao bicho um traço cômico |
| vila.nuno.dia.3 | dia | Urso ferido não foge. Lembra disso. | d, mantida |
| vila.nuno.noite | noite | Guardei as peles. De noite vem coisa cheirar. | u, mantida |
| vila.nuno.frio | frio | Tempo bom pra pele. Ruim pro resto. | w, mantida |
| vila.nuno.segredo | segredo | Meu irmão não morreu do urso. Morreu do meu tiro. O urso só estava lá. | g, mantida |
| vila.nuno.arco.1 | arco | O Firmino sabe. Nunca disse. Também nunca mais caçou comigo. | k, mantida |
| vila.nuno.arco.2 | arco | Fui à taverna e falei em voz alta. Ele pagou a cerveja. Só isso. | k, mantida |

### Mestra Iria, a Parteira
`vila.iria` · 48 anos · parteira e cirurgiã · casa do lado leste · à primeira vista: "a mulher de avental manchado"

- **Voz:** olha a ferida antes do rosto [R]; fala como quem já está trabalhando.
- **Quer:** saber de quem é a criança que ela não lembra de ter trazido.
- **Esconde:** há uma criança na vila que ela não ajudou a nascer, e ninguém lembra de mãe nenhuma [R]. Faltam duas folhas no caderno dela, cortadas com a letra dela [R].
- **História:** trouxe ao mundo quase toda criança da vila; uma nasceu sem sombra, e ela anotou [R]. Fez o parto da Berta de que ninguém fala [R]. Aprendeu com a Quitéria tudo o que ela quis ensinar [R].
- **Laços:** Quitéria, mestra; Berta [R]; Dália, a criança sem lembrança [R].
- **Na história:** quest "A criança sem sombra" [S]; evento da febre das cinzas [S].
- **Apresentação** `voz:vila.iria.apresentacao`: "Está mancando da esquerda. [pausa] Senta."
- **Notas de voz:** mulher de 48 anos, voz clara e prática, rápida, sem doçura e sem frieza. Pronúncia: Iria (i-RI-a).

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.iria.chegada | chegada | Está mancando da esquerda. Senta. | t, mantida |
| vila.iria.dia.1 | dia | Pano fervido. Duas vezes. Reza depois, se sobrar tempo. | d, mantida |
| vila.iria.dia.2 | dia | Água parada mata mais que espada. | d, mantida |
| vila.iria.dia.3 | dia | Dorme de lado se levou pancada na cabeça. | d, mantida |
| vila.iria.noite | noite | Nascimento e morte não olham hora. Fala. | u, mantida |
| vila.iria.frio | frio | Dedo branco, esfrega. Dedo preto, me chama. | w, mantida |
| vila.iria.segredo | segredo | Há uma criança nesta vila que eu não ajudei a nascer. Ninguém lembra de mãe nenhuma. | g, mantida |
| vila.iria.arco.1 | arco | Tenho o caderno dos partos. Faltam duas folhas. A letra do corte é minha. | k, mantida |
| vila.iria.arco.2 | arco | Achei as folhas na caixa da Quitéria. Queimamos uma. A outra eu te dou. Lê longe de mim. | k, reescrita: agora entrega a página que a quest usa [S] |

### Gaspar Mó, o Calado
`vila.gaspar` · 43 anos · moleiro · casa do moleiro · à primeira vista: "o homem coberto de farinha que não responde"

- **Voz:** não fala; aponta, pesa, devolve o troco certo [R]. As falas dele são gestos entre parênteses.
- **Quer:** que a Rosa pare de olhar para ele como para um estranho.
- **Esconde:** talvez seja o João [R]. Ele próprio não tem certeza.
- **História:** entrou na névoa atrás do irmão e voltou dez dias depois, seco, num dia de chuva [R]. A cicatriz dele mudou de lado [R]. Em Derradeira há outro homem do moinho com o mesmo rosto [S].
- **Laços:** Berta, mulher; João da Mó, o irmão; Bento, a quem vende sem cobrar; Rosa, cunhada [R].
- **Na história:** quest "Qual dos dois voltou" [S]; repete o destino do primeiro moleiro devolvido, que nunca mais falou [R].
- **Apresentação** `voz:vila.gaspar.apresentacao`: sem fala. Uma expiração longa pelo nariz e o som de farinha batida das mãos.
- **Notas de voz:** só respiração e ruído de mãos; nenhuma palavra. Na única fala do arco, a voz deve soar de outro homem: mais aguda e mais jovem que o corpo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.gaspar.chegada | chegada | (Ele olha para a sua boca, depois para a sua mão. Balança a cabeça.) | t, reescrita: corrige o "para a sua, depois para a sua" do texto atual |
| vila.gaspar.dia.1 | dia | (Aponta a mó. Dá três voltas no ar com o dedo e para na metade da quarta.) | d, mantida |
| vila.gaspar.dia.2 | dia | (Pesa um punhado de farinha na mão e o devolve ao saco, grão por grão.) | d, mantida |
| vila.gaspar.dia.3 | dia | (Desenha dois homens no pó. Apaga um, depressa.) | d, reescrita: liga ao saco marcado de Derradeira [S] |
| vila.gaspar.noite | noite | (Está virado para a parede, escutando.) | u, reescrita: enxugada |
| vila.gaspar.frio | frio | (Estende a mão para a chuva e conta os pingos.) | w, mantida |
| vila.gaspar.segredo | segredo | Ele diz uma palavra só, com a voz de outro homem: "Desce." Depois chora, sem som. | g, mantida |
| vila.gaspar.arco.1 | arco | (Escreve na farinha: J O Ã O. Sopra antes que você termine de ler.) | k, mantida |
| vila.gaspar.arco.2 | arco | (Pela primeira vez, abre a boca. "Pão", ele diz. Berta deixa cair o prato.) | k, mantida |

### Bento Forno-Frio, o Padeiro
`vila.bento` · 61 anos · padeiro · padaria, perto da praça · à primeira vista: "o homem de braços queimados"

- **Voz:** generoso até pesar o pão [R]; fala de massa e de hora.
- **Quer:** a filha de volta, ou ao menos saber.
- **Esconde:** o pão a mais é da filha; vinte anos, e os corvos engordaram [R].
- **História:** a filha saiu para as pedras há vinte anos, e ele ainda assa um a mais [R]. Foi aprendiz do Baltasar [R]. Paga os recados do Pipo em casca [R].
- **Laços:** Ymra, a filha que ele acha morta; Gaspar; Pipo; Baltasar [R].
- **Na história:** quest "O nome debaixo da terceira pedra" [S].
- **Apresentação** `voz:vila.bento.apresentacao`: "Quente agora, pedra amanhã. [pausa] Escolhe."
- **Notas de voz:** homem de 61 anos, voz larga e quente, um pouco rouca de forno; tristeza escondida debaixo da pressa.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.bento.chegada | chegada | Quente agora. Pedra amanhã. Escolhe. | t, mantida |
| vila.bento.dia.1 | dia | Acordo antes do sino. Alguém tem que acordar o sino. | d, mantida |
| vila.bento.dia.2 | dia | Esse a mais? É costume. Leva, se quiser. Não, deixa. | d, mantida |
| vila.bento.dia.3 | dia | Farinha vem curta. Dia vem comprido. | d, mantida |
| vila.bento.noite | noite | Massa descansa de noite. Padeiro, não. | u, mantida |
| vila.bento.frio | frio | Encosta no forno. Não fala nada e encosta. | w, mantida |
| vila.bento.segredo | segredo | O pão a mais é da minha menina. Vinte anos. Os corvos engordaram. | g, mantida |
| vila.bento.arco.1 | arco | Ela gostava do pão com sal por cima. Eu parei de pôr sal. | k, reescrita: a atual contava um sonho |
| vila.bento.arco.2 | arco | Ela está viva. Está viva e colhe com a mão esquerda. Toma, toma dois. | k, mantida |

### Aldonça do Malte, a Cervejeira
`vila.aldonca` · 36 anos · cervejeira · casa do sul · à primeira vista: "a mulher que canta baixo junto às tinas"

- **Voz:** canta quando mente [R]; fala direto, com malícia de balcão.
- **Quer:** cantar aquela música de novo sem lembrar do pai.
- **Esconde:** trancou a porta da adega na noite em que o pai se afogou na tina, e cantou por cima dos gritos [R].
- **História:** herdou as tinas do pai, que se afogou numa delas [R]. Fornece ao Tobias e cobra fiado; parou de servir ao primo Quim; dizem que namora o Simão [R].
- **Laços:** Tobias, Quim, Simão [R].
- **Na história:** fonte de boatos de taverna; evento de inverno com o Quim [N].
- **Apresentação** `voz:vila.aldonca.apresentacao`: "Prova antes de perguntar. [pausa] Pergunta antes de repetir."
- **Notas de voz:** mulher de 36 anos, voz cheia e um pouco rouca, meio sorriso; quando a fala é mentira, ela cantarola duas notas antes.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.aldonca.chegada | chegada | Prova antes de perguntar. Pergunta antes de repetir. | t, mantida |
| vila.aldonca.dia.1 | dia | Cevada é gente: azeda se abafar. | d, mantida |
| vila.aldonca.dia.2 | dia | Meu pai dizia que cerveja não mata. Pois é. | d, mantida |
| vila.aldonca.dia.3 | dia | O Tobias põe água. Não fui eu que disse. | d, mantida |
| vila.aldonca.noite | noite | Último gole é dos santos. Derrama e entra. | u, mantida |
| vila.aldonca.frio | frio | Cerveja quente com gordura. Não faz cara, funciona. | w, mantida |
| vila.aldonca.segredo | segredo | Eu tranquei a porta da adega naquela noite. Não ouvi ele chamar. Cantei por cima. | g, mantida |
| vila.aldonca.arco.1 | arco | Não canto mais aquela música. Reparou? | k, mantida |
| vila.aldonca.arco.2 | arco | Cantei inteira hoje, com a porta aberta. Ninguém chamou. | k, mantida |

### Rui Lasca, o Lenhador
`vila.rui` · 33 anos · lenhador · cabana do sul · à primeira vista: "o homem de machado às costas"

- **Voz:** mede tudo em passos e em árvores [R]; fala andando.
- **Quer:** que a conta das marcas feche.
- **Esconde:** as quatro marcas a mais estavam na altura de criança [R].
- **História:** marcou cem árvores na divisa da floresta; na volta havia cento e quatro marcas [R]. Divide cada árvore com o Simão, um de cada lado [R].
- **Laços:** Simão, sócio; Jeremias, cunhado [R].
- **Na história:** quest "Cento e quatro marcas" [S].
- **Apresentação** `voz:vila.rui.apresentacao`: "Fala andando. [pausa] Parado eu esfrio."
- **Notas de voz:** homem de 33 anos, voz média e firme, fôlego de quem anda; frases curtas no ritmo do passo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.rui.chegada | chegada | Fala andando. Parado eu esfrio. | t, mantida |
| vila.rui.dia.1 | dia | Árvore velha avisa antes de cair. As da divisa, não. | d, mantida |
| vila.rui.dia.2 | dia | Nunca corta a que tem pano amarrado. | d, mantida |
| vila.rui.dia.3 | dia | Lenha verde fuma. Fumaça chama. | d, mantida |
| vila.rui.noite | noite | De noite a floresta anda. Dois, três passos. Eu medi. | u, mantida |
| vila.rui.frio | frio | Frio racha o tronco sozinho. Meio trabalho feito. | w, mantida |
| vila.rui.segredo | segredo | As quatro marcas a mais estavam na altura de criança. | g, mantida |
| vila.rui.arco.1 | arco | Segui as marcas novas em ordem. Elas não ficam na divisa. Descem para o sudoeste. | k, reescrita: a atual ("contei de novo, cento e cinco") não levava a lugar nenhum; esta leva à terra arada [S] |
| vila.rui.arco.2 | arco | Apaguei todas. Queimei o machado velho. Hoje não contei, e foi bom. | k, mantida |

### Jeremias Cajado, o Pastor
`vila.jeremias` · 55 anos · pastor · curral, a oeste · à primeira vista: "o homem que fala com as ovelhas"

- **Voz:** chama todo mundo por nome de ovelha sem perceber [R]; voz mansa.
- **Quer:** as onze de volta.
- **Esconde:** uma das ovelhas é a mais, e ele não sabe qual [R].
- **História:** perdeu onze ovelhas numa noite sem sangue; acharam os sinos delas em fila [R]. Leva o rebanho até o terceiro dos Sete Irmãos e não passa do quarto [R].
- **Laços:** Rui, cunhado; Zeca, que conta as ovelhas; Nuno, de quem desconfia [R].
- **Na história:** quest "Onze sinos em fila" [S]; os sinos das ovelhas tocam da montanha quando o afogado pega o nome [S].
- **Apresentação** `voz:vila.jeremias.apresentacao`: "Devagar, Mimosa. [pausa] Você. Não a outra."
- **Notas de voz:** homem de 55 anos, voz mansa e baixa, de quem fala mais com bicho que com gente.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.jeremias.chegada | chegada | Devagar, Mimosa. Você, não a outra. | t, mantida |
| vila.jeremias.dia.1 | dia | Leva as ovelhas até o terceiro dos Sete Irmãos. Depois do quarto, nem o lobo sobe. | d, mantida |
| vila.jeremias.dia.2 | dia | Ovelha olha pra onde vem. Gente olha pra onde quer. | d, mantida |
| vila.jeremias.dia.3 | dia | Os sinos estavam em fila, sem uma gota de sangue. Apontando para o Covil. | d, reescrita: "se elas fazem roda, entra na roda" não levava a nada; esta leva à quest [S] |
| vila.jeremias.dia.4 | dia | Doze. Doze. Treze. Doze. | d, mantida |
| vila.jeremias.noite | noite | Recolhi cedo. Elas pediram. | u, mantida |
| vila.jeremias.frio | frio | Lã molhada pesa o dobro. A minha também. | w, mantida |
| vila.jeremias.segredo | segredo | Uma das ovelhas é a mais. Não sei qual. Todas me conhecem. | g, mantida |
| vila.jeremias.arco.1 | arco | Pus sino novo em todas. De noite, toca um que eu não pus. | k, mantida |
| vila.jeremias.arco.2 | arco | Tirei os sinos. Dormimos todos. Devia ter feito isso antes. | k, mantida |

### Teresa do Arado, a Lavradora
`vila.teresa` · 41 anos · lavradora · casa do nordeste · à primeira vista: "a mulher de enxada, no campo leste"

- **Voz:** prática, reza com a mão ocupada [R].
- **Quer:** ficar na terra, mesmo que a terra escute.
- **Esconde:** achou um sapato pequeno no sulco e plantou em volta; cresce melhor ali [R].
- **História:** plantou o campo que ninguém queria, e o trigo veio de costas para a estrada [R]. Divide o boi e a culpa com o irmão Amaro [R].
- **Laços:** Amaro, irmão; Inês, amiga [R].
- **Na história:** evento de colheita, o trigo deitado para o Covil [S].
- **Apresentação** `voz:vila.teresa.apresentacao`: "Se veio ajudar, ali. [pausa] Se veio olhar, mais pra lá."
- **Notas de voz:** mulher de 41 anos, voz firme, um pouco ofegante de trabalho; sem cerimônia.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.teresa.chegada | chegada | Se veio ajudar, ali. Se veio olhar, mais pra lá. | t, mantida |
| vila.teresa.dia.1 | dia | Terra boa aqui é a que ninguém cavou fundo. | d, mantida |
| vila.teresa.dia.2 | dia | Trigo virou pra oeste de novo. O vento não vem de lá. | d, mantida |
| vila.teresa.dia.3 | dia | Corvo parado eu respeito. Corvo andando, eu corro. | d, mantida |
| vila.teresa.noite | noite | Campo de noite não é campo. | u, mantida |
| vila.teresa.frio | frio | Geada boa mata praga. Geada ruim mata a gente. | w, mantida |
| vila.teresa.segredo | segredo | Achei um sapato no sulco. Pequeno. Plantei em volta. Cresce melhor ali. | g, mantida |
| vila.teresa.arco.1 | arco | Amaro quer vender a terra. Ninguém compra terra que escuta. | k, mantida |
| vila.teresa.arco.2 | arco | Ficamos. Ele plantou a fileira dele do lado da minha. Virada pra cá. | k, mantida |

### Amaro do Arado, o Lavrador
`vila.amaro` · 38 anos · lavrador · cabana perto da plantação · à primeira vista: "o homem que não para de olhar o céu"

- **Voz:** pessimista com método [R].
- **Quer:** ir embora depois de cada colheita, e nunca vai.
- **Esconde:** não adivinha nada; escuta o Seu Tomé reclamar do joelho [R].
- **História:** previu três geadas e um enterro [R]. Leva o trigo ao Gaspar [R].
- **Laços:** Teresa, irmã; Gaspar [R]; Tomé, de quem copia as previsões [R].
- **Na história:** nenhuma quest própria; é o eco do Seu Tomé no campo e confirma, sem saber, que o velho sabe das coisas antes.
- **Apresentação** `voz:vila.amaro.apresentacao`: "Vai chover. [pausa] Se não chover, pior."
- **Notas de voz:** homem de 38 anos, voz arrastada e desanimada, sem ser preguiçosa; suspira antes de falar.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.amaro.chegada | chegada | Vai chover. Se não chover, pior. | t, mantida |
| vila.amaro.dia.1 | dia | Três nuvens e nenhuma sombra. Já viu isso? | d, mantida |
| vila.amaro.dia.2 | dia | Boi não quis sair hoje. Ouço o boi. | d, mantida |
| vila.amaro.dia.3 | dia | Ano bom é o que acaba. | d, mantida |
| vila.amaro.noite | noite | Sem lua não se planta nem se pergunta. | u, mantida |
| vila.amaro.frio | frio | Eu disse. | w, mantida |
| vila.amaro.segredo | segredo | Eu não adivinho nada. Escuto o Seu Tomé reclamar do joelho. | g, mantida |
| vila.amaro.arco.1 | arco | Queria ir embora. Todo ano eu quero, depois da colheita. | k, mantida |
| vila.amaro.arco.2 | arco | Fiz um banco. Quem vai embora não faz banco. | k, reescrita: tirado o "né?" final, que soava cômico |

### Martim Brasa, o outro Ferreiro
`vila.martim` · 46 anos · ferreiro de ferraduras e pregos · casa do ferreiro · à primeira vista: "o homem de avental de couro"

- **Voz:** orgulhoso; aponta os defeitos do próprio trabalho antes que alguém aponte [R].
- **Quer:** voltar a ser o ferreiro da vila, e que a filha pare de ouvir o sino.
- **Esconde:** o padre encomendou pregos mais compridos este mês, e ele não perguntou para quê [R].
- **História:** era o ferreiro da vila antes dos anões e ainda faz os pregos dos caixões [R]. Troca ferro com o Borin de madrugada [R]. Ensina a Lia e o Cosme [R].
- **Laços:** Clara, filha; Borin, rival; Lia e Cosme, aprendizes [R].
- **Na história:** se a bigorna voltar a Ferrugal, ele fica sozinho na forja da vila [S]; recusa os pregos de caixão quando Ferrugal cai [S].
- **Apresentação** `voz:vila.martim.apresentacao`: "Espada é com o anão. [pausa] Comigo é o que segura a casa em pé."
- **Notas de voz:** homem de 46 anos, voz grave e dura, orgulho ferido no fundo; fala como quem bate prego.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.martim.chegada | chegada | Espada é com o anão. Comigo é o que segura a casa em pé. | t, mantida |
| vila.martim.dia.1 | dia | A pedra do Dente do Ferreiro tem a cor do ferro esfriando. Meu avô dizia que Ferrugal nasceu de um pedaço que caiu de lá. | d, mantida |
| vila.martim.dia.2 | dia | Ferradura, prego, dobradiça. Ninguém canta, todo mundo usa. | d, mantida |
| vila.martim.dia.3 | dia | Vi a emenda da sua lâmina. Foi pressa. | d, mantida |
| vila.martim.dia.4 | dia | Faço caixão bem pregado. Por dentro e por fora. | d, mantida |
| vila.martim.noite | noite | Clara ainda não dormiu. Também não durmo. | u, mantida |
| vila.martim.frio | frio | Ferro frio queima. Luva. | w, mantida |
| vila.martim.segredo | segredo | Pediram pregos mais compridos esse mês. O padre pediu. Não perguntei. | g, mantida |
| vila.martim.arco.1 | arco | A Clara ouve o sino quando ele não toca. Eu tapo a janela. Ela ri. | k, mantida |
| vila.martim.arco.2 | arco | Deixei a janela aberta. Ouvi também. É bonito, se você não responde. | k, mantida |

### Lia Fagulha, a Aprendiz
`vila.lia` · 16 anos · aprendiz de ferreira · sótão do ferreiro · à primeira vista: "a moça de mãos pretas de carvão"

- **Voz:** pergunta três coisas de cada vez e já sabe duas [R].
- **Quer:** fazer uma lâmina que não quebra, e que o mestre saiba que foi ela.
- **Esconde:** o sino do cesto está com ela e só toca perto do Cosme [R].
- **História:** chegou com o irmão gêmeo num cesto, com um sino pequeno dentro [R]. O cesto tinha dois sinos; o do Cosme foi vendido três vezes pelo Duarte a um credor de Aurelia [S].
- **Laços:** Martim, mestre; Dwalin, que ensina escondido; Cosme, gêmeo [R].
- **Na história:** quest "O sino vendido três vezes" [S].
- **Apresentação** `voz:vila.lia.apresentacao`: "Essa lâmina é sua? Quem temperou? [pausa] Por que está torta?"
- **Notas de voz:** moça de 16 anos, voz clara e rápida, curiosa, sem timidez.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.lia.chegada | chegada | Essa lâmina é sua? Quem temperou? Por que está torta? | t, mantida |
| vila.lia.dia.1 | dia | O Dwalin me deixou bater duas vezes. Não conta. | d, mantida |
| vila.lia.dia.2 | dia | Água, óleo ou neve. Cada um dá um ferro diferente. | d, mantida |
| vila.lia.dia.3 | dia | O cesto em que a gente chegou tinha dois buracos de corda. Dois sinos. Eu só tenho um. | d, reescrita: "vou fazer uma que não quebra" repetia o arco; esta abre a quest [S] |
| vila.lia.noite | noite | Não estou acordada. Você não me viu. | u, mantida |
| vila.lia.frio | frio | Neve limpa dá têmpera boa. Juntei num balde. | w, mantida |
| vila.lia.segredo | segredo | O sino do cesto está comigo. Só toca perto do Cosme. | g, mantida |
| vila.lia.arco.1 | arco | Fiz uma faca. Martim achou que era do anão. Não desmenti. | k, mantida |
| vila.lia.arco.2 | arco | Contei. Ele ficou uma hora olhando a faca. Depois me deu o martelo dele. | k, mantida |

### Cosme Fagulha, o Aprendiz
`vila.cosme` · 16 anos · aprendiz de ferreiro · sótão do ferreiro · à primeira vista: "o rapaz que assobia"

- **Voz:** assobia; para quando alguém assobia de volta de longe [R].
- **Quer:** sair do vale antes dos vinte [R].
- **Esconde:** chegou até a curva da estrada três vezes, e a curva deu na curva [R].
- **História:** aposta que sai e já perdeu três vezes [R]. Assobia com o Nico sem saber quem é [R].
- **Laços:** Lia, gêmea; Dwalin; Nina, que ele deixa ganhar [R]; Nico, o assobio do outro lado [R].
- **Na história:** segue o afogado pela névoa no fim do Ato I e volta sem nada [S]; vai para Aurelia no final em que a estrada volta [S].
- **Apresentação** `voz:vila.cosme.apresentacao`: (um assobio curto de três notas) "Apostei em você. [pausa] Não morre até sexta."
- **Notas de voz:** rapaz de 16 anos, voz leve e confiante, meio sorriso; o assobio vem antes da fala.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.cosme.chegada | chegada | Apostei em você. Não morre até sexta. | t, mantida |
| vila.cosme.dia.1 | dia | Se assobiarem de volta, não é eco. | d, mantida |
| vila.cosme.dia.2 | dia | Um dia eu saio. Pela estrada, de dia, com mapa. | d, mantida |
| vila.cosme.dia.3 | dia | A Lia bate melhor que eu. Não conta. | d, mantida |
| vila.cosme.noite | noite | Assobiaram três vezes hoje. Eu só assobiei duas. | u, mantida |
| vila.cosme.frio | frio | Dia bom pra ficar perto do fole. | w, mantida |
| vila.cosme.segredo | segredo | Cheguei até a curva da estrada. A curva deu na curva. Três vezes. | g, mantida |
| vila.cosme.arco.1 | arco | Vou tentar de novo no degelo. Com corda. | k, mantida |
| vila.cosme.arco.2 | arco | Fiquei. Alguém tem que ouvir a Lia bater ferro. | k, mantida |
| vila.cosme.volta | evento | Acordei na fogueira sem a camisa e sem o martelo. Não lembro da névoa. Lembro de você andando na frente. | nova: evento do fim do Ato I [S] |

### Pipo, Perna-Curta
`vila.pipo` · 8 anos · leva recados · taverna · à primeira vista: "o menino que corre com recados"

- **Voz:** entrega o recado e a opinião [R]; fala depressa, sem fôlego.
- **Quer:** nunca perder um recado.
- **Esconde:** sabe de cor um recado que ninguém lhe deu [R].
- **História:** nunca perdeu um recado; perdeu quem mandou, duas vezes [R]. Dorme no celeiro do Tobias [R]. O Seu Tomé é quem mais manda recado [R].
- **Laços:** Tobias; Seu Tomé [R].
- **Na história:** o recado "a fogueira era minha" [R] é do Seu Tomé para o afogado [N]; anuncia a névoa de três dias e o Comerciante [S].
- **Apresentação** `voz:vila.pipo.apresentacao`: "Tem recado? [pausa] Cobro uma casca de pão."
- **Notas de voz:** menino de 8 anos, voz aguda e rápida, ofegante como quem chegou correndo. Gravar com ator ou voz infantil, nunca adulto imitando criança.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.pipo.chegada | chegada | Tem recado? Cobro uma casca de pão. | t, mantida |
| vila.pipo.dia.1 | dia | O velho mandou dizer que não mandou dizer nada. | d, mantida |
| vila.pipo.dia.2 | dia | Da taverna ao portão sul eu vou em cento e vinte passos. A Nina diz cento e dezoito. | d, reescrita: "corro mais que a sombra" era bravata vazia; esta cruza com a Nina |
| vila.pipo.noite | noite | O Tobias disse dentro. Eu tô quase dentro. | u, mantida |
| vila.pipo.frio | frio | Com chuva ninguém me para pra perguntar. Chego mais rápido. | w, reescrita: tirada a exclamação |
| vila.pipo.segredo | segredo | Tem um recado que ninguém me deu. Eu sei ele de cor. | g, mantida |
| vila.pipo.arco.1 | arco | Quer ouvir? "Diga a ele que a fogueira era minha." | k, mantida |
| vila.pipo.arco.2 | arco | Entreguei. O Seu Tomé disse que era pra você. Agora esqueci. Que bom. | k, reescrita: liga o recado ao Seu Tomé [M] |

### Nina, Conta-Sinos
`vila.nina` · 7 anos · ajuda o sineiro a contar · casa da viúva · à primeira vista: "a menina que conta nos dedos"

- **Voz:** séria, corrige adultos [R].
- **Quer:** que a conta dê certa.
- **Esconde:** quando conta todo mundo na fogueira, dá um a mais, e ela não olha para ele [R].
- **História:** sabe quantos passos há entre todas as portas [R]. Mora com a Dona Amélia, que a cria desde bebê [R].
- **Laços:** Elias; Dona Amélia [R].
- **Na história:** conta as badaladas do sino que toca sozinho e diz quantas casas estão apagadas [S]. Esquece o próprio nome para o Elias se Ukhumar cair [S].
- **Apresentação** `voz:vila.nina.apresentacao`: "Você é o quarenta e três. [pausa] Fica parado, que eu conto de novo."
- **Notas de voz:** menina de 7 anos, voz baixa e séria, sem cantar as palavras; precisa, como quem dita conta. Voz infantil de verdade.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.nina.chegada | chegada | Você é o quarenta e três. | t, mantida |
| vila.nina.dia.1 | dia | Hoje tocou certo. | d, mantida |
| vila.nina.dia.2 | dia | Da porta da viúva até o poço: sessenta e dois. Ontem, sessenta e três. | d, mantida |
| vila.nina.noite | noite | Não pode contar no escuro. Alguém conta junto. | u, mantida |
| vila.nina.frio | frio | Não dá pra contar neve. | w, mantida |
| vila.nina.segredo | segredo | Quando eu conto todo mundo na fogueira, dá um a mais. Eu não olho pra ele. | g, mantida |
| vila.nina.arco.1 | arco | Ele senta do seu lado, às vezes. | k, mantida |
| vila.nina.arco.2 | arco | Hoje deu certo. Contei três vezes. Ninguém a mais. | k, mantida |
| vila.nina.sino | evento | Onze. Uma por casa apagada. Não conta pra ninguém que eu contei. | nova: evento do sino que toca sozinho [S] |

### Zeca, dos Bichos
`vila.zeca` · 9 anos · cuida de galinhas e gatos · curral · à primeira vista: "o menino com uma galinha no colo"

- **Voz:** apresenta os bichos pelo nome [R].
- **Quer:** o lobo de volta em casa.
- **Esconde:** o lobo volta e come da mão dele [R].
- **História:** trouxe um filhote de lobo para casa; levaram embora de noite; ele deixa comida na cerca [R]. É irmão da Dália [R].
- **Laços:** Jeremias; Dália [R].
- **Na história:** quest "O filhote na cerca" [S].
- **Apresentação** `voz:vila.zeca.apresentacao`: "Essa é a Duquesa. [pausa] Não pega nela."
- **Notas de voz:** menino de 9 anos, voz miúda e protetora, fala baixo para não assustar o bicho. Voz infantil de verdade.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.zeca.chegada | chegada | Essa é a Duquesa. Não pega nela. | t, mantida |
| vila.zeca.dia.1 | dia | Gato olha pro canto vazio? Sai do canto. | d, mantida |
| vila.zeca.dia.2 | dia | A Duquesa botou um ovo preto. Enterrei. | d, mantida |
| vila.zeca.noite | noite | Os bichos já foram. Bicho sabe. | u, mantida |
| vila.zeca.frio | frio | Com chuva o lobo não vem na cerca. Deixo a comida debaixo da tábua. | w, reescrita: "galinha molhada é triste e engraçada" era comentário à toa; esta aponta para a quest [S] |
| vila.zeca.segredo | segredo | O lobo volta. Come da minha mão. Agora ele é deste tamanho, ó. | g, mantida |
| vila.zeca.arco.1 | arco | Ele trouxe outro. Só olharam. | k, mantida |
| vila.zeca.arco.2 | arco | Um lobo ficou a noite toda na cerca. De costas pra vila. Guardando. | k, mantida |

### Dália, das Velas
`vila.dalia` · 10 anos · acende as velas das janelas · casebre da benzedeira · à primeira vista: "a menina que acende velas"

- **Voz:** fala sussurrando, mesmo de dia [R].
- **Quer:** que todas as janelas fiquem acesas.
- **Esconde:** lembra de antes de nascer: era quente e tinha sino [R]. A Quitéria disse que ela veio da capela, da parte de baixo [R].
- **História:** a Iria não lembra do parto dela, nem a mãe; a Dália lembra [R]. Acende uma vela em cada janela e sabe qual apagou [R].
- **Laços:** Quitéria, avó de criação; Zeca, irmão [R]; Ifigênia, que manda velas de Salmoura [R].
- **Na história:** quest "A criança sem sombra" [S]; a sombra da menina com vela na câmara [S]; anuncia o degelo, quando a geleira canta [S].
- **Apresentação** `voz:vila.dalia.apresentacao`: "Sua sombra chegou antes. [pausa] Ela sempre chega."
- **Notas de voz:** menina de 10 anos, sussurro claro e sem medo, como quem não quer acordar alguém. Voz infantil de verdade.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.dalia.chegada | chegada | Sua sombra chegou antes. | t, mantida |
| vila.dalia.dia.1 | dia | No degelo a Geleira do Sino canta. Parece sino debaixo d'água. | d, reescrita: "verão" não existe no calendário do jogo [R] |
| vila.dalia.dia.2 | dia | Uma em cada janela. Se apagar, eu sei qual. | d, mantida |
| vila.dalia.dia.3 | dia | A vela de Salmoura dura mais. A moça de lá manda pelo barqueiro. | d, reescrita: liga à Ifigênia [R] |
| vila.dalia.noite | noite | Falta uma janela. Sempre falta uma. | u, mantida |
| vila.dalia.frio | frio | O vento apaga primeiro a janela da viúva. Sempre a dela. | w, reescrita: "sopra as velas por nome" era imagem sem fato |
| vila.dalia.segredo | segredo | Eu me lembro de antes. Era quente e tinha sino. Não posso contar. | g, mantida |
| vila.dalia.arco.1 | arco | Quitéria disse que eu vim da capela. Da parte de baixo. | k, mantida |
| vila.dalia.arco.2 | arco | Hoje todas ficaram acesas. Até a que falta. | k, mantida |

### Joana Cesta, a das Cestas
`vila.joana` · 34 anos · feirante de cestas e verduras · casa do sudeste · à primeira vista: "a mulher cercada de cestas"

- **Voz:** ri fácil e conta troco devagar, de propósito [R].
- **Quer:** que ninguém mais precise de nome no fundo de cesta.
- **Esconde:** trançou o nome do afogado na semana antes de ele acordar [R].
- **História:** trança o nome dos que partiram no fundo das cestas [R]. Compra peixe do Dinis e se demora [R].
- **Laços:** Marta, irmã mais nova; Dinis [R].
- **Na história:** acha no degelo uma cesta com um nome que não trançou, o do próximo acidente [S]; espalha o boato da tábua [S].
- **Apresentação** `voz:vila.joana.apresentacao`: "Cesta boa segura até água. [pausa] Se você andar depressa."
- **Notas de voz:** mulher de 34 anos, voz alegre e falante, riso curto no fim das frases; fica séria de repente quando fala de nomes.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.joana.chegada | chegada | Cesta boa segura até água, se você andar depressa. | t, mantida |
| vila.joana.dia.1 | dia | A Marta vende. Eu converso. Dá no mesmo, no fim. | d, mantida |
| vila.joana.dia.2 | dia | Couve, nabo, conversa. O nabo é o mais caro. | d, mantida |
| vila.joana.dia.3 | dia | Vira a cesta. Lê. Sabia ler? Então não lê. | d, mantida |
| vila.joana.noite | noite | Desmontei a banca. Vai dormir. | u, reescrita: cortado o trocadilho |
| vila.joana.frio | frio | Vime molhado dobra fácil. Eu também. | w, mantida |
| vila.joana.segredo | segredo | Trancei o seu nome. Na semana passada. Você nem tinha acordado ainda. | g, mantida |
| vila.joana.arco.1 | arco | Desfiz. Não gosto de terminar cesta antes da hora. | k, mantida |
| vila.joana.arco.2 | arco | Fiz outra, sem nome nenhum. Essa é pra usar. | k, mantida |

### Inês do Véu, a Lavadeira
`vila.ines` · 29 anos · lavadeira · casa do sudeste · à primeira vista: "a mulher de luto que torce panos"

- **Voz:** doce e exata; nunca pergunta de quem é o sangue [R].
- **Quer:** saber se o marido está vivo ou morto, e poder tirar o luto.
- **Esconde:** bateram quatro vezes na porta, com a mão dele [R]. Pediu ao Lázaro que abrisse o caixão do Heitor, e estava vazio [S].
- **História:** o marido, o Capitão Heitor, saiu para fechar o portão norte, e o portão estava fechado por fora [R]. Ele batia três vezes na porta [R].
- **Laços:** Heitor, marido; Quim, cunhado; Teresa, amiga [R].
- **Na história:** quest "A chave gasta por fora" [S].
- **Apresentação** `voz:vila.ines.apresentacao`: "Dá cá. [pausa] Essa mancha sai. A outra, não."
- **Notas de voz:** mulher de 29 anos, voz suave e clara, contida; a tristeza aparece no cuidado das palavras, não em choro.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.ines.chegada | chegada | Dá cá. Essa mancha sai. A outra, não. | t, mantida |
| vila.ines.dia.1 | dia | Sangue, água fria. Sempre fria. | d, mantida |
| vila.ines.dia.2 | dia | Estendi doze panos. Recolhi treze. | d, mantida |
| vila.ines.dia.3 | dia | O Quim era homem bom. Ainda é, até o meio-dia. | d, mantida |
| vila.ines.noite | noite | Ele batia três vezes na porta. Se baterem quatro, não abro. | u, mantida |
| vila.ines.frio | frio | Pano gela no varal e fica de pé. Dá susto, parece ele. | w, mantida |
| vila.ines.segredo | segredo | Bateram quatro, ontem. Com a mão dele. Conheço a mão. | g, mantida |
| vila.ines.arco.1 | arco | Pedi ao Lázaro pra abrir o caixão do Heitor. Estava vazio. Eu já sabia. | k, reescrita: a atual ("hoje bateram três") passa para o fim; esta liga ao coveiro [S] |
| vila.ines.arco.2 | arco | Não abri. Disse o nome dele e disse adeus. Pararam. | k, mantida |

### Quim Meio-Copo, o Bêbado
`vila.quim` · 45 anos · já foi da guarda · onde cair · à primeira vista: "o homem que fala com o copo"

- **Voz:** lúcido por acidente [R]; fala devagar, com frases que começam engraçadas e terminam sérias.
- **Quer:** o posto de volta [R].
- **Esconde:** viu quem fechou o portão: tinha a farda do Heitor, e não tinha o Heitor [R].
- **História:** era quem devia fechar o portão naquela noite [R]. Guardou o portão dez anos [R]. Irmão mais novo do Capitão [R].
- **Laços:** Heitor, irmão; Inês, cunhada; Aldonça, prima [R]; Rodrigo, antigo comandante [R].
- **Na história:** quest "A chave gasta por fora" [S]; para de beber no final em que sabe a verdade [S].
- **Apresentação** `voz:vila.quim.apresentacao`: "O portão estava fechado. [pausa] Eu sei. Eu estava lá. Pergunta pra qualquer um."
- **Notas de voz:** homem de 45 anos, voz grossa e arrastada de bebida, mas cada palavra inteira; nada de soluço cômico.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.quim.chegada | chegada | Senta. O copo não se importa com quem você é. Eu também não. | t, reescrita: a atual ("dois de você") era piada de bêbado |
| vila.quim.dia.1 | dia | Subi até o abrigo do Colo da Forja uma vez. O fôlego acaba antes da estrada. | d, mantida |
| vila.quim.dia.2 | dia | O copo está meio cheio. Do quê, é outra conversa. | d, mantida |
| vila.quim.dia.3 | dia | Guardei o portão dez anos. Ele me guardou um. | d, mantida |
| vila.quim.dia.4 | dia | A farda do meu irmão sumiu do baú na mesma noite. A Inês acha que fui eu. | d, reescrita: a atual (pedir dinheiro emprestado) era piada; esta aponta para o segredo |
| vila.quim.noite | noite | O portão norte range quando fecha. Ontem rangeu e ninguém estava lá. | u, reescrita: "shh, o portão está ouvindo" era delírio |
| vila.quim.frio | frio | Por dentro eu estou quente. | w, mantida |
| vila.quim.segredo | segredo | Eu vi quem fechou. Tinha a farda do Heitor. Não tinha o Heitor. | g, mantida |
| vila.quim.arco.1 | arco | Pedi meu posto de volta. O Rodrigo não riu. Foi pior. | k, mantida |
| vila.quim.arco.2 | arco | Três dias sem. Olha a mão. Treme, mas fecha portão. | k, mantida |

### Lázaro Pá-Curta, o Coveiro
`vila.lazaro` · 50 anos · coveiro · casa do cemitério · à primeira vista: "o homem da pá, no cemitério"

- **Voz:** bem-humorado como quem já viu o fim [R]; humor de ofício, nunca piada à toa.
- **Quer:** enterrar direito, uma vez, alguém que fique enterrado.
- **Esconde:** o que ele desenterrou estava de bruços, e ele enterra de costas [R]. Era o caixão do Heitor, a pedido da Inês, e estava vazio [S]. O outro que desenterrou, o de bruços, não era de ninguém da lista.
- **História:** enterrou trezentos e nove e desenterrou um, a pedido [R]. Tem uma lista de 309 nomes em casa [R]. Trabalha com o padre e reza separado [R].
- **Laços:** Padre Anselmo; Martim, dos pregos [R].
- **Na história:** cava antes de alguém morrer, na estação das cinzas [S].
- **Apresentação** `voz:vila.lazaro.apresentacao`: "Não mede. [pausa] Quem mede sou eu."
- **Notas de voz:** homem de 50 anos, voz baixa e tranquila, com um sorriso que se ouve; respira como quem acabou de cavar.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.lazaro.chegada | chegada | Não mede. Eu que meço. | t, mantida |
| vila.lazaro.dia.1 | dia | Enterro quem tentou sair. Cobro dos vivos, que os mortos já pagaram. | d, mantida |
| vila.lazaro.dia.2 | dia | Cova rasa é pressa. Pressa volta. | d, mantida |
| vila.lazaro.dia.3 | dia | Trezentos e nove na minha lista. Trezentos e oito estão onde eu pus. | d, reescrita: "segunda-feira é dia morto" era piada vazia; esta aponta para o segredo |
| vila.lazaro.noite | noite | De noite eu não cavo. Às vezes já está cavado. | u, mantida |
| vila.lazaro.frio | frio | Terra gelada quebra pá. E paciência. | w, mantida |
| vila.lazaro.segredo | segredo | O que eu desenterrei estava de bruços. Eu enterro de costas. | g, mantida |
| vila.lazaro.arco.1 | arco | Pus uma pedra em cima. No outro dia, a pedra estava do lado. Limpa. | k, mantida |
| vila.lazaro.arco.2 | arco | Deitei lá uma noite inteira, pra ver. Dormi bem. Foi o que me assustou. | k, mantida |
| vila.lazaro.cova | evento | Ninguém morreu ainda. Eu sei. Cava-se antes, quando os corvos pousam assim. | nova: evento da estação das cinzas [S] |

### Dinis Anzol, o Pescador
`vila.dinis` · 40 anos · pescador · barraco do lago · à primeira vista: "o homem de vara, na beira do lago"

- **Voz:** fala com o lago primeiro, com você depois [R].
- **Quer:** entrar na água um dia sem medo.
- **Esconde:** fisgou uma mão; ela abriu, soltou o anzol e desceu [R].
- **História:** não sabe nadar e acha que é por isso que o lago o respeita [R]. Sobrinho do Seu Tomé [R]. Primo de longe do Zeferino, de Salmoura [R].
- **Laços:** Seu Tomé, tio; Joana [R]; Zeferino, primo [R].
- **Na história:** anuncia o lago congelado no inverno [S]; puxa a rede vazia quando Salmoura cai [S].
- **Apresentação** `voz:vila.dinis.apresentacao`: "Não bate o pé. [pausa] Eles contam."
- **Notas de voz:** homem de 40 anos, voz baixa e paciente, quase murmurada, de quem não quer espantar peixe.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.dinis.chegada | chegada | Não bate o pé. Eles contam. | t, mantida |
| vila.dinis.dia.1 | dia | A água do Rio Frio chega ao lago ainda com gosto de neve. | d, mantida |
| vila.dinis.dia.2 | dia | Peixe sinistro paga bem na praça. Mas se ele olhar de volta, solta. | d, mantida |
| vila.dinis.dia.3 | dia | O Zeferino, de Salmoura, é meu primo. Ele pesca onde eu não teria coragem. | d, reescrita: "vento leste, linha curta" era enfeite; esta cruza com Salmoura [R] |
| vila.dinis.dia.4 | dia | O lago sobe quando ninguém olha. Finquei uma vara pra provar. | d, mantida |
| vila.dinis.noite | noite | De noite quem pesca é ele. | u, mantida |
| vila.dinis.frio | frio | Gelo fino fala. Aprende a língua antes de pisar. | w, mantida |
| vila.dinis.segredo | segredo | Fisguei uma mão. Ela abriu, soltou o anzol e desceu. Educada. | g, mantida |
| vila.dinis.arco.1 | arco | A vara que finquei sumiu. Tem outra no lugar. Mais velha. | k, mantida |
| vila.dinis.arco.2 | arco | Entrei até o joelho. Primeira vez. A Joana segurou minha mão. | k, mantida |

### Padre Anselmo, o Padre
`vila.padre` · 57 anos · padre · sacristia · à primeira vista: "o homem de batina, na porta da capela"

- **Voz:** ouve bem e responde com outra pergunta [R].
- **Quer:** uma resposta do bispo, e depois, nenhuma.
- **Esconde:** os pregos compridos são para a porta da cripta, e alguém os tira por dentro [R].
- **História:** veio por uma missa e a estrada não o deixou voltar; são onze anos [R]. Escreveu onze cartas ao bispo, e a resposta chegou com a letra dele [R]. Estudou com o Irmão Calisto, e um dos dois mentiu [R]. Dá ao Brás onde dormir [R].
- **Laços:** Elias, Lázaro, Martim, Calisto, Brás [R].
- **Na história:** a capela tem um andar a mais para baixo [R]; guarda o livro do Padre Tadeu sem saber o que tem na página seguinte [M].
- **Apresentação** `voz:vila.padre.apresentacao`: "Confessa, filho. [pausa] A névoa escuta, mas eu escuto primeiro."
- **Notas de voz:** homem de 57 anos, voz calma e culta, bem pronunciada, com cansaço de onze anos por baixo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.padre.chegada | chegada | Confessa, filho. A névoa escuta, mas eu escuto primeiro. | t, mantida |
| vila.padre.dia.1 | dia | Fé é ficar na porta quando ninguém vem. | d, mantida |
| vila.padre.dia.2 | dia | Enterrei gente boa este mês. E gente. Dá o mesmo trabalho. | d, mantida |
| vila.padre.dia.3 | dia | A capela tem um andar a mais para baixo. Sempre teve. | d, mantida |
| vila.padre.dia.4 | dia | O livro do primeiro padre está na sacristia. Leio a primeira página toda noite. Nunca virei a segunda. | d, nova: planta o livro do Ato III [M] |
| vila.padre.noite | noite | A porta fica destrancada. É a única. | u, mantida |
| vila.padre.frio | frio | Traz os pés pra perto da vela. Ninguém aqui vai reparar. | w, reescrita: "Deus não repara" soava como piada |
| vila.padre.segredo | segredo | Os pregos compridos são pra porta da cripta. Alguém os tira. Por dentro. | g, mantida |
| vila.padre.arco.1 | arco | Escrevi ao bispo onze cartas. Chegou resposta hoje. A letra é minha. | k, mantida |
| vila.padre.arco.2 | arco | Queimei as cartas. Rezei por mim, pra variar. Ficou mais leve a batina. | k, mantida |

### Rodrigo Tranca, o Guarda
`vila.rodrigo` · 35 anos · guarda do portão norte · guarita norte · à primeira vista: "o guarda do portão norte"

- **Voz:** repete a ordem para acreditar nela [R].
- **Quer:** que a conta de quem sai e entra feche.
- **Esconde:** o vigésimo primeiro entrou com ele de serviço; ele escreveu o nome no registro e não lembra qual [R].
- **História:** assumiu na manhã em que o Capitão Heitor não voltou [R]. Contou vinte saindo este ano e vinte e um voltando [R].
- **Laços:** Mateus; Quim, antigo soldado [R]; Davi, a quem procura pelo livro roubado [R].
- **Na história:** o livro do portão é peça do Ato I [M].
- **Apresentação** `voz:vila.rodrigo.apresentacao`: "Nome, destino e hora de volta. [pausa] O terceiro é o que importa."
- **Notas de voz:** homem de 35 anos, voz firme e militar, um pouco alta, segura demais para ser verdade.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.rodrigo.chegada | chegada | Nome, destino e hora de volta. O terceiro é o que importa. | t, mantida |
| vila.rodrigo.dia.1 | dia | Portão abre com sol. Sem sol, é parede. | d, mantida |
| vila.rodrigo.dia.2 | dia | Contei vinte saindo este ano. Voltaram vinte e um. | d, mantida |
| vila.rodrigo.dia.3 | dia | Se te chamarem de fora com a minha voz, não sou eu. | d, mantida |
| vila.rodrigo.noite | noite | Ninguém sai. Ninguém entra. Nem eu. | u, mantida |
| vila.rodrigo.frio | frio | Lança gela na mão. Enrolei pano. Conselho de graça. | w, mantida |
| vila.rodrigo.segredo | segredo | O vigésimo primeiro entrou comigo de serviço. Eu disse o nome dele no registro. Não lembro o nome. | g, mantida |
| vila.rodrigo.arco.1 | arco | Achei o registro. A página tem a minha letra e a tinta ainda molha. | k, mantida |
| vila.rodrigo.arco.2 | arco | Arranquei a página e dei ao padre. Hoje contei vinte. Vinte. | k, mantida |

### Vasco, Sem-Senhor
`vila.vasco` · 42 anos · mercenário sem senhor · canto da taverna · à primeira vista: "o homem de escamas que não guarda a espada"

- **Voz:** cortês; conta as saídas de cada lugar [R].
- **Quer:** carregar os dezenove nomes sem que pesem tanto.
- **Esconde:** leu a carta em voz alta para os companheiros e mudou a última linha; morreram por isso [R].
- **História:** o último senhor o dispensou numa carta que chegou antes da batalha [R]. Lutou do mesmo lado da Catarina uma vez [R]. Recusou a farda do Rodrigo [R].
- **Laços:** Catarina, Rodrigo, Thrain [R].
- **Na história:** ensina luta [R]; troca nomes de mortos com o Thrain [R].
- **Apresentação** `voz:vila.vasco.apresentacao`: "Segura mais baixo. O punho. [pausa] Vão te desarmar."
- **Notas de voz:** homem de 42 anos, voz baixa e educada, sem pressa, de quem nunca precisa levantar a voz.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.vasco.chegada | chegada | Segura mais baixo. O punho. Vão te desarmar. | t, mantida |
| vila.vasco.dia.1 | dia | Escudo não é parede. É pergunta. | d, mantida |
| vila.vasco.dia.2 | dia | Quem grita antes do golpe quer que você fuja. Considera. | d, mantida |
| vila.vasco.dia.3 | dia | Serviço tem preço. Conselho, hoje, não. | d, mantida |
| vila.vasco.noite | noite | Durmo sentado. Não encosta. | u, mantida |
| vila.vasco.frio | frio | Couro embaixo, ferro em cima, lã entre os dois. Nessa ordem. | w, mantida |
| vila.vasco.segredo | segredo | Eu li a carta em voz alta para os outros. Mudei a última linha. Morreram por isso. | g, mantida |
| vila.vasco.arco.1 | arco | São dezenove nomes. Digo um a cada manhã. | k, mantida |
| vila.vasco.arco.2 | arco | Falei deles ao Thrain. Trocamos nomes. Pesa menos, trocado. | k, mantida |

### Abel, da Estrada Morta
`vila.abel` · 60 anos · andarilho · nenhuma · à primeira vista: "o viajante de mochila grande"

- **Voz:** responde a distância em dias e o tempo em botas [R].
- **Quer:** saber quem ele carregava.
- **Esconde:** achou a própria pegada vindo para cá, mais funda; ele vinha carregando alguém [R].
- **História:** andou a Estrada Morta até o fim, e o fim era aqui [R]. Cruza com a Zulmira, ela mais depressa [R].
- **Laços:** Zulmira; Irmão Calisto, de quem não confia [R].
- **Na história:** a caravana da estrada velha é feita de devolvidos de outros lugares [R]; ele é um deles e não sabe [N].
- **Apresentação** `voz:vila.abel.apresentacao`: "De que lado você veio? [pausa] Não. De que lado você acha?"
- **Notas de voz:** homem de 60 anos, voz gasta e lenta, de muitas estradas, com um leve sotaque de fora do vale.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.abel.chegada | chegada | De que lado você veio? Não. De que lado você acha? | t, mantida |
| vila.abel.dia.1 | dia | Três botas. Foi longe, então. | d, mantida |
| vila.abel.dia.2 | dia | Estrada boa tem bosta de cavalo. Essa não tem faz tempo. | d, mantida |
| vila.abel.dia.3 | dia | A caravana que vem pela estrada velha não tem um rosto que eu conheça. E eu conheço todas as estradas. | d, reescrita: a atual ("se cruzar com você mesmo") era delírio; esta aponta para os devolvidos da caravana [R] |
| vila.abel.noite | noite | Eu caminho de noite, por dentro. Não faz barulho. | u, mantida |
| vila.abel.frio | frio | Neve apaga o caminho. Um favor, às vezes. | w, mantida |
| vila.abel.segredo | segredo | Encontrei minha pegada vindo pra cá. Mais funda. Eu vinha carregando alguém. | g, mantida |
| vila.abel.arco.1 | arco | Larguei metade da mochila. Ainda pesa igual. | k, mantida |
| vila.abel.arco.2 | arco | Vou ficar o inverno. Não diz que eu disse ficar. | k, mantida |

### Marta da Praça, a Feirante
`vila.marta` · 37 anos · feirante · casa do sudeste · à primeira vista: "a mulher da banca, na praça"

- **Voz:** faz conta de cabeça e guarda mágoa de cor [R].
- **Quer:** vender honesto e dormir.
- **Esconde:** compra gema do Duarte com um olho fechado [R].
- **História:** trouxe a banca nas costas quando a vila velha ficou do lado de fora da névoa [R]. Disputa o preço do peixe com o Tobias [R].
- **Laços:** Joana, irmã; Tobias; Duarte [R].
- **Na história:** a praça da vila é o mercado de base; os preços por estação e por cidade passam pela banca dela [R].
- **Apresentação** `voz:vila.marta.apresentacao`: "Olha com os olhos. [pausa] A mão custa."
- **Notas de voz:** mulher de 37 anos, voz firme e rápida, de pregão, sem gritar.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.marta.chegada | chegada | Olha com os olhos. A mão custa. | t, mantida |
| vila.marta.dia.1 | dia | Sal subiu. Sal sempre sobe. A vida que desce. | d, mantida |
| vila.marta.dia.2 | dia | Vendo tudo, menos conselho. Esse a Joana dá. | d, mantida |
| vila.marta.dia.3 | dia | Pesa na frente do freguês. É o que separa a gente do Duarte. | d, mantida |
| vila.marta.noite | noite | Fechou. Amanhã tem, ou não tem. | u, mantida |
| vila.marta.frio | frio | Cobre molhado é cobre igual. Anda logo. | w, mantida |
| vila.marta.segredo | segredo | Compro gema do Duarte. Fecho o olho esquerdo. Com o direito, conto. | g, mantida |
| vila.marta.arco.1 | arco | Vou parar com o Duarte. Na próxima lua. | k, mantida |
| vila.marta.arco.2 | arco | Parei. Ganho menos e durmo de lado. Compensa, quase. | k, mantida |

### Dona Amélia, a Viúva
`vila.amelia` · 63 anos · fia e cria · primeira casa a oeste · à primeira vista: "a mulher de preto, na casa da vela"

- **Voz:** oferece cadeira antes de oferecer palavra [R].
- **Quer:** que a cadeira continue quente.
- **Esconde:** a cadeira está quente de manhã, todo dia, e ela agradece [R].
- **História:** o marido saiu para buscar lenha há dezenove invernos, e a cadeira dele não junta pó [R]. Cria a Nina desde bebê [R]. Comadre da Quitéria [R].
- **Laços:** Nina; Quitéria [R].
- **Na história:** quest "A cadeira sem pó" [S]; o nome do marido está no monte [M].
- **Apresentação** `voz:vila.amelia.apresentacao`: "Entra. Senta. [pausa] Nessa não. Na outra."
- **Notas de voz:** mulher de 63 anos, voz mansa e baixa, acolhedora, com uma firmeza súbita na última frase.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.amelia.chegada | chegada | Entra, estranho. Vela acesa, boca calada. Mas você pode sentar. Nessa não. Na outra. | t, mantida |
| vila.amelia.dia.1 | dia | Fio bom não tem pressa. | d, mantida |
| vila.amelia.dia.2 | dia | A Nina contou você. Disse que está certo. | d, mantida |
| vila.amelia.dia.3 | dia | Come. Magro assim, a névoa leva no vento. | d, mantida |
| vila.amelia.noite | noite | Deixo a vela. Ele vinha pela luz. | u, mantida |
| vila.amelia.frio | frio | Tem manta no baú. Devolve, ou não devolve. | w, mantida |
| vila.amelia.segredo | segredo | A cadeira está quente de manhã. Todo dia. Eu agradeço. | g, mantida |
| vila.amelia.arco.1 | arco | Sentei nela ontem. Era só uma cadeira. | k, mantida |
| vila.amelia.arco.2 | arco | Dei a cadeira pra Nina. Ela contou os pés. Quatro. Está tudo certo. | k, mantida |

### Berta da Mó, a que fala por dois
`vila.berta` · 40 anos · toca as contas do moinho · casa do moleiro · à primeira vista: "a mulher que atende pelo marido"

- **Voz:** responde e traduz o silêncio dele [R]; fala demais para cobrir o silêncio da casa.
- **Quer:** que o homem que voltou seja o marido dela.
- **Esconde:** a cicatriz dele mudou de lado [R].
- **História:** esperou dez dias na porta; no décimo, ele veio seco, debaixo de chuva [R]. A Iria fez o parto de que ninguém fala [R].
- **Laços:** Gaspar; Iria [R]; Rosa, com quem não se visita [R].
- **Na história:** quest "Qual dos dois voltou" [S].
- **Apresentação** `voz:vila.berta.apresentacao`: "Ele não fala. Eu falo por dois. [pausa] Senta, come alguma coisa."
- **Notas de voz:** mulher de 40 anos, voz rápida e calorosa, um pouco alta, que treme só na palavra "ele".

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.berta.chegada | chegada | Ele não fala desde que voltou. Eu falo por dois. Senta, come alguma coisa. | t, mantida |
| vila.berta.dia.1 | dia | Ele está bem. Ele disse que está bem. Do jeito dele. | d, mantida |
| vila.berta.dia.2 | dia | Farinha conta segredo. Olha as pegadas no chão. | d, mantida |
| vila.berta.dia.3 | dia | Se ele te der troco errado, não é erro. | d, mantida |
| vila.berta.noite | noite | Ele está de pé no canto. Não liga. É de pé que ele dorme. | u, mantida |
| vila.berta.frio | frio | A mó gela e geme. Ele geme junto. | w, mantida |
| vila.berta.segredo | segredo | Ele tem uma cicatriz que mudou de lado. | g, mantida |
| vila.berta.arco.1 | arco | Perguntei se era ele. Ele fez que não. Depois fez que sim. | k, mantida |
| vila.berta.arco.2 | arco | Falou. "Pão." Uma palavra. Chorei meio saco de farinha. | k, mantida |

### Clara Brasa, a Filha do Ferreiro
`vila.clara` · 19 anos · empena flechas · casa do ferreiro · à primeira vista: "a moça que ri na hora errada"

- **Voz:** ri antes da coisa ruim, e costuma acertar [R]. O riso é curto e nervoso, nunca palhaço; ela se desculpa por ele.
- **Quer:** que o sino pare, ou que alguém mais o ouça.
- **Esconde:** acha que é a Beatriz que toca, e que ela quer que alguém conte [R].
- **História:** ouve um sino que ninguém toca desde que a Beatriz sumiu [R]. Repete, sem saber, a filha do ferreiro dos primeiros devolvidos, que ria quando ouvia sino [R].
- **Laços:** Martim, pai; Lia, como irmã [R].
- **Na história:** quest "O sino que só a Clara ouve" [S].
- **Apresentação** `voz:vila.clara.apresentacao`: "Ouviu o sino? [riso curto] Desculpa. [pausa] Eu ouço sempre."
- **Notas de voz:** moça de 19 anos, voz clara e frágil; o riso é uma respiração curta pelo nariz, seguida de constrangimento.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.clara.chegada | chegada | Ouviu o sino? Eu ouço sempre. Desculpa. É que ele chama pelo meu nome. | t, reescrita: tirado o "Hah" escrito, que soava cômico; o riso fica na voz |
| vila.clara.dia.1 | dia | Pena de corvo voa mais reto. Corvo não erra. | d, mantida |
| vila.clara.dia.2 | dia | Meu pai tapou a janela. O som entra pela chaminé. | d, reescrita: enxugada |
| vila.clara.dia.3 | dia | O toque vem do lado da estrada do sul. Da laje. Sempre de lá. | d, reescrita: "Hah. Nada. Cuidado com a perna." era vazio; esta aponta para a laje [R + S] |
| vila.clara.noite | noite | Doze. Treze. [ela para de contar e ri baixo] | u, reescrita: o riso vira rubrica |
| vila.clara.frio | frio | Com neve ele soa mais perto. | w, mantida |
| vila.clara.segredo | segredo | É a Beatriz que toca. Ela não quer que eu vá. Quer que eu conte. | g, mantida |
| vila.clara.arco.1 | arco | Hoje ele tocou errado. Ela errou de propósito. Sempre me fazia rir. | k, mantida |
| vila.clara.arco.2 | arco | Parou. Senti falta até do susto. Toma as flechas. Fiz ouvindo. | k, mantida |

### Tobias, do Sino Partido
`vila.tobias` · 49 anos · taverneiro · taverna · à primeira vista: "o homem atrás do balcão"

- **Voz:** escuta tudo e devolve a metade, com juros [R].
- **Quer:** que a mesa do canto pare de pagar.
- **Esconde:** a mesa do canto paga toda noite com uma moeda molhada [R].
- **História:** pendurou o sino partido na parede para lembrar do que acontece com quem não avisa [R]. Deve à Aldonça e disputa o peixe com a Marta [R]. Deixa o Pipo dormir no celeiro [R]. O Seu Tomé dorme no quarto dos fundos [R].
- **Laços:** Pipo, Aldonça, Marta [R]; Seu Tomé, inquilino [R].
- **Na história:** a taverna é onde se ouvem os boatos; as moedas molhadas são do lago [N].
- **Apresentação** `voz:vila.tobias.apresentacao`: "Pagou, sentou. [pausa] Não pagou, varre."
- **Notas de voz:** homem de 49 anos, voz larga de balcão, simpática e calculista ao mesmo tempo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.tobias.chegada | chegada | Pagou, sentou. Não pagou, varre. | t, mantida |
| vila.tobias.dia.1 | dia | Notícia é de graça. A verdade custa uma caneca. | d, mantida |
| vila.tobias.dia.2 | dia | Aquele sino? Partiu avisando. Melhor que muita gente. | d, mantida |
| vila.tobias.dia.3 | dia | Mesa do canto está ocupada. Eu sei que parece vazia. | d, mantida |
| vila.tobias.noite | noite | Tranco à meia-noite. Fica dentro ou fica fora. Meio, não. | u, mantida |
| vila.tobias.frio | frio | Sopa. Antes de falar, sopa. | w, mantida |
| vila.tobias.segredo | segredo | A mesa do canto paga. Toda noite, uma moeda molhada. | g, mantida |
| vila.tobias.arco.1 | arco | Guardei as moedas numa jarra. Está cheia e ainda pinga. | k, mantida |
| vila.tobias.arco.2 | arco | Joguei a jarra no poço. Hoje alguém sentou no canto. De carne. Servi. | k, mantida |

### Firmino, Velho-Faro
`vila.firmino` · 70 anos · caçador aposentado · taverna · à primeira vista: "o velho que cheira o ar antes de falar"

- **Voz:** nunca termina a história do urso [R].
- **Quer:** caçar de novo com o Nuno, sem arco.
- **Esconde:** o cervo branco parou e olhou para ele com os olhos da mãe dele [R].
- **História:** seguiu um cervo branco por três dias e voltou três semanas depois [R]. Ensinou o Nuno a atirar e sabe o que houve no dia do urso [R]. Trocou um favor com a Ymra [R].
- **Laços:** Nuno; Ymra [R].
- **Na história:** quest "O cervo branco" [S].
- **Apresentação** `voz:vila.firmino.apresentacao`: (fareja duas vezes) "Você pisa do calcanhar. [pausa] Todo bicho do vale já sabe."
- **Notas de voz:** homem de 70 anos, voz rouca e baixa, com fungadas curtas antes de falar.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.firmino.chegada | chegada | Você pisa do calcanhar. Todo bicho do vale já sabe. | t, mantida |
| vila.firmino.dia.1 | dia | Na montanha, o frio mata antes do ogro. Roupa pesada, ou nem vai. | d, mantida |
| vila.firmino.dia.2 | dia | Lobo testa três vezes. Na terceira não é teste. | d, mantida |
| vila.firmino.dia.3 | dia | O cervo branco só desce quando a geleira canta. Fui atrás três dias. Lá fora passaram três semanas. | d, reescrita: "pega o vento na cara" repetia o Nuno; esta abre a quest [S] |
| vila.firmino.noite | noite | Silêncio de grilo é aviso. Escuta. | u, mantida |
| vila.firmino.frio | frio | Rastro na neve é livro aberto. Pra todo mundo. | w, mantida |
| vila.firmino.segredo | segredo | O cervo branco parou e me olhou. Tinha os olhos da minha mãe. | g, mantida |
| vila.firmino.arco.1 | arco | O Nuno veio falar. Paguei a cerveja. Que mais se faz? | k, mantida |
| vila.firmino.arco.2 | arco | Vamos caçar no degelo, ele e eu. Sem arco. Só andar. | k, mantida |

### Rosa, do Outro Moleiro
`vila.rosa` · 44 anos · costura remendos · taverna · à primeira vista: "a mulher de xale cinza, na taverna"

- **Voz:** costura enquanto acusa [R].
- **Quer:** ter certeza.
- **Esconde:** chamou "João" na rua, e o Gaspar virou [R].
- **História:** João e Gaspar entraram juntos na névoa; voltou um; ela não tem certeza de qual [R]. O Gaspar coça a orelha esquerda, e era o João que coçava [R].
- **Laços:** João da Mó, marido; Gaspar, cunhado; Berta [R].
- **Na história:** quest "Qual dos dois voltou" [S].
- **Apresentação** `voz:vila.rosa.apresentacao`: "Remendo, dez cobres. [pausa] Verdade, não faço."
- **Notas de voz:** mulher de 44 anos, voz seca e cortante, sem levantar o tom; mágoa de anos.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.rosa.chegada | chegada | Remendo, dez cobres. Verdade, não faço. | t, mantida |
| vila.rosa.dia.1 | dia | Cemitério do bosque? Enterramos quem tentou sair. Alguns não ficaram enterrados. | d, mantida |
| vila.rosa.dia.2 | dia | Gaspar coça a orelha esquerda. O João que coçava. | d, mantida |
| vila.rosa.dia.3 | dia | Dizem que em Derradeira recebem todo mundo que volta. Até os que voltaram errado. Até os repetidos. | d, reescrita: "ponto miúdo segura mais que reza" era enfeite; esta leva a Derradeira [S] |
| vila.rosa.noite | noite | Ele passa na rua de noite. Para na minha porta. Nunca bate. | u, mantida |
| vila.rosa.frio | frio | Agulha fria, dedo furado, pano certo. | w, mantida |
| vila.rosa.segredo | segredo | Chamei "João" na rua. O Gaspar virou. | g, mantida |
| vila.rosa.arco.1 | arco | Fui ao moinho. Ele escreveu um nome na farinha e soprou. | k, mantida |
| vila.rosa.arco.2 | arco | Era o João. Ou bastante dele. Vou remendar o que der. | k, mantida |

### Simão Duas-Cunhas, o Sócio
`vila.simao` · 37 anos · lenhador · taverna · à primeira vista: "o homem que ocupa duas cadeiras"

- **Voz:** enorme e tímido [R]; pede licença o tempo todo.
- **Quer:** sentar ao lado da Aldonça.
- **Esconde:** a árvore que ele segurou disse obrigado, com voz de velha [R].
- **História:** segurou uma árvore caindo até os outros saírem, e o ombro nunca desceu [R]. Sócio do Rui, um de cada lado da árvore [R]. Aprendeu o ofício com o Celestino, antes de a estrada sumir [R].
- **Laços:** Rui; Aldonça [R]; Celestino, de Salmoura [R].
- **Na história:** o elo com Salmoura pelo Celestino; nenhuma quest própria.
- **Apresentação** `voz:vila.simao.apresentacao`: "Licença. [pausa] Desculpa. Licença."
- **Notas de voz:** homem de 37 anos, voz muito grave e muito baixa, envergonhada; fala olhando para o chão.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.simao.chegada | chegada | Licença. Desculpa. Licença. | t, mantida |
| vila.simao.dia.1 | dia | Sem luz na floresta, você é comida. Com luz, é visita. | d, mantida |
| vila.simao.dia.2 | dia | O Rui conta as árvores. Eu só peço desculpa a elas. | d, mantida |
| vila.simao.dia.3 | dia | A Aldonça canta bem, não canta? Digo. A cerveja. | d, mantida |
| vila.simao.dia.4 | dia | O Celestino, de Salmoura, mede com prumo. Eu media com a mão. Por isso ele foi para lá. | d, nova: cruza com Salmoura [R] |
| vila.simao.noite | noite | Fico até ela fechar as tinas. Por segurança. | u, mantida |
| vila.simao.frio | frio | Meu ombro chove antes. | w, mantida |
| vila.simao.segredo | segredo | A árvore que eu segurei falou obrigada. Com voz de velha. | g, mantida |
| vila.simao.arco.1 | arco | Fiz um banco pra dois. Ela sentou sozinha, sem querer. | k, mantida |
| vila.simao.arco.2 | arco | Sentou comigo. Cantou a música que não cantava. Não respirei. | k, mantida |

### Brás, o Devolvido
`vila.bras` · 31 anos · nenhum ofício desde que voltou · alpendre da capela · à primeira vista: "o homem que olha através de você"

- **Voz:** repete frases que você vai dizer [R]. Fala devagar e claro; o estranho está no que ele sabe, não no jeito.
- **Quer:** lembrar o nome da mãe por mais de uma manhã.
- **Esconde:** perguntaram a ele quem queria que viesse no lugar dele, e ele disse; não diz quem [R].
- **História:** sumiu na névoa três anos e voltou com a barba do mesmo tamanho [R]. O padre dá onde dormir; a Quitéria benze todo dia sem dizer por quê [R].
- **Laços:** Padre Anselmo; Quitéria [R].
- **Na história:** sai do alpendre pela primeira vez quando a porta de Derradeira fecha [S].
- **Apresentação** `voz:vila.bras.apresentacao`: "Você ia perguntar quem eu sou. [pausa] Eu também queria saber."
- **Notas de voz:** homem de 31 anos, voz neutra e lenta, sem emoção aparente; olhar distante na voz, nunca sussurro de fantasma.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.bras.chegada | chegada | "Quem é você?" Você ia dizer isso. | t, mantida |
| vila.bras.dia.1 | dia | Lá dentro é sempre a mesma tarde. | d, mantida |
| vila.bras.dia.2 | dia | Eu não voltei. Eu fui devolvido. Tem diferença. | d, mantida |
| vila.bras.dia.3 | dia | Lá dentro tem uma coisa que conta. Ela contou você e parou no meio. | d, reescrita: "ela conhece o seu nome, acha bonito" era delírio; esta aponta para o dragão que não conta o afogado [M] |
| vila.bras.noite | noite | De noite eu ouço a mesma tarde de lá. Não dorme perto de mim. | u, reescrita: "Agora. Escuta. Agora não." era delírio |
| vila.bras.frio | frio | Frio? Isto é só o tempo. O frio é outro. | w, mantida |
| vila.bras.segredo | segredo | Perguntaram quem eu queria que viesse no meu lugar. Eu disse. Não vou dizer quem. | g, mantida |
| vila.bras.arco.1 | arco | Lembrei o nome da minha mãe. Durou a manhã toda. | k, mantida |
| vila.bras.arco.2 | arco | Chorei hoje. De tristeza comum. O padre disse que é ótimo sinal. | k, mantida |

### Mateus Vau, o Guarda do Sul
`vila.mateus` · 27 anos · guarda do portão sul · guarita sul · à primeira vista: "o guarda do portão sul"

- **Voz:** conta os sinos em voz alta [R].
- **Quer:** que a Zulmira fique.
- **Esconde:** no cerco, deixou passar alguém que achou que era criança [R].
- **História:** nasceu na guarita, numa noite de cerco, e nunca dormiu fora dela [R]. Escreveu uma carta para a Zulmira, que é quem entrega as cartas [R].
- **Laços:** Rodrigo; Zulmira [R].
- **Na história:** não segura o Cosme no fim do Ato I [S]; a carta sem destinatário [R + S].
- **Apresentação** `voz:vila.mateus.apresentacao`: "Estranho não sai sem sino, sem luz e sem juízo. [pausa] Dos três, o juízo é o que falta."
- **Notas de voz:** homem de 27 anos, voz jovem e séria, que tenta soar mais velha do que é.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.mateus.chegada | chegada | Estranho não sai sem sino, sem luz e sem juízo. | t, mantida |
| vila.mateus.dia.1 | dia | Sul é campo e rio. Campo tem lobo, rio tem o Rei. Escolhe. | d, mantida |
| vila.mateus.dia.2 | dia | Se a Zulmira passar, me avisa. Pelo registro. Só pelo registro. | d, mantida |
| vila.mateus.dia.3 | dia | Volta antes de escurecer, ouviu? | d, mantida |
| vila.mateus.noite | noite | Daqui não passa vela nem gente. | u, mantida |
| vila.mateus.frio | frio | O rio fumega de manhã. Bonito. Não chega perto. | w, mantida |
| vila.mateus.segredo | segredo | Deixei um passar, no cerco. Era criança. Acho que era criança. | g, mantida |
| vila.mateus.arco.1 | arco | Escrevi uma carta pra Zulmira. Ela que entrega as cartas. Entende o problema? | k, mantida |
| vila.mateus.arco.2 | arco | Ela leu na minha frente. Guardou no bolso de dentro. | k, mantida |

### Irmão Calisto, o Peregrino
`vila.calisto` · 47 anos · peregrino · a estrada · à primeira vista: "o homem descalço na estrada"

- **Voz:** agradece por tudo, até pela pedra no pé [R].
- **Quer:** descer à igreja que está debaixo da nossa.
- **Esconde:** a igreja que procura foi enterrada de propósito, com a missa no meio [R].
- **História:** caminha até uma igreja que, pelo mapa dele de 1180, fica debaixo da nossa [R]. Estudou com o Padre Anselmo, e um dos dois mentiu [R].
- **Laços:** Padre Anselmo; Abel [R].
- **Na história:** o mapa aponta para a câmara sob o poço [M].
- **Apresentação** `voz:vila.calisto.apresentacao`: "Bendita a pedra, bendito o pé. [pausa] Maldita a pressa."
- **Notas de voz:** homem de 47 anos, voz cantada de reza, gentil e firme; fala como quem conta passos.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.calisto.chegada | chegada | Bendita a pedra, bendito o pé. Maldita a pressa. | t, mantida |
| vila.calisto.dia.1 | dia | Meu mapa é de 1180. As igrejas eram mais fundas. | d, mantida |
| vila.calisto.dia.2 | dia | Dou a bênção por pão. Ou por nada, se não houver pão. | d, mantida |
| vila.calisto.dia.3 | dia | O Anselmo jura que a capela termina no porão. Ele estudou comigo. Sabe que não termina. | d, reescrita: "o Anselmo engordou" era piada; esta aponta para a mentira entre os dois [R] |
| vila.calisto.noite | noite | Rezo alto, para eles saberem onde não vir. | u, mantida |
| vila.calisto.frio | frio | Pé descalço aprende. Devagar, mas aprende. | w, mantida |
| vila.calisto.segredo | segredo | A igreja que eu procuro foi enterrada de propósito. Com a missa no meio. | g, mantida |
| vila.calisto.arco.1 | arco | Pedi ao Anselmo para descer. Ele rezou e disse não. Nessa ordem. | k, mantida |
| vila.calisto.arco.2 | arco | Ajoelhei em cima, onde ela está. Cantaram comigo. De baixo. | k, mantida |

### Zulmira, Passo-Largo
`vila.zulmira` · 26 anos · mensageira · nenhuma casa, por gosto · à primeira vista: "a mulher que nunca para de andar"

- **Voz:** fala no ritmo do passo [R].
- **Quer:** continuar andando, e alguém para quem voltar.
- **Esconde:** metade das cartas que leva é para gente morta, e alguém assina por eles [R].
- **História:** a única que sai e volta, porque nunca olha se está saindo [R]. Dorme em árvore, nunca na mesma [R].
- **Laços:** Mateus; Abel [R]; Otávio, que levou carta dela sem molhar [R].
- **Na história:** pode contar a regra da névoa no Ato I [M]; quest "As cartas da Zulmira" [S].
- **Apresentação** `voz:vila.zulmira.apresentacao`: "Anda comigo [pausa] ou fala depressa."
- **Notas de voz:** mulher de 26 anos, voz ágil e um pouco ofegante, sempre em movimento; gravar com passos ao fundo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.zulmira.chegada | chegada | Anda comigo ou fala depressa. | t, mantida |
| vila.zulmira.dia.1 | dia | Carta de lá chega molhada. Não chove lá. | d, mantida |
| vila.zulmira.dia.2 | dia | Segredo? Não olho se estou saindo. A névoa só devolve quem olha. Ou é o que eu digo. | d, reescrita: a fala atual sobre contar passos repetia a Nina; esta é a versão dela da regra [R + M] |
| vila.zulmira.dia.3 | dia | O Mateus perguntou de mim? Pelo registro, imagino. | d, mantida |
| vila.zulmira.noite | noite | De noite eu durmo em árvore. Nunca na mesma. | u, mantida |
| vila.zulmira.frio | frio | Barro segura. Corre na grama. | w, mantida |
| vila.zulmira.segredo | segredo | Metade das cartas que eu levo é para gente que já morreu. Alguém assina por eles. | g, mantida |
| vila.zulmira.arco.1 | arco | Tem uma carta sem destino no meu bolso. É a letra do Mateus. | k, mantida |
| vila.zulmira.arco.2 | arco | Li. Ele escreve mal e diz bem. Fico até domingo. | k, mantida |

### Davi, o Fugido
`vila.davi` · 22 anos · fugitivo · mata a sudoeste · à primeira vista: "o rapaz escondido atrás das pedras"

- **Voz:** ouve passos que não existem, e às vezes existem [R]. Fala baixo e rápido, com medo real.
- **Quer:** entender por que o livro diz que ele saiu e não voltou.
- **Esconde:** o nome do afogado também está no livro [M].
- **História:** roubou o livro de registro do portão; nele, o próprio nome saía e não voltava [R]. Deve à Catarina e é procurado pelo Rodrigo [R].
- **Laços:** Catarina; Rodrigo [R].
- **Na história:** o livro do portão, Ato I [M].
- **Apresentação** `voz:vila.davi.apresentacao`: "Não grita. [pausa] Por favor. Não grita."
- **Notas de voz:** rapaz de 22 anos, voz baixa, apressada e trêmula; respiração curta.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.davi.chegada | chegada | Não grita. Por favor. Não grita. | t, mantida |
| vila.davi.dia.1 | dia | Se perguntarem, você viu um cervo. | d, mantida |
| vila.davi.dia.2 | dia | Tem comida? Eu pago. Um dia. | d, mantida |
| vila.davi.dia.3 | dia | O livro diz que eu morri em outubro. Então quem é que está com fome? | d, mantida |
| vila.davi.noite | noite | De noite eles andam em fila. Eu conto e não respiro. | u, mantida |
| vila.davi.frio | frio | Fogo, não posso. Vão ver. Fala perto, aquece. | w, mantida |
| vila.davi.segredo | segredo | Seu nome está no livro. Saída, sim. Volta, não. E a data é de antes de eu nascer. | g, reescrita: a atual dava data do ano que vem; a main aprovada diz saída de anos atrás [M] |
| vila.davi.arco.1 | arco | Vou devolver o livro. Quando eu souber ler a última página. | k, mantida |
| vila.davi.arco.2 | arco | A última página era em branco. Escrevi "voltou". E voltei. | k, mantida |

### Catarina Dente-de-Ouro, a Chefe
`vila.catarina` · 38 anos · chefe dos ladrões · ruínas a nordeste · à primeira vista: "a mulher sentada na melhor pedra"

- **Voz:** educada como faca limpa [R].
- **Quer:** uma escola com janelas.
- **Esconde:** o ouro do dente é do Capitão Heitor, que ele mesmo deu, depois de sumir [R].
- **História:** era professora na vila velha e ensina os dela a ler com bilhetes de resgate [R]. Lutou do mesmo lado do Vasco uma vez [R].
- **Laços:** Vasco; Duarte; Nico; Baltasar; Davi [R].
- **Na história:** o dente de ouro é peça da quest "A chave gasta por fora" [R + S]; quest "O cardápio do bispo" [S].
- **Apresentação** `voz:vila.catarina.apresentacao`: "Chegou andando e com as mãos à vista. [pausa] Boa educação é rara."
- **Notas de voz:** mulher de 38 anos, voz polida de professora, baixa e precisa; um brilho de ameaça no fim das frases.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.catarina.chegada | chegada | Chegou andando e com as mãos à vista. Boa educação é rara. | t, mantida |
| vila.catarina.dia.1 | dia | Não roubamos a vila. A vila perde coisas. | d, mantida |
| vila.catarina.dia.2 | dia | Todos aqui sabem ler. Pergunte na sua praça quantos. | d, mantida |
| vila.catarina.dia.3 | dia | O Vasco ainda conta as saídas? Conte que há uma nova. | d, mantida |
| vila.catarina.noite | noite | De noite trabalhamos. Você está no nosso escritório. | u, mantida |
| vila.catarina.frio | frio | Frio faz gente honesta roubar lenha. Nós vendemos. | w, mantida |
| vila.catarina.segredo | segredo | O ouro do dente é do Capitão Heitor. Ele mesmo me deu. Depois de sumir. | g, mantida |
| vila.catarina.arco.1 | arco | Estou cansada de ruína. Uma escola tem janelas. | k, mantida |
| vila.catarina.arco.2 | arco | O padre me ofereceu a sacristia, às terças. Aceitei. Se rir, eu corto você. | k, mantida, com a pontuação acertada |

### Nico Coruja, o Vigia
`vila.nico` · 18 anos · vigia dos ladrões · ruínas a nordeste · à primeira vista: "o rapaz magro em cima do muro"

- **Voz:** assobia em código e esquece o código [R]. Fala rápido, com orgulho de vigia.
- **Quer:** conhecer quem responde aos assobios.
- **Esconde:** abriu o portão norte uma vez, só para ver se abria [R].
- **História:** assobia de noite para a vila, e alguém responde; ele acha que é a névoa [R]. É o Cosme [R]. A Catarina o ensinou a ler [R].
- **Laços:** Catarina; Cosme [R].
- **Na história:** o portão norte que ele abriu é uma pista falsa na quest do Heitor [N].
- **Apresentação** `voz:vila.nico.apresentacao`: "Alto! Quem… [pausa] Ah. Já passou."
- **Notas de voz:** rapaz de 18 anos, voz fina e rápida, que se corrige no meio da frase.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.nico.chegada | chegada | Alto! Quem... ah. Já passou. Droga. | t, mantida |
| vila.nico.dia.1 | dia | Vi você da curva. E da outra curva. Você anda em curva. | d, mantida |
| vila.nico.dia.2 | dia | Assobio e respondem. Três curtos. Não sei o que significa. | d, mantida |
| vila.nico.dia.3 | dia | Daqui de cima eu vejo o portão norte. Tem noite que ele fecha sozinho. Por fora. | d, reescrita: "dormi não, descansei os olhos" era piada; esta cruza com a quest do Heitor [S] |
| vila.nico.noite | noite | Não olha pra cima. Eu estou vendo daqui. | u, reescrita: enxugada |
| vila.nico.frio | frio | Com frio o Baltasar põe osso na sopa. É assim que se sabe o inverno aqui. | w, reescrita: "trocava a lua por uma sopa" era enfeite |
| vila.nico.segredo | segredo | Eu abri o portão norte uma vez. Só pra ver se abria. | g, mantida |
| vila.nico.arco.1 | arco | Responderam com nome hoje. "Cosme", em assobio. Dá pra fazer nome. | k, mantida |
| vila.nico.arco.2 | arco | Vamos nos encontrar na curva. De dia. Levo a Coruja. É um gato. | k, mantida |

### Baltasar Panela, o Cozinheiro
`vila.baltasar` · 53 anos · cozinheiro dos ladrões · ruínas a nordeste · à primeira vista: "o homem gordo que mexe um caldeirão"

- **Voz:** chora cortando cebola e diz que é a cebola [R].
- **Quer:** cozinhar para gente viva, de novo, com o Bento.
- **Esconde:** o banquete do bispo tinha cem lugares; ele serviu todos, e só ele tinha sombra [R].
- **História:** cozinhava para o bispo e fugiu na noite em que pediram um prato para muitos que já não comiam [R]. O Bento foi aprendiz dele [R]. Já comeu da panela da Domitila e ainda fala disso [R].
- **Laços:** Bento; Catarina [R]; Domitila, de Salmoura [R].
- **Na história:** quest "O cardápio do bispo" [S].
- **Apresentação** `voz:vila.baltasar.apresentacao`: "Prova. [pausa] Depois me diz o que falta. Sempre falta uma coisa."
- **Notas de voz:** homem de 53 anos, voz redonda e afetuosa, um pouco fanha; voz de quem prova a comida enquanto fala.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.baltasar.chegada | chegada | Prova isto. Depois me diz o que falta. Sempre falta uma coisa. | t, reescrita: "se morrer, era o cogumelo" era piada |
| vila.baltasar.dia.1 | dia | Segredo da sopa é osso. Segredo do osso, não pergunta. | d, mantida |
| vila.baltasar.dia.2 | dia | O Bento ainda assa um a mais? Que saudade do pão de ontem. | d, mantida |
| vila.baltasar.dia.3 | dia | Na cozinha do bispo tinha uma porta que dava na nave. Ninguém usava. Eu usei uma vez, para fugir. | d, reescrita: "todo crime começa por falta de sal" era frase de efeito; esta abre a entrada pela cozinha [S] |
| vila.baltasar.noite | noite | Fogo baixo. Panela tampada. Boca também. | u, mantida |
| vila.baltasar.frio | frio | Caldo gordo. Come de pé, é mais rápido. | w, mantida |
| vila.baltasar.segredo | segredo | O banquete do bispo tinha cem lugares. Servi todos. Só eu tinha sombra. | g, mantida |
| vila.baltasar.arco.1 | arco | Escrevi a receita do pão do Bento. Ficou faltando uma coisa. Não sei qual. | k, mantida |
| vila.baltasar.arco.2 | arco | Era esperar. Mandei um pra ele. Mandou dois de volta. | k, mantida |

### Duarte, Sem-Pergunta
`vila.duarte` · 44 anos · receptador · ruínas a nordeste · à primeira vista: "o homem que olha suas mãos"

- **Voz:** começa toda frase pelo meio [R].
- **Quer:** uma loja com porta e placa.
- **Esconde:** o badalo da capela passou pela mão dele, e de manhã tinha ido embora andando [R].
- **História:** vendeu o mesmo sino três vezes ao mesmo dono [R]; era o sino do cesto do Cosme, e o dono é um credor de Aurelia [S]. Recusou comprar do Comerciante da Névoa uma vez [R].
- **Laços:** Marta; Catarina; o Comerciante [R].
- **Na história:** quest "O sino vendido três vezes" [S]; a pista do badalo no Ato I [R + M].
- **Apresentação** `voz:vila.duarte.apresentacao`: "…e não me conta de onde veio. [pausa] Sério. Não conta."
- **Notas de voz:** homem de 44 anos, voz macia e baixa, que entra no meio de uma frase; olhar de avaliador na voz.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.duarte.chegada | chegada | ...e não me conta de onde veio. Sério. Não conta. | t, mantida |
| vila.duarte.dia.1 | dia | ...porque dono é quem está segurando. | d, mantida |
| vila.duarte.dia.2 | dia | ...e a Marta manda lembranças. Ela diz que não manda. | d, mantida |
| vila.duarte.dia.3 | dia | ...oitenta por cento do preço, se você não fizer essa cara. | d, mantida |
| vila.duarte.dia.4 | dia | ...um sino pequeno, de cesto. Vendi três vezes ao mesmo homem de Aurelia. Ele pagou as três sem reclamar. Isso me incomoda. | d, nova: abre a quest [S] |
| vila.duarte.noite | noite | ...de noite é mais barato. Por razões. | u, mantida |
| vila.duarte.frio | frio | ...molhado desconta. | w, mantida |
| vila.duarte.segredo | segredo | ...o badalo da capela passou por aqui. Comprei. De manhã tinha ido embora andando. | g, mantida |
| vila.duarte.arco.1 | arco | ...pensei em loja. Com porta. Com placa. | k, mantida |
| vila.duarte.arco.2 | arco | ...pus a placa. Catarina leu em voz alta. Corrigiu a vírgula. | k, mantida |

### O Cobrador, do Pacto
`vila.cobrador` · idade desconhecida · cobra o que foi prometido · sopé da montanha · à primeira vista: "o eremita que escreve no ar"

- **Voz:** cordial; lê cláusulas de memória [R]. Nunca ameaça. Trata a dívida como coisa natural, como o tempo.
- **Quer:** que o acordo seja cumprido, por quem for.
- **Esconde:** prometeram um nome por ano; pararam de mandar; então os nomes passaram a ir sozinhos [R].
- **História:** a vila prometeu algo em troca dos sinos; ninguém lembra o quê, e ele lembra [R]. A Quitéria assinou por outra pessoa [R]; o nome é o do afogado [M]. A Ymra sabe o que ele cobra [R]. Trocou cartas com a Leocádia uma vez [R].
- **Laços:** Ymra; Quitéria; Leocádia; o Comerciante da Névoa [R].
- **Na história:** Ato III, no sopé da montanha, luta ou conversa [M].
- **Apresentação** `voz:vila.cobrador.apresentacao`: "Você não está na lista. [pausa] Interessante. Espere, deixe-me olhar de novo."
- **Notas de voz:** idade indefinida, voz educada e seca de escrivão, sem pressa, quase gentil; nunca sobe o tom. Um leve arranhar de pena no papel no fundo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.cobrador.chegada | chegada | Você não está na lista. Interessante. Espere, deixe-me olhar de novo. | t, mantida |
| vila.cobrador.dia.1 | dia | Não cobro de quem não deve. É uma conversa curta com quase ninguém. | d, mantida |
| vila.cobrador.dia.2 | dia | Cláusula quarta: o que foi gasto não se conta duas vezes. Você foi gasto. Parabéns. | d, reescrita: "o sétimo acorda" contradizia a main aprovada [M] |
| vila.cobrador.dia.3 | dia | Atraso não é recusa. Eu espero bem. | d, mantida |
| vila.cobrador.noite | noite | A esta hora eu não estou aqui. Volte e eu estarei. | u, mantida |
| vila.cobrador.frio | frio | Inverno é juro. | w, mantida |
| vila.cobrador.segredo | segredo | Prometeram um nome por ano. Pararam de mandar. Então os nomes passaram a ir sozinhos. | g, mantida |
| vila.cobrador.arco.1 | arco | Quitéria pediu prazo. Dou prazo. Gosto dela. Não conte. | k, mantida |
| vila.cobrador.arco.2 | arco | Rasguei uma folha. Uma. Ninguém vai sentir falta de uma dívida. | k, mantida |

### O Comerciante da Névoa
`vila.nevoa` · sem nome que se saiba · comerciante · nenhuma casa · à primeira vista: "o homem que chegou com a névoa"

- **Voz:** sabe o preço antes da pergunta [R].
- **Quer:** vender o que sai do monte, uma peça de cada vez.
- **Esconde:** o afogado já comprou com ele e pagou com a lembrança de ter comprado [R].
- **História:** monta a banca onde a névoa abre e nunca foi visto chegando [R]. O Duarte recusou comprar dele uma vez [R]. Cumprimenta o Cobrador de longe [R].
- **Laços:** Duarte; o Cobrador [R].
- **Na história:** aparece na névoa de três dias e vende um item do monte [S]; o dragão sente o item [S].
- **Apresentação** `voz:vila.nevoa.apresentacao`: "O preço já estava certo [pausa] antes de você chegar."
- **Notas de voz:** idade indefinida, voz suave e sem sotaque, perfeitamente calma; nenhuma respiração audível.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| vila.nevoa.chegada | chegada | O preço já estava certo antes de você chegar. | t, mantida |
| vila.nevoa.dia.1 | dia | Não vendo o que você quer. Vendo o que vai querer. | d, mantida |
| vila.nevoa.dia.2 | dia | Moeda serve. Lembrança também, mas hoje só moeda. | d, mantida |
| vila.nevoa.dia.3 | dia | Amanhã eu não estive aqui. | d, mantida |
| vila.nevoa.noite | noite | É a melhor hora para comprar luz. | u, mantida |
| vila.nevoa.frio | frio | O tempo é problema de quem fica. | w, mantida |
| vila.nevoa.segredo | segredo | Você já comprou comigo. Pagou com a memória de ter comprado. | g, mantida |
| vila.nevoa.arco.1 | arco | Segunda vez. Você melhorou o aperto de mão. | k, mantida |
| vila.nevoa.arco.2 | arco | Desta vez não vai esquecer. É o brinde. | k, mantida |

## Salmoura

Doze moradores e cinco crianças, todos já no jogo [R], de `src/v8/35b-salmoura-elenco.js` e `35c-salmoura-criancas.js`. Em Salmoura todos dizem "acidente" e ninguém diz quem escolhe. As falas abaixo deixam o jogador montar a resposta: a folha da Leocádia escreve o nome, os palitos do Belmiro dão a aparência de sorte, o farol do Onofre fica apagado naquela noite, o barco do Otávio rema até o meio, e a Perpétua prega a tábua.

**Sotaque de Salmoura:** o mesmo da vila, com as vogais um pouco mais abertas e frases que terminam baixando, como quem fala perto da água.

### Belmiro Três-Cascos, o Dono dos Barcos
`salmoura.belmiro` · 58 anos · dono de nove dos catorze barcos · casa grande do ramo leste · à primeira vista: "o homem que conta barcos em voz baixa"

- **Voz:** nunca diz quantos são os barcos sem olhar para conferir [R].
- **Quer:** que junho passe sem que ninguém peça para ver a mão dele.
- **Esconde:** todo ano alguém tira o palito curto, e é ele quem segura os palitos [R]. Dá o curto a quem já está na folha da Leocádia [N].
- **História:** herdou um casco e um nome na tábua do mastro; o nome era do irmão [R]. Não puxou o irmão da água [R]. Deve à Leocádia mais do que tem [R].
- **Laços:** Leocádia, Otávio, Celestino [R].
- **Na história:** os nove barcos com risco de faca na proa [M]; quest "O décimo quinto casco" [S].
- **Apresentação** `voz:salmoura.belmiro.apresentacao`: "Catorze. [pausa] Ontem eram catorze também. Eu olho todo dia."
- **Notas de voz:** homem de 58 anos, voz pesada e contida, de dono; conta baixinho entre as frases.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.belmiro.chegada | chegada | Veio a pé? Pela água a gente vê quem chega. A pé, só ouve. | t, mantida |
| salmoura.belmiro.dia.1 | dia | Catorze cascos. Ontem eram catorze também. Eu olho todo dia. | d, mantida |
| salmoura.belmiro.dia.2 | dia | Madeira falta, ferro falta. Peixe sobra. Ninguém constrói barco de peixe. | d, mantida |
| salmoura.belmiro.dia.3 | dia | Aqui não tem dono. Tem quem empresta barco. | d, mantida |
| salmoura.belmiro.noite | noite | Quem rema de noite, rema sozinho na volta. | u, mantida |
| salmoura.belmiro.frio | frio | Lago crespo. Hoje ele está pensando. | w, mantida |
| salmoura.belmiro.segredo | segredo | Todo ano alguém tira o palito curto. Eu seguro os palitos. Nunca me pediram para mostrar a mão fechada. | g, mantida |
| salmoura.belmiro.arco.1 | arco | O irmão da tábua fui eu que empurrei. Não. Fui eu que não puxei. Na água é igual. | k, mantida |
| salmoura.belmiro.arco.2 | arco | Este ano quebrei os palitos. Estão todos do mesmo tamanho. Agora tenho medo de junho. | k, mantida |

### Leocádia Conta-Certa, a Credora
`salmoura.leocadia` · 49 anos · empresta, anota, espera · sobrado do ramo leste · à primeira vista: "a mulher do caderno de capa molhada"

- **Voz:** escreve enquanto você fala, e escreve mais do que você falou [R].
- **Quer:** que o caderno feche, um dia, sem nenhuma dívida aberta.
- **Esconde:** há uma folha do caderno que não é a letra dela, com um nome por ano; o próximo já está escrito e a tinta não seca [R]. Ocupava o sétimo selo de Aurelia e foi embora com uma cópia do livro [S].
- **História:** chegou com um caderno em branco; em doze anos a cidade inteira coube nele [R]. Perdoou a dívida da Perpétua porque o nome da filha dela estava na folha antes do acidente, e não avisou [R]. Trocou cartas com o Cobrador uma vez [R].
- **Laços:** Belmiro, Cobrador, Perpétua [R].
- **Na história:** a folha em outra letra, Ato II [M]; quests "A noite sem farol" e "O sétimo selo" [S].
- **Apresentação** `voz:salmoura.leocadia.apresentacao`: "Nome completo. [pausa] É só para o caso de você voltar devendo."
- **Notas de voz:** mulher de 49 anos, voz fria e educada, de quem já sabe a resposta; som de pena raspando papel ao fundo.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.leocadia.chegada | chegada | Nome completo. É só para o caso de você voltar devendo. | t, mantida |
| salmoura.leocadia.dia.1 | dia | Dívida boa é a que ninguém paga. Essa segura a pessoa. | d, mantida |
| salmoura.leocadia.dia.2 | dia | Aprendi a contar numa cidade em que cada contrato tem sete selos. Aqui basta um caderno. | d, reescrita: "compro o que pesa pouco e conta muito" era enfeite; esta aponta para Aurelia [S] |
| salmoura.leocadia.dia.3 | dia | Não cobro juro de viúva. Cobro do barco. | d, mantida |
| salmoura.leocadia.noite | noite | De noite eu leio o caderno. Dorme-se bem, sabendo. | u, mantida |
| salmoura.leocadia.frio | frio | Papel não gosta de chuva. Fala depressa. | w, mantida |
| salmoura.leocadia.segredo | segredo | Há uma folha do caderno que não é minha letra. Lista de nomes, um por ano. O próximo já está escrito, mas a tinta não seca. | g, mantida |
| salmoura.leocadia.arco.1 | arco | Perdoei a Perpétua porque o nome da filha dela estava na folha, antes do acidente. Eu li e não avisei. | k, mantida |
| salmoura.leocadia.arco.2 | arco | Arranquei a folha. Dei ao lago. De manhã estava seca, em cima da mesa. | k, mantida |

### Onofre Pavio, o Faroleiro
`salmoura.onofre` · 70 anos · acende e apaga o farol · o farol · à primeira vista: "o velho de sobrancelha queimada"

- **Voz:** conta nove entre uma frase e outra, e nem percebe [R].
- **Quer:** continuar conversando com a mulher pela luz.
- **Esconde:** o nome que o farol escreve é o da mulher dele, e faz trinta e um anos que ela responde, de onde não há farol [R]. Uma noite por ano não acende, e a Leocádia anota o óleo como "não devido" [S].
- **História:** acende há quarenta anos; uma noite não acendeu, e voltaram todos, menos os que eram esperados [R]. Só a Ifigênia acerta o pavio dele [R].
- **Laços:** Otávio, Ifigênia [R].
- **Na história:** quest "A noite sem farol" [S].
- **Apresentação** `voz:salmoura.onofre.apresentacao`: "A luz não é para quem chega. [pausa] É para quem foi."
- **Notas de voz:** homem de 70 anos, voz rouca de fumaça, lenta; entre as frases, um murmúrio de contagem quase inaudível.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.onofre.chegada | chegada | A luz não é para quem chega. É para quem foi. | t, mantida |
| salmoura.onofre.dia.1 | dia | Quem volta de noite mira o Ombro do Rio Frio. Ele fica escuro contra as estrelas, e o farol fica embaixo dele. | d, mantida |
| salmoura.onofre.dia.2 | dia | Três acesos, um apagado, um aceso curto. É um nome, se você souber ler. | d, mantida |
| salmoura.onofre.dia.3 | dia | Azeite de peixe. Fede, mas não mente. | d, mantida |
| salmoura.onofre.dia.4 | dia | Daqui de cima se vê a capela. Ela também vê. | d, mantida |
| salmoura.onofre.noite | noite | De noite eu não converso. Conto. | u, mantida |
| salmoura.onofre.frio | frio | Com névoa eu acendo mais cedo. Eles andam mais cedo também. | w, mantida |
| salmoura.onofre.segredo | segredo | O nome que o farol escreve é de minha mulher. Faz trinta e um anos que ela responde. Do outro lado do lago não há farol nenhum. | g, mantida |
| salmoura.onofre.arco.1 | arco | Uma noite respondi errado, de propósito. A luz de lá ficou apagada uma semana. Chorei como menino. | k, mantida |
| salmoura.onofre.arco.2 | arco | Ontem ela escreveu o seu nome. O seu. Achei que devia saber. | k, mantida |

### Rosalva da Rede, a Redeira
`salmoura.rosalva` · 34 anos · faz e remenda rede · primeira casa do ramo de baixo · à primeira vista: "a mulher de dedos cortados de linha"

- **Voz:** amarra qualquer coisa que fique parada na mesa [R].
- **Quer:** uma saída da cidade, nem que seja pela rede.
- **Esconde:** achou na rede um cabelo trançado com a trança que ela faz, de uma filha que nunca nasceu [R].
- **História:** a rede dela não rebenta; uma vez trouxe uma que ninguém tinha lançado [R]. Aprendeu o nó com a Perpétua [R].
- **Laços:** Zeferino, marido; Perpétua; Severo, irmão [R]; Dico, sobrinho [R].
- **Na história:** a rede com buraco do tamanho de uma pessoa é o eco dela para "quem sai" [R].
- **Apresentação** `voz:salmoura.rosalva.apresentacao`: "Segura esta ponta. Assim. [pausa] Agora pode falar."
- **Notas de voz:** mulher de 34 anos, voz prática e um pouco áspera, mãos ocupadas na voz.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.rosalva.chegada | chegada | Segura esta ponta. Assim. Agora pode falar. | t, mantida |
| salmoura.rosalva.dia.1 | dia | Nó bom aperta quando puxam. Gente também. | d, mantida |
| salmoura.rosalva.dia.2 | dia | O Zeferino voltou com a rede cheia e calado. Prefiro vazia e contando. | d, mantida |
| salmoura.rosalva.dia.3 | dia | Lã da sua terra seca depressa. Linho daqui nunca secou. | d, mantida |
| salmoura.rosalva.noite | noite | De noite a rede fica fora da água. Regra velha. | u, mantida |
| salmoura.rosalva.frio | frio | Com chuva a linha encolhe. Ninguém pesca, todo mundo remenda. | w, mantida |
| salmoura.rosalva.segredo | segredo | Achei cabelo na rede. Trançado. Era a trança que eu mesma faço, e minha menina nunca nasceu. | g, mantida |
| salmoura.rosalva.arco.1 | arco | Desfiz a trança, fio por fio. Doeu em mim, na cabeça. | k, mantida |
| salmoura.rosalva.arco.2 | arco | Agora faço as redes com um buraco no meio. Do tamanho de uma pessoa. Para quem quiser sair. | k, mantida |

### Zeferino Linha-Funda, o Pescador
`salmoura.zeferino` · 37 anos · pescador de fundo · primeira casa do ramo de baixo · à primeira vista: "o homem sentado na beira do píer"

- **Voz:** responde olhando para a linha [R].
- **Quer:** que a linha de baixo pare de pedir.
- **Esconde:** puxou uma mão viva fechada na linha e cortou; desde então aparece uma linha sozinha no píer [R].
- **História:** pesca em cima da capela, e o peixe de lá vem com cera [R]. A cera é das sete velas do altar [N]. Primo de longe do Dinis [R].
- **Laços:** Rosalva; Dinis; Otávio [R].
- **Na história:** o peixe com cera leva o jogador à capela antes da hora [N].
- **Apresentação** `voz:salmoura.zeferino.apresentacao`: "Baixo. [pausa] Ele está escutando a linha."
- **Notas de voz:** homem de 37 anos, voz muito baixa, quase sussurro, sem tirar os olhos da água.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.zeferino.chegada | chegada | Baixo. Ele está escutando a linha. | t, mantida |
| salmoura.zeferino.dia.1 | dia | Quarenta braças e não bate no fundo. No ano passado batia. | d, mantida |
| salmoura.zeferino.dia.2 | dia | Manda lembrança ao Dinis. Diz que aqui também olham de volta. | d, mantida |
| salmoura.zeferino.dia.3 | dia | Peixe com cera na boca a gente devolve. A cera é das velas da capela. Eu conheço o cheiro. | d, reescrita: completa a fala com a origem da cera [N] |
| salmoura.zeferino.noite | noite | À noite puxam a linha de lá para cá. | u, mantida |
| salmoura.zeferino.frio | frio | Chuva boa. Apaga o barulho que vem de baixo. | w, mantida |
| salmoura.zeferino.segredo | segredo | Uma vez puxei e era uma mão. Fechada na linha, viva. Cortei. Desde então tem uma linha que aparece sozinha no píer. | g, mantida |
| salmoura.zeferino.arco.1 | arco | Amarrei um pão nessa linha. Puxaram devagar. Com educação. | k, mantida |
| salmoura.zeferino.arco.2 | arco | Hoje veio um papel: "frio". Só isso. Mandei um cobertor. Não conta à Rosalva. | k, mantida |

### Severo Fumaça, o Defumador
`salmoura.severo` · 45 anos · defuma peixe · casa de fumo do ramo de baixo · à primeira vista: "o homem que cheira a lenha molhada"

- **Voz:** cheira a moeda antes de guardar [R].
- **Quer:** apagar o fumeiro uma vez e não sentir culpa.
- **Esconde:** no ano sem peixe o fumeiro ficou cheio, e ninguém perguntou o que era [R].
- **História:** o fumeiro não apaga desde o avô, nem no ano sem peixe [R]. Quem atiça de noite é um dos barqueiros da fundação, devolvido [S]. Trocava peixe por pão com o Bento antes de a estrada sumir [R].
- **Laços:** Rosalva, irmã; Benedita; Bento [R]; Dico, sobrinho [R].
- **Na história:** quest "A brasa que não apaga" [S].
- **Apresentação** `voz:salmoura.severo.apresentacao`: "Prova. [pausa] Se gostar, custa. Se não gostar, custou."
- **Notas de voz:** homem de 45 anos, voz defumada e grave, negociante, sem simpatia.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.severo.chegada | chegada | Prova. Se gostar, custa. Se não gostar, custou. | t, mantida |
| salmoura.severo.dia.1 | dia | Peixe fresco dura um dia. Peixe meu dura uma estrada. | d, mantida |
| salmoura.severo.dia.2 | dia | Traz lenha de cima que eu pago bem. Aqui até tábua velha é de alguém. | d, mantida |
| salmoura.severo.dia.3 | dia | Tem um padeiro na vila, o Bento? Ainda assa um a mais? | d, mantida |
| salmoura.severo.noite | noite | Fumeiro não dorme. Eu cochilo em pé. | u, mantida |
| salmoura.severo.frio | frio | Fumaça baixa é chuva de três dias. | w, mantida |
| salmoura.severo.segredo | segredo | No ano sem peixe o fumeiro ficou cheio. Pendurei. Ninguém perguntou o que era, e todos comeram. | g, mantida |
| salmoura.severo.arco.1 | arco | Faz vinte anos que não como carne do meu próprio gancho. | k, mantida |
| salmoura.severo.arco.2 | arco | Apaguei o fogo ontem. Uma hora. O mundo não acabou. Acendi de novo, com lenha sua. | k, mantida |

### Benedita Sal-Grosso, a Salineira
`salmoura.benedita` · 52 anos · raspa e vende sal · casa do sal · à primeira vista: "a mulher de mãos brancas"

- **Voz:** faz um risco de sal entre ela e quem não conhece [R].
- **Quer:** que a parede da capela pare de dar sal.
- **Esconde:** o sal vem das paredes da capela, por dentro; é de choro [R].
- **História:** raspa o sal das tábuas da capela, o único que não derrete na névoa [R]. Manda sal benzido para a Quitéria quando há quem leve [R].
- **Laços:** Severo; Quitéria; Domitila, prima [R].
- **Na história:** o sal na soleira da Domitila depois da quest da tigela [S]; troca óleo para o farol [S].
- **Apresentação** `voz:salmoura.benedita.apresentacao`: "Passa por cima do risco, não por dentro. [pausa] Isso. Então é gente."
- **Notas de voz:** mulher de 52 anos, voz desconfiada e firme, que relaxa um pouco depois da última frase.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.benedita.chegada | chegada | Passa por cima do risco, não por dentro. Isso. Então é gente. | t, mantida |
| salmoura.benedita.dia.1 | dia | O sal da gente seca com o vento que desce do Espeto do Sal. Quando o Espeto some na nuvem, o sal fica mole. | d, mantida |
| salmoura.benedita.dia.2 | dia | Sal de lago não existe, dizem. Então o que é isto? | d, mantida |
| salmoura.benedita.dia.3 | dia | A benzedeira de vocês ainda está viva? Então o sal serve. | d, mantida |
| salmoura.benedita.dia.4 | dia | Um punhado na soleira. Dois, se já bateram. | d, mantida |
| salmoura.benedita.noite | noite | Meu risco está feito. Fala de lá. | u, mantida |
| salmoura.benedita.frio | frio | Umidade come o risco. Refaço de hora em hora. | w, mantida |
| salmoura.benedita.segredo | segredo | O sal vem das paredes da capela, por dentro. Não é do lago. É de choro. Choro demais, muito tempo. | g, mantida |
| salmoura.benedita.arco.1 | arco | Esta semana a parede não deu sal. Pela primeira vez. Fiquei feliz e depois fiquei com medo. | k, mantida |
| salmoura.benedita.arco.2 | arco | Voltou a dar. Pouco, e doce. Não sei o que é pior. | k, mantida |

### Celestino Torto, o Carpinteiro
`salmoura.celestino` · 41 anos · remenda casco, estaca e cabo · casa torta do ramo oeste · à primeira vista: "o homem de ombro caído"

- **Voz:** bate em toda tábua antes de pisar [R].
- **Quer:** terminar o décimo quinto casco.
- **Esconde:** debaixo da praça há uma estaca com degraus para baixo, e no oitavo degrau outro martelo bate no compasso do dele [R].
- **História:** fez a própria casa no prumo, e a cidade entortou em volta [R]. Aprendeu o ofício com o Simão, na vila [R]. Irmão da Ifigênia [R].
- **Laços:** Belmiro; Simão; Ifigênia; Ivo, sobrinho [R].
- **Na história:** quest "O décimo quinto casco" [S]. O casco do estaleiro é o do barco em que o pai do Lino saiu e não voltou [R + S].
- **Apresentação** `voz:salmoura.celestino.apresentacao`: (duas batidas de nó de dedo em madeira) "Essa tábua não. A outra. [pausa] Pronto, pode vir."
- **Notas de voz:** homem de 41 anos, voz calma e metódica, de artesão; as batidas na madeira entram antes da fala.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.celestino.chegada | chegada | Essa tábua não. A outra. Pronto, pode vir. | t, mantida |
| salmoura.celestino.dia.1 | dia | Estaca boa dura vinte anos. Aqui dura até esquecerem dela. | d, mantida |
| salmoura.celestino.dia.2 | dia | Ferro! Um punhado de prego vale um peixe do tamanho do meu braço. | d, mantida |
| salmoura.celestino.dia.3 | dia | O casco do estaleiro é o décimo quinto. Já foi barco. O Ivo me traz os pregos dele, um por um, do fundo. | d, reescrita: "o Simão ainda mede com a mão?" passa para o Simão; esta abre a quest [S] |
| salmoura.celestino.noite | noite | De noite as estacas cantam. Uma desafina. Amanhã eu acho. | u, mantida |
| salmoura.celestino.frio | frio | Madeira molhada promete tudo e não segura nada. | w, mantida |
| salmoura.celestino.segredo | segredo | Troquei uma estaca debaixo da praça. A velha tinha degraus. Degraus, do lado de baixo. | g, mantida |
| salmoura.celestino.arco.1 | arco | Desci. Sete degraus. No oitavo havia outro martelo batendo, no mesmo compasso que o meu. | k, mantida |
| salmoura.celestino.arco.2 | arco | Preguei por cima. Com os seus pregos, se quer saber. Bateram uma vez, de agradecimento. | k, mantida |

### Ifigênia das Velas, a Veleira
`salmoura.ifigenia` · 29 anos · faz vela de sebo e pavio de farol · casa das velas, ramo oeste · à primeira vista: "a mulher com cera nas mangas"

- **Voz:** apaga a vela com os dedos quando mente [R].
- **Quer:** não ser a próxima.
- **Esconde:** a vela sem nome deste ano já está gasta pela metade e ela nunca a acendeu [R]; de manhã apareceu o nome dela por dentro da cera [R].
- **História:** faz uma vela por acidente, acende as do ano e deixa uma sem nome [R]. Faz o pavio do farol [R]. Mandou velas à Dália por um barqueiro [R].
- **Laços:** Celestino, irmão; Onofre; Dália [R]; Ivo, sobrinho [R].
- **Na história:** é a candidata mais provável ao acidente do ano se o acordo continuar [S]; o pavio para a quest do farol [S].
- **Apresentação** `voz:salmoura.ifigenia.apresentacao`: "Cuidado com o pavio. [pausa] Está secando, não está à venda."
- **Notas de voz:** mulher de 29 anos, voz delicada e atenta, com medo contido; estala os dedos de leve quando mente.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.ifigenia.chegada | chegada | Cuidado com o pavio. Está secando, não está à venda. | t, mantida |
| salmoura.ifigenia.dia.1 | dia | Sebo de peixe fede e dura. Como parente. | d, mantida |
| salmoura.ifigenia.dia.2 | dia | Há uma menina na vila que acende velas, não há? Ela segura o fósforo do lado certo? | d, mantida |
| salmoura.ifigenia.dia.3 | dia | A capela acende sozinha, às vezes. Com vela minha. Eu conheço o meu pavio. | d, mantida |
| salmoura.ifigenia.noite | noite | Uma vela na janela. Só uma. Duas é convite. | u, mantida |
| salmoura.ifigenia.frio | frio | Vento leste. Apaga tudo menos a da capela. | w, mantida |
| salmoura.ifigenia.segredo | segredo | A vela sem nome deste ano já está gasta pela metade. Eu nunca a acendi. | g, mantida |
| salmoura.ifigenia.arco.1 | arco | Fiquei sentada com ela a noite inteira. De manhã tinha meu nome, escrito por dentro da cera. | k, mantida |
| salmoura.ifigenia.arco.2 | arco | Derreti e fiz sete pequenas. Não dá para escrever um nome em sete pedaços. Dá? | k, mantida |

### Otávio Remo-Curto, o Barqueiro
`salmoura.otavio` · 27 anos · faz a travessia do canal velho · um barco, por ora · à primeira vista: "o rapaz que cochila num barco amarrado"

- **Voz:** rema parado quando está nervoso [R].
- **Quer:** não remar mais ninguém até o meio do lago.
- **Esconde:** foi ele quem remou o afogado até o meio do lago. Pagaram adiantado [N, a partir de R].
- **História:** é o único que conhece o canal por baixo da névoa e diz que não aprendeu, lembrou [R]. O barco é do Belmiro; o braço é dele [R]. Levou carta da Zulmira sem molhar [R].
- **Laços:** Belmiro, Onofre, Zulmira [R]; Domitila, que guarda prato para ele [R].
- **Na história:** o barco até a lagoa [R]; recebe o décimo quinto casco [S].
- **Apresentação** `voz:salmoura.otavio.apresentacao`: "O canal velho sai no rio de Aldermere. A sua lagoa é outra água. [pausa] Já sabia, não sabia?"
- **Notas de voz:** rapaz de 27 anos, voz jovem e cansada, um pouco culpada; desvia o olhar na voz.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.otavio.chegada | chegada | O canal velho sai no rio de Aldermere. A sua lagoa é outra água. Já sabia, não sabia? | t, mantida |
| salmoura.otavio.dia.1 | dia | Na ida eu falo. Na volta eu remo. Não troca a ordem. | d, mantida |
| salmoura.otavio.dia.2 | dia | Com névoa não vou. A água fica comprida. | d, mantida |
| salmoura.otavio.dia.3 | dia | Já levei gente daquele píer até o meio do lago. Você é o primeiro que volta para pedir carona. | d, reescrita: "já trouxe seis" ficava ambíguo com a regra da névoa [M] |
| salmoura.otavio.noite | noite | Noite limpa, ainda vou. Você não olha para a água. | u, mantida |
| salmoura.otavio.frio | frio | Tempestade não. Nem por prata. | w, mantida |
| salmoura.otavio.segredo | segredo | Fui eu que remei você até o meio do lago. Pagaram adiantado. Não olhei o seu rosto. Agora olho todo dia. | g, reescrita: a atual dizia que ele deitou o herói no píer, o que contradiz a abertura e o lume do Seu Tomé [R + M] |
| salmoura.otavio.arco.1 | arco | Ainda tem um botão da sua camisa no fundo do barco. Guardei. Não sei para quê. | k, reescrita: "do outro você" era delírio |
| salmoura.otavio.arco.2 | arco | Não aceito mais carga de noite. Quem quiser afundar alguém, que reme. | k, reescrita: troca "deitar alguém num píer" por afundar, coerente com a main [M] |

### Perpétua, a do Mastro
`salmoura.perpetua` · 55 anos · prega os nomes no mastro · ramo de baixo, última casa · à primeira vista: "a mulher que lê as tábuas"

- **Voz:** diz "acidente" do jeito que outros dizem "amém" [R].
- **Quer:** que o lago pergunte, desta vez.
- **Esconde:** a filha não caiu; foi andando pela tábua que afunda, de vestido limpo, e a cidade inteira virou de costas junto [R].
- **História:** prega uma tábua por ano; a da filha, pregou sem tremer [R]. Quarenta e seis tábuas [R]. A mais nova está em branco, já pregada [R]. Ensina as letras à Marisa pelas tábuas [R].
- **Laços:** Leocádia, Belmiro, Rosalva, Marisa [R].
- **Na história:** a filha está na primeira do acordo [M]; quest "A tigela pequena" [S]; compra dois pregos no fim de cada ano [S].
- **Apresentação** `voz:salmoura.perpetua.apresentacao`: "Foi acidente. [pausa] Todos foram. Pode ler."
- **Notas de voz:** mulher de 55 anos, voz plana e firme, sem lágrima; diz "acidente" com peso de reza.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.perpetua.chegada | chegada | Foi acidente. Todos foram. Pode ler. | t, mantida |
| salmoura.perpetua.dia.1 | dia | Quarenta e seis tábuas. Uma por ano. Que cidade azarada, não é? | d, mantida |
| salmoura.perpetua.dia.2 | dia | A mais nova está em branco. Já preguei, para não demorar depois. | d, mantida |
| salmoura.perpetua.dia.3 | dia | Martelo, prego e nome. O resto é conversa de margem. | d, mantida |
| salmoura.perpetua.noite | noite | De noite elas batem umas nas outras. Conversam. | u, mantida |
| salmoura.perpetua.frio | frio | Chuva lava a letra. Eu repinto. A letra volta igual. | w, mantida |
| salmoura.perpetua.segredo | segredo | Minha filha não caiu. Ela foi andando, pela tábua que afunda, de vestido limpo. E a cidade inteira virou de costas, junto, como quem ensaiou. | g, mantida |
| salmoura.perpetua.arco.1 | arco | Fui até a porta da capela. Ela veio até a porta, do lado de dentro. Cresceu. | k, mantida |
| salmoura.perpetua.arco.2 | arco | Tirei a tábua em branco. Que o lago pergunte, desta vez. Nós já respondemos demais. | k, mantida |

### Domitila do Caldo, a do Fogo
`salmoura.domitila` · 44 anos · cozinha para quem está molhado · ramo leste, casa do meio · à primeira vista: "a mulher gorda junto ao fogo da praça"

- **Voz:** serve antes de perguntar [R].
- **Quer:** que ninguém volte molhado sem ter o que comer.
- **Esconde:** o prato a mais some todo dia, lavado [R]; o bilhete que voltou dizia "obrigada", com letra de menina [R].
- **História:** o fogo da praça é dela desde a noite em que nove voltaram e havia sopa para dez [R]. Já comeu da panela do Baltasar e ainda fala disso [R]. Guarda um prato para o Otávio [R].
- **Laços:** Benedita, Baltasar, Otávio [R]; Tilde, afilhada [R]; Lino, que come a raspa da panela [R].
- **Na história:** o caldo para quando o acordo de Salmoura cai [S]; quest "A tigela pequena" [S].
- **Apresentação** `voz:salmoura.domitila.apresentacao`: "Está molhado. Senta. [pausa] Depois a gente vê quem você é."
- **Notas de voz:** mulher de 44 anos, voz quente e larga, maternal sem açúcar.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.domitila.chegada | chegada | Está molhado. Senta. Depois a gente vê quem você é. | t, mantida |
| salmoura.domitila.dia.1 | dia | Sempre ponho um prato a mais. Aqui nunca se sabe o número certo. | d, mantida |
| salmoura.domitila.dia.2 | dia | Cebola não temos, batata não temos. Temos peixe e boa vontade. | d, mantida |
| salmoura.domitila.dia.3 | dia | O Otávio está atrasado. Ou eu é que estou adiantada. | d, mantida |
| salmoura.domitila.noite | noite | Fogo baixo. Fala baixo. Come. | u, mantida |
| salmoura.domitila.frio | frio | Chega mais perto. Mais. Fogo não morde, só avisa. | w, mantida |
| salmoura.domitila.segredo | segredo | O prato a mais some todo dia. Some lavado. | g, mantida |
| salmoura.domitila.arco.1 | arco | Pus um bilhete no prato: "quem é?". Voltou: "obrigada". Com letra de menina. | k, mantida |
| salmoura.domitila.arco.2 | arco | Agora ponho dois pedaços. Ela está crescendo, a Perpétua disse. | k, mantida |

### As crianças de Salmoura

Regra aprovada: criança nunca morre em quest nem em evento [S]. A Marisa já é, desde antes, uma criança que o lago levou e que continua andando nas tábuas [R]; isso é passado dela, não um acontecimento do jogo.

Todas as vozes de criança devem ser gravadas com voz infantil de verdade, nunca adulto imitando criança.

#### Lino Escama, o Contador de Barcos
`salmoura.lino` · 9 anos · conta os barcos que voltam · casa dos riscos, ramo oeste · à primeira vista: "o menino descalço na ponta do píer"

- **Voz:** fala contando nos dedos e erra de propósito para ver se você corrige [R].
- **Quer:** que o pai volte no décimo quinto barco.
- **Esconde:** a Marisa sai de noite e volta com o pé molhado; ele finge que dorme [R].
- **História:** o pai saiu no décimo quinto barco, o que ainda não tem tábua [R]. Mede a Marisa todo inverno, e o risco dela não sobe [R].
- **Laços:** Marisa, Domitila, Otávio, Belmiro [R].
- **Na história:** o décimo quinto casco [S].
- **Apresentação** `voz:salmoura.lino.apresentacao`: "Catorze. [pausa] Você não é barco. Mas pode contar."
- **Notas de voz:** menino de 9 anos, voz clara e teimosa.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.lino.chegada | chegada | Catorze. Você não é barco. Mas pode contar. | t, mantida |
| salmoura.lino.dia.1 | dia | Quando volta um, eu grito. Quando não volta, eu conto de novo. | d, mantida |
| salmoura.lino.dia.2 | dia | A Marisa não cresce. A Domitila diz que é o sal. | d, mantida |
| salmoura.lino.dia.3 | dia | O Otávio deixa eu segurar o remo. Só o de cima. | d, mantida |
| salmoura.lino.noite | noite | De noite eu conto as luzes. São menos que os barcos. | u, mantida |
| salmoura.lino.frio | frio | Água fria entra pela orelha e fala. | w, mantida |
| salmoura.lino.segredo | segredo | A Marisa sai de noite. Volta com o pé molhado e diz que foi na capela. Eu finjo que durmo. | g, mantida |
| salmoura.lino.arco.1 | arco | Eu meço a Marisa toda vez que neva. O risco dela é o mesmo. Eu faço o meu mais em cima pra ela não ver. | k, mantida |
| salmoura.lino.arco.2 | arco | Eu vi o pai na água, perto da capela. Ele acenou. Eu acenei também. Ninguém acredita, e eu não conto mais. | k, mantida |

#### Marisa, das Tábuas
`salmoura.marisa` · 7 anos · ajuda a Perpétua a ler as tábuas · casa dos riscos, ramo oeste · à primeira vista: "a menina que lê os nomes no mastro"

- **Voz:** responde antes de a pergunta terminar; nunca está molhada de dia [R].
- **Quer:** ler para cada um a própria tábua, devagar.
- **Esconde:** tinha sete anos quando o barco virou, e ainda tem [R].
- **História:** aprendeu a ler pelos nomes do mastro e diz que alguns ainda respondem [R]. A tigela pequena é dela [R]; ela a leva para dentro da capela [S].
- **Laços:** Lino, Perpétua, Domitila [R].
- **Na história:** quest "A tigela pequena" [S].
- **Apresentação** `voz:salmoura.marisa.apresentacao`: "Seu nome não está no mastro. [pausa] Ainda."
- **Notas de voz:** menina de 7 anos, voz calma demais para a idade, sem tom de assombração; fala como quem lê em voz alta.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.marisa.chegada | chegada | Seu nome não está no mastro. Ainda. | t, mantida |
| salmoura.marisa.dia.1 | dia | A Perpétua esquece uma letra. Eu lembro por ela. | d, mantida |
| salmoura.marisa.dia.2 | dia | A tigela pequena é minha. Não conta pra ninguém que eu disse. | d, mantida |
| salmoura.marisa.dia.3 | dia | Na capela a água é morna. Aqui fora é que é frio. | d, mantida |
| salmoura.marisa.noite | noite | Lá embaixo também tem gente dormindo. Bem quietinha. | u, mantida |
| salmoura.marisa.frio | frio | O lago está ouvindo. Fala baixo. | w, mantida |
| salmoura.marisa.segredo | segredo | Eu tinha sete quando o barco virou. Ainda tenho. O Lino ficou com o resto dos anos. | g, mantida |
| salmoura.marisa.arco.1 | arco | Os nomes da capela, eu leio de noite. Um deles é o meu. | k, mantida |
| salmoura.marisa.arco.2 | arco | Quando a sua tábua chegar, eu leio pra você. Prometo que leio devagar. | k, mantida |

#### Dico Nó-Cego, o Menino do Fumeiro
`salmoura.dico` · 9 anos · atiça a brasa e vira o peixe · casa de fumo, com o tio · à primeira vista: "o menino que cheira a fumaça"

- **Voz:** fala dos peixes como de gente que foi embora [R].
- **Quer:** saber quem atiça a brasa de noite.
- **Esconde:** aparece um peixe a mais no varal que ninguém pescou, e o tio vende assim mesmo [R].
- **História:** nunca viu a brasa do tio apagada; uma noite viu alguém atiçando, e não era o tio [R].
- **Laços:** Severo, Rosalva, Otávio [R].
- **Na história:** quest "A brasa que não apaga" [S].
- **Apresentação** `voz:salmoura.dico.apresentacao`: "Você cheira a lago. [pausa] Aqui todo mundo cheira a fumaça."
- **Notas de voz:** menino de 9 anos, voz um pouco rouca de fumaça, direta.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.dico.chegada | chegada | Você cheira a lago. Aqui todo mundo cheira a fumaça. | t, mantida |
| salmoura.dico.dia.1 | dia | Peixe defumado olha pra cima. Vira ele, senão fica olhando. | d, mantida |
| salmoura.dico.dia.2 | dia | O tio diz que a brasa é do avô. O avô morreu antes de eu nascer. A brasa, não. | d, mantida |
| salmoura.dico.dia.3 | dia | Sei dar nó de rede. A tia diz que é o nó mais velho de Salmoura. | d, mantida |
| salmoura.dico.noite | noite | O tio mandou não abrir. Ele tá dormindo. A brasa não. | u, mantida |
| salmoura.dico.frio | frio | Chuva não entra no fumeiro. | w, mantida |
| salmoura.dico.segredo | segredo | Tem dia que aparece um peixe a mais no varal. A gente não pescou. O tio vende assim mesmo. | g, mantida |
| salmoura.dico.arco.1 | arco | Hoje contei dezesseis no varal. Era pra ser quinze. | k, mantida |
| salmoura.dico.arco.2 | arco | Deixei o peixe a mais na beira do píer. De manhã tinha sumido. Ficou a cabeça, virada pra capela. | k, mantida |

#### Tilde, a que Põe a Mesa
`salmoura.tilde` · 8 anos · põe a mesa e lava as tigelas · casa da Domitila · à primeira vista: "a menina que conta tigelas"

- **Voz:** conta as pessoas antes de dizer bom dia [R].
- **Quer:** que a décima tigela tenha dono.
- **Esconde:** uma vez a décima tigela estava suja de manhã, com a porta trancada [R].
- **História:** põe uma tigela a mais todo dia; diz que a madrinha mandou, e a madrinha diz que não [R].
- **Laços:** Domitila, Benedita, Perpétua [R].
- **Na história:** quest "A tigela pequena" [S].
- **Apresentação** `voz:salmoura.tilde.apresentacao`: "Você come? [pausa] Então são dez de novo."
- **Notas de voz:** menina de 8 anos, voz séria e organizada, de quem cuida da casa.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.tilde.chegada | chegada | Você come? Então são dez de novo. | t, mantida |
| salmoura.tilde.dia.1 | dia | Lavo nove. A décima já fica limpa sozinha. | d, mantida |
| salmoura.tilde.dia.2 | dia | A madrinha diz que sopa boa é a que sobra. | d, mantida |
| salmoura.tilde.dia.3 | dia | Quando a névoa vem, a gente conta todo mundo. Se der certo, ninguém fala. | d, mantida |
| salmoura.tilde.noite | noite | Não pode abrir de noite. Pode dizer seu nome. Eu guardo. | u, mantida |
| salmoura.tilde.frio | frio | Com chuva a fila da sopa fica curta, e ninguém olha pra trás. | w, mantida |
| salmoura.tilde.segredo | segredo | Uma vez a décima tigela estava suja de manhã, com resto de sopa. A porta estava trancada. | g, mantida |
| salmoura.tilde.arco.1 | arco | A madrinha lavou ela e chorou. Não sei por quê. | k, mantida |
| salmoura.tilde.arco.2 | arco | Hoje eu pus a tigela e fiquei olhando. Ninguém veio. Mas o banco rangeu. | k, mantida |

#### Ivo Sem-Barco, o Mergulhador
`salmoura.ivo` · 10 anos · segura a tábua para o tio Celestino · casa das velas, com a tia · à primeira vista: "o menino de cabelo sempre molhado"

- **Voz:** prende o fôlego quando fica nervoso [R].
- **Quer:** um barco com o nome que ele já escolheu.
- **Esconde:** lá embaixo há uma tábua com o nome dele, e alguém riscou e escreveu "acidente" por cima [R].
- **História:** mergulha onde a capela afundou e volta com um prego na mão, nunca o mesmo [R].
- **Laços:** Celestino, Ifigênia, Belmiro [R].
- **Na história:** quest "O décimo quinto casco" [S]. A tábua com o nome dele é aviso, não destino: pela regra aprovada, ele não morre [S].
- **Apresentação** `voz:salmoura.ivo.apresentacao`: "Quanto tempo você aguenta sem respirar? [pausa] Eu aguento o sino inteiro."
- **Notas de voz:** menino de 10 anos, voz animada e ofegante, de quem acabou de sair da água.

| ID | Tipo | Fala | Origem |
|---|---|---|---|
| salmoura.ivo.chegada | chegada | Quanto tempo você aguenta sem respirar? Eu aguento o sino inteiro. | t, mantida |
| salmoura.ivo.dia.1 | dia | O tio diz que a cidade é que está torta. Eu acho que é a água. | d, mantida |
| salmoura.ivo.dia.2 | dia | Um dia vou ter barco. Já tenho o nome. Não conto. | d, mantida |
| salmoura.ivo.dia.3 | dia | Embaixo da capela a água é quente. Não fala pra tia. | d, mantida |
| salmoura.ivo.noite | noite | A tia não deixa abrir. Ela diz que a vela sabe quem bate. | u, mantida |
| salmoura.ivo.frio | frio | Com chuva eu mergulho melhor. Lá embaixo não chove. | w, mantida |
| salmoura.ivo.segredo | segredo | Lá embaixo tem tábua com nome, igual às do mastro. Uma tem o meu. | g, mantida |
| salmoura.ivo.arco.1 | arco | Não sei ler direito. Mas é o meu nome, eu sei desenhar ele. | k, mantida |
| salmoura.ivo.arco.2 | arco | Fui ver de novo. Alguém riscou meu nome e escreveu "acidente" por cima. | k, mantida |

## Ferrugal (cidade ainda não construída)

Gente nova [N], criada para as quests aprovadas [S]. Sotaque: anões com os erres arrastados; humanos de Ferrugal falam curto, no ritmo do martelo, e chamam tudo por turno ("primeiro turno", "turno da noite").

### Hilda Escora, a da Cantina
`ferrugal.hilda` · 51 anos · toca a cantina do turno · cantina sob o muro de contenção · à primeira vista: "a mulher de avental de couro, atrás do caldeirão"

- **Voz:** conta tudo em tigelas e em turnos; não sorri, mas serve.
- **Quer:** comida para três turnos seguidos sem racionar.
- **Esconde:** cunha as fichas de cobre com os nomes dos que não subiram, e a do marido está no bolso dela, nunca gasta.
- **História:** viúva de desabamento, como metade das mulheres de Ferrugal [R para as viúvas]. Assumiu a cantina quando o turno de Mestre Gundar não subiu.
- **Na história:** quest "A cantina das fichas" [S].
- **Apresentação** `voz:ferrugal.hilda.apresentacao`: "Turno da noite come primeiro. [pausa] Você é de que turno?"
- **Notas de voz:** mulher de 51 anos, voz grave e cansada, sem pressa e sem paciência.

| ID | Tipo | Fala |
|---|---|---|
| ferrugal.hilda.chegada | chegada | Você não é de turno nenhum. Então espera os três comerem. |
| ferrugal.hilda.dia.1 | dia | Aço a gente tem até no prato. Peixe, há três invernos que não. |
| ferrugal.hilda.dia.2 | dia | Dizem que em Salmoura defumam peixe que dura uma estrada inteira. Uma estrada é o que nos separa. |
| ferrugal.hilda.noite | noite | A forja não dorme. A cantina dorme meia hora por turno. |
| ferrugal.hilda.segredo | segredo | Cada ficha tem um nome. A do meu marido está no meu bolso. Nunca vou comer o que ela vale. |

### Gorm Turno-Longo, o Chefe do Turno
`ferrugal.gorm` · 190 anos · chefe do turno atual · casa sobre o elevador de carga · à primeira vista: "o anão que não tira o martelo do ombro"

- **Voz:** fala em ordens curtas; diz o nome de cada um antes de mandar.
- **Quer:** que a forja nunca apague no turno dele.
- **Esconde:** foi aprendiz de Mestre Gundar e estava de folga na noite em que a forja apagou.
- **História:** primo do Borin pelo lado da mãe [N]. Guarda a lasca da bigorna pregada sobre a porta do turno.
- **Na história:** quests "Os nomes do Thrain" e "A bigorna que veio nas costas" [S]; a escolha de deixar a forja apagar passa por ele [M].
- **Apresentação** `voz:ferrugal.gorm.apresentacao`: "Nome. Turno. [pausa] Se não tem os dois, sai do trilho."
- **Notas de voz:** anão de 190 anos, voz de ferro, alta sem gritar, erres arrastados.

| ID | Tipo | Fala |
|---|---|---|
| ferrugal.gorm.chegada | chegada | Você subiu o Colo da Forja a pé? Então tem fôlego. Fôlego aqui vale mais que braço. |
| ferrugal.gorm.dia.1 | dia | A batida da galeria responde em quatro tempos. Na vila, me disseram, também. |
| ferrugal.gorm.dia.2 | dia | Aquela lasca na porta é de uma bigorna que desceu a serra nas costas de um anão. Um dia ela volta, ou ele. |
| ferrugal.gorm.noite | noite | Turno da noite. Se ouvir bater na pedra, não responde. Quem responde sou eu. |
| ferrugal.gorm.segredo | segredo | Eu estava de folga na noite em que a forja apagou. O mestre Gundar me mandou dormir. Eu dormi. |

## Aurelia (cidade ainda não construída)

Gente nova [N]. Sotaque: fala polida, frases completas, vocabulário de contrato ("cláusula", "prazo", "devido").

### Tibúrcio Lacre, o Escrivão
`seteselos.tiburcio` · 63 anos · escrivão da sala de contratos · sala dos selos · à primeira vista: "o homem de mangas pretas de tinta"

- **Voz:** lê tudo duas vezes e corrige a pontuação dos outros.
- **Quer:** preencher o sétimo selo, nem que seja com um nome falso.
- **Esconde:** reconhece a letra da página do caderno da Leocádia: era a de quem ocupava o sétimo selo.
- **Na história:** quest "O sétimo selo" [S].
- **Apresentação** `voz:seteselos.tiburcio.apresentacao`: "Assine aqui. [pausa] E aqui. E, por gentileza, aqui também."
- **Notas de voz:** homem de 63 anos, voz fina e pedante, articulada demais.

| ID | Tipo | Fala |
|---|---|---|
| seteselos.tiburcio.chegada | chegada | Visitante sem contrato. Raro. Sente-se onde eu possa vê-lo. |
| seteselos.tiburcio.dia.1 | dia | Seis selos com data de morte. Um sem. A cidade inteira finge que não reparou. |
| seteselos.tiburcio.dia.2 | dia | Nosso contrato é cópia, sabe? A letra do original é mais velha que a cidade. Falta a assinatura. |
| seteselos.tiburcio.noite | noite | À noite os devedores dormem na arcada. Eu durmo com a janela fechada. Cada um cumpre a sua cláusula. |
| seteselos.tiburcio.segredo | segredo | Essa página que você trouxe. Essa letra. Era dela. Ela saiu com uma cópia do livro e nunca devolveu. |

### Os Vimeiro, os que dormem fora
`seteselos.vimeiro` · família de quatro, dois adultos e duas crianças · arcada da praça, à noite · à primeira vista: "a família encolhida sob a arcada"

- **Voz:** o pai, Adão Vimeiro, fala por todos; a mãe, Clemência, só fala de noite.
- **Querem:** passar uma noite sem medo.
- **Escondem:** a dívida é de um empréstimo feito para comprar um sino de casa.
- **Na história:** quest "Os que dormem fora" [S]. Pela regra aprovada, as crianças não morrem; se a noite der errado, quem não volta é um adulto.
- **Apresentação** `voz:seteselos.vimeiro.apresentacao` (Adão): "A dívida é nossa. [pausa] A noite também."
- **Notas de voz:** homem de 40 anos, voz baixa e digna, sem pedir pena.

| ID | Tipo | Fala |
|---|---|---|
| seteselos.vimeiro.chegada | chegada | Se for ficar, fica do lado de dentro do lampião. Do lado de fora é deles. |
| seteselos.vimeiro.dia.1 | dia | De dia somos gente. A partir das nove, somos cláusula. |
| seteselos.vimeiro.noite | noite | (Clemência) Conta comigo até clarear. Se a gente contar, eles não contam. |
| seteselos.vimeiro.segredo | segredo | Pedimos o dinheiro para comprar um sino para a porta. O sino está penhorado. A porta continua sem. |

### Joaquim Fiança, o Credor do Sino
`seteselos.fianca` · 70 anos · herdeiro de um dos selos · casa de duas torres · à primeira vista: "o velho de luvas que segura um sino pequeno"

- **Voz:** cortês e possessivo; fala de objetos como de parentes.
- **Quer:** que o sino que comprou três vezes fique com ele de vez.
- **Esconde:** pagou três vezes porque o sino sempre some à noite e volta para quem o vendeu.
- **Na história:** quest "O sino vendido três vezes" [S].
- **Apresentação** `voz:seteselos.fianca.apresentacao`: "Não toque. [pausa] Ele não gosta de mãos novas."
- **Notas de voz:** homem de 70 anos, voz suave e rica, com uma ponta de ciúme.

| ID | Tipo | Fala |
|---|---|---|
| seteselos.fianca.chegada | chegada | Veio pelo sino? Todos vêm pelo sino. Ninguém vem por mim. |
| seteselos.fianca.dia.1 | dia | Comprei três vezes do mesmo homem. Paguei as três. Não sou tolo: sou constante. |
| seteselos.fianca.noite | noite | À noite eu durmo com ele na mão. Ainda assim, de manhã, às vezes não está. |
| seteselos.fianca.segredo | segredo | Ele só toca quando uma moça da vila trabalha na forja. Eu ouço daqui. Não devia ouvir. |

## Ukhumar (cidade ainda não construída)

Gente nova [N]. Sotaque: palavras ditas devagar e inteiras, sem contrações; as frases começam pelo nome da pessoa a quem se fala. Ninguém usa sino; quando se espantam, tocam o próprio rosto.

### Oru, o que Esculpe os Mortos
`ukhumar.oru` · 74 anos · esculpe os mortos e por isso governa [R para o cargo] · casa-rosto da praça · à primeira vista: "o velho de mãos vermelhas de pedra"

- **Voz:** devagar, sem pressa nenhuma; chama o jogador pelo que vê nele, não pelo nome.
- **Quer:** que a cabeça inacabada seja terminada antes de ele morrer.
- **Esconde:** a cabeça inacabada é de quem assinou o acordo da vila, e ele sabe quem foi [M].
- **Na história:** quests "O rosto da estação" e "Os fragmentos do Primeiro Rosto" [S]; a cabeça inacabada [M].
- **Apresentação** `voz:ukhumar.oru.apresentacao`: "Homem molhado. [pausa] Fique de frente. Eu preciso ver o seu rosto inteiro."
- **Notas de voz:** homem de 74 anos, voz profunda e muito lenta, com respiração pelo nariz; sem contrações.

| ID | Tipo | Fala |
|---|---|---|
| ukhumar.oru.chegada | chegada | Homem molhado, primeiro um presente. Depois a palavra. Depois o preço. |
| ukhumar.oru.dia.1 | dia | A névoa esquece quem não tem retrato. Por isso nós talhamos. Por isso nós pagamos. |
| ukhumar.oru.dia.2 | dia | A cabeça sem rosto não está inacabada. Está esperando um nome. Nomes não se talham. Trazem-se. |
| ukhumar.oru.noite | noite | À noite as bocas de pedra respiram. Não fique na frente de uma. |
| ukhumar.oru.segredo | segredo | Homem molhado, o segundo rosto que o Primeiro Rosto talhou tinha sinos no pescoço. A senhora da vila veio aqui antes de assinar. |

### Ilen, a Aprendiz
`ukhumar.ilen` · 19 anos · aprendiz do Oru · ateliê ao pé da cabeça vermelha · à primeira vista: "a moça que nunca olha para a água"

- **Voz:** rápida para os padrões de Ukhumar; esquece de começar as frases pelo nome e se corrige.
- **Quer:** se ver na água uma última vez antes de ser talhada.
- **Esconde:** já se olhou no poço depois de escolhida, e não contou.
- **Na história:** quest "O rosto da estação" [S].
- **Apresentação** `voz:ukhumar.ilen.apresentacao`: "Desculpe. [pausa] Homem molhado, desculpe. Aqui a gente começa pelo nome."
- **Notas de voz:** moça de 19 anos, voz viva e nervosa, que tenta soar solene.

| ID | Tipo | Fala |
|---|---|---|
| ukhumar.ilen.chegada | chegada | Homem molhado, você se olha na água? Todo dia? Que sorte. |
| ukhumar.ilen.dia.1 | dia | Esta estação o rosto é o meu. O mestre diz que é honra. Eu digo que é rosto. |
| ukhumar.ilen.noite | noite | Ilen não sai à noite. Ilen está sendo guardada para a pedra. |
| ukhumar.ilen.segredo | segredo | Eu me olhei no poço depois que me escolheram. Só uma vez. Era o meu rosto. Ainda era. |

### Ama do Pigmento
`ukhumar.ama` · 46 anos · pinta os olhos das cabeças · banca de pigmentos · à primeira vista: "a mulher de mãos vermelhas de tinta"

- **Voz:** comerciante de presente: primeiro dá, depois cobra.
- **Quer:** fragmentos antigos para completar o Primeiro Rosto.
- **Esconde:** já tem três fragmentos e mente que tem um.
- **Na história:** chega à vila na caravana de colheita [S]; quest "Os fragmentos do Primeiro Rosto" [S].
- **Apresentação** `voz:ukhumar.ama.apresentacao`: "Um presente. [pausa] Agora você me deve uma conversa."
- **Notas de voz:** mulher de 46 anos, voz calorosa e calculista, ritmo de feira.

| ID | Tipo | Fala |
|---|---|---|
| ukhumar.ama.chegada | chegada | Estrangeiro, pedras velhas. Você passou por pedras velhas? Tem pó delas na bota. |
| ukhumar.ama.dia.1 | dia | Pago em presente o que o seu povo paga em cobre. Presente pesa mais. |
| ukhumar.ama.segredo | segredo | Tenho três pedaços do Primeiro Rosto. Disse que tinha um. Faltam dois. Um está debaixo de um poço. |

## Derradeira (cidade ainda não construída)

Gente nova [N]. Sotaque: fala de igreja, mansa, com frases de bênção no começo e no fim; os voltados errados falam pouco e repetem palavras do que perderam.

### Madre Custódia
`derradeira.custodia` · 81 anos · governa porque está de pé na missa há mais tempo [R para a regra] · igreja maior que a cidade · à primeira vista: "a velha de pé no meio da nave"

- **Voz:** firme, com frases curtas de quem economiza fôlego para ficar de pé.
- **Quer:** que a porta continue aberta.
- **Esconde:** guarda a estola do Padre Tadeu e nunca virou o avesso para ler.
- **Na história:** quest "A missa de pé" [S]; a escolha de fechar ou manter a porta [M].
- **Apresentação** `voz:derradeira.custodia.apresentacao`: "Entre. [pausa] Aqui ninguém pergunta como voltou. Só se ficou de pé."
- **Notas de voz:** mulher de 81 anos, voz fina e muito firme, eco de igreja grande.

| ID | Tipo | Fala |
|---|---|---|
| derradeira.custodia.chegada | chegada | Bem-vindo à última parada. Os que vieram antes de você pararam aqui também. |
| derradeira.custodia.dia.1 | dia | O padre que fundou isto quis sair com todos. Chegamos até aqui. Ele chamou de Derradeira e não andou mais. |
| derradeira.custodia.dia.2 | dia | A porta fica aberta. Para os que voltaram certo e para os que voltaram errado. A gente não escolhe. |
| derradeira.custodia.noite | noite | A missa começa quando escurece e termina quando clareia. Quem se sentar não vota. |
| derradeira.custodia.segredo | segredo | A estola dele está no altar. Tem bordado do avesso. Eu nunca virei. Tenho medo do que a letra dele diz do outro lado. |

### O Porteiro
`derradeira.porteiro` · idade indefinida · abre para todo devolvido · a porta grande · à primeira vista: "o homem sem sombra junto à porta"

- **Voz:** repete o mesmo cumprimento para todo mundo, com a mesma entonação.
- **Quer:** não fechar a porta nunca.
- **Esconde:** ele mesmo voltou errado e não sabe.
- **Apresentação** `voz:derradeira.porteiro.apresentacao`: "Seja recebido. [pausa] Seja recebido."
- **Notas de voz:** voz neutra, sempre igual, sem emoção; a repetição é exata, como gravação.

| ID | Tipo | Fala |
|---|---|---|
| derradeira.porteiro.chegada | chegada | Seja recebido. Diga o que perdeu e entre. |
| derradeira.porteiro.dia.1 | dia | Ontem entraram nove. Hoje, dois. Um deles era o mesmo de ontem. |
| derradeira.porteiro.segredo | segredo | Eu não lembro de ter chegado. Lembro de já estar segurando a porta. |

### O Homem da Roda
`derradeira.roda` · cerca de 43 anos · empurra a roda do moinho · moinho de Derradeira · à primeira vista: "o homem sem voz que empurra a roda"

- **Voz:** não fala; os gestos são os mesmos do Gaspar, espelhados [R para o Gaspar].
- **Na história:** quest "Qual dos dois voltou" [S]; no livro dos recebidos, "João da Mó" [S].
- **Apresentação** `voz:derradeira.roda.apresentacao`: sem fala. O ranger da roda e uma expiração longa, igual à do Gaspar.

| ID | Tipo | Fala |
|---|---|---|
| derradeira.roda.chegada | chegada | (Ele para a roda. Olha para a sua boca, depois para a sua mão. Balança a cabeça, para o outro lado.) |
| derradeira.roda.segredo | segredo | (Desenha dois homens na farinha. Apaga o outro.) |

### O Homem da Lenha
`derradeira.lenha` · cerca de 60 anos · voltado errado · casa de madeira dentro da casa de pedra · à primeira vista: "o homem que não larga o feixe de lenha"

- **Voz:** fala pouco; repete "lenha" e "frio" como quem ainda está no caminho de casa.
- **Esconde:** é o marido da Dona Amélia; o nome dele está no monte [M + S].
- **Apresentação** `voz:derradeira.lenha.apresentacao`: "Lenha. [pausa] Ela está com frio."
- **Notas de voz:** homem de 60 anos, voz grave e distante, sem pressa, como quem fala do outro lado de uma porta.

| ID | Tipo | Fala |
|---|---|---|
| derradeira.lenha.chegada | chegada | Lenha. Ela está com frio. Já estou indo. |
| derradeira.lenha.dia.1 | dia | (Ele só aceita sentar numa cadeira de espaldar alto, com o pé esquerdo remendado.) |
| derradeira.lenha.segredo | segredo | A casa tem uma vela na janela. Eu vejo daqui. Faz muito tempo que eu vejo daqui. |

### Capitão Heitor
`derradeira.heitor` · 44 anos · fecha portas à noite · cemitério de Derradeira · à primeira vista: "o homem de farda velha, com uma chave na mão"

- **Voz:** de comandante cansado; dá ordens a ninguém.
- **Esconde:** trancou o portão norte por fora, de propósito, para a névoa não entrar atrás dele [S].
- **História:** marido da Inês, irmão do Quim [R]. Deu o dente de ouro à Catarina depois de sumir [R].
- **Na história:** quest "A chave gasta por fora" [S].
- **Apresentação** `voz:derradeira.heitor.apresentacao`: "Portão fechado? [pausa] Bom. Então ninguém entrou atrás de mim."
- **Notas de voz:** homem de 44 anos, voz de quartel, rouca, com saudade que ele não admite.

| ID | Tipo | Fala |
|---|---|---|
| derradeira.heitor.chegada | chegada | Você vem da vila. Tem cheiro de sino. Ainda fecham o portão norte ao pôr do sol? |
| derradeira.heitor.dia.1 | dia | Meu irmão devia ter fechado aquela noite. Não fechou. Eu fechei. Do lado errado. |
| derradeira.heitor.noite | noite | Toda noite eu fecho as portas daqui. Por fora. É o que eu sei fazer. |
| derradeira.heitor.segredo | segredo | Diga à Inês que eu batia três vezes. Se baterem quatro, não sou eu. Nunca fui eu. |

## Os mortos lembrados

Aparecem nas falas, nas covas e no diário, nunca de pé [R, `V8.MORTOS` em `35-elenco.js`]. Texto do diário:

| ID | Nome | Quem era | Linha do diário |
|---|---|---|---|
| morto.joao | João da Mó | moleiro, irmão do Gaspar | Entrou na névoa com o irmão. Um dos dois voltou. (mantida) |
| morto.beatriz | Beatriz | filha do Elias, nove anos | Corria na frente do toque. Sumiu na noite dos treze. (mantida) |
| morto.heitor | Capitão Heitor | guarda do portão norte, marido da Inês | Foi fechar o portão. O portão estava fechado por fora. (mantida) |
| morto.justino | Irmão Justino | sacristão antes do Padre Anselmo | Guardava a chave da cripta. A chave voltou sozinha. (mantida) |
| morto.rogerio | Rogério Curtume | irmão do Nuno | Dizem que foi o urso. (mantida) |

## Os chefes

Cada chefe tem um nome, um epíteto e uma linha de história, como já existe em `HOSTILE_NAMES` [R]. A fala de entrada é nova [N] e é gravada.

| ID | Chefe | Epíteto e história | Fala de entrada | Notas de voz |
|---|---|---|---|---|
| chefe.guardiao | Guardião da Cripta | o que não dorme. Enterraram ele com a chave. Ele ainda acha que guarda alguma coisa. (mantida) | "Ninguém desce. [pausa] Ninguém sobe." | voz cavernosa, abafada por elmo |
| chefe.capataz | Capataz Cego | o que conta os turnos. Cego de pedra e poeira, ainda marca o ponto dos mineiros mortos. (mantida) | "Turno incompleto. [pausa] Falta um." | voz rouca de pó, ritmo de chamada |
| chefe.carcereiro | O Carcereiro-Mor | o que tranca celas vazias. O castelo caiu. A guarda, não. (reescrita: tirado "as celas, menos ainda") | "Cela quarenta e um. [pausa] Ocupada." | voz grave, metálica |
| chefe.bispo | O Bispo Oco | o que espera a congregação. Trancou a catedral por dentro numa noite de vento. Falta um fiel. (mantida) | "Sente-se. [pausa] O banquete esfria." | voz oca e solene, eco de nave |
| chefe.rei | O Rei Afogado | o do rio. O vale tinha um rei. O rio tem o rei agora. (mantida) | sem fala; som de água entrando em pulmão | — |
| chefe.gorgath | Gorgath, o Maior | o maior dos que desceram. A passagem é dele porque ninguém discorda. (mantida) | sem fala; rugido | — |
| chefe.ofora | O de Fora, Maior | O povo sussurra o nome. Alto, ele ouve. (mantida) | sem fala | — |
| chefe.acidente | A primeira do acordo | Dada ao lago no ano em que a estrada sumiu, com as quarenta e seis tábuas nas costas. [R] | "Você não está em mim. [pausa] Por quê?" | coro de vozes de mulher e de criança, quase em uníssono, molhado |
| chefe.turno | O Turno Perdido | O turno que deixou a forja de Ferrugal apagar e não subiu. [R + S] | "Quarenta e um. [pausa] Diz os nomes." | coro de vozes graves de anão, batidas de martelo no compasso |
| chefe.selo | O Sétimo Selo | O selo vago, que cobra pela cidade inteira. [R + S] | "Assinatura ausente. [pausa] Cobrança devida." | voz de escrivão multiplicada, papel rasgando |
| chefe.rosto | O rosto sem dono | A cabeça inacabada de Ukhumar. [R + M] | sem fala; vento em boca de pedra | — |
| chefe.sineiro | O sineiro que voltou duas vezes | Na segunda volta, a névoa levou o nome. [R + M] | "Toquei por você. [pausa] Quem é você?" | voz de homem com um sino rachado tocando junto |
| chefe.orbelkampaxis | Orbelkampaxis, o Avarento | Conta ouro e sinos fundidos. Aceita tributo uma vez. (mantida) | "Finalmente uma coisa que eu não contei. [pausa] Chegue perto. Deixe-me ver." | referência: a voz do ancião de Carmesim; ver Parte 4 |

## Os condenados com nome

Os condenados recebem nomes do povo [R, `HOSTILE_NAMES.condenado` em `game-source.html`]. Oito nomes repetem o de moradores vivos ou mortos e confundem a história; a Beatriz condenada, por exemplo, apaga a Beatriz filha do Elias. Proposta de troca, mantendo o epíteto e a linha:

| Nome atual | Choca com | Nome novo | Linha |
|---|---|---|---|
| Marta, a que contou os sinos | Marta da Praça | Benvinda, a que contou os sinos | mantida |
| Rui, o moleiro calado | Rui Lasca | Caetano, o calado | "Calou como o moleiro dos primeiros dias. A névoa não distingue." (reescrita) |
| Inês, a da vela apagada | Inês do Véu | Graça, a da vela apagada | mantida |
| Baltazar, o que bebeu do poço | Baltasar Panela | Silvério, o que bebeu do poço | mantida |
| Rosa, a da plantação | Rosa do Outro Moleiro | Glória, a da plantação | mantida |
| Gaspar, o do badalo | Gaspar Mó | Bartolomeu, o do badalo | mantida |
| Onofre, o lenhador | Onofre Pavio | Ambrósio, o lenhador | mantida |
| Beatriz, a que contou as estrelas | Beatriz, filha do Elias | Aurora, a que contou as estrelas | mantida |

Ficam como estão: Tomás, Cecília, Antão, Luzia, Damião, Vicente, Eulália e Madalena.

# Parte 6. Diálogos que levam às quests

Cada quest começa como um fio solto na boca de alguém e só se fecha quando o jogador ouviu duas ou três pessoas que não combinaram entre si. Ninguém entrega a quest pronta. As opções do jogador mudam o que a pessoa conta, o que ela esconde e o que ela pensa dele depois, como em The Witcher 3.

**Como ler os blocos**
- `PESSOA:` é a fala; `>` é uma opção do jogador; `→` é o que acontece.
- O afogado fala pouco e curto. Nunca explica a si mesmo; pergunta, aceita, recusa ou mente.
- Toda linha tem ID, para o código: `q.<quest>.<pessoa>.<número>`.
- Uma opção marcada **(mente)** muda a confiança dessa pessoa e pode virar boato [R para o sistema de boatos].

## Salmoura

### A tigela pequena
**Fio:** Tilde menciona a décima tigela → Domitila nega que mandou → Marisa diz que a tigela é dela → Perpétua diz que a filha cresceu.

- `q.tigela.tilde.1` TILDE: Lavo nove. A décima já fica limpa sozinha.
  - > "Quem come nela?" → `q.tigela.tilde.2` TILDE: A madrinha diz que é costume. Eu acho que costume não come.
  - > "Deixa eu ver a tigela." → `q.tigela.tilde.3` TILDE: É a pequena. Tem a borda roída. Não fui eu.
- `q.tigela.domitila.1` DOMITILA: A Tilde disse que eu mandei? Eu não mandei. Mas não mando ela parar.
  - > "Você sabe quem come." → `q.tigela.domitila.2` DOMITILA: Sei que some lavado. Quem lava o prato depois de comer não é bicho e não é ladrão.
  - > "Vou ficar de olho esta noite." → `q.tigela.domitila.3` DOMITILA: Fica do lado de fora. E leva vela. Se for quem eu acho, ela tem medo de escuro, mesmo agora.
- `q.tigela.marisa.1` MARISA: A tigela pequena é minha. Não é pra mim.
  - > "Pra quem é?" → `q.tigela.marisa.2` MARISA: Pra quem está crescendo lá dentro. Ela não pode sair. Eu posso.
  - > (mente) "A Domitila me mandou buscar." → `q.tigela.marisa.3` MARISA: Mentira. A Domitila nunca diz o meu nome. → a Marisa some por três noites e a quest atrasa.
- `q.tigela.perpetua.1` PERPÉTUA: Quem te mandou falar da minha filha?
  - > "A Marisa leva comida para ela." → `q.tigela.perpetua.2` PERPÉTUA: [pausa] Então ela come. Então ela ainda... Sai daqui. Não. Fica. Conta de novo, devagar.
  - > "Ninguém. Esquece." → `q.tigela.perpetua.3` PERPÉTUA: Já esqueci quarenta e seis vezes. Uma a mais não pesa.
- **Fim:** contar à Perpétua tira a filha do corpo da primeira do acordo antes da luta [S].

### A noite sem farol
**Fio:** Onofre fala da noite que não acendeu → Belmiro diz que o farol "sempre acende" → Leocádia anota o óleo como "não devido" → Ifigênia faz o pavio.

- `q.farol.onofre.1` ONOFRE: Quarenta anos acendendo. Uma noite não acendi. Voltaram todos, menos os esperados.
  - > "Que noite foi essa?" → `q.farol.onofre.2` ONOFRE: Qual delas? Uma por ano. Eu escrevo "aceso" no livro. Naquela noite, a mão não escreve.
  - > "Por que não acendeu?" → `q.farol.onofre.3` ONOFRE: Faltou óleo. Todo ano falta óleo no mesmo dia. E todo ano ninguém me cobra.
- `q.farol.belmiro.1` BELMIRO: O farol? Sempre acende. Pergunta pro Onofre.
  - > "O Onofre diz que não." → `q.farol.belmiro.2` BELMIRO: O Onofre é velho. Velho esquece. Quantos barcos tem ali? [ele conta] Catorze.
- `q.farol.leocadia.1` LEOCÁDIA: Óleo do farol? Linha catorze. "Não devido."
  - > "Por que não devido?" → `q.farol.leocadia.2` LEOCÁDIA: Porque naquele dia não se queima. Está no caderno. O caderno não explica, só lembra.
  - > "Quem escreveu essa linha?" → `q.farol.leocadia.3` LEOCÁDIA: Eu. [ela olha a página de novo] Eu escrevi. Acho que eu escrevi.
- `q.farol.ifigenia.1` IFIGÊNIA: Pavio de farol eu faço por encomenda. Para hoje à noite? Com névoa? Então você vai acender quando ele não quer.
- **Fim:** manter o farol aceso numa noite de névoa fechada [S]; contar na praça ou guardar.

### O décimo quinto casco
**Fio:** Ivo mostra um prego → Celestino diz de qual barco é → Lino diz que o pai saiu no décimo quinto → Belmiro conta catorze.

- `q.casco.ivo.1` IVO: Achei outro. Este é verde. O tio diz que é prego de casco, não de casa.
  - > "Onde você acha?" → `q.casco.ivo.2` IVO: Embaixo da capela. Tem um monte. Eu só consigo trazer um por fôlego.
- `q.casco.celestino.1` CELESTINO: Esse prego entrou torto. Mão que tremeu. Eu conheço essa mão: é do estaleiro velho. Desse casco aí.
  - > "Quem tremia?" → `q.casco.celestino.2` CELESTINO: Quem pregava sabendo pra que era o barco. Doze pregos e eu fecho o casco. O resto o Ivo traz.
- `q.casco.lino.1` LINO: Catorze. O pai saiu no quinze. O quinze não tem tábua no mastro. Então ele não morreu, né?
  - > "Não sei." → `q.casco.lino.2` LINO: Ninguém sabe. É por isso que eu conto.
  - > "Morreu." → `q.casco.lino.3` LINO: [ele conta de novo, mais alto] Catorze. → o Lino para de falar com o jogador até o casco ficar pronto.
- **Fim:** dar o casco ao Otávio ou queimá-lo na praça [S].

### A brasa que não apaga
**Fio:** Dico viu alguém atiçando → Severo nega → Benedita fala dos devolvidos → a casa das roupas secas em pregos.

- `q.brasa.dico.1` DICO: Tinha alguém atiçando de noite. Não era o tio. O tio ronca, e quem atiçava não roncava.
  - > "Como ele era?" → `q.brasa.dico.2` DICO: Molhado. Mas a brasa não apagava quando ele pingava nela.
- `q.brasa.severo.1` SEVERO: Ninguém mexe no meu fumeiro. Nem eu, de noite.
  - > "O Dico viu." → `q.brasa.severo.2` SEVERO: O Dico vê peixe olhando pra cima. [pausa] A roupa dele estava pingando? Então não conta pra ninguém.
- `q.brasa.benedita.1` BENEDITA: A casa das roupas secas? É dos que voltaram. Ninguém mora. Mas alguém pendura a roupa toda manhã.
- `q.brasa.barqueiro.1` O BARQUEIRO: Andorinha. Garça. Remo-Largo. Três-Irmãs. [são os nomes dos barcos da fundação; ele repete até o jogador sair]
- **Fim:** deixar o barqueiro descansar, e o fumeiro apaga pela primeira vez [S].

## Ferrugal

### Os nomes do Thrain
**Fio:** Dwalin diz que o tio fala nomes dormindo → Borin conta quarenta e um → Thrain pede para ir → Gorm, em Ferrugal, ouve a batida.

- `q.nomes.thrain.1` THRAIN: Quarenta e um. Eu digo três por noite. Não vou viver o bastante para dizer todos lá.
  - > "Lá onde?" → `q.nomes.thrain.2` THRAIN: Na galeria que respondeu. Em Ferrugal. Leva-me. Eu ando devagar, mas ando.
  - > "Diz aqui." → `q.nomes.thrain.3` THRAIN: Aqui a pedra não responde. Nome dito onde ninguém responde é nome gasto.
- `q.nomes.borin.1` BORIN: Vai levar o velho pelo Colo? Com esse frio? [pausa] Leva. Leva a minha capa também. Não diz que é minha.
- `q.nomes.gorm.1` GORM: Um anão velho da vila quer falar com a galeria? Que fale. Mas se a pedra responder, ninguém aqui vai dormir esta noite.
- **Fim:** o último nome é o da mãe do Borin [S].

### A cantina das fichas
**Fio:** Hilda reclama do peixe → Severo, em Salmoura, quer lenha → Otávio e a caravana levam carga.

- `q.fichas.hilda.1` HILDA: Três cargas de peixe defumado. Uma por turno. Com isso, se a forja apagar, ninguém come ficha de morto.
  - > "Quanto você paga?" → `q.fichas.hilda.2` HILDA: Em aço. Ou em ficha. A ficha vale mais, se você souber de quem é o nome.
  - > "Por que se preocupa com a forja apagar?" → `q.fichas.hilda.3` HILDA: Porque alguém de fora anda perguntando o que acontece se apagar. Você.
- `q.fichas.severo.1` SEVERO: Peixe meu para Ferrugal? Dura a estrada. Traz lenha de volta e eu faço preço.

### A bigorna que veio nas costas
**Fio:** Martim diz que a bigorna do Borin "não é daqui" → Gorm mostra a lasca na porta → Borin.

- `q.bigorna.martim.1` MARTIM: A bigorna do anão tem um canto quebrado. Bigorna não quebra canto sozinha. Arrancaram.
- `q.bigorna.gorm.1` GORM: Essa lasca é da primeira bigorna da forja. A forja de Gundar apagou na semana em que ela desceu a serra.
- `q.bigorna.borin.1` BORIN: Querem a bigorna de volta? Que venham buscar. [pausa] Não. Ninguém vai vir. Por isso mandaram você.
  - > "Eles precisam dela." → `q.bigorna.borin.2` BORIN: E eu precisava de um pai. Cada um com a sua falta.
  - > "Fica com ela." → `q.bigorna.borin.3` BORIN: Fico. E você fica sem entrar em Ferrugal pela porta da frente.

## Aurelia

### O sétimo selo
**Fio:** Leocádia diz que aprendeu a contar numa cidade de sete selos → Tibúrcio reconhece a letra → Leocádia.

- `q.selo.tiburcio.1` TIBÚRCIO: Essa letra. Onde o senhor conseguiu essa página?
  - > "Num caderno de Salmoura." → `q.selo.tiburcio.2` TIBÚRCIO: Então ela está viva. E endividada com ninguém, imagino. Tem ideia do que levou daqui?
  - > (mente) "Achei na estrada." → `q.selo.tiburcio.3` TIBÚRCIO: Ninguém acha nada na estrada há quarenta anos. Mas anoto a sua resposta.
- `q.selo.leocadia.1` LEOCÁDIA: Você foi a Aurelia. Está escrito na sua bota. [pausa] O que o escrivão disse?
  - > "Que você levou uma cópia do livro." → `q.selo.leocadia.2` LEOCÁDIA: Levei a cópia. O original nunca foi deles. Não foi de ninguém que assinou.

### Os que dormem fora
- `q.fora.adao.1` ADÃO: Se for ficar, fica do lado de dentro do lampião.
  - > "Fico a noite." → `q.fora.adao.2` ADÃO: Então conta com a Clemência. Ela conta até clarear.
  - > "Pago a dívida." → `q.fora.adao.3` ADÃO: Com crédito daqui? Então paga a eles, não a mim. Eu não quero ver o número.

### O sino vendido três vezes
**Fio:** Lia fala dos dois buracos no cesto → Duarte conta as três vendas → Fiança, em Aurelia.

- `q.sino.lia.1` LIA: O cesto tinha dois buracos de corda. Eu tenho um sino. Cadê o outro?
- `q.sino.duarte.1` DUARTE: ...um sino pequeno, de cesto. Vendi três vezes ao mesmo homem. Ele pagou as três. Isso me incomoda.
  - > "Por que vendeu três vezes?" → `q.sino.duarte.2` DUARTE: ...porque ele voltava pra minha mão toda vez. Eu não roubo. O sino é que volta.
- `q.sino.fianca.1` FIANÇA: Ele só toca quando uma moça da vila bate ferro. Eu ouço daqui. [pausa] O senhor sabe quem é ela, não sabe?

## Ukhumar

### O nome debaixo da terceira pedra
**Fio:** Bento fala do pão a mais → Ymra diz que já foi filha de alguém → Ama do Pigmento fala de um rosto de moça com mãos de forno.

- `q.pedra.ymra.1` YMRA: Já fui filha do padeiro. Ele me dá bom-dia sem saber.
  - > "Quer que ele saiba?" → `q.pedra.ymra.2` YMRA: Quero o nome de volta. Está debaixo da terceira pedra. Se ele souber antes de mim, vai chorar no lugar errado.
- `q.pedra.ama.1` AMA: Tem um rosto de moça lá em casa com marca de forno nas mãos. Talhado em vida, vinte invernos atrás. Ela pagou a passagem com ele.

### O rosto da estação
- `q.rosto.ilen.1` ILEN: Homem molhado, esta estação o rosto é o meu.
  - > "Você quer?" → `q.rosto.ilen.2` ILEN: Ninguém pergunta isso aqui. [pausa] Não. Quero me ver na água mais uma vez.
  - > "Ofereço o meu rosto." → `q.rosto.oru.1` ORU: O seu? [ele toca o próprio rosto] A pedra não aceita o que já foi pago. Mas tente. Eu quero ver.

### Os fragmentos do Primeiro Rosto
- `q.fragmentos.ama.1` AMA: Tenho um pedaço. [pausa] Tenho três. Faltam dois. Um debaixo de um poço, outro onde o rio afoga os telhados.

## Derradeira

### Qual dos dois voltou
**Fio:** Rosa fala dos repetidos em Derradeira → Porteiro diz que um entrou duas vezes → Homem da Roda.

- `q.dois.rosa.1` ROSA: Dizem que em Derradeira recebem todo mundo que volta. Até os repetidos.
  - > "Repetidos?" → `q.dois.rosa.2` ROSA: Gente que voltou duas vezes. Ou dois que voltaram como um. Vai lá e me diz qual é o meu.
- `q.dois.porteiro.1` PORTEIRO: Seja recebido. [pausa] Há um homem na roda que entrou com o nome do moinho da vila. O livro diz João.

### A chave gasta por fora
**Fio:** Inês pediu ao Lázaro para abrir o caixão → Quim viu a farda sem o Heitor → Catarina tem o dente → Heitor, em Derradeira.

- `q.chave.lazaro.1` LÁZARO: Abri o caixão do capitão a pedido da viúva. Vazio. Eu é que preguei. Prego meu não solta sozinho.
- `q.chave.catarina.1` CATARINA: O dente? Ele me deu. Disse que onde ia não precisava sorrir.
  - > "Onde ele ia?" → `q.chave.catarina.2` CATARINA: Para o oeste. Disse "para onde param os que tentam".
- `q.chave.heitor.1` HEITOR: Você vem da vila. O portão norte ainda range?
  - > "A Inês ainda espera." → `q.chave.heitor.2` HEITOR: Diga que eu batia três vezes. Se baterem quatro, não sou eu.
  - > "O Quim acha que a culpa é dele." → `q.chave.heitor.3` HEITOR: A culpa é minha. Fui eu que tranquei. Por fora. Leva a chave. Ele vai entender quando olhar o dente.

### A missa de pé
- `q.missa.custodia.1` CUSTÓDIA: A missa começa quando escurece. Quem ficar de pé até o dia vota. Quem sentar, escuta.
  - > "Sobre o quê?" → `q.missa.custodia.2` CUSTÓDIA: Sobre a porta. Se fica aberta para os que voltaram errado. Você é dos que voltaram certo? Fique de pé e descubra.

### A cadeira sem pó
- `q.cadeira.amelia.1` AMÉLIA: A cadeira está quente de manhã. Eu agradeço. Não pergunto a quem.
- `q.cadeira.lenha.1` HOMEM DA LENHA: Lenha. Ela está com frio. [pausa] A vela na janela. Primeira casa a oeste. Eu vejo daqui.

## Vila e estrada

### Cento e quatro marcas
- `q.marcas.rui.1` RUI: As quatro marcas a mais estavam na altura de criança. Segui. Não ficam na divisa. Descem.
  - > "Para onde?" → `q.marcas.rui.2` RUI: Pro sudoeste. Pra terra que ninguém arou. Arada. Reta como régua.
- `q.marcas.tome.1` TOMÉ: A terra arada? Sobe na Viúva e olha de cima. Eu subi, moço. Não desci o mesmo.

### Onze sinos em fila
- `q.ovelhas.jeremias.1` JEREMIAS: Onze sinos em fila, sem gota de sangue, apontando para o Covil.
- `q.ovelhas.tome.1` TOMÉ: Neve não para no ombro do Covil. Lã para. Vai lá e vê se tem lã nas pedras.

### O cervo branco
- `q.cervo.firmino.1` FIRMINO: O cervo branco só desce quando a geleira canta. Fui atrás três dias. Lá fora passaram três semanas.
  - > "Vale a pena?" → `q.cervo.firmino.2` FIRMINO: Vale o que você deixar de ver aqui embaixo enquanto isso. Eu perdi um enterro.
- `q.cervo.dalia.1` DÁLIA: A geleira está cantando. Hoje. Se você for, não conta os dias. Eles contam você.

### A criança sem sombra
- `q.sombra.iria.1` IRIA: Achei as folhas na caixa da Quitéria. Queimamos uma. A outra eu te dou. Lê longe de mim.
- `q.sombra.quiteria.1` QUITÉRIA: A Iria te deu a folha? [pausa] Então guarda. E não mostra para a menina.

### O filhote na cerca
- `q.filhote.zeca.1` ZECA: Com chuva o lobo não vem na cerca. Deixo a comida debaixo da tábua.
- `q.filhote.nuno.1` NUNO: Lobo de orelha cortada? Esse não ataca a vila. Ataca quem tira a comida dele.

### As cartas da Zulmira
- `q.cartas.zulmira.1` ZULMIRA: Tem carta para Ferrugal, para Aurelia e para um homem em Derradeira que já morreu. Qual você leva?
- `q.cartas.mateus.1` MATEUS: Se a Zulmira te der carta, não lê. [pausa] A não ser que seja a minha.

### O cardápio do bispo
- `q.cardapio.baltasar.1` BALTASAR: Na cozinha do bispo tinha uma porta que dava na nave. Eu usei uma vez, para fugir.
  - > "Ainda abre?" → `q.cardapio.baltasar.2` BALTASAR: Abre para quem leva o cardápio. Ele sempre conferia o cardápio antes de abrir. Está com a Catarina.
- `q.cardapio.catarina.1` CATARINA: O cardápio do bispo? Uso para ensinar os números. Cem lugares. Doze pratos. "Servir mesmo assim."

### O sino que só a Clara ouve
- `q.clara.clara.1` CLARA: O toque vem do lado da estrada do sul. Da laje. Sempre de lá.
- `q.clara.elias.1` ELIAS: A Clara ouve sino? [pausa] Que toque? Seis, doze ou treze?

# Parte 7. O que hoje foge das regras

Levantamento feito no código atual, sem mudar nada. Os números de linha são de `game-source.html` no commit `f3717dd`.

## Quantos avisos o jogador recebe hoje

Um dia do jogo dura 12 minutos reais [R]. Hoje, nesse tempo, o jogo pode mostrar:

| Fonte | Frequência atual | Onde |
|---|---|---|
| Eventos da vila (sino, neblina, caravana, funeral, lobo, corvos) | um a cada 110 a 220 s, só na vila | linhas 8277–8341 |
| Sons de ambiente com aviso ("O sino toca. Sozinho.", "Corvos. Depois, nada.", "Um uivo longe. Ou perto.") | um a cada 70 a 150 s, em qualquer lugar | linhas 3719–3729 |
| Troca de tempo ("O tempo vira: …") | a cada 75 a 135 s | linha 3648 |
| Hora do dia (amanhecer, pôr do sol, noite) | três por dia | linhas 5719–5721 |

Somando, são de 15 a 25 avisos por dia do jogo, quase todos sem nome e sem gancho. A proposta aprovada é no máximo um aviso global por dia, sempre com pessoa e gancho [S]; o resto vira som sem texto.

## Avisos e mensagens: troca proposta

| Linha | Texto atual | Problema | Proposta |
|---|---|---|---|
| 3723 | O sino toca. Sozinho. Eles ouviram. | Sorteado a cada um ou dois minutos | Só som. O texto passa para o evento do sino com a Nina [S] |
| 3727 | Corvos. Depois, nada. | Comentário, sem fato | Só som |
| 3728 | Um uivo longe. Ou perto. | Comentário, sem fato | Só som. Na vila, o uivo passa a ser do lobo do Zeca, sem texto |
| 3648 | O tempo vira: (clima). | Aviso de sistema a cada dois minutos | Tirar. O clima já aparece no céu, no som e no HUD [R] |
| 3649 | Tempestade! Recolhe, recolhe! Vela acesa e porta fechada! | Voz de "a vila", exclamações | "O Elias tocou o recolher antes da hora. Os portões fecham." (só na primeira tempestade do dia) |
| 3650 | Céu limpo… fazia tempo. Hoje a vila respira. / Hoje eles não contam a gente. | Voz coletiva, sem pessoa | "O Amaro saiu de casa sem olhar para o céu." (raro, só depois de três dias fechados) |
| 5719 | Amanhece sobre o vale. As entidades recuam um passo. | Diário de sistema | Tirar o texto; amanhecer é luz e som |
| 5720 | O sol desce. A vila acende as velas. | Idem | "A Dália começou pela casa da viúva." (só nas três primeiras noites do jogo, para ensinar as velas) |
| 5721 | Noite. Fora dos sinos, é deles. | Idem | Tirar o texto |
| 5607 | A vila é sua para sobreviver. A névoa espera. | Frase de efeito | Tirar |
| 1995 | A vila viu. A vila lembra. | Genérico | Nomear quem viu: "A Joana viu. Até a tarde, a praça inteira sabe." |
| 6967 | Algo na névoa te alcançou. Luz, calor e descanso, ou volte. | Instrução de sistema | Manter como dica só na primeira vez |
| 8284 a 8302 | Os seis eventos da vila | Ver Parte 3, "Mensagens de hoje que são só ruído" | Substituídos pelos eventos aprovados [S] |
| 8264 | Dormiu sob a lona, fogo aceso. A névoa respeitou, desta vez. | Aceitável | Manter |
| 8261 | Você acorda com o fogo baixo — e olhos na névoa. Emboscada! | Exclamação de jogo | "O fogo baixou. Tem olhos na borda da luz." |

## Falas fora do tom no jogo base

| Linha | Quem | Texto atual | Problema | Proposta |
|---|---|---|---|---|
| 2469 | Orbelkampaxis | MEU. TUDO MEU. ATÉ VOCÊ, AGORA. | Grito; contradiz a main aprovada, em que o dragão não conta o afogado [M] | "Isso é meu. Aquilo é meu. [pausa] E você… você eu não contei." |
| 2472 | Orbelkampaxis | Já pagou uma vez. Não abuso da sorte, homenzinho. | Tom de vilão de desenho | "Uma vez. Eu aceito uma vez. Já foi." |
| 2473 | Orbelkampaxis | Oitocentas almas. Nem uma a menos. Ele conta. | Fala dele mesmo em terceira pessoa | "Oitocentas. Eu conto devagar. Não erro." |
| 2477 | Orbelkampaxis | Tributo aceito. Passe. E ouça: o bispo guarda a chave, eu guardo o resto. | Entrega a pista de bandeja | "Passe. [pausa] O bispo também guarda coisas. Mal." |
| 3098 | Orbelkampaxis | Meu... tudo... meu... | Grunhido sem conteúdo | "Isso estava no monte. [pausa] Devolva." |
| 4736 | A Benzedeira | Tu não és o primeiro que a lagoa devolve. Os outros tentaram sair. | Contradiz a main: ele é o único que passa [M] | "Vieste do vale, da água do Nevoeiro. Amarrado e vivo. Isso não acontece. Senta antes que alguém veja." |
| 2477, 2529 | Orbelkampaxis, a Druida | ...a floresta tem saída pelo rio. / ...eu guardo o resto. | Dão rota pronta; ninguém deve explicar | Trocar a rota explícita por um objeto no lugar (a Ymra dá um galho com musgo do rio) |
| 7156 | O Taverneiro | Sopa quente, cama no canto e notícia de graça. | Repete a fala do Tobias com outra voz | Usar `vila.tobias.dia.1` |
| 8310 | O Coveiro | Tu vieste. Poucos vêm. A vila anota isso num lugar que não é papel. | Frase de efeito | "Você veio. Pouca gente vem. Eu anoto. No papel mesmo." |
| 3265–3284 | Moradores sem nome | Vinte frases genéricas sorteadas | Ninguém diz quem fala; várias repetem o que os moradores com nome já dizem | Ver "Moradores sem nome" abaixo |
| 3286–3297 | Moradores sem nome | Falas de clima ("Sol no vale! Hoje a vila respira.", "Tempestade! Pra dentro, estranho, antes que o raio te conte!") | Exclamações, tom de cartaz | Ver abaixo |
| 5877 | Dois moradores conversando | "O sino tocou e ninguém saiu. Bom sinal." e outras três | Conversa genérica | Ver abaixo |

## Combate e interface

O alvo da interface é o de Demon's Souls [R, `docs/INTERFACE.md`], em que o jogo quase não comenta o combate. Estas frases quebram isso e devem sair ou virar som:

| Linha | Texto | Proposta |
|---|---|---|
| 6468, 3931 | CRÍTICO! | Tirar; só som e tremor |
| 6475 | FINALIZAÇÃO! | Tirar |
| 6473 | Pelas costas! | Tirar |
| 6480 | Postura quebrada — finalize! | Manter só como dica na primeira vez |
| 6482 | Riposte! | Tirar |
| 4504 | Terceiro golpe! | Tirar |
| 1931 | Aparou! Golpeie agora. | Manter só como dica na primeira vez |
| 8320, 8322 | (nome) entra em fúria — fase final! / (nome) respira fundo. O ritmo muda. | Tirar; a fase aparece no corpo e na música |
| fases de chefe | Não caio sozinho. Nunca caí. | Trocar pela fala de entrada do chefe (Parte 5) |

## Moradores sem nome

Hoje os moradores sem nome sorteiam vinte frases soltas [R, linhas 3265–3284]. A proposta é que cada uma passe a ser boato sobre uma pessoa com nome, para levar o jogador a ela.

| ID | Texto atual | Proposta |
|---|---|---|
| povo.boato.1 | Não olha pra névoa. Quem olha, ela olha de volta. | O Dinis diz que o lago olha de volta. O Dinis não sabe nadar, então ele sabe do que fala. |
| povo.boato.2 | Estranho aqui ou é morto ou é culpado. Qual dos dois é tu? | Você é o que a lagoa do Nevoeiro devolveu? A benzedeira desceu lá para ver. Voltou calada. |
| povo.boato.3 | A gente rezou. O céu fez que não ouviu. | O padre reza na porta da capela todo dia. A porta é a única coisa destrancada na vila. |
| povo.boato.4 | Não toca no sino. O sino chama eles. | O Elias toca o último toque pra contar quem falta. Ontem faltou um. |
| povo.boato.5 | Minha mãe dizia: porta fechada, vela acesa, boca calada. | A Dália acende as velas. Ela sabe qual janela apagou antes de ver. |
| povo.boato.6 | Tu veio de fora? Então tu já era. | O Rodrigo contou vinte saindo este ano e vinte e um voltando. Você é o vinte e dois? |
| povo.boato.7 | Não bebe a água do poço depois do sino. Não pergunta. | O Seu Tomé bebeu a água preta e sabe quando chove. Pergunta pra ele, não pra mim. |
| povo.boato.8 | O padre trancou a catedral. Deus ficou lá dentro com ele. | O cozinheiro dos ladrões serviu o banquete do bispo. Cem lugares. Ele não gosta de falar disso. |
| povo.boato.9 | O frio aqui não é frio. É a névoa encostando. | A viúva tem manta no baú. Empresta para quem treme. |
| povo.boato.10 | Ouviu? O sino tocou sozinho de novo. Corre pra dentro dos sinos. | A filha do ferreiro ouve sino que ninguém toca. O pai tapa a janela. |
| povo.boato.11 | O dragão conta o ouro de noite. Dá pra ouvir da montanha. | Neve não para no ombro do Covil. O Seu Tomé diz que alguém respira embaixo. |
| povo.boato.12 | Anão cobra alma, mas entrega fio. Justo é justo. | O Borin cobra caro e faz cara de roubo. Mas a lâmina dele não quebra. |
| povo.boato.13 | O Círculo Ancestral de noite não é lugar de gente. De dia, quase. | A mulher das pedras troca erva com a benzedeira sem as duas se verem. |
| povo.boato.14 | A druida fala com pedra. A pedra responde mais que o padre. | O padeiro assa um pão a mais desde que a filha foi para as pedras. |
| povo.boato.15 | Ogros desceram das colinas quando a estrada sumiu. | O Quim subiu até o abrigo do Colo da Forja uma vez. Diz que o fôlego acaba antes da estrada. |
| povo.boato.16 | Se ver olho demais no escuro, não conta quantos. Corre. | O Firmino diz que lobo testa três vezes. Na terceira não é teste. |
| povo.boato.17 | Casa apagada é casa entregue. Acende a vela. | Casa apagada é casa entregue. Quem disse isso primeiro foi a benzedeira de antes. Ninguém lembra o nome dela. |
| povo.boato.18 | O castelo caiu, mas a guarda continua de pé. Morta, mas de pé. | O Vasco conta as saídas de todo lugar. Do castelo ele diz que não tem nenhuma. |
| povo.boato.19 | Na floresta, luz acesa ou nem entra. | O Rui marcou cem árvores. Voltou contando cento e quatro. |
| povo.boato.20 | Quem sai volta sem nada. Quem insiste, volta sem nome. | Quem sai volta sem nada. A Zulmira sai e volta com cartas. Ninguém pergunta como. |

**Falas de clima dos moradores sem nome** (linhas 3286–3297): trocar as exclamações por uma frase curta com fato, uma por clima.

| Clima | Atual | Proposta |
|---|---|---|
| noite | Noite. Fica dentro dos sinos, estranho. | Noite. O Elias já tocou o último. |
| trevas de dia | Trevas em pleno dia. Isso não é tempo, é aviso. | Escureceu de dia. A Dália saiu acendendo as velas antes da hora. |
| vento | Esse vento apaga vela e coragem. Segura a tocha. | Vento leste. Apaga primeiro a janela da viúva. |
| chuva | Chuva molha até o osso. Depois o frio cobra. | Chuva. A Inês recolheu os panos e contou um a mais. |
| tempestade | Tempestade! Pra dentro, estranho, antes que o raio te conte! | Tempestade. Os portões fecham cedo hoje. |
| neve | Neve de novo. O caminho some e a perna pesa. | Neve. O Rui diz que o frio racha tronco sozinho. |
| limpo | Sol no vale! Hoje a vila respira. Fica um pouco, estranho. | Céu limpo. O Amaro saiu sem olhar para cima. |
| frio do jogador | Tu tá tremendo. Fogueira, já. Antes que a névoa te conte. | Você está tremendo. A fogueira da praça é de todo mundo. |
| confiança alta | Tu já é quase da vila. Quase. Não estraga. | Mantida |
| confiança baixa | A vila viu o que tu fez. A vila lembra. | Trocar por quem viu, como na linha 1995 |

**Conversa entre dois moradores** (linha 5877): trocar as quatro frases por diálogos de duas linhas que mencionam alguém com nome.

| ID | Proposta |
|---|---|
| povo.conversa.1 | "O Lázaro cavou ontem sem ninguém ter morrido." / "Então alguém vai." |
| povo.conversa.2 | "A Joana trançou nome novo na cesta." / "De quem?" / "Ela não diz." |
| povo.conversa.3 | "O que saiu da água lá no vale passou pela névoa e voltou com a roupa." / "Ninguém volta com a roupa." |
| povo.conversa.4 | "O Bento não pôs sal no pão hoje." / "Ele nunca põe. Desde a menina." |

## Contradições com a main quest aprovada

Já corrigidas nas fichas da Parte 5:

| Quem | Campo | O que dizia | Por que mudou |
|---|---|---|---|
| Dona Quitéria | história e segredo | Ela deixou o lume aceso; o afogado é o sétimo a sair da água | O lume é do Seu Tomé e a névoa devolve uma vez só [M] |
| Otávio | segredo | Ele deitou o afogado no píer | O afogado se soltou sozinho e o Seu Tomé acendeu o lume [M] |
| Davi | segredo | O nome do afogado está no livro com data do ano que vem | A main aprovada diz saída de anos atrás [M] |
| O Cobrador | dia | "Cláusula quarta: o sétimo acorda." | Mesma razão da Quitéria [M] |
| Dália | dia | "No verão a geleira canta." | O calendário do jogo não tem verão [R] |

## Contradições dentro do repositório

| Assunto | O que um texto diz | O que outro diz | Proposta |
|---|---|---|---|
| Há quanto tempo a névoa desceu | "Uma congregação que fugiu há cem anos"; a benzedeira dos sinos é "tataravó" da Quitéria (`barathrum-historia.md`) | Quarenta e seis tábuas, uma por ano, desde o ano em que a estrada sumiu (`35b`, `88f`); o Seu Tomé, de 78 anos, bebeu a água preta no segundo dia | Decidido em 21/12/2026: fica em aberto. Os dois números continuam no jogo, sem explicação. Nenhuma fala nova resolve a diferença. |
| Crianças de Salmoura | `CIDADES.md` diz que Lino e Marisa existem e que Dico, Tilde e Ivo vieram de outra branch | Uma nota antiga diz que o Lino foi trocado pelo Dico porque Lino é nome riscado na capela | As cinco ficam no roteiro. Se o Lino for nome de afogado, a Marisa pode ler o nome dele no mastro como o de outro menino, de outro ano. |
| Preço por estação | `89h-sistemas.js` usa primavera e verão | O jogo só tem inverno, degelo, colheita e estação das cinzas | Trocar as chaves no código quando houver o PR |

# Parte 8. Para a IA de voz

102 falas graváveis: uma de apresentação por personagem, as falas de entrada dos chefes e os sobrevoos de Orbelkampaxis. Uma fala por linha, em JSON Lines. O campo `id` vira o nome do arquivo de áudio; `notas` diz idade, tom, ritmo, pausas e pronúncia. `…` é pausa curta; `[pausa]` é pausa de um segundo ou mais. Nenhum serviço de voz foi escolhido.

```jsonl
{"id": "voz:vila.quiteria.apresentacao", "personagem": "Dona Quitéria, a Benzedeira", "texto": "Fala baixo. Eu ouço bem… [pausa] e não sou a única.", "notas": "mulher de 67 anos, voz rouca e gasta, quase sussurro sem soprar; calma de quem já enterrou muita gente. Nenhum medo na voz, só cuidado. Pronúncia: Quitéria (ki-TÉ-ria)."}
{"id": "voz:vila.elias.apresentacao", "personagem": "Elias Badalo, o Sineiro", "texto": "Fala do lado de cá! [pausa] O outro ouvido ficou lá em cima, com o sino.", "notas": "homem de 52 anos, corpo grande, voz forte e um pouco alta demais, como quem não se ouve bem. Cansaço por baixo da força. Pronúncia: Elias (e-LI-as)."}
{"id": "voz:vila.tome.apresentacao", "personagem": "Seu Tomé, o do Poço", "texto": "Senta aí na pedra. Ela não morde. [pausa] O poço eu não garanto.", "notas": "homem de 78 anos, voz fina e arranhada, com fôlego curto; ri por dentro, sem som. Sotaque do interior mais carregado que o dos outros."}
{"id": "voz:vila.borin.apresentacao", "personagem": "Borin, o Ferreiro", "texto": "Mão de quem nunca segurou martelo. [pausa] Tudo bem. Alguém tem que pagar.", "notas": "anão de 141 anos, voz muito grave e redonda, peito de forja; erres arrastados. Resmungo constante, sem raiva. Pronúncia: Borin (BÓ-rin)."}
{"id": "voz:vila.dwalin.apresentacao", "personagem": "Dwalin, o Ajudante", "texto": "Cuidado com a brasa. [pausa] E com o meu tio. Dos dois, a brasa é a mais mansa.", "notas": "anão jovem, voz grave mas ainda leve, rápida, com vontade de agradar. Pronúncia: Dwalin (DUÁ-lin)."}
{"id": "voz:vila.thrain.apresentacao", "personagem": "Thrain, o Velho", "texto": "Outro de pé. [pausa] Bom. Poucos ficam.", "notas": "anão de 268 anos, a voz mais grave e mais lenta do jogo depois do dragão; sopro de pedra no fim das frases. Pronúncia: Thrain (TRÁIN)."}
{"id": "voz:vila.ymra.apresentacao", "personagem": "Ymra, a das Pedras", "texto": "Espera o vento passar. [pausa] Pronto. Agora eu te ouço.", "notas": "mulher de 44 anos, voz média, firme e baixa, respiração audível entre frases. Pronúncia: Ymra (ÍM-ra)."}
{"id": "voz:vila.nuno.apresentacao", "personagem": "Nuno Curtume, o Cheiroso", "texto": "Não respira fundo. [pausa] E a gente se entende.", "notas": "homem de 39 anos, voz seca e áspera, sem calor, frases cortadas. Pronúncia: Nuno (NÚ-no)."}
{"id": "voz:vila.iria.apresentacao", "personagem": "Mestra Iria, a Parteira", "texto": "Está mancando da esquerda. [pausa] Senta.", "notas": "mulher de 48 anos, voz clara e prática, rápida, sem doçura e sem frieza. Pronúncia: Iria (i-RI-a)."}
{"id": "voz:vila.gaspar.apresentacao", "personagem": "Gaspar Mó, o Calado", "texto": "", "notas": "só respiração e ruído de mãos; nenhuma palavra. Na única fala do arco, a voz deve soar de outro homem: mais aguda e mais jovem que o corpo.", "efeito": "sem fala. Uma expiração longa pelo nariz e o som de farinha batida das mãos."}
{"id": "voz:vila.bento.apresentacao", "personagem": "Bento Forno-Frio, o Padeiro", "texto": "Quente agora, pedra amanhã. [pausa] Escolhe.", "notas": "homem de 61 anos, voz larga e quente, um pouco rouca de forno; tristeza escondida debaixo da pressa."}
{"id": "voz:vila.aldonca.apresentacao", "personagem": "Aldonça do Malte, a Cervejeira", "texto": "Prova antes de perguntar. [pausa] Pergunta antes de repetir.", "notas": "mulher de 36 anos, voz cheia e um pouco rouca, meio sorriso; quando a fala é mentira, ela cantarola duas notas antes."}
{"id": "voz:vila.rui.apresentacao", "personagem": "Rui Lasca, o Lenhador", "texto": "Fala andando. [pausa] Parado eu esfrio.", "notas": "homem de 33 anos, voz média e firme, fôlego de quem anda; frases curtas no ritmo do passo."}
{"id": "voz:vila.jeremias.apresentacao", "personagem": "Jeremias Cajado, o Pastor", "texto": "Devagar, Mimosa. [pausa] Você. Não a outra.", "notas": "homem de 55 anos, voz mansa e baixa, de quem fala mais com bicho que com gente."}
{"id": "voz:vila.teresa.apresentacao", "personagem": "Teresa do Arado, a Lavradora", "texto": "Se veio ajudar, ali. [pausa] Se veio olhar, mais pra lá.", "notas": "mulher de 41 anos, voz firme, um pouco ofegante de trabalho; sem cerimônia."}
{"id": "voz:vila.amaro.apresentacao", "personagem": "Amaro do Arado, o Lavrador", "texto": "Vai chover. [pausa] Se não chover, pior.", "notas": "homem de 38 anos, voz arrastada e desanimada, sem ser preguiçosa; suspira antes de falar."}
{"id": "voz:vila.martim.apresentacao", "personagem": "Martim Brasa, o outro Ferreiro", "texto": "Espada é com o anão. [pausa] Comigo é o que segura a casa em pé.", "notas": "homem de 46 anos, voz grave e dura, orgulho ferido no fundo; fala como quem bate prego."}
{"id": "voz:vila.lia.apresentacao", "personagem": "Lia Fagulha, a Aprendiz", "texto": "Essa lâmina é sua? Quem temperou? [pausa] Por que está torta?", "notas": "moça de 16 anos, voz clara e rápida, curiosa, sem timidez."}
{"id": "voz:vila.cosme.apresentacao", "personagem": "Cosme Fagulha, o Aprendiz", "texto": "Apostei em você. [pausa] Não morre até sexta.", "notas": "rapaz de 16 anos, voz leve e confiante, meio sorriso; o assobio vem antes da fala.", "efeito": "um assobio curto de três notas"}
{"id": "voz:vila.pipo.apresentacao", "personagem": "Pipo, Perna-Curta", "texto": "Tem recado? [pausa] Cobro uma casca de pão.", "notas": "menino de 8 anos, voz aguda e rápida, ofegante como quem chegou correndo. Gravar com ator ou voz infantil, nunca adulto imitando criança."}
{"id": "voz:vila.nina.apresentacao", "personagem": "Nina, Conta-Sinos", "texto": "Você é o quarenta e três. [pausa] Fica parado, que eu conto de novo.", "notas": "menina de 7 anos, voz baixa e séria, sem cantar as palavras; precisa, como quem dita conta. Voz infantil de verdade."}
{"id": "voz:vila.zeca.apresentacao", "personagem": "Zeca, dos Bichos", "texto": "Essa é a Duquesa. [pausa] Não pega nela.", "notas": "menino de 9 anos, voz miúda e protetora, fala baixo para não assustar o bicho. Voz infantil de verdade."}
{"id": "voz:vila.dalia.apresentacao", "personagem": "Dália, das Velas", "texto": "Sua sombra chegou antes. [pausa] Ela sempre chega.", "notas": "menina de 10 anos, sussurro claro e sem medo, como quem não quer acordar alguém. Voz infantil de verdade."}
{"id": "voz:vila.joana.apresentacao", "personagem": "Joana Cesta, a das Cestas", "texto": "Cesta boa segura até água. [pausa] Se você andar depressa.", "notas": "mulher de 34 anos, voz alegre e falante, riso curto no fim das frases; fica séria de repente quando fala de nomes."}
{"id": "voz:vila.ines.apresentacao", "personagem": "Inês do Véu, a Lavadeira", "texto": "Dá cá. [pausa] Essa mancha sai. A outra, não.", "notas": "mulher de 29 anos, voz suave e clara, contida; a tristeza aparece no cuidado das palavras, não em choro."}
{"id": "voz:vila.quim.apresentacao", "personagem": "Quim Meio-Copo, o Bêbado", "texto": "O portão estava fechado. [pausa] Eu sei. Eu estava lá. Pergunta pra qualquer um.", "notas": "homem de 45 anos, voz grossa e arrastada de bebida, mas cada palavra inteira; nada de soluço cômico."}
{"id": "voz:vila.lazaro.apresentacao", "personagem": "Lázaro Pá-Curta, o Coveiro", "texto": "Não mede. [pausa] Quem mede sou eu.", "notas": "homem de 50 anos, voz baixa e tranquila, com um sorriso que se ouve; respira como quem acabou de cavar."}
{"id": "voz:vila.dinis.apresentacao", "personagem": "Dinis Anzol, o Pescador", "texto": "Não bate o pé. [pausa] Eles contam.", "notas": "homem de 40 anos, voz baixa e paciente, quase murmurada, de quem não quer espantar peixe."}
{"id": "voz:vila.padre.apresentacao", "personagem": "Padre Anselmo, o Padre", "texto": "Confessa, filho. [pausa] A névoa escuta, mas eu escuto primeiro.", "notas": "homem de 57 anos, voz calma e culta, bem pronunciada, com cansaço de onze anos por baixo."}
{"id": "voz:vila.rodrigo.apresentacao", "personagem": "Rodrigo Tranca, o Guarda", "texto": "Nome, destino e hora de volta. [pausa] O terceiro é o que importa.", "notas": "homem de 35 anos, voz firme e militar, um pouco alta, segura demais para ser verdade."}
{"id": "voz:vila.vasco.apresentacao", "personagem": "Vasco, Sem-Senhor", "texto": "Segura mais baixo. O punho. [pausa] Vão te desarmar.", "notas": "homem de 42 anos, voz baixa e educada, sem pressa, de quem nunca precisa levantar a voz."}
{"id": "voz:vila.abel.apresentacao", "personagem": "Abel, da Estrada Morta", "texto": "De que lado você veio? [pausa] Não. De que lado você acha?", "notas": "homem de 60 anos, voz gasta e lenta, de muitas estradas, com um leve sotaque de fora do vale."}
{"id": "voz:vila.marta.apresentacao", "personagem": "Marta da Praça, a Feirante", "texto": "Olha com os olhos. [pausa] A mão custa.", "notas": "mulher de 37 anos, voz firme e rápida, de pregão, sem gritar."}
{"id": "voz:vila.amelia.apresentacao", "personagem": "Dona Amélia, a Viúva", "texto": "Entra. Senta. [pausa] Nessa não. Na outra.", "notas": "mulher de 63 anos, voz mansa e baixa, acolhedora, com uma firmeza súbita na última frase."}
{"id": "voz:vila.berta.apresentacao", "personagem": "Berta da Mó, a que fala por dois", "texto": "Ele não fala. Eu falo por dois. [pausa] Senta, come alguma coisa.", "notas": "mulher de 40 anos, voz rápida e calorosa, um pouco alta, que treme só na palavra \"ele\"."}
{"id": "voz:vila.clara.apresentacao", "personagem": "Clara Brasa, a Filha do Ferreiro", "texto": "Ouviu o sino? [riso curto] Desculpa. [pausa] Eu ouço sempre.", "notas": "moça de 19 anos, voz clara e frágil; o riso é uma respiração curta pelo nariz, seguida de constrangimento."}
{"id": "voz:vila.tobias.apresentacao", "personagem": "Tobias, do Sino Partido", "texto": "Pagou, sentou. [pausa] Não pagou, varre.", "notas": "homem de 49 anos, voz larga de balcão, simpática e calculista ao mesmo tempo."}
{"id": "voz:vila.firmino.apresentacao", "personagem": "Firmino, Velho-Faro", "texto": "Você pisa do calcanhar. [pausa] Todo bicho do vale já sabe.", "notas": "homem de 70 anos, voz rouca e baixa, com fungadas curtas antes de falar.", "efeito": "fareja duas vezes"}
{"id": "voz:vila.rosa.apresentacao", "personagem": "Rosa, do Outro Moleiro", "texto": "Remendo, dez cobres. [pausa] Verdade, não faço.", "notas": "mulher de 44 anos, voz seca e cortante, sem levantar o tom; mágoa de anos."}
{"id": "voz:vila.simao.apresentacao", "personagem": "Simão Duas-Cunhas, o Sócio", "texto": "Licença. [pausa] Desculpa. Licença.", "notas": "homem de 37 anos, voz muito grave e muito baixa, envergonhada; fala olhando para o chão."}
{"id": "voz:vila.bras.apresentacao", "personagem": "Brás, o Devolvido", "texto": "Você ia perguntar quem eu sou. [pausa] Eu também queria saber.", "notas": "homem de 31 anos, voz neutra e lenta, sem emoção aparente; olhar distante na voz, nunca sussurro de fantasma."}
{"id": "voz:vila.mateus.apresentacao", "personagem": "Mateus Vau, o Guarda do Sul", "texto": "Estranho não sai sem sino, sem luz e sem juízo. [pausa] Dos três, o juízo é o que falta.", "notas": "homem de 27 anos, voz jovem e séria, que tenta soar mais velha do que é."}
{"id": "voz:vila.calisto.apresentacao", "personagem": "Irmão Calisto, o Peregrino", "texto": "Bendita a pedra, bendito o pé. [pausa] Maldita a pressa.", "notas": "homem de 47 anos, voz cantada de reza, gentil e firme; fala como quem conta passos."}
{"id": "voz:vila.zulmira.apresentacao", "personagem": "Zulmira, Passo-Largo", "texto": "Anda comigo [pausa] ou fala depressa.", "notas": "mulher de 26 anos, voz ágil e um pouco ofegante, sempre em movimento; gravar com passos ao fundo."}
{"id": "voz:vila.davi.apresentacao", "personagem": "Davi, o Fugido", "texto": "Não grita. [pausa] Por favor. Não grita.", "notas": "rapaz de 22 anos, voz baixa, apressada e trêmula; respiração curta."}
{"id": "voz:vila.catarina.apresentacao", "personagem": "Catarina Dente-de-Ouro, a Chefe", "texto": "Chegou andando e com as mãos à vista. [pausa] Boa educação é rara.", "notas": "mulher de 38 anos, voz polida de professora, baixa e precisa; um brilho de ameaça no fim das frases."}
{"id": "voz:vila.nico.apresentacao", "personagem": "Nico Coruja, o Vigia", "texto": "Alto! Quem… [pausa] Ah. Já passou.", "notas": "rapaz de 18 anos, voz fina e rápida, que se corrige no meio da frase."}
{"id": "voz:vila.baltasar.apresentacao", "personagem": "Baltasar Panela, o Cozinheiro", "texto": "Prova. [pausa] Depois me diz o que falta. Sempre falta uma coisa.", "notas": "homem de 53 anos, voz redonda e afetuosa, um pouco fanha; voz de quem prova a comida enquanto fala."}
{"id": "voz:vila.duarte.apresentacao", "personagem": "Duarte, Sem-Pergunta", "texto": "…e não me conta de onde veio. [pausa] Sério. Não conta.", "notas": "homem de 44 anos, voz macia e baixa, que entra no meio de uma frase; olhar de avaliador na voz."}
{"id": "voz:vila.cobrador.apresentacao", "personagem": "O Cobrador, do Pacto", "texto": "Você não está na lista. [pausa] Interessante. Espere, deixe-me olhar de novo.", "notas": "idade indefinida, voz educada e seca de escrivão, sem pressa, quase gentil; nunca sobe o tom. Um leve arranhar de pena no papel no fundo."}
{"id": "voz:vila.nevoa.apresentacao", "personagem": "O Comerciante da Névoa", "texto": "O preço já estava certo [pausa] antes de você chegar.", "notas": "idade indefinida, voz suave e sem sotaque, perfeitamente calma; nenhuma respiração audível."}
{"id": "voz:salmoura.belmiro.apresentacao", "personagem": "Belmiro Três-Cascos, o Dono dos Barcos", "texto": "Catorze. [pausa] Ontem eram catorze também. Eu olho todo dia.", "notas": "homem de 58 anos, voz pesada e contida, de dono; conta baixinho entre as frases."}
{"id": "voz:salmoura.leocadia.apresentacao", "personagem": "Leocádia Conta-Certa, a Credora", "texto": "Nome completo. [pausa] É só para o caso de você voltar devendo.", "notas": "mulher de 49 anos, voz fria e educada, de quem já sabe a resposta; som de pena raspando papel ao fundo."}
{"id": "voz:salmoura.onofre.apresentacao", "personagem": "Onofre Pavio, o Faroleiro", "texto": "A luz não é para quem chega. [pausa] É para quem foi.", "notas": "homem de 70 anos, voz rouca de fumaça, lenta; entre as frases, um murmúrio de contagem quase inaudível."}
{"id": "voz:salmoura.rosalva.apresentacao", "personagem": "Rosalva da Rede, a Redeira", "texto": "Segura esta ponta. Assim. [pausa] Agora pode falar.", "notas": "mulher de 34 anos, voz prática e um pouco áspera, mãos ocupadas na voz."}
{"id": "voz:salmoura.zeferino.apresentacao", "personagem": "Zeferino Linha-Funda, o Pescador", "texto": "Baixo. [pausa] Ele está escutando a linha.", "notas": "homem de 37 anos, voz muito baixa, quase sussurro, sem tirar os olhos da água."}
{"id": "voz:salmoura.severo.apresentacao", "personagem": "Severo Fumaça, o Defumador", "texto": "Prova. [pausa] Se gostar, custa. Se não gostar, custou.", "notas": "homem de 45 anos, voz defumada e grave, negociante, sem simpatia."}
{"id": "voz:salmoura.benedita.apresentacao", "personagem": "Benedita Sal-Grosso, a Salineira", "texto": "Passa por cima do risco, não por dentro. [pausa] Isso. Então é gente.", "notas": "mulher de 52 anos, voz desconfiada e firme, que relaxa um pouco depois da última frase."}
{"id": "voz:salmoura.celestino.apresentacao", "personagem": "Celestino Torto, o Carpinteiro", "texto": "Essa tábua não. A outra. [pausa] Pronto, pode vir.", "notas": "homem de 41 anos, voz calma e metódica, de artesão; as batidas na madeira entram antes da fala.", "efeito": "duas batidas de nó de dedo em madeira"}
{"id": "voz:salmoura.ifigenia.apresentacao", "personagem": "Ifigênia das Velas, a Veleira", "texto": "Cuidado com o pavio. [pausa] Está secando, não está à venda.", "notas": "mulher de 29 anos, voz delicada e atenta, com medo contido; estala os dedos de leve quando mente."}
{"id": "voz:salmoura.otavio.apresentacao", "personagem": "Otávio Remo-Curto, o Barqueiro", "texto": "O canal velho sai no rio de Aldermere. A sua lagoa é outra água. [pausa] Já sabia, não sabia?", "notas": "rapaz de 27 anos, voz jovem e cansada, um pouco culpada; desvia o olhar na voz."}
{"id": "voz:salmoura.perpetua.apresentacao", "personagem": "Perpétua, a do Mastro", "texto": "Foi acidente. [pausa] Todos foram. Pode ler.", "notas": "mulher de 55 anos, voz plana e firme, sem lágrima; diz \"acidente\" com peso de reza."}
{"id": "voz:salmoura.domitila.apresentacao", "personagem": "Domitila do Caldo, a do Fogo", "texto": "Está molhado. Senta. [pausa] Depois a gente vê quem você é.", "notas": "mulher de 44 anos, voz quente e larga, maternal sem açúcar."}
{"id": "voz:salmoura.lino.apresentacao", "personagem": "Lino Escama, o Contador de Barcos", "texto": "Catorze. [pausa] Você não é barco. Mas pode contar.", "notas": "menino de 9 anos, voz clara e teimosa."}
{"id": "voz:salmoura.marisa.apresentacao", "personagem": "Marisa, das Tábuas", "texto": "Seu nome não está no mastro. [pausa] Ainda.", "notas": "menina de 7 anos, voz calma demais para a idade, sem tom de assombração; fala como quem lê em voz alta."}
{"id": "voz:salmoura.dico.apresentacao", "personagem": "Dico Nó-Cego, o Menino do Fumeiro", "texto": "Você cheira a lago. [pausa] Aqui todo mundo cheira a fumaça.", "notas": "menino de 9 anos, voz um pouco rouca de fumaça, direta."}
{"id": "voz:salmoura.tilde.apresentacao", "personagem": "Tilde, a que Põe a Mesa", "texto": "Você come? [pausa] Então são dez de novo.", "notas": "menina de 8 anos, voz séria e organizada, de quem cuida da casa."}
{"id": "voz:salmoura.ivo.apresentacao", "personagem": "Ivo Sem-Barco, o Mergulhador", "texto": "Quanto tempo você aguenta sem respirar? [pausa] Eu aguento o sino inteiro.", "notas": "menino de 10 anos, voz animada e ofegante, de quem acabou de sair da água."}
{"id": "voz:ferrugal.hilda.apresentacao", "personagem": "Hilda Escora, a da Cantina", "texto": "Turno da noite come primeiro. [pausa] Você é de que turno?", "notas": "mulher de 51 anos, voz grave e cansada, sem pressa e sem paciência."}
{"id": "voz:ferrugal.gorm.apresentacao", "personagem": "Gorm Turno-Longo, o Chefe do Turno", "texto": "Nome. Turno. [pausa] Se não tem os dois, sai do trilho.", "notas": "anão de 190 anos, voz de ferro, alta sem gritar, erres arrastados."}
{"id": "voz:seteselos.tiburcio.apresentacao", "personagem": "Tibúrcio Lacre, o Escrivão", "texto": "Assine aqui. [pausa] E aqui. E, por gentileza, aqui também.", "notas": "homem de 63 anos, voz fina e pedante, articulada demais."}
{"id": "voz:seteselos.vimeiro.apresentacao", "personagem": "Os Vimeiro, os que dormem fora (Adão)", "texto": "A dívida é nossa. [pausa] A noite também.", "notas": "homem de 40 anos, voz baixa e digna, sem pedir pena."}
{"id": "voz:seteselos.fianca.apresentacao", "personagem": "Joaquim Fiança, o Credor do Sino", "texto": "Não toque. [pausa] Ele não gosta de mãos novas.", "notas": "homem de 70 anos, voz suave e rica, com uma ponta de ciúme."}
{"id": "voz:ukhumar.oru.apresentacao", "personagem": "Oru, o que Esculpe os Mortos", "texto": "Homem molhado. [pausa] Fique de frente. Eu preciso ver o seu rosto inteiro.", "notas": "homem de 74 anos, voz profunda e muito lenta, com respiração pelo nariz; sem contrações."}
{"id": "voz:ukhumar.ilen.apresentacao", "personagem": "Ilen, a Aprendiz", "texto": "Desculpe. [pausa] Homem molhado, desculpe. Aqui a gente começa pelo nome.", "notas": "moça de 19 anos, voz viva e nervosa, que tenta soar solene."}
{"id": "voz:ukhumar.ama.apresentacao", "personagem": "Ama do Pigmento", "texto": "Um presente. [pausa] Agora você me deve uma conversa.", "notas": "mulher de 46 anos, voz calorosa e calculista, ritmo de feira."}
{"id": "voz:derradeira.custodia.apresentacao", "personagem": "Madre Custódia", "texto": "Entre. [pausa] Aqui ninguém pergunta como voltou. Só se ficou de pé.", "notas": "mulher de 81 anos, voz fina e muito firme, eco de igreja grande."}
{"id": "voz:derradeira.porteiro.apresentacao", "personagem": "O Porteiro", "texto": "Seja recebido. [pausa] Seja recebido.", "notas": "voz neutra, sempre igual, sem emoção; a repetição é exata, como gravação."}
{"id": "voz:derradeira.roda.apresentacao", "personagem": "O Homem da Roda", "texto": "", "notas": "", "efeito": "sem fala. O ranger da roda e uma expiração longa, igual à do Gaspar."}
{"id": "voz:derradeira.lenha.apresentacao", "personagem": "O Homem da Lenha", "texto": "Lenha. [pausa] Ela está com frio.", "notas": "homem de 60 anos, voz grave e distante, sem pressa, como quem fala do outro lado de uma porta."}
{"id": "voz:derradeira.heitor.apresentacao", "personagem": "Capitão Heitor", "texto": "Portão fechado? [pausa] Bom. Então ninguém entrou atrás de mim.", "notas": "homem de 44 anos, voz de quartel, rouca, com saudade que ele não admite."}
{"id": "voz:orbelkampaxis.sobrevoo.casas", "personagem": "Orbelkampaxis", "texto": "Uma… duas… três janelas escuras. [pausa] Casa apagada é casa entregue. Vocês mesmos escreveram isso.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "Três casas ou mais apagadas na mesma noite, em qualquer cidade"}
{"id": "voz:orbelkampaxis.sobrevoo.vila", "personagem": "Orbelkampaxis", "texto": "Os sinos estão no lugar. As velas, quase todas. [pausa] E há uma coisa andando lá embaixo que eu não contei.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "Primeira noite em que o afogado dorme dentro do anel da vila"}
{"id": "voz:orbelkampaxis.sobrevoo.salmoura", "personagem": "Orbelkampaxis", "texto": "O lago pagou de novo. [pausa] Eu nunca pedi o lago. Eles é que decidiram que o lago era meu.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "Dia 24 de cada ano, com o acordo de Salmoura de pé"}
{"id": "voz:orbelkampaxis.sobrevoo.salmoura.quebrado", "personagem": "Orbelkampaxis", "texto": "Uma tábua a menos no mastro. [pausa] Não faz falta. Eu nunca contei tábuas.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "Acordo de Salmoura quebrado"}
{"id": "voz:orbelkampaxis.sobrevoo.ferrugal", "personagem": "Orbelkampaxis", "texto": "Fumaça a menos na encosta. [pausa] O ferro continua lá dentro. Ferro não sai do monte por esfriar.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "A forja de Ferrugal apaga"}
{"id": "voz:orbelkampaxis.sobrevoo.seteselos", "personagem": "Orbelkampaxis", "texto": "Papel. Selo. Assinatura. [pausa] Eles acham que eu leio. Eu só peso.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "O contrato de Aurelia rasgado"}
{"id": "voz:orbelkampaxis.sobrevoo.ukhumar", "personagem": "Orbelkampaxis", "texto": "Ah. [pausa] Esse rosto eu conheço. Ela também sabia contar.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "A cabeça inacabada recebe um nome"}
{"id": "voz:orbelkampaxis.sobrevoo.derradeira", "personagem": "Orbelkampaxis", "texto": "Fecharam a porta para os que voltaram errado. [pausa] Para onde acham que eles vão, senão para mim?", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "A porta de Derradeira fechada"}
{"id": "voz:orbelkampaxis.sobrevoo.item", "personagem": "Orbelkampaxis", "texto": "Isso que você carrega tem o meu cheiro. [pausa] Pode ficar com ele por enquanto. Por enquanto.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "O jogador carrega um item do monte, comprado do Comerciante da Névoa"}
{"id": "voz:orbelkampaxis.sobrevoo.tres", "personagem": "Orbelkampaxis", "texto": "Três cidades acham que saíram da conta. [pausa] Ninguém sai da conta. Só muda de coluna.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "Três acordos quebrados"}
{"id": "voz:orbelkampaxis.sobrevoo.nome", "personagem": "Orbelkampaxis", "texto": "Você mexeu no que é meu. [pausa] Eu não esqueço o que é meu. Nem por um inverno.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis). raiva contida: a primeira vez que a voz endurece", "quando": "O afogado pega o próprio nome no monte"}
{"id": "voz:orbelkampaxis.sobrevoo.tributo", "personagem": "Orbelkampaxis", "texto": "Uma vez. [pausa] Eu aceito uma vez. Da próxima, eu cobro.", "notas": "Referência: a voz do ancião de Carmesim. Muito grave, velho, respiração longa antes de falar; calmo e cordial; ritmo lento; eco de montanha. Pronúncia: Orbelkampaxis (or-bel-KAM-pa-xis).", "quando": "O afogado paga o tributo no covil"}
{"id": "voz:chefe.guardiao.entrada", "personagem": "Guardião da Cripta", "texto": "Ninguém desce. [pausa] Ninguém sobe.", "notas": "voz cavernosa, abafada por elmo"}
{"id": "voz:chefe.capataz.entrada", "personagem": "Capataz Cego", "texto": "Turno incompleto. [pausa] Falta um.", "notas": "voz rouca de pó, ritmo de chamada"}
{"id": "voz:chefe.carcereiro.entrada", "personagem": "O Carcereiro-Mor", "texto": "Cela quarenta e um. [pausa] Ocupada.", "notas": "voz grave, metálica"}
{"id": "voz:chefe.bispo.entrada", "personagem": "O Bispo Oco", "texto": "Sente-se. [pausa] O banquete esfria.", "notas": "voz oca e solene, eco de nave"}
{"id": "voz:chefe.acidente.entrada", "personagem": "A primeira do acordo", "texto": "Você não está em mim. [pausa] Por quê?", "notas": "coro de vozes de mulher e de criança, quase em uníssono, molhado"}
{"id": "voz:chefe.turno.entrada", "personagem": "O Turno Perdido", "texto": "Quarenta e um. [pausa] Diz os nomes.", "notas": "coro de vozes graves de anão, batidas de martelo no compasso"}
{"id": "voz:chefe.selo.entrada", "personagem": "O Sétimo Selo", "texto": "Assinatura ausente. [pausa] Cobrança devida.", "notas": "voz de escrivão multiplicada, papel rasgando"}
{"id": "voz:chefe.sineiro.entrada", "personagem": "O sineiro que voltou duas vezes", "texto": "Toquei por você. [pausa] Quem é você?", "notas": "voz de homem com um sino rachado tocando junto"}
{"id": "voz:chefe.orbelkampaxis.entrada", "personagem": "Orbelkampaxis, o Avarento", "texto": "Finalmente uma coisa que eu não contei. [pausa] Chegue perto. Deixe-me ver.", "notas": "referência: a voz do ancião de Carmesim; ver Parte 4"}
```

# Parte 9. Textos de sistema

São os 3.893 textos que não são fala de morador com nome: avisos de mecânica, menus, nomes e descrições de item, placas, entradas do diário e do bestiário, receitas, tarefas pequenas e as falas antigas do jogo base (`game-source.html`). Todos foram lidos. A maior parte já segue as regras e fica como está; a lista abaixo é o que muda. No `ROTEIRO-INVENTARIO.md`, cada texto de sistema aparece como **revisto, mantido** ou aponta para esta parte.

## Regras do texto de sistema

1. **Descrição de item conta a história de quem usou**, em uma ou duas frases, como as do jogo já fazem bem ("Anel por anel, um ferreiro perdeu a vista."). Número, efeito e preço ficam fora da descrição, na linha de status.
2. **Aviso de mecânica é curto e sem exclamação.** O jogo não comemora: "Fisgou. Puxa.", nunca "FISGOU! E agora!".
3. **Dica de controle aparece só na primeira vez.** Depois, some.
4. **O combate não é narrado.** Crítico, finalização, riposte e fase de chefe aparecem no corpo, no som e na câmera, não em texto [R para o alvo, `docs/INTERFACE.md`].
5. **Placa, gravura e diário falam como quem escreveu**, não como narrador. Ninguém explica o acordo numa placa.
6. **Nada contradiz a main quest aprovada nem a cronologia em aberto.** Nenhum texto dá um número de anos que desminta o outro.

## O que fica como está

- Os textos de interior das casas da vila e de Salmoura (`88e`, `88f-vila-dentro`), da capela (`88d`), da chefe (`88f-acidente`), da terra arada, da lagoa e da laje (`79`, `80`), da estrada (`84`), da flora, do herbário, dos preparos e dos efeitos (`89c` a `89f`), do veneno (`89g`), das constelações (`89h`), do bestiário de `63-saber` e dos boatos de `76-gente`. Estão no tom certo e cada um aponta para uma pessoa ou um segredo.
- As descrições de armadura e arma do jogo base (linhas 2240–2254 e 10588–10597).
- A abertura narrada (linhas 6061–6075 e 9337–9351). "Ninguém lembra o ano" combina com a cronologia em aberto.
- As entradas do diário sobre o mundo (linhas 6206–6219) e as ruínas (9614–9629, 10482, 10504).
- Menus, botões, nomes de item, rótulos do HUD, mensagens de save e de opções. São rótulos, sem voz de personagem.

## Falas antigas do jogo base que contradizem a história

O jogo base ainda guarda conversas de antes do elenco novo. Não foi possível confirmar sem rodar o jogo se todas continuam alcançáveis; as que contradizem a main quest aprovada mudam de qualquer forma, para não voltarem por acidente.

| Linha | Quem | Texto atual | Proposta | Por quê |
|---|---|---|---|---|
| 2537, 3468, 4736 | A Benzedeira | Tu não és o primeiro que a lagoa devolve. Os outros tentaram sair. (com variações) | Vieste do vale, da água do Nevoeiro. Amarrado e vivo. Isso não acontece. Senta antes que alguém veja. | O afogado é o único que passa [M] |
| 2541 | A Benzedeira | Ninguém atravessou. Mas o Bispo guardava uma chave, e Orbelkampaxis guarda o resto. Talvez a porta não seja sair. Talvez seja descer. | Ninguém atravessou. O padre de antes escreveu que eles devolvem. Nunca escreveu para onde. | Entregava o plano inteiro; a pista agora é o livro do padre [M] |
| 2548 | A Benzedeira | Orbelkampaxis. Roubou os sinos fundidos, o ouro da catedral e três gerações de teimosos. | Orbelkampaxis. O que some do vale vai para o monte dele: sino, ouro, gente teimosa. Aceita tributo uma vez. Uma. | Os sinos marcam posse, não foram roubados [M] |
| 2572 | O velho do poço | Tentei. Acordei na lagoa com a boca cheia de lodo. Desde então conto os que saem de lá. Tu és o nono. Os outros oito... a casa vazia comeu. | Tentei sair uma vez. Acordei na fogueira sem a camisa. Desde então eu fico perto do poço. É mais perto de onde a gente devia estar. | O afogado é o único que sai da lagoa [M]; o Seu Tomé é quem o resgatou [M] |
| 2574 | O velho do poço | Leva comida pra ela e não entra. Quem entra, a casa guarda. É o acordo mais antigo da vila. | Leva comida pra ela e não entra. Quem entra, a casa guarda. É costume mais velho que eu. | "Acordo" passa a ser só o da câmara sob o poço [M] |
| 2605 | A Druida | É o acordo mais velho que existe. | É a troca mais velha que existe. | Mesma razão |
| 3477 | O Sineiro | Roubaram o badalo. Sem badalo, sino é só ferro. E ferro não espanta nada. Tá lá embaixo, na cripta. | O badalo sumiu. Sem badalo, sino é só ferro. E ferro não espanta nada. Dizem que está lá embaixo, na cripta. | Outra fala diz que "ninguém roubou" (2562); o Duarte diz que comprou e o badalo foi embora andando [R] |
| 2487 | O Ferreiro | O Bispo não pagou a última encomenda. Cem anos de juros. | O Bispo não pagou a última encomenda. Os juros eu já nem conto. | Cronologia em aberto: ninguém crava "cem anos" numa fala nova |

## Tarefas pequenas do jogo base

São as tarefas de buscar e entregar que já existem (linhas 7910–7987) [R]. Ficam, mas cada uma passa a ligar uma pessoa a um segredo ou a uma side quest.

| Linha | Quem pede | Texto atual | Proposta |
|---|---|---|---|
| 7910 | O Taverneiro | A lareira da taverna come lenha que nem o dragão come sino. Traz 3 lenhas e eu pago, ou ajuda de graça e a vila fica sabendo. | A lareira da taverna come lenha, e o Seu Tomé dorme no quarto dos fundos sem esquentar. Traz 3 lenhas e eu pago. Ou ajuda de graça, e a vila fica sabendo. |
| 7915 | O Taverneiro | Lobo rondou a porta ontem. Matou o cão do lenhador. Mata 2 lobos nos campos e a taverna dorme. | Lobos rondaram o curral do Jeremias ontem. Mata 2 nos campos. O de orelha cortada, não: esse é do menino. |
| 7925 | O Padre | Funeral sem cogumelo na sopa é funeral duas vezes. Traz 3 cogumelos pra família do moleiro. | Funeral sem cogumelo na sopa é funeral duas vezes. Traz 3 cogumelos para a família de quem a febre levou. (só na estação das cinzas, ligada ao evento da febre [S]) |
| 7941 | O Pescador | Minhas mãos tremem e a linha escapa. Pesca 3 peixes pra mim que eu pago melhor que a praça. | Minhas mãos tremem desde aquela fisgada. A linha escapa. Pesca 3 peixes pra mim que eu pago melhor que a praça. |
| 7978 | O Ferreiro | Gema bruta. Uma. Minha sobrinha casa na estação que vem e eu não vou de mão vazia. | Gema bruta. Uma. Vou cravar no cabo do martelo que o Dwalin ganha no dia em que bater certo. |
| 7931, 7935 | O Coveiro | Condenado anda no bosque… / Pira dos sem-nome precisa de 2 lenhas… | Mantidas. A pira passa a mostrar, no fim, um dos nomes novos dos condenados (Parte 5). |
| 7952, 7957 | A Benzedeira | Doença não espera estação… / Agora remédio pronto… | Mantidas |
| 7963, 7968 | A Druida | A pedra pede fruto, não ouro… / Um dos de tentáculo ronda o círculo… | Mantidas |
| 7973 | O Ferreiro | Forja com fome de minério… | Mantida |

## Avisos de mecânica e combate

| Linha | Texto atual | Proposta |
|---|---|---|
| 1920 | Guarda quebrada! | Tirar; o escudo cai e o som avisa |
| 1931 | Aparou! Golpeie agora. | "Aparou. Golpeie." Só na primeira vez |
| 1938 | CRÍTICO dele — (dano) | Tirar |
| 3931, 6468 | CRÍTICO! | Tirar |
| 3991 | (nome) levanta o braço — role! | "(nome) levanta o braço." Só nas três primeiras vezes |
| 4504 | Terceiro golpe! | Tirar |
| 6473 | Pelas costas! | Tirar |
| 6475 | FINALIZAÇÃO! | Tirar |
| 6480 | Postura quebrada — finalize! | "Postura quebrada." Só na primeira vez |
| 6482 | Riposte! | Tirar |
| 8108 | Estocada final! | Tirar |
| 8320, 8322 | (nome) respira fundo. O ritmo muda. / (nome) entra em fúria — fase final! | Tirar; a fase aparece no corpo e na música |
| 3817 | A tempestade apagou a tocha! | "A chuva apagou a tocha." |
| 6571 | O sopro de Orbelkampaxis! | Tirar; o som da inspiração já avisa |
| 6584 | Orbelkampaxis inspira — saia da frente! | "Orbelkampaxis inspira." Só na primeira luta |
| 6580 | Ninguém toca no meu monte! | "Isso é do monte." (fala do dragão; voz da Parte 4) |
| 6813 | Nível (n)! +2 pontos de atributo — tecla C. | "Nível (n). Dois pontos para distribuir na fogueira." |
| 7375 | Peixe sinistro! Olho demais, preço alto no mercado. | "Peixe sinistro. Olho demais. Na praça pagam bem por ele." |
| 7385 | FISGOU! E agora! | "Fisgou. Puxa." |
| 7387 | Demorou. O peixe levou a isca e a dignidade. | "Demorou. O peixe levou a isca." |
| 7399 | Gema bruta na pedra! Vale cobres de verdade. | "Gema bruta na pedra. Na praça vale cobre de verdade." |
| 7655 | Barulho! Vizinhos acordaram. | "Barulho. Acendeu uma vela na casa do lado." |
| 7150 | Lago sinistro ao leste. Peixe não morde. Coisa morde. | "O lago a leste. O Dinis pesca lá e não entra na água." |
| 7433 | Tu cheira a problema. Cova rasa pra gente assim, ouve bem. | Usar `vila.lazaro.chegada` |

## Textos de desenvolvedor que aparecem na tela

| Linha | Texto | Proposta |
|---|---|---|
| 11163, 11198 | M1 OPTIMIZED MASTER | Tirar da tela do jogador; deixar só no modo de teste |
| 11660 | BARATHRUM — profiler (F9) | Só no modo de teste |
| 11666 | sem amostras ainda — jogue alguns segundos | Só no modo de teste |
