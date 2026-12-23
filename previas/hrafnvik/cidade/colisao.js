/* Piso e colisão de Hrafnvik inteira, sem gráficos: roda na prévia, no teste e, depois, dentro do jogo.
   Mesmo contrato do jogo: piso(x,z) devolve uma altura por ponto. mover() decide o passo. */
import*as M from'./medidas.js';import*as P from'../concept/planta.js';
const{mix,clamp,ss,LIM,CAIS,PIERES,ESCADAS,MUROS,ARM,NAVIOS,BAIXOS,CASAS,PONTES,CANAL_P,H1,ZL,ESC_X,ESC_M,ESC_Z,PISO,STAVE,SV,RAMPA,SUB}=M;
const HP=Math.PI/2;
/* terreno e beira guardados em grade: o ruído da planta é caro para recalcular a cada passo */
const G={x0:-130,z0:-132,p:.5,W:761,H:460},GA=new Float32Array(G.W*G.H).fill(NaN),BA=new Float32Array(1530).fill(NaN);
export const beira=X=>{const u=clamp((X-G.x0)*4,0,BA.length-1.01),i=u|0,g=k=>BA[k]===BA[k]?BA[k]:BA[k]=M.beira(G.x0+k/4);return mix(g(i),g(i+1),u-i);};
export const alt=(X,Z)=>{const u=(X-G.x0)/G.p,v=(Z-G.z0)/G.p;if(u<0||v<0||u>=G.W-1||v>=G.H-1)return M.alt(X,Z);const i=u|0,j=v|0,g=(a,b)=>{const k=b*G.W+a;return GA[k]===GA[k]?GA[k]:GA[k]=M.alt(G.x0+a*G.p,G.z0+b*G.p);};return mix(mix(g(i,j),g(i+1,j),u-i),mix(g(i,j+1),g(i+1,j+1),u-i),v-j);};
/* o chão em que se pisa é o que se vê: os triângulos de chao.bin (terreno e rochedo da stave), o mais alto em cada ponto da grade */
export function usaTri(t){const v=k=>[(t[k]-G.x0)/G.p,t[k+1],(t[k+2]-G.z0)/G.p],tri=(p,q,r)=>{const x0=Math.max(0,Math.ceil(Math.min(p[0],q[0],r[0]))),x1=Math.min(G.W-1,Math.floor(Math.max(p[0],q[0],r[0]))),z0=Math.max(0,Math.ceil(Math.min(p[2],q[2],r[2]))),z1=Math.min(G.H-1,Math.floor(Math.max(p[2],q[2],r[2])));if(x0>x1||z0>z1)return;const d=(q[2]-r[2])*(p[0]-r[0])+(r[0]-q[0])*(p[2]-r[2]);if(Math.abs(d)<1e-9)return;for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const a=((q[2]-r[2])*(i-r[0])+(r[0]-q[0])*(j-r[2]))/d,e=((r[2]-p[2])*(i-r[0])+(p[0]-r[0])*(j-r[2]))/d,f=1-a-e;if(a<-1e-6||e<-1e-6||f<-1e-6)continue;const y=a*p[1]+e*q[1]+f*r[1],k=j*G.W+i;if(!(GA[k]>=y))GA[k]=y;}};for(let k=0;k<t.length;k+=9)tri(v(k),v(k+3),v(k+6));}
export function usaChao(D){let o=0;[[441,241,1],[281,221],[81,81],[281,130],[226,56],[170,26,1]].forEach(([W,H,sim])=>{const b=o*5;o+=W*H;if(!sim)return;const v=k=>[(D[b+k*5]-G.x0)/G.p,D[b+k*5+1],(D[b+k*5+2]-G.z0)/G.p],tri=(p,q,r)=>{const x0=Math.max(0,Math.ceil(Math.min(p[0],q[0],r[0]))),x1=Math.min(G.W-1,Math.floor(Math.max(p[0],q[0],r[0]))),z0=Math.max(0,Math.ceil(Math.min(p[2],q[2],r[2]))),z1=Math.min(G.H-1,Math.floor(Math.max(p[2],q[2],r[2])));if(x0>x1||z0>z1)return;const d=(q[2]-r[2])*(p[0]-r[0])+(r[0]-q[0])*(p[2]-r[2]);if(Math.abs(d)<1e-9)return;for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const a=((q[2]-r[2])*(i-r[0])+(r[0]-q[0])*(j-r[2]))/d,e=((r[2]-p[2])*(i-r[0])+(p[0]-r[0])*(j-r[2]))/d,f=1-a-e;if(a<-1e-6||e<-1e-6||f<-1e-6)continue;const y=a*p[1]+e*q[1]+f*r[1],k=j*G.W+i;if(!(GA[k]>=y))GA[k]=y;}};
 for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i,A=v(a),B=v(a+1),C=v(a+W),E=v(a+W+1);tri(A,C,B);tri(B,C,E);}});}
