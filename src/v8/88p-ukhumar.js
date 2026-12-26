/* ---------- V8.40b — UKHUMAR, A DO ZIGURATE: A OBRA ----------
   A praça babilônica das prévias, agora no terreno da ilha. A geometria é montada quando você
   chega perto, em fatias, e fica. Tudo é contado no referencial da cidade (x segue a estrada).
   Gerado uma vez por ferramentas/ukhumar.py. A planta (chão, passo, lugares) está em 16i. */
{
  const {ss}=V8,K=V8.ukhumar,{H0,mundo,local}=K,hyp=Math.hypot;
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.name='ukhumar';raiz.matrixAutoUpdate=true;
  {const[x,z]=mundo(0,0);raiz.position.set(x,H0,z);raiz.rotation.y=Math.atan2(-K.UZ,K.UX);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);}
  const folga=()=>new Promise(r=>setTimeout(r,0));
  let ATIVO=null;
  const obra=async()=>{
  const base=(()=>{
/* Ukhumar babilônica, fase 1: materiais e peças de modelagem da prévia (fora do jogo).
   u = x (quem chega olha para +x); esquerda de quem chega = −z. 1 unidade = 1 m. */


let sem=4711;const R=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296;};const r_=(a,b)=>a+(b-a)*R();
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};const mix=(a,b,t)=>a+(b-a)*t;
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
  wn=normalize(wn);vMun=wq.xyz;vNm=wn;vFul=0.;for(int i=0;i<NFOGO;i++){vec3 d=vMun-uF[i].xyz;vFul=max(vFul,smoothstep(uF[i].w*1.5,.1,length(d.xz)-max(d.y,0.)*.16)*smoothstep(-.35,.5,d.y)*smoothstep(6.5,1.,d.y));}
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
    q/=WUV;vMapUv=q;vNormalMapUv=q;
    #ifdef USE_AOMAP
      vAoMapUv=q;
    #endif
  #endif`;
const FRAG=`
  {vec3 w=vMun;vec2 h=abs(vNm.y)>.7?w.xz:vec2(w.x+w.z,w.y);float lo=length(vViewPosition),pt=1.-smoothstep(34.,52.,lo),n1=.5,n2=.5,n3=.5;if(pt>0.){n1=mix(.5,texture2D(uR,h*.031).r,pt);n2=mix(.5,texture2D(uR,h*.13+.37).g,pt);n3=mix(.5,texture2D(uR,vec2((w.x+w.z)*.21,w.y*.022)).b,pt);}
   float pi=abs(w.z)<6.4&&w.x<XFIM&&w.x>-26.4?-3.0:abs(w.z)<12.||w.x>37.||w.x<-36.?0.0:w.z<0.?.9:w.x<1.?1.5:2.4,hp=w.y-pi,lado=1.-abs(vNm.y);
   #ifdef REMENDO
     vec2 cl=floor(vec2((w.x+w.z)/2.33,w.y/1.5));float rm=fract(sin(dot(cl,vec2(12.9,78.2)))*4375.5);if(rm>.90)diffuseColor.rgb*=vec3(1.08,.93,.82);else if(rm<.07)diffuseColor.rgb*=vec3(.86,.88,.90);
   #endif
   diffuseColor.rgb*=mix(.72,1.2,n1)*mix(.86,1.12,n2);
   diffuseColor.rgb*=1.-lado*.36*SUJO*smoothstep(.52,.78,n3);
   diffuseColor.rgb*=mix(1.,mix(.50,1.,smoothstep(-.05,1.2,hp+n2*.5)),SUJO*lado);
   float um=smoothstep(-2.1,-3.35,w.y+n2*1.0)*step(abs(w.z),6.7)*step(w.x,XFIM)*step(-26.4,w.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.40,.46,.31)+vec3(.008,.014,.003),um*SUJO*smoothstep(.35,.75,n1*.6+n2*.6));
   diffuseColor.rgb*=1.-.8*vFul*(.55+.6*n2);}`;
const NFOGO=6,uF={value:Array.from({length:6},()=>new THREE.Vector4(0,-99,0,1))},uR={value:null},XFIM=30.4;
const veste=(m,escala=0,sujo=1,extra='')=>{m.onBeforeCompile=s=>{s.uniforms.uF=uF;s.uniforms.uR=uR;const D=`#define NFOGO ${NFOGO}\n#define XFIM ${XFIM}\n#define SUJO ${sujo.toFixed(2)}\n${extra}\n`;
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vMun;varying vec3 vNm;varying float vFul;uniform vec4 uF[${NFOGO}];\n#define NFOGO ${NFOGO}\n${extra}\n${escala?`#define WUV ${escala.toFixed(2)}`:''}`).replace('#include <begin_vertex>','#include <begin_vertex>'+VERT);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+D+'varying vec3 vMun;varying vec3 vNm;varying float vFul;uniform sampler2D uR;').replace('#include <color_fragment>','#include <color_fragment>'+FRAG);};m.customProgramCacheKey=()=>'v'+escala+'_'+sujo+extra;return m;};
/* a pintura vermelha do modelo original vira pedra: fica o claro-escuro do entalhe */
const pedra=m=>{veste(m,0,.8);const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.uniforms.uP={value:M.calc.map};s.uniforms.uQ={value:M.calc.normalMap};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uP,uQ;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 g=texture2D(uQ,vec2(vMun.x+vMun.z,vMun.y)/1.1).xyz*2.-1.;normal=normalize(normal+vec3(g.xy*.55,0.));}');s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat lu=dot(diffuseColor.rgb,vec3(.34,.40,.26));diffuseColor.rgb=mix(vec3(.12,.098,.072),vec3(.46,.39,.29),smoothstep(.02,.42,lu));{vec2 q=vec2(vMun.x+vMun.z,vMun.y)/1.1;float d=dot(texture2D(uP,q).rgb,vec3(.6,.7,.9)),e=dot(texture2D(uP,q*.31+.4).rgb,vec3(.6,.7,.9));diffuseColor.rgb*=clamp(d*1.25*mix(.6,1.5,e),.25,1.5);}');};m.customProgramCacheKey=()=>'pedra';return m;};
/* relevo quebrado: onde 'aq' é 1 aparece o miolo de barro */
const quebra=m=>{veste(m,0,.8);const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aq;varying float vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=aq;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vQ;').replace('#include <map_fragment>','#include <map_fragment>\n{float q=smoothstep(.35,.6,vQ+(texture2D(uR,vMun.xy*.9).g-.5)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.215,.14)*(.55+.9*texture2D(uR,vMun.xy*.55).r),q);}');};m.customProgramCacheKey=()=>'quebra';return m;};
const std=(t,o={},e=0,s=1,x='')=>veste(new THREE.MeshStandardMaterial({...t,roughness:1,metalness:0,vertexColors:true,...o}),e,s,x);
const nv=k=>({normalScale:new THREE.Vector2(k,k)});
const M={};
const tx=(n,srgb)=>new Promise((ok,er)=>new THREE.TextureLoader().load(ATIVO[n.replace('.jpg','')],t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;ok(t);},undefined,er));
const jogo=async n=>{const[map,normalMap]=await Promise.all([tx(n+'-c.jpg',1),tx(n+'-n.jpg')]);return{map,normalMap};};
const fazMateriais=async()=>{const[b,e,s,p,k,m,c]=await Promise.all(['barro','esmalte','silhar','pedra','basalto','madeira','cunei'].map(jogo));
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
const bloco=(w,h,d,c=.03,chao=false)=>{const x=w/2,y=h/2,z=d/2;c=Math.min(c,x*.8,y*.8,z*.8);const P=[],q=(a,b,e,f)=>P.push(...a,...b,...e,...a,...e,...f),s=[-1,1],a=x-c,b=y-c,e=z-c;
  q([-a,y,e],[a,y,e],[a,y,-e],[-a,y,-e]);if(!chao)q([-a,-y,-e],[a,-y,-e],[a,-y,e],[-a,-y,e]);
  q([-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]);q([a,-b,-z],[-a,-b,-z],[-a,b,-z],[a,b,-z]);q([x,-b,e],[x,-b,-e],[x,b,-e],[x,b,e]);q([-x,-b,-e],[-x,-b,e],[-x,b,e],[-x,b,-e]);
  q([-a,b,z],[a,b,z],[a,y,e],[-a,y,e]);q([a,b,-z],[-a,b,-z],[-a,y,-e],[a,y,-e]);q([x,b,e],[x,b,-e],[a,y,-e],[a,y,e]);q([-x,b,-e],[-x,b,e],[-a,y,e],[-a,y,-e]);
  if(!chao){q([a,-b,z],[-a,-b,z],[-a,-y,e],[a,-y,e]);q([-a,-b,-z],[a,-b,-z],[a,-y,-e],[-a,-y,-e]);q([x,-b,-e],[x,-b,e],[a,-y,e],[a,-y,-e]);q([-x,-b,e],[-x,-b,-e],[-a,-y,-e],[-a,-y,e]);}
  q([a,-b,z],[x,-b,e],[x,b,e],[a,b,z]);q([x,-b,-e],[a,-b,-z],[a,b,-z],[x,b,-e]);q([-x,-b,e],[-a,-b,z],[-a,b,z],[-x,b,e]);q([-a,-b,-z],[-x,-b,-e],[-x,b,-e],[-a,b,-z]);
  P.push(a,b,z,x,b,e,a,y,e, x,b,-e,a,b,-z,a,y,-e, -x,b,e,-a,b,z,-a,y,e, -a,b,-z,-x,b,-e,-a,y,-e);return geo(P);};
/* parede inclinada (talude): base w×d, topo encolhido */
const talude=(w,h,d,inc)=>{const g=bloco(w,h,d,.05);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/h+.5;p.setX(i,p.getX(i)-Math.sign(p.getX(i))*inc*h*t);p.setZ(i,p.getZ(i)-Math.sign(p.getZ(i))*inc*h*t);}g.computeVertexNormals();return g;};
/* degrau gasto no meio pelo pé: a quina da frente (+z) afunda onde se pisa */
const degrau=(w,h,d,gasto=.05)=>{const n=Math.max(6,Math.round(w/.5)),P=[],pf=[[-d/2,h/2],[d/2-.05,h/2],[d/2,h/2-.04],[d/2,-h/2]];const y=(x,k)=>{const t=x/w*2,g=gasto*Math.exp(-t*t*5)+gasto*.25*Math.sin(x*3.1)*Math.sin(x*1.3);return k===0?-g*.3:k===3?0:-g;};
  for(let i=0;i<n;i++){const a=-w/2+w*i/n,b=a+w/n;for(let k=0;k<3;k++){const A=[a,pf[k][1]+y(a,k),pf[k][0]],B=[b,pf[k][1]+y(b,k),pf[k][0]],C=[b,pf[k+1][1]+y(b,k+1),pf[k+1][0]],D=[a,pf[k+1][1]+y(a,k+1),pf[k+1][0]];P.push(...A,...D,...C,...A,...C,...B);}}
  for(const s of[-1,1]){const x=s*w/2,v=[[x,-h/2,-d/2],[x,-h/2,d/2],[x,h/2,d/2],[x,h/2,-d/2]];s>0?P.push(...v[1],...v[0],...v[3],...v[1],...v[3],...v[2]):P.push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3]);}return geo(P);};
/* torno com caneluras: raio(y,θ) */
const torno=(pf,seg,can=0,rep=[1,1])=>{const P=[],U=[],I=[],n=pf.length;let c=0;for(let j=0;j<n;j++){if(j)c+=Math.hypot(pf[j][0]-pf[j-1][0],pf[j][1]-pf[j-1][1]);for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,k=pf[j][2]||0,r=pf[j][0]*(1+k*(can?Math.cos(a*can):0));P.push(Math.cos(a)*r,pf[j][1],Math.sin(a)*r);U.push(i/seg*rep[0],c*rep[1]);}}
  for(let j=0;j<n-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,b,a+1,a+1,b,b+1);}return geo(P,null,U,I);};
/* coluna: base de almofada, fuste com êntase e caneluras, capitel de folhas de palma com ábaco */
const coluna=(h,r)=>{const f=[];f.push([r*1.45,0],[r*1.45,.10],[r*1.5,.16],[r*1.42,.24],[r*1.12,.28],[r*1.2,.34],[r*1.05,.40]);const y0=.44,y1=h-.95;for(let i=0;i<=8;i++){const t=i/8;f.push([r*(1-.16*t+.05*Math.sin(t*3.14)),y0+(y1-y0)*t,-.045]);}
  f.push([r*.98,y1+.03],[r*1.02,y1+.08],[r*.9,y1+.12],[r*.98,y1+.2,.05],[r*1.22,y1+.38,.10],[r*1.55,y1+.52,.14],[r*1.42,y1+.60,.10],[r*1.2,y1+.62],[r*.2,y1+.64]);return torno(f,24,12,[2,.4]);};
const balaustre=()=>torno([[.13,0],[.13,.07],[.07,.11],[.115,.26],[.12,.34],[.06,.52],[.09,.58],[.12,.62],[.12,.7]],11,0,[1,1]);
/* ---- acumulador: junta por material, com tom por peça ---- */
const repete=(g,k)=>{g=g.clone();const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*k*.5,u.getY(i)*k*.5);return g;};
const L=new Map();const m4=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?new THREE.Vector3(s,s,s):s);
const poe=(mat,g,m,tom=1)=>{if(poe.mudo)return;if(mat===M.calc){g.computeBoundingBox();const b=g.boundingBox;if(b.max.x-b.min.x>2.4||b.max.z-b.min.z>2.4||b.max.y-b.min.y>1.6)mat=M.silhar;}if(mat===M.lisaUV)g=repete(g,2);const e=m.elements,re=e[12]<-39?0:e[12]<1?1:e[12]<41?2:e[12]<61?3:4,ch=mat.uuid+re+(re===1||re===2?(e[14]<-11?'a':e[14]>11?'c':'b'):'');if(!L.has(ch))L.set(ch,{mat,A:[]});L.get(ch).A.push([g,m,Array.isArray(tom)?tom:[tom,tom,tom]]);};
const junta=async(cena,sombra=()=>true)=>{for(const{mat,A}of L.values()){await folga();let n=0;const G=A.map(([g,m,t])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,m,t];});const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3();
   for(const[g,m,t]of G){nm.getNormalMatrix(m);const p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,cc=g.attributes.color;for(let i=0;i<p.count;i++,o++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,o*3);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize().toArray(N,o*3);U[o*2]=u.getX(i);U[o*2+1]=u.getY(i);for(let k=0;k<3;k++)C[o*3+k]=t[k]*(cc?cc.array[i*3+k]:1);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,3));const me=new THREE.Mesh(g,mat);me.name='junta '+(Object.keys(M).find(k=>M[k]===mat)||'?');me.castShadow=sombra(mat);me.receiveShadow=true;cena.add(me);}L.clear();};
