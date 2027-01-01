/* Fauna comum de Barathrum: escultura do projeto, por campo de distância, sobre a anatomia de cada bicho. Nada foi baixado.
   Um esqueleto só para todo quadrúpede (30 ossos). Metros, tamanho real; olha para +z; a esquerda dele é +x.
   ferramentas/fauna.mjs esculpe, simplifica em três distâncias e grava assets/fauna/<bicho>.bin. */
import {THREE,volume,cone,ovo,vn,ss,mix,clamp} from '../chefes/corpo.js';
export {THREE,volume,cone,ovo,vn,ss,mix,clamp};
const PI=Math.PI,H=Math.hypot,{abs,max,min,sin,cos}=Math;
export const PATAS=['FE','FD','TE','TD'];
const PAI={bacia:null,lomba:'bacia',torax:'lomba',n1:'torax',n2:'n1',cabeca:'n2',queixo:'cabeca',orE:'cabeca',orD:'cabeca',rabo0:'bacia',rabo1:'rabo0',rabo2:'rabo1'};
/* O = {bacia:[y,z],...}; os de lado trazem [x,y,z] do lado esquerdo */
export const ossos=O=>{const o={};for(const k in PAI){const q=k==='orE'||k==='orD'?O.or:O[k];o[k]=[PAI[k],q.length===2?[0,...q]:[k==='orD'?-q[0]:q[0],q[1],q[2]]];}
  for(const[s,n]of[[1,'E'],[-1,'D']]){let p='torax';for(const k of['esc','braco','ante','canF','casF']){o[k+n]=[p,[s*O[k][0],O[k][1],O[k][2]]];p=k+n;}}
  for(const[s,n]of[[1,'E'],[-1,'D']]){let p='bacia';for(const k of['coxa','perna','canT','casT']){o[k+n]=[p,[s*O[k][0],O[k][1],O[k][2]]];p=k+n;}}return o;};
export const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25;};
const anel=(AN,z,c)=>{let i=0;while(i<AN.length-2&&z>AN[i+1][0])i++;const A=AN[max(0,i-1)],B=AN[i],C=AN[i+1],D=AN[min(AN.length-1,i+2)],t=clamp((z-B[0])/(C[0]-B[0]),0,1),a=A[c],b=B[c],e=C[c],d=D[c];return .5*(2*b+(e-a)*t+(2*a-5*b+4*e-d)*t*t+(3*b-a-3*e+d)*t*t*t);};
const tronco=(AN,a,b,E)=>(x,y,z)=>{const u=clamp(z,a,b),dz=z-u,dy=y-anel(AN,u,1),rx=max(.004,anel(AN,u,2)),cima=dy>0,ry=max(.004,anel(AN,u,cima?3:4)),e=cima?(E?E[0]:1.8):(E?E[1]:2.1),f=Math.pow(Math.pow(abs(x)/rx,e)+Math.pow(abs(dy)/ry,e),1/e),l=H(x,dy),d=f<1e-3?-min(rx,ry):l*(1-1/f);return dz===0?d:H(max(d,0),dz);};
const exato=L=>{const P=L.filter(p=>!p.menos),N=L.filter(p=>p.menos);return(x,y,z)=>{let d=9;for(const p of P)d=d>8?p.f(x,y,z):smin(d,p.f(x,y,z),p.k||.1);for(const p of N)d=-smin(-d,p.f(x,y,z),p.k||.05);return d;};};
/* boca: linha no plano do meio, do focinho para dentro; abaixo dela é queixo */
const fio=(P,y,z)=>{let m=9,s=0,la=0,A=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dy=b[0]-a[0],dz=b[1]-a[1],l=H(dy,dz),t=((y-a[0])*dy+(z-a[1])*dz)/l/l,q=clamp(t,0,1),e=H(y-a[0]-dy*q,z-a[1]-dz*q);if(e<m){m=e;s=(z-a[1])*dy-(y-a[0])*dz;la=A+l*(i===P.length-2?t:q);}A+=l;}return{d:m,s:s<0?-1:1,falta:A-la,total:A};};
const pele=(F,o,d,r)=>{for(let i=0;i<80;i++){const q=F(o[0]+d[0]*r,o[1]+d[1]*r,o[2]+d[2]*r);if(q<.0008)break;r-=max(.0008,min(q*.8,.03));if(r<0)return 0;}return r;};

