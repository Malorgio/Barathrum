/* Kit de peças do concept de Hrafnvik. Metro. X ao longo do fiorde, Z+ água, y sobre a água.
   Base de instâncias herdada do concept de Sete Selos; materiais novos: foto CC0 do jogo (Poly Haven) quebrada por ruído, desgaste por posição no mundo. */
import * as T from '../../../three.module.js';
export {T};
export const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const R=rnd(1066);export const r_=(a=0,b=1)=>a+(b-a)*R();
export const GL=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;
/* ganchos do tempo real (trecho/): ruído barato, oclusão, névoa, janela de corte. Vazios, o concept fica igual */
export const CFG={gl:null,tx:'',oc:'',fim:'',u:{},janela:null};
export const VEUS={};export const TX=`uniform sampler2D tMad,tRoc,tGra,tTer,tPed,tCas;
vec3 fo(sampler2D t,vec2 u){vec2 w=mat2(.80,.60,-.60,.80)*u*.613+.37;float k=smoothstep(.38,.62,vn(vec3(u*.9,7.)));return k<.01?texture2D(t,u).rgb:k>.99?texture2D(t,w).rgb:mix(texture2D(t,u).rgb,texture2D(t,w).rgb,k);}
vec3 tri(sampler2D t,vec3 p,vec3 a,float s){a=pow(a,vec3(3.));a/=a.x+a.y+a.z;vec3 c=vec3(0.);if(a.x>.04)c+=a.x*fo(t,p.zy*s);if(a.y>.04)c+=a.y*fo(t,p.xz*s);if(a.z>.04)c+=a.z*fo(t,p.xy*s);return c;}
float lu(vec3 c){return dot(c,vec3(.33));}
/* rocha de fiorde: gnaisse em bandas deitadas, fenda em pé, escorrido de água */
vec3 rocha(vec3 p,vec3 n,out float H,out float mol){vec3 a=abs(n);float r=lu(tri(tRoc,p,a,.11)),r2=lu(tri(tRoc,p+9.,a,.62));float ba=fb(vec3(p.x*.018,p.y*.16+fb(p*.02)*7.+fb(p*.09)*1.4,p.z*.018));vec3 c=mix(vec3(.135,.137,.138),vec3(.225,.219,.206),smoothstep(.30,.70,ba))*(.75+.5*vn(p*vec3(.4,.9,.4)));
 c*=.52+5.2*r+3.*r2;c*=.72+.55*fb(p*vec3(.05,.03,.05));float fe=fb(vec3(p.x*.17,p.y*.022,p.z*.17)+5.);fe=smoothstep(.022,.0,abs(fe-.5))*(1.-a.y);c*=1.-.22*fe;float ve=fb(vec3(p.x*.55,p.y*.02,p.z*.55));mol=smoothstep(.52,.68,ve)*(1.-a.y);c*=1.-.62*mol;c=mix(c,vec3(.20,.205,.17)*(.7+.6*r2*8.),smoothstep(.6,.72,fb(p*.7+3.))*.28);H=r*.8+r2*.14-fe*.03;return c;}`;
/* madeira: x local é o comprimento da peça */
const MAD=(claro,escuro,ex='')=>`vec2 mu=UVM==1?vU:(abs(vNL.y)>.7?vL.zx:(abs(vNL.z)>.7?vL.yx:vL.zy*4.));vec2 q=vec2(mu.x*1.7+vR*7.3,mu.y*.52+vR*13.7);vec3 f=texture2D(tMad,q).rgb;float g=lu(f)*6.4;float fi=vn(vec3(mu.x*70.,mu.y*2.2,vR*50.));
 c=mix(${escuro},${claro},clamp(g*.62*(.55+.8*vR)+.12*(fi-.5),0.,1.));c*=.72+.5*fb(vP*1.7);H=g*.006+fi*.0016;${ex}`;