/* cópias: [matriz, tom] */
const copias=(cena,g,mat,A,sombra=true)=>{if(!A.length)return;if(mat.vertexColors&&!g.attributes.color)g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));const im=new THREE.InstancedMesh(g,mat,A.length),c=new THREE.Color();A.forEach(([m,t],i)=>{im.setMatrixAt(i,m);const k=Array.isArray(t)?t:[t??1,t??1,t??1];im.setColorAt(i,c.setRGB(...k));});im.name='copias';im.castShadow=sombra;im.receiveShadow=true;im.computeBoundingSphere();cena.add(im);return im;};
/* ---- peças do pacote binário ---- */
const abre=async q0=>{const b=Uint8Array.from(atob(q0),c=>c.charCodeAt(0)),n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n,O={};
  const tx=async(r,s)=>{if(!r)return null;const im=await createImageBitmap(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])]),{colorSpaceConversion:'none'});const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);const t=new THREE.CanvasTexture(c);t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(s)t.colorSpace=THREE.SRGBColorSpace;return t;};
  for(const q of h)O[q.id]=await Promise.all(q.pt.map(async p=>{const C=(T,r)=>new T(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),a=C(Uint16Array,p.p),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=p.mi[i%3]+a[i]/65535*(p.ma[i%3]-p.mi[i%3]);const nn=C(Int8Array,p.n),nf=new Float32Array(nn.length);for(let i=0;i<nn.length;i++)nf[i]=nn[i]/127;
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(C(Uint16Array,p.i),1));g.computeBoundingBox();
    const c=await tx(p.c,1),m=new THREE.MeshStandardMaterial({map:c,normalMap:await tx(p.r),roughness:.9,alphaTest:p.a?.45:0,side:p.a||p.d?THREE.DoubleSide:THREE.FrontSide});if(!c&&p.k)m.color.setRGB(...p.k);return{g,m,nome:p.m};}));return O;};
/* normaliza: base no chão, centro em x/z, altura (ou maior medida) dada */
const norma=(pt,tam,maior=false,rot=null)=>{const bb=new THREE.Box3(),Q=pt.map(p=>{const g=p.g.clone();if(rot)g.applyMatrix4(rot);g.computeBoundingBox();bb.union(g.boundingBox);return{g,m:p.m,nome:p.nome};}),s=bb.getSize(new THREE.Vector3()),c=bb.getCenter(new THREE.Vector3()),k=tam/(maior?Math.max(s.x,s.y,s.z):s.y);for(const q of Q)q.g.applyMatrix4(new THREE.Matrix4().makeScale(k,k,k).multiply(new THREE.Matrix4().makeTranslation(-c.x,-bb.min.y,-c.z)));Q.s=s.multiplyScalar(k);return Q;};

/* ---- nível de detalhe por peça: perto, longe, fora; só envia o que a câmera vê ---- */
const LODS=[],ol_=new THREE.Vector3();const fr=new THREE.Frustum(),pm=new THREE.Matrix4(),es=new THREE.Sphere(),vp=new THREE.Vector3();
/* níveis: [{p:peças, ate:distância}], do mais fino ao mais simples; sombra sempre sai do mais fino */
const comNiveis=(cena,NV,A,raio,sombra=true)=>{const mk=p=>{if(p.m.vertexColors&&!p.g.attributes.color)p.g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(p.g.attributes.position.count*3).fill(1),3));const im=new THREE.InstancedMesh(p.g,p.m,A.length);im.name='lod '+(p.nome||'')+' '+((p.g.index||p.g.attributes.position).count/3|0);im.setColorAt(0,new THREE.Color(1,1,1));im.frustumCulled=false;im.castShadow=sombra;im.receiveShadow=true;cena.add(im);return im;};
  const v=new THREE.Vector3();LODS.push({N:NV.map(n=>({V:n.p.map(mk),ate:n.ate,n:0})),A:A.map(([m,t])=>({m,c:new THREE.Color(...(Array.isArray(t)?t:[t??1,t??1,t??1])),p:new THREE.Vector3().setFromMatrixPosition(m),r:raio*Math.max(v.setFromMatrixColumn(m,0).length(),v.setFromMatrixColumn(m,1).length(),v.setFromMatrixColumn(m,2).length())}))});};
const atualizaLod=(cam,tudo=false)=>{pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(raiz.matrixWorld);const olho=raiz.worldToLocal(ol_.setFromMatrixPosition(cam.matrixWorld));fr.setFromProjectionMatrix(pm);for(const l of LODS){for(const n of l.N)n.n=0;for(const q of l.A){let n=l.N[0];if(!tudo){es.center.copy(q.p);es.center.y+=q.r*.5;es.radius=q.r*1.3;if(!fr.intersectsSphere(es))continue;const d=vp.copy(q.p).distanceTo(olho);n=l.N.find(n=>d<n.ate);if(!n)continue;}for(const im of n.V){q.m.toArray(im.instanceMatrix.array,n.n*16);q.c.toArray(im.instanceColor.array,n.n*3);}n.n++;}
   for(const n of l.N)for(const im of n.V){im.count=n.n;im.visible=n.n>0;if(n.n){im.instanceMatrix.clearUpdateRanges();im.instanceColor.clearUpdateRanges();im.instanceMatrix.addUpdateRange(0,n.n*16);im.instanceColor.addUpdateRange(0,n.n*3);im.instanceMatrix.needsUpdate=im.instanceColor.needsUpdate=true;}}}};
/* versão simples de uma peça: funde vértices vizinhos; bloco chanfrado vira caixa lisa sem fundo */
const grosso=(p,frac)=>{const g=p.g;g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3()),c=Math.max(s.x,s.y,s.z)*frac,at=g.attributes,P=at.position,U=at.uv,X=g.index,n=P.count,K=new Map(),id=new Uint32Array(n),W=[];for(let i=0;i<n;i++){const k=[P.getX(i)/c,P.getY(i)/c,P.getZ(i)/c].map(Math.round).join()+(U&&p.m.map?','+Math.round(U.getX(i)*5)+','+Math.round(U.getY(i)*5):'')+(at.color&&!p.m.map?','+[0,1,2].map(e=>Math.round(at.color.getComponent(i,e)*9)).join():'');let q=K.get(k);if(q===undefined){q=W.length;K.set(k,q);W.push([i,0,0,0,0,0,0,0]);}const w=W[q];w[1]+=P.getX(i);w[2]+=P.getY(i);w[3]+=P.getZ(i);w[4]++;w[5]+=at.normal.getX(i);w[6]+=at.normal.getY(i);w[7]+=at.normal.getZ(i);id[i]=q;}
  const J=[],m=X?X.count:n,v=i=>id[X?X.getX(i):i];for(let i=0;i<m;i+=3){const a=v(i),b=v(i+1),d=v(i+2);if(a!==b&&b!==d&&a!==d)J.push(a,b,d);}const o=new THREE.BufferGeometry();for(const k in at){const a=at[k],z=a.itemSize,D=new Float32Array(W.length*z);W.forEach((w,q)=>{for(let e=0;e<z;e++)D[q*z+e]=k==='position'?w[1+e]/w[4]:k==='normal'?(Math.hypot(w[5],w[6],w[7])>w[4]*.35?w[5+e]/Math.hypot(w[5],w[6],w[7]):a.getComponent(w[0],e)):a.getComponent(w[0],e);});o.setAttribute(k,new THREE.BufferAttribute(D,z));}o.setIndex(J);return{g:o,m:p.m,nome:(p.nome||'')+'~'};};
const caixa=p=>{p.g.computeBoundingBox();const b=p.g.boundingBox,s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),g=new THREE.BoxGeometry(s.x,s.y,s.z).translate(c.x,c.y,c.z),I=[...g.index.array];I.splice(18,6);g.setIndex(I);g.clearGroups();return{g,m:p.m,nome:(p.nome||'')+'#'};};
const colunaL=(h,r)=>{const y1=h-.95;return torno([[r*1.45,0],[r*1.45,.2],[r*1.1,.32],[r,.44],[r*.84,y1],[r*.98,y1+.2],[r*1.5,y1+.52],[r*1.2,y1+.62],[r*.2,y1+.64]],9,0,[2,.4]);};
/* folhagem de longe: menos folhas, cada uma maior */
const ralo=(p,fr_,k)=>{const g=p.g,I=g.index.array,P=g.attributes.position,n=P.count,pai=new Int32Array(n).map((_,i)=>i),f=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i;};for(let i=0;i<I.length;i+=3){pai[f(I[i])]=f(I[i+1]);pai[f(I[i+1])]=f(I[i+2]);}const S=new Map();for(let i=0;i<n;i++){const q=f(i);if(!S.has(q))S.set(q,[0,0,0,0,Math.floor((S.size+1)*fr_)>Math.floor(S.size*fr_)]);const s=S.get(q);s[0]+=P.getX(i);s[1]+=P.getY(i);s[2]+=P.getZ(i);s[3]++;}if(S.size<12)return p;const q=g.clone(),Q=q.attributes.position,J=[];for(let i=0;i<n;i++){const s=S.get(f(i));Q.setXYZ(i,...[0,1,2].map(a=>{const c=s[a]/s[3],v=[P.getX(i),P.getY(i),P.getZ(i)][a];return c+(v-c)*k;}));}for(let i=0;i<I.length;i+=3)if(S.get(f(I[i]))[4])J.push(I[i],I[i+1],I[i+2]);q.setIndex(J);return{g:q,m:p.m,nome:p.nome};};

return{LODS,M,NFOGO,R,XFIM,abre,atualizaLod,balaustre,bloco,caixa,coluna,colunaL,comNiveis,copias,degrau,fazMateriais,grosso,junta,m4,norma,pedra,poe,quebra,r_,ralo,repete,ss,talude,torno,uF,uR,veste};})();
  const {LODS,M,NFOGO,R,XFIM,abre,atualizaLod,balaustre,bloco,caixa,coluna,colunaL,comNiveis,copias,degrau,fazMateriais,grosso,junta,m4,norma,pedra,poe,quebra,r_,ralo,repete,ss,talude,torno,uF,uR,veste}=base;
/* Ukhumar babilônica, fase 3: a praça completa em materiais finais. Fora do jogo. */

const cena=raiz,PI=Math.PI;const tom=(a=.86,b=1.08)=>{const k=r_(a,b);return[k*r_(.98,1.03),k,k*r_(.95,1.01)];};
/* caixa por extremos, com quina chanfrada */
const cx=(mat,x0,x1,y0,y1,z0,z1,c=.05,t=1)=>poe(mat,bloco(x1-x0,y1-y0,z1-z0,c),m4((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),t);
const I={};const ins=(k,g,mat,m,t)=>{if(poe.mudo)return;(I[k]=I[k]||{g:typeof g==='function'?g():g,mat,A:[]}).A.push([m,t]);};
/* ---- parede com arcos (contorno recortado, de verdade) e aduelas soltas ---- */
const arcos=(w,h,d,F)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);for(const f of F){s.lineTo(f.x-f.r,0);s.lineTo(f.x-f.r,f.y);s.absarc(f.x,f.y,f.r,PI,0,true);s.lineTo(f.x+f.r,0);}s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14});g.translate(0,0,-d/2);return g;};
const aduelas=(mats,B,x,y,z,r,alt,dep,n)=>{for(let i=0;i<n;i++){const a=PI*(i+.5)/n,L=PI*(r+alt/2)/n-.025,k=i===(n>>1)?1.12:1;poe(mats[i%mats.length],bloco(L,alt*k,dep*k,.03),B.clone().multiply(m4(x+Math.cos(a)*(r+alt*k/2),y+Math.sin(a)*(r+alt*k/2),z,0,0,a-PI/2)),tom(.8,1.1));}};
/* ameia em degraus */
const COLS=[[2.6,.34],[3.5,.27],[5.5,.44]];const col=(h,r,m,t)=>{const k=h<3.05?0:h<4.9?1:2,[H,Q]=COLS[k];ins('col'+k,()=>repete(coluna(H,Q),2),M.lisaUV,m.clone().scale(new THREE.Vector3(r/Q,h/H,r/Q)),t);};
const ameia=(x,y,z,ry=0,s=1,mat=M.barro)=>{[[.92,1.12,0],[1.14,.17,1.12]].forEach(([w,h,o],i)=>ins('am'+i+mat.uuid,()=>bloco(w,h,.55,.05),mat,m4(x,y+(o+h/2)*s,z,ry,0,0,s),tom(.84,1.08)));};
const ameias=(x0,x1,z0,z1,y,s=1,mat)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/(1.95*s))),ry=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){if(R()<.05)continue;const t=(i+.5)/n;ameia(x0+(x1-x0)*t,y,z0+(z1-z0)*t,ry,s,mat);}};
/* escada: descida ao longo de +x ou outra direção; cada degrau é uma peça gasta */
const escada=(x,y,z,ry,larg,n,esp,piso,mat=M.calc,gasto=.06)=>{const B=m4(x,y,z,ry);for(let i=0;i<n;i++)poe(mat,degrau(larg,esp+.04,piso+.14,gasto*r_(.7,1.2)),B.clone().multiply(m4(0,(i+.5)*esp-.02,-(i+.5)*piso)),tom(.84,1.06));};
/* ---- chão: peça a peça, com falta, troca e desnível ---- */
const LAJ=()=>bloco(1,.2,1,.022,true);
const laje=(mat,x,z,y,w,d,t)=>{ins('lj'+mat.uuid,LAJ,mat,m4(x,y-.1+r_(-.012,.012),z,0,r_(-.006,.006),r_(-.006,.006),new THREE.Vector3(w-.02,1,d-.02)),t);};
const lajeChao=laje;const piso=(x0,x1,z0,z1,y,f,falta=.02)=>{const pz=.78;let j=0;for(let z=z0;z<z1-.05;z+=pz,j++){const d=Math.min(pz,z1-z);let x=x0-(j%2)*.5;while(x<x1-.05){const w=r_(.95,1.45),a=Math.max(x0,x),b=Math.min(x1,x+w);x+=w;if(b-a<.12||R()<falta)continue;const X=(a+b)/2,Z=z+d/2;const m=f(X,Z);if(!m)continue;const troca=R()<.05;laje(troca?M.calc:m,X,Z,y,b-a,d,troca?tom(1,1.15):tom(.74,1.08));}}};
const petala=(n,b)=>{const h=new THREE.Shape();h.moveTo(.42,-.035);h.lineTo(.93,-.085);h.lineTo(.93,.085);h.lineTo(.42,.035);h.closePath();const g=new THREE.ExtrudeGeometry(h,{depth:b?.012:.022,bevelEnabled:false});g.rotateX(-PI/2);return g;};/* raio de medida: a roda conta as horas de água */
const roseta=(x,z,y,r)=>{const n=12;ins('rc',()=>new THREE.CylinderGeometry(1,1,.12,36),M.basalto,m4(x,y+.0,z,0,0,0,new THREE.Vector3(r,1,r)),1);for(let i=0;i<n;i++){const a=i/n*2*PI;if(R()<.06)continue;ins('rp'+i%2,()=>petala(8,true),0?0:i%2?M.calc:M.azul,m4(x,y+.054+(i%2)*.004,z,-a,0,0,new THREE.Vector3(r,1,r*.84)),i%2?tom(.9,1.1):tom(.8,1.2));}
 ins('rm',()=>{const g=new THREE.SphereGeometry(.13,24,6,0,PI*2,0,PI/2);g.scale(1,.35,1);return g;},M.ouro,m4(x,y+.055,z,0,0,0,new THREE.Vector3(r,.5*r,r)),1);ins('ra',()=>{const g=new THREE.TorusGeometry(1,.045,6,48);g.rotateX(PI/2);return g;},M.calc,m4(x,y+.05,z,0,0,0,new THREE.Vector3(r*1.02,.8,r*1.02)),1);};
