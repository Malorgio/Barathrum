/* Vila do Nevoeiro, fase 1: materiais e peças de modelagem da prévia (fora do jogo).
   As rotinas de ruído, textura, bloco, torno e junção vêm da prévia de Ukhumar (previas/ukhumar-babilonia/base.js, commit 690d1fa).
   Os materiais daqui são ingleses e nascem de função, sem foto repetida. 1 unidade = 1 m. */
import * as THREE from '../../three.module.js';
export {THREE};
let sem=4711;export const R=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296;};export const r_=(a,b)=>a+(b-a)*R();
export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};const mix=(a,b,t)=>a+(b-a)*t;
/* ---- ruído que se repete em n células ---- */
const H=(x,y,s)=>{let h=(x*374761393+y*668265263+s*974634777)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
const vn=(x,y,n,s)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y,u=f*f*(3-2*f),v=g*g*(3-2*g),m=q=>((q%n)+n)%n;return mix(mix(H(m(X),m(Y),s),H(m(X+1),m(Y),s),u),mix(H(m(X),m(Y+1),s),H(m(X+1),m(Y+1),s),u),v);};
const fbm=(x,y,n,s,o=4)=>{let a=.5,t=0,z=0;for(let i=0;i<o;i++){t+=a*vn(x*n,y*n,n,s+i);z+=a;a*=.5;n*=2;}return t/z;};
/* desenha cor, relevo (normal) e aspereza a partir de uma função por ponto (x,y em 0..1) */
/* textura pintada fica guardada no navegador: recarregar a prévia não repinta tudo */
let TEX=[],nt=0,novo=false;const VT='v2';const banco=()=>new Promise((k,e)=>{const r=indexedDB.open('nevoeiro',1);r.onupgradeneeded=()=>r.result.createObjectStore('t');r.onsuccess=()=>k(r.result);r.onerror=()=>e(r.error);});
export const abreTex=async()=>{try{const b=await banco();TEX=await new Promise(k=>{const q=b.transaction('t').objectStore('t').get(VT);q.onsuccess=()=>k(q.result||[]);q.onerror=()=>k([]);});}catch(e){TEX=[];}};
export const guardaTex=async()=>{if(!novo)return;try{const b=await banco();b.transaction('t','readwrite').objectStore('t').put(TEX,VT);}catch(e){}};
const pinta=(N,f,forca=2)=>{const mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c;},A=mk(),B=mk(),C=mk(),ga=A.getContext('2d'),gb=B.getContext('2d'),gc=C.getContext('2d'),ia=ga.createImageData(N,N),ib=gb.createImageData(N,N),ic=gc.createImageData(N,N),h=new Float32Array(N*N),gd=TEX[nt];
  if(gd&&gd[0].width===N){ia.data.set(gd[0].data);ib.data.set(gd[1].data);ic.data.set(gd[2].data);}else{novo=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=f(i/N,j/N),k=(j*N+i)*4;h[j*N+i]=q[0];ia.data[k]=q[1];ia.data[k+1]=q[2];ia.data[k+2]=q[3];ia.data[k+3]=255;ic.data[k]=ic.data[k+2]=0;ic.data[k+1]=q[4]*255;ic.data[k+3]=255;}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const e=(a,b)=>h[((b+N)%N)*N+(a+N)%N],dx=(e(i-1,j)-e(i+1,j))*forca*N/512,dy=(e(i,j+1)-e(i,j-1))*forca*N/512,l=Math.hypot(dx,dy,1),k=(j*N+i)*4;ib.data[k]=(dx/l*.5+.5)*255;ib.data[k+1]=(-dy/l*.5+.5)*255;ib.data[k+2]=(1/l*.5+.5)*255;ib.data[k+3]=255;}TEX[nt]=[ia,ib,ic];}nt++;
  ga.putImageData(ia,0,0);gb.putImageData(ib,0,0);gc.putImageData(ic,0,0);const t=(c,s)=>{const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(s)x.colorSpace=THREE.SRGBColorSpace;return x;};return{map:t(A,1),normalMap:t(B),roughnessMap:t(C)};};
