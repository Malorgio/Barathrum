# Auditoria de itens

22/12/2026. Etapa 1 do redesign de armas e itens. O pedido completo está com Felipe; aqui fica só o resultado. Os dados saíram do jogo em execução, com o retrato de cada item.

**149 itens no jogo hoje:** 11 a manter, 101 a remodelar, 21 a substituir e 16 a remover. Fora da conta: três objetos de missão (chave do sacristão, erva amarga, badalo).

**Concept:** 283 objetos em 30 pranchas, em `previas/itens/folhas/`. Nada disso entrou no jogo.

## O que a auditoria achou

- **Uma garrafa para tudo:** os 12 preparos e o remédio têm o mesmo retrato, inclusive curativo, sopa, veneno e vela.
- **Armas sem acabamento:** as quatro lendárias e épicas e o facão são chapas lisas; mangual e alabarda têm metal sem textura.
- **Roupa que não aparece:** malha do sineiro, traje do caçador e manto de neve deixam o corpo igual ao dos trapos.
- **Três cortes de carne são a mesma malha** com outra cor, e a planta seca é igual à fresca.
- **Saque contra a regra:** o inimigo larga curativo, comida ou munição por sorteio, e chefe dá qualquer arma ou armadura do jogo. O pedido quer que o morto largue o que carregava, no estado em que estava. No chão, o saque é um cristal flutuante e brilhante.
- **Único à venda:** o Comerciante da Névoa vende as armas lendárias.
- **Raridade por cor** (comum a lendário) manda em preço e durabilidade. O pedido quer material e acabamento no lugar dela.
- **Moeda:** hoje são cobres e almas. O pedido quer prata.

## Decidido pela opção recomendada

- **Lumen é metal que emite luz, e a moeda é prata.** O pedido novo resolve a dúvida anotada em `RECRIACAO.md`, que propunha chamar a moeda de lúmen.
- **Taurelia segue escrita Aurelia**, como em `NOMES.md`.
- **Conjunto de armadura vira camadas:** roupa, acolchoado, malha e placa, combináveis.
- **Aço Rugl**, como no pedido; o povo continua Rugal.

## Armas (26)

| Hoje | Onde aparece | Decisão | Vira (prancha) | Por quê |
|---|---|---|---|---|
| Adaga | no chão da vila; receptador; começo do Ladrão | remodelar | Adaga de cinto (01) | — |
| Espada gasta | começo do jogo; ruína; forja | remodelar | Espada curta de milícia (02) | — |
| Machado de guerra | inimigo com nome; forja | remodelar | Machado de guerra (03) | — |
| Maça de ferro | baú da cripta; loja; forja | remodelar | Maça de flange (04) | — |
| Lança de milícia | no chão da vila; forja | remodelar | Lança de caça (05), Lança de guerra (05) | uma arma vira duas, com alcance e dono diferentes |
| Arco de caça | no chão da vila; ruína | remodelar | Arco curto de caça (06) | — |
| Besta pesada | cripta, mina e ruína; forja | remodelar | Besta pesada (06) | — |
| Funda de pastor | saque ao acaso | remodelar | Funda de pastor (06) | — |
| Foice | no chão da vila | remodelar | Foice de colheita (08) | — |
| Forcado de feno | no chão da vila | remodelar | Forcado de feno (05) | — |
| Machado de lenha | no chão da vila | remodelar | Machadinha de lenha (03) | — |
| Martelo de ferreiro | no chão da vila | remodelar | Martelo de ferreiro (04) | — |
| Pá de coveiro | no chão da vila | remodelar | Pá de coveiro (08) | — |
| Enxada | no chão da vila | remodelar | Enxada (08) | — |
| Bordão | no chão da vila; começo do Druida | remodelar | Bordão de peregrino (05) | — |
| Garrafa quebrada | no chão da vila | remodelar | — | o desenho é uma garrafa inteira; falta prancha da quebrada |
| Pedra na mão | no chão da vila; abertura | remodelar | Pedra de rio (06) | — |
| Tocha | no chão da vila | remodelar | Tocha de pinho (18), Tocha de pano e sebo (18) | — |
| Corrente de poço | no chão da vila; abertura | manter | — | a abertura depende dela |
| Lâmina do Bispo Oco | cripta; Comerciante da Névoa | substituir | Espada do fundador (29) | único à venda e em saque; chapa lisa |
| Machado do Carcereiro-Mor | chefe do castelo; Comerciante | substituir | Machado de duas mãos (03) | chapa lisa; vira arma de carcereiro, com dono |
| Lança do Vento Nevado | pico; Comerciante | remover | — | “a ponta nunca esquenta” é item mágico; chapa lisa |
| Garra de Orbelkampaxis | dragão; Comerciante | remover | — | “ainda conta ouro” é item mágico; chapa lisa |
| Mangual de guerra | ruína; forja | remodelar | Mangual (04) | metal sem textura |
| Alabarda da guarda | ruína; forja | remodelar | Alabarda (05) | metal sem textura |
| Facão do caçador | ruína; forja | remodelar | Facão de mato (01) | chapa lisa |

