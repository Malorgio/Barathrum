# O que falta fazer

**25/12: Felipe tirou itens da lista** (recriação total, céu e noite estrelada, entre outros) **e decidiu que não haverá missões, para sempre**. A lista que vale está em [CONTINUAR.md](CONTINUAR.md), "Lista de trabalho decidida por Felipe".

Lista viva, atualizada a cada etapa concluída. Um item só é marcado depois de testado no jogo; o que foi feito sem teste fica anotado ao lado. Os detalhes de cada frente estão nos outros arquivos de `docs/`.

Última revisão: 22/12/2026, na junção de tudo na `main` (comece por [CONTINUAR.md](CONTINUAR.md); as fases de cada frente estão em [FASES.md](FASES.md)). A anterior: 21/12/2026, depois de juntar a Aldermere por dentro (com a versão de Salmoura das dezesseis casas) ao merge de todas as branches e aos sistemas sem gráfico novo (89h-sistemas.js).

## Já feito nesta versão (V8)

- [x] Corpo, luz, território, névoa, inventário, gente com memória, comandos, abertura e HUD
- [x] Vila nova por fora: praça, ruas, seis portões, 30 casas
- [x] Estrada até Salmoura, com abrigos e sinos de curva
- [x] Salmoura por fora: palafitas, praça na água, farol, capela, barcos
- [x] Salmoura habitada: doze moradores, rotina, quatro bancas, preços anotados no diário, barco até a lagoa
- [x] Capela dos afogados por dentro, com a escolha da tábua sem nome
- [x] Som audível: mesa de saída com ganho e limitador
- [x] Ícone novo do app
- [x] Casa do Belmiro e casa da credora por dentro
- [x] Casas de ofício de Salmoura por dentro: fumo, sal, carpinteiro e velas
- [x] Flora no chão: doze espécies com colheita e rebrota
- [x] Herbário no bestiário: forma, nome, efeito e perigo, com três mestras

## Salmoura (`CIDADES.md`)

- [x] As outras dez casas de Salmoura por dentro
- [x] Crianças: Lino e Marisa
- [x] Escala das casas revista (planta +35%, pé-direito +25%)
- [x] Pés no chão em Salmoura (o corpo flutuava 67 cm)
- [x] Mais três crianças: Dico, Tilde e Ivo (da outra branch de Salmoura)
- [x] Chefe da capela: a mulher que todos chamam de acidente (`88f-acidente.js`). Testada no Mac em 21/12: acorda à noite, as fases 2 e 3 entram, ler um nome tira 6 tábuas e as velas apagam. Sair faz ela afundar, voltar acorda de novo, e a vitória fica no save. 40 FPS na luta
- [ ] Farol mais forte de muito longe à noite (depende da paleta de cor)

## Aldermere

- [x] Interiores das casas novas: 15 abrem (o armazém da caravana fica fechado, é portão de carroça)
- [x] Casas novas 20% maiores na planta e no pé-direito
- [x] Rotina: observado um dia inteiro (21/12). 0 rotas falhas e presos só momentâneos, depois de corrigir os apelidos repetidos entre as cidades e o portão do curral
- [x] Faixa de terra arada com borda reta a sudoeste, vista de cima
- [x] Casas antigas do moleiro, do ferreiro e a casa vazia abrem no próprio lugar, sem tela preta, com móveis do ofício e quem mora à mesa (21/12)
- [x] Taverna e cabana abrem no próprio lugar, sem tela preta; não trancam no sino (21/12)

## Outras cidades (`CIDADES.md`, `MAPA-COLOSSAL.md`)

