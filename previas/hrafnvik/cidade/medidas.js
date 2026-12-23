/* Hrafnvik inteira, fase 3. Medidas únicas para o desenho e para a colisão. Eixos de planta.js: X ao longo do fiorde, Z+ para a água, y sobre a água. */
import*as P from'../concept/planta.js';
export const{alt,caisY,beira,onda,N,ss,mix,clamp,zu,ang,STAVE,rampa,subida,RAMPA,SUB}=P;
export const LIM={x0:-124,x1:240,mar:62},CAIS={x0:-76,x1:130,dentro:-1.5,fora:6.6};
export const recuo=(X,Z)=>{const q=beira(X)-Z;return q-onda(X)*ss(16,30,q);};
export const PIERES=[-42,-6,32,70].map(X=>({X,L:23,m:1.8,y:2.0}));
/* escadas de pedra entre terraços: X, recuo de baixo e de cima, meia largura */
export const ESCADAS=P.ESC.map(([X,u0,u1,m])=>({X,u0,u1,m,n:u0<30?1:u0<60?2:3}));
export const MUROS=[[24.1,30.3,-74,137],[49.1,55.1,-66,137],[71.1,77.1,-66,136]];
export const H1=3.5,HE=6.6,BAL=.75,ZL=-1.4,ESC_X=1.9,ESC_M=.58,ESC_Z=5.1,PISO=.12;
/* X, largura, turfa, pedra, lado da escada, folhas da porta */
export const ARM=[[-61,8.4,1,1,1,2,2],[-50.8,9.2,0,0,-1,2,0],[-21.5,8.2,0,1,1,2,2],[-11,9.6,1,0,-1,2,0],[0,8.4,0,0,1,1.7,2],[10.4,9,1,1,-1,2,1.6],[38.6,9.4,0,0,1,0,2],[49.4,8.4,1,1,-1,2,2],[77,8.6,1,0,1,2,1.8],[87.4,9.6,0,1,-1,1.6,2],[98,8.2,0,0,1,2,0]].map(([X,W,turfa,pedra,lado,p,q])=>({X,W,D:12.4,turfa,pedra,lado,abre:[p,q]}));
export const CASAS=[[-50,41.5,18,7.4],[-15,41.5,21,8.2],[12,41.5,17,7.2],[45,41.5,22,8.4],[82,41,17,7],[-46,64.5,17,7],[-22,64.5,19,7.6],[14,64.5,24,8.4],[62,64.5,22,8],[99,64,14,6.6],[149,69,19,7.6],[-52,88.5,19,7.4],[52,88.5,17,7.2],[86,88.5,20,7.8]].map(([X,u,L,W],i)=>({X,u,L,W,gira:[0,.03,-.05,.04,-.02][i%5],porta:L*(i%2?-.25:.22),lp:1.5,fera:i%3===2?0:.9+(i%2)*.15,talha:i%4===0})).concat([{X:P.JARL.x,u:88.5,L:33,W:11,gira:0,porta:-10.5,lp:2.4,jarl:1}]);
/* navios atracados: escala, lado em que fica o píer */
export const NAVIOS=[[-37.6,18.5,11.5,-42],[-10.4,19,10.4,-6],[27.6,18.6,12,32],[74.4,18.2,11,70]].map(([X,dz,s,p])=>({X,dz,s,k:s/10.4,pier:p,lado:Math.sign(p-X),y:.62*s/10.4}));
export const casco=(n,d)=>{d=Math.abs(d)/n.k;return n.k*(d>8.6?0:d<3.4?2.75:mix(2.75,.7,(d-3.4)/5.2));},convesM=(n,d)=>{d=Math.abs(d)/n.k;return n.k*(d>7?0:d<4?1.4:mix(1.4,.6,(d-4)/3));};
export const BAIXOS=[-64,-34,86].map(x0=>({x0,x1:x0+9,fora:3,y:.75,ex0:x0+.6,ex1:x0+3.2}));
export const BOTES=[[-57,8.9,.05],[-60,11.5,.2],[88,9.4,3.1],[-29.5,8.9,.06],[-46.6,14,1.5],[36.4,20,1.62],[66,14,1.5],[-90,3.2,.3],[-104,3,.1]].map(([X,q,ry])=>[X,q+(q>8&&q<11?2.4:0),ry]);
export const VARAIS=[[-119,8,10],[-106,8.5,12],[-92,8,10],[-84,16,9],[204,14,9,1.2]],REDES=[-78,-70];
export const LAMP=[[-32,34.6],[29,34.6],[67,34.8],[-5,58.6],[45,58.8],[92,59],[-30,81.5],[34,81.5],[70,82]],BRAS=[[-30,8],[20,8],[57,8],[104,8]];
/* gente parada, só para escala: X, distância da beira (q) ou recuo (u), giro */
export const GENTE=[[-60,-3,1.6],[-52,4,.3],[-47,-2,1.5],[-24,-4,2.2],[-14,5,.4],[-3,3,-1.4],[6,5.2,2.9],[17,4,1.6],[18.2,4.8,-1.5],[27,-2,1.5],[42,3,-1.6],[60,4,1.6],[73,5,.2],[86,6,1],[96,-3,-1.5],[-34,33,0,1],[4,32.5,-1.6,1],[30,34,2,1],[58,33,1.4,1],[-8,57,1.5,1],[20,58,-1.6,1],[90,58,0,1],[-20,80.5,1.5,1],[26,80,-1.4,1],[62,81,1.6,1],[171.4,10,1.2],[164,9.6,1.5],[186,10.6,.4],[195,17,1.2]];
export const PEDRAS=[[199,-41,5.4,1.35],[196.5,-55.5,4.4,1.75],[187,-43.5,3.6,.35],[178,-42.6,4.2,.1],[168,-43,3.2,-.1]],NAUS=[[163,-62,17,.12],[181,-64,20,-.18],[159,-80,13,.3],[172,-78,14,.05]];
export const PONTES=[],CANAL_P=[];export const EST_X=176;
export const prepara=()=>{for(const a of ARM){a.a=ang(a.X);a.Z=beira(a.X)-10.4-a.D/2;a.y=Math.max(alt(a.X,a.Z+a.D/2),alt(a.X,a.Z-a.D/2+1));a.yt=alt(a.X,zu(a.X,31))+.1;a.yl=a.yt-a.y;a.H=HE+a.W*.62;a.yr=alt(a.X,a.Z+a.D/2+1.6);}
 for(const c of CASAS){c.Z=zu(c.X,c.u);c.a=ang(c.X)+c.gira;const p=(x,z)=>alt(...de(c,x,z));c.y=c.jarl?Math.max(p(0,0),p(17,0),p(-17,0))+.5:Math.max(p(0,0),p(c.L/2,0),p(-c.L/2,0),p(0,c.W/2))+.12;c.wz=x=>c.W/2*(1-.17*Math.pow(2*x/c.L,2));c.zp=c.wz(c.porta)+1.72;/* fim da laje da porta */c.yc=p(c.porta,c.zp+1.8);c.n=Math.max(1,Math.ceil((c.y+.09-c.yc)/.2));}
 for(const p of PIERES){p.z0=beira(p.X)+6;p.z1=p.z0+p.L;}for(const n of NAVIOS){n.Z=beira(n.X)+n.dz;const x0=n.pier-n.lado*1.62;n.pr={x0,x1:n.X+n.lado*.65,y0:2.06,y1:n.y+.04,z:n.Z-2.2,m:.5};}
 PONTES.splice(0,9,...P.pontes());CANAL_P.splice(0,999,...P.canalPontos());};