/* ---- panos, vasos, mesas ---- */
const pano=(w,d,barriga,rasgo=0)=>{const g=new THREE.PlaneGeometry(w,d,14,10);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/w*2,b=p.getZ(i)/d*2;p.setY(i,-barriga*(1-a*a)*(1-b*b*.8)-.10*Math.pow(Math.abs(b),6)*Math.abs(Math.sin(a*9))+.03*Math.sin(a*7+b*4));}g.computeVertexNormals();return g;};
const CORES=[[.62,.30,.20],[.70,.55,.34],[.30,.38,.48],[.72,.66,.54],[.52,.40,.24],[.45,.22,.18]];
const toldo=(x,z,y,w,d,h,cor,ry=0,cai=.5)=>{const B=m4(x,y,z,ry);poe(M.pano,pano(w,d,.42),B.clone().multiply(m4(0,h,0,0,cai/d)),cor);for(const a of[-1,1])for(const b of[-1,1]){const H=h+(b<0?cai/2:-cai/2)+.12;poe(M.pau,new THREE.CylinderGeometry(.055,.08,H,8),B.clone().multiply(m4(a*w/2,H/2,b*d/2,0,0,a*-.02)),tom(.8,1.1));poe(M.pau,new THREE.CylinderGeometry(.012,.012,1.6,4),B.clone().multiply(m4(a*(w/2+.42),H-.72,b*d/2,0,0,a*.56)),[1.3,1.1,.8]);}};
const VASOS=[[[.02,0],[.16,.01],[.3,.24],[.34,.46],[.24,.7],[.12,.8],[.13,.88],[.18,.94],[.13,.93]],[[.02,0],[.12,.02],[.22,.3],[.25,.6],[.15,.86],[.09,.96],[.13,1.06],[.09,1.05]],[[.02,0],[.26,.02],[.4,.2],[.42,.36],[.36,.46],[.32,.44]]];
const vaso=(x,y,z,k,s=1)=>ins('v'+k,()=>torno(VASOS[k],20,0,[1,1]),M.vaso,m4(x,y,z,R()*6,0,0,s*r_(.85,1.15)),[r_(.62,.9),r_(.42,.58),r_(.28,.42)]);
const mesa=(x,y,z,ry,w=2,d=.9)=>{const B=m4(x,y,z,ry),q=(g,a,b,c,t)=>poe(M.pau,g,B.clone().multiply(m4(a,b,c)),t);for(let i=0;i<4;i++)q(bloco(w,.06,d/4-.01,.012),0,.86+r_(-.006,.006),(i-1.5)*d/4,tom(.8,1.25));for(const a of[-1,1]){for(const b of[-1,1])q(bloco(.09,.84,.09,.012),a*(w/2-.12),.42,b*(d/2-.1),1);q(bloco(.07,.09,d-.2,.01),a*(w/2-.12),.3,0,.9);}q(bloco(w-.3,.08,.06,.01),0,.3,0,.9);};
const monte=(x,y,z,cor,r=.26)=>{poe(M.madeira,torno([[.02,0],[r*.8,.02],[r,.2],[r*1.06,.22],[r*.94,.2]],14),m4(x,y,z),[1.5,1.25,.85]);for(let i=0;i<14;i++){const a=R()*6.3,q=Math.sqrt(R())*r*.78;ins('fr',()=>new THREE.IcosahedronGeometry(.06,1),M.lisa,m4(x+Math.cos(a)*q,y+.2+(1-q/r)*.1,z+Math.sin(a)*q,a,0,0,r_(.8,1.25)),cor.map(c=>c*r_(.8,1.2)));}};
let PC,GENTE,FOGOS=[],fumo;
const modelo=(nome,m,t)=>{if(poe.mudo)return;PC[nome].forEach((p,i)=>{const k='md'+nome+i;(I[k]=I[k]||{g:p.g,mat:p.m,A:[]}).A.push([m,t??1]);});};
const braseiro=(x,y,z,s=1)=>{modelo('braseiro',m4(x,y,z,R()*6,0,0,s));FOGOS.push([x,y+1.32*s,z,s]);};
const pessoa=(k,x,y,z,ry)=>{return;/* os moradores do jogo ocupam a praça */const g=GENTE[k%GENTE.length],q='gt'+(k%GENTE.length);(I[q]=I[q]||{g,mat:M.gente,A:[]}).A.push([m4(x,y,z,ry),1]);};
/* pendente: a peça desce da borda */
const pend=(x,y,z,ry,s=1)=>modelo(R()<.5?'pend1':'pend2',m4(x,y-3.35*s,z,ry,0,0,s),[r_(.6,.85),r_(.7,.88),r_(.5,.65)]);
const entulho=(x,y,z,n,raio)=>{for(let i=0;i<n;i++){const a=R()*6.3,q=Math.pow(R(),.7)*raio,k=r_(.35,1)*(1-q/raio*.4),bar=R()<.7;ins(bar?'cb':'cp',()=>{const g=bloco(bar?.3:.34,bar?.11:.24,bar?.16:.28,.03);const p=g.attributes.position;for(let j=0;j<p.count;j++){const f=Math.sin(p.getX(j)*31+p.getY(j)*47+p.getZ(j)*23)*.018;p.setXYZ(j,p.getX(j)+f,p.getY(j)+f*.7,p.getZ(j)-f);}g.computeVertexNormals();return g;},bar?M.barroP:M.calc,m4(x+Math.cos(a)*q,y+.04+(1-q/raio)*raio*.16*R(),z+Math.sin(a)*q*.7,R()*6,r_(-.5,.5),r_(-.6,.6),k),tom(.75,1.1));}};
/* ======================= VIA REBAIXADA ======================= */
const NP=15,XB=30,XA=-26,Y0=-3,PONTES=[-14,4,20];
const via=()=>{
  cx(M.terra,XA-1,XB+1,Y0-1.6,Y0-1.2,-7,7);
  for(const s of[-1,1]){/* passeio de ~4,2 m, em faixas */
    cx(M.terra,XA,XB,Y0-1.3,Y0-.13,s>0?2.3:-6.4,s>0?6.4:-2.3);
    piso(XA,XB,s>0?2.3:-6.4,s>0?6.4:-2.3,Y0,(x,z)=>{const a=Math.abs(z),f=((x-XA)%9.33+9.33)%9.33;if(a>5.6)return M.basalto;if(a<3.0)return M.esmalte;if(f<.95)return M.basalto;if(f>4.1&&f<5.2)return M.azul;return M.calc;},.03);
    for(let x=XA+.6;x<XB;x+=1.2)poe(M.basalto,bloco(1.18,.62,.52,.05),m4(x,Y0-.17,s*2.05,0,0,r_(-.006,.006)),tom(.8,1.2));
    cx(M.basalto,XA,XB,Y0-1.4,Y0-.4,s>0?1.8:-2.2,s>0?2.2:-1.8);
    /* parede dos relevos: soco de basalto, esmalte, painel, friso, coroamento */
    const z=s*6.4,B=(x)=>m4(x,0,z,s>0?PI:0);
    cx(M.barro,XA-.1,XB+.1,Y0-.3,-.12,s>0?6.45:-7.6,s>0?7.6:-6.45);
    const n=NP,L=(XB-XA)/n;
    for(let i=0;i<=n;i++){const x=XA+i*L,Q=B(x);poe(M.esmalte,bloco(.62,2.62,.42,.05),Q.clone().multiply(m4(0,Y0+1.3,.16)),tom(.8,1.05));poe(M.basalto,bloco(.8,.5,.6,.07),Q.clone().multiply(m4(0,Y0+.22,.2)),tom());poe(M.calc,bloco(.76,.2,.56,.05),Q.clone().multiply(m4(0,Y0+2.62,.2)),tom(.9,1.1));}
    for(let i=0;i<n;i++){const x=XA+(i+.5)*L,Q=B(x);poe(M.basalto,bloco(L-.8,.36,.36,.05),Q.clone().multiply(m4(0,Y0+.15,.06)),tom());poe(M.azul,bloco(L-.64,.14,.16,.03),Q.clone().multiply(m4(0,Y0+2.48,.03)),tom(.85,1.15));
      const an=['leao','leao','touro','mushussu'][i%4],lv=an==='leao'?.62:.92,kk=i===6&&s>0?[.26,.25,.24]:[lv*r_(.9,1.05),lv*.98,lv*1.04];const qb=(s>0&&i===2)||(s<0&&(i===5||i===12));modelo(qb?an+'Q':an,Q.clone().multiply(m4(0,Y0+.42,.02)),kk);for(const e of[-1,1])poe(M.esmalte,bloco(.2,1.98,.24,.04),Q.clone().multiply(m4(e*(L/2-.40),Y0+1.38,.05)),tom(.9,1.1));if(qb)entulho(x,Y0,s*5.55,26,.9);
      for(let k=0;k<5;k++)ins('fl',()=>{const g=new THREE.SphereGeometry(.07,8,5,0,PI*2,0,PI/2);g.rotateX(PI/2);return g;},M.calc,Q.clone().multiply(m4((k-2)*.58,Y0+2.48,.11)),tom());}
    for(let x=XA+.7;x<XB;x+=1.4)poe(M.calc,bloco(1.38,.26,1.05,.05),m4(x,-.0,s*6.72,0,0,r_(-.005,.005)),tom(.84,1.1));
    /* guarda-corpo do passeio alto */
    for(let x=XA+.4;x<XB;x+=.46)if((x-XA)%3.7333>.5&&(x-XA)%3.7333<3.45&&R()>.02)ins('bl',balaustre,M.lisa,m4(x,.13,s*6.72,0,0,0,new THREE.Vector3(1.05,1.05,1.05)),tom());
    for(let i=0;i<=NP;i++){const x=XA+L*i;poe(M.calc,bloco(.55,1.05,.6,.06),m4(x,.62,s*6.72),tom());poe(M.calc,bloco(.7,.14,.74,.04),m4(x,1.2,s*6.72),tom());if(i<NP)for(const h of[-1,1])poe(M.calc,bloco(L/2-.29,.15,.42,.045),m4(x+L/2+h*(L/4-.14),.94+r_(-.006,.006),s*6.72,0,0,r_(-.004,.004)),tom());}
    /* limo e junco à beira da água */
    for(let i=0;i<18;i++){const x=r_(XA,XB);if(PONTES.some(q=>Math.abs(x-q)<2))continue;const n=2+R()*3|0;for(let k=0;k<n;k++)modelo('junco',m4(x+r_(-.4,.4),Y0-.72,s*r_(1.35,1.75),R()*6,0,0,r_(.45,.8)),[.30,.30,.17]);}
  }
  /* pontes baixas: arco abatido de aduelas, tabuleiro gasto */
  for(const x of PONTES){for(let i=0;i<9;i++){const t=(i-4)/4.5,y=Y0+.34*(1-t*t);poe(M.calc,bloco(2.7,.34,.56,.035),m4(x,y-.12,t*2.55,0,t*.27,0),tom(.84,1.08));}
    for(const e of[-1,1]){for(let i=0;i<9;i++){const t=(i-4)/4.5,y=Y0+.34*(1-t*t);poe(M.basalto,bloco(.26,.5,.57,.04),m4(x+e*1.42,y-.02,t*2.55,0,t*.27,0),tom(.9,1.3));}for(const f of[-1,1]){poe(M.calc,bloco(.5,.95,.5,.06),m4(x+e*1.42,Y0+.4,f*2.75),tom());poe(M.lisaUV,torno([[.02,0],[.2,.0],[.24,.12],[.17,.22],[.12,.29],[.02,.32]],22),m4(x+e*1.42,Y0+.87,f*2.75),tom());}}}
  /* duas descidas em cada ponta, com patamar */
  const larg=12.6;for(const[x,d]of[[XA,-1],[XB,1]]){const ry=d<0?PI/2:-PI/2;/* −z local sobe para fora */
    escada(x,Y0,0,ry,larg,10,.15,.42);const p=x+d*4.2;cx(M.barro,Math.min(p,p+d*2.6),Math.max(p,p+d*2.6),Y0,-1.62,-6.3,6.3);piso(Math.min(p,p+d*2.6),Math.max(p,p+d*2.6),-6.3,6.3,-1.5,(X,Z)=>Math.abs(Z)<2.3?M.azul:M.calc,.0);roseta(p+d*1.3,0,-1.5,1.05);escada(p+d*2.6,-1.5,0,ry,larg,10,.15,.42);
    /* boca do canal: de onde a água vem e por onde some */
    cx(M.basalto,Math.min(x-d*.25,x+d*1.1),Math.max(x-d*.25,x+d*1.1),Y0-1.2,Y0+.62,-2.2,2.2,.07,tom());cx(M.calc,Math.min(x-d*.35,x+d*1.2),Math.max(x-d*.35,x+d*1.2),Y0+.6,Y0+.76,-2.32,2.32,.05,tom());poe(M.breu,new THREE.CircleGeometry(.95,24,0,PI),m4(x-d*.262,Y0-.45,0,-d*PI/2),1);aduelas([M.calc,M.barro],m4(x-d*.27,Y0-.45,0,-d*PI/2),0,0,0,.95,.26,.16,11);
    for(const s of[-1,1]){const x1=x+d*11,a=Math.min(x,x1),b=Math.max(x,x1);cx(M.barro,a,b,Y0-.2,-.1,s>0?6.3:-7.6,s>0?7.6:-6.3);for(let q=a+.7;q<b;q+=1.4)poe(M.calc,bloco(1.38,.24,1.3,.05),m4(q,.0,s*6.92),tom(.86,1.08));
      if(d>0)continue;cx(M.calc,x1-.6,x1+.6,-.1,1.3,s*6.95-.6,s*6.95+.6,.08,tom());cx(M.basalto,x1-.72,x1+.72,1.3,1.5,s*6.95-.72,s*6.95+.72,.05);braseiro(x1,1.5,s*6.95,.95);}}
};
/* ======================= NÍVEL DA RUA ======================= */
const rua=()=>{cx(M.terra,-46,52,-.5,-.14,-13,-7.5);cx(M.terra,-46,52,-.5,-.14,7.5,13);cx(M.terra,-60,-37,-.5,-.14,-13,13);cx(M.terra,41,66,-.5,-.14,-13,13);for(const s of[-1,1]){cx(M.terra,36.5,50.5,-.5,-.12,s>0?12:-40,s>0?40:-12);piso(37.2,49.6,s>0?12:-31,s>0?31:-12,0,(x,z)=>x<38||x>49?M.basalto:Math.abs(x-43.4)<.5?M.basalto:Math.abs(z)%5.2<.8?M.azul:M.calc,.03);roseta(43.4,s*20,0,1.1);}
  for(const s of[-1,1])piso(-37,41,s>0?7.3:-12,s>0?12:-7.3,0,(x,z)=>{const a=Math.abs(z),f=(((x+37)%7.8)+7.8)%7.8;if(a<8.1||a>11.2)return M.basalto;if(f<.9)return M.basalto;if(f>3.6&&f<4.7&&a>9&&a<10.4)return M.azul;return M.calc;},.025);
  for(const[a,b]of[[-46,-37],[41,49.4]])piso(a,b,-12,12,0,(x,z)=>Math.abs(z)<1.2||Math.abs(Math.abs(z)-6)<.5?M.basalto:Math.abs(Math.abs(z)-3.5)<.6?M.azul:M.calc,.02);
  for(let x=-33;x<40;x+=7.8)for(const s of[-1,1])roseta(x,s*9.7,.0,.72);roseta(-41,0,0,2.2);roseta(45.2,0,0,1.9);};
