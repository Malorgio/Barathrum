/* Gente andando, trabalhando e sentada; corvos em revoada. O passo é calculado no desenho: as figuras não têm esqueleto */
import*as K from'../concept/kit.js';import*as C from'../concept/cidade.js';import*as M from'./medidas.js';import*as Q from'./colisao.js';import*as R from'./rotina.js';import*as IN from'./interior.js';import*as LD from'./lod.js';
const{T,V,clamp,mix}=K,PI=Math.PI;let RT=null,cena=null;export const VIVOS=[];export const EST={h:'dia',t:0};
const POSE=`attribute vec4 aM;/* fase, amplitude do passo, sentado, trabalho */
 void roda(inout vec3 p,inout vec3 n,vec2 e,float a){float c=cos(a),s=sin(a);p.yz=e+mat2(c,s,-s,c)*(p.yz-e);n.yz=mat2(c,s,-s,c)*n.yz;}
 attribute float aB;/* parte do corpo: 0 tronco, 1 braço, 2 perna; o sinal é o lado */
 void pose(inout vec3 p,inout vec3 n){float l=aB<0.?-1.:1.,f=aM.x+(l<0.?3.14159:0.),y=p.y,k=abs(aB);
  if(k>.5&&k<1.5){float cot=mix(mix(.16+.25*aM.y,.95,aM.z),1.1+.35*sin(aM.x),aM.w);roda(p,n,vec2(1.22,-.01),-cot*smoothstep(1.32,1.14,y));roda(p,n,vec2(1.58,0.),(sin(f)*aM.y*.8-aM.z*.30-aM.w*(.5+.4*sin(aM.x)))*smoothstep(1.72,1.50,y));}
  else if(k>1.5){float q=sin(f)*aM.y,j=max(0.,cos(f))*aM.y*1.25+.06*aM.y;roda(p,n,vec2(.55,-.03),(j+aM.z*1.5)*smoothstep(.65,.47,y));roda(p,n,vec2(.98,0.),(-q-aM.z*1.5)*smoothstep(1.10,.90,y));}
  else if(y<1.02)roda(p,n,vec2(1.0,0.),-aM.z*1.25*smoothstep(1.02,.90,y));
  if(k<1.5)roda(p,n,vec2(1.,0.),(aM.y*.07+aM.w*(.16+.08*sin(aM.x))+aM.z*.10)*(k>.5?1.:smoothstep(.9,1.25,y)));}`;
/* cada peça solta da malha (manga, mão, calça, bota) é de um braço, de uma perna ou do tronco */
function partes(g){const p=g.attributes.position,N=p.count,I=g.index.array,H=new Map(),pai=new Int32Array(N),X=i=>p.array[i*3],Y=i=>p.array[i*3+1];const f=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i;};for(let i=0;i<N;i++){const k=[0,1,2].map(a=>Math.round(p.array[i*3+a]*1e4)).join();if(!H.has(k))H.set(k,i);pai[i]=H.get(k);}for(let i=0;i<I.length;i+=3){const a=f(I[i]);pai[f(I[i+1])]=a;pai[f(I[i+2])]=a;}
 const B=new Map();for(let i=0;i<N;i++){const r=f(i);let b=B.get(r);if(!b)B.set(r,b=[9,-9,9,-9]);b[0]=Math.min(b[0],X(i));b[1]=Math.max(b[1],X(i));b[2]=Math.min(b[2],Y(i));b[3]=Math.max(b[3],Y(i));}
 const o=new Float32Array(N);for(let i=0;i<N;i++){const b=B.get(f(i)),m=(b[0]+b[1])/2,um=b[0]>-.03&&m>0||b[1]<.03&&m<0;if(!um)continue;if(b[3]<1.25&&b[2]<.5)o[i]=m<0?-2:2;else if(b[3]<1.8&&b[2]>.6&&b[3]-b[2]>.19&&Math.abs(m)>.12)o[i]=m<0?-1:1;}g.setAttribute('aB',new T.BufferAttribute(o,1));return g;}
