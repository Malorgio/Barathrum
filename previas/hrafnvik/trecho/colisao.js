/* Piso e colisão do trecho, sem gráficos: roda na prévia, no teste e, depois, dentro do jogo.
   Mesmo contrato do jogo: piso(x,z) devolve uma altura por ponto. mover() decide o passo. */
import*as M from'./medidas.js';
const{mix,clamp,LIM,CAIS,PIER,ESCADA,ARM,NAVIO,PRANCHA,BAIXO,CASA,H1,ZL,ESC_X,ESC_M,ESC_Z,PISO}=M;
/* o terreno e a beira ficam guardados em grade: o ruído da planta é caro para recalcular a cada passo */
const G={x0:-46,z0:-44,p:.5,W:109,H:213},GA=new Float32Array(G.W*G.H).fill(NaN),BA=new Float32Array(G.W*4).fill(NaN);
const beira=X=>{const u=clamp((X-G.x0)*4,0,BA.length-1.01),i=u|0,g=k=>BA[k]===BA[k]?BA[k]:BA[k]=M.beira(G.x0+k/4);return mix(g(i),g(i+1),u-i);};
const alt=(X,Z)=>{const u=(X-G.x0)/G.p,v=(Z-G.z0)/G.p;if(u<0||v<0||u>=G.W-1||v>=G.H-1)return M.alt(X,Z);const i=u|0,j=v|0,g=(a,b)=>{const k=b*G.W+a;return GA[k]===GA[k]?GA[k]:GA[k]=M.alt(G.x0+a*G.p,G.z0+b*G.p);};return mix(mix(g(i,j),g(i+1,j),u-i),mix(g(i,j+1),g(i+1,j+1),u-i),v-j);};
const recuo=(X,Z)=>{const q=beira(X)-Z;return q-M.onda(X)*M.ss(16,30,q);};
export const grade=()=>{for(let i=0;i<G.W;i++)for(let j=0;j<G.H;j++)alt(G.x0+i*G.p,G.z0+j*G.p);};
export const NADO=-1.62,SOBE=.5,DESCE=1.1,DAGUA=.95;
let escA,escB,z0E,z1E;export const SOL=[];
/* caixa girada e círculo; y0..y1 é a faixa de altura em que o obstáculo existe */
export const caixa=(X,Z,mx,mz,a=0,y0=-9,y1=99)=>SOL.push({X,Z,mx,mz,c:Math.cos(a),s:Math.sin(a),a,y0,y1}),circ=(X,Z,r,y0=-9,y1=99)=>SOL.push({X,Z,r,y0,y1}),
/* corrimão: fino, o corpo encosta mais perto do que numa parede */trilho=(X,Z,mx,mz,a,y0,y1)=>{caixa(X,Z,mx,mz,a,y0,y1);SOL[SOL.length-1].f=.15;};
export const COISAS=[];/* [tipo,X,Z,y,giro]: tralha com corpo, desenhada e colidida pela mesma lista */
const coisa=(t,X,Z,g=0,r=.42)=>{const y=piso(X,Z);COISAS.push([t,X,Z,y,g]);circ(X,Z,r,y-.6,y+1.6);};
export function monta(){M.prepara();SOL.length=COISAS.length=0;
 z0E=M.zu(ESCADA.X,ESCADA.u0);z1E=M.zu(ESCADA.X,ESCADA.u1);escA=alt(ESCADA.X,z0E)+.05;escB=alt(ESCADA.X,z1E)+.09;
 for(const a of ARM){const m=(x,z,mx,mz,y0=-9,y1=99)=>{const[X,Z]=M.de(a,x,z);caixa(X,Z,mx,mz,a.a,y0,y1);},z1=a.D/2,w=a.W/2,e=.16+(a.pedra?.16:.05),yl=a.yt;
  for(const s of[-1,1])m(s*w,0,e,z1+.1);                                            /* paredes de lado */
  for(const s of[-1,1])m(s*(w+1.5)/2,z1,(w-1.5)/2,.14);                             /* frente, com vão de 3 m */
  for(const s of[-1,1])m(s*(w+.85)/2,-z1,(w-.85)/2,.14);                            /* fundo, com porta de 1,7 m para a passarela */
  for(const s of[-1,1])m(s*(w/2+1.38),-z1/2+ZL/2,(w/2-1.3)+.02,(z1+ZL)/2-.1,yl-1,99);/* beira do telhado: onde a cabeça não cabe */
  for(const x of[-w*.52,w*.52])m(x,ZL+.05,.13,.13,-9,yl-.6);                        /* esteios da frente do sótão */
  const g_=(x,z,mx,mz,y0,y1)=>{const[X,Z]=M.de(a,x,z);trilho(X,Z,mx,mz,a.a,y0,y1);},sx=a.lado*ESC_X;
  for(const s of[-1,1])g_(sx+s*(ESC_M+.03),(ZL+ESC_Z)/2,.04,(ESC_Z-ZL)/2,-9,yl+1);    /* corrimão da escada */
  for(const[p,q]of[[-w,sx-ESC_M-.03],[sx+ESC_M+.03,w]])if(q-p>.1)g_((p+q)/2,ZL+.02,(q-p)/2,.04,yl-.5,yl+2); /* guarda do sótão */
  {const zt=M.para(a,a.X,M.zu(a.X,31.3))[1]-.3,z0=-z1-.25;for(const s of[-1,1])g_(s,(z0+zt)/2,.05,(z0-zt)/2,yl-.6,yl+2);}/* guarda da passarela */
  a.abre.forEach((g,i)=>{const s=i?1:-1;if(g<.5)m(s*.75,z1+.12,.75,.07);else{const[x,z]=[s*1.5+s*Math.cos(Math.PI-g)*.75,z1+.12+Math.sin(g)*.75];const[X,Z]=M.de(a,x,z);caixa(X,Z,.75,.07,a.a+s*g);}});
 }
 caixa(CASA.X,CASA.Z,CASA.L/2+.3,CASA.W/2+.35,CASA.a);{const px=CASA.L*.22;for(const s of[-1,1]){const[X,Z]=M.de(CASA,px+s*1.3,CASA.W/2+1.6);circ(X,Z,.2);}}
 const n=NAVIO;for(const d of[-1.4,0,1.4])caixa(n.X,n.Z+d,.42,.7,0,-1,3);
 /* tralha do cais, da rua e dos armazéns */
 const A=ARM[0],B=ARM[1],em=(a,t,x,z,g=0,r)=>{const[X,Z]=M.de(a,x,z);coisa(t,X,Z,g,r);};
 for(const[t,x,z]of[['barril',-3.2,4.9],['barril',-3.3,4.05],['barril',-2.6,4.6],['fardos',-2.9,1.2],['caixote',-3.2,-.6],['caixote',-2.2,-.75]])em(A,t,x,z,x);
 for(const[t,x,z]of[['fardos',-1.9,-4.9],['rolo',-2,-2.2],['barril',2.1,-5.2],['caixote',2.2,-4.2]])em(A,t,x,z,z);
 for(const[t,x,z]of[['barril',3.9,4.8],['barril',3.95,3.9],['fardos',3.6,2.2],['fardos',3.7,.6],['caixote',3.8,-.7],['rolo',1.6,-.7]])em(B,t,x,z,x);
 for(const[t,x,z]of[['fardos',2.4,-4.6],['caixote',2.5,-2.6],['barril',-2.4,-5.2],['rolo',-2.6,-2.6]])em(B,t,x,z,z);
 for(const[t,X,q]of[['barril',-28.4,8.6],['barril',-27.6,8.9],['rolo',-15.9,8.2],['caixote',-3.6,8.6],['caixote',-2.6,8.9],['fardos',-39,-4.6],['barril',-19.2,-5.4],['barril',-18.4,-5.2],['rolo',-13,-5.3],['fardos',0.5,-4.8]])coisa(t,X,beira(X)-q,X);
 coisa('barril',PIER.X+1.2,PIER.z1-2.4);coisa('rolo',PIER.X+1.1,PIER.z1-6,0,.36);coisa('caixote',PIER.X-1.15,PIER.z0+4.6);
 for(const X of[-30,-17,-.5])coisa('lampada',X,beira(X)+6.1,0,.16);coisa('lampada',PIER.X-1.5,PIER.z1-1.1,0,.16);coisa('lampada',-32,M.zu(-32,34.6),0,.16);coisa('braseiro',-25.4,beira(-25.4)-8.6,0,.5);
}
const naNave=(X,Z)=>{const d=Z-NAVIO.Z;return Math.abs(X-NAVIO.X)<NAVIO.meia(d);};
/* passarela: do fundo do armazém ao terraço */
const ponte=(a,l)=>Math.abs(l[0])<1&&l[1]<=-a.D/2+.05;
export function piso(X,Z){const b=beira(X),d=Z-b;let h=alt(X,Z);
 if(d>-1.7){if(d>=CAIS.dentro&&d<=CAIS.fora&&X>=CAIS.x0&&X<=CAIS.x1)return Math.max(h,M.caisY(X));
  if(Math.abs(X-PIER.X)<PIER.m&&d>0&&Z<=PIER.z1)return PIER.y+.03;
  if(X<=PRANCHA.x0+.25&&X>=PRANCHA.x1&&Math.abs(Z-PRANCHA.z)<PRANCHA.m)return mix(PRANCHA.y0,PRANCHA.y1,clamp((X-PRANCHA.x0)/(PRANCHA.x1-PRANCHA.x0),0,1));
  if(naNave(X,Z))return NAVIO.y;
  if(X>=BAIXO.x0&&X<=BAIXO.x1&&d>CAIS.fora&&d<7+BAIXO.fora){if(d<8.05&&X>BAIXO.ex0&&X<BAIXO.ex1)return mix(BAIXO.y+.05,M.caisY(X),(X-BAIXO.ex0)/(BAIXO.ex1-BAIXO.ex0));return BAIXO.y+.04;}
  return Math.max(h,NADO);}
 for(const a of ARM){if(Math.abs(X-a.X)>7||Z<a.Z-13||Z>a.Z+10)continue;const l=M.para(a,X,Z),[x,z]=l,z1=a.D/2,w=a.W/2;
  if(Math.abs(x)<w&&Math.abs(z)<=z1){if(z<ZL)return a.yt;const s=x*a.lado;if(s>ESC_X-ESC_M&&s<ESC_X+ESC_M&&z<ESC_Z)return mix(a.yt,a.y+PISO,(z-ZL)/(ESC_Z-ZL));return a.y+PISO;}
  if(Math.abs(x)<1.7&&z>z1&&z<z1+1.6)return Math.max(h,mix(a.y+PISO,a.yr,(z-z1)/1.6));/* rampa de pedra na soleira */
  if(ponte(a,l)&&recuo(X,Z)<31.2)return a.yt;}
 if(Math.abs(X-ESCADA.X)<ESCADA.m&&Z<=z0E&&Z>=z1E)return Math.max(h,mix(escA,escB,(z0E-Z)/(z0E-z1E)));
 return h;}
