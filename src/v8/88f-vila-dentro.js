/* ---------- V8.28 — A VILA POR DENTRO ----------
   As casas novas da vila abrem como as de Salmoura: parede de dentro, teto de tábua,
   piso acima da base de pedra, porta com dobradiça que tranca no sino da noite.
   Cada ofício tem os seus móveis e cada casa guarda uma coisa da história de quem mora nela.
   O armazém da caravana fica fechado: é portão de carroça, não de gente. */
{
  const hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),{peca,eixo,M4,madF,ferF}=V8.oficina,R=V8.rnd(7310),r_=(a,b)=>a+(b-a)*R(),{clamp,mix,ss}=V8;
  const M=(c,r=.95,o={})=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:r,...o});return m;};
  const panoM=M(0x5a4634),lencoM=M(0x6a6050,1),papelM=M(0xcfc4a6,.9),pedraM=M(0x5e5850),pretoM=M(0x0d0b09,1),paoM=M(0x8a5a2a,.85),couroM=M(0x4a3220,.8),
    peleM=M(0x3b2a1e,1),redeM=M(0x47523f,1),ervaM=M(0x4f5a34,1),ervaM2=M(0x6b5a3a,1),roupaM=M(0x6e6a60,1),roupaM2=M(0x5a5346,1),cinzaM=M(0x3a3632,1),corkM=M(0x8a6a44,1),salM=M(0xd8d4c8,1),rochaM=V8.rockM||pedraM;
  const chM=new THREE.MeshBasicMaterial({color:0xffb050});chM.userData.v8a=true;const brasaM=new THREE.MeshBasicMaterial({color:0xc2401a});brasaM.userData.v8a=true;
  const CASAS=V8.casas.filter(c=>c.id&&c.aberta);
  const luz=V8.luzCasa||new THREE.PointLight(0xff9a48,0,9,1.6);if(!V8.luzCasa){luz.castShadow=false;scene.add(luz);V8.luzCasa=luz;}
  /* luz de janela: o dia entra frio pela folha, e some no crepúsculo; a vela é que manda à noite */
  const luzJ=V8.luzJanela||new THREE.PointLight(0xc8d2dc,0,8,1.4);if(!V8.luzJanela){luzJ.castShadow=false;scene.add(luzJ);V8.luzJanela=luzJ;}
  const diaK=()=>{const h=dayCycle.hour;return ss(5.8,8,h)*ss(19.6,17.4,h);};
  const INFO=[],ja={};
  for(const c of CASAS){
    const ix=V8.casas.indexOf(c),co=Math.cos(c.ry),si=Math.sin(c.ry),FL=c.FL,W=c.w,D=c.d,H=c.id==='taverna'?2.6:Math.min(3.5,c.h),dx=-W/4,e=.1,w=W/2-e,d=D/2-e,n=ja[c.id]=(ja[c.id]||0)+1;
    const mundo=(x,z)=>[c.x+x*co+z*si,c.z-x*si+z*co],local=(x,z)=>{const a=x-c.x,b=z-c.z;return[a*co-b*si,a*si+b*co];};
    const L=new Map(),em=m=>{let l=L.get(m);if(!l)L.set(m,l=[]);return l;};
    const Mw=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const[a,b]=mundo(x,z);return M4(a,FL+y,b,rx,c.ry+ry,rz,sx,sy,sz);};
    const caixa=(m,w_,h,d_,x,y,z,ry=0,t=1)=>em(m).push([new THREE.BoxGeometry(w_,h,d_),Mw(x,y,z,0,ry),t]);
    const cil=(m,r0,r1,h,x,y,z,rx=0,ry=0,rz=0,t=1,k=10)=>em(m).push([new THREE.CylinderGeometry(r0,r1,h,k),Mw(x,y,z,rx,ry,rz),t]);
    const P=(x,y,z)=>{const[a,b]=mundo(x,z);return V(a,FL+y,b);};
    const pau=(p,q,w_,h,t=1,o={})=>em(madF).push([peca(p.distanceTo(q),w_,h,{n:1,q:1,e:.01,...o}),eixo(p,q,o.lado||(Math.abs(q.y-p.y)>p.distanceTo(q)*.7?V(1,0,0):V(0,1,0))),t*r_(.62,.92)]);
    /* ---- casca: paredes com vão de porta, teto de tábua, vigas e piso ---- */
    const ti=.04,yW=H/2+.03;
    /* o fundo escuro fica atrás; na frente, tábua em pé de 18 a 28 cm, cada uma com seu tom: a junta é o fundo aparecendo */
    caixa(madF,W-2*e,H,ti,0,yW,-d,0,.16);for(const s of[-1,1])caixa(madF,ti,H,D-2*e,s*w,yW,0,0,.16);
    {const a=-w,b=dx-.56,c2=dx+.56;caixa(madF,b-a,H,ti,(a+b)/2,yW,d,0,.16);caixa(madF,w-c2,H,ti,(c2+w)/2,yW,d,0,.16);caixa(madF,1.12,H-2.12,ti,dx,2.12+(H-2.12)/2,d,0,.16);
     const LX=V(co,0,-si),LZ=V(si,0,co),fi=.045,tab=(u0,u1,ao,fixo,lado,y0=0,y1=H)=>{for(let u=u0;u<u1-.08;){const l=Math.min(u1-u,r_(.18,.28)),m=u+l/2,
         p=ao==='x'?[m,fixo]:[fixo,m];pau(P(p[0],y0+.01,p[1]),P(p[0],y1-.02,p[1]),l-.012,.03,r_(.66,1.0)/.77,{lado});u+=l;}};
     tab(-w,w,'x',-d+fi,LX);tab(-w,b,'x',d-fi,LX);tab(c2,w,'x',d-fi,LX);tab(b,c2,'x',d-fi,LX,2.12,H);
     for(const s of[-1,1])tab(-d,d,'z',s*(w-fi),LZ);
     /* travessa de pregar e rodapé: a parede de tábua precisa de onde segurar */
     for(const y of[.12,H*.62]){pau(P(-w+.05,y,-d+fi+.03),P(w-.05,y,-d+fi+.03),.06,y<.2?.14:.09,.8,{lado:V(0,1,0)});
       for(const s of[-1,1])pau(P(s*(w-fi-.03),y,-d+.05),P(s*(w-fi-.03),y,d-.05),.06,y<.2?.14:.09,.8,{lado:V(0,1,0)});}}
    for(let x=-W/2+.06;x<W/2;x+=.27)pau(P(x,H-.03,-d),P(x,H-.03,d),.26,.04,.6,{lado:V(co,0,-si)});
    for(let z=-D/2+.6;z<D/2;z+=1.3)pau(P(-w,H-.12,z),P(w,H-.12,z),.16,.16,.7);
    for(let z=-d+.12;z<d;z+=.25)pau(P(-w,.075,z),P(w,.075+r_(-.006,.006),z),.24,.04,r_(.5,.85),{lado:V(si,0,co),e:.004});
    /* janelas: por dentro, as duas folhas fechadas, no mesmo lugar das de fora */
    const J=[[0,W/4]];if(ix%3)J.push([2,c.id==='guarita'?0:-D*.12]);if(ix%2)J.push([3,D*.14]);if(ix%4===1)J.push([1,W*.2]);
    let jan=null;for(const[f,j]of J){const yj=H*.5,[x,z,r]=f===0?[j,d-.03,0]:f===1?[-j,-d+.03,Math.PI]:f===2?[w-.03,-j,Math.PI/2]:[-w+.03,j,-Math.PI/2];caixa(madF,.78,.9,.04,x,yj,z,r,.7);caixa(ferF,.05,.6,.03,x,yj,z,r,.4);if(!jan)jan=P(x*.78,yj+.35,z*.78);}
    /* ---- peças ---- */
    const vela=(x,y,z)=>{cil(papelM,.03,.034,.16,x,y+.08,z);em(chM).push([new THREE.ConeGeometry(.016,.06,6),Mw(x,y+.19,z),1]);return P(x,y+.25,z);};
    const mesa=(x,z,w_,d_,h=.78,r=0)=>{caixa(madF,w_,.05,d_,x,h,z,r,.85);for(const a of[-1,1])for(const b of[-1,1]){const k=Math.cos(r),s=Math.sin(r),u=a*(w_/2-.08),v=b*(d_/2-.08);caixa(madF,.07,h,.07,x+u*k+v*s,h/2,z-u*s+v*k,r,.7);}};
    const obj=(id,x,y,z,r=0,s=1)=>{const g=V8.objeto(id,true),[a,b]=mundo(x,z);g.position.set(a,FL+y,b);g.rotation.y=c.ry+r;g.scale.setScalar(s);g.traverse(m=>{if(m.isMesh)m.castShadow=false;});soltos.push(g);return g;};
    const cama=(x,z,ry=0)=>{caixa(madF,1.0,.3,1.9,x,.17,z,ry,.7);caixa(lencoM,.9,.12,1.75,x,.38,z,ry,1);caixa(panoM,.92,.06,.8,x+(ry?Math.sin(ry)*.4:0),.45,z+(ry?0:.4),ry,1);};
    const catre=(x,z,ry=0)=>{caixa(madF,.8,.18,1.85,x,.1,z,ry,.6);caixa(panoM,.74,.08,1.7,x,.23,z,ry,.9);};
    const prat=(x,z,ry,w_,y)=>{caixa(madF,w_,.04,.28,x,y,z,ry,.8);for(const s of[-1,1]){const k=Math.cos(ry),q=Math.sin(ry);caixa(madF,.04,.18,.24,x+s*(w_/2-.06)*k,y-.11,z-s*(w_/2-.06)*q,ry,.6);}};
    const tina=(x,z,r,h,m=madF)=>{cil(m,r,r*.88,h,x,h/2,z,0,0,0,.75,14);for(const y of[.12,h-.1])em(ferF).push([new THREE.TorusGeometry(r*.97,.012,4,20),Mw(x,y,z,Math.PI/2),.5]);};
    const varal=(x0,z0,x1,z1,y,k,m=roupaM)=>{pau(P(x0,y,z0),P(x1,y,z1),.02,.02,.5);for(let i=1;i<=k;i++){const t=i/(k+1),x=mix(x0,x1,t),z=mix(z0,z1,t);const hh=r_(.32,.55);caixa(m===roupaM&&i%2?roupaM2:m,r_(.28,.42),hh,.015,x,y-hh/2-.02,z,Math.atan2(z1-z0,x1-x0)*-1,r_(.7,.95));}};
    const feixe=(x,z)=>{for(let i=0;i<3;i++){const a=i*2.1+R(),q=.07;em(R()<.5?ervaM:ervaM2).push([new THREE.ConeGeometry(.06,.34,5),Mw(x+Math.cos(a)*q,H-.5,z+Math.sin(a)*q,Math.PI),1]);}pau(P(x,H-.12,z),P(x,H-.32,z),.01,.01,.4);};
    const toras=(x,z,k)=>{for(let i=0;i<k;i++)cil(madF,.13,.13,1.1,x,.14+Math.floor(i/3)*.24,z-.27+(i%3)*.27+(Math.floor(i/3)%2)*.13,0,0,Math.PI/2,.55,8);};
    const soltos=[],col=[],it=[];let lp=null,banco=null;
    const T=c.id;
    if(T==='padaria'){
      caixa(rochaM,1.7,1.0,1.3,-w+.9,.5,-d+.7,0,.75);em(rochaM).push([new THREE.SphereGeometry(.68,14,8,0,Math.PI*2,0,Math.PI/2),Mw(-w+.9,1.0,-d+.7,0,0,0,1.18,.62,.9),.7]);caixa(rochaM,.32,.5,.32,-w+.6,1.55,-d+.35,0,.6);em(pretoM).push([new THREE.CylinderGeometry(.24,.24,.05,14,1,false,0,Math.PI),Mw(-w+.9,.62,-d+1.36,Math.PI/2,0,Math.PI/2),1]);caixa(pretoM,.48,.18,.05,-w+.9,.53,-d+1.36);caixa(brasaM,.36,.04,.03,-w+.9,.47,-d+1.38);caixa(madF,1.4,.06,.3,-w+.9,.06,-d+1.5,0,.6);
      caixa(madF,1.5,.32,.62,w-.36,.62,.3,Math.PI/2,.8);for(const s of[-1,1])caixa(madF,.06,.5,.5,w-.36,.25,.3+s*.6,Math.PI/2,.6);
      mesa(.4,-.4,1.3,.75);for(let i=0;i<5;i++)em(paoM).push([new THREE.SphereGeometry(.11,10,7),Mw(.0+i*.2,.86,-.45+(i%2)*.15,0,0,0,1,.55,.8),r_(.8,1)]);
      em(paoM).push([new THREE.SphereGeometry(.07,10,7),Mw(.95,.84,-.62,0,0,0,1,.55,.8),1.1]);
      pau(P(-w+.1,1.5,-.2),P(-w+.1,.1,.4),.1,.03,.6);prat(.3,-d+.17,0,1.6,1.4);obj('cesto',.0,1.42,-d+.2,0,.8);obj('cesto',.6,1.42,-d+.2,.4,.8);
      cama(w-.6,-d+1.05);obj('banco',.4,0,.25,0,.9);lp=vela(.9,.81,-.2);banco=[.4,.35,Math.PI];
      it.push([.95,-.62,1.1,'O pão a mais',()=>showDialogue('O pão a mais','Na ponta da mesa, um pão menor que os outros, separado num pano limpo. Está quente. Os de ontem e de anteontem não estão em lugar nenhum.')]);
      col.push([-w+.9,-d+.7,.9,.7],[w-.36,.3,.35,.8],[.4,-.4,.68,.4],[w-.6,-d+1.05,.55,1.0]);
    }else if(T==='sobrado'){
      mesa(.6,-.3,2.2,.95,.8);for(const s of[-1,1])obj('banco',.6+s*.6,0,.4,0,1);caixa(madF,.5,1.1,.5,.6+1.4,.55,-.3,0,.8);caixa(madF,.5,.08,.5,.6+1.4,.48,-.3);
      caixa(madF,1.2,.6,.6,w-.7,.3,-d+.35,0,.85);for(const y of[.15,.45])caixa(ferF,1.22,.04,.62,w-.7,y,-d+.35,0,.5);
      for(let k=0;k<9;k++){const y=.2+k*.24,z=-d+.5+k*.32;caixa(madF,.9,.05,.3,-w+.5,y,z,0,.8);}pau(P(-w+.95,.2,-d+.4),P(-w+.95,2.4,-d+3),.06,.06,.7);
      caixa(papelM,.34,.05,.26,.4,.84,-.35,.1);caixa(couroM,.36,.02,.28,.4,.81,-.35,.1);
      cama(w-.6,d-1.4);prat(.4,-d+.17,0,1.4,1.5);obj('jarra',.2,1.52,-d+.2);obj('jarra',.7,1.52,-d+.2);obj('castical',1.0,.82,-.2);lp=vela(1.0,.82,-.1);banco=[.0,.4,Math.PI];
      it.push([.4,-.35,1.1,'O livro de contas',()=>showDialogue('O livro de contas','Nomes da vila e o que cada um deve. Quase todos têm um traço por cima, de pago. Na última página, uma lista só de nomes, sem dívida, com a mesma tinta. O seu está no fim. Não tem traço.')]);
      it.push([-w+.6,-d+1.6,1.0,'A escada',()=>showDialogue('A escada','Sobe para o piso de cima. Lá em cima, alguém para de andar quando você põe o pé no primeiro degrau.')]);
      col.push([.6,-.3,1.25,.55],[w-.7,-d+.35,.6,.3],[-w+.5,-d+1.8,.45,1.6],[w-.6,d-1.4,.55,1.0]);
    }else if(T==='sineiro'){
      cama(w-.6,-d+1.05);mesa(-.4,-.6,1.1,.7);obj('banco',-.4,0,.0,0,.9);lp=vela(-.1,.81,-.7);banco=[-.4,.0,Math.PI];
      em(ferF).push([new THREE.CylinderGeometry(.09,.2,.3,14,1,true),Mw(-w+.5,.92,-d+.4),.8]);caixa(madF,.6,.84,.4,-w+.5,.42,-d+.4,0,.7);
      for(let k=0;k<3;k++)pau(P(-w+.4+k*.15,H-.12,-d+1.2),P(-w+.4+k*.15,.4,-d+1.2+k*.05),.03,.03,.5);
      for(let k=0;k<26;k++)caixa(pretoM,.012,.11,.01,-w+.9+k*.06,1.55,-d+.03,0,.9);for(let k=0;k<4;k++)caixa(pretoM,1.6,.012,.01,-w+1.66,1.5+k*.012,-d+.03,0,.9);
      caixa(roupaM,.42,.62,.02,w-.04,1.3,.6,Math.PI/2,.9);
      it.push([-w+1.6,-d+.3,1.2,'Os riscos na viga',()=>showDialogue('Os riscos na viga','Riscos de faca em grupos de cinco, um por noite, cortados por um traço. A parede acabou e eles continuaram na viga. No começo, ao lado, um nome: Beatriz.')]);
      it.push([w-.1,.6,1.0,'O vestido no prego',()=>showDialogue('O vestido no prego','Um vestido de menina, lavado e passado. A barra foi descida duas vezes, para acompanhar uma altura que ninguém mediu.')]);
      col.push([w-.6,-d+1.05,.55,1.0],[-.4,-.6,.6,.4],[-w+.5,-d+.4,.32,.22]);
    }else if(T==='lavadeira'){
      tina(-w+.7,-d+.7,.5,.55);tina(-w+1.8,-d+.6,.4,.45);obj('balde',-w+.55,0,-.3);obj('balde',-w+.9,0,-.1,.5);caixa(madF,.5,.04,.9,-w+1.0,.5,-d+.75,.3,.6);
      varal(-w+.2,.2,w-.2,.4,H-.45,5);varal(-w+.2,1.2,w-.9,1.0,H-.4,4,lencoM);
      cama(w-.6,-d+1.05);mesa(.6,-.4,.9,.6);obj('banco',.6,0,.1,0,.9);lp=vela(.8,.81,-.45);banco=[.6,.1,Math.PI];
      caixa(roupaM,.5,.04,.38,.4,.82,-.4,.2,1.05);
      it.push([.4,-.4,1.1,'A camisa dele',()=>showDialogue('A camisa dele','Uma camisa de homem, dobrada, lavada de novo. A gola está escura de terra do lado de fora, como se alguém a tivesse vestido do avesso para cavar. Ela lava toda semana. A mancha volta.')]);
      col.push([-w+.7,-d+.7,.5,.5],[-w+1.8,-d+.6,.4,.4],[w-.6,-d+1.05,.55,1.0],[.6,-.4,.5,.35]);
    }else if(T==='curtume'){
      for(let k=0;k<2;k++){const x=-w+.8+k*1.4;pau(P(x-.55,.1,-d+.12),P(x-.55,2.0,-d+.12),.06,.06,.6);pau(P(x+.55,.1,-d+.12),P(x+.55,2.0,-d+.12),.06,.06,.6);pau(P(x-.55,1.95,-d+.12),P(x+.55,1.95,-d+.12),.06,.06,.6);pau(P(x-.55,.4,-d+.12),P(x+.55,.4,-d+.12),.06,.06,.6);caixa(couroM,.95,1.4,.02,x,1.18,-d+.15,0,r_(.8,1.1));}
      tina(w-.6,-d+.7,.45,.6,madF);tina(w-.6,-d+1.75,.45,.6,madF);caixa(cinzaM,.8,.02,.8,w-.6,.6,-d+.7,0,.6);
      caixa(peleM,1.7,.05,1.2,-.2,.1,.6,.3,1);caixa(peleM,.4,.05,.3,-.2+.75,.1,.6+.55,.3,1);
      catre(-w+.5,d-1.35);mesa(1.0,.7,.8,.6);obj('banco',1.0,0,1.2,0,.9);lp=vela(1.2,.81,.6);banco=[1.0,1.2,Math.PI];
      it.push([-.2,.6,1.2,'A pele do urso',()=>showDialogue('A pele do urso','Um urso inteiro, aberto no chão. No avesso, perto da cabeça, um nome riscado a faca e esfregado com sal, para não sair: o do irmão.')]);
      col.push([-w+1.5,-d+.2,1.4,.15],[w-.6,-d+1.2,.48,1.0],[-w+.5,d-1.35,.45,1.0],[1.0,.7,.45,.35]);
    }else if(T==='borda'){
      catre(w-.5,-d+1.05);mesa(-.6,-.7,.8,.6);obj('banco',-.6,0,-.2,0,.9);lp=vela(-.4,.81,-.8);banco=[-.6,-.2,Math.PI];obj('panela',-w+.4,0,-d+.4);obj('balde',-w+.35,0,-d+1.0);
      for(let k=0;k<12;k++)caixa(salM,.06,.02,.06,dx-.5+k*.09,.1,d-.12+r_(-.02,.02),0,1);
      for(let k=0;k<5;k++)em(ferF).push([new THREE.CylinderGeometry(.008,.008,.16,4),Mw(w-.5+(k-2)*.14,1.25,-d+.05,Math.PI/2),.7]);
      if(n===1){it.push([dx,d-.35,1.0,'O sal na soleira',()=>showDialogue('O sal na soleira','Uma linha de sal grosso de ponta a ponta da porta, refeita há pouco. Do lado de fora, alguém deixou uma pegada bem em cima dela. Só uma.')]);}
      else{it.push([w-.5,-d+.4,1.0,'Os pregos sobre a cama',()=>showDialogue('Os pregos sobre a cama','Cinco pregos de ferro cravados na parede, acima do travesseiro, com a ponta para fora. Quem dorme aqui virou a cama para que a cabeça ficasse debaixo deles.')]);
        caixa(madF,.5,.5,.5,-w+.4,.25,.3,0,.7);obj('cesto',-w+.4,.5,.3,0,.7);}
      col.push([w-.5,-d+1.05,.45,1.0],[-.6,-.7,.45,.35]);
    }else if(T==='coveiro'){
      catre(w-.5,-d+1.05);mesa(-.3,-.8,1.0,.6);obj('banco',-.3,0,-.3,0,.9);lp=vela(-.1,.81,-.9);banco=[-.3,-.3,Math.PI];
      for(let k=0;k<3;k++){pau(P(-w+.12,.05,.4+k*.3),P(-w+.12,1.6,.5+k*.3),.06,.04,.6);caixa(ferF,.22,.3,.03,-w+.14,.15,.4+k*.3,Math.PI/2,.6);}
      caixa(madF,.55,.32,1.85,.6,.17,1.0,.1,.65);caixa(madF,.5,.03,1.8,.75,.5,.95,.4,.6);
      for(let r=0;r<16;r++)for(let k=0;k<18;k++)caixa(pretoM,.07,.012,.01,-w+.6+k*.11,.7+r*.09,-d+.03,0,.9);caixa(pretoM,.3,.01,.01,-w+.6+5*.11,.7+9*.09,-d+.03,0,1);
      it.push([-w+1.6,-d+.3,1.2,'A lista na parede',()=>showDialogue('A lista na parede','Nomes escritos a carvão, em fileiras, do chão até a altura do ombro. Trezentos e nove. Um, no meio, foi riscado com tanta força que a tábua lascou.')]);
      it.push([.6,1.0,1.1,'O caixão sem tampa',()=>showDialogue('O caixão sem tampa','Novo, bem pregado, do tamanho de um adulto baixo. A tampa está encostada do lado. Não tem nome a lápis por dentro, como os outros têm.')]);
      col.push([w-.5,-d+1.05,.45,1.0],[-.3,-.8,.55,.35],[.6,1.0,.35,.95]);
    }else if(T==='pescador'){
      for(let k=0;k<=12;k++){const x=-w+.2+k*.15;caixa(redeM,.012,1.35+Math.sin(k*.9)*.08,.012,x,1.38-Math.sin(k*.9)*.04,-d+.06,0,1);}for(let k=0;k<=9;k++){const y=.75+k*.15;caixa(redeM,1.8,.012,.012,-w+1.1,y-Math.abs(k-4.5)*.006,-d+.07,0,1);}for(let k=0;k<6;k++)em(corkM).push([new THREE.SphereGeometry(.045,6,5),Mw(-w+.3+k*.3,2.08,-d+.08),1]);
      for(const s of[0,1])pau(P(w-.15,.1,-.6+s*.25),P(w-.15,2.3,-.5+s*.25),.06,.04,.7);
      cama(w-.6,-d+1.05);mesa(-.4,.1,1.0,.6);obj('banco',-.4,0,.6,0,.9);lp=vela(-.2,.81,.0);banco=[-.4,.6,Math.PI];obj('cesto',-w+.4,0,.6);obj('balde',-w+.4,0,1.1);
      em(corkM).push([new THREE.TorusGeometry(.22,.05,6,16),Mw(-w+.06,1.4,.2,0,Math.PI/2),1]);
      it.push([-w+.2,.2,1.0,'O cinto de cortiça',()=>showDialogue('O cinto de cortiça','Uma boia de cortiça com tiras de couro, para amarrar na cintura. Nova. O couro nunca molhou. No prego ao lado, a marca de outra, mais velha, que não está mais lá.')]);
      col.push([w-.6,-d+1.05,.55,1.0],[-.4,.1,.55,.35]);
    }else if(T==='guarita'){
      const sul=c.z>0;catre(w-.5,-d+1.05);mesa(-.6,-.6,.9,.6);obj('banco',-.6,0,-.1,0,.9);lp=vela(-.4,.81,-.7);banco=[-.6,-.1,Math.PI];
      for(let k=0;k<3;k++)pau(P(-w+.12,.05,.3+k*.25),P(-w+.12,2.2,.35+k*.25),.04,.04,.7);for(let k=0;k<3;k++){const a=k*2.094;cil(ferF,.02,.02,.42,.4+Math.cos(a)*.2,.21,.5+Math.sin(a)*.2,0,0,0,.6,5);}em(ferF).push([new THREE.CylinderGeometry(.3,.18,.16,14,1,true),Mw(.4,.48,.5),.6]);cil(cinzaM,.26,.26,.02,.4,.5,.5,0,0,0,1,12);for(let k=0;k<7;k++)em(brasaM).push([new THREE.DodecahedronGeometry(.045),Mw(.4+r_(-.13,.13),.53,.5+r_(-.13,.13)),1]);
      if(sul){caixa(madF,.6,.35,.95,w-.5,.25,.9,0,.6);for(const s of[-1,1])caixa(madF,.6,.06,.1,w-.5,.06,.9+s*.4,0,.5);
        it.push([w-.5,.9,1.0,'O berço',()=>showDialogue('O berço','Um berço de guarita, com as pernas curvas para balançar. Pequeno demais para qualquer um aqui. O pano de dentro é novo, e o catre do guarda está encostado nele, como se ele dormisse com a mão dentro.')]);col.push([w-.5,.9,.32,.5]);}
      else{caixa(couroM,.5,1.1,.04,w-.08,1.5,.6,Math.PI/2,1);em(ferF).push([new THREE.SphereGeometry(.16,10,8,0,Math.PI*2,0,Math.PI/2),Mw(w-.2,1.92,.6),.7]);
        it.push([w-.2,.6,1.0,'O manto do capitão',()=>showDialogue('O manto do capitão','Um manto de oficial e um elmo no mesmo prego. O elmo tem a forma de outra cabeça, mais larga. Alguém o lustrou ontem. Ninguém o usou.')]);}
      col.push([w-.5,-d+1.05,.45,1.0],[-.6,-.6,.5,.35],[.4,.5,.3,.3]);
    }else if(T==='lenhador'){
      toras(-w+.6,-d+.6,8);toras(w-.6,-d+.6,6);cama(w-.6,d-1.4);mesa(-.2,.3,1.0,.6);obj('banco',-.2,0,.8,0,.9);lp=vela(.0,.81,.2);banco=[-.2,.8,Math.PI];
      for(let k=0;k<2;k++){pau(P(-w+.12,.6,.6+k*.4),P(-w+.12,1.4,.65+k*.4),.04,.04,.7);caixa(ferF,.04,.16,.22,-w+.12,1.4,.65+k*.4,0,.7);}
      caixa(madF,1.8,.22,.04,.0,1.55,-d+.04,0,.9);for(let k=0;k<26;k++)caixa(pretoM,.01,.12,.01,-.85+k*.068,1.55,-d+.065,0,.9);for(const k of[25,24,23,22])em(pretoM).push([new THREE.TorusGeometry(.04,.006,4,10),Mw(-.85+k*.068,1.55,-d+.07),1]);
      it.push([.0,-d+.3,1.2,'A tábua das marcas',()=>showDialogue('A tábua das marcas','Uma tábua com cento e quatro talhos, um por árvore marcada na divisa. Os quatro últimos estão cercados por um círculo, e a mão que fez o círculo apertou tanto que a faca entrou fundo.')]);
      col.push([-w+.6,-d+.6,.6,.45],[w-.6,-d+.6,.6,.45],[w-.6,d-1.4,.55,1.0],[-.2,.3,.55,.35]);
    }else if(T==='aprendizes'){
      for(let k=0;k<3;k++)catre(-w+.5+k*1.0,-d+1.0);caixa(madF,2.0,.08,.7,w-1.1,.85,d-1.0,0,.8);for(const s of[-1,1])caixa(madF,.08,.85,.6,w-1.1+s*.9,.42,d-1.0,0,.6);
      for(let k=0;k<4;k++)caixa(ferF,.04,.04,.28,w-1.8+k*.3,.9,d-1.0+r_(-.1,.1),r_(-.4,.4),.7);obj('caixote',w-.4,0,-d+.4);obj('banco',w-1.1,0,d-1.5,0,.9);lp=vela(w-.4,.9,d-1.2);banco=[w-1.1,d-1.5,0];
      pau(P(-w+.5,.6,-d+.1),P(-w+.5,.3,-d+.1),.008,.008,.5);
      it.push([-w+.5,-d+.4,1.0,'A cabeceira',()=>showDialogue('A cabeceira','Na cabeceira do catre da ponta, um cordão amarrado com nó de sino. Não tem sino nele. O nó foi refeito tantas vezes que o cordão está liso naquele ponto.')]);
      col.push([-w+1.5,-d+1.0,1.5,1.0],[w-1.1,d-1.0,1.05,.4]);
    }else if(T==='cervejaria'){
      tina(-w+.8,-d+.8,.65,.9);caixa(rochaM,.9,.6,.9,w-.6,.3,-d+.6,0,.8);caixa(brasaM,.5,.04,.04,w-.6,.2,-d+1.06);cil(ferF,.38,.32,.5,w-.6,.85,-d+.6,0,0,0,.6,14);
      for(let k=0;k<3;k++)obj('barril',-w+.45,0,.2+k*.65,0,1);tina(.4,.7,.55,.75);cil(madF,.58,.58,.05,.4,.8,.7,0,0,0,.6,14);caixa(pedraM,.32,.22,.28,.4,.93,.7,0,.8);
      cama(w-.6,d-1.4);mesa(.6,-.5,.9,.55);obj('banco',.6,0,-.05,0,.9);lp=vela(.8,.81,-.55);banco=[.6,-.05,Math.PI];obj('jarra',.4,.81,-.5,0,.8);
      it.push([.4,.7,1.1,'A tina de boca para baixo',()=>showDialogue('A tina de boca para baixo','A tina mais velha da casa, virada, com uma pedra em cima. A madeira foi lixada até clarear. Por baixo, no chão, a marca de água de uma tina cheia que ninguém esvaziou.')]);
      col.push([-w+.8,-d+.8,.65,.65],[w-.6,-d+.6,.45,.45],[-w+.45,.85,.3,.95],[.4,.7,.58,.58],[w-.6,d-1.4,.55,1.0],[.6,-.5,.5,.3]);
    }else if(T==='ervas'){
      for(let a=0;a<4;a++)for(let b=0;b<3;b++)feixe(-w+.6+a*.8,-d+.5+b*.6);mesa(.0,-.4,1.3,.7);obj('banco',.0,0,.15,0,.9);lp=vela(.4,.81,-.5);banco=[.0,.15,Math.PI];
      prat(w-.17,-.3,Math.PI/2,1.6,1.3);prat(w-.17,-.3,Math.PI/2,1.6,.8);for(let k=0;k<5;k++){obj('pote',w-.2,1.32,-.95+k*.32,0,.55);obj('jarra',w-.2,.82,-.9+k*.4,0,.5);}
      cama(-w+.6,d-1.4);caixa(papelM,.3,.04,.22,-.3,.82,-.45,.2);cil(pedraM,.1,.08,.14,.3,.87,-.3);
      it.push([-.3,-.45,1.1,'O caderno da parteira',()=>showDialogue('O caderno da parteira','Nascimentos, ano a ano: nome, mãe, hora, se chorou. Numa linha do meio, onde devia estar o nome, só uma palavra: sombra. Riscada três vezes, e escrita de novo embaixo.')]);
      col.push([.0,-.4,.7,.4],[w-.2,-.3,.2,.85],[-w+.6,d-1.4,.55,1.0]);
    }else if(T==='moleiro'){
      /* a casa do moinho: sacos, a mó de mão, farinha no chão; ele não fala, ela fala por dois */
      for(let k=0;k<5;k++)em(panoM).push([new THREE.SphereGeometry(.32,10,7),Mw(-w+.45+(k%2)*.1,.28+(k>2?.42:0),-d+.5+(k%3)*.62,0,R()*3,0,1,1.15,.9),r_(.8,1)]);
      cil(pedraM,.42,.42,.16,w-.6,.5,-d+.6,0,0,0,.8,18);cil(pedraM,.42,.42,.14,w-.6,.66,-d+.6,0,0,0,.7,18);pau(P(w-.6+.3,.74,-d+.6),P(w-.6+.3,1.1,-d+.6),.04,.04,.6);caixa(madF,.95,.42,.95,w-.6,.21,-d+.6,0,.7);
      caixa(salM,1.6,.01,1.1,.4,.004,-d+1.0,0,.5);mesa(.3,.45,1.4,.75);for(const s of[-1,1])obj('banco',.3+s*.55,0,.95,0,.9);obj('cesto',.1,.81,.4,0,.7);lp=vela(.7,.81,.35);banco=[-.25,.95,Math.PI];
      cama(-w+.6,d-1.2);obj('panela',w-.45,0,d-.7,0,1);
      it.push([.3,.45,1.1,'Os dois pratos',()=>showDialogue('Os dois pratos','Dois pratos na mesa. O dela, raspado. O dele, cheio, frio, com a colher atravessada. Ela serve todo dia. Ele come de noite, sozinho, quando acha que ela dorme.')]);
      it.push([w-.6,-d+.6,1.2,'A mó de mão',()=>showDialogue('A mó de mão','Gasta de um lado só, como se alguém moesse sempre virado para a porta. Entre as duas pedras, farinha fina e, misturado nela, um fio de cabelo branco comprido demais para ser dele.')]);
      col.push([-w+.5,-d+1.1,.5,.9],[w-.6,-d+.6,.5,.5],[.3,.45,.72,.4],[-w+.6,d-1.2,.55,1.0]);
    }else if(T==='ferreiro'){
      /* a casa do ferreiro velho: a forja é lá fora; aqui ficam os pregos, as ferraduras e a filha que ouve o sino */
      caixa(madF,1.4,.8,.6,-w+.75,.4,-d+.35,0,.8);for(let k=0;k<6;k++)em(ferF).push([new THREE.TorusGeometry(.09,.02,5,12,Math.PI*1.4),Mw(-w+.35+k*.16,1.4,-d+.06,0,0,Math.PI/2),.7]);
      for(let k=0;k<4;k++)cil(ferF,.012,.012,.16,-w+.5+k*.08,.86,-d+.3,Math.PI/2,0,0,.5,5);caixa(ferF,.5,.25,.3,-w+1.1,.93,-d+.3,0,.5);
      mesa(.4,-.3,1.3,.75);for(const s of[-1,1])obj('banco',.4+s*.55,0,.2,0,.9);lp=vela(.7,.81,-.4);obj('jarra',.2,.81,-.35,0,.8);banco=[.95,.2,Math.PI];
      cama(w-.6,d-1.2);catre(w-.5,-d+1.1);obj('castical',w-.3,0,.2,0,1);
      it.push([-w+.75,-d+.35,1.1,'As ferraduras na parede',()=>showDialogue('As ferraduras na parede','Seis ferraduras viradas para cima, para guardar a sorte. Uma está virada para baixo e presa com três pregos a mais. Alguém desvirou de noite, mais de uma vez; agora não desvira.')]);
      it.push([w-.5,-d+1.1,1.1,'O catre da filha',()=>showDialogue('O catre da filha','Encostado na parede que dá para o campanário. Na madeira da cabeceira, riscos de unha em grupos de três. Três badaladas. Ela conta até quando dorme.')]);
      col.push([-w+.75,-d+.35,.7,.3],[.4,-.3,.68,.4],[w-.6,d-1.2,.55,1.0],[w-.5,-d+1.1,.45,.95]);
    }else if(T==='vazia'){
      /* a casa onde alguém come: ninguém mora, e a mesa está posta */
      mesa(.2,-.2,1.2,.75);obj('banco',.2,0,.35,.9,.9);caixa(madF,.42,.04,.42,-.9,.45,.6,.6,.8);for(const a of[-1,1])for(const b of[-1,1])caixa(madF,.04,.45,.04,-.9+a*.17,.22,.6+b*.17,.6,.6);
      cil(papelM,.13,.11,.03,.0,.79,-.25);cil(papelM,.13,.11,.03,.45,.79,-.15);lp=vela(.2,.81,-.45);obj('jarra',.5,.81,-.4,0,.8);
      catre(-w+.5,d-1.2);caixa(lencoM,.7,.04,1.6,-w+.5,.3,d-1.2,0,.6);obj('balde',w-.35,0,-d+.35,0,1);prat(.0,-d+.17,0,1.4,1.4);obj('pote',-.3,1.42,-d+.2,0,.6);obj('pote',.35,1.42,-d+.2,0,.6);
      it.push([.2,-.2,1.1,'A mesa posta',()=>{showDialogue('A mesa posta','Dois pratos. Um com migalha de pão fresco, de hoje. A vela baixou um dedo desde ontem. A cadeira está fora do lugar, virada para a porta, como quem espera alguém entrar.');grantLore('casaVazia');}]);
      it.push([-w+.5,d-1.2,1.1,'O catre',()=>showDialogue('O catre','O lençol está esticado, mas morno no meio. Debaixo do travesseiro, um pente de osso com fios de cabelo de muitas cores.')]);
      col.push([.2,-.2,.62,.4],[-.9,.6,.25,.25],[-w+.5,d-1.2,.45,.95],[.0,-d+.17,.72,.16]);
    }else if(T==='taverna'){
      /* a Taverna do Sino Partido: lareira, balcão, barris, duas mesas e a cama do canto */
      caixa(rochaM,1.0,1.4,1.7,-w+.5,.7,-1.4,0,.75);caixa(brasaM,.6,.05,.05,-w+1.0,.25,-1.4);caixa(pretoM,.06,.7,.9,-w+1.0,.5,-1.4,0,1);obj('panela',-w+1.25,0,-.45,0,1.1);
      caixa(madF,2.6,1.05,.55,2.0,.52,-1.9,0,.8);caixa(madF,2.8,.06,.7,2.0,1.08,-1.9,0,.9);prat(2.0,-d+.17,0,2.4,1.5);for(let k=0;k<6;k++)obj(k%2?'jarra':'pote',1.0+k*.4,1.6,-d+.2,0,.6);
      for(let k=0;k<3;k++)obj('barril',w-.45,0,-2.6+k*.9,0,1.1);
      for(const[x,z]of[[-.9,-.7],[1.0,.6]]){mesa(x,z,1.4,.8);for(const s of[-1,1])obj('banco',x,0,z+s*.7,0,1);vela(x+.3,.81,z);}lp=vela(1.2,1.11,-1.9);
      cama(w-.6,d-1.2);obj('caixote',w-.5,0,.4,0,1);
      it.push([-w+1.2,-1.4,1.3,'A lareira',()=>showDialogue('A lareira','A pedra da lareira tem um sino riscado, com a boca partida. Alguém riscou de novo por cima, mais fundo, como quem conserta.')]);
      col.push([-w+.5,-1.4,.5,.85],[2.0,-1.9,1.3,.3],[w-.45,-1.7,.45,1.35],[-.9,-.7,.72,.42],[1.0,.6,.72,.42],[w-.6,d-1.2,.55,1.0]);
    }else if(T==='cabana'){
      /* a sua cabana: cama, fogãozinho, baú e mesa */
      cama(w-.6,-d+1.05);caixa(rochaM,.9,1.0,.8,-w+.5,.5,-d+.45,0,.75);caixa(brasaM,.4,.04,.04,-w+.5,.3,-d+.86);cil(ferF,.2,.17,.22,-w+.5,1.12,-d+.45,0,0,0,.6,12);
      caixa(madF,1.0,.55,.6,-w+.55,.28,d-.45,0,.8);caixa(madF,1.06,.08,.66,-w+.55,.6,d-.45,0,.9);for(const s of[-1,1])caixa(ferF,.05,.5,.62,-w+.55+s*.35,.3,d-.45,0,.5);
      mesa(.2,.0,1.1,.7);obj('banco',.2,0,.55,0,.9);lp=vela(.4,.81,-.1);banco=[.2,.55,Math.PI];
      it.push([.2,.0,1.0,'A mesa',()=>showDialogue('A mesa','Uma cadeira só. A outra você nunca comprou. Na madeira, o risco que você fez no primeiro dia, para contar os dias. Parou no nono.')]);
      col.push([w-.6,-d+1.05,.55,1.0],[-w+.5,-d+.45,.5,.45],[-w+.55,d-.45,.55,.35],[.2,.0,.6,.4]);
    }
    /* ---- a porta: quatro tábuas numa dobradiça; fecha e tranca no sino da noite ---- */
    const porta=new THREE.Group(),[hx,hz]=mundo(dx-.5,D/2+.02);porta.position.set(hx,FL+.04,hz);porta.rotation.y=c.ry;
    for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.245,2.0,.05),madF);m.position.set(.125+k*.25,1.02,0);porta.add(m);}for(const y of[.42,1.66]){const m=new THREE.Mesh(new THREE.BoxGeometry(.78,.055,.015),ferF);m.position.set(.45,y,.035);porta.add(m);}
    porta.traverse(m=>{m.userData.keep=true;m.castShadow=true;});
    /* a madeira e o ferro daqui leem a cor do vértice, e estas caixas não traziam nenhuma: a porta saía preta */
    for(const m of porta.children){const n=m.geometry.attributes.position.count;m.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3).fill(.8),3));}scene.add(porta);
    for(const[x,z,r,l,f]of it){const[a,b]=mundo(x,z);addInteract('vila',a,b,r,l,f);}
    {const[a,b]=mundo(dx,d-.6);addInteract('vila',a,b,1.1,'Destrancar e sair',()=>{const[x,z]=mundo(dx,D/2+1.3);player.pos.set(x,0,z);V8.som&&V8.som('tabua',x,z,{v:.4,rate:.7,ref:4,legenda:'a tranca corre'});},{cond:()=>!info.aberta&&dentro(player.pos.x,player.pos.z)});}
    const G=[];for(const[m,l]of L)G.push(V8.junta(l,m,'vilaDentro',false));for(const o of G)scene.add(o);for(const s of soltos){scene.add(s);G.push(s);}G.push(porta);
    const dentro=(x,z,m=0)=>{const[u,v]=local(x,z);return Math.abs(u)<w+m&&Math.abs(v)<d+m;};
    const info={c,G,porta,dentro,local,mundo,W,D,H,FL,e,w,d,dx,lp,jan,an:0,aberta:true,banco,col,vis:true};INFO.push(info);c.dentroInfo=info;
  }
  V8.vilaDentro=INFO;
  /* capim e trigo não nascem dentro de casa */
  {/* o chão de terra já desceu abaixo do piso (16-terreiro.js) */
    /* touceira de trigo ou couve que caiu dentro de casa sai */
    {const m4=new THREE.Matrix4(),p=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);scene.traverse(o=>{if(!o.isInstancedMesh||!/^(trigo|couve)$/.test(o.userData.tag))return;let mx=false;for(let k=0;k<o.count;k++){o.getMatrixAt(k,m4);p.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);if(INFO.some(q=>q.dentro(p.x,p.z,.5))){o.setMatrixAt(k,z0);mx=true;}}if(mx)o.instanceMatrix.needsUpdate=true;});}
    const sc=V8.semCapim;V8.semCapim=(x,z)=>{for(const q of INFO)if(Math.abs(x-q.c.x)<q.W&&Math.abs(z-q.c.z)<q.W&&q.dentro(x,z,.35))return true;return!!(sc&&sc(x,z));};}
  /* ---- o piso: tábua dentro, rampa de pedra na porta ---- */
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);for(const q of INFO){if(Math.abs(x-q.c.x)>q.W||Math.abs(z-q.c.z)>q.W)continue;const[u,v]=q.local(x,z);if(Math.abs(u)<q.W/2&&Math.abs(v)<q.D/2)return Math.max(h,q.FL+.1);if(Math.abs(u-q.dx)<.75&&v>0&&v<q.D/2+1.15)return Math.max(h,mix(q.FL+.1,h,ss(q.D/2,q.D/2+1.15,v)));}return h;};
  /* ---- o que segura o passo dentro: móveis e a porta trancada ---- */
  const _col=collide;collide=function(pos,r,zone='vila'){_col(pos,r,zone);if(zone!=='vila')return;for(const q of INFO){if(!q.vis)continue;const[u,v]=q.local(pos.x,pos.z);if(Math.abs(u)>q.W/2+1.2||Math.abs(v)>q.D/2+1.2)continue;const k=Math.min(r,.36);let U=u,Vv=v;
      if(q.an>-.3&&Math.abs(U-q.dx)<.62&&Math.abs(Vv-q.D/2)<k+.08){Vv=Vv<q.D/2?q.D/2-k-.08:q.D/2+k+.08;}
      if(q.dentro(pos.x,pos.z,.1))for(const[x,z,hw,hd]of q.col){const a=U-x,b=Vv-z,W_=hw+k,D_=hd+k;if(Math.abs(a)>=W_||Math.abs(b)>=D_)continue;if(W_-Math.abs(a)<D_-Math.abs(b))U=x+(a<0?-W_:W_);else Vv=z+(b<0?-D_:D_);}
      if(q.dentro(pos.x,pos.z,.1)){/* móvel encostado não empurra ninguém parede afora */U=clamp(U,-q.w+k,q.w-k);Vv=Math.max(Vv,-q.d+k);if(Math.abs(U-q.dx)>.5)Vv=Math.min(Vv,q.d-k);}
      if(U!==u||Vv!==v){[pos.x,pos.z]=q.mundo(U,Vv);}}};
  /* quem mora: de dia na mesa; de noite, se você ficou lá dentro, também */
  const corpos=new Set();
  let T0=0;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);const p=player.pos,on=player.zone==='vila';let perto=null;
    for(const q of INFO){const dd=on?hyp(p.x-q.c.x,p.z-q.c.z):1e9,v=dd<16;if(q.vis!==v){q.vis=v;for(const o of q.G)if(o!==q.porta)o.visible=v;}
      /* de longe, sem o interior, a porta fica fechada: ninguém vê a casa vazia pelo vão */if(!v){if(q.an!==0){q.an=0;q.porta.rotation.y=q.c.ry;}q.porta.visible=on;continue;}
      q.aberta=q.c.sempre?true:!V8.trancada();const alvo=q.aberta?-1.45:0;q.an+=(alvo-q.an)*Math.min(1,dt*3);q.porta.rotation.y=q.c.ry+q.an;
      const ali=q.dentro(p.x,p.z,.3);if(dd<9&&(!perto||ali))perto=q;
      const v_=q.banco&&(q.c.gente||[]).find(g=>g.dentro&&!g.dead);
      if(q.mora&&q.mora!==v_){q.mora.emCasa=null;q.mora=null;}
      if(v_&&ali&&!v_.emCasa){const[x,z]=q.mundo(q.banco[0],q.banco[1]);v_.emCasa=[x,q.FL+.1,z,q.c.ry+q.banco[2]];v_.pos.x=x;v_.pos.z=z;q.mora=v_;corpos.add(v_);}
      else if(v_&&!ali&&v_.emCasa&&q.mora===v_){v_.emCasa=null;q.mora=null;const pr=(V8.rotina&&V8.rotina.portas||[]).find(o=>o.c===q.c);if(pr){v_.pos.x=pr.x;v_.pos.z=pr.z;}}}
    const dk=diaK(),dentro_=perto&&perto.dentro(p.x,p.z,.3);
    if(perto&&perto.lp){luz.position.copy(perto.lp);luz.intensity=(dentro_?mix(4.2,1.4,dk):.6)*(.93+.07*Math.sin(performance.now()*.011)+.04*Math.sin(performance.now()*.027));}
    if(dentro_&&perto.jan){luzJ.position.copy(perto.jan);luzJ.intensity=7*dk*(1-.6*(weather.cur&&weather.cur.fog?Math.min(1,weather.cur.fog*40):0));}else if(!((V8.salmoura&&V8.salmoura.casasDentro)||[]).some(q=>q.dentro&&q.dentro(p.x,p.z,.3)))luzJ.intensity=0;};
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);for(const v of corpos){if(v.emCasa){const e_=v.emCasa;v.g.visible=true;v.g.position.set(e_[0],e_[1],e_[2]);v.g.rotation.y=e_[3];}else corpos.delete(v);}};
  /* câmera: dentro da casa, ela não sai pelas paredes nem pelo teto */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{const q=INFO.find(q=>q.vis&&q.dentro(player.pos.x,player.pos.z,.25));if(q){const[u,v]=q.local(x,z);return y>q.FL+q.H-.12||Math.abs(u)>q.w-.12||v<-q.d+.12||v>q.d-.12&&!(Math.abs(u-q.dx)<.5&&y<q.FL+2);}return!!(_cb&&_cb(x,y,z));};
}
