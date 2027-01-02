/* ---------- V8.89zyb — O TERRITÓRIO VIVO: QUEM MORA ONDE ----------
   A ilha é dividida em territórios de 160 m (eram 240: em 28/12 Felipe andou quilômetros sem ver ninguém). Cada um tem, ou não, um dono, escolhido pela terra que é (brejo, mata, estrada, cinza...).
   O dono já está lá antes de o jogador chegar: nada é sorteado porque o relógio mandou. Ele só ganha corpo longe e fora da vista.
   Um terço espreita (fica parado, à espera); os outros perambulam, e quem perambula acaba cruzando o caminho do jogador. Morto, fica morto por muitos dias; depois outro tipo ocupa.
   Povoar o mapa foi pedido de Felipe em 28/12/2026. Proibição de nascer só há uma, a de 89zya2: cidade, povoado e 50 m de portão.
   O resto que recusa um ponto é contra erro: água, encosta, pedra e o cenário de quem já mora ali.
   Os corpos são cópias dos moldes (88y0): a mesma espécie pode estar em vários lugares, cada uma com a cor da terra dela.
   Dois tipos têm lugar marcado, não sorteado: a Mãe do Charco, um charco cada (16p), e os guardas, nas ruínas.
   Aqui não entram: O que Anda na Névoa, chefes, Cavaleiro Errante e dragões. */
