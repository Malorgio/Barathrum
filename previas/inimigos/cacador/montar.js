/* Oficina do Caçador: gente viva do MakeHuman (CC0) vestida por simulação -> pronto/corpo.bin. Só roda ao refazer.
   O cru sai de ferramentas/vazio.py ... cacador */
import {le,divide,normais,Perto,cai,pronta,guarda,copia,tri} from '../vazio/montar.js';import {ss,vn} from '/previas/ferrugal/trecho/kit.js';
const abs=Math.abs,max=Math.max;
const engorda=(q,e)=>{const N=normais(q.P,tri(q));for(let i=0;i<q.P.length;i++)q.P[i]+=N[i]*e;return q;};
const malha=(q,f)=>{let I=tri(q);if(f)I=I.filter((_,k,a)=>f(q.P,a[k-k%3]));return{P:q.P,N:normais(q.P,I),I};};
const pescoco=(P,i)=>P[i*3+1]>1.40&&abs(P[i*3])<.17,mao=(P,i)=>abs(P[i*3])>.545;
export async function monta(){const T0=performance.now(),dz=[],marca=s=>dz.push([s,Math.round(performance.now()-T0)]),{ossos,p}=await le('./bruto/cacador.bin'),pc=k=>p[k+':cacador'];marca('le');
  const c=divide(pc('corpo')),cg=divide(copia(c)),G=new Perto([malha(c)]);marca('campo');
  /* túnica de lã folgada, com pano sobrando na manga e na barra */
  let g=divide(copia(pc('tunica')));g=cai(g,G,{folga:1.13,infla:.016,marg:.011,cinto:1.0,passos:105,preso:(x,y)=>.6*ss(1.395,1.425,y)});engorda(g,.004);marca('tunica');
  const calca=divide(copia(pc('calca'))),bota=pc('bota'),tronco=(P,i)=>abs(P[i*3])<.23;
  /* colete de couro cru por cima, sem manga (o corte é no sombreador) */
  const G2=new Perto([malha(c),malha(g)]);let k=divide(copia(pc('tunica')));engorda(k,.018);k=cai(k,G2,{folga:1.05,infla:.008,marg:.008,cinto:1.01,passos:85,preso:(x,y)=>.6*ss(1.395,1.425,y)});marca('colete');
  /* mantelete do capuz sobre os ombros, e o capuz levantado por cima */
  const G3=new Perto([malha(c),malha(g),malha(calca),malha(k,tronco)]);let m=divide(copia(pc('capuzBaixo')));engorda(m,.012);m=cai(m,G3,{folga:1.16,infla:.012,passos:105,marg:.010,preso:(x,y)=>.35*ss(1.42,1.46,y)});marca('manto');
  const gola=(P,i)=>P[i*3+1]<1.50;const G4=new Perto([malha(c),malha(g),malha(k,tronco),malha(m,gola)]);let h=divide(copia(pc('capuz')));h=cai(h,G4,{folga:1.10,passos:95,marg:.008,preso:(x,y)=>max(.55*ss(1.60,1.66,y),.35*ss(1.40,1.43,y)*ss(1.50,1.47,y))});marca('capuz');
  const GG=new Perto([malha(c),malha(g),malha(calca),malha(bota),malha(h),malha(m,gola),malha(k,tronco)]),PC=[],add=(...a)=>PC.push({v:0,...pronta(...a)});
  add(cg,'pele',GG,ossos,pescoco);add(c,'pele',GG,ossos,mao);for(const e of['l-eye','r-eye'])add(pc(e),'olho',GG,ossos);
  add(g,'tunica',GG,ossos);add(calca,'calca',GG,ossos);add(bota,'bota',GG,ossos);add(k,'colete',GG,ossos,(P,i)=>abs(P[i*3])<.27);add(m,'manto',GG,ossos,gola);add(h,'capuz',GG,ossos);marca('pronto');
  const r=await guarda(PC,ossos,'corpo.bin','cacador');marca('guarda');return{r,dz,t:PC.map(q=>[q.mat,q.I.length/3])};}
