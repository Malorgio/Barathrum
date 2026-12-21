/* ---------- FASE 4: O POÇO E A FORJA, PEÇA POR PEÇA ----------
   Os dois eram caixas e cilindros do jogo antigo. Aqui o poço vira anel de pedra
   assentada (fiadas desencontradas, capa de lajes, argamassa), sarilho com manivela,
   corda e balde de aduelas; telhadinho de tabuinha. A forja vira telheiro de
   esteios com mão-francesa, lareira de pedra com brasa, coifa e chaminé em fiadas,
   bigorna com chifre, fole de couro, tina de têmpera, rebolo e ferramenta pendurada.
   Tudo junta por material (V8.fundir): o desenho cresce, as chamadas não. */
{
  const R=V8.rnd(4471),r_=(a,b)=>a+(b-a)*R(),PI=Math.PI;
  const couro=new THREE.MeshStandardMaterial({color:0x3b261a,roughness:.78});
  const ferro=ironMat(),ferroV=new THREE.MeshStandardMaterial({color:0x2e2c2a,metalness:.7,roughness:.62});
  const arg=new THREE.MeshStandardMaterial({color:0x3a3632,roughness:1});
  const corda=new THREE.MeshStandardMaterial({color:0x8a7650,roughness:1});
  const agua=new THREE.MeshStandardMaterial({color:0x0a0f12,roughness:.15,metalness:.3});
  const brasa=new THREE.MeshStandardMaterial({color:0x1c1210,emissive:0xff5a18,emissiveIntensity:1.5,roughness:1});
  const brasaF=new THREE.MeshStandardMaterial({color:0x141010,emissive:0x8a2a0c,emissiveIntensity:1.0,roughness:1});
  const telha=roofVars[1];

  /* ---- tira as peças antigas: só as que batem pela forma e pelo lugar ---- */
  /* box() do jogo antigo desce a peça até o chão e muda a altura: a forma não serve de chave.
     Sai toda malha solta na área (filha direta da cena, criada antes daqui), menos o que se pega */
  const pega=new Set();if(typeof interactables!=='undefined')for(const it of interactables)if(it.mesh)pega.add(it.mesh);
  const tira=(dentro)=>{const fora=[];for(const o of[...scene.children]){if(!o.isMesh||pega.has(o)||o.geometry.type==='OctahedronGeometry')continue;if(dentro(o.position.x,o.position.z)){scene.remove(o);fora.push(o.geometry.type);}}return fora;};
  V8.tirados={poco:tira((x,z)=>Math.hypot(x-9.5,z-8)<1.95),
    forja:tira((x,z)=>Math.abs(x-25)<4.0&&z>-6-3.1&&z<-6+3.3)};
  /* ---- ajudantes: tudo num grupo local, pousado no chão ---- */
  const peca=(G,geo,mat,x,y,z,rx=0,ry=0,rz=0,sh=true)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=sh;m.receiveShadow=true;G.add(m);return m;};
  const caixa=(G,w,h,d,mat,x,y,z,rx,ry,rz,sh)=>peca(G,new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz,sh);
  const pau=(G,a,b,r,mat,lados=6)=>{const d=b.clone().sub(a),l=d.length(),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,lados),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;G.add(m);return m;};
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  /* telhado de tabuinha: fiadas que se sobrepõem, cada tábua com sua largura e um tremor */
  const telhado=(G,larg,meia,sobe,y0,mat)=>{const L=Math.hypot(meia,sobe),ang=Math.atan2(sobe,meia),n=Math.ceil(L/.24);
    for(const s of[-1,1])for(let f=0;f<n;f++){const q=(f+.5)/n,zz=s*meia*(1-q),yy=y0+sobe*q;
      for(let x=-larg/2;x<larg/2-.02;){const w=Math.min(larg/2-x,r_(.20,.34));caixa(G,w-.015,.028,.30,mat,x+w/2,yy+r_(-.01,.01),zz,s*ang+r_(-.03,.03)*0,0,r_(-.025,.025));x+=w;}}
    /* cumeeira */caixa(G,larg+.12,.12,.16,woodD,0,y0+sobe+.05,0);};
  const assenta=(G,x,z,ry)=>{G.position.set(x,groundH(x,z),z);G.rotation.y=ry;scene.add(G);};

  /* ================= POÇO ================= */
  {const G=new THREE.Group();G.name='poço';
   const RO=1.30,RI=1.0,FI=4,H=.92,N=15;
   for(let f=0;f<FI;f++){const h=H/FI,y=f*h+h/2,off=(f%2)*.5;for(let i=0;i<N;i++){const a=(i+off+r_(-.06,.06))/N*2*PI,arco=2*PI*RO/N;
     caixa(G,arco*r_(.82,.94),h*r_(.80,.92),RO-RI+r_(-.02,.05),i%3?stone:stoneD,Math.cos(a)*(RO+RI)/2,y,Math.sin(a)*(RO+RI)/2,r_(-.03,.03),-a+PI/2,r_(-.04,.04));}}
   /* capa: lajes inclinadas para fora, com sobra */
   for(let i=0;i<N;i++){const a=(i+.25)/N*2*PI;caixa(G,2*PI*1.18/N*.96,.10,RO-RI+.22,stoneD,Math.cos(a)*1.17,H+.05,Math.sin(a)*1.17,0,-a+PI/2,-.05);}
   /* argamassa entre as pedras e a garganta escura */
   peca(G,new THREE.CylinderGeometry(RO-.05,RO-.03,H,24,1,true),arg,0,H/2,0,0,0,0,false);
   peca(G,new THREE.CylinderGeometry(RI+.02,RI+.02,H+1.6,20,1,true),arg,0,H/2-.8,0,0,0,0,false).material=new THREE.MeshStandardMaterial({color:0x14110e,roughness:1,side:THREE.BackSide});
   const ag=peca(G,new THREE.CircleGeometry(RI+.01,20),agua,0,-.55,0,-PI/2,0,0,false);
   /* esteios com escora, travessa e sarilho */
   for(const s of[-1,1]){pau(G,V(s*1.42,0,0),V(s*1.42,2.55,0),.10,woodD,7);pau(G,V(s*1.42,.25,-.5),V(s*1.42,1.2,0),.05,woodD,5);pau(G,V(s*1.42,.25,.5),V(s*1.42,1.2,0),.05,woodD,5);
     caixa(G,.34,.18,.5,stoneD,s*1.42,.06,0);}
   pau(G,V(-1.55,2.5,0),V(1.55,2.5,0),.075,woodD,6);
   pau(G,V(-1.36,1.42,0),V(1.36,1.42,0),.10,wood,10);
   /* manivela: braço e punho */
   pau(G,V(1.36,1.42,0),V(1.62,1.42,0),.03,ferro,6);pau(G,V(1.62,1.42,0),V(1.62,1.06,.12),.025,ferro,6);pau(G,V(1.62,1.06,.12),V(1.80,1.06,.12),.03,woodD,6);
   /* corda enrolada e descendo ao balde */
   for(let i=0;i<5;i++)peca(G,new THREE.TorusGeometry(.115,.018,5,14),corda,-.3+i*.05,1.42,0,0,PI/2,0,false);
   pau(G,V(-.1,1.33,0),V(-.1,.62,0),.012,corda,4);
   {const bG=new THREE.Group();bG.position.set(-.1,.42,0);G.add(bG);
    peca(bG,new THREE.CylinderGeometry(.19,.15,.32,12,1,true),wood,0,0,0);peca(bG,new THREE.CircleGeometry(.15,12),woodD,0,-.16,0,PI/2);
    for(const y of[-.1,.1])peca(bG,new THREE.TorusGeometry(y>0?.185:.16,.012,4,14),ferroV,0,y,0,PI/2);
    pau(bG,V(-.19,.12,0),V(0,.22,0),.008,ferroV,4);pau(bG,V(.19,.12,0),V(0,.22,0),.008,ferroV,4);}
   /* telhadinho: duas águas de tabuinha sobre caibros */
   for(const s of[-1,1])for(const x of[-1.5,-.5,.5,1.5])pau(G,V(x,2.5,s*.02),V(x,2.0,s*1.05),.04,woodD,5);
   telhado(G,3.4,1.05,.6,2.0,telha);
   /* balde de reserva e pedra de pisar */
   {const b=new THREE.Group();b.position.set(1.95,0,.85);G.add(b);peca(b,new THREE.CylinderGeometry(.2,.17,.36,12),wood,0,.18,0);peca(b,new THREE.TorusGeometry(.19,.012,4,14),ferroV,0,.3,0,PI/2);}
   caixa(G,.8,.12,.55,stoneD,0,.04,-1.75,0,.1,0);
   assenta(G,9.5,8,.35);V8.fundir&&V8.fundir(G,true);V8.poco=G;}

  /* ================= FORJA ================= */
  {const G=new THREE.Group();G.name='forja';const W=7.4,D=5.0,HP=3.2;
   /* esteios, frechal e mão-francesa */
   for(const[x,z]of[[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2]]){pau(G,V(x,0,z),V(x,HP,z),.15,woodD,4).rotation.y+=PI/4;caixa(G,.42,.16,.42,stoneD,x,.05,z);
     pau(G,V(x,HP-.85,z),V(x*.86,HP,z),.06,woodD,5);pau(G,V(x,HP-.85,z),V(x,HP,z*.80),.06,woodD,5);}
   for(const z of[-D/2,D/2])caixa(G,W+.4,.22,.22,woodD,0,HP+.1,z);for(const x of[-W/2,W/2])caixa(G,.22,.22,D+.4,woodD,x,HP+.1,0);
   for(let x=-W/2;x<=W/2+.01;x+=W/5)for(const s of[-1,1])pau(G,V(x,HP+1.45,0),V(x,HP+.12,s*(D/2+.35)),.06,woodD,5);
   telhado(G,W+.6,D/2+.45,1.45,HP+.12,telha);
   /* lareira de pedra: núcleo de argamassa, face de blocos em fiadas, borda de lajes */
   const LX=-.2,LZ=-.3,LW=2.8,LD=1.5,LH=.92;caixa(G,LW-.06,LH,LD-.06,arg,LX,LH/2,LZ);
   for(let f=0;f<4;f++){const h=LH/4,y=f*h+h/2,off=(f%2)*.18;
     for(const s of[-1,1]){for(let x=-LW/2+off;x<LW/2-.05;){const w=Math.min(LW/2-x,r_(.30,.48));caixa(G,w-.03,h-.025,.22,f%2?stone:stoneD,LX+x+w/2,y,LZ+s*(LD/2-.1),r_(-.02,.02),0,r_(-.02,.02));x+=w;}
       for(let z=-LD/2+.22+off*.5;z<LD/2-.24;){const w=Math.min(LD/2-.22-z,r_(.28,.42));caixa(G,.22,h-.025,w-.03,f%2?stoneD:stone,LX+s*(LW/2-.1),y,LZ+z+w/2,0,0,r_(-.02,.02));z+=w;}}}
   for(const s of[-1,1]){caixa(G,LW+.14,.1,.34,stoneD,LX,LH+.05,LZ+s*(LD/2-.06));caixa(G,.34,.1,LD-.5,stoneD,LX+s*(LW/2-.06),LH+.05,LZ);}
   /* brasa: torrões quentes no meio, apagados na borda */
   for(let i=0;i<46;i++){const a=R()*2*PI,rr=Math.sqrt(R()),x=LX+Math.cos(a)*rr*.62,z=LZ+Math.sin(a)*rr*.34,q=rr<.62;
     peca(G,new THREE.DodecahedronGeometry(r_(.05,.11),0),q?brasa:brasaF,x,LH+.02+r_(0,.06),z,R()*3,R()*3,R()*3,false);}
   /* coifa e chaminé em fiadas, até passar o telhado */
   const CX=LX-.4,CZ=LZ-.45;peca(G,new THREE.CylinderGeometry(.62,1.25,.95,4,1,true),stoneD,CX,LH+1.25,CZ+.1,0,PI/4,0).material.side=THREE.DoubleSide;
   const NC=Math.ceil((HP+2.55-LH-1.7)/.24);for(let f=0;f<NC;f++){const y=LH+1.72+f*.24,o=(f%2)*.12,c=.92;
     for(const s of[-1,1]){caixa(G,c,.22,.2,f%2?stone:stoneD,CX+o*s*.3,y,CZ+s*(c/2-.1),0,0,r_(-.015,.015));caixa(G,.2,.22,c-.4,f%2?stoneD:stone,CX+s*(c/2-.1),y,CZ,0,0,r_(-.015,.015));}}
   caixa(G,1.12,.1,1.12,stoneD,CX,LH+1.72+NC*.24-.07,CZ);
   if(typeof smokeSpots!=='undefined')for(const sp of smokeSpots)if(sp.forge){sp.x=25+CX;sp.z=-6+CZ;sp.y=groundH(25,-6)+LH+1.72+NC*.24+.1;}
   /* fole: duas tábuas em gota com o couro no meio, bico de ferro na lareira, alavanca */
   {const sh=new THREE.Shape();sh.moveTo(0,-.07);sh.lineTo(.95,-.30);sh.quadraticCurveTo(1.28,0,.95,.30);sh.lineTo(0,.07);sh.closePath();
    const fG=new THREE.Group();fG.position.set(LX-LW/2-.25,.78,LZ+.15);fG.rotation.y=PI;G.add(fG);
    const tab=new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false});const pele=new THREE.ExtrudeGeometry(sh,{depth:.26,bevelEnabled:false});
    for(const y of[-.16,.16])peca(fG,tab,wood,0,y,0,PI/2,0,0).position.y=y+(y>0?.05:0);
    const pl=peca(fG,pele,couro,.04,-.11,0,PI/2,0,0);pl.scale.set(.95,.95,1);pl.position.y=.13;
    pau(fG,V(-.02,0,0),V(-.5,0,0),.05,ferroV,6);
    pau(fG,V(1.1,.22,0),V(1.85,.95,0),.035,woodD,5);caixa(fG,.6,.18,.18,stoneD,.6,-.42,0);}
   /* bigorna com chifre sobre o cepo */
   {const sh=new THREE.Shape();sh.moveTo(-.28,0);sh.lineTo(.28,0);sh.lineTo(.20,.08);sh.lineTo(.11,.12);sh.lineTo(.11,.26);sh.lineTo(.30,.30);sh.lineTo(.34,.40);sh.lineTo(-.22,.40);
    sh.quadraticCurveTo(-.46,.40,-.64,.33);sh.quadraticCurveTo(-.40,.30,-.16,.27);sh.lineTo(-.11,.26);sh.lineTo(-.11,.12);sh.lineTo(-.20,.08);sh.closePath();
    const g=new THREE.ExtrudeGeometry(sh,{depth:.24,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:2,curveSegments:8});g.translate(0,0,-.12);
    const X=1.85,Z=.55;peca(G,new THREE.CylinderGeometry(.33,.38,.68,11),woodD,X,.34,Z);peca(G,new THREE.CylinderGeometry(.31,.31,.02,11),wood,X,.69,Z,0,0,0,false);
    const an=peca(G,g,ferro,X,.70,Z,0,.4,0);an.scale.setScalar(1.25);
    /* martelo e tenaz sobre a bigorna */pau(G,V(X+.05,1.21,Z-.1),V(X+.45,1.21,Z+.18),.018,woodD,5);caixa(G,.07,.07,.16,ferroV,X+.05,1.21,Z-.1,0,.6,0);
    pau(G,V(X-.3,1.2,Z+.05),V(X+.1,1.2,Z+.2),.01,ferroV,4);pau(G,V(X-.3,1.2,Z+.09),V(X+.1,1.2,Z+.25),.01,ferroV,4);}
   /* tina de têmpera: aduelas e arcos */
   {const X=2.4,Z=-1.3;peca(G,new THREE.CylinderGeometry(.42,.38,.62,16,1,true),wood,X,.31,Z).material=new THREE.MeshStandardMaterial({color:0x6a5236,map:wood.map,roughness:1,side:THREE.DoubleSide});
    for(const y of[.1,.48])peca(G,new THREE.TorusGeometry(y>.3?.418:.392,.014,4,18),ferroV,X,y,Z,PI/2,0,0,false);
    peca(G,new THREE.CircleGeometry(.39,16),agua,X,.52,Z,-PI/2,0,0,false);}
   /* rebolo no cavalete */
   {const X=-2.7,Z=1.6;peca(G,new THREE.CylinderGeometry(.36,.36,.11,18),stone,X,.62,Z,PI/2,0,0);
    for(const s of[-1,1]){pau(G,V(X-.35,0,Z+s*.14),V(X,.62,Z+s*.14),.035,woodD,5);pau(G,V(X+.35,0,Z+s*.14),V(X,.62,Z+s*.14),.035,woodD,5);}
    pau(G,V(X,.62,Z-.22),V(X,.62,Z+.3),.02,ferroV,5);pau(G,V(X,.62,Z+.3),V(X,.42,Z+.36),.015,ferroV,4);}
   /* parede de ferramentas e barras de ferro encostadas */
   {const X=W/2-.12,Z=.4;caixa(G,.06,1.2,1.9,woodD,X,1.55,Z);for(const z of[Z-1.0,Z+1.0])pau(G,V(X,0,z),V(X,2.15,z),.06,woodD,5);caixa(G,.08,.08,1.9,woodD,X-.04,2.0,Z);
    for(let i=0;i<6;i++){const z=Z-.8+i*.32,l=r_(.45,.7);pau(G,V(X-.08,2.0,z),V(X-.08,2.0-l,z+r_(-.04,.04)),.012,ferroV,4);
      if(i%2)caixa(G,.07,.08,.14,ferroV,X-.08,2.0-l,z);else pau(G,V(X-.08,2.0-l,z-.04),V(X-.08,2.0-l-.12,z+.04),.012,ferroV,4);}
    for(let i=0;i<7;i++)pau(G,V(X-.25-i*.06,0,-1.7+i*.05),V(X-.08,1.3+r_(-.1,.1),-1.75+i*.06),.018,ferroV,5);}
   /* banco com tenazes e um saco de carvão */
   caixa(G,1.4,.07,.5,woodD,-1.2,.78,1.85);for(const x of[-1.75,-.65])for(const z of[1.65,2.05])pau(G,V(x,0,z),V(x,.75,z),.035,woodD,5);
   peca(G,new THREE.SphereGeometry(.32,10,7),couro,.2,.25,2.0,0,0,0).scale.set(1,.75,1.1);
   assenta(G,25,-6,0);V8.fundir&&V8.fundir(G,true);V8.forja=G;
   obstacles.push({x:25+1.85,z:-6+.55,r:.55},{x:25+2.4,z:-6-1.3,r:.5},{x:25-2.7,z:-6+1.6,r:.45},{x:25-1.2,z:-6+1.85,r:.6});
   for(const[x,z]of[[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2]])obstacles.push({x:25+x,z:-6+z,r:.3});
   /* a brasa respira */
   const _tw=V8.tickWorld;let tb=0;V8.tickWorld=function(dt){_tw&&_tw(dt);tb+=dt;brasa.emissiveIntensity=1.35+.35*Math.sin(tb*2.1)+.18*Math.sin(tb*5.3+1);brasaF.emissiveIntensity=.8+.2*Math.sin(tb*1.4+2);};}
}
