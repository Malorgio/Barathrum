/* ---------- V8.89zyb — O TERRITÓRIO VIVO: QUEM MORA ONDE ----------
   A ilha é dividida em territórios de 480 m. Cada um tem, ou não, um dono, escolhido pela terra que é (brejo, mata, estrada, cinza...).
   O dono já está lá antes de o jogador chegar: nada é sorteado porque o relógio mandou. Ele só ganha corpo longe e fora da vista,
   anda pelo chão de verdade, e some do mesmo jeito. Morto, fica morto por muitos dias; depois outro tipo ocupa, em outro canto.
   Os corpos são emprestados das espécies que já existem (cães 88yr, feras 88yu, esqueletos 88yo, mercenários 88yg): uma espécie não está em dois lugares.
   Aqui não entram: criaturas da Névoa, chefes, cavaleiro errante, paladinos e reis. Esses têm lugar e condição próprios. */
territorio:{
  const I=V8.ilha,MP=V8.relevo,H=Math.hypot;if(!I||!MP||!V8.destino){console.warn('território sem ilha');break territorio;}
  const Q=480,Zn='vila',volta=a=>((a+Math.PI)%6.283185+6.283185)%6.283185-Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const T=V8.territorio={c:{},bandos:[],semente:0,andou:1e4,Q,ligado:!/[?&]semdono/.test(location.search),soltos:0,limpos:0,log:[]};
  /* sorteio que se repete: o mesmo território, na mesma época, dá sempre a mesma coisa */
  const dado=(i,j,ep,k)=>{let h=(T.semente^Math.imul(i+911,374761393)^Math.imul(j+577,668265263)^Math.imul(ep+31,1274126177)^Math.imul(k+7,2246822519))>>>0;h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^h>>>16)>>>0)/4294967296;};

  /* ================= QUEM ================= dias = quanto o território fica vazio; hora: n = só noite ou névoa, d = só dia, q = qualquer */
  const ESP={
    esqueleto:{classe:'comum',dias:[6,10],raio:9,som:['galho',.5,.7]},
    matilha:{classe:'frequente',dias:[8,13],raio:9,som:['uivo',.7,.8],bicho:1},
    javali:{classe:'frequente',dias:[8,14],raio:5,som:['porco',.6,.62],bicho:1},
    mercenario:{classe:'incomum',dias:[10,16],raio:8,som:null},
    assassino:{classe:'incomum',dias:[12,20],raio:8,som:null},
    cacador:{classe:'incomum',dias:[14,22],raio:6,som:null},
    urso:{classe:'raro',dias:[28,45],raio:6,som:['rosnado',.6,.55],bicho:1},
    fogo:{classe:'raro',dias:[24,40],raio:8,som:['uivo',.5,.6],bicho:1}};
  /* dens = quantos territórios em cem têm dono; o resto é respiro */
  const TERRA={
    brejo:{dens:.78,q:{esqueleto:72,matilha:14,javali:14}},
    cinza:{dens:.68,q:{esqueleto:64,fogo:16,matilha:20}},
    seco:{dens:.62,q:{esqueleto:62,matilha:22,javali:10,fogo:6}},
    areia:{dens:.46,q:{esqueleto:74,matilha:20,fogo:6}},
    pinho:{dens:.68,q:{esqueleto:42,matilha:26,javali:20,urso:12,cacador:14}},
    mata:{dens:.65,q:{esqueleto:42,matilha:24,javali:24,urso:10,cacador:14}},
    gelo:{dens:.54,q:{esqueleto:52,matilha:26,urso:22}},
    capim:{dens:.50,q:{esqueleto:54,javali:26,matilha:20}}};
  const terra=T.terra=(x,z)=>{let b='capim',m=.25;for(const k in TERRA){if(k==='capim')continue;const p=MP.peso(k,x,z);if(p>m){m=p;b=k;}}return b;};

  /* ================= ONDE ================= */
  const RUA=[];for(const t of I.TRI)RUA.push([t.X,t.Z,t.n]);for(const R of[V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste,V8.sul])if(R)RUA.push([R.PX,R.PZ,R.N+1]);
  const NO={};for(const[X,Z,n]of RUA)for(let i=1;i<n-1;i++){const k=Math.floor(X[i]/Q)+'_'+Math.floor(Z[i]/Q);(NO[k]||(NO[k]=[])).push([X[i],Z[i],Math.atan2(X[i+1]-X[i-1],Z[i+1]-Z[i-1]),{r:[X,Z,n],i}]);}
  const livre=(x,z)=>V8.destino(Zn,x,z)[0]==='A província'&&!inSafe(x,z);
  const seco=(x,z)=>groundH(x,z)>I.MAR+2&&!terrainAt(Zn,x,z).water;
  const firme=(x,z,r,des)=>{if(!seco(x,z))return false;const h=groundH(x,z);for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r]])if(!seco(x+a,z+b)||Math.abs(groundH(x+a,z+b)-h)>des)return false;return true;};
  const longeDeGente=(x,z,r)=>{for(let k=0;k<8;k++)if(!livre(x+Math.sin(k*.785)*r,z+Math.cos(k*.785)*r))return false;return livre(x,z);};
  /* lugares que já têm dono fixo, com cenário próprio: o território não pisa neles */
  const FIXOS=[];for(const P of[V8.charco,V8.charcoMae,V8.posto,V8.pouso,V8.baixada,V8.cemiterio,V8.tocas&&V8.tocas.matilha,V8.tocas&&V8.tocas.fogo,V8.lugarM&&V8.lugarM.arvore,V8.lugarM&&V8.lugarM.margem,V8.torreQ,V8.ogroLugar,V8.negroLugar,...(V8.penas||[])/* ainda podem não existir */])if(P&&isFinite(P.X))FIXOS.push([P.X,P.Z]);
  if(V8.cavaleiroErrante)FIXOS.push([V8.cavaleiroErrante.posto.x,V8.cavaleiroErrante.posto.z]);
  if(V8.ferasLuta)for(const n in V8.ferasLuta.B)FIXOS.push([V8.ferasLuta.B[n].P.X,V8.ferasLuta.B[n].P.Z]);
  /* o javali crava a presa em tronco: sem árvore grossa por perto a luta perde a saída */
  const comTronco=(x,z)=>{let n=0;for(const o of V8.mataPerto?V8.mataPerto(x,z,30):[])if(o.r>.22&&o.r<1.4&&++n>2)return true;for(const S of[V8.solidosW,V8.solidosNE,V8.solidosNO,V8.solidosU,V8.solidosOrla])for(const q of S?S.values():[]){if(!q.l||q.x0>x+30||q.x1<x-30||q.z0>z+30||q.z1<z-30)continue;for(const o of q.l)if(o.r>.22&&o.r<1.4&&H(o.x-x,o.z-z)<30&&++n>2)return true;}return false;};
  const semDono=(x,z)=>FIXOS.every(([a,b])=>H(a-x,b-z)>190);
  const CASA={esqueleto:()=>[V8.esqueletos],matilha:()=>[V8.tocas.matilha],fogo:()=>[V8.tocas.fogo],mercenario:()=>[V8.pouso],urso:()=>[casaF.urso],javali:()=>[casaF.javali],assassino:()=>[NADA],cacador:()=>[NADA]},NADA={X:1e8,Z:1e8}/* não têm casa: só existem onde o território os põe */,casaF={};
  if(V8.ferasLuta)for(const n in V8.ferasLuta.B)casaF[n]=V8.ferasLuta.B[n].P;
  const EXISTE={esqueleto:V8.esqueletos,matilha:V8.caesLuta,fogo:V8.caesLuta,urso:casaF.urso,javali:casaF.javali,mercenario:V8.mercenarios,assassino:V8.assassinos,cacador:V8.cacadores};

  /* ================= O TERRITÓRIO ================= ep = quantas vezes já trocou de dono; vz = vazio até este dia; m = quem do bando já morreu */
  const cel=(i,j)=>T.c[i+'_'+j]||(T.c[i+'_'+j]={i,j,ep:0,vz:0,m:0,md:0,antes:'',modo:0}),memo={};
  const dono=T.dono=(i,j)=>{const c=T.c[i+'_'+j],ep=c?c.ep:0,ch=i+'_'+j+'_'+ep;if(memo[ch]!==undefined)return memo[ch];
    const cx=(i+.5)*Q,cz=(j+.5)*Q,R=n=>dado(i,j,ep,n);if(groundH(cx,cz)<I.MAR-6)return memo[ch]=null;
    const b=terra(cx,cz),D=TERRA[b],nos=NO[i+'_'+j],p={...D.q};
    /* estrada é de gente: quem cobra passagem só existe onde alguém passa */if(nos&&nos.length>3){p.mercenario=16;/* emboscada precisa de mato que esconda */if(b!=='gelo'&&b!=='areia'&&b!=='cinza')p.assassino=16;}
    for(const k in p)if(!EXISTE[k])delete p[k];if(c&&c.antes&&Object.keys(p).length>1)p[c.antes]=0;
    if(R(1)>D.dens)return memo[ch]=null;let s=0;for(const k in p)s+=p[k];let q=R(2)*s,e=null;for(const k in p){if((q-=p[k])<0){e=k;break;}}if(!e)return memo[ch]=null;
    const S=ESP[e],[H0]=CASA[e]();let P=null;
    for(let k=0;k<14&&!P;k++){let x,z,yaw,rua;if(e==='mercenario'||e==='assassino'){const n=nos[R(20+k)*nos.length|0];[x,z,yaw,rua]=n;}else{x=(i+.08+R(20+k)*.84)*Q;z=(j+.08+R(40+k)*.84)*Q;yaw=R(60+k)*6.283;}
      if(H(x-H0.X,z-H0.Z)<520||!semDono(x,z)||!firme(x,z,S.raio,rua?1.6:2.6)||!longeDeGente(x,z,150))continue;P={x,z,yaw,rua};}
    if(!P)return memo[ch]=null;
    /* metade só sai no escuro; no brejo e na cinza o morto não espera a noite */const h=R(3),hora=e==='mercenario'||e==='assassino'?'d':e==='cacador'?'q':e==='esqueleto'?(b==='brejo'||b==='cinza'||h<.45?'q':'n'):h<.55?'n':'q';
    return memo[ch]={e,b,hora,...P,quantos:e==='esqueleto'?(b==='brejo'||b==='cinza'||R(4)>.5?3:2):0,troca:R(5)*6|0};};
  const escuro=()=>dayCycle.isNight||weather.cur&&weather.cur.fog>.0105;
  const naHora=d=>d.hora==='q'||(d.hora==='d'?dayCycle.hour>=6&&dayCycle.hour<20:escuro());

  /* ================= O QUE O JOGADOR MOSTRA ================= cada sinal chama quem ele chama, e o fogo aceso afasta */
  const S=T.sinais={};
  const le=()=>{S.luz=(player.torchOn||player.weapon==='tochaArma')&&player.torch>0?1:0;S.sangue=Math.min(1.5,V8.cheiro?V8.cheiro():0);S.ferido=player.hp<player.maxHp*.4?1:0;S.peso=encumbrance()>1?1:0;
    S.barulho=clamp((H(player.vel.x,player.vel.z)-3)/3,0,1)*(V8.agachado&&(typeof V8.agachado==='function'?V8.agachado():V8.agachado)?0:1);S.chuva=clamp(weather.cur?weather.cur.rainAmt||0:0,0,1);S.lume=clamp((player.coins-150)/600,0,1);
    S.fogo=V8.pertoFogo&&V8.pertoFogo()?1:0;S.noite=dayCycle.isNight?1:0;S.farto=player.rested>0&&player.hunger>60?1:0;};
  const FARO={esqueleto:s=>1+.30*s.luz*s.noite+.25*s.barulho+.10*s.sangue,matilha:s=>1+.45*s.sangue+.30*s.ferido+.15*s.barulho-.30*s.luz-.15*s.chuva,javali:s=>1+.35*s.barulho+.15*s.sangue-.20*s.luz,
    urso:s=>1+.50*s.sangue+.15*s.peso-.20*s.luz-.20*s.chuva,fogo:s=>1+.25*s.noite+.15*s.sangue-.35*s.chuva,mercenario:s=>1+.40*s.lume+.20*s.peso};
  V8.faro=n=>{const f=FARO[n];if(!f||!T.ligado||S.luz===undefined)return 1;const b=T.bandos.find(q=>q.e===n);return clamp(f(S)*(1-.45*S.fogo)*(1-.08*S.farto)*(b?b.modo>0?1.2:b.modo<0?.8:1:1),.45,1.9);};

  /* ================= CORPO ================= */
  const moldura=(x,z,yaw)=>{const F={X:x,Z:z,yaw,rua:null};F.mundo=(a,b)=>{const s=Math.sin(F.yaw),c=Math.cos(F.yaw);return{x:F.X+a*c+b*s,z:F.Z-a*s+b*c};};F.local=(a,b)=>{const s=Math.sin(F.yaw),c=Math.cos(F.yaw);return{x:(a-F.X)*c-(b-F.Z)*s,z:(a-F.X)*s+(b-F.Z)*c};};Object.defineProperty(F,'lar',{get:()=>F.mundo(0,-1)});return F;};
  const CHEIO={matilha:31,fogo:224,urso:1,javali:1,mercenario:7,assassino:15,cacador:1},LUG=[[0,1.2,0],[2.6,-.6,-.7],[-2.4,-1.1,.6]];
  const poeCorpo=b=>{const{e,F}=b;
    if(e==='matilha'||e==='fogo'){const s=V8.caesLuta.leva(e,F,b.m);if(!s)return false;b.mortos=()=>s.mortos;b.corpos=()=>V8.caesLuta.B[e].L;}
    else if(e==='urso'||e==='javali'){const s=V8.ferasLuta.leva(e,F,b.m);if(!s)return false;b.mortos=()=>s.mortos?1:0;b.corpos=()=>[V8.ferasLuta.B[e].a];}
    else if(e==='mercenario'){const L=V8.mercenarios;if(!L.leva(F,b.m))return false;b.mortos=()=>L.mortos|L.rendidos;b.corpos=()=>L.L;}
    else if(e==='assassino'){const L=V8.assassinos;F.rua=b.rua;if(!L.leva(F,b.m))return false;b.mortos=L.feito;b.corpos=()=>L.L;}
    else if(e==='cacador'){const L=V8.cacadores;if(!L.leva(F))return false;b.mortos=L.feito;b.corpos=()=>L.L;}
    else{const t=[[1,0,2],[1,2,0],[0,1,2],[2,1,0],[0,2,1],[1,0,2]][b.troca].slice(0,b.quantos).filter((_,k)=>!(b.m>>k&1));b.pos=t.map((_,k)=>({x:0,z:0,yaw:0}));b.arruma=()=>b.pos.forEach((p,k)=>{const q=F.mundo(LUG[k][0],LUG[k][1]);p.x=q.x;p.z=q.z;p.yaw=volta(F.yaw+LUG[k][2]);});b.arruma();
      const av=V8.esqueletos.leva(F.X,F.Z,t,k=>b.pos[k]);if(!av)return false;b.av=av;b.cheio=(1<<b.quantos)-1;const m0=b.m,vagas=[];for(let k=0;k<b.quantos;k++)if(!(m0>>k&1))vagas.push(k);
      b.corpos=()=>t.map(i=>V8.esqueletos.L[i]).filter(Boolean);let m=m0;/* morto é morto, mesmo depois que o corpo longe sai da conta */b.mortos=()=>{b.corpos().forEach((a,k)=>{if(a.e&&a.e.dead)m|=1<<vagas[k];});return m;};}
    b.cheio=b.cheio||CHEIO[e];return true;};
  const tiraCorpo=b=>{if(b.e==='matilha'||b.e==='fogo')V8.caesLuta.devolve(b.e);else if(b.e==='urso'||b.e==='javali')V8.ferasLuta.devolve(b.e);else if(b.e==='mercenario')V8.mercenarios.devolve();else if(b.e==='assassino')V8.assassinos.devolve();else if(b.e==='cacador')V8.cacadores.devolve();else V8.esqueletos.devolve();};
  const anota=(...a)=>{T.log.push([gameDay,+dayCycle.hour.toFixed(1),...a]);if(T.log.length>120)T.log.shift();};

  /* ninguém ganha corpo nem some à vista: ou está longe, ou de costas, ou há morro no meio */
  const tapado=(x,z)=>{const c=camera.position,y=groundH(x,z)+1.7;for(let k=1;k<12;k++){const u=k/12;if(groundH(c.x+(x-c.x)*u,c.z+(z-c.z)*u)>c.y+(y-c.y)*u+.3)return true;}return false;};
  const escondido=T.escondido=(x,z,d)=>d>(escuro()?130:205)||d>95&&(Math.abs(V8.angTela(x,z))>1.05||tapado(x,z));

  /* ================= FIM DE UM DONO ================= */
  const limpa=(b,como)=>{const c=cel(b.i,b.j),S_=ESP[b.e],r=dado(b.i,b.j,c.ep,9);c.vz=gameDay+Math.round(S_.dias[0]+(S_.dias[1]-S_.dias[0])*r);c.antes=b.e;c.ep++;c.m=0;/* quem vem depois sabe o que houve ali: ou tem medo, ou tem fome */c.modo=r<.5?-1:1;T.limpos++;T.andou=0;
    /* a vizinhança respira junto */for(let a=-1;a<2;a++)for(let d=-1;d<2;d++)if(a||d){const v=dono(b.i+a,b.j+d);if(v&&(v.e===b.e||ESP[v.e].classe===S_.classe)){const w=cel(b.i+a,b.j+d);w.vz=Math.max(w.vz,gameDay+2);}}anota(como,b.e,b.i,b.j,'vazio até',c.vz);};
  const recolhe=b=>{const m=b.mortos(),c=cel(b.i,b.j);T.bandos.splice(T.bandos.indexOf(b),1);tiraCorpo(b);
    if((m&b.cheio)===b.cheio||b.e==='matilha'&&m&1)limpa(b,'limpo');else{if(m!==c.m){c.m=m;c.md=gameDay;}if(b.brigou)T.andou=0;anota('recolhe',b.e,b.i,b.j,m);}};
  T.recolheTudo=()=>{for(const b of[...T.bandos])recolhe(b);};

  /* ================= TEMPO ================= */
  const MAXB=2;let tC=0,ax=null,az=0;
  /* a árvore só existe perto do jogador: a do javali se procura na hora, em volta do lugar dele */
  const serve=(e,x,z)=>e==='cacador'?V8.mato.conta(x,z)>=40:comTronco(x,z);
  const e_lugar=(d,px,pz)=>{if(d.e!=='javali'&&d.e!=='cacador'||serve(d.e,d.x,d.z))return d;for(let k=0;k<24;k++){const a=k*2.4,r=18+k*4,x=d.x+Math.sin(a)*r,z=d.z+Math.cos(a)*r,D=H(x-px,z-pz);if(D>95&&D<250&&firme(x,z,5,2.6)&&longeDeGente(x,z,100)&&semDono(x,z)&&escondido(x,z,D)&&serve(d.e,x,z))return{...d,x,z};}return null;};
  const perto=()=>{const px=player.pos.x,pz=player.pos.z,i0=Math.floor(px/Q),j0=Math.floor(pz/Q);if(T.bandos.length>=MAXB||T.andou<320)return;const L=[];
    for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){const c=T.c[i+'_'+j];if(c&&c.vz>gameDay)continue;const d=dono(i,j);if(!d||!naHora(d))continue;if(T.bandos.some(b=>b.e===d.e||b.i===i&&b.j===j))continue;
      const D=H(d.x-px,d.z-pz);if(D>250||D<95)continue;const[h]=CASA[d.e]();if(H(h.X-px,h.Z-pz)<300)continue;if(!escondido(d.x,d.z,D))continue;const q=e_lugar(d,px,pz);if(q)L.push({i,j,d:q,D});}
    /* o mais perto primeiro; se o corpo dele está ocupado, o seguinte tem a vez */L.sort((a,b)=>a.D-b.D);for(const m of L)if(nasce(m))return;};
  const nasce=m=>{const w=m.D,c=T.c[m.i+'_'+m.j],b={...m.d,i:m.i,j:m.j,m:c&&gameDay-c.md<4?c.m:0,modo:c?c.modo:0,F:moldura(m.d.x,m.d.z,m.d.yaw),t:0,nasceu:w};if(!poeCorpo(b))return false;T.bandos.push(b);T.soltos++;anota('chega',b.e,b.i,b.j,w|0);
    /* ouve-se antes de ver */const s=ESP[b.e].som;if(s)V8.som(s[0],b.F.X,b.F.Z,{v:s[1],rate:s[2],ref:20,max:260});return true;};
  /* o bando anda pelo território: o posto dele se move devagar e os corpos vão atrás, a pé */
  const ronda=(b,dt)=>{if(b.e==='mercenario'||b.e==='assassino'||b.e==='cacador')return;const F=b.F,px=player.pos.x,pz=player.pos.z,D=H(F.X-px,F.Z-pz),f=V8.faro(b.e);
    if((b.t-=dt)<0){b.t=9+Math.random()*16;const a=Math.atan2(F.X-px,F.Z-pz);let r=null;
      if(S.fogo&&D<70)r=[px+Math.sin(a)*48,pz+Math.cos(a)*48];/* fogo aceso: recua e observa */
      else if(!naHora(b))r=[F.X+Math.sin(a)*60,F.Z+Math.cos(a)*60];/* amanheceu: vai embora */
      else if(f>1.3&&D>30)r=[px+Math.sin(a)*20,pz+Math.cos(a)*20];
      else{const g=Math.random()*6.283,k=8+Math.random()*26;r=[b.x+Math.sin(g)*k,b.z+Math.cos(g)*k];}
      b.alvo=H(r[0]-b.x,r[1]-b.z)<210&&firme(r[0],r[1],3,2.4)&&longeDeGente(r[0],r[1],60)?r:null;}
    if(!b.alvo)return;const dx=b.alvo[0]-F.X,dz=b.alvo[1]-F.Z,d=H(dx,dz);if(d<1){b.alvo=null;return;}const v=Math.min(d,dt*(ESP[b.e].bicho?1.05:.55)),x=F.X+dx/d*v,z=F.Z+dz/d*v;if(!seco(x,z)||Math.abs(groundH(x+dx/d,z+dz/d)-groundH(x,z))>.9){b.alvo=null;return;}
    F.X=x;F.Z=z;F.yaw=volta(F.yaw+volta(Math.atan2(dx,dz)-F.yaw)*Math.min(1,dt*.8));if(b.arruma){b.arruma();b.av.x=x;b.av.z=z;}};
  function tique(dt){if(!T.ligado||!started||onboarding.active||player.zone!==Zn){if(T.bandos.length&&player.zone!==Zn)T.recolheTudo();ax=null;return;}
    const px=player.pos.x,pz=player.pos.z;if(ax!==null){const d=H(px-ax,pz-az);if(d<12)T.andou+=d;}ax=px;az=pz;
    for(const b of T.bandos){const L=b.corpos();b.luta=L.some(a=>a.est==='luta'&&a.e&&!a.e.dead);if(b.luta)b.brigou=1;else ronda(b,dt);}
    if((tC-=dt)>0)return;tC=.8;le();
    for(const b of[...T.bandos]){const D=H(b.F.X-px,b.F.Z-pz),[h]=CASA[b.e](),fim=(b.mortos()&b.cheio)===b.cheio,L=b.corpos().filter(a=>a.e),visto=L.some(a=>!escondido(a.e.pos.x,a.e.pos.z,H(a.e.pos.x-px,a.e.pos.z-pz)));
      if(D>300||!visto&&!b.luta&&(D>(fim?120:235)||H(h.X-px,h.Z-pz)<270||!naHora(b)&&D>110))recolhe(b);}
    lembra();perto();}
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(dt>0)tique(Math.min(dt,.1));};T.tique=tique;T.perto=perto;T.le=le;

  /* ================= QUEM TEM NOME ================= não sai daqui, não renasce e não entra em sorteio: guarda o lugar dele e se lembra.
     Ferido, continua ferido e só sara com os dias; perto dele, e perto do que é raro, as aves calam */
  const M=T.memoria={cav:{f:1,d:0,n:0}};let vk=null,fk=1,lk=0;
  const lembra=()=>{const K=V8.cavaleiroErrante;if(!K)return;const m=M.cav;
    if(K.e!==vk){if(vk&&!K.morto&&fk<1){m.f=fk;m.d=gameDay;if(lk)m.n++;}vk=K.e;if(vk&&!vk.dead&&!K.morto&&m.f<1){m.f=Math.min(1,m.f+.10*(gameDay-m.d));m.d=gameDay;vk.hp=Math.max(1,Math.round(vk.maxHp*m.f));}}
    if(vk&&!vk.dead){fk=vk.hp/vk.maxHp;lk=player.zone===Zn&&H(vk.pos.x-player.pos.x,vk.pos.z-player.pos.z)<40?1:0;}
    V8.quietoA=0;if(player.zone!==Zn)return;const px=player.pos.x,pz=player.pos.z;let q=T.bandos.some(b=>ESP[b.e].classe==='raro'&&!b.luta&&H(b.F.X-px,b.F.Z-pz)<115);
    if(!K.morto&&H(K.posto.x-px,K.posto.z-pz)<95||V8.charcoMae&&!(V8.maeLuta&&V8.maeLuta.fim)&&H(V8.charcoMae.X-px,V8.charcoMae.Z-pz)<120)q=true;V8.quietoA=q?1:0;};

  /* ================= OS BICHOS DO VALE TAMBÉM ANDAM ================= o grupo (62) muda de pasto a cada poucos dias, sempre fora da vista */
  if(V8.gruposBicho){const base=new Map();for(const g of V8.gruposBicho)base.set(g,[g[2],g[3]]);
    const muda=()=>{V8.gruposBicho.forEach((g,n)=>{const G=V8.eco.g[g[0]];if(!G||G.on||H(g[2]-player.pos.x,g[3]-player.pos.z)<220)return;if(!base.has(g))base.set(g,[g[2],g[3]]);const[x,z]=base.get(g),ep=Math.floor((gameDay+n%4)/4);
      if(H(x,z)<520)return;/* o vale antigo é apertado: lá ficam onde estão */for(let k=0;k<5;k++){const a=dado(n,77,ep,k)*6.283,r=30+dado(n,78,ep,k)*130,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;if(firme(u,v,8,4)&&longeDeGente(u,v,60)&&H(u-player.pos.x,v-player.pos.z)>200){g[2]=Math.round(u);g[3]=Math.round(v);return;}}});};
    const _vd=V8.viraDia;V8.viraDia=function(){_vd();muda();};T.mudaPasto=muda;}

  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>{const c={};for(const b of T.bandos){const q=cel(b.i,b.j),m=b.mortos();if(m!==q.m){q.m=m;q.md=gameDay;}}for(const k in T.c){const q=T.c[k];if(q.ep||q.m||q.vz>gameDay)c[k]=[q.ep,q.vz,q.m,q.md,q.antes,q.modo];}const k=M.cav;return{..._se(),territorio:{s:T.semente,c,cav:vk&&!vk.dead?[+fk.toFixed(3),gameDay,k.n]:[k.f,k.d,k.n]}};};
  const _ax=V8.applyExtra;V8.applyExtra=d=>{/* devolve os corpos antes de cada espécie ler o que é dela */for(const b of T.bandos.splice(0))tiraCorpo(b);_ax(d);const q=d&&d.territorio||{};for(const k in memo)delete memo[k];T.c={};T.semente=(+q.s||(Math.random()*2147483647|0)+1)|0;T.andou=1e4;ax=null;{const v=Array.isArray(q.cav)?q.cav:[1,0,0];M.cav={f:clamp(+v[0]||1,.02,1),d:+v[1]||0,n:v[2]|0};vk=null;fk=1;}
    for(const k in q.c||{}){const v=q.c[k],[i,j]=k.split('_').map(Number);if(!isFinite(i)||!isFinite(j)||!Array.isArray(v))continue;T.c[k]={i,j,ep:Math.max(0,v[0]|0),vz:+v[1]||0,m:v[2]|0,md:+v[3]||0,antes:ESP[v[4]]?v[4]:'',modo:clamp(v[5]|0,-1,1)};}};
  T.semente=(Math.random()*2147483647|0)+1;T.ESP=ESP;T.TERRA=TERRA;T.cel=cel;T.limpa=limpa;T.naHora=naHora;T.FIXOS=FIXOS;
}