/* versão leve: cada parte é reduzida sozinha, para o braço não colar no corpo */
function leveB(g,cel){const at=['position','normal','aC'],S={position:[],normal:[],aC:[],aB:[]},I=g.index.array,b=g.attributes.aB.array;for(const v of[0,-1,1,-2,2]){const P={position:[],normal:[],aC:[]},mp=new Map(),ix=[];for(let i=0;i<I.length;i+=3)if(b[I[i]]===v)for(let j=0;j<3;j++){const a=I[i+j];if(!mp.has(a)){mp.set(a,mp.size);for(const n of at)for(let k=0;k<3;k++)P[n].push(g.attributes[n].array[a*3+k]);}ix.push(mp.get(a));}if(!ix.length)continue;const h=new T.BufferGeometry();for(const n of at)h.setAttribute(n,new T.Float32BufferAttribute(P[n],3));h.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(mp.size*2),2));h.setIndex(ix);const q0=LD.leve(h,cel),q=q0.index?q0.toNonIndexed():q0;for(const n of at)S[n].push(...q.attributes[n].array);for(let i=0;i<q.attributes.position.count;i++)S.aB.push(v);}
 const o=new T.BufferGeometry();for(const n of at)o.setAttribute(n,new T.Float32BufferAttribute(S[n],3));o.setAttribute('aB',new T.Float32BufferAttribute(S.aB,1));return o;}
const ASA=`attribute vec4 aM;void pose(inout vec3 p,inout vec3 n){float a=abs(p.x),b=sin(aM.x-a*1.6)*aM.y+.12;p.y+=a*b;p.x*=1.-.18*b*b;}`;
function pano_(nome,pose){const b=K.mat('opaco'),m=new T.MeshStandardMaterial({roughness:b.roughness,metalness:b.metalness,side:nome==='asa'?T.DoubleSide:b.side});m.name=nome;m.defines={UVM:0};
 m.onBeforeCompile=s=>{b.onBeforeCompile(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+pose).replace('#include <beginnormal_vertex>','vec3 pP=position,nP=normal;pose(pP,nP);nP=normalize(nP);vec3 objectNormal=nP;').replace('#include <begin_vertex>','vec3 transformed=pP;').replace('vec4(position,1.)','vec4(pP,1.)').replace('mat3(W)*normal','mat3(W)*nP');s.fragmentShader=s.fragmentShader.replaceAll('vP*5.','(vL*5.+vR*9.)').replace('gH=H;','c*=mix(vec3(.72,.80,.92),vec3(1.12,1.0,.84),vR);gH=H;');};m.customProgramCacheKey=()=>nome;return m;}
