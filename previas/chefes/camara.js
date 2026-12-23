/* A câmara esquecida: gruta funda e alagada, lacrada por fora. Centro em 0,0,0; o jogador entra por +z. Usa só os materiais de previas/ferrugal/trecho/kit.js; não usa o salão do veio. */
import {THREE,M,U,ESC,Obra,volume,luzCeu,semente,r_,R,vn,ss,mix,clamp,mt} from '../ferrugal/trecho/kit.js';
const PI=Math.PI,H=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),min=Math.min,max=Math.max;
export const AGUA=-.015;/* espelho d'água, no nível da sola */
/* argolas chumbadas na parede: ponto e lado */
export const ARG=[[-10.6,5.2,-5.2],[10.9,5.6,-4.6],[-6.6,7.4,-9.6],[7.4,7.2,-9.4]];
const PORTA=[4.7,-12.2];
const smin=(a,b,k)=>{const h=max(k-Math.abs(a-b),0)/k;return min(a,b)-h*h*k*.25;};
/* estalactites grossas: x, z, comprimento, raio */const EST=[];semente(883);for(let i=0;i<54;i++){const a=r_(0,2*PI),q=r_(2.2,12.4);EST.push([Math.cos(a)*q,Math.sin(a)*q,r_(.8,3.6)*(q>6?1.25:.62),r_(.22,.62)]);}
export const COL=[[-9.0,-7.4,1.15],[9.6,-7.6,1.35],[-11.2,3.2,1.2],[11.4,3.6,1.1],[-3.4,-12.2,1.1]];
const teto=(x,z)=>{const r=H(x*.96,z);return 13.2-6.6*(r/14.5)**2.4+1.5*(vn(x*.22+3,z*.22,1)-.5)+.8*(vn(x*.7,z*.7,2)-.5);};
/* >0 é vazio */
const vazio=(x,y,z)=>{const a=Math.atan2(z,x),r=H(x*.96,z),R0=13.2+1.8*(vn(Math.cos(a)*1.6+4,Math.sin(a)*1.6+4,1)-.5)+1.4*(vn(Math.cos(a)*4+y*.10,Math.sin(a)*4+y*.25,2)-.5);let d=min(R0-r+.10*max(0,5-y)*.4,teto(x,z)-y,y+1.4);
  for(const[ex,ez,l,rr]of EST){const q=H(x-ex,z-ez);if(q>2)continue;const t=teto(ex,ez),k=(t+.3-y)/(l+.3);if(k<1.15)d=smin(d,q-rr*max(0,1-k)**.8*(1+.12*Math.sin(y*7+ex)),.5);}
  for(const[ex,ez,rr]of COL){const q=H(x-ex,z-ez);if(q>4)continue;const ca=Math.atan2(z-ez,x-ex);d=smin(d,q-rr*(.72+.55*Math.abs(y/9-.5)**1.4*2+.10*Math.sin(ca*7+y*.6)),1.1);}
  /* vão da porta */const px=Math.abs(x-PORTA[0])-1.75,py=y-4.1,pz=Math.abs(z-PORTA[1])-2.2;d=max(d,-max(px,py,pz)-.02);
  /* fenda no alto, por onde a luz fria e a água descem */{const q=H((x-2.2)*.55,z+3.4)-.62-.25*vn(x,y,3);if(y>8)d=max(d,-q);}
  return d+.34*(vn(x*.8+y*.25,z*.8+y*1.5,5)-.5)+.17*(vn(x*2.1+y,z*2.1+y*3,6)-.5);};
