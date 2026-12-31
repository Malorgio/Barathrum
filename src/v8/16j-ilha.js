/* ---------- V8.16j — A ILHA ----------
   Barathrum é uma ilha de 15 por 10 km. O contorno e o relevo são os do mapa aprovado (16a). Aqui moram só as contas: a orla que dá a volta inteira, a baía de seixo ao sul, a cordilheira ao norte, as terras
   novas entre as cidades e o mar, e o fundo do mar até 1 km da costa.
   s = distância à linha d'água em metros: positiva em terra, negativa no mar.
   Perto das cidades e das estradas (tn = 0) o chão é, número por número, o de antes.
   O que se vê do mar está em 84f. */
{
  const {mix,ss,clamp,fbm,noise}=V8,hyp=Math.hypot,D2R=Math.PI/180,R2D=180/Math.PI;
  const MAR=-6,LIMITE=1000;
  const rumo=(x,z)=>{const b=Math.atan2(x,-z)*R2D;return b<0?b+360:b;};
  const MP=V8.relevo,sdf=MP.costa;
  /* 1 na praia de seixo do fundo da baía do sul; 0 no resto do litoral */
  const sulK=(x,z)=>z<2900?0:ss(2900,3250,z)*ss(-1500,-1000,x)*ss(2900,2400,x)*ss(5200,4700,z);
  const RMIN=2050;
  /* o fiorde de Hrafnvik (16l) é mar que entra na terra */const costa=(x,z)=>{const s=costaMapa(x,z),I=V8.ilha;if(!I||!I.fiorde)return s;const f=I.fiorde(x,z);return f<s?f:s;};
  const costaMapa=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return 1200;const d=sdf(x,z);if(d>1230)return 1200;if(d<-1750)return d;const k=sulK(x,z);
    /* o mapa dá a costa a cada 30 m; aqui só o dente miúdo da pedra */
    return Math.min(1200,d+(noise(x*.031,z*.031)-.5)*mix(24,9,k)+(noise(x*.11+5,z*.11)-.5)*mix(7,2,k));};
  /* rumo (de qualquer ponto) para a terra mais próxima: [x, z] de tamanho 1 */
  const paraTerra=(x,z)=>{const e=90,a=sdf(x+e,z)-sdf(x-e,z),b=sdf(x,z+e)-sdf(x,z-e),l=hyp(a,b)||1;return[a/l,b/l];};
  /* o ponto do litoral num rumo (o de fora, vindo do mar), a s metros da água */
  const ponto=(b,s0)=>{const a=b*D2R,X=Math.sin(a),Z=-Math.cos(a);let r=9000;while(r>RMIN&&costa(X*r,Z*r)<s0)r-=25;for(let e=25;e>.05;e/=2){if(costa(X*(r+e),Z*(r+e))<s0)continue;r+=e;}return[X*r,Z*r];};
  /* ---- ilhotas e agulhas de pedra: [rumo, distância da costa, raio, altura] ---- */
  const ILH=[];{const r=V8.rnd(9041);for(let t=0;t<9000&&ILH.length<44;t++){const x=-8300+r()*16600,z=-6100+r()*11200,s=sdf(x,z),q=r(),w=r();if(s>-55||s<-330)continue;if(ILH.some(o=>hyp(o.x-x,o.z-z)<420))continue;const R_=18+q*q*62;if(s>-R_-25)continue;ILH.push({x,z,r:R_,h:8+w*w*30});}}
  const ilhota=(x,z)=>{let m=-99;for(const q of ILH){const dx=x-q.x,dz=z-q.z;if(dx>220||dx<-220||dz>220||dz<-220)continue;const d=hyp(dx,dz)*(1+.35*(noise(x*.045+q.x,z*.045)-.5)),u=d/q.r;
      /* pedra a pique em cima, pé que chega raso: dá para subir por algum lado */
      const h=u<1?MAR+1.2+(q.h-1.2)*Math.pow(1-u,q.h>25?.6:.85)*(.7+.6*noise(x*.09+4,z*.09)):MAR+1.2-(d-q.r)*.32;if(h>m)m=h;}return m;};
  /* ---- a cordilheira do norte: crista atrás de Ferrugal e de Aurelia, de mar a mar ---- */
  const CID4=[V8.noroeste.F,V8.nordeste.F,V8.oeste.F,V8.sudeste.F],CID=[V8.noroeste.F,V8.nordeste.F];
  /* onde a neve e a rocha do norte mandam: o bioma do gelo no mapa */
  const cordK=(x,z)=>z>-1500?0:ss(.30,.78,MP.peso('gelo',x,z))*ss(-1500,-2000,z);
  /* ---- os caminhos: estradas entre cidades e trilhas até a orla. Traçado por menor esforço no próprio relevo, com os pontos de
     passagem do mapa aprovado (ferramentas/ilha/trilhas.js grava assets/ilha/trilhas.json) ---- */
  const TRI=ILHA_TRILHAS.map(({nome,larga,p})=>{const n=p.length;return{nome,larga,n,X:p.map(a=>a[0]),Z:p.map(a=>a[1]),H:p.map(a=>a[2])};});
  /* os trechos guardados por quadro de 200 m: longe de trilha a pergunta sai de graça */
  const TG=new Map();TRI.forEach(T=>{for(let i=0;i<T.n-1;i++)for(let b=Math.floor((Math.min(T.Z[i],T.Z[i+1])-90)/200);b<=Math.floor((Math.max(T.Z[i],T.Z[i+1])+90)/200);b++)for(let a=Math.floor((Math.min(T.X[i],T.X[i+1])-90)/200);a<=Math.floor((Math.max(T.X[i],T.X[i+1])+90)/200);a++){const k=(a+60)*200+b+60;TG.has(k)?TG.get(k).push(T,i):TG.set(k,[T,i]);}});
  const oT=[1e9,0,0];/* distância, altura do leito, peso de ponta */
  const trilha=(x,z)=>{oT[0]=1e9;const L=TG.get((Math.floor(x/200)+60)*200+Math.floor(z/200)+60);if(!L)return oT;for(let q=0;q<L.length;q+=2){const T=L[q],i=L[q+1],ax=T.X[i],az=T.Z[i],ux=T.X[i+1]-ax,uz=T.Z[i+1]-az,t=clamp(((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz),0,1),d=Math.max(0,hyp(ax+ux*t-x,az+uz*t-z)-T.larga*1.1);/* a estrada é mais larga que a trilha */
        if(d<oT[0]){oT[0]=d;oT[1]=mix(T.H[i],T.H[i+1],t);oT[2]=ss(0,2.2,i+t);}}return oT;};
  /* ---- o chão ---- */
  const _g0=groundH,NO_=V8.noroeste,NE_=V8.nordeste,W_=V8.oeste;
  /* emendas antigas entre as cunhas, que a névoa escondia e a ilha mostra: o corredor reto do norte,
     o degrau na linha z 150 a oeste, e o sudoeste espinhado, que vira brejo ondulado */
  const _g=(x,z)=>{const r=hyp(x,z);if(r<1060||x<-1700&&W_.noW(x,z))return _g0(x,z);
    if(z<-700&&x>-200&&x<560){const w=ss(1060,1230,r)*ss(-200,-60,x)*ss(560,400,x);if(w>0){const a=NO_.altura(x,z),b=NE_.altura(x,z);return mix(_g0(x,z),mix(a,b,ss(-40,380,x)),w);}}
    if(x<-560&&z>150&&z<1000+ -x){let h=_g0(x,z);const br=ss(-1560,-2100,x);if(br>0){const q=fbm(x*.0019+6,z*.0019+3,3),b=6+70*q*q+(fbm(x*.012,z*.012+4,3)-.5)*9+30*ss(.55,.8,fbm(x*.0036+9,z*.0036,3));h=mix(h,b,br);}
      const w=Math.max(ss(620,150,z)*ss(-560,-900,x),x<-1300?ss(700,350,W_.em(x,z)[0])*ss(-1300,-1650,x):0);if(w>0)h=mix(h,W_.altura(x,z),w);return h;}
    return _g0(x,z);};
  /* ---- as terras novas: das serras antigas até a costa, chão de andar ----
     tn = 0 nas cidades, nas estradas e no miolo antigo; 1 nas terras novas. A passagem é longa, para a serra descer em encosta e não em muro */
  const EST=[V8.sul,NO_,NE_,W_,V8.sudeste];
  const pesoN=(x,z,r0,r1)=>{const r2=x*x+z*z;for(const c of CID4){const a=x-c.x,b=z-c.z;if(a*a+b*b<184900)return 0;}/* dentro da cidade (430 m) a resposta sai de graça */let w=ss(r0,r1,Math.sqrt(r2)+(fbm(x*.0011+5,z*.0011+2,2)-.5)*300);if(w<=0)return 0;
    for(const c of CID4){const d=hyp(x-c.x,z-c.z);if(d<1100)w*=ss(430,1100,d);}if(w<=0)return 0;
    if(x>-1700&&x<1300&&z<4200&&z>1500)w*=ss(1.30,1.75,V8.sul.lago(x,z));if(w<=0)return 0;
    for(const R of EST){if(R.box){const b=R.box;if(x<b[0]+100||z<b[1]+100||x>b[2]-100||z>b[3]-100)continue;}else if(r2>1.3e7)continue;const o=R.em(x,z),n=R.novo?R.novo(o[1]):0;w*=ss(mix(150,38,n),mix(560,330,n),o[0]);if(w<=0)return 0;}return w;};
  /* tn é o que se vê (cor, mata, quem desenha); tnH é a altura: o relevo gravado já manda a 1,1 km da vila,
     menos na faixa de Salmoura, que não muda */
  const tn=(x,z)=>x*x+z*z<4.2e6?0:pesoN(x,z,2060,2900);
  const tnH=(x,z)=>{const k=z>0?ss(.8,.55,x/z)*ss(0,300,z):0;return pesoN(x,z,mix(1120,2060,k),mix(1480,2900,k));};
  /* o relevo do mapa, mais o que 30 m não mostram: aresta na serra, ondulação no plano, duna na areia */
  /* 31/12: o estrato em degrau era um dente de serra (fr-.5): a cada banco o chão caía 6 m num passo, e a malha virava parede lisa com foto esticada. Agora é escada contínua (fr sai da conta), com o mesmo degrau médio */
  const terra=(x,z,s)=>{const h=MP.alt(x,z),ar=MP.peso('areia',x,z),pl=Math.max(ar,MP.peso('cinza',x,z),MP.peso('brejo',x,z)),al=ss(45,260,h);
    let d=(fbm(x*.011+2,z*.011,3)-.5)*mix(8,3,pl)+(noise(x*.05,z*.05)-.5)*.9;
    if(al>0){const wx=x+(noise(x*.007,z*.007+4)-.5)*70,wz=z+(noise(x*.007+8,z*.007)-.5)*70,rv=1-Math.abs(fbm(wx*.0062+7,wz*.0062+3,5)*2-1),es=h/13+fbm(x*.008,z*.008+6,3)*2.4,fr=es-Math.floor(es);d+=al*((rv-.62)*105+(ss(.5,.85,fr)-fr)*6);}
    if(ar>.02){/* a duna: dorso manso do lado do vento (noroeste), queda curta do outro */const u=(x*.8+z*.6)*.0066+fbm(x*.0017,z*.0017+9,3)*6.2+noise(x*.006,z*.006)*.35,f=u-Math.floor(u),c=f<.72?ss(0,.72,f):ss(1,.72,f);d+=ar*ss(.2,.7,ar)*c*(3+17*ss(.30,.75,fbm(x*.0023+3,z*.0023,2)))*ss(140,420,s);}
    if(V8.rioCala)d*=V8.rioCala(x,z);return Math.max(MAR+1.5,MAR+h+d);};
  const chaoT=(x,z,s)=>{const w=tnH(x,z);if(w<=0)return _g(x,z);const n=terra(x,z,s);return w>=1?n:mix(_g(x,z),n,w);};
  const larg=k=>mix(27,78,k);
  const chao=(x,z)=>{const r=hyp(x,z);if(r<970)return _g(x,z);if(r<RMIN)return chaoT(x,z,1200);const s=costa(x,z);if(s>=1190)return comTrilha(x,z,chaoT(x,z,s));
    const k=sulK(x,z),W=larg(k);let h;
    if(s<=0){const u=-s,m=noise(x*.013+2,z*.013+8)-.5;h=MAR-mix(36,30,k)*(1-Math.exp(-u/mix(150,330,k)))+m*7*ss(40,260,u)+(noise(x*.11,z*.11)-.5)*.7*ss(3,20,u);const i=ilhota(x,z);return i>h?i:h;}
    /* a orla: rampa de seixo com a berma da maré, depois a terra */
    const or=MAR+mix(.088,.056,k)*Math.min(s,W)+.55*ss(W*.42,W*.62,s)+(noise(x*.21,z*.21)-.5)*.34*ss(1,9,s)+.02*Math.max(0,s-W);
    if(s<=W)return or;
    let t=chaoT(x,z,s);if(t<MAR+3.2&&s<560)t=mix(MAR+3.2,t,ss(330,560,s));/* nenhum buraco abaixo do mar encostado na praia */
    /* a terra desce para a costa; em cada trecho do litoral um tanto: ponta alta, enseada baixa */
    {const f=mix(mix(.22,1,ss(.36,.62,fbm(x*.0011+3,z*.0011+5,2))),.22,k);let pc=1;for(const c of CID4)pc*=ss(330,600,hyp(x-c.x,z-c.z));/* o entorno das cidades fica como era */t=MAR+(t-MAR)*mix(1,mix(f,1,ss(120,600,s)),pc);}
    /* atrás da praia do sul o morro é baixo; no resto, falésia em degraus */
    const B=mix(170,250,k),q=ss(W,W+B,s),fal=mix(Math.pow(q,.62+.5*noise(x*.012+6,z*.012)),q*q,k);
    h=mix(or,t,q>=1?1:fal);return comTrilha(x,z,h);};
  const comTrilha=(x,z,h)=>{const o=trilha(x,z);if(o[0]>86)return h;const D=o[0],y=o[1],k=ss(2060,2125,hyp(x,z))*ss(7,46,dVelha(x,z));/* na junção manda a estrada que já estava lá */if(k<=0)return h;
    /* leito plano; depois a encosta: corte mais a pique que aterro, para a obra não abrir uma cratera na serra */
    const L=y+(noise(x*.2,z*.2)-.5)*.12,e=Math.max(0,D-3.2),t=h>L?Math.min(h,L+e*.75+e*e*.018):Math.max(h,L-e*.55-e*e*.010);return mix(h,mix(t,h,ss(60,86,D)),k);};
  const dVelha=(x,z)=>{let m=V8.sul.em(x,z)[0];for(const R of[NO_,NE_,W_,V8.sudeste]){const b=R.box;if(b&&(x<b[0]||z<b[1]||x>b[2]||z>b[3]))continue;m=Math.min(m,R.em(x,z)[0]);}return m;};
  groundH=chao;
  /* ---- água funda, rasa, e o corpo que boia ---- */
  const noMar=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return false;return costa(x,z)<14;};
  /* o lago grande de Salmoura: quanto há de água em cima do fundo */
  const noLago=(x,z)=>x>-1700&&x<1100&&z>2100&&z<3150&&V8.sul.lago(x,z)<1.12?V8.sul.LAGO.y-groundH(x,z):-1;
  const fundura=(x,z)=>noMar(x,z)?MAR-groundH(x,z):-1;
  const _ta=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&x*x+z*z>RMIN*RMIN){const s=costa(x,z);if(s<14){const f=MAR-groundH(x,z);
        if(f>1.35)return{name:'mar aberto',speed:1,stam:1,noise:.6,water:true,deep:false,lagoa:true,mar:true,wet:1};
        if(f>.12)return{name:'arrebentação',speed:mix(.9,.6,ss(.1,1.2,f)),stam:1.2,noise:1.1,wet:1,vadeia:true,mar:true};}
      {const f=noLago(x,z);if(f>1.35)return{name:'lago de Salmoura',speed:1,stam:1,noise:.6,water:true,deep:false,lagoa:true,mar:true,wet:1};if(f>.12)return{name:'beira do lago',speed:mix(.9,.6,ss(.1,1.2,f)),stam:1.2,noise:1.1,wet:1,vadeia:true};}
      if(trilha(x,z)[0]<1.6)return{name:'caminho batido',speed:1.03,stam:.95,noise:1};
      if(s<larg(sulK(x,z))+8)return{name:'seixo da orla',speed:.93,stam:1.08,noise:1.3};}
    return _ta(zn,x,z);};
  const _ph=pisoH;pisoH=function(x,z){if(noMar(x,z)){const g=groundH(x,z);return g<MAR-1.62?MAR-1.62:g;}const f=noLago(x,z);return f>1.62?groundH(x,z)+f-1.62:_ph(x,z);};
  /* ---- o que segura o passo na borda da ilha: pedra, encosta e, no mar, só a distância ---- */
  const LS=()=>[V8.solidosLonge,V8.solidosU,V8.solidosNO,V8.solidosNE,V8.solidosW,V8.solidosOrla];
  const solto=(x,z)=>{if(V8.ilha.trilha(x,z)[0]<60)return true;if(x*x+z*z<RMIN*RMIN)return false;const s=costa(x,z);if(s<520||tn(x,z)>.25)return true;
    /* entre a cidade e a costa valia "o fim do mundo"; agora só a encosta segura */
    for(const c of[V8.noroeste.F,V8.nordeste.F,V8.oeste.F,V8.sudeste.F])if(hyp(x-c.x,z-c.z)<330)return false;return z<2190||x>1500||x<-1700;};
  const _col=collide;collide=function(pos,r,zone='vila'){
    if(zone!=='vila')return _col(pos,r,zone);
    if(!solto(pos.x,pos.z)){_col(pos,r,zone);
      /* no miolo da ilha só o sul e o sudeste olhavam o mato, a ruína e a obra do campo: no resto se atravessava tudo */
      for(const L of V8.solidosLonge.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z,m=o.r+r;if(dx>m||dx<-m||dz>m||dz<-m)continue;const d=hyp(dx,dz);if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
      return;}
    for(const M of LS())if(M)for(const L of M.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z,m=o.r+r;if(dx>m||dx<-m||dz>m||dz<-m)continue;const d=hyp(dx,dz);if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    /* perto de trilha o chão é da ilha, mas a parede é da cidade: sem isto se atravessava a igreja e a torre de Derradeira */
    let piso_=false;for(const c of['derradeira','aurelia','ukhumar','ferrugal']){if(V8[c+'Bate'])V8[c+'Bate'](pos,r);if(V8[c+'Plano']&&V8[c+'Plano'](pos.x,pos.z))piso_=true;}
    if(!piso_&&V8.ilha.trilha(pos.x,pos.z)[0]>5&&fundura(pos.x,pos.z)<1.2){const e=1.2,gx=(groundH(pos.x+e,pos.z)-groundH(pos.x-e,pos.z))/(2*e),gz=(groundH(pos.x,pos.z+e)-groundH(pos.x,pos.z-e))/(2*e),l=hyp(gx,gz);
      if(l>.95){const k=Math.min(.5,(l-.95)*.45);pos.x-=gx/l*k;pos.z-=gz/l*k;}}
    const s=costa(pos.x,pos.z);if(s<-LIMITE-30){const v=paraTerra(pos.x,pos.z),k=-LIMITE-30-s;pos.x+=v[0]*k;pos.z+=v[1]*k;}};
  /* ---- o aperto da névoa: na orla é o da estrada; no mar cresce devagar com a distância ---- */
  const _dv=V8.distVila;V8.distVila=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return _dv(x,z);const s=costa(x,z);if(s<=0)return mix(100,136,ss(0,-900,s));const w=Math.max(ss(420,140,s),ss(0,.5,tn(x,z)));return w<=0?_dv(x,z):mix(_dv(x,z),100,w);};
  /* quem desenha o longe: perto do mar e na cordilheira é 84f; no resto, cada estrada */
  const longeMeu=(x,z,m=0)=>{if(x*x+z*z<RMIN*RMIN)return false;const s=costa(x,z);return s<380+m||tn(x,z)>.02||cordK(x,z)>0;};
  V8.ilha={longeMeu,MAR,LIMITE,noLago,costa,ponto,paraTerra,tn,rumo,sulK,larg,cordK,trilha,noMar,fundura,ILH,antes:_g0,TRI,
    /* o fim do mar: 0 até 700 m da costa, 1 a 1 km */
    fimK:(x,z)=>ss(-720,-LIMITE,costa(x,z)),
    /* quanto do ar é de mar: 1 na água e na orla, 0 a 420 m terra adentro */
    marK:(x,z)=>ss(420,60,costa(x,z)),
    /* quanto o céu está aberto: na orla e nas terras novas a névoa profunda não manda */
    abertoK:(x,z)=>Math.max(ss(420,60,costa(x,z)),ss(.05,.6,tn(x,z))),
    /* o vento do mar varre a bruma fina; névoa, neve e tempestade continuam fechando o ar. 0 a 1 */
    limpo:(x,z)=>{const a=V8.ilha.abertoK(x,z),w=weather.cur;return a<=0?0:a*(1-ss(.0085,.013,(w.fog||0)*(1-.6*(w.clear||0))))*(1-V8.ilha.fimK(x,z));},
    /* os bosques das terras novas: manchas com clareira; na terra seca do sudeste, ralos. 0 a 1 */
    bosque:(x,z)=>{const w=tn(x,z);if(w<.15)return 0;return ss(.15,.6,w)*ss(.47,.59,fbm(x*.0016+20,z*.0016+4,3)+.13*Math.min(1,MP.peso('pinho',x,z)+MP.peso('mata',x,z))-.09*MP.peso('capim',x,z)-.06*MP.peso('brejo',x,z))*ss(.30,.52,fbm(x*.011+7,z*.011+1,2)+.06)*ss(45,150,costa(x,z))*(1-ss(.15,.6,MP.peso('cinza',x,z)+MP.peso('areia',x,z)))*(1-.75*MP.peso('gelo',x,z))*(1-ss(.25,.7,MP.peso('seco',x,z)*ss(800,1180,Math.hypot(x-5930,z+230))));},/* no deserto rochoso não há mata; em volta de Anathelion, sim */
    /* quanto a terra é seca: areia, capim seco e cinza */
    secoK:(x,z)=>Math.min(1,MP.peso('areia',x,z)+.65*MP.peso('seco',x,z)+.45*MP.peso('cinza',x,z)),
    /* a pele do chão na orla: sem capim nem lama, o seixo vem no shader do chão (aMix.z de 1 a 2) */
    pele:(R,x,z)=>{if(x*x+z*z>1e6){const d=trilha(x,z)[0];if(d<7){const k=ss(4.4,1.7,d+(noise(x*.6,z*.6)-.5)*1.6);R.t=Math.max(R.t,k*.95);R.g*=1-k;}}const s=costa(x,z);if(s>420)return R;const W=larg(sulK(x,z)),k=ss(W+16,W-3,s+(noise(x*.09,z*.09)-.5)*14);R.g*=1-k;R.t=mix(R.t,.25,k);return R;},
    cinza:(x,z)=>{const s=costa(x,z);if(s>420)return 0;const W=larg(sulK(x,z));const p=ss(W+20,W-6,s);return p*2;},
    livre:(x,z)=>{if(x*x+z*z<RMIN*RMIN)return trilha(x,z)[0]>5.5;const s=costa(x,z);return s>larg(sulK(x,z))+5&&trilha(x,z)[0]>5.5;}};
}
