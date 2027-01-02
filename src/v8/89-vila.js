/* ---------- V8.19 — A PRAÇA E A BORDA DA VILA ----------
   Três idades no mesmo chão: a pedra que já estava aqui, o muro de quem veio
   depois e caiu, e o sino de quem ficou. Tudo lê o traçado único (RUAS, ANEL,
   PORTOES) e é fundido por setor de 40 m: poucas chamadas de desenho. */
{
  const {ss,clamp,mix}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(6120),r_=(a,b)=>a+(b-a)*R(),{peca,eixo,pau,pedra,M4,madF,ferF,tela}=V8.oficina,h_=groundH;
  const SET=new Map(),em=(x,z,m)=>{const k=Math.floor((x+40)/80)+'_'+Math.floor((z+40)/80);let s=SET.get(k);if(!s)SET.set(k,s=new Map());let l=s.get(m);if(!l)s.set(m,l=[]);return l;};
  /* a textura da pedra fica sempre do mesmo tamanho, e cada bloco pega um pedaço dela */
  const naEscala=(g0,m)=>{const g=g0.clone(),p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2),e=m.elements,sx=hyp(e[0],e[1],e[2]),sy=hyp(e[4],e[5],e[6]),sz=hyp(e[8],e[9],e[10]),a=R()*9,b=R()*9;
    for(let i=0;i<p.count;i++){const x=p.getX(i)*sx,y=p.getY(i)*sy,z=p.getZ(i)*sz,X=Math.abs(n.getX(i)),Y=Math.abs(n.getY(i)),Z=Math.abs(n.getZ(i)),q=Y>X&&Y>Z?[x,z]:X>Z?[z,y]:[x,y];u[i*2]=q[0]*.42+a;u[i*2+1]=q[1]*.42+b;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
  /* pedra maciça dos mais antigos. Base: "tx_rm_grayrock_01", de Max Shawabkeh (uso livre); aqui ela clareia, perde cor e ganha relevo e líquen */
  const megT=tela(512,512,(g)=>{g.fillStyle='#8a867e';g.fillRect(0,0,512,512);}),megB=tela(512,512,(g)=>{g.fillStyle='#808080';g.fillRect(0,0,512,512);});megT.colorSpace=THREE.SRGBColorSpace;
  const megaM=new THREE.MeshStandardMaterial({map:megT,bumpMap:megB,bumpScale:1.7,roughness:.97,vertexColors:true,color:0xffffff});megaM.userData.v8a=true;V8.megaM=megaM;
  {const im=new Image();im.onload=()=>{const g=megT.image.getContext('2d'),b=megB.image.getContext('2d');g.drawImage(im,0,0,512,512);const D=g.getImageData(0,0,512,512),B=b.createImageData(512,512),d=D.data;let m=0;for(let i=0;i<d.length;i+=4)m+=d[i]+d[i+1]+d[i+2];m/=d.length*.75;
     for(let y=0;y<512;y++)for(let x=0;x<512;x++){const i=(y*512+x)*4,l=(d[i]+d[i+1]+d[i+2])/3/m,q=Math.pow(clamp(l*.5,0,1.6),.62),X=x/512*6.2832,Y=y/512*6.2832,n=V8.fbm(Math.cos(X)*1.4+5,Math.sin(X)*1.4+Math.cos(Y)*1.4+Math.sin(Y)*.9+7,4),li=ss(.56,.66,n)*ss(.5,.75,q),v=66+q*58+(n-.5)*70;
       d[i]=clamp(mix(v*1.02,134,li*.5),0,255);d[i+1]=clamp(mix(v*.99,140,li*.5),0,255);d[i+2]=clamp(mix(v*.93,108,li*.6),0,255);B.data[i]=B.data[i+1]=B.data[i+2]=clamp(q*175,0,255);B.data[i+3]=255;}
     g.putImageData(D,0,0);b.putImageData(B,0,0);megT.needsUpdate=megB.needsUpdate=true;};im.src=V8_TEX['megalito_diff'];}
  const casaPerto=(x,z,m)=>V8.casas.some(c=>{const dx=x-c.x,dz=z-c.z,a=Math.abs(dx*c.cs-dz*c.sn)-c.w/2,b=Math.abs(dx*c.sn+dz*c.cs)-c.d/2;return a<m&&b<m+(dx*c.sn+dz*c.cs>0?1.2:0);});
  const bate=(x,z,r)=>obstacles.some(o=>!o.casa&&hyp(o.x-x,o.z-z)<o.r+r),bloqueia=(x,z,r)=>obstacles.push({x,z,r});
  const seg=(x,z,a,b,c,d)=>{const ex=c-a,ez=d-b,u=clamp(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez||1),0,1);return hyp(x-a-ex*u,z-b-ez*u);};
  const menir=()=>{const g=V8.blocoG.clone(),p=g.attributes.position,s=R()*40,k=r_(.22,.42),e=r_(-.22,.22);for(let i=0;i<p.count;i++){const y=p.getY(i)+.5,q=(1-k*y*y)*(1+(V8.noise(y*3.1+s,p.getX(i)*2+p.getZ(i)*2+9)-.5)*.34);p.setXYZ(i,p.getX(i)*q+e*y*y,p.getY(i)+(p.getX(i)*e*1.1)*ss(.7,1,y)*.5,p.getZ(i)*q);}g.computeVertexNormals();return g;};
  const mega=(x,z,w,h,d,ry,rx=0,rz=0,t=.8,sob=.16)=>em(x,z,megaM).push([menir(),M4(x,h_(x,z)+h*(.5-sob),z,rx,ry,rz,w,h,d),t]);
  const sinoG=(()=>{const g=new THREE.LatheGeometry([[.001,.30],[.035,.30],[.05,.275],[.085,.25],[.105,.19],[.115,.10],[.14,.035],[.175,0],[.165,-.006],[.13,.03],[.10,.10],[.085,.19],[.001,.235]].map(p=>new THREE.Vector2(...p)),18);return g;})();
  const bronze=new THREE.MeshStandardMaterial({color:0x7a6238,metalness:.72,roughness:.52,vertexColors:true});
  const sino=(x,y,z,s,rx=0,rz=0)=>{em(x,z,bronze).push([sinoG,M4(x,y-.30*s,z,rx,R()*6,rz,s,s,s),r_(.6,1)]);em(x,z,ferF).push([new THREE.CylinderGeometry(.008*s,.008*s,.16*s,5),M4(x,y+.04*s,z),.6],[new THREE.SphereGeometry(.032*s,8,6),M4(x,y-.31*s,z),.6]);};

  const panoV=new THREE.MeshStandardMaterial({color:0xffffff,map:texCloth,bumpMap:texCloth,bumpScale:.5,roughness:1,vertexColors:true,side:THREE.DoubleSide});

  /* ================= MURO E TORRE CAÍDOS ================= */
  const MUROS=[[[-46.5,-35],[-36.5,-41],[-26,-44]],[[24,-47],[40,-48.2]],[[53,-35],[53.4,-27]],[[-57,5.5],[-55.4,-5]],[[12.6,62],[24,61.2]],[[.6,62.2],[-12,60.2]],[[-40.2,37.5],[-41,47],[-31,55.6]]];
  const TORRES=[[-49.4,-31.4,2.7,5.2],[53.4,-38,2.6,4.2],[9.7,62.4,2.5,3.4]];
  V8.pedrasVila=0;const bl=(x,y,z,w,h,d,ry,t)=>{pedra(em(x,z,V8.rockM),x,y,z,w,h,d,t,ry);V8.pedrasVila++;};
  MUROS.forEach((P,k)=>{for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],L=hyp(c-a,d-b),ry=Math.atan2(c-a,d-b)-Math.PI/2;let s=0,px=null;
    while(s<L){const w=r_(.72,1.12),u=(s+w/2)/L,x=mix(a,c,u),z=mix(b,d,u),alt=2.9*ss(.30,.78,V8.noise(s*.17+k*7+i*3,k*2.3))+.25;s+=w;
      if(ruaD(x,z)<1.1||bate(x,z,.6)||casaPerto(x,z,1)){px=null;continue;}
      const y0=h_(x,z)-.30,n=Math.max(1,Math.round((alt+.3)/.40));for(let j=0;j<n;j++){if(j===n-1&&n>1&&R()<.35)continue;bl(x+r_(-.04,.04),y0+(j+.5)*.40,z+r_(-.04,.04),w,.40,.92-j*.02,ry,.62+.3*(j/n)+(j===n-1?.12:0));}
      if(R()<.34){const f=R()<.5?1:-1,q=r_(.9,1.9);bl(x+Math.cos(ry+1.57)*q*f,h_(x+Math.cos(ry+1.57)*q*f,z-Math.sin(ry+1.57)*q*f)+.05,z-Math.sin(ry+1.57)*q*f,r_(.4,.8),r_(.28,.4),r_(.4,.7),R()*6,.7);}
      if(alt>.6){if(px)V8.muro(px[0],px[1],x,z,.52);else V8.muro(x-.01,z,x+.01,z,.6);px=[x,z];}else px=null;}}});
  for(const[cx,cz,r,H]of TORRES){const n=Math.round(6.283*r/.86),pe=R()*9,base=h_(cx,cz)-.5;for(let i=0;i<n;i++){const alt=H*(.28+.95*ss(.28,.74,V8.noise(Math.cos(i/n*6.283)*1.3+pe,Math.sin(i/n*6.283)*1.3+pe))),c=Math.ceil((alt+.5)/.42);
      for(let j=0;j<c;j++){const a=(i+(j%2)*.5)/n*6.283;if(j===c-1&&R()<.4)continue;/* seteira */if(i%5===2&&j>4&&j<8&&c>9)continue;bl(cx+Math.cos(a)*r,base+(j+.5)*.42,cz+Math.sin(a)*r,.88,.42,.74,-a+Math.PI/2,.60+.035*j+(j===c-1?.12:0));}}
    for(let i=0;i<9;i++){const a=R()*6.28,q=R()<.6?R()*r*.7:r+r_(.7,2.2),x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q;if(ruaD(x,z)<.5)continue;bl(x,h_(x,z)+.12,z,r_(.5,.9),r_(.3,.45),r_(.5,.8),R()*6,.66);}
    bloqueia(cx,cz,r+.42);}
  const noMuro=(x,z)=>MUROS.some(P=>P.some((p,i)=>i&&seg(x,z,...P[i-1],...p)<1.1))||TORRES.some(t=>hyp(t[0]-x,t[1]-z)<t[2]+1.2);

  /* ================= SEIS PORTÕES, SEIS JEITOS ================= */
  const NOME={catedral:'St. Cuthbert',ferrugal:'Ferrugal',aurelia:'Aurelia',derradeira:'Derradeira',salmoura:'Salmoura',ukhumar:'Ukhumar'},ids=Object.keys(NOME);
  const placaT=tela(512,768,()=>{}),pinta=()=>{const g=placaT.image.getContext('2d');g.fillStyle='#6b5a43';g.fillRect(0,0,512,768);for(let i=0;i<900;i++){g.fillStyle=`rgba(${R()<.5?'30,22,14':'150,130,100'},${R()*.16})`;g.fillRect(R()*512,R()*768,60+R()*200,1+R()*2);}
    g.textAlign='center';g.textBaseline='middle';ids.forEach((k,i)=>{const y=i*128+66;g.font='400 66px Cinzel, "Alegreya SC", serif';g.lineWidth=5;g.strokeStyle='rgba(190,165,125,.35)';g.strokeText(NOME[k],256,y+2);g.fillStyle='#1b120b';g.fillText(NOME[k],256,y);});placaT.needsUpdate=true;};
  placaT.colorSpace=THREE.SRGBColorSpace;pinta();if(document.fonts&&document.fonts.load)document.fonts.load('400 66px Cinzel').then(pinta,()=>{});
  const placaM=new THREE.MeshStandardMaterial({map:placaT,roughness:.94,vertexColors:true});
  const luzes=[],gl=tela(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,205,130,1)');q.addColorStop(.2,'rgba(255,150,60,.55)');q.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=q;g.fillRect(0,0,64,64);}),glM=new THREE.SpriteMaterial({map:gl,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0});
  const poeObj=(id,x,y,z,ry=0,s=1,rx=0)=>{for(const m of V8.objeto(id).children)em(x,z,m.material).push([m.geometry,M4(x,y,z,rx,ry,0,s,s,s),1]);};
  const lampiao=(x,y,z,ry)=>{if(V8.planta&&V8.planta.fora(x,z))return;poeObj('lampiao',x,y-.42,z,ry,.9);const s=new THREE.Sprite(glM);s.position.set(x,y-.24,z);s.scale.setScalar(.9);s.userData.keep=true;scene.add(s);luzes.push(s);};
  for(const g of PORTOES){const fx=Math.sin(g.ry),fz=Math.cos(g.ry),lx=fz,lz=-fx,H=g.w/2+1.05,P=(a,f=0)=>[g.x+lx*a+fx*f,g.z+lz*a+fz*f],y0=h_(g.x,g.z),mad=em(g.x,g.z,madF),lado=V(lx,0,lz),frente=V(fx,0,fz);
    const pe=(a,f,y)=>{const[x,z]=P(a,f);return V(x,y,z);};
    const pilar=(a,alt,l=1.0)=>{const[x,z]=P(a),b=h_(x,z)-.35,n=Math.round((alt+.35)/.38);for(let j=0;j<n;j++){const q=j%2,o=l*.25;for(const s of[-1,1]){const[u,w]=q?[P(a+s*o),[l*.5,l]]:[P(a,s*o),[l,l*.5]];bl(u[0],b+(j+.5)*.38,u[1],w[0],.38,w[1],g.ry,.66+.28*j/n);}}bloqueia(x,z,l*.58);return b+n*.38;};
    const poste=(a,alt,w=.30)=>{const p=pe(a,0,0),b=h_(p.x,p.z);pau(mad,V(p.x,b-.4,p.z),V(p.x+r_(-.05,.05),y0+alt,p.z+r_(-.05,.05)),w,w,r_(.75,.95),{lado,ch:.12,e:.02});for(let i=0;i<3;i++)bl(p.x+r_(-.35,.35),b+.06,p.z+r_(-.35,.35),r_(.3,.5),r_(.24,.36),r_(.3,.45),R()*6,.7);bloqueia(p.x,p.z,.34);};
    const viga=(a,b,y,yb=y,w=.28,h=.30,f=0)=>pau(mad,pe(a,f,y),pe(b,f,yb),h,w,r_(.7,.95),{lado:V(0,1,0),ch:.10,e:.022});
    const pende=(a,y,s)=>{const p=pe(a,0,y),l=.26;em(p.x,p.z,ferF).push([new THREE.CylinderGeometry(.012,.012,l,5),M4(p.x,y-l/2,p.z),.5]);sino(p.x,y-l,p.z,s);};
    if(g.id==='salmoura'){const topo=Math.max(h_(...P(-H)),h_(...P(H)))+3.1,ate=a=>pilar(a,topo-h_(...P(a)),1.15),t=Math.min(ate(-H),ate(H));viga(-H-.5,H+.5,t+.14,t+.14,.30,.32,-.28);viga(-H-.5,H+.5,t+.14,t+.14,.30,.32,.28);for(let a=-H;a<=H+.01;a+=H/2)pau(mad,pe(a,-1.0,t+.34),pe(a,1.0,t+.34),.16,.14,.8,{lado});
      for(const s of[-1,1])for(let i=0;i<5;i++)pau(mad,pe(-H-.7,s*(.98-i*.22),t+.42+i*.15),pe(H+.7,s*(.98-i*.22),t+.42+i*.15+r_(-.02,.02)),.27,.045,r_(.5,.8),{lado:V(fx*s,-.68,fz*s).normalize(),n:5});pende(0,t,2.3);for(const s of[-1,1]){const p=pe(s*(H-.62),0,t-.55);lampiao(p.x,p.y,p.z,g.ry);}}
    else if(g.id==='aurelia'){const t=pilar(H,3.5,1.1);pilar(-H,1.5,1.1);viga(H+.4,-H*.1,t+.14,t+.02);pau(mad,pe(-H+.3,.1,h_(...P(-H))+1.2),pe(-H*.05-.2,.5,h_(g.x,g.z)+3.0),.26,.28,.7,{lado:V(0,1,0),e:.025});pende(H*.35,t,1.7);const p=pe(H-.62,0,t-.5);lampiao(p.x,p.y,p.z,g.ry);}
    else if(g.id==='ferrugal'){poste(-H,3.5,.36);poste(H,3.5,.36);viga(-H-.55,H+.55,y0+3.42,y0+3.36,.30,.34);for(const s of[-1,1]){pau(mad,pe(s*H,0,y0+2.5),pe(s*(H-.95),0,y0+3.3),.17,.15,.8,{lado:V(0,1,0)});const p=pe(s*H,0,0);for(const y of[.9,1.9,2.9])em(p.x,p.z,ferF).push([new THREE.BoxGeometry(.42,.07,.42),M4(p.x,y0+y,p.z,0,g.ry),.7]);
        for(let i=0;i<11;i++){const u=i/10,a=s*mix(H-.2,.45,u),c=pe(a,.0,y0+3.2-.9*Math.sin(u*3.1416)*.8);em(c.x,c.z,ferF).push([new THREE.TorusGeometry(.055,.014,5,10),M4(c.x,c.y,c.z,0,g.ry+(i%2)*1.57,.6),.6]);}}pende(0,y0+3.26,1.5);const p=pe(H-.5,0,y0+3.05);lampiao(p.x,p.y,p.z,g.ry);}
    else if(g.id==='derradeira'){poste(-H,3.1,.28);poste(H,2.9,.28);viga(-H-.7,H+.5,y0+3.05,y0+2.85,.24,.26);for(let i=0;i<6;i++)pende(mix(-H+.45,H-.45,i/5),y0+2.95-.1*i/5-(i%2)*.16,r_(.6,1.05));const p=pe(-H+.5,0,y0+2.8);lampiao(p.x,p.y,p.z,g.ry);}
    else if(g.id==='ukhumar'){for(const s of[-1,1]){const[x,z]=P(s*(H+.25));mega(x,z,1.25,4.4,.95,g.ry,0,s*.03,.8);bloqueia(x,z,.72);}const[x,z]=P(0);em(x,z,megaM).push([V8.blocoG,M4(x,y0+3.45,z,0,g.ry,.02,H*2+2.0,.85,1.05),.86]);pende(0,y0+3.02,1.4);const p=pe(H-.5,0,y0+2.9);lampiao(p.x,p.y,p.z,g.ry);}
    else{for(const s of[-1,1]){const[x,z]=P(s*(H+.2));mega(x,z,1.1,s>0?4.6:2.6,.85,g.ry,0,s>0?-.07:.12,.75);bloqueia(x,z,.66);}const[x,z]=P(-H-2.2,1.2);em(x,z,megaM).push([V8.blocoG,M4(x,h_(x,z)+.25,z,.12,g.ry+.5,1.45,.8,2.6,.8),.7]);bloqueia(x,z,.8);const p=pe(H-.25,.5,y0+2.4);pau(mad,pe(H+.3,.5,y0+2.45),pe(H-.45,.5,y0+2.45),.09,.09,.7,{lado:V(0,1,0)});lampiao(p.x,p.y,p.z,g.ry);}
    /* o nome do caminho, na altura do olho, do lado de dentro e de fora */
    {const cand=[1,-1].flatMap(sd=>[3.2,4.4].map(f=>pe(sd*(g.w/2+1.9),f,0))),livre=q=>!casaPerto(q.x,q.z,1.8)&&!noMuro(q.x,q.z)&&!bate(q.x,q.z,.9)&&ruaD(q.x,q.z)>.9,p=cand.find(livre)||cand[0];if(!(V8.planta&&V8.planta.fora(p.x,p.z)))/* portão da vila velha: no meio da cidade nova não aponta para nada */V8.placa(p.x,p.z,[{nome:NOME[g.id],para:g.ry},{nome:'A Fogueira',para:g.ry+Math.PI}],{ry:g.ry});}}

  /* ================= O ANEL: POSTE, BRAÇO, SINO ================= */
  {const L=[];for(let i=0;i<ANEL.length;i++){const a=ANEL[i],b=ANEL[(i+1)%ANEL.length],n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/1.2));for(let k=0;k<n;k++)L.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n),Math.atan2(b[0]-a[0],b[1]-a[1])]);}
   let anda=0;V8.postes=[];for(const[x,z,an]of L){anda+=1.2;if(anda<6.6||ruaD(x,z)<1.6||Math.abs(x)<13&&z<-39||bate(x,z,.6)||noMuro(x,z)||casaPerto(x,z,1))continue;anda=R()*1.2;const y=h_(x,z),mad=em(x,z,madF),h=r_(2.5,3.0),cx=Math.cos(an),cz=-Math.sin(an),tx=r_(-.16,.16),tz=r_(-.16,.16);
     V8.postes.push([x,z]);for(let i=0;i<3;i++){const a=R()*6.28;bl(x+Math.cos(a)*.26,y+.05,z+Math.sin(a)*.26,r_(.24,.4),r_(.2,.3),r_(.24,.36),a,.72);}bloqueia(x,z,.28);
     if(R()<.13){pau(mad,V(x,y-.4,z),V(x+tx,y+r_(.7,1.2),z+tz),.17,.17,.65,{fim:.7});pau(mad,V(x+.5,y+.12,z+.3),V(x+2.1,h_(x+2.1,z+.9)+.08,z+.9),.15,.15,.6);sino(x+1.2,h_(x+1.2,z-.1)+.30,z-.1,1,1.35);continue;}
     pau(mad,V(x,y-.4,z),V(x+tx,y+h,z+tz),.18,.17,r_(.7,.95),{fim:.82,e:.03});const b=.62,A=V(x+tx*.9-cx*.22,y+h-.22,z+tz*.9-cz*.22),B=V(x+tx*.9+cx*b,y+h-.18,z+tz*.9+cz*b);pau(mad,A,B,.10,.09,.8,{n:2});pau(mad,V(x+tx*.7,y+h-.72,z+tz*.7),V(x+tx*.9+cx*.40,y+h-.24,z+tz*.9+cz*.40),.07,.07,.7,{n:1});sino(B.x-cx*.12,B.y-.16,B.z-cz*.12,r_(.95,1.25));
     em(x,z,madF).push([new THREE.TorusGeometry(.17,.016,6,16),M4(x+tx*.55,y+h*.56,z+tz*.55,0,an,0),.55]);}}

  /* ================= O QUE JÁ ESTAVA AQUI ================= */
  V8.megas=[];for(let i=0;i<13;i++){if(i===3||i===9)continue;const a=i/13*6.283+.22;for(let r=16;r<27;r+=.5){const x=3+Math.cos(a)*r*1.04,z=4+Math.sin(a)*r;if(ruaD(x,z)<1.1||casaPerto(x,z,.9)||bate(x,z,.9)||CERCAS.some(c=>seg(x,z,...c)<.9))continue;
      const h=r_(2.5,4.3)*(i%4===1?.62:1);mega(x,z,r_(.95,1.45),h,r_(.55,.8),-a+Math.PI/2+r_(-.2,.2),r_(-.07,.07),r_(-.09,.09),r_(.68,.9),.2);bloqueia(x,z,.72);V8.megas.push([+x.toFixed(1),+z.toFixed(1)]);break;}}
  /* arco enterrado até o ombro, entre as casas do noroeste */
  {const ax=-16.6,az=-23.4,ry=.25,r=3.2,n=9,y0=h_(ax,az)-.75;for(let i=0;i<=n;i++){const a=Math.PI*i/n,X=Math.cos(a)*r,Y=Math.sin(a)*r,x=ax+X*Math.cos(ry),z=az-X*Math.sin(ry);if(i===7)continue;em(x,z,megaM).push([V8.blocoG,M4(x,y0+Y,z,0,ry,a-Math.PI/2+.02,1.16,.95,1.3),r_(.66,.86)]);if(Y<2.2)bloqueia(x,z,.7);}
   bl(ax-3.3,h_(ax-3.3,az+1.6)+.2,az+1.6,1.1,.8,.9,.7,.7);bloqueia(ax-3.3,az+1.6,.65);}
  /* o rosto: olhos fechados, boca já na terra. Ninguém na vila diz de quem é */
  {const X0=35.2,Z0=-39.5,W=64,H_=72,g=new THREE.BufferGeometry(),P=[],U=[],C=[],I=[],G=(a,s)=>Math.exp(-(a/s)*(a/s));
   for(let j=0;j<=H_;j++)for(let i=0;i<=W;i++){const u=(i/W-.5)*6.28318,v=j/H_*2-1,pr=Math.pow(Math.max(0,1-Math.pow(Math.abs(v),3.2)),.46)*(1-.20*ss(-.15,-1,v)+.05*G(v-.33,.2)),cx=Math.sin(u),cz=Math.cos(u),fr=Math.max(0,cz),px=cx*pr,gasto=1-.62*ss(.05,.62,px);
     let d=0;if(fr>0){const f=ss(0,.35,fr);d+=.40*G(px,.10+.07*ss(.2,-.16,v))*ss(.30,.22,v)*ss(-.24,-.12,v)*(.45+.55*ss(.28,-.14,v));d+=.17*G(v-.30,.065)*G(px,.58);for(const s of[-1,1]){d-=.20*G(px-s*.34,.19)*G(v-.16,.10);d+=.11*G(px-s*.34,.14)*G(v-.135,.05);d-=.05*G(px-s*.34,.17)*G(v-.095,.014);d+=.07*G(px-s*.50,.20)*G(v+.12,.18);}
       d+=.10*G(px,.22)*(G(v+.40,.040)+G(v+.505,.045));d-=.07*G(px,.26)*G(v+.45,.016);d+=.12*G(px,.22)*G(v+.72,.10);d+=.10*G(px,.30)*ss(.36,.5,v);d*=f*gasto*1.45;}
     const e=V8.fbm(cx*2.3+5,v*2.6+cz*2.1+9,4)-.5,q=1+e*.13;const r=1.62*pr*q;P.push(cx*r+cx*d*1.1,v*2.55*(1+e*.04),cz*r*.92+d*1.7);U.push(i/W*4,j/H_*2);const c=clamp(.80+e*.5+d*1.15-ss(-.2,-.9,v)*.2,.3,1.2);C.push(c,c,c*.98);}
   for(let j=0;j<H_;j++)for(let i=0;i<W;i++){const a=j*(W+1)+i;I.push(a,a+1,a+W+2,a,a+W+2,a+W+1);}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
   em(X0,Z0,megaM).push([g,M4(X0,h_(X0,Z0)+1.15,Z0,-.30,.95,.16,1.3,1.3,1.3),1.1,1]);bloqueia(X0,Z0,1.9);}

  /* ================= QUATRO BANCAS ================= */
  const cor=(g,h,v=.18)=>{const c=new THREE.Color(h),p=g.attributes.position,k=[];for(let i=0;i<p.count;i++){const q=1-v+V8.noise(p.getX(i)*19+p.getZ(i)*13,p.getY(i)*17)*v*2;k.push(c.r*q,c.g*q,c.b*q);}g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));return g;};
  const comM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.85,vertexColors:true});
  const bola=(sx,sy,sz,h)=>{const g=new THREE.SphereGeometry(1,14,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const n=1+(V8.noise(p.getX(i)*2+sx*40,p.getY(i)*2+p.getZ(i)*2)-.5)*.16;p.setXYZ(i,p.getX(i)*sx*n,p.getY(i)*sy*n,p.getZ(i)*sz*n);}g.computeVertexNormals();return cor(g,h);};
  const pao=bola(.15,.075,.10,0x8a5a2c),nabo=bola(.062,.058,.062,0xb9a892),couve=bola(.12,.10,.12,0x55663c),maca=bola(.042,.040,.042,0x7c2f24),peixe=(()=>{const g=new THREE.SphereGeometry(1,14,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),q=1-.35*ss(.2,-.8,x),f=x<-.82?2.2:1;p.setXYZ(i,x*.20,p.getY(i)*.032*q,p.getZ(i)*.055*q*f);}g.computeVertexNormals();return cor(g,0x7d837f,.28);})();
  const BANCAS=[[8.9,16.7,0x6b2c28,'pao'],[-2.8,17.0,0x55603f,'horta'],[7.7,-8.3,0x6a5638,'barro'],[-10.4,4.5,0x4a5560,'peixe']];V8.bancas=BANCAS;
  for(const[bx,bz,tom,que]of BANCAS){const ry=Math.atan2(3-bx,4-bz),c=Math.cos(ry),s=Math.sin(ry),Q=(a,f)=>[bx+a*c+f*s,bz-a*s+f*c],y=h_(bx,bz),mad=em(bx,bz,madF),lado=V(c,0,-s),T=(a,f,q)=>{const[x,z]=Q(a,f);return V(x,q,z);};
    for(const a of[-1.65,1.65])for(const f of[-.95,.95]){const[x,z]=Q(a,f);pau(mad,V(x,h_(x,z)-.25,z),V(x+r_(-.04,.04),y+(f>0?2.45:2.12),z+r_(-.04,.04)),.12,.12,r_(.75,.95),{lado,e:.02});}
    for(const f of[-.95,.95])pau(mad,T(-1.85,f,y+(f>0?2.45:2.12)),T(1.85,f,y+(f>0?2.45:2.12)),.10,.09,.8,{lado:V(0,1,0)});for(const a of[-1.65,1.65])pau(mad,T(a,.95,y+2.43),T(a,-.95,y+2.10),.08,.08,.75,{lado:V(0,1,0)});
    for(let i=0;i<4;i++)pau(mad,T(-1.72,.28+i*.21,y+.92+r_(-.006,.006)),T(1.72,.28+i*.21,y+.92+r_(-.006,.006)),.045,.20,r_(.75,1.1),{lado:V(0,1,0),e:.008});for(const a of[-1.4,1.4])for(const f of[.32,.86])pau(mad,T(a,f,y-.15),T(a,f,y+.90),.09,.09,.75,{lado});for(const a of[-1.4,1.4])pau(mad,T(a,.28,y+.30),T(a,.9,y+.30),.06,.06,.7);
    /* toldo: pano cansado, barriga entre os paus, barra desfiada */
    {const n=18,m=10,P=[],U=[],C=[],I=[],co=new THREE.Color(tom);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,a=mix(-1.95,1.95,u),f=mix(-1.15,1.42,v),fora=ss(.82,1,v),yy=y+mix(2.10,2.52,v)-.15*Math.sin(u*3.1416)*Math.sin(Math.min(1,v/.86)*3.1416)-.22*fora+(V8.noise(u*7+bx,v*5)-.5)*.07-(j===m?R()*.06:0);const[x,z]=Q(a,f);P.push(x,yy,z);U.push(u*2.4,v*1.6);const q=(.75+V8.noise(u*5+bz,v*4)*.5)*(Math.floor(u*8)%2?1:1.22);C.push(co.r*q*2.1,co.g*q*2.1,co.b*q*2.1);}
     for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;I.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();em(bx,bz,panoV).push([g,new THREE.Matrix4(),1]);}
    const poe=(g,a,f,q,s=1,rr=R()*6)=>{const[x,z]=Q(a,f);em(bx,bz,comM).push([g,M4(x,y+.945+q,z,0,rr,0,s,s,s),r_(.75,1.05)]);},ob=(id,a,f,q,s=1,r=R()*6)=>{const[x,z]=Q(a,f);poeObj(id,x,y+q,z,r,s);};
    if(que==='pao'){for(let i=0;i<9;i++)poe(pao,-1.35+(i%5)*.34,.45+(i/5|0)*.28,.07,r_(.9,1.15));for(let i=0;i<3;i++)poe(pao,-1.15+i*.36,.58,.19,1);ob('cesto',.75,.55,.945,.8);for(let i=0;i<9;i++)poe(maca,.75+r_(-.14,.14),.55+r_(-.14,.14),.16+R()*.07);ob('jarra',1.4,.5,.945,1);}
    else if(que==='horta'){for(let i=0;i<7;i++)poe(couve,-1.3+(i%4)*.30,.44+(i/4|0)*.30,.09,r_(.85,1.15));for(let i=0;i<16;i++)poe(nabo,.15+(i%6)*.15,.40+(i/6|0)*.16,.055,r_(.8,1.2));ob('cesto',1.35,.6,.945,.8);}
    else if(que==='barro'){for(const[id,a,f,q]of[['pote',-1.3,.5,1.1],['pote',-.9,.62,.85],['jarra',-.45,.45,1.1],['jarra',-.15,.7,1],['tigela',.25,.45,1.3],['tigela',.6,.62,1.3],['panela',1.05,.55,.9],['castical',1.45,.45,1]])ob(id,a,f,.945,q);}
    else{for(let i=0;i<11;i++)poe(peixe,-1.35+(i%6)*.30,.44+(i/6|0)*.26,.035,r_(.85,1.15),ry+r_(-.2,.2)+1.4);ob('balde',.95,.55,.945,.8);ob('tigela',1.4,.5,.945,1.2);for(let i=0;i<6;i++){const[x,z]=Q(-1.3+i*.5,.93);em(bx,bz,comM).push([peixe,M4(x,y+2.10,z,0,ry,1.5),.7]);em(bx,bz,ferF).push([new THREE.CylinderGeometry(.005,.005,.2,4),M4(x,y+2.33,z),.5]);}}
    ob('caixote',-1.2,-.45,0,1,ry+.2);ob(que==='peixe'?'balde':'cesto',.9,-.5,0,1);if(que!=='barro')ob('caixote',-1.15,-.42,.46,.8,ry-.3);
    {const[a,b]=Q(-1.6,0),[c2,d]=Q(1.6,0);V8.muro(a,b,c2,d,.92);}}

  /* ================= MONTAGEM ================= */
  for(const s of SET.values())V8.silhueta([...s.values()].flat());
  let n=0,tri=0;for(const s of SET.values())for(const[m,L]of s){if(m===V8.rockM||m===megaM)for(const q of L)if(!q[3]){q[0]=naEscala(q[0],q[1]);q[2]*=m===megaM?1.2:1.7;}const o=V8.junta(L,m,'vila',false);n++;tri+=o.geometry.index.count/3;}V8.vilaConta=[n,Math.round(tri),V8.pedrasVila];
  /* trigo não nasce na rua */
  {const m=new THREE.Matrix4(),z0=new THREE.Matrix4().makeScale(0,0,0);for(const o of scene.children)if(o.isInstancedMesh&&/^(trigo|couve)$/.test(o.userData.tag||'')){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);const x=m.elements[12],z=m.elements[14];if(ruaD(x,z)<.5||noMuro(x,z)||PORTOES.some(p=>hyp(p.x-x,p.z-z)<4))o.setMatrixAt(i,z0);}o.instanceMatrix.needsUpdate=true;}}
  /* lampião aceso do fim da tarde até o dia firmar */
  /* gente longe não projeta sombra: ninguém vê e custa um corpo inteiro */
  {const t0=V8.tickPoderes;let T=0;V8.tickPoderes=function(dt){t0(dt);if((T-=dt)>0)return;T=.4;for(const v of villagers){if(!v.g)continue;const s=!v.dentro&&hyp(v.pos.x-player.pos.x,v.pos.z-player.pos.z)<17;if(v.somb===s)continue;v.somb=s;v.g.traverse(m=>{if(m.isMesh){if(m.userData.cs===undefined)m.userData.cs=m.castShadow;m.castShadow=s&&m.userData.cs;}});}};}
  const _t=V8.tickPoderes;V8.tickPoderes=function(dt){_t(dt);const h=dayCycle.hour,a=V8.ciclo&&V8.ciclo.ativo?V8.ciclo.luzes:Math.max(ss(17.2,18.6,h),ss(7.4,6.2,h));glM.opacity=a*(.82+.12*Math.sin(performance.now()*.011)+.06*Math.sin(performance.now()*.027));const v=a>.02&&player.zone==='vila';for(const s of luzes)s.visible=v;};
  V8.placaFim();
}