/* ======================= VIDA NAS PLATAFORMAS ======================= */
const DEGR=[],CAIXAS=[];/* degraus das plataformas e volumes que barram o passo: [x0,x1,z0,z1] */
const barra=(x,z,w,d)=>CAIXAS.push([x-w/2,x+w/2,z-d/2,z+d/2]);
/* ======================= PLATAFORMAS ======================= */
const plataforma=(x0,x1,s,h,esc)=>{const a=12.1,b=26,z0=s>0?a:-b,z1=s>0?b:-a;cx(M.barro,x0+.12,x1-.12,-.4,h-.07,z0+(s>0?.12:0),z1-(s>0?0:.12));
  piso(x0,x1,z0,z1,h,(x,z)=>{const q=Math.abs(z)-a;return q<.8||x-x0<.8||x1-x<.8?M.calc:(Math.floor((x-x0)/2.6)+Math.floor(q/2.34))%5===0?M.calc:M.barro;},.012);
  for(let x=x0+.8;x<x1;x+=1.6)if(!esc.some(e=>Math.abs(x-e)<2.4))poe(M.calc,bloco(1.58,.3,.5,.06),m4(x,h-.05,s*(a+.1)),tom(.86,1.1));
  const pi=h>1.2?.28:.36,n=Math.round(h/(h>1.2?.2:.15));DEGR.push(...esc.map(e=>({e,s,h,n,pi})));for(const e of esc){escada(e,0,s*(a-n*pi+.1),s>0?PI:0,4.2,n,h/n,pi);for(const q of[-1,1]){const w=n*pi+.1;cx(M.barro,e+q*2.35-.24,e+q*2.35+.24,-.1,h+.2,s>0?a-w+.1:-a-.1,s>0?a+.1:-a+w-.1,.05,tom());for(let k=0;k<Math.ceil(w/1.2);k++){const L=w/Math.ceil(w/1.2);poe(M.calc,bloco(.62,.18,L-.02,.05),m4(e+q*2.35,h+.28,s*(a+.1-(k+.5)*L)),tom());}}}};
/* ======================= JARDINS SUSPENSOS ======================= */
const fachada=(x0,x1,s,hp)=>{const zf=24.5,B=m4((x0+x1)/2,0,s*zf,s>0?PI:0),W=x1-x0,mx=s>0?-1:1,q=(mat,g,x,y,o,t,ry=0,rx=0,rz=0)=>poe(mat,g,B.clone().multiply(m4(x*mx,y,-o,ry,rx,rz)),t);const nv=Math.round(W/5),L=W/nv;
  /* térreo: lojas em arcos fundos */
  const H1=5.4+hp*.3,hw=H1-hp,F=[];for(let i=0;i<nv;i++)F.push({x:-W/2+(i+.5)*L,r:1.45,y:2.05});poe(M.barro,arcos(W,hw,1.5,F),B.clone().multiply(m4(0,hp,-.75)),1);
  q(M.breu,bloco(W,hw,.3,.01),0,hp+hw/2,6.2);q(M.barro,bloco(W,.3,5.5,.02),0,H1-.2,3.4);
  for(let i=0;i<=nv;i++){const x=-W/2+i*L;q(M.barro,bloco(1.1,hw,.55,.07),x,hp+hw/2,-.12,tom(.86,1.05));q(M.calc,bloco(1.3,.55,.75,.08),x,hp+.27,-.16,tom());q(M.calc,bloco(1.3,.28,.75,.06),x,H1-.62,-.16,tom());if(i<nv)q(M.barro,bloco(.5,hw,4.4,.03),x+L/2+L/2*(i%2?1:-1)*.98,hp+hw/2,3.6,.8);}
  F.forEach((f,i)=>{aduelas([M.barro,M.calc,M.barro],B.clone().multiply(m4(f.x*mx,hp,.06)),0,f.y,0,f.r,.46,.34,13);q(M.calc,bloco(3.4,.16,1.7,.04),f.x,hp+.06,.6,tom());if(i%3===1)q(M.pau,bloco(2.7,3.2,.12,.02),f.x,hp+1.6,1.4,tom());else{if(R()<.7)for(let k=0;k<4;k++){const w=B.clone().multiply(m4((f.x+r_(-1.1,1.1))*mx,hp+.1,-r_(1.6,2.8))),p=new THREE.Vector3().setFromMatrixPosition(w);vaso(p.x,p.y,p.z,k%3);}}});
  q(M.azul,bloco(W,.3,.24,.04),0,H1-.32,-.06);
  /* três alturas de jardim */
  const alt=[H1,H1+4.6,H1+8.8],rec=[0,4.6,8.4];
  for(let t=0;t<3;t++){const y=alt[t],o=rec[t],w=W-t*2.2;
    for(let x=-w/2+.8;x<w/2;x+=1.6)q(M.calc,bloco(1.58,.32,.9,.06),x,y+.08,o-.12,tom(.85,1.1));
    /* canteiro, terra e canal de rega com bicas */
    q(M.barro,bloco(w,.7,.3,.05),0,y+.5,o-.02);q(M.terra,bloco(w-.4,.3,1.2,.05),0,y+.55,o+.7);q(M.calc,bloco(w,.42,.16,.03),0,y+.4,o+1.4);q(M.calc,bloco(w,.42,.16,.03),0,y+.4,o+1.95);const ca=new THREE.PlaneGeometry(w,.42);ca.rotateX(-PI/2);q(M.agua,ca,0,y+.5,o+1.67);
    /* bica e fio de água que cai no andar de baixo */
    if(t)for(let k=0;k<2;k++){const x=(-.28+k*.55)*w+r_(-2,2);q(M.calc,bloco(.5,.26,1.1,.05),x,y+.1,o-.45);const h=t===1?4.3:3.9,g=new THREE.PlaneGeometry(.26,h,1,8);q(M.queda,g,x,y-h/2+.05,o-1.0,1);}
    if(t<2){/* galeria de colunas sob o andar seguinte */
      const o2=rec[t+1],hc=alt[t+1]-y;q(M.barro,bloco(w-1.6,hc,.6,.04),0,y+hc/2,o2+2.6);const n=Math.round(w/3.4);for(let i=0;i<=n;i++){const x=-w/2+1.2+(w-2.4)*i/n;col(hc-.9,.34,B.clone().multiply(m4(x*mx,y+.05,-(o2+.45),R()*6)),tom(.84,1.1));q(M.calc,bloco(1.15,.2,1.0,.05),x,y+hc-.88,o2+.45,tom());if(i<n&&i%2){q(M.breu,bloco(1.2,2.5,.1,.01),x+(w-2.4)/n/2,y+1.3,o2+2.28);q(M.calc,bloco(1.6,.28,.4,.04),x+(w-2.4)/n/2,y+2.68,o2+2.25,tom());}}
      q(M.pau,bloco(w-.8,.34,.5,.04),0,y+hc-.6,o2+.45);for(let x=-w/2+.7;x<w/2;x+=.8)q(M.pau,bloco(.2,.24,3.2,.02),x,y+hc-.32,o2+1.2,tom(.7,1.2));q(M.azul,bloco(w-.5,.22,.7,.04),0,y+hc-.14,o2+.4);}
    else{q(M.barro,bloco(w-3,2.6,.7,.05),0,y+1.3,o+3.4);for(let x=-w/2+2.6;x<w/2-2;x+=3.2)q(M.barro,bloco(1.2,2.6,.4,.05),x,y+1.3,o+3,tom());const a=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4(0,0,-(o+3.4))));ameias(x0+3.4,x1-3.4,a.z,a.z,y+2.6,.8);}
  }
  /* topos e fundo cheios */
  for(const e of[-1,1]){q(M.barro,bloco(1.6,alt[1]-hp+.6,5.4,.08),e*(W/2-.4),(alt[1]+hp)/2,3.0,tom(.9,1));q(M.barro,bloco(1.6,alt[2]+.8,6,.08),e*(W/2-1.5),alt[2]/2,8,tom(.9,1));}
  q(M.barro,bloco(W-1,alt[2],1,.05),0,alt[2]/2,14);
  for(let i=0;i<Math.round(W/9);i++){const p=new THREE.Vector3().setFromMatrixPosition(B.clone().multiply(m4((-W/2+4+i*9+r_(-1.5,1.5))*mx,hp-.1,.05)));modelo(R()<.5?'hera1':'hera3',m4(p.x,p.y,p.z,s>0?PI:0,0,0,r_(1.1,1.6)),[.62,.68,.48]);}
};
const FR=[[.42,.15,.08],[.52,.37,.13],[.27,.29,.12],[.36,.23,.12],[.58,.5,.34]];
const mod=(n,x,y,z,ry=0,s=1,t)=>{if((y===.9||y===1.5||y===2.4)&&/^(cestos|caixote|saco|saco2|potes|jarro)$/.test(n))barra(x,z,n==='jarro'?.45*s:.6*s,n==='jarro'?.45*s:.6*s);return modelo(n,m4(x,y,z,ry,0,0,s),t??tom(.82,1.02));};
/* tapete estendido ou pendurado: a peça escaneada, com a barra caindo */
const estaca=(x,y,z,h,r=.06)=>poe(M.pau,torno([[.01,0],[r*1.2,0],[r,.4],[r*.86,h*.6],[r*.9,h-.04],[.01,h]],8),m4(x,y,z,R()*6,0,r_(-.02,.02)),tom(.75,1.1));
const BANCA={
 fruta:(x,z,y,f)=>{mod('banca',x,y,z,f>0?0:PI,1);barra(x,z,4.9,2.9);for(let k=0;k<3;k++)mod(k%2?'cestos':'caixote',x-1.9+k*1.7,y,z+f*1.95,R()*6,r_(.8,1.1));mod('saco',x+2.75,y,z+f*.6,R()*6);},
 especiaria:(x,z,y,f)=>{mod('especiarias',x,y,z,PI/2,1);barra(x,z,4.2,2.2);poe(M.pano,pano(5,3.4,.5),m4(x,y+2.75,z,0,f*.16),[.46,.23,.16]);for(const a of[-1,1])for(const b of[-1,1])estaca(x+a*2.35,y,z+b*1.5,2.72-b*f*.26+.1);mod('lanterna',x-1.2,y+1.75,z+f*.9,0,1);mod('saco2',x+2.7,y,z-f*.8,R()*6);mod('saco2',x+2.5,y,z-f*.1,R()*6,.9);},
 cha:(x,z,y,f)=>{mod('tendaarab',x,y,z,f>0?PI:0,1);CAIXAS.push([x-3.6,x+3.6,z-f*2.2-.5,z-f*2.2+.5]);barra(x,z-f*.9,7,2.6);for(const e of[-1,1])barra(x+e*2.9,z,1.6,4.4);mod('tapetevelho',x,y+.03,z+f*.5,PI/2,1.15);for(let k=0;k<3;k++)mod(['bule','dallah','ceramica'][k],x-.7+k*.7,y+.08,z-f*.5+r_(-.2,.2),R()*6);for(const e of[-1,1])mod('potes',x+e*3.1,y,z-f*1.6,R()*6,.9);mod('lanterna',x,y+1.55,z,0,1);},
 lona:(x,z,y,f)=>{mod('tendapano',x,y,z,f>0?0:PI,1);barra(x,z-f*.8,4.6,3.4);for(let k=0;k<4;k++)mod(['saco2','cestos','jarro','saco'][k],x-2+k*1.35,y,z+f*r_(2.2,2.7),R()*6,r_(.85,1.1));},
 tapetes:(x,z,y,f)=>{for(const e of[-1,0,1])estaca(x+e*2.1,y,z-f*.9,2.7,.07);poe(M.pau,torno([[.01,0],[.05,0],[.045,4.6],[.01,4.6]],8),m4(x-2.3,y+2.56,z-f*.9,0,0,-PI/2),tom());for(let k=0;k<3;k++)modelo('tapetevelho',m4(x-1.42+k*1.42,y+1.42,z-f*(.86-k*.01),0,PI/2,0,.93),[[.9,.72,.6],[.62,.68,.8],[.95,.88,.7]][k]);mod('tapetevelho',x-1,y+.03,z+f*.7,PI/2+.06,.86);
   for(let k=0;k<7;k++){const H=r_(1.15,1.75),e=r_(.09,.13);poe(M.grao,torno([[.01,0],[e,.01],[e*1.04,H*.3],[e*.97,H*.5],[e*1.03,H*.8],[e,H-.01],[e*.55,H-.012],[e*.5,H-.05],[.01,H-.05]],14),m4(x+1.0+(k%4)*.3+r_(-.03,.03),y,z+f*(.45+(k>3?.32:0)),R()*6,r_(-.05,.05),r_(-.09,.09)),CORES[k%6].map(v=>v*2.1));for(const q of[.3,.72])poe(M.pau,torno([[e*1.0,0],[e*1.12,.012],[e*1.0,.024]],12),m4(x+1.0+(k%4)*.3,y+H*q,z+f*(.45+(k>3?.32:0))),1);}barra(x,z-f*.9,4.8,.6);barra(x-1,z+f*.7,2.6,1.5);barra(x+1.8,z+f*.6,1.1,1.8);},
 ceramica:(x,z,y,f)=>{toldo(x,z,y,4.4,3.4,2.9,[.56,.47,.33],r_(-.05,.05),f*.6);mesa(x,y,z+f*.8,0,3.4,.9);barra(x,z+f*.8,3.5,1);for(let k=0;k<6;k++)mod(k%3===1?'ceramica':'jarro',x-1.4+k*.55,y+.89,z+f*.8+r_(-.15,.15),R()*6,k%3===1?.8:r_(.42,.62));for(let k=0;k<4;k++)mod('jarro',x-1.6+k*1.05,y,z-f*r_(.7,1.2),R()*6,r_(.9,1.25));mod('potespend',x+1.9,y+1.7,z+f*1.1,R()*6,.9);}};