territorio:{
  const I=V8.ilha,MP=V8.relevo,H=Math.hypot;if(!I||!MP||!V8.destino){console.warn('território sem ilha');break territorio;}
  const Q=160,Zn='vila',volta=a=>((a+Math.PI)%6.283185+6.283185)%6.283185-Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const T=V8.territorio={c:{},bandos:[],semente:0,andou:1e4,Q,ligado:!/[?&]semdono/.test(location.search),soltos:0,limpos:0,log:[]};
  /* sorteio que se repete: o mesmo território, na mesma época, dá sempre a mesma coisa */
  const dado=(i,j,ep,k)=>{let h=(T.semente^Math.imul(i+911,374761393)^Math.imul(j+577,668265263)^Math.imul(ep+31,1274126177)^Math.imul(k+7,2246822519))>>>0;h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^h>>>16)>>>0)/4294967296;};

  /* ================= QUEM ================= dias = quanto o território fica vazio; hora: n = só noite ou névoa, d = só dia, q = qualquer */
  const ESP={
    vazio:{classe:'comum',dias:[5,9],raio:6,som:['mortoSopro',.5,.78],nome:'Vazios'},
    esqueleto:{classe:'comum',dias:[6,10],raio:6,som:['galho',.5,.7],nome:'Esqueletos'},
    matilha:{classe:'frequente',dias:[8,13],raio:7,som:['uivo',.7,.8],bicho:1,nome:'Matilha Pestilenta'},
    javali:{classe:'frequente',dias:[8,14],raio:5,som:['javaliGrunhe',.6,.7],bicho:1,nome:'Javali atroz'},
    desertor:{classe:'incomum',dias:[9,15],raio:5,som:['corrente',.4,.8],nome:'Desertores'},
    mercenario:{classe:'incomum',dias:[10,16],raio:6,som:null,nome:'Mercenários'},
    assassino:{classe:'incomum',dias:[12,20],raio:7,som:null,nome:'Assassinos de emboscada'},
    cacador:{classe:'incomum',dias:[14,22],raio:6,som:null,nome:'Caçador dos Bosques'},
    urso:{classe:'raro',dias:[20,32],raio:6,som:['ursoRosna',.6,.62],bicho:1,nome:'Urso Faminto'},
    fogo:{classe:'raro',dias:[18,30],raio:7,som:['uivo',.5,.6],bicho:1,nome:'Bocas de fogo'},
    ogro:{classe:'raro',dias:[30,50],raio:8,som:['ogroRuge',.6,.72],nome:'Ogro'},
    afogado:{classe:'comum',dias:[6,10],raio:3,som:['bolhas',.6,.6],nome:'Afogados'},
    enforcado:{classe:'incomum',dias:[14,24],raio:4,som:['corda',.5,.7],nome:'Enforcados'},
    fantasma:{classe:'comum',dias:[5,9],raio:4,som:['asas',.5,.4],nome:'Fantasmas'},
    mae:{classe:'raro',dias:[14,24],raio:6,som:['bolhas',.7,.5],nome:'Mãe do Charco'},
    guarda:{classe:'incomum',dias:[10,16],raio:4,som:['corrente',.4,.9],nome:'Guardas das ruínas'},
    condenado:{classe:'comum',dias:[4,8],raio:4,som:['folego',.4,.6],nevoa:['condenado',3],nome:'Condenados'},
    contaolhos:{classe:'incomum',dias:[8,14],raio:4,som:['torce',.5,.6],nome:'O Conta-Olhos'},
    puxa:{classe:'incomum',dias:[8,14],raio:4,som:['esfola',.5,.6],nome:'O Que Puxa'},
    enterrado:{classe:'incomum',dias:[8,14],raio:4,som:['rochedo',.35,.8],nevoa:['raizViva',1],nome:'O Enterrado'},
    cao:{classe:'incomum',dias:[8,14],raio:4,som:['uivo',.6,.5],nevoa:['caoNevoa',2],nome:'O Cão que Voltou'}};
  /* dens = quantos territórios em cem têm dono; o resto é respiro */
  const TERRA={
    brejo:{dens:.96,q:{vazio:34,esqueleto:12,matilha:10,javali:10,puxa:10,condenado:8,desertor:4,cacador:1,fantasma:10}},
    cinza:{dens:.94,q:{vazio:22,esqueleto:20,fogo:22,matilha:8,condenado:12,desertor:6,ogro:4,fantasma:13,contaolhos:7,puxa:5}},
    seco:{dens:.92,q:{esqueleto:20,vazio:16,matilha:14,javali:10,fogo:7,desertor:10,enterrado:9,ogro:4,fantasma:9,contaolhos:5}},
    areia:{dens:.86,q:{vazio:26,esqueleto:30,matilha:12,fogo:7,enterrado:12,desertor:6,fantasma:8,puxa:7}},
    pinho:{dens:.95,q:{matilha:16,javali:14,urso:11,cacador:9,esqueleto:12,vazio:12,contaolhos:8,cao:7,desertor:5,ogro:5,fantasma:11}},
    mata:{dens:.95,q:{javali:17,matilha:14,urso:8,cacador:10,esqueleto:12,vazio:13,contaolhos:9,cao:6,desertor:5,ogro:3,fantasma:11}},
    gelo:{dens:.90,q:{esqueleto:20,vazio:20,matilha:17,urso:15,condenado:9,cao:7,ogro:7,fantasma:11,contaolhos:7}},
    capim:{dens:.90,q:{javali:18,matilha:16,desertor:13,esqueleto:14,vazio:12,condenado:9,cao:8,cacador:1,fantasma:12,puxa:7}}};
  const NOTERRA=T.NOTERRA={brejo:'Brejo e charco',cinza:'Planície da cinza',seco:'Deserto rochoso',areia:'Dunas de areia',pinho:'Pinheiral',mata:'Mata',gelo:'Gelo',capim:'Campo'};
  const terra=T.terra=(x,z)=>{let b='capim',m=.25;for(const k in TERRA){if(k==='capim')continue;const p=MP.peso(k,x,z);if(p>m){m=p;b=k;}}return b;};

  /* ================= ONDE ================= */
  const RUA=[];for(const t of I.TRI)RUA.push([t.X,t.Z,t.n]);for(const R of[V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste,V8.sul])if(R)RUA.push([R.PX,R.PZ,R.N+1]);
  const NO={};for(const[X,Z,n]of RUA)for(let i=1;i<n-1;i++){const k=Math.floor(X[i]/Q)+'_'+Math.floor(Z[i]/Q);(NO[k]||(NO[k]=[])).push([X[i],Z[i],Math.atan2(X[i+1]-X[i-1],Z[i+1]-Z[i-1]),{r:[X,Z,n],i}]);}
  const livre=(x,z,r=0)=>!V8.proibido(x,z,r);
  const seco=(x,z)=>groundH(x,z)>I.MAR+2&&!terrainAt(Zn,x,z).water;
  const firme=(x,z,r,des)=>{if(!seco(x,z))return false;const h=groundH(x,z);for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r]])if(!seco(x+a,z+b)||Math.abs(groundH(x+a,z+b)-h)>des)return false;return true;};
  /* lugares que já têm dono fixo, com cenário próprio: o território não pisa neles */
  const FIXOS=[];for(const P of[V8.charco,V8.charcoMae,V8.posto,V8.pouso,V8.baixada,V8.cemiterio,V8.tocas&&V8.tocas.matilha,V8.tocas&&V8.tocas.fogo,V8.lugarM&&V8.lugarM.arvore,V8.lugarM&&V8.lugarM.margem,V8.torreQ,V8.ogroLugar,V8.negroLugar,...(V8.penas||[])/* ainda podem não existir */])if(P&&isFinite(P.X))FIXOS.push([P.X,P.Z]);
  if(V8.cavaleiroErrante)FIXOS.push([V8.cavaleiroErrante.posto.x,V8.cavaleiroErrante.posto.z]);
  if(V8.ferasLuta)for(const n in V8.ferasLuta.B)FIXOS.push([V8.ferasLuta.B[n].P.X,V8.ferasLuta.B[n].P.Z]);
  /* o javali crava a presa em tronco: sem árvore grossa por perto a luta perde a saída */
  const comTronco=(x,z)=>{let n=0;for(const o of V8.mataPerto?V8.mataPerto(x,z,30):[])if(o.r>.22&&o.r<1.4&&++n>2)return true;for(const S of[V8.solidosW,V8.solidosNE,V8.solidosNO,V8.solidosU,V8.solidosOrla])for(const q of S?S.values():[]){if(!q.l||q.x0>x+30||q.x1<x-30||q.z0>z+30||q.z1<z-30)continue;for(const o of q.l)if(o.r>.22&&o.r<1.4&&H(o.x-x,o.z-z)<30&&++n>2)return true;}return false;};
  /* só o bastante para dois donos não pisarem no mesmo cenário */
  const semDono=(x,z)=>FIXOS.every(([a,b])=>H(a-x,b-z)>45);
  /* molde de cada um e quantas peças pode haver ao mesmo tempo */
  const MOLDE={vazio:['vazios',3],esqueleto:['esqueletos',3],matilha:['caes',3],fogo:['caes',3],urso:['feras',2],javali:['feras',2],mercenario:['mercenarios',1],assassino:['assassinos',2],cacador:['cacador',1],desertor:['guardas',4],guarda:['guardas',4],fantasma:['fantasmas',3],mae:['mae',1],afogado:['mortos',2],enforcado:['mortos',2],ogro:['ogro',1],contaolhos:['contaolhos',2],puxa:['puxa',2]};
  /* estes nunca tiveram casa: a primeira peça já é do território */for(const n of['assassinos','cacador','contaolhos','puxa']){const m=V8.moldes[n];if(m&&m.casa){m.L.push(m.casa);m.casa.livre=1;}}
  const EXISTE={};for(const e in ESP)EXISTE[e]=ESP[e].nevoa||V8.moldes[MOLDE[e][0]];if(!V8.lugarM)delete EXISTE.enforcado;

  /* ================= O TERRITÓRIO ================= ep = quantas vezes já trocou de dono; vz = vazio até este dia; m = quem do bando já morreu */
  const cel=(i,j)=>T.c[i+'_'+j]||(T.c[i+'_'+j]={i,j,ep:0,vz:0,m:0,md:0,antes:'',modo:0}),memo={};
  /* ================= LUGAR MARCADO ================= [quem, x, z, para onde olha, tipo]. Ficam fora da grade: i = 5000 + número */
  const MARCA=T.MARCA=[];for(const C of V8.charcosMae||[])MARCA.push({e:'mae',x:C.X,z:C.Z,yaw:2.4,C});
  /* nas ruínas, duas duplas em cada: [u, w] no chão da obra, fora de parede e entulho */
  const POSTOS={farol:[[7.9,4.3],[1.5,-10.5]],capela:[[-12.5,0],[9,10.5]],aldeia:[[9,.4],[-11,.2]],torre:[[0,-9.5],[11.5,3]],antas:[[0,-14],[5.5,9]],aqueduto:[[12,6.5],[-22,-6.5]]};
  for(const l of V8.ambiente&&V8.ambiente.LUG||[])for(const[u,w]of POSTOS[l.n]||[]){const c=Math.cos(l.ry),s=Math.sin(l.ry),x=l.x+u*c+w*s,z=l.z-u*s+w*c;MARCA.push({e:'guarda',x,z,yaw:Math.atan2(x-l.x,z-l.z),ruina:l.n});}
  /* onde o Conta-Olhos e O Que Puxa antigos nasciam sozinhos (zonas do vale e das estradas) agora moram os novos */
  for(const hz of HOSTILE_ZONES)hz.specs=hz.specs.filter(([k,x,z])=>{const e={tentacular:'contaolhos',agarrador:'puxa'}[k];if(!e||!V8.moldes[MOLDE[e][0]])return true;if(MARCA.every(m=>H(m.x-x,m.z-z)>30))MARCA.push({e,x,z,yaw:Math.atan2(hz.cx-x,hz.cz-z)});return false;});
  /* as outras ruínas e torres da ilha, em toda terra: uma dupla em cada, no primeiro chão firme em volta da obra */
  for(const[n,X,Z]of[['queimada',-4010,-2400],['frio',-330,-1640],['turfa',-3958,848],['barco',410,3010],['fumaca',810,-2380],['anel',2080,-2860],['machado',-4570,-1590],['kulla',-1860,-2960],['stecci',2050,-280]]){let q=null;for(let r=13;r<=25&&!q;r+=4)for(let k=0;k<10&&!q;k++){const a=k*.628+X*.01,x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r;if(firme(x,z,4,1.3)&&livre(x,z,4)&&MARCA.every(m=>H(m.x-x,m.z-z)>30))q=[x,z,a];}if(q)MARCA.push({e:'guarda',x:q[0],z:q[1],yaw:q[2],ruina:n});}
  /* o lugar grande de cada terra nova (16zs): uma dupla, sempre no fim da lista, porque o save guarda o número do posto */
  for(const[n,X,Z]of V8.terrasNovas?V8.terrasNovas.guardas:[]){let q=null;for(let r=0;r<=24&&!q;r+=4)for(let k=0;k<(r?10:1)&&!q;k++){const a=k*.628+X*.01,x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r;if(firme(x,z,4,1.5)&&livre(x,z,4)&&MARCA.every(m=>H(m.x-x,m.z-z)>30))q=[x,z,a];}if(q)MARCA.push({e:'guarda',x:q[0],z:q[1],yaw:q[2],ruina:n});}
  for(let k=MARCA.length;k--;)if(!V8.moldes[MOLDE[MARCA[k].e][0]]||!livre(MARCA[k].x,MARCA[k].z,ESP[MARCA[k].e].raio))MARCA.splice(k,1);
  /* os donos sorteados não pisam nos marcados */for(const m of MARCA)FIXOS.push([m.x,m.z]);
  const marcado=(i,j)=>{const m=MARCA[i-5000];if(!m||j)return null;const c=T.c[i+'_0'],k=i+'_0_'+(c?c.ep:0);return memo[k]||(memo[k]={e:m.e,b:m.b||(m.b=terra(m.x,m.z)),hora:'q',x:m.x,z:m.z,yaw:m.yaw,jeito:'espreita',quantos:0,troca:0,C:m.C});};
  const dono=T.dono=(i,j)=>{if(i>=5000)return marcado(i,j);const c=T.c[i+'_'+j],ep=c?c.ep:0,ch=i+'_'+j+'_'+ep;if(memo[ch]!==undefined)return memo[ch];
    const cx=(i+.5)*Q,cz=(j+.5)*Q,R=n=>dado(i,j,ep,n);if(groundH(cx,cz)<I.MAR-6)return memo[ch]=null;
    const b=terra(cx,cz),D=TERRA[b],nos=NO[i+'_'+j],p={...D.q};
    /* estrada é de gente: quem cobra passagem só existe onde alguém passa */if(nos&&nos.length>3){p.mercenario=12;/* e quem morreu na estrada ficou nela */if(p.fantasma)p.fantasma+=6;if(b!=='gelo'&&b!=='areia'&&b!=='cinza'){/* emboscada precisa de mato que esconda; forca, de galho */p.assassino=13;p.enforcado=7;}}
    /* beira do mar */const beira=praia(i,j,R);if(beira)p.afogado=26;
    const onde=e=>{const S=ESP[e];let P=null;for(let k=0;k<18&&!P;k++){let x,z,yaw,rua;if(e==='mercenario'||e==='assassino'||e==='enforcado'){const n=nos[R(20+k)*nos.length|0];[x,z,yaw,rua]=n;}else{x=(i+.04+R(20+k)*.92)*Q;z=(j+.04+R(40+k)*.92)*Q;yaw=R(60+k)*6.283;}
      if(!semDono(x,z)||!firme(x,z,S.raio,rua?2.2:2.4)||!rua&&!firme(x,z,16,6.5)/* nem saliência de paredão */||e==='cacador'&&(I.bosque(x,z)<.25||V8.ambiente.propria&&[[0,0],[55,0],[-55,0],[0,55],[0,-55]].some(([a,b])=>V8.ambiente.propria(x+a,z+b)))/* na mata sem fundo os troncos são grossos demais para os laços dele */||e==='assassino'&&I.bosque(x+17,z)+I.bosque(x-17,z)+I.bosque(x,z+17)+I.bosque(x,z-17)<.8/* emboscada pede mato dos lados */||!livre(x,z,S.raio))continue;P={x,z,yaw,rua};}return P;};
    /* estes dois cabem em pouco lugar: onde cabem, têm preferência */const lug={};for(const k of['assassino','cacador'])if(p[k]&&EXISTE[k]){const o=onde(k);if(o){lug[k]=o;p[k]=k==='cacador'?22:34;}else delete p[k];}
    for(const k in p)if(!EXISTE[k])delete p[k];if(c&&c.antes&&Object.keys(p).length>1)p[c.antes]=0;
    if(R(1)>D.dens)return memo[ch]=null;let s=0;for(const k in p)s+=p[k];let q=R(2)*s,e=null;for(const k in p){if((q-=p[k])<0){e=k;break;}}if(!e)return memo[ch]=null;
    const E=ESP[e],P=e==='afogado'?beira:lug[e]||onde(e);
    if(!P)return memo[ch]=null;
    /* a névoa e a água só devolvem no escuro; gente da estrada trabalha de dia; dos outros, uns poucos esperam a noite */const h=R(3),hora=E.nevoa||e==='afogado'||e==='fantasma'?'n':e==='mercenario'||e==='assassino'?'d':h<.08&&e!=='enforcado'&&e!=='cacador'?'n':'q';
    return memo[ch]={e,b,hora,...P,jeito:R(6)<.34?'espreita':'ronda',quantos:E.nevoa?Math.max(1,Math.ceil(E.nevoa[1]*(.4+.6*R(4)))):e==='esqueleto'?(R(4)>.35?3:2):0,troca:R(5)*8|0};};
  /* na praia: anda da terra até a água começar. +z do lugar olha para a terra */
  const praia=(i,j,R)=>{for(let k=0;k<5;k++){let x=(i+.05+R(80+k)*.9)*Q,z=(j+.05+R(90+k)*.9)*Q;const c=I.costa(x,z);if(!(c>2&&c<110)||groundH(x,z)<I.MAR)continue;const pt=I.paraTerra(x,z);if(!pt)continue;let a=null;for(let d=0;d<c+40;d+=2){const X=x-pt[0]*d,Z=z-pt[1]*d;if(groundH(X,Z)<I.MAR-.05){a=[X,Z];break;}}
      if(!a||!livre(a[0],a[1],4)||!semDono(a[0],a[1]))continue;/* praia, não paredão, e água onde se esconda um homem */if(groundH(a[0]+pt[0]*7,a[1]+pt[1]*7)>I.MAR+2.6||groundH(a[0]-pt[0]*7,a[1]-pt[1]*7)>I.MAR-.42)continue;return{x:a[0],z:a[1],yaw:Math.atan2(pt[0],pt[1])};}return null;};
  const escuro=()=>dayCycle.isNight||weather.cur&&weather.cur.fog>.0105;
  const naHora=d=>d.hora==='q'||(d.hora==='d'?dayCycle.hour>=6&&dayCycle.hour<20:escuro());

  /* ================= O QUE O JOGADOR MOSTRA ================= cada sinal chama quem ele chama, e o fogo aceso afasta */
  const S=T.sinais={};
  const le=()=>{S.luz=(player.torchOn||player.weapon==='tochaArma')&&player.torch>0?1:0;S.sangue=Math.min(1.5,V8.cheiro?V8.cheiro():0);S.ferido=player.hp<player.maxHp*.4?1:0;S.peso=encumbrance()>1?1:0;
    S.barulho=clamp((V8.furtivo.p-3)/3,0,1);S.chuva=clamp(weather.cur?weather.cur.rainAmt||0:0,0,1);S.lume=clamp((player.coins-150)/600,0,1);
    S.fogo=V8.pertoFogo&&V8.pertoFogo()?1:0;S.noite=dayCycle.isNight?1:0;S.farto=player.rested>0&&player.hunger>60?1:0;};
  const FARO={esqueleto:s=>1+.30*s.luz*s.noite+.25*s.barulho+.10*s.sangue,matilha:s=>1+.45*s.sangue+.30*s.ferido+.15*s.barulho-.30*s.luz-.15*s.chuva,javali:s=>1+.35*s.barulho+.15*s.sangue-.20*s.luz,
    urso:s=>1+.50*s.sangue+.15*s.peso-.20*s.luz-.20*s.chuva,fogo:s=>1+.25*s.noite+.15*s.sangue-.35*s.chuva,mercenario:s=>1+.40*s.lume+.20*s.peso};
  /* por nome, o que a espécie soma; por número, a conta de alcance de 61-vida. De 28 a 31/12 o número caía aqui e dava 1: lobo, urso e criatura da névoa só notavam a um metro */
  const _faro=V8.faro;V8.faro=(n,e)=>{if(typeof n==='number')return _faro(n,e);const f=FARO[n];if(!f||!T.ligado||S.luz===undefined)return 1;const b=T.bandos.find(q=>q.e===n);return clamp(f(S)*(1-.45*S.fogo)*(1-.08*S.farto)*(b?b.modo>0?1.2:b.modo<0?.8:1:1),.45,1.9);};

  /* ================= CORPO ================= */
  const moldura=(x,z,yaw)=>{const F={X:x,Z:z,yaw,rua:null};F.mundo=(a,b)=>{const s=Math.sin(F.yaw),c=Math.cos(F.yaw);return{x:F.X+a*c+b*s,z:F.Z-a*s+b*c};};F.local=(a,b)=>{const s=Math.sin(F.yaw),c=Math.cos(F.yaw);return{x:(a-F.X)*c-(b-F.Z)*s,z:(a-F.X)*s+(b-F.Z)*c};};Object.defineProperty(F,'lar',{get:()=>F.mundo(0,-1)});return F;};
  const CHEIO={contaolhos:1,puxa:1,mae:1,guarda:3,fantasma:1,vazio:7,desertor:3,ogro:1,afogado:3,enforcado:3,matilha:31,fogo:7,urso:1,javali:1,mercenario:7,assassino:15,cacador:1},LUG=[[0,1.2,0],[2.6,-.6,-.7],[-2.4,-1.1,.6]];
  const TROCA=[[1,0,2],[1,2,0],[0,1,2],[2,1,0],[0,2,1],[1,3,0],[2,0,3],[1,0,1]];TROCA[7]=[3,1,0];
  const poeCorpo=b=>{const{e,F}=b,N=ESP[e].nevoa;
    if(N){/* criatura da névoa: o corpo é feito na hora, um para cada */const M=[];for(let k=0,v=0;k<b.quantos;k++){if(b.m>>k&1)continue;const q=F.mundo(...[[0,0],[3.4,-1.6],[-3,-2.4]][k]);const c=zoneEnemySpec(N[0],q.x,q.z,{id:'territorio'});if(!c)continue;if(!c.especie)c.name='Condenado';c.bit=1<<k;M.push(c);}
      let m=b.m;b.corpos=()=>M.map(c=>({e:c.gone&&c.hp>0?null:c,est:c.state==='chase'||c.m==='caca'?'luta':''}));b.mortos=()=>{for(const c of M)if(c.dead&&!(c.hp>0))m|=c.bit;return m;};b.larga=()=>{for(const c of M)if(!c.dead){scene.remove(c.k.g);if(c.ring)scene.remove(c.ring);if(lockTarget===c)lockTarget=null;c.dead=c.gone=true;}};b.foi=()=>M.every(c=>c.gone&&c.hp>0);b.cheio=(1<<b.quantos)-1;return M.length>0;}
    const[mn,mx]=MOLDE[e],L=V8.moldes[mn].pega(mx,e==='fantasma'?b.troca%3:undefined);if(!L)return false;V8.vesteTerra(L,e==='afogado'?'costa':e==='mae'&&b.b==='brejo'?'':b.b);let s=null;
    if(e==='matilha'||e==='fogo'){s=L.leva(e,F,b.m);b.mortos=()=>s.mortos;b.corpos=()=>L.B[e].L;}
    else if(e==='urso'||e==='javali'){s=L.leva(e,F,b.m);b.mortos=()=>s.mortos?1:0;b.corpos=()=>[L.B[e].a];}
    else if(e==='mercenario'){s=L.leva(F,b.m);b.mortos=()=>L.mortos|L.rendidos;b.corpos=()=>L.L;}
    else if(e==='assassino'){F.rua=b.rua;s=L.leva(F,b.m);b.mortos=L.feito;b.corpos=()=>L.L;}
    else if(e==='cacador'){s=L.leva(F);b.mortos=L.feito;b.corpos=()=>L.L;}
    else if(e==='guarda'){s=L.leva(F,b.m,1);b.mortos=()=>L.mortos;b.corpos=()=>L.L;}
    else if(e==='fantasma'){s=L.leva(F);b.mortos=()=>L.feito_?1:0;b.corpos=()=>L.L;}
    else if(e==='contaolhos'||e==='puxa'){s=L.leva(F);b.mortos=()=>L.fim?1:0;b.corpos=()=>L.L;}
    else if(e==='mae'){s=L.leva(b.C);b.mortos=()=>L.fim?1:0;b.corpos=()=>L.mae?[L.mae]:[];}
    else if(e==='vazio'||e==='desertor'){s=L.leva(F,b.m);b.mortos=()=>L.mortos;b.corpos=()=>L.L;}
    else if(e==='ogro'){s=L.leva(F,b.m);b.mortos=()=>L.fim?1:0;b.corpos=()=>L.ogro?[L.ogro]:[];}
    else if(e==='afogado'||e==='enforcado'){const n=e==='afogado'?'margem':'arvore';s=L.leva(n,F,b.m);b.mortos=L.feito;b.corpos=()=>L.B[n].L;}
    else{const t=TROCA[b.troca].slice(0,b.quantos).filter((_,k)=>!(b.m>>k&1));b.pos=t.map(()=>({x:0,z:0,yaw:0}));b.arruma=()=>b.pos.forEach((p,k)=>{const q=F.mundo(LUG[k][0],LUG[k][1]);p.x=q.x;p.z=q.z;p.yaw=volta(F.yaw+LUG[k][2]);});b.arruma();
      s=b.av=L.leva(F.X,F.Z,t,k=>b.pos[k]);b.cheio=(1<<b.quantos)-1;const m0=b.m,vagas=[];for(let k=0;k<b.quantos;k++)if(!(m0>>k&1))vagas.push(k);
      b.corpos=()=>t.map(i=>L.L[i]).filter(Boolean);let m=m0;/* morto é morto, mesmo depois que o corpo longe sai da conta */b.mortos=()=>{b.corpos().forEach((a,k)=>{if(a.e&&a.e.dead)m|=1<<vagas[k];});return m;};}
    if(!s)return false;L.livre=0;b.L=L;b.cheio=b.cheio||CHEIO[e];return true;};
  const tiraCorpo=b=>{if(b.larga)return b.larga();const L=b.L,e=b.e;if(!L)return;if(e==='matilha'||e==='fogo'||e==='urso'||e==='javali')L.devolve(e);else L.devolve();L.livre=1;};
  const anota=(...a)=>{T.log.push([gameDay,+dayCycle.hour.toFixed(1),...a]);if(T.log.length>120)T.log.shift();};

  /* ninguém ganha corpo nem some à vista: ou está longe, ou de costas, ou há morro no meio */
  const tapado=(x,z)=>{const c=camera.position,y=groundH(x,z)+1.7;for(let k=1;k<12;k++){const u=k/12;if(groundH(c.x+(x-c.x)*u,c.z+(z-c.z)*u)>c.y+(y-c.y)*u+.3)return true;}return false;};
  const escondido=T.escondido=(x,z,d)=>d>(escuro()?130:205)||d>72&&(Math.abs(V8.angTela(x,z))>1.05||tapado(x,z));

  /* ================= FIM DE UM DONO ================= */
  const limpa=(b,como)=>{const c=cel(b.i,b.j),S_=ESP[b.e],r=dado(b.i,b.j,c.ep,9);c.vz=V8.diaR()+Math.round(S_.dias[0]+(S_.dias[1]-S_.dias[0])*r);c.antes=b.e;c.ep++;c.m=0;/* quem vem depois sabe o que houve ali: ou tem medo, ou tem fome */c.modo=r<.5?-1:1;T.limpos++;
    anota(como,b.e,b.i,b.j,'vazio até',c.vz);};
  const recolhe=b=>{const m=b.mortos(),c=cel(b.i,b.j);T.bandos.splice(T.bandos.indexOf(b),1);tiraCorpo(b);
    if((m&b.cheio)===b.cheio||b.e==='matilha'&&m&1)limpa(b,'limpo');else{if(m!==c.m){c.m=m;c.md=V8.diaR();}anota('recolhe',b.e,b.i,b.j,m);}};
  T.recolheTudo=()=>{for(const b of[...T.bandos])recolhe(b);};

  /* ================= TEMPO ================= */
  const MAXB=T.MAXB=6;let tC=0,ax=null,az=0;
  /* a árvore só existe perto do jogador: a do javali se procura na hora, em volta do lugar dele */
  const serve=(e,x,z)=>e==='cacador'?V8.mato.conta(x,z)>=30:comTronco(x,z);
  const e_lugar=(d,px,pz)=>{if(d.e!=='javali'&&d.e!=='cacador'||serve(d.e,d.x,d.z))return d;for(let k=0;k<24;k++){const a=k*2.4,r=18+k*4,x=d.x+Math.sin(a)*r,z=d.z+Math.cos(a)*r,D=H(x-px,z-pz);if(D>95&&D<250&&firme(x,z,5,3)&&livre(x,z,ESP[d.e].raio)&&semDono(x,z)&&escondido(x,z,D)&&serve(d.e,x,z))return{...d,x,z};}/* no campo aberto não há tronco: o javali vem assim mesmo */return d.e==='javali'?d:null;};
  /* adiante vale mais: medido em 28/12, 14 km a pé davam 2 encontros, porque as vagas se enchiam com quem ficava para trás */
  const adiante=(x,z)=>{const vx=player.vel.x,vz=player.vel.z,v=H(vx,vz),dx=x-player.pos.x,dz=z-player.pos.z,d=H(dx,dz)||1;return v>1?(dx*vx+dz*vz)/v/d:Math.cos(Math.min(3.14,Math.abs(V8.angTela(x,z))));};
  const perto=()=>{const px=player.pos.x,pz=player.pos.z,i0=Math.floor(px/Q),j0=Math.floor(pz/Q);
    if(T.bandos.length>=MAXB){let p=null,m=-.15;for(const b of T.bandos){const D=H(b.F.X-px,b.F.Z-pz),a=adiante(b.F.X,b.F.Z);if(b.luta||D<85||a>m||b.corpos().some(q=>q.e&&!escondido(q.e.pos.x,q.e.pos.z,H(q.e.pos.x-px,q.e.pos.z-pz))))continue;m=a;p=b;}if(!p)return;recolhe(p);}
    const L=[];
    for(let i=i0-2;i<=i0+2;i++)for(let j=j0-2;j<=j0+2;j++){/* a ilha é grande: um território vizinho que já foi visto custa nada, e um novo custa pouco */const c=T.c[i+'_'+j];if(c&&c.vz>V8.diaR())continue;const d=dono(i,j);if(!d||!naHora(d))continue;if(T.bandos.some(b=>b.i===i&&b.j===j))continue;
      const D=H(d.x-px,d.z-pz);if(D>262||D<72)continue;if(!escondido(d.x,d.z,D))continue;const q=e_lugar(d,px,pz);if(q)L.push({i,j,d:q,D:D-130*adiante(q.x,q.z)});}
    for(let k=0;k<MARCA.length;k++){const m=MARCA[k],D=H(m.x-px,m.z-pz);if(D>250||D<95)continue;const i=5000+k,c=T.c[i+'_0'];if(c&&c.vz>V8.diaR()||T.bandos.some(b=>b.i===i)||!escondido(m.x,m.z,D))continue;L.push({i,j:0,d:marcado(i,0),D:D-60-130*adiante(m.x,m.z)/* o lugar é deles: passam na frente */});}
    /* o mais perto primeiro; se o corpo dele está ocupado, o seguinte tem a vez */L.sort((a,b)=>a.D-b.D);for(const m of L)if(nasce(m))return;};
  const nasce=m=>{const w=m.D,c=T.c[m.i+'_'+m.j],b={...m.d,i:m.i,j:m.j,m:c&&V8.diaR()-c.md<4?c.m:0,modo:c?c.modo:0,F:moldura(m.d.x,m.d.z,m.d.yaw),t:0,nasceu:H(m.d.x-player.pos.x,m.d.z-player.pos.z)};if(!poeCorpo(b))return false;T.bandos.push(b);T.soltos++;anota('chega',b.e,b.i,b.j,w|0);
    /* ouve-se antes de ver */const s=ESP[b.e].som;if(s)V8.som(s[0],b.F.X,b.F.Z,{v:s[1],rate:s[2],ref:20,max:260});return true;};
  const PARADO=/^(mae|guarda|fantasma|mercenario|assassino|cacador|afogado|enforcado|condenado|contaolhos|puxa|enterrado|cao)$/;
  /* o bando anda pelo território: o posto dele se move devagar e os corpos vão atrás, a pé */
  const ronda=(b,dt)=>{if(PARADO.test(b.e))return;const F=b.F,px=player.pos.x,pz=player.pos.z,D=H(F.X-px,F.Z-pz),f=V8.faro(b.e);
    if((b.t-=dt)<0){b.t=9+Math.random()*16;const a=Math.atan2(F.X-px,F.Z-pz);let r=null;
      if(S.fogo&&D<70)r=[px+Math.sin(a)*48,pz+Math.cos(a)*48];/* fogo aceso: recua e observa */
      else if(!naHora(b))r=[F.X+Math.sin(a)*60,F.Z+Math.cos(a)*60];/* amanheceu: vai embora */
      else if(f>1.3&&D>30)r=[px+Math.sin(a)*20,pz+Math.cos(a)*20];
      else if(b.jeito==='espreita')r=null;/* espera quieto */
      else if(D>38&&!S.fogo&&Math.random()<.65){/* cruza o caminho: vai para onde o jogador estará, e para a uns 25 m dali */const g=Math.random()*6.283,k=18+Math.random()*14,u=D/9;r=[px+clamp(player.vel.x,-5,5)*u*.6+Math.sin(g)*k,pz+clamp(player.vel.z,-5,5)*u*.6+Math.cos(g)*k];}
      else{const g=Math.random()*6.283,k=14+Math.random()*52;r=[b.x+Math.sin(g)*k,b.z+Math.cos(g)*k];}
      b.alvo=r&&H(r[0]-b.x,r[1]-b.z)<210&&firme(r[0],r[1],3,2.8)&&livre(r[0],r[1],5)?r:null;}
    if(!b.alvo)return;const dx=b.alvo[0]-F.X,dz=b.alvo[1]-F.Z,d=H(dx,dz);if(d<1){b.alvo=null;return;}const v=Math.min(d,dt*(ESP[b.e].bicho?1.5:.95)*(D>70?1.35:1)),x=F.X+dx/d*v,z=F.Z+dz/d*v;if(!seco(x,z)||Math.abs(groundH(x+dx/d,z+dz/d)-groundH(x,z))>.9){b.alvo=null;return;}
    F.X=x;F.Z=z;F.yaw=volta(F.yaw+volta(Math.atan2(dx,dz)-F.yaw)*Math.min(1,dt*.8));if(b.arruma&&b.av){b.arruma();b.av.x=x;b.av.z=z;}};
  function tique(dt){if(!T.ligado||!started||onboarding.active||player.zone!==Zn){if(T.bandos.length&&player.zone!==Zn)T.recolheTudo();ax=null;return;}
    const px=player.pos.x,pz=player.pos.z;if(ax!==null){const d=H(px-ax,pz-az);if(d<12)T.andou+=d;}ax=px;az=pz;
    for(const b of T.bandos){const L=b.corpos();b.luta=L.some(a=>a.est==='luta'&&a.e&&!a.e.dead);if(b.luta)b.brigou=1;else ronda(b,dt);}
    if((tC-=dt)>0)return;tC=.8;le();
    for(const b of[...T.bandos]){const D=H(b.F.X-px,b.F.Z-pz),fim=(b.mortos()&b.cheio)===b.cheio,L=b.corpos().filter(a=>a.e),visto=L.some(a=>!escondido(a.e.pos.x,a.e.pos.z,H(a.e.pos.x-px,a.e.pos.z-pz)));
      if(D>300||!visto&&!b.luta&&(D>(fim?90:adiante(b.F.X,b.F.Z)<0?150:272)||!naHora(b)&&D>110||b.foi&&b.foi()))recolhe(b);}
    lembra();perto();}
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(dt>0)tique(Math.min(dt,.1));};T.tique=tique;T.perto=perto;T.nasce=nasce;T.le=le;

  /* ================= QUEM TEM NOME ================= não sai daqui, não renasce e não entra em sorteio: guarda o lugar dele e se lembra.
     Ferido, continua ferido e só sara com os dias; perto dele, e perto do que é raro, as aves calam */
  const M=T.memoria={cav:{f:1,d:0,n:0}};let vk=null,fk=1,lk=0;
  const lembra=()=>{const K=V8.cavaleiroErrante;if(!K)return;const m=M.cav;
    if(K.e!==vk){if(vk&&!K.morto&&fk<1){m.f=fk;m.d=V8.diaR();if(lk)m.n++;}vk=K.e;if(vk&&!vk.dead&&!K.morto&&m.f<1){m.f=Math.min(1,m.f+.10*(V8.diaR()-m.d));m.d=V8.diaR();vk.hp=Math.max(1,Math.round(vk.maxHp*m.f));}}
    if(vk&&!vk.dead){fk=vk.hp/vk.maxHp;lk=player.zone===Zn&&H(vk.pos.x-player.pos.x,vk.pos.z-player.pos.z)<40?1:0;}
    V8.quietoA=0;if(player.zone!==Zn)return;const px=player.pos.x,pz=player.pos.z;let q=T.bandos.some(b=>ESP[b.e].classe==='raro'&&!b.luta&&H(b.F.X-px,b.F.Z-pz)<115);
    if(!K.morto&&H(K.posto.x-px,K.posto.z-pz)<95||V8.charcoMae&&!(V8.maeLuta&&V8.maeLuta.fim)&&H(V8.charcoMae.X-px,V8.charcoMae.Z-pz)<120)q=true;V8.quietoA=q?1:0;};

  /* ================= OS BICHOS DO VALE TAMBÉM ANDAM ================= o grupo (62) muda de pasto a cada poucos dias, sempre fora da vista */
  if(V8.gruposBicho){const base=new Map();for(const g of V8.gruposBicho)base.set(g,[g[2],g[3]]);
    const muda=()=>{V8.gruposBicho.forEach((g,n)=>{const G=V8.eco.g[g[0]];if(!G||G.on||H(g[2]-player.pos.x,g[3]-player.pos.z)<220)return;if(!base.has(g))base.set(g,[g[2],g[3]]);const[x,z]=base.get(g),ep=Math.floor((V8.diaR()+n%4)/4);
      if(H(x,z)<520)return;/* o vale antigo é apertado: lá ficam onde estão */for(let k=0;k<5;k++){const a=dado(n,77,ep,k)*6.283,r=30+dado(n,78,ep,k)*130,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;if(firme(u,v,8,4)&&livre(u,v,12)&&H(u-player.pos.x,v-player.pos.z)>200){g[2]=Math.round(u);g[3]=Math.round(v);return;}}});};
    const _vd=V8.viraDia;V8.viraDia=function(){_vd();muda();};T.mudaPasto=muda;}

  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>{const c={};for(const b of T.bandos){const q=cel(b.i,b.j),m=b.mortos();if(m!==q.m){q.m=m;q.md=V8.diaR();}}for(const k in T.c){const q=T.c[k];if(q.ep||q.m||q.vz>V8.diaR())c[k]=[q.ep,q.vz,q.m,q.md,q.antes,q.modo];}const k=M.cav;return{..._se(),territorio:{s:T.semente,q:Q,c,cav:vk&&!vk.dead?[+fk.toFixed(3),V8.diaR(),k.n]:[k.f,k.d,k.n]}};};
  const _ax=V8.applyExtra;V8.applyExtra=d=>{/* devolve os corpos antes de cada espécie ler o que é dela */for(const b of T.bandos.splice(0))tiraCorpo(b);_ax(d);const q=d&&d.territorio||{};for(const k in memo)delete memo[k];T.c={};T.semente=(+q.s||(Math.random()*2147483647|0)+1)|0;T.andou=1e4;ax=null;{const v=Array.isArray(q.cav)?q.cav:[1,0,0];M.cav={f:clamp(+v[0]||1,.02,1),d:+v[1]||0,n:v[2]|0};vk=null;fk=1;}
    /* save de antes, com territórios de 480 m: a conta das células não serve mais */if(q.q===Q)for(const k in q.c||{}){const v=q.c[k],[i,j]=k.split('_').map(Number);if(!isFinite(i)||!isFinite(j)||!Array.isArray(v))continue;T.c[k]={i,j,ep:Math.max(0,v[0]|0),vz:+v[1]||0,m:v[2]|0,md:+v[3]||0,antes:ESP[v[4]]?v[4]:'',modo:clamp(v[5]|0,-1,1)};}};
  T.semente=(Math.random()*2147483647|0)+1;T.ESP=ESP;T.TERRA=TERRA;T.cel=cel;T.limpa=limpa;T.naHora=naHora;T.FIXOS=FIXOS;
  /* quantos corpos um dono põe no chão, e outro sorteio inteiro: servem ao censo e ao mapa de calor (ferramentas/foto/inimigos) */
  T.conta=d=>d.quantos||{vazio:3,matilha:5,fogo:3,mercenario:3,assassino:4,desertor:2,guarda:2,afogado:2,enforcado:2}[d.e]||1;
  T.outraSorte=s=>{T.recolheTudo();for(const k in memo)delete memo[k];T.c={};T.semente=s|0;};
}
