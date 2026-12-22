/* Versão leve, para tempo real. Pega as peças do concept e:
   1. assa cada material procedural numa textura só (cor em rgb, relevo em a);
   2. funde tudo por material e quarteirão;
   3. calcula uma vez, por vértice, quanto céu cada ponto enxerga. */
import * as K from '../concept/kit.js';
const{T,V,MATS,GL,MANCHAS}=K;
/* lado da textura em metros (fiada inteira cabe um número exato de vezes) e resolução */
const LADO={tijolo:[4.68,2048],bloco:[5.04,2048],calcada:[7,2048],reboco:[5,1024],pedra:[2.6,1024],marmore:[3.2,1024],degrau:[5.1,1024],telha:[2.4,1024],madeira:[3,1024],terra:[9,1024],monte:[90,1024]},PAD=[1.8,512];
const RELEVO={tijolo:.03,bloco:.03,calcada:.045,reboco:.04,terra:.09,madeira:.016};
const MUNDO={tijolo:1,bloco:1,reboco:1,terra:1,monte:1,calcada:1};
const TX={};let RUIDO=null;
export const lado=k=>(LADO[k]||PAD)[0];
export function assa(rr){const cena=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;cena.add(q);
 const faz=(n,corpo,nome)=>{const rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});const t=rt.texture;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=8;t.name=nome;
  q.material=new T.ShaderMaterial({vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 w;${GL}\nvoid main(){${corpo}}`,depthTest:false,depthWrite:false,blending:T.NoBlending});const a=rr.getRenderTarget(),tm=rr.toneMapping;rr.toneMapping=T.NoToneMapping;rr.setRenderTarget(rt);rr.render(cena,cam);rr.setRenderTarget(a);rr.toneMapping=tm;q.material.dispose();return t;};
 for(const k in MATS){const D=MATS[k],[S,n]=LADO[k]||PAD,deit=k==='terra'||k==='monte'||k==='calcada';
  TX[k]=faz(n,`vec2 p=w*${S.toFixed(3)};vec3 vP=${deit?'vec3(p.x,0.,p.y)':k==='degrau'?'vec3(p.y,0.,p.x)':'vec3(p,.37)'},vNW=${deit?'vec3(0.,1.,0.)':'vec3(0.,0.,1.)'},vL=vec3(p,.2),vC=${k==='reboco'?'vec3(.36,.27,.17)':k==='calcada'||k==='terra'?'vec3(0.)':'vec3(1.)'};float vR=.5,vB=-100.;vec2 SQ=p;vec3 c=vec3(.5);float H=0.,rg=.8,mt=0.;{${D.g.replace('1.-.35*smoothstep(.62,.72','1.-.16*smoothstep(.55,.8')}}
   gl_FragColor=vec4(sqrt(clamp(c*${k==='pano'||k==='opaco'?'.8':'1.'},0.,1.)),clamp(H/${(RELEVO[k]||.012).toFixed(3)}*.9+.03,0.,1.));`,k);}
 RUIDO=faz(512,`vec3 p=vec3(w*9.,2.);gl_FragColor=vec4(smoothstep(.25,.75,fb(p)),smoothstep(.34,.6,fb(p*vec3(1.,1.,1.)+9.)),fb(p*3.),1.);`,'ruido');return TX;}
/* gancho comum: luz do céu por vértice multiplica só a luz indireta */
const gancho=(m,k)=>{m.vertexColors=true;m.onBeforeCompile=s=>{s.uniforms.tB={value:TX[k]};s.uniforms.tN={value:RUIDO};s.uniforms.hr={value:(RELEVO[k]||.012)/.9};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aS;varying float vS;varying vec3 vQ;varying vec2 vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=aS;vQ=position;vT=uv;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vS;varying vec3 vQ;varying vec2 vT;uniform sampler2D tB,tN;uniform float hr;')
   .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*vS+diffuseColor.rgb*vec3(.17,.125,.085)*(1.-vS);');
  if(!k)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=(.86+.28*texture2D(tN,(vQ.xz+vQ.y)*1.1).b)*(.93+.14*texture2D(tN,(vQ.xz-vQ.y)*5.3).b);');
  if(k)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec4 bt=texture2D(tB,vT);vec3 mb=texture2D(tN,vQ.xz*.045+vQ.y*.03).rgb;float es=texture2D(tN,vec2((vQ.x+vQ.z)*.16,vQ.y*.018)).g;diffuseColor.rgb*=bt.rgb*bt.rgb*(.78+.44*mb.r)${k==='telha'||k==='calcada'||k==='terra'||k==='monte'?'':'*mix(1.,.72+.28*es,1.-smoothstep(.4,.9,abs(normalize(cross(dFdx(vQ),dFdy(vQ))).y)))'};`)
   .replace('#include <normal_fragment_maps>',`{vec2 e1=dFdx(vT),e2=dFdy(vT);float ha=texture2D(tB,vT+e1).a-bt.a,hb=texture2D(tB,vT+e2).a-bt.a;vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);normal=normalize(abs(de)*normal-sign(de)*(ha*r1+hb*r2)*hr*-1.3);}`);};
 m.customProgramCacheKey=()=>'leve'+(k||'')+(m.map?'m':'')+(m.normalMap?'n':'');return m;};
