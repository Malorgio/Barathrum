/* ---------- O CONTA-OLHOS E O QUE PUXA: O CORPO E O MOVIMENTO ----------
   Gerado por ferramentas/par.py a partir de previas/inimigos/par. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;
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
  const S1=(()=>{const{junta}=S0;
    /* Superfícies do Conta-Olhos e do Que Puxa. O olho seco é só dele: um InstancedMesh por criatura. */
    
    const materias=TX=>{const mt=(n,o)=>material('par-'+n,o),cou={c:TX['couro-c'],n:TX['couro-n'],ganho:1,sat:0};
      /* pele sem sol: cinza de cera, osso claro por baixo, sangue parado nos vãos */
      const pele=(n,a,b,luto)=>junta(mt(n,{...cou,e:.26,rel:.50}),`{float fi=mn(vB*vec3(80.,9.,80.)),po=mn(vB*230.),ma=smoothstep(.42,.70,n1*.3+n2*.4+n3*.3),vv=1.-vC.y;cc=mix(${a},${b},lu*1.4+.35*n4);cc=mix(cc,cc*vec3(.66,.56,.56),ma*.55);
        cc=mix(cc,cc*vec3(.46,.34,.36),smoothstep(.20,.75,vv)*.85);cc*=mix(1.10,.86,fi*.8);float ve=min(abs(mn(vB*vec3(15.,6.,15.)+3.)-.5),abs(mn(vB*vec3(33.,13.,33.)+9.)-.5)*1.7),vei=smoothstep(.10,.0,ve)*smoothstep(.42,.70,n2);vei*=vei;cc=mix(cc,cc*vec3(.52,.52,.62),vei*.42);gH+=vei*.0006+.0014*fi+.0005*po+.0010*n4;
        gRu=mix(.44,.72,lu+.3*n4);/* sujeira velha, em manchas e escorridos */float su=smoothstep(.50,.72,n2*.65+mn(vB*vec3(26.,3.5,26.)+7.)*.35);cc=mix(cc,cc*vec3(.46,.39,.32),su*.62);gRu=mix(gRu,.80,su*.6);${luto}}`);
      const M={
        conta:pele('conta','vec3(.150,.142,.122)','vec3(.285,.270,.235)','/* os dedos e a beira das varas são gastos e escuros de mexer */float de=smoothstep(.95,.55,vB.y)*step(.28,abs(vB.x));cc=mix(cc,vec3(.070,.060,.052)*(.6+.8*n4),de*.62);gRu=mix(gRu,.38,de*.6);float pe=smoothstep(.30,.02,vB.y+(n2-.5)*.2)*step(abs(vB.x),.30);cc=mix(cc,vec3(.045,.036,.026)*(.5+n4),pe*.85);'),
        puxa:pele('puxa','vec3(.140,.116,.094)','vec3(.262,.218,.176)','/* calo e carne viva no ombro da corda; lama até o joelho */float ca2=smoothstep(.20,.05,length((vB-vec3(-.16,1.66,.16))*vec3(1.,1.,.75)));cc=mix(cc,mix(vec3(.080,.022,.018),vec3(.170,.066,.046),n4),ca2*(.20+.65*smoothstep(.35,.65,n2)));gRu=mix(gRu,.30,ca2);gH+=ca2*.002*n4;float ba=smoothstep(.62,.06,vB.y+(n2-.5)*.5);cc=mix(cc,vec3(.040,.031,.022)*(.45+.6*n4+.4*mn(vB*140.)),ba*.92);gRu=mix(gRu,mix(.25,.70,n2),ba);'),
        /* o preso: pele de porão, cinza azulada; onde o ferro encosta ela é ferida velha, e a ferrugem escorre dela */preso:pele('preso','vec3(.118,.118,.112)','vec3(.250,.246,.228)','float fe=1.;{float yy=smoothstep(1.16,1.24,vB.y)*smoothstep(1.62,1.54,vB.y)*smoothstep(.22,.27,vB.z);vec2 bb=abs(abs(vec2(vB.x))-vec2(.095,.285));float b2=min(bb.x,bb.y);fe=yy*smoothstep(.046,.014,b2+(n2-.5)*.04);}{float ca3=length((vB-vec3(0.,1.64,.215))*vec3(1.,1.,1.));fe=max(fe,smoothstep(.135,.095,ca3+(n2-.5)*.05)*step(.10,vB.z));}{float al=abs(vB.y-.752);fe=max(fe,smoothstep(.060,.022,al+(n2-.5)*.04)*step(.24,abs(vB.x))*step(vB.y,.95));}cc=mix(cc,mix(vec3(.070,.020,.018),vec3(.150,.060,.044),n4),fe*.80);gRu=mix(gRu,.30,fe*.7);float es=smoothstep(.55,.75,mn(vB*vec3(34.,2.6,34.)+3.))*smoothstep(1.50,1.30,vB.y)*smoothstep(1.0,1.2,vB.y);cc=mix(cc,vec3(.085,.050,.034),es*.55);float ba=smoothstep(.55,.03,vB.y+(n2-.5)*.5)*step(abs(vB.x),.30);cc=mix(cc,vec3(.034,.030,.026)*(.5+.6*n4),ba*.88);float de=smoothstep(.70,.50,vB.y)*step(.24,abs(vB.x));cc=mix(cc,vec3(.060,.046,.040)*(.6+.8*n4),de*.66);'),
        elo:pele('elo','vec3(.135,.115,.098)','vec3(.270,.232,.190)','float co=smoothstep(.25,.9,ca);cc=mix(cc,vec3(.030,.018,.014),co);float lm=smoothstep(.45,.62,n2*.6+n1*.4);cc=mix(cc,vec3(.050,.040,.030)*(.5+n4),lm*.60);')};
      const osso=junta(mt('osso',{...cou,e:.2,rel:.25}),'{float r=mn(vB*vec3(60.,60.,20.));cc=mix(vec3(.235,.200,.140),vec3(.520,.465,.350),n4*.5+r*.5);cc=mix(cc,cc*vec3(.40,.32,.24),smoothstep(.2,.8,1.-vC.y)*.8+smoothstep(.55,.75,n2)*.4);gRu=.34;gH+=.0004*r;}');
      /* ferro de porão: preto na forja, ferrugem castanha onde a mão não passa, gasto claro onde passa */
      const ferro=junta(mt('ferro',{...cou,e:.22,rel:.55}),'{float f1=smoothstep(.40,.66,n1*.35+n2*.40+n4*.25),pi=mn(vB*vec3(47.)),ga=smoothstep(.55,.80,mn(vB*vec3(26.,9.,26.)));cc=mix(vec3(.052,.050,.050),mix(vec3(.058,.040,.031),vec3(.098,.066,.048),n4),f1*.85);cc=mix(cc,vec3(.170,.165,.158),ga*(1.-f1)*.6);cc*=.86+.28*pi;gRu=mix(.42,.88,f1);gH+=.0005*pi*f1+.0008*n2;}');
      const pano=(n,c)=>junta(mt(n,{c:TX['feltro-c'],n:TX['feltro-n'],e:.5,ganho:1,sat:0,rel:1.1}),`{cc=${c}*(.45+lu*1.6);cc*=mix(.62,1.15,n1)*mix(.85,1.1,n2);float ba=smoothstep(1.05,.62,vB.y+(n2-.5)*.4);cc=mix(cc,vec3(.040,.032,.024)*(.6+.8*n4),ba*.6);gRu=.92;}`);
      const couro=junta(mt('correia',{c:TX['couro-c'],n:TX['couro-n'],e:.35,ganho:.36,sat:.5,rel:1.1,modo:'couro'}),'{cc*=vec3(.62,.50,.40);gRu=mix(.42,.72,n2);}'),fio=junta(mt('fio',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.12,ganho:.34,sat:.5,rel:1.3}),'{gRu=.9;}');
      return{conta:{pele:M.conta,osso,pano:pano('luto','vec3(.052,.050,.056)'),fio,couro,corte:osso},preso:{pele:M.preso,osso,pano:pano('cela','vec3(.082,.078,.068)'),fio,couro,corte:osso,ferro},puxa:{pele:M.puxa,osso,pano:pano('sirga','vec3(.115,.098,.074)'),fio,couro,corte:osso},elo:{pele:M.elo,osso,pano:pano('manga','mix(vec3(.105,.088,.064),vec3(.060,.066,.070),step(.5,n1))'),fio,couro,corte:osso}};};
    /* ===== os olhos nas varas ===== cada um tem lugar [vara, casa] e gira sozinho. s = 0 deste lado, 1 já contado */
    const NO=6;
    class Contas{
      constructor(NV,raio=.0335){const g=new THREE.SphereGeometry(raio,18,14);g.rotateX(Math.PI/2);/* o polo olha para +z */this.n=NV*NO;this.NV=NV;this.raio=raio;
        const m=new THREE.MeshStandardMaterial({roughness:.34,metalness:0,envMapIntensity:1.2});m.userData.v8a=true;m.customProgramCacheKey=()=>'par-olho2';m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aS;varying vec3 vO;varying float vS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=normalize(position);vS=aS;');
          s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying float vS;float oh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}float on(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(oh(i),oh(i+vec3(1,0,0)),f.x),mix(oh(i+vec3(0,1,0)),oh(i+vec3(1,1,0)),f.x),f.y),mix(mix(oh(i+vec3(0,0,1)),oh(i+vec3(1,0,1)),f.x),mix(oh(i+vec3(0,1,1)),oh(i+1.),f.x),f.y),f.z);}')
           .replace('#include <map_fragment>',`{vec3 o=normalize(vO);float a=acos(clamp(o.z,-1.,1.)),n=on(o*4.+vS*17.),v=abs(on(o*7.+vS*31.)-.5),an=atan(o.y,o.x);vec3 c=mix(vec3(.330,.285,.195),vec3(.175,.120,.070),smoothstep(.30,.75,n));c=mix(c,vec3(.105,.026,.020),smoothstep(.040,.0,v)*smoothstep(.55,1.2,a)*.6);
             float ir=smoothstep(.56,.52,a),pu=smoothstep(.235,.205,a);vec3 cor=mix(vec3(.070,.092,.092),vec3(.095,.062,.030),step(.5,fract(vS*7.3)));c=mix(c,cor*(.55+.9*on(vec3(an*6.,a*3.,vS*9.))),ir);c=mix(c,vec3(.02),smoothstep(.06,.0,abs(a-.54))*.7);c=mix(c,vec3(.006),pu);/* catarata: uns viram leite */c=mix(c,vec3(.27,.275,.245),ir*step(.60,fract(vS*3.1))*.80);
             /* o furo por onde a vara passa */c*=mix(.12,1.,smoothstep(.20,.34,acos(clamp(abs(o.x),0.,1.))));diffuseColor.rgb=c;}`);};
        const A=new Float32Array(this.n);for(let i=0;i<this.n;i++)A[i]=(i*.6180339)%1;g.setAttribute('aS',new THREE.InstancedBufferAttribute(A,1));this.m=new THREE.InstancedMesh(g,m,this.n);this.m.frustumCulled=false;this.m.castShadow=true;this.m.receiveShadow=true;this.m.name='olhos';
        this.L=[];for(let i=0;i<this.n;i++)this.L.push({v:i/NO|0,k:i%NO,s:0,q:new THREE.Quaternion().setFromEuler(new THREE.Euler((A[i]-.5)*2.2,(((i*.377)%1)-.5)*2.4,0)),solto:null});}
      /* vara(i,t) no repouso; C o corpo; alvo = para onde os olhos viram (no espaço do corpo) e quanto */
      poe(C,vara,def,alvo,k,treme=0){const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),e=new THREE.Vector3(1,1,1),z=new THREE.Vector3(0,0,1);this.L.forEach((o,i)=>{if(o.solto){M.compose(o.solto.p,o.solto.q,e);this.m.setMatrixAt(i,M);return;}
          const n='v'+o.v,d=def[n][1],r=C.rot[n],t=mixa(.13+.082*o.k,.46+.082*o.k,o.s),p=vara(o.v,t),P=V(p[0]-d[0],p[1]-d[1],p[2]-d[2]).applyQuaternion(r).add(C.pos[n]);Q.copy(r).multiply(o.q);if(k>0&&alvo){const a=alvo.clone().sub(P).normalize(),w=new THREE.Quaternion().setFromUnitVectors(z,a);Q.slerp(w,Math.min(1,k*(1+.4*((i*.7)%1))));}if(treme)P.y+=.004*treme*Math.sin(i*5+performance.now()*.05);M.compose(P,Q,e);this.m.setMatrixAt(i,M);});this.m.instanceMatrix.needsUpdate=true;}
    }
    const mixa=(a,b,t)=>a+(b-a)*t;
    return{materias,Contas,NO};})();
  const S2=(()=>{
    const PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos}=Math;
    const YV=i=>2.555-.105*i,NV=5;
    const ladoC=(s,n)=>({['braco'+n]:['peito',[s*.300,2.66,-.03]],['ante'+n]:['braco'+n,[s*.350,2.10,-.06]],['ante2'+n]:['ante'+n,[s*.365,1.52,-.02]],['mao'+n]:['ante2'+n,[s*.370,.98,.02]],['dedos'+n]:['mao'+n,[s*.370,.800,.030]],['ponta'+n]:['dedos'+n,[s*.370,.625,.040]],['polegar'+n]:['mao'+n,[s*.325,.915,.045]],['coxa'+n]:['bacia',[s*.130,1.62,0]],['canela'+n]:['coxa'+n,[s*.150,.86,.03]],['pe'+n]:['canela'+n,[s*.160,.105,-.02]]});
    const OSSOC={bacia:[null,[0,1.66,0]],lomba:['bacia',[0,1.86,-.03]],peito:['lomba',[0,2.14,-.07]],nuca:['peito',[0,2.76,.00]],cabeca:['nuca',[0,2.97,.12]],...ladoC(1,'E'),...ladoC(-1,'D'),...Object.fromEntries(Array.from({length:NV},(_,i)=>['v'+i,['peito',[.235,YV(i),.085]]]))};
    /* a vara, da ponta esquerda (t=0) à direita (t=1): arco para fora do peito */
    const vara=(i,t)=>{const a=PI*t,l=.235-.012*abs(i-2);return[cos(a)*l,YV(i)-.030*sin(a),.085+sin(a)*(.185-.012*abs(i-2))];};
    const polosC=C=>{for(const n in OSSOC)C.polos[n]=V(0,0,1);for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);}};
    const ladoP=(s,n)=>({['braco'+n]:['peito',[s*.285,1.50,.24]],['ante'+n]:['braco'+n,[s*.355,1.18,.24]],['mao'+n]:['ante'+n,[s*.360,.90,.30]],['coxa'+n]:['bacia',[s*.145,.95,-.22]],['canela'+n]:['coxa'+n,[s*.185,.52,-.14]],['pe'+n]:['canela'+n,[s*.200,.095,-.24]],['dedoP'+n]:['pe'+n,[s*.212,.035,-.075]]});
    const OSSOP={bacia:[null,[0,.98,-.24]],lomba:['bacia',[0,1.14,-.16]],peito:['lomba',[0,1.32,.02]],nuca:['peito',[0,1.52,.36]],cabeca:['nuca',[0,1.44,.52]],...ladoP(1,'E'),...ladoP(-1,'D')};
    const polosP=C=>{for(const n in OSSOP)C.polos[n]=V(0,0,1);for(const n of'ED')C.polos['braco'+n]=V(0,0,-1);};
    const PE=.44,OSSOE={a:[null,[0,0,0]]};
    
    /* ================= POSE ================= graus e metros; mãos e pés são pontos no espaço do corpo */
    const E=a=>eul(a[0]*G,a[1]*G,a[2]*G),D0=V(0,-1,0),tronco=(C,p,OS,L)=>{C.zera();const q=E(p.b);C.raiz=V(p.r[0],OS.bacia[1][1]+p.r[1],OS.bacia[1][2]+p.r[2]);C.gira('bacia',q.clone());for(const[n,k]of L){q.multiply(E(p[k]));C.gira(n,q.clone());}};
    const pernas=(C,p,OS,P0)=>{let s=0;for(const n of'ED'){const f=p['pe'+n],qm=E([f[3]||0,(f[4]||0),0]),T=V(f[0],f[1]+OS['pe'+n][1][1],f[2]),polo=V((n==='E'?1:-1)*.22,0,1).applyAxisAngle(V(0,1,0),p.b[1]*G);s=max(s,doisOssos(C,'coxa'+n,'canela'+n,'pe'+n,T,polo).folga);C.gira('pe'+n,qm);if(C.def['dedoP'+n])C.gira('dedoP'+n,qm.clone().multiply(E([-(f[3]||0)*.75,0,0])));}return s;};
    /* Conta-Olhos: b,l,p,n,c giros; maoE/D [x,y,z]; gE/D [giro da mão]; dE/D [dedos, pontas, polegar]; vv = quanto cada vara pende (0 inteira, 1 solta) */
    const poseC=(C,p)=>{tronco(C,p,OSSOC,[['lomba','l'],['peito','p'],['nuca','n'],['cabeca','c']]);let s=pernas(C,p,OSSOC);
      for(const[n,sg]of[['E',1],['D',-1]]){const T=V(...p['mao'+n]),h=C.junta('braco'+n),k=p['k'+n]??.45,u=h.clone().sub(T).normalize().multiplyScalar(1-k).add(V(...p['u'+n]).normalize().multiplyScalar(k)).normalize();let Q=null;/* dedo na vara: ab = [quanto, vara, lugar] manda na mão direita */if(n==='D'&&p.ab[0]>0){const Rp=C.rotDe('peito'),a=C.ponto('peito',vara(p.ab[1],p.ab[2])),F=V(.80,.34,-.50).normalize().applyQuaternion(Rp);Q=leva(V(0,-1,0),V(0,0,1),F,V(.45,.10,-.88).applyQuaternion(Rp));const w=V(.034,-.475,.115).applyQuaternion(Q);T.lerp(a.sub(w),p.ab[0]);u.lerp(F.clone().negate().add(V(-.10,-.35,.25)).normalize(),p.ab[0]).normalize();}const A=T.clone().addScaledVector(u,.542),polo=V(sg*.55,-.25,-1);
        const r=doisOssos(C,'braco'+n,'ante'+n,'ante2'+n,A,polo);s=max(s,r.folga);C.gira('ante2'+n,leva(V(sg*.005,-.54,.04),V(0,0,1),T.clone().sub(r.E),V(-sg*.4,.3,1)));const g=E(p['g'+n]),d=p['d'+n];if(Q)g.slerp(Q,p.ab[0]);C.gira('mao'+n,g);C.gira('dedos'+n,g.clone().multiply(E([-d[0],0,0])));C.gira('ponta'+n,g.clone().multiply(E([-d[0]-d[1],0,0])));C.gira('polegar'+n,g.clone().multiply(E([-d[2],0,sg*d[2]*.5])));}
      const R=C.rotDe('peito');for(let i=0;i<NV;i++){const v=p.vv?p.vv[i]:0;if(v>0)C.gira('v'+i,R.clone().multiply(eul(.35*v,0,1.75*v)));}C.aplica();return s;};
    /* a corda passa no calo do ombro direito; J0 é onde as mãos seguram, J1 o alto do ombro. Tudo no osso do peito */
    const J0=[-.150,1.450,.585],J1=[-.175,1.700,.220],J2=[-.215,1.560,-.200],PEGA=[0,-.082,.040];
    const DM={E:V(-.62,.66,.10).normalize(),D:V(.10,.86,-.42).normalize()};
    const poseP=(C,p)=>{tronco(C,p,OSSOP,[['lomba','l'],['peito','p'],['nuca','n'],['cabeca','c']]);let s=pernas(C,p,OSSOP);const sg_=p.seg??1,Rp=C.rotDe('peito'),a0=C.ponto('peito',J0),dr=C.ponto('peito',J1).sub(a0).normalize();for(const[n,sg]of[['E',1],['D',-1]]){let T=V(...p['mao'+n]),Q=E(p['g'+n]);const polo=V(...p['po'+n]);if(sg_>0){const q=leva(V(0,-1,0),V(1,0,0),DM[n].clone().applyQuaternion(Rp),dr),w=a0.clone().addScaledVector(dr,n==='E'?.160:.030).sub(V(...PEGA).applyQuaternion(q));T.lerp(w,sg_);Q=Q.slerp(q,sg_);}const r=doisOssos(C,'braco'+n,'ante'+n,'mao'+n,T,polo);s=max(s,r.folga);C.gira('mao'+n,Q);}C.aplica();return s;};
    
    /* A corda de braços e os fios soltos. Peso, chão e distância fixa entre as juntas; nada disto é osso do corpo. */
    
    
    const LANCO=.44,NL=12;
    /* P[0], P[1] e P[2] presas ao corpo; o resto solto. S = escala do corpo no mundo */
    class Corda{
      constructor(chao,S=1){this.chao=chao;this.S=S;this.n=NL;this.P=Array.from({length:NL+1},()=>V(0,0,0));this.O=this.P.map(p=>p.clone());this.puxa=null;}
      /* a primeira junta está na mão direita; a segunda, no calo do ombro enquanto ele não a tira dali (p.seg) */presas(C,seg=1){const o=C.def.maoD[1],q=[C.ponto('maoD',[o[0]+PEGA[0],o[1]+PEGA[1],o[2]+PEGA[2]]).applyMatrix4(C.g.matrixWorld)];if(seg>.6){const d=C.ponto('peito',J1).applyMatrix4(C.g.matrixWorld);/* o punho fica no meio do primeiro lanço */const v=q[0].clone().sub(d).normalize();q[0].copy(d).addScaledVector(v,LANCO*this.S);/* e a terceira, no lombo: a corda passa por cima das costas */const a=C.ponto('peito',J2).applyMatrix4(C.g.matrixWorld),w=a.clone().sub(d).normalize();q.push(d,d.clone().addScaledVector(w,LANCO*this.S));}return q;}
      poe(C){const q=this.presas(C),L=LANCO*this.S,g=C.g.rotation.y;for(let i=0;i<=NL;i++){if(i<q.length)this.P[i].copy(q[i]);else{const a=this.P[i-1];const x=a.x-Math.sin(g+.05*Math.sin(i*2))*L*.86,z=a.z-Math.cos(g+.05*Math.sin(i*2))*L*.86;this.P[i].set(x,Math.max(this.chao(x,z)+.035*this.S,a.y-L*.55),z);}this.O[i].copy(this.P[i]);}}
      /* alvo: ponto do mundo que segura a última junta (presa ou lançada); n = quantos lanços ainda existem */
      anda(C,dt,alvo=null,forca=1,seg=1){const q=this.presas(C,seg),m=q.length,h=Math.min(dt,.034),L=LANCO*this.S,n=this.n,P=this.P,d=V(0,0,0);if(h>0)for(let i=m;i<=n;i++){const p=P[i],o=this.O[i],y0=this.chao(p.x,p.z)+.034*this.S,c=p.y<=y0+.012?.70:.985,vx=(p.x-o.x)*c,vy=(p.y-o.y)*.985,vz=(p.z-o.z)*c;o.copy(p);p.x+=vx;p.y+=vy-9.8*h*h;p.z+=vz;}
        for(let k=0;k<14;k++){for(let i=0;i<m&&i<=n;i++)P[i].copy(q[i]);if(alvo)P[n].lerp(alvo,forca);for(let i=m;i<=n;i++){const a=P[i-1],b=P[i];d.copy(b).sub(a);const l=d.length()||1e-6,e=(l-L)/l;if(i===m)b.addScaledVector(d,-e);else if(alvo&&i===n)a.addScaledVector(d,e);else{a.addScaledVector(d,e*.5);b.addScaledVector(d,-e*.5);}}/* não atravessa o quadril */if(m>2){const b=C.pos.bacia.clone().applyMatrix4(C.g.matrixWorld),r=.27*this.S;for(let i=m;i<m+3&&i<=n;i++){d.copy(P[i]).sub(b);const l=d.length();if(l<r&&l>1e-5)P[i].copy(b).addScaledVector(d,r/l);}}for(let i=m;i<=n;i++){const p=P[i],y=this.chao(p.x,p.z)+.034*this.S;if(p.y<y)p.y=y;}}}
      /* um elo por lanço: começa na junta i, a mão fecha na junta i+1. Cada um rola um quarto de volta */
      veste(M){const X=V(0,0,0),Y=V(0,1,0),Z=V(0,0,0),m=new THREE.Matrix4();for(let i=0;i<M.length;i++){const e=i<this.n;M[i].visible=e;if(!e)continue;const a=this.P[i],b=this.P[i+1];Z.copy(b).sub(a).normalize();const up=Math.abs(Z.y)>.93?V(1,0,0):V(0,1,0);X.copy(up).cross(Z).normalize();Y.copy(Z).cross(X);m.makeBasis(X,Y,Z);M[i].quaternion.setFromRotationMatrix(m).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),i===this.n-1?0:i*1.9));M[i].position.copy(a);M[i].scale.setScalar(this.S);}}
    }
    /* ===== fios ===== cabelo e trapo. A = [[osso,[x,y,z],comprimento,largura,pontos]] */
    class Fios{
      constructor(A,mat,chao,S=1){this.chao=chao;this.S=S;this.f=A.map(([b,p,l,w,n],i)=>({b,p,l:l*S,w:w*S,n,v:(i*2.399)%9}));let nv=0;const I=[],Q=[],K=[];for(const f of this.f){f.i=nv;f.P=[];f.O=[];f.s=f.l/(f.n-1);for(let j=0;j<f.n;j++){f.P.push(V(0,0,0));f.O.push(V(0,0,0));for(const s of[0,1]){Q.push(s*f.w*4+f.v,j*f.s*3);const c=f.w<.012*S?.10:1;K.push(c,c*.94,c*.86);}if(j<f.n-1){const a=nv+j*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}nv+=f.n*2;}
        const g=this.g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nv*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nv*3),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(Q,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);this.m=new THREE.Mesh(g,mat);this.m.frustumCulled=false;this.m.castShadow=this.m.receiveShadow=true;this.t=0;}
      raiz(C,f){return C.ponto(f.b,f.p).applyMatrix4(C.g.matrixWorld);}
      poe(C){for(const f of this.f){const r=this.raiz(C,f);f.P.forEach((p,j)=>{p.copy(r);p.y=Math.max(this.chao(p.x,p.z)+.02,p.y-j*f.s);f.O[j].copy(p);});}this.anda(C,0);for(let i=0;i<24;i++)this.anda(C,1/60);}
      anda(C,dt){this.t+=dt;const t=this.t,A=this.g.attributes.position.array,O=this.m.position,d=V(0,0,0),h=Math.min(dt,.034),g2=9.8*h*h;let k=0;for(const f of this.f){const r=this.raiz(C,f),n=f.n,solo=this.chao(r.x,r.z)+.015;if(h>0)for(let j=1;j<n;j++){const p=f.P[j],o=f.O[j],vx=(p.x-o.x)*.945,vy=(p.y-o.y)*.945,vz=(p.z-o.z)*.945;o.copy(p);const v=(Math.sin(t*1.1+f.v+p.y)+.6*Math.sin(t*2.7+f.v*2))*1.1*h*h;p.x+=vx+v;p.y+=vy-g2;p.z+=vz+v*.5;}
          f.P[0].copy(r);for(let q=0;q<3;q++)for(let j=1;j<n;j++){const a=f.P[j-1],b=f.P[j];d.copy(b).sub(a);const l=d.length()||1e-6,e=(l-f.s)/l;if(j===1)b.addScaledVector(d,-e);else{a.addScaledVector(d,e*.5);b.addScaledVector(d,-e*.5);}if(b.y<solo)b.y=solo;}f.P[0].copy(r);
          const fi=f.w<.012*this.S,cx=Math.cos(f.v),cz=Math.sin(f.v);for(let j=0;j<n;j++){const e=j/(n-1),w=f.w*(fi?1-e*.7:(1-e*.80)*(.95+.22*Math.sin(j*1.3+f.v*5)))*.5,p=f.P[j];A[k++]=p.x-cx*w-O.x;A[k++]=p.y-O.y;A[k++]=p.z-cz*w-O.z;A[k++]=p.x+cx*w-O.x;A[k++]=p.y-O.y;A[k++]=p.z+cz*w-O.z;}}
        this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();}
    }
    const sorteia=()=>{let k=7;return()=>{k=(k*16807)%2147483647;return k/2147483647;};};
    /* o cabelo nasce em coroa: o alto da cabeça é careca */
    const FIOSC=(()=>{const r=sorteia(),A=[];for(let i=0;i<44;i++){const a=(.42+1.16*r())*Math.PI,y=.00+.055*r(),k=Math.sqrt(1-(y/.125)**2)*.985;A.push(['cabeca',[Math.sin(a+(r()<.5?Math.PI*0:0))*.092*k*(i%2?1:-1),3.11+y,.14+Math.cos(a)*.118*k],.26+.46*r(),.0058,7]);}for(let i=0;i<16;i++){const a=r()*6.283;A.push(['bacia',[Math.sin(a)*.20,1.62-.10*r(),Math.cos(a)*.16],.55+.50*r(),.040+.06*r(),7]);}for(const n of'ED')for(let i=0;i<3;i++)A.push(['ante2'+n,[(n==='E'?1:-1)*.370,1.10-.10*i,-.01],.16+.28*r(),.022+.02*r(),5]);return A;})();
    const FIOSP=(()=>{const r=sorteia(),A=[];for(let i=0;i<72;i++){const s=r()<.5?-1:1;A.push(['cabeca',[s*(.015+.062*r()),1.462+.02*r(),.52+.13*r()],.26+.30*r(),.0085,6]);}for(let i=0;i<12;i++){const a=r()*6.283;A.push(['bacia',[Math.sin(a)*.20,.96,-.235+Math.cos(a)*.17],.28+.34*r(),.045+.06*r(),6]);}for(const n of'ED')for(let i=0;i<3;i++)A.push(['coxa'+n,[(n==='E'?1:-1)*(.17+.04*r()),.62,-.12-.04*i],.14+.20*r(),.035+.03*r(),5]);return A;})();
    
    const ladoR=(s,n)=>({['braco'+n]:['peito',[s*.262,1.500,.030]],['ante'+n]:['braco'+n,[s*.300,1.120,.010]],['mao'+n]:['ante'+n,[s*.305,.700,.040]],['dedos'+n]:['mao'+n,[s*.305,.588,.050]],['ponta'+n]:['dedos'+n,[s*.305,.505,.058]],['polegar'+n]:['mao'+n,[s*.262,.655,.066]],['coxa'+n]:['bacia',[s*.135,.95,-.17]],['canela'+n]:['coxa'+n,[s*.172,.52,-.09]],['pe'+n]:['canela'+n,[s*.187,.095,-.19]],['dedoP'+n]:['pe'+n,[s*.199,.035,-.025]]});
    const OSSOR={bacia:[null,[0,.98,-.19]],lomba:['bacia',[0,1.14,-.17]],peito:['lomba',[0,1.32,-.04]],porta:['peito',[0,1.45,.300]],nuca:['peito',[0,1.585,.140]],cabeca:['nuca',[0,1.655,.360]],...ladoR(1,'E'),...ladoR(-1,'D')};
    /* barras: três vãos de cada lado do vão da cabeça */
    const BX=[-.475,-.285,-.095,.095,.285,.475],PZ=.300,PW=.625,PY0=.72,PY1=2.05;
    const polosR=C=>{for(const n in OSSOR)C.polos[n]=V(0,0,1);for(const n of'ED')C.polos['braco'+n]=V(0,0,-1);};
    /* ================= POSE DO PRESO ================= maos: ponto do punho; seg = quanto a mão está fechada na barra; dE/D = [dedos, pontas, polegar] */
    const PUNHO=V(0,-.086,.043);
    const poseR=(C,p)=>{tronco(C,p,OSSOR,[['lomba','l'],['peito','p'],['nuca','n'],['cabeca','c']]);const Rp=C.rotDe('peito');C.gira('porta',Rp.clone());/* a cabeça não sai do vão: gira pouco e acompanha a porta */{const q=Rp.clone().multiply(E([p.n[0],p.n[1],p.n[2]]));C.gira('nuca',q);C.gira('cabeca',q.clone().multiply(E([p.c[0],p.c[1],p.c[2]])));}
      let s=pernas(C,p,OSSOR);for(const[n,sg]of[['E',1],['D',-1]]){const k=p['s'+n]??0,T=V(...p['mao'+n]);let Q=E(p['g'+n]);const d=p['d'+n].slice(),polo=V(...p['po'+n]).applyAxisAngle(V(0,1,0),p.b[1]*G);
        if(k>0){const q=leva(V(0,-1,0),V(0,0,1),V(-sg*.95,.30,0).applyQuaternion(Rp),V(0,.0,-1).applyQuaternion(Rp)),w=C.ponto('porta',[sg*.285,p.yb+(sg>0?.05:-.04),PZ]).sub(PUNHO.clone().applyQuaternion(q));T.lerp(w,k);Q.slerp(q,k);const F=[92,74,50];for(let i=0;i<3;i++)d[i]=mix(d[i],F[i],k);}
        s=max(s,doisOssos(C,'braco'+n,'ante'+n,'mao'+n,T,polo).folga);C.gira('mao'+n,Q);C.gira('dedos'+n,Q.clone().multiply(E([-d[0],0,0])));C.gira('ponta'+n,Q.clone().multiply(E([-d[0]-d[1],0,0])));C.gira('polegar'+n,Q.clone().multiply(E([-d[2]*.6,0,sg*d[2]*.5])));}
      C.aplica();return s;};
    /* ================= GRILHÕES ================= corrente com peso: ponta A presa ao corpo, ponta B presa ao mundo ou solta com um naco de pedra */
    const ELO=.095;
    class Grilhao{
      constructor(n,chao,S=1){this.n=n;this.chao=chao;this.S=S;this.P=Array.from({length:n+1},()=>V(0,0,0));this.O=this.P.map(p=>p.clone());this.L=ELO*S;}
      poe(a,b){for(let i=0;i<=this.n;i++){const k=i/this.n,p=this.P[i].copy(a).lerp(b,k);p.x+=.25*Math.sin(k*9)*Math.sin(k*PI);p.z+=.25*Math.cos(k*7)*Math.sin(k*PI);p.y=max(p.y,this.chao(p.x,p.z)+.02);this.O[i].copy(p);}for(let i=0;i<30;i++)this.anda(1/60,a,b);}
      anda(dt,a,b){const h=min(dt,.034),P=this.P,n=this.n,d=V(0,0,0);if(h>0)for(let i=0;i<=n;i++){const p=P[i],o=this.O[i],y0=this.chao(p.x,p.z)+.018*this.S,c=p.y<=y0+.01?.62:.985,vx=(p.x-o.x)*c,vy=(p.y-o.y)*.985,vz=(p.z-o.z)*c;o.copy(p);p.x+=vx;p.y+=vy-9.8*h*h;p.z+=vz;}
        /* vai e volta: a corrente comprida fecha em poucas passadas */for(let k=0;k<10;k++){P[0].copy(a);if(b)P[n].copy(b);for(let j=0;j<n;j++){const i=k%2?n-1-j:j,p=P[i],q=P[i+1];d.copy(q).sub(p);const l=d.length()||1e-6,e=(l-this.L)/l;if(e<0&&k<8&&l>this.L*.6)continue;const wa=i===0?0:1,wb=i+1===n?(b?0:.08):1,w=wa+wb||1;p.addScaledVector(d,e*wa/w);q.addScaledVector(d,-e*wb/w);}}
        P[0].copy(a);for(let i=1;i<=n;i++){const p=P[i],y=this.chao(p.x,p.z)+(i===n&&!b?.09:.018)*this.S;if(p.y<y)p.y=y;}}
      veste(M,i0){const m=new THREE.Matrix4(),X=V(0,0,0),Y=V(0,0,0),Z=V(0,0,0),c=V(0,0,0);for(let i=0;i<this.n;i++){const a=this.P[i],b=this.P[i+1];Z.copy(b).sub(a).normalize();X.copy(abs(Z.y)>.93?V(1,0,0):V(0,1,0)).cross(Z).normalize();Y.copy(Z).cross(X);if(i%2){c.copy(X);X.copy(Y);Y.copy(c).negate();}c.copy(a).add(b).multiplyScalar(.5);m.makeBasis(X.multiplyScalar(this.S),Y.multiplyScalar(this.S),Z.multiplyScalar(this.S)).setPosition(c);M.setMatrixAt(i0+i,m);}M.instanceMatrix.needsUpdate=true;}
    }
    /* um elo: anel esticado em z */
    const geoElo=()=>{const P=[],N=[],I=[],m=14,k=6,r=.0125,A=.030,B=.0405;for(let i=0;i<=m;i++){const a=i/m*2*PI,sx=sin(a),cz=cos(a),x=sx*A,z=cz*.026+Math.sign(cz)*min(1,abs(cz)*3)*(B-.026);for(let j=0;j<=k;j++){const b=j/k*2*PI,nx=sx*cos(b),nz=cz*cos(b),ny=sin(b);P.push(x+nx*r,ny*r,z+nz*r);N.push(nx,ny,nz);if(i<m&&j<k){const u=i*(k+1)+j;I.push(u,u+k+1,u+1,u+1,u+k+1,u+k+2);}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g;};
    const COLEIRA=[0,1.760,.160];
    /* cabelo e trapo */
    const FIOSR=(()=>{let k=11;const r=()=>{k=(k*16807)%2147483647;return k/2147483647;},A=[];for(let i=0;i<46;i++){const s=r()<.5?-1:1,z=.40+.10*r();A.push(['cabeca',[s*(.020+.045*r()),1.765+.02*r(),z],.24+.36*r(),.0075,6]);}for(let i=0;i<14;i++)A.push(['cabeca',[(r()-.5)*.05,1.492,.535+.01*r()],.14+.16*r(),.007,5]);for(let i=0;i<12;i++){const a=r()*6.283;A.push(['bacia',[sin(a)*.185,.95,-.18+cos(a)*.15],.26+.32*r(),.045+.05*r(),6]);}for(const n of'ED')for(let i=0;i<3;i++)A.push(['coxa'+n,[(n==='E'?1:-1)*(.16+.04*r()),.63,-.10-.03*i],.14+.18*r(),.035+.03*r(),5]);return A;})();
    return{OSSOC,OSSOP,OSSOE,polosC,polosP,NV,vara,YV,PE,poseC,poseP,J0,J1,PEGA,LANCO,NL,Corda,Fios,FIOSC,FIOSP,OSSOR,polosR,poseR,Grilhao,geoElo,COLEIRA,FIOSR,PZ};})();
  const S3=(()=>{
    /* Movimentos do Conta-Olhos (MC) e do Que Puxa (MP). Metros, segundos, graus. f(t) devolve a pose inteira; pés e mãos são pontos no espaço do corpo.
       Conta-Olhos: lento e preciso; só a pinça é rápida. O Que Puxa: tudo é peso; ele nunca encara, sempre dá as costas a quem puxa. */
    const {sin,cos,min,max,PI}=Math;const clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
    const li=(a,b,k)=>{const o={};for(const n in a){const u=a[n],v=b[n]??u;o[n]=Array.isArray(u)?u.map((x,i)=>mix(x,v[i]??x,k)):mix(u,v,k);}return o;};
    const JE={s:k=>k*k*(3-2*k),q:k=>k*k*k,b:k=>1-(1-k)**3,l:k=>k};
    const chave=K=>t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;if(i===K.length-1)return K[i][1];const[a,A]=K[i],[b,B,j]=K[i+1];return li(A,B,JE[j||'s'](clamp((t-a)/(b-a),0,1)));};
    /* ================= CONTA-OLHOS ================= olha = quanto os olhos secos viram para quem olha; treme = as varas chocalham */
    const C0={r:[0,-.13,0],b:[5,0,0],l:[7,0,0],p:[12,0,0],n:[20,0,0],c:[-6,0,0],maoE:[.46,.84,.30],maoD:[-.46,.84,.30],gE:[-8,0,5],gD:[-8,0,-5],dE:[16,22,8],dD:[16,22,8],kE:.40,kD:.40,uE:[.55,.75,-.25],uD:[-.55,.75,-.25],peE:[.17,0,.05,0,8],peD:[-.17,0,-.10,0,-8],vv:[0,0,0,0,0],ab:[0,2,.3],olha:0,treme:0};
    const c=o=>({...C0,...o}),vivoC=(p,t,k=1)=>({...p,r:[p.r[0]+.018*k*sin(t*.7),p.r[1]+.010*k*sin(t*1.3),p.r[2]+.012*k*sin(t*.5+1)],p:[p.p[0]+1.1*k*sin(t*1.3),p.p[1]+1.2*k*sin(t*.6),p.p[2]],n:[p.n[0]+1.6*k*sin(t*.9+.6),p.n[1]+2.4*k*sin(t*.41),p.n[2]+2.2*k*sin(t*.33)],c:[p.c[0]+1.2*k*sin(t*7.3)*ss(.2,.9,sin(t*.8)),p.c[1]+3*k*sin(t*.37),p.c[2]+3.5*k*sin(t*.29)]});
    /* a mão que conta: o dedo encosta na conta, arrasta até o outro lado, solta e desce uma vara */
    const contaF=t=>{const T=6,w=frac(t/T)*5,i=Math.floor(w),f=w-i,desce=ss(.74,1,f),v=i===4?4-4*desce:i+desce,e=ss(.10,.46,f)*(1-ss(.60,.92,f)),p=c({n:[26,6,0],c:[4,8,4],ab:[1,v,mix(.86,.52,e)]});p.dD=[20+12*e-10*desce*(1-desce)*4,18+16*e,18];return vivoC(p,t,.6);};
    const TA=2.0,SA=2.3,andaC=t=>{const q=2*PI*t/TA,p=c({});const pe=(f,s)=>{const u=frac(f),d=.60;let z,y=0,a=0;if(u<d){z=mix(.50*SA*d,-.50*SA*d,u/d);a=26*ss(.44,.60,u);y=.05*ss(.46,.60,u);}else{const v=(u-d)/(1-d),e=v*v*(3-2*v);z=mix(-.5*SA*d,.5*SA*d,e);y=.05*(1-v)+.24*sin(PI*Math.pow(v,.8));a=mix(26,-14,ss(0,.75,v))*(1-ss(.86,1,v));}return[s*.15,y,z*.92,a,s*6];};
      p.peE=pe(t/TA,1);p.peD=pe(t/TA+.5,-1);p.r=[.050*sin(q+.5),-.24+.045*cos(q*2+.4),0];p.b=[8,6*sin(q+.4),2.5*sin(q+.5)];p.l=[8,-3*sin(q),0];p.p=[12+1.5*cos(q*2),-6*sin(q+.2),-2*sin(q)];p.n=[18-2*cos(q*2),2*sin(q),2*sin(q-.6)];p.c=[-8,2*sin(q),4*sin(q-1)];p.maoE=[.48,.80+.05*cos(q),.30-.38*sin(q+.9)];p.maoD=[-.48,.80-.05*cos(q),.30+.38*sin(q+.9)];p.gE=[-8+16*sin(q+.4),0,5];p.gD=[-8-16*sin(q+.4),0,-5];return p;};
    /* encara: endireita, abre o peito e oferece as varas. Conta enquanto alguém olhar */
    const FX=c({r:[0,.02,-.06],b:[-2,0,0],l:[-4,0,0],p:[-7,0,0],n:[24,0,0],c:[2,0,10],maoE:[.92,1.62,.44],maoD:[-.92,1.62,.44],gE:[-48,-24,30],gD:[-48,24,-30],dE:[-12,8,-10],dD:[-12,8,-10],kE:.55,kD:.55,olha:1});
    const B1=c({r:[-.04,-.02,-.20],b:[-3,-10,0],l:[0,-6,0],p:[2,-16,0],n:[16,14,0],c:[-6,8,0],maoD:[-.62,2.30,-.10],gD:[60,0,-20],dD:[-18,-6,-12],kD:.75,maoE:[.52,1.0,.62],gE:[-30,0,5],peD:[-.18,0,-.34,8,-8],peE:[.17,0,.22,0,8],olha:.6}),
      B2=c({r:[0,-.40,.42],b:[18,10,0],l:[10,6,0],p:[16,14,0],n:[-6,-12,0],c:[-14,-8,0],maoD:[-.06,1.62,1.92],gD:[-86,-4,0],dD:[4,6,2],kD:.10,maoE:[.62,1.0,.02],gE:[20,0,8],peD:[-.18,.05,-.46,30,-8],peE:[.17,0,.62,0,6],olha:1}),
      B3=c({...B2,maoD:[-.10,1.86,1.62],gD:[-70,-4,0],dD:[34,52,34],r:[0,-.34,.34]});
    const W1=c({r:[.08,-.20,-.08],b:[4,34,0],l:[4,14,0],p:[6,26,4],n:[14,-40,0],c:[-6,-20,0],maoE:[1.62,1.46,-.10],gE:[-40,70,30],dE:[-8,10,-6],kE:.30,maoD:[-.42,1.10,.60],gD:[-50,0,0],peE:[.26,0,-.24,6,24],peD:[-.18,0,.20,0,0],olha:.5}),
      W2=c({...W1,r:[0,-.42,.16],b:[14,6,0],l:[8,2,0],p:[12,4,0],n:[8,-6,0],c:[-8,0,0],maoE:[.60,.98,1.62],gE:[-78,20,24]}),W3=c({...W1,r:[-.10,-.36,.10],b:[12,-26,0],l:[6,-12,0],p:[10,-22,0],n:[10,30,0],c:[-6,16,0],maoE:[-.86,1.06,1.22],gE:[-74,-54,20],maoD:[-.62,1.0,-.20]});
    const PD=c({r:[0,-.30,-.14],b:[10,0,4],l:[14,0,0],p:[22,8,0],n:[34,0,0],c:[18,0,12],maoE:[.20,1.66,.62],maoD:[-.20,1.56,.62],gE:[150,-10,36],gD:[150,10,-36],dE:[34,34,30],dD:[34,34,30],kE:.85,kD:.85,uE:[.8,-.6,.1],uD:[-.8,-.6,.1],treme:1}),PE_=c({...PD,r:[.03,-.36,-.10],c:[22,14,-12],n:[30,-8,0]});
    const DN=c({r:[.02,-.16,-.22],b:[-6,8,4],p:[-6,14,6],n:[-6,-14,0],c:[-16,-10,14],maoE:[.66,1.2,.34],maoD:[-.66,1.3,.30],peD:[-.18,0,-.36,10,-8],treme:1});
    const M1=c({r:[.04,-.34,-.10],b:[-4,0,6],p:[-12,0,8],n:[-22,8,0],c:[-26,10,16],maoE:[.80,1.7,.40],maoD:[-.70,1.4,.52],treme:1,vv:[.2,0,.5,.1,.3]}),M2=c({r:[.06,-1.02,.02],b:[10,0,4],l:[8,0,0],p:[14,0,6],n:[30,0,0],c:[16,0,18],maoE:[.62,.44,.72],maoD:[-.58,.40,.80],gE:[-60,0,10],gD:[-60,0,-10],peE:[.20,.06,-.46,70,14],peD:[-.22,.06,-.52,74,-14],vv:[.8,.5,1,.7,1]}),
      M3=c({r:[.08,-1.30,.34],b:[62,0,6],l:[16,0,0],p:[14,0,8],n:[6,10,0],c:[-8,24,22],maoE:[.78,.10,1.50],maoD:[-.62,.10,1.62],gE:[-84,-20,0],gD:[-84,20,0],dE:[4,10,4],dD:[4,10,4],peE:[.24,.04,-.72,84,16],peD:[-.26,.04,-.78,86,-16],vv:[1,1,1,1,1]}),M4=c({...M3,r:[.08,-1.40,.40],b:[76,0,6],p:[8,0,8],n:[0,14,0],c:[-6,34,24]});
    const seqC=(K,k=1)=>{const f=chave(K);return t=>vivoC(f(t),t,k);};
    const MC={
      conta:{n:'Conta as varas',dur:6,laco:1,f:contaF},
      anda:{n:'Anda',dur:TA,laco:1,v:SA/TA,f:andaC},
      fixa:{n:'Os olhos param',dur:9,laco:1,f:t=>vivoC(li(c({}),FX,ss(0,.7,t)),t,.45)},
      belisca:{n:'Pinça',dur:2.05,fases:[.78,.98],f:seqC([[0,c({})],[.62,B1],[.76,B1],[.90,B2,'q'],[1.04,B3,'b'],[1.30,B3],[2.05,c({})]],.5)},
      varre:{n:'Varre a conta',dur:2.35,fases:[.90,1.22],f:seqC([[0,c({})],[.74,W1],[.86,W1],[1.04,W2,'q'],[1.24,W3,'l'],[1.50,W3],[2.35,c({})]],.5)},
      dano:{n:'Dano',dur:.75,f:seqC([[0,c({})],[.12,DN,'b'],[.75,c({})]],.4)},
      perde:{n:'Perde a conta',dur:2.8,f:seqC([[0,DN],[.45,PD],[.95,PE_],[1.45,PD],[1.95,PE_],[2.8,c({})]],1.4)},
      morte:{n:'Morte',dur:4.4,f:t=>vivoC(chave([[0,c({})],[.35,M1,'b'],[.8,M1],[1.45,M2,'q'],[2.0,M2],[2.55,M3,'q'],[2.95,M4,'b'],[4.4,M4]])(t),t,1-ss(1.2,2.6,t))}};
    /* ================= O QUE PUXA ================= tenso = a corda está esticada; q = quantos lanços da corda ficam na mão */
    const P0={r:[0,-.06,0],b:[14,0,0],l:[6,0,0],p:[6,0,0],n:[4,0,0],c:[6,0,0],maoE:[.10,1.18,.88],maoD:[-.16,1.40,.72],gE:[-60,64,0],gD:[-70,-58,0],peE:[.21,0,.24,0,14],peD:[-.22,0,-.42,34,-14],poE:[.8,-.7,.2],poD:[-.9,-.6,-.1],seg:1,tenso:.5};
    const u=o=>({...P0,...o}),vivoP=(p,t,k=1)=>({...p,r:[p.r[0]+.010*k*sin(t*.9),p.r[1]+.012*k*sin(t*1.9),p.r[2]+.014*k*sin(t*.95)],p:[p.p[0]+2.0*k*sin(t*1.9),p.p[1]+.8*k*sin(t*.7),p.p[2]],n:[p.n[0]+2*k*sin(t*1.9+.7),p.n[1]+3*k*sin(t*.31),p.n[2]]});
    /* sirga: um pé crava, o corpo inteiro cai para a frente, a carga vem; o outro pé busca chão */
    const TS=2.2,SS=1.25,sirga=t=>{const p=u({}),h=2*PI*t/TS;const pe=(f,s)=>{const w=frac(f),d=.68;let z,y=0,a=0;if(w<d){z=mix(.40,-.45,w/d);a=36*ss(.30,.68,w);y=.045*ss(.40,.68,w);}else{const v=(w-d)/(1-d),e=v*v*(3-2*v);z=mix(-.45,.40,e);y=.045*(1-v)+.10*sin(PI*v);a=mix(36,-6,ss(0,.8,v))*(1-ss(.88,1,v));}return[s*.21,y,z,a,s*13];};
      p.peE=pe(t/TS,1);p.peD=pe(t/TS+.5,-1);const f=.5-.5*cos(h*2);p.r=[.045*sin(h+.6),-.13-.03*f,.03*sin(h*2)];p.b=[20+4*f,4*sin(h),3*sin(h+.6)];p.l=[8+2*f,0,0];p.p=[8+3*f,-3*sin(h),0];p.n=[2+4*f,0,0];p.c=[8,0,3*sin(h)];p.tenso=.7+.3*f;return p;};
    const I1=u({r:[0,-.02,-.16],b:[2,14,0],l:[0,8,0],p:[0,16,0],n:[8,-10,0],maoE:[.20,1.36,.60],maoD:[-.28,1.68,.34],peE:[.22,0,.10,0,14],peD:[-.22,0,-.40,20,-14],tenso:.7}),I2=u({r:[0,-.24,.26],b:[34,-8,0],l:[12,-4,0],p:[12,-10,0],n:[0,6,0],c:[10,0,0],maoE:[.08,.86,.98],maoD:[-.10,1.02,.96],peE:[.22,0,.46,0,14],peD:[-.22,.04,-.46,44,-14],tenso:1});
    const L1=u({r:[.06,.02,.05],b:[0,46,0],l:[-2,22,0],p:[-4,30,0],n:[0,30,0],c:[-4,24,0],maoE:[.62,1.76,.10],maoD:[.30,1.92,-.06],gE:[-150,0,0],gD:[-150,0,0],seg:0,poE:[1,-.2,.3],poD:[-.4,.4,1],peE:[.26,0,-.10,0,50],peD:[-.24,0,.16,0,20],tenso:0}),L2=u({r:[-.04,-.10,-.16],b:[-4,108,0],l:[4,26,0],p:[10,24,0],n:[4,20,0],c:[-6,14,0],maoE:[.70,1.30,-.62],maoD:[.42,1.24,-.70],gE:[-60,180,0],gD:[-60,180,0],seg:0,poE:[1,-.4,.2],poD:[.2,-.6,.8],peE:[.30,0,-.24,0,110],peD:[-.10,0,.26,0,70],tenso:.3});
    const K1=u({r:[.10,-.02,.10],b:[24,6,4],l:[6,0,0],p:[4,0,0],n:[-2,26,0],c:[-4,30,0],peD:[-.20,.42,.26,20,-10],peE:[.16,0,.04,0,14],tenso:.4}),K2=u({r:[.10,-.10,.30],b:[46,4,2],l:[4,0,0],p:[0,0,0],n:[-6,30,0],c:[-8,34,0],peD:[-.24,.74,-1.02,78,-6],peE:[.14,0,.10,0,14],tenso:.4});
    const G1=u({r:[0,-.12,-.04],b:[10,-34,0],l:[6,-12,0],p:[6,-26,0],n:[0,-26,0],maoE:[.20,1.30,.70],maoD:[-.30,1.32,.60],tenso:.3}),G2=u({r:[0,-.16,0],b:[12,96,0],l:[6,30,0],p:[6,34,0],n:[0,30,0],maoE:[1.02,1.22,.10],maoD:[.10,1.36,.62],poE:[1,.2,-1],gE:[-70,100,0],seg:0,peE:[.30,0,-.16,0,100],peD:[-.14,0,.24,0,70],tenso:.3});
    const D1=u({r:[.02,-.12,.12],b:[24,10,5],l:[4,0,0],p:[-6,12,4],n:[-14,-12,0],c:[-14,-10,8],tenso:.2});
    /* a corda parte: ele vivia caído contra o peso, e o peso sumiu */
    const T1=u({r:[.03,-.20,.42],b:[52,0,6],l:[6,0,0],p:[2,0,4],n:[-22,0,0],c:[-20,0,0],maoE:[.42,.90,1.20],maoD:[-.40,.86,1.24],seg:0,gE:[-90,0,0],gD:[-90,0,0],peE:[.22,.05,.10,40,14],peD:[-.22,.10,-.70,70,-14],tenso:0}),T2=u({r:[.05,-.70,.62],b:[84,0,6],l:[2,0,0],p:[-4,0,2],n:[-24,10,0],c:[-14,10,0],maoE:[.52,.10,1.30],maoD:[-.48,.10,1.34],gE:[-95,0,0],gD:[-95,0,0],seg:0,peE:[.24,.06,-.40,80,18],peD:[-.24,.06,-.62,84,-18],tenso:0}),T3=u({r:[.02,-.44,.30],b:[58,0,0],l:[8,0,0],p:[8,0,0],n:[-6,0,0],maoE:[.40,.10,1.02],maoD:[-.36,.10,1.06],seg:0,gE:[-90,0,0],gD:[-90,0,0],peE:[.22,0,.34,0,14],peD:[-.22,.06,-.46,60,-14],tenso:0});
    const N1=u({...T1,r:[.02,-.24,.20],b:[30,0,10],n:[-30,14,0],c:[-26,10,10]}),N2=u({...T2,r:[.05,-.50,.24],b:[56,0,12],peE:[.24,.06,-.30,72,18],peD:[-.24,.06,-.36,74,-18]}),N3=u({...T2,r:[.10,-.80,.56],b:[88,6,14],n:[6,24,0],c:[10,20,10],maoE:[.62,.09,1.18],maoD:[-.30,.09,1.46]});
    const seqP=(K,k=1)=>{const f=chave(K);return t=>vivoP(f(t),t,k);};
    const MP={
      espera:{n:'Aguenta o peso',dur:7,laco:1,f:t=>vivoP(P0,t*2*PI/7*1.0,1)},
      sirga:{n:'Sirga',dur:TS,laco:1,v:SS/TS,f:sirga},
      lanca:{n:'Lança a corda',dur:1.9,solta:.86,f:seqP([[0,P0],[.60,L1],[.78,L1],[.96,L2,'q'],[1.30,L2],[1.9,P0]],.5)},
      ica:{n:'Iça',dur:1.15,laco:1,f:seqP([[0,I1],[.18,I1],[.62,I2,'q'],[.80,I2],[1.15,I1]],.5)},
      coice:{n:'Coice',dur:1.6,fases:[.58,.76],f:seqP([[0,P0],[.44,K1],[.54,K1],[.68,K2,'q'],[.86,K2],[1.6,P0]],.4)},
      giro:{n:'Cotovelo',dur:1.75,fases:[.66,.90],f:seqP([[0,P0],[.50,G1],[.62,G1],[.82,G2,'q'],[1.05,G2],[1.75,P0]],.4)},
      dano:{n:'Dano',dur:.7,f:seqP([[0,P0],[.12,D1,'b'],[.7,P0]],.5)},
      tomba:{n:'A corda parte',dur:3.6,f:seqP([[0,P0],[.28,T1,'q'],[.62,T2,'q'],[1.9,T2],[2.7,T3],[3.6,P0]],.8)},
      morte:{n:'Morte',dur:3.6,f:t=>vivoP(chave([[0,P0],[.30,N1,'b'],[.85,N2,'q'],[1.35,N2],[1.85,N3,'q'],[3.6,N3]])(t),t,1-ss(.9,2.1,t))}};
    
    const MR=(()=>{
    /* sE/sD: mão fechada na barra; yb: altura da pega */
    const R0={r:[0,-.07,0],b:[4,0,0],l:[2,0,0],p:[0,0,0],n:[-5,0,0],c:[-7,0,0],maoE:[.34,1.05,.55],maoD:[-.34,1.05,.55],gE:[-40,0,10],gD:[-40,0,-10],dE:[22,26,14],dD:[22,26,14],sE:1,sD:1,yb:1.30,peE:[.20,0,.06,0,14],peD:[-.21,0,-.34,22,-14],poE:[.9,-.55,-.1],poD:[-.9,-.55,-.1]};
    const w=o=>({...R0,...o}),vivoR=(p,t,k=1)=>({...p,r:[p.r[0]+.012*k*sin(t*.8),p.r[1]+.010*k*sin(t*1.8),p.r[2]+.014*k*sin(t*.9)],p:[p.p[0]+1.6*k*sin(t*1.8),p.p[1]+1.0*k*sin(t*.6),p.p[2]+.8*k*sin(t*.8)],c:[p.c[0]+2*k*sin(t*1.8+.6),p.c[1]+4*k*sin(t*.43),p.c[2]+3*k*sin(t*.31)]});
    /* parado: puxa a porta para si e solta, como quem ainda quer sair */
    const esperaR=t=>{const k=Math.pow(Math.max(0,sin(t*2*PI/7)),6),p=w({});p.r=[.0,-.07-.03*k,.02-.10*k];p.b=[4-7*k,0,0];p.p=[-5*k,0,0];p.n=[-5+8*k,0,0];p.c=[-7+12*k,0,0];return vivoR(p,t);};
    const passoR=(T,S,bx,o={})=>t=>{const p=w(o),h=2*PI*t/T,pe=(f,s)=>{const u=frac(f),d=.64;let z,y=0,a=0;if(u<d){z=mix(.5,-.5,u/d)*S;a=32*ss(.36,.64,u);y=.040*ss(.44,.64,u);}else{const v=(u-d)/(1-d),e=v*v*(3-2*v);z=mix(-.5,.5,e)*S;y=.04*(1-v)+.10*sin(PI*v);a=mix(32,-6,ss(0,.8,v))*(1-ss(.88,1,v));}return[s*.20,y,z-.12,a,s*12];};
      p.peE=pe(t/T,1);p.peD=pe(t/T+.5,-1);const f=.5-.5*cos(h*2);p.r=[.055*sin(h+.5),-.10-.03*f,0];p.b=[bx+3*f,5*sin(h),4*sin(h+.5)];p.p=[(o.p||R0.p)[0]+2*f,-4*sin(h),-2*sin(h)];p.n=[R0.n[0]-3*f,3*sin(h),0];p.c=[-8,0,5*sin(h-.6)];return p;};
    /* braçada: enfia o braço inteiro pelo vão e varre com o corpo */
    const A1=w({r:[.05,-.12,-.10],b:[6,-40,0],l:[4,-14,0],p:[4,-20,0],n:[8,34,0],maoD:[-.72,1.30,.34],gD:[-60,-40,-20],dD:[-6,14,4],sD:0,sE:1,peD:[-.22,0,-.36,16,-20],peE:[.20,0,.16,0,6]}),A2=w({r:[-.02,-.18,.20],b:[14,34,0],l:[6,12,0],p:[8,16,0],n:[4,-20,0],maoD:[.30,1.10,1.30],gD:[-84,40,0],dD:[10,16,4],sD:0,peD:[-.20,.04,-.40,34,-10],peE:[.20,0,.40,0,20]}),A3=w({...A2,b:[14,62,0],p:[8,26,0],maoD:[.86,1.04,.86],gD:[-80,74,0]});
    /* prensa: ergue-se com a porta e deixa cair */
    const Q1=w({r:[0,.0,-.16],b:[-14,0,0],l:[-8,0,0],p:[-8,0,0],n:[16,0,0],c:[10,0,0],peD:[-.21,0,-.46,20,-14],peE:[.20,0,-.02,0,14]}),Q2=w({r:[0,-.42,.42],b:[62,0,0],l:[10,0,0],p:[10,0,0],n:[-14,0,0],c:[-16,0,0],yb:1.30,peE:[.21,.03,.20,16,14],peD:[-.22,.06,-.52,72,-14]}),Q3=w({...Q2,r:[0,-.38,.36],b:[54,0,3],n:[-20,8,0],c:[-14,12,0]});
    /* o tranco: a coleira segura, o resto do corpo continua */
    const Y1=w({r:[0,.03,.16],b:[-26,0,0],l:[-10,0,0],p:[-14,0,4],n:[-16,0,0],c:[-22,0,8],sE:0,sD:0,maoE:[.46,1.50,.96],maoD:[-.50,1.44,.92],gE:[-110,0,20],gD:[-110,0,-20],dE:[-4,10,0],dD:[-4,10,0],peE:[.20,.18,.62,-24,10],peD:[-.21,.10,.40,-16,-10]}),Y2=w({r:[.02,-.50,.10],b:[54,6,4],l:[12,0,0],p:[14,0,4],n:[4,6,0],c:[18,10,12],sE:0,sD:0,maoE:[.52,.16,.86],maoD:[-.50,.16,.92],gE:[-88,-10,0],gD:[-88,10,0],dE:[2,8,0],dD:[2,8,0],peE:[.22,.06,-.46,76,14],peD:[-.23,.06,-.62,82,-14]}),Y3=w({...Y2,r:[-.01,-.52,.08],b:[58,-4,-3],c:[24,-8,-10]});
    /* arranca o grampo da parede com as duas mãos */
    const Z1=w({r:[-.04,-.16,-.04],b:[12,30,0],p:[6,18,0],sD:0,sE:0,maoD:[-.30,1.02,.62],maoE:[-.08,1.12,.70],gD:[-70,40,0],gE:[-70,60,0],dD:[88,70,50],dE:[88,70,50]}),Z2=w({...Z1,r:[.10,-.28,-.24],b:[-10,-34,0],p:[-6,-26,0],n:[14,20,0],maoD:[.10,1.18,.60],maoE:[.38,1.26,.52],peE:[.26,0,.10,0,30],peD:[-.24,0,-.50,30,-10]}),Z3=w({...Z2,r:[.16,-.12,-.36],b:[-20,-60,0],maoD:[.60,1.40,.40],maoE:[.76,1.50,.20]});
    /* chicote de corrente: braço direito por fora, corpo inteiro atrás */
    const X1=w({r:[.04,-.12,-.10],b:[2,-60,0],l:[2,-16,0],p:[2,-26,0],n:[8,50,0],sD:0,maoD:[-.86,1.62,-.10],gD:[-20,-70,-40],dD:[90,72,50],peD:[-.24,0,-.40,10,-40],peE:[.20,0,.18,0,0]}),X2=w({r:[-.02,-.22,.20],b:[14,40,0],l:[6,14,0],p:[8,18,0],n:[4,-26,0],sD:0,maoD:[.10,1.10,1.28],gD:[-84,20,0],dD:[90,72,50],peD:[-.20,.05,-.44,36,-10],peE:[.20,0,.38,0,24]}),X3=w({...X2,b:[12,76,0],maoD:[.92,1.00,.70],gD:[-80,80,0]});
    const DR=w({r:[.02,-.12,-.18],b:[-8,8,5],p:[-6,10,5],n:[10,-10,0],c:[-14,-10,12],peD:[-.21,0,-.48,16,-14]});
    const V1=w({r:[.03,-.16,-.10],b:[-8,0,6],p:[-4,0,6],n:[-6,0,0],c:[-20,8,14],sE:0,sD:0,maoE:[.44,1.24,.62],maoD:[-.40,1.10,.66],dE:[6,10,4],dD:[6,10,4]}),V2=w({r:[.02,-.52,.02],b:[24,0,4],l:[8,0,0],p:[6,0,4],n:[10,0,0],c:[24,8,16],sE:0,sD:0,maoE:[.44,.62,.56],maoD:[-.42,.52,.60],gE:[-24,0,6],gD:[-24,0,-6],peE:[.21,.06,-.52,76,14],peD:[-.22,.06,-.60,80,-14]}),V3=w({r:[.02,-.47,.36],b:[80,0,2],l:[4,0,0],p:[3,0,1],n:[-2,0,0],c:[4,22,14],sE:0,sD:0,maoE:[.62,.09,1.00],maoD:[-.56,.09,1.18],gE:[-88,-24,0],gD:[-88,20,0],dE:[8,14,6],dD:[8,14,6],peE:[.22,.05,-.62,84,18],peD:[-.24,.05,-.72,86,-18]});
    const seqR=(K,k=1)=>{const f=chave(K);return t=>vivoR(f(t),t,k);};
    return{
      espera:{n:'Agarrado à porta',dur:7,laco:1,f:esperaR},
      anda:{n:'Arrasta a porta',dur:1.9,laco:1,v:.72/(1.9*.64),f:passoR(1.9,.72,12)},
      toma:{n:'Toma fôlego',dur:.85,f:seqR([[0,R0],[.45,w({r:[0,-.14,-.22],b:[2,0,0],n:[-2,0,0],c:[-14,0,0],peD:[-.22,0,-.52,26,-14],peE:[.20,0,-.02,0,14]})],[.70,w({r:[0,-.18,-.24],b:[8,0,0],c:[-16,0,0],peD:[-.22,0,-.52,30,-14],peE:[.20,0,-.02,0,14]})],[.85,w({r:[0,-.12,.02],b:[20,0,0],p:[6,0,0]})]],.6)},
      corre:{n:'Investida',dur:.78,laco:1,v:1.02/(.78*.64),f:passoR(.78,1.02,26,{p:[8,0,0],yb:1.36})},
      braco:{n:'Braçada',dur:1.7,fases:[.70,.98],f:seqR([[0,R0],[.52,A1],[.64,A1],[.80,A2,'q'],[.98,A3,'l'],[1.15,A3],[1.7,R0]],.4)},
      prensa:{n:'Prensa',dur:3.0,fases:[1.02,1.18],f:seqR([[0,R0],[.66,Q1],[.86,Q1],[1.10,Q2,'q'],[1.22,Q3,'b'],[2.0,Q3],[3.0,R0]],.4)},
      tranco:{n:'A corrente segura',dur:4.3,aberto:[.16,3.4],f:seqR([[0,R0],[.12,Y1,'b'],[.26,Y1],[.62,Y2,'q'],[1.6,Y3],[2.4,Y2],[3.2,Y3],[4.3,R0]],1)},
      arranca:{n:'Arranca o grampo',dur:2.5,solta:1.42,f:seqR([[0,R0],[.55,Z1],[1.35,Z2],[1.52,Z3,'b'],[1.8,Z3],[2.5,R0]],.8)},
      chicote:{n:'Chicote',dur:2.0,fases:[.86,1.22],f:seqR([[0,R0],[.62,X1],[.80,X1],[1.00,X2,'q'],[1.22,X3,'l'],[1.42,X3],[2.0,R0]],.4)},
      dano:{n:'Dano',dur:.6,f:seqR([[0,R0],[.11,DR,'b'],[.6,R0]],.4)},
      morte:{n:'Morte',dur:4.6,f:t=>vivoR(chave([[0,R0],[.40,V1,'b'],[1.0,V1],[1.55,V2,'q'],[2.5,V2],[3.05,V3,'q'],[4.6,V3]])(t),t,1-ss(1.6,3.0,t))}};})();
    return{MC,MP,MR,li};})();
  V8.par={...S1,...S2,...S3,Corpo,material};
}