- [x] Ferrugal: estrada, chão e cidade por fora (terraços, escada, trilho, elevador)
- [x] Ferrugal: gente e rotina dos turnos
- [x] Ferrugal: Casa do Turno e cantina por dentro, a galeria e o Turno Perdido
- [x] Ferrugal: o "pé a 41 cm" no m1050 era leitura falsa: o raio pegava a malha do vale, que ali é descartada no shader; o pé fica a 2–3 cm da estrada
- [x] Aurelia: estrada e chão (Garganta, Passo do Selo, Vale do Pasto)
- [x] Aurelia: a cidade murada (portão que fecha, praça, arcadas, Basílica de Aurelia, torres, câmbio)
- [x] Aurelia: a gente (dez moradores, guarda da noite, devedor no banco de fora)
- [x] Aurelia: a Basílica de Aurelia por dentro, o porão dos contratos e o Sétimo Selo (assinar ou quebrar)
- [x] Aurelia em Roma, fase 1: concept e planta, aprovados em 22/12 (`SETE-SELOS-ROMA.md`)
- [x] Aurelia em Roma, fase 2: trecho da via, segunda versão, aprovada em 22/12
- [x] Aurelia, fase 3: fórum completo na prévia, aprovada em 22/12
- [x] Aurelia, fase 4: a cidade inteira na prévia, aprovada em 22/12
- [ ] Aurelia: reduzir o peso da cidade (374 MB de texturas, até 1,6 milhão de triângulos por vista no chão)
- [ ] Aurelia: levar a cidade para o jogo na Planície da Cinza, quando o chão e a estrada da ilha estiverem prontos (`V8.nordeste.F`, `UX`, `UZ`)
- [ ] Aurelia: reescrever as falas que citam o chafariz seco (agora seis bicas correm e a sétima é seca)
- [x] Derradeira: estrada pela Fenda e pela Charneca, a cidade no morro, a gente da missa, a cripta dos sineiros e o Ambrósio (receber ou deitar)
- [x] Ukhumar: estrada pela Boca do Vento e pela Terra das Pedras em Pé, a mesa dos rostos, a gente do retrato, a quinta cabeça e o rosto sem dono (dar o rosto ou quebrar)

## Gente, rotina e noite nas cidades (fase 8)

- [x] Interiores visitáveis com quem mora neles: 19 casas de morador abertas nas quatro cidades, com móveis e o morador em casa à noite (21/12)
- [x] Casas das cidades: porta com tranca à noite e conversa com o morador dentro de casa (21/12)
- [x] Noite e névoa mudando a rotina de cada cidade: hora de medo por cidade, névoa fechada recolhe mais cedo (89h; testado no Mac em 21/12, depois de corrigir: só valia na vila e a rotina desfazia)
- [ ] Rosto de perto bom o bastante para conversa com câmera próxima
- [ ] Cabelo em mechas, rosto próprio dos anões, ferramenta por ofício

## Economia e caravana (fase 9)

- [x] Preço de cada praça por sobra, falta, estação e reputação, para todas as cidades (regra em 89h; cidades que ainda não existem entram como tabela; sem teste no Mac)
- [x] Caravana da estrada velha, entre a vila e Salmoura: horário em ciclo de três dias, frete de 37 cobres, 5 h de atraso na tempestade, 9 h de viagem, recusa sem dinheiro, assalto em 9% das viagens. Testada no Mac em 21/12. As outras cidades ainda não têm caravana
- [x] Barco subindo os rios entre a lagoa da vila e Salmoura, com maré, horário e frete (89h; rotas para Derradeira e Aurelia na tabela, esperando as cidades; sem teste no Mac)
- [x] Moedas locais: alma em Derradeira, crédito em Aurelia, presente em Ukhumar, com câmbio e save (89h). Testadas no Mac em 21/12: o câmbio aparece nas três cidades e 1 presente custa 25 cobres

## Nomes, telas e som (22/12/2026)

- [x] Nomes oficiais das cidades no jogo, no mapa, nos saves e nos documentos (`NOMES.md`)
- [x] Auditoria das telas, fase 1: 35 fichas com foto (`AUDITORIA-TELAS.md`)
- [x] Mapa sonoro, fase 1 (`MAPA-SONORO.md`)
- [x] Fichas das telas aprovadas por Felipe (22/12)
- [ ] Aprovação de Felipe para o mapa sonoro
- [x] Telas, fase 2: carregamento, título e passagem entre lugares (no jogo desde 22/12)
- [x] Telas, fase 3: HUD (22/12)
- [x] Telas, fase 4: mochila, mapas, diálogo, criação, origem e as outras telas (22/12)
- [x] Telas, fase 5: limpeza das HUDs antigas (22/12)
- [ ] Telas, fase 6: repetir a auditoria e medir o desempenho (em parte: falta medir na tomada e refazer as fichas listadas em `AUDITORIA-TELAS.md`)
- [ ] Desempenho: versões leves ao longe para moradores, serra e troncos, e sombra mais barata
- [ ] Câmera da morte não pode parar dentro de parede
- [ ] Som, fase 2: travessia de prova, com vídeo e áudio

