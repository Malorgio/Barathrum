/* Materiais do trecho: foto CC0 (Poly Haven) com sujeira que tem causa: respingo no pé, escorrido, musgo onde não bate sol.
   A luz do céu e a dos lampiões é calculada uma vez, por vértice, com oclusão, e não custa nada por quadro. */
import {THREE,M,R,ss,fazMateriais} from '../base.js';
const RUI=`varying vec3 vMun;varying vec3 vNm;varying vec4 vE;
uniform sampler2D tRu;
/* ruído 3D lido de uma textura de 256: uma leitura no lugar de oito contas */
float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 a=texture2D(tRu,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;return mix(a.x,a.y,f.z);}`;
const RU=(()=>{const N=256,v=new Uint8Array(N*N),d=new Uint8Array(N*N*4);let q=90127;for(let i=0;i<v.length;i++){q=(Math.imul(q,1664525)+1013904223)>>>0;v[i]=q>>>24;}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=(y*N+x)*4;d[k]=v[y*N+x];d[k+1]=v[((y+17)%N)*N+(x+37)%N];d[k+3]=255;}const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;})();
/* o: sat (0 cinza..1 foto), musgo, escorre, pe (respingo), molha (brilho da chuva), t2 (segunda foto por manchas) */
export const veste=(m,o={})=>{const q={sat:1,musgo:.5,escorre:.5,pe:.5,molha:.3,corte:.6,mundo:0,deitado:0,lampiao:1,brilho:0,...o};m.vertexColors=true;m.userData.f=1;
  m.onBeforeCompile=s=>{s.uniforms.tRu={value:RU};if(q.t2){s.uniforms.t2={value:q.t2.map};s.uniforms.t2n={value:q.t2.normalMap};}
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aE;varying vec4 vE;varying vec3 vMun;varying vec3 vNm;').replace('#include <begin_vertex>',`#include <begin_vertex>
    vE=aE;vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
    #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
    #endif
    wq=modelMatrix*wq;vMun=wq.xyz;vNm=normalize(mat3(modelMatrix)*wn);
    ${q.mundo?`{vec3 an=abs(vNm);vec2 u=(${q.deitado?'true':'an.y>.72'}?wq.xz${q.deitado?'+wq.y*vec2(.6,.8)':''}:an.x>an.z?wq.zy:wq.xy)/${q.mundo.toFixed(2)};
    #ifdef USE_INSTANCING
      vec3 ip=instanceMatrix[3].xyz;u+=fract(sin(vec2(dot(ip.xz,vec2(12.9,78.2)),dot(ip.zx,vec2(39.3,11.1))))*437.5);
    #endif
    #ifdef USE_MAP
      vMapUv=u;
    #endif
    #ifdef USE_NORMALMAP
      vNormalMapUv=u;
    #endif
    #ifdef USE_ROUGHNESSMAP
      vRoughnessMapUv=u;
    #endif
    }`:''}`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+RUI+(q.t2?'\nuniform sampler2D t2,t2n;float cai=0.;':''))
    .replace('#include <map_fragment>',`#ifdef USE_MAP
      vec4 bt=texture2D(map,vMapUv);${q.t2?`{float a=mn(vMun*.62+3.)*.62+mn(vMun*2.3)*.28+mn(vMun*7.)*.10;a+=.16*smoothstep(1.2,.0,vE.z*5.);cai=smoothstep(${q.corte.toFixed(2)},${(q.corte+.035).toFixed(3)},a);float bo=smoothstep(${(q.corte-.05).toFixed(3)},${q.corte.toFixed(2)},a)*(1.-cai);bt.rgb=mix(bt.rgb*(1.-.45*bo),texture2D(t2,vMapUv*1.35).rgb*.30,cai);}`:''}
      bt.rgb=mix(vec3(dot(bt.rgb,vec3(.3,.59,.11))),bt.rgb,${q.sat.toFixed(2)});diffuseColor*=bt;
    #endif`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     float n1=mn(vMun*.23),n2=mn(vMun*.95+7.),n4=mn(vMun*3.3),n5=mn(vMun*11.);float lado=1.-abs(vNm.y);
     diffuseColor.rgb*=mix(.74,1.14,n1)*mix(.86,1.1,n2);
     diffuseColor.rgb*=1.-lado*${(.55*q.escorre).toFixed(3)}*smoothstep(.45,.78,mn(vMun*vec3(3.1,.16,3.1)))*(.6+.4*n5);
     float solo=vE.z*5.;float pe=lado*smoothstep(.85+.5*n4,.0,solo)*${q.pe.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.036,.028,.020)*(.7+.6*n5),pe*.72);
     float cima=clamp(vNm.y,0.,1.),norte=clamp(-vNm.z*.8-vNm.x*.3,0.,1.);
     float mu=smoothstep(.50,.72,n4*.42+n2*.42+n5*.16+.10*norte+.09*cima+.10*smoothstep(.7,.0,solo)-.07)*${q.musgo.toFixed(2)};
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.030,.038,.012),vec3(.085,.092,.030),n5)*(.6+.8*n4),mu*.85);
     float molh=${q.molha.toFixed(2)}*smoothstep(.30,.62,n1*.5+n2*.5+.18*cima);diffuseColor.rgb*=1.-.36*molh;`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(mix(roughnessFactor,.30+.18*n5,molh*(.35+.65*cima))+mu*.3,.12,1.);`)
    .replace('#include <normal_fragment_maps>',q.t2?`#ifdef USE_NORMALMAP
      vec3 mapN=mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(t2n,vNormalMapUv*1.35).xyz,cai)*2.-1.;mapN.xy*=normalScale;normal=normalize(tbn*mapN);
     #endif`:'#include <normal_fragment_maps>')
    .replace('#include <aomap_fragment>',`float cs=.16+.84*vE.x;reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*cs+diffuseColor.rgb*vec3(.16,.145,.12)*(1.-cs);reflectedLight.indirectSpecular*=${q.brilho?`mix(${q.brilho.toFixed(2)},1.,cs)`:'cs'};
     float lz=vE.y*vE.y*${(3.4*q.lampiao).toFixed(2)};reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.54,.24)*lz;`);};
  const chave='f'+JSON.stringify({...q,t2:q.t2?1:0});m.customProgramCacheKey=()=>chave;return m;};