/* ================= A CARNE DE TODO QUADRÚPEDE ================= T.O juntas, T.AN tronco, T.PE pescoço, T.M grossuras, T.pe tipo de pé */
const carne=T=>{const L=[],O=T.O,M=T.M,f=(b,F,k=.04,o={})=>L.push({b,f:F,k,...o}),q3=(a,b,t)=>[0,1,2].map(i=>mix(a[i],b[i],t));
  f('lomba',tronco(T.AN,T.AN[0][0],T.AN[T.AN.length-1][0],T.EX),.02,{tr:1});for(const c of T.dorso||[])f(c[0],cone([0,c[1],c[2]],[0,c[3],c[4]],c[5],c[6]),c[7]||.06);
  for(const[s,n]of[[1,'E'],[-1,'D']]){const p=q=>[s*q[0],q[1],q[2]],d=(q,x,y,z)=>[s*(q[0]+x),q[1]+y,q[2]+z],g=(a,b)=>Math.atan2(b[2]-a[2],a[1]-b[1]);
    {/* coxa: do quadril ao joelho, com a massa atrás */const a=O.coxa,b=O.perna,c=O.canT,e=O.casT,w=M.coxa,A=-g(a,b);
      const cl=H(b[1]-a[1],b[2]-a[2]);f('coxa'+n,ovo(d(q3(a,b,.22),w[3]||0,w[4]||0,w[5]||0),[w[0],cl*.62,w[1]],[A*.8,0,-s*.05]),M.k);
      f('coxa'+n,ovo(d(q3(a,b,.60),(w[3]||0)*.5,0,(w[5]||0)*.6-w[1]*.10),[w[0]*.84,cl*.50,w[1]*.74],[A,0,-s*.03]),M.k);
      if(M.isq)f('coxa'+n,ovo(d(q3(a,b,.45),M.isq[3]||0,M.isq[4]||0,-w[1]*.80),[M.isq[0],M.isq[1],M.isq[2]],[A*.10,0,0]),M.k);
      f('coxa'+n,cone(p(q3(a,b,.70)),p(b),w[2],M.perna[0]*.98),M.k*.7);
      /* perna, barriga da perna, tendão */
      f('perna'+n,cone(p(b),p(q3(b,c,.93)),M.perna[0],M.perna[1]),M.k*.7);f('perna'+n,ovo(d(q3(b,c,.30),0,0,-M.perna[0]*.35),[M.perna[0]*.88,H(c[1]-b[1],c[2]-b[2])*.36,M.perna[0]*1.18],[-g(b,c),0,0]),M.k*.7);
      f('perna'+n,cone(d(q3(b,c,.50),0,0,-M.perna[0]*.85),d(c,0,.012,-M.jar[2]*.72),M.perna[1]*.75,M.perna[1]*.55),M.k*.35);
      f('canT'+n,ovo(p(c),[M.jar[0],M.jar[1],M.jar[2]],[.15,0,0]),M.k*.35);f('canT'+n,cone(d(c,0,-M.jar[1]*.6,0),p(e),M.can[2],M.can[3]),M.k*.35);}
    {/* espádua, braço, antebraço, joelho da mão, canela */const a=O.esc,b=O.braco,c=O.ante,e=O.canF,h=O.casF,w=M.esp;
      f('esc'+n,ovo(d(q3(a,b,.52),w[3]||0,0,-w[2]*.25),[w[0],H(b[1]-a[1],b[2]-a[2])*.62,w[2]],[-g(a,b),0,-s*(w[4]??.10)]),M.k);
      f('braco'+n,cone(d(b,-.004,0,-M.braco[0]*.35),p(c),M.braco[0]*.86,M.braco[1]),M.k*1.1);f('braco'+n,ovo(d(q3(a,c,.70),0,0,-.004),[M.tri[0],M.tri[1],M.tri[2]],[.30,0,0]),M.k);
      f('ante'+n,ovo(d(c,0,.004,-M.braco[1]*.55),[M.braco[1]*.55,M.braco[1]*.8,M.braco[1]*.55]),M.k*.4);
      f('ante'+n,cone(d(c,0,-.005,.004),p(q3(c,e,.95)),M.ante[0],M.ante[1]),M.k*.6);f('ante'+n,ovo(d(q3(c,e,.27),.002,0,M.ante[0]*.18),[M.ante[0]*.92,H(e[1]-c[1],e[2]-c[2])*.34,M.ante[0]*1.12],[-g(c,e),0,0]),M.k*.5);
      f('canF'+n,ovo(p(e),[M.joe[0],M.joe[1],M.joe[2]]),M.k*.35);f('canF'+n,cone(d(e,0,-M.joe[1]*.5,0),p(h),M.can[0],M.can[1]),M.k*.35);}
    pes[T.pe](T,L,f,s,n);}
  /* pescoço em anéis deitados no rumo dele */
  for(let i=0;i<T.PE.length-1;i++){const A=T.PE[i],B=T.PE[i+1],a=Math.atan2(B[1]-A[1],B[0]-A[0]);for(let j=0;j<4;j++){const u=(j+.5)/4,l=k=>mix(A[k],B[k],u);f(A[4],ovo([0,l(0),l(1)],[l(2),H(B[0]-A[0],B[1]-A[1])*.42,l(3)],[a,0,0]),T.kp||.05);}}
  const R=T.RB,c=['rabo0','rabo1','rabo2'].map(k=>[0,...O[k]]).concat([[0,...T.rf]]);for(let i=0;i<3;i++)f('rabo'+i,cone(c[i],c[i+1],R[i],R[i+1]),.02);
  T.cara(T,L,f);return L;};

