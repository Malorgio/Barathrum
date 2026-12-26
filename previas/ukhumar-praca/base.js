/* Ukhumar babilônica, fase 1: materiais e peças de modelagem da prévia (fora do jogo).
   u = x (quem chega olha para +x); esquerda de quem chega = −z. 1 unidade = 1 m. */
import * as THREE from '../../three.module.js';
export {THREE};
let sem=4711;export const R=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296;};export const r_=(a,b)=>a+(b-a)*R();
export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};const mix=(a,b,t)=>a+(b-a)*t;
/* ---- ruído que se repete em n células ---- */
const H=(x,y,s)=>{let h=(x*374761393+y*668265263+s*974634777)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
const vn=(x,y,n,s)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y,u=f*f*(3-2*f),v=g*g*(3-2*g),m=q=>((q%n)+n)%n;return mix(mix(H(m(X),m(Y),s),H(m(X+1),m(Y),s),u),mix(H(m(X),m(Y+1),s),H(m(X+1),m(Y+1),s),u),v);};
const fbm=(x,y,n,s,o=4)=>{let a=.5,t=0,z=0;for(let i=0;i<o;i++){t+=a*vn(x*n,y*n,n,s+i);z+=a;a*=.5;n*=2;}return t/z;};
/* desenha cor, relevo (normal) e aspereza a partir de uma função por ponto (x,y em 0..1) */
const pinta=(N,f,forca=2)=>{const mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c;},A=mk(),B=mk(),C=mk(),ga=A.getContext('2d'),gb=B.getContext('2d'),gc=C.getContext('2d'),ia=ga.createImageData(N,N),ib=gb.createImageData(N,N),ic=gc.createImageData(N,N),h=new Float32Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=f(i/N,j/N),k=(j*N+i)*4;h[j*N+i]=q[0];ia.data[k]=q[1];ia.data[k+1]=q[2];ia.data[k+2]=q[3];ia.data[k+3]=255;ic.data[k]=ic.data[k+2]=0;ic.data[k+1]=q[4]*255;ic.data[k+3]=255;}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const e=(a,b)=>h[((b+N)%N)*N+(a+N)%N],dx=(e(i-1,j)-e(i+1,j))*forca*N/512,dy=(e(i,j+1)-e(i,j-1))*forca*N/512,l=Math.hypot(dx,dy,1),k=(j*N+i)*4;ib.data[k]=(dx/l*.5+.5)*255;ib.data[k+1]=(-dy/l*.5+.5)*255;ib.data[k+2]=(1/l*.5+.5)*255;ib.data[k+3]=255;}
  ga.putImageData(ia,0,0);gb.putImageData(ib,0,0);gc.putImageData(ic,0,0);const t=(c,s)=>{const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(s)x.colorSpace=THREE.SRGBColorSpace;return x;};return{map:t(A,1),normalMap:t(B),roughnessMap:t(C)};};
const c3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const pano=(x,y)=>{const t=Math.sin(x*180*6.283)*Math.sin(y*180*6.283),m=fbm(x,y,4,3,5),g=fbm(x,y,30,8,3),d=ss(.56,.72,m);const li=ss(.30,.34,Math.abs(((x*5)%1+1)%1-.5))*(1-ss(.40,.44,Math.abs(((x*5)%1+1)%1-.5)));const z=(.80+.14*g+.12*t)*(1+.10*d)*(1-.38*li);return[t*.25+g*.2,205*z,196*z,184*z,.95];};
/* ---- materiais: UV pelo mundo, mancha larga, sujeira de pé de parede, limo junto da água, fuligem sobre o fogo, remendo de obra ---- */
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
    #ifdef PECA
      q+=vec2(fract(color.r*917.3),fract(color.g*613.7))*WUV;
    #endif
    #ifdef VEIO
      q=q.yx;
    #endif
    q/=WUV;vMapUv=q;vNormalMapUv=q;vRoughnessMapUv=q;
    #ifdef USE_AOMAP
      vAoMapUv=q;
    #endif
  #endif`;