export const MATS={
 /* cada pixel só calcula o que mostra: os pesos vêm antes das fotos */
 chao:{r:.96,cor:1,g:`float sl=vNW.y;float a=fb(vP*.05),b=fb(vP*.33),d=fb(vP*1.9);float ty=smoothstep(.30,.70,vC.y+(d-.5)*.7),kp=smoothstep(.35,.65,vC.x+(d-.5)*.5),s=smoothstep(.87,.72,sl+.16*(b-.5));vec3 gr=vec3(0.),te=vec3(0.),pe=vec3(0.),ro=vec3(0.);float Hr=0.,mo=0.,lp=0.;bool so=s<.995,mt_=so&&kp<.995;
   if(mt_&&ty<.995){gr=fo(tGra,vP.xz*.23);gr=mix(vec3(lu(gr)),gr,.62)*vec3(.46,.50,.30);gr=mix(gr,vec3(.17,.125,.062)*(.5+2.2*lu(gr)*2.),smoothstep(.42,.64,a)*.75);gr*=.5+.95*b;}
   if(mt_&&ty>.005){te=fo(tTer,vP.xz*.36);te=mix(vec3(lu(te)),te,.45)*vec3(.62,.54,.44)*(.6+.8*b);}
   if(s>.005)ro=rocha(vP,vNW,Hr,mo);
   c=mix(gr,te,ty);H=d*.03;rg=.98;
   if(so&&kp>.005){pe=fo(tPed,vP.xz*.34);lp=lu(pe);pe=mix(vec3(lp),pe,.35)*vec3(.40,.405,.41)*(.55+.8*b);}c=mix(c,pe,kp);H=mix(H,lp*.05,kp);
   float po=smoothstep(.56,.66,fb(vP*.42+31.))*max(kp,smoothstep(.4,.8,vC.y));c*=1.-.45*po;rg=mix(mix(.95,.72,kp),.34,po);
   c=mix(c,ro,s);H=mix(H,Hr,s);rg=mix(rg,mix(.86,.34,mo),s);
   float ma=smoothstep(1.5,.2,vP.y);c*=1.-.68*ma;c=mix(c,vec3(.035,.042,.018),ma*.5*smoothstep(.4,.6,d));rg=mix(rg,.62,ma);`},
 pedra:{r:.92,g:`vec3 an2=abs(vNW);float r=lu(tri(tRoc,vP+vR*30.,an2,.55));float t=fb(vP*1.4+vR*20.);c=mix(vec3(.145,.147,.15),vec3(.33,.315,.285),vR)*(.45+7.5*r)*(.65+.7*t);float mu=smoothstep(.50,.72,fb(vP*1.9)+.30*max(vNW.y,0.)-.05);c=mix(c,vec3(.075,.085,.034)*(.6+.9*vn(vP*40.)),mu*.72);float ma=smoothstep(1.7,.4,vP.y);c*=1.-.6*ma;rg=mix(.92,.3,ma);H=r*.10+t*.01;`},
 alcatrao:{r:.62,g:MAD('vec3(.135,.088,.055)','vec3(.020,.0145,.011)',`float es=smoothstep(.45,.7,fb(vec3(vP.x*3.,vP.y*.3,vP.z*3.)));c*=.62+.7*es;rg=mix(.42,.80,es);`)},
 cinza:{r:.93,g:MAD('vec3(.30,.275,.235)','vec3(.062,.054,.045)',`float ma=smoothstep(1.4,.3,vP.y);c=mix(c*(1.-.6*ma),vec3(.03,.04,.016),ma*.45);rg=mix(.93,.35,ma);`)},
 pinho:{r:.86,g:MAD('vec3(.46,.31,.165)','vec3(.17,.10,.052)')},
 casca:{r:.97,g:`vec2 mu=vec2(atan(vL.z,vL.y)*.35,vL.x*.42+vR*9.);vec3 f=texture2D(tCas,mu).rgb;c=mix(vec3(lu(f)),f,.4)*vec3(.44,.40,.36)*(.6+.8*vR);float ma=smoothstep(1.3,.2,vP.y);c*=1.-.68*ma;rg=mix(.97,.3,ma);H=lu(f)*.05;`},
 topo:{r:.9,g:`float d=length(vU-.5);c=mix(vec3(.36,.25,.14),vec3(.20,.13,.07),.5+.5*sin(d*95.+vR*20.))*(.6+.6*fb(vP*3.));H=0.;`},
 escama:{r:.7,g:`float ve=vn(vec3(vL.x*60.,vL.y*3.,vR*40.));c=mix(vec3(.028,.021,.016),vec3(.115,.082,.056),vR*vR)*(.6+.7*ve);c=mix(c,vec3(.15,.14,.125),step(.93,vR)*.7);c*=.6+.8*fb(vP*.8);rg=mix(.45,.85,vR);H=ve*.003;`},
 turfa:{r:1,g:`vec3 f=tri(tGra,vP,abs(vNW),.45);float a=fb(vP*.6);c=mix(vec3(lu(f)),f,.6)*vec3(.42,.47,.26)*(.4+.9*a);c=mix(c,vec3(.085,.055,.032)*(.5+lu(f)*2.),smoothstep(.62,.35,vNW.y));H=lu(f)*.08+a*.05;`},
 capim:{r:1,cor:1,dupla:1,g:`float k=vU.y;float s=fb(vP*.45+5.);c=mix(vec3(.060,.068,.026),mix(vec3(.125,.145,.050),vec3(.25,.195,.095),smoothstep(.40,.66,s+(vR-.5)*.35)),k)*(.7+.6*vR);H=0.;`},
 pano:{r:.97,cor:1,dupla:1,g:`float tr=sin(vU.x*900.)*sin(vU.y*900.);c=vC*(.55+.7*fb(vP*1.3+vR*9.))*(.94+.06*tr);c=mix(c,vec3(lu(c))*1.1,.3*fb(vP*.8+4.));H=fb(vP*3.)*.01;`},
 corda:{r:1,g:`c=vec3(.20,.155,.10)*(.55+.6*vn(vP*vec3(50.)))*(.6+.6*vR);H=0.;`},
 ferro:{r:.62,m:.7,g:`c=vec3(.085,.08,.078)*(.7+.6*fb(vP*6.));c=mix(c,vec3(.20,.10,.055),smoothstep(.52,.7,fb(vP*5.+8.))*.7);H=vn(vP*24.)*.004;`},
 osso:{r:.8,g:`c=vec3(.50,.45,.36)*(.6+.6*fb(vP*5.+vR*20.));H=0.;`},
 peixe:{r:.75,g:`c=mix(vec3(.24,.19,.125),vec3(.42,.36,.26),vR)*(.6+.7*fb(vP*9.));H=0.;`},
 runa:{r:.8,g:`c=vec3(.23,.045,.032)*(.5+.9*fb(vP*4.));H=0.;`},
 opaco:{r:.95,cor:1,g:`c=mix(vec3(lu(vC)),vC,.42)*vec3(.62,.58,.54)*(.55+.4*fb(vP*5.));H=0.;`},
 riacho:{r:.12,g:`float a=fb(vec3(vP.x*2.,vP.y*2.,vP.z*2.));c=mix(vec3(.012,.016,.017),vec3(.30,.33,.34),smoothstep(.56,.72,a));H=a*.05;`},
 breu:{r:1,g:`c=vec3(.007,.006,.005);H=0.;`},
 brilho:{r:.4,g:`c=vec3(0.);H=0.;`},
};
const uT={};export async function fotos(d='../../../assets/textures/'){const l=new T.TextureLoader();const w=async(k,f)=>{const t=await l.loadAsync(d+f);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;uT[k]={value:t};};
 await Promise.all([w('tMad','madeira_diff.jpg'),w('tRoc','megalito_diff.jpg'),w('tGra','forrest_ground_01_diff.jpg'),w('tTer','brown_mud_leaves_01_diff.jpg'),w('tPed','cobblestone_floor_04_diff.jpg'),w('tCas','bark_brown_02_diff.jpg')]);}