/* ================= PÉS ================= */
const pes={
 /* quatro dedos e almofada */dedos(T,L,f,s,n){const P=T.P;for(const[c,o]of[['casF',T.O.casF],['casT',T.O.casT]]){const b=c+n,x=o[0],z=o[2],w=P[0]*(c==='casT'?.92:1),l=P[1],h=o[1];f(b,ovo([s*x,h*.86,z+l*.12],[w*.92,h*.62,l*.55]),.014);for(let i=0;i<4;i++){const u=(i-1.5)/1.5,X=s*(x+u*w*.74),z1=z+l*(.78-abs(u)*.24);f(b,cone([X,h*.80,z+l*.25],[X+s*u*.003,h*.55,z1],w*.36,w*.33),.006);f(b,cone([X+s*u*.003,h*.55,z1],[X+s*u*.004,h*.30,z1+l*.16],w*.33,w*.28),.005);}L.push({b,menos:1,k:.004,f:(x,y)=>y-.001});}
   f('canF'+n,cone([s*(T.O.casF[0]-T.M.can[1]*.9),T.O.casF[1]*2.2,T.O.casF[2]-.002],[s*(T.O.casF[0]-T.M.can[1]*1.1),T.O.casF[1]*1.6,T.O.casF[2]+.012],P[0]*.26,P[0]*.20),.008);},
 /* casco fendido: boleto, quartela, duas unhas e as esporas atrás. As unhas são peça dura, à parte */casco2(T,L,f,s,n){const P=T.P;for(const[c,o]of[['casF',T.O.casF],['casT',T.O.casT]]){const b=c+n,p=(x,y,z)=>[s*(o[0]+x),y,o[2]+z];f(b,ovo(p(0,o[1],0),[P[0]*.95,P[0]*1.05,P[0]*1.05]),.012);for(const e of[-1,1]){f(b,cone(p(e*P[0]*.42,o[1]*.86,.004),p(e*P[0]*.52,P[2]*.95,P[1]*.42),P[0]*.60,P[0]*.58),.010);f(b,cone(p(e*P[0]*.62,o[1]*.92,-P[0]*.95),p(e*P[0]*.66,o[1]*.62,-P[0]*1.25),P[0]*.26,P[0]*.20),.006);}}},
 /* casco inteiro */casco1(T,L,f,s,n){const P=T.P;for(const[c,o]of[['casF',T.O.casF],['casT',T.O.casT]]){const b=c+n,p=(x,y,z)=>[s*(o[0]+x),y,o[2]+z];f(b,ovo(p(0,o[1],0),[P[0]*.90,P[0]*1.0,P[0]*1.02]),.014);f(b,cone(p(0,o[1]*.90,.004),p(0,P[2],P[1]*.40),P[0]*.72,P[0]*.86),.012);}},
 /* lebre: mão pequena, pé comprido inteiro no chão */lebre(T,L,f,s,n){const F=T.O.casF,K=T.O.canT,E=T.O.casT,P=T.P;f('casF'+n,cone([s*F[0],F[1]*.9,F[2]-.002],[s*F[0],F[1]*.55,F[2]+P[1]*.7],P[0]*.95,P[0]*.78),.006);f('canT'+n,cone([s*K[0],K[1]*.9,K[2]],[s*E[0],E[1]*1.02,E[2]],P[0]*1.05,P[0]*1.12),.008);f('casT'+n,cone([s*E[0],E[1],E[2]],[s*E[0],E[1]*.72,E[2]+P[1]*1.1],P[0]*1.12,P[0]*.82),.006);for(const b of['casF'+n,'canT'+n,'casT'+n])L.push({b,menos:1,k:.003,f:(x,y)=>y-.0008});}};