const FRAG=`
  {vec3 w=vMun;vec2 h=abs(vNm.y)>.7?w.xz:vec2(w.x+w.z,w.y);float n1=texture2D(uR,h*.031).r,n2=texture2D(uR,h*.13+.37).g,n3=texture2D(uR,vec2((w.x+w.z)*.21,w.y*.022)).b;
   float pi=abs(w.z)<6.4&&w.x<XFIM&&w.x>-26.4?-3.0:abs(w.z)<12.||w.x>37.||w.x<-36.?0.0:w.z<0.?.9:w.x<1.?1.5:2.4,hp=w.y-pi,lado=1.-abs(vNm.y);
   #ifdef REMENDO
     vec2 cl=floor(vec2((w.x+w.z)/2.33,w.y/1.5));float rm=fract(sin(dot(cl,vec2(12.9,78.2)))*4375.5);if(rm>.90)diffuseColor.rgb*=vec3(1.08,.93,.82);else if(rm<.07)diffuseColor.rgb*=vec3(.86,.88,.90);
   #endif
   diffuseColor.rgb*=mix(.72,1.2,n1)*mix(.86,1.12,n2);
   diffuseColor.rgb*=1.-lado*.36*SUJO*smoothstep(.52,.78,n3);
   diffuseColor.rgb*=mix(1.,mix(.50,1.,smoothstep(-.05,1.2,hp+n2*.5)),SUJO*lado);
   float um=smoothstep(-2.1,-3.35,w.y+n2*1.0)*step(abs(w.z),6.7)*step(w.x,XFIM)*step(-26.4,w.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.40,.46,.31)+vec3(.008,.014,.003),um*SUJO*smoothstep(.35,.75,n1*.6+n2*.6));
   for(int i=0;i<NFOGO;i++){vec3 d=w-uF[i].xyz;float a=smoothstep(uF[i].w*1.5,.1,length(d.xz)-max(d.y,0.)*.16)*smoothstep(-.35,.5,d.y)*smoothstep(6.5,1.,d.y);diffuseColor.rgb*=1.-.8*a*(.55+.6*n2);}}`;