const carrega=(n,cor)=>new Promise((k,e)=>new THREE.TextureLoader().load(new URL('tex/'+n+'.jpg',import.meta.url).href,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;k(t);},0,()=>e(new Error('textura '+n))));
export const MADEIRA={F:[]};
export const materiais=async()=>{fazMateriais(.25);const N=['rough_plaster_brick_04','damaged_plaster','weathered_brown_planks','castle_brick_02_red','sandstone_blocks_05','rock_wall_08','brown_mud_leaves_01'],T={};
  await Promise.all(N.map(async n=>{const t={map:await carrega(n+'_c',1),normalMap:await carrega(n+'_n')};if(!/rock_wall|brown_mud/.test(n))t.roughnessMap=await carrega(n+'_r');T[n]=t;}));
  const[cim,reb,tab,tij,can,mur,lam]=N.map(n=>T[n]);
  /* onde começa e termina cada tábua da foto: a peça de madeira nunca pega a junta */
  {const c=document.createElement('canvas'),im=tab.map.image,H=512;c.width=64;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,64,H);const d=g.getImageData(0,0,64,H).data,l=[];for(let j=0;j<H;j++){let s=0;for(let i=0;i<64;i++){const k=(j*64+i)*4;s+=d[k]+d[k+1]+d[k+2];}l.push(s/64);}
   const med=l.map((_,j)=>{let s=0;for(let k=-14;k<=14;k++)s+=l[(j+k+H)%H];return s/29;});const J=[];for(let j=2;j<H-2;j++)if(l[j]<med[j]*.80&&l[j]<=l[j-1]&&l[j]<=l[j+1]&&(!J.length||j-J[J.length-1]>18))J.push(j);for(let i=1;i<J.length;i++)if(J[i]-J[i-1]>26)MADEIRA.F.push([1-(J[i]-5)/H,1-(J[i-1]+5)/H]);if(MADEIRA.F.length<3)MADEIRA.F=[...Array(9)].map((_,i)=>[(i+.12)/9.3,(i+.88)/9.3]);}
  const mat=(t,c,o,x={})=>veste(new THREE.MeshStandardMaterial({...t,color:new THREE.Color(...c),roughness:1,metalness:0,normalScale:new THREE.Vector2(x.n??1,x.n??1),...x.m}),o);
  M.entulhoU=mat(mur,[2.5,2.45,2.3],{sat:.8,musgo:.75,escorre:.6,pe:.8,molha:.45},{n:1.7});
  M.entulho=mat(mur,[2.3,2.28,2.15],{sat:.8,musgo:1,escorre:.5,pe:.8,molha:.5},{n:1.7});
  M.rebocoU=mat(cim,[2.02,1.92,1.72],{sat:.55,musgo:.25,escorre:1,pe:.6,molha:.2,t2:reb,corte:.615},{n:1.2});
  M.silharU=mat(cim,[1.5,1.47,1.36],{sat:.6,musgo:.7,escorre:.5,pe:.8,molha:.5},{n:1.8});M.lisaU=M.silharU;
  M.silhar=mat(can,[.72,.73,.70],{sat:.35,musgo:.5,escorre:1,pe:.5,molha:.2,mundo:4.4},{n:1.2});
  M.lisa=mat(cim,[1.45,1.44,1.36],{sat:.5,musgo:.6,escorre:.7,pe:.5,molha:.4,mundo:1.9},{n:1.5});
  M.megalito=mat(cim,[.92,.95,.92],{sat:.35,musgo:1,escorre:.6,pe:.8,molha:.6,mundo:2.6},{n:2.6});
  M.madeira=mat(tab,[1.12,1.02,.90],{sat:.55,musgo:.22,escorre:.5,pe:.5,molha:.3},{n:1.5});M.madW=M.madeira;
  M.terra=mat(lam,[.62,.62,.62],{sat:.45,musgo:.55,escorre:0,pe:0,molha:.8,mundo:2.7},{n:1.6});
  M.pedraRua=mat(cim,[1.12,1.10,1.05],{sat:.5,musgo:.34,escorre:0,pe:0,molha:1.15,mundo:1.1,deitado:1,brilho:.35},{n:1.5});
  M.telha=mat(cim,[1.5,1.5,1.5],{sat:.35,musgo:.8,escorre:.2,pe:0,molha:.55,mundo:.9},{n:1.5});
  M.tijolo=mat(tij,[.62,.55,.50],{sat:.55,musgo:.5,escorre:.9,pe:0,molha:.3},{n:1.4});
  M.chumbo=mat(cim,[.8,.86,.94],{sat:.1,musgo:.2,escorre:1,pe:0,molha:.8,mundo:2},{n:.6});
  for(const k of['pano','folha','cera','gente'])M[k]=veste(M[k].clone(),{lampiao:k==='folha'?.35:1,musgo:0,escorre:k==='pano'?.6:0,pe:k==='pano'?.4:0,molha:0,mundo:k==='pano'?1.6:0});M.folha.side=THREE.DoubleSide;M.folha.map=M.folha.normalMap=M.folha.roughnessMap=null;M.folha.color.setRGB(.42,.44,.36);M.folha.emissive.setRGB(0,0,0);M.folha.roughness=.7;
  {const b=M.folha.onBeforeCompile;M.folha.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'));};}
  M.ferro=veste(new THREE.MeshStandardMaterial({color:0x2a2622,metalness:.55,roughness:.62}),{musgo:0,escorre:.3,pe:.2,molha:.2});M.bronze=veste(new THREE.MeshStandardMaterial({color:0x6a5836,metalness:.7,roughness:.5}),{musgo:.35,escorre:.8,pe:0,molha:.1});M.breu=veste(new THREE.MeshStandardMaterial({color:0x0a0908,roughness:1}),{musgo:0,pe:0,molha:0});
  return M;};
