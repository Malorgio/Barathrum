/* Níveis de detalhe por troca de peça: a mesma matriz desenha a viga lavrada (perto), a caixa (meio) e, de longe, blocos maiores juntam as variantes num desenho só */
import*as K from'../concept/kit.js';const{T,L,raiz,memo,V}=K;
const cx=()=>memo('cx1',()=>new T.BoxGeometry(.97,.94,.94)),
 tora1=()=>memo('to1',()=>{const g=new T.CylinderGeometry(.5,.52,1,6,1,true);g.rotateZ(Math.PI/2);return g;}),
 ped1=()=>memo('pe1',()=>{const g=new T.BoxGeometry(.77,.75,.76),p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){if(p.getY(i)>0){p.setX(i,p.getX(i)*.9);p.setZ(i,p.getZ(i)*.88);}const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize().multiplyScalar(.35).add(V(n.getX(i),n.getY(i),n.getZ(i))).normalize();n.setXYZ(i,v.x,v.y,v.z);}return g;}),
 esc1=()=>memo('es1',()=>{const g=new T.PlaneGeometry(1,.94);g.translate(0,.02,.5);return g;}),
 tuf1=()=>memo('tu1',()=>{const g=K.tufo(0).clone();g.setIndex([...g.index.array].slice(0,27));return g;}),
 ton1=()=>memo('tn1',()=>K.torno([[0,0],[.28,0],[.37,.48],[.28,.96],[0,.9]],8)),aro1=()=>memo('ar1',()=>new T.TorusGeometry(1,.035,3,9).rotateX(Math.PI/2)),rol1=()=>memo('ro1',()=>K.torno([[.27,0],[.39,.05],[.39,.38],[.29,.42],[.27,.05]],10)),
 pei1=()=>memo('px1',()=>K.malha([-.1,0,0,.1,0,0,-.1,-.68,0,.1,-.68,0],[0,2,1,1,2,3]));
/* tipo -> [meio, longe]; null = some */
const T_={viga:[cx,cx],tora:[tora1,cx],pedra:[ped1,ped1],escama:[esc1,esc1],tufo:[tuf1,null],tonel:[ton1,ton1],aro:[aro1,null],rolo:[rol1,null],peixe:[pei1,null]};
const etiqueta=()=>{for(let i=0;i<9;i++)K.pedra_(i).userData.t='pedra';for(let i=0;i<5;i++)K.tufo(i).userData.t='tufo';for(const n of['escama','tonel','aro','rolo','peixe'])memo(n,()=>new T.BufferGeometry()).userData.t=n;};
export const D1=16,D2=48;const NOS=[],GR=[];export const conta={};
const malhaDe=(g,mt,its,q0)=>{const h=g.clone();if(!h.attributes.uv)h.setAttribute('uv',new T.BufferAttribute(new Float32Array(h.attributes.position.count*2),2));const o=new T.InstancedMesh(h,mt,its.length),r=new Float32Array(its.length),c=new Float32Array(its.length*3);its.forEach(([q,i],j)=>{o.setMatrixAt(j,q.m[i]);r[j]=q.r[i];c[j*3]=q.c[i*3];c[j*3+1]=q.c[i*3+1];c[j*3+2]=q.c[i*3+2];});h.setAttribute('aR',new T.InstancedBufferAttribute(r,1));if(!h.attributes.aC)h.setAttribute('aC',new T.InstancedBufferAttribute(c,3));o.computeBoundingSphere();o.castShadow=!['veu','brilho'].includes(mt.name);o.receiveShadow=true;o.matrixAutoUpdate=false;raiz.add(o);return o;};
export function fecha(){etiqueta();const B=new Map(),B2=new Map();
 for(const q of L.values()){const t=q.g.userData.t;q.m.forEach((m,i)=>{const e=m.elements;if(!t){const k='x'+q.g.uuid+q.mt.uuid+(q.m.length<30?'':Math.floor(e[12]/16)+','+Math.floor(e[14]/16));if(!B.has(k))B.set(k,{t:null,q,its:[]});B.get(k).its.push([q,i]);return;}
   const k=t+q.mt.uuid+Math.floor(e[12]/12)+','+Math.floor(e[14]/12)+','+Math.floor(e[13]/9);const f=t+q.mt.uuid+Math.floor(e[12]/36)+','+Math.floor(e[14]/36);if(!B2.has(f))B2.set(f,{t,q,its:[]});B2.get(f).its.push([q,i]);const kk=k+f;if(!B.has(kk))B.set(kk,{t,q,its:[],f:B2.get(f)});B.get(kk).its.push([q,i]);});}
 for(const b of B.values()){const n={c:V(0,0,0),r:0,n:[[],[],[]]};if(!b.t){const o=malhaDe(b.q.g,b.q.mt,b.its);n.n[0].push(o);n.n[1].push(o);n.n[2].push(o);}
  else{const por=new Map();for(const it of b.its){const u=it[0].g.uuid;if(!por.has(u))por.set(u,[]);por.get(u).push(it);}for(const its of por.values())n.n[0].push(malhaDe(its[0][0].g,b.q.mt,its));const g=T_[b.t][0];n.n[1].push(malhaDe(g(),b.q.mt,b.its));}
  const s=n.n[1][0].boundingSphere;n.c.copy(s.center);n.r=s.radius;n.gr=b.f;NOS.push(n);}
 for(const b of B2.values()){const g=T_[b.t][1],o=g?malhaDe(g(),b.q.mt,b.its):null;const bs=new T.Box3(),v=V(0,0,0);for(const[q,i]of b.its)bs.expandByPoint(v.setFromMatrixPosition(q.m[i]));const e=bs.getBoundingSphere(new T.Sphere()),nn={c:e.center.clone(),r:e.radius,grande:1,longe:o};for(const n of NOS)if(n.gr===b)n.pai=nn;GR.push(nn);}
 L.clear();conta.nos=NOS.length;conta.grandes=GR.length;}
/* o bloco grande só entra quando está inteiro além de D2, e aí os finos que ele contém somem: nada dobra, nada falta */
export function atualiza(p,forca=-1){for(const n of GR){n.on=forca===2||(forca<0&&n.c.distanceTo(p)-n.r>D2);if(n.longe)n.longe.visible=n.on;}
 for(const n of NOS){if(!n.pai)continue;const k=forca>=0?Math.min(forca,1):n.c.distanceTo(p)-n.r<D1?0:1;for(let i=0;i<2;i++)for(const o of n.n[i])o.visible=!n.pai.on&&i===k;}}
