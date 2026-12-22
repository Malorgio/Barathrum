/* ---------- V8.25d — AURELIA: O PORÃO DOS CONTRATOS ----------
   Atrás da mesa dos sete, uma porta com a sétima fechadura, que não tem chave: tem cera.
   Embaixo, as estantes dos contratos da cidade, o relógio que conta para trás e a mesa
   de baixo, com a cadeira do sétimo. O contrato maior pede uma assinatura no lugar dele.
   Quem assina herda a cadeira e a dívida; quem quebra o selo acorda quem a guarda.
   O porão é zona própria, 16 m abaixo do chão, como a cripta e a masmorra. */
{
  const S=V8.aurelia,{H0,SELO,mundo,local,ang,CHAF,M}=S,hyp=Math.hypot,NOME='O Sétimo Selo',ID='setimoSelo';
  const Z='porao',cx=1210,cz=-256,fy=-16,W=26,D=18,HH=5.6;
  ZONES[Z]={name:'O Porão dos Contratos',sub:'ler é aceitar',fy,cx,cz};wallsByZone[Z]=[];
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy:_f(zone,x,z);};}
  /* ================= A BASÍLICA DE AURELIA POR DENTRO ================= */
  const madM=woodD,panoM=new THREE.MeshStandardMaterial({color:0x5a5c62,roughness:1});
  const cera=new THREE.MeshStandardMaterial({color:0x7a1612,roughness:.35,emissive:0x2a0402,emissiveIntensity:.4});
  const papel=new THREE.MeshStandardMaterial({color:0xcfc6ad,roughness:.95});
  const vb=(u,v,y,w,h,d,mat,ry=0)=>{const[x,z]=mundo(u,v);const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.rotation.y=ang(-1,0)+ry;m.castShadow=m.receiveShadow=true;m.userData.keep=true;scene.add(m);return m;};
  {const u0=SELO.u-2,v0=0;vb(u0,v0,H0+.82,1.4,.12,7.4,madM);for(const s of[-1,1])for(const e of[-3.2,3.2])vb(u0+e,v0+s*.55,H0+.41,.12,.82,.12,madM);
   /* sete cadeiras: três de cada lado e a do sétimo na cabeceira, coberta de pano cinza */
   for(let k=0;k<6;k++){const s=k<3?-1:1,e=-2.4+(k%3)*2.4;vb(u0+e,v0+s*1.25,H0+.46,.55,.06,.55,madM);vb(u0+e,v0+s*1.5,H0+.95,.07,1,.55,madM);}
   vb(u0+4.4,v0,H0+.5,.7,1,.7,panoM);vb(u0+4.75,v0,H0+1.3,.75,1.5,.1,panoM);
   for(let k=0;k<7;k++)vb(u0-2.7+k*.9,v0+(k%2?.3:-.3),H0+.93,.4,.1,.3,papel);
   /* a porta do fundo, com a cera no lugar da fechadura */
   vb(SELO.u+SELO.hu-.36,0,H0+1.3,1.6,2.6,.12,madM);vb(SELO.u+SELO.hu-.46,.35,H0+1.25,.22,.22,.08,cera);}
  /* ================= O PORÃO ================= */
  ibox(Z,W,.4,D,cx,fy-.2,cz,stoneD);ibox(Z,W,.4,D,cx,fy+HH+.2,cz,stoneD);
  wallSeg(Z,cx,cz-D/2,W,.8,HH,stoneD);wallSeg(Z,cx,cz+D/2,W,.8,HH,stoneD);wallSeg(Z,cx-W/2,cz,.8,D,HH,stoneD);wallSeg(Z,cx+W/2,cz,.8,D,HH,stoneD);
  /* estantes dos contratos, encostadas nas paredes compridas */
  for(const s of[-1,1])for(let k=0;k<6;k++){const x=cx-9+k*3.6,z=cz+s*(D/2-.9);ibox(Z,2.8,3.6,.7,x,fy+1.8,z,woodD);for(let j=0;j<4;j++)ibox(Z,2.5,.32,.5,x,fy+.55+j*.85,z-s*.06,papel);propCollider(Z,x,z,2.8,.8);}
  /* a mesa de baixo: sete lugares, o do sétimo na cabeceira, de frente para o selo */
  ibox(Z,9,.14,1.6,cx+1,fy+.86,cz,woodD);propCollider(Z,cx+1,cz,9,1.7);for(const e of[-4,4])for(const s of[-.6,.6])ibox(Z,.14,.86,.14,cx+1+e,fy+.43,cz+s,woodD);
  for(let k=0;k<6;k++){const s=k<3?-1:1,x=cx-2+(k%3)*3;ibox(Z,.55,.06,.55,x,fy+.48,cz+s*1.3,woodD);ibox(Z,.55,1.1,.07,x,fy+1.05,cz+s*1.58,woodD);}
  ibox(Z,.8,.08,.8,cx+6.3,fy+.55,cz,woodD);ibox(Z,.08,2.2,.9,cx+6.75,fy+1.6,cz,woodD);
  const contrato=ibox(Z,1.1,.03,.8,cx+4.6,fy+.95,cz,papel);
  /* o selo grande na parede do fundo e o relógio que conta para trás */
  const selo=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.18,32),cera);selo.rotation.z=Math.PI/2;selo.position.set(cx+W/2-.5,fy+2.9,cz);scene.add(selo);
  const mostr=new THREE.Mesh(new THREE.CircleGeometry(.9,24),papel);mostr.position.set(cx+4,fy+3.4,cz-D/2+.45);scene.add(mostr);
  const pont=new THREE.Mesh(new THREE.BoxGeometry(.07,.75,.03).translate(0,.3,0),new THREE.MeshStandardMaterial({color:0x111111}));pont.position.set(cx+4,fy+3.4,cz-D/2+.5);scene.add(pont);
  /* a escada por onde se desce */
  for(let k=0;k<5;k++)ibox(Z,.9,.3,2.4,cx-W/2+.9+k*.9,fy+2.6-k*.5,cz-6,stoneD);propCollider(Z,cx-W/2+2.6,cz-6,4.6,2.6);
  torchAt(Z,cx-8,cz-D/2+1.2);torchAt(Z,cx+2,cz+D/2-1.2);torchAt(Z,cx+9,cz-D/2+1.2);candleCluster(Z,cx+6.3,cz+1.4,5);
  lorePlaque(Z,cx-10.5,cz+3,'Gravado na pedra: «Os sete compram da névoa a água da cidade. Seis pagam em moeda. O sétimo paga em nome. Quando faltar o nome, paga a cidade.»');
  /* ================= DESCER E SUBIR ================= */
  const dentroBasilica=()=>{const[u,v]=local(player.pos.x,player.pos.z);return u>SELO.u+SELO.hu-3&&u<SELO.u+SELO.hu&&Math.abs(v)<2.4;};
  {const[x,z]=mundo(SELO.u+SELO.hu-1.3,0);addInteract('vila',x,z,2.2,'Quebrar a cera e descer ao porão',()=>{if(!A.desceu){A.desceu=1;flashPrompt('A cera está morna. Cede sob o polegar, como se esperasse.');}teleport(Z,cx-W/2+3.2,cz-2.8,Math.PI/2);},{cond:()=>S.dentro===SELO});}
  addInteract(Z,cx-W/2+2.2,cz-3.6,2.4,'Subir para a Basílica de Aurelia',()=>{if(A.fase>0)return flashPrompt('Eles cobram antes de você chegar na escada.');const[x,z]=mundo(SELO.u+SELO.hu-2.4,1.5);teleport('vila',x,z,ang(-1,0));});
  /* ================= ESTADO ================= */
  const A=S.porao={fase:0,e:null,mais:[],fim:0,assinou:0,desceu:0,cd:0};
  const tira=e=>{if(!e)return;e.dead=true;e.gone=true;scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);};
  const some=m=>{tira(A.e);A.mais.forEach(tira);A.e=null;A.mais=[];A.fase=0;A.cd=15;const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(m)flashPrompt(m);};
  const devedor=(x,z,o={})=>{const e=makeEnemy(Z,x,z,{hp:160,dmg:16,speed:2.3,aggro:40,souls:280,name:'Devedor de capa cinza',scale:1,armor:0x55585e,cloth:0x3a3c40,hood:true,...o});e.state='chase';e.alert=3;return e;};
  /* ================= A ÁGUA QUE VOLTA ================= */
  const agua=new THREE.Group();agua.visible=false;agua.userData.keep=true;scene.add(agua);
  {const am=new THREE.MeshStandardMaterial({color:0x2c4a58,roughness:.08,metalness:.3,transparent:true,opacity:.82});
   const[x,z]=mundo(CHAF.u,CHAF.v);const d=new THREE.Mesh(new THREE.CylinderGeometry(CHAF.r-.4,CHAF.r-.4,.04,8),am);d.position.set(x,H0+.78,z);d.rotation.y=ang(-1,0)+Math.PI/8;agua.add(d);
   const can=(a,l0,l1)=>{const du=Math.cos(a),dv=Math.sin(a),l=l1-l0,[px,pz]=mundo(CHAF.u+du*(l0+l/2),CHAF.v+dv*(l0+l/2));const m=new THREE.Mesh(new THREE.BoxGeometry(l,.02,.58),am);m.position.set(px,H0+.03,pz);
     const wx=UXv(du,dv);m.rotation.y=Math.atan2(-wx[1],wx[0]);agua.add(m);};
   const UXv=(du,dv)=>{const N=V8.nordeste,ux=N.UX,uz=N.UZ;return[ux*du-uz*dv,uz*du+ux*dv];};
   can(Math.PI,CHAF.r+.2,CHAF.u-M.u0-1.2);for(let k=1;k<7;k++){const a=Math.PI+k*2*Math.PI/7;can(a,CHAF.r+.2,CHAF.r+9+3*(k%2));}}
  /* ================= O FIM: QUEBRADO OU ASSINADO ================= */
  const fim=()=>{const e=A.e;A.e=null;A.fase=0;A.fim=gameDay||1;A.mais.forEach(tira);A.mais=[];if(e)setTimeout(()=>tira(e),2500);agua.visible=true;selo.visible=false;
    setTimeout(()=>showDialogue(NOME,'A capa cai vazia sobre a cadeira da cabeceira. Dentro dela só tem cera, que escorre pela mesa e apaga as letras do contrato, uma por uma, de baixo para cima. Lá em cima, longe, alguma coisa corre pela pedra: água, nas sete canaletas.'),1200);
    V8.lembra&&V8.lembra('eufemia','o sétimo selo foi quebrado e a cidade não tem mais seguro',4);V8.lembra&&V8.lembra('tobiasselo','a água voltou e a dívida sumiu do livro',4);V8.lembra&&V8.lembra('iris','a sétima canaleta agora leva água',3);
    V8.espalha&&V8.espalha('Em Aurelia, o chafariz seco voltou a correr.','Dizem que alguém desceu no porão dos contratos e quebrou o sétimo selo. A água voltou; os juros, ninguém sabe.');};
  const acorda=()=>{A.fase=1;selo.material.emissiveIntensity=1.4;
    A.e=devedor(cx+8,cz,{hp:900,dmg:26,speed:2.1,souls:3200,boss:true,bossId:ID,name:NOME,scale:1.35,armor:0x6a1410,cloth:0x2a0806,onDeath:fim});
    A.mais=[devedor(cx-2,cz-6),devedor(cx-2,cz+6)];
    showDialogue(NOME,'O selo da parede racha ao meio e a cera escorre até o chão. Da cadeira da cabeceira levanta-se alguém que não estava lá: capa vermelha, rosto liso como um disco sem sinal. Das estantes saem dois de capa cinza, com a dívida escrita nas mãos.');bellTone(70,3,.4);camShake=Math.max(camShake,.4);};
  addInteract(Z,cx+4.6,cz,2.2,'Ler o contrato da cidade',()=>showDialogue('O contrato da cidade','Sete parágrafos. Seis assinados com cunho de bronze. No sétimo: «O signatário abaixo assume a cadeira, o lucro e a dívida, e responde pela água da cidade perante a névoa.» A linha da assinatura está em branco, e a pena ao lado está molhada.'),{cond:()=>!A.fim&&!A.assinou&&A.fase===0});
  addInteract(Z,cx+5.2,cz+.8,2.2,'Assinar no lugar do sétimo',()=>{A.assinou=gameDay||1;player.moedas&&(player.moedas.credito=(player.moedas.credito||0)+40);typeof addKarma==='function'&&addKarma(-10,'Assinou no lugar do sétimo.');
    showDialogue('A assinatura','A tinta afunda no papel como em água. A cera da parede amolece e assume um sinal novo: o seu. Lá em cima, as seis cadeiras sabem antes de você subir. Quarenta créditos de Aurelia aparecem na sua bolsa. O chafariz continua seco.');
    V8.lembra&&V8.lembra('eufemia','assinou no lugar do sétimo',5);V8.lembra&&V8.lembra('tobiasselo','agora o sétimo tem nome',3);},{cond:()=>!A.fim&&!A.assinou&&A.fase===0});
  addInteract(Z,cx+W/2-1.6,cz,2.6,'Quebrar o sétimo selo',()=>{if(A.cd>0)return flashPrompt('A cera ainda está mole. Espere esfriar.');acorda();},{cond:()=>!A.fim&&!A.assinou&&A.fase===0});
  /* ================= TEMPO ================= */
  let tt=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tt+=dt;
    if(player.zone===Z){pont.rotation.z=tt*.05;/* conta para trás, devagar */selo.material.emissiveIntensity=A.fase?1.2+.4*Math.sin(tt*5):.4+.15*Math.sin(tt*.8);}
    if(A.cd>0)A.cd-=dt;
    if(A.fase>0){if(player.dead||player.zone!==Z){some(player.dead?null:'Atrás de você, a cera fecha de novo a fechadura.');selo.material.emissiveIntensity=.4;return;}
      const e=A.e;if(e&&A.fase===1&&e.hp/e.maxHp<=.5){A.fase=2;A.mais.push(devedor(cx-8,cz-4),devedor(cx-8,cz+4));showDialogue(NOME,'Ele bate com o punho na mesa, sete vezes. Das estantes descem mais dois, de capa igual, e você reconhece um deles: dorme no banco de fora.');camShake=Math.max(camShake,.4);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),aureliaPorao:{fim:A.fim,assinou:A.assinou,desceu:A.desceu}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.aureliaPorao||{};A.fim=+q.fim||0;A.assinou=+q.assinou||0;A.desceu=+q.desceu||0;agua.visible=!!A.fim;selo.visible=!A.fim;if(A.fase)some(null);};
}