## Escudos (4)

Hoje não são itens: trocam por tecla, de graça, sem peso nem desgaste. Têm de virar objeto.

| Hoje | Decisão | Vira (prancha) |
|---|---|---|
| Broquel | remodelar | Broquel (09) |
| Escudo pequeno | substituir | Escudo de aquecedor (09) |
| Escudo grande | substituir | Escudo de pipa (09) |
| Escudo torre | substituir | Pavês de besteiro (09) |

## Armaduras inteiras (22)

| Hoje | Onde aparece | Decisão | Vira (prancha) | Por quê |
|---|---|---|---|---|
| Trapos de aldeão | começo do jogo | remodelar | Camisa de linho (11), Calças de lã (13) | peça única vira camadas |
| Couro curtido | celeiro; curtidor; começo do Guerreiro | remodelar | Gibão de couro (11) | — |
| Cota de malha | baú da cripta; forja | remodelar | Cota de malha (11) | — |
| Placa de cavaleiro | armário da masmorra; saque | substituir | Couraça (11), Grevas de placa (13), Manoplas de placa (12) | conjunto vira peças |
| Manto de pele | mata; inimigo com nome | remodelar | — | falta prancha do manto de pele |
| Couro reforçado | loja; mata | remover | — | repete a função do couro batido |
| Malha do sineiro | cripta | remover | — | no corpo é igual aos trapos; repete a cota de malha |
| Placa enferrujada | cofre do carcereiro | remover | — | ferrugem é estado de desgaste, não outro item |
| Armadura do Bispo Oco | cripta | substituir | Placa peitoral (11), Elmo fechado (10) | único precisa de dono e história |
| Couraça do ogro | campo sul | remover | — | couro de criatura sem ofício que o trabalhe |
| Traje do caçador da floresta | mata | substituir | Manto de viagem (11) | no corpo é igual aos trapos |
| Manto de neve | serra | substituir | Manto de viagem (11) | no corpo é igual aos trapos |
| Armadura acolchoada | abertura | remodelar | Gambeson (11) | — |
| Couro batido | curtidor | substituir | Brigantina (11) | — |
| Camisa de cota de malha | forja; saque | remover | — | repete a cota de malha |
| Gibão de peles | forja; saque | remodelar | — | falta prancha |
| Cota de escamas | forja; saque | remover | — | sem cidade que a faça |
| Peitoral | forja; saque | remodelar | Placa peitoral (11) | — |
| Armadura de talas | forja; saque | remover | — | sem cidade que a faça |
| Armadura de bandas | saque ao acaso | remover | — | sem cidade que a faça |
| Meia-armadura | saque ao acaso | substituir | Couraça (11), Manoplas de placa (12) | vira combinação de camadas |
| Armadura completa | saque ao acaso | substituir | Elmo fechado (10), Placa peitoral (11), Grevas de placa (13), Manoplas de placa (12) | vira combinação de camadas |

## Peças de roupa (27)

