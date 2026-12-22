/* Kit do trecho (fase 2). Unidade: metro. x = u, z = v, y = altura sobre a água.
   Diferente do concept: a cor e o relevo vêm de foto (fotos.js), amostrada peça a peça; e cada objeto existe em três níveis de detalhe. */
import * as T from '../../../three.module.js';
export {T};
export const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
/* o sorteio recomeça a cada objeto e a cada parte dele: assim os três níveis tiram os mesmos números */
let R=rnd(7707),S0=7707;export const r_=(a=0,b=1)=>a+(b-a)*R();export const semente=s=>{S0=s;R=rnd(s);},marca=k=>{R=rnd(S0*131+k*7919);};
export const GL=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s*1.03;}
float lum(vec3 c){return dot(c,vec3(.30,.59,.11));}`;
/* t: fotos que o material lê; g: a conta. Entra c,H,rg,mt e, para o relevo de foto, UVT (coordenada contínua), NT (normal lida) e NK (força) */
export const MATS={};
/* maré: altura da água agora, em metros. Só o que boia (op.boia) sobe com ela */export const MU={value:0};
/* preenchido por fotos.js: textura por nome e média linear de cada foto */
export const TEX={},MED={};
const _m={};
export function mat(k,op={}){const id=k+JSON.stringify(op);if(_m[id])return _m[id];const D=MATS[k];if(!D)throw Error('material '+k);const m=new T.MeshStandardMaterial({roughness:D.r??.9,metalness:D.m||0,side:op.dupla||D.dupla?T.DoubleSide:T.FrontSide});m.name=k;
 m.onBeforeCompile=s=>{s.uniforms.uMare=MU;let dec='uniform float uMare;';for(const t of D.t||[]){s.uniforms['t_'+t]={value:TEX[t]};dec+=`uniform sampler2D t_${t};`;const n=t.replace(/_[cnr]$/,'');if(!dec.includes('m_'+n+';')){s.uniforms['m_'+n]={value:MED[n]};dec+=`uniform vec3 m_${n};`;}}
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   varying vec3 vP,vNW,vL,vC,vO,vNO,vS;varying float vR,vB;varying vec2 vU;attribute float aR;attribute vec3 aC;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   mat4 W=modelMatrix;
   #ifdef USE_INSTANCING
   W=modelMatrix*instanceMatrix;
   #endif
   vP=(W*vec4(position,1.)).xyz;vNW=normalize(mat3(W)*normal);vS=vec3(length(W[0].xyz),length(W[1].xyz),length(W[2].xyz));vO=position;vNO=normal;vL=position*vS;vR=aR;vC=aC;vB=W[3].y;vU=uv;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vP,vNW,vL,vC,vO,vNO,vS;varying float vR,vB;varying vec2 vU;${dec}${GL}
   float gH,gR,gM,gK;vec2 gU;vec3 gN;`).replace('#include <map_fragment>',`vec3 c=vec3(.5),NT=vec3(0.,0.,1.);vec2 UVT=vec2(0.);float NK=0.,H=0.,rg=roughness,mt=metalness;
   {${D.g}}
   diffuseColor.rgb=max(c,vec3(0.));gH=H;gR=clamp(rg,.05,1.);gM=mt;gU=UVT;gN=NT;gK=NK;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
   .replace('#include <normal_fragment_maps>',`{vec3 N0=normal,e0=dFdx(-vViewPosition),e1=dFdy(-vViewPosition);vec2 s0=dFdx(gU),s1=dFdy(gU);vec3 a1=cross(e1,N0),a0=cross(N0,e0),TT=a1*s0.x+a0*s1.x,BB=a1*s0.y+a0*s1.y;float de=max(dot(TT,TT),dot(BB,BB)),sc=de<=0.?0.:inversesqrt(de);
    vec3 nn=gN;nn.xy*=gK*faceDirection;if(de>0.)normal=normalize(TT*(nn.x*sc)+BB*(nn.y*sc)+N0*max(nn.z,.2));
    vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float d2=dot(dx,r1),a=dFdx(gH),b=dFdy(gH),lim=length(dx)+length(dy);a=clamp(a,-lim*.6,lim*.6);b=clamp(b,-lim*.6,lim*.6);normal=normalize(abs(d2)*normal+sign(d2)*(a*r1+b*r2));}`);};
 m.customProgramCacheKey=()=>id;return _m[id]=m;}
/* ================= OBJETOS E NÍVEIS =================
   NV.v: 0 peça a peça (perto), 1 painel e silhueta certa (médio), 2 volume (longe) */
export const NV={v:0},raiz=new T.Group(),OBJ=[],LIM=[16,55];
const M4=T.Matrix4,Q=new T.Quaternion(),E_=new T.Euler();let L=new Map();
export const tr=(x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0)=>new M4().compose(V(x,y,z),Q.setFromEuler(E_.set(rx,ry,rz,'YXZ')).clone(),V(sx,sy,sz));
let pai=null;export const sob=(m,f)=>{const a=pai;pai=a?a.clone().multiply(m):m;f();pai=a;};
const AU=new WeakMap();
export function poe(g,mk,m,cor=null,r=null){if(pai)m=pai.clone().multiply(m);const mt=typeof mk==='string'?mat(mk):mk,k=g.uuid+mt.uuid;let q=L.get(k);if(!q)L.set(k,q={k,g,mt,m:[],r:[],c:[]});q.m.push(m);q.r.push(r??r_());if(cor)q.c.push(...cor);else q.c.push(1,1,1);}
/* guarda um objeto nos três níveis. raio: do centro até onde a peça de perto importa */
let ns=1;export function objeto(nome,x,y,z,raio,f,op={}){const o={nome,p:V(x,y,z),raio,n:[],op},s=ns++*17+5;for(let nv=0;nv<3;nv++){if(op.fixo&&nv){o.n[nv]=o.n[0];continue;}NV.v=nv;semente(s);L=new Map();f(nv);o.n[nv]=[...L.values()];}NV.v=0;OBJ.push(o);return o;}
const trisG=g=>(g.index?g.index.count:g.attributes.position.count)/3;
export const conta=(o,nv)=>o.n[nv].reduce((a,q)=>a+trisG(q.g)*q.m.length,0);
const sobe=m=>{const a=m.clone();a.elements[13]+=MU.value;return a;};const SEMS=['agua','rede','vidro','chama'];
/* peça de forma única (parede, água de palha, faixa de piso): vai para uma malha só por material, já no mundo */
function assa(j){let nv=0,ni=0;for(const q of j.l){nv+=q.g.attributes.position.count*q.m.length;ni+=(q.g.index?q.g.index.count:q.g.attributes.position.count)*q.m.length;}const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),R_=new Float32Array(nv),C=new Float32Array(nv*3),I=new Uint32Array(ni),v=V(0,0,0),n3=new T.Matrix3();let b=0,ii=0;
 for(const q of j.l)q.m.forEach((m,k)=>{if(q.b)m=sobe(m);const g=q.g.attributes,n=g.position.count;n3.getNormalMatrix(m);for(let i=0;i<n;i++){v.fromBufferAttribute(g.position,i).applyMatrix4(m).toArray(P,(b+i)*3);v.fromBufferAttribute(g.normal,i).applyMatrix3(n3).normalize().toArray(N,(b+i)*3);U[(b+i)*2]=g.uv.getX(i);U[(b+i)*2+1]=g.uv.getY(i);R_[b+i]=q.r[k];for(let c=0;c<3;c++)C[(b+i)*3+c]=q.c[k*3+c];}if(q.g.index)for(const i of q.g.index.array)I[ii++]=b+i;else for(let i=0;i<n;i++)I[ii++]=b+i;b+=n;});
 const g=new T.BufferGeometry();for(const[k,a,s]of[['position',P,3],['normal',N,3],['uv',U,2],['aR',R_,1],['aC',C,3]])g.setAttribute(k,new T.BufferAttribute(a,s));g.setIndex(new T.BufferAttribute(I,1));const o=new T.Mesh(g,j.mt);o.dispose=()=>{};o.frustumCulled=false;o.castShadow=!SEMS.includes(j.mt.name);o.receiveShadow=true;raiz.add(o);}
/* o junco é o que mais pesa: troca de nível mais cedo que as casas */
export const nivel=(o,d)=>{const f=o.op.f||1;return d<LIM[0]*f?0:d<LIM[1]*f?1:2;};
/* escolhe o nível de cada objeto pela distância e junta tudo o que é igual num desenho só */
export function monta(cam,op={}){for(const o of [...raiz.children]){raiz.remove(o);o.dispose();o.geometry.dispose();}const fr=new T.Frustum();if(op.corta){cam.updateMatrixWorld();fr.setFromProjectionMatrix(new M4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));}
 const J=new Map(),cont=[0,0,0];let tri=0;for(const o of OBJ){const d=cam.position.distanceTo(o.p)-o.raio;let n=op.nivel??nivel(o,d);if(o.op.ate&&d>o.op.ate)continue;if(op.corta&&!o.op.fixo&&!fr.intersectsSphere(new T.Sphere(o.p,o.raio+3)))continue;cont[n]++;tri+=conta(o,n);o.nv=n;for(const q of o.n[n]){q.b=o.op.boia;const uk=q.g.unica?'u'+q.mt.uuid:q.k;let j=J.get(uk);if(!j)J.set(uk,j={g:q.g,mt:q.mt,l:[],n:0,u:q.g.unica});j.l.push(q);j.n+=q.m.length;}}
 for(const j of J.values()){if(j.u){assa(j);continue;}const g=j.g.clone();if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));const o=new T.InstancedMesh(g,j.mt,j.n),r=new Float32Array(j.n),c=new Float32Array(j.n*3);let i=0;for(const q of j.l){for(let k=0;k<q.m.length;k++,i++){o.setMatrixAt(i,q.b?sobe(q.m[k]):q.m[k]);r[i]=q.r[k];c[i*3]=q.c[k*3];c[i*3+1]=q.c[k*3+1];c[i*3+2]=q.c[k*3+2];}}
  g.setAttribute('aR',new T.InstancedBufferAttribute(r,1));if(!g.attributes.aC)g.setAttribute('aC',new T.InstancedBufferAttribute(c,3));o.frustumCulled=false;o.castShadow=!SEMS.includes(j.mt.name);o.receiveShadow=true;raiz.add(o);}
 return{objetos:cont,tri,desenhos:J.size};}
/* ================= PEÇAS ================= */
const _g={};export const memo=(k,f)=>_g[k]||(_g[k]=f());
export const malha=(P,I,U,C)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(U)g.setAttribute('uv',new T.Float32BufferAttribute(U,2));if(C)g.setAttribute('aC',new T.Float32BufferAttribute(C,3));if(I)g.setIndex(I);g.computeVertexNormals();return g;};
export const junta=gs=>{let P=[],N=[],U=[],I=[],b=0;for(const g of gs){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));U.push(u?u.getX(i):0,u?u.getY(i):0);}if(g.index)for(const i of g.index.array)I.push(b+i);else for(let i=0;i<p.count;i++)I.push(b+i);b+=p.count;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g;};
export const caixa=(w,h,d)=>memo('c'+[w,h,d].map(q=>q.toFixed(3)),()=>new T.BoxGeometry(w,h,d));
/* pedra lavrada: caixa subdividida, cada face um pouco torta, quina comida. Medida real. */
export const bloco=(w,h,d,ch=.02)=>NV.v?caixa(w,h,d):memo('b'+[w,h,d,ch].map(q=>q.toFixed(3)),()=>{const g=new T.BoxGeometry(w,h,d,4,3,3),p=g.attributes.position,q=(a,b,c)=>Math.sin(a*7.1+b*3.3+c*5.7)*.5+Math.sin(a*13.7-b*9.1+c*4.1)*.3;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),X=w/2-Math.abs(x),Y=h/2-Math.abs(y),Z=d/2-Math.abs(z),e=[X,Y,Z].filter(t=>t<1e-4).length,k=e>1?ch*(e>2?1.5:.9):0,s=ch*.45*q(x,y,z);p.setXYZ(i,x-Math.sign(x)*(X<1e-4?k:0)+s,y-Math.sign(y)*(Y<1e-4?k:0)+s*.6,z-Math.sign(z)*(Z<1e-4?k:0)-s);}
  g.computeVertexNormals();return g;});
/* tábua serrada à mão, em caixa unitária: quina roída, ponta lascada, leve empeno. Seis formas; a mesma nunca cai duas vezes seguidas */
export const tabua=k=>memo('tab'+k,()=>{const R=rnd(500+k),n=3,P=[],I=[],q=.055,pf=[[-.5+q*.5,-.5],[.5-q*.5,-.5],[.5,-.5+q*4],[.5,.5-q*4],[.5-q*.5,.5],[-.5+q*.5,.5],[-.5,.5-q*4],[-.5,-.5+q*4]];/* z (larg), y (esp) */
  const ro=[...Array(9)].map(()=>R());for(let i=0;i<=n;i++){const t=i/n-.5,f=i===0||i===n;for(let j=0;j<8;j++){const l=pf[j][0]<0?0:1,e=f?1:.35+R()*.65,wz=pf[j][0]*(1-.035*e*(R())-.02*Math.sin(t*9+k+l*2)*.8),wy=pf[j][1]*(1-(f?.12:.03)*R());P.push(t+(f?-Math.sign(t)*R()*.010:0),wy+.10*Math.sin(t*3.1+k)*(k%2?1:-1)*.5,wz);}}
  const a=[];for(let i=0;i<n;i++)for(let j=0;j<8;j++){const A=i*8+j,B=i*8+(j+1)%8;a.push([A,A+8,B],[B,A+8,B+8]);}for(const[o,s]of[[0,1],[n*8,-1]])for(let j=1;j<7;j++)a.push(s>0?[o,o+j,o+j+1]:[o,o+j+1,o+j]);
  /* vértices soltos por face larga, para a quina marcar */const F=[],N=[];for(const t of a){const v=t.map(i=>V(P[i*3],P[i*3+1],P[i*3+2])),nn=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize();for(const w of v){F.push(w.x,w.y,w.z);N.push(nn.x,nn.y,nn.z);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(F,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g;});
/* estaca: tronco torto com cabeça gasta */
export const tronco=k=>memo('tro'+k+(NV.v?'b':'a'),()=>{const R=rnd(70+k),n=NV.v?5:9,m=NV.v?1:4,g=new T.CylinderGeometry(.92,1.08,1,n,m,false),p=g.attributes.position;g.translate(0,.5,0);if(!NV.v){const f=[R()*6,R()*6,R()*6];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),r=Math.hypot(x,z),k_=1+.07*Math.sin(a*3+f[0]+y*4)+.05*Math.sin(a*5+f[1]-y*7);p.setXYZ(i,x*k_+.10*Math.sin(y*3.6+f[2]),y>.995?y-.03*r*(.6+.5*Math.sin(a*2+f[0])):y,z*k_+.10*Math.cos(y*3.1+f[1]));}}
  const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*6.283,u.getY(i));g.computeVertexNormals();return g;});
export const cilindro=(r0,r1,h,n=48,a0=0,a1=Math.PI*2,ab=false)=>memo('cy'+[r0,r1,h,n,a0,a1,ab],()=>{const g=new T.CylinderGeometry(r1,r0,h,n,1,ab,a0,a1);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a1*r0,u.getY(i)*h);g.translate(0,h/2,0);return g;});
export const torno=(pts,n=24)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
export const AC={};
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