/* tira um bicho de outro: tudo cresce junto, e o que muda vem em o */
export const deriva=(T,k,o={})=>{const m=v=>Array.isArray(v)?v.map(m):typeof v==='number'?v*k:v,r={...T};for(const c of['AN','P','RB','rf','caixa','corta','mole','H'])r[c]=m(T[c]);r.O=Object.fromEntries(Object.entries(T.O).map(([n,v])=>[n,m(v)]));r.M=Object.fromEntries(Object.entries(T.M).map(([n,v])=>[n,n==='esp'?v.map((q,i)=>i===4?q:q*k):m(v)]));r.PE=T.PE.map(l=>l.map(m));r.dorso=(T.dorso||[]).map(l=>l.map(m));r.cab=[T.cab[0]*k,T.cab[1]*k,T.cab[2]];r.ec=(T.ec||1)*k;r.st=T.st*Math.max(.62,Math.sqrt(k));r.kp=(T.kp||.05)*k;r.ao=[.02,.05,.12].map(v=>v*k);r.fenda=max(.0028,(T.fenda||.0045)*k);r.goela=T.goela.map(v=>v*k);
  for(const c in o){const v=o[c];if(c==='O'||c==='M')r[c]={...r[c],...v};else r[c]=v;}return r;};
/* moldura da cabeça: w lado, s da nuca ao focinho, n para fora da testa */
export const moldura=T=>{const[y,z,a]=T.cab,S=sin(a),K=cos(a),e=T.ec||1,l=T.ew||1,c=T.es||1;return(w,s,n)=>[w*e*l,y+(K*n-S*s*c)*e,z+(K*s*c+S*n)*e];};/* ec tamanho, ew largura, es comprimento */
export const cabeca=(T,L,f)=>{const h=moldura(T),g=T.cab[2],E=T.ec||1,R=r=>[r[0]*E*(T.ew||1),r[1]*E,r[2]*E];return{h,o:(b,c,r,k=.02,e=0,ey=0)=>f(b,ovo(h(...c),R(r),[g+e,ey,0]),k*E),c:(b,p,q,r1,r2,k=.02)=>f(b,cone(h(...p),h(...q),r1*E,r2*E),k*E),fora:(b,c,r,k=.01,e=0,ey=0)=>L.push({b,menos:1,k,f:ovo(h(...c),R(r),[g+e,ey,0])}),dois:F=>{for(const s of[1,-1])F(s,s>0?'orE':'orD');}};};
/* ================= PEÇAS DURAS E OLHOS ================= cada peça entra com cor e brilho próprios */
export class Pecas{constructor(){this.P=[];this.N=[];this.S=[];this.W=[];this.K=[];this.A=[];this.I=[];this.n=0;}
  grade(o,nu,nv,F,cor,A,ref=null){const i0=this.n,p=[];for(let v=0;v<=nv;v++)for(let u=0;u<=nu;u++)p.push(F(u/nu,v/nv));const N=p.map(()=>[0,0,0]),I=[];for(let v=0;v<nv;v++)for(let u=0;u<nu;u++){const a=v*(nu+1)+u,b=a+1,c=a+nu+1,d=c+1;for(const t of[[a,c,b],[b,c,d]]){const[x,y,z]=t.map(i=>p[i]),e=[0,1,2].map(i=>y[i]-x[i]),g=[0,1,2].map(i=>z[i]-x[i]),m=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]];if(H(...m)<1e-13)continue;for(const i of t)for(let c=0;c<3;c++)N[i][c]+=m[c];I.push(...t);}}
    for(let v=0;v<=nv;v++){const a=v*(nu+1),b=a+nu;if(H(p[a][0]-p[b][0],p[a][1]-p[b][1],p[a][2]-p[b][2])<1e-6)for(let c=0;c<3;c++)N[a][c]=N[b][c]=N[a][c]+N[b][c];}
    /* a normal aponta sempre para fora: peça espelhada saía escura */{let t=0;for(let v=0;v<=nv;v++){const a=v*(nu+1),c=[0,1,2].map(i=>{let q=0;for(let u=0;u<nu;u++)q+=p[a+u][i];return q/nu;});for(let u=0;u<nu;u++)for(let i=0;i<3;i++)t+=N[a+u][i]*(ref?ref[i]*1e-2:p[a+u][i]-c[i]);}if(t<0)for(const n of N)for(let i=0;i<3;i++)n[i]=-n[i];}
    p.forEach((q,i)=>{const l=H(...N[i])||1,k=cor(i%(nu+1)/nu,Math.floor(i/(nu+1))/nv,q);this.P.push(...q);this.N.push(N[i][0]/l,N[i][1]/l,N[i][2]/l);this.S.push(...(Array.isArray(o)?o[0]:[o,0,0,0]));this.W.push(...(Array.isArray(o)?o[1]:[1,0,0,0]));this.K.push(...k);this.A.push(...A);});for(const i of I)this.I.push(i+i0);this.n+=p.length;}
  esfera(o,c,r,cor,A,nu=12,nv=8,ax=[0,1,0]){const d=new THREE.Vector3(...ax).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d),v=new THREE.Vector3(),R=Array.isArray(r)?r:[r,r,r];this.grade(o,nu,nv,(s,t)=>{const a=s*2*PI,b=t*PI;v.set(sin(b)*sin(a),cos(b),sin(b)*cos(a)).applyQuaternion(q);return[c[0]+v.x*R[0],c[1]+v.y*R[1],c[2]+v.z*R[2]];},(s,t)=>cor(t*PI),A);}
  ponta(o,b,d,l,r,cor,A,{cu=0,n=7,m=4,ch=1}={}){const D=new THREE.Vector3(...d).normalize(),up=abs(D.z)>.9?new THREE.Vector3(0,1,0):new THREE.Vector3(0,0,1),X=up.clone().cross(D).normalize(),Z=X.clone().cross(D);this.grade(o,n,m,(s,t)=>{const a=s*2*PI,q=r*Math.pow(1-t,.7)+.0002,k=l*t,e=-cu*l*t*t;return[0,1,2].map(i=>b[i]+D.getComponent(i)*k+X.getComponent(i)*cos(a)*q*ch+Z.getComponent(i)*(sin(a)*q+e));},(s,t)=>cor(t),A);}
  tubo(o,P,r,cor,A,{n=8,m=20,quina=0}={}){const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),F=c.computeFrenetFrames(m);this.grade(o,n,m,(s,t)=>{const i=Math.round(t*m),p=c.getPointAt(t),a=s*2*PI,R=(typeof r==='function'?r(t):mix(r[0],r[1],t))*(1+quina*cos(3*a)),N=F.normals[i],B=F.binormals[i];return[p.x+(N.x*cos(a)+B.x*sin(a))*R,p.y+(N.y*cos(a)+B.y*sin(a))*R,p.z+(N.z*cos(a)+B.z*sin(a))*R];},(s,t,q)=>cor(t,s,q),A);}}