const cacheM={};const matLeve=k=>cacheM[k]||(cacheM[k]=(()=>{const D=MATS[k],m=new T.MeshStandardMaterial({roughness:D.r,metalness:(D.m||0)*.7,side:k==='pano'||k==='madeira'?T.DoubleSide:T.FrontSide});m.name=k;return gancho(m,k);})());
/* ================= FUNDIR ================= */
const cel=[22,26];
export function funde(L,corta){const B=new Map(),v=V(0,0,0),n=V(0,0,0),nm=new T.Matrix3(),I=new T.Matrix4();let tri=0;
 const balde=(id,mat,u,w)=>{const k=id+'|'+Math.floor(u/cel[0])+'|'+Math.floor(w/cel[1]);let b=B.get(k);if(!b)B.set(k,b={mat,id,P:[],N:[],U:[],C:[],X:[]});return b;};
 for(const q of L){const g=q.g,nome=q.mt.name,proc=nome in MATS&&!q.mt.map,agua=!proc&&nome==='agua',pg=g.attributes.position,ng=g.attributes.normal,ug=g.attributes.uv,cg=g.attributes.aC,ix=g.index?g.index.array:null,nt=(ix?ix.length:pg.count)/3;
  const id=proc?nome:nome+q.mt.uuid,mat=proc?nome:q.mt,S=proc?lado(nome):1,uvm=q.mt.defines?.UVM===1;g.computeBoundingBox();const bb=g.boundingBox;
  q.m.forEach((M,ii)=>{const e=M.elements,s=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])];nm.getNormalMatrix(M);const r=q.r[ii],dim=[(bb.max.x-bb.min.x)*s[0],(bb.max.y-bb.min.y)*s[1],(bb.max.z-bb.min.z)*s[2]];
   const ct=v.set((bb.min.x+bb.max.x)/2,(bb.min.y+bb.max.y)/2,(bb.min.z+bb.max.z)/2).applyMatrix4(M),b=balde(id,mat,ct.x,ct.z);const cor=[q.c[ii*3],q.c[ii*3+1],q.c[ii*3+2]];
   let t=[1,1,1];if(proc){if(nome==='telha'){const k=.68+.62*r;t=r>.955?[1.5,1.35,1.2]:r<.09?[.55,.62,.72]:[k,k,k];}else if(nome==='reboco'){const k=.85+.3*r;t=[cor[0]/.36*k,cor[1]/.27*k,cor[2]/.17*k];}else if(nome==='pano'||nome==='opaco')t=cor.map(x=>x*1.25);else if(!MUNDO[nome]){const k=.84+.32*r;t=[k,k,k];}}
   const mapa=new Map(),rec=(i,ax,fn)=>{const key=i*4+ax;let j=mapa.get(key);if(j!==undefined)return j;j=b.P.length/3;mapa.set(key,j);v.fromBufferAttribute(pg,i);const l=[v.x*s[0],v.y*s[1],v.z*s[2]];v.applyMatrix4(M);n.fromBufferAttribute(ng,i).applyMatrix3(nm).normalize();b.P.push(v.x,v.y,v.z);b.N.push(n.x,n.y,n.z);
     let uu,vv;if(!proc){uu=ug?ug.getX(i):0;vv=ug?ug.getY(i):0;const tm=q.mt.map;if(tm&&tm.flipY){}}else if(uvm){uu=ug.getX(i)/S;vv=ug.getY(i)/S;}
      else if(nome==='degrau'){uu=(v.z+r*40)/S;vv=(l[0]+l[1])/S;}
      else if(MUNDO[nome]){if(ax===1){uu=v.x/S;vv=v.z/S;}else{uu=(v.x*-fn[2]+v.z*fn[0])/S;vv=v.y/S;}}
      else{const o=ax===0?[1,2]:ax===1?[0,2]:[0,1];if(ax===0&&dim[2]>dim[1])o.reverse();else if(ax!==0&&dim[o[1]]>dim[o[0]])o.reverse();uu=(l[o[0]]+r*37)/S;vv=(l[o[1]]+r*53)/S;}
     b.U.push(uu,vv);if(cg&&nome==='opaco')b.C.push(cg.getX(i)*1.25,cg.getY(i)*1.25,cg.getZ(i)*1.25);else if(nome==='calcada'&&cg){const k=1+.55*cg.getX(i);b.C.push(k,k,k);}else if(nome==='terra'&&cg){const k=cg.getX(i);b.C.push(1+.3*k,1+.1*k,1+.15*k);}else b.C.push(...t);return j;};
   const a=V(0,0,0),c=V(0,0,0),d=V(0,0,0),e1=V(0,0,0),e2=V(0,0,0),ln=V(0,0,0),gros=!agua&&(MUNDO[nome]||q.mt.map||nome==='marmore'||nome==='pedra'||nome==='degrau');
   for(let k=0;k<nt;k++){const i0=ix?ix[k*3]:k*3,i1=ix?ix[k*3+1]:k*3+1,i2=ix?ix[k*3+2]:k*3+2;a.fromBufferAttribute(pg,i0).applyMatrix4(M);c.fromBufferAttribute(pg,i1).applyMatrix4(M);d.fromBufferAttribute(pg,i2).applyMatrix4(M);if(corta&&corta(nome,a,c,d))continue;e1.subVectors(c,a);e2.subVectors(d,a);ln.crossVectors(e1,e2);const ar=ln.length();if(ar<1e-9)continue;ln.divideScalar(ar);
     let ax=0,fn=[ln.x,ln.y,ln.z];if(proc&&!uvm){if(MUNDO[nome]){ax=Math.abs(ln.y)>.75?1:0;const h=Math.hypot(ln.x,ln.z)||1;fn=[ln.x/h,0,ln.z/h];}else{/* eixo na peça, não no mundo */e1.set(pg.getX(i1)-pg.getX(i0),pg.getY(i1)-pg.getY(i0),pg.getZ(i1)-pg.getZ(i0)).multiply(d.set(...s));e2.set(pg.getX(i2)-pg.getX(i0),pg.getY(i2)-pg.getY(i0),pg.getZ(i2)-pg.getZ(i0)).multiply(d);e1.cross(e2);const x=Math.abs(e1.x),y=Math.abs(e1.y),z=Math.abs(e1.z);ax=y>=x&&y>=z?1:x>z?0:2;}}
     const j=[rec(i0,ax,fn),rec(i1,ax,fn),rec(i2,ax,fn)];const det=M.determinant()<0;if(det)j.reverse();if(gros)reparte(b,j,nome==='monte'?999:MUNDO[nome]||q.mt.map?2.6:3.4);else b.X.push(...j);}});}
 return[...B.values()].filter(b=>b.X.length);}
