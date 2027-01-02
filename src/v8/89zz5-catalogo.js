/* ---------- V8.89zz5 — O CATÁLOGO ----------
   Comum é ferramenta do mundo; raro tem dono; épico tem nome; único tem lenda. Aqui moram o nome, a história, o que cada um faz
   e o preço em Lume; o que saiu da mochila e no que virou; e o ícone pintado, um PNG por item em dados/itens. */
catalogo:{
  const IT=V8.ITENS,PE=V8.PECAS,LO=V8.LOJAS;if(!IT||!PE)break catalogo;
  const BASE='@DADOS@itens/',A=k=>k.split(':')[0],B=k=>k.split(':')[1],R=Math.random,PNG=new Set(/*@ITENS@*/[]);
  /* ---- raro para cima: [nome, história, o que faz, preço] ---- */
  const NOME={
   'w:estilete':['Nauriel, Pena da Viúva','Fina como pena, cabe na manga. A viúva assinava o luto de dia e riscava um nome de noite. Quem vê a lâmina, conta.','O golpe certeiro fere um quarto a mais.',158],
   'w:sabre':['Sarnath, Dente de Areia','Corta passando, não parando. O cavaleiro atravessou o deserto para não voltar, e voltou: sem cavalo, sem água e sem pressa.','O golpe sai mais depressa que o de outra espada.',223],
   'w:khopesh':['Ukhârz, Gancho do Poço Seco','Ukhumar fechou os poços um ano. O gancho desceu em todos e subiu vazio.','Puxa o escudo antes de cortar: desequilibra quem apara.',233],
   'w:espadaArmar':['Seis de Ferrugal','Aço de Rugl, com marca e número. Os cinco primeiros donos morreram com ela na mão. O sexto vendeu antes de usar.','Equilibrada: serve com escudo e aceita o golpe pesado.',243],
   'w:arcoComposto':['Thandor, Um Ano Secando','Chifre, tendão e paciência. O arqueiro esperou o arco ficar pronto para vingar o pai. O pai voltou sozinho.','Tiro forte de longe.',263],
   'w:maca':['Aeglos, Sétima Asa','Sete asas, uma gasta. O capataz batia sempre com a mesma, para jurar que as outras estavam limpas. Jurou.','Quebra a guarda.',263],
   'w:espadaLonga':['Caladhrim, Mão Que Não Virou','O fio só gastou de um lado. Quem a usou nunca virou a mão, nem para cumprimentar.','Duas mãos quando aperta: alcança mais que a de uma.',273],
   'w:estrela':['Lindalë, Nome Bonito','Aurelia deu nome bonito para coisa feia. A guarda a chamava pelo nome para não chamar pelo uso.','Lenta e pesada. Quebra a guarda.',279],
   'w:glaive':['Morvain, Sabre no Pau','O dono era alto demais para sabre e baixo demais para lança. Resolveu dos dois jeitos.','Corta de longe.',284],
   'w:mangual':['Alderthain, Celeiro Trancado','Bateu trigo quarenta anos em Aldermere. Na fome, o dono trancou o celeiro por dentro. Os vizinhos perdoaram. Os filhos deles, não.','Passa por cima do escudo. Quebra a guarda.',284],
   'w:marteloGuerra':['Dûrgrim, Pergunta e Resposta','A face amassa, o bico entra. O ferreiro perguntava, o martelo respondia, e ninguém repetia a pergunta.','Quebra a guarda.',289],
   'w:arcoLongo':['Arathil, Quem Ara','Puxa-se como quem ara. A arqueira plantava de dia e guardava a plantação de noite. Colheu os dois.','O tiro mais longo de um arco.',294],
   'w:macaGuerra':['Aurelion, Bronze de Comando','Bronze sobre ferro, de quem manda. Mandou recuar uma vez. A tropa recuou para sempre.','Quebra a guarda.',294],
   'w:machado':['Brogath, Turno do Irmão','Dois irmãos dividiam o cabo e o turno. O mais novo desceu no lugar do outro.','A barba da folha engancha o escudo e desequilibra.',304],
   'w:alabarda':['Thalion, Ordem Cumprida','Guarda de portão, com ordem de não abrir. A mulher dele estava do lado de fora. Cumpriu.','Estoca, corta e puxa de longe.',314],
   'w:machadoDanes':['Hrafnblad, Folha Sem Pressa','Folha fina e larga. O lenhador de guerra derrubava árvore e fileira com o mesmo gesto.','Golpe largo, dos que mais ferem.',344],
   'w:besta':['Nandor, Homem Fraco','Guincho e paciência, para o fraco matar o forte. O fraco virou forte, e passou a dormir de costas para a parede.','Um tiro só, o mais fundo de longe. Demora a armar.',374],
   'w:montanhaLanca':['Sîrion, Corda Cortada','A fila subiu a serra amarrada para ninguém se largar. A corda foi cortada por dentro.','Estocada rápida, de longe.',489],
   'w:partasana':['Andoriel, Porta Que Conversa','Porta fechada também conversa. Quem bate com partasana não pede licença.','Estoca e corta a meia distância.',489],
   'w:badalo':['Cuthalion, Voz Rachada','O sino de St. Cuthbert rachou. O badalo, não. Há mortos que reconhecem o som e param para escutar.','Quebra a guarda. Tine baixo quando você anda.',505],
   'w:bicoCorvo':['Corvath, Bico de Corvo','Martelo de um lado, pergunta do outro. O corvo aprendeu a esperar a resposta.','O bico entra onde a lâmina escorrega. Quebra a guarda.',521],
   'w:machadoLenhador':['Ambrôth, Quarenta Riscos','Riscos de cinco em cinco, e não são árvores. Ambrósio riscava cada promessa de parar. O último ficou pela metade.','Pesa na mão e fere fundo.',750],
   'w:bispoEspada':['Aelindor, Absolvição Antes','O bispo absolvia antes do golpe. Quem devia absolver o bispo não apareceu.','Rápida para o tamanho, e não perde o fio cedo.',1008],
   'w:casteloMachado':['Carcath, Lista no Cabo','O carcereiro-mor tinha a chave de todas as celas. No oco do cabo, acharam a lista dos inocentes. Era a letra dele.','Abre placa como abre lenha: fere mais quem veste ferro.',1251],
   'w:dragaoGarra':['Morgathil, Osso Negro','Afiado por outra coisa que não pedra. O guarda-costas o comprou para nunca mais ter medo, e pagou com o nome do patrão. Deixou de ter medo na mesma noite.','O golpe mais fundo que um homem consegue dar.',1373],
   'a:cacador':['Laerion, Verde de Partida','Tingido de verde para o filho não ver o pai partir. O filho viu, e não chamou.','Quem caça percebe você mais tarde.',281],
   'a:couroRef':['Nodhrim, Doze Nós','A esposa dava um nó por ano que ele passava fora. Há doze nós. Ele ficou fora nove.','Couro que verga: protege sem prender o corpo.',341],
   'a:linotorax':['Ukhâlim, Doze Camadas','Linho colado e escama de bronze. Não cozinha quem veste. Cozinha quem espera no sol.','Leve para o que protege.',360],
   'a:couroBatido':['Rebith, Só os Rebites','As placas ficam por dentro; por fora, só os rebites. O rico se veste de pobre, e o pobre desconfia.','Parece pano e segura como ferro.',380],
   'a:escamas':['Escamath, Uma Mordendo a Outra','Escama de ferro escuro cosida em couro. Peixe de guerra. Afunda igual.','Protege bem sem travar o golpe.',442],
   'a:lamelar':['Hrafnlam, Seguram as Outras','Corta-se uma lâmina, e as outras seguram. Em Hrafnvik dizem que família é isso. Dizem com pena.','Protege bem e aguenta estrago.',476],
   'a:malhaSineiro':['Cuthbron, Bronze Rachado','O sineiro fundiu o bronze rachado para não contar quem rachou. Dormia com ela, para lembrar.','Tine baixo quando você anda.',486],
   'a:peitoral':['Dûram, Amassado Fiel','O ferreiro ofereceu desfazer o amassado. O dono recusou: era a prova.','Peito e costas de aço, braços livres.',502],
   'a:talas':['Talarion, Range ao Andar','Tiras de ferro em pé sobre o couro. Chega antes do dono, e sai depois.','Pesada, e segura golpe de gume.',546],
   'a:mantoNeve':['Nivath, Metade Tomada','Pele branca da montanha. Na primeira noite, deu metade ao companheiro. Na segunda, tomou de volta.','O maior calor que se pode vestir.',378],
   'a:vigilia':['Vigilath, Hábito da Vigília','Placas sob o pano preto, e um bico cheio de erva. Derradeira vela o morto sem mostrar o rosto.','Quem caça percebe você mais tarde.',603],
   'a:placaEnferrujada':['Ferrath, Cofre Úmido','Passou anos num cofre úmido, enquanto a família passava fome ao lado. A chave estava na porta.','Pesada, e ainda segura quase tudo.',782],
   'a:bandas':['Aurethil, Sete Selos','Faixas da guarda de Aurelia, fechadas em latão. O sétimo selo nunca se abriu em público.','Pesada e barulhenta. Segura golpe de frente.',807],
   'a:placa':['Tharion, Velho Dentro','Jurou não tirá-la até vingar o irmão. Morreu de velho, dentro dela.','Viseira em bico: a ponta escorrega.',870],
   'a:meiaArmadura':['Pedathil, Quem Anda a Pé','Placa até a coxa, malha no resto. O cavaleiro desceu do cavalo e escolheu continuar.','Placa em cima, passo solto embaixo.',893],
   'a:armaduraBispo':['Bispalion, Dinheiro do Poço','Filete de latão, capa cor de vinho. Foi feita com o dinheiro do poço. A aldeia bebeu da vala.','Segura quase tudo, e todos sabem de quem foi.',1411],
   'a:completa':['Anorath, Respiração de Outro','Aço até o pé. Dentro do elmo, a respiração parece de outro. Talvez seja você, depois.','A maior proteção que existe. O corpo paga em fôlego.',1535],
   'p:anGuarda':['Andath, Portão Aberto','O guarda jurou não abrir o portão, e abriu para o irmão. Entregou o anel antes do julgamento. Ninguém quis usá-lo depois.','Apara parte do golpe.',160],
   'p:anParteira':['Parthel, Outra Conta','A lâmina dobra para dentro da palma. Trezentos partos riscados. Embaixo, menor, a outra conta.','O sangramento para mais cedo.',190],
   'p:anVerdugo':['Carnath, Cento e Catorze','Quem o herdou jurou parar no centésimo. A borda tem cento e catorze riscos.','O golpe pesado bate mais forte, e cansa mais.',420],
   'p:anNoiva':['Hedda, Aliança do Anzol','Esperou o barco sete invernos. No oitavo desceu ao fiorde, e só a aliança voltou, presa num anzol.','O fôlego dura mais, e o frio da água entra menos.',900],
   'p:diLuto':['Vidhal, Sétima Pedra','Estanho, com sete furos onde havia pedra. Vendeu uma por filho. O sétimo já estava morto quando ela vendeu, e ela não sabia.','Mais Lume de quem cai.',210],
   'p:diRainha':['Coroa Que Não Serviu','A cabeça perdeu o direito a ela antes da cerimônia. O ourives gravou o preço por dentro, onde só quem usa sente.','Mais Lume ainda de quem cai. Todo mundo olha.',1200],
   'p:mascara':['Morveth, Bico de Erva','A erva segura o cheiro da cova e abafa a fala. O coveiro ouvia melhor os mortos que os vivos.','Metade das febres não passa pelo bico.',136],
   'p:elmoF':['Helmath, Vista Estreita','Cobre tudo, estreita a vista, abafa o som. O preço de não morrer de flecha é não ver quem atira.','A maior proteção para a cabeça.',760],
   'p:celada':['Anorath, Elmo do Outro','Parente da armadura completa. Quem o tira devagar jura que alguém ainda respira lá dentro.','Protege a cabeça sem fechar a vista.',230],
   'p:sininho':['Sinniel, Tine no Ar','Tine perto do que não é gente. Ninguém toca nele.','Avisa quando há criatura por perto.',120],
   'p:peSal':['Salthil, Guardava Para a Filha','Pedra de sal em couro. O dono morreu a duas léguas do poço, com ela inteira. Guardava para a filha.','A sede demora mais.',170],
   'p:peCulpa':['Altath, Ponta Para Dentro','Arrancado do altar por quem o pregou. Usava contra a pele, um dia por nome que entregou.','Ferido, aguenta mais golpe. A dor passa devagar.',440],
   'p:grevasPlaca':['Lamath, Cada Passo Cobra','Joelho e canela em aço. Na lama, cada passo cobra. O dono pagou até o meio do pântano.','Protege as pernas. Pesa no passo.',560],
   'p:manopPlaca':['Manoath, Não Se Costura','O soco vira arma, e a mão esquece a agulha. O alfaiate que a usou na guerra nunca mais fez uma casa de botão.','Protege as mãos.',520],
   'g:palida':['Ymriel, Pálida do Círculo','Flor sem cor, entre as pedras do Círculo. Quem a usa vê através da névoa, e a névoa vê de volta. Ymra não diz o resto.','Seca e curada no sal, deixa ver através da névoa.',355],
   'k:prep_palida':['Não Olhe Muito Tempo','A pálida, curada no sal. Quem a mastiga vê longe. O que está longe também vê.','Deixa ver através da névoa. A névoa olha de volta.',355]};
  /* ---- comum que mudou de nome porque agora vale por vários ---- */
  const COMUM={'k:carneAssada':['Refeição quente','O que houver, no fogo. Gordura, sal e alguém para dividir, quando há.'],'k:con_carneSeca':['Carne seca','Mastiga-se uma hora. Já atravessou serra na bolsa de três donos.'],'g:fruto':['Comida fresca','Fruta, ovo, cogumelo: o que a região dá hoje e estraga amanhã.'],
   'w:clava':['Clava','Pau, prego e pressa. Quem a fez não pretendia fazer outra.'],
   'k:div_chaveFerro':['Chave de lugar','Abre uma porta que ainda existe. O dono anterior escondeu qual.'],'g:peleRuim':['Pele (rasgada)','Você teve pressa.'],'g:pele':['Pele (inteira)','Um golpe só. O curtidor nota.'],'g:lenha':['Lenha (seca)','Estala antes de aquecer.'],'k:con_lenhaMolhada':['Lenha (molhada)','Boa para fazer fumaça e raiva.'],
   'k:!':0};delete COMUM['k:!'];
  /* ---- o que saiu da mochila: no que virou, ou 0 quando vira Lume ---- */
  const SAI={};const sai=(alvo,l)=>l.split(' ').forEach(k=>{SAI[k]=alvo;});
  /* a lista fechada tem 210; além dela só fica o que o mundo produz e gasta (carne, lenha, sebo, erva de preparo) e as quinze coisas das vidas */
  sai('w:clava','w:pedraMao w:garrafa w:gancho w:corrente w:porrete');sai(0,'w:enxada w:enxo w:forcado w:remo w:martelo');sai('w:machadinha','w:machadoLenha');sai('w:punhal','w:adaga');sai('w:gladio','w:espada');sai('w:foiceGuerra','w:foice');sai('w:bordao','w:cajado');
  sai(0,'a:couracaOgro');sai('a:mantoPele','a:gibaoPeles');
  sai('p:capuz','p:gorro p:cachecol');sai(0,'p:palha p:golaPele p:coifaA p:camisa p:tunica p:armar p:calcas p:calcasLa p:cotovel p:joelheiras p:bracCouro p:ombCouro p:grevasCouro p:sandalias p:coldre p:bolsaMoedas p:brincos p:colarDentes p:sacola');sai('p:luvasCouro','p:luvasLa');
  sai('k:carneAssada','k:sopa k:con_ensopado k:prep_sopaOrelha');sai('k:con_carneSeca','k:carneDef k:con_linguica k:con_toucinho k:con_nozes');sai('g:fruto','k:con_leite k:con_pera k:con_maca k:con_ovos k:con_queijoFresco g:cogumelo');
  sai('k:con_hidromel','k:con_cervFraca k:con_cervForte k:con_vinho');sai('c:herb','g:ervaMercado');sai('k:con_aguard','k:con_cataplasma k:con_vinagre k:con_unguento k:con_limpeza');sai('k:con_antidoto','k:remedio');sai('k:con_curMel','k:prep_melCera');sai('k:prep_chaAmarga','k:con_cha');/* o caldo de salsa voltou em 27/12: é a cura do mal do pântano */
  sai('k:con_tochaPinho','k:con_tochaPano');sai('k:con_carvao','k:div_carvaoVegetal');sai('k:div_couroCurtido','k:div_couroCru');sai('k:div_cartaAmor','k:div_cartaSelada');sai('k:div_livroContas','k:div_diarioViagem');
  sai(0,'k:pelo '+('martelo serrote formao plaina ancinho alicate lima pesosChumbo balancaMercado tigela pratoMadeira pratoEstanho copoChifre colherOsso facaMesa panelaFerro frigideira chaleira vassoura balde cestaVime cadeiraEntalhada banco camaPalha penaTinteiro livroEncadernado chaveEnferrujada cadeado ferrolho chifre vidro ceramica resinaAlcatrao paPequenaCova penteOsso navalha tesourinha brinquedoMadeira bonecaPano').split(' ').map(k=>'k:div_'+k).join(' '));
  sai('k:esc_redondo','k:esc_grande k:esc_pequeno');
  const existe=k=>{const a=A(k),b=B(k);return a==='w'?!!WEAPONS[b]:a==='a'?!!ARMORS[b]:a==='p'?!!PE[b]:!!IT[k];};
  for(const k in SAI)if(!existe(k)||SAI[k]&&(!existe(SAI[k])||SAI[SAI[k]]!==undefined)){console.warn('catálogo: não fecha',k,SAI[k]);delete SAI[k];}
  const saiu=V8.saiu=k=>SAI[k]!==undefined;
  const VA=V8.valor;
  /* ---- nome, história e preço entram onde o resto do jogo já lê ---- */
  const batiza=(k,n,d,p)=>{const a=A(k),b=B(k);if(!existe(k)){console.warn('catálogo sem item',k);return;}if(a==='w'){WEAPONS[b].name=n;WEAPONS[b].desc=d;}else if(a==='a'){ARMORS[b].name=n;ARMORS[b].desc=d;}else if(a==='p'){PE[b][0]=n;PE[b][9]=d;if(p)PE[b][3]=p;}else{IT[k][1]=n;IT[k][7]=d;if(p)IT[k][6]=p;if(a==='g'&&GOODS[b])GOODS[b].name=n;if(a==='k')KIT_NAME[b]=n;}};
  if(IT['k:con_corda'])IT['k:con_corda'][4]=5;
  const antes={};for(const k of[...Object.keys(SAI),...Object.keys(NOME)])antes[k]=V8.nomeDe(k);
  for(const k in NOME)batiza(k,NOME[k][0],NOME[k][1],NOME[k][3]);for(const k in COMUM)batiza(k,...COMUM[k]);
  for(const k in IT)if(k.startsWith('k:sec_')){const f='g:'+k.slice(6);if(IT[f]){IT[k][1]=IT[f][1]+' (seca)';KIT_NAME[B(k)]=IT[k][1];}}
  V8.valor=k=>NOME[k]&&A(k)!=='g'?NOME[k][3]:VA(k);if(GOODS.palida){GOODS.palida.base=355;if(market.prices.palida!==undefined)market.prices.palida=355;}
  /* ---- o que o nome promete ---- */
  for(const w of['maca','estrela','mangual','marteloGuerra','macaGuerra','badalo','bicoCorvo'])if(WEAPONS[w])WEAPONS[w].poise=Math.max(WEAPONS[w].poise||1,1.9);for(const w of['khopesh','machado'])if(WEAPONS[w])WEAPONS[w].poise=Math.max(WEAPONS[w].poise||1,1.5);
  if(WEAPONS.sabre)WEAPONS.sabre.dur=Math.min(WEAPONS.sabre.dur,.40);if(WEAPONS.arcoLongo)WEAPONS.arcoLongo.range=Math.max(WEAPONS.arcoLongo.range,(WEAPONS.arcoComposto||{range:0}).range+4);
  {const o=damageEnemy;damageEnemy=function(e,d,crit,...r){if(crit&&player.weapon==='estilete')d*=1.25;if(player.weapon==='casteloMachado'&&e&&/cavaleir|guarda|soldad|carcereir|escudeir|lanceir|milícia|paladin/i.test((e.name||'')+' '+(e.baseName||'')))d*=1.15;return o.call(this,e,d,crit,...r);};}
  {const o=contractDisease;contractDisease=function(...a){if(V8.eq.cabeca==='mascara'&&R()<.5)return;return o.apply(this,a);};}
  /* a aguardente também lava ferida: evita a infecção por um dia. Curar a que já pegou é do pano-verde */
  if(V8.usoExtra){const o=V8.usoExtra,fere=()=>player.bleed>0||player.hp<player.maxHp*.7;V8.usoExtra=k=>{const u=o(k);if(!u||k!=='k:con_aguard'||!V8.consumo)return u;return[fere()?'Lavar a ferida':u[0],it=>{if(fere())V8.faz('lavando a ferida',2,()=>{V8.tiraItem({k,est:''},1);player.bleed=0;V8.consumo.limpo=V8.agoraR()+1;player.pain=Math.min(100,player.pain+18);flashPrompt('Arde até o osso. Hoje isso não apodrece.');});else u[1](it);}];};}
  const ficha=V8.ficha;V8.ficha=it=>{let h=ficha(it);const k=it.k,N=NOME[k];if(N&&!/<dt>Faz<\/dt>/.test(h))h=h.replace('</dl>','<dt>Faz</dt><dd>'+N[2]+'</dd></dl>');const v=V8.valor(k);if(v>0&&it.cat!=='missão'&&!(typeof marketOpen!=='undefined'&&marketOpen))h=h.replace('</dl>','<dt>Preço</dt><dd>'+Math.round(v)+' Lume</dd></dl>');return h;};
  /* ---- ícone pintado: o mesmo na mochila, na loja, no cinto, na carga e no aviso ---- */
  const url=V8.iconeDe=k=>{const f=k.replace(':','_');return PNG.has(f)?BASE+f+'.png':PNG.has('k_'+f.slice(2))&&k.startsWith('k:sec_')?BASE+'k_'+f.slice(2)+'.png':k.startsWith('k:sec_')&&PNG.has('g_'+k.slice(6))?BASE+'g_'+k.slice(6)+'.png':'';};
  const ALIAS={'w:tocha':'w:tochaArma','c:arrows':'m:arrows','c:bolts':'m:bolts','c:stones':'m:stones','c:herb2':'c:herb','s:barril':'k:esc_barril','s:redondo':'k:esc_redondo','s:broquel':'k:esc_broquel','s:torre':'k:esc_torre'};
  {const o=V8.icone;V8.icone=function(k,e){return url(ALIAS[k]||k)||o.apply(this,arguments);};}
  /* ---- vitrines e saques só entregam o que está na lista ---- */
  if(LO)for(const id in LO){const L=LO[id][3];if(!Array.isArray(L))continue;const N=[],tem=new Set(L.map(e=>Array.isArray(e)?e[0]:e).filter(k=>!saiu(k)));for(const e of L){const k=Array.isArray(e)?e[0]:e;if(!saiu(k)){N.push(e);continue;}const s=SAI[k];if(s&&!tem.has(s)){tem.add(s);N.push(A(s)==='g'?s:[s,Array.isArray(e)?e[1]:2]);}}L.splice(0,L.length,...N);}
  for(let i=RECIPES.length-1;i>=0;i--){const k='k:'+RECIPES[i].id;if(saiu(k)&&RECIPES[i].id!=='sopa'&&RECIPES[i].id!=='remedio')RECIPES.splice(i,1);else if(RECIPES[i].id==='sopa')RECIPES[i].name='Refeição de peixe e cogumelo';else if(RECIPES[i].id==='remedio')RECIPES[i].name='Antídoto da benzedeira';else if(KIT_NAME[RECIPES[i].id]&&/^prep_palida|^carneAssada/.test(RECIPES[i].id))RECIPES[i].name=KIT_NAME[RECIPES[i].id];}
  /* ---- troca: quem tinha o que saiu recebe o que ficou, ou o preço em Lume ---- */
  const tem=k=>{const a=A(k),b=B(k);return a==='w'?ownedWeapons.has(b):a==='a'?ownedArmors.has(b):a==='p'?V8.posse.includes(b):0;};
  const converte=(k,n,dur)=>{const s=SAI[k];if(s&&(IT[s]||!tem(s))){dar(s,n,undefined,dur);return 0;}const v=Math.max(1,Math.round(VA(k)*n));player.coins+=v;return v;};
  const dar=V8.dar;V8.dar=function(k,n=1,dia,dur){if(!saiu(k))return dar.apply(this,arguments);const v=converte(k,n,dur);if(v)setTimeout(()=>flashPrompt('Não vale o peso. Virou '+v+' Lume.'),900);};
  {const o=V8.ganhaPeca;V8.ganhaPeca=id=>saiu('p:'+id)?V8.dar('p:'+id):o(id);}
  let mexe=false;const troca=V8.trocaCatalogo=()=>{if(mexe)return 0;mexe=true;let v=0;try{
    if(player.shieldType==='grande'||player.shieldType==='pequeno'){for(const k of['esc_grande','esc_pequeno'])player.kit[k]=0;player.shieldType='redondo';IT['k:esc_redondo'][0][1](1);}
    for(const id of[...ownedWeapons])if(saiu('w:'+id)){const na=player.weapon===id,re=V8.eq.reserva===id,s=SAI['w:'+id],du=durability[id]===undefined?undefined:Math.max(.2,durability[id]/weaponMaxDur(id));ownedWeapons.delete(id);v+=converte('w:'+id,1,du);if(re)V8.eq.reserva=s?B(s):undefined;if(na){const q=s?B(s):[...ownedWeapons][0]||'gladio';ownedWeapons.add(q);durability[q]??=weaponMaxDur(q);equipWeapon(q);}}
    for(const id of[...ownedArmors])if(saiu('a:'+id)){const na=player.armor===id,s=SAI['a:'+id];ownedArmors.delete(id);v+=converte('a:'+id,1);if(na){const q=s?B(s):'trapos';ownedArmors.add(q);equipArmor(q);}}
    for(const id of[...V8.posse])if(saiu('p:'+id)){V8.posse=V8.posse.filter(x=>x!==id);const s=SAI['p:'+id];for(const e in V8.eq)if(e!=='reserva'&&V8.eq[e]===id){delete V8.eq[e];if(s&&PE[B(s)][1]===e)setTimeout(()=>{if(V8.posse.includes(B(s))&&!V8.eq[e])V8.eq[e]=B(s);},0);}v+=converte('p:'+id,1);}
    for(const k in SAI)if(IT[k]){const n=IT[k][0][0]();if(n>0){IT[k][0][1](0);if(V8.levas)delete V8.levas[k];v+=converte(k,n);}}
    if(V8.cinto&&V8.poeCinto)V8.cinto.forEach((q,i)=>{if(q&&q.k&&saiu(q.k)){const s=SAI[q.k];V8.poeCinto(i,s&&/^c:|^k:carne/.test(s)&&!V8.cinto.some(c=>c.k===s)?s:null);}});
    for(const id in V8.lojas||{}){const st=V8.lojas[id]&&V8.lojas[id].st;if(st)for(const k in st)if(saiu(k))delete st[k];}
    for(const c of V8.chao||[])if(saiu(c.k)&&SAI[c.k])c.k=SAI[c.k];}finally{mexe=false;}return v;};
  {const o=V8.bolsa;V8.bolsa=function(){if(started)troca();const L=o.apply(this,arguments);for(const i of L){if(i.k==='g:palida'||i.k==='k:prep_palida'||i.k==='k:sec_palida')i.rar='raro';if(i.k==='k!:erva')i.d='Cresce no lado frio da cerca. Colhe-se com a raiz.';}return L;};}
  {const o=applySave;applySave=function(d){const r=o.apply(this,arguments),v=troca();if(v>0)setTimeout(()=>flashPrompt('O que não cabia mais na estrada virou '+v+' Lume.'),6000);return r;};}
  {const o=beginGame;beginGame=function(){const r=o.apply(this,arguments);troca();return r;};}
  {let t=2;const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);if((t-=dt)<0){t=1.5;if(started&&!player.dead)troca();}};}
  /* o que cai de quem morre fala o nome do que ficou */
  {const V=Object.keys(SAI).filter(k=>A(k)==='w'||A(k)==='a').map(k=>[antes[k].toLowerCase(),k]).sort((a,b)=>b[0].length-a[0].length),o=dropLoot;dropLoot=function(z,x,zz,label,...r){let l=label;if(typeof l==='string'){const m=l.toLowerCase();for(const k in NOME)if(antes[k]&&m===antes[k].toLowerCase()){l=V8.nomeDe(k)||NOME[k][0];/* o nome de hoje: com o antigo, sabre e martelo de guerra caíam sem modelo */break;}for(const[n,k]of V)if(m===n){l=SAI[k]?V8.nomeDe(SAI[k]):Math.round(VA(k))+' Lume';break;}}return o.call(this,z,x,zz,l,...r);};}
  /* ---- tine: o bronze anda com quem o carrega; o sininho agora é periapto e volta a avisar ---- */
  {let px=0,pz=0,an=0,sT=4;const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);if(!started||player.dead)return;const d=Math.hypot(player.pos.x-px,player.pos.z-pz);px=player.pos.x;pz=player.pos.z;if(d<3&&(player.weapon==='badalo'||player.armor==='malhaSineiro')){an+=d;if(an>7.5){an=0;V8.som('bell',px,pz,{v:.035,rate:1.7+R()*.2});}}
    if((sT-=dt)<0){sT=4;if(V8.eq.periapto==='sininho'){const e=enemies.find(q=>q.especie&&!q.dead&&q.zone===player.zone&&q.pos.distanceTo(player.pos)<38);if(e){sT=16;V8.som('bell',px,pz,{v:.10,rate:2.6});V8.ouve&&V8.ouve('o sininho tine',e.pos.x,e.pos.z);}}}};}
  /* ---- no chão: o globo tem a cor certa, a coisa fica deitada embaixo dele, e o aviso de pegar mostra o ícone ---- */
  {const NM=[];const nomes=()=>{if(!NM.length)for(const k of V8.catalogo.lista()){const n=V8.nomeDe(k);if(n&&n.length>3)NM.push([n.toLowerCase(),k]);}NM.sort((a,b)=>b[0].length-a[0].length);return NM;};
    const chave=V8.chaveDe=t=>{t=String(t||'').toLowerCase();const q=t&&nomes().find(n=>t.includes(n[0]));return q?q[1]:null;};
    const rar=k=>{const a=A(k),b=B(k),r=k==='g:palida'?'raro':a==='w'?WEAPONS[b].rarity:a==='a'?ARMORS[b].rarity:a==='p'?PE[b][6]:'';return r==='lendario'?'unico':r;};
    if(V8.globos){const o=V8.globos.raridade;V8.globos.raridade=l=>{const k=!/\bLume\b/.test(l)&&chave(l),r=k&&rar(k);return r&&V8.globos.COR[r]?r:o(l);};}
    {const o=dropLoot;dropLoot=function(z,x,zz,l,...r){const it=o.call(this,z,x,zz,l,...r);if(it)it.chave=chave(it.label||l);return it;};}
    const TAM={w:.95,a:.72,p:.34,g:.26,k:.28,c:.26},M=[],bx=new THREE.Box3(),tm=new THREE.Vector3(),ct=new THREE.Vector3();
    /* deita pelo lado mais fino, com a face para cima, e mede só o que aparece. Arma e escudo ficam do tamanho que têm na mão (entre 45 cm e 1,90 m); anel e colar, um pouco maiores que o real, para se ver */
    const um=new THREE.Box3(),LISO=/^(w:|k:esc_|p:(an[A-Z]|pe[A-Z]|sininho)|g:palida)/,JOIA={an:.17,pe:.24,si:.26};
    const mede=m=>{m.updateMatrixWorld(true);bx.makeEmpty();m.traverse(n=>{if(!n.isMesh||!n.visible||!n.geometry)return;if(!n.geometry.boundingBox)n.geometry.computeBoundingBox();bx.union(um.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld));});bx.getSize(tm);return isFinite(tm.x)&&Math.max(tm.x,tm.y,tm.z)>0;};
    /* a pedra desenhada pode ficar acima do chão de cálculo: um raio de cima acha a face que se vê, e mais quatro em volta dão a inclinação. Uma vez por item */
    const RC=new THREE.Raycaster(),O_=new THREE.Vector3(),DN=new THREE.Vector3(0,-1,0),N_=new THREE.Vector3(),CX=new THREE.Box3(),QY=new THREE.Quaternion(),UP=new THREE.Vector3(0,1,0);
    const bate=(Ms,x,z,c)=>{let y=null,q=null;for(const o of Ms){O_.set(x,c+.5,z);RC.set(O_,DN);RC.near=0;RC.far=.85;let R;try{R=RC.intersectObject(o,false);}catch(e){continue;}for(const h of R){if(!h.face)continue;N_.copy(h.face.normal).transformDirection(o.matrixWorld);if(N_.y<.6)continue;if(y===null||h.point.y>y){y=h.point.y;q=o;}break;}}return[y,q];};
    const assenta=(g,rx,rz,x,z,c)=>{const Ms=[];scene.traverseVisible(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh)return;const ge=o.geometry,mt=Array.isArray(o.material)?o.material[0]:o.material;if(!ge||!ge.attributes.position||!mt||mt.transparent&&mt.opacity<.6||mt.depthWrite===false)return;if(!ge.boundingBox)ge.computeBoundingBox();CX.copy(ge.boundingBox).applyMatrix4(o.matrixWorld);if(x<CX.min.x||x>CX.max.x||z<CX.min.z||z>CX.max.z||CX.max.y<c-.35||CX.min.y>c+.5)return;Ms.push(o);});
      const[y0,o]=bate(Ms,x,z,c);if(y0===null)return;const ca=Math.cos(g.rotation.y),sa=Math.sin(g.rotation.y),em=(a,b)=>{const v=bate([o],x+a*ca+b*sa,z-a*sa+b*ca,c)[0];return v===null||Math.abs(v-y0)>.3?y0:v;},ax=em(rx,0),bx_=em(-rx,0),az=em(0,rz),bz=em(0,-rz);
      QY.setFromUnitVectors(UP,N_.set(-(ax-bx_)/(2*rx),1,-(az-bz)/(2*rz)).applyAxisAngle(UP,g.rotation.y).normalize());g.quaternion.premultiply(QY);g.position.y=y0+Math.max(0,(ax+bx_)/2-y0,(az+bz)/2-y0)+.012;};
    const deita=it=>{const ch=ALIAS[it.chave]||it.chave,F=V8.estudio&&V8.estudio.FAB[ch];if(!F)return null;const m=new THREE.Group(),v=new THREE.Group(),q=new THREE.Group(),g=new THREE.Group();try{F(m);}catch(e){return null;}if(!mede(m))return null;const a=A(it.chave),L=Math.max(tm.x,tm.y,tm.z);v.add(m);
      if(LISO.test(ch)){const f=Math.min(tm.x,tm.y,tm.z);if(f===tm.z)v.rotation.x=-Math.PI/2;else if(f===tm.x)v.rotation.z=Math.PI/2;}else if(a==='a'&&tm.y>tm.z)v.rotation.x=-Math.PI/2+.06;
      q.add(v);q.scale.setScalar((a==='w'||/^k:esc_/.test(ch)?Math.min(1.9,Math.max(.45,L)):a==='p'&&JOIA[B(ch).slice(0,2)]||TAM[a])/L);if(!mede(q))return null;bx.getCenter(ct);const rx=Math.max(.05,tm.x*.45),rz=Math.max(.05,tm.z*.45);q.position.set(-ct.x,-bx.min.y,-ct.z);g.add(q);
      g.position.set(it.x,floorYAt(it.zone,it.x,it.z)+.012,it.z);g.rotation.y=(it.x*7+it.z*3)%6.28;try{assenta(g,rx,rz,it.x,it.z,g.position.y-.012);}catch(e){console.warn('largado no piso',e);}g.userData.keep=true;g.traverse(n=>{n.castShadow=false;});scene.add(g);return g;};
    let t=0;const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);if((t-=dt)>0)return;t=.5;/* o que se larga da bolsa entra por outro caminho: ganha aqui o mesmo globo e o mesmo modelo */for(const it of lootDrops)if(it.chave===undefined){it.chave=chave(it.label);if(it.chave&&!it.globo&&V8.globos&&V8.globos.luz){it.raro=V8.globos.raridade(it.label);const g=V8.globos.luz(it.raro);g.position.set(it.x,floorYAt(it.zone,it.x,it.z)+.62,it.z);scene.add(g);it.globo=g;V8.globos.L.push(it);if(it.mesh)it.mesh.visible=false;}}
      for(let i=M.length-1;i>=0;i--){const[it,g]=M[i];if(!lootDrops.includes(it)||it.zone!==player.zone||Math.hypot(it.x-player.pos.x,it.z-player.pos.z)>26){if(g){scene.remove(g);g.traverse(n=>n.geometry&&n.geometry.dispose());}M.splice(i,1);}}
      if(M.length<10)for(const it of lootDrops)if(it.chave&&it.zone===player.zone&&Math.hypot(it.x-player.pos.x,it.z-player.pos.z)<20&&!M.some(q=>q[0]===it)){M.push([it,deita(it)]);break;}};
    const pr=document.getElementById('prompt');new MutationObserver(()=>{const s=pr.querySelector('span');if(!s||pr.querySelector('.ic'))return;const k=chave(s.textContent),u=k&&url(k);if(!u)return;const i=new Image();i.className='ic';i.alt='';i.src=u;i.style.cssText='height:5.4vh;width:5.4vh;object-fit:contain;vertical-align:middle;margin:0 .8vh';pr.insertBefore(i,s);}).observe(pr,{childList:true});}
  /* ---- a mochila em grade: ícones à esquerda, a coisa escolhida grande no meio, quem a carrega de pé à direita ---- */
  {const css=document.createElement('style');css.textContent=`
  body #equip{background:linear-gradient(90deg,rgba(5,4,4,.80),rgba(5,4,4,.62) 55%,rgba(5,4,4,.34))!important;-webkit-backdrop-filter:blur(9px) saturate(.75);backdrop-filter:blur(9px) saturate(.75)}
  body #equipList .v8grade{grid-template-columns:minmax(0,39vw) minmax(260px,24vw) minmax(280px,1fr)!important;gap:0 2.4vw!important}
  body .v8grade .v8cab{grid-row:1}body .v8grade>div:has(#v8gr){grid-row:2;grid-column:1}body .v8grade>#v8fi{grid-row:2;grid-column:2}body .v8grade>div:has(#v8pv){grid-row:2;grid-column:3}body .v8grade .v8base{grid-row:3}
  body .v8grade #v8gr{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(9.6vh,1fr));gap:.7vh;align-content:start;padding:2px 8px 2px 2px!important}
  body .v8grade #v8gr h4{display:none!important}
  body .v8grade .v8i{height:auto!important;min-height:0!important;aspect-ratio:1;display:block!important;padding:0!important;border:0!important;background:rgba(9,8,7,.58)!important;box-shadow:inset 0 0 0 1px rgba(161,139,101,.17)!important}
  body .v8grade .v8i.of{display:none!important}
  body .v8grade .v8i img{position:absolute;inset:7%;width:86%!important;height:86%!important;object-fit:contain;filter:drop-shadow(0 .4vh .5vh rgba(0,0,0,.7))}
  body .v8grade .v8i .nm{display:none}body .v8grade .v8i .q{position:absolute;right:.7vh;bottom:.3vh;min-width:0;font:500 max(12px,1.7vh)/1.2 Alegreya Sans,sans-serif!important;color:#e2d8c2;text-shadow:0 1px 3px #000,0 0 4px #000}
  body .v8grade .v8i em{left:8%!important;bottom:4%!important;max-width:56%}
  body .v8grade .v8i:hover{background:rgba(34,28,23,.62)!important}
  body .v8grade .v8i.sel,body .v8grade .v8i:focus-visible{background:radial-gradient(ellipse at 50% 60%,rgba(120,26,24,.42),rgba(20,8,8,.62))!important;box-shadow:inset 0 0 0 2px #97262a!important;outline:0}
  body .v8grade .v8fi{border:0;padding:0 4px!important}body .v8grade .v8fi .v8fx{width:min(23vw,31vh)!important;height:min(23vw,31vh)!important;margin:.6vh auto 1.4vh}
  body .v8grade .v8fi .v8ac{background:none}
  body .v8grade .v8co{grid-template-columns:1fr!important}body .v8grade .v8i.ves{box-shadow:inset 0 0 0 1px rgba(201,168,106,.55)!important}body .v8grade .v8i.ves::before{content:'';position:absolute;left:0;top:0;z-index:1;border-top:1.9vh solid #c9a86a;border-right:1.9vh solid transparent}body .v8grade .v8co .v8s{width:7.2vh!important;height:6.3vh!important;background:rgba(9,8,7,.5);font-size:max(10px,1.3vh)!important}body .v8grade .v8co .v8s img{width:94%!important;height:94%!important;object-fit:contain}
  body .v8grade #v8pv canvas{height:100%!important}body .v8grade .v8re{grid-template-columns:auto 1fr!important;gap:.3vh 1.4vh!important}body .v8grade .v8re dd{text-align:right;margin:0}body .v8grade .v8co{height:calc(100dvh - 45vh)!important}body .v8grade .v8co .v8s{height:5.6vh!important}
  body .v8grade .lume{color:#cbbd9d;font-size:max(15px,2vh)}body .v8grade .lume b{font-weight:400;color:#eadfc6}
  @media(max-width:980px){body #equipList .v8grade{grid-template-columns:1fr!important}body .v8grade>div,body .v8grade>#v8fi{grid-column:1!important;grid-row:auto!important}}`;document.head.appendChild(css);}
  V8.catalogo={NOME,SAI,PNG,url,troca,antes,lista:()=>[...Object.keys(WEAPONS).filter(k=>!WEAPONS[k].natural).map(k=>'w:'+k),...Object.keys(ARMORS).map(k=>'a:'+k),...Object.keys(PE).map(k=>'p:'+k),...Object.keys(IT)].filter(k=>!saiu(k))};
}