## Interface fiel a Demon's Souls (`INTERFACE.md`)

- [ ] Ícones próprios, sem biblioteca
- [ ] Criação de personagem e escolha de classe
- [ ] Mochila
- [ ] Mapa
- [ ] Diálogo
- [x] Foto de conferência das telas de receitas e baú (21/12; prévias 85 e 86)
- [ ] Modelos melhores dos objetos que a tela mostra de perto (adaga, martelo, garrafa)

## Águas: mar, lago, lagoa e arredores (`AGUAS.md`)

- [x] 1. Auditoria das águas atuais, com prévia e custo (21/12; FPS no M1 por medir)
- [ ] 2. Superfície e física base: onda, espuma, transparência, empuxo, arrasto, correnteza
- [ ] 3. Natação e mergulho com animação completa, em primeira e terceira pessoa (feita na Lagoa da Revelação e no mar, 26/12; faltam rio, lago da vila e Salmoura)
- [ ] 4. Fôlego e oxigênio: barra visual, som e corpo, sem número
- [ ] 5. Lagoa da Revelação e tutorial do afogado sem texto
- [ ] 6. Lago da vila e Salmoura: palafita, píer, barco, pesca e noite
- [ ] 7. Rio, corredeira, brejo e cachoeira, com travessia e perigo próprios
- [ ] 8. Mar, maré e tempestade, com onda, correnteza e margem viva
- [ ] 9. Som real das águas por corpo d'água, hora, clima e profundidade
- [ ] 10. Auditorias, travessia completa e desempenho no M1

## Céus: nuvens, noite estrelada e constelações (`CEUS.md`)

- [x] 1. Auditoria do céu atual por hora e clima (21/12; estação e bioma por fazer; lua que atravessava a chuva corrigida)
- [x] 2. Ciclo do dia e luz casados com lampião e névoa: ciclo de 90 minutos em oito fases (31/12, `CEUS.md`; FPS no M1 por medir)
- [x] 3. Nuvem com corpo: camada, borda, sombra andando e tempestade (22/12; volume real e sombra casada com a forma do céu por fazer; FPS por medir)
- [ ] 4. Nublado, chuva e trovão com som real e atraso honesto
- [x] 5. Noite estrelada: Via Láctea, poeira estelar, lua com fase, estrela cadente (25/12; eclipse por fazer)
- [x] 6. Constelações do Barathrum nomeadas, com história e navegação (25/12, desenhadas no céu; morador que as aponta por fazer)
- [ ] 7. Céu estranho de pacto, contido e errado
- [ ] 8. Céu por bioma e cidade com assinatura própria
- [ ] 9. Som do céu gravado por clima, hora e lugar
- [ ] 10. Auditorias, ciclo completo e desempenho no M1

## A ilha (`MAPA-COLOSSAL.md`, seção 11)

- [x] Contorno desenhado, orla contínua, baía de seixo ao sul, cordilheira ao norte, ilhas de fora (22/12)
- [x] Mar até 1 km da costa, com corrente e névoa no fim; som gravado de praia, rochedo, mar aberto e gaivota (22/12)
- [ ] Felipe aprovar o contorno e as fotos (prévias 85 a 95)
- [ ] Nomes: a ilha, a baía, o mar de dentro, o braço, a cauda, a ria, as três ilhas de fora
- [ ] Mapa da Província (`89n-mapa.js`) ainda não mostra a costa
- [x] Ambiente das terras novas: chão de fotografia, mata, rochedos, cordilheira e seis ruínas (aprovado por Felipe e no jogo em 22/12; `previas/ilha-ambiente/LEIA.md`)
- [ ] Nomes das seis ruínas; árvore de folha larga; tom da árvore entre perto e longe
- [ ] Medir FPS e tempo de carregar com o ambiente novo (o arquivo foi de 21 para 30 MB)
- [ ] Gente, bicho e motivo de ir nas terras novas
- [ ] Barco no mar (hoje só se nada, perto de 2,7 m/s)