export const chao=(x,z)=>{const r=H(x,z);return-.055+.15*(vn(x*.55+7,z*.55+2,1)-.40)*(.55+ss(2,10,r))+.035*(vn(x*2.2,z*2.2,2)-.5)+.9*ss(10.2,13.6,r)**1.5+.5*ss(9.5,12,r)*(vn(x*1.1,z*1.1,8)-.3);};
/* corrente grossa: elos alternados ao longo de uma linha */
export const elos=(o,P,r=.17,fio=.045,mat='ferro')=>{const c=new THREE.CatmullRomCurve3(P.map(p=>V(...p))),L=c.getLength(),n=max(1,Math.round(L/(r*1.75)));for(let i=0;i<n;i++){const p=c.getPointAt((i+.5)/n),t=c.getTangentAt((i+.5)/n),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),t);q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),(i%2)*PI/2+.2*Math.sin(i*3)));o.com(new THREE.Matrix4().compose(p,q,V(1,1,1)),()=>o.grade(mat,9,4,(s,u)=>{const a=s*2*PI,b=-u*2*PI,cx=Math.cos(a)*r*.62,cy=Math.sin(a)*r+Math.sign(Math.sin(a))*r*.12,l=H(Math.cos(a),Math.sin(a));return[cx+Math.cos(a)/l*Math.cos(b)*fio,cy+Math.sin(a)/l*Math.cos(b)*fio,Math.sin(b)*fio];},(s,u)=>[s,u*.2],{tom:.7,nv:0,mo:.5}));}};
export const cai=(a,b,f=.8,n=8)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([mix(a[0],b[0],t),mix(a[1],b[1],t)-f*4*t*(1-t),mix(a[2],b[2],t)]);}return P;};
/* pontos de goteira: x, z, altura de onde cai, período, fase */
export const GOTAS=[];
const porta=o=>o.com(mt(PORTA[0],0,PORTA[1]+1.75),()=>{const W=3.3,A=4.0;for(const s of[-1,1])o.viga([s*(W/2+.12),-.3,.18],[s*(W/2+.02),A+.2,.12],.52,.50,{tosco:.05,tom:.42,mo:.8});o.viga([-W/2-.7,A+.12,.2],[W/2+.7,A+.02,.2],.56,.52,{tosco:.05,tom:.42,mo:.8});
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const w=W/5,h=A/4,x=-W/2+(i+.5)*w,y=(j+.5)*h;o.grade('ferro',7,7,(s,t)=>{const X=x+(s-.5)*w*1.04,Y_=y+(t-.5)*h*1.04,am=.30*Math.exp(-((X-.5)**2+(Y_-2.2)**2)*2.2)+.24*Math.exp(-((X+.7)**2+(Y_-1.5)**2)*3)+.2*Math.exp(-((X+.2)**2+(Y_-3.0)**2)*4);return[X,Y_,-am+.02*((i+j)%2)];},(s,t)=>[s*w,t*h],{tom:.40,mo:.7});for(const[a,b]of[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]])o.esfera('ferro',x+a*w,y+b*h,.035-(Math.abs(y-2.2)<1&&Math.abs(x)<1?.10:0),.042,{nu:6,nv:4,am:0,tom:.5});}
  for(const y of[.75,1.95,3.25])o.viga([-W/2-.1,y,.10-(y===1.95?.0:.0)],[W/2+.1,y+.03,.10],.20,.09,{mat:'ferro',tosco:.02,tom:.42});
  /* garras: riscos em quatro, e a conta dos dias */for(const[x,y,g]of[[.35,2.75,-.3],[-.75,2.1,.25],[.9,1.6,-.15],[-.1,1.35,.4]])for(let k=0;k<4;k++)o.viga([x+k*.10,y,.055],[x+k*.10+g*.8,y-.95+.06*k,.04],.020,.012,{mat:'bronze',tom:1.3,afina:.7,tosco:0});});
