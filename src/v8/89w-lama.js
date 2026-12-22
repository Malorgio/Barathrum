/* ---------- V8.89w — LAMA COM CAUSA: RUA E PRAÇA DA VILA ----------
   Fase 5 do kit (docs/KIT-MODULAR.md). O chão já tem barro, pedra e poça no
   shader do terreno, mas a 42 cm por pixel: aqui entra o que só a escala do pé
   mostra, e cada mancha tem causa.
   - Sulco de roda e trilha de boi nas seis ruas de carroça, da feira até o anel.
   - Lama pisada nas bocas da praça, na frente das bancas e nos portões.
   - Linha de goteira sob cada beiral (88b exporta V8.goteiras).
   - Poça com reflexo onde a água para: no sulco, na lama, na goteira.
   - Duas carroças: uma descarregando na feira, outra atolada na rua de Salmoura.
   - Lampião nas bancas do pão e do peixe, aceso do fim da tarde até o dia firmar.
   Tudo fundido: quatro malhas de decalque e uma por material das carroças. */
{
  const {ss,clamp,mix}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(7311),r_=(a,b)=>a+(b-a)*R(),{peca,eixo,M4,madF,tela}=V8.oficina;
  const gh=(x,z)=>groundH(x,z),cobAt=(x,z)=>V8.splatAt?V8.splatAt(x,z)[1]:0;

  /* ================= TEXTURAS, FEITAS AQUI ================= */
  /* lama: quatro manchas num atlas 2x2, com crosta mais clara, pegada e casco afundados */
  const lamaT=tela(512,512,g=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,512,512);
    for(let q=0;q<4;q++){const ox=(q%2)*256,oy=(q>>1)*256;g.save();g.beginPath();g.rect(ox,oy,256,256);g.clip();
      for(let i=0;i<34;i++){const a=R()*6.283,d=Math.sqrt(R())*64,x=ox+128+Math.cos(a)*d,y=oy+128+Math.sin(a)*d*.8,r=r_(30,58),gr=g.createRadialGradient(x,y,r*.35,x,y,r),c=[r_(66,80),r_(50,60),r_(34,42)].map(Math.round).join(',');
        gr.addColorStop(0,`rgba(${c},${r_(.7,.9).toFixed(2)})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
      g.globalCompositeOperation='source-atop';
      for(let i=0;i<260;i++){const x=ox+r_(20,236),y=oy+r_(20,236),r=r_(.8,3.2);g.fillStyle=`rgba(${r_(92,112)|0},${r_(76,90)|0},${r_(56,66)|0},${r_(.25,.6).toFixed(2)})`;g.beginPath();g.arc(x,y,r,0,7);g.fill();}/* crosta seca por cima */
      for(let i=0;i<9;i++){const x=ox+r_(50,206),y=oy+r_(50,206),a=R()*6.283;g.save();g.translate(x,y);g.rotate(a);
        if(R()<.5)for(let k=0;k<3;k++){g.fillStyle='rgba(14,10,7,.55)';g.beginPath();g.ellipse(k*14,(k%2)*9-4,5.5,3.2,0,0,7);g.fill();}/* pé */
        else for(let k=0;k<2;k++){g.strokeStyle='rgba(12,9,6,.6)';g.lineWidth=2.6;g.beginPath();g.arc(k*16,(k%2)*8,5,.4,5.9);g.stroke();}/* casco */
        g.restore();}
      g.globalCompositeOperation='source-over';g.restore();}});
  lamaT.wrapS=lamaT.wrapT=THREE.ClampToEdgeWrapping;
  /* sulco: corte transversal (beira empurrada, fundo molhado) que repete ao longo */
  const anel=(t,f,o)=>V8.noise(Math.cos(t*6.2832)*f+o,Math.sin(t*6.2832)*f+o);
  const sulcoT=tela(64,256,(g,w,h)=>{const im=g.createImageData(w,h),D=im.data;for(let y=0;y<h;y++){const t=y/h,n=anel(t,2,5),m=anel(t,5,9);for(let x=0;x<w;x++){const c=Math.abs((x+.5)/w-.5)*2,lip=Math.exp(-(((c-.70)/.14)**2)),fundo=1-ss(.22,.62,c+(n-.5)*.3),
      v=66+lip*34-fundo*16+(V8.noise(x*.45,y*.45)-.5)*16,a=ss(1,.74,c)*ss(.22,.62,m)*(fundo*.85+lip*.7+.15),k=(y*w+x)*4;D[k]=v*1.22;D[k+1]=v;D[k+2]=v*.74;D[k+3]=clamp(a*255,0,255);}}g.putImageData(im,0,0);});
  sulcoT.wrapS=THREE.ClampToEdgeWrapping;
  /* goteira: valeta rasa e escura, cheia de covinhas onde a gota bate */
  const gotT=tela(64,128,(g,w,h)=>{const im=g.createImageData(w,h),D=im.data;for(let y=0;y<h;y++){const t=y/h,n=anel(t,3,2);for(let x=0;x<w;x++){const c=Math.abs((x+.5)/w-.5)*2,v=30+c*26+(V8.noise(x*.5,y*.5)-.5)*12,a=ss(1,.55,c+(n-.5)*.3)*.92,k=(y*w+x)*4;D[k]=v*1.18;D[k+1]=v;D[k+2]=v*.78;D[k+3]=a*255;}}g.putImageData(im,0,0);
    for(let i=0;i<30;i++){const x=r_(16,48),y=r_(6,h-6),r=r_(1.6,3.4);g.fillStyle='rgba(70,58,44,.55)';g.beginPath();g.arc(x,y,r+1.2,0,7);g.fill();g.fillStyle='rgba(10,8,6,.8)';g.beginPath();g.arc(x,y,r,0,7);g.fill();}});
  gotT.wrapS=THREE.ClampToEdgeWrapping;
  for(const t of[lamaT,sulcoT,gotT])t.colorSpace=THREE.SRGBColorSpace;/* cor de barro molhado: escura de verdade, não o cinza da pedra */
  /* poça: só a forma (alphaMap lê o verde), quatro num atlas */
  const pocaT=tela(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);for(let q=0;q<4;q++){const ox=(q%2)*128+64,oy=(q>>1)*128+64;g.fillStyle='#fff';g.beginPath();
      for(let i=0;i<=40;i++){const a=i/40*6.2832,r=40*(.78+.22*V8.noise(Math.cos(a)*1.6+q*7,Math.sin(a)*1.6+q*3)+.08*Math.sin(a*3+q));g.lineTo(ox+Math.cos(a)*r,oy+Math.sin(a)*r*.86);}g.fill();}
    g.filter='blur(2px)';g.drawImage(g.canvas,0,0);g.filter='none';});
  pocaT.wrapS=pocaT.wrapT=THREE.ClampToEdgeWrapping;
  /* onda: normal de ruído, que corre com o vento e encrespa com a chuva */
  const ondaT=tela(128,128,(g,w,h)=>{const im=g.createImageData(w,h),D=im.data,H=(x,y)=>V8.noise(Math.cos(x/w*6.2832)*3+Math.sin(y/h*6.2832)*.5+7,Math.sin(x/w*6.2832)*3+Math.cos(y/h*6.2832)*3+2);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=H(x+1,y)-H(x-1,y),dy=H(x,y+1)-H(x,y-1),k=(y*w+x)*4,l=Math.hypot(dx*6,dy*6,1);D[k]=(-dx*6/l*.5+.5)*255;D[k+1]=(-dy*6/l*.5+.5)*255;D[k+2]=(1/l*.5+.5)*255;D[k+3]=255;}g.putImageData(im,0,0);});
  ondaT.colorSpace=THREE.NoColorSpace;

  const decal=o=>{const m=new THREE.MeshStandardMaterial(Object.assign({transparent:true,depthWrite:false,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2},o));m.userData.v8a=true;return m;};
  const lamaM=decal({map:lamaT,bumpMap:lamaT,bumpScale:2.2,roughness:.66,polygonOffsetUnits:-2});
  const gotM=decal({map:gotT,bumpMap:gotT,bumpScale:1.6,roughness:.5,polygonOffsetUnits:-3});
  const sulcoM=decal({map:sulcoT,bumpMap:sulcoT,bumpScale:2.6,roughness:.6,polygonOffsetUnits:-4});
  const aguaM=decal({color:0x0c1013,alphaMap:pocaT,roughness:.04,metalness:0,envMapIntensity:1.6,normalMap:ondaT,normalScale:new THREE.Vector2(.04,.04),polygonOffsetUnits:-6});

  /* ================= GEOMETRIA QUE SEGUE O CHÃO ================= */
  const camada=()=>({P:[],U:[],C:[],I:[]}),Lm=camada(),Lg=camada(),Ls=camada(),La=camada();
  /* mancha: grade que pisa o chão desenhado (groundH já é o triângulo visto) */
  const mancha=(Lc,x,z,a,b,ry,q,f,eps=.022,n=7)=>{const co=Math.cos(ry),si=Math.sin(ry),o=Lc.P.length/3,ou=(q%2)*.5,ov=(q>>1)*.5;
    for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const lx=(i/n*2-1)*a,lz=(j/n*2-1)*b,X=x+lx*co+lz*si,Z=z-lx*si+lz*co;Lc.P.push(X,gh(X,Z)+eps,Z);Lc.U.push(ou+i/n*.5,1-(ov+j/n*.5));Lc.C.push(1,1,1,f);}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=o+j*(n+1)+i;Lc.I.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);}};
  /* fita: tira ao longo de uma linha, com força por ponto e fim esmaecido */
  const fita=(Lc,pts,w,eps,f0,vEsc,fade=1.4)=>{if(pts.length<2)return;const o=Lc.P.length/3;let s=0,tot=0;for(let i=1;i<pts.length;i++)tot+=hyp(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    for(let i=0;i<pts.length;i++){const p=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let tx=b[0]-a[0],tz=b[1]-a[1];const l=hyp(tx,tz)||1;tx/=l;tz/=l;if(i)s+=hyp(p[0]-pts[i-1][0],p[1]-pts[i-1][1]);
      const f=f0*(p[2]??1)*ss(0,fade,s)*ss(tot,tot-fade,s),ww=w*(p[3]??1);for(const sd of[-1,1]){const X=p[0]+tz*sd*ww/2,Z=p[1]-tx*sd*ww/2;Lc.P.push(X,gh(X,Z)+eps,Z);Lc.U.push(sd<0?0:1,s/vEsc);Lc.C.push(1,1,1,f);}}
    for(let i=0;i<pts.length-1;i++){const k=o+i*2;Lc.I.push(k,k+2,k+1,k+1,k+2,k+3);}};
  /* poça: plana, onde o chão quase não cai; se cai demais, a água não para ali */
  const POCAS=[];
  const poca=(x,z,a,b,ry,f=1)=>{const co=Math.cos(ry),si=Math.sin(ry);let mn=1e9,mx=-1e9,sm=0,n=0;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,-.7],[.7,-.7],[-.7,.7]]){const X=x+u*a*co+v*b*si,Z=z-u*a*si+v*b*co,h=gh(X,Z);mn=Math.min(mn,h);mx=Math.max(mx,h);sm+=h;n++;}
    if(mx-mn>.075||POCAS.some(p=>hyp(p[0]-x,p[1]-z)<p[2]+Math.max(a,b)+.2))return false;POCAS.push([x,z,Math.max(a,b)]);const y=Math.min(sm/n+.012,mn+.045),q=(R()*4)|0,ou=(q%2)*.5,ov=(q>>1)*.5,o=La.P.length/3,N=4;
    for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const lx=(i/N*2-1)*a,lz=(j/N*2-1)*b,X=x+lx*co+lz*si,Z=z-lx*si+lz*co;La.P.push(X,y,Z);La.U.push(ou+i/N*.5,1-(ov+j/N*.5));La.C.push(1,1,1,f);}
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=o+j*(N+1)+i;La.I.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2);}
    mancha(Lm,x,z,a*1.35+.25,b*1.5+.25,ry,(R()*4)|0,.75);return true;};/* toda poça tem a beira de barro molhado */
  const reamostra=(L,passo=.5)=>{const out=[];let resto=0;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],d=hyp(b[0]-a[0],b[1]-a[1]);let t=resto;while(t<d){out.push([a[0]+(b[0]-a[0])*t/d,a[1]+(b[1]-a[1])*t/d]);t+=passo;}resto=t-d;}out.push(L[L.length-1].slice(0,2));return out;};
  const naPraca=(x,z)=>hyp((x-PRACA.x)/PRACA.rx,(z-PRACA.z)/PRACA.rz);
  const casaEm=(x,z,m=0)=>obstacles.some(o=>o.casa&&hyp(o.x-x,o.z-z)<o.r*.82-m);

  /* ================= SULCO DE RODA E TRILHA DE BOI ================= */
  /* a carroça entra pelo portão, cruza a rua e para na feira: o sulco nasce na praça e morre fora do anel */
  const CARRO=['norte','selos','salmoura','ferrugal','ukhumar','derradeira'];let nSulco=0;
  for(const r of RUAS){if(!CARRO.includes(r.id))continue;const P=r.pts.map(p=>[p[0],p[1]]);
    {const a=P[0],dx=PRACA.x-a[0],dz=PRACA.z-a[1],d=hyp(dx,dz);if(d>2)for(let k=6;k>=1;k--)P.unshift([a[0]+dx/d*k,a[1]+dz/d*k]);}/* entra na praça uns 6 m */
    let fora=0;const C=[];for(const p of reamostra(P)){if(!noAnel(p[0],p[1]))fora+=.5;if(fora>14)break;C.push(p);}
    const sd=R()*50,S=[[],[],[],[]];let s=0;const meio=[];
    for(let i=0;i<C.length;i++){if(i)s+=hyp(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]);const a=C[Math.max(0,i-1)],b=C[Math.min(C.length-1,i+1)];let tx=b[0]-a[0],tz=b[1]-a[1];const l=hyp(tx,tz)||1;tx/=l;tz/=l;
      const off=(V8.fbm(s*.045+sd,sd,3)-.5)*.7*(r.w/4),[x,z]=C[i],cob=cobAt(x,z),f=mix(1,.28,clamp(cob,0,1))*ss(.2,.45,naPraca(x,z)),/* na pedra o sulco é só sujeira; no meio da praça some */
        nx=tz,nz=-tx,lw=k=>.85+.6*V8.noise(s*.21+k*13,sd),ow=k=>(V8.noise(s*.13+k*7,sd+3)-.5)*.12,o2=.3*(V8.noise(s*.02,sd+9)-.5)*2;
        S[0].push([x+nx*(off-.72+ow(0)),z+nz*(off-.72+ow(0)),f,lw(0)]);S[1].push([x+nx*(off+.72+ow(1)),z+nz*(off+.72+ow(1)),f,lw(1)]);/* a passada de hoje */
        S[2].push([x+nx*(off-.72+o2+.28),z+nz*(off-.72+o2+.28),f*.45,lw(2)*.8]);S[3].push([x+nx*(off+.72+o2+.28),z+nz*(off+.72+o2+.28),f*.45,lw(3)*.8]);/* a de ontem, meio apagada */
        if(i%3===1&&f>.4)meio.push([x+nx*(off+r_(-.25,.25)),z+nz*(off+r_(-.25,.25)),f,Math.atan2(-tz,tx)]);}
    for(let k=0;k<4;k++)fita(Ls,S[k],.34,.02+k*.002,1,1.6);nSulco+=4;
    for(const[x,z,f,ry]of meio)mancha(Lm,x,z,r_(.7,1.1),r_(.45,.6),ry+r_(-.5,.5),(R()*4)|0,f*.55,.018,4);/* o boi pisa o meio */
    /* água para no fundo do sulco, onde o chão afunda */
    for(const L of[S[0],S[1]])for(let i=4;i<L.length-4;i+=5){const[x,z,f]=L[i];if(f<.45||V8.noise(x*.33+7,z*.33)>.42||R()<.35)continue;const b=L[i+1],ry=Math.atan2(-(b[1]-z),b[0]-x);poca(x,z,r_(.5,1.05),r_(.17,.26),ry);}
    /* lama pisada onde a rua de terra vira pedra, e em pontos soltos de terra */
    for(let i=2;i<C.length;i+=3){const[x,z]=C[i],cob=cobAt(x,z);if(naPraca(x,z)<.95)continue;const borda=cob>.25&&cob<.75,solto=cob<.3&&R()<.22;if(!borda&&!solto)continue;if(borda&&R()<.5)continue;
      const b=C[Math.min(C.length-1,i+1)],ry=Math.atan2(-(b[1]-z),b[0]-x);mancha(Lm,x,z,r_(1.4,2.4),r.w*r_(.32,.45),ry,(R()*4)|0,r_(.7,.95));if(R()<.45)poca(x+r_(-.6,.6),z+r_(-.6,.6),r_(.4,.8),r_(.25,.4),ry+r_(-.4,.4));}}

  /* ================= LAMA PISADA: BANCAS E PORTÕES ================= */
  for(const[bx,bz]of(V8.bancas||[])){const dx=PRACA.x-bx,dz=PRACA.z-bz,d=hyp(dx,dz),x=bx+dx/d*2.1,z=bz+dz/d*2.1,ry=Math.atan2(dz,-dx)+Math.PI/2;mancha(Lm,x,z,r_(2.7,3.3),r_(1.5,1.9),ry,(R()*4)|0,.82);if(R()<.6)poca(x+r_(-1,1),z+r_(-.4,.4),r_(.35,.6),r_(.22,.32),ry);}
  for(const p of PORTOES){if(!CARRO.includes(p.id))continue;const fx=Math.sin(p.ry),fz=Math.cos(p.ry);for(const k of[-2.2,1.6]){const x=p.x+fx*k,z=p.z+fz*k;mancha(Lm,x,z,p.w*.55,r_(1.5,2.1),Math.atan2(-fz,fx)+Math.PI/2,(R()*4)|0,.9);}
    poca(p.x-fx*3,p.z-fz*3,r_(.5,.9),r_(.3,.45),p.ry);}

  for(let i=0;i<26;i++){const a=i/26*6.2832+r_(-.08,.08),q=r_(.92,1.04),x=PRACA.x+Math.cos(a)*PRACA.rx*q,z=PRACA.z+Math.sin(a)*PRACA.rz*q;if(casaEm(x,z,.5)||R()<.25)continue;
    mancha(Lm,x,z,r_(2.2,3.4),r_(1.3,1.9),-a+Math.PI/2,(R()*4)|0,r_(.7,.95));if(R()<.3)poca(x+r_(-.5,.5),z+r_(-.5,.5),r_(.35,.7),r_(.22,.35),-a);}/* a pedra da praça acaba e o barro sobe nela */

  /* ================= GOTEIRA SOB O BEIRAL ================= */
  let nGot=0;for(const[CX,CZ,RY,ab,e,salm]of(V8.goteiras||[])){if(salm||!noAnel(CX,CZ)&&hyp(CX,CZ)>90)continue;const co=Math.cos(RY),si=Math.sin(RY),mundo=(x,z)=>[CX+x*co+z*si,CZ-x*si+z*co];
    for(const s of[-1,1]){let L=[];const flush=()=>{if(L.length>2){fita(Lg,L,.34,.018,.85,1.1,.5);nGot++;if(R()<.5){const p=L[(L.length*R())|0];poca(p[0],p[1],r_(.3,.55),r_(.14,.2),RY);}}L=[];};
      for(let x=-ab;x<=ab+.01;x+=.5){const[X,Z]=mundo(x,s*e);if(obstacles.some(o=>o.casa&&hyp(o.x-CX,o.z-CZ)>.5&&hyp(o.x-X,o.z-Z)<o.r*.7)){flush();continue;}/* dentro de outra casa, não; a própria não conta */L.push([X,Z,1]);}flush();}}

  /* ================= CARROÇAS ================= */
  const CAR=new Map(),poe=(m,q)=>{let l=CAR.get(m);if(!l)CAR.set(m,l=[]);l.push(q);};
  const objC=(base,id,x,y,z,ry=0,s=1)=>{const m=new THREE.Matrix4().multiplyMatrices(base,M4(x,y,z,0,ry,0,s,s,s));for(const c of V8.objeto(id).children)poe(c.material,[c.geometry,m.clone(),1]);};
  /* duas rodas, eixo no meio, varais no chão: sem o boi, a carroça descansa de nariz para baixo */
  const carroca=(x,z,ry,o={})=>{const y=o.y??gh(x,z),pivo=V(-.1,.54,0),cai=Math.atan2(.55,3.4);
    const base=new THREE.Matrix4().makeTranslation(x,y,z).multiply(new THREE.Matrix4().makeRotationY(ry)).multiply(new THREE.Matrix4().makeRotationX(o.rola||0))
      .multiply(new THREE.Matrix4().makeTranslation(pivo.x,pivo.y,pivo.z)).multiply(new THREE.Matrix4().makeRotationZ(-cai)).multiply(new THREE.Matrix4().makeTranslation(-pivo.x,-pivo.y,-pivo.z));
    const pp=(A,B,w,h,lado,t=r_(.6,.95))=>{const q=[peca(A.distanceTo(B),w,h,{n:1}),eixo(A,B,lado||V(0,1,0)),t];q[1].premultiply(base);poe(madF,q);};
    for(let i=0;i<5;i++)pp(V(-1.15,.66,-.48+i*.24),V(1.15,.66,-.48+i*.24),.05,.22);/* tábuas do leito */
    for(const s of[-1,1]){for(const yy of[.80,1.00])pp(V(-1.17,yy,s*.62),V(1.17,yy,s*.62),.17,.045);pp(V(-1.2,.57,s*.38),V(1.35,.57,s*.38),.10,.10);/* lado e longarina */
      for(const xx of[-1.05,0,1.05])pp(V(xx,.6,s*.66),V(xx,1.12,s*.66),.065,.065,V(1,0,0));
      pp(V(1.1,.6,s*.46),V(3.3,.6,s*.40),.085,.085);/* varal */
      const W=V(-.1,.54,s*.80),q=[new THREE.TorusGeometry(.54,.05,6,22),new THREE.Matrix4().makeTranslation(W.x,W.y,W.z).premultiply(base),.55];poe(madF,q);
      poe(madF,[new THREE.CylinderGeometry(.09,.09,.24,10).rotateX(Math.PI/2),new THREE.Matrix4().makeTranslation(W.x,W.y,W.z).premultiply(base),.5]);
      for(let i=0;i<8;i++){const a=i/8*6.2832+(s>0?.2:0);pp(W.clone(),V(W.x+Math.cos(a)*.5,W.y+Math.sin(a)*.5,W.z),.045,.05,V(0,0,1),.6);}}
    for(const xx of[-1.19,1.19])pp(V(xx,.88,-.64),V(xx,.88,.64),.36,.045,V(0,1,0));/* cabeceiras */
    pp(V(-.1,.54,-.92),V(-.1,.54,.92),.09,.09,V(1,0,0));pp(V(2.9,.6,-.42),V(2.9,.6,.42),.07,.07,V(1,0,0));/* eixo e travessa dos varais */
    if(o.carga)o.carga(base);
    const c=Math.cos(ry),s=Math.sin(ry);obstacles.push({x:x+c*.0,z:z-s*.0,r:1.05},{x:x+c*1.9,z:z-s*1.9,r:.45},{x:x+c*2.9,z:z-s*2.9,r:.3});return base;};
  /* a da feira: o leito meio vazio, um caixote já no chão */
  {const b=V8.bancas&&V8.bancas.find(q=>q[3]==='horta');if(b){const dx=PRACA.x-b[0],dz=PRACA.z-b[1],d=hyp(dx,dz),ux=dx/d,uz=dz/d,x=b[0]+ux*3.6-uz*2.6,z=b[1]+uz*3.6+ux*2.6,ry=Math.atan2(-uz,ux);
    carroca(x,z,ry,{carga:base=>{objC(base,'caixote',-.6,.69,-.22,.2);objC(base,'caixote',-.62,.69,.28,-.1);objC(base,'cesto',.35,.69,.05,.6);objC(base,'cesto',.85,.69,-.25,1.9);}});
    const gx=x-ux*1.9+uz*.9,gz=z-uz*1.9-ux*.9;for(const c of V8.objeto('caixote').children)poe(c.material,[c.geometry,M4(gx,gh(gx,gz),gz,0,ry+.5,0,1,1,1),1]);obstacles.push({x:gx,z:gz,r:.35});
    mancha(Lm,x-ux*.2,z-uz*.2,3.4,2.3,ry,(R()*4)|0,.75);V8.carrocaFeira=[x,z];}}
  /* a atolada: roda esquerda afundada até o cubo, tábua socada embaixo, pedra de calço */
  {const r=RUAS.find(q=>q.id==='salmoura'),C=reamostra(r.pts,.5);let k=C.findIndex(p=>p[1]>44);if(k<0)k=(C.length*.6)|0;const p=C[k],q=C[k+2],tx=(q[0]-p[0])/hyp(q[0]-p[0],q[1]-p[1]),tz=(q[1]-p[1])/hyp(q[0]-p[0],q[1]-p[1]),nx=tz,nz=-tx,x=p[0]+nx*1.15,z=p[1]+nz*1.15,ry=Math.atan2(-tz,tx);
    const base=carroca(x,z,ry,{y:gh(x,z)-.06,rola:-.085,carga:base=>{objC(base,'barril',-.55,.69,-.2,0,.95);objC(base,'barril',-.55,.69,.32,1,.95);objC(base,'caixote',.5,.69,0,.3);}});
    const wl=V(-.1,0,-.80).applyMatrix4(new THREE.Matrix4().makeTranslation(x,0,z).multiply(new THREE.Matrix4().makeRotationY(ry)));
    mancha(Lm,wl.x-nx*.5,wl.z-nz*.5,1.7,1.3,ry,(R()*4)|0,1,.03);mancha(Lm,x,z,3.6,2.6,ry,(R()*4)|0,.85);poca(wl.x+tx*.9,wl.z+tz*.9,.7,.4,ry,1);poca(wl.x-tx*1.0,wl.z-tz*1.0,.5,.3,ry+.3,1);
    {const a=V(wl.x+tx*.55,0,wl.z+tz*.55),b=V(wl.x+tx*1.55,0,wl.z+tz*1.55);a.y=gh(a.x,a.z)+.04;b.y=gh(b.x,b.z)+.1;poe(madF,[peca(a.distanceTo(b),.05,.26,{n:1}),eixo(a,b,V(0,1,0)),.55]);}/* tábua socada */
    if(V8.rockM){const sx=wl.x-tx*.55,sz=wl.z-tz*.55;poe(V8.rockM,[new THREE.DodecahedronGeometry(.17,0),M4(sx,gh(sx,sz)+.05,sz,.4,ry,.2,1,.7,1.2),.8]);}/* pedra de calço */
    V8.carrocaAtolada=[x,z];}

  /* ================= LAMPIÃO NAS BANCAS ================= */
  const glT=tela(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,205,130,1)');q.addColorStop(.2,'rgba(255,150,60,.55)');q.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=q;g.fillRect(0,0,64,64);});
  const glM=new THREE.SpriteMaterial({map:glT,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}),luzes=[],FER=[];
  for(const[bx,bz,,que]of(V8.bancas||[])){if(!/pao|peixe/.test(que))continue;const ry=Math.atan2(PRACA.x-bx,PRACA.z-bz),c=Math.cos(ry),s=Math.sin(ry),Q=(a,f)=>[bx+a*c+f*s,bz-a*s+f*c],y=gh(bx,bz),[px,pz]=Q(1.65,.95),[hx,hz]=Q(1.65,1.42),H=y+2.18;
    FER.push([peca(.47,.03,.03,{n:1}),eixo(V(px,H+.02,pz),V(hx,H,hz),V(0,1,0)),.8],[peca(.32,.02,.02,{n:1}),eixo(V(px,H-.28,pz),V(px+(hx-px)*.7,H-.01,pz+(hz-pz)*.7),V(0,1,0)),.8]);/* braço forjado com mão-francesa */
    for(const ch of V8.objeto('lampiao').children)poe(ch.material,[ch.geometry,M4(hx,H-.42,hz,0,ry,0,.9,.9,.9),1]);
    const sp=new THREE.Sprite(glM);sp.position.set(hx,H-.24,hz);sp.scale.setScalar(.9);sp.userData.keep=true;sp.visible=false;scene.add(sp);luzes.push(sp);}
  if(FER.length&&V8.ferroM)V8.junta(FER,V8.ferroM,'vila',false);
  for(const[m,L]of CAR)V8.junta(L,m,'vila',true);/* carroças, carga e lampiões: uma malha por material */

  /* ================= MONTAGEM E VIDA ================= */
  const malha=(Lc,mat,ord)=>{if(!Lc.I.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Lc.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(Lc.U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(Lc.C,4));g.setIndex(Lc.I);g.computeVertexNormals();g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.renderOrder=ord;m.userData.keep=true;m.userData.tag='lama';scene.add(m);return m;};
  const M=[malha(Lm,lamaM,1),malha(Lg,gotM,2),malha(Ls,sulcoM,3),malha(La,aguaM,4)];
  V8.lama={pocas:POCAS.length,sulcos:nSulco,goteiras:nGot,tri:M.reduce((t,m)=>t+(m?m.geometry.index.count/3:0),0),malhas:M};
  const _t=V8.tickPoderes;let tt=0;V8.tickPoderes=function(dt){_t(dt);tt+=dt;const w=clamp(V8.wet||0,0,1),rain=clamp(weather&&weather.cur?weather.cur.rain||0:0,0,1);
    lamaM.roughness=mix(.68,.36,w);lamaM.color.setScalar(mix(1,.74,w));sulcoM.roughness=mix(.62,.3,w);gotM.roughness=mix(.5,.24,w);
    aguaM.opacity=.72+.28*Math.max(w,.35);aguaM.normalScale.setScalar(.035+rain*.5);const wd=(weather&&weather.cur&&weather.cur.wind)||0;ondaT.offset.set(tt*(.004+wd*.01)+Math.sin(tt*7.3)*rain*.02,tt*.003+Math.cos(tt*6.1)*rain*.02);
    const h=dayCycle.hour,a=Math.max(ss(17.2,18.6,h),ss(7.4,6.2,h));glM.opacity=a*(.82+.12*Math.sin(performance.now()*.011)+.06*Math.sin(performance.now()*.027));const v=a>.02&&player.zone==='vila';for(const s of luzes)s.visible=v;};
}