/* lugar onde ninguém entra: fora do trecho e a faixa dos muros de arrimo */
export function vedado(X,Z){if(X<LIM.x0||X>LIM.x1||Z>PIER.z1+14)return true;const u=recuo(X,Z);if(u>LIM.uFim)return true;
 if(u>24.1&&u<30.3){if(Math.abs(X-ESCADA.X)<ESCADA.m-.15)return false;for(const a of ARM)if(ponte(a,M.para(a,X,Z)))return false;return true;}return false;}
const DIR=[...Array(8)].map((_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
const aperto=(X,Z,h,r)=>{for(const[a,b]of DIR){const x=X+a*r*.75,z=Z+b*r*.75;if(piso(x,z)-h>1||vedado(x,z))return true;}return false;};
/* borda do navio: por dentro, só se sai pela prancha */
const amurada=(X0,Z0,X1,Z1)=>{const a=naNave(X0,Z0),b=naNave(X1,Z1);if(a===b)return false;const p=(X,Z)=>X<=PRANCHA.x0+.25&&X>=PRANCHA.x1&&Math.abs(Z-PRANCHA.z)<PRANCHA.m;return!(p(X0,Z0)||p(X1,Z1));};
export function pode(X0,Z0,X1,Z1,r=.4){if(vedado(X1,Z1)||amurada(X0,Z0,X1,Z1))return false;const a=piso(X0,Z0),b=piso(X1,Z1),agua=a<-1;
 if(b<-1&&Math.abs(X1-NAVIO.X)<NAVIO.casco(Z1-NAVIO.Z)&&!(agua&&Math.abs(X0-NAVIO.X)<NAVIO.casco(Z0-NAVIO.Z)))return false;/* ninguém nada por dentro do casco */
 if(b-a>(agua?DAGUA-NADO:SOBE))return false;if(a-b>DESCE&&!(b<-1))return false;
 if(!agua&&b>-1&&aperto(X1,Z1,b,r)&&!aperto(X0,Z0,a,r))return false;return true;}
export function empurra(p,r0){let r=r0;for(let k=0;k<3;k++){let n=0;for(const o of SOL){if(p.y<o.y0-.2||p.y>o.y1)continue;r=r0-(o.f||0);const dx=p.x-o.X,dz=p.z-o.Z;
   if(o.r!==undefined){const d=Math.hypot(dx,dz),m=o.r+r;if(d<m){const k=d>1e-4?m/d:0;p.x=k?o.X+dx*k:o.X+m;p.z=k?o.Z+dz*k:o.Z;n++;}continue;}
   if(Math.abs(dx)+Math.abs(dz)>o.mx+o.mz+r+2)continue;let x=dx*o.c-dz*o.s,z=dx*o.s+dz*o.c;const cx=clamp(x,-o.mx,o.mx),cz=clamp(z,-o.mz,o.mz),ex=x-cx,ez=z-cz,d=Math.hypot(ex,ez);if(d>=r)continue;
   if(d>1e-4){x=cx+ex/d*r;z=cz+ez/d*r;}else{const a=o.mx-Math.abs(x),b=o.mz-Math.abs(z);if(a<b)x=Math.sign(x||1)*(o.mx+r);else z=Math.sign(z||1)*(o.mz+r);}
   p.x=o.X+x*o.c+z*o.s;p.z=o.Z-x*o.s+z*o.c;n++;}if(!n)return;}}
export const livre=(X,Z,y,r)=>{const p={x:X,z:Z,y};empurra(p,r);return Math.hypot(p.x-X,p.z-Z)<.02;};
/* um passo: anda em pedaços de 12 cm, escorrega na parede, nunca atravessa */
export function mover(p,dx,dz,r=.4){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));for(let i=0;i<n;i++){const sx=dx/n,sz=dz/n;for(const[a,b]of[[sx,sz],[sx,0],[0,sz]]){if(!a&&!b)continue;const q={x:p.x+a,z:p.z+b,y:piso(p.x,p.z)};empurra(q,r);if(!pode(p.x,p.z,q.x,q.z,r))continue;q.y=piso(q.x,q.z);if(!livre(q.x,q.z,q.y,r-.03))continue;p.x=q.x;p.z=q.z;p.y=q.y;break;}}return p;}
/* escada de mão na ponta do píer: de onde sai da água */
export const naEscadinha=(X,Z)=>Math.hypot(X-PIER.X,Z-PIER.z1-.4)<1.5&&piso(X,Z)<-1;
