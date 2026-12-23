/* A planta: níveis, muralha, ruas e lotes. É a fonte única: o desenho em SVG e a cidade em 3D leem daqui.
   u segue o vale (de quem chega para dentro), v vai à direita. Alturas em metros sobre H0 (80 m), o chão de hoje. */
import {rnd,ss,mix} from './kit.js';
export const N={t1:2.4,t2:4.8,t3:8.2,bas:8.71};
export const PORTA={u:-75,v:3,tr:3.9,tv:6.6};
export const MURO=[[-75,-44],[-60,-62],[-20,-76],[30,-80],[90,-73],[135,-58],[163,-30],[163,32],[135,60],[85,74],[30,80],[-25,74],[-62,60],[-75,42]];
export const VIA={l:9,grupos:[-62,-52,-42,-32,-22],n:4,esp:.12,pis:.8};
export const vc=u=>u<-70||u>-18?0:-4.5*Math.pow(Math.sin(Math.PI*(u+70)/52),2);
export const T1={u0:-18,u1:26,v0:-30,v1:32},T2={u0:26,u1:56.4,v0:-38,v1:38},T3={u0:56.4,u1:150,v0:-40,v1:46};
export const E1={u:18.1,v:3,l:20,n:7,pis:.42,pat:2},E2={u:46,v:-10,l:18,n:10,pis:.42,pat:2};
export const BAS={v:-10,u0:79,vaos:11,p:4.4,a:6.2,b:12.2,cru:13,ap:5.6};BAS.u1=BAS.u0+BAS.vaos*BAS.p;BAS.u2=BAS.u1+BAS.cru;
export const ATR={u0:83,u1:119,v0:5,v1:39,g:4.2},SINO={u:80,v:-28.5,l:6.4,h:31},COFRE={u:131,v:22,l:9,h:19},NINFEU={u:26,v0:-29,v1:-9},TEATRO={u:26,v:23.5,r:8.6};
export const AQ={u:31.5,v0:-9,v1:-82,h:12.4,p:5.2};
/* fora da muralha o aqueduto vira para o lado da estrada e passa sobre a Vinha de Baixo (aprovado em 22/12/2026) */
export const AQF=[[31,-82],[8,-112],[-46,-142],[-120,-160],[-210,-168],[-300,-196],[-420,-262]];
export const hv=u=>{let h=0;for(const g of VIA.grupos){const k=Math.max(0,Math.min(VIA.n,Math.ceil((u-g)/VIA.pis)));h+=k*VIA.esp;}return h;};
export const lado=u=>u<-18?mix(0,2.4,ss(-68,-18,u)):2.4+(N.t3-2.4)*ss(14,84,u);
export const dentro=(u,v,P=MURO)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>v)!==(b[1]>v)&&u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
export const dMuro=(u,v)=>{let m=1e9;for(let i=0,j=MURO.length-1;i<MURO.length;j=i++){const a=MURO[j],b=MURO[i],x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((u-a[0])*x+(v-a[1])*y)/(x*x+y*y)));m=Math.min(m,Math.hypot(u-a[0]-x*t,v-a[1]-y*t));}return m;};
export const RUAS=[{n:'Rua dos Copistas',l:4,p:[[-67,-11],[-52,-25],[-32,-37],[-6,-43],[14,-46],[24,-50],[40,-52],[62,-52],[88,-55],[112,-51],[134,-41],[150,-22]]},
 {n:'Rua do Bronze',l:3.4,p:[[-58,-41],[-38,-55],[-10,-62],[16,-64],[24,-65],[44,-66],[72,-63],[98,-62]]},
 {n:'Rua das Balanças',l:4,p:[[-67,12],[-54,26],[-34,40],[-8,46],[18,48],[40,51],[66,55],[92,54],[118,49],[136,36],[152,16]]},
 {n:'Rua do Cinzel',l:3.4,p:[[-58,42],[-38,56],[-8,62],[24,66],[52,66],[84,63]]},
 {n:'Ladeira da Cera',l:3,p:[[-46,-22],[-38,-10]]},{n:'Beco dos Fiados',l:3,p:[[-46,22],[-36,8]]}];
const R=rnd(1907),r_=(a,b)=>a+(b-a)*R();
export const CASAS=[];
const cantos=(c,m=0)=>{const s=Math.sin(c.ry),k=Math.cos(c.ry);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const x=a*(c.w/2+m),z=b*(c.d/2+m);return[c.u+x*k+z*s,c.v-x*s+z*k];});};export{cantos};
const sat=(A,B)=>{for(const P of[A,B])for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],n=[b[1]-a[1],a[0]-b[0]];let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const q of A){const d=q[0]*n[0]+q[1]*n[1];a0=Math.min(a0,d);a1=Math.max(a1,d);}for(const q of B){const d=q[0]*n[0]+q[1]*n[1];b0=Math.min(b0,d);b1=Math.max(b1,d);}if(a1<=b0||b1<=a0)return false;}return true;};
const ret=(u0,u1,v0,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const CIVIS=[ret(T1.u0-1,T1.u1,T1.v0-9.5,T1.v1+9.5),ret(26,57,-41,42),ret(56,152,-42,48),ret(AQ.u-3,AQ.u+3,-82,-28)];
const naRua=(P)=>{for(const r of RUAS)for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*r.l/2*.86,ny=(b[0]-a[0])/l*r.l/2*.86;if(sat(P,[[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]]))return true;}
  for(let u=-72;u<-18;u+=4){const c=vc(u+2);if(sat(P,ret(u,u+4,c-VIA.l/2-1.7,c+VIA.l/2+1.7)))return true;}return false;};
const tenta=(c)=>{const P=cantos(c,.05);for(const q of P)if(!dentro(...q)||dMuro(...q)<4.6)return false;for(const z of CIVIS)if(sat(P,z))return false;if(naRua(P))return false;for(const o of CASAS)if(sat(P,cantos(o)))return false;c.y=Math.min(...P.map(q=>lado(q[0])));c.via&&(c.y=hv(c.u-c.w/2));CASAS.push(c);return true;};
/* via triunfal: casas de comércio com loja em arco, uma encostada na outra, acompanhando a curva */
for(const s of[-1,1]){let u=-65.5;while(u<-20){const w=r_(7.2,10),um=u+w/2,d=r_(9,11.5),dv=(vc(um+1)-vc(um-1))/2,ry=(s>0?Math.PI:0)-Math.atan(dv);if(um+w/2>-18.4)break;
   tenta({via:1,u:um,v:vc(um)+s*(VIA.l/2+2.0+d/2+Math.abs(dv)*w/2),w:w-.1,d,h:r_(7.6,11.5),ry,loja:1});u+=w+.05;}}
/* ruas estreitas: os dois lados, viradas para a rua */
for(const r of RUAS)for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l;for(const s of[-1,1]){let t=.6;while(t<l-3){const w=r_(6.6,10.5);let ok=false;for(const d of[r_(8,11),7.4,6]){const o=r.l/2+.35+d/2,m=t+w/2;if(m+w/2>l+1.5)break;ok=tenta({u:a[0]+tx*m-ty*s*o,v:a[1]+ty*m+tx*s*o,w,d,h:r_(5.8,10.6),ry:Math.atan2(ty*s,-tx*s)+0,loja:R()<.6?1:0,frente:[ty*s,-tx*s]});if(ok)break;}t+=ok?w+.12:1.2;}}}
/* a frente (+z local) olha para a rua */
for(const c of CASAS)if(c.frente)c.ry=Math.atan2(c.frente[0],c.frente[1]);
