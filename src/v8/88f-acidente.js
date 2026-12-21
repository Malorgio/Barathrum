/* ---------- V8.36 — A QUE CHAMAM DE ACIDENTE (chefe da capela de Salmoura) ----------
   A primeira do acordo: quem foi dada ao lago no ano em que a estrada sumiu. Cada
   acidente desde então entrou nela, e as tábuas de mastro que ela carrega nas costas
   são os nomes. Sobe da água da capela à noite, depois que alguém decide a tábua sem
   nome. Três fases: as velas (apagadas, ela corre mais; uma chama na mão acende de
   novo), os nomes (ler um nome riscado em voz alta tira um afogado dela) e o acidente
   (a água sobe; só o altar fica seco). Quem sai da capela a deixa afundar de novo. */
{
  const S=V8.salmoura,C=V8.capela;
  if(S&&S.capela&&C&&V8.naCapela){
  const{x:CX,z:CZ,ry}=S.capela,cs=Math.cos(ry),sn=Math.sin(ry),hyp=Math.hypot,R=Math.random,W=6.4,D=10,YC=-5.68,AG=V8.sul.LAGO.y;
  const L=(u,v)=>[CX+u*cs+v*sn,CZ-u*sn+v*cs],LU=(x,z)=>{const dx=x-CX,dz=z-CZ;return[dx*cs-dz*sn,dx*sn+dz*cs];};
  const NOME='A que chamam de Acidente',ID='acidente',TAB=46;
  const NOMES=['Teodoro Três-Cascos','Graciana Pavio','Lúcia, nove anos','Amâncio da Rede','Joaquina Sal','Firmo','Rita Linha-Curta','Clemente','Antônia Fumaça','Nuno do Remo','Zélia','Bartolomeu, que sabia nadar','Isaura','Matias Torto','Celeste','Josué'];
  const A=V8.acidente={e:null,cd:0,velas:[1,1,1,0,1,1,1],fase:0,tabuas:TAB,nomeCool:0,fim:0,tabua:0,lidos:0};
  const noite=()=>dayCycle.hour>=20||dayCycle.hour<5;
  const vencida=()=>defeatedBosses.has(ID);
  /* a quarta vela já estava apagada antes de tudo; contam as outras seis */
  const apagadas=()=>A.velas.reduce((n,v,i)=>n+(i!==3&&!v?1:0),0);
  /* onde ela pisa: na passarela, a altura da tábua; na água, até a cintura */
  const chao=(x,z)=>{const p=S.piso&&S.piso(x,z);return p!=null?p:AG-.95;};
  const prende=p=>{const[u,v]=LU(p.x,p.z),uu=Math.max(-W/2+.55,Math.min(W/2-.55,u)),vv=Math.max(-D/2+.7,Math.min(D/2-.5,v));if(uu!==u||vv!==v){const[x,z]=L(uu,vv);p.x=x;p.z=z;}};
  const noAltar=()=>{const[u,v]=LU(player.pos.x,player.pos.z);return v<-2.45&&Math.abs(u)<2.6;};

  /* ---- as velas: um abafador de pano molhado cobre a que ela apaga ---- */
  const abM=new THREE.MeshStandardMaterial({color:0x1a1d1b,roughness:.95});
  const abaf=[-.55,-.36,-.18,0,.2,.38,.56].map((u,i)=>{const[x,z]=L(u,-4.45+(i%2?.08:-.06)),m=new THREE.Mesh(new THREE.ConeGeometry(.045,.3,7),abM);m.position.set(x,YC+1.17+.14,z);m.visible=false;scene.add(m);return m;});
  const poeVelas=()=>{for(let i=0;i<7;i++)abaf[i].visible=!A.velas[i]&&i!==3;};
  const apaga=()=>{const l=[];for(let i=0;i<7;i++)if(A.velas[i]&&i!==3)l.push(i);if(!l.length)return;A.velas[l[(R()*l.length)|0]]=0;poeVelas();const n=6-apagadas();flashPrompt(n?'Uma vela apagou. Restam '+n+'.':'A última vela apagou.');};
  const reacende=()=>{for(let i=0;i<7;i++)if(i!==3)A.velas[i]=1;poeVelas();bellTone(196,1.2,.12);flashPrompt('As velas acendem de novo na sua chama. Ela perde o passo.');if(A.e)A.e.st.lento=2.5;};

  /* ---- a água que sobe na terceira fase ---- */
  const mar=new THREE.Mesh(new THREE.PlaneGeometry(W-.2,D-.2),new THREE.MeshStandardMaterial({color:0x1e2b2b,roughness:.25,metalness:.1,transparent:true,opacity:.62,depthWrite:false}));
  mar.rotation.set(-Math.PI/2,0,0);mar.rotation.z=ry;mar.position.set(CX,AG,CZ);mar.visible=false;scene.add(mar);

  /* ---- as quarenta e seis tábuas nas costas, em leque ---- */
  const tabM=new THREE.MeshStandardMaterial({color:0x4a3c2c,roughness:.92});
  const veste=e=>{const k=e.k;for(const o of[k.sword,k.shield])if(o)o.visible=false;
    const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.055,.95,.022),tabM,TAB),M=new THREE.Matrix4(),q=new THREE.Quaternion(),eu=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(1,1,1);
    for(let i=0;i<TAB;i++){const f=i/(TAB-1),a=-1.15+f*2.3+(R()-.5)*.05,r=.3+(i%3)*.035;p.set(Math.sin(a)*r,.18+Math.cos(a)*r,-.17-(i%4)*.012);eu.set(-.18+(R()-.5)*.1,0,-a);q.setFromEuler(eu);s.set(1,.75+R()*.4,1);M.compose(p,q,s);im.setMatrixAt(i,M);}
    im.castShadow=true;(k.torso||k.g).add(im);e.tab=im;};
  const tiraTabuas=n=>{A.tabuas=Math.max(0,A.tabuas-n);if(A.e&&A.e.tab)A.e.tab.count=A.tabuas;};

  /* ---- abertura: depende do que se fez com a tábua sem nome ---- */
  const ABRE={1:['A tábua tem o seu nome agora. Ela leu.','Da água do meio sobe uma mulher alta, de cabelo comprido e molhado, com quarenta e seis tábuas presas às costas. Ela não procura. Vem direto, e diz o seu nome como quem conta.'],
    2:['Alguém escreveu “ninguém”.','Ela sobe devagar e olha a capela inteira antes de olhar você. Procura alguém. Como só tem você aqui, serve.'],
    3:['A tábua está quebrada no chão.','Ela sobe já de pé, e a água em volta dela ferve sem calor. Uma vela apaga no mesmo instante.']};

  /* tirar da lista fora do laço dos inimigos, que ainda pode estar andando por ela */
  const lixo=[];const tira=e=>{e.dead=true;e.gone=true;lixo.push(e);};
  const some=(motivo)=>{const e=A.e;if(!e)return;A.e=null;A.cd=20;A.fase=0;mar.visible=false;tira(e);scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);
    for(let j=0;j<7;j++)if(j!==3)A.velas[j]=1;poeVelas();A.tabuas=TAB;const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(motivo)flashPrompt(motivo);};

  let afunda=null;
  const fim=()=>{const e=A.e;A.e=null;A.fase=0;A.fim=gameDay||1;A.tabua=1;mar.visible=false;
    if(e){tira(e);if(e.ring)scene.remove(e.ring);afunda={g:e.k.g,t:3};}
    setTimeout(()=>showDialogue(NOME,'Ela termina no altar, de joelhos, sem tábua nenhuma nas costas. Diz um nome que não está em parede nenhuma, o dela, e a água fecha por cima. A tábua em branco da Perpétua cai do prego sozinha. O lago fica parado, sem peixe, como quem descansa.'),1400);
    flashPrompt('Pegou: Tábua do primeiro nome.');
    V8.lembra&&V8.lembra('perpetua','acabou o acordo da capela',3);V8.lembra&&V8.lembra('leocadia','acabou o acordo da capela',2);V8.lembra&&V8.lembra('belmiro','acabou o acordo da capela',1);
    V8.espalha&&V8.espalha('A capela de Salmoura ficou quieta. A primeira do acordo voltou para o fundo e não pediu mais ninguém.','Dizem que alguém afogou o lago de Salmoura, e que agora o lago não dá peixe.');};

  const acorda=()=>{const[x,z]=L(0,.2);A.velas=[1,1,1,0,1,1,1];A.tabuas=TAB;A.fase=1;A.nomeCool=0;
    const e=makeEnemy('vila',x,z,{hp:720,dmg:26,speed:2.15,aggro:30,souls:2600,boss:true,bossId:ID,name:NOME,scale:1.32,armor:0x2e3330,cloth:0x24302c,onDeath:fim});
    e.st={m:'sobe',tm:2.6,vela:C.c===3?2:9,mare:10,lento:0};e.yaw=Math.atan2(player.pos.x-x,player.pos.z-z);e.state='chase';e.alert=3;e.brain=cerebro;veste(e);A.e=e;
    if(C.c===3)apaga();poeVelas();
    const[t,d]=ABRE[C.c]||ABRE[1];showDialogue(t,d);bellTone(41,3.6,.45);camShake=Math.max(camShake,.5);};

  /* ---- o corpo e a cabeça dela ---- */
  function cerebro(e,dt){const s=e.st;e.hurtT=Math.max(0,e.hurtT-dt);e.cool-=dt;s.tm-=dt;s.lento=Math.max(0,s.lento-dt);
    const dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,dist=hyp(dx,dz);
    if(player.dead||player.zone!=='vila'||!V8.naCapela(player.pos.x,player.pos.z,1.5)){some(player.dead?null:'Atrás de você, a água da capela fecha. Ela afunda de novo.');return;}
    const fr=e.hp/e.maxHp;
    if(A.fase===1&&fr<=2/3){A.fase=2;showDialogue(NOME,'As tábuas das costas dela batem umas nas outras como gente chamando. Os nomes riscados nas paredes são os mesmos das tábuas. Ler um em voz alta tira um afogado de dentro dela.');}
    if(A.fase===2&&fr<=1/3){A.fase=3;tiraTabuas(TAB);mar.visible=true;showDialogue(NOME,'As tábuas caem todas de uma vez e afundam. Sem os outros, ela é só a primeira, e é rápida. A água começa a subir pela passarela.');camShake=Math.max(camShake,.5);}
    /* as velas: ela apaga uma de tempo em tempo */
    s.vela-=dt;if(s.vela<=0){s.vela=A.fase===3?8:11;apaga();}
    const mul=(1+.12*apagadas())*(A.fase===3?1.35:1)*(C.c===3?1.1:1)*(s.lento>0?.45:1);
    /* a maré da terceira fase: só o altar fica seco */
    if(A.fase===3){s.mare-=dt;const sobe=s.mare<2.4?1-Math.max(0,s.mare)/2.4:Math.max(0,1-(10-s.mare)/1.2);mar.position.y=AG+.1+sobe*(YC-AG-.04);
      if(s.mare<=2.4&&!s.avisou){s.avisou=1;flashPrompt('A água sobe pela passarela. Suba no altar.');noiseBurst(1.2,90,.3);}
      if(s.mare<=0){s.mare=10;s.avisou=0;if(!noAltar()&&!player.dead&&player.rollT<=0){damagePlayer(Math.round(e.dmg*.7),{attackerName:NOME});flashPrompt('A água fria leva o fôlego.');}}}
    let sp=0;
    switch(s.m){
      case'sobe':{e.pos.y=0;if(s.tm<=0)s.m='anda';break;}
      case'para':{if(s.tm<=0)s.m='anda';break;}
      case'varre':case'puxa':{e.yaw=lerpAngle(e.yaw,Math.atan2(dx,dz),Math.min(1,dt*(s.m==='varre'?3:5)));
        if(!e.hitDone&&s.tm<(s.m==='varre'?.28:.32)){e.hitDone=true;camShake=Math.max(camShake,.35);
          if(s.m==='varre'&&dist<3.1&&player.rollT<=0&&!player.dead)damagePlayer(Math.round(e.dmg*(A.fase===3?1.25:1)),{atkMod:enemyAtkMod(e),attackerName:NOME});
          if(s.m==='puxa'&&dist<4.4&&player.rollT<=0&&!player.dead){const k=Math.min(1.7,Math.max(0,dist-1.2))/Math.max(.01,dist);player.pos.x-=dx*k;player.pos.z-=dz*k;damagePlayer(Math.round(e.dmg*.6),{atkMod:enemyAtkMod(e),attackerName:NOME});flashPrompt('Ela puxa você para a água.');}}
        if(s.tm<=0){s.m='anda';e.cool=A.fase===3?.9:1.5;}break;}
      default:{e.yaw=lerpAngle(e.yaw,Math.atan2(dx,dz),Math.min(1,dt*5));
        if(dist<2.7&&e.cool<=0){e.hitDone=false;if(R()<(A.fase===3?.5:.62)){s.m='varre';s.tm=.78;noiseBurst(.35,180,.3);}else{s.m='puxa';s.tm=.95;bellTone(62,.9,.18);}}
        else if(dist>1.9)sp=e.speed*mul;}}
    if(sp>0){e.pos.x+=Math.sin(e.yaw)*sp*dt;e.pos.z+=Math.cos(e.yaw)*sp*dt;prende(e.pos);e.walkPh+=dt*sp*1.15;}
    const subir=s.m==='sobe'?Math.max(0,s.tm)/2.6:0,y=chao(e.pos.x,e.pos.z)-subir*2.2;
    e.k.g.position.set(e.pos.x,y,e.pos.z);e.k.g.rotation.y=lerpAngle(e.k.g.rotation.y,e.yaw,Math.min(1,dt*6.5));
    const atk=(s.m==='varre'||s.m==='puxa')?Math.max(0,s.tm):0;
    animateRig(e.k,e.walkPh,sp,atk,0,e.hurtT,dt,s.m==='puxa'?.95:.78);animateKind(e,dt);showBossBar(e);}

  /* ---- ler um nome riscado em voz alta, na segunda fase ---- */
  const le=()=>{const e=A.e;if(!e||A.fase!==2||A.nomeCool>0)return;A.nomeCool=7;A.lidos++;const n=NOMES[(A.lidos*7)%NOMES.length];
    tiraTabuas(6);e.st.m='para';e.st.tm=2.6;e.hitDone=true;damageEnemy(e,Math.round(e.maxHp*.07),0);
    showDialogue('Você lê em voz alta','“'+n+'.” Uma tábua solta das costas dela e boia. Ela para, como quem ouviu chamar e não sabe de onde.');};
  for(const s of[-1,1]){const[x,z]=L(s*2.05,1.0);addInteract('vila',x,z,1.5,'Ler um nome em voz alta',le,{cond:()=>!!A.e&&A.fase===2&&A.nomeCool<=0});}
  {const[x,z]=L(0,-3.85);addInteract('vila',x,z,1.4,'Reacender as velas',reacende,{cond:()=>!!A.e&&apagadas()>0&&V8.tocha&&V8.tocha()});}

  /* ---- quando ela sobe ---- */
  let acc=0,dica=0;const _us=updateSystems;updateSystems=function(dt){_us(dt);while(lixo.length){const e=lixo.pop(),i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1);}
    if(afunda){afunda.t-=dt;afunda.g.position.y-=dt*.7;if(afunda.t<=0){scene.remove(afunda.g);afunda=null;}}
    A.cd=Math.max(0,A.cd-dt);A.nomeCool=Math.max(0,A.nomeCool-dt);
    if(A.e){if(!dica&&apagadas()>0&&!(V8.tocha&&V8.tocha())){dica=1;flashPrompt('As velas apagam. Uma chama na mão acenderia de novo.');}return;}
    acc+=dt;if(acc<.5)return;acc=0;
    if(started&&!player.dead&&player.zone==='vila'&&C.c&&noite()&&!vencida()&&A.cd<=0&&V8.naCapela(player.pos.x,player.pos.z))acorda();};

  /* ---- depois dela: o lago descansa uma estação, e o peixe falta ---- */
  const _pr=V8.preco;if(_pr)V8.preco=function(k,vende,e){const q=_pr(k,vende,e);if(A.fim&&gameDay-A.fim<28&&/^g:peixe/.test(k)){q.p=Math.max(1,Math.round(q.p*1.8));q.why='o lago de Salmoura parou de dar peixe';}return q;};
  const _bo=V8.bolsa;if(_bo)V8.bolsa=function(){const l=_bo();if(A.tabua)l.push({key:'k!:tabuaNome',k:'k!:tabuaNome',cat:'missão',nome:'Tábua do primeiro nome',rar:'raro',size:[1,2],n:1,d:'Tábua de mastro, sem nome escrito, que ela levou até o fim. Pesa como molhada, mesmo seca.'});return l;};
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),acidente:{fim:A.fim,tabua:A.tabua}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.acidente||{};A.fim=+q.fim||0;A.tabua=q.tabua?1:0;if(A.e)some(null);};
  }
}
