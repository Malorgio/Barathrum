/* ---------- V8.24e — FERRUGAL: A GALERIA QUE RESPONDEU ----------
   Atrás da grade da laje, um túnel escorado sobe reto encosta adentro até a câmara
   onde o quinto turno ficou. Eles ainda batem: três, pausa, três. O que esperam é que
   alguém risque a saída deles no quadro. Antes, porém, eles defendem o turno. */
{
  const {clamp}=V8,C=V8.ferrugal,{GAL,LAJE,H0,mundo,local,UX,UZ}=C,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(4405),r_=(a,b)=>a+(b-a)*R();
  const RY=Math.atan2(-UX,-UZ),Y=H0+GAL.y,NOME='O Turno Perdido',ID='turnoPerdido';
  const B=(u,v,y,ry=0)=>{const[x,z]=mundo(u,v);return new THREE.Matrix4().makeRotationY(RY+ry).setPosition(x,y,z);};
  const cx=new Map(),caixa=(w,h,d)=>{const k=w+','+h+','+d;let g=cx.get(k);if(!g)cx.set(k,g=new THREE.BoxGeometry(w,h,d));return g;};
  const rocha=[],mad=[],fer=[],raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ---- o túnel: rocha dos lados e em cima, cambotas de madeira a cada 2 m ---- */
  {const L=GAL.u1-GAL.u0,um=(GAL.u0+GAL.u1)/2,m=GAL.m;
   for(const s of[-1,1])for(let u=GAL.u0;u<GAL.u1;u+=2.5){const hh=3.8+r_(-.2,.3);rocha.push([caixa(2.6,hh,.9+r_(0,.4)),B(u+1.25,GAL.gv+s*(m+.5),Y+hh/2-.2,Math.PI/2),r_(.25,.4)]);}
   for(let u=GAL.u0;u<GAL.u1;u+=2.5)rocha.push([caixa(2.6,1,2*m+2),B(u+1.25,GAL.gv,Y+3.7+r_(0,.3),Math.PI/2),r_(.22,.32)]);
   for(let u=GAL.u0+1;u<GAL.u1;u+=2){for(const s of[-1,1])mad.push([caixa(.24,3.1,.24),B(u,GAL.gv+s*(m-.1),Y+1.55),.45]);mad.push([caixa(.26,.26,2*m+.2),B(u,GAL.gv,Y+3.2,Math.PI/2),.42]);}
   /* os trilhos do vagonete seguem por dentro */for(const s of[-.55,.55])fer.push([caixa(.09,.1,L),B(um,GAL.gv+s,Y+.06),1]);}
  /* ---- a câmara ---- */
  {const cu=(GAL.c0+GAL.c1)/2,cv=(GAL.cv0+GAL.cv1)/2,wu=GAL.c1-GAL.c0,wv=GAL.cv1-GAL.cv0,h=7;
   for(let v=GAL.cv0;v<GAL.cv1;v+=2.4)rocha.push([caixa(2.6,h+1,1.4),B(GAL.c1+.6,v+1.2,Y+h/2),r_(.22,.36)]);
   for(const[vv,s]of[[GAL.cv0-.6,1],[GAL.cv1+.6,1]])for(let u=GAL.c0;u<GAL.c1+1;u+=2.4)rocha.push([caixa(1.4,h+1,2.6),B(u+1.2,vv,Y+h/2),r_(.22,.36)]);
   for(let v=GAL.cv0;v<GAL.cv1;v+=2.4)if(Math.abs(v+1.2-GAL.gv)>GAL.m+.6)rocha.push([caixa(1.4,h+1,2.6),B(GAL.c0-.6,v+1.2,Y+h/2,Math.PI/2),r_(.22,.36)]);
   rocha.push([caixa(wv+3,1.2,wu+3),B(cu,cv,Y+h+.4),.2]);
   for(let u=GAL.c0+2;u<GAL.c1-1;u+=4)mad.push([caixa(.3,.3,wv),B(u,cv,Y+h-.3,Math.PI/2),.4]);
   for(const[u,v]of[[GAL.c0+3,GAL.cv0+3],[GAL.c1-3,GAL.cv0+3],[GAL.c0+3,GAL.cv1-3],[GAL.c1-3,GAL.cv1-3]])mad.push([caixa(.36,h,.36),B(u,v,Y+h/2),.4]);
   /* bigornas velhas e picaretas largadas: cinco lugares de trabalho */
   for(let k=0;k<5;k++){const u=GAL.c0+5+k*3,v=GAL.cv0+2.2;fer.push([caixa(.5,.6,.5),B(u,v,Y+.3),1],[caixa(1,.22,.36),B(u,v,Y+.71),1]);mad.push([caixa(.06,1,.06),B(u+.7,v+.4,Y+.5,0),.5]);}}
  /* chão de rocha batida, do túnel e da câmara; e a frente de cantaria na boca */
  {const um=(GAL.u0+GAL.u1)/2,L=GAL.u1-GAL.u0+1;rocha.push([caixa(2*GAL.m+1.2,.5,L),B(um+.5,GAL.gv,Y-.24),.3]);
   const cu=(GAL.c0+GAL.c1)/2,cv=(GAL.cv0+GAL.cv1)/2;rocha.push([caixa(GAL.cv1-GAL.cv0+1,.5,GAL.c1-GAL.c0+1),B(cu,cv,Y-.24),.28]);
   const fu=LAJE.u1+.35,hf=8;for(const[a,b]of[[LAJE.v0-1,GAL.gv-GAL.m-.2],[GAL.gv+GAL.m+.2,LAJE.v1+1]])rocha.push([caixa(b-a,hf,.8),B(fu,(a+b)/2,Y+hf/2-.3),.5]);
   rocha.push([caixa(2*GAL.m+.4,hf-3.6,.8),B(fu,GAL.gv,Y+3.6+(hf-3.6)/2-.3),.5]);}
  const jr=V8.junta(rocha,V8.rockM,'galeria');scene.remove(jr);raiz.add(jr);const jm=V8.junta(mad,V8.oficina.madF,'galeria');scene.remove(jm);raiz.add(jm);
  const ferM=new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.6,metalness:.8});const jf=V8.junta(fer,ferM,'galeria');scene.remove(jf);raiz.add(jf);
  /* ---- o quadro da câmara: o mesmo da Casa do Turno, com a sétima fila aberta ---- */
  const qT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#111312';g.fillRect(0,0,512,256);g.strokeStyle='rgba(225,220,205,.8)';g.lineWidth=2.4;
    for(let k=0;k<5;k++){const x0=80+k*80;for(let j=0;j<4;j++){g.beginPath();g.moveTo(x0+j*11,100);g.lineTo(x0+j*11+2,140);g.stroke();}}const t=new THREE.CanvasTexture(c);t.userData={c,g};return t;})();
  const quadro=new THREE.Mesh(new THREE.PlaneGeometry(4,2),new THREE.MeshStandardMaterial({map:qT,roughness:.9}));quadro.applyMatrix4(B(GAL.c1-.3,(GAL.cv0+GAL.cv1)/2,Y+2.2));raiz.add(quadro);
  /* ---- a grade: abre quando a corrente cede ---- */
  const grade=new THREE.Group();{const gl=[];for(let k=-6;k<=6;k++)gl.push([caixa(.05,3.1,.05),new THREE.Matrix4().makeTranslation(k*.25+1.5,1.55,0),1]);for(const y of[.5,1.6,2.7])gl.push([caixa(3.1,.07,.05),new THREE.Matrix4().makeTranslation(1.5,y,0),1]);const m=V8.junta(gl,ferM,'grade');scene.remove(m);grade.add(m);}
  {const[x,z]=mundo(LAJE.u1-.75,GAL.gv-1.5);grade.position.set(x,Y,z);grade.rotation.y=RY-Math.PI/2;raiz.add(grade);}
  /* ---- luz: uma lamparina que só acende quando você está lá dentro ---- */
  const luz=new THREE.PointLight(0xffa050,0,26,1.5);{const[x,z]=mundo(GAL.c0+4,(GAL.cv0+GAL.cv1)/2);luz.position.set(x,Y+5,z);}raiz.add(luz);
  /* ================= ESTADO ================= */
  const A=C.turno={fase:0,e:null,mais:[],fim:0,riscou:0,cd:0};
  const naCamara=()=>{const[u,v]=local(player.pos.x,player.pos.z);return u>GAL.c0+1&&u<GAL.c1&&v>GAL.cv0&&v<GAL.cv1&&(C.yJ??0)>Y-3;};
  const naGaleria=()=>{const[u,v]=local(player.pos.x,player.pos.z);return C.naGal(u,v,.5)&&u>LAJE.u1-.5&&(C.yJ??0)>Y-3;};
  const tira=e=>{if(!e)return;e.dead=true;e.gone=true;scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);};
  const some=m=>{tira(A.e);A.mais.forEach(tira);A.e=null;A.mais=[];A.fase=0;A.cd=20;const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(m)flashPrompt(m);};
  const mineiro=(u,v,o={})=>{const[x,z]=mundo(u,v);const e=makeEnemy('vila',x,z,{hp:150,dmg:15,speed:2.4,aggro:40,souls:260,name:'Mineiro do quinto turno',scale:1.02,armor:0x2a2824,cloth:0x2c2a26,...o});e.state='chase';e.alert=3;return e;};
  const fim=()=>{const e=A.e;A.e=null;A.fase=0;A.fim=gameDay||1;A.mais.forEach(tira);A.mais=[];if(e)setTimeout(()=>tira(e),2500);
    setTimeout(()=>showDialogue(NOME,'O capataz cai de joelhos com o martelo ainda na mão e bate no chão uma vez só. Os outros param no meio do golpe. Ninguém responde. No quadro, a sétima fila continua com quatro riscos, esperando o quinto.'),1200);
    V8.lembra&&V8.lembra('celina','o quinto turno parou de bater',3);V8.lembra&&V8.lembra('agostinho','o quinto turno parou de bater',2);V8.lembra&&V8.lembra('brigida','a galeria não responde mais',2);
    V8.espalha&&V8.espalha('Em Ferrugal, a galeria velha parou de responder ao martelo.','Dizem que alguém desceu na galeria de Ferrugal e calou o turno que ninguém escalou.');};
  const acorda=()=>{A.fase=1;const cv=(GAL.cv0+GAL.cv1)/2;
    A.e=mineiro(GAL.c1-3,cv,{hp:820,dmg:27,speed:2.05,aggro:40,souls:2900,boss:true,bossId:ID,name:NOME,scale:1.3,armor:0x34302a,cloth:0x221f1c,onDeath:fim});
    A.mais=[mineiro(GAL.c1-4,cv-5),mineiro(GAL.c1-4,cv+5)];
    showDialogue(NOME,'Cinco lugares de trabalho, cinco bigornas frias. Três vultos se levantam delas no mesmo tempo, sem pressa, como quem ouviu o sino. O maior traz o martelo do capataz e a fila de riscos marcada a giz no braço.');bellTone(55,3,.4);camShake=Math.max(camShake,.4);};
  /* ================= INTERAÇÕES ================= */
  {const[x,z]=mundo(LAJE.u1-1.6,GAL.gv);
   addInteract('vila',x,z,2.2,'Quebrar a corrente da grade',()=>{C.grade=true;flashPrompt('O elo novo cede no terceiro golpe. Lá dentro, alguém para de bater.');bellTone(160,.5,.25);},{cond:()=>!C.grade&&(C.yJ??0)>Y-3});
   addInteract('vila',x,z,2.2,'A galeria que respondeu',()=>showDialogue('A galeria velha','A grade aberta range com a corrente. Lá dentro, longe, o martelo voltou: três, pausa, três. Os trilhos do vagonete entram no escuro e estão brilhando de uso.'),{cond:()=>C.grade&&!A.fim&&(C.yJ??0)>Y-3});}
  {const[x,z]=mundo(GAL.c1-1.6,(GAL.cv0+GAL.cv1)/2);
   addInteract('vila',x,z,2.4,'Riscar o quinto',()=>{if(A.fase>0){flashPrompt('Não com eles de pé.');return;}
     if(!A.fim){flashPrompt('O giz está aqui, mas o turno ainda não terminou.');return;}if(A.riscou)return;A.riscou=1;
     const{g}=qT.userData.c?qT.userData:{g:null};if(g){g.beginPath();g.moveTo(74,136);g.lineTo(470,104);g.lineWidth=3;g.stroke();qT.needsUpdate=true;}
     showDialogue('O quinto risco','Você risca por cima dos quatro, de baixo para cima, como no giz gasto da Casa do Turno. Na galeria, cinco pares de botas andam para a saída sem pisar em nada. Lá fora, o sino do Agostinho bate uma vez fora de hora.');
     flashPrompt('Pegou: Giz de osso.');if(typeof bellTone==='function')bellTone(110,2.6,.3);V8.lembra&&V8.lembra('celina','alguém riscou a saída do turno',4);},{cond:()=>naCamara()});}
  /* ================= TEMPO ================= */
  let tt=0,bate=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-C.F.x,p.z-C.F.z),on=player.zone==='vila'&&d<400;raiz.visible=on;if(!on){if(A.fase)some(null);return;}tt+=dt;
    grade.rotation.y+=((RY-Math.PI/2+(C.grade?-1.7:0))-grade.rotation.y)*Math.min(1,dt*1.5);
    const gal=naGaleria();luz.intensity=gal?5.2+.5*Math.sin(tt*7):0;
    /* três, pausa, três: o ritmo que a cidade ouve, mais alto perto da laje */
    if(!A.fim&&A.fase===0&&d<200){bate-=dt;if(bate<=0){const k=Math.floor(tt/.42)%8;bate=.42;if(k<3||k>3&&k<7){const[u]=local(p.x,p.z),f=gal?1:Math.max(.05,1-Math.abs(u-GAL.c0)/170);if(typeof noiseBurst==='function')noiseBurst(.07,900,.05*f);}}}
    if(A.cd>0)A.cd-=dt;
    if(!A.fim&&A.fase===0&&A.cd<=0&&naCamara()){const[u]=local(p.x,p.z);if(u>GAL.c0+4)acorda();}
    if(A.fase>0){if(player.dead||!gal){some(player.dead?null:'Atrás de você, as bigornas voltam a bater. O turno não sai da câmara.');return;}
      const e=A.e;if(e&&A.fase===1&&e.hp/e.maxHp<=.5){A.fase=2;const cv=(GAL.cv0+GAL.cv1)/2;A.mais.push(mineiro(GAL.c0+3,cv-6),mineiro(GAL.c0+3,cv+6));showDialogue(NOME,'O capataz bate o martelo na bigorna: três, pausa, três. Do túnel atrás de você chegam os outros dois do turno. Agora são cinco.');camShake=Math.max(camShake,.4);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),turnoPerdido:{fim:A.fim,riscou:A.riscou,grade:C.grade?1:0}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.turnoPerdido||{};A.fim=+q.fim||0;A.riscou=q.riscou?1:0;C.grade=!!q.grade;if(A.fase)some(null);};
}