/* orelha: folha curva de duas faces. b base, t ponta, w meia largura, frente = para onde a concha abre, fecha = quanto a base se enrola, abre = quanto a ponta */
const LANCA=u=>Math.pow(clamp(1-u,0,1),.60)*(.86+.50*sin(PI*min(1,u*1.3))),FOLHA=u=>Math.pow(clamp(sin(PI*(.17+.83*u)),0,1),.8);
export const orelhas=(T,X,id,{b,t,w,frente=[.35,.1,1],fecha=2.5,abre=.7,perf='lanca',cai=0,tras=0,fora,dentro,nu=8,nv=9,so=0})=>{const pf=perf==='lanca'?LANCA:FOLHA;for(const[s,n]of[[1,'orE'],[-1,'orD']]){if(so&&so!==s)continue;const B=[s*b[0],b[1],b[2]],D=[s*t[0]-B[0],t[1]-B[1],t[2]-B[2]],l=H(...D),d=D.map(v=>v/l),fr=[s*frente[0],frente[1],frente[2]],q=fr[0]*d[0]+fr[1]*d[1]+fr[2]*d[2],N0=fr.map((v,i)=>v-q*d[i]),nl=H(...N0),N=N0.map(v=>v/nl),Q=[d[1]*N[2]-d[2]*N[1],d[2]*N[0]-d[0]*N[2],d[0]*N[1]-d[1]*N[0]];
  for(const lado of[0,1]){const F=(u0,v0)=>{const u=v0,v=(lado?u0:1-u0)*2-1,A=mix(fecha,abre,Math.pow(u,.55)),W=max(.0008,w*pf(u)),r=W/max(.05,A)*1.5,a=v*A*.75,e=lado?0:-w*(.03+(.18-.10*u)*(1-v*v)),o=r*(1-cos(a))-W*.25+e-tras*u*u*l,x=r*sin(a),k=l*u;return[0,1,2].map(i=>B[i]+d[i]*k+Q[i]*x+N[i]*o-(i===1?cai*u*u*l:0));};
    X.grade(id[n],nu,nv,F,(u,v)=>(lado?dentro:fora)(v,u*2-1),[lado?190:245,lado?120:200,225,0],lado?N:N.map(v=>-v));}}};
