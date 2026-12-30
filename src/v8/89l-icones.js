/* ---------- ESTÚDIO DE ÍCONES ----------
   Os ícones da HUD e da mochila eram fotos dos modelos do jogo, que são caixas e cilindros.
   Aqui cada item que aparece na cruz das mãos tem um modelo próprio, detalhado: lâminas com
   gume chanfrado, cabo enrolado em couro, madeira com veio, ferro gasto com ferrugem, escudos
   com tábuas, aro e rebites. São fotografados num estúdio à parte (contexto WebGL próprio,
   luz de recorte quente, contraluz fria e reflexo de caixa de luz), com supersampling 2×,
   e só então reduzidos a 256 px. O estúdio fecha sozinho quando a fila esvazia. */
{
  const CACHE={},fila=[];let R=null,cena=null,cam=null,ocioso=0;

  /* ---------- texturas pintadas em canvas ---------- */
  const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;};
  const tx=(c,srgb=true,rep=[1,1])=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};
  const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647;})();
  const salpica=(x,w,h,n,cor,a0,a1,r0,r1)=>{for(let i=0;i<n;i++){x.globalAlpha=a0+rnd()*(a1-a0);x.fillStyle=cor;const r=r0+rnd()*(r1-r0);x.beginPath();x.ellipse(rnd()*w,rnd()*h,r,r*(.4+rnd()*.8),rnd()*3,0,7);x.fill();}x.globalAlpha=1;};
  const C={};
  function texturas(){if(C.ok)return;C.ok=1;
    const veio=(base,esc,cl)=>cv(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.strokeStyle=rnd()<.5?esc:cl;x.globalAlpha=.10+rnd()*.25;x.lineWidth=.6+rnd()*2.2;x.beginPath();let px=rnd()*w;x.moveTo(px,0);for(let y=0;y<=h;y+=16){px+=(rnd()-.5)*3;x.lineTo(px,y);}x.stroke();}
      for(let i=0;i<4;i++){const cx=rnd()*w,cy=rnd()*h;x.globalAlpha=.35;x.strokeStyle=esc;for(let k=1;k<6;k++){x.lineWidth=1;x.beginPath();x.ellipse(cx,cy,k*2.2,k*6,0,0,7);x.stroke();}}x.globalAlpha=1;});
    C.mad=veio('#5e4026','#28180c','#7c5c3a');C.madE=veio('#3e2a19','#170e07','#5a412a');C.madC=veio('#7a5a3a','#3a2818','#9a7a52');
    C.madB=cv(256,256,(x,w,h)=>{x.drawImage(C.mad,0,0);x.globalCompositeOperation='luminosity';x.drawImage(C.mad,0,0);x.globalCompositeOperation='source-over';});
    C.tabuas=cv(256,256,(x,w,h)=>{x.drawImage(C.mad,0,0);x.fillStyle='rgba(10,6,3,.85)';for(let i=1;i<5;i++)x.fillRect(i*w/5-1.5,0,3,h);x.fillStyle='rgba(255,230,190,.08)';for(let i=0;i<5;i++)x.fillRect(i*w/5+2,0,2,h);});
    C.ferro=cv(256,256,(x,w,h)=>{x.fillStyle='#8e9093';x.fillRect(0,0,w,h);salpica(x,w,h,900,'#2a2b2d',.15,.5,.5,2.5);salpica(x,w,h,500,'#8a8d90',.08,.25,.4,1.6);salpica(x,w,h,45,'#6a3a1c',.18,.45,3,12);salpica(x,w,h,30,'#8a4a22',.12,.3,2,7);
      x.strokeStyle='rgba(200,205,210,.18)';for(let i=0;i<40;i++){x.lineWidth=.5+rnd();x.beginPath();const a=rnd()*w,b=rnd()*h;x.moveTo(a,b);x.lineTo(a+(rnd()-.5)*60,b+(rnd()-.5)*20);x.stroke();}});
    C.ferroR=cv(256,256,(x,w,h)=>{x.fillStyle='#909090';x.fillRect(0,0,w,h);salpica(x,w,h,700,'#d0d0d0',.15,.4,.5,3);salpica(x,w,h,45,'#ffffff',.3,.6,3,12);salpica(x,w,h,300,'#505050',.2,.4,.5,2);});
    C.escovado=cv(256,256,(x,w,h)=>{x.fillStyle='#b8bfc4';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.strokeStyle=rnd()<.5?'rgba(255,255,255,.22)':'rgba(40,45,50,.18)';x.lineWidth=.5;const y=rnd()*h;x.beginPath();x.moveTo(0,y);x.lineTo(w,y+(rnd()-.5)*2);x.stroke();}salpica(x,w,h,60,'#4a4c4f',.15,.35,.3,1.2);});
    C.escovadoR=cv(256,256,(x,w,h)=>{x.fillStyle='#5a5a5a';x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.strokeStyle=rnd()<.5?'rgba(255,255,255,.25)':'rgba(0,0,0,.2)';x.lineWidth=.6;const y=rnd()*h;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();}salpica(x,w,h,30,'#bbbbbb',.3,.6,2,8);});
    C.couro=cv(256,256,(x,w,h)=>{x.fillStyle='#4a2f1c';x.fillRect(0,0,w,h);salpica(x,w,h,2600,'#1e120a',.15,.45,.4,1.4);salpica(x,w,h,700,'#7a5232',.08,.22,.6,2.4);});
    C.pano=cv(128,128,(x,w,h)=>{x.fillStyle='#cdbf9f';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=3){x.fillStyle='rgba(90,70,40,.20)';x.fillRect(i,0,1,h);x.fillRect(0,i,w,1);}salpica(x,w,h,200,'#8a7550',.05,.18,.5,2);salpica(x,w,h,6,'#7a5a3a',.05,.12,6,16);});
    C.panoO=cv(128,128,(x,w,h)=>{x.drawImage(C.pano,0,0);x.fillStyle='rgba(40,26,14,.72)';x.fillRect(0,0,w,h);salpica(x,w,h,40,'#0e0904',.2,.5,3,12);});
    C.pedra=cv(256,256,(x,w,h)=>{x.fillStyle='#6f6c66';x.fillRect(0,0,w,h);salpica(x,w,h,1800,'#3c3a37',.15,.5,.5,3);salpica(x,w,h,900,'#a29e95',.1,.3,.4,2.2);salpica(x,w,h,30,'#5a6a4a',.08,.2,6,20);});
    C.casca=cv(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a5424');g.addColorStop(.5,'#b07a3c');g.addColorStop(1,'#d2a86a');x.fillStyle=g;x.fillRect(0,0,w,h);salpica(x,w,h,900,'#4a2a10',.1,.35,.5,2.5);salpica(x,w,h,500,'#efe6d2',.15,.55,.4,1.6);});
    C.pena=cv(128,128,(x,w,h)=>{x.fillStyle='#2a2826';x.fillRect(0,0,w,h);x.strokeStyle='rgba(200,195,185,.35)';for(let i=0;i<60;i++){x.beginPath();x.moveTo(w/2,i*2.2);x.lineTo(0,i*2.2+18);x.moveTo(w/2,i*2.2);x.lineTo(w,i*2.2+18);x.stroke();}x.fillStyle='#d8d2c4';x.fillRect(w/2-1,0,2,h);});
  }
  const M={};
  function materiais(){if(M.ok)return;M.ok=1;texturas();
    const P=(o)=>new THREE.MeshPhysicalMaterial(o),S=(o)=>new THREE.MeshStandardMaterial(o);
    M.aco=P({color:0xd2d7da,metalness:1,roughness:.34,roughnessMap:tx(C.escovadoR,false),clearcoat:.25,clearcoatRoughness:.35});
    M.ferro=P({color:0xa4a6aa,metalness:.85,roughness:.62,map:tx(C.ferro),roughnessMap:tx(C.ferroR,false)});
    M.ferroE=P({color:0x7e8085,metalness:.85,roughness:.66,map:tx(C.ferro),roughnessMap:tx(C.ferroR,false)});
    M.bronze=P({color:0xc8a066,metalness:1,roughness:.38,map:tx(C.ferro),clearcoat:.3});
    M.mad=S({map:tx(C.mad),roughness:.72,bumpMap:tx(C.madB,false),bumpScale:1.2});
    M.madE=S({map:tx(C.madE),roughness:.7,bumpMap:tx(C.madB,false),bumpScale:1.2});
    M.madC=S({map:tx(C.madC),roughness:.75,bumpMap:tx(C.madB,false),bumpScale:1.2});
    M.tabuas=S({map:tx(C.tabuas),roughness:.75,bumpMap:tx(C.tabuas,false),bumpScale:2});
    M.couro=S({map:tx(C.couro,true,[2,2]),roughness:.62,bumpMap:tx(C.couro,false,[2,2]),bumpScale:1.5});
    M.pano=S({map:tx(C.pano,true,[3,3]),roughness:.95,bumpMap:tx(C.pano,false,[3,3]),bumpScale:1});
    M.panoO=S({map:tx(C.panoO,true,[3,3]),roughness:.85,bumpMap:tx(C.pano,false,[3,3]),bumpScale:1.2});
    M.corda=S({color:0xa08a62,map:tx(C.pano,true,[1,8]),roughness:.95});
    M.pedra=S({map:tx(C.pedra),roughness:.9,bumpMap:tx(C.pedra,false),bumpScale:3});
    M.casca=S({map:tx(C.casca),roughness:.8,bumpMap:tx(C.casca,false),bumpScale:2});
    M.vidro=P({color:0x2f5a3c,roughness:.08,metalness:0,clearcoat:1,transparent:true,opacity:.82,ior:1.5,specularIntensity:1});
    M.folha=S({color:0x4e6a34,roughness:.6,side:THREE.DoubleSide});M.folhaC=S({color:0x6f8a4a,roughness:.6,side:THREE.DoubleSide});
    M.pena=S({map:tx(C.pena),roughness:.8,side:THREE.DoubleSide,transparent:true,alphaTest:.1});
    M.chama=new THREE.MeshBasicMaterial({color:new THREE.Color(3.2,1.05,.22),transparent:true,opacity:.9});M.chamaI=new THREE.MeshBasicMaterial({color:new THREE.Color(4.2,2.2,.6)});
    M.corrente=P({color:0x7a7c80,metalness:1,roughness:.45,map:tx(C.ferro)});
  }

  /* ---------- peças ---------- */
  const me=(g,m,p=[0,0,0],r=[0,0,0],s)=>{const o=new THREE.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);if(s)o.scale.set(...s);return o;};
  const ext=(shape,d,bv,seg=3)=>{const g=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:!!bv,bevelThickness:bv,bevelSize:bv,bevelSegments:seg,curveSegments:24});g.translate(0,0,-d/2);g.computeVertexNormals();return g;};
  const uvPlano=(g,esc=4)=>{const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)*esc+.5,p.getY(i)*esc+.5);uv.needsUpdate=true;return g;};
  /* lâmina com gume chanfrado: o chanfro é o próprio bisel da extrusão */
  function lamina(len,w,ponta=.22,larg2=.92){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2*larg2,len*(1-ponta));s.quadraticCurveTo(-w*.18,len*(1-ponta*.35),0,len);s.quadraticCurveTo(w*.18,len*(1-ponta*.35),w/2*larg2,len*(1-ponta));s.lineTo(w/2,0);s.lineTo(-w/2,0);
    return uvPlano(ext(s,.006,Math.min(.014,w*.2),2),2);}
  const barra=(w,h,d,bv)=>{const s=new THREE.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.lineTo(-w/2,-h/2);return uvPlano(ext(s,Math.max(.001,d-2*(bv||0)),bv||Math.min(w,h,d)*.18,2),3);};
  /* cabo enrolado: núcleo + anéis de couro inclinados */
  function cabo(g,y0,y1,r=.024,m=M.couro){const L=y1-y0;g.add(me(new THREE.CylinderGeometry(r*.92,r*.92,L,16),M.madE,[0,(y0+y1)/2,0]));const n=Math.max(3,Math.round(L/.022));for(let i=0;i<n;i++)g.add(me(new THREE.TorusGeometry(r,r*.32,8,20),m,[0,y0+(i+.5)*L/n,0],[Math.PI/2+.22,0,0]));}
  function haste(g,y0,y1,r=.028,m=M.mad,af=.85){g.add(me(new THREE.CylinderGeometry(r*af,r,y1-y0,18,1),m,[0,(y0+y1)/2,0]));}
  const rebite=(g,p,r=.012,m=M.bronze)=>g.add(me(new THREE.SphereGeometry(r,12,8,0,Math.PI*2,0,Math.PI/2),m,p,[Math.PI/2,0,0]));
  const pomo=(g,y,r=.03,m=M.bronze)=>{g.add(me(new THREE.SphereGeometry(r,20,14),m,[0,y,0],[0,0,0],[1,.8,1]));g.add(me(new THREE.CylinderGeometry(r*.55,r*.7,r*.6,16),m,[0,y+r*.75,0]));};
  const contorno=(pts,r,m,fech=true)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]||0)),fech,'centripetal'),Math.max(48,pts.length*6),r,10,fech),m);
  function rocha(r,seed,esc=[1,.8,.9]){const g=new THREE.IcosahedronGeometry(r,4),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*17+seed)*Math.cos(v.y*13-seed)*.5+Math.sin(v.z*29+v.x*7+seed*2)*.25+Math.sin(v.y*41+seed)*.08;v.multiplyScalar(1+n*.16);p.setXYZ(i,v.x*esc[0],v.y*esc[1],v.z*esc[2]);}g.computeVertexNormals();return g;}
  function escudoForma(w,h,tipo){const s=new THREE.Shape();if(tipo==='heater'){s.moveTo(-w/2,h*.42);s.quadraticCurveTo(0,h*.5,w/2,h*.42);s.lineTo(w/2,h*.05);s.quadraticCurveTo(w*.46,-h*.32,0,-h/2);s.quadraticCurveTo(-w*.46,-h*.32,-w/2,h*.05);s.lineTo(-w/2,h*.42);}
    else{const r=w*.12;s.moveTo(-w/2,-h/2+r);s.lineTo(-w/2,h/2-w*.3);s.quadraticCurveTo(0,h/2+w*.06,w/2,h/2-w*.3);s.lineTo(w/2,-h/2+r);s.quadraticCurveTo(w/2,-h/2,w/2-r,-h/2);s.lineTo(-w/2+r,-h/2);s.quadraticCurveTo(-w/2,-h/2,-w/2,-h/2+r);}return s;}
  const pontos=(s,n,enc=1)=>s.getSpacedPoints(n).map(p=>[p.x*enc,p.y*enc]);

  /* ---------- modelos (eixo longo em +Y, ponta para cima) ---------- */
  const FAB={
    'w:espada':g=>{g.add(me(lamina(1.0,.085,.16),M.aco,[0,0,0]));g.add(me(new THREE.BoxGeometry(.012,.62,.004),M.ferroE,[0,.36,.0075]));g.add(me(barra(.30,.038,.05,.01),M.ferro,[0,-.02,0]));
      for(const x of[-1,1])g.add(me(new THREE.SphereGeometry(.02,12,10),M.ferro,[x*.155,-.02,0]));cabo(g,-.27,-.04);pomo(g,-.31,.034,M.ferro);},
    'w:adaga':g=>{g.add(me(lamina(.38,.06,.3),M.aco));g.add(me(barra(.15,.03,.04,.008),M.bronze,[0,-.015,0]));cabo(g,-.15,-.03,.02);pomo(g,-.18,.026);},
    'w:machado':g=>{haste(g,-.45,.48,.026);cabo(g,-.45,-.22,.03);const s=new THREE.Shape();s.moveTo(0,.07);s.lineTo(.07,.06);s.quadraticCurveTo(.16,.16,.25,.2);s.quadraticCurveTo(.3,0,.25,-.2);s.quadraticCurveTo(.16,-.16,.07,-.06);s.lineTo(0,-.07);s.lineTo(-.08,-.03);s.lineTo(-.12,0);s.lineTo(-.08,.03);s.lineTo(0,.07);
      g.add(me(ext(s,.022,.012),M.aco,[0,.38,0]));g.add(me(new THREE.CylinderGeometry(.04,.04,.17,16),M.ferro,[0,.38,0]));for(const y of[.31,.45])g.add(me(new THREE.TorusGeometry(.04,.008,8,20),M.ferro,[0,y,0],[Math.PI/2,0,0]));},
    'w:maca':g=>{haste(g,-.4,.32,.024);cabo(g,-.4,-.18,.028);g.add(me(new THREE.CylinderGeometry(.045,.05,.2,16),M.ferro,[0,.36,0]));
      for(let i=0;i<7;i++){const a=i/7*Math.PI*2,s=new THREE.Shape();s.moveTo(0,-.09);s.lineTo(.075,-.05);s.lineTo(.085,.05);s.lineTo(0,.1);s.lineTo(0,-.09);const f=me(ext(s,.008,.004),M.ferro,[0,.36,0],[0,-a,0]);f.geometry.translate(.04,0,0);g.add(f);}
      g.add(me(new THREE.ConeGeometry(.045,.07,16),M.ferro,[0,.495,0]));pomo(g,-.43,.028,M.ferro);},
    'w:lanca':g=>{haste(g,-1.0,.82,.02,M.mad,.95);g.add(me(lamina(.34,.075,.45,.98),M.aco,[0,.86,0]));g.add(me(new THREE.CylinderGeometry(.018,.027,.1,14),M.ferro,[0,.82,0]));g.add(me(new THREE.ConeGeometry(.024,.06,14),M.ferro,[0,-1.03,0],[Math.PI,0,0]));
      for(const y of[.0,.06])g.add(me(new THREE.TorusGeometry(.022,.006,8,16),M.corda,[0,y,0],[Math.PI/2,0,0]));},
    'w:arco':g=>{const pts=[];for(let i=0;i<=24;i++){const t=i/24*2-1,y=t*.75;pts.push([.2*(1-t*t)-.04*Math.pow(Math.abs(t),6),y]);}g.add(contorno(pts,.016,M.madE,false));
      g.add(me(new THREE.CylinderGeometry(.003,.003,1.46,6),M.corda,[-.035,0,0]));for(let i=0;i<8;i++)g.add(me(new THREE.TorusGeometry(.022,.007,8,16),M.couro,[.2,-.08+i*.022,0],[Math.PI/2,0,0]));
      for(const s of[-1,1])g.add(me(new THREE.SphereGeometry(.012,10,8),M.ferro,[-.03,s*.74,0]));},
    'w:besta':g=>{const s=new THREE.Shape();s.moveTo(-.035,-.5);s.lineTo(.035,-.5);s.lineTo(.045,-.32);s.lineTo(.03,.25);s.lineTo(.03,.4);s.lineTo(-.03,.4);s.lineTo(-.03,-.1);s.quadraticCurveTo(-.07,-.2,-.09,-.42);s.lineTo(-.035,-.5);
      g.add(me(ext(s,.05,.01),M.mad,[0,0,0],[0,Math.PI/2,0]));const arco=[];for(let i=0;i<=16;i++){const t=i/16*2-1;arco.push([t*.42,.36-.08*t*t,0]);}g.add(contorno(arco,.016,M.aco,false));
      g.add(me(new THREE.CylinderGeometry(.003,.003,.84,6),M.corda,[0,.27,0],[0,0,Math.PI/2]));g.add(me(new THREE.TorusGeometry(.06,.01,8,20,Math.PI),M.ferro,[0,.44,0]));g.add(me(barra(.02,.06,.02,.004),M.ferro,[0,-.12,.04]));
      for(const y of[.02,.14])g.add(me(new THREE.TorusGeometry(.04,.006,8,16),M.ferro,[0,y,0],[Math.PI/2,0,0]));},
    'w:funda':g=>{const a=[],b=[];for(let i=0;i<=12;i++){const t=i/12;a.push([-.06-.02*Math.sin(t*3),.1+t*.55,.01*Math.sin(t*9)]);b.push([.06+.02*Math.sin(t*3),.1+t*.55,-.01*Math.sin(t*7)]);}g.add(contorno(a,.006,M.corda,false));g.add(contorno(b,.006,M.corda,false));
      g.add(me(new THREE.SphereGeometry(.085,20,14,0,Math.PI*2,Math.PI*.45,Math.PI*.55),M.couro,[0,.1,0],[0,0,0],[1.1,.8,.7]));g.add(me(rocha(.055,3),M.pedra,[0,.06,0]));g.add(me(new THREE.TorusGeometry(.018,.006,8,16),M.corda,[0,.66,0]));},
    'w:foice':g=>{cabo(g,-.34,-.02,.026,M.madC);haste(g,-.36,-.0,.024,M.madE);const s=new THREE.Shape();s.absarc(0,0,.3,-.25,Math.PI*1.02,false);s.absarc(.03,-.02,.235,Math.PI*1.02,-.2,true);
      const lam=me(ext(s,.006,.008),M.aco,[-.24,.06,0],[0,0,-.3]);g.add(lam);g.add(me(new THREE.CylinderGeometry(.03,.032,.05,14),M.ferro,[0,.01,0]));},
    'w:forcado':g=>{haste(g,-1.0,.7,.02,M.madC,.95);g.add(me(barra(.32,.03,.03,.006),M.ferroE,[0,.72,0]));for(const x of[-.14,0,.14]){const c=[];for(let i=0;i<=8;i++){const t=i/8;c.push([x*(1+t*.15),.72+t*.42,.04*t*t]);}const tu=contorno(c,.009,M.ferroE,false);g.add(tu);g.add(me(new THREE.ConeGeometry(.009,.04,10),M.ferroE,[x*1.15,1.16,.04]));}},
    'w:machadoLenha':g=>{haste(g,-.42,.42,.027,M.madC);const s=new THREE.Shape();s.moveTo(-.05,.06);s.lineTo(.05,.07);s.quadraticCurveTo(.15,.12,.22,.15);s.quadraticCurveTo(.25,0,.22,-.15);s.quadraticCurveTo(.15,-.12,.05,-.07);s.lineTo(-.05,-.06);s.lineTo(-.05,.06);
      g.add(me(ext(s,.05,.012),M.ferroE,[0,.34,0]));g.add(me(barra(.04,.14,.07,.01),M.ferroE,[-.06,.34,0]));pomo(g,-.45,.03,M.madE);},
    'w:martelo':g=>{haste(g,-.38,.3,.024,M.madC);cabo(g,-.38,-.18,.027);g.add(me(barra(.26,.075,.075,.012),M.ferroE,[0,.34,0]));g.add(me(new THREE.CylinderGeometry(.045,.042,.03,20),M.ferro,[.14,.34,0],[0,0,Math.PI/2]));g.add(me(new THREE.ConeGeometry(.035,.08,4),M.ferroE,[-.16,.34,0],[0,Math.PI/4,Math.PI/2]));},
    'w:pa':g=>{haste(g,-.7,.35,.022,M.madC);g.add(me(barra(.16,.03,.03,.008),M.madE,[0,-.72,0]));const s=new THREE.Shape();s.moveTo(-.12,.0);s.lineTo(.12,.0);s.lineTo(.13,.22);s.quadraticCurveTo(.12,.34,0,.4);s.quadraticCurveTo(-.12,.34,-.13,.22);s.lineTo(-.12,0);
      g.add(me(ext(s,.006,.006),M.ferroE,[0,.36,0]));g.add(me(new THREE.CylinderGeometry(.026,.032,.12,14),M.ferroE,[0,.36,0]));},
    'w:enxada':g=>{haste(g,-.7,.5,.022,M.madC);g.add(me(barra(.2,.13,.012,.004),M.ferroE,[0,.5,.08],[.9,0,0]));g.add(me(new THREE.CylinderGeometry(.03,.03,.07,14),M.ferroE,[0,.5,0]));},
    'w:bordao':g=>{const c=[];for(let i=0;i<=12;i++){const t=i/12;c.push([.02*Math.sin(t*5),-.85+t*1.7,.015*Math.sin(t*3)]);}g.add(contorno(c,.026,M.madE,false));for(const y of[-.3,.15,.5])g.add(me(new THREE.SphereGeometry(.03,12,8),M.madE,[.01,y,0],[0,0,0],[1,.6,1]));
      g.add(me(new THREE.SphereGeometry(.05,16,12),M.madE,[.0,.87,0],[0,0,0],[1,1.2,1]));for(let i=0;i<5;i++)g.add(me(new THREE.TorusGeometry(.03,.007,8,16),M.couro,[.005,.1+i*.02,0],[Math.PI/2,0,0]));},
    'w:garrafa':g=>{const pr=[[0,-.2],[.09,-.2],[.105,-.17],[.105,.05],[.07,.12],[.032,.17],[.03,.2]].map(p=>new THREE.Vector2(p[0],p[1]));g.add(me(new THREE.LatheGeometry(pr,32),M.vidro));
      for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.add(me(new THREE.TetrahedronGeometry(.02+rnd()*.015),M.vidro,[Math.cos(a)*.03,.22+rnd()*.03,Math.sin(a)*.03],[rnd()*3,rnd()*3,rnd()*3],[.5,1.6,.5]));}},
    'w:pedraMao':g=>{g.add(me(rocha(.16,5),M.pedra));},
    'w:tochaArma':g=>{haste(g,-.42,.12,.026,M.madE);for(let i=0;i<7;i++)g.add(me(new THREE.TorusGeometry(.05-Math.abs(i-3)*.004,.02,10,24),M.panoO,[0,.14+i*.026,0],[Math.PI/2+(i%2?.12:-.12),0,0]));
      g.add(me(new THREE.CylinderGeometry(.045,.05,.14,16),M.panoO,[0,.22,0]));const ch=me(new THREE.ConeGeometry(.08,.3,24,1,true),M.chama,[0,.42,0]);g.add(ch);g.add(me(new THREE.ConeGeometry(.045,.18,20),M.chamaI,[0,.36,0]));g.add(me(new THREE.ConeGeometry(.05,.2,16,1,true),M.chama,[.03,.46,.02],[0,0,-.3]));},
    'w:corrente':g=>{for(let i=0;i<7;i++)g.add(me(new THREE.TorusGeometry(.055,.014,10,24),M.corrente,[0,-.36+i*.12,0],[0,i%2?Math.PI/2:0,0],[1,1.6,1]));},
    's:pequeno':g=>{const s=escudoForma(.55,.72,'heater');const gg=ext(s,.03,.012);uvPlano(gg,1.6);g.add(me(gg,M.tabuas));g.add(contorno(pontos(s,80),.012,M.ferro));
      g.add(me(new THREE.SphereGeometry(.07,24,16,0,Math.PI*2,0,Math.PI/2),M.ferro,[0,.04,.02],[Math.PI/2,0,0],[1,1,.6]));g.add(me(new THREE.TorusGeometry(.072,.01,8,28),M.ferro,[0,.04,.024]));
      pontos(s,24,.9).forEach(p=>rebite(g,[p[0],p[1],.03]));},
    's:broquel':g=>{const pr=[[0,.07],[.05,.068],[.07,.055],[.075,.045],[.09,.044],[.19,.02],[.21,.0],[.205,-.01],[0,-.01]].map(p=>new THREE.Vector2(p[0],p[1]));g.add(me(new THREE.LatheGeometry(pr,48),M.aco,[0,0,0],[Math.PI/2,0,0]));
      g.add(me(new THREE.TorusGeometry(.2,.012,10,48),M.bronze,[0,0,.004]));g.add(me(new THREE.TorusGeometry(.12,.007,8,40),M.bronze,[0,0,.034]));for(let i=0;i<12;i++){const a=i/12*Math.PI*2;rebite(g,[Math.cos(a)*.165,Math.sin(a)*.165,.027],.01);}},
    's:grande':g=>{const s=escudoForma(.68,.95,'heater');const gg=ext(s,.03,.014);uvPlano(gg,1.4);g.add(me(gg,M.ferroE));g.add(contorno(pontos(s,90),.016,M.bronze));
      g.add(me(barra(.05,.78,.02,.006),M.ferro,[0,.0,.026]));g.add(me(barra(.58,.05,.02,.006),M.ferro,[0,.2,.026]));g.add(me(new THREE.SphereGeometry(.05,20,14,0,Math.PI*2,0,Math.PI/2),M.bronze,[0,.2,.03],[Math.PI/2,0,0]));
      pontos(s,26,.9).forEach(p=>rebite(g,[p[0],p[1],.03],.011));},
    's:torre':g=>{const s=escudoForma(.62,1.05,'torre');const gg=ext(s,.04,.014);uvPlano(gg,1.4);g.add(me(gg,M.tabuas));g.add(contorno(pontos(s,90),.015,M.ferro));
      for(const y of[-.32,.0,.3]){g.add(me(barra(.6,.05,.02,.006),M.ferro,[0,y,.03]));for(const x of[-.24,-.08,.08,.24])rebite(g,[x,y,.04],.01);}},
    'c:bandage':g=>{const pr=[];for(let i=0;i<=16;i++){const y=-.06+i*.0075;pr.push(new THREE.Vector2(.065+(i%2?.002:0),y));}pr.unshift(new THREE.Vector2(.022,-.06));pr.push(new THREE.Vector2(.022,.06));g.add(me(new THREE.LatheGeometry(pr,40),M.pano,[0,0,0],[0,0,Math.PI/2]));
      for(let k=0;k<5;k++)for(const x of[-.061,.061])g.add(me(new THREE.TorusGeometry(.03+k*.008,.0016,6,32),M.corda,[x,0,0],[0,Math.PI/2,0]));
      const pl=new THREE.PlaneGeometry(.12,.24,8,16),p=pl.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setZ(i,Math.sin((y+.12)*12)*.02-(y+.12)*.15);}pl.computeVertexNormals();
      g.add(me(pl,new THREE.MeshStandardMaterial({map:M.pano.map,roughness:.95,side:THREE.DoubleSide}),[0,-.15,.07],[.2,0,0]));},
    'c:herb':g=>{for(let i=0;i<6;i++){const a=(i-2.5)*.12,c=[];for(let k=0;k<=8;k++){const t=k/8;c.push([Math.sin(a)*t*.32,-.18+t*.46,Math.cos(i)*.02*t]);}g.add(contorno(c,.004,M.folha,false));
        for(let k=2;k<8;k++){const t=k/8,s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.025,.03,0,.075);s.quadraticCurveTo(-.025,.03,0,0);const f=me(new THREE.ShapeGeometry(s,8),k%2?M.folha:M.folhaC,[Math.sin(a)*t*.32,-.18+t*.46,0],[0,rnd()*3,(k%2?1:-1)*(.8+rnd()*.4)]);g.add(f);}}
      for(let i=0;i<4;i++)g.add(me(new THREE.TorusGeometry(.024,.005,8,16),M.corda,[0,-.12+i*.012,0],[Math.PI/2,0,0]));},
    'c:food':g=>{const ge=new THREE.SphereGeometry(.14,48,32),p=ge.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*40)*Math.sin(v.z*36)*.008+Math.sin(v.x*90+v.z*70)*.003;v.multiplyScalar(1+n/.14);if(v.y<0)v.y*=.35;p.setXYZ(i,v.x*1.35,v.y*.85,v.z);}ge.computeVertexNormals();
      const uv=ge.attributes.uv;for(let i=0;i<p.count;i++)uv.setY(i,Math.min(1,Math.max(0,p.getY(i)/.12)));g.add(me(ge,M.casca));
      for(const x of[-.08,0,.08])g.add(me(new THREE.TorusGeometry(.07,.008,6,24,Math.PI*.6),new THREE.MeshStandardMaterial({color:0xe4d4b0,roughness:.9}),[x,.098,0],[Math.PI/2-.2,0,1.2+Math.PI*.2]));},
    'c:water':g=>{const ge=new THREE.SphereGeometry(.13,40,28);ge.scale(1,1,.5);g.add(me(ge,M.couro));g.add(me(new THREE.TorusGeometry(.13,.012,10,48),M.corda,[0,0,0]));g.add(me(new THREE.CylinderGeometry(.025,.03,.06,16),M.madE,[0,.15,0]));
      g.add(me(new THREE.CylinderGeometry(.022,.02,.04,14),M.madC,[0,.195,0]));const c=[];for(let i=0;i<=16;i++){const t=i/16*Math.PI;c.push([Math.cos(t)*.17,Math.sin(t)*.12+.02,.0]);}g.add(contorno(c,.008,M.couro,false));},
    'c:arrows':g=>{for(let i=0;i<4;i++){const x=(i-1.5)*.03,z=(i%2)*.02,a=new THREE.Group();a.position.set(x,0,z);a.rotation.z=(i-1.5)*.04;haste(a,-.34,.3,.006,M.madC,1);a.add(me(lamina(.07,.026,.6),M.ferro,[0,.3,0]));
        for(let k=0;k<3;k++){const f=me(new THREE.PlaneGeometry(.022,.11),M.pena,[Math.cos(k*2.1)*.008,-.27,Math.sin(k*2.1)*.008],[0,k*2.1,0]);f.geometry.translate(.011,0,0);a.add(f);}g.add(a);}
      for(let i=0;i<3;i++)g.add(me(new THREE.TorusGeometry(.055,.005,8,24),M.corda,[0,-.05+i*.012,.01],[Math.PI/2,0,0],[1.1,.7,1]));},
    'c:bolts':g=>{for(let i=0;i<3;i++){const a=new THREE.Group();a.position.set((i-1)*.04,0,(i%2)*.02);haste(a,-.2,.17,.009,M.mad,1);a.add(me(new THREE.ConeGeometry(.018,.06,4),M.ferro,[0,.2,0]));for(let k=0;k<2;k++)a.add(me(new THREE.PlaneGeometry(.018,.06),M.couro,[0,-.17,0],[0,k*Math.PI/2,0]));g.add(a);}},
    'c:stones':g=>{g.add(me(rocha(.07,1),M.pedra,[-.05,0,0]));g.add(me(rocha(.06,2),M.pedra,[.07,-.01,.02]));g.add(me(rocha(.05,9),M.pedra,[.01,.06,-.03]));},
  };
  FAB['w:tocha']=FAB['w:tochaArma'];FAB['c:herb2']=FAB['c:herb'];
  const POSE=k=>k[0]==='w'?(k==='w:pedraMao'||k==='w:garrafa'?'obj':'arma'):k[0]==='s'?'escudo':k==='c:arrows'||k==='c:bolts'?'arma':'obj';

  /* ---------- estúdio ---------- */
  function abre(){if(R)return;materiais();const c=document.createElement('canvas');R=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});R.setPixelRatio(1);R.setSize(512,512,false);
    R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.setClearColor(0,0);
    cena=new THREE.Scene();const est=new THREE.Scene();est.add(me(new THREE.SphereGeometry(20,24,16),new THREE.MeshBasicMaterial({color:0x6a645c,side:THREE.BackSide})));
    const luz=(cor,k,p,s)=>{const m=me(new THREE.PlaneGeometry(...s),new THREE.MeshBasicMaterial({color:new THREE.Color(cor).multiplyScalar(k),side:THREE.DoubleSide}),p);m.lookAt(0,0,0);est.add(m);};
    luz(0xfff1dc,9,[-6,8,6],[12,8]);luz(0xfff6ea,4.5,[0,5,9],[10,5]);luz(0xbcd4ff,6,[8,3,-6],[6,12]);luz(0xffd2a0,2.5,[0,-8,4],[20,6]);
    const pm=new THREE.PMREMGenerator(R);cena.environment=pm.fromScene(est,.02).texture;pm.dispose();cena.environmentIntensity=1;
    const k=new THREE.DirectionalLight(0xffe8cc,2.6);k.position.set(-3,4,4);const r=new THREE.DirectionalLight(0xc8dcff,3.2);r.position.set(3.5,2,-3);const f=new THREE.DirectionalLight(0xffd8b0,.5);f.position.set(2,-1,3);cena.add(k,r,f,new THREE.HemisphereLight(0xd8dce0,0x2a2420,.35));
    cam=new THREE.PerspectiveCamera(22,1,.01,50);}
  function fecha(){if(!R)return;R.dispose();R.forceContextLoss();R=null;cena=null;}
  const out=cv(256,256,()=>{});
  function fotografa(k,gr){abre();const s0=R.domElement.width;if(gr)R.setSize(gr,gr,false);const g=new THREE.Group(),mod=new THREE.Group();FAB[k](mod);
    const pose=POSE(k);if(pose==='arma'){mod.rotation.set(0,.5,-Math.PI/4);}else if(pose==='escudo'){mod.rotation.set(.08,-.5,0);}else{mod.rotation.set(.45,.6,0);}
    g.add(mod);g.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(g),c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());mod.position.sub(c);
    const r=Math.max(sz.x,sz.y)*.5*(pose==='arma'?1.04:1.12),d=r/Math.tan(THREE.MathUtils.degToRad(11))+sz.z;cam.position.set(0,0,d);cam.near=d/20;cam.far=d*4;cam.lookAt(0,0,0);cam.updateProjectionMatrix();
    cena.add(g);R.render(cena,cam);cena.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose();});
    if(gr){const o=cv(gr,gr,()=>{});o.getContext('2d').drawImage(R.domElement,0,0,gr,gr);R.setSize(s0/R.getPixelRatio(),s0/R.getPixelRatio(),false);return o.toDataURL('image/png');}
    const x=out.getContext('2d');x.clearRect(0,0,256,256);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,0,256,256);
    const u=out.toDataURL('image/png');CACHE[k]=u;document.querySelectorAll('img[data-ic="'+k+'"]').forEach(e=>e.src=u);}

  const orig=V8.icone;V8.icone=function(k,e){if(FAB[k]&&!e){if(CACHE[k])return CACHE[k];if(!fila.includes(k))fila.push(k);return'';}return orig.apply(this,arguments);};
  V8.estudio={FAB,CACHE,fotografa,fecha,refaz(){for(const k in CACHE)delete CACHE[k];}};
  setInterval(()=>{if(fila.length){ocioso=0;const k=fila.shift();try{fotografa(k);}catch(e){CACHE[k]=orig(k)||'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';document.querySelectorAll('img[data-ic="'+k+'"]').forEach(e=>e.src=CACHE[k]);console.warn('estudio',k,e);}}else if(R&&++ocioso>250)fecha();},40);
  /* a munição da cruz usa c:arrows/c:bolts/c:stones: os nomes antigos m:* passam a ter o mesmo retrato */
  for(const a of['arrows','bolts','stones'])FAB['m:'+a]=FAB['c:'+a];
}
