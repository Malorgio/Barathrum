/* Peças que na prévia vinham de campo.js e cidade.js, sem tela. */
import * as K from '../../previas/sete-selos-roma/concept/kit.js';const{T,tr,poe,torno,memo,rnd}=K;
export const PES=[],nodoa=()=>{},nodoaRet=()=>{};
export const monta=(p,n,u,I)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(n)g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);if(!n)g.computeVertexNormals();return g;};
export const une=L=>{const p=[],n=[],u=[],I=[];for(const g of L){const k=p.length/3,a=g.attributes;p.push(...a.position.array);n.push(...a.normal.array);u.push(...a.uv.array);if(g.index)for(const i of g.index.array)I.push(i+k);else for(let i=0;i<a.position.count;i++)I.push(i+k);}return monta(p,n,u,I);};
export const move=(g,x,y,z,ry=0,s=1)=>{g.applyMatrix4(tr(x,y,z,ry,s,s,s));return g;};
export const pedra=(s,sem,det=0)=>{const g=new T.IcosahedronGeometry(1,det),p=g.attributes.position,Q=rnd(sem*97+5),m=new Map();for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(x=>x.toFixed(3)).join();if(!m.has(k))m.set(k,.72+Q()*.5);const f=m.get(k);p.setXYZ(i,p.getX(i)*f*s[0],p.getY(i)*f*s[1],p.getZ(i)*f*s[2]);}g.computeVertexNormals();return g;};
export const marco=(x,y,z)=>poe(memo('mm',()=>torno([[.42,0],[.42,.3],[.33,.36],[.31,1.7],[.33,1.76],[.33,1.86],[.2,1.96],[0,2]],20)),'pedra',tr(x,y,z));