/* olho: pupila, íris e a beira escura, na mesma bola */
export const olhos=(T,X,id)=>{const h=moldura(T),o=T.olho;for(const s of[1,-1]){const c=h(s*o.w,o.s,o.n),ax=[s*1,o.sobe??.16,o.frente??.42];X.esfera(id.cabeca,c,o.r*(T.ec||1),a=>a<(o.pup??.42)?[.006,.005,.005]:a<(o.iris??.92)?o.cor.map(v=>v*mix(1,.55,(a-.42)/.5)):[.012,.010,.009],[255,0,14,40],12,9,ax);}};
/* unhas fendidas */
export const cascos=(T,X,id,cor)=>{const P=T.P;for(const[s,n]of[[1,'E'],[-1,'D']])for(const[c,o]of[['casF',T.O.casF],['casT',T.O.casT]]){const L=T.pe==='casco1'?[[0,1.02,1.15]]:[[-1,.56,1.15],[1,.56,1.15]];for(const[e,w,k]of L)X.grade(id[c+n],T.pe==='casco1'?14:9,4,(u,t)=>{const a=u*2*PI,r=P[0]*mix(1.02,.86,t),z=sin(a),x=cos(a);return[s*o[0]+e*P[0]*.54+x*r*w,mix(.001,P[2]*1.25,t),o[2]+P[1]*(.30+.12*(1-t))+z*r*k*(z>0?mix(1.55,1.0,t):.95)-(z>0?0:0)];},(u,t)=>cor.map(v=>v*mix(.7,1.15,t)),[235,0,130,0]);}};