const _m={};
export function mat(k,op={}){const id=k+(op.uv?'uv':'');if(_m[id])return _m[id];const D=MATS[k],m=new T.MeshStandardMaterial({roughness:D.r,metalness:D.m||0,side:D.dupla||op.dupla?T.DoubleSide:T.FrontSide});if(k==='brilho'){m.emissive.setRGB(1,.42,.13);m.emissiveIntensity=9;}
 m.name=k;m.defines={UVM:op.uv?1:0};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,uT,CFG.u);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   varying vec3 vP,vNW,vNL,vL,vC;varying float vR;varying vec2 vU;attribute float aR;attribute vec3 aC;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   mat4 W=modelMatrix;
   #ifdef USE_INSTANCING
   W=modelMatrix*instanceMatrix;
   #endif
   vP=(W*vec4(position,1.)).xyz;vNW=normalize(mat3(W)*normal);vNL=normal;vL=position*vec3(length(W[0].xyz),length(W[1].xyz),length(W[2].xyz));vR=aR;vC=aC;vU=uv;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vP,vNW,vNL,vL,vC;varying float vR;varying vec2 vU;${CFG.gl||GL}${TX}${CFG.tx||''}
   float gH,gR,gM;`).replace('#include <map_fragment>',`vec3 c=vec3(.5);float H=0.,rg=roughness,mt=metalness;{${D.g}}diffuseColor.rgb=max(c,vec3(.0015));gH=H;gR=rg;gM=mt;`).replace('#include <aomap_fragment>',CFG.oc).replace('#include <tonemapping_fragment>',CFG.fim+'\n#include <tonemapping_fragment>').replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
   .replace('#include <normal_fragment_maps>',`{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);float a=dFdx(gH),b=dFdy(gH);float lim=length(dx)+length(dy);a=clamp(a,-lim*.6,lim*.6);b=clamp(b,-lim*.6,lim*.6);normal=normalize(abs(de)*normal+sign(de)*(a*r1+b*r2));}`);};
 m.customProgramCacheKey=()=>id;return _m[id]=m;}
/* ---- véu: fumaça, espuma e queda d'água. Cada quadro sorteia quais pontos existem; a soma dos quadros vira transparência e movimento ---- */
export const SEM={value:0},LV={value:new T.Vector3(.5,.55,.6)};
export const veu=(k,f)=>_m[k]||((VEUS[k]=f),_m[k]=new T.ShaderMaterial({name:'veu',side:T.DoubleSide,transparent:!!CFG.gl,depthWrite:!CFG.gl,uniforms:{s:SEM,lv:LV,...CFG.u},vertexShader:`varying vec2 v;varying vec3 p;varying float r;attribute float aR;void main(){v=uv;r=aR;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 v;varying vec3 p;varying float r;uniform float s;uniform vec3 lv;${CFG.gl||GL}void main(){float d;vec3 c;${f}${CFG.gl?`gl_FragColor=vec4(veste(c,p),clamp(d,0.,1.)*${k==='fumo'?'.30':k==='nevoa'?'.55':'1.'});return;`:''}if(d<h1(gl_FragCoord.xy+fract(s)*913.7))discard;gl_FragColor=vec4(c,1.);}`}));
export const QUEDA_=()=>veu('queda',`float a=fb(vec3(v.x*9.+r*30.,v.y*.16-s*.35,r*9.)),b=vn(vec3(v.x*38.,v.y*.7-s*1.3,r*20.));float e=smoothstep(0.,.22,v.x)*smoothstep(1.,.78,v.x);d=e*(.25+.75*smoothstep(.36,.62,a*.7+b*.35))*.85;c=lv*(.55+.75*b);`);
export const NEVOA_=()=>veu('nevoa',`vec2 q=v-.5;float e=smoothstep(.5,.05,length(q));d=e*smoothstep(.32,.8,fb(vec3(v*3.+r*40.,s*.15)))*.95;c=lv*.95;`);
export const FUMO_=()=>veu('fumo',`float w=.10+.30*v.y;float x=(v.x-.5)+(fb(vec3(v.y*2.6+r*30.,1.,s*.05))-.5)*.55*v.y;float e=smoothstep(w,0.,abs(x));d=e*smoothstep(1.,.35,v.y)*smoothstep(0.,.03,v.y)*(.25+.75*fb(vec3(v.x*5.,v.y*7.+r*20.,s*.12)))*.75;c=lv*.62;`);
/* ================= JUNTAR ================= */
export const raiz=new T.Group();const L=new Map(),M4=T.Matrix4,Q=new T.Quaternion(),E_=new T.Euler();
export const tr=(x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0)=>new M4().compose(V(x,y,z),Q.setFromEuler(E_.set(rx,ry,rz,'YXZ')).clone(),V(sx,sy,sz));
let pai=null;export const sob=(m,f)=>{const a=pai;pai=a?a.clone().multiply(m):m;f();pai=a;};export const mundoDe=(x,y,z)=>{const v=V(x,y,z);return pai?v.applyMatrix4(pai):v;};
export function poe(g,mk,m,cor=null,r=null){if(pai)m=pai.clone().multiply(m);if(CFG.janela&&!CFG.janela(m.elements,g))return;const mt=typeof mk==='string'?mat(mk):mk,k=g.uuid+mt.uuid;let q=L.get(k);if(!q)L.set(k,q={g,mt,m:[],r:[],c:[]});q.m.push(m);q.r.push(r??r_());if(cor)q.c.push(...cor);else q.c.push(1,1,1);}
export const CENSO={};
export function fecha(){for(const q of L.values()){const g=q.g.clone();if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));const nt=(g.index?g.index.count:g.attributes.position.count)/3*q.m.length;CENSO[q.mt.name]=(CENSO[q.mt.name]||0)+nt;
  /* corta em blocos de 64 m para a câmera descartar o que não vê */
  const B=new Map();q.m.forEach((m,i)=>{const e=m.elements,k=q.m.length<40?'t':Math.floor(e[12]/64)+','+Math.floor(e[14]/64);if(!B.has(k))B.set(k,[]);B.get(k).push(i);});
  for(const id of B.values()){const h=B.size>1?g.clone():g,o=new T.InstancedMesh(h,q.mt,id.length);id.forEach((i,j)=>o.setMatrixAt(j,q.m[i]));h.setAttribute('aR',new T.InstancedBufferAttribute(Float32Array.from(id,i=>q.r[i]),1));if(!h.attributes.aC){const c=new Float32Array(id.length*3);id.forEach((i,j)=>{c[j*3]=q.c[i*3];c[j*3+1]=q.c[i*3+1];c[j*3+2]=q.c[i*3+2];});h.setAttribute('aC',new T.InstancedBufferAttribute(c,3));}
   o.computeBoundingSphere();o.castShadow=q.mt.name!=='veu'&&q.mt.name!=='brilho';o.receiveShadow=true;raiz.add(o);}}L.clear();}
/* ================= PEÇAS ================= */
const _g={};export const memo=(k,f)=>_g[k]||(_g[k]=f());
export const malha=(P,I,U)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(U)g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;};
export const junta=gs=>{let P=[],N=[],U=[],I=[],b=0;for(const g of gs){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));U.push(u?u.getX(i):0,u?u.getY(i):0);}if(g.index)for(const i of g.index.array)I.push(b+i);else for(let i=0;i<p.count;i++)I.push(b+i);b+=p.count;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g;};
/* peça de madeira lavrada à mão: quina quebrada, face que ondula; comprimento em x, 1 m, escala pela matriz */
const VAR=5;const lavra=i=>memo('lav'+i,()=>{const q=rnd(i*77+5),S=6,P=[],I=[],pr=[[-.5,-.38],[-.38,-.5],[.38,-.5],[.5,-.38],[.5,.38],[.38,.5],[-.38,.5],[-.5,.38]];const fl=[...Array(8)].map(()=>[...Array(S+1)].map(()=>1+(q()-.5)*.12));
  for(let f=0;f<8;f++)for(let s=0;s<=S;s++)for(const e of[f,(f+1)%8])P.push(s/S-.5+(s%S?0:(q()-.5)*.004),pr[e][0]*fl[e][s],pr[e][1]*fl[e][s]);
  for(let f=0;f<8;f++)for(let s=0;s<S;s++){const a=(f*(S+1)+s)*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}
  for(const s of[0,S]){const b=P.length/3;for(let e=0;e<8;e++)P.push(s/S-.5,pr[e][0]*fl[e][s],pr[e][1]*fl[e][s]);for(let e=1;e<7;e++)s?I.push(b,b+e+1,b+e):I.push(b,b+e,b+e+1);}
  const g=malha(P,I);g.userData.t='viga';return g;});
/* confere e vira a face para fora uma vez */
const fora=g=>{if(g.userData.ok)return g;const p=g.attributes.position,n=g.attributes.normal;let s=0;for(let i=0;i<p.count;i++)s+=n.getY(i)*p.getY(i)+n.getZ(i)*p.getZ(i);if(s<0){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t;}g.computeVertexNormals();}g.userData.ok=1;return g;};
/* tábua: caixa simples, para o que é fino e muito repetido */
export const cubo=memo('cubo',()=>new T.BoxGeometry(1,1,1));
export const viga=()=>fora(lavra(r_(0,VAR)|0));
const DX=V(1,0,0);
/* peça entre dois pontos: a largura em y (h) e z (w); vira = giro em torno do próprio eixo */
export function entre(a,b,h,w,mk,g=null,vira=0,cor=null,r=null){const A=V(...a),B=V(...b),d=B.clone().sub(A),l=d.length();if(l<.001)return;d.normalize();const up=Math.abs(d.y)>.98?V(0,0,1):V(0,1,0),z=V(0,0,0).crossVectors(d,up).normalize(),y=V(0,0,0).crossVectors(z,d);const m=new M4().makeBasis(d,y,z);if(vira)m.multiply(new M4().makeRotationX(vira));m.setPosition(A.add(B).multiplyScalar(.5));m.multiply(new M4().makeScale(l,h,w));poe(g||viga(),mk,m,cor,r);}
/* tronco roliço, com tortura e conicidade */
const tora_=i=>memo('tora'+i,()=>{const q=rnd(i*31+9),S=7,N=9,P=[],I=[];const wx=[...Array(S+1)].map(()=>(q()-.5)*.16),wz=[...Array(S+1)].map(()=>(q()-.5)*.16);for(let s=0;s<=S;s++)for(let k=0;k<=N;k++){const a=k/N*6.2832,ra=.5*(1.06-.14*s/S)*(1+.05*Math.sin(a*3+s));P.push(s/S-.5,Math.cos(a)*ra+wx[s],Math.sin(a)*ra+wz[s]);}for(let s=0;s<S;s++)for(let k=0;k<N;k++){const a=s*(N+1)+k,b=a+N+1;I.push(a,a+1,b,b,a+1,b+1);}
  for(const s of[0,S]){const b=P.length/3;for(let k=0;k<N;k++){const o=(s*(N+1)+k)*3;P.push(P[o],P[o+1],P[o+2]);}for(let k=1;k<N-1;k++)s?I.push(b,b+k,b+k+1):I.push(b,b+k+1,b+k);}const g=malha(P,I);g.userData.t='tora';return g;});
export const tora=()=>fora(tora_(r_(0,4)|0));
export const poste=(x,y0,y1,z,d,mk='alcatrao',inx=0,inz=0)=>entre([x-inx,y0,z-inz],[x+inx,y1,z+inz],d,d,mk,tora());
export const mastro=(x,y0,y1,z,w,mk='alcatrao')=>entre([x,y0,z],[x,y1,z],w,w,mk);
/* pedra solta: bola amassada de faces largas, achatada, várias formas */
export const pedra_=i=>memo('ped'+i,()=>{const q=rnd(i*131+3),g=new T.BoxGeometry(1,1,1,2,2,2),p=g.attributes.position,h={};const tx=(q()-.5)*.22,tz=(q()-.5)*.22;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),key=[x,y,z].map(c=>c.toFixed(2)).join();const f=h[key]||(h[key]=[(q()-.5)*.13,(q()-.5)*.13,(q()-.5)*.13]);const c=(Math.abs(x)>.4)+(Math.abs(y)>.4)+(Math.abs(z)>.4),s=c===3?.83:c===2?.93:1;p.setXYZ(k,(x*s+f[0]+tx*y)*.80,(y*s+f[1])*.80,(z*s+f[2]+tz*y)*.80);}
  const n=g.toNonIndexed();n.computeVertexNormals();const M=new Map(),v=V(0,0,0),P=n.attributes.position,N=n.attributes.normal,ky=j=>[P.getX(j),P.getY(j),P.getZ(j)].map(c=>c.toFixed(3)).join();for(let j=0;j<P.count;j++){const o=M.get(ky(j))||V(0,0,0);o.add(v.fromBufferAttribute(N,j));M.set(ky(j),o);}for(let j=0;j<P.count;j++){const o=M.get(ky(j)).clone().normalize().multiplyScalar(.45).add(v.fromBufferAttribute(N,j)).normalize();N.setXYZ(j,o.x,o.y,o.z);}return n;});
export const rocha1=i=>memo('roc'+i,()=>{const q=rnd(i*131+3),g=new T.IcosahedronGeometry(.5,1).toNonIndexed(),p=g.attributes.position,h={};for(let k=0;k<p.count;k++){const key=[p.getX(k),p.getY(k),p.getZ(k)].map(c=>c.toFixed(3)).join();const f=h[key]||(h[key]=.78+q()*.36);p.setXYZ(k,p.getX(k)*f,p.getY(k)*f,p.getZ(k)*f);}g.computeVertexNormals();return g;});
export const pedra=(x,y,z,w,h,d,ry=0,mk='pedra')=>poe(pedra_(r_(0,9)|0),mk,tr(x,y,z,ry,w*1.35,h*1.35,d*1.35,r_(-.07,.07),r_(-.07,.07)));
export const tubo=(pts,r,n=40,k=6,fecho=false)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),fecho),n,r,k,fecho);
export const torno=(pts,n=16)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
/* corda com barriga entre dois pontos */
export function corda(a,b,bar=.4,r=.02){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2-bar,(a[2]+b[2])/2];poe(tubo([a,[mix(a[0],m[0],.5),mix(a[1],m[1],.62),mix(a[2],m[2],.5)],m,[mix(b[0],m[0],.5),mix(b[1],m[1],.62),mix(b[2],m[2],.5)],b],r,14,5),'corda',tr(0,0,0));}
/* ---- entalhe nórdico: animal em fita que se cruza, em relevo sobre o plano xy, dentro de w × h ---- */
export function laco(w,h,voltas=3,esp=.05,semente=1){return memo('laco'+[w,h,voltas,esp,semente],()=>{const gs=[];for(let f=0;f<2;f++){const P=[];const n=voltas*10;for(let i=0;i<=n;i++){const t=i/n,a=t*voltas*Math.PI+(f?Math.PI:0),x=Math.sin(a)*w*.38*(1-.25*Math.sin(t*3+semente)),y=t*h*.94+h*.03+Math.sin(a*2)*h*.02;P.push(V(x,y,Math.cos(a*2+(f?1.6:0))*esp*.55));}const g=new T.TubeGeometry(new T.CatmullRomCurve3(P),n*4,esp,6,false);const p=g.attributes.position;/* engrossa no meio, afina na cauda */const nn=n*4+1;for(let i=0;i<nn;i++){let cx=0,cy=0,cz=0;for(let k=0;k<6;k++){cx+=p.getX(i*7+k);cy+=p.getY(i*7+k);cz+=p.getZ(i*7+k);}cx/=6;cy/=6;cz/=6;const s=.55+1.0*Math.sin(Math.min(1,i/nn*1.15)*Math.PI);for(let k=0;k<7;k++)p.setXYZ(i*7+k,cx+(p.getX(i*7+k)-cx)*s,cy+(p.getY(i*7+k)-cy)*s,(cz+(p.getZ(i*7+k)-cz)*s)*.8);}g.computeVertexNormals();gs.push(g);
   /* gavinhas */for(let i=0;i<voltas;i++){const t=(i+.5)/voltas,s=(i+f)%2?1:-1,x=s*w*.30,y=t*h;gs.push(tubo([[x*.2,y-.05*h,0],[x*.9,y,.01],[x*1.35,y+.05*h,.01],[x*1.2,y+.09*h,0],[x*.95,y+.07*h,0]],esp*.55,12,5));}}return junta(gs);});}
/* cabeça de fera em tábua grossa: pescoço que sobe e se curva, focinho, boca entreaberta, crista. Aponta para +x, base em 0 */
export const fera=memo('fera',()=>{const s=new T.Shape();s.moveTo(-.16,-.1);s.bezierCurveTo(-.10,.35,-.05,.62,.10,.92);s.bezierCurveTo(.18,1.10,.30,1.22,.46,1.26);s.bezierCurveTo(.40,1.32,.36,1.38,.37,1.46);s.bezierCurveTo(.47,1.40,.56,1.36,.66,1.33);s.bezierCurveTo(.80,1.30,.92,1.24,1.02,1.12);s.bezierCurveTo(1.09,1.10,1.12,1.03,1.08,.98);s.bezierCurveTo(.98,1.02,.90,1.05,.80,1.04);s.bezierCurveTo(.88,.98,.96,.93,1.00,.85);s.bezierCurveTo(.90,.86,.76,.90,.66,.90);s.bezierCurveTo(.50,.84,.40,.70,.34,.50);s.bezierCurveTo(.28,.28,.22,.10,.22,-.1);s.closePath();const o=new T.Path();o.absellipse(.60,1.17,.035,.025,0,6.283);s.holes.push(o);
  const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelThickness:.045,bevelSize:.035,bevelOffset:-.02,bevelSegments:3,curveSegments:10});g.translate(0,0,-.035);const G=[g];
  /* juba em três cachos */for(const[x,y,k]of[[-.02,.55,1],[.08,.84,1.05],[.26,1.10,.9]]){const P=[];for(let i=0;i<=14;i++){const a=i/14*4.4,r=.13*k*(1-i/19);P.push([x-.10*k-Math.cos(a)*r+.02,y+Math.sin(a)*r,0]);}G.push(tubo(P,.026,22,6));}return junta(G);});
/* ---- casco trincado ---- */
export const forma=(L_,B,D,op={})=>{const pe=op.pe??2.4,sob_=op.sobe??1.5,quil=op.quilha??.5;return{L:L_,meia:t=>B/2*Math.pow(Math.max(0,1-Math.pow(Math.abs(t),pe)),.8)+.03,borda:t=>D+sob_*Math.pow(Math.abs(t),3.2),fundo:t=>quil*Math.pow(Math.abs(t),5)*2.2};};
export const secao=(F,t,s,la,in_=0)=>{const hb=F.meia(t),y0=F.fundo(t),y1=F.borda(t),a=s*Math.PI/2;const fx=Math.pow(Math.sin(a),.85),fy=1-Math.pow(Math.cos(a),1.25)*(1-.0)-0;return[t*F.L/2*(1+.035*s),mix(y0,y1,.18*s+.82*fy),la*Math.max(.01,(hb-in_)*fx)];};
export function casco(F,op={}){const n=op.fiadas??9,ate=op.ate??n,E=26;const gs=[];for(const la of[-1,1])for(let k=0;k<ate;k++){const t0=op.t0?op.t0(k,la):-1,t1=op.t1?op.t1(k,la):1;for(const lad of[0,1]){const P=[],I=[],U=[];for(let i=0;i<=E;i++){const t=mix(t0,t1,i/E);for(const j of[0,1]){const s=(k+j*1.12)/n,q=secao(F,t,Math.min(s,1.0),la,lad*.035+(j?-.028:0));P.push(q[0],q[1],q[2]);U.push(j*.24+k*.31,t*F.L/2);}}for(let i=0;i<E;i++){const a=i*2;(la>0)!==!!lad?I.push(a,a+1,a+2,a+1,a+3,a+2):I.push(a,a+2,a+1,a+1,a+2,a+3);}gs.push(malha(P,I,U));}}return junta(gs);}
export function esqueleto(F,mk,op={}){const n=op.n??22;for(let i=1;i<n;i++){const t=mix(-1,1,i/n)*.93,P=[];for(let k=-8;k<=8;k++){const q=secao(F,t,Math.min(1,Math.abs(k)/8*(op.alto??1.03)),k<0?-1:1,.06);P.push([q[0],q[1]+.04,q[2]]);}const g=tubo(P,op.r??.055,24,5);poe(g,mk,tr(0,0,0));if(op.banco&&i%2){const q=secao(F,t,.72,1,.08);poe(cubo,mk,tr(q[0],q[1],0,Math.PI/2,q[2]*2,.045,.24));}}}
export function quilha(F,mk,op={}){const P=[],sobe=op.sobe??1.2;for(let i=0;i<=20;i++){const t=mix(-1,1,i/20);P.push([t*F.L/2,F.fundo(t)-.08,0]);}const y=F.borda(1),x=F.L/2;const pr=op.proa??1;P.push([x*1.035,mix(F.fundo(1),y,.6),0],[x*1.05+.1,y+.3,0],[x*1.05+.12*sobe,y+sobe*pr,0]);P.unshift([-x*1.05-.12*sobe,y+sobe*(op.popa??1),0],[-x*1.05-.1,y+.3,0],[-x*1.035,mix(F.fundo(1),y,.6),0]);poe(tubo(P,op.r??.10,90,6),mk,tr(0,0,0));}
/* ---- telhas de madeira em um pano de quatro cantos: a,b no beiral; c,d em cima (d sobre a) ---- */
const esc_=memo('escama',()=>{const s=new T.Shape();s.moveTo(-.5,.5);s.lineTo(.5,.5);s.lineTo(.5,-.18);s.lineTo(.22,-.42);s.lineTo(0,-.5);s.lineTo(-.22,-.42);s.lineTo(-.5,-.18);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g;});
export function escamas(a,b,c,d,lw=.24,lp=.30,mk='escama'){const A=V(...a),B=V(...b),C=V(...c),D=V(...d),h=(A.distanceTo(D)+B.distanceTo(C))/2,n=Math.max(1,Math.round(h/lp));const x=B.clone().sub(A).normalize(),yv=D.clone().add(C).sub(A).sub(B),z=V(0,0,0).crossVectors(x,yv).normalize(),y=V(0,0,0).crossVectors(z,x);const m=new M4(),e=V(0,0,0);
  /* forro embaixo */poe(malha([...a,...b,...c,...d],[0,1,2,0,2,3],[0,0,1,0,1,1,0,1]),mat('alcatrao',{uv:1,dupla:1}),tr(0,0,0));
  for(let j=0;j<n;j++){const t=j/n,p=A.clone().lerp(D,t),q=B.clone().lerp(C,t),l=p.distanceTo(q),k=Math.max(1,Math.round(l/lw)),w=l/k,tz=.075+r_(0,.02);for(let i=0;i<k;i++){const u=(i+.5+(j%2?.0:.0))/k;e.copy(p).lerp(q,u).addScaledVector(y,lp*.52+r_(-.02,.02)).addScaledVector(z,.035);m.makeBasis(x,y,z);m.setPosition(e);m.multiply(tr(0,0,0,0,w*.96,lp*1.45,.028,-tz,r_(-.02,.02)));poe(esc_,mk,m.clone());}}}
/* ---- tufo de capim ---- */
export const tufo=i=>memo('tufo'+i,()=>{const q=rnd(i*17+1),P=[],U=[],I=[];for(let k=0;k<9;k++){const a=q()*6.283,ra=q()*.16,x=Math.cos(a)*ra,z=Math.sin(a)*ra,h=.6+q()*.55,b=q()*6.283,dx=Math.cos(b)*h*.42,dz=Math.sin(b)*h*.42,w=.022+q()*.018,c=q()*6.283,wx=Math.cos(c)*w,wz=Math.sin(c)*w,o=P.length/3;P.push(x-wx,0,z-wz,x+wx,0,z+wz,x+dx*.35-wx*.7,h*.6,z+dz*.35-wz*.7,x+dx*.35+wx*.7,h*.6,z+dz*.35+wz*.7,x+dx,h*.95,z+dz);U.push(0,0,1,0,0,.6,1,.6,.5,1);I.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4);}const g=malha(P,I,U),n=g.attributes.normal;for(let k=0;k<n.count;k++)n.setXYZ(k,0,1,0);return g;});
/* pano pendurado ou estendido */
export function pano(a,b,c,d,cor,bar=.3){const n=12,P=[],I=[],U=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const s=i/n,t=j/n,f=q=>mix(mix(a[q],b[q],s),mix(d[q],c[q],s),t);P.push(f(0),f(1)-bar*4*s*(1-s)*(.35+.65*4*t*(1-t))*.7+Math.sin(s*17+t*3)*.015,f(2)+Math.sin(s*11)*.02);U.push(s,t);}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i;I.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2);}poe(malha(P,I,U),'pano',tr(0,0,0),cor);}
/* ================= ACERVO ================= */
export const AC={};
export async function acervo(url){const b=await(await fetch(url)).arrayBuffer(),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o0=4+n;const C=(K,r)=>new K(b.slice(o0+r[0],o0+r[0]+r[1]));
 const tx=async(r,png,srgb)=>{if(!r)return null;const t=new T.Texture(await createImageBitmap(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])],{type:png?'image/png':'image/jpeg'}),{premultiplyAlpha:'none'}));t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t;};
 for(const q of h){const pt=[];for(const p of q.pt){const g=new T.BufferGeometry(),N_=C(Int8Array,p.n),nf=new Float32Array(N_.length);for(let i=0;i<nf.length;i++)nf[i]=N_[i]/127;g.setAttribute('position',new T.BufferAttribute(C(Float32Array,p.p),3));g.setAttribute('normal',new T.BufferAttribute(nf,3));g.setAttribute('uv',new T.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new T.BufferAttribute(C(Uint32Array,p.i),1));
   const m=new T.MeshStandardMaterial({map:await tx(p.d,p.al,1),normalMap:await tx(p.nm),roughness:.85,alphaTest:p.al?.4:0,side:p.al||q.id==='navio'?T.DoubleSide:T.FrontSide});m.name=q.id+':'+p.mat;pt.push({g,m,mat:p.mat,grupo:p.g});}AC[q.id]={pt,mi:q.mi,ma:q.ma};}}
export function gira(id,m){const q=AC[id],B=new T.Box3();for(const p of q.pt){p.g.applyMatrix4(m);p.g.computeBoundingBox();B.union(p.g.boundingBox);}q.B=B;}
export {M4,L,uT};