const recuo=(X,Z)=>{const q=beira(X)-Z;return q-M.onda(X)*ss(16,30,q);};
export const NADO=-1.62,SOBE=.5,DESCE=1.1,DAGUA=.95;
/* obstáculos em células de 4 m */
export const SOL=[];const CEL=new Map(),ck=(a,b)=>a*4096+b;
const poe=o=>{SOL.push(o);const R=(o.r!==undefined?o.r:Math.hypot(o.mx,o.mz))+1;for(let a=Math.floor((o.X-R)/4);a<=Math.floor((o.X+R)/4);a++)for(let b=Math.floor((o.Z-R)/4);b<=Math.floor((o.Z+R)/4);b++){const k=ck(a,b);if(!CEL.has(k))CEL.set(k,[]);CEL.get(k).push(o);}return o;};
export const caixa=(X,Z,mx,mz,a=0,y0=-9,y1=999,f=0)=>poe({X,Z,mx,mz,c:Math.cos(a),s:Math.sin(a),a,y0,y1,f}),circ=(X,Z,r,y0=-9,y1=999)=>poe({X,Z,r,y0,y1}),
/* corrimão: fino, o corpo encosta mais perto do que numa parede */trilho=(X,Z,mx,mz,a,y0,y1)=>caixa(X,Z,mx,mz,a,y0,y1,.15);
const corr=(ax,az,bx,bz,y0,y1)=>trilho((ax+bx)/2,(az+bz)/2,Math.hypot(bx-ax,bz-az)/2,.05,-Math.atan2(bz-az,bx-ax),y0,y1);
export const COISAS=[],ARV=[],POVO=[];/* tralha, árvores e gente: desenhadas e colididas pela mesma lista */
const RAIO={barril:.42,caixote:.55,fardos:.7,rolo:.42,lampada:.16,braseiro:.5};
const coisa=(t,X,Z,g=0,r=RAIO[t])=>{const y=piso(X,Z);COISAS.push([t,X,Z,y,g]);circ(X,Z,r,y-.6,y+1.6);};
export function monta(){M.prepara();SOL.length=COISAS.length=ARV.length=POVO.length=0;CEL.clear();for(const e of ESCADAS){e.z0=M.zu(e.X,e.u0);e.z1=M.zu(e.X,e.u1);e.ya=alt(e.X,e.z0)+.05;e.yb=alt(e.X,e.z1)+.09;}
 for(const a of ARM){const m=(x,z,mx,mz,y0=-9,y1=99)=>{const[X,Z]=M.de(a,x,z);caixa(X,Z,mx,mz,a.a,y0,y1);},z1=a.D/2,w=a.W/2,e=.16+(a.pedra?.16:.05),yl=a.yt;
  for(const s of[-1,1])m(s*w,0,e,z1+.1);for(const s of[-1,1])m(s*(w+1.5)/2,z1,(w-1.5)/2,.14);for(const s of[-1,1])m(s*(w+.85)/2,-z1,(w-.85)/2,.14);
  for(const s of[-1,1])m(s*(w/2+1.38),-z1/2+ZL/2,(w/2-1.3)+.02,(z1+ZL)/2-.1,yl-1,99);for(const x of[-w*.52,w*.52])m(x,ZL+.05,.13,.13,-9,yl-.6);
  const g_=(x,z,mx,mz,y0,y1)=>{const[X,Z]=M.de(a,x,z);trilho(X,Z,mx,mz,a.a,y0,y1);},sx=a.lado*ESC_X;
  for(const s of[-1,1])g_(sx+s*(ESC_M+.03),(ZL+ESC_Z)/2,.04,(ESC_Z-ZL)/2,-9,yl+1);for(const[p,q]of[[-w,sx-ESC_M-.03],[sx+ESC_M+.03,w]])if(q-p>.1)g_((p+q)/2,ZL+.02,(q-p)/2,.04,yl-.5,yl+2);
  {const zt=M.para(a,a.X,M.zu(a.X,31.3))[1]-.3,z0=-z1-.25;for(const s of[-1,1])g_(s,(z0+zt)/2,.05,(z0-zt)/2,yl-.6,yl+2);}
  a.abre.forEach((g,i)=>{const s=i?1:-1;if(g<.5)m(s*.75,z1+.12,.75,.07);else{const[x,z]=[s*1.5+s*Math.cos(Math.PI-g)*.75,z1+.12+Math.sin(g)*.75];const[X,Z]=M.de(a,x,z);caixa(X,Z,.75,.07,a.a+s*g);}});}
 for(const c of CASAS){const E=c.L/2;for(const s of[-1,1])caixa(...M.de(c,s*(E+.06),0),.34,c.wz(E)+.45,c.a);for(const s of[-1,1]){const T=s>0?[[-E,c.porta-c.lp/2],[c.porta+c.lp/2,E]]:[[-E,E]];for(const[a,b]of T){const n=Math.max(1,Math.round((b-a)/2.6));for(let k=0;k<n;k++){const x=mix(a,b,(k+.5)/n);caixa(...M.de(c,x,s*(c.wz(x)+.1)),(b-a)/n/2,.33,c.a);}}}
  for(const[t,x,z,g,mx,mz]of M.moveis(c,CASAS.indexOf(c)))if(mx){const[X,Z]=M.de(c,x,z);if(t==='esteio')circ(X,Z,mx);else caixa(X,Z,mx,mz,c.a+g);}
  const l=(x,z,mx,mz)=>{const[X,Z]=M.de(c,x,z);caixa(X,Z,mx,mz,c.a);},zp=c.wz(c.porta)+1.55;for(const s of[-1,1]){const[X,Z]=M.de(c,c.porta+s*(c.lp/2+.55),zp);circ(X,Z,.13);}
  l(c.porta+4.1,c.wz(c.porta+3.4)+.6,.95,.42);{const[X,Z]=M.de(c,c.porta-1.7,c.wz(c.porta)+.6);circ(X,Z,.42);}
  /* folha de porta entreaberta e pé das escoras */
  {let[X,Z]=M.de(c,c.porta-c.lp/2+.06,c.wz(c.porta)+.12-c.lp/2);c.fA=caixa(X,Z,.05,c.lp/2,c.a);[X,Z]=M.de(c,c.porta,c.wz(c.porta)+.12);c.fF=caixa(X,Z,c.lp/2,.08,c.a);porta(c,1);}
  const ne=Math.round(c.L/2.5);for(const s of[-1,1])for(let i=0;i<=ne;i++){const x=mix(-c.L/2+.3,c.L/2-.3,i/ne);if(s>0&&Math.abs(x-c.porta)<2.2)continue;const[X,Z]=M.de(c,x,s*(c.wz(x)+1.0));circ(X,Z,.24);}
  if(c.jarl)for(const x of[-c.L/2+2.2,-c.L/2+9.8]){let[X,Z]=M.de(c,x,c.W/2+2.4);circ(X,Z,.5);[X,Z]=M.de(c,x+(x<-10?-1.2:1.2),c.W/2+4.4);circ(X,Z,.16);}}
 for(const n of NAVIOS)for(const d of[-1.4,0,1.4])caixa(n.X,n.Z+d*n.k,.42*n.k,.7*n.k,0,-1,3);
 /* rampa, subida da stave e pontes: corrimão */
 for(let i=0;i<13;i++){const a=P.rampa(i/13),b=P.rampa(Math.min(1,(i+1)/13));corr(a[0],a[2]+1.65,b[0],b[2]+1.65,a[1]-.8,b[1]+1.4);}
 for(let i=0;i<14;i++){const a=P.subida(i/14),b=P.subida((i+1)/14),f=p=>[p[0]+Math.cos(p[3])*1.25,p[2]+Math.sin(p[3])*1.25];corr(...f(a),...f(b),a[1]-1,b[1]+1.4);}
 for(const[x,y,z]of PONTES)for(const s of[-1.6,1.6])corr(x-2.5,z+s,x+2.5,z+s,y-1,y+2);
 /* pedras de ladeira das escadas */for(const e of ESCADAS)for(const s of[-1,1])trilho(e.X+s*(e.m+.3),(e.z0+e.z1)/2,.24,(e.z0-e.z1)/2,0,-9,99);
 for(const e of ESCADAS)if(e.n===1)corr(e.X-2,e.z0,e.X-2,e.z1,-9,99);
 /* stave: corpo, sacrário, parapeito da galeria, alpendre */
 {const l=(x,z,mx,mz,f)=>{const[X,Z]=M.de(SV,x,z);(f?trilho:caixa)(X,Z,mx,mz,SV.a);},c=(x,z,r)=>{const[X,Z]=M.de(SV,x,z);circ(X,Z,r);};for(const s of[-1,1]){l(0,s*5,7.2,.2);l(7,s*2.98,.2,2.05);}l(-7,0,.2,5.1);for(const[t,x,z,g,mx,mz]of M.MOB_STAVE)if(mx){const[X,Z]=M.de(SV,x,z);if(t==='coluna')circ(X,Z,mx);else caixa(X,Z,mx,mz,SV.a);}l(-9.4,0,2.5,3.2);for(const s of[-1,1]){l(0,s*6.8,9,.08,1);l(9,s*4.2,.08,2.6,1);c(11.7,s*1.45,.18);c(11.3,s*3.4,.5);}l(-9,0,.08,6.8,1);
  const C=STAVE;for(const[a,d,q]of[[2.5,17,5.2],[2.95,18,4.6],[3.4,17.5,5.4],[-2.3,17.5,4.8],[-1.75,17.5,5.4],[-1.2,17,4.6],[1.9,17.6,4.4]])caixa(C.x+Math.cos(a)*d,C.z+Math.sin(a)*d,q/2+.1,1,a);for(const[a,d]of[[1.6,17.5],[1.3,18.7],[-.75,18]])circ(C.x+Math.cos(a)*d,C.z+Math.sin(a)*d,1);}
 /* estaleiro */
 {const X=M.EST_X,zq=(x,q)=>beira(x)-q,z=zq(X,19);caixa(X,z,4.05,7.3);caixa(X,z,2.6,12.6);const g=zq(X+7.6,15);for(const[a,b]of[[2.3,-2.6],[2.3,2.8],[-2.2,0]])circ(X+7.6+a*.85,g+b*.85,.45);caixa(X+9.2,g,.8,1.5);
  for(const[x,q,l,ry]of[[160,24,7.5,.2],[159,14,6.5,-.1],[190,32,9,.35],[198,9.5,8,-.1]])caixa(x,zq(x,q),l/2+.35,1.45,ry);for(const[x,q]of[[165.5,9],[167.5,11.6]])circ(x,zq(x,q),.95);caixa(187,zq(187,9),3.4,.85,.5);caixa(199,zq(199,20),6,1.7,-HP+.2);
  for(const[x,q,ry]of[[184,4,1.3],[191,4.5,1.5],[153,4,1.7]])caixa(x,zq(x,q),2.9,.95,ry);for(const[x,q]of[[168,6],[169,7],[182,12]])circ(x,zq(x,q),.42);circ(183.5,zq(183.5,26),.5);circ(170,zq(170,29),.16);
  galpao(147,zq(147,22),8.6,15,M.ang(147));}
 galpao(130.5,-34,8,11,0);caixa(130.5,-34.5,.8,5,0);caixa(132.9,-33,1.1,3.3,0);caixa(122.6,-38.4,1.1,3,0);caixa(125.6,-38.4,2.6,.3,0,-9,11);caixa(116.6,-13.2,1,2.6,0);for(const a of[-2.4,2.4])for(const b of[-2,2])circ(121.4+a,-11.4+b,.2);circ(120.6,-13.2,.85);
 /* entrada */
 for(const[x,z,h,ry]of M.PEDRAS)caixa(x,z,h*.24+.1,.38,ry);for(const s of[-1,1])circ(203,-46+s*3.4,.32);caixa(192.5,-46.4,1.2,.85,.4);
 for(const[x,z,l,ry]of M.NAUS){const n=Math.round(l*1.5);for(let i=0;i<n;i++){const[a,b]=M.nau(x,z,l,ry,i/n);circ(a,b,.36);}caixa(x,z,3.2,1,ry);}
 for(const[x,q,l,g]of M.VARAIS)caixa(x,beira(x)-q,l/2+.2,1.75,g??M.ang(x)+.05);for(const x of M.REDES)caixa(x,beira(x)-9,2.65,.2);
 for(const[x,q,ry]of M.BOTES)caixa(x,beira(x)+q,2.7,.75,ry,-9,1);
 /* ---- tralha: sorteio com semente própria, longe de porta, escada, prancha e ponte ---- */
 let sm=71;const R=()=>{sm=(sm*16807)%2147483647;return sm/2147483647;},zq=(x,q)=>beira(x)-q;
 const A=[[['barril',-3.2,4.9],['barril',-3.3,4.05],['barril',-2.6,4.6],['fardos',-2.9,1.2],['caixote',-3.2,-.6],['caixote',-2.2,-.75]],[['fardos',-1.9,-4.9],['rolo',-2,-2.2],['barril',2.1,-5.2],['caixote',2.2,-4.2]]],
  B=[[['barril',-3.9,4.8],['barril',-3.95,3.9],['fardos',-3.6,2.2],['fardos',-3.7,.6],['caixote',-3.8,-.7],['rolo',-1.6,-.7]],[['fardos',-2.4,-4.6],['caixote',-2.5,-2.6],['barril',2.4,-5.2],['rolo',2.6,-2.6]]];
 ARM.forEach((a,i)=>{for(const l of a.W>=9.2?B:A)for(const[t,x,z]of l){if(z>-1&&Math.abs(x)>a.W/2-.75&&0)continue;const[X,Z]=M.de(a,x*a.lado*(a.W<9.2&&a.W>8.9?1.08:1),z);coisa(t,X,Z,x*2+i);}});
 const T_=['barril','barril','caixote','fardos','rolo'],perto=(X,L,d)=>L.some(x=>Math.abs(X-x)<d);
 for(let X=-73;X<127;X+=mix(3.2,6,R())){const doc=R()<.6,q=doc?mix(-5.5,-4.6,R()):mix(8.4,9.2,R());if(perto(X,[104,108,112],3.4)||perto(X,ESCADAS.filter(e=>e.n===1).map(e=>e.X),2.8))continue;if(doc&&(perto(X,PIERES.map(p=>p.X),3)||BAIXOS.some(b=>X>b.ex0-1&&X<b.ex1+2)))continue;if(!doc&&perto(X,ARM.map(a=>a.X),5.2))continue;const n=1+(R()*3|0),t=T_[R()*5|0];for(let k=0;k<n;k++)if(livre(X+k*.95,zq(X+k*.95,q+(k%2)*.35),2,.6))coisa(t,X+k*.95,zq(X+k*.95,q+(k%2)*.35),R()*6);}
 PIERES.forEach((p,i)=>{const s=i%2?1:-1;coisa('barril',p.X-1.2*s,p.z1-2.4);coisa('rolo',p.X-1.1*s,p.z1-6,0);coisa('caixote',p.X+1.15*s,p.z0+4.6);coisa('lampada',p.X+1.5*s,p.z1-1.1);});
 for(let X=-68;X<130;X+=19){if(perto(X,[108],3)||perto(X,PIERES.map(p=>p.X),2.2))X+=3;coisa('lampada',X,zq(X,-6.1));}for(const[X,u]of M.LAMP)coisa('lampada',X,M.zu(X,u));for(const[X,q]of M.BRAS)coisa('braseiro',X,zq(X,q));
 /* abetos entre as casas e nas beiras, fora de caminho, de porta e de barranco */
 for(let i=0;i<5000&&ARV.length<44;i++){const x=mix(-124,212,R()),z=mix(-126,-34,R()),u=recuo(x,z),q=beira(x)-z;if(q<33||x>137&&q<40)continue;if([33,57.5,80.5].some(t=>Math.abs(u-t)<4.6)||x>140&&z>-64)continue;const g=Math.hypot(alt(x+1.2,z)-alt(x-1.2,z),alt(x,z+1.2)-alt(x,z-1.2))/2.4;if(g>.8)continue;if(Math.hypot(x-STAVE.x,z-STAVE.z)<30)continue;if(CASAS.some(c=>{const[a,b]=M.para(c,x,z);return Math.abs(a)<c.L/2+3&&Math.abs(b)<c.W/2+3.6;}))continue;if(ESCADAS.some(e=>Math.abs(x-e.X)<3.5&&z<e.z0+4&&z>e.z1-4)||CANAL_P.some(p=>Math.hypot(x-p[0],z-p[1])<4)||M.NAUS.some(n=>Math.hypot(x-n[0],z-n[1])<n[2]/2+2)||ARV.some(a=>Math.hypot(x-a[0],z-a[1])<4))continue;ARV.push([x,z,alt(x,z),mix(6,13,R()),R()*6.28]);circ(x,z,.32);}
 M.GENTE.forEach(([X,q,r,u],i)=>{const Z=u?M.zu(X,q):zq(X,q),y=piso(X,Z);if(livre(X,Z,y,.4)&&y>-1){POVO.push([i,X,Z,r,y]);}});
}
/* porta: aberta (1) encosta por dentro; fechada (0) tapa o vão */
export const porta=(c,v)=>{c.fA.y1=v?999:-99;c.fF.y1=v?-99:999;};
function galpao(x,z,W,D,a){const f={X:x,Z:z,a};for(let i=0;i<=5;i++)for(const s of[-1,1]){const[X,Z]=M.de(f,s*W/2,-D/2+i*D/5);circ(X,Z,.22);}if(W>8.2){const[X,Z]=M.de(f,0,1.5);caixa(X,Z,.95,2.9,a);}}
const noNavio=(X,Z)=>{for(const n of NAVIOS)if(Math.abs(X-n.X)<3.4&&Math.abs(Z-n.Z)<11)return n;return null;};
const dentroN=(X,Z)=>{const n=noNavio(X,Z);return n&&Math.abs(X-n.X)<M.convesM(n,Z-n.Z)?n:null;},dentroC=(X,Z)=>{const n=noNavio(X,Z);return!!n&&Math.abs(X-n.X)<M.casco(n,Z-n.Z);};
const naPrancha=(X,Z)=>{const n=noNavio(X,Z);if(!n)return null;const p=n.pr,t=(X-p.x0)/(p.x1-p.x0);return t>-.12&&t<=1&&Math.abs(Z-p.z)<p.m?[p,clamp(t,0,1)]:null;};
const ponte=(a,l)=>Math.abs(l[0])<1&&l[1]<=-a.D/2+.05;
const naRampa=(X,Z)=>{if(X<RAMPA.X0||X>RAMPA.X1)return null;const r=P.rampa((X-RAMPA.X0)/(RAMPA.X1-RAMPA.X0));return Math.abs(Z-r[2])<RAMPA.m?r[1]:null;};
export const TESTE={semSubida:0,semEscada:0};
const naSubida=(X,Z)=>{if(TESTE.semSubida)return null;const dx=X-STAVE.x,dz=Z-STAVE.z,d=Math.hypot(dx,dz);if(d>32||d<14)return null;const a=Math.atan2(dz,dx),t=(a-SUB.a0)/(SUB.a1-SUB.a0);if(t<-.01||t>1)return null;const s=P.subida(Math.max(0,t));return Math.abs(d-s[4])<SUB.m?s[1]:null;};
const naPonte=(X,Z)=>{for(const[x,y,z]of PONTES)if(Math.abs(X-x)<2.7&&Math.abs(Z-z)<1.6)return y+.11;return null;};
const naEscada=(X,Z)=>{if(TESTE.semEscada)return null;for(const e of ESCADAS)if(Math.abs(X-e.X)<e.m&&Z<=e.z0&&Z>=e.z1)return mix(e.ya,e.yb,(e.z0-Z)/(e.z0-e.z1));return null;};
export function piso(X,Z){const b=beira(X),d=Z-b,h=alt(X,Z);
 if(d>-1.7){if(d>=CAIS.dentro&&d<=CAIS.fora&&X>=CAIS.x0&&X<=CAIS.x1)return Math.max(h,M.caisY(X));
  for(const p of PIERES)if(Math.abs(X-p.X)<p.m&&d>0&&Z<=p.z1)return p.y+.03;
  const pr=naPrancha(X,Z);if(pr)return mix(pr[0].y0,pr[0].y1,pr[1]);const n=dentroN(X,Z);if(n)return n.y;
  for(const l of BAIXOS)if(X>=l.x0&&X<=l.x1&&d>CAIS.fora&&d<7+l.fora){if(d<8.05&&X>l.ex0&&X<l.ex1)return mix(l.y+.05,M.caisY(X),(X-l.ex0)/(l.ex1-l.ex0));return l.y+.04;}}
 let v=naPonte(X,Z);if(v!==null)return Math.max(h,v);
 if(d<-8&&d>-33)for(const a of ARM){if(Math.abs(X-a.X)>7)continue;const l=M.para(a,X,Z),[x,z]=l,z1=a.D/2,w=a.W/2;
  if(Math.abs(x)<w&&Math.abs(z)<=z1){if(z<ZL)return a.yt;const s=x*a.lado;if(s>ESC_X-ESC_M&&s<ESC_X+ESC_M&&z<ESC_Z)return mix(a.yt,a.y+PISO,(z-ZL)/(ESC_Z-ZL));return a.y+PISO;}
  if(Math.abs(x)<1.7&&z>z1&&z<z1+1.6)return Math.max(h,mix(a.y+PISO,a.yr,(z-z1)/1.6));if(ponte(a,l)&&recuo(X,Z)<31.2)return a.yt;}
 v=naEscada(X,Z);if(v!==null)return Math.max(h,v);
 if(X<-60){v=naRampa(X,Z);if(v!==null)return Math.max(h,v);v=naSubida(X,Z);if(v!==null)return Math.max(h,v);
  if(Math.hypot(X-SV.X,Z-SV.Z)<16){const[x,z]=M.para(SV,X,Z);if(Math.abs(x)<9&&Math.abs(z)<6.8)return SV.y+.22;if(x>=9&&x<9.9&&Math.abs(z)<1.6)return Math.max(h,mix(SV.y+.22,h,(x-9)/.9));}}
 if(d<-30)for(const c of CASAS){if(Math.abs(X-c.X)>18||Math.abs(Z-c.Z)>14)continue;const[x,z]=M.para(c,X,Z),e=Math.abs(x-c.porta),w=c.wz(c.porta);{const W=c.wz(x);if(Math.abs(x)<c.L/2&&Math.abs(z)<W+.02){if(c.jarl&&Math.abs(x-14.2)<1.35&&Math.abs(z)<1.7)return Math.max(h,c.y+.27);return Math.max(h,c.y+(Math.abs(z)>W-(c.jarl?1.6:M.PLAT)&&!M.naPorta(c,x,z)?M.PLAT_Y:M.CHAO));}}if(e<(c.lp+.8)/2&&z>w-.2){if(z<c.zp)return Math.max(h,c.y+.09);if(z<c.zp+c.n*.32)return Math.max(h,mix(c.y+.09,c.yc,(z-c.zp)/(c.n*.32)));}}
 return Math.max(h,NADO);}
