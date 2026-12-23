/* 31. O Anel Vazio: fortaleza de terra em círculo, quatro portas, marca de dezesseis casas, ninguém. Referência: Trelleborg. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,entre,semente,mataLonge}from'../comum.js';
import{pedras,corvo,cavalo,mataAbeto}from'../pecas.js';
const RI=62,rua=(x,z)=>Math.min(Math.abs(x),Math.abs(z));
/* dezesseis casas em quatro quadras; o contorno é curvo como um casco */
const CASAS=[];for(const a of[-1,1])for(const b of[-1,1])for(const[u,w,g]of[[0,-12.5,0],[0,12.5,0],[-12.5,0,1],[12.5,0,1]])CASAS.push([a*24+u*.92,b*24+w*.92,g]);
const casa=(x,z)=>{let m=9,q=0;for(const[cx,cz,g]of CASAS){const u=Math.abs(g?z-cz:x-cx),w=Math.abs(g?x-cx:z-cz),L=g?8.2:10.2;if(u>L+2||w>5)continue;const e=Math.max(u-L,w-(3.4-.9*(u/L)**2));if(Math.abs(e)<Math.abs(m)){m=e;q=u;}}return m;};
export default{p:[2440,-3040],quem:1,ondas:.6,sombra:[24,52],
 luz:{sol:[-.80,.20,-.34],cor:[1,.82,.62],forca:3.2,zen:[.25,.30,.37],hor:[.62,.63,.64],nuv:[[.30,.32,.35],[.74,.73,.71]],cobre:.80,bruma:.0062,brumaCor:[.47,.49,.51],expo:1.6},
 terra:(x,z,h)=>{const d=hyp(x,z),a=rua(x,z),n=(fbm(x*.16,z*.16,3)-.5)*.35,pl=h*.05+n;let y=mix(pl,h*.6+n,ss(92,190,d));const porta=ss(2.3,5.2,a+Math.max(0,d<RI-10?9:0)),b=1-cl(Math.abs(d-RI)/8.7);y+=5.0*Math.min(1,b*1.45)**1.15*porta*(.90+.16*fbm(x*.07,z*.07,3));y-=2.6*(1-cl(Math.abs(d-RI-15)/5.5))**.9*ss(1.8,4.0,a);const c=casa(x,z);y+=-.42*ss(.2,-.7,c)+.22*Math.exp(-((c-.45)**2)/.18);return y;},
 async monta(K){
  const vi=await mat('viga',{esc:1.2,tri:0,cor:[.58,.52,.46],sat:.4,musgo:.35,neve:.3}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.80,.73,.64],sat:.4}),pd=await mat('rocha',{esc:1.1,cor:[.62,.63,.63],sat:.2,liquen:.6,neve:.4}),pe=await mat('neve',{esc:.7,cor:[.30,.22,.17],rug:.8}),cr=await mat('casca',{esc:.3,cor:[.20,.16,.13]}),fe=await mat('ferro',{esc:.4,cor:[.75,.42,.26],metal:.3}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await K.chao({r:92,passo:.42,neve:.34,semRocha:1,fotos:{base:'relva',verde:'musgo',caminho:'terra',lama:'lama'},tons:{base:[.52,.47,.32],verde:[.46,.50,.30],caminho:[.58,.50,.40],longe:[.17,.18,.16]},mascara:(x,z)=>{const d=hyp(x,z),c=casa(x,z);return[ss(1.4,.4,rua(x,z)+(d>RI+30?9:0))*.62,ss(.1,-.8,c)*.40,0,.5];}});
  const T=(a=.7,b=1.2)=>{const t=r_(a,b);return[t,t,t*.97];};semente(4);
  /* restos de madeira nas portas: toco de poste e prancha da rua */
  for(let q=0;q<4;q++){const a=q*PI/2,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<7;i++)for(const f of[-1,1]){if(R()<.3)continue;const u=RI-7+i*2.3,w=f*2.35,x=u*c-w*s,z=u*s+w*c,h=R()<.3?r_(1.4,2.7):r_(.3,.9);K.poe(tora(h+.6,.17,9,5,.05),vi,m4(x,K.alt(x,z)+h/2-.3,z,R()*6,1,1,1,r_(-.13,.13),r_(-.13,.13)),T());}for(let u=8;u<RI+9;u+=.36){if(noise(u*.35,q*9)>.50)continue;const w=r_(-.2,.2),x=u*c-w*s,z=u*s+w*c;K.poe(caixa(.24,.07,r_(1.2,2.4)),tb,m4(x,K.alt(x,z)+.02,z,-a+r_(-.12,.12),1,1,1,r_(-.05,.05),r_(-.06,.06)),T());}}
  /* buraco de poste em volta de cada casa, prego de barco */
  for(const[cx,cz,g]of CASAS){const L=g?8.2:10.2;for(let i=0;i<=10;i++)for(const f of[-1,1]){const u=mix(-L,L,i/10),w=f*(3.4-.9*(u/L)**2+.9),x=cx+(g?w:u),z=cz+(g?u:w);if(R()<.16)K.poe(tora(.55,.09,7,2),vi,m4(x,K.alt(x,z)+.12,z,0,1,1,1,r_(-.2,.2),r_(-.2,.2)),T());}}
  for(let i=0;i<14;i++){const x=-13.6+r_(-.7,.7),z=11.4+r_(-.5,.5);K.poe(new THREE.CylinderGeometry(.006,.004,.09,5),fe,m4(x,K.alt(x,z)+.015,z,R()*6,1,1,1,PI/2));K.poe(new THREE.CylinderGeometry(.018,.018,.006,8),fe,m4(x+.04,K.alt(x,z)+.02,z));}
  cavalo(K,pe,cr,7.5,9.5,-1.1);pedras(K,pd,120,()=>{const a=R()*6.28,d=80+R()*80;return[Math.cos(a)*d,Math.sin(a)*d];},[.2,1.3],7);corvo(K,pt,RI*.7,K.alt(RI*.7,RI*.7)+0,RI*.7,3);for(let i=0;i<5;i++)corvo(K,pt,r_(-30,30),r_(12,24),r_(-30,30),R()*6,1);
  await mataAbeto(K,160,()=>{const a=R()*6.28,d=98+R()*80,x=Math.cos(a)*d,z=Math.sin(a)*d;return rua(x,z)<7?0:[x,z];},[9,17],{neve:.4,cor:[.8,.9,.85]});mataLonge(K,3000,'abeto',170,1300,{h:[10,18]});
  K.capim({n:150000,r:92,h:.42,larg:.02,vara:.05,onde:(x,z)=>(casa(x,z)<0?.95:.55)*ss(.5,1.5,rua(x,z)),cores:[[.19,.19,.08],[.42,.36,.18]]});K.capim({n:16000,r:80,h:.55,sem:8,onde:(x,z)=>{const c=casa(x,z);return c<-.3?.9:0;},cores:[[.15,.19,.07],[.32,.31,.14]]});},
 vistas:{porta:{de:[.6,1.72,84],para:[0,3.0,52],fov:58,jog:[-.7,76.5,PI]},dentro:{de:[-1.4,1.75,20],para:[3.4,1.0,-6],fov:62,jog:[.9,14.6,2.7]},barranco:{de:[43.5,1.7,43.5],para:[0,-1,0],fov:62,jog:[39.8,41.6,-2.35]},alto:{de:[-74,38,88],para:[2,0,4],fov:52,jog:[-1.0,68,PI]}}};
