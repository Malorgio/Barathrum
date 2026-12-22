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
  const lajT=tela(512,512,(g,w,h)=>{g.fillStyle='#a08462';g.fillRect(0,0,w,h);for(let n=0;n<16000;n++){const k=R();g.fillStyle=`rgba(${k<.4?'120,94,66':k<.8?'186,162,126':'150,120,90'},${.06+R()*.16})`;g.fillRect(R()*w,R()*h,1+R()*5,1+R()*3);}
    for(let n=0;n<40;n++){g.fillStyle='rgba(110,86,60,.18)';g.beginPath();g.ellipse(R()*w,R()*h,r_(10,40),r_(6,20),R()*3,0,7);g.fill();}});/* terra batida da mesa */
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
  L.piso.push([new THREE.CylinderGeometry(RM,RM+1.5,3.5,64),base(0,0,H0-1.77,0),.8]);/* com rodapé: a beira da mesa não flutua */
  /* o lago: borda de pedra baixa e a água escura, parada */
  for(let k=0;k<24;k++){const a=k/24*Math.PI*2,B=base(Math.cos(a)*(LAGO.r+.35),Math.sin(a)*(LAGO.r+.35),H0,ang(Math.cos(a),Math.sin(a)));L.ped.push([caixa(2.5,.6,.7),em(B,0,.3,0),r_(.6,.8)]);}
  const agua=new THREE.Mesh(new THREE.CircleGeometry(LAGO.r,40),new THREE.MeshStandardMaterial({color:0x0c1416,roughness:.05,metalness:.2}));agua.rotation.x=-Math.PI/2;{const[x,z]=mundo(0,0);agua.position.set(x,H0+.25,z);}agua.userData.keep=true;raiz.add(agua);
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
    tx=r=>{if(!r)return null;const t=TLd.load(URL.createObjectURL(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])],{type:'image/jpeg'})));t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;},O={};
    for(const q of h)O[q.id]=()=>q.ms||(q.ms=q.pt.map(p=>{const C=(T_,r)=>new T_(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),P=C(Uint16Array,p.p),f=new Float32Array(P.length);for(let i=0;i<P.length;i++)f[i]=p.mi[i%3]+P[i]/65535*(p.ma[i%3]-p.mi[i%3]);const N=C(Int8Array,p.n),nf=new Float32Array(N.length);for(let i=0;i<N.length;i++)nf[i]=N[i]/127;
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(C(Uint16Array,p.i),1));g.computeBoundingBox();
      const c=tx(p.c);if(c)c.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:c,normalMap:tx(p.r),roughness:.85});if(!c&&p.k)m.color.setRGB(...p.k);m.name=p.m||'';m.userData.v8a=true;return{g,m};}));return O;})();
  V8.ukhAcervo=AC;
  /* peça do acervo de altura dada, pé no chão, de frente para (du,dv) */
  const peca=(id,alt,u,v,du,dv,dy=0,tom)=>{const G=new THREE.Group(),bb=new THREE.Box3();for(const p of AC[id]())bb.union(p.g.boundingBox);const k=alt/(bb.max.y-bb.min.y),c=bb.getCenter(new THREE.Vector3());
    for(const p of AC[id]()){const m=new THREE.Mesh(p.g,tom?tom(p.m):p.m);m.scale.setScalar(k);m.position.set(-c.x*k,-bb.min.y*k,-c.z*k);m.castShadow=m.receiveShadow=true;m.userData.keep=true;G.add(m);}
    const[x,z]=mundo(u,v);G.position.set(x,H0+dy,z);G.rotation.y=ang(du,dv);G.userData.keep=true;raiz.add(G);return G;};
  const tinge=(hex,semMapa)=>m=>{const q=m.clone();q.color.setHex(hex);if(semMapa)q.map=null;q.roughness=.85;return q;};
  /* ---- matéria ---- */
  const calT=tela(512,512,(g,w,h)=>{g.fillStyle='#d4c9b3';g.fillRect(0,0,w,h);for(let n=0;n<16000;n++){const k=R();g.fillStyle=`rgba(${k<.5?'236,229,212':'160,144,118'},${.04+R()*.1})`;const s=1+R()*7;g.fillRect(R()*w,R()*h,s,s*.7);}
    for(let n=0;n<26;n++){let x=R()*w,y=R()*h;g.strokeStyle='rgba(110,92,70,.32)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);for(let k=0;k<8;k++){x+=r_(-12,12);y+=r_(4,16);g.lineTo(x,y);}g.stroke();}
    for(let n=0;n<40;n++){const x=R()*w,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(120,100,76,.14)');gr.addColorStop(1,'rgba(120,100,76,0)');g.fillStyle=gr;g.fillRect(x,0,2+R()*6,h*r_(.1,.5));}});
  calT.repeat.set(.22,.22);const calM=new THREE.MeshStandardMaterial({map:calT,bumpMap:calT,bumpScale:1.2,roughness:.96,vertexColors:true});calM.userData.v8a=true;
  const barT=tela(512,512,(g,w,h)=>{g.fillStyle='#8a6c4c';g.fillRect(0,0,w,h);for(let j=0;j<16;j++){let x=-(j%2)*24;while(x<w){const k=r_(.82,1.08);g.fillStyle=`rgb(${168*k|0},${136*k|0},${98*k|0})`;g.fillRect(x+2,j*32+2,46,28);x+=48;}}
    for(let n=0;n<6000;n++){g.fillStyle=`rgba(${R()<.5?'70,50,34':'200,176,140'},${R()*.12})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*2);}});
  barT.repeat.set(.18,.18);const barM=new THREE.MeshStandardMaterial({map:barT,bumpMap:barT,bumpScale:1.6,roughness:.97,vertexColors:true});barM.userData.v8a=true;
  const peT=tela(256,256,(g,w,h)=>{g.fillStyle='#8c6e50';g.fillRect(0,0,w,h);for(let n=0;n<5000;n++){g.fillStyle=`rgba(${R()<.5?'60,44,30':'170,140,104'},${.05+R()*.15})`;g.fillRect(R()*w,R()*h,1+R()*4,1+R()*3);}});
  peT.repeat.set(.3,.3);const peM=new THREE.MeshStandardMaterial({map:peT,roughness:1,vertexColors:true});peM.userData.v8a=true;
  const lajeT=tela(512,512,(g,w,h)=>{g.fillStyle='#6e604c';g.fillRect(0,0,w,h);for(let j=0;j<8;j++){let x=-R()*60;while(x<w){const l=r_(50,110),k=r_(.8,1.05);g.fillStyle=`rgb(${158*k|0},${140*k|0},${110*k|0})`;g.fillRect(x+3,j*64+3,l-6,58);x+=l;}}for(let n=0;n<5000;n++){g.fillStyle=`rgba(${R()<.5?'80,66,50':'220,206,180'},${R()*.1})`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*3);}});
  lajeT.repeat.set(.25,.25);const lajeM=new THREE.MeshStandardMaterial({map:lajeT,bumpMap:lajeT,bumpScale:1.2,roughness:.92,vertexColors:true});lajeM.userData.v8a=true;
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
  const dentro=[];
  const ocreM=calM.clone();ocreM.color.setHex(0xe2c49a);ocreM.userData.v8a=true;L.ocre=[];
  for(const c of CASAS){const B=base(c.u,c.v,H0,ang(c.du,c.dv)),w=c.w,d=c.d,h=c.h,t=r_(.9,1.04),fz=d/2,rb=R(),PAR=rb<.2?L.bar:rb<.45?L.ocre:L.cal;
    if(c.aberta){const e=.3,pg=.8;for(const[x,z,a,b]of[[0,-d/2+e/2,w,e],[-w/2+e/2,0,e,d],[w/2-e/2,0,e,d]])PAR.push([caixa(a,h,b),em(B,x,h/2-.2,z),t]);
      for(const s of[-1,1])PAR.push([caixa((w-2*pg)/2,h,e),em(B,s*(w/2+pg)/2,h/2-.2,d/2-e/2),t]);PAR.push([caixa(2*pg,h-2.4,e),em(B,0,2.4+(h-2.4)/2-.2,d/2-e/2),t]);
      PAR.push([caixa(w,.3,d),em(B,0,h-.15,0),t*.95]);PAR.push([mole(w+.08,d+.08,.45,.3),em(B,0,h-.05,0),t]);L.teto.push([caixa(w-.5,.1,d-.5),em(B,0,h+.2,0),r_(.9,1.05)]);
      L.pe.push([caixa(w+.1,.45,.12),em(B,0,.02,d/2+.02),1]);L.mad.push([caixa(2*pg+.6,.18,.5),em(B,0,2.42,d/2),.8]);dentro.push(c);}
    else{PAR.push([mole(w,d,h),em(B,0,-.2,0),t]);L.pe.push([mole(w+.12,d+.12,.5,.4),em(B,0,-.3,0),r_(.85,1)]);
      PAR.push([mole(w+.06,d+.06,.42,.38),em(B,0,h-.05,0),t]);L.teto.push([mole(w-.5,d-.5,.2,.25),em(B,0,h+.08,0),r_(.85,1.05)]);
      /* porta: recuo escuro, folha de tábuas, verga, degrau */
      const px=c.px=0;L.preto.push([caixa(1.2,2.2,.3),em(B,px,1.1,fz-.08),1]);L.mad.push([caixa(1.06,2.06,.08),em(B,px,1.03,fz+.02),r_(.7,1)],[caixa(1.6,.18,.46),em(B,px,2.3,fz+.05),.8]);L.pe.push([caixa(1.4,.16,.5),em(B,px,.06,fz+.28),1]);}
    {const[x,z]=mundo(c.u+c.du*(d/2+1.1),c.v+c.dv*(d/2+1.1));c.porta={x,z};}
    /* vigas na frente e atrás */
    for(let k=0;k<Math.floor(w/.9);k++)for(const s of[1,-1])L.mad.push([VIG,em(B,-w/2+.45+k*.9,h-.35,s*(d/2+.2)),r_(.7,1)]);
    /* janelas: uma ou duas na frente, uma atrás; acendem à noite */
    const pxx=c.aberta?0:c.px;for(const jx of[-w/2+1.1,w/2-1.1])if(Math.abs(jx-pxx)>1.4&&R()<.85){const jy=Math.min(h-1.3,r_(2.4,3.2));L.jan.push([caixa(.6,.72,.12),em(B,jx,jy,fz-.02),1]);L.mad.push([caixa(.85,.1,.36),em(B,jx,jy-.41,fz+.05),.8],[caixa(.8,.12,.3),em(B,jx,jy+.42,fz+.04),.8]);}
    if(R()<.7){const jx=r_(-w/4,w/4),jy=Math.min(h-1.3,2.6);L.jan.push([caixa(.55,.65,.12),em(B,jx,jy,-fz+.02),1]);L.mad.push([caixa(.8,.1,.36),em(B,jx,jy-.38,-fz-.05),.8]);}
    /* um andar de cima recuado, com escada de fora */
    if(c.andar&&!c.aberta){const aw=w*.48,ad=d*.5,ah=r_(2.3,2.8),ax=-w/4+.1,az=-d/4+.1;PAR.push([mole(aw,ad,ah,.3),em(B,ax,h+.1,az),t],[mole(aw+.05,ad+.05,.35,.3),em(B,ax,h+.1+ah-.05,az),t]);L.teto.push([mole(aw-.4,ad-.4,.15,.2),em(B,ax,h+.1+ah+.05,az),1]);
      L.jan.push([caixa(.5,.6,.12),em(B,ax,h+1.5,az+ad/2-.02),1]);for(let k=0;k<Math.floor(aw/.9);k++)L.mad.push([VIG,em(B,ax-aw/2+.45+k*.9,h+ah-.2,az+ad/2+.2),.8]);
      const sx=w/2+.5;for(let k=0;k<Math.ceil(h/.3);k++)PAR.push([caixa(.95,.3,.5),em(B,sx,.15+k*.3,d/2-.4-k*.36),t*.97]);}
    /* jardim no terraço: canteiro, moita e hera caindo pela frente */
    if(c.jardim&&!c.andar){const y=h+.38;for(let k=0;k<4;k++){const x=-w/2+.9+k*(w-1.8)/3;L.pe.push([caixa(.9,.4,.6),em(B,x,y,fz-.55),.9]);L.moita.push([new THREE.IcosahedronGeometry(r_(.35,.55),0),em(B,x,y+.45,fz-.55,R(),R()),r_(.8,1.1)]);
      if(R()<.8){const lh=r_(1.4,h*.6);const g=new THREE.PlaneGeometry(r_(.9,1.5),lh);L.hera.push([g,em(B,x,y+.1-lh/2,fz+.16),1]);}}}
    /* um tapete tomando sol na platibanda */
    if(R()<.12){const m=(R()*3)|0;L['tap'+m].push([new THREE.PlaneGeometry(1.3,2),em(B,r_(-w/4,w/4),h-.6,fz+.2),1]);}}
  /* ---- varais: entre frentes que se olham por cima da viela ---- */
  {let nv=0;const fr=c=>[c.u+c.du*c.d/2,c.v+c.dv*c.d/2];
   for(let i=0;i<CASAS.length&&nv<70;i++)for(let j=i+1;j<CASAS.length&&nv<70;j++){const A=CASAS[i],Bc=CASAS[j];if(A.du*Bc.du+A.dv*Bc.dv>-.55)continue;const a=fr(A),b=fr(Bc),dd=hyp(a[0]-b[0],a[1]-b[1]);if(dd<4||dd>11)continue;if(R()<.35)continue;
     const yA=H0+A.h+.4,yB=H0+Bc.h+.4,[ax,az]=mundo(a[0],a[1]),[bx,bz]=mundo(b[0],b[1]),P=[];for(let k=0;k<=8;k++){const t=k/8;P.push(new THREE.Vector3(ax+(bx-ax)*t,yA+(yB-yA)*t-Math.sin(t*Math.PI)*.4,az+(bz-az)*t));}
     const cv=new THREE.CatmullRomCurve3(P);L.corda.push([new THREE.TubeGeometry(cv,12,.016,3),new THREE.Matrix4(),1]);const ry=Math.atan2(bx-ax,bz-az)+Math.PI/2,n=2+((R()*4)|0);
     for(let k=0;k<n;k++){const p=cv.getPoint((k+.6)/(n+.2)),pw=r_(.6,1.3),ph=r_(.7,1.5);pano(new THREE.Matrix4(),p.x,p.y-ph/2+.02,p.z,pw,ph,ry+r_(-.1,.1),(R()*99)|0);}nv++;}}
  /* ---- o chão: mesa de terra batida, praça e via processional de lajes, vielas de terra ---- */
  for(const w of VIAS){for(let i=0;i+1<w.p.length;i++){const a=w.p[i],b=w.p[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(hyp(m[0],m[1])<PRACA-1)continue;const B=base(m[0],m[1],H0,ang(b[0]-a[0],b[1]-a[1]));
    if(w.tipo==='proc'){L.laje.push([caixa(w.lr*2,.1,l+.4),em(B,0,.03,0),r_(.9,1.05)]);for(const s of[-1,1])L.pe.push([caixa(.35,.18,l+.3),em(B,s*(w.lr+.15),.05,0),.8]);}
    else L.pe.push([caixa(w.lr*2,.05,l+.3),em(B,0,.015,0),r_(.88,1)]);}}
  L.laje.push([new THREE.CylinderGeometry(PRACA,PRACA,.1,48),base(0,0,H0+.035,0),.88]);
  /* ---- muralha de barro, ameias em degrau, torres a cada seis lances ---- */
  {const n=96,sl=2*Math.PI*RW/n;MURO.forEach((m,k)=>{const B=base(m.u,m.v,H0,ang(m.u,m.v));L.bar.push([caixa(sl+.25,6,2.4),em(B,0,2.8,0),r_(.88,1.02)]);L.bar.push([caixa(sl+.3,.35,2.6),em(B,0,5.85,0),.9]);
      for(let q=0;q<Math.floor(sl/1.25);q++){const x=-sl/2+.62+q*1.25;for(const[ww,yy]of[[.95,6.2],[.62,6.55],[.3,6.9]])L.bar.push([caixa(ww,.35,.5),em(B,x,yy,-.95),.95]);}
      const ki=Math.round((Math.atan2(m.v,m.u)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*n);if(ki%6===0)L.bar.push([caixa(4.4,8,3.6),em(B,0,3.8,.6),.92],[caixa(4.6,.4,3.8),em(B,0,7.9,.6),.88]);});}
  /* ---- o portão, de tijolo vidrado, com os touros alados de guarda por fora e por dentro ---- */
  peca('ishtar',11.5,GATE.u,GATE.v,-1,0,0,m=>{const q=m.clone();q.color.setHex(0xaeb2bf);q.roughness=.7;return q;});
  for(const du of[-8.5,10])for(const s of[-1,1])peca('lamassu',4.4,GATE.u+du,s*3.6,0,-s,0,m=>{const q=m.clone();if(/Wall/.test(m.name||'')){q.map=null;q.color.setHex(0xb39d7e);}return q;});
  /* ---- os leões alados, de calcário, na entrada da praça ---- */
  for(const s of[-1,1]){const B=base(-PRACA-4,s*6,H0,ang(-1,0));L.cal.push([caixa(2.6,1.6,2.6),em(B,0,.8,0),.95]);L.laje.push([caixa(3,.25,3),em(B,0,1.65,0),.95],[caixa(3,.3,3),em(B,0,.12,0),.9]);
    peca('leaoalado',3.2,-PRACA-4,s*6,-1,0,1.77,tinge(0xb3a283,true));CI.push([-PRACA-4,s*6,1.9]);}
  /* ---- o zigurate, de tijolo azul e ouro, onde a via acaba ---- */
  peca('zigurate2',26,ZIG.u,ZIG.v,-1,0,-.1,m=>{const q=m.clone();q.color.multiplyScalar(.82);q.roughness=.9;return q;});
  /* ---- a feira em volta do lago: toldos, bancas, tapetes e potes ---- */
  const POTES=[];
  {const NB=10;for(let k=0;k<NB;k++){const a=(k+.5)/NB*Math.PI*2;if(Math.abs(Math.sin(a))<.3)continue;const r=r_(19,26),u=Math.cos(a)*r,v=Math.sin(a)*r,B=base(u,v,H0,ang(-Math.cos(a),-Math.sin(a))),w=r_(3.4,4.4),d=r_(2.4,3),pk=(R()*7)|0;
    for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const hh=sz<0?2.9:2.4;L.mad.push([new THREE.CylinderGeometry(.06,.07,hh,6),em(B,sx*w/2,hh/2,sz*d/2),.8]);}
    const g=new THREE.PlaneGeometry(w+.4,d+.5,8,6),q=g.attributes.position;for(let i=0;i<q.count;i++){const a_=q.getX(i)/(w/2+.2),b_=q.getY(i)/(d/2+.25);q.setZ(i,-(1-a_*a_)*(1-b_*b_)*.26+b_*.25);}g.computeVertexNormals();L['p'+pk].push([g,em(B,0,2.65,0,-Math.PI/2),1]);
    L.mad.push([caixa(w-.4,.8,1.1),em(B,0,.4,-.4),.75]);L['tap'+(k%3)].push([new THREE.PlaneGeometry(1.1,1.6),em(B,-w/2+.8,.9,-d/2+.42),1],[new THREE.PlaneGeometry(1.2,1),em(B,.2,.81,-.4,-Math.PI/2),1]);
    for(let i=0;i<2;i++)POTES.push(['ceramica',r_(.3,.5),B,-w/2+.9+i*(w-1.8),.8,-.4]);for(let i=0;i<3;i++)POTES.push(['jarro',r_(.5,.9),B,r_(-w/2,w/2),0,r_(.6,1.4)]);CI.push([u,v,Math.max(w,d)/2+.2]);}}
  {const by={};for(const p of POTES)(by[p[0]]=by[p[0]]||[]).push(p);for(const id in by){const parts=AC[id]();for(const pt of parts){const bb=pt.g.boundingBox,k0=1/(bb.max.y-bb.min.y),c=bb.getCenter(new THREE.Vector3()),im=new THREE.InstancedMesh(pt.g,pt.m,by[id].length);
      by[id].forEach((p,i)=>{const k=k0*p[1],M=p[2].clone().multiply(new THREE.Matrix4().makeRotationY(R()*6).setPosition(p[3],p[4],p[5])).multiply(new THREE.Matrix4().makeScale(k,k,k)).multiply(new THREE.Matrix4().makeTranslation(-c.x,-bb.min.y,-c.z));im.setMatrixAt(i,M);});
      im.castShadow=im.receiveShadow=true;im.userData.keep=true;raiz.add(im);}}}
  /* ---- palmeiras de tâmara: ao longo da via e em volta do lago ---- */
  const viaPerto=(u,v,m)=>VIAS.some(w=>w.p.some((q,i)=>i+1<w.p.length&&(()=>{const a=w.p[i],b=w.p[i+1],ex=b[0]-a[0],ey=b[1]-a[1],l2=ex*ex+ey*ey||1e-9;let t=((u-a[0])*ex+(v-a[1])*ey)/l2;t=t<0?0:t>1?1:t;return hyp(u-a[0]-ex*t,v-a[1]-ey*t)<w.lr+m;})()));
  const palma=(u,v,hh)=>{if(viaPerto(u,v,.6))return;const B=base(u,v,H0,R()*6);L.tronco.push([new THREE.CylinderGeometry(.16,.27,hh,7),em(B,0,hh/2,0,.05,0,.03),r_(.85,1.1)]);for(let k=0;k<11;k++){const a=k/11*Math.PI*2;L.palma.push([new THREE.PlaneGeometry(.7,3.6,1,3),em(B,Math.cos(a)*1.5,hh-.35,Math.sin(a)*1.5,-1.15,-a+Math.PI/2),r_(.85,1.1)]);}CI.push([u,v,.35]);};
  for(const w of VIAS)if(w.tipo==='proc')for(let i=2;i<w.p.length;i+=3){const[a,b]=w.p[i];if(hyp(a,b)<PRACA+2)continue;for(const s of[-1,1])if(R()<.75)palma(a,b+s*(w.lr+1.6),r_(6.5,9.5));}
  for(let k=0;k<9;k++){const a=(k+.3)/9*Math.PI*2;if(Math.abs(Math.sin(a))<.2)continue;palma(Math.cos(a)*(LAGO.r+4.5),Math.sin(a)*(LAGO.r+4.5),r_(7,10));}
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
  for(const[k,m]of[['ped',pedM],['piso',pisoM],['pig',pigM],['mad',madF],['jan',janM],['preto',pretoM],['cal',calM],['ocre',ocreM],['bar',barM],['pe',peM],['laje',lajeM],['teto',tetoM],['corda',cordaM],['palma',palmaM],['hera',heraM],['moita',moitaM],['tronco',troncoM],['tap0',TAPS[0]],['tap1',TAPS[1]],['tap2',TAPS[2]],...PANOS.map((m,i)=>['p'+i,m])])if(L[k].length){const o=V8.junta(L[k],m,'ukhumar');scene.remove(o);o.userData.keep=true;raiz.add(o);}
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
  let tt=0,vento=8;
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-K.F.x,p.z-K.F.z),on=player.zone==='vila'&&d<1600;raiz.visible=on;if(!on)return;tt+=dt;
    {let q=null;const[u,v]=local(p.x,p.z);for(const c of dentro){const pu=u-c.u,pv=v-c.v,lx=pu*c.dv-pv*c.du,lz=pu*c.du+pv*c.dv;if(Math.abs(lx)<c.ih[0]&&Math.abs(lz)<c.ih[1])q=c;}K.dentro=q;
     if(q){const[x,z]=mundo(q.u,q.v);luzD.position.set(x,H0+q.h-1.2,z);luzD.intensity=3.4+.3*Math.sin(tt*7);}else luzD.intensity=0;}
    janM.emissiveIntensity=ss(.25,.75,dayCycle.darkness)*1.6;
    /* nenhum sino: o vento passa nas bocas das cabeças e assobia */
    vento-=dt;if(vento<=0){vento=14+R()*16;if(d<900){const f=Math.max(.05,1-d/900);noiseBurst(1.8,260+R()*120,.06*f);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),ukhumar:{gesto:K.gesto||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);K.gesto=+(dd&&dd.ukhumar&&dd.ukhumar.gesto)||0;};
}
