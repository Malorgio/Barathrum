/* A Lagoa da Revelação na baixada do Vale Afogado. A praia, o promontório e a beira são os do lago refeito
   (../lago-da-revelacao/mundo.js); o contorno segue a baixada e, passada a margem, o chão é o relevo do jogo.
   Metros. Água em y=0. A praia fica na origem; o lago corre para -z, que no mapa do jogo é o leste. */
import*as Q from'../nevoeiro-mosteiro/planta.js';
/* lugar no jogo: praia em (x, z), água em y. Local (x,z) = mapa (LUGAR.x - z, LUGAR.z + x) */
export const LUGAR={x:-3690,z:660,y:21};
export const noMapa=(x,z)=>[LUGAR.x-z,LUGAR.z+x],doMapa=(x,z)=>[z-LUGAR.z,LUGAR.x-x];
const[G5,G50]=await Promise.all(['../lagoa-no-vale/dados/relevo-lago.json','../nevoeiro-mosteiro/dados/relevo-longe.json'].map(async f=>(await fetch(new URL(f,import.meta.url))).json()));
Q.poeRelevo(G5);Q.assenta();
const b3=t=>{const s=1-t;return[s*s*s/6,(3*t*t*t-6*t*t+4)/6,(3*s*s*s-6*s*s+4)/6,t*t*t/6];},le=(G,x,z)=>{const u=Math.min(Math.max((x-G.x0)/G.st,1),G.nx-3.001),v=Math.min(Math.max((z-G.z0)/G.st,1),G.nz-3.001),i=u|0,j=v|0,p=b3(u-i),q=b3(v-j);let h=0;for(let b=0;b<4;b++){const k=(j+b-1)*G.nx+i-1;h+=q[b]*(p[0]*G.H[k]+p[1]*G.H[k+1]+p[2]*G.H[k+2]+p[3]*G.H[k+3]);}return h/G.k;};
/* chão do jogo, com os aterros da vila e do mosteiro, em metros acima da água da lagoa */
export const jogo=(x,z)=>{const[X,Z]=noMapa(x,z);if(X>G5.x0+10&&X<G5.x0+(G5.nx-3)*5&&Z>G5.z0+10&&Z<G5.z0+(G5.nz-3)*5){const a=X-Q.ORIGEM[0],b=Z-Q.ORIGEM[2];return(a<190?Q.chao(a,b):Q.cru(a,b))+Q.ORIGEM[1]-LUGAR.y;}return le(G50,X,Z)-LUGAR.y;};
export const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
export const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const hs=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296;};
export const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v);};
export const fb=(x,z,o=4)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){s+=a*vn(x,z);t+=a;a*=.5;const y=x*1.6+z*1.2;z=-x*1.2+z*1.6;x=y+17.3;}return s/t;};
const crista=(x,z,o=5)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){const n=1-Math.abs(vn(x,z)*2-1);s+=a*n*n;t+=a;a*=.5;const y=x*1.6+z*1.2;z=-x*1.2+z*1.6;x=y+9.1;}return s/t;};
const curva=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<P[i][0]){const t=(v-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t*t*(3-2*t));}return P[P.length-1][1];};
/* meia largura do lago para cada lado, pela distância à praia */
const LE=[[0,21],[40,29],[95,50],[190,100],[330,84],[480,84],[580,58],[660,14]],LD=[[0,24],[35,46],[70,72],[170,84],[250,62],[330,26],[430,22],[520,26],[600,12],[660,4]];
export const PROM={x:29,z:-76,x1:88,z1:-96,alt:8.6},ILHOTA={x:-60,z:-200,r:12};
export const margemE=z=>-(curva(LE,-z)+(fb(z*.045,3.3,3)-.5)*22*ss(8,60,-z)+(vn(z*.31,8)-.5)*3),margemD=z=>curva(LD,-z)+(fb(z*.05,9.7,3)-.5)*20*ss(8,60,-z)+(vn(z*.33,4)-.5)*3;
export const beira=x=>-5.6+(fb(x*.09,1.7,3)-.5)*5-ss(9,26,Math.abs(x+1))*5;
const smax=(a,b,k)=>{const h=clamp(.5+.5*(a-b)/k,0,1);return mix(b,a,h)+k*h*(1-h);};
const encosta=(d,x,z)=>{if(d<0)return Math.max(-34,d*.62-.1+(vn(x*.4,z*.4)-.5)*.5);const r=crista(x*.0065+3,z*.0065,5),m=fb(x*.031,z*.031,4)-.5;
 const base=d<70?d*.74:51.8+(d-70)*(d<330?.66:.1);return base*(.62+.62*r)+m*ss(0,26,d)*15+(crista(x*.06,z*.06,3)-.5)*ss(1,14,d)*4.6+(fb(x*.35,z*.35,3)-.5)*ss(.2,5,d)*1.7;};
