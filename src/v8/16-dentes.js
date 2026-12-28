/* ---------- V8.29 — OS DENTES BRANCOS ----------
   O horizonte deixa de ser um ruído só dando a volta. Cada pico tem nome, lugar e forma:
   o ombro largo do Covil, o espigão do Dente do Ferreiro, a sela do Colo da Forja, a Viúva
   com parede de um lado e aresta do outro, o Circo do Sino em concha, os Sete Irmãos em
   torre, a Serra da Cinza baixa e gasta. A crista é desenhada; o ruído só desgasta por cima.
   Vale para o anel do horizonte (20-territorio.js). O sul, com a garganta e a estrada, fica
   como estava. Rumo em graus a partir do norte (−z), no sentido do relógio. */
{
  const {ss,clamp,mix,fbm}=V8,hyp=Math.hypot,R2D=180/Math.PI,D2R=Math.PI/180;
  const dif=(a,b)=>{let d=a-b;while(d>180)d-=360;while(d<-180)d+=360;return d;};
  /* ruído que dá a volta sem emenda: k ondulações por grau */
  const roda=(b,k,s,o=4)=>{const R=k*360/(2*Math.PI);return fbm(Math.cos(b*D2R)*R+s,Math.sin(b*D2R)*R+s*1.7,o);};
  /* [nome, rumo, raio da crista, altura, meia-largura esq. e dir. (graus), forma esq. e dir. (<1 parede, >1 aresta), aspereza] */
  /* meia-largura em graus: a 880 m, 10° são 150 m de flanco; montanha de verdade nunca é agulha */
  const PICOS=[
    ['covil',307,440,250,26,18,.62,.62,.18],
    ['ferreiro',327,800,360,6,13,.8,1.9,.55],
    ['dente1',337,840,270,7,7,1.2,1.2,.5],['dente2',346,850,290,6,8,1.25,1.25,.5],
    ['viuva',4,880,470,7,24,.55,1.6,.32],
    ['circoO',13,905,330,9,9,1.1,1.1,.4],['circoL',33,885,312,9,10,1.1,1.1,.4],
    ['irmaos',53,840,270,15,17,.9,.9,.3],
    ['cinza1',98,700,175,24,22,.65,.65,.12],['cinza2',130,640,160,20,24,.65,.65,.12],
    ['oeste1',236,600,160,20,18,.75,.75,.2],['oeste2',266,640,180,18,20,.75,.75,.2],['oeste3',292,560,150,12,14,.8,.8,.2]];
  /* torres que se somam ao maciço: os Sete Irmãos */
  /* [rumo, altura acima do maciço, meia-largura, forma]: espaçamento e porte desiguais, cada irmão é um */
  const TORRES=[[41,40,1.7,1.6],[44.6,30,2.6,1.2],[49.4,52,1.9,1.9],[53,64,2.8,1.5],[58.2,44,1.6,2.2],[62.3,34,2.4,1.3],[66.8,26,1.8,1.7]];
  /* altura e raio da crista entre os picos, por rumo */
  const BASE=[[0,225],[30,215],[60,205],[80,130],[150,105],[210,105],[240,115],[300,125],[312,105],[317,82],[322,150],[345,230],[360,225]];
  const RAIO=[[0,880],[30,880],[60,830],[90,700],[150,650],[210,650],[270,620],[300,520],[308,450],[318,640],[326,800],[360,880]];
  const tab=(T,b)=>{b=((b%360)+360)%360;for(let i=1;i<T.length;i++)if(b<=T[i][0]){const[a0,v0]=T[i-1],[a1,v1]=T[i],t=(b-a0)/(a1-a0),s=t*t*(3-2*t);return mix(v0,v1,s);}return T[T.length-1][1];};
  const crista=b=>{let h=tab(BASE,b),r=tab(RAIO,b),dom=null,dv=0,asp=.2,covil=0;
    r+=90*Math.max(0,1-Math.abs(dif(b,22))/9);/* o circo se abre para trás */
    for(const p of PICOS){const d=dif(b,p[1]),w=d<0?p[4]:p[5],e=d<0?p[6]:p[7],u=1-Math.abs(d)/w;if(u<=0)continue;const v=p[3]*Math.pow(u,e);
      if(p[0]==='covil')covil=Math.max(covil,u);if(v>h){const k=clamp((v-h)/(p[3]*.25),0,1);r=mix(r,p[2],k);asp=mix(asp,p[8],k);h=v;dom=p[0];dv=u;}}
    for(const t of TORRES){const u=1-Math.abs(dif(b,t[0]))/t[2];if(u>0)h+=t[1]*Math.pow(u,t[3]);}
    /* aspereza: a crista quebra em dentes onde a pedra é dura, e quase nada onde é gasta */
    const j=1-Math.abs(roda(b,.55,3.1,4)*2-1),j2=roda(b,2.4,8.3,3)-.5;h+=h*asp*(.10*(j-.5)+.05*j2);
    return{h,r,dom,asp,covil};};
  V8.picos=PICOS;V8.crista=crista;
  /* altura no anel: x,z do mundo; devolve altura, máscara de neve e nervura para o tom */
  V8.dentes=(x,z)=>{const r=hyp(x,z),b=Math.atan2(x,-z)*R2D,C=crista(b),di=C.r-r;let h,rib;
    if(di>0){const Win=clamp(C.r*.62,200,520),s=clamp(1-di/Win,0,1);let f=Math.pow(s,1.5);
      /* nervuras descem da crista para o vale; entre elas, ravinas */
      rib=1-Math.abs(roda(b+di*.012,.32,11.7,3)*2-1);f*=mix(1,.62+.5*rib,ss(.05,.7,1-s));h=C.h*f;}
    else{rib=.5;const fr=1-.28*ss(0,260,-di),tras=(tab(BASE,b+11)*.95+70*(roda(b,.2,5.5,3)-.3))*ss(20,220,-di);h=Math.max(C.h*fr,tras);}
    const er=(1-Math.abs(fbm(x*.011+3,z*.011+9,4)*2-1))-.5;h+=er*.10*C.h*clamp(h/Math.max(1,C.h),0,1);
    return{h:Math.max(0,h),neve:1-.9*C.covil,rid:rib,dom:C.dom};};
}
/* ---------- as paredes do vale da estrada ----------
   Ao sul o chão é de verdade (15-longe.js), então a forma entra na altura do chão, não só
   na malha de longe: quem anda até lá pisa no mesmo morro que viu de Salmoura. Cada maciço
   é um pico com encosta íngreme virada para a estrada e lado manso para fora; juntos fazem
   a crista. O ruído antigo sobra baixo, só como pé de morro. */
{
  const {ss,clamp,fbm}=V8,hyp=Math.hypot;
  /* [x, z, altura, raio do lado manso, raio do lado íngreme, rumo da parede (rad, 0 = +x), forma] */
  const W=0,E=Math.PI,SE=-Math.PI*.25,SO=-Math.PI*.75;
  /* nomes aprovados (21/12): o chifre a noroeste de Salmoura é o Espeto do Sal (−830, 1470);
     o mais alto do leste é o Ombro do Rio Frio (820, 1480) */
  const M=V8.macicosSul=[
    [-1000,820,566,627,280,W,1.25],[-1190,1070,435,515,336,W,1.3],[-830,1470,486,314,190,W,1.6],[-1260,1620,384,582,403,W,1.2],[-1060,1960,312,493,291,SE,1.2],
    [560,600,268,717,526,E,1.0],[740,1010,312,650,470,E,1.05],[820,1480,508,448,269,E,1.35],[1000,1720,435,493,358,E,1.3],[610,2060,319,448,291,SO,1.2]];
  V8.macicos=(x,z)=>{let s=0,mx=0;for(const m of M){const dx=x-m[0],dz=z-m[1],d=hyp(dx,dz);if(d>m[3])continue;
      /* de que lado estou: o lado da parede tem raio curto, o outro raio longo */
      const c=d>1e-3?(dx*Math.cos(m[5])+dz*Math.sin(m[5]))/d:0,R=m[4]+(m[3]-m[4])*(1-c)*.5,u=1-d/R;if(u<=0)continue;
      let h=m[2]*Math.pow(u,m[6]);
      /* o Espeto do Sal era um cone liso de longe: da metade para cima ganha arestas, canaletas e um topo partido. O pé não muda */
      if(m[6]>1.5){const k=ss(.26,.55,u),w=(fbm(x*.006+2,z*.006+8,2)-.5)*50,a1=1-Math.abs(fbm((x+w)*.0125+4,(z-w)*.0125+1,3)*2-1),a2=1-Math.abs(fbm((x-w)*.034+9,(z+w)*.034+5,2)*2-1);h-=k*((1-a1)*230+(1-a2)*46+ss(.82,1,u)*46);h=Math.max(h,m[2]*Math.pow(u,m[6])*.5);}
      s+=Math.exp(h/30);mx=Math.max(mx,h);}
    if(mx<=0)return 0;let h=30*Math.log(s);
    /* nervuras e ravinas descendo, mais fundas no alto */
    const rv=1-Math.abs(fbm(x*.0065+7,z*.0065+3,4)*2-1);h*=.82+.30*rv*ss(.15,.7,mx/560);
    return Math.max(0,h);};
}
/* ---------- o vale do Rio Frio (vale de referência, fase 3) ----------
   Da borda norte da vila, que fica num terraço acima dele, sobe um vale glacial em U, no rumo 8°, até o pé da Viúva.
   Fundo de pasto largo e quase plano, o Rio Frio em curvas, paredes que sobem com mata
   e acabam em rocha; no fim, o degrau do Circo do Sino com a cachoeira. */
{
  const {ss,clamp,mix,fbm}=V8;
  const DX=Math.sin(8*Math.PI/180),DZ=-Math.cos(8*Math.PI/180);
  const rioLat=t=>24*Math.sin(t*.0105+.6)+9*Math.sin(t*.029+2.1);
  const larg=t=>58+(t-196)*.11,piso=t=>-22*ss(196,250,t)+(t-196)*.055+125*ss(650,790,t);/* a vila fica num terraço, uns 25 m acima do fundo */
  const altP=t=>mix(85,225,ss(250,640,t));
  V8.vale={DX,DZ,rioLat,larg,piso,
    /* x,z do mundo -> posição no vale */
    em:(x,z)=>{const t=x*DX+z*DZ,l=x*(-DZ)+z*DX;return[t,l];},
    ponto:(t,l)=>[t*DX-l*DZ,t*DZ+l*DX]};
  const _d=V8.dentes;
  V8.dentes=(x,z)=>{const D=_d(x,z),t=x*DX+z*DZ,l=x*(-DZ)+z*DX,fw=larg(t),la=Math.abs(l-rioLat(t)*.35),hf=piso(t);
    const k=ss(fw+430,fw+300,la)*ss(150,215,t)*(1-ss(790,870,t));D.verde=0;D.mata=0;if(k<=0)return D;
    /* parede: sobe em U, com nervura e ravina */
    const u=ss(fw-6,fw+380,la),rv=1-Math.abs(fbm(t*.016+5,la*.01+(l>0?3:9),3)*2-1),hw=hf+altP(t)*Math.pow(u,1.35)*(.82+.32*rv);
    const hv=mix(hf+.04*la,Math.max(D.h,hw),ss(fw-12,fw+40,la));D.h=mix(D.h,hv,k);
    /* cor: pasto no fundo, mata nas paredes até ~150 m acima do fundo, depois rocha */
    const acima=D.h-hf;D.verde=k*ss(fw+30,fw-10,la);D.mata=k*ss(fw-5,fw+60,la)*ss(175,110,acima+30*(fbm(x*.02,z*.02,3)-.5));
    /* o degrau do Circo do Sino é rocha nua, molhada pela cachoeira */
    const deg=ss(655,700,t);D.verde*=1-deg;D.mata*=1-deg;
    D.neve*=1-k*ss(140,60,acima);return D;};
}
/* ---------- o que mora no vale: Rio Frio, cachoeira, ponte, aldeia, campos ----------
   Tudo isso só é visto de longe (a vila não deixa sair para o norte), então vai na mesma
   malha e no mesmo material da serra: mesma névoa aérea, nenhum custo de sombra. */
{
  const {ss,mix,fbm,hash2}=V8,VL=V8.vale;
  /* a altura que o anel da serra desenha num ponto (mesma conta de 20-territorio.js) */
  const alt=(x,z)=>{const r=Math.hypot(x,z),q=Math.pow(Math.max(0,Math.min(1,(r-196)/854)),1/1.35);return V8.dentes(x,z).h+6*(1-q);};
  V8.valeAlt=alt;
  /* campos: parcelas com tons de pasto e de feno, divididas por sebe */
  const _d=V8.dentes;
  V8.dentes=(x,z)=>{const D=_d(x,z);if(D.verde>0){const [t,l]=VL.em(x,z),a=Math.floor(t/36),b=Math.floor((l+500)/28),hs=hash2?hash2(a,b):((Math.sin(a*12.9+b*78.2)*43758.5)%1+1)%1;
      const se=Math.min(Math.abs(t/36-a-.5),Math.abs((l+500)/28-b-.5));D.campo=hs*ss(.40,.47,se)*ss(260,330,t)*(1-ss(560,620,t));D.sebe=ss(.44,.5,se)*ss(260,330,t)*(1-ss(560,620,t));}return D;};
  V8.valeMalhas=(altF=alt)=>{const g=new V8Geo(),C=(r,gg,b)=>[r,gg,b],alt=altF;
    const vtx=(x,y,z,nx,ny,nz,c,u=0,v=0)=>g.v(x,y,z,nx,ny,nz,u,v,c);
    const fita=(pts,larg,cor,dy=0)=>{let p0=-1;for(let i=0;i<pts.length;i++){const[x,y,z]=pts[i],[x2,,z2]=pts[Math.min(pts.length-1,i+1)],[x1,,z1]=pts[Math.max(0,i-1)];let dx=x2-x1,dz=z2-z1;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;const w=typeof larg==='function'?larg(i/(pts.length-1)):larg;
        const a=vtx(x-dz*w,y+dy,z+dx*w,0,1,0,cor(i/(pts.length-1),0)),b=vtx(x+dz*w,y+dy,z-dx*w,0,1,0,cor(i/(pts.length-1),1));if(p0>=0)g.q(p0,p0+1,b,a);p0=a;}};
    /* rio, cachoeira e chão do vale moram em 21-vale.js, numa malha própria */
    /* caixa com telhado de duas águas: casa, celeiro, capela */
    const casa=(t,l,w,d,hp,ht,ry,cp,ct)=>{const[x,z]=VL.ponto(t,l),cs=Math.cos(ry),sn=Math.sin(ry),P=(a,b,y)=>[x+a*cs-b*sn,y,z+a*sn+b*cs],ym=alt(x,z)-1;/* em ladeira a parede desce até o canto mais baixo: casa não fica no ar */let y0=ym;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=P(a*w/2,b*d/2,0);y0=Math.min(y0,alt(q[0],q[2])-.8);}y0=Math.max(y0,ym-9);hp+=ym-y0;
      /* uv em metros: na parede, o comprimento e a altura; no telhado, 1000 a mais. O desenho de pedra, janela e lousa sai dali */
      const face=(p,n,c,tel=0)=>{const b=g.count,h=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]),k=Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1],p[2][2]-p[1][2]),U=tel?[[1000,0],[1000,h],[1000+k,h],[1000+k,0]]:[[0,0],[h,0],[h,k],[0,k]];p.forEach((q,i)=>vtx(q[0],q[1],q[2],n[0],n[1],n[2],c,U[i][0],U[i][1]));g.q(b,b+1,b+2,b+3);};
      const N=(a,b,y=0)=>[a*cs-b*sn,y,a*sn+b*cs],hw=w/2,hd=d/2,yt=y0+hp,yc=yt+ht;
      face([P(-hw,hd,y0),P(hw,hd,y0),P(hw,hd,yt),P(-hw,hd,yt)],N(0,1),cp);face([P(hw,-hd,y0),P(-hw,-hd,y0),P(-hw,-hd,yt),P(hw,-hd,yt)],N(0,-1),cp);
      face([P(hw,hd,y0),P(hw,-hd,y0),P(hw,-hd,yt),P(hw,hd,yt)],N(1,0),cp);face([P(-hw,-hd,y0),P(-hw,hd,y0),P(-hw,hd,yt),P(-hw,-hd,yt)],N(-1,0),cp);
      /* empenas e as duas águas do telhado, com beiral */
      {const b=g.count;[P(-hw,hd,yt),P(hw,hd,yt),P(0,hd,yc)].forEach((q,i)=>vtx(q[0],q[1],q[2],...N(0,1),cp,500+[0,w,hw][i],[0,0,ht][i]));g.i.push(b,b+1,b+2);}
      {const b=g.count;[P(hw,-hd,yt),P(-hw,-hd,yt),P(0,-hd,yc)].forEach((q,i)=>vtx(q[0],q[1],q[2],...N(0,-1),cp,500+[0,w,hw][i],[0,0,ht][i]));g.i.push(b,b+1,b+2);}
      const e=.8,k=ht/(hw+e);face([P(0,hd+e,yc),P(-hw-e,hd+e,yt-e*k),P(-hw-e,-hd-e,yt-e*k),P(0,-hd-e,yc)],N(-k,0,1),ct,1);
      face([P(0,-hd-e,yc),P(hw+e,-hd-e,yt-e*k),P(hw+e,hd+e,yt-e*k),P(0,hd+e,yc)],N(k,0,1),ct,1);
      /* chaminé de pedra: quebra a caixa e dá escala de longe */
      if(ht>3&&w>4.5){const cx=hw*.25,cz=-hd*.55,r=.55,a=yc-1.6,b=yc+1.5;for(const[x0,z0,x1,z1,nx,nz]of[[-r,r,r,r,0,1],[r,-r,-r,-r,0,-1],[r,r,r,-r,1,0],[-r,-r,-r,r,-1,0]]){const f0=g.count;[[x0,z0,a],[x1,z1,a],[x1,z1,b],[x0,z0,b]].forEach((q,i)=>vtx(...P(cx+q[0],cz+q[1],q[2]),...N(nx,nz),cp,500+[0,1.1,1.1,0][i],q[2]-a));g.q(f0,f0+1,f0+2,f0+3);}}};
    /* a aldeia na curva do rio: casas de pedra e madeira escura, telhado de lousa */
    const AL=[[452,30,8,11,4,4.6,.2],[462,44,7,9,3.6,4,.35],[474,28,9,12,4.2,5,.1],[486,40,7,8,3.4,3.8,.5],[444,52,10,14,4.6,5.4,.25],[498,24,6,8,3.2,3.6,.0],[470,62,12,16,5,5.2,.3],[506,50,7,9,3.6,4.2,.4]];
    for(const[t,l,w,d,hp,ht,ry]of AL){const s=.85+.3*fbm(t*.3,l*.3,2);casa(t,VL.rioLat(t)*.8+l,w,d,hp,ht,ry,C(.17*s,.15*s,.13*s),C(.075,.08,.09));}
    /* capela com torre */
    casa(480,VL.rioLat(480)*.8+50,7,13,5,4.6,.28,C(.22,.21,.19),C(.07,.075,.085));casa(480+7.5,VL.rioLat(487.5)*.8+50,3.6,3.6,15,5.5,.28,C(.22,.21,.19),C(.07,.075,.085));
    /* celeiros e a cabana do pastor no pasto alto, na parede oeste */
    casa(380,-118,9,13,4,4.5,.6,C(.14,.11,.09),C(.09,.085,.08));casa(560,98,8,11,3.6,4,-.3,C(.14,.11,.09),C(.09,.085,.08));casa(600,-190,6,8,2.8,3.4,.9,C(.15,.13,.11),C(.08,.08,.085));
    /* ruína de torre antiga na encosta leste */
    casa(410,205,7,7,16,.4,.15,C(.20,.19,.18),C(.20,.19,.18));
    /* a ponte de pedra onde a trilha cruza o rio */
    {const t=338,l=VL.rioLat(t)*.8,[x,z]=VL.ponto(t,l),y=alt(x,z)+.4;casa(t,l,4.2,18,2.2,.3,Math.atan2(VL.DZ,VL.DX),C(.24,.23,.21),C(.24,.23,.21));}
    const M=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});M.customProgramCacheKey=()=>'v8aldeiaVale';M.userData.v8a=true;
    /* antes usava o material da serra, que de longe virava caixa cinza (Felipe, 27/12) */
    M.onBeforeCompile=sh=>{sh.uniforms.uHor=V8.aerial.hor;sh.uniforms.uAk=V8.aerial.k;sh.uniforms.tR={value:V8.TX.rockD};
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aDel;varying vec2 vM;varying float vDs;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.y+=aDel*smoothstep(230.0,390.0,distance(position.xz,cameraPosition.xz));').replace('#include <project_vertex>','#include <project_vertex>\nvM=uv;vDs=length(mvPosition.xyz);vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);/* a face pode estar virada; a normal escrita é a que vale */').replace('#include <common>',`#include <common>
       varying vec2 vM;varying float vDs;varying vec3 vWp;uniform vec3 uHor;uniform float uAk;uniform sampler2D tR;float aH(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}`)
       .replace('#include <color_fragment>',`#include <color_fragment>
       {float fw=max(fwidth(vM.x),fwidth(vM.y)),lj=smoothstep(.10,.45,fw);
        if(vM.x>900.){/* lousa em fiadas, umas claras, outras com musgo, e a cumeeira mais escura */vec2 q=vec2(vM.x-1000.,vM.y);float f=floor(q.y/.42),h=aH(vec2(floor(q.x/.6+mod(f,2.)*.5),f)),mu=aH(floor(vWp.xz/2.3));
         diffuseColor.rgb*=mix(.62+.80*h,1.,lj)*mix(vec3(1.),vec3(1.10,1.22,.74),step(.62,mu)*.8);diffuseColor.rgb*=mix(1.,.55,(1.-smoothstep(.03,.10,abs(fract(q.y/.42)-.02)))*(1.-lj));}
        else{float em=step(400.,vM.x);vec2 q=vec2(vM.x-500.*em,vM.y);vec3 t=texture2D(tR,q/2.6).rgb;diffuseColor.rgb*=mix(vec3(1.),t/.085,.55*(1.-lj*.5));diffuseColor.rgb*=mix(.50,1.12,smoothstep(0.,1.6,q.y+em*3.));
         if(em<.5){/* uma janela a cada três metros, e uma porta de vez em quando */float c=floor(q.x/3.1),x=abs(fract(q.x/3.1)-.5)*3.1,po=step(.72,aH(vec2(c,floor(vWp.y/9.))));float bu=mix((1.-smoothstep(.36,.36+fw+.02,x))*(1.-smoothstep(.50,.50+fw+.02,abs(q.y-2.7))),(1.-smoothstep(.55,.55+fw+.02,x))*(1.-smoothstep(3.0,3.0+fw+.02,q.y)),po);diffuseColor.rgb*=1.-.86*bu;}
         else diffuseColor.rgb*=vec3(.62,.54,.46);}
        diffuseColor.rgb*=1.45;}`)
       .replace('#include <fog_fragment>',`float af=1.-exp(-max(vDs-150.,0.)*uAk*.35);af*=mix(1.,.80,smoothstep(40.,220.,vWp.y));gl_FragColor.rgb=mix(gl_FragColor.rgb,uHor,af);`);};
    const m=new THREE.Mesh(g.build(false),M);m.frustumCulled=false;m.userData.keep=true;m.userData.tag='vale';m.userData.sobeLonge=1;return m;};
}
