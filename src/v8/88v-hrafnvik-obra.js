/* ---------- V8.88v — HRAFNVIK: A OBRA ----------
   GERADO por ferramentas/hrafnvik.py (molde: ferramentas/hrafnvik-obra.js; a parte de abrir o pacote e trocar os níveis vem de salmoura-obra.js).
   Eixos da planta: X ao longo do fiorde, Z+ para a água, altura contada da água (y = −6). */
{
  const S=V8.hrafnvik,PL_=S.P,AG=-6,hyp=Math.hypot,{ss,clamp}=V8,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.position.set(PL_.O[0],AG,PL_.O[1]);raiz.rotation.y=-Math.PI/4;raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);S.grupo=raiz;S.tex=()=>[TX,U.tN];
  const NL=6,U={luz:{value:[...Array(NL)].map(()=>new THREE.Vector4(0,-99,0,0))},noite:{value:0},forca:{value:1},t:{value:0},tN:{value:null},ceu:{value:new THREE.Color(.5,.55,.6)}};
  /* de longe a cidade usa o mesmo ar do terreno: com a névoa comum ela ficava cinza, em remendo, ao lado da rocha escura da ilha *//* (a mesma conta do Q.ar de Anathelion, que só existe com Anathelion ligada) */
  /* y: quem já leva a altura ao pixel com outro nome passa a expressão; um dado a mais por vértice custava 2 ms na cidade */
  V8.arLonge=(s,y)=>{const U=V8.serraU||{};Object.assign(s.uniforms,{arH:V8.aerial.hor,arK:V8.aerial.k,arF:U.uFn||{value:0},arC:U.uFecha||{value:1},arN:U.uNv||V8.aerial.hor});
    if(!y)s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vArY;').replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvArY=(modelMatrix*instanceMatrix*vec4(position,1.)).y;\n#else\nvArY=(modelMatrix*vec4(position,1.)).y;\n#endif\n');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+(y?'':'varying float vArY;')+'uniform vec3 arH,arN;uniform float arK,arF,arC;').replace('#include <opaque_fragment>',`#include <opaque_fragment>
      if(vFogDepth>150.){/* de perto o ar não muda nada: nem se faz a conta (em cada parede e telhado eram 2 a 4 ms) */${y?`float vArY=${y};`:''}float af=1.-exp(-max(vFogDepth-150.,0.)*arK*.35*mix(1.,.34,smoothstep(10.,190.,vArY)));af*=mix(1.,.80,smoothstep(40.,220.,vArY));float pe_=arF*(1.-smoothstep(12.,95.,vArY));gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(arH*mix(1.,arC,smoothstep(10.,125.,vArY)),arN,pe_),max(af,pe_*smoothstep(230.,340.,vFogDepth)*.94));}`)
      .replace('#include <fog_fragment>','if(vFogDepth<340.){vec3 puroM=gl_FragColor.rgb;\n#include <fog_fragment>\nif(vFogDepth>230.)gl_FragColor.rgb=mix(gl_FragColor.rgb,puroM,smoothstep(230.,340.,vFogDepth));}');};
  /* em toda a cidade: telhado e parede também se veem a 300 m, e com a névoa comum viravam cinza claro */
  const boia=s=>V8.arLonge(s,'12.');
  const TX={},LIM=[9,36],SOMBRA=new Set(['alcatrao','cinza','escama','turfa','pedra','casca','pinho']);let O=null,fase=0;S.U=U;
  /* ================= MATERIAIS ================= */
  /* o ruído da prévia, numa textura 3D de período 16: r = um sorteio liso, g = quatro oitavas somadas */
  const fazRuido=async()=>{const N=128,am=[.5,.25,.125,.095],sd=[];let a0=77;const R=()=>{a0=a0+0x6D2B79F5|0;let t=Math.imul(a0^a0>>>15,1|a0);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    for(let o=0;o<4;o++){const w=16<<o,a=new Float32Array(w*w*w);for(let i=0;i<a.length;i++)a[i]=R();const i0=new Uint16Array(N),i1=new Uint16Array(N),f=new Float32Array(N);for(let i=0;i<N;i++){const x=i/N*w,k=Math.floor(x),t=x-k;i0[i]=k%w;i1[i]=(k+1)%w;f[i]=t*t*(3-2*t);}sd.push([w,a,i0,i1,f]);await respira();}
    const D=new Uint8Array(N*N*N*2);let k=0;for(let z=0;z<N;z++){for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,b=0;for(let o=0;o<4;o++){const[w,a,i0,i1,f]=sd[o],X0=i0[x],X1=i1[x],Y0=i0[y]*w,Y1=i1[y]*w,Z0=i0[z]*w*w,Z1=i1[z]*w*w,fx=f[x],fy=f[y],fz=f[z];
       const p=(a[X0+Y0+Z0]*(1-fx)+a[X1+Y0+Z0]*fx)*(1-fy)+(a[X0+Y1+Z0]*(1-fx)+a[X1+Y1+Z0]*fx)*fy,q=(a[X0+Y0+Z1]*(1-fx)+a[X1+Y0+Z1]*fx)*(1-fy)+(a[X0+Y1+Z1]*(1-fx)+a[X1+Y1+Z1]*fx)*fy,v=p*(1-fz)+q*fz;if(!o)b=v;s+=v*am[o];}D[k++]=b*255;D[k++]=s*255;}if(z%8===7)await respira();}
    const t=new THREE.Data3DTexture(D,N,N,N);t.format=THREE.RGFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.unpackAlignment=1;t.needsUpdate=true;return t;};
  /* a mesma tabela serve a Salmoura: quem chegar primeiro faz, a outra espera */
  let tabela=null;V8.ruido3=()=>tabela||(tabela=fazRuido());const ruido=async()=>{U.tN.value=await V8.ruido3();};
  const GLB=`uniform highp sampler3D tN;float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float vn(vec3 p){return texture(tN,p*.0625).r;}float fb(vec3 p){return texture(tN,p*.0625).g;}\n`;
  /* as fotos são as que o jogo já tem */
  const FT={tMad:'madeira_diff',tRoc:'megalito_diff',tGra:'forrest_ground_01_diff',tTer:'brown_mud_leaves_01_diff',tPed:'cobblestone_floor_04_diff',tCas:'bark_brown_02_diff'};
  const fotos=async()=>{const L=new THREE.TextureLoader();await ruido();for(const k in FT){const x=await L.loadAsync(V8_TEX[FT[k]]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=6;x.colorSpace=THREE.SRGBColorSpace;TX[k]={value:x};}};
  const LAMP=`uniform vec4 lz[${NL}];uniform float uFo;`,SOMA=`if(uFo>.01){vec3 s=vec3(0.);for(int i=0;i<${NL};i++){vec3 d=lz[i].xyz-vP;float q=dot(d,d);s+=lz[i].w*max(.16,dot(normalize(d),vNW)*.6+.4)/(1.+q*.24)*smoothstep(330.,90.,q);}totalEmissiveRadiance+=diffuseColor.rgb*s*vec3(1.,.46,.18)*uFo;}`;
  /* fumaça, névoa da queda, água que cai e chama da lareira */
  const veu=(q,H)=>{const m=new THREE.ShaderMaterial({name:'veu',side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:{s:U.t,lv:U.ceu,tN:U.tN},vertexShader:`varying vec2 v;varying float r;attribute float aR;void main(){v=uv;r=aR;vec4 w=vec4(position,1.);
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*w;}`,fragmentShader:`varying vec2 v;varying float r;uniform float s;uniform vec3 lv;${GLB}void main(){float d=0.;vec3 c=vec3(0.);${H.VEUS[q.veu]}gl_FragColor=vec4(c,clamp(d,0.,1.)*${{fumo:'.30',nevoa:'.45'}[q.veu]||'1.'});
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`});m.userData.v8a=true;return m;};
  /* quem não tem altura (longe, capim, corda, osso) não paga a conta do relevo: ela daria zero em todo pixel */
  const semRelevo=g=>/H=0\.;/.test(g)&&!/[^a-zA-Z]H=(?!0\.;)/.test(g);
  const mat=(q,H)=>{if(q.veu)return veu(q,H);const D=H.F[q.n],plano=semRelevo(D.g),m=new THREE.MeshStandardMaterial({roughness:D.r??.9,metalness:D.m||0,side:q.n==='chao'?THREE.DoubleSide:q.lado});m.name=q.n;m.userData.mio=q.mio;if(q.n==='brilho'){m.emissive.setRGB(1,.36,.085);m.emissiveIntensity=1.9;m.userData.ei=1.9;}
    m.defines={...m.defines,UVM:q.uv?1:0};
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,TX,S.mais||{},{tN:U.tN,lz:U.luz,uFo:U.forca});
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
       varying vec3 vP,vNW,vNL,vL,vC;varying float vR;varying vec2 vU;attribute float aR;attribute vec3 aC;`).replace('#include <begin_vertex>',`#include <begin_vertex>
       mat4 W=mat4(1.);
       #ifdef USE_INSTANCING
       W=instanceMatrix;
       #endif
       vP=(W*vec4(position,1.)).xyz;vNW=normalize(mat3(W)*normal);vNL=normal;vL=position*vec3(length(W[0].xyz),length(W[1].xyz),length(W[2].xyz));vR=aR;vC=aC;vU=uv;${q.n==='chao'?'transformed.y+=.05;':''}`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
       varying vec3 vP,vNW,vNL,vL,vC;varying float vR;varying vec2 vU;${LAMP}${GLB}${H.TX}
       float gH,gR,gM;`).replace('#include <map_fragment>',`${q.n==='chao'&&!q.mio?'/* a borda do chão da cidade se desmancha no chão da ilha */if(vC.z<.5){float bo=min(min(vP.x+168.,272.-vP.x),min(vP.z+204.,36.-vP.z));if(bo<13.&&vn(vec3(vP.xz*2.1,3.))*.6+h1(floor(vP.xz*9.))*.4>bo/13.)discard;}else if(vC.z>2.&&(vP.x<-158.||vP.x>262.||vP.z<-194.||vP.z>26.))discard;':''}
       vec3 c=vec3(.5);float H=0.,rg=roughness,mt=metalness;{${D.g}}diffuseColor.rgb=max(c,vec3(.0015));gH=H;gR=clamp(rg,.05,1.);gM=mt;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
       .replace('#include <normal_fragment_maps>',plano?'':`{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);float a=dFdx(gH),b=dFdy(gH);float lim=length(dx)+length(dy);a=clamp(a,-lim*.6,lim*.6);b=clamp(b,-lim*.6,lim*.6);normal=normalize(abs(de)*normal+sign(de)*(a*r1+b*r2));${H.TX.includes('pfT')?'normal=normalize(normal+(viewMatrix*vec4(pfT,0.)).xyz);':''}}`)
       .replace('#include <emissivemap_fragment>',SOMA);V8.arLonge(s,'(vP.y-6.)');};
    m.customProgramCacheKey=()=>'hra'+q.n+q.lado+(q.uv||0)+(q.mio||0);return m;};
  const direto=async(q,im)=>{const f=async(i,s)=>{if(!(i>=0))return null;const t=new THREE.Texture(await createImageBitmap(im[i],{imageOrientation:q.fl?'flipY':'none'}));t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(s)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t;};
    const m=new THREE.MeshStandardMaterial({map:await f(q.map,1),normalMap:await f(q.nor),roughness:q.ro,metalness:q.me,opacity:q.op,transparent:q.tr,alphaTest:q.at||0,side:q.lado,depthWrite:q.dw!==false});m.onBeforeCompile=boia;m.name=q.n;m.color.fromArray(q.cor);if(q.em)m.emissive.fromArray(q.em);m.emissiveIntensity=q.ei;m.userData.ei=q.ei;if(q.n==='vidro'){m.userData.jan=q.em[2]>.5?'dia':q.ei<.5?'apagada':'acesa';if(m.userData.jan==='acesa')janela(m);}return m;};
  /* janela acesa: três por três caixilhos mesmo de longe, clarão que nasce da vela lá dentro, e cada casa com a sua força */
  const janela=m=>{m.onBeforeCompile=s=>{boia(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aR;varying vec3 vJ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvJ=vec3(uv,aR);');
     s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vJ;').replace('#include <emissivemap_fragment>',`{vec2 q=vJ.xy,g=abs(fract(q*3.+.5)-.5),b=step(vec2(.5),q*3.)*step(q*3.,vec2(2.5)),w=fwidth(q*3.)*.7,l=b*(1.-smoothstep(vec2(.055),vec2(.055)+w,g));
      float c=length((q-vec2(.5+.22*sin(vJ.z*40.),.30))*vec2(1.,.8));totalEmissiveRadiance*=(1.-.88*max(l.x,l.y))*mix(1.25,.34,smoothstep(.05,.72,c))*(.60+.55*vJ.z);totalEmissiveRadiance.g*=mix(1.12,.80,smoothstep(.0,.7,c));}`);};m.customProgramCacheKey=()=>'salJan';};
  const chaoPisa=(p,ix,G,M,H)=>{for(const e of H.O){if(e.n!=='chão'||e.o.f!==4)continue;for(const[g]of e.L[0]){const q=G[g],t=new Float32Array(q.I*3);for(let j=0;j<q.I;j++)for(let d=0;d<3;d++)t[j*3+d]=p[(q.v+ix[q.i+j])*3+d];S.Q.usaTri(t);}}};

  /* ================= ABRIR O PACOTE ================= */
  const respira=()=>new Promise(r=>setTimeout(r,0));
  S.monta=()=>{if(fase)return S.pronta;fase=1;const t0=performance.now();return S.pronta=(async()=>{const A=await __pacote('hrafnvik'),b=(t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;})(A.obra),n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));S.pele&&S.pele(H);
      const z=new Uint8Array(await new Response(new Blob([b.subarray(4+n,4+n+H.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());let q0=0;
      const le=(K,N)=>{const w=K.BYTES_PER_ELEMENT,o=new Uint8Array(N*w);for(let y=0;y<w;y++){const s=q0+y*N;for(let i=0;i<N;i++)o[i*w+y]=z[s+i];}q0+=N*w;return new K(o.buffer);};
      const p=le(Float32Array,H.V*3),nn=le(Int8Array,H.V*3);await respira();const uv=le(Float32Array,H.V*2),co=le(Float32Array,H.C),ix=le(Uint32Array,H.I);await respira();const m=le(Float32Array,H.N*12),r=le(Uint8Array,H.N),cc=le(Uint8Array,H.N*3);await respira();
      let o1=4+n+H.gz;const im=H.img.map(l=>{const x=new Blob([b.slice(o1,o1+l)]);o1+=l;return x;});await fotos(A,H.F);const M=[];for(const q of H.M)M.push(q.k?mat(q,H):await direto(q,im));
      /* matrizes inteiras, já no formato da placa */const N=H.N,MT=new Float32Array(N*16),pl=[0,1,2,4,5,6,8,9,10,12,13,14];for(let i=0;i<N;i++){for(let d=0;d<12;d++)MT[i*16+pl[d]]=m[d*N+i];MT[i*16+15]=1;if((i&32767)===32767)await respira();}
      const RR=new Float32Array(N),CC=new Float32Array(N*3);for(let i=0;i<N;i++)RR[i]=r[i]/255;for(let i=0;i<N*3;i++)CC[i]=cc[i]/255*H.cmax;
      /* formas: as repetidas viram geometria própria; as únicas vão para uma malha por material, com índice que muda */
      const G=[];{let v=0,i=0,k=0;for(const[V,I,c,u,t]of H.G){G.push({V,I,c,u,v,i,k});v+=V;i+=I;if(c)k+=V*3;}}
      const nf=(a,n)=>{const f=new Float32Array(n);for(let i=0;i<n;i++)f[i]=nn[a+i]/127;return f;};
      const chaves=new Map(),uni=new Map();for(const e of H.O){const P=e.o.boia?[e.p[0],e.p[2],1+Math.abs(e.p[0]*1.7+e.p[2]*2.9)%6]:null;for(let l=0;l<3;l++)if(typeof e.L[l]==='number')e.L[l]=e.L[e.L[l]];for(const L of new Set(e.L))for(const g of L){g.P=P;const[gi,mi,a,k]=g,q=G[gi];if(q.u){let d=uni.get(mi);if(!d)uni.set(mi,d={mi,v:0,i:0,l:[]});g.d=d;g.b=[];for(let j=0;j<k;j++){g.b.push([d.v,d.i,q,a+j,P]);d.v+=q.V;d.i+=q.I||q.V;}d.l.push(...g.b);}
          else{const sx=(H.M[mi].n==='pedra'||H.M[mi].n==='longe')&&naPraia(m,N,a,k),lg=L===e.L[0]?0:1,sd=(lg?a:gi)%9,c=gi+'|'+mi+(sx?'|s'+lg+sd:'');let d=chaves.get(c);if(!d)chaves.set(c,d={gi,mi,g:null,o:null,cap:0,sig:'',sx:sx?(lg?1:2):0,sd});g.d=d;}}}
      await respira();
      for(const d of uni.values()){const P=new Float32Array(d.v*3),Nn=new Float32Array(d.v*3),Uu=new Float32Array(d.v*2),R=new Float32Array(d.v),C=new Float32Array(d.v*3),Ba=new Float32Array(d.v*3);d.I=new Uint32Array(d.i);const M4=new THREE.Matrix4(),n3=new THREE.Matrix3(),w=V3(0,0,0);
        for(const[v,i,q,a,bp]of d.l){if(bp)for(let j=0;j<q.V;j++)Ba.set(bp,(v+j)*3);M4.fromArray(MT,a*16);n3.getNormalMatrix(M4);for(let j=0;j<q.V;j++){w.fromArray(p,(q.v+j)*3).applyMatrix4(M4).toArray(P,(v+j)*3);w.set(nn[(q.v+j)*3],nn[(q.v+j)*3+1],nn[(q.v+j)*3+2]).applyMatrix3(n3).normalize().toArray(Nn,(v+j)*3);Uu[(v+j)*2]=uv[(q.v+j)*2];Uu[(v+j)*2+1]=uv[(q.v+j)*2+1];R[v+j]=RR[a];for(let e=0;e<3;e++)C[(v+j)*3+e]=q.c?co[q.k+j*3+e]:CC[a*3+e];}
          if(q.I)for(let j=0;j<q.I;j++)d.I[i+j]=v+ix[q.i+j];else for(let j=0;j<q.V;j++)d.I[i+j]=v+j;}
        const g=new THREE.BufferGeometry();for(const[k,a,s]of[['position',P,3],['normal',Nn,3],['uv',Uu,2],['aR',R,1],['aC',C,3],['aP',Ba,3]])g.setAttribute(k,new THREE.BufferAttribute(a,s));d.ib=new THREE.BufferAttribute(new Uint32Array(d.i),1);d.ib.setUsage(THREE.DynamicDrawUsage);g.setIndex(d.ib);g.setDrawRange(0,0);d.o=new THREE.Mesh(g,M[d.mi]);prepara(d.o);await respira();}
      chaoPisa(p,ix,G,M,H);S.solidos();S.escadinhas();await respira();O={H,M,G,MT,RR,CC,p,uv,co,ix,nf,chaves,uni};nivela(true);
      raiz.updateMatrixWorld(true);S.aqueceMs=await V8.aquece(raiz);S.quente=1;V8.hrafnvikPronta=1;S.ms=performance.now()-t0;S.lampadas=H.luz;halo(H.luz.filter(l=>typeof l[4]!=='string'));})().catch(e=>{console.error('Hrafnvik',e);S.erro=String(e&&e.stack||e);});};
  const naPraia=(m,N,a,k)=>{for(let i=a;i<a+k;i++){const x=m[9*N+i],l=q=>Math.hypot(m[q*N+i],m[(q+1)*N+i],m[(q+2)*N+i]),w=l(0);/* a proporção da pedra solta: 1,3 : 0,8 : 1 */if(x<-293||x>-127||Math.abs(w/l(3)-1.625)>.03||Math.abs(w/l(6)-1.3)>.03)return false;}return true;};
  /* primeiro só a profundidade: tábua atrás de tábua deixa de ser pintada, e cada pixel paga o material uma vez */
  const PRE=new Map(),preM=l=>{let m=PRE.get(l);if(!m){m=new THREE.MeshBasicMaterial({colorWrite:false,fog:false/* só marca a profundidade: névoa aqui era conta jogada fora em 20 mil peças */,side:l,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2});m.userData.v8a=true;m.name='hraPre';PRE.set(l,m);}return m;};S.pre=PRE;
  const antes=o=>{const m=o.material;if(m.transparent||m.alphaTest>0||m.isShaderMaterial||m.name==='longe'||m.name==='chao'||m.name==='rede'/* furo não tem profundidade: a rede tapava o que está atrás */)return;let p;if(o.isInstancedMesh){p=new THREE.InstancedMesh(o.geometry,preM(m.side),1);p.instanceMatrix=o.instanceMatrix;p.count=o.count;}else p=new THREE.Mesh(o.geometry,preM(m.side));p.frustumCulled=false;p.matrixAutoUpdate=false;p.renderOrder=-20;p.castShadow=p.receiveShadow=false;p.userData.keep=true;o.userData.pre=p;raiz.add(p);};
  const prepara=o=>{const n=o.material.name;o.frustumCulled=false;o.matrixAutoUpdate=false;o.castShadow=SOMBRA.has(n);o.receiveShadow=true;o.userData.keep=true;if(n==='chao')o.renderOrder=2;/* a rocha é a conta mais cara da cidade: vem depois das casas, para não ser feita atrás delas */raiz.add(o);antes(o);};
  /* 28/12: a pedra solta da praia a oeste usava a forma do alicerce, um cubo amassado, e lia como caixote. Aqui ela é bola lascada por planos, assentada no chão; as das casas ficam */
  const seixoG=(sd,det)=>{const r=V8.rnd(sd*71+9),g=new THREE.IcosahedronGeometry(1,det),q=g.attributes.position,uv=g.attributes.uv,PL=[],w=V3(0,0,0);for(let i=0;i<9;i++){const a=r()*6.283,y=r()*1.7-.75,c=Math.sqrt(1-Math.min(1,y*y));PL.push([Math.cos(a)*c,y,Math.sin(a)*c,.60+r()*.30]);}
    for(let i=0;i<q.count;i++){w.fromBufferAttribute(q,i).normalize();let k=1;for(const P of PL){const e=w.x*P[0]+w.y*P[1]+w.z*P[2];if(e>.05)k=Math.min(k,P[3]/e);}w.multiplyScalar(k*.56);if(w.y<-.2)w.y=-.2+(w.y+.2)*.3;q.setXYZ(i,w.x,w.y,w.z);uv.setXY(i,w.x+w.y*.4,w.z+w.y*.6);}g.computeVertexNormals();return g;};
  const forma=d=>{if(d.sx){d.c=0;return seixoG(d.sd+1,d.sx);}const q=O.G[d.gi],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(O.p.slice(q.v*3,(q.v+q.V)*3),3));g.setAttribute('normal',new THREE.BufferAttribute(O.nf(q.v*3,q.V*3),3));g.setAttribute('uv',new THREE.BufferAttribute(O.uv.slice(q.v*2,(q.v+q.V)*2),2));if(q.c)g.setAttribute('aC',new THREE.BufferAttribute(O.co.slice(q.k,q.k+q.V*3),3));if(q.I)g.setIndex(new THREE.BufferAttribute(q.V<65536?new Uint16Array(O.ix.slice(q.i,q.i+q.I)):O.ix.slice(q.i,q.i+q.I),1));d.c=q.c;return g;};
  /* ================= NÍVEL DE CADA OBJETO ================= */
  const olho=V3(1e9,0,0),lc=V3(0,0,0);
  /* o que está atrás da câmera e a mais de 40 m não vai para a placa: antes ia a cidade inteira, sempre. De perto fica tudo, pela sombra */
  const frD=new THREE.Vector3();let cfx=0,cfz=1,co=1,se=0,cone=false,cYaw=9;S.niv=[0,0];
  const INT=/[?&]inteiro/.test(location.search),mira=()=>{camera.getWorldDirection(frD);cYaw=Math.atan2(frD.x,frD.z);frD.transformDirection(raiz.matrixWorld.clone().invert());const h=hyp(frD.x,frD.z);cone=!!S.quente&&Math.abs(frD.y)<.62&&!INT;if(h>.01){cfx=frD.x/h;cfz=frD.z/h;}const m=Math.min(3.1,Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect/Math.max(.5,h))+.32);co=Math.cos(m);se=Math.sin(m);};
  const virou=()=>{if(INT)return false;camera.getWorldDirection(frD);let a=Math.abs(Math.atan2(frD.x,frD.z)-cYaw);if(a>Math.PI)a=Math.PI*2-a;return a>.2||cone!==(Math.abs(frD.y)<.62);};
  S.pecas=()=>O&&O.H.O;S.refaz=()=>{if(O)nivela(true);};S.nivel=(a,b)=>{if(a){LIM[0]=a;LIM[1]=b;}if(O)nivela(true);return LIM;};const nivela=tudo=>{const t0=performance.now();mira();nivela_(tudo);const t=performance.now()-t0;S.niv[0]=t;S.niv[1]=Math.max(S.niv[1],t);};
  const nivela_=tudo=>{const L=new Map();let mudou=tudo;for(const e of O.H.O){const d=hyp(e.p[0]-lc.x,e.p[1]-lc.y,e.p[2]-lc.z)-e.r,f=e.o.f||1,h=e.nv===undefined?0:1.5;let n=d<LIM[0]*f+(e.nv===0?h:0)?0:d<LIM[1]*f+(e.nv===1?3:0)?1:2;if(e.o.ate&&d>e.o.ate||S.corta&&S.corta(e))n=3;if(cone&&n<3&&d>40){const x=e.p[0]-lc.x,z=e.p[2]-lc.z;if(co>0?Math.abs(x*cfz-z*cfx)*co-(x*cfx+z*cfz)*se>e.r:Math.hypot(x,z)*co-(x*cfx+z*cfz)>e.r*1.5)n=4;}if(n!==e.nv){e.nv=n;mudou=true;}}if(!mudou)return;
    for(const e of O.H.O){if(e.nv>2)continue;for(const g of e.L[e.nv]){let l=L.get(g.d);if(!l)L.set(g.d,l=[]);l.push(g);}}
    for(const d of O.uni.values()){const l=L.get(d)||[],s=l.map(g=>g[2]).join();if(s===d.sig)continue;d.sig=s;let k=0;for(const g of l)for(const[,i,q]of g.b){const c=q.I||q.V;d.ib.array.set(d.I.subarray(i,i+c),k);k+=c;}d.o.geometry.setDrawRange(0,k);d.ib.clearUpdateRanges&&d.ib.clearUpdateRanges();d.ib.addUpdateRange&&d.ib.addUpdateRange(0,k);d.ib.needsUpdate=true;d.o.visible=k>0;}
    for(const d of O.chaves.values()){const l=L.get(d)||[],s=l.map(g=>g[2]).join();if(s===d.sig)continue;d.sig=s;let k=0;for(const g of l)k+=g[3];if(!k){if(d.o)d.o.visible=false;continue;}
      if(k>d.cap){const cap=Math.ceil(k*1.35)+4;if(d.o){raiz.remove(d.o);if(d.o.userData.pre)raiz.remove(d.o.userData.pre);d.o.dispose();d.o.geometry.dispose();}const g=forma(d);g.setAttribute('aR',new THREE.InstancedBufferAttribute(new Float32Array(cap),1));if(!d.c)g.setAttribute('aC',new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3));g.setAttribute('aP',new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3));d.o=new THREE.InstancedMesh(g,O.M[d.mi],cap);d.cap=cap;prepara(d.o);}
      const o=d.o,a=o.geometry.attributes;let i=0;for(const g of l){const b=g[2],c=g[3];if(g.P)for(let j=0;j<c;j++)a.aP.array.set(g.P,(i+j)*3);else a.aP.array.fill(0,i*3,(i+c)*3);o.instanceMatrix.array.set(O.MT.subarray(b*16,(b+c)*16),i*16);a.aR.array.set(O.RR.subarray(b,b+c),i);if(!d.c)a.aC.array.set(O.CC.subarray(b*3,(b+c)*3),i*3);i+=c;}
      o.count=k;o.visible=true;o.instanceMatrix.needsUpdate=true;a.aR.needsUpdate=a.aP.needsUpdate=true;if(!d.c)a.aC.needsUpdate=true;}
    for(const M of[O.uni,O.chaves])for(const d of M.values()){const p=d.o&&d.o.userData.pre;if(p){p.visible=d.o.visible;if(d.o.isInstancedMesh)p.count=d.o.count;}}};

  let HA=null;const halo=L=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(L.flatMap(l=>[l[0],l[1],l[2]]),3));HA=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{no:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'uniform float no;varying float a;void main(){vec4 c=modelViewMatrix*vec4(position,1.);c.z+=.35;a=no*smoothstep(.6,5.,-c.z)*exp(-max(0.,-c.z-60.)*.004);gl_Position=projectionMatrix*c;gl_PointSize=clamp(1500./max(.5,-c.z),5.,380.);}',fragmentShader:'varying float a;void main(){float r=length(gl_PointCoord-.5)*2.,b=exp(-r*r*7.)*.34+exp(-r*r*60.)*.9;gl_FragColor=vec4(vec3(1.,.42,.10)*b*a*smoothstep(1.,.7,r),1.);}'}));HA.material.userData.v8a=true;HA.userData.keep=true;HA.frustumCulled=false;raiz.add(HA);};
  /* folha de porta: gira as dez peças em volta da dobradiça (x,y,z na medida da cidade); da=0 é como foi assada, aberta.
     Onde cada peça caiu no desenho sai da mesma lista que nivela() deixou em sig */
  const mD=new THREE.Matrix4(),mE=new THREE.Matrix4();let QT=null;S.folha=(k,x,y,z,da)=>{if(!O)return false;if(!QT){QT=new Map();for(const e of O.H.O)for(const L of e.L)if(L)for(const g of L)QT.set(g[2],g[3]);O.folhas=O.H.O.filter(e=>e.n==='folha');}
    const e=O.folhas[k];mD.makeTranslation(x,y,z).multiply(mE.makeRotationY(da)).multiply(mE.makeTranslation(-x,-y,-z));
    for(const g of e.L[0]){const b=g[2],c=g[3];g.mb=g.mb||O.MT.slice(b*16,(b+c)*16);for(let j=0;j<c;j++)mE.fromArray(g.mb,j*16).premultiply(mD).toArray(O.MT,(b+j)*16);
      const o=g.d.o;if(!o||!o.visible||!g.d.sig)continue;let i=0;for(const s of g.d.sig.split(',')){if(+s===b){o.instanceMatrix.array.set(O.MT.subarray(b*16,(b+c)*16),i*16);o.instanceMatrix.needsUpdate=true;break;}i+=QT.get(+s);}}return true;};

  /* ================= TEMPO ================= */
  S.lim=LIM;S.nivela=()=>nivela(true);const CX=PL_.O[0],CZ=PL_.O[1];
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-CX,z-CZ)<330,monta:()=>S.monta(),pronta:()=>!!V8.hrafnvikPronta||!!S.erro});
  let un=0,tt=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const d=player.zone==='vila'?hyp(player.pos.x-CX,player.pos.z-CZ):1e9;if(d<900&&!fase)S.monta();
    raiz.visible=!!O&&!!S.quente&&d<1500;V8.hraJ.value=raiz.visible?1:0;if(!raiz.visible)return;tt+=dt;un-=dt;camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));if(un<=0&&olho.distanceTo(lc)>1.6||virou()){un=.25;olho.copy(lc);nivela();}
    const no=clamp(ss(16.4,18.6,dayCycle.hour)+ss(7.4,5.8,dayCycle.hour),0,1);U.noite.value=no;U.t.value=tt;if(scene.fog)U.ceu.value.copy(scene.fog.color).multiplyScalar(1.15);if(HA){HA.visible=no>.02;HA.material.uniforms.no.value=no;}
    const casa=S.emCasa&&S.emCasa(lc);U.forca.value=casa?2.8+2.6*no:2.6*no;for(const m of O.M)if(m.name==='brilho')m.emissiveIntensity=m.userData.ei*(.5+.7*no);
    const L=O.H.luz.filter(l=>typeof l[4]!=='string'||hyp(l[0]-lc.x,l[2]-lc.z)<16&&Math.abs(l[1]-lc.y)<8).map(l=>[l,hyp(l[0]-lc.x,l[1]-lc.y,l[2]-lc.z)]).sort((a,b)=>a[1]-b[1]);U.luz.value.forEach((v,i)=>{const l=L[i]&&L[i][0];if(l)v.set(l[0],l[1],l[2],l[3]*(.93+.07*Math.sin(tt*8+i*2.1)));else v.w=0;});};
}
