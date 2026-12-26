/* ---------- V8.88v — HRAFNVIK: A OBRA ----------
   GERADO por ferramentas/hrafnvik.py (molde: ferramentas/hrafnvik-obra.js; a parte de abrir o pacote e trocar os níveis vem de salmoura-obra.js).
   Eixos da planta: X ao longo do fiorde, Z+ para a água, altura contada da água (y = −6). */
{
  const S=V8.hrafnvik,PL_=S.P,AG=-6,hyp=Math.hypot,{ss,clamp}=V8,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.position.set(PL_.O[0],AG,PL_.O[1]);raiz.rotation.y=-Math.PI/4;raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);S.grupo=raiz;S.tex=()=>[TX,U.tN];
  const NL=6,U={luz:{value:[...Array(NL)].map(()=>new THREE.Vector4(0,-99,0,0))},noite:{value:0},forca:{value:1},t:{value:0},tN:{value:null},ceu:{value:new THREE.Color(.5,.55,.6)}};
  const boia=()=>{};
  const TX={},LIM=[9,36],SOMBRA=new Set(['alcatrao','cinza','escama','turfa','pedra','casca','pinho']);let O=null,fase=0;S.U=U;
  /* ================= MATERIAIS ================= */
  /* o ruído da prévia, numa textura 3D de período 16: r = um sorteio liso, g = quatro oitavas somadas */
  const ruido=async()=>{const N=128,am=[.5,.25,.125,.095],sd=[];let a0=77;const R=()=>{a0=a0+0x6D2B79F5|0;let t=Math.imul(a0^a0>>>15,1|a0);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    for(let o=0;o<4;o++){const w=16<<o,a=new Float32Array(w*w*w);for(let i=0;i<a.length;i++)a[i]=R();const i0=new Uint16Array(N),i1=new Uint16Array(N),f=new Float32Array(N);for(let i=0;i<N;i++){const x=i/N*w,k=Math.floor(x),t=x-k;i0[i]=k%w;i1[i]=(k+1)%w;f[i]=t*t*(3-2*t);}sd.push([w,a,i0,i1,f]);await respira();}
    const D=new Uint8Array(N*N*N*2);let k=0;for(let z=0;z<N;z++){for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,b=0;for(let o=0;o<4;o++){const[w,a,i0,i1,f]=sd[o],X0=i0[x],X1=i1[x],Y0=i0[y]*w,Y1=i1[y]*w,Z0=i0[z]*w*w,Z1=i1[z]*w*w,fx=f[x],fy=f[y],fz=f[z];
       const p=(a[X0+Y0+Z0]*(1-fx)+a[X1+Y0+Z0]*fx)*(1-fy)+(a[X0+Y1+Z0]*(1-fx)+a[X1+Y1+Z0]*fx)*fy,q=(a[X0+Y0+Z1]*(1-fx)+a[X1+Y0+Z1]*fx)*(1-fy)+(a[X0+Y1+Z1]*(1-fx)+a[X1+Y1+Z1]*fx)*fy,v=p*(1-fz)+q*fz;if(!o)b=v;s+=v*am[o];}D[k++]=b*255;D[k++]=s*255;}if(z%8===7)await respira();}
    const t=new THREE.Data3DTexture(D,N,N,N);t.format=THREE.RGFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.unpackAlignment=1;t.needsUpdate=true;U.tN.value=t;};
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
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,TX,{tN:U.tN,lz:U.luz,uFo:U.forca});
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
       .replace('#include <normal_fragment_maps>',plano?'':`{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);float a=dFdx(gH),b=dFdy(gH);float lim=length(dx)+length(dy);a=clamp(a,-lim*.6,lim*.6);b=clamp(b,-lim*.6,lim*.6);normal=normalize(abs(de)*normal+sign(de)*(a*r1+b*r2));}`)
       .replace('#include <emissivemap_fragment>',SOMA);};
    m.customProgramCacheKey=()=>'hra'+q.n+q.lado+(q.uv||0)+(q.mio||0);return m;};
/*DIRETO*/
/*ABRIR*/
/*HALO*/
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
