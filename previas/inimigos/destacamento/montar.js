/* Oficina do Destacamento: gente viva do MakeHuman (CC0) vestida por simulação -> pronto/corpo-0.bin (escudeiro) e corpo-1.bin (lanceiro). Só roda ao refazer.
   O cru sai de ferramentas/vazio.py ... guardas */
import {le,divide,normais,Perto,cai,pronta,guarda,copia,tri} from '../vazio/montar.js';import {ss} from '/previas/ferrugal/trecho/kit.js';
const abs=Math.abs,max=Math.max;
/* pano grosso: afasta do corpo pela normal, menos na gola */
const engorda=(q,e)=>{const N=normais(q.P,tri(q));for(let i=0;i<q.P.length;i++)q.P[i]+=N[i]*e;return q;};
const malha=(q,f)=>{let I=tri(q);if(f)I=I.filter((_,k,a)=>f(q.P,a[k-k%3]));return{P:q.P,N:normais(q.P,I),I};};
const pescoco=(P,i)=>P[i*3+1]>1.40&&abs(P[i*3])<.17,mao=(P,i)=>abs(P[i*3])>.545;
export async function monta(q){const T0=performance.now(),dz=[],marca=s=>dz.push([s,Math.round(performance.now()-T0)]),{ossos,p}=await le('./bruto/guardas.bin'),n=['escudeiro','lanceiro'][q],pc=k=>p[k+':'+n];marca('le');
  const c=divide(pc('corpo')),cg=divide(copia(c)),G=new Perto([malha(c)]);marca('campo');
  /* gibão acolchoado, calça, bota */
  let g=divide(copia(pc('tunica')));g=cai(g,G,{folga:1.07,infla:.014,marg:.012,cinto:1.0,passos:95,preso:(x,y)=>.6*ss(1.395,1.425,y)});engorda(g,.006);marca('gibao');
  const calca=divide(copia(pc('calca'))),bota=pc('bota'),PC=[],base=[malha(c),malha(g),malha(calca)];let tab=null;
  /* tabardo do lanceiro: outra peça por cima do gibão, sem manga (o corte é no sombreador) */
  if(q===1){const G2=new Perto([malha(c),malha(g)]);tab=divide(copia(pc('tunica')));engorda(tab,.022);tab=cai(tab,G2,{folga:1.13,infla:.012,marg:.008,cinto:1.01,passos:95,preso:(x,y)=>.6*ss(1.395,1.425,y)});base.push(malha(tab,(P,i)=>abs(P[i*3])<.24));marca('tabardo');}
  /* malha de ferro (escudeiro) ou capuz de lã (lanceiro) sobre a cabeça e os ombros */
  const G3=new Perto(base);let h=divide(copia(pc('capuz')));h=cai(h,G3,{folga:q?1.07:1.03,passos:q?95:75,marg:q?.008:.007,preso:(x,y)=>max(.55*ss(1.60,1.66,y),.35*ss(1.40,1.43,y)*ss(1.50,1.47,y))});marca('capuz');
  const GG=new Perto([malha(c),malha(g),malha(calca),malha(bota),malha(h),...(tab?[malha(tab,(P,i)=>abs(P[i*3])<.24)]:[])]);
  const add=(...a)=>PC.push({v:q,...pronta(...a)});add(cg,'pele',GG,ossos,pescoco);add(c,q?'pele':'luva',GG,ossos,mao);for(const e of['l-eye','r-eye'])add(pc(e),'olho',GG,ossos);
  add(g,'gibao',GG,ossos);add(calca,'calca',GG,ossos);add(bota,'bota',GG,ossos);add(h,q?'capuz':'cota',GG,ossos);if(tab)add(tab,'tabardo',GG,ossos);marca('pronto');
  /* de onde nasce pelo: pontos da pele no queixo, na boca e na sobrancelha */
  const r=await guarda(PC,ossos,'corpo-'+q+'.bin','destacamento');marca('guarda');return{r,dz,t:PC.map(q=>[q.mat,q.I.length/3])};}
