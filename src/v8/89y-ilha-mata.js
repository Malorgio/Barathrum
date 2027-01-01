/* ---------- V8.89y — AMBIENTE DA ILHA 2: MATA, PEDRA E MADEIRA CAÍDA ----------
   Abetos com ramo e casca de fotografia; rocha, tronco, toco e samambaia escaneados (Poly Haven, CC0).
   A mesma árvore existe em três níveis: inteira (até ~90 m), enxuta (~160 m) e retrato dela mesma (até 1 km).
   Uma malha por espécie para o mundo todo; só se reescreve quando se muda de quadro de 64 m. */
{
  const {mix,ss,clamp,noise,fbm,rnd}=V8,I=V8.ilha,A=V8.ambiente,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),TL_=new THREE.TextureLoader();
  const raiz=A.raiz=new THREE.Group();raiz.name='ilhaAmbiente';raiz.userData.keep=true;scene.add(raiz);
  const tex=(n,cor,rep)=>{const t=TL_.load(ILHA_TEX[n]);if(cor)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;};
  const std=o=>{const m=new THREE.MeshStandardMaterial({roughness:.95,metalness:0,envMapIntensity:.7,vertexColors:true,...o});m.userData.v8a=true;return m;};
  A.tex=tex;A.std=std;
  /* ================= ABETO ================= */
  const PI_=Math.PI,ramoT={map:tex('ramo-c',1),alphaMap:tex('ramo-a')},cascaM=std({map:tex('casca-c',1,1),normalMap:tex('casca-n',0,1),color:0xb9ada0});cascaM.color.multiplyScalar(1.9);
  const ramoM=std({...ramoT,alphaTest:.42,side:THREE.DoubleSide,color:0x9fb08a,roughness:.88});
  ramoM.onBeforeCompile=sh=>{sh.uniforms.uTime=V8.uTime;sh.uniforms.uWind=V8.uWind;sh.vertexShader='uniform float uTime,uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     #ifdef USE_INSTANCING
     {vec3 ip=instanceMatrix[3].xyz;float k=length(position.xz);transformed.y+=sin(uTime*1.7+ip.x+position.x*1.3+position.y)*.020*k*(.3+uWind);transformed.x+=sin(uTime*.9+ip.z*.3)*.0009*position.y*position.y*(.2+uWind);}
     #endif`);
    /* de longe o recorte da folha se desfaz na textura reduzida: o alfa compensa, e a copa não some */
    sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\n{vec2 q=vAlphaMapUv*1024.;float l=.5*log2(max(1.,max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));diffuseColor.a*=1.+l*.55;float pe=length(vViewPosition);if(pe<4.2&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>smoothstep(1.6,4.2,pe))discard;/* galho na frente do olho se desfaz */}');
    /* a luz da copa é a do volume, não a da folha de papel */
    sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};ramoM.customProgramCacheKey=()=>'ilha-ramo';
  /* os cinco ramos da foto: [u esquerda, u direita, v do pé, v da ponta] */
  const RM=[[.305,.635,.235,.71],[.645,.955,.165,.585],[.655,.965,.625,.965],[.195,.405,.70,.985]];
  function abeto(sd,h,nv,por,cartas,op={}){const r=rnd(sd),T={p:[],n:[],u:[],c:[],i:[]},F={p:[],n:[],u:[],c:[],i:[]},R0=(h*.021+.05)*(op.fino||1),torto=[(r()-.5)*.5,(r()-.5)*.5];
    const eixo=y=>{const t=y/h;return[Math.sin(t*3)*torto[0]*t,Math.sin(t*2.6+1)*torto[1]*t];};
    const na=cartas>1?8:5,nh=cartas>1?7:3;for(let j=0;j<=nh;j++){const t=j/nh,y=-.6+t*(h*.97+.6),e=eixo(Math.max(0,y)),R=R0*(1-t*.93)*(1+.55*Math.exp(-(y+.6)*1.6));for(let i=0;i<=na;i++){const a=i/na*6.28318;T.p.push(e[0]+Math.cos(a)*R,y,e[1]+Math.sin(a)*R);T.n.push(Math.cos(a),0,Math.sin(a));T.u.push(i/na*2,y*.42);const s=mix(.62,.95,ss(0,1.2,y)),tt=op.tronco?op.tronco(y/h):[1,1,1];T.c.push(s*tt[0],s*tt[1],s*tt[2]);}}
    for(let j=0;j<nh;j++)for(let i=0;i<na;i++){const a=j*(na+1)+i;T.i.push(a,a+na+1,a+1,a+1,a+na+1,a+na+2);}
    /* carta de ramo: do pé b, na direção d, comprimento L, largura w, girada de g em volta do próprio eixo, com queda na ponta */
    const carta=(b,d,L,w,g,q,cai,sh)=>{const s=V(-d.z,0,d.x).normalize(),up=s.clone().cross(d).normalize(),k=s.multiplyScalar(Math.cos(g)).add(up.multiplyScalar(Math.sin(g))),o=F.p.length/3,ns=cartas>1?2:1;
      for(let j=0;j<=ns;j++){const t=j/ns,c=b.clone().addScaledVector(d,L*t);c.y-=cai*L*t*t;for(const e of[-1,1]){const x=c.x+k.x*w*.5*e,y=c.y+k.y*w*.5*e,z=c.z+k.z*w*.5*e;F.p.push(x,y,z);const l=hyp(x,h*.22,z)||1;F.n.push(x/l*.85,.35+.25*h/(h+10),z/l*.85);F.u.push(e<0?q[0]:q[1],mix(q[2],q[3],t));const m=sh*mix(op.dentro||.50,1.08,clamp(hyp(x,z)/(h*.17),0,1)),ti=op.tinta||[1,1,.94];F.c.push(m*ti[0],m*ti[1],m*ti[2]);}}
      for(let j=0;j<ns;j++){const a=o+j*2;F.i.push(a,a+2,a+1,a+1,a+2,a+3);}};
    const RA=op.ramos||RM,pe=op.pe??(.10+r()*.08);for(let j=0;j<nv;j++){const t=pe+(1-pe)*Math.pow(j/nv,.92),y=t*h,e=eixo(y),Lm=op.copa?op.copa((t-pe)/(1-pe),h):h*.205*Math.pow(1-t,.78)*(.55+.45*ss(pe-.02,pe+.16,t))+.32;
      for(let k=0;k<por;k++){if(r()<.07)continue;const a=(k+r()*.75)/por*6.283+j*2.4,L=Lm*(.72+r()*.5),inc=(op.inc?op.inc((t-pe)/(1-pe)):mix(-.30,.62,Math.pow(t,1.3)))+(r()-.5)*(op.solto||.2),d=V(Math.cos(a)*Math.cos(inc),Math.sin(inc),Math.sin(a)*Math.cos(inc)),q=RA[r()*4|0],b=V(e[0],y+(r()-.5)*h/nv*.7,e[1]),sh=.80+r()*.34;
        const cq=op.cai??.16*(1-t);carta(b,d,L,L*.74+.25,.42+r()*.25,q,cq,sh);if(cartas>1)carta(b,d,L*.95,L*.70+.25,-.42-r()*.25,RA[r()*4|0],cq,sh*.92);}}
    {const e=eixo(h*.96);for(let k=0;k<2;k++)carta(V(e[0],h*.88,e[1]),V(.02,1,.01).normalize(),h*.13,h*(op.copa?.12:.05),k*1.57,RA[0],0,1);}
    const faz=o=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(o.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setIndex(o.i);return g;};return{t:faz(T),f:faz(F),h};}
  /* ---- bétula: a casca branca riscada e a folha miúda pendente, desenhadas aqui; e o pinheiro, de tronco nu e copa em guarda-chuva ---- */
  const quadro=(w,h,f,cor)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);if(cor)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;};
  const cascaB=std({roughness:.8,map:quadro(256,512,g=>{const r=rnd(515);g.fillStyle='#b9b2a4';g.fillRect(0,0,256,512);for(let i=0;i<900;i++){const v=150+r()*70|0;g.fillStyle=`rgba(${v},${v-5},${v-18},.30)`;g.fillRect(r()*256,r()*512,8+r()*50,1+r()*5);}
      for(let i=0;i<150;i++){const x=r()*256,y=r()*512,w=6+r()*r()*60;g.fillStyle=`rgba(38,32,28,${.35+r()*.5})`;g.fillRect(x,y,w,1+r()*2.4);if(x+w>256)g.fillRect(x-256,y,w,2);}
      for(let i=0;i<9;i++){const x=r()*256,y=r()*512,w=14+r()*30,h=10+r()*26;g.fillStyle='#1d1815';g.beginPath();for(let k=0;k<=12;k++){const a=k/12*6.283,q=.7+r()*.5;g.lineTo(x+Math.cos(a)*w*q,y+Math.sin(a)*h*q);}g.fill();}},1)});
  const RB=[[.02,.48,.02,.48],[.52,.98,.02,.48],[.02,.48,.52,.98],[.52,.98,.52,.98]];
  const folhaB=(()=>{const L=[],r=rnd(626);for(let q=0;q<4;q++){const cx=128+(q%2)*256,y1=q<2?506:250;for(let g=0;g<7;g++){let x=cx,y=y1-g*30,a=-PI_/2+(g?(g%2?1:-1)*(.55+r()*.5):0),n=g?9+r()*5|0:26;for(let k=0;k<n;k++){const px=x,py=y;x+=Math.cos(a)*8.6;y+=Math.sin(a)*8.6;a+=(r()-.5)*.22;L.push([0,px,py,x,y]);if(k>1||g)for(let e=0;e<3;e++)L.push([1,x+(r()-.5)*17,y+(r()-.5)*17,r()*6.28,4.2+r()*3.4,r()]);}}}
      const des=(alfa)=>g=>{g.fillStyle=alfa?'#000':'#59602c';g.fillRect(0,0,512,512);for(const o of L){if(!o[0]){g.strokeStyle=alfa?'#fff':'#3b2c20';g.lineWidth=1.6;g.beginPath();g.moveTo(o[1],o[2]);g.lineTo(o[3],o[4]);g.stroke();continue;}const[,x,y,a,s,v]=o;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=alfa?'#fff':`rgb(${72+v*62|0},${84+v*52|0},${30+v*22|0})`;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(-s*.2,-s*.95,s*1.15,0);g.quadraticCurveTo(-s*.2,s*.95,-s,0);g.fill();g.restore();}};
      return{map:quadro(512,512,des(0),1),alphaMap:quadro(512,512,des(1))};})();
  const ramoB=ramoM.clone();ramoB.userData.v8a=true;ramoB.map=folhaB.map;ramoB.alphaMap=folhaB.alphaMap;ramoB.alphaTest=.40;ramoB.color.set(0xdfe0cc);ramoB.onBeforeCompile=sh=>{ramoM.onBeforeCompile(sh);sh.fragmentShader=sh.fragmentShader.replace('vAlphaMapUv*1024.','vAlphaMapUv*512.');};ramoB.customProgramCacheKey=()=>'ilha-ramo-betula';
  const PIN={pe:.56,fino:.92,copa:(u,h)=>h*.17*Math.pow(Math.max(.02,Math.sin(Math.PI*Math.min(1,.16+u*.80))),.6)+.25,inc:u=>mix(-.05,.75,u*u),solto:.5,cai:.05,tinta:[.92,.98,.80],tronco:t=>{const k=ss(.30,.62,t);return[mix(1,1.42,k),mix(1,.92,k),mix(1,.62,k)];}},
    BET=ti=>({pe:.30,fino:.52,ramos:RB,copa:(u,h)=>h*.155*Math.pow(Math.max(.02,Math.sin(Math.PI*Math.min(1,.20+u*.76))),.7)+.22,inc:u=>mix(.25,.95,u),solto:.55,cai:.46,dentro:.66,tinta:ti});
  const esp=(s,h,n,p,op,fm,ft,tm)=>({a:abeto(s,h,n,p,2,op),b:abeto(s,h,Math.round(n*.6),Math.min(4,p),1,op),h,fm:fm||ramoM,ft:ft||ramoT,tm:tm||cascaM,larg:op?1.0:1});
  /* 0-2 abeto, 3 pinheiro, 4 bétula verde, 5 bétula amarelada */
  const ESPEC=[esp(311,17,22,6),esp(733,13,18,6),esp(929,22,26,5),esp(417,19,13,6,PIN),esp(541,14,15,5,BET([1,1.02,.90]),ramoB,folhaB,cascaB),esp(557,11.5,13,5,BET([1.62,1.16,.52]),ramoB,folhaB,cascaB)];
  /* qual árvore nasce aqui: povoamentos largos, com a bétula na beira da mata e o pinheiro na terra seca */
  /* Anathelion (só com a chave): pinheiro largo de copa oliva, cipreste cor de bronze, e a baixa de folha ruiva que se abre rente ao chão */
  const MORV=!!V8.MORV,ferro=(x,z)=>MORV?1-ss(800,1180,hyp(x-5930,z+230)):0;A.ferro=ferro;
  if(MORV)ESPEC.push(esp(641,14,13,7,{...PIN,pe:.50,copa:(u,h)=>h*.25*Math.pow(Math.max(.02,Math.sin(Math.PI*Math.min(1,.20+u*.76))),.55)+.3,tinta:[1.55,1.06,.66]}),
    esp(653,13,26,6,{pe:.05,fino:.75,copa:(u,h)=>h*.078*Math.pow(Math.max(.02,Math.sin(Math.PI*Math.min(1,.14+u*.84))),.6)+.18,inc:u=>mix(1.02,1.30,u),solto:.16,cai:0,dentro:.62,tinta:[1.36,.92,.56]}),
    esp(677,6.4,13,7,{pe:.20,fino:1.5,ramos:RB,copa:(u,h)=>h*.36*Math.pow(Math.max(.02,Math.sin(Math.PI*Math.min(1,.24+u*.72))),.6)+.3,inc:u=>mix(.05,.85,u*u),solto:.6,cai:.20,dentro:.55,tinta:[1.50,.84,.72]},ramoB,folhaB,cascaM));
  const qualArv=A.qualArv=(x,z,bo,y,e,ar)=>{if(MORV&&ferro(x,z)>noise(x*.05+9,z*.05)*.9+.05){const m=noise(x*.011+61,z*.011+5)*.7+noise(x*.06,z*.06+8)*.3+(e-.5)*.26;return m<.45?8:m<.57?6:7;}const n=noise(x*.0052+31,z*.0052+7)*.62+noise(x*.021+3,z*.021+19)*.38,beira=ss(.62,.18,bo),pin=n-.50+ss(.05,.3,ar)*.3+(y>95?.10:0),be=(1-n)-.50+beira*.20-(y>150?.6:0);
    if(be>.03&&e<.42+be*2.6)return e<.20+be?4:5;if(pin>.02&&e<.36+pin*2.8)return 3;return e<.45?0:e<.8?1:2;};
  /* moita rasteira: os mesmos ramos, deitados em volta do pé */
  const moita=(()=>{const g=abeto(57,1.5,3,7,2).f,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*2.1,p.getY(i)*.62,p.getZ(i)*2.1);return g;})();
  /* a pedra escaneada é pequena e aqui ela cresce: de perto, o grão da rocha entra em tamanho real, pelos três lados, e some a 45 m */
  /* pedra no deserto é da cor do deserto: clareia, esquenta e guarda areia no que olha para cima. Fora da areia não muda nada */
  const naAreia=(P,N)=>`{vec4 aM=texture(mqA,${P}.xz/17920.+.5);float aS=smoothstep(.25,.65,clamp((clamp(1.-2.*texture(mkA,${P}.xz/17920.+.5).a,0.,1.)-aM.b-.45*aM.r)/.65,0.,1.))${V8.MORV?`*smoothstep(800.,1180.,length(${P}.xz-vec2(5930.,-230.)))`:''},aB=smoothstep(.2,.6,aM.b),aQ=smoothstep(1500.,2050.,length(${P}.xz))*max(aB,aS);if(aQ>.01){float aL=dot(diffuseColor.rgb,vec3(.33)),aU=smoothstep(.35,.85,normalize(${N}).y+(aL-.12)*1.2);diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(vec3(.205,.172,.132),vec3(.28,.225,.148),aB)*(.45+aL*4.2),mix(vec3(.25,.208,.152),vec3(.40,.325,.212),aB),aU*.70),aQ*.85);}}`;
  {const M=V8.rockM,b0=M.onBeforeCompile;M.onBeforeCompile=function(sh){b0&&b0.apply(this,arguments);sh.uniforms.mqA=V8.chaoU.mq;sh.uniforms.mkA=V8.chaoU.mk;
    sh.vertexShader='varying vec3 vPa,vNa;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     {vec4 q=vec4(transformed,1.);vec3 n=objectNormal;
     #ifdef USE_INSTANCING
     q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
     #endif
     vPa=(modelMatrix*q).xyz;vNa=mat3(modelMatrix)*n;}`);
    sh.fragmentShader='uniform sampler2D mqA,mkA;varying vec3 vPa,vNa;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+naAreia('vPa','vNa'));};M.customProgramCacheKey=()=>'rocha-areia';M.needsUpdate=true;}
  const graoRocha=sh=>{sh.uniforms.ar=V8.chaoU.ar;sh.uniforms.mqA=V8.chaoU.mq;sh.uniforms.mkA=V8.chaoU.mk;sh.vertexShader='varying vec3 vGr,vGn;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     {vec4 q=vec4(transformed,1.);vec3 n=objectNormal;
     #ifdef USE_INSTANCING
     q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
     #endif
     vGr=(modelMatrix*q).xyz;vGn=mat3(modelMatrix)*n;}`);
    sh.fragmentShader='uniform highp sampler2DArray ar;uniform sampler2D mqA,mkA;varying vec3 vGr,vGn;vec3 grB=vec3(0.);\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     {float d=distance(vGr,cameraPosition),k=1.-smoothstep(22.,45.,d);vec3 X=dFdx(vGr),Y=dFdy(vGr);if(k>.01){vec3 b=pow(abs(normalize(vGn)),vec3(4.));b/=b.x+b.y+b.z;float s=1./1.6,l=0.;
       if(b.x>.06){vec2 u=vGr.zy*s,a=X.zy*s,c=Y.zy*s;l+=b.x*dot(textureGrad(ar,vec3(u,4.),a,c).rgb,vec3(.33));vec2 q=textureGrad(ar,vec3(u,12.),a,c).xy*2.-1.;grB+=b.x*vec3(0.,q.y,q.x);}
       if(b.y>.06){vec2 u=vGr.xz*s,a=X.xz*s,c=Y.xz*s;l+=b.y*dot(textureGrad(ar,vec3(u,4.),a,c).rgb,vec3(.33));vec2 q=textureGrad(ar,vec3(u,12.),a,c).xy*2.-1.;grB+=b.y*vec3(q.x,0.,q.y);}
       if(b.z>.06){vec2 u=vGr.xy*s,a=X.xy*s,c=Y.xy*s;l+=b.z*dot(textureGrad(ar,vec3(u,4.),a,c).rgb,vec3(.33));vec2 q=textureGrad(ar,vec3(u,12.),a,c).xy*2.-1.;grB+=b.z*vec3(q.x,q.y,0.);}
       grB*=k*.85;diffuseColor.rgb*=mix(1.,.45+l*1.35,k);diffuseColor.rgb=max(diffuseColor.rgb,vec3(.018));}}${naAreia('vGr','vGn')}`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(grB,0.)).xyz);');};
  /* ================= ESCANEADOS ================= */
  const MD={};for(const fonte of[ILHA_MOD,ILHA_PLT]){const s=atob(fonte),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);const n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o=4+n,mt={};
    for(const h of H){const g=new THREE.BufferGeometry(),B=b.buffer;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(B.slice(o+h.p,o+h.p+h.nv*12)),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(B.slice(o+h.n,o+h.n+h.nv*3)),3,true));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(B.slice(o+h.u,o+h.u+h.nv*8)),2));g.setIndex(new THREE.BufferAttribute(new Uint16Array(B.slice(o+h.i,o+h.i+h.ni*2)),1));
      const flip=t=>{t.flipY=false;return t;},fe=h.m==='fern_02'||h.m==='wild_rooibos_bush';
      if(!mt[h.m])mt[h.m]=std({vertexColors:false,map:flip(tex(h.m+'-c',1)),normalMap:flip(tex(h.m+'-n')),...(fe?{alphaMap:flip(tex(h.m+'-a')),alphaTest:h.m==='fern_02'?.4:.28,side:THREE.DoubleSide,color:h.m==='fern_02'?0x9aa57e:0xf0dca8}:{side:h.m==='namaqualand_cliff_01'||h.m==='rock_face_01'?THREE.DoubleSide:THREE.FrontSide,color:({namaqualand_cliff_01:0xd0dce6,namaqualand_boulder_02:0xdcecff,boulder_01:0xb8c8d8,rock_face_01:0x9ca4aa,rock_moss_set_01:0xc4ccd0,wild_rooibos_bush:0xc9bd98,crystalline_iceplant:0xb8c49a,dry_branches_medium_01:0xd8d2c6})[h.m]||0xc8c6be})});
      if(h.m==='wild_rooibos_bush'&&!mt[h.m].userData.sol){const m=mt[h.m];m.userData.sol=1;m.color.multiplyScalar(2.1);/* a foto tem fundo preto: sem dividir pelo recorte, a borda da folha escurece o arbusto todo */
        m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\n{vec2 q=vAlphaMapUv*1024.;float l=.5*log2(max(1.,max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));diffuseColor.rgb/=max(diffuseColor.a,.25);diffuseColor.a*=1.+l*.6;}');};m.customProgramCacheKey=()=>'ilha-arbusto';}
      if(/rock|boulder|cliff/.test(h.m)&&!mt[h.m].userData.grao){mt[h.m].userData.grao=1;mt[h.m].onBeforeCompile=graoRocha;mt[h.m].customProgramCacheKey=()=>'ilha-rocha';}
      MD[h.id]={g,m:mt[h.m],d:h.d};}}
  A.MD=MD;
  /* o corpo de cada pedra, pela malha: quem anda e a câmera param no tamanho que se vê */
  const CORPO={};for(const k in MD)if(/rock|boulder/.test(k)&&k!=='rock_face_01'&&k!=='drone_rock_01'){const g=MD[k].g;g.computeBoundingBox();const b=g.boundingBox;CORPO[k]=CORPO['n:'+k]=[(b.max.x-b.min.x+b.max.z-b.min.z)*.25*.86,b.max.y*.92];}A.CORPO=CORPO;
  /* ================= AREIA E GELO =================
     Capim de duna em lâmina curva; no gelo, abeto anão torto pelo vento do mar do norte, tronco seco de pé e neve no alto da pedra e do galho. */
  const juntaG=L=>{const o={p:[],n:[],u:[],c:[],i:[]};for(const g of L){const b=o.p.length/3,a=g.attributes;for(const[k,q]of[['p','position'],['n','normal'],['u','uv'],['c','color']])for(const v of a[q].array)o[k].push(v);for(const i of g.index.array)o.i.push(i+b);}
    const g=new THREE.BufferGeometry();for(const[k,q,n]of[['p','position',3],['n','normal',3],['u','uv',2],['c','color',3]])g.setAttribute(q,new THREE.Float32BufferAttribute(o[k],n));g.setIndex(o.i);return g;};
  const dunaG=(sd,N,h)=>{const r=rnd(sd),o={p:[],n:[],u:[],c:[],i:[]};for(let k=0;k<N;k++){const a=r()*6.283,q=Math.sqrt(r())*.16,x=Math.cos(a)*q,z=Math.sin(a)*q,b=a+(r()-.5)*1.3,dx=Math.cos(b),dz=Math.sin(b),H=h*(.55+r()*.55),cu=(.18+r()*.62)*H,w=.011+r()*.008,v=.78+r()*.4,se=r()<.3?1:0,o0=o.p.length/3;
      for(let j=0;j<=3;j++){const t=j/3,y=H*(t-.22*t*t*t*cu/H*1.6),d=cu*t*t,l=w*(1-t*.93);for(const s of[-1,1]){o.p.push(x+dx*d-dz*l*s,y,z+dz*d+dx*l*s);o.n.push(dx*.25-dz*s*.3,.85,dz*.25+dx*s*.3);o.u.push(s,t);const g=mix(.42,1,Math.sqrt(t))*v;o.c.push(g*mix(.50,se?.86:.72,t),g*mix(.42,se?.66:.62,t),g*mix(.18,se?.34:.27,t));}}
      for(let j=0;j<3;j++){const e=o0+j*2;o.i.push(e,e+1,e+2,e+1,e+3,e+2);}}
    const g=new THREE.BufferGeometry();for(const[k,q,n]of[['p','position',3],['n','normal',3],['u','uv',2],['c','color',3]])g.setAttribute(q,new THREE.Float32BufferAttribute(o[k],n));g.setIndex(o.i);return g;};
  const dunaM=std({side:THREE.DoubleSide,roughness:.9});dunaM.onBeforeCompile=sh=>{sh.uniforms.uTime=V8.uTime;sh.uniforms.uWind=V8.uWind;sh.vertexShader='uniform float uTime,uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     #ifdef USE_INSTANCING
     {vec3 ip=instanceMatrix[3].xyz;float k=position.y*position.y;transformed.x+=k*(.10*uWind+(.05+.09*uWind)*sin(uTime*2.1+ip.x*.31+ip.z*.17));transformed.z+=k*(.04+.06*uWind)*sin(uTime*1.6+ip.z*.4);}
     #endif`);sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};dunaM.customProgramCacheKey=()=>'ilha-duna';
  const comNeve=(m,lim)=>{const n=m.clone(),gr=m.userData.grao;n.userData.v8a=true;n.onBeforeCompile=sh=>{if(gr)graoRocha(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float up=dot(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)),l=dot(diffuseColor.rgb,vec3(.33));float k=smoothstep('+lim+',up+(l-.2)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.78,.83),k);roughnessFactor=mix(roughnessFactor,.72,k);}');};n.customProgramCacheKey=()=>'ilha-neve'+lim+(gr?'g':'');return n;};
  const ramoNeve=ramoM.clone();ramoNeve.userData.v8a=true;ramoNeve.onBeforeCompile=sh=>{ramoM.onBeforeCompile(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb*.8,vec3(.70,.75,.80),smoothstep(.70,1.02,vColor.r+l*.5)*.72);}');};ramoNeve.customProgramCacheKey=()=>'ilha-ramo-neve';
  /* o vento vem de um lado só: a copa foge para +x e o lado do vento fica ralo */
  const vento=(g,h)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=Math.max(0,p.getY(i)),t=y/h;p.setXYZ(i,(x<0?x*.38:x*1.35)+t*t*h*.30,p.getY(i)*(1-.10*t),p.getZ(i)*.85);}return g;};
  const TORTO=[[41,4.2,9,6],[87,2.8,7,6]].map(([s,h,n,p])=>{const a=abeto(s,h,n,p,1);return{t:vento(a.t,h),f:vento(a.f,h),h};});
  /* árvore morta de pé: raiz que abre no chão, tronco torto e fendido, topo quebrado em lasca, galho que faz cotovelo e se divide; onde a casca caiu a madeira é clara */
  const secoG=(sd,h,garfo)=>{const r=rnd(sd),L=[];
    const cano=(P,R,na,cor,topo)=>{const p=[],n=[],u=[],c=[],ix=[],N=P.length;let y0=0;for(let j=0;j<N;j++){const d=P[Math.min(N-1,j+1)].clone().sub(P[Math.max(0,j-1)]).normalize(),X=(Math.abs(d.y)>.9?V(1,0,0):V(0,1,0)).cross(d).normalize(),Z=d.clone().cross(X);if(j)y0+=P[j].distanceTo(P[j-1]);
        for(let k=0;k<=na;k++){const a=k/na*6.28318,q=k%na,e=topo&&j===N-1?(((q*7+sd)%5)/5-.3)*topo:0,f=R[j]*(1+(topo?.16*Math.sin(a*3+sd+j*.35):0)),x=Math.cos(a),z=Math.sin(a),o=X.clone().multiplyScalar(x).addScaledVector(Z,z);p.push(P[j].x+o.x*f+d.x*e,P[j].y+o.y*f+d.y*e,P[j].z+o.z*f+d.z*e);n.push(o.x,o.y,o.z);u.push(k/na*Math.max(1,Math.round(R[0]*9)),y0*.42);const nu=ss(.55,.68,noise(k%na*.9+sd,j*.55+sd*.3)),t=cor*mix(.80,1.75,nu);c.push(t,t*mix(1,.96,nu),t*mix(1,.88,nu));}}
      for(let j=0;j<N-1;j++)for(let k=0;k<na;k++){const a=j*(na+1)+k;ix.push(a,a+na+1,a+1,a+1,a+na+1,a+na+2);}const g=new THREE.BufferGeometry();for(const[k,q,m]of[['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])g.setAttribute(k,new THREE.Float32BufferAttribute(q,m));g.setIndex(ix);L.push(g);};
    const R0=h*.036+.07,T=[],Rt=[],nh=9,t0=[(r()-.5)*.9,(r()-.5)*.9],eixo=t=>V(Math.sin(t*3.1)*t0[0]*t+Math.sin(t*9+sd)*.07,-.5+t*(h+.5),Math.sin(t*2.4+1)*t0[1]*t+Math.cos(t*8+sd)*.07);
    for(let j=0;j<=nh;j++){const t=j/nh;T.push(eixo(t));Rt.push(R0*(1-t*.62)*(1+1.5*Math.exp(-(t*h)*2.6)));}cano(T,Rt,9,.9,h*.16);
    /* raiz à mostra */for(let k=0;k<5;k++){const a=k/5*6.283+r()*.7,l=.5+r()*.6,q=(e,y)=>V(Math.cos(a+e*.25)*l*e,y,Math.sin(a+e*.25)*l*e);cano([q(.10,.42),q(.45,.16),q(.85,.03),q(1.25,-.16)],[R0*.62,R0*.50,R0*.34,R0*.12],5,.72);}
    /* galho: sobe, quebra o rumo, divide */const galho=(b,a,inc,l,R,f)=>{const P=[b.clone()],W=[R];let d=V(Math.cos(a)*Math.cos(inc),Math.sin(inc),Math.sin(a)*Math.cos(inc));const n=4;for(let k=1;k<=n;k++){d.add(V((r()-.5)*.75,(r()-.35)*.6,(r()-.5)*.75)).normalize();P.push(P[k-1].clone().addScaledVector(d,l/n*(.8+r()*.4)));W.push(R*(1-k/n*.86));if(f&&k>1&&r()<.75)galho(P[k],a+(r()<.5?-1:1)*(.6+r()*.7),inc+(r()-.3)*.8,l*(.34+r()*.25),W[k]*.75,0);}cano(P,W,f?5:3,.8);};
    const m=garfo?7:9;for(let k=0;k<m;k++){const t=.30+.62*k/m+r()*.04;galho(eixo(t),k*2.4+r(),.15+r()*.75,h*(.30-.18*t)*(.6+r()*.8),R0*(1-t*.62)*.46,1);}
    if(garfo)galho(eixo(.62),r()*6.28,1.05,h*.52,R0*.52,1);
    return juntaG(L);};
  const SECO=[secoG(13,6.5,0),secoG(29,5.2,1)],cascaGelo=comNeve(cascaM,'.55,.9'),pedraGelo=k=>comNeve(MD[k].m,'.42,.72');
  /* ================= CARVALHO =================
     Tronco grosso e torto que se divide três vezes. Com folha, é o velho do campo; sem folha, é o morto. */
  const carvalho=(sd,h,vivo)=>{const r=rnd(sd),T={p:[],n:[],u:[],c:[],i:[]},F={p:[],n:[],u:[],c:[],i:[]},Y=V(0,1,0),pontas=[];
    const tubo=(pts,ra,na)=>{const b=T.p.length/3;let L=0;pts.forEach((p,j)=>{const d=(pts[j+1]||p).clone().sub(pts[j-1]||p).normalize(),s=(Math.abs(d.y)>.9?V(1,0,0):Y.clone()).cross(d).normalize(),t=d.clone().cross(s);if(j)L+=p.distanceTo(pts[j-1]);
        for(let i=0;i<=na;i++){const a=i/na*6.28318,n=s.clone().multiplyScalar(Math.cos(a)).addScaledVector(t,Math.sin(a)),R=ra[j]*(1+(j<2&&na>7?.20*Math.sin(a*3+sd):0));T.p.push(p.x+n.x*R,p.y+n.y*R,p.z+n.z*R);T.n.push(n.x,n.y,n.z);T.u.push(i/na*(na>7?3:1),L*.42);const q=mix(.55,.92,ss(0,2,p.y))*(.92+.16*r());T.c.push(q,q,q);}});
      for(let j=0;j<pts.length-1;j++)for(let i=0;i<na;i++){const a=b+j*(na+1)+i;T.i.push(a,a+1,a+na+1,a+1,a+na+2,a+na+1);}};
    const galho=(p,d,l,R,nv)=>{const n=nv===0?5:4,pts=[p.clone()],ra=[R*(nv?1:1.5)],q=p.clone(),e=d.clone();for(let j=1;j<=n;j++){e.x+=(r()-.5)*(nv?.62:.30);e.z+=(r()-.5)*(nv?.62:.30);e.y+=nv?(r()-.42)*.42:0;e.normalize();q.addScaledVector(e,l/n);pts.push(q.clone());ra.push(R*(1-.62*j/n)*(j===1&&!nv?1.08:1));}
      tubo(pts,ra,nv===0?10:nv===1?6:4);if(nv>=3){pontas.push([q.clone(),e.clone(),l]);return;}
      const k=nv===0?5:nv===1?4:3,g0=r()*6.28;for(let i=0;i<k;i++){const j=nv===0?(i<1?3:i<3?4:5):Math.min(n,1+Math.ceil((i+1)/k*(n-1))),a=g0+i*2.4+r()*.7,ab=nv===0?.95+r()*.35:.55+r()*.5,lado=V(Math.cos(a),0,Math.sin(a)),o=e.clone().multiplyScalar(Math.cos(ab)).addScaledVector(lado,Math.sin(ab)).normalize();if(nv<2)o.y=Math.max(o.y,.12);galho(pts[j],o.normalize(),l*(nv===0?.88+r()*.3:.62+r()*.2),ra[j]*(nv===0?.72:.70),nv+1);}
      if(nv)pontas.push([q.clone(),e.clone(),l]);};
    galho(V(0,-.5,0),V((r()-.5)*.25,1,(r()-.5)*.25).normalize(),h*.42,h*.046,0);
    if(vivo)for(const[p,d,l]of pontas)for(let k=0;k<3;k++){const w=1.9+r()*1.1,a=r()*6.28,s=V(Math.cos(a),(r()-.5)*.7,Math.sin(a)).normalize(),u=V((r()-.5)*.9,.75+r()*.4,(r()-.5)*.9).normalize(),c=p.clone().add(V((r()-.5)*1.1,(r()-.35)*.8,(r()-.5)*1.1)),q=RB[r()*4|0],o=F.p.length/3;
      for(const[e,f]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const v=c.clone().addScaledVector(s,e*w*.5).addScaledVector(u,f*w*.5),L=hyp(v.x,v.y-h*.55,v.z)||1;F.p.push(v.x,v.y,v.z);F.n.push(v.x/L*.8,.35+.5*(v.y-h*.55)/L,v.z/L*.8);F.u.push(e<0?q[0]:q[1],f<0?q[2]:q[3]);const m=mix(.42,1.0,clamp((v.y-h*.3)/(h*.6),0,1))*(.8+r()*.35);F.c.push(m*.92,m*.86,m*.62);}F.i.push(o,o+1,o+2,o+1,o+3,o+2);}
    const faz=o=>{const g=new THREE.BufferGeometry();for(const[k,q,n]of[['p','position',3],['n','normal',3],['u','uv',2],['c','color',3]])g.setAttribute(q,new THREE.Float32BufferAttribute(o[k],n));g.setIndex(o.i);return g;};return{t:faz(T),f:vivo?faz(F):null};};
  const CARV=[carvalho(1207,11,1),carvalho(1311,8.5,1)],CMOR=[carvalho(1409,10,0),carvalho(1523,7.5,0)],cascaQ=cascaM.clone();cascaQ.userData.v8a=true;cascaQ.color.set(0x55504c);/* casca queimada */
  /* pedra em pé, e o lanço de muro seco de dois metros: pedra sobre pedra, sem argamassa */
  const menirG=(sd,h)=>{const g=new THREE.CylinderGeometry(.30,.46,h,7,7),p=g.attributes.position,c=[];g.translate(0,h/2-.5,0);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.80+.42*noise(x*1.7+sd,y*.9+z*1.9);p.setXYZ(i,x*k*1.15+(y/h)*(y/h)*.22*(sd%2?1:-1),y+(y>h*.7?x*.5:0),z*k*.66);const m=mix(.55,1.05,ss(-.2,1.1,y))*(.85+.3*noise(y*2+sd,x*3));c.push(m,m*.99,m*.94);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;};
  const MENIR=[menirG(3,3.4),menirG(8,2.5)];
  const muroG=(()=>[41,77].map((sd,v)=>{const L=[],r=rnd(sd),b=new THREE.IcosahedronGeometry(.5,1);for(let f=0;f<(v?3:4);f++){let x=-1.05;while(x<1.0){const w=.26+r()*.30,hh=.20+r()*.06;if(f>1&&r()<(v?.45:.12)){x+=w;continue;}const g=b.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Yy=p.getY(i),Z=p.getZ(i);p.setXYZ(i,clamp(X*1.35,-.5,.5)*w*1.08,clamp(Yy*1.3,-.42,.42)*hh*1.3,clamp(Z*1.35,-.46,.46)*(.62-f*.07));}g.rotateY((r()-.5)*.35);g.rotateZ((r()-.5)*.16);g.translate(x+w/2,-.06+f*.21,(r()-.5)*.08);const n=g.index?g.toNonIndexed():g;n.computeVertexNormals();const t=(.62+r()*.5)*(f?1:.75),c=[];for(let i=0;i<n.attributes.position.count;i++)c.push(t,t*.985,t*.93);n.setAttribute('color',new THREE.Float32BufferAttribute(c,3));n.setIndex([...Array(n.attributes.position.count).keys()]);L.push(n);x+=w;}}return juntaG(L);}))();
  /* ================= RETRATO DE LONGE ================= */
  const RH=512,RW=256,NV=ESPEC.length,rt=new THREE.WebGLRenderTarget(RW*NV,RH,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
  const retrato=()=>{const ce=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,0,.1,60),mF=new THREE.MeshBasicMaterial({...ramoT,alphaTest:.4,side:THREE.DoubleSide,vertexColors:true,color:0x9fb08a,toneMapped:false}),mT=new THREE.MeshBasicMaterial({map:cascaM.map,vertexColors:true,color:0xb9ada0,toneMapped:false}),mFb=new THREE.MeshBasicMaterial({...folhaB,alphaTest:.4,side:THREE.DoubleSide,vertexColors:true,color:0xa9ab95,toneMapped:false}),mTb=new THREE.MeshBasicMaterial({map:cascaB.map,vertexColors:true,toneMapped:false});
    const o=renderer.getRenderTarget(),cc=renderer.getClearColor(new THREE.Color()).clone(),ca=renderer.getClearAlpha(),ac=renderer.autoClear;renderer.setRenderTarget(rt);renderer.setClearColor(0x1c2415,0);renderer.autoClear=false;rt.scissorTest=false;rt.viewport.set(0,0,RW*NV,RH);renderer.clear();
    ESPEC.forEach((e,i)=>{ce.clear();ce.add(new THREE.Mesh(e.a.t,e.tm===cascaB?mTb:mT),new THREE.Mesh(e.a.f,e.fm===ramoB?mFb:mF));cam.left=-e.h*.29;cam.right=e.h*.29;cam.top=e.h*1.16;/* folga: sem ela a copa larga saía cortada em caixa */cam.bottom=0;cam.position.set(0,0,30);cam.updateProjectionMatrix();rt.viewport.set(i*RW,0,RW,RH);renderer.setRenderTarget(rt);renderer.render(ce,cam);});
    renderer.setRenderTarget(o);renderer.setClearColor(cc,ca);renderer.autoClear=ac;};
  const CAP=26000,lg=new THREE.InstancedBufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));lg.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));lg.setIndex([0,1,2,0,2,3]);
  const ia=new THREE.InstancedBufferAttribute(new Float32Array(CAP*4),4),ib=new THREE.InstancedBufferAttribute(new Float32Array(CAP*2),2);ia.setUsage(THREE.DynamicDrawUsage);ib.setUsage(THREE.DynamicDrawUsage);lg.setAttribute('aP',ia);lg.setAttribute('aV',ib);lg.instanceCount=0;
  const lm=V8.bordaEm(new THREE.MeshLambertMaterial({fog:true,side:THREE.DoubleSide}));lm.userData.v8a=true;
  lm.onBeforeCompile=sh=>{sh.uniforms.uHor=V8.aerial.hor;sh.uniforms.uAk=V8.aerial.k;sh.uniforms.rt={value:rt.texture};
    sh.vertexShader='attribute vec4 aP;attribute vec2 aV;varying vec2 vR;varying float vD,vT;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','vec2 dd=cameraPosition.xz-aP.xz;dd/=max(.001,length(dd));vec3 objectNormal=normalize(vec3(dd.x*.45+dd.y*position.x*1.2,.72,dd.y*.45-dd.x*position.x*1.2));')
      .replace('#include <begin_vertex>','vec3 transformed=aP.xyz+vec3(dd.y,0.,-dd.x)*position.x*aP.w*.5+vec3(0.,position.y*aP.w,0.);vR=vec2((position.x+.5+aV.x)/'+NV+'.,position.y);vT=aV.y;').replace('#include <project_vertex>','#include <project_vertex>\nvD=length(mvPosition.xyz);');
    sh.fragmentShader='uniform vec3 uHor;uniform float uAk;uniform sampler2D rt;varying vec2 vR;varying float vD,vT;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec4 q=texture2D(rt,vR);'+V8.recorteLonge('mix(.30,.13,smoothstep(150.,700.,vD))')+'diffuseColor.rgb*=q.rgb/max(q.a,.3)*vT;')
      .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <opaque_fragment>','#include <opaque_fragment>\nfloat af=1.-exp(-max(vD-150.,0.)*uAk*.35);gl_FragColor.rgb=mix(gl_FragColor.rgb,uHor,af);')
      /* sobre a malha de perto, a mesma névoa do chão; dali em diante, a do relevo de longe. Sem isso a árvore ficava preta em cima de um chão enevoado */
      .replace('#include <fog_fragment>','vec3 puro=gl_FragColor.rgb;\n#include <fog_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,puro,smoothstep(230.,340.,vD));');};lm.customProgramCacheKey=()=>'ilha-retrato3';
  const longe=new THREE.Mesh(lg,lm);longe.frustumCulled=false;longe.userData.keep=true;longe.userData.tag='mataLonge';raiz.add(longe);
  /* ================= ONDE NASCE CADA COISA ================= */
  const T=64,QU=new Map(),SOLT=A.livres=[];/* clareiras das ruínas: {x,z,r} */
  const semRuina=(x,z,f=0)=>{if(V8.alagado&&V8.alagado.trilha(x,z)[0]<3.4+f*.4)return false;/* os caminhos do charco e da mata afogada */for(const q of SOLT)if(hyp(q.x-x,q.z-z)<q.r+f)return false;return true;};
  const ESP={};/* espécie: malhas, alcance em quadros, máximo */
  const cria=(id,al,max,...pares)=>{ESP[id]={al,max,n:0,M:pares.map(([g,m,s])=>{const o=new THREE.InstancedMesh(g,m,max);o.count=0;o.frustumCulled=false;o.castShadow=!!s;o.receiveShadow=true;o.userData.keep=true;o.userData.tag=id.startsWith('ab')?'folhas':'rocha';o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);raiz.add(o);return o;})};};
  /* pedra, tronco e toco além de 64 m: a mesma forma com um décimo dos triângulos, e sem sombra, que ali não chega. Os vértices de cada cubinho vão para o mesmo ponto; a foto continua separada por região, para não borrar */
  const magra=(g,n)=>{g.computeBoundingBox();const b=g.boundingBox,c=Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)/n,p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,C=new Map(),W=new Map(),rp=new Uint32Array(p.count),cl=[],P=[],N=[],U=[],I=[];
    for(let i=0;i<p.count;i++){const k=Math.floor((p.getX(i)-b.min.x)/c)+64*Math.floor((p.getY(i)-b.min.y)/c)+4096*Math.floor((p.getZ(i)-b.min.z)/c);let m=C.get(k);if(!m)C.set(k,m=[0,0,0,0,0,0,0,k]);m[0]+=p.getX(i);m[1]+=p.getY(i);m[2]+=p.getZ(i);m[3]+=q.getX(i);m[4]+=q.getY(i);m[5]+=q.getZ(i);m[6]++;cl[i]=m;
      const w=k+262144*(Math.floor(u.getX(i)*6)+32+64*(Math.floor(u.getY(i)*6)+32));let v=W.get(w);if(v===undefined){W.set(w,v=U.length/2);U.push(u.getX(i),u.getY(i));P.push(m);}rp[i]=v;}
    const ix=g.index;for(let i=0;i<ix.count;i+=3){const a=ix.getX(i),e=ix.getX(i+1),f=ix.getX(i+2);if(cl[a]!==cl[e]&&cl[e]!==cl[f]&&cl[a]!==cl[f])I.push(rp[a],rp[e],rp[f]);}
    const X=[];for(const m of P){X.push(m[0]/m[6],m[1]/m[6],m[2]/m[6]);const l=Math.hypot(m[3],m[4],m[5])||1;N.push(m[3]/l,m[4]/l,m[5]/l);}
    const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(X,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));o.setIndex(I);return o;};
  A.cria=cria;A.dunaM=dunaM;A.carv={CARV,ramoB,cascaM};A.semRuina=semRuina;
  A.magras={};const comLonge=id=>{const e=ESP[id],g=e.M[0].geometry,o=e.M[0].material,l=magra(g,/drone|face/.test(id)?18:9);if(l.index.count>g.index.count*.6)return;cria('L:'+id,[2,e.al[1]],e.max+110,[l,o,0]);e.L=ESP['L:'+id];A.magras[id]=[g.index.count/3,l.index.count/3];};
  A.casca=cascaM;ESPEC.forEach((e,i)=>{cria('ab'+i,[0,1],420,[e.a.t,e.tm,1],[e.a.f,e.fm,1]);cria('am'+i,[2,2],700,[e.b.t,e.tm,0],[e.b.f,e.fm,0]);});
  if(MORV){const o=ramoM.clone();o.userData.v8a=true;o.onBeforeCompile=ramoM.onBeforeCompile;o.customProgramCacheKey=ramoM.customProgramCacheKey;o.color.setRGB(1.02,.44,.28);const s=o.clone();s.userData.v8a=true;s.onBeforeCompile=o.onBeforeCompile;s.customProgramCacheKey=o.customProgramCacheKey;s.color.setRGB(1.02,.70,.60);/* almofada fechada e redonda, e não ramo de abeto deitado */const alm=(sd,L,H)=>{const g=abeto(sd,1.25,6,8,2,{pe:.04,copa:(u,h)=>h*.62*Math.pow(Math.max(.02,Math.cos(u*1.35)),.5)+.16,inc:u=>mix(.02,.62,u),solto:.95,cai:.34,dentro:.42}).f,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*L,p.getY(i)*H,p.getZ(i)*L);return g;};
    cria('moitaR',[0,2],700,[alm(71,1.45,.46),o,0]);cria('moitaS',[0,2],500,[alm(83,1.20,.58),s,0]);}
  cria('moita',[0,2],900,[moita,ramoM,0]);cria('fern_02_a',[0,1],260,[MD.fern_02_a.g,MD.fern_02_a.m,0]);cria('fern_02_d',[0,1],260,[MD.fern_02_d.g,MD.fern_02_d.m,0]);
  /* em volta de Anathelion a pedra solta tem o ferro do morro */
  for(const k in MD)if(/rock|boulder/.test(k))V8.graoPerto(MD[k].m);
  if(MORV){const fe=new Set([V8.rockM]);for(const k in MD)if(/rock|boulder/.test(k))fe.add(MD[k].m);for(const m of fe){const o=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=function(sh,r){o.call(this,sh,r);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFe=vec3(0.);\n#ifdef USE_INSTANCING\n{vec2 q=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;vFe=vec3(1.-smoothstep(800.,1180.,length(q-vec2(5930.,-230.))),fract(sin(dot(floor(q),vec2(12.99,78.23)))*4375.5),0.);}\n#endif\n');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vFe;').replace('#include <roughnessmap_fragment>','{float l=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,l*mix(vec3(1.30,.98,.82),vec3(1.95,.95,.66),vFe.y),vFe.x*.9);}\n#include <roughnessmap_fragment>');};m.customProgramCacheKey=()=>k+'-ferro';m.needsUpdate=true;}}
  for(const k in MD)if(!k.startsWith('fern')){const gr=k==='drone_rock_01'||k==='rock_face_01';const pl=/rooibos|iceplant|dry_br/.test(k);cria(k,[0,gr?5:pl?1:2],gr?150:/rooib/.test(k)?(MORV?150:56):pl?170:140,[MD[k].g,MD[k].m,pl?0:1]);}
  cria('duna0',[0,1],1300,[dunaG(5,30,.95),dunaM,0]);cria('duna1',[0,1],1300,[dunaG(9,24,.70),dunaM,0]);cria('duna2',[2,3],1800,[dunaG(11,11,.95),dunaM,0]);
  TORTO.forEach((e,i)=>cria('torto'+i,[0,2],260,[e.t,cascaGelo,1],[e.f,ramoNeve,1]));SECO.forEach((g,i)=>cria('seco'+i,[0,3],90,[g,cascaGelo,1]));
  for(const k of['boulder_01','boulder_02','rock_moss_set_01_rock02','rock_moss_set_01_rock05'])cria('n:'+k,[0,3],110,[MD[k].g,pedraGelo(k),1]);
  for(const id in ESP)if(/^(n:)?(boulder|rock|drone|dead_tree|tree_stump)/.test(id)&&ESP[id].al[1]>1)comLonge(id);
  {const m=comNeve(MD.dry_branches_medium_01_a.m,'.25,.6');cria('n:galho',[0,1],420,[MD.dry_branches_medium_01_a.g,m,0]);}
  CARV.forEach((e,i)=>cria('carv'+i,[0,5],46,[e.t,cascaM,1],[e.f,ramoB,1]));CMOR.forEach((e,i)=>{cria('cmor'+i,[0,5],46,[e.t,cascaM,1]);cria('cque'+i,[0,5],30,[e.t,cascaQ,1]);});
  SECO.forEach((g,i)=>cria('queim'+i,[0,4],150,[g,cascaQ,1]));MENIR.forEach((g,i)=>cria('menir'+i,[0,5],90,[g,V8.rochaM,1]));muroG.forEach((g,i)=>cria('muro'+i,[0,4],240,[g,V8.rockM,1]));
  /* ================= RECANTOS =================
     Um lugar com assunto em cada quadra de 128 m. O baralho é do bioma, e a conta da quadra garante que dois vizinhos não tiram a mesma carta. */
  const EST=[V8.sul,V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste],ruaVelha=(x,z)=>{let m=1e9;for(const R of EST){if(!R||!R.em)continue;if(R.box){const b=R.box;if(x<b[0]+100||z<b[1]+100||x>b[2]-100||z>b[3]-100)continue;}else if(x*x+z*z>1.3e7)continue;m=Math.min(m,R.em(x,z)[0]);}return m;};
  const BARALHO={verde:['carvalho','pedras','betulas','muro','tombo','morto','espinho'],gelo:['tortos','dentes','secos','morto','dentes2'],cinza:['queimada','lajes','carvao','muro','queimada2'],areia:['lajes','espinho2','secos','dentes3'],seco:['menires','morto','fila','muro','dentes3'],brejo:['afogadas','betulas','morto','tombo','samambaia']};
  const recanto=(a,b)=>{const sa=Math.floor(a/2),sb=Math.floor(b/2),r=rnd((sa+300)*733+(sb+300)*2221+5),qual=r()*4|0;if((a-sa*2)+(b-sb*2)*2!==qual||r()>.90)return null;const x0=a*T,z0=b*T;let m=1e9,R=null;
    for(let t=0;t<9;t++){const x=x0+20+r()*24,z=z0+20+r()*24,h=groundH(x,z);if(hyp(x,z)<1150||I.costa(x,z)<I.larg(I.sulK(x,z))+26||h>430)continue;let c=0,p=0;for(const[i,j]of[[14,0],[-14,0],[0,14],[0,-14]]){const y=groundH(x+i,z+j);p+=Math.abs(y-h);c+=(y-h)*.35;if(!I.livre(x+i,z+j)||terrainAt('vila',x+i,z+j).water)c+=99;}
      if(!I.livre(x,z)||I.trilha(x,z)[0]<19||ruaVelha(x,z)<24||!semRuina(x,z,19)||V8.europa&&V8.europa.em(x,z)||I.cidade&&I.cidade(x,z)||V8.destino('vila',x,z)[0]!=='A província')c+=99;c+=p*.5;if(c<m){m=c;R={x,z,h,p};}}
    if(!R||m>40||A.propria&&A.propria(R.x,R.z))return null;const w=V8.relevo.peso,W=n=>w(n,R.x,R.z);const bi=W('gelo')>.45?'gelo':W('cinza')>.35?'cinza':W('areia')>.35?'areia':W('seco')>.5?'seco':W('brejo')>.4?'brejo':'verde',D=BARALHO[bi];R.bi=bi;R.t=D[(((sa+sb*2+(noise(sa*.31,sb*.29)*3|0))%D.length)+D.length)%D.length];R.g=r()*6.283;R.s=.85+r()*.4;R.r=r;return R;};
  A.recanto=recanto;A.CMOR=CMOR;
  /* monta o recanto com as peças que a mata já tem; (u,v) são metros a partir do centro, no rumo do lugar */
  const monta=(q,poe,R)=>{const{r,t,s}=R,co=Math.cos(R.g),si=Math.sin(R.g),nv=R.bi==='gelo',em=(u,v)=>[R.x+u*co+v*si,R.z-u*si+v*co],ok=(x,z)=>I.livre(x,z)&&I.trilha(x,z)[0]>7;
    const p=(id,u,v,e,o={})=>{const[x,z]=em(u,v);if(!ok(x,z))return null;poe(id,x,groundH(x,z)-(o.af||0)*e,z,e,e*(o.sy||1),(o.ry??r()*6.28)+(o.eixo?R.g:0),o.rx||0,o.rz||0,o.raio?o.raio*e:0);return[x,z];};
    const roda=(n,a,b,f)=>{const g=r()*6.28;for(let i=0;i<n;i++){const k=g+i/n*6.28+(r()-.5)*.9,d=a+(b-a)*Math.sqrt(r());f(Math.cos(k)*d,Math.sin(k)*d,i);}};
    const arv=(u,v,e,qual)=>{const[x,z]=em(u,v);if(!ok(x,z))return;const y=groundH(x,z)-.15,f=r();q.arv.push([x,y,z,e,qual,f]);q.ob.push({x,z,r:.34*e});poe('ab'+qual,x,y,z,e,e*(.92+f*.2),f*40);poe('am'+qual,x,y,z,e,e*(.92+f*.2),f*40);};
    const pedra=(u,v,e,o={})=>p(nv?(r()<.5?'n:boulder_01':'n:boulder_02'):(r()<.5?'boulder_01':'boulder_02'),u,v,e,{af:.30,raio:e>.6?.85:0,...o}),musgo=(u,v,e)=>p('rock_moss_set_01_rock0'+(1+(r()*6|0)),u,v,e,{af:.30,raio:e>.6?1:0});
    const feto=(n,a,b,e=1)=>roda(n,a,b,(u,v)=>p(r()<.5?'fern_02_a':'fern_02_d',u,v,e*(1+r()*1.1),{af:.03})),moi=(n,a,b,e=1)=>roda(n,a,b,(u,v)=>p('moita',u,v,e*(.6+r()*.7),{af:.12}));
    /* crista de pedra: a maior no meio, as outras caindo para as pontas, todas tombadas para o mesmo lado */
    const crista=(n,L,e0,tomba)=>{for(let i=0;i<n;i++){const k=(i/(n-1)-.5)*2,e=e0*(1-.62*Math.abs(k))*(.8+r()*.4);pedra(k*L+(r()-.5)*1.5,(r()-.5)*2.6,e,{sy:1.1+r()*.5,ry:R.g+(r()-.5)*.7,rz:tomba+(r()-.5)*.16});}};
    switch(t){
      case'carvalho':p('carv'+(r()<.6?0:1),0,0,s,{raio:.62});roda(5,2.4,6,(u,v,i)=>musgo(u,v,.45+(i<2?.5:0)*r()+.1));feto(9,2.5,9);p('dead_tree_trunk_02',5.5,-2.5,1+r()*.4,{af:.15,raio:.6});roda(3,9,16,(u,v)=>arv(u,v,.55+r()*.35,4));break;
      case'pedras':crista(8,12,2.3*s,.30);roda(6,5,14,(u,v)=>musgo(u,v,.4+r()*.5));moi(6,4,13);if(r()<.6)arv(3,5,.8,3);break;
      case'betulas':{const n=8+(r()*4|0);roda(n,1.5,14,(u,v,i)=>arv(u,v,.62+r()*.55,i%4===3?5:4));feto(8,2,13);p('dead_tree_trunk_02',3,4,1.1,{af:.15,raio:.6});p('tree_stump_01',-4,2,.8,{af:.24,raio:.5});break;}
      case'muro':{let u=-19,v=(r()-.5)*4,g=(r()-.5)*.3;const vao=2+(r()*6|0);for(let i=0;i<19;i++){g+=(r()-.5)*.20-v*.012;const u1=u+Math.cos(g)*2,v1=v+Math.sin(g)*2;if(i!==vao&&r()>.10){const A=em(u,v),B=em(u1,v1);if(ok(...A)&&ok(...B)){const ya=groundH(...A),yb=groundH(...B),cai=i===vao-1||i===vao+1||r()<.22;poe(cai?'muro1':'muro0',(A[0]+B[0])/2,(ya+yb)/2-.02,(A[1]+B[1])/2,1.02,cai?.85:1.05,Math.atan2(-(B[1]-A[1]),B[0]-A[0]),0,Math.atan2(yb-ya,2));for(const f of[.25,.75])q.ob.push({x:A[0]+(B[0]-A[0])*f,z:A[1]+(B[1]-A[1])*f,r:.5});}}else for(let k=0;k<4;k++)musgo(u+r()*2,v+(r()-.5)*2.4,.22+r()*.16);u=u1;v=v1;}
        if(R.bi==='verde'){p('carv1',-7,5.5,.85,{raio:.6});moi(5,3,11);}else if(R.bi==='cinza')p('cque1',-6,5,.9,{raio:.5});else p('cmor1',-7,5,.9,{raio:.5});break;}
      case'tombo':for(const[u,v,e,ry]of[[0,0,1.9,.2],[2.4,2.6,1.5,.75],[-3,2.2,1.3,-.35]])p('dead_tree_trunk_02',u,v,e,{af:.12,raio:.6,ry,eixo:1});roda(5,3,9,(u,v)=>p('tree_stump_01',u,v,.8+r()*.7,{af:.24,raio:.5}));feto(11,2,12,1.1);moi(4,6,13);roda(4,11,18,(u,v)=>arv(u,v,.8+r()*.4,r()<.5?0:1));break;
      case'morto':p((nv?'cmor':'cmor')+(r()<.5?0:1),0,0,s*1.05,{raio:.55});roda(5,3,10,(u,v)=>pedra(u,v,.4+r()*.8));if(!nv&&R.bi!=='seco')feto(5,2,8);p('dry_branches_medium_01_a',2.4,1.5,1.7,{});p('dry_branches_medium_01_b',-2,2.6,1.6,{});break;
      case'espinho':{const n=16;for(let i=0;i<n;i++){const k=i/n*4.2-2.1,d=9+Math.sin(i*1.7)*1.8;p('moita',Math.cos(k)*d-3,Math.sin(k)*d,.95+r()*.75,{af:.12});}roda(3,1,6,(u,v)=>musgo(u,v,.5+r()*.5));p('cmor1',1.5,0,.7,{raio:.5});break;}
      case'tortos':roda(11,2,15,(u,v,i)=>{const e=.9+r()*.8;p('torto'+(i%3?0:1),u,v,e,{af:.12,ry:.5+(r()-.5)*.6,raio:.25});});pedra(0,0,2.0*s);pedra(2.5,1,1.1);roda(5,4,14,(u,v)=>p('n:galho',u,v,.8+r()*.7,{rx:-1.1}));break;
      case'dentes':crista(9,14,3.0*s,-.36);roda(4,6,15,(u,v)=>p('seco'+(r()<.5?0:1),u,v,.8+r()*.4,{af:.15,raio:.22}));break;
      case'dentes2':crista(6,8,3.6*s,.42);p('n:rock_moss_set_01_rock02',5,6,1.5,{af:.3,raio:1});roda(6,7,16,(u,v)=>p('torto1',u,v,1+r()*.6,{af:.12,ry:.5,raio:.25}));break;
      case'dentes3':crista(7,11,2.4*s,-.30);roda(7,4,14,(u,v)=>p('wild_rooibos_bush_'+(r()<.5?'c':'d'),u,v,1.2+r()*.9,{af:.04}));break;
      case'secos':roda(10,2,15,(u,v,i)=>p('seco'+(i%3?0:1),u,v,.8+r()*.65,{af:.15,rz:(r()-.5)*.24,raio:.22}));p('dead_tree_trunk_02',2,-3,1.3,{af:.2,raio:.6});roda(3,3,9,(u,v)=>pedra(u,v,.6+r()*.8));break;
      case'queimada':case'queimada2':{const n=t==='queimada'?19:13;roda(n,1.5,18,(u,v,i)=>p('queim'+(i%3?0:1),u,v,.75+r()*1.05,{af:.2,rz:(r()-.5)*.36,raio:.22}));roda(6,3,14,(u,v)=>p('tree_stump_01',u,v,.8+r()*.7,{af:.22,raio:.5}));p('dead_tree_trunk_02',0,2,1.5,{af:.2,raio:.6});p('dead_tree_trunk_02',-6,-4,1.2,{af:.2,raio:.6});if(t==='queimada2')p('cque0',0,-3,s,{raio:.55});break;}
      case'carvao':p('cque'+(r()<.5?0:1),0,0,s*1.15,{raio:.55});roda(7,4,13,(u,v)=>p('queim1',u,v,.7+r()*.5,{af:.2,rz:(r()-.5)*.4,raio:.2}));roda(4,3,10,(u,v)=>pedra(u,v,.5+r()*.9));break;
      case'lajes':for(let i=0;i<9;i++){const k=(i-4)*2.7,e=(1.5+r()*1.4)*(1-Math.abs(i-4)*.13);pedra(k,(r()-.5)*5,e,{sy:1.9+r()*.9,ry:R.g+(r()-.5)*.5,rz:.24+(r()-.5)*.2});}roda(5,6,15,(u,v)=>pedra(u,v,.3+r()*.4));break;
      case'espinho2':roda(12,1.5,14,(u,v)=>p('wild_rooibos_bush_'+(r()<.5?'c':'d'),u,v,1.3+r()*1.1,{af:.04}));pedra(0,0,1.7*s);pedra(2.2,.8,1.0);p('cmor1',-4,2,.75,{raio:.5});break;
      case'menires':{const n=7+(r()*4|0),d=6.5+r()*2.5,cai=r()*n|0;for(let i=0;i<n;i++){const k=i/n*6.283,tb=i===cai;p('menir'+(i%3?0:1),Math.cos(k)*d,Math.sin(k)*d,.85+r()*.4,{ry:-k+1.57,eixo:1,rz:tb?1.42:(r()-.5)*.16,rx:(r()-.5)*.12,raio:tb?.8:.5});}pedra(0,0,.9,{sy:.6});moi(3,10,15);break;}
      case'fila':for(let i=0;i<8;i++)p('menir'+(i%2),(i-3.5)*4.6,Math.sin(i*.8)*.9,.7+i*.09+r()*.1,{ry:.1+(r()-.5)*.3,eixo:1,rz:(r()-.5)*.22,raio:.5});roda(4,5,14,(u,v)=>pedra(u,v,.3+r()*.4));break;
      case'afogadas':p('cmor0',0,0,s,{af:.5,raio:.55});p('cmor1',7,5,s*.9,{af:.7,raio:.5,rz:.16});roda(9,3,16,(u,v,i)=>p('seco'+(i%2),u,v,.8+r()*.6,{af:.5,rz:(r()-.5)*.5,raio:.2}));roda(26,3,17,(u,v)=>p('duna2',u,v,1.5+r()*.9,{af:.03}));feto(6,2,10);break;
      case'samambaia':feto(20,1,15,1.35);roda(4,2,10,(u,v)=>p('tree_stump_01',u,v,.9+r()*.8,{af:.3,raio:.5}));p('dead_tree_trunk_02',0,1,1.6,{af:.25,raio:.6});roda(4,8,16,(u,v)=>arv(u,v,.7+r()*.4,4));break;}
    q.rec=[Math.round(R.x),Math.round(R.z),R.bi,t];};
  const Q=new THREE.Quaternion(),E_=new THREE.Euler(),M_=new THREE.Matrix4(),P_=V(0,0,0),S_=V(1,1,1);
  function gera(a,b){const r=rnd((a+400)*977+(b+400)*331+17),x0=a*T,z0=b*T,q={a,b,k:{},arv:[],ob:[]};
    if(I.costa(x0+T/2,z0+T/2)<-60)return q;const RC=recanto(a,b),velha=I.tn(x0+T/2,z0+T/2)<.02&&I.costa(x0+T/2,z0+T/2)>420&&I.cordK(x0+T/2,z0+T/2)<=0;if(velha&&!RC)return q;
    const poe=(id,x,y,z,sx,sy,ry,rx=0,rz=0,raio=0)=>{if(V8.derradeira&&V8.derradeira.noAdro(x,z))return;/* o adro murado de Derradeira é limpo: o sorteio segue, a peça não entra */
      /* pedra grande na encosta: apoiada pelo centro, a borda de baixo ficava no ar. Mede o chão em volta, afunda o que falta; em paredão que não segura pedra ela não fica */
      if(sx>.4&&/^(n:)?(boulder|rock_moss)/.test(id)){const c=CORPO[id],cai=V8.assenta(x,z,Math.max(.3,(c?c[0]:.8)*sx*.85));if(cai<0)return;y-=cai;}
      (q.k[id]||(q.k[id]=[])).push(M_.compose(P_.set(x,y,z),Q.setFromEuler(E_.set(rx,ry,rz,'YXZ')),S_.set(sx,sy,sx)).toArray());if(raio){const c=CORPO[id];q.ob.push(c?{x,z,r:c[0]*sx,h:y+c[1]*sy}:{x,z,r:raio});}};
    if(RC){monta(q,poe,RC);if(velha)return q;}
    const inc=(x,z)=>{const y=groundH(x,z);return[y,(groundH(x+1.5,z)-y)/1.5,(groundH(x,z+1.5)-y)/1.5];},N=10,st=T/N,musgo=['rock01','rock02','rock03','rock04','rock05','rock06'].map(e=>'rock_moss_set_01_'+e);
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=x0+(i+r())*st,z=z0+(j+r())*st,c=r(),d=r(),e=r(),f=r(),s=I.costa(x,z);if(s<2||RC&&hyp(x-RC.x,z-RC.z)<15)continue;{const o=I.rio(x,z);if(o[0]<o[2]+4||I.cidade&&I.cidade(x,z))continue;}if(A.propria&&A.propria(x,z))continue;/* a Mata sem Fundo planta a si mesma (89yc) */const w=I.tn(x,z),k=I.sulK(x,z),W=I.larg(k),tr=I.trilha(x,z)[0];
      if(V8.morviel&&V8.morviel.semPedra(x,z))continue;
      if(s<W+30){/* a orla: rochedo escaneado nas pontas de pedra, madeira que o mar trouxe */
        if(k<.4&&s>7&&tr>14&&c<.045&&semRuina(x,z,14)&&noise(x*.012+3,z*.012)>.47){const y=groundH(x,z),es=1.0+d*d*2.3;/* o escaneado só tem frente: duas peças de costas uma para a outra fecham o rochedo */
          const g=f*6.28,u=Math.sin(g)*.6*es,v=Math.cos(g)*.6*es;poe('drone_rock_01',x+u,y-1.75*es,z+v,es,es*(.8+e*.5),g,0,0,2.3*es);poe('drone_rock_01',x-u,y-1.75*es,z-v,es,es*(.72+e*.5),g+3.05,0,0,2.3*es);continue;}
        if(c>.975&&s>W*.4&&s<W*.9&&tr>5){const y=groundH(x,z),o=I.paraTerra(x,z);poe('dead_tree_trunk_02',x,y-.18,z,.8+d*.9,.8+d*.7,Math.atan2(-o[0],-o[1])+(e-.5)*.9,0,(f-.5)*.08,.7);continue;}
        if(c>.90&&c<.935&&tr>6&&semRuina(x,z)){const y=groundH(x,z),es=.5+d*d*1.7;poe(d>.5?'boulder_02':'boulder_01',x,y-.22*es,z,es,es,f*6.28,0,0,es>.7?.8*es:0);continue;}if(s<W+6)continue;}
      if(w<.3||tr<5.5||!semRuina(x,z))continue;
      const bo=I.bosque(x,z),[y,gx,gz]=inc(x,z),sl=hyp(gx,gz),cd=I.cordK(x,z),pz=V8.relevo.peso,ar=pz('areia',x,z),ci=pz('cinza',x,z),br=pz('brejo',x,z);
      /* cada bioma com o que é dele: cinza, tronco queimado e toco; areia, pedra e moita rala; brejo, samambaia, toco e tronco podre, pouca árvore */
      if(ci>.35){if(sl<.6&&c<.030){const es=.7+d*.7;if(e<.45)poe('dead_tree_trunk_02',x,y-.25,z,es,es,f*6.28,0,(d-.5)*.3,.6);else poe('tree_stump_01',x,y-.2,z,es,es*(1+f*.9),f*6.28,0,0,.5);}else if(c>.972){const es=.5+d*d*d*3;poe(e<.6?'boulder_02':'boulder_01',x,y-.25*es,z,es,es*(.8+f*.5),f*6.28,0,0,es>.65?.85*es:0);}continue;}
      if(ar>.35&&sl<.85&&A.areia){A.areia(x,z,c,d,e,f,sl,y,poe,r);continue;}/* o que nasce no deserto mora em 89yd */
      if(ar>.35&&sl<.75){const mo=noise(x*.030+13,z*.030+2)*.65+noise(x*.11,z*.11+6)*.35;
        if(c<.62&&mo>.45){const n=1+(mo>.49)*2+(mo>.55)*2;for(let t=0;t<n;t++){const X=x+(r()-.5)*4.2,Z=z+(r()-.5)*4.2,es=.75+r()*.65,g=r()*6.28,yy=groundH(X,Z)-.05,qual=r()<.55?'duna0':'duna1';poe(qual,X,yy,Z,es,es*(.8+r()*.4),g);if(r()<.42)poe('duna2',X,yy,Z,es*1.5,es,g);}}
        else if(c<.65){const es=1.1+d*1.0;poe(e<.55?'wild_rooibos_bush_c':'wild_rooibos_bush_d',x,y-.04,z,es,es*(.85+f*.3),f*6.28);}
        else if(c<.76&&mo<.45)for(let t=0;t<4;t++){const X=x+(r()-.5)*1.7,Z=z+(r()-.5)*1.7,es=1.6+r()*1.5;poe(r()<.5?'crystalline_iceplant_a_LOD0':'crystalline_iceplant_c_LOD0',X,groundH(X,Z)-.015,Z,es,es,r()*6.28,Math.atan(gz)*.6,-Math.atan(gx)*.6);}
        else if(c<.775)poe('dry_branches_medium_01_a',x,y+.02,z,1.1+d,1.1+d,f*6.28);
        else if(c>.978){const es=.4+d*d*1.9;poe(e<.6?'boulder_02':'boulder_01',x,y-.3*es,z,es,es*(.7+f*.4),f*6.28,0,0,es>.65?.85*es:0);}continue;}
      const ge=pz('gelo',x,z);if(ge>.45&&sl<.95){const mo=noise(x*.016+4,z*.016+8);
        if(c<.075&&mo>.46&&y<330){const v=e<.6?0:1,es=.65+d*.75;poe('torto'+v,x,y-.12,z,es,es*(.85+f*.3),.5+(f-.5)*.7,0,0,.25*es);q.arv.push([x,y-.2,z,es*TORTO[v].h/ESPEC[v].h,v,.55+f*.3]);}
        else if(c<.088&&y<380){const es=.7+d*.6;poe(e<.5?'seco0':'seco1',x,y-.15,z,es,es,f*6.28,0,(d-.5)*.22,.22);}
        else if(c<.20&&mo>.40)for(let t=0;t<3;t++){const X=x+(r()-.5)*1.6,Z=z+(r()-.5)*1.6,es=.55+r()*.6;poe('n:galho',X,groundH(X,Z)-.12,Z,es,es,r()*6.28,-.9-r()*.5);}
        else if(c>.955){const es=.5+d*d*2.6;poe(e<.3?'n:boulder_02':e<.55?'n:boulder_01':e<.8?'n:rock_moss_set_01_rock02':'n:rock_moss_set_01_rock05',x,y-.28*es,z,es,es*(.75+f*.5),f*6.28,0,0,es>.65?.85*es:0);}continue;}
      if(A.seco&&ge<.35&&y<380&&pz('seco',x,z)*(1-ferro(x,z))>.35){A.seco(x,z,c,d,e,f,sl,y,poe,r);continue;}
      if(br>.35&&sl<.5&&c>.08&&c<.34&&noise(x*.03+9,z*.03)>.42){if(c<.30)poe(e<.5?'fern_02_a':'fern_02_d',x,y-.05,z,.9+d*1.2,.9+d*1.1,f*6.28);else if(e<.35)poe('tree_stump_01',x,y-.3,z,.7+d*.6,.7+d,f*6.28,0,0,.5);else if(e<.5)poe('dead_tree_trunk_02',x,y-.3,z,.8+d*.7,.8+d*.6,f*6.28,0,0,.6);continue;}
      if(sl<.8&&!(cd>.2&&y>125)&&c<bo*.62+(sl<.5?.012*(1-ss(.1,.35,ar))*(1-.7*ss(.2,.6,br)):0)){const v=qualArv(x,z,bo,y,e,ar),es=(.62+d*.62)*(bo<.1?.85:1);q.arv.push([x,y-.15,z,es,v,f]);q.ob.push({x,z,r:.38*es});poe('ab'+v,x,y-.15,z,es,es*(.92+f*.2),f*40);poe('am'+v,x,y-.15,z,es,es*(.92+f*.2),f*40);continue;}
      if(bo>.25&&sl<.8){if(c>.93){const es=.45+d*d*1.1;poe(musgo[e*6|0],x,y-.32*es,z,es,es,f*6.28,0,0,es>.6?1.1*es:0);}else if(c>.918)poe('dead_tree_trunk_02',x,y-.12,z,.8+d*.6,.8+d*.6,f*6.28,0,Math.atan(gx*Math.cos(f*6.28)-gz*Math.sin(f*6.28))*.8,.6);else if(c>.90)poe('tree_stump_01',x,y-.24,z,.7+d*.6,.7+d*.8,f*6.28,0,0,.5);
        else if(c>.72)for(let n=0;n<2;n++){const X=x+(r()-.5)*2.6,Z=z+(r()-.5)*2.6,es=1.0+r()*1.1;poe(r()<.5?'fern_02_a':'fern_02_d',X,groundH(X,Z)-.03,Z,es,es*1.15,r()*6.28);}continue;}
      if(sl>.5&&sl<1.6&&c<.035&&!(A.areia&&ar>.2)){const es=1.1+d*d*2;poe('rock_face_01',x,y-1.3*es,z,es,es,Math.atan2(-gx,-gz)+(e-.5)*.7,0,0,2*es);continue;}/* a pedra que rompe da encosta */
      if(c>.965){const es=.5+d*d*d*3.2;poe(e<.5?'boulder_02':e<.75?'boulder_01':musgo[f*6|0],x,y-.25*es,z,es,es*(.8+f*.5),f*6.28,0,0,es>.65?.85*es:0);continue;}
      if(MORV&&ferro(x,z)>.5){/* o campo de Anathelion: almofada ruiva e sálvia cinza em manchas, arbusto seco no meio */const mo=noise(x*.026+15,z*.026+3)*.7+noise(x*.13,z*.13)*.3;if(c<.62&&sl<.75&&mo>.47){const n=1+(mo>.54)+(mo>.6);for(let t=0;t<n;t++){const X=x+(r()-.5)*4,Z=z+(r()-.5)*4;if(d>.80&&!t)poe(e<.5?'wild_rooibos_bush_c':'wild_rooibos_bush_d',X,groundH(X,Z)-.04,Z,1+e*.9,.9+f*.6,f*6.28);else poe(noise(X*.04+40,Z*.04)>.48?'moitaR':'moitaS',X,groundH(X,Z)-.10,Z,.32+r()*.62,.38+r()*.75,r()*6.28);}}continue;}
      if(c<.20&&sl<.6&&!(cd>.2&&y>100)&&y<185&&noise(x*.022+5,z*.022+1)>.56+ar*.12)poe('moita',x,y-.12,z,.5+d*.75,.5+e*.7,f*6.28);}
    /* campo aberto não é tapete: em cada quadra sem recanto, dois ajuntamentos com pedra-mãe, filhas e o que cresce no abrigo dela */
    if(!RC)for(let n=0;n<2;n++){const x=x0+8+r()*(T-16),z=z0+8+r()*(T-16),y=groundH(x,z),sl=hyp(groundH(x+2,z)-y,groundH(x,z+2)-y)/2;if(I.costa(x,z)<60||sl>.55||I.trilha(x,z)[0]<9||I.bosque(x,z)>.5||!semRuina(x,z,12)||I.cidade&&I.cidade(x,z)||!I.livre(x,z)||terrainAt('vila',x,z).water)continue;{const o=I.rio(x,z);if(o[0]<o[2]+8)continue;}
      const pz=V8.relevo.peso,ge=pz('gelo',x,z)>.45,ci=pz('cinza',x,z)>.35,ar=pz('areia',x,z)>.35,g=r()*6.283,mae=.8+r()*r()*1.7,ps=(X,Z,e,sy)=>poe(ge?(r()<.5?'n:boulder_01':'n:boulder_02'):!ci&&!ar&&r()<.5?musgo[r()*6|0]:r()<.5?'boulder_01':'boulder_02',X,groundH(X,Z)-.30*e,Z,e,e*sy,r()*6.28,0,(r()-.5)*.3,e>.6?.85*e:0);
      if(A.seco&&(ar||pz('seco',x,z)*(1-ferro(x,z))>.35))continue;/* no deserto a pedra é a de 89yd */ps(x,z,mae,.8+r()*.7);const m=3+(r()*4|0);for(let i=0;i<m;i++){const a=g+(r()-.5)*2.6,d=mae*(1.1+r()*2.4);ps(x+Math.cos(a)*d,z+Math.sin(a)*d,mae*(.22+r()*.42),.7+r()*.5);}
      const ab=(id,k,e,af)=>{for(let i=0;i<k;i++){const a=g+Math.PI+(r()-.5)*2.2,d=mae*(.9+r()*1.3),X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;poe(id,X,groundH(X,Z)-af,Z,e*(.7+r()*.6),e*(.7+r()*.6),r()*6.28);}};
      if(ge)ab('n:galho',2,.9,.05);else if(ci){if(r()<.6)ab('queim'+(r()<.5?0:1),1,.8,.2);}else if(ar)ab(r()<.5?'wild_rooibos_bush_c':'wild_rooibos_bush_d',2,1.2,.04);else{ab('moita',3,.65,.12);ab(r()<.5?'fern_02_a':'fern_02_d',3,1.3,.03);if(r()<.35)ab('cmor1',1,.55,.1);}}
    return q;}
  /* quem é dono de um lugar planta nele com as espécies daqui: A.plantio.push((x0,z0,T,q,poe,arv)=>...) */
  A.plantio=[];const planta_=(a,b)=>{const q=gera(a,b);if(A.plantio.length){
      const poe=(id,x,z,e,o={})=>{const y=groundH(x,z)-(o.af||0)*e,sy=e*(o.sy||1);(q.k[id]||(q.k[id]=[])).push(M_.compose(P_.set(x,y,z),Q.setFromEuler(E_.set(o.rx||0,o.ry||0,o.rz||0,'YXZ')),S_.set(e,sy,e)).toArray());if(o.raio){const c=CORPO[id];q.ob.push(c?{x,z,r:c[0]*e,h:y+c[1]*sy}:{x,z,r:o.raio*e});}};
      const arv=(x,z,e,v,f)=>{const y=groundH(x,z)-.15;q.arv.push([x,y,z,e,v,f]);q.ob.push({x,z,r:.38*e});for(const n of['ab','am'])poe(n+v,x,z,e,{af:.15/e,sy:.92+f*.2,ry:f*40});};
      for(const f of A.plantio)f(a*T,b*T,T,q,poe,arv);}return q;};
  /* ================= PÕE E TIRA ================= */
  const RL=15;let ca=1e9,cb=1e9,fila=[],sujo=false,tU=0;const ch=(a,b)=>a*4096+b;
  /* sobe à placa só o que se usa, não o teto inteiro de cada espécie */
  V8.sobe=(a,n)=>{if(!a||!n)return;a.clearUpdateRanges();a.addUpdateRange(0,Math.min(a.array.length,n*a.itemSize));a.needsUpdate=true;};
  const arruma=()=>{sujo=false;for(const id in ESP)ESP[id].n=ESP[id].cheio=0;let n=0;const a_=ia.array,b_=ib.array;
    const LQ=[...QU.values()];for(const q of LQ)q.d=Math.max(Math.abs(q.a-ca),Math.abs(q.b-cb));LQ.sort((p,q)=>p.d-q.d);/* o de perto primeiro */
    for(const q of LQ){const d=Math.max(Math.abs(q.a-ca),Math.abs(q.b-cb));if(d<=15)for(const id in q.k){let e=ESP[id];if(d>1&&e.L)e=e.L;if(d<e.al[0]||d>e.al[1])continue;for(const m of q.k[id]){if(e.n>=e.max){e.cheio=1;break;}for(const o of e.M)o.instanceMatrix.array.set(m,e.n*16);e.n++;}}
      if(d>2)for(const t of q.arv){if(n>=CAP)break;a_[n*4]=t[0];a_[n*4+1]=t[1];a_[n*4+2]=t[2];a_[n*4+3]=t[3]*ESPEC[t[4]].h*1.16;b_[n*2]=t[4];b_[n*2+1]=.8+t[5]*.4;n++;}}
    for(const id in ESP)for(const o of ESP[id].M){o.count=ESP[id].n;o.visible=o.count>0;V8.sobe(o.instanceMatrix,o.count);}
    lg.instanceCount=n;longe.visible=n>0;V8.sobe(ia,n);V8.sobe(ib,n);A.conta={longe:n,quadros:QU.size,...Object.fromEntries(Object.entries(ESP).map(([k,e])=>[k,e.n+(e.cheio?'!':'')]))};};
  A.anda=(x,z,ms)=>{const a=Math.floor(x/T),b=Math.floor(z/T);
    if(a!==ca||b!==cb){ca=a;cb=b;sujo=true;fila=[];for(const[k,q]of QU){const d=Math.max(Math.abs(q.a-a),Math.abs(q.b-b));if(d>RL+2){QU.delete(k);}const c='mata:'+k;if(d<=1){if(q.ob.length)V8.solidosLonge.set(c,{x0:q.a*T,x1:q.a*T+T,z0:q.b*T,z1:q.b*T+T,l:q.ob});}else V8.solidosLonge.delete(c);}
      for(let j=-RL;j<=RL;j++)for(let i=-RL;i<=RL;i++){const d=i*i+j*j;if(d<=RL*RL&&!QU.has(ch(a+i,b+j)))fila.push([d,a+i,b+j]);}fila.sort((p,q)=>p[0]-q[0]);}
    const t0=performance.now();while(fila.length&&(performance.now()-t0<ms||fila[0][0]<4&&performance.now()-t0<14)){const f=fila.shift(),k=ch(f[1],f[2]),q=planta_(f[1],f[2]);QU.set(k,q);if(Math.max(Math.abs(f[1]-ca),Math.abs(f[2]-cb))<=1&&q.ob.length)V8.solidosLonge.set('mata:'+k,{x0:q.a*T,x1:q.a*T+T,z0:q.b*T,z1:q.b*T+T,l:q.ob});if(q.arv.length||Object.keys(q.k).length)sujo=true;}
    const t=performance.now();if(sujo&&(t-tU>400||!fila.length)){tU=t;arruma();}return!fila.length&&!sujo;};
  A.refaz=()=>{QU.clear();ca=1e9;};
  /* o que segura o passo num raio, mesmo longe do jogador: a colisão só carrega os quadros vizinhos dele */
  V8.mataPerto=(x,z,R)=>{const L=[];for(let a=Math.floor((x-R)/T);a<=Math.floor((x+R)/T);a++)for(let b=Math.floor((z-R)/T);b<=Math.floor((z+R)/T);b++){const q=QU.get(ch(a,b));if(q)for(const o of q.ob)if(hyp(o.x-x,o.z-z)<R)L.push(o);}return L;};
  A.miudezas={MD,moita,ramoM,galhoN:ESP['n:galho'].M[0].material,pedraN:pedraGelo('rock_moss_set_01_rock02')};
  /* a mata antiga (pinheiro desenhado) não nasce onde esta manda */
  {const o=I.livre;A.livre=o;I.livre=(x,z)=>o(x,z)&&I.tn(x,z)<=.3;}
  let tR=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,on=player.zone==='vila'&&hyp(p.x,p.z)>1100;raiz.visible=on;if(!on)return;
    if(tR<2&&ramoT.map.image&&ramoT.alphaMap.image&&cascaM.map.image){if(++tR===2)retrato();}
    lm.color.setScalar(1.7).multiplyScalar(1-.62*ss(.35,.85,dayCycle.darkness||0));A.anda(p.x,p.z,1.6);if(A.ruinas)A.ruinas(p.x,p.z);};
}