const c3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
/* pedra talhada: fiadas altas, blocos de largura desigual */
const silhar=(cor)=>(x,y)=>{const alt=[0,.18,.33,.52,.68,.86,1];let j=0;while(j<5&&y>=alt[j+1])j++;const fy=(y-alt[j])/(alt[j+1]-alt[j]),hh=alt[j+1]-alt[j],n=3+(H(j,7,3)*2|0);let X=(x+H(j,1,5))%1,i=0,a=0,b=0;for(;i<n;i++){b=i===n-1?1:(i+1)/n+(H(i,j,8)-.5)*.12;if(X<b)break;a=b;}const dx=Math.min(X-a,b-X),dy=Math.min(fy,1-fy)*hh,w=fbm(x,y,20,3,3)*.010,ed=Math.min(dx,dy)-w,junta=ss(0,.0045,ed),q=H(i,j,4),g=fbm(x,y,48,9,4),v=Math.abs(fbm(x+q,y,6,13,4)-.5),poro=ss(.78,.86,fbm(x,y,96,17,2));return cor({junta,q,g,v,poro,m:fbm(x,y,4,23,4),h:junta*(.6+.12*q)+ss(0,.03,ed)*.12+g*.22-poro*.2});};
/* calcário inglês molhado: cinza-esverdeado, junta escura, escorrido */
const cantaria=silhar(o=>{let c=c3([104,102,92],[146,140,122],o.q);if(o.q>.9)c=[116,106,92];const k=(.62+.58*o.g)*(.80+.36*o.m)*(1-.3*o.poro)*(1-.2*ss(.03,0,o.v));c=c3([44,43,39],c.map(v=>v*k),o.junta);return[o.h,...c,.80+.12*o.g];});
/* pedra miúda, sem fiada: célula mais próxima numa grade torta que se repete */
const celula=(n,cor)=>(x,y)=>{const X=x*n,Y=y*n*1.35,ny=Math.round(n*1.35),i0=Math.floor(X),j0=Math.floor(Y);let a=9,b=9,q=0,l=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const I=((i0+i)%n+n)%n,J=((j0+j)%ny+ny)%ny,px=i0+i+.5+(H(I,J,1)-.5)*.72,py=j0+j+.5+(H(I,J,2)-.5)*.62,d=Math.hypot((X-px)*.82,(Y-py)*1.12);if(d<a){b=a;a=d;q=H(I,J,5);l=H(I,J,6);}else if(d<b)b=d;}const w=fbm(x,y,24,3,3)*.10,e=b-a-w,ju=ss(.01,.12,e),g=fbm(x,y,60,9,4);return cor({junta:ju,q,l,g,m:fbm(x,y,4,23,4),h:ju*(.5+.3*q)+ss(0,.4,e)*.3+g*.2});};
const entulho=celula(9,o=>{let c=c3([88,86,78],[134,128,112],o.q);if(o.l>.92)c=[108,96,82];if(o.l<.08)c=[72,74,72];const k=(.60+.6*o.g)*(.8+.36*o.m);return[o.h,...c3([48,45,39],c.map(v=>v*k),o.junta),.86];});
const calcada=celula(12,o=>{let c=c3([70,70,68],[112,108,98],o.q);const k=(.6+.55*o.g)*(.75+.4*o.m);return[o.h*1.2,...c3([26,24,20],c.map(v=>v*k),o.junta),mix(.82,.42+.25*o.g,o.junta)];});
const lisa=(a,b,ru)=>(x,y)=>{const g=fbm(x,y,40,9,4),m=fbm(x,y,4,2,4),v=Math.abs(fbm(x,y,6,13,4)-.5),p=ss(.78,.88,fbm(x,y,80,17,2)),la=ss(.62,.7,fbm(x,y,14,41,3));let c=c3(a,b,m).map(z=>z*(.62+.62*g)*(1-.3*p)*(1-.2*ss(.025,0,v))*(1-.12*la));return[g*.35-p*.25-la*.18,...c,ru+.12*g];};
const madeira=(x,y)=>{const f=fbm(x,y,2,5,2),l=Math.sin((x*22+f*5+fbm(x,y,8,3,3)*2)*6.283),g=fbm(x,y,60,7,3),r=ss(.68,.78,fbm(x*3%1,y,12,19,3));let c=c3([36,29,23],[70,56,43],.5+.3*l).map(z=>z*(.6+.65*g)*(1-.55*r));return[.2*l+g*.3-r*.5,...c,.86];};
/* reboco velho: fumaça, água escorrida, trinca e o entulho que aparece onde caiu */
const reboco=(x,y)=>{const m=fbm(x,y,4,61,5),e=ss(.64,.655,m),g=fbm(x,y,50,71,3),p=fbm(x,y,3,81,4),es=ss(.5,.8,fbm(x,y*.12,14,33,3)),tr=ss(.022,0,Math.abs(fbm(x,y,7,91,4)-.5));const b=entulho(x,y);const c=c3([108,103,92],[152,146,133],p).map(v=>v*(.70+.46*g)*(1-.3*tr)*(1-.30*es)*(1-.3*ss(.57,.64,m)*(1-e)));return[e?mix(.95,b[0]*.7,e):.95+g*.14-tr*.2,...c3(c,[b[1],b[2],b[3]],e),.94];};
const terra=(x,y)=>{const g=fbm(x,y,40,9,4),m=fbm(x,y,5,2,5),f=ss(.55,.75,fbm(x,y,70,5,2)),v=ss(.46,.62,m);const c=c3([52,43,32],[58,62,38],v).map(z=>z*(.55+.8*g)*(1-.25*f));return[g*.5+m*.5,...c,.9];};
const pano=(x,y)=>{const t=Math.sin(x*140*6.283)*Math.sin(y*140*6.283),m=fbm(x,y,4,3,5),g=fbm(x,y,30,8,3),d=ss(.54,.72,m);const z=(.58+.45*g+.1*t)*(1-.35*d);return[t*.25+g*.2,205*z,198*z,186*z,.95];};
const chumbo=(x,y)=>{const u=(x*4)%1,r=Math.exp(-Math.pow((u-.5)*14,2)),j=ss(.012,0,Math.abs(((y*2+Math.floor(x*4)*.37)%1)-.5)),g=fbm(x,y,40,9,4),e=ss(.5,.8,fbm(x,y*.1,18,5,3)),m=fbm(x,y,4,7,4);const c=c3([78,83,88],[112,116,118],m).map(z=>z*(.7+.45*g)*(1+.35*e)*(1-.3*j));return[r*.9-j*.4+g*.1,...c,.55+.2*g];};
/* vidro de losango com chumbo: cor=0 casa (luz quente atrás), cor=1 vitral contido e gasto */
const losango=(nx,ny,cor)=>(x,y)=>{const a=x*nx+y*ny,b=x*nx-y*ny,i=Math.floor(a),j=Math.floor(b),fa=a-i,fb=b-j,e=Math.min(fa,1-fa,fb,1-fb),ch=ss(.09,.045,e),n=2*nx*0+64,k=H((i%n+n)%n,(j%n+n)%n,3),g=fbm(x,y,8,5,4);
  let c=cor?(k<.16?[34,52,92]:k<.30?[104,34,28]:k<.42?[132,96,38]:k<.50?[44,72,44]:[112,116,104]):c3([118,104,78],[92,94,86],k);c=c.map(v=>v*(.55+.7*g)*(k>.965?.15:1));return[ch,...c3(c,[20,20,20],ch),mix(.16+.2*g,.6,ch)];};
