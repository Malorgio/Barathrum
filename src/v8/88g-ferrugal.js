/* ---------- V8.42b — FERRUGAL, A CIDADE DOS FERREIROS: A OBRA ----------
   A cidade da prévia, assada uma vez (previas/ferrugal/trecho/assar.html) e carregada pronta quando você
   chega perto: fundição, casa do martelo, três rodas d'água, mercado, guilda, igreja e a boca da mina.
   Gerado por ferramentas/ferrugal.py a partir de ferramentas/ferrugal-obra.js. A planta está em 16c. */
{
  const {ss,mix}=V8,C=V8.ferrugal,{H0,mundo,local,LUG}=C,hyp=Math.hypot,PI=Math.PI;
  const giroR=Math.atan2(-C.UZ,C.UX)-Math.PI/2;
  const raiz=new THREE.Group();raiz.name='ferrugal';raiz.userData.keep=true;raiz.position.set(C.F.x,H0,C.F.z);raiz.rotation.y=giroR;raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);C.obra=raiz;
  const folga=()=>new Promise(r=>setTimeout(r,0)),T={};
  const R=V8.rnd(4721),r_=(a,b)=>a+(b-a)*R();
  const ESC0={pedra:2.0,rocha:9,talha:3.6,alven:2.6,reboco:3.2,viga:1.5,tabua:1.9,ardosia:1.3,telhado:3,chao:2.5,terra:2.4,neve:3,ferro:1.1,tijolo:2.2,bronze:1.1,lona:1.4,tinto:1.4,carvao:.8,escoria:1.2,vidro:1,brasa:1,vela:1,preto:1,gelo:1,pano:1.2,agua:1,queda:1};
  const RUI=`float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
  
  /* fontes de fuligem: x, z, alcance; o vento leva para +x e −z */
  const FULI=[[-3.4,-17.1,9],[27,-19.5,8],[-3.8,-7.5,6],[-34,-19,10],[-25,-20,10],[-16.4,-19,10]];
  const novoU=(giro=giroR)=>({t:{value:0},noite:{value:0},dens:{value:0},luz:{value:.5},rel:{value:0},cam:{value:new THREE.Vector3()},giro:{value:new THREE.Matrix4().makeRotationY(giro)}});
  const fotos=async A=>{if(T.pronto)return;T.pronto=1;const L=new THREE.TextureLoader(),k=['pedra','rocha','alven','reboco','viga','tabua','ardosia','telhado','chao','terra','neve','ferro','tijolo'],t=[];for(const a of k){for(const b of'cna')t.push(L.loadAsync(A[a+'-'+b]).then(x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;x.colorSpace=b==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;T[a+'-'+b]=x;}));await Promise.all(t);}
  };
  const materiais=(U,eR=9)=>{const M={},ESC={...ESC0,rocha:eR};
  const veste=(m,k,o={})=>{const{ganho=1,sat=1,tinta=[1,1,1],rug=[0,1],musgo=.4,suj=1,tri=0,neve=1,metal=0,con=1,med=.4}=o,f=x=>x.toFixed(3);
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGiro:U.giro,uLuz:U.luz,uCam:U.cam,uT:U.t,uNoite:U.noite,tNC:{value:T['neve-c']},tNN:{value:T['neve-n']},tA:{value:T[(k==='talha'?'pedra':k)+'-a']},tTC:{value:T['terra-c']},tTN:{value:T['terra-n']},uRel:U.rel});
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;attribute vec2 aL;varying vec2 vL;varying vec4 vA;varying vec3 vM,vN0;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vL=aL;vM=transformed;vN0=objectNormal;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
  varying vec2 vL;varying vec4 vA;varying vec3 vM,vN0;uniform mat4 uGiro;uniform vec3 uCam;uniform float uT,uNoite,uRel,uLuz;uniform sampler2D tNC,tNN,tA,tTC,tTN;float gNe=0.,gMo=0.,gPo=0.,gTe=0.,gAo=1.;\n${RUI}
  float fuli(vec3 p){float o=0.;${FULI.map(([x,z,r])=>`{vec2 a=vec2(p.x-(${f(x)})-1.5,p.z-(${f(z)})+1.5);o+=exp(-dot(a,a)/${f(r*r)});}`).join('')}return min(1.,o)*(.45+.7*mn(p*.4));}
  ${tri?`vec3 tri3(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}`:''}`)
     .replace('#include <map_fragment>',`vec3 nw=normalize(vN0);
      ${tri?`vec3 w3=pow(abs(nw),vec3(5.));w3/=w3.x+w3.y+w3.z;vec3 pt=vM/${f(ESC[k])};pt.y+=.12*mn(vM*.13);vec3 cc=mix(tri3(map,pt,w3),tri3(map,pt*.29+.4,w3),.42);vec3 ar=tri3(tA,pt,w3);`:`vec3 cc=texture2D(map,vMapUv).rgb,ar=texture2D(tA,vMapUv).rgb;`}
      float lu=dot(cc,vec3(.3,.55,.15));cc=mix(vec3(${f(med)}),mix(vec3(lu),cc,${f(sat)}),${f(con)}${k==='reboco'?'*(1.-.62*step(.5,uRel))':''})*${f(ganho)}*vec3(${tinta.map(f)})*(vA.x*2.);
      float n1=mn(vM*.31),n2=mn(vM*1.7+7.),n3=mn(vM*vec3(1.15,.13,1.15)),la=1.-abs(nw.y);cc*=mix(.80,1.16,n1);
      float su=${f(suj)};cc*=1.-la*.28*su*smoothstep(.5,.85,n3);float fu=clamp(fuli(vM),0.,1.)*su;cc=mix(cc,cc*vec3(.36,.345,.34),clamp(fu*(.5+.7*n2),0.,.92));
      ${k==='chao'?`{float hc=ar.r*.6+lu*.5,te=smoothstep(.0,.22,vA.z*1.25+.35*n2-.15*n1-hc*.55);vec3 tc=texture2D(tTC,vMapUv*.9).rgb*vec3(.44,.42,.42);cc=mix(cc,tc,te);gTe=te;}`:''}
      float mg=${f(musgo)}*smoothstep(.42,.80,n1*.55+n2*.35+vA.z*.35)*(1.-fu)*smoothstep(-.7,.8,nw.y-.4*nw.z);cc=mix(cc,cc*vec3(.62,.80,.36)+vec3(.010,.017,.003),mg*.8);
      gMo=clamp(vA.z*(.7+.6*n3),0.,1.);gPo=${k==='chao'?`smoothstep(.56,.66,mn(vec3(vM.x+1.9*mn(vM*1.1),0.,vM.z+1.9*mn(vM*1.1+9.))*.46+3.)*.62+mn(vM*2.7+5.)*.20+vA.z*.22-(ar.r-.6)*.22-(lu-.35)*.25)*step(.9,nw.y)*step(.12,vA.z)`:'0.'};cc*=1.-.48*gMo;cc=mix(cc,cc*.35,gPo);
      float ex=vA.y*${f(neve)};gNe=ex*smoothstep(.50,.72,nw.y*(.66+.5*mn(vM*.9+11.))+.12*lu+(ex-.6)*.25)*(1.-gPo)*(1.-fu*.7);vec3 nc=texture2D(tNC,vM.xz*.33).rgb*vec3(.82,.86,.92);nc=mix(nc,nc*vec3(.42,.41,.41),clamp(fu*.8+.15*n2*vA.z,0.,1.));cc=mix(cc,nc,gNe);
      gAo=vA.w*mix(1.,ar.r,.75);diffuseColor.rgb=cc;`)
     .replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(${f(rug[0])},${f(rug[1])},ar.g);roughnessFactor=mix(roughnessFactor,.30,gMo*.65);roughnessFactor=mix(roughnessFactor,.06,gPo);roughnessFactor=mix(roughnessFactor,.82,gNe);`)
     .replace('#include <metalnessmap_fragment>',`float metalnessFactor=${f(metal)}*(1.-gNe);`)
     .replace('#include <normal_fragment_maps>',(tri?`{vec3 ax=texture2D(normalMap,pt.zy).rgb*2.-1.,ay=texture2D(normalMap,pt.xz).rgb*2.-1.,az=texture2D(normalMap,pt.xy).rgb*2.-1.;float kn=.55+.6*mn(vM*.35);vec3 g=kn*vec3(0.,ax.y,ax.x*sign(nw.x)*1.)*w3.x+vec3(ay.x,0.,-ay.y)*w3.y+vec3(az.x,az.y,0.)*w3.z;normal=normalize(normal+(viewMatrix*uGiro*vec4(g*1.3,0.)).xyz);}`:`{vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;${k==='chao'?`mapN=mix(mapN,texture2D(tTN,vMapUv*.9).xyz*2.-1.,gTe);`:''}mapN.xy*=normalScale*(1.-gPo*.97);normal=normalize(tbn*mapN);}`)+
       `if(gNe>.01){vec3 q=texture2D(tNN,vM.xz*.33).xyz*2.-1.;vec3 b=normalize(mix(nw,vec3(0,1,0),.25)+vec3(q.x,0.,-q.y)*.45);normal=normalize(mix(normal,(viewMatrix*uGiro*vec4(b,0.)).xyz,gNe));}`)
     .replace('#include <aomap_fragment>',`reflectedLight.indirectDiffuse*=gAo;reflectedLight.indirectSpecular*=gAo*gAo;reflectedLight.directDiffuse*=mix(1.,gAo,.35);reflectedLight.directSpecular*=mix(1.,gAo,.6);{float tr=.90+.10*sin(uT*7.+vM.x*.7+vM.z*.4),rl=uRel>0.?clamp(1.+uRel*dot(normal-normalize((viewMatrix*uGiro*vec4(vN0,0.)).xyz),(viewMatrix*uGiro*vec4(.35,.75,.45,0.)).xyz),.22,1.9):1.;reflectedLight.indirectDiffuse+=rl*diffuseColor.rgb*(vec3(1.,.46,.15)*vL.x*mix(.4,11.*uLuz,uNoite)+vec3(1.,.52,.20)*vL.y*tr*mix(1.2,10.*uLuz,uNoite))*mix(1.,gAo,.5);}`);};
    m.customProgramCacheKey=()=>'ferrugal'+eR+k+JSON.stringify(o);return m;};
  const lisa=(k,frag,p={})=>{const m=new THREE.MeshBasicMaterial(p);m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGiro:U.giro,uLuz:U.luz,uCam:U.cam,uT:U.t,uNoite:U.noite});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;varying vec4 vA;varying vec3 vM;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vQ=uv;vM=transformed;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vA;varying vec3 vM;varying vec2 vQ;uniform mat4 uGiro;uniform vec3 uCam;uniform float uT,uNoite;\n'+RUI).replace('#include <color_fragment>',frag);};m.customProgramCacheKey=()=>'ferrugal'+eR+k;return m;};
  const agua=(k,o={})=>{const m=new THREE.MeshStandardMaterial({color:0x0f1716,roughness:.16,envMapIntensity:.55,side:THREE.DoubleSide,transparent:!!o.queda,depthWrite:!o.queda});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGiro:U.giro,uLuz:U.luz,uCam:U.cam,uT:U.t});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;varying vec4 vA;varying vec3 vM;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vQ=uv;vM=transformed;');
    /* uv: x atravessa, y corre com a água, em metros */
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vA;varying vec3 vM;varying vec2 vQ;uniform mat4 uGiro;uniform vec3 uCam;uniform float uT;float gE=0.;\n'+RUI+`float on(vec2 q,float v){return mn(vec3(q.x*3.1,q.y*1.5-uT*v,uT*.35))*.6+mn(vec3(q.x*7.7+4.,q.y*3.4-uT*v*2.1,uT*.6))*.4;}`)
     .replace('#include <color_fragment>',o.queda?`float a1=mn(vec3(vQ.x*7.,vQ.y*.75-uT*3.4,1.)),a2=mn(vec3(vQ.x*19.,vQ.y*1.9-uT*6.2,5.));gE=smoothstep(.30,.86,a1*.55+a2*.5+vA.z*.35);diffuseColor.rgb=mix(vec3(.20,.26,.28),vec3(.86,.91,.94),gE);diffuseColor.a=clamp(.45+.7*gE,0.,1.)*smoothstep(0.,.10,vA.x)*(.5+.5*vA.y);`:`float a1=on(vQ,1.1),es=smoothstep(.66,.86,a1*.62+vA.z*.62);gE=es;diffuseColor.rgb=mix(vec3(.040,.066,.068),vec3(.74,.80,.83),es*.85);`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.05,.6,gE);')
     .replace('#include <normal_fragment_maps>',`{float e=.05,h0=on(vQ,1.1),hx=on(vQ+vec2(e,0.),1.1)-h0,hy=on(vQ+vec2(0.,e),1.1)-h0;vec3 X=normalize(dFdx(vM)),up=vec3(0,1,0);normal=normalize(normal-(viewMatrix*uGiro*vec4(vec3(hx,0.,hy)*${o.queda?'1.6':'2.6'}*(.5+vA.z),0.)).xyz);}`);};m.customProgramCacheKey=()=>'ferrugal-ag'+k;return m;};
    const st=(k,f,o,n=1,p={})=>{M[k]=veste(new THREE.MeshStandardMaterial({map:T[f+'-c'],normalMap:T[f+'-n'],normalScale:new THREE.Vector2(n,n),...p}),f,o);if(k!==f){const q=JSON.stringify(o);M[k].customProgramCacheKey=()=>'ferrugal'+eR+k+q;}};
    st('pedra','pedra',{ganho:.50,sat:.30,con:.62,med:.36,tinta:[.95,1,1.05],rug:[.25,1],musgo:.45},1.3);
    st('rocha','rocha',{ganho:1.45,sat:.32,tinta:[.97,1,1.06],rug:[.3,1],musgo:.35,tri:1,suj:.6});
    M.talha=veste(new THREE.MeshStandardMaterial({map:T['pedra-c'],normalMap:T['pedra-n']}),'talha',{ganho:.52,sat:.28,con:.60,med:.36,tinta:[.95,1,1.05],rug:[.25,1],musgo:.35,tri:1,suj:.9});
    st('alven','alven',{ganho:.92,sat:.55,tinta:[1,.99,1],rug:[.2,1],musgo:.3},1.2);
    st('reboco','reboco',{ganho:.78,sat:.7,tinta:[1.04,1,.92],rug:[.3,1],musgo:.12,suj:1.1},.8);
    st('viga','viga',{ganho:.46,sat:.65,tinta:[1.05,.97,.90],rug:[.35,1],musgo:.12,suj:.7},1.5);
    st('tabua','tabua',{ganho:.52,sat:.7,tinta:[1.03,.98,.92],rug:[.3,1],musgo:.16,suj:.7},1.3);
    st('ardosia','ardosia',{ganho:.62,sat:.10,tinta:[.90,.98,1.13],rug:[.12,.85],musgo:.22,suj:.8},1.1);
    st('telhado','telhado',{ganho:.55,sat:.3,tinta:[.93,.98,1.08],rug:[.2,1],musgo:.2,suj:.8},1.2);
    st('chao','chao',{ganho:.40,sat:.5,tinta:[.98,1,1.03],rug:[.2,1],musgo:.18,suj:.8},1.5);
    st('neve','neve',{ganho:.86,sat:.6,tinta:[.95,1,1.06],rug:[.5,1],musgo:0,suj:.8,neve:0},1);
    st('ferro','ferro',{ganho:.42,sat:.45,tinta:[.92,.97,1.04],rug:[.05,.9],musgo:0,suj:.3,neve:.4,metal:.6},.9);
    st('bronze','ferro',{ganho:1.5,sat:.8,tinta:[.95,.92,.55],rug:[0,.7],musgo:.4,suj:.4,neve:.2,metal:.75},.5);
    st('tijolo','tijolo',{ganho:.55,sat:.6,tinta:[1,.97,.95],rug:[.3,1],musgo:.12,suj:1.2},1.2);
    st('carvao','rocha',{ganho:.42,sat:0,tinta:[.95,.98,1.05],rug:[0,.7],musgo:0,suj:0,neve:.3},1.4);
    st('escoria','rocha',{ganho:1.1,sat:.8,tinta:[1.25,.92,.74],rug:[.1,.95],musgo:0,suj:0,neve:.6},1.4);
    st('pano','reboco',{ganho:.42,sat:.7,tinta:[1.02,.90,.74],rug:[.6,1],musgo:0,suj:.6,neve:.3},.5,{side:THREE.DoubleSide});
    st('lona','reboco',{ganho:.62,sat:.5,tinta:[1.04,.95,.78],rug:[.7,1],musgo:0,suj:.5,neve:.5},.5,{side:THREE.DoubleSide});
    st('tinto','reboco',{ganho:.40,sat:.25,tinta:[.98,.36,.27],rug:[.75,1],musgo:0,suj:.8,neve:.3},.5,{side:THREE.DoubleSide});
    M.gelo=new THREE.MeshPhysicalMaterial({color:0xbfd2dc,roughness:.12,transparent:true,opacity:.62,envMapIntensity:1.6});M.agua=agua('a');M.queda=agua('q',{queda:1});for(const q in M)if(!['agua','queda','vidro','gelo'].includes(q))M[q].shadowSide=THREE.DoubleSide;
    M.brasa=lisa('brasa','float q=mn(vM*5.1+vec3(0.,uT*.25,0.));diffuseColor.rgb=mix(vec3(.10,.012,.003),vec3(5.2,1.5,.22),smoothstep(.30,.80,q*.8+.25*mn(vM*17.+uT*.4)))*(vA.x*2.);');
    M.vela=lisa('vela','diffuseColor.rgb=vec3(4.4,2.0,.60)*(.75+.25*mn(vec3(uT*7.,vM.x,vM.z)));');M.preto=lisa('preto','diffuseColor.rgb=vec3(.004);');
    /* vidro em losangos de chumbo; aceso conforme vA.y e a noite */
    M.vidro=lisa('vidro',`vec2 g=vQ*vec2(7.,5.2);vec2 r=vec2(g.x+g.y,g.x-g.y)*.72;vec2 i=floor(r),f=abs(fract(r)-.5);float ch=smoothstep(.43,.465,max(f.x,f.y)),h=hh(vec3(i,3.));vec3 n=normalize(cross(dFdx(vM),dFdy(vM)));vec3 rd=reflect(normalize(vM-uCam),normalize(n+(vec3(hh(vec3(i,1.)),hh(vec3(i,2.)),h)-.5)*.16));vec3 ce=mix(vec3(.05,.055,.06),vec3(.30,.35,.41),smoothstep(-.1,.7,rd.y))*mix(1.,.10,uNoite);float fr=.12+.6*pow(1.-abs(dot(n,normalize(uCam-vM))),3.);vec3 lz=vec3(1.5,.48,.09)*(.35+.65*mn(vM*2.6))*(.72+.5*h)*max(uNoite*vA.y,vA.y*.38);diffuseColor.rgb=mix(ce*fr*(.6+.8*h)+vec3(.008,.010,.010)+lz,vec3(.018,.019,.021),ch);`);
    for(const q in M){M[q].userData.v8a=true;M[q].name=q;}return M;};
  const V3=(x,y,z)=>new THREE.Vector3(x,y,z),SOL=V3(-.66,.50,.56).normalize();
  const POCO=[[13.2,3.6],[10.4,2.9],[7.7,2.15],[5.0,1.4],[2.4,.65],[-.2,-.10]];
  const ar=(H,U,cena)=>{const cid=1,LZ=H.luz,F=H.fumo;const pts=(n,f,frag,o={})=>{const P=[],S=[];for(let i=0;i<n;i++){const p=f(i);P.push(p[0],p[1],p[2]);S.push(p[3],p[4],p[5]);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('s',new THREE.Float32BufferAttribute(S,3));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:o.soma?THREE.AdditiveBlending:THREE.NormalBlending,uniforms:{t:U.t,n:U.noite,k:{value:900}},vertexShader:`attribute vec3 s;varying float a;varying float q;uniform float t,n,k;${o.v}`,fragmentShader:`varying float a,q;uniform float n;${RUI}${frag}`});const x=new THREE.Points(g,m);x.frustumCulled=false;x.renderOrder=o.ordem||5;cena.add(x);return x;};
    const macio=c=>`void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);float w=mn(vec3(gl_PointCoord*3.2+q*17.,q*9.))*.65+mn(vec3(gl_PointCoord*7.+q*31.,q*4.))*.35;float al=smoothstep(1.,.05,r)*smoothstep(.18,.78,w)*a;gl_FragColor=vec4(${c},al);}`;
    /* s = fase, tamanho, força */const sobe=(v,dx,dz,h)=>`void main(){float f=fract(s.x+t*${v});vec3 p=position+vec3(f*f*${dx}+sin(s.x*40.+t*.3)*f*1.2,f*${h},f*f*${dz});q=s.x;a=s.z*smoothstep(0.,.08,f)*pow(1.-f,1.4);vec4 c=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*c;gl_PointSize=min(900.,k*s.y*(.5+3.*f)/max(1.,-c.z));}`;
    /* plumas contínuas: fita que acompanha o vento, abre e se desfaz; o desenho vem do ruído arrastado pela corrente */
    {const n=56,g=new THREE.InstancedBufferGeometry(),P=[],I=[];for(let i=0;i<=n;i++){P.push(i/n,-1,0,i/n,1,0);if(i<n){const a=i*2;I.push(a,a+1,a+3,a,a+3,a+2);}}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.setAttribute('b',new THREE.InstancedBufferAttribute(new Float32Array(F.flatMap(c=>[c[0],c[1],c[2],c[3]])),4));g.setAttribute('c',new THREE.InstancedBufferAttribute(new Float32Array(F.flatMap((c,i)=>[(i*.6180339)%1,c[4]??(c[3]>1.5?.95:c[3]<.5?.3:.62)])),2));g.instanceCount=F.length;
     const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:U.t,n:U.noite,sl:{value:SOL},uCam:U.cam,uDens:U.dens},vertexShader:`attribute vec4 b;attribute vec2 c;uniform float t;uniform vec3 sl,uCam;varying vec2 vQ;varying vec3 vK;varying float vS,vF;
      vec3 cam_(float f){float L=2.5+b.w*17.,H=1.5+b.w*8.5,v=pow(f,1.35);vec3 w=vec3(.86,0.,-.51)*L*v;float a=c.x*6.28;return b.xyz+w+vec3(0.,H*(1.-exp(-2.6*f))*(1.15-.15*f),0.)+vec3(sin(f*8.+a-t*.42),.45*sin(f*11.+a*2.-t*.5),cos(f*7.+a-t*.35))*f*(.35+b.w*.75);}
      void main(){float f=position.x,L=2.5+b.w*17.,r0=b.w*.40,k=L*.17,r=r0+k*pow(f,.85);vec3 p=cam_(f),q=cam_(f+.012),T=normalize(q-p),V=normalize(p-uCam),S=normalize(cross(T,V)+1e-4);vS=dot(S,sl);vF=length(p-uCam);vQ=vec2(position.y,f);vK=vec3((L/k)*log(1.+k*f/r0)*.62,c.x,c.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+S*position.y*r*1.45,1.);}`,
      fragmentShader:`uniform float t,n,uDens;varying vec2 vQ;varying vec3 vK;varying float vS,vF;${RUI}
      float nuv(vec3 p){return mn(p)*.50+mn(p*2.1+3.)*.27+mn(p*4.3+9.)*.15+mn(p*8.7+1.)*.08;}
      void main(){float f=vQ.y,x=vQ.x;vec3 p=vec3(x*1.35,vK.x*1.5-t*.62,vK.y*23.+t*.05);p.xy+=(vec2(mn(p*.9+7.),mn(p*.9+17.))-.5)*1.1;float w=nuv(p*1.25),w2=nuv(p*1.25+vec3(.22*sign(vS),-.18,.1));
      float d=smoothstep(.10,.62,(1.-x*x)*1.05+(w-.5)*(1.1+1.5*f)-.18-.30*f);float al=d*vK.z*smoothstep(0.,.02,f)*pow(1.-f,1.15)*mix(1.,.50,smoothstep(.0,.5,f));
      float lu=clamp(.40+.42*x*vS+(w-w2)*2.6+.35*(w-.5)+.18*f,0.,1.);float es=smoothstep(.55,.95,vK.z)*(1.-.6*f);vec3 dia=mix(vec3(.135,.132,.135)*(1.-.5*es),vec3(.60,.575,.55)*(1.-.48*es),lu),noi=mix(vec3(.022,.024,.030),vec3(.085,.095,.115),lu);vec3 c=mix(dia,noi,n);c+=vec3(.55,.20,.05)*n*step(.7,vK.z)*exp(-f*26.)*(.4+w);gl_FragColor=vec4(c,clamp(al,0.,.94)*exp(-vF*uDens*1.3));}`});const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=6;cena.add(x);}
    const vap=(n,x,y,z,sx,sz,h,t,f)=>pts(n,()=>[x+r_(-sx,sx),y,z+r_(-sz,sz),R(),t,f],macio('mix(vec3(.55,.60,.64),vec3(.05,.065,.085),n)'),{v:sobe('.16','.9','.6',h.toFixed(1))});if(cid){vap(46,13.6,3.6,-17.6,.9,3.2,3.2,.8,.24);for(const[u,y]of POCO)vap(9,13.6,y-.7,-u+.4,.9,.3,1.3,.5,.26);}
    /* gotas da roda */if(cid)pts(420,i=>[13.6+r_(-.6,.6),8.1,-17.6,R(),r_(.6,1.3),R()],'void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.75,.81,.85),vec3(.16,.2,.26),n),smoothstep(.5,.1,r)*a);}',{v:`void main(){float f=fract(s.x+t*.75),g=s.z*3.0+.1,R=3.75;vec3 p=position+vec3(0.,cos(g)*R,sin(g)*R);vec2 ve=vec2(-sin(g),cos(g))*1.8;p.y+=ve.x*f-4.6*f*f;p.z+=ve.y*f+.25*f;a=.75*(1.-f)*step(3.5,p.y);q=0.;vec4 c=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*c;gl_PointSize=clamp(k*.035*s.y/max(.5,-c.z),1.,9.);}`});
    /* halo de lanterna e fogo: some de dia, aparece ao longe de noite */pts(LZ.length,i=>{const l=LZ[i];return[l[0],l[1]-(l[4]?.9:.12),l[2],l[4]||0,l[4]?2.6+l[3]*.5:1.5+.5*l[3],1];},'void main(){float r=length(gl_PointCoord-.5)*2.,b=exp(-r*r*7.)*.55+exp(-r*r*60.)*.9;gl_FragColor=vec4(mix(vec3(1.,.60,.27),vec3(1.,.40,.12),q)*b*a*smoothstep(1.,.7,r),1.);}',{soma:1,ordem:7,v:`void main(){vec4 c=modelViewMatrix*vec4(position,1.);c.z+=.35;q=s.x;a=n*(.42+.10*sin(t*8.+position.x))*smoothstep(.6,5.,-c.z);gl_Position=projectionMatrix*c;gl_PointSize=clamp(k*s.y/max(.5,-c.z),5.,420.);}`});
    /* faíscas das forjas */const fo=LZ.filter(l=>l[4]);pts(fo.length*34,i=>{const l=fo[i/34|0];return[l[0]+r_(-.5,.5),l[1]-.7,l[2]+r_(-.3,.3),R(),r_(.6,1.3),R()];},'void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(2.6,.95,.22)*a,smoothstep(.5,.1,r)*a);}',{soma:1,v:`void main(){float f=fract(s.x+t*(.35+s.z*.3));vec3 p=position+vec3(sin(s.x*60.+t*2.)*.3*f,f*1.5,cos(s.z*50.+t*2.)*.25*f);a=(1.-f)*step(.35,s.z);q=0.;vec4 c=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*c;gl_PointSize=clamp(k*.022*s.y/max(.5,-c.z),1.,6.);}`});};
  /* ================= ABRIR O PACOTE ================= */
  const bytes=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  async function abre(b64,M,pai){const b=bytes(b64);await folga();const n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));
    const geo=new Uint8Array(await new Response(new Blob([b.subarray(4+n,4+n+H.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const VT=H.V,IT=H.I;let q=0,vo=0,io=0,t0=performance.now();const pP=q;q+=VT*6;const pN=q;q+=VT*3;const pU=q;q+=VT*4;const pC=q;q+=VT*6;const pI=q,L=[];
    const G=H.gira.map(g=>{const o=new THREE.Group();o.position.fromArray(g.p);pai.add(o);return[o,g.w,g.f,g.k];});
    for(const b of H.B){const n=b.V,P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),A=new Uint8Array(n*8),X=n>65535?new Uint32Array(b.I):new Uint16Array(b.I);
      for(let k=0;k<3;k++){const lo=pP+k*2*VT+vo,hi=lo+VT,nn=pN+k*VT+vo,o=b.o[k],s=b.s;let a=0,c=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;P[i*3+k]=o+a*s;c=(c+geo[nn+i])<<24>>24;N[i*4+k]=c;}}
      for(let k=0;k<2;k++){const lo=pU+k*2*VT+vo,hi=lo+VT,o=b.uo[k],s=b.us;let a=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;U[i*2+k]=o+a*s;}}
      for(let k=0;k<6;k++){const p=pC+k*VT+vo;let a=0;for(let i=0;i<n;i++){a=(a+geo[p+i])&255;A[i*8+k]=a;}}
      {let a=0;const A=pI+io,B=A+IT,D=B+IT,E=D+IT;for(let i=0;i<b.I;i++){const z=geo[A+i]|geo[B+i]<<8|geo[D+i]<<16|geo[E+i]<<24;a+=(z>>>1)^-(z&1);X[i]=a;}}
      vo+=n;io+=b.I;const m=M[b.m];if(!m)continue;
      const g=new THREE.BufferGeometry(),ib=new THREE.InterleavedBuffer(A,8);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('aA',new THREE.InterleavedBufferAttribute(ib,4,0,true));g.setAttribute('aL',new THREE.InterleavedBufferAttribute(ib,2,4,true));g.setIndex(new THREE.BufferAttribute(X,1));g.computeBoundingSphere();g.computeBoundingBox();
      const o=new THREE.Mesh(g,m);o.name=b.m;o.userData={keep:true,lod:b.l,c:b.c};o.castShadow=!SEMSOMBRA.has(b.m)&&b.l!==1;o.receiveShadow=true;if(b.g>=0)G[b.g][0].add(o);else{o.matrixAutoUpdate=false;pai.add(o);L.push(o);}
      if(performance.now()-t0>14){await folga();t0=performance.now();}}
    return{L,G,H};}
  const SEMSOMBRA=new Set(['agua','queda','vidro','brasa','vela','gelo','neve','chao','preto']);
  /* rodas e engrenagens giram; o martelo sobe em quatro cames e cai de uma vez */
  const gira=(G,t)=>{for(const[g,w,f,k]of G){if(k!=='martelo'){g.rotation.x=-(t*w+f);continue;}const a=((t*w+f)*4/(2*PI)%1+1)%1;g.rotation.x=a<.72?-.21*ss(0,.72,a):a<.80?-.21*(1-((a-.72)/.08)**2):0;}};
  Object.assign(C,{abre,gira,materiais,fotos,novoU,FT:T});
  /* ================= CARREGAR ================= */
  const U=novoU();C.U=U;let O=null,fase=0;
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-C.F.x,z-C.F.z)<430,monta:()=>C.monta(),pronta:()=>!!V8.ferrugalPronta||!!C.erro});
  C.monta=()=>{if(fase)return C.pronta;fase=1;return C.pronta=(async()=>{const t0=performance.now(),A=await __pacote('ferrugal');await fotos(A);const M=materiais(U);const q=await abre(A.obra,M,raiz);q.ar=new THREE.Group();raiz.add(q.ar);ar(q.H,U,q.ar);
      for(const o of q.L)if(o.userData.lod===0)o.visible=false;/* sem isto o aquecimento desenharia as duas versões */
      try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}raiz.visible=true;O=q;C.ms=performance.now()-t0;V8.ferrugalPronta=1;})().catch(e=>{console.error('Ferrugal',e);C.erro=String(e&&e.stack||e);});};
  /* de perto a peça inteira, de longe a simples; com folga para não piscar */
  const detalhe=(L,p)=>{for(const o of L){const d=o.userData;if(d.lod<2){const r=hyp(Math.max(0,Math.abs(p.x-d.c[0])-8),Math.max(0,Math.abs(p.z-d.c[1])-8));d.on=d.on?r<27:r<24;o.visible=d.lod===0?d.on:!d.on;}
      if(o.visible&&!o.material.transparent)o.renderOrder=-500+Math.min(300,o.geometry.boundingBox.distanceToPoint(p));}};
  /* ================= LUGARES ================= */
  const em=(n,r,t,f,o)=>{const[x,z]=mundo(...LUG[n]);addInteract('vila',x,z,r,t,f,o);};
  em('quadro',2.4,'Ler o quadro dos turnos',()=>showDialogue('O quadro dos turnos','Seis filas cheias de riscos de giz, de quatro em quatro, cortados pelo quinto: os turnos que desceram e voltaram. A sétima fila, embaixo, está cercada de vermelho. Tem quatro riscos e nenhum corte. Ao lado, cinco nomes que ninguém apaga, e a letra não é do Agostinho. O giz no parapeito está gasto de um lado só, como se alguém riscasse de baixo para cima.'));
  em('cantina',2.6,'As cinco tigelas',()=>showDialogue('As cinco tigelas','Cinco tigelas no balcão da cantina, separadas das outras. Estão limpas e ainda mornas, de boca para cima. No fundo de cada uma alguém riscou quatro traços com a ponta da faca, sem o quinto.'));
  em('portal',3,'Ouvir atrás do portal',()=>showDialogue('A mina velha','A porta está fechada por fora, com barras novas em ferro velho. Do outro lado não vem som nenhum. É isso que incomoda: em Ferrugal, até a pedra bate.'));
  /* ================= TEMPO ================= */
  let tt=0,un=0;const olho=new THREE.Vector3(1e9,0,0),lc=new THREE.Vector3();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-C.F.x,p.z-C.F.z),on=player.zone==='vila'&&d<1500;if(on&&d<900&&!fase)C.monta();
    raiz.visible=on&&!!O;C.yJ=on&&d<200?floorYAt('vila',p.x,p.z):undefined;if(!raiz.visible)return;tt+=dt;U.t.value=tt;U.noite.value=ss(.3,.75,dayCycle.darkness||0);U.dens.value=scene.fog?scene.fog.density:0;
    camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));U.cam.value.copy(lc);un-=dt;if(un<=0||olho.distanceTo(lc)>.7){un=.5;olho.copy(lc);detalhe(O.L,lc);}
    O.ar.visible=d<650;if(d<260)gira(O.G,tt);};
}
