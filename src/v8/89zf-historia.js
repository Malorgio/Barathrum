/* ---------- A HISTÓRIA DE CADA LUGAR (telas, fase 8, pedido de Felipe em 23/12) ----------
   Na passagem, no lugar da alcunha, um parágrafo sobre a cidade. Cada lugar tem quatro
   e a passagem os percorre em ordem sorteada, sem repetir antes de acabar. Regras do texto (docs/RECRIACAO.md):
   sem nome de pessoa, sem explicar o além, sem sino nem névoa como causa das coisas, e nada dos finais.
   Texto ainda não lido desde que o jogo abriu: a tela espera a leitura; uma tecla segue antes. */
{
  const H=V8.historia={
    Aldermere:[
      'Aldermere vivia de ovelha e cevada até o ano em que resolveu ter uma igreja maior do que a vila. As pedras levaram quatro gerações para subir, e as casas foram se espremendo em volta para poupar caminho aos pedreiros. De manhã a névoa cobre as ruas e só as torres ficam de fora. É por elas que o povo acha a própria porta.',
      'No inverno, Aldermere fecha as contas do ano na taverna. Quem deve lenha paga em pão, quem deve pão paga em dias de cerca, e o taverneiro risca tudo numa tábua que ninguém de fora sabe ler. Já tentaram trocar a tábua por um livro. O livro sumiu na primeira semana, e a vila inteira ajudou a procurar no lugar errado.',
      'A Rua do Sal tem esse nome porque os carroceiros de Salmoura descarregavam ali, e o que caía dos sacos branqueava as pedras. Hoje passam menos carroças. As mulheres mais velhas ainda varrem a soleira para dentro, e não para a rua, do tempo em que jogar sal fora era jogar dinheiro.',
      'O coveiro de Aldermere cava duas covas de reserva antes da primeira geada, porque depois a terra não abre. Não se pergunta para quem são. Na primavera, se sobrou alguma, ele planta cevada em cima. A vila bebe essa cerveja numa noite só, de pé, e não faz brinde.'],
    Ferrugal:[
      'A encosta já escorria vermelha quando os primeiros mineiros chegaram, e eles tomaram a ferrugem por promessa. Cada família abriu o seu poço. Com os anos os poços se encontraram, e hoje um vizinho visita o outro sem ver o céu. A fundição nunca mais esfriou. Quem nasce aqui dorme com o martelo batendo e acorda quando ele para.',
      'Em Ferrugal, a primeira ferramenta de uma criança é feita da última ferramenta de um morto. O ferreiro derrete a cabeça da picareta e devolve um martelo pequeno, com o cabo ainda por gastar. Quando duas famílias brigam, é comum pedirem o ferro de volta. Quase nunca se consegue dizer de quem ele era.',
      'O turno da noite desce com pão a mais no bolso. A sobra fica numa prateleira de pedra, na galeria velha, e de manhã não está lá. Os capatazes culpam os ratos e descontam do salário. Os mineiros pagam o desconto sem reclamar e, na noite seguinte, levam o pão outra vez.',
      'A levada que move os martelos desce do degelo e chega vermelha às últimas casas. Lava-se roupa em cima, bebe-se no meio, e embaixo ficam os que chegaram por último. Um lençol branco na janela quer dizer que a família subiu a rua. Há quem o pendure antes da mudança, para apressar a sorte.'],
    Aurelia:[
      'Aurelia foi erguida por um império que já não existe e continua a cobrar os impostos dele. Sete guildas guardam os sete selos sem os quais não se vende um figo, não se casa e não se enterra ninguém. Na Basílica, uma das sete cadeiras está coberta de pano cinza há mais tempo do que os registros admitem. Os contratos continuam saindo com sete selos.',
      'A via calçada de Aurelia é mais larga do que qualquer carroça da ilha. Foi medida para colunas de Aûre que marchavam em linha de oito, e a última passou há tanto tempo que as oliveiras cresceram onde os soldados descansavam. Os cobradores continuam a multar quem anda pelo meio. O meio, dizem, está reservado.',
      'Um contrato em Aurelia custa a cera, o escrivão, a testemunha e a sombra da arcada onde se assina. Os pobres fecham negócio ao sol, com aperto de mão, e a guilda não reconhece nenhum. Vale notar que são os contratos da arcada que enchem o tribunal.',
      'O aqueduto traz água das montanhas para uma cidade quatro vezes maior do que esta. O que sobra corre por bairros vazios, enche tanques de casas sem dono e volta para a terra. À noite, com a rua quieta, ouve-se a água nesses quintais. Os guardas fazem a ronda por fora.'],
    Derradeira:[
      'No mapa mais velho da província, a tinta acaba aqui. Os padres cercaram a igreja de muralha, com poço e celeiros dentro, à espera de um inimigo que nunca descreveram. Não veio exército nenhum. Veio gente, a pé, uma pessoa de cada vez, do lado onde não há estrada. A cidade deixa o postigo destrancado e uma lamparina acesa, e de manhã conta quantos são.',
      'O livro de entradas de Derradeira tem três colunas: a data, a roupa e a primeira coisa que a pessoa pediu. Quase todos pedem água. Alguns pedem que se feche a porta. Numa página do inverno passado, a mesma letra anotou a mesma roupa em quatro dias seguidos, e na terceira coluna não escreveu nada.',
      'As casas de Derradeira dão as costas para o oeste. Desse lado não há janela, só parede grossa e a lenha empilhada até o beiral. Quando um pedreiro de fora abriu uma, para aproveitar o pôr do sol, os vizinhos não discutiram com ele. Trouxeram pedra e argamassa e ajudaram a fechar.',
      'Na ladeira até a igreja há um poço, uma estalagem e um quadro de avisos. O quadro serve para os que procuram alguém. Os papéis mais antigos já não se leem, mas ninguém os tira; prega-se o novo por cima. Pela grossura do maço, o carpinteiro calcula que terá de trocar os pregos no outono.'],
    Ukhumar:[
      'Ukhumar contou a água antes de contar os reis. Cada tijolo do zigurate traz a marca de quem o assentou e a medida de água que recebeu por ele, e os escribas ainda conferem a soma. No alto, o santuário amanhece com o óleo gasto e o pavio aparado. Nenhuma tabuinha diz de quem é o turno da noite.',
      'Dizem em Ukhumar que o deserto tem boa memória e má caligrafia. O vento apaga a estrada toda noite, e de manhã saem as varredoras, que a refazem pelas estacas. O ofício passa de mãe para filha. Um palmo de erro por dia, avisam elas às aprendizes, e em um ano a cidade fica em outro lugar.',
      'Quem compra uma tamareira em Ukhumar compra também a sombra dela, que é vendida à parte e por hora. Na hora do meio-dia há brigas de vizinho por uma folha. Os juízes ouvem as partes de pé, no sol, e por isso as sentenças de verão são curtas.',
      'Os jardins do zigurate bebem antes do povo. A regra está gravada no canal, na pedra mais baixa, onde só se lê quando a água falta. Nas três vezes em que alguém a leu, os escribas mandaram abrir as comportas para a rua. Depois aumentaram o preço das tâmaras por sete anos.'],
    Salmoura:[
      'Os primeiros salineiros fincaram estacas na água porque em terra se pagava imposto por palmo de chão. O fisco levou vinte anos para arranjar um barco; a essa altura já havia ruas. Tudo aqui passa pela Balança do Sal: o peixe, o dote, a dívida. Os afogados também passam, antes da capela, e o peso deles é anotado no mesmo livro.',
      'Em Salmoura não se diz que o nível da água subiu; diz-se que a cidade desceu. Cada casa tem na estaca da frente os riscos dos avós, e os de baixo já não se veem. Quando some mais um, a família levanta o assoalho um palmo, convida os vizinhos e serve peixe. É festa, mas ninguém canta.',
      'A mão de um salineiro se reconhece no escuro: não tem impressão nos dedos. O sal come primeiro a pele, depois a corda, depois o casco do barco. Por isso as testemunhas daqui não assinam com o polegar. Dão a palavra diante da balança vazia, com os pratos ainda a se mexer.',
      'Os barqueiros do canal remam em pé e cumprimentam as pontes, uma por uma, com dois dedos na aba do chapéu. O costume vem de quando havia sempre alguém em cima para responder. Nas noites de cerração eles cumprimentam mais devagar. Alguns contam as pontes, e não gostam de falar da soma.'],
    'Vila do Nevoeiro':[
      'Ninguém fundou a Vila do Nevoeiro. Três estradas se cruzavam num largo sem dono, um ferrador armou ali o tronco, e quem esperava a vez pediu sopa. A vila veio atrás da sopa. Até hoje a hospedaria tem mais camas do que o lugar tem moradores, e nas casas se cozinha sempre para um a mais, por hábito.',
      'Na parede da Casa dos Pesos estão gravadas as medidas de todas as cidades, e nenhuma combina. O arrátel de Aurelia é menor, o de Ferrugal é mais fundo, o de Ukhumar muda no verão. O pesador não corrige ninguém. Pergunta de onde é o comprador, de onde é a carga, e arbitra a diferença em Lume.',
      'Os escribas do mosteiro copiam o que os viajantes contam e não emendam versão nenhuma. Quando duas não combinam, copiam as duas e guardam lado a lado, na mesma estante. Quem sobe a ladeira pode pedir para ler o que deixou dito em outros anos. Muitos pedem. Alguns mandam chamar o irmão que escreveu.',
      'De madrugada o vale enche até a soleira das casas e o mosteiro fica sozinho no alto, como se a vila tivesse sido recolhida para dentro. Os carroceiros esperam no largo, com a mão no freio do animal, até enxergar a cruz de pedra. O costume é não falar enquanto se espera. O primeiro que a vê diz bom dia.'],
    'A província':[
      'Entre uma cidade e outra há um dia ou dois de estrada, alguns abrigos e muita terra que ninguém reclama. Os carroceiros viajam em dupla e deixam lenha seca para quem vier depois, sem saber quem será. É o costume mais antigo da ilha, e o único que todas as cidades cumprem.',
      'O mapa de Barathrum muda conforme quem o desenha. O de Aurelia tem estradas que nunca foram abertas; o de Ferrugal só marca o que se pode escavar; o de Salmoura deixa a terra em branco. Os carroceiros não usam nenhum. Perguntam o caminho ao último que voltou e reparam se ele responde depressa.',
      'Marcos de pedra contam as léguas a partir de um ponto que ninguém achou. Os de sul e os de norte concordam entre si, e as linhas se cruzam num descampado sem casa, sem ruína e sem nome. Os pastores levam o rebanho até a beira dali. O capim é bom. Os bichos é que não entram.']};
  const PS=document.getElementById('pas'),q=s=>PS.querySelector(s),css=document.createElement('style');css.textContent=`
  #pas.hist p{display:none}
  #pas.hist h2{width:min(46vw,84vh);font:400 2.35vh/1.55 Alegreya,serif;color:#e9e0ce;padding-top:2.6vh;text-shadow:0 .2vh .9vh #000,0 0 .3vh rgba(0,0,0,.8);text-wrap:pretty}
  #pas.hist .som{background:linear-gradient(90deg,rgba(5,4,5,.86),rgba(5,4,5,.68) 44%,rgba(5,4,5,.12) 74%,transparent),linear-gradient(0deg,rgba(5,4,5,.60),transparent 34%)}
  #pas .segue{position:absolute;left:7vw;bottom:9.4vh;font:400 2.2vh/1 Alegreya,serif;color:#cfc3aa;opacity:0;transition:opacity .5s;text-shadow:0 .2vh .8vh #000}#pas .segue.ve{opacity:1}`;document.head.appendChild(css);
  const sg=document.createElement('div');sg.className='segue';PS.appendChild(sg);
  const vistas=new Set(),monte={},ultimo={};let ate=0,pulou=false;
  V8.lePassagem=nome=>{let t='';const L=H[nome];if(L){let m=monte[nome];if(!m||!m.length){m=monte[nome]=L.map((_,i)=>i);for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]];}if(m[m.length-1]===ultimo[nome])m.reverse();}t=L[ultimo[nome]=m.pop()];}
    PS.classList.toggle('hist',!!t);sg.classList.remove('ve');pulou=false;ate=0;
    if(t){q('h2').innerHTML=t.replace(/[\wÀ-ÿ]+-[\wÀ-ÿ]+/g,'<span style="white-space:nowrap">$&</span>');if(!vistas.has(t)){vistas.add(t);ate=performance.now()+t.split(' ').length/3.8*1000;}}};
  /* a passagem pergunta aqui antes de abrir, já com o lugar pronto */
  V8.lendo=()=>{if(pulou||performance.now()>=ate)return false;if(!sg.classList.contains('ve')){sg.innerHTML=document.body.classList.contains('touch')?'Toque para seguir':'<span class="v8t">'+V8.tecla('interagir')+'</span> seguir';sg.classList.add('ve');}
    const g=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(g&&g.buttons[0]&&g.buttons[0].pressed)pulou=true;return !pulou;};
  /* prioridade da carta: com a passagem aberta, tecla/clique dispensa a
     leitura mesmo antes do aviso aparecer e mesmo com a pausa aberta
     atras; Esc aqui nao abre pausa por cima da carta */
  const pula=e=>{if(!PS.classList.contains('on')||e.repeat)return;if(e.type==='keydown'&&!/^(KeyE|Enter|NumpadEnter|Escape|Space)$/.test(e.code||''))return;
    if(pulou&&e.code!=='Escape')return;pulou=true;sg.classList.remove('ve');e.preventDefault();e.stopImmediatePropagation();
    console.log('carta: dispensada por '+(e.type==='keydown'?e.code:'clique'));};
  addEventListener('keydown',pula,true);PS.addEventListener('pointerdown',pula,true);
}