| Hoje | Onde aparece | Decisão | Vira (prancha) | Por quê |
|---|---|---|---|---|
| Capuz de lã | curtidor | remodelar | Capuz de lã (10) | — |
| Gorro de lã | feirante | manter | — | sem prancha |
| Chapéu de palha | feirante | remodelar | Chapéu de palha (10) | — |
| Coifa de malha | forja | remodelar | Coifa de malha (10) | — |
| Elmo de nasal | forja | remodelar | Capacete nasal (10) | — |
| Celada | forja; Comerciante | substituir | Elmo fechado (10) | — |
| Cachecol | feirante | manter | — | — |
| Gola de pele | curtidor | manter | — | — |
| Gorjal | forja; receptador | manter | — | falta prancha |
| Sininho de pescoço | Comerciante | substituir | Sino de mão (26) | “tine quando o ar muda” sugere magia |
| Ombreiras de couro | curtidor | remover | — | entra no gibão |
| Ombreiras de ferro | forja | remover | — | entra na placa peitoral |
| Cotoveleiras | forja | remover | — | entra nas manoplas |
| Braçadeiras de couro | curtidor | remodelar | Braceletes de couro (12) | — |
| Braçadeiras de ferro | forja | remover | — | entra nas manoplas |
| Luvas de lã | feirante | substituir | Luvas de trabalho (12) | — |
| Luvas de couro | curtidor | remodelar | Luvas de arqueiro (12) | — |
| Cinto de bolsas | curtidor | remodelar | Cintos das cidades (14) | — |
| Calças acolchoadas | curtidor | remodelar | Calças de lã (13) | — |
| Joelheiras | forja | remover | — | entra nas grevas de placa |
| Botas de pele | curtidor | manter | — | falta prancha |
| Botas de mateiro | curtidor; receptador | remodelar | Botas de viagem (13) | — |
| Capa de lã | curtidor | remodelar | Manto de viagem (11) | — |
| Capa de pele | curtidor | manter | — | falta prancha |
| Mochila de tábua | curtidor | manter | — | já tem modelo próprio nas costas |
| Sacola de linho | feirante | remodelar | Bolsa de ervas (14) | — |
| Alforje de mula | curtidor | manter | — | retrato igual ao da sacola |

## Consumíveis, plantas e materiais (70)