/* ================= PELO ================= tufos: cinco pontos, três faces. T.pelo(x,y,z,n,i) → {d chance, l comprimento, w largura, em quanto levanta, F rumo, cai} */
export const pelo=(T,b,N,{larg=1,so=1}={})=>{let sd=77+T.semente;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},o={P:[],N:[],S:[],W:[],K:[],A:[],I:[],n:0},F=new THREE.Vector3(),n=new THREE.Vector3(),e=new THREE.Vector3();let k=0,g=0;
  while(k<N&&g++<N*160){const i=r()*b.n|0,x=b.P[i*3],y=b.P[i*3+1],z=b.P[i*3+2];n.set(b.N[i*3],b.N[i*3+1],b.N[i*3+2]);const q=T.pelo(x,y,z,n,b.o[b.S[i*4]],r);if(!q||r()>q.d)continue;k++;
    F.set(...q.F).normalize();if(n.z>.35)F.y-=(n.z-.35)*3;F.normalize();F.x+=(r()-.5)*.30;F.y+=(r()-.5)*.22;F.z+=(r()-.5)*.22;F.addScaledVector(n,-F.dot(n)).normalize().addScaledVector(n,q.em*(.6+.8*r())).normalize();e.copy(F).cross(n).normalize();const w=q.w*(.65+.8*r())*larg,l=q.l*(.6+.75*r()),cai=q.cai??.15,q0=o.n,tom=.80+.42*r(),K=[b.K[i*3],b.K[i*3+1],b.K[i*3+2]],pt=(u,s)=>[x+F.x*l*u+e.x*w*s*(1-u*.7)-n.x*.002,y+F.y*l*u+e.y*w*s*(1-u*.7)-n.y*.002-cai*l*u*u,z+F.z*l*u+e.z*w*s*(1-u*.7)-n.z*.002];
    for(const[u,s]of[[0,-1],[0,1],[.55,-1],[.55,1],[1,0]]){o.P.push(...pt(u,s));o.N.push(n.x,n.y,n.z);for(let c=0;c<4;c++){o.S.push(b.S[i*4+c]);o.W.push(b.W[i*4+c]);}const c=tom*mix(q.raiz??.62,q.ponta??1.28,u);o.K.push(...K.map(v=>v*c));o.A.push(mix(b.A[i*4],255,.35*u),255,b.A[i*4+2],0);o.n++;}
    o.I.push(q0,q0+1,q0+3,q0,q0+3,q0+2,q0+2,q0+3,q0+4);}return o;};