const vida=()=>{
  /* mercado, à esquerda, +0,9: duas filas com corredor torto no meio; ninguém repete o vizinho */
  const y=.9;
  for(const[t,x,z,f]of[['fruta',-31.3,-15.7,-1],['ceramica',-15.6,-15.3,-1],['especiaria',-8.6,-15.6,-1],['fruta',-3.2,-15.9,-1],['tapetes',9.4,-15.1,-1],['especiaria',15.4,-15.9,-1],['ceramica',29.2,-15.4,-1],
    ['lona',-29.6,-21.4,1],['tapetes',-21,-22,1],['cha',-11.2,-21.6,1],['ceramica',-3,-22,1],['lona',6,-21.2,1],['fruta',14,-22.1,1],['cha',23.6,-21.5,1],['especiaria',31.6,-21.9,1]])BANCA[t](x+r_(-.2,.2),z,y,f);
  /* panos de sombra entre as filas, em corda */
  for(const[x,w,c]of[[-25.6,4.4,1],[-6.2,5,0],[11.4,4.4,4],[27.4,4.6,2]]){poe(M.pano,pano(w,4.6,.7),m4(x,y+3.7,-18.6,r_(-.08,.08),.06,r_(-.04,.04)),CORES[c].map(v=>v*.82));for(const a of[-1,1])for(const b of[-1,1]){estaca(x+a*w/2,y,-18.6+b*2.3,3.8,.07);barra(x+a*w/2,-18.6+b*2.3,.25,.25);}}
  /* escribas e selos, à direita perto, +1,5: pergolado pesado, mesas, estante de tabuletas */
  const y2=1.5,tab=(m,s=1)=>ins('tb',()=>{const g=bloco(.2,.27,.045,.014),p=g.attributes.position,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){u[i*2]=(p.getX(i)+.1)*1.2+.1;u[i*2+1]=(p.getY(i)+.135)*1.2+.34;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;},M.cunei,m,[r_(.62,.95),r_(.55,.8),r_(.42,.62)]);
  for(let i=0;i<5;i++){const x=-31+i*6.6;for(const z of[14.4,18.8]){col(3.5,.27,m4(x,y2,z,R()),tom());poe(M.calc,bloco(.95,.16,.85,.04),m4(x,y2+3.02,z),tom());barra(x,z,.8,.8);}poe(M.pau,bloco(.3,.34,5.6,.03),m4(x,y2+3.28,16.6),tom());
    if(i<4){for(let k=0;k<7;k++)poe(M.pau,bloco(.16,.2,5.4,.02),m4(x+.8+k*.85,y2+3.62,16.6,0,0,r_(-.02,.02)),tom(.7,1.2));for(const z of[14.4,18.8])poe(M.pau,bloco(6.7,.3,.26,.03),m4(x+3.3,y2+3.4,z),tom());poe(M.pano,pano(5.6,3.6,.22),m4(x+3.3,y2+3.32,16.4),CORES[[3,1,2,4][i]].map(v=>v*.85));
      mesa(x+3.3,y2,16.8,0,2.4,.9);barra(x+3.3,16.8,2.6,1.1);for(let k=0;k<7;k++)tab(m4(x+2.4+k*.27,y2+.92,16.8+r_(-.22,.22),R()*.8,-PI/2+r_(-.08,.08)));mod('ceramica',x+4.3,y2+.89,16.9,R()*6,.6);
      /* estante de tabuletas ao fundo */
      const X=x+3.3,Z=21.4;for(const e of[-1,1])poe(M.pau,bloco(.12,2.1,.5,.02),m4(X+e*1.5,y2+1.05,Z),tom());for(const h of[.35,.92,1.49,2.05])poe(M.pau,bloco(3.1,.07,.52,.015),m4(X,y2+h,Z),tom(.8,1.2));for(const h of[.39,.96,1.53])for(let k=0;k<11;k++)if(R()<.82)tab(m4(X-1.3+k*.26,y2+h+.135,Z-.08,r_(-.2,.2),-.18));barra(X,Z,3.2,.7);
      if(i%2)mod('jarro',x+.9,y2,20.4,R()*6,1.1);else mod('potes',x+1,y2,20.6,R()*6);}}
  for(let i=0;i<7;i++){const x=-28+i*3.9;if(i%2)pend(x,y2+3.9,14.2,PI,.42);}
  /* oferendas, à direita ao fundo, +2,4: altar em degraus, tigelas, fogo, colunas de papiro */
  const y3=2.4;cx(M.basalto,13.6,20.4,y3,y3+.3,15,19.8,.08);cx(M.calc,14.5,19.5,y3+.3,y3+.6,15.8,19,.07);cx(M.calc,15.7,18.3,y3+.6,y3+1.6,16.7,18.1,.09,tom());cx(M.basalto,15.4,18.6,y3+1.6,y3+1.84,16.45,18.35,.05,tom());modelo('touro',m4(17,y3+.62,16.66,PI,0,0,new THREE.Vector3(.5,.5,.7)),1);barra(17,17.4,6.9,4.9);
  for(let k=0;k<6;k++)mod(k%2?'jarro':'ceramica',15.9+k*.44,y3+1.84,17.2+r_(-.3,.3),R()*6,k%2?.42:.7);for(const x of[11.5,22.5]){braseiro(x,y3,15.6,1.2);barra(x,15.6,1.1,1.1);}
  for(const x of[13.4,20.6])for(const z of[14.4,20.6]){col(5.55,.44,m4(x,y3+.3,z,R()),tom());cx(M.basalto,x-.75,x+.75,y3,y3+.34,z-.75,z+.75,.08,tom());for(const q of[1.9,2.25])poe(M.azul,torno([[.40,0],[.47,.03],[.47,.16],[.40,.19]],28),m4(x,y3+q,z),tom());barra(x,z,1.5,1.5);}for(const z of[14.4,20.6])cx(M.calc,12.6,21.4,y3+5.5,y3+5.95,z-.45,z+.45,.06,tom());for(const x of[13.4,20.6])cx(M.calc,x-.42,x+.42,y3+5.52,y3+5.9,14.8,20.2,.06,tom());for(let x=13;x<21.2;x+=.62)poe(M.pau,bloco(.2,.22,7.2,.02),m4(x,y3+6.05,17.5,0,0,r_(-.02,.02)),tom(.75,1.15));cx(M.azul,12.5,21.5,y3+6.14,y3+6.4,13.8,14.2,.04);cx(M.azul,12.5,21.5,y3+6.14,y3+6.4,20.8,21.2,.04);poe(M.pano,pano(8.2,6.4,.12),m4(17,y3+6.3,17.5),CORES[4].map(v=>v*.8));
  BANCA.lona(28.8,20.6,y3,-1);BANCA.ceramica(7.2,20.4,y3,-1);BANCA.fruta(28.2,14.9,y3,-1);
  /* gente do jogo, só para escala */
  const G=[[-39.6,0,4.6,1.6],[-39,0,-3.2,1.9],[-19,Y0,4,1.4],[-17.6,Y0,4.6,1.7],[-9,Y0,-4.2,-1.4],[1,Y0,4.4,1.6],[4,Y0+.33,.3,1.57],[12,Y0,-3.8,1.5],[25,Y0,3.9,-1.5],[-24,0,-9.8,1.6],[-17.5,0,9.2,-1.5],[-4,0,-10,.2],[9,0,10,1.5],[18,0,-9.6,-1.7],[31,0,9,1.7],[36,-1.5,-3,1.5],[-21.6,.9,-17.7,3.1],[-20.7,.9,-18.6,.4],[-9.4,.9,-18.2,3.2],[4,.9,-18.5,1.4],[11.6,.9,-17.4,3],[-27.7,1.5,18,PI],[-21,1.5,15.6,.1],[-14.5,1.5,18,PI],[17,2.4,14.4,.0],[24.6,2.4,17,-1.2],[44.6,0,3.2,-1.3],[45.6,0,2.4,-1.9],[43,0,-19,.3]];G.forEach(([x,Y,z,ry],i)=>pessoa(i*5+3,x,Y,z,ry));};
/* ======================= CASARIO EM VOLTA ======================= */
const QU=[];const casario=()=>{K.casas=[];const casa=(x0,x1,z0,z1,h,f)=>{const y=0;poe.mudo=!!K.LARES&&Object.values(K.LARES).some(c=>c.n===K.casas.length);K.casas.push([x0,x1,z0,z1,h,f].map(v=>+v.toFixed(3)));const pele=R()<.7?M.reboco:M.barro;poe(pele,talude(x1-x0,h,Math.abs(z1-z0),.012),m4((x0+x1)/2,h/2,(z0+z1)/2),tom(.84,1.1));cx(M.basalto,x0-.08,x1+.08,-.2,.75,z0-.08,z1+.08,.08,tom());cx(M.calc,x0-.12,x1+.12,h-.1,h+.12,z0-.12,z1+.12,.05,tom());ameias(x0+.3,x1-.3,f>0?z1-.3:z0+.3,f>0?z1-.3:z0+.3,h+.1,.55);for(const[X,e]of[[x0,-1],[x1,1]]){for(let z=z0+.9;z<z1-.5;z+=2.1)poe(pele,bloco(.8,h-.8,.3,.05),m4(X+e*.03,h/2,z,PI/2),tom(.84,1.06));cx(M.barro,X-.1,X+.1,h*.62,h*.62+.26,z0,z1,.03,tom());ameias(X-e*.3,X-e*.3,z0+.3,z1-.3,h+.1,.55);for(const q of[.3,.68]){const z=z0+(z1-z0)*q;poe(M.breu,bloco(.12,.85,.6,.01),m4(X+e*.17,h-1.8,z));for(let k=0;k<4;k++)poe(M.pau,bloco(.05,.86,.05,.008),m4(X+e*.24,h-1.8,z-.21+k*.14));poe(M.calc,bloco(.3,.14,.95,.03),m4(X+e*.16,h-2.3,z),tom());}}if(!f)return;const z=f>0?z1:z0,ry=f>0?0:PI,B=(x,Y,o)=>m4(x,Y,z+f*o,ry);
    for(let x=x0+.9;x<x1-.5;x+=2.3)poe(pele,bloco(.85,h-.8,.3,.05),B(x,h/2,.03),tom(.84,1.06));const px=(x0+x1)/2+r_(-.4,.4)+.25;poe(M.barro,bloco(2.5,3.6,.7,.08),B(px,1.8,.12),tom(.95,1.1));poe(M.breu,bloco(1.35,2.5,.1,.01),B(px,1.3,.44));aduelas([M.calc,M.barro],B(px,2.35,.36),0,0,0,.72,.32,.36,9);const s=new THREE.Shape();s.moveTo(-.7,0);s.lineTo(.7,0);s.lineTo(.7,2.35);s.absarc(0,2.35,.7,0,PI,false);poe(M.pau,new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),B(px,.05,.44),tom(.8,1.3));for(const q of[.7,1.8])poe(M.bronze,bloco(1.35,.12,.05,.01),B(px,q,.54));poe(M.calc,degrau(1.9,.2,.6,.04),B(px,.08,.6),tom());
    for(const o of[-1.9,1.9])if(R()<.75){const w=px+o,Y=h-1.7;poe(M.breu,bloco(.6,.85,.1,.01),B(w,Y,.12));for(let k=0;k<4;k++)poe(M.pau,bloco(.05,.86,.05,.008),B(w-.21+k*.14,Y,.2),1);poe(M.calc,bloco(.95,.14,.3,.03),B(w,Y-.5,.12),tom());poe(M.pau,bloco(1,.16,.26,.02),B(w,Y+.5,.12),tom());}
    for(let x=x0+.7;x<x1-.3;x+=1.15)poe(M.pau,new THREE.CylinderGeometry(.08,.09,1,8),B(x,h-.55,.3).multiply(m4(0,0,0,0,PI/2)),tom(.8,1.3));if(R()<.6)pend(px+r_(-2,2),h+.15,z+f*.14,ry,r_(.6,.9));for(let k=0;k<3;k++)vaso(px+r_(1.3,2.4)*(R()<.5?-1:1),.0,z+f*.75,k,r_(.7,1.1));};
  const curva=x=>1.8*Math.sin((x+44)*.075);let x=-48;const W=2.55;while(x>-84){poe.mudo=false;const w=r_(6,8.6),c=curva(x-w/2);casa(x-w,x,c-W-9-R()*.5,c-W+r_(-.35,.35),r_(5.6,8.8),1);const c2=curva(x-w/2-1.5);casa(x-w-2,x-2,c2+W+r_(-.3,.3),c2+W+9,r_(5.4,8.6),-1);x-=w+.05;}
  poe.mudo=false;piso(-86,-46,-5,5,.0,(X,z)=>{const c=curva(X),a=Math.abs(z-c);return a>W+.9?null:a<.42?M.basalto:M.calc;},.03);cx(M.terra,-87,-46,-.5,-.14,-6,6);
  for(const[X,h,k]of[[-56,5.1,0],[-63,5.5,3],[-71,5,1]]){poe(M.pano,pano(3.8,5.4,.6),m4(X,h,curva(X),0,.05),CORES[k].map(v=>v*.95));for(const e of[-1,1])poe(M.pau,new THREE.CylinderGeometry(.06,.06,5.2,8),m4(X+e*1.9,h+.02,curva(X),0,PI/2),1);}
  pessoa(3,-58,0,curva(-58)+.6,1.6);pessoa(7,-65,0,curva(-65)-.9,-1.4);pessoa(2,-73,0,curva(-73)+.4,1.5);pessoa(6,-66,0,curva(-66)-.2,1.5);
  /* massa da cidade em volta, para a vista alta */
  /* quarteirões de casas de pátio: quatro alas em volta de um vazio, com árvore, terraço e escada */
  const patio=(X,z,w,d,h,s)=>{QU.push([X,z,w,d]);const k=2.5,f=new THREE.Shape();f.moveTo(-w/2,-d/2);f.lineTo(w/2,-d/2);f.lineTo(w/2,d/2);f.lineTo(-w/2,d/2);const o=new THREE.Path();const a=w/2-k,b=d/2-k;o.moveTo(-a,-b);o.lineTo(-a,b);o.lineTo(a,b);o.lineTo(a,-b);f.holes.push(o);const g=new THREE.ExtrudeGeometry(f,{depth:h,bevelEnabled:false});g.rotateX(-PI/2);const pl=R()<.6?M.reboco:M.barro;poe(pl,g,m4(X,0,z),tom(.8,1.08));
    for(const e of[-1,1]){cx(pl,X-w/2,X+w/2,h,h+.75,z+e*(d/2-.16)-.16,z+e*(d/2-.16)+.16,.04,tom());cx(pl,X+e*(w/2-.16)-.16,X+e*(w/2-.16)+.16,h,h+.75,z-d/2,z+d/2,.04,tom());cx(pl,X-a,X+a,h,h+.4,z+e*b-.1,z+e*b+.1,.03,tom());}
    cx(M.basalto,X-w/2-.08,X+w/2+.08,-.2,.6,z-d/2-.08,z+d/2+.08,.05);if(R()<.5)cx(pl,X-w/2+.1,X-w/2+k,h,h+2.6,z-d/2+.1,z-d/2+k+1,.06,tom());if(R()<.45)poe(M.pano,pano(2.3,3.4,.2),m4(X+w/2-k/2-.1,h+2.1,z+r_(-1,1)),CORES[R()*6|0]);
    for(let x=X-w/2+1.4;x<X+w/2-1;x+=2.2)if(R()<.6){poe(M.breu,bloco(.5,.75,.08,.01),m4(x,h-1.6,z-s*(d/2+.0)),1);poe(M.calc,bloco(.8,.12,.24,.03),m4(x,h-2.08,z-s*(d/2)),tom());}
    if(R()<.55)modelo('tamareira',m4(X,.4,z,R()*6,0,0,r_(.85,1.2)),[.8,.82,.66]);};
  for(const s of[-1,1]){for(let X=-47;X<68;X+=11.2)for(let r=0;r<3;r++){const z=s*(46+r*13+r_(-1.2,1.2));if(Math.hypot(X-10,z)>98||X>52&&Math.abs(z)<31)continue;patio(X+r_(-.8,.8),z,r_(8.6,10.2),r_(9,11),r_(4.5,8.2),s);}
    patio(-42.5,s*19.6,9.4,13.6,6.4,s);patio(-42.5,s*33,9.4,11,7.6,s);patio(55.8,s*30,6.8,9,6,s);}
  
  /* ruas laterais do portão: terminam em porta de bairro, fechada nesta fase */
  for(const s of[-1,1]){const z=s*31.6;poe(M.barro,arcos(13.4,7.6,1.1,[{x:0,r:1.6,y:2.9}]),m4(43.4,0,z),1);aduelas([M.calc,M.barro,M.barro],m4(43.4,0,z-s*.5),0,2.9,0,1.6,.5,.3,15);for(const x of[37.6,40,46.8,49.2])cx(M.barro,x-.5,x+.5,-.1,7.2,z-.9,z+.9,.06,tom(.88,1.05));cx(M.calc,36.6,50.2,7.5,7.8,z-.85,z+.85,.06,tom());ameias(37,49.8,z,z,7.8,.85);
    for(let k=0;k<8;k++)poe(M.pau,bloco(.39,4.5,.14,.02),m4(43.4-1.4+k*.4,2.2,z+s*.1),tom(.75,1.2));for(const y of[.8,2.3,3.6])poe(M.bronze,bloco(3.2,.2,.2,.03),m4(43.4,y,z+s*.02),tom());}
  const ch=new THREE.CircleGeometry(400,48);ch.rotateX(-PI/2);
  /* o chão de terra não cobre a via rebaixada */
  const f=new THREE.Shape();f.absarc(28,0,117,0,PI*2);const o=new THREE.Path();o.moveTo(-38,-8);o.lineTo(42,-8);o.lineTo(42,8);o.lineTo(-38,8);f.holes.push(o);const g=new THREE.ShapeGeometry(f,40);g.rotateX(-PI/2);poe(M.terra,g,m4(0,-.2,0),[1.25,1.15,1.0]);};
