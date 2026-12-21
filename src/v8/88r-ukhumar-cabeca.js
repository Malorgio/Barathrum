/* ---------- V8.27d — UKHUMAR: DENTRO DA QUINTA CABEÇA ----------
   A quinta cabeça está oca. Ninguém cavou: a sala já estava lá quando a Ixa começou o
   bloco. As paredes são rostos começados, todos de olhos fechados. No chão, deitado, um
   rosto inteiro, pronto, sem dono: o dos esquecidos pela névoa, que viram os Sem Rosto.
   Ele quer um rosto. Quem entra escolhe: dar o seu (a cabeça fica pronta com ele, e você
   nunca mais se olha no lago) ou quebrar o rosto sem dono. Zona própria, como a cripta. */
{
  const C=V8.ukhumar,{QUINTA,mundo,ang}=C,NOME='O Rosto Sem Dono',ID='semDono';
  const Z='cabeca',cx=1350,cz=-256,fy=-16,W=18,D=18,HH=9;
  ZONES[Z]={name:'Dentro da Quinta Cabeça',sub:'aqui ninguém tem rosto ainda',fy,cx,cz};wallsByZone[Z]=[];
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy:_f(zone,x,z);};}
  const verM=new THREE.MeshStandardMaterial({color:0x7a3a24,roughness:.95});
  const calM=new THREE.MeshStandardMaterial({color:0xd8c8a0,roughness:.8});
  /* ================= A SALA ================= */
  ibox(Z,W,.4,D,cx,fy-.2,cz,stoneD);ibox(Z,W,.4,D,cx,fy+HH+.2,cz,stoneD);
  wallSeg(Z,cx,cz-D/2,W,.8,HH,stoneD);wallSeg(Z,cx,cz+D/2,W,.8,HH,stoneD);wallSeg(Z,cx-W/2,cz,.8,D,HH,stoneD);wallSeg(Z,cx+W/2,cz,.8,D,HH,stoneD);
  /* as paredes: rostos começados, de olhos fechados (uma risca de cal onde seria o olho) */
  for(const s of[-1,1])for(let k=0;k<4;k++){const z=cz-6+k*4,x=cx+s*(W/2-.6);
    const f=new THREE.Mesh(new THREE.BoxGeometry(.5,3.4,2.6),verM);f.position.set(x,fy+3.2,z);scene.add(f);
    for(const e of[-1,1]){const o=new THREE.Mesh(new THREE.BoxGeometry(.06,.08,.55),calM);o.position.set(x-s*.27,fy+3.8,z+e*.6);scene.add(o);}
    if(k%2){const n=new THREE.Mesh(new THREE.BoxGeometry(.4,.8,.35),verM);n.position.set(x-s*.4,fy+3.2,z);scene.add(n);}}
  /* o rosto deitado, no meio, do tamanho de um homem deitado três vezes */
  const deitado=new THREE.Group();{const b=new THREE.Mesh(new THREE.BoxGeometry(3.4,.9,5),verM);b.position.y=.45;deitado.add(b);
    for(const e of[-1,1]){const o=new THREE.Mesh(new THREE.BoxGeometry(.7,.06,.3),calM);o.position.set(e*.8,.93,-1);deitado.add(o);}
    const n=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,1.1),verM);n.position.set(0,1.1,.1);deitado.add(n);
    const m=new THREE.Mesh(new THREE.BoxGeometry(1.3,.06,.2),new THREE.MeshBasicMaterial({color:0x070403}));m.position.set(0,.93,1.3);deitado.add(m);}
  deitado.position.set(cx,fy,cz+1);scene.add(deitado);propCollider(Z,cx,cz+1,3.6,5.2);
  torchAt(Z,cx-6,cz-7);torchAt(Z,cx+6,cz-7);torchAt(Z,cx-6,cz+7);torchAt(Z,cx+6,cz+7);candleCluster(Z,cx,cz+4.6,5);
  lorePlaque(Z,cx+5,cz-8.4,'Riscado fundo na pedra, letra de criança: «Quem não é lembrado vira ninguém. Ninguém quer ser alguém.» Por cima, na letra da Ixa: «Não fui eu que talhei esta sala.»');
  /* ================= ENTRAR E SAIR ================= */
  const A=C.cabeca={fase:0,e:null,mais:[],fim:0,deu:0,entrou:0,cd:0};
  {const[x,z]=mundo(QUINTA.boca.u,QUINTA.boca.v);
   addInteract('vila',x,z,2.6,'Entrar pela boca da quinta cabeça',()=>{if(!A.entrou){A.entrou=1;flashPrompt('A boca é baixa. Lá dentro o vento não entra, e a pedra está morna.');}teleport(Z,cx,cz-D/2+2.6,0);});}
  addInteract(Z,cx,cz-D/2+1.8,2.4,'Sair pela boca',()=>{if(A.fase>0)return flashPrompt('A boca está fechada por rostos que não estavam lá.');const[x,z]=mundo(QUINTA.boca.u-2.6,QUINTA.boca.v);teleport('vila',x,z,ang(-1,0));});
  /* ================= ELE ================= */
  const tira=e=>{if(!e)return;e.dead=true;e.gone=true;scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);};
  const some=m=>{tira(A.e);A.mais.forEach(tira);A.e=null;A.mais=[];A.fase=0;A.cd=15;deitado.visible=!A.fim&&!A.deu;const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(m)flashPrompt(m);};
  const semRosto=(x,z)=>{const e=makeEnemy(Z,x,z,{hp:180,dmg:18,speed:2.6,aggro:40,souls:320,name:'Sem Rosto',armor:0x6a3a28,cloth:0x3a2018,hood:true});e.state='chase';e.alert=3;return e;};
  const fim=()=>{const e=A.e;A.e=null;A.fase=0;A.fim=gameDay||1;A.mais.forEach(tira);A.mais=[];if(e)setTimeout(()=>tira(e),2500);deitado.visible=false;
    setTimeout(()=>showDialogue('O rosto sem dono','Ele racha da testa ao queixo e cai em pó vermelho. Por um instante o pó tem rostos, muitos, e todos abrem os olhos ao mesmo tempo. Depois é só pó. Lá fora, o vento para de assobiar nas bocas das cabeças.'),1200);
    V8.lembra&&V8.lembra('ixa','quebrou o rosto que eu não talhei',4);V8.lembra&&V8.lembra('tumaq','a quinta cabeça esfriou',4);V8.lembra&&V8.lembra('sumi','os Sem Rosto não têm mais para onde ir',3);
    V8.espalha&&V8.espalha('Em Ukhumar, o vento parou de assobiar.','Dizem que alguém de fora entrou na quinta cabeça e quebrou o rosto sem dono. Os Sem Rosto continuam na terra vermelha, mas agora não procuram nada.');};
  const acorda=()=>{A.fase=1;deitado.visible=false;
    A.e=makeEnemy(Z,cx,cz+1,{hp:1050,dmg:28,speed:2.1,aggro:40,souls:3600,boss:true,bossId:ID,name:NOME,scale:1.45,armor:0x7a3a24,cloth:0x3a1a10,hood:true,onDeath:fim});A.e.state='chase';A.e.alert=3;
    showDialogue('O rosto sem dono','O rosto deitado se levanta inteiro, como uma porta. Atrás dele não há corpo, só o que a névoa esqueceu. A boca não se mexe, mas você ouve: «Então eu tomo.»');noiseBurst(2.4,180,.14);camShake=Math.max(camShake,.4);};
  addInteract(Z,cx-2.6,cz+1,2.6,'Olhar o rosto deitado',()=>showDialogue('O rosto deitado','Um rosto inteiro, de olhos fechados, sem nome no pé. Parece com todos e com ninguém. Quando você se aproxima, ele muda um pouco, devagar, na direção do seu. Falta pouco. Falta você.'),{cond:()=>!A.fim&&!A.deu&&A.fase===0});
  addInteract(Z,cx+2.6,cz,2.6,'Dar o seu rosto',()=>{A.deu=gameDay||1;C.rostoDado=1;deitado.visible=false;player.moedas=player.moedas||{};player.moedas.presente=(player.moedas.presente||0)+3;typeof addKarma==='function'&&addKarma(6,'Deu o próprio rosto a quem não tinha.');
    showDialogue('O seu rosto','Você se deita ao lado dele, de olhos fechados. A pedra fica morna, depois quente, depois é você. Quando levanta, o rosto deitado tem a sua testa e o seu queixo, e lá fora a quinta cabeça amanhece com os dois olhos. Achu deixa três presentes na sua mão sem pedir gesto. Ninguém mais em Ukhumar olha você nos olhos: é respeito. Você nunca mais vai se olhar no lago.');
    V8.lembra&&V8.lembra('ixa','deu o rosto para a quinta cabeça',6);V8.lembra&&V8.lembra('wila','agora também não pode se olhar',4);V8.lembra&&V8.lembra('yaru','o rosto que eu risquei era o dele',3);
    V8.espalha&&V8.espalha('Em Ukhumar, a quinta cabeça ficou pronta.','Dizem que alguém de fora deu o próprio rosto aos esquecidos. Os Sem Rosto da terra vermelha pararam de procurar.');},{cond:()=>!A.fim&&!A.deu&&A.fase===0});
  addInteract(Z,cx,cz+4.2,2.6,'Quebrar o rosto',()=>{if(A.cd>0)return flashPrompt('O rosto ainda está quente da última vez. Espere.');acorda();},{cond:()=>!A.fim&&!A.deu&&A.fase===0});
  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(A.cd>0)A.cd-=dt;
    if(A.fase>0){if(player.dead||player.zone!==Z){some(player.dead?null:'Atrás de você, o rosto deita de novo e espera.');return;}
      const e=A.e;if(e&&A.fase===1&&e.hp/e.maxHp<=.5){A.fase=2;A.mais.push(semRosto(cx-5,cz-5),semRosto(cx+5,cz-5));
        showDialogue(NOME,'As paredes abrem os olhos. Dois rostos começados se soltam da pedra e descem, com corpo de névoa e passo de gente. São os Sem Rosto: vieram porque ele chamou.');noiseBurst(2,140,.16);camShake=Math.max(camShake,.45);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),ukhumarCabeca:{fim:A.fim,deu:A.deu,entrou:A.entrou}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.ukhumarCabeca||{};A.fim=+q.fim||0;A.deu=+q.deu||0;A.entrou=+q.entrou||0;C.rostoDado=A.deu?1:0;deitado.visible=!A.fim&&!A.deu;if(A.fase)some(null);};
}
