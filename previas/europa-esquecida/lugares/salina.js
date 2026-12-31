/* 16. Salina do Fundo: a boca da galeria de sal na encosta, escorada de tora; escada de tora descendo, trilho e carrinho, monte de rejeito cinza,
   o barracão do capataz e a capela cavada lá dentro, com o turno de sessenta anos atrás ainda sentado. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{casaPedra}from'../pecas.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,telhadoPlano,cerca}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const BOCA=[0,-14],RYB=0,/* a galeria entra para -z */PATIO=(x,z)=>Math.max(Math.abs(x)-14,Math.abs(z+3)-11);
const encosta=(x,z)=>{const d=hyp(x*.75,z+36);return 15*ss(40,6,d)*(1+.25*(fbm(x*.05,z*.05,3)-.5));};
const rejeito=(x,z)=>{const d=hyp((x-15)/1.3,(z+4)/1.0);return 3.4*Math.max(0,1-(d/9)**1.6);};
const trilho=(x,z)=>Math.abs(x-.3*Math.sin(z*.1))-.8;
export default{p:[570,2318],quem:8,ondas:.8,sombra:[24,48],luz:{...LUZ.mata,sol:[-.55,.42,.70],cobre:.70,bruma:.0016},
 terra:(x,z,h)=>borda(x,z,h,30,54,(x,z,h)=>{const p=PATIO(x,z);let y=mix(.1+(fbm(x*.2,z*.2,3)-.5)*.3,h*.4,ss(0,45,p));y+=encosta(x,z)+rejeito(x,z);
   const bx=Math.abs(x-BOCA[0]),k=ss(6.5,3.6,bx)*ss(BOCA[1]-1.4,BOCA[1]-.7,z)*ss(BOCA[1]+22,BOCA[1]+12,z);y=mix(y,.1+(z-BOCA[1])*.03+(fbm(x*.3,z*.3,2)-.5)*.12,k);return y;}),
 async monta(K){
  const sal=await mat('rocha',{esc:1.0,cor:[.66,.66,.66],sat:.1,escorre:.6,liquen:.1}),sald=await mat('rocha',{esc:.9,cor:[.40,.40,.41],sat:.1,escorre:.7,lado:1}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.42,.36,.30],sat:.5,musgo:.2}),
   tb=await mat('tabua',{esc:1.1,tri:0,cor:[.55,.50,.44],sat:.4}),pd=await mat('pedra',{esc:1.5,cor:[.58,.56,.52],sat:.35,liquen:.6,musgo:.25}),br=await mat('alven',{esc:2,cor:[.30,.30,.29]}),te=await mat('tabua',{esc:.5,tri:0,cor:[.40,.36,.32],sat:.4,musgo:.3,lado:1}),
   fe=await mat('ferro',{esc:.4,cor:[.36,.30,.26],metal:.5,rug:.6}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),rj=await mat('rocha',{esc:.6,cor:[.74,.74,.72],sat:.1});
  await chaoDe(K,'mata',(x,z)=>[Math.max(ss(.6,-.5,trilho(x,z))*(z>BOCA[1]&&z<14?1:0),PATIO(x,z)<0?.55:0),PATIO(x,z)<0?.35:0,ss(.3,1.2,rejeito(x,z))+ss(4,8,encosta(x,z))*.6,.55],{semRocha:1,tons:{pedra:[.72,.72,.70]}});
  /* a boca: moldura de tora em quadro, o teto de pedra por cima; o túnel por dentro com quadros a cada metro e meio */
  const[bx,bz]=BOCA,by=K.alt(bx,bz+.5);const qd=(z,s=1)=>{for(const f of[-1,1])K.poe(tora(2.7*s,.16,8,4,.03),vi,m4(bx+f*1.35,by+1.3*s,z,0,1,1,1,f*.04,0));K.poe(tora(3.3,.17,8,4,.03),vi,m4(bx,by+2.68*s,z,0,1,1,1,0,PI/2));};
  for(let k=0;k<9;k++)qd(bz-k*1.5,k?1:1.05);
  {const g=new THREE.BoxGeometry(3.0,2.8,14,6,6,30),p=g.attributes.position;for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)*(1+(noise(p.getY(i)*2,p.getZ(i)*.7)-.5)*.12));p.setY(i,p.getY(i)+(noise(p.getX(i)*2,p.getZ(i)*.8+4)-.5)*.14);}g.computeVertexNormals();const n=g.toNonIndexed(),P=n.attributes.position,keep=[];for(let t=0;t<P.count;t+=3){if(P.getZ(t)>6.99&&P.getZ(t+1)>6.99&&P.getZ(t+2)>6.99)continue;keep.push(t);}const q=new THREE.BufferGeometry();for(const a of['position','normal','uv']){const A=n.attributes[a],k=A.itemSize,o=new Float32Array(keep.length*3*k);keep.forEach((t,i)=>{for(let j=0;j<3*k;j++)o[i*3*k+j]=A.array[t*k+j];});q.setAttribute(a,new THREE.BufferAttribute(o,k));}K.poe(q,sald,m4(bx,by+1.35,bz-7.2));}
  for(let k=0;k<9;k++){const z=bz-k*1.5-.3;K.poe(caixa(3.0,.05,1.3),tb,m4(bx,by+2.9,z+.1));}
  /* a parede da boca: pedra de sal cinza em fiadas grossas em volta do quadro */
  K.parede('boca',sal,{y0:-.4,y1:5.2,L:12,hh:[.4,.8],ll:[.8,1.8],esp:1.6,red:.12,tor:.10,tom:.14,sem:5,pula:(s,y,l,t)=>Math.abs(s-6)<1.55+l*.4&&y<2.85+t*.3||y>4.0+2.2*Math.cos((s-6)/6*PI/2)**2,de:(s,y)=>({p:[bx+s-6,by+y,bz+.9-y*.1],ry:0})});
  /* trilho e carrinho de sal */
  for(let z=bz+.5;z<12;z+=.62){const x=.3*Math.sin(z*.1);K.poe(caixa(1.4,.10,.18),vi,m4(x,K.alt(x,z)+.04,z));}
  for(const f of[-1,1]){const P=[];for(let z=bz-6;z<12;z+=1)P.push([.3*Math.sin(z*.1)+f*.45,z]);for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i];const ya=z=>z<bz+.3?by+.06:K.alt(a,z)+.1;const l=hyp(c-a,d-b);K.poe(caixa(.06,.07,l+.02),fe,m4((a+c)/2,(ya(b)+ya(d))/2+.02,(b+d)/2,Math.atan2(c-a,d-b),1,1,1,Math.atan2(ya(b)-ya(d),l),0));}}
  {const x=.3*Math.sin(4*.1),z=4,y=K.alt(x,z)+.18;K.poe(caixa(1.1,.6,1.6),tb,m4(x,y+.55,z));for(const s of[-1,1])for(const t of[-1,1]){const g=new THREE.CylinderGeometry(.16,.16,.07,14);g.rotateZ(PI/2);K.poe(g,fe,m4(x+s*.45,y+.06,z+t*.55));}for(let i=0;i<10;i++){const s=r_(.12,.26);K.inst('sei'+(i%5),(K.Gs||(pedras(K,rj,0,()=>0),K.Gs))[i%5],rj,m4(x+r_(-.4,.4),y+.85+R()*.12,z+r_(-.6,.6),R()*6,s*1.5,s,s*1.3),[1,1,1]);}}
  /* o barracão do capataz, de pedra e tabuinha, e o telheiro da balança */
  casaPedra(K,{pd,vi,tb,br,te,arg:br,id:'cap'},{x:-10,z:-2,ry:PI/2,L:7,W:5,h:2.6,cai:1.6,sem:4,vaos:[[2,0,1,2],[5,1.1,.6,.8]]});
  {const x=8,z=6;for(const[a,b]of[[-2,-1.5],[2,-1.5],[-2,1.5],[2,1.5]])K.poe(tora(2.6,.1,7,3),vi,m4(x+a,K.alt(x+a,z+b)+1.2,z+b));telhadoPlano(K,te,m4(x,K.alt(x,z)+2.4,z,.2),4.4,3.2,.9,{beiral:.3});K.poe(caixa(1.4,.9,.8),tb,m4(x,K.alt(x,z)+.45,z));K.poe(tora(1.6,.03,6,2),fe,m4(x,K.alt(x,z)+1.6,z,0,1,1,1,0,PI/2));}
  /* sacos e blocos de sal na boca, à espera da carroça */
  for(let i=0;i<14;i++){const x=r_(2.4,5.4),z=r_(bz+2,bz+6),s=r_(.35,.6);K.poe(bloco(300+i%6,.06,.04),sal,m4(x,K.alt(x,z)+s*.35,z,R()*3,s*1.2,s*.7,s));}
  cerca(K,vi,[[-14,8],[-14,-6],[-12,-12]],1.1,{sem:3});
  /* lanterna no primeiro quadro e luz lá no fundo */
  K.fogos=[[bx+1.1,by+2.2,bz-1.6,3,9],[bx,by+1.6,bz-12,2.2,7]];{const m=new THREE.MeshBasicMaterial({color:0xffb060});const o=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),m);o.position.set(bx+1.1,by+2.2,bz-1.6);K.c.add(o);K.poe(caixa(.18,.26,.18),fe,m4(bx+1.1,by+2.25,bz-1.6));}
  corvo(K,pt,-10,K.alt(-10,-2)+4.3,-2,1);
  pedras(K,pd,120,()=>{const a=R()*6.28,d=16+R()*40;return[Math.cos(a)*d,Math.sin(a)*d];},[.12,.7],7);
  await mataDe(K,'mata',(x,z)=>PATIO(x,z)>6&&rejeito(x,z)<.1,{n:40,r0:24,r1:120});
  gente(K,[]);
  capimDe(K,'mata',(x,z)=>{if(rejeito(x,z)>.3||Math.abs(x-bx)<3.4&&z<bz+1.5)return 0;return(PATIO(x,z)<0?.3:1)*ss(-.1,1,trilho(x,z))*(.4+.6*ss(.25,.6,fbm(x*.11,z*.11,3)));},{n:100000,r:60,h:.36});},
 vistas:K=>{const[bx,bz]=BOCA,by=K.alt(bx,bz+.5);return{chegada:{de:[-6,1.72,22],para:[0,by-K.y0*0+2.0,bz,1],fov:56,jog:[-2.6,15,PI-.2]},boca:{de:[2.2,by+1.65,bz+7.5,1],para:[0,by+1.5,bz-4,1],fov:58,jog:[-1.8,bz+3.6,PI+.6]},dentro:{de:[.2,by+1.6,bz-1.6,1],para:[0,by+1.3,bz-12,1],fov:64},alto:{de:[34,22,30],para:[0,0,-8],fov:46}};}};
function bz0(){return BOCA[1];}
