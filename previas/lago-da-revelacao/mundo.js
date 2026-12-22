/* Geografia do Lago da Revelação, sem gráficos: a mesma conta desenha o chão e, na fase 2, segura o pé.
   Metros. Água em y=0. A praia do afogado fica na origem; o lago corre para -z. */
export const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
export const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const hs=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296;};
export const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v);};
export const fb=(x,z,o=4)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){s+=a*vn(x,z);t+=a;a*=.5;const y=x*1.6+z*1.2;z=-x*1.2+z*1.6;x=y+17.3;}return s/t;};
const crista=(x,z,o=5)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){const n=1-Math.abs(vn(x,z)*2-1);s+=a*n*n;t+=a;a*=.5;const y=x*1.6+z*1.2;z=-x*1.2+z*1.6;x=y+9.1;}return s/t;};
const curva=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<P[i][0]){const t=(v-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t*t*(3-2*t));}return P[P.length-1][1];};
/* meia largura do lago para cada lado, pela distância à praia */
const LE=[[0,21],[40,29],[95,50],[200,102],[350,112],[700,96],[1100,150],[1700,60]],LD=[[0,24],[35,46],[70,72],[200,92],[380,88],[700,150],[1100,120],[1700,170]];
export const PROM={x:29,z:-76,x1:88,z1:-96,alt:8.6},ILHOTA={x:-60,z:-200,r:12};
export const margemE=z=>-(curva(LE,-z)+(fb(z*.045,3.3,3)-.5)*22*ss(8,60,-z)+(vn(z*.31,8)-.5)*3),margemD=z=>curva(LD,-z)+(fb(z*.05,9.7,3)-.5)*20*ss(8,60,-z)+(vn(z*.33,4)-.5)*3;
export const beira=x=>-5.6+(fb(x*.09,1.7,3)-.5)*5-ss(9,26,Math.abs(x+1))*5;
const smax=(a,b,k)=>{const h=clamp(.5+.5*(a-b)/k,0,1);return mix(b,a,h)+k*h*(1-h);};
const encosta=(d,x,z)=>{if(d<0)return Math.max(-34,d*.62-.1+(vn(x*.4,z*.4)-.5)*.5);const r=crista(x*.0065+3,z*.0065,5),m=fb(x*.031,z*.031,4)-.5;
 const base=d<70?d*.74:51.8+(d-70)*(d<330?.66:.1);return base*(.62+.62*r)+m*ss(0,26,d)*15+(crista(x*.06,z*.06,3)-.5)*ss(1,14,d)*4.6+(fb(x*.35,z*.35,3)-.5)*ss(.2,5,d)*1.7;};
const segm=(x,z,A)=>{const dx=A.x1-A.x,dz=A.z1-A.z,t=clamp(((x-A.x)*dx+(z-A.z)*dz)/(dx*dx+dz*dz),0,1);return[Math.hypot(x-A.x-dx*t,z-A.z-dz*t),t];};
export const dLado=(x,z)=>Math.max(margemE(z)-x,x-margemD(z),-1480-z+x*.25);
export function alt(x,z){const dn=z-beira(x),hn=dn<0?Math.max(-30,dn*(dn>-7?.13:.42)+(dn>-7?0:2.03)):dn<13?dn*.125:1.62+(dn-13)*.42;
 let h=smax(hn+(fb(x*.5,z*.5,3)-.5)*.32*ss(-3,3,dn),encosta(dLado(x,z),x,z),1.2);
 {const[d,t]=segm(x,z,PROM),q=d+(fb(x*.12,z*.12,4)-.5)*11+(crista(x*.21,z*.21,3)-.5)*3.4,topo=PROM.alt+t*7+(fb(x*.2,z*.2,3)-.5)*1.5;if(q<24)h=Math.max(h,mix(-9,topo,Math.pow(ss(20,8.5,q),.8)));}
 {const d=Math.hypot(x-ILHOTA.x,(z-ILHOTA.z)*1.3)+(fb(x*.12,z*.12,4)-.5)*10;if(d<26)h=Math.max(h,mix(-8,6.5,Math.pow(ss(ILHOTA.r+8,3,d),1.1)));}
 return h;}
export const inclina=(x,z,e=1.2)=>Math.hypot(alt(x+e,z)-alt(x-e,z),alt(x,z+e)-alt(x,z-e))/(2*e);