/* ================= ESCULPIR ================= devolve a pele em malha fina, com peso, cor e sombra de contato */
export const esculpe=(T,{st=T.st}={})=>{const O=ossos(T.O),nomes=Object.keys(O),id=Object.fromEntries(nomes.map((n,i)=>[n,i])),L=carne(T),P=T.boca?T.boca(moldura(T)):null;
  L.sort((a,b)=>(a.menos||0)-(b.menos||0));
  if(P){const th=T.fenda||.0045;L.push({b:'cabeca',menos:1,k:.004,fenda:1,f:(x,y,z)=>{const q=fio(P,y,z);return q.d-th*ss(-.004,.03,q.falta+.004);}});for(let i=0;i<P.length-1;i++)L.push({b:'cabeca',menos:1,k:.006,fenda:1,f:cone([0,...P[i]],[0,...P[i+1]],T.goela[i],T.goela[i+1])});}
  const rel=T.relevo,v=volume({L,a:T.caixa[0],b:T.caixa[1],st,alcance:T.alcance||.12,relevo:rel}),n=v.P.length/3,b={n,P:v.P,N:Array.from(v.N),I:v.I,S:new Array(n*4).fill(0),W:new Array(n*4).fill(0),K:new Array(n*3),A:new Array(n*4)},mole=T.mole||.022,pos=L.filter(p=>!p.menos),[z0,z1]=T.corta,e=(z1-z0)*.9;
  const F=exato(L),nv=new THREE.Vector3();b.o=nomes;
  for(let i=0;i<n;i++){const x=b.P[i*3],y=b.P[i*3+1],z=b.P[i*3+2],d=new Map();for(const p of pos){let q=p.f(x,y,z);const o=d.get(p.b);/* o rabo não arrasta a garupa */if(p.b==='rabo0')q+=max(0,z-T.O.rabo0[1]+.015)*1.6;if(o===undefined||q<o)d.set(p.b,q);}
    let l=[...d].sort((a,c)=>a[1]-c[1]).slice(0,5);const d0=l[0][1],w=new Map(),so=(k,q)=>q>0&&w.set(k,(w.get(k)||0)+q);for(const[k,q]of l){const p=Math.exp(-(q-d0)/mole);if(k==='lomba'){const a=ss(z0+.02,z0-e,z),c=ss(z0,z1+.05,z);so('bacia',p*a);so('torax',p*c);so('lomba',p*max(0,1-a-c));}else so(k,p);}
    if(P&&z>P[P.length-1][1]-.03){const q=fio(P,y,z);if(q.falta>0&&q.d<.12){const k=ss(0,.03,q.falta),mau=q.s>0?'queixo':'cabeca',bom=q.s>0?'cabeca':'queixo',c=w.get(mau)||0;if(c){w.set(mau,c*(1-k));so(bom,c*k);}}}
    const r=[...w].sort((p,q)=>q[1]-p[1]).slice(0,4),s=r.reduce((p,q)=>p+q[1],0)||1;r.forEach((q,c)=>{b.S[i*4+c]=id[q[0]];b.W[i*4+c]=q[1]/s;});
    const nx=b.N[i*3],ny=b.N[i*3+1],nz=b.N[i*3+2];let ao=1;for(const h of T.ao||[.02,.05,.12])ao=min(ao,1-.72*(1-clamp((v.campo(x+nx*h,y+ny*h,z+nz*h)+.006)/h,0,1)));
    nv.set(nx,ny,nz);const c=T.cor(x,y,z,nv,nomes[b.S[i*4]],P?fio(P,y,z):null);b.K[i*3]=c[0];b.K[i*3+1]=c[1];b.K[i*3+2]=c[2];b.A[i*4]=clamp(ao,.15,1)*255;b.A[i*4+1]=(c[3]??1)*255;b.A[i*4+2]=(c[4]??.85)*255;b.A[i*4+3]=(c[5]??0)*255;}
  return{b,O,nomes,id,F,P,campo:v.campo,L};};
export const util={anel,tronco,exato,fio,pele,moldura};
