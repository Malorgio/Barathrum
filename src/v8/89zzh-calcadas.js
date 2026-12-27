/* ---------- V8.89zzh — O LEITO DAS ESTRADAS ----------
   As dez estradas entre cidades tinham só cor no chão. Aqui cada uma ganha matéria, largura e gasto próprios: laje, paralelo,
   estiva de tronco, meio-fio e pedra solta, peça por peça, numa janela que anda com quem anda. De longe segue a fita pintada de 84.
   A idade vem do mapa aprovado (docs/ESTRADAS-E-RELEVO.md): inteira perto das cidades ricas, falhada no meio, improvisada nas pobres.
   V8.leito.de(x,z) = [distância ao eixo, estrada, metros desde o começo, idade 0 a 1], para som, passo e perigo. */
if(V8.ilha&&V8.sul){
  const I=V8.ilha,{ss,mix,clamp,rnd,noise}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),PQ=9,ALC=52,W=V8.leito={};
  const raiz=new THREE.Group();raiz.name='leito';raiz.userData.keep=true;scene.add(raiz);
  /* larg = meia largura; a e b = quanto o calçamento está inteiro em cada ponta, m = no meio; alc = até onde a cidade cuida dele */
  const FEITIO={
    Aurelia:{tipo:'laje',larg:2.7,a:.9,b:1,m:.42,alc:1500,cor:[1.42,1.34,1.18],fio:1,fc:.5,pc:.66},
    Ukhumar:{tipo:'laje',larg:2.9,a:.9,b:.96,m:.40,alc:1300,cor:[1.42,.98,.70],fio:0,fc:.6,pc:.84},
    Ferrugal:{tipo:'paralelo',larg:2.3,a:.92,b:.97,m:.45,alc:1500,cor:[.52,.49,.49],fio:1,fc:.27,pc:.30},
    Derradeira:{tipo:'laje',larg:2.0,a:.72,b:.5,m:.14,alc:900,cor:[.84,.88,.86],fio:0,fc:.55,pc:.62},
    Salmoura:{tipo:'estiva',larg:1.9,a:.8,b:.9,m:.5,alc:420,cor:[.95,.90,.80],fio:0,fc:.24,pc:.4},
    'Ferrugal a Derradeira':{tipo:'paralelo',larg:1.8,a:.55,b:.3,m:.08,alc:700,cor:[.62,.60,.60],fio:0,fc:.29,pc:.33},
    'Derradeira a Salmoura, pelo brejo':{tipo:'estiva',larg:1.7,a:.3,b:.8,m:.5,alc:600,cor:[.74,.74,.68],fio:0,fc:.27,pc:.4},
    'Aurelia a Ukhumar':{tipo:'laje',larg:2.8,a:.95,b:.95,m:.40,alc:1400,cor:[1.42,1.18,.92],fio:1,fc:.55,pc:.74},
    'Salmoura a Ukhumar':{tipo:'laje',larg:1.8,a:.2,b:.75,m:.10,alc:900,cor:[1.25,.94,.70],fio:0,fc:.6,pc:.7},
    'Aurelia a Hrafnvik':{tipo:'laje',larg:2.1,a:.9,b:.35,m:.22,alc:1000,cor:[1.05,1.08,1.10],fio:0,fc:.55,pc:.68}};
  /* ---- os eixos, a cada metro e meio ---- */
  const PASSO=1.5,EIXOS=[];
  const eixo=(nome,X,Z,n)=>{const f=FEITIO[nome];if(!f)return;const P=[];let s=0,falta=0;for(let i=1;i<n;i++){const l=hyp(X[i]-X[i-1],Z[i]-Z[i-1]);if(l<1e-4)continue;while(falta<l){const t=falta/l;P.push(mix(X[i-1],X[i],t),mix(Z[i-1],Z[i],t));falta+=PASSO;}falta-=l;s+=l;}
    EIXOS.push({nome,f,P:new Float32Array(P),n:P.length/2,L:s,k:EIXOS.length});};
  for(const[nome,R]of[['Ferrugal',V8.noroeste],['Aurelia',V8.nordeste],['Derradeira',V8.oeste],['Ukhumar',V8.sudeste],['Salmoura',V8.sul]])eixo(nome,R.PX,R.PZ,R.fim||R.N);
  for(const T of I.TRI)if(T.larga)eixo(T.nome,T.X,T.Z,T.n);
  W.eixos=EIXOS;
  /* quadro de 40 m: longe de estrada a pergunta sai de graça */
  const QD=new Map(),kq=(a,b)=>(a+1000)*2048+b+1000;for(const E of EIXOS)for(let i=0;i<E.n;i++){const k=kq(Math.floor(E.P[i*2]/40),Math.floor(E.P[i*2+1]/40));let l=QD.get(k);if(!l)QD.set(k,l=[]);l.push(E.k*1e5+i);}
  const idade=(E,s)=>{const f=E.f,pa=ss(f.alc,f.alc*.35,s),pb=ss(f.alc,f.alc*.35,E.L-s);return clamp(Math.max(mix(f.m,f.a,pa),mix(f.m,f.b,pb))+(noise(s*.021+E.k*31,4)-.5)*.62*(1-Math.max(pa,pb)*.75),0,1);};W.idade=idade;
  const O=[1e9,null,0,0];W.de=(x,z)=>{O[0]=1e9;O[1]=null;const a=Math.floor(x/40),b=Math.floor(z/40);let bi=-1;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const l=QD.get(kq(a+i,b+j));if(l)for(const q of l){const E=EIXOS[q/1e5|0],p=q%1e5,d=hyp(E.P[p*2]-x,E.P[p*2+1]-z);if(d<O[0]){O[0]=d;bi=q;}}}if(bi>=0){const E=EIXOS[bi/1e5|0];O[1]=E;O[2]=bi%1e5*PASSO;O[3]=idade(E,O[2]);}return O;};
  /* ---- as peças: laje de canto comido, paralelo abaulado, tronco lavrado, meio-fio ---- */
  const tinge=(g,f)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const k=f(p.getX(i),p.getY(i),p.getZ(i));c[i*3]=k;c[i*3+1]=k*.99;c[i*3+2]=k*.965;}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;};
  /* contorno irregular, borda quebrada e topo gasto no meio: 1 por 1 na planta, topo em y=0 */
  const laje=(sd,n,quina,abaula)=>{const r=rnd(sd),B=[];for(let i=0;i<n;i++){const a=(i+.5)/n*6.283+.02,c=Math.cos(a),s=Math.sin(a),e=quina,q=1/Math.pow(Math.pow(Math.abs(c),e)+Math.pow(Math.abs(s),e),1/e);B.push([c*q*.5*(1-r()*.09),s*q*.5*(1-r()*.09),r()]);}
    const P=[],C=[],an=[[.52,-abaula*.25,1.02],[.84,-abaula*.55,1.0],[.95,-.022-abaula,.86],[1,-.07-abaula,.55],[1,-.20,.26]],ver=(j,i)=>{const b=B[i%n],o=an[j];return[b[0]*o[0],o[1]-(j===2?b[2]*.018:0),b[1]*o[0],o[2]*(.94+b[2]*.1)];};
    const tri=(a,b,c)=>{for(const q of[a,b,c]){P.push(q[0],q[1],q[2]);C.push(q[3],q[3]*.99,q[3]*.965);}};
    for(let i=0;i<n;i++){tri([0,0,0,.98],ver(0,i+1),ver(0,i));for(let j=0;j<4;j++){const a=ver(j,i),b=ver(j,i+1),c=ver(j+1,i),d=ver(j+1,i+1);tri(a,b,d);tri(a,d,c);}}
    let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
    /* normal pela média de quem divide o ponto: topo liso, quina viva só no corte */const N=new Map(),q=(i)=>Math.round(P[i]*400)+','+Math.round(P[i+1]*400)+','+Math.round(P[i+2]*400),nn=new Float32Array(P.length),u=V(0,0,0),v=V(0,0,0);
    for(let i=0;i<P.length;i+=9){u.set(P[i+3]-P[i],P[i+4]-P[i+1],P[i+5]-P[i+2]);v.set(P[i+6]-P[i],P[i+7]-P[i+1],P[i+8]-P[i+2]);u.cross(v);for(let k=0;k<9;k+=3){const s=q(i+k),o=N.get(s)||[0,0,0];o[0]+=u.x;o[1]+=u.y;o[2]+=u.z;N.set(s,o);}}
    for(let i=0;i<P.length;i+=3){const o=N.get(q(i)),l=hyp(o[0],o[1],o[2])||1;nn[i]=o[0]/l;nn[i+1]=o[1]/l;nn[i+2]=o[2]/l;}g.setAttribute('normal',new THREE.BufferAttribute(nn,3));return g;};
  const tronco=sd=>{const r=rnd(sd),g=new THREE.CylinderGeometry(.5,.46,1,9,5);g.rotateZ(Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),k=1+(noise(x*6+sd,Math.atan2(p.getY(i),p.getZ(i))*1.3+4)-.5)*.22;p.setY(i,Math.min(.34,p.getY(i)*k));p.setZ(i,p.getZ(i)*k);}g.computeVertexNormals();return tinge(g,(x,y,z)=>mix(.35,1.05,ss(-.3,.34,y))*(.86+.24*noise(x*9+sd,z*14)));};
  const madM=new THREE.MeshStandardMaterial({color:0x6b5b49,roughness:.95,vertexColors:true,envMapIntensity:.5});madM.userData.v8a=true;
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Eu=new THREE.Euler(),P_=V(0,0,0),S_=V(1,1,1),E_={};
  const cria=(id,g,m,max,sombra)=>{const o=new THREE.InstancedMesh(g,m,max);o.count=0;o.frustumCulled=false;o.receiveShadow=true;o.castShadow=!!sombra;o.userData.keep=true;o.userData.tag='leito';o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);o.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(max*3).fill(1),3);o.instanceColor.setUsage(THREE.DynamicDrawUsage);raiz.add(o);E_[id]={o,max,n:0};};
  [3,17,58].forEach((s,i)=>cria('l'+i,laje(s,10,7,.012),V8.rockM,1100));[9,41].forEach((s,i)=>cria('q'+i,laje(s,8,4.5,.05),V8.rockM,2600));[5,23].forEach((s,i)=>cria('t'+i,tronco(s),madM,420));
  /* ---- um pedaço de 9 m, sempre o mesmo ---- */
  const TR=new Map(),PT=PQ/PASSO;
  const fora=(x,z)=>{if(V8.ALDRIO&&x*x+z*z<360000&&V8.planta.sdMuro(x,z)>-3)return true;const t=terrainAt('vila',x,z);return !!(t.water||t.deep||t.vadeia||t.name==='tábua');};
  const gera=(E,c)=>{const q=[],f=E.f,r=rnd(E.k*7919+c*131+5),i0=c*PT;if(i0+PT>=E.n)return q;const g=(i,k)=>E.P[Math.max(0,Math.min(E.n-1,i))*2+k],cx=g(i0+3,0),cz=g(i0+3,1);if(fora(cx,cz)||I.cidade&&I.cidade(cx,cz))return q;
    const at=(s,o)=>{const u=s/PASSO,i=Math.floor(u),t=u-i,x=mix(g(i,0),g(i+1,0),t),z=mix(g(i,1),g(i+1,1),t),dx=g(i+2,0)-g(i-1,0),dz=g(i+2,1)-g(i-1,1),l=hyp(dx,dz)||1;return[x-dz/l*o,z+dx/l*o,dx/l,dz/l];};
    const poe=(id,s,o,cm,lg,alt,af,gi,cor,inc)=>{const[x,z,dx,dz]=at(s,o);const y=groundH(x,z),e=.35,gx=(groundH(x+e,z)-groundH(x-e,z))/(2*e),gz=(groundH(x,z+e)-groundH(x,z-e))/(2*e);if(hyp(gx,gz)>.9)return;
      Q.setFromUnitVectors(V(0,1,0),V(-gx,1,-gz).normalize());Q.multiply(new THREE.Quaternion().setFromEuler(Eu.set((r()-.5)*inc,Math.atan2(dx,dz)+gi,(r()-.5)*inc)));q.push([id,M.compose(P_.set(x,y+af,z),Q,S_.set(lg,alt,cm)).toArray(),cor,x,z]);};
    const s0=c*PQ,s1=s0+PQ,w=f.larg,tom=(k=1)=>{const t=(.74+r()*.42)*k,h=(r()-.5)*.07;return[f.cor[0]*t*(1+h),f.cor[1]*t,f.cor[2]*t*(1-h)];};
    /* falta em mancha, e não peça sim peça não: onde uma sai, as vizinhas saem também. No sulco da roda a pedra afunda */
    const id=s=>idade(E,s),fica=(s,o,k)=>noise(s*.42+E.k*17,o*.62+9)*.72+r()*.28<mix(-.04,1.06,k)-.16*ss(w*.72,w,Math.abs(o))*(1-k),sulco=o=>Math.exp(-(((Math.abs(o)-.82)/.2)**2));
    if(f.tipo==='estiva'){/* tronco atravessado no barro: junto da cidade inteira; no meio, um sim, dois não */
      for(let s=s0;s<s1;s+=f.fc*(1.02+r()*.12)){const k=id(s);if(noise(s*.16+E.k*5,2)*.7+r()*.3>mix(.02,1.02,k))continue;const d=.8+r()*.4,cp=(w*2)*(.86+r()*.22),t=(.7+r()*.5);poe('t'+(r()*2|0),s,(r()-.5)*.36,f.fc*.98*d,cp,f.fc*.92*d,-.030-r()*.03-(1-k)*.02,(r()-.5)*mix(.30,.06,k),[t*1.0,t*.96,t*.90],.03);}
      return q;}
    const paral=f.tipo==='paralelo';
    for(let s=s0;s<s1-.05;){const fc=f.fc*(.86+r()*.28),k=id(s);let o=-w+(r()-.5)*.5;while(o<w){const lg=f.pc*(.74+r()*.58),m=o+lg/2;o+=lg+.018;if(!fica(s,m,k))continue;const su=sulco(m)*(.35+.65*(1-k)),des=1-k;
        poe((paral?'q'+(r()*2|0):'l'+(r()*3|0)),s+fc/2,m,fc*(paral?.97:.98),lg*.985,paral?.62:.8,.042-.052*su-des*r()*.05+(1-(m/w)**2)*.012,(r()-.5)*(paral?.10:.05+des*.22),tom(1-.22*su),.02+des*.16);}
      s+=fc+.016;}
    if(f.fio)for(const l of[-1,1])for(let s=s0;s<s1-.2;){const cm=.7+r()*.5,k=id(s);if(noise(s*.2+l*8+E.k,6)*.6+r()*.4<k*1.05-.05)poe('l'+(r()*3|0),s+cm/2,l*(w+.13),cm*.98,.24,1.5,.115-(1-k)*r()*.10,(r()-.5)*.05,tom(1.02),.05+(1-k)*.2);s+=cm+.02;}
    return q;};
  /* ---- anda ---- */
  let ux=1e9,uz=1e9,fila=[],sujo=false,tU=0;const chave=(E,c)=>E.k*1e5+c;
  const arruma=()=>{sujo=false;for(const id in E_)E_[id].n=0;const L=[...TR.values()].sort((a,b)=>a.d-b.d);for(const t of L)for(const[id,m,c]of t.q){const e=E_[id];if(e.n>=e.max)continue;e.o.instanceMatrix.array.set(m,e.n*16);e.o.instanceColor.array.set(c,e.n*3);e.n++;}
    for(const id in E_){const e=E_[id];e.o.count=e.n;e.o.visible=e.n>0;V8.sobe(e.o.instanceMatrix,e.n);V8.sobe(e.o.instanceColor,e.n);}W.conta=Object.fromEntries(Object.entries(E_).map(([k,e])=>[k,e.n]));};
  W.anda=(x,z,ms)=>{if(hyp(x-ux,z-uz)>6){ux=x;uz=z;const quer=new Map(),a0=Math.floor((x-ALC)/40),a1=Math.floor((x+ALC)/40),b0=Math.floor((z-ALC)/40),b1=Math.floor((z+ALC)/40);
      for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const l=QD.get(kq(a,b));if(l)for(const q of l){const E=EIXOS[q/1e5|0],i=q%1e5,d=hyp(E.P[i*2]-x,E.P[i*2+1]-z);if(d>ALC)continue;const c=Math.floor(i/PT),k=chave(E,c);const o=quer.get(k);if(!o)quer.set(k,{E,c,d});else if(d<o.d)o.d=d;}}
      for(const k of[...TR.keys()]){const o=quer.get(k);if(!o){TR.delete(k);sujo=true;}else TR.get(k).d=o.d;}
      fila=[...quer].filter(([k])=>!TR.has(k)).sort((a,b)=>a[1].d-b[1].d);}
    const t0=performance.now();while(fila.length&&performance.now()-t0<ms){const[k,o]=fila.shift();TR.set(k,{d:o.d,q:gera(o.E,o.c)});sujo=true;}
    const t=performance.now();if(sujo&&(t-tU>300||!fila.length)){tU=t;arruma();}};
  W.fila=()=>fila.length;W.refaz=()=>{TR.clear();ux=1e9;};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=player.zone==='vila'&&!W.semLeito;raiz.visible=on;if(on)W.anda(player.pos.x,player.pos.z,V8.montaChao?6:1);};
}
