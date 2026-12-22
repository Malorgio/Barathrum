/* ---------- V8.24c — FERRUGAL: A OBRA ----------
   Cantaria escura de fuligem, ardósia, ferro em tudo o que em outra cidade seria
   corda. Os muros seguram os terraços; a escada sobe pelo meio; o trilho leva o
   vagonete; a gaiola do elevador sobe a parede até a galeria velha. A planta está em 16c. */
{
  const {ss,clamp,mix}=V8,C=V8.ferrugal,{H0,T,LAJE,ESC,RAMPA,TRV,TR,EL,CASAS,mundo,UX,UZ,VX,VZ}=C,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(7331),r_=(a,b)=>a+(b-a)*R();
  const {tela}=V8.oficina,madF=V8.oficina.madF,ferM=V8.ferroM||new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.6,metalness:.8});
  const raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ================= MATÉRIA ================= */
  /* cantaria: fiadas de 40 cm, blocos de 50 a 110 cm, junta escura; a textura cobre 2 m */
  const cant=tela(512,512,(g,w,h)=>{g.fillStyle='#1c1a18';g.fillRect(0,0,w,h);const fi=h/5;
    for(let j=0;j<5;j++){let x=-R()*w*.3;while(x<w){const l=w*r_(.25,.55),k=r_(.55,1),c=[60+k*42,55+k*37,50+k*33].map(q=>q|0);
        g.fillStyle=`rgb(${c})`;g.fillRect(x+3,j*fi+3,l-6,fi-6);for(let n=0;n<70;n++){const a=R();g.fillStyle=`rgba(${a<.5?'20,18,16':'190,180,165'},${R()*.18})`;g.fillRect(x+3+R()*(l-8),j*fi+3+R()*(fi-8),2+R()*6,2+R()*4);}
        for(const xx of[x,x+w])if(xx+l>w){g.fillStyle=`rgb(${c})`;g.fillRect(xx+3-w,j*fi+3,l-6,fi-6);}x+=l;}}});
  cant.repeat.set(.5,.5);
  const ard=tela(256,256,(g,w,h)=>{g.fillStyle='#141618';g.fillRect(0,0,w,h);const fi=h/6;for(let j=0;j<6;j++){let x=(j%2)*w/8-w/8;while(x<w){const l=w/4*r_(.85,1.1),k=r_(.6,1);g.fillStyle=`rgb(${44*k|0},${48*k|0},${54*k|0})`;g.fillRect(x+2,j*fi+1,l-4,fi*1.15);x+=l;}}});
  ard.repeat.set(.5,.5);
  const lajeT=tela(512,512,(g,w,h)=>{g.fillStyle='#24211e';g.fillRect(0,0,w,h);for(let j=0;j<8;j++){let x=-R()*40;while(x<w){const l=r_(48,110),k=r_(.6,1);g.fillStyle=`rgb(${66*k|0},${61*k|0},${56*k|0})`;g.fillRect(x+3,j*64+3,l-6,58);x+=l;}}});
  lajeT.repeat.set(.25,.25);
  const pedM=new THREE.MeshStandardMaterial({map:cant,bumpMap:cant,bumpScale:3,roughness:.95,vertexColors:true});pedM.userData.v8a=true;
  const ardM=new THREE.MeshStandardMaterial({map:ard,bumpMap:ard,bumpScale:2,roughness:.88,metalness:0,vertexColors:true,color:0x9aa0a8});
  const pisoM=new THREE.MeshStandardMaterial({map:lajeT,bumpMap:lajeT,bumpScale:2,roughness:.92,vertexColors:true});pisoM.userData.v8a=true;
  const janM=new THREE.MeshStandardMaterial({color:0x17110c,emissive:0xff9a40,emissiveIntensity:0,roughness:.4});
  const brasaM=new THREE.MeshBasicMaterial({color:0xff6a1a});
  const pretoM=new THREE.MeshBasicMaterial({color:0x050404});
  const L={ped:[],ard:[],piso:[],mad:[],fer:[],jan:[],brasa:[],preto:[]};
  /* caixa com UV em metros, para a textura não esticar */
  const _cx=new Map(),caixa=(w,h,d)=>{const k=[w,h,d].map(q=>q.toFixed(2)).join();let g=_cx.get(k);if(g)return g;g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const q=f*4+i;uv.setXY(q,uv.getX(q)*dims[f][0],uv.getY(q)*dims[f][1]);}_cx.set(k,g);return g;};
  /* matriz local de cada peça: base da casa (ou da cidade), deslocamento e giro */
  const RY=Math.atan2(-UX,-UZ),E_=new THREE.Euler(0,0,0,'YXZ');
  const base=(x,y,z,ry=RY)=>new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z);
  const em=(B,lx,ly,lz,rx=0,ry=0,rz=0)=>B.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(E_.set(rx,ry,rz)).setPosition(lx,ly,lz));
  const P=(u,v,y)=>{const[x,z]=mundo(u,v);return V(x,y,z);};
  const cid=(u,v,y)=>{const p=P(u,v,y);return base(p.x,p.y,p.z);};/* um ponto da cidade, já virado para baixo da encosta */

  /* ================= MUROS DE CONTENÇÃO ================= */
  for(let i=0;i<T.length-1;i++){const b=T[i].u1,w=Math.max(T[i].w,T[i+1].w)+1,y0=H0+T[i].y-1.2,y1=H0+T[i+1].y+.55,hh=y1-y0;
    for(const[v0,v1]of[[-w,-ESC-.5],[ESC+.5,w]]){const l=v1-v0,vm=(v0+v1)/2;
      L.ped.push([caixa(l,hh,.9),em(cid(b,vm,y0+hh/2),0,0,0),r_(.62,.78)]);
      /* a capa: blocos soltos em cima */
      for(let v=v0+.4;v<v1-.3;){const bl=r_(.7,1.2);L.ped.push([caixa(bl-.04,.28,1.05),em(cid(b,v+bl/2,y1+.12),0,0,0,0,r_(-.02,.02)),r_(.75,.95)]);v+=bl;}
      /* contrafortes a cada 7 m, do lado de baixo */
      for(let v=v0+3;v<v1-2;v+=7){const hc=hh-.9;L.ped.push([caixa(1.1,hc,1.1),em(cid(b-.95,v,y0+hc/2),0,0,0,-.08),.6]);}
      /* fuligem: um escorrido escuro debaixo de cada casa de cima */
    }}
  /* o paredão do fundo: segura a encosta atrás do último terraço e sobe até a laje */
  {const t=T[5],u=t.u1-.45,y0=H0+t.y-1,y1=H0+LAJE.y+.1,hh=y1-y0,w=t.w+3;
   L.ped.push([caixa(2*w,hh,.9),em(cid(u,0,y0+hh/2),0,0,0),.55]);
   for(let v=-w+4;v<w-2;v+=8)if(Math.abs(v-EL.v)>3){const hc=hh-3;L.ped.push([caixa(1.4,hc,1.2),em(cid(u-1,v,y0+hc/2),0,0,0,-.1),.5]);}
   for(let v=-w+.4;v<w;){const bl=r_(.8,1.3);L.ped.push([caixa(bl-.04,.3,1.1),em(cid(u,v+bl/2,y1+.15),0,0,0),r_(.6,.8)]);v+=bl;}}
  /* braseiros de ferro onde 16c acendeu fogo */
  for(const[u,v,y]of[[-2,ESC+1.3,0],[-2,-ESC-1.3,0],[T[5].u0+3,-ESC-1.5,T[5].y]]){const B=cid(u,v,H0+y);for(let k=0;k<3;k++)L.fer.push([caixa(.06,.75,.06),em(B,Math.cos(k*2.1)*.3,.37,Math.sin(k*2.1)*.3,Math.sin(k*2.1)*.25,0,-Math.cos(k*2.1)*.25),1]);L.fer.push([new THREE.CylinderGeometry(.42,.28,.25,10,1,true),em(B,0,.72,0),1]);}
  /* ================= PISO DOS TERRAÇOS ================= */
  const pisoR=(u0,u1,v0,v1,y)=>{if(u1-u0<.3||v1-v0<.3)return;L.piso.push([caixa(v1-v0,.6,u1-u0),em(cid((u0+u1)/2,(v0+v1)/2,y-.3),0,0,0),r_(.85,1)]);};
  T.forEach((t,k)=>{const y=H0+t.y+.02,a=k?t.u0+.45:t.u0,b=k<T.length-1?t.u1-.45:t.u1,e=ESC+.55,cb=k<T.length-1?t.u1-RAMPA:b,ca=k?t.u0+RAMPA:a;
    pisoR(a,b,-t.w,-e,y);pisoR(a,b,e,t.w,y);pisoR(ca,cb,-e,e,y);});
  /* ================= ESCADA ================= */
  for(let i=0;i<T.length-1;i++){const b=T[i].u1,y0=H0+T[i].y,dy=T[i+1].y-T[i].y,n=28,run=2*RAMPA/n;
    for(let j=0;j<n;j++){const u=b-RAMPA+(j+.5)*run,top=y0+(j+.3)*dy/n,bot=y0-.4,h=top-bot;
      L.ped.push([caixa(2*ESC,h,run+.02),em(cid(u,0,bot+h/2),0,0,0),r_(.7,.9)]);
      for(const s of[-1,1]){const up=u>b?H0+T[i+1].y+.25:0,t2=Math.max(top+.75,up),h2=t2-bot;L.ped.push([caixa(.5,h2,run+.02),em(cid(u,s*(ESC+.25),bot+h2/2),0,0,0),r_(.55,.7)]);}}}
  /* ================= CASAS ================= */
  const corpo=(w,d,h,rh)=>{const s=new THREE.Shape([new THREE.Vector2(-d/2,0),new THREE.Vector2(d/2,0),new THREE.Vector2(d/2,h),new THREE.Vector2(0,h+rh),new THREE.Vector2(-d/2,h)]);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(-Math.PI/2);/* paredes do extrudado: a UV vem de pé; deita para as fiadas ficarem horizontais */const uv=g.attributes.uv,gr=g.groups[1];if(gr)for(let i=gr.start;i<gr.start+gr.count;i++){const a=uv.getX(i),b=uv.getY(i);uv.setXY(i,b,a);}return g;};
  const telhado=(B,w,d,h,rh)=>{const a=Math.atan2(rh,d/2),l=hyp(d/2+.55,rh+.4);for(const s of[1,-1]){const zc=s*(d/4+.27),yc=h+rh/2-.15;L.ard.push([caixa(w+.7,.16,l),em(B,0,yc+.06,zc,s*a),r_(.8,1)]);}
    L.ard.push([caixa(w+.8,.22,.34),em(B,0,h+rh+.06,0),.7]);};
  const fumos=[];
  const casa=(c)=>{const B=base(c.x,c.y,c.z),w=c.w,d=c.d,h=c.h,rh=d*.36,t=r_(.5,.72);
    if(c.aberta){/* casa que abre: parede de 30 cm, empena dos lados, vão de porta na frente */
      for(const sx of[-1,1])L.ped.push([corpo(.3,d,h,rh),em(B,sx*(w/2-.15),0,0),t]);
      L.ped.push([caixa(w-.6,h,.3),em(B,0,h/2,-d/2+.15),t]);
      for(const sx of[-1,1]){const l=w/2-.65-.3;L.ped.push([caixa(l,h,.3),em(B,sx*(.65+l/2),h/2,d/2-.15),t]);}
      L.ped.push([caixa(1.3,h-2.25,.3),em(B,0,2.25+(h-2.25)/2,d/2-.15),t]);
      L.mad.push([caixa(w-.6,.2,.2),em(B,0,h-.1,d/2-.45),.5],[caixa(w-.6,.2,.2),em(B,0,h-.1,-d/2+.45),.5]);
      for(let x=-w/2+1.5;x<w/2-1;x+=2.2)L.mad.push([caixa(.22,.26,d-.6),em(B,x,h-.13,0),.45]);}
    else L.ped.push([corpo(w,d,h,rh),B,t]);telhado(B,w,d,h,rh);
    /* soco de pedra mais escura no pé, onde bate a lama */
    if(c.aberta){/* casa que abre: o soco vira faixa em volta, senão enche o chão por dentro até 65 cm */for(const sx of[-1,1])L.ped.push([caixa(.36,.7,d+.12),em(B,sx*(w/2-.12),.3,0),t*.7]);L.ped.push([caixa(w+.12,.7,.36),em(B,0,.3,-d/2+.12),t*.7]);for(const sx of[-1,1]){const l=(w+.12)/2-.65;L.ped.push([caixa(l,.7,.36),em(B,sx*(.65+l/2),.3,d/2-.12),t*.7]);}}
    else L.ped.push([caixa(w+.12,.7,d+.12),em(B,0,.3,0),t*.7]);
    /* chaminé */
    const chx=(R()<.5?-1:1)*(w/2-1.1),cht=h+rh+1.4;L.ped.push([caixa(1,cht-h+1,1),em(B,chx,h-1+(cht-h+1)/2,-d*.18),t*.8]);L.ped.push([caixa(1.2,.2,1.2),em(B,chx,cht+.1,-d*.18),.5]);
    fumos.push([B,chx,cht+.3,-d*.18,c.id==='forja'?2:1]);
    /* porta e janelas na frente */
    const pv=c.aberta?0:r_(-w/4,w/4);{const q=V(pv,0,d/2+1.1).applyMatrix4(B);c.porta={x:q.x,z:q.z};}if(!c.aberta)L.mad.push([caixa(1.15,2.15,.14),em(B,pv,1.07,d/2+.04),r_(.45,.7)]);
    L.fer.push([caixa(.9,.06,.03),em(B,pv,1.55,d/2+.12),1],[caixa(.9,.06,.03),em(B,pv,.6,d/2+.12),1]);
    L.ped.push([caixa(1.6,.28,.32),em(B,pv,2.3,d/2+.1),t*.9]);
    for(const jx of[-w/2+1.3,w/2-1.3])if(Math.abs(jx-pv)>1.6){L.jan.push([caixa(.75,.85,.08),em(B,jx,1.55,d/2+.03),1]);L.ped.push([caixa(1.0,.16,.3),em(B,jx,1.05,d/2+.1),t]);}
    if(h>6)for(const jx of[-w/4,w/4])L.jan.push([caixa(.7,.8,.08),em(B,jx,h-1.6,d/2+.03),1]);
    /* grade de ferro numa janela de cada três: aqui até a janela é de ferro */
    if(R()<.34)for(let k=-1;k<=1;k++)L.fer.push([caixa(.04,.95,.04),em(B,-w/2+1.3+k*.22,1.55,d/2+.1),1]);
    return B;};
  for(const c of CASAS){const B=casa(c),w=c.w,d=c.d,h=c.h;
    if(c.id==='forja'){/* alpendre aberto, fornalha, bigorna, tina e um monte de carvão */
      for(const px of[-w/2+.4,0,w/2-.4]){L.mad.push([caixa(.3,3.4,.3),em(B,px,1.7,d/2+3.2),.5]);}
      L.ard.push([caixa(w+.4,.15,3.8),em(B,0,3.55,d/2+1.6,.16),.85]);L.mad.push([caixa(w,.24,.24),em(B,0,3.3,d/2+3.2),.45]);
      L.ped.push([caixa(2.6,1.4,2),em(B,-3.2,.7,d/2+1.2),.55]);L.brasa.push([caixa(1,.45,.1),em(B,-3.2,.85,d/2+2.21),1]);
      L.ped.push([caixa(1.6,2.6,1.2),em(B,-3.2,2.7,d/2+.6),.45]);
      L.fer.push([caixa(.35,.62,.35),em(B,1,.31,d/2+2),1],[caixa(.9,.22,.32),em(B,1.05,.72,d/2+2),1],[caixa(.3,.1,.26),em(B,1.62,.76,d/2+2),1]);
      L.mad.push([new THREE.CylinderGeometry(.5,.45,.7,12),em(B,3.4,.35,d/2+2.2),.5]);
      for(let k=0;k<14;k++)L.preto.push([caixa(r_(.3,.6),r_(.2,.4),r_(.3,.6)),em(B,4.6+r_(-.6,.6),r_(.1,.4),d/2+1+r_(-.6,.6),R(),R(),R()),1]);
      V8.ferrugalObs=(V8.ferrugalObs||[]).concat([[c.u-d/2-3.2,c.v+w/2-.4,.3],[c.u-d/2-3.2,c.v,.3],[c.u-d/2-3.2,c.v-w/2+.4,.3],[c.u-d/2-1.2,c.v-3.2,1.4],[c.u-d/2-2,c.v+1,.5],[c.u-d/2-2.2,c.v+3.4,.5]]);
      /* a chaminé grande da forja */
      L.ped.push([caixa(1.8,h+5,1.8),em(B,w/2-1.4,(h+5)/2,-d/4),.45]);fumos.push([B,w/2-1.4,h+5.4,-d/4,3]);}
    if(c.id==='turno'){/* a Casa do Turno: torre com o sino de ferro e o quadro dos turnos */
      const th=h+9,TX=0,TZ=-d/2-2.1;/* a torre fica atrás, encosta acima: na frente passa o trilho */L.ped.push([caixa(4,th,4),em(B,TX,th/2,TZ),.7]);
      L.ard.push([new THREE.ConeGeometry(3.3,2.6,4,1),em(B,TX,th+1.3,TZ,0,Math.PI/4),.8]);
      for(const s of[-1,1])L.ped.push([caixa(.5,2,4.1),em(B,TX+s*1.75,th-1.4,TZ),.6]);
      L.fer.push([new THREE.CylinderGeometry(.35,.75,1.1,14,1,true),em(B,TX,th-1.5,TZ),1],[caixa(3.6,.12,.12),em(B,TX,th-.85,TZ),1]);
      L.mad.push([caixa(3.2,2,.12),em(B,1.8,2.9,d/2+.12),.6]);
      for(let k=0;k<5;k++)L.preto.push([caixa(.08,.9,.03),em(B,.8+k*.42,2.9,d/2+.2,0,0,k===4?1.1:0),1]);}
    if(c.id==='guincho'){/* a roda do guincho, de frente para o trilho */
      L.fer.push([new THREE.TorusGeometry(1.7,.09,6,26),em(B,-w/2-.4,h-.6,0,0,Math.PI/2),1]);
      for(let k=0;k<6;k++)L.fer.push([caixa(.06,3.4,.06),em(B,-w/2-.4,h-.6,0,k*Math.PI/6,Math.PI/2),1]);}}
  /* ================= TRILHO ================= */
  {const n=Math.ceil((TR.u1-TR.u0)/.8),dl=hyp(TR.u1-TR.u0,TR.y1-TR.y0),ang=Math.atan2(TR.y1-TR.y0,TR.u1-TR.u0);
   for(const s of[-.55,.55]){const um=(TR.u0+TR.u1)/2;L.fer.push([caixa(.09,.12,dl),em(cid(um,TRV+s,TR.y(um)+.12),0,0,0,ang),1]);}
   for(let k=0;k<=n;k++){const u=TR.u0+k*(TR.u1-TR.u0)/n;L.mad.push([caixa(1.6,.13,.22),em(cid(u,TRV,TR.y(u)),0,0,0,ang),r_(.4,.6)]);}
   const obs=[];for(let u=TR.u0+2;u<TR.u1;u+=4){const yt=TR.y(u);for(const s of[-.75,.75]){const[x,z]=mundo(u,TRV+s),g=groundH(x,z)-.3;if(yt-g<.8)continue;L.mad.push([caixa(.26,yt-g,.26),em(cid(u,TRV+s,(yt+g)/2),0,0,0),r_(.4,.55)]);obs.push([u,TRV+s,.25]);}
     const[x,z]=mundo(u,TRV),g=groundH(x,z);if(yt-g>2.4)L.mad.push([caixa(1.8,.2,.2),em(cid(u,TRV,g+(yt-g)*.5),0,0,0),.45]);}
   V8.ferrugalObs=(V8.ferrugalObs||[]).concat(obs);}
  /* ================= ELEVADOR ================= */
  {const y0=EL.base,y1=EL.base+EL.alto+4.2,hh=y1-y0;
   for(const du of[-1.55,1.55])for(const dv of[-1.55,1.55]){L.mad.push([caixa(.3,hh,.3),em(cid(EL.u+du,EL.v+dv,y0+hh/2),0,0,0),.45]);}
   for(let y=y0+3;y<y1-1;y+=3.6)for(const du of[-1.55,1.55])L.mad.push([caixa(.18,.18,3.4),em(cid(EL.u+du,EL.v,y),0,0,0,0,0,0),.5]);
   L.mad.push([caixa(.36,.36,3.9),em(cid(EL.u,EL.v,y1),0,0,0,0,Math.PI/2),.5]);
   L.fer.push([new THREE.TorusGeometry(.6,.07,6,18),em(cid(EL.u,EL.v,y1+.55),0,0,0,0,Math.PI/2),1]);
   /* a plataforma da laje, com guarda-corpo de ferro */
   for(let v=LAJE.v0+.3;v<LAJE.v1;v+=1.2)if(Math.abs(v-EL.v)>1.5)L.fer.push([caixa(.06,1.05,.06),em(cid(LAJE.u0+.5,v,H0+LAJE.y+.52),0,0,0),1]);
   for(const[a,b]of[[LAJE.v0+.3,EL.v-1.5],[EL.v+1.5,LAJE.v1-.2]])L.fer.push([caixa(b-a,.06,.06),em(cid(LAJE.u0+.5,(a+b)/2,H0+LAJE.y+1.02),0,0,0),1]);
   for(let u=LAJE.u0+1;u<LAJE.u1;u+=1.2)for(const v of[LAJE.v0+.3,LAJE.v1-.3])L.fer.push([caixa(.06,1.05,.06),em(cid(u,v,H0+LAJE.y+.52),0,0,0),1]);
   pisoR(LAJE.u0-.1,LAJE.u1,LAJE.v0,LAJE.v1,H0+LAJE.y+.02);
   /* a boca da galeria: moldura de vigas, escuro, grade */
   const gu=LAJE.u1-.6,gv=(LAJE.v0+LAJE.v1)/2+2,gy=H0+LAJE.y;
   for(const s of[-1,1])L.mad.push([caixa(.4,3.6,.4),em(cid(gu,gv+s*1.7,gy+1.8),0,0,0),.4]);L.mad.push([caixa(4,.45,.5),em(cid(gu,gv,gy+3.7),0,0,0),.4]);
}
  /* ================= POR DENTRO: CASA DO TURNO E CANTINA ================= */
  const quadroT=tela(512,256,(g,w,h)=>{g.fillStyle='#1d211e';g.fillRect(0,0,w,h);g.strokeStyle='rgba(225,220,205,.85)';g.lineWidth=2.2;
    for(let row=0;row<7;row++){const y=22+row*31,n=row===6?4:5+(row*3%4);for(let k=0;k<n;k++){const x0=96+k*70;for(let j=0;j<4;j++){g.beginPath();g.moveTo(x0+j*10,y);g.lineTo(x0+j*10+2,y+20);g.stroke();}if(row<6||k<n-1){g.beginPath();g.moveTo(x0-4,y+18);g.lineTo(x0+38,y+3);g.stroke();}}
      g.fillStyle='rgba(225,220,205,.7)';g.fillRect(14,y+6,60,3);}
    g.strokeStyle='rgba(160,40,30,.7)';g.strokeRect(6,22+6*31-4,w-12,28);});
  const quadroM=new THREE.MeshStandardMaterial({map:quadroT,roughness:.9});
  const dentro=[];
  for(const c of CASAS)if(c.aberta){const B=base(c.x,c.y,c.z),w=c.w,d=c.d,h=c.h;dentro.push(c);
    if(c.id==='turno'){const q=new THREE.Mesh(new THREE.PlaneGeometry(5,2.5),quadroM);q.applyMatrix4(em(B,0,2.2,-d/2+.32));q.userData.keep=true;raiz.add(q);
      L.mad.push([caixa(5.3,.14,2.8),em(B,0,2.2,-d/2+.36,Math.PI/2),.5]);
      L.mad.push([caixa(2.2,.1,1),em(B,2.6,.85,-1),.55],[caixa(.1,.8,.1),em(B,1.6,.4,-1.4),.5],[caixa(.1,.8,.1),em(B,3.6,.4,-1.4),.5],[caixa(.1,.8,.1),em(B,1.6,.4,-.6),.5],[caixa(.1,.8,.1),em(B,3.6,.4,-.6),.5]);
      L.mad.push([caixa(.6,.5,.6),em(B,2.6,.25,.2),.5]);L.fer.push([caixa(.04,3.2,.04),em(B,-w/2+.8,h-1.6,1),1]);
      const[x,z]=mundo(c.u-d/2+1.3,c.v);addInteract('vila',x,z,2.2,'Ler o quadro dos turnos',()=>showDialogue('O quadro dos turnos','Seis filas cheias de riscos de giz, de quatro em quatro, cortados pelo quinto: os turnos que desceram e voltaram. A sétima fila, embaixo, está cercada de vermelho. Tem quatro riscos e nenhum corte. Ao lado, cinco nomes que ninguém apaga, e a letra não é do Agostinho. O giz no parapeito está gasto de um lado só, como se alguém riscasse de baixo para cima.'),{cond:()=>V8.ferrugal.dentro===c});}
    if(c.id==='cantina'){L.mad.push([caixa(1,.1,5.4),em(B,0,.82,-.3),.55]);for(const sx of[-1,1]){L.mad.push([caixa(.35,.08,5.2),em(B,sx*.95,.45,-.3),.5]);for(const zz of[-2.6,2])L.mad.push([caixa(.08,.8,.08),em(B,sx*.35,.4,zz),.5]);}
      for(let k=0;k<9;k++)L.ped.push([new THREE.CylinderGeometry(.13,.08,.08,10),em(B,(k%2?-.25:.25),.9,-2.6+k*.55),.5]);
      for(let k=0;k<5;k++)L.ped.push([new THREE.CylinderGeometry(.13,.08,.08,10),em(B,-3.2,.9,-2.2+k*.42),.55]);L.mad.push([caixa(.9,.1,2.6),em(B,-3.2,.82,-1.4),.5]);
      L.fer.push([new THREE.CylinderGeometry(.5,.42,.6,14),em(B,3.2,.5,-2.3),1]);L.brasa.push([caixa(.7,.1,.7),em(B,3.2,.12,-2.3),1]);
      const[x,z]=mundo(c.u+d/2-2.2,c.v+3.2);addInteract('vila',x,z,1.6,'As cinco tigelas',()=>showDialogue('As cinco tigelas','Cinco tigelas na mesa pequena do fundo, separadas das outras. Estão limpas e ainda mornas, de boca para cima. No fundo de cada uma alguém riscou quatro traços com a ponta da faca, sem o quinto.'),{cond:()=>V8.ferrugal.dentro===c});}}
  V8.ferrugalObs=(V8.ferrugalObs||[]).concat(CASAS.filter(c=>c.id==='turno').map(c=>[c.u+c.d/2+2.1,c.v,2.3]));
  const luzD=new THREE.PointLight(0xffa456,0,11,1.6);luzD.userData.keep=true;raiz.add(luzD);
  /* ================= JUNTA ================= */
  const mats={ped:pedM,ard:ardM,piso:pisoM,mad:madF,fer:ferM,jan:janM,brasa:brasaM,preto:pretoM};
  for(const k in L)if(L[k].length){const m=V8.junta(L[k],mats[k],'ferrugal',k!=='piso'&&k!=='jan'&&k!=='brasa');scene.remove(m);raiz.add(m);}
  /* ================= GAIOLA ================= */
  const gaiola=new THREE.Group();{const gl=[];gl.push([caixa(2.6,.16,2.6),new THREE.Matrix4().makeTranslation(0,.07,0),.5]);
    for(const a of[-1.2,1.2])for(const b of[-1.2,1.2])gl.push([caixa(.12,2.3,.12),new THREE.Matrix4().makeTranslation(a,1.2,b),.5]);
    for(const y of[1.05,2.3])for(const s of[-1,1]){gl.push([caixa(2.5,.08,.08),new THREE.Matrix4().makeTranslation(0,y,s*1.2),.6]);if(y<2)gl.push([caixa(.08,.08,2.5),new THREE.Matrix4().makeTranslation(s*1.2,y,0),.6]);}
    const m=V8.junta(gl,madF,'gaiola');scene.remove(m);gaiola.add(m);const cab=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1,4),ferM);cab.position.y=2.3;gaiola.add(cab);gaiola.userData.cab=cab;}
  const gp=P(EL.u,EL.v,EL.base);gaiola.position.copy(gp);gaiola.rotation.y=RY;raiz.add(gaiola);
  /* ================= VAGONETE ================= */
  const vag=new THREE.Group();{const vl=[];vl.push([caixa(1.3,.7,1.8),new THREE.Matrix4().makeTranslation(0,.55,0),.5]);for(const s of[-.6,.6])for(const z of[-.6,.6])vl.push([new THREE.CylinderGeometry(.18,.18,.1,10),new THREE.Matrix4().makeRotationZ(Math.PI/2).setPosition(s,.18,z),1]);
    const m=V8.junta(vl,ferM,'vagonete');scene.remove(m);vag.add(m);const mi=[];for(let k=0;k<9;k++)mi.push([caixa(r_(.25,.45),r_(.2,.35),r_(.25,.45)),new THREE.Matrix4().makeRotationFromEuler(E_.set(R(),R(),R())).setPosition(r_(-.4,.4),.92,r_(-.6,.6)),1]);const mm=V8.junta(mi,pretoM,'minerio');scene.remove(mm);vag.add(mm);}
  raiz.add(vag);
  /* ================= FUMAÇA ================= */
  const NP=16,sp=fumos.map(([B,x,y,z,f])=>{const p=V(x,y,z).applyMatrix4(B);return[p.x,p.y,p.z,f];}),fg=new THREE.BufferGeometry(),fpos=new Float32Array(sp.length*NP*3);
  fg.setAttribute('position',new THREE.BufferAttribute(fpos,3));
  const fumo=new THREE.Points(fg,new THREE.PointsMaterial({color:0x47423e,size:2.2,transparent:true,opacity:.42,depthWrite:false,map:(()=>{const t=tela(64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});return t;})()}));
  fumo.frustumCulled=false;raiz.add(fumo);
  /* ================= ELEVADOR: ANDAR ================= */
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z),c=V8.ferrugalPiso(x,z);return c===null?h:Math.max(h,c);};
  const lev=(u,v)=>{const[x,z]=mundo(u,v);player.pos.x=x;player.pos.z=z;player.vel.x=player.vel.z=0;};
  const[bx,bz]=mundo(EL.u-2.2,EL.v),[tx,tz]=mundo(LAJE.u0+1.4,EL.v);
  const iB=addInteract('vila',bx,bz,2.8,'Subir no elevador',()=>{if(Math.abs(EL.y-EL.alvo)>.01)return;if(EL.y<.05){lev(EL.u,EL.v);EL.alvo=EL.alto;flashPrompt&&flashPrompt('A corrente estica; a gaiola sobe.');}else EL.alvo=0;},{cond:()=>(C.yJ??0)<EL.base+4});
  const iT=addInteract('vila',tx,tz,2.6,'Descer no elevador',()=>{if(Math.abs(EL.y-EL.alvo)>.01)return;if(EL.y>EL.alto-.05){lev(EL.u,EL.v);EL.alvo=0;}else EL.alvo=EL.alto;},{cond:()=>(C.yJ??0)>EL.base+EL.alto-3});
  /* ================= TEMPO ================= */
  let tt=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-C.F.x,p.z-C.F.z),on=player.zone==='vila'&&d<1300;raiz.visible=on;if(!on){C.yJ=undefined;return;}tt+=dt;C.yJ=d<200?floorYAt('vila',p.x,p.z):undefined;
    {let q=null;const[u,v]=C.local(p.x,p.z);for(const c of dentro)if(Math.abs(u-c.u)<c.d/2-.2&&Math.abs(v-c.v)<c.w/2-.2)q=c;C.dentro=q;
     if(q){luzD.position.set(q.x,q.y+q.h-1.2,q.z);luzD.intensity=4.5+.4*Math.sin(tt*9);}else luzD.intensity=0;}
    janM.emissiveIntensity=ss(.25,.75,dayCycle.darkness)*1.6;brasaM.color.setRGB(1,.42+.12*Math.sin(tt*7)*Math.sin(tt*2.3),.1);
    /* elevador */
    if(Math.abs(EL.y-EL.alvo)>.001){const s=Math.sign(EL.alvo-EL.y);EL.y=clamp(EL.y+s*1.7*dt,Math.min(EL.y,EL.alvo),Math.max(EL.y,EL.alvo));}
    iB.label=EL.y<.05?'Subir no elevador':'Chamar o elevador';iT.label=EL.y>EL.alto-.05?'Descer no elevador':'Chamar o elevador';
    gaiola.position.y=EL.base+EL.y;const cab=gaiola.userData.cab,L_=EL.alto+4.2-EL.y-2.3;cab.scale.y=Math.max(.1,L_);cab.position.y=2.3+L_/2;
    /* vagonete: sobe vazio, desce cheio, um minuto cada viagem */
    const f=(Math.sin(tt*.05)+1)/2,u=mix(TR.u0+1.5,TR.u1-1.5,f),q=P(u,TRV,TR.y(u)+.12);vag.position.copy(q);vag.rotation.set(0,0,0);vag.rotation.order='YXZ';vag.rotation.y=RY;vag.rotation.x=-Math.atan2(TR.y1-TR.y0,TR.u1-TR.u0);
    /* fumaça só perto */
    if(d<700){let i=0;const w=weather.cur.wind;for(const s of sp)for(let k=0;k<NP;k++){const life=(tt*.09*(s[3]>2?1.4:1)+k/NP+s[0]*.013)%1;fpos[i++]=s[0]+Math.sin(life*4+k)*.5*life*s[3]+w*life*5;fpos[i++]=s[1]+life*(4+s[3]*3.5);fpos[i++]=s[2]+Math.cos(life*3+k)*.5*life*s[3];}fg.attributes.position.needsUpdate=true;}};
}
