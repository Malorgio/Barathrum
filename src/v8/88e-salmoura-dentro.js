/* ---------- V8.27 — SALMOURA POR DENTRO ----------
   As duas casas do ramo leste abrem: a do dono dos barcos e a da credora.
   Parede de dentro, teto de tábua, porta com dobradiça que tranca no toque da noite,
   móveis de cada ofício e uma luz de vela só, que acompanha a casa onde você está.
   V8.31: as dezesseis casas abrem. A da Rosalva e do Zeferino, a da Perpétua, a da Domitila
   (que antes repetia o fumeiro), o estaleiro e oito casas fechadas, cada uma com uma coisa para ver. */
{
  const S=V8.salmoura,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),{peca,eixo,M4,madF,ferF}=V8.oficina,R=V8.rnd(5150),r_=(a,b)=>a+(b-a)*R(),{clamp}=V8;
  const panoM=new THREE.MeshStandardMaterial({color:0x5a4634,roughness:.95}),lencoM=new THREE.MeshStandardMaterial({color:0x6a6050,roughness:1}),papelM=new THREE.MeshStandardMaterial({color:0xcfc4a6,roughness:.9}),chM=new THREE.MeshBasicMaterial({color:0xffb050});chM.userData.v8a=true;const pedraM=new THREE.MeshStandardMaterial({color:0x58534c,roughness:.95});const brasaM=new THREE.MeshBasicMaterial({color:0xc2401a});brasaM.userData.v8a=true;const peixeM=new THREE.MeshStandardMaterial({color:0x6b4a26,roughness:.6,metalness:.1}),salM=new THREE.MeshStandardMaterial({color:0xd8d4c8,roughness:1}),sacoM=new THREE.MeshStandardMaterial({color:0x5e5240,roughness:1}),seboM=new THREE.MeshStandardMaterial({color:0xe6dcb8,roughness:.7});const redeM=new THREE.MeshStandardMaterial({color:0x4a3c2a,roughness:1}),corticaM=new THREE.MeshStandardMaterial({color:0x9a7a52,roughness:1}),lamaM=new THREE.MeshStandardMaterial({color:0x3a3226,roughness:1}),breuM=new THREE.MeshStandardMaterial({color:0x0e0c0a,roughness:.25});
  const CASAS=S.casas.map((c,i)=>[c,i]).filter(([c])=>c.aberta);
  const luz=new THREE.PointLight(0xff9a48,0,9,1.6);luz.castShadow=false;scene.add(luz);
  const INFO=[];
  for(const[c,i]of CASAS){
    const co=Math.cos(c.ry),si=Math.sin(c.ry),FL=c.FL??c.y,W=c.w,D=c.d,H=Math.min(3.1,c.h),dx=-W/4,ix=V8.casas.length+i;
    const mundo=(x,z)=>[c.x+x*co+z*si,c.z-x*si+z*co],local=(x,z)=>{const a=x-c.x,b=z-c.z;return[a*co-b*si,a*si+b*co];};
    const L=new Map(),em=m=>{let l=L.get(m);if(!l)L.set(m,l=[]);return l;};
    const Mw=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const[a,b]=mundo(x,z);return M4(a,FL+y,b,rx,c.ry+ry,rz,sx,sy,sz);};
    const caixa=(m,w,h,d,x,y,z,ry=0,t=1)=>em(m).push([new THREE.BoxGeometry(w,h,d),Mw(x,y,z,0,ry),t]);
    const P=(x,y,z)=>{const[a,b]=mundo(x,z);return V(a,FL+y,b);};
    const pau=(p,q,w,h,t=1,o={})=>em(madF).push([peca(p.distanceTo(q),w,h,{n:1,q:1,e:.01,...o}),eixo(p,q,o.lado||(Math.abs(q.y-p.y)>p.distanceTo(q)*.7?V(1,0,0):V(0,1,0))),t*r_(.62,.92)]);
    /* ---- casca de dentro: paredes com vão de porta, teto e vigas ---- */
    const e=.1,ti=.04,yW=H/2+.03;
    caixa(madF,W-2*e,H,ti,0,yW,-D/2+e,0,.55);for(const s of[-1,1])caixa(madF,ti,H,D-2*e,s*(W/2-e),yW,0,0,.55);
    {const a=-W/2+e,b=dx-.56,c2=dx+.56,d=W/2-e;caixa(madF,b-a,H,ti,(a+b)/2,yW,D/2-e,0,.55);caixa(madF,d-c2,H,ti,(c2+d)/2,yW,D/2-e,0,.55);caixa(madF,1.12,H-2.12,ti,dx,2.12+(H-2.12)/2,D/2-e,0,.55);}
    for(let x=-W/2+.06;x<W/2;x+=.27)pau(P(x,H-.03,-D/2+e),P(x,H-.03,D/2-e),.26,.04,.6,{lado:V(co,0,-si)});
    for(let z=-D/2+.6;z<D/2;z+=1.3)pau(P(-W/2+e,H-.12,z),P(W/2-e,H-.12,z),.16,.16,.7);
    for(let z=-D/2+e+.12;z<D/2-e;z+=.25)pau(P(-W/2+e,.075,z),P(W/2-e,.075+r_(-.006,.006),z),.24,.04,r_(.5,.85),{lado:V(si,0,co),e:.004});
    /* janelas: por dentro, só as duas folhas fechadas */
    const J=[];J.push([0,W/4]);if(ix%3)J.push([2,-D*.12]);if(ix%2)J.push([3,D*.14]);if(ix%4===1)J.push([1,W*.2]);
    for(const[f,j]of J){const yj=H*.56,[x,z,r]=f===0?[j,D/2-e-.03,0]:f===1?[-j,-D/2+e+.03,Math.PI]:f===2?[W/2-e-.03,-j,Math.PI/2]:[-W/2+e+.03,j,-Math.PI/2];caixa(madF,.78,.9,.04,x,yj,z,r,.7);caixa(ferF,.05,.6,.03,x,yj,z,r,.4);}
    /* ---- móveis ---- */
    const vela=(x,y,z)=>{em(papelM).push([new THREE.CylinderGeometry(.03,.034,.16,8),Mw(x,y+.08,z),1]);em(chM).push([new THREE.ConeGeometry(.016,.06,6),Mw(x,y+.19,z),1]);return P(x,y+.25,z);};
    const mesa=(x,z,w,d,h=.78,r=0)=>{caixa(madF,w,.05,d,x,h,z,r,.85);for(const a of[-1,1])for(const b of[-1,1]){const k=Math.cos(r),s=Math.sin(r),u=a*(w/2-.08),v=b*(d/2-.08);caixa(madF,.07,h,.07,x+u*k+v*s,h/2,z-u*s+v*k,r,.7);}};
    const obj=(id,x,y,z,r=0,s=1)=>{const g=V8.objeto(id,true),[a,b]=mundo(x,z);g.position.set(a,FL+y,b);g.rotation.y=c.ry+r;g.scale.setScalar(s);g.traverse(m=>{if(m.isMesh){m.castShadow=false;}});return g;};
    const soltos=[],col=[];let lp=null,banco=null;const it=[];
    const cama=(x,z)=>{caixa(madF,1.0,.3,1.9,x,.17,z,0,.7);caixa(lencoM,.9,.12,1.75,x,.38,z,0,1);caixa(panoM,.92,.06,.8,x,.45,z+.4,0,1);};
    if(i===0){
      /* casa da Rosalva e do Zeferino: tear de rede, boias, a rede que ninguém lançou e a linha de fundo */
      const tx=1.1,tz=-D/2+e+.28;for(const s of[-1,1])pau(P(tx+s*.85,.02,tz),P(tx+s*.85,2.05,tz),.07,.07,.8);for(const y of[.45,1.95])pau(P(tx-.9,y,tz),P(tx+.9,y,tz),.05,.05,.8);
      for(let x=tx-.78;x<=tx+.78;x+=.1)caixa(redeM,.008,1.46,.008,x,1.2,tz,0,1);for(let y=.52;y<1.92;y+=.1)caixa(redeM,1.62,.008,.008,tx,y,tz,0,1);
      pau(P(-.2,1.75,-D/2+e+.06),P(.15,1.75,-D/2+e+.06),.02,.02,.6);for(let k=0;k<7;k++)em(corticaM).push([new THREE.CylinderGeometry(.06,.06,.09,9).rotateZ(Math.PI/2),Mw(-.5+k*.13,1.62,-D/2+e+.08),1]);
      mesa(1.25,.65,1.1,.6);soltos.push(obj('jarra',1.0,.8,.6,0,.8),obj('tigela',1.45,.8,.72));for(const x of[.95,1.5])caixa(redeM,.008,.01,.5,x,.82,.65,0,1);lp=vela(1.65,.80,.5);
      banco=[1.25,.05,0];soltos.push(obj('banco',1.25,0,.05,0,.95));
      {const bx=-W/2+e+.8,bz=-D/2+e+1.0;caixa(madF,1.45,.3,1.9,bx,.17,bz,0,.7);caixa(lencoM,1.35,.12,1.75,bx,.38,bz,0,1);caixa(panoM,1.38,.06,.8,bx,.45,bz+.4,0,1);col.push([bx,bz,.75,1.0]);}
      {const cx=W/2-e-.4,cz=D/2-e-.45;soltos.push(obj('caixote',cx,0,cz,.1));caixa(redeM,.48,.16,.4,cx,.5,cz,.1,1);em(corticaM).push([new THREE.CylinderGeometry(.06,.06,.09,9).rotateZ(Math.PI/2),Mw(cx+.1,.62,cz-.05),1]);col.push([cx,cz,.3,.3]);
        it.push([cx,cz,1.1,'A rede dobrada',()=>showDialogue('A rede dobrada','Uma rede dobrada num caixote, à parte das outras. As boias dela levam um entalhe que ninguém usa em Salmoura. A linha ainda pinga, e o fundo do caixote está seco.')]);}
      {const lx=-.2,lz=-D/2+e+.3;pau(P(lx,.02,lz),P(lx+.08,1.4,lz),.04,.04,.8);em(ferF).push([new THREE.SphereGeometry(.035,8,6),Mw(lx+.05,1.0,lz+.04),.6]);em(seboM).push([new THREE.BoxGeometry(.04,.03,.02),Mw(lx+.09,1.32,lz+.05),1]);
        it.push([lx,lz+.3,1.0,'A linha de fundo',()=>showDialogue('A linha de fundo','Linha enrolada num pau, com chumbada de pedra. No anzol ficou presa uma lasca de cera de vela. Ele não limpa o anzol, e não diz onde pescou.')]);}
      col.push([tx,tz,.92,.15],[1.25,.65,.58,.33]);
    }else if(i===6){
      /* casa da Perpétua: martelo, pregos e as tábuas que esperam nome */
      mesa(.9,-D/2+e+.45,1.6,.55,.82);em(ferF).push([new THREE.BoxGeometry(.12,.05,.05),Mw(.5,.86,-D/2+e+.42),.6]);caixa(madF,.03,.03,.3,.5,.85,-D/2+e+.58,0,1);caixa(madF,.22,.08,.14,1.2,.86,-D/2+e+.4,0,.8);
      for(let k=0;k<4;k++)caixa(madF,.26,1.15,.03,1.75-k*.07,.6,-D/2+e+.12+k*.05,.03,1.15-k*.08);
      it.push([1.6,-D/2+e+.4,1.1,'As tábuas em branco',()=>showDialogue('As tábuas em branco','Quatro tábuas aplainadas, encostadas na parede e já furadas para o prego. Nenhuma tem nome ainda. Na de baixo, alguém começou uma letra e lixou por cima.')]);
      {const bx=-W/2+e+.6,bz=-D/2+e+1.0;cama(bx,bz);col.push([bx,bz,.55,1.0]);}
      pau(P(W/2-e-.06,1.7,.3),P(W/2-e-.2,1.7,.3),.03,.03,.7);caixa(panoM,.04,.9,.5,W/2-e-.12,1.25,.3,0,.9);
      mesa(.6,.75,.8,.5);lp=vela(.8,.80,.7);banco=[.6,.15,0];soltos.push(obj('banco',.6,0,.15,0,.95),obj('balde',W/2-e-.35,0,D/2-e-.35));
      col.push([.9,-D/2+e+.45,.82,.3],[.6,.75,.42,.27]);
    }else if(i===13){
      /* casa da Domitila: fogão baixo, a panela grande e uma tigela a mais na mesa */
      const fx=1.4,fz=-D/2+e+.5;caixa(pedraM,1.6,.42,.8,fx,.21,fz,0,.8);em(brasaM).push([new THREE.BoxGeometry(1.1,.04,.45),Mw(fx,.44,fz),1]);soltos.push(obj('panela',fx,.44,fz,0,1.6));
      pau(P(fx-.8,1.6,fz),P(fx+.8,1.6,fz),.04,.04,.8);for(let k=0;k<5;k++)caixa(madF,.035,.3,.012,fx-.6+k*.3,1.44,fz+.03,0,1.1);lp=P(fx,.8,fz);
      const mx=.35,mz=.55;mesa(mx,mz,2.2,.75);for(const s of[-1,1])caixa(madF,2.0,.05,.3,mx,.45,mz+s*.62,0,.8),caixa(madF,.06,.45,.28,mx,.22,mz+s*.62,0,.7);
      for(let k=0;k<10;k++)em(madF).push([new THREE.CylinderGeometry(.055,.085,.055,12),Mw(mx-.9+(k%5)*.45,.83,mz+(k<5?-.18:.18)),k===7?1.25:.95]);
      banco=null;
      it.push([mx,mz,1.4,'O prato a mais',()=>showDialogue('O prato a mais','Dez tigelas na mesa, viradas para baixo, e lugar no banco para nove. Uma delas está mais limpa que as outras. Ninguém come nela, e ninguém a guarda.')]);
      {const bx=-W/2+e+.6,bz=-D/2+e+1.0;cama(bx,bz);col.push([bx,bz,.55,1.0]);}
      soltos.push(obj('barril',W/2-e-.4,0,D/2-e-.45),obj('cesto',.3,0,-D/2+e+.35),obj('jarra',fx+.6,.45,fz,0,.9));
      col.push([fx,fz,.82,.42],[mx,mz,1.12,.82],[W/2-e-.4,D/2-e-.45,.3,.3]);
    }else if(c.id==='sPobre'||c.id==='sRede'){
      /* casas fechadas: ninguém mora, e cada uma guarda uma coisa só */
      {const bx=-W/2+e+.6,bz=-D/2+e+1.0;caixa(madF,1.0,.3,1.9,bx,.17,bz,0,.6);caixa(lencoM,.9,.1,1.75,bx,.36,bz,0,.9);caixa(panoM,.6,.12,.45,bx,.47,bz+.3,0,.9);col.push([bx,bz,.55,1.0]);}
      lp=P(dx,2.1,D/2-e-.6);
      if(c.id==='sRede'){
        const tx=.9,tz=-D/2+e+.28;for(const s of[-1,1])pau(P(tx+s*.8,.02,tz),P(tx+s*.8,2.0,tz),.07,.07,.7);for(const y of[.45,1.9])pau(P(tx-.85,y,tz),P(tx+.85,y,tz),.05,.05,.7);
        const meia=i===5;for(let x=tx-.72;x<=tx+.72;x+=.1)caixa(redeM,.008,meia?.7:1.4,.008,x,meia?1.55:1.17,tz,0,1);for(let y=meia?1.22:.5;y<1.88;y+=.1)caixa(redeM,1.5,.008,.008,tx,y,tz,0,1);
        col.push([tx,tz,.88,.15]);
        if(meia){em(madF).push([new THREE.BoxGeometry(.03,.16,.012),Mw(tx+.2,1.18,tz+.02),1]);
          it.push([tx,tz+.3,1.1,'A rede pela metade',()=>showDialogue('A rede pela metade','Uma rede pela metade no tear, com a agulha ainda presa no último nó. O nó é o da Perpétua, o mesmo que a Rosalva aprendeu com ela.')]);}
        else{pau(P(-W/2+e+.3,1.7,.6),P(W/2-e-.3,1.7,.6),.02,.02,.6);for(let k=0;k<9;k++)em(corticaM).push([new THREE.CylinderGeometry(.06,.06,.09,9).rotateZ(Math.PI/2),Mw(-W/2+e+.7+k*.32,1.6,.6),1]);
          it.push([0,.6,1.3,'As boias marcadas',()=>showDialogue('As boias marcadas','Boias de cortiça num cordão, cada uma com a marca de uma casa queimada a ferro. Uma das marcas foi riscada tantas vezes que a cortiça afundou ali.')]);}
        soltos.push(obj('cesto',W/2-e-.35,0,D/2-e-.4),obj('banco',.9,0,-D/2+e+.9,0,.9));
      }else if(i===2){
        mesa(.9,.2,1.0,.6);soltos.push(obj('tigela',.8,.8,.2),obj('colher',.95,.8,.2,.4),obj('jarra',1.2,.8,.1,0,.8),obj('banco',.9,0,-.4,0,.95));caixa(lencoM,.98,.004,.58,.9,.805,.2,0,.5);
        it.push([.9,.2,1.1,'O lugar posto',()=>showDialogue('O lugar posto','Uma tigela, uma colher e uma jarra, postas para uma pessoa. Tudo debaixo de um dedo de poeira, menos a borda da tigela, que alguém limpa.')]);col.push([.9,.2,.52,.32]);
      }else if(i===4){
        const bx=1.2,bz=-D/2+e+.35;caixa(madF,.9,.5,.5,bx,.25,bz,0,.55);caixa(madF,.9,.04,.5,bx,.72,bz-.22,-.9,.55);for(let k=0;k<3;k++)caixa(panoM,.7,.07,.38,bx,.42+k*.08,bz,R()*.2,1-k*.1);
        soltos.push(obj('balde',-.2,0,D/2-e-.35),obj('banco',.4,0,.4,.5,.95));
        it.push([bx,bz+.3,1.1,'O baú de roupa',()=>showDialogue('O baú de roupa','Roupa de homem dobrada no baú, ainda úmida e com cheiro de lago. A janela está pregada por fora desde o último inverno.')]);col.push([bx,bz,.47,.27]);
      }else if(i===8){
        const sx=dx+.75,sz=D/2-e-.25;for(let k=0;k<2;k++)for(const s of[-1,1])caixa(madF,.1,.08,.27,sx+k*.3+s*.06,.05,sz,0,.6);for(let k=0;k<2;k++)for(const s of[-1,1])caixa(lamaM,.11,.03,.28,sx+k*.3+s*.06,.02,sz,0,1);
        mesa(1.1,-.6,1.0,.6);soltos.push(obj('jarra',1.0,.8,-.6,0,.8),obj('caixote',W/2-e-.4,0,D/2-e-.45),obj('vassoura',-W/2+e+.12,0,D/2-e-.5,0,1));
        it.push([sx+.15,sz,1.0,'Os tamancos',()=>showDialogue('Os tamancos','Dois pares de tamancos ao lado da porta, virados para fora, prontos para calçar. Têm lodo seco até o tornozelo, e lodo novo na sola.')]);col.push([1.1,-.6,.52,.32]);
      }else{
        mesa(1.0,-.3,1.2,.65);caixa(madF,.24,.025,1.05,1.0,.82,-.3,.08,1.2);for(const z of[-.72,.12])em(ferF).push([new THREE.CylinderGeometry(.008,.008,.03,6),Mw(1.0,.84,z),.5]);
        soltos.push(obj('banco',1.0,0,-.95,0,.95),obj('cesto',W/2-e-.35,0,D/2-e-.4));
        it.push([1.0,-.3,1.1,'A tábua devolvida',()=>showDialogue('A tábua devolvida','Uma tábua do mastro, com os furos dos pregos ainda claros. O nome foi raspado a faca até a madeira ficar funda. Alguém a tirou de lá e trouxe para casa.')]);col.push([1.0,-.3,.62,.35]);
      }
    }else if(c.id==='sEstaleiro'){
      /* estaleiro: um casco em cavaletes, breu no fogo, remos encostados */
      const hx=.55,hz=-.45,L_=3.6;for(const s of[-1,1]){caixa(madF,.12,.55,1.1,hx+s*1.2,.28,hz,0,.6);}
      pau(P(hx-L_/2,.62,hz),P(hx+L_/2,.7,hz),.12,.14,.9);
      for(let k=0;k<9;k++){const t=k/8,x=hx-L_/2+.25+t*(L_-.5),w=.55*Math.sin(Math.PI*(.12+.76*t));for(const s of[-1,1])pau(P(x,.66,hz),P(x,1.25,hz+s*w),.06,.08,.8,{lado:V(co,0,-si)});}
      for(const s of[-1,1])for(const y of[.82,1.02])pau(P(hx-L_/2+.4,y,hz+s*.28),P(hx+L_/2-.4,y+.03,hz+s*.3),.04,.14,.85);
      caixa(madF,.36,.25,.03,hx+L_/2-.15,1.05,hz,0,1.2);
      it.push([hx,hz+.9,1.6,'O casco sem nome',()=>showDialogue('O casco sem nome','Um casco pela metade, de quilha nova. Salmoura tem catorze barcos; este seria o décimo quinto. A tábua do nome, presa na proa, está aplainada e lisa.')]);
      const bx=-W/2+e+.6,bz=-D/2+e+.5;caixa(pedraM,.7,.36,.6,bx,.18,bz,0,.8);em(brasaM).push([new THREE.BoxGeometry(.5,.03,.4),Mw(bx,.37,bz),1]);soltos.push(obj('panela',bx,.37,bz,0,1.3));em(breuM).push([new THREE.CylinderGeometry(.16,.16,.02,12),Mw(bx,.6,bz),1]);lp=P(bx,.8,bz);
      for(let k=0;k<4;k++)pau(P(W/2-e-.12,.02,.8+k*.2),P(W/2-e-.05,2.4,.7+k*.2),.05,.05,.85);
      mesa(-W/2+e+.6,1.2,.6,1.2,.85);caixa(ferF,.04,.02,.5,-W/2+e+.6,.88,1.1,0,.6);soltos.push(obj('balde',-W/2+e+1.2,0,-D/2+e+.4),obj('barril',W/2-e-.4,0,-D/2+e+.45));
      banco=null;col.push([hx,hz,1.85,.6],[bx,bz,.37,.32],[-W/2+e+.6,1.2,.32,.62]);
    }else if(c.id==='sBarcos'){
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
    }else if(c.id==='sCredora'){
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
    }else if(c.id==='sFumo'){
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
    }else if(c.id==='sSal'){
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
    }else if(c.id==='sTorto'){
      /* casa no prumo: bancada, ferramentas na parede, um prumo pendurado que não balança */
      mesa(.9,-D/2+e+.5,2.4,.75,.85);for(let k=0;k<4;k++)caixa(madF,.9,.04,.12+k*.02,.4+k*.3,.9+k*.045,-D/2+e+.45,R()*.3,1);
      for(let k=0;k<7;k++)pau(P(-.1+k*.32,1.2,-D/2+e+.05),P(-.1+k*.32,1.5+R()*.3,-D/2+e+.05),.04,.04,.9);caixa(madF,2.4,.06,.04,.9,1.45,-D/2+e+.04,0,.7);
      pau(P(W/2-e-.4,H-.05,.3),P(W/2-e-.4,.9,.3),.006,.006,.3);em(ferF).push([new THREE.ConeGeometry(.05,.14,10).rotateX(Math.PI),Mw(W/2-e-.4,.84,.3),.5]);
      for(let k=0;k<5;k++)pau(P(W/2-e-.12,.02,-.6+k*.22),P(W/2-e-.06,2.2,-.7+k*.22),.08,.08,.75);
      cama(-W/2+e+.6,-1.15);soltos.push(obj('banco',.6,0,-D/2+e+1.15,0,.95),obj('caixote',W/2-e-.4,0,D/2-e-.45),obj('balde',-.2,0,.3));
      lp=vela(1.9,.88,-D/2+e+.5);banco=null;
      it.push([W/2-e-.4,.3,1.1,'O prumo',()=>showDialogue('O prumo','Um peso de ferro num fio, pendurado da viga. Ele cai reto como deve. A parede atrás dele está inclinada: daqui de dentro, é a casa que está certa e a janela é que pende.')]);
      col.push([.9,-D/2+e+.5,1.22,.4],[-W/2+e+.6,-1.15,.55,1.0],[W/2-e-.15,-.25,.15,.6]);
    }else{
      /* casa das velas: tina de sebo, varal de velas secando, a do ano sem nome */
      const vx=.8,vz=-D/2+e+.6;soltos.push(obj('panela',vx-.7,.38,vz,0,1.3));caixa(pedraM,.7,.36,.6,vx-.7,.18,vz,0,.8);
      for(const y of[1.7,2.05])pau(P(vx-.2,y,vz),P(vx+1.4,y,vz),.04,.04,.8);for(let k=0;k<18;k++){const y=k<9?1.7:2.05,x=vx-.1+(k%9)*.18;em(seboM).push([new THREE.CylinderGeometry(.012,.015,.24,5),Mw(x,y-.14,vz),1]);}
      for(const s of[-1,1])pau(P(vx+(s<0?-.25:1.45),.02,vz),P(vx+(s<0?-.25:1.45),2.15,vz),.05,.05,.8);
      mesa(-.4,.1,1.0,.6);lp=vela(-.6,.80,.2);for(let k=0;k<8;k++)em(seboM).push([new THREE.CylinderGeometry(.016,.018,.2,6),Mw(-.75+k*.07,.9,-.05),1]);em(seboM).push([new THREE.CylinderGeometry(.032,.034,.24,8),Mw(-.05,.92,.25),1.1]);
      banco=[-.4,-.5,0];soltos.push(obj('banco',-.4,0,-.5,0,.95),obj('cesto',W/2-e-.35,0,D/2-e-.4),obj('castical',-.8,.8,.3,0,.8));
      cama(-W/2+e+.6,-1.15);
      it.push([-.05,.25,1.1,'A vela sem nome',()=>showDialogue('A vela sem nome','Uma vela mais grossa que as outras, separada na ponta da mesa. Todas as do varal levam um nome riscado no sebo. Esta não. O pavio já foi aceso uma vez e apagado com os dedos.')]);
      col.push([vx-.7,vz,.4,.35],[-.4,.1,.52,.32],[-W/2+e+.6,-1.15,.55,1.0]);
    }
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
    const info={c,G,porta,folha,fx,fz,dentro,local,mundo,W,D,H,FL,e,dx,lp,an:0,aberta:true,banco};INFO.push(info);c.dentroInfo=info;
  }
  S.casasDentro=INFO;
  /* quem mora: de dia na mesa; de noite, se você ficou lá dentro, também */
  /* por índice da casa em S.casas, o mesmo que a rotina usa para mandar cada um dormir */
  const DONO={11:'belmiro',12:'leocadia',1:'severo',10:'ifigenia',0:'rosalva',6:'perpetua',13:'domitila'};
  let vis=null;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);const p=player.pos,on=player.zone==='vila';let perto=null;
    for(const q of INFO){const d=on?hyp(p.x-q.c.x,p.z-q.c.z):1e9,v=d<10;if(q.vis!==v){q.vis=v;for(const o of q.G)o.visible=v;}if(!v)continue;
      q.aberta=!V8.trancada();const alvo=q.aberta?-1.45:0;q.an+=(alvo-q.an)*Math.min(1,dt*3);q.porta.rotation.y=q.c.ry+q.an;
      if(q.an>-.3){q.folha.x=q.fx;q.folha.z=q.fz;}else{q.folha.x=q.folha.z=1e6;}
      const ali=q.dentro(p.x,p.z,.3);if(d<9&&(!perto||ali))perto=q;
      const v_=V8.corpoDe[DONO[S.casas.indexOf(q.c)]],porta_=S.portas&&S.portas[S.casas.indexOf(q.c)];
      if(v_&&!v_.dead){const em=ali&&v_.dentro&&porta_&&porta_.c.gente.includes(v_)&&q.banco;if(em&&!v_.emCasa){const[x,z]=q.mundo(q.banco[0],q.banco[1]+.05);v_.emCasa=[x,q.FL+.02,z,q.c.ry];v_.pos.x=x;v_.pos.z=z;}else if(!em&&v_.emCasa){v_.emCasa=null;if(porta_){v_.pos.x=porta_.x;v_.pos.z=porta_.z;}}}}
    if(perto&&perto.lp){luz.position.copy(perto.lp);const h=dayCycle.hour;luz.intensity=(perto.dentro(p.x,p.z,.3)?1.5:.6)*(.93+.07*Math.sin(performance.now()*.011));}else luz.intensity=0;};
  /* câmera: dentro da casa, ela não sai pelas paredes nem pelo teto */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{const q=INFO.find(q=>q.vis&&q.dentro(player.pos.x,player.pos.z,.25));if(q){const[u,v]=q.local(x,z);return y>q.FL+q.H-.12||Math.abs(u)>q.W/2-q.e-.12||v<-q.D/2+q.e+.12||v>q.D/2-q.e-.12;}return!!(_cb&&_cb(x,y,z));};
}