/* ---- todos os materiais: UV pelo mundo, mancha larga, escorrido, musgo ao norte e em cima, pedra molhada ---- */
const VERT=`
  vec4 wq=vec4(transformed,1.0);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
    wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  wq=modelMatrix*wq;wn=normalize(mat3(modelMatrix)*wn);vMun=wq.xyz;vNm=wn;
  #ifdef WUV
    vec3 an=abs(wn);vec2 q=an.y>.72?wq.xz:(an.x>an.z?vec2(wq.z,wq.y):vec2(wq.x,wq.y));
    #ifdef USE_INSTANCING
      vec3 ip=instanceMatrix[3].xyz;q+=fract(sin(vec2(dot(ip.xz,vec2(12.9,78.2)),dot(ip.zx,vec2(39.3,11.1))))*437.5)*WUV;
    #endif
    q/=WUV;
    #ifdef USE_MAP
      vMapUv=q;
    #endif
    #ifdef USE_NORMALMAP
      vNormalMapUv=q;
    #endif
    #ifdef USE_ROUGHNESSMAP
      vRoughnessMapUv=q;
    #endif
  #endif`;
const FRAG=`
  {float n1=mn(vMun*.21),n2=mn(vMun*.9+7.),n3=mn(vMun*vec3(2.4,.18,2.4)),n4=mn(vMun*3.1);
   diffuseColor.rgb*=mix(.66,1.16,n1)*mix(.84,1.12,n2);
   float lado=1.-abs(vNm.y);diffuseColor.rgb*=1.-lado*.42*smoothstep(.46,.8,n3)*SUJO;
   float cima=clamp(vNm.y,0.,1.),norte=clamp(-vNm.z,0.,1.);
   float mu=smoothstep(.50,.74,(n4*.45+n2*.55)*(.62+.30*norte+.22*cima))*SUJO;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.062,.028)*(.6+.9*n4),mu*.75);}`;
