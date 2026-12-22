/* Ferrugal, fase 2: materiais em foto e peças modeladas. x = v, y = altura, z = −u, em metros.
   Toda peça entra por Obra.add; malhas são fundidas por material e quadra de 16 m, com versão de perto (0), de longe (1) ou fixa (2). */
import * as THREE from '../../../three.module.js';
import {vn,fb,ss,mix,clamp} from '../relevo.js';
export {THREE,vn,fb,ss,mix,clamp};
let sem=4721;export const R=()=>{sem=(Math.imul(sem,1664525)+1013904223)>>>0;return sem/4294967296;},r_=(a,b)=>a+(b-a)*R(),semente=n=>{sem=n>>>0;};
export const V3=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,hyp=Math.hypot;
export const U={t:{value:0},noite:{value:0},nev:{value:new THREE.Color(0x8f9ba8)},dens:{value:.0030},fogo:{value:1}};
const _e=new THREE.Euler(),_q=new THREE.Quaternion(),_p=V3(),_s=V3(1,1,1);
export const mt=(x,y,z,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(_p.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz,'YXZ')),_s);

/* ================= MATERIAIS ================= metros por repetição da foto */
export const ESC={pedra:2.0,rocha:9,talha:3.6,alven:2.6,reboco:3.2,viga:1.5,tabua:1.9,ardosia:1.3,telhado:3,chao:2.5,terra:2.4,neve:3,ferro:1.1,tijolo:2.2,bronze:1.1,lona:1.4,tinto:1.4,carvao:.8,escoria:1.2,vidro:1,brasa:1,vela:1,preto:1,gelo:1,pano:1.2,agua:1,queda:1};
export const RUI=`float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const NEVOA=`{float dd=length(vM-cameraPosition),bx=exp(-max(vM.y+3.,0.)/14.)*(.35+smoothstep(-20.,60.,vM.z));float ff=1.-exp(-dd*uDens*(1.+bx*1.5));gl_FragColor.rgb=mix(gl_FragColor.rgb,uNev,ff*ff*.35+ff*.65);}`;
export const M={},T={};
/* fontes de fuligem: x, z, alcance; o vento leva para +x e −z */
export const FULI=[[-3.4,-17.1,9],[27,-19.5,8],[-3.8,-7.5,6]];
const veste=(m,k,o={})=>{const{ganho=1,sat=1,tinta=[1,1,1],rug=[0,1],musgo=.4,suj=1,tri=0,neve=1,metal=0,con=1,med=.4}=o,f=x=>x.toFixed(3);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.t,uNoite:U.noite,uNev:U.nev,uDens:U.dens,tNC:{value:T['neve-c']},tNN:{value:T['neve-n']},tA:{value:T[(k==='talha'?'pedra':k)+'-a']},tTC:{value:T['terra-c']},tTN:{value:T['terra-n']}});
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;varying vec4 vA;varying vec3 vM,vN0;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vM=(modelMatrix*vec4(transformed,1.)).xyz;vN0=mat3(modelMatrix)*objectNormal;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec4 vA;varying vec3 vM,vN0;uniform float uT,uNoite,uDens;uniform vec3 uNev;uniform sampler2D tNC,tNN,tA,tTC,tTN;float gNe=0.,gMo=0.,gPo=0.,gTe=0.,gAo=1.;\n${RUI}
float fuli(vec3 p){float o=0.;${FULI.map(([x,z,r])=>`{vec2 a=vec2(p.x-(${f(x)})-1.5,p.z-(${f(z)})+1.5);o+=exp(-dot(a,a)/${f(r*r)});}`).join('')}return min(1.,o)*(.45+.7*mn(p*.4));}
${tri?`vec3 tri3(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}`:''}`)
   .replace('#include <map_fragment>',`vec3 nw=normalize(vN0);
    ${tri?`vec3 w3=pow(abs(nw),vec3(5.));w3/=w3.x+w3.y+w3.z;vec3 pt=vM/${f(ESC[k])};pt.y+=.12*mn(vM*.13);vec3 cc=mix(tri3(map,pt,w3),tri3(map,pt*.29+.4,w3),.42);vec3 ar=tri3(tA,pt,w3);`:`vec3 cc=texture2D(map,vMapUv).rgb,ar=texture2D(tA,vMapUv).rgb;`}
    float lu=dot(cc,vec3(.3,.55,.15));cc=mix(vec3(${f(med)}),mix(vec3(lu),cc,${f(sat)}),${f(con)})*${f(ganho)}*vec3(${tinta.map(f)})*(vA.x*2.);
    float n1=mn(vM*.31),n2=mn(vM*1.7+7.),n3=mn(vM*vec3(1.15,.13,1.15)),la=1.-abs(nw.y);cc*=mix(.80,1.16,n1);
    float su=${f(suj)};cc*=1.-la*.28*su*smoothstep(.5,.85,n3);float fu=clamp(fuli(vM),0.,1.)*su;cc=mix(cc,cc*vec3(.36,.345,.34),clamp(fu*(.5+.7*n2),0.,.92));
    ${k==='chao'?`{float hc=ar.r*.6+lu*.5,te=smoothstep(.0,.22,vA.z*1.25+.35*n2-.15*n1-hc*.55);vec3 tc=texture2D(tTC,vMapUv*.9).rgb*vec3(.44,.42,.42);cc=mix(cc,tc,te);gTe=te;}`:''}
    float mg=${f(musgo)}*smoothstep(.42,.80,n1*.55+n2*.35+vA.z*.35)*(1.-fu)*smoothstep(-.7,.8,nw.y-.4*nw.z);cc=mix(cc,cc*vec3(.62,.80,.36)+vec3(.010,.017,.003),mg*.8);
    gMo=clamp(vA.z*(.7+.6*n3),0.,1.);gPo=${k==='chao'?`smoothstep(.60,.68,mn(vM*vec3(.5,.1,.5)+3.)*.8+vA.z*.22)*step(.9,nw.y)*step(.12,vA.z)`:'0.'};cc*=1.-.48*gMo;cc=mix(cc,cc*.35,gPo);
    float ex=vA.y*${f(neve)};gNe=ex*smoothstep(.50,.72,nw.y*(.66+.5*mn(vM*.9+11.))+.12*lu+(ex-.6)*.25)*(1.-gPo)*(1.-fu*.7);vec3 nc=texture2D(tNC,vM.xz*.33).rgb*vec3(.82,.86,.92);nc=mix(nc,nc*vec3(.42,.41,.41),clamp(fu*.8+.15*n2*vA.z,0.,1.));cc=mix(cc,nc,gNe);
    gAo=vA.w*mix(1.,ar.r,.75);diffuseColor.rgb=cc;`)
   .replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(${f(rug[0])},${f(rug[1])},ar.g);roughnessFactor=mix(roughnessFactor,.30,gMo*.65);roughnessFactor=mix(roughnessFactor,.06,gPo);roughnessFactor=mix(roughnessFactor,.82,gNe);`)
   .replace('#include <metalnessmap_fragment>',`float metalnessFactor=${f(metal)}*(1.-gNe);`)
   .replace('#include <normal_fragment_maps>',(tri?`{vec3 ax=texture2D(normalMap,pt.zy).rgb*2.-1.,ay=texture2D(normalMap,pt.xz).rgb*2.-1.,az=texture2D(normalMap,pt.xy).rgb*2.-1.;float kn=.55+.6*mn(vM*.35);vec3 g=kn*vec3(0.,ax.y,ax.x*sign(nw.x)*1.)*w3.x+vec3(ay.x,0.,-ay.y)*w3.y+vec3(az.x,az.y,0.)*w3.z;normal=normalize(normal+(viewMatrix*vec4(g*1.3,0.)).xyz);}`:`{vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;${k==='chao'?`mapN=mix(mapN,texture2D(tTN,vMapUv*.9).xyz*2.-1.,gTe);`:''}mapN.xy*=normalScale*(1.-gPo*.97);normal=normalize(tbn*mapN);}`)+
     `if(gNe>.01){vec3 q=texture2D(tNN,vM.xz*.33).xyz*2.-1.;vec3 b=normalize(mix(nw,vec3(0,1,0),.25)+vec3(q.x,0.,-q.y)*.45);normal=normalize(mix(normal,(viewMatrix*vec4(b,0.)).xyz,gNe));}`)
   .replace('#include <aomap_fragment>',`reflectedLight.indirectDiffuse*=gAo;reflectedLight.indirectSpecular*=gAo*gAo;reflectedLight.directDiffuse*=mix(1.,gAo,.35);reflectedLight.directSpecular*=mix(1.,gAo,.6);`)
   .replace('#include <fog_fragment>',NEVOA);};
  m.customProgramCacheKey=()=>k+JSON.stringify(o);return m;};
const lisa=(k,frag,p={})=>{const m=new THREE.MeshBasicMaterial(p);m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.t,uNoite:U.noite,uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;varying vec4 vA;varying vec3 vM;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vQ=uv;vM=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vA;varying vec3 vM;varying vec2 vQ;uniform float uT,uNoite,uDens;uniform vec3 uNev;\n'+RUI).replace('#include <color_fragment>',frag).replace('#include <fog_fragment>',NEVOA);};m.customProgramCacheKey=()=>k;return m;};
export const agua=(k,o={})=>{const m=new THREE.MeshStandardMaterial({color:0x0f1716,roughness:.07,envMapIntensity:2.2,side:THREE.DoubleSide,transparent:!!o.queda,depthWrite:!o.queda});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.t,uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;varying vec4 vA;varying vec3 vM;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vQ=uv;vM=(modelMatrix*vec4(transformed,1.)).xyz;');
  /* uv: x atravessa, y corre com a água, em metros */
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vA;varying vec3 vM;varying vec2 vQ;uniform float uT,uDens;uniform vec3 uNev;float gE=0.;\n'+RUI+`float on(vec2 q,float v){return mn(vec3(q.x*3.1,q.y*1.5-uT*v,uT*.35))*.6+mn(vec3(q.x*7.7+4.,q.y*3.4-uT*v*2.1,uT*.6))*.4;}`)
   .replace('#include <color_fragment>',o.queda?`float a1=mn(vec3(vQ.x*7.,vQ.y*.75-uT*3.4,1.)),a2=mn(vec3(vQ.x*19.,vQ.y*1.9-uT*6.2,5.));gE=smoothstep(.30,.86,a1*.55+a2*.5+vA.z*.35);diffuseColor.rgb=mix(vec3(.20,.26,.28),vec3(.86,.91,.94),gE);diffuseColor.a=clamp(.45+.7*gE,0.,1.)*smoothstep(0.,.10,vA.x)*(.5+.5*vA.y);`:`float a1=on(vQ,1.1),es=smoothstep(.66,.86,a1*.62+vA.z*.62);gE=es;diffuseColor.rgb=mix(vec3(.040,.066,.068),vec3(.74,.80,.83),es*.85);`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.05,.6,gE);')
   .replace('#include <normal_fragment_maps>',`{float e=.05,h0=on(vQ,1.1),hx=on(vQ+vec2(e,0.),1.1)-h0,hy=on(vQ+vec2(0.,e),1.1)-h0;vec3 X=normalize(dFdx(vM)),up=vec3(0,1,0);normal=normalize(normal-(viewMatrix*vec4(vec3(hx,0.,hy)*${o.queda?'1.6':'2.6'}*(.5+vA.z),0.)).xyz);}`)
   .replace('#include <fog_fragment>',NEVOA);};m.customProgramCacheKey=()=>'ag'+k;return m;};
export const carrega=async()=>{const L=new THREE.TextureLoader(),k=['pedra','rocha','alven','reboco','viga','tabua','ardosia','telhado','chao','terra','neve','ferro','tijolo'],t=[];for(const a of k){for(const b of'cna')t.push(L.loadAsync('tex/'+a+'-'+b+'.jpg').then(x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;x.colorSpace=b==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;T[a+'-'+b]=x;}));await Promise.all(t);}
  const st=(k,f,o,n=1,p={})=>{M[k]=veste(new THREE.MeshStandardMaterial({map:T[f+'-c'],normalMap:T[f+'-n'],normalScale:new THREE.Vector2(n,n),...p}),f,o);if(k!==f){const q=JSON.stringify(o);M[k].customProgramCacheKey=()=>k+q;}};
  st('pedra','pedra',{ganho:.50,sat:.30,con:.62,med:.36,tinta:[.95,1,1.05],rug:[.25,1],musgo:.45},1.3);
  st('rocha','rocha',{ganho:1.45,sat:.32,tinta:[.97,1,1.06],rug:[.3,1],musgo:.35,tri:1,suj:.6});
  M.talha=veste(new THREE.MeshStandardMaterial({map:T['pedra-c'],normalMap:T['pedra-n']}),'talha',{ganho:.52,sat:.28,con:.60,med:.36,tinta:[.95,1,1.05],rug:[.25,1],musgo:.35,tri:1,suj:.9});
  st('alven','alven',{ganho:.92,sat:.55,tinta:[1,.99,1],rug:[.2,1],musgo:.3},1.2);
  st('reboco','reboco',{ganho:.78,sat:.7,tinta:[1.04,1,.92],rug:[.3,1],musgo:.12,suj:1.1},.8);
  st('viga','viga',{ganho:.46,sat:.65,tinta:[1.05,.97,.90],rug:[.35,1],musgo:.12,suj:.7},1.5);
  st('tabua','tabua',{ganho:.52,sat:.7,tinta:[1.03,.98,.92],rug:[.3,1],musgo:.16,suj:.7},1.3);
  st('ardosia','ardosia',{ganho:.62,sat:.10,tinta:[.90,.98,1.13],rug:[.12,.85],musgo:.22,suj:.8},1.1);
  st('telhado','telhado',{ganho:.55,sat:.3,tinta:[.93,.98,1.08],rug:[.2,1],musgo:.2,suj:.8},1.2);
  st('chao','chao',{ganho:.40,sat:.5,tinta:[.98,1,1.03],rug:[.2,1],musgo:.18,suj:.8},1.5);
  st('neve','neve',{ganho:.86,sat:.6,tinta:[.95,1,1.06],rug:[.5,1],musgo:0,suj:.8,neve:0},1);
  st('ferro','ferro',{ganho:.42,sat:.45,tinta:[.92,.97,1.04],rug:[.05,.9],musgo:0,suj:.3,neve:.4,metal:.6},.9);
  st('bronze','ferro',{ganho:1.5,sat:.8,tinta:[.95,.92,.55],rug:[0,.7],musgo:.4,suj:.4,neve:.2,metal:.75},.5);
  st('tijolo','tijolo',{ganho:.55,sat:.6,tinta:[1,.97,.95],rug:[.3,1],musgo:.12,suj:1.2},1.2);
  st('carvao','rocha',{ganho:.42,sat:0,tinta:[.95,.98,1.05],rug:[0,.7],musgo:0,suj:0,neve:.3},1.4);
  st('escoria','rocha',{ganho:1.1,sat:.8,tinta:[1.25,.92,.74],rug:[.1,.95],musgo:0,suj:0,neve:.6},1.4);
  st('pano','reboco',{ganho:.42,sat:.7,tinta:[1.02,.90,.74],rug:[.6,1],musgo:0,suj:.6,neve:.3},.5,{side:THREE.DoubleSide});
  st('lona','reboco',{ganho:.62,sat:.5,tinta:[1.04,.95,.78],rug:[.7,1],musgo:0,suj:.5,neve:.5},.5,{side:THREE.DoubleSide});
  st('tinto','reboco',{ganho:.55,sat:.2,tinta:[1.05,.25,.17],rug:[.7,1],musgo:0,suj:.5,neve:.3},.5,{side:THREE.DoubleSide});
  M.gelo=new THREE.MeshPhysicalMaterial({color:0xbfd2dc,roughness:.12,transparent:true,opacity:.62,envMapIntensity:1.6});M.agua=agua('a');M.queda=agua('q',{queda:1});for(const q in M)if(!['agua','queda','vidro','gelo'].includes(q))M[q].shadowSide=THREE.DoubleSide;
  M.brasa=lisa('brasa','float q=mn(vM*5.1+vec3(0.,uT*.25,0.));diffuseColor.rgb=mix(vec3(.10,.012,.003),vec3(5.2,1.5,.22),smoothstep(.30,.80,q*.8+.25*mn(vM*17.+uT*.4)))*(vA.x*2.);');
  M.vela=lisa('vela','diffuseColor.rgb=vec3(4.4,2.0,.60)*(.75+.25*mn(vec3(uT*7.,vM.x,vM.z)));');M.preto=lisa('preto','diffuseColor.rgb=vec3(.004);');
  /* vidro em losangos de chumbo; aceso conforme vA.y e a noite */
  M.vidro=lisa('vidro',`vec2 g=vQ*vec2(7.,5.2);vec2 r=vec2(g.x+g.y,g.x-g.y)*.72;vec2 i=floor(r),f=abs(fract(r)-.5);float ch=smoothstep(.43,.465,max(f.x,f.y)),h=hh(vec3(i,3.));vec3 n=normalize(cross(dFdx(vM),dFdy(vM)));vec3 rd=reflect(normalize(vM-cameraPosition),normalize(n+(vec3(hh(vec3(i,1.)),hh(vec3(i,2.)),h)-.5)*.16));vec3 ce=mix(vec3(.05,.055,.06),vec3(.30,.35,.41),smoothstep(-.1,.7,rd.y))*mix(1.,.10,uNoite);float fr=.12+.6*pow(1.-abs(dot(n,normalize(cameraPosition-vM))),3.);vec3 lz=vec3(2.1,.92,.30)*(.35+.65*mn(vM*2.6))*(.72+.5*h)*max(uNoite*vA.y,vA.y*.38);diffuseColor.rgb=mix(ce*fr*(.6+.8*h)+vec3(.008,.010,.010)+lz,vec3(.018,.019,.021),ch);`);};

/* ================= OBRA ================= */
const SET=16,_v=V3();
export class Obra{constructor(solto=0){this.B=new Map();this.F=new THREE.Matrix4();this.lod=2;this.nv=.8;this.mo=0;this.solto=solto;this.tri=[0,0,0];}
  com(m,f){const a=this.F;this.F=a.clone().multiply(m);f();this.F=a;}
  em(l,f){const a=this.lod;this.lod=l;f();this.lod=a;}
  /* P pontos locais [x,y,z]; UV em metros; I triângulos; liso = normais suaves; tom ~1 */
  add(mat,P,UV,I,{tom=1,nv=this.nv,mo=this.mo,ou=R()*9,ov=R()*9,at}={}){const e=this.F.elements,n=P.length,W=new Float32Array(n*3),N=new Float32Array(n*3);let cx=0,cz=0;for(let i=0;i<n;i++){const[x,y,z]=P[i],X=e[0]*x+e[4]*y+e[8]*z+e[12],Yy=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];W[i*3]=X;W[i*3+1]=Yy;W[i*3+2]=Z;cx+=X;cz+=Z;}
    for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,x1=W[b]-W[a],y1=W[b+1]-W[a+1],z1=W[b+2]-W[a+2],x2=W[c]-W[a],y2=W[c+1]-W[a+1],z2=W[c+2]-W[a+2],nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;for(const q of[a,b,c]){N[q]+=nx;N[q+1]+=ny;N[q+2]+=nz;}}
    const k=this.solto?mat:mat+'|'+this.lod+'|'+Math.floor(cx/n/SET)+'|'+Math.floor(cz/n/SET);let b=this.B.get(k);if(!b)this.B.set(k,b={mat,lod:this.lod,sx:Math.floor(cx/n/SET),sz:Math.floor(cz/n/SET),P:[],N:[],U:[],A:[],I:[],n:0});const s=1/ESC[mat],o=b.n;
    for(let i=0;i<n;i++){const q=i*3,l=hyp(N[q],N[q+1],N[q+2])||1;b.P.push(W[q],W[q+1],W[q+2]);b.N.push(N[q]/l,N[q+1]/l,N[q+2]/l);b.U.push((UV[i][0]+ou)*s,(UV[i][1]+ov)*s);const g=at?at(i,W[q],W[q+1],W[q+2],N[q+1]/l):null;b.A.push(clamp((g?g[0]:tom)*127,0,255),clamp((g?g[1]:nv)*255,0,255),clamp((g?g[2]:mo)*255,0,255),255);}
    for(const i of I)b.I.push(i+o);b.n+=n;this.tri[this.lod]+=I.length/3;}
  quad(mat,a,b,c,d,o={}){const l=hyp(b[0]-a[0],b[1]-a[1],b[2]-a[2]),h=hyp(d[0]-a[0],d[1]-a[1],d[2]-a[2]);this.add(mat,[a,b,c,d],o.gira?[[0,0],[0,l],[h,l],[h,0]]:[[0,0],[l,0],[l,h],[0,h]],[0,1,2,0,2,3],o);}
  /* malha: f(s,t) com s,t em 0..1; ds × dt aponta para fora */
  grade(mat,nu,nv,f,uv,o={}){const P=[],Q=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv;P.push(f(s,t));Q.push(uv(s,t));if(i<nu&&j<nv&&!(o.fura&&o.fura((i+.5)/nu,(j+.5)/nv))){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1);}}if(I.length)this.add(mat,P,Q,I,o);}
  /* caixa com aresta quebrada; c = eixo do comprimento (0,1,2) para o veio da madeira */
  caixa(mat,x,y,z,w,h,d,o={}){const b=o.b??.012,D=[w/2,h/2,d/2],c=o.c??(h>=w&&h>=d?1:w>=d?0:2),veioV=mat==='viga',ch=o.jit||0,J=[];for(let i=0;i<8;i++)J.push([(R()-.5)*ch,(R()-.5)*ch,(R()-.5)*ch]);const P=[],Q=[],I=[];const pt=(sg,ax)=>{const k=(sg[0]>0)*4+(sg[1]>0)*2+(sg[2]>0),p=[0,1,2].map(i=>sg[i]*(D[i]-(i===ax?0:b))+J[k][i]);return[p[0]+x,p[1]+y,p[2]+z];};
    const uvd=(p,ax)=>{const r=[p[0]-x+D[0],p[1]-y+D[1],p[2]-z+D[2]];let a,l;if(ax===c){a=r[(c+1)%3];l=r[(c+2)%3];}else{l=r[c];a=r[3-c-ax]+ax*.37;}return veioV?[a,l]:[l,a];};
    const F=(l,ax)=>{const o0=P.length;for(const[sg,x_]of l){const p=pt(sg,x_);P.push(p);Q.push(uvd(p,ax));}for(let i=1;i<l.length-1;i++)I.push(o0,o0+i,o0+i+1);};
    for(let ax=0;ax<3;ax++)for(const s of[-1,1]){if(o.sem&&o.sem.includes((s>0?'+':'-')+'xyz'[ax]))continue;const u=(ax+1)%3,v=(ax+2)%3,l=[[-1,-1],[1,-1],[1,1],[-1,1]].map(q=>{const g=[0,0,0];g[ax]=s;g[u]=q[0];g[v]=q[1];return[g,ax];});F(s>0?l:l.reverse(),ax);}
    if(b>0)for(let ax=0;ax<3;ax++){const u=(ax+1)%3,v=(ax+2)%3;for(const su of[-1,1])for(const sv of[-1,1]){const g=t=>{const q=[0,0,0];q[ax]=t;q[u]=su;q[v]=sv;return q;};const l=[[g(-1),u],[g(1),u],[g(1),v],[g(-1),v]];F(su*sv>0?l.reverse():l,u);}}
    this.add(mat,P,Q,I,o);}
  /* viga lavrada a machado de a até b; seção l × p com chanfro e leve torção */
  viga(a,b,l,p=l,o={}){const A=V3(...a),C=V3(...b),d=C.clone().sub(A),n=d.length();if(n<.02)return;d.divideScalar(n);const up=o.up?V3(...o.up):Math.abs(d.y)>.9?V3(0,0,1):V3(0,1,0),x=up.clone().cross(d).normalize(),z=x.clone().cross(d);const m=new THREE.Matrix4().makeBasis(x,d,z).setPosition(A);
    this.com(m,()=>{const mat=o.mat||'viga',sg=this.lod===1?1:Math.max(1,Math.min(7,Math.round(n/.7))),c=o.ch??Math.min(l,p)*.13,X=l/2,Z=p/2,w=o.tosco??.012,s0=R()*50,pr=[[-X+c,Z],[X-c,Z],[X,Z-c],[X,-Z+c],[X-c,-Z],[-X+c,-Z],[-X,-Z+c],[-X,Z-c]],af=o.afina||0,ou=R()*9,ov=R()*9,op={...o,ou,ov};let per=0;const J=(t,k)=>w*(vn(t*n*1.7+s0,k*3.1,3)-.5)*2;
      for(let k=0;k<8;k++){const q=pr[k],r=pr[(k+1)%8],le=hyp(r[0]-q[0],r[1]-q[1]),p0=per;per+=le;if(this.lod===1&&k%2)continue;const q_=this.lod===1?[Math.sign(q[0])*X,Math.sign(q[1])*Z]:q,r__=this.lod===1?[Math.sign(r[0])*X,Math.sign(r[1])*Z]:r;this.grade(mat,1,sg,(s,t)=>{const e=s?r__:q_,g=1-af*t;return[e[0]*g+J(t,0),t*n,e[1]*g+J(t,1)];},(s,t)=>[p0+s*le,t*n],op);}
      for(const t of[0,1]){const P=pr.map(q=>[q[0]*(1-af*t)+J(t,0),t*n,q[1]*(1-af*t)+J(t,1)]),I=[];for(let i=1;i<7;i++)t?I.push(0,i,i+1):I.push(0,i+1,i);this.add(mat,P,pr.map(q=>[q[0],q[1]]),I,{...op,tom:(o.tom??1)*.8});}});}
  /* bloco talhado: face de +z bojuda com margem de cinzel; centro da face em 0,0; d para trás */
  silhar(w,h,d,o={}){const g=.007,W=w/2-g,H=h/2-g;if(this.lod===1){this.quad('pedra',[-W,-H,0],[W,-H,0],[W,H,0],[-W,H,0],o);if(o.topo)this.quad('pedra',[-W,H,0],[W,H,0],[W,H,-d],[-W,H,-d],o);return;}
    const nx=Math.max(3,Math.round(w/.36)+1),ny=Math.max(3,Math.round(h/.3)+1),bo=o.bojo??.045,mg=.035,k=R()*99,ps=(s,n,L)=>s<=0?-L:s>=1?L:mix(-L+mg,L-mg,(s*n-1)/(n-2));const ou=R()*9,ov=R()*9,op={...o,ou,ov},re=o.recuo||0;
    const fz=(x,y)=>{const e=Math.min(W-Math.abs(x),H-Math.abs(y));if(e<.004)return re-.014;return re+(e<mg+.01?0:bo*(.35+.9*fb(x*3.2+k,y*3.2+k*.7,2,5)));};
    this.grade('pedra',nx,ny,(s,t)=>{const x=ps(s,nx,W),y=ps(t,ny,H);return[x,y,fz(x,y)];},(s,t)=>[ps(s,nx,W),ps(t,ny,H)],op);
    const z=re-.014,L=(a,b,c,e,q={})=>this.quad('pedra',a,b,c,e,{...op,...q});if(!o.so){L([W,-H,z],[W,-H,-d],[W,H,-d],[W,H,z]);L([-W,-H,-d],[-W,-H,z],[-W,H,z],[-W,H,-d]);L([-W,-H,-d],[W,-H,-d],[W,-H,z],[-W,-H,z]);}
    if(o.topo||!o.so){const n=Math.max(1,Math.round(w/.4));this.grade('pedra',n,1,(s,t)=>[mix(-W,W,s),H+(t?0:-.006)+(vn(s*w*3+k,t*5,2)-.5)*.014,mix(z,-d,t)],(s,t)=>[mix(-W,W,s),H+t*d],op);}if(o.fundo)L([W,-H,-d],[-W,-H,-d],[-W,H,-d],[W,H,-d]);}
  esfera(mat,x,y,z,r,o={}){const nu=o.nu||7,nv=o.nv||5,k=R()*99,am=o.am??.35;this.grade(mat,nu,nv,(s,t)=>{const a=-s*2*PI,b=(t-.5)*PI,q=r*(1+am*(vn((s%1)*5+k,t*4+k,1)-.5)*2),c=Math.cos(b)*q;return[x+Math.cos(a)*c*(o.sx||1),y+Math.sin(b)*q*(o.sy||1),z+Math.sin(a)*c*(o.sz||1)];},(s,t)=>[s*r*6,t*r*3],o);}
  pedra(mat,x,y,z,r,o={}){/* caco facetado */const k=R()*999|0,h=i=>.62+.62*vn(i*7.3+k,i*2.1,3),V=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[.62,.62,.5],[-.6,.55,.55],[.55,.5,-.65],[-.6,.6,-.5]].map((p,i)=>p.map(q=>q*r*h(i))),g=R()*6.3,co=Math.cos(g),si=Math.sin(g),F=[[0,7,6],[0,6,8],[0,8,9],[0,9,7],[6,4,2],[6,7,4],[2,8,6],[2,5,8],[8,5,9],[9,5,3],[9,3,7],[7,3,4],[1,2,4],[1,5,2],[1,3,5],[1,4,3]],P=[],Q=[],I=[];for(const f of F)for(const i of f){const v=V[i];P.push([x+v[0]*co-v[2]*si,y+v[1]*(o.sy||.8),z+v[0]*si+v[2]*co]);Q.push([v[0]+v[1]*.5,v[2]-v[1]*.5]);I.push(I.length);}this.add(mat,P,Q,I,o);}
  torno(mat,x,y,z,pts,n=16,o={}){let l=0;const L=[0];for(let i=1;i<pts.length;i++)L.push(l+=hyp(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const m=pts.length-1,rm=Math.max(...pts.map(p=>p[0]));this.grade(mat,n,m,(s,t)=>{const p=pts[Math.round(t*m)],a=-s*2*PI;return[x+Math.cos(a)*p[0],y+p[1],z+Math.sin(a)*p[0]];},(s,t)=>mat==='viga'?[s*2*PI*rm,L[Math.round(t*m)]]:[s*2*PI*rm,L[Math.round(t*m)]],o);}
  tubo(mat,a,b,r,n=8,o={}){const A=V3(...a),d=V3(...b).sub(A),l=d.length();d.divideScalar(l);const up=Math.abs(d.y)>.9?V3(0,0,1):V3(0,1,0),x=up.cross(d).normalize(),z=x.clone().cross(d);this.com(new THREE.Matrix4().makeBasis(x,d,z).setPosition(A),()=>{const r2=o.r2??r;this.torno(mat,0,0,0,[[0,0],[r,0],[r,0.0001],[r2,l],[r2,l+.0001],[0,l]],n,o);});}
  /* anel no plano xy, eixo z */
  anel(mat,r,l,e,n=32,o={}){const s4=[[r,-e/2],[r,e/2],[r-l,e/2],[r-l,-e/2]];for(let k=0;k<4;k++){const a=s4[k],b=s4[(k+1)%4];this.grade(mat,n,1,(s,t)=>{const p=t?b:a,g=s*2*PI*(o.arco||1)+(o.ini||0);return[Math.cos(g)*p[0],Math.sin(g)*p[0],p[1]];},(s,t)=>mat==='viga'?[t*l,s*2*PI*r]:[s*2*PI*r,t*l],{...o});}}
  /* arco de aduelas no plano xy: vão w, nascença hs; devolve o raio */
  arco(x,hs,z,w,e,p,n,o={}){const r=w/2;for(let i=0;i<n;i++){const a=PI*(i+.5)/n-PI/2,c=i===(n>>1)?1:0,E=e*(1+c*.28);this.com(mt(x+Math.sin(a)*(r+E/2),hs+Math.cos(a)*(r+E/2),z+c*.05,0,0,-a),()=>{const wi=PI*r/n*.985,wo=PI*(r+E)/n*.985,g=[[-wi/2,-E/2],[wi/2,-E/2],[wo/2,E/2],[-wo/2,E/2]],k=R()*50,op={tom:r_(.8,1.12),...o,ou:R()*9,ov:R()*9};
      this.grade('pedra',3,3,(s,t)=>{const q=mix(mix(g[0][0],g[1][0],s),mix(g[3][0],g[2][0],s),t);return[q,mix(-E/2,E/2,t),s>0&&s<1&&t>0&&t<1?.02+.03*vn(s*4+k,t*4,2):-.012];},(s,t)=>[s*wo,t*E],op);
      this.quad('pedra',[g[0][0],g[0][1],-p],[g[1][0],g[1][1],-p],[g[1][0],g[1][1],-.012],[g[0][0],g[0][1],-.012],{...op,nv:0});this.quad('pedra',[g[1][0],-E/2,-.012],[g[1][0],-E/2,-p],[g[2][0],E/2,-p],[g[2][0],E/2,-.012],op);this.quad('pedra',[g[0][0],-E/2,-p],[g[0][0],-E/2,-.012],[g[3][0],E/2,-.012],[g[3][0],E/2,-p],op);this.quad('pedra',[g[3][0],E/2,-.012],[g[2][0],E/2,-.012],[g[2][0],E/2,-p],[g[3][0],E/2,-p],op);});}return r+e;}
  /* parede no plano xy com vãos [x0,x1,y0,y1]; face em z=0, espessura e para trás */
  parede(mat,x0,x1,y0,y1,V=[],e=.5,o={}){const xs=[x0,x1],ys=[y0,y1];for(const v of V){xs.push(clamp(v[0],x0,x1),clamp(v[1],x0,x1));ys.push(clamp(v[2],y0,y1),clamp(v[3],y0,y1));}const fino=(l)=>{const s=[...new Set(l.map(q=>+q.toFixed(4)))].sort((a,b)=>a-b),r=[];for(let i=0;i<s.length-1;i++){const n=Math.max(1,Math.ceil((s[i+1]-s[i])/(this.lod===1?9:.55)));for(let k=0;k<n;k++)r.push(mix(s[i],s[i+1],k/n));}r.push(s.at(-1));return r;},X=fino(xs),Yy=fino(ys),nx=X.length-1,ny=Yy.length-1,ou=R()*9,ov=R()*9;
    const fu=(a,b)=>V.some(v=>a>v[0]&&a<v[1]&&b>v[2]&&b<v[3]);for(const z of o.dupla===0?[0]:[0,-e]){const m=z?-1:1;this.grade(z&&o.dentro||mat,nx,ny,(s,t)=>{const i=Math.round(s*nx);return[X[m>0?i:nx-i],Yy[Math.round(t*ny)],z+(o.onda||0)*(vn(X[m>0?i:nx-i]*1.3+ou,Yy[Math.round(t*ny)]*1.3,4)-.5)];},(s,t)=>{const i=Math.round(s*nx);return[X[m>0?i:nx-i],Yy[Math.round(t*ny)]];},{...o,ou,ov,nv:z?0:o.nv,fura:(s,t)=>{const i=s*nx|0,j=t*ny|0,a=m>0?i:nx-1-i;return fu((X[a]+X[a+1])/2,(Yy[j]+Yy[j+1])/2);}});}
    for(const[a,b,c,d,fatia]of V){const q=(p1,p2,p3,p4)=>this.quad(o.jamba||mat,p1,p2,p3,p4,{...o,ou,ov});q([a,c,-e],[a,c,0],[a,d,0],[a,d,-e].slice());q([b,c,0],[b,c,-e],[b,d,-e],[b,d,0]);if(fatia)continue;q([a,d,0],[b,d,0],[b,d,-e],[a,d,-e]);if(c>y0+.02)q([a,c,-e],[b,c,-e],[b,c,0],[a,c,0]);}
    if(o.topo)this.quad(mat,[x0,y1,0],[x1,y1,0],[x1,y1,-e],[x0,y1,-e],o);}
  /* manta de neve: plano xz local virado para +y; só aparece onde a espessura é positiva */
  manta(x0,x1,z0,z1,esp,o={}){const st=o.st||.3,nu=Math.max(2,Math.round((x1-x0)/st)),nv=Math.max(2,Math.round((z1-z0)/st)),k=o.k??R()*99;this.grade('neve',nu,nv,(s,t)=>{const x=mix(x0,x1,s),z=mix(z1,z0,t);return[x,esp(x,z,k),z];},(s,t)=>[mix(x0,x1,s),mix(z1,z0,t)],{tom:1,nv:0,mo:0,ou:0,ov:0,...o});}
  fecha(cena,mats=M){const G=new Map(),out=[];for(const b of this.B.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b.P),3));const n8=new Int8Array(b.N.length);for(let i=0;i<n8.length;i++)n8[i]=b.N[i]*127;g.setAttribute('normal',new THREE.BufferAttribute(n8,3,true));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(b.U),2));g.setAttribute('aA',new THREE.BufferAttribute(new Uint8Array(b.A),4,true));g.setIndex(b.I);g.computeBoundingSphere();const m=new THREE.Mesh(g,mats[b.mat]);m.castShadow=!['agua','queda','vidro','brasa','vela','gelo','neve'].includes(b.mat);m.receiveShadow=true;m.userData={lod:b.lod,mat:b.mat,c:[(b.sx+.5)*SET,(b.sz+.5)*SET]};m.matrixAutoUpdate=false;cena.add(m);out.push(m);}this.B.clear();return out;}}

/* ================= LUZ DO CÉU POR VÉRTICE ================= ocupação em cubos de 25 cm e 26 raios por vértice */
export const luzCeu=(ms,cx=[-34,-3,-46],n=[272,132,280],c=.25)=>{const[X,Y,Z]=n,O=new Uint8Array(X*Y*Z);let raios=0;
  for(const m of ms){if(m.userData.lod===1||['agua','queda','vidro','vela','brasa','gelo'].includes(m.userData.mat))continue;const bit=m.userData.mat==='neve'?1:3;const P=m.geometry.attributes.position.array,I=m.geometry.index.array;for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,d=I[i+2]*3,l1=hyp(P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]),l2=hyp(P[d]-P[a],P[d+1]-P[a+1],P[d+2]-P[a+2]),l3=hyp(P[d]-P[b],P[d+1]-P[b+1],P[d+2]-P[b+2]),k=Math.min(60,Math.ceil(Math.max(l1,l2,l3)/.2));for(let s=0;s<=k;s++)for(let t=0;t<=k-s;t++){const u=s/k,v=t/k,w=1-u-v,x=((P[a]*w+P[b]*u+P[d]*v)-cx[0])/c|0,y=((P[a+1]*w+P[b+1]*u+P[d+1]*v)-cx[1])/c|0,z=((P[a+2]*w+P[b+2]*u+P[d+2]*v)-cx[2])/c|0;if(x>=0&&y>=0&&z>=0&&x<X&&y<Y&&z<Z)O[x+X*(y+Y*z)]|=bit;}}}
  const D=[];for(let i=0;i<40;i++){const y=1-2*(i+.5)/40,r=Math.sqrt(1-y*y),a=i*2.39996;D.push([Math.cos(a)*r,y,Math.sin(a)*r,y>0?1:.42]);}const V=[1,2.1,3.3,4.7,6.3,8.2,10.5,13.5,17,21,26,32,40];
  for(const m of ms){const g=m.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,A=g.attributes.aA.array;for(let i=0,j=0;i<P.length;i+=3,j+=4){const nx=N[i]/127,ny=N[i+1]/127,nz=N[i+2]/127,x=(P[i]-cx[0])/c+nx*1.5,y=(P[i+1]-cx[1])/c+ny*1.5,z=(P[i+2]-cx[2])/c+nz*1.5;let s=0,t=0;for(const d of D){const k=d[0]*nx+d[1]*ny+d[2]*nz;if(k<.12)continue;const p=k*d[3];t+=p;let q=1;for(let h=0;h<13;h++){const a=x+d[0]*V[h]|0,b=y+d[1]*V[h]|0,e=z+d[2]*V[h]|0;if(a<0||b<0||e<0||a>=X||b>=Y||e>=Z)break;if(O[a+X*(b+Y*e)]){q=h<9?h*.045:.5;break;}}s+=q*p;raios++;}A[j+3]=clamp((t?s/t:1)*1.06+.05,.06,1)*255;}g.attributes.aA.needsUpdate=true;}return{O,X,Y,Z,cx,c,raios};};

/* ================= VOLUME ================= campo de distância → malha (surface nets); f<0 é pedra */
export const volume=(f,a,b,st)=>{const[X,Y,Z]=[0,1,2].map(i=>Math.ceil((b[i]-a[i])/st)+1),D=new Float32Array(X*Y*Z),XY=X*Y;let n=0;for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)D[n++]=f(a[0]+i*st,a[1]+j*st,a[2]+k*st,i,k);
  const O=[0,1,X,X+1,XY,XY+1,XY+X,XY+X+1],vi=new Int32Array(X*Y*Z).fill(-1),P=[],I=[],v=new Float32Array(8);for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0,q=X*(j+Y*k);i<X-1;i++,q++){let s=0;for(let p=0;p<8;p++)if((v[p]=D[q+O[p]])<0)s++;if(s===0||s===8)continue;let x=0,y=0,z=0,m=0;for(let p=0;p<8;p++)for(let b_=1;b_<8;b_<<=1){const r=p|b_;if(r===p||(v[p]<0)===(v[r]<0))continue;const t=v[p]/(v[p]-v[r]);x+=(p&1)+(b_===1?t:0);y+=(p>>1&1)+(b_===2?t:0);z+=(p>>2&1)+(b_===4?t:0);m++;}vi[q]=P.length;P.push([a[0]+(i+x/m)*st,a[1]+(j+y/m)*st,a[2]+(k+z/m)*st]);}
  const Qd=(p,q,r,s,o)=>{if(p<0||q<0||r<0||s<0)return;o?I.push(p,q,r,p,r,s):I.push(p,r,q,p,s,r);};for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const q=i+X*(j+Y*k),o=D[q]<0;if(o!==D[q+1]<0)Qd(vi[q-X-XY],vi[q-XY],vi[q],vi[q-X],o);if(o!==D[q+X]<0)Qd(vi[q-1-XY],vi[q-1],vi[q],vi[q-XY],o);if(o!==D[q+XY]<0)Qd(vi[q-1-X],vi[q-X],vi[q],vi[q-1],o);}return[P,I];};
