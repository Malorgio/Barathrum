const B=Uint8Array.from(atob(BIN),c=>c.charCodeAt(0)).buffer,n0=new DataView(B).getUint32(0,true),M={};for(const m of JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,n0))))M[m.n]=m;
const f32=(o,n)=>new Float32Array(B,4+n0+o,n),u32=(o,n)=>new Uint32Array(B,4+n0+o,n);
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(innerWidth,innerHeight);document.body.appendChild(R.domElement);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene();sc.background=new THREE.Color(.060,.057,.052);const cam=new THREE.PerspectiveCamera(20,innerWidth/innerHeight,.1,60);
sc.add(new THREE.HemisphereLight(0xc9d2dc,0x4a3f34,1.5));const L=new THREE.DirectionalLight(0xffeed6,3);L.position.set(-3,5,6);L.castShadow=true;L.shadow.mapSize.set(4096,4096);Object.assign(L.shadow.camera,{left:-4,right:4,top:2.5,bottom:-2.5,near:1,far:16});L.shadow.bias=-.0004;L.shadow.normalBias=.012;L.shadow.radius=5;sc.add(L);const L2=new THREE.DirectionalLight(0xa9c0dc,1.3);L2.position.set(5,3,-3);sc.add(L2);
{const p=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({color:0x2b2824,roughness:1}));p.rotation.x=-Math.PI/2;p.receiveShadow=true;sc.add(p);}
let falta=0;const tx={},tex=(n,cor)=>tx[n]||(tx[n]=(()=>{const t=new THREE.Texture(),i=new Image();falta++;i.onload=()=>{t.image=i;t.needsUpdate=true;falta--;};i.src=TX[n];if(cor)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;})());
/* tecido: só a trama da foto, em três planos, tingida; barra enlameada e desbotado */
const MED={linho:.42,canhamo:.36,feltro:.19,espinha:.19,couro:.042};
function pano(o){const m=new THREE.MeshPhysicalMaterial({color:new THREE.Color(...o.cor),roughness:o.ro??.93,side:THREE.DoubleSide,sheen:o.t==='couro'?0:.35,sheenRoughness:.7,sheenColor:new THREE.Color(...o.cor)});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tc:{value:tex('t-'+o.t+'-c',1)},tn:{value:tex('t-'+o.t+'-n')},tr:{value:tex(o.risco||'t-linho-c',1)}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 oP,oN;varying vec2 oU;').replace('#include <begin_vertex>','#include <begin_vertex>\noP=position;oN=normal;oU=uv;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 oP,oN;varying vec2 oU;uniform sampler2D tc,tn,tr;
      float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 tw(){vec3 w=pow(abs(oN),vec3(4.));return w/(w.x+w.y+w.z);}`)
    .replace('#include <color_fragment>',`{vec3 w=tw(),p=oP*${(o.e||3.2).toFixed(2)};vec3 a=texture2D(tc,p.zy).rgb*w.x+texture2D(tc,p.xz).rgb*w.y+texture2D(tc,p.xy).rgb*w.z;float l=dot(a,vec3(.3333))/${MED[o.t]};
      float n=ns(oP*5.)*.6+ns(oP*17.)*.4;diffuseColor.rgb*=mix(1.,l,${o.tr??1}.0)*(.80+.40*n);
      ${o.det?`{float q=dot(texture2D(tr,oU).rgb,vec3(.3333));diffuseColor.rgb*=clamp(mix(1.,q/${o.det.toFixed(3)},.7),.35,1.7);}`:''}
      ${o.barra?`{vec3 q=texture2D(tr,oU).rgb;float k=step(${o.barra.v.toFixed(3)},oU.y);diffuseColor.rgb=mix(diffuseColor.rgb,q*vec3(${o.barra.cor.join(',')}),k);}`:''}
      ${(o.zonas||[]).map(z=>`if(oU.x>${z.r[0].toFixed(3)}&&oU.x<${z.r[1].toFixed(3)}&&oU.y>${z.r[2].toFixed(3)}&&oU.y<${z.r[3].toFixed(3)})diffuseColor.rgb=vec3(${z.cor.join(',')})*(.55+.45*l)*(.7+.6*n);`).join('')}
      ${o.fita?`{float y=(oP.y+uBase-${o.fita[0].toFixed(3)})/${o.fita[1].toFixed(3)};if(y>0.&&y<1.){vec3 q=texture2D(tr,vec2((oP.x+oP.z*.6)*3.2,.955+.04*y)).rgb;float g=smoothstep(.12,.4,q.r);diffuseColor.rgb=mix(diffuseColor.rgb*.45,vec3(.40,.31,.17)*(.6+.6*l),g);}}`:''}
      ${o.cinto?`{float y=oP.y+uBase;float k=smoothstep(${(o.cinto[0]-.003).toFixed(3)},${o.cinto[0].toFixed(3)},y)*smoothstep(${(o.cinto[1]+.003).toFixed(3)},${o.cinto[1].toFixed(3)},y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.030,.016)*(.55+.6*n)*(.8+.4*step(.004,min(y-${o.cinto[0].toFixed(3)},${o.cinto[1].toFixed(3)}-y))),k);}`:''}
      ${o.topo?`if(oP.y+uBase>${o.topo.toFixed(3)}+.012*smoothstep(.05,-.05,oP.z))discard;`:''}
      ${o.fim?`if(oP.y+uBase<${o.fim.toFixed(3)})discard;`:''}
      float la=smoothstep(${(o.lama||.0).toFixed(2)}+.12,${(o.lama||.0).toFixed(2)}-.14,oP.y+uBase+(n-.5)*.22);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.055,.037)*(.6+.7*n),la*.8);}`)
    .replace('varying vec3 oP,oN;','uniform float uBase;varying vec3 oP,oN;')
    .replace('#include <normal_fragment_maps>',`{vec3 w=tw(),p=oP*${(o.e||3.2).toFixed(2)};vec2 a=texture2D(tn,p.zy).xy*2.-1.,b=texture2D(tn,p.xz).xy*2.-1.,c=texture2D(tn,p.xy).xy*2.-1.;vec3 d=vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z;normal=normalize(normal+(viewMatrix*vec4(d*${(o.rel??.55).toFixed(2)},0.)).xyz);}`);
    s.uniforms.uBase={value:o.base||0};};m.customProgramCacheKey=()=>JSON.stringify(o);return m;}
function geo(n,fora=0,esc=null,nu=null,corta=null,mexe=null,S0='h'){const m=M[n],p0=f32(m.p,m.nv*3),p=new Float32Array(p0),r=u32(m.r,m.nv);let I=u32(m.i,m.ni);const N=new Map(),A=new Float32Array(m.nv*3);
  for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]],v=(x,y,e)=>p0[x*3+e]-p0[y*3+e],ux=v(b,a,0),uy=v(b,a,1),uz=v(b,a,2),wx=v(c,a,0),wy=v(c,a,1),wz=v(c,a,2),x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx;for(const q of[a,b,c]){let t=N.get(r[q]);if(!t)N.set(r[q],t=[0,0,0]);t[0]+=x;t[1]+=y;t[2]+=z;}}
  for(let i=0;i<m.nv;i++){const t=N.get(r[i])||[0,1,0],l=Math.hypot(...t)||1;for(let e=0;e<3;e++){A[i*3+e]=t[e]/l;const k=typeof fora==='function'?fora(p0[i*3],p0[i*3+1]+PE[S0],p0[i*3+2]):fora;p[i*3+e]+=A[i*3+e]*k;}}
  if(mexe)for(let i=0;i<m.nv;i++){const q=mexe(p[i*3],p[i*3+1]+PE[S0],p[i*3+2]);p[i*3]=q[0];p[i*3+1]=q[1]-PE[S0];p[i*3+2]=q[2];}
  if(esc||corta||nu){const J=[];for(let i=0;i<I.length;i+=3){if(esc&&esc.has(r[I[i]])&&esc.has(r[I[i+1]])&&esc.has(r[I[i+2]]))continue;if(nu&&!(nu.has(r[I[i]])&&nu.has(r[I[i+1]])&&nu.has(r[I[i+2]])))continue;if(corta&&corta(p0[I[i]*3],p0[I[i]*3+1]+PE[S0],p0[I[i]*3+2],r[I[i]]))continue;J.push(I[i],I[i+1],I[i+2]);}I=J;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(A,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(f32(m.u,m.nv*2)),2));g.setIndex([...I]);return g;}
const PE={};const pe=s=>{const m=M['corpo:'+s],p=f32(m.p,m.nv*3);let y=9;for(let i=1;i<p.length;i+=3)y=Math.min(y,p[i]);return -y;},_=(PE.h=pe('h'),PE.m=pe('m'));
const chapa=(n,o={})=>new THREE.MeshStandardMaterial({map:tex(n,1),roughness:.8,side:THREE.DoubleSide,...o});
/* cabelo: a foto dá só o risco do fio; a cor é nossa, e a mecha não tem buraco */
function fio(c,cor,sob){const m=new THREE.MeshStandardMaterial({map:tex('cab-'+c,1),side:THREE.DoubleSide,roughness:.62,transparent:!!sob,depthWrite:!sob});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`{vec4 q=texture2D(map,vMapUv);float l=dot(q.rgb,vec3(.333));diffuseColor.rgb=vec3(${cor.join(',')})*mix(.75,clamp(.55+l*14.,.5,2.2),q.a);${sob?'diffuseColor.a=q.a;':''}}`);};m.customProgramCacheKey=()=>'fio'+cor+!!sob;return m;}
function gente(s,o){const g=new THREE.Group(),esc=new Set(),add=(ge,m)=>{const h=new THREE.Mesh(ge,m);h.castShadow=h.receiveShadow=true;g.add(h);return h;};
  for(const q of o.pecas)for(const i of M[q.n+':h'].esc)if(!q.mostra)esc.add(i);
  /* do corpo só entram rosto, pescoço, antebraço, mão e pé; o resto é sempre roupa */
  add(geo('corpo:'+s,o.cab?(x,y,z)=>-.016*Math.max(THREE.MathUtils.smoothstep(y,1.725,1.765),THREE.MathUtils.smoothstep(y,1.63,1.68)*THREE.MathUtils.smoothstep(-z,-.02,.02)):0,esc,new Set(M['corpo:'+s].nu)),new THREE.MeshStandardMaterial({map:tex(s==='h'?'pele-homem':'pele-mulher',1),roughness:.62}));
  const ol=new THREE.MeshStandardMaterial({color:0xd8d0c4,roughness:.25});ol.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 oN;').replace('#include <begin_vertex>','#include <begin_vertex>\noN=normal;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 oN;').replace('#include <color_fragment>','{float r=length(oN.xy);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.075,.05),smoothstep(.46,.42,r)*step(0.,oN.z));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),smoothstep(.2,.17,r)*step(0.,oN.z));}');};add(geo('olho:'+s),ol);
  for(const c of [o.cab,'eyebrow001'])if(c&&M['cab-'+c+':'+s])add(geo('cab-'+c+':'+s,0,null,null,c===o.cab?o.cortaCab:null,null,s),fio(c,o.corCab||[.055,.034,.022],c!==o.cab));
  /* camisa de linho: a primeira camada de todo mundo, tirada da própria forma do corpo, do pescoço ao punho */
  {const nu=new Set(M['corpo:'+s].nu);const gola=s==='h'&&o.cab;add(geo('corpo:'+s,(x,y)=>Math.abs(x)>.25&&y<1.22?(o.braco??.005):gola&&Math.abs(x)<.13&&y>1.40?.004:-.005,gola?null:nu,null,(x,y,z,r)=>y<(o.camisa||1.12)||gola&&nu.has(r)&&(y>1.57||y<1.3),null,s),pano({t:'linho',topo:gola?1.512:0,cor:o.linho||[.36,.32,.245],e:3.2,base:PE[s]}));}
  for(const q of o.pecas)add(geo(q.n+':'+s,q.fora||0,null,null,q.corta,q.mexe,s),q.pano?pano({...q.pano,base:PE[s]}):q.orig||chapa(M[q.n+':h'].tx.c.slice(0,-4),{transparent:false,alphaTest:.3}));
  g.position.y=PE[s];const G=new THREE.Group();G.add(g);sc.add(G);return G;}
let G=[];function monta(L,o={}){for(const g of G)sc.remove(g);G=L.map(([s,f,giro],i)=>{const g=gente(s,f);g.position.x=(i-(L.length-1)/2)*(o.passo||1.05);g.rotation.y=giro||0;return g;});const a=o.alvo||[0,.92,0],d=o.d||6.1;cam.position.set(a[0],a[1]+.12,d);cam.lookAt(...a);R.render(sc,cam);}
function pinta(){R.render(sc,cam);}
/* ---- Alder ---- */
const LA={parda:[.092,.062,.040],cinza:[.105,.098,.086],musgo:[.050,.054,.032],ruiva:[.115,.040,.024],azul:[.034,.046,.062],crua:[.36,.315,.235],linho:[.44,.40,.31],preta:[.016,.015,.016],fumo:[.034,.031,.031],couro:[.070,.040,.022]};
const T=(t,cor,m={})=>({t,cor:LA[cor],...m}),BOTA=l=>({n:'bota',pano:T('couro','couro',{lama:l??.20,e:2.2,ro:.62,det:.12,risco:'bota-c'})});
const MANGA=c=>({r:[0,.545,0,.28],cor:LA[c]});
const CALCA=(cor,m)=>({n:'calcaLa',fora:.002,corta:(x,y)=>y>.80,pano:T('feltro',cor,m)});
/* avental: sai o babado de copeira, e o pano desce até o joelho */
const AVENTAL={n:'avental',fora:.006,corta:(x,y,z)=>y<.775,mexe:(x,y,z)=>y<1.0?[x*(1+(1-y)*.5),Math.max(.545,1-(1-y)*2.3),z+(z>0?(1-y)*.22:0)]:[x,y,z],pano:T('canhamo','crua',{lama:.60,fim:.535})};
const sob=y=>(x,h)=>h>y;
window.TRAJE={
 trabalhoH:['h',{cab:'short02',cortaCab:sob(1.655),pecas:[CALCA('cinza',{lama:.36}),{n:'tunica',fora:.004,pano:T('espinha','parda',{e:2.4,cinto:[.948,1.0],zonas:[MANGA('crua')]})},BOTA(.24),{n:'gorro',fora:.004,pano:T('feltro','musgo')}]}],
 trabalhoM:['m',{cab:null,camisa:1.2,pecas:[{n:'vestido',fora:.003,pano:T('feltro','musgo',{lama:.24})},AVENTAL,BOTA(.24),{n:'capuz',pano:T('linho','linho')}]}],
 festaH:['h',{cab:'short02',pecas:[CALCA('fumo'),{n:'tunica',fora:.004,pano:T('feltro','ruiva',{risco:'vestido-c',fita:[.745,.035],cinto:[.948,1.0],zonas:[MANGA('linho')]})},BOTA(0)]}],
 festaM:['m',{cab:null,camisa:1.2,pecas:[{n:'capuz',pano:T('linho','linho')},{n:'vestido',fora:.003,pano:T('feltro','azul',{risco:'vestido-c',barra:{v:.95,cor:[.42,.35,.24]}})},BOTA(0)]}],
 lutoH:['h',{cab:null,braco:-.005,pecas:[{n:'habito',pano:T('feltro','preta',{lama:.12})},{n:'capuzBaixo',pano:T('feltro','preta')},BOTA(.1)]}],
 lutoM:['m',{cab:null,camisa:1.2,pecas:[{n:'vestido',fora:.003,pano:T('feltro','preta',{lama:.12})},{n:'capuz',pano:T('feltro','fumo')},BOTA(.1)]}]};
window.cena=k=>monta([[...TRAJE[k+'H'],0],[...TRAJE[k+'H'],Math.PI],[...TRAJE[k+'M'],0],[...TRAJE[k+'M'],Math.PI]],{passo:.80,d:6.1});
cena('trabalho');
window.perto=k=>monta([[...TRAJE[k+'H'],-.25],[...TRAJE[k+'M'],.25]],{passo:.72,d:3.0,alvo:[0,1.32,0]});