const RUI=`varying vec3 vMun;varying vec3 vNm;float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const veste=(m,escala=0,sujo=1)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vMun;varying vec3 vNm;${escala?`\n#define WUV ${escala.toFixed(2)}`:''}`).replace('#include <begin_vertex>','#include <begin_vertex>'+VERT);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n#define SUJO '+sujo.toFixed(2)+'\n'+RUI).replace('#include <color_fragment>','#include <color_fragment>'+FRAG);};m.customProgramCacheKey=()=>'v'+escala+'_'+sujo;return m;};
const std=(t,o={},e=0,s=1)=>veste(new THREE.MeshStandardMaterial({...t,roughness:1,metalness:0,vertexColors:true,...o}),e,s);
const nv=k=>({normalScale:new THREE.Vector2(k,k)});
export const M={};
export const fazMateriais=(q=1)=>{const tc=pinta(1024*q,cantaria,3.2),te=pinta(768*q,entulho,3.4),tl=pinta(512*q,lisa([112,108,96],[146,140,122],.80),2.4),tk=pinta(512*q,lisa([84,86,82],[112,112,104],.86),3),tm=pinta(512*q,madeira,2.6),tp=pinta(512*q,pano,1.2),tr=pinta(768*q,reboco,2.6),tt=pinta(512*q,terra,3),tq=pinta(512*q,chumbo,2.2),ts=pinta(768*q,calcada,3.2);
  const casa=pinta(512*q,losango(12,8,0),1.2),vit=pinta(1024*q,losango(20,14,1),1.2);
  M.silhar=std(tc,nv(1),3.6);M.entulho=std(te,nv(1),1.77);M.lisa=std(tl,nv(1),2.2);M.megalito=std(tk,{color:0xc8ccc4,...nv(1.4)},3.4,1.3);M.madeira=std(tm,nv(1),0,.35);M.madW=std(tm,nv(1),1.3,.35);M.reboco=std(tr,nv(.9),3.3,1);M.pano=std(tp,{side:THREE.DoubleSide,...nv(.5)},1.6,.5);
  M.terra=std(tt,nv(1),3.1,.5);M.chumbo=std(tq,{metalness:.35,...nv(1)},2.4,.35);M.pedraRua=std(tl,{color:0xb0b2b0,roughness:.62,...nv(1)},1.1,.45);M.calcada=std(ts,nv(1),3.4,.5);
  M.telha=std(tl,{color:0xffffff,...nv(1)},1.3,1);M.vidro=veste(new THREE.MeshStandardMaterial({...casa,emissiveMap:casa.map,emissive:0xffa850,emissiveIntensity:1.5,roughness:1,side:THREE.DoubleSide,vertexColors:true}),1.0,0);M.vidroE=veste(new THREE.MeshStandardMaterial({...casa,color:0x8890a0,roughness:1,side:THREE.DoubleSide,vertexColors:true}),1.0,0);
  M.vitral=veste(new THREE.MeshStandardMaterial({...vit,color:0x9a9c9c,roughness:1,vertexColors:true}),11,0);M.vitralD=veste(new THREE.MeshStandardMaterial({...vit,emissiveMap:vit.map,emissive:0xd8dcd8,emissiveIntensity:1.0,roughness:1,vertexColors:true}),11,0);
  M.ferro=new THREE.MeshStandardMaterial({color:0x191a1b,metalness:.7,roughness:.6,vertexColors:true});M.bronze=std(tl,{color:0x6a6040,metalness:.7,roughness:.55,...nv(.5)},.9,.6);
  M.entulhoU=std(te,nv(1),0);M.rebocoU=std(tr,nv(.9),0);M.silharU=std(tc,nv(1),0);
  const vd=M.vidro,ve=M.vidroE;M.vidroU=veste(vd.clone(),0,0);M.vidroEU=veste(ve.clone(),0,0);
  M.breu=new THREE.MeshStandardMaterial({color:0x060606,roughness:1});M.agua=new THREE.MeshStandardMaterial({color:0x07090a,roughness:.16,metalness:.1,normalMap:tl.normalMap,...nv(.12),vertexColors:true,envMapIntensity:1.3});
  M.folha=std(tt,{color:0xa0b080,emissive:0x0b110a,side:THREE.DoubleSide,roughness:1},.6,0);M.cera=new THREE.MeshStandardMaterial({color:0xcdbf9c,roughness:.6,vertexColors:true});M.chama=new THREE.MeshBasicMaterial({color:0xffb860,toneMapped:false});M.gente=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,color:0xa8a49e});M.brasa=new THREE.MeshStandardMaterial({color:0x1c1210,emissive:0xff5a18,emissiveIntensity:2,vertexColors:true});return M;};
