/* ---------- V8.16c — FERRUGAL: A PLANTA ----------
   A cidade sobe a encosta da Bigorna em cinco terraços de 7 m, cada um segurado por
   um muro de contenção. Uma escada sobe pelo meio; um trilho inclinado leva o minério
   da boca da mina até a praça; no alto, um elevador de carga sobe a parede até a laje
   da galeria velha, a que respondeu. Aqui moram só as contas: altura de cada terraço,
   onde fica cada casa, o que barra o passo. A obra está em 88g.
   Eixo local: u sobe a encosta (para a Bigorna), v vai para a direita de quem sobe. */
{
  const {mix,ss,clamp}=V8,hyp=Math.hypot,NO=V8.noroeste,F=NO.F,UX=NO.UX,UZ=NO.UZ,VX=-UZ,VZ=UX;
  const H0=NO.PH[NO.N];/* a praça fica na altura em que a estrada chega */
  const mundo=(u,v)=>[F.x+UX*u+VX*v,F.z+UZ*u+VZ*v],local=(x,z)=>{const dx=x-F.x,dz=z-F.z;return[dx*UX+dz*UZ,dx*VX+dz*VZ];};
  /* praça e terraços: [u0,u1,altura acima da praça,meia-largura] */
  const PRACA={u0:-20,u1:16,y:0,w:27};
  const T=[PRACA];for(let k=1;k<=5;k++)T.push({u0:16+(k-1)*17,u1:16+k*17,y:7*k,w:44-4*k});
  const LAJE={u0:T[5].u1-1,u1:T[5].u1+9,v0:-15,v1:-1,y:T[5].y+16};/* a laje da galeria velha, em cima da parede */
  /* a galeria velha: um túnel reto encosta adentro e a câmara do turno no fim; o chão fica na altura da laje */
  const GAL={gv:(LAJE.v0+LAJE.v1)/2+2,u0:LAJE.u1-1,u1:140,m:1.8,c0:140,c1:162,cv0:-17,cv1:5,y:LAJE.y};
  const naGal=(u,v,m=0)=>u>GAL.u0-m&&(u<GAL.u1+m&&Math.abs(v-GAL.gv)<GAL.m+m||u>=GAL.c0-m&&u<GAL.c1+m&&v>GAL.cv0-m&&v<GAL.cv1+m);
  const ESC=2.1,RAMPA=6;/* meia-largura da escada e meio comprimento de cada lance */
  const TRV=14;/* o trilho corre em v=14 */
  /* altura dos terraços num ponto local; devolve também quanto a cidade manda ali (0..1) */
  const terr=(u,v,sh=0)=>{if(u<PRACA.u0-14||u>LAJE.u1+12)return null;
    /* em qual faixa de u estou */
    let k=0;for(let i=0;i<T.length;i++)if(u>=T[i].u0+(i?sh:-99))k=i;
    let y=T[k].y,w=T[k].w;
    /* degrau do muro: quase vertical em 1,2 m */
    if(k<T.length-1){const b=T[k].u1+sh;const t=ss(b-.6,b+.6,u);y=mix(T[k].y,T[k+1].y,t);if(u>b-.6)w=mix(T[k].w,T[k+1].w,t);}
    if(k>0){const b=T[k].u0+sh;if(u<b+.6){const t=ss(b-.6,b+.6,u);y=mix(T[k-1].y,T[k].y,t);}}
    /* a escada: em cada muro, um lance de 12 m pelo meio */
    if(Math.abs(v)<ESC+.4)for(let i=0;i<T.length-1;i++){const b=T[i].u1;if(u>b-RAMPA&&u<b+RAMPA){const t=(u-(b-RAMPA))/(2*RAMPA),ye=mix(T[i].y,T[i+1].y,t),e=ss(ESC+.4,ESC,Math.abs(v));y=mix(y,ye,e);}}
    /* a laje da galeria velha */
    if(u>LAJE.u0&&u<LAJE.u1+2&&v>LAJE.v0-2&&v<LAJE.v1+2){const e=ss(LAJE.u0,LAJE.u0+.8,u)*ss(LAJE.v0-2,LAJE.v0,v)*ss(LAJE.v1+2,LAJE.v1,v)*ss(LAJE.u1+2,LAJE.u1,u);y=mix(y,LAJE.y,e);}
    /* de lado, o terraço morre no barranco em 7 m */
    const lado=ss(w+7,w,Math.abs(v)),fim=ss(PRACA.u0-14,PRACA.u0,u)*ss(T[5].u1+12,T[5].u1+2,u);
    return[H0+y,Math.max(lado*fim,u>LAJE.u0&&u<LAJE.u1&&v>LAJE.v0&&v<LAJE.v1?1:0)];};
  V8.cidadeNO=(x,z,h)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>200*200)return h;const[u,v]=local(x,z);if(naGal(u,v,.5))return H0+GAL.y;const r=terr(u,v);if(!r)return h;
    /* atrás do terraço de cima a montanha segue a dela, mas nunca abaixo da laje */
    return mix(h,r[0],r[1]);};
  /* o chão que se vê fica um palmo abaixo do que se pisa e o pé de cada muro recua 2,6 m
     encosta acima: as lajes do terraço e o muro cobrem o degrau, que a malha de 1,7 m não desenha */
  V8.ferrugalVis=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>200*200)return 0;const[u,v]=local(x,z);if(naGal(u,v,.5)&&u>LAJE.u1+.5)return Math.max(0,NO.altura(x,z,1)-(H0+GAL.y));/* por fora a montanha fica inteira */const a=terr(u,v),b=terr(u,v,2.6);if(!a)return 0;return(b[0]-a[0]-.3)*a[1];};
  /* ---- casas: [u, v, largura (ao longo de v), fundo (ao longo de u), altura, ofício, terraço] ---- */
  const CASAS=[];
  CASAS.push({id:'forja',u:6,v:-14,w:13,d:10,h:7,k:0},{id:'turno',u:6,v:21.4,w:10,d:8.5,h:8,k:0,aberta:1},{id:'cantina',u:-12,v:-19,w:9,d:7,h:5.5,k:0,aberta:1},{id:'armazem',u:-12,v:19,w:10,d:7,h:5.5,k:0});
  {const OF=['casa','casa','ferreiro','casa','fundidor','casa','viuva','casa','carvoeiro','casa','casa','afiador','casa','viuva','casa','casa','lamparina','casa','casa','casa'];let n=0;
   for(let k=1;k<=4;k++){const t=T[k],d=6.5,u=t.u1-d/2-1.6;for(let v=-t.w+5;v<=t.w-5;v+=9.6){if(Math.abs(v)<ESC+4.2||Math.abs(v-TRV)<6.5)continue;CASAS.push({id:OF[n%OF.length]+n,of:OF[n%OF.length],u,v,w:7+(n*7%3)*.5,d,h:5.2+(n%3)*.6,k});n++;}}}
  CASAS.push({id:'guincho',u:T[5].u0+5,v:TRV+5.5,w:6,d:5,h:4.5,k:5});
  /* as casas de quem mora aqui abrem (móveis e morador em 88s); o morador acha a casa pelo começo do id */
  for(const id of['afiador','carvoeiro','casa','fundidor','guincho','viuva']){const c=CASAS.find(q=>q.id===id)||CASAS.find(q=>q.id.startsWith(id));if(c&&!c.aberta){c.aberta=1;c.morada=1;}}
  for(const c of CASAS){const[x,z]=mundo(c.u,c.v);c.x=x;c.z=z;c.y=H0+T[c.k].y;c.ry=Math.atan2(-UX,-UZ);/* frente para baixo da encosta */}
  /* ---- o que barra o passo: muros (segmentos) e casas (caixas) ---- */
  const SEG=[];/* [u, v0, v1] na face de cada muro */
  for(let i=0;i<T.length-1;i++){const b=T[i].u1,w=Math.max(T[i].w,T[i+1].w);
    const vaos=[[-ESC-.15,ESC+.15]];/* a escada passa */
    let a=-w;for(const[g0,g1]of vaos){SEG.push([b,a,g0]);a=g1;}SEG.push([b,a,w]);}
  /* o trilho: reto da praça até o guincho; por baixo dele se passa onde há folga de cabeça */
  const TR={u0:-4,u1:T[5].u0+2,y0:1.2,y1:T[5].y+1.2};TR.y=u=>H0+mix(TR.y0,TR.y1,clamp((u-TR.u0)/(TR.u1-TR.u0),0,1));
  /* o elevador de carga: a gaiola sobe do terraço de cima até a laje */
  const EL={u:98.3,v:-8,m:1.3,u0:97,u1:99.6,y:0,alvo:0,alto:LAJE.y-T[5].y,base:H0+T[5].y};
  const naGaiola=(u,v,r=0)=>u>EL.u0+r&&u<(EL.y>EL.alto-.05?LAJE.u0+.9:EL.u1)-r&&Math.abs(v-EL.v)<EL.m-r;
  V8.ferrugalPiso=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>140*140)return null;const[u,v]=local(x,z);return naGaiola(u,v)?EL.base+EL.y+.14:null;};
  /* pontos de fogo: a fornalha da forja e os braseiros; 79-lagoa acende tudo de uma vez */
  {const fo=CASAS[0],p=(u,v,dy,h,l,a)=>{const[x,z]=mundo(u,v);V8.fogosLonge.push([x,H0+dy,z,h,l,a]);};
   p(fo.u-fo.d/2-1.3,fo.v-3.2,.75,.55,30,26);p(-2,ESC+1.3,.2,.4,0,0);p(-2,-ESC-1.3,.2,.4,0,0);p(T[5].u0+3,-ESC-1.5,T[5].y+.2,.45,0,0);}
  V8.ferrugalBate=(pos,r)=>{const dx=pos.x-F.x,dz=pos.z-F.z;if(dx*dx+dz*dz>200*200)return;let[u,v]=local(pos.x,pos.z),mex=false;/* player.pos.y não anda: a altura de quem pisa vem do último quadro (88g) */const alto=(pos===player.pos&&V8.ferrugal.yJ!==undefined?V8.ferrugal.yJ:groundH(pos.x,pos.z))>H0+LAJE.y-3;
    /* dentro da galeria: só as paredes dela */
    if(alto&&V8.ferrugal.grade&&u>LAJE.u1-.2&&naGal(u,v,1.5)){if(u<GAL.c0-r){v=clamp(v,GAL.gv-GAL.m+r,GAL.gv+GAL.m-r);if(!V8.ferrugal.grade&&u<LAJE.u1+.3+r)u=LAJE.u1+.3+r;}else{v=clamp(v,GAL.cv0+r,GAL.cv1-r);u=Math.min(u,GAL.c1-r);if(u<GAL.c0+r&&Math.abs(v-GAL.gv)>GAL.m-r)u=GAL.c0+r;}const[x,z]=mundo(u,v);pos.x=x;pos.z=z;return;}
    for(const[b,v0,v1]of SEG){if(v<v0-r||v>v1+r||Math.abs(u-b)>r+.55)continue;/* muro de .9 m de espessura, de b-.45 a b+.45 */const s=u<b?-1:1;u=b+s*(.45+r);mex=true;}
    for(const c of CASAS){const cu=c.u,cv=c.v,hu=c.d/2+r,hv=c.w/2+r,du=u-cu,dv=v-cv;
      if(c.aberta){if(Math.abs(du)>=hu||Math.abs(dv)>=hv)continue;/* parede de 30 cm; a frente (du<0) tem o vão da porta em dv=0 */
        const iu=c.d/2-.3-r,iv=c.w/2-.3-r,bu=Math.abs(du)>iu,bv=Math.abs(dv)>iv,porta=du<0&&Math.abs(dv)<.65-r;
        if(bu&&!porta){const fora=hu-Math.abs(du),dentro=Math.abs(du)-iu;u=cu+Math.sign(du)*(fora<dentro?hu:iu);mex=true;}
        else if(bv&&!(porta&&Math.abs(du)>iu)){const fora=hv-Math.abs(dv),dentro=Math.abs(dv)-iv;v=cv+Math.sign(dv)*(fora<dentro?hv:iv);mex=true;}
        continue;}
      if(Math.abs(du)<hu&&Math.abs(dv)<hv){const pu=hu-Math.abs(du),pv=hv-Math.abs(dv);if(pu<pv)u=cu+Math.sign(du||1)*hu;else v=cv+Math.sign(dv||1)*hv;mex=true;}}
    /* laje: quem está em cima não cai pela frente nem pelos lados, só desce pelo elevador */
    if(alto&&u>EL.u0-3&&!(naGaiola(u,v,0)&&EL.y>EL.alto-3.5)){const porta=EL.y>EL.alto-.05&&Math.abs(v-EL.v)<EL.m-r;
      if(u<LAJE.u0+.4+r&&!porta){u=LAJE.u0+.4+r;mex=true;}if(porta&&u<EL.u0+r){u=EL.u0+r;mex=true;}
      if(u>LAJE.u0+.4&&v<LAJE.v0+r){v=LAJE.v0+r;mex=true;}if(u>LAJE.u0+.4&&v>LAJE.v1-r){v=LAJE.v1-r;mex=true;}if(u>LAJE.u1-r&&!(V8.ferrugal.grade&&Math.abs(v-GAL.gv)<GAL.m-r)){u=LAJE.u1-r;mex=true;}}
    /* as muretas da escada */
    for(let i=0;i<T.length-1;i++){const b=T[i].u1;if(Math.abs(u-b)>RAMPA+r)continue;const m=ESC+.25,av=Math.abs(v);if(Math.abs(av-m)<.25+r){v=Math.sign(v)*(av<m?m-.25-r:m+.25+r);mex=true;}}
    /* o trilho baixo */
    if(Math.abs(v-TRV)<1+r&&u>TR.u0-.5&&u<TR.u1+.5){const f=TR.y(u)-groundH(pos.x,pos.z);if(f<2.1&&f>-1){v=TRV+Math.sign(v-TRV||1)*(1+r);mex=true;}}
    /* a laje: de baixo não se sobe a parede; de cima só se sai pela gaiola */
    const emLaje=v>LAJE.v0-2&&v<LAJE.v1+2;
    if(!alto&&Math.abs(v)<T[5].w+4&&u>T[5].u1-.9-r&&u<LAJE.u1+3){u=T[5].u1-.9-r;mex=true;}/* o paredão do fundo */
    const anda=Math.abs(EL.y-EL.alvo)>.01;
    if(naGaiola(u,v,-r)){if(anda||(!alto&&EL.y>.05)){/* dentro da gaiola que anda, ou embaixo dela quando está no alto */
        if(!anda){u=EL.u0-r;mex=true;}else{u=clamp(u,EL.u0+r,EL.u1-r);v=clamp(v,EL.v-EL.m+r,EL.v+EL.m-r);mex=true;}}}
    for(const o of V8.ferrugalObs||[]){const du=u-o[0],dv=v-o[1],d=hyp(du,dv),m=o[2]+r;if(d<m&&d>1e-3){u=o[0]+du/d*m;v=o[1]+dv/d*m;mex=true;}}
    if(mex){const[x,z]=mundo(u,v);pos.x=x;pos.z=z;}};
  /* perto da cidade a névoa profunda recua: quem manda no ar daqui é a fuligem (12-ar) */
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.8*ss(520,240,hyp(x-F.x,z-F.z)));}
  V8.emFerrugal=(x,z)=>{const dx=x-F.x,dz=z-F.z;return dx*dx+dz*dz<150*150;};
  V8.ferrugalLivre=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>190*190)return true;const[u,v]=local(x,z);return!(u>PRACA.u0-12&&u<LAJE.u1+6&&Math.abs(v)<50||naGal(u,v,4));};
  /* nos planos dos terraços a encosta não empurra: quem segura são os muros */
  V8.ferrugalPlano=(x,z)=>{const dx=x-F.x,dz=z-F.z;if(dx*dx+dz*dz>200*200)return false;const[u,v]=local(x,z);if(u>LAJE.u0-1&&u<LAJE.u1+.5&&v>LAJE.v0-.5&&v<LAJE.v1+.5)return true;if(naGal(u,v,.5))return true;if(u<PRACA.u0-2||u>T[5].u1-.3)return false;for(const t of T)if(u>=t.u0-1&&u<=t.u1+1&&Math.abs(v)<t.w+1)return true;return false;};
  V8.ferrugal={GAL,naGal,grade:false,H0,T,PRACA,LAJE,ESC,RAMPA,TRV,TR,EL,naGaiola,CASAS,SEG,mundo,local,UX,UZ,VX,VZ,F,terr};
}
