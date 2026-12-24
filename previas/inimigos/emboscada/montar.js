/* Oficina da Emboscada: gente viva do MakeHuman (CC0) vestida por simulação -> pronto/corpo-0.bin (chefe), corpo-1.bin (redeiro), corpo-2.bin (besteira).
   Só roda ao refazer. O cru sai de ferramentas/vazio.py ... emboscada */
import {le,divide,normais,Perto,cai,pronta,guarda,copia,tri} from '../vazio/montar.js';import {ss,vn} from '/previas/ferrugal/trecho/kit.js';
const abs=Math.abs,max=Math.max,NOME=['faca','rede','besta'];
const engorda=(q,e)=>{const N=normais(q.P,tri(q));for(let i=0;i<q.P.length;i++)q.P[i]+=N[i]*(typeof e==='function'?e(i/3|0):e);return q;};
const malha=(q,f)=>{let I=tri(q);if(f)I=I.filter((_,k,a)=>f(q.P,a[k-k%3]));return{P:q.P,N:normais(q.P,I),I};};
/* pano esticado na cara ou na cabeça: a própria pele, afastada e alisada até perder nariz e boca miúdos */
const estica=(c,dentro,e,voltas)=>{const q=copia(c),n=q.P.length/3,I=tri(q),V=Array.from({length:n},()=>new Set());for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){V[I[i+k]].add(I[i+(k+1)%3]);V[I[i+(k+1)%3]].add(I[i+k]);}
  const L=[];for(let i=0;i<n;i++)if(dentro(q.P[i*3],q.P[i*3+1],q.P[i*3+2]))L.push([i,[...V[i]]]);const P0=q.P.slice(),N0=normais(q.P,I);
  for(let t=0;t<voltas;t++){const R=q.P.slice();for(const[i,v]of L)for(let k=0;k<3;k++){let a=0;for(const j of v)a+=q.P[j*3+k];R[i*3+k]=q.P[i*3+k]*.35+a/v.length*.65;}q.P=R;}
  /* nunca entra na pele */for(const[i]of L){const d=(q.P[i*3]-P0[i*3])*N0[i*3]+(q.P[i*3+1]-P0[i*3+1])*N0[i*3+1]+(q.P[i*3+2]-P0[i*3+2])*N0[i*3+2];const f=max(0,-d);for(let k=0;k<3;k++)q.P[i*3+k]+=N0[i*3+k]*f*.8;}
  const N=normais(q.P,I);for(const[i]of L)for(let k=0;k<3;k++)q.P[i*3+k]+=N[i*3+k]*(e+.0022*(vn(q.P[i*3]*40,q.P[i*3+1]*70,q.P[i*3+2]*40)-.3)+/* pregas que correm do nariz para a nuca */(voltas>50?.0042*(1-Math.abs(vn(q.P[i*3+2]*9,q.P[i*3+1]*62-q.P[i*3+2]*22,3)*2-1)):0));return q;};
const pescoco=(P,i)=>P[i*3+1]>1.40&&abs(P[i*3])<.17,mao=(P,i)=>abs(P[i*3])>.545;
export async function monta(q){const T0=performance.now(),dz=[],marca=s=>dz.push([s,Math.round(performance.now()-T0)]),{ossos,p}=await le('./bruto/emboscada.bin'),n=NOME[q],pc=k=>p[k+':'+n];marca('le');
  const c=divide(pc('corpo')),cg=divide(copia(c)),G=new Perto([malha(c)]),gola=(P,i)=>P[i*3+1]<1.50,tronco=(P,i)=>abs(P[i*3])<.23;marca('campo');
  /* túnica justa, para correr */let g=divide(copia(pc('tunica')));g=cai(g,G,{folga:[1.06,1.10,1.05][q],infla:.010,marg:.009,cinto:1.0,passos:90,preso:(x,y)=>.6*ss(1.395,1.425,y)});engorda(g,.003);marca('tunica');
  const calca=divide(copia(pc('calca'))),bota=pc('bota');
  /* gibão de couro por cima, sem manga (o corte é no sombreador) */
  const G2=new Perto([malha(c),malha(g)]);let k=divide(copia(pc('tunica')));engorda(k,.015);k=cai(k,G2,{folga:1.03,infla:.006,marg:.008,cinto:1.01,passos:80,preso:(x,y)=>.6*ss(1.395,1.425,y)});marca('gibao');
  /* pano grosso em volta do pescoço e dos ombros */
  const G3=new Perto([malha(c),malha(g),malha(calca),malha(k,tronco)]);let m=divide(copia(pc('capuzBaixo')));engorda(m,.010);m=cai(m,G3,{folga:[1.12,1.10,1.18][q],infla:.010,passos:95,marg:.009,preso:(x,y)=>.35*ss(1.42,1.46,y)});marca('gola');
  let h=null;if(q===0){const G4=new Perto([malha(c),malha(g),malha(k,tronco),malha(m,gola)]);h=divide(copia(pc('capuz')));h=cai(h,G4,{folga:1.07,passos:95,marg:.010,preso:(x,y)=>max(.55*ss(1.60,1.66,y),.35*ss(1.40,1.43,y)*ss(1.50,1.47,y))});marca('capuz');}
  /* pano no rosto (chefe, besteira) e lenço na cabeça (redeiro) */
  const naCara=(x,y,z)=>y>1.44&&y<1.66&&abs(x)<.13,naTesta=(x,y,z)=>y>1.62&&abs(x)<.13;
  const pano=q===1?estica(cg,naTesta,.0055,14):estica(cg,naCara,.0085,110);marca('pano');
  const GG=new Perto([malha(c),malha(g),malha(calca),malha(bota),malha(m),malha(k,tronco),...(h?[malha(h)]:[])]),PC=[],add=(...a)=>PC.push({v:q,...pronta(...a)});
  add(cg,'pele',GG,ossos,pescoco);add(c,'pele',GG,ossos,mao);for(const e of['l-eye','r-eye'])add(pc(e),'olho',GG,ossos);
  add(g,'tunica',GG,ossos);add(calca,'calca',GG,ossos);add(bota,'bota',GG,ossos);add(k,'gibao',GG,ossos,(P,i)=>abs(P[i*3])<.27);add(m,'gola',GG,ossos);if(h)add(h,'capuz',GG,ossos);
  add(pano,'pano',GG,ossos,(P,i)=>q===1?naTesta(P[i*3],P[i*3+1]-.004,P[i*3+2]):P[i*3+1]>1.455&&P[i*3+1]<1.645&&abs(P[i*3])<.12);marca('pronto');
  const r=await guarda(PC,ossos,'corpo-'+q+'.bin','emboscada');marca('guarda');return{r,dz,t:PC.map(q=>[q.mat,q.I.length/3])};}