| Hoje | Onde aparece | Decisão | Vira (prancha) | Por quê |
|---|---|---|---|---|
| Pão | padeiro; taverna; saque | substituir | Pão preto (15), Pão branco (15) | — |
| Cantil de água | feirante; taverna; poço | remodelar | Água em odre (16), Cantil de couro (16) | — |
| Curativo | Mestra Iria; saque | remodelar | Curativo de linho (17) | — |
| Erva da benzedeira | benzedeira; mata | remodelar | Ervas dos biomas (17) | — |
| Flechas | forja; saque; casas | remodelar | Flecha de caça (07), Flecha de guerra (07), Flecha incendiária (07) | os tipos já existem como regra (tecla Y), sem desenho |
| Virotes | forja; receptador | remodelar | Virote (07), Virote pesado (07) | — |
| Pedras | saque | remodelar | Pedra de rio (06), Balas de funda (07) | — |
| Carne crua | caça | remodelar | Carne crua (15) | — |
| Carne assada | receita | remodelar | Carne crua (15) | mesma peça, assada; mesma malha hoje, só muda a cor |
| Carne defumada | receita; taverna | remodelar | Carne seca (15) | mesma malha, só muda a cor |
| Carne salgada | receita | remodelar | Carne seca (15) | mesma malha, só muda a cor |
| Sopa de peixe | receita; taverna | remodelar | Sopa em tigela (15) | — |
| Ração de viagem | receita; padeiro | remodelar | Ração de viagem (15) | parece caixa de presente |
| Remédio | Mestra Iria; receita | substituir | Antídoto amargo (17) | mesma garrafa verde |
| Armadilha | forja; receita | remodelar | Armadilha de caça (20) | — |
| Pelo de caça | caça | substituir | Lã (24) | forma sem leitura |
| Peixe do lago | pesca; feirante | remodelar | Peixe salgado (15) | — |
| Peixe sinistro | pesca | substituir | Concha de outro mar (28) | estranho por cor, não por história |
| Minério de ferro | mina; ferreiro | remodelar | Minério de ferro (25) | — |
| Gema bruta | receptador; Comerciante | remodelar | Pedras preciosas (24) | — |
| Erva medicinal | feirante | remover | — | repete a erva da benzedeira |
| Cogumelos | mata; feirante | manter | — | — |
| Frutos do bosque | mata; feirante | substituir | Maçã (15), Pera (15), Nozes (15) | — |
| Lenha | mata; feirante | remodelar | Lenha seca (18), Lenha molhada (18) | — |
| Sal | feirante | remodelar | Sal em bloco (24) | — |
| Pele inteira | caça | remodelar | Couro cru (25) | — |
| Pele rasgada | caça | remodelar | Couro cru (25) | vira estado da pele |
| Couro de urso | caça | remodelar | Couro curtido (24) | — |
| Presa | caça | remodelar | Dente de fera (25) | — |
| Gordura | caça; feirante | remodelar | Toucinho (15) | parece manteiga em caixa |
| Osso | caça | remodelar | Osso (25) | osso de desenho animado |
| Pena de corvo | corvos | remodelar | Pena (25) | — |
| Resíduo da névoa | criaturas; Comerciante | substituir | Fragmento que não aquece (28) | anéis girando em volta: lê como magia |
| Sino partido | chefe | manter | — | decidir com a recriação |
| Flor amarela rente ao chão | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Campânula roxa | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Flor branca entre as covas | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Folha serrilhada escura | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Folha larga e macia | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Talo oco de folha recortada | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Talo oco de folha recortada | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Cogumelo pardo em leque | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Cogumelo pardo em leque | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Raiz cinzenta e dura | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Lágrima âmbar no pinho | mata e brejo, no chão | remodelar | Resina e alcatrão (25) | — |
| Flor sem cor entre as pedras | mata e brejo, no chão | remodelar | Ervas dos biomas (17) | forma própria, malha crua |
| Fecha-cedo seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Mel-de-sino seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Branca-de-cova seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Amarga seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Pano-verde seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Salsa-d'água seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Salsa-do-afogado seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Orelha-de-viúva seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Orelha-fria seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Raiz-de-ferro seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Resina de pinho seca | receita | remodelar | Resina e alcatrão (25) | retrato igual ao da planta fresca |
| Pálida do Círculo Ancestral seca | receita | remodelar | Ervas dos biomas (17) | retrato igual ao da planta fresca |
| Chá de fecha-cedo | receita | remodelar | Chá de ervas (16) | mesma garrafa verde |
| Mel com cera | receita | remodelar | Unguento de banha (17) | mesma garrafa verde |
| Infusão de branca-de-cova | receita | remodelar | Chá de ervas (16) | mesma garrafa verde |
| Chá de amarga | receita | remodelar | Chá de ervas (16) | mesma garrafa verde |
| Curativo de pano-verde | receita | remodelar | Curativo de linho (17) | mesma garrafa verde |
| Caldo de salsa-d'água | receita | remodelar | Sopa em tigela (15) | mesma garrafa verde |
| Veneno de lâmina | receita | remodelar | Veneno de caça (17) | mesma garrafa verde |
| Sopa de orelha-de-viúva | receita | remodelar | Sopa em tigela (15) | mesma garrafa verde |
| Isca para fera | receita | remodelar | Carne crua (15) | mesma garrafa verde |
| Raiz-de-ferro moída | receita | remodelar | Especiaria (24) | mesma garrafa verde |
| Vela de resina | receita | remodelar | Vela de cera (18) | mesma garrafa verde |
| Pálida curada | receita | remodelar | Antídoto amargo (17) | mesma garrafa verde |

## O que as pranchas ainda não têm

- Os quatro estados de desgaste dos demais itens (prontos para espada, machado e adaga, na prancha 30), a versão de cada cidade e a vista em primeira pessoa.
- Ficha dos cinco itens únicos. As demais estão prontas: [armas](ITENS-ARMAS.md), [roupas](ITENS-ROUPAS.md), [consumíveis](ITENS-CONSUMIVEIS.md) e [diversos](ITENS-DIVERSOS.md).
- Prancha própria para garrafa quebrada, corrente, gorjal, gorro, cachecol, peles, mochila, alforje e cogumelo.
- **Custo no M1: não medido.** As peças da prancha são de alta resolução e não servem ao jogo como estão; cada uma precisa de versão reduzida e textura assada.
- Sons: nenhum baixado. O detalhe das matérias vem de foto CC0; a cor de base e a trama da malha são calculadas, e no jogo entram assadas em textura.
