/* ---------- DIVERSOS (docs/ITENS-DIVERSOS.md) ----------
   Ferramenta, casa, papel, chave, mercadoria, religioso, pessoal e estranho. Todos têm peso, preço,
   desenho e quem compra; só diz "Faz" o que já faz alguma coisa no jogo de hoje. Valor: prata vezes 4. */
diversos:{
  const IT=V8.ITENS,LO=V8.LOJAS,CO=V8.coisas,FD=V8.FICHAS_DIV,R=Math.random,hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */,fe=t=>flashPrompt(t);
  if(!IT||!CO||!FD||!V8.coisas.de){console.warn('diversos sem mochila ou sem desenho');break diversos;}
  /* as duas que não pedem missão: ficam aqui porque a lista gerada as deixa de fora */
  FD.push(['prataFalsa','Lume falso',.005,1,'receptador','Mercadoria'],['chaveFerro','Chave de ferro',.35,2,'ninguém','Chaves']);
  const E=V8.diversos={incenso:0,reza:-9,pente:-9,vela:-9},D={},conta=k=>player.kit['div_'+k]||0,gasta=k=>V8.tiraItem({k:'k:div_'+k,est:''},1),frase=n=>((CO.LV[n]||{}).d||'').split(' · ').slice(1).join(' · ');
  const vez=(q,diz)=>{if(Math.floor(E[q])===Math.floor(hoje())){fe(diz);return false;}E[q]=hoje();return true;};
  /* ---- papéis ---- */
  const LER={livroEncadernado:['Livro encadernado',['A ilha não tinha nome até alguém precisar cobrar imposto dela.','Os que vieram primeiro contavam os invernos pelos mortos. Pararam quando o número ficou feio.','Aqui falta uma folha. A de trás continua como se nada faltasse.']],
   livroContas:['Livro de contas',['Dezessete nomes. Treze riscados. Quatro com a mesma letra ao lado: “vai pagar”.','A soma não fecha. Fecha se você contar um homem duas vezes.']],
   diarioViagem:['Diário de viagem',['Terceiro dia. O sino toca mais perto do que ontem, e eu não andei.','A água do cantil tem gosto de moeda. Bebi mesmo assim.','Se alguém achar isto, diga à Inês que a culpa era minha.']],
   listaDividas:['Lista de dívidas',['Duarte: três. Bento: um pão, e ele sabe. A viúva: nada. Ela paga em silêncio.']],
   cartaAmor:['Carta de amor',['“Não me espera na ponte. Me espera depois dela.” Sem nome. Molhada de um lado só.']],
   cartaSelada:['Carta selada',['O lacre está inteiro. Aberta, vale menos, e quem mandou fica sabendo.']]};
  const USO={};for(const k in LER)USO[k]=['Ler',.8,()=>{const L=LER[k];showDialogue(L[0],L[1][Math.floor(hoje()*3+k.length)%L[1].length]);},k==='cartaSelada'?null:'Lê-se.'];
  USO.mapaMao=['Abrir',1.2,()=>{const p=PLACES.filter(p=>!knownPlaces.has(p.id));if(!p.length)return fe('Tudo o que está aqui, você já andou.');const q=p[Math.floor(R()*p.length)];knownPlaces.add(q.id);gasta('mapaMao');fe('Mão torta, mas serve. Agora você sabe onde fica: '+q.name+'.');},'Marca um lugar no seu mapa.'];
  USO.tesoura=['Cortar pano',3,()=>{if(conta('linho')){gasta('linho');player.bandage+=3;return fe('Três tiras limpas, sem perda.');}if(player.kit.con_remendo>0){V8.tiraItem({k:'k:con_remendo',est:''},1);player.bandage++;return fe('Uma tira. O resto era só buraco.');}fe('Falta pano: linho, ou um remendo.');},'Corta linho em três curativos, ou um remendo em um.'];
  USO.incenso=['Acender',1.2,()=>{gasta('incenso');E.incenso=hoje()+.12;fe('A fumaça cobre o seu cheiro. E o de outras coisas.');},'Por umas horas, bicho não fareja sangue nem comida em você.'];
  USO.velaVotiva=['Acender',1.4,()=>{if(!vez('vela','Uma por dia. Morto também tem paciência.'))return;gasta('velaVotiva');addKarma(1);fe('Acesa por alguém. Alguém vai notar.');},'Acesa por um morto, conta a seu favor. Uma por dia.'];
  USO.rosarioMadeira=['Rezar',3,()=>{if(!vez('reza','Você já pediu hoje.'))return;player.pain=Math.max(0,player.pain-15);fe('Conta por conta. A dor escuta um pouco.');},'Acalma a dor, uma vez por dia.'];
  USO.penteOsso=['Pentear',1.6,()=>{if(!vez('pente','Já está em ordem.'))return;fe('Em ordem. Hoje te olham no rosto antes de olhar a bolsa.');},'Por um dia, compra-se um pouco mais barato.'];
  /* prata falsa: três em quatro passam; a que soa surda fecha a banca por três dias */
  const FECHA=V8.bancaFechada={};
  USO.prataFalsa=['Passar adiante',1,()=>{let v=null,m=3.4;for(const q of villagers){if(q.dead||q.dentro||q.isKid||q.menino||q.hostile||!q.named||(q.zone||'vila')!==player.zone)continue;const d=Math.hypot(q.pos.x-player.pos.x,q.pos.z-player.pos.z);if(d<m){m=d;v=q;}}
    if(!v)return fe('Falta alguém com pressa.');gasta('prataFalsa');if(R()<.75){player.coins+=4;return fe('Passou. O troco é de verdade. +4 Lume.');}
    const sv=((V8.GENTE||{})[v.p]||{}).s||'',id=sv.startsWith('loja:')&&LO&&LO[sv.slice(5)]?sv.slice(5):null;if(id)FECHA[id]=hoje()+3;if(v.p&&V8.lembra)V8.lembra(v.p,'me passou Lume falso',-3);addKarma(-2);fe('Soou surda na mesa. '+(id?'A banca fecha para você.':'A conversa acabou.'));},'Vale quatro Lume para quem não escuta o som. Descoberta, fecha a loja por três dias.'];
  const PASSA={chaveFerro:'Abre de noite uma porta de casa, sem barulho. Uma vez: depois trocam a fechadura.',gazuas:'Ajuda a arrombar porta à noite.',balancaMercado:'Com os pesos, ninguém te engana: compra-se e vende-se um pouco melhor.',pesosChumbo:'Sem a balança, não servem para nada.',anzolLinha:'Peixe raro morde um pouco mais.'};
  /* ---- entrada na mochila ---- */
  for(const[id,n,kg,val,quem,cat]of FD){const k='div_'+id;D[id]={n,quem,cat};player.kit[k]=player.kit[k]||0;KIT_KG[k]=kg;KIT_NAME[k]=n;
    IT['k:'+k]=[[()=>player.kit[k]||0,v=>{player.kit[k]=v;}],n,/Ferramentas|ofício|Chaves/.test(cat)?'ofício':'mercadoria',kg>12?[3,3]:kg>=4?[2,2]:/Ancinho|Vassoura|Serrote|Alaúde/.test(n)?[1,3]:[1,1],kg>=4?1:kg>.6?3:8,0,val,frase(n)];}
  const V={'g:minerio':'Minério de ferro','g:osso':'Osso','g:pena':'Pena','g:presa':'Dente de fera','g:gema':'Pedras preciosas','g:sal':'Sal em bloco','k:armadilha':'Armadilha de caça'};for(const id in D)V['k:div_'+id]=D[id].n;V['k:div_prataFalsa']='Prata falsa';/* Lume falso usa o desenho da prata falsa, que já existe */
  const F=V8.estudio&&V8.estudio.FAB;for(const k in V){if(!CO.LV[V[k]]||!IT[k]){console.warn('diverso sem desenho: '+V[k]);continue;}V8.coisas.de[k]=V[k];if(F)F[k]=g=>{const o=CO.malha(V[k],.5);o.geometry=o.geometry.clone();o.castShadow=false;g.add(o);};}
  /* ---- usar e ficha ---- */
  const _ue=V8.usoExtra;V8.usoExtra=k=>{const u=k.startsWith('k:div_')&&USO[k.slice(6)];if(!u)return _ue(k);return[u[0],()=>{if(conta(k.slice(6))>0)V8.faz(u[0].toLowerCase(),u[1],()=>{if(conta(k.slice(6))>0)u[2]();});}];};
  const _fi=V8.ficha;V8.ficha=it=>{const h=_fi(it),id=it.k&&it.k.startsWith('k:div_')&&it.k.slice(6),d=id&&D[id];if(!d)return h;const f=USO[id]?USO[id][3]:PASSA[id];return h.replace('</dl>',(f?'<dt>Faz</dt><dd>'+f+'</dd>':'')+(/^ningu/.test(d.quem)?'':'<dt>Quem quer</dt><dd>'+d.quem+'</dd>')+'</dl>');};
  /* ---- o que muda sem usar ---- */
  if(V8.cheiro){const c=V8.cheiro;V8.cheiro=()=>E.incenso>hoje()?0:c();}
  {const o=stealthRoll;stealthRoll=function(){const q=o();if(conta('gazuas')&&!q.ok&&q.total+3>=14)return{...q,total:q.total+3,ok:true};return q;};}
  {const o=V8.preco;V8.preco=function(k,vende,e){const q=o(k,vende,e);let m=1;if(conta('balancaMercado'))m*=vende?1.06:.95;if(!vende&&Math.floor(E.pente)===Math.floor(hoje()))m*=.97;if(m!==1)q.p=Math.max(1,Math.round(q.p*m));return q;};}
  {const o=tryFish;tryFish=function(){const p=player.goods.peixe;o.apply(this,arguments);if(conta('anzolLinha')&&player.goods.peixe>p&&R()<.08){player.goods.peixe--;player.goods.peixeRaro++;fe('O anzol torto pegou outra coisa. Olho demais.');}};}
  /* ---- quem compra e quem vende ---- */
  if(LO){const Q={ferreiro:/ferreiro|latoeiro|quem a armou/,feirante:/feirante|camponês|moleiro|caçador|arqueiro|artesão|mateiro|açougueiro/,taverneiro:/taverneiro|jogador|músico|cozinheiro/,curtidor:/curtidor|costureira/,cirurgiao:/barbeiro/,leocadia:/mercador|escriba|ourives|cobrador|guilda|carpinteiro|vidreiro|estudioso|andarilho/,ifigenia:/costureira|sacristão|devoto|dama/,benedita:/pescador/,severo:/pescador|cozinheiro/,nevoa:/estudioso|devoto|sacristão|coveiro|ourives/};
    for(const id in Q)if(LO[id]){const f=LO[id][2];LO[id][2]=k=>f(k)||k.startsWith('k:div_')&&!!D[k.slice(6)]&&Q[id].test(D[k.slice(6)].quem);}
    const S={feirante:[['tigela',2],['pratoMadeira',1],['colherOsso',3],['facaMesa',2],['panelaFerro',1],['balde',1],['vassoura',1],['cestaVime',2],['penteOsso',1],['copoChifre',1]],taverneiro:[['baralhoGasto',1],['banco',1]],curtidor:[['linho',2],['laFiada',2],['couroCurtido',1]],ifigenia:[['tesoura',1],['velaVotiva',4],['laFiada',2],['linho',3],['rosarioMadeira',1]],benedita:[['anzolLinha',3],['redePesca',1]],leocadia:[['livroEncadernado',1],['pergaminhoBranco',2],['penaTinteiro',1],['balancaMercado',1],['pesosChumbo',1],['mapaMao',2],['especiaria',1],['tecidoEnrolado',1]],receptador:[['gazuas',1],['dadoViciado',1],['salvoconduto',1],['mapaMao',1]],nevoa:[['fossil',1],['ambar',1],['incenso',2],['conchaOutroMar',1],['fragmentoNaoAquece',1]]};
    for(const id in S)if(LO[id]&&LO[id][3])for(const[k,n]of S[id]){if(D[k])LO[id][3].push(['k:div_'+k,n]);else console.warn('banca pede o que não existe: '+k);}
    const _al=V8.abreLoja;V8.abreLoja=id=>{if(id==='ferreiro'&&V8.loja){const L=V8.loja(id),d=Math.floor(hoje());if(L.div!==d){L.div=d;for(const k of['tesoura','barraFerro','chaveFerro'])L.st['k:div_'+k]=1;}}return _al(id);};}
  /* ---- casa arrombada: quase sempre sai coisa de casa, com dono ---- */
  const CASA=['pratoEstanho','panelaFerro','chaleira','espelhoBronze','medalhaoCabelo','navalha','livroEncadernado','livroContas','cartaAmor','especiaria','tesourinha','iconePintado','penteOsso','brinquedoMadeira','frigideira','relicario','tesoura','chaveFerro'];
  if(V8.rouba){const o=V8.rouba;V8.rouba=()=>{if(R()>.65)return o();const CA=CASA.filter(q=>!(V8.saiu&&V8.saiu('k:div_'+q))),id=CA[Math.floor(R()*CA.length)],k='k:div_'+id;if(!V8.temLugar(k))return'';V8.dar(k,1);V8.furto[k]=1;return D[id].n;};}
  /* a chave certa dispensa a gazua: a porta abre sem sorte nem barulho */
  setTimeout(()=>{for(const it of interactables)if(/^Arrombar/.test(it.label)&&!it.comChave){it.comChave=1;const f=it.fn;it.fn=function(...a){if(!conta('chaveFerro'))return f.apply(this,a);const s=stealthRoll;stealthRoll=()=>({ok:true,total:20,roll:20});try{gasta('chaveFerro');fe('A chave entra. Alguém vai trocar esta fechadura.');return f.apply(this,a);}finally{stealthRoll=s;}};}},0);
  if(LO){const _ab=V8.abreLoja;V8.abreLoja=id=>{if(FECHA[id]>hoje())return fe('A banca está fechada para você. O Lume ainda soa na cabeça dela.');return _ab(id);};if(LO.receptador&&LO.receptador[3])LO.receptador[3].push(['k:div_prataFalsa',6]);}
  /* ---- o morto larga o que levava ---- */
  const BOLSO=[[/soldad|guarda|mil[ií]cia|carcereir|cerco/i,['dadoViciado','baralhoGasto','cartaAmor','facaMesa','lima']],[/mineir|capataz/i,['alicate','lima','dadoViciado','colherOsso']],[/sacrist|cripta|bispo|nave|monge|sineir/i,['rosarioMadeira','velaVotiva','incenso','mortalha']],[/./,['colherOsso','penteOsso','diarioViagem','cartaAmor','medalhaoCabelo','anzolLinha','tigela','listaDividas']]];
  V8.caiItem=(z,x,zz,k,nome,des,cb)=>{const it=dropLoot(z,x,zz,nome.toLowerCase(),()=>{V8.dar(k,1);cb&&cb();fe('Pegou: '+nome+'.');});if(it&&it.mesh&&des){it.mesh.clear();it.mesh.add(CO.malha(des,.22));it.mesh.scale.setScalar(1);}return it;};
  const _rd=rollDrop;rollDrop=function(e){_rd(e);if(!e||e.isVillager||e.animal||e.boss||e.especie||R()>.16)return;const n=(e.baseName||'')+' '+(e.name||''),L=BOLSO.find(b=>b[0].test(n))[1].filter(q=>!(V8.saiu&&V8.saiu('k:div_'+q))),id=L[Math.floor(R()*L.length)];V8.caiItem(e.zone,e.pos.x-.7,e.pos.z-.7,'k:div_'+id,D[id].n,D[id].n);};
  /* ---- guardar ---- */
  const CH=Object.keys(D).map(k=>'div_'+k),num=(v,a,b,q)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):q;
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),kitDiv:Object.fromEntries(CH.filter(k=>player.kit[k]).map(k=>[k,player.kit[k]])),diversos:{...E},bancaFechada:{...FECHA}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{const q=v&&v.kitDiv||{},e=v&&v.diversos||{};for(const k of CH)player.kit[k]=Math.floor(num(q[k],0,999,0));_ax(v);const bf=v&&v.bancaFechada||{};for(const k in FECHA)delete FECHA[k];for(const k in bf)if(LO&&LO[k]&&Number.isFinite(bf[k]))FECHA[k]=bf[k];for(const k in E)E[k]=num(e[k],-9,1e6,k==='incenso'?0:-9);};
  V8.div={D,CH,USO};
}
