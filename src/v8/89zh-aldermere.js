/* ---------- V8.89zh — ALDERMERE NOVA: A OBRA ----------
   GERADO por ferramentas/aldermere.py (molde: ferramentas/aldermere-obra.js). A cidade da prévia
   (previas/vila-nevoeiro/cidade), assada por cidade/assar.html. Em montagem: abre sempre; a vila antiga só com ?aldermere=antiga.
   A vila antiga não aparece no jogo. */
if(true){/* 31/12: sempre; dela a cidade do rio usa os materiais e St. Cuthbert */
  const FE=V8.ferrugal,{ss}=V8,max=Math.max,abs=Math.abs,hyp=Math.hypot,M={},AL=V8.aldermere={M};
  const raiz=new THREE.Group();raiz.name='aldermere';raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);AL.raiz=raiz;
/* dentro da cidade (negativo): o anel de sinos e St. Cuthbert, que sai dele */
  /* na cidade do rio (?aldermere=rio) só St. Cuthbert vem desta obra: gira um quarto, com a porta para oeste, e pousa no adro da ilha. RX/RZ levam o lugar novo ao da obra */
  const RIO=!!V8.ALDRIO,CX=108,CZ=20,RX=(x,z)=>z-CZ,RZ=(x,z)=>CX-69-x;let DY=0;
  const D=AL.D=RIO?(x,z)=>max(abs(RX(x,z))-24,abs(RZ(x,z)+69)-38):(x,z)=>Math.min(hyp(x,z)-62,max(abs(x)-24,abs(z+69)-38));
  if(RIO){raiz.rotation.y=-Math.PI/2;raiz.position.set(CX-69,0,CZ);}
  const RUI=`varying vec3 vMun;varying vec3 vNm;varying vec4 vE;
  uniform sampler2D tRu;
  /* ruído 3D lido de uma textura de 256: uma leitura no lugar de oito contas */
  float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 a=texture2D(tRu,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;return mix(a.x,a.y,f.z);}`;
  const RU=(()=>{const N=256,v=new Uint8Array(N*N),d=new Uint8Array(N*N*4);let q=90127;for(let i=0;i<v.length;i++){q=(Math.imul(q,1664525)+1013904223)>>>0;v[i]=q>>>24;}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=(y*N+x)*4;d[k]=v[y*N+x];d[k+1]=v[((y+17)%N)*N+(x+37)%N];d[k+3]=255;}const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;})();
  /* o: sat (0 cinza..1 foto), musgo, escorre, pe (respingo), molha (brilho da chuva), t2 (segunda foto por manchas) */
  const veste=(m,o={})=>{const q={sat:1,musgo:.5,escorre:.5,pe:.5,molha:.3,corte:.6,mundo:0,deitado:0,lampiao:1,brilho:0,...o};m.vertexColors=true;m.userData.f=1;
    m.onBeforeCompile=s=>{s.uniforms.tRu={value:RU};if(q.t2){s.uniforms.t2={value:q.t2.map};s.uniforms.t2n={value:q.t2.normalMap};}
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;attribute vec2 aL;varying vec4 vE;varying vec3 vMun;varying vec3 vNm;').replace('#include <begin_vertex>',`#include <begin_vertex>
      vE=aA;vColor=vec3(aA.w,aL);vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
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
    const chave='ald'+JSON.stringify({...q,t2:q.t2?1:0});m.customProgramCacheKey=()=>chave;return m;};
  const materiais=async A=>{const N=['rough_plaster_brick_04','damaged_plaster','weathered_brown_planks','castle_brick_02_red','sandstone_blocks_05','rock_wall_08','brown_mud_leaves_01'],T={},L=new THREE.TextureLoader(),le=async(u,c)=>{const x=await L.loadAsync(u);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(c)x.colorSpace=THREE.SRGBColorSpace;return x;};
    await Promise.all(N.map(async n=>{const t={map:await le(A[n+'_c'],1),normalMap:await le(A[n+'_n'])};if(A[n+'_r'])t.roughnessMap=await le(A[n+'_r']);T[n]=t;}));const[cim,reb,tab,tij,can,mur,lam]=N.map(n=>T[n]);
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
      M.pedraRua=mat(cim,[1.12,1.10,1.05],{sat:.5,musgo:.34,escorre:0,pe:0,molha:.3,mundo:1.1,deitado:1,brilho:.35},{n:1.5});
      M.telha=mat(cim,[1.5,1.5,1.5],{sat:.35,musgo:.8,escorre:.2,pe:0,molha:.55,mundo:.9},{n:1.5});
      M.tijolo=mat(tij,[.62,.55,.50],{sat:.55,musgo:.5,escorre:.9,pe:0,molha:.3},{n:1.4});
      M.chumbo=mat(cim,[.8,.86,.94],{sat:.1,musgo:.2,escorre:1,pe:0,molha:.8,mundo:2},{n:.6});
      M.ferro=veste(new THREE.MeshStandardMaterial({color:0x2a2622,metalness:.55,roughness:.62}),{musgo:0,escorre:.3,pe:.2,molha:.2});M.bronze=veste(new THREE.MeshStandardMaterial({color:0x6a5836,metalness:.7,roughness:.5}),{musgo:.35,escorre:.8,pe:0,molha:.1});M.breu=veste(new THREE.MeshStandardMaterial({color:0x0a0908,roughness:1}),{musgo:0,pe:0,molha:0});
    /* madeira: peça sem coordenada (portas, bancos) ganha a do mundo, com a tábua em pé; tronco vivo, que o assado marca pelo tom, vira casca */
    {const b=M.madeira.onBeforeCompile,ch=M.madeira.customProgramCacheKey();M.madeira.onBeforeCompile=s=>{b(s);const f=s.fragmentShader,a='vec4 bt=texture2D(map,vMapUv);';if(!f.includes(a))throw new Error('madeira de Aldermere: gancho mudou');
      s.fragmentShader=f.replace(a,`vec3 tc=vColor/max(vColor.b,.001);float arv=max(step(abs(tc.r-1.333)+abs(tc.g-1.167),.07),max(step(abs(tc.r-1.75)+abs(tc.g-1.25),.07),step(abs(tc.r-1.625)+abs(tc.g-1.25),.07)));
        vec2 fu=fwidth(vMapUv);float sem=step(fu.x+fu.y,1e-6);vec3 an=abs(vNm);vec2 mu_=an.y>.72?vMun.xz:vec2(vMun.y,an.x>an.z?vMun.z:vMun.x);
        vec2 uu=mix(mix(vMapUv,vMapUv.yx*vec2(.7,1.7),arv),mu_/1.3,sem);vec4 bt=texture2D(map,uu);`)
       .replace('#include <color_fragment>','#include <color_fragment>\n if(arv>.5){float su=mn(vMun*vec3(17.,1.5,17.)),lq=smoothstep(.58,.74,mn(vMun*3.1+5.));diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.35)*vec3(.62,.60,.56)*(.35+.95*su);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.14,.10),lq*.45);}');};
     M.madeira.customProgramCacheKey=()=>ch+'-casca';}
    /* o pé de pedra dos muros estava preto de lama */M.megalito=mat(cim,[1.55,1.55,1.46],{sat:.35,musgo:.7,escorre:.5,pe:.3,molha:.4,mundo:2.6},{n:2.2});
    /* peças sem foto: a cor já vem no vértice */
    const liso=(cor,o={},r=.8)=>veste(new THREE.MeshStandardMaterial({color:cor,roughness:r,...o.m}),{musgo:0,escorre:0,pe:0,molha:0,...o.o});
    M.pano=liso(0xffffff,{o:{escorre:.6,pe:.4}},.95);M.folha=liso(0x6a7050,{m:{side:THREE.DoubleSide},o:{lampiao:.35}},.8);M.cera=liso(0xe8dcc0);M.abob=liso(0x8c887c,{},.95);M.agua=liso(0x12161a,{m:{envMapIntensity:1.1,transparent:true,opacity:.66,depthWrite:false}},.09);
    /* aniagem: trama e sujeira pela posição, sem foto nova */{const b=M.pano.onBeforeCompile;M.pano.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float tx=sin(vMun.x*310.+vMun.z*190.)*sin(vMun.y*340.);diffuseColor.rgb*=(.74+.16*tx*(1.-smoothstep(3.,9.,length(vViewPosition)))+.30*mn(vMun*9.))*mix(.62,1.,mn(vMun*2.3+4.));}');};M.pano.customProgramCacheKey=()=>'ald-pano';}
    M.vidroU=liso(0x4a3a28,{m:{emissive:0xff9a48,emissiveIntensity:.35,side:THREE.DoubleSide}},.2);M.vidroEU=liso(0x39423f,{m:{side:THREE.DoubleSide}},.2);M.vitral=M.vidroEU;M.vitralD=liso(0x3a4660,{m:{emissive:0x2a3a55,emissiveIntensity:.3,side:THREE.DoubleSide}},.3);M.chama=new THREE.MeshBasicMaterial({color:0xffb050});M.brasa=new THREE.MeshBasicMaterial({color:0xff6a20});
    /* vitral: losangos de vidro soprado em chumbo, pela posição na parede. Era uma chapa azul lisa */
    {const b=M.vitralD.onBeforeCompile;M.vitralD.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      {vec2 tg=normalize(vec2(-vNm.z,vNm.x)+1e-4);float h=dot(vMun.xz,tg),y=vMun.y;vec2 q=vec2(h+y*.62,h-y*.62)/.42,c=floor(q),f=fract(q);
       float r=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.55),t=fract(r*17.3),w=fwidth(q.x)+fwidth(q.y);
       vec2 g=vec2(h,y)/1.9,gc=floor(g);float md=length(fract(g)-.5),me=smoothstep(.40,.37,md);
       vec3 cz=mix(vec3(.030,.055,.115),vec3(.052,.080,.090),t);cz=mix(cz,vec3(.20,.022,.020),step(.80,r)*me);cz=mix(cz,vec3(.26,.135,.030),step(.66,r)*(1.-step(.80,r))*me);cz=mix(cz,vec3(.045,.085,.050),step(.52,r)*(1.-step(.66,r)));cz=mix(cz,vec3(.17,.18,.16),step(.955,t));
       float bo=1.-smoothstep(.055,.085+w,min(min(f.x,1.-f.x),min(f.y,1.-f.y))),an=smoothstep(.030,.012,abs(md-.40)),su=.45+.75*mn(vMun*1.3)*mn(vMun*5.+9.)*1.6;
       cz*=su;float ch=max(bo,an);diffuseColor.rgb=mix(cz*.5,vec3(.012),ch);totalEmissiveRadiance=mix(cz*1.55,vec3(0.),ch);}`);};M.vitralD.customProgramCacheKey=()=>'ald-vitral';}
    {const b=M.terra.onBeforeCompile;M.terra.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('void main() {','void main() {\nif(min(length(vMun.xz)-62.,max(abs(vMun.x)-24.,abs(vMun.z+69.)-38.))>-3.*mn(vMun*.7))discard;');};M.terra.customProgramCacheKey=()=>'ald-terra';}
    /* o jogo não tem o reflexo de céu da prévia: cada material compensa o que perdeu */const GANHO={terra:7,pedraRua:4.4,entulhoU:3.9,entulho:3.9,silharU:2.1,lisaU:2.1,lisa:2.3,silhar:3.2,rebocoU:2.9,madeira:3.2,telha:3,agua:1,pano:1.5};
    for(const k in M){M[k].name=k;M[k].userData.v8a=true;if(RIO&&M[k].customProgramCacheKey){const b=M[k].onBeforeCompile,h=M[k].customProgramCacheKey();M[k].onBeforeCompile=q=>{b(q);q.vertexShader=q.vertexShader.replace('vColor=vec3(aA.w,aL);','vColor=vec3(aA.w,aL);\n#ifdef USE_INSTANCING_COLOR\n vColor*=instanceColor;\n#endif\n');};M[k].customProgramCacheKey=()=>h+'-i';}if(M[k].vertexColors)M[k].color.multiplyScalar(GANHO[k]||3);}};
  /* ---- chão, degrau e parede, do mesmo assado ---- */
  const CE=.2,GX=-64,GZ=-112,GW=620,GH=910;let SD=null,PS=null,TP=null,HC=null;
  const desgz=async s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());};
  const na0=(x,z)=>x>GX+1&&x<GX+GW*CE-1&&z>GZ+1&&z<GZ+GH*CE-1,na=RIO?(x,z)=>na0(RX(x,z),RZ(x,z)):na0,cel0=(x,z)=>((z-GZ)/CE|0)*GW+((x-GX)/CE|0),cel=RIO?(x,z)=>cel0(RX(x,z),RZ(x,z)):cel0;
  const alt=(X,Z)=>{const x=RIO?RX(X,Z):X,z=RIO?RZ(X,Z):Z,a=x-GX,b=z-GZ,i=a|0,j=b|0,f=a-i,g=b-j,k=j*125+i;return((HC[k]*(1-f)+HC[k+1]*f)*(1-g)+(HC[k+125]*(1-f)+HC[k+126]*f)*g)/100+DY;};
  {const g0=groundH;groundH=(x,z)=>{if(!HC||!na(x,z))return g0(x,z);const k=ss(4,-2,D(x,z));return k<=0?g0(x,z):k>=1?alt(x,z):alt(x,z)*k+g0(x,z)*(1-k);};}
  const sd=AL.sd=(X,Z)=>{if(!SD||!na(X,Z))return 1.2;const x=RIO?RX(X,Z):X,z=RIO?RZ(X,Z):Z,a=(x-GX)/CE-.5,b=(z-GZ)/CE-.5,i=a|0,j=b|0,f=a-i,g=b-j,k=j*GW+i;return((SD[k]*(1-f)+SD[k+1]*f)*(1-g)+(SD[k+GW]*(1-f)+SD[k+GW+1]*f)*g-128)/100;};
  /* dentro da casa manda o interior de sempre (88f): parede, móvel, piso e porta */
  const emCasa=(x,z,f)=>V8.casas.some(c=>{if(!c.id||!c.aberta)return false;const a=x-c.x,b=z-c.z,co=Math.cos(c.ry),si=Math.sin(c.ry);const u=a*co-b*si,v=a*si+b*co;return abs(u)<c.w/2+f&&abs(v)<c.d/2+f||abs(u+c.w/4)<.62&&v>0&&v<c.d/2+1.5;/* e o vão da porta até a rua */});AL.emCasa=emCasa;
  const naSoleira=(x,z)=>V8.casas.some(c=>{if(!c.movida)return false;const a=x-c.x,b=z-c.z,co=Math.cos(c.ry),si=Math.sin(c.ry),v=a*si+b*co-c.d/2;return abs(a*co-b*si+c.w/4)<.8&&v>.45&&v<1.7;});
  const bate=(pos,r)=>{let x=pos.x,z=pos.z,m=0;const q=Math.min(r,.40);for(let k=0;k<5;k++){const d=sd(x,z);if(d>=q)break;const e=.2;let a=sd(x+e,z)-sd(x-e,z),b=sd(x,z+e)-sd(x,z-e),l=hyp(a,b);if(l<.02){a=0;b=l=1;}x+=a/l*(q-d);z+=b/l*(q-d);m=1;}if(m){pos.x=x;pos.z=z;}};
  {const c=collide;collide=function(pos,r,zone='vila'){if(zone==='vila'&&SD&&D(pos.x,pos.z)<1){if(naSoleira(pos.x,pos.z))return;if(!emCasa(pos.x,pos.z,.05))return bate(pos,r);}c(pos,r,zone);};}
  {const p=pisoH;pisoH=(x,z)=>PS&&na(x,z)&&D(x,z)<1&&!emCasa(x,z,.05)?groundH(x,z)+PS[cel(x,z)]/100:p(x,z);}
  {const c=V8.casasBatem;V8.casasBatem=(x,y,z)=>PS&&D(x,z)<1&&!emCasa(x,z,.05)?na(x,z)&&sd(x,z)<-.05&&y<groundH(x,z)+TP[cel(x,z)]*.5+.15:!!(c&&c(x,y,z));}
  {const c=V8.semCapim;V8.semCapim=(x,z)=>!!HC&&D(x,z)<0||!!(c&&c(x,z));}
  /* o chão desenhado do jogo desce sob o da cidade */
  const afunda=()=>scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.tag!=='chao')return;const p=o.geometry.attributes.position,e=o.matrixWorld.elements;let m=0;for(let i=0;i<p.count;i++){const x=p.getX(i)+e[12],z=p.getZ(i)+e[14],k=ss(-1.5,-5,D(x,z));if(k>0){p.setY(i,Math.min(p.getY(i),alt(x,z)-e[13])-.9*k);m=1;}}if(m)p.needsUpdate=true;});
  let O=null,fase=0;const lc=new THREE.Vector3(),ld=new THREE.Vector3(),olho=new THREE.Vector3(1e9,0,0),dq=(p,c,r)=>hyp(max(0,abs(p.x-c[0])-r),max(0,abs(p.z-c[1])-r));
  /* o chão vinha em quadras de 16 m com três níveis, 180 desenhos para 7 mil triângulos: agora 32 m, um nível de perto e um de longe */
  const juntaTerra=()=>{const T=new Map(),fica=[];for(const o of O.L){const d=o.userData;if(o.name!=='terra'){fica.push(o);continue;}if(d.lod!==1){const a=Math.floor(d.c[0]/32),b=Math.floor(d.c[1]/32),k=a+','+b+','+d.lod;let l=T.get(k);if(!l)T.set(k,l={a,b,lod:d.lod,L:[]});l.L.push(o);}raiz.remove(o);}
    for(const t of T.values()){let n=0,m=0;for(const o of t.L){n+=o.geometry.attributes.position.count;m+=o.geometry.index.count;}const P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),A=new Uint8Array(n*4),B=new Uint8Array(n*4),X=n>65535?new Uint32Array(m):new Uint16Array(m);let v=0,i=0;
      for(const o of t.L){const g=o.geometry,a=g.attributes,c=a.position.count,q=a.aA.data.array;P.set(a.position.array,v*3);N.set(a.normal.array,v*4);U.set(a.uv.array,v*2);for(let j=0;j<c;j++){for(let k=0;k<4;k++)A[(v+j)*4+k]=q[j*8+k];B[(v+j)*4]=q[j*8+4];B[(v+j)*4+1]=q[j*8+5];}for(const e of g.index.array)X[i++]=e+v;v+=c;g.dispose();}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('aA',new THREE.BufferAttribute(A,4,true));g.setAttribute('aL',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(B,4),2,0,true));g.setIndex(new THREE.BufferAttribute(X,1));g.computeBoundingSphere();g.computeBoundingBox();
      const o=new THREE.Mesh(g,t.L[0].material);o.name='terra';o.userData={keep:true,lod:t.lod===0?'t':3,c:[(t.a+.5)*32,(t.b+.5)*32]};o.receiveShadow=true;o.matrixAutoUpdate=false;raiz.add(o);fica.push(o);}
    /* de longe: uma malha só para a cidade inteira; o índice muda quando uma quadra troca de nível */
    {const D3=[],resto=[];for(const o of fica)(o.name==='terra'&&o.userData.lod===3?D3:resto).push(o);let n=0,m=0;for(const o of D3){n+=o.geometry.attributes.position.count;m+=o.geometry.index.count;}
     if(D3.length){const P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),AA=new Uint8Array(n*4),BB=new Uint8Array(n*4),Q=[];let v=0;
      for(const o of D3){const g=o.geometry,a=g.attributes;P.set(a.position.array,v*3);N.set(a.normal.array,v*4);U.set(a.uv.array,v*2);AA.set(a.aA.array,v*4);BB.set(a.aL.data.array,v*4);Q.push([o.userData.c,Uint32Array.from(g.index.array,e=>e+v)]);v+=a.position.count;raiz.remove(o);g.dispose();}
      const g=new THREE.BufferGeometry(),ib=new THREE.BufferAttribute(new Uint32Array(m),1);ib.setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('aA',new THREE.BufferAttribute(AA,4,true));g.setAttribute('aL',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(BB,4),2,0,true));g.setIndex(ib);g.computeBoundingSphere();g.computeBoundingBox();
      const o=new THREE.Mesh(g,D3[0].material);o.name='terra';o.userData={keep:true};o.receiveShadow=true;o.matrixAutoUpdate=false;raiz.add(o);let sig='';
      AL.longeTerra=p=>{let s='';const V=[];for(const q of Q){const l=dq(p,q[0],16)>DET.meio;s+=l?1:0;if(l)V.push(q[1]);}if(s===sig)return;sig=s;let i=0;for(const a of V){ib.array.set(a,i);i+=a.length;}ib.needsUpdate=true;g.setDrawRange(0,i);};}
     fica.length=0;fica.push(...resto);}
    AL.terras=[O.L.length,fica.length];O.L=fica;};
  const DET=AL.DET={perto:18,meio:50},detalhe=p=>{AL.longeTerra&&AL.longeTerra(p);for(const o of O.L){const d=o.userData,lg=dq(p,[(Math.floor(d.c[0]/32)+.5)*32,(Math.floor(d.c[1]/32)+.5)*32],16)>DET.meio;o.visible=d.lod===3?lg:d.lod==='t'?!lg:!lg&&(d.lod===0)===(dq(p,d.c,8)<DET.perto);}};
  /* a vila antiga some do desenho: etiquetas de 88b, 89 e 89d */
  const VELHA=new Set(['casas','sombraCasas','vila','stCuthbert','trigo','couve','arada','lama','a Igreja de St. Cuthbert']),velhos=[];AL.esconde=()=>{const c=new THREE.Vector3();scene.traverse(o=>{if(!(VELHA.has(o.userData.tag)||VELHA.has(o.name)))return;if(o.isMesh&&!o.isInstancedMesh){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();c.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);}else c.setFromMatrixPosition(o.matrixWorld);if(hyp(c.x,c.z+20)<170)velhos.push(o);});for(const o of velhos)o.visible=false;AL.limpa();return velhos.length;};
  /* ruína, rochedo e árvore da versão velha que ficaram debaixo da cidade e da catedral: some a pedra e o corpo dela, só do lado de dentro */
  AL.limpa=()=>{let tri=0,sol=0;const v=new THREE.Vector3(),m=new THREE.Matrix4(),nada=new THREE.Matrix4().makeScale(0,0,0),igreja=(x,z)=>max(abs(x)-24,abs(z+69)-38)<.5,dentro=(x,z)=>D(x,z)<-1||igreja(x,z),feito=new Set(),fora=[];
    const TAG=new Set(['ruinas','rocha','troncos','folhas']);scene.updateMatrixWorld();
    scene.traverse(o=>{if(!o.isMesh||!TAG.has(o.userData.tag))return;for(let q=o;q;q=q.parent)if(q===raiz)return;
      if(o.isInstancedMesh){let mud=false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);if(!m.elements[0]&&!m.elements[5])continue;v.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld);if(!dentro(v.x,v.z))continue;fora.push([v.x,v.z]);o.setMatrixAt(i,nada);mud=true;sol++;}if(mud)o.instanceMatrix.needsUpdate=true;return;}
      const g=o.geometry,P=g.attributes.position;if(!P||feito.has(g))return;feito.add(g);if(!g.boundingSphere)g.computeBoundingSphere();v.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);if(hyp(v.x,v.z+20)-g.boundingSphere.radius>170)return;
      if(!g.index){const n=P.count,I=new Uint32Array(n);for(let i=0;i<n;i++)I[i]=i;g.setIndex(new THREE.BufferAttribute(I,1));}
      const I=g.index.array;const cabe=o.userData.tag==='ruinas'?igreja:dentro;/* cemitério e mirante encostam na cidade e ficam inteiros */let mud=false;for(let t=0;t<I.length;t+=3){let x=0,z=0;for(let k=0;k<3;k++){v.fromBufferAttribute(P,I[t+k]).applyMatrix4(o.matrixWorld);x+=v.x/3;z+=v.z/3;}if(cabe(x,z)){I[t+1]=I[t+2]=I[t];mud=true;tri++;}}
      if(mud){g.index.needsUpdate=true;if(o.userData.tag==='rocha')fora.push([o.position.x,o.position.z]);}});
    for(let i=obstacles.length-1;i>=0;i--){const b=obstacles[i];if(!b.casa&&fora.some(([x,z])=>hyp(b.x-x,b.z-z)<.5))obstacles.splice(i,1);}
    AL.limpou=[tri,sol];};
  /* pontos fixos da vila antiga: o que era da porta de uma casa vai com a casa; o que caiu em parede vai para o chão livre mais perto */
  const velhaCasa=(x,z)=>{let b=null,bd=5;for(const c of V8.casas)if(c.movida){const d=hyp(c.movida[0]-x,c.movida[1]-z);if(d<bd){bd=d;b=c;}}return b;};
  const livre=(x,z)=>{if(sd(x,z)>.5)return[x,z];for(let r=.5;r<16;r+=.5)for(let a=0;a<24;a++){const X=x+Math.cos(a*.2618)*r,Z=z+Math.sin(a*.2618)*r;if(sd(X,Z)>.55&&!emCasa(X,Z,.2))return[X,Z];}return[x,z];};
  const alcanca=o=>{if(emCasa(o.x,o.z,0))return true;for(let a=0;a<16;a++)for(let r=0;r<=o.r;r+=.4)if(sd(o.x+Math.cos(a*.3927)*r,o.z+Math.sin(a*.3927)*r)>.42)return true;return false;};
  AL.pontos=()=>{const muda=AL.mudou=[];for(const o of interactables){if(o.zone!=='vila'||D(o.x,o.z)>2)continue;const t=typeof o.label==='string'?o.label:'',c=/^(Arrombar|Deixar comida|Pegar comida na casa)/.test(t)&&velhaCasa(o.x,o.z);let p=null;if(c)p=[c.px,c.pz];else if(!alcanca(o))p=livre(o.x,o.z);if(p){muda.push([t.slice(0,30),o.x,o.z,...p]);o.x=p[0];o.z=p[1];const h=o.mesh;if(h&&h.position&&hyp(h.position.x-muda[muda.length-1][1],h.position.z-muda[muda.length-1][2])<2){h.position.set(p[0],h.position.y+groundH(p[0],p[1])-groundH(h.position.x,h.position.z),p[1]);h.updateMatrix();}}}};
  {const q=questTarget;questTarget=function(){const t=q();if(!t||!SD||player.zone!=='vila'||D(t[0],t[1])>1)return t;const c=t[2]==='a casa vazia'&&velhaCasa(-13,17);if(c)return[c.px,c.pz,t[2]];const p=livre(t[0],t[1]);return[p[0],p[1],t[2]];};}
  /* da obra inteira fica o que está na planta da igreja */
  const soIgreja=()=>{const v=new THREE.Vector3(),L=[];let n=0;for(const o of O.L){let fica=o.name!=='terra'&&o.name!=='agua';if(fica&&o.isMesh&&!o.isInstancedMesh){o.updateMatrix();const g=o.geometry,P=g.attributes.position,I=[],J=g.index?g.index.array:null,m=J?J.length:P.count;
      for(let i=0;i<m;i+=3){let x=0,z=0;for(let k=0;k<3;k++){v.fromBufferAttribute(P,J?J[i+k]:i+k).applyMatrix4(o.matrix);x+=v.x/3;z+=v.z/3;}if(abs(x)<23.5&&abs(z+69)<37.6)for(let k=0;k<3;k++)I.push(J?J[i+k]:i+k);}
      if(I.length){g.setIndex(I);g.computeBoundingSphere();n+=I.length/3;}else fica=false;}
     if(fica)L.push(o);else raiz.remove(o);}
    for(const q of O.G||[])raiz.remove(q[0]);O.L=L;raiz.position.y=DY;raiz.updateMatrixWorld(true);for(const o of L)o.updateMatrixWorld(true);AL.igrejaTri=n;};
  AL.monta=()=>{if(fase)return AL.pronta;fase=1;return AL.pronta=(async()=>{const t0=performance.now(),A=await __pacote('aldermere');await materiais(A);{const g=await desgz(A.grade),n=GW*GH;SD=g.subarray(0,n);PS=g.subarray(n,2*n);TP=g.subarray(2*n,3*n);HC=new Int16Array((await desgz(A.chao)).buffer);}if(RIO)DY=9.15-(alt(CX-69+30,CZ)-0);O=await FE.abre(A.obra,M,raiz);if(RIO)soIgreja();if(!RIO)juntaTerra();for(const o of O.L)o.castShadow=o.userData.lod<=1&&!['agua','chama','brasa','folha','terra'].includes(o.name);/* o nível de perto também projeta: a menos de 18 m barraca e barril estavam sem sombra */
    /* os dois vãos da fachada vistos de dentro: atrás da galeria dos reis e em volta da empena. Face só para a nave: de fora nada muda */
    {const Y0=2.4,Z0=-33,P=[],N=[],U=[],C=[],q=(x0,x1,y0,y1,z)=>{for(const[a,b]of[[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]){const x=a?x1:x0,y=b?y1:y0;P.push(x,Y0+y,Z0-z);N.push(0,0,-1);U.push(x*.42,y*.42);C.push(.30,.29,.27);}};
     q(-6.6,6.6,12.0,15.6,.86);q(-6.6,6.6,25.4,34.4,.02);
     const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
     const o=new THREE.Mesh(g,V8.megaM);o.name='fachadaDentro';o.userData={keep:true};raiz.add(o);}
    raiz.visible=false;AL.aqueceMs=await V8.aquece(raiz);if(!RIO){AL.esconde();afunda();AL.pontos();}raiz.visible=true;AL.ms=performance.now()-t0;V8.aldermerePronta=1;})().catch(e=>{console.error('Aldermere',e);AL.erro=String(e&&e.stack||e);});};
  if(!RIO)(V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x,z+20)<300,monta:()=>AL.monta(),pronta:()=>!!V8.aldermerePronta||!!AL.erro});
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=player.zone==='vila'&&!(RIO&&!V8.cidadeRio)&&hyp(player.pos.x,player.pos.z+20)<900;if(on&&!fase)AL.monta();raiz.visible=on&&!!O&&!!V8.aldermerePronta;if(!raiz.visible)return;for(const o of velhos)o.visible=false;lc.setFromMatrixPosition(camera.matrixWorld);if(olho.distanceTo(lc)>.7){olho.copy(lc);RIO?detalhe(ld.set(RX(lc.x,lc.z),lc.y-DY,RZ(lc.x,lc.z))):detalhe(lc);}};
}
