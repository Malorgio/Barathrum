/* ---------- A FORJA ----------
   Armaduras em camadas. A parte mole (gambeson, malha, couro, lã) é a mesma roupa modelada
   dos moradores, com outra matéria; a dura é chapa batida sobre ela: 40-corpo.js mede a roupa
   já vestida, altura por altura, e as chapas daqui abraçam essa medida. Tudo o que é chapa
   vira uma malha só por pessoa, presa aos mesmos ossos. Em centímetros, frente em +z. */
{
const PI=Math.PI,TAU=PI*2,cos=Math.cos,sin=Math.sin,{clamp,mix}=V8,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const{m,G,L,C,S,O,X,B,U,W,F,rep,mt,assa}=V8.banca;
/* na chapa a superfície é grande: a mancha que faz bem a uma lâmina vira camuflagem; aqui ela é contida */
const A={};for(const k in V8.banca.A){const a=V8.banca.A[k],q=k==='velho'||k==='corda'?1:.34;A[k]={...a,c2:a.c.clone().lerp(a.c2,q),c3:a.c.clone().lerp(a.c3,q)};}
const topo=V8.topoChapa=(t,yS)=>{const x=Math.abs(sin(t)),fr=cos(t)>0;return(x<.34?(fr?-1.5:3):x<.62?(fr?-1.5:3)+ss(.34,.5,x)*(fr?2.5:0)-ss(.5,.62,x)*5:-(fr?4:2)-ss(.62,.92,x)*(fr?11:12.5))*.01+yS;};
const vc=a=>({...a,vertexColors:true}),pw=Math.pow;
const CORDA=mt('madeira',0x7a6646,0x5c4b32,0x33291b,{r:.95,b:1}),LINHO=mt('pano',0x8f8468,0x6f6449,0x4a4230,{r:1,b:.3}),VINHO=mt('pano',0x5a1c1a,0x3c1412,0x1e0d0c,{r:1,b:.25}),NEGRO=mt('pano',0x26272a,0x18191b,0x34312c,{r:1,b:.25}),ANIL=mt('pano',0x2c3e58,0x1e2c40,0x121a26,{r:1,b:.25});
const pesa=(o,w)=>{const g=G([o]);g.userData.w=w;return g;};

V8.batechapa=function(def,M,sp){
 const b=M.B,c=v=>v*100,per=f=>y=>{const e=f(y/100);return{x:c(e.x),rx:c(e.rx),rz:c(e.rz),z:c(e.z)};},T=per(M.T),Br=M.br.map(per),Pn=M.pn.map(per);
 const yH=c(M.yH),yW=c(M.yW),yT=c(M.yT),yS=c(M.yS),yN=c(M.yN),yL=c(M.yL),yK=c(M.yK),yA=c(M.yA),yE=c(M.yE),yWr=c(M.yWr),ax=c(M.ax),lx=c(M.lx),hx=c(M.hc[0]),hy=c(M.hc[1]),hz=c(M.hc[2]),RX=c(M.RX)+1.1,RY=c(M.RY)+.8,RZ=c(M.RZ)+1.1,oy=c(M.olhoY),ox=c(M.olhoX);
 const LA=[-1,1],par=f=>LA.map(f),wB=(...e)=>()=>e,tor=wB([b.torso,1]),cab=wB([b.head,1]),saia=(x,y)=>{if(y>=M.yH+.02)return M.wT(x,y);const h=ss(M.yH+.02,M.yH-.20,y)*.97,l=ss(-.09,.09,x);return[[b.hips,1-h],[b.legR,h*l],[b.legL,h*(1-l)]];},bra=s=>[s<0?b.armL:b.armR,s<0?b.elbowL:b.elbowR,s<0?b.wristL:b.wristR],per_=s=>[s<0?b.legL:b.legR,s<0?b.kneeL:b.kneeR,s<0?b.ankleL:b.ankleR];
 const ferroB=!!sp.steel&&sp.steel[0]<.13;/* chefe de ferro escuro */
 const fe=a=>ferroB&&(a===A.aco||a===A.acoB)?A.negro:a;
 /* casca em volta de um perfil: v sobe, u dá a volta (0 = frente) */
 const casca=(P,y0,y1,e,a,o={})=>F((u,v)=>{const a0=o.a0??0,a1=o.a1??TAU,t=a0+(a1-a0)*u,yb=o.b?o.b(t):y0,yt=o.t?o.t(t):y1,y=yb+(yt-yb)*v,E=P(y),g=e+(o.f?o.f(t,v,y):0);return[E.x+sin(t)*(E.rx+g),y+(o.dy?o.dy(t,v):0),E.z+cos(t)*(E.rz+g)];},fe(a),o.nu||110,o.nv||40);
 /* cordão, beira virada, tira: segue o mesmo perfil */
 const vivo=(P,y,e,R,a,o={})=>{const a0=o.a0??0,a1=o.a1??TAU,ch=a1-a0>TAU-.01,n=o.n||26;return U(rep(ch?n:n+1,i=>{const t=a0+(a1-a0)*i/n,Y=typeof y==='function'?y(t):y,E=P(Y),g=typeof e==='function'?e(t,Y):e;return[E.x+sin(t)*(E.rx+g),Y,E.z+cos(t)*(E.rz+g)];}),R,fe(a),{f:ch,n:o.nn||90,s:o.s||9,k:.5,y:o.y||1});};
 const pt=(P,t,y,e)=>{const E=P(y);return[E.x+sin(t)*(E.rx+e),y,E.z+cos(t)*(E.rz+e)];};
 /* muitas plaquinhas iguais numa geometria: escama, lamela, tira */
 const placas=(P,o,a)=>{const p=[],cl=[],uv=[],ix=[],per1=(E)=>PI*(3*(E.rx+E.rz)-Math.sqrt((3*E.rx+E.rz)*(E.rx+3*E.rz)));let j=0;for(let y=o.y1;y>o.y0+.1;y-=o.dy,j++){const E0=P(y),a0=o.a0??0,a1=o.a1??TAU,n=Math.max(3,Math.round(per1(E0)*(a1-a0)/TAU/o.w)),al=o.alt===0?0:(j%2)*.5;
   for(let i=0;i<n;i++){const t=a0+(a1-a0)*(i+al+.5)/n;if(o.se&&!o.se(t,y))continue;const d=(a1-a0)/n*.5*(o.larg||1.08),k=.72+.5*V8.hash2(i+j*31,j+7),n0=p.length/3;
    for(let r=0;r<4;r++)for(let q=0;q<3;q++){const f=r/3,s=q-1,cai=o.forma==='escama'?(s?.70:1):o.forma==='tira'?1:(r===3&&s?.93:1),Y=y+(o.sobe||.8)-(o.h+(o.sobe||.8))*f*(r===3?cai:1),lg=o.forma==='escama'&&r===3&&s?.72:1,g=o.e+(o.incl??.9)*f+(s?0:o.bojo??.3),q_=pt(P,t+s*d*lg,Y,g);p.push(...q_);uv.push(q/2,f);const z=k*(r===0?.55:1)*(r===3?1.2:1);cl.push(z,z,z);}
    for(let r=0;r<3;r++)for(let q=0;q<2;q++){const z=n0+r*3+q;ix.push(z,z+3,z+1,z+1,z+3,z+4);}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return m(g,vc(fe(a)));};
 /* cravos: cabeça redonda, muitos, uma geometria */
 const cravos=(P,L_,R,a)=>{const p=[],ix=[],n=6;for(const[t,y,e]of L_){const o=pt(P,t,y,e),E=P(y),nx=sin(t)/E.rx,nz=cos(t)/E.rz,l=Math.hypot(nx,nz),N=[nx/l,0,nz/l],Q=[N[2],0,-N[0]],n0=p.length/3;for(let i=0;i<n;i++){const w=i/n*TAU;p.push(o[0]+Q[0]*cos(w)*R,o[1]+sin(w)*R,o[2]+Q[2]*cos(w)*R);}p.push(o[0]+N[0]*R*.6,o[1],o[2]+N[2]*R*.6);for(let i=0;i<n;i++)ix.push(n0+i,n0+(i+1)%n,n0+n);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return m(g,a);};
 const grade=(y0,y1,dy,n,e,a0=0,a1=TAU)=>{const o=[];let j=0;for(let y=y0;y<=y1;y+=dy,j++)for(let i=0;i<n;i++)o.push([a0+(a1-a0)*(i+(j%2)*.5)/n,y,e]);return o;};

 /* ---- tronco ---- */
 const topo=t=>c(V8.topoChapa(t,yS/100));
 const P_={yH,yW,yS,
  couraca:(a,o={})=>{const y0=o.y0??yW+1,e=o.e??1.3,fo=(t,v,y)=>{const fr=Math.max(0,cos(t)),q=(y-y0)/(yS-y0);return fr*(1.5*sin(PI*clamp(q*1.05,0,1))+ (o.quilha??1.5)*pw(fr,10)*ss(1,.55,q)*(.35+.65*ss(.0,.35,q)))+(cos(t)<0?-.7*pw(-cos(t),14)*ss(.2,.6,q):0)+(o.dobra?.5*pw(Math.abs(sin(t*9)),6)*fr:0)+(v<.03?.5:0);};
   const borda=t=>topo(t),g=(t,y)=>e+fo(t,.5,y)+.15;return pesa([casca(T,y0,0,e,a,{t:borda,f:fo,nu:130,nv:60}),vivo(T,borda,g,.55,o.vivo||a,{n:44,nn:130}),vivo(T,y0,t=>e+.7+fo(t,0,y0),.6,o.vivo||a),
    LA.map(s=>[vivo(T,yS-18,e+1,.35,A.couroE,{a0:s*1.35,a1:s*1.85,n:6,nn:12,y:5}),S(.8,o.vivo||A.latao,pt(T,s*.52,yS-4.6,e+1.7),[0,0,0],1,12)]),
    /* alças de couro, da frente às costas */LA.map(s=>U([pt(T,s*.55,yS-4,e+1.9),[s*(ax*.62),yS+3.4,T(yS).z+4.5],[s*(ax*.60),yS+5.6,T(yS).z-1.5],pt(T,PI-s*.5,yS+1,e+1.4)],1.7,A.couroE,{y:.45,z:.6,n:40}))],tor);},
  /* loriga da Coorte: faixas no ventre e no peito, abas nos ombros, fecho de latão */
  coorte:A=>[P_.faixas(A.aco,yW-2,yS-15,6,{aberta:.05}),pesa([casca(T,yS-16,0,1.4,A.aco,{t:topo,nu:110,nv:24,a0:.05,a1:TAU-.05}),vivo(T,topo,1.6,.45,A.latao,{n:44,nn:120})],tor),P_.fechos(yW-2,yS-4,8,A.latao),P_.ombreira(A.aco,5,.98,{vivo:A.bronze}),P_.tiras(A.couro),P_.greva(A.bronze,{meia:1})],
  gibaoLiso:a=>pesa([casca(T,yH-3,0,1,a,{t:topo,nu:110,nv:36}),vivo(T,topo,1.2,.5,A.laV,{n:44,nn:120}),vivo(T,yH-3,1.2,.45,A.laV)],saia),
  medalha:a=>pesa([O(2.2,.35,a,pt(T,0,yS-13,3.4)),S(1,a,pt(T,0,yS-13,3.6),[0,0,0],[1,1,.5],12)],tor),
  filetes:a=>pesa([vivo(T,t=>topo(t)-2.6,t=>1.55+Math.max(0,cos(t))*1.4,.3,a,{a0:-1.2,a1:1.2}),LA.map(s=>U(rep(9,(i,q)=>pt(T,s*(.12+.55*q),yW+7+26*q,2.95-.5*q)),.3,a,{n:40}))],tor),
  /* faixas articuladas: cada uma morde a de baixo */
  faixas:(a,y0,y1,n,o={})=>pesa(rep(n,i=>{const h=(y1-y0)/n,y=y0+i*h,ab=o.aberta||0;return[casca(T,y-.9,y+h,o.e??1.3,a,{nu:96,nv:10,a0:ab,a1:TAU-ab,f:(t,v)=>.75*sin(PI*clamp(v*1.1,0,1))+(v<.12?.35:0)-(v>.9?.5:0)+(i%2)*.12}),vivo(T,y-.9,(o.e??1.3)+.3,.3,a,{a0:ab,a1:TAU-ab})];}),o.w||saia),
  fechos:(y0,y1,n,a)=>pesa(rep(n,i=>{const y=y0+(y1-y0)*(i+.5)/n;return[LA.map(s=>B(1.5,1.6,.5,a,pt(T,s*.10,y,2.3),[0,s*.1,0],1,.15)),vivo(T,y,2.4,.35,A.couroE,{a0:-.12,a1:.12,n:4,nn:8})];}),saia),
  escarcela:(a,n=3,o={})=>pesa(rep(n,i=>{const y=yW+1.5-i*5.2;return[casca(T,y-6.2,y,1.2+i*.5,a,{nu:96,nv:10,f:(t,v)=>1.3*(1-v)+(v<.12?.4:0)}),vivo(T,y-6.2,2.75+i*.5,.32,o.vivo||a)];}),saia),
  coxotes:(a,len=19)=>par(s=>pesa(rep(4,i=>{const y=yH-9-i*(len/4);return casca(T,y-len/4-.9,y,2.6+i*.45,a,{a0:s*.12,a1:s*1.28,nu:34,nv:8,f:(t,v)=>.8*(1-v)+(v<.15?.4:0)-pw(Math.abs((Math.abs(t)-.7)/.6),4)*.6,dy:(t,v)=>i===3?-2.4*(1-v)*cos((Math.abs(t)-.7)/.6*PI/2):0});}),saia)),
  gorjal:a=>pesa([F((u,v)=>{const t=u*TAU,q=pw(v,.8),rx=mix(17.5,8.6,q),rz=mix(12.8,9.2,q),y=yS+mix(-2-3*Math.max(0,cos(t)),9.5,v);return[sin(t)*(rx+.4*sin(v*PI*6)*(v>.35?1:0)),y,T(yS).z+1.2*v+cos(t)*(rz+.4*sin(v*PI*6)*(v>.35?1:0))];},fe(a),70,40),U(rep(24,i=>{const t=i/24*TAU;return[sin(t)*8.8,yS+9.6,T(yS).z+1.2+cos(t)*9.4];}),.5,fe(a),{f:true,n:60})].filter(Boolean),(x,y)=>{const q=ss(yS+4,yS+9,y*100)*.4;return[[b.torso,1-q],[b.neck,q]];}),
  /* ---- braços ---- */
  ombreira:(a,n=4,k=1,o={})=>par(s=>{const E=Br[s<0?0:1](yS-7),R=(Math.max(E.rx,E.rz)+1.0)*k,cx=s*(ax-2.0),cy=yS-5.0,cz=E.z,D=new THREE.Vector3(s*.80,.60,0).normalize(),X1=new THREE.Vector3(0,0,1),Y1=new THREE.Vector3().crossVectors(D,X1);
   return rep(n,i=>{const f0=i?.86+.24*(i-1):0,f1=i?1.18+.24*(i-1):1.06,rr=R*(1-.022*i),q=.62+.38*i/Math.max(1,n-1);const p=(f,t,g)=>{const w=sin(f)*(rr+g),h=cos(f)*(rr+g)*(cos(f)>0?.88:1);/* a chapa assenta no ombro: mais baixa que larga, e as lâminas descem coladas ao braço */return[cx+D.x*h+(X1.x*cos(t)+Y1.x*sin(t))*w,cy+D.y*h+(X1.y*cos(t)+Y1.y*sin(t))*w,cz+D.z*h+(X1.z*cos(t)+Y1.z*sin(t))*w*1.04];};
    return pesa([F((u,v)=>p(f0+(f1-f0)*v,u*TAU,(v>.9?.45:0)-(i&&v<.1?.4:0)+(o.quilha&&!i?.9*pw(Math.abs(sin(u*TAU)),20)*sin(v*PI):0)),fe(a),54,i?7:20),U(rep(20,j=>p(f1,j/20*TAU,.35)),.34,fe(o.vivo||a),{f:true,n:54}),i?null:S(.75,A.latao,p(.5,0,.3),[0,0,0],1,10)],()=>[[b.torso,1-q],[bra(s)[0],q]]);});}),
  camadas:(a,n=3)=>P_.ombreira(a,n,1.0),
  braco:a=>par(s=>pesa([casca(Br[s<0?0:1],yE+7,yS-11,.9,a,{nu:40,nv:14}),vivo(Br[s<0?0:1],yE+7,1.1,.35,a)],()=>[[bra(s)[0],1]])),
  cotovelo:a=>par(s=>{const E=Br[s<0?0:1](yE);return pesa([S(1,a,[E.x,yE,E.z-1.2],[0,0,0],[E.rx+1.7,5.6,E.rz+1.8],22),X([[-3.8,-4.6],[2.6,-5.6],[4.6,0],[2.6,5.6],[-3.8,4.6]],.7,a,[E.x+s*(E.rx+1.8),yE,E.z],[0,PI/2,0],1,{c:1,b:.25}),S(.8,A.latao,[E.x+s*(E.rx+2.4),yE,E.z],[0,0,0],1,10)],()=>[[bra(s)[0],.5],[bra(s)[1],.5]]);}),
  avambraco:(a,o={})=>par(s=>{const P=Br[s<0?0:1],y0=yWr+3.5,y1=yE-5;return pesa([casca(P,y0,y1,.8,a,{nu:44,nv:18,f:(t,v)=>.5*v+(v<.06||v>.94?.35:0)}),vivo(P,y0,1.1,.36,o.vivo||a),vivo(P,y1,1.6,.36,o.vivo||a),o.cordao?rep(6,i=>U([pt(P,s*1.57-.28,y0+2+i*(y1-y0-3)/6,1.3),pt(P,s*1.57+.28,y0+3.6+i*(y1-y0-3)/6,1.4)],.24,A.corda,{n:8})):rep(3,i=>vivo(P,y0+3+i*(y1-y0-6)/2,1.15+.15*i,.28,A.couroE,{y:2.2})),
    o.talas?rep(7,i=>{const t=i/7*TAU;return U([pt(P,t,y0+1.5,1.4),pt(P,t,(y0+y1)/2,1.6),pt(P,t,y1-1.5,1.8)],.95,a,{z:.5,n:16});}):null],()=>[[bra(s)[1],1]]);}),
  manopla:a=>par(s=>{const x=s*ax;return pesa([F((u,v)=>{const t=(u-.5)*2.5+s*PI/2,y=yWr+4.5-v*6.5,R=mix(6.2,4.4,ss(0,.8,v));return[x+sin(t)*R*.78,y,cos(t)*R];},fe(a),26,10),rep(4,i=>F((u,v)=>{const t=(u-.5)*2.0,y=yWr-1.4-i*1.9-v*2.4;return[x+s*(3.0+cos(t)*.9-.25*v-.12*i),y,sin(t)*4.7*(1-.02*i)];},fe(a),16,4)),rep(4,i=>S(.42,A.latao,[x+s*(5.0),yWr+3.4,-3+i*2],[0,0,0],1,8))],()=>[[bra(s)[2],1]]);}),
  /* ---- pernas ---- */
  greva:(a,o={})=>par(s=>{const P=Pn[s<0?0:1],y0=yA+5,y1=yK-7,ab=o.meia?1.75:PI;return pesa([casca(P,y0,y1,.8,a,{a0:-ab,a1:ab,nu:50,nv:26,f:(t,v)=>1.1*pw(Math.max(0,cos(t)),8)*(.4+.6*v)+(v<.05||v>.95?.35:0)}),vivo(P,y0,t=>1.1+.9*pw(Math.max(0,cos(t)),8),.36,o.vivo||a,{a0:-ab,a1:ab}),vivo(P,y1,t=>1.1+1.2*pw(Math.max(0,cos(t)),8),.36,o.vivo||a,{a0:-ab,a1:ab}),rep(2,i=>vivo(P,mix(y0,y1,.25+.5*i),.95,.35,A.couroE,{y:2.4})),o.talas?rep(5,i=>{const t=(i-2)*.52;return U([pt(P,t,y0+1.5,1.5),pt(P,t,y1-1.5,1.6)],1.05,a,{z:.5,n:16});}):null],()=>[[per_(s)[1],1]]);}),
  joelho:a=>par(s=>{const E=Pn[s<0?0:1](yK);return pesa([S(1,a,[E.x,yK,E.z+1.4],[0,0,0],[E.rx+1.1,6.8,E.rz+1.2],24),X([[-4.4,-4.4],[2,-6],[5.4,-2],[5.4,2],[2,6],[-4.4,4.4]],.7,a,[E.x+s*(E.rx+1.3),yK,E.z+.6],[0,PI/2,0],1,{c:1,b:.25}),rep(2,i=>casca(Pn[s<0?0:1],yK+(i?4:-9.5),yK+(i?9.5:-4),1,a,{a0:-1.6,a1:1.6,nu:30,nv:6,f:(t,v)=>.3}))],()=>[[per_(s)[0],.5],[per_(s)[1],.5]]);}),
  coxa:a=>par(s=>{const P=Pn[s<0?0:1];return pesa([casca(P,yK+8,yL-13,.9,a,{a0:-1.8,a1:1.8,nu:40,nv:20,f:(t,v)=>.8*pw(Math.max(0,cos(t)),6)}),rep(2,i=>vivo(P,yK+12+i*9,1,.32,A.couroE,{y:2.4}))],()=>[[per_(s)[0],1]]);}),
  /* ---- plaquinhas ---- */
  escamas:(a,o={})=>pesa(placas(T,{y0:o.y0??yH-16,y1:o.y1??yS-1,dy:3.4,h:4.6,w:3.6,e:1.1,forma:'escama',...o,se:(t,y)=>y<topo(t)-2},a),saia),
  lamelas:(a,o={})=>pesa([placas(T,{y0:o.y0??yH-14,y1:o.y1??yS-3,dy:5.2,h:6.2,w:2.7,e:1.1,incl:.55,bojo:.42,forma:'lamela',alt:0,...o,se:(t,y)=>y<Math.min(topo(t),yS-3)-2},a),rep(9,i=>{const y=yS-5.4-i*5.2;return y>yH-14?vivo(T,y,t=>y<topo(t)-1?1.95:-1.5,.22,o.fio||A.corda,{n:40}):null;})],saia),
  tiras:(a,o={})=>pesa([placas(T,{y0:yH-17,y1:yH-1,dy:16,h:17,w:5.2,e:1.6,incl:1.3,forma:'tira',alt:0,larg:.92,...o},a),vivo(T,yH-.4,2.2,1.1,A.couroE,{y:1.6})],saia),
  talas:a=>pesa([placas(T,{y0:yW+2,y1:yS-4,dy:60,h:yS-6-yW,w:5.4,e:1.2,incl:.4,bojo:.7,forma:'tira',alt:0,larg:.9,sobe:0,se:t=>Math.abs(sin(t))<.72},a),placas(T,{y0:yW+2,y1:yS-17,dy:60,h:yS-19-yW,w:5.4,e:1.2,incl:.4,bojo:.7,forma:'tira',alt:0,larg:.9,sobe:0,se:t=>Math.abs(sin(t))>=.72},a),rep(3,i=>vivo(T,yW+4+i*11,2.5,.5,A.couroE,{y:2.6})),cravos(T,rep(3,i=>rep(20,j=>[j/20*TAU,yW+4+i*11,3.0])).flat(),.5,A.latao)],saia),
  brigantina:(a,cr)=>pesa([casca(T,yH-13,0,1.0,a,{t:topo,nu:120,nv:50,f:(t,v)=>.25*sin(v*PI*10)}),vivo(T,topo,1.15,.5,A.couroE,{n:44,nn:120}),cravos(T,grade(yH-11,yS-3,4.1,34,1.45).filter(q=>q[1]<topo(q[0])-2),.55,cr),rep(4,i=>{const y=yW-2+i*9;return[vivo(T,y,1.9,.45,A.couroE,{a0:-.36,a1:.36,n:6,nn:16,y:2.4}),X([[-1.3,1.4],[1.3,1.4],[1.3,-1.4],[-1.3,-1.4]],.5,A.ferro,pt(T,.12,y,2.6),[0,.1,0],1,{h:[[0,0,.75]]})];})],saia),
  gibao:a=>pesa([casca(T,yH-13,0,.8,a,{t:topo,b:t=>yH-13+(Math.abs(t)<.10||Math.abs(t-TAU)<.10?3:0),nu:120,nv:40,f:(t,v)=>.2*sin(t*9)*(1-v)}),vivo(T,topo,.95,.45,A.couroE,{n:44,nn:120}),vivo(T,yH-13,1,.45,A.couroE),rep(8,i=>{const y=yW-4+i*5;return[U([pt(T,-.10,y,1.4),pt(T,.10,y+2.6,1.5)],.24,A.corda,{n:8}),U([pt(T,.10,y,1.4),pt(T,-.10,y+2.6,1.5)],.24,A.corda,{n:8}),LA.map(s=>S(.45,A.latao,pt(T,s*.11,y,1.2),[0,0,0],1,8))];})],saia),
  cordame:()=>pesa([F((u,v)=>{const y=yW-1+(yS-15-yW)*v,t=u*TAU,E=T(y);const g=.9+1.5*pw(Math.abs(sin(v*PI*11)),.7)+.12*sin(t*50+v*30);return[sin(t)*(E.rx+g),y,E.z+cos(t)*(E.rz+g)];},CORDA,110,190),LA.map(s=>rep(2,k=>U([pt(T,s*(.42+k*.12),yS-14,2.6),pt(T,s*(.44+k*.1),yS-5,3.4),[s*(ax*(.55+.12*k)),yS+7.2,T(yS).z+1],pt(T,PI-s*(.42+k*.12),yS-3,3.4),pt(T,PI-s*(.44+k*.12),yS-14,2.4)],1.15,CORDA,{n:60}))),rep(3,i=>B(2.2,6,1.4,A.cinza,pt(T,(i-1)*.5,yW+17,3.6),[0,(i-1)*.45,0],1,.4))],saia),
  avental:a=>pesa([casca(T,yK+6,yS-9,1.9,a,{a0:-.95,a1:.95,nu:50,nv:40,f:(t,v)=>.5*sin(t*7+1)*(1-v)}),rep(2,i=>vivo(T,yW+2,2.6,.6,A.couroE,{y:2.4}))],saia),
  ossos:()=>pesa(rep(9,i=>{const t=(i-4)*.19;return U([pt(T,t,yS-9+Math.abs(i-4)*.5,2.2),pt(T,t*1.02,yS-13,3),pt(T,t*1.04,yS-17.5+Math.abs(i-4)*.8,2.4)],q=>1.1*(1-q*.85),A.osso,{n:14});}).concat([vivo(T,yS-9,1.9,.4,A.couroE,{a0:-.9,a1:.9})]),tor),
  cinto:(a=A.couroE,fv=A.ferro)=>pesa([vivo(T,yW-6,1.6,.55,a,{y:3.6}),X([[-2.4,2.3],[2.4,2.3],[2.4,-2.3],[-2.4,-2.3]],.7,fv,pt(T,0,yW-6,2.6),[0,0,0],1,{h:[[[-1.4,1.3],[1.4,1.3],[1.4,-1.3],[-1.4,-1.3]]]}),U([pt(T,.12,yW-6.2,2.5),pt(T,.30,yW-7.5,2.7),pt(T,.34,yW-19,3.2)],1.3,a,{z:.35,n:20})],saia)};
 /* ---- cabeça: tudo parte do crânio da pessoa ---- */
 const calota=(PR,a,o={})=>F((u,v)=>{const a0=o.a0??0,a1=o.a1??TAU,t=a0+(a1-a0)*u,q=v*(PR.length-1),i=Math.min(PR.length-2,Math.floor(q)),f=q-i,A_=PR[i],B_=PR[i+1],h=mix(A_[0],B_[0],f),k=mix(A_[1],B_[1],f),dz=mix(A_[2]||0,B_[2]||0,f),g=o.f?o.f(t,h,k):0;return[hx+sin(t)*(RX*k+g),hy+h*RY+(o.dy?o.dy(t,h):0),hz+dz+cos(t)*(RZ*k+g)];},fe(a),o.nu||80,o.nv||PR.length*5);
 const aba=(y,e,R,a,o={})=>U(rep(24,i=>{const t=(o.a0??0)+((o.a1??TAU)-(o.a0??0))*i/(o.a1!==undefined?23:24);return[hx+sin(t)*(RX+e),(typeof y==='function'?y(t):y),hz+(o.z||0)+cos(t)*(RZ+e)];}),R,fe(a),{f:o.a1===undefined,n:80,y:o.y||1});
 const dom=[[.18,1.0],[.34,.965],[.5,.885],[.66,.76],[.8,.6],[.9,.43],[.97,.24],[1.0,.02]],ey=(oy-hy)/RY;
 const furos=(s,y0,n,lin)=>rep(n*lin,i=>{const t=s*(.22+.13*(i%n)),y=y0-1.8*Math.floor(i/n);return S(.36,A.breu,[hx+sin(t)*(RX+2.6),y,hz+cos(t)*(RZ+2.6)],[0,0,0],1,6);});
 const nuca=(a,y0,y1,ab)=>pesa(F((u,v)=>{const q=v,a_=mix(ab,.22,ss(.15,.75,v)),t=a_+(TAU-2*a_)*u;return[hx+sin(t)*(RX+.6+q*q*7.5),mix(y0,y1,q)+.4*sin(t*9)*q,hz-1.4*q+cos(t)*(RZ+.4+q*2.4)];},a,70,26),(x,y)=>{const q=ss(y1,y0,y*100);return[[b.head,q],[b.torso,(1-q)*.7],[b.neck,(1-q)*.3]];});
 const H={
  nasal:()=>[nuca(A.malha,hy+.02*RY,yS-1,.95),pesa([calota([[.18,1.03],[.34,1.0],[.55,.88],[.75,.68],[.92,.44],[1.06,.2],[1.14,.02]],A.aco),aba(hy+.18*RY,.6,1.0,A.latao,{y:1.5}),rep(4,i=>{const t=i*PI/2+PI/4;return U([[.2,1.06],[.55,.92],[.92,.47],[1.13,.06]].map(([h,k])=>[hx+sin(t)*RX*k,hy+h*RY,hz+cos(t)*RZ*k]),.55,A.latao,{n:30});}),X([[-1.2,2.4],[1.2,2.4],[1.5,-6.2],[0,-7.6],[-1.5,-6.2]],.8,A.latao,[hx,oy+1.2,hz+RZ+1.1],[-.05,0,0]),rep(12,i=>{const t=(i+.5)/12*TAU;return S(.42,A.ferro,[hx+sin(t)*(RX+1.5),hy+.18*RY,hz+cos(t)*(RZ+1.5)],[0,0,0],1,8);})],cab)],
  oculos:()=>[nuca(A.malha,hy+.05*RY,yS-1,1.0),pesa([calota([[.2,1.03],[.4,.98],[.6,.86],[.78,.66],[.92,.4],[1.02,.02]],A.negro),aba(hy+.2*RY,.6,.9,A.bronze,{y:1.6}),U([[.22,1.07],[.6,.92],[.92,.45],[1.04,.0],[.92,-.45],[.6,-.92],[.22,-1.07]].map(([h,k])=>[hx,hy+h*RY,hz+RZ*k]),1.05,A.bronze,{n:50,y:.8}),LA.map(s=>[O(ox*.92,.62,A.bronze,[hx+s*ox*1.12,oy,hz+RZ+.5],[0,s*.32,0],[1,.86,1]),U([[hx+s*ox*2.1,oy+1,hz+RZ-.8],[hx+s*(ox*2.5),oy+2.4,hz+RZ-1.8]],.6,A.bronze,{n:8})]),U([[hx,oy+3.4,hz+RZ+1.4],[hx,oy,hz+RZ+1.6],[hx,oy-3.4,hz+RZ+1.9]],t=>.75+.35*t,A.bronze,{n:14})],cab)],
  chapeu:()=>[nuca(A.malha,hy+.34*RY,yS-1,.95),pesa([calota([[.36,1.04],[.55,.98],[.72,.85],[.86,.62],[.95,.36],[1.0,.02]],A.ferro,{f:t=>.35*pw(Math.abs(cos(t)),14)}),F((u,v)=>{const t=u*TAU,q=v;return[hx+sin(t)*(RX*1.04+q*7),hy+.36*RY-q*q*3.2-.4*(v>.94?1:0),hz+cos(t)*(RZ*1.04+q*6.6)];},A.ferro,80,16),aba(hy+.36*RY,.5,.5,A.ferro),U(rep(24,i=>{const t=i/24*TAU;return[hx+sin(t)*(RX*1.04+7),hy+.36*RY-3.3,hz+cos(t)*(RZ*1.04+6.6)];}),.45,A.ferro,{f:true,n:80}),rep(10,i=>{const t=i/10*TAU;return S(.5,A.ferro,[hx+sin(t)*(RX+1),hy+.42*RY,hz+cos(t)*(RZ+1)],[0,0,0],1,8);}),LA.map(s=>U([[hx+s*(RX+.4),hy+.3*RY,hz],[hx+s*(RX+.1),hy-.5*RY,hz+1.5],[hx+s*3,hy-RY*.98,hz+5]],.45,A.couroE,{n:24,z:2}))],cab)],
  celada:()=>pesa([calota([[ey-.02,1.07],[.2,1.09],[.4,1.05],[.6,.94],[.78,.74],[.91,.48],[1.0,.22],[1.03,.02]],A.aco,{a0:0,f:t=>.7*pw(Math.max(0,Math.abs(cos(t))),16)}),
    /* rabo de lagosta: a chapa que cobre a nuca */F((u,v)=>{const t=1.45+(TAU-2.9)*u,c_=Math.max(0,-cos(t));return[hx+sin(t)*(RX*1.07+v*1.6),oy+.4-v*(6+5*c_),hz-v*v*6.5*c_+cos(t)*(RZ*1.07+v*1.5)];},fe(A.aco),60,18),
    F((u,v)=>{const t=(u-.5)*3.1;return[hx+sin(t)*(RX*1.12+.5*v),oy-1.0-v*5.6,hz+cos(t)*(RZ*1.12+1.2*v*pw(Math.max(0,cos(t)),4))];},fe(A.aco),56,14),aba(oy+.9,1.6,.5,A.aco,{a0:-1.5,a1:1.5}),aba(oy-1.0,1.7,.45,A.aco,{a0:-1.5,a1:1.5}),LA.map(s=>S(1.1,A.latao,[hx+s*(RX*1.12+.6),oy+.4,hz+1],[0,0,0],[.6,1,1],12)),F((u,v)=>{const t=(u-.5)*2.4;return[hx+sin(t)*(RX*1.03),oy-1+v*1.9,hz+cos(t)*(RZ*1.05)];},A.breu,24,2)],cab),
  bacinete:()=>[pesa([calota([[-.62,1.04],[-.2,1.07],[.2,1.07],[.45,1.0],[.68,.82],[.88,.56],[1.06,.28],[1.16,.02]],A.aco,{f:t=>.4*pw(Math.max(0,-cos(t)),18)}),
    F((u,v)=>{const t=(u-.5)*2.9,h=pw(Math.max(0,cos(t)),2.2),bico=sin(PI*clamp(v*1.12-.06,0,1));return[hx+sin(t)*(RX*1.12+.6),mix(oy+3.6,hy-RY*.86,v),hz+cos(t)*(RZ*1.10+.5)+h*bico*7.6];},fe(A.aco),70,44),
    LA.map(s=>[F((u,v)=>{const t=s*(.16+u*.62),h=pw(Math.max(0,cos(t)),2.2);return[hx+sin(t)*(RX*1.12+.95),oy-.5+v*1.05,hz+cos(t)*(RZ*1.10+.95)+h*sin(PI*.36)*7.2*.92];},A.breu,20,2),S(1.3,A.latao,[hx+s*(RX*1.12+.7),oy+2,hz+2],[0,0,0],[.6,1,1],12)]),rep(14,i=>{const s=i%2?1:-1,j=i>>1;const t=s*(.2+.12*(j%3)),v=.56+.09*Math.floor(j/3),h=pw(cos(t),2.2);return S(.42,A.breu,[hx+sin(t)*(RX*1.12+.7),mix(oy+3.6,hy-RY*.86,v),hz+cos(t)*(RZ*1.10+.6)+h*sin(PI*(v*1.12-.06))*7.6],[0,0,0],1,6);})],cab),nuca(A.malha,hy-RY*.55,yS+1,.0)],
  fechado:()=>pesa([F((u,v)=>{const t=u*TAU,q=v<.75?v/.75:1,y=mix(hy-RY*1.05,hy+RY*.72,q),r=v<.75?1.10+.05*sin(PI*q):1.10*(1-(v-.75)/.25*.995),yy=v<.75?y:y+ (v-.75)*RY*.75;return[hx+sin(t)*(RX*r+.5*pw(Math.max(0,cos(t)),8)),yy,hz+cos(t)*(RZ*r+1.1*pw(Math.max(0,cos(t)),8)*(v<.75?1:0))];},fe(A.aco),84,60),aba(hy+RY*.72,1.7,.6,A.aco),aba(hy-RY*1.05,1.5,.6,A.latao),
    LA.map(s=>F((u,v)=>{const t=s*(.10+u*.85);return[hx+sin(t)*(RX*1.15+.45),oy-.55+v*1.1,hz+cos(t)*(RZ*1.15+.75)];},A.breu,20,2)),[oy+1.7,oy-1.7].map(y=>U(rep(15,i=>{const t=(i/14-.5)*2.2;return[hx+sin(t)*(RX*1.15+.3),y,hz+cos(t)*(RZ*1.15+.8)];}),.55,A.latao,{n:40})),U([[hx,hy+RY*.66,hz+RZ*1.15+1.3],[hx,oy,hz+RZ*1.15+1.7],[hx,hy-RY*.98,hz+RZ*1.13+1.4]],1.0,A.latao,{z:.6,n:30}),rep(18,i=>{const s=i%2?1:-1,j=i>>1,t=s*(.2+.14*(j%3)),y=oy-4.4-1.9*Math.floor(j/3);return S(.42,A.breu,[hx+sin(t)*(RX*1.15+.5),y,hz+cos(t)*(RZ*1.15+.9)],[0,0,0],1,6);})],cab),
  barbuta:()=>pesa([calota([[.26,1.07],[.45,1.02],[.65,.88],[.82,.66],[.94,.4],[1.01,.02]],A.bronze),F((u,v)=>{const ab=.13+.0*v,t=ab+(TAU-2*ab)*u,fr=Math.min(t,TAU-t),y=mix(hy+.27*RY,hy-RY*(1.02-.18*ss(1.0,2.2,fr)),v),ol=ss(1.02,.86,fr)*ss(ey+.2,ey+.06,(y-hy)/RY)*ss(ey-.24,ey-.10,(y-hy)/RY),d=ol?0:0;return[hx+sin(t)*(RX*1.07+.5*v),y,hz+cos(t)*(RZ*1.07+.6*v)+d];},A.bronze,90,34),LA.map(s=>F((u,v)=>{const t=s*(.13+u*.62*(1-.25*Math.abs(v-.5)));return[hx+sin(t)*(RX*1.07+.55),oy-1.5+v*3.0,hz+cos(t)*(RZ*1.07+.75)];},A.breu,18,6)),aba(hy+.27*RY,1.0,.55,A.bronze),U([.3,.7,.98,1.1,.98,.7,.3].map((h,i)=>{const q=(i-3)/3;return[hx,hy+h*RY+1.4,hz-RZ*q*1.02];}),1.0,A.laV,{n:50,y:2.6,z:1})],cab),
  bico:()=>pesa([calota([[-.55,1.02],[-.1,1.05],[.3,1.03],[.55,.92],[.76,.72],[.92,.42],[1.0,.02]],NEGRO,{a0:1.15,a1:TAU-1.15}),F((u,v)=>{const t=(u-.5)*2.7,h=mix(-.98,.90,v),k=h>0?1.07*Math.sqrt(Math.max(.02,1-h*h*.92)):1.07-.30*h*h;return[hx+sin(t)*RX*k,hy+h*RY,hz+cos(t)*(RZ*k)];},A.couroE,44,40),LA.map(s=>[O(ox*.78,.6,A.latao,[hx+s*ox*1.05,oy,hz+RZ+.4],[0,s*.35,0]),C(ox*.72,ox*.72,.4,A.breu,[hx+s*ox*1.05,oy,hz+RZ+.3],[PI/2,0,-s*.35])]),U([[hx,oy-2.6,hz+RZ-.5],[hx,oy-3.4,hz+RZ+5],[hx,oy-6,hz+RZ+10],[hx,oy-10.5,hz+RZ+12.6]],t=>3.7*(1-t*.86),A.couroE,{y:1.1}),U(rep(9,(i,q)=>[hx+2.4*(1-q),oy-3.6-q*q*6,hz+RZ+1.5+q*9.5]),.2,A.linho,{n:20})],cab)};
 /* as peças dos raros, épicos e únicos (41b1) usam as mesmas medidas */
 if(V8.forjaRara){const x=V8.forjaRara({T,Br,Pn,yH,yW,yT,yS,yN,yL,yK,yA,yE,yWr,ax,lx,hx,hy,hz,RX,RY,RZ,oy,ox,ey,LA,par,wB,tor,cab,saia,bra,per_,b,casca,vivo,pt,placas,cravos,topo,pesa,nuca,calota,aba,P_,H,sp,ss,mix,clamp,A});Object.assign(P_,x.P);Object.assign(H,x.H);}
 /* ---- quem veste o quê ---- */
 const LISTA=[];if(def)LISTA.push(def.chapa?def.chapa(P_,A):null,sp.chao&&def&&def.chao?def.chao(P_,A):null,def.elmo&&!sp.helm&&H[def.elmo]?H[def.elmo]():null);
 if(sp.helm&&sp.helm!=='coifa')LISTA.push((H[sp.helm==='grande'?'fechado':sp.helm]||H.nasal)());
 const q=sp.pecas;if(q){const f=v=>v==='ferro'?A.aco:A.couro;if(q.ombros)LISTA.push(P_.ombreira(f(q.ombros),q.ombros==='ferro'?4:3));if(q.bracos)LISTA.push(P_.cotovelo(A.aco));if(q.antebracos)LISTA.push(P_.avambraco(f(q.antebracos),{cordao:q.antebracos!=='ferro'}));if(q.joelhos)LISTA.push(P_.joelho(A.aco));if(q.pescoco==='ferro')LISTA.push(P_.gorjal(A.aco));}
 const E=LISTA.flat(9).filter(Boolean);if(!E.length)return null;
 return assa({n:'chapa'+(def?def.n:''),f:()=>E},sp.player?.46:.27,'corpo');};

/* ================= O CATÁLOGO =================
   traje: a parte mole (peças de 39b-roupa). chapa: a parte dura. elmo: a cabeça. */
const T_=o=>k=>{const{C_,S_,mul,col}=k,Q=[.96,0,.25],cinza=[.105,.098,.086],fumo=[.034,.031,.031],r=typeof o==='function'?o({...k,Q}):o;return{corpo:'tunica',cor:mul(C_.linho,.8),manga:mul(C_.linho,.8),calca:mix3(cinza,fumo,.6),camisa:mul(C_.linho,.9),lama:.12,pele:r.sand?0:1,cano:mul(C_.couroE,1.1),fora:.007,...r};};
const mix3=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),D=V8.ARMADURAS={};
const def=V8.defArmadura=(id,traje,chapa,elmo)=>{D[id]={n:id,traje:T_(traje),chapa,elmo,greva:/greva/.test(chapa)||/^(placa|completa|armaduraBispo|bandas)$/.test(id),aperta:/^(couro|couroBatido|couroRef|escamas|linotorax|vigilia|couracaOgro|lamelar)$/.test(id)?2:/^(peitoral|talas|bandas|placa|placaEnferrujada|meiaArmadura|armaduraBispo|completa|quinto|cordame)$/.test(id)?1:0};};
const ANEL=[.150,.140,.122],malha=(o={})=>({C_,S_,mul})=>({cor:ANEL,manga:ANEL,S:S_.malha,zs:{1:S_.malha},luva:1,...o});
const couroM=(o={})=>({C_,S_,mul})=>({cor:mul(C_.couro,.8),S:S_.couro,zs:{},manga:mul(C_.linho,.7),...o});
def('acolchoada',({C_,Q,S_,mul})=>({cor:mul(C_.linho,.62),manga:mul(C_.linho,.62),S:Q,zs:{1:Q},fora:.008,longa:1.12,cabeca:'gorro',cabC:mul(C_.linho,.7)}),P=>[]);
def('couro',couroM({cor:[.10,.085,.06],S:0,zs:null}),(P,A)=>[P.gibao(A.couro),P.camadas(A.couro,3),P.avambraco(A.couro,{cordao:1}),P.cinto()]);
def('couroBatido',({C_,mul})=>({cor:[.05,.045,.038],manga:mul(C_.linho,.45)}),(P,A)=>[P.brigantina(VINHO,A.latao),P.ombreira(A.couroE,3),P.avambraco(A.couroE),P.cinto()]);
def('couroRef',couroM({cor:[.07,.055,.04],S:0,zs:null}),(P,A)=>[P.lamelas(A.cru,{fio:A.couroE}),P.camadas(A.couro,3),P.avambraco(A.couro,{cordao:1}),P.greva(A.couro,{meia:1})]);
def('camisaMalha',k=>malha({fora:.004,cabeca:'capuz',cabC:ANEL,cabS:k.S_.malha})(k),P=>[]);
def('malha',malha({fora:.004,longa:1.38}),(P,A)=>[P.avambraco(A.couro)],'nasal');
def('malhaSineiro',({C_,S_,mul})=>({cor:mul(C_.bronze,.62),manga:mul(C_.bronze,.62),S:S_.malha,zs:{1:S_.malha},fora:.004,longa:1.25,luva:1,cabeca:'capuz',cabC:mul(C_.bronze,.62),cabS:S_.malha}),P=>[]);
def('gibaoPeles',({C_,S_,mul})=>({cor:mul(C_.pelo,.75),manga:mul(C_.linho,.45),S:S_.pelo,zs:{},cano:0,gola:C_.pelo}),(P,A)=>[P.avambraco(A.couro,{cordao:1})]);
def('mantoPele',({C_,S_,mul})=>({cor:[.075,.06,.045],manga:[.075,.06,.045],cano:0,gola:C_.pelo,golaK:1.3,capa:mul(C_.pelo,.8),capaS:S_.pelo,capaL:1.12}),(P,A)=>[]);
def('mantoNeve',({C_,S_,mul})=>({cor:[.20,.20,.19],manga:[.20,.20,.19],cano:0,gola:[.52,.52,.50],golaK:1.35,capa:[.46,.47,.47],capaS:S_.pelo,capaL:1.15,cabeca:'capuz',cabC:[.34,.34,.33]}),(P,A)=>[P.avambraco(A.couroC,{cordao:1})]);
def('couracaOgro',couroM({cano:0}),(P,A)=>[P.gibao(A.couroE),P.ossos(),P.ombreira(A.couroE,4,1.14),P.avambraco(A.couroE,{cordao:1}),P.greva(A.couro,{meia:1}),P.cinto(A.couro,A.osso)]);
def('cacador',{cor:[.030,.040,.022],manga:[.050,.054,.032],cabeca:'capuz',cabC:[.026,.034,.020],capa:[.028,.036,.022],capaL:.95},(P,A)=>[P.avambraco(A.couro,{cordao:1})]);
def('escamas',couroM({luva:1}),(P,A)=>[P.escamas(A.negro),P.ombreira(A.ferro,3),P.avambraco(A.couroE),P.cinto()],'chapeu');
def('peitoral',{cor:[.040,.044,.055],manga:[.040,.044,.055]},(P,A)=>[P.couraca(A.aco),P.gorjal(A.aco),P.avambraco(A.couro)]);
def('talas',couroM({luva:1}),(P,A)=>[P.talas(A.ferro),P.ombreira(A.ferro,4),P.avambraco(A.ferro,{talas:1}),P.greva(A.ferro,{talas:1})],'nasal');
def('bandas',{cor:[.13,.022,.022],manga:[.13,.022,.022],camisa:[.13,.022,.022]},(P,A)=>[P.coorte(A),P.cinto(A.couro,A.latao)],'barbuta');
def('placaEnferrujada',couroM({cor:[.045,.036,.028],luva:1}),(P,A)=>[P.couraca(A.velho,{vivo:A.velho}),P.escarcela(A.velho,3),P.ombreira(A.velho,4),P.avambraco(A.velho),P.cotovelo(A.velho),P.greva(A.velho),P.joelho(A.velho)],'celada');
def('meiaArmadura',malha({fora:.002}),(P,A)=>[P.couraca(A.aco),P.gorjal(A.aco),P.escarcela(A.aco,3),P.coxotes(A.aco),P.ombreira(A.aco,4),P.avambraco(A.aco),P.cotovelo(A.aco),P.manopla(A.aco)],'celada');
const placaT=(a,v)=>(P,A)=>[P.couraca(A[a],{vivo:v&&A[v],quilha:2}),P.gorjal(A[a]),P.escarcela(A[a],3,{vivo:v&&A[v]}),P.coxotes(A[a]),P.ombreira(A[a],4,1.04,{vivo:v&&A[v]}),P.braco(A[a]),P.cotovelo(A[a]),P.avambraco(A[a],{vivo:v&&A[v]}),P.manopla(A[a]),P.coxa(A[a]),P.joelho(A[a]),P.greva(A[a],{vivo:v&&A[v]})];
def('placa',malha({fora:0}),placaT('aco'),'bacinete');
def('armaduraBispo',({C_,S_,mul})=>({cor:ANEL,manga:ANEL,S:S_.malha,zs:{1:S_.malha},luva:1,capa:[.10,.016,.022],capaS:S_.pano,capaL:1.18}),(P,A)=>[placaT('acoB','latao')(P,A),P.medalha(A.latao),P.filetes(A.latao)],'bacinete');
def('completa',malha({fora:0,botaAco:1,pele:0}),(P,A)=>[placaT('acoB')(P,A),P.filetes(A.latao)],'fechado');
/* as cinco que o vale ainda não tinha */
def('lamelar',({C_,S_,mul})=>({cor:[.055,.05,.045],manga:[.055,.05,.045],cano:0,luva:1,gola:mul(C_.pelo,.8)}),(P,A)=>[P.lamelas(A.ferro,{fio:A.couroC}),P.avambraco(A.ferro,{talas:1}),P.cinto(A.couro,A.bronze)],'oculos');
def('linotorax',({C_,mul})=>({cor:[.36,.315,.235],manga:[.36,.315,.235],calca:[.36,.315,.235],sand:1}),(P,A)=>[P.gibaoLiso(LINHO),P.escamas(A.bronze,{y0:P.yW-2,y1:P.yW+20,w:3.2}),P.tiras(LINHO),P.tiras(A.bronze,{y0:P.yH-6,y1:P.yH-3,dy:20,h:3,w:5.2,e:2.1}),P.ombreira(LINHO,2,.96,{vivo:A.bronze}),P.avambraco(A.bronze),P.greva(A.bronze,{meia:1})],'barbuta');
def('quinto',couroM({cor:[.05,.046,.042],S:0,zs:null,luva:1,lama:.3}),(P,A)=>[P.couraca(A.negro,{e:1,quilha:.4,vivo:A.velho}),P.avental(A.couroE),P.ombreira(A.negro,2,1),P.avambraco(A.couroE)],'chapeu');
def('cordame',{cor:[.070,.088,.092],manga:[.105,.098,.086],luva:1,cabeca:'gorro',cabC:[.034,.046,.062]},(P,A)=>[P.cordame(),P.avambraco(A.couro,{cordao:1}),P.cinto(A.couro)]);
def('vigilia',{cor:[.026,.026,.028],manga:[.026,.026,.028],longa:1.5,luva:1,capa:[.030,.030,.032],capaL:1.05},(P,A)=>[P.brigantina(NEGRO,A.estanho),P.ombreira(A.negro,3),P.avambraco(A.negro),P.greva(A.negro),P.cinto()],'bico');

/* ---- as fichas ---- */
const N=(id,o)=>{ARMORS[id]=Object.assign(ARMORS[id]||{},o);};
N('acolchoada',{name:'Gambeson',desc:'Milícia de Aldermere. Trinta camadas de pano velho param mais do que parece.'});N('couro',{name:'Gibão de couro',desc:'Aurelia. Ferve em cera, seca no corpo do dono.'});N('couroBatido',{name:'Brigantina',cat:'média',prot:.34,atk:.95,move:.97,roll:.95,stam:1.1,weight:'médio',kg:10,rarity:'raro',desc:'Aurelia. As placas ficam por dentro; por fora só os rebites contam.'});N('couroRef',{name:'Lamelar de couro cru',desc:'Hrafnvik. Tira por tira, amarrado molhado e seco ao vento.'});
N('camisaMalha',{name:'Camisa de malha',desc:'Ferrugal. Pesa no ombro, não na mão.'});N('malha',{name:'Cota de malha longa',desc:'Ferrugal. Quinze quilos até o joelho e um elmo que guarda o nariz.'});N('malhaSineiro',{desc:'St. Cuthbert. Anéis fundidos de sino quebrado. Tine baixo ao andar.'});N('gibaoPeles',{desc:'Hrafnvik. Pele por fora, lã por dentro, fumaça nos dois.'});
N('escamas',{desc:'Ferrugal. Escama de ferro escuro cosida em couro, uma mordendo a outra.'});N('peitoral',{name:'Couraça',desc:'Ferrugal. Peito e costas. O amassado ninguém desfez.'});N('talas',{desc:'Ferrugal. Tiras em pé sobre couro. Range ao andar.'});N('bandas',{name:'Loriga da Coorte',desc:'Aurelia. As faixas da guarda dos Sete Selos, fechadas em latão.'});N('placaEnferrujada',{desc:'Ficou anos num cofre úmido. Ainda fecha.'});
N('meiaArmadura',{desc:'Aurelia. Placa até a coxa, malha no resto. Quem anda a pé escolhe esta.'});N('placa',{desc:'Aurelia. Da cabeça à canela, viseira em bico para a lança escorregar.'});N('armaduraBispo',{name:'Armadura do bispo',desc:'St. Cuthbert. Filete de latão e capa cor de vinho. O dono não pediu de volta.'});N('completa',{desc:'Aurelia. Aço até o pé. Dentro do elmo, a própria respiração parece de outro.'});
const n=(id,name,cat,prot,atk,move,roll,stam,warm,kg,rarity,a,c,metal,desc)=>N(id,{name,cat,prot,atk,move,roll,stam,warm,kg,rarity,a,c,metal,scale:1,weight:cat==='leve'?'leve':cat==='média'?'médio':'pesado',desc});
n('lamelar','Lamelar de Hrafnvik','média',.43,.9,.94,.89,1.16,.5,14,'raro',0x6c6a66,0x33261a,.8,'Hrafnvik. Lâminas de ferro amarradas em couro: corta-se uma, seguram as outras.');
n('linotorax','Linotórax de Ukhumar','leve',.33,1,1,1,1,.05,8,'raro',0xa88c5c,0x8f8468,.6,'Ukhumar. Linho colado em doze camadas e escama de bronze. Não cozinha quem veste.');
n('quinto','Couraça do quinto turno','média',.45,.88,.92,.86,1.2,.4,16,'incomum',0x4c4a47,0x33231a,.7,'Ferrugal. Peito de ferro preto e avental de forja. Feita de sobra, para quem sobra.');
n('cordame','Colete de cordame','leve',.21,1,1,.99,1,.4,5,'comum',0xa88e60,0x465a5e,.02,'Salmoura. Corda alcatroada, volta sobre volta. A faca escorrega e o corpo boia.');
n('vigilia','Hábito da vigília','média',.39,.94,.96,.93,1.1,.6,12,'epico',0x34363a,0x1a1a1c,.4,'Derradeira. Placas sob pano preto e bico com erva. Quem vela não quer ser reconhecido.');
/* os que nasceram antes da forja vestem de novo */
for(const k of V8.bodies)if(k!==P&&k.spec8&&(D[k.spec8.armor]||k.spec8.helm))V8.dress(k,k.spec8,[]);

/* ---- escudos das pranchas ---- */
const ESC={broquel:['Broquel',.0115],pequeno:['Escudo de aquecedor',.0098],grande:['Escudo de pipa',.0098],torre:['Pavês de besteiro',.0094],redondo:['Redondo com umbo',.0088],barril:['Tampa de barril',.0098]},eM={};
V8.escudoMalha=(id,ql=.42)=>{const e=ESC[id]||ESC.pequeno,k=id+ql,g=eM[k]||(eM[k]=assa(e[0],ql,'escudo',[0,0,0],e[1])),m_=new THREE.Mesh(g,V8.armaria.comum);m_.castShadow=m_.receiveShadow=true;m_.position.x=-.05;m_.userData.tipo=id;return m_;};
V8.buildShield=function(t){const g=P.shield;while(g.children.length)g.remove(g.children[0]);g.add(V8.escudoMalha(t));};
{const s=window.__barathrum71&&window.__barathrum71.SHIELDS;if(s){const n=(k,name)=>{s[k]=Object.assign(s[k]||{w:.6,h:.8,round:true,mat:'wood'},{name});};n('pequeno','Escudo de aquecedor');n('grande','Escudo de pipa');n('torre','Pavês de besteiro');n('redondo','Redondo de Hrafnvik');n('barril','Tampa de barril');}}
V8.buildShield(player.shieldType);
let nE=0;const escudaK=k=>{const g=k.shield;if(!g||k===P||g.userData.novo)return;g.userData.novo=1;const id=['redondo','barril','grande','broquel'][nE++%4],m_=V8.escudoMalha(id,.22);while(g.children.length)g.remove(g.children[0]);if(g.isMesh){g.geometry=m_.geometry;g.material=m_.material;g.rotation.set(0,0,0);g.scale.setScalar(1);}else g.add(m_);};
for(const k of V8.bodies)escudaK(k);{const o=V8.dressKnight;V8.dressKnight=(...a)=>{const k=o(...a);escudaK(k);return k;};}
/* ---- às costas: aljava de couro cozido e o arco de verdade ---- */
{while(quiver.children.length)quiver.remove(quiver.children[0]);const q=new THREE.Mesh(assa('Aljava',.4,'corpo',[0,0,0],.0115),V8.armaria.comum);q.castShadow=true;quiver.add(q);
 while(backBow.children.length)backBow.remove(backBow.children[0]);const g=new THREE.Group();g.add(V8.armaMalha('arco'));V8.armaCorda(g,'arco');g.rotation.x=PI/2;backBow.add(g);}
/* ---- as ferramentas dos moradores são as mesmas que se compram ---- */
const FER={foice:1,forcado:1,martelo:1,pa:1,enxada:1,bordao:1},ferra=v=>{const t=v.k&&v.k.tool;if(!t||!FER[v.tool])return v;if(t.userData.novo!==v.tool){while(t.children.length)t.remove(t.children[0]);const m_=V8.armaMalha(v.tool,{ql:.22}),b_=m_.geometry.boundingBox,al=b_.max.y-b_.min.y,e=Math.min(1,1.32/al);m_.scale.setScalar(e);if(al>1)m_.position.y=.30-b_.max.y*e;t.add(m_);t.userData.novo=v.tool;}t.scale.setScalar(1);return v;};
{const o=V8.dressVillager;V8.dressVillager=(...a)=>ferra(o(...a));for(const v of new Set([...villagers,...residents]))ferra(v);if(merchant.npc)ferra(merchant.npc);}
/* chapa sem trato enferruja */
{const o=V8.poseAll;let t=0;V8.poseAll=d=>{o(d);if((t-=d)<0){t=1;const id=player.armor,mx=armorMaxDur(id);V8.chapaDele.userData.u.uGasto.value=clamp(1-(armorDur[id]??mx)/mx,0,1)*.85;}};}
/* quem cai larga a arma que usava; a dos chefes já tem destino próprio */
{const o=rollDrop;rollDrop=e=>{o(e);const id=e&&!e.isVillager&&!e.boss&&e.k&&e.k.armaId,W_=id&&WEAPONS[id];if(!W_||W_.rarity==='lendario'||ownedWeapons.has(id)||Math.random()>.22)return;dropLoot(e.zone,e.pos.x-.9,e.pos.z+.4,W_.name.toLowerCase(),()=>gainWeapon(id));};}
}
