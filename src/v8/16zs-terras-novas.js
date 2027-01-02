/* ---------- V8.16zs — AS TERRAS NOVAS: NOME, DIVISA E LUGAR ----------
   Pedido de Felipe, 02/01/2027: dar nome a mais regiões, porque a exploração vive de entrar em terra diferente, e nenhuma delas vazia.
   Um quarto da ilha não tinha nome, e quatro terras antigas eram grandes demais. Aqui moram só os dados: a divisa de cada uma das dezesseis,
   os quatro lugares dela, o que se acha e quem guarda. A obra está em 89zzi2; quem diz o nome é 89zg; quem desenha no mapa, 89zc.
   Dez lugares são da Europa medieval, com forma daqui, e entraram no lugar de dez dos primeiros (pedido de Felipe, 02/01/2027).
   Nenhum nome antigo mudou: o save guarda as terras descobertas pelo nome.
   corta = tira esta parte de uma terra antiga; enche = só vale onde ninguém tinha nome. Coordenadas em metros, x leste, z sul.
   Os lugares ficam a mais de 270 m de qualquer lugar da Europa esquecida, os do jogo e os do PR #34. Ficha: docs/TERRAS-NOVAS.md */
terras:{
  const {ss,noise}=V8,I=V8.ilha,hyp=Math.hypot;if(!I||!V8.relevo)break terras;
  /* som: qual entrada a terra toca (89zz3e); rot: onde o nome se escreve no mapa; marca: o que aponta o caminho de um lugar ao outro */
  const T=[
    {id:'charneca',n:'Charneca Rasa',som:'campo',marca:'estaca',rot:[-5350,-170],enche:[[-7400,-700],[-4250,-900],[-4250,1000],[-7400,1300]]},
    {id:'nevoabaixa',n:'Campo da Névoa Baixa',som:'campo',marca:'lampiao',rot:[-2950,-360],enche:[[-4250,-900],[-1700,-700],[-1250,-250],[-1000,500],[-1900,700],[-2300,1000],[-4250,1000]]},
    {id:'colos',n:'Alto dos Colos',som:'serra',marca:'moledro',rot:[760,-430],enche:[[-1800,-1700],[-1000,-1250],[-400,-900],[300,-900],[700,-1300],[1900,-1300],[1900,-100],[1100,330],[300,250],[-300,350],[-1000,500],[-1250,-250],[-1700,-700]]},
    {id:'carvoeiros',n:'Terra dos Carvoeiros',som:'seco',marca:'talho',rot:[1230,1230],corta:[[1520,900],[2090,880],[2140,1430],[1520,1430]],enche:[[-250,250],[1100,300],[1900,-100],[2200,300],[2100,1500],[1300,2150],[700,2200],[450,1400],[250,900]]},
    {id:'varzea',n:'Várzea do Sal',som:'campo',marca:'estaca',rot:[-930,1900],enche:[[-2200,900],[-1000,300],[250,250],[450,1400],[700,2200],[1500,2000],[1500,3000],[-1700,3000],[-1700,2000],[-2300,1700]]},
    {id:'dremi',n:'Pontal dos Dremi',som:'ruina',marca:'moledro',rot:[-1650,-3260],corta:[[-2720,-4300],[-900,-4300],[-900,-3000],[-1500,-2650],[-2300,-2600],[-2720,-2950]],enche:[[-2720,-4300],[200,-4300],[200,-3000],[-2720,-2600]]},
    {id:'turfeira',n:'Turfeira Alta',som:'agua',marca:'estaca',rot:[1780,-2120],corta:[[1250,-2700],[2400,-2850],[2700,-2300],[2250,-1500],[2000,-1250],[1480,-1330],[1250,-1750]],enche:[[700,-2700],[2500,-2700],[2500,-1100],[700,-1100]]},
    {id:'bigornas',n:'Cabo das Bigornas',som:'ilha',marca:'ferro',rot:[4150,-3720],corta:[[2750,-4300],[3300,-4600],[5400,-4600],[5600,-3650],[4600,-3330],[3500,-3150],[2900,-3050],[2700,-3400]],enche:[[1200,-4700],[7000,-5600],[7000,-3300],[2500,-3000],[1200,-3600]]},
    {id:'vidro',n:'Costa do Vidro',som:'ilha',marca:'vidro',rot:[5900,-2520],corta:[[5150,-3600],[6700,-4200],[7400,-1500],[6900,-1300],[5150,-1450]],enche:[[5000,-4200],[7600,-4200],[7600,-1300],[5000,-1300]]},
    {id:'sede',n:'Chapada da Sede',som:'seco',marca:'cantaro',rot:[5120,1420],corta:[[3750,250],[4300,300],[6400,900],[6500,2050],[5200,2000],[4300,1750],[3750,1300]],enche:[[3700,200],[7000,800],[7000,2200],[3700,1500]]},
    {id:'ancoras',n:'Areal das Âncoras',som:'seco',marca:'estaca',rot:[3900,3330],corta:[[2850,2750],[3500,2700],[4200,3050],[5400,3250],[5400,4500],[2500,4500],[2600,3200]],enche:[[2400,2800],[5400,3200],[5400,4800],[2400,4800]]},
    {id:'sinos',n:'Ponta dos Sinos',som:'ruina',marca:'sineta',rot:[1895,3860],corta:[[1250,3000],[1900,2950],[2600,3200],[2500,4500],[900,4500],[900,3500]],enche:[[900,3000],[2600,2900],[2600,4700],[900,4700]]},
    {id:'lodo',n:'Costa do Lodo Morto',som:'agua',marca:'junco',rot:[-3080,3740],corta:[[-5000,2950],[-3200,2950],[-2500,3250],[-1700,3050],[-1700,4300],[-5200,4700],[-5500,3600]],enche:[[-2500,2050],[-1700,2050],[-1700,4700],[-5600,4900],[-5600,3300],[-2600,3200]]},
    {id:'juncal',n:'Juncal do Poente',som:'agua',marca:'junco',rot:[-5330,2180],corta:[[-7500,1050],[-4750,1050],[-4750,1500],[-4950,2950],[-6800,3200],[-7500,2500]],enche:[[-7500,900],[-4700,900],[-4700,3000],[-7500,3300]]},
    {id:'mastros',n:'Mata dos Mastros',som:'mata',marca:'talho',rot:[-5650,-1950],corta:[[-6900,-2350],[-5300,-2500],[-4850,-1900],[-4800,-850],[-7200,-800],[-7200,-1800]],enche:[[-7500,-2600],[-4800,-2600],[-4800,-700],[-7500,-600]]},
    {id:'baleeiros',n:'Costa dos Baleeiros',som:'serra',marca:'costela',rot:[-5950,-3060],corta:[[-7600,-2350],[-5300,-2500],[-4900,-3000],[-5250,-3900],[-5800,-4300],[-6800,-4300],[-7700,-3200]],enche:[[-7700,-2200],[-5000,-2200],[-5400,-4600],[-7700,-4600]]}];
  /* [terra, chave, nome, x, z, clareira, tipo no mapa, fogo?]. O primeiro de cada terra é o grande. A posição é fixa: foi achada no relevo, no chão manso */
  const GIRO={portal:.26,ponte:1.681,martelo:2.80,mare:.30,albergue:-3.0,capela:2.94,monte:-1.79,navio:-1.2,tabuas:-.84,redonda:-.34,nora:-.52};
  const L=[
    ['charneca','curral','o Curral das Mil Estacas',-5480,240,25,'ruina'],['charneca','pastor','o Abrigo do Pastor',-6200,480,8,'fogo',1],['charneca','caieira','a Caieira',-4600,-360,12,'ruina'],['charneca','ponte','a Ponte de Lajes',-5480,-180,16,'ruina'],
    ['nevoabaixa','moinho','o Moinho Parado',-1880,0,14,'torre'],['nevoabaixa','guias','a Barraca dos Guias',-2400,0,9,'fogo',1],['nevoabaixa','lampioes','a Fila dos Lampiões',-3000,-40,22,'ponto'],['nevoabaixa','picota','o Poço da Picota',-4200,-120,9,'ponto'],
    ['colos','paliçada','a Guarda do Colo',1080,-1200,19,'torre'],['colos','albergue','o Albergue do Colo',-1080,-960,20,'fogo',1],['colos','serradouro','o Serradouro',680,-800,12,'ruina'],['colos','ramos','o Oratório dos Ramos',80,-720,8,'igreja'],
    ['carvoeiros','carvoeiras','as Carvoeiras',1280,960,19,'ruina'],['carvoeiros','choupanas','as Choupanas de Casca',960,600,11,'fogo',1],['carvoeiros','martelo','a Forja do Martelo d\'Água',1850,1160,15,'ruina'],['carvoeiros','vigia','a Vigia do Fogo',1480,440,9,'torre'],
    ['varzea','salinas','as Salinas Velhas',160,1840,26,'ruina'],['varzea','telheiro','o Telheiro dos Salineiros',-40,1400,9,'fogo',1],['varzea','capela','a Capela do Sal',-50,780,24,'igreja'],['varzea','estaleiro','o Estaleiro do Lago',-1520,2520,14,'ruina'],
    ['dremi','cortada','a Torre Cortada',-1720,-3400,15,'torre'],['dremi','estreito','o Barracão do Estreito',-2520,-3200,9,'fogo',1],['dremi','sangue','as Pedras da Conta',-2120,-3040,14,'ponto'],['dremi','guindaste','o Guindaste do Penhasco',-880,-3360,9,'ruina'],
    ['turfeira','cortes','os Cortes de Turfa',1720,-1480,22,'ruina'],['turfeira','torrao','a Casa de Torrão',2160,-1480,9,'fogo',1],['turfeira','espantos','os Homens de Palha',1800,-2680,13,'ponto'],['turfeira','carril','o Carril de Tábua',2080,-1920,20,'ponto'],
    ['bigornas','bigornas','as Três Bigornas',4360,-4200,21,'pico'],['bigornas','forja','a Forja sem Dono',3080,-3320,10,'fogo',1],['bigornas','escoria','o Monte de Escória',4520,-3520,14,'ponto'],['bigornas','mare','o Moinho de Maré',5006,-4100,20,'ruina'],
    ['vidro','vidral','o Campo de Vidro',5840,-2680,23,'pico'],['vidro','vidreiros','a Casa dos Vidreiros',5560,-3040,10,'fogo',1],['vidro','fornalha','a Fornalha Aberta',6120,-1960,12,'ruina'],['vidro','garrafas','a Árvore das Garrafas',5400,-2280,9,'ponto'],
    ['sede','ventos','as Torres de Vento',5440,1440,20,'torre'],['sede','toldo','o Toldo dos Aguadeiros',3880,920,9,'fogo',1],['sede','nora','a Nora',4280,1280,15,'ruina'],['sede','caravana','a Caravana Parada',6000,1680,22,'ruina'],
    ['ancoras','frota','a Frota na Areia',3680,3560,27,'ruina'],['ancoras','quilha','o Abrigo da Quilha',3280,2800,9,'fogo',1],['ancoras','campo','o Campo das Âncoras',3680,4000,17,'ponto'],['ancoras','cabrestante','o Cabrestante',5160,3560,12,'ruina'],
    ['sinos','bosque','o Bosque de Sinos',1560,3600,22,'igreja'],['sinos','fundidor','a Cova do Fundidor',1400,3200,10,'fogo',1],['sinos','caido','o Sino Caído',2040,3440,10,'igreja'],['sinos','andaime','a Torre sem Sino',1000,3360,10,'torre'],
    ['lodo','palafitas','as Palafitas Tombadas',-3080,3960,24,'ruina'],['lodo','monte','o Monte de Morar',-5000,3240,34,'fogo',1],['lodo','enguias','o Fumeiro das Enguias',-2280,3880,12,'ruina'],['lodo','canoas','as Canoas de Pé',-4280,3440,13,'ponto'],
    ['juncal','casa','a Casa de Junco',-5440,2040,17,'ruina'],['juncal','ceifeiros','o Abrigo dos Ceifeiros',-5880,1280,8,'fogo',1],['juncal','redonda','a Igreja Redonda',-5400,2680,18,'igreja'],['juncal','ninhos','os Ninhos Altos',-4920,1600,14,'ponto'],
    ['mastros','mastros','a Fila dos Mastros',-5200,-2200,24,'ruina'],['mastros','lenheiros','a Casa dos Lenheiros',-5080,-1240,10,'fogo',1],['mastros','calha','a Calha de Toras',-5880,-2200,20,'ruina'],['mastros','tabuas','a Igreja de Tábuas',-5970,-1730,20,'igreja'],
    ['baleeiros','portal','o Caminho das Costelas',-5460,-3240,25,'ruina'],['baleeiros','baleeiro','a Casa do Baleeiro',-5080,-3360,9,'fogo',1],['baleeiros','caldeiras','as Caldeiras de Óleo',-6600,-2440,11,'ruina'],['baleeiros','navio','o Navio de Pedras',-5275,-3900,30,'ruina']]
    .map(([t,id,n,x,z,r,tipo,fogo],i)=>({i,t,id:'tn_'+id.normalize('NFD').replace(/[^a-z]/g,''),k:id,n,x,z,r,tipo,fogo:!!fogo,g:GIRO[id]??(i*2.39996)%6.283}));
  /* o desenho de cada um na folha do mapa (89zb): os abrigos dividem o da cabana com fogo; os outros, pelo que se vê de longe */
  {const F={caieira:'forno',fornalha:'forno',picota:'poco',palicada:'forte',serradouro:'serra',ramos:'oratorio',cortes:'turfa',campo:'ancoras',bosque:'sinos',caido:'sino',casa:'junco',portal:'costelas'};for(const q of L){const k=q.id.slice(3);q.fig=q.fogo&&q.r<15?'cabana':F[k]||k;}}
  const C=Object.fromEntries(T.map(t=>[t.id,t]));
  /* metros até a divisa: positivo dentro. A linha treme com o ruído para não parecer régua */
  const sd=(P,X0,Z0)=>{const x=X0+(noise(Z0*.0042+9,X0*.0012)-.5)*230+(noise(Z0*.013,7)-.5)*50,z=Z0+(noise(X0*.0042+4,Z0*.0012)-.5)*230+(noise(X0*.013,2)-.5)*50;let c=false,m=1e18;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j],ux=b[0]-a[0],uz=b[1]-a[1],k=Math.max(0,Math.min(1,((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz))),dx=a[0]+ux*k-x,dz=a[1]+uz*k-z,d=dx*dx+dz*dz;if(d<m)m=d;if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return(c?1:-1)*Math.sqrt(m);};
  const faixa=P=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,z]of P){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z);}return[a-140,b-140,c+140,d+140];};
  const peso=P=>{const B=faixa(P);return(x,z)=>x<B[0]||z<B[1]||x>B[2]||z>B[3]?0:ss(-45,45,sd(P,x,z));};
  const N=V8.terrasNovas={T,L,C,
    /* entram antes das terras antigas */corta:T.filter(t=>t.corta).map(t=>[t.n,peso(t.corta)]),
    /* entram depois de todas */enche:T.map(t=>[t.n,peso(t.enche)]),
    /* o que sobra entre duas terras é da mais perto */perto:(x,z)=>{let m=-1e9,n='';for(const t of T){const d=sd(t.enche,x,z);if(d>m){m=d;n=t.n;}}return n;},
    som:Object.fromEntries(T.map(t=>[t.n,t.som])),achados:[],guardas:[],bichos:[]};
  /* do lugar para o mundo: +z local é a frente */
  const em=(q,x,z)=>{const c=Math.cos(q.g),s=Math.sin(q.g);return[q.x+x*c+z*s,q.z-x*s+z*c];};N.em=em;
  /* três achados por terra, no fim da lista de 89zs: o save guarda o número de cada um. b = a cor da terra revolvida */
  const SOLO={charneca:'campo',nevoabaixa:'campo',colos:'mata',carvoeiros:'mata',varzea:'campo',dremi:'mata',turfeira:'cinza',bigornas:'campo',vidro:'cinza',sede:'areia',ancoras:'areia',sinos:'campo',lodo:'mar',juncal:'mata',mastros:'mata',baleeiros:'gelo'},
    SAI={charneca:['cova','saco','bau'],nevoabaixa:['corpo','tronco','urna'],colos:['bau','ninho','altar'],carvoeiros:['saco','corpo','cofre'],varzea:['urna','saco','casco'],dremi:['cofre','cova','corpo'],turfeira:['corpo','urna','cova'],bigornas:['cofre','saco','casco'],vidro:['urna','corpo','cofre'],sede:['urna','corpo','bau'],ancoras:['casco','cofre','corpo'],sinos:['altar','cova','bau'],lodo:['casco','cova','saco'],juncal:['ninho','saco','corpo'],mastros:['bau','tronco','corpo'],baleeiros:['casco','cofre','corpo']};
  /* fora do fogo: um em cada lugar sem dono, atrás da obra */
  T.forEach((t,a)=>{const Q=L.filter(q=>q.t===t.id&&!q.fogo);Q.forEach((q,k)=>{const an=t.id==='baleeiros'&&!k?2:q.k==='mare'?1.75/* em cima do dique */:2.4+k*1.3+a*.7,d=q.r*.86+1.5,[x,z]=em(q,Math.sin(an)*d,Math.cos(an)*d),n=a*3+k;N.achados.push({x:+x.toFixed(2),z:+z.toFixed(2),b:SOLO[t.id],t:SAI[t.id][k],g:(n*2.399)%6.283,s:.44+(n*.377)%.5,q:(n*.6180339)%1,terra:t.id});});
    /* uma dupla de guardas no lugar grande: onde há o que vigiar */const G=Q[0],[gx,gz]=em(G,G.r*.62+3,G.r*.62+3);N.guardas.push([t.id,gx,gz]);});
  /* bichos: dois bandos por terra, longe do fogo */
  const BI={charneca:[['coelho',3],['cervo',3]],nevoabaixa:[['cervo',3],['coelho',2]],colos:[['cervo',2],['javali',2]],carvoeiros:[['javali',2],['cervo',3]],varzea:[['coelho',3],['cervo',3]],dremi:[['cervo',2],['lobo',2]],turfeira:[['coelho',2],['lobo',2]],bigornas:[['coelho',2],['cervo',2]],vidro:[['lobo',2],['coelho',1]],sede:[['coelho',2],['javali',1]],ancoras:[['coelho',2],['lobo',1]],sinos:[['cervo',3],['coelho',3]],lodo:[['javali',2],['coelho',1]],juncal:[['javali',2],['cervo',2]],mastros:[['cervo',3],['urso',1]],baleeiros:[['lobo',2],['coelho',2]]};
  for(const t of T){const Q=L.filter(q=>q.t===t.id&&!q.fogo);BI[t.id].forEach(([k,n],i)=>N.bichos.push(['tn_'+t.id+i,k,Q[t.id==='lodo'&&i?0:1+i],n]));}
}