/* ---- geometria ---- */
export const geo=(P,N,U,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(N)g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U||new Array(P.length/3*2).fill(0),2));if(I)g.setIndex(I);if(!N)g.computeVertexNormals();return g;};
/* bloco com quina chanfrada; sem face de baixo quando 'chao' */
export const bloco=(w,h,d,c=.03,chao=false)=>{const x=w/2,y=h/2,z=d/2;c=Math.min(c,x*.8,y*.8,z*.8);const P=[],q=(a,b,e,f)=>P.push(...a,...b,...e,...a,...e,...f),s=[-1,1],a=x-c,b=y-c,e=z-c;
  q([-a,y,e],[a,y,e],[a,y,-e],[-a,y,-e]);if(!chao)q([-a,-y,-e],[a,-y,-e],[a,-y,e],[-a,-y,e]);
  q([-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]);q([a,-b,-z],[-a,-b,-z],[-a,b,-z],[a,b,-z]);q([x,-b,e],[x,-b,-e],[x,b,-e],[x,b,e]);q([-x,-b,-e],[-x,-b,e],[-x,b,e],[-x,b,-e]);
  q([-a,b,z],[a,b,z],[a,y,e],[-a,y,e]);q([a,b,-z],[-a,b,-z],[-a,y,-e],[a,y,-e]);q([x,b,e],[x,b,-e],[a,y,-e],[a,y,e]);q([-x,b,-e],[-x,b,e],[-a,y,e],[-a,y,-e]);
  if(!chao){q([a,-b,z],[-a,-b,z],[-a,-y,e],[a,-y,e]);q([-a,-b,-z],[a,-b,-z],[a,-y,-e],[-a,-y,-e]);q([x,-b,-e],[x,-b,e],[a,-y,e],[a,-y,-e]);q([-x,-b,e],[-x,-b,-e],[-a,-y,-e],[-a,-y,e]);}
  q([a,-b,z],[x,-b,e],[x,b,e],[a,b,z]);q([x,-b,-e],[a,-b,-z],[a,b,-z],[x,b,-e]);q([-x,-b,e],[-a,-b,z],[-a,b,z],[-x,b,e]);q([-a,-b,-z],[-x,-b,-e],[-x,b,-e],[-a,b,-z]);
  P.push(a,b,z,x,b,e,a,y,e, x,b,-e,a,b,-z,a,y,-e, -x,b,e,-a,b,z,-a,y,e, -a,b,-z,-x,b,-e,-a,y,-e);return geo(P);};
/* parede inclinada (talude): base w×d, topo encolhido */
export const talude=(w,h,d,inc)=>{const g=bloco(w,h,d,.05);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/h+.5;p.setX(i,p.getX(i)-Math.sign(p.getX(i))*inc*h*t);p.setZ(i,p.getZ(i)-Math.sign(p.getZ(i))*inc*h*t);}g.computeVertexNormals();return g;};
/* degrau gasto no meio pelo pé: a quina da frente (+z) afunda onde se pisa */
export const degrau=(w,h,d,gasto=.05)=>{const n=Math.max(6,Math.round(w/.5)),P=[],pf=[[-d/2,h/2],[d/2-.05,h/2],[d/2,h/2-.04],[d/2,-h/2]];const y=(x,k)=>{const t=x/w*2,g=gasto*Math.exp(-t*t*5)+gasto*.25*Math.sin(x*3.1)*Math.sin(x*1.3);return k===0?-g*.3:k===3?0:-g;};
  for(let i=0;i<n;i++){const a=-w/2+w*i/n,b=a+w/n;for(let k=0;k<3;k++){const A=[a,pf[k][1]+y(a,k),pf[k][0]],B=[b,pf[k][1]+y(b,k),pf[k][0]],C=[b,pf[k+1][1]+y(b,k+1),pf[k+1][0]],D=[a,pf[k+1][1]+y(a,k+1),pf[k+1][0]];P.push(...A,...D,...C,...A,...C,...B);}}
  for(const s of[-1,1]){const x=s*w/2,v=[[x,-h/2,-d/2],[x,-h/2,d/2],[x,h/2,d/2],[x,h/2,-d/2]];s>0?P.push(...v[1],...v[0],...v[3],...v[1],...v[3],...v[2]):P.push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3]);}return geo(P);};
