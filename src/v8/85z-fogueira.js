/* ---------- V8.9z — O CORPO DA FOGUEIRA ----------
   Pedra partida, tora de casca com a ponta em carvão, leito de brasa, chão queimado.
   Um corpo só para toda fogueira de chão do mundo. O fogo acende a face de dentro:
   quem lê onde há fogo é o próprio material (V8.fogoU, alimentado pelo 86). */
{
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI2=Math.PI*2,hyp=Math.hypot,NF=8;
  const U=V8.fogoU={S:{value:Array.from({length:NF},()=>new THREE.Vector4(0,-900,0,0))},AZ:{value:new Float32Array(NF)},FK:{value:new Float32Array(NF)}};

  /* ================= O FOGO NA MATÉRIA ================= */
  /* cada vértice acha o fogo a que pertence; o ponto recebe o clarão pelo lado que olha para ele */
  const aceso=(sh,brasa)=>{sh.uniforms.fS=U.S;sh.uniforms.fAZ=U.AZ;sh.uniforms.fFK=U.FK;sh.uniforms.fT=V8.uTime;
    sh.vertexShader=`uniform vec4 fS[${NF}];uniform float fAZ[${NF}],fFK[${NF}];varying vec4 vFg;varying float vAz;varying vec3 vFl;${brasa?'attribute float brz;varying float vBz;':''}\n`+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      {vec3 wF=(modelMatrix*vec4(position,1.)).xyz;vFl=position;vFg=vec4(0.,1.,0.,0.);vAz=0.;float mF=4.;for(int i=0;i<${NF};i++){vec3 dF=fS[i].xyz+vec3(0.,.22,0.)-wF;float lF=dot(dF,dF);if(lF<mF&&fS[i].w>0.){mF=lF;vFg=vec4(dF,fFK[i]);vAz=fAZ[i];}}${brasa?'vBz=brz;':''}}`);
    sh.fragmentShader=`uniform float fT;varying vec4 vFg;varying float vAz;varying vec3 vFl;${brasa?'varying float vBz;':''}
      float hF(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*45758.5);}
      float nF(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hF(i),hF(i+vec3(1,0,0)),f.x),mix(hF(i+vec3(0,1,0)),hF(i+vec3(1,1,0)),f.x),f.y),mix(mix(hF(i+vec3(0,0,1)),hF(i+vec3(1,0,1)),f.x),mix(hF(i+vec3(0,1,1)),hF(i+vec3(1,1,1)),f.x),f.y),f.z);}\n`+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      {float lF=length(vFg.xyz);vec3 nW=inverseTransformDirection(normal,viewMatrix);float tr=.80+.28*sin(fT*7.3+vFl.x*2.)*sin(fT*3.1+vFl.z*3.)+.12*sin(fT*13.7);
       float fF=max(dot(nW,vFg.xyz/max(lF,.01))*.85+.15,0.)*vFg.w*tr/(lF*lF*4.5+.30);
       totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(2.6,.86,.20),vec3(.22,.72,2.5),vAz)*fF;
       ${brasa?`/* carvão: a fresta guarda o calor, a face esfria em cinza */
       if(vBz>.02){float a=abs(nF(vFl*26.)-.5)*2.,b=abs(nF(vFl*57.+9.)-.5)*2.,fr=(1.-smoothstep(.0,.11,a))*.75+(1.-smoothstep(.0,.14,b))*.40,vv=smoothstep(.25,.85,nF(vec3(vFl.xz*6.,fT*.45)+vFl.y*5.));
        totalEmissiveRadiance+=mix(vec3(2.3,.34,.03),vec3(.06,.42,2.1),vAz)*fr*vv*smoothstep(.25,.95,vBz)*vFg.w*1.15;}`:''}}`);};
  const pedM=new THREE.MeshStandardMaterial({color:0xb9b2a8,roughness:.97,vertexColors:true});pedM.userData.v8a=true;
  V8.tresLados(pedM,sh=>aceso(sh,false),'fogueira');
  const madM=new THREE.MeshStandardMaterial({map:V8.TX.barkD,normalMap:V8.TX.barkN,normalScale:new THREE.Vector2(1.5,1.5),roughness:.96,vertexColors:true,color:0xb0a290});madM.userData.v8a=true;
  /* uv acima de 50: topo serrado, com anéis; abaixo de -50: cor lisa (folha, graveto, lasca) */
  madM.onBeforeCompile=sh=>{aceso(sh,true);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`if(vMapUv.x>50.){vec2 c=vMapUv-vec2(100.,0.);float r=length(c)*(1.+.10*nF(vec3(c*6.,1.))),an=.5+.5*sin(r*46.+nF(vec3(c*9.,4.))*4.);diffuseColor.rgb*=mix(vec3(.50,.34,.19),vec3(.30,.19,.10),an*.7)*(1.-.5*smoothstep(.72,1.,r));}
      else if(vMapUv.x<-50.)diffuseColor.rgb*=.75+.5*nF(vFl*40.);else{
      #include <map_fragment>
      }`).replace('#include <normal_fragment_maps>','if(abs(vMapUv.x)<50.){\n#include <normal_fragment_maps>\n}');};madM.customProgramCacheKey=()=>'fogueira-mad1';
  /* chão queimado: cinza no meio, fuligem em volta, beira comida */
  const chM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});chM.userData.v8a=true;
  chM.onBeforeCompile=sh=>{aceso(sh,false);sh.vertexShader='varying vec2 vGu;\n'+sh.vertexShader.replace('#include <begin_vertex>','vGu=uv;\n#include <begin_vertex>').replace('#include <project_vertex>',`#include <project_vertex>
/* a malha do relevo é mais grossa que a altura lida: só a profundidade chega um palmo à frente */{vec4 qz=projectionMatrix*vec4(mvPosition.xyz*(1.-.10/max(.6,length(mvPosition.xyz))),1.);gl_Position.z=qz.z/qz.w*gl_Position.w;}`);
    sh.fragmentShader='varying vec2 vGu;\n'+sh.fragmentShader.replace('#include <map_fragment>',`{float r=length(vGu),a=nF(vFl*3.1),b=nF(vFl*9.),c=nF(vFl*31.),g=nF(vFl*74.),e=r+(a-.5)*.42+(b-.5)*.20;
      vec3 terra=vec3(.040,.031,.024)*(.55+c*.9),ful=vec3(.012,.010,.009)*(.6+g),cin=vec3(.17,.16,.15)*(.45+.75*c)*(.7+.5*g);
      float kC=(1.-smoothstep(.20,.46,e))*smoothstep(.30,.60,b*.6+c*.5);vec3 q=mix(terra,ful,1.-smoothstep(.38,.80,e));q=mix(q,cin,kC*.85);/* cisco e lasca de carvão */q=mix(q,vec3(.006),smoothstep(.50,.60,nF(vec3(vFl.x*.8+vFl.z*.6,2.,vFl.z*.8-vFl.x*.6)*23.)*nF(vec3(vFl.x*.5-vFl.z*.87,5.,vFl.z*.5+vFl.x*.87)*61.)*1.5)*.8);
      diffuseColor.rgb=q;diffuseColor.a=(1.-smoothstep(.55,.98,e))*.94;}`);};chM.customProgramCacheKey=()=>'fogueira-chao2';

  /* ================= PEÇAS ================= */
  /* solda os vértices de mesma posição para a quina vir da forma, não do triângulo */
  const solda=g=>{const p=g.attributes.position,M=new Map(),P=[],I=[];for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)*1e4)+','+Math.round(p.getY(i)*1e4)+','+Math.round(p.getZ(i)*1e4);let q=M.get(k);if(q===undefined){q=P.length/3;M.set(k,q);P.push(p.getX(i),p.getY(i),p.getZ(i));}I.push(q);}
    const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setIndex(I);return o;};
  /* pedra partida: bola cortada por planos, cada corte quase chato, e a pele do tempo por cima */
  const PED=Array.from({length:6},(_,s)=>{const r=V8.rnd(4100+s*37),g=solda(new THREE.IcosahedronGeometry(1,7)),p=g.attributes.position,v=V(),C=Array.from({length:11},()=>[V(r()-.5,(r()-.42)*.9,r()-.5).normalize(),.50+r()*.30]),col=[];
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);for(const[q,d]of C){const e=v.dot(q)-d;if(e>0)v.addScaledVector(q,-e*.95);}const n=V8.fbm(v.x*2.3+s*9,v.y*2.3+v.z*2.1+4,3)-.5,m=V8.fbm(v.x*8+s,v.y*8+v.z*7,2)-.5;v.multiplyScalar(1+n*.16+m*.055);p.setXYZ(i,v.x,v.y,v.z);const t=.74+n*.8+m*.5;col.push(t,t,t);}
    g.computeVertexNormals();g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.count*2),2));return g;});
  /* monte de madeira: uma malha só, com cor e calor por vértice */
  const monte=()=>{const P=[],U_=[],K=[],B=[],I=[];return{P,I,v(a,u,w,c,b){P.push(a.x,a.y,a.z);U_.push(u,w);K.push(c[0],c[1],c[2]);B.push(b);return P.length/3-1;},
    fim(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setAttribute('brz',new THREE.Float32BufferAttribute(B,1));g.setIndex(I);g.computeVertexNormals();return g;}};};
  /* tora: torta, com nó e casca; queima(p) devolve 0 (viva) a 1 (carvão) */
  const tora=(M,a,b,r0,r1,R,queima,lados=13)=>{const d=b.clone().sub(a),L=d.length(),n=Math.max(4,Math.round(L/.075));d.normalize();const s=V(-d.z,0,d.x);if(s.lengthSq()<1e-4)s.set(1,0,0);s.normalize();const o=d.clone().cross(s),fa=R()*9,cv=(R()-.5)*.10*L,cw=(R()-.5)*.06*L,no=R()*.6+.2,na=R()*PI2,p=V();let ant=null;const U0=R()*3;
    const anel=t=>{const c=a.clone().addScaledVector(d,t*L).addScaledVector(s,Math.sin(t*3.1)*cv).addScaledVector(o,Math.sin(t*2.4+.6)*cw),L_=[];for(let k=0;k<=lados;k++){const g=k/lados*PI2,kk=k%lados,q=queima(c),w=(V8.fbm(Math.cos(g)*1.7+fa,Math.sin(g)*1.7+t*L*5,3)-.5),nk=Math.exp(-((t-no)**2)*L*L*90-(1-Math.cos(g-na))*5);
      let r=(r0+(r1-r0)*t)*(1+w*.42+nk*.32)*(1-q*.20-q*Math.abs(V8.noise(kk*2.3+fa,t*L*16)-.5)*.35);p.copy(c).addScaledVector(s,Math.cos(g)*r).addScaledVector(o,Math.sin(g)*r);const e=(.72+w*.7)*(1-q)+.045*q;L_.push(M.v(p,U0+k/lados*.55,t*L*.9+fa,[e,e*(1-q*.03),e*(1-q*.06)],q));}return L_;};
    for(let i=0;i<=n;i++){const A=anel(i/n);if(ant)for(let k=0;k<lados;k++)M.I.push(ant[k],ant[k+1],A[k],A[k],ant[k+1],A[k+1]);ant=A;if(i===0||i===n){/* topo serrado */const t=i/n,c=a.clone().addScaledVector(d,t*L).addScaledVector(s,Math.sin(t*3.1)*cv).addScaledVector(o,Math.sin(t*2.4+.6)*cw),q=queima(c),e=q>.5?.05:.9,cc=[e,e,e],m=M.v(c,100,0,cc,q),J=[];
      for(const k of A){const z=V(M.P[k*3],M.P[k*3+1],M.P[k*3+2]),h=J.length/lados*PI2;J.push(M.v(z,100+Math.cos(h),Math.sin(h),cc,q));}for(let k=0;k<lados;k++)i?M.I.push(m,J[k],J[k+1]):M.I.push(m,J[k+1],J[k]);}}};
  const carvao=(M,x,y,z,t,R,q,cor=.05)=>{const f=[];const gx=R()*PI2,c=Math.cos(gx),s=Math.sin(gx),in_=(R()-.5)*.9;for(const[i,j,k]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]){const a=i*t*(.8+R()*.5),b=j*t*(.45+R()*.3)+a*in_,e=k*t*(.55+R()*.4);f.push(V(x+a*c-e*s,y+b,z+a*s+e*c));}
    for(const Q of[[0,3,2,1],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,4,7,3]]){const w=cor*(.6+R()*.8),i=Q.map(k=>M.v(f[k],-100,0,[w,w*.95,w*.9],q));M.I.push(i[0],i[1],i[2],i[0],i[2],i[3]);}};

  /* ================= A FOGUEIRA ================= */
  /* x,y,z: pé no mundo. r: raio da roda de pedra. alt(dx,dz): altura do chão em volta, relativa ao pé. az: fogo azul, lenha velha */
  V8.corpoFogueira=(r,seed,{alt=()=>0,az=false,seca=false}={})=>{const R=V8.rnd(seed),g=new THREE.Group(),ped=[],M4=(x,y,z,a,b,c,s,u,w)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(a,b,c)),V(s,u,w));
    /* roda: pedra de tamanho desigual, uma falha onde se senta, calços entre as grandes */
    const falha=R()*PI2;let a=0;while(a<PI2-.12){const s=(.13+R()*R()*.13)*(.8+r*.25),an=a+s/r,f=Math.abs(((an-falha+Math.PI*3)%PI2)-Math.PI);a+=s*2.05/r+R()*.07;const d=r*(.98+(R()-.5)*.14),k=f<.34?.62:1,x=Math.cos(an)*d,z=Math.sin(an)*d;
      ped.push([PED[R()*6|0],M4(x,alt(x,z)+s*k*.42,z,(R()-.5)*.5,R()*6.28,(R()-.5)*.5,s*(1.05+R()*.35)*k,s*(.85+R()*.45)*k,s*(.95+R()*.3)*k),.50+R()*.42]);
      if(R()<.55){const e=r*(1.10+R()*.35),b=an+R()*.3,q=.035+R()*.05,X=Math.cos(b)*e,Z=Math.sin(b)*e;ped.push([PED[R()*6|0],M4(X,alt(X,Z)+q*.4,Z,R()*3,R()*6,R()*3,q,q*.8,q),.5+R()*.4]);}}
    const M=monte(),dentro=c=>V8.clamp(1-(hyp(c.x,c.z)-r*.16)/(r*.44),0,1)*V8.clamp(1.5-c.y/(r*.62),.35,1),q_=c=>{const q=dentro(c);return q*q*(3-2*q);};
    /* lenha: três toras grossas que se encontram, uma longa que passa por cima da pedra, e a miúda no meio */
    const gr=.060+r*.022,n0=R()*PI2;for(let i=0;i<4;i++){const b=n0+i*PI2/4+(R()-.5)*.5,l=r*(.70+R()*.12);tora(M,V(Math.cos(b)*l,gr*.9+.02,Math.sin(b)*l),V(-Math.cos(b+.3)*r*.08,r*(.24+R()*.12),-Math.sin(b+.3)*r*.08),gr*(1+R()*.2),gr*(.72+R()*.15),R,q_);}
    {const b=falha+2.2+R()*1.2,l=r*1.42,X=Math.cos(b)*l,Z=Math.sin(b)*l;tora(M,V(X,alt(X,Z)+r*.36,Z),V(-Math.cos(b)*r*.22,r*.20,-Math.sin(b)*r*.22),gr*1.25,gr*.85,R,q_,15);}
    for(let i=0;i<5;i++){const b=R()*PI2,l=r*(.30+R()*.28);tora(M,V(Math.cos(b)*l,.05+R()*.05,Math.sin(b)*l),V(Math.cos(b+2.4)*l*.7,.10+R()*.16,Math.sin(b+2.4)*l*.7),.020+R()*.014,.014+R()*.008,R,q_,7);}
    /* leito: lascas de carvão empilhadas, as do meio em brasa */
    for(let i=0;i<60;i++){const b=R()*PI2,e=Math.sqrt(R())*r*.50,t=.014+R()*.022;carvao(M,Math.cos(b)*e,.03+(1-e/(r*.52))*r*.17+R()*.02,Math.sin(b)*e,t,R,V8.clamp(1.25-e/(r*.55),.15,1));}
    /* chão em volta: graveto chamuscado, folha morta, lasca */
    for(let i=0;i<15;i++){const b=R()*PI2,e=r*(1.15+R()*.95),x=Math.cos(b)*e,z=Math.sin(b)*e,c=R()*PI2,l=.07+R()*.16,x2=x+Math.cos(c)*l,z2=z+Math.sin(c)*l,f=R();tora(M,V(x,alt(x,z)+.014,z),V(x2,alt(x2,z2)+.016+R()*.03,z2),.006+R()*.007,.004,R,()=>f<.5?.24:.05,4);}
    for(let i=0;i<9;i++){const b=R()*PI2,e=r*(1.05+R()*.7),x=Math.cos(b)*e,z=Math.sin(b)*e;carvao(M,x,alt(x,z)+.010,z,.010+R()*.014,R,0);}
    if(!seca)for(let i=0;i<16;i++){const b=R()*PI2,e=r*(1.2+R()*1.1),x=Math.cos(b)*e,z=Math.sin(b)*e,y=alt(x,z)+.012,c=R()*PI2,l=.020+R()*.020,w=l*.62,dx=Math.cos(c),dz=Math.sin(c),t=.5+R()*.7,cor=[.30*t,.17*t,.075*t],up=.006+R()*.010;
      const A=M.v(V(x-dx*l,y,z-dz*l),-100,0,cor,0),B=M.v(V(x-dz*w,y+up,z+dx*w),-100,0,cor,0),C=M.v(V(x+dx*l,y+up*.6,z+dz*l),-100,0,cor,0),D=M.v(V(x+dz*w,y+up,z-dx*w),-100,0,cor,0);M.I.push(A,B,C,A,C,D,A,C,B,A,D,C);}
    const pe=V8.junta(ped,pedM,'fogo');scene.remove(pe);const ma=new THREE.Mesh(M.fim(),madM);
    const cg=new THREE.RingGeometry(0,1,40,9);{const p=cg.attributes.position,u=cg.attributes.uv,n=cg.attributes.normal;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),X=x*r*2.3,Z=-y*r*2.3;u.setXY(i,x,y);n.setXYZ(i,0,1,0);p.setXYZ(i,X,alt(X,Z)+.03,Z);}cg.computeBoundingSphere();}
    const ch=new THREE.Mesh(cg,chM);ch.renderOrder=1;ch.receiveShadow=true;for(const o of[pe,ma]){o.castShadow=o.receiveShadow=true;g.add(o);}g.add(ch);g.traverse(o=>{o.userData.keep=true;o.userData.tag='fogo';});g.userData.fogueira=true;return g;};
  /* o chão em volta de um ponto do mundo, para o corpo assentar nele */
  V8.chaoFogueira=(x,z,y)=>(dx,dz)=>V8.clamp(floorYAt('vila',x+dx,z+dz)-y,-.9,.9);
}