export const para=(a,X,Z)=>{const c=Math.cos(a.a),s=Math.sin(a.a),x=X-a.X,z=Z-a.Z;return[x*c-z*s,x*s+z*c];},de=(a,x,z)=>{const c=Math.cos(a.a),s=Math.sin(a.a);return[a.X+x*c+z*s,a.Z-x*s+z*c];};
export const SV={X:STAVE.x,Z:STAVE.z,a:-.42,y:STAVE.y+.15};
/* pedra i (t 0..1) do contorno de um barco de pedra: [X,Z,altura] */
export const nau=(x,z,l,ry,f)=>{const a=f*6.283,t=Math.cos(a),zz=Math.sin(a)>=0?1:-1,lx=t*l/2,lz=zz*l*.15*Math.pow(1-t*t,.8),c=Math.cos(ry),s=Math.sin(ry);return[x+lx*c+lz*s,z-lx*s+lz*c,.75+1.5*Math.pow(Math.abs(t),6)];};

/* ================= INTERIORES: a mesma lista desenha e colide. [tipo, x, z, giro, meia largura, meio fundo] no eixo da casa; meia largura 0 = não colide ================= */
export const OFICIO=['pescador','tecelã','carpinteiro','cozinheira','escudeiro'];
export const PLAT=1.25,PLAT_Y=.47,CHAO=.09;
export const heDe=c=>c.jarl?3.9:2.75,topoDe=c=>c.jarl?12.2:2.75+c.W*.62;
export const teto=(c,x,z)=>{const H=topoDe(c)-.75*Math.pow(2*x/c.L,2),w=c.wz(x)+.85;return H+(heDe(c)-.62-H)*Math.abs(z)/w;};
export const naPorta=(c,x,z,f=.75)=>z>0&&Math.abs(x-c.porta)<c.lp/2+f;
export function moveis(c,i){const M=[],s=-Math.sign(c.porta),E=c.L/2,p=(t,x,z,g=0,mx=0,mz=0)=>M.push([t,x,z,g,mx,mz]),pl=c.jarl?1.6:PLAT;
 const n=Math.round((c.L-3)/(c.jarl?3.3:2.9));for(let k=0;k<=n;k++){const x=-E+1.5+k*(c.L-3)/n;for(const q of[-1,1]){const z=q*(c.wz(x)-pl-.14);if(!naPorta(c,x,z,.35))p('esteio',x,z,0,.13,.13);}}
 if(c.jarl){p('lareira',1,0,0,5,.62);for(const q of[-1,1]){p('mesa',2.2,q*2.75,0,4.3,.42);}p('trono',14.2,0,-Math.PI/2,.75,.75);p('barril',-15.2,-2.6,0,.4,.4);p('barril',-15.3,-1.6,0,.4,.4);p('barril',-15.2,1.2,0,.4,.4);p('caixote',-13.9,-3.1,.2,.32,.6);p('castical',13.6,1.7);p('castical',13.6,-1.7);for(const x of[-7,0,7,12])for(const q of[-1,1])p('escudo',x+1.4,q*5.1,q>0?Math.PI:0);for(const x of[-3.5,3.5,10])for(const q of[-1,1])p('pano',x+1.4,q*5.0,q>0?Math.PI:0);p('corvo',14.9,0);return M;}
 const t=i%5,hx=s*c.L*.10;p('lareira',hx,0,0,1.25,.48);p('panela',hx+.2,0);p('banco',hx-s*1.75,.15,.6,.22,.22);p('banco',hx+s*1.9,-.4,2,.22,.22);
 /* fundo da casa: cama, baú e o ofício */const f=s*(E-1.1);p('cama',s*(E-1.3),-(c.wz(E-1.3)-.68),0,1.0,.5);p('cama',s*(E-3.6),-(c.wz(E-3.6)-.68),0,1.0,.5);p('bau',s*(E-.75),.1,Math.PI/2,.3,.5);p('prateleira',s*(E-.25),1.5,-s*Math.PI/2);
 const g=-s*(E-.8);p('barril',g,-.9,0,.4,.4);p('barril',g,.05,0,.4,.4);p('balde',g-s*-.85,-.2,0,.2,.2);p('caixote',g+s*.1,1.2,Math.PI/2*0,.28,.58);
 const wx=s*(E-3.3);if(t===1){p('tear',wx,1.15,0,.85,.2);p('roca',wx-s*1.9,.9,.8,.35,.35);p('cesto',wx-s*1.2,1.35);p('pano',s*(E-5),-(c.wz(E-5)-.14),0);}
 else if(t===2){p('bancada',wx,.95,0,1.1,.36);p('tabuas',0,-(c.wz(0)-.6),0);p('caixote',wx-s*2.1,.9,.3,.32,.6);}
 else if(t===3){p('mesa',wx,.95,0,1.05,.4);p('ervas',hx,0);p('pote',wx+.5,.95);p('cesto',wx-s*1.6,1.2);}
 else if(t===4){p('bancada',wx,.95,0,1.1,.36);for(const d of[-4,-1.5,1,3.5])p('escudo',d,-(c.wz(d)-.16),0);}
 else{p('rede',wx,1.1,0,1.1,.2);p('peixes',hx+s*2.6,0);p('cesto',wx-s*1.8,1.2);}
 return M;}
export const MOB_STAVE=(()=>{const M=[];for(const x of[-4.9,-2.45,0,2.45,4.9])for(const z of[-3.1,3.1])M.push(['coluna',x,z,0,.22,.22]);for(const x of[-2.6,-.9,.8,2.5])for(const q of[-1,1])M.push(['assento',x,q*1.75,0,.2,.95]);M.push(['altar',-5.3,0,Math.PI/2,.5,1.0],['castical',-5.1,.75],['castical',-5.1,-.75],['ave',-6.2,0],['vela',-4.4,2],['vela',-4.4,-2],['vela',5.6,3.9],['vela',5.6,-3.9],['pano',-6.75,3,Math.PI/2],['pano',-6.75,-3,Math.PI/2]);return M;})();
