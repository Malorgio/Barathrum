# BARATHRUM

> Vai continuar o projeto? Comece por [docs/CONTINUAR.md](docs/CONTINUAR.md). Todas as fases que faltam: [docs/FASES.md](docs/FASES.md).

RPG 3D dark fantasy de navegador. Uma vila medieval rural, sem magia, cercada
por entidades na névoa que raptam quem tenta sair. O misticismo é crença,
medo e superstição — nenhum feitiço.

**Versão atual: V8** (20/12/2026). O que mudou está em [V8](#v8-corpo-luz-território-e-abertura), no fim deste arquivo; o que falta, em `docs/PENDENCIAS.md`.

## Jogar

Baixe o repositório inteiro e abra `index.html` no navegador (sem servidor e sem internet).
Texturas, modelos e sons ficam em `mac/app/dados/`: o `index.html` sozinho, sem essa pasta, não abre o jogo. Funciona em desktop e celular.

O progresso salva sozinho no navegador (localStorage): ao reabrir, a tela
inicial mostra **Continuar**; **Novo jogo** apaga o save (pede confirmação no
segundo toque).

**Transferir o save entre aparelhos:** na tela inicial, **Exportar save**
baixa um arquivo `barathrum-save-AAAA-MM-DD-HHMM.json` (e copia o código,
para colar numa nota ou arquivo `.txt` se preferir). Leve esse arquivo para
o outro aparelho/navegador (WhatsApp, e-mail, cabo…), abra o jogo lá e toque
em **Importar save**, escolhendo o arquivo. Se já houver um save naquele
aparelho, o jogo pede confirmação no segundo toque antes de substituir;
arquivo inválido ou corrompido é recusado sem apagar o save atual. Depois
de importar, é só tocar em **Continuar**.

- **WASD** mover · arrastar o mouse gira a câmera · **clique/J** atacar
- **Espaço** rolar · **Shift** correr · **E** usar/falar/descansar
- **Q** cura rápida (gesto vulnerável, consome curativo/erva) · **R** troca de arma
- **M** mapa em pergaminho (não pausa o perigo) · **F** mirar (lock-on) · **G** aparar (parry/riposte)
- **Tab/I** mochila: armas, armaduras, consumíveis, raridade, durabilidade, carga
- **1** comer · **2** beber · **3** curativo · **4** tocha
- No celular: joystick, botões ATACAR/ROLAR/USAR/CURA/MAPA/MOCHILA/APARAR/ARMA/COMER e arrastar p/ câmera

## A história

Eles não nos prendem. Eles nos devolvem. Você acordou junto à fogueira de uma
vila que a névoa fechou: dentro do anel de sinos, seguro; fora, o mundo
apodreceu — mina abandonada, catedral sitiada, ogros nas colinas e as formas
de tentáculo e olho demais que os aldeões chamam de "os de fora". A história
completa está em `barathrum-historia.md` (documento do projeto).

## O mundo

- **A vila** — zona segura dentro do anel de sinos: nenhum inimigo entra, e
  moradores só reagem se provocados. Casas, capela, poço, plantação, celeiro,
  ferreiro. A benzedeira, o sineiro e o velho do poço têm pedidos sombrios.
- **Arredores vastos e zonas hostis** — bosque morto, campos do sul, lago
  maior, caminho longo, ruínas afastadas. Ao cruzar para uma zona hostil, os
  inimigos dela aparecem (nunca na cara); ao voltar à vila, recuam na névoa.
  **Ogros** lentos de clava esmagadora (fracos contra projétil e pelas costas)
  e **tentaculares** alienígenas — um agarra e puxa, um maior guarda a borda
  da névoa como mini-chefe.
- **Cripta da Capela** — entrada ao lado da capela. Lâmina-armadilha, caixões,
  o Guardião da Cripta e a chave do sacristão. Atalho de volta à capela.
- **Mina Abandonada** — boca da mina a oeste. Fosso, sino-armadilha, o Capataz
  Cego. Atalho pelo poço de ventilação.
- **Igreja de St. Cuthbert** — ao norte, barricada e cercada pelas entidades.
  Porta principal (chave) ou brecha no vitral. Bancos virados, vitrais
  quebrados, ondas do cerco, torre do sino, ligação com a cripta e o
  **Bispo Oco** no altar.

## Sobrevivência — frio, luz, fome, dor

Quatro pilares, mais sede: o frio da névoa treme o corpo longe do fogo; a
escuridão é de verdade e a tocha é recurso que consome e protege; a fome
enfraquece; ferimento sangra, manca e dói até curar. Clima muda (névoa,
vento frio, chuva fina, noite fechada) e o terreno importa: lama, plantação
alta que esconde, calçamento que faz barulho, ponte que range, água rasa e
funda (nadar gasta stamina; afogar mata), cinza, espinhos, encosta e abrigo.

## Armas e armaduras

19 armas: adaga, espada, machado, maça, lança; arco, besta e funda com
munição contada; e improvisadas rurais — foice, forcado, machado de lenha,
martelo, pá, enxada, bordão, garrafa quebrada, pedra na mão, tocha e corrente
— que quebram com o uso. Quatro armaduras (trapos, couro, cota de malha,
placa) trocam proteção por agilidade de golpe, rolamento e stamina.

## Desenvolvimento

`game-source.html` é a fonte; `build.py` embute o Three.js e gera o
`index.html` (código) e `mac/app/dados/*.js` (texturas, modelos e sons):

```sh
python3 build.py
```

Protótipo indie com geometria procedural — atmosfera acima de modelo.

## Mundo gigantesco e sistemas

Além da vila segura: **castelo em ruínas** explorável com masmorra de celas e o
Carcereiro-Mor, **vale com rio e ponte**, **floresta densa** onde a luz importa,
**montanhas nevadas** de frio extremo, **Círculo Ancestral** (círculo druídico: oferenda
por cura/bênção; de noite, zona hostil) e o covil de **Orbelkampaxis, o
Avarento** — dragão lendário sobre o tesouro roubado, que aceita tributo uma
vez e fica furioso se pegarem do monte. Fogueiras secundárias viram ponto de
renascimento e servem para melhorar vida/fôlego/dano com almas e reparar gear.

**Anões ferreiros** na vila (Borin e os seus): reparam, melhoram e vendem por
almas. **Inventário** completo com raridade (Comum→Lendário), durabilidade de
todas as armas/armaduras, **loot** que cai dos inimigos (chefes garantem raro+)
e **penalidade de morte**: derruba um consumível recuperável onde caiu ou, sem
consumível, arma e armadura deterioram. Combate com hit-stop, partículas,
lock-on, parry/riposte, IA que cerca e recua ferida, diálogos profundos com
escolhas com benzedeira, sineiro, velho do poço, Borin e a druida.

## Expansão 2 (2026-12-19)

- **Crosshair** que segue o mouse (muda em inimigo/interagível/arma de tiro;
  central no mobile) e clique mira no cursor.
- **Tocha na mão** (tecla T ou botão): chama animada, luz que acompanha,
  vento/chuva afetam, entidades recuam. Arma de duas mãos/arco: a tocha vai
  para o cinto com luz menor.
- **Inventário em grade estilo Diablo 2**: itens ocupam 1×1 a 2×3, arrastar
  e soltar (toque seleciona e move no mobile), clique duplo equipa/usa,
  tooltip com atributos e durabilidade, cinto de consumíveis, posições salvas.
- **Menu principal**: Continuar, Novo Jogo (dois toques), Como Jogar,
  Configurações (volume, qualidade, sensibilidade, inverter eixo, números de
  dano) e Créditos, com a vila viva atrás. Configurações persistem.
- **Abertura narrada** (voz grave do navegador + legendas, pulável) e
  **onboarding** prático: andar, câmera, correr ao poço, rolar, tocha,
  atacar, mapa, mochila, cura — uma dica por vez, objetivo: a benzedeira.
  Rever em Como Jogar; quem tem save pula.
- **Combate**: combo de 3 golpes, pesado carregado (segurar clique/J ou K),
  bloqueio com stamina (botão direito/B), backstab, quebra de postura e
  finalização, finta e combo dos inimigos, chefes com fases, números de dano
  opcionais.
- **Céu estrelado** com Via Láctea e lua com halo; clima fecha o céu.
- **Casas detalhadas e habitadas**: quatro casas entram (porta na frente),
  interior com mesa, cama, fogão, baú e morador; **lore em doses** de NPCs,
  objetos e placas, registrada no **diário** (tecla L ou botão DIÁRIO).
- **Loading** elegante nas transições outdoor↔indoor, com nome do lugar e
  fragmento de lore.
- **Fogueira** com interface própria: descansar, melhorar, reparar,
  cozinhar e comer, sair.
- **Vila viva**: crianças, galinhas, cachorro, gato, mercado, conversas,
  fumaça nas chaminés, sino das horas, velas à noite.
- **Som ambiente** sintetizado por lugar e clima, sem arquivos externos.
- **Terreno poligonal com relevo** consistente entre visual e gameplay.

## Clima que influencia, dados e bestiário

- **Clima de verdade**: névoa densa, vento frio, chuva, tempestade (raio, trovão, povo e bichos recolhem), neve (acumula, cansa, pegadas), noite fechada, céu limpo estrelado (entidades recuam, povo respira, preços caem) e calmaria — com transições suaves e HUD discreta com direção do vento.
- Chuva enfraquece tocha e fogueiras expostas, molha e gela, lama escorrega; vento empurra flechas, deita a chama e apaga velas; névoa reduz visão e detecção, mas as entidades avançam; clima muda preços e reparo dos anões. Benzedeira e druida fazem previsão do tempo no diálogo.
- **Dano em dados**: cada arma rola seus dados a cada golpe (adaga 1d6, espada 1d8+2, machado 1d12, besta 2d6…), crítico em rolagem máxima, falha crítica rara; tooltip mostra os dados e os números de dano mostram a rolagem. Armadura reduz depois da rolagem.
- **Acerto 1d20 vs CA**: modificadores de arma, força, costas, riposte, clima, luz, terreno, dor/fome/frio contra a Classe de Armadura do alvo (armadura + agilidade + escudo). 20 natural é crítico, 1 natural erra feio. Vale para jogador, inimigos e chefes; a conta aparece nos números de dano (`14+3=17 vs CA 15 — acertou`).
- **Status de vida do alvo**: ao mirar ou travar mira, nome, estado (Saudável / Levemente Ferido / Ferido / Perto da Morte), CA e barra fina; o corpo também mostra — sangue, mancando, inclinação.
- **Bestiário** (toque em **B** ou pelo diário **L**): 12 criaturas com silhueta, lore, onde vive, fraquezas, CA e dano em dados; não avistadas são sombra com `???`. Preenche ao avistar/derrotar e persiste no save.
- **Hostis com nome**: condenados com nome e epitáfio ("Tomás, o que tentou sair"), ogros e tentaculares nomeados pelo povo, chefes com história — nome aparece ao mirar e no bestiário.

## Hora do dia e geometria (2026-12-19)

- **Ciclo de dia completo** (12 minutos reais por dia): madrugada, amanhecer,
  manhã, meio-dia, tarde, entardecer e noite. Sol nasce no leste e se põe no
  oeste, lua faz o caminho contrário; cor e intensidade da luz, céu, névoa,
  exposição e sombras acompanham a hora. Estrelas e Via Láctea só à noite.
- **Relógio discreto** na HUD e no mapa (com arco do sol/lua). Sino toca às
  06h, 12h, 18h e 00h. Jogo novo começa às 06:45; descansar na fogueira
  avança o tempo (de noite, acorda às 06:36). O save guarda a hora.
- **Aldeões com rotina**: trabalho de dia, mercado ao meio-dia, roda da
  fogueira no fim da tarde, recolhimento à porta de casa à noite e na
  tempestade; velas fortes à noite e fracas de dia; crianças recolhem,
  galinhas dormem, corvos só de dia.
- **Perigo maior à noite**: entidades avançam, inimigos detectam e atacam
  melhor, tentaculares ganham bônus, o Círculo Ancestral só é hostil à noite; de dia
  a luz ajuda o seu acerto e o frio alivia ao meio-dia. O clima conversa com
  a hora (névoa no amanhecer/entardecer, "noite fechada" vira calmaria às 7h).
- **Indoors sem vazamento**: casas, cripta, mina, catedral, masmorra e covil
  mantêm iluminação própria de vela/tocha em qualquer hora — ao meio-dia lá
  dentro continua escuro.
- **Personagens elaborados**: corpo articulado com cabeça (capuz, cabelo,
  barba, lenço, chapéu de palha), tronco em camadas (túnica, colete,
  avental, peitoral), braços com manga e mão, pernas com bota, cinto com
  fivela e bolsa, capa/manto com caimento. Anões baixos e largos, de barba
  trançada e avental de couro; aldeões variados; chefes com silhueta própria
  (mitra do Bispo, chifres do Guardião, venda do Capataz, chaves do
  Carcereiro); ogros e tentaculares com detalhes próprios. Pernas dos
  aldeões acompanham a marcha.
- **Casas fiéis à vila medieval**: enxaimel completo (vigas, diagonais,
  empena triangular), térreo de pedra ou sobrado avançado em algumas,
  telhado de palha em camadas com rolo na cumeeira, chaminé de pedra com
  pote de barro, janela pequena com caixilho e portinhola, porta baixa com
  dobradiças de ferro, quintal cercado com portão, horta em canteiros,
  caminho de pedras, varal ou colmeia, lenha e barris. Capela com alpendre
  e arco; forja e celeiro coerentes. Geometrias reaproveitadas por cache e
  cercas/hortas instanciadas para manter a performance.
- **Design system Carmesim** (github.com/Malorgio/Carmesim/tree/main/interface)
  aplicado à HUD e a todas as interfaces: tokens de obsidiana, bronze gasto,
  carmesim profundo como único foco, osso para leitura e aço como cor fria;
  tipografia Cinzel/Alegreya Sans (com fallback serifado/sans do sistema);
  botões de placa de ferro com calor no hover, um principal por tela;
  painéis sem moldura dentro de moldura, barras, campos, sliders e
  interruptores do sistema, movimento sem quique e respeito a
  `prefers-reduced-motion`.

## Sobrevivência sandbox, SPECIAL, economia e crime

- **Trilha ambiente sintetizada por lugar/hora/clima**: corvos, grilos à
  noite, fogo estalando, cães ao fundo, murmúrio de povo na praça e na
  taverna.
- **Vila estruturada**: praça do mercado, Taverna do Sino Partido (entrável,
  povo, sopa, dormir, informação), igreja, lago sinistro, cemitério cercado
  por bosque adentrável, montanha — mapa legível.
- **Exploração limitada por condições**: sem captura automática; longe da
  vila a borda cobra em luz, frio, fome, sede e cansaço. Preparado (tocha,
  roupa, comida, água, descanso), você vai mais longe. Entidades são perigo,
  não muro invisível.
- **Peso e carga**: cada item tem kg; capacidade por Força; sobrecarga
  afeta movimento, stamina e golpe. Cansaço (fatigue) com consequências.
- **SPECIAL** (tecla **C**): Força, Percepção, Resistência, Carisma,
  Inteligência, Agilidade, Sorte + perícias derivadas; afeta 1d20,
  sobrevivência, diálogo/preço e loot; XP e nível com pontos para distribuir.
- **Classes** no novo jogo: Guerreiro, Ladrão, Bardo, Bruxo, Druida — bônus
  de SPECIAL/perícia, equipamento inicial, habilidade e reação do povo.
  Sem magia de combate do jogador: bônus são de ofício e conhecimento.
- **NPCs fixos com função**: anões ferreiros (conserto/venda, estoque rotativo
  a cada 2 dias com aviso), benzedeira (cura doenças, vende curativos),
  taverneiro, Padre Anselmo, coveiro, pescador.
- **Doenças**: febre da névoa, infecção de ferimento, mal do pântano, tosse
  do cemitério — sintomas e modificadores; benzedeira cura.
- **Comerciante da Névoa**: evento global anunciado por sino e aviso, lugar
  sorteado, itens raros, fica até o dia seguinte e some; mexe nos preços.
- **Economia**: pescar (lago/rio, minigame de tempo), minerar (mina/montanha,
  desgaste), colher (plantação/bosque). Mercado na praça com quadro de
  preços, setas de tendência, estoque e câmbio flutuante por oferta, clima,
  hora e eventos. Moeda: **cobres** (10 almas → 95 cobres; 105 cobres →
  10 almas). Peso limita quanto carregar para vender.
- **Sua cabana**: cama (dormir avança o tempo e restaura), baú de itens
  (guardar/retirar, resolve o peso), fogãozinho, mesa e vela. Save persiste.
- **Arrombamento e carma**: casas trancadas à noite podem ser forçadas
  (furtividade de Agilidade/Percepção); barulho acorda, confiança cai,
  milícia patrulha. Carma visível na tela de personagem afeta preços,
  serviços, entidades e sonhos; ajudar/doar sobe o carma.
- **Assassinato**: matar aldeão testemunhado gera julgamento e prisão na
  masmorra da montanha, sem equipamento (baú da prisão), contagem de 2 dias
  para o ritual de entrega a Orbelkampaxis. Fuga por sobrevivência (pedra
  solta, frio, escuridão), suborno do guarda ou o ritual em desvantagem.

## Créditos de assets (CC0)

Texturas PBR otimizadas (512px, embutidas no HTML único; cópias em
`assets/` para o repositório), todas **CC0**:

- **Poly Haven** (polyhaven.com): `medieval_blocks_05` (pedra das
  construções, com normal map), `wood_planks_grey`, `thatch_roof_angled`,
  `brown_mud`, `clay_plaster`, `snow_02`.
- **ambientCG** (ambientcg.com): `Fabric087` (tecido), `Leather037` (couro).

Fontes registradas para o futuro, **não utilizadas** por exigirem
conta/licença/pagamento por asset: Fab (fab.com) e Sketchfab — incluindo
"PBR Medieval Tavern Assets" (Reyhue), modelo pago da Sketchfab Store com
marcação NoAI; o espírito foi recriado com geometria própria e texturas CC0.

## Evolução V5 — missões, eventos, estações e caça

- **Missões encadeadas por NPC** (2 etapas cada, com escolha de recompensa:
  cobrar em cobres ou ajudar e ganhar carma): taverneiro, Padre Anselmo,
  coveiro, pescador, benzedeira, druida do Círculo Ancestral e Borin. Interaja em
  "Trabalho — [nome]"; o objetivo aparece no HUD ("o que pesa").
- **Eventos do mundo**: sino que toca sozinho, neblina espessa, caravana
  (estoque cheio e preço caindo por um dia), funeral no cemitério (participar
  dá carma), lobo faminto entrando na vila e corvos subindo do bosque.
- **Estações** (6 dias cada): inverno, degelo, colheita e estação das cinzas
  — afetam clima, preços do mercado, rendimento da colheita e o frio.
  A estação aparece no HUD do clima.
- **Caça e sobrevivência profunda**: cervos e coelhos fogem, javalis e lobos
  atacam; matar dá carne crua e pelo. Receitas na tecla **X** (carne assada,
  sopa, remédio que cura doença, ração de viagem, armadilha). **5** come do
  kit, **6** usa remédio, **Z** arma armadilha, **V** monta acampamento
  (2 lenhas: fogo, lona, descanso — com risco de emboscada fora dos sinos).
- **Combate**: novos inimigos por região (Afogado do Rio, Raiz Viva, Cão da
  Névoa, Mineiro Oco, lobos e javalis nas zonas), chefes com fases
  (ritmo, fúria e reforços na fase final), moveset por família de arma
  (estocada final da adaga, perfuração da haste, peso do mangual) e armas
  novas: mangual, alabarda e facão do caçador.
- Save guarda kit, missões, abates e último evento; saves antigos migram.

## Evolução V6 — imersão (2026-12-19)

Prioridade máxima: **imersão**. HUD discreta no design system do Carmesim,
som real, escala, luz, NPC vivo, clima e hora — nada que quebre a imersão.

- **HUD sem números**: vida em orbe de sangue líquido (estilo Diablo),
  stamina/frio/fome/sede/cansaço/tocha em barras finas visuais. Números só
  em telas de detalhe (inventário, personagem).
- **Bússola de missão** (Oblivion/Skyrim): barra no topo com N/L/S/O
  deslizando com a câmera, diamante do objetivo ativo (tamanho/opacidade =
  distância, sem número), ícones de lugares próximos conhecidos.
- **Relógio solar**: arco com sol de dia e lua à noite, fase do dia e clima
  em texto, sem hora numérica.
- **Menu Dark Souls/Diablo**: título monumental, itens sem caixa, foco com
  diamantes carmesim. Tipografia embutida (subset WOFF2, OFL): **Cinzel**
  (títulos/lugares), **Alegreya** (diálogo/lore/narração), **Alegreya Sans**
  (HUD).
- **Personagens articulados**: esqueleto com ombro/cotovelo/pulso, quadril/
  joelho/tornozelo, cintura e pescoço; proporções humanas, rosto com
  sobrancelha/nariz/boca/orelha, mãos com dedos, roupa com dobras; animação
  orgânica (balanço de quadril/ombros, braços com atraso, respiração,
  peso ao parar/virar, capa reagindo).
- **Criação de personagem**: nome, sexo, altura, porte (magro/normal/forte/
  pesado), rosto, cabelo, barba, pele — prévia 3D girando. O corpo impacta
  o SPECIAL (porte/altura → Força/Resistência/Agilidade; presença →
  Carisma), mostrado antes de confirmar e somado à classe.
- **SPECIAL vivo**: Endurance = vida total + stamina (+ resistência a
  frio/doença/cansaço); Luck = raridade/quantidade de loot, baús, pesca,
  mineração, colheita e crítico; Charisma desbloqueia ações sociais.
- **Árvores de skills** (tecla **K**): combate, sobrevivência, social,
  ofício e furtividade; nós com pré-requisito, pontos por nível, efeitos
  reais, save persiste.
- **Social rico**: ações de Charisma em diálogo (persuadir, negociar preço,
  pedir informação, apaziguar, intimidar, seduzir informação na taverna)
  com teste 1d20 visível; ramos profundos por NPC que abrem com
  carisma/classe/carma/conhecimento, com memória do que foi dito;
  interações forçadas com teste: persuadir o guarda do portão sul,
  convencer a milícia, negociar com o Comerciante da Névoa, acalmar a praça.
- **Sobrevivência lenta e justa**: fome/sede/frio descem devagar (nada de
  DayZ acelerado); status leve/moderado/grave aplicam −1/−2/−4 em jogadas
  físicas e sociais, mostrados na tela de personagem e no diálogo.
- **Armas**: tabela por arma (dado de dano, velocidade, alcance, stamina,
  crítico, DPS) no tooltip; animação própria por família (adaga baixa e
  rápida, espada em arco, machado pesado, mangual girando, haste
  estocando, arco tensionando, besta carregando, escudo bloqueando);
  arco/besta detalhados na mão e nas costas, aljava visível, munição por
  tipo (comum/pesada/incendiária/envenenada, tecla **Y**), queda de
  projétil, recuperação de flechas/virotes, som real de corda e impacto.
  Mangual, alabarda e facão do caçador com modelo e loot nas ruínas.
- **Áreas estilo Neverwinter Nights 1**: vila/praça, bosque/cemitério,
  lago, campos, montanha, ruínas, castelo, vale, Círculo Ancestral, floresta e
  interiores; postes com sino marcam acessos, transição mostra o nome do
  lugar, save guarda área e posição.
- **Mapas desenhados**: **M** alterna regional (área atual detalhada, ruas
  sinuosas, NPCs importantes, objetivo) e global (vale inteiro, áreas,
  acessos, posição); pergaminho com relevo, rio, bosque, construções,
  nomes caligráficos e rosa dos ventos.
- **Mundo**: caminhos sinuosos de pedra gasta (pedras faltando, poças,
  lama, mato), catedral monumental (agulhas, rosácea, contrafortes,
  arbotantes, nave alta com feixes de vitral, sino com eco), seis ruínas
  novas com lore/loot/guardião (torre caída, aqueduto quebrado, mosteiro,
  aldeia queimada, círculo de pedras menores, ponte partida), campos
  abertos com capim alto balançando no vento, vaga-lumes/poeira/cinzas,
  vinheta contida.
- **Sprites de inventário**: ícone pintado por item (arma, armadura,
  comida, poção, material, chave, flecha), grade Diablo 2 mantida.
- **Narração épica e sombria**: texto reescrito, voz grave e lenta com
  pausas dramáticas, legenda cinematográfica em Alegreya.
- **Performance (Mac M1)**: culling por distância/área, no máximo 10 luzes
  dinâmicas próximas, sombras mais leves, qualidade adaptativa que desce
  e sobe suavemente. Conteúdo e visual preservados.
- **Save completo**: autosave, continuar, exportar/importar, migração de
  saves antigos; aparência, classe, SPECIAL, skills, carma, missões,
  economia, hora, estação, área e munição persistem.

### Som real — gravações CC0 (Freesound)

Trilha ambiente e efeitos substituídos por gravações reais, loops sem
emenda, otimizados e embutidos no HTML. Todas **Creative Commons 0**:

- Fogo: kyles, "fire small campfire crackling" — freesound.org/people/kyles/sounds/637523/
- Corvo: Mish7913, "Hooded Crow: Cawing" — freesound.org/people/Mish7913/sounds/741366/
- Grilos: KikeVilaplana, "Night ambience with crickets" — freesound.org/people/KikeVilaplana/sounds/436528/
- Cães ao longe: IENBA, "Distant Dogs" — freesound.org/people/IENBA/sounds/820267/
- Vento: florianreichelt, "Strong Wind" — freesound.org/people/florianreichelt/sounds/459981/
- Chuva: SoundDesigner0101, "Rain ambience" — freesound.org/people/SoundDesigner0101/sounds/765980/
- Murmúrio de povo: aisselles, "French Bar Ambience" — freesound.org/people/aisselles/sounds/722659/
- Sino: craigsmith, "Short Bell Tolls" — freesound.org/people/craigsmith/sounds/479985/
- Água: JoelMcDaniel, "Water Flowing Down Creek Stream" — freesound.org/people/JoelMcDaniel/sounds/829672/
- Passos: simonjeffery13, "Gravel Footsteps 1" — freesound.org/people/simonjeffery13/sounds/750797/
- Espada: JohnBuhr, "Sword_Clash" — freesound.org/people/JohnBuhr/sounds/326868/
- Trovão: billgrip, "Long Rumbling Thunder" — freesound.org/people/billgrip/sounds/151447/
- Arco: saturdaysoundguy, "Arrow Loose and Flyby" — freesound.org/people/saturdaysoundguy/sounds/394180/
- Besta: Ali_6868, "Crossbow Firing and Hitting Target" — freesound.org/people/Ali_6868/sounds/384919/
- Impacto de flecha: JoeDinesSound, "ARROW_WOOD_IMPACT" — freesound.org/people/JoeDinesSound/sounds/534956/

Restam sintetizados apenas sons sem gravação licenciável adequada:
interface, dano no corpo, efeitos de entidade/magia e goteira interior.
Fontes Cinzel, Alegreya e Alegreya Sans: SIL Open Font License (OFL),
subset embutido.

## V7 — Ambiente, Personagens, UX/UI, Áudio, Luz e Performance M1 (2026-12-19)

Aplicação conjunta dos MASTER PROMPTS de Felipe (ambiente AAA,
personagens/animação, UX/UI, direção de áudio, lighting/cinematografia
e performance Apple M1), adaptada com honestidade ao Three.js/web.

### Ambiente — território, não parque temático
- Cadeia montanhosa monumental em 3 camadas de silhueta com perspectiva
  atmosférica manual (névoa própria por camada), abertura ao sul.
- Marcos colossais inalcançáveis: Torre do Sino Caído (janela acesa),
  O Vigia de Pedra ajoelhado a leste, Aqueduto dos Mortos quebrado,
  Portal do Sul. Fascínio pelo inalcançável, escala que humilha.
- Identidade por território: planície de cinza com capim seco
  instanciado, bosque verde-negro, lago frio, encosta da montanha,
  Círculo Ancestral, pátio da catedral. Árvores de cinza, agulhas de pedra,
  afloramentos — silêncio, vazio e distância como composição.
- Vistas compostas: arcos de saída emolduram catedral/vale/planície/
  bosque; Claustro arruinado e Mirante do Vigia com lore; gargantas
  claustrofóbicas nos caminhos de montanha/castelo/bosque.
- Feixes de luz cinematográficos e brasas distantes à noite.

### Personagens e armaduras D&D 3.0
- 12 categorias com modelo próprio (não troca de cor): acolchoada,
  couro, couro batido, camisa de malha, gibão de peles, escamas,
  malha, peitoral, talas, bandas, meia-armadura, completa (grande
  elmo, sabatões, ombreiras enormes — reconhecível à distância).
  Geometria modular em camadas sobre o corpo; materiais por tipo
  (aço polido/escurecido, ferro oxidado, bronze, couro, linho, lã,
  pele, osso, madeira) reagindo diferente à luz. Peso em kg real
  entra na carga. Ferreiro gira o catálogo inteiro no estoque.
- Escudos broquel/pequeno/grande/torre com modelo próprio — tecla **G**.
- Biotipos por NPC (alto/magro/robusto/idoso curvado), assimetria
  facial, arquétipos novos com silhueta de função: Guarda do Portão,
  Mercenário sem Senhor, Viajante da Estrada Morta, Marta a Feirante.
- Vida: respiração, piscar sem ciclo mecânico, cabeça baixa e braços
  cruzados na chuva, tremor no frio, capa no vento; jogador inclina
  na encosta e carrega o peso da armadura no tronco/respiração/capa.

### UX/UI — interface serve ao jogo
- HUD contextual: some na exploração tranquila, volta no combate.
  Modos **Imersivo/Padrão/Expandido** (tecla **U**), opacidade e
  escala configuráveis, contraste alto e reduzir movimento nas
  configurações (persistido).
- Inventário compara contra o equipado com setas e texto (proteção,
  peso, mobilidade, calor / dano, alcance, stamina) — sem depender
  só de cor; categoria D&D e kg no tooltip.
- Clique no mapa põe marca própria; a bússola aponta para ela quando
  não há objetivo. Gamepad: analógico move/gira câmera, botões
  rolam/atacam/curam/interagem/abrem mapa.

### Áudio — silêncio como composição
- Estados adaptativos sobre as gravações reais CC0: quietude,
  curiosidade, inquietação, tensão, confronto, consequência.
  Textura respira em ciclos longos (silêncio composto); drone de
  tensão = sino real desacelerado e raro, sem sintetizar genérico.
- Foley por superfície (pedra/lama/neve/madeira/água) e assinatura
  da armadura (metal pesado anuncia o passo, sem caixa de ferramentas).

### Luz — Lighting Bible resumida
- Pretos profundos sem esmagar, cinza mineral, fogo quente orgânico,
  exterior frio difuso, carmesim só narrativo (chefe/fogueira).
- Presets por bioma/hora/interior: vila dia/noite, amanhecer,
  entardecer, bosque, planície, montanha, catedral, cripta, mina,
  taverna, castelo, chefe — exposição, temperatura do sol/lua,
  névoa com identidade. Chuva molha materiais (reflexo contido);
  tempestade tem clarão de relâmpago breve.

### Performance — M1 OPTIMIZED MASTER
- Preset próprio para o MacBook Air M1 (passivo): resolução interna
  alvo 1600×1000, nunca Retina nativo contínuo; escalonamento
  dinâmico imperceptível mirando 30 FPS estáveis; culling mais justo
  sem matar marcos; sombra 1536 focada perto do jogador.
- Profiler embutido (`__barathrum73.perf.report()`): frame time
  médio, 1% low, 0,1% low, resolução interna, draw calls, triângulos.
  Medição real de FPS/térmico só no M1 físico; headless é estimativa.

## V7.1 — correção gráfica e de animação (2026-12-19)

Feedback do teste no MacBook Air M1: fluido, problema era gráfico e animação.
Correções: desfazido o escurecimento empilhado (filtro CSS + vinheta +
exposição + névoa de clima pela metade — meio-dia legível, noite continua
noite); mapa de ambiente para metal não virar borrão preto (armadura e
lâmina com leitura); sombra direcional mais nítida perto do jogador e
sombra de contato sob os pés; cordilheira com silhueta irregular e neve
menor/menos branca; manchas de território sem borda de disco; copa de
árvore de cinza com volume; lajes do caminho assentadas e escuras.
Animação: fase da passada casada com a velocidade (o pé deslizando era a
causa principal do "bugado"); removida a suavização com atraso que
dessincronizava quadril e joelho do jogador; aldeões e crianças agora
usam o rig completo (joelho, quadril, tronco, respiração) em vez de só
perna/braço com o corpo inclinando pelo chão; criança sem achatamento em
Y; rolamento recolhe e abre sem corte seco; capa com onda nos vértices.
Limitação honesta do motor web: geometria continua low-poly autoral, sem
rig facial/cloth/foot IK completos — isso é próximo estágio, não bug.

## V7.2 — próximo estágio da auditoria (2026-12-19)

- **Remapeamento de comandos**: 18 ações em Configurações → Comandos
  (clique, pressione a tecla, Esc cancela, conflito devolve o padrão,
  persistido nas configurações). A tecla padrão de ação remapeada deixa
  de disparar a ação antiga.
- **Inventário com modelo 3D girável**: "O corpo que veste" na mochila —
  personagem com a armadura/arma/escudo equipados, gira devagar sozinho
  e arrastando, com slots anatômicos (cabeça, tronco, mãos, costas).
  Renderizador pequeno próprio, só roda com a mochila aberta.
- **Foot IK aproximado**: tornozelo acompanha a encosta quando o pé está
  plantado e o quadril compensa o desnível lateral (jogador e aldeões);
  cabeça do jogador procura o alvo travado; aldeões próximos olham para
  o jogador.
- **Cloth procedural**: capa com mola/inércia por vértice sobre a onda
  existente (jogador e aldeões próximos), reagindo ao vento sem virar
  borracha.
- **LOD de personagem**: detalhe pequeno some além de ~27 m e sombra só
  perto (~46 m), verificado a cada 0,3 s; sombras de contato suaves sob
  NPCs próximos para o pé assentar no chão.
- **Profiler visível (F9)**: fps médio, 1% low, 0,1% low, frame time,
  resolução interna, qualidade, draw calls e triângulos — para medir no
  MacBook Air M1 físico (headless SwiftShader não representa o M1).
- **Anisotropia** nas texturas (até 8×): pedra e caminho legíveis em
  ângulo rasante, custo único na carga.
- Testado headless: 0 erros de console/página, remapeamento persistido,
  inventário 3D e slots confirmados, save roundtrip aprovado.
- Continua limitação honesta: trilha orquestral real licenciada (sem
  licença confirmada, não usada), rig facial/blend shapes e cloth/foot
  IK completos de motor AAA, navegação de menus por gamepad, medição
  térmica 10–90 min no M1 físico.

## V8: corpo, luz, território e abertura

- **Abertura jogável**: afogamento, quatro correntes, subida, lagoa, píer e
  estrada até a vila. Roteiro, tempos e testes em `docs/ABERTURA.md`.
- **Código em módulos** em `src/v8/`, unidos por `python3 build.py`.
- **Bestiário** com corpo contínuo e comportamento próprio: `docs/BESTIARIO.md`.
- **Pessoas com nome, rotina e laços** (contém segredos): `docs/ELENCO.md`.
- **Sons e texturas** CC0, com autoria: `docs/CREDITOS.md`.
- **Desempenho** no MacBook Air M1, 1600x956, medido em sequência com outro
  programa pesado aberto (fps médio, original → V8): vila 38 → 51,
  praça 30 → 39, campos 45 → 60, cemitério 48 → 60.
- Limitações: ogros e dragão usam o modelo antigo; controle e toque não
  foram testados; sessão longa com medição térmica não foi feita.
- **Vila nova**: 30 casas por ofício, seis portões e anel de sinos maior.
  Com a vila maior, a praça de dia fica perto de 30 fps no M1 (28 a 31 na
  última medição). Estado e limites em `docs/CIDADES.md`.
- **Interface contida**: HUD, morte, fogueira e painéis: `docs/INTERFACE.md`.
- **Salmoura**, a cidade de palafitas ao sul, a 2,6 km da vila pela estrada:
  farol, capela dos afogados, doze moradores com rotina, quatro bancas com
  preço próprio e barco de volta até a lagoa (30 cobres, 5 horas). A capela
  e seis casas têm interior; as outras dez ainda não. Estado em
  `docs/CIDADES.md`.
- **Som**: mesa de saída com ganho e limitador; 80 gravações CC0 embutidas.
- **App para Mac** com ícone novo: `mac/INSTALAR-NO-MAC.md`.
- **Lista do que falta**, marcada a cada etapa testada: `docs/PENDENCIAS.md`.
- **Relatório da V8**, com estado de cada frente, desempenho e limitações: `docs/RELATORIO-V8.md`.
- **Águas** (mar, lago, lagoa, rio, brejo, natação e fôlego): pedido e roteiro em `docs/AGUAS.md`, ainda não começado.
- **Céus** (nuvens, nublado, Via Láctea, constelações e céu de pacto): pedido e
  roteiro em `docs/CEUS.md`, ainda não começado.
- `docs/MAPA-COLOSSAL.md` e `docs/ELENCO.md` contam segredos da história.