/* torno com caneluras: raio(y,θ) */
export const torno=(pf,seg,can=0,rep=[1,1])=>{const P=[],U=[],I=[],n=pf.length;let c=0;for(let j=0;j<n;j++){if(j)c+=Math.hypot(pf[j][0]-pf[j-1][0],pf[j][1]-pf[j-1][1]);for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,k=pf[j][2]||0,r=pf[j][0]*(1+k*(can?Math.cos(a*can):0));P.push(Math.cos(a)*r,pf[j][1],Math.sin(a)*r);U.push(i/seg*rep[0],c*rep[1]);}}
  for(let j=0;j<n-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,b,a+1,a+1,b,b+1);}return geo(P,null,U,I);};
/* ---- acumulador: junta por material, com tom por peça ---- */
const L=new Map();const CEL=34;export const m4=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?new THREE.Vector3(s,s,s):s);
/* separa por material e por quadra de 34 m: o que está fora do quadro não é desenhado */
export const FILTRO={min:0,guarda:false};const tamanho=(g,m)=>{if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius*2*m.getMaxScaleOnAxis();};/* ao longe, peça miúda não entra */
export const poe=(mat,g,m,tom=1)=>{if(FILTRO.min&&tamanho(g,m)<FILTRO.min)return;const k=mat.uuid+Math.floor((m.elements[12]+17)/CEL)+'_'+Math.floor((m.elements[14]+17)/CEL);let l=L.get(k);if(!l)L.set(k,l={mat,A:[]});l.A.push([g,m,Array.isArray(tom)?tom:[tom,tom,tom]]);};
export const junta=(cena,sombra=()=>true)=>{for(const{mat,A}of L.values()){let n=0;const G=A.map(([g,m,t])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,m,t];});const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3();
   for(const[g,m,t]of G){nm.getNormalMatrix(m);const p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,cc=g.attributes.color;for(let i=0;i<p.count;i++,o++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,o*3);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize().toArray(N,o*3);U[o*2]=u.getX(i);U[o*2+1]=u.getY(i);for(let k=0;k<3;k++)C[o*3+k]=t[k]*(cc?cc.array[i*3+k]:1);}}
   /* vértice de 28 bytes em vez de 44; a cópia da memória comum sai depois de subir */
   const N8=new Int8Array(n*4),C8=new Uint8Array(n*4);for(let i=0;i<n;i++)for(let k=0;k<3;k++){N8[i*4+k]=Math.round(N[i*3+k]*127);C8[i*4+k]=Math.min(255,Math.round(C[i*3+k]*127.5));}for(let i=0;i<n;i++)C8[i*4+3]=255;
   const g=new THREE.BufferGeometry(),solta=function(){if(FILTRO.guarda)return;this.array=new this.array.constructor(0);};g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N8,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));const ic=new THREE.InterleavedBuffer(C8,4);ic.onUpload(solta);g.setAttribute('color',new THREE.InterleavedBufferAttribute(ic,3,0,true));g.computeBoundingSphere();g.computeBoundingBox();for(const k of['position','normal','uv'])g.attributes[k].onUpload(solta);const me=new THREE.Mesh(g,mat);me.castShadow=mat!==M.agua&&sombra(mat);me.receiveShadow=true;me.userData.k=1;cena.add(me);}L.clear();};
