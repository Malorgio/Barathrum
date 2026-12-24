/* Cavaleiro Errante: corpo, arnês peça por peça, espada e escudo. Desenho próprio (arnês de campanha do século XV).
   Medidas no corpo de 1,78 m; o grupo é ampliado para 1,86 m. Olha para +z; esquerda dele = +x. */
import {THREE,Corpo,V,cone,ovo,doisOssos,leva,eul,material,vn,ss,mix,clamp} from '../chefes/corpo.js';
import {ESC} from '../ferrugal/trecho/kit.js';
import {OSSOS_H} from '../chefes/heroi.js';
Object.assign(ESC,{placa:1,latao:1,anel:1,breu:1,tinta:1,madeira:1});
const q2=Math.SQRT1_2,PI=Math.PI,G=PI/180,H=Math.hypot,abs=Math.abs,max=Math.max,min=Math.min;
export const ESCALA=1.045;
/* ossos do jogador da prévia, mais juntas do arnês: cada peça dobra com metade do ângulo da junta que cobre */
const o={...OSSOS_H};for(const k of['capa0','capa1','capa2'])delete o[k];
for(const[s,n]of[[1,'E'],[-1,'D']]){o['omb'+n]=['peito',o['braco'+n][1]];o['cot'+n]=['braco'+n,o['ante'+n][1]];o['joe'+n]=['coxa'+n,o['canela'+n][1]];o['esca'+n]=['bacia',[s*.10,.965,.10]];}
o.viseira=['cabeca',[0,1.665,.02]];o.espada=['maoD',o.maoD[1]];o.escudo=['anteE',o.anteE[1]];
export const OSSOS=o;

/* ---- chapa batida ---- seção = [y, cx, cz, rx, frente, costas, quina, aresta] */
const cat=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const forma=S=>{const n=S.length-1;return(a,t)=>{const u=clamp(t,0,1)*n,i=min(n-1,Math.floor(u)),f=u-i,g=k=>cat(S[max(0,i-1)][k]??0,S[i][k]??0,S[i+1][k]??0,S[min(n,i+2)][k]??0,f);
  const y=g(0),rx=g(3),x=Math.sin(a),z=Math.cos(a),rz=z>0?g(4):g(5),q=g(6)||2,ar=g(7),k=Math.pow(Math.pow(abs(x)/rx,q)+Math.pow(abs(z)/rz,q),-1/q),r=k+ar*Math.exp(-abs(a)*5.5);return[g(1)+x*r,y,g(2)+z*r,x,z];};};
/* fio grosso ao longo de uma linha: borda virada, arame, correia redonda */
const cordao=(o,m,P,r,tom=1,fecha=0,n=6)=>{const L=P.map(p=>V(...p)),c=new THREE.CatmullRomCurve3(L,!!fecha,'centripetal'),N=P.length*2,fr=c.computeFrenetFrames(N,!!fecha),pt=c.getSpacedPoints(N);o.grade(m,N,n,(s,t)=>{const i=Math.round(s*N),a=-t*2*PI,q=pt[i],b=fr.normals[i],d=fr.binormals[i],x=Math.cos(a)*r,y=Math.sin(a)*r;return[q.x+b.x*x+d.x*y,q.y+b.y*x+d.y*y,q.z+b.z*x+d.z*y];},(s,t)=>[s,t],{tom});};
/* placa com espessura, borda virada e rebites. a0,a1: arco (número ou função de t); rel(s,t): relevo em metros */
const chapa=(o,F,{a0=-PI,a1=PI,nu=28,nv=12,esp=.0022,mat='placa',tom=1,rel,borda='',reb=[],rb=.0042,fio=.0034,brilho=1.55}={})=>{const A=x=>typeof x==='function'?x:()=>x,f0=A(a0),f1=A(a1),P=(s,t,e=0)=>{const p=F(mix(f0(t),f1(t),s),t),d=(rel?rel(s,t):0)+e;return[p[0]+p[3]*d,p[1],p[2]+p[4]*d];};
  o.grade(mat,nu,nv,(s,t)=>P(s,t),(s,t)=>[s,t],{tom});o.grade(mat,nu,nv,(s,t)=>P(1-s,t,-esp),(s,t)=>[s,t],{tom:tom*.35});
  const linha=(f,n)=>Array.from({length:n+1},(_,i)=>f(i/n)),fe=abs(f1(0)-f0(0))>6.27;
  for(const b of'cbed'){const n=b==='c'||b==='b'?nu:nv,g=b==='c'?s=>P(s,1,-esp*.4):b==='b'?s=>P(s,0,-esp*.4):b==='e'?t=>P(1,t,-esp*.4):t=>P(0,t,-esp*.4);if(fe&&(b==='e'||b==='d'))continue;const L=linha(g,n);if(fe)L.pop();cordao(o,mat,L,borda.includes(b)?fio:esp*.62,tom*(borda.includes(b)?brilho:1.25),fe,5);}
  for(const[s,t]of reb){const p=P(s,t,.0008);o.esfera(mat,...p,rb,{nu:7,nv:5,am:0,tom:tom*1.45});}return P;};
const roda=(x,y,z,p)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x,y,z)).setPosition(...(p||[0,0,0]));
/* moldura de um membro: +y vai da ponta para a raiz, +z continua sendo a frente */
const membro=(a,b)=>{const y=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),z=V(0,0,1).addScaledVector(y,-y.z).normalize(),x=y.clone().cross(z);return new THREE.Matrix4().makeBasis(x,y,z).setPosition(...a);};
const amassa=(x,y,k,r,d)=>(s,t)=>-d*Math.exp(-((s-x)**2/(r*r)+(t-y)**2/(r*r*k)));