/* madeira: veio no comprimento da peça, cada peça pega outra tábua da foto */
export const uvMad=g=>{const p=g.attributes.position,n=g.attributes.normal,b=new THREE.Box3().setFromBufferAttribute(p),t=b.getSize(new THREE.Vector3()).toArray(),L=t.indexOf(Math.max(...t)),o=[0,1,2].filter(i=>i!==L),u=new Float32Array(p.count*2),u0=R()*7,F=MADEIRA.F,mi=b.min.toArray(),E=1.9,q=[p.array,n.array];const f=[0,1,2,3].map(()=>F[R()*F.length|0]);
  for(let i=0;i<p.count;i++){const N=[Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i))],P=[p.getX(i),p.getY(i),p.getZ(i)],k=N[o[0]]>N[o[1]]?1:0,c=o[k],w=f[k],s=(P[c]-mi[c]),vao=(w[1]-w[0])*E;/* peça larga demais para uma tábua: estica um pouco */const e=Math.max(1,t[c]/vao);u[i*2]=u0+(P[L]-mi[L])/E;u[i*2+1]=w[0]+s/e/E;}
  g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
/* subdivide aresta maior que 'max': a parede ganha vértices para a luz e para entortar. Mesma aresta, mesmo corte: não abre fresta */
export const fina=(g,max,v=4)=>{g=g.index?g.toNonIndexed():g;const K=['position','uv'].filter(k=>g.attributes[k]);for(let r=0;r<v;r++){const p=g.attributes.position.array,O={};for(const k of K)O[k]=[];let mudou=false;const n=p.length/9;for(let t=0;t<n;t++){const V=[0,1,2].map(i=>t*3+i),d=(a,b)=>Math.hypot(p[a*3]-p[b*3],p[a*3+1]-p[b*3+1],p[a*3+2]-p[b*3+2])>max,c=[d(V[0],V[1]),d(V[1],V[2]),d(V[2],V[0])],m=c.filter(Boolean).length;
    const ex=(...L)=>{for(const k of K){const a=g.attributes[k].array,z=g.attributes[k].itemSize;for(const e of L){if(typeof e==='number')for(let i=0;i<z;i++)O[k].push(a[e*z+i]);else for(let i=0;i<z;i++)O[k].push((a[e[0]*z+i]+a[e[1]*z+i])/2);}}};
    if(!m){ex(...V);continue;}mudou=true;let j=0;const[A,B,C]=V;const ab=[A,B],bc=[B,C],ca=[C,A];
    if(m===3)ex(A,ab,ca,ab,B,bc,ca,bc,C,ab,bc,ca);else if(m===1){if(c[0])ex(A,ab,C,ab,B,C);else if(c[1])ex(A,B,bc,A,bc,C);else ex(A,B,ca,ca,B,C);}
    else{if(!c[0])ex(A,B,bc,A,bc,ca,ca,bc,C);else if(!c[1])ex(B,C,ca,B,ca,ab,ab,ca,A);else ex(C,A,ab,C,ab,bc,bc,ab,B);}}
   const h=new THREE.BufferGeometry();for(const k of K)h.setAttribute(k,new THREE.BufferAttribute(new Float32Array(O[k]),g.attributes[k].itemSize));g=h;if(!mudou)break;}g.computeVertexNormals();return g;};