/* ======================= PORTÃO ======================= */
const portao=(X)=>{const face=(z,y,o=0)=>m4(X-o,y,z,-PI/2);
  const torre=(z,w,h)=>{cx(M.basalto,X-.3,X+6.3,-.2,1.5,z-w/2-.3,z+w/2+.3,.14);poe(M.esmalte,talude(6,h-1.5,w,.008),m4(X+3,1.5+(h-1.5)/2,z),1);
    for(const e of[-1,1])cx(M.esmalte,X-.28,X+1.2,1.5,h-1.3,z+e*(w/2-.75)-.6,z+e*(w/2-.75)+.6,.07,.9);
    const fil=[['leao',2.6],['mushussu',5.2],['touro',7.8],['mushussu',10.4]];fil.forEach(([a,y])=>{cx(M.calc,X-.12,X+.1,y-.32,y-.16,z-w/2+1.4,z+w/2-1.4,.03,tom());cx(M.ouro,X-.09,X+.1,y+2.12,y+2.24,z-w/2+1.4,z+w/2-1.4,.03);if(y+2.2<h-1)for(const e of[-1,1]){cx(M.esmalte,X-.13,X+.1,y-.14,y+2.08,z+e*3.02-.12,z+e*3.02+.12,.03,tom());modelo(a,m4(X-.02,y,z+e*1.62,-PI/2,0,0,new THREE.Vector3(1.02,1.02,1.4)),a==='leao'?[.62,.62,.68]:tom(.88,1));}cx(M.esmalte,X-.13,X+.1,y-.14,y+2.08,z-.12,z+.12,.03,tom());});
    for(let k=0;k<Math.round((w+.6)/.42);k++)ins('dt',()=>bloco(.26,.24,.3,.03),M.calc,m4(X-.3,h-.66,z-w/2-.2+k*.42,PI/2),tom());for(const e of[-1,1])for(let k=0;k<15;k++)ins('dt',()=>0,M.calc,m4(X+.1+k*.42,h-.66,z+e*(w/2+.26)),tom());
    /* friso de rosetas, cornija e ameias */
    cx(M.azul,X-.16,X+6.1,h-1.25,h-.55,z-w/2-.1,z+w/2+.1,.05);for(let k=0;k<Math.round(w/.72);k++){const zz=z-w/2+.4+k*.72;for(let p=2;p<3;p++)ins('fp',()=>{const g=new THREE.SphereGeometry(1,7,4);g.scale(.11,.05,.03);g.translate(.13,0,0);return g;},M.calc,face(zz,h-.9,.18).multiply(m4(0,0,0,0,0,p*PI/4)),1);ins('fm',()=>new THREE.SphereGeometry(.05,7,5),M.ouro,face(zz,h-.9,.2),1);}
    cx(M.calc,X-.5,X+6.5,h-.55,h-.2,z-w/2-.45,z+w/2+.45,.08);cx(M.barro,X-.35,X+6.35,h-.2,h+.5,z-w/2-.3,z+w/2+.3,.05);ameias(X-.1,X-.1,z-w/2,z+w/2,h+.5,1.05,M.esmalte);ameias(X+6.1,X+6.1,z-w/2,z+w/2,h+.5,1.05,M.esmalte);for(const e of[-1,1])ameias(X+.6,X+5.6,z+e*w/2,z+e*w/2,h+.5,1.05,M.esmalte);};
  torre(-8.4,8.4,15.4);torre(8.4,8.4,15.4);
  /* vão central: arco de volta inteira com três anéis de aduelas */
  const r=2.55,ys=5.6,Bp=m4(X+2.2,0,0,-PI/2);poe(M.esmalte,arcos(8.6,12.2,3.4,[{x:0,r:r+.02,y:ys}]),Bp,1);for(const[a,d,mt]of[[0,.36,[M.barro,M.calc]],[.52,.24,[M.azul]],[.80,.32,[M.calc,M.barro,M.barro]]])aduelas(mt,m4(X+.5,0,0,-PI/2),0,ys,0,r+a,a===.52?.26:.5,d+.1,a?25:19);
  for(const e of[-1,1]){cx(M.basalto,X+.2,X+4,0,1.3,e*(r+.5)-.55,e*(r+.5)+.55,.08);col(ys-.1,.36,m4(X+.05,0,e*(r+1.0),R()),tom());cx(M.calc,X-.45,X+.7,ys-.15,ys+.18,e*(r+1.0)-.55,e*(r+1.0)+.55,.05,tom());
    /* porta de madeira com chapas e cravos, meio aberta */
    for(const y of[2.9])0;const D=m4(X+3.6,0,e*(r-.05),e>0?-PI/2+1.15:-PI/2-1.15);for(let k=0;k<6;k++)poe(M.madeira,bloco(.4,k<1?6:ys+.9-k*.02,.16,.02),D.clone().multiply(m4(-e*(k*.42+.2),3.3,0)),tom(.8,1.3));for(const y of[.42,2.0,3.6,5.2]){poe(M.bronze,bloco(2.5,.3,.24,.03),D.clone().multiply(m4(-e*1.25,y,0)),tom(.8,1.1));for(let k=0;k<7;k++)ins('cv',()=>new THREE.SphereGeometry(.07,8,6),M.bronze,D.clone().multiply(m4(-e*(.2+k*.36),y,.13)),1.1);for(let k=0;k<7;k++)ins('cv',()=>0,M.bronze,D.clone().multiply(m4(-e*(.2+k*.36),y,-.13)),1.1);}for(const f of[-1,1]){poe(M.bronze,new THREE.TorusGeometry(.17,.028,8,20),D.clone().multiply(m4(-e*2.15,2.72,f*.15)),1.2);poe(M.bronze,new THREE.SphereGeometry(.1,12,8),D.clone().multiply(m4(-e*2.15,2.9,f*.12)),1.1);}poe(M.madeira,new THREE.CylinderGeometry(.13,.13,6.8,10),D.clone().multiply(m4(0,3.4,0)),.8);}
  cx(M.azul,X+.3,X+4,11.45,11.95,-4.2,4.2,.05);cx(M.calc,X-.1,X+4.3,12.1,12.5,-4.3,4.3,.08);ameias(X+.3,X+.3,-4.1,4.1,12.5,1,M.esmalte);for(const z of[-2.6,0,2.6])modelo('mushussu',m4(X+.46,9.3,z,-PI/2,0,0,new THREE.Vector3(.95,.95,1.4)),1);
  piso(X-.2,X+9,-4.2,4.2,.02,(x,z)=>Math.abs(z)<.6?M.azul:M.calc,.01);
  /* soleira gasta por roda e pé */
  {const g=degrau(5.2,.2,1.1,.05);poe(M.basalto,g,m4(X+3.2,.06,0,-PI/2),1.1);for(const e of[-1,1])cx(M.basalto,X+2.6,X+3.9,0,.5,e*2.5-.32,e*2.5+.32,.06,tom());}
  /* placas de escrita: uma em cada ombreira e uma faixa na frente dos plintos */
  const placa=(w,h,m,u0,u1,v0,v1)=>{poe(M.calc,bloco(w+.22,h+.22,.12,.04),m.clone().multiply(m4(0,0,-.03)),tom(.95,1.05));const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u0+(u1-u0)*u.getX(i),v0+(v1-v0)*u.getY(i));poe(M.cunei,g,m.clone().multiply(m4(0,0,.034)),1);};
  for(const e of[-1,1]){placa(1.5,2,m4(X+1.7,2.7,e*(r-.03),e>0?PI:0),0,.75,0,1);placa(4.3,.66,m4(X-6.24,.58,e*9,-PI/2),0,2.17,.33,.66);placa(4.6,.66,m4(X-3.4,.58,e*6.47,e>0?PI:0),.4,2.7,.66,.99);}
  /* o que o tempo largou: tijolo caído, areia no canto, mato na junta */
  entulho(X-.8,0,-12.2,34,1.3);entulho(X-.6,0,4.6,9,.5);entulho(X-6.9,0,11.3,14,.7);for(const[x,z,a,b]of[[X-.7,-12.4,1.6,1.3],[X-.4,12.5,1.5,1.2],[X-6.8,-11.6,1.1,.6],[X+1.2,4.3,1.1,.5],[41.8,-11.6,1.8,.7],[6,11.8,3,.5],[24,-11.8,3.4,.6]])poe(M.terra,new THREE.SphereGeometry(1,18,6,0,PI*2,0,PI/2),m4(x,-.03,z,R()*.4,0,0,new THREE.Vector3(a,.24,b)),[1.1,1.02,.9]);
  /* muros até as fachadas, torres menores */
  for(const s of[-1,1]){const z0=s*12.6,z1=s*38;cx(M.barro,X+1,X+4.6,-.2,10.2,Math.min(z0,z1),Math.max(z0,z1),.08);for(let z=14;z<38;z+=2.4)cx(M.barro,X+.55,X+1.2,0,9.6,s*z-.55,s*z+.55,.06,tom(.88,1.04));cx(M.basalto,X+.5,X+4.8,-.2,1,Math.min(z0,z1),Math.max(z0,z1),.08);cx(M.calc,X+.7,X+4.8,10.2,10.5,Math.min(z0,z1),Math.max(z0,z1),.06);ameias(X+1.1,X+1.1,z0,z1,10.5,.95);
    /* guardião de pedra sobre plinto */
    cx(M.basalto,X-6.2,X-.35,-.1,1.1,s*9-2.5,s*9+2.5,.12,tom());cx(M.calc,X-6.35,X-.3,1.1,1.36,s*9-2.65,s*9+2.65,.06,tom());modelo(s>0?'gdir':'gesq',m4(X-3.3,1.34,s*9,s*.30),1);braseiro(X-5.4,0,s*5.3,1.15);}
};
/* ======================= ZIGURATE ======================= */
const LANCES=[],PATAMAR=[];const zigurate=(XC)=>{const T=[[42,46,11],[29,32,8.5],[18,20,7]],XB_=XC,DX=[0,3.4,5.6];let y=0;const fr=[];
  T.forEach(([dx,dz,h],i)=>{const inc=.07,XC=XB_+DX[i];poe(M.barro,talude(dx,h,dz,inc),m4(XC,y+h/2,0),1);poe(M.basalto,bloco(dx+.7,1,dz+.7,.12),m4(XC,y+.45,0),1);fr.push([XC-dx/2,y,h]);
    /* contrafortes largos: seguram o empuxo do miolo de terra */
    const n=Math.round(dz/5.2),nx=Math.round(dx/5.2),k=Math.atan(inc);for(let j=0;j<=n;j++){const z=-dz/2+1.2+(dz-2.4)*j/n;for(const e of[-1,1]){if(e<0&&Math.abs(z)<3)continue;ins('cf'+i,()=>bloco(1.7,h-.5,.8,.06),M.barro,m4(XC+e*(dx/2-inc*h/2+.06),y+h/2,z,e>0?PI/2:-PI/2,-k),tom(.86,1.08));}}
    for(let j=0;j<=nx;j++){const x=XC-dx/2+1.2+(dx-2.4)*j/nx;for(const e of[-1,1])ins('cf'+i,()=>0,M.barro,m4(x,y+h/2,e*(dz/2-inc*h/2+.06),e>0?0:PI,-k),tom(.86,1.08));}
    const tx=dx-2*inc*h,tz=dz-2*inc*h;poe(i===1?M.azul:M.calc,bloco(tx+.9,.5,tz+.9,.08),m4(XC,y+h-.1,0),i===1?.9:1);poe(M.barro,bloco(tx+.5,.7,tz+.5,.05),m4(XC,y+h+.1,0),1);y+=h;const X0=XC-tx/2,X1=XC+tx/2;PATAMAR.push({x0:X0,x1:X1,z:tz/2,y:y+.45});for(const e of[-1,1]){ameias(X0+.3,X1-.3,e*(tz/2),e*(tz/2),y+.42,.8);ameias(X1,X1,-tz/2,tz/2,y+.42,.8);ameias(X0,X0,e*tz/2,e*3.6,y+.42,.8);}
    /* os rostos da cidade olham do primeiro e do segundo patamar para quem sobe */
    if(i<2)for(const e of[-1,1])for(let q=0;q<(i?2:3);q++)modelo(['leao','touro','mushussu'][(q+i)%3],m4(XC-dx/2+inc*2.4-.42,y-h+(i?2.2:3.2),e*((i?5.6:7.2)+q*(i?4.2:5.2)),-PI/2,0,0,i?1.25:1.7),.94);});
  /* escada central em três lances, com guarda de degraus */
  const lances=[[33,.345,.355,5.8],[26,.328,.315,4.8],[20,.35,.3,3.9]];let yy=0;lances.forEach(([n,e,p,w],i)=>{const fim=fr[i][0]+.56*(i===0?1:.85)+(i===2?0:.35),x0=fim-n*p;LANCES.push({x0,n,p,e,w,y:yy+(i?.4:0)});escada(x0,yy+(i?.4:0),0,-PI/2,w,n,e,p,M.calc,.08);
    for(let k=0;k<n;k++)cx(M.barro,x0+k*p+.1,fim+.6,yy-.1,yy+(k+1)*e-.06+(i?.35:0),-w/2+.05,w/2-.05,.01,.8);
    for(const s of[-1,1])for(let k=0;k<n;k+=3)cx(M.barro,x0+k*p,x0+(k+3)*p+.02,yy-.1,yy+(k+3)*e+.62,s*(w/2+.45)-.45,s*(w/2+.45)+.45,.06,tom(.88,1.06));yy+=T[i][2];
    for(const s of[-1,1])braseiro(x0-.4,(i?yy-T[i][2]+.45:0),s*(w/2+(i?3.6:1.5)),1.1);});
  /* duas torres de água atrás, desiguais: a cisterna alta e a que ficou por acabar */
  for(const[e,H,w]of[[1,33,6.4],[-1,20.5,7.6]]){const X=XB_+15,Z=e*17;poe(M.barro,talude(w,H,w,.035),m4(X,H/2,Z),.95);poe(M.basalto,bloco(w+.6,1.2,w+.6,.12),m4(X,.5,Z),1);for(let y=5;y<H-2;y+=5.4)poe(M.calc,bloco(w-.07*y+.24,.3,w-.07*y+.24,.05),m4(X,y,Z),tom());if(e>0){poe(M.azul,bloco(w-1.7,.5,w-1.7,.08),m4(X,H+.1,Z),1);poe(M.basalto,torno([[1.9,0],[2.1,.5],[2.1,1.5],[1.8,1.5],[1.7,.6],[.1,.5]],24),m4(X,H+.3,Z),1);}else for(let k=0;k<4;k++)cx(M.barro,X-3+k*1.5,X-1.6+k*1.5,H-.1,H+.4+k*.55,Z-3,Z-3+1.2+k*.7,.06,tom());}
  /* santuário com fogo aberto */
  XC=XB_+7;const S=y+.42;poe(M.basalto,bloco(9.4,.6,8.4,.1),m4(XC,S+.1,0,-PI/2),1);poe(M.esmalte,arcos(8.6,5,.8,[{x:0,r:1.25,y:2.2}]),m4(XC-3.4,S+.3,0,-PI/2),1);aduelas([M.calc,M.barro],m4(XC-3.8,S+.3,0,-PI/2),0,2.2,0,1.25,.42,.3,13);for(const e of[-1,1])cx(M.esmalte,XC-3.4,XC+3.4,S+.3,S+5.3,e*3.9-.4,e*3.9+.4,.05);cx(M.esmalte,XC+2.8,XC+3.6,S+.3,S+5.3,-4.3,4.3,.05);cx(M.calc,XC-4.1,XC+4,S+5.1,S+5.5,-4.7,4.7,.08);
  for(const e of[-1,1]){for(const a of[1.95,3.5])col(4.6,.33,m4(XC-4.5,S+.35,e*a,R()),tom());}cx(M.madeira,XC-5,XC-3.6,S+4.9,S+5.15,-4.4,4.4,.04);ameias(XC-4,XC-4,-4.4,4.4,S+5.5,.75,M.esmalte);for(const e of[-1,1])ameias(XC-3.6,XC+3.6,e*4.4,e*4.4,S+5.5,.75,M.esmalte);
  poe(M.bronze,torno([[.02,0],[.5,.0],[.3,.3],[.35,.7],[1.1,1.1],[1.15,1.22],[.95,1.15],[.1,1.0]],20),m4(XC,S+5.5,0,0,0,0,1.5),1);FOGOS.push([XC,S+7.2,0,4.4]);fumo=[XC,S+8,0];FOGOS.push([XC-2.6,S+1.6,0,1.2]);};
