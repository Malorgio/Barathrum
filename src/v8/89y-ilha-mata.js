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
    sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\n{vec2 q=vAlphaMapUv*1024.;float l=.5*log2(max(1.,max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));diffuseColor.a*=1.+l*.55;}');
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
  const qualArv=A.qualArv=(x,z,bo,y,e,ar)=>{const n=noise(x*.0052+31,z*.0052+7)*.62+noise(x*.021+3,z*.021+19)*.38,beira=ss(.62,.18,bo),pin=n-.50+ss(.05,.3,ar)*.3+(y>95?.10:0),be=(1-n)-.50+beira*.20-(y>150?.6:0);
    if(be>.03&&e<.42+be*2.6)return e<.20+be?4:5;if(pin>.02&&e<.36+pin*2.8)return 3;return e<.45?0:e<.8?1:2;};
  /* moita rasteira: os mesmos ramos, deitados em volta do pé */
  const moita=(()=>{const g=abeto(57,1.5,3,7,2).f,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*2.1,p.getY(i)*.62,p.getZ(i)*2.1);return g;})();
  /* ================= ESCANEADOS ================= */
  const MD={};for(const fonte of[ILHA_MOD,ILHA_PLT]){const s=atob(fonte),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);const n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o=4+n,mt={};
    for(const h of H){const g=new THREE.BufferGeometry(),B=b.buffer;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(B.slice(o+h.p,o+h.p+h.nv*12)),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(B.slice(o+h.n,o+h.n+h.nv*3)),3,true));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(B.slice(o+h.u,o+h.u+h.nv*8)),2));g.setIndex(new THREE.BufferAttribute(new Uint16Array(B.slice(o+h.i,o+h.i+h.ni*2)),1));
      const flip=t=>{t.flipY=false;return t;},fe=h.m==='fern_02'||h.m==='wild_rooibos_bush';
      if(!mt[h.m])mt[h.m]=std({vertexColors:false,map:flip(tex(h.m+'-c',1)),normalMap:flip(tex(h.m+'-n')),...(fe?{alphaMap:flip(tex(h.m+'-a')),alphaTest:h.m==='fern_02'?.4:.28,side:THREE.DoubleSide,color:h.m==='fern_02'?0x9aa57e:0xf0dca8}:{side:h.m==='namaqualand_cliff_01'||h.m==='rock_face_01'?THREE.DoubleSide:THREE.FrontSide,color:({namaqualand_cliff_01:0xd0dce6,namaqualand_boulder_02:0xdcecff,boulder_01:0xb8c8d8,rock_face_01:0x9ca4aa,rock_moss_set_01:0xc4ccd0,wild_rooibos_bush:0xc9bd98,crystalline_iceplant:0xb8c49a,dry_branches_medium_01:0xd8d2c6})[h.m]||0xc8c6be})});
      if(h.m==='wild_rooibos_bush'&&!mt[h.m].userData.sol){const m=mt[h.m];m.userData.sol=1;m.color.multiplyScalar(2.1);/* a foto tem fundo preto: sem dividir pelo recorte, a borda da folha escurece o arbusto todo */
        m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\n{vec2 q=vAlphaMapUv*1024.;float l=.5*log2(max(1.,max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));diffuseColor.rgb/=max(diffuseColor.a,.25);diffuseColor.a*=1.+l*.6;}');};m.customProgramCacheKey=()=>'ilha-arbusto';}
      MD[h.id]={g,m:mt[h.m],d:h.d};}}
  A.MD=MD;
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
  const comNeve=(m,lim)=>{const n=m.clone();n.userData.v8a=true;n.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float up=dot(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)),l=dot(diffuseColor.rgb,vec3(.33));float k=smoothstep('+lim+',up+(l-.2)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.78,.83),k);roughnessFactor=mix(roughnessFactor,.72,k);}');};n.customProgramCacheKey=()=>'ilha-neve'+lim;return n;};
  const ramoNeve=ramoM.clone();ramoNeve.userData.v8a=true;ramoNeve.onBeforeCompile=sh=>{ramoM.onBeforeCompile(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb*.8,vec3(.70,.75,.80),smoothstep(.70,1.02,vColor.r+l*.5)*.72);}');};ramoNeve.customProgramCacheKey=()=>'ilha-ramo-neve';
  /* o vento vem de um lado só: a copa foge para +x e o lado do vento fica ralo */
  const vento=(g,h)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=Math.max(0,p.getY(i)),t=y/h;p.setXYZ(i,(x<0?x*.38:x*1.35)+t*t*h*.30,p.getY(i)*(1-.10*t),p.getZ(i)*.85);}return g;};
  const TORTO=[[41,4.2,9,6],[87,2.8,7,6]].map(([s,h,n,p])=>{const a=abeto(s,h,n,p,1);return{t:vento(a.t,h),f:vento(a.f,h),h};});
  const secoG=(sd,h)=>{const r=rnd(sd),L=[abeto(sd,h,1,0,2).t],w=(g,s)=>{const c=[];for(let i=0;i<g.attributes.position.count;i++)c.push(s,s,s);g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;};
    for(let k=0;k<11;k++){const y=h*(.24+.66*k/11+r()*.05),l=h*(.05+.11*r())*(1.15-y/h),a=r()*6.283,g=w(new THREE.CylinderGeometry(.008,.034*(1.3-y/h),l,4,1),.8);g.translate(0,l/2,0);g.rotateZ(-1.15-r()*.7);g.rotateY(a);const t=y/h;g.translate(0,y,0);L.push(g);}return juntaG(L);};
  const SECO=[secoG(13,6.5),secoG(29,4.4)],cascaGelo=comNeve(cascaM,'.55,.9'),pedraGelo=k=>comNeve(MD[k].m,'.42,.72');
  /* ================= RETRATO DE LONGE ================= */
  const RH=512,RW=256,NV=ESPEC.length,rt=new THREE.WebGLRenderTarget(RW*NV,RH,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
  const retrato=()=>{const ce=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,0,.1,60),mF=new THREE.MeshBasicMaterial({...ramoT,alphaTest:.4,side:THREE.DoubleSide,vertexColors:true,color:0x9fb08a,toneMapped:false}),mT=new THREE.MeshBasicMaterial({map:cascaM.map,vertexColors:true,color:0xb9ada0,toneMapped:false}),mFb=new THREE.MeshBasicMaterial({...folhaB,alphaTest:.4,side:THREE.DoubleSide,vertexColors:true,color:0xdfe0cc,toneMapped:false}),mTb=new THREE.MeshBasicMaterial({map:cascaB.map,vertexColors:true,toneMapped:false});
    const o=renderer.getRenderTarget(),cc=renderer.getClearColor(new THREE.Color()).clone(),ca=renderer.getClearAlpha(),ac=renderer.autoClear;renderer.setRenderTarget(rt);renderer.setClearColor(0x1c2415,0);renderer.autoClear=false;rt.scissorTest=false;rt.viewport.set(0,0,RW*NV,RH);renderer.clear();
    ESPEC.forEach((e,i)=>{ce.clear();ce.add(new THREE.Mesh(e.a.t,e.tm===cascaB?mTb:mT),new THREE.Mesh(e.a.f,e.fm===ramoB?mFb:mF));cam.left=-e.h/4;cam.right=e.h/4;cam.top=e.h;cam.bottom=0;cam.position.set(0,0,30);cam.updateProjectionMatrix();rt.viewport.set(i*RW,0,RW,RH);renderer.setRenderTarget(rt);renderer.render(ce,cam);});
    renderer.setRenderTarget(o);renderer.setClearColor(cc,ca);renderer.autoClear=ac;};
  const CAP=26000,lg=new THREE.InstancedBufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));lg.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));lg.setIndex([0,1,2,0,2,3]);
  const ia=new THREE.InstancedBufferAttribute(new Float32Array(CAP*4),4),ib=new THREE.InstancedBufferAttribute(new Float32Array(CAP*2),2);ia.setUsage(THREE.DynamicDrawUsage);ib.setUsage(THREE.DynamicDrawUsage);lg.setAttribute('aP',ia);lg.setAttribute('aV',ib);lg.instanceCount=0;
  const lm=new THREE.MeshLambertMaterial({fog:true,side:THREE.DoubleSide});lm.userData.v8a=true;
  lm.onBeforeCompile=sh=>{sh.uniforms.uHor=V8.aerial.hor;sh.uniforms.uAk=V8.aerial.k;sh.uniforms.rt={value:rt.texture};
    sh.vertexShader='attribute vec4 aP;attribute vec2 aV;varying vec2 vR;varying float vD,vT;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','vec2 dd=cameraPosition.xz-aP.xz;dd/=max(.001,length(dd));vec3 objectNormal=normalize(vec3(dd.x*.45+dd.y*position.x*1.2,.72,dd.y*.45-dd.x*position.x*1.2));')
      .replace('#include <begin_vertex>','vec3 transformed=aP.xyz+vec3(dd.y,0.,-dd.x)*position.x*aP.w*.5+vec3(0.,position.y*aP.w,0.);vR=vec2((position.x+.5+aV.x)/'+NV+'.,position.y);vT=aV.y;').replace('#include <project_vertex>','#include <project_vertex>\nvD=length(mvPosition.xyz);');
    sh.fragmentShader='uniform vec3 uHor;uniform float uAk;uniform sampler2D rt;varying vec2 vR;varying float vD,vT;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec4 q=texture2D(rt,vR);if(q.a<mix(.42,.22,smoothstep(150.,700.,vD)))discard;diffuseColor.rgb*=q.rgb/max(q.a,.3)*vT;')
      .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <opaque_fragment>','#include <opaque_fragment>\nfloat af=1.-exp(-max(vD-150.,0.)*uAk*.35);gl_FragColor.rgb=mix(gl_FragColor.rgb,uHor,af);')
      /* sobre a malha de perto, a mesma névoa do chão; dali em diante, a do relevo de longe. Sem isso a árvore ficava preta em cima de um chão enevoado */
      .replace('#include <fog_fragment>','vec3 puro=gl_FragColor.rgb;\n#include <fog_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,puro,smoothstep(230.,340.,vD));');};lm.customProgramCacheKey=()=>'ilha-retrato3';
  const longe=new THREE.Mesh(lg,lm);longe.frustumCulled=false;longe.userData.keep=true;longe.userData.tag='mataLonge';raiz.add(longe);
  /* ================= ONDE NASCE CADA COISA ================= */
  const T=64,QU=new Map(),SOLT=A.livres=[];/* clareiras das ruínas: {x,z,r} */
  const semRuina=(x,z,f=0)=>{for(const q of SOLT)if(hyp(q.x-x,q.z-z)<q.r+f)return false;return true;};
  const ESP={};/* espécie: malhas, alcance em quadros, máximo */
  const cria=(id,al,max,...pares)=>{ESP[id]={al,max,n:0,M:pares.map(([g,m,s])=>{const o=new THREE.InstancedMesh(g,m,max);o.count=0;o.frustumCulled=false;o.castShadow=!!s;o.receiveShadow=true;o.userData.keep=true;o.userData.tag=id.startsWith('ab')?'folhas':'rocha';o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);raiz.add(o);return o;})};};
  ESPEC.forEach((e,i)=>{cria('ab'+i,[0,1],420,[e.a.t,e.tm,1],[e.a.f,e.fm,1]);cria('am'+i,[2,2],700,[e.b.t,e.tm,0],[e.b.f,e.fm,0]);});
  cria('moita',[0,2],900,[moita,ramoM,0]);cria('fern_02_a',[0,1],260,[MD.fern_02_a.g,MD.fern_02_a.m,0]);cria('fern_02_d',[0,1],260,[MD.fern_02_d.g,MD.fern_02_d.m,0]);
  for(const k in MD)if(!k.startsWith('fern')){const gr=k==='drone_rock_01'||k==='rock_face_01';const pl=/rooibos|iceplant|dry_br/.test(k);cria(k,[0,gr?5:pl?1:2],gr?150:/rooib/.test(k)?56:pl?170:140,[MD[k].g,MD[k].m,pl?0:1]);}
  cria('duna0',[0,1],1300,[dunaG(5,30,.95),dunaM,0]);cria('duna1',[0,1],1300,[dunaG(9,24,.70),dunaM,0]);cria('duna2',[2,3],1800,[dunaG(11,11,.95),dunaM,0]);
  TORTO.forEach((e,i)=>cria('torto'+i,[0,2],260,[e.t,cascaGelo,1],[e.f,ramoNeve,1]));SECO.forEach((g,i)=>cria('seco'+i,[0,3],90,[g,cascaGelo,1]));
  for(const k of['boulder_01','boulder_02','rock_moss_set_01_rock02','rock_moss_set_01_rock05'])cria('n:'+k,[0,3],110,[MD[k].g,pedraGelo(k),1]);
  {const m=comNeve(MD.dry_branches_medium_01_a.m,'.25,.6');cria('n:galho',[0,1],420,[MD.dry_branches_medium_01_a.g,m,0]);}
  const Q=new THREE.Quaternion(),E_=new THREE.Euler(),M_=new THREE.Matrix4(),P_=V(0,0,0),S_=V(1,1,1);
  function gera(a,b){const r=rnd((a+400)*977+(b+400)*331+17),x0=a*T,z0=b*T,q={a,b,k:{},arv:[],ob:[]};
    if(I.tn(x0+T/2,z0+T/2)<.02&&I.costa(x0+T/2,z0+T/2)>420&&I.cordK(x0+T/2,z0+T/2)<=0)return q;if(I.costa(x0+T/2,z0+T/2)<-60)return q;
    const poe=(id,x,y,z,sx,sy,ry,rx=0,rz=0,raio=0)=>{(q.k[id]||(q.k[id]=[])).push(M_.compose(P_.set(x,y,z),Q.setFromEuler(E_.set(rx,ry,rz,'YXZ')),S_.set(sx,sy,sx)).toArray());if(raio)q.ob.push({x,z,r:raio});};
    const inc=(x,z)=>{const y=groundH(x,z);return[y,(groundH(x+1.5,z)-y)/1.5,(groundH(x,z+1.5)-y)/1.5];},N=10,st=T/N,musgo=['rock01','rock02','rock03','rock04','rock05','rock06'].map(e=>'rock_moss_set_01_'+e);
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=x0+(i+r())*st,z=z0+(j+r())*st,c=r(),d=r(),e=r(),f=r(),s=I.costa(x,z);if(s<2)continue;{const o=I.rio(x,z);if(o[0]<o[2]+4||I.cidade&&I.cidade(x,z))continue;}const w=I.tn(x,z),k=I.sulK(x,z),W=I.larg(k),tr=I.trilha(x,z)[0];
      if(s<W+30){/* a orla: rochedo escaneado nas pontas de pedra, madeira que o mar trouxe */
        if(k<.4&&s>7&&tr>14&&c<.045&&semRuina(x,z,14)&&noise(x*.012+3,z*.012)>.47){const y=groundH(x,z),es=1.0+d*d*2.3;/* o escaneado só tem frente: duas peças de costas uma para a outra fecham o rochedo */
          const g=f*6.28,u=Math.sin(g)*.6*es,v=Math.cos(g)*.6*es;poe('drone_rock_01',x+u,y-1.75*es,z+v,es,es*(.8+e*.5),g,0,0,2.3*es);poe('drone_rock_01',x-u,y-1.75*es,z-v,es,es*(.72+e*.5),g+3.05,0,0,2.3*es);continue;}
        if(c>.975&&s>W*.4&&s<W*.9&&tr>5){const y=groundH(x,z),o=I.paraTerra(x,z);poe('dead_tree_trunk_02',x,y-.18,z,.8+d*.9,.8+d*.7,Math.atan2(-o[0],-o[1])+(e-.5)*.9,0,(f-.5)*.08,.7);continue;}
        if(c>.90&&c<.935&&tr>6&&semRuina(x,z)){const y=groundH(x,z),es=.5+d*d*1.7;poe(d>.5?'boulder_02':'boulder_01',x,y-.22*es,z,es,es,f*6.28,0,0,es>.7?.8*es:0);continue;}if(s<W+6)continue;}
      if(w<.3||tr<5.5||!semRuina(x,z))continue;
      const bo=I.bosque(x,z),[y,gx,gz]=inc(x,z),sl=hyp(gx,gz),cd=I.cordK(x,z),pz=V8.relevo.peso,ar=pz('areia',x,z),ci=pz('cinza',x,z),br=pz('brejo',x,z);
      /* cada bioma com o que é dele: cinza, tronco queimado e toco; areia, pedra e moita rala; brejo, samambaia, toco e tronco podre, pouca árvore */
      if(ci>.35){if(sl<.6&&c<.030){const es=.7+d*.7;if(e<.45)poe('dead_tree_trunk_02',x,y-.25,z,es,es,f*6.28,0,(d-.5)*.3,.6);else poe('tree_stump_01',x,y-.2,z,es,es*(1+f*.9),f*6.28,0,0,.5);}else if(c>.972){const es=.5+d*d*d*3;poe(e<.6?'boulder_02':'boulder_01',x,y-.25*es,z,es,es*(.8+f*.5),f*6.28,0,0,es>.65?.85*es:0);}continue;}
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
      if(br>.35&&sl<.5&&c>.08&&c<.34&&noise(x*.03+9,z*.03)>.42){if(c<.30)poe(e<.5?'fern_02_a':'fern_02_d',x,y-.05,z,.9+d*1.2,.9+d*1.1,f*6.28);else if(e<.35)poe('tree_stump_01',x,y-.3,z,.7+d*.6,.7+d,f*6.28,0,0,.5);else if(e<.5)poe('dead_tree_trunk_02',x,y-.3,z,.8+d*.7,.8+d*.6,f*6.28,0,0,.6);continue;}
      if(sl<.8&&!(cd>.2&&y>125)&&c<bo*.62+(sl<.5?.012*(1-ss(.1,.35,ar))*(1-.7*ss(.2,.6,br)):0)){const v=qualArv(x,z,bo,y,e,ar),es=(.62+d*.62)*(bo<.1?.85:1);q.arv.push([x,y-.15,z,es,v,f]);q.ob.push({x,z,r:.38*es});poe('ab'+v,x,y-.15,z,es,es*(.92+f*.2),f*40);poe('am'+v,x,y-.15,z,es,es*(.92+f*.2),f*40);continue;}
      if(bo>.25&&sl<.8){if(c>.93){const es=.45+d*d*1.1;poe(musgo[e*6|0],x,y-.32*es,z,es,es,f*6.28,0,0,es>.6?1.1*es:0);}else if(c>.918)poe('dead_tree_trunk_02',x,y-.12,z,.8+d*.6,.8+d*.6,f*6.28,0,Math.atan(gx*Math.cos(f*6.28)-gz*Math.sin(f*6.28))*.8,.6);else if(c>.90)poe('tree_stump_01',x,y-.24,z,.7+d*.6,.7+d*.8,f*6.28,0,0,.5);
        else if(c>.72)for(let n=0;n<2;n++){const X=x+(r()-.5)*2.6,Z=z+(r()-.5)*2.6,es=1.0+r()*1.1;poe(r()<.5?'fern_02_a':'fern_02_d',X,groundH(X,Z)-.03,Z,es,es*1.15,r()*6.28);}continue;}
      if(sl>.5&&sl<1.6&&c<.035){const es=1.1+d*d*2;poe('rock_face_01',x,y-1.3*es,z,es,es,Math.atan2(-gx,-gz)+(e-.5)*.7,0,0,2*es);continue;}/* a pedra que rompe da encosta */
      if(c>.965){const es=.5+d*d*d*3.2;poe(e<.5?'boulder_02':e<.75?'boulder_01':musgo[f*6|0],x,y-.25*es,z,es,es*(.8+f*.5),f*6.28,0,0,es>.65?.85*es:0);continue;}
      if(c<.20&&sl<.6&&!(cd>.2&&y>100)&&noise(x*.022+5,z*.022+1)>.56+ar*.12)poe('moita',x,y-.12,z,.5+d*.75,.5+e*.7,f*6.28);}
    return q;}
  /* ================= PÕE E TIRA ================= */
  const RL=15;let ca=1e9,cb=1e9,fila=[],sujo=false,tU=0;const ch=(a,b)=>a*4096+b;
  const arruma=()=>{sujo=false;for(const id in ESP)ESP[id].n=ESP[id].cheio=0;let n=0;const a_=ia.array,b_=ib.array;
    const LQ=[...QU.values()];for(const q of LQ)q.d=Math.max(Math.abs(q.a-ca),Math.abs(q.b-cb));LQ.sort((p,q)=>p.d-q.d);/* o de perto primeiro */
    for(const q of LQ){const d=Math.max(Math.abs(q.a-ca),Math.abs(q.b-cb));if(d<=5)for(const id in q.k){const e=ESP[id];if(d<e.al[0]||d>e.al[1])continue;for(const m of q.k[id]){if(e.n>=e.max){e.cheio=1;break;}for(const o of e.M)o.instanceMatrix.array.set(m,e.n*16);e.n++;}}
      if(d>2)for(const t of q.arv){if(n>=CAP)break;a_[n*4]=t[0];a_[n*4+1]=t[1];a_[n*4+2]=t[2];a_[n*4+3]=t[3]*ESPEC[t[4]].h;b_[n*2]=t[4];b_[n*2+1]=.8+t[5]*.4;n++;}}
    for(const id in ESP)for(const o of ESP[id].M){o.count=ESP[id].n;o.visible=o.count>0;o.instanceMatrix.needsUpdate=true;}
    lg.instanceCount=n;longe.visible=n>0;ia.needsUpdate=ib.needsUpdate=true;A.conta={longe:n,quadros:QU.size,...Object.fromEntries(Object.entries(ESP).map(([k,e])=>[k,e.n+(e.cheio?'!':'')]))};};
  A.anda=(x,z,ms)=>{const a=Math.floor(x/T),b=Math.floor(z/T);
    if(a!==ca||b!==cb){ca=a;cb=b;sujo=true;fila=[];for(const[k,q]of QU){const d=Math.max(Math.abs(q.a-a),Math.abs(q.b-b));if(d>RL+2){QU.delete(k);}const c='mata:'+k;if(d<=1){if(q.ob.length)V8.solidosLonge.set(c,{x0:q.a*T,x1:q.a*T+T,z0:q.b*T,z1:q.b*T+T,l:q.ob});}else V8.solidosLonge.delete(c);}
      for(let j=-RL;j<=RL;j++)for(let i=-RL;i<=RL;i++){const d=i*i+j*j;if(d<=RL*RL&&!QU.has(ch(a+i,b+j)))fila.push([d,a+i,b+j]);}fila.sort((p,q)=>p[0]-q[0]);}
    const t0=performance.now();while(fila.length&&(performance.now()-t0<ms||fila[0][0]<4&&performance.now()-t0<14)){const f=fila.shift(),k=ch(f[1],f[2]),q=gera(f[1],f[2]);QU.set(k,q);if(Math.max(Math.abs(f[1]-ca),Math.abs(f[2]-cb))<=1&&q.ob.length)V8.solidosLonge.set('mata:'+k,{x0:q.a*T,x1:q.a*T+T,z0:q.b*T,z1:q.b*T+T,l:q.ob});if(q.arv.length||Object.keys(q.k).length)sujo=true;}
    const t=performance.now();if(sujo&&(t-tU>400||!fila.length)){tU=t;arruma();}return!fila.length&&!sujo;};
  A.refaz=()=>{QU.clear();ca=1e9;};
  /* a mata antiga (pinheiro desenhado) não nasce onde esta manda */
  {const o=I.livre;I.livre=(x,z)=>o(x,z)&&I.tn(x,z)<=.3;}
  let tR=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,on=player.zone==='vila'&&hyp(p.x,p.z)>1100;raiz.visible=on;if(!on)return;
    if(tR<2&&ramoT.map.image&&ramoT.alphaMap.image&&cascaM.map.image){if(++tR===2)retrato();}
    lm.color.setScalar(1.7).multiplyScalar(1-.62*ss(.35,.85,dayCycle.darkness||0));A.anda(p.x,p.z,1.6);if(A.ruinas)A.ruinas(p.x,p.z);};
}