/* triângulo grande vira vários: a luz por vértice precisa de vértice */
function reparte(b,j,mx){const p=[j],P=b.P;while(p.length){const t=p.pop();let m=0,w=0;for(let k=0;k<3;k++){const a=t[k]*3,c=t[(k+1)%3]*3,d=Math.hypot(P[a]-P[c],P[a+1]-P[c+1],P[a+2]-P[c+2]);if(d>m){m=d;w=k;}}if(m<=mx){b.X.push(...t);continue;}const i=t[w],o=t[(w+1)%3],z=t[(w+2)%3],n=P.length/3;const E=b.E||(b.E=new Map()),ke=i<o?i+'_'+o:o+'_'+i;let h=E.get(ke);if(h===undefined){h=n;E.set(ke,h);for(const[A,s]of[[P,3],[b.N,3],[b.U,2],[b.C,3]])for(let q=0;q<s;q++)A.push((A[i*s+q]+A[o*s+q])/2);}p.push([i,h,z],[h,o,z]);}}
/* ================= LUZ DO CÉU POR VÉRTICE ================= */
export function ceu(rr,Bs,alvo,raio,N=56){const n=1024,rt=new T.WebGLRenderTarget(n,n,{}),cam=new T.OrthographicCamera(-raio,raio,raio,-raio,1,raio*4),cena=new T.Scene(),md=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),px=new Uint8Array(n*n*4);
 for(const b of Bs){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setIndex(b.X);b.g0=g;if(b.id==='monte'||b.id.startsWith('agua')||b.id.startsWith('jato')||b.id.startsWith('fogo'))continue;const m=new T.Mesh(g,md);m.frustumCulled=false;cena.add(m);}
 for(const b of Bs){b.s=new Float32Array(b.P.length/3);b.w=new Float32Array(b.P.length/3);}const cc=rr.getClearColor(new T.Color()),ca=rr.getClearAlpha();rr.setClearColor(0xffffff,1);const tm=rr.toneMapping;rr.toneMapping=T.NoToneMapping;const M=new T.Matrix4();
 for(let k=0;k<N;k++){const y=(k+.5)/N*.97+.02,f=Math.sqrt(1-y*y),a=k*2.39996,d=[Math.cos(a)*f,y,Math.sin(a)*f];cam.position.set(alvo.x+d[0]*raio*2,alvo.y+d[1]*raio*2,alvo.z+d[2]*raio*2);cam.lookAt(alvo);cam.updateMatrixWorld();rr.setRenderTarget(rt);rr.clear();rr.render(cena,cam);rr.readRenderTargetPixels(rt,0,0,n,n,px);M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const e=M.elements,vz=.14/(raio*4);
  for(const b of Bs){const P=b.P,Q=b.N,L=b.s.length;for(let i=0;i<L;i++){const i3=i*3,co=Q[i3]*d[0]+Q[i3+1]*d[1]+Q[i3+2]*d[2];if(co<=0)continue;b.w[i]+=co;const x=P[i3]+Q[i3]*.13,yy=P[i3+1]+Q[i3+1]*.13,z=P[i3+2]+Q[i3+2]*.13;const u=((e[0]*x+e[4]*yy+e[8]*z+e[12])*.5+.5)*n|0,w=((e[1]*x+e[5]*yy+e[9]*z+e[13])*.5+.5)*n|0;if(u<0||w<0||u>=n||w>=n){b.s[i]+=co;continue;}const o=(w*n+u)*4,dz=px[o+3]/256+px[o+2]/65536+px[o+1]/16777216;const D=(e[2]*x+e[6]*yy+e[10]*z+e[14])*.5+.5;if(D-vz<dz)b.s[i]+=co;}}}
 rr.setRenderTarget(null);rr.setClearColor(cc,ca);rr.toneMapping=tm;rt.dispose();md.dispose();}
