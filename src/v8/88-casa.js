/* ---------- V8.11 — A CASA DA VIÚVA ----------
   Primeira casa feita no próprio lugar: a parede tem espessura, a porta tem
   dobradiça e quem entra não passa por tela preta. É a régua das outras. */
{
  const {ss,clamp,mix}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(4177),r_=(a,b)=>a+(b-a)*R();
  const CX=-15,CZ=-13,RY=.5,W=6,D=5,H=2.5,CUM=4.62,ESP=.15,PX=-1.5,PL=.62,co=Math.cos(RY),si=Math.sin(RY);
  const mundo=(x,z)=>[CX+x*co+z*si,CZ-x*si+z*co],local=(x,z)=>{const a=x-CX,b=z-CZ;return[a*co-b*si,a*si+b*co];};
  let FL=-9;for(let x=-3;x<=3;x+=.5)for(let z=-2.5;z<=2.5;z+=.5){const[a,b]=mundo(x,z);FL=Math.max(FL,groundH(a,b));}FL+=.34;
  const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  const raiz=new THREE.Group();raiz.position.set(CX,FL,CZ);raiz.rotation.y=RY;raiz.userData.keep=true;scene.add(raiz);raiz.updateMatrixWorld(true);
  const chaoL=(x,z)=>{const[a,b]=mundo(x,z);return groundH(a,b)-FL;};

  /* ================= A CASA ANTIGA SAI ================= */
  const velha=scene.children.find(c=>c.isGroup&&c!==raiz&&Math.abs(c.position.x-CX)<.01&&Math.abs(c.position.z-CZ)<.01&&c.children.length>30);
  if(velha)for(const c of [...velha.children]){const p=c.position;if(Math.abs(p.x)<W/2+1.2&&p.z<D/2+1.35&&p.z>-D/2-1.4&&!(Math.abs(p.x)<1.2&&p.y<.6&&p.z>D/2+.8))velha.remove(c);}
  for(let i=obstacles.length-1;i>=0;i--)if(obstacles[i].x===CX&&obstacles[i].z===CZ)obstacles.splice(i,1);
  {const Z=ZONES.casa0;for(const o of [...scene.children])if(o.position.y<-9&&hyp(o.position.x-Z.cx,o.position.z-Z.cz)<9&&!residents.some(v=>v.g===o))scene.remove(o);}
  {const s=smokeSpots.find(s=>hyp(s.x-CX,s.z-CZ)<3);if(s){s.x=-900;s.z=-900;s.y=-900;}}

  /* ================= MATÉRIA ================= */
  const TL=new THREE.TextureLoader(),T=(n,c)=>{const t=TL.load(V8_TEX[n]);t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.anisotropy=4;if(c)t.colorSpace=THREE.SRGBColorSpace;return t;};
  const DE={value:.42};V8.casaLuz=DE;
  /* o lado de dentro recebe menos céu: o atributo de cor guarda o abrigo no canal azul de um segundo conjunto */
  const abriga=m=>{const a=m.onBeforeCompile;m.onBeforeCompile=sh=>{if(a)a(sh);sh.uniforms.uDe=DE;sh.fragmentShader='uniform float uDe;\n'+sh.fragmentShader.replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=uDe;reflectedLight.indirectSpecular*=uDe*.5;');};m.customProgramCacheKey=()=>'abriga'+(a?a.toString().length:0);m.userData.v8a=true;return m;};
  const madF=new THREE.MeshStandardMaterial({map:T('madeira_diff',1),normalMap:T('madeira_nor'),normalScale:new THREE.Vector2(1.1,1.1),roughness:.86,vertexColors:true,color:new THREE.Color(1.55,1.42,1.26)});madF.userData.v8a=true;
  const madD=abriga(madF.clone());madD.map=madF.map;madD.normalMap=madF.normalMap;
  const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;};
  /* cal passada com a mão: ondas de desempenadeira, fissura fina */
  const relevo=tela(256,256,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/w,Y=y/h,e=(a,b,s)=>{const f=(u,v)=>V8.fbm(u*a+s,v*b+s,4);return f(X,Y)*(1-X)*(1-Y)+f(X-1,Y)*X*(1-Y)+f(X,Y-1)*(1-X)*Y+f(X-1,Y-1)*X*Y;};const q=e(5,9,3)*.75+e(22,26,40)*.35,k=clamp(q*230,0,255),i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=k;im.data[i+3]=255;}g.putImageData(im,0,0);});
  const cal=c=>new THREE.MeshStandardMaterial({color:c,roughness:.97,bumpMap:relevo,bumpScale:2.2,vertexColors:true});
  const calF=cal(0xb3a68e);calF.userData.v8a=true;const calD=abriga(cal(0xa89a80));
  const pedF=V8.rockM,pedD=abriga(V8.rockM.clone());pedD.onBeforeCompile=(b=>sh=>{V8.rockM.onBeforeCompile(sh);sh.uniforms.uDe=DE;sh.fragmentShader='uniform float uDe;\n'+sh.fragmentShader.replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=uDe;reflectedLight.indirectSpecular*=uDe*.5;');})();
  const palhaT=tela(256,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#463d2d';g.fillRect(0,0,w,h*.82);for(let i=0;i<2600;i++){const x=R()*w,y=R()*h*.93-30,l=50+R()*130,k=R();g.strokeStyle=`rgba(${66+k*74|0},${59+k*64|0},${44+k*48|0},${.35+R()*.6})`;g.lineWidth=.7+R()*1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*9,Math.min(h*(.84+R()*.15),y+l));g.stroke();}for(let i=0;i<260;i++){g.strokeStyle='rgba(22,17,10,.5)';g.lineWidth=1;const x=R()*w,y=R()*h*.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*6,y+40+R()*70);g.stroke();}});palhaT.colorSpace=THREE.SRGBColorSpace;palhaT.wrapT=THREE.ClampToEdgeWrapping;
  const palF=new THREE.MeshStandardMaterial({map:palhaT,bumpMap:palhaT,bumpScale:2.5,alphaTest:.45,roughness:1,side:THREE.DoubleSide,vertexColors:true});palF.userData.v8a=true;const palD=abriga(palF.clone());
  const ferF=V8.ferroM,panD=abriga(new THREE.MeshStandardMaterial({color:0xffffff,map:texCloth,bumpMap:texCloth,bumpScale:.6,roughness:1,vertexColors:true,side:THREE.DoubleSide}));
  const L={madF:[],madD:[],calF:[],calD:[],pedF:[],pedD:[],palF:[],palD:[],ferF:[],panD:[]};

  /* ================= FERRAMENTAS DE CARPINTEIRO ================= */
  /* peça de madeira: quina quebrada, leve empeno, veio ao longo do comprimento */
  function peca(len,w,h,o={}){const n=o.n||Math.max(1,Math.ceil(len/.7)),c=Math.min(w,h)*(o.ch??.16),e=o.e??.012,pr=o.q?[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]:[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c]],P=[],N=[],U=[],K=[],I=[],s1=R()*50,s2=R()*50,v0=R()*3,meia=R()<.5?.03:.53,esc=1/2.1,fim=o.fim??1;
    const pt=(k,j)=>{const t_=j/n,y=(t_-.5)*len,a=mix(1,fim,t_)*(1-.04*(j===0||j===n)),bx=(V8.noise(y*1.3+s1,1)-.5)*e*2.4,bz=(V8.noise(y*1.3+s2,7)-.5)*e*2.4,q=1+(V8.noise(y*4+k*3+s1,k)-.5)*e*5;return[pr[k][0]*a*q+bx,y,pr[k][1]*a*q+bz];};
    const np=pr.length;for(let k=0;k<np;k++){const k2=(k+1)%np,wf=hyp(pr[k2][0]-pr[k][0],pr[k2][1]-pr[k][1]),nx=(pr[k2][1]-pr[k][1])/wf,nz=-(pr[k2][0]-pr[k][0])/wf,u0=meia+((k*.137+s1)%1)*Math.max(0,.44-wf*.55),u1=u0+Math.min(.44,wf*.55),qn=k%2?1.22:1;
      const b=P.length/3;for(let j=0;j<=n;j++)for(const q of[k,k2]){const p=pt(q,j);P.push(...p);N.push(nx,0,nz);U.push(q===k?u0:u1,v0+(p[1]+len/2)*esc);const g=(.80+.34*V8.noise(p[1]*1.1+s2,q*.4))*qn*(j===0||j===n?.72:1);K.push(g,g,g);}
      for(let j=0;j<n;j++){const a=b+j*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}
    for(const j of[0,n]){const b=P.length/3,s=j?1:-1;for(let k=0;k<np;k++){P.push(...pt(k,j));N.push(0,s,0);U.push(meia+.2+pr[k][0]*.5,v0+pr[k][1]*.5);K.push(.55,.55,.55);}for(let k=1;k<np-1;k++)s>0?I.push(b,b+k+1,b+k):I.push(b,b+k,b+k+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);return g;}
  /* de A até B; w é a largura no plano dado por "lado" */
  const eixo=(a,b,lado)=>{const y=b.clone().sub(a).normalize(),x=lado.clone().sub(y.clone().multiplyScalar(lado.dot(y))).normalize(),z=x.clone().cross(y);return new THREE.Matrix4().makeBasis(x,y,z).setPosition(a.clone().add(b).multiplyScalar(.5));};
  const pau=(Lx,a,b,w,h,t_=1,o={})=>Lx.push([peca(a.distanceTo(b),w,h,o),eixo(a,b,o.lado||(Math.abs(b.y-a.y)>a.distanceTo(b)*.8?V(1,0,0):V(0,1,0))),t_]);
  const bloco=(()=>{const g0=new THREE.BoxGeometry(1,1,1,2,2,2),V_=[];for(let s=0;s<5;s++){const g=g0.clone(),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=hyp(x,y,z)||1,n=V8.fbm(x*2.1+s*9,y*2.3+z*2.7+s*4,3)-.5,k=.24;p.setXYZ(i,mix(x,x/l*.62,k)*(1+n*.22),mix(y,y/l*.62,k)*(1+n*.22),mix(z,z/l*.62,k)*(1+n*.22));const q=.75+n*.7;c.push(q,q,q);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();V_.push(g);}return V_;})();
  const pedra=(Lx,x,y,z,w,h,d,t_=1,ry=0)=>Lx.push([bloco[R()*5|0],M4(x,y,z,r_(-.03,.03),ry+r_(-.05,.05),r_(-.03,.03),w*1.06,h*1.08,d*1.06),t_*r_(.8,1.15)]);
  /* pano de parede de cal, ondulado; face de fora e face de dentro */
  function reboco(a,b,y0,y1,nrm,topo){const l=a.distanceTo(b),nu=Math.max(2,Math.ceil(l/.34)),nv=Math.max(2,Math.ceil((y1-y0)/.34)),dx=b.clone().sub(a).divideScalar(l);for(const f of[1,-1]){const P=[],U=[],K=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu*l,p=a.clone().addScaledVector(dx,s);let y=mix(y0,y1,j/nv);if(topo)y=Math.min(y,topo(p));const bo=Math.min(1,Math.min(i,nu-i,j,nv-j)),o=(ESP*.5-.015+(V8.fbm(p.x*1.9+p.z*1.7+f*5,y*1.8+3,3)-.5)*.055*bo)*f;P.push(p.x+nrm.x*o,y,p.z+nrm.z*o);U.push(s*.55,y*.55);
        const um=f>0?ss(.75,-.1,y)*.45+ss(H-.35,H,y)*.10:ss(.4,0,y)*.25+(V8.fuligem?V8.fuligem(p,y):0),m_=(.80+V8.fbm(p.x*.9+p.z*1.1+9,y*.8+f,3)*.42)*(1-um);K.push(m_,m_*(1-um*.10),m_*(1-um*.22));}
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=j*(nu+1)+i;I.push(q,q+1,q+nu+2,q,q+nu+2,q+nu+1);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));const c=V(dx.x,0,dx.z).cross(V(0,1,0));if(c.dot(nrm)*f<0)for(let k=0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q;}g.setIndex(I);g.computeVertexNormals();(f>0?L.calF:L.calD).push([g,new THREE.Matrix4(),1]);}}
  V8.fuligem=(p,y)=>ss(1.5,.2,hyp(p.x-2.8,p.z+.25))*ss(.8,2.4,y)*.65;

  V8.oficina={peca,eixo,pau,pedra,bloco,M4,madF,ferF,pedF,palF,calF,relevo,tela}; // as mesmas mãos erguem portão, muro e banca

  /* ================= ALICERCE, PISO, DEGRAU ================= */
  const volta=[[-W/2,D/2,W/2,D/2],[W/2,D/2,W/2,-D/2],[W/2,-D/2,-W/2,-D/2],[-W/2,-D/2,-W/2,D/2]];
  for(const[x0,z0,x1,z1]of volta){const l=hyp(x1-x0,z1-z0);let s=0;while(s<l-.05){const w=Math.min(l-s,r_(.36,.66)),k=(s+w/2)/l,x=mix(x0,x1,k),z=mix(z0,z1,k),g=chaoL(x,z)-.12,n=Math.max(1,Math.round((-.02-g)/.30));for(let j=0;j<n;j++)pedra(L.pedF,x,mix(g,-.02,(j+.5)/n),z,x0===x1?.40:w,(-.02-g)/n,x0===x1?w:.40,.8);s+=w;}}
  pedra(L.pedF,PX,-.17,D/2+.42,1.35,.22,.55,.95);pedra(L.pedF,PX+.05,-.30,D/2+.85,1.15,.20,.50,.85);
  for(let z=-D/2+.16,i=0;z<D/2-.05;i++){const w=r_(.20,.29);if(z+w>D/2)break;L.madD.push([peca(W-.2,w-.012,.05,{n:6,e:.006,ch:.10}),eixo(V(-W/2+.1,-.025+r_(-.004,.004),z+w/2),V(W/2-.1,-.025+r_(-.004,.004),z+w/2),V(0,0,1)),r_(.62,.95)]);z+=w;}

  /* ================= ENXAIMEL ================= */
  const JW=[1.02,1.78,.98,1.72],F=V(0,0,1),T_=V(0,0,-1),Di=V(1,0,0),E_=V(-1,0,0),z1=D/2,x1=W/2,quad=.20;
  const poste=(x,z,y0=0,y1=H)=>pau(L.madF,V(x,y0,z),V(x,y1,z),quad,quad,r_(.72,1));
  for(const x of[-x1,x1])for(const z of[-z1,z1])poste(x,z,-.04,H+.05);
  for(const x of[PX-PL-.09,PX+PL+.09,.12,JW[0]-.09,JW[1]+.09])poste(x,z1);for(const x of[-1.55,.1,1.6])poste(x,-z1);for(const z of[-1.02,.02,1.3])poste(-x1,z);for(const z of[-1.15,.65])poste(x1,z);
  for(const z of[-z1,z1]){pau(L.madF,V(-x1-.16,H+.06,z),V(x1+.16,H+.06,z),.20,.22,.82);if(z<0)pau(L.madF,V(-x1,.06,z),V(x1,.06,z),.16,.20,.7);}
  pau(L.madF,V(-x1,.06,z1),V(PX-PL-.1,.06,z1),.16,.20,.7);pau(L.madF,V(PX+PL+.1,.06,z1),V(x1,.06,z1),.16,.20,.7);
  for(const x of[-x1,x1]){pau(L.madF,V(x,H+.06,-z1),V(x,H+.06,z1),.20,.22,.82);pau(L.madF,V(x,.06,-z1),V(x,.06,z1),.16,.20,.7);}
  const trav=(a,b)=>pau(L.madF,a,b,.15,.17,r_(.75,.95));
  trav(V(.12,1.02,z1),V(JW[0]-.1,1.02,z1));trav(V(JW[0]-.1,JW[2]-.07,z1),V(JW[1]+.1,JW[2]-.07,z1));trav(V(JW[0]-.1,JW[3]+.07,z1),V(JW[1]+.1,JW[3]+.07,z1));trav(V(PX-PL-.1,2.12,z1),V(PX+PL+.1,2.12,z1));
  for(const[a,b]of[[-x1,-1.55],[-1.55,.1],[.1,1.6],[1.6,x1]])trav(V(a,1.22,-z1),V(b,1.22,-z1));for(const[a,b]of[[-z1,-1.02],[.02,1.3],[1.3,z1]])trav(V(-x1,1.22,a),V(-x1,1.22,b));trav(V(-x1,.98,-1.02),V(-x1,.98,.02));trav(V(-x1,1.72,-1.02),V(-x1,1.72,.02));
  const mao_=(a,b)=>pau(L.madF,a,b,.13,.16,r_(.7,.95));mao_(V(-2.93,1.45,z1+.01),V(-2.3,2.4,z1+.01));mao_(V(2.93,1.35,z1+.01),V(1.98,2.4,z1+.01));mao_(V(-2.93,1.3,-z1-.01),V(-1.65,2.4,-z1-.01));mao_(V(2.93,1.3,-z1-.01),V(1.7,2.4,-z1-.01));mao_(V(-x1-.01,1.3,2.4),V(-x1-.01,2.4,1.4));mao_(V(x1+.01,1.1,2.4),V(x1+.01,2.4,.75));mao_(V(x1+.01,1.1,-2.4),V(x1+.01,2.4,-1.25));
  /* panos de cal entre as peças */
  const pF=(a,b,y0,y1)=>reboco(V(a,0,z1),V(b,0,z1),y0,y1,F),pT=(a,b,y0,y1)=>reboco(V(a,0,-z1),V(b,0,-z1),y0,y1,T_);
  pF(-x1,PX-PL,.05,H);pF(PX-PL,PX+PL,2.12,H);pF(PX+PL,JW[0],.05,H);pF(JW[0],JW[1],.05,JW[2]);pF(JW[0],JW[1],JW[3],H);pF(JW[1],x1,.05,H);pT(-x1,x1,.05,H);
  reboco(V(-x1,0,-z1),V(-x1,0,-1.02),.05,H,E_);reboco(V(-x1,0,-1.02),V(-x1,0,.02),.05,.98,E_);reboco(V(-x1,0,-1.02),V(-x1,0,.02),1.72,H,E_);reboco(V(-x1,0,.02),V(-x1,0,z1),.05,H,E_);reboco(V(x1,0,-z1),V(x1,0,z1),.05,H,Di);
  /* empenas de tábua em pé, cortadas no caimento */
  const teto=z=>CUM-Math.abs(z)*(CUM-H)/z1;
  for(const x of[-x1,x1])for(let z=-z1+.02,i=0;z<z1-.04;i++){const w=r_(.21,.30),z2=Math.min(z1-.02,z+w),m=(z+z2)/2,y=teto(m)-.10;if(y>H+.16)pau(L.madF,V(x+(i%2?.02:-.01)*Math.sign(x),H+.12,m),V(x+(i%2?.02:-.01)*Math.sign(x),y+.06,m),z2-z+(i%4===1?-.004:.022),.035,r_(.6,.92),{n:2,lado:V(0,0,1)});z=z2;}

  /* ================= TELHADO ================= */
  const inc=Math.atan2(CUM-H,z1),sl=s=>V(0,-Math.sin(inc),s*Math.cos(inc)),comp=hyp(CUM-H,z1)+.80;
  pau(L.madD,V(-x1-.45,CUM-.10,0),V(x1+.45,CUM-.10,0),.15,.18,.7);
  for(const s of[-1,1]){for(let x=-x1-.36;x<=x1+.37;x+=.84){const a=V(x,CUM-.03,s*.03);pau(L.madD,a,a.clone().addScaledVector(sl(s),comp-.10),.10,.13,r_(.55,.8),{lado:V(1,0,0)});}
    for(let k=.35;k<comp-.2;k+=.48){const p=V(0,CUM+.05,0).addScaledVector(sl(s),k);pau(L.madD,V(-x1-.48,p.y,p.z),V(x1+.48,p.y,p.z),.05,.04,r_(.5,.75),{n:3});}}
  for(const x of[-1.35,1.25]){pau(L.madD,V(x,H+.02,-z1),V(x,H+.02,z1),.17,.20,.72);pau(L.madD,V(x,H+.1,0),V(x,CUM-.2,0),.13,.13,.7);for(const s of[-1,1])pau(L.madD,V(x,H+.35,s*.06),V(x,H+1.15,s*1.05),.09,.11,.7);}
  /* palha em fiadas: cada uma cobre a de baixo e termina em franja */
  for(const s of[-1,1]){const n=V(0,Math.cos(inc),s*Math.sin(inc)),d=sl(s),FI=7;for(let f=0;f<FI;f++){const a0=comp*(f/FI)-(f?.16:0),a1=comp*((f+1)/FI)+.10,nx=34,ny=4,P=[],U=[],K=[],I=[],ph=R()*9;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=mix(-x1-.56,x1+.56,i/nx),q=j/ny,ond=V8.noise(x*1.7+ph,f*3+s)*.09+V8.noise(x*6+ph,f)*.03,al=mix(a0,a1+ond*(q>.9?1.4:0),q),e=.10+.10*Math.sin(q*1.9)+(V8.fbm(x*1.2+ph,al*1.4+f,3)-.5)*.13+.02*(FI-f)-ss(.86,1,q)*.07,bo=ss(0,.07,i/nx)*ss(1,.93,i/nx),p=V(x,CUM+.04,0).addScaledVector(d,al).addScaledVector(n,e*mix(.45,1,bo));P.push(p.x,p.y,p.z);U.push(x*.62+f*.37,1-mix(.06,1,q));const m_=(.60+.45*V8.noise(x*.8+ph,al*.9))*(q>.8?1.12:mix(.62,1,ss(0,.35,q)));const mu=ss(.56,.75,V8.fbm(x*.7+4,al*.8+s*3,3))*.5;K.push(m_*(1-mu*.35),m_*(1-mu*.06),m_*(1-mu*.45));}
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const q=j*(nx+1)+i;s>0?I.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2):I.push(q,q+1,q+nx+1,q+1,q+nx+2,q+nx+1);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();L.palF.push([g,new THREE.Matrix4(),1]);}
    /* forro de palha visto de dentro */{const g=new THREE.PlaneGeometry(W+.9,comp-.05,8,4),p=V(0,CUM+.02,0).addScaledVector(d,comp/2),m=new THREE.Matrix4().makeBasis(V(1,0,0).multiplyScalar(-s),d.clone().negate(),n.clone().negate()).setPosition(p);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*4.2,.25+u.getY(i)*.7);L.palD.push([g,m,.62]);}}
  /* cumeeira amarrada */
  {const n=26,P=[],U=[],K=[],I=[];for(let i=0;i<=n;i++){const x=mix(-x1-.60,x1+.60,i/n);for(let j=0;j<=8;j++){const a=mix(-1.25,1.25,j/8),r=.34+(V8.noise(x*2.1,j*.6)-.5)*.07;P.push(x,CUM-.10+Math.cos(a)*r*1.15,Math.sin(a)*r*1.35);U.push(x*.62,.10+.85*Math.abs(j-4)/4);const k=.62+.4*V8.noise(x*1.1,j*.3);K.push(k,k,k);}}for(let i=0;i<n;i++)for(let j=0;j<8;j++){const q=i*9+j;I.push(q,q+1,q+9,q+1,q+10,q+9);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();L.palF.push([g,new THREE.Matrix4(),1]);
   for(let x=-x1-.2;x<=x1+.3;x+=.8)for(const s of[-1,1])pau(L.madF,V(x-.12,CUM+.34,s*-.10),V(x+.12,CUM-.04,s*.50),.035,.035,.8,{n:1});}

  /* ================= LAREIRA E CHAMINÉ ================= */
  const LX=x1-.42,LZ=-.25;
  for(const s of[-1,1])for(let j=0;j<4;j++)pedra(L.pedD,LX-.02,.14+j*.26,LZ+s*.62,.72,.27,.28,.75);
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)pedra(L.pedD,x1-.13,.14+j*.26,LZ-.36+i*.36+(j%2)*.08,.14,.27,.38,.42);
  for(let i=0;i<4;i++)pedra(L.pedD,LX-.18,.035,LZ-.58+i*.385,1.10,.09,.39,.62);
  pau(L.madD,V(LX-.30,1.17,LZ-.82),V(LX-.30,1.17,LZ+.82),.17,.22,.55);
  /* coifa de cal, afunilando até a cumeeira */
  {const niv=[[1.28,.80,.78],[1.9,.60,.62],[2.6,.42,.46],[3.4,.36,.40],[4.4,.34,.36]],P=[],U=[],K=[],I=[],n=20;niv.forEach(([y,rx,rz],j)=>{for(let i=0;i<=n;i++){const a=mix(0,Math.PI,i/n),c=Math.cos(a),s=Math.sin(a),q=.5,k=Math.pow(Math.abs(c),q)*Math.sign(c),l=Math.pow(Math.abs(s),q),b=(V8.noise(i*.7,y*2)-.5)*.04;P.push(x1-.06-l*(rx+b),y,LZ-k*(rz+b));U.push(i/n*1.2,y*.55);const f=(.85+V8.noise(i*.4,y*3)*.3)*(1-ss(2.1,1.28,y)*.55);K.push(f,f*.96,f*.9);}});for(let j=0;j<niv.length-1;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i;I.push(q,q+1,q+n+1,q+1,q+n+2,q+n+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();const m=calD;L.calD.push([g,new THREE.Matrix4(),1]);}
  for(let j=0;j<7;j++)for(const[a,b,w,d]of[[-.20,-.20,.42,.36],[.20,-.20,.36,.42],[-.20,.20,.40,.38],[.20,.20,.38,.40]])pedra(L.pedF,x1-.42+a*.9,3.75+j*.27,LZ+b*.9,w,.28,d,.7);
  for(const[a,b]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])pedra(L.pedF,x1-.42+a*1.1,5.66,LZ+b*1.1,.46,.12,.46,.9);

  /* ================= MÓVEIS DA CASA ================= */
  /* mesa dela: três tábuas, pé torneado a facão */
  const MX=-.45,MZ=-1.55;for(let i=0;i<3;i++)L.madD.push([peca(1.34,.235,.045,{n:3,e:.006}),eixo(V(MX-.67,.755,MZ-.245+i*.245),V(MX+.67,.755,MZ-.245+i*.245),V(0,0,1)),r_(.95,1.2)]);
  for(const a of[-1,1]){for(const b of[-1,1])pau(L.madD,V(MX+a*.54,0,MZ+b*.27),V(MX+a*.50,.74,MZ+b*.24),.07,.07,.85,{fim:1.15,n:2});pau(L.madD,V(MX+a*.50,.69,MZ-.30),V(MX+a*.50,.69,MZ+.30),.06,.07,.8,{n:1});pau(L.madD,V(MX+a*.525,.20,MZ-.25),V(MX+a*.525,.20,MZ+.25),.05,.05,.8,{n:1});}pau(L.madD,V(MX-.52,.22,MZ),V(MX+.52,.22,MZ),.05,.05,.8,{n:1});
  /* prateleira do fundo, ganchos, símbolo riscado */
  for(const y of[1.50])L.madD.push([peca(1.5,.24,.035,{n:3}),eixo(V(-.95,y,-z1+.21),V(.55,y,-z1+.21),V(0,0,1)),.95]);for(const x of[-.75,.35])pau(L.madD,V(x,1.28,-z1+.10),V(x,1.48,-z1+.27),.04,.05,.8,{n:1});
  L.madD.push([peca(.95,.09,.03,{n:2}),eixo(V(-x1+.10,1.66,.42),V(-x1+.10,1.66,1.3),V(0,1,0)),.8]);for(const z of[.55,.86,1.17])pau(L.madD,V(-x1+.10,1.66,z),V(-x1+.22,1.70,z),.022,.022,1,{n:1});
  /* cobertor, colchão de palha, travesseiro */
  const CAx=-2.36,CAz=-1.26;
  function manta(nx,nz,f,t_,cor){const g=new THREE.PlaneGeometry(1,1,nx,nz),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),q=f(u,v);p.setXYZ(i,q[0],q[1],q[2]);const k=t_*(.72+.5*V8.noise(u*7+3,v*9));c.push(cor[0]*k,cor[1]*k,cor[2]*k);}const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*3,uv.getY(i)*4);g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;}
  const I4=new THREE.Matrix4(),almof=(x,y,z,a,b,c,ry,cor)=>{const g=new THREE.SphereGeometry(1,18,12),p=g.attributes.position,k=[];for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),s=v=>Math.sign(v)*Math.pow(Math.abs(v),.55),n=(V8.noise(X*3+5,Z*3+Y)-.5)*.14;p.setXYZ(i,s(X)*a*(1+n),Y*b*(1+n*1.5),s(Z)*c*(1+n));const q=.8+n;k.push(cor[0]*q,cor[1]*q,cor[2]*q);}g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));g.computeVertexNormals();L.panD.push([g,M4(x,y,z,0,ry,0),1]);};
  almof(CAx,.46,CAz,.40,.11,.93,0,[.50,.44,.32]);almof(CAx,.60,CAz-.72,.30,.085,.17,.06,[.66,.62,.54]);
  L.panD.push([manta(16,18,(u,v)=>{const x=u*1.12,z=v*1.35,d=Math.max(0,Math.abs(x)-.41),y=.585-Math.min(d,.02)-Math.max(0,d-.02)*1.0*3.2*(1+.12*Math.sin(z*9+u*4))+(V8.fbm(x*3.1+2,z*2.7+6,3)-.5)*.07;return[CAx+Math.sign(x)*Math.min(Math.abs(x),.445+.02*Math.sin(z*11)),y,CAz+.30-z+.015*Math.sin(x*14)];},1,[.34,.13,.11]),I4,1]);
  /* cama de casal, de tábua e cavilha: um lado só afundou */
  for(const a of[-1,1]){for(const b of[-1,1])pau(L.madD,V(CAx+a*.47,0,CAz+b*.99),V(CAx+a*.47,b<0?1.02:.62,CAz+b*.99),.085,.085,.9,{n:2});pau(L.madD,V(CAx+a*.47,.33,CAz-.97),V(CAx+a*.47,.33,CAz+.97),.05,.17,.9,{n:3,lado:V(0,1,0)});}
  for(const[b,y0,n]of[[-1,.42,3],[1,.30,1]])for(let i=0;i<n;i++)L.madD.push([peca(.90,.19,.034,{n:2}),eixo(V(CAx-.45,y0+i*.20,CAz+b*.99),V(CAx+.45,y0+i*.20,CAz+b*.99),V(0,1,0)),r_(.8,1.1)]);
  {const g=new THREE.PlaneGeometry(W-.15,D-.15);L.palD.push([g,M4(0,-.075,0,-Math.PI/2),.02]);}
  /* o casaco dele, no gancho de sempre */
  L.panD.push([manta(12,14,(u,v)=>{const q=.5-v,w=mix(.13,.27,ss(0,.35,q)),z=.86+u*2*w,f=Math.sin(u*17+q*2)*.022*ss(.05,.6,q);return[-x1+.20+f+.035*Math.cos(u*3.1),1.68-q*1.0,z];},1,[.20,.21,.18]),I4,1]);
  for(const s of[-1,1])L.panD.push([manta(5,8,(u,v)=>{const q=.5-v,a=u*6.28;return[-x1+.21+Math.cos(a)*.045,1.60-q*.62,.86+s*(.17+q*.07)+Math.sin(a)*.05];},1,[.18,.19,.16]),I4,1]);
  /* tapete gasto diante do fogo */
  L.panD.push([manta(14,10,(u,v)=>[1.35+u*.95,.012+(V8.noise(u*8,v*8)-.4)*.012,LZ+v*1.5+Math.sin(u*9)*.01],1,[.30,.20,.13]),I4,1]);
  /* ervas na viga */
  const erva=[];for(let k=0;k<6;k++){const x=-1.35+(k%2?.10:-.10),z=-1.5+k*.55,y=H-.10;for(let i=0;i<22;i++){const a=R()*6.28,l=r_(.16,.32),t_=r_(.04,.24);erva.push([new THREE.ConeGeometry(.0055,l,4),eixo(V(x+Math.cos(a)*t_*l,y-l,z+Math.sin(a)*t_*l),V(x,y,z),V(1,0,0)),r_(.5,1)]);}}
  const ervaM=abriga(new THREE.MeshStandardMaterial({color:0x5c5a36,roughness:1,vertexColors:true}));
  /* símbolo da porta: círculo e risco, entalhado na verga */
  L.ferF.push([new THREE.TorusGeometry(.10,.010,6,24),M4(PX,2.31,z1+.10),.9],[new THREE.CylinderGeometry(.008,.008,.24,5),M4(PX,2.31,z1+.10,0,0,.2),.9]);
  /* janela: chumbo e vidro turvo */
  const vid=(a,b,y0,y1,n,mat)=>{const g=new THREE.PlaneGeometry(b-a,y1-y0),m=new THREE.Mesh(g,mat);m.userData.keep=true;return m;};
  const vF=new THREE.MeshBasicMaterial({color:0x1a1610}),vD=new THREE.MeshBasicMaterial({color:0x8a94a0});
  for(const[cx,cz,ry,w,y0,y1]of[[(JW[0]+JW[1])/2,z1,0,JW[1]-JW[0],JW[2],JW[3]],[-x1,-.5,-Math.PI/2,1.04,.98,1.72]]){const dx=Math.cos(ry),dz=-Math.sin(ry),nx=Math.sin(ry),nz=Math.cos(ry);for(const f of[1,-1]){const m=vid(0,w,y0,y1,0,f>0?vF:vD);m.position.set(cx+nx*.012*f,(y0+y1)/2,cz+nz*.012*f);m.rotation.y=ry+(f<0?Math.PI:0);raiz.add(m);}
    for(let i=1;i<4;i++)L.ferF.push([new THREE.CylinderGeometry(.008,.008,y1-y0,5),M4(cx+dx*(i/4-.5)*w,(y0+y1)/2,cz+dz*(i/4-.5)*w),.5]);for(let i=1;i<4;i++)L.ferF.push([new THREE.CylinderGeometry(.007,.007,w,5),M4(cx,mix(y0,y1,i/4),cz,0,ry,Math.PI/2),.5]);
    /* postigo aberto */for(const s of[-1,1])for(let k=0;k<2;k++){const a=s*(w/2+.10+k*.20+.1),px=cx+dx*a+nx*.12,pz=cz+dz*a+nz*.12;L.madF.push([peca(y1-y0+.04,.19,.028,{n:2}),eixo(V(px,y0-.02,pz),V(px,y1+.02,pz),V(dx,0,dz)),r_(.8,1.1)]);}}
  /* lenha encostada na parede, do lado da chaminé */
  for(let j=0;j<4;j++)for(let i=0;i<6-j;i++){const z=1.05+i*.21+j*.1,x=x1+.42,y=chaoL(x,z)+.10+j*.18;L.madF.push([peca(.62+R()*.12,.17,.16,{n:1,ch:.34,e:.03}),eixo(V(x-.32,y,z),V(x+.32,y,z),V(0,1,0)),r_(.55,.9)]);}

  /* ================= MONTAGEM ================= */
  const poe=(Lx,m,s=true)=>{if(!Lx.length)return null;const o=V8.junta(Lx,m,'casa',s);scene.remove(o);raiz.add(o);return o;};
  const fora=[poe(L.madF,madF),poe(L.calF,calF),poe(L.pedF,pedF),poe(L.palF,palF),poe(L.ferF,ferF)],dentro=new THREE.Group();raiz.add(dentro);
  for(const[a,b]of[[L.madD,madD],[L.calD,calD],[L.pedD,pedD],[L.palD,palD],[L.panD,panD],[erva,ervaM]]){const o=poe(a,b,b!==palD);dentro.add(o);}

  /* ---- porta ---- */
  const porta=new THREE.Group();porta.position.set(PX-PL+.02,0,z1-.02);raiz.add(porta);{const A=[],B=[];let x=.01;for(let i=0;i<5;i++){const w=(2*PL-.06)/5;A.push([peca(2.03,w-.006,.045,{n:3,e:.005}),eixo(V(x+w/2,.03,0),V(x+w/2,2.06,0),V(1,0,0)),r_(.8,1.12)]);x+=w;}
    for(const y of[.35,1.70])A.push([peca(2*PL-.12,.14,.035,{n:2}),eixo(V(.05,y,-.045),V(2*PL-.10,y,-.045),V(0,1,0)),.8]);A.push([peca(1.65,.12,.032,{n:2}),eixo(V(.10,.42,-.045),V(2*PL-.16,1.62,-.045),V(1,0,0)),.8]);
    for(const y of[.35,1.70]){B.push([new THREE.BoxGeometry(.80,.055,.012,6,1,1),M4(.42,y,.032),.7]);for(let i=0;i<4;i++)B.push([new THREE.SphereGeometry(.016,7,5),M4(.12+i*.21,y,.040),1]);B.push([new THREE.CylinderGeometry(.020,.020,.12,8),M4(0,y,.02),.8]);}
    for(const f of[1,-1])B.push([new THREE.TorusGeometry(.062,.010,6,18),M4(2*PL-.20,1.02,.046*f,.18*f),.9],[new THREE.SphereGeometry(.020,8,6),M4(2*PL-.20,1.085,.036*f),.9]);B.push([new THREE.BoxGeometry(.34,.05,.03),M4(2*PL-.22,1.28,-.05),.6]);
    for(const[a,m]of[[A,madF],[B,ferF]]){const o=V8.junta(a,m,'casa');scene.remove(o);porta.add(o);}}

  /* ---- objetos feitos por gente, do acervo CC0 ---- */
  const BARRO={pote:0x7a4a32,jarra:0x9a7652},OB=(()=>{const s=atob(V8_OBJETOS),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);const n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n,tx=r=>{if(!r)return null;const t=TL.load(URL.createObjectURL(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])],{type:'image/jpeg'})));t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;},O={};
    for(const q of h)O[q.id]=()=>q.ms||(q.ms=q.pt.map(p=>{const C=(T_,r)=>new T_(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),P=C(Uint16Array,p.p),f=new Float32Array(P.length);for(let i=0;i<P.length;i++)f[i]=p.mi[i%3]+P[i]/65535*(p.ma[i%3]-p.mi[i%3]);const N=C(Int8Array,p.n),nf=new Float32Array(N.length);for(let i=0;i<N.length;i++)nf[i]=N[i]/127;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(C(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(C(Uint16Array,p.i),1));
      const c=tx(p.c);if(c)c.colorSpace=THREE.SRGBColorSpace;const metal=/brass|bronze/.test(p.m),mk=()=>{const m=new THREE.MeshStandardMaterial({map:c,normalMap:tx(p.r),roughness:metal?.42:.84,metalness:metal?.8:0});if(BARRO[q.id])m.color.setHex(BARRO[q.id]);if(/glass/.test(p.m)){m.transparent=true;m.opacity=.35;m.map=null;m.color.setHex(0x9a8f70);}m.userData.v8a=true;return m;};const mf=mk();return{g,mf,md:abriga(mf.clone())};}));return O;})();
  V8.objeto=(id,dentro_=false)=>{const g=new THREE.Group();for(const p of OB[id]()){const m=new THREE.Mesh(p.g,dentro_?p.md:p.mf);m.castShadow=m.receiveShadow=true;m.userData.keep=true;g.add(m);}g.userData.keep=true;return g;};
  const obj=(id,x,y,z,ry=0,s=1,o={})=>{const g=V8.objeto(id,!o.fora);g.position.set(x,y,z);g.rotation.set(o.rx||0,ry,o.rz||0);g.scale.setScalar(s);(o.fora?raiz:dentro).add(g);return g;};
  obj('roca',1.36,0,1.45,-2.2);obj('banco',.72,0,1.12,.4);obj('banco',MX-.30,0,MZ+.66,1.1);obj('banco',MX+.42,0,MZ+.62,2.3);
  /* dois lugares: o dele posto e cheio de poeira; o dela, virado para baixo */
  obj('tigela',MX+.36,.778,MZ+.10,.3,1.25);obj('colher',MX+.56,.785,MZ+.14,2.9,.8);const vir=obj('tigela',MX-.34,.872,MZ+.12,.3,1.25);vir.rotation.x=Math.PI;
  obj('jarra',MX+.02,.778,MZ-.18,.9);const cas=obj('castical',MX-.02,.778,MZ+.12,0,.85);
  obj('pote',-.72,1.52,-z1+.21,0,.80);obj('pote',-.44,1.52,-z1+.21,2,.62);obj('tigela',-.10,1.52,-z1+.21,0,1.2);obj('tigela',-.10,1.555,-z1+.21,1,1.15);obj('panela',.28,1.52,-z1+.22,0,.7);
  obj('cesto',.98,0,2.05,.3,1.05);obj('vassoura',-.52,.12,z1-.22,.1,1,{rx:-.13});obj('balde',-2.6,0,1.95,.5);obj('caixote',1.55,.02,-2.02,Math.PI/2,.95);const lam=obj('lampiao',1.25,1.93,.35,.4,.9);
  const pen=obj('panela',LX-.12,.56,LZ,0,1.15);{const A=[];A.push([new THREE.CylinderGeometry(.006,.006,.62,5),M4(LX-.12,1.14,LZ),.5]);const a=V8.junta(A,ferF,'casa');scene.remove(a);dentro.add(a);}
  obj('barril',-x1-.15,chaoL(-3.15,2.95),2.98,.4,.95,{fora:1});obj('balde',PX+1.10,chaoL(-.4,2.98),2.98,1.2,1,{fora:1});

  /* ================= FOGO E LUZ DA CASA ================= */
  const g3=(x,y,z)=>raiz.localToWorld(V(x,y,z)),pL=g3(LX-.10,.10,LZ),pV=g3(MX-.02,.975,MZ+.12),pC=g3(x1-.42,5.75,LZ),pLa=g3(1.25,1.98,.35);
  const fogo={id:'viuva',x:pL.x,z:pL.z,h:.5,piso:.16,max:8,u:5,k:.8,vivo:true};let aceso=1;
  V8.chama({x:pL.x,y:pL.y+.02,z:pL.z,h:.56,tipo:2,exp:0,fumo:0,brasa:true,forca:()=>fogo.k,corpo:3});V8.chama({x:pV.x,y:pV.y,z:pV.z,h:.085,tipo:0,exp:.1,forca:()=>vela?1:0});
  V8.chama({x:pC.x,y:pC.y-.4,z:pC.z,h:.55,tipo:2,exp:1,fumo:1.1,brasa:false,so:true,forca:()=>.04});
  const luz=(p,c,i,d)=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.copy(p);scene.add(l);return l;};
  const lF=luz(g3(LX-.42,.62,LZ),0xff7c30,.02,7.5),lV=luz(g3(MX,1.25,MZ+.15),0xffb060,.02,3.4),lJ=luz(g3(1.4,1.5,1.75),0xb9c8dc,.02,6.5);lF.userData.sombra=true;let vela=false;

  /* ================= PAREDE QUE PARA GENTE, BICHO E CÂMERA ================= */
  const PAR=[[-x1,-z1,x1,-z1],[-x1,-z1,-x1,z1],[x1,-z1,x1,z1],[-x1,z1,PX-PL,z1],[PX+PL,z1,x1,z1]].map(([a,b,c,d])=>({a:Math.min(a,c)-.10,b:Math.max(a,c)+.10,c:Math.min(b,d)-.10,d:Math.max(b,d)+.10}));
  const MOV=[[MX,MZ,.72,.42],[CAx,CAz,.48,1.0],[LX,LZ,.42,.72],[1.45,1.50,.36,.40],[1.55,-2.05,.58,.28]].map(([x,z,w,d])=>({a:x-w,b:x+w,c:z-d,d:z+d})),FO_={a:PX-PL,b:PX+PL,c:z1-.09,d:z1+.09};
  let ang=0,alvo=0,saiu=false;/* V8.casa.sai(): esta casa não tem lugar na Aldermere do rio */const aberta=()=>ang>.9;
  const _col=collide;collide=function(pos,r,zone='vila'){_col(pos,r,zone);if(zone!=='vila'||saiu)return;let[x,z]=local(pos.x,pos.z);if(Math.abs(x)>x1+1.6||Math.abs(z)>z1+1.6)return;const q=Math.min(r,.30);let mex=false;const bate=w=>{const cx=clamp(x,w.a,w.b),cz=clamp(z,w.c,w.d),dx=x-cx,dz=z-cz,d=hyp(dx,dz);if(d>=q)return;mex=true;if(d>.0005){x=cx+dx/d*q;z=cz+dz/d*q;}else{const e=[x-w.a,w.b-x,z-w.c,w.d-z],m=Math.min(...e);if(m===e[0])x=w.a-q;else if(m===e[1])x=w.b+q;else if(m===e[2])z=w.c-q;else z=w.d+q;}};
    for(let k=0;k<2;k++){for(const w of PAR)bate(w);if(!aberta())bate(FO_);for(const w of MOV)bate(w);}if(mex){[pos.x,pos.z]=mundo(x,z);}};
  const noPiso=(x,z)=>Math.abs(x)<x1+.05&&Math.abs(z)<z1+.12;
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);if(saiu||Math.abs(x-CX)>4.6||Math.abs(z-CZ)>4.6)return h;const[a,b]=local(x,z);if(noPiso(a,b))return Math.max(h,FL);if(Math.abs(a-PX)<.75&&b<z1+1.15&&b>0)return Math.max(h,mix(FL-.02,h,ss(z1+.12,z1+1.15,b)));return h;};
  const _ta=terrainAt;terrainAt=function(zone,x,z){if(!saiu&&zone==='vila'&&Math.abs(x-CX)<4.6&&Math.abs(z-CZ)<4.6){const[a,b]=local(x,z);if(noPiso(a,b))return{name:'assoalho',speed:.94,stam:1,noise:1.25,wood:true,shelter:true,casa:true};}return _ta(zone,x,z);};
  V8.casaBate=(x,y,z)=>{if(saiu||Math.abs(x-CX)>5||Math.abs(z-CZ)>5||y>FL+CUM+.4)return false;const[a,b]=local(x,z),h=y-FL;if(V8.dentro)return Math.abs(a)>x1-.24||Math.abs(b)>z1-.24&&!(aberta()&&Math.abs(a-PX)<PL-.1&&h<1.95)||h>teto(b)-.35||a>x1-1.0&&Math.abs(b-LZ)<.85||h>H-.28&&h<H+.22&&Math.abs(Math.abs(a+.05)-1.3)<.18;return Math.abs(a)<x1+.25&&Math.abs(b)<z1+.25&&h<teto(b)+.2;};

  /* ================= PORTA: ABRIR, TRANCAR, BATER ================= */
  const pd=mundo(PX,z1),som=(n,v,r,l)=>V8.som(n,pd[0],pd[1],{v,rate:r,ref:4,legenda:l});let bateu=0,espera=0,tr=false;
  const E=residents.find(v=>v.name==='A Viúva');
  const noite=()=>dayCycle.hour>=21||dayCycle.hour<5.5,frio=()=>player.cold>55||weather.cur.storm>.4||weather.cur.rainAmt>.5||player.hp<player.maxHp*.35;
  function abre(q){alvo=q?1.78:0;if(q)som('tabua',.55,.52,'a porta range');else som('tabua',.6,.8,'a porta encosta');}
  const usaPorta=()=>{if(alvo>0)return abre(false);if(V8.dentro){abre(true);return;}if(!noite()){abre(true);return;}if(espera>0)return;som('impact',.35,.75,'três batidas na madeira');bateu++;espera=1.8;};
  const it0=interactables.filter(i=>i.zone==='casa0'),ent=interactables.find(i=>i.zone==='vila'&&/^Entrar — Casa da Viúva/.test(i.label));
  const leva=(re,x,z,r,label,fn)=>{const i=it0.find(i=>re.test(i.label));if(!i)return null;const[a,b]=mundo(x,z);i.zone='vila';i.x=a;i.z=b;i.r=r;if(label)i.label=label;if(fn)i.fn=fn;const c=i.cond;i.cond=()=>!!V8.dentro&&(!c||c());return i;};
  if(ent){ent.x=pd[0];ent.z=pd[1];ent.r=1.75;ent.fn=usaPorta;}
  leva(/baú/,1.55,-2.02,1.35,'Abrir a arca da viúva');
  leva(/mesa posta/,MX,MZ,1.35,'Olhar a mesa posta',()=>{showDialogue('A mesa','O prato dele está posto, com uma colher limpa ao lado. O dela está virado para baixo.');grantLore('vela');});
  leva(/fogão/,LX,LZ,1.45,'Aquecer-se na lareira',()=>{player.cold=Math.max(0,player.cold-45);player.wet=0;if(fogo.u<1.5&&(player.goods.lenha||0)>0){player.goods.lenha--;fogo.u+=3.5;flashPrompt('Uma acha sua no fogo dela. Ela viu.');}else flashPrompt('O fogo estala. O frio recua.');grantLore('vela');});
  leva(/símbolo/,-x1+.3,.86,1.2,'Olhar o casaco no gancho',()=>{showDialogue('O casaco','Grande demais para ela. Alguém tira o pó dele toda semana.');grantLore('sinos');});
  const fala=leva(/^Falar com|^Ouvir/,0,0,1.7,null,()=>{V8.falaCom&&E&&E.p?V8.falaCom(E.p):0;});const sai=it0.find(i=>/^Sair/.test(i.label));if(sai)sai.cond=()=>false;
  /* arrombar agora abre esta porta, e o resto é com quem entrou */
  const arr=interactables.find(i=>/^Arrombar/.test(i.label)&&hyp(i.x-pd[0],i.z-pd[1])<1.2);if(arr){arr.x=pd[0];arr.z=pd[1];arr.r=1.6;arr.cond=()=>noite()&&alvo===0&&!V8.dentro&&!!V8.agachado;arr.fn=()=>{const q=stealthRoll();if(q.ok){addKarma(-4);alvo=1.78;som('tabua',.16,.45,null);flashPrompt('A tranca cede. A casa respira, e dorme.');}else{som('impact',.7,.8,'a tranca estala');player.trust=Math.max(-10,player.trust-3);addKarma(-10,'Barulho. Ela acordou.');militiaHeat=Math.min(100,militiaHeat+45);showDialogue('Uma voz atrás da porta','Eu conheço o peso desse passo. E amanhã a vila também.');}};}
  /* de frente para a porta, a porta responde: quem passa atrás espera */
  const _ni=nearestInteract;nearestInteract=function(){const b=_ni();if(!ent||saiu||player.zone!=='vila')return b;const dx=pd[0]-player.pos.x,dz=pd[1]-player.pos.z,d=hyp(dx,dz);if(d>1.75||d>.5&&(Math.sin(player.yaw)*dx+Math.cos(player.yaw)*dz)/d<.55)return b;return arr&&arr.cond()?arr:ent;};
  /* ela tem hora para cada canto da casa */
  const CAN=[[5.5,.72,1.05,.9],[11.5,1.35,.55,1.6],[13,.72,1.05,.9],[18,MX-.3,MZ+.75,Math.PI],[19.5,1.45,-.35,1.57],[22,-1.55,-1.0,-1.57]];let eu=null;
  if(E){E.zone='vila';E.semPasso=true;eu={x:1.2,z:.6};const[a,b]=mundo(eu.x,eu.z);E.pos.set(a,0,b);E.home.copy(E.pos);}
  const _ur=updateResidents;updateResidents=function(dt){_ur(dt);if(!E||E.dead)return;const h=dayCycle.hour;let c=CAN[CAN.length-1];for(const q of CAN)if(h>=q[0])c=q;let tx=c[1],tz=c[2];if(espera>0&&frio()){tx=PX+.2;tz=1.5;}const dx=tx-eu.x,dz=tz-eu.z,d=hyp(dx,dz);if(d>.05){const v=Math.min(d,dt*.7);/* contorna a mesa pelo meio da sala */const mz=Math.abs(dz)>1.2&&Math.abs(eu.x-tx)>.5?.25:0;eu.x+=dx/d*v;eu.z+=dz/d*v+mz*dt;}
    if(MOV[0].a-.25<eu.x&&eu.x<MOV[0].b+.25&&eu.z<MOV[0].d+.22&&eu.z>MOV[0].c)eu.z=MOV[0].d+.22;[E.pos.x,E.pos.z]=mundo(eu.x,eu.z);E.home.copy(E.pos);E.g.position.x=E.pos.x;E.g.position.z=E.pos.z;E.g.position.y=FL;const perto=V8.dentro&&hyp(player.pos.x-E.pos.x,player.pos.z-E.pos.z)<2.4;E.yaw=E.yaw+Math.atan2(Math.sin((perto?Math.atan2(player.pos.x-E.pos.x,player.pos.z-E.pos.z):d>.05?Math.atan2(dx,dz)+RY:c[3]+RY)-E.yaw),Math.cos((perto?Math.atan2(player.pos.x-E.pos.x,player.pos.z-E.pos.z):d>.05?Math.atan2(dx,dz)+RY:c[3]+RY)-E.yaw))*Math.min(1,dt*4);E.g.rotation.y=E.yaw;if(fala){fala.x=E.pos.x;fala.z=E.pos.z;}};

  /* ================= QUADRO ================= */
  /* o miolo da casa sobe para a placa de vídeo aos poucos, antes de a porta abrir */
  let pre=null;const prepara=(d,vila)=>{if(saiu||!vila||d>70)return;if(!pre){pre=[];const v=new Set();dentro.traverse(o=>{if(o.isMesh)for(const k of['map','normalMap','bumpMap']){const x=o.material[k];if(x&&!v.has(x)){v.add(x);pre.push(x);}}});pre.unshift(0,1);}
    if(!pre.length)return;const x=pre[pre.length-1];if(x===1||x===0){pre.pop();const c=dentro.visible;dentro.visible=true;if(x===1)renderer.compile(raiz,camera,scene);else{const f=[];dentro.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;f.push(o);}});requestAnimationFrame(()=>{for(const o of f)o.frustumCulled=true;});}return;}
    if(x.image&&(x.image.complete===undefined||x.image.complete&&x.image.width)){pre.pop();renderer.initTexture(x);}else pre.unshift(pre.pop());};
  V8.dentro=null;let hora=null,adT=0;const cN=new THREE.Color(0x0b0d12),cQ=new THREE.Color(0xffa24a),cv=new THREE.Color();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const vila=player.zone==='vila',d=hyp(player.pos.x-CX,player.pos.z-CZ);raiz.visible=vila&&d<170;
    let din=null;if(!saiu&&vila&&d<5){const[a,b]=local(player.pos.x,player.pos.z);if(Math.abs(a)<x1&&b>-z1&&b<z1-.02)din='viuva';}
    if(din!==V8.dentro){V8.dentro=din;if(din&&showLocation)try{V8.chegou&&V8.chegou();}catch(e){}if(din&&noite())tr=true;}
    if(espera>0&&(espera-=dt)<=0&&alvo===0&&!V8.dentro){if(frio()){abre(true);showDialogue('A Viúva','Entra, entra. Morto de frio na minha porta é trabalho dobrado.');}else if((player.trust||0)>=3){abre(true);showDialogue('A Viúva','É você. Limpa o pé.');}else{showDialogue('Uma voz atrás da porta',bateu>2?'Eu ouvi da primeira vez. Volta com sol.':'Quem bate a essa hora não é gente. Volta com sol.');som('tabua',.35,1.2,'a tranca corre');}}
    const p0=ang;ang+=clamp(alvo-ang,-dt*2.3,dt*1.9)*(.35+.65*Math.min(1,Math.abs(alvo-ang)*2));if(p0>.04&&ang<=.04&&alvo===0){ang=0;som('impact',.22,.6,null);}porta.rotation.y=ang;
    /* fora de casa, à noite, ela mesma fecha */if(alvo>0&&!V8.dentro&&d>(noite()?4.6:8))abre(false);
    if(ent)ent.label=alvo>0?'Fechar a porta':V8.dentro?'Abrir a porta':noite()?'Bater na porta da viúva':'Abrir a porta da viúva';
    const h=dayCycle.hour;if(hora===null)hora=h;let dh=h-hora;if(dh<-12)dh+=24;if(dh<0||dh>12)dh=0;hora=h;fogo.u=Math.max(0,fogo.u-dh);/* ela alimenta de manhã, ao anoitecer e antes de deitar */if(dh>0&&[5.7,12,17.8,21.8].some(q=>h-dh<q&&h>=q))fogo.u=Math.max(fogo.u,4);const al=fogo.u>0?.22+.78*ss(0,2,fogo.u):.18;fogo.k+=(al-fogo.k)*Math.min(1,dt*.7);vela=h>17.3||h<6.5&&h>4.8||h<.5;
    const ve=din||d<14&&(ang>.05);dentro.visible=din||ang>.02||d<1;prepara(d,vila);E&&(E.g.visible=raiz.visible&&dentro.visible);
    const dia=1-dayCycle.darkness,meu=V8.luzSombra.src===lF;lF.intensity=ve?(meu?15*fogo.k*V8.treme(8.1,.24):2.2*fogo.k):.02;lV.intensity=vela&&ve?3.2*V8.treme(2.7,.10):.02;lJ.intensity=ve&&dia>.1?13*dia:.02;DE.value=.26+.30*dia+(ang>.3?.12*dia:0);
    cv.copy(cQ).multiplyScalar((.10+.75*fogo.k+(vela?.35:0))*ss(.25,.8,dayCycle.darkness)*.62*V8.treme(8.1,.10));vF.color.copy(cN).multiplyScalar(.6+dia*2.4).add(cv);vD.color.copy(scene.fog.color).multiplyScalar(.35+dia*1.3);
    /* o olho se acostuma ao escuro da casa */adT+=((din?1:0)-adT)*Math.min(1,dt*1.3);V8.casaOlho=adT;};
  const _us=updateSky;updateSky=function(dt){_us(dt);if(adT>.003&&player.zone==='vila'){renderer.toneMappingExposure*=1+adT*.38;scene.fog.density*=1-adT*.5;}};
  {const pf=V8.pertoFogo;V8.pertoFogo=()=>pf()||!!V8.dentro&&fogo.k>.15&&hyp(player.pos.x-pL.x,player.pos.z-pL.z)<2.6;const ua=updateAmbient;updateAmbient=function(dt){ua(dt);const Lq=realAudio.loops;if(!Lq||!V8.dentro||!audioCtx)return;const n=audioCtx.currentTime,a=Lq.fire;if(a)a.g.gain.setTargetAtTime(.34*fogo.k*clamp(1.2-hyp(player.pos.x-pL.x,player.pos.z-pL.z)/6,0,1),n,.3);const ab=ang>.3?.75:.32;for(const k of['wind','rain','crickets','murmur'])if(Lq[k])Lq[k].g.gain.setTargetAtTime(Lq[k].g.gain.value*ab,n,.25);};}
  V8.sombraFogo.extra.push(Object.assign(new THREE.Group(),{zona:'vila'}));{const s=V8.sombraFogo.extra.pop();for(const o of[...dentro.children,porta]){o.zona='vila';V8.sombraFogo.extra.push(o);}for(const o of fora)if(o){o.zona='vila';V8.sombraFogo.extra.push(o);}}
  /* quem salvou dentro da casa antiga acorda à porta */
  const _as=applySave;applySave=function(d){_as(d);hora=null;if(player.zone==='casa0'){player.zone='vila';const[a,b]=mundo(PX,z1+1.6);player.pos.set(a,0,b);player.yaw=camYaw=RY+Math.PI;}};
  V8.casa={abre,raiz,porta,mundo,local,FL,fogo,PX,z1,ang:()=>ang,
    /* tira a casa inteira: corpo, parede, piso, luz, sombra, fogo e pontos de uso (mudos: o save conta os objetos pela ordem) */
    sai(){if(saiu)return;saiu=true;scene.remove(raiz);for(const l of[lF,lV,lJ])scene.remove(l);const X=V8.sombraFogo.extra,F=V8.fontesFogo;for(let i=X.length-1;i>=0;i--)if(X[i]===porta||dentro.children.includes(X[i])||fora.includes(X[i]))X.splice(i,1);
      for(let i=F.length-1;i>=0;i--)if([pL,pV,pC].some(p=>hyp(F[i].x-p.x,F[i].z-p.z)<.02))F.splice(i,1);for(const i of interactables)if(i===ent||i===arr||i.zone==='vila'&&hyp(i.x-CX,i.z-CZ)<4.5&&/viúva|mesa posta|lareira|casaco/i.test(i.label))i.cond=()=>false;}};
  V8.sweep();
}
