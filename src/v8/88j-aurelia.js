/* ---------- V8.25b — AURELIA: A OBRA ----------
   Calcário claro, ardósia nos telhados, ferro só onde guarda dinheiro. A muralha tem um
   portão, que fecha às dez e meia; quem fica de fora dorme no banco dos devedores. A praça
   tem arcadas, o chafariz seco e sete canaletas que não levam água a lugar nenhum. A Basílica
   de Aurelia fica entre a Torre do Sino, que bate a hora certa, e a Torre do Cofre. Planta em 16e. */
{
  const {ss,clamp,mix}=V8,S=V8.aurelia,{H0,M,PORTA,CASAS,ARC,TORRES,GUARITAS,CANTOS,CHAF,BANCO,SELO,G,mundo,local,ang,UX,UZ}=S,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(9113),r_=(a,b)=>a+(b-a)*R();
  const {tela}=V8.oficina,madF=V8.oficina.madF;
  const raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ================= MATÉRIA ================= */
  const calc=tela(512,512,(g,w,h)=>{g.fillStyle='#6e6a62';g.fillRect(0,0,w,h);const fi=h/5;
    for(let j=0;j<5;j++){let x=-R()*w*.3;while(x<w){const l=w*r_(.3,.6),k=r_(.78,1),c=[178*k,170*k,152*k].map(q=>q|0);
        g.fillStyle=`rgb(${c})`;g.fillRect(x+2,j*fi+2,l-4,fi-4);for(let n=0;n<60;n++){g.fillStyle=`rgba(${R()<.5?'90,85,75':'230,225,210'},${R()*.16})`;g.fillRect(x+2+R()*(l-6),j*fi+2+R()*(fi-6),2+R()*6,2+R()*3);}
        if(x+l>w){g.fillStyle=`rgb(${c})`;g.fillRect(x+2-w,j*fi+2,l-4,fi-4);}x+=l;}}});
  calc.repeat.set(.5,.5);
  const ard=tela(256,256,(g,w,h)=>{g.fillStyle='#141618';g.fillRect(0,0,w,h);const fi=h/6;for(let j=0;j<6;j++){let x=(j%2)*w/8-w/8;while(x<w){const l=w/4*r_(.85,1.1),k=r_(.6,1);g.fillStyle=`rgb(${46*k|0},${52*k|0},${60*k|0})`;g.fillRect(x+2,j*fi+1,l-4,fi*1.15);x+=l;}}});
  ard.repeat.set(.5,.5);
  const lajeT=tela(512,512,(g,w,h)=>{g.fillStyle='#4a463f';g.fillRect(0,0,w,h);for(let j=0;j<8;j++){let x=-R()*40;while(x<w){const l=r_(60,120),k=r_(.7,1);g.fillStyle=`rgb(${128*k|0},${122*k|0},${110*k|0})`;g.fillRect(x+3,j*64+3,l-6,58);x+=l;}}});
  lajeT.repeat.set(.25,.25);
  const pedM=new THREE.MeshStandardMaterial({map:calc,bumpMap:calc,bumpScale:2,roughness:.92,vertexColors:true});pedM.userData.v8a=true;
  const ardM=new THREE.MeshStandardMaterial({map:ard,bumpMap:ard,bumpScale:2,roughness:.85,metalness:0,vertexColors:true,color:0x9aa2ae});
  const pisoM=new THREE.MeshStandardMaterial({map:lajeT,bumpMap:lajeT,bumpScale:2,roughness:.9,vertexColors:true});pisoM.userData.v8a=true;
  const janM=new THREE.MeshStandardMaterial({color:0x17110c,emissive:0xffa64a,emissiveIntensity:0,roughness:.4});
  const ferM=new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.6,metalness:.8});
  const bronzeM=new THREE.MeshStandardMaterial({color:0x8a6a34,roughness:.45,metalness:.85});
  const panoM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,side:THREE.DoubleSide});
  const pretoM=new THREE.MeshBasicMaterial({color:0x060505});
  const L={ped:[],ard:[],piso:[],mad:[],fer:[],jan:[],bro:[],pano:[],preto:[]};
  const _cx=new Map(),caixa=(w,h,d)=>{const k=[w,h,d].map(q=>q.toFixed(2)).join();let g=_cx.get(k);if(g)return g;g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const q=f*4+i;uv.setXY(q,uv.getX(q)*dims[f][0],uv.getY(q)*dims[f][1]);}_cx.set(k,g);return g;};
  const RY=Math.atan2(-UX,-UZ),RU=Math.atan2(-UZ,UX),E_=new THREE.Euler(0,0,0,'YXZ');
  /* base(u,v,y,ry): com RY, x local = +v e z local = −u; com RU, x local = +u e z local = +v */
  const base=(u,v,y,ry=RY)=>{const[x,z]=mundo(u,v);return new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z);};
  const em=(B,lx,ly,lz,rx=0,ry=0,rz=0)=>B.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(E_.set(rx,ry,rz)).setPosition(lx,ly,lz));
  const bu=(u0,u1,v0,v1,y0,y1)=>[caixa(v1-v0,y1-y0,u1-u0),base((u0+u1)/2,(v0+v1)/2,(y0+y1)/2)];/* caixa alinhada com a cidade */
  /* ================= CHÃO, MURALHA E PORTÃO ================= */
  L.piso.push([...bu(M.u0-.8,M.u1+.8,M.v0-.8,M.v1+.8,H0-.4,H0),.85]);
  L.piso.push([...bu(M.u0-14,M.u0-.8,-6,6,H0-.6,H0-.02),.75]);
  {const e=M.e/2,h=M.h;
   for(const[u0,u1,v0,v1]of[[M.u0-e,M.u0+e,M.v0-e,-PORTA.v],[M.u0-e,M.u0+e,PORTA.v,M.v1+e],[M.u1-e,M.u1+e,M.v0-e,M.v1+e],[M.u0+e,M.u1-e,M.v0-e,M.v0+e],[M.u0+e,M.u1-e,M.v1-e,M.v1+e]]){
     L.ped.push([...bu(u0,u1,v0,v1,H0-.5,H0+h),r_(.62,.74)]);
     /* ameias por fora: a muralha olha para o pasto */
     const lu=u1-u0,lv=v1-v0,ao=lu>lv;const n=Math.floor((ao?lu:lv)/2.2);
     for(let k=0;k<n;k++){const t=(k+.5)/n;if(ao){const u=u0+t*lu;for(const v of[v0+.25,v1-.25])L.ped.push([...bu(u-.55,u+.55,v-.25,v+.25,H0+h,H0+h+.9),.7]);}
       else{const v=v0+t*lv;for(const u of[u0+.25,u1-.25])L.ped.push([...bu(u-.25,u+.25,v-.55,v+.55,H0+h,H0+h+.9),.7]);}}
     L.ped.push([...bu(u0-.08,u1+.08,v0-.08,v1+.08,H0+h-.28,H0+h),.82]);}
   /* o arco do portão */
   L.ped.push([...bu(M.u0-e,M.u0+e,-PORTA.v,PORTA.v,H0+PORTA.h,H0+h),.7]);
   L.ped.push([...bu(M.u0-e-.15,M.u0-e+.15,-PORTA.v-.4,PORTA.v+.4,H0+PORTA.h-.1,H0+PORTA.h+.5),.9]);}
  for(const t of[...GUARITAS,...CANTOS]){L.ped.push([...bu(t.u-t.l/2,t.u+t.l/2,t.v-t.l/2,t.v+t.l/2,H0-.5,H0+t.h),r_(.6,.7)]);
    for(let k=0;k<4;k++)for(const s of[-1,1]){const a=(k+.5)/4*t.l-t.l/2;L.ped.push([...bu(t.u+a-.4,t.u+a+.4,t.v+s*t.l/2-.25-.25*s+.25*s,t.v+s*t.l/2+.25-.25*s+.25*s,H0+t.h,H0+t.h+1),.72],[...bu(t.u+s*t.l/2-.25,t.u+s*t.l/2+.25,t.v+a-.4,t.v+a+.4,H0+t.h,H0+t.h+1),.72]);}
    for(const s of[-1,1])L.preto.push([...bu(t.u-.25,t.u+.25,t.v+s*(t.l/2+.01)-.04,t.v+s*(t.l/2+.01)+.04,H0+t.h-3,H0+t.h-1.6),1]);}
  /* as folhas do portão: giram para dentro */
  const folhas=[-1,1].map(s=>{const g=new THREE.Group(),pl=[],w=PORTA.v;
    pl.push([caixa(w-.05,PORTA.h-.1,.22),new THREE.Matrix4().makeTranslation(-s*w/2,PORTA.h/2-.05,0),.48]);
    for(const y of[.8,2.5,4.2])pl.push([caixa(w-.1,.16,.06),new THREE.Matrix4().makeTranslation(-s*w/2,y,.14),1]);
    const m=V8.junta(pl.slice(0,1),madF,'portao');scene.remove(m);g.add(m);const f=V8.junta(pl.slice(1),ferM,'portao');scene.remove(f);g.add(f);
    const[x,z]=mundo(M.u0,s*w);g.position.set(x,H0,z);g.rotation.y=RY;g.userData.s=s;raiz.add(g);return g;});
  /* ================= A RUA E A PRAÇA ================= */
  /* sete canaletas secas saem do chafariz; a maior vai até o portão */
  {const can=(a,l0,l1)=>{const du=Math.cos(a),dv=Math.sin(a),l=l1-l0,cu=CHAF.u+du*(l0+l/2),cv=CHAF.v+dv*(l0+l/2),B=base(cu,cv,H0,RU+0).multiply(new THREE.Matrix4().makeRotationY(-a));
      L.preto.push([caixa(l,.02,.62),em(B,0,.006,0),1]);for(const s of[-1,1])L.ped.push([caixa(l,.1,.16),em(B,0,.04,s*.39),.95]);};
   can(Math.PI,CHAF.r+.2,CHAF.u-M.u0-1.2);for(let k=1;k<7;k++){const a=Math.PI+k*2*Math.PI/7;can(a,CHAF.r+.2,CHAF.r+9+3*(k%2));}}
  /* o chafariz seco: tanque de oito lados, coluna, sete bicas de bronze */
  {const B=base(CHAF.u,CHAF.v,H0);L.ped.push([new THREE.CylinderGeometry(CHAF.r,CHAF.r+.2,.85,8),em(B,0,.42,0,0,Math.PI/8),.9],[new THREE.CylinderGeometry(CHAF.r-.35,CHAF.r-.35,.06,8),em(B,0,.8,0,0,Math.PI/8),.35]);
   L.ped.push([new THREE.CylinderGeometry(.45,.6,3.2,10),em(B,0,1.6,0),.95],[new THREE.CylinderGeometry(.85,.5,.5,14),em(B,0,3.3,0),.9]);
   for(let k=0;k<7;k++){const a=k*2*Math.PI/7;L.bro.push([new THREE.CylinderGeometry(.06,.08,.7,6),em(B,Math.sin(a)*.8,3.05,Math.cos(a)*.8,Math.PI/2.6,a,0),1]);}}
  /* lampiões da praça */
  for(const[u,v]of[[-20,-20],[-20,20],[17,-20],[17,20]]){const B=base(u,v,H0);L.fer.push([caixa(.12,3.2,.12),em(B,0,1.6,0),1],[caixa(.5,.5,.5),em(B,0,3.4,0),1]);L.jan.push([caixa(.36,.36,.36),em(B,0,3.4,0),1]);}
  /* bancas: madeira e pano, as cores dos sete */
  {const cores=[[.45,.12,.1],[.15,.22,.38],[.4,.33,.12],[.18,.3,.16],[.32,.16,.3],[.42,.24,.12]];let k=0;
   for(const[u,v,ry]of[[-17,-12,0],[-11,-15,0],[-17,12,0],[-11,15,0],[8,-14,0],[8,14,0]]){const B=base(u,v,H0);
     for(const[a,b]of[[-1.3,-.8],[1.3,-.8],[-1.3,.8],[1.3,.8]])L.mad.push([caixa(.12,2.4,.12),em(B,a,1.2,b),.5]);
     L.mad.push([caixa(2.8,.1,1.4),em(B,0,.9,0),.55]);const c=cores[k++%cores.length],gp=caixa(3.2,.04,2.2),pg=gp.clone();const col=[];for(let i=0;i<pg.attributes.position.count;i++)col.push(...c);pg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
     L.pano.push([pg,em(B,0,2.45,0,.12),1]);for(let n=0;n<4;n++)L.ped.push([caixa(.35,.25,.3),em(B,-1+n*.65,1.08,r_(-.3,.3)),r_(.4,.8)]);
     S.CI.push([u,v,1.6]);}}
  /* o banco dos devedores, do lado de fora */
  {const B=base(BANCO.u,BANCO.v,H0);L.ped.push([caixa(5,.45,.7),em(B,0,.22,0),.8],[caixa(5,.7,.18),em(B,0,.75,.32),.75]);L.fer.push([caixa(.12,3.4,.12),em(B,1.6,1.7,-1.4),1],[caixa(.45,.45,.45),em(B,1.6,3.3,-1.4),1]);L.jan.push([caixa(.32,.32,.32),em(B,1.6,3.3,-1.4),1]);
   L.mad.push([caixa(1.6,1,.08),em(B,-1.4,1.9,.5),.5],[caixa(.1,1.9,.1),em(B,-1.4,.95,.5),.45]);S.CI.push([BANCO.u,BANCO.v,.9]);
   const[x,z]=mundo(BANCO.u,BANCO.v);addInteract('vila',x,z,3,'Ler a tábua dos devedores',()=>showDialogue('A tábua dos devedores','Nomes a giz, cada um com um número ao lado. Os riscados pagaram. Os outros dormem aqui, do lado de fora, até pagar ou até a névoa cobrar antes. Embaixo, pintado e não a giz: «A cidade não fecha a porta para ninguém. Fecha às dez e meia.»'));}
  /* ================= CASAS ================= */
  const corpo=(w,d,h,rh)=>{const s=new THREE.Shape([new THREE.Vector2(-d/2,0),new THREE.Vector2(d/2,0),new THREE.Vector2(d/2,h),new THREE.Vector2(0,h+rh),new THREE.Vector2(-d/2,h)]);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(-Math.PI/2);const uv=g.attributes.uv,gr=g.groups[1];if(gr)for(let i=gr.start;i<gr.start+gr.count;i++){const a=uv.getX(i),b=uv.getY(i);uv.setXY(i,b,a);}return g;};
  const telhado=(B,w,d,h,rh)=>{const a=Math.atan2(rh,d/2),l=hyp(d/2+.55,rh+.4);for(const s of[1,-1]){const zc=s*(d/4+.27),yc=h+rh/2-.15;L.ard.push([caixa(w+.7,.16,l),em(B,0,yc+.06,zc,s*a),r_(.85,1)]);}L.ard.push([caixa(w+.8,.22,.34),em(B,0,h+rh+.06,0),.75]);};
  const dentro=[];
  const casa=c=>{const B=base(c.u,c.v,H0,ang(c.du,c.dv)),w=c.w,d=c.d,h=c.h,rh=d*.34,t=r_(.72,.92),pg=c.tipo==='basilica'?1.3:.75;
    if(c.aberta){for(const sx of[-1,1])L.ped.push([corpo(.3,d,h,rh),em(B,sx*(w/2-.15),0,0),t]);
      L.ped.push([caixa(w-.6,h,.3),em(B,0,h/2,-d/2+.15),t]);
      for(const sx of[-1,1]){const l=w/2-pg-.3;L.ped.push([caixa(l,h,.3),em(B,sx*(pg+l/2),h/2,d/2-.15),t]);}
      L.ped.push([caixa(2*pg,h-2.6,.3),em(B,0,2.6+(h-2.6)/2,d/2-.15),t]);
      for(let x=-w/2+1.5;x<w/2-1;x+=2.4)L.mad.push([caixa(.22,.26,d-.6),em(B,x,h-.13,0),.45]);
      L.mad.push([caixa(w-.6,.1,d-.6),em(B,0,h+.05,0),.4]);dentro.push(c);}
    else L.ped.push([corpo(w,d,h,rh),B,t]);
    telhado(B,w,d,h,rh);L.ped.push([caixa(w+.1,.6,d+.1),em(B,0,.3,0),t*.8]);
    /* cornija entre os andares: aqui todo mundo mostra que tem dois */
    L.ped.push([caixa(w+.16,.22,d+.16),em(B,0,4.1,0),t*1.05]);
    const pv=c.aberta?0:r_(-w/4,w/4);{const q=V(pv,0,d/2+1.1).applyMatrix4(B);c.porta={x:q.x,z:q.z};}
    if(!c.aberta)L.mad.push([caixa(1.3,2.4,.14),em(B,pv,1.2,d/2+.04),r_(.35,.55)]);
    L.ped.push([caixa(2*pg+.5,.3,.34),em(B,pv,c.aberta?2.75:2.55,d/2+.1),t*1.1]);
    for(const jx of[-w/2+1.4,w/2-1.4])if(Math.abs(jx-pv)>1.7){L.jan.push([caixa(.9,1.2,.08),em(B,jx,1.8,d/2+.03),1]);L.ped.push([caixa(1.15,.16,.3),em(B,jx,1.16,d/2+.1),t]);}
    for(let fl=0;fl<Math.floor((h-4.2)/3);fl++)for(let jx=-w/2+1.5;jx<w/2-1;jx+=2.4){if(c.tipo==='basilica'&&fl>0&&Math.abs(jx)<6.2)continue;L.jan.push([caixa(.8,1.25,.08),em(B,jx,5.5+fl*3.1,d/2+.03),1]);L.ped.push([caixa(1.05,.14,.28),em(B,jx,4.85+fl*3.1,d/2+.09),t]);}
    /* letreiro de ofício pendurado em ferro, de lado para a rua */
    if(!c.aberta&&c.tipo!=='armazem'&&R()<.55){L.fer.push([caixa(.05,.05,1),em(B,pv+1.1,3.4,d/2+.5),1]);L.mad.push([caixa(.06,.6,.8),em(B,pv+1.1,3,d/2+.7),r_(.3,.6)]);}
    if(c.tipo==='armazem'){L.mad.push([caixa(3.6,3.8,.16),em(B,0,1.9,d/2+.05),.4]);L.fer.push([caixa(.06,.06,1.4),em(B,0,8.2,d/2+.7),1],[new THREE.CylinderGeometry(.18,.18,.3,10),em(B,0,7.6,d/2+1.3,0,0,Math.PI/2),1]);}
    return B;};
  for(const c of CASAS)casa(c);
  /* a fachada da Basílica de Aurelia: sete discos de bronze sobre a porta; o sétimo é pedra lisa */
  {const c=SELO,B=base(c.u,c.v,H0,ang(c.du,c.dv)),d=c.d;
   for(let k=0;k<7;k++){const x=(k-3)*1.5,ge=new THREE.CylinderGeometry(.55,.55,.12,20);(k<6?L.bro:L.ped).push([ge,em(B,x,8.6,d/2+.08,Math.PI/2),k<6?1:.95]);}
   L.ped.push([caixa(11.5,.3,.5),em(B,0,7.75,d/2+.15),1],[caixa(11.5,.3,.5),em(B,0,9.45,d/2+.15),1]);
   for(const sx of[-1,1])L.ped.push([caixa(.8,c.h-.6,.6),em(B,sx*(c.w/2-.4),c.h/2-.3,d/2+.1),.85]);
   L.ped.push([caixa(5,.35,2.6),em(B,0,.17,d/2+1.3),.85],[caixa(4,.35,1.6),em(B,0,.52,d/2+.8),.85]);/* degraus */
   const[x,z]=mundo(c.u-c.hu-1.8,c.v);addInteract('vila',x,z,3,'Ler os sete selos',()=>showDialogue('Os sete selos','Seis discos de bronze em fila sobre a porta: uma chave, um barco, uma balança, uma espiga, um sino, uma mão aberta. Seis famílias, seis cadeiras. O sétimo é um disco de pedra lisa, sem sinal, e o bronze dos outros está gasto de cima para baixo, como se alguém os polisse toda manhã. O sétimo, ninguém toca.'));}
  /* ================= ARCADAS ================= */
  for(const a of ARC){const Lu=a.u1-a.u0,um=(a.u0+a.u1)/2,s=a.s,vb=a.vf+s*4.2,t=.86;
    const B=base(um,a.vf+s*a.d/2,H0+a.ha,RU);/* x = u, z = v */
    L.ped.push([corpo(Lu,a.d,a.h-a.ha,a.d*.3),B.clone().multiply(new THREE.Matrix4().makeRotationY(Math.PI/2)).multiply(new THREE.Matrix4().makeRotationY(-Math.PI/2)),t]);
    telhado(B,Lu,a.d,a.h-a.ha,a.d*.3);
    L.ped.push([...bu(a.u0,a.u1,Math.min(vb,a.vf+s*a.d),Math.max(vb,a.vf+s*a.d),H0,H0+a.ha),t*.95]);
    for(let u=a.u0;u<=a.u1+.01;u+=a.passo){L.ped.push([...bu(u-.38,u+.38,a.vf+s*.3-.38,a.vf+s*.3+.38,H0,H0+a.ha),t]);L.ped.push([...bu(u-.55,u+.55,a.vf+s*.3-.55,a.vf+s*.3+.55,H0,H0+.35),t*.9]);}
    /* arcos: um vão de pedra entre pilares */
    for(let u=a.u0;u<a.u1-.1;u+=a.passo){for(let k=1;k<6;k++){const f=k/6,y=Math.sin(f*Math.PI)*1.1;L.ped.push([...bu(u+f*a.passo-.4,u+f*a.passo+.4,a.vf+s*.3-.32,a.vf+s*.3+.32,H0+a.ha-1.25+y,H0+a.ha),t]);}}
    L.ped.push([...bu(a.u0,a.u1,a.vf+s*.3-.45,a.vf+s*.3+.45,H0+a.ha-.05,H0+a.ha+.35),t*1.05]);
    /* lojas no fundo da arcada: porta e vitrine */
    for(let u=a.u0+a.passo/2;u<a.u1;u+=a.passo){const lj=bu(u-.6,u+.6,vb-s*.12-.05,vb-s*.12+.05,H0,H0+2.4);L.mad.push([...lj,r_(.3,.55)]);L.jan.push([...bu(u+.9,u+1.9,vb-s*.11-.04,vb-s*.11+.04,H0+.9,H0+2.1),1]);}
    for(let u=a.u0+2;u<a.u1-1;u+=a.passo)for(const y of[1.8,4.8])L.jan.push([caixa(1,1.3,.08),em(B,u-um,y,-s*(a.d/2+.03)),1]);}
  /* ================= TORRES DE ARDÓSIA ================= */
  let ponteiro=null;
  for(const t of TORRES){const B=base(t.u,t.v,H0),l=t.l;L.ped.push([caixa(l,t.h,l),em(B,0,t.h/2,0),.8],[caixa(l+.5,.9,l+.5),em(B,0,.45,0),.7]);
    for(const y of[t.h*.34,t.h*.67])L.ped.push([caixa(l+.3,.3,l+.3),em(B,0,y,0),.95]);
    L.ard.push([new THREE.ConeGeometry(l*.82,10,4,1),em(B,0,t.h+5,0,0,Math.PI/4),1]);L.fer.push([caixa(.08,2.4,.08),em(B,0,t.h+11,0),1]);
    for(let k=0;k<4;k++){const a=k*Math.PI/2;L.preto.push([caixa(1.4,3,.1),em(B,Math.sin(a)*(l/2+.01),t.h-2.6,Math.cos(a)*(l/2+.01),0,a,0),1]);
      for(let y=4;y<t.h-6;y+=4.5)L.jan.push([caixa(.6,1.1,.06),em(B,Math.sin(a)*(l/2+.02),y,Math.cos(a)*(l/2+.02),0,a,0),1]);}
    if(t.id==='sino'){/* o relógio olha a praça: só ponteiro de hora, como na cidade de quem conta juros */
      const mo=new THREE.Mesh(new THREE.CircleGeometry(1.5,28),new THREE.MeshStandardMaterial({color:0xd8d0bc,roughness:.8}));mo.applyMatrix4(em(B,0,t.h-6.5,l/2+.04));mo.userData.keep=true;raiz.add(mo);
      for(let k=0;k<12;k++){const a=k/12*Math.PI*2;L.fer.push([caixa(.08,.3,.04),em(B,Math.sin(a)*1.25,t.h-6.5+Math.cos(a)*1.25,l/2+.06,0,0,-a),1]);}
      ponteiro=new THREE.Mesh(caixa(.12,1.1,.05),ferM);ponteiro.geometry=ponteiro.geometry.clone().translate(0,.45,0);ponteiro.applyMatrix4(em(B,0,t.h-6.5,l/2+.1));raiz.add(ponteiro);ponteiro.userData.q0=ponteiro.quaternion.clone();
      L.bro.push([new THREE.LatheGeometry([[.03,1.3],[.4,1.25],[.6,1.0],[.68,.5],[.85,.1],[1.0,0],[.9,-.02],[.6,.3],[0,1.2]].map(p=>new THREE.Vector2(p[0],p[1])),18),em(B,0,t.h-3.3,0),1]);}
    else{for(let k=0;k<4;k++){const a=k*Math.PI/2;for(let j=-1;j<=1;j++)L.fer.push([caixa(.05,1.2,.05),em(B,Math.sin(a)*(l/2+.08)+Math.cos(a)*j*.18,t.h*.5,Math.cos(a)*(l/2+.08)-Math.sin(a)*j*.18,0,a,0),1]);}}}
  /* ================= JUNTAR ================= */
  for(const[k,m]of[['ped',pedM],['ard',ardM],['piso',pisoM],['mad',madF],['fer',ferM],['jan',janM],['bro',bronzeM],['pano',panoM],['preto',pretoM]])if(L[k].length){const o=V8.junta(L[k],m,'aurelia');scene.remove(o);o.userData.keep=true;raiz.add(o);}
  const luzD=new THREE.PointLight(0xffb060,0,16,1.6);raiz.add(luzD);
  /* ================= O CÂMBIO ================= */
  {const c=CASAS.find(q=>q.id==='cambio'),[x,z]=mundo(c.u,c.v),sis={trocarMoeda:(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.'};/* 89h carrega depois: pega na hora */
   {addInteract('vila',x,z,3.2,'Comprar 5 créditos de Aurelia',()=>flashPrompt(sis.trocarMoeda('credito',5,true)),{cond:()=>S.dentro===c});
     addInteract('vila',x,z,3.2,'Vender os créditos',()=>flashPrompt(sis.trocarMoeda('credito',player.moedas.credito||0,false)),{cond:()=>S.dentro===c&&(player.moedas.credito||0)>0});}}
  /* ================= O PORTÃO À NOITE ================= */
  {const[x,z]=mundo(M.u0-2.5,0);
   addInteract('vila',x,z,3.4,'Bater no portão',()=>{S.divida=(S.divida||0)+1;G.abre=6;showDialogue('A guarda da noite','A portinhola abre um palmo. Capa cinza, a mesma de todos eles. «Depois do sino das dez e meia, quem entra assina.» Ele anota seu nome num livro grosso, com um número ao lado, e abre o suficiente para um.');bellTone(320,.3,.15);},{cond:()=>G.fechado&&G.abre<=0&&local(player.pos.x,player.pos.z)[0]<M.u0});}
  /* ================= TEMPO ================= */
  let tt=0,horaV=-1;const sino=[];
  const toca=n=>{for(let k=0;k<n;k++)sino.push(k*1.7);};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-S.F.x,p.z-S.F.z),on=player.zone==='vila'&&d<1400;raiz.visible=on;if(!on)return;tt+=dt;
    const h=dayCycle.hour;G.fechado=h>=22.5||h<5.5;if(G.abre>0)G.abre-=dt;
    const aberto=!G.fechado||G.abre>0;for(const f of folhas){const alvo=RY+f.userData.s*(aberto?-1.45:0);f.rotation.y+=(alvo-f.rotation.y)*Math.min(1,dt*1.2);}
    {let q=null;const[u,v]=local(p.x,p.z);for(const c of dentro)if(Math.abs(u-c.u)<c.hu-.2&&Math.abs(v-c.v)<c.hv-.2)q=c;S.dentro=q;
     if(q){const[x,z]=mundo(q.u,q.v);luzD.position.set(x,H0+Math.min(q.h,4)-.6,z);luzD.intensity=4.2+.3*Math.sin(tt*8);}else luzD.intensity=0;}
    janM.emissiveIntensity=ss(.25,.75,dayCycle.darkness)*1.5;
    if(ponteiro){ponteiro.quaternion.copy(ponteiro.userData.q0).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),-(h%12)/12*Math.PI*2));}
    /* a hora certa: o sino da torre bate as horas cheias, ouvido até 900 m */
    const hi=Math.floor(h);if(horaV<0)horaV=hi;if(hi!==horaV){horaV=hi;if(d<900)toca(hi%12||12);}
    for(let i=sino.length-1;i>=0;i--){sino[i]-=dt;if(sino[i]<=0){sino.splice(i,1);const f=Math.max(.06,1-d/900);bellTone(146,2.6,.32*f);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),aurelia:{divida:S.divida||0}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);S.divida=+(d&&d.aurelia&&d.aurelia.divida)||0;};
}
