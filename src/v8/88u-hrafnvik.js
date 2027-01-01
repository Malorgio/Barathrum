/* ---------- V8.88u — HRAFNVIK: PISO E COLISÃO ----------
   GERADO por ferramentas/hrafnvik.py a partir de previas/hrafnvik/cidade (medidas.js e colisao.js). Não editar aqui. */
{
  const S=V8.hrafnvik,MOD={planta:S.P},AG=-6,hyp=Math.hypot;
  MOD.medidas=(()=>{const P=MOD.planta;
const{alt,caisY,beira,onda,N,ss,mix,clamp,zu,ang,STAVE,rampa,subida,RAMPA,SUB}=P;
const LIM={x0:-124,x1:240,mar:62},CAIS={x0:-76,x1:130,dentro:-1.5,fora:6.6};
const recuo=(X,Z)=>{const q=beira(X)-Z;return q-onda(X)*ss(16,30,q);};
const PIERES=[-42,-6,32,70].map(X=>({X,L:23,m:1.8,y:2.0}));
const ESCADAS=P.ESC.map(([X,u0,u1,m])=>({X,u0,u1,m,n:u0<30?1:u0<60?2:3}));
const MUROS=[[24.1,30.3,-74,137],[49.1,55.1,-66,137],[71.1,77.1,-66,136]];
const H1=3.5,HE=6.6,BAL=.75,ZL=-1.4,ESC_X=1.9,ESC_M=.58,ESC_Z=5.1,PISO=.12;
const ARM=[[-61,8.4,1,1,1,2,2],[-50.8,9.2,0,0,-1,2,0],[-21.5,8.2,0,1,1,2,2],[-11,9.6,1,0,-1,2,0],[0,8.4,0,0,1,1.7,2],[10.4,9,1,1,-1,2,1.6],[38.6,9.4,0,0,1,0,2],[49.4,8.4,1,1,-1,2,2],[77,8.6,1,0,1,2,1.8],[87.4,9.6,0,1,-1,1.6,2],[98,8.2,0,0,1,2,0]].map(([X,W,turfa,pedra,lado,p,q])=>({X,W,D:12.4,turfa,pedra,lado,abre:[p,q]}));
const CASAS=[[-50,41.5,18,7.4],[-15,41.5,21,8.2],[12,41.5,17,7.2],[45,41.5,22,8.4],[82,41,17,7],[-46,64.5,17,7],[-22,64.5,19,7.6],[14,64.5,24,8.4],[62,64.5,22,8],[99,64,14,6.6],[149,69,19,7.6],[-52,88.5,19,7.4],[52,88.5,17,7.2],[86,88.5,20,7.8]].map(([X,u,L,W],i)=>({X,u,L,W,gira:[0,.03,-.05,.04,-.02][i%5],porta:L*(i%2?-.25:.22),lp:1.5,fera:i%3===2?0:.9+(i%2)*.15,talha:i%4===0})).concat([{X:P.JARL.x,u:88.5,L:33,W:11,gira:0,porta:-10.5,lp:2.4,jarl:1}]);
const NAVIOS=[[-37.6,18.5,11.5,-42],[-10.4,19,10.4,-6],[27.6,18.6,12,32],[74.4,18.2,11,70]].map(([X,dz,s,p])=>({X,dz,s,k:s/10.4,pier:p,lado:Math.sign(p-X),y:.62*s/10.4}));
const casco=(n,d)=>{d=Math.abs(d)/n.k;return n.k*(d>8.6?0:d<3.4?2.75:mix(2.75,.7,(d-3.4)/5.2));},convesM=(n,d)=>{d=Math.abs(d)/n.k;return n.k*(d>7?0:d<4?1.4:mix(1.4,.6,(d-4)/3));};
const BAIXOS=[-64,-34,86].map(x0=>({x0,x1:x0+9,fora:3,y:.75,ex0:x0+.6,ex1:x0+3.2}));
const BOTES=[[-57,8.9,.05],[-60,11.5,.2],[88,9.4,3.1],[-29.5,8.9,.06],[-46.6,14,1.5],[36.4,20,1.62],[66,14,1.5],[-90,3.2,.3],[-104,3,.1]].map(([X,q,ry])=>[X,q+(q>8&&q<11?2.4:0),ry]);
const VARAIS=[[-119,8,10],[-106,8.5,12],[-92,8,10],[-84,16,9],[204,14,9,1.2]],REDES=[-78,-70];
const LAMP=[[-32,34.6],[29,34.6],[67,34.8],[-5,58.6],[45,58.8],[92,59],[-30,81.5],[34,81.5],[70,82]],BRAS=[[-30,8],[20,8],[57,8],[104,8]];
const GENTE=[[-60,-3,1.6],[-52,4,.3],[-47,-2,1.5],[-24,-4,2.2],[-14,5,.4],[-3,3,-1.4],[6,5.2,2.9],[17,4,1.6],[18.2,4.8,-1.5],[27,-2,1.5],[42,3,-1.6],[60,4,1.6],[73,5,.2],[86,6,1],[96,-3,-1.5],[-34,33,0,1],[4,32.5,-1.6,1],[30,34,2,1],[58,33,1.4,1],[-8,57,1.5,1],[20,58,-1.6,1],[90,58,0,1],[-20,80.5,1.5,1],[26,80,-1.4,1],[62,81,1.6,1],[171.4,10,1.2],[164,9.6,1.5],[186,10.6,.4],[195,17,1.2]];
const PEDRAS=[[199,-41,5.4,1.35],[196.5,-55.5,4.4,1.75],[187,-43.5,3.6,.35],[178,-42.6,4.2,.1],[168,-43,3.2,-.1]],NAUS=[[163,-62,17,.12],[181,-64,20,-.18],[159,-80,13,.3],[172,-78,14,.05]];
const PONTES=[],CANAL_P=[];const EST_X=176;
const prepara=()=>{for(const a of ARM){a.a=ang(a.X);a.Z=beira(a.X)-10.4-a.D/2;a.y=Math.max(alt(a.X,a.Z+a.D/2),alt(a.X,a.Z-a.D/2+1));a.yt=alt(a.X,zu(a.X,31))+.1;a.yl=a.yt-a.y;a.H=HE+a.W*.62;a.yr=alt(a.X,a.Z+a.D/2+1.6);}
 for(const c of CASAS){c.Z=zu(c.X,c.u);c.a=ang(c.X)+c.gira;const p=(x,z)=>alt(...de(c,x,z));c.y=c.jarl?Math.max(p(0,0),p(17,0),p(-17,0))+.5:Math.max(p(0,0),p(c.L/2,0),p(-c.L/2,0),p(0,c.W/2))+.12;c.wz=x=>c.W/2*(1-.17*Math.pow(2*x/c.L,2));c.zp=c.wz(c.porta)+1.72;/* fim da laje da porta */c.yc=p(c.porta,c.zp+1.8);c.n=Math.max(1,Math.ceil((c.y+.09-c.yc)/.2));}
 for(const p of PIERES){p.z0=beira(p.X)+6;p.z1=p.z0+p.L;}for(const n of NAVIOS){n.Z=beira(n.X)+n.dz;const x0=n.pier-n.lado*1.62;n.pr={x0,x1:n.X+n.lado*.65,y0:2.06,y1:n.y+.04,z:n.Z-2.2,m:.5};}
 PONTES.splice(0,9,...P.pontes());CANAL_P.splice(0,999,...P.canalPontos());};
const para=(a,X,Z)=>{const c=Math.cos(a.a),s=Math.sin(a.a),x=X-a.X,z=Z-a.Z;return[x*c-z*s,x*s+z*c];},de=(a,x,z)=>{const c=Math.cos(a.a),s=Math.sin(a.a);return[a.X+x*c+z*s,a.Z-x*s+z*c];};
const SV={X:STAVE.x,Z:STAVE.z,a:-.42,y:STAVE.y+.15};
const nau=(x,z,l,ry,f)=>{const a=f*6.283,t=Math.cos(a),zz=Math.sin(a)>=0?1:-1,lx=t*l/2,lz=zz*l*.15*Math.pow(1-t*t,.8),c=Math.cos(ry),s=Math.sin(ry);return[x+lx*c+lz*s,z-lx*s+lz*c,.75+1.5*Math.pow(Math.abs(t),6)];};
const OFICIO=['pescador','tecelã','carpinteiro','cozinheira','escudeiro'];
const PLAT=1.25,PLAT_Y=.47,CHAO=.09;
const heDe=c=>c.jarl?3.9:2.75,topoDe=c=>c.jarl?12.2:2.75+c.W*.62;
const teto=(c,x,z)=>{const H=topoDe(c)-.75*Math.pow(2*x/c.L,2),w=c.wz(x)+.85;return H+(heDe(c)-.62-H)*Math.abs(z)/w;};
const naPorta=(c,x,z,f=.75)=>z>0&&Math.abs(x-c.porta)<c.lp/2+f;
function moveis(c,i){const M=[],s=-Math.sign(c.porta),E=c.L/2,p=(t,x,z,g=0,mx=0,mz=0)=>M.push([t,x,z,g,mx,mz]),pl=c.jarl?1.6:PLAT;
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
const MOB_STAVE=(()=>{const M=[];for(const x of[-4.9,-2.45,0,2.45,4.9])for(const z of[-3.1,3.1])M.push(['coluna',x,z,0,.22,.22]);for(const x of[-2.6,-.9,.8,2.5])for(const q of[-1,1])M.push(['assento',x,q*1.75,0,.2,.95]);M.push(['altar',-5.3,0,Math.PI/2,.5,1.0],['castical',-5.1,.75],['castical',-5.1,-.75],['ave',-6.2,0],['vela',-4.4,2],['vela',-4.4,-2],['vela',5.6,3.9],['vela',5.6,-3.9],['pano',-6.75,3,Math.PI/2],['pano',-6.75,-3,Math.PI/2]);return M;})();

  return{alt,caisY,beira,onda,N,ss,mix,clamp,zu,ang,STAVE,rampa,subida,RAMPA,SUB,moveis,LIM,CAIS,recuo,PIERES,ESCADAS,MUROS,H1,HE,BAL,ZL,ESC_X,ESC_M,ESC_Z,PISO,ARM,CASAS,NAVIOS,casco,convesM,BAIXOS,BOTES,VARAIS,REDES,LAMP,BRAS,GENTE,PEDRAS,NAUS,PONTES,CANAL_P,EST_X,prepara,para,de,SV,nau,OFICIO,PLAT,PLAT_Y,CHAO,heDe,topoDe,teto,naPorta,MOB_STAVE};})();
  MOD.colisao=(()=>{/* Piso e colisão de Hrafnvik inteira, sem gráficos: roda na prévia, no teste e, depois, dentro do jogo.
   Mesmo contrato do jogo: piso(x,z) devolve uma altura por ponto. mover() decide o passo. */
const M=MOD.medidas;const P=MOD.planta;
const{mix,clamp,ss,LIM,CAIS,PIERES,ESCADAS,MUROS,ARM,NAVIOS,BAIXOS,CASAS,PONTES,CANAL_P,H1,ZL,ESC_X,ESC_M,ESC_Z,PISO,STAVE,SV,RAMPA,SUB}=M;
const HP=Math.PI/2;
const G={x0:-130,z0:-132,p:.5,W:761,H:460},GA=new Float32Array(G.W*G.H).fill(NaN),BA=new Float32Array(1530).fill(NaN);
const beira=X=>{const u=clamp((X-G.x0)*4,0,BA.length-1.01),i=u|0,g=k=>BA[k]===BA[k]?BA[k]:BA[k]=M.beira(G.x0+k/4);return mix(g(i),g(i+1),u-i);};
const alt=(X,Z)=>{const u=(X-G.x0)/G.p,v=(Z-G.z0)/G.p;if(u<0||v<0||u>=G.W-1||v>=G.H-1)return M.alt(X,Z);const i=u|0,j=v|0,g=(a,b)=>{const k=b*G.W+a;return GA[k]===GA[k]?GA[k]:GA[k]=M.alt(G.x0+a*G.p,G.z0+b*G.p);};return mix(mix(g(i,j),g(i+1,j),u-i),mix(g(i,j+1),g(i+1,j+1),u-i),v-j);};
function usaTri(t){const v=k=>[(t[k]-G.x0)/G.p,t[k+1],(t[k+2]-G.z0)/G.p],tri=(p,q,r)=>{const x0=Math.max(0,Math.ceil(Math.min(p[0],q[0],r[0]))),x1=Math.min(G.W-1,Math.floor(Math.max(p[0],q[0],r[0]))),z0=Math.max(0,Math.ceil(Math.min(p[2],q[2],r[2]))),z1=Math.min(G.H-1,Math.floor(Math.max(p[2],q[2],r[2])));if(x0>x1||z0>z1)return;const d=(q[2]-r[2])*(p[0]-r[0])+(r[0]-q[0])*(p[2]-r[2]);if(Math.abs(d)<1e-9)return;for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const a=((q[2]-r[2])*(i-r[0])+(r[0]-q[0])*(j-r[2]))/d,e=((r[2]-p[2])*(i-r[0])+(p[0]-r[0])*(j-r[2]))/d,f=1-a-e;if(a<-1e-6||e<-1e-6||f<-1e-6)continue;const y=a*p[1]+e*q[1]+f*r[1],k=j*G.W+i;if(!(GA[k]>=y))GA[k]=y;}};for(let k=0;k<t.length;k+=9)tri(v(k),v(k+3),v(k+6));}
function usaChao(D){let o=0;[[441,241,1],[281,221],[81,81],[281,130],[226,56],[170,26,1]].forEach(([W,H,sim])=>{const b=o*5;o+=W*H;if(!sim)return;const v=k=>[(D[b+k*5]-G.x0)/G.p,D[b+k*5+1],(D[b+k*5+2]-G.z0)/G.p],tri=(p,q,r)=>{const x0=Math.max(0,Math.ceil(Math.min(p[0],q[0],r[0]))),x1=Math.min(G.W-1,Math.floor(Math.max(p[0],q[0],r[0]))),z0=Math.max(0,Math.ceil(Math.min(p[2],q[2],r[2]))),z1=Math.min(G.H-1,Math.floor(Math.max(p[2],q[2],r[2])));if(x0>x1||z0>z1)return;const d=(q[2]-r[2])*(p[0]-r[0])+(r[0]-q[0])*(p[2]-r[2]);if(Math.abs(d)<1e-9)return;for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const a=((q[2]-r[2])*(i-r[0])+(r[0]-q[0])*(j-r[2]))/d,e=((r[2]-p[2])*(i-r[0])+(p[0]-r[0])*(j-r[2]))/d,f=1-a-e;if(a<-1e-6||e<-1e-6||f<-1e-6)continue;const y=a*p[1]+e*q[1]+f*r[1],k=j*G.W+i;if(!(GA[k]>=y))GA[k]=y;}};
 for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i,A=v(a),B=v(a+1),C=v(a+W),E=v(a+W+1);tri(A,C,B);tri(B,C,E);}});}
const recuo=(X,Z)=>{const q=beira(X)-Z;return q-M.onda(X)*ss(16,30,q);};
const NADO=-1.62,SOBE=.5,DESCE=1.1,DAGUA=.95;
const SOL=[];const CEL=new Map(),ck=(a,b)=>a*4096+b;
const poe=o=>{SOL.push(o);const R=(o.r!==undefined?o.r:Math.hypot(o.mx,o.mz))+1;for(let a=Math.floor((o.X-R)/4);a<=Math.floor((o.X+R)/4);a++)for(let b=Math.floor((o.Z-R)/4);b<=Math.floor((o.Z+R)/4);b++){const k=ck(a,b);if(!CEL.has(k))CEL.set(k,[]);CEL.get(k).push(o);}return o;};
const caixa=(X,Z,mx,mz,a=0,y0=-9,y1=999,f=0)=>poe({X,Z,mx,mz,c:Math.cos(a),s:Math.sin(a),a,y0,y1,f}),circ=(X,Z,r,y0=-9,y1=999)=>poe({X,Z,r,y0,y1}),
/* corrimão: fino, o corpo encosta mais perto do que numa parede */trilho=(X,Z,mx,mz,a,y0,y1)=>caixa(X,Z,mx,mz,a,y0,y1,.15);
const corr=(ax,az,bx,bz,y0,y1)=>trilho((ax+bx)/2,(az+bz)/2,Math.hypot(bx-ax,bz-az)/2,.05,-Math.atan2(bz-az,bx-ax),y0,y1);
const COISAS=[],ARV=[],POVO=[];/* tralha, árvores e gente: desenhadas e colididas pela mesma lista */
const RAIO={barril:.42,caixote:.55,fardos:.7,rolo:.42,lampada:.16,braseiro:.5};
const coisa=(t,X,Z,g=0,r=RAIO[t])=>{const y=piso(X,Z);COISAS.push([t,X,Z,y,g]);circ(X,Z,r,y-.6,y+1.6);};
function monta(){M.prepara();SOL.length=COISAS.length=ARV.length=POVO.length=0;CEL.clear();for(const e of ESCADAS){e.z0=M.zu(e.X,e.u0);e.z1=M.zu(e.X,e.u1);e.ya=alt(e.X,e.z0)+.05;e.yb=alt(e.X,e.z1)+.09;}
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
  {let[X,Z]=M.de(c,c.porta-c.lp/2+.06,c.wz(c.porta)+.12-c.lp/2);c.fA=caixa(X,Z,.05,c.lp/2,c.a);[X,Z]=M.de(c,c.porta,c.wz(c.porta)+.12);c.fF=caixa(X,Z,c.lp/2,.08,c.a);porta(c,1);}
  const ne=Math.round(c.L/2.5);for(const s of[-1,1])for(let i=0;i<=ne;i++){const x=mix(-c.L/2+.3,c.L/2-.3,i/ne);if(s>0&&Math.abs(x-c.porta)<2.2)continue;const[X,Z]=M.de(c,x,s*(c.wz(x)+1.0));circ(X,Z,.24);}
  if(c.jarl)for(const x of[-c.L/2+2.2,-c.L/2+9.8]){let[X,Z]=M.de(c,x,c.W/2+2.4);circ(X,Z,.5);[X,Z]=M.de(c,x+(x<-10?-1.2:1.2),c.W/2+4.4);circ(X,Z,.16);}}
 for(const n of NAVIOS)for(const d of[-1.4,0,1.4])caixa(n.X,n.Z+d*n.k,.42*n.k,.7*n.k,0,-1,3);
 for(let i=0;i<13;i++){const a=P.rampa(i/13),b=P.rampa(Math.min(1,(i+1)/13));corr(a[0],a[2]+1.65,b[0],b[2]+1.65,a[1]-.8,b[1]+1.4);}
 for(let i=0;i<14;i++){const a=P.subida(i/14),b=P.subida((i+1)/14),f=p=>[p[0]+Math.cos(p[3])*1.25,p[2]+Math.sin(p[3])*1.25];corr(...f(a),...f(b),a[1]-1,b[1]+1.4);}
 for(const[x,y,z]of PONTES)for(const s of[-1.6,1.6])corr(x-2.5,z+s,x+2.5,z+s,y-1,y+2);
 /* pedras de ladeira das escadas */for(const e of ESCADAS)for(const s of[-1,1])trilho(e.X+s*(e.m+.3),(e.z0+e.z1)/2,.24,(e.z0-e.z1)/2,0,-9,99);
 for(const e of ESCADAS)if(e.n===1)corr(e.X-2,e.z0,e.X-2,e.z1,-9,99);
 {const l=(x,z,mx,mz,f)=>{const[X,Z]=M.de(SV,x,z);(f?trilho:caixa)(X,Z,mx,mz,SV.a);},c=(x,z,r)=>{const[X,Z]=M.de(SV,x,z);circ(X,Z,r);};for(const s of[-1,1]){l(0,s*5,7.2,.2);l(7,s*2.98,.2,2.05);}l(-7,0,.2,5.1);for(const[t,x,z,g,mx,mz]of M.MOB_STAVE)if(mx){const[X,Z]=M.de(SV,x,z);if(t==='coluna')circ(X,Z,mx);else caixa(X,Z,mx,mz,SV.a);}l(-9.4,0,2.5,3.2);for(const s of[-1,1]){l(0,s*6.8,9,.08,1);l(9,s*4.2,.08,2.6,1);c(11.7,s*1.45,.18);c(11.3,s*3.4,.5);}l(-9,0,.08,6.8,1);
  const C=STAVE;for(const[a,d,q]of[[2.5,17,5.2],[2.95,18,4.6],[3.4,17.5,5.4],[-2.3,17.5,4.8],[-1.75,17.5,5.4],[-1.2,17,4.6],[1.9,17.6,4.4]])caixa(C.x+Math.cos(a)*d,C.z+Math.sin(a)*d,q/2+.1,1,a);for(const[a,d]of[[1.6,17.5],[1.3,18.7],[-.75,18]])circ(C.x+Math.cos(a)*d,C.z+Math.sin(a)*d,1);}
 {const X=M.EST_X,zq=(x,q)=>beira(x)-q,z=zq(X,19);caixa(X,z,4.05,7.3);caixa(X,z,2.6,12.6);const g=zq(X+7.6,15);for(const[a,b]of[[2.3,-2.6],[2.3,2.8],[-2.2,0]])circ(X+7.6+a*.85,g+b*.85,.45);caixa(X+9.2,g,.8,1.5);
  for(const[x,q,l,ry]of[[160,24,7.5,.2],[159,14,6.5,-.1],[190,32,9,.35],[198,9.5,8,-.1]])caixa(x,zq(x,q),l/2+.35,1.45,ry);for(const[x,q]of[[165.5,9],[167.5,11.6]])circ(x,zq(x,q),.95);caixa(187,zq(187,9),3.4,.85,.5);caixa(199,zq(199,20),6,1.7,-HP+.2);
  for(const[x,q,ry]of[[184,4,1.3],[191,4.5,1.5],[153,4,1.7]])caixa(x,zq(x,q),2.9,.95,ry);for(const[x,q]of[[168,6],[169,7],[182,12]])circ(x,zq(x,q),.42);circ(183.5,zq(183.5,26),.5);circ(170,zq(170,29),.16);
  galpao(147,zq(147,22),8.6,15,M.ang(147));}
 galpao(130.5,-34,8,11,0);caixa(130.5,-34.5,.8,5,0);caixa(132.9,-33,1.1,3.3,0);caixa(122.6,-38.4,1.1,3,0);caixa(125.6,-38.4,2.6,.3,0,-9,11);caixa(116.6,-13.2,1,2.6,0);for(const a of[-2.4,2.4])for(const b of[-2,2])circ(121.4+a,-11.4+b,.2);circ(120.6,-13.2,.85);
 for(const[x,z,h,ry]of M.PEDRAS)caixa(x,z,h*.24+.1,.38,ry);for(const s of[-1,1])circ(203,-46+s*3.4,.32);caixa(192.5,-46.4,1.2,.85,.4);
 for(const[x,z,l,ry]of M.NAUS){const n=Math.round(l*1.5);for(let i=0;i<n;i++){const[a,b]=M.nau(x,z,l,ry,i/n);circ(a,b,.36);}caixa(x,z,3.2,1,ry);}
 for(const[x,q,l,g]of M.VARAIS)caixa(x,beira(x)-q,l/2+.2,1.75,g??M.ang(x)+.05);for(const x of M.REDES)caixa(x,beira(x)-9,2.65,.2);
 for(const[x,q,ry]of M.BOTES)caixa(x,beira(x)+q,2.7,.75,ry,-9,1);
 let sm=71;const R=()=>{sm=(sm*16807)%2147483647;return sm/2147483647;},zq=(x,q)=>beira(x)-q;
 const A=[[['barril',-3.2,4.9],['barril',-3.3,4.05],['barril',-2.6,4.6],['fardos',-2.9,1.2],['caixote',-3.2,-.6],['caixote',-2.2,-.75]],[['fardos',-1.9,-4.9],['rolo',-2,-2.2],['barril',2.1,-5.2],['caixote',2.2,-4.2]]],
  B=[[['barril',-3.9,4.8],['barril',-3.95,3.9],['fardos',-3.6,2.2],['fardos',-3.7,.6],['caixote',-3.8,-.7],['rolo',-1.6,-.7]],[['fardos',-2.4,-4.6],['caixote',-2.5,-2.6],['barril',2.4,-5.2],['rolo',2.6,-2.6]]];
 ARM.forEach((a,i)=>{for(const l of a.W>=9.2?B:A)for(const[t,x,z]of l){if(z>-1&&Math.abs(x)>a.W/2-.75&&0)continue;const[X,Z]=M.de(a,x*a.lado*(a.W<9.2&&a.W>8.9?1.08:1),z);coisa(t,X,Z,x*2+i);}});
 const T_=['barril','barril','caixote','fardos','rolo'],perto=(X,L,d)=>L.some(x=>Math.abs(X-x)<d);
 for(let X=-73;X<127;X+=mix(3.2,6,R())){const doc=R()<.6,q=doc?mix(-5.5,-4.6,R()):mix(8.4,9.2,R());if(perto(X,[104,108,112],3.4)||perto(X,ESCADAS.filter(e=>e.n===1).map(e=>e.X),2.8))continue;if(doc&&(perto(X,PIERES.map(p=>p.X),3)||BAIXOS.some(b=>X>b.ex0-1&&X<b.ex1+2)))continue;if(!doc&&perto(X,ARM.map(a=>a.X),5.2))continue;const n=1+(R()*3|0),t=T_[R()*5|0];for(let k=0;k<n;k++)if(livre(X+k*.95,zq(X+k*.95,q+(k%2)*.35),2,.6))coisa(t,X+k*.95,zq(X+k*.95,q+(k%2)*.35),R()*6);}
 PIERES.forEach((p,i)=>{const s=i%2?1:-1;coisa('barril',p.X-1.2*s,p.z1-2.4);coisa('rolo',p.X-1.1*s,p.z1-6,0);coisa('caixote',p.X+1.15*s,p.z0+4.6);coisa('lampada',p.X+1.5*s,p.z1-1.1);});
 for(let X=-68;X<130;X+=19){if(perto(X,[108],3)||perto(X,PIERES.map(p=>p.X),2.2))X+=3;coisa('lampada',X,zq(X,-6.1));}for(const[X,u]of M.LAMP)coisa('lampada',X,M.zu(X,u));for(const[X,q]of M.BRAS)coisa('braseiro',X,zq(X,q));
 for(let i=0;i<5000&&ARV.length<44;i++){const x=mix(-124,212,R()),z=mix(-126,-34,R()),u=recuo(x,z),q=beira(x)-z;if(q<33||x>137&&q<40)continue;if([33,57.5,80.5].some(t=>Math.abs(u-t)<4.6)||x>140&&z>-64)continue;const g=Math.hypot(alt(x+1.2,z)-alt(x-1.2,z),alt(x,z+1.2)-alt(x,z-1.2))/2.4;if(g>.8)continue;if(Math.hypot(x-STAVE.x,z-STAVE.z)<30)continue;if(CASAS.some(c=>{const[a,b]=M.para(c,x,z);return Math.abs(a)<c.L/2+3&&Math.abs(b)<c.W/2+3.6;}))continue;if(ESCADAS.some(e=>Math.abs(x-e.X)<3.5&&z<e.z0+4&&z>e.z1-4)||CANAL_P.some(p=>Math.hypot(x-p[0],z-p[1])<4)||M.NAUS.some(n=>Math.hypot(x-n[0],z-n[1])<n[2]/2+2)||ARV.some(a=>Math.hypot(x-a[0],z-a[1])<4))continue;ARV.push([x,z,alt(x,z),mix(6,13,R()),R()*6.28]);circ(x,z,.32);}
 M.GENTE.forEach(([X,q,r,u],i)=>{const Z=u?M.zu(X,q):zq(X,q),y=piso(X,Z);if(livre(X,Z,y,.4)&&y>-1){POVO.push([i,X,Z,r,y]);}});
}
const porta=(c,v)=>{c.fA.y1=v?999:-99;c.fF.y1=v?-99:999;};
function galpao(x,z,W,D,a){const f={X:x,Z:z,a};for(let i=0;i<=5;i++)for(const s of[-1,1]){const[X,Z]=M.de(f,s*W/2,-D/2+i*D/5);circ(X,Z,.22);}if(W>8.2){const[X,Z]=M.de(f,0,1.5);caixa(X,Z,.95,2.9,a);}}
const noNavio=(X,Z)=>{for(const n of NAVIOS)if(Math.abs(X-n.X)<3.4&&Math.abs(Z-n.Z)<11)return n;return null;};
const dentroN=(X,Z)=>{const n=noNavio(X,Z);return n&&Math.abs(X-n.X)<M.convesM(n,Z-n.Z)?n:null;},dentroC=(X,Z)=>{const n=noNavio(X,Z);return!!n&&Math.abs(X-n.X)<M.casco(n,Z-n.Z);};
const naPrancha=(X,Z)=>{const n=noNavio(X,Z);if(!n)return null;const p=n.pr,t=(X-p.x0)/(p.x1-p.x0);return t>-.12&&t<=1&&Math.abs(Z-p.z)<p.m?[p,clamp(t,0,1)]:null;};
const ponte=(a,l)=>Math.abs(l[0])<1&&l[1]<=-a.D/2+.05;
const naRampa=(X,Z)=>{if(X<RAMPA.X0||X>RAMPA.X1)return null;const r=P.rampa((X-RAMPA.X0)/(RAMPA.X1-RAMPA.X0));return Math.abs(Z-r[2])<RAMPA.m?r[1]:null;};
const TESTE={semSubida:0,semEscada:0};
const naSubida=(X,Z)=>{if(TESTE.semSubida)return null;const dx=X-STAVE.x,dz=Z-STAVE.z,d=Math.hypot(dx,dz);if(d>32||d<14)return null;const a=Math.atan2(dz,dx),t=(a-SUB.a0)/(SUB.a1-SUB.a0);if(t<-.01||t>1)return null;const s=P.subida(Math.max(0,t));return Math.abs(d-s[4])<SUB.m?s[1]:null;};
const naPonte=(X,Z)=>{for(const[x,y,z]of PONTES)if(Math.abs(X-x)<2.7&&Math.abs(Z-z)<1.6)return y+.11;return null;};
const naEscada=(X,Z)=>{if(TESTE.semEscada)return null;for(const e of ESCADAS)if(Math.abs(X-e.X)<e.m&&Z<=e.z0&&Z>=e.z1)return mix(e.ya,e.yb,(e.z0-Z)/(e.z0-e.z1));return null;};
function piso(X,Z){const b=beira(X),d=Z-b,h=alt(X,Z);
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
const noCanal=(X,Z)=>{if(X<104||X>132||Z<-100||Z>beira(X)-1.4)return false;for(let i=0;i<CANAL_P.length;i+=1){const p=CANAL_P[i];if(Math.abs(Z-p[1])<1.5&&Math.hypot(X-p[0],Z-p[1])<1.55)return true;}return false;};
function vedado(X,Z){const d=Z-beira(X);if(X<LIM.x0||X>LIM.x1||d>LIM.mar)return true;if(X>210&&d<0&&P.estrada(X,Z)[0]>4.5&&alt(X,Z)>1)return true;const u=recuo(X,Z);if(u>113&&!(X>140&&P.estrada(X,Z)[0]<5))return true;
 {const dx=X-STAVE.x,dz=(Z-STAVE.z)*.92,A=Math.atan2(dz,dx),e=Math.hypot(dx,dz)-STAVE.r-2.4*Math.sin(A*3+1)-1.6*Math.sin(A*5);if(e>-.5&&e<4.8&&naSubida(X,Z)===null){const s=P.subida(0);if(Math.hypot(X-s[0],Z-s[2])>4||alt(X,Z)>s[1]+1.2)return true;}}
 if(naPonte(X,Z)!==null)return false;if(noCanal(X,Z))return true;
 if(u>24&&u<78&&Math.hypot(X-STAVE.x,Z-STAVE.z)>33)for(const[a,b,x0,x1]of MUROS)if(u>a&&u<b&&X>x0-.6&&X<x1){for(const e of ESCADAS)if(Math.abs(X-e.X)<e.m-.12&&Z<e.z0+.6&&Z>e.z1-.6)return false;if(a<30){if(X<-73.5&&naRampa(X,Z)!==null)return false;for(const m of ARM)if(Math.abs(X-m.X)<6){const l=M.para(m,X,Z);if(ponte(m,l)||Math.abs(l[0])<m.W/2&&Math.abs(l[1])<m.D/2+.1)return false;}}return true;}
 return false;}
const DIR=[...Array(8)].map((_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
const aperto=(X,Z,h,r)=>{for(const[a,b]of DIR){const x=X+a*r*.75,z=Z+b*r*.75;if(piso(x,z)-h>1||vedado(x,z))return true;}return false;};
const amurada=(X0,Z0,X1,Z1)=>{const a=!!dentroN(X0,Z0),b=!!dentroN(X1,Z1);return a!==b&&!(naPrancha(X0,Z0)||naPrancha(X1,Z1));};
const INC=.62;const barranco=(X0,Z0,X1,Z1,b)=>{const dx=X1-X0,dz=Z1-Z0,l=Math.hypot(dx,dz);if(l<1e-4)return false;if(naEscada(X1,Z1)!==null||naEscada(X1+dx/l*.5,Z1+dz/l*.5)!==null)return false;const p=piso(X1+dx/l*.5,Z1+dz/l*.5);if(p<-1)return false;return p-b>INC&&alt(X1,Z1)>=b-.02?true:b-p>INC&&b-p<9&&alt(X1,Z1)>=b-.02&&Z1<beira(X1)-1.6;};
function pode(X0,Z0,X1,Z1,r=.4){if(vedado(X1,Z1)||amurada(X0,Z0,X1,Z1))return false;const a=piso(X0,Z0),b=piso(X1,Z1),agua=a<-1;
 if(b<-1&&dentroC(X1,Z1)&&!(agua&&dentroC(X0,Z0)))return false;
 if(b-a>(agua?DAGUA-NADO:SOBE))return false;if(a-b>DESCE&&!(b<-1))return false;
 if(!agua&&b>-1&&barranco(X0,Z0,X1,Z1,b))return false;
 if(!agua&&b>-1&&aperto(X1,Z1,b,r)&&!aperto(X0,Z0,a,r))return false;return true;}
function empurra(p,r0){for(let k=0;k<3;k++){let n=0;const L=CEL.get(ck(Math.floor(p.x/4),Math.floor(p.z/4)));if(!L)return;for(const o of L){if(p.y<o.y0-.2||p.y>o.y1)continue;const r=r0-(o.f||0),dx=p.x-o.X,dz=p.z-o.Z;
   if(o.r!==undefined){const d=Math.hypot(dx,dz),m=o.r+r;if(d<m){const k=d>1e-4?m/d:0;p.x=k?o.X+dx*k:o.X+m;p.z=k?o.Z+dz*k:o.Z;n++;}continue;}
   if(Math.abs(dx)+Math.abs(dz)>(o.mx+o.mz)*1.42+r+2)continue;let x=dx*o.c-dz*o.s,z=dx*o.s+dz*o.c;const cx=clamp(x,-o.mx,o.mx),cz=clamp(z,-o.mz,o.mz),ex=x-cx,ez=z-cz,d=Math.hypot(ex,ez);if(d>=r)continue;
   if(d>1e-4){x=cx+ex/d*r;z=cz+ez/d*r;}else{const a=o.mx-Math.abs(x),b=o.mz-Math.abs(z);if(a<b)x=Math.sign(x||1)*(o.mx+r);else z=Math.sign(z||1)*(o.mz+r);}
   p.x=o.X+x*o.c+z*o.s;p.z=o.Z-x*o.s+z*o.c;n++;}if(!n)return;}}
const livre=(X,Z,y,r)=>{const p={x:X,z:Z,y};empurra(p,r);return Math.hypot(p.x-X,p.z-Z)<.02;};
function mover(p,dx,dz,r=.4){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));for(let i=0;i<n;i++){const sx=dx/n,sz=dz/n;for(const[a,b]of[[sx,sz],[sx,0],[0,sz]]){if(!a&&!b)continue;const q={x:p.x+a,z:p.z+b,y:piso(p.x,p.z)};empurra(q,r);if(!pode(p.x,p.z,q.x,q.z,r))continue;q.y=piso(q.x,q.z);if(!livre(q.x,q.z,q.y,r-.03))continue;p.x=q.x;p.z=q.z;p.y=q.y;break;}}return p;}
const naEscadinha=(X,Z)=>{if(piso(X,Z)>-1)return null;for(const p of PIERES)if(Math.hypot(X-p.X,Z-p.z1-.4)<1.5)return p;return null;};

  return{usaTri,usaChao,monta,piso,vedado,pode,empurra,mover,beira,alt,NADO,SOBE,DESCE,DAGUA,SOL,caixa,circ,COISAS,ARV,POVO,porta,TESTE,livre,naEscadinha};})();

  const P=S.P,M=MOD.medidas,Q=MOD.colisao;S.M=M;S.Q=Q;let pronta=false;
  /* os sólidos são postos quando a obra abre: até lá vale o chão da ilha */
  S.solidos=()=>{Q.monta();pronta=true;S.solido=1;};
  const L_=(x,z)=>P.local(x,z),dentro=(x,z,ja)=>{if(!pronta&&!ja||Math.abs(x-P.O[0])>330||Math.abs(z-P.O[1])>330)return null;const p=L_(x,z),X=p[0],Z=p[1];if(X<M.LIM.x0+.6||X>M.LIM.x1-.6)return null;const d=Z-Q.beira(X);return d>M.LIM.mar-1||d<-150?null:p;};S.dentro2=dentro;
  /* o piso vale antes de os sólidos entrarem: quem continua o jogo no pier não acorda na água debaixo dele */
  S.piso=(x,z)=>{const p=dentro(x,z,1);if(!p)return null;const h=Q.piso(p[0],p[1]);return!(h>=-1)?null:h+AG;};
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z),d=S.piso(x,z);return d===null?h:Math.max(h,d);};
  const _ta=terrainAt;terrainAt=function(zn,x,z){const t=_ta(zn,x,z);return zn==='vila'&&t.water&&S.piso(x,z)!==null?{...t,water:false,speed:1,hide:false}:t;};
  const _col=collide;collide=function(pos,r,zone='vila'){const p=zone==='vila'?dentro(pos.x,pos.z):null;if(!p){if(pos.hra)pos.hra.em=0;return _col(pos,r,zone);}
    const a=pos.hra||(pos.hra={x:1e9,z:0,em:0});if(a.em&&hyp(a.x-pos.x,a.z-pos.z)<2.5){const[ex,ez]=L_(a.x,a.z),E={x:ex,z:ez,y:Q.piso(ex,ez)};Q.mover(E,p[0]-ex,p[1]-ez,.4);[pos.x,pos.z]=P.mundo(E.x,E.z);a.x=pos.x;a.z=pos.z;return;}
    const E={x:p[0],z:p[1],y:Q.piso(p[0],p[1])};Q.empurra(E,.4);[pos.x,pos.z]=P.mundo(E.x,E.z);a.x=pos.x;a.z=pos.z;a.em=1;};
  const _dv=V8.distVila;V8.distVila=(x,z)=>dentro(x,z)?50:_dv(x,z);
  S.emCasa=v=>{for(const c of[...M.CASAS,{...M.SV,L:14,W:10}]){const[a,b]=M.para(c,v.x,v.z);if(Math.abs(a)<c.L/2&&Math.abs(b)<c.W/2&&v.y>c.y-1&&v.y<c.y+8)return true;}return false;};
  /* câmera: não atravessa parede nem telhado, por dentro e por fora. f encolhe o miolo quando se está dentro */
  const VOL=()=>S.vol||(S.vol=[...M.CASAS.map(c=>({c,w:c.L/2,d:x=>c.wz(x),t:(x,z)=>M.teto(c,x,z)})),{c:M.SV,w:7,d:()=>5,t:(x,z)=>Math.abs(z)>3.3||Math.abs(x)>5.1?8:13.2},...M.ARM.map(a=>({c:a,w:a.W/2,d:()=>a.D/2,t:x=>M.HE+(a.H-M.HE)*(1-Math.min(1,Math.abs(x)/a.W*2))}))].map(o=>({...o,R:Math.hypot(o.w,o.d(0))+1})));
  const em=(o,X,Y,Z,f)=>{if(Math.abs(X-o.c.X)>o.R||Math.abs(Z-o.c.Z)>o.R)return false;const[a,b]=M.para(o.c,X,Z),h=Y-o.c.y;return Math.abs(a)<o.w-f&&Math.abs(b)<o.d(a)-f&&h>-.6&&h<o.t(a,b)-f;};
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;if(!dentro(player.pos.x,player.pos.z))return false;const p=L_(player.pos.x,player.pos.z),q=L_(x,z),py=Q.piso(p[0],p[1])+1.2,Y=y-AG;
    if(Y<Q.alt(q[0],q[1])+.15)return true;const eu=VOL().find(o=>em(o,p[0],py,p[1],0));if(eu)return!em(eu,q[0],Y,q[1],.28);return VOL().some(o=>em(o,q[0],Y,q[1],-.25));};
  /* da água só se sobe pela escada na ponta de cada píer */
  S.escadinhas=()=>{for(const p of M.PIERES){const[x,z]=P.mundo(p.X,p.z1+.5);addInteract('vila',x,z,2.2,'Subir pela escada',()=>{const[a,b]=P.mundo(p.X,p.z1-.8),d=hyp(a-player.pos.x,b-player.pos.z)||1;/* mão e pé por vez (89zzp1); se não couber dali, vale o jeito antigo */if(V8.escala&&V8.escala.daAgua((a-player.pos.x)/d,(b-player.pos.z)/d,2.6))return;player.pos.x=a;player.pos.z=b;if(player.pos.hra)player.pos.hra.em=0;player.swimming=false;},{cond:()=>player.swimming&&!(V8.escala&&V8.escala.on)});}};
}
