/* ---------- V8.89zm — OS SETE DEGRAUS ----------
   Barathrum castiga na beira da estrada, para quem passa ver. Sete culpas, sete lugares, um em cada caminho novo da ilha.
   Cada corpo é gente do jogo (40-corpo) posta numa pose uma vez só e gravada como peça parada: não tem osso, rotina nem luta.
   Os vivos falam. Ninguém solta ninguém: a pena tem dono, e o texto da tábua diz quem é. */
{
  const I=V8.ilha,O=V8.oficina,hyp=Math.hypot,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),{ss,rnd}=V8,{pau,M4,madF,ferF}=O;
  const S7=V8.seteDegraus={L:[],de:{},corpos:{},ms:0};
  /* ================= OS CORPOS ================= */
  /* frente é +z. Braço ou perna para a frente: x negativo; joelho dobra com x positivo; cabeça baixa: x positivo */
  const NOME=['ba','ci','to','pe','ca','bE','cE','pE','bD','cD','pD','qE','jE','tE','qD','jD','tD'];
  const ATRAS={bE:[.52,0,.10],cE:[-.62,0,.62],bD:[.52,0,-.10],cD:[-.62,0,-.62]};
  const POSE={
    enf1:{...ATRAS,pe:[.42,.1,.34],ca:[.34,0,.20],to:[.05,0,0],qE:[.06,0,-.03],jE:[.16,0,0],tE:[.75,0,0],qD:[-.05,0,.03],jD:[.10,0,0],tD:[.80,0,0]},
    enf2:{...ATRAS,pe:[.50,-.2,-.30],ca:[.30,0,-.22],to:[.08,0,0],qE:[-.04,0,-.02],jE:[.12,0,0],tE:[.80,0,0],qD:[.05,0,.02],jD:[.22,0,0],tD:[.72,0,0]},
    sentado:{ba:[-.12,0,0],ci:[.22,0,0],to:[.34,0,0],pe:[.25,0,0],ca:[.30,.12,0],qE:[-1.98,0,-.10],jE:[2.22,0,0],tE:[.15,0,0],qD:[-1.86,0,.14],jD:[2.10,0,0],tD:[.15,0,0],bE:[-.95,0,.12],cE:[-.85,0,.50],bD:[-.90,0,-.12],cD:[-.95,0,-.50]},
    grade:{ba:[0,0,0],ci:[.06,0,0],to:[.10,0,0],pe:[.12,0,0],ca:[.10,-.25,0],qE:[-1.55,0,-.20],jE:[2.30,0,0],tE:[.30,0,0],qD:[-1.95,0,.16],jD:[2.25,0,0],tD:[.10,0,0],bE:[-1.35,0,-.22],cE:[-.85,0,0],bD:[-1.20,0,.22],cD:[-1.05,0,0]},
    curvado:{ba:[.10,0,0],ci:[.42,0,0],to:[.52,0,0],pe:[-.10,0,0],ca:[.25,.15,0],qE:[-.42,0,-.10],jE:[1.86,0,0],tE:[.95,0,0],qD:[-.55,0,.12],jD:[1.98,0,0],tD:[.95,0,0],bE:[-1.05,0,-.10],cE:[-.18,0,0],bD:[-1.12,0,.12],cD:[-.10,0,0]},
    corrente1:{ci:[.10,0,0],to:[.20,0,0],pe:[.40,0,0],ca:[.36,.1,0],qE:[-.26,0,-.03],jE:[.24,0,0],tE:[.02,0,0],qD:[.16,0,.03],jD:[.26,0,0],tD:[-.32,0,0],bE:[-.50,0,.28],cE:[-.62,0,.22],bD:[-.50,0,-.28],cD:[-.62,0,-.22]},
    corrente2:{ci:[.16,0,.05],to:[.28,0,.04],pe:[.30,0,0],ca:[.44,-.2,0],qE:[.14,0,-.03],jE:[.30,0,0],tE:[-.30,0,0],qD:[-.20,0,.04],jD:[.22,0,0],tD:[.02,0,0],bE:[-.44,0,.30],cE:[-.70,0,.24],bD:[-.44,0,-.30],cD:[-.70,0,-.24]},
    bruco:{deita:1,pe:[-.06,.35,0],ca:[-.10,.75,0],bE:[-3.06,0,-.22],cE:[-.05,0,0],bD:[-2.98,0,.52],cD:[-.10,0,-.75],qE:[0,0,-.12],jE:[.10,0,0],tE:[1.10,0,0],qD:[0,0,.18],jD:[.24,0,0],tD:[1.05,0,0]},
    atado:{...ATRAS,ci:[.06,0,0],to:[.16,0,.05],pe:[.52,0,.10],ca:[.42,0,.12],qE:[-.10,0,-.05],jE:[.20,0,0],tE:[-.10,0,0],qD:[-.06,0,.07],jD:[.14,0,0],tD:[-.06,0,0]}};
  /* nome: [pose, mulher, morto, semente, cor do trapo] */
  const GENTE={enfA:['enf1',0,1,11,0x5a5040],enfB:['enf2',1,1,23,0x4c4a44],enfC:['enf2',0,1,37,0x4a3a2c],gaiA:['sentado',0,0,41,0x54483a],gaiB:['grade',1,0,59,0x5e5646],gaiC:['sentado',1,1,67,0x443c34],
    curA:['curvado',0,0,71,0x5a4c3a],curB:['curvado',1,0,83,0x4e4a42],corA:['corrente1',0,0,97,0x5c503e],corB:['corrente2',1,0,101,0x514a3e],corC:['corrente2',0,0,113,0x463c30],bruA:['bruco',0,0,127,0x564a3a],bruB:['bruco',1,1,131,0x4a443a],ataA:['atado',0,0,139,0x4e4234],ataB:['atado',0,1,149,0x40362c]};
  const pega=nome=>{if(S7.corpos[nome])return S7.corpos[nome];const t0=performance.now(),[po,fem,morto,sd,cor]=GENTE[nome],v=makeVillager(0,-40,{named:true,name:'Condenado',cloth:cor}),k=v.k;if(v.g.parent)v.g.parent.remove(v.g);
    const C=new THREE.Color(cor),r=rnd(sd*13),l=1.15+.5*r(),sp={seed:sd/151,lo:1,fem:!!fem,old:.3+r()*.5,c1:[C.r*l,C.g*l,C.b*l],c2:[C.r*l*.6,C.g*l*.6,C.b*l*.6],girth:.78,belly:0,wide:fem?.88:.94,gaunt:1.35,rolled:1,bare:1,rag:1,ferida:1,deadSkin:morto?1:0,hairLen:.05+r()*.10,beard:fem?0:.03+r()*.09};
    V8.dress(k,sp,[]);const B=V8.bodies,q=B?B.indexOf(k):-1;if(q>=0)B.splice(q,1);
    const J=k.J,os=[k.hips,k.waist,k.torso,k.neck,k.head,k.armL,J.elbowL,J.wristL,k.armR,J.elbowR,J.wristR,k.legL,J.kneeL,J.ankleL,k.legR,J.kneeR,J.ankleR],P=POSE[po];os.forEach((b,i)=>{const a=P[NOME[i]]||[0,0,0];b.rotation.set(a[0],a[1],a[2]);});
    const g=k.g;g.position.set(0,0,0);g.rotation.set(P.deita?PI/2:0,0,0);g.scale.setScalar(1);g.updateMatrixWorld(true);const m=k.body;m.skeleton.update();
    const src=m.geometry,n=src.attributes.position.count,p=new Float32Array(n*3),no=new Float32Array(n*3),a=V(0,0,0),b=V(0,0,0),pa=src.attributes.position,na=src.attributes.normal;let y0=1e9;
    for(let i=0;i<n;i++){a.fromBufferAttribute(pa,i);b.fromBufferAttribute(na,i).multiplyScalar(.01).add(a);m.applyBoneTransform(i,a);m.applyBoneTransform(i,b);a.applyMatrix4(m.matrixWorld);b.applyMatrix4(m.matrixWorld);b.sub(a).normalize();a.toArray(p,i*3);b.toArray(no,i*3);if(a.y<y0)y0=a.y;}
    for(let i=0;i<n;i++)p[i*3+1]-=y0;
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(p,3));G.setAttribute('normal',new THREE.BufferAttribute(no,3));for(const e in src.attributes)if(!/^(position|normal|skin)/.test(e))G.setAttribute(e,src.attributes[e]);G.setIndex(src.index);G.computeBoundingSphere();
    const on=(b,x=0,y=0,z=0)=>{const w=V(x,y,z).applyMatrix4(b.matrixWorld);w.y-=y0;return w;};
    S7.corpos[nome]={g:G,m:m.material,vivo:!morto,tri:src.index.count/3,peito:on(k.torso,0,.18,-.02),costas:on(k.torso,0,.16,-.17),pescoco:on(k.neck,0,.05,0),olho:on(k.head,0,.09,.02),cabQ:new THREE.Quaternion().setFromRotationMatrix(k.head.matrixWorld),toQ:new THREE.Quaternion().setFromRotationMatrix(k.torso.matrixWorld),pE:on(J.wristL),pD:on(J.wristR),tE:on(J.ankleL),tD:on(J.ankleR)};
    S7.ms+=performance.now()-t0;return S7.corpos[nome];};
  /* ================= FERRO E CORDA ================= */
  const elo=(()=>{const g=new THREE.TorusGeometry(.021,.0062,4,8);g.scale(1,1.55,1);return g;})();
  const corrente=(L,a,b,folga=.12)=>{const l=a.distanceTo(b),n=Math.max(2,Math.round(l*(1+folga*folga*2)/.047)),p=t=>a.clone().lerp(b,t).add(V(0,-folga*l*4*t*(1-t),0));for(let i=0;i<n;i++){const u=p(i/n),w=p((i+1)/n),d=w.clone().sub(u).normalize(),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),i%2*PI/2));L.push([elo,new THREE.Matrix4().compose(u.add(w).multiplyScalar(.5),q,V(1,1,1)),.75]);}};
  const corda=(L,a,b,r=.013)=>{const d=b.clone().sub(a),l=d.length();L.push([new THREE.CylinderGeometry(r,r,l,6),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),1.15]);};
  const aro=(L,c,q,rx,rz,t,tom=.7)=>{const g=new THREE.TorusGeometry(1,t/((rx+rz)/2),5,18);g.rotateX(PI/2);g.scale(rx,(rx+rz)/2,rz);L.push([g,new THREE.Matrix4().compose(c,q,V(1,1,1)),tom]);};
  const Q0=new THREE.Quaternion();
  /* ================= UM LUGAR ================= */
  class Lugar{
    constructor(d){Object.assign(this,d);const T=I.TRI.find(t=>t.nome===d.via);if(!T)return;let L=0;const A=[0];for(let i=1;i<T.n;i++)A.push(L+=hyp(T.X[i]-T.X[i-1],T.Z[i]-T.Z[i-1]));
      /* o trecho mais plano perto do ponto pedido, fora de água, de outra estrada e dos lugares da Europa esquecida */
      let m=1e9;for(let i=2;i<T.n-2;i++){const f=A[i]/L;if(Math.abs(f-d.f)>.16)continue;const ux=T.X[i+1]-T.X[i-1],uz=T.Z[i+1]-T.Z[i-1],l=hyp(ux,uz)||1,tx=ux/l,tz=uz/l;
        for(const s of[1,-1]){const nx=-tz*s,nz=tx*s,ox=T.X[i]+nx*4.4,oz=T.Z[i]+nz*4.4,h=groundH(ox,oz);let c=Math.abs(f-d.f)*14;for(const x of[-d.w,0,d.w])for(const z of[0,3.2,6]){const X=ox+tx*x+nx*z,Z=oz+tz*x+nz*z,q=I.rio(X,Z);c+=Math.abs(groundH(X,Z)-h)*1.6;if(I.trilha(X,Z)[0]<1.2||I.costa(X,Z)<14||q[0]<q[2]+3||terrainAt('vila',X,Z).water||V8.europa.em(X,Z)||I.cidade&&I.cidade(X,Z)||hyp(X,Z)<700)c+=60;}
          if(c<m){m=c;Object.assign(this,{x:ox,z:oz,tx,tz,nx,nz,y:h});}}}
      this.custo=m;if(m>=60){this.x=undefined;return;}
      this.yaw=Math.atan2(-this.nx,-this.nz);/* de frente para a estrada */V8.ambiente.livres.push({x:this.x+this.nx*3,z:this.z+this.nz*3,r:d.w+5});}
    em(x,z){return[this.x+this.tx*x+this.nx*z,this.z+this.tz*x+this.nz*z];}
    /* ponto no referencial do lugar (origem no chão da estrada), com a altura do terreno */
    p(x,z,h=0){const[X,Z]=this.em(x,z);return V(X-this.x,groundH(X,Z)-this.y+h,Z-this.z);}
    barra(x,z,r){const[X,Z]=this.em(x,z);obstacles.push({x:X,z:Z,r});}
    corpo(n,pos,giro=0,pai=this.g,s=1){const c=pega(n),h=new THREE.Mesh(c.g,c.m);h.position.copy(pos);h.rotation.y=this.yaw+giro;if(GENTE[n][0]==='bruco'){const X=this.x+pos.x,Z=this.z+pos.z,N=V((groundH(X-.8,Z)-groundH(X+.8,Z))/1.6,1,(groundH(X,Z-.8)-groundH(X,Z+.8))/1.6).normalize();h.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),N));}h.scale.setScalar(s);h.castShadow=h.receiveShadow=true;h.userData.keep=true;pai.add(h);h.updateMatrix();this.gente.push(h);if(c.vivo)this.vivos.push([h,this.gente.length*1.7,h.rotation.x]);return{h,c,on:q=>q.clone().applyMatrix4(h.matrix),q:(q=Q0)=>h.quaternion.clone().multiply(q)};}
    fecha(mad,fer,pai=this.g){for(const[l,m]of[[mad,madF],[fer,ferF]])if(l&&l.length){const o=V8.junta(l,m,'degraus');o.userData.keep=true;pai.add(o);}}
    monta(){if(this.g)return;const g=this.g=new THREE.Group();g.position.set(this.x,this.y,this.z);g.userData.keep=true;g.name='degrau '+this.id;this.gente=[];this.vivos=[];this.soltos=[];const M=[],F=[];this.obra(M,F,rnd(this.id.length*37+this.n*101));this.fecha(M,F);scene.add(g);}
    /* o que balança: grupo com o eixo no ponto de amarração */
    solto(p,amp){const g=new THREE.Group();g.position.copy(p);g.userData.keep=true;this.g.add(g);this.soltos.push([g,amp,this.soltos.length*2.1]);return g;}
    enforca(n,p,L,s=1){const c=pega(n),g=this.solto(p,1),q=c.pescoco,F_=[],M_=[];const h=this.corpo(n,V(0,0,0),0,g,s);const nk=q.clone().multiplyScalar(s).applyAxisAngle(V(0,1,0),h.h.rotation.y);h.h.position.set(-nk.x,-L-nk.y,-nk.z);h.h.updateMatrix();corda(M_,V(0,0,0),V(0,-L+.10,0));aro(M_,V(0,-L+.015,0),h.q(),.072,.078,.026,1.15);M_.push([new THREE.CylinderGeometry(.024,.028,.17,7),M4(0,-L+.18,0),1.0]);this.fecha(M_,F_,g);}
    gaiola(n,p,L,giro){const g=this.solto(p,.55),F_=[],M_=[],R=.46,H=1.55,y0=-L-H;corrente(F_,V(0,0,0),V(0,-L+.18,0),0);for(let i=0;i<12;i++){const a=i/12*2*PI,x=Math.cos(a)*R,z=Math.sin(a)*R;pau(F_,V(x,y0,z),V(x,y0+H-.12,z),.017,.017,.8,{n:1});pau(F_,V(x,y0+H-.12,z),V(x*.16,-L+.17,z*.16),.016,.016,.75,{n:1});}
      for(const h of[0,.42,.86,H-.12])aro(F_,V(0,y0+h,0),Q0,R,R,.030,.7);for(let i=-3;i<=3;i++){const x=i*.115,l=Math.sqrt(R*R-x*x);pau(M_,V(x,y0+.02,-l),V(x,y0+.02,l),.10,.025,.6,{n:1});}
      const c=this.corpo(n,V(0,y0+.035,0),giro,g,.96);this.fecha(M_,F_,g);return c;}
    forca(M,x,z,H,Lx){const a=this.p(x,z,-.6),b=this.p(x,z,H),u=V(this.tx,0,this.tz),e=b.clone().addScaledVector(u,Lx);pau(M,a,b,.21,.20,.8,{e:.03,ch:.25});pau(M,b.clone().addScaledVector(u,-.35).add(V(0,-.06,0)),e.clone().add(V(0,.02,0)).addScaledVector(u,.25),.17,.17,.75,{e:.025,ch:.25});pau(M,this.p(x,z,H-1.0),b.clone().addScaledVector(u,.95).add(V(0,-.12,0)),.10,.10,.7,{e:.02});pau(M,this.p(x,z+1.15,-.2),this.p(x,z,H*.55),.11,.11,.7,{e:.02});this.barra(x,z,.24);return e.add(V(0,-.09,0));}
    tabua(M,x,z){const a=this.p(x,z,-.4),b=this.p(x,z,1.25),u=V(this.tx,0,this.tz),f=V(-this.nx*.07,0,-this.nz*.07);pau(M,a,b,.11,.10,.75,{e:.02});for(const h of[.98,1.20])pau(M,this.p(x,z,h).addScaledVector(u,-.34).add(f),this.p(x,z,h+.02).addScaledVector(u,.36).add(f),.20,.035,.95,{n:2,lado:V(0,1,0)});this.barra(x,z,.15);}
  }
  /* ================= OS SETE ================= */
  Object.assign(S7,{Lugar,GENTE,pega,corda,corrente,aro,Q0});/* 89zo usa as mesmas mãos */
  const pedraG=(()=>{const g=new THREE.IcosahedronGeometry(.5,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.86+.34*V8.noise(x*2.3+4,y*2.3+z*1.9);p.setXYZ(i,Math.max(-.40,Math.min(.40,x*k)),Math.max(-.27,Math.min(.27,y*k*.8)),Math.max(-.33,Math.min(.33,z*k)));}g.computeVertexNormals();return g;})();
  const DEF=[
    {id:'soberba',n:1,via:'Aurelia a Hrafnvik',f:.46,w:6,nome:'Os Curvados',obra(M,F){const pd=[];[['curA',-3.2,1.2,.10],['curB',.1,1.9,-.12],['curA',3.1,1.1,.22]].forEach(([n,x,z,g],i)=>{const b=this.corpo(n,this.p(x,z,-.02),PI/2+g,this.g,i===2?.95:1),c=b.on(b.c.costas),up=V(0,0,-1).applyQuaternion(b.q(b.c.toQ)),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),up);
          pd.push([pedraG,new THREE.Matrix4().compose(c.clone().addScaledVector(up,.22),q,V(1.05,1,1.05)),.85+i*.07]);/* a cinta de corrente que prende a pedra ao peito */aro(F,b.on(b.c.peito),b.q(b.c.toQ),.23,.33,.028,.7);corrente(F,b.on(b.c.pE),b.on(b.c.pD),.10);this.barra(x,z,.5);});
        const o=V8.junta(pd,O.pedF,'degraus');o.userData.keep=true;this.g.add(o);this.tabua(M,-5.4,.6);},
      pena:'«Primeiro Degrau. Pesou o próprio nome acima do dos outros. Que carregue.» O selo de Aurelia, em cera, por cima de sete selos raspados. Em cada pedra há um nome de família talhado. É o nome de quem a carrega.',
      fala:['«Não me ajude a levantar. Se eu levantar, eles põem outra.»','«O meu avô mandou talhar a letra funda, pra durar. Pesa mais assim.»','Ele não ergue o rosto. Diz as horas pela sombra da pedra, e acerta.']},
    {id:'inveja',n:2,via:'Ferrugal a Derradeira',f:.42,w:7,nome:'As Gaiolas',obra(M,F){[['gaiA',-5.0,2.2,4.3,.55,.3],['gaiC',-.2,3.4,4.9,.85,-.4],['gaiB',4.4,2.0,4.1,.45,.1]].forEach(([n,x,z,H,L,g])=>{const t=this.forca(M,x,z,H,1.45),b=this.gaiola(n,t,L,g),q=b.q(b.c.cabQ);const v=[];aro(v,b.on(b.c.olho),q,.082,.105,.030,.55);this.fecha(v,null,b.h.parent);});this.tabua(M,-6.6,.5);},
      pena:'«Segundo Degrau. Quis o que era do vizinho, e olhou. Que não olhe.» Letra de ferreiro, batida a punção. Embaixo, uma conta: dias de gaiola por peça de carvão. A conta passa do fim da tábua.',
      fala:['«Tem alguém aí? O passo é leve. Você não é da mina.»','«Eles vendam pra gente não invejar. Eu invejo o som da sua bota.»','A mão sai pela grade, aberta, e espera. Depois de um tempo ela mesma se recolhe.']},
    {id:'ira',n:3,via:'Aurelia a Ukhumar',f:.36,w:5,nome:'Os Dois do Mourão',obra(M,F,r){const a=this.p(0,2.4,-.6),b=this.p(.05,2.4,2.55);pau(M,a,b,.26,.25,.45,{e:.035,ch:.25});this.barra(0,2.4,.62);const A=this.corpo('ataA',this.p(0,2.4-.31,0),0),B=this.corpo('ataB',this.p(0,2.4+.31,0),PI);
        for(const h of[.62,1.02,1.30])aro(F,this.p(0,2.4,h),new THREE.Quaternion().setFromAxisAngle(V(0,1,0),this.yaw),.30,.47,.030,.6);corrente(F,A.on(A.c.pE),B.on(B.c.pD),.14);corrente(F,A.on(A.c.pD),B.on(B.c.pE),.14);
        for(let i=0;i<26;i++){const q=i/26*6.283+r()*.2,R=1.25+r()*.55,x=Math.cos(q)*R,z=2.4+Math.sin(q)*R;pau(M,this.p(x,z,.02),this.p(x*(.55+.2*r()),2.4+(z-2.4)*(.55+.2*r()),.10+r()*.22),.05+r()*.05,.05+r()*.04,.12+r()*.12,{n:1,e:.02});}this.tabua(M,-3.6,.5);},
      pena:'«Terceiro Degrau. Dois irmãos, uma cerca, um machado. Que fiquem perto.» A lenha em volta foi acesa e apagada muitas vezes: nunca chegou a pegar neles. É a fumaça que é a pena.',
      fala:['«Ele parou de falar anteontem. Eu ainda respondo.»','«A cerca era minha. Diz isso pra alguém. Era minha por um palmo.»','Ele puxa a corrente. Do outro lado do mourão, a corrente não puxa de volta.']},
    {id:'preguica',n:4,via:'Salmoura a Ukhumar',f:.44,w:7,nome:'A Corrente Parada',obra(M,F){const L=[];[['corA',-5.6,.9],['corB',-3.7,1.1],['corC',-1.8,.8],['corA',.2,1.0],['corB',2.1,.7]].forEach(([n,x,z],i)=>{const b=this.corpo(n,this.p(x,z,-.01),PI/2+(i%2?.12:-.10),this.g,[1,.97,1.03,.95,1][i]);aro(F,b.on(b.c.pescoco),b.q(b.c.toQ),.080,.085,.034,.6);corrente(F,b.on(b.c.pE),b.on(b.c.pD),.10);L.push(b.on(b.c.pescoco).add(V(0,-.03,0)));this.barra(x,z,.36);});
        const c=this.corpo('bruB',this.p(4.4,.9,-.02),PI/2);aro(F,c.on(c.c.pescoco),c.q(c.c.toQ),.080,.085,.034,.6);L.push(c.on(c.c.pescoco));for(let i=0;i<L.length-1;i++)corrente(F,L[i],L[i+1],i===L.length-2?.05:.15);
        const e=this.p(-7.2,1.0,.25);pau(M,this.p(-7.2,1.0,-.5),this.p(-7.15,1.0,.85),.16,.16,.7,{e:.03});corrente(F,L[0],e,.12);this.barra(-7.2,1,.2);this.tabua(M,-7.6,-.2);},
      pena:'«Quarto Degrau. Pararam. Que andem até o que caiu levantar.» Balança de Salmoura de um lado, laço de Ukhumar do outro: a carga é das duas cidades, e nenhuma manda buscar.',
      fala:['«A gente só pode andar quando a da frente andar. Ela tá descansando desde terça.»','«Fala baixo. Se o homem do laço escuta que a gente senta, ele vende por peso.»','«Conta quantos somos. Cinco? Então ele ainda conta ela.»']},
    {id:'avareza',n:5,via:'estrada da ponte',f:.40,w:5,nome:'Os de Bruços',limpo:[0,1.6,4.6],obra(M,F){[['bruA',-2.7,1.7,.25],['bruB',.2,2.3,-.10],['bruA',2.9,1.6,.05]].forEach(([n,x,z,g],i)=>{const b=this.corpo(n,this.p(x,z,-.03),g,this.g,[1,1,.94][i]);for(const[q,dx]of[['tE',-.35],['tD',.35]]){const t=b.on(b.c[q]),e=this.p(x+dx*2.2,z+1.6,.12);aro(F,t,Q0,.062,.062,.024,.6);corrente(F,t,e,.03);pau(F,e.clone().add(V(0,-.5,0)),e.clone().add(V(0,.06,0)),.035,.035,.6,{n:1});}
          /* as moedas, a um palmo da mão */const m=b.on(b.c.pE);for(let k=0;k<5;k++){const q=m.clone().add(V(-this.nx*(.36+k%2*.05)+this.tx*(k-2)*.045,0,-this.nz*(.36+k%2*.05)+this.tz*(k-2)*.045)),y=groundH(this.x+q.x,this.z+q.z)-this.y;F.push([new THREE.CylinderGeometry(.013,.013,.0035,10),M4(q.x,y+.006,q.z,k*.1),1.6]);}this.barra(x,z,.45);});this.tabua(M,-4.4,.2);},
      pena:'«Quinto Degrau. Não largou a prata. Que durma com ela.» As moedas são de verdade e estão contadas na tábua. Faltam duas. Ao lado, em outra letra: «quem pegou, deite no lugar vago».',
      fala:['«Empurra pra mim. Só uma. Com o pé, que ninguém vê.»','«São quinze. Eu contei de noite, pelo barulho da chuva em cima delas.»','Ele olha a prata, não olha você. Os dedos fizeram um rego na terra, e o rego é mais curto que a corrente.']},
    {id:'gula',n:6,via:'trilha do farol',f:.40,w:6,nome:'A Mesa Alta',obra(M,F,r){const H=3.5,pt=[[-2.4,1.2],[2.4,1.2],[-2.4,4.0],[2.4,4.0]];for(const[x,z]of pt){pau(M,this.p(x,z,-.6),this.p(x,z,H),.18,.18,.85,{e:.03});this.barra(x,z,.22);}const y=x=>this.p(x[0],x[1],H);for(const[a,b]of[[0,1],[2,3],[0,2],[1,3]])pau(M,y(pt[a]),y(pt[b]),.14,.15,.8,{e:.025});
        /* a comida pendurada: pão, réstia e perna seca, fora do alcance de quem está de pé */const pao=new THREE.SphereGeometry(.13,9,7);pao.scale(1.25,.62,1);const pern=new THREE.SphereGeometry(.15,9,8);{const p=pern.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i),k=v>0?1-v*3.6:1;p.setXYZ(i,p.getX(i)*k,v*1.9,p.getZ(i)*k*.8);}pern.computeVertexNormals();}
        for(let i=0;i<9;i++){const t=(i+.5)/9,f=i%2,a=y(pt[f?2:0]).lerp(y(pt[f?3:1]),t),L=.55+r()*.35;const g=this.solto(a,.9),m=[];corda(m,V(0,0,0),V(0,-L,0),.007);m.push([i%3?pao:pern,M4(0,-L-(i%3?.06:.22),0,0,r()*6),i%3?1.35:.62]);this.fecha(m,null,g);}
        [['corC',-1.2,2.5,.3],['gaiA',.9,2.1,-.3],['gaiB',.2,3.3,.9]].forEach(([n,x,z,g])=>{const b=this.corpo(n,this.p(x,z,-.01),g);aro(F,b.on(b.c.tE),Q0,.064,.064,.026,.6);corrente(F,b.on(b.c.tE),this.p(x*1.6-.3,3.9,.05),.03);this.barra(x,z,.36);});this.tabua(M,-3.6,.2);},
      pena:'«Sexto Degrau. Comeu a parte dos outros no inverno da fome. Que sirva à mesa.» O pão é trocado toda semana, por ordem escrita. Quem troca tem de passar por baixo, com o cesto cheio.',
      fala:['«Hoje é pão novo. Dá pra saber pelo cheiro. É por isso que trocam.»','«Eu comi pelos meus dois filhos. Eles estavam vivos quando eu comi.»','Ela mastiga devagar. Não tem nada na boca.']},
    {id:'luxuria',n:7,via:'Derradeira a Salmoura, pelo brejo',f:.40,w:7,nome:'O Laço de Dois',obra(M,F){let t=this.forca(M,-5.2,2.0,4.4,1.7);this.enforca('enfA',t,1.35);t=this.forca(M,-.6,3.2,4.8,1.8);this.enforca('enfB',t,1.55);const u=V(this.tx,0,this.tz);this.enforca('enfC',t.clone().addScaledVector(u,-.85),1.38,.98);t=this.forca(M,4.6,1.6,4.1,1.6);{const g=this.solto(t,1.6),m=[];corda(m,V(0,0,0),V(0,-1.2,0));aro(m,V(0,-1.36,0),new THREE.Quaternion().setFromAxisAngle(V(1,0,0),PI/2),.13,.16,.024,1.1);this.fecha(m,null,g);}this.tabua(M,-7.2,.5);},
      pena:'«Sétimo Degrau. Jurou a dois. Que os dois segurem a corda.» Uma corda só passa pela trave do meio e desce dos dois lados: enquanto um pesava, o outro respirava. A última corda está vazia, e o laço é novo.',
      fala:null}];
  for(const d of DEF){const P=new Lugar(d);if(P.x===undefined){console.warn('degrau sem lugar',d.id,P.custo);continue;}S7.L.push(P);S7.de[d.id]=P;
    {const[X,Z]=P.em(-(d.id==='soberba'?5.4:d.id==='inveja'?6.6:d.id==='preguica'?7.6:d.id==='avareza'?4.4:d.id==='luxuria'?7.2:3.6),d.id==='preguica'?-.6:-.1);addInteract('vila',X,Z,1.9,'Ler a pena',()=>showDialogue(P.nome,P.pena));}
    if(P.fala){let k=0;const[X,Z]=P.em(...({soberba:[.1,1.2],inveja:[5.7,1.0],ira:[0,1.4],preguica:[-3.7,.3],avareza:[-2.7,.4],gula:[-.2,1.6]})[d.id]);addInteract('vila',X,Z,2.1,'Falar com quem cumpre a pena',()=>{showDialogue(P.nome,P.fala[k++%P.fala.length]);});}}
  /* o chão pisado: sem capim em cima de quem está no chão */
  {const sc=V8.semCapim;V8.semCapim=(X,Z)=>{for(const P of S7.L){const dx=X-P.x,dz=Z-P.z;if(dx*dx+dz*dz>120)continue;const x=dx*P.tx+dz*P.tz,z=dx*P.nx+dz*P.nz;const b=(V8.noise(X*.42,Z*.42)-.5)*4.4+(V8.noise(X*1.7+9,Z*1.7)-.5)*1.6;if(z>-1.5&&z<3.1+b&&Math.abs(x)<P.w-.6+b)return true;}return!!(sc&&sc(X,Z));};}
  /* ================= A CADA QUADRO ================= */
  let t=0,cT=8;const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);const na=player.zone==='vila';t+=dt;cT-=dt;let fez=false;const ve=V8.uWind?V8.uWind.value:.3;
    for(const P of S7.L){const D=hyp(player.pos.x-P.x,player.pos.z-P.z),v=na&&D<430;if(!P.g){if(v&&!fez){fez=true;P.monta();}continue;}P.g.visible=v;if(!v)continue;const p=D<230;for(const h of P.gente)h.visible=p;if(D>90)continue;
      for(const[g,a,f]of P.soltos){g.rotation.x=a*(.018+.045*ve)*Math.sin(t*1.05+f);g.rotation.z=a*(.014+.040*ve)*Math.sin(t*.83+f*1.7);}
      for(const[h,f,x0]of P.vivos)h.rotation.x=x0+.011*Math.sin(t*1.5+f);
      if(cT<0&&D<70&&!dayCycle.isNight){cT=14+Math.random()*26;V8.som('corvo',P.x,P.z,{v:.42,ref:14,max:100});}}};
}
