/* Oficina dos Mercenários: gente viva do MakeHuman (CC0) vestida por simulação -> pronto/corpo-0.bin (brutamontes), corpo-1.bin (duelista), corpo-2.bin (caçador de recompensa).
   Só roda ao refazer. O cru sai de ferramentas/vazio.py ... mercenarios */
import {divide,le,normais,Perto,cai,pronta,guarda,copia,tri} from '../vazio/montar.js';import {ss,vn,mix} from '/previas/ferrugal/trecho/kit.js';
const abs=Math.abs,max=Math.max,PI=Math.PI,NOME=['bruto','duelista','recompensa'];
const engorda=(q,e)=>{const N=normais(q.P,tri(q));for(let i=0;i<q.P.length;i++)q.P[i]+=N[i]*(typeof e==='function'?e(q.P,i/3|0):e);return q;};
const malha=(q,f)=>{let I=tri(q);if(f)I=I.filter((_,k,a)=>f(q.P,a[k-k%3]));return{P:q.P,N:normais(q.P,I),I};};
const cabeca=(P,i)=>P[i*3+1]>1.40&&abs(P[i*3])<.17,mao=(P,i)=>abs(P[i*3])>.545,braco=(P,i)=>abs(P[i*3])>.165;
const gola_=(x,y)=>.6*ss(1.395,1.425,y),tronco=(P,i)=>abs(P[i*3])<.23;
/* meia capa: leque cortado em roda, preso no ombro esquerdo e atrás do pescoço; cai sobre o corpo já vestido */
const capa=os=>{const nu=54,nv=40,P=[],S=[],W=[],U=[],F=[],id=n=>os.indexOf(n);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,a=mix(.42,3.55,u),r=.098+v*.50,x=Math.sin(a)*r*(1+.0*v),z=Math.cos(a)*r*.92-.018;P.push(x,1.500+.018*Math.sin(a*.8)-v*.10+.022*v*Math.sin(u*31),z);
    const l=ss(.10,.34,x)*ss(.12,.5,v)*.42,b=ss(.55,1,v)*(1-l)*.45;S.push(id('peito'),id('bracoE'),id('lomba'),0);W.push(1-l-b,l,b,0);U.push(u,v);if(i<nu&&j<nv){const k=j*(nu+1)+i;F.push(k,k+1,k+nu+2,k+nu+1);}}
  F.reverse();return{n:'capa',P:Float32Array.from(P),S:Uint8Array.from(S),W:Float32Array.from(W),U:Float32Array.from(U),F:Uint32Array.from(F),T:Uint32Array.from(F)};};
/* pele de lobo: roda aberta na frente que cobre os dois ombros */
const pelego=os=>{const nu=84,nv=22,P=[],S=[],W=[],U=[],F=[],id=n=>os.indexOf(n);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,a=mix(.20,2*PI-.20,u),r=.104+v*(.235+.055*ss(.6,1,abs(Math.sin(a)))),x=Math.sin(a)*r,z=Math.cos(a)*r*.86-.014,ax=abs(x);P.push(x,1.530+.006*Math.cos(a)-v*.075,z);
    const l=ss(.12,.30,ax)*.66;S.push(id('peito'),id(x>0?'bracoE':'bracoD'),0,0);W.push(1-l,l,0,0);U.push(u,v);if(i<nu&&j<nv){const k=j*(nu+1)+i;F.push(k,k+1,k+nu+2,k+nu+1);}}
  F.reverse();return{n:'pelego',P:Float32Array.from(P),S:Uint8Array.from(S),W:Float32Array.from(W),U:Float32Array.from(U),F:Uint32Array.from(F),T:Uint32Array.from(F)};};
