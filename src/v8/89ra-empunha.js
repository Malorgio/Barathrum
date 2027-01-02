/* ---------- A MÃO NA ARMA ----------
   Depois de toda pose (passada, clipes, golpe), acerta como cada arma é levada: haste de pé
   ao lado do corpo, arma de tiro apontada para a frente, arco na mão esquerda com a corda nos
   dedos da direita, e a mão esquerda fechada no cabo quando o golpe pede as duas. */
{
  const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion(),dn=new THREE.Vector3(0,-1,0),Y=new THREE.Vector3(0,1,0);
  const q1=Q(),q2=Q(),q3=Q(),qB=Q(),m4=new THREE.Matrix4(),e=new THREE.Euler(),a=V(),b=V(),c=V(),S=V(),T=V(),F=V(),n=V(),pl=V();
  /* ponta (−y) para d, fio (+z) para u, no mundo → quaternion local do grupo */
  const mira=(G,d,u,o)=>{const y=a.copy(d).negate().normalize(),z=b.copy(u).addScaledVector(y,-u.dot(y)).normalize(),x=c.crossVectors(y,z);m4.makeBasis(x,y,z);G.parent.getWorldQuaternion(q3).invert();return o.setFromRotationMatrix(m4).premultiply(q3);};
  /* braço de dois ossos até um ponto do mundo, cotovelo para baixo e para fora */
  const alcanca=(k,l,alvo,w)=>{const arm=l?k.armL:k.armR,el=l?k.J.elbowL:k.J.elbowR,wr=l?k.J.wristL:k.J.wristR;if(!arm||!el||!wr||w<.01)return;
    arm.updateWorldMatrix(true,false);S.setFromMatrixPosition(arm.matrixWorld);const L1=el.position.length(),L2=wr.position.length()+(k===P?.111:.085),h=n.copy(alvo).sub(S);let d=h.length();const mx=(L1+L2)*.995;d=Math.max(.12,Math.min(mx,d));h.normalize();
    k.g.getWorldQuaternion(q2);const po=k===P&&V8.cotovelo||[.55,-1,-.35];/* em primeira pessoa o cotovelo abre para o lado (89zzq) */pl.set(l?-po[0]:po[0],po[1],po[2]).applyQuaternion(q2);
    /* mão que cruza para o outro lado do peito: o cotovelo vem para a frente, senão o braço passa por dentro do tronco */
    if(!(k===P&&V8.cotovelo)){arm.parent.getWorldQuaternion(q1);const t=V().copy(h).applyQuaternion(q3.copy(q1).invert()),cr=Math.max(0,Math.min(1,(-Math.sign(arm.position.x)*t.x-.38)/.34)),c2=cr*cr*(3-2*cr);if(c2>0)pl.normalize().lerp(V().set(Math.sign(arm.position.x)*.55,-.6,1).normalize().applyQuaternion(q1),c2);}
    pl.addScaledVector(h,-pl.dot(h)).normalize();
    const ca=Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))),sa=Math.sqrt(1-ca*ca);const E=V().copy(S).addScaledVector(h,L1*ca).addScaledVector(pl,L1*sa),up=V().copy(E).sub(S).normalize(),fo=V().copy(S).addScaledVector(h,d).sub(E).normalize();
    arm.parent.getWorldQuaternion(q1).invert();up.applyQuaternion(q1);fo.applyQuaternion(q1);
    q2.setFromUnitVectors(dn,up);q3.copy(q2).invert();const lo=V().copy(fo).applyQuaternion(q3);q2.multiply(q1.setFromAxisAngle(Y,Math.atan2(lo.x,lo.z)));arm.quaternion.slerp(q2,w);
    const be=-Math.acos(Math.max(-1,Math.min(1,up.dot(fo))));el.quaternion.slerp(q1.setFromEuler(e.set(be,0,0)),w);wr.quaternion.slerp(q1.identity(),w);arm.updateMatrixWorld(true);};
  V8.alcanca=alcanca;V8.mira=mira;
  /* gol: 0 a 1, o quanto a mão pode correr pelo cabo até perto da outra. so: só mede, não move o braço. Devolve a distância do ombro ao cabo; o ponto fica em pega.T */
  const pega=(k,G,id,w,gol,so)=>{const M=V8.ARMAS[id],g=M[1];let r=M[2];if(!r)return;if(gol){const sg=r[0]+r[1]>2*g?1:-1,pe=g+sg*10,x=+gol;r=sg>0?[r[0]+(Math.min(pe,r[0])-r[0])*x,r[1]]:[r[0],r[1]+(Math.max(pe,r[1])-r[1])*x];}
    k.armL.updateWorldMatrix(true,false);S.setFromMatrixPosition(k.armL.matrixWorld);F.copy(S);G.updateWorldMatrix(true,false);G.worldToLocal(F);F.set(0,Math.max(-(r[1]-g)*.01,Math.min(-(r[0]-g)*.01,F.y)),0);G.localToWorld(F);const m=F.distanceTo(S);T.copy(F);pega.T.copy(F);if(!so)alcanca(k,1,V().copy(T),w*(m<.75?1:Math.max(0,1-(m-.75)*5)));return m;/* o quanto o cabo está do ombro */};pega.T=V();
  V8.pega=pega;const vai=(o,k,alvo,dt,v)=>o[k]=(o[k]||0)+(alvo-(o[k]||0))*(1-Math.exp(-dt*v));
  /* golpe de arma pesada, com as duas mãos: tempo, mão direita (a partir do meio dos ombros,
     em comprimentos de braço) e para onde vai a ponta. O fio segue sempre o giro. */
  const GOLPE=[
   {w:[1,-.35,0],k:[[0,.22,-.62,.50,.22,.80,.45],[.20,.36,.16,.16,.35,.62,-.70],[.30,.26,.20,.50,.12,1,.10],[.40,.04,-.26,.62,-.12,-.05,1],[.54,-.08,-.54,.46,-.40,-.72,.55],[.72,.02,-.60,.42,-.25,-.35,.80],[1,.22,-.62,.50,.22,.80,.45]]},/* de cima, do ombro direito ao quadril esquerdo */
   {w:[0,1,.12],k:[[0,.10,-.62,.50,-.10,.80,.45],[.20,-.12,-.22,.42,-.86,.34,-.30],[.30,-.06,-.28,.62,-.80,.12,.55],[.40,.04,-.34,.60,-.02,-.02,1],[.54,.20,-.44,.48,.86,-.06,.36],[.72,.20,-.52,.44,.70,.30,.50],[1,.22,-.62,.50,.22,.80,.45]]},/* de volta, da esquerda para a direita */
   /* só o jogador: uma mão só */
   {w:[1,-.6,0],k:[[0,.42,-.52,.42,.10,.55,.80],[.22,.62,.18,-.02,.45,.70,-.55],[.32,.50,.10,.42,.30,.75,.55],[.41,.12,-.16,.92,-.15,-.02,1],[.54,-.30,-.50,.62,-.80,-.45,.35],[.74,-.10,-.62,.52,-.45,-.10,.85],[1,.42,-.52,.42,.10,.55,.80]]},/* 2 diagonal, da direita alta à esquerda baixa */
   {w:[0,1,.12],k:[[0,.42,-.52,.42,.10,.55,.80],[.20,-.34,-.16,.42,-.85,.35,-.30],[.31,-.20,-.16,.66,-.85,.10,.50],[.41,.16,-.20,.90,0,0,1],[.55,.66,-.24,.50,.90,0,.35],[.74,.56,-.42,.42,.50,.30,.70],[1,.42,-.52,.42,.10,.55,.80]]},/* 3 de volta */
   {w:[1,0,0],k:[[0,.36,-.52,.42,.05,.60,.80],[.24,.34,.55,-.10,.05,.55,-.85],[.33,.30,.50,.40,0,.95,.25],[.42,.20,-.02,.94,-.05,.05,1],[.55,.14,-.55,.66,-.08,-.70,.70],[.74,.28,-.62,.50,0,-.10,1],[1,.36,-.52,.42,.05,.60,.80]]},/* 4 de cima */
   {w:[1,0,0],k:[[0,.40,-.50,.40,.05,.40,.90],[.22,.46,-.24,-.05,-.08,.05,1],[.40,.12,-.10,1.02,-.05,-.01,1],[.54,.14,-.13,.96,-.05,0,1],[.76,.34,-.42,.46,0,.15,1],[1,.40,-.50,.40,.05,.40,.90]]}];/* 5 estocada */
  /* o tronco carrega o golpe: abre para trás, solta à frente da mão e volta devagar. [abre, fecha, curva para trás, curva para a frente, avanço] */
  const TRONCO=[[.46,-.42,-.10,.26,.13],[-.44,.38,-.04,.14,.08],[.42,-.46,-.08,.20,.12],[-.42,.40,-.03,.12,.08],[.18,-.12,-.18,.38,.14],[.44,-.50,-.04,.16,.19]],s_=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
  /* as variações do jogador (89zzzz-golpes) entram no fim destas duas listas */
  GOLPE[5].est=1;V8.golpes={GOLPE,TRONCO};
  V8.avanco=()=>{const em=P.em;if(!em||!(em.gol>.01)||!(player.atkT>0)||V8.montado&&V8.montado())return 0;const t=em.fase,A=TRONCO[em.jeito||0][4];return em.gol*(-.35*A*s_(0,.22,t)*(1-s_(.24,.40,t))+A*s_(.24,.42,t)*(1-s_(.56,.96,t)));};
  const BORDAO=new Set(['bordao','cajado','remo','pa','enxada']);
  /* qual golpe: conforme a arma, o lugar na sequência e se as duas mãos estão livres */
  V8.jeitoGolpe=()=>{const M=V8.ARMAS[player.weapon];if(!M)return 0;const n=((player.combo||1)-1)%3,pes=player.atkHeavy||player.charging,fam=M[4],um=V8.tochaL||!V8.duasMaos(player.weapon);
    if(fam==='dagger')return n===1?3:5;if(fam==='polearm'&&!BORDAO.has(player.weapon))return pes&&!V8.tochaL?4:5;if(pes||n===2)return 4;return um?2+n:n;};
  const quadro=(K,t,o)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],A0=K[Math.max(0,i-1)],B1=K[Math.min(K.length-1,i+2)],d=B[0]-A[0],u=Math.max(0,Math.min(1,(t-A[0])/d)),u2=u*u,u3=u2*u;
    for(let j=1;j<7;j++){const m0=i?(B[j]-A0[j])/(B[0]-A0[0])*d:0,m1=i<K.length-2?(B1[j]-A[j])/(B1[0]-A[0])*d:0;o[j-1]=(2*u3-3*u2+1)*A[j]+(u3-2*u2+u)*m0+(3*u2-2*u3)*B[j]+(u3-u2)*m1;}return o;},qd=[0,0,0,0,0,0];
  /* o corpo e o braço no golpe desenhado; devolve para onde vão a ponta e o fio */
  const dg=V(),ug=V(),gd0=V(),gu0=V(),golpeia=(k,em,at,tronco)=>{const t=at?em.fase:1;
    if(tronco){const A=TRONCO[em.jeito||0],ab=s_(0,.24,t),so=s_(.25,.43,t),vo=s_(.55,1,t),y=(A[0]*ab*(1-so)+A[1]*so)*(1-vo),x=(A[2]*ab*(1-so)+A[3]*so)*(1-vo);
      k.waist.quaternion.slerp(q1.setFromEuler(e.set(x*.35,y*.38,0)),em.gol);k.torso.quaternion.slerp(q1.setFromEuler(e.set(x*.65,y*.62,0)),em.gol);if(k.neck)k.neck.quaternion.slerp(q1.setFromEuler(e.set(-x*.6,-y*.7,0)),em.gol);k.g.updateMatrixWorld(true);}
    const g=GOLPE[em.jeito||0],o=quadro(g.k,t,qd);S.setFromMatrixPosition(k.armR.matrixWorld);T.setFromMatrixPosition(k.armL.matrixWorld);const L=k.J.elbowR.position.length()+k.J.wristR.position.length()+.085;k.g.getWorldScale(F);
    k.g.getWorldQuaternion(q2);const al=V().copy(S).add(T).multiplyScalar(.5).add(V().set(o[0],o[1],o[2]).multiplyScalar(L*F.y).applyQuaternion(q2));dg.set(o[3],o[4],o[5]).normalize();ug.set(...g.w).cross(dg).applyQuaternion(q2);dg.applyQuaternion(q2);alcanca(k,0,al,em.gol);};
  /* GUARDA de cada família, na mesma medida dos golpes: mão direita (do meio dos ombros, em comprimentos de braço) e para onde vai a ponta.
     [mão x,y,z, ponta x,y,z, quanto o passo balança, punho em descanso] */
  const GUARDA={
    curta:[.20,-.46,.58,-.12,.42,.90,.030,-.80],/* adaga: à frente e perto da linha do corpo */
    espada:[.34,-.52,.48,-.16,.58,.80,.022,-.62],
    cabeca:[.46,-.40,.24,-.10,.96,.22,.016,-.42],/* machado e maça de uma mão: cabo em pé junto do ombro, a cabeça pesa em cima do punho */
    longa:[.12,-.60,.50,-.14,.66,.74,.018,-.55],/* duas mãos no cabo, à frente do ventre */
    montante:[.26,-.26,.30,.10,.94,-.30,.012,-.5],/* ao lado da cabeça, apoiado nas duas mãos */
    duplo:[.30,-.66,.28,-.58,.72,.36,.012,-.40],/* machado e martelo de duas mãos: atravessado diante do peito */
    haste:[.34,-.74,.20,-.34,.42,.86,.014,-.62]};/* lança: cruzada da direita para a esquerda, medida em 89zzzz-pulso para as duas mãos alcançarem */
  const familia=id=>{const M=V8.ARMAS[id];if(!M)return'espada';const f=M[4],d=!!M[2];return f==='dagger'?'curta':f==='polearm'?'haste':f==='sword'?(M[3]==='alto'?'montante':d?'longa':'espada'):f==='axe'||f==='flail'?(d?'duplo':'cabeca'):'espada';};
  const gA=V(),pesoDe=k=>{if(k===P){const a=ARMORS[player.armor]||{};return a.weight==='pesado'?1:a.weight==='médio'?.5:0;}return k.spec8&&k.spec8.armor?.6:0;};
  const emGuarda=(k,id,w,lume)=>{let n=familia(id);if(lume&&(n==='longa'||n==='duplo'))n=n==='longa'?'espada':'cabeca';const o=GUARDA[n],pe=pesoDe(k),gs=k.gs||{},b=Math.sin((gs.ph||0)*Math.PI*2)*o[6]*Math.min(1,(gs.v||0)/1.2),re=Math.sin((gs.t||0)*1.9)*.010;
    S.setFromMatrixPosition(k.armR.matrixWorld);T.setFromMatrixPosition(k.armL.matrixWorld);const L=k.J.elbowR.position.length()+k.J.wristR.position.length()+.085;k.g.getWorldScale(F);k.g.getWorldQuaternion(q2);
    const al=V().copy(S).add(T).multiplyScalar(.5).add(gA.set(o[0]+.05*pe,o[1]-.04*pe+re+Math.abs(b)*.6,o[2]+b).multiplyScalar(L*Math.abs(F.y)).applyQuaternion(q2));
    dg.set(o[3],o[4]+re*1.5,o[5]).normalize();ug.set(1,0,0).cross(dg).applyQuaternion(q2);dg.applyQuaternion(q2);alcanca(k,0,al,w);return o;};
  V8.guardas={GUARDA,familia};
  /* quanto a mão fecha: o vão do punho foi medido na malha (raio de 27 mm a .9, 21 a 1, 16 a 1,1, 12 a 1,2); o cabo vem de V8.armaCabo, em meia-largura, vezes a escala da peça */
  const CABO={curta:.011,espada:.012,cabeca:.015,longa:.013,montante:.015,duplo:.017,haste:.016};
  V8.fecho=(id,G)=>{if(!V8.ARMAS[id])return 1;const c=V8.armaCabo&&V8.armaCabo(id),m=G&&G.children.find(x=>x.isMesh),r=(c?(c.x+c.z)/2:CABO[familia(id)])*(m?m.scale.x:1);return Math.max(.8,Math.min(1.2,1+(.020-r)*18));};
  /* arma sem ficha na armaria (garrafa, pedra, tocha, corrente): fora do golpe quem manda é o esqueleto antigo */
  const semFicha=(k,G,at,dt,fase,jeito)=>{const em=k.em||(k.em={}),usa=at&&!player.dead&&V8.golpes.nua&&V8.golpes.nua(player.weapon,jeito);if(!(em.gol>.01)){if(em.q0v){G.quaternion.copy(em.q0);em.q0v=0;}else(em.q0||(em.q0=Q())).copy(G.quaternion);}else if(em.q0)em.q0v=1;/* sem q0, o golpe que está acabando é da arma de antes */
    vai(em,'gol',usa?1:0,dt,usa?28:9);if(at)em.fase=fase,em.jeito=jeito;if(at&&!usa&&!player.dead&&jeito===4&&(WEAPONS[player.weapon]||{}).family==='flail')em.gol=Math.max(em.gol,s_(.24,.38,fase));/* a corrente cai como o mangual */if(!(em.gol>.01)||!k.J||!G.visible)return;k.g.updateMatrixWorld(true);golpeia(k,em,at,true);G.parent.updateWorldMatrix(true,false);G.quaternion.copy(em.q0||q1.identity()).slerp(mira(G,dg,ug,q1),em.gol);G.updateMatrixWorld(true);};
  const poe=(k,G,id,at,bl,morto,dt,fase=.5,jeito=0)=>{const M=V8.ARMAS[id];if(!M||!k.J||!G.visible)return;const modo=M[3],fam=M[4],em=k.em||(k.em={});
    const esq=modo==='arco',pai=esq?k.J.wristL:k.J.wristR;if(G.parent!==pai&&pai){pai.add(G);{const g=k===P?V8.PALMA[0]:.012;G.position.x=esq?g:-g;}}
    k.g.updateMatrixWorld(true);k.g.getWorldQuaternion(q2);const f=V().set(0,0,1).applyQuaternion(q2),tiro=modo==='arco'||modo==='besta',haste=fam==='polearm';if(tiro&&k===P&&V8.miraY){f.y=V8.miraY();f.normalize();}
    const EU=k===P,lume=EU&&V8.tochaL,gd=!lume&&!morto&&!at&&!bl&&k.gs&&k.gs.gu>.35&&k.gs.v<4.4&&!tiro;/* em guarda a arma pesada desce do ombro para as duas mãos; correndo, volta ao ombro */const alto=modo==='alto'&&!at&&!bl&&!morto&&!gd,ap=at||bl&&tiro||k===P&&tiro&&!!V8.aponta;em.arco=esq?1:0;vai(em,'alto',alto?1:0,dt,9);vai(em,'ap',ap&&(tiro||haste&&!EU)?1:0,dt,at?26:10);vai(em,'duas',(at||bl||gd)&&M[2]&&!morto&&!lume?1:0,dt,gd?7:16);
    /* descanso */
    if(em.alto>.01){k.armR.quaternion.slerp(q1.setFromEuler(e.set(.10+.35*k.armR.rotation.x*.5,0,.10)),em.alto);k.J.elbowR.quaternion.slerp(q1.setFromEuler(e.set(-1.22,0,0)),em.alto);k.J.wristR.quaternion.slerp(q1.identity(),em.alto);}
    /* arco em guarda, sem puxar: a direita descansa ao lado do corpo, em vez de esticada à frente sem nada */if(esq&&!morto&&k.gs&&k.gs.gu>.01){const r=Math.min(1,k.gs.gu)*(1-em.ap)*(EU?1-(V8.fp||0):1);if(r>.01&&!(EU&&V8.tochaMao&&handTorch.visible)){k.armR.quaternion.slerp(q1.setFromEuler(e.set(-.04,0,Math.max(.13,k.bracoFora||0))),r);k.J.elbowR.quaternion.slerp(q1.setFromEuler(e.set(-.38,0,0)),r);}}
    if(em.ap>.01&&modo==='arco'){/* arco: braço esquerdo estica, direito traz a corda ao queixo */
      const pu=k===P&&V8.puxada?(player.atkT>0?.08:.30+.70*V8.puxada()):at&&k===P?Math.min(1,(1-player.atkT/player.atkDur)*2.2):.35;S.setFromMatrixPosition(k.armL.matrixWorld);const d=V().set(f.z,0,-f.x);/* direita → +x do corpo */
      alcanca(k,1,V().copy(S).addScaledVector(f,.62).addScaledVector(d,.10).setY(S.y+.02),em.ap);em.mao=V().copy(S).addScaledVector(f,.38-.28*pu).addScaledVector(d,.10).setY(S.y+.03);alcanca(k,0,em.mao,em.ap);}
    else if(em.ap>.01&&modo==='besta'){S.setFromMatrixPosition(k.armR.matrixWorld);const d=V().set(f.z,0,-f.x);alcanca(k,0,V().copy(S).addScaledVector(f,.22).addScaledVector(d,-.06).setY(S.y-.06),em.ap);}
    /* o mangual gira pelo esqueleto antigo só até a bola subir; a queda e a volta são as do golpe de cima. A conta antiga acabava com os braços para trás das costas. As variações dele (mg) são desenhadas inteiras */
    const gira=modo==='mangual'&&!(EU&&GOLPE[jeito].mg);if(gira)jeito=4;
    const pesado=!gira&&!tiro&&(EU||!haste&&V8.duasMaos(id));vai(em,'gol',at&&pesado&&!morto?1:0,dt,at?28:9);if(at)em.fase=fase,em.jeito=jeito;if(gira&&at&&!morto)em.gol=Math.max(em.gol,s_(.24,.38,fase));
    /* guarda da família; em primeira pessoa quem enquadra os braços é 89zzq */const gq=k.gs?Math.min(1,Math.max(0,k.gs.gu||0)):0;vai(em,'gua',!tiro&&modo!=='gancho'&&!morto&&!at&&!bl&&gq>.05&&k.gs.v<4.4&&!(EU&&V8.agacha>.5)?gq*(EU?1-(V8.fp||0):1):0,dt,at?24:8);
    if(em.gua>.01){emGuarda(k,id,em.gua,lume);gd0.copy(dg);gu0.copy(ug);}
    if(em.gol>.01)golpeia(k,em,at,EU||gira);
    pai.updateWorldMatrix(true,false);
    /* para onde aponta */
    const b0=modo==='arco'?-.25:modo==='baixo'&&V8.armaGeo(id,k===P?.42:.24).boundingBox.min.y<-.78?-.95:modo==='besta'?-1.05:GUARDA[familia(id)][7];qB.setFromEuler(e.set(b0,0,0));
    if(em.alto>.01)qB.slerp(mira(G,V().copy(Y).addScaledVector(f,.10),f,q1),em.alto);
    if(em.ap>.01)qB.slerp(mira(G,V().copy(f).addScaledVector(Y,haste?-.06:0),Y,q1),em.ap);
    if(em.gua>.01)qB.slerp(mira(G,gd0,gu0,q1),em.gua);
    if(em.gol>.01)qB.slerp(mira(G,dg,ug,q1),em.gol);
    G.quaternion.copy(qB);G.updateMatrixWorld(true);
    /* haste que corta em vez de estocar: a esquerda chega perto da direita, senão ela soltava o cabo e ficava no ar */if(em.duas>.01)pega(k,G,id,em.duas,em.gol>.3&&(!haste||!GOLPE[em.jeito||0].est));
    const co=G.userData.corda;if(co){if(em.ap>.5&&em.mao&&k===P){F.copy(em.mao);G.worldToLocal(F);co.poe([F.x,F.y,F.z]);co.f.visible=player.arrows>0&&!(player.atkT>0);co.f.position.copy(F);co.f.rotation.set(0,0,0);}else{co.poe(co.R0);co.f.visible=false;}}};
  V8.posaArma=poe;
  /* o golpe do inimigo chega à frente no instante em que o dano dele conta (faltando .34 s) */
  const bate=(o,k)=>{if(!(o.atkT>0))return 1;const M=k.atM||o.atkT,f=1-o.atkT/M,h=Math.max(.2,1-.34/M);return f<h?f/h*.42:.42+(f-h)/(1-h)*.58;};
  const _p=V8.poseAll;
  V8.poseAll=function(dt){_p(dt);if(!(dt>0))return;dt=Math.min(dt,.05);
    if(V8.arma&&V8.arma.fora);/* guardada ou a caminho: quem a põe é 89zz4 */
    else if(P.sword.userData.arma&&!(V8.cena&&V8.cena.maos)){const id=P.sword.userData.arma;poe(P,P.sword,id,player.atkT>0||player.charging,player.blocking,player.dead,dt,player.atkT>0?1-player.atkT/player.atkDur:.2,V8.jeitoGolpe());
      const u=V8.armaria.dele.userData.u.uGasto,mx=weaponMaxDur(id),q=durability[id]??mx;u.value=Math.max(0,Math.min(1,1-q/mx));}
    else if(P.J.wristR){if(P.sword.parent!==P.J.wristR)P.J.wristR.add(P.sword);if(!(V8.cena&&V8.cena.maos))semFicha(P,P.sword,player.atkT>0,dt,player.atkT>0?1-player.atkT/player.atkDur:1,V8.jeitoGolpe());}
    /* com as duas mãos ocupadas o escudo não fica no braço */
    const es=P.shield.children[0];if(es)es.visible=!V8.duasMaos(player.weapon);
    for(const o of enemies){const k=o.k;if(!k||!k.armaId||!k.g.visible||!k.g.parent||o.zone!==player.zone)continue;if(Math.hypot(k.g.position.x-player.pos.x,k.g.position.z-player.pos.z)>26)continue;if(k.shield&&V8.ARMAS[k.armaId]&&V8.ARMAS[k.armaId][2]&&V8.duasMaos(k.armaId))k.shield.visible=false;if(o.atkT>(k.at0||0))k.atM=o.atkT;k.at0=o.atkT;poe(k,k.sword,k.armaId,o.atkT>0,false,o.dead,dt,bate(o,k));}};
  /* o golpe segue a arma: as famílias de adaga, haste, machado, mangual, arco e besta existiam no rig e nunca eram chamadas */
  const _ta=tryAttack;tryAttack=function(h,c){const t=player.atkT;_ta(h,c);if(t<=0&&player.atkT>0&&V8.ARMAS[player.weapon])P.atkFamily=WEAPONS[player.weapon].family;};
}