export function cavaleiro(TX){const C=new Corpo(OSSOS);for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}
  /* ===== parte mole: gibão acolchoado, malha, calça, rosto ===== */
  const L=[],p=(b,f,m,k=.04,x={})=>L.push({b,f,m,k,...x});
  p('bacia',ovo([0,.965,0],[.158,.115,.118]),'la',.05);p('lomba',ovo([0,1.11,0],[.142,.13,.108]),'la',.06);p('peito',ovo([0,1.31,-.005],[.172,.17,.118]),'la',.06);p('peito',cone([-.15,1.425,-.01],[.15,1.425,-.01],.068,.068),'anel',.05);
  p('nuca',cone([0,1.43,0],[0,1.56,.015],.066,.058),'anel',.03);p('cabeca',ovo([0,1.645,.032],[.074,.108,.092]),'pele',.03);p('cabeca',ovo([0,1.585,.068],[.044,.046,.046]),'pele',.03);p('cabeca',cone([0,1.655,.118],[0,1.625,.142],.010,.014),'pele',.015);p('cabeca',cone([-.026,1.560,.072],[.026,1.560,.072],.024,.024),'barba',.02);p('cabeca',cone([-.05,1.60,.075],[.05,1.60,.075],.030,.030),'barba',.02,{pr:-.012});
  for(const[s,n]of[[1,'E'],[-1,'D']]){const A=OSSOS['braco'+n][1],B=OSSOS['ante'+n][1],M=OSSOS['mao'+n][1],e=(u,v,w)=>[M[0]+s*q2*u-s*q2*v,M[1]-q2*u-q2*v,w];
    p('braco'+n,cone(A,[mix(A[0],B[0],.45),mix(A[1],B[1],.45),0],.070,.060),'anel',.05);p('braco'+n,cone([mix(A[0],B[0],.45),mix(A[1],B[1],.45),0],B,.058,.050),'la',.03);p('ante'+n,cone(B,M,.050,.036),'la',.03);
    p('mao'+n,ovo(e(.05,.004,0),[.042,.040,.036]),'couro',.02);p('mao'+n,cone(e(.092,.012,.030),e(.092,.012,-.036),.026,.024),'couro',.02);p('mao'+n,cone(e(.062,-.018,.032),e(.10,-.022,.040),.014,.012),'couro',.012);
    const c=OSSOS['coxa'+n][1],j=OSSOS['canela'+n][1],f=OSSOS['pe'+n][1];p('coxa'+n,cone([c[0],c[1]-.02,0],j,.084,.056),'pano',.05);p('canela'+n,cone(j,f,.052,.040),'pano',.03);p('pe'+n,cone([f[0],.046,-.04],[f[0]+s*.010,.034,.095],.036,.022),'couro',.03);
    /* saia de malha, e o pano do gibão que sobra embaixo */p('coxa'+n,cone([s*.072,.92,0],[s*.092,.745,.005],.100,.108),'anel',.05);p('coxa'+n,cone([s*.082,.80,0],[s*.095,.715,.005],.092,.092),'la',.04);}
  C.esculpe({L,a:[-.70,-.02,-.26],b:[.70,1.80,.28],st:.0125,mole:.028,relevo:(x,y,z)=>.004*Math.sin(Math.atan2(x,z)*22)*ss(.80,.72,y)*ss(.60,.68,y)+.006*(vn(x*15+z*9,y*12,3)-.5)});
  /* ===== elmo ===== calota com crista baixa; viseira em cunha gira no pino da têmpora */
  const cal=forma([[1.545,0,-.012,.094,.080,.112,2.1],[1.60,0,.004,.098,.108,.118,2.1],[1.66,0,.012,.099,.116,.120,2.05],[1.712,0,.010,.095,.111,.115,2],[1.752,0,.004,.077,.089,.095,2],[1.778,0,-.002,.043,.053,.057,2],[1.787,0,-.004,.003,.004,.004,2]]);
  const op=t=>1.32*ss(.345,.300,t),crista=(s,t)=>{const a=mix(op(t),2*PI-op(t),s),d=min(a,2*PI-a);return .011*Math.exp(-d*d*90)*ss(.36,.55,t);};/* boca do rosto aberta embaixo; a crista corre na frente e no alto */
  C.peca('cabeca',o=>{
    chapa(o,cal,{nu:72,nv:46,a0:op,a1:t=>2*PI-op(t),rel:(s,t)=>crista(s,t)+amassa(.80,.72,.6,.045,.006)(s,t),borda:'b',fio:.0036});
    /* faixa do alto, de trás para a frente */for(const s of[-1,1])cordao(o,'placa',Array.from({length:16},(_,i)=>{const t=mix(.60,.985,i/15),q=cal(s*.05,t);return[q[0]+s*.004,q[1]+.001,q[2]+.0045];}),.0022,1.4);
    /* brasão raspado na testa: chapinha de latão riscada */const P=[],I=[],N=6;for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const a=mix(-.26,.26,i/N)*(1-.55*ss(.5,1,1-j/N)),q=cal(a,mix(.55,.70,j/N));P.push([q[0]+q[3]*.0035,q[1],q[2]+q[4]*(.0035+.010*Math.exp(-a*a*90))]);if(i<N&&j<N){const k=j*(N+1)+i;I.push(k,k+1,k+N+2,k,k+N+2,k+N+1);}}o.add('latao',P,P.map(()=>[0,0]),I,{tom:.8});
    /* pinos */for(const s of[-1,1]){o.com(roda(0,0,-s*PI/2,[s*.103,1.665,.02]),()=>o.torno('placa',0,0,0,[[.013,0],[.013,.004],[.009,.007],[0,.008]],14,{tom:1.3}));}
    /* nuca: três lâminas que descem */for(let i=0;i<3;i++){const y=1.560-i*.022,r=.108+i*.012;chapa(o,forma([[y-.030,0,-.010,r-.008+.006,r-.01,r+.014,2.1],[y,0,-.008,r-.010,r-.01,r+.004,2.1]]),{a0:1.75,a1:2*PI-1.75,nu:26,nv:3,borda:'b',fio:.0026,reb:[[.03,.6],[.97,.6]]});}
  });
  const vis=forma([[1.520,0,.006,.092,.100,.07,2,.006],[1.575,0,.012,.099,.128,.07,1.9,.022],[1.612,0,.014,.104,.146,.07,1.8,.034],[1.645,0,.014,.106,.138,.07,1.8,.026],[1.668,0,.014,.1055,.122,.07,1.9,.012]]);
  C.peca('viseira',o=>{const PV=chapa(o,vis,{a0:-1.78,a1:1.78,nu:48,nv:16,borda:'cb',fio:.0036,rel:(s,t)=>.0025*Math.sin(t*PI*5)*ss(.02,.12,abs(s-.5))*ss(.42,.30,abs(s-.5))*ss(.05,.2,t)*ss(.75,.55,t)});
    /* fôlego: furos só do lado direito, o do braço da espada */for(let j=0;j<4;j++)for(let i=0;i<5;i++){const s=.30+i*.030+(j%2)*.015-.01,t=.20+j*.12,q=PV(s,t,.0012);o.esfera('breu',...q,.0044,{nu:7,nv:4,am:0,sz:.6});}
    /* fenda da vista, contínua, logo abaixo da borda de cima */for(const[a,b]of[[.155,.485],[.515,.845]]){const N=18,P=[],I=[];for(let i=0;i<=N;i++)for(const d of[0,1]){const s=mix(a,b,i/N),q=PV(s,.86+d*.075*Math.sin(PI*clamp(i/N,.12,.88))**.35,.0016);P.push(q);}for(let i=0;i<N;i++){const k=i*2;I.push(k,k+2,k+3,k,k+3,k+1);}o.add('breu',P,P.map(()=>[0,0]),I,{});cordao(o,'placa',P.filter((_,i)=>!(i%2)),.0020,1.5);cordao(o,'placa',P.filter((_,i)=>i%2),.0020,1.5);}
    /* gancho de erguer */const q=PV(.30,.62,.004);o.tubo('placa',q,[q[0]-.016,q[1]-.002,q[2]+.012],.0035,8,{tom:1.3});});
  /* ===== gorjal ===== */
  C.peca('peito',o=>{for(let i=0;i<3;i++){const y=1.452+i*.030,r=.106-i*.011;chapa(o,forma([[y,0,-.004,r+.010+(i?0:.018),r+.008+(i?0:.020),r+.010+(i?0:.012),2.2],[y+.036,0,.002,r-.002,r-.004,r+.004,2.1]]),{nu:44,nv:4,borda:i===2?'c':'b',fio:.003});}});
  /* ===== peitoral, ventre e costas ===== */
  const tor=(e,ar)=>forma([[1.085,0,.004,.146+e,.124+e,.112+e,2.4,ar*.4],[1.135,0,.006,.142+e,.128+e,.108+e,2.4,ar*.8],[1.20,0,.006,.154+e,.146+e,.116+e,2.5,ar],[1.275,0,.004,.170+e,.158+e,.126+e,2.6,ar],[1.345,0,0,.176+e,.150+e,.130+e,2.6,ar*.8],[1.405,0,-.004,.166+e,.122+e,.124+e,2.6,ar*.4],[1.452,0,-.004,.142+e,.094+e,.110+e,2.4,0]]);
  const cava=t=>mix(1.70,.98,ss(.52,.96,t));/* a cava do braço sobe em curva */
  C.peca('peito',o=>{chapa(o,tor(.010,.014),{a0:t=>-cava(t),a1:cava,nu:64,nv:34,borda:'ced',fio:.0055,reb:[[.05,.30],[.95,.30],[.05,.45],[.95,.45],[.16,.90],[.84,.90]],rel:(s,t)=>-.0065*Math.exp(-(((t-.60)+(s-.665)*1.5)**2)*900-((s-.665)**2)*420)+.002*vn(s*9,t*9,7)-.0014*Math.exp(-((s-.36+t*.25)**2)*3000)});
    chapa(o,tor(.012,0),{a0:t=>PI-cava(t)-.02,a1:t=>PI+cava(t)+.02,nu:52,nv:26,borda:'ced',fio:.0045,rel:(s,t)=>.004*Math.sin(clamp((s-.2)/.6,0,1)*PI*6)*ss(.25,.6,t)*ss(1,.8,t)-.010*Math.exp(-((s-.5)**2)*160)});
    /* correias do ombro com fivela */for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const a=mix(.0,PI,i/8);L.push([s*(.112+.006*Math.sin(a)),1.440+.040*Math.sin(a),.118*Math.cos(a)-.002]);}for(let i=0;i<8;i++)o.viga(L[i],L[i+1],.026,.005,{mat:'couro',tosco:.0005,up:[s,.4,0]});o.com(roda(-.6,0,0,[s*.114,1.462,.098]),()=>o.anel('latao',.018,.005,.005,4,{ini:PI/4}));}});
  /* ventre: segunda chapa, com ponta, presa por uma correia só */
  C.peca('lomba',o=>{const F=tor(.016,.012);chapa(o,(a,t)=>{const h=mix(.10,.50,Math.exp(-(a*a)*2.4))*.9;return F(a,t*h+.0);},{a0:-1.66,a1:1.66,nu:52,nv:14,borda:'c',fio:.0045,reb:[[.5,.88],[.06,.5],[.94,.5]]});
    chapa(o,(a,t)=>F(a,t*.22),{a0:PI-1.5,a1:PI+1.5,nu:36,nv:6,borda:'c',fio:.0035});});
  /* ===== saia de lâminas ===== */
  C.peca('bacia',o=>{for(let i=3;i>=0;i--){const y=1.083-i*.036,r=.157+i*.0125,z=.133+i*.010;chapa(o,forma([[y-.036,0,0,r+.013,z+.014,z+.008,2.4,.004],[y+.010,0,.002,r-.002,z+.001,z-.004,2.4,.004]]),{nu:60,nv:4,borda:'b',fio:.0034,tom:1-.05*i,rel:(s,t)=>i===2?amassa(.30,.3,.6,.05,.007)(s,t):0,reb:[.14,.36,.64,.86].map(s=>[s,.72])});}
    /* cinto da espada, baixo no quadril, com nó no lugar da fivela */const c=(a,d=0)=>[Math.sin(a)*(.212+d),.972+.022*Math.sin(a+.4),Math.cos(a)*(.190+d)];for(let i=0;i<30;i++){const a=i/30*2*PI;o.viga(c(a),c(a+2*PI/30+.01),.034,.007,{mat:'couro',tosco:.0006,up:[Math.sin(a),0,Math.cos(a)]});}
    const n=c(.32,.008);o.esfera('couro',...n,.020,{nu:9,nv:7,sy:.9});cordao(o,'couro',[n,[n[0]+.012,n[1]-.05,n[2]+.012],[n[0]+.004,n[1]-.13,n[2]+.006]],.007,.9);cordao(o,'couro',[n,[n[0]-.018,n[1]-.04,n[2]+.012],[n[0]-.022,n[1]-.085,n[2]+.004]],.006,.8);
    /* bolsa */o.com(roda(0,.9,0,[-.185,.915,.115]),()=>{o.esfera('couro',0,0,0,.052,{nu:14,nv:10,am:.06,sy:1.05,sz:.6});o.viga([-.045,.018,.030],[.045,.018,.030],.050,.006,{mat:'couro',tom:.75,tosco:.001});o.esfera('latao',0,-.004,.035,.006,{nu:7,nv:5,am:0});});
    /* bainha, à esquerda, para trás */const a=[.225,.975,.03],b=[.335,.30,-.36];o.viga(a,b,.046,.020,{mat:'couro',afina:.35,tosco:.0008,tom:.62,up:[1,0,.3]});for(const t of[0,.24,.93]){const q=a.map((v,i)=>mix(v,b[i],t));const r=a.map((v,i)=>mix(v,b[i],t+.055));o.viga(q,r,.050*(1-.35*t),.024*(1-.3*t),{mat:'placa',tosco:0,up:[1,0,.3],tom:1.1});}});
  /* escarcelas: pendem da saia e acompanham metade da coxa */
  for(const[s,n]of[[1,'E'],[-1,'D']])C.peca('esca'+n,o=>{for(let i=2;i>=0;i--){const y=.944-i*.052,k=i*.010;chapa(o,(a,t)=>{const u=mix(-.080,.080,a),cv=1-(a-.5)**2*4;return[s*.112+u*(1-.16*i*(1-t)),y-.058+t*.068,.158+k*.9+.034*cv-.018*(i===2?ss(.4,0,t)*(1-cv):0)+(1-t)*.012,0,1];},{a0:0,a1:1,nu:14,nv:6,borda:'bed',fio:.0036,reb:[[.14,.80],[.86,.80]],tom:1-.04*i,rel:(q,t)=>.004*Math.exp(-((q-.5)**2)*90)+(s<0&&i===1?amassa(.3,.4,.7,.2,.006)(q,t):0)});}
    for(const u of[-.045,.045])o.viga([s*.112+u,.972,.150],[s*.112+u,.925,.199],.018,.004,{mat:u*s>0&&s>0?'corda':'couro',tosco:.0006,up:[0,0,1],tom:.55});});
  /* ===== braços ===== */
  for(const[s,n]of[[1,'E'],[-1,'D']]){const A=OSSOS['braco'+n][1],B=OSSOS['ante'+n][1],M=OSSOS['mao'+n][1],eB=membro(B,A),eA=membro(M,B),l1=.29,l2=.26,fora=s>0?PI/2:-PI/2;
    /* espaldar: calota mais lâminas. O esquerdo é maior e leva guarda-pescoço */
    const g=s>0?1.16:1;C.peca('omb'+n,o=>o.com(new THREE.Matrix4().makeBasis(V(s*q2,q2*1,0).normalize(),V(-s*q2,q2,0),V(0,0,s)).setPosition(A[0]+s*.004,A[1]+.006,A[2]),()=>{
      const S=s>0?1:-1,FF=(F)=>F;/* espaço local: +x para fora e para cima, +y sobe pelo braço */
      const cap=(y,r,h)=>forma([[y,0,0,r,r*1.02,r*1.02,2.1],[y+h*.5,0,0,r*.98,r*.99,r*.99,2.1],[y+h*.85,-.006,0,r*.74,r*.78,r*.78,2.1],[y+h,-.014,0,r*.20,r*.22,r*.22,2]]);
      chapa(o,cap(-.030*g,.093*g,.100*g),{a0:PI/2-2.15,a1:PI/2+2.15,nu:44,nv:16,borda:'bed',fio:.0044,rel:(q,t)=>.0045*abs(Math.sin((q-.5)*PI*5))*ss(.0,.25,t)*ss(.85,.45,t)+(s>0?amassa(.40,.45,.8,.07,.009)(q,t):0),reb:[[.08,.12],[.92,.12],[.5,.10]]});
      for(let i=0;i<(s>0?4:3);i++){const y=-.040*g-i*.026,r=.090*g-i*.0052;chapa(o,forma([[y-.030,0,0,r+.004,r+.004,r+.004,2.1],[y+.008,0,0,r-.003,r-.003,r-.003,2.1]]),{a0:PI/2-1.75+.08*i,a1:PI/2+1.75-.08*i,nu:34,nv:4,borda:'b',fio:.0030,reb:[[.07,.5],[.93,.5],[.5,.5]],tom:1-.04*i});}
      if(s>0)chapa(o,(a,t)=>{const c=Math.cos(a),q=Math.sin(a);return[-.012+.050*t*.3,.052+.060*t-.014*q*q,-.082*g*q*(1+.1*t),.85,0];},{a0:-1.15,a1:1.15,nu:22,nv:5,borda:'ced',fio:.0040});
    }));
    C.peca('braco'+n,o=>o.com(eB,()=>{chapa(o,forma([[.045,0,0,.062,.064,.062,2.1],[.10,0,0,.066,.068,.066,2.1],[.175,0,0,.069,.071,.069,2.1]]),{a0:fora-2.3,a1:fora+2.3,nu:34,nv:8,borda:'bc',fio:.003,reb:[[.05,.5],[.95,.5]],rel:(q,t)=>.0025*Math.exp(-((q-.5)**2)*260)});o.viga([-s*.066,.105,-.02],[-s*.066,.105,.02],.020,.004,{mat:'couro',up:[s,0,0],tosco:.0005});}));
    /* cotoveleira: concha com asa para fora */
    C.peca('cot'+n,o=>o.com(new THREE.Matrix4().makeTranslation(...B).multiply(new THREE.Matrix4().extractRotation(eB)),()=>{chapa(o,forma([[-.052,0,-.004,.056,.050,.058,2],[-.022,0,-.010,.066,.056,.070,2],[.004,0,-.014,.070,.058,.080,2,0],[.032,0,-.010,.067,.057,.070,2],[.060,0,-.004,.060,.054,.060,2]]),{a0:PI-2.0,a1:PI+2.0,nu:38,nv:14,borda:'bced',fio:.0034,rel:(q,t)=>.007*Math.exp(-((t-.5)**2)*60)*Math.exp(-((q-.5)**2)*9)});
      o.com(roda(0,s*PI/2,0,[s*.066,0,.006]),()=>chapa(o,(a,t)=>{const r=.012+t*(.052+.007*Math.cos(a*5)),z=.016-.020*t*t;return[Math.sin(a)*r*.95,Math.cos(a)*r*1.12,z,0,1];},{a0:-PI,a1:PI,nu:36,nv:6,borda:'c',fio:.0030,rel:(q,t)=>.0016*Math.cos(mix(-PI,PI,q)*10)*t}));o.esfera('latao',s*.084,0,.006,.008,{nu:9,nv:6,am:0});}));
    /* braçal fechado, com dobradiça e correia */
    C.peca('ante'+n,o=>o.com(eA,()=>{chapa(o,forma([[.022,0,0,.044,.046,.044,2.2],[.08,0,0,.049,.052,.050,2.2],[.155,0,0,.058,.060,.060,2.2],[.215,0,0,.062,.060,.064,2.2]]),{nu:36,nv:10,borda:'bc',fio:.0032,rel:(q,t)=>.0025*Math.exp(-((q-(s>0?.75:.25))**2)*420)+(s<0?amassa(.3,.6,.7,.07,.005)(q,t):0)});for(const y of[.075,.165])o.com(roda(PI/2,0,0,[0,y,0]),()=>o.anel('couro',.056+.05*(y-.06),.004,.014,26,{tom:.8}));}));
    /* manopla: punho largo, dorso e dedos em lâminas fechados no cabo */
    const f=V(s*q2,-q2,0),d=V(s*q2,q2,0),K=(u,v,w)=>[M[0]+f.x*u+d.x*v,M[1]+f.y*u+d.y*v,w];/* u dedos, v dorso, w polegar */
    C.peca('mao'+n,o=>{const e2=membro(M,B);o.com(e2,()=>chapa(o,forma([[-.018,0,0,.036,.042,.036,2.3],[.012,0,0,.040,.045,.040,2.3],[.050,0,0,.058,.060,.058,2.2],[.074,0,0,.068,.069,.068,2.2]]),{nu:34,nv:9,borda:'cb',fio:.0036,rel:(q,t)=>.003*abs(Math.sin(q*PI*6))*ss(.4,.9,t)}));
      const gr=(m,nu,nv,F,t)=>s<0?o.grade(m,nu,nv,(a,b)=>F(1-a,b),(a,b)=>[a,b],{tom:t}):o.grade(m,nu,nv,F,(a,b)=>[a,b],{tom:t});
      const PT=(a,b)=>{const u=mix(.010,.080,b),w=mix(-.046,.046,a);return K(u,.034+.014*Math.cos((a-.5)*PI)+.006*Math.sin(b*PI)-.010*b,w);};gr('placa',10,8,PT,1);for(const b of[0,.5,1])cordao(o,'placa',Array.from({length:11},(_,i)=>PT(i/10,b)),.0026,1.45);
      for(let i=0;i<4;i++){const w=.033-i*.0215,wd=.0098,R=.034+.002*(i===1||i===2);for(let k=0;k<4;k++){const a0=1.75-k*.98,a1=a0-1.08,FI=(a,b)=>{const an=mix(a0,a1,b),r=R+.0045*Math.cos((a-.5)*PI)+.0014*(1-b);return K(.090+Math.cos(an)*r*.95,.004+Math.sin(an)*r,w+(a-.5)*2*wd);};gr('placa',5,5,FI,1.05-.05*k);cordao(o,'placa',Array.from({length:6},(_,j)=>FI(j/5,1)),.0019,1.5,0,4);}const q=K(.090+Math.cos(1.62)*.040,.004+Math.sin(1.62)*(R+.006),w);o.esfera('latao',...q,.0056,{nu:7,nv:5,am:0});}
      /* polegar */for(let k=0;k<3;k++){const a=K(.030+k*.026,-.006-.012*k,.046+.004*k),b=K(.058+k*.026,-.020-.010*k,.049);o.tubo('placa',a,b,.0145-.0012*k,10,{r2:.0125-.0012*k,tom:1.05});}});}
  /* ===== pernas ===== */
  for(const[s,n]of[[1,'E'],[-1,'D']]){const c=OSSOS['coxa'+n][1],j=OSSOS['canela'+n][1],f=OSSOS['pe'+n][1],mC=membro(j,c),mK=membro(f,j);
    C.peca('coxa'+n,o=>o.com(mC,()=>{chapa(o,forma([[.050,0,0,.069,.072,.066,2.2],[.13,0,.002,.079,.084,.074,2.2],[.23,s*.002,.004,.090,.096,.082,2.2],[.315,s*.004,.004,.096,.100,.088,2.2]]),{a0:-2.05,a1:2.05,nu:44,nv:14,borda:'ced',fio:.0040,reb:[[.05,.25],[.95,.25],[.05,.75],[.95,.75]],rel:(q,t)=>.0045*Math.exp(-((q-.5)**2)*300)+(s>0?amassa(.35,.55,.7,.07,.008)(q,t):0)});for(const y of[.12,.25]){const r=.078+.05*(y-.1);const L=[];for(let i=0;i<=6;i++){const a=PI-1.15+i*2.3/6;L.push([Math.sin(a)*(r+.008),y,Math.cos(a)*(r+.002)]);}for(let i=0;i<6;i++)o.viga(L[i],L[i+1],.022,.004,{mat:'couro',tosco:.0005,up:[L[i][0],0,L[i][2]]});}}));
    /* joelheira com lâmina em cima e embaixo, asa para fora */
    C.peca('joe'+n,o=>o.com(new THREE.Matrix4().makeTranslation(...j).multiply(new THREE.Matrix4().extractRotation(mC)),()=>{for(const[y,r]of[[.050,.076],[-.052,.068]])chapa(o,forma([[y-.022,0,0,r,r+.003,r,2.1],[y+.022,0,0,r+.002,r+.005,r,2.1]]),{a0:-1.75,a1:1.75,nu:32,nv:4,borda:y>0?'c':'b',fio:.0028,reb:[[.04,.5],[.96,.5]]});
      chapa(o,forma([[-.046,0,.002,.068,.070,.06,2.1],[-.020,0,.006,.075,.086,.06,2,.004],[.004,0,.008,.078,.094,.06,2,.008],[.028,0,.006,.076,.086,.06,2,.004],[.050,0,.002,.072,.074,.06,2.1]]),{a0:-1.85,a1:1.85,nu:44,nv:14,borda:'bced',fio:.0038});
      o.com(roda(0,s*PI/2,0,[s*.076,.002,-.006]),()=>chapa(o,(a,t)=>{const r=.010+t*(.050+.010*Math.cos(a*2));return[Math.sin(a)*r,Math.cos(a)*r*1.15,.012-.014*t*t,0,1];},{a0:-PI,a1:PI,nu:32,nv:5,borda:'c',fio:.0030}));o.esfera('latao',s*.091,.002,-.006,.0075,{nu:9,nv:6,am:0});}));
    /* greva fechada, com a barriga da perna */
    C.peca('canela'+n,o=>o.com(mK,()=>{chapa(o,forma([[.010,0,-.004,.050,.052,.052,2.2],[.055,0,-.003,.047,.052,.050,2.2],[.13,0,-.004,.054,.060,.062,2.2],[.23,s*.002,-.008,.064,.066,.076,2.2],[.32,0,-.004,.064,.068,.070,2.2],[.372,0,0,.062,.066,.062,2.2]]),{nu:42,nv:18,borda:'bc',fio:.0036,rel:(q,t)=>.004*Math.exp(-((q-.5)**2)*420)+(s<0?amassa(.56,.5,.5,.05,.006)(q,t):0)});for(const[y,x,zf,zc]of[[.09,.0505,.0560,.0560],[.27,.0650,.0680,.0745]])chapa(o,forma([[y-.009,0,-.005,x+.004,zf+.004,zc+.004,2.2],[y+.009,0,-.005,x+.0045,zf+.0045,zc+.0045,2.2]]),{nu:36,nv:2,mat:'couro',tom:.75,borda:'',esp:.003});}));
    /* sapato de ferro: lâminas por cima, sola de couro */
    C.peca('pe'+n,o=>o.com(roda(0,s*.07,0,[f[0],0,f[2]]),()=>{const W=z=>mix(.046,.053,ss(-.06,.07,z))*(1-.62*ss(.10,.185,z)),HT=z=>mix(.098,.052,ss(-.02,.12,z))*(1-.42*ss(.12,.185,z));for(let i=6;i>=0;i--){const z0=-.028+i*.029,z1=z0+.036+(i===6?.006:0);chapa(o,(a,t)=>{const z=mix(z1,z0,t),w=W(z)+.0025*(6-i)*.4+(1-t)*.001,h=HT(z)+.0014*(6-i)+(1-t)*.0015,q=Math.sin(a),k=Math.cos(a);return[w*Math.sign(q)*abs(q)**.8,.012+h*max(0,k)**.75,z,q*.7,0];},{a0:-PI/2,a1:PI/2,nu:20,nv:3,fio:.0024,borda:'b',reb:i<6?[[.10,.5],[.90,.5]]:[],rb:.003});}
      /* bico fechado */o.esfera('placa',0,.026,.166,.024,{nu:14,nv:10,am:0,sy:.95,sz:1.0});
      /* calcanhar */chapa(o,(a,t)=>{const w=.047;return[Math.sin(a)*w,.012+t*.092,-.020+Math.cos(a)*(.052-.010*t),Math.sin(a),Math.cos(a)];},{a0:PI/2+.1,a1:3*PI/2-.1,nu:22,nv:6,borda:'c',fio:.0030});
      o.viga([0,.008,-.070],[0,.008,.165],.092,.016,{mat:'couro',tosco:.001,tom:.5,up:[1,0,0],afina:.35});}));}
  /* ===== espada ===== lâmina de 78 cm com canal, guarda reta, pomo de roda */
  {const M=OSSOS.maoD[1],g=[M[0]-q2*.09,M[1]-q2*.09],X=(x,y,z)=>[g[0]+x,g[1]+y,z];C.peca('espada',o=>{const w=.024,l=.80,z0=.088,pf=z=>{const t=(z-z0)/l,k=t>.86?(1-t)/.14:1;return[w*(1-.32*t)*mix(.04,1,Math.sqrt(max(0,k))),.0042*(1-.45*t)*mix(.3,1,k),t<.62?.0026*ss(.62,.5,t):0];};
    /* seção: fio, chanfro, canal */for(const s of[1,-1])o.grade('fio',8,34,(a,b)=>{const z=z0+l*(b<1?b:1),[W,T,C0]=pf(z),u=(1-a*2)*s,q=abs(u);let y=T*(1-q);if(q<.36)y=T*.72-C0*Math.cos(q/.36*PI/2);return X(u*W,s*max(.0002,y),z);},(a,b)=>[a,b],{at:(i,x,y,z)=>{const e=(z*37.3)%1;return[1+.3*(vn(z*60,1,3)-.5),0,0];}});
    o.viga(X(-.100,0,.079),X(.100,0,.079),.016,.016,{mat:'placa',tosco:.0004,ch:.004,tom:1.05});for(const s of[-1,1])o.esfera('placa',...X(s*.102,0,.079),.0105,{nu:9,nv:7,am:0,tom:1.2});
    o.tubo('couro',X(0,0,-.088),X(0,0,.072),.0128,10,{r2:.0142,tom:.6});for(let i=0;i<15;i++)o.com(roda(0,0,0,X(0,0,-.082+i*.0107)),()=>o.anel('couro',.0152,.004,.004,12,{tom:.9}));
    o.com(roda(0,0,0,X(0,0,-.112)),()=>o.com(roda(0,0,0),()=>{o.com(new THREE.Matrix4().makeRotationX(0),()=>o.torno('latao',0,-.010,0,[[0,0],[.016,.0],[.0255,.004],[.0265,.010],[.0255,.016],[.016,.020],[0,.020]],22,{tom:.8}));}));});}
  /* ===== escudo ===== tábuas curvas, borda de ferro, pintura raspada até a madeira */
  {const B=OSSOS.anteE[1],N=OSSOS.maoE[1],m=[mix(B[0],N[0],.62)+q2*.092,mix(B[1],N[1],.62)+q2*.092,.01];/* no repouso: +y local aponta para trás do antebraço; topo para +z */
   C.peca('escudo',o=>o.com(new THREE.Matrix4().makeBasis(V(-q2,q2,0),V(0,0,1),V(q2,q2,0)).setPosition(...m),()=>{/* x ao longo do antebraço, y para o polegar, z para fora */
    const larg=y=>y>.0?.275:.275*Math.sqrt(max(0,1-Math.pow(-y/.50,2.1))),curva=(x,y)=>.055*(1-(x/.29)**2)-.012*(y/.4)**2,Y0=-.50,Y1=.27,P=(a,b,e=0)=>{const y=mix(Y0,Y1,b),w=max(.004,larg(y)),x=(a*2-1)*w;return[x,y,curva(x,y)-.052+e];};
    /* gira 90°: o topo do escudo fica para cima quando o antebraço cruza o corpo */
    o.grade('tinta',44,46,(a,b)=>{const p=P(a,b,.007),k=((p[0]+.3)/.092)%1;p[2]-=.0022*(ss(.05,0,k)+ss(.95,1,k));return p;},(a,b)=>[a,b],{at:(i,x,y,z)=>[.9+.25*vn(x*9,y*30+z*4,3),0,0]});o.grade('madeira',20,20,(a,b)=>P(1-a,b,-.007),(a,b)=>[a,b],{tom:.55});
    const B2=[];for(let i=0;i<=24;i++)B2.push(P(0,1-i/24*.995));for(let i=24;i>=0;i--)B2.push(P(1,1-i/24*.995));for(let i=1;i<8;i++)B2.push(P(1-i/8,1));cordao(o,'placa',B2,.0095,1.0,1,7);
    for(let i=0;i<B2.length;i+=4){const q=B2[i];o.esfera('placa',q[0]*.955,q[1]*.97,curva(q[0]*.95,q[1])-.052+.0095,.0056,{nu:7,nv:5,am:0,tom:1.4});}
    /* umbo baixo e dois reforços */o.com(roda(PI/2,0,0,[0,-.02,curva(0,0)-.048]),()=>o.torno('placa',0,.004,0,[[.074,0],[.070,.007],[.050,.026],[.022,.038],[0,.040]],26,{tom:.95}));for(let i=0;i<8;i++){const a=i/8*2*PI;o.esfera('placa',Math.cos(a)*.063,-.02+Math.sin(a)*.063,.016,.005,{nu:7,nv:5,am:0,tom:1.4});}
    for(const x of[-.07,.09])o.viga([x,-.06,-.075],[x,.06,-.075],.030,.006,{mat:'couro',tosco:.0006,up:[0,0,1]});}));}

  /* ===== matérias ===== */
  const t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('cav-'+n,{c:t(a),n:t(a,'n'),...o});
  const junta=(m,cod,extra='')=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('cc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;',cod+'\ncc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;');if(extra)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+extra);};const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'+'+cod.length;return m;};
  const barro=`{float ba=smoothstep(.34,.0,vB.y+(n2-.5)*.26+(n4-.5)*.14);vec3 lm=vec3(.060,.043,.028)*(.6+.7*n4);cc=mix(cc,lm,ba*.90);gRu=mix(gRu,mix(.55,.92,n2),ba);gMe=mix(gMe,.0,ba);}`;
  const aco=`{float ed=clamp((vC.x-1.15)*2.2,0.,1.);float ri=smoothstep(.965,1.,mn(vB*vec3(310.,26.,120.)+n1*4.))*.8+smoothstep(.955,1.,mn(vB*vec3(40.,280.,90.)+9.))*.7;float fu=smoothstep(.50,.74,n1*.38+n2*.34+n4*.22+(1.-vC.y)*.40);
    vec3 a0=vec3(.225,.226,.230)*(.62+.62*n2)*(.85+.3*n4);a0=mix(a0,a0*1.75,clamp(ed+ri,0.,1.));cc=mix(a0*(.85+.5*lu),vec3(.135,.070,.036)*(.6+.8*n4),fu*.80*(1.-ed*.8));gRu=mix(mix(.36,.58,n2*.6+n4*.4),.24,ri*.6);gRu=mix(gRu,.86,fu*.85);gMe=mix(1.,.15,fu*.85);cc=mix(cc,vec3(.020,.018,.016),smoothstep(.55,.95,1.-vC.y)*.6);}`;
  const pa=n=>junta(mt(n,'ferro',{e:.45,ganho:1,sat:.2,rel:.22,metal:1,env:1}),aco+barro);
  const elos=(()=>{const n=256,mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c;},Hh=new Float32Array(n*n),K=8;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let h=0;const u=i/n*K,v=j/n*K;for(let r=-1;r<=K+1;r++)for(let c=-1;c<=K+1;c++){if((r+c)&1)continue;const dx=u-c,dy=(v-r)*1.0,d=H(dx,dy),q=1-abs(d-.86)/.26;if(q>0){const tl=.5+.5*Math.sin(Math.atan2(dy,dx)+(r&1?0:PI));h=max(h,Math.sqrt(q)*(.55+.45*tl));}}Hh[j*n+i]=h;}
    const c=mk(),d=mk(),gc=c.getContext('2d'),gd=d.getContext('2d'),ic=gc.createImageData(n,n),id=gd.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4,h=Hh[j*n+i],x=(Hh[j*n+(i+1)%n]-Hh[j*n+(i+n-1)%n])*2.2,y=(Hh[((j+1)%n)*n+i]-Hh[((j+n-1)%n)*n+i])*2.2,l=H(x,y,1),q=20+190*h;ic.data.set([q,q,q,255],k);id.data.set([128-127*x/l,128+127*y/l,128+127/l,255],k);}gc.putImageData(ic,0,0);gd.putImageData(id,0,0);return[c,d].map((x,i)=>{const t=new THREE.CanvasTexture(x);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.colorSpace=i?THREE.NoColorSpace:THREE.SRGBColorSpace;return t;});})();
  const M={placa:pa('placa'),
    fio:junta(mt('fio','ferro',{e:.35,ganho:1,sat:.1,rel:.12,metal:1,env:1.2}),`{float ri=smoothstep(.94,1.,mn(vB*vec3(90.,90.,420.)));cc=vec3(.42,.425,.435)*(.75+.35*n2)*(1.+ri*.6)*vC.x;gRu=mix(.20,.36,n4);float fu=smoothstep(.66,.84,n2*.6+n4*.4);cc=mix(cc,vec3(.13,.07,.04),fu*.6);gRu=mix(gRu,.8,fu*.7);gMe=1.-fu*.7;}`),
    latao:junta(mt('latao','ferro',{e:.4,ganho:1,sat:.2,rel:.2,metal:1,env:1}),`{float ve=smoothstep(.45,.75,n2*.6+n4*.4);cc=mix(vec3(.17,.12,.055),vec3(.055,.05,.034),ve)*(.8+.4*n4);gRu=mix(.34,.75,ve);gMe=mix(1.,.4,ve);float r=smoothstep(.90,1.,mn(vB*vec3(200.,60.,200.)));cc*=1.+r*1.2;}`),
    anel:junta(material('cav-anel',{c:elos[0],n:elos[1],e:.055,ganho:1,sat:0,rel:1.5,metal:1,env:1,ru:[.35,.55]}),`{float fu=smoothstep(.52,.75,n1*.5+n2*.5);float ho=smoothstep(.05,.35,lu);cc=mix(vec3(.012,.011,.010),mix(vec3(.26,.26,.265),vec3(.15,.085,.05),fu*.7),ho);gRu=mix(.95,mix(.34,.7,fu),ho);gMe=ho*(1.-fu*.5);}`+barro),
    la:junta(mt('la','feltro',{e:.30,ganho:.20,sat:.2,tinta:[1.05,.90,.66],rel:.9,modo:'pano',sujo:0}),barro),pano:junta(mt('pano','feltro',{e:.3,ganho:.11,sat:.2,rel:.8,modo:'pano',sujo:0}),barro),
    couro:junta(mt('couro','couro',{e:.30,ganho:.62,sat:.65,rel:.8,modo:'couro'}),barro),corda:mt('corda','canhamo',{e:.12,ganho:.55,sat:.5,rel:1,modo:'pano',sujo:0}),
    pele:mt('pele','couro',{e:.5,ganho:4.0,sat:.3,tinta:[1.08,.90,.78],rel:.3}),barba:mt('barba','feltro',{e:.12,ganho:.10,sat:.3,tinta:[1.1,.95,.8],rel:1.4,modo:'pano',sujo:0}),
    madeira:mt('madeira','tabua',{e:.7,ganho:.5,sat:.6,rel:.9}),
    /* vermelho morto, raspado até a madeira; um brasão que não se lê mais */
    tinta:junta(mt('tinta','tabua',{e:.55,ganho:.75,sat:.7,rel:1}),`{float r1=mn(vB*vec3(26.,26.,5.)),r2=mn(vB*vec3(9.,9.,60.)+3.),ra=smoothstep(.40,.60,n2*.35+r1*.40+r2*.30);vec3 ti=mix(vec3(.105,.022,.018),vec3(.055,.020,.018),n1)*(.7+.6*n4);cc=mix(ti,cc*vec3(.62,.55,.48),ra);gRu=mix(.55,.88,ra);float co=smoothstep(.93,1.,mn(vB*vec3(150.,150.,12.)+7.));cc*=1.-.75*co;}`),
    breu:new THREE.MeshBasicMaterial({color:0x020202})};
  C.fecha(M);C.raiz=V(0,.96,0);C.g.scale.setScalar(ESCALA);C.mats=M;return C;}

