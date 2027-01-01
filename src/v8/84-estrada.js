/* ---------- V8.84 — A ESTRADA DE SALMOURA ----------
   Terreno montado em células de 107,5 m em volta de quem anda, no máximo 3 ms
   por quadro. De longe, uma malha só. A estrada é uma fita própria, com o mesmo
   material do chão, para ter borda e sulco nítidos sem pesar no resto. */
{
  const {mix,ss,clamp,fbm,hash2,rnd}=V8,S=V8.sul,CL=107.5,X0=-215,Z0=215,em=S.em,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  /* ---- que tipo de terra é esta ---- */
  const mata=(x,z,s)=>ss(330,640,s)*ss(1330,1120,s)*ss(.36,.60,fbm(x*.013+3,z*.013+5,3)+.12);
  const R_={t:0,c:0,g:0};
  function pele(x,z){const o=em(x,z),d=o[0],s=o[1]*2,le=S.lago(x,z),mt=mata(x,z,s);
    R_.t=ss(3.6,1.9,d)*.95;R_.c=0;R_.g=clamp((.22+.78*ss(.28,.56,V8.noise(x*.055+9,z*.055)*.62+V8.noise(x*.19,z*.19+4)*.38))*(1-mt*.5),0,1)*ss(2.5,4.8,d)*ss(1.02,1.10,le);return V8.ilha.pele(R_,x,z);}
  const pedraK=(sl,h)=>clamp(sl*3.4-.12,0,1);
  /* ---- uma célula de chão ---- */
  function* chao(ix,iz,n){const st=CL/n,x0=X0+ix*CL,z0=Z0+iz*CL,H=new Float32Array((n+3)*(n+3)),W=n+3;
    for(let j=-1;j<=n+1;j++){for(let i=-1;i<=n+1;i++){const x=x0+i*st,z=z0+j*st,o=em(x,z);H[(j+1)*W+i+1]=groundH(x,z)-.16*ss(5.2,3.6,o[0]);}if(j%2)yield;}
    const g=new V8Geo();g.x.aMix={n:3,a:[]};g.x.aSp={n:3,a:[]};
    for(let j=0;j<=n;j++){for(let i=0;i<=n;i++){const k=(j+1)*W+i+1,x=x0+i*st,z=z0+j*st,nx=(H[k-1]-H[k+1])/(2*st),nz=(H[k-W]-H[k+W])/(2*st),l=hyp(nx,1,nz),h=H[k],p=pele(x,z),sl=1-1/l;
        g.v(x,h,z,nx/l,1/l,nz/l);const o=em(x,z),s=o[1]*2;
        g.x.aMix.a.push(pedraK(sl,h),V8.serraNova?ss(165,230,h+(V8.noise(x*.03,z*.03)-.5)*80)*ss(1.1,.55,sl):clamp(ss(95,150,h),0,1),Math.max(ss(1.24,1.0,S.lago(x,z))*.9,ss(1380,1650,s)*.45,V8.ilha.cinza(x,z)));g.x.aSp.a.push(p.t,p.c,p.g);}if(j%3===0)yield;}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;const P=g.p,y=k=>P[k*3+1];/* a diagonal acompanha a crista: senão a borda do paredão vira serrote */if(Math.abs(y(a)-y(a+n+2))>Math.abs(y(a+n+1)-y(a+1)))g.q(a+n+1,a+n+2,a+1,a);else g.q(a,a+n+1,a+n+2,a+1);}
    /* saia: fecha a fresta entre células de resolução diferente */
    const bor=(f,vira)=>{let pv=-1;for(let i=0;i<=n;i++){const a=f(i),b=g.v(g.p[a*3],g.p[a*3+1]-7-V8.saiaK*Math.min(2.2,Math.sqrt(1/Math.max(.05,g.n[a*3+1]**2)-1)),g.p[a*3+2],g.n[a*3],g.n[a*3+1],g.n[a*3+2]);for(const q of[g.x.aMix.a,g.x.aSp.a])q.push(q[a*3],q[a*3+1],q[a*3+2]);if(i){const c=f(i-1);vira?g.q(c,a,b,pv):g.q(c,pv,b,a);}pv=b;}};
    bor(i=>i,1);bor(i=>n*(n+1)+i,0);bor(j=>j*(n+1),0);bor(j=>j*(n+1)+n,1);yield;
    const m=new THREE.Mesh(g.build(),V8.chaoLonge);m.receiveShadow=true;m.matrixAutoUpdate=false;m.userData.keep=true;m.userData.tag='chaoLonge';return m;}
  /* ---- o que cresce e o que caiu nela ---- */
  const B=V8.bosque,pedrinha=(()=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.74+fbm(x*1.5+4,z*1.5+y*1.2,2)*.5;p.setXYZ(i,x*k,y*k*.78,z*k);const s=.65+k*.35;c.push(s,s,s);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;})();
  const Q=new THREE.Quaternion(),E_=new THREE.Euler();
  const mtx=(x,z,s,ry,sy=1,dy=0,rx=0)=>new THREE.Matrix4().compose(V(x,groundH(x,z)+dy,z),Q.setFromEuler(E_.set(rx,ry,0)).clone(),V(s,s*sy,s));
  const inst=(geo,mat,ms,tag,sombra)=>{const m=new THREE.InstancedMesh(geo,mat,ms.length);ms.forEach((q,i)=>m.setMatrixAt(i,q));m.castShadow=sombra;m.receiveShadow=true;m.userData.keep=true;m.userData.tag=tag;m.computeBoundingSphere();return m;};
  const livreP=(x,z)=>{if(!V8.ilha.livre(x,z))return false;for(const a of V8.abrigos)if(hyp(a.x-x,a.z-z)<9)return false;for(const a of V8.sinosSul)if(hyp(a.x-x,a.z-z)<4)return false;return true;};
  function* verde(ix,iz){const x0=X0+ix*CL,z0=Z0+iz*CL,r=rnd((ix+40)*811+iz*97+3),pin=[[],[]],mor=[[],[]],ped=[],mio=[],obs=[],st=7.2,n=Math.floor(CL/st);
    for(let j=0;j<n;j++){for(let i=0;i<n;i++){const x=x0+(i+r())*st,z=z0+(j+r())*st,a=r(),b=r(),c=r(),o=em(x,z),d=o[0],s=o[1]*2;if(d<5.4||d>S.larg(s)+150&&V8.ilha.costa(x,z)>420&&V8.ilha.tn(x,z)<.3||S.lago(x,z)<1.09||!livreP(x,z))continue;
        const gx=groundH(x+1.5,z)-groundH(x-1.5,z),gz=groundH(x,z+1.5)-groundH(x,z-1.5),sl=hyp(gx,gz)/3;
        const m=mata(x,z,s),pp=(m*.52+ss(60,400,s)*ss(520,380,s)*.16)*ss(6,13,d)+V8.ilha.bosque(x,z)*.42,pm=.035+ss(1250,1500,s)*ss(2150,1800,s)*.07;
        if(sl<.85&&a<pp){const k=.72+b*.62;pin[c<.5?0:1].push(mtx(x,z,k,b*40,.9+c*.3));obs.push({x,z,r:.42*k});}
        else if(sl<.7&&a<pp+pm){const k=.7+b*.5;mor[c<.5?0:1].push(mtx(x,z,k,b*40));obs.push({x,z,r:.4*k});}
        else if(a>.965-sl*.05){const k=.5+b*b*2.3;const cai=V8.assenta(x,z,k*1.1);if(cai<0)continue;ped.push(mtx(x,z,k,b*40,.7+c*.4,-.12*k-cai,c));if(k>.7)obs.push({x,z,r:k*.86});}
        else if(a>.86)mio.push(mtx(x,z,.12+b*.22,b*40,.8,0,c));}yield;}
    const L=[];for(let v=0;v<2;v++){if(pin[v].length)L.push(inst(B.pines[v].t,B.barkM,pin[v],'troncos',true),inst(B.pines[v].f,B.pineM,pin[v],'folhas',true));if(mor[v].length)L.push(inst(B.dead[v].g,B.barkM,mor[v],'troncos',true));}
    if(ped.length)L.push(inst(V8.boulder,V8.rochaM,ped,'rocha',true));if(mio.length)L.push(inst(pedrinha,V8.rockM,mio,'rocha',false));yield;
    return{L,obs};}
  /* ---- fila: o mundo se monta adiante do passo ---- */
  const cel=new Map(),key=(a,b)=>a+','+b,raiz=new THREE.Group();raiz.userData.keep=true;raiz.name='v8sul';scene.add(raiz);
  const N_=44,n_=16;let fila=[],ger=null,cx=1e9,cz=1e9,medo=0;
  const solta=o=>{raiz.remove(o);if(o.isInstancedMesh)o.dispose();else o.geometry.dispose();};
  const apaga=k=>{const c=cel.get(k);if(!c)return;if(c.m)solta(c.m);for(const o of c.L||[])solta(o);V8.solidosLonge.delete(k);cel.delete(k);};
  function* monta(a,b,n){const k=key(a,b);let c=cel.get(k);if(!c){c={a,b,n:0};cel.set(k,c);}
    const m=yield* chao(a,b,n);if(cel.get(k)!==c){m.geometry.dispose();return;}if(c.m)solta(c.m);c.m=m;c.n=n;raiz.add(m);
    if(!c.L){const v=yield* verde(a,b);if(cel.get(k)!==c){for(const o of v.L)o.dispose();return;}c.L=v.L;for(const o of v.L){raiz.add(V8.cresceAoEntrar(o));yield;}/* 01/01: a célula cresce do chão em vez de estalar (00f) */
      V8.solidosLonge.set(k,{x0:X0+a*CL,x1:X0+a*CL+CL,z0:Z0+b*CL,z1:Z0+b*CL+CL,l:v.obs});}}
  const LX0=-78,LX1=80,LZ1=78;/* a ilha inteira ao sul de z 215 (16j) */
  const dona=(a,b)=>b>=0&&b<=LZ1&&a>=LX0&&a<=LX1&&!(V8.sudeste&&V8.sudeste.noU(X0+(a+.5)*CL,Z0+(b+.5)*CL)||V8.oeste.noW(X0+(a+.5)*CL,Z0+(b+.5)*CL));
  const JP={};V8.janPoe=(q,...r)=>{r.length?JP[q]=r:delete JP[q];const L=Object.values(JP);L.length?V8.janela.value.set(Math.min(...L.map(a=>a[0])),Math.min(...L.map(a=>a[1])),Math.max(...L.map(a=>a[2])),Math.max(...L.map(a=>a[3]))):V8.janela.value.set(1e6,1e6,1e6,1e6);};
  /* há terra desta dona nas duas células em volta? */
  V8.vizinha=(p,f)=>{for(let j=-2;j<=2;j+=2)for(let i=-2;i<=2;i+=2)if(f(p.x+i*107.5,p.z+j*107.5))return true;return false;};
  function plano(){fila=[];ger=null;const q=[];if(Math.abs(cx)>=1e5){fila=q;return;}/* fora da área (cx=1e6): nada a planejar; antes saíam células falsas lá longe, que levavam a janela junto */
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=cx+i,b=cz+j;if(b<0||b>LZ1||a<LX0||a>LX1)continue;if(V8.sudeste&&V8.sudeste.noU(X0+(a+.5)*CL,Z0+(b+.5)*CL)||V8.oeste.noW(X0+(a+.5)*CL,Z0+(b+.5)*CL))continue;/* esta é da estrada de Ukhumar (84e) */const n=Math.max(Math.abs(i),Math.abs(j))<2?V8.finura&&V8.finura(X0+(a+.5)*CL,Z0+(b+.5)*CL)||N_:n_,c=cel.get(key(a,b));if(c&&c.L&&c.n>=n)continue;
        const px=X0+(a+.5)*CL-player.pos.x,pz=Z0+(b+.5)*CL-player.pos.z;q.push([hyp(px,pz),a,b,n]);}
    q.sort((a,b)=>a[0]-b[0]);fila=q;}
  /* a janela é uma só para as cinco estradas: vale a soma do que cada uma montou (V8.janPoe, em 84) */
  const ME='84-estrada';
  function fecha(){/* tudo pronto: só agora a malha de longe some sob as células, e as velhas saem */
    for(const [k,c] of[...cel])if(Math.max(Math.abs(c.a-cx),Math.abs(c.b-cz))>2)apaga(k);
    V8.janCel.poe(ME,[...cel.values()].map(c=>[c.a,c.b+4]));if(!cel.size){V8.janPoe(ME);return;}let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const c of cel.values()){a0=Math.min(a0,c.a);a1=Math.max(a1,c.a);b0=Math.min(b0,c.b);b1=Math.max(b1,c.b);}
    V8.janPoe(ME,X0+a0*CL,Z0+b0*CL-4,X0+(a1+1)*CL,Z0+(b1+1)*CL);}
  let pend=false;const E={pico:0,fila:0,cel:0};V8.celulas=E;
  function anda(ms){const t0=performance.now();while(performance.now()-t0<ms){if(!ger){const p=fila.shift();if(!p){if(pend){pend=false;fecha();}break;}ger=monta(p[1],p[2],p[3]);}if(ger.next().done)ger=null;}
    const d=performance.now()-t0;E.pico=Math.max(E.pico,d);E.fila=fila.length+(ger?1:0);E.pend=pend;E.cel=cel.size;}
  /* ---- capim: uma janela de 160 m que anda junto ---- */
  const GN=96,GW=160,gj=[0,1].map(()=>{const h=new Uint16Array(GN*GN),s=new Uint8Array(GN*GN*4),H=new THREE.DataTexture(h,GN,GN,THREE.RedFormat,THREE.HalfFloatType),P_=new THREE.DataTexture(s,GN,GN,THREE.RGBAFormat);for(const t of[H,P_]){t.minFilter=t.magFilter=THREE.LinearFilter;}return{h,s,H,P:P_};});
  let gi=0,gx=1e9,gz=1e9,gG=null;const gU=V8.grassU;
  function* capim(x1,z1){const q=gj[gi^1];for(let j=0;j<GN;j++){for(let i=0;i<GN;i++){const x=x1+((i+.5)/GN-.5)*GW,z=z1+((j+.5)/GN-.5)*GW,k=j*GN+i;q.h[k]=THREE.DataUtils.toHalfFloat(groundH(x,z));
        let g;if(z<Z0&&Math.abs(x)<215){g=V8.splatAt(x,z)[2];if(z>140)g*=ss(1.8,4,em(x,z)[0]);}else g=pele(x,z).g;if(V8.semCapim&&V8.semCapim(x,z))g=0;q.s[k*4+2]=g*255;q.s[k*4+3]=255;}if(j%4===3)yield;}
    q.H.needsUpdate=q.P.needsUpdate=true;gi^=1;gx=x1;gz=z1;gU.hT.value=q.H;gU.sp.value=q.P;gU.gJ.value.set(x1,z1,GW);gU.gM.value=80;}
  let gOn=false;
  function tCapim(){if(!V8.grass.visible)return;const p=player.pos,on=p.z>158;if(!on){if(gOn){gOn=false;gG=null;gx=1e9;gU.hT.value=gU.padrao[0];gU.sp.value=gU.padrao[1];gU.gJ.value.set(0,0,WORLD);gU.gM.value=9;}return;}
    if(!gG&&hyp(p.x-gx,p.z-gz)>20)gG=capim(p.x,p.z);if(gG){const t0=performance.now();while(performance.now()-t0<(gOn?1.2:14))if(gG.next().done){gG=null;gOn=true;break;}}}
  /* ---- de longe: uma malha só, até as serras do outro lado do lago ---- */
  /* na encosta, o vértice de longe fica no ponto mais baixo em volta dele: nunca acima do chão de perto, senão abre fresta para o céu na divisa */
  const raso=(x,z)=>{const h=groundH(x,z),e=groundH(x+12,z),f=groundH(x,z+12);if(Math.abs(e-h)+Math.abs(f-h)<7)return h;return Math.min(h,e,f,groundH(x-12,z),groundH(x,z-12));};
  {const g=new V8Geo(),NX=108,NZ=120,st=24;for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=-1505+i*st,z=215+j*st,h=raso(x,z),o=em(x,z),m=o[0]<S.larg(o[1]*2)+150?mata(x,z,o[1]*2):0,w=clamp(ss(1.25,1.0,S.lago(x,z)),0,1),sn=ss(118,196,h+(V8.noise(x*.03,z*.03)-.5)*80),r=.72+fbm(x*.02,z*.02,3)*.5;
      const sl=ss(18,60,h),c=[mix(mix(.092,.040,m),.108,sl)*r,mix(mix(.086,.050,m),.110,sl)*r,mix(mix(.052,.034,m),.114,sl)*r].map((v,k)=>mix(v,[.62,.66,.72][k],sn)*(1-w*.45));g.v(x,h-1.2,z,0,1,0,0,0,c);}
   for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i;if([a,a+1,a+NX+1,a+NX+2].every(k=>V8.ilha.longeMeu(-1505+(k%(NX+1))*st,215+(k/(NX+1)|0)*st)))continue;/* o litoral é de 84f */g.q(a,a+NX+1,a+NX+2,a+1);}
   const m=V8.longeM=new THREE.Mesh(g.build(true),V8.serraMat(1));m.frustumCulled=false;m.userData.keep=true;m.userData.tag='serra';raiz.add(m);}
  /* ---- a água do lago ---- */
  {const c=document.createElement('canvas');c.width=c.height=8;const g=new THREE.CircleGeometry(1,72);g.rotateX(-Math.PI/2);const n=V8.waterN.clone();n.repeat.set(230,90);n.needsUpdate=true;
   const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x10191b,roughness:.14,metalness:0,normalMap:n,normalScale:new THREE.Vector2(.22,.22),transparent:true,opacity:.94,envMapIntensity:1.4}));m.material.userData.v8a=true;m.scale.set(S.LAGO.rx*1.12,1,S.LAGO.rz*1.12);m.position.set(S.LAGO.x,S.LAGO.y,S.LAGO.z);m.userData.keep=true;m.userData.flow=n;m.userData.tag='agua';V8.lagoSul=m;raiz.add(m);(V8.waters=V8.waters||[]).push(m);}
  /* ---- a fita da estrada ---- */
  const LG=[-4.6,-3.1,-2.1,-1.25,-.75,-.25,.25,.75,1.25,2.1,3.1,4.6];
  {const i0=S.PZ.findIndex(z=>z>165),pas=70;for(let a=i0;a<S.N;a+=pas){const g=new V8Geo();g.x.aMix={n:3,a:[]};g.x.aSp={n:3,a:[]};const e=Math.min(S.N,a+pas),W=LG.length;
     for(let i=a;i<=e;i++){const p=Math.max(0,i-1),q=Math.min(S.N,i+1),dx=S.PX[q]-S.PX[p],dz=S.PZ[q]-S.PZ[p],l=hyp(dx,dz),nx=-dz/l,nz=dx/l,cob=ss(.50,.60,V8.noise(i*.021+7,3))*.95;
       for(const o of LG){const w=o*(1+(V8.noise(i*.13,o>0?9:2)-.5)*.34*(Math.abs(o)>1.5?1:0)),x=S.PX[i]+nx*w,z=S.PZ[i]+nz*w,ab=Math.abs(o),sulco=ab>1&&ab<1.4||ab>.6&&ab<.8?-.045:0;
         g.v(x,groundH(x,z)+(ab>4?-.22:ab>3?-.01:.015+sulco),z,0,1,0);const k=pele(x,z);g.x.aMix.a.push(0,0,ss(1380,1650,i*2)*.45);g.x.aSp.a.push(ss(3.5,2.2,ab),cob*ss(2.6,1.7,ab),ab>3?k.g:0);}}
     for(let i=0;i<e-a;i++)for(let j=0;j<W-1;j++){const b=i*W+j;g.q(b,b+W,b+W+1,b+1);}
     const geo=g.build(true);const N=geo.attributes.normal;let s=0;for(let i=0;i<N.count;i++)s+=N.getY(i);if(s<0){geo.index.array.reverse();geo.computeVertexNormals();}
     const m=new THREE.Mesh(geo,V8.chaoLonge);m.receiveShadow=true;m.matrixAutoUpdate=false;m.userData.keep=true;m.userData.tag='estrada';raiz.add(m);}}
  /* ---- marcos: a estrada tem dono, e o dono contou os passos ---- */
  const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  {const g=new THREE.CylinderGeometry(.20,.30,1.25,6,3),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const k=.88+hash2(p.getX(i)*9|0,p.getY(i)*5+p.getZ(i)*7|0)*.2;p.setXYZ(i,p.getX(i)*k,p.getY(i)+(p.getY(i)>.5?p.getX(i)*.35:0),p.getZ(i)*k*.75);c.push(.92,.90,.86);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();
   const ms=[];for(let m=70,k=0;m<S.LEN-20;m+=34,k++){const q=V8.ladoSul(m,k%2?3.9:-3.9),r=hash2(m,3);if(r>.93||!livreP(q.x,q.z))continue;ms.push(mtx(q.x,q.z,.8+r*.35,q.yaw+r,1,.42,(r-.5)*.28));obstacles.push({x:q.x,z:q.z,r:.3});}
   const lotes={};for(const q of ms){const k=Math.floor(q.elements[14]/330);(lotes[k]=lotes[k]||[]).push(q);}for(const k in lotes)raiz.add(inst(g,V8.rockM,lotes[k],'marcos',true));}
  /* ---- sinos de curva: dois esteios, um travessão, um sino ---- */
  const mad=[],ped=[],pal=[],bro=[],pano=[];const viga=(a,b,r0,r1,n=7)=>{const d=b.clone().sub(a),l=d.length(),g=new THREE.CylinderGeometry(r1,r0,l,n,1);return[g,new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1))];};
  const loc=(q,x,y,z)=>{const c=Math.cos(q.yaw),s=Math.sin(q.yaw);return V(q.x+x*c+z*s,groundH(q.x,q.z)+y,q.z-x*s+z*c);};
  const sinoG=new THREE.LatheGeometry([[.03,.50],[.10,.48],[.15,.40],[.17,.24],[.21,.10],[.28,0],[.25,-.01],[.17,.12],[.14,.36],[0,.44]].map(p=>new THREE.Vector2(p[0],p[1])),20);
  for(const q of V8.sinosSul){mad.push([...viga(loc(q,-1.0,-.5,0),loc(q,-.82,3.1,0),.12,.09),.5],[...viga(loc(q,1.0,-.5,0),loc(q,.82,3.1,0),.12,.09),.6],[...viga(loc(q,-1.25,2.95,0),loc(q,1.25,3.02,0),.09,.08),.55],[...viga(loc(q,-.86,2.3,0),loc(q,-.3,2.95,0),.05,.05),.5],[...viga(loc(q,.86,2.3,0),loc(q,.3,2.95,0),.05,.05),.5]);
    const c=loc(q,0,2.28,0);bro.push([sinoG,M4(c.x,c.y,c.z,0,q.yaw,.05),.9]);for(const s of[-1,1])ped.push([pedrinha,(()=>{const e=loc(q,s,.08,.1);return M4(e.x,e.y,e.z,0,s,0,.36,.3,.36);})(),1]);for(const s of[-1,1]){const e=loc(q,s*.95,0,0);obstacles.push({x:e.x,z:e.z,r:.28});}}
  /* ---- abrigos: três paredes baixas de pedra, meia-água de palha, cama de capim ---- */
  V8.abrigos.forEach((q,n)=>{const sg=Math.sign(q.o),dentro=(x,y,z)=>loc({...q,yaw:q.yaw+(sg>0?-Math.PI/2:Math.PI/2)},x,y,z),r=rnd(91+n*7);/* z+ local = para longe da estrada */
    for(let x=-2.6;x<=2.6;x+=.52)for(let y=0;y<4;y++){const e=dentro(x+(y%2)*.22+(r()-.5)*.1,y*.34+.06,-3.5+(r()-.5)*.14);ped.push([pedrinha,M4(e.x,e.y,e.z,r(),r()*6,r(),.36+r()*.08,.30,.30),.8+r()*.3]);}
    for(const s of[-1,1])for(let z=-3.3;z<-1.2;z+=.5)for(let y=0;y<3;y++){const e=dentro(s*2.75+(r()-.5)*.12,y*.34+.06,z+(y%2)*.2);ped.push([pedrinha,M4(e.x,e.y,e.z,r(),r()*6,r(),.30,.30,.34+r()*.08),.8+r()*.3]);}
    for(const x of[-2.6,0,2.6]){mad.push([...viga(dentro(x,-.4,-1.0),dentro(x,2.5,-1.0),.10,.08),.5],[...viga(dentro(x,-.4,-3.5),dentro(x,1.75,-3.5),.10,.08),.5],[...viga(dentro(x,1.62,-3.9),dentro(x,2.66,-.5),.07,.06),.6]);}
    mad.push([...viga(dentro(-3,2.52,-1.0),dentro(3,2.50,-1.0),.08,.07),.5],[...viga(dentro(-3,1.78,-3.5),dentro(3,1.76,-3.5),.08,.07),.5]);
    for(let k=0;k<7;k++){const z=-3.95+k*.55,y=1.70+k*.162,a=dentro(0,y,z);pal.push([new THREE.BoxGeometry(6.5,.15,.78),new THREE.Matrix4().compose(a,new THREE.Quaternion().setFromEuler(new THREE.Euler(-.29+(r()-.5)*.04,q.yaw+(sg>0?-Math.PI/2:Math.PI/2),(r()-.5)*.02,'YXZ')),V(1,1,1)),.8+r()*.3]);}
    for(const x of[-1.5,1.4]){const e=dentro(x,.14,-2.5);pal.push([new THREE.BoxGeometry(1.0,.24,1.9),M4(e.x,e.y,e.z,0,q.yaw+(sg>0?-Math.PI/2:Math.PI/2),0),.7]);}
    for(let k=0;k<8;k++){const a=k/8*6.28,x=q.x+Math.cos(a)*.62,z=q.z+Math.sin(a)*.62;ped.push([pedrinha,M4(x,groundH(x,z)+.06,z,0,a,0,.2,.17,.2),.6]);}
    for(let k=0;k<3;k++)mad.push([...viga(V(q.x-Math.cos(k*2.1)*.5,groundH(q.x,q.z)+.06,q.z-Math.sin(k*2.1)*.5),V(q.x+Math.cos(k*2.1)*.4,groundH(q.x,q.z)+.22,q.z+Math.sin(k*2.1)*.4),.07,.06),.25]);
    for(let k=0;k<6;k++){const e=dentro(2.1+(k%3)*.18,.12+(k/3|0)*.17,-1.5);mad.push([...viga(e.clone().add(V(0,0,0)),dentro(2.1+(k%3)*.18,.12+(k/3|0)*.17,-2.5),.08,.08),.6]);}
    for(let x=-2.6;x<=2.6;x+=.87){const e=dentro(x,0,-3.5);obstacles.push({x:e.x,z:e.z,r:.5});}for(const s of[-1,1])for(const z of[-3,-2.2,-1.4]){const e=dentro(s*2.75,0,z);obstacles.push({x:e.x,z:e.z,r:.4});}obstacles.push({x:q.x,z:q.z,r:.55});});
  /* ---- o Portal do Sul: era silhueta no horizonte; agora a estrada passa por baixo ---- */
  {for(const o of[...scene.children])if(o.isMesh&&o.geometry.type==='BoxGeometry'&&o.material.isMeshBasicMaterial&&(Math.abs(o.position.z-348)<.1||Math.abs(o.position.z-322)<.1&&o.position.x===-2))scene.remove(o);
   const i=S.PZ.findIndex(z=>z>348),q={x:S.PX[i],z:S.PZ[i],yaw:Math.atan2(S.PX[i+1]-S.PX[i-1],S.PZ[i+1]-S.PZ[i-1])},bl=(w,h,d,sd)=>{const g=new THREE.BoxGeometry(w,h,d,Math.ceil(w/1.6),Math.ceil(h/1.6),Math.ceil(d/1.6)),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,c=[];for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),f=fbm(x*.31+sd+z*.27,y*.23+z*.2,4)-.5,jt=Math.abs(((y/4.1)%1+1)%1-.5)>.46?.22:0,ed=Math.max(0,Math.abs(x)/w+Math.abs(z)/d-.78)*2.2;
       u.setXY(k,(Math.abs(n.getX(k))>.5?z:x)*.16,(Math.abs(n.getY(k))>.5?z:y)*.16);const m=1-(ed*(.5+f)+jt)/Math.min(w,d)*2;p.setXYZ(k,x*m+f*1.1,y+f*.5,z*m+f*.8);const s=.72+f*.7-jt*.9;c.push(s,s,s);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;};
   const L=[],y=groundH(q.x,q.z);for(const s of[-1,1]){const e=loc(q,s*11,0,0);L.push([bl(6.6,44,6.6,s*9+20),M4(e.x,y+18,e.z,0,q.yaw+s*.05,s*.012),1]);obstacles.push({x:e.x,z:e.z,r:4.2});}
   L.push([bl(33,5.6,6.8,51),M4(q.x,y+42.4,q.z,0,q.yaw,.028),1]);const f=loc(q,23,0,-9);L.push([bl(5.4,15,5.4,77),M4(f.x,groundH(f.x,f.z)+1.4,f.z,1.42,q.yaw+.5,0),1]);obstacles.push({x:f.x,z:f.z,r:4.4});
   V8.portalSul=q;V8.junta(L,V8.rockM,'sul');addInteract('vila',q.x,q.z,5,'Ler o portal',()=>showDialogue('Riscado no pilar, à altura de um homem','Nomes. Dezenas. Todos com a mesma data, e nenhum riscado por cima.'));}
  /* ---- fim da estrada: o ancoradouro velho, antes da cidade ---- */
  const F=V8.fimSul=V8.ladoSul(S.LEN-14,0);
  V8.junta(mad,woodD,'sul');V8.junta(ped,V8.rockM,'sul');V8.junta(pal,thatch,'sul');const broM=new THREE.MeshStandardMaterial({color:0x7a5a30,roughness:.42,metalness:.85});V8.junta(bro,broM,'sul');
  /* ---- o que se lê, se toca e onde se dorme ---- */
  const passos=m=>(Math.round((S.LEN-m)/.75/50)*50).toLocaleString('pt-BR');
  const FR=['A estrada não fugiu. Fomos nós que paramos de olhar.','Aqui a caravana esperou três dias. Não por medo. Por conta.','Quem canta no mato avisa a quem. Escolhe bem a música.','Sal pra quem vem. Nome pra quem volta.'];
  V8.sinosSul.forEach((q,i)=>{addInteract('vila',q.x,q.z,2.7,'Tocar o sino da curva',()=>{V8.tocaSino(q.x,q.z,1.1);let n=0;for(const e of enemies)if(!e.dead&&e.zone==='vila'&&!e.boss&&hyp(e.pos.x-q.x,e.pos.z-q.z)<70){e.state='retreat';n++;}showDialogue('Riscado no esteio','«'+FR[i]+'» Faltam '+passos(q.m)+' passos até Salmoura.');if(n)flashPrompt('O que andava perto se afasta do som.');});});
  V8.abrigos.forEach(q=>addInteract('vila',q.x,q.z,3.2,'Descansar — '+q.n,()=>restAt(q.x,q.z,q.n.replace(/^O /,'o '))));
  PLACES.push(...V8.abrigos.map((q,i)=>({id:'abrigo'+i,name:q.n.replace(/^O /,'o '),x:q.x,z:q.z,r:16})),{id:'salmouraCais',name:'Salmoura',x:-298,z:2246,r:74});
  for(const p of PLACES.slice(-4)){V8.lugarTipo[p.id]=p.id==='salmouraCais'?'agua':'fogo';V8.lugaresBussola.push({id:p.id,x:p.x,z:p.z});}
  /* ---- perigo com lugar e motivo ---- */
  const hz=(id,name,m,off,r,L)=>{const q=V8.ladoSul(m,off);HOSTILE_ZONES.push({id,name,sub:'a estrada não é de ninguém',cx:q.x,cz:q.z,r,active:false,pending:[],specs:L.map(([k,a,b])=>{const p=V8.ladoSul(m+a,b);return[k,p.x,p.z];})});};
  hz('sulMata','A Boca da Mata',780,16,34,[['condenado',-12,13],['condenado',10,-11]]);
  hz('sulFundo','A Mata do Meio',1060,-22,34,[['tentacular',0,-24],['condenado',14,15]]);
  hz('sulPassagem','A Passagem do Ogro',1420,20,36,[['ogro',0,22]]);
  hz('sulDevolvidos','Os Que Não Chegaram',1740,-14,38,[['condenado',-14,-15],['condenado',0,-22],['condenado',15,14]]);
  hz('sulMargem','A Margem Puxada',2090,20,32,[['agarrador',0,20]]);
  /* nada de antes fica no meio da estrada nova */
  V8.tirados=0;for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(o.z>138&&o.z<230&&em(o.x,o.z)[0]<o.r+1.3){obstacles.splice(i,1);V8.tirados++;}}
  const av={};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,on=player.zone==='vila';raiz.visible=on;if(!on)return;
    const perto=p.z>20&&p.z<8500;const a=perto?Math.floor((p.x-X0)/CL):1e6,b=perto?Math.floor((p.z-Z0)/CL):1e6;
    if(a!==cx||b!==cz){cx=a;cz=b;plano();pend=true;const c=cel.get(key(a,b));if(b>=0&&dona(a,b)&&!(c&&c.m)){for(const k of[...cel.keys()])apaga(k);V8.janPoe(ME);}}
    /* quem chega de repente (save, descanso) espera o chão existir */
    /* só espera pela célula que esta estrada constrói: as de Ukhumar (84e) e as de fora da faixa nunca chegam, e a cortina ficava fechada para sempre */const minha=dona(a,b);const c=p.z>Z0-4&&minha?cel.get(key(a,b)):1,falta=c!==1&&!(c&&c.m);anda(falta?60:V8.montaChao?40:p.z>Z0-120?3:1.6);tCapim();
    /* e a cortina só abre com o chão debaixo: sem isso a malha de longe aparecia lisa por um instante */
    {const f=document.getElementById('fade');if(falta&&f){f.style.opacity=1;av.seg=1;}else if(av.seg&&f&&!transitioning){f.style.opacity=0;av.seg=0;}}
    if(V8.fundoT&&(!av.f||t-av.f>14)){av.f=t;flashPrompt('A água gela até o osso. A nado, ninguém atravessa.');}V8.fundoT=0;};
  for(const e of entities){const x=Math.cos(e.angle)*e.baseR,z=Math.sin(e.angle)*e.baseR;if(z>120&&em(x,z)[0]<14)e.angle+=.22;}
}