## Montanhas e horizonte (`HORIZONTE.md`)

- [x] Fase 1: auditoria com fotos, fichas e defeitos (falta medir FPS com uma cópia só do jogo)
- [x] Aprovação do Felipe: nomes, vale de referência, referências e caminho técnico (20/12)
- [x] Fase 2, norte: crista desenhada e falas (prévia 58 aprovada em 21/12)
- [x] Fase 2, sul: paredes do vale da estrada; prévia 60 e nomes aprovados (21/12)
- [x] Fase 3: vale do Rio Frio em malha própria com textura, mata, rio e cachoeira (prévias 62 a 64)
- [ ] Vale do Rio Frio: aprovar as prévias; construir o mirante na muralha norte; medir FPS com uma cópia só no M1
- [ ] Fases 2 a 8: silhueta desenhada, vale suíço, rocha, neve, vegetação e água, luz e clima, LOD e desempenho

## Modelagem (`POLIGONOS.md`)

- [ ] Primeiro plano: mãos, armas, escudos, tocha, ferramentas (10%)
- [ ] Itens e móveis (15%)
- [ ] Estrada, campos e natureza
- [ ] Masmorra, ruína e megálito
- [ ] Ogro e criaturas da névoa
- [ ] Reauditoria antes e depois

## Botânica e alquimia (`BOTANICA.md`)

- [x] Bíblia da flora aprovada
- [x] Fases 3 e 4: doze espécies no chão, com lugar, estação, hora, colheita e rebrota
- [x] Fase 5: herbário no bestiário (forma, depois nome, depois efeito); aprender por livro e por erro fica para depois da fase 7
- [x] Fase 6: preparos. Testados no Mac em 21/12: sem conhecer a planta não se prepara; perto do fogo seca e faz o veneno; longe do fogo, não
- [x] Fase 7: efeitos com toxicidade e contraindicação; isca, vela e pálida completadas como regra em 89h (sem teste no Mac)
- [x] Fase 8: veneno com testemunha. Testado no Mac em 21/12: a lâmina rende 3 golpes de 2/s por 6 s, e o morador cortado na frente de alguém baixa a confiança em 1 e espalha a notícia
- [ ] Fases 9 e 10: auditoria

## Paleta e filtros de cor (`COR.md`)

- [ ] Aprovar a bíblia de cor
- [ ] Fases 3 a 10: aplicar por bioma, hora e clima; trocar as cores de raridade

## Kit modular de arquitetura (`KIT-MODULAR.md`)

