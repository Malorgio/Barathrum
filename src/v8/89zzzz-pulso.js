/* ---------- V8.89zzzz — O PULSO DE QUEM SEGURA ALGUMA COISA ----------
   Pedido de Felipe (01/01/2027): "a empunhadura de itens distorce braço gerando estranheza". A mão era torcida até o cabo
   caber no túnel dos dedos, 50 graus em repouso e quase 70 no golpe, toda no pulso: ela pendia da manga como se estivesse
   quebrada. Nos inimigos era o contrário: o pulso ficava reto e o cabo atravessava os dedos.
   Aqui o braço faz o que o de gente faz. O antebraço gira no próprio eixo até o polegar olhar para onde a arma vai, metade no
   cotovelo e metade no pulso; o pulso inclina só o que um pulso inclina; o cabo fica um pouco atravessado na palma; e o que
   faltar a arma acompanha. Vale para todo corpo que segura arma, escudo ou tocha.
   Última camada da pose: roda depois de todas e desfaz o que fez antes de a pose seguinte começar. */
pulso:{
  if(!P||!P.J||!P.J.wristR||!V8.mira){console.warn('pulso sem braço');break pulso;}
  const {clamp,ss}=V8,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
  const qF=Q(),qA=Q(),qB=Q(),qG=Q(),t=V(),d=V(),h=V(),g0=V(),g1=V(),eT=new THREE.Euler(),I=new THREE.Matrix4();
  /* limites em radianos. ul: para o lado do mindinho; ra: para o do polegar; in: quanto o cabo se atravessa na palma */
  const CALMO={ul:.30,ra:.22,in:.32},GOLPE={ul:.44,ra:.38,in:.95},LIM={ul:0,ra:0,in:0},SUP=1.35,PRO=1.55;
  const limite=g=>{for(const k in LIM)LIM[k]=CALMO[k]+(GOLPE[k]-CALMO[k])*clamp(g,0,1);if(g<0)LIM.in=.10;/* defesa: cabo reto na mão */return LIM;};
  /* o que foi mexido, por corpo, para desfazer */
  const feito=new Map(),guarda=(k,o)=>{let m=feito.get(k);if(!m)feito.set(k,m=new Map());if(!m.has(o))m.set(o,[o.quaternion.clone(),o.position.clone()]);};
  const desfaz=k=>{const m=feito.get(k);if(!m)return;for(const[o,q]of m){o.quaternion.copy(q[0]);o.position.copy(q[1]);}feito.delete(k);};
  const est=[new WeakMap(),new WeakMap()];/* corpo inteiro; primeira pessoa */
  /* l: 1 esquerda, 0 direita. dir: para onde o polegar deve olhar, no mundo. Devolve em d o rumo do polegar depois de posto */
  const mao=(k,l,dir,w,L,dt,olho=0)=>{const el=l?k.J.elbowL:k.J.elbowR,wr=l?k.J.wristL:k.J.wristR;if(!el||!wr||w<.01)return false;guarda(k,el);guarda(k,wr);
    el.updateWorldMatrix(true,false);el.getWorldQuaternion(qF);t.copy(dir).applyQuaternion(qA.copy(qF).invert()).normalize();
    /* giro do antebraço: palma para baixo (PRO) ou para cima (SUP). Com a arma quase na linha do braço ele não decide nada, e some */
    const r=Math.hypot(t.x,t.z),s=l?-1:1;let gi=clamp(s*Math.atan2(t.x,t.z),-PRO,SUP)*ss(.06,.34,r);
    let in_=clamp(Math.atan2(-t.y,Math.max(1e-4,r))*.62,-L.ra,L.ul);
    /* nenhuma troca de lado corta seco */
    if(dt){const E=est[olho];let e=E.get(wr);if(!e)E.set(wr,e={g:gi,i:in_});const q=dt>0?1-Math.exp(-dt*26):0;/* negativo: repete o que acabou de decidir */gi=e.g+=(gi-e.g)*q;in_=e.i+=(in_-e.i)*q;}gi*=s;
    el.quaternion.multiply(qA.setFromAxisAngle(Y,gi*.5*w));qB.setFromAxisAngle(Y,gi*.5).multiply(qA.setFromAxisAngle(X,in_));wr.quaternion.slerp(qB,w);el.updateMatrixWorld(true);
    d.copy(Z).transformDirection(wr.matrixWorld);return true;};
  /* a coisa presa no pulso fica para onde apontava, até o limite de atravessar na palma; daí em diante ela acompanha a mão */
  const firma=(G,q0,dir,lim)=>{const an=d.angleTo(dir);if(an>lim){h.crossVectors(dir,d);if(h.lengthSq()>1e-8)q0.premultiply(qA.setFromAxisAngle(h.normalize(),an-lim));}
    G.parent.getWorldQuaternion(qB).invert();G.quaternion.copy(qB).multiply(q0);G.updateMatrixWorld(true);};
  /* na defesa a ponta cai um pouco para a frente, e o pomo sai de cima do pulso */
  const tomba=(G,wr,x)=>{if(x<.005)return;h.copy(X).transformDirection(wr.matrixWorld);G.getWorldQuaternion(qG).premultiply(qA.setFromAxisAngle(h,-x));G.parent.getWorldQuaternion(qB).invert();G.quaternion.copy(qB).multiply(qG);G.updateMatrixWorld(true);};
  /* arma na mão. eixo: o lado da arma que vai com o polegar (−y é a ponta; no arco o cabo é z) */
  const PT=V(0,-1,0),rumo=V(),arma=(k,G,l,w,gol,dt,arco,olho)=>{const eixo=arco?Z:PT;const wr=l?k.J.wristL:k.J.wristR;if(!G||!wr||G.parent!==wr||w<.01)return false;guarda(k,G);G.updateWorldMatrix(true,false);G.getWorldQuaternion(qG);rumo.copy(eixo).applyQuaternion(qG);
    const L=limite(gol);if(!mao(k,l,rumo,w,L,dt,olho))return false;firma(G,qG,rumo,L.in+(1-w)*3);return true;};
  /* a outra mão no cabo, que pode ter saído do lugar quando a arma acompanhou a primeira */
  const palma=(k,l,o)=>{const q=k===P?V8.PALMA:[.012,-.088,.014];return o.set(l?q[0]:-q[0],q[1],q[2]).applyMatrix4((l?k.J.wristL:k.J.wristR).matrixWorld);};
  const outra=(k,G,id,w,gol,dt,olho)=>{guarda(k,k.armL);guarda(k,k.J.elbowL);guarda(k,k.J.wristL);V8.pega(k,G,id,w,gol);G.getWorldQuaternion(qG);rumo.copy(PT).applyQuaternion(qG);palma(k,1,g0);if(!mao(k,1,rumo,w,limite(1),dt,olho))return;
    /* o pulso inclinado tirou a palma do cabo: o braço corrige o que ela andou, e a mão se acerta de novo */
    palma(k,1,g1);G.getWorldPosition(h);const u=g1.clone().sub(h),f=u.dot(rumo);u.addScaledVector(rumo,-f);if(u.length()<.30){V8.alcanca(k,1,g0.sub(u),w);mao(k,1,rumo,w,limite(1),-1,olho);}};
  /* escudo: a mão fecha no punho atrás da tábua, que corre de pé. A tábua não gira, só vai junto com a palma */
  const MA=V(0,-.082,.018),escudo=(k,e,w,dt,olho)=>{const wr=k.J.wristL;if(!e||!e.visible||!e.parent||!wr||e.userData.fora||e.parent===k.torso)return;guarda(k,e);e.updateWorldMatrix(true,false);wr.updateWorldMatrix(true,false);g0.copy(MA).applyMatrix4(wr.matrixWorld);e.getWorldQuaternion(qG);rumo.copy(Y).applyQuaternion(qG);
    if(!mao(k,1,rumo,w,limite(.35),dt,olho))return;/* o punho da tábua vai do pulso, onde ela pousa, para dentro dos dedos */palma(k,1,g1);g1.sub(g0).multiplyScalar(w);e.parent.updateWorldMatrix(true,false);e.getWorldPosition(h).add(g1).applyMatrix4(I.copy(e.parent.matrixWorld).invert());e.position.copy(h);e.parent.getWorldQuaternion(qB).invert();e.quaternion.copy(qB).multiply(qG);e.updateMatrixWorld(true);};
  /* arma de duas mãos em guarda: a direita ficava ao lado do quadril, longe demais, e a esquerda fechava no ar. As duas vêm para a frente
     do corpo, a haste cruzada da direita para a esquerda. Mão a partir do meio dos ombros, em comprimentos de braço, e rumo da ponta */
  const G2={haste:[.34,-.74,.20,-.34,.42,.86],outra:[.16,-.66,.44,-.16,.78,.60]},q2=Q(),q3=Q(),m=V(),guarda2=(k,G,id,w)=>{if(w<.02)return;const o=V8.guardas?V8.guardas.GUARDA[V8.guardas.familia(id)]/* a mesma tabela de 89ra: uma guarda por família */:V8.ARMAS[id][4]==='polearm'?G2.haste:G2.outra,S=k.gs||{};guarda(k,k.armR);guarda(k,k.J.elbowR);guarda(k,k.J.wristR);guarda(k,G);
    k.g.getWorldQuaternion(q2);k.armR.updateWorldMatrix(true,false);k.armL.updateWorldMatrix(true,false);const e=m.setFromMatrixPosition(k.armR.matrixWorld).add(g0.setFromMatrixPosition(k.armL.matrixWorld)).multiplyScalar(.5),B=(k.J.elbowR.position.length()+k.J.wristR.position.length()+.085)*k.g.scale.y,mv=ss(.1,1.6,S.v||0);
    /* respira parado, balança com o passo */e.add(g0.set(o[0]+.03*mv*Math.sin(6.2832*(S.ph||0)),o[1]+.012*Math.sin((S.t||0)*1.6)+.03*mv*Math.cos(12.566*(S.ph||0)),o[2]).multiplyScalar(B).applyQuaternion(q2));
    V8.alcanca(k,0,e,w);k.J.wristR.updateWorldMatrix(true,false);g0.set(o[3],o[4],o[5]).normalize();g1.set(1,0,0).cross(g0).applyQuaternion(q2);G.quaternion.slerp(V8.mira(G,g0.applyQuaternion(q2),g1,q3),w);G.updateMatrixWorld(true);};
  /* golpe de duas mãos que leva o cabo para longe da esquerda (estocada da lança, mangual no alto): a esquerda corre pelo cabo e, se
     ainda não chega, a direita cede o que falta, com a arma apontando para o mesmo lado. Vem antes de a mão se acertar */
  const chega=k=>(k.J.elbowL.position.length()+k.J.wristL.position.length()+(k===P?.111:.085))*.93;
  /* na estocada a esquerda só corre pelo cabo o que for preciso para não soltar: 0 a 1 */
  const corre=(k,G,id)=>{const al=chega(k);if(V8.pega(k,G,id,0,0,1)<=al)return 0;if(V8.pega(k,G,id,0,1,1)>al)return 1;let a=0,b=1;for(let i=0;i<6;i++){const c=(a+b)/2;if(V8.pega(k,G,id,0,c,1)>al)a=c;else b=c;}return b;};
  const CT=[0,0,0],cede=(k,G,id,w,gol,es)=>{if(w<.02)return;const m=V8.pega(k,G,id,0,gol,1),f=Math.max(0,m-chega(k));if(!f&&!es)return;
    guarda(k,k.armR);guarda(k,k.J.elbowR);guarda(k,k.J.wristR);guarda(k,G);G.getWorldQuaternion(q2);G.getWorldPosition(h);g0.setFromMatrixPosition(k.armL.matrixWorld).sub(V8.pega.T).normalize().multiplyScalar(f*w).add(h);
    /* na estocada o cotovelo fica atrás da haste: sobe na alta, desce na baixa, e o antebraço empurra na linha dela */let ct=V8.cotovelo;if(es&&k===P){k.g.getWorldQuaternion(q3).invert();g1.copy(PT).applyQuaternion(q2).applyQuaternion(q3);CT[0]=.45-2*g1.x;CT[1]=-.25-2*g1.y;CT[2]=-.1-2*g1.z;V8.cotovelo=CT;}
    V8.alcanca(k,0,g0,(es?1:ss(0,.06,f))*w);V8.cotovelo=ct;G.parent.updateWorldMatrix(true,false);G.parent.getWorldQuaternion(q3).invert();G.quaternion.copy(q3).multiply(q2);G.updateMatrixWorld(true);};
  V8.pulso={mao,cede,guarda2,G2,arma,outra,escudo,desfaz,CALMO,GOLPE,rumoMao:d};

  /* ================= O JOGADOR ================= */
  const sela=()=>V8.montado&&!!V8.montado(1),nada=()=>V8.nado&&(V8.nado.on||V8.nado.w>.01),rola=()=>player.rollT>0||!!(V8.esquiva&&V8.esquiva.on),cria=()=>typeof creatorOpen!=='undefined'&&creatorOpen;
  const fichaDe=()=>V8.ARMAS[player.weapon],tocha=V();let pr=0,pom=0;
  /* a tocha é posta no mundo (79-fogo): a mão vai ao rumo dela, lido no corpo sem espelho */
  const daTocha=(w,dt,olho)=>{if(!handTorch.visible||torchMode()!=='hand')return false;const D=V8.tochaMao?1:0,q=V8.tochaInc;P.g.getWorldQuaternion(qG);tocha.set(0,1,0).applyEuler(eT.set(q[0],0,(D?-1:1)*q[1],'YXZ')).applyQuaternion(qG);return mao(P,D?0:1,tocha,w,limite(.6),dt,olho)||true;};V8.pulso.tocha=daTocha;
  const heroi=dt=>{if(player.dead||rola()||nada()||sela()||!P.J.wristR)return;const vira=P.g.scale.x<0;if(vira){P.g.scale.x*=-1;P.g.updateMatrixWorld(true);}
    const G=P.sword,M=fichaDe(),A=V8.arma,em=P.em||{},arco=M&&M[3]==='arco',de=player.blocking&&!(player.atkT>0)&&!(em.gol>.05),gol=de?-1:Math.max(em.gol||0,em.ap||0,player.charging?.7:0);
    /* saindo da bainha a mão chega à pegada junto com a arma */
    const w=A&&A.fora?ss(.70,.97,A.u):1;
    if(G&&G.visible&&player.weapon!=='funda'&&!V8.gestoOn){const g2=M&&M[2]&&!V8.tochaL&&!arco&&M[3]!=='besta'?(em.duas||0)*(1-(em.gol||0))*(1-(pr+=((player.blocking||player.charging||player.atkT>0/* o mangual golpeia sem passar por em.gol */?1:0)-pr)*(1-Math.exp(-dt*12)))):0;guarda2(P,G,player.weapon,g2);const duas=!arco&&em.duas>.01&&!V8.tochaL&&M&&M[2],es=duas&&M[4]==='polearm'&&V8.golpes.GOLPE[em.jeito||0].est,pg=es?corre(P,G,player.weapon)*(em.gol||0):em.gol>.3||M&&M[3]==='mangual'&&player.atkT>0?1:0;if(duas&&(em.gol>.01||player.atkT>0))cede(P,G,player.weapon,em.duas*(M[3]==='mangual'?1:em.gol),pg,es);const posta=arma(P,G,arco?1:0,w,gol,dt,arco);pom+=((de&&!arco&&M&&!M[2]&&M[3]!=='besta'?1:0)-pom)*(1-Math.exp(-dt*16));if(posta&&!arco)tomba(G,P.J.wristR,.42*pom*w);if(posta&&duas){/* a outra mão volta ao cabo, que pode ter saído do lugar */
        outra(P,G,player.weapon,em.duas,pg,dt);}}
    if(daTocha(1,dt));
    else if(P.shield&&P.shield.visible&&!(em.duas>.3)&&!arco&&!V8.gestoOn)escudo(P,P.shield,1,dt);
    if(vira)P.g.scale.x*=-1;P.g.updateMatrixWorld(true);};

  /* ================= OS OUTROS ================= */
  const outros=dt=>{const px=player.pos.x,pz=player.pos.z;
    for(const o of enemies){const k=o.k;if(!k||!k.J||!k.J.wristR||!k.armaId||!k.sword||!k.g.visible||!k.g.parent||o.dead||o.zone!==player.zone||Math.hypot(k.g.position.x-px,k.g.position.z-pz)>26)continue;
      const M=V8.ARMAS[k.armaId],em=k.em||{},arco=M&&M[3]==='arco';if(k.sword.visible&&M&&M[2]&&!arco&&M[3]!=='besta')guarda2(k,k.sword,k.armaId,(em.duas||0)*(1-(em.gol||0))*(o.atkT>0?0:1));if(k.sword.visible&&arma(k,k.sword,arco?1:0,1,Math.max(em.gol||0,em.ap||0,o.atkT>0?1:0),dt,arco)&&!arco&&em.duas>.01&&M&&M[2]){outra(k,k.sword,k.armaId,em.duas,false,dt);}
      if(k.shield&&k.shield.visible&&k.shield.userData.mao&&!(em.duas>.3))escudo(k,k.shield,1,dt);}};

  /* ================= OS CORPOS ESCULPIDOS =================
     Cavaleiro, guardas, caçador, emboscada, mercenários, esqueletos: a pose deles põe a mão inteira na linha da lâmina, e o pulso
     chegava a 93 graus com o Cavaleiro parado. A palma e a arma ficam onde a pose mandou; o pulso para no limite e o braço se refaz até
     ela. Roda quando a pose está pronta, antes de ir para os ossos. Deitado, agachado ou de mãos no chão, nada muda */
  const G0=V8.gundar;if(G0&&G0.Corpo&&G0.doisOssos){const{Corpo,doisOssos}=G0,BR=.45,SO=.70,ATR=.95,FORA=new Set([G0.OSSOS,V8.vazio&&V8.vazio.OSSOS,...(V8.mortos&&Array.isArray(V8.mortos.OSSOS)?V8.mortos.OSSOS:[])]);
    const e0=V(),e1=V(),p0=V(),alvo=V(),po=V(),ei=V(),K=V(),W=V(),B=Q(),A=Q(),D=Q(),N=Q(),O=Q(),de=(o,a)=>o.set(a[0],a[1],a[2]);
    /* mão B sobre o antebraço A, com a dobra até lim; devolve a dobra que havia */
    const dobra=(A,B,lim,o)=>{e1.copy(e0).applyQuaternion(A);ei.copy(e0).applyQuaternion(B);const g=e1.angleTo(ei);o.copy(B);if(g>lim){ei.cross(e1);if(ei.lengthSq()<1e-9)return g;o.premultiply(qA.setFromAxisAngle(ei.normalize(),g-lim));}return g;};
    const filhos=new WeakMap(),presos=C=>{let f=filhos.get(C.def);if(!f){f={};for(const s of'DE')f[s]=C.nomes.filter(n=>C.def[n][0]==='mao'+s);filhos.set(C.def,f);}return f;};
    const acerta=C=>{const d=C.def;if(!d.maoD||!d.maoE||!d.anteD||!d.bracoD||!d.bacia||d.dedosD||FORA.has(d)||!C.raiz||!C.polos||!C.polos.bracoD||C.raiz.y<d.bacia[1][1]*.56)return;const ch=(1-ss(.56,.72,C.raiz.y/d.bacia[1][1]))*2.6;
      const agora=performance.now(),pe=C.pulsoE||(C.pulsoE={t:-1e9,D:V(),E:V()}),pq=agora-pe.t>250?1:1-Math.exp((pe.t-agora)*.022);pe.t=agora;
      for(const s of'DE'){const m='mao'+s,an='ante'+s,br='braco'+s;if(!C.rot[m]||!C.rot[an]||C.livre[m])continue;B.copy(C.rot[m]);de(e0,d[m][1]).sub(de(W,d[an][1])).normalize();p0.copy(e0).multiplyScalar(.09);const j=C.junta(m);alvo.copy(p0).applyQuaternion(B).add(j);
        const L=presos(C)[s],tem=L.filter(n=>!/^garra/.test(n)&&(!C.livre[n]||C.livre[n].distanceTo(alvo)<.9)),lim=(s==='D'&&tem.length?BR:SO)+ch;if(dobra(C.rot[an],B,lim,N)<=lim){pe[s].multiplyScalar(1-pq);continue;}
        const onde=tem.map(n=>[n,(C.rot[n]||B).clone(),C.junta(n)]),S=C.junta(br),T=V();
        for(let i=0;i<4;i++){T.copy(alvo).sub(W.copy(p0).applyQuaternion(N));K.copy(C.junta(an)).sub(S);h.copy(T).sub(S).normalize();po.copy(K).addScaledVector(h,-K.dot(h));if(po.lengthSq()<1e-6)po.set(s==='D'?-1:1,-1,-.5);if(i===3)/* o quanto o braço sai da pose muda aos poucos */T.copy(pe[s].lerp(T.sub(j),pq)).add(j);doisOssos(C,br,an,m,T.clone(),po.clone());dobra(C.rot[an],B,lim,N);}
        C.gira(m,N.clone());D.copy(N).multiply(O.copy(B).invert());const ex=2*Math.acos(Math.min(1,Math.abs(D.w)));
        /* o que a mão segura fica parado na palma; só acompanha o que passar do que um cabo se atravessa nela */
        const k=ex>ATR?(ex-ATR)/ex:0;O.identity().slerp(D,k);W.copy(p0).applyQuaternion(N).add(C.junta(m)).sub(alvo);
        for(const[n,q,p]of onde){C.gira(n,q.premultiply(O));if(!C.livre[n])(C.pulsoL||(C.pulsoL=new Set())).add(n);C.livre[n]=p.sub(alvo).applyQuaternion(O).add(alvo).add(W);}
        for(const n of L)if(/^garra/.test(n)&&C.rot[n])C.gira(n,C.rot[n].clone().premultiply(D));
        for(const[o,x,y,w]of[['omb'+s,'peito',br,.55],['cot'+s,br,an,.5]])if(d[o]&&C.rot[o])C.gira(o,C.rotDe(x).clone().slerp(C.rotDe(y),w));}};
    V8.pulso.acerta=acerta;const _ap=Corpo.prototype.aplica;Corpo.prototype.aplica=function(){try{acerta(this);}catch(e){if(!V8.pulso.erro)console.warn('pulso do corpo',V8.pulso.erro=e);}/* peça que eu soltei e a pose não soltou volta ao lugar no osso */const u=this.pulsoL;if(u)for(const n of u)if(!this.livre[n]){const q=this.def[n],o=this.def[q[0]][1];this.osso[n].position.set(q[1][0]-o[0],q[1][1]-o[1],q[1][2]-o[2]);u.delete(n);}return _ap.apply(this,arguments);};}

  const _ar=animateRig;animateRig=function(k){if(feito.size)desfaz(k);return _ar.apply(this,arguments);};
  const _pa=V8.poseAll;V8.poseAll=function(dt){for(const k of[...feito.keys()])desfaz(k);_pa(dt);if(!(dt>0))return;const D=Math.min(dt,.05);if(!cria())heroi(D);outros(D);};
}
