/* ---------- V8.16zh2 — O CHÃO DAS CIDADES NOVAS ----------
   O que toda cidade nova pergunta ao chão: distância à borda, à rua, à parede mais próxima, e os pisos em que se sobe.
   V8.chaoCidade(T,{cx:[x0,x1,z0,z1],vias,aberto,giro}) enche T e devolve as ferramentas. x leste, z sul, metros a partir do centro. */
V8.chaoCidade=(T,{cx:[X0,X1,Z0,Z1],vias=[],aberto=()=>false,giro={}})=>{
  const P=T.P,[OX,OZ]=P.O,{clamp}=V8,hyp=Math.hypot;T.OX=OX;T.OZ=OZ;
  const dentroCx=(X,Z)=>X-OX>X0&&X-OX<X1&&Z-OZ>Z0&&Z-OZ<Z1;
  const seg=(x,z,a,b)=>{const ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1);return hyp(x-a[0]-ux*t,z-a[1]-uz*t);};
  /* distância à borda da cidade: positiva por dentro */
  const L=P.limite,borda=T.borda=(x,z)=>{let d=1e9,c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){d=Math.min(d,seg(x,z,L[j],L[i]));if((L[i][1]>z)!==(L[j][1]>z)&&x<(L[j][0]-L[i][0])*(z-L[i][1])/(L[j][1]-L[i][1])+L[i][0])c=!c;}return c?d:-d;};
  /* ruas e estrada de chegada em quadros de 32 m: longe delas a pergunta sai de graça */
  const G=new Map(),chave=(a,b)=>(a+99)*256+b+99,todas=[...P.ruas.map(r=>[r[1]/2,r[2]]),...vias];
  for(const[l,p]of todas)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=l+6;for(let v=Math.floor((Math.min(a[1],b[1])-m)/32);v<=Math.floor((Math.max(a[1],b[1])+m)/32);v++)for(let u=Math.floor((Math.min(a[0],b[0])-m)/32);u<=Math.floor((Math.max(a[0],b[0])+m)/32);u++){const k=chave(u,v);(G.get(k)||G.set(k,[]).get(k)).push([a,b,l]);}}
  const rua=T.rua=(x,z)=>{const q=G.get(chave(Math.floor(x/32),Math.floor(z/32)));let d=9;if(q)for(const s of q)d=Math.min(d,seg(x,z,s[0],s[1])-s[2]);return d;};
  const cx=(x,z,a,b,w,d)=>hyp(Math.max(Math.abs(x-a)-w,0),Math.max(Math.abs(z-b)-d,0)),M=T.M=Object.fromEntries(P.marcos.map(([n,x,z,w,d,h,r])=>[n,{n,x,z,w,d,h,r}]));
  /* pegada do que foi construído: [x, z, meia largura, meio fundo, cos, sen, é de todos]. folga = metros até a mais próxima (até 9) */
  const GR=Math.PI/180,PEG=T.PEG=P.casas.map(c=>[c[0],c[1],c[2]/2,c[3]/2,Math.cos(c[5]*GR),Math.sin(c[5]*GR),0]);for(const k in M){const m=M[k];if(!aberto(k)){const a=giro[k]??m.r*GR;PEG.push([m.x,m.z,m.w/2,m.d/2,Math.cos(a),Math.sin(a),1]);}}
  const GP=new Map();for(const c of PEG){const R=hyp(c[2],c[3])+9;for(let v=Math.floor((c[1]-R)/16);v<=Math.floor((c[1]+R)/16);v++)for(let u=Math.floor((c[0]-R)/16);u<=Math.floor((c[0]+R)/16);u++){const k=chave(u,v);(GP.get(k)||GP.set(k,[]).get(k)).push(c);}}
  const local=(c,x,z)=>{const a=x-c[0],b=z-c[1];return[a*c[4]+b*c[5],b*c[4]-a*c[5]];},pegs=(x,z)=>GP.get(chave(Math.floor(x/16),Math.floor(z/16)))||[];
  const folga=T.folga=(x,z)=>{let d=9;for(const c of pegs(x,z)){const q=local(c,x,z);d=Math.min(d,hyp(Math.max(Math.abs(q[0])-c[2],0),Math.max(Math.abs(q[1])-c[3],0)));}return d;};
  T.casaEm=(x,z)=>folga(x,z)<.4;
  /* diante da porta de casa e em toda a volta do que é de todos nada nasce nem se larga */
  T.passagem=(x,z)=>{for(const c of pegs(x,z)){const q=local(c,x,z);if(c[6]?Math.abs(q[0])<c[2]+3&&Math.abs(q[1])<c[3]+3.4:Math.abs(q[0])<c[2]+.2&&q[1]>c[3]-1&&q[1]<c[3]+3.2)return true;}return false;};
  /* pisos de pedra em que se sobe: caixas giradas, a mais alta manda */
  const PG=new Map();T.PISOS=[];T.pisa=(f,x0,x1,z0,z1,y)=>{const o=[f,x0,x1,z0,z1,y];T.PISOS.push(o);const C=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].map(q=>f.m(...q)),a=C.map(q=>q[0]),b=C.map(q=>q[1]);for(let v=Math.floor(Math.min(...b)/16);v<=Math.floor(Math.max(...b)/16);v++)for(let u=Math.floor(Math.min(...a)/16);u<=Math.floor(Math.max(...a)/16);u++){const k=chave(u,v);(PG.get(k)||PG.set(k,[]).get(k)).push(o);}};
  T.piso=(x,z)=>{const q=PG.get(chave(Math.floor(x/16),Math.floor(z/16)));let y=-1e9;if(q)for(const[f,x0,x1,z0,z1,h]of q){const a=x-f.x,b=z-f.z,u=a*f.c+b*f.s,w=b*f.c-a*f.s;if(h>y&&u>x0&&u<x1&&w>z0&&w<z1)y=h;}return y;};
  const _ph=pisoH;pisoH=function(X,Z){const h=_ph(X,Z);return dentroCx(X,Z)?Math.max(h,T.piso(X-OX,Z-OZ)):h;};
  return{dentroCx,seg,cx,local,pegs};
};