const segm=(x,z,A)=>{const dx=A.x1-A.x,dz=A.z1-A.z,t=clamp(((x-A.x)*dx+(z-A.z)*dz)/(dx*dx+dz*dz),0,1);return[Math.hypot(x-A.x-dx*t,z-A.z-dz*t),t];};
export const dLado=(x,z)=>Math.max(margemE(z)-x,x-margemD(z),-628-z+x*.25);
/* longe da beira a margem é lisa, para a encosta não riscar */
const liso=(x,z)=>Math.max(-curva(LE,-z)-x,x-curva(LD,-z),-628-z+x*.25);
const morro=(d,x,z)=>{if(d>3)d=mix(d,Math.max(3,liso(x,z)),ss(3,24,d));const e=encosta(d,x,z);if(d<=0)return e;const j=Math.max(jogo(x,z),1.4),m=smin(e,j+mix(5,15,ss(4,-46,z))*ss(4,30,d),3);return mix(m,j,ss(16,85,d));};
const smin=(a,b,k)=>-smax(-a,-b,k);
function base(x,z){const dn=z-beira(x),hn=dn<0?Math.max(-30,dn*(dn>-7?.13:.42)+(dn>-7?0:2.03)):dn<13?dn*.125:1.62+150*(1-Math.exp(-(dn-13)*.0036))*(.45+.85*crista(x*.009+7,z*.009,5))+(fb(x*.05,z*.05,3)-.5)*5*ss(13,40,dn);const atras=dn>9?mix(hn,Math.max(jogo(x,z),1.6),ss(10,46,dn)):hn;
 let h=smax(atras+(fb(x*.5,z*.5,3)-.5)*.32*ss(-3,3,dn),morro(dLado(x,z),x,z),1.2);if(dn>9)h=mix(h,Math.max(jogo(x,z),1.6),ss(20,70,dn));
 {const[d,t]=segm(x,z,PROM),q=d+(fb(x*.12,z*.12,4)-.5)*11+(crista(x*.21,z*.21,3)-.5)*3.4,topo=PROM.alt+t*7+(fb(x*.2,z*.2,3)-.5)*1.5;if(q<24)h=Math.max(h,mix(-9,topo,Math.pow(ss(20,8.5,q),.8)));}
 {const d=Math.hypot(x-ILHOTA.x,(z-ILHOTA.z)*1.3)+(fb(x*.12,z*.12,4)-.5)*10;if(d<26)h=Math.max(h,mix(-8,6.5,Math.pow(ss(ILHOTA.r+8,3,d),1.1)));}
 return h;}
export const inclina=(x,z,e=1.2)=>Math.hypot(alt(x+e,z)-alt(x-e,z),alt(x,z+e)-alt(x,z-e))/(2*e);
/* ---------- trilhas (fase 2): sulco na encosta, liso, com rampa que o pé aceita ---------- */
const alt0=base;
const liga=(P,sobe=.30,teto=99)=>{const L=[];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.8)),p=P[Math.max(0,i-1)],q=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,f=e=>.5*(2*a[e]+(b[e]-p[e])*t+(2*p[e]-5*a[e]+4*b[e]-q[e])*t*t+(3*a[e]-p[e]-3*b[e]+q[e])*t*t*t);L.push([f(0),f(1)]);}}L.push(P[P.length-1].slice());
 let H=L.map(([x,z])=>Math.min(teto,Math.max(1.25,alt0(x,z))));H[0]=alt0(...L[0]);const N=H.length;for(let v=0;v<60;v++)H=H.map((h,i)=>i&&i<N-1?(H[i-1]+h*2+H[i+1])/4:h);const D=L.map((p,i)=>i?Math.hypot(p[0]-L[i-1][0],p[1]-L[i-1][1]):0);for(let i=1;i<N;i++)H[i]=Math.min(H[i],H[i-1]+sobe*D[i]);for(let i=N-2;i>=0;i--)H[i]=Math.min(H[i],H[i+1]+sobe*D[i+1]);return L.map((p,i)=>[p[0],p[1],H[i]]);};
