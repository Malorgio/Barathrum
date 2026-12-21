/* ---------- V8.27 — SALMOURA POR DENTRO ----------
   As dezesseis casas abrem. Cada uma tem o seu ofício, ou a sua falta, e uma coisa para olhar.
   Parede de dentro, teto de tábua, porta com dobradiça que tranca no toque da noite,
   móveis de cada ofício e uma luz de vela só, que acompanha a casa onde você está. */
{
  const S=V8.salmoura,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),{peca,eixo,M4,madF,ferF}=V8.oficina,R=V8.rnd(5150),r_=(a,b)=>a+(b-a)*R(),{clamp}=V8;
  const panoM=new THREE.MeshStandardMaterial({color:0x5a4634,roughness:.95}),lencoM=new THREE.MeshStandardMaterial({color:0x6a6050,roughness:1}),papelM=new THREE.MeshStandardMaterial({color:0xcfc4a6,roughness:.9}),chM=new THREE.MeshBasicMaterial({color:0xffb050});chM.userData.v8a=true;const pedraM=new THREE.MeshStandardMaterial({color:0x58534c,roughness:.95});const redeM=new THREE.MeshStandardMaterial({color:0x47523f,roughness:1}),couroM=new THREE.MeshStandardMaterial({color:0x3a2a1c,roughness:.8}),poM=new THREE.MeshStandardMaterial({color:0x8a847a,roughness:1}),aguaM=new THREE.MeshStandardMaterial({color:0x22302e,roughness:.12,metalness:.2,transparent:true,opacity:.82});const brasaM=new THREE.MeshBasicMaterial({color:0xc2401a});brasaM.userData.v8a=true;const peixeM=new THREE.MeshStandardMaterial({color:0x6b4a26,roughness:.6,metalness:.1}),salM=new THREE.MeshStandardMaterial({color:0xd8d4c8,roughness:1}),sacoM=new THREE.MeshStandardMaterial({color:0x5e5240,roughness:1}),seboM=new THREE.MeshStandardMaterial({color:0xe6dcb8,roughness:.7});
  const CASAS=S.casas.map((c,i)=>[c,i]).filter(([c])=>c.aberta);
  const luz=new THREE.PointLight(0xff9a48,0,9,1.6);luz.castShadow=false;scene.add(luz);V8.luzCasa=luz;
  const INFO=[];
  for(const[c,i]of CASAS){
    const co=Math.cos(c.ry),si=Math.sin(c.ry),FL=c.FL??c.y,W1=c.w,D1=c.d,H=Math.min(3.6,c.h),dx=-W1/4,ix=V8.casas.length+i;let W=W1,D=D1,ES=null;
    /* casa antiga na planta nova: o que estava a menos de 1 m da parede continua à mesma distância dela; o miolo se espalha */
    const estica=(u,h0,h1)=>{const a=Math.abs(u),b=h0-1;return a<=b?u*(h1-1)/b:Math.sign(u)*(h1-(h0-a));};
    const mundo=(x0,z0)=>{const x=ES?estica(x0,ES[0],ES[1]):x0,z=ES?estica(z0,ES[2],ES[3]):z0;return[c.x+x*co+z*si,c.z-x*si+z*co];},local=(x,z)=>{const a=x-c.x,b=z-c.z;return[a*co-b*si,a*si+b*co];};
    const L=new Map(),em=m=>{let l=L.get(m);if(!l)L.set(m,l=[]);return l;};
    const Mw=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const[a,b]=mundo(x,z);return M4(a,FL+y,b,rx,c.ry+ry,rz,sx,sy,sz);};
    const caixa=(m,w,h,d,x,y,z,ry=0,t=1)=>em(m).push([new THREE.BoxGeometry(w,h,d),Mw(x,y,z,0,ry),t]);
    const P=(x,y,z)=>{const[a,b]=mundo(x,z);return V(a,FL+y,b);};
    const pau=(p,q,w,h,t=1,o={})=>em(madF).push([peca(p.distanceTo(q),w,h,{n:1,q:1,e:.01,...o}),eixo(p,q,o.lado||(Math.abs(q.y-p.y)>p.distanceTo(q)*.7?V(1,0,0):V(0,1,0))),t*r_(.62,.92)]);
    /* ---- casca de dentro: paredes com vão de porta, teto e vigas ---- */
    const e=.1,ti=.04,yW=H/2+.03;
    /* fundo escuro atrás e tábua em pé na frente (fase 5, como a vila): a junta é o fundo */
    caixa(madF,W-2*e,H,ti,0,yW,-D/2+e,0,.16);for(const s of[-1,1])caixa(madF,ti,H,D-2*e,s*(W/2-e),yW,0,0,.16);
    {const a=-W/2+e,b=dx-.56,c2=dx+.56,d=W/2-e;caixa(madF,b-a,H,ti,(a+b)/2,yW,D/2-e,0,.16);caixa(madF,d-c2,H,ti,(c2+d)/2,yW,D/2-e,0,.16);caixa(madF,1.12,H-2.12,ti,dx,2.12+(H-2.12)/2,D/2-e,0,.16);
     const w=W/2-e,d_=D/2-e,LX=V(co,0,-si),LZ=V(si,0,co),fi=.045,tab=(u0,u1,ao,fixo,lado,y0=0,y1=H)=>{for(let u=u0;u<u1-.08;){const l=Math.min(u1-u,r_(.18,.28)),m=u+l/2,
         p=ao==='x'?[m,fixo]:[fixo,m];pau(P(p[0],y0+.01,p[1]),P(p[0],y1-.02,p[1]),l-.012,.03,r_(.66,1.0)/.77,{lado});u+=l;}};
     tab(-w,w,'x',-d_+fi,LX);tab(-w,b,'x',d_-fi,LX);tab(c2,w,'x',d_-fi,LX);tab(b,c2,'x',d_-fi,LX,2.12,H);
     for(const s of[-1,1])tab(-d_,d_,'z',s*(w-fi),LZ);
     for(const y of[.12,H*.62]){pau(P(-w+.05,y,-d_+fi+.03),P(w-.05,y,-d_+fi+.03),.06,y<.2?.14:.09,.8,{lado:V(0,1,0)});
       for(const s of[-1,1])pau(P(s*(w-fi-.03),y,-d_+.05),P(s*(w-fi-.03),y,d_-.05),.06,y<.2?.14:.09,.8,{lado:V(0,1,0)});}}
    for(let x=-W/2+.06;x<W/2;x+=.27)pau(P(x,H-.03,-D/2+e),P(x,H-.03,D/2-e),.26,.04,.6,{lado:V(co,0,-si)});
    for(let z=-D/2+.6;z<D/2;z+=1.3)pau(P(-W/2+e,H-.12,z),P(W/2-e,H-.12,z),.16,.16,.7);
    for(let z=-D/2+e+.12;z<D/2-e;z+=.25)pau(P(-W/2+e,.075,z),P(W/2-e,.075+r_(-.006,.006),z),.24,.04,r_(.5,.85),{lado:V(si,0,co),e:.004});
    /* janelas: por dentro, só as duas folhas fechadas */
    const J=[];J.push([0,W/4]);if(ix%3)J.push([2,-D*.12]);if(ix%2)J.push([3,D*.14]);if(ix%4===1)J.push([1,W*.2]);
    let jan=null;for(const[f,j]of J){const yj=H*.56,[x,z,r]=f===0?[j,D/2-e-.03,0]:f===1?[-j,-D/2+e+.03,Math.PI]:f===2?[W/2-e-.03,-j,Math.PI/2]:[-W/2+e+.03,j,-Math.PI/2];caixa(madF,.78,.9,.04,x,yj,z,r,.7);caixa(ferF,.05,.6,.03,x,yj,z,r,.4);if(!jan)jan=P(x*.78,yj+.3,z*.78);}
    /* ---- móveis ---- */
    const vela=(x,y,z)=>{em(papelM).push([new THREE.CylinderGeometry(.03,.034,.16,8),Mw(x,y+.08,z),1]);em(chM).push([new THREE.ConeGeometry(.016,.06,6),Mw(x,y+.19,z),1]);return P(x,y+.25,z);};
    const mesa=(x,z,w,d,h=.78,r=0)=>{caixa(madF,w,.05,d,x,h,z,r,.85);for(const a of[-1,1])for(const b of[-1,1]){const k=Math.cos(r),s=Math.sin(r),u=a*(w/2-.08),v=b*(d/2-.08);caixa(madF,.07,h,.07,x+u*k+v*s,h/2,z-u*s+v*k,r,.7);}};
    const obj=(id,x,y,z,r=0,s=1)=>{const g=V8.objeto(id,true),[a,b]=mundo(x,z);g.position.set(a,FL+y,b);g.rotation.y=c.ry+r;g.scale.setScalar(s);g.traverse(m=>{if(m.isMesh){m.castShadow=false;}});return g;};
    const soltos=[],col=[];let lp=null,banco=null;const it=[];
    const cama=(x,z)=>{caixa(madF,1.0,.3,1.9,x,.17,z,0,.7);caixa(lencoM,.9,.12,1.75,x,.38,z,0,1);caixa(panoM,.92,.06,.8,x,.45,z+.4,0,1);};
    const T=c.tipo;
    /* as seis casas antigas foram mobiliadas na planta menor: os móveis guardam o tamanho e se espalham na proporção da casa nova */
    const VELHA=/^(barcos|credora|fumo|sal|torto|velas)$/.test(T);if(VELHA){W=W1/S.EW;D=D1/S.EW;ES=[W/2,W1/2,D/2,D1/2];}
    if(T==='barcos'){
      mesa(.9,-.5,2.3,.95);for(const s of[-1,1])caixa(madF,2.0,.05,.32,.9,.45,-.5+s*.72,0,.8),caixa(madF,.06,.45,.3,.9,.22,-.5+s*.72,0,.7);
      for(let k=0;k<14;k++){const x=.0+(k%7)*.27,z=-.75+(k/7|0)*.42;caixa(madF,.17,.05,.06,x,.83,z,R()*.3,1.1);}
      soltos.push(obj('pote',1.85,.80,-.3,0,.6));for(let k=0;k<9;k++)caixa(papelM,.012,.22,.012,1.85+r_(-.03,.03),.92,-.3+r_(-.03,.03),0,.8);
      lp=vela(.2,.80,-.15);
      caixa(madF,2.6,.04,.32,0,1.6,-D/2+e+.18,0,.8);caixa(madF,2.6,.04,.32,0,1.15,-D/2+e+.18,0,.8);for(let k=0;k<7;k++)caixa(k%2?panoM:madF,.06,.3,.24,-1.1+k*.3,1.31,-D/2+e+.18,0,1);soltos.push(obj('jarra',.9,1.62,-D/2+e+.18,0,.8),obj('tigela',-.6,1.62,-D/2+e+.18));
      for(let k=0;k<3;k++)pau(P(W/2-e-.12-k*.08,.02,1.3+k*.35),P(W/2-e-.06,2.3,1.0+k*.35),.06,.06,.8);
      caixa(madF,1.0,.32,1.9,-W/2+e+.6,.18,-D/2+e+1.05,0,.7);caixa(lencoM,.92,.12,1.75,-W/2+e+.6,.39,-D/2+e+1.1,0,1);caixa(panoM,.95,.06,.9,-W/2+e+.6,.46,-D/2+e+1.45,0,1);
      soltos.push(obj('caixote',W/2-e-.45,0,D/2-e-.5,.3),obj('barril',W/2-e-.45,0,-D/2+e+.5),obj('cesto',-W/2+e+.5,0,.9));
      it.push([1.85,-.3,1.2,'O pote de palitos',()=>showDialogue('O pote de palitos','Nove palitos de junco num pote de barro. Todos do mesmo tamanho, e cortados há pouco: a ponta ainda está verde.')],
              [.6,-.5,1.3,'Os catorze barcos',()=>showDialogue('Catorze barcos de pau','Catorze cascos entalhados, enfileirados na mesa. Nove têm um risco de faca na proa. Um deles está virado de quilha para cima, e ninguém o desvirou.')]);
      banco=null;
      col.push([.9,-.5,1.2,.72],[-W/2+e+.6,-D/2+e+1.05,.55,1.0]);
    }else if(T==='credora'){
      mesa(1.0,-1.25,1.45,.72);lp=vela(1.55,.80,-1.45);
      caixa(papelM,.44,.02,.32,.85,.815,-1.2,.12,1);caixa(panoM,.46,.015,.34,.85,.805,-1.2,.12,.6);
      {const x=.35,z=-1.4;caixa(madF,.04,.38,.04,x,.99,z);caixa(madF,.42,.025,.025,x,1.18,z);for(const s of[-1,1])em(ferF).push([new THREE.CylinderGeometry(.07,.05,.02,10),Mw(x+s*.19,1.02,z),.6]);}
      soltos.push(obj('banco',1.0,0,-1.85,0,1));
      caixa(madF,.8,.55,.5,W/2-e-.6,.28,-D/2+e+.4,0,.45);for(const y of[.12,.44])caixa(ferF,.82,.04,.52,W/2-e-.6,y,-D/2+e+.4,0,.35);
      for(const y of[.5,1.0,1.5])caixa(madF,1.3,.04,.3,-.05,y,-D/2+e+.17,0,.8);for(let k=0;k<12;k++){const y=[.5,1.0,1.5][k%3];k%2?em(papelM).push([new THREE.CylinderGeometry(.03,.03,.26,8).rotateZ(Math.PI/2),Mw(-.5+(k/3|0)*.3,y+.05,-D/2+e+.17),.9]):caixa(panoM,.2,.2,.2,-.5+(k/3|0)*.3,y+.12,-D/2+e+.17,0,1);}
      cama(-W/2+e+.6,-1.35);
      pau(P(-W/2+e+1.25,2.05,-2.35),P(-W/2+e+1.25,2.05,-.3),.04,.04,.7);for(let k=0;k<6;k++)caixa(panoM,.02,1.9,.36,-W/2+e+1.25+(k%2?.06:-.06),1.08,-2.2+k*.33,(k%2?.35:-.35),.9);
      soltos.push(obj('cesto',W/2-e-.4,0,D/2-e-.4),obj('balde',-.3,0,D/2-e-.35),obj('vassoura',W/2-e-.12,0,.6,0,1));
      it.push([.85,-1.2,1.2,'O caderno de capa molhada',()=>showDialogue('O caderno','Contas em letra miúda, nome por nome: barco, rede, telhado, remédio. No meio, uma folha em outra letra, com um nome por ano. A tinta da última linha brilha como se acabasse de ser escrita.')]);
      banco=[1.0,-1.85,0];col.push([1.0,-1.25,.78,.42],[W/2-e-.6,-D/2+e+.4,.45,.3]);
    }else if(T==='fumo'){
      /* fumeiro: lareira de pedra baixa, varal de peixe por cima, brasa que não apaga */
      const fx=1.2,fz=-D/2+e+.55;caixa(pedraM,2.2,.38,.85,fx,.19,fz,0,.8);em(brasaM).push([new THREE.BoxGeometry(1.7,.04,.5),Mw(fx,.4,fz),1]);
      for(const s of[-1,1])pau(P(fx+s*1.0,.38,fz),P(fx+s*1.0,2.3,fz),.07,.07,.8);for(const y of[1.55,2.0])pau(P(fx-1.05,y,fz),P(fx+1.05,y,fz),.05,.05,.8);
      for(let k=0;k<16;k++){const y=k<8?1.55:2.0,x=fx-.85+(k%8)*.24;caixa(peixeM,.07,.34,.025,x,y-.2,fz,r_(-.2,.2),1);}
      lp=P(fx,.75,fz);
      mesa(1.5,.95,1.1,.6);banco=[1.5,.35,0];soltos.push(obj('banco',1.5,0,.35,0,.95),obj('tigela',1.3,.8,.95),obj('jarra',1.85,.8,1.05,0,.8));
      cama(-W/2+e+.6,-1.2);
      soltos.push(obj('barril',-.35,0,-D/2+e+.4),obj('barril',.15,0,-D/2+e+.35,.4,.9),obj('cesto',W/2-e-.35,0,D/2-e-.4),obj('caixote',-.55,0,.2,.2,.9));
      for(let k=0;k<6;k++)em(madF).push([new THREE.CylinderGeometry(.055,.06,.62,7).rotateZ(Math.PI/2),Mw(-.55+(k%3-1)*.12+(k>2?.06:0),.66+(k>2?.1:0),.2),.6]);
      it.push([fx,fz+.5,1.3,'O fumeiro',()=>showDialogue('O fumeiro','Brasa baixa debaixo de cinza velha. A pedra da lareira está gasta numa concha, de três gerações de mão que atiçam. Não há uma ponta de lenha nova. A brasa está acesa assim mesmo.')]);
      col.push([fx,fz,1.15,.45],[1.5,.95,.58,.33],[-W/2+e+.6,-1.2,.55,1.0],[-.1,-D/2+e+.4,.55,.3],[-.55,.2,.35,.3]);
    }else if(T==='sal'){
      /* salina: tacho raso, sacos, gamela de raspar, potes em prateleira */
      const tx=1.1,tz=-D/2+e+.65;caixa(pedraM,1.6,.5,.9,tx,.25,tz,0,.75);em(salM).push([new THREE.BoxGeometry(1.4,.04,.72),Mw(tx,.5,tz),1]);
      for(let k=0;k<7;k++)caixa(sacoM,.42,.32,.36,W/2-e-.32-(k%2)*.05,.17+(k/2|0)*.3,.3-(k%2)*.4+(k/2|0)*.02,R()*.5,1);
      mesa(-.2,-1.55,1.2,.55);caixa(madF,.7,.06,.3,-.3,.84,-1.5,.3,1);em(salM).push([new THREE.CylinderGeometry(.2,.25,.06,12),Mw(-.4,.85,-1.5),1]);
      soltos.push(obj('banco',-.2,0,-.95,Math.PI,1),obj('pote',-.6,.8,-1.65,0,.7));banco=null;
      for(const y of[1.1,1.55])caixa(madF,1.4,.04,.26,-W/2+e+.85,y,-D/2+e+.16,0,.8);for(let k=0;k<6;k++)soltos.push(obj('pote',-W/2+e+.35+(k%3)*.45,k<3?1.12:1.57,-D/2+e+.16,0,.55));
      cama(-W/2+e+.6,-1.15);soltos.push(obj('vassoura',W/2-e-.15,0,D/2-e-.12,0,1),obj('balde',.4,0,D/2-e-.35));
      lp=vela(.15,.80,-1.7);
      it.push([-.3,-1.5,1.2,'A raspadeira',()=>showDialogue('A raspadeira','Uma lâmina de ferro sem fio, gasta de lado. O sal que ela tirou está numa gamela à parte, mais cinzento que o outro, e tem cheiro de vela.')]);
      col.push([tx,tz,.82,.47],[W/2-e-.35,.05,.35,.5],[-.2,-1.55,.62,.3],[-W/2+e+.6,-1.15,.55,1.0]);
    }else if(T==='torto'){
      /* casa no prumo: bancada, ferramentas na parede, um prumo pendurado que não balança */
      mesa(.9,-D/2+e+.5,2.4,.75,.85);for(let k=0;k<4;k++)caixa(madF,.9,.04,.12+k*.02,.4+k*.3,.9+k*.045,-D/2+e+.45,R()*.3,1);
      for(let k=0;k<7;k++)pau(P(-.1+k*.32,1.2,-D/2+e+.05),P(-.1+k*.32,1.5+R()*.3,-D/2+e+.05),.04,.04,.9);caixa(madF,2.4,.06,.04,.9,1.45,-D/2+e+.04,0,.7);
      pau(P(W/2-e-.4,H-.05,.3),P(W/2-e-.4,.9,.3),.006,.006,.3);em(ferF).push([new THREE.ConeGeometry(.05,.14,10).rotateX(Math.PI),Mw(W/2-e-.4,.84,.3),.5]);
      for(let k=0;k<5;k++)pau(P(W/2-e-.12,.02,-.6+k*.22),P(W/2-e-.06,2.2,-.7+k*.22),.08,.08,.75);
      cama(-W/2+e+.6,-1.15);soltos.push(obj('banco',.6,0,-D/2+e+1.15,0,.95),obj('caixote',W/2-e-.4,0,D/2-e-.45),obj('balde',-.2,0,.3));
      lp=vela(1.9,.88,-D/2+e+.5);banco=null;
      it.push([W/2-e-.4,.3,1.1,'O prumo',()=>showDialogue('O prumo','Um peso de ferro num fio, pendurado da viga. Ele cai reto como deve. A parede atrás dele está inclinada: daqui de dentro, é a casa que está certa e a janela é que pende.')]);
      col.push([.9,-D/2+e+.5,1.22,.4],[-W/2+e+.6,-1.15,.55,1.0],[W/2-e-.15,-.25,.15,.6]);
    }else if(T==='velas'){
      /* casa das velas: tina de sebo, varal de velas secando, a do ano sem nome */
      const vx=.8,vz=-D/2+e+.6;soltos.push(obj('panela',vx-.7,.38,vz,0,1.3));caixa(pedraM,.7,.36,.6,vx-.7,.18,vz,0,.8);
      for(const y of[1.7,2.05])pau(P(vx-.2,y,vz),P(vx+1.4,y,vz),.04,.04,.8);for(let k=0;k<18;k++){const y=k<9?1.7:2.05,x=vx-.1+(k%9)*.18;em(seboM).push([new THREE.CylinderGeometry(.012,.015,.24,5),Mw(x,y-.14,vz),1]);}
      for(const s of[-1,1])pau(P(vx+(s<0?-.25:1.45),.02,vz),P(vx+(s<0?-.25:1.45),2.15,vz),.05,.05,.8);
      mesa(-.4,.1,1.0,.6);lp=vela(-.6,.80,.2);for(let k=0;k<8;k++)em(seboM).push([new THREE.CylinderGeometry(.016,.018,.2,6),Mw(-.75+k*.07,.9,-.05),1]);em(seboM).push([new THREE.CylinderGeometry(.032,.034,.24,8),Mw(-.05,.92,.25),1.1]);
      banco=[-.4,-.5,0];soltos.push(obj('banco',-.4,0,-.5,0,.95),obj('cesto',W/2-e-.35,0,D/2-e-.4),obj('castical',-.8,.8,.3,0,.8));
      cama(-W/2+e+.6,-1.15);
      it.push([-.05,.25,1.1,'A vela sem nome',()=>showDialogue('A vela sem nome','Uma vela mais grossa que as outras, separada na ponta da mesa. Todas as do varal levam um nome riscado no sebo. Esta não. O pavio já foi aceso uma vez e apagado com os dedos.')]);
      col.push([vx-.7,vz,.4,.35],[-.4,.1,.52,.32],[-W/2+e+.6,-1.15,.55,1.0]);
    }else if(T==='rede'){
      /* Rosalva e Zeferino: rede descendo da viga até o cesto, cama de dois, banco de remendar */
      for(const x of[-.2,.5,1.2])pau(P(x,H-.25,-D/2+e+.12),P(x,H-.25,.4),.04,.04,.7);
      {const z0=-D/2+e+.22,hR=H-.35,y0=.55;for(let k=0;k<11;k++)caixa(redeM,.012,hR-y0,.012,-.3+k*.16,(hR+y0)/2,z0+Math.sin(k*.9)*.05,0,1);for(let k=0;k<9;k++)caixa(redeM,1.62,.012,.012,.5,y0+.1+k*(hR-y0-.15)/8,z0+.02,0,1);for(let k=0;k<3;k++)caixa(ferF,.05,.05,.05,-.25+k*.75,y0,z0+.03,0,.4);}
      soltos.push(obj('cesto',1.4,0,-D/2+e+.45,0,1.2),obj('cesto',1.85,0,-D/2+e+.4,.4,.9));
      caixa(madF,1.5,.3,1.95,-W/2+e+.85,.17,-D/2+e+1.05,0,.7);caixa(lencoM,1.4,.12,1.8,-W/2+e+.85,.38,-D/2+e+1.1,0,1);caixa(panoM,.66,.06,.8,-W/2+e+.55,.45,-D/2+e+1.5,0,1);
      soltos.push(obj('balde',-W/2+e+1.4,0,.45),obj('banco',.9,0,.55,0,.95));mesa(1.7,.45,.7,.55,.7);lp=vela(1.8,.72,.35);banco=[.9,.55,0];
      it.push([.3,-D/2+e+.4,1.3,'A rede sem fim',()=>showDialogue('A rede sem fim','Uma rede presa na viga, que desce até o chão e continua dobrada no cesto. No meio, o nó muda de mão: até ali, o nó que a Perpétua ensina; dali em diante, um nó que ninguém em Salmoura sabe dar.')],
              [-W/2+e+1.3,-D/2+e+1.05,1.2,'O lado dele da cama',()=>showDialogue('O lado dele da cama','Um lado do colchão fundo e amassado. O outro, liso, com um par de botas molhadas embaixo. A água das botas não seca, e o lado de Zeferino nunca foi desfeito.')]);
      col.push([-W/2+e+.85,-D/2+e+1.05,.78,1.0],[1.6,-D/2+e+.42,.45,.3],[1.7,.45,.38,.3]);
    }else if(T==='caldo'){
      /* Domitila: fogão de pedra com a panela grande, mesa comprida, dez tigelas e uma pequena */
      const fx=-W/2+e+.75,fz=-D/2+e+.6;caixa(pedraM,1.2,.55,.95,fx,.28,fz,0,.8);em(brasaM).push([new THREE.BoxGeometry(.7,.03,.4),Mw(fx,.57,fz),1]);soltos.push(obj('panela',fx,.56,fz,0,1.8));
      mesa(.9,-.35,2.6,.8);for(const s of[-1,1])caixa(madF,2.4,.05,.3,.9,.45,-.35+s*.62,0,.8),caixa(madF,.06,.45,.28,.9,.22,-.35+s*.62,0,.7);
      for(let k=0;k<10;k++)soltos.push(obj('tigela',-.2+(k%5)*.55,.8,-.35+(k<5?-.22:.22),0,.9));
      soltos.push(obj('tigela',2.05,.8,-.65,0,.62));caixa(papelM,.012,.012,.14,2.05,.84,-.65,.4,.6);
      soltos.push(obj('jarra',fx+.75,0,fz,0,1.1),obj('cesto',W/2-e-.4,0,D/2-e-.4),obj('barril',W/2-e-.4,0,-D/2+e+.45));
      cama(W/2-e-.6,.75);lp=vela(.9,.80,-.35);banco=[.9,.3,Math.PI];
      it.push([2.05,-.65,1.1,'A tigela pequena',()=>showDialogue('A tigela pequena','Dez tigelas viradas na mesa comprida. Uma décima primeira no canto, de borda baixa, lavada e seca, com uma colher do tamanho de um dedo. Em Salmoura ninguém tem colher daquele tamanho.')],
              [fx,fz+.7,1.2,'Servir-se do caldo',()=>{const m=c.caldoDia===gameDay;if(m)return showDialogue('A panela','A concha está virada para baixo. Hoje você já comeu daqui.');c.caldoDia=gameDay;player.hunger=Math.min(100,player.hunger+38);player.cold=Math.max(0,player.cold-25);player.thirst=Math.min(100,player.thirst+15);showDialogue('A panela','Caldo de peixe com sal grosso, que não ferve nem esfria. A concha fica sempre do lado de quem chega.');}]);
      col.push([fx,fz,.62,.5],[.9,-.35,1.32,.75],[W/2-e-.6,.75,.55,1.0],[W/2-e-.4,-D/2+e+.45,.3,.3]);
    }else if(T==='mastro'){
      /* Perpétua: tábuas aplainadas esperando o nome, caixa de pregos contados */
      for(let k=0;k<9;k++)caixa(madF,1.2,.035,.22,1.0+r_(-.03,.03),.05+k*.04,-D/2+e+.35,r_(-.04,.04),.95);
      for(let k=0;k<6;k++)caixa(madF,.22,1.2,.035,W/2-e-.1-k*.05,.62,-.2+k*.24,.25,.9);
      mesa(-.1,-D/2+e+.45,1.0,.55);caixa(madF,.3,.12,.2,-.25,.86,-D/2+e+.45,0,.7);for(let k=0;k<4;k++)em(ferF).push([new THREE.ConeGeometry(.03,.04,6),Mw(.05+k*.08,.82,-D/2+e+.5),.5]);
      cama(-W/2+e+.6,-D/2+e+1.05);soltos.push(obj('banco',-.1,0,-D/2+e+1.0,0,.95),obj('balde',W/2-e-.4,0,D/2-e-.35));lp=vela(.2,.80,-D/2+e+.4);banco=[-.1,-D/2+e+1.0,0];
      it.push([1.0,-D/2+e+.4,1.2,'As tábuas por pregar',()=>showDialogue('As tábuas por pregar','Tábuas aplainadas, cada uma com um nome a giz, esperando o mastro. A de cima é a dela: Perpétua, riscado a faca, e o lugar da data em branco.')],
              [.05,-D/2+e+.5,1.0,'A caixa de pregos',()=>showDialogue('A caixa de pregos','Pregos de cobre em montes de nove. Um monte tem oito. Ela não deixa ninguém completar.')]);
      col.push([1.0,-D/2+e+.35,.62,.15],[W/2-e-.2,.4,.2,.75],[-.1,-D/2+e+.45,.52,.3],[-W/2+e+.6,-D/2+e+1.05,.55,1.0]);
    }else if(T==='estaleiro'){
      /* o décimo quinto casco: quilha e cavernas sobre cavaletes, sem uma tábua */
      const kz=-.3,L_=3.6;for(const s of[-1,1]){caixa(madF,.08,.55,.7,s*1.3+.4,.28,kz,0,.8);}
      pau(P(.4-L_/2,.62,kz),P(.4+L_/2,.7,kz),.12,.14,.9);pau(P(.4+L_/2,.7,kz),P(.4+L_/2+.25,1.5,kz),.1,.1,.9);
      for(let k=0;k<7;k++){const x=.4-L_/2+.35+k*.48,w=.55+Math.sin(k/6*Math.PI)*.35;for(const s of[-1,1])pau(P(x,.66,kz),P(x,1.35,kz+s*w),.05,.06,.85);}
      for(let k=0;k<30;k++)caixa(madF,.06,.008,.04,r_(-1.4,2.2),.085,r_(-1.4,1.0),R()*3,.4);
      mesa(-W/2+e+.6,.9,.6,1.6,.85,0);for(let k=0;k<5;k++)pau(P(-W/2+e+.1,1.25,-1.2+k*.25),P(-W/2+e+.1,1.6,-1.25+k*.25),.04,.04,.9);
      soltos.push(obj('caixote',W/2-e-.45,0,D/2-e-.5,.2),obj('barril',W/2-e-.4,0,-D/2+e+.45),obj('balde',-1.2,0,D/2-e-.4));lp=vela(-W/2+e+.6,.87,1.3);banco=null;
      it.push([.4,kz,1.7,'O décimo quinto casco',()=>showDialogue('O décimo quinto casco','Quilha e cavernas de um barco sem uma única tábua. Salmoura tem catorze barcos. O Celestino diz que este é para quando um voltar sem dono. As cavernas já estão secas há anos.')]);
      col.push([.4,kz,1.95,.75],[-W/2+e+.6,.9,.32,.82]);
    }else if(T==='alagada'){
      /* metade do piso afundou: a água do lago entra rasa, a cama sobe em tijolos */
      em(aguaM).push([new THREE.PlaneGeometry(W-2*e,D/2).rotateX(-Math.PI/2),Mw(0,.1,-D/4),1]);
      for(let k=0;k<8;k++)caixa(madF,.24,.04,r_(.5,1.2),-W/2+e+.2+k*.5,.04,-D/2+e+.4,r_(-.2,.2),.4);
      for(const a of[-1,1])for(const b of[-1,1])caixa(pedraM,.2,.42,.2,-W/2+e+.6+a*.4,.21,-D/2+e+1.05+b*.85,0,.7);caixa(madF,1.0,.2,1.9,-W/2+e+.6,.52,-D/2+e+1.05,0,.7);caixa(lencoM,.9,.1,1.75,-W/2+e+.6,.67,-D/2+e+1.1,0,1);
      soltos.push(obj('balde',.6,0,.6),obj('cesto',W/2-e-.4,0,D/2-e-.4,.3));lp=vela(W/2-e-.35,1.0,-D/2+e+.25);caixa(madF,.5,.04,.25,W/2-e-.35,.97,-D/2+e+.2,0,.8);banco=null;
      it.push([.3,-D/4,1.5,'O piso que cede',()=>showDialogue('O piso que cede','Metade do assoalho afundou e a água do lago entra rasa, sem pressa. A cama subiu em tijolos, e os tijolos em outros tijolos. Ninguém dorme aqui desde a última cheia. A cama está feita.')]);
      col.push([-W/2+e+.6,-D/2+e+1.05,.55,1.0]);
    }else if(T==='botas'){
      /* casa de quem espera: mesa de dois, as botas viradas para fora */
      mesa(.8,-D/2+e+.6,1.1,.65);soltos.push(obj('tigela',.55,.8,-D/2+e+.6),obj('tigela',1.05,.8,-D/2+e+.6),obj('banco',.8,0,-D/2+e+1.2,0,.95));
      for(const s of[-1,1]){caixa(couroM,.12,.38,.12,dx+.75+s*.08,.19,D/2-e-.25,0,1);caixa(couroM,.12,.08,.26,dx+.75+s*.08,.04,D/2-e-.32,0,1);}
      cama(-W/2+e+.6,-D/2+e+1.05);soltos.push(obj('cesto',W/2-e-.4,0,.5));lp=vela(.8,.80,-D/2+e+.45);banco=null;
      it.push([dx+.75,D/2-e-.3,1.0,'As botas na porta',()=>showDialogue('As botas na porta','Botas de pescador, de cano alto, encostadas por dentro da porta e viradas para fora. Estão sempre secas. O barro da sola é de um fundo escuro que não é o deste lago.')]);
      col.push([.8,-D/2+e+.6,.58,.36],[-W/2+e+.6,-D/2+e+1.05,.55,1.0]);
    }else if(T==='vazia'){
      /* a família que foi embora: mesa posta debaixo de pó */
      mesa(.6,-.3,1.6,.9);for(let k=0;k<4;k++)soltos.push(obj('tigela',.1+k*.34,.8,-.3+(k%2?.2:-.2),0,.9));caixa(poM,1.58,.006,.88,.6,.808,-.3,0,1);
      soltos.push(obj('banco',-.45,0,-.3,1.4,.95),obj('banco',.6,0,.6,Math.PI/2+.3,.95));
      for(let k=0;k<3;k++)caixa(redeM,.6,.12,.45,W/2-e-.4,.06+k*.12,-D/2+e+.4,R()*.2,1);
      cama(-W/2+e+.6,-D/2+e+1.05);caixa(poM,.92,.01,1.77,-W/2+e+.6,.455,-D/2+e+1.05,0,1);lp=null;banco=null;
      it.push([.6,-.3,1.3,'A mesa posta',()=>showDialogue('A mesa posta','Quatro tigelas, quatro colheres, pó grosso por cima. O que havia dentro virou pedra. O banco da cabeceira foi empurrado para trás, como quem se levanta para atender a porta.')]);
      col.push([.6,-.3,.82,.48],[-W/2+e+.6,-D/2+e+1.05,.55,1.0],[W/2-e-.4,-D/2+e+.4,.32,.25]);
    }else if(T==='passagem'){
      /* casa dos devolvidos: camas limpas, roupa seca em pregos com nome */
      cama(-W/2+e+.6,-D/2+e+1.05);cama(W/2-e-.6,-D/2+e+1.05);
      for(let k=0;k<5;k++){em(ferF).push([new THREE.CylinderGeometry(.01,.01,.08,5).rotateX(Math.PI/2),Mw(-.55+k*.32,1.6,-D/2+e+.05),.5]);if(k<4)caixa(k%2?panoM:lencoM,.26,.6,.03,-.55+k*.32,1.28,-D/2+e+.08,0,1);}
      soltos.push(obj('jarra',.0,0,D/2-e-.35,0,1));lp=vela(.0,.02,-.2);banco=null;
      it.push([.1,-D/2+e+.2,1.2,'As roupas nos pregos',()=>showDialogue('As roupas nos pregos','Roupa seca de tamanhos diferentes, cada peça num prego com um nome a carvão. O último prego está vazio. Embaixo dele alguém escreveu: “o próximo”.')]);
      col.push([-W/2+e+.6,-D/2+e+1.05,.55,1.0],[W/2-e-.6,-D/2+e+1.05,.55,1.0]);
    }else if(T==='criancas'){
      /* Lino e Marisa: duas camas curtas, barquinhos de casca no chão, riscos de altura no batente */
      for(const s of[0,1]){const x=-W/2+e+.45+s*.95;caixa(madF,.75,.25,1.4,x,.14,-D/2+e+.8,0,.7);caixa(lencoM,.68,.1,1.3,x,.31,-D/2+e+.82,0,1);}
      for(let k=0;k<15;k++)caixa(k===14?papelM:madF,.16,.05,.06,.2+(k%5)*.3,.1,-.1+(k/5|0)*.28,r_(-.3,.3),k===14?.8:1.1);
      for(let k=0;k<8;k++)caixa(papelM,.05,.008,.012,dx-.6,.9+k*.07,D/2-e-.03,0,.9);for(let k=0;k<4;k++)caixa(brasaM,.05,.008,.012,dx-.6,1.02,D/2-e-.035-k*.001,0,.2);
      soltos.push(obj('cesto',W/2-e-.4,0,-D/2+e+.45),obj('balde',W/2-e-.35,0,D/2-e-.35));lp=vela(W/2-e-.4,.02,-.4);banco=null;
      it.push([dx-.6,D/2-e-.25,1.0,'Os riscos no batente',()=>showDialogue('Os riscos no batente','Riscos de altura, dois nomes a faca: Lino e Marisa. Os de Lino sobem um palmo por inverno. Os de Marisa param no mesmo risco, apertados uns sobre os outros, há quatro invernos.')],
              [.8,.2,1.3,'Os barquinhos',()=>showDialogue('Os barquinhos','Catorze barquinhos de casca enfileirados no chão, como os do Belmiro. Mais um no fim, de tábua clara: madeira de banco da capela, com um nome riscado que ninguém conseguiu ler.')]);
      col.push([-W/2+e+.92,-D/2+e+.8,.9,.72]);
    }else if(T==='alga'){
      /* o baú com alga seca e tranca por dentro */
      caixa(madF,.95,.55,.55,.9,.28,-D/2+e+.4,0,.6);for(const y of[.1,.48])caixa(ferF,.97,.04,.57,.9,y,-D/2+e+.4,0,.35);for(let k=0;k<6;k++)caixa(redeM,.08,.3,.02,.5+k*.15,.4,-D/2+e+.12,r_(-.3,.3),1);
      cama(-W/2+e+.6,-D/2+e+1.05);mesa(W/2-e-.5,.5,.6,.6);soltos.push(obj('castical',W/2-e-.5,.8,.5,0,.8),obj('barril',W/2-e-.4,0,-D/2+e+.4));lp=vela(W/2-e-.5,.80,.3);banco=null;
      it.push([.9,-D/2+e+.4,1.2,'O baú',()=>showDialogue('O baú','Um baú de marinheiro com alga seca presa na tampa, como se tivesse vindo do fundo. A tranca está do lado de dentro.')]);
      col.push([.9,-D/2+e+.4,.5,.3],[-W/2+e+.6,-D/2+e+1.05,.55,1.0],[W/2-e-.5,.5,.32,.32]);
    }
    if(VELHA){const ex=u=>estica(u,ES[0],ES[1]),ez=v=>estica(v,ES[2],ES[3]);for(const q of it){q[0]=ex(q[0]);q[1]=ez(q[1]);}for(const q of col){q[0]=ex(q[0]);q[1]=ez(q[1]);}if(banco)banco=[ex(banco[0]),ez(banco[1]),banco[2]];W=W1;D=D1;ES=null;}
    /* ---- a porta: quatro tábuas numa dobradiça; fecha e tranca no sino da noite ---- */
    const porta=new THREE.Group(),[hx,hz]=mundo(dx-.5,D/2+.02);porta.position.set(hx,FL,hz);porta.rotation.y=c.ry;
    for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.245,2.0,.05),madF);m.position.set(.125+k*.25,1.02,0);porta.add(m);}for(const y of[.42,1.66]){const m=new THREE.Mesh(new THREE.BoxGeometry(.78,.055,.015),ferF);m.position.set(.45,y,.035);porta.add(m);}
    porta.traverse(m=>{m.userData.keep=true;m.castShadow=true;});scene.add(porta);
    const folha={x:0,z:0,ry:c.ry,w:.52,d:.07};S.barra.push(folha);const[fx,fz]=mundo(dx,D/2+.02);
    /* parede que para: a caixa inteira sai, entram quatro paredes com o vão da porta e um piso mais alto dentro */
    {const k=S.barra.findIndex(b=>Math.abs(b.x-c.x)<.01&&Math.abs(b.z-c.z)<.01);if(k>=0)S.barra.splice(k,1);const B=(u,v,w,d)=>{const[x,z]=mundo(u,v);S.barra.push({x,z,ry:c.ry,w,d});};
      B(0,-D/2,W/2+.12,.14);for(const s of[-1,1])B(s*W/2,0,.14,D/2+.12);const a=-W/2,b=dx-.62,c2=dx+.62,d=W/2;B((a+b)/2,D/2,(b-a)/2,.14);B((c2+d)/2,D/2,(d-c2)/2,.14);
      if(banco)B(banco[0],banco[1]-.1,.35,.25);for(const q of col)B(...q);
      S.tab.push({x:c.x,z:c.z,l:D-.3,w:W-.3,s:si,c:co,y0:FL+.1,y1:FL+.1,nome:'dentro'});}
    for(const[x,z,r,l,f]of it){const[a,b]=mundo(x,z);addInteract('vila',a,b,r,l,f);}
    {const[a,b]=mundo(dx,D/2-.7);addInteract('vila',a,b,1.1,'Destrancar e sair',()=>{const[x,z]=mundo(dx,D/2+1.3);player.pos.set(x,0,z);player.pos.sal=null;V8.som&&V8.som('tabua',x,z,{v:.4,rate:.7,ref:4,legenda:'a tranca corre'});},{cond:()=>!info.aberta});}
    const G=[];for(const[m,l]of L)G.push(V8.junta(l,m,'salmouraDentro',false));for(const o of G)scene.add(o);for(const s of soltos){scene.add(s);G.push(s);}G.push(porta);
    const dentro=(x,z,m=0)=>{const[u,v]=local(x,z);return Math.abs(u)<W/2-e+m&&Math.abs(v)<D/2-e+m;};
    const info={c,G,porta,folha,fx,fz,dentro,local,mundo,W,D,H,FL,e,dx,lp,jan,an:0,aberta:true,banco};INFO.push(info);c.dentroInfo=info;
  }
  S.casasDentro=INFO;
  /* quem mora: de dia na mesa; de noite, se você ficou lá dentro, também */
  const DONO={barcos:'belmiro',credora:'leocadia',fumo:'severo',velas:'ifigenia',caldo:'domitila',rede:'rosalva',mastro:'perpetua'};
  let vis=null;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);const p=player.pos,on=player.zone==='vila';let perto=null;
    for(const q of INFO){const d=on?hyp(p.x-q.c.x,p.z-q.c.z):1e9,v=d<14;if(q.vis!==v){q.vis=v;for(const o of q.G)o.visible=v;}if(!v)continue;
      q.aberta=!V8.trancada();const alvo=q.aberta?-1.45:0;q.an+=(alvo-q.an)*Math.min(1,dt*3);q.porta.rotation.y=q.c.ry+q.an;
      if(q.an>-.3){q.folha.x=q.fx;q.folha.z=q.fz;}else{q.folha.x=q.folha.z=1e6;}
      const ali=q.dentro(p.x,p.z,.3);if(d<9&&(!perto||ali))perto=q;
      const v_=V8.corpoDe[DONO[q.c.tipo]],porta_=S.portas&&S.portas[S.casas.indexOf(q.c)];
      if(v_&&!v_.dead){const em=ali&&v_.dentro&&porta_&&porta_.c.gente.includes(v_)&&q.banco;if(em&&!v_.emCasa){const[x,z]=q.mundo(q.banco[0],q.banco[1]+.05);v_.emCasa=[x,q.FL+.02,z,q.c.ry];v_.pos.x=x;v_.pos.z=z;}else if(!em&&v_.emCasa){v_.emCasa=null;if(porta_){v_.pos.x=porta_.x;v_.pos.z=porta_.z;}}}}
    const h=dayCycle.hour,dk=V8.ss(5.8,8,h)*V8.ss(19.6,17.4,h),dentro_=perto&&perto.dentro(p.x,p.z,.3),luzJ=V8.luzJanela;
    if(perto&&perto.lp){luz.position.copy(perto.lp);luz.intensity=(dentro_?V8.mix(4.2,1.4,dk):.6)*(.93+.07*Math.sin(performance.now()*.011)+.04*Math.sin(performance.now()*.027));}else luz.intensity=0;
    if(luzJ&&perto&&perto.jan&&dentro_){luzJ.position.copy(perto.jan);luzJ.intensity=6*dk;}else if(luzJ&&!(V8.vilaDentro||[]).some(q=>q.dentro&&q.dentro(p.x,p.z,.3)))luzJ.intensity=0;};
  /* câmera: dentro da casa, ela não sai pelas paredes nem pelo teto */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{const q=INFO.find(q=>q.vis&&q.dentro(player.pos.x,player.pos.z,.25));if(q){const[u,v]=q.local(x,z);return y>q.FL+q.H-.12||Math.abs(u)>q.W/2-q.e-.12||v<-q.D/2+q.e+.12||v>q.D/2-q.e-.12;}return!!(_cb&&_cb(x,y,z));};
}