/* ---- pose ---- ver movimentos.js para o formato */
const mul=(a,b)=>a.clone().multiply(b),qe=a=>eul(a[0]*G,a[1]*G,a[2]*G),meio=(a,b,t=.5)=>a.clone().slerp(b,t),I4=new THREE.Quaternion();
export function poseC(C,p){C.zera();C.livre={};C.raiz=V(...p.bacia);let a=qe(p.rb);C.gira('bacia',a);for(const n of['lomba','peito','nuca','cabeca']){a=mul(a,qe(p[n]));C.gira(n,a);}
  C.gira('viseira',mul(a,eul(-p.vis[0]*G,0,0)));
  for(const[s,n]of[[1,'E'],[-1,'D']]){const f=p['pe'+n],Q=mul(eul(0,f[3]*G,0),eul(f[4]*G,0,0)),O=OSSOS['pe'+n][1],k=V(f[0],f[1],f[2]).add(V(0,O[1],0).applyQuaternion(Q)),j=f[3]*G,jo=p['joelho'+n];
    doisOssos(C,'coxa'+n,'canela'+n,'pe'+n,k,V(Math.sin(j)+jo[0],.1+jo[1],Math.cos(j)+jo[2]));C.gira('pe'+n,Q);C.gira('joe'+n,meio(C.rotDe('coxa'+n),C.rotDe('canela'+n)));
    /* escarcela: não entra na coxa, e não passa de 80 graus */const cx=C.rotDe('coxa'+n),rb=C.rotDe('bacia'),rel=mul(rb.clone().invert(),cx),fr=V(0,-1,0).applyQuaternion(rel),an=clamp(Math.atan2(fr.z,-fr.y),-.1,1.4);C.gira('esca'+n,mul(rb,eul(-max(0,an)*.86,0,0)));}
  /* braço da espada: a lâmina manda; os dedos seguem o antebraço */
  {const l=V(...p.lam).normalize(),m=V(...p.maoD);doisOssos(C,'bracoD','anteD','maoD',m,V(...p.poloD));const fo=V(-q2,-q2,0).applyQuaternion(C.rotDe('anteD')),dd=fo.addScaledVector(l,-fo.dot(l));if(dd.length()<.25)dd.addScaledVector(V(...p.poloD).multiplyScalar(-1),.4).addScaledVector(l,-dd.dot(l));C.gira('maoD',leva(V(0,0,1),V(-q2,-q2,0),l,dd.normalize()));}
  /* braço do escudo: o antebraço gira para a face olhar para onde interessa */
  {doisOssos(C,'bracoE','anteE','maoE',V(...p.maoE),V(...p.poloE));const e=C.rotDe('anteE'),ei=V(q2,-q2,0).applyQuaternion(e),at=V(q2,q2,0).applyQuaternion(e),al=V(...p.face);al.addScaledVector(ei,-al.dot(ei));if(al.length()>.05){al.normalize();const g=Math.atan2(at.clone().cross(al).dot(ei),at.dot(al));C.gira('anteE',mul(new THREE.Quaternion().setFromAxisAngle(ei,g),e));}C.gira('maoE',C.rotDe('anteE').clone());}
  for(const n of'ED'){C.gira('omb'+n,meio(C.rotDe('peito'),C.rotDe('braco'+n),.55));C.gira('cot'+n,meio(C.rotDe('braco'+n),C.rotDe('ante'+n)));}
  C.gira('escudo',C.rotDe('anteE').clone());C.gira('espada',C.rotDe('maoD').clone());
  return C;}