const MS=[],NMAX=32;let SB=null,CV=null;
const inst=(g,m,n)=>{const h=g.clone();h.setAttribute('aM',new T.InstancedBufferAttribute(new Float32Array(n*4),4));h.setAttribute('aR',new T.InstancedBufferAttribute(new Float32Array(n),1));if(!h.attributes.uv)h.setAttribute('uv',new T.BufferAttribute(new Float32Array(h.attributes.position.count*2),2));const o=new T.InstancedMesh(h,m,n);o.count=0;o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true;o.layers.set(1);o.matrixAutoUpdate=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);h.attributes.aM.setUsage(T.DynamicDrawUsage);cena.add(o);return o;};
export async function monta(c,u){cena=c;RT=(await(await fetch(u)).json()).r;R.monta();const m=pano_('povo',POSE);C.figuras().forEach(g=>{partes(g);MS.push([inst(g,m,NMAX),inst(leveB(g,.045),m,NMAX)]);});
 /* mancha de contato: as sombras do sol são paradas, a de quem anda é esta */
 const sm=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float d=length(v)*2.;gl_FragColor=vec4(0.,0.,0.,.55*smoothstep(1.,.15,d));}'});SB=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),sm,NMAX);SB.frustumCulled=false;SB.layers.set(1);SB.matrixAutoUpdate=false;SB.renderOrder=2;cena.add(SB);
 R.PES.forEach((p,i)=>{const l=R.LUGAR[p.dia[0]];VIVOS.push({p,i,em:p.dia[0],k:0,x:l.x,z:l.z,y:0,ry:l.r,fase:i*1.7,and:0,sen:0,tra:0,rota:null,s:0,esp:4+(i*37%23),v:1.12+(i*7%10)*.035,lado:0});});
 /* corvo em voo: corpo, cauda e asas de pontas abertas */
 {const P=[],I=[],q=(...v)=>{const o=P.length/3;P.push(...v);for(let k=1;k<v.length/3-1;k++)I.push(o,o+k,o+k+1);};q(0,.02,.34,.05,.03,.2,.075,.02,0,.05,0,-.2,0,.05,-.22,-.05,0,-.2,-.075,.02,0,-.05,.03,.2);q(0,-.03,.32,.06,-.02,.05,.03,0,-.2,-.03,0,-.2,-.06,-.02,.05);q(-.035,.02,-.18,.035,.02,-.18,.11,.02,-.42,0,.02,-.46,-.11,.02,-.42);
  for(const s of[-1,1]){q(s*.05,.02,.13,s*.27,.03,.19,s*.46,.03,.13,s*.44,.02,-.10,s*.24,.02,-.15,s*.05,.02,-.12);[[.74,.10],[.80,.02],[.79,-.07],[.72,-.15],[.62,-.20]].forEach(([a,b],k)=>q(s*.42,.03,.13-k*.05,s*a,.03,b+.018,s*a,.03,b-.018,s*.42,.02,.08-k*.045));}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();g.setAttribute('aC',new T.Float32BufferAttribute(P.map(()=>.035),3));CV=inst(g,pano_('asa',ASA),34);for(let i=0;i<34;i++)CV.geometry.attributes.aR.setX(i,i/34);}
 comeca('dia',40);}
const lista=v=>v.p[EST.h==='boca'&&EST.t<R_SINO?'noite':EST.h];
/* a Boca: 0 s os corvos calam, até 6 s; depois nada por 20 s; aos 26 s o sino e o aviso */
export const R_SINO=26;
const rota=(a,b)=>{const k=a<b?a+'-'+b:b+'-'+a,r=RT[k];if(!r)return null;const P=[];for(let i=0;i<r.length;i+=2)P.push([r[i],r[i+1]]);if(a>b)P.reverse();const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,S,L:S.at(-1),a,b};};
const noPonto=(r,s)=>{let i=1;while(i<r.S.length-1&&r.S[i]<s)i++;const t=clamp((s-r.S[i-1])/Math.max(.001,r.S[i]-r.S[i-1]),0,1),a=r.P[i-1],b=r.P[i];return[mix(a[0],b[0],t),mix(a[1],b[1],t)];};
/* troca de hora na hora (vistas e prova): cada um já no seu lugar, e adianta um tempo para uns estarem a caminho */
export function comeca(h,adianta=0,t=0){EST.h=h;EST.t=t;for(const v of VIVOS){const L=lista(v);v.k=v.i%L.length;v.em=L[v.k];v.rota=null;v.esp=3+(v.i*37%29);}for(let a=0;a<adianta;a+=.1)passo(.1,null);for(const v of VIVOS)assenta(v,1);portas(null);for(const c of IN.CASAS_)c.ab=c.vai;IN.gira(0);}
/* troca de hora com o jogo andando: ninguém salta, cada um caminha */
export function muda(h){EST.h=h;EST.t=0;for(const v of VIVOS)if(!v.rota)v.esp=Math.min(v.esp,h==='boca'?R_SINO+.5+(v.i%7)*.6:(v.i*13%50)/6);}
function assenta(v,k){const l=R.LUGAR[v.em],s=v.rota?null:l;let x,z,y,ry=v.ry,an=0,se=0,tr=0;
 if(v.rota){const r=v.rota,s0=clamp(v.s,0,r.L),a=noPonto(r,s0),b=noPonto(r,Math.min(r.L,s0+.55)),c=noPonto(r,Math.max(0,s0-.35));let dx=b[0]-c[0],dz=b[1]-c[1],n=Math.hypot(dx,dz)||1;x=(a[0]*2+b[0]+c[0])/4;z=(a[1]*2+b[1]+c[1])/4;if(v.lado){const X=x-dz/n*v.lado,Z=z+dx/n*v.lado;if(Q.livre(X,Z,Q.piso(X,Z),.3)&&Math.abs(Q.piso(X,Z)-Q.piso(x,z))<.3){x=X;z=Z;}}y=Q.piso(x,z);ry=Math.atan2(dx,dz);an=v.para?0:.44*Math.min(1.5,v.vel/1.25);}
 else{x=l.x;z=l.z;ry=l.r;y=Q.piso(x,z);if(l.a===2&&l.s){x=l.s[0];z=l.s[1];y=l.s[2]+.10-.98;se=1;}else if(l.a===1)tr=1;}
 v.alvo=[x,y,z];const q=1-Math.exp(-k*9),qy=1-Math.exp(-k*12);v.x=mix(v.x,x,k>=1?1:q);v.z=mix(v.z,z,k>=1?1:q);v.y=mix(v.y,y,k>=1?1:qy);let d=(ry-v.ry)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;v.ry+=d*(k>=1?1:1-Math.exp(-k*7));const e=k>=1?1:1-Math.exp(-k*5);v.and=mix(v.and,an,e);v.sen=mix(v.sen,se,e);v.tra=mix(v.tra,tr,e);}