export async function monta(q){const T0=performance.now(),dz=[],marca=s=>dz.push([s,Math.round(performance.now()-T0)]),{ossos,p}=await le('./bruto/mercenarios.bin'),n=NOME[q],pc=k=>p[k+':'+n],PC=[];marca('le');
  const c=divide(pc('corpo')),cg=divide(copia(c)),G=new Perto([malha(c)]);marca('campo');
  /* roupa de baixo: camisa sem manga, gibão acolchoado de manga, camisa de linho */
  let g=divide(copia(pc('tunica')));g=cai(g,G,{folga:[1.03,1.05,1.05][q],infla:[.006,.012,.008][q],marg:[.007,.011,.007][q],cinto:1.0,passos:90,preso:gola_});engorda(g,q===1?.006:.002);marca('tunica');
  const calca=divide(copia(pc('calca'))),bota=pc('bota');if(q===0)engorda(calca,.006);
  /* por cima: colete de couro (0), colete curto (1), casaco comprido de manga (2) */
  const G2=new Perto([malha(c),malha(g)]);let k=divide(copia(pc('tunica')));engorda(k,[.014,.017,.020][q]);k=cai(k,G2,{folga:[1.03,1.02,1.09][q],infla:[.006,.004,.012][q],marg:.008,cinto:1.01,passos:90,preso:gola_});engorda(k,q===2?.004:.001);marca('gibao');
  const base=[malha(c),malha(g),malha(calca),malha(k,q===2?null:tronco)];let s=null,m=null,cp=null;
  if(q===2){/* abas do casaco, da cintura à canela */s=divide(copia(pc('saia')));engorda(s,(P,i)=>.022+.030*ss(.95,.5,P[i*3+1]));s=cai(s,new Perto([...base,malha(bota)]),{folga:1.05,infla:0,marg:.010,passos:150,preso:(x,y)=>.8*ss(.965,1.005,y)});base.push(malha(s));marca('abas');}
  if(q===0){m=pelego(ossos);m=cai(m,new Perto(base),{folga:1.03,passos:150,marg:.016,voltas:8,preso:(x,y)=>ss(1.523,1.530,y)*.9});m=divide(m);marca('pelego');}
  if(q===2){/* lenço grosso */m=divide(copia(pc('capuzBaixo')));engorda(m,.012);m=cai(m,new Perto(base),{folga:1.10,infla:.010,passos:95,marg:.009,preso:(x,y)=>.35*ss(1.42,1.46,y)});marca('gola');}
  if(q===1){cp=capa(ossos);cp=cai(cp,new Perto(base),{folga:1.02,passos:210,marg:.010,voltas:9,preso:(x,y)=>ss(1.488,1.497,y)});cp=divide(cp);marca('capa');}
  const GG=new Perto([malha(c),malha(g),malha(calca),malha(bota),malha(k,q===2?null:tronco),...(s?[malha(s)]:[]),...(m?[malha(m)]:[]),...(cp?[malha(cp)]:[])]),add=(...a)=>PC.push({v:q,...pronta(...a)});
  add(cg,'pele',GG,ossos,cabeca);add(c,'pele',GG,ossos,q===0?braco:mao);for(const e of['l-eye','r-eye'])add(pc(e),'olho',GG,ossos);
  add(g,'tunica',GG,ossos,q===1?null:(P,i)=>abs(P[i*3])<.30);add(calca,'calca',GG,ossos);add(bota,'bota',GG,ossos);add(k,'gibao',GG,ossos,q===2?null:(P,i)=>abs(P[i*3])<.27);
  if(s)add(s,'abas',GG,ossos);if(m)add(m,q===0?'manto':'gola',GG,ossos);if(cp)add(cp,'capa',GG,ossos);marca('pronto');
  const li=q=>{const a=[9,9,9],b=[-9,-9,-9];for(let i=0;i<q.P.length;i++){a[i%3]=Math.min(a[i%3],q.P[i]);b[i%3]=max(b[i%3],q.P[i]);}return a.concat(b).map(x=>+x.toFixed(3));};
  const r=await guarda(PC,ossos,'corpo-'+q+'.bin','mercenarios');marca('guarda');return{r,dz,t:PC.map(q=>[q.mat,q.I.length/3,li(q)])};}
