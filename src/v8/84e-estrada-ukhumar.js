/* ---------- V8.84e — A ESTRADA DE UKHUMAR ----------
   O mesmo molde das outras (84b, 84c, 84d): células de 107,5 m em volta de quem anda,
   malha de longe, fita, marcos, sinos, os dois abrigos e o Primeiro Rosto na Boca. A conta
   da terra está em 16h. Onde o chão já é de Salmoura (z > 215, x < 1075), cada célula fica
   com a estrada que tem o centro dela; a malha de longe de lá desenha o resto. */
{
  const {mix,ss,clamp,fbm,hash2,rnd}=V8,NO=V8.sudeste,CL=107.5,X0=-215,Z0=-215,em=NO.em,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const F=NO.F;
  /* a Terra das Pedras em Pé: sem fuligem e sem mata; o chão é vermelho */
  const fuligem=()=>0,pasto=()=>.97;
  const R_={t:0,c:0,g:0};
  function pele(x,z,h){const d=em(x,z)[0],fu=fuligem(x,z);
    const des=ss(1000,1700,hyp(x,z));/* a terra vermelha: chão de trilha e quase nada de capim */
    R_.t=Math.max(ss(3.6,1.9,d)*.95,des*(.7+.25*V8.noise(x*.04,z*.04)));R_.c=0;R_.g=(1-des*.92)*clamp((.22+.78*ss(.28,.56,V8.noise(x*.055+9,z*.055)*.62+V8.noise(x*.19,z*.19+4)*.38))*(1-fu*.75),0,1)*ss(2.5,4.8,d)*ss(170,120,h);return V8.ilha.pele(R_,x,z);}
  const pedraK=sl=>clamp(sl*3.4-.12,0,1);
  /* uma célula fica de fora quando cai inteira dentro do quadrado da vila ou longe do noroeste */
  const conta=(a,b)=>{const x0=X0+a*CL,z0=Z0+b*CL,x1=x0+CL,z1=z0+CL;if(x0>=-215&&x1<=215&&z0>=-215&&z1<=215)return false;if(z0>=215&&x1<=1076)return!!NO.noU((x0+x1)/2,(z0+z1)/2);/* no chão de Salmoura (84), a célula é de quem tem o centro */
    for(const[x,z]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1],[(x0+x1)/2,(z0+z1)/2]])if(NO.noU(x,z))return true;return false;};
  function* chao(ix,iz,n){const st=CL/n,x0=X0+ix*CL,z0=Z0+iz*CL,H=new Float32Array((n+3)*(n+3)),W=n+3;
    for(let j=-1;j<=n+1;j++){for(let i=-1;i<=n+1;i++){const x=x0+i*st,z=z0+j*st,d=em(x,z)[0];H[(j+1)*W+i+1]=V8.ilha.chaoDe(x,z,st)-.16*ss(5.2,3.6,d)+(V8.ukhumarVis?V8.ukhumarVis(x,z):0);}if(j%2)yield;}
    const g=new V8Geo();g.x.aMix={n:3,a:[]};g.x.aSp={n:3,a:[]};
    for(let j=0;j<=n;j++){for(let i=0;i<=n;i++){const k=(j+1)*W+i+1,x=x0+i*st,z=z0+j*st,nx=(H[k-1]-H[k+1])/(2*st),nz=(H[k-W]-H[k+W])/(2*st),l=hyp(nx,1,nz),h=H[k],p=pele(x,z,h),sl=1-1/l;
        g.v(x,h,z,nx/l,1/l,nz/l);g.x.aMix.a.push(pedraK(sl),clamp(ss(165,230,h+(V8.noise(x*.03,z*.03)-.5)*40),0,1),Math.max(fuligem(x,z)*.7,V8.ilha.cinza(x,z)));g.x.aSp.a.push(p.t,p.c,p.g);}if(j%3===0)yield;}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;const P=g.p,y=k=>P[k*3+1];/* a diagonal acompanha a crista: senão a borda do paredão vira serrote */if(Math.abs(y(a)-y(a+n+2))>Math.abs(y(a+n+1)-y(a+1)))g.q(a+n+1,a+n+2,a+1,a);else g.q(a,a+n+1,a+n+2,a+1);}
    const bor=(f,vira)=>{let pv=-1;for(let i=0;i<=n;i++){const a=f(i),b=g.v(g.p[a*3],g.p[a*3+1]-7-V8.saiaK*Math.min(2.2,Math.sqrt(1/Math.max(.05,g.n[a*3+1]**2)-1)),g.p[a*3+2],g.n[a*3],g.n[a*3+1],g.n[a*3+2]);for(const q of[g.x.aMix.a,g.x.aSp.a])q.push(q[a*3],q[a*3+1],q[a*3+2]);if(i){const c=f(i-1);vira?g.q(c,a,b,pv):g.q(c,pv,b,a);}pv=b;}};
    bor(i=>i,1);bor(i=>n*(n+1)+i,0);bor(j=>j*(n+1),0);bor(j=>j*(n+1)+n,1);yield;
    const m=new THREE.Mesh(g.build(),V8.chaoLonge);m.receiveShadow=true;m.matrixAutoUpdate=false;m.userData.keep=true;m.userData.tag='chaoLonge';return m;}
  /* ---- o que cresce e o que caiu nela ---- */
  const B=V8.bosque,pedrinha=(()=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.74+fbm(x*1.5+4,z*1.5+y*1.2,2)*.5;p.setXYZ(i,x*k,y*k*.78,z*k);const s=.65+k*.35;c.push(s,s,s);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;})();
  const Q=new THREE.Quaternion(),E_=new THREE.Euler();
  const mtx=(x,z,s,ry,sy=1,dy=0,rx=0)=>new THREE.Matrix4().compose(V(x,groundH(x,z)+dy,z),Q.setFromEuler(E_.set(rx,ry,0)).clone(),V(s,s*sy,s));
  const inst=(geo,mat,ms,tag,sombra)=>{const m=new THREE.InstancedMesh(geo,mat,ms.length);ms.forEach((q,i)=>m.setMatrixAt(i,q));m.castShadow=sombra;m.receiveShadow=true;m.userData.keep=true;m.userData.tag=tag;m.computeBoundingSphere();return m;};
  const livreP=(x,z)=>{if(!V8.ilha.livre(x,z))return false;for(const a of V8.abrigosU)if(hyp(a.x-x,a.z-z)<9)return false;for(const a of V8.sinosU)if(hyp(a.x-x,a.z-z)<4)return false;if(hyp(V8.marcoRosto.x-x,V8.marcoRosto.z-z)<5)return false;if(V8.ukhumarLivre&&!V8.ukhumarLivre(x,z))return false;return true;};
  function* verde(ix,iz){const x0=X0+ix*CL,z0=Z0+iz*CL,r=rnd((ix+90)*613+iz*131+7),pin=[[],[]],mor=[[],[]],ped=[],mio=[],obs=[],st=7.2,n=Math.floor(CL/st);
    for(let j=0;j<n;j++){for(let i=0;i<n;i++){const x=x0+(i+r())*st,z=z0+(j+r())*st,a=r(),b=r(),c=r(),d=em(x,z)[0];if(d<5.4||!NO.noU(x,z)||!livreP(x,z))continue;if(Math.abs(x)<215&&Math.abs(z)<215)continue;
        const h=groundH(x,z),gx=groundH(x+1.5,z)-groundH(x-1.5,z),gz=groundH(x,z+1.5)-groundH(x,z-1.5),sl=hyp(gx,gz)/3,fu=fuligem(x,z);
        const vv=NO.valeEm(x,z),w=NO.meia(vv[1]*4),mt=ss(w*.4,w+60,vv[0])*ss(w+330,w+120,vv[0])*ss(190,130,h)*(.55+.6*fbm(x*.012+3,z*.012+5,3))*(1-.85*pasto(x,z));
        const ar=ss(.12,.4,V8.relevo.peso('areia',x,z)),pp=(mt*.62*(1-fu*.8)*ss(6,13,d)*(1-V8.ilha.tn(x,z))+V8.ilha.bosque(x,z)*.42)*(1-ar),pm=.06*(1-ar*.75);
        if(sl<.85&&a<pp){const k=.72+b*.62;pin[c<.5?0:1].push(mtx(x,z,k,b*40,.9+c*.3));obs.push({x,z,r:.42*k});}
        else if(sl<.7&&a<pp+pm){const k=.7+b*.5;mor[c<.5?0:1].push(mtx(x,z,k,b*40));obs.push({x,z,r:.4*k});}
        else if(a>.955-sl*.06){const k=.5+b*b*2.3;const cai=V8.assenta(x,z,k*1.1);if(cai<0)continue;ped.push(mtx(x,z,k,b*40,.7+c*.4,-.12*k-cai,c));if(k>.7)obs.push({x,z,r:k*.86});}
        else if(a>.84)mio.push(mtx(x,z,.12+b*.22,b*40,.8,0,c));}yield;}
    const L=[];for(let v=0;v<2;v++){if(pin[v].length)L.push(inst(B.pines[v].t,B.barkM,pin[v],'troncos',true),inst(B.pines[v].f,B.pineM,pin[v],'folhas',true));if(mor[v].length)L.push(inst(B.dead[v].g,B.barkM,mor[v],'troncos',true));}
    if(ped.length)L.push(inst(V8.boulder,V8.rochaM,ped,'rocha',true));if(mio.length)L.push(inst(pedrinha,V8.rockM,mio,'rocha',false));yield;
    return{L,obs};}
  /* ---- fila: o mundo se monta adiante do passo ---- */
  const cel=new Map(),key=(a,b)=>a+','+b,raiz=new THREE.Group();raiz.userData.keep=true;raiz.name='v8sudeste';scene.add(raiz);
  const N_=44,n_=16;let fila=[],ger=null,cx=1e9,cz=1e9;
  const solta=o=>{raiz.remove(o);if(o.isInstancedMesh)o.dispose();else o.geometry.dispose();};
  const apaga=k=>{const c=cel.get(k);if(!c)return;if(c.m)solta(c.m);for(const o of c.L||[])solta(o);V8.solidosU.delete(k);cel.delete(k);};
  function* monta(a,b,n){const k=key(a,b);let c=cel.get(k);if(!c){c={a,b,n:0};cel.set(k,c);}
    const m=yield* chao(a,b,n);if(cel.get(k)!==c){m.geometry.dispose();return;}if(c.m)solta(c.m);c.m=m;c.n=n;raiz.add(m);
    if(!c.L){const v=yield* verde(a,b);if(cel.get(k)!==c){for(const o of v.L)o.dispose();return;}c.L=v.L;for(const o of v.L){raiz.add(V8.cresceAoEntrar(o));yield;}/* 01/01: a célula cresce do chão em vez de estalar (00f) */
      V8.solidosU.set(k,{x0:X0+a*CL,x1:X0+a*CL+CL,z0:Z0+b*CL,z1:Z0+b*CL+CL,l:v.obs});}}
  function plano(){fila=[];ger=null;const q=[];if(Math.abs(cx)>=1e5){fila=q;return;}/* fora da área (cx=1e6): nada a planejar; antes saíam células falsas lá longe, que levavam a janela junto */
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=cx+i,b=cz+j;if(!conta(a,b))continue;const n=Math.max(Math.abs(i),Math.abs(j))<2?V8.finura&&V8.finura(X0+(a+.5)*CL,Z0+(b+.5)*CL)||N_:n_,c=cel.get(key(a,b));if(c&&c.L&&c.n>=n)continue;
        const px=X0+(a+.5)*CL-player.pos.x,pz=Z0+(b+.5)*CL-player.pos.z;q.push([hyp(px,pz),a,b,n]);}
    q.sort((a,b)=>a[0]-b[0]);fila=q;}
  /* a janela é uma só para as cinco estradas: vale a soma do que cada uma montou (V8.janPoe, em 84) */
  const ME='84e-estrada-ukhumar';
  function fecha(){for(const [k,c] of[...cel])if(Math.max(Math.abs(c.a-cx),Math.abs(c.b-cz))>2)apaga(k);
    V8.janCel.poe(ME,[...cel.values()].map(c=>[c.a,c.b]));if(!cel.size){V8.janPoe(ME);return;}let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const c of cel.values()){a0=Math.min(a0,c.a);a1=Math.max(a1,c.a);b0=Math.min(b0,c.b);b1=Math.max(b1,c.b);}
    V8.janPoe(ME,X0+a0*CL,Z0+b0*CL,X0+(a1+1)*CL,Z0+(b1+1)*CL);}
  let pend=false;const EST={pico:0,fila:0,cel:0};V8.celulasU=EST;
  function anda(ms){const t0=performance.now();while(performance.now()-t0<ms){if(!ger){const p=fila.shift();if(!p){if(pend){pend=false;fecha();}break;}ger=monta(p[1],p[2],p[3]);}if(ger.next().done)ger=null;}
    const d=performance.now()-t0;EST.pico=Math.max(EST.pico,d);EST.fila=fila.length+(ger?1:0);EST.pend=pend;EST.cel=cel.size;}
  /* ---- capim: a mesma janela de 160 m da estrada do sul ---- */
  const GN=96,GW=160,gj=[0,1].map(()=>{const h=new Uint16Array(GN*GN),s=new Uint8Array(GN*GN*4),H=new THREE.DataTexture(h,GN,GN,THREE.RedFormat,THREE.HalfFloatType),P_=new THREE.DataTexture(s,GN,GN,THREE.RGBAFormat);for(const t of[H,P_]){t.minFilter=t.magFilter=THREE.LinearFilter;}return{h,s,H,P:P_};});
  let gi=0,gx=1e9,gz=1e9,gG=null;const gU=V8.grassU;
  function* capim(x1,z1){const q=gj[gi^1];for(let j=0;j<GN;j++){for(let i=0;i<GN;i++){const x=x1+((i+.5)/GN-.5)*GW,z=z1+((j+.5)/GN-.5)*GW,k=j*GN+i,h=groundH(x,z);q.h[k]=THREE.DataUtils.toHalfFloat(h);
        let g;if(Math.abs(x)<215&&Math.abs(z)<215&&hyp(x,z)<190)g=V8.splatAt(x,z)[2];else g=pele(x,z,h).g;if(V8.semCapim&&V8.semCapim(x,z)||V8.ukhumarLivre&&!V8.ukhumarLivre(x,z))g=0;q.s[k*4+2]=g*255;q.s[k*4+3]=255;}if(j%4===3)yield;}
    q.H.needsUpdate=q.P.needsUpdate=true;gi^=1;gx=x1;gz=z1;gU.hT.value=q.H;gU.sp.value=q.P;gU.gJ.value.set(x1,z1,GW);gU.gM.value=80;}
  let gOn=false;
  function tCapim(){if(!V8.grass.visible)return;const p=player.pos,on=NO.noU(p.x,p.z)&&hyp(p.x,p.z)>165;if(!on){if(gOn){gOn=false;gG=null;gx=1e9;gU.hT.value=gU.padrao[0];gU.sp.value=gU.padrao[1];gU.gJ.value.set(0,0,WORLD);gU.gM.value=9;}return;}
    if(!gG&&hyp(p.x-gx,p.z-gz)>20)gG=capim(p.x,p.z);if(gG){const t0=performance.now();while(performance.now()-t0<(gOn?1.2:14))if(gG.next().done){gG=null;gOn=true;break;}}}
  /* ---- de longe: uma malha só, da Boca até os paredões atrás de Ukhumar ---- */
  {const g=new V8Geo(),NX=142,NZ=142,st=24,x0=100,z0=-300,R=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=x0+i*st,z=z0+j*st,r=hyp(x,z);R.push(r);
      const h=r>196?groundH(x,z):0,vv=NO.valeEm(x,z),w=NO.meia(vv[1]*4),mt=ss(w*.4,w+60,vv[0])*ss(w+330,w+120,vv[0])*ss(190,130,h)*(1-.85*pasto(x,z)),pa=ss(w*.9,w*.4,vv[0])*NO.setor(NO.rumo(x,z)),fu=fuligem(x,z);
      const dv=ss(0,650,hyp(Math.max(0,x-1087),Math.max(0,215-z))),sn=ss(mix(118,150,dv),mix(196,250,dv),h+(V8.noise(x*.03,z*.03)-.5)*80),rr=.72+fbm(x*.02,z*.02,3)*.5,gg=r>196?Math.hypot(groundH(x+12,z)-groundH(x-12,z),groundH(x,z+12)-groundH(x,z-12))/24:0,sl=Math.max(ss(60,180,h),ss(.45,.9,gg));
      let c=[mix(mix(.092,.040,mt),.108,sl)*rr,mix(mix(.086,.050,mt),.110,sl)*rr,mix(mix(.052,.034,mt),.114,sl)*rr];{const ver=ss(700,1400,hyp(x,z))*dv;/* vermelho e linha da neve partem do que é a divisa com a malha de Salmoura, que é cinza: a linha reta some */c=c.map((v,k)=>v*mix(1,[1.55,.92,.68][k],ver));}/* a terra vermelha */c=c.map((v,k)=>mix(v,[.092,.100,.052][k]*rr,pa*.6));c=c.map(v=>v*(1-fu*.45));c=c.map((v,k)=>mix(v,[.62,.66,.72][k],sn));
      g.v(x,h-1.2,z,0,1,0,0,0,c);}
   for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=[a,a+1,a+NX+1,a+NX+2];if(b.every(k=>R[k]<1030))continue;if(b.every(k=>V8.ilha.longeMeu(x0+(k%(NX+1))*st,z0+(k/(NX+1)|0)*st)))continue;/* o litoral é de 84f */if(b.every(k=>{const i=k%(NX+1),j=k/(NX+1)|0;return!NO.noU(x0+i*st,z0+j*st);}))continue;if(b.every(k=>{const i=k%(NX+1),j=k/(NX+1)|0,x=x0+i*st,z=z0+j*st;return x<=1087&&z>=215;}))continue;/* ali desenha a malha de Salmoura (84) */g.q(a,a+NX+1,a+NX+2,a+1);}
   const m=V8.longeU=new THREE.Mesh(g.build(true),V8.serraMat(1));m.frustumCulled=false;m.userData.keep=true;m.userData.tag='serra';raiz.add(m);}
  /* ---- a fita da estrada ---- */
  const LG=[-4.2,-2.9,-2.0,-1.2,-.72,-.24,.24,.72,1.2,2.0,2.9,4.2];
  {const i0=(()=>{for(let i=0;i<NO.N;i++)if(hyp(NO.PX[i],NO.PZ[i])>82)return i;return 0;})(),pas=70;const NF=NO.fim||NO.N;/* a fita acaba na porta da cidade */for(let a=i0;a<NF;a+=pas){const g=new V8Geo();g.x.aMix={n:3,a:[]};g.x.aSp={n:3,a:[]};const e=Math.min(NF,a+pas),W=LG.length;
     for(let i=a;i<=e;i++){const p=Math.max(0,i-1),q=Math.min(NO.N,i+1),dx=NO.PX[q]-NO.PX[p],dz=NO.PZ[q]-NO.PZ[p],l=hyp(dx,dz),nx=-dz/l,nz=dx/l,cob=ss(.50,.60,V8.noise(i*.021+17,5))*.95;
       for(const o of LG){const w=o*(1+(V8.noise(i*.13,o>0?19:12)-.5)*.30*(Math.abs(o)>1.5?1:0)),x=NO.PX[i]+nx*w,z=NO.PZ[i]+nz*w,ab=Math.abs(o),sulco=ab>1&&ab<1.4||ab>.6&&ab<.8?-.045:0,h=groundH(x,z);
         g.v(x,h+(ab>4?-.22:ab>2.8?-.01:.015+sulco),z,0,1,0);const k=pele(x,z,h);g.x.aMix.a.push(0,0,fuligem(x,z)*.55);g.x.aSp.a.push(ss(3.5,2.2,ab),cob*ss(2.6,1.7,ab),ab>2.8?k.g:0);}}
     for(let i=0;i<e-a;i++)for(let j=0;j<W-1;j++){const b=i*W+j;g.q(b,b+W,b+W+1,b+1);}
     const geo=g.build(true);const NN=geo.attributes.normal;let s=0;for(let i=0;i<NN.count;i++)s+=NN.getY(i);if(s<0){geo.index.array.reverse();geo.computeVertexNormals();}
     const m=new THREE.Mesh(geo,V8.chaoLonge);m.receiveShadow=true;m.matrixAutoUpdate=false;m.userData.keep=true;m.userData.tag='estrada';raiz.add(m);}}
  /* ---- marcos: pedra com o número dos passos que faltam ---- */
  const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  {const g=new THREE.CylinderGeometry(.20,.30,1.25,6,3),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const k=.88+hash2(p.getX(i)*9|0,p.getY(i)*5+p.getZ(i)*7|0)*.2;p.setXYZ(i,p.getX(i)*k,p.getY(i)+(p.getY(i)>.5?p.getX(i)*.35:0),p.getZ(i)*k*.75);c.push(.80,.74,.70);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();
   const ms=[],i0=82;for(let m=110,k=0;m<NO.LEN-30;m+=34,k++){const q=V8.ladoU(m,k%2?3.7:-3.7),r=hash2(m,13);if(r>.93||!livreP(q.x,q.z)||hyp(q.x,q.z)<i0)continue;ms.push(mtx(q.x,q.z,.8+r*.35,q.yaw+r,1,.42,(r-.5)*.28));obstacles.push({x:q.x,z:q.z,r:.3});}
   const lotes={};for(const q of ms){const k=Math.floor(q.elements[12]/330)+','+Math.floor(q.elements[14]/330);(lotes[k]=lotes[k]||[]).push(q);}for(const k in lotes)raiz.add(inst(g,V8.rockM,lotes[k],'marcos',true));}
  /* ---- sinos de curva, abrigos e o Primeiro Rosto ---- */
  const mad=[],ped=[],pal=[],bro=[],fer=[];const viga=(a,b,r0,r1,n=7)=>{const d=b.clone().sub(a),l=d.length(),g=new THREE.CylinderGeometry(r1,r0,l,n,1);return[g,new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1))];};
  const loc=(q,x,y,z)=>{const c=Math.cos(q.yaw),s=Math.sin(q.yaw);return V(q.x+x*c+z*s,groundH(q.x,q.z)+y,q.z-x*s+z*c);};
  const sinoG=new THREE.LatheGeometry([[.03,.50],[.10,.48],[.15,.40],[.17,.24],[.21,.10],[.28,0],[.25,-.01],[.17,.12],[.14,.36],[0,.44]].map(p=>new THREE.Vector2(p[0],p[1])),20);
  for(const q of V8.sinosU){mad.push([...viga(loc(q,-1.0,-.5,0),loc(q,-.82,3.1,0),.12,.09),.5],[...viga(loc(q,1.0,-.5,0),loc(q,.82,3.1,0),.12,.09),.6]);
    fer.push([...viga(loc(q,-1.25,2.98,0),loc(q,1.25,3.04,0),.06,.06),.55]);/* travessão de ferro, como o da estrada de Ferrugal */
    const c=loc(q,0,2.28,0);bro.push([sinoG,M4(c.x,c.y,c.z,0,q.yaw,.05),.9]);for(const s of[-1,1])ped.push([pedrinha,(()=>{const e=loc(q,s,.08,.1);return M4(e.x,e.y,e.z,0,s,0,.36,.3,.36);})(),1]);for(const s of[-1,1]){const e=loc(q,s*.95,0,0);obstacles.push({x:e.x,z:e.z,r:.28});}}
  V8.abrigosU.forEach((q,n)=>{const sg=Math.sign(q.o),dentro=(x,y,z)=>loc({...q,yaw:q.yaw+(sg>0?-Math.PI/2:Math.PI/2)},x,y,z),r=rnd(191+n*7);
    for(let x=-2.6;x<=2.6;x+=.52)for(let y=0;y<4;y++){const e=dentro(x+(y%2)*.22+(r()-.5)*.1,y*.34+.06,-3.5+(r()-.5)*.14);ped.push([pedrinha,M4(e.x,e.y,e.z,r(),r()*6,r(),.36+r()*.08,.30,.30),.8+r()*.3]);}
    for(const s of[-1,1])for(let z=-3.3;z<-1.2;z+=.5)for(let y=0;y<3;y++){const e=dentro(s*2.75+(r()-.5)*.12,y*.34+.06,z+(y%2)*.2);ped.push([pedrinha,M4(e.x,e.y,e.z,r(),r()*6,r(),.30,.30,.34+r()*.08),.8+r()*.3]);}
    for(const x of[-2.6,0,2.6]){mad.push([...viga(dentro(x,-.4,-1.0),dentro(x,2.5,-1.0),.10,.08),.5],[...viga(dentro(x,-.4,-3.5),dentro(x,1.75,-3.5),.10,.08),.5],[...viga(dentro(x,1.62,-3.9),dentro(x,2.66,-.5),.07,.06),.6]);}
    mad.push([...viga(dentro(-3,2.52,-1.0),dentro(3,2.50,-1.0),.08,.07),.5],[...viga(dentro(-3,1.78,-3.5),dentro(3,1.76,-3.5),.08,.07),.5]);
    /* telhado de lajes, não de palha: no alto o vento leva palha */
    for(let k=0;k<7;k++){const z=-3.95+k*.55,y=1.70+k*.162,a=dentro(0,y,z);pal.push([new THREE.BoxGeometry(6.5,.12,.78),new THREE.Matrix4().compose(a,new THREE.Quaternion().setFromEuler(new THREE.Euler(-.29+(r()-.5)*.05,q.yaw+(sg>0?-Math.PI/2:Math.PI/2),(r()-.5)*.03,'YXZ')),V(1,1,1)),.6+r()*.3]);}
    for(const x of[-1.5,1.4]){const e=dentro(x,.14,-2.5);mad.push([new THREE.BoxGeometry(1.0,.24,1.9),M4(e.x,e.y,e.z,0,q.yaw+(sg>0?-Math.PI/2:Math.PI/2),0),.7]);}
    for(let k=0;k<8;k++){const a=k/8*6.28,x=q.x+Math.cos(a)*.62,z=q.z+Math.sin(a)*.62;ped.push([pedrinha,M4(x,groundH(x,z)+.06,z,0,a,0,.2,.17,.2),.6]);}
    for(let k=0;k<3;k++)mad.push([...viga(V(q.x-Math.cos(k*2.1)*.5,groundH(q.x,q.z)+.06,q.z-Math.sin(k*2.1)*.5),V(q.x+Math.cos(k*2.1)*.4,groundH(q.x,q.z)+.22,q.z+Math.sin(k*2.1)*.4),.07,.06),.25]);
    for(let x=-2.6;x<=2.6;x+=.87){const e=dentro(x,0,-3.5);obstacles.push({x:e.x,z:e.z,r:.5});}for(const s of[-1,1])for(const z of[-3,-2.2,-1.4]){const e=dentro(s*2.75,0,z);obstacles.push({x:e.x,z:e.z,r:.4});}obstacles.push({x:q.x,z:q.z,r:.55});});
  /* o Primeiro Rosto: uma laje alta na Boca, com um rosto talhado de olhos fechados */
  {const q=V8.marcoRosto,bl=(w,h,d,sd)=>{const g=new THREE.BoxGeometry(w,h,d,Math.ceil(w/.4),Math.ceil(h/.4),Math.ceil(d/.4)),p=g.attributes.position,c=[];for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),f=fbm(x*1.3+sd+z,y*.9+z*.8,4)-.5;p.setXYZ(k,x*(1+f*.18)+f*.05,y+f*.12,z*(1+f*.2));const s=.66+f*.6;c.push(s*1.05,s*.92,s*.84);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;};
   const y=groundH(q.x,q.z);ped.push([bl(1.2,3.6,.55,41),M4(q.x,y+1.55,q.z,.03,q.yaw+.3,-.04),1]);ped.push([bl(1.9,.5,1.2,43),M4(q.x,y+.05,q.z,0,q.yaw+.2,0),.9]);obstacles.push({x:q.x,z:q.z,r:.95});
   addInteract('vila',q.x,q.z,3,'Ler o marco',()=>showDialogue('O Primeiro Rosto','Um rosto talhado na laje, de olhos fechados, gasto de vento. Na base, em vez de nome, um gesto: duas mãos abertas, uma oferecendo, outra recebendo. Alguém deixou ali uma pena, uma conta de vidro e uma pitada de pó vermelho. O vento passa pela boca de pedra e assobia baixo.'));}
  const lajeM=new THREE.MeshStandardMaterial({color:0x6a6460,roughness:.95,map:V8.TX.rockD});
  V8.junta(mad,woodD,'sudeste');V8.junta(ped,V8.rockM,'sudeste');V8.junta(pal,lajeM,'sudeste');const broM=new THREE.MeshStandardMaterial({color:0x7a5a30,roughness:.42,metalness:.85});V8.junta(bro,broM,'sudeste');
  const ferM=new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.6,metalness:.8});V8.junta(fer,ferM,'sudeste');
  /* ---- o que se lê, se toca e onde se dorme ---- */
  const passos=m=>(Math.round((NO.LEN-m)/.75/50)*50).toLocaleString('pt-BR');
  const FR=['Depois da Boca, ninguém toca sino. Lá, quem fala é o vento.','Leve um presente. Em Ukhumar, a moeda vem depois.','Se vir o seu rosto na pedra, não olhe na água.'];
  V8.sinosU.forEach((q,i)=>{addInteract('vila',q.x,q.z,2.7,'Tocar o sino da curva',()=>{V8.tocaSino(q.x,q.z,1.1);let n=0;for(const e of enemies)if(!e.dead&&e.zone==='vila'&&!e.boss&&hyp(e.pos.x-q.x,e.pos.z-q.z)<70){e.state='retreat';n++;}showDialogue('Riscado no esteio','«'+FR[i]+'» Faltam '+passos(q.m)+' passos até Ferrugal.');if(n)flashPrompt('O que andava perto se afasta do som.');});});
  V8.abrigosU.forEach(q=>addInteract('vila',q.x,q.z,3.2,'Descansar — '+q.n,()=>restAt(q.x,q.z,q.n.replace(/^O /,'o '))));
  const novos=[...V8.abrigosU.map((q,i)=>({id:'abrigoU'+i,name:q.n.replace(/^O /,'o '),x:q.x,z:q.z,r:16})),{id:'boca',name:'a Boca do Vento',x:V8.marcoRosto.x,z:V8.marcoRosto.z,r:40},{id:'ukhumar',name:'Ukhumar',x:F.x,z:F.z,r:140}];
  PLACES.push(...novos);for(const p of novos){V8.lugarTipo[p.id]=p.id==='ukhumar'?'torre':'fogo';V8.lugaresBussola.push({id:p.id,x:p.x,z:p.z});}
  /* ---- perigo com lugar e motivo ---- */
  const hz=(id,name,sub,m,off,r,L)=>{const q=V8.ladoU(m,off);HOSTILE_ZONES.push({id,name,sub,cx:q.x,cz:q.z,r,active:false,pending:[],specs:L.map(([k,a,b])=>{const p=V8.ladoU(m+a,b);return[k,p.x,p.z];})});};
  hz('uBoca','A Boca do Vento','o vento sabe o seu nome',NO.iA*2+420,24,30,[['condenado',-10,20],['condenado',12,30]]);
  hz('uPedras','As Pedras em Pé','algumas não são pedra',Math.round(NO.LEN*.5),-22,34,[['tentacular',0,-24],['condenado',14,-18]]);
  hz('uSemRosto','Os Sem Rosto','esquecidos pela névoa, procuram um',Math.round(NO.LEN*.84),18,34,[['condenado',-12,16],['condenado',0,24],['condenado',14,15]]);
  /* nada de antes fica no meio da estrada nova */
  V8.tiradosU=0;for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(NO.noU(o.x,o.z)&&hyp(o.x,o.z)>80&&em(o.x,o.z)[0]<o.r+1.3){obstacles.splice(i,1);V8.tiradosU++;}}
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,on=player.zone==='vila';raiz.visible=on;if(!on)return;
    const perto=NO.noU(p.x,p.z)&&hyp(p.x,p.z)>150;/* na divisa, monta o seu pedaço antes de o jogador passar: sem isso o chão do vizinho era um buraco */const viz=perto||V8.vizinha(p,(x,z)=>NO.noU(x,z)&&hyp(x,z)>150);const a=viz?Math.floor((p.x-X0)/CL):1e6,b=viz?Math.floor((p.z-Z0)/CL):1e6;
    if(a!==cx||b!==cz){cx=a;cz=b;plano();pend=true;const c=cel.get(key(a,b));if(perto&&conta(a,b)&&!(c&&c.m)){for(const k of[...cel.keys()])apaga(k);V8.janPoe(ME);}}
    const c=perto&&conta(a,b)?cel.get(key(a,b)):1,falta=c!==1&&!(c&&c.m);anda(falta?60:V8.montaChao?40:perto?3:1.6);tCapim();};
}