export function passo(dt,eu){EST.t+=dt;const boca=EST.h==='boca',medo=boca&&EST.t<R_SINO;for(const v of VIVOS){v.vel=v.v*(boca&&!medo?2.1:1);v.para=false;
  if(v.rota){/* quem ouve os corvos calarem para onde está; no sino, corre para casa */if(medo)v.para=true;else if(eu){const dx=eu.x-v.x,dz=eu.z-v.z,d=Math.hypot(dx,dz);if(d<1.5&&Math.abs(eu.y-v.y)<2&&dx*Math.sin(v.ry)+dz*Math.cos(v.ry)>.2){v.lado=mix(v.lado,.5,dt*3);if(d<.95)v.para=true;}else v.lado=mix(v.lado,0,dt);
    for(const o of VIVOS)if(o!==v&&Math.abs(o.x-v.x)<1.4&&Math.abs(o.z-v.z)<1.4&&Math.abs(o.y-v.y)<1){const f=(o.x-v.x)*Math.sin(v.ry)+(o.z-v.z)*Math.cos(v.ry);if(f>0)v.lado=mix(v.lado,.42,dt*4);}}
   if(!v.para){v.s+=v.vel*dt;v.fase+=v.vel*dt*PI/.74;}if(v.s>=v.rota.L){v.em=v.rota.b;v.rota=null;v.esp=8+((v.i*37+EST.t*3|0)%26);}}
  else{const l=R.LUGAR[v.em];v.fase+=dt*(l.a===1?3.2:.9);v.esp-=dt;if(v.esp<=0&&!medo){const L=lista(v),at=L.indexOf(v.em);if(at>=0&&L.length===1){v.esp=20;continue;}const b=L[(at+1)%L.length],r=rota(v.em,b);if(r){v.rota=r;v.s=0;}v.esp=9;}}
  if(eu)assenta(v,dt);}
 if(eu)portas(eu);}
/* portas: abertas de dia e à tarde; à noite e na Boca fecham, e abrem só para quem passa. A do jogador (E) manda por 12 s */
function portas(eu){for(const h of IN.CASAS_){if(h.stave)continue;const c=h.c;h.px??=M.de(c,c.porta,c.wz(c.porta)+.12);let q=EST.h==='dia'||EST.h==='tarde'?1:0;if(h.mao>EST.t)q=h.quer;for(const v of VIVOS)if(v.rota&&Math.hypot(v.x-h.px[0],v.z-h.px[1])<2.1&&Math.abs(v.y-c.y)<1.5)q=1;
  if(!q&&eu&&Math.hypot(eu.x-h.px[0],eu.z-h.px[1])<c.lp/2+.5&&Math.abs(eu.y-c.y)<2)q=h.vai;if(q!==h.vai){h.vai=q;}}}