/* cópias: [matriz, tom] */
export const copias=(cena,g,mat,A,sombra=true)=>{if(!A.length)return;if(mat.vertexColors&&!g.attributes.color)g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));const im=new THREE.InstancedMesh(g,mat,A.length),c=new THREE.Color();A.forEach(([m,t],i)=>{im.setMatrixAt(i,m);const k=Array.isArray(t)?t:[t??1,t??1,t??1];im.setColorAt(i,c.setRGB(...k));});im.castShadow=sombra;im.receiveShadow=true;im.computeBoundingSphere();cena.add(im);return im;};

/* ---- atalhos desta vila ---- */
export const PI=Math.PI,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
/* UV por peça, na medida da textura: a emenda some porque cada peça pega outro pedaço */
export const uvPeca=(g,e=1.3)=>{const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2),a=R()*9,b=R()*9;for(let i=0;i<p.count;i++){const X=Math.abs(n.getX(i)),Y=Math.abs(n.getY(i)),Z=Math.abs(n.getZ(i)),q=Y>X&&Y>Z?[p.getX(i),p.getZ(i)]:X>Z?[p.getZ(i),p.getY(i)]:[p.getX(i),p.getY(i)];u[i*2]=q[0]/e+a;u[i*2+1]=q[1]/e+b;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
/* viga de a até b, veio no comprimento */
export const viga=(a,b,w,h,lado=null,c=.018)=>{const d=b.clone().sub(a),l=d.length(),y=d.clone().normalize(),x=(lado||(Math.abs(y.y)>.9?V3(1,0,0):V3(0,1,0))).clone();x.addScaledVector(y,-x.dot(y)).normalize();const z=x.clone().cross(y),g=uvPeca(bloco(w,l,h,c),1.1),m=new THREE.Matrix4().makeBasis(x,y,z);m.setPosition(a.clone().add(b).multiplyScalar(.5));return[g,m];};
/* arco ogival no plano (a,y): percurso do vão, do pé esquerdo ao direito */
export const ogiva=(P,a,y,w,h,n=7)=>{const r=w,k=w/2;P.moveTo(a-k,y);P.lineTo(a-k,y+h);for(let i=1;i<=n;i++){const t=i/n*PI/3;P.lineTo(a+k-r*Math.cos(t),y+h+r*Math.sin(t));}for(let i=n-1;i>=0;i--){const t=i/n*PI/3;P.lineTo(a-k+r*Math.cos(t),y+h+r*Math.sin(t));}P.lineTo(a+k,y);P.closePath();return P;};
export const extr=(s,e,n=8)=>{const g=new THREE.ExtrudeGeometry(s,{depth:e,bevelEnabled:false,curveSegments:n});g.translate(0,0,-e/2);return g;};
export const ret=(a,b,c,d)=>{const s=new THREE.Shape();s.moveTo(a,c);s.lineTo(b,c);s.lineTo(b,d);s.lineTo(a,d);s.closePath();return s;};
/* telhado peça a peça: linhas de telha sobrepostas; cada telha tem largura, tom e tremor próprios */
export const aguada=(W,S,ang,larg,exp,cor,musgo=.5)=>{const P=[],C=[],n=Math.ceil(S/exp),ca=Math.cos(ang),sa=Math.sin(ang),pt=(x,s,l)=>[x,s*sa+l*ca,-s*ca+l*sa];
  for(let j=0;j<n;j++){let x=-W/2+(j%2?-larg*.5:0);const s0=j*S/n,s1=Math.min(S,s0+S/n*1.12);while(x<W/2-.01){const w=larg*r_(.82,1.18),a=Math.max(-W/2,x)+.006,b=Math.min(W/2,x+w)-.006;x+=w;if(b-a<.03)continue;const e=.045+R()*.018,q=(R()-.5)*.03,A=pt(a,s0+q-.02,e),B=pt(b,s0+q-.02,e*r_(.9,1.1)),D=pt(b,s1,.012),E=pt(a,s1,.012),F=pt(a,s0+q-.02,-.01),G=pt(b,s0+q-.02,-.01);P.push(...A,...B,...D,...A,...D,...E,...F,...G,...B,...F,...B,...A);
      let t=r_(.66,1.18);if(R()<.05)t*=.55;const m=R()<musgo*(.35+.5*(1-j/n))*.6?.7:0;const c=[mix(cor[0]*t,.34*t,m),mix(cor[1]*t,.40*t,m),mix(cor[2]*t,.20*t,m)];for(let k=0;k<12;k++)C.push(...c.map(v=>k>5?v*.5:v));}}
  const g=geo(P);g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g;};