/* fuligem, umidade e musgo entram na cor do vértice */
const mancha=b=>{const C=b.C,P=b.P;for(const[x,y,z,r,t]of MANCHAS){for(let i=0;i<P.length;i+=3){const dx=P[i]-x,dy=(P[i+1]-y)*(t?.5:.45),dz=P[i+2]-z,d=Math.sqrt(dx*dx+dy*dy+dz*dz)/r;if(d>=1)continue;const f=Math.min(1,(1-d)*1.4)*(.7+.3*Math.sin(P[i]*7+P[i+2]*9+P[i+1]*5));if(!t){const k=1-.72*f;C[i]*=k;C[i+1]*=k;C[i+2]*=k;}else{C[i]*=1-.55*f;C[i+1]*=1-.45*f;C[i+2]*=1-.58*f;}}}};
export function monta(Bs,cena,especial){let tri=0,des=0;const S=[];for(const b of Bs){const pr=typeof b.mat==='string';if(pr&&b.id!=='monte')mancha(b);const g=b.g0||new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setIndex(b.X);g.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.U,2));const esc=b.s?b.s.map((x,i)=>b.w[i]>0?.10+.9*x/b.w[i]:.3):new Float32Array(b.P.length/3).fill(1);g.setAttribute('aS',new T.BufferAttribute(esc,1));
   let m;if(pr)m=especial?.[b.id]||matLeve(b.id);else if(b.mat.isMeshBasicMaterial||b.mat.transparent)m=b.mat;else{m=cacheM[b.id]||(cacheM[b.id]=(()=>{const o=b.mat,q=new T.MeshStandardMaterial({map:o.map,normalMap:o.normalMap,color:o.color,roughness:o.name==='marmore'?.42:o.roughness,alphaTest:o.alphaTest,side:o.side});q.name=o.name;return gancho(q,null);})());b.C=b.C.map(()=>1);}
   g.setAttribute('color',new T.Float32BufferAttribute(b.C,3));g.computeBoundingSphere();const o=new T.Mesh(g,m);o.name=b.id;o.castShadow=!(m.transparent||m.isMeshBasicMaterial||b.id==='monte'||b.id==='agua');o.receiveShadow=true;o.matrixAutoUpdate=false;cena.add(o);S.push(o);tri+=b.X.length/3;des++;for(const k of['P','N','U','C','X','E','s','w'])b[k]=null;}return{tri,des,S};}
export{TX,RUIDO,matLeve,gancho};
