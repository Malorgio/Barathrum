/* Kit de peças do concept de Sete Selos. Unidade: metro. x = u (de quem chega para dentro), z = v (+ à direita), y = altura sobre H0.
   Cada material é calculado por peça e por posição no mundo: nenhuma foto repetida. */
import * as T from '../../../three.module.js';
export {T};
export const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const R=rnd(7707);export const r_=(a=0,b=1)=>a+(b-a)*R();
/* ================= MATERIAIS ================= */
export const GL=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
/* pedra ou tijolo assentado: devolve a peça (id), a distância até a junta e a relevância da junta */
vec4 fiada(vec2 q,float l,float a,float j,float var){float r=floor(q.y/a);float o=h1(vec2(r,3.7))*l;float x=(q.x+o)/l;float c=floor(x),fx=fract(x);
  float w=var*(h1(vec2(c,r))-.5),w2=var*(h1(vec2(c+1.,r))-.5);float dl=(fx-w)*l,dr=(1.+w2-fx)*l;if(dl<0.){c-=1.;dl=-dl;}else if(dr<0.){c+=1.;dr=-dr;}
  float dy=min(fract(q.y/a),1.-fract(q.y/a))*a;float d=min(min(abs(dl),abs(dr)),dy);return vec4(c,r,smoothstep(j*.35,j*.85,d),d);}`;
export const MATS={
 /* tijolo romano: fino, junta larga, fiada mestra a cada metro e meio, remendo de outra época */
 tijolo:{r:.94,g:`vec2 q=SQ;float rem=step(.585,fb(vec3(floor(q/vec2(1.3,.86)),3.)*.31+5.));vec4 f=fiada(q+rem*3.,mix(.30,.24,rem),mix(.078,.095,rem),.03,.35);float me=step(mod(q.y,1.56),.078);
   float k=h1(f.xy+7.);vec3 b=mix(vec3(.40,.17,.095),vec3(.56,.30,.17),k);b=mix(b,vec3(.60,.40,.24),step(.86,k));b=mix(b,vec3(.17,.09,.075),step(.93,h1(f.yx+2.)));b=mix(b,vec3(.47,.29,.19)*(.8+.4*k),rem);b=mix(b,vec3(.57,.36,.22),me*.6);
   b*=.8+.4*vn(vP*23.);vec3 m=vec3(.46,.41,.34)*(.75+.5*vn(vP*31.));c=mix(m,b,f.z);H=f.z*.012+vn(vP*40.)*.004+k*.004;`},
 /* travertino em blocos, para embasamento e muros de arrimo */
 bloco:{r:.9,g:`vec2 q=SQ;vec4 f=fiada(q,1.25,.56,.016,.3);float k=h1(f.xy);c=mix(vec3(.47,.42,.34),vec3(.63,.57,.46),k);float ve=fb(vec3(q.x*1.2,q.y*9.,k*20.));c*=.72+.5*ve;c*=1.-.35*smoothstep(.62,.72,vn(vec3(q.x*7.,q.y*34.,k*9.)));c=mix(c*.42,c,f.z);H=f.z*.014+ve*.006;`},
 /* embasamento de pedra bruta; no concept usa a mesma conta do bloco */
 rustico:{r:.95,g:`vec4 f=fiada(SQ,.8,.4,.03,.4);c=mix(vec3(.40,.36,.29),vec3(.55,.5,.40),h1(f.xy))*(.7+.5*fb(vP*3.));c=mix(c*.45,c,f.z);H=f.z*.03+fb(vP*5.)*.01;`},
 /* degrau: pedra comprida, só a junta de topo; o pé clareia a quina */
 degrau:{r:.82,g:`float fi=floor(vP.y*7.+.5);float x=vP.z+h1(vec2(fi,4.))*1.7;float k=h1(vec2(floor(x/1.7),fi)),j=min(fract(x/1.7),1.-fract(x/1.7))*1.7;c=mix(vec3(.50,.455,.375),vec3(.65,.595,.49),k)*(.78+.4*fb(vec3(vP.x*5.,vP.y*9.,vP.z*1.3)));float jt=smoothstep(.006,.016,j);c*=mix(.4,1.,jt);H=jt*.008+vn(vP*26.)*.002;`},
 /* a mesma pedra, quando a peça já é geometria */
 pedra:{r:.86,g:`float ve=fb(vec3(vP.x*2.,vP.y*7.,vP.z*2.)+vR*30.);c=mix(vec3(.50,.45,.365),vec3(.66,.60,.49),vR);c*=.74+.48*ve;c*=1.-.3*smoothstep(.64,.74,vn(vP*vec3(9.,30.,9.)));H=ve*.007+vn(vP*28.)*.003;`},
 marmore:{r:.5,g:`vec3 p=vP*1.5+vR*40.;float w=fb(p+fb(p*1.7)*1.8);float ve=1.-smoothstep(0.,.07,abs(w-.47));c=mix(vec3(.60,.565,.49),vec3(.71,.675,.60),fb(p*.8));c=mix(c,vec3(.32,.31,.30),ve*.55);c*=.86+.2*vn(vP*19.);H=vn(vP*34.)*.0016+ve*.0008;rg=mix(.42,.7,fb(vP*2.));`},
 porfiro:{r:.42,g:`float s=vn(vP*70.);c=vec3(.165,.072,.068)*(.75+.5*fb(vP*2.+vR*9.));c=mix(c,vec3(.52,.36,.32),step(.8,s)*.7);H=0.;`},
 granito:{r:.55,g:`float s=vn(vP*55.),s2=vn(vP*90.+4.);c=vec3(.33,.32,.31)*(.8+.4*fb(vP*1.4+vR*30.));c=mix(c,vec3(.55,.53,.5),step(.7,s)*.7);c=mix(c,vec3(.1),step(.76,s2)*.7);H=s*.0012;`},
 basalto:{r:.72,g:`c=vec3(.115,.115,.12)*(.7+.7*fb(vP*3.+vR*30.));c*=.8+.4*vR;H=vn(vP*16.)*.005;`},
 /* telha de barro: tom por peça; peça nova denuncia o conserto; musgo do lado do norte (-v) */
 telha:{r:.93,g:`c=mix(vec3(.36,.165,.095),vec3(.55,.29,.165),vR);c=mix(c,vec3(.66,.34,.18),step(.955,vR));c=mix(c,vec3(.24,.15,.115),step(vR,.09));c*=.72+.5*fb(vP*5.+vR*30.);float mu=smoothstep(.5,.72,fb(vP*1.1+3.)+.16*(-vNW.z));c=mix(c,vec3(.17,.175,.09)*(.7+.6*vn(vP*30.)),mu*.65);H=vn(vP*30.)*.004;`},
 /* barro cozido: vaso, ânfora e aduela de tijolo */
 barro:{r:.93,g:`c=mix(vec3(.36,.165,.095),vec3(.55,.29,.165),vR);c=mix(c,vec3(.66,.34,.18),step(.955,vR));c=mix(c,vec3(.24,.15,.115),step(vR,.09));c*=.72+.5*fb(vP*5.+vR*30.);float mu=.0*smoothstep(.5,.72,fb(vP*1.1+3.)+.16*(-vNW.z));c=mix(c,vec3(.17,.175,.09)*(.7+.6*vn(vP*30.)),mu*.65);H=vn(vP*30.)*.004;`},
 chumbo:{r:.62,m:.35,g:`float ve=fb(vP*1.3+vR*9.);c=mix(vec3(.20,.225,.24),vec3(.36,.385,.39),ve);float es=fb(vec3(vP.x*5.,vP.y*.5,vP.z*5.));c=mix(c,vec3(.52,.53,.50),smoothstep(.55,.75,es)*.5);H=ve*.01;rg=.5+.3*ve;`},
 bronze:{r:.42,m:.85,g:`float pt=smoothstep(.46,.66,fb(vP*4.+vR*20.)+.12*(1.-abs(vNW.y)));c=mix(vec3(.40,.25,.11),vec3(.56,.38,.17),vn(vP*9.));c=mix(c,vec3(.13,.21,.17),pt*.75);mt=mix(.9,.25,pt);rg=mix(.36,.8,pt);H=vn(vP*24.)*.002;`},
 ferro:{r:.62,m:.7,g:`c=vec3(.10,.093,.088)*(.7+.6*fb(vP*6.));c=mix(c,vec3(.23,.11,.06),smoothstep(.56,.7,fb(vP*5.+8.))*.6);H=vn(vP*24.)*.004;`},
 madeira:{r:.88,g:`vec3 p=vL*vec3(.9,16.,16.)+vR*50.;float ve=fb(p);c=mix(vec3(.115,.07,.042),vec3(.30,.195,.115),ve)*(.7+.6*vR);c*=1.-.6*smoothstep(.66,.72,vn(vL*vec3(.6,30.,30.)+vR*70.));H=ve*.007;`},
 /* reboco velho, ocre ou vermelho, que cai e mostra o tijolo */
 reboco:{r:.95,g:`vec2 q=SQ;float ca=fb(vP*.55+vR*20.)+.22*smoothstep(1.6,0.,vP.y-vB);vec4 f=fiada(q,.29,.08,.028,.35);float k=h1(f.xy);vec3 ti=mix(vec3(.38,.18,.105),vec3(.53,.31,.19),k);ti=mix(vec3(.42,.37,.30),ti,f.z);
   vec3 rb=vC*(.72+.5*fb(vP*1.3))*(.9+.2*vn(vP*17.));float t=smoothstep(.60,.63,ca);c=mix(rb,ti,t);H=mix(.02+vn(vP*9.)*.004,f.z*.01,t);`,cor:1},
 pano:{r:.96,g:`float tr=sin(vP.x*420.)*sin(vP.y*420.);c=vC*(.66+.6*fb(vP*1.7+vR*9.))*(.93+.07*tr);c=mix(c,vec3(dot(c,vec3(.33)))*1.25,.35*fb(vP*.9+4.));H=fb(vP*3.)*.01;`,cor:1},
 /* calçada de basalto em polígonos, com sulco de roda no meio (vC.x = quanto a roda passou) */
 calcada:{r:.8,g:`vec2 q=vP.xz*1.55;vec2 n=floor(q),f=fract(q);float a=9.,b=9.;vec2 id=n;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=vec2(h1(n+g),h1(n.yx+g.yx+9.))*.72+.14;float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}
   float ed=smoothstep(.03,.13,b-a),k=h1(id+3.);c=mix(vec3(.15,.148,.15),vec3(.27,.26,.245),k)*(.75+.5*fb(vP*4.));c=mix(vec3(.13,.11,.085)*(.7+.6*vn(vP*22.)),c,ed);c=mix(c,c*1.35+.02,vC.x*.6);rg=mix(.86,.5,vC.x*ed);H=ed*.022*(1.-.4*vC.x)+k*.005+vn(vP*14.)*.004;`,cor:1},
 terra:{r:1,g:`float a=fb(vP*.35),b=fb(vP*2.6);c=mix(vec3(.20,.165,.115),vec3(.15,.165,.085),smoothstep(.42,.6,a));c=mix(c,vec3(.235,.195,.145),vC.x*.9);float lo=smoothstep(120.,235.,length(vP.xz-vec2(10.,0.)));vec3 mo=mix(vec3(.085,.095,.055),vec3(.17,.15,.085),smoothstep(.4,.62,fb(vP*.02)));c=mix(c,mo*(.8+.5*fb(vP*.11)),lo);c*=.6+.8*b;H=b*.05;`,cor:1},
 /* encosta longe: mato escuro no que é deitado, rocha no que é em pé */
 monte:{r:1,g:`float a=fb(vP*.02),b=fb(vP*.11),s=smoothstep(.93,.70,vNW.y+.12*(b-.5));c=mix(vec3(.085,.095,.055),vec3(.17,.15,.085),smoothstep(.4,.62,a));c=mix(c,vec3(.25,.22,.185)*(.6+.7*fb(vP*vec3(.05,.35,.05))),s);c*=.55+.9*b;H=0.;`},
 agua:{r:.06,m:.0,g:`c=vec3(.012,.018,.018);H=fb(vP*vec3(3.,1.,3.))*.02;rg=.05;`},
 cera:{r:.4,g:`c=vec3(.25,.035,.028)*(.7+.6*fb(vP*6.));H=fb(vP*8.)*.004;`},
 opaco:{r:.95,g:`c=vC*(.8+.4*fb(vP*5.));H=0.;`,cor:1},
 breu:{r:1,g:`c=vec3(.012,.010,.009);H=0.;`},
};
/* sujeira com causa: fuligem perto do fogo, umidade perto do aqueduto; [x,y,z,raio,tipo] tipo 0 fuligem, 1 água */
export const MANCHAS=[];const uM={value:[]},uN={value:0};export const fechaManchas=()=>{uM.value=[];for(let i=0;i<40;i++){const m=MANCHAS[i]||[0,-999,0,.01];uM.value.push(new T.Vector4(m[0],m[1],m[2],m[4]?-m[3]:m[3]));}uN.value=Math.min(40,MANCHAS.length);};
const _m={};
export function mat(k,op={}){const id=k+JSON.stringify(op);if(_m[id])return _m[id];const D=MATS[k],m=new T.MeshStandardMaterial({roughness:D.r,metalness:D.m||0,side:op.dupla||k==='pano'?T.DoubleSide:T.FrontSide,map:op.map||null});
 m.name=k;m.defines={UVM:op.uv?1:0,VC:D.cor?1:0};
 m.onBeforeCompile=s=>{s.uniforms.uM=uM;s.uniforms.uN=uN;
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   varying vec3 vP,vNW,vL,vC;varying float vR,vB;varying vec2 vU;attribute float aR;attribute vec3 aC;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   mat4 W=modelMatrix;
   #ifdef USE_INSTANCING
   W=modelMatrix*instanceMatrix;
   #endif
   vP=(W*vec4(position,1.)).xyz;vNW=normalize(mat3(W)*normal);vL=position*vec3(length(W[0].xyz),length(W[1].xyz),length(W[2].xyz));vR=aR;vC=aC;vB=W[3].y;vU=uv;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vP,vNW,vL,vC;varying float vR,vB;varying vec2 vU;uniform vec4 uM[40];uniform int uN;${GL}
   float gH,gR,gM;`).replace('#include <map_fragment>',`vec3 c=vec3(.5);float H=0.,rg=roughness,mt=metalness;vec3 an=abs(vNW);
   vec2 SQ=UVM==1?vU:(an.y>.75?vP.xz:(an.x>an.z?vP.zy:vP.xy));
   {${D.g}}
   ${op.map?'c=texture2D(map,vMapUv).rgb*(.8+.4*fb(vP*1.2));{vec3 l3=vec3(.33);H=dot(c,l3)*.004;rg=mix(.75,.34,smoothstep(.1,.35,dot(c,l3)));}':''}
   /* escorrido, poeira no alto da peça e as manchas com causa */
   float es=fb(vec3(vP.x*2.6,vP.y*.22,vP.z*2.6));c*=mix(1.,.76+.24*smoothstep(.34,.6,es),${k==='agua'||k==='pano'?'0.':'1.-smoothstep(.5,.9,an.y)'});
   for(int i=0;i<40;i++){if(i>=uN)break;vec4 M=uM[i];float rr=abs(M.w),d=length((vP-M.xyz)*vec3(1.,M.w>0.?.45:.5,1.))/rr;if(d<1.){float f=(1.-d)*(.55+.9*fb(vP*2.2));if(M.w>0.)c*=1.-.82*clamp(f*1.3,0.,1.);else{c=mix(c*.55,vec3(.09,.115,.05),smoothstep(.45,.75,fb(vP*3.))*clamp(f*1.6,0.,1.));rg=mix(rg,.28,clamp(f*1.4,0.,1.));}}}
   diffuseColor.rgb=c;gH=H;gR=rg;gM=mt;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
   .replace('#include <normal_fragment_maps>',`{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);float a=dFdx(gH),b=dFdy(gH);float lim=length(dx)+length(dy);a=clamp(a,-lim*.6,lim*.6);b=clamp(b,-lim*.6,lim*.6);normal=normalize(abs(de)*normal+sign(de)*(a*r1+b*r2)*${op.map?'1.':'1.25'});}`);};
 m.customProgramCacheKey=()=>id.replace(/"map".*/,'map');return _m[id]=m;}
/* ================= JUNTAR: peça igual vira instância ================= */
export const raiz=new T.Group();
/* leve: o trecho jogável troca a telha longe do beiral por capa comprida; o concept não usa */export const MODO={leve:false,serve:null,raso:false/* sem chanfro: a cidade dentro do jogo */};
export const pega=()=>{const a=[...L.values()];L.clear();return a;};
const L=new Map(),M4=T.Matrix4,Q=new T.Quaternion(),E_=new T.Euler();
export const tr=(x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0)=>new M4().compose(V(x,y,z),Q.setFromEuler(E_.set(rx,ry,rz,'YXZ')).clone(),V(sx,sy,sz));
let pai=null;export const sob=(m,f)=>{const a=pai;pai=a?a.clone().multiply(m):m;f();pai=a;};
export function poe(g,mk,m,cor=null,r=null){if(pai)m=pai.clone().multiply(m);if(MODO.serve&&!MODO.serve(g,m))return;const mt=typeof mk==='string'?mat(mk):mk,k=g.uuid+mt.uuid;let q=L.get(k);if(!q)L.set(k,q={g,mt,m:[],r:[],c:[]});q.m.push(m);q.r.push(r??r_());if(cor)q.c.push(...cor);else q.c.push(1,1,1);}
export function fecha(){fechaManchas();for(const q of L.values()){const g=q.g.clone();if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));const o=new T.InstancedMesh(g,q.mt,q.m.length);q.m.forEach((m,i)=>o.setMatrixAt(i,m));g.setAttribute('aR',new T.InstancedBufferAttribute(new Float32Array(q.r),1));if(!g.attributes.aC)g.setAttribute('aC',new T.InstancedBufferAttribute(new Float32Array(q.c),3));
   o.computeBoundingSphere();o.castShadow=q.mt.name!=='agua'&&q.mt.name!=='jato';o.receiveShadow=true;o.userData.n=q.m.length;raiz.add(o);}L.clear();}
/* ================= PEÇAS ================= */
const _g={},memo=(k,f)=>_g[k]||(_g[k]=f());
const junta=gs=>{let P=[],N=[],U=[],I=[],b=0;for(const g0 of gs){const g=g0,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));U.push(u?u.getX(i):0,u?u.getY(i):0);}if(g.index)for(const i of g.index.array)I.push(b+i);else for(let i=0;i<p.count;i++)I.push(b+i);b+=p.count;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g;};
/* bloco de canto quebrado: chanfro irregular, 44 triângulos, em caixa unitária de medida real */
export const bloco=(w,h,d,ch=.015)=>MODO.raso||MODO.leve&&Math.min(w,h,d)<.3?caixa(w,h,d):memo('b'+[w,h,d,ch].map(q=>q.toFixed(3)),()=>{const s=new T.Shape(),x=w/2-ch,y=h/2-ch;s.moveTo(-x,-h/2);s.lineTo(x,-h/2);s.lineTo(w/2,-y);s.lineTo(w/2,y);s.lineTo(x,h/2);s.lineTo(-x,h/2);s.lineTo(-w/2,y);s.lineTo(-w/2,-y);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d-2*ch,bevelEnabled:true,bevelThickness:ch,bevelSize:ch,bevelOffset:-ch,bevelSegments:1,curveSegments:1});g.translate(0,0,-(d-2*ch)/2);return g;});
export const caixa=(w,h,d)=>memo('c'+[w,h,d].map(q=>q.toFixed(3)),()=>new T.BoxGeometry(w,h,d));
export const cx=(mk,x0,x1,y0,y1,z0,z1,cor,r)=>poe(caixa(1,1,1),mk,tr((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,0,x1-x0,y1-y0,z1-z0),cor,r);
const torno=(pts,n=24)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
/* coluna: plinto, base ática (dois toros e a escócia), fuste com êntase e astrágalo */
const base_=(r)=>memo('ba'+r.toFixed(3),()=>{const p=[];const arc=(cx_,cy,ra,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);p.push([cx_+Math.cos(a)*ra,cy+Math.sin(a)*ra]);}};
  p.push([0,.24*r]);p.push([1.18*r,.24*r]);arc(1.18*r,.42*r,.18*r,-Math.PI/2,Math.PI/2,MODO.leve?4:7);p.push([1.16*r,.64*r]);for(let i=0,k=MODO.leve?2:5;i<=k;i++){const t=i/k;p.push([mix(1.14,1.08,t)*r-Math.sin(t*Math.PI)*.10*r,mix(.66,.86,t)*r]);}arc(1.08*r,.97*r,.11*r,-Math.PI/2,Math.PI/2,MODO.leve?3:6);p.push([1.04*r,1.12*r]);p.push([1.0*r,1.2*r]);
  const b=new T.BoxGeometry(2.72*r,.26*r,2.72*r);b.translate(0,.13*r,0);return junta([torno(p,MODO.leve?18:28),b]);});
const fuste=(r,h,can)=>memo('fu'+[r,h,can],()=>{const n=can?96:26,m=9,P=[],N=[],U=[],I=[];const ra=t=>r*(1-.155*Math.pow(clamp((t-.3)/.7,0,1),1.75))*(t<.025?1.05:t>.985?1.06:t>.965?1.0:1);const ts=[0,.012,.026,.16,.32,.48,.64,.8,.95,.966,.978,.986,1];
  for(const t of ts)for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;let k=1;if(can&&t>.02&&t<.96){const f=(i%4)/4;k=1-.075*Math.sin(f*Math.PI);}const q=ra(t)*k;P.push(Math.cos(a)*q,t*h,Math.sin(a)*q);U.push(a*r,t*h);}
  for(let j=0;j<ts.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,b,b+1,a+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const no=g.attributes.normal;for(let j=0;j<ts.length;j++){const a=j*(n+1),b=a+n;for(const c of['X','Y','Z']){const s=(no['get'+c](a)+no['get'+c](b))/2;no['set'+c](a,s);no['set'+c](b,s);}}return g;});
export const AC={};
/* capitel do acervo, medido pelo raio do fuste */
export const ALT_CAP=2.35;
export function coluna(x,y,z,h,r,op={}){const mf=op.fuste||'marmore',hb=1.2*r,hc=(op.cap==='jonico'?1.15:ALT_CAP)*r;poe(base_(r),op.base||'marmore',tr(x,y,z));poe(fuste(r,+(h-hb-hc).toFixed(3),op.can?1:0),mf,tr(x,y+hb,z,r_(0,6.28)));
  if(op.cap!==0){const q=AC[op.cap||'capitel'];if(q)for(const p of q.pt){const w=op.cap==='jonico'?2.9*r:3.05*r;const s=w/q.w;poe(p.g,p.m,tr(x,y+h-hc,z,op.ry||0,s,hc/q.h,s));}}}
/* arco aduela por aduela, no plano xy, centro na nascença; devolve nada, assenta tudo */
const aduela=(ri,re,d,a)=>memo('ad'+[ri,re,d,a].map(q=>q.toFixed(3)),()=>{const s=new T.Shape(),f=.012/ri;const p=(r,t)=>[Math.sin(t)*r,Math.cos(t)*r];const n=3;for(let i=0;i<=n;i++){const q=p(re,mix(-a/2+f,a/2-f,i/n));i?s.lineTo(...q):s.moveTo(...q);}for(let i=0;i<=n;i++)s.lineTo(...p(ri,mix(a/2-f,-a/2+f,i/n)));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d-.02,bevelEnabled:!MODO.raso,bevelThickness:.01,bevelSize:.008,bevelOffset:-.008,bevelSegments:1,curveSegments:1});g.translate(0,0,-(d-.02)/2);return g;});
export function arco(m,ri,esp,d,n,mk='pedra',op={}){const a=Math.PI/n;sob(m,()=>{for(let k=0;k<n;k++){const t=-Math.PI/2+(k+.5)*a,fe=n%2&&k===(n-1)/2&&op.fecho;poe(aduela(ri,ri+esp*(fe?1.28:1),d+(fe?.08:0),a),mk,tr(0,0,r_(-.006,.006),0,1,1,1,0,-t));}});}
/* parede no plano xy com vãos em arco: [cx, base, raio, altura até a nascença] ou retos [cx,base,meia largura,altura,1] */
export function parede(m,w,h,d,vaos,mk){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h);s.lineTo(w/2,h);s.lineTo(w/2,0);
  const ch=vaos.filter(v=>v[1]<=0).sort((a,b)=>b[0]-a[0]);for(const v of ch){s.lineTo(v[0]+v[2],0);s.lineTo(v[0]+v[2],v[3]);if(!v[4])for(let i=1;i<18;i++){const a=i/18*Math.PI;s.lineTo(v[0]+Math.cos(a)*v[2],v[3]+Math.sin(a)*v[2]);}s.lineTo(v[0]-v[2],v[3]);s.lineTo(v[0]-v[2],0);}s.closePath();
  for(const v of vaos.filter(v=>v[1]>0)){const p=new T.Path();p.moveTo(v[0]-v[2],v[1]);p.lineTo(v[0]+v[2],v[1]);p.lineTo(v[0]+v[2],v[1]+v[3]);if(!v[4])for(let i=1;i<18;i++){const a=i/18*Math.PI;p.lineTo(v[0]+Math.cos(a)*v[2],v[1]+v[3]+Math.sin(a)*v[2]);}p.lineTo(v[0]-v[2],v[1]+v[3]);p.closePath();s.holes.push(p);}
  const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:1});g.translate(0,0,-d/2);poe(g,mk,m,parede.cor,parede.r);}
/* telhado de duas ou uma água, telha a telha: canal chato e capa, cumeeira e beiral com antefixo.
   m: origem no meio do beiral; x ao longo da cumeeira, z sobe a água, inclinação em rad */
const capa=memo('capa',()=>{const g=new T.CylinderGeometry(.085,.105,.5,7,1,true,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);return g;}),capaL=memo('capaL',()=>{const g=new T.CylinderGeometry(.095,.095,1,5,1,true,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);return g;}),canalL=memo('canalL',()=>{const g=new T.PlaneGeometry(.40,.5);g.rotateX(-Math.PI/2);return g;}),capaB=memo('capaB',()=>{const g=new T.CylinderGeometry(.085,.105,.5,4,1,true,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);return g;}),canal=memo('canal',()=>{const g=junta([new T.BoxGeometry(.40,.028,.5),(()=>{const b=new T.BoxGeometry(.03,.05,.5);b.translate(-.185,.03,0);return b;})(),(()=>{const b=new T.BoxGeometry(.03,.05,.5);b.translate(.185,.03,0);return b;})()]);return g;}),cume=memo('cume',()=>{const g=new T.CylinderGeometry(.16,.18,.6,9,1,true,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);g.rotateY(Math.PI/2);return g;});
export function agua(m,w,l,inc,op={}){const nx=Math.max(1,Math.round(w/.42)),px=w/nx,nl=Math.max(1,Math.round(l/.43)),pl=l/nl;sob(m.clone().multiply(tr(0,0,0,0,1,1,1,-inc)),()=>{poe(caixa(1,1,1),'madeira',tr(0,-.09,l/2,0,w,.09,l));
   if(MODO.leve&&nl>2){poe(caixa(1,1,1),'telha',tr(0,.01,(l+2*pl)/2,0,w,.03,l-2*pl),null,.5);for(let i=1;i<nx;i++)poe(capaL,'telha',tr(-w/2+i*px,.05,(l+2*pl)/2,0,1,1,l-2*pl));}
   for(let i=0;i<nx;i++)for(let j=0;j<(MODO.leve?Math.min(2,nl):nl);j++){const x=-w/2+(i+.5)*px,z=(j+.5)*pl,q=r_();poe(MODO.leve?canalL:canal,'telha',tr(x,.02+r_(0,.012),z,r_(-.012,.012),px/.42,1,1,-.05),null,q);if(i)poe(MODO.leve?capaB:capa,'telha',tr(x-px/2,.055+r_(0,.012),z,r_(-.03,.03),1,1,1,-.05));}
   if(op.calha!==0){poe(memo('calha',()=>{const g=new T.CylinderGeometry(.11,.11,1,8,1,true,-Math.PI/2,Math.PI);g.rotateZ(Math.PI/2);g.rotateX(Math.PI/2);return g;}),mat('telha',{dupla:1}),tr(0,-.02,-.12,0,w,1,1),null,.2);}});}
export function telhado2(cx_,y,cz,w,d,ry,inc,op={}){const b=op.beiral??.55,l=(d/2+b)/Math.cos(inc),hy=(d/2)*Math.tan(inc);sob(tr(cx_,y,cz,ry),()=>{agua(tr(0,-b*Math.tan(inc),-d/2-b),w+(op.oit??.5),l,inc,op);agua(tr(0,-b*Math.tan(inc),d/2+b,Math.PI),w+(op.oit??.5),l,inc,op);const n=Math.round((w+.5)/.52);for(let i=0;i<n;i++)poe(cume,'telha',tr(-(w+.5)/2+(i+.5)*(w+.5)/n,hy+.07,0,r_(-.02,.02)));});return hy;}
/* balaustrada: pedestal, balaústre torneado e corrimão polido */
const bal=memo('bal',()=>torno([[.07,0],[.085,.03],[.06,.07],[.045,.12],[.075,.22],[.088,.31],[.07,.4],[.042,.52],[.05,.58],[.075,.61],[.075,.66]],10));
const balL=memo('balL',()=>torno([[.08,0],[.05,.11],[.088,.31],[.042,.53],[.075,.66]],8));
export function balaustrada(x0,z0,y0,x1,z1,y1,op={}){const l=Math.hypot(x1-x0,z1-z0),ry=-Math.atan2(z1-z0,x1-x0),n=Math.max(1,Math.round(l/.3)),inc=Math.atan2(y1-y0,l);for(let i=0;i<n;i++){const t=(i+.5)/n;if(r_()<.02)continue;poe(MODO.leve?balL:bal,'marmore',tr(mix(x0,x1,t),mix(y0,y1,t)+.17,mix(z0,z1,t)));}
  const s=l/Math.cos(inc);poe(caixa(1,.17,.3),'pedra',tr((x0+x1)/2,(y0+y1)/2+.085,(z0+z1)/2,ry,s,1,1,0,inc));poe(bloco(1,.15,.36),'marmore',tr((x0+x1)/2,(y0+y1)/2+.9,(z0+z1)/2,ry,s,1,1,0,inc));if(op.p!==0)for(const[x,y,z]of[[x0,y0,z0],[x1,y1,z1]])pedestal(x,y,z,.5,1.08);}
export function pedestal(x,y,z,w,h,ry=0,mk='marmore'){poe(bloco(w*1.22,.12,w*1.22),mk,tr(x,y+.06,z,ry));poe(bloco(w,h-.22,w),mk,tr(x,y+.12+(h-.22)/2,z,ry));poe(bloco(w*1.26,.1,w*1.26),mk,tr(x,y+h-.05,z,ry));}
/* escada: degrau de blocos, gasto no meio por onde se passa. Sobe em +x a partir de x0; largura em z */
export function escada(x0,y0,zc,larg,n,esp,pis,op={}){for(let k=0;k<n;k++){const P=[],N=48,I=[],pr=[[0,-.35],[0,esp-.035],[.02,esp-.008],[.05,esp],[pis+.12,esp],[pis+.12,-.35]];const g=new T.BufferGeometry(),lj=r_(0,9);
   for(let j=0;j<pr.length-1;j++){const b=P.length/3;for(let i=0;i<=N;i++){const z=(i/N-.5)*larg,ga=op.gasto===0?0:.045*Math.exp(-Math.pow((z-(op.eixo||0))/(larg*.17),2))+.012*Math.sin(z*2.1+lj)*Math.sin(z*.7);for(const q of[pr[j],pr[j+1]]){const u=q[1]>0?Math.max(0,1-Math.abs(q[0])*2.2):0;P.push(q[0]+(q[0]<.03?ga*.6*(q[1]>0?1:0):0),q[1]-ga*u,z);}}for(let i=0;i<N;i++){const a=b+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}
   g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();poe(g,op.mat||'degrau',tr(x0+k*pis,y0+k*esp,zc));
   if(op.basalto)poe(bloco(.09,.05,1),'basalto',tr(x0+k*pis+.05,y0+(k+1)*esp-.022,zc,0,1,1,larg));}}
/* pano com caimento: cantos dados e barriga */
export function toldo(a,b,c,d,cor,bar=.35,op={}){const n=14,P=[],I=[],U=[];const bl=(s,t,p,q)=>mix(mix(a[q],b[q],s),mix(d[q],c[q],s),t);for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const s=i/n,t=j/n;const y=bl(s,t,0,1)-bar*4*s*(1-s)*(.35+.65*4*t*(1-t))*.6+Math.sin(s*19+cor[0]*40)*.012*(1-Math.abs(2*t-1));P.push(bl(s,t,0,0),y,bl(s,t,0,2));U.push(s,t);}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i;I.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();poe(g,'pano',tr(0,0,0),cor);}
/* estandarte de guilda, vermelho gasto, com franja */
export function estandarte(m,w,h,cor=[.20,.048,.038]){const n=12,k=18,P=[],I=[];for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){const s=i/n-.5,t=j/k;P.push(s*w*(1-.05*Math.sin(t*3)),-t*h-(t>.96?r_(0,.12):0),Math.sin(s*13+t*2)*.06*t+.12*Math.sin(t*2.2));}for(let j=0;j<k;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i;I.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  sob(m,()=>{poe(g,'pano',tr(0,0,0),cor);poe(memo('vara',()=>{const c=new T.CylinderGeometry(.035,.035,1,8);c.rotateZ(Math.PI/2);return c;}),'madeira',tr(0,.02,0,0,w+.3,1,1));for(let i=0;i<14;i++)poe(caixa(.018,.17,.018),'pano',tr((i/13-.5)*w*.96,-h-.12,.1,0,1,r_(.6,1.2),1),[.36,.26,.10]);});}
/* muro cilíndrico com uv em metros */
export const cilindro=(r0,r1,h,n=48,a0=0,a1=Math.PI*2,ab=false)=>memo('cy'+[r0,r1,h,n,a0,a1,ab],()=>{const g=new T.CylinderGeometry(r1,r0,h,n,1,ab,a0,a1);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a1*r0,u.getY(i)*h);g.translate(0,h/2,0);return g;});
export {torno,junta,memo};
/* ================= ACERVO ================= */
export async function acervo(url,ids){const b=new Uint8Array(await(await fetch(url)).arrayBuffer()),n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n;
  const tx=async(r,png,srgb)=>{if(!r)return null;const im=await createImageBitmap(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])],{type:png?'image/png':'image/jpeg'}));const t=new T.Texture(im);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t;};
  for(const q of h){if(ids&&!ids.includes(q.id))continue;if(q.id==='laranjeira')q.pt=q.pt.slice(2);/* as duas primeiras partes são o painel de fundo do arquivo */const pt=[];for(const p of q.pt){const C=(K,r)=>new K(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),P=C(Uint16Array,p.p),f=new Float32Array(P.length);for(let i=0;i<P.length;i++)f[i]=p.mi[i%3]+P[i]/65535*(p.ma[i%3]-p.mi[i%3]);const N=C(Int8Array,p.n),nf=new Float32Array(N.length);for(let i=0;i<N.length;i++)nf[i]=N[i]/127;
      const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(nf,3));g.setAttribute('uv',new T.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new T.BufferAttribute(C(Uint16Array,p.i),1));
      const m=new T.MeshStandardMaterial({map:await tx(p.c,p.a,1),normalMap:await tx(p.r),roughness:.82,alphaTest:p.a?.45:0,side:T.DoubleSide});if(!p.c&&p.k)m.color.setRGB(...p.k);const tom={capitel:[3.4,3.15,2.75],centuriao:[.62,.56,.5],leao:[1.5,1.35,1.1],laranjeira:[.75,.7,.6]}[q.id];if(tom)m.color.multiply(new T.Color(...tom));m.name=q.id;pt.push({g,m});}
    AC[q.id]={pt};mede(q.id);}}
/* centra a peça, pé em 0 */
export function mede(id,gira){const q=AC[id],B=new T.Box3();for(const p of q.pt){if(gira)p.g.applyMatrix4(gira);p.g.computeBoundingBox();B.union(p.g.boundingBox);}const c=B.getCenter(V(0,0,0)),s=B.getSize(V(0,0,0));for(const p of q.pt)p.g.translate(-c.x,-B.min.y,-c.z);q.w=Math.max(s.x,s.z);q.h=s.y;q.s=s;}
export function peca(id,x,y,z,h,ry=0,mk=null){const q=AC[id];if(!q)return;const s=h/q.h;for(const p of q.pt)poe(p.g,mk?mat(mk):p.m,tr(x,y,z,ry,s,s,s));}
