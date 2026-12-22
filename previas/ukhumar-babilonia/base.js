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
/* tijolo: fiada, junta, tom e lasca de cada peça */
const tijolo=(fi,nb,cor)=>(x,y)=>{const Y=y*fi,j=Math.floor(Y),fy=Y-j,X=x*nb+(j%2)*.5+(H(j,3,9)-.5)*.12,i=((Math.floor(X)%nb)+nb)%nb,fx=X-Math.floor(X),a=nb/fi;
  const w=fbm(x,y,16,5,3)*.05,ed=Math.min(Math.min(fx,1-fx)/a*1.0,Math.min(fy,1-fy))-w,junta=ss(.015,.10,ed),q=H(i,j,1),l=H(i,j,2),g=fbm(x,y,64,11,3),la=ss(.62,.72,fbm(x,y,24,31+(l*4|0),3))*(l>.55?1:.25);return cor({junta,q,l,g,la,m:fbm(x,y,5,21,4),h:junta*(.55+.25*q)+g*.16-la*.3*junta});};
const c3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const barro=tijolo(24,8,o=>{let c=c3([138,114,86],[166,142,110],o.q);if(o.l>.94)c=[112,82,62];if(o.l<.06)c=[180,160,130];const k=(.72+.4*o.g)*(.84+.3*o.m)*(1-.18*o.la);c=c3([98,84,67],c.map(v=>v*k),o.junta);return[o.h,...c,.93];});
/* reboco de barro que caiu e mostra o tijolo */
const reboco=(x,y)=>{const b=barro(x,y),m=fbm(x,y,4,61,5),e=ss(.555,.575,m),g=fbm(x,y,50,71,3),p=fbm(x,y,3,81,4),tr=ss(.03,0,Math.abs(fbm(x,y,7,91,4)-.5))*.12;const c=c3([150,130,102],[178,158,126],p).map(v=>v*(.78+.36*g)*(1-tr)*(1-.25*ss(.52,.556,m)*(1-e)));return[e?mix(.95,b[0]*.7,e):.95+g*.12-tr,...c3(c,[b[1],b[2],b[3]],e),.94];};
const esmalte=tijolo(24,8,o=>{let c=c3([30,48,72],[48,72,96],o.q);if(o.l>.9)c=[38,74,82];if(o.l<.08)c=[24,36,58];const k=.74+.45*o.g;c=c.map(v=>v*k);const gasto=Math.min(1,o.la*1.1+ss(.6,.78,o.m)*.55*o.g);c=c3(c,[132,108,80],gasto*.8);c=c3([30,26,22],c,o.junta);return[o.h,...c,mix(.95,mix(.30,.85,gasto),o.junta)];});
/* pedra talhada: fiadas altas, blocos de largura desigual */
const silhar=(cor)=>(x,y)=>{const alt=[0,.18,.33,.52,.68,.86,1];let j=0;while(j<5&&y>=alt[j+1])j++;const fy=(y-alt[j])/(alt[j+1]-alt[j]),hh=alt[j+1]-alt[j],n=3+(H(j,7,3)*2|0);let X=(x+H(j,1,5))%1,i=0,a=0,b=0;for(;i<n;i++){b=i===n-1?1:(i+1)/n+(H(i,j,8)-.5)*.12;if(X<b)break;a=b;}const dx=Math.min(X-a,b-X),dy=Math.min(fy,1-fy)*hh,w=fbm(x,y,20,3,3)*.010,ed=Math.min(dx,dy)-w,junta=ss(0,.0045,ed),q=H(i,j,4),g=fbm(x,y,48,9,4),v=Math.abs(fbm(x+q,y,6,13,4)-.5),poro=ss(.78,.86,fbm(x,y,96,17,2));return cor({junta,q,g,v,poro,m:fbm(x,y,4,23,4),h:junta*(.6+.12*q)+ss(0,.03,ed)*.12+g*.22-poro*.2});};
const calc=silhar(o=>{let c=c3([176,156,124],[200,182,150],o.q);const k=(.70+.5*o.g)*(.86+.26*o.m)*(1-.25*o.poro)*(1-.18*ss(.03,0,o.v));c=c3([112,97,76],c.map(v=>v*k),o.junta);return[o.h,...c,.86];});
const lisa=(a,b,ru)=>(x,y)=>{const g=fbm(x,y,40,9,4),m=fbm(x,y,4,2,4),v=Math.abs(fbm(x,y,6,13,4)-.5),p=ss(.78,.88,fbm(x,y,80,17,2)),la=ss(.62,.7,fbm(x,y,14,41,3));let c=c3(a,b,m).map(z=>z*(.68+.5*g)*(1-.3*p)*(1-.16*ss(.025,0,v))*(1-.12*la));return[g*.35-p*.25-la*.18,...c,ru+.12*g];};
const madeira=(x,y)=>{const f=fbm(x*1,y,2,5,2),l=Math.sin((x*26+f*5+fbm(x,y,8,3,3)*2)*6.283),g=fbm(x,y,60,7,3),r=ss(.7,.8,fbm(x*4%1,y,12,19,3));let c=c3([58,40,26],[104,76,50],.5+.3*l).map(z=>z*(.62+.6*g)*(1-.5*r));return[.2*l+g*.3-r*.4,...c,.85];};
const pano=(x,y)=>{const t=Math.sin(x*180*6.283)*Math.sin(y*180*6.283),m=fbm(x,y,4,3,5),g=fbm(x,y,30,8,3),d=ss(.56,.72,m);const z=(.62+.42*g+.1*t)*(1+.28*d);return[t*.25+g*.2,205*z,196*z,184*z,.95];};
const agua=(x,y)=>{const h=fbm(x,y,6,3,5);return[h,0,0,0,.1];};
/* ---- todos os materiais: UV pelo mundo (sem emenda por peça), mancha larga, sombra de pé de parede, musgo perto do canal ---- */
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
  {float n1=mn(vMun*.21),n2=mn(vMun*.9+7.),n3=mn(vMun*vec3(2.6,.22,2.6));float pi=abs(vMun.z)<6.4&&vMun.x>-26.&&vMun.x<30.?-3.0:abs(vMun.z)<12.?0.0:vMun.z<0.?.9:(vMun.x<1.?1.5:2.4);
   float hp=vMun.y-pi;diffuseColor.rgb*=mix(.70,1.16,n1)*mix(.86,1.1,n2);
   float lado=1.-abs(vNm.y);diffuseColor.rgb*=1.-lado*.34*smoothstep(.52,.8,n3);
   diffuseColor.rgb*=mix(1.,mix(.52,1.,smoothstep(-.05,1.1,hp)),SUJO*lado);
   float um=smoothstep(-1.9,-3.4,vMun.y+n2*1.1)*step(abs(vMun.z),6.7);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.42,.47,.34)+vec3(.010,.016,.004),um*SUJO*smoothstep(.25,.7,n1+n2*.4));}`;
const RUI=`varying vec3 vMun;varying vec3 vNm;float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* a cor original (pintura vermelha do modelo) vira pedra: fica só o claro-escuro do entalhe */
export const pedra=m=>{veste(m,0,.8);const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat lu=dot(diffuseColor.rgb,vec3(.34,.40,.26));diffuseColor.rgb=mix(vec3(.13,.105,.075),vec3(.50,.42,.31),smoothstep(.02,.42,lu));');};m.customProgramCacheKey=()=>'pedra';return m;};
export const veste=(m,escala=0,sujo=1)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vMun;varying vec3 vNm;${escala?`\n#define WUV ${escala.toFixed(2)}`:''}`).replace('#include <begin_vertex>','#include <begin_vertex>'+VERT);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n#define SUJO '+sujo.toFixed(2)+'\n'+RUI).replace('#include <color_fragment>','#include <color_fragment>'+FRAG);};m.customProgramCacheKey=()=>'v'+escala+'_'+sujo;return m;};
const std=(t,o={},e=0,s=1)=>veste(new THREE.MeshStandardMaterial({...t,roughness:1,metalness:0,vertexColors:true,...o}),e,s);
const nv=k=>({normalScale:new THREE.Vector2(k,k)});
export const M={};
export const fazMateriais=()=>{const tb=pinta(1024,barro,3.2),te=pinta(1024,esmalte,2.6),tc=pinta(1024,calc,3),tl=pinta(1024,lisa([178,158,126],[206,188,156],.78),2.4),tk=pinta(1024,lisa([92,86,78],[124,116,104],.82),1.5),tm=pinta(512,madeira,2.4),tp=pinta(512,pano,1.2),ta=pinta(512,agua,5);
  M.barro=std(tb,nv(1),3);M.esmalte=std(te,nv(.8),3);M.silhar=std(tc,nv(1),3.4);M.calc=std(tl,nv(1),3.1);M.reboco=std(pinta(1024,reboco,2.6),nv(1),4.4);M.vaso=std(tl,{roughness:.95,...nv(.4)},0,.2);M.lisa=std(tl,nv(1),2.6);M.lisaUV=std(tl,nv(1),0);M.basalto=std(tk,nv(1),2.2);
  M.azul=std(tl,{color:0x587490,roughness:.8,...nv(.7)},2.6);
  M.madeira=std(tm,nv(1),0,.3);M.pano=std(tp,{side:THREE.DoubleSide,...nv(.5)},1.6,0);M.bronze=std(tl,{color:0x8a6a3c,metalness:.75,roughness:.62,...nv(.6)},1.4,.4);M.ouro=std(tl,{color:0xa8843e,metalness:.55,roughness:.66,...nv(.5)},1.4,.6);
  M.breu=new THREE.MeshStandardMaterial({color:0x0b0907,roughness:1});M.terra=std(tl,{color:0xa08866,...nv(1)},3.7);
  M.agua=new THREE.MeshStandardMaterial({envMapIntensity:.5,color:0x0a1614,roughness:.09,metalness:0,normalMap:ta.normalMap,...nv(.35),transparent:true,opacity:.93});return M;};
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
export const balaustre=()=>torno([[.13,0],[.13,.07],[.07,.11],[.115,.26],[.12,.34],[.06,.52],[.09,.58],[.12,.62],[.12,.7]],7,0,[1,1]);
/* ---- acumulador: junta por material, com tom por peça ---- */
const L=new Map();export const m4=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?new THREE.Vector3(s,s,s):s);
export const poe=(mat,g,m,tom=1)=>{if(mat===M.calc){g.computeBoundingBox();const b=g.boundingBox;if(b.max.x-b.min.x>2.4||b.max.z-b.min.z>2.4||b.max.y-b.min.y>1.6)mat=M.silhar;}if(!L.has(mat))L.set(mat,[]);L.get(mat).push([g,m,Array.isArray(tom)?tom:[tom,tom,tom]]);};
export const junta=(cena,sombra=()=>true)=>{for(const[mat,A]of L){let n=0;const G=A.map(([g,m,t])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,m,t];});const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3();
   for(const[g,m,t]of G){nm.getNormalMatrix(m);const p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,cc=g.attributes.color;for(let i=0;i<p.count;i++,o++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,o*3);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize().toArray(N,o*3);U[o*2]=u.getX(i);U[o*2+1]=u.getY(i);for(let k=0;k<3;k++)C[o*3+k]=t[k]*(cc?cc.array[i*3+k]:1);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,3));const me=new THREE.Mesh(g,mat);me.castShadow=mat!==M.agua&&sombra(mat);me.receiveShadow=true;cena.add(me);}L.clear();};
/* cópias: [matriz, tom] */
export const copias=(cena,g,mat,A,sombra=true)=>{if(!A.length)return;if(mat.vertexColors&&!g.attributes.color)g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));const im=new THREE.InstancedMesh(g,mat,A.length),c=new THREE.Color();A.forEach(([m,t],i)=>{im.setMatrixAt(i,m);const k=Array.isArray(t)?t:[t??1,t??1,t??1];im.setColorAt(i,c.setRGB(...k));});im.castShadow=sombra;im.receiveShadow=true;im.computeBoundingSphere();cena.add(im);return im;};
/* ---- peças do pacote binário ---- */
export const abre=async url=>{const b=new Uint8Array(await(await fetch(url)).arrayBuffer()),n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n,O={};
  const tx=async(r,s)=>{if(!r)return null;const im=await createImageBitmap(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])]),{colorSpaceConversion:'none'});const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);const t=new THREE.CanvasTexture(c);t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(s)t.colorSpace=THREE.SRGBColorSpace;return t;};
  for(const q of h)O[q.id]=await Promise.all(q.pt.map(async p=>{const C=(T,r)=>new T(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),a=C(Uint16Array,p.p),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=p.mi[i%3]+a[i]/65535*(p.ma[i%3]-p.mi[i%3]);const nn=C(Int8Array,p.n),nf=new Float32Array(nn.length);for(let i=0;i<nn.length;i++)nf[i]=nn[i]/127;
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(C(Uint16Array,p.i),1));g.computeBoundingBox();
    const c=await tx(p.c,1),m=new THREE.MeshStandardMaterial({map:c,normalMap:await tx(p.r),roughness:.9,alphaTest:p.a?.45:0,side:p.a||p.d?THREE.DoubleSide:THREE.FrontSide});if(!c&&p.k)m.color.setRGB(...p.k);return{g,m,nome:p.m};}));return O;};
/* normaliza: base no chão, centro em x/z, altura (ou maior medida) dada */
export const norma=(pt,tam,maior=false,rot=null)=>{const bb=new THREE.Box3(),Q=pt.map(p=>{const g=p.g.clone();if(rot)g.applyMatrix4(rot);g.computeBoundingBox();bb.union(g.boundingBox);return{g,m:p.m,nome:p.nome};}),s=bb.getSize(new THREE.Vector3()),c=bb.getCenter(new THREE.Vector3()),k=tam/(maior?Math.max(s.x,s.y,s.z):s.y);for(const q of Q)q.g.applyMatrix4(new THREE.Matrix4().makeScale(k,k,k).multiply(new THREE.Matrix4().makeTranslation(-c.x,-bb.min.y,-c.z)));Q.s=s.multiplyScalar(k);return Q;};