/* ---- luz calculada: grade de blocos de 30 cm; cada vértice olha 20 direções do céu e os lampiões por perto ---- */
export class Luz{constructor(x0,y0,z0,x1,y1,z1,e=.3){Object.assign(this,{x0,y0,z0,e});this.nx=Math.ceil((x1-x0)/e);this.ny=Math.ceil((y1-y0)/e);this.nz=Math.ceil((z1-z0)/e);this.G=new Uint8Array(this.nx*this.ny*this.nz);this.C=new Map();this.D=[];const n=20;for(let i=0;i<n;i++){const y=.12+.86*(i+.5)/n,a=i*2.39996,r=Math.sqrt(1-y*y);this.D.push([Math.cos(a)*r,y,Math.sin(a)*r]);}this.L=[];}
  i(x,y,z){const a=Math.floor((x-this.x0)/this.e),b=Math.floor((y-this.y0)/this.e),c=Math.floor((z-this.z0)/this.e);return a<0||b<0||c<0||a>=this.nx||b>=this.ny||c>=this.nz?-1:(c*this.ny+b)*this.nx+a;}
  poe(g,m){const p=g.attributes.position,I=g.index,n=(I?I.count:p.count)/3,v=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],q=new THREE.Vector3();for(let t=0;t<n;t++){for(let k=0;k<3;k++){v[k].fromBufferAttribute(p,I?I.getX(t*3+k):t*3+k);if(m)v[k].applyMatrix4(m);}const l=Math.max(v[0].distanceTo(v[1]),v[1].distanceTo(v[2]),v[2].distanceTo(v[0])),s=Math.min(60,Math.ceil(l/this.e*1.5));for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++){const a=i/s,b=j/s;q.copy(v[0]).multiplyScalar(1-a-b).addScaledVector(v[1],a).addScaledVector(v[2],b);const k=this.i(q.x,q.y,q.z);if(k>=0)this.G[k]=1;}}}
  livre(x,y,z,dx,dy,dz,L){const p=this.e*.8;for(let t=0;t<L;t+=p){const k=this.i(x+dx*t,y+dy*t,z+dz*t);if(k<0)return true;if(this.G[k])return false;}return true;}
  em(x,y,z,nx,ny,nz){const Q=v=>Math.round(v/.14),k=((Q(x-this.x0)*4001+Q(y-this.y0))*4001+Q(z-this.z0))*27+(Math.round(nx)+1)*9+(Math.round(ny)+1)*3+Math.round(nz)+1;let r=this.C.get(k);if(r)return r;const a=x+nx*.42,b=y+ny*.42+.04,c=z+nz*.42;let s=0,w=0;for(const d of this.D){const f=Math.max(0,d[0]*nx+d[1]*ny+d[2]*nz);if(f<=.02)continue;w+=f;if(this.livre(a,b,c,...d,10))s+=f;}
   let l=0;for(const q of this.L){const dx=q[1]-x,dy=q[2]-y,dz=q[3]-z,d2=dx*dx+dy*dy+dz*dz;if(d2>90)continue;const d=Math.sqrt(d2)||1,f=Math.max(0,(dx*nx+dy*ny+dz*nz)/d*.82+.18);if(!f)continue;if(d>.9&&!this.livre(a,b,c,dx/d,dy/d,dz/d,d-.75))continue;l+=q[4]*f/(d2+.35);}
   r=[w?s/w:.4,Math.min(1,Math.sqrt(l/3.4))];this.C.set(k,r);return r;}
  /* chao: altura do chão em (x,z), para o respingo no pé da parede */
  assa(o,chao){const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,m=o.matrixWorld,v=new THREE.Vector3(),w=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(m);const por=(i,A,x,y,z,a,b,c)=>{const r=this.em(x,y,z,a,b,c);A[i*4]=r[0]*255;A[i*4+1]=r[1]*255;A[i*4+2]=Math.max(0,Math.min(1,(y-chao(x,z))/5))*255;A[i*4+3]=255;};
   if(o.isInstancedMesh){const A=new Uint8Array(o.count*4),q=new THREE.Matrix4();for(let i=0;i<o.count;i++){o.getMatrixAt(i,q);v.setFromMatrixPosition(q);por(i,A,v.x,v.y+.12,v.z,0,1,0);}g.setAttribute('aE',new THREE.InstancedBufferAttribute(A,4,true));return;}
   const A=new Uint8Array(p.count*4);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);w.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(nm).normalize();por(i,A,v.x,v.y,v.z,w.x,w.y,w.z);}g.setAttribute('aE',new THREE.BufferAttribute(A,4,true));}}