export const usaPorta=h=>{h.quer=h.vai?0:1;h.mao=EST.t+12;};
/* ninguém atravessa ninguém */
export function empurra(p){for(const v of VIVOS){if(Math.abs(v.y-p.y)>1.5)continue;const dx=p.x-v.x,dz=p.z-v.z,d=Math.hypot(dx,dz);if(d<.62&&d>.001)Q.mover(p,dx/d*(.62-d),dz/d*(.62-d));}}
const m4=new T.Matrix4(),q4=new T.Quaternion(),e3=new T.Euler(),v3=V(0,0,0),um=V(1,1,1);
export function desenha(p,t){if(!MS.length)return;for(const a of MS)a[0].count=a[1].count=0;let n=0;
 for(const v of VIVOS){const d=Math.hypot(v.x-p.x,v.y-p.y,v.z-p.z);if(d>170)continue;/* quem está em casa só se vê com a casa à vista */const l=!v.rota&&R.LUGAR[v.em];if(l&&l.c>=0&&!IN.visivel(l.c))continue;const o=MS[v.p.fig%MS.length][d<14?0:1],i=o.count++,g=o.geometry.attributes;e3.set(0,v.ry,0);q4.setFromEuler(e3);const s=.93+(v.i*11%13)*.008;v3.set(v.x,v.y+Math.abs(Math.cos(v.fase))*.05*v.and-.02*v.and,v.z);m4.compose(v3,q4,um.set(s,s,s));o.setMatrixAt(i,m4);g.aM.setXYZW(i,v.fase,v.and,v.sen,v.tra);g.aR.setX(i,(v.i*7%29)/29);
  if(d<45){m4.compose(v3.set(v.x,(v.sen>.5?v.alvo[1]+.98-.02:v.y)+.03,v.z),q4,um.set(.95,1,.8));SB.setMatrixAt(n++,m4);}}
 um.set(1,1,1);for(const a of MS)for(const o of a)if(o.count){o.instanceMatrix.needsUpdate=true;o.geometry.attributes.aM.needsUpdate=true;o.geometry.attributes.aR.needsUpdate=true;}SB.count=n;SB.instanceMatrix.needsUpdate=true;
 /* corvos: de dia rodam sobre a stave e o cais; na Boca descem e somem no telhado em 6 s */
 const h=EST.h,N=h==='dia'?34:h==='tarde'?26:h==='noite'?9:EST.t<6?9:0,S=M.SV,cai=h==='boca'?clamp(EST.t/6,0,1):0;for(let i=0;i<N;i++){const cs=i%3===2,cx=cs?20:S.X,cz=cs?-8:S.Z,w=(.10+.05*(i%5)/5)*(i%2?1:-1),a=i*2.4+t*w,ra=(cs?22:16)+i*37%19+4*Math.sin(t*.13+i),y=(cs?24:S.y+30)+i*13%17+3*Math.sin(t*.21+i*2),pl=Math.sin(t*.35+i*1.9)>.25?.1:.62;const X=mix(cx+Math.cos(a)*ra,S.X,cai),Z=mix(cz+Math.sin(a)*ra*.8,S.Z,cai);e3.set(-.05,-a+(w>0?0:PI),w>0?-.28:.28);q4.setFromEuler(e3);m4.compose(v3.set(X,mix(y,S.y+17,cai),Z),q4,um.set(1,1,1));CV.setMatrixAt(i,m4);CV.geometry.attributes.aM.setXYZW(i,t*(8+i%4)+i,pl,0,0);}
 um.set(1,1,1);CV.count=N;CV.instanceMatrix.needsUpdate=true;CV.geometry.attributes.aM.needsUpdate=true;}
