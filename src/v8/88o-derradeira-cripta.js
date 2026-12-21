/* ---------- V8.26d — DERRADEIRA: A CRIPTA DOS SINEIROS ----------
   Debaixo da torre do sino rachado dormem os sineiros da cidade, cada um num nicho com a
   corda que gastou. O último nicho está vazio: é do Ambrósio, que voltou duas vezes e na
   segunda não entrou na cidade, subiu direto para o campanário. De dia ele desce e espera.
   A cidade jurou abrir a porta para todo devolvido, e por isso não pode decidir por ele.
   Quem vem de fora decide: recebê-lo (levar a corda para a igreja e deixá-lo tocar a nota
   certa uma última vez) ou deitá-lo de vez. Zona própria, como o porão de Sete Selos. */
{
  const C=V8.derradeira,{H0,TORRE,IG,mundo,local,ang}=C,NOME='Ambrósio, o Sineiro que Voltou Duas Vezes',ID='ambrosio';
  const Z='criptaSino',cx=1280,cz=-256,fy=-16,W=12,D=30,HH=7;
  ZONES[Z]={name:'A Cripta dos Sineiros',sub:'aqui se escuta antes de tocar',fy,cx,cz};wallsByZone[Z]=[];
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy:_f(zone,x,z);};}
  const bronze=new THREE.MeshStandardMaterial({color:0x6e5530,roughness:.5,metalness:.8});
  const corda=new THREE.MeshStandardMaterial({color:0x8a7450,roughness:1});
  /* ================= A CRIPTA ================= */
  ibox(Z,W,.4,D,cx,fy-.2,cz,stoneD);ibox(Z,W,.4,D,cx,fy+HH+.2,cz,stoneD);
  wallSeg(Z,cx,cz-D/2,W,.8,HH,stoneD);wallSeg(Z,cx,cz+D/2,W,.8,HH,stoneD);wallSeg(Z,cx-W/2,cz,.8,D,HH,stoneD);wallSeg(Z,cx+W/2,cz,.8,D,HH,stoneD);
  /* sete nichos de cada lado, com a corda de cada sineiro pendurada; o último da esquerda, vazio */
  for(const s of[-1,1])for(let k=0;k<7;k++){const z=cz-11+k*3.4,x=cx+s*(W/2-.9);
    ibox(Z,1.2,2.2,2.4,x,fy+1.1,z,stoneD);propCollider(Z,x,z,1.4,2.6);
    if(!(s<0&&k===6)){ibox(Z,.9,.5,2,x,fy+2.45,z,woodD);const c=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.4,5),corda);c.position.set(x-s*.5,fy+4.1,z);scene.add(c);}}
  /* o sino velho, caído no fundo, rachado de cima a baixo */
  const sinoV=new THREE.Mesh(new THREE.LatheGeometry([[.03,1.9],[.55,1.85],[.9,1.5],[1,.8],[1.25,.15],[1.45,0],[1.3,-.03],[.9,.4],[0,1.8]].map(p=>new THREE.Vector2(p[0],p[1])),20),bronze);
  sinoV.position.set(cx,fy,cz+D/2-3.2);sinoV.rotation.z=.35;scene.add(sinoV);propCollider(Z,cx,cz+D/2-3.2,3.2,3.2);
  /* a escada que sobe para a base da torre */
  for(let k=0;k<6;k++)ibox(Z,3,.3,.9,cx,fy+3-k*.5,cz-D/2+.9+k*.9,stoneD);propCollider(Z,cx,cz-D/2+3,3.2,5.4);
  torchAt(Z,cx-3,cz-7);torchAt(Z,cx+3,cz+1);torchAt(Z,cx-3,cz+9);candleCluster(Z,cx-W/2+2,cz+9.3,4);
  lorePlaque(Z,cx+3.5,cz-9,'Riscado no reboco, letra de muitos: «Quem toca o sino escuta a cidade. Quem escuta demais, toca para o outro lado.» Embaixo, numa letra só: «Eu escutei. Eles responderam.»');
  /* ================= DESCER E SUBIR ================= */
  const A=C.cripta={fase:0,e:null,mais:[],fim:0,recebeu:0,desceu:0,cd:0};
  {const[x,z]=mundo(TORRE.u-TORRE.l/2-1.2,TORRE.v);
   addInteract('vila',x,z,2.4,'Descer à cripta dos sineiros',()=>{if(!A.desceu){A.desceu=1;flashPrompt('Uma escada estreita na base da torre. Lá de baixo vem o cheiro de cera e de terra molhada.');}teleport(Z,cx,cz-D/2+5.6,0);});}
  addInteract(Z,cx,cz-D/2+4.4,2.4,'Subir para a torre',()=>{if(A.fase>0)return flashPrompt('A corda passa na sua frente e fecha a escada.');const[x,z]=mundo(TORRE.u-TORRE.l/2-2.6,TORRE.v);teleport('vila',x,z,ang(-1,0));});
  /* ================= ELE ================= */
  const tira=e=>{if(!e)return;e.dead=true;e.gone=true;scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);};
  const some=m=>{tira(A.e);A.mais.forEach(tira);A.e=null;A.mais=[];A.fase=0;A.cd=15;const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(m)flashPrompt(m);};
  const errado=(x,z)=>{const e=makeEnemy(Z,x,z,{hp:170,dmg:17,speed:2.5,aggro:40,souls:300,name:'Devolvido errado',armor:0x4a4e52,cloth:0x2e3236,hood:true});e.state='chase';e.alert=3;return e;};
  /* parado no nicho vazio, de costas, até alguém decidir */
  const vulto=new THREE.Group();{const k=makeKnight(0x3a3630,0x1e1c18,0xffd98a,{hood:true});vulto.add(k.g);k.g.scale.setScalar(1.25);vulto.position.set(cx-W/2+2.2,fy,cz+9.4);vulto.rotation.y=-Math.PI/2;scene.add(vulto);}
  const fim=()=>{const e=A.e;A.e=null;A.fase=0;A.fim=gameDay||1;A.mais.forEach(tira);A.mais=[];if(e)setTimeout(()=>tira(e),2500);vulto.visible=false;
    setTimeout(()=>showDialogue('Ambrósio','Ele cai de joelhos e, pela primeira vez, fica quieto por dentro. A corda escorrega das mãos. Lá em cima, sem ninguém puxar, o sino rachado bate uma vez só, na nota errada de sempre, e para.'),1200);
    V8.lembra&&V8.lembra('custodia','deitou o Ambrósio na cripta; a porta continua aberta, mas agora com uma cova fechada',4);V8.lembra&&V8.lembra('dimas','o sino não bate mais duas vezes à meia-noite',4);V8.lembra&&V8.lembra('linocruz','a cruz dupla sem nome ganhou nome',3);
    V8.espalha&&V8.espalha('Em Derradeira, o sino parou de bater à meia-noite.','Dizem que alguém de fora desceu na cripta dos sineiros e deitou o Ambrósio. A porta da cidade continua aberta; a cova dele, não.');};
  const acorda=()=>{A.fase=1;vulto.visible=false;
    A.e=makeEnemy(Z,cx-W/2+2.4,cz+9.4,{hp:1000,dmg:27,speed:2.2,aggro:40,souls:3400,boss:true,bossId:ID,name:NOME,scale:1.3,armor:0x3a3630,cloth:0x1e1c18,hood:true,onDeath:fim});A.e.state='chase';A.e.alert=3;
    showDialogue('Ambrósio','Ele se vira devagar. O rosto é dele, mas a boca ficou aberta, como Berta costurou. «Você não é daqui. Então pode escolher. Eu também escolhi.» A corda nas mãos dele se estica sozinha, e o sino lá em cima bate duas vezes.');bellTone(110,3,.4);setTimeout(()=>bellTone(117,3,.4),2200);camShake=Math.max(camShake,.4);};
  addInteract(Z,cx-W/2+3.6,cz+9.4,2.4,'Falar com o vulto do nicho',()=>showDialogue('Ambrósio','De costas, sem se virar: «Voltei da primeira vez e toquei melhor. Da segunda, escutei o que responde do outro lado. Agora a nota certa está comigo, e o sino lá em cima só sabe a errada. Leve a minha corda para a igreja e me deixe tocar uma vez de pé. Ou me deite. A cidade não pode escolher. Você pode.»'),{cond:()=>!A.fim&&!A.recebeu&&A.fase===0});
  addInteract(Z,cx-W/2+3.2,cz+8,2.4,'Recebê-lo: levar a corda para a igreja',()=>{A.recebeu=gameDay||1;vulto.visible=false;typeof addKarma==='function'&&addKarma(8,'Recebeu o Ambrósio, como manda o pacto.');
    showDialogue('A nota certa','Ele sobe atrás de você, devagar, e a cidade abre caminho até a igreja sem uma palavra. Na nave, de pé no lugar da Inês, ele segura a corda que nenhum sino puxa e canta a nota. Uma vez. Todos que estão de pé choram. Depois ele senta, pela primeira vez, e não levanta mais. Desde essa noite, a névoa da Charneca chega mais perto da cidade. A porta continua aberta.');
    V8.lembra&&V8.lembra('inespe','recebeu o Ambrósio na igreja, de pé',5);V8.lembra&&V8.lembra('custodia','cumpriu o pacto por nós',5);V8.lembra&&V8.lembra('joaquim','levou a corda que eu não peguei',3);
    V8.espalha&&V8.espalha('Em Derradeira, um morto cantou de pé na missa.','Dizem que alguém de fora recebeu o sineiro que voltou duas vezes, como manda o pacto. O sino parou de bater à meia-noite; a névoa chegou mais perto.');},{cond:()=>!A.fim&&!A.recebeu&&A.fase===0});
  addInteract(Z,cx-W/2+3.2,cz+10.8,2.4,'Deitá-lo de vez',()=>{if(A.cd>0)return flashPrompt('Ele ainda está de costas. Espere.');acorda();},{cond:()=>!A.fim&&!A.recebeu&&A.fase===0});
  /* ================= TEMPO ================= */
  let tt=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tt+=dt;if(A.cd>0)A.cd-=dt;
    if(player.zone===Z&&!A.fase&&vulto.visible)vulto.position.y=fy+.03*Math.sin(tt*1.3);
    if(A.fase>0){if(player.dead||player.zone!==Z){some(player.dead?null:'Atrás de você, ele volta para o nicho e fica de costas de novo.');vulto.visible=!A.fim&&!A.recebeu;return;}
      const e=A.e;if(e&&A.fase===1&&e.hp/e.maxHp<=.5){A.fase=2;A.mais.push(errado(cx-3,cz-4),errado(cx+3,cz-4));
        showDialogue(NOME,'Ele puxa a corda com as duas mãos. O sino lá em cima bate a nota certa, só uma vez, e dos nichos de baixo saem dois de capa cinza com a terra ainda nos ombros. Voltaram errado; vieram porque ele chamou.');bellTone(98,4,.45);camShake=Math.max(camShake,.45);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),derradeiraCripta:{fim:A.fim,recebeu:A.recebeu,desceu:A.desceu}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.derradeiraCripta||{};A.fim=+q.fim||0;A.recebeu=+q.recebeu||0;A.desceu=+q.desceu||0;vulto.visible=!A.fim&&!A.recebeu;if(A.fase)some(null);};
}