/* água parada: reflexo plano, anel de cada gota, fundo que some no preto */
const NG=22;let agua,alvo,cEsp;export const uAg={tR:{value:null},uM:{value:new THREE.Matrix4()},uG:{value:Array.from({length:NG},()=>new THREE.Vector4(0,0,9,1))},uGo:{value:new THREE.Vector4(0,0,-1,0)},uLz:{value:V(0,3,0)},uLi:{value:0},uT:U.t};
const matAgua=()=>new THREE.ShaderMaterial({uniforms:uAg,transparent:true,depthWrite:false,vertexShader:`attribute float fundo;varying float vF;varying vec3 vP;varying vec4 vR;uniform mat4 uM;void main(){vF=fundo;vP=position;vR=uM*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tR;uniform vec4 uG[${NG}];uniform vec4 uGo;uniform vec3 uLz;uniform float uLi,uT;varying float vF;varying vec3 vP;varying vec4 vR;
  void main(){vec2 g=vec2(sin(vP.x*3.1+uT*.5+sin(vP.z*2.))+sin(vP.z*7.+uT*.8),cos(vP.z*3.7+uT*.4)+sin(vP.x*6.3-uT*.7))*.0035;
   for(int i=0;i<${NG};i++){vec2 d=vP.xz-uG[i].xy;float r=length(d),t=uG[i].z,w=r-t*.62;if(t<2.4){float e=exp(-w*w*90.)*exp(-t*1.4);g+=d/(r+.01)*cos(w*46.)*e*.30*uG[i].w;}}
   if(uGo.z>=0.){vec2 d=vP.xz-uGo.xy;float r=length(d),w=r-1.0-uGo.z*5.;g+=d/(r+.01)*cos(w*11.)*exp(-w*w*2.2)*.22;}
   vec3 v=normalize(cameraPosition-vP),n=normalize(vec3(-g.x,1.,-g.y));float f=.035+.965*pow(1.-max(dot(v,n),0.),4.2);vec2 u=vR.xy/vR.w*.5+.5+g*vec2(.55,.9);vec3 c=texture2D(tR,u).rgb*vec3(.86,.92,.95);
   vec3 l=uLz-vP;float dl=length(l);vec3 h=normalize(l/dl+v);float sp=pow(max(dot(n,h),0.),420.)*uLi*.35/(1.+dl*dl*.08);
   float a=smoothstep(.0,.045,vF);vec3 o=mix(vec3(.0035,.0045,.0045),c,clamp(f*1.45,0.,1.))+vec3(1.,.42,.12)*sp;float al=a*mix(.72,1.,clamp(f*2.+vF*4.,0.,1.));gl_FragColor=vec4(o,al);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
/* a boca da galeria que rasparam do mapa, vista do salão da mina: olha para +z, chão em 0. Tábuas arrancadas de dentro para fora */
export const boca=cena=>{ESC.rocha=5.2;semente(733);const o=new Obra();o.nv=0;o.mo=.7;o.viga([-1.12,-.1,.15],[-1.02,2.35,.05],.34,.32,{tosco:.04,tom:.45});o.viga([1.14,-.1,.12],[1.0,2.2,.02],.34,.32,{tosco:.04,tom:.45});o.viga([-1.5,2.42,.10],[1.5,2.22,.06],.36,.34,{tosco:.04,tom:.45});
  o.quad('preto',[-1.0,-.1,-.45],[1.0,-.1,-.45],[1.0,2.3,-.45],[-1.0,2.3,-.45]);for(const s of[-1,1])o.quad('rocha',...(s<0?[[-1.0,-.1,.1],[-1.0,-.1,-.45],[-1.0,2.3,-.45],[-1.0,2.3,.1]]:[[1.0,-.1,-.45],[1.0,-.1,.1],[1.0,2.3,.1],[1.0,2.3,-.45]]),{tom:.4});
  for(const[a,b]of[[[-1.05,1.95,.30],[-.35,1.72,.62]],[[1.05,1.55,.30],[.42,1.30,.66]],[[-1.05,.75,.30],[-.52,.60,.58]],[[1.02,.5,.30],[.62,.42,.50]]]){o.viga(a,b,.24,.05,{mat:'tabua',tom:.7,tosco:.01});for(let i=0;i<4;i++)o.viga([b[0],b[1]+r_(-.09,.09),b[2]],[b[0]+(b[0]-a[0])*r_(.15,.4),b[1]+r_(-.12,.12),b[2]+r_(.05,.2)],.05,.03,{mat:'tabua',afina:.85,tom:1.1});}
  for(const[x,z,g]of[[-.7,1.3,.4],[.9,1.6,2.0],[.1,2.0,1.1]])o.viga([x-Math.cos(g)*.7,.05,z-Math.sin(g)*.7],[x+Math.cos(g)*.7,.08,z+Math.sin(g)*.7],.24,.05,{mat:'tabua',tom:.65});
  elos(o,[[-1.0,2.1,.32],[-.9,1.3,.36],[-.95,.3,.42],[-.6,.06,.9]],.11,.03);for(let i=0;i<70;i++){const x=r_(-1.9,1.9),z=r_(-.1,1.5)*(Math.abs(x)>1?1:.6);o.pedra('rocha',x*(1+.3*(z<.4)),.03,z,r_(.05,.22)*(Math.abs(x)>1.1?1.9:.7),{tom:r_(.4,.8)});}
  /* riscos de garra no lintel */for(let k=0;k<4;k++)o.viga([-.3+k*.09,2.44,.285],[-.05+k*.09,2.20,.27],.018,.012,{mat:'bronze',tom:1.2,afina:.7,tosco:0});
  const ms=o.fecha(cena);for(const m of ms){const a=m.geometry.attributes.aA.array;for(let i=0;i<a.length;i+=4){a[i+1]=0;a[i+3]=150;}}return ms;};
export const monta=(cena,W,Hh,LZ=[])=>{/* LZ: luz fria assada por vértice, só para o jogo */ESC.rocha=5.2;const ms=[],o=new Obra();o.nv=0;semente(6101);
  {const[P,I]=volume(vazio,[-17,-1.6,-17],[17,15.4,17],.39);o.add('rocha',P,P.map(()=>[0,0]),I,{at:(i,x,y,z,ny)=>[(.62+.35*vn(x*.4,y*.4+z*.4,2))*mix(.62,1,ss(-.2,2.6,y)),0,clamp(.45+.7*ss(.45,.7,vn(x*.9+z*.9,y*.12,7))+.35*ss(1.8,.2,y),0,1)]});}
  o.grade('rocha',96,96,(s,t)=>{const x=(s-.5)*30,z=(.5-t)*30;return[x,chao(x,z),z];},(s,t)=>[0,0],{at:(i,x,y,z)=>[.50+.35*vn(x*.7,z*.7,4),0,clamp(1-ss(-.02,.35,y)*.5,0,1)]});
  /* estalactites finas e tocos no chão */for(let i=0;i<150;i++){const a=r_(0,2*PI),q=Math.sqrt(R())*12.2,x=Math.cos(a)*q,z=Math.sin(a)*q,l=r_(.25,1.5),y=teto(x,z)+.2,r=r_(.04,.12);if(H((x-2.2)*.55,z+3.4)<1.2)continue;o.torno('rocha',x,y,z,[[0,-l],[r*.25,-l*.93],[r*.55,-l*.55],[r,-l*.15],[r*1.9,.1]],7,{tom:.7,mo:1});}
  for(let i=0;i<44;i++){const a=r_(0,2*PI),q=r_(8.8,12.2),x=Math.cos(a)*q,z=Math.sin(a)*q,h=r_(.2,1.3),r=r_(.12,.38);if(z>4&&Math.abs(x)<7)continue;o.torno('rocha',x,chao(x,z)-.1,z,[[r*1.5,0],[r,h*.25],[r*.62,h*.7],[r*.3,h*.97],[0,h]],9,{tom:.6,mo:1});}
  for(let i=0;i<420;i++){const a=r_(0,2*PI),q=r_(3.5,12.6),x=Math.cos(a)*q,z=Math.sin(a)*q;o.pedra(i%5?'rocha':'escoria',x,chao(x,z)+.01,z,r_(.04,.17)*(q>9?2.4:1),{tom:r_(.4,.8),mo:.9});}
  porta(o);
  /* a laje da entrada, que cede atrás de quem desce */for(let i=0;i<60;i++){const a=PI/2+r_(-.20,.20),q=r_(11.2,13.4);o.pedra('rocha',Math.cos(a)*q,chao(Math.cos(a)*q,Math.sin(a)*q)+r_(0,2.2)*(q-11)/2.4,Math.sin(a)*q,r_(.25,.75),{tom:r_(.4,.75),mo:.8});}o.viga([-1.6,.6,11.9],[1.9,1.5,12.3],.42,.4,{tosco:.05,tom:.4,mo:.9});
  /* argolas e correntes: o que o segurava. Duas ficaram inteiras até o chão, duas rebentaram no alto */
  for(const[i,p]of ARG.entries()){const d=V(-p[0],0,-p[2]).normalize(),c=V(...p),pl=c.clone().addScaledVector(d,-.35);o.com(new THREE.Matrix4().lookAt(d,V(0,0,0),V(0,1,0)).setPosition(pl),()=>{o.viga([-.55,0,-.6],[-.55,0,.42],.30,.30,{mat:'ferro',tom:.5});o.viga([.55,0,-.6],[.55,0,.42],.30,.30,{mat:'ferro',tom:.5});o.viga([-.75,0,.44],[.75,0,.44],.42,.12,{mat:'ferro',tom:.5});});}
  /* correntes no chão, com as argolas do centro */for(const[a,b,f]of[[[-2.6,.05,-2.4],[-6.2,.08,-4.4],0],[[2.9,.05,-2.2],[6.0,.08,-1.0],0],[[-3.2,.05,1.7],[-5.2,.05,4.0],0]]){const P=[];for(let k=0;k<=9;k++){const t=k/9,x=mix(a[0],b[0],t)+.35*Math.sin(k*1.9),z=mix(a[2],b[2],t)+.35*Math.cos(k*1.6);P.push([x,max(chao(x,z),AGUA)+.04,z]);}elos(o,P,.17,.045);o.torno('ferro',a[0],-.12,a[2],[[.42,0],[.40,.16],[.22,.22],[0,.22]],10,{tom:.5,mo:.6});}
  /* escoramento velho que apodreceu, ferramenta de quem não voltou */for(const[a,b]of[[[-9.4,.0,1.2],[-10.8,3.9,-1.4]],[[8.4,.05,-5.0],[10.6,.35,-1.4]],[[9.2,.15,.8],[11.2,4.3,.2]],[[-7.4,.05,-7.2],[-4.2,.2,-8.6]]])o.viga(a,b,.40,.38,{tosco:.06,tom:.38,mo:.9});
  for(const[x,z,g]of[[-6.3,1.4,.7],[5.4,2.6,2.2],[6.9,-3.4,.2],[-3.6,-5.6,1.3]]){const c=Math.cos(g),s=Math.sin(g);o.viga([x,.06,z],[x+c*.95,.10,z+s*.95],.045,.045,{tom:.5,mo:.7});o.viga([x+c*.93-s*.34,.08,z+s*.93+c*.34],[x+c*.93+s*.34,.12,z+s*.93-c*.34],.06,.05,{mat:'ferro',tom:.6,afina:.4});o.torno('ferro',x-.5*s,.02,z+.5*c,[[.17,0],[.15,.08],[.09,.14],[0,.16]],10,{tom:.55,mo:.6});}
  ms.push(...o.fecha(cena));for(const m of ms){const a=m.geometry.attributes.aA.array;for(let i=1;i<a.length;i+=4)a[i]=0;}
  luzCeu(ms,[-17.5,-2,-17.5],[140,72,140],.25,LZ);
  /* correntes soltas: grupo próprio, porque na apresentação elas ainda estão presas nele */const soltas=new THREE.Group();{const q=new Obra(1);q.nv=0;q.mo=.5;for(const[i,p]of ARG.entries()){const l=[4.6,3.0,5.4,2.2][i];elos(q,[p,[p[0]*.985,p[1]-l*.35,p[2]*.985],[p[0]*.98,p[1]-l*.7,p[2]*.98],[p[0]*.975,p[1]-l,p[2]*.98]],.17,.045);}q.fecha(soltas).forEach(m=>{const a=m.geometry.attributes.aA.array;for(let i=3;i<a.length;i+=4)a[i]=190;});cena.add(soltas);}
  /* goteiras: das pontas grossas e em volta do centro */semente(41);for(const[x,z,l]of EST){if(GOTAS.length>12||H(x,z)>9)continue;GOTAS.push([x,z,teto(x,z)-l,r_(1.3,3.2),r_(0,3)]);}while(GOTAS.length<NG){const a=r_(0,2*PI),q=r_(1.4,8.4);GOTAS.push([Math.cos(a)*q,Math.sin(a)*q+1.5,r_(8.5,11),r_(.9,2.6),r_(0,3)]);}
  /* água */{const n=110,g=new THREE.PlaneGeometry(27,27,n,n);g.rotateX(-PI/2);const P=g.attributes.position,F=new Float32Array(P.count);for(let i=0;i<P.count;i++){P.setY(i,AGUA);F[i]=AGUA-chao(P.getX(i),P.getZ(i));}g.setAttribute('fundo',new THREE.BufferAttribute(F,1));agua=new THREE.Mesh(g,matAgua());agua.renderOrder=1;cena.add(agua);alvo=new THREE.WebGLRenderTarget(W>>1,Hh>>1,{type:THREE.HalfFloatType,samples:2});uAg.tR.value=alvo.texture;cEsp=new THREE.PerspectiveCamera();}
  /* feixe da fenda */const fx=new THREE.Mesh(new THREE.CylinderGeometry(.75,2.9,12.5,40,1,true),new THREE.ShaderMaterial({uniforms:{uT:U.t},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:'varying vec3 vN,vE;varying vec2 vQ;varying vec3 vP;void main(){vQ=uv;vP=position;vec4 e=modelViewMatrix*vec4(position,1.);vE=-e.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*e;}',fragmentShader:'varying vec3 vN,vE;varying vec2 vQ;varying vec3 vP;uniform float uT;void main(){float f=pow(abs(dot(normalize(vN),normalize(vE))),2.6);float a=atan(vP.z,vP.x);float r=.65+.35*sin(a*9.+sin(a*4.)*2.);gl_FragColor=vec4(vec3(.30,.40,.50)*f*r*.16*smoothstep(0.,.35,vQ.y),1.);}'}));fx.position.set(1.5,6.3,-3.0);fx.rotation.z=-.10;fx.renderOrder=3;cena.add(fx);
  return{ms,soltas};};
/* idade da gota: <0 ainda caindo (devolve altura), >=0 segundos desde que bateu */
export const gota=(g,t)=>{const q=Math.sqrt(2*(g[2]-AGUA)/9.8),T=g[3]+q,u=((t+g[4])%T+T)%T;return u<q?{y:g[2]-4.9*u*u,v:9.8*u}:{bateu:u-q};};
export const reflete=(ren,cena,cam,t,some)=>{GOTAS.forEach((g,i)=>{const q=gota(g,t);uAg.uG.value[i].set(g[0],g[1],q.bateu??99,1);});
  cEsp.fov=cam.fov;cEsp.aspect=cam.aspect;cEsp.near=cam.near;cEsp.far=60;const p=cam.position,d=cam.getWorldDirection(V(0,0,0));cEsp.position.set(p.x,2*AGUA-p.y,p.z);cEsp.up.set(0,-1,0);cEsp.lookAt(p.x+d.x,2*AGUA-p.y-d.y,p.z+d.z);cEsp.updateProjectionMatrix();cEsp.updateMatrixWorld();
  /* câmera espelhada: vira a imagem na horizontal, por isso a matriz leva -1 em x */uAg.uM.value.multiplyMatrices(cEsp.projectionMatrix,cEsp.matrixWorldInverse);
  const pl=new THREE.Plane(V(0,1,0),-AGUA+.02);agua.visible=false;some.forEach(m=>m.visible=false);ren.clippingPlanes=[pl];const au=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;ren.setRenderTarget(alvo);ren.clear();ren.render(cena,cEsp);ren.setRenderTarget(null);ren.shadowMap.autoUpdate=au;ren.clippingPlanes=[];agua.visible=true;some.forEach(m=>m.visible=true);};
