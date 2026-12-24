/* O vale inteiro: a Lagoa da Revelação como foi recriada, aos pés da Vila do Nevoeiro, e o Charco dos Vazios que escorre até a margem dela.
   Nada do lago muda: isto só acrescenta, por cima de ../lagoa-no-vale/mundo.js, o riacho, as poças, o baixio e a trilha do charco. Metros; água do lago em y=0. */
import*as B from'../lagoa-no-vale/mundo.js';import*as Q from'../nevoeiro-mosteiro/planta.js';
export*from'../lagoa-no-vale/mundo.js';
const{ss,mix,clamp,vn,fb,doMapa}=B,hyp=Math.hypot;
const curva=(P,passo)=>{const L=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],p=P[Math.max(0,i-1)],q=P[Math.min(P.length-1,i+2)],n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/passo));for(let k=0;k<n;k++){const t=k/n,f=e=>.5*(2*a[e]+(b[e]-p[e])*t+(2*p[e]-5*a[e]+4*b[e]-q[e])*t*t+(3*a[e]-p[e]-3*b[e]+q[e])*t*t*t);L.push([f(0),f(1)]);}}L.push(P.at(-1).slice());return L;};
/* a vala natural do relevo do jogo, do charco (x -3980, z 930) à margem: 17 m de queda em uns 400 m */
export const CHARCO=doMapa(-3980,930);
const LEITO=curva([[-3968,920],[-3955,905],[-3925,882],[-3895,852],[-3866,824],[-3835,808],[-3805,787],[-3775,768],[-3745,741],[-3722,716],[-3700,698],[-3684,690],[-3676,686]].map(p=>doMapa(...p)),1.2);
/* serpenteia: água em terra mole não corre reto */
{const C=LEITO.map(p=>p.slice());let s=0;for(let i=1;i<C.length-1;i++){s+=1.2;const a=C[i-1],b=C[i+1],l=hyp(b[0]-a[0],b[1]-a[1])||1,o=(Math.sin(s*.21)*2.6+Math.sin(s*.093+1)*3)*ss(0,14,i)*ss(0,14,C.length-1-i);LEITO[i][0]-=(b[1]-a[1])/l*o;LEITO[i][1]+=(b[0]-a[0])/l*o;}}
{let h=B.alt(...CHARCO)-.5;const H=LEITO.map(([x,z])=>h=Math.max(-.25,Math.min(h-.002,B.alt(x,z)-.55)));for(let v=0;v<30;v++)for(let i=1;i<H.length-1;i++)H[i]=(H[i-1]+2*H[i]+H[i+1])/4;LEITO.forEach((p,i)=>p[2]=H[i]);}
export const RIACHO=LEITO;
const grade=(C,L,mais)=>{const G=new Map();L.forEach((p,i)=>{const q=L[i+1];if(!q)return;const n=Math.ceil(mais/C);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const k=(Math.floor(p[0]/C)+a)+','+(Math.floor(p[1]/C)+b);if(!G.has(k))G.set(k,[]);G.get(k).push(i);}});return(x,z)=>{const l=G.get(Math.floor(x/C)+','+Math.floor(z/C));if(!l)return null;let m=1e9,h=0;for(const i of l){const p=L[i],q=L[i+1],dx=q[0]-p[0],dz=q[1]-p[1],t=clamp(((x-p[0])*dx+(z-p[1])*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(x-p[0]-dx*t,z-p[1]-dz*t);if(d<m){m=d;h=mix(p[2],q[2],t);}}return[m,h];};};
export const noRiacho=grade(8,LEITO,24);
/* poças: [quanto do leito, raio, desvio]. A primeira é o charco do jogo; a última, o baixio junto à praia */
const naLinha=t=>LEITO[Math.min(LEITO.length-1,Math.round(t*(LEITO.length-1)))];
export const POCAS=[[CHARCO[0],CHARCO[1],15]];for(const[t,r,d]of[[.24,10,-4],[.33,8,3],[.42,13,-5],[.53,10,4],[.63,14,5],[.73,11,-3],[.82,13,4],[.91,17,7]]){const i=Math.round(t*(LEITO.length-1)),p=LEITO[i],q=LEITO[i+1],l=hyp(q[0]-p[0],q[1]-p[1]);POCAS.push([p[0]-(q[1]-p[1])/l*d,p[1]+(q[0]-p[0])/l*d,r]);}
for(const P of POCAS){let m=1e9;for(let k=0;k<32;k++)for(const r of[.95,1.15,1.35]){const a=k/32*6.2832;m=Math.min(m,B.alt(P[0]+Math.cos(a)*r*P[2],P[1]+Math.sin(a)*r*P[2]));}const g=noRiacho(P[0],P[1]);P[3]=Math.max(.06,Math.min(m-.05,g?g[1]+.22:1e9));}
/* 0 no meio, 1 na beira torta */
export const beiraP=(P,x,z)=>{const dx=x-P[0],dz=z-P[1],d=hyp(dx,dz);if(d>P[2]*2.6)return 9;const c=d>.01?dx/d:1,s=d>.01?dz/d:0;return d/(P[2]*(.74+.52*vn(c*1.6+P[2]*3.1,s*1.6+P[0]*.37)));};
const poca=(P,x,z,h)=>{const q=beiraP(P,x,z);if(q>2.4)return h;const f=.20*ss(1.02,.70,q)+.05*(vn(x*.9,z*.9)-.5)-.36*ss(.60,.80,vn(x*.23+3,z*.23+7))*ss(.38,.66,q);return mix(P[3]-(q<1?f:f*ss(1.3,1,q))+Math.max(0,q-1)*.55,h,ss(1.02,2.4,q));};
const cava=(x,z)=>{let h=B.alt(x,z),q=9;for(const P of POCAS){h=poca(P,x,z,h);q=Math.min(q,beiraP(P,x,z));}
 /* o leito é cavado por último: fora da poça a margem fica sempre acima da água */
 const g=noRiacho(x,z);if(g&&g[0]<22&&q>.96){const k=ss(.96,1.1,q),fundo=Math.max(0,h-g[1]),l=.75+.5*vn(x*.13,z*.13),w=l+1.5+fundo*1.6;let c=h-.55*ss(l+1.3,l*.45,g[0]);if(g[0]<w)c=Math.min(c,mix(g[1]+(vn(x*1.3,z*1.3)-.5)*.10,h,Math.pow(ss(l*.6,w,g[0]),1.15)));h=mix(h,c,k);}return h;};
/* trilha: da praia pela beira das poças ao charco e à estrada do sal. Anda na margem firme, nunca dentro da água */
const T0=curva([[-3695,668],[-3706,680],[-3728,692],[-3752,712],[-3778,742],[-3806,762],[-3838,781],[-3872,798],[-3904,826],[-3930,850],[-3950,870],[-3962,887]].map(p=>doMapa(...p)),1);
{for(let v=0;v<40;v++)for(const p of T0)for(const P of POCAS){const q=beiraP(P,p[0],p[1]);if(q<1.45){const d=hyp(p[0]-P[0],p[1]-P[1])||1;p[0]+=(p[0]-P[0])/d*.35;p[1]+=(p[1]-P[1])/d*.35;}}for(let v=0;v<12;v++)for(let i=1;i<T0.length-1;i++)for(const e of[0,1])T0[i][e]=(T0[i-1][e]+2*T0[i][e]+T0[i+1][e])/4;
 let H=T0.map(([x,z])=>Math.max(.35,cava(x,z)));for(let v=0;v<60;v++)H=H.map((h,i)=>i&&i<H.length-1?(H[i-1]+2*h+H[i+1])/4:h);const D=T0.map((p,i)=>i?hyp(p[0]-T0[i-1][0],p[1]-T0[i-1][1]):0);for(let i=1;i<H.length;i++)H[i]=Math.min(H[i],H[i-1]+.2*D[i]);for(let i=H.length-2;i>=0;i--)H[i]=Math.min(H[i],H[i+1]+.2*D[i+1]);T0.forEach((p,i)=>p[2]=H[i]);}
export const T_CHARCO=T0;const naT=grade(6,T0,7);
/* a estrada do sal, no traçado do jogo (trilhas.json): passa entre o charco e o lago, e o riacho a cruza por baixo de uma laje */
export const T_SAL=curva([[-4276.5,372],[-4266,398],[-4255.5,424],[-4245,450],[-4234.5,476],[-4223.5,501.5],[-4212.5,527.5],[-4201,553],[-4189.5,578.5],[-4178.5,604],[-4167.5,630],[-4157,656],[-4145.5,681.5],[-4133,706.5],[-4119,730.5],[-4103.5,754.5],[-4087.5,777],[-4069.5,798.5],[-4050.5,819],[-4030,838.5],[-4008.5,856.5],[-3986,873],[-3962.5,888],[-3938.5,903],[-3914,917],[-3889.5,930],[-3864.5,943],[-3839.5,955.5],[-3814.5,968],[-3789.5,980.5],[-3764.5,993],[-3739,1005.5],[-3714,1018],[-3689,1030.5],[-3664,1043],[-3639,1055.5],[-3614,1068],[-3589,1080.5],[-3563.5,1093]].map(p=>doMapa(...p)),1);
{let H=T_SAL.map(([x,z])=>B.alt(x,z)+.12);for(let v=0;v<30;v++)H=H.map((h,i)=>i&&i<H.length-1?(H[i-1]+2*h+H[i+1])/4:h);T_SAL.forEach((p,i)=>p[2]=H[i]);}
const naS=grade(8,T_SAL,9);
export const LAJE=(()=>{let m=1e9,r=null;LEITO.forEach((p,i)=>{const s=naS(p[0],p[1]);if(s&&s[0]<m){m=s[0];const q=LEITO[Math.min(LEITO.length-1,i+1)];r=[p[0],p[1],s[1],Math.atan2(q[0]-p[0],q[1]-p[1])];}});return r;})();
export const trilha=(x,z)=>{const a=B.trilha(x,z),b=naT(x,z);let r=b&&(!a||b[0]<a[0])?[b[0],b[1],1.1]:a;const s=naS(x,z);if(s&&s[0]<9&&(!r||s[0]-.9<r[0]))r=[Math.max(0,s[0]),s[1],1.9];return r;};
export function alt(x,z){const t=B.trilha(x,z);let h=B.alt(x,z);const c=cava(x,z);/* as trilhas que já existiam ficam como estão */h=t&&t[0]<5?mix(h,c,ss(1.4,5,t[0])):c;const b=naT(x,z);if(b&&b[0]<5&&!(t&&t[0]<3))h=mix(b[1]+(vn(x*1.7,z*1.7)-.5)*.07-.05*ss(.9,.2,b[0]),h,Math.pow(ss(.85,5,b[0]),1.25));const s=naS(x,z);if(s&&s[0]<6)h=mix(s[1]+(vn(x*1.7,z*1.7)-.5)*.06-.06*ss(1.3,.4,Math.abs(s[0]-.8)),h,ss(1.7,6,s[0]));return h;}
/* nível da água no riacho: segue o fundo de verdade, só desce, e dentro da poça some por baixo dela */
export const NIVEL=(()=>{let h=1e9;return LEITO.map(([x,z])=>{let y=alt(x,z)+.16;for(const P of POCAS)if(beiraP(P,x,z)<1.02)y=Math.min(y,P[3]-.02);return h=Math.min(h,y);});})();
export const inclina=(x,z,e=1.2)=>hyp(alt(x+e,z)-alt(x-e,z),alt(x,z+e)-alt(x,z-e))/(2*e);
export const molhado=(x,z)=>{let m=9;for(const P of POCAS)m=Math.min(m,beiraP(P,x,z));return m;};
export const limpo=(x,z)=>{if(B.limpo(x,z)||molhado(x,z)<1.5)return true;const g=noRiacho(x,z);if(g&&g[0]<4)return true;/* terra encharcada: árvore rala */return!!g&&g[0]<22&&vn(x*.11,z*.11)<.62;};
export const MAPA=[-300,330,-124,330],FUNDO={x:[-330,330],z:[13,340],n:7000};
export const FINO=(()=>{const S=new Set(),R=[];const cobre=(L,m)=>{for(const[x,z]of L)for(const a of[-m,0,m])for(const b of[-m,0,m])S.add(Math.floor((x+a)/30)+','+Math.floor((z+b)/30));};cobre(T_CHARCO,14);cobre(LEITO,16);cobre(T_SAL,8);const tem=(x,z)=>B.FINO.some(q=>x>=q[0]&&x+30<=q[1]&&z>=q[2]&&z+30<=q[3]);for(const k of S){const[i,j]=k.split(',').map(Number);if(tem(i*30,j*30))continue;let z0=j*30,z1=z0+30;if(z1<=40&&i*30>=-46&&i*30+30<=98)continue;R.push([i*30,i*30+30,z0,z1]);}return[...B.FINO,...R];})();
