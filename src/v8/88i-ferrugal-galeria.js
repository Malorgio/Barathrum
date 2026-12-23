/* ---------- V8.42c — FERRUGAL: A MINA E O TURNO PERDIDO ----------
   Atrás da grade da plataforma, a galeria escorada desce até a câmara da roda e o salão do veio.
   No fim do ramal, o quinto turno ainda bate: três, pausa, três. O que esperam é que alguém risque
   a saída deles no quadro. Antes, porém, eles defendem o turno.
   A mina é zona própria, sob a encosta, assada da prévia (assar.html?cena=fundo). O campo GRADE é
   posto por ferramentas/ferrugal.py. */
{
  const {ss}=V8,C=V8.ferrugal,{mundo,LUG,ang}=C,hyp=Math.hypot,NOME='O Turno Perdido',ID='turnoPerdido';
  const Z='minaferrugal',cx=1500,cz=-150,fy=-60,GRADE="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";
  ZONES[Z]={name:'A Mina de Ferrugal',sub:'o quinto turno não subiu',fy,cx,cz};wallsByZone[Z]=[];
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy:_f(zone,x,z);};}
  const lo=(x,z)=>[cz-z,x-cx],mu=(u,v)=>[cx+v,cz-u];/* u entra na serra, v vai para a direita */
  const CAM={u0:77,u1:99,v0:46,v1:66,u:88,v:56};
  const campo=C.campoDe(GRADE,580,460,-6,-22);
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!==Z)return;const q=campo.bate(...lo(pos.x,pos.z),r);if(q){const w=mu(...q);pos.x=w[0];pos.z=w[1];}};}
  /* a câmera não entra na rocha */(V8.camZ=V8.camZ||{})[Z]=(x,z)=>!!campo.bate(...lo(x,z),.22);
  /* ================= A MINA ================= */
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.position.set(cx,fy,cz);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);
  const U=C.novoU(0);U.rel.value=2.4;U.luz.value=1.1;U.noite.value=1;let O=null,fase=0;
  const monta=()=>{if(fase)return C.minaPronta;fase=1;return C.minaPronta=(async()=>{await C.monta();const A=await __pacote('ferrugal-mina');if(!C.FT['pedra-c'])throw Error('sem fotos');O=await C.abre(A.obra,C.materiais(U,5.2),raiz);})().catch(e=>{console.error('Mina de Ferrugal',e);fase=0;});};
  V8.obras.push({zona:Z,perto:()=>true,monta:()=>monta(),pronta:()=>!!O||!!C.erro});/* a passagem espera por ela, também em Continuar */
  const luzes=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffa858,0,14,1.5);l.userData.keep=true;raiz.add(l);return l;});
  /* o quadro da câmara: o mesmo da Casa do Turno, com a sétima fila aberta */
  const qT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#111312';g.fillRect(0,0,512,256);g.strokeStyle='rgba(225,220,205,.8)';g.lineWidth=2.4;
    for(let k=0;k<5;k++){const x0=80+k*80;for(let j=0;j<4;j++){g.beginPath();g.moveTo(x0+j*11,100);g.lineTo(x0+j*11+2,140);g.stroke();}}const t=new THREE.CanvasTexture(c);t.userData={c,g};return t;})();
  const risca=()=>{const{g}=qT.userData;g.beginPath();g.moveTo(74,136);g.lineTo(470,104);g.lineWidth=3;g.stroke();qT.needsUpdate=true;};
  const QD=[88,64.2];/* onde fica o quadro */
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.6),new THREE.MeshStandardMaterial({map:qT,roughness:.9}));m.position.set(QD[1]+.75,1.9,-QD[0]);m.rotation.y=-Math.PI/2;raiz.add(m);}
  /* ================= ENTRAR E SAIR ================= */
  const entra=async()=>{flashPrompt('A grade range. Lá dentro, a corrente de ar puxa a chama para o fundo.');await monta();if(!O||player.dead||player.zone!=='vila')return;const[x,z]=mu(2.4,0);teleport(Z,x,z,Math.PI);};
  const sai=()=>{const[x,z]=mundo(...LUG.mina);teleport('vila',x,z,ang(-1,0));};
  /* ================= ESTADO ================= */
  const A=C.turno={fase:0,e:null,mais:[],fim:0,riscou:0,cd:0};Object.assign(C,{mina:{Z,mu,lo,campo,raiz,monta,quadro:qT,CAM,fy,cx,cz},minaU:U});/* a câmara de Gundar (88i4) sai daqui */
  const naCamara=()=>{if(player.zone!==Z)return false;const[u,v]=lo(player.pos.x,player.pos.z);return u>CAM.u0&&u<CAM.u1&&v>CAM.v0&&v<CAM.v1;};
  const tira=e=>{if(!e)return;e.dead=true;e.gone=true;scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);};
  const some=m=>{tira(A.e);A.mais.forEach(tira);A.e=null;A.mais=[];A.fase=0;A.cd=20;const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(m)flashPrompt(m);};
  const mineiro=(u,v,o={})=>{const[x,z]=mu(u,v);const e=makeEnemy(Z,x,z,{hp:150,dmg:15,speed:2.4,aggro:40,souls:260,name:'Mineiro do quinto turno',scale:1.02,armor:0x2a2824,cloth:0x2c2a26,...o});e.state='chase';e.alert=3;return e;};
  const fim=()=>{const e=A.e;A.e=null;A.fase=0;A.fim=gameDay||1;A.mais.forEach(tira);A.mais=[];if(e)setTimeout(()=>tira(e),2500);
    setTimeout(()=>showDialogue(NOME,'O capataz cai de joelhos com o martelo ainda na mão e bate no chão uma vez só. Os outros param no meio do golpe. Ninguém responde. No quadro, a sétima fila continua com quatro riscos, esperando o quinto.'),1200);
    V8.lembra&&V8.lembra('celina','o quinto turno parou de bater',3);V8.lembra&&V8.lembra('agostinho','o quinto turno parou de bater',2);V8.lembra&&V8.lembra('brigida','a galeria não responde mais',2);
    V8.espalha&&V8.espalha('Em Ferrugal, a galeria velha parou de responder ao martelo.','Dizem que alguém desceu na galeria de Ferrugal e calou o turno que ninguém escalou.');};
  const acorda=()=>{A.fase=1;
    A.e=mineiro(CAM.u,CAM.v1-5,{hp:820,dmg:27,speed:2.05,aggro:40,souls:2900,boss:true,bossId:ID,name:NOME,scale:1.3,armor:0x34302a,cloth:0x221f1c,onDeath:fim});
    A.mais=[mineiro(CAM.u-5,CAM.v1-6),mineiro(CAM.u+5,CAM.v1-6)];
    showDialogue(NOME,'Cinco lugares de trabalho, cinco bigornas frias. Três vultos se levantam delas no mesmo tempo, sem pressa, como quem ouviu o sino. O maior traz o martelo do capataz e a fila de riscos marcada a giz no braço.');bellTone(55,3,.4);camShake=Math.max(camShake,.4);};
  /* ================= INTERAÇÕES ================= */
  {const[x,z]=mundo(...LUG.mina);
   addInteract('vila',x,z,2.4,'Quebrar a corrente da grade',()=>{C.grade=true;monta();flashPrompt('O elo novo cede no terceiro golpe. Lá dentro, alguém para de bater.');bellTone(160,.5,.25);},{cond:()=>!C.grade});
   addInteract('vila',x,z,2.4,'Entrar na mina',entra,{cond:()=>C.grade});}
  {const[x,z]=mu(.6,0);addInteract(Z,x,z,2,'Sair para a plataforma',()=>{if(A.fase>0)return flashPrompt('O turno está entre você e a saída.');sai();});}
  {const[x,z]=mu(88,40);addInteract(Z,x,z,2.6,'Ouvir o fundo da galeria',()=>showDialogue('A galeria velha','Mais perto, o martelo não parece um homem só: três, pausa, três, e cada batida vem de um lugar. Os trilhos do vagonete entram no escuro e estão brilhando de uso.'),{cond:()=>!A.fim&&A.fase===0});}
  {const[x,z]=mu(QD[0],QD[1]-1.4);
   addInteract(Z,x,z,2.6,'Riscar o quinto',()=>{if(A.fase>0){flashPrompt('Não com eles de pé.');return;}
     if(!A.fim){flashPrompt('O giz está aqui, mas o turno ainda não terminou.');return;}if(A.riscou)return;A.riscou=1;
     risca();
     showDialogue('O quinto risco','Você risca por cima dos quatro, de baixo para cima, como no giz gasto da Casa do Turno. Na galeria, cinco pares de botas andam para a saída sem pisar em nada. Lá fora, o sino do Agostinho bate uma vez fora de hora.');
     flashPrompt('Pegou: Giz de osso.');if(typeof bellTone==='function')bellTone(110,2.6,.3);V8.lembra&&V8.lembra('celina','alguém riscou a saída do turno',4);},{cond:()=>naCamara()});}
  /* ================= TEMPO ================= */
  let tt=0,bate=0;const lc=new THREE.Vector3(),CF=()=>hyp(player.pos.x-C.F.x,player.pos.z-C.F.z);
  /* quem carrega um jogo salvo dentro da mina espera por ela */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const em=player.zone===Z,d=em?0:player.zone==='vila'?CF():1e9;raiz.visible=em&&!!O;if(em&&!O&&!fase)monta();if(!em&&d>400){if(A.fase)some(null);return;}
    if(!em&&C.grade&&d<120&&V8.ferrugalPronta&&!fase)monta();tt+=dt;
    if(raiz.visible){U.t.value=tt;camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));U.cam.value.copy(lc);C.gira(O.G,tt);
      const L=O.H.luz.map(l=>[l,hyp(l[0]-lc.x,l[2]-lc.z)]).sort((a,b)=>a[1]-b[1]);luzes.forEach((q,i)=>{const l=L[i]&&L[i][0];if(!l)return;q.position.set(l[0],l[1],l[2]);q.distance=6+l[3]*2.6;q.intensity=(l[4]?16:13)*l[3]*(.94+.06*Math.sin(tt*8+l[0]));});}
    /* três, pausa, três: o ritmo que a cidade ouve, mais alto perto da câmara */
    if(!A.fim&&A.fase===0&&(em||d<200)){bate-=dt;if(bate<=0){const k=Math.floor(tt/.42)%8;bate=.42;if(k<3||k>3&&k<7){let f=.05;if(em){const[u,v]=lo(player.pos.x,player.pos.z);f=Math.max(.12,1-hyp(u-CAM.u,v-CAM.v)/110);}else f=Math.max(.05,.35-d/400);if(typeof noiseBurst==='function')noiseBurst(.07,900,.05*f);}}}
    if(A.cd>0)A.cd-=dt;
    if(!A.fim&&A.fase===0&&A.cd<=0&&O&&naCamara()){const[,v]=lo(player.pos.x,player.pos.z);if(v>CAM.v0+3)acorda();}
    if(A.fase>0){if(player.dead||!em){some(player.dead?null:'Atrás de você, as bigornas voltam a bater. O turno não sai da câmara.');return;}
      const e=A.e;if(e&&A.fase===1&&e.hp/e.maxHp<=.5){A.fase=2;A.mais.push(mineiro(86,46),mineiro(90,46));showDialogue(NOME,'O capataz bate o martelo na bigorna: três, pausa, três. Do túnel atrás de você chegam os outros dois do turno. Agora são cinco.');camShake=Math.max(camShake,.4);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),turnoPerdido:{fim:A.fim,riscou:A.riscou,grade:C.grade?1:0}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.turnoPerdido||{};A.fim=+q.fim||0;A.riscou=q.riscou?1:0;C.grade=!!q.grade;if(A.riscou)risca();if(A.fase)some(null);};
}
