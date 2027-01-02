/* 5. A Laje: calcário em lajes, rachado em fendas onde a erva rara se esconde; o túmulo de portal mais velho que a estrada;
   o poço escondido numa fenda; o espinheiro com pano amarrado. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente,nua}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,arvores}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const RL=40,/* raio do calcário */DOL=[3,-4,.35],POCO=[-9,7],ESP=[-12.5,9.5];
const laje=(x,z)=>hyp(x,z*1.15)-RL-8*(fbm(x*.03,z*.03,3)-.5);
const degrau=(x,z)=>{const u=x*.92+z*.38;return Math.floor(u/9)*.55+ss(0,1.2,(u%9+9)%9)*.0;};
export default{p:[-3014,406],quem:5,ondas:.8,sombra:[24,48],luz:{...LUZ.capim,sol:[-.70,.36,.50],cobre:.60,hor:[.64,.63,.60]},
 terra:(x,z,h)=>borda(x,z,h,30,42,(x,z,h)=>{const l=laje(x,z);let y=mix(degrau(x,z)*.8+h*.05,h*.6,ss(-2,40,l));const dp=hyp(x-POCO[0],z-POCO[1]);return y+(fbm(x*.11,z*.11,3)-.5)*.6*ss(-4,6,l)-.95*(1-ss(.55,1.25,dp));}),
 async monta(K){
  const cal=await mat('rocha',{esc:1.6,cor:[1.02,1.01,.98],sat:.12,liquen:.30,escorre:.55}),cd=await mat('rocha',{esc:1.2,cor:[.82,.82,.80],sat:.15,liquen:.6,musgo:.1}),
   ag=await mat('lama',{esc:.5,cor:[.07,.07,.06],molha:1}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),fe=await mat('ferro',{esc:.4,cor:[.70,.55,.36],metal:.6,rug:.4});
  await chaoDe(K,'capim',(x,z)=>[ss(.8,-.4,Math.abs(z-1.8*Math.sin(x*.05)+24)-1.1),0,ss(2,-3,laje(x,z))*.9,.55],{tons:{pedra:[.74,.74,.70]}});
  /* as lajes: blocos chatos em grade torta, fenda de um palmo entre eles; mais quebrados na borda */
  semente(11);const G=[0,1,2,3,4,5].map(i=>bloco(i+120,.10,.05,4)),FD=[];let n=0;
  for(let i=-24;i<24;i++)for(let j=-24;j<24;j++){const cx=i*2.05+(j%2)*.7+(noise(i*.3,j*.3)-.5)*.6,cz=j*1.55+(noise(j*.3,i*.3+5)-.5)*.5,l=laje(cx,cz);if(l>2||R()<ss(-6,2,l)*.7)continue;
    if(hyp(cx-DOL[0],cz-DOL[1])<3.4||hyp(cx-POCO[0],cz-POCO[1])<1.6)continue;const b=ss(-8,2,l),q=R()<b*.55?2:1;for(let k=0;k<q;k++){const L=(1.98-.17*q)*r_(.92,1.04)/(q>1?1.7:1),W=1.46*r_(.92,1.03),ox=q>1?(k-.5)*1.0:0,x=cx+ox,z=cz,y=K.alt(x,z),t=r_(.86,1.08);
      K.inst('cal'+(n%6),G[n%6],cal,m4(x,y-.06-.3*ss(-8,2,l),z,.38+r_(-.04,.04),L,.42+R()*.2,W,r_(-.04,.04),r_(-.04,.04)),[t,t,t*.98]);n++;}FD.push([cx+1.02,cz],[cx,cz+.78]);}
  /* túmulo de portal: duas pedras de pé, a de trás, e a tampa inclinada */
  {const[x0,z0,ry]=DOL,y0=K.alt(x0,z0),em=(x,y,z,a=0,rx=0,rz=0)=>m4(x0,y0,z0,ry).multiply(m4(x,y,z,a,1,1,1,rx,rz)),bl=(l,h,e,k)=>{const g=bloco(k,.16,.09,6);g.scale(l,h,e);return g;};
   K.poe(bl(.42,1.9,1.15,131),cd,em(-1.0,.80,1.35,.08,0,.05));K.poe(bl(.40,1.8,1.05,132),cd,em(1.0,.75,1.30,-.06,0,-.04));K.poe(bl(.38,1.35,1.0,133),cd,em(-.8,.55,-1.0,.3,0,.1));K.poe(bl(.36,1.25,.9,134),cd,em(.75,.5,-1.2,-.2,0,-.08));
   K.poe(bl(3.7,.32,2.2,135),cd,em(0,1.78,.15,.05,-.22,.04));for(let i=0;i<30;i++){const a=R()*6.28,d=1.8+R()*2.2,s=r_(.10,.22);K.inst('sei'+(i%5),(K.Gs||(pedras(K,cd,0,()=>0),K.Gs))[i%5],cd,em(Math.cos(a)*d,s*.25,Math.sin(a)*d*1.2,R()*6,s*1.6,s*.6,s*1.3),[1,1,1]);}}
  /* o poço: água parada no fundo de uma fenda larga, aro de pedra, moedas */
  {const[x,z]=POCO,y=K.alt(x,z);const g=new THREE.CircleGeometry(.80,24);g.rotateX(-PI/2);K.poe(g,ag,m4(x,y+.22,z));for(let i=0;i<14;i++){const a=i/14*6.28,s=r_(.28,.42);K.inst('sei'+(i%5),K.Gs[i%5],cd,m4(x+Math.cos(a)*1.4,K.alt(x+Math.cos(a)*1.4,z+Math.sin(a)*1.4)-.08,z+Math.sin(a)*1.4,R()*6,s*1.4,s*.9,s*1.2),[1,1,1]);}
   for(let i=0;i<9;i++)K.poe(new THREE.CylinderGeometry(.012,.012,.003,10),fe,m4(x+r_(-.4,.4),y+.18,z+r_(-.4,.4),0,1,1,1,r_(-.2,.2),r_(-.2,.2)));}
  /* o espinheiro torto e os panos */
  {const[x,z]=ESP;await arvores(K,[[x,z,4.2,7,.7]],{cor:[.40,.36,.32]});const cs=[[.55,.18,.14],[.70,.66,.58],[.24,.30,.42],[.62,.52,.26],[.30,.22,.18]];const m=await mat('reboco',{esc:.4,cor:[.9,.9,.9],sat:.5,lado:1});
   const tg=nua(7,4.2,.7),tp=tg.attributes.position,y0=K.alt(x,z)-.12,pts=[];for(let i=0;i<tp.count;i+=3){const yy=tp.getY(i);if(yy>1.4&&yy<3.6)pts.push([tp.getX(i),yy,tp.getZ(i)]);}
   semente(5);for(let i=0;i<80;i++){const q=pts[Math.floor(R()*pts.length)],c=cs[i%5],g=new THREE.PlaneGeometry(r_(.05,.10),r_(.22,.45),1,4),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,(p.getY(k)+.25)**2*.35*Math.sin(i));g.translate(0,-.22,0);const t=r_(.7,1.1);K.inst('pano'+(i%5),g,m,m4(x+q[0],y0+q[1],z+q[2],R()*6,1,1,1,r_(-.15,.15),r_(-.2,.2)),[c[0]*t,c[1]*t,c[2]*t]);}}
  pedras(K,cd,180,()=>{const a=R()*6.28,d=RL+R()*30;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.9],7);
  corvo(K,pt,DOL[0]+.3,K.alt(DOL[0],DOL[1])+2.08,DOL[1],1);
  await mataDe(K,'mata',(x,z)=>laje(x,z)>10,{n:22,r0:52,r1:150});
  /* aveleira baixa na borda */
  {semente(8);const L=[];for(let i=0;i<40;i++){const a=R()*6.28,d=RL+4+R()*14;L.push([Math.cos(a)*d,Math.sin(a)*d*1.1,r_(2.2,3.6),i+20,.5]);}await arvores(K,L,{cor:[.5,.46,.40]});}
  gente(K,[]);
  /* erva só nas fendas dentro da laje; capim fora */
  K.capim({n:60000,r:RL+6,h:.30,sem:3,fl:8,onde:(x,z)=>{if(laje(x,z)>0)return 0;const u=x*Math.cos(.38)-z*Math.sin(.38),w=x*Math.sin(.38)+z*Math.cos(.38);const a=Math.abs(((u+.7)%2.05+2.05)%2.05-1.02),b=Math.abs(((w+.6)%1.55+1.55)%1.55-.78);return(a<.2||b<.16)?.9:0;},cores:[[.14,.18,.06],[.34,.32,.14]]});
  K.capim({n:6000,r:RL,h:.22,sem:4,fl:6,larg:.02,onde:(x,z)=>laje(x,z)<0&&noise(x*.6,z*.6)>.6?.5:0,cores:[[.34,.22,.40],[.60,.46,.66]]});
  capimDe(K,'capim',(x,z)=>ss(0,3,laje(x,z))*(.45+.55*ss(.25,.6,fbm(x*.11,z*.11,3)))*ss(.4,1.5,Math.abs(z-1.8*Math.sin(x*.05)+24)-1.1),{n:90000,r:90,h:.40});},
 vistas:{chegada:{de:[-22,1.72,-24],para:[2,1.2,-2],fov:54,jog:[-16.5,-19.0,.8]},portal:{de:[7.6,1.60,3.4],para:[2.8,1.1,-4.2],fov:56,jog:[6.8,-2.4,-1.9]},poco:{de:[-7.2,1.55,5.2],para:[-9,-.5,7],fov:56,jog:[-11.4,8.6,2.3]},longe:{de:[52,9,30],para:[-2,0,-2],fov:42}}};
