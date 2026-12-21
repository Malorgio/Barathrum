/* ---------- V8.26b — DERRADEIRA: A OBRA ----------
   Pedra escura sem teto por fora, tábua clara por dentro. A igreja é a única coisa inteira:
   nave comprida, telhado de ardósia e a torre do sino rachado, que bate o ângelus às seis, ao
   meio-dia e às seis da tarde, com duas notas que não combinam. O cemitério desce para a
   névoa em fileiras: pedra para os que ficaram, cruz de pau para os que voltaram, cruz dupla
   para os que voltaram duas vezes. Planta em 16g. */
{
  const {ss,mix}=V8,D=V8.derradeira,{H0,IG,TORRE,CASAS,RECEBE,SINEIRO,CEM,ADRO,mundo,local,ang,UX,UZ,frente}=D,hyp=Math.hypot,R=V8.rnd(4421),r_=(a,b)=>a+(b-a)*R();
  const {tela}=V8.oficina,madF=V8.oficina.madF;
  const raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ================= MATÉRIA ================= */
  const pedT=tela(512,512,(g,w,h)=>{g.fillStyle='#24221f';g.fillRect(0,0,w,h);const fi=h/7;
    for(let j=0;j<7;j++){let x=-R()*w*.2;while(x<w){const l=w*r_(.12,.3),k=r_(.6,1),c=[92*k,88*k,80*k].map(q=>q|0);g.fillStyle=`rgb(${c})`;g.fillRect(x+3,j*fi+3,l-6,fi-5);
        for(let n=0;n<30;n++){g.fillStyle=`rgba(${R()<.6?'30,32,26':'140,150,120'},${R()*.2})`;g.fillRect(x+3+R()*(l-8),j*fi+3+R()*(fi-8),3+R()*8,2+R()*4);}x+=l;}}});
  pedT.repeat.set(.4,.4);
  const ardT=tela(256,256,(g,w,h)=>{g.fillStyle='#101214';g.fillRect(0,0,w,h);const fi=h/6;for(let j=0;j<6;j++){let x=(j%2)*w/8-w/8;while(x<w){const l=w/4*r_(.85,1.1),k=r_(.6,1);g.fillStyle=`rgb(${40*k|0},${44*k|0},${50*k|0})`;g.fillRect(x+2,j*fi+1,l-4,fi*1.15);x+=l;}}});
  ardT.repeat.set(.5,.5);
  const pedM=new THREE.MeshStandardMaterial({map:pedT,bumpMap:pedT,bumpScale:2.4,roughness:.96,vertexColors:true});pedM.userData.v8a=true;
  const ardM=new THREE.MeshStandardMaterial({map:ardT,bumpMap:ardT,bumpScale:2,roughness:.85,vertexColors:true,color:0x8a909a});
  const terT=tela(256,256,(g,w,h)=>{g.fillStyle='#5a4e40';g.fillRect(0,0,w,h);for(let n=0;n<2600;n++){const k=R();g.fillStyle=`rgba(${k<.5?'40,34,28':k<.8?'110,98,80':'70,80,50'},${.15+R()*.3})`;g.fillRect(R()*w,R()*h,1+R()*5,1+R()*3);}
    for(let n=0;n<40;n++){g.fillStyle='rgba(120,112,100,.6)';g.beginPath();g.arc(R()*w,R()*h,2+R()*5,0,7);g.fill();}});terT.repeat.set(.3,.3);
  const terraM=new THREE.MeshStandardMaterial({map:terT,bumpMap:terT,bumpScale:1.5,roughness:1,vertexColors:true});terraM.userData.v8a=true;
  const janM=new THREE.MeshStandardMaterial({color:0x17110c,emissive:0xffa64a,emissiveIntensity:0,roughness:.4});
  const vitM=new THREE.MeshStandardMaterial({color:0x1a1420,emissive:0xc27a3a,emissiveIntensity:0,roughness:.3});
  const bronzeM=new THREE.MeshStandardMaterial({color:0x6e5530,roughness:.5,metalness:.8});
  const pretoM=new THREE.MeshBasicMaterial({color:0x060505});
  const L={ped:[],ard:[],mad:[],terra:[],jan:[],vit:[],bro:[],preto:[]};
  const _cx=new Map(),caixa=(w,h,d)=>{const k=[w,h,d].map(q=>q.toFixed(2)).join();let g=_cx.get(k);if(g)return g;g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const q=f*4+i;uv.setXY(q,uv.getX(q)*dims[f][0],uv.getY(q)*dims[f][1]);}_cx.set(k,g);return g;};
  const RY=Math.atan2(-UX,-UZ),E_=new THREE.Euler(0,0,0,'YXZ');
  const base=(u,v,y,ry=RY)=>{const[x,z]=mundo(u,v);return new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z);};
  const em=(B,lx,ly,lz,rx=0,ry=0,rz=0)=>B.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(E_.set(rx,ry,rz)).setPosition(lx,ly,lz));
  const bu=(u0,u1,v0,v1,y0,y1)=>[caixa(v1-v0,y1-y0,u1-u0),base((u0+u1)/2,(v0+v1)/2,(y0+y1)/2)];
  /* ================= CHÃO: a rua de terra batida e o adro ================= */
  L.terra.push([...bu(-100,-10,-5.5,5.5,H0-.5,H0-.06),.8]);
  L.terra.push([new THREE.CylinderGeometry(ADRO.r,ADRO.r,.4,24),base(ADRO.u,ADRO.v,H0-.26),.85]);
  L.terra.push([...bu(ADRO.u,IG.u-IG.hu,IG.v-4,IG.v+4,H0-.5,H0-.05),.8]);
  L.terra.push([...bu(CEM.porta.u-2,CEM.porta.u+2,CEM.v1,ADRO.v-ADRO.r+2,H0-.5,H0-.06),.8]);
  /* o cruzeiro */
  {const B=base(ADRO.u,ADRO.v,H0);L.ped.push([caixa(2.6,.6,2.6),em(B,0,.3,0),.7],[caixa(1.8,.6,1.8),em(B,0,.9,0),.75],[caixa(.45,6,.45),em(B,0,4,0),.8],[caixa(2.4,.42,.42),em(B,0,5.6,0),.8]);}
  /* ================= AS CASCAS ================= */
  const corpo=(w,d,h,rh)=>{const s=new THREE.Shape([new THREE.Vector2(-d/2,0),new THREE.Vector2(d/2,0),new THREE.Vector2(d/2,h),new THREE.Vector2(0,h+rh),new THREE.Vector2(-d/2,h)]);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(-Math.PI/2);return g;};
  const dentro=[];
  /* parede de pedra arruinada: segmentos com o topo desigual */
  const muro=(u0,u1,v0,v1,h)=>{const lu=u1-u0,lv=v1-v0,ao=lu>lv,l=ao?lu:lv,n=Math.max(1,Math.round(l/1.6));
    for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,hh=h*r_(.55,1)*(R()<.12?.45:1);
      if(ao)L.ped.push([...bu(u0+t0*lu,u0+t1*lu,v0,v1,H0-.4,H0+hh),r_(.55,.75)]);else L.ped.push([...bu(u0,u1,v0+t0*lv,v0+t1*lv,H0-.4,H0+hh),r_(.55,.75)]);}};
  const oca=(c,a,ih,hh,pg,fn)=>{const[iu,iv]=ih,u0=c.u-iu,u1=c.u+iu,v0=c.v-iv,v1=c.v+iv,fr=frente(c);
    const Ls=[[u0,u0+a,v0,v1,'-u'],[u1-a,u1,v0,v1,'+u'],[u0,u1,v0,v0+a,'-v'],[u0,u1,v1-a,v1,'+v']];
    for(const q of Ls){if(q[4]!==fr){fn(...q.slice(0,4),hh);continue;}
      if(fr[1]==='u'){fn(q[0],q[1],q[2],c.v-pg,hh);fn(q[0],q[1],c.v+pg,q[3],hh);}else{fn(q[0],c.u-pg,q[2],q[3],hh);fn(c.u+pg,q[1],q[2],q[3],hh);}}};
  for(const c of CASAS){
    {const[x,z]=mundo(c.u+c.du*(c.hu+1.1),c.v+c.dv*(c.hv+1.1));c.porta={x,z};}
    oca(c,.6,[c.hu,c.hv],c.h,1.1,muro);
    /* a casa de madeira dentro: mais baixa, telhado de tábua, a porta alinhada com o vão */
    const[iu,iv]=c.ih,fu=c.du!==0,w=2*(fu?iv:iu),d=2*(fu?iu:iv),h=Math.min(c.h-.8,r_(3,3.6)),rh=d*.3,B=base(c.u,c.v,H0,ang(c.du,c.dv));
    if(c.aberta){/* oca: quatro tábuas de parede e o telhado; dentro, a luz */
      oca(c,.2,c.ih,h,.7,(u0,u1,v0,v1,hh)=>L.mad.push([...bu(u0,u1,v0,v1,H0-.1,H0+hh),r_(.75,.95)]));
      L.mad.push([...bu(c.u-iu,c.u+iu,c.v-iv,c.v+iv,H0+h,H0+h+.12),.6]);dentro.push(c);}
    else{L.mad.push([corpo(w,d,h,rh),B,r_(.7,.95)]);L.jan.push([caixa(.9,1.1,.06),em(B,w/4,1.7,d/2+.04),1]);}
    if(!c.aberta)for(const s of[1,-1]){const a=Math.atan2(rh,d/2),l=hyp(d/2+.35,rh+.25);L.mad.push([caixa(w+.4,.1,l),em(B,0,h+rh/2-.05,s*(d/4+.17),s*a),r_(.45,.6)]);}
    L.preto.push([caixa(1.3,2.2,.08),em(B,0,1.1,d/2+.03),1]);}
  /* ================= A IGREJA ================= */
  {const{u,v,hu,hv,h,e,porta}=IG,u0=u-hu,u1=u+hu,v0=v-hv,v1=v+hv;
   for(const q of[[u1-e,u1,v0,v1],[u0,u1,v0,v0+e],[u0,u1,v1-e,v1],[u0,u0+e,v0,v-porta],[u0,u0+e,v+porta,v1]])L.ped.push([...bu(...q,H0-.6,H0+h),r_(.7,.8)]);
   L.ped.push([...bu(u0,u0+e,v-porta,v+porta,H0+6.5,H0+h),.75]);
   /* contrafortes e as janelas altas */
   for(let k=0;k<7;k++){const uu=u0+6+k*7.5;for(const s of[-1,1]){L.ped.push([...bu(uu-.7,uu+.7,s<0?v0-1.6:v1,s<0?v0:v1+1.6,H0-.6,H0+h*.8),.62]);
     if(k<6)L.vit.push([...bu(uu+2.6,uu+4.6,s<0?v0-.06:v1-.02,s<0?v0+.02:v1+.06,H0+8,H0+15),1]);}}
   /* o telhado: duas águas de ardósia; a empena da frente fecha em pedra */
   const B=base(u,v,H0,ang(-1,0)),rh=hv*.9;
   for(const s of[-1,1])L.ped.push([corpo(e,2*hv,.01,rh),em(B,0,h-.01,s*(hu-e/2),0,Math.PI/2,0),.72]);
   {const a=Math.atan2(rh,hv),l=hyp(hv+.8,rh+.5);for(const s of[1,-1])L.ard.push([caixa(l,.3,2*hu+1.4),em(B,s*(hv/2+.35),h+rh/2,0,0,0,-s*a),.9]);L.ard.push([caixa(.5,.4,2*hu+1.6),em(B,0,h+rh+.15,0),.7]);}
   /* a rosácea sobre a porta e a porta de duas folhas, sempre aberta */
   L.vit.push([new THREE.CircleGeometry(2.6,20),em(B,0,h-4.5,hu+.03),1]);
   for(const s of[-1,1])L.mad.push([caixa(.18,6.3,porta),base(u0-porta/2-.1,v+s*(porta+porta/2-.2),H0+3.15),.5]);
   L.ped.push([...bu(u0+e,u1-e,v0+e,v1-e,H0-.4,H0+.04),.5]);/* o lajedo da nave */
   /* dentro: bancos em fila, o altar no fundo, sete velas */
   for(let k=0;k<9;k++)for(const s of[-1,1])L.mad.push([...bu(u0+8+k*4.4,u0+8.5+k*4.4,v+s*1.8,v+s*(hv-2),H0+.4,H0+.5),.55],[...bu(u0+8.9+k*4.4,u0+9.05+k*4.4,v+s*1.8,v+s*(hv-2),H0+.5,H0+1.3),.55]);
   L.ped.push([...bu(u1-6,u1-3.6,v-3,v+3,H0,H0+1.1),.85],[...bu(u1-7,u1-1.2,v-5,v+5,H0-.2,H0+.25),.7]);
   for(let k=0;k<7;k++)L.jan.push([caixa(.08,.5,.08),base(u1-4.8,v-2.4+k*.8,H0+1.35),1]);}
  /* a torre: quadrada, o campanário aberto e a agulha; o sino rachado à vista */
  let sinoM=null;
  {const t=TORRE,B=base(t.u,t.v,H0,ang(-1,0)),l=t.l,hb=t.h-12;
   L.ped.push([caixa(l,hb,l),em(B,0,hb/2-.6,0),.66]);
   for(const[x,z]of[[-1,-1],[-1,1],[1,-1],[1,1]])L.ped.push([caixa(1.4,6,1.4),em(B,x*(l/2-.7),hb+3,z*(l/2-.7)),.7]);
   L.ped.push([caixa(l+.6,.8,l+.6),em(B,0,hb+6.4,0),.72]);
   L.ard.push([new THREE.ConeGeometry(l*.72,t.h-hb-6.4+8,4,1),em(B,0,hb+6.8+(t.h-hb-6.4+8)/2,0,0,Math.PI/4),1]);
   for(let y=6;y<hb-4;y+=6)L.preto.push([caixa(.6,1.8,.08),em(B,0,y,l/2+.02),1]);
   sinoM=new THREE.Mesh(new THREE.LatheGeometry([[.03,1.9],[.55,1.85],[.9,1.5],[1.0,.8],[1.25,.15],[1.45,0],[1.3,-.03],[.9,.4],[0,1.8]].map(p=>new THREE.Vector2(p[0],p[1])),20),bronzeM);
   sinoM.applyMatrix4(em(B,0,hb+1.4,0));raiz.add(sinoM);
   /* a racha: uma lasca escura de cima a baixo */
   L.preto.push([caixa(.08,1.6,.06),em(B,.55,hb+2.2,-.85,0,0,.25),1]);}
  /* ================= O CEMITÉRIO ================= */
  {const{u0,u1,v0,v1,porta:p}=CEM;
   for(const q of[[u0,u1,v0-.35,v0+.35],[u0-.35,u0+.35,v0,v1],[u1-.35,u1+.35,v0,v1],[u0,p.u-p.l,v1-.35,v1+.35],[p.u+p.l,u1,v1-.35,v1+.35]])L.ped.push([...bu(...q,H0-1.6,H0+.9),.55]);
   for(const s of[-1,1])L.ped.push([...bu(p.u+s*p.l-.4,p.u+s*p.l+.4,v1-.4,v1+.4,H0-1.6,H0+2.2),.6]);
   /* fileiras: as de perto são pedra, as do fundo são pau, e as últimas, cruz dupla */
   let n=0;for(let v=v1-4;v>v0+2;v-=3.1)for(let u=u0+3;u<u1-2;u+=2.4+r_(0,.8)){if(Math.abs(u-p.u)<2.2&&v>v1-30)continue;if(R()<.12)continue;
     const t=(v1-v)/(v1-v0),y=H0-1.2*ss(v1+4,v1-4,v),B=base(u,v,y,ang(-1,0)+r_(-.12,.12)),inc=r_(-.1,.1);n++;
     if(t<.45&&R()<.75){const hh=r_(.7,1.3);L.ped.push([caixa(.9,hh,.22),em(B,0,hh/2-.1,0,inc,0,r_(-.06,.06)),r_(.5,.75)]);}
     else{const hh=r_(1.1,1.6),dup=t>.75&&R()<.6;L.mad.push([caixa(.12,hh,.12),em(B,0,hh/2-.1,0,inc,0,0),.45],[caixa(.6,.1,.1),em(B,0,hh*.72,0,inc,0,0),.45]);if(dup)L.mad.push([caixa(.45,.1,.1),em(B,0,hh*.52,0,inc,0,0),.45]);}
     L.terra.push([caixa(.9,.12,1.8),em(B,0,0,.9),.7]);}
   D.covas=n;}
  /* ================= JUNTAR ================= */
  for(const[k,m]of[['ped',pedM],['ard',ardM],['mad',madF],['terra',terraM],['jan',janM],['vit',vitM],['bro',bronzeM],['preto',pretoM]])if(L[k].length){const o=V8.junta(L[k],m,'derradeira');scene.remove(o);o.userData.keep=true;raiz.add(o);}
  const luzD=new THREE.PointLight(0xffb060,0,14,1.6);raiz.add(luzD);
  const luzI=new THREE.PointLight(0xffc27a,0,40,1.4);{const[x,z]=mundo(IG.u+IG.hu-6,IG.v);luzI.position.set(x,H0+4,z);}raiz.add(luzI);
  /* ================= A CASA DE RECEBER ================= */
  {const c=RECEBE,[x,z]=mundo(c.u,c.v),sis={trocarMoeda:(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.'};/* 89h carrega depois: pega na hora */D.receber=c;
   addInteract('vila',x,z,3.4,'Pedir curativo',()=>{if(D.curou===(gameDay||1))return flashPrompt('Já curaram você hoje. Amanhã, se voltar.');D.curou=gameDay||1;player.hp=player.maxHp;showDialogue('A Casa de Receber','Lavam a ferida com água de chuva e amarram com pano limpo. Não perguntam de onde você vem, só se é a primeira vez. «Da segunda em diante, a gente anota.»');},{cond:()=>D.dentro===c});
   {addInteract('vila',x,z,3.4,'Trocar cobre por almas',()=>flashPrompt(sis.trocarMoeda('alma',3,true)),{cond:()=>D.dentro===c});
     addInteract('vila',x,z,3.4,'Trocar as almas',()=>flashPrompt(sis.trocarMoeda('alma',player.moedas.alma||0,false)),{cond:()=>D.dentro===c&&(player.moedas.alma||0)>0});}}
  {const[x,z]=mundo(IG.u+IG.hu-5,IG.v);addInteract('vila',x,z,3.2,'Pedir a bênção',()=>{if(D.bencao===(gameDay||1))return flashPrompt('A bênção é uma por dia.');D.bencao=gameDay||1;showDialogue('O altar','Não tem padre. Quem abençoa é quem está de pé, e hoje é você que está. Alguém atrás põe a mão no seu ombro e diz o seu nome, certo, sem nunca ter ouvido.');V8.lembra&&V8.lembra('custodia','recebeu a bênção de pé',1);},{cond:()=>{const[u,v]=local(player.pos.x,player.pos.z);return u>IG.u&&Math.abs(v-IG.v)<IG.hv;}});}
  {const[x,z]=mundo(ADRO.u,ADRO.v);addInteract('vila',x,z,3.4,'Ler o cruzeiro',()=>showDialogue('O cruzeiro','No pé da cruz: «Saímos juntos. Chegamos aqui. Daqui ninguém passou.» Embaixo, mais recente, a giz: «A porta fica aberta. Para todos.» E alguém sublinhou «todos» duas vezes.'));}
  /* ================= TEMPO ================= */
  let tt=0,horaV=-1;const sino=[];
  const toca=(n,dois)=>{for(let k=0;k<n;k++)sino.push([k*2.2,0],[k*2.2+.35,1]);if(dois)sino.push([n*2.2+3,0],[n*2.2+5.2,0]);};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-D.F.x,p.z-D.F.z),on=player.zone==='vila'&&d<1500;raiz.visible=on;if(!on)return;tt+=dt;
    const h=dayCycle.hour;
    {let q=null;const[u,v]=local(p.x,p.z);for(const c of dentro)if(Math.abs(u-c.u)<c.ih[0]-.1&&Math.abs(v-c.v)<c.ih[1]-.1)q=c;D.dentro=q;
     if(q){const[x,z]=mundo(q.u,q.v);luzD.position.set(x,H0+2.6,z);luzD.intensity=3.6+.3*Math.sin(tt*7);}else luzD.intensity=0;}
    const esc=ss(.25,.75,dayCycle.darkness);janM.emissiveIntensity=esc*1.4;vitM.emissiveIntensity=.15+esc*1.1;luzI.intensity=1.2+esc*3;
    if(sinoM)sinoM.rotation.x=Math.sin(tt*2.4)*.12*Math.min(1,sino.length);
    /* o ângelus: seis, doze e dezoito; à meia-noite, ninguém toca, e ele bate duas vezes */
    const hi=Math.floor(h);if(horaV<0)horaV=hi;if(hi!==horaV){horaV=hi;if(d<1100){if(hi===6||hi===12||hi===18)toca(3);else if(hi===0&&!(D.cripta&&(D.cripta.fim||D.cripta.recebeu)))toca(0,true);/* até alguém resolver o Ambrósio (88o) */}}
    for(let i=sino.length-1;i>=0;i--){sino[i][0]-=dt;if(sino[i][0]<=0){const k=sino[i][1];sino.splice(i,1);const f=Math.max(.06,1-d/1100);bellTone(k?117:110,3,.3*f);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),derradeira:{curou:D.curou||0,bencao:D.bencao||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);const q=dd&&dd.derradeira||{};D.curou=+q.curou||0;D.bencao=+q.bencao||0;};
}