- [x] 1. Estudo das referências, com ficha do padrão herdado e do que fica de fora
- [ ] 2. Biblioteca de texturas PBR com fonte, licença e crédito (parede de prova feita com materiais procedurais provisórios; fotos CC0 por baixar)
- [ ] 3. Peças do kit com relevo, encaixe e colisão
- [ ] 4. Lineup pobre, média e rica, comparado com o concept
- [x] 5. Rua e praça enlameadas com mercado, carroça, poça e lampião (21/12; texturas procedurais provisórias; FPS não medido)
- [ ] 6. Vila da neblina montada com o kit
- [ ] 7. Cinco cidades com identidade própria
- [x] 8. Indoor, rotina e noite trancada (feito pelos PRs #19, #24 e #25)
- [ ] 9. Auditorias de bugs, polígonos, cor, licença e desempenho no M1

## Testes e auditorias (fase 10)

- [ ] 30 FPS sustentados na praça da vila ao meio-dia (hoje entre 28 e 31)
- [ ] FPS medido no Mac em 21/12, janela na frente, meio-dia e qualidade m1: vila 21, Ukhumar praça 47,5, chegada 47,7, Boca do Vento 24,9, Pedras em Pé 32,3, Derradeira 25,1, Aurelia 27. A vila ficou abaixo dos 28–31 de antes; repetir com a máquina fria
- [ ] Sessão longa com a máquina quente
- [x] Controle (gamepad): completo, incluindo mapa, diário, bestiário e cinto por Select + direcional (89h; sem teste no Mac)
- [x] Toque: joystick, botões, arrastar para olhar e toque duplo para rolar (89h; sem teste no aparelho)
- [x] Travessia completa entre cidades: as cinco estradas percorridas de ponta a ponta por robô, sem bloqueio, depois de corrigir a água invisível do rio na estrada de Ukhumar (21/12; resultado em `docs/MAPA-COLOSSAL.md` §10)
- [x] Salvar e voltar no meio das cinco estradas e dentro das casas das cidades (21/12, depois de corrigir o limite do save)
- [ ] FPS da travessia com a máquina fria e a janela na frente

## Repositório

- [x] Levar a V8 para a `main`
- [x] Registrar a origem do ícone em `CREDITOS.md` (gerado por IA; ferramenta não informada)

## Sistemas sem gráfico novo (21/12/2026, 89h-sistemas.js)

- [x] Fôlego debaixo d'água como regra: ar cai, som avisa, corpo cobra. Testado no Mac em 21/12: o aviso toca a partir de uns 20 s, aos 28 s o ar acaba, a estamina zera e a vida cai; ao subir, para de cair. Só vale na Lagoa da Revelação: `V8.lagoaY`, que o 89h lê para o caso de quem nada, não existe
- [x] Constelações nomeadas com história e rumo como dado e regra (desenhar o céu continua pendente em CEUS.md)
- [x] Desempenho sem mudar o visual: a lógica de morador longe roda em 1 de cada 3 quadros. Medido no Mac em 21/12: longe da vila, 107 de 161 quadros poupados; perto, nenhum

## Roteiro e texto do jogo (21/12/2026)

- [x] Roteiro completo em `docs/ROTEIRO.md`: mundo, main quest, 25 side quests, 22 eventos globais, ficha e falas de cada morador, diálogos das quests
- [x] Inventário dos 5.243 textos do jogo com destino de cada um em `docs/ROTEIRO-INVENTARIO.md`
- [x] Falas para gerar áudio em `docs/voz/falas.jsonl` (102 falas com id, personagem e notas de voz; sobrevoos de Orbelkampaxis com a voz do ancião de Carmesim como referência)
- [x] Texto trocado no código: falas do elenco, avisos globais (no máximo um evento por dia na vila, sempre com nome), combate sem gritos, falas antigas que contradiziam a main quest, condenados renomeados (sem teste no Mac)
- [x] Cronologia em aberto por escolha: 46 anos pelas tábuas, cem pela história, sem explicação
- [ ] Mecânicas novas dos eventos globais e das side quests (gelo, cesta, sobrevoos do dragão): estão no roteiro, ainda não no código
- [ ] Gerar os áudios a partir de `docs/voz/falas.jsonl`
- [x] Cidades construídas depois do roteiro: conferido em `docs/CONFERENCIA-ELENCO-CIDADES.md` (21/12). Nenhum nome bate: 4 fichas casam com um morador, 5 são parciais e 4 faltam
- [ ] Aplicar a conferência: renomear os 4 que casam, ajustar o roteiro nos 5 parciais, criar Tibúrcio, Homem da Roda, Homem da Lenha e Capitão Heitor (decisão de cânone: muda falas e áudio)

## Recriação total (22/12/2026, [RECRIACAO.md](RECRIACAO.md))

Suspende a conferência do elenco, as mecânicas do roteiro e os áudios, listados acima.

- [ ] 1. Documento de recriação: rascunho guardado ([RECRIACAO-FASE1.md](RECRIACAO-FASE1.md)). **Frente abandonada por Felipe em 26/12; não retomar sem ordem**
- [ ] 2. Corpos e animação, com prova em vídeo a 30 FPS no M1
- [ ] 3. Sistema jogável: atributos, perícias, classes, talentos, sobrevivência, perturbação e HUD
- [ ] 4. Bestiários, ecossistema marinho, pesca e coleta
- [ ] 5. Catálogo e economia
- [ ] 6. Main quest, um ato por vez
- [ ] 7. Montarias, fogueiras, morte e renascimento
- [ ] 8. Auditoria final, com veto
