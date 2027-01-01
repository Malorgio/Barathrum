/* ---------- V8.89zh2 — AS HORTAS DE ALDERMERE ----------
   Felipe, 01/01/2027: as hortas da cidade do rio estavam low poly (o repolho era um cubo e a terra, uma tampa cinza).
   Aqui o canteiro é terra de verdade, revolvida e abaulada, com tábua, estaca e quatro plantas com folha curva:
   repolho, cebola, beterraba e ervilha na vara. Os lugares quem dá é 89zh3 (canteiros); cada planta é um molde repetido. */
if(V8.ALDRIO){
  const {ss,mix,clamp}=V8,PI=Math.PI,PI2=PI*2,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),H=V8.hortaAld={};
  /* ================= MOLDE: folha em grade, com nervura, concha e babado ================= */
  const Molde=()=>{const o={p:[],u:[],c:[],i:[]};
    /* q(s,t) devolve o ponto; s anda do pé à ponta, t de uma beira à outra */
    const pano=(ns,nt,q,cor,uv)=>{const b=o.p.length/3;for(let j=0;j<=ns;j++)for(let i=0;i<=nt;i++){const s=j/ns,t=i/nt*2-1,a=q(s,t),k=cor(s,t);o.p.push(a[0],a[1],a[2]);o.c.push(k[0],k[1],k[2]);const w=uv?uv(s,t):[t*.5+.5,s];o.u.push(w[0],w[1]);}
      for(let j=0;j<ns;j++)for(let i=0;i<nt;i++){const k=b+j*(nt+1)+i;o.i.push(k,k+1,k+nt+2,k,k+nt+2,k+nt+1);}};
    o.pano=pano;
    o.geo=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(o.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setIndex(o.i);g.computeVertexNormals();return g;};
    return o;};
  const cor=(hex,k=1)=>{const c=new THREE.Color(hex);return[c.r*k,c.g*k,c.b*k];},mc=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)],es=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
  /* folha larga: nasce no pé em direção az, com a subida indo de e0 a e1; larg(s) dá a meia largura */
  const folha=(M,az,o)=>{const{L,W,e0,e1,r0=.01,y0=.01,concha=.35,babado=0,ns=5,nt=4,c0,c1,sd=0,forma=s=>s<.55?mix(.34,1,ss(-.05,.55,s)):Math.sqrt(Math.max(.02,1-Math.pow((s-.55)/.45,2.4))),talo=0}=o,ca=Math.cos(az),sa=Math.sin(az),R=[r0],Y=[y0],E=[],N=12;
    for(let k=0;k<=N;k++)E.push(mix(e0,e1,Math.pow(k/N,1.2)));for(let k=1;k<=N;k++){R.push(R[k-1]+Math.cos(E[k])*L/N);Y.push(Y[k-1]+Math.sin(E[k])*L/N);}
    const le=(A,s)=>{const x=s*N,i=Math.min(N-1,x|0);return mix(A[i],A[i+1],x-i);};
    M.pano(ns,nt,(s,t)=>{const r=le(R,s),y=le(Y,s),e=le(E,s),w=W*(s<talo?.10+.10*s/talo:forma((s-talo)/(1-talo))),ab=Math.abs(t),bb=babado*Math.sin(t*7.3+s*11+sd)*ab*ab*ss(.15,.5,s),up=concha*w*ab*ab+bb,lat=t*w*(1-.12*concha*ab);
      /* o lado sobe na direção da normal da folha */const nr=-Math.sin(e),ny=Math.cos(e),rr=r+nr*up;return[ca*rr-sa*lat,y+ny*up,sa*rr+ca*lat];},
      (s,t)=>{const a=Math.abs(t),k=mix(.42,1,ss(0,.45,s))*mix(1,.90,a);return es(mc(c0,c1,ss(.1,.9,s*.7+a*.3)),k);});};
  /* ================= PLANTAS ================= */
  const P={
    /* repolho: saia de folha grande e azulada, deitada na terra, e a cabeça fechada, folha sobre folha */
    repolho(perto,sd){const M=Molde(),r=V8.rnd(900+sd),a0=r()*6,cf=cor(0x7f9c72),cb=cor(0x9db886),cc=cor(0xb9cc96),n=perto?9:6;
      for(let k=0;k<n;k++){const f=k/n,fora=k<(perto?5:3);folha(M,a0+k*2.4+r()*.2,{L:(fora?.27:.21)*(.9+r()*.2),W:(fora?.145:.125)*(.9+r()*.2),e0:fora?.25+r()*.12:.55,e1:fora?.35+r()*.5:1.45,r0:.025,y0:.02+f*.03,concha:fora?.45:.75,babado:perto?.014:0,ns:perto?6:3,nt:perto?4:2,c0:cb,c1:fora?es(cf,.86+r()*.2):cf,sd:k*3});}
      /* cabeça: gomos que se cobrem, um pouco maiores que a esfera de dentro */
      const Rb=.098,Yb=.115,g=perto?5:1;if(!perto)M.pano(5,8,(s,t)=>{const a=t*PI,q=PI*(.95-.95*s),R=Rb*1.06;return[Math.cos(a)*Math.sin(q)*R,Yb+Math.cos(q)*R*.9,Math.sin(a)*Math.sin(q)*R];},(s)=>es(cc,mix(.45,1,ss(0,.6,s))),(s,t)=>[t*1.5+.5,s]);
      for(let k=0;perto&&k<g;k++){const az=a0+1+k*PI2/g,ab=1.25,R=Rb*(1+.035*(k%3)+.02*r()),gira=.25+.2*r();M.pano(6,5,(s,t)=>{const q=PI*(.93-.98*s),a=az+t*ab*(.55+.45*Math.sin(PI*clamp(s*.9+.1,0,1)))+gira*s,bo=R*(1+.05*Math.abs(t)**3*ss(.2,.6,s));return[Math.cos(a)*Math.sin(q)*bo,Yb+Math.cos(q)*bo*.9,Math.sin(a)*Math.sin(q)*bo];},(s,t)=>es(mc(cc,cb,Math.abs(t)*.6),mix(.42,1,ss(0,.55,s))*mix(1,.86,Math.abs(t))));}
      return M.geo();},
    /* cebola: folha oca e fina, em arco, algumas quebradas, e o ombro do bulbo para fora da terra */
    cebola(perto,sd){const M=Molde(),r=V8.rnd(1500+sd),n=perto?7:4,c0=cor(0xa9b87c),c1=cor(0x6f8a5c),c2=cor(0xa39a5e);
      for(let k=0;k<n;k++){const az=k*2.4+r()*.5,L=.30+r()*.20,qb=r()<.22;folha(M,az,{L,W:perto?.0095:.015,e0:1.45-r()*.15,e1:qb?-.5:.75-r()*.6,r0:.006,y0:.02,concha:1.1,ns:perto?4:3,nt:perto?2:1,c0,c1:qb?c2:es(c1,.85+r()*.3),forma:s=>Math.pow(1-s,.45)*(.75+.25*ss(0,.15,s))});}
      const cs=cor(0xb08a5a);M.pano(2,perto?7:5,(s,t)=>{const a=t*PI,q=PI*(.62-.60*s);return[Math.cos(a)*Math.sin(q)*.027,.004+Math.cos(q)*.026,Math.sin(a)*Math.sin(q)*.027];},s=>es(cs,mix(.45,1,s)),()=>[.5,.02]);return M.geo();},
    /* beterraba: talo vinho, folha comprida com a nervura da mesma cor */
    beterraba(perto,sd){const M=Molde(),r=V8.rnd(2100+sd),n=perto?8:5,t0=cor(0x7a2436),c1=cor(0x5f7f45),c2=cor(0x6a4a44);
      for(let k=0;k<n;k++){const f=k/n,az=k*2.4+r()*.4;folha(M,az,{L:.25+r()*.11,W:.046+r()*.016,e0:1.35-f*.25,e1:.55-r()*.75+f*.5,r0:.012,y0:.0,concha:.30,babado:perto?.011:0,ns:perto?6:4,nt:perto?4:2,c0:t0,c1:r()<.2?c2:es(c1,.85+r()*.3),sd:k,talo:.34,forma:s=>Math.pow(Math.sin(PI*Math.pow(clamp(s,.01,.99),.62)),.75)});}return M.geo();},
    /* ervilha: três varas amarradas no alto e a trepadeira em volta */
    ervilha(perto,sd){const M=Molde(),r=V8.rnd(2700+sd),vp=cor(0x8a7558),c1=cor(0x7c9a58),c2=cor(0x93ad68),A=1.45,pes=[0,1,2].map(k=>{const a=k*PI2/3+sd;return V(Math.cos(a)*.24,-.05,Math.sin(a)*.24);}),alto=V(0,A,0);
      for(const p of pes){const d=alto.clone().addScaledVector(alto.clone().sub(p).normalize(),.16).sub(p),n=perto?6:3;M.pano(1,n,(s,t)=>{const a=t*PI;return[p.x+d.x*s+Math.cos(a)*.011,p.y+d.y*s,p.z+d.z*s+Math.sin(a)*.011];},s=>es(vp,mix(.6,1,s)),()=>[.5,.02]);}
      /* rama: um fio que sobe cada vara em espiral, e a folha sai dele aos pares, mais cheia embaixo */
      const cola=(q,h,M2)=>{const b=M.p.length/3;for(let i=0;i<M2.p.length;i+=3)M.p.push(M2.p[i]+q.x,M2.p[i+1]+h,M2.p[i+2]+q.z);M.u.push(...M2.u);M.c.push(...M2.c);for(const i of M2.i)M.i.push(b+i);},
        fio=(p,f,g)=>{const q=p.clone().lerp(alto,f),a=f*15+g;q.x+=Math.cos(a)*.022;q.z+=Math.sin(a)*.022;return q;};
      if(perto)pes.forEach((p,g)=>M.pano(16,1,(s,t)=>{const q=fio(p,s*.98,g*2);return[q.x+t*.004,q.y,q.z+t*.004];},()=>es(c1,.7),()=>[.5,.02]));
      const nf=perto?150:54;for(let k=0;k<nf;k++){const f=Math.pow((k+.5)/nf,1.12),q=fio(pes[k%3],f*.99,(k%3)*2),az=Math.atan2(q.z,q.x)+(r()-.5)*4.4,w=(perto?.036:.068)*(.75+r()*.55)*mix(1.15,.62,f),M2=Molde();folha(M2,az,{L:w*2,W:w*.82,e0:.7-r()*.5,e1:-.5-r()*.9,r0:.012,y0:0,concha:.4,ns:perto?6:2,nt:2,c0:es(c1,.8),c1:mc(c1,c2,r()),sd:k,/* folíolo oval, de ponta redonda */forma:perto?s=>Math.sqrt(Math.max(.03,1-Math.pow(Math.abs(s*2-1+.12*(1-s)),2.3))):s=>Math.pow(Math.sin(PI*Math.pow(clamp(s,.02,.98),.62)),.8)});cola(q,q.y,M2);}
      /* vagem pendurada e flor branca, só de perto */
      if(perto)for(let k=0;k<16;k++){const f=.25+.7*r(),q=fio(pes[k%3],f,(k%3)*2),az=r()*6.28,M2=Molde(),fl=r()<.4;folha(M2,az,fl?{L:.032,W:.019,e0:.4,e1:1.3,r0:.03,concha:.6,ns:2,nt:2,c0:cor(0xd8d6c4),c1:cor(0xeeeade)}:{L:.075,W:.0085,e0:-.6,e1:-1.45,r0:.02,concha:1.3,ns:3,nt:2,c0:c2,c1:cor(0xa8bd74),forma:s=>Math.pow(Math.sin(PI*clamp(s,.03,.97)),.4)});cola(q,q.y,M2);}
      return M.geo();}};
  H.P=P;
  /* ================= MATERIAL: nervura, manchas e luz que atravessa a folha ================= */
  const pinta=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=V8.rnd(77);g.fillStyle='#b9b9b2';g.fillRect(0,0,256,256);
    for(let i=0;i<900;i++){const q=2+r()*9;g.fillStyle=`rgba(${r()<.5?'70,78,60':'235,238,220'},${.03+r()*.07})`;g.beginPath();g.ellipse(r()*256,r()*256,q,q*.6,r()*3,0,7);g.fill();}
    /* a base da folha é v=0, embaixo na imagem */const risco=(L,w,a)=>{for(const[lw,al,co]of[[w*2.6,a*.35,'60,70,50'],[w,a,'246,248,232']]){g.strokeStyle=`rgba(${co},${al})`;g.lineWidth=lw;g.lineCap='round';g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}};
    for(const s of[-1,1])for(let k=0;k<8;k++){const y=246-k*29,L=[];for(let i=0;i<=8;i++){const t=i/8;L.push([128+s*t*122,y-34*t-18*t*t+Math.sin(t*6+k)*2]);}risco(L,2.4-k*.12,.62);for(let m=2;m<8;m+=2){const[x,z]=L[m];risco([[x,z],[x+s*12,z-16],[x+s*17,z-30]],1,.35);}}
    risco([[128,256],[127,160],[129,70],[128,6]],6,.9);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;};
  const material=()=>{const t=pinta(),m=new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:1.1,vertexColors:true,side:THREE.DoubleSide,roughness:.72,metalness:0,envMapIntensity:.7});m.name='folhaHorta';m.userData.v8a=true;
    m.onBeforeCompile=s=>{s.uniforms.uTime=V8.uTime;s.uniforms.uWind=V8.uWind;
      /* folha contra o sol não fica preta: a luz atravessa */
      s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
        reflectedLight.indirectDiffuse*=1.5;
        #if NUM_DIR_LIGHTS>0
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.7)*directionalLights[0].color*(.10+.34*max(0.,-dot(normal,directionalLights[0].direction)))*RECIPROCAL_PI;
        #endif`);s.vertexShader='uniform float uTime,uWind;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
      {vec3 ip=instanceMatrix[3].xyz;float k=position.y*position.y*min(1.,position.y*2.2);transformed.x+=k*(.10*uWind+(.03+.10*uWind)*sin(uTime*2.3+ip.x*.9+ip.z*.5+position.z*4.));transformed.z+=k*(.02+.06*uWind)*sin(uTime*1.7+ip.z*.8);}
      #endif`);};m.customProgramCacheKey=()=>'ald-folha-horta';return m;};
  /* ================= PÔR NO LUGAR ================= */
  /* L: canteiros {x,z,ux,uz,tp,n}; cada um guarda as suas plantas em seguida, e a escolha perto/longe copia o bloco inteiro */
  H.canteiros=(L,{raiz,M,DQ,R})=>{const T=['repolho','cebola','beterraba','ervilha'],mat=material(),ter={p:[],n:[],u:[],a:[],l:[],i:[]},N=T.map(()=>[]),q=new THREE.Quaternion(),e=new THREE.Euler(),m=new THREE.Matrix4(),HX=3,HZ=.64;
    for(const c of L){const{x,z,ux,uz,tp}=c,ch=(u,v)=>groundH(x+ux*u-uz*v,z+uz*u+ux*v),yb=(u,v)=>{/* leira abaulada, com torrão e o sulco de cada fileira */const a=Math.abs(v)/HZ,b=Math.abs(u)/HX;return ch(u,v)+(.17*(1-Math.pow(a,4)*.35)+.030*(V8.noise(x+u*5.3,z+v*5.3)-.5)*2+.022*(V8.noise(x*2+u*15,z+v*15)-.5)*2)*(1-ss(.965,1,b)*.5);};
      /* terra */{const nu=20,nv=6,b=ter.p.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=(i/nu*2-1)*HX,v=(j/nv*2-1)*HZ,y=yb(u,v),d=.09,gx=(yb(u+d,v)-yb(u-d,v))/(2*d),gz=(yb(u,v+d)-yb(u,v-d))/(2*d),l=1/hyp(gx,1,gz),X=x+ux*u-uz*v,Z=z+uz*u+ux*v,k=.62+.5*V8.noise(X*1.9,Z*1.9);ter.p.push(X,y,Z);ter.n.push((-gx*ux+gz*uz)*l,l,(-gx*uz-gz*ux)*l);ter.u.push(X/2,Z/2);ter.a.push(210,0,0,clamp(62*k,0,255));ter.l.push(clamp(50*k,0,255),clamp(40*k,0,255));}
        for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=b+j*(nu+1)+i;ter.i.push(k,k+nu+1,k+nu+2,k,k+nu+2,k+1);}}
      /* tábuas: duas compridas e duas de topo, cada uma com o seu desnível, e estaca nos cantos e no meio */
      const o=DQ.em(x,z),pt=(u,v,y)=>[x+ux*u-uz*v,y,z+uz*u+ux*v],tab=(u0,v0,u1,v1)=>{const ya=ch(u0,v0)+.10+(R()-.5)*.03,yb_=ch(u1,v1)+.10+(R()-.5)*.03;o.pau('madeira',pt(u0,v0,ya),pt(u1,v1,yb_),.045,.24,{t:.30+R()*.14});};
      for(const s of[-1,1]){const meio=(R()-.5)*.8;tab(-HX-.03,s*(HZ+.02),meio,s*(HZ+.02));tab(meio,s*(HZ+.02),HX+.03,s*(HZ+.02));tab(s*(HX+.01),-HZ,s*(HX+.01),HZ);for(const u of[-HX-.01,meio,HX+.01]){const a=pt(u,s*(HZ+.07),ch(u,s*(HZ+.07))-.1),h=.28+R()*.09;o.pau('madeira',a,[a[0]+(R()-.5)*.02,a[1]+.1+h,a[2]+(R()-.5)*.02],.05,.05,{t:.34+R()*.12});}}
      /* plantas: fileira quase reta, com falha */const[du,fil]=[[.50,[-.30,.30]],[.17,[-.40,-.13,.13,.40]],[.32,[-.36,0,.36]],[.86,[0]]][tp],A=[];for(let u=-HX+.28;u<=HX-.24;u+=du)for(const[k,v0]of fil.entries()){if(R()<.06)continue;const uu=u+(k%2)*du*.5+(R()-.5)*du*.22,v=v0+(R()-.5)*.05;if(uu>HX-.2)continue;const s=(.80+R()*.42)*(tp===0?1.12:1),X=x+ux*uu-uz*v,Z=z+uz*uu+ux*v;m.compose(V(X,yb(uu,v)-.008,Z),q.setFromEuler(e.set((R()-.5)*.14,R()*6.28,(R()-.5)*.14)),V(s,s*(.9+R()*.2),s));const b=.86+R()*.26;A.push([m.clone(),[b*(.96+R()*.10),b,b*(.92+R()*.10)],A.length%2]);}
      N[tp].push({x,z,A});}
    {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ter.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(ter.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(ter.u,2));g.setAttribute('aA',new THREE.BufferAttribute(new Uint8Array(ter.a),4,true));g.setAttribute('aL',new THREE.BufferAttribute(new Uint8Array(ter.l),2,true));g.setIndex(ter.i);g.computeBoundingSphere();const t=new THREE.Mesh(g,M.chaoRio);t.name='terraHorta';t.userData={keep:true};t.receiveShadow=true;t.matrixAutoUpdate=false;raiz.add(t);}
    /* dois moldes por planta, e duas distâncias */const IM=[];let tri=[0,0];
    N.forEach((B,i)=>{for(const k of[0,1]){const tot=B.reduce((a,c)=>a+c.A.filter(p=>p[2]===k).length,0);if(!tot)continue;const Bl=B.map(c=>{const A=c.A.filter(p=>p[2]===k),mt=new Float32Array(A.length*16),co=new Float32Array(A.length*3);A.forEach((p,j)=>{mt.set(p[0].elements,j*16);co.set(p[1],j*3);});return{x:c.x,z:c.z,mt,co,n:A.length};}),I=[true,false].map(perto=>{const g=P[T[i]](perto,k+1),o=new THREE.InstancedMesh(g,mat,tot);tri[perto?0:1]+=g.index.count/3*tot;o.name='horta:'+T[i];o.userData={keep:true};o.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(tot*3),3);o.castShadow=perto;o.receiveShadow=true;o.frustumCulled=false;o.count=0;o.visible=false;raiz.add(o);return o;});IM.push({Bl,I});}});
    H.tri=tri;H.n=L.length;let ux_=1e9,uz_=1e9;
    H.escolhe=c=>{if(hyp(c.x-ux_,c.z-uz_)<1.5)return;ux_=c.x;uz_=c.z;let a=0;for(const{Bl,I}of IM){const n=[0,0];for(const b of Bl){const d=hyp(b.x-c.x,b.z-c.z);if(d>150)continue;const v=d<H.PERTO?0:1;I[v].instanceMatrix.array.set(b.mt,n[v]*16);I[v].instanceColor.array.set(b.co,n[v]*3);n[v]+=b.n;}for(const v of[0,1]){const o=I[v];o.count=n[v];o.visible=n[v]>0;if(n[v]){o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true;}}a+=n[0];}H.perto=a;};H.PERTO=13;};
}
