/* ---------- O TORMENTO: A CORRIDA ----------
   Ficha em docs/CRIATURAS.md. Aparece em poucas noites, longe de gente, a quem anda a menos de 1.600 m de um mausoléu dos reis.
   Espera, olha para trás e corre um trecho. Quem o segue chega perto da porta. Quem o perde de vista fica com cinza.
   Nada no mapa, nada na bússola: só fogo, casco e pegada em brasa. Não se monta, não se mata. */
if(V8.cavalo&&V8.tormentoCorpo&&V8.ilha){
  const K=V8.cavalo,G=V8.tormentoCorpo,{V,mix,clamp,ss}=V8.gundar,{MOV,TV}=G,I=V8.ilha,H=Math.hypot,PI=Math.PI,Zn='vila',ES=K.TIPOS.guerra.es;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z);
  /* os mausoléus que já existem; x,z = diante da porta */
  const REIS=[];if(V8.arredU&&V8.ukhumar){const U=V8.arredU,s=U.SALAS[1],F=V8.ukhumar.F,[x,z]=U.salaMundo(s,0,9);REIS.push({n:'ukhur',x:F.x+x,z:F.z+z});}
  if(V8.arredA&&V8.aurelia){const M=V8.arredA.MAUS,[x,z]=V8.aurelia.mundo(M.u,M.v-13);REIS.push({n:'aure',x,z});}
  const L=V8.tormento={REIS,ok:0,ms:0,est:'nada',noite:0,seguiu:0,perdeu:0,visto:0,CHANCE:.09};
  let raiz=null,fase=0,C=null,LB=null,clar=null,A=null,rel=0,sorteio=-1,cede=0,buscando=0;
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));

  /* ================= O CAMINHO ================= grade de 20 m entre onde ele nasce e a porta: foge de ladeira, água e mata fechada; estrada custa menos */
  const Q=20,custo=(x,z)=>{const y=groundH(x,z);if(y<I.MAR+1.2||terrainAt(Zn,x,z).water)return 0;const t=I.trilha(x,z)[0];return 1+(t<6?0:.45)+1.6*I.bosque(x,z)+(I.livre(x,z)||t<14?0:1.2);};
  const caminho=async(x0,z0,x1,z1)=>{const mx=Math.min(x0,x1)-240,mz=Math.min(z0,z1)-240,W=Math.ceil((Math.abs(x1-x0)+480)/Q),D=Math.ceil((Math.abs(z1-z0)+480)/Q),N=W*D,g=new Float32Array(N).fill(1e9),de=new Int32Array(N).fill(-1),cu=new Float32Array(N).fill(-1),yy=new Float32Array(N),ab=[],feito=new Uint8Array(N);
    const id=(x,z)=>Math.round((x-mx)/Q)+Math.round((z-mz)/Q)*W,A0=id(x0,z0),B0=id(x1,z1),bx=B0%W,bz=B0/W|0;
    const le=i=>{if(cu[i]<0){const x=mx+(i%W)*Q,z=mz+(i/W|0)*Q;cu[i]=custo(x,z);yy[i]=groundH(x,z);}return cu[i];};
    const poe=(i,f)=>{ab.push([f,i]);let k=ab.length-1;while(k){const p=k-1>>1;if(ab[p][0]<=ab[k][0])break;[ab[p],ab[k]]=[ab[k],ab[p]];k=p;}},tira=()=>{const r=ab[0],u=ab.pop();if(ab.length){ab[0]=u;let k=0;for(;;){let m=k*2+1;if(m>=ab.length)break;if(m+1<ab.length&&ab[m+1][0]<ab[m][0])m++;if(ab[m][0]>=ab[k][0])break;[ab[m],ab[k]]=[ab[k],ab[m]];k=m;}}return r[1];};
    le(A0);g[A0]=0;poe(A0,0);let n=0;while(ab.length){const i=tira();if(feito[i])continue;feito[i]=1;if(i===B0)break;if(++n%60===0)await folga();if(n>9000)return null;const x=i%W,z=i/W|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const X=x+a,Z=z+b;if(X<0||Z<0||X>=W||Z>=D)continue;const j=X+Z*W;if(feito[j])continue;const c=le(j);if(!c)continue;const d=Q*(a&&b?1.414:1),la=Math.abs(yy[j]-yy[i])/d;if(la>.52)continue;const v=g[i]+d*c*(1+4*la);if(v<g[j]){g[j]=v;de[j]=i;poe(j,v+H(X-bx,Z-bz)*Q);}}}
    if(de[B0]<0)return null;const P=[[x1,z1]];for(let i=de[B0];i>=0&&i!==A0;i=de[i])P.push([mx+(i%W)*Q,mz+(i/W|0)*Q]);P.push([x0,z0]);P.reverse();
    /* alisa duas vezes para ele não correr em quina */for(let k=0;k<2;k++)for(let i=1;i<P.length-1;i++)P[i]=[(P[i-1][0]+2*P[i][0]+P[i+1][0])/4,(P[i-1][1]+2*P[i][1]+P[i+1][1])/4];let s=0;return P.map((p,i)=>{if(i)s+=H(p[0]-P[i-1][0],p[1]-P[i-1][1]);return[p[0],p[1],s];});};
  const em=(P,s)=>{let i=1;while(i<P.length-1&&P[i][2]<s)i++;const a=P[i-1],b=P[i],t=clamp((s-a[2])/Math.max(.01,b[2]-a[2]),0,1);return[mix(a[0],b[0],t),mix(a[1],b[1],t)];};

  /* ================= O CORPO ================= */
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[P,X,R]=await Promise.all([__pacote('cavalo'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};
      await Promise.all([[X,'aco','ferro'],[X,'couro','couro'],[R,'feltro','feltro'],[R,'canhamo','canhamo']].flatMap(([d,n,m])=>['c','n'].map(async s=>{const x=TX[m+'-'+s]=await TL.loadAsync(d[n+'-'+s]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));await folga();
      C=L.C=new K.Corpo(K.ossos('guerra'));C.tipo='guerra';C.veste(await V8.gundar.desempacota(bytes(P.guerra)),G.materias(TX));C.g.scale.setScalar(ES*V8.REGUA);C.g.traverse(o=>{o.userData.keep=true;});raiz.add(C.g);await folga();
      LB=L.LB=G.fazLabareda({es:ES*V8.REGUA,raizes:G.raizes(K.CRISTA,C.def),chao,U:{nev:{value:scene.fog.color}}});LB.o.traverse(o=>{o.userData.keep=true;});raiz.add(LB.o);
      /* o clarão que ele joga no chão: um disco, sem luz nova na cena */clar=new THREE.Mesh(new THREE.PlaneGeometry(1,1,12,12),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1,uniforms:{uK:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float uK;void main(){float r=length(v);if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.30,.05)*pow(1.-r,2.2)*.17*uK,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));clar.frustumCulled=false;clar.renderOrder=1;clar.userData.keep=true;raiz.add(clar);
      raiz.visible=true;try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}raiz.visible=false;L.ms=performance.now()-t0|0;L.ok=1;})().catch(x=>{console.error('Tormento',x);L.erro=String(x)+' '+(x&&x.stack||'');});};
  const som=(n,o)=>V8.som(n,A.x,A.z,o),osso=(b,p,w)=>w.copy(C.ponto(b,p)).applyMatrix4(C.g.matrixWorld);

  /* ================= A CORRIDA ================= */
  const rei=()=>REIS.map(r=>[H(r.x-player.pos.x,r.z-player.pos.z),r]).sort((a,b)=>a[0]-b[0])[0];
  /* nasce adiante de quem anda, do lado do mausoléu, onde dá para ver de longe */
  const nasce=async()=>{if(buscando)return;buscando=1;try{const q=rei();if(!q||q[0]>1600||q[0]<240)return'longe';await monta();if(!L.ok)return'corpo';const p=player.pos,r=q[1],b=Math.atan2(r.x-p.x,r.z-p.z);
      for(let k=0;k<14;k++){const a=b+(k%2?1:-1)*(k>>1)*.16,d=62+6*(k%3),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(!custo(x,z)||inSafe(x,z)||Math.abs(chao(x,z)-chao(p.x,p.z))>9)continue;const P=await caminho(x,z,r.x,r.z);if(!P)continue;const n=em(P,8);
        A=L.A={P,s:0,r,x,z,yaw:Math.atan2(n[0]-x,n[1]-z),v:0,clip:'acende',t:0,u:-1,alvo:0,so:0,parado:0,fim:P[P.length-1][2],trecho:0};LB.limpa();L.est='vem';L.visto++;som('fogo',{v:.8,rate:.5,ref:20});som('casco',{v:.8,rate:.7,ref:20});som('cavaloRelincha',{v:.9,rate:.62,ref:24,max:160,prio:2});flashPrompt('Um casco bate na pedra. Há fogo, mas não há fogueira.');return'veio';}return'sem caminho';}finally{buscando=0;}};
  const troca=(c,t=0)=>{A.clip=c;A.t=t;A.u=t-1e-4;};
  const vai=()=>{/* um trecho de 70 a 120 m; perto do fim, o que falta */A.trecho++;A.alvo=Math.min(A.fim,A.s+sorte(70,120));if(A.fim-A.alvo<35)A.alvo=A.fim;L.est='corre';troca('galope');som('asas',{v:.6,rate:.5,ref:16});som('cavaloFolego',{v:.7,rate:.72,ref:16,max:90});};
  const some=perdeu=>{L.est='some';troca('apaga');A.perdeu=perdeu;if(perdeu)L.perdeu++;};
  const fecha=()=>{if(A.perdeu)flashPrompt('Só cinza. O vento já leva o rastro.');raiz.visible=false;L.est='nada';A=L.A=null;saveGame();};
  const queima=(pct,dx,dz)=>{const b=player.blocking;player.blocking=false;damagePlayer(V8.vidaRef({bossId:"tormento"})*pct/100,{trueDmg:true,attackerName:'Tormento'});player.blocking=b;hitStopT=Math.max(hitStopT,.05);camShake=Math.max(camShake,.3);cede={x:dx*7,z:dz*7,t:.4};V8.som('tabua',player.pos.x,player.pos.z,{v:.8,rate:.7});};

  const bate=(o,t)=>{for(const[q,n,f]of o.bate||[])if(q>A.u&&q<=t){const p=C.pos['cas'+n].clone().applyMatrix4(C.g.matrixWorld);LB.pisa(p.x,p.z,A.yaw,Math.min(1,f*(TV.uFo.value+.15)));if(f>.12)som('casco',{v:Math.min(1,.35+f*.6),rate:.82+Math.random()*.12,ref:f>.6?22:11});}A.u=t;};
  const tique=dt=>{
    if(cede){player.pos.x+=cede.x*dt;player.pos.z+=cede.z*dt;cede.x*=1-dt*4;cede.z*=1-dt*4;collide(player.pos,.55,Zn);if((cede.t-=dt)<=0)cede=0;}
    if(!A){/* uma vez por hora da noite, muito de vez em quando */if(player.zone!==Zn||!dayCycle.isNight||player.dead)return;const h=gameDay*24+Math.floor(dayCycle.hour);if(h===sorteio)return;const novo=sorteio>=0;sorteio=h;if(!novo||gameDay<L.noite||inSafe(player.pos.x,player.pos.z)||V8.perigo>0||weather.cur&&weather.cur.rainAmt>.35)return;const q=rei();if(!q||q[0]>1600||q[0]<240||Math.random()>L.CHANCE)return;nasce().then(r=>{if(r==='veio')L.noite=gameDay+3;});return;}
    if(!dt)return;dt=Math.min(dt,.05);rel+=dt;const p=player.pos,fora=player.zone!==Zn,dx=p.x-A.x,dz=p.z-A.z,d=fora?1e9:H(dx,dz);let o=MOV[A.clip],an=0;
    if(L.est==='vem'){if(A.t>=o.dur-.03){L.est='espera';troca('espera');A.so=0;}}
    else if(L.est==='espera'){A.so+=dt;/* encostou: patada. Chegou perto: corre */const at=Math.atan2(dx,dz),r=volta(at-A.yaw);
      if(A.clip==='espera'){if(d<3.6){troca(Math.abs(r)>1.9?'coice':'empinar');A.h=0;}else if(d<26||A.so>5&&d<48)vai();else if(d>150||A.so>75)some(1);}
      else{const m=A.clip==='coice'?[.52,.74,1.9]:[1.7,2.0,1.7];if(!A.h&&A.t>m[0]&&A.t<m[1]){const lado=A.clip==='coice'?-1:1,q=[A.x+Math.sin(A.yaw)*lado*m[2]*1.2,A.z+Math.cos(A.yaw)*lado*m[2]*1.2];if(H(q[0]-p.x,q[1]-p.z)<1.25&&!(player.rollT>0)){A.h=1;queima(26,Math.sin(at),Math.cos(at));}}if(A.t>=o.dur-.03)vai();}}
    else if(L.est==='corre'){const falta=A.alvo-A.s,lon=d>95?.55:d>70?.8:1;/* espera um pouco quem ficou para trás */const vq=falta<14?4.5:11.5*lon;A.v+=(vq-A.v)*Math.min(1,dt*1.3);const quer=A.v>7?'galope':'trote';if(A.clip!==quer)troca(quer,0);an=A.v*dt;A.s=Math.min(A.alvo,A.s+an);const n=em(A.P,A.s),f=em(A.P,Math.min(A.fim,A.s+5)),m=new THREE.Vector3(n[0],0,n[1]);
      /* a árvore não abre caminho para ele */collide(m,.8,Zn);A.x=mix(A.x,m.x,Math.min(1,dt*9));A.z=mix(A.z,m.z,Math.min(1,dt*9));if(H(f[0]-A.x,f[1]-A.z)>.6)A.yaw=volta(A.yaw+clamp(volta(Math.atan2(f[0]-A.x,f[1]-A.z)-A.yaw),-2.6*dt,2.6*dt));
      if(d>210){A.longe=(A.longe||0)+dt;if(A.longe>6)some(1);}else A.longe=0;
      if(d<1.7&&!A.h2&&A.v>6&&!(player.rollT>0)){A.h2=1;queima(18,dx/d,dz/d);}
      if(A.s>=A.alvo-.4){A.v=0;A.so=0;A.h2=0;if(A.alvo>=A.fim-.5){L.est='chegou';troca('espera');A.so=0;}else{L.est='espera';troca('espera');}}}
    else if(L.est==='chegou'){A.so+=dt;if(A.clip==='espera'&&(d<22||A.so>40)){if(d>90)some(1);else{troca('empinar');som('fogo',{v:.9,rate:.5,ref:20});som('cavaloRelincha',{v:1,rate:.55,ref:24,max:160,prio:2});}}else if(A.clip==='empinar'&&A.t>=o.dur-.03){L.seguiu++;L.noite=gameDay+9;some(0);flashPrompt('O fogo baixou diante da pedra. Ele não passa daqui.');}}
    else if(L.est==='some'){if(A.t>=o.dur+9){fecha();return;}}
    if(!A)return;if(L.est!=='some'&&(!dayCycle.isNight||fora||player.dead))some(1);
    o=MOV[A.clip];const v0=(o.v||0)*ES*V8.REGUA;A.t+=dt*(L.est==='corre'?clamp(A.v/Math.max(.1,v0),.55,1.3):1);let t=A.t;if(o.laco){if(t>=o.dur){A.t=t=t%o.dur;A.u-=o.dur;}}else t=Math.min(t,o.dur);
    raiz.visible=d<420;const pz=o.f(t),e=ES*V8.REGUA,fo=pz.fo*(L.est==='some'&&A.t>5.6?0:1);C.g.visible=!(pz.ap>=.995);const y=chao(A.x,A.z),yf=chao(A.x+Math.sin(A.yaw)*1.3,A.z+Math.cos(A.yaw)*1.3),yt=chao(A.x-Math.sin(A.yaw)*1.3,A.z-Math.cos(A.yaw)*1.3);A.in=mix(A.in||0,clamp(Math.atan2(yf-yt,2.6),-.4,.4),Math.min(1,dt*6));
    C.g.rotation.set(-A.in,A.yaw+(pz.giro||0)*PI/180,0,'YXZ');C.g.position.set(A.x,mix(y,(yf+yt)/2,.6),A.z);if(!o.laco&&A.clip!=='acende'){const s=Math.sin(A.yaw),c=Math.cos(A.yaw);C.g.position.x+=(pz.pos[0]*c+pz.pos[2]*s)*e;C.g.position.z+=(-pz.pos[0]*s+pz.pos[2]*c)*e;}
    K.poseC(C,pz);C.g.updateMatrixWorld(true);TV.uFo.value=fo;TV.uAp.value=pz.ap||0;TV.uTt.value=rel;const pe=camera.position.distanceTo(C.g.position)<30;if(pe!==A.pe){A.pe=pe;C.detalhe(pe?0:1);}
    bate(o,t);LB.uf.uH.value=renderer.domElement.height;for(let r=dt;r>1e-5;r-=1/45)LB.anda(Math.min(r,1/45),fo*(1-(pz.ap||0)),osso);
    {const F=fo*(1-(pz.ap||0)),q=clar.geometry.attributes.position,k=(.84+.10*Math.sin(rel*13)+.07*Math.sin(rel*31+1));clar.material.uniforms.uK.value=F*k*mix(1,.15,dayCycle.daylight);clar.visible=F>.02&&d<160;if(clar.visible){for(let i=0;i<q.count;i++){const X=A.x+((i%13)/12-.5)*15,Z=A.z+((i/13|0)/12-.5)*15;q.setXYZ(i,X,chao(X,Z)+.06,Z);}q.needsUpdate=true;}}
  };
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};

  const CH=['noite','seguiu','perdeu','visto'],_se=V8.saveExtra;V8.saveExtra=()=>({..._se(),tormento:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.tormento||{};for(const n of CH)L[n]=+q[n]||0;A=L.A=null;L.est='nada';sorteio=-1;raiz.visible=false;};
  /* para os testes */Object.assign(L,{monta,nasce,caminho,tique,some,quem:()=>player,rei});
}
