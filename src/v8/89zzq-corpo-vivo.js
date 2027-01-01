/* ---------- V8.89zzq — O CORPO VIVO DO JOGADOR ----------
   Última camada da pose, só do corpo do jogador (Felipe, 27/12/2026: primeira pessoa com defeitos, tocha
   fora da mão, gestos robóticos). Quatro coisas, nesta ordem:
   1. a tocha vai na mão esquerda, à frente do corpo; na direita quando a esquerda segura o arco; no cinto da
      frente só enquanto as duas mãos trabalham;
   2. inércia: tronco e cabeça se atrasam na curva, os braços balançam na arrancada e na freada, e nenhuma
      troca de pose corta seco;
   3. a mão da arma é a direita: o esqueleto foi feito com ela em +x, que é a esquerda de quem olha para +z.
      A pose inteira se resolve no corpo sem espelho e só então ele é espelhado, até a pose seguinte;
   4. em primeira pessoa os braços têm pose própria, presa ao olho: arma embaixo à direita, tocha ou escudo à
      esquerda, golpe que atravessa a vista. */
corpoVivo:{
  if(!P||!P.J||!P.J.wristR||!V8.alcanca||!V8.mira){console.warn('corpo sem camada viva');break corpoVivo;}
  const {clamp,mix,ss}=V8,TAU=Math.PI*2,V=(x,y,z)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),J=()=>P.J;
  const a=V(),b=V(),c=V(),d=V(),u=V(),q1=Q(),q2=Q(),E=new THREE.Euler(),M=new THREE.Matrix4(),I=new THREE.Matrix4(),QI=Q();
  const chega=(x,al,dt,v)=>x+(al-x)*(1-Math.exp(-dt*v));
  const sela=()=>V8.montado&&!!V8.montado(1),nada=()=>V8.nado&&(V8.nado.on||V8.nado.w>.01),cria=()=>typeof creatorOpen!=='undefined'&&creatorOpen;
  const modoArma=()=>{const m=V8.ARMAS[player.weapon];return m?m[3]:player.weapon==='funda'?'funda':'baixo';},familia=()=>(V8.ARMAS[player.weapon]||[])[4]||'';
  const rola=()=>player.rollT>0||!!(V8.esquiva&&V8.esquiva.on);

  /* ================= ESPELHO ================= */
  const vira=on=>{const s=Math.abs(P.g.scale.x);P.g.scale.x=on?-s:s;P.g.updateMatrixWorld(true);};

  /* ================= 1. A TOCHA ================= */
  const _tm=torchMode;let cinto=0;V8.tochaMao=0;V8.tochaL=false;V8.tochaInc=[.22,.14];
  torchMode=function(){const m=_tm();if(m==='weapon'&&V8.arma&&V8.arma.st==='guardada')return'off';if(m!=='hand')return m;return cinto>0?'belt':'hand';};
  const duasOcupadas=()=>{const m=modoArma();return!!(V8.maoE||V8.gestoOn||player.healT>0||V8.gesto&&V8.gesto.agora()&&(P.shield||1)&&/curar|assobio/.test(V8.gesto.agora().n)||(m==='arco'||m==='besta')&&!(V8.arma&&V8.arma.fora)&&(V8.aponta||player.charging||player.atkT>0||player.reloadT>0));};
  let wT=0,ys=0,bal=0,balV=0;
  const tocha=dt=>{cinto=duasOcupadas()?.25:Math.max(0,cinto-dt);
    const on=handTorch.visible&&torchMode()==='hand',D=modoArma()==='arco'&&!(V8.arma&&V8.arma.fora)?1:0;V8.tochaMao=D;V8.tochaL=on&&!D;V8.tochaR=on&&!!D;
    wT=chega(wT,on&&!rola()&&!player.dead&&!nada()&&!V8.montando?1:0,dt,rola()?20:10);
    if(beltTorch.visible){/* à frente do quadril esquerdo, inclinada para fora: nunca atrás das costas */P.hips.updateWorldMatrix(true,false);a.set(-.23,.03,.13).applyMatrix4(P.hips.matrixWorld);P.g.worldToLocal(a);beltTorch.position.copy(a);beltTorch.rotation.set(.62,0,.52);}
    if(wT<.01)return;const S=P.gs||{v:0,ph:0,turn:0,t:0},mv=ss(.1,1.4,S.v),cor=ss(3.4,5.8,S.v),s=D?1:-1,at=player.atkT>0?1:0,ag=V8.agacha||0;
    /* a mão acompanha o passo com atraso, e recolhe quando o corpo corre */
    P.torso.updateWorldMatrix(true,false);const f=TAU*(S.ph||0),x=s*(.335+.05*at+.02*cor),y=1.13+.02*Math.sin((S.t||0)*1.5)+mv*(.012+.026*cor)*Math.cos(2*f-.9)-.05*at,z=.31-.05*cor-.06*at+mv*(.020+.045*cor)*Math.cos(f-.5)*s;
    a.set(x-clamp((S.turn||0)*.016,-.07,.07),y,z);/* o tronco inclina, a tocha vai junto */const hy=P.hips.position.y-(P.m8.hips||0);a.y+=hy;a.z+=.30*ag+.35*Math.max(0,P.hips.rotation.x);P.g.localToWorld(a);V8.alcanca(P,D?0:1,a,wT);
    const w=D?J().wristR:J().wristL;w.rotation.x=mix(w.rotation.x,-.25,wT);const bx=.20+.10*cor*Math.sin(2*f)+clamp((S.ac||0)*.02,-.16,.16);V8.tochaInc[0]=chega(V8.tochaInc[0],bx,dt,8);V8.tochaInc[1]=chega(V8.tochaInc[1],.15+clamp((S.turn||0)*.03*-s,-.12,.12),dt,8);};
  /* parado com luz, o clipe de repouso não derruba o braço: quem manda nele é a tocha */

  /* a tocha usada como arma era um cabo de poste com um cone chapado: vira a mesma tocha da outra mão, com a mesma chama */
  const mansa=m=>{m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <lights_pars_begin>',V8.luzMansa);};m.needsUpdate=true;return m;};
  const pauT=mansa(new THREE.MeshStandardMaterial({color:0x6a5038,map:woodD.map,bumpMap:woodD.map,bumpScale:.4,roughness:1})),panoT=mansa(new THREE.MeshStandardMaterial({color:0x33241a,map:woodD.map,bumpMap:woodD.map,bumpScale:1.2,roughness:1,emissive:0x2a0d03}));
  for(const g of[handTorch,beltTorch])g.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&o.layers.mask)o.material=o.position.y>.5?panoT:pauT;});
  const _bw=buildWeaponVisual;buildWeaponVisual=function(id){const r=_bw(id),G=P.sword;G.userData.fogo=0;if(id==='tochaArma'){while(G.children.length)G.remove(G.children[0]);for(const[a,b,h,y,m]of[[.021,.028,.66,-.17,pauT],[.040,.050,.19,-.50,panoT]]){const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,9),m);o.position.y=y;o.castShadow=true;o.userData.keep=true;G.add(o);}G.userData.fogo=-.55;}return r;};if(player.weapon==='tochaArma')buildWeaponVisual('tochaArma');

  /* ================= O PUNHO NO CABO ================= */
  /* o cabo saía atravessado: a arma apontava para onde devia e a mão seguia o antebraço. O punho agora gira até o túnel dos dedos
     (+z da mão, saindo pelo polegar) ficar na linha do cabo; a arma não sai do lugar em que estava apontada */
  const pB=new Map(),tz=V(0,0,1),tp=V(),eixo=V(),qP=Q(),qG=Q(),qI=Q(),LIM=1.2;
  const solta_=()=>{for(const[o,q]of pB)o.quaternion.copy(q);pB.clear();},gira=(wr,mundo,k,li=LIM)=>{wr.updateWorldMatrix(true,false);wr.getWorldQuaternion(qI).invert();tp.copy(mundo).applyQuaternion(qI);const an=Math.acos(clamp(tp.z,-1,1));if(an<.02)return false;eixo.crossVectors(tz,tp);if(eixo.lengthSq()<1e-5)return false;eixo.normalize();if(!pB.has(wr))pB.set(wr,wr.quaternion.clone());wr.quaternion.multiply(qP.setFromAxisAngle(eixo,Math.min(an,li)*k));return true;};
  /* a tocha também: o rumo dela é o de poeTocha (79-fogo), lido no corpo ainda sem espelho */
  const eT=new THREE.Euler(),punhoTocha=(k,li)=>{if(!handTorch.visible||torchMode()!=='hand'||k<.01)return;const D=V8.tochaMao?1:0,q=V8.tochaInc,wr=D?J().wristR:J().wristL;P.g.getWorldQuaternion(qG);u.set(0,1,0).applyEuler(eT.set(q[0],0,(D?-1:1)*q[1],'YXZ')).applyQuaternion(qG);gira(wr,u.clone(),k,li);P.g.updateMatrixWorld(true);};
  /* em primeira pessoa a mão volta ao ponto pedido depois do giro: sem isso ela descia para fora do quadro */
  const cP=V(),volta=(l,al,k)=>{const wr=l?J().wristL:J().wristR;cP.set(l?V8.PALMA[0]:-V8.PALMA[0],V8.PALMA[1],V8.PALMA[2]).applyMatrix4(wr.matrixWorld);return cP.subVectors(al,cP).multiplyScalar(k).add(al);};
  /* li: até onde o pulso dobra. O que passar disso a arma acompanha, para o cabo nunca sair do túnel dos dedos */
  const cabo_=V(),qS=Q(),punho=(k,li,segue)=>{const G=P.sword,wr=J().wristR;if(!G||!G.visible||G.parent!==wr||(V8.arma&&V8.arma.fora)||k<.01||modoArma()==='funda')return;
    G.updateWorldMatrix(true,false);G.getWorldQuaternion(qG);const d_=u.set(0,-1,0).applyQuaternion(qG).clone();
    if(gira(wr,d_,k,li)){wr.updateWorldMatrix(true,false);wr.getWorldQuaternion(qI);if(segue){cabo_.set(0,0,1).applyQuaternion(qI);qG.premultiply(qS.setFromUnitVectors(d_,cabo_));d_.copy(cabo_);}qI.invert();G.quaternion.copy(qI).multiply(qG);}
    if(P.em&&P.em.duas>.3&&!V8.tochaL)gira(J().wristL,d_,k*P.em.duas);else if(V8.mao2)gira(J().wristL,d_,k);
    P.g.updateMatrixWorld(true);};

  /* ================= 2. INÉRCIA ================= */
  /* cada osso guarda o que mostrou; quando a pose pedida salta, o salto vira um resto que se apaga */
  const OS=()=>[P.waist,P.torso,P.neck,P.armL,P.armR,J().elbowL,J().elbowR,J().wristL,J().wristR].filter(Boolean),est=new Map(),dif=Q();let parado=1;
  const inercia=dt=>{const corta=rola()||player.dead||nada()||sela()||cria()||V8.cena;for(const o of OS()){let s=est.get(o);if(!s){est.set(o,s={i:o.quaternion.clone(),s:o.quaternion.clone(),r:Q()});continue;}
      const pe=o.quaternion,sal=pe.angleTo(s.i);if(corta||parado){s.r.identity();}
      else if(sal>.10+dt*(player.atkT>0?22:11)){/* saiu do lugar de um quadro para o outro */s.r.copy(s.s).multiply(dif.copy(pe).invert());}
      s.i.copy(pe);if(s.r.w<.99999){const k=1-Math.exp(-dt*(player.atkT>0?22:12));s.r.slerp(dif.identity(),k);pe.premultiply(s.r);}s.s.copy(pe);}
    parado=0;};
  let gi=0,giV=0,ar=0,arV=0;const mola=(x,v,al,k,am,dt)=>{v+=((al-x)*k-v*am)*dt;return[x+v*dt,v];};
  const peso=dt=>{const S=P.gs;if(!S||player.dead||rola()||nada()||sela()||V8.gestoOn)return;const kg=(ARMORS[player.armor]||{}).weight,p=kg==='pesado'?1.25:kg==='médio'?1.1:1;
    [gi,giV]=mola(gi,giV,clamp((S.turn||0)*.055,-.24,.24),110/p,15,dt);[ar,arV]=mola(ar,arV,clamp((S.ac||0)*.020,-.22,.22),90/p,11,dt);
    /* quem vira olha primeiro, o ombro vem depois e o braço por último */
    const h=1-(player.atkT>0?.7:0);P.torso.rotateY(-gi*.55*h);P.waist.rotateY(-gi*.25*h);if(P.neck)P.neck.rotateY(gi*1.5*h);
    const l=ar*h;if(!V8.tochaL&&!(P.shield.visible&&player.blocking)){P.armL.rotateX(l*1.1);J().elbowL.rotateX(-Math.abs(l)*.5);P.armL.rotateZ(-Math.abs(gi)*.25);}
    if(!player.blocking&&!player.charging&&player.atkT<=0){P.armR.rotateX(l*.8);J().elbowR.rotateX(-Math.abs(l)*.35);P.armR.rotateZ(Math.abs(gi)*.2);}
    /* no golpe de uma mão a outra abre e puxa para trás, como contrapeso */
    const em=P.em;if(em&&em.gol>.01&&em.duas<.3&&!V8.tochaL&&!player.blocking){const t=player.atkT>0?em.fase:1,k=em.gol*ss(.05,.25,t)*(1-ss(.62,1,t)),so=ss(.24,.44,t);q1.setFromEuler(E.set(mix(-.75,.55,so),0,mix(-.35,-.55,so)));P.armL.quaternion.slerp(q1,k);J().elbowL.quaternion.slerp(q1.setFromEuler(E.set(mix(-1.0,-.75,so),0,0)),k);}};

  const _pa=V8.poseAll;V8.poseAll=function(dt){solta_();V8.espelho=!sela()&&!cria();if(P.g.scale.x<0)vira(false);
    _pa(dt);if(!(dt>0)){if(V8.espelho)vira(true);return;}dt=Math.min(dt,.05);
    P.g.updateMatrixWorld(true);if(!cria()){peso(dt);P.g.updateMatrixWorld(true);tocha(dt);inercia(dt);P.g.updateMatrixWorld(true);if(!rola()&&!player.dead&&!sela()){punho(1);punhoTocha(wT);}if(V8.escala&&V8.escala.fim){V8.escala.fim(dt);P.g.updateMatrixWorld(true);}/* subir e escalar: troca de pose sem corte */if(V8.arma&&V8.arma.assenta)V8.arma.assenta();if(V8.escudoPoe&&!V8.gestoOn)V8.escudoPoe();}
    if(V8.fundaG){const G=V8.fundaG;G.matrixAutoUpdate=true;}
    if(V8.espelho){I.copy(P.g.matrixWorld).invert();vira(true);const G=V8.fundaG;if(G&&G.visible){/* a funda é feita no mundo: passa pelo mesmo espelho */G.matrixAutoUpdate=false;G.updateMatrix();G.matrix.premultiply(I).premultiply(P.g.matrixWorld);G.matrixWorldNeedsUpdate=true;}}};

  /* ================= 4. PRIMEIRA PESSOA ================= */
  /* mão [direita, cima, frente] a partir do olho, em metros, e para onde vai a ponta */
  const R={baixo:[.27,-.29,.46,-.16,.80,.58],adaga:[.25,-.27,.44,-.22,.52,.82],haste:[.34,-.36,.42,-.04,.97,.22],pesada:[.29,-.36,.42,.10,.93,.35],besta:[.21,-.27,.36,-.22,.14,.96],mangual:[.27,-.30,.44,-.10,.90,.42],
   g_baixo:[.24,-.26,.48,-.24,.72,.65],g_adaga:[.22,-.24,.46,-.25,.40,.88],g_haste:[.25,-.31,.34,-.16,.24,.96],g_pesada:[.17,-.33,.44,-.22,.72,.66],g_mangual:[.24,-.27,.46,-.15,.85,.5],
   b:[.24,-.17,.42,-.86,.42,.28],mira:[.075,-.155,.30,-.02,.02,1]};
  const GO=[ /* tempo, mão, ponta; w é o eixo do giro (o fio segue w × ponta) */
   {w:[1,-.6,0],k:[[0,.24,-.26,.48,-.24,.72,.65],[.22,.40,.02,.28,.42,.88,-.15],[.32,.26,.02,.46,.15,.85,.50],[.41,.06,-.10,.58,-.20,.05,.98],[.54,-.22,-.30,.46,-.86,-.36,.36],[.74,-.08,-.42,.40,-.55,.10,.83],[1,.24,-.26,.48,-.24,.72,.65]]},
   {w:[0,1,.12],k:[[0,.24,-.26,.48,-.24,.72,.65],[.20,-.20,-.14,.38,-.88,.42,.10],[.31,-.10,-.12,.52,-.72,.16,.68],[.41,.08,-.15,.58,.02,.04,1],[.54,.38,-.22,.42,.90,.02,.42],[.74,.36,-.32,.40,.40,.35,.80],[1,.24,-.26,.48,-.24,.72,.65]]},
   {w:[1,0,0],k:[[0,.24,-.26,.48,-.24,.72,.65],[.24,.20,.12,.26,.08,.80,-.60],[.33,.17,.10,.44,.02,.98,.20],[.42,.10,-.06,.57,-.04,.25,.97],[.55,.08,-.34,.48,-.06,-.62,.78],[.76,.17,-.40,.44,-.10,.15,.98],[1,.24,-.26,.48,-.24,.72,.65]]},
   {w:[1,0,0],k:[[0,.24,-.28,.42,-.14,.22,.97],[.22,.29,-.24,.20,-.10,.08,1],[.40,.09,-.15,.64,-.05,.02,1],[.54,.11,-.17,.59,-.05,.03,1],[.76,.24,-.29,.40,-.12,.14,.98],[1,.24,-.28,.42,-.14,.22,.97]]}];
  /* qual destes cada jeito de golpe usa; as variações (89zzzz-golpes) entram no fim das duas listas */
  const DE=[0,1,0,1,2,3];V8.golpesFP={GO,DE};
  const pose=[.27,-.29,.46,-.2,.8,.5],esq=[-.30,-.30,.46],qd=[0,0,0,0,0,0];let w1=0,atr=0,atp=0,ya=null,pa=0,gw=0,eqw=0,corr=0,tomba=0;
  const quadro=(K,t,o)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],A0=K[Math.max(0,i-1)],B1=K[Math.min(K.length-1,i+2)],D=B[0]-A[0],x=clamp((t-A[0])/D,0,1),x2=x*x,x3=x2*x;
    for(let j=1;j<7;j++){const m0=i?(B[j]-A0[j])/(B[0]-A0[0])*D:0,m1=i<K.length-2?(B1[j]-A[j])/(B1[0]-A[0])*D:0;o[j-1]=(2*x3-3*x2+1)*A[j]+(x3-2*x2+x)*m0+(3*x2-2*x3)*B[j]+(x3-x2)*m1;}return o;};
  const rp=[0,0,0,0,0,0],CO=[1,-.42,-.25],alR=V(),alL=V(),qR=Q(),olho=V(),fr=V(),di=V(),ci=V(),alvo=V();
  let solta=0;const leva=(o,x,y,z)=>o.copy(olho).addScaledVector(di,x).addScaledVector(ci,y).addScaledVector(fr,z),rumo=(o,x,y,z)=>o.set(0,0,0).addScaledVector(di,x).addScaledVector(ci,y).addScaledVector(fr,z).normalize();
  const olhos=dt=>{const G=P.sword,m=modoArma(),fam=familia(),S=P.gs||{v:0,ph:0,t:0},fora=!!(V8.arma&&V8.arma.fora),ge=V8.gesto&&V8.gesto.agora();
    const pode=V8.fp>.5&&V8.espelho&&!player.dead&&!rola()&&!nada()&&!sela()&&!cria()&&!V8.cena&&!V8.gestoOn&&!ge&&player.healT<=0&&P.g.visible;
    w1=pode?Math.min(1,w1+dt*6):Math.max(0,w1-dt*7);if(V8.fp<=.5||!P.g.visible){w1=0;ya=null;V8.mao2=false;return;}if(w1<.01){V8.mao2=false;return;}
    const w=ss(0,1,w1)*ss(.5,.95,V8.fp),at=player.atkT>0,bl=player.blocking&&!at,car=player.charging&&!at,mv=ss(.1,1.6,S.v),run=Math.max(.25*ss(4,6,S.v),S.cr||0),f=TAU*S.ph,um=V8.duasMaos(player.weapon),tl=V8.tochaL;
    /* o braço chega um pouco depois do olhar */
    if(ya===null){ya=camYaw;pa=camPitch;}let dy=camYaw-ya;dy=((dy+Math.PI)%TAU+TAU)%TAU-Math.PI;atr=chega(clamp(atr+dy,-.16,.16),0,dt,11);atp=chega(clamp(atp+camPitch-pa,-.12,.12),0,dt,11);ya=camYaw;pa=camPitch;
    const yw=camYaw-atr*.75,pt=(camPitch>0?camPitch*.66:camPitch*.92)-atp*.7,sn=Math.sin(yw),cs=Math.cos(yw),cp=Math.cos(pt),sp=Math.sin(pt);
    /* o olho no espaço do corpo ainda espelhado; depois a conta segue no corpo sem espelho */
    I.copy(P.g.matrixWorld).invert();const lin=v=>v.transformDirection(I);
    olho.copy(camera.position).applyMatrix4(I);fr.set(sn*cp,-sp,cs*cp);di.set(-cs,0,sn);ci.crossVectors(di,fr);lin(fr);lin(di);lin(ci);
    vira(false);M.copy(P.g.matrixWorld);
    corr=chega(corr,run&&!at&&!car&&!bl?run:0,dt,6);tomba=chega(tomba,clamp((S.turn||0)*.02,-.08,.08),dt,8);
    const bx=mv*(.008+.010*corr)*Math.sin(f),by=mv*(.007+.012*corr)*Math.cos(2*f-.5)+.004*Math.sin((S.t||0)*1.5),desce=-.055*corr;
    const mundo=v=>v.applyMatrix4(M),dirM=v=>v.transformDirection(M);
    V8.cotovelo=CO;const calmo=!at&&!car&&gw<.1,lp=calmo?.62:LIM;
    const livre=!fora&&G.visible&&m!=='funda'&&G.parent;eqw=chega(eqw,livre?1:0,dt,10);let duasM=false;
    const arco=m==='arco',besta=m==='besta',haste=fam==='polearm',tiro=arco||besta;
    if(livre&&!arco){const n=fam==='dagger'?'adaga':m==='alto'?(haste||fam==='axe'&&!um?'haste':'pesada'):m==='mangual'?'mangual':besta?'besta':'baixo';
      const guarda=(S.gu||0)>.35&&!corr&&!(tl&&(n==='haste'||n==='pesada'))&&!besta;let o=besta&&(V8.aponta||car||at)?R.mira:bl&&!P.shield.visible&&!besta?R.b:guarda?R['g_'+n]||R[n]:R[n],vel=11,W=null;
      if((at||car)&&!besta){const jt=V8.jeitoGolpe(),K=GO[DE[jt]];o=quadro(K.k,at?1-player.atkT/player.atkDur:.22,qd);vel=at?60:9;W=K.w;gw=1;}else gw=chega(gw,0,dt,7);
      /* em descanso a arma fica de pé: quase paralela ao antebraço, ela obrigava o pulso a quebrar e a manga tapava a mão */if(!at&&!car&&!bl&&!besta&&!haste){for(let i=0;i<3;i++)rp[i]=o[i];rp[3]=o[3]*.7;rp[4]=Math.max(.9,o[4]);rp[5]=Math.min(.10,o[5]);o=rp;}
      if(!at&&gw>.1&&!car)vel=9;for(let i=0;i<6;i++)pose[i]=chega(pose[i],o[i],dt,vel);
      leva(alvo,pose[0]+bx,pose[1]+.055+by+desce,pose[2]-.03*corr);mundo(alvo);if(besta&&at)alvo.addScaledVector(dirM(a.copy(fr)),-.05*Math.max(0,1-(1-player.atkT/player.atkDur)*5));
      alR.copy(alvo);V8.alcanca(P,0,alvo,w);J().wristR.updateWorldMatrix(true,false);
      rumo(d,pose[3]+tomba,pose[4]-.10*corr,pose[5]+.12*corr);const rx=d.dot(di),ry=d.dot(ci),rz=d.dot(fr);
      if(W){b.set(...W).cross(c.set(rx,ry,rz));rumo(u,b.x,b.y,b.z);}else if(besta)u.copy(ci);else rumo(u,-.25,-.35,.9);
      dirM(d);dirM(u);G.quaternion.slerp(V8.mira(G,d,u,q2),w);G.updateMatrixWorld(true);
      const cabo=V8.ARMAS[player.weapon]&&V8.ARMAS[player.weapon][2],duas=cabo&&!tl&&(um||haste)&&(at||car||bl||besta);duasM=!!duas;if(duas)V8.pega(P,G,player.weapon,w,(at||car)&&(!haste||!V8.golpes.GOLPE[V8.jeitoGolpe()].est));}
    if(livre&&arco){const mi=V8.aponta||car||at,pu=mi?at?.08:.30+.70*(V8.puxada?V8.puxada():0):0,o=mi?[-.02,-.075,.60,0,0,1]:[-.23,-.30,.46,.30,.06,.95];for(let i=0;i<6;i++)pose[i]=chega(pose[i],o[i],dt,mi?14:9);
      leva(alvo,pose[0]+bx,pose[1]+by+desce,pose[2]);V8.alcanca(P,1,mundo(alvo),w);J().wristL.updateWorldMatrix(true,false);rumo(d,pose[3],pose[4],pose[5]);if(mi)rumo(u,.14,1,0);else rumo(u,.62,.78,.1);dirM(d);dirM(u);G.quaternion.slerp(V8.mira(G,d,u,q2),w);G.updateMatrixWorld(true);
      if(mi){leva(alvo,.075,-.085,.40-.24*pu);mundo(alvo);V8.alcanca(P,0,alvo,w);const co=G.userData.corda;if(co&&!at){a.copy(alvo);G.worldToLocal(a);co.poe([a.x,a.y,a.z]);co.f.position.copy(a);}}}
    V8.mao2=duasM;/* esquerda: tocha, escudo ou a segunda arma; sem nada para segurar ela desce para fora da vista, e não atravessa o quadro */
    const esc=P.shield.visible&&!um&&!arco&&P.shield.parent!==P.torso&&!P.shield.userData.fora,toR=handTorch.visible&&V8.tochaMao;
    if(tl||esc||V8.maoE&&!arco){const o=tl?[-.30-.07*(at?1:0),-.30,.50]:esc?bl?[-.09,-.24,.44]:[-.34,-.36,.44]:[-.27,-.30,.45];for(let i=0;i<3;i++)esq[i]=chega(esq[i],o[i],dt,bl?16:9);
      leva(alvo,esq[0]+bx*.8,esq[1]-by+desce,esq[2]);V8.alcanca(P,1,mundo(alvo),w);alL.copy(alvo);}
    solta=chega(solta,tl||esc||V8.maoE||arco||duasM?0:1,dt,10);if(solta>.02){leva(alvo,-.30,-.66+by,.20);V8.alcanca(P,1,mundo(alvo),w*solta);}
    if(toR){leva(alvo,.34+bx,-.34+by,.48);V8.alcanca(P,0,mundo(alvo),w);}
    if(tl||toR){V8.tochaInc[0]=mix(V8.tochaInc[0],.66,w);V8.tochaInc[1]=mix(V8.tochaInc[1],-.06,w);}
    pB.clear();P.g.updateMatrixWorld(true);if(livre){punho(w,lp,calmo&&!arco);if(!arco){P.sword.getWorldQuaternion(qR);V8.alcanca(P,0,volta(0,alR,w),w);J().wristR.updateWorldMatrix(true,false);J().wristR.getWorldQuaternion(qI).invert();P.sword.quaternion.copy(qI).multiply(qR);pB.clear();punho(w,lp,calmo);}}
    if(tl){punhoTocha(w,.75);V8.alcanca(P,1,volta(1,alL,w),w);pB.delete(J().wristL);punhoTocha(w,.75);}V8.cotovelo=null;if(esc&&V8.escudoPoe)V8.escudoPoe();vira(true);};
  let lt=performance.now();const _ts=V8.tickShadow;V8.tickShadow=function(){_ts();const n=performance.now(),dt=Math.min(.05,(n-lt)/1000);lt=n;if(!started)return;const x=w1;olhos(dt);if(w1>.01||x>.01){V8.poeTocha();if(V8.chamaMao)V8.chamaMao();/* a chama desenhada copia o ponto: copia de novo, com o braço já no lugar */}};
}
