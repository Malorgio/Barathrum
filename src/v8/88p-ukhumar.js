/* ---------- V8.27b — UKHUMAR: A OBRA ----------
   Pedra vermelha de grão grosso, pigmento nos olhos, nada de ferro. Cada casa é um rosto:
   a testa é a laje de cima, os olhos são as janelas, a boca é a porta. As quatro cabeças
   das quinas são do mesmo jeito, só que do tamanho de torres, com braseiro no pé. A quinta
   está pela metade: um olho pronto, o resto em bloco, e andaime. Planta em 16i. */
{
  const {ss,mix}=V8,K=V8.ukhumar,{H0,CASAS,CABECAS,QUINTA,LAGO,PRACA,RUAS,LR,RM,OFICINA,PRESENTES,mundo,local,ang}=K,hyp=Math.hypot,R=V8.rnd(8821),r_=(a,b)=>a+(b-a)*R();
  const {tela}=V8.oficina,madF=V8.oficina.madF;
  const raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ================= MATÉRIA ================= */
  const verT=tela(512,512,(g,w,h)=>{g.fillStyle='#5a2a1a';g.fillRect(0,0,w,h);for(let j=0;j<10;j++){const y=j*h/10;g.fillStyle=`rgba(${R()<.5?'150,70,40':'110,50,30'},.5)`;g.fillRect(0,y,w,h/10*r_(.6,1));}
    for(let n=0;n<4000;n++){const k=R();g.fillStyle=`rgba(${k<.4?'60,24,14':k<.8?'190,110,70':'140,90,60'},${.1+R()*.25})`;g.fillRect(R()*w,R()*h,1+R()*4,1+R()*2);}});
  verT.repeat.set(.25,.25);
  const pedM=new THREE.MeshStandardMaterial({map:verT,bumpMap:verT,bumpScale:2.5,roughness:.95,vertexColors:true});pedM.userData.v8a=true;
  const lajT=tela(1024,1024,(g,w,h)=>{g.fillStyle='#a08462';g.fillRect(0,0,w,h);for(let n=0;n<70;n++){g.fillStyle=`rgba(${R()<.5?'120,96,68':'196,176,140'},${r_(.06,.16)})`;g.beginPath();g.ellipse(R()*w,R()*h,r_(30,140),r_(20,90),R()*3,0,7);g.fill();}
    for(let n=0;n<50000;n++){const k=R();g.fillStyle=`rgba(${k<.4?'110,86,60':k<.8?'190,168,132':'146,118,88'},${.06+R()*.18})`;g.fillRect(R()*w,R()*h,1+R()*4,1+R()*3);}
    for(let n=0;n<1600;n++){const x=R()*w,y=R()*h,r=r_(1.5,5),k=r_(.6,1.1);g.fillStyle=`rgb(${150*k|0},${128*k|0},${100*k|0})`;g.beginPath();g.ellipse(x,y,r,r*r_(.6,1),R()*3,0,7);g.fill();g.fillStyle='rgba(60,44,30,.35)';g.fillRect(x-r*.6,y+r*.6,r*1.2,1.5);}
    for(let n=0;n<26;n++){let x=R()*w,y=R()*h;g.strokeStyle=`rgba(90,68,46,${r_(.2,.4)})`;g.lineWidth=r_(.6,1.5);g.beginPath();g.moveTo(x,y);for(let k=0;k<12;k++){x+=r_(-18,18);y+=r_(-18,18);g.lineTo(x,y);}g.stroke();}});/* terra batida da mesa, com cascalho */
  lajT.repeat.set(.2,.2);
  const pisoM=new THREE.MeshStandardMaterial({map:lajT,bumpMap:lajT,bumpScale:2,roughness:.92,vertexColors:true});pisoM.userData.v8a=true;
  const pigM=new THREE.MeshStandardMaterial({color:0xd8c8a0,roughness:.8,vertexColors:true});/* o branco de cal dos olhos */
  const janM=new THREE.MeshStandardMaterial({color:0x140c08,emissive:0xff8a3a,emissiveIntensity:0,roughness:.4});
  const pretoM=new THREE.MeshBasicMaterial({color:0x070403});
  const L={ped:[],piso:[],pig:[],mad:[],jan:[],preto:[]};
  const _cx=new Map(),caixa=(w,h,d)=>{const k=[w,h,d].map(q=>q.toFixed(2)).join();let g=_cx.get(k);if(g)return g;g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const q=f*4+i;uv.setXY(q,uv.getX(q)*dims[f][0],uv.getY(q)*dims[f][1]);}_cx.set(k,g);return g;};
  const E_=new THREE.Euler(0,0,0,'YXZ');
  const base=(u,v,y,ry)=>{const[x,z]=mundo(u,v);return new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z);};
  const em=(B,lx,ly,lz,rx=0,ry=0,rz=0)=>B.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(E_.set(rx,ry,rz)).setPosition(lx,ly,lz));
  /* ================= CHÃO ================= */
  L.piso.push([new THREE.CylinderGeometry(RM,RM+1.5,3.5,64,1,true),base(0,0,H0-1.8,0),.8]);/* com rodapé: a beira da mesa não flutua */
  /* ================= ROSTOS ================= */
  /* um rosto na frente (+z) de uma caixa w×h: testa, olhos, nariz, boca e as listras de pigmento */
  const rosto=(B,w,h,z,porta,esc=1,meio=false)=>{const s=esc,yo=h*.62,ex=w*.2;
    L.ped.push([caixa(w*.92,h*.09,.6*s),em(B,0,h*.78,z+.3*s),.75]);/* testa */
    for(const sx of[-1,1]){if(meio&&sx>0)continue;L.pig.push([caixa(w*.2,h*.1,.06),em(B,sx*ex,yo,z+.04),.9]);L.jan.push([caixa(w*.09,h*.08,.08),em(B,sx*ex,yo,z+.06),1]);}
    if(meio)return;
    L.ped.push([caixa(w*.11,h*.22,.9*s),em(B,0,h*.47,z+.35*s,-.28),.72]);/* nariz */
    for(const sx of[-1,1])L.pig.push([caixa(w*.05,h*.32,.05),em(B,sx*w*.3,h*.42,z+.04),.55]);
    if(porta)L.preto.push([caixa(Math.min(1.5,w*.18),Math.min(2.3,h*.3),.08),em(B,0,Math.min(1.15,h*.15),z+.05),1]);
    else L.preto.push([caixa(w*.36,h*.07,.1),em(B,0,h*.26,z+.05),1]);};
  /* ================= A CIDADE DE BARRO (Pérsia, Babilônia) =================
     Casas de barro caiado de cantos moles, vigas para fora, platibanda; tecido nos varais de
     telhado a telhado; a via processional de lajes do portão de tijolo vidrado ao lago e ao
     zigurate; muralha de barro de ameias em degrau. Modelos CC BY em assets/ukhumar.bin. */
  const {VIAS,RW,GATE,ZIG,MURO,CI}=K;
  const AC=(()=>{const s=atob(V8_UKH),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);const n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n,TLd=new THREE.TextureLoader(),
    tx=(r,png)=>{if(!r)return null;const t=TLd.load(URL.createObjectURL(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])],{type:png?'image/png':'image/jpeg'})));t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;},O={};
    for(const q of h)O[q.id]=()=>q.ms||(q.ms=q.pt.map(p=>{const C=(T_,r)=>new T_(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),P=C(Uint16Array,p.p),f=new Float32Array(P.length);for(let i=0;i<P.length;i++)f[i]=p.mi[i%3]+P[i]/65535*(p.ma[i%3]-p.mi[i%3]);const N=C(Int8Array,p.n),nf=new Float32Array(N.length);for(let i=0;i<N.length;i++)nf[i]=N[i]/127;
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(C(Uint16Array,p.i),1));g.computeBoundingBox();
      const c=tx(p.c,p.a);if(c)c.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:c,normalMap:tx(p.r),roughness:.85,alphaTest:p.a?.45:0,side:p.a||p.d?THREE.DoubleSide:THREE.FrontSide});if(!c&&p.k)m.color.setRGB(...p.k);m.name=p.m||'';m.userData.v8a=true;return{g,m};}));return O;})();
  V8.ukhAcervo=AC;
  /* peça do acervo de altura dada, pé no chão, de frente para (du,dv) */
  const peca=(id,alt,u,v,du,dv,dy=0,tom)=>{const G=new THREE.Group(),bb=new THREE.Box3();for(const p of AC[id]())bb.union(p.g.boundingBox);const k=alt/(bb.max.y-bb.min.y),c=bb.getCenter(new THREE.Vector3());
    for(const p of AC[id]()){const m=new THREE.Mesh(p.g,tom?tom(p.m):p.m);m.scale.setScalar(k);m.position.set(-c.x*k,-bb.min.y*k,-c.z*k);m.castShadow=m.receiveShadow=true;m.userData.keep=true;G.add(m);}
    const[x,z]=mundo(u,v);G.position.set(x,K.hU(u,v)+dy,z);G.rotation.y=ang(du,dv);G.userData.keep=true;raiz.add(G);return G;};
  const tinge=(hex,semMapa)=>m=>{const q=m.clone();q.color.setHex(hex);if(semMapa)q.map=null;q.roughness=.85;return q;};
  /* ---- matéria ---- */
  const gasta=(g,w,h,base,mancha,claro)=>{for(let n=0;n<70;n++){g.fillStyle=`rgba(${R()<.5?mancha:claro},${r_(.03,.09)})`;g.beginPath();g.ellipse(R()*w,R()*h,r_(15,90),r_(10,60),R()*3,0,7);g.fill();}};
  const calT=tela(512,512,(g,w,h)=>{g.fillStyle='#d2c6ae';g.fillRect(0,0,w,h);gasta(g,w,h,0,'150,128,96','245,238,220');for(let n=0;n<18000;n++){const k=R();g.fillStyle=`rgba(${k<.5?'238,230,212':'150,132,104'},${.04+R()*.1})`;const s=1+R()*6;g.fillRect(R()*w,R()*h,s,s*.7);}
    /* falhas do reboco: o adobe aparece, com a borda do reboco mais clara */
    for(let n=0;n<7;n++){const cx=R()*w,cy=R()*h,r=r_(14,42),P=[];for(let k=0;k<11;k++){const a=k/11*Math.PI*2;P.push([cx+Math.cos(a)*r*r_(.5,1.2),cy+Math.sin(a)*r*r_(.4,.9)]);}
      g.fillStyle='rgba(240,232,214,.9)';g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x+2,y+2):g.moveTo(x+2,y+2));g.fill();g.fillStyle='#8e6e4c';g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill();g.save();g.clip();
      for(let y=cy-r;y<cy+r;y+=9){for(let x=cx-r-((y/9|0)%2)*9;x<cx+r;x+=18){g.fillStyle=`rgb(${150*r_(.8,1.05)|0},${116*r_(.8,1.05)|0},${80|0})`;g.fillRect(x+1,y+1,16,7);}}g.restore();}
    for(let n=0;n<34;n++){let x=R()*w,y=R()*h;g.strokeStyle=`rgba(96,78,58,${r_(.25,.45)})`;g.lineWidth=r_(.6,1.4);g.beginPath();g.moveTo(x,y);for(let k=0;k<10;k++){x+=r_(-12,12);y+=r_(3,15);g.lineTo(x,y);}g.stroke();}
    for(let n=0;n<50;n++){const x=R()*w,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(110,92,68,.16)');gr.addColorStop(1,'rgba(110,92,68,0)');g.fillStyle=gr;g.fillRect(x,R()*h*.3,2+R()*7,h*r_(.1,.5));}});
  calT.repeat.set(.22,.22);const calM=new THREE.MeshStandardMaterial({map:calT,bumpMap:calT,bumpScale:1.2,roughness:.96,vertexColors:true});calM.userData.v8a=true;
  const barT=tela(512,512,(g,w,h)=>{g.fillStyle='#6e5438';g.fillRect(0,0,w,h);for(let j=0;j<16;j++){let x=-(j%2)*24-R()*10;while(x<w){const bw=r_(40,52),k=r_(.78,1.08),y=j*32+r_(1,3);g.fillStyle=`rgb(${168*k|0},${134*k|0},${96*k|0})`;g.beginPath();g.moveTo(x+r_(2,5),y+r_(1,3));g.lineTo(x+bw-r_(2,5),y+r_(1,3));g.lineTo(x+bw-r_(1,4),y+r_(25,29));g.lineTo(x+r_(1,4),y+r_(25,29));g.fill();
      if(R()<.2){g.fillStyle='rgba(70,50,32,.5)';g.beginPath();g.ellipse(x+r_(5,bw-5),y+r_(4,24),r_(3,9),r_(2,6),R()*3,0,7);g.fill();}x+=bw;}}
    for(let n=0;n<6;n++){g.fillStyle=`rgba(196,178,146,${r_(.5,.8)})`;g.beginPath();const cx=R()*w,cy=R()*h;for(let k=0;k<9;k++){const a=k/9*Math.PI*2,r=r_(14,40);k?g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.7):g.moveTo(cx+r,cy);}g.fill();}
    for(let n=0;n<8000;n++){g.fillStyle=`rgba(${R()<.5?'60,42,28':'206,182,146'},${R()*.14})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*2);}gasta(g,w,h,0,'70,50,32','220,200,160');});
  barT.repeat.set(.18,.18);const barM=new THREE.MeshStandardMaterial({map:barT,bumpMap:barT,bumpScale:1.6,roughness:.97,vertexColors:true});barM.userData.v8a=true;
  const peT=tela(256,256,(g,w,h)=>{g.fillStyle='#8c6e50';g.fillRect(0,0,w,h);for(let n=0;n<5000;n++){g.fillStyle=`rgba(${R()<.5?'60,44,30':'170,140,104'},${.05+R()*.15})`;g.fillRect(R()*w,R()*h,1+R()*4,1+R()*3);}});
  peT.repeat.set(.3,.3);const peM=new THREE.MeshStandardMaterial({map:peT,roughness:1,vertexColors:true});peM.userData.v8a=true;
  const lajeT=tela(512,512,(g,w,h)=>{g.fillStyle='#6e604c';g.fillRect(0,0,w,h);for(let j=0;j<8;j++){let x=-R()*60;while(x<w){const l=r_(50,110),k=r_(.8,1.05);g.fillStyle=`rgb(${158*k|0},${140*k|0},${110*k|0})`;g.fillRect(x+3,j*64+3,l-6,58);x+=l;}}for(let n=0;n<5000;n++){g.fillStyle=`rgba(${R()<.5?'80,66,50':'220,206,180'},${R()*.1})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*3);}});
  lajeT.repeat.set(.25,.25);const lajeM=new THREE.MeshStandardMaterial({map:lajeT,bumpMap:lajeT,bumpScale:1.2,roughness:.92,vertexColors:true,side:THREE.DoubleSide});lajeM.userData.v8a=true;
  const tetoM=new THREE.MeshStandardMaterial({color:0x9a8768,roughness:1,vertexColors:true}),cordaM=new THREE.MeshStandardMaterial({color:0x4e4232,roughness:1});
  const tecido=(base,lista)=>{const t=tela(128,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);if(lista){g.fillStyle=lista;for(let y=0;y<h;y+=32){g.fillRect(0,y+4,w,6);g.fillRect(0,y+14,w,2);}}for(let n=0;n<1500;n++){g.fillStyle=`rgba(0,0,0,${R()*.07})`;g.fillRect(R()*w,R()*h,1,3);}});const m=new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.95,vertexColors:true});m.userData.v8a=true;return m;};
  const PANOS=[tecido('#7e3024','#b8944a'),tecido('#2c3b58','#a89a7c'),tecido('#a6803a'),tecido('#c9bea4','#74302a'),tecido('#55603f'),tecido('#62283a','#c8b48a'),tecido('#cfc6ae')];
  const tapT=c=>tela(128,192,(g,w,h)=>{g.fillStyle=c[0];g.fillRect(0,0,w,h);g.strokeStyle=c[1];g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.lineWidth=3;g.strokeRect(18,18,w-36,h-36);g.fillStyle=c[2];for(let k=0;k<3;k++){g.beginPath();const y=h*(.3+k*.2);g.moveTo(w/2,y-14);g.lineTo(w/2+18,y);g.lineTo(w/2,y+14);g.lineTo(w/2-18,y);g.fill();}for(let n=0;n<900;n++){g.fillStyle=`rgba(0,0,0,${R()*.1})`;g.fillRect(R()*w,R()*h,2,2);}});
  const TAPS=[['#6e2820','#b8944a','#22304a'],['#25344e','#a88a52','#6e2820'],['#7a522a','#2a2a30','#bfae88']].map(c=>{const m=new THREE.MeshStandardMaterial({map:tapT(c),side:THREE.DoubleSide,roughness:1,vertexColors:true});m.userData.v8a=true;return m;});
  const folT=tela(64,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#44522a';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();for(let y=8;y<h;y+=5){const l=(w/2-2)*Math.sin(y/h*Math.PI);g.strokeStyle=`rgb(${46+R()*18|0},${62+R()*22|0},${30+R()*10|0})`;g.lineWidth=2;g.beginPath();g.moveTo(w/2,y);g.lineTo(w/2-l,y+8);g.moveTo(w/2,y);g.lineTo(w/2+l,y+8);g.stroke();}});
  const palmaM=new THREE.MeshStandardMaterial({map:folT,alphaTest:.4,side:THREE.DoubleSide,roughness:.9,color:0x8a9070,vertexColors:true});
  const heraT=tela(128,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let n=0;n<1500;n++){const y=h*Math.pow(R(),1.25),x=w/2+Math.sin(y*.04+n%5)*w*.16+r_(-1,1)*w*.4*(1-.55*y/h);const k=R();g.fillStyle=`rgb(${30+k*22|0},${44+k*28|0},${22+k*10|0})`;g.beginPath();g.ellipse(x,y,r_(3,6),r_(2,3),R()*3,0,7);g.fill();}
    for(let n=0;n<26;n++){g.fillStyle=R()<.5?'#8a3a48':'#b89a4a';g.beginPath();g.arc(R()*w,R()*h*.8,2,0,7);g.fill();}});
  const heraM=new THREE.MeshStandardMaterial({map:heraT,alphaTest:.45,side:THREE.DoubleSide,roughness:.9,vertexColors:true});
  const moitaM=new THREE.MeshStandardMaterial({color:0x3c4f2a,roughness:.9,flatShading:true,vertexColors:true}),troncoM=new THREE.MeshStandardMaterial({color:0x5e4a38,roughness:1,vertexColors:true});
  for(const k of['cal','bar','pe','laje','teto','corda','palma','hera','moita','tronco','tap0','tap1','tap2'])L[k]=[];PANOS.forEach((_,i)=>L['p'+i]=[]);
  /* ---- caixa de cantos moles, um pouco mais estreita em cima ---- */
  const _mole=new Map(),mole=(w,d,h,r=.35)=>{const key=[w,d,h,r].map(q=>q.toFixed(2)).join();let g0=_mole.get(key);if(g0)return g0;const s=new THREE.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
    const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2,curveSegments:3});g.rotateX(-Math.PI/2);const p=g.attributes.position;
    for(let i=0;i<p.count;i++){const y=p.getY(i),k=1-.03*Math.max(0,y)/h;p.setXYZ(i,p.getX(i)*k+Math.sin(y*1.7+p.getZ(i))*.03,y,p.getZ(i)*k+Math.sin(y*1.3+p.getX(i))*.03);}g.computeVertexNormals();_mole.set(key,g);return g;};
  const VIG=new THREE.CylinderGeometry(.085,.1,.62,6);VIG.rotateX(Math.PI/2);
  const pano=(B,x,y,z,w,h,ry,k)=>{const g=new THREE.PlaneGeometry(w,h,3,3),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*3+k)*.05+(q.getY(i)<0?(-q.getY(i))*.07:0));g.computeVertexNormals();L['p'+(k%PANOS.length)].push([g,em(B,x,y,z,0,ry),r_(.85,1.05)]);};
  /* ---- matéria das casas novas: arenito, azulejo, treliça, friso, sujeira ---- */
  const arenT=tela(512,512,(g,w,h)=>{g.fillStyle='#8c7350';g.fillRect(0,0,w,h);for(let j=0;j<10;j++){let x=-(j%2)*30-R()*20;const bh=h/10;while(x<w){const l=r_(44,86),k=r_(.84,1.06),y=j*bh;g.fillStyle=`rgb(${198*k|0},${172*k|0},${126*k|0})`;g.fillRect(x+2,y+2,l-4,bh-4);
      for(let q=0;q<4;q++){g.fillStyle=`rgba(${R()<.5?'120,96,64':'226,206,166'},${r_(.08,.2)})`;g.beginPath();g.ellipse(x+R()*l,y+R()*bh,r_(4,16),r_(3,10),R()*3,0,7);g.fill();}
      for(const[cx,cy]of[[x+2,y+2],[x+l-2,y+2],[x+2,y+bh-2],[x+l-2,y+bh-2]])if(R()<.45){g.fillStyle='rgba(120,94,62,.75)';g.beginPath();g.ellipse(cx,cy,r_(3,9),r_(2,7),R()*3,0,7);g.fill();}x+=l;}}
    for(let n=0;n<12000;n++){g.fillStyle=`rgba(${R()<.5?'100,78,52':'236,218,180'},${R()*.13})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*3);}gasta(g,w,h,0,'96,74,48','236,220,186');
    for(let n=0;n<30;n++){const x=R()*w,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(90,70,46,.18)');gr.addColorStop(1,'rgba(90,70,46,0)');g.fillStyle=gr;g.fillRect(x,R()*h*.4,2+R()*6,h*r_(.15,.45));}});
  arenT.repeat.set(.25,.25);const arenM=new THREE.MeshStandardMaterial({map:arenT,bumpMap:arenT,bumpScale:1.4,roughness:.95,vertexColors:true});arenM.userData.v8a=true;
  const azuT=tela(256,256,(g,w,h)=>{g.fillStyle='#1d3a3c';g.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const k=r_(.75,1.1),q=R()<.12;g.fillStyle=q?`rgb(${40*k|0},${70*k|0},${120*k|0})`:`rgb(${48*k|0},${128*k|0},${126*k|0})`;g.fillRect(i*16+1,j*16+1,14,14);}
    for(let n=0;n<2500;n++){g.fillStyle=`rgba(${R()<.5?'20,20,16':'200,190,160'},${R()*.18})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*2);}});
  azuT.repeat.set(.5,.5);const azuM=new THREE.MeshStandardMaterial({map:azuT,roughness:.45,metalness:.05,vertexColors:true});azuM.userData.v8a=true;
  const trelT=tela(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#3a2a1c';g.lineWidth=5;for(let i=-w;i<2*w;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke();g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke();}g.lineWidth=8;g.strokeRect(0,0,w,h);});
  trelT.repeat.set(1.6,1.6);const trelM=new THREE.MeshStandardMaterial({map:trelT,alphaTest:.5,side:THREE.DoubleSide,roughness:.9,vertexColors:true});trelM.userData.v8a=true;
  const frizT=tela(256,64,(g,w,h)=>{g.fillStyle='#b8a070';g.fillRect(0,0,w,h);const C=['#2e4a5e','#8a3a28','#3c6a5a','#a8843c'];let x=0,i=0;while(x<w){const c=C[i%4];g.fillStyle=c;g.fillRect(x+3,14,7,h-28);g.fillStyle='#d8c8a0';g.fillRect(x+12,14,3,h-28);x+=18;i++;}
    g.fillStyle='#4a3424';g.fillRect(0,6,w,5);g.fillRect(0,h-11,w,5);for(let n=0;n<3000;n++){g.fillStyle=`rgba(${R()<.6?'206,190,156':'60,44,30'},${R()*.4})`;g.fillRect(R()*w,R()*h,1+R()*5,1+R()*3);}});
  const frizM=new THREE.MeshStandardMaterial({map:frizT,roughness:.95,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2});frizM.userData.v8a=true;
  const sujoT=tela(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(70,52,34,0)');gr.addColorStop(.55,'rgba(80,60,40,.25)');gr.addColorStop(1,'rgba(64,46,30,.62)');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let n=0;n<300;n++){g.fillStyle=`rgba(60,44,28,${R()*.2})`;const y=h*Math.pow(R(),.5);g.fillRect(R()*w,y,1+R()*5,1+R()*4);}});
  sujoT.wrapS=THREE.RepeatWrapping;const sujoM=new THREE.MeshStandardMaterial({map:sujoT,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,vertexColors:true});sujoM.userData.v8a=true;
  const escT=tela(64,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let n=0;n<9;n++){const x=r_(6,w-6),l=h*r_(.4,1),gr=g.createLinearGradient(0,0,0,l);gr.addColorStop(0,'rgba(58,40,26,.55)');gr.addColorStop(1,'rgba(58,40,26,0)');g.fillStyle=gr;g.fillRect(x,0,r_(2,7),l);}});
  const escM=new THREE.MeshStandardMaterial({map:escT,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,vertexColors:true});escM.userData.v8a=true;
  for(const k of['ocre','aren','azu','trel','friz','sujo','esc'])L[k]=[];
  const ocreM=calM.clone();ocreM.color.setHex(0xe2c49a);ocreM.userData.v8a=true;
  /* ---- formas: arco quebrado, cúpula persa, coluna papiriforme, caixa de cantos moles com talude ---- */
  const _arc=new Map(),arco=(W,H)=>{const k=W.toFixed(2)+H.toFixed(2);let g=_arc.get(k);if(g)return g;const s=new THREE.Shape(),a=W/2,hs=H-W*.62;s.moveTo(-a,0);s.lineTo(a,0);s.lineTo(a,hs);s.quadraticCurveTo(a,H-W*.12,0,H);s.quadraticCurveTo(-a,H-W*.12,-a,hs);s.lineTo(-a,0);g=new THREE.ShapeGeometry(s,8);_arc.set(k,g);return g;};
  const _cup=new Map(),cupula=r=>{const k=r.toFixed(2);let g=_cup.get(k);if(g)return g;const P=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI/2,x=r*Math.cos(a);P.push(new THREE.Vector2(Math.max(.02,x),r*Math.sin(a)*1.05+Math.pow(1-x/r,3)*r*.32));}
    g=new THREE.LatheGeometry(P,20);_cup.set(k,g);return g;};
  const _col=new Map(),papiro=(hh,r)=>{const k=hh.toFixed(2)+r;let g=_col.get(k);if(g)return g;const P=[[r*1.5,0],[r*1.5,.18],[r*1.05,.22],[r,.4],[r*.92,hh*.78],[r*1.02,hh*.79],[r*1.02,hh*.82],[r*.95,hh*.83],[r*1.0,hh*.86],[r*1.45,hh*.93],[r*1.62,hh*.98],[r*1.1,hh*.985],[r*1.1,hh]].map(([x,y])=>new THREE.Vector2(x,y));
    g=new THREE.LatheGeometry(P,12);_col.set(k,g);return g;};
  const _mt=new Map(),moleT=(w,d,h,r,tp)=>{const key=[w,d,h,r,tp].map(q=>q.toFixed(2)).join();let g=_mt.get(key);if(g)return g;g=mole(w,d,h,r).clone();const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=1-tp*Math.max(0,y)/h;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}g.computeVertexNormals();_mt.set(key,g);return g;};
  const VIGc=VIG;
  /* sujeira: saia escura no pé das quatro faces e escorridos sob as vigas */
  const sujar=(B,w,d,y0,hh)=>{for(const[x,z,ry,l]of[[0,d/2+.135,0,w+.2],[0,-d/2-.135,Math.PI,w+.2],[w/2+.135,0,Math.PI/2,d+.2],[-w/2-.135,0,-Math.PI/2,d+.2]]){const a=r_(.9,1.7);L.sujo.push([new THREE.PlaneGeometry(l,a),em(B,x,y0+a/2-.15,z,0,ry),r_(.75,1.05)]);}};
  /* janela: escura com verga; às vezes treliça de madeira saliente; às vezes em arco */
  const janela=(B,x,y,z,tipo)=>{if(tipo==='trel'){L.mad.push([caixa(1,.12,.5),em(B,x,y-.62,z+.2),.8],[caixa(1.04,.14,.54),em(B,x,y+.62,z+.2),.8]);L.jan.push([caixa(.8,1.1,.1),em(B,x,y,z),1]);for(const[qx,qz,ry,l]of[[0,.44,0,.9],[-.46,.2,Math.PI/2,.44],[.46,.2,Math.PI/2,.44]])L.trel.push([new THREE.PlaneGeometry(l,1.12),em(B,x+qx,y,z+qz,0,ry),1]);return;}
    if(tipo==='arco'){L.preto.push([arco(.7,1.2),em(B,x,y-.6,z+.03),1]);L.pe.push([caixa(.95,.1,.3),em(B,x,y-.62,z+.1),.9]);return;}
    L.jan.push([caixa(.6,.72,.12),em(B,x,y,z-.04),1]);L.mad.push([caixa(.85,.1,.36),em(B,x,y-.41,z+.1),.8],[caixa(.8,.12,.3),em(B,x,y+.42,z+.08),.8]);};
  /* porta: retângulo de tábuas com verga, ou arco quebrado emoldurado */
  const portaDe=(B,z,tipo,Mold)=>{if(tipo==='arco'){Mold.push([arco(1.7,3.05),em(B,0,0,z+.02),.9]);L.preto.push([arco(1.25,2.6),em(B,0,0,z+.04),1]);L.mad.push([arco(1.1,2.45),em(B,0,0,z+.05),r_(.7,1)]);L.pe.push([caixa(1.6,.16,.55),em(B,0,.06,z+.28),1]);return;}
    L.preto.push([caixa(1.2,2.2,.1),em(B,0,1.1,z+.01),1]);L.mad.push([caixa(1.06,2.06,.06),em(B,0,1.03,z+.05),r_(.7,1)],[caixa(1.6,.18,.46),em(B,0,2.3,z+.2),.8]);L.pe.push([caixa(1.4,.16,.5),em(B,0,.06,z+.28),1]);};
  const dentro=[];
  for(const c of CASAS){const B=base(c.u,c.v,c.y,ang(c.du,c.dv)),w=c.w,d=c.d,h=c.h,t=r_(.82,1.04),fz=d/2,rb=R(),eg=c.tipo==='egito';
    const PAR=eg?L.aren:rb<.2?L.bar:rb<.45?L.ocre:L.cal,F_=fz+.12,S_=w/2+.12;
    if(c.aberta){const e=.3,pg=.8;for(const[x,z,a,b]of[[0,-d/2+e/2,w,e],[-w/2+e/2,0,e,d],[w/2-e/2,0,e,d]])PAR.push([caixa(a,h,b),em(B,x,h/2-.2,z),t]);
      for(const s of[-1,1])PAR.push([caixa((w-2*pg)/2,h,e),em(B,s*(w/2+pg)/2,h/2-.2,d/2-e/2),t]);PAR.push([caixa(2*pg,h-2.4,e),em(B,0,2.4+(h-2.4)/2-.2,d/2-e/2),t]);
      PAR.push([caixa(w,.3,d),em(B,0,h-.15,0),t*.95]);PAR.push([mole(w+.08,d+.08,.45,.3),em(B,0,h-.05,0),t]);L.teto.push([caixa(w-.5,.1,d-.5),em(B,0,h+.2,0),r_(.9,1.05)]);
      L.pe.push([caixa(w+.1,.45,.12),em(B,0,.02,d/2+.02),1]);L.mad.push([caixa(2*pg+.6,.18,.5),em(B,0,2.42,d/2),.8]);sujar(B,w-.24,d-.24,0,h);dentro.push(c);}
    else{/* corpo; o egípcio tem talude e cornija de gola */
      PAR.push([eg?moleT(w,d,h,.12,.09):mole(w,d,h),em(B,0,-.2,0),t]);L.pe.push([mole(w+.14,d+.14,1.7,.4),em(B,0,-1.45,0),r_(.8,1)]);sujar(B,w,d,0,h);
      if(eg){const k=1-.09;for(const[e,y,a]of[[.1,h-.25,.26],[.3,h+.0,.2],[.5,h+.18,.14]])L.aren.push([caixa((w+.24)*k+e,a,(d+.24)*k+e),em(B,0,y,0),t*.97]);
        L.friz.push([new THREE.PlaneGeometry((w+.24)*k-.4,.5),em(B,0,h-.62,F_*(1-.09*(h-.4)/h)+.03),1]);L.teto.push([caixa((w+.24)*k-.3,.1,(d+.24)*k-.3),em(B,0,h+.28,0),.9]);
        if(!c.sobe&&R()<.45){/* pórtico de duas colunas papiriformes */const ch=h-.25;for(const s of[-1,1])L.aren.push([papiro(ch,.26),em(B,s*w*.27,0,F_+1.25),t],[caixa(.9,.25,.9),em(B,s*w*.27,.12,F_+1.25),t*.95]);L.aren.push([caixa(w*.54+.9,.4,.8),em(B,0,ch+.2,F_+1.25),t*.95],[caixa(w*.54+1.1,.18,1),em(B,0,ch+.48,F_+1.25),t*.9]);}}
      else if(c.sobe){/* terraço que se pisa: piso em h+.28 e parapeito vazado, aberto no canto da escada */
        PAR.push([caixa(w+.24,.45,d+.24),em(B,0,h+.055,0),t]);L.teto.push([caixa(w-.1,.04,d-.1),em(B,0,h+.29,0),r_(.85,1)]);const s=c.esc.s,ph=.32,pt=.22,y0=h+.28;
        const muro=(x,z,lx,lz)=>{PAR.push([caixa(lx,ph,lz),em(B,x,y0+ph/2,z),t],[caixa(lx+.06,.1,lz+.06),em(B,x,y0+1,z),t*.96]);const lg=Math.max(lx,lz),nq=Math.max(1,Math.floor(lg/1.6));for(let q=0;q<=nq;q++){const f=-lg/2+q*lg/nq;PAR.push([caixa(.22,.66,.22),em(B,x+(lx>lz?f:0),y0+ph+.33,z+(lx>lz?0:f)),t]);}
          L.trel.push([new THREE.PlaneGeometry(lg,.62),em(B,x,y0+ph+.31,z,0,lx>lz?0:Math.PI/2),1]);};
        muro(0,fz+.01,w+.24,pt);muro(0,-fz-.01,w+.24,pt);muro(-s*(w/2+.01),0,pt,d+.24);const l2=d+.24-1.4;muro(s*(w/2+.01),.7,pt,l2);
        /* pérgola de madeira com toldo, tapetes, almofadas e vasos */
        const pw=w*.56,pd=d*.52,px=-s*(w/2-pw/2-.35),pz=fz-pd/2-.35,ph2=2.35;for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])L.mad.push([caixa(.14,ph2,.14),em(B,px+a*pw/2,y0+ph2/2,pz+b*pd/2),.8]);
        for(const b of[-1,1])L.mad.push([caixa(pw+.4,.14,.12),em(B,px,y0+ph2,pz+b*pd/2),.75]);for(let q=0;q<=Math.floor(pw/.45);q++)L.mad.push([caixa(.07,.07,pd+.5),em(B,px-pw/2+q*pw/Math.floor(pw/.45),y0+ph2+.1,pz),.7]);
        {const g=new THREE.PlaneGeometry(pw+.3,pd+.3,5,4),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,-Math.sin((q.getX(i)/(pw+.3)+.5)*Math.PI)*.12);g.computeVertexNormals();L['p'+((R()*7)|0)].push([g,em(B,px,y0+ph2+.2,pz,-Math.PI/2),1]);}
        L['tap'+((R()*3)|0)].push([new THREE.PlaneGeometry(pw*.8,pd*.75),em(B,px,y0+.02,pz,-Math.PI/2),1]);
        for(let q=0;q<4;q++)L['p'+((R()*7)|0)].push([caixa(.55,.16,.55),em(B,px+r_(-pw/2.4,pw/2.4),y0+.1,pz+r_(-pd/2.4,pd/2.4),0,R()),1]);
        for(let q=0;q<3;q++){const qx=s*(w/2-.6),qz=-fz+1.8+q*1.1;if(qz>fz-.6)break;L.pe.push([new THREE.CylinderGeometry(.24,.17,.45,8),em(B,qx,y0+.22,qz),.85]);L.moita.push([new THREE.IcosahedronGeometry(r_(.3,.45),0),em(B,qx,y0+.6,qz,R(),R()),r_(.8,1.1)]);}}
      else{PAR.push([mole(w+.06,d+.06,.42,.38),em(B,0,h-.05,0),t]);L.teto.push([mole(w-.5,d-.5,.2,.25),em(B,0,h+.08,0),r_(.85,1.05)]);}
      /* porta */
      const pt_=c.tipo==='cupula'||c.tipo==='iwan'||(c.tipo==='mirante'&&R()<.5)?'arco':'ret';c.px=0;
      if(c.tipo==='iwan'){/* pishtaq: moldura alta com o arco fundo, faixa de azulejo em cima */const W=Math.min(w-1.2,3.4),Hh=Math.min(h+.7,h*1.12);
        PAR.push([caixa(W+.7,Hh,.36),em(B,0,Hh/2-.2,F_+.1),t]);PAR.push([arco(W,Hh-.8),em(B,0,-.2,F_+.29),t*.42]);for(let q=1;q<4;q++)PAR.push([caixa(W*(1-q*.18),.12,.3),em(B,0,Hh-.8-W*.62*.35+q*.32-.2,F_+.32),t*(.5+q*.06)]);L.azu.push([caixa(W+.74,.32,.4),em(B,0,Hh-.36,F_+.1),1],[caixa(.22,Hh-.9,.38),em(B,-W/2-.12,(Hh-.9)/2-.2,F_+.1),1],[caixa(.22,Hh-.9,.38),em(B,W/2+.12,(Hh-.9)/2-.2,F_+.1),1]);
        L.mad.push([arco(1.1,2.45),em(B,0,0,F_+.3),r_(.7,1)]);L.pe.push([caixa(W,.18,.7),em(B,0,.06,F_+.45),1]);}
      else portaDe(B,eg?F_*(1-.09*1.2/h):F_,pt_,eg?L.aren:L.pe);
      /* ala baixa de um lado, para trás */
      if(c.ala){const a=c.ala,ax=a.s*(w/2+a.w/2-.1),az=-fz+a.d/2;PAR.push([mole(a.w,a.d,a.h,.3),em(B,ax,-.2,az),t*.97],[mole(a.w+.06,a.d+.06,.36,.3),em(B,ax,a.h-.08,az),t]);L.pe.push([mole(a.w+.14,a.d+.14,1.6,.35),em(B,ax,-1.45,az),.9]);L.teto.push([mole(a.w-.45,a.d-.45,.16,.2),em(B,ax,a.h+.04,az),1]);
        sujar(em(B,ax,0,az),a.w,a.d,0,a.h);janela(B,ax,Math.min(a.h-1,1.9),az+a.d/2+.12,'ret');}
      /* cúpula persa num tambor; às vezes de azulejo turquesa */
      if(c.tipo==='cupula'){const n=w>7&&R()<.5?2:1,M=R()<.22?L.azu:PAR;for(let q=0;q<n;q++){const r=Math.min(w,d)*(n>1?.22:.31),qx=n>1?(q?1:-1)*w*.22:0,qz=-d*.08;PAR.push([new THREE.CylinderGeometry(r*1.04,r*1.08,.55,20),em(B,qx,h+.4,qz),t]);M.push([cupula(r),em(B,qx,h+.67,qz),M===PAR?t:1]);L.pe.push([new THREE.CylinderGeometry(.04,.07,.5,5),em(B,qx,h+.67+r*1.37+.2,qz),.6]);}}
      /* torre de vento (bâdgir): alta, no canto de trás, com as fendas em cima */
      if(c.tipo==='vento'){const bw=r_(1,1.5),bd=r_(1.2,1.8),bh=r_(2.4,4.2),bx=(R()<.5?-1:1)*(w/2-bw/2-.3),bz=-fz+bd/2+.3;PAR.push([caixa(bw,bh,bd),em(B,bx,h+bh/2,bz),t],[caixa(bw+.2,.18,bd+.2),em(B,bx,h+bh+.09,bz),t*.95]);
        for(let q=0;q<3;q++){const f=-.3+q*.3;L.preto.push([caixa(.14,1.1,bd+.02),em(B,bx+f*bw,h+bh-.75,bz),1],[caixa(bw+.02,1.1,.14),em(B,bx,h+bh-.75,bz+f*bd),1]);}for(let q=0;q<4;q++)L.mad.push([new THREE.CylinderGeometry(.04,.04,bw+.3,5).rotateZ(Math.PI/2),em(B,bx,h+bh-.2-q*.38,bz+bd/2+.05),.7]);}
      /* escada de fora, rente à parede do lado: da frente (embaixo) ao fundo (em cima) */
      if(c.esc){const s=c.esc.s,top=h+.28,n=Math.ceil(top/.25),run=(d-.6)/n;for(let k=0;k<n;k++){const y=(k+1)*top/n;PAR.push([caixa(.95,y+.3,run+.02),em(B,s*(S_+.5),(y-.3)/2,fz-.3-(k+.5)*run),t*.97]);}}}
    {const[x,z]=mundo(c.u+c.du*(d/2+1.1),c.v+c.dv*(d/2+1.1));c.porta={x,z};}
    /* vigas na frente e atrás (no egípcio não) com escorrido embaixo */
    if(!eg)for(let k=0;k<Math.floor(w/.9);k++)for(const s of[1,-1]){L.mad.push([VIGc,em(B,-w/2+.45+k*.9,h-.35,s*(F_+.1)),r_(.7,1)]);if(R()<.5)L.esc.push([new THREE.PlaneGeometry(.3,r_(.8,2.2)),em(B,-w/2+.45+k*.9,h-.5-.6,s*(F_+.005),0,s>0?0:Math.PI),1]);}
    /* janelas: uma ou duas na frente, uma atrás; acendem à noite */
    const jt=c.tipo==='cupula'||c.tipo==='iwan'?'arco':R()<.28?'trel':'ret',zf=c.aberta?fz:F_;
    if(c.tipo!=='iwan')for(const jx of[-w/2+1.1,w/2-1.1])if(Math.abs(jx)>1.4&&R()<.85){const jy=Math.min(h-1.3,r_(2.4,3.2));janela(B,jx,jy,zf,jt);}
    if(R()<.7)janela(em(B,0,0,0,0,Math.PI),r_(-w/4,w/4),Math.min(h-1.3,2.6),zf,'ret');
    /* um andar de cima recuado, com a escada de fora */
    if(c.andar&&!c.aberta&&!c.sobe){const aw=w*.48,ad=d*.5,ah=r_(2.3,2.8),ax=-(c.esc?c.esc.s:1)*(w/4-.1),az=-d/4+.1;PAR.push([mole(aw,ad,ah,.3),em(B,ax,h+.1,az),t],[mole(aw+.05,ad+.05,.35,.3),em(B,ax,h+.1+ah-.05,az),t]);L.teto.push([mole(aw-.4,ad-.4,.15,.2),em(B,ax,h+.1+ah+.05,az),1]);
      janela(B,ax,h+1.5,az+ad/2+.12,jt==='arco'?'arco':'ret');for(let k=0;k<Math.floor(aw/.9);k++)L.mad.push([VIGc,em(B,ax-aw/2+.45+k*.9,h+ah-.2,az+ad/2+.3),.8]);}
    /* jardim no terraço: canteiro, moita e hera caindo pela frente */
    if(c.jardim&&!c.andar&&!c.sobe&&c.tipo!=='cupula'){const y=h+.38;for(let k=0;k<4;k++){const x=-w/2+.9+k*(w-1.8)/3;L.pe.push([caixa(.9,.4,.6),em(B,x,y,fz-.55),.9]);L.moita.push([new THREE.IcosahedronGeometry(r_(.35,.55),0),em(B,x,y+.45,fz-.55,R(),R()),r_(.8,1.1)]);
      if(R()<.8){const lh=r_(1.4,h*.6);const g=new THREE.PlaneGeometry(r_(.9,1.5),lh);L.hera.push([g,em(B,x,y+.1-lh/2,F_+.06),1]);}}}
    /* um tapete tomando sol na platibanda */
    if(R()<.12&&!c.sobe&&!eg){const m=(R()*3)|0;L['tap'+m].push([new THREE.PlaneGeometry(1.3,2),em(B,r_(-w/4,w/4),h-.6,F_+.2),1]);}}
  /* ---- varais: entre frentes que se olham por cima da viela ---- */
  {let nv=0;const fr=c=>[c.u+c.du*c.d/2,c.v+c.dv*c.d/2];
   for(let i=0;i<CASAS.length&&nv<70;i++)for(let j=i+1;j<CASAS.length&&nv<70;j++){const A=CASAS[i],Bc=CASAS[j];if(A.du*Bc.du+A.dv*Bc.dv>-.55)continue;const a=fr(A),b=fr(Bc),dd=hyp(a[0]-b[0],a[1]-b[1]);if(dd<4||dd>11)continue;if(R()<.35)continue;
     const yA=A.y+A.h+.4,yB=Bc.y+Bc.h+.4,[ax,az]=mundo(a[0],a[1]),[bx,bz]=mundo(b[0],b[1]),P=[];for(let k=0;k<=8;k++){const t=k/8;P.push(new THREE.Vector3(ax+(bx-ax)*t,yA+(yB-yA)*t-Math.sin(t*Math.PI)*.4,az+(bz-az)*t));}
     const cv=new THREE.CatmullRomCurve3(P);L.corda.push([new THREE.TubeGeometry(cv,12,.016,3),new THREE.Matrix4(),1]);const ry=Math.atan2(bx-ax,bz-az)+Math.PI/2,n=2+((R()*4)|0);
     for(let k=0;k<n;k++){const p=cv.getPoint((k+.6)/(n+.2)),pw=r_(.6,1.3),ph=r_(.7,1.5);pano(new THREE.Matrix4(),p.x,p.y-ph/2+.02,p.z,pw,ph,ry+r_(-.1,.1),(R()*99)|0);}nv++;}}
  /* ---- o chão: mesa de terra que ondula, ruas desenhadas com meio-fio, canais na via, praça de lajes em anel ---- */
  const {hU,PRACINHAS}=K;
  const seixT=tela(512,512,(g,w,h)=>{g.fillStyle='#6a5a46';g.fillRect(0,0,w,h);for(let n=0;n<1100;n++){const x=R()*w,y=R()*h,a=r_(7,15),b=a*r_(.6,.95),k=r_(.75,1.08),ro=R()*3;for(const[dx,dy]of[[0,0],[w,0],[-w,0],[0,h],[0,-h]]){g.fillStyle=`rgb(${150*k|0},${132*k|0},${104*k|0})`;g.beginPath();g.ellipse(x+dx,y+dy,a,b,ro,0,7);g.fill();
      g.fillStyle=`rgba(255,240,210,${.12*k})`;g.beginPath();g.ellipse(x+dx-a*.2,y+dy-b*.25,a*.55,b*.45,ro,0,7);g.fill();}}
    for(let n=0;n<3000;n++){g.fillStyle=`rgba(${R()<.5?'60,46,32':'190,170,140'},${R()*.15})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*3);}});
  seixT.repeat.set(.3,.3);const seixM=new THREE.MeshStandardMaterial({map:seixT,bumpMap:seixT,bumpScale:2.2,roughness:.9,vertexColors:true});seixM.userData.v8a=true;
  /* água com ondinha que corre: normal feita de ruído, deslocada no tempo */
  const aguaN=tela(256,256,(g,w,h)=>{const hh=new Float32Array(w*h);for(let k=0;k<7;k++){const fx=r_(2,9)|0,fy=r_(2,9)|0,ph=R()*7,am=r_(.4,1);for(let y=0;y<h;y++)for(let x=0;x<w;x++)hh[y*w+x]+=am*Math.sin((x*fx/w+y*fy/h)*Math.PI*2+ph);}
    const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,dx=hh[y*w+(x+1)%w]-hh[i],dy=hh[((y+1)%h)*w+x]-hh[i];im.data[i*4]=128+dx*40;im.data[i*4+1]=128+dy*40;im.data[i*4+2]=255;im.data[i*4+3]=255;}g.putImageData(im,0,0);});
  aguaN.colorSpace=THREE.NoColorSpace;aguaN.repeat.set(.35,.35);
  const aguaM=new THREE.MeshStandardMaterial({color:0x2e4c48,roughness:.05,metalness:.2,normalMap:aguaN,normalScale:new THREE.Vector2(.45,.45),transparent:true,opacity:.9});aguaM.userData.v8a=true;V8.ukhAgua=aguaN;
  for(const k of['seix','agua'])L[k]=[];
  /* chão: malha polar que segue hU, cor que escurece nas baixadas */
  {const NR=60,NA=200,P=[],C=[],UV=[],I=[];for(let i=0;i<=NR;i++){const r=RM*Math.pow(i/NR,.85);for(let j=0;j<=NA;j++){const a=j/NA*Math.PI*2,u=Math.cos(a)*r,v=Math.sin(a)*r,[x,z]=mundo(u,v),y=hU(u,v);P.push(x,y-.01,z);UV.push(x,z);
      const n=.5+.25*Math.sin(u*.21+v*.13)+.25*Math.sin(u*.07-v*.29),k=.8+.12*n+(y-H0)*.06;C.push(k,k*.98,k*.95);}}
    for(let i=0;i<NR;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;I.push(a,a+1,b,a+1,b+1,b);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
    const m=new THREE.Mesh(g,pisoM);m.receiveShadow=true;m.userData.keep=true;raiz.add(m);}
  /* fita: faixa ao longo da polilinha, de o0 a o1 metros do eixo, na altura hU+dy (ou vertical, de dy0 a dy1, em o) */
  const fita=(pts,o0,o1,dy0,dy1,vert)=>{const P=[],UV=[],I=[];let s=0;const n=pts.length;for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let tu=b[0]-a[0],tv=b[1]-a[1];const l=hyp(tu,tv)||1;tu/=l;tv/=l;if(i)s+=hyp(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
      for(const k of[0,1]){const o=vert?o0:(k?o1:o0),u=pts[i][0]-tv*o,v=pts[i][1]+tu*o,[x,z]=mundo(u,v),y=hU(u,v)+(vert?(k?dy1:dy0):dy0);P.push(x,y,z);UV.push(vert?(k?dy1:dy0):o,s);}}
    for(let i=0;i+1<n;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();
    if(g.attributes.normal.getY(0)<0&&!vert){I.reverse();g.setIndex(I);g.computeVertexNormals();}return g;};
  const M0=new THREE.Matrix4();
  /* corta a polilinha fora da praça e da beira (o anel e as que sobem não entram na praça) */
  const trechos=(w)=>{const T=[];let cur=[];for(const q of w.p){if(hyp(q[0],q[1])<PRACA+.5||hyp(q[0],q[1])>RW-1.5){if(cur.length>1)T.push(cur);cur=[];}else cur.push(q);}if(cur.length>1)T.push(cur);return T;};
  const meiofio=(pts,o,dir,h)=>{/* pedra de meio-fio: topo e a face que dá para a rua */L.laje.push([fita(pts,o,o+dir*.26,h,h),M0,.82],[fita(pts,o,o,-.15,h,true),M0,.78]);};
  for(const w of VIAS)for(const pts of trechos(w)){const lr=w.lr;
    if(w.tipo==='proc'){L.laje.push([fita(pts,-lr,lr,.06,.06),M0,1]);
      for(const s of[-1,1]){meiofio(pts,s*lr,s,.2);/* canal de irrigação (jube) entre o meio-fio e a calçada de fora */const a=s*(lr+.26),b=s*(lr+.86);
        L.agua.push([fita(pts,a,b,.12,.12),M0,1]);L.laje.push([fita(pts,a,a,.1,.2,true),M0,.7],[fita(pts,b,b,.1,.22,true),M0,.7],[fita(pts,b,b+s*.3,.22,.22),M0,.85],[fita(pts,b+s*.3,b+s*.3,-.08,.22,true),M0,.8]);}}
    else{L.seix.push([fita(pts,-lr,lr,.05,.05),M0,r_(.9,1)]);for(const s of[-1,1])meiofio(pts,s*lr,s,.13);}}
  /* a praça: lajes em anéis, raios de basalto, estrela de oito pontas em volta do oásis, barra de tijolo na borda */
  {const N=2048,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),c=N/2,px=N/(PRACA*2);g.fillStyle='#9a8a6e';g.fillRect(0,0,N,N);
    for(let r=LAGO.r+3;r<PRACA-1.2;r+=1.1){const n=Math.max(8,Math.round(2*Math.PI*r/1.4)),o=R();for(let k=0;k<n;k++){const a0=(k+o)/n*Math.PI*2,a1=(k+1+o)/n*Math.PI*2,q=r_(.8,1.06);g.fillStyle=`rgb(${176*q|0},${160*q|0},${130*q|0})`;g.beginPath();g.arc(c,c,(r+1.05)*px,a0+.006,a1-.006);g.arc(c,c,(r+.05)*px,a1-.006,a0+.006,true);g.closePath();g.fill();}}
    g.strokeStyle='#4c4234';g.lineWidth=.42*px;for(let k=0;k<16;k++){const a=k/16*Math.PI*2+Math.PI/16;g.beginPath();g.moveTo(c+Math.cos(a)*(LAGO.r+6)*px,c+Math.sin(a)*(LAGO.r+6)*px);g.lineTo(c+Math.cos(a)*(PRACA-1.5)*px,c+Math.sin(a)*(PRACA-1.5)*px);g.stroke();}
    const est=(r1,r2,cor,lw)=>{g.strokeStyle=cor;g.lineWidth=lw*px;g.beginPath();for(let k=0;k<=16;k++){const a=k/16*Math.PI*2,r=k%2?r2:r1;const x=c+Math.cos(a)*r*px,y=c+Math.sin(a)*r*px;k?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();};
    est(LAGO.r+9,LAGO.r+5.2,'#4c4234',.5);est(LAGO.r+8.2,LAGO.r+4.6,'#7a3e2a',.3);
    for(const[r,cor,lw]of[[LAGO.r+3.2,'#5a4a38',.4],[PRACA-1.4,'#4c4234',.5],[PRACA-.6,'#7a4a32',.9]]){g.strokeStyle=cor;g.lineWidth=lw*px;g.beginPath();g.arc(c,c,r*px,0,7);g.stroke();}
    for(let n=0;n<90000;n++){g.fillStyle=`rgba(${R()<.5?'70,58,44':'220,204,176'},${R()*.09})`;g.fillRect(R()*N,R()*N,1+R()*3,1+R()*3);}
    for(let n=0;n<120;n++){g.fillStyle='rgba(90,72,52,.07)';g.beginPath();g.ellipse(R()*N,R()*N,r_(20,90),r_(14,60),R()*3,0,7);g.fill();}
    const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.8,roughness:.9});m.userData.v8a=true;
    const gp=new THREE.RingGeometry(LAGO.r+3.6,PRACA,96,2);gp.rotateX(-Math.PI/2);const pl=new THREE.Mesh(gp,m);{const[x,z]=mundo(0,0);pl.position.set(x,H0+.05,z);pl.rotation.y=ang(1,0)-Math.PI/2;}pl.receiveShadow=true;pl.userData.keep=true;raiz.add(pl);}
  /* pracinhas nos cruzamentos: disco de seixo com aro de laje, uma árvore ou um poço no meio, bancos de pedra */
  for(const P of PRACINHAS){const B=base(P.u,P.v,hU(P.u,P.v),R()*6);L.seix.push([new THREE.CylinderGeometry(P.r,P.r,.12,32),em(B,0,.0,0),.95]);L.laje.push([new THREE.TorusGeometry(P.r,.16,4,40).rotateX(Math.PI/2),em(B,0,.08,0),.85]);
    for(let k=0;k<3;k++){const a=k/3*Math.PI*2+.5;L.laje.push([caixa(1.8,.45,.5),em(B,Math.cos(a)*(P.r-1.3),.22,Math.sin(a)*(P.r-1.3),0,-a+Math.PI/2),.9]);}P.B=B;}
  /* ---- muralha de barro, ameias em degrau, torres a cada seis lances ---- */
  {const n=96,sl=2*Math.PI*RW/n;MURO.forEach((m,k)=>{const B=base(m.u,m.v,K.hU(m.u,m.v),ang(m.u,m.v));L.bar.push([caixa(sl+.25,7.4,2.4),em(B,0,2.1,0),r_(.88,1.02)]);L.bar.push([caixa(sl+.3,.35,2.6),em(B,0,5.85,0),.9]);
      for(let q=0;q<Math.floor(sl/1.25);q++){const x=-sl/2+.62+q*1.25;for(const[ww,yy]of[[.95,6.2],[.62,6.55],[.3,6.9]])L.bar.push([caixa(ww,.35,.5),em(B,x,yy,-.95),.95]);}
      const ki=Math.round((Math.atan2(m.v,m.u)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*n);if(ki%6===0)L.bar.push([caixa(4.4,8,3.6),em(B,0,3.8,.6),.92],[caixa(4.6,.4,3.8),em(B,0,7.9,.6),.88]);});}
  /* ---- o portão, de tijolo vidrado, com os touros alados de guarda por fora e por dentro ---- */
  peca('ishtar',11.5,GATE.u,GATE.v,-1,0,0,m=>{const q=m.clone();q.color.setHex(0xaeb2bf);q.roughness=.7;return q;});
  for(const du of[-8.5,10])for(const s of[-1,1])peca('lamassu',4.4,GATE.u+du,s*3.6,0,-s,0,m=>{const q=m.clone();if(/Wall/.test(m.name||'')){q.map=null;q.color.setHex(0xb39d7e);}return q;});
  /* ---- os leões alados, de calcário, na entrada da praça ---- */
  for(const s of[-1,1]){const B=base(-PRACA-4,s*6,K.hU(-PRACA-4,s*6),ang(-1,0));L.cal.push([caixa(2.6,1.6,2.6),em(B,0,.8,0),.95]);L.laje.push([caixa(3,.25,3),em(B,0,1.65,0),.95],[caixa(3,.3,3),em(B,0,.12,0),.9]);
    peca('leaoalado',3.2,-PRACA-4,s*6,-1,0,1.77,tinge(0xb3a283,true));CI.push([-PRACA-4,s*6,1.9]);}
  /* ---- o zigurate, de tijolo azul e ouro, onde a via acaba ---- */
  peca('zigurate2',26,ZIG.u,ZIG.v,-1,0,-.1,m=>{const q=m.clone();q.color.multiplyScalar(.82);q.roughness=.9;return q;});
  const viaPerto=(u,v,m)=>VIAS.some(w=>w.p.some((q,i)=>i+1<w.p.length&&(()=>{const a=w.p[i],b=w.p[i+1],ex=b[0]-a[0],ey=b[1]-a[1],l2=ex*ex+ey*ey||1e-9;let t=((u-a[0])*ex+(v-a[1])*ey)/l2;t=t<0?0:t>1?1:t;return hyp(u-a[0]-ex*t,v-a[1]-ey*t)<w.lr+m;})()));
  /* ---- acervo instanciado: uma malha por parte, muitas cópias; tamanho pela altura (ou pela maior medida) ---- */
  const {TEMPLO,JARDIM}=K;
  const _bb={},caixaDe=id=>{if(_bb[id])return _bb[id];const bb=new THREE.Box3();for(const p of AC[id]())bb.union(p.g.boundingBox);const s=bb.getSize(new THREE.Vector3()),c=bb.getCenter(new THREE.Vector3());return _bb[id]={bb,s,c};};
  const LI={};const poe=(id,B,lx,ly,lz,ry,tam,porMaior,rx=0)=>{(LI[id]=LI[id]||[]).push([B,lx,ly,lz,ry,tam,porMaior,rx]);};
  const instancia=()=>{for(const id in LI){const list=LI[id],{bb,s,c}=caixaDe(id);for(const p of AC[id]()){const im=new THREE.InstancedMesh(p.g,p.m,list.length);
      const TING=/^tenda/.test(id)?[0x8a5a44,0x3e4f6e,0xb08a52,0xd8ccb0,0x6e3a3a,0x7d7a52]:null;list.forEach((q,i)=>{if(TING)im.setColorAt(i,new THREE.Color(TING[(i*7+3)%TING.length]));const k=q[5]/(q[6]?Math.max(s.x,s.y,s.z):s.y);im.setMatrixAt(i,q[0].clone().multiply(new THREE.Matrix4().makeRotationY(q[4]).setPosition(q[1],q[2],q[3])).multiply(new THREE.Matrix4().makeRotationX(q[7])).multiply(new THREE.Matrix4().makeScale(k,k,k)).multiply(new THREE.Matrix4().makeTranslation(-c.x,-bb.min.y,-c.z)));});
      if(im.computeBoundingSphere)im.computeBoundingSphere();im.castShadow=!/tapete|junco/.test(id);im.receiveShadow=true;im.userData.keep=true;raiz.add(im);}}};
  const B0=(u,v,dy=0,ry=0)=>base(u,v,K.hU(u,v)+dy,ry);
  const arvore=(id,u,v,alt,r=.35)=>{poe(id,B0(u,v,-.05),0,0,0,R()*6.3,alt*r_(.88,1.12));CI.push([u,v,r]);};
  /* ---- tamareiras ao longo da via, entre o canal e as casas ---- */
  for(const w of VIAS)if(w.tipo==='proc')for(let i=1;i<w.p.length;i+=2){const[a,b]=w.p[i];if(hyp(a,b)<PRACA+2||hyp(a,b)>RW-6)continue;for(const s of[-1,1]){if(R()<.2)continue;const v=b+s*(w.lr+1.75);if(viaPerto(a,v,.4))continue;arvore('tamareira',a,v,r_(7,10.5));}}
  /* ---- o oásis no meio da praça: margem irregular, juncos, touceiras de tamareira, pedras, degraus de pedra a oeste ---- */
  {const rL=a=>LAGO.r+.7+.8*Math.sin(3*a+1)+.5*Math.sin(5*a+.3),N=64,[x0,z0]=mundo(0,0),ry0=ang(1,0);
    const sh=new THREE.Shape();for(let k=0;k<=N;k++){const a=k/N*Math.PI*2,r=rL(a);k?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(r,0);}
    const ga=new THREE.ShapeGeometry(sh,2);ga.rotateX(-Math.PI/2);const ag=new THREE.Mesh(ga,aguaM);ag.position.set(x0,H0+.06,z0);ag.rotation.y=ry0-Math.PI/2;ag.userData.keep=true;ag.receiveShadow=true;raiz.add(ag);
    /* margem: anel de terra úmida que sobe até .35 e desce à praça */
    const P=[],C=[],I=[],UV=[];const NR=6;for(let i=0;i<=NR;i++)for(let k=0;k<=N;k++){const a=k/N*Math.PI*2,r0=rL(a)-.3,r=r0+i/NR*3.4,u=Math.cos(a)*r,v=Math.sin(a)*r,[x,z]=mundo(u,v),y=H0+.02+Math.sin(i/NR*Math.PI)*.34+(i===0?-.06:0);P.push(x,y,z);UV.push(x,z);const q=.55+.25*(i/NR)+.08*Math.sin(a*7);C.push(q*.8,q*.85,q*.62);}
    for(let i=0;i<NR;i++)for(let k=0;k<N;k++){const a=i*(N+1)+k,b=a+N+1;I.push(a,b,a+1,a+1,b,b+1);}const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gm.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));gm.setAttribute('color',new THREE.Float32BufferAttribute(C,3));gm.setIndex(I);gm.computeVertexNormals();if(gm.attributes.normal.getY(0)<0){I.reverse();gm.setIndex(I);gm.computeVertexNormals();}
    const mm=new THREE.Mesh(gm,pisoM);mm.receiveShadow=true;mm.userData.keep=true;raiz.add(mm);
    for(let k=0;k<26;k++){const a=R()*Math.PI*2;if(Math.cos(a)<-.85)continue;const r=rL(a)+r_(-.2,.6);poe('junco',B0(Math.cos(a)*r,Math.sin(a)*r,0),0,0,0,R()*6,r_(1.1,1.8));}
    for(const a of[.6,1.5,2.4,-.6,-1.5,-2.4,0]){const r=rL(a)+r_(1.3,2.3),u=Math.cos(a)*r,v=Math.sin(a)*r;for(let q=0;q<2;q++){const uu=u+r_(-1.4,1.4),vv=v+r_(-1.4,1.4);poe('tamareira',B0(uu,vv,0),0,0,0,R()*6,r_(6.5,10));CI.push([uu,vv,.4]);}}
    for(let k=0;k<14;k++){const a=R()*Math.PI*2;if(Math.cos(a)<-.8)continue;const r=rL(a)+r_(.1,.9);L.ped.push([new THREE.DodecahedronGeometry(r_(.25,.6),0),em(B0(Math.cos(a)*r,Math.sin(a)*r,.1),0,0,0,R(),R(),R()),r_(.5,.75)]);}
    /* degraus de pedra a oeste, de frente para a via */
    for(let q=0;q<3;q++){const B=B0(-(rL(Math.PI)+.6-q*.55),0,0,ang(1,0));L.laje.push([caixa(.6,.22,4.6-q*.4),em(B,0,.3-q*.1,0),.9-q*.05]);}}
  /* ---- o jardim persa (chahar bagh): muro baixo, quatro canteiros, canais em cruz, fonte no meio, ciprestes nos eixos ---- */
  {const J=JARDIM,B=base(J.u,J.v,H0,ang(0,-1)),w=J.w,d=J.d,hw=w/2,hd=d/2;/* frente (+z local) olha para a praça */
    const muro=(x,z,lx,lz)=>{L.cal.push([caixa(lx,.85,lz),em(B,x,.42,z),.92],[caixa(lx+.12,.12,lz+.12),em(B,x,.9,z),.85]);};
    for(const s of[-1,1]){muro(s*(hw/2+1.1),hd,hw-2.2,.4);muro(s*(hw/2+1.1),-hd,hw-2.2,.4);muro(s*hw,hd/2+1.1,.4,hd-2.2);muro(s*hw,-(hd/2+1.1),.4,hd-2.2);}
    L.bar.push([caixa(w-.6,.08,d-.6),em(B,0,.04,0),.95]);/* tijolo do passeio */
    const ca=(x,z,lx,lz)=>{L.laje.push([caixa(lx+.5,.3,lz+.5),em(B,x,.15,z),.85]);L.agua.push([caixa(lx,.06,lz),em(B,x,.28,z),1]);};ca(0,0,.8,d-1.2);ca(0,0,w-1.2,.8);
    for(const sx of[-1,1])for(const sz of[-1,1]){const cx=sx*hw/2,cz=sz*hd/2,cw=hw-2.4,cd=hd-2.4;L.pe.push([caixa(cw+.3,.22,cd+.3),em(B,cx,.11,cz),.7]);L.moita.push([caixa(cw,.06,cd),em(B,cx,.24,cz),1.15]);
      for(const[ex,ez,lx,lz]of[[0,cd/2-.25,cw,.5],[0,-cd/2+.25,cw,.5],[cw/2-.25,0,.5,cd-1],[-cw/2+.25,0,.5,cd-1]])L.moita.push([mole(lx,lz,.55,.18),em(B,cx+ex,.22,cz+ez),.85]);
      for(let k=0;k<5;k++)poe('junco',B,cx+r_(-cw/2+1.2,cw/2-1.2),.24,cz+r_(-cd/2+1.2,cd/2-1.2),R()*6,r_(.7,1.1));
      poe('potes',B,cx+sx*(cw/2+.55),0,cz+sz*(cd/2+.55),R()*6,.9);
      {const p=new THREE.Vector3(cx,0,cz).applyMatrix4(B);const[u,v]=local(p.x,p.z);arvore('tamareira',u,v,r_(7,9));}}
    for(const s of[-1,1])for(let q=1;q<=3;q++){for(const[x,z]of[[s*(.9),q*hd/4+.2],[s*.9,-(q*hd/4+.2)],[q*hw/4+.6,s*.9],[-(q*hw/4+.6),s*.9]]){const p=new THREE.Vector3(x,0,z).applyMatrix4(B);const[u,v]=local(p.x,p.z);arvore('cipreste',u,v,r_(6,7.5),.3);}}
    /* a fonte: tanque octogonal de pedra com faixa de azulejo, taça no pé, jorro */
    L.laje.push([new THREE.CylinderGeometry(2.2,2.3,.55,8),em(B,0,.27,0),.9]);L.azu.push([new THREE.CylinderGeometry(2.24,2.24,.16,8,1,true),em(B,0,.42,0),1]);L.agua.push([new THREE.CylinderGeometry(1.95,1.95,.05,8),em(B,0,.5,0),1]);
    L.laje.push([new THREE.CylinderGeometry(.22,.32,1.1,10),em(B,0,.9,0),.9],[new THREE.CylinderGeometry(.85,.25,.3,14),em(B,0,1.5,0),.9]);L.agua.push([new THREE.CylinderGeometry(.75,.75,.04,14),em(B,0,1.64,0),1]);
    const jo=new THREE.Mesh(new THREE.CylinderGeometry(.03,.07,.9,8,1,true),aguaM);{const p=new THREE.Vector3(0,2.05,0).applyMatrix4(B);jo.position.copy(p);}jo.userData.keep=true;raiz.add(jo);K.jorro=jo;
    {const p=new THREE.Vector3(0,0,0).applyMatrix4(B);const[u,v]=local(p.x,p.z);CI.push([u,v,2.4]);K.fontes=[[p.x,p.z]];}
    /* muros: colisão (deixa os quatro portões) */
    for(const s of[-1,1]){K.ob(J.u,J.v,0,-1,s*(hw/2+1.1),hd,(hw-2.2)/2,.25);K.ob(J.u,J.v,0,-1,s*(hw/2+1.1),-hd,(hw-2.2)/2,.25);K.ob(J.u,J.v,0,-1,s*hw,hd/2+1.1,.25,(hd-2.2)/2);K.ob(J.u,J.v,0,-1,s*hw,-(hd/2+1.1),.25,(hd-2.2)/2);}}
  /* ---- o templo faraônico: pilone de duas torres em talude, pátio de colunas papiriformes, sala do fundo, obeliscos ---- */
  {const T=TEMPLO,B=base(T.u,T.v,H0,ang(0,1)),hw=T.w/2,hd=T.d/2,tw=7.6,th=11,td=3.6,fz=hd-td/2;
    let k_=0;for(const s of[-1,1]){const x=s*(1.9+tw/2);L.aren.push([moleT(tw,td,th,.1,.16),em(B,x,-.2,fz),.95]);const k=1-.16;
      for(const[e,y,a]of[[.1,th-.3,.3],[.35,th-.02,.22],[.6,th+.18,.14]])L.aren.push([caixa(tw*k+e,a,td*k+e),em(B,x,y,fz),.92]);
      L.friz.push([new THREE.PlaneGeometry(tw*k-.3,.55),em(B,x,th-.85,fz+td*k/2+.13),1]);for(const f of[-1,1]){const zx=fz+td*(1-.16*.3)/2+.35;L.sujo.push([caixa(.5,th*.75,.06),em(B,x+f*tw*.22,th*.4,zx-.2),1]);L.mad.push([new THREE.CylinderGeometry(.09,.14,th+3.2,7),em(B,x+f*tw*.22,(th+3.2)/2,zx),.75]);const g=new THREE.PlaneGeometry(1.6,.7,4,1),q_=g.attributes.position;for(let i=0;i<q_.count;i++){const t=q_.getX(i)/1.6+.5;q_.setY(i,q_.getY(i)*(1-t*.8));q_.setZ(i,Math.sin(t*5+f)*.12);}g.computeVertexNormals();L['p'+((k_++)%7)].push([g,em(B,x+f*tw*.22+.8,th+2.6,zx,0,Math.PI/2*0,0),1]);}}
    L.aren.push([caixa(3.8,1.6,td*.9),em(B,0,th*.62,fz),.95],[caixa(4.2,.3,td),em(B,0,th*.62+.9,fz),.9]);
    /* pátio: muros laterais, duas fileiras de colunas, arquitrave */
    const cd=T.d-td-5;for(const s of[-1,1]){L.aren.push([caixa(.8,5.4,cd),em(B,s*(hw-.4),2.5,(hd-td-cd/2)),.93]);K.ob(T.u,T.v,0,1,s*(hw-.4),(hd-td-(T.d-td-5)/2),.4,(T.d-td-5)/2);
      for(let q=0;q<4;q++){const z=hd-td-1.6-q*2.6,x=s*3.4;const p=new THREE.Vector3(x,0,z).applyMatrix4(B);const[u,v]=local(p.x,p.z);poe('colpapiro',B,x,0,z,0,6.4);CI.push([u,v,.55]);}
      L.aren.push([caixa(.9,.6,4*2.6),em(B,s*3.4,6.6,hd-td-1.6-1.5*2.6),.9]);}
    /* sala do fundo */const sz=-hd+2.5;L.aren.push([moleT(T.w-1,5,7,.1,.06),em(B,0,-.2,sz),.95],[caixa(T.w-.4,.4,5.4),em(B,0,6.9,sz),.9]);L.preto.push([caixa(2.2,3.6,.1),em(B,0,1.8,sz+2.62),1]);L.friz.push([new THREE.PlaneGeometry(T.w-2,.5),em(B,0,6.2,sz+2.58),1]);
    K.ob(T.u,T.v,0,1,0,sz,(T.w-1)/2,2.5);for(const s of[-1,1])K.ob(T.u,T.v,0,1,s*(1.9+tw/2),fz,tw/2,td/2);
    /* obeliscos com piramídio, na frente */for(const s of[-1,1]){const x=s*5.2,z=hd+1.9;L.aren.push([caixa(1.6,.6,1.6),em(B,x,.3,z),.9]);const g=new THREE.CylinderGeometry(.42/Math.SQRT2*1.4,.75/Math.SQRT2*1.4,9,4,1);g.rotateY(Math.PI/4);L.aren.push([g,em(B,x,.6+4.5,z),.97]);L.ocre.push([new THREE.ConeGeometry(.42,.7,4).rotateY(Math.PI/4),em(B,x,9.95,z),1.25]);for(let q=0;q<4;q++){const a=q*Math.PI/2;L.friz.push([new THREE.PlaneGeometry(.32,6.5),em(B,x+Math.sin(a)*.5,5.2,z+Math.cos(a)*.5,0,a,0),.9]);}
      const p=new THREE.Vector3(x,0,z).applyMatrix4(B);const[u,v]=local(p.x,p.z);CI.push([u,v,1]);}
    L.laje.push([caixa(5,.1,T.d+10),em(B,0,.05,4),.85]);/* o caminho processional do templo */}
  /* ---- o bazar: bancas, tendas e vendedores de tapete em dois anéis, deixando os eixos livres ---- */
  {const tipos=['banca','tendaarab','tendapano','tapetes','especiaria'];let n=0;
    for(const[r0,nA]of[[17.5,12],[25,16]])for(let k=0;k<nA;k++){const a=(k+.5)/nA*Math.PI*2+(r0>20?.1:0);if(Math.abs(Math.sin(a))<.22||Math.abs(Math.cos(a))<.16)continue;const r=r0+r_(-.6,.6),u=Math.cos(a)*r,v=Math.sin(a)*r,B=base(u,v,H0+.05,ang(-Math.cos(a),-Math.sin(a))),t=tipos[(k+(r0>20?2:0))%tipos.length];n++;
      if(t==='banca'){poe('banca',B,0,0,0,0,3.3);for(let q=0;q<3;q++)poe(R()<.5?'cestos':'caixote',B,r_(-1.4,1.4),0,1.4,R()*6,r_(.45,.7));poe('saco',B,1.8,0,.6,R()*6,.7);CI.push([u,v,2]);}
      else if(t==='tendaarab'){poe('tendaarab',B,0,0,0,0,3.3);L['tap'+(k%3)].push([new THREE.PlaneGeometry(2.4,1.6),em(B,0,.02,0,-Math.PI/2),1]);for(let q=0;q<3;q++)poe(['bule','dallah','potes'][q],B,-.8+q*.8,.04,.2,R()*6,[.32,.4,.8][q]);poe('lanterna',B,0,2.1,0,0,.55);CI.push([u,v,1.6]);}
      else if(t==='tendapano'){poe('tendapano',B,0,0,0,0,3.6);for(let q=0;q<4;q++)poe(q%2?'saco2':'cestos',B,r_(-1.5,1.5),0,r_(.5,1.6),R()*6,r_(.5,.75));poe('potespend',B,1.6,0,1.8,R()*6,1.3);CI.push([u,v,2.1]);}
      else if(t==='especiaria'){poe('especiarias',B,0,0,0,0,.95);L.mad.push([caixa(3,.1,1.6),em(B,0,.0,0),.7]);for(const s of[-1,1])L.mad.push([new THREE.CylinderGeometry(.06,.07,2.6,6),em(B,s*1.6,1.3,-.9),.8],[new THREE.CylinderGeometry(.06,.07,2.2,6),em(B,s*1.6,1.1,.9),.8]);
        {const g=new THREE.PlaneGeometry(3.6,2.2,6,4),q_=g.attributes.position;for(let i=0;i<q_.count;i++)q_.setZ(i,-Math.sin((q_.getX(i)/3.6+.5)*Math.PI)*.14);g.computeVertexNormals();L['p'+(k%7)].push([g,em(B,0,2.45,0,-Math.PI/2+.12),1]);}poe('saco',B,-1.9,0,1,R()*6,.75);CI.push([u,v,1.8]);}
      else{/* vendedor de tapetes: varal com tapetes pendurados, pilha de tapetes no chão */for(const s of[-1,1])L.mad.push([new THREE.CylinderGeometry(.07,.08,2.8,6),em(B,s*1.8,1.4,-.6),.75]);L.mad.push([new THREE.CylinderGeometry(.04,.04,3.8,6).rotateZ(Math.PI/2),em(B,0,2.7,-.6),.7]);
        for(let q=0;q<3;q++)poe('tapetevelho',B,-1.2+q*1.2,1.5,-.55,0,2.4,true,-Math.PI/2);for(let q=0;q<4;q++)poe('tapetevelho',B,r_(-.4,.4),.02+q*.05,1.1,R()*.6,2.3,true);CI.push([u,v,1.9]);}}
    K.nBancas=n;}
  instancia();
  /* as quatro cabeças: pescoço, cabeça, toucado; olham para fora */
  for(const k of CABECAS){const B=base(k.u,k.v,H0,ang(Math.cos(k.a),Math.sin(k.a))),l=k.l,hn=9,hh=k.h-hn-4;
    L.ped.push([caixa(l*1.15,hn,l*1.15),em(B,0,hn/2-.4,0),.62],[caixa(l,hh,l*.9),em(B,0,hn+hh/2,0),.7],[caixa(l*1.2,4,l*1.05),em(B,0,hn+hh+2,-.4),.6]);
    for(const s of[-1,1])L.ped.push([caixa(1.2,hh*.7,l*.7),em(B,s*(l/2+.4),hn+hh*.45,-.5),.62]);/* orelhas compridas */
    rosto(em(B,0,hn,0),l,hh,l*.45,false,3);}
  /* a quinta cabeça: bloco bruto, metade do rosto, andaime; a boca é uma entrada */
  {const q=QUINTA,B=base(q.u,q.v,H0,ang(-1,0)),l=q.l;
    L.ped.push([caixa(l,q.h,l),em(B,0,q.h/2-.4,0),.55]);rosto(em(B,0,q.h*.35,0),l,q.h*.6,l/2,false,3,true);
    L.preto.push([caixa(2.4,3,.1),em(B,0,1.5,l/2+.05),1]);
    for(let i=0;i<4;i++)for(const s of[-1,1])L.mad.push([caixa(.22,q.h*.9,.22),em(B,s*(l/2+.9),q.h*.45,l/2+1.2-i*(l/3)),.5]);
    for(let j=1;j<5;j++)L.mad.push([caixa(.18,.18,l+2.6),em(B,-l/2-.9,j*q.h/5,0),.5],[caixa(l+2,.18,.18),em(B,0,j*q.h/5,l/2+1.2),.5],[caixa(l+2,.1,1.2),em(B,0,j*q.h/5+.12,l/2+1.4),.45]);}
  /* ================= JUNTAR ================= */
  for(const[k,m]of[['ped',pedM],['piso',pisoM],['pig',pigM],['mad',madF],['jan',janM],['preto',pretoM],['cal',calM],['ocre',ocreM],['aren',arenM],['azu',azuM],['trel',trelM],['friz',frizM],['sujo',sujoM],['esc',escM],['bar',barM],['pe',peM],['laje',lajeM],['teto',tetoM],['corda',cordaM],['palma',palmaM],['hera',heraM],['moita',moitaM],['tronco',troncoM],['seix',seixM],['agua',aguaM],['tap0',TAPS[0]],['tap1',TAPS[1]],['tap2',TAPS[2]],...PANOS.map((m,i)=>['p'+i,m])])if(L[k].length){const o=V8.junta(L[k],m,'ukhumar');scene.remove(o);o.userData.keep=true;raiz.add(o);}
  const luzD=new THREE.PointLight(0xffa060,0,14,1.6);raiz.add(luzD);
  /* ================= PRESENTE ANTES DE PREÇO ================= */
  {const c=PRESENTES,[x,z]=mundo(c.u,c.v),sis={trocarMoeda:(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.'};/* 89h carrega depois: pega na hora */
   addInteract('vila',x,z,3.2,'Oferecer um gesto',()=>{K.gesto=gameDay||1;showDialogue('A casa dos presentes','Você abre as duas mãos, como no Primeiro Rosto. O homem atrás do balcão faz o mesmo e só então olha o que você traz. «Agora podemos falar de preço.»');},{cond:()=>K.dentro===c&&K.gesto!==(gameDay||1)});
   addInteract('vila',x,z,3.2,'Comprar um presente de Ukhumar',()=>flashPrompt(sis.trocarMoeda('presente',1,true)),{cond:()=>K.dentro===c&&K.gesto===(gameDay||1)});
   addInteract('vila',x,z,3.2,'Trocar os presentes',()=>flashPrompt(sis.trocarMoeda('presente',player.moedas.presente||0,false)),{cond:()=>K.dentro===c&&K.gesto===(gameDay||1)&&(player.moedas.presente||0)>0});}
  {const[x,z]=mundo(OFICINA.u,OFICINA.v);addInteract('vila',x,z,3.2,'Ver os rostos por fazer',()=>showDialogue('A oficina','Lajes encostadas na parede, cada uma com um rosto começado. Alguns têm nome riscado no pé; um não tem nome nenhum e está mais adiantado que todos. Pó vermelho até o teto. No chão, um balde de água coberto com pano.'),{cond:()=>K.dentro===OFICINA});}
  {const[x,z]=mundo(-LAGO.r-1.6,0);addInteract('vila',x,z,2.6,'Olhar no lago',()=>{if(K.rostoDado)return showDialogue('O lago','Você se inclina e para. O seu rosto está na quinta cabeça agora. Os de Ukhumar desviam os olhos de você, com respeito, e você entende: olhar seria tirar dele o que você deu.');
     showDialogue('O lago','Água escura e parada. Seu rosto aparece, cansado, e atrás dele, por um instante, outros rostos, de pedra, que não estão em volta. A névoa não entra na mesa. Dizem que é porque aqui todo mundo tem retrato.');});}
  /* ================= TEMPO ================= */
  /* ================= DUNAS: manto de areia com ondulação, por cima do chão; afunda sob a estrada e na borda ================= */
  const dunaT=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#b89a6c';g.fillRect(0,0,512,512);
    for(let i=0;i<9000;i++){const v=150+R()*70|0;g.fillStyle=`rgba(${v},${v*.82|0},${v*.58|0},${.10+R()*.18})`;g.fillRect(R()*512,R()*512,1+R()*1.6,1+R()*1.6);}
    for(let y=0;y<512;y+=7+R()*4){g.strokeStyle=`rgba(80,60,36,${.08+R()*.08})`;g.lineWidth=1.4+R();g.beginPath();for(let x=0;x<=512;x+=8)g.lineTo(x,y+Math.sin(x/37+y)*3+Math.sin(x/11)*.8);g.stroke();
      g.strokeStyle='rgba(236,214,170,.10)';g.lineWidth=1;g.beginPath();for(let x=0;x<=512;x+=8)g.lineTo(x,y-2+Math.sin(x/37+y)*3);g.stroke();}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;})();
  {const NA=300,r0=RW+6,r1=RM+168,NR=64,P=[],C=[],UV=[],I=[],S=V8.sudeste;
    for(let i=0;i<=NR;i++){const t=i/NR,r=r0+(r1-r0)*Math.pow(t,1.15);for(let k=0;k<=NA;k++){const a=k/NA*Math.PI*2,u=Math.cos(a)*r,v=Math.sin(a)*r,[x,z]=mundo(u,v),e=r-RM;
      let y=groundH(x,z)+.05;const kd=V8.ukhDuna(x,z),borda=r<RM?ss(r0,r0+6,r):1,rd=S&&S.d?S.d(x,z):99,fim=ss(r1,r1-26+9*Math.sin(a*7),r);
      const vis=Math.min(borda,fim,ss(3.2,6.5,rd));y-= (1-vis)*1.2;P.push(x,y,z);UV.push(x/6,z/6);const q=.92+.1*Math.sin(a*13+r*.2);C.push(q,q*.97,q*.93);}}
    for(let i=0;i<NR;i++)for(let k=0;k<NA;k++){const a=i*(NA+1)+k,b=a+NA+1;I.push(a,a+1,b,a+1,b+1,b);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
    if(g.attributes.normal.getY(NA*2)<0){I.reverse();g.setIndex(I);g.computeVertexNormals();}
    const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:dunaT,vertexColors:true,roughness:.97,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.material.userData.v8a=true;m.receiveShadow=true;m.userData.keep=true;raiz.add(m);}
  /* areia soprada: grãos perto do jogador, só fora do muro e mais forte com vento */
  const GR=700,grG=new THREE.BufferGeometry(),grP=new Float32Array(GR*3);for(let i=0;i<GR;i++){grP[3*i]=(R()-.5)*50;grP[3*i+1]=R()*2.2;grP[3*i+2]=(R()-.5)*50;}grG.setAttribute('position',new THREE.BufferAttribute(grP,3));
  const grM=new THREE.PointsMaterial({color:0xcdb487,size:.06,transparent:true,opacity:0,depthWrite:false}),grao=new THREE.Points(grG,grM);grao.frustumCulled=false;grao.userData.keep=true;raiz.add(grao);
  /* ================= SONS DO BIOMA: gravações (Freesound CC0) em laço, cada uma com a sua fonte ================= */
  const LACOS={ventodeserto:{v:0},areia:{v:0},bazar:{v:0},fonte:{v:0},rola:{v:0}};
  const laco=(n,alvo)=>{const L=LACOS[n];L.alvo=alvo;if(!L.g){if(alvo<=.001||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started||!realAudio.buffers[n+'1'])return;const ac=audioCtx,s=ac.createBufferSource();s.buffer=V8.semEmenda(realAudio.buffers[n+'1']);s.loop=true;
      L.g=ac.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(typeof ambMaster!=='undefined'&&ambMaster?ambMaster:ac.destination);s.start(0,Math.random()*s.buffer.duration*.8);L.s=s;}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);};
  K.somLacos=LACOS;
  const sons=(dt,on,p,d)=>{const[u,v]=local(p.x,p.z),r=hyp(u,v),dia=1-ss(.3,.75,dayCycle.darkness||0),dentroM=r<RW-3,vt=Math.min(1.4,.5+(weather.cur.wind||.4));
    laco('ventodeserto',on?.30*vt*(dentroM?.45:1)*ss(RM+260,RM+80,r):0);
    laco('areia',on?.22*vt*ss(RW+4,RW+30,r)*ss(RM+200,RM+120,r):0);
    laco('bazar',on?.42*dia*ss(PRACA+26,PRACA-6,r):0);
    {let df=99;for(const[x,z]of K.fontes||[])df=Math.min(df,hyp(p.x-x,p.z-z));laco('fonte',on?.5*ss(22,3,df):0);}
    laco('rola',on?.16*dia*ss(RW,RW-20,r):0);
    grM.opacity=on?.55*ss(RW+2,RW+24,r)*ss(RM+190,RM+130,r)*vt:0;grao.visible=grM.opacity>.01;
    if(grao.visible){grao.position.set(p.x,p.y,p.z);const w=dt*(5+4*vt);for(let i=0;i<GR;i++){let x=grP[3*i]+w,y=grP[3*i+1]+Math.sin(tt*3+i)*dt*.6,z=grP[3*i+2]+w*.35;if(x>25)x-=50;if(z>25)z-=50;if(y<0||y>2.4)y=R()*.4;grP[3*i]=x;grP[3*i+1]=y;grP[3*i+2]=z;}grG.attributes.position.needsUpdate=true;}};
  let tt=0,vento=8;
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-K.F.x,p.z-K.F.z),on=player.zone==='vila'&&d<1600;raiz.visible=on;try{sons(dt,on&&d<RM+300,p,d);}catch(e){}if(!on)return;tt+=dt;aguaN.offset.set(tt*.011,tt*.006);if(K.jorro){K.jorro.scale.set(1+.08*Math.sin(tt*9),1+.06*Math.sin(tt*7.3),1);}
    {let q=null;const[u,v]=local(p.x,p.z);for(const c of dentro){const pu=u-c.u,pv=v-c.v,lx=pu*c.dv-pv*c.du,lz=pu*c.du+pv*c.dv;if(Math.abs(lx)<c.ih[0]&&Math.abs(lz)<c.ih[1])q=c;}K.dentro=q;
     if(q){const[x,z]=mundo(q.u,q.v);luzD.position.set(x,H0+q.h-1.2,z);luzD.intensity=3.4+.3*Math.sin(tt*7);}else luzD.intensity=0;}
    janM.emissiveIntensity=ss(.25,.75,dayCycle.darkness)*1.6;
    /* nenhum sino: o vento passa nas bocas das cabeças e assobia */
    /* rajadas gravadas, vindas de oeste, mais fortes nas dunas */
    vento-=dt;if(vento<=0){vento=12+R()*16;if(d<RM+250){const a=Math.PI+r_(-.6,.6);V8.som('rajadadeserto',p.x+Math.cos(a)*25,p.z+Math.sin(a)*25,{v:.55*(d>RW?1:.5),ref:20,max:80});}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),ukhumar:{gesto:K.gesto||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);K.gesto=+(dd&&dd.ukhumar&&dd.ukhumar.gesto)||0;};
}