export const NFOGO=6,uF={value:Array.from({length:6},()=>new THREE.Vector4(0,-99,0,1))},uR={value:null},XFIM=30.4;
export const veste=(m,escala=0,sujo=1,extra='')=>{m.onBeforeCompile=s=>{s.uniforms.uF=uF;s.uniforms.uR=uR;const D=`#define NFOGO ${NFOGO}\n#define XFIM ${XFIM}\n#define SUJO ${sujo.toFixed(2)}\n${extra}\n`;
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vMun;varying vec3 vNm;\n${extra}\n${escala?`#define WUV ${escala.toFixed(2)}`:''}`).replace('#include <begin_vertex>','#include <begin_vertex>'+VERT);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+D+'varying vec3 vMun;varying vec3 vNm;uniform sampler2D uR;uniform vec4 uF[NFOGO];').replace('#include <color_fragment>','#include <color_fragment>'+FRAG);};m.customProgramCacheKey=()=>'v'+escala+'_'+sujo+extra;return m;};
/* a pintura vermelha do modelo original vira pedra: fica o claro-escuro do entalhe */
export const pedra=m=>{veste(m,0,.8);const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.uniforms.uP={value:M.calc.map};s.uniforms.uQ={value:M.calc.normalMap};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uP,uQ;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 g=texture2D(uQ,vec2(vMun.x+vMun.z,vMun.y)/1.1).xyz*2.-1.;normal=normalize(normal+vec3(g.xy*.55,0.));}');s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat lu=dot(diffuseColor.rgb,vec3(.34,.40,.26));diffuseColor.rgb=mix(vec3(.12,.098,.072),vec3(.46,.39,.29),smoothstep(.02,.42,lu));{vec2 q=vec2(vMun.x+vMun.z,vMun.y)/1.1;float d=dot(texture2D(uP,q).rgb,vec3(.6,.7,.9)),e=dot(texture2D(uP,q*.31+.4).rgb,vec3(.6,.7,.9));diffuseColor.rgb*=clamp(d*1.25*mix(.6,1.5,e),.25,1.5);}');};m.customProgramCacheKey=()=>'pedra';return m;};
/* relevo quebrado: onde 'aq' é 1 aparece o miolo de barro */
export const quebra=m=>{veste(m,0,.8);const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aq;varying float vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=aq;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vQ;').replace('#include <map_fragment>','#include <map_fragment>\n{float q=smoothstep(.35,.6,vQ+(texture2D(uR,vMun.xy*.9).g-.5)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.215,.14)*(.55+.9*texture2D(uR,vMun.xy*.55).r),q);}');};m.customProgramCacheKey=()=>'quebra';return m;};
const std=(t,o={},e=0,s=1,x='')=>veste(new THREE.MeshStandardMaterial({...t,roughness:1,metalness:0,vertexColors:true,...o}),e,s,x);
const nv=k=>({normalScale:new THREE.Vector2(k,k)});
export const M={};
const tx=(n,srgb)=>new Promise((ok,er)=>new THREE.TextureLoader().load(n,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;ok(t);},0,er));
const jogo=async n=>{const[map,normalMap,a]=await Promise.all([tx(n+'-c.jpg',1),tx(n+'-n.jpg'),tx(n+'-a.jpg')]);return{map,normalMap,roughnessMap:a,aoMap:a};};
export const fazMateriais=async()=>{const[b,e,s,p,k,m,c]=await Promise.all(['barro','esmalte','silhar','pedra','basalto','madeira','cunei'].map(jogo));
  {const N=256,d=new Uint8Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=(j*N+i)*4;for(let z=0;z<3;z++)d[q+z]=255*Math.max(0,Math.min(1,(fbm(i/N,j/N,[4,6,8][z],z*17+3,5)-.5)*1.7+.5));d[q+3]=255;}const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;uR.value=t;}
  const tp=pinta(512,pano,1.2);const P='#define PECA';
  M.barro=std(b,nv(1),4,1,'#define REMENDO');M.barroP=std(b,nv(1),4,1,P);M.esmalte=std(e,{envMapIntensity:1.25,...nv(.9)},4);M.silhar=std(s,nv(1),4);M.calc=std(p,nv(1),2.2,1,P);M.lisa=M.calc;M.lisaUV=std(p,nv(1),0);M.basalto=std(k,nv(1),2.2,1,P);
  M.azul=std(p,{color:0x5d7052,roughness:.7,...nv(.8)},2.2,1,P);
  /* o vidrado dos Ukhùr é verde de cobre, não azul: a foto do tijolo troca de canal onde ela é azul */
  {const m=M.esmalte,f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=q=>{f(q);q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{vec3 z=diffuseColor.rgb;diffuseColor.rgb=mix(z,vec3(z.r*1.1+z.b*.10,z.b*.62+z.g*.25,z.g*.62+z.b*.10),smoothstep(-.01,.05,z.b-z.r));}');};m.customProgramCacheKey=()=>k+'verde';}M.vaso=std(p,{color:0xb07a52,...nv(.8)},0,.2);
  M.madeira=std(m,{color:0xb8a890,...nv(1.2)},1.5,.5,P+'\n#define VEIO');M.grao=std(p,{color:0xffffff,...nv(1.1)},.55,1,'');M.pau=std(m,{color:0x8f8c84,...nv(1.2)},1.5,.5,P+'\n#define VEIO');M.pano=std(tp,{side:THREE.DoubleSide,...nv(.5)},1.6,0);M.bronze=std(p,{color:0x7d6238,metalness:.8,roughness:.62,envMapIntensity:1.6,...nv(.6)},1.4,.4);M.ouro=std(p,{color:0xb08a44,metalness:.55,roughness:.7,...nv(.6)},1.4,.8);
  M.reboco=std(p,{color:0xa39a88,...nv(.9)},3.4,1,'#define REMENDO');M.agua=new THREE.MeshStandardMaterial({color:0x10160f,roughness:.12});M.queda=new THREE.MeshStandardMaterial({color:0xb8c4c0,transparent:true,opacity:.30,roughness:.15,side:THREE.DoubleSide,depthWrite:false});M.breu=new THREE.MeshStandardMaterial({color:0x0b0907,roughness:1});M.terra=std(p,{color:0x8c8474,...nv(.8)},3.1);M.cunei=std(c,nv(1.3),0,.7);return M;};
/* ---- geometria ---- */
const geo=(P,N,U,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(N)g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U||new Array(P.length/3*2).fill(0),2));if(I)g.setIndex(I);if(!N)g.computeVertexNormals();return g;};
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
/* coluna: base de almofada, fuste com êntase e caneluras, capitel de folhas de palma com ábaco */
export const coluna=(h,r)=>{const f=[];f.push([r*1.45,0],[r*1.45,.10],[r*1.5,.16],[r*1.42,.24],[r*1.12,.28],[r*1.2,.34],[r*1.05,.40]);const y0=.44,y1=h-.95;for(let i=0;i<=8;i++){const t=i/8;f.push([r*(1-.16*t+.05*Math.sin(t*3.14)),y0+(y1-y0)*t,-.045]);}
  f.push([r*.98,y1+.03],[r*1.02,y1+.08],[r*.9,y1+.12],[r*.98,y1+.2,.05],[r*1.22,y1+.38,.10],[r*1.55,y1+.52,.14],[r*1.42,y1+.60,.10],[r*1.2,y1+.62],[r*.2,y1+.64]);return torno(f,24,12,[2,.4]);};
export const balaustre=()=>torno([[.13,0],[.13,.07],[.07,.11],[.115,.26],[.12,.34],[.06,.52],[.09,.58],[.12,.62],[.12,.7]],11,0,[1,1]);
/* ---- acumulador: junta por material, com tom por peça ---- */
export const repete=(g,k)=>{g=g.clone();const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*k*.5,u.getY(i)*k*.5);return g;};
const L=new Map();export const m4=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?new THREE.Vector3(s,s,s):s);
export const poe=(mat,g,m,tom=1)=>{if(mat===M.calc){g.computeBoundingBox();const b=g.boundingBox;if(b.max.x-b.min.x>2.4||b.max.z-b.min.z>2.4||b.max.y-b.min.y>1.6)mat=M.silhar;}if(mat===M.lisaUV)g=repete(g,2);const e=m.elements,re=e[12]<-39?0:e[12]<1?1:e[12]<41?2:e[12]<61?3:4,ch=mat.uuid+re+(re===1||re===2?(e[14]<-11?'a':e[14]>11?'c':'b'):'');if(!L.has(ch))L.set(ch,{mat,A:[]});L.get(ch).A.push([g,m,Array.isArray(tom)?tom:[tom,tom,tom]]);};
export const junta=(cena,sombra=()=>true)=>{for(const{mat,A}of L.values()){let n=0;const G=A.map(([g,m,t])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,m,t];});const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3();
   for(const[g,m,t]of G){nm.getNormalMatrix(m);const p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,cc=g.attributes.color;for(let i=0;i<p.count;i++,o++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,o*3);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize().toArray(N,o*3);U[o*2]=u.getX(i);U[o*2+1]=u.getY(i);for(let k=0;k<3;k++)C[o*3+k]=t[k]*(cc?cc.array[i*3+k]:1);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,3));const me=new THREE.Mesh(g,mat);me.name='junta '+(Object.keys(M).find(k=>M[k]===mat)||'?');me.castShadow=sombra(mat);me.receiveShadow=true;cena.add(me);}L.clear();};
/* cópias: [matriz, tom] */
export const copias=(cena,g,mat,A,sombra=true)=>{if(!A.length)return;if(mat.vertexColors&&!g.attributes.color)g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));const im=new THREE.InstancedMesh(g,mat,A.length),c=new THREE.Color();A.forEach(([m,t],i)=>{im.setMatrixAt(i,m);const k=Array.isArray(t)?t:[t??1,t??1,t??1];im.setColorAt(i,c.setRGB(...k));});im.name='copias';im.castShadow=sombra;im.receiveShadow=true;im.computeBoundingSphere();cena.add(im);return im;};
/* ---- peças do pacote binário ---- */
export const abre=async url=>{const b=new Uint8Array(await(await fetch(url)).arrayBuffer()),n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n,O={};
  const tx=async(r,s)=>{if(!r)return null;const im=await createImageBitmap(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])]),{colorSpaceConversion:'none'});const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);const t=new THREE.CanvasTexture(c);t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(s)t.colorSpace=THREE.SRGBColorSpace;return t;};
  for(const q of h)O[q.id]=await Promise.all(q.pt.map(async p=>{const C=(T,r)=>new T(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),a=C(Uint16Array,p.p),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=p.mi[i%3]+a[i]/65535*(p.ma[i%3]-p.mi[i%3]);const nn=C(Int8Array,p.n),nf=new Float32Array(nn.length);for(let i=0;i<nn.length;i++)nf[i]=nn[i]/127;
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(C(Uint16Array,p.i),1));g.computeBoundingBox();
    const c=await tx(p.c,1),m=new THREE.MeshStandardMaterial({map:c,normalMap:await tx(p.r),roughness:.9,alphaTest:p.a?.45:0,side:p.a||p.d?THREE.DoubleSide:THREE.FrontSide});if(!c&&p.k)m.color.setRGB(...p.k);return{g,m,nome:p.m};}));return O;};
/* normaliza: base no chão, centro em x/z, altura (ou maior medida) dada */
export const norma=(pt,tam,maior=false,rot=null)=>{const bb=new THREE.Box3(),Q=pt.map(p=>{const g=p.g.clone();if(rot)g.applyMatrix4(rot);g.computeBoundingBox();bb.union(g.boundingBox);return{g,m:p.m,nome:p.nome};}),s=bb.getSize(new THREE.Vector3()),c=bb.getCenter(new THREE.Vector3()),k=tam/(maior?Math.max(s.x,s.y,s.z):s.y);for(const q of Q)q.g.applyMatrix4(new THREE.Matrix4().makeScale(k,k,k).multiply(new THREE.Matrix4().makeTranslation(-c.x,-bb.min.y,-c.z)));Q.s=s.multiplyScalar(k);return Q;};

/* ---- nível de detalhe por peça: perto, longe, fora; só envia o que a câmera vê ---- */
export const LODS=[];const fr=new THREE.Frustum(),pm=new THREE.Matrix4(),es=new THREE.Sphere(),vp=new THREE.Vector3();
/* níveis: [{p:peças, ate:distância}], do mais fino ao mais simples; sombra sempre sai do mais fino */
export const comNiveis=(cena,NV,A,raio,sombra=true)=>{const mk=p=>{if(p.m.vertexColors&&!p.g.attributes.color)p.g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(p.g.attributes.position.count*3).fill(1),3));const im=new THREE.InstancedMesh(p.g,p.m,A.length);im.name='lod '+(p.nome||'')+' '+((p.g.index||p.g.attributes.position).count/3|0);im.setColorAt(0,new THREE.Color(1,1,1));im.frustumCulled=false;im.castShadow=sombra;im.receiveShadow=true;cena.add(im);return im;};
  const v=new THREE.Vector3();LODS.push({N:NV.map(n=>({V:n.p.map(mk),ate:n.ate,n:0})),A:A.map(([m,t])=>({m,c:new THREE.Color(...(Array.isArray(t)?t:[t??1,t??1,t??1])),p:new THREE.Vector3().setFromMatrixPosition(m),r:raio*Math.max(v.setFromMatrixColumn(m,0).length(),v.setFromMatrixColumn(m,1).length(),v.setFromMatrixColumn(m,2).length())}))});};
export const atualizaLod=(cam,tudo=false)=>{pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);for(const l of LODS){for(const n of l.N)n.n=0;for(const q of l.A){let n=l.N[0];if(!tudo){es.center.copy(q.p);es.center.y+=q.r*.5;es.radius=q.r*1.3;if(!fr.intersectsSphere(es))continue;const d=vp.copy(q.p).distanceTo(cam.position);n=l.N.find(n=>d<n.ate);if(!n)continue;}for(const im of n.V){q.m.toArray(im.instanceMatrix.array,n.n*16);q.c.toArray(im.instanceColor.array,n.n*3);}n.n++;}
   for(const n of l.N)for(const im of n.V){im.count=n.n;im.visible=n.n>0;if(n.n){im.instanceMatrix.clearUpdateRanges();im.instanceColor.clearUpdateRanges();im.instanceMatrix.addUpdateRange(0,n.n*16);im.instanceColor.addUpdateRange(0,n.n*3);im.instanceMatrix.needsUpdate=im.instanceColor.needsUpdate=true;}}}};
/* versão simples de uma peça: funde vértices vizinhos; bloco chanfrado vira caixa lisa sem fundo */
export const grosso=(p,frac)=>{const g=p.g;g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3()),c=Math.max(s.x,s.y,s.z)*frac,at=g.attributes,P=at.position,U=at.uv,X=g.index,n=P.count,K=new Map(),id=new Uint32Array(n),W=[];for(let i=0;i<n;i++){const k=[P.getX(i)/c,P.getY(i)/c,P.getZ(i)/c].map(Math.round).join()+(U&&p.m.map?','+Math.round(U.getX(i)*5)+','+Math.round(U.getY(i)*5):'')+(at.color&&!p.m.map?','+[0,1,2].map(e=>Math.round(at.color.getComponent(i,e)*9)).join():'');let q=K.get(k);if(q===undefined){q=W.length;K.set(k,q);W.push([i,0,0,0,0,0,0,0]);}const w=W[q];w[1]+=P.getX(i);w[2]+=P.getY(i);w[3]+=P.getZ(i);w[4]++;w[5]+=at.normal.getX(i);w[6]+=at.normal.getY(i);w[7]+=at.normal.getZ(i);id[i]=q;}
  const J=[],m=X?X.count:n,v=i=>id[X?X.getX(i):i];for(let i=0;i<m;i+=3){const a=v(i),b=v(i+1),d=v(i+2);if(a!==b&&b!==d&&a!==d)J.push(a,b,d);}const o=new THREE.BufferGeometry();for(const k in at){const a=at[k],z=a.itemSize,D=new Float32Array(W.length*z);W.forEach((w,q)=>{for(let e=0;e<z;e++)D[q*z+e]=k==='position'?w[1+e]/w[4]:k==='normal'?(Math.hypot(w[5],w[6],w[7])>w[4]*.35?w[5+e]/Math.hypot(w[5],w[6],w[7]):a.getComponent(w[0],e)):a.getComponent(w[0],e);});o.setAttribute(k,new THREE.BufferAttribute(D,z));}o.setIndex(J);return{g:o,m:p.m,nome:(p.nome||'')+'~'};};
export const caixa=p=>{p.g.computeBoundingBox();const b=p.g.boundingBox,s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),g=new THREE.BoxGeometry(s.x,s.y,s.z).translate(c.x,c.y,c.z),I=[...g.index.array];I.splice(18,6);g.setIndex(I);g.clearGroups();return{g,m:p.m,nome:(p.nome||'')+'#'};};
export const colunaL=(h,r)=>{const y1=h-.95;return torno([[r*1.45,0],[r*1.45,.2],[r*1.1,.32],[r,.44],[r*.84,y1],[r*.98,y1+.2],[r*1.5,y1+.52],[r*1.2,y1+.62],[r*.2,y1+.64]],9,0,[2,.4]);};
/* folhagem de longe: menos folhas, cada uma maior */
export const ralo=(p,fr_,k)=>{const g=p.g,I=g.index.array,P=g.attributes.position,n=P.count,pai=new Int32Array(n).map((_,i)=>i),f=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i;};for(let i=0;i<I.length;i+=3){pai[f(I[i])]=f(I[i+1]);pai[f(I[i+1])]=f(I[i+2]);}const S=new Map();for(let i=0;i<n;i++){const q=f(i);if(!S.has(q))S.set(q,[0,0,0,0,Math.floor((S.size+1)*fr_)>Math.floor(S.size*fr_)]);const s=S.get(q);s[0]+=P.getX(i);s[1]+=P.getY(i);s[2]+=P.getZ(i);s[3]++;}if(S.size<12)return p;const q=g.clone(),Q=q.attributes.position,J=[];for(let i=0;i<n;i++){const s=S.get(f(i));Q.setXYZ(i,...[0,1,2].map(a=>{const c=s[a]/s[3],v=[P.getX(i),P.getY(i),P.getZ(i)][a];return c+(v-c)*k;}));}for(let i=0;i<I.length;i+=3)if(S.get(f(I[i]))[4])J.push(I[i],I[i+1],I[i+2]);q.setIndex(J);return{g:q,m:p.m,nome:p.nome};};
