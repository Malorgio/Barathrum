/* A carne dos fantasmas: o corpo só existe onde a névoa passa. Uma passada grava a profundidade, a outra pinta; assim não se vê o avesso por dentro. */
import {THREE,U} from '../../chefes/corpo.js';
const RU=`float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float vn3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+1.),f.x),f.y),f.z);}`;
/* uma figura: de = quanta névoa (0..1), so = quanto já se desfez, ra = rasgo da lâmina (mundo + raio), pe = altura em que as pernas somem */
export const figura=()=>({uDe:{value:.6},uSo:{value:0},uRa:{value:new THREE.Vector4(0,-9,0,0)},uPe:{value:.62},uOr:{value:new THREE.Vector3()},uAl:{value:1}});
export const LUA={dir:{value:new THREE.Vector3(-.5,.75,.35)},cor:{value:new THREE.Color(.6,.7,.8)},ceu:{value:new THREE.Color(.3,.34,.38)},luz:{value:new THREE.Vector4(0,-9,0,0)}};
export const nevoeira=(F,{tom=[1,1,1],foto=null,sarja=null,capa=0,ferro=0,al}={})=>{const uni={...F,uT:U.t,uNev:U.nev,uDens:U.dens,uLd:LUA.dir,uLc:LUA.cor,uLs:LUA.ceu,uLz:LUA.luz,uTom:{value:new THREE.Color(...tom)},uFo:{value:foto},uTr:{value:sarja}};if(al)uni.uAl=al;
  const faz=pre=>new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:!!pre,colorWrite:!pre,side:capa?THREE.DoubleSide:THREE.FrontSide,defines:{...(pre?{PRE:1}:{}),...(foto?{FOTO:1}:{}),...(sarja?{TRAMA:1}:{}),...(capa?{CAPA:1}:{}),...(ferro?{FERRO:1}:{})},
   vertexShader:`attribute vec4 aC,aE;
#ifdef CAPA
attribute vec3 aB;
#endif
varying vec3 vW,vN,vB;varying vec4 vE;varying float vO;
#include <common>
#include <skinning_pars_vertex>
void main(){vE=aE;vO=aC.y;
#include <skinbase_vertex>
#include <beginnormal_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#ifdef CAPA
vB=aB;
#else
vB=position;
#endif
#include <skinning_vertex>
vN=normalize(mat3(modelMatrix)*objectNormal);vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`uniform float uDe,uSo,uPe,uAl,uT,uDens;uniform vec4 uRa,uLz;uniform vec3 uOr,uNev,uLd,uLc,uLs,uTom;uniform sampler2D uFo,uTr;varying vec3 vW,vN,vB;varying vec4 vE;varying float vO;${RU}
void main(){vec3 p=vW-uOr;float h=p.y;
 vec3 q=p*vec3(2.5,1.7,2.5)+vec3(0.,-uT*.23,uT*.10);float a=vn3(q),b=vn3(q*2.7+vec3(3.,-uT*.35,1.)),c=vn3(q*7.1+vec3(0.,-uT*.6,5.));float nu=a*.55+b*.30+c*.15;
 /* de baixo para cima: a perna se perde no chão */float pe=smoothstep(uPe-.42,uPe+.30,h+.34*(nu-.5));
 float d=uDe*1.66*(.60+1.05*(nu-.30))*mix(.08,1.,pe)*mix(.80,1.12,smoothstep(.7,1.5,h));
 /* desfazer: a névoa abre em flocos, primeiro embaixo */float so=uSo*1.5-.30*clamp(h/1.8,0.,1.);d*=smoothstep(-.02,.20,nu+.12-so);
 /* corte: a lâmina abre um vão que fecha sozinho */float r=length(vW-uRa.xyz)+.14*(b-.5);if(uRa.w>0.)d*=smoothstep(uRa.w*.75,uRa.w*1.25,r);
 if(d*uAl<.035)discard;
#ifdef PRE
 gl_FragColor=vec4(0.);
#else
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 v=normalize(cameraPosition-vW);
 vec3 cc=uTom;float ao=vO;
#ifdef TRAMA
 vec3 w=pow(abs(N),vec3(4.));w/=w.x+w.y+w.z;
#ifdef CAPA
w=vec3(0.,0.,1.);
#endif
float tr=dot(texture2D(uTr,vB.xy*10.).rgb*w.z+texture2D(uTr,vB.zy*10.).rgb*w.x+texture2D(uTr,vB.xz*10.).rgb*w.y,vec3(.33));cc*=.70+.62*tr;
 float do_=1.-abs(vn3(vec3(vB.x*26.,vB.y*6.,vB.z*26.))*2.-1.);cc*=.62+.62*do_;N=normalize(N+.55*(vec3(vn3(vB*vec3(30.,7.,30.)),.5,vn3(vB*vec3(30.,7.,30.)+9.))-.5));
#endif
#ifdef FOTO
 {vec3 fo=texture2D(uFo,vE.xy).rgb;float l=dot(fo,vec3(.35,.5,.15));cc*=.20+1.25*l;ao=pow(ao,1.5);}
#endif
 float nl=clamp(dot(N,uLd)*.62+.38,0.,1.),f=1.-abs(dot(N,v)),lb=0.;vec3 L=uLs*(.55+.45*N.y)+uLc*nl*nl;
 {vec3 k=uLz.xyz-vW;float e=dot(k,k);lb=uLz.w*clamp(dot(N,k)/sqrt(e+1e-4)*.6+.4,0.,1.)/(1.+e*3.2);}
#ifdef FERRO
 {vec3 hv=normalize(v+uLd);L+=uLc*pow(max(dot(N,hv),0.),40.)*2.2;cc*=.7+.6*vn3(vB*60.);}
#endif
 vec3 o=cc*L*mix(.22,1.,ao)+cc*vec3(1.,.62,.27)*lb*ao;
 /* beira: a névoa engrossa onde o olhar passa rente */float bo=pow(f,2.4);o=mix(o,uNev*1.45+uLc*.10,bo*.50);
 float dd=clamp(d*(.90+.45*bo),0.,.96)*uAl;
 float ff=1.-exp(-length(vW-cameraPosition)*uDens);o=mix(o,uNev,ff*ff*.35+ff*.65);gl_FragColor=vec4(o,dd);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
#endif
}`});return[faz(1),faz(0)];};
/* veste uma malha com as duas passadas */
export const veste=(m,[p,c])=>{m.material=c;m.renderOrder=3;m.castShadow=m.receiveShadow=false;const k=m.isSkinnedMesh?new THREE.SkinnedMesh(m.geometry,p):new THREE.Mesh(m.geometry,p);if(m.isSkinnedMesh)k.bind(m.skeleton,m.bindMatrix);k.frustumCulled=false;k.renderOrder=2;k.name='fundo';m.add(k);if(m.isSkinnedMesh){/* filho sem deslocamento: acompanha a malha */k.matrixAutoUpdate=false;}return k;};
