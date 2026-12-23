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
    arm.updateWorldMatrix(true,false);S.setFromMatrixPosition(arm.matrixWorld);const L1=el.position.length(),L2=wr.position.length()+.085,h=n.copy(alvo).sub(S);let d=h.length();const mx=(L1+L2)*.995;d=Math.max(.12,Math.min(mx,d));h.normalize();
    k.g.getWorldQuaternion(q2);pl.set(l?-.55:.55,-1,-.35).applyQuaternion(q2);pl.addScaledVector(h,-pl.dot(h)).normalize();
    const ca=Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))),sa=Math.sqrt(1-ca*ca);const E=V().copy(S).addScaledVector(h,L1*ca).addScaledVector(pl,L1*sa),up=V().copy(E).sub(S).normalize(),fo=V().copy(S).addScaledVector(h,d).sub(E).normalize();
    arm.parent.getWorldQuaternion(q1).invert();up.applyQuaternion(q1);fo.applyQuaternion(q1);
    q2.setFromUnitVectors(dn,up);q3.copy(q2).invert();const lo=V().copy(fo).applyQuaternion(q3);q2.multiply(q1.setFromAxisAngle(Y,Math.atan2(lo.x,lo.z)));arm.quaternion.slerp(q2,w);
    const be=-Math.acos(Math.max(-1,Math.min(1,up.dot(fo))));el.quaternion.slerp(q1.setFromEuler(e.set(be,0,0)),w);wr.quaternion.slerp(q1.identity(),w);arm.updateMatrixWorld(true);};
  const pega=(k,G,id,w)=>{const M=V8.ARMAS[id],g=M[1],r=M[2];if(!r)return;k.armL.updateWorldMatrix(true,false);S.setFromMatrixPosition(k.armL.matrixWorld);let m=9;for(let i=0;i<=6;i++){const y=r[0]+(r[1]-r[0])*i/6;F.set(0,-(y-g)*.01,0);G.localToWorld(F);const d=F.distanceTo(S);if(d<m){m=d;T.copy(F);}}alcanca(k,1,V().copy(T),w*(m<.75?1:Math.max(0,1-(m-.75)*5)));};
  const vai=(o,k,alvo,dt,v)=>o[k]=(o[k]||0)+(alvo-(o[k]||0))*(1-Math.exp(-dt*v));
  const poe=(k,G,id,at,bl,morto,dt)=>{const M=V8.ARMAS[id];if(!M||!k.J||!G.visible)return;const modo=M[3],fam=M[4],em=k.em||(k.em={});
    const esq=modo==='arco',pai=esq?k.J.wristL:k.J.wristR;if(G.parent!==pai&&pai){pai.add(G);G.position.x=(esq?.012:-.012);}
    k.g.updateMatrixWorld(true);k.g.getWorldQuaternion(q2);const f=V().set(0,0,1).applyQuaternion(q2),tiro=modo==='arco'||modo==='besta',haste=fam==='polearm';
    const alto=modo==='alto'&&!at&&!bl&&!morto,ap=at||bl&&tiro||k===P&&tiro&&!!V8.aponta;em.arco=esq?1:0;vai(em,'alto',alto?1:0,dt,9);vai(em,'ap',ap&&(tiro||haste)?1:0,dt,at?26:10);vai(em,'duas',(at||bl)&&M[2]&&!morto?1:0,dt,16);
    /* descanso */
    if(em.alto>.01){k.armR.quaternion.slerp(q1.setFromEuler(e.set(.10+.35*k.armR.rotation.x*.5,0,.10)),em.alto);k.J.elbowR.quaternion.slerp(q1.setFromEuler(e.set(-1.22,0,0)),em.alto);k.J.wristR.quaternion.slerp(q1.identity(),em.alto);}
    if(em.ap>.01&&modo==='arco'){/* arco: braço esquerdo estica, direito traz a corda ao queixo */
      const pu=at&&k===P?Math.min(1,(1-player.atkT/player.atkDur)*2.2):.35;S.setFromMatrixPosition(k.armL.matrixWorld);const d=V().set(f.z,0,-f.x);/* direita → +x do corpo */
      alcanca(k,1,V().copy(S).addScaledVector(f,.62).addScaledVector(d,.10).setY(S.y+.02),em.ap);em.mao=V().copy(S).addScaledVector(f,.38-.28*pu).addScaledVector(d,.10).setY(S.y+.03);alcanca(k,0,em.mao,em.ap);}
    else if(em.ap>.01&&modo==='besta'){S.setFromMatrixPosition(k.armR.matrixWorld);const d=V().set(f.z,0,-f.x);alcanca(k,0,V().copy(S).addScaledVector(f,.22).addScaledVector(d,-.06).setY(S.y-.06),em.ap);}
    pai.updateWorldMatrix(true,false);
    /* para onde aponta */
    const b0=modo==='arco'?-.25:modo==='baixo'&&V8.armaGeo(id,k===P?.42:.24).boundingBox.min.y<-.78?-.95:modo==='besta'?-1.05:-.62;qB.setFromEuler(e.set(b0,0,0));
    if(em.alto>.01)qB.slerp(mira(G,V().copy(Y).addScaledVector(f,.10),f,q1),em.alto);
    if(em.ap>.01)qB.slerp(mira(G,V().copy(f).addScaledVector(Y,haste?-.06:0),Y,q1),em.ap);
    G.quaternion.copy(qB);G.updateMatrixWorld(true);
    if(em.duas>.01)pega(k,G,id,em.duas);
    const co=G.userData.corda;if(co){if(em.ap>.5&&em.mao&&k===P){F.copy(em.mao);G.worldToLocal(F);co.poe([F.x,F.y,F.z]);co.f.visible=player.arrows>0;co.f.position.copy(F);co.f.rotation.set(0,0,0);}else{co.poe(co.R0);co.f.visible=false;}}};
  const _p=V8.poseAll;
  V8.poseAll=function(dt){_p(dt);if(!(dt>0))return;dt=Math.min(dt,.05);
    if(P.sword.userData.arma&&!(V8.cena&&V8.cena.maos)){const id=P.sword.userData.arma;poe(P,P.sword,id,player.atkT>0||player.charging,player.blocking,player.dead,dt);
      const u=V8.armaria.dele.userData.u.uGasto,mx=weaponMaxDur(id),q=durability[id]??mx;u.value=Math.max(0,Math.min(1,1-q/mx));}
    else if(P.sword.parent!==P.J.wristR&&P.J.wristR)P.J.wristR.add(P.sword);
    /* com as duas mãos ocupadas o escudo não fica no braço */
    const es=P.shield.children[0];if(es)es.visible=!V8.duasMaos(player.weapon);
    for(const o of enemies){const k=o.k;if(!k||!k.armaId||!k.g.visible||!k.g.parent||o.zone!==player.zone)continue;if(Math.hypot(k.g.position.x-player.pos.x,k.g.position.z-player.pos.z)>26)continue;poe(k,k.sword,k.armaId,o.atkT>0,false,o.dead,dt);}};
  /* o golpe segue a arma: as famílias de adaga, haste, machado, mangual, arco e besta existiam no rig e nunca eram chamadas */
  const _ta=tryAttack;tryAttack=function(h,c){const t=player.atkT;_ta(h,c);if(t<=0&&player.atkT>0&&V8.ARMAS[player.weapon])P.atkFamily=WEAPONS[player.weapon].family;};
}
