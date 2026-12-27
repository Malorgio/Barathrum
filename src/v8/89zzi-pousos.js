/* ---------- V8.89zzi — POUSOS DE ESTRADA ----------
   As cinco estradas radiais já tinham abrigo. As cinco que ligam uma cidade à outra tinham de três a cinco quilômetros sem lugar de parar.
   Aqui: um pouso a cada quilômetro e pouco, com meia-parede, telhado baixo, cama de tábua, lenha empilhada e fogo aceso para quem vem depois.
   O lugar é achado no terreno, perto do ponto certo do caminho: chão manso, seco, fora do leito. */
if(V8.leito&&V8.junta&&V8.boulder){
  const I=V8.ilha,{ss,mix,rnd}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),W=V8.pousos=[];
  /* ped/telha = tom da pedra e da cobertura; teto: laje no alto, junco no brejo, tábua onde há mata */
  const VIA={
    'Ferrugal a Derradeira':{teto:'laje',ped:.62,nomes:['o Pouso da Escória','o Pouso do Meio Dia']},
    'Derradeira a Salmoura, pelo brejo':{teto:'junco',ped:.70,nomes:['o Pouso do Barro Alto','o Pouso da Vara','o Pouso das Garças']},
    'Aurelia a Ukhumar':{teto:'tabua',ped:1.08,nomes:['o Pouso dos Tropeiros','o Pouso da Cal']},
    'Salmoura a Ukhumar':{teto:'junco',ped:1.0,nomes:['o Pouso do Sal','o Pouso da Sombra Curta','o Pouso do Poço Seco']},
    'Aurelia a Hrafnvik':{teto:'laje',ped:.85,nomes:['o Pouso da Última Lenha']}};
  const madM=new THREE.MeshStandardMaterial({color:0xe8d6bc,roughness:.95,vertexColors:true,map:V8.TX&&V8.TX.barkD||null}),telM={laje:new THREE.MeshStandardMaterial({color:0xe6e0d6,roughness:.95,vertexColors:true,map:V8.TX&&V8.TX.rockD||null}),junco:new THREE.MeshStandardMaterial({color:0x9a8a66,roughness:1,vertexColors:true,side:THREE.DoubleSide}),tabua:madM};
  madM.userData.v8a=telM.laje.userData.v8a=telM.junco.userData.v8a=true;
  const M4=(p,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V(sx,sy,sz));
  const viga=(a,b,r0,r1,t,n=7)=>{const d=b.clone().sub(a),l=d.length();return[new THREE.CylinderGeometry(r1,r0,l,n,1),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),t];};
  const declive=(x,z)=>{const h=groundH(x,z);let m=0;for(let a=0;a<8;a++)m=Math.max(m,Math.abs(groundH(x+Math.cos(a*.785)*4.2,z+Math.sin(a*.785)*4.2)-h));return m;};
  const seco=(x,z)=>{const t=terrainAt('vila',x,z);return !(t.water||t.deep||t.vadeia)&&groundH(x,z)>I.MAR+2;};
  for(const nome in VIA){const E=V8.leito.eixos.find(e=>e.nome===nome),C=VIA[nome];if(!E)continue;
    C.nomes.forEach((nm,k)=>{const alvo=E.L*(k+1)/(C.nomes.length+1);let B=null;
      for(let ds=-240;ds<=240;ds+=12)for(const o of[9.5,-9.5,12.5,-12.5]){const i=Math.round((alvo+ds)/1.5);if(i<4||i>E.n-5)continue;const dx=E.P[i*2+4]-E.P[i*2-4],dz=E.P[i*2+5]-E.P[i*2-3],l=hyp(dx,dz)||1,x=E.P[i*2]-dz/l*o,z=E.P[i*2+1]+dx/l*o;
        if(!seco(x,z)||V8.leito.de(x,z)[0]<8||I.cidade&&I.cidade(x,z))continue;const n=declive(x,z)+Math.abs(ds)*.0012;if(!B||n<B.n)B={n,x,z,ex:E.P[i*2],ez:E.P[i*2+1],s:i*1.5};}
      if(!B||B.n>2.2){console.warn('pouso sem chão',nm);return;}
      W.push({id:'pouso'+E.k+'_'+k,nome:nm,via:nome,x:B.x,z:B.z,s:B.s,decl:+B.n.toFixed(2),yaw:Math.atan2(B.ex-B.x,B.ez-B.z),C});});}
  /* nem mato nem árvore dentro do pouso */
  {const em=(x,z,r)=>{for(const q of W){const a=q.x-x,b=q.z-z;if(a*a+b*b<r*r)return true;}return false;},s=V8.semCapim,l=I.livre;V8.semCapim=(x,z)=>em(x,z,5.4)||!!(s&&s(x,z));if(l)I.livre=(x,z)=>!em(x,z,8)&&l(x,z);}
  /* a frente (+z local) olha a estrada; o fogo fica no meio, a coberta atrás dele */
  W.forEach((q,n)=>{const ob=[],r=rnd(311+n*17),ped=[],mad=[],tel=[],T=q.C.teto,c=Math.cos(q.yaw),s=Math.sin(q.yaw),y0=groundH(q.x,q.z),P=(x,y,z)=>{const X=q.x+x*c+z*s,Z=q.z-x*s+z*c;return V(X,groundH(X,Z)+y,Z);},N=(x,y,z)=>{const p=P(x,0,z);p.y=yb+y;return p;};
    /* a coberta é nivelada pelo ponto mais alto dela; os esteios descem até o chão que houver */
    let yb=-1e9;for(const[x,z]of[[-2.6,-1.3],[2.6,-1.3],[-2.6,-3.9],[2.6,-3.9],[0,-2.6]])yb=Math.max(yb,P(x,0,z).y);
    const pd=(p,e,t)=>ped.push([V8.boulder,M4(p,r()*.5,r()*6.28,r()*.5,e*1.15,e*.8,e),(t||1)*q.C.ped*2.1*(.78+r()*.34)]);
    for(let f=0;f<5;f++)for(let x=-2.7;x<=2.7;x+=.40){const p=P(x+(f%2)*.2+(r()-.5)*.08,0,-3.95+(r()-.5)*.1);p.y+=.08+f*.23;pd(p,.21+r()*.06);}
    for(const l of[-1,1])for(let f=0;f<(l<0?4:3);f++)for(let z=-3.7;z<-1.7-f*.18;z+=.40){const p=P(l*2.8+(r()-.5)*.08,0,z+(f%2)*.2);p.y+=.08+f*.23;pd(p,.20+r()*.06);}
    for(const x of[-2.6,0,2.6]){const a=P(x,-.4,-1.35),b=P(x,-.4,-3.75);mad.push(viga(a,N(x+.04,2.42,-1.35),.095,.075,.62),viga(b,N(x-.03,1.55,-3.75),.095,.08,.55),viga(N(x,1.44,-4.15),N(x,2.62,-.75),.07,.055,.6));}
    for(const l of[-1,1])mad.push(viga(N(l*2.6,1.75,-1.35),N(l*1.9,2.40,-1.35),.05,.045,.55));
    mad.push(viga(N(-3.05,2.44,-1.35),N(3.05,2.41,-1.35),.08,.07,.6),viga(N(-3.05,1.60,-3.75),N(3.05,1.57,-3.75),.08,.07,.6));
    const inc=Math.atan2(1.18,3.4),YT=z=>1.44+(z+4.15)*.347+.10;
    if(T==='junco'){/* feixes sobrepostos, de ponta desigual */for(let f=0;f<7;f++)for(let x=-3.05;x<3.05;x+=.125){const z=-4.0+f*.50+(r()-.5)*.10,p=N(x+(r()-.5)*.08,YT(z)+.03+r()*.05,z);tel.push([new THREE.CylinderGeometry(.035,.085,.92+r()*.34,5,1),M4(p,Math.PI/2-inc+(r()-.5)*.08,q.yaw+(r()-.5)*.10,0),.62+r()*.5]);}}
    else{const lw=T==='laje'?.62:.30,ld=T==='laje'?.72:1.9,nf=T==='laje'?6:2;for(let f=0;f<nf;f++)for(let x=-3.05;x<3;){const w=lw*(.75+r()*.5),z=-4.0+(f+.5)*(3.45/nf);tel.push([new THREE.BoxGeometry(w*.97,T==='laje'?.055:.035,ld*(.96+r()*.12)),M4(N(x+w/2,YT(z)+.02+f*.012+r()*.015,z),-inc+(r()-.5)*.04-(T==='laje'?-.05:0),q.yaw+(r()-.5)*.05,(r()-.5)*.03),.55+r()*.45]);x+=w;}}
    /* duas camas de tábua, a manta dobrada, a lenha de quem passou antes e o banco junto do fogo */
    for(const x of[-1.75,1.6]){for(let k=0;k<4;k++)mad.push([new THREE.BoxGeometry(.21,.045,1.85),M4(P(x-.34+k*.225,.36,-2.85),0,q.yaw+(r()-.5)*.03,0),.55+r()*.3]);for(const z of[-3.5,-2.2])mad.push(viga(P(x-.45,.28,z),P(x+.45,.28,z),.05,.05,.45),viga(P(x-.38,-.1,z),P(x-.38,.30,z),.045,.045,.45),viga(P(x+.38,-.1,z),P(x+.38,.30,z),.045,.045,.45));}
    for(let f=0;f<4;f++)for(let k=0;k<6-f;k++){const x=-.42+k*.155+f*.077,l=.42+r()*.06;mad.push(viga(P(x,.08+f*.135,-3.55),P(x+(r()-.5)*.02,.08+f*.135,-3.55+l*1.3),.07,.065,.4+r()*.35,8));}
    mad.push(viga(P(-1.55,.24,.95),P(-1.35,.26,-.75),.17,.15,.5,10));ob.push({x:P(-1.45,0,.1).x,z:P(-1.45,0,.1).z,r:.5});
    const toras=[];for(let k=0;k<10;k++){const a=(k+r()*.4)/10*6.283,p=P(Math.cos(a)*.60,.05,Math.sin(a)*.60);pd(p,.17+r()*.06,.62);}
    for(let k=0;k<6;k++){const a=k*1.047+r()*.4;toras.push(viga(P(Math.cos(a)*.40,.06,Math.sin(a)*.40),P(-Math.cos(a)*.04,.30+r()*.08,-Math.sin(a)*.04),.065,.045,.14));}
    mad.push(...toras);
    const g=[V8.junta(ped,V8.rockM,'pouso'),V8.junta(mad,madM,'pouso'),V8.junta(tel,telM[T],'pouso')];for(const m of g)if(m){m.castShadow=m.receiveShadow=true;m.userData.keep=true;}q.malhas=g;
    /* corpo: três lados e os esteios da frente; a boca da coberta fica livre */
    for(let x=-2.7;x<=2.7;x+=.6){const p=P(x,0,-3.95);ob.push({x:p.x,z:p.z,r:.36});}for(const l of[-1,1])for(const z of[-3.4,-2.8,-2.2]){const p=P(l*2.8,0,z);ob.push({x:p.x,z:p.z,r:.34});}for(const x of[-2.6,0,2.6]){const p=P(x,0,-1.35);ob.push({x:p.x,z:p.z,r:.13});}
    for(const x of[-1.75,1.6])for(const z of[-3.3,-2.5]){const p=P(x,0,z);ob.push({x:p.x,z:p.z,r:.42});}ob.push({x:q.x,z:q.z,r:.6});
    if(V8.solidosOrla)V8.solidosOrla.set(q.id,{x0:q.x-8,x1:q.x+8,z0:q.z-8,z1:q.z+8,l:ob});else obstacles.push(...ob);
    const f={id:q.id,x:q.x,z:q.z,g:g[1],h:.8,piso:.42,max:9,li:null,base:0,u:9,k:1};V8.fogueiras.push(f);V8.chama({x:q.x,y:y0+.10,z:q.z,h:1.1,tipo:2,fumo:.9,brasa:true,fo:f,corpo:3});q.fogo=f;
    addInteract('vila',q.x,q.z,2.8,'Descansar — '+q.nome.replace(/^o /,'O '),()=>restAt(q.x,q.z,q.nome));
    PLACES.push({id:q.id,name:q.nome,x:q.x,z:q.z,r:16});V8.lugarTipo[q.id]='fogo';if(V8.lugaresBussola)V8.lugaresBussola.push({id:q.id,x:q.x,z:q.z});});
}
