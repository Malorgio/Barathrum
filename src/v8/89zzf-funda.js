/* ---------- V8.89zzf — A FUNDA ----------
   Era um aro marrom do protótipo (Felipe, 26/12: ainda low poly). Agora são dois cordões torcidos, uma
   bolsa de couro costurada e a pedra. Pende da mão e balança com o corpo; carregando, gira por cima da
   cabeça, mais rápido quanto mais cheia; no disparo um cordão escapa e a bolsa se abre. */
funda:{
  if(!V8.alcanca||!P||!P.J||!P.J.wristR){console.warn('funda sem mão');break funda;}
  const {clamp,mix,ss}=V8,PI=Math.PI,vv=()=>new THREE.Vector3(),tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;};
  let sd=77;const r=()=>(sd=sd*16807%2147483647)/2147483647;
  /* cordão de lã: três pernas torcidas, com fiapo */
  const corda=(cor)=>tela(64,64,(x,w,h)=>{x.fillStyle=cor?'#4c4232':'#333';x.fillRect(0,0,w,h);for(let k=-3;k<6;k++){for(let i=0;i<12;i++){const t=i/11,l=Math.sin(t*PI);x.strokeStyle=cor?`rgb(${52+86*l|0},${44+74*l|0},${32+54*l|0})`:`rgb(${230*l|0},${230*l|0},${230*l|0})`;x.lineWidth=2.4;x.beginPath();x.moveTo(-4,k*21.33+i*1.8);x.lineTo(w+4,k*21.33+i*1.8+64);x.stroke();}}if(cor)for(let i=0;i<150;i++){x.strokeStyle=`rgba(${r()>.5?'190,170,130':'20,16,10'},.28)`;x.lineWidth=.7;const a=r()*w,b=r()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+5+r()*6,b+5+r()*8);x.stroke();}});
  /* couro de cabra: mancha, risco, furos de costura e linha na borda */
  const pele=(cor)=>tela(256,128,(x,w,h)=>{x.fillStyle=cor?'#5d3f27':'#888';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){const a=r()*w,b=r()*h,q=2+r()*12,e=r()>.5;x.fillStyle=cor?(e?'rgba(128,92,58,.07)':'rgba(26,16,9,.08)'):(e?'rgba(255,255,255,.05)':'rgba(0,0,0,.06)');x.beginPath();x.ellipse(a,b,q,q*.6,r()*3,0,7);x.fill();}for(let i=0;i<70;i++){x.strokeStyle=cor?'rgba(22,13,7,.4)':'rgba(0,0,0,.4)';x.lineWidth=.6+r();const a=r()*w,b=r()*h;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+r()*30-15,b+r()*16-8,a+r()*50-25,b+r()*24-12);x.stroke();}
    for(const y of[11,h-11])for(let i=6;i<w;i+=12){x.fillStyle=cor?'#1a0f08':'#000';x.beginPath();x.arc(i,y,2,0,7);x.fill();x.strokeStyle=cor?'#b09a6c':'#fff';x.lineWidth=2.6;x.beginPath();x.moveTo(i+1,y);x.lineTo(i+10,y);x.stroke();}
    if(cor){const g=x.createRadialGradient(w/2,h/2,8,w/2,h/2,w*.4);g.addColorStop(0,'rgba(20,12,7,.55)');g.addColorStop(1,'rgba(20,12,7,0)');x.fillStyle=g;x.fillRect(0,0,w,h);}});
  const mC=new THREE.MeshStandardMaterial({map:corda(1),bumpMap:corda(0),bumpScale:.8,roughness:.96}),mP=new THREE.MeshStandardMaterial({map:pele(1),bumpMap:pele(0),bumpScale:.7,roughness:.78,side:THREE.DoubleSide}),mR=new THREE.MeshStandardMaterial({color:0x77736a,roughness:.94});
  for(const m of[mC,mP])m.map.colorSpace=THREE.SRGBColorSpace;
  /* tubo que se refaz a cada quadro */
  const N=26,K=8,tubo=()=>{const g=new THREE.BufferGeometry(),n=(N+1)*(K+1),I=[],U=new Float32Array(n*2);for(let i=0;i<=N;i++)for(let j=0;j<=K;j++){const q=i*(K+1)+j;U[q*2]=j/K;U[q*2+1]=i/N*22;if(i<N&&j<K)I.push(q,q+K+1,q+1,q+1,q+K+1,q+K+2);}
    g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,mC);m.frustumCulled=false;m.castShadow=true;return m;};
  const t1=vv(),t2=vv(),t3=vv(),ta=vv(),pt=vv(),RC=.0052;
  const curva=(m,a,c,b,o)=>{const p=m.geometry.attributes.position,n=m.geometry.attributes.normal;for(let i=0;i<=N;i++){const t=i/N,u=1-t;pt.set(0,0,0).addScaledVector(a,u*u).addScaledVector(c,2*u*t).addScaledVector(b,t*t).sub(o);ta.copy(c).sub(a).multiplyScalar(u).addScaledVector(t1.copy(b).sub(c),t);if(ta.lengthSq()<1e-9)ta.set(0,-1,0);ta.normalize();t2.set(.31,.17,.93).cross(ta).normalize();t3.crossVectors(ta,t2);const R=RC*(t<.04?1.7:t>.95?1.45:1);
      for(let j=0;j<=K;j++){const w=j/K*2*PI,x=Math.cos(w),y=Math.sin(w),q=i*(K+1)+j,nx=t2.x*x+t3.x*y,ny=t2.y*x+t3.y*y,nz=t2.z*x+t3.z*y;p.setXYZ(q,pt.x+nx*R,pt.y+ny*R,pt.z+nz*R);n.setXYZ(q,nx,ny,nz);}}p.needsUpdate=n.needsUpdate=true;};
  /* bolsa: x de cordão a cordão, −y para o fundo */
  const LG=.062,bolsaG=(()=>{const nu=36,nv=18,p=[],u=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const X=i/nu*2-1,Y=j/nv*2-1,w=Math.pow(Math.max(0,1-X*X),.62)*.036+.005,b=.030*(1-X*X)*(1-.72*Y*Y);p.push(X*LG,-b+.0016*Math.sin(X*19+Y*5),Y*w);u.push(i/nu,j/nv);}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;I.push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(I);g.computeVertexNormals();return g;})();
  const pedraG=(()=>{const g=new THREE.SphereGeometry(.022,22,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*45,y=p.getY(i)*45,z=p.getZ(i)*45,k=1+.07*Math.sin(x*2.1+y)+.05*Math.sin(z*3.3-x*1.7)+.025*Math.sin(y*7+z*5);p.setXYZ(i,p.getX(i)*k*1.18,p.getY(i)*k*.92,p.getZ(i)*k);}g.computeVertexNormals();return g;})();
  const G=new THREE.Group(),B=new THREE.Mesh(bolsaG,mP),R=new THREE.Mesh(pedraG,mR),C1=tubo(),C2=tubo();B.castShadow=true;R.position.y=-.004;B.add(R);G.add(C1,C2,B);G.visible=false;scene.add(G);V8.fundaG=G;
  /* parada (vitrine, chão, mochila): a mesma peça, pendurada */
  const quieta=()=>{const g=new THREE.Group(),b=new THREE.Mesh(bolsaG,mP),o=vv();b.add(new THREE.Mesh(pedraG,mR));b.position.y=-.55;g.add(b);for(const s of[-1,1]){const c=tubo();curva(c,vv().set(s*.008,0,0),vv().set(s*.05,-.28,.02),vv().set(s*LG,-.55,0),o);g.add(c);}return g;};
  const _bw=buildWeaponVisual;buildWeaponVisual=function(id){const q=_bw.apply(this,arguments);if(id==='funda'){const s=P.sword;while(s.children.length)s.remove(s.children[0]);s.add(quieta());s.userData.arma=null;}return q;};
  if(player.weapon==='funda')buildWeaponVisual('funda');
  /* a pedra no ar tem tamanho de pedra */
  const _sp=shootProjectile;shootProjectile=function(w){const n=projectiles.length;_sp(w);const p=projectiles[projectiles.length-1];if(projectiles.length>n&&p&&w.ammo==='stones'){p.m.geometry=pedraG;p.m.material=mR;p.m.scale.setScalar(1.25);}};
  const H=vv(),H0=vv(),p=vv(),v=vv(),f=vv(),d=vv(),q=vv(),al=vv(),n=vv(),s=vv(),e1=vv(),e2=vv(),c1=vv(),c2=vv(),fim=vv(),M=new THREE.Matrix4(),Sx=vv(),qg=new THREE.Quaternion();
  let on=0,ang=0,gi=0,mira=0,solta=0,era=0,L=.60;
  const _pa=V8.poseAll;V8.poseAll=function(dt){_pa(dt);const tem=player.weapon==='funda'&&P.sword.visible&&P.g.visible&&!(V8.cena&&V8.cena.maos);
    if(player.weapon==='funda')for(const c of P.sword.children)c.visible=false;if(!tem){G.visible=false;on=0;return;}if(!(dt>0))return;dt=Math.min(dt,.05);
    const fora=!!(V8.arma&&V8.arma.fora),car=player.charging&&!player.dead&&!fora,at=player.atkT>0&&!player.dead;P.g.updateMatrixWorld(true);P.g.getWorldQuaternion(qg);f.set(0,0,1).applyQuaternion(qg);d.set(1,0,0).applyQuaternion(qg);
    gi+=((car?1:0)-gi)*(1-Math.exp(-dt*(car?9:7)));mira+=((V8.aponta&&!fora||at?1:0)-mira)*(1-Math.exp(-dt*10));if(at&&!era)solta=.62;era=at;solta=Math.max(0,solta-dt);
    if(gi>.02||at||mira>.02){Sx.setFromMatrixPosition(P.armR.matrixWorld);const u=at?1-player.atkT/player.atkDur:0;
      if(at){const a=ss(0,.30,u),b=ss(.34,.95,u);al.copy(Sx).addScaledVector(f,mix(mix(.06,.56,a),.30,b)).addScaledVector(d,mix(mix(.16,.02,a),.10,b));al.y+=mix(mix(.46,.20,a),-.34,b);V8.alcanca(P,0,al,1-ss(.72,1,u)*(1-mira));}
      else{al.copy(Sx).addScaledVector(f,mix(.34,.08,gi)).addScaledVector(d,mix(.06,.15,gi)+.035*Math.cos(ang)*gi);al.addScaledVector(f,.035*Math.sin(ang)*gi);al.y+=mix(-.12,.44,gi);V8.alcanca(P,0,al,Math.max(gi,mira));}}
    if(fora)H.set(.215,.03,.095).applyMatrix4((P.hips||P.torso).matrixWorld);else{P.J.wristR.updateWorldMatrix(true,false);H.set(0,-.088,.016).applyMatrix4(P.J.wristR.matrixWorld);}
    L=mix(L,fora?.24:.60,1-Math.exp(-dt*8));
    if(!on||H0.distanceTo(H)>1.5){p.copy(H);p.y-=L;v.set(0,0,0);on=1;}H0.copy(H);
    /* pêndulo, ou giro quando carrega */
    const pas=2,h=dt/pas;for(let i=0;i<pas;i++){v.y-=9.8*h;v.multiplyScalar(Math.exp(-h*(gi>.5?.4:2.4)));q.copy(p).addScaledVector(v,h);n.copy(q).sub(H);const D=n.length();if(D>L||fora){n.multiplyScalar(L/Math.max(D,1e-4));q.copy(H).add(n);}const ch=floorYAt(player.zone,q.x,q.z)+.045;if(q.y<ch)q.y=ch;v.copy(q).sub(p).divideScalar(h);if(v.length()>14)v.setLength(14);p.copy(q);}
    if(gi>.02){const c=V8.puxada?V8.puxada():.5;ang+=dt*mix(8,19,c);q.copy(H).addScaledVector(d,Math.cos(ang)*L*.96).addScaledVector(f,Math.sin(ang)*L*.96);q.y+=.10+.05*Math.sin(ang)-(1-c)*.12;e1.copy(p);p.lerp(q,ss(0,.7,gi));if(car)v.copy(p).sub(e1).divideScalar(dt).clampLength(0,14);}
    if(at&&solta>.58){v.copy(f).multiplyScalar(11);v.y=1;}
    /* bolsa: fundo para longe da mão; largura atravessada ao movimento */
    n.copy(H).sub(p).normalize();s.copy(gi>.3?v:d);s.addScaledVector(n,-s.dot(n));if(s.lengthSq()<1e-6)s.copy(f).addScaledVector(n,-f.dot(n));s.normalize();q.crossVectors(s,n).normalize();M.makeBasis(s,n,q);G.position.copy(p);B.quaternion.setFromRotationMatrix(M);B.position.set(0,0,0);
    const ab=solta>0?ss(0,.12,.62-solta)*ss(0,.16,solta):0;B.scale.set(1+.25*ab,1-.65*ab,1);R.visible=!at&&!(player.reloadT>0)&&player.stones>0;
    e1.copy(p).addScaledVector(s,-LG*B.scale.x);e2.copy(p).addScaledVector(s,LG*B.scale.x);const sag=fora?.10:.012+.05*(1-ss(.5,3,v.length()))*(1-gi);
    c1.copy(H).add(e1).multiplyScalar(.5).addScaledVector(s,-.012-(fora?.07:0));c1.y-=sag*.5;c1.addScaledVector(v,-.010*gi);
    /* o cordão solto escapa dos dedos e volta */
    fim.copy(H);if(ab>0){fim.lerp(q.copy(e2).addScaledVector(f,.42).addScaledVector(d,.10),ab);fim.y-=.10*ab;}c2.copy(fim).add(e2).multiplyScalar(.5).addScaledVector(s,.012+(fora?.07:0));c2.y-=sag*.5+.10*ab;c2.addScaledVector(v,-.010*gi);
    curva(C1,H,c1,e1,p);curva(C2,fim,c2,e2,p);G.visible=true;};
}
