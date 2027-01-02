/* ---------- V8.89yb — O CHÃO MIÚDO ----------
   O que se vê a dois passos do pé: pedra solta em ninhada, graveto, almofada de urze, samambaia baixa, ossada. Sem lâmina de capim.
   Uma janela de 100 m anda com quem anda. Cada quadra de 10 m é sempre a mesma, e a matéria é do bioma. */
if(V8.ambiente&&V8.ambiente.miudezas&&V8.ilha){
  const I=V8.ilha,A=V8.ambiente,{MD,moita,ramoM,galhoN,pedraN}=A.miudezas,{ss,mix,rnd,noise}=V8,hyp=Math.hypot,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),T=10,RL=5,W=V8.miudo={};
  const raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ---- formas ---- */
  const tinge=(g,f)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const k=f(p.getX(i),p.getY(i),p.getZ(i));c[i*3]=k;c[i*3+1]=k*.985;c[i*3+2]=k*.95;}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;};
  const seixo=sd=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,r=rnd(sd),cortes=[];for(let i=0;i<5;i++){const a=r()*6.283,y=r()*1.5-.4;cortes.push([V(Math.cos(a),y,Math.sin(a)).normalize(),.58+r()*.26]);}
    const v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);for(const[n,d]of cortes){const k=v.dot(n)-d;if(k>0)v.addScaledVector(n,-k);}p.setXYZ(i,v.x*1.15,v.y*.62,v.z*.88);}g.computeVertexNormals();return tinge(g,(x,y)=>mix(.42,1.08,ss(-.35,.35,y)));};
  const SEIXO=[seixo(5),seixo(18),seixo(44)];
  const vara=(L,a,b,ra,rb,n=4,tom=.8)=>{const h=a.distanceTo(b),g=new THREE.CylinderGeometry(rb,ra,h,n,1,true);L.push([tinge(g,(x,y)=>tom*(.8+.3*(y/h+.5))),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize()),V(1,1,1)),1]);};
  const madM=new THREE.MeshStandardMaterial({color:0x54463a,roughness:1,vertexColors:true,envMapIntensity:.5}),osM=V8.ossos.mat;madM.userData.v8a=osM.userData.v8a=true;
  /* junta põe a malha na cena; aqui só interessa a forma */const forma=(L,m)=>{const o=V8.junta(L,m,'miudo',false);scene.remove(o);return o.geometry;};
  const graveto=sd=>{const r=rnd(sd),L=[];let a=V(-.55,.02,0),d=0;for(let i=0;i<4;i++){d+=(r()-.5)*.7;const b=a.clone().add(V(.29,(r()-.4)*.05,d*.22));vara(L,a,b,.024-i*.004,.020-i*.004,4);if(i&&i<4){const s=i%2?1:-1;vara(L,a,a.clone().add(V(.17+r()*.1,.04+r()*.09,s*(.14+r()*.12))),.011,.004,3);}a=b;}return forma(L,madM);};
  const GRAV=[graveto(7),graveto(31)];
  /* ossada de bicho grande: a espinha torta, as costelas de um lado quebradas, o crânio adiante */
  const ossada=(()=>{const L=[],B=V8.ossos,ep=i=>V(-.80+i*.070,.10+.055*Math.sin(i*.24),.12*Math.sin(i*.16)),ru=i=>{const d=ep(i+.5).sub(ep(i-.5));return Math.atan2(d.x,d.z);};
    for(let i=0;i<24;i++)if(i!==19)B.vertebra(L,ep(i).x,ep(i).y,ep(i).z,ru(i),1.55-.018*Math.abs(i-10));
    /* deitado de lado: as costelas de cima arqueiam no ar, as de baixo afundam na terra; duas caíram */for(let i=0;i<11;i++){const p=ep(5+i*1.05),R=.255-.006*Math.pow(i-5,2);for(const s of[-1,1]){if(s>0&&(i===3||i===8)||s<0&&i===9)continue;const pt=[],f=s>0&&i===6?.55:1;for(let k=0;k<=7;k++){const q=k/7*2.25*f;pt.push(V(p.x-.10*k/7,p.y+(s>0?Math.sin(q*.78)*.24:-.02-.05*Math.sin(q)),p.z+.02+s*Math.sin(q*.72)*R*(s>0?.62:1.15)));}L.push([B.cor(B.tubo(pt,u=>[.0125*(1.15-u*.45),.0125*(1+u*.75)*(u>.97?.4:1)],12,7,V(1,0,0)),(x,y,z)=>(.55+.5*ss(0,.10,y))*(.78+.4*noise(x*30,z*30))),new THREE.Matrix4(),1]);}}
    B.longo(L,V(.52,.05,.18),V(.78,.04,.44),.026);B.longo(L,V(.78,.035,.46),V(.62,.03,.76),.020);B.longo(L,V(-.72,.06,.06),V(-.46,.045,.42),.030);B.longo(L,V(-.46,.035,.44),V(-.80,.03,.70),.023);B.longo(L,V(-.86,.03,-.36),V(-.52,.03,-.60),.026);
    /* bacia */for(const s of[-1,1])L.push([B.cor(B.tubo([V(-.70,.09,.02),V(-.80,.13+.05*s,.02+s*.09),V(-.93,.08+.03*s,.03+s*.07)],u=>[.030*(1-u*.5),.012],8,7),()=>.95),new THREE.Matrix4(),1]);
    B.bicho(L,1.05,.085,.17,1.25,.12,1.15,1);return forma(L,osM);})();
  /* ---- malhas ---- */
  /* 31/12: o que nasce na borda da janela cresce em vez de pipocar. A janela é de quadras de 10 m em volta do pé (RL=5), e uma quadra
     nova pode entrar a 40 m; o miúdo some de 30 a 40 m pela escala, no próprio vértice. Custo: três contas por vértice, nada no pixel.
     Cada material vira uma cópia própria, porque o original (pedra, galho, samambaia) serve também à mata e não pode encolher lá */
  const uC={value:new THREE.Vector2(1e9,1e9)},C0=30,C1=40,cresce=new Map(),seu=m=>{if(cresce.has(m))return cresce.get(m);const c=m.clone();c.userData={...m.userData};const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;
      c.onBeforeCompile=(sh,r)=>{if(ob&&ob!==THREE.Material.prototype.onBeforeCompile)ob.call(c,sh,r);sh.uniforms.uMiC=uC;sh.vertexShader='uniform vec2 uMiC;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\n{vec2 q=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz-uMiC;transformed*=1.-smoothstep('+C0+'.,'+C1+'.,max(abs(q.x),abs(q.y)));}\n#endif');};
      c.customProgramCacheKey=()=>(ck?ck.call(m):'')+'|miudoCresce';c.userData.cresceEm=(x,z)=>1-ss(C0,C1,Math.max(Math.abs(x-uC.value.x),Math.abs(z-uC.value.y)));cresce.set(m,c);return c;};
  W.cresce={C0,C1,uC};
  const E={},cria=(id,g,m,max,cor)=>{const o=new THREE.InstancedMesh(g,seu(m),max);o.count=0;o.frustumCulled=false;o.receiveShadow=true;o.castShadow=false;o.userData.keep=true;o.userData.tag='miudo';o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(cor){o.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(max*3).fill(1),3);o.instanceColor.setUsage(THREE.DynamicDrawUsage);}raiz.add(o);E[id]={o,max,n:0};};
  SEIXO.forEach((g,i)=>cria('p'+i,g,V8.rockM,620,1));GRAV.forEach((g,i)=>cria('g'+i,g,madM,260,1));cria('osso',ossada,osM,24);
  const urzeM=ramoM.clone();urzeM.userData.v8a=true;urzeM.onBeforeCompile=ramoM.onBeforeCompile;urzeM.customProgramCacheKey=ramoM.customProgramCacheKey;urzeM.color.set(0xc4ab90);cria('urze',moita,urzeM,300,V8.MORV?1:0);cria('musgo',moita,ramoM,300);
  cria('feto',MD.fern_02_a.g,MD.fern_02_a.m,150);cria('nev',MD.rock_moss_set_01_rock02.g,pedraN,150);cria('ramoN',MD.dry_branches_medium_01_b.g,galhoN,70);cria('ramo',MD.dry_branches_medium_01_b.g,MD.dry_branches_medium_01_b.m,70);
  /* ---- quadra ---- */
  const Q=new THREE.Quaternion(),Eu=new THREE.Euler(),M=new THREE.Matrix4(),P_=V(0,0,0),S_=V(1,1,1),QU=new Map(),k_=(a,b)=>(a+2000)*4096+b+2000;
  const gera=(a,b)=>{const r=rnd((a+1500)*1237+(b+1500)*2903+9),q=[],x0=a*T,z0=b*T,cx=x0+T/2,cz=z0+T/2;if(hyp(cx,cz)<1050||I.costa(cx,cz)<5||I.cidade&&I.cidade(cx,cz)&&!(V8.MORV&&V8.morviel.noMuro(cx,cz))||V8.destino&&V8.destino('vila',cx,cz)[0]!=='A província')return q;/* I.cidade não conhece todas as cidades: nada de graveto no mármore */
    const w=n=>V8.relevo.peso(n,cx,cz),yc=groundH(cx,cz),nevado=yc>(w('areia')>.35?1e3:w('seco')>.35?380:185)||I.cordK(cx,cz)>.3&&yc>145&&w('areia')<.35,/* no alto nevado nada de moita verde: é pedra com neve */ge=w('gelo')>.45||nevado,ci=!ge&&w('cinza')>.35,ar=!ge&&!ci&&w('areia')>.35,br=!ge&&!ci&&!ar&&w('brejo')>.35,se=!ge&&!ci&&!ar&&!br&&w('seco')>.5,bo=I.bosque(cx,cz);
    const ok=(x,z,tr)=>{if(I.trilha(x,z)[0]<tr||V8.semCapim&&V8.semCapim(x,z)||terrainAt('vila',x,z).water)return false;const o=I.rio(x,z);return o[0]>o[2]+1;};
    const poe=(id,x,z,e,sy,af,tom,deita)=>{/* na Serra da Geada Velha: nada dentro de abrigo, gruta e ruína; graveto só onde há árvore */if(V8.frioM&&V8.frio.peso(x,z)>.35&&(!V8.frioM.limpo(x,z)||/^g/.test(id)&&V8.frio.mata(x,z)<.15))return;const y=groundH(x,z),gx=(groundH(x+.4,z)-y)/.4,gz=(groundH(x,z+.4)-y)/.4;if(hyp(gx,gz)>1.3)return;Q.setFromEuler(Eu.set(deita?Math.atan(gz)*.9:Math.atan(gz)*.4,r()*6.283*(deita?0:1),deita?-Math.atan(gx)*.9:-Math.atan(gx)*.4,'XZY'));if(deita)Q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),r()*6.283));
      q.push([id,M.compose(P_.set(x,y-af*e,z),Q,S_.set(e,e*sy,e)).toArray(),tom||[1,1,1]]);};
    const tomP=()=>{const k=.75+r()*.45;return ci?[k*.52,k*.50,k*.50]:br?[k*.62,k*.66,k*.56]:se?[k*1.12,k*1.05,k*.92]:[k,k*.99,k*.95];},tomG=ci?[.38,.36,.36]:ge?[1.1,1.12,1.18]:ar?[1.7,1.5,1.25]:[1,1,1];
    const pd=(x,z,e)=>{if(!ok(x,z,2.2))return;if(ge)poe('nev',x,z,e*.95,.9,.22);else poe('p'+(r()*3|0),x,z,e,.8+r()*.5,.16,tomP());};
    /* ninhada: uma pedra maior e as que se soltaram dela, ladeira abaixo */
    const den=noise(cx*.021+31,cz*.021+7),nn=(ci||se?1.3:ar?.7:1)*(den>.42?2:den>.33?1:0)+(r()<.30?1:0);
    for(let n=0;n<nn;n++){const x=x0+r()*T,z=z0+r()*T,h=groundH(x,z),dx=groundH(x-1,z)-groundH(x+1,z),dz=groundH(x,z-1)-groundH(x,z+1),l=hyp(dx,dz)||1,e=.16+r()*r()*.42;pd(x,z,e);const m=4+(r()*6|0);for(let i=0;i<m;i++){const d=(.3+r()*1.9)*(1+e),s=(r()-.5)*1.9;pd(x+dx/l*d+dz/l*s,z+dz/l*d-dx/l*s,e*(.14+r()*.38));}}
    for(let i=0;i<4;i++)pd(x0+r()*T,z0+r()*T,.05+r()*r()*.12);
    /* o que cresce rente: urze no seco e no alto, moita verde no resto, samambaia na sombra e no brejo */
    if(!ci&&!ar&&!(se&&A.seco&&A.ferro(cx,cz)<=.5)){const u=noise(cx*.05+3,cz*.05+17),n=ge?0:V8.MORV&&V8.morviel.noMuro(cx,cz)?9:u>.50?7:u>.42?3:0;for(let i=0;i<n;i++){const x=cx+(r()-.5)*T*1.1,z=cz+(r()-.5)*T*1.1;if(!ok(x,z,2.6))continue;if(A.ferro(cx,cz)>.5){poe('urze',x,z,.13+r()*.24,.6+r()*.6,.30,noise(x*.09,z*.09+3)>.48?[1.70,.80,.50]:[1.30,1.02,.76]);continue;}poe(se||noise(cx*.013,cz*.013+40)>.52?'urze':'musgo',x,z,.13+r()*.20,.55+r()*.35,.30);}
      if(!ge&&(bo>.18||br))for(let i=0;i<3;i++){if(r()<.45)continue;const x=x0+r()*T,z=z0+r()*T;if(ok(x,z,2.6))poe('feto',x,z,.65+r()*.75,1,.03);}}
    /* madeira caída: muita debaixo de árvore, pouca no aberto */
    {const n=(bo>.18||ci?3:1)+(r()<.4?1:0);for(let i=0;i<n;i++){const x=x0+r()*T,z=z0+r()*T;if(ok(x,z,1.6))poe('g'+(r()*2|0),x,z,.55+r()*.9,1,-.012,tomG,1);}if(r()<(bo>.18?.22:.07)){const x=x0+r()*T,z=z0+r()*T;if(ok(x,z,3))poe(ge?'ramoN':'ramo',x,z,.7+r()*.6,1,0,null,1);}}
    /* ossada: uma a cada hectare e meio, mais na cinza e na areia. Onde há uma, algo comeu ali */
    if(r()<(ci||ar?.017:.008)){const x=x0+r()*T,z=z0+r()*T;if(ok(x,z,4))poe('osso',x,z,.8+r()*.8,1,.03,null,1);}
    return q;};
  /* ---- anda ---- */
  let ca=1e9,cb=1e9,fila=[],sujo=false,tU=0;
  const arruma=()=>{sujo=false;for(const id in E)E[id].n=0;const L=[...QU.values()].sort((p,q)=>p.d-q.d);for(const c of L)for(const[id,m,t]of c.q){const e=E[id];if(e.n>=e.max)continue;e.o.instanceMatrix.array.set(m,e.n*16);if(e.o.instanceColor)e.o.instanceColor.array.set(t,e.n*3);e.n++;}
    for(const id in E){const o=E[id].o;o.count=E[id].n;o.visible=o.count>0;V8.sobe(o.instanceMatrix,o.count);V8.sobe(o.instanceColor,o.count);}W.conta=Object.fromEntries(Object.entries(E).map(([k,e])=>[k,e.n]));};
  W.anda=(x,z,ms)=>{const a=Math.floor(x/T),b=Math.floor(z/T);if(a!==ca||b!==cb){ca=a;cb=b;fila=[];sujo=true;for(const[k,c]of QU){c.d=Math.max(Math.abs(c.a-a),Math.abs(c.b-b));if(c.d>RL+1)QU.delete(k);}for(let j=-RL;j<=RL;j++)for(let i=-RL;i<=RL;i++)if(!QU.has(k_(a+i,b+j)))fila.push([i*i+j*j,a+i,b+j]);fila.sort((p,q)=>p[0]-q[0]);}
    const t0=performance.now();while(fila.length&&performance.now()-t0<ms){const[,i,j]=fila.shift();QU.set(k_(i,j),{a:i,b:j,d:Math.max(Math.abs(i-ca),Math.abs(j-cb)),q:gera(i,j)});sujo=true;}
    const t=performance.now();if(sujo&&(t-tU>350||!fila.length)){tU=t;arruma();}};
  W.refaz=()=>{QU.clear();ca=1e9;};W.fila=()=>fila.length;
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,on=player.zone==='vila'&&hyp(p.x,p.z)>1000;raiz.visible=on;if(on){uC.value.set(p.x,p.z);W.anda(p.x,p.z,V8.montaChao?6:.9);}};
}