/* onde ninguém entra: fora da cidade, faixa dos muros de arrimo e leito do canal */
const noCanal=(X,Z)=>{if(X<104||X>132||Z<-100||Z>beira(X)-1.4)return false;for(let i=0;i<CANAL_P.length;i+=1){const p=CANAL_P[i];if(Math.abs(Z-p[1])<1.5&&Math.hypot(X-p[0],Z-p[1])<1.55)return true;}return false;};
export function vedado(X,Z){const d=Z-beira(X);if(X<LIM.x0||X>LIM.x1||d>LIM.mar)return true;if(X>210&&d<0&&P.estrada(X,Z)[0]>4.5&&alt(X,Z)>1)return true;const u=recuo(X,Z);if(u>113&&!(X>140&&P.estrada(X,Z)[0]<5))return true;
 /* o rochedo da stave é a pique: só se sobe pela escada de madeira */
 {const dx=X-STAVE.x,dz=(Z-STAVE.z)*.92,A=Math.atan2(dz,dx),e=Math.hypot(dx,dz)-STAVE.r-2.4*Math.sin(A*3+1)-1.6*Math.sin(A*5);if(e>-.5&&e<4.8&&naSubida(X,Z)===null){const s=P.subida(0);if(Math.hypot(X-s[0],Z-s[2])>4||alt(X,Z)>s[1]+1.2)return true;}}
 if(naPonte(X,Z)!==null)return false;if(noCanal(X,Z))return true;
 if(u>24&&u<78&&Math.hypot(X-STAVE.x,Z-STAVE.z)>33)for(const[a,b,x0,x1]of MUROS)if(u>a&&u<b&&X>x0-.6&&X<x1){for(const e of ESCADAS)if(Math.abs(X-e.X)<e.m-.12&&Z<e.z0+.6&&Z>e.z1-.6)return false;if(a<30){if(X<-73.5&&naRampa(X,Z)!==null)return false;for(const m of ARM)if(Math.abs(X-m.X)<6){const l=M.para(m,X,Z);if(ponte(m,l)||Math.abs(l[0])<m.W/2&&Math.abs(l[1])<m.D/2+.1)return false;}}return true;}
 return false;}
