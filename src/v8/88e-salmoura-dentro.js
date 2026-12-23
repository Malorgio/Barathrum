/* ---------- V8.43c — SALMOURA POR DENTRO ----------
   As dezesseis casas de ofício, o armazém, a capela, o farol e a capela afogada já vêm mobiliados na obra (88c).
   Aqui moram as leituras, a tranca da noite, a luz de quem entra e a câmera entre paredes. */
{
  const S=V8.salmoura,{OX,OZ,K}=S,AG=-6,hyp=Math.hypot;
  const luz=new THREE.PointLight(0xff9a48,0,9,1.6);luz.castShadow=false;scene.add(luz);V8.luzCasa=luz;
  const LER=[
   ['barcos',s=>[.22,-.1],1.0,'O pote de palitos',(c)=>()=>showDialogue('O pote de palitos','Nove palitos de junco num pote de barro. Todos do mesmo tamanho, e cortados há pouco: a ponta ainda está verde.')],
   ['barcos',s=>[-1.6,.1],1.2,'Os catorze barcos',(c)=>()=>showDialogue('Catorze barcos de pau','Catorze cascos entalhados, enfileirados na mesa. Nove têm um risco de faca na proa. Um deles está virado de quilha para cima, e ninguém o desvirou.')],
   ['credora',s=>[-.6,.0],1.2,'O caderno de capa molhada',(c)=>()=>showDialogue('O caderno','Contas em letra miúda, nome por nome: barco, rede, telhado, remédio. No meio, uma folha em outra letra, com um nome por ano. A tinta da última linha brilha como se acabasse de ser escrita.')],
   ['fumo',s=>[s.w/2-1.5,0],1.7,'O fumeiro',(c)=>()=>showDialogue('O fumeiro','Brasa baixa debaixo de cinza velha. A pedra da lareira está gasta numa concha, de três gerações de mão que atiçam. Não há uma ponta de lenha nova. A brasa está acesa assim mesmo.')],
   ['sal',s=>[-.1,.6],1.2,'A raspadeira',(c)=>()=>showDialogue('A raspadeira','Uma lâmina de ferro sem fio, gasta de lado. O sal que ela tirou está numa gamela à parte, mais cinzento que o outro, e tem cheiro de vela.')],
   ['torto',s=>[-.9,.5],1.0,'O prumo',(c)=>()=>showDialogue('O prumo','Um peso de ferro num fio, pendurado da viga. Ele cai reto como deve. A parede atrás dele está inclinada: daqui de dentro, é a casa que está certa e a janela é que pende.')],
   ['velas',s=>[-.45,1.4],1.0,'A vela sem nome',(c)=>()=>showDialogue('A vela sem nome','Uma vela mais grossa que as outras, separada na ponta da mesa. Todas as do varal levam um nome riscado no sebo. Esta não. O pavio já foi aceso uma vez e apagado com os dedos.')],
   ['rede',s=>[.7,-.3],1.2,'A rede sem fim',(c)=>()=>showDialogue('A rede sem fim','Uma rede presa na viga, que desce até o chão e continua dobrada no cesto. No meio, o nó muda de mão: até ali, o nó que a Perpétua ensina; dali em diante, um nó que ninguém em Salmoura sabe dar.')],
   ['rede',s=>[-(s.w/2)+1.9,-(s.d/2)+1.6],1.2,'O lado dele da cama',(c)=>()=>showDialogue('O lado dele da cama','Um lado do colchão fundo e amassado. O outro, liso, com um par de botas molhadas embaixo. A água das botas não seca, e o lado de Zeferino nunca foi desfeito.')],
   ['caldo',s=>[.6,.1],1.0,'A tigela pequena',(c)=>()=>showDialogue('A tigela pequena','Dez tigelas viradas na mesa comprida. Uma décima primeira no canto, de borda baixa, lavada e seca, com uma colher do tamanho de um dedo. Em Salmoura ninguém tem colher daquele tamanho.')],
   ['caldo',s=>[s.w/2-1.5,0],1.4,'Servir-se do caldo',(c)=>()=>{const m=c.caldoDia===gameDay;if(m)return showDialogue('A panela','A concha está virada para baixo. Hoje você já comeu daqui.');c.caldoDia=gameDay;player.hunger=Math.min(100,player.hunger+38);player.cold=Math.max(0,player.cold-25);player.thirst=Math.min(100,player.thirst+15);showDialogue('A panela','Caldo de peixe com sal grosso, que não ferve nem esfria. A concha fica sempre do lado de quem chega.');}],
   ['mastro',s=>[-.6,-(s.d/2)+1.0],1.2,'As tábuas por pregar',(c)=>()=>showDialogue('As tábuas por pregar','Tábuas aplainadas, cada uma com um nome a giz, esperando o mastro. A de cima é a dela: Perpétua, riscado a faca, e o lugar da data em branco.')],
   ['mastro',s=>[-.2,.5],1.0,'A caixa de pregos',(c)=>()=>showDialogue('A caixa de pregos','Pregos de cobre em montes de nove. Um monte tem oito. Ela não deixa ninguém completar.')],
   ['estaleiro',s=>[-.7,-.9],1.7,'O décimo quinto casco',(c)=>()=>showDialogue('O décimo quinto casco','Quilha e cavernas de um barco sem uma única tábua. Salmoura tem catorze barcos. O Celestino diz que este é para quando um voltar sem dono. As cavernas já estão secas há anos.')],
   ['alagada',s=>[-.4,.9],1.3,'O piso que cede',(c)=>()=>showDialogue('O piso que cede','Metade do assoalho afundou e a água do lago entra rasa, sem pressa. A cama subiu em tijolos, e os tijolos em outros tijolos. Ninguém dorme aqui desde a última cheia. A cama está feita.')],
   ['botas',s=>[s.px+s.pw/2+.5,(s.d/2)-.7],0.9,'As botas na porta',(c)=>()=>showDialogue('As botas na porta','Botas de pescador, de cano alto, encostadas por dentro da porta e viradas para fora. Estão sempre secas. O barro da sola é de um fundo escuro que não é o deste lago.')],
   ['vazia',s=>[-.5,-.5],1.3,'A mesa posta',(c)=>()=>showDialogue('A mesa posta','Quatro tigelas, quatro colheres, pó grosso por cima. O que havia dentro virou pedra. O banco da cabeceira foi empurrado para trás, como quem se levanta para atender a porta.')],
   ['passagem',s=>[.2,-(s.d/2)+.5],1.2,'As roupas nos pregos',(c)=>()=>showDialogue('As roupas nos pregos','Roupa seca de tamanhos diferentes, cada peça num prego com um nome a carvão. O último prego está vazio. Embaixo dele alguém escreveu: “o próximo”.')],
   ['criancas',s=>[s.px+s.pw/2+.3,(s.d/2)-.5],0.9,'Os riscos no batente',(c)=>()=>showDialogue('Os riscos no batente','Riscos de altura, dois nomes a faca: Lino e Marisa. Os de Lino sobem um palmo por inverno. Os de Marisa param no mesmo risco, apertados uns sobre os outros, há quatro invernos.')],
   ['criancas',s=>[-.5,.6],1.2,'Os barquinhos',(c)=>()=>showDialogue('Os barquinhos','Catorze barquinhos de casca enfileirados no chão, como os do Belmiro. Mais um no fim, de tábua clara: madeira de banco da capela, com um nome riscado que ninguém conseguiu ler.')],
   ['alga',s=>[-.3,-(s.d/2)+1.4],1.2,'O baú',(c)=>()=>showDialogue('O baú','Um baú de marinheiro com alga seca presa na tampa, como se tivesse vindo do fundo. A tranca está do lado de dentro.')]];
  const {madF,ferF}=V8.oficina,folhaG=new THREE.BoxGeometry(1.1,2.24,.06),INFO=[];
  for(const s of S.salas){const co=Math.cos(s.ry),si=Math.sin(s.ry),c=S.casas.find(c=>c.id===s.id)||{id:s.id,tipo:s.id},FL=s.y+AG;
    const mundo=(x,z)=>[s.u+OX+x*co+z*si,s.v+OZ-x*si+z*co],local=(x,z)=>{const a=x-OX-s.u,b=z-OZ-s.v;return[a*co-b*si,a*si+b*co];};
    const dentro=(x,z,m=0)=>{const[u,v]=local(x,z);return Math.abs(u)<s.w/2-.12+m&&Math.abs(v)<s.d/2-.12+m;},G=[];let porta=null,trava=null;
    if(s.casa){porta=new THREE.Mesh(folhaG,madF);const[x,z]=mundo(s.px,s.d/2);porta.position.set(x,FL+1.13,z);porta.rotation.y=s.ry;porta.castShadow=true;porta.userData.keep=true;for(const y of[-.7,.7]){const f=new THREE.Mesh(new THREE.BoxGeometry(.9,.06,.02),ferF);f.position.set(0,y,.04);porta.add(f);}porta.visible=false;scene.add(porta);G.push(porta);
      trava={id:'tranca',u:1e5,v:1e5,ry:s.ry,w:s.pw+.1,d:.12,r:1.4,y0:s.y-.2,y1:s.y+2.3,U:x-OX,V:z-OZ};S.blocos.push(trava);
      const[a,b]=mundo(s.px,s.d/2-.7);addInteract('vila',a,b,1.1,'Destrancar e sair',()=>{const[x,z]=mundo(s.px,s.d/2+1);player.pos.set(x,0,z);player.pos.sal=null;V8.som&&V8.som('tabua',x,z,{v:.4,rate:.7,ref:4,legenda:'a tranca corre'});},{cond:()=>!info.aberta});}
    const info={s,c,G,porta,trava,dentro,local,mundo,W:s.w,D:s.d,H:s.teto,FL,aberta:true,vis:false};INFO.push(info);c.dentroInfo=info;
    for(const[t,onde,r,l,f]of LER)if(t===c.tipo){const[a,b]=mundo(...onde(s));addInteract('vila',a,b,r,l,()=>f(c));}}
  S.casasDentro=INFO;
  /* casas de quem não atende: só a porta */
  for(const c of S.casas)if(!c.aberta&&c.porta)addInteract('vila',c.porta[0],c.porta[1],1.2,'Bater na porta',()=>{V8.som&&V8.som('impact',c.porta[0],c.porta[1],{v:.35,rate:.8,ref:4,legenda:'três batidas na madeira'});flashPrompt('Ninguém responde.');});
  /* quem mora: de dia, à mesa; de noite, se você ficou lá dentro, também. [dono, x, z, giro] */
  const DONO={barcos:['belmiro',-1.0,1.05,Math.PI],credora:['leocadia',-.6,-.2,0],fumo:['severo',-1.2,.6,0],velas:['ifigenia',-1.0,1.75,Math.PI],caldo:['domitila',1.0,.35,-Math.PI/2],rede:['rosalva',1.35,.4,-Math.PI/2],mastro:['perpetua',-.6,.05,0]};
  const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);const p=player.pos,on=player.zone==='vila';let perto=null;
    for(const q of INFO){const d=on?hyp(p.x-OX-q.s.u,p.z-OZ-q.s.v):1e9;q.vis=d<16;const ali=q.vis&&q.dentro(p.x,p.z,.3);if(q.vis&&(!perto||ali))perto=q;
      if(q.porta){q.aberta=!V8.trancada();q.porta.visible=!q.aberta&&d<90;q.trava.u=q.aberta?1e5:q.trava.U;q.trava.v=q.aberta?1e5:q.trava.V;}if(!q.vis)continue;
      const D=DONO[q.c.tipo],v_=D&&V8.corpoDe[D[0]],po=S.portas&&S.portas[S.casas.indexOf(q.c)];
      if(v_&&!v_.dead){const em=ali&&v_.dentro&&po&&po.c.gente.includes(v_);if(em&&!v_.emCasa){const[x,z]=q.mundo(D[1],D[2]);v_.emCasa=[x,q.FL+.02,z,q.s.ry+D[3]];v_.pos.x=x;v_.pos.z=z;}else if(!em&&v_.emCasa){v_.emCasa=null;v_.pos.x=po.x;v_.pos.z=po.z;}}}
    const no=perto&&perto.dentro(p.x,p.z,.3),l=perto&&S.lampadas&&S.lampadas.filter(l=>l[4]===perto.s.id).sort((a,b)=>b[3]/(4+hyp(b[0]+OX-p.x,b[2]+OZ-p.z))-a[3]/(4+hyp(a[0]+OX-p.x,a[2]+OZ-p.z)))[0];
    if(l){/* a chama alcança as pessoas do outro lado da sala, não só a parede dela */luz.distance=16;luz.position.set(l[0]+OX,l[1]+AG+.35,l[2]+OZ);const h=dayCycle.hour,dk=V8.ss(5.8,8,h)*V8.ss(19.6,17.4,h);luz.intensity=(no?V8.mix(15,1.8,dk):.5)*(.93+.07*Math.sin(performance.now()*.011));}else luz.intensity=0;
    const lj=V8.luzJanela;if(lj&&no&&perto.s.casa){const[x,z]=perto.mundo(perto.W/4,perto.D/2-.5),h=dayCycle.hour;lj.position.set(x,perto.FL+1.9,z);lj.intensity=6*V8.ss(5.8,8,h)*V8.ss(19.6,17.4,h);}};
  /* câmera: dentro, não sai da sala; fora, não atravessa casa, ponte nem tabuado */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;const p=player.pos;if(!S.dentro(x,z)&&!S.dentro(p.x,p.z))return false;const q=INFO.find(q=>q.vis&&q.s.id!=='afogada'&&q.dentro(p.x,p.z,.1));
    if(q){const[u,v]=q.local(x,z);if(v>q.D/2-.2&&Math.abs(u-q.s.px)<q.s.pw/2-.15&&y<q.FL+2.1&&q.aberta)return false;return y>q.FL+q.H-.15||Math.abs(u)>q.W/2-.28||Math.abs(v)>q.D/2-.28;}
    return K.tapada(x-OX,y-AG,z-OZ,.1,.9);};
}
