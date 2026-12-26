/* Oficina do Afogado e do Enforcado: gente do MakeHuman (CC0), deformada e vestida por simulação -> pronto/corpo-0.bin (Afogado), corpo-1.bin (Enforcado).
   Só roda ao refazer. O cru é o dos Mercenários (previas/inimigos/mercenarios/bruto). */
import {divide,le,normais,Perto,cai,pronta,guarda,copia,tri} from '../vazio/montar.js';import {ss,vn,mix} from '/previas/ferrugal/trecho/kit.js';import {ESTICA} from './medidas.js';
const {abs,max,min,exp,sin}=Math,NOME=['bruto','duelista'];
const g=(x,c,l)=>exp(-(((x-c)/l)**2));
/* quanto a água inchou, em metros ao longo da normal */
const incha=(x,y,z)=>{const ax=abs(x);let d=.006;d+=.092*g(y,1.105,.115)*ss(-.05,.11,z)*ss(.23,.06,ax);d+=.022*g(y,1.10,.13)*ss(.20,.12,ax)*ss(.10,-.05,z);/* peito mole */d+=.024*g(y,1.30,.05)*ss(.02,.09,z)*g(ax,.085,.05);
  /* coxa e canela */d+=y<.92?.014*g(y,.70,.16)+.016*g(y,.30,.12)+.012*ss(.16,.07,y)*ss(.02,.05,y):0;/* braço, mão */if(ax>.20&&y>.85)d+=.012*g(ax,.33,.09)+.007*ss(.40,.46,ax)*ss(.60,.50,ax);
  /* cara: bochecha, pálpebra, beiço, papada */if(y>1.50&&ax<.12){const f=ss(.02,.07,z);d=.002+.012*g(y,1.600,.022)*g(ax,.045,.022)*f+.005*g(y,1.665,.012)*g(ax,.032,.016)*f+.012*g(y,1.545,.025)*ss(-.02,.05,z)+.004*g(y,1.590,.012)*g(ax,.0,.022)*f;}else if(y>1.42&&ax<.11)d=.012;return d;};
/* o enforcado secou: barriga funda, costela, bochecha para dentro */
const murcha=(x,y,z)=>{const ax=abs(x);let d=-.003;d-=.026*g(y,1.09,.075)*ss(0,.08,z)*ss(.16,.07,ax);d+=(y>1.13&&y<1.36&&ax<.17?.0032*sin((y+ax*.35)*205)*ss(1.13,1.18,y)*ss(1.36,1.30,y)*ss(.03,.07,ax):0);if(y>1.5&&ax<.12)d=-.001-.008*g(y,1.605,.020)*g(ax,.050,.018)*ss(.02,.06,z);if(ax>.2&&y>.85)d=-.004*ss(.56,.48,ax);if(y<.9)d=-.007*ss(.05,.14,y);return d;};
const muda=(q,f,k=1)=>{const N=normais(q.P,tri(q));for(let i=0;i<q.P.length;i+=3){const d=f(q.P[i],q.P[i+1],q.P[i+2])*k;for(let c=0;c<3;c++)q.P[i+c]+=N[i+c]*d;}return q;};
const estica=q=>{for(let i=0;i<q.P.length;i+=3)ESTICA(q.P,i);return q;};
const malha=q=>{const I=tri(q);return{P:q.P,N:normais(q.P,I),I};};
const cabeca=(P,i)=>P[i*3+1]>1.36&&abs(P[i*3])<.20;
export async function monta(q){const T0=performance.now(),dz=[],marca=s=>dz.push([s,Math.round(performance.now()-T0)]),{ossos,p}=await le('/previas/inimigos/mercenarios/bruto/mercenarios.bin'),n=NOME[q],pc=k=>p[k+':'+n],F=q?murcha:incha,PC=[],E=q?estica:x=>x;marca('le');
  let c=divide(pc('corpo'));muda(c,F);const cg=divide(copia(c));/* pele que soltou e enrugou */const c0=copia(c);if(!q)for(const w of[cg,c0])muda(w,(x,y,z)=>y<1.5?.0022*(vn(x*60,y*46,z*60)-.5)+.0018*sin(y*230+vn(x*24,z*24,3)*9)*ss(1.05,1.0,y+.05*vn(x*9,z*9,2)):0);E(c);E(cg);E(c0);const G=new Perto([malha(c)]);marca('corpo');
  /* camisa: molhada e colada num, solta e comprida no outro */
  let t=divide(copia(pc('tunica')));muda(t,F);t=cai(t,G,q?{folga:1.07,infla:.012,marg:.007,passos:120,preso:(x,y)=>.6*ss(1.395,1.425,y)}:{folga:1.035,infla:.004,marg:.0042,passos:110,cinto:1.0,preso:(x,y)=>.6*ss(1.395,1.425,y)});marca('camisa');
  const k=divide(copia(pc('calca')));muda(k,F,q?.6:.9);const kk=k;
  
  const GG=new Perto([malha(c),malha(t),malha(kk)]),add=(...a)=>PC.push({v:q,...pronta(...a)});
  add(cg,'pele',GG,ossos,cabeca);add(c0,'pele',GG,ossos,(P,i)=>!cabeca(P,i));for(const e of['l-eye','r-eye']){const o=copia(pc(e));if(q)estica(o);add(o,'olho',GG,ossos);}for(const e of['upper-teeth','lower-teeth'])if(pc(e)){const o=copia(pc(e));if(q)estica(o);add(o,'dente',GG,ossos);}
  add(t,'camisa',GG,ossos);add(kk,'calca',GG,ossos);marca('pronto');
  const li=q=>{const a=[9,9,9],b=[-9,-9,-9];for(let i=0;i<q.P.length;i++){a[i%3]=min(a[i%3],q.P[i]);b[i%3]=max(b[i%3],q.P[i]);}return a.concat(b).map(x=>+x.toFixed(3));};
  const r=await guarda(PC,ossos,'corpo-'+q+'.bin','mortos');marca('guarda');return{r,dz,t:PC.map(q=>[q.mat,q.I.length/3,li(q)])};}