export const T_RUINA=liga([[13,1.5],[20,-6]].concat([-16,-28,-42,-56,-70,-82].map(z=>[margemD(z)+6.5,z]),[[84,-93],[74,-92],[62,-87],[50,-83],[40,-78.5]]),.30,9),
/* da praia à portaria do mosteiro, contornando o monte pelo norte; dali a Ladeira dos Escribas desce ao largo */
 CAMINHO=[[-3693,649],[-3700,643],[-3712,640],[-3723,634],[-3731,622],[-3735,608],[-3737,592],[-3735,575],[-3735,558],[-3741,541],[-3753,527],[-3768,516],[-3784,506],[-3799,493],[-3810,478],[-3820,462],[-3833,448],[-3850,438],[-3870,430],[-3892,424],[-3914,422],[-3932,427],[-3943,438]],
 T_VILA=liga(CAMINHO.map(p=>doMapa(...p)),.18),LADEIRA=Q.LADEIRA.map(([x,z])=>doMapa(x+Q.ORIGEM[0],z+Q.ORIGEM[2])).reverse(),SINO=doMapa(-3914,482);
const GD=new Map(),CE=6;for(const[L,m]of[[T_RUINA,1.15],[T_VILA,1.25]])L.forEach((p,i)=>{const q=L[i+1];if(!q)return;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const k=(Math.floor(p[0]/CE)+a)+','+(Math.floor(p[1]/CE)+b);if(!GD.has(k))GD.set(k,[]);GD.get(k).push([p,q,m]);}});
/* [distância, altura, meia largura] da trilha mais próxima, ou null */
export const trilha=(x,z)=>{const L=GD.get(Math.floor(x/CE)+','+Math.floor(z/CE));if(!L)return null;let m=99,h=0,w=1;for(const[p,q,l]of L){const dx=q[0]-p[0],dz=q[1]-p[1],t=clamp(((x-p[0])*dx+(z-p[1])*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(x-p[0]-dx*t,z-p[1]-dz*t);if(d<m){m=d;h=mix(p[2],q[2],t);w=l;}}return[m,h,w];};
const PLANO={x:PROM.x+1,z:PROM.z,r:11};
export function alt(x,z){let h=alt0(x,z);const p=Math.hypot(x-PLANO.x,z-PLANO.z);if(p<PLANO.r+4)h=mix(h,PROM.alt+.1+(vn(x*.7,z*.7)-.5)*.16,ss(PLANO.r+4,PLANO.r-1,p)*ss(PROM.alt-3.2,PROM.alt-1,h));const t=trilha(x,z);if(t&&t[0]<6)h=mix(t[1]+(vn(x*1.7,z*1.7)-.5)*.07-.05*ss(.9,.2,t[0]),h,Math.pow(ss(t[2]*.8,6,t[0]),1.25));return h;}

/* o que cena.js precisa saber deste lugar */
export const QUEDA=-1,MAPA=[-300,100,-124,280],FUNDO={x:[-330,190],z:[13,330],n:5200};
export const FINO=(()=>{const S=new Set(),R=[];for(const[x,z]of T_VILA)for(const a of[-13,0,13])for(const b of[-13,0,13])S.add(Math.floor((x+a)/30)+','+Math.floor((z+b)/30));for(const k of S){const[i,j]=k.split(',').map(Number),z0=j*30,z1=z0+30;if(z1<=40&&i*30>=-46)continue;R.push([i*30,i*30+30,Math.max(z0,-1e9),z1]);}return[[-46,98,-112,40],...R];})();
/* sem mata: vila, mosteiro e estradas do jogo */
/* duas vistas abertas na mata: da praia à luz da Torre dos Livros, e da primeira curva de volta ao lago */
const LUZ=[...doMapa(-3903,524),55],VER=[[[-6,0,2.4],LUZ,11],[[-3,-9,2.4],LUZ,9],[[-53,45,13.5],[2,-34,3],10]];
const tapa=(x,z)=>VER.some(([p,q,l])=>{const dx=q[0]-p[0],dz=q[1]-p[1],c=dx*dx+dz*dz,t=((x-p[0])*dx+(z-p[1])*dz)/c;if(t<.03||t>.97)return false;return Math.abs((x-p[0])*dz-(z-p[1])*dx)/Math.sqrt(c)<l&&jogo(x,z)+20>p[2]+(q[2]-p[2])*t;});
const VIAS=[Q.ESTRADA,Q.SALMOURA,Q.FERRO,Q.LADEIRA];
export const limpo=(x,z)=>{const[X,Z]=noMapa(x,z),a=X-Q.ORIGEM[0],b=Z-Q.ORIGEM[2];if(tapa(x,z))return true;if(a>190)return false;return Math.hypot(a+5,b+35)<105||Q.dPoli(Q.CERCA,a,b)<9||VIAS.some(v=>Q.dLinha(v,a,b)[0]<9);};
