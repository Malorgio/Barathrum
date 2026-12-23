/* Quem mora onde e o que faz em cada hora. Sem desenho: serve à página, às rotas (rotas.mjs) e aos testes.
 lugar: {x,z,r (giro),a (0 em pé, 1 trabalha, 2 sentado), s:[X,Z,Y] assento, c: casa} */
import*as M from'./medidas.js';import*as Q from'./colisao.js';
export const LUGAR=[],PES=[];
const lug=(x,z,r,a=0,s=null,c=-1)=>{LUGAR.push({x,z,r,a,s,c});return LUGAR.length-1;};
/* ponto livre mais perto, para ninguém parar dentro de barril */
const solto=(x,z)=>{for(let d=0;d<3;d+=.25)for(let k=0;k<(d?16:1);k++){const X=x+Math.cos(k*.3927)*d,Z=z+Math.sin(k*.3927)*d,y=Q.piso(X,Z);if(y>-1&&!Q.vedado(X,Z)&&Q.livre(X,Z,y,.4))return[X,Z];}return null;};
export function monta(){LUGAR.length=PES.length=0;const G=Q.POVO,n=G.length;
 const em=(ci,x,z,r,a,sx,sz,sy)=>{const c=M.CASAS[ci],p=solto(...M.de(c,x,z));if(!p)return-1;const S=sx===undefined?null:[...M.de(c,sx,sz),c.y+sy];return lug(p[0],p[1],r+c.a,a,S,ci);};
 const J=14,jc=M.CASAS[J];let vaga=0;
 G.forEach(([fig,X,Z,r],i)=>{const h=i%14,c=M.CASAS[h],q=i<14?-1:1,s=-Math.sign(c.porta),hx=s*c.L*.10,w=c.wz(hx)-M.PLAT;
  /* em casa: sentado na beira do estrado, virado para o fogo; quem mora do mesmo lado senta mais para o fundo */
  /* longe dos esteios */const es=M.moveis(c,h).filter(m=>m[0]==='esteio').map(m=>m[1]);let sx=hx+(q<0?-.5:.6);for(const d of[0,.4,-.4,.7,-.7])if(es.every(e=>Math.abs(sx+d-e)>.55)){sx+=d;break;}
  const lar=em(h,sx,q*(w-.62),q<0?0:Math.PI,2,sx,q*(w+.14),M.PLAT_Y);
  const p0=solto(X,Z),A=lug(p0[0],p0[1],r,i%3===0?1:0);
  /* segundo ponto do dia: o vizinho do mesmo nível, ou a porta de casa */
  const v=G.filter((g,k)=>k!==i&&Math.abs(g[4]-G[i][4])<2.2&&Math.hypot(g[1]-X,g[2]-Z)>7).sort((a,b)=>Math.hypot(a[1]-X,a[2]-Z)-Math.hypot(b[1]-X,b[2]-Z))[i%2];
  const pv=v&&solto(v[1]+1.1,v[2]+.5),B=pv?lug(pv[0],pv[1],v[3]+Math.PI):A;
  const pp=solto(...M.de(c,c.porta+q*.5,c.wz(c.porta)+2.9)),P=pp?lug(pp[0],pp[1],c.a+(q<0?1.2:-1.4)):A;
  let of=-1;if(i>=14){const t=h%5,wx=s*(c.L/2-3.3);if(t===1)of=em(h,wx,.45,0,1);else if(t===2||t===3||t===4)of=em(h,wx,.12,0,1);}
  let N=lar;if(i%3===1&&vaga<10){const k=vaga++,lado=k%2?1:-1,x=-1+(k>>1)*1.55;N=em(J,x,lado*4.0,lado<0?0:Math.PI,2,x,lado*(2.75+.68),.49);}
  if(i===n-1)N=em(J,12.4,0,-Math.PI/2,2,14.0,0,.79);
  PES.push({fig,casa:h,dia:of>=0?[of,P]:i%4===2?[A,B,P]:[A,B],tarde:i%2?[P]:[A,P],noite:i%5===0&&i<n-1?[A,B]:[N],boca:[lar]});});
 for(const p of PES)for(const k of['dia','tarde','noite','boca']){p[k]=p[k].filter((v,i,a)=>v>=0&&a.indexOf(v)===i);if(!p[k].length)p[k]=[p.dia[0]];}
 return PES;}
/* pares de lugares que alguém percorre */
export const pares=()=>{const S=new Set();for(const p of PES){const T=[...new Set([...p.dia,...p.tarde,...p.noite,...p.boca])];for(const a of T)for(const b of T)if(a<b)S.add(a+'-'+b);}return[...S];};
