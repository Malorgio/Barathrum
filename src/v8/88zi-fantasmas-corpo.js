/* ---------- MEMÓRIA, ECO E REMORSO: O CORPO DE NÉVOA E O MOVIMENTO ----------
   Gerado por ferramentas/fantasmas.py a partir de previas/inimigos/fantasmas. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,eul,mix,clamp,ss}=G0,{Capa,amostra}=KA,DO_VAZIO=V8.vazio.OSSOS,{poseV}=V8.vazio,U={t:V8.uTime,nev:{value:scene.fog.color},dens:{value:.016}};
  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};
  const S0=(()=>{const H=Math.hypot,PI=Math.PI;
    /* relevo pela tela: altura em metros vira inclinação da normal */
    const BUMP=`vec3 bate(vec3 N,vec3 vp,float h){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,N),r2=cross(N,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(h)*r1+dFdy(h)*r2);vec3 q=abs(de)*N-g;float l=dot(q,q);return l>1e-24&&l<1e12?q*inversesqrt(l):N;}float gH=0.;`;
    /* ponto de luz inválido ou forte demais não vaza para a imagem */
    const s_fim=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','{vec3 z=gl_FragColor.rgb;float q=max(z.r,max(z.g,z.b));gl_FragColor.rgb=q>=0.&&q<1e5?z*min(1.,5./max(q,1e-3)):vec3(0.);}\n#include <dithering_fragment>');};};
    const junta=(m,cod,{fim='',uni={},topo=''}={})=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,uni);s.vertexShader=s.vertexShader.replace('attribute vec4 aC;','attribute vec4 aC;attribute vec4 aE;varying vec4 vE;').replace('vC=aC;','vC=aC;vE=aE;');
       s.fragmentShader=s.fragmentShader.replace('varying vec4 vC;','varying vec4 vC;varying vec4 vE;'+topo+BUMP).replace('cc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;',cod+'\ncc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;').replace('#include <aomap_fragment>','#include <aomap_fragment>').replace('#include <clearcoat_normal_fragment_begin>','normal=bate(normal,-vViewPosition,gH);{vec3 fw=fwidth(normal);roughnessFactor=max(roughnessFactor,min(.75,length(fw)*.55));}'+fim+'\n#include <clearcoat_normal_fragment_begin>');};s_fim(m);const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'+'+cod.length+topo.length;return m;};
    const barro=`{float ba=smoothstep(.40,.02,vB.y+(n2-.5)*.30+(n4-.5)*.16);float gr=mn(vB*160.);vec3 lm=vec3(.070,.050,.033)*(.45+.6*n4+.35*gr);cc=mix(cc,lm,ba*.88);gRu=mix(gRu,mix(.50,.95,n2),ba);gMe=mix(gMe,.0,ba);gH+=ba*(.0010*n4+.0005*gr);}`;
    return{junta};})();
  const S1=(()=>{
    /* A carne dos fantasmas: o corpo só existe onde a névoa passa. Uma passada grava a profundidade, a outra pinta; assim não se vê o avesso por dentro. */
    
    const RU=`float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float vn3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+1.),f.x),f.y),f.z);}`;
    /* uma figura: de = quanta névoa (0..1), so = quanto já se desfez, ra = rasgo da lâmina (mundo + raio), pe = altura em que as pernas somem */
    const figura=()=>({uDe:{value:.6},uSo:{value:0},uRa:{value:new THREE.Vector4(0,-9,0,0)},uPe:{value:.62},uOr:{value:new THREE.Vector3()},uAl:{value:1}});
    const LUA={dir:{value:new THREE.Vector3(-.5,.75,.35)},cor:{value:new THREE.Color(.6,.7,.8)},ceu:{value:new THREE.Color(.3,.34,.38)},luz:{value:new THREE.Vector4(0,-9,0,0)}};
    const nevoeira=(F,{tom=[1,1,1],foto=null,sarja=null,capa=0,ferro=0,al}={})=>{const uni={...F,uT:U.t,uNev:U.nev,uDens:U.dens,uLd:LUA.dir,uLc:LUA.cor,uLs:LUA.ceu,uLz:LUA.luz,uTom:{value:new THREE.Color(...tom)},uFo:{value:foto},uTr:{value:sarja}};if(al)uni.uAl=al;
      const faz=pre=>new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:!!pre,colorWrite:!pre,side:capa?THREE.DoubleSide:THREE.FrontSide,defines:{...(pre?{PRE:1}:{}),...(foto?{FOTO:1}:{}),...(sarja?{TRAMA:1}:{}),...(capa?{CAPA:1}:{}),...(ferro?{FERRO:1}:{})},
       vertexShader:`attribute vec4 aC,aE;
    #ifdef CAPA
    attribute vec3 aB;
    #endif
    varying vec3 vW,vN,vB;varying vec4 vE;varying float vO;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vE=aE;vO=aC.y;
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #ifdef CAPA
    vB=aB;
    #else
    vB=position;
    #endif
    #include <skinning_vertex>
    vN=normalize(mat3(modelMatrix)*objectNormal);vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
       fragmentShader:`uniform float uDe,uSo,uPe,uAl,uT,uDens;uniform vec4 uRa,uLz;uniform vec3 uOr,uNev,uLd,uLc,uLs,uTom;uniform sampler2D uFo,uTr;varying vec3 vW,vN,vB;varying vec4 vE;varying float vO;${RU}
    void main(){vec3 p=vW-uOr;float h=p.y;
     vec3 q=p*vec3(2.5,1.7,2.5)+vec3(0.,-uT*.23,uT*.10);float a=vn3(q),b=vn3(q*2.7+vec3(3.,-uT*.35,1.)),c=vn3(q*7.1+vec3(0.,-uT*.6,5.));float nu=a*.55+b*.30+c*.15;
     /* de baixo para cima: a perna se perde no chão */float pe=smoothstep(uPe-.42,uPe+.30,h+.34*(nu-.5));
     float d=uDe*1.66*(.60+1.05*(nu-.30))*mix(.08,1.,pe)*mix(.80,1.12,smoothstep(.7,1.5,h));
     /* desfazer: a névoa abre em flocos, primeiro embaixo */float so=uSo*1.5-.30*clamp(h/1.8,0.,1.);d*=smoothstep(-.02,.20,nu+.12-so);
     /* corte: a lâmina abre um vão que fecha sozinho */float r=length(vW-uRa.xyz)+.14*(b-.5);if(uRa.w>0.)d*=smoothstep(uRa.w*.75,uRa.w*1.25,r);
     if(d*uAl<.035)discard;
    #ifdef PRE
     gl_FragColor=vec4(0.);
    #else
     vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 v=normalize(cameraPosition-vW);
     vec3 cc=uTom;float ao=vO;
    #ifdef TRAMA
     vec3 w=pow(abs(N),vec3(4.));w/=w.x+w.y+w.z;
    #ifdef CAPA
    w=vec3(0.,0.,1.);
    #endif
    float tr=dot(texture2D(uTr,vB.xy*10.).rgb*w.z+texture2D(uTr,vB.zy*10.).rgb*w.x+texture2D(uTr,vB.xz*10.).rgb*w.y,vec3(.33));cc*=.70+.62*tr;
     float do_=1.-abs(vn3(vec3(vB.x*26.,vB.y*6.,vB.z*26.))*2.-1.);cc*=.62+.62*do_;N=normalize(N+.55*(vec3(vn3(vB*vec3(30.,7.,30.)),.5,vn3(vB*vec3(30.,7.,30.)+9.))-.5));
    #endif
    #ifdef FOTO
     {vec3 fo=texture2D(uFo,vE.xy).rgb;float l=dot(fo,vec3(.35,.5,.15));cc*=.20+1.25*l;ao=pow(ao,1.5);}
    #endif
     float nl=clamp(dot(N,uLd)*.62+.38,0.,1.),f=1.-abs(dot(N,v)),lb=0.;vec3 L=uLs*(.55+.45*N.y)+uLc*nl*nl;
     {vec3 k=uLz.xyz-vW;float e=dot(k,k);lb=uLz.w*clamp(dot(N,k)/sqrt(e+1e-4)*.6+.4,0.,1.)/(1.+e*3.2);}
    #ifdef FERRO
     {vec3 hv=normalize(v+uLd);L+=uLc*pow(max(dot(N,hv),0.),40.)*2.2;cc*=.7+.6*vn3(vB*60.);}
    #endif
     vec3 o=cc*L*mix(.22,1.,ao)+cc*vec3(1.,.62,.27)*lb*ao;
     /* beira: a névoa engrossa onde o olhar passa rente */float bo=pow(f,2.4);o=mix(o,uNev*1.45+uLc*.10,bo*.50);
     float dd=clamp(d*(.90+.45*bo),0.,.96)*uAl;
     float ff=1.-exp(-length(vW-cameraPosition)*uDens);o=mix(o,uNev,ff*ff*.35+ff*.65);gl_FragColor=vec4(o,dd);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    #endif
    }`});return[faz(1),faz(0)];};
    /* veste uma malha com as duas passadas */
    const veste=(m,[p,c])=>{m.material=c;m.renderOrder=3;m.castShadow=m.receiveShadow=false;const k=m.isSkinnedMesh?new THREE.SkinnedMesh(m.geometry,p):new THREE.Mesh(m.geometry,p);if(m.isSkinnedMesh)k.bind(m.skeleton,m.bindMatrix);k.frustumCulled=false;k.renderOrder=2;k.name='fundo';m.add(k);if(m.isSkinnedMesh){/* filho sem deslocamento: acompanha a malha */k.matrixAutoUpdate=false;}return k;};
    return{figura,LUA,nevoeira,veste};})();
  const S2=(()=>{const{junta}=S0,{figura,nevoeira,veste}=S1;
    const q2=Math.SQRT1_2,PI=Math.PI,{abs,max,min,sin,cos,exp,sqrt}=Math,D0=DO_VAZIO.maoD[1],PD=[D0[0]-q2*.09,D0[1]-q2*.09,D0[2]];
    const TIPOS=['Memória','Eco','Remorso'],ESCALAS=[.93,1.02,1.0];
    const OSSOS={...DO_VAZIO,obj:['maoD',PD]};
    
    /* pano fechado em volta da cintura */
    class Saia extends Capa{constructor(TX,o){const a=o.larg,t=o.topo;super(TX,{...o,osso:'bacia',ba:-9,furos:[],pin:u=>V(sin(u*PI)*o.rx,o.y-.010*cos(u*PI),.004+cos(u*PI)*o.rz)});for(let j=1;j<=this.NY;j++)this.L.push([j*(this.NX+1),j*(this.NX+1)+this.NX,.004,1]);this.roda=(a-t)/2/PI;}
      poe(C){const{NX,NY}=this;this.s=C.g.scale.x;this.prende(C);const c=V(0,0,0);for(const w of this.W)c.addScaledVector(w,1/this.W.length);for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const k=(j*(NX+1)+i)*3,w=this.W[i],d=j/NY,x=w.x-c.x,z=w.z-c.z,l=Math.hypot(x,z)||1,r=l+this.roda*d*this.s+.05*d;this.P[k]=this.Q[k]=c.x+x/l*r;this.P[k+1]=this.Q[k+1]=max((this.solo||0)+.02,w.y-d*this.alt*this.s);this.P[k+2]=this.Q[k+2]=c.z+z/l*r;}for(let i=0;i<160;i++)this.passo(1/120);this.escreve();}}
    /* véu: preso na touca, cai nos ombros; a cabeça também segura */
    class Veu extends Capa{passo(dt){super.passo(dt);const t=this.teto,P=this.P,Q=this.Q;if(t)for(let i=(this.NX+1)*3;i<P.length;i+=3)if(P[i+1]>t){Q[i+1]=P[i+1]=t;}}prende(C){super.prende(C);this.teto=0;const M=C.g.matrixWorld,s=C.g.scale.x,a=C.ponto('cabeca',[0,1.665,.013]).applyMatrix4(M),b=C.ponto('nuca',[0,1.52,-.005]).applyMatrix4(M);this.K.push([a,a.clone().add(V(0,.001,0)),.108*s],[a,b,.085*s]);this.teto=Math.max(...this.W.map(w=>w.y))+.004;return this;}}
    
    const solidos=TX=>{const[aC,aN]=TX.aco,fe=junta(material('fan-ferro',{c:aC,n:aN,e:.21,ganho:1,sat:1,rel:.7,metal:1,env:1}),`{vec3 mk=tp(tC,pt,w3);float ox=n1*.24+n2*.32+n4*.24+mk.g*.35+(1.-vC.y)*.3,br=smoothstep(.52,.36,ox);cc=mix(mix(vec3(.034,.022,.017),vec3(.16,.068,.028),smoothstep(.45,.75,ox)),vec3(.20,.20,.195)*(.6+.5*mk.b)+.10*mk.r,br)*vC.x;gRu=mix(.88,.36,br);gMe=mix(.2,.92,br);gH+=.0009*n4;}`),
      mt=(n,a,o)=>material('fan-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],...o});
      return{solido:fe,cabo:mt('cabo','couro',{e:.22,ganho:.36,sat:.6,rel:1.4,modo:'couro'}),lapide:junta(mt('lapide','pedra',{e:.9,ganho:.26,sat:.35,rel:1.7}),`{float mu=smoothstep(.50,.74,n2*.5+n4*.3+n1*.25);cc=mix(cc,vec3(.060,.072,.034)*(.5+n4),mu*.75);cc=mix(cc,cc*vec3(.35,.32,.28),smoothstep(.0,.9,1.-vC.y)*.6+vE.z*.7);gRu=.92;gH+=.0030*n4+.0016*mn(vB*70.);}`),
        /* chifre raspado da candeia: deixa passar a luz */chifre:new THREE.MeshStandardMaterial({color:0x5a4a30,roughness:.35,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}),pavio:new THREE.MeshStandardMaterial({color:0x14100c,roughness:.9,emissive:0xffa040,emissiveIntensity:0})};};
    
    const fantasma=(TX,M,q,partes,bordas)=>{const C=new Corpo(OSSOS);for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}
      const F=C.F=figura(),fo=TX.gente,tr=TX.sarjaN,G={npele:nevoeira(F,{tom:[[.80,.78,.74],[.78,.75,.70],[.72,.70,.66]][q],foto:fo}),npano:nevoeira(F,{tom:[[.27,.29,.33],[.27,.25,.22],[.15,.15,.16]][q],sarja:tr}),nlenco:nevoeira(F,{tom:[[.60,.60,.57],[.34,.20,.17],[.13,.13,.14]][q],sarja:tr}),nferro:nevoeira(F,{tom:[.42,.44,.46],ferro:1}),nolho:nevoeira(F,{tom:[.05,.05,.055]})};C.G=G;
      const mats={...M,...Object.fromEntries(Object.keys(G).map(k=>[k,G[k][1]]))};C.veste(partes,mats);
      /* névoa não faz sombra; o que ele guarda faz */C.sombra=C.sombra.filter((h,j)=>{const s=/solido|lapide|cabo/.test(C.longe[j].name);if(!s)C.g.remove(h);return s;});
      {let v=0;const k=[0,0],J=[C.malhas,C.longe],n=bordas.length/4;for(const p of partes){const m=p.P.length/3,b=new Float32Array(m*4);for(let i=0;i<m;i++,v++)for(let s=0;s<4;s++)b[i*4+s]=bordas[s*n+v]/32767*3;J[p.l][k[p.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(b,4));}}
      for(const h of[...C.malhas,...C.longe])if(G[h.name])veste(h,G[h.name]);
      C.panos=[];const S={sarja:[TX.sarjaN,TX.sarjaN]},pano=(p,g)=>{veste(p.m,nevoeira(F,{tom:g,sarja:tr,capa:1}));p.voltas=5;C.panos.push(p);return p;};
      if(q===0){pano(new Saia(S,{NX:44,NY:24,alt:1.02,topo:.92,larg:2.25,rx:.142,rz:.126,y:1.045,nome:'fsaia',atrito:.02}),[.23,.25,.29]);pano(new Veu(S,{NX:26,NY:20,alt:.74,topo:.44,larg:.98,osso:'cabeca',ba:-9,furos:[],pin:u=>V(sin(u*2.0)*.105,1.712-.020*u*u,.017-cos(u*2.0)*.120),nome:'fveu',atrito:.004}),[.66,.66,.63]);}
      if(q===2)pano(new Saia(S,{NX:44,NY:24,alt:1.04,topo:.98,larg:2.05,rx:.156,rz:.138,y:1.030,nome:'fhab',atrito:.07}),[.14,.14,.15]);
      C.raiz=V(0,.96,0);C.q=q;return C;};
    /* ---- pose ---- a do Vazio, mais: ob = [balanço x, balanço z] da candeia; ol = [x,y,z,0..1] o guardado fora da mão;
       pd = [ângulo em volta dele, distância, altura da argola, tomba, gira] da lápide */
    function poseF(C,p){delete C.livre.obj;poseV(C,p);C.livre={};const q=C.q;if(q===2){const a=p.pd[0]*PI/180,c=[p.bacia[0],p.bacia[2]];C.livre.obj=V(c[0]+sin(a)*p.pd[1],p.pd[2],c[1]+cos(a)*p.pd[1]);C.gira('obj',eul(p.pd[3]*PI/180,a+PI+p.pd[4]*PI/180,0));return C;}
      if(q===0)C.gira('obj',eul(p.ob[0]*PI/180,0,p.ob[1]*PI/180));if(p.ol[3]>.001){const m=C.junta('obj'),R=C.rotDe('obj').clone();C.livre.obj=m.lerp(V(p.ol[0],p.ol[1],p.ol[2]),p.ol[3]);if(q===1)C.gira('obj',R.slerp(leva(V(0,0,1),V(-q2,-q2,0),V(.05,-1,.08).normalize(),V(1,.05,0)),p.ol[3]));}
      else{const[pa,o]=C.def.obj,k=C.def[pa][1];C.osso.obj.position.set(o[0]-k[0],o[1]-k[1],o[2]-k[2]);}return C;}
    /* ---- as próprias poses, atrasadas ---- guarda as matrizes dos ossos em espaço de mundo e desenha o corpo de antes */
    class Ecos{constructor(C,cena,TX,ats){const N=this.N=C.nomes.length*16;this.C=C;this.H=[];this.ats=ats;this.k={value:1};this.L=ats.map((at,i)=>{const e=new THREE.Skeleton(C.esq.bones,C.esq.boneInverses);e.boneMatrices=new Float32Array(Math.max(N,16*Math.ceil(C.nomes.length)));e.update=()=>{if(e.boneTexture)e.boneTexture.needsUpdate=true;};const al={value:0},F={...C.F,uDe:{value:.5},uAl:al,uRa:{value:new THREE.Vector4(0,-9,0,0)},uOr:{value:new THREE.Vector3()},uPe:{value:.62}},g=new THREE.Group(),G={npele:nevoeira(F,{tom:[.60,.60,.60],foto:TX.gente}),npano:nevoeira(F,{tom:[.34,.35,.37],sarja:TX.sarjaN}),nlenco:nevoeira(F,{tom:[.40,.38,.38],sarja:TX.sarjaN}),nferro:nevoeira(F,{tom:[.42,.44,.46],ferro:1})};
        for(const m of C.malhas){const h=new THREE.SkinnedMesh(m.geometry,G[m.name]?G[m.name][1]:G.nferro[1]);h.bind(e,new THREE.Matrix4());h.frustumCulled=false;g.add(h);veste(h,G[m.name]||G.nferro).renderOrder=3.2;h.renderOrder=3.4;}cena.add(g);return{e,g,F,al,at};});}
      limpa(){this.H=[];}
      /* t = relógio da cena */
      grava(t){const e=this.C.esq;e.update();this.H.push([t,e.boneMatrices.slice(),this.C.g.position.clone()]);while(this.H.length>2&&this.H[1][0]<t-1.6)this.H.shift();}
      poe(t,f){this.L.forEach((l,i)=>{const q=t-l.at;let h=null;for(let j=this.H.length-1;j>=0;j--)if(this.H[j][0]<=q){h=this.H[j];break;}l.g.visible=!!h&&f>.01;if(!h)return;l.e.boneMatrices.set(h[1].subarray(0,l.e.boneMatrices.length));l.F.uOr.value.copy(h[2]);const E=this.C.esq.boneMatrices,k=['cabeca','maoD','peito'].reduce((s,n)=>{const o=this.C.def[n][1],w=B=>[0,1,2].map(r=>{const j=this.C.ids[n]*16;return B[j+r]*o[0]+B[j+4+r]*o[1]+B[j+8+r]*o[2]+B[j+12+r];}),a=w(h[1]),b=w(E);return max(s,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])*(n==='maoD'?.6:1));},0);l.al.value=f*[.62,.38][i]*ss(.10,.34,k);l.F.uSo.value=0;l.g.updateMatrixWorld(true);});}}
    /* corrente entre as mãos e a argola: folga vira barriga, e a barriga encosta no chão */
    class Corrente{constructor(M,n=30,L=1.36){this.n=n;this.L=L;const g=new THREE.TorusGeometry(.0185,.0048,7,14);g.scale(1.45,1,1);const k=g.attributes.position.count,C=new Float32Array(k*4);for(let i=0;i<k;i++)C.set([1,1,0,1],i*4);g.setAttribute('aC',new THREE.BufferAttribute(C,4));this.m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x3a2c22,roughness:.6,metalness:.75}),n);this.m.castShadow=true;this.m.frustumCulled=false;}
      poe(a,b,chao,solta=0){const L=this.L,d=min(a.distanceTo(b),L*.999),sag=sqrt(3*d*(L-d)/8)+.0,P=[],m=new THREE.Matrix4(),q=new THREE.Quaternion(),q90=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),PI/2),e=V(1,1,1);for(let i=0;i<=80;i++){const t=i/80,p=a.clone().lerp(b,t);p.y-=4*sag*t*(1-t);p.y=mix(p.y,.02,solta*ss(0,.5,1-t*.4));p.y=max(p.y,chao(p.x,p.z)+.018);P.push(p);}let l=[0];for(let i=1;i<P.length;i++)l.push(l[i-1]+P[i].distanceTo(P[i-1]));const T=l[80];let j=0;for(let i=0;i<this.n;i++){const s=(i+.5)/this.n*T;while(j<79&&l[j+1]<s)j++;const u=(s-l[j])/(l[j+1]-l[j]||1),p=P[j].clone().lerp(P[j+1],u),x=P[min(80,j+1)].clone().sub(P[j]).normalize();q.setFromUnitVectors(V(1,0,0),x);if(i%2)q.multiply(q90);this.m.setMatrixAt(i,m.compose(p,q,e));}this.m.instanceMatrix.needsUpdate=true;}}
    return{OSSOS,ESCALAS,TIPOS,solidos,fantasma,poseF,Ecos,Corrente};})();
  const S3=(()=>{
    /* Memória, Eco e Remorso. Segundos, metros no corpo de 1,78 m, graus.
       Cada um tem um gesto que se repete sem fim, um golpe de quem não quer ser interrompido e uma despedida quando recebe de volta o que perdeu.
       de = densidade da névoa; so = quanto já se desfez; ra = rasgo do corte [altura, raio]; el = força dos ecos; li = chama da candeia; co = corrente solta */
    
    const PI=Math.PI,{sin,cos,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
    const mov=(base,ks)=>{let a=base;return ks.map(([t,d])=>{a={...a,...d};return[t,a];});},soma=(a,b)=>a.map((v,i)=>v+(b[i]||0));
    const NV={de:[.62],so:[0],ra:[1.1,0],el:[0],li:[0],co:[0],ob:[0,0],ol:[0,0,0,0],pd:[180,1.1,.12,-80,0],boca:[2,0],garra:[18],joelhoE:[0,0,0],joelhoD:[0,0,0]};
    /* ===== Memória ===== espera na beira da estrada alguém que não voltou */
    const M0={...NV,bacia:[0,.945,0],rb:[2,4,0],lomba:[4,0,1],peito:[6,0,1],nuca:[6,0,0],cabeca:[10,-4,3],peE:[.10,0,.05,10,0],peD:[-.10,0,-.05,-10,0],maoD:[-.27,.98,.20],lam:[.45,.0,.9],poloD:[-.7,-.3,-.8],maoE:[-.02,1.17,.26],face:[.2,.5,.8],poloE:[.8,-.7,-.2]};
    const ALTO={bacia:[-.01,.955,.05],rb:[4,8,-1],lomba:[2,2,-1],peito:[0,6,-1],nuca:[-6,-4,0],cabeca:[-6,-6,-2],maoD:[-.27,1.50,.46],lam:[1,.05,-.05],poloD:[-.8,-.9,-.1],maoE:[.17,1.24,.27],boca:[6,0]};
    const espera=mov(M0,[[0,{}],[1.1,{cabeca:[14,-2,4],bacia:[0,.940,0]}],[1.7,{cabeca:[-2,0,0],nuca:[0,0,0]}],[2.7,ALTO],[3.6,{cabeca:[-8,-26,-3],nuca:[-6,-14,0],peito:[0,-4,-1],ob:[4,-5]}],[4.8,{cabeca:[-8,24,1],nuca:[-6,14,0],peito:[-1,14,-1],maoD:[-.20,1.52,.50],ob:[-3,4]}],[5.6,{cabeca:[-12,10,0],nuca:[-8,4,0],boca:[20,0],bacia:[0,.965,.10],rb:[6,8,-1]}],[6.3,{boca:[24,0]}],[7.0,{boca:[4,0]}],[8.4,{...M0,cabeca:[20,0,6],nuca:[12,0,2],peito:[12,0,2],bacia:[0,.925,-.01]}],[9.6,{}],[10.4,M0]]);
    /* confunde você com quem espera: ergue a candeia, abre o braço e passa por dentro */
    const atravessa=mov(M0,[[0,{}],[.30,{...ALTO,maoD:[-.36,1.46,.32],cabeca:[-10,0,0],nuca:[-8,0,0],peito:[-4,0,0],boca:[14,0],de:[.72]}],[.62,{lam:[.9,.1,.3],bacia:[0,.93,-.14],rb:[-4,-8,0],lomba:[-6,0,0],peito:[-10,-8,0],maoD:[-.48,1.60,-.02],maoE:[.46,1.38,.14],face:[.7,.2,.7],boca:[34,0],garra:[-10],de:[.92],ob:[14,0]}],[.80,{bacia:[0,.93,-.18],boca:[42,0]}],[.94,{bacia:[0,.90,.55],rb:[20,0,0],lomba:[12,0,0],peito:[10,0,0],nuca:[-14,0,0],cabeca:[-18,0,0],maoD:[-.40,1.44,1.05],maoE:[.32,1.40,1.12],ob:[-30,0],peD:[-.10,.05,.2,-10,30],peE:[.10,.05,.5,10,20]}],[1.14,{bacia:[0,.92,1.75],maoD:[-.36,1.40,2.25],maoE:[.24,1.36,2.30],de:[.80],peD:[-.10,.05,1.2,-10,30],peE:[.10,.05,1.6,10,20]}],[1.42,{bacia:[0,.93,3.0],rb:[14,0,0],lomba:[8,0,0],peito:[8,0,0],maoD:[-.36,1.22,3.4],maoE:[.26,1.20,3.4],de:[.40],so:[.30],boca:[20,0],ob:[-10,0],peD:[-.10,.03,2.6,-10,20],peE:[.10,.03,2.9,10,10]}],
      [1.90,{bacia:[0,.93,3.35],rb:[6,0,0],peito:[12,0,0],nuca:[10,0,0],cabeca:[18,0,4],maoD:[-.28,.96,3.55],maoE:[.0,1.16,3.60],de:[.30],so:[.42],boca:[4,0],ob:[8,0],peD:[-.10,0,3.3,-10,0],peE:[.10,0,3.4,10,0]}],[2.70,{...M0,bacia:[0,.945,3.4],maoD:[-.27,.90,3.6],maoE:[-.02,1.17,3.66],peD:[-.10,0,3.35,-10,0],peE:[.10,0,3.45,10,0],de:[.62],so:[0]}]]);
    /* a chama volta: ela enfim baixa a luz, deixa na beira da estrada e vai embora */
    const devolveM=mov(M0,[[0,{}],[.7,{maoD:[-.12,1.16,.36],cabeca:[16,-8,2],nuca:[10,-4,0],maoE:[.12,1.06,.34]}],[1.0,{li:[0]}],[1.5,{li:[1],cabeca:[12,-8,2]}],[2.4,{bacia:[0,.955,0],peito:[0,0,0],lomba:[0,0,0],cabeca:[4,-6,0],nuca:[2,-2,0]}],[3.2,{maoD:[-.10,1.20,.40],cabeca:[-6,2,0],nuca:[-4,0,0],boca:[6,0]}],[4.2,{bacia:[.0,.50,.08],rb:[30,0,0],lomba:[18,0,0],peito:[16,0,0],maoD:[-.16,.50,.52],maoE:[.14,.62,.44],cabeca:[14,-4,0],boca:[2,0],peD:[-.12,.03,-.22,-10,40]}],[4.55,{maoD:[-.16,.43,.54],ol:[-.17,.385,.60,0]}],[4.62,{ol:[-.17,.385,.60,1]}],[5.5,{bacia:[0,.955,-.02],rb:[0,0,0],lomba:[-2,0,0],peito:[-4,0,0],nuca:[-8,0,0],cabeca:[-12,0,0],maoD:[-.16,1.0,.22],maoE:[.14,1.0,.22],peD:[-.10,0,-.05,-10,0],garra:[4]}],[6.2,{so:[.05]}],[8.4,{so:[1.05],de:[.5],cabeca:[-20,0,0],bacia:[0,1.02,-.04]}],[9.4,{}]]);
    const danoM=mov(M0,[[0,{}],[.18,{}],[.24,{ra:[1.18,.02]}],[.34,{ra:[1.18,.34],rb:[-6,-14,4],peito:[-6,-10,6],cabeca:[4,18,-10],boca:[26,0],bacia:[.05,.94,-.08],maoD:[-.42,1.02,.02],ob:[-18,14],de:[.52]}],[.70,{ra:[1.18,.26],bacia:[.03,.94,-.16],ob:[14,-10]}],[1.20,{ra:[1.18,.02],boca:[4,0],ob:[-6,4]}],[1.26,{ra:[1.18,0]}],[1.8,{...M0,bacia:[0,.945,-.12]}]]);
    /* ===== Eco ===== os últimos dez segundos de uma batalha */
    const E0={...NV,de:[.66],pd:[0,0,0,0,0],bacia:[0,.875,-.02],rb:[7,-22,1],lomba:[6,0,0],peito:[8,-4,0],nuca:[-4,12,0],cabeca:[-4,14,0],peE:[.15,0,.20,8,0],peD:[-.17,0,-.22,-44,0],maoD:[-.27,1.08,.34],lam:[.10,.78,.62],poloD:[-.8,-.5,-.4],maoE:[.24,1.10,.40],face:[.6,.2,.7],poloE:[.8,-.7,-.2],garra:[30],el:[.55]};
    const SOBE={bacia:[-.01,.905,-.08],rb:[-2,-34,-2],lomba:[-4,-6,0],peito:[-6,-14,-2],nuca:[4,20,0],cabeca:[2,24,0],maoD:[-.26,1.66,-.06],lam:[.12,.42,-.90],poloD:[-1,.1,.0],maoE:[.30,1.30,.40]},DESCE=d=>({bacia:[.02,.80,.26+d],rb:[20,14,1],lomba:[14,6,0],peito:[14,12,0],nuca:[-14,-14,0],cabeca:[-16,-14,0],maoD:[.02,.80,.86+d],lam:[.10,-.42,.90],poloD:[-1,-.2,-.1],maoE:[.40,.98,.18+d]});
    const VOLTA=d=>({bacia:[-.01,.83,.20+d],rb:[8,-36,0],lomba:[4,-8,0],peito:[2,-16,0],nuca:[-6,24,0],cabeca:[-6,30,0],maoD:[-.62,1.32,.34+d],lam:[-.72,.34,.60],poloD:[-.6,-.8,-.3],maoE:[.30,1.12,.42+d]});
    const DE=(p,d)=>{const q={...p};for(const c of['bacia','peE','peD','maoD','maoE'])q[c]=[p[c][0],p[c][1],p[c][2]+d,...p[c].slice(3)];return q;};
    const batalha=mov(E0,[[0,{so:[.5],de:[.4]}],[.5,{so:[0],de:[.66]}],[1.0,{}],[1.7,SOBE],[1.9,{}],[2.08,{...DESCE(.1),peE:[.15,0,.56,8,0]}],[2.25,{maoD:[.05,.76,.92]}],[2.62,{maoD:[.24,1.16,.52],lam:[.74,.10,.62],rb:[8,24,0],peito:[8,24,0],bacia:[.02,.84,.26]}],[2.80,{...VOLTA(.2),peD:[-.17,0,.02,-44,0]}],[3.05,{maoD:[-.66,1.36,.44]}],[3.7,{...DE(E0,.2),peE:[.15,0,.56,8,0],peD:[-.17,0,.02,-44,0]}],
      /* o golpe que ele nunca viu */[4.05,{}],[4.15,{rb:[-10,6,6],lomba:[14,0,4],peito:[24,8,6],nuca:[10,-6,-4],cabeca:[22,-10,-8],bacia:[.03,.84,.04],maoE:[.08,1.10,.28],boca:[34,0],ra:[1.16,.05]}],[4.45,{ra:[1.16,.13],bacia:[.02,.80,.02],maoD:[-.34,.86,.44],lam:[-.1,-.5,.86]}],[5.3,{cabeca:[34,-4,-4],maoE:[.04,1.16,.26],boca:[14,0]}],[6.3,{bacia:[0,.56,.10],rb:[10,0,2],peE:[.16,0,.50,8,0],peD:[-.17,.05,-.32,-20,56],joelhoD:[0,-.4,0],maoD:[-.32,.64,.52],lam:[0,-.70,.70],lomba:[16,0,2],peito:[24,0,4]}],[7.3,{cabeca:[-14,0,0],nuca:[-6,0,0],so:[.10]}],[8.6,{so:[.95],de:[.5],cabeca:[-18,6,0]}],[9.2,{so:[1.1]}]]);
    /* um corte de cima; os ecos dão o mesmo corte de novo, no mesmo lugar, duas vezes */
    const golpeE=mov(E0,[[0,{el:[.6]}],[.42,{...SOBE,de:[.86],el:[.9]}],[.66,{maoD:[-.26,1.70,-.10],bacia:[-.01,.91,-.10]}],[.76,{maoD:[-.18,1.62,.30],lam:[.10,.80,.58],bacia:[0,.87,.12],peE:[.15,.05,.44,8,-4]}],[.86,{...DESCE(.30),peE:[.15,0,.72,8,0],el:[1]}],[.98,{maoD:[.06,.74,1.20],bacia:[.02,.785,.60]}],[1.30,{rb:[14,8,1]}],[1.95,{...DE(E0,.42),peE:[.15,0,.72,8,0],peD:[-.17,.03,.05,-44,10],el:[.9],de:[.70]}],[2.15,{peD:[-.17,0,.20,-44,0]}],[2.6,{el:[.6],de:[.66]}]]);
    const danoE=mov(E0,[[0,{}],[.18,{}],[.24,{ra:[1.22,.02]}],[.34,{ra:[1.22,.36],rb:[-4,-32,5],peito:[-4,-16,8],cabeca:[6,28,-12],bacia:[.05,.86,-.10],maoD:[-.44,1.0,.16],de:[.5],el:[1]}],[.6,{peD:[-.17,0,-.40,-44,0],bacia:[.04,.85,-.22],maoD:[-.40,1.0,.02]}],[1.1,{ra:[1.22,.10],peE:[.15,0,.02,8,0]}],[1.3,{ra:[1.22,0]}],[1.8,{...DE(E0,-.18),de:[.66],el:[.55]}]]);
    /* finca a espada, abaixa a cabeça: a batalha acabou */
    const devolveE=mov(E0,[[0,{}],[.8,{...E0,bacia:[0,.93,0],rb:[2,-6,0],peito:[4,0,0],nuca:[4,0,0],cabeca:[8,2,0],maoD:[-.18,1.02,.40],lam:[.05,.9,.4],el:[.4]}],[1.7,{maoD:[-.06,1.26,.40],lam:[.02,-.99,.10],poloD:[-1,.1,-.2],maoE:[.08,1.22,.38],face:[-.3,.2,.9],garra:[60],cabeca:[14,0,0],el:[.2]}],[2.3,{maoD:[-.05,1.34,.42],maoE:[.07,1.30,.40]}],[2.55,{maoD:[-.05,.72,.46],maoE:[.07,.72,.44],bacia:[0,.60,.05],rb:[16,0,0],lomba:[12,0,0],peito:[12,0,0],peD:[-.16,.05,-.42,-14,56],joelhoD:[0,-.4,0],peE:[.15,0,.26,8,0],ol:[-.045,.62,.52,0],el:[0]}],[2.65,{ol:[-.045,.62,.52,1]}],[3.6,{cabeca:[34,0,0],nuca:[18,0,0]}],[5.0,{}],[5.8,{cabeca:[-10,0,0],nuca:[-4,0,0],peito:[2,0,0],lomba:[4,0,0],rb:[4,0,0]}],[6.4,{so:[.05]}],[8.4,{so:[1.1],de:[.5]}],[9.2,{}]]);
    /* ===== Remorso ===== de joelhos, bate no peito; quando anda, arrasta a lápide de quem deixou morrer */
    const JO={bacia:[0,.475,0],rb:[14,0,2],lomba:[16,0,0],peito:[20,0,2],nuca:[14,0,2],cabeca:[22,0,4],peD:[-.17,.06,-.50,-14,64],peE:[.16,.06,-.46,8,64],joelhoE:[0,-.4,0],joelhoD:[0,-.4,0]};
    const R0={...NV,de:[.70],...JO,maoD:[-.20,.62,.36],lam:[.5,-.2,.8],poloD:[-.8,-.3,-.6],maoE:[.17,.60,.36],face:[.3,.4,.8],poloE:[.8,-.3,-.6],garra:[60],pd:[172,1.02,.115,-84,12]};
    const pena=mov(R0,[[0,{}],[.9,{maoD:[-.36,.98,.30],lam:[.5,.6,.5],peito:[12,-6,2],cabeca:[14,0,4]}],[1.05,{maoD:[-.03,.97,.30],peito:[22,4,2],cabeca:[26,0,4],nuca:[16,0,2]}],[1.35,{}],[1.9,{maoD:[-.36,.98,.30],peito:[12,-6,2],cabeca:[14,0,4]}],[2.05,{maoD:[-.03,.97,.30],peito:[22,4,2],cabeca:[26,0,4]}],[2.4,{}],[2.95,{maoD:[-.38,1.0,.28],peito:[8,-8,2],cabeca:[8,0,4]}],[3.10,{maoD:[-.02,.97,.30],peito:[26,5,2],cabeca:[32,0,4]}],[4.0,{maoD:[-.12,.70,.36]}],[5.0,{rb:[48,0,2],lomba:[22,0,0],peito:[22,0,0],nuca:[4,0,0],cabeca:[10,0,2],bacia:[0,.46,-.06],maoD:[-.18,.08,.62],lam:[.3,0,1],maoE:[.20,.08,.62],garra:[0]}],[6.6,{cabeca:[20,0,2],bacia:[0,.45,-.07]}],[7.8,R0]]);
    /* de pé, curvado, corrente por cima do ombro: o peso anda aos trancos */
    const RP={...R0,bacia:[.02,.84,.04],rb:[22,0,2],lomba:[18,0,0],peito:[16,6,2],nuca:[6,0,0],cabeca:[10,-4,3],peE:[.12,0,.16,8,0],peD:[-.13,0,-.20,-20,0],joelhoE:[0,0,0],joelhoD:[0,0,0],maoD:[-.10,1.16,.44],lam:[.9,.1,.2],poloD:[-.7,-.8,.1],maoE:[.12,1.10,.42],face:[.2,.3,.9],poloE:[.8,-.8,.1],pd:[176,1.25,.13,-76,6]};
    const V0=.62,CI=1.7;const arrasta=t=>{const f=t/CI,L=V0*CI,zb=V0*t,pe=(fa,x,g)=>{const u=f+fa,n=Math.floor(u),r=u-n,ap=.62;if(r<ap)return[x,0,L*(n-fa+ap/2),g,24*ss(.7,1,r/ap)];const q=(r-ap)/(1-ap),z0=(n-fa)*L+L*ap*.5;return[x,.05*sin(PI*q),mix(z0,z0+L,ss(0,1,q)),g,mix(24,0,ss(0,.8,q))];},c=cos(2*PI*f-1.9),s=sin(4*PI*f),p={...RP};p.peE=pe(0,.12,8);p.peD=pe(.5,-.12,-14);p.bacia=[-.03*c,.835+.018*s,zb+.05*s*.5];p.rb=soma(RP.rb,[3*s,-6*c,-3*c]);p.peito=soma(RP.peito,[3*s,7*c,3*c]);p.cabeca=soma(RP.cabeca,[4*s,-3*c,2*c]);for(const m of['maoD','maoE'])p[m]=[RP[m][0]-.03*c,RP[m][1]+.02*s,RP[m][2]+zb+.03*s];
      /* a pedra só anda no meio do passo */const u=2*f,n=Math.floor(u),r=u-n,za=(n+ss(.35,.80,r))*L/2;p.pd=[176+5*sin(f*2.2),1.28-(za-zb)-.02,.125+.02*Math.exp(-(((r-.6)/.08)**2)),-78,8*sin(f*1.7)];const D=CI*4;p.so=[max(1-ss(0,.9,t),ss(D-1,D,t))*.9];return p;};
    /* gira a lápide na corrente, na altura do joelho, e ela arranca o chão no fim */
    const giraR=mov(RP,[[0,{}],[.35,{rb:[16,-24,2],peito:[10,-24,0],nuca:[0,20,0],cabeca:[4,26,0],maoD:[-.42,.92,.10],maoE:[-.22,.92,.24],pd:[190,1.12,.14,-76,6],de:[.84]}],[.80,{bacia:[-.04,.83,-.06],rb:[10,-46,0],lomba:[8,-12,0],peito:[6,-28,0],nuca:[-2,30,0],cabeca:[0,38,0],maoD:[-.50,.94,-.14],maoE:[-.38,.96,.10],pd:[215,1.10,.17,-70,0],de:[.92],peD:[-.18,0,-.26,-50,0]}],[1.00,{pd:[205,1.18,.26,-50,0],bacia:[-.03,.82,-.02]}],[1.12,{rb:[12,-14,0],peito:[8,-8,0],nuca:[-4,8,0],cabeca:[-4,10,0],maoD:[-.40,1.00,.44],maoE:[-.20,1.02,.50],pd:[262,1.55,.62,-30,30]}],[1.22,{rb:[12,16,0],peito:[8,14,0],nuca:[-4,-10,0],cabeca:[-4,-12,0],maoD:[-.02,1.04,.60],maoE:[.12,1.04,.58],pd:[345,1.72,.82,-15,60],bacia:[0,.82,.08],peE:[.16,0,.30,20,0]}],[1.32,{rb:[14,44,0],peito:[10,26,0],nuca:[-4,-22,0],cabeca:[-4,-24,0],maoD:[.34,1.0,.46],maoE:[.48,1.0,.32],pd:[415,1.66,.62,-30,90]}],[1.46,{pd:[446,1.52,.20,-70,110],rb:[22,54,0],bacia:[.05,.76,.08]}],[1.56,{pd:[452,1.50,.13,-84,116]}],[1.9,{maoD:[.36,.84,.42],maoE:[.50,.82,.28],cabeca:[14,-12,0],de:[.72]}],[3.1,{...RP,pd:[452,1.45,.12,-84,116]}]]);
    const danoR=mov(RP,[[0,{}],[.18,{}],[.24,{ra:[1.18,.02]}],[.34,{ra:[1.18,.36],rb:[14,-12,4],peito:[6,-8,6],cabeca:[2,16,-8],bacia:[.05,.83,-.02],de:[.52]}],[.8,{ra:[1.18,.26]}],[1.25,{ra:[1.18,.02]}],[1.3,{ra:[1.18,0]}],[1.8,RP]]);
    /* a corrente solta. ele fica de pé pela primeira vez, e a lápide também */
    const devolveR=mov(R0,[[0,{}],[.9,{cabeca:[8,0,2],nuca:[4,0,0]}],[1.4,{co:[0]}],[1.8,{co:[1],maoD:[-.30,.56,.40],maoE:[.28,.56,.40],garra:[0],cabeca:[2,0,0]}],[2.6,{pd:[176,1.10,.12,-84,0]}],[4.2,{bacia:[0,.90,.05],rb:[6,0,0],lomba:[4,0,0],peito:[4,0,0],nuca:[4,0,0],cabeca:[8,0,0],peE:[.11,0,.10,8,0],peD:[-.12,0,-.06,-10,0],joelhoE:[0,0,0],joelhoD:[0,0,0],maoD:[-.30,.90,.22],maoE:[.30,.90,.22],lam:[.2,-.2,1],pd:[178,1.02,.50,-10,0]}],[4.6,{pd:[180,1.00,.545,0,0]}],[5.6,{bacia:[0,.955,.04],rb:[-2,0,0],lomba:[-4,0,0],peito:[-6,0,0],nuca:[-10,0,0],cabeca:[-20,0,0],maoD:[-.40,.98,.20],maoE:[.40,.98,.20]}],[6.4,{so:[.05]}],[8.6,{so:[1.1],de:[.5]}],[9.4,{}]]);
    /* vida por cima das chaves: boiar, tremer de frio, a barra da candeia */
    const vive=(p,t,q)=>{const a=sin(t*1.1+q),b=sin(t*.73+1);return{...p,bacia:soma(p.bacia,[.006*a,q===2?0:.010*b,.004*b]),peito:soma(p.peito,[.9*b,.8*a,0]),cabeca:soma(p.cabeca,[.8*a,1.0*b,.6*a]),ob:[p.ob[0]+2.6*sin(t*2.7),p.ob[1]+2.0*sin(t*2.2+1)],de:[p.de[0]*(1+.05*sin(t*1.9)+.03*sin(t*4.3))]};};
    const K=(k,q)=>t=>vive(amostra(k,min(t,k[k.length-1][0])),t,q);
    /* fases: [aviso até, ativo até, recuperação até]. cena: quem fica em cena */
    const MOV={
      todos:{n:'Os três, cada um na sua pena',dur:44,laco:1,todos:1,cd:'todos'},
      m_espera:{q:0,n:'Espera na estrada',dur:10.4,laco:1,f:K(espera,0)},
      m_golpe:{q:0,n:'Atravessa você',dur:2.7,fases:[.80,1.30,2.7],alvo:1.85,f:K(atravessa,0)},
      m_dano:{q:0,n:'A lâmina rasga a névoa',dur:1.8,golpe:.20,f:K(danoM,0)},
      m_devolve:{q:0,n:'Devolver a chama',dur:9.4,f:K(devolveM,0)},
      e_batalha:{q:1,n:'Os últimos golpes',dur:9.2,laco:1,f:K(batalha,1)},
      e_golpe:{q:1,n:'Corta, e os ecos repetem',dur:2.6,fases:[.76,.94,2.6],ecos:[.46,.92],alvo:1.80,f:K(golpeE,1)},
      e_dano:{q:1,n:'A lâmina rasga a névoa',dur:1.8,golpe:.20,f:K(danoE,1)},
      e_devolve:{q:1,n:'Fincar a espada',dur:9.2,f:K(devolveE,1)},
      r_pena:{q:2,n:'Bate no peito',dur:7.8,laco:1,f:K(pena,2)},
      r_arrasta:{q:2,n:'Arrasta a lápide',dur:CI*4,laco:1,f:arrasta,desloca:1},
      r_golpe:{q:2,n:'Gira a lápide na corrente',dur:3.1,fases:[1.05,1.50,3.1],alvo:1.75,bate:[1.52],f:K(giraR,2)},
      r_dano:{q:2,n:'A lâmina rasga a névoa',dur:1.8,golpe:.20,f:K(danoR,2)},
      r_devolve:{q:2,n:'Quebrar a corrente',dur:9.4,f:K(devolveR,2),bate:[4.6]}};
    const LACO=[MOV.m_espera,MOV.e_batalha,MOV.r_pena];
    return{MOV,M0,E0,R0};})();
  V8.fantasma={...S1,...S2,...S3,U,material};
}