/* ======================= LUZ, CÉU, FOGO, NÉVOA ======================= */
const SOL=new THREE.Vector3(-.74,.40,-.54).normalize();
const fogoTx=(cor)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const a=g.createRadialGradient(64,64,0,64,64,64);cor.forEach(([t,k])=>a.addColorStop(t,k));g.fillStyle=a;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
const uT={value:0},uDia={value:1},uFd={value:0},uOlho={value:new THREE.Vector3()};
const fogos=()=>{const a=fogoTx([[0,'rgba(255,220,150,1)'],[.25,'rgba(255,150,50,.75)'],[.6,'rgba(200,60,10,.22)'],[1,'rgba(0,0,0,0)']]),halo=new THREE.SpriteMaterial({map:a,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.16});
  /* chama: língua recortada por ruído que sobe, sempre de frente para quem olha */
  const g=new THREE.PlaneGeometry(1,1);g.translate(0,.5,0);const mm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:uT,r:uR},vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);f=fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.3);float s=length(instanceMatrix[0].xyz);c.xy+=vec2(position.x*.95,position.y*1.05)*s;gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;varying float f;uniform float t;uniform sampler2D r;void main(){vec2 p=u;float T=t*.55+f*9.;float n=texture2D(r,vec2(p.x*.33+f,p.y*.22-T*.55)).r,m=texture2D(r,vec2(p.x*.75-f,p.y*.5-T*.95)).g;float y=p.y;p.x+=(n-.5)*.9*y+(m-.5)*.25*y;float w=mix(.34,.02,pow(y,.6))*(.7+.6*m);float d=1.-smoothstep(w*.35,w,abs(p.x-.5));float a=d*smoothstep(0.,.07,y)*(1.-smoothstep(.45,1.,y+(m-.5)*.75));a=smoothstep(.08,.75,a);vec3 c=mix(vec3(.55,.07,.006),vec3(.72,.30,.06),smoothstep(.15,.95,a*(1.2-y)));c=mix(c,vec3(.06,.05,.16),smoothstep(.16,0.,y)*.6);gl_FragColor=vec4(c*a*.85,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const im=new THREE.InstancedMesh(g,mm,FOGOS.length);im.frustumCulled=false;FOGOS.forEach(([x,y,z,s],i)=>{im.setMatrixAt(i,m4(x,y-.12*s,z,0,0,0,s));if(i<NFOGO&&s<2)uF.value[i].set(x,y,z,s);const h=new THREE.Sprite(halo);h.position.set(x,y+.3*s,z);h.scale.setScalar(2.4*s);cena.add(h);});cena.add(im);
  const fm=fogoTx([[0,'rgba(120,108,98,.55)'],[.5,'rgba(100,92,86,.25)'],[1,'rgba(90,84,80,0)']]);for(let i=0;i<14;i++){const t=i/14,q=new THREE.Sprite(new THREE.SpriteMaterial({map:fm,transparent:true,depthWrite:false,opacity:.6*(1-t)}));q.position.set(fumo[0]+t*t*16,fumo[1]+t*24,fumo[2]+t*8);q.scale.setScalar(2+t*12);q.material.rotation=R()*6;cena.add(q);}
};
const LUZ=[],NEVOA=[];
/* água: reflexo real do lugar (cubo tirado uma vez no meio do canal, corrigido para a caixa da via), fundo turvo, onda miúda */
let agua;const fazAgua=()=>{const rt=new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),cc=new THREE.CubeCamera(.3,300,rt),c=new THREE.Vector3((XA+XB)/2,Y0+.3,0);cc.position.copy(raiz.localToWorld(c.clone()));cc.updateMatrixWorld(true);cc.update(ren,scene);
  const m=new THREE.ShaderMaterial({transparent:true,fog:false,uniforms:{t:uT,r:uR,dia:uDia,fd:uFd,fc:{value:scene.fog.color},o_:uOlho,g_:{value:new THREE.Matrix3().setFromMatrix4(raiz.matrixWorld)},e:{value:rt.texture},c:{value:c},a:{value:new THREE.Vector3(XA,Y0-1,-6.2)},b:{value:new THREE.Vector3(XB+6,26,6.2)},s:{value:SOL},p_:{value:new THREE.Vector3((XA+XB)/2,Y0-.42,0)}},vertexShader:'varying vec3 w;uniform vec3 p_;void main(){w=position+p_;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 w;uniform float t;uniform sampler2D r;uniform samplerCube e;uniform vec3 c,a,b,s,o_;uniform float dia,fd;uniform vec3 fc;uniform mat3 g_;
   float h(vec2 p){return texture2D(r,p*.23+vec2(t*.010,0.)).r+.55*texture2D(r,p*.61-vec2(t*.018,t*.006)).g+.25*texture2D(r,p*1.7+vec2(0.,t*.03)).b;}
   void main(){vec3 V=normalize(w-o_);float D=length(w-o_),k=.034/(1.+D*.04),o=.03;vec2 p=w.xz;float q=h(p);vec3 n=normalize(vec3((q-h(p+vec2(o,0.)))*k/o,1.,(q-h(p+vec2(0.,o)))*k/o));
    vec3 R=reflect(V,n);R.y=abs(R.y)+.01;vec3 A=(b-w)/R,B=(a-w)/R,M=max(A,B);float d=min(min(M.x,M.y),M.z);vec3 L=w+R*d-c;vec3 rf=textureCube(e,g_*L,1.).rgb*.42;
    float f=.05+.95*pow(1.-max(dot(-V,n),0.),5.);float bd=smoothstep(1.35,1.8,abs(w.z)),li=texture2D(r,p*.4+3.).r;vec3 fu=mix(vec3(.006,.012,.011),vec3(.020,.028,.016),bd*.8+li*.25);
    vec3 col=mix(fu,rf,clamp(f*1.15,0.,.92));col=mix(col,vec3(.016,.021,.011)*(.6+li),smoothstep(.62,.86,li*.7+bd*.55)*.6);
    gl_FragColor=vec4(mix(fc,col*dia,exp(-fd*fd*D*D)),.97);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
  const g=new THREE.PlaneGeometry(XB-XA+1,3.7);g.rotateX(-PI/2);agua=new THREE.Mesh(g,m);agua.position.set((XA+XB)/2,Y0-.42,0);cena.add(agua);};
/* partes sem textura viram uma malha só, com a cor no vértice */
const funde=q=>{const S=q.filter(p=>!p.m.map),C=q.filter(p=>p.m.map);if(!S.length)return q;let n=0,k=0;for(const p of S){n+=p.g.attributes.position.count;k+=p.g.index.count;}const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),K=new Float32Array(n*3),X=new Uint32Array(k);let o=0,x=0;for(const p of S){const a=p.g.attributes,m=a.position.count;P.set(a.position.array,o*3);N.set(a.normal.array,o*3);U.set(a.uv.array,o*2);const co=p.m.color,lu=co.r*.3+co.g*.55+co.b*.15,sa=.42,cl=v=>.22+v*2.4,ce=[Math.min(1.7,cl(lu+(co.r-lu)*sa)*1.12),Math.min(1.35,cl(lu+(co.g-lu)*sa)*.86),Math.min(1.0,cl(lu+(co.b-lu)*sa)*.58)];for(let i=0;i<m;i++)K.set(ce,(o+i)*3);for(const v of p.g.index.array)X[x++]=v+o;o+=m;}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(K,3));g.setIndex(new THREE.BufferAttribute(X,1));return[...C,{g,m:Object.assign(M.grao,{side:THREE.DoubleSide}),nome:'cor'}];};
/* ======================= MONTA ======================= */
const LARG=1600,ALT=900;let ren,cam;
const monta=async()=>{ren=renderer;cam=camera;
  await fazMateriais();M.gente=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});
  const A=await Promise.all(['guardioes','plantas'].map(n=>abre(ATIVO[n])));PC=Object.assign({},...A);{const U=await abre(ATIVO.gente_da_terra);for(const[n,h,ry]of[['banca',2.7,PI/2],['especiarias',1.05,0],['tendaarab',2.35,0],['tendapano',2.5,0],['tapetevelho',.115,0],['cestos',.5,0],['caixote',.45,0],['saco',.42,0],['saco2',.72,0],['potes',.95,0],['potespend',.85,0],['lanterna',.55,0],['bule',.28,0],['dallah',.3,0],['jarro',.85,0],['ceramica',.24,0]]){const q=norma(U[n],h,false,ry?new THREE.Matrix4().makeRotationY(ry):null);PC[n]=funde(q);for(const p of PC[n]){p.m.roughness=.92;p.m.metalness=0;if(p.m.map)p.m.color.multiplyScalar(n==='tapetevelho'?.55:.74);veste(p.m,0,.35);}}}
  /* LAJES DE ROSTO: em Ukhumar quem morre é talhado de olhos fechados. No lugar de bicho e guardião alado. */
  const G=(x,y,cx_,cy,sx,sy)=>Math.exp(-(((x-cx_)/sx)**2+((y-cy)/sy)**2)),sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v);};
  /* altura da pedra em (x -1..1, y 0..1); tipo 0 pronto, 1 vendado, 2 começado */
  const face=(x,y,t,q,v)=>{const X=x/.80,Y=(y-.50)/.43,d=Math.sqrt(X*X*(1+.35*Math.max(0,-Y))+Y*Y),ov=sm(1,.55,d);let h=.62*Math.sqrt(Math.max(0,1-Math.min(1,d*d)))*sm(1.02,.9,d);
    const nar=G(x,y,0,.47,.10,.12)*.17+G(x,y,0,.41,.15,.045)*.13,sob=(G(x,y,-.34,.615,.25,.035)+G(x,y,.34,.615,.25,.035))*.085,orb=(G(x,y,-.33,.555,.19,.045)+G(x,y,.33,.555,.19,.045))*-.11,pal=(G(x,y,-.33,.548,.15,.030)+G(x,y,.33,.548,.15,.030))*.085,
      cor=-.035*(Math.exp(-(((y-.532+.02*Math.cos((Math.abs(x)-.33)*7))/.008)**2))*sm(.17,.12,Math.abs(Math.abs(x)-.33))),lab=G(x,y,0,.325,.21,.018)*.075+G(x,y,0,.285,.17,.022)*.085-.05*Math.exp(-(((y-.306-.012*x*x*8)/.007)**2))*sm(.24,.18,Math.abs(x)),que=G(x,y,0,.17,.20,.06)*.07,mac=(G(x,y,-.44,.43,.16,.09)+G(x,y,.44,.43,.16,.09))*.05;
    if(t===2){const c=sm(.42,.54,y+x*.16+.05*Math.sin(x*9+v));h=h*(.35+.65*c)+(nar+sob+orb)*c+(1-c)*(.05*Math.sin(x*23+y*31)*Math.sin(y*47+v)+.02*Math.sin(x*61));}
    else{h+=nar+sob+orb+pal+cor+lab+que+mac;if(t===1){const b=sm(.075,.055,Math.abs(y-.565-.02*Math.sin(x*3+v)));h=h*(1-b)+b*(.62*Math.sqrt(Math.max(0,1-Math.min(1,d*d)))*sm(1.02,.9,d)+.13+.022*Math.sin((y+x*.05)*120));}}
    /* moldura gasta da laje */
    const m=Math.max(sm(.90,.97,Math.abs(x)),sm(.955,.985,y),sm(.045,.015,y));h=Math.max(h*sm(1,.93,Math.abs(x)),.16*m);
    if(q){const k=sm(.0,.10,y-.46-.16*Math.sin(x*5+v)-.07*Math.sin(x*17));h=h*(1-k)-.10*k+.05*k*Math.sin(x*19+y*13);}return h;};
  const laje=(lst,nx,ny,q)=>{const P=[],U=[],C=[],I=[];let o=0;for(const[cx_,w,H,dp,t,v]of lst){const A=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)A.push(face(i/nx*2-1,j/ny,t,q&&v%2===1,v));
      for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=j*(nx+1)+i,b=i===0||j===0||i===nx||j===ny,z=b?-.12:A[k]*dp;let vz=0,n=0;for(const[a,c]of[[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0],[0,2]]){const ii=i+a,jj=j+c;if(ii<0||jj<0||ii>nx||jj>ny)continue;vz+=A[jj*(nx+1)+ii];n++;}
        const oc=Math.min(1.12,Math.max(.34,1+(A[k]-vz/n)*9*(nx/24)))*(.82+.18*Math.min(1,A[k]*2.2+.3));P.push(cx_+(i/nx-.5)*w,j/ny*H,z);U.push((cx_+(i/nx)*w)/2.2,j/ny*H/2.2);C.push(oc,oc*.985,oc*.95);}
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=o+j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;I.push(a,b,d,a,d,c);}o+=(nx+1)*(ny+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g;};
  for(const[n,T]of[['leao',[0,0,1]],['touro',[2,0,0]],['mushussu',[1,2,0]]]){const lst=T.map((t,i)=>[(i-1)*1.0,.94,[1.78,1.92,1.70][(i+n.length)%3],.40,t,i+n.length]);for(const[suf,a,b,q]of[['',26,44,0],['2',12,20,0],['Q',22,36,1]])PC[n+suf]=[{g:laje(lst,a,b,q),m:M.calc,nome:n+suf}];}
  /* guardiões do portão: dois blocos de seis metros com o rosto ainda dentro da pedra */
  for(const[n,t,v]of[['gdir',1,3],['gesq',2,8]]){const g=laje([[0,3.9,5.7,1.55,t,v]],54,78,0);g.rotateY(-PI/2);const b=bloco(1.1,5.5,3.8,.12);b.translate(.42,2.75,0);if(!b.index){const k=b.attributes.position.count,ix=new Uint32Array(k);for(let i=0;i<k;i++)ix[i]=i;b.setIndex(new THREE.BufferAttribute(ix,1));}if(!b.attributes.color)b.setAttribute('color',new THREE.BufferAttribute(new Float32Array(b.attributes.position.count*3).fill(1),3));PC[n]=[{g,m:M.calc,nome:n},{g:b,m:M.basalto,nome:n+'b'}];}
  PC.braseiro=norma(PC.braseiro,1.35);PC.braseiro.forEach(p=>{p.m.metalness=.6;p.m.roughness=.6;});
  const pe=(n,h)=>{PC[n]=norma(PC[n],h);for(const p of PC[n]){p.m.roughness=.95;p.m.alphaTest=p.m.alphaTest?.4:0;}};pe('pend1',3.6);pe('pend2',3.8);pe('hera1',2.6);pe('hera3',3.3);pe('tamareira',7);pe('junco',1.55);for(const n of['pend1','pend2'])PC[n]=PC[n].filter(p=>/Hanging/.test(p.nome));
  PC.pend12=PC.pend1.map(p=>ralo(p,.34,1.6));PC.pend22=PC.pend2.map(p=>ralo(p,.34,1.6));PC.tamareira2=PC.tamareira.map(p=>ralo(p,.4,1.35));
  via();await folga();rua();plataforma(-35,36,-1,.9,[-22,2,24]);plataforma(-35,.6,1,1.5,[-18]);plataforma(1.4,36,1,2.4,[17]);await folga();fachada(-36,-.4,-1,.9);fachada(.4,37,-1,.9);await folga();fachada(-36,.4,1,1.5);fachada(1.4,37,1,2.4);await folga();portao(49.4);await folga();zigurate(87.4);await folga();vida();await folga();casario();if(V8.ukhCasas&&K.LARES)V8.ukhCasas(K.LARES,{M,PI,R,r_,m4,poe,ins,bloco,torno,tom,modelo,mod,pano,vaso,monte,mesa,aduelas,entulho,laje:lajeChao,ameias,pend,FOGOS,CORES,talude});
  await junta(cena);const LD={leao:['leao2',9,90,2],touro:['touro2',9,90,2],mushussu:['mushussu2',9,90,2],pend1:['pend12',11,60,3],pend2:['pend22',11,60,3],tamareira:['tamareira2',14,120,6],junco:[null,18,18,1.5],banca:[null,55,55,3],especiarias:[null,45,45,3],tendaarab:[null,70,70,5],tendapano:[null,70,70,5],tapetevelho:[null,45,45,2],cestos:[null,30,30,1],caixote:[null,30,30,1],saco:[null,30,30,1],saco2:[null,30,30,1],potes:[null,35,35,1],potespend:[null,30,30,1],lanterna:[null,25,25,1],bule:[null,16,16,1],dallah:[null,16,16,1],jarro:[null,32,32,1],ceramica:[null,18,18,1],hera1:[null,60,60,4],hera3:[null,60,60,4]};
  const feito=new Set(),N3={leao:.05,touro:.05,mushussu:.05,pend1:0,pend2:0,tamareira:0,braseiro:.07,leaoQ:.05,touroQ:.05,mushussuQ:.05,gdir:.03,gesq:.03};
  const raioDe=g=>{g.computeBoundingSphere();return g.boundingSphere.radius+g.boundingSphere.center.length()*.5;};
  for(const k in I){const q=I[k],m=k.match(/^md(.+?)(\d)$/),n=m&&(LD[m[1]]||N3[m[1]]!==undefined)?m[1]:null;
    if(n){if(feito.has(n))continue;feito.add(n);const[f,d1,d2]=LD[n]||[null,16,90],p=PC[n],c=N3[n],ra=Math.max(...p.map(x=>raioDe(x.g)));
      const NV=[{p,ate:f||c!==undefined?d1:d2}];if(f)NV.push({p:PC[f],ate:c!==undefined?(n==='tamareira'?34:n[0]==='p'?26:22):d2});if(c!==undefined)NV.push({p:c?(PC[f]||p).map(x=>grosso(x,c)):p.map(x=>ralo(x,n==='tamareira'?.3:.18,n==='tamareira'?1.5:2.1)),ate:n[0]==='g'?200:n==='tamareira'?130:d2});comNiveis(cena,NV,q.A,ra);continue;}
    const so=!/^(lj|rp|rm|ra|rc|fl|fp|fm|cv|dt|tb|fr)/.test(k),nt=(q.g.index||q.g.attributes.position).count/3,P0={g:q.g,m:q.mat,nome:k};
    if(nt*q.A.length>2500){const ra=raioDe(q.g),bl=nt===44,gt=/^gt/.test(k);const L1=/^col/.test(k)?{g:repete(colunaL(...COLS[+k[3]]),2),m:q.mat,nome:k+'~'}:bl?caixa(P0):/^rp/.test(k)?{g:petala(3,false),m:q.mat,nome:k+'~'}:grosso(P0,gt?.045:/^(bl|v\d|cb)/.test(k)?.16:/^ra/.test(k)?.12:.09);
      comNiveis(cena,[{p:[P0],ate:gt?17:/^col/.test(k)?15:k.startsWith('lj')?13:k.startsWith('bl')?14:12},...(gt?[{p:[grosso(P0,.028)],ate:34}]:[]),{p:[L1],ate:/^(dt|cb|fr|fl|fp|fm|cv)/.test(k)?55:gt?75:200}],q.A,ra,so);}
    else copias(cena,q.g,q.mat,q.A,so).name='i '+k;}
    fogos();
  cena.updateMatrixWorld(true);atualizaLod(cam,true);fazAgua();};

  await monta();
  return{uT,uDia,uFd,uOlho,LODS,atualizaLod,M,PC,comNiveis,ralo,dados:{DEGR,CAIXAS,LANCES,PATAMAR,QU},FOGOS};};
  /* ================= MONTAR AO CHEGAR PERTO ================= */
  let O=null,fase=0;K.obra=raiz;
  /* quem chega de passagem ou continua um save aqui perto espera a cidade pronta (89k-titulo) */
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-V8.sudeste.F.x,z-V8.sudeste.F.z)<420,monta:()=>K.monta(),pronta:()=>!!V8.ukhObraPronta||!!K.erro});
  K.monta=async()=>{if(fase)return K.pronta;fase=1;K.pronta=(async()=>{const t0=performance.now(),_=0;ATIVO=await __pacote('ukhumar');
      const q=await obra();ATIVO=null;
      raiz.traverse(o=>{o.userData.keep=true;if(o.material)o.material.userData.v8a=true;});
      K.aqueceMs=await V8.aquece(raiz);
      raiz.visible=true;O=K.kit=q;/* os arredores (88p2) usam os mesmos materiais e plantas */K.dados=q.dados;K.fogos=q.FOGOS.map(f=>f.map(v=>+v.toFixed(2)));K.ms=performance.now()-t0;V8.ukhObraPronta=1;})().catch(e=>{console.error('Ukhumar',e);K.erro=String(e&&e.stack||e);});return K.pronta;};
  /* ================= PRESENTE ANTES DE PREÇO ================= */
  const {LUG}=K,em=(n,r,f,o)=>{const[x,z]=mundo(LUG[n][0],LUG[n][1]);f(x,z,r,o);};
  em('presentes',2.4,(x,z,r)=>{const sis={trocarMoeda:(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.'};/* 89h carrega depois: pega na hora */
   addInteract('vila',x,z,r,'Oferecer um gesto',()=>{K.gesto=gameDay||1;showDialogue('A banca dos presentes','Você abre as duas mãos, como no Primeiro Rosto. O homem atrás da banca faz o mesmo e só então olha o que você traz. «Agora podemos falar de preço.»');},{cond:()=>K.gesto!==(gameDay||1)});
   addInteract('vila',x,z,r,'Comprar um presente de Ukhumar',()=>flashPrompt(sis.trocarMoeda('presente',1,true)),{cond:()=>K.gesto===(gameDay||1)});
   addInteract('vila',x,z,r,'Trocar os presentes',()=>flashPrompt(sis.trocarMoeda('presente',player.moedas.presente||0,false)),{cond:()=>K.gesto===(gameDay||1)&&(player.moedas.presente||0)>0});});
  em('oficina',2.4,(x,z,r)=>addInteract('vila',x,z,r,'Ver os rostos por fazer',()=>showDialogue('A oficina','Lajes encostadas nas estantes dos escribas, cada uma com um rosto começado. Alguns têm nome riscado no pé; um não tem nome nenhum e está mais adiantado que todos. No chão, um balde de água coberto com pano.')));
  em('agua',2,(x,z,r)=>addInteract('vila',x,z,r,'Olhar na água',()=>{if(K.rostoDado)return showDialogue('O canal','Você se inclina e para. O seu rosto não está mais aqui. Os de Ukhumar desviam os olhos de você, com respeito, e você entende: olhar seria tirar dele o que você deu.');
     showDialogue('O canal','Água escura e parada. Seu rosto aparece, cansado, e atrás dele, por um instante, outros rostos, de pedra, que não estão em volta.');}));
  /* ================= SONS: gravações (Freesound CC0) em laço ================= */
  const LACOS={ventodeserto:{},areia:{},bazar:{},fonte:{},rola:{}};
  const laco=(n,alvo)=>{const L=LACOS[n];if(!L.g){if(alvo<=.001||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started||!realAudio.buffers[n+'1'])return;const ac=audioCtx,s=ac.createBufferSource();s.buffer=V8.semEmenda(realAudio.buffers[n+'1']);s.loop=true;
      L.g=ac.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(typeof ambMaster!=='undefined'&&ambMaster?ambMaster:ac.destination);s.start(0,Math.random()*s.buffer.duration*.8);L.s=s;}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);};
  const sons=(on,p)=>{const[x,z]=local(p.x,p.z),fx=Math.max(-46-x,x-55,0),fz=Math.max(Math.abs(z)-24,0),f=hyp(fx,fz),r=hyp(x-28,z),dia=1-ss(.3,.75,dayCycle.darkness||0),vt=Math.min(1.4,.5+(weather.cur.wind||.4));
    laco('ventodeserto',on?.30*vt*(f<1?.45:1)*ss(370,190,r):0);laco('areia',on?.22*vt*ss(4,40,f)*ss(310,230,r):0);
    laco('bazar',on?.42*dia*ss(34,4,hyp(Math.max(-34-x,x-34,0),z+18)):0);laco('fonte',on?.3*ss(20,3,hyp(Math.max(-26-x,x-30,0),z)):0);laco('rola',on?.16*dia*ss(30,0,f):0);};
  /* do mais perto ao mais longe: o que está na frente poupa o que está atrás */
  let JT=null;const pv=new THREE.Vector3();
  const ordena=()=>{if(!JT){JT=[];raiz.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial||o.material.transparent)return;if(/^lod/.test(o.name))return;o.geometry.computeBoundingBox();const b=o.isInstancedMesh?(o.computeBoundingBox(),o.boundingBox):o.geometry.boundingBox;JT.push([o,b]);});for(const l of O.LODS)l.N.forEach((n,i)=>{const d=i?l.N[i-1].ate:0;for(const m of n.V)m.renderOrder=-500+Math.min(300,d+6);});}
    const e=O.uOlho.value;for(const[o,b]of JT)o.renderOrder=-500+Math.min(300,b.clampPoint(e,pv).distanceTo(e));};
  /* ================= TEMPO ================= */
  let tt=0,vento=8;const up=new THREE.Vector3(1e9,0,0),uq=new THREE.Quaternion();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-K.F.x,p.z-K.F.z),on=player.zone==='vila'&&d<1500;
    if(on&&d<900&&!fase)K.monta();
    raiz.visible=on&&!!O;try{sons(on&&d<420,p);}catch(e){}if(!on)return;tt+=dt;
    if(O){O.uT.value=tt;O.uFd.value=scene.fog.density;O.uDia.value=Math.max(.05,1-(dayCycle.darkness||0));camera.updateMatrixWorld();raiz.worldToLocal(O.uOlho.value.setFromMatrixPosition(camera.matrixWorld));
      if(up.distanceTo(camera.position)>.6||uq.angleTo(camera.quaternion)>.05){up.copy(camera.position);uq.copy(camera.quaternion);O.atualizaLod(camera);ordena();}}
    vento-=dt;if(vento<=0){vento=12+Math.random()*16;if(d<360){const a=Math.PI+(Math.random()-.5)*1.2;V8.som('rajadadeserto',p.x+Math.cos(a)*25,p.z+Math.sin(a)*25,{v:.5,ref:20,max:80});}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),ukhumar:{gesto:K.gesto||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);K.gesto=+(dd&&dd.ukhumar&&dd.ukhumar.gesto)||0;};
}