const DIR=[...Array(8)].map((_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
const aperto=(X,Z,h,r)=>{for(const[a,b]of DIR){const x=X+a*r*.75,z=Z+b*r*.75;if(piso(x,z)-h>1||vedado(x,z))return true;}return false;};
/* borda do navio: por dentro, só se sai pela prancha */
const amurada=(X0,Z0,X1,Z1)=>{const a=!!dentroN(X0,Z0),b=!!dentroN(X1,Z1);return a!==b&&!(naPrancha(X0,Z0)||naPrancha(X1,Z1));};
/* barranco: mais de 50 graus em meio metro não se sobe nem se desce */
const INC=.62;const barranco=(X0,Z0,X1,Z1,b)=>{const dx=X1-X0,dz=Z1-Z0,l=Math.hypot(dx,dz);if(l<1e-4)return false;if(naEscada(X1,Z1)!==null||naEscada(X1+dx/l*.5,Z1+dz/l*.5)!==null)return false;const p=piso(X1+dx/l*.5,Z1+dz/l*.5);if(p<-1)return false;return p-b>INC&&alt(X1,Z1)>=b-.02?true:b-p>INC&&b-p<9&&alt(X1,Z1)>=b-.02&&Z1<beira(X1)-1.6;};
export function pode(X0,Z0,X1,Z1,r=.4){if(vedado(X1,Z1)||amurada(X0,Z0,X1,Z1))return false;const a=piso(X0,Z0),b=piso(X1,Z1),agua=a<-1;
 if(b<-1&&dentroC(X1,Z1)&&!(agua&&dentroC(X0,Z0)))return false;
 if(b-a>(agua?DAGUA-NADO:SOBE))return false;if(a-b>DESCE&&!(b<-1))return false;
 if(!agua&&b>-1&&barranco(X0,Z0,X1,Z1,b))return false;
 if(!agua&&b>-1&&aperto(X1,Z1,b,r)&&!aperto(X0,Z0,a,r))return false;return true;}
export function empurra(p,r0){for(let k=0;k<3;k++){let n=0;const L=CEL.get(ck(Math.floor(p.x/4),Math.floor(p.z/4)));if(!L)return;for(const o of L){if(p.y<o.y0-.2||p.y>o.y1)continue;const r=r0-(o.f||0),dx=p.x-o.X,dz=p.z-o.Z;
   if(o.r!==undefined){const d=Math.hypot(dx,dz),m=o.r+r;if(d<m){const k=d>1e-4?m/d:0;p.x=k?o.X+dx*k:o.X+m;p.z=k?o.Z+dz*k:o.Z;n++;}continue;}
   if(Math.abs(dx)+Math.abs(dz)>(o.mx+o.mz)*1.42+r+2)continue;let x=dx*o.c-dz*o.s,z=dx*o.s+dz*o.c;const cx=clamp(x,-o.mx,o.mx),cz=clamp(z,-o.mz,o.mz),ex=x-cx,ez=z-cz,d=Math.hypot(ex,ez);if(d>=r)continue;
   if(d>1e-4){x=cx+ex/d*r;z=cz+ez/d*r;}else{const a=o.mx-Math.abs(x),b=o.mz-Math.abs(z);if(a<b)x=Math.sign(x||1)*(o.mx+r);else z=Math.sign(z||1)*(o.mz+r);}
   p.x=o.X+x*o.c+z*o.s;p.z=o.Z-x*o.s+z*o.c;n++;}if(!n)return;}}
export const livre=(X,Z,y,r)=>{const p={x:X,z:Z,y};empurra(p,r);return Math.hypot(p.x-X,p.z-Z)<.02;};
/* um passo: anda em pedaços de 12 cm, escorrega na parede, nunca atravessa */
export function mover(p,dx,dz,r=.4){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));for(let i=0;i<n;i++){const sx=dx/n,sz=dz/n;for(const[a,b]of[[sx,sz],[sx,0],[0,sz]]){if(!a&&!b)continue;const q={x:p.x+a,z:p.z+b,y:piso(p.x,p.z)};empurra(q,r);if(!pode(p.x,p.z,q.x,q.z,r))continue;q.y=piso(q.x,q.z);if(!livre(q.x,q.z,q.y,r-.03))continue;p.x=q.x;p.z=q.z;p.y=q.y;break;}}return p;}
/* escada de mão na ponta de cada píer: de onde se sai da água */
export const naEscadinha=(X,Z)=>{if(piso(X,Z)>-1)return null;for(const p of PIERES)if(Math.hypot(X-p.X,Z-p.z1-.4)<1.5)return p;return null;};
