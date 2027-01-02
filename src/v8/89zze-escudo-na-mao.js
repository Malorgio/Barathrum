/* ---------- V8.89zze — O ESCUDO NA MÃO ----------
   Antes o escudo ia preso ao meio do antebraço, afastado, e girava com ele: a mão ficava solta ao lado
   e o escudo de pipa deitava quando o braço dobrava. Agora o punho fecha numa empunhadura atrás do centro.
   De pé ou andando, a face olha para fora; em guarda ela vai para a frente; aparando, fecha de vez.
   Tamanho de escudo de verdade, em metros de altura. Vale para o herói e para quem mais usa escudo. */
escudoNaMao:{
  if(!V8.escudoMalha||!P||!P.J||!P.J.wristL||!P.shield){console.warn('escudo sem mão');break escudoNaMao;}
  const {clamp,mix,ss}=V8,/* no corpo de 2,07 m */ALT={broquel:.48,pequeno:.90,grande:1.28,torre:1.38,redondo:1.0,barril:.84,porta:1.12},CIMA={grande:-.20,torre:-.19,pequeno:-.06},M={};V8.escudoAlt=ALT;
  const mede=(g,id)=>M[id+g.uuid]||(M[id+g.uuid]=(()=>{const p=g.attributes.position;let a=1e9,b=-1e9,c=-1e9;for(let i=0;i<p.count;i++){const y=p.getY(i);a=Math.min(a,y);b=Math.max(b,y);}const cy=(a+b)/2,h=b-a;for(let i=0;i<p.count;i++)if(Math.hypot(p.getY(i)-cy,p.getZ(i))<h*.10)c=Math.max(c,p.getX(i));return{cy,k:(ALT[id]||.8)/h,c:c>-1e8?c:0};})());
  const cabo=new THREE.CylinderGeometry(.013,.013,.15,8),couro=new THREE.MeshStandardMaterial({color:0x2e1f14,roughness:.9}),pe=new THREE.BoxGeometry(.040,.016,.020);
  const punho=(m,q)=>{const h=new THREE.Group(),c=new THREE.Mesh(cabo,couro);h.add(c);for(const s of[-1,1]){const t=new THREE.Mesh(pe,couro);t.position.set(-.018,s*.068,0);h.add(t);}h.scale.setScalar(1/q.k);h.position.set(-m.position.x/q.k,-m.position.y/q.k,0);m.add(h);};
  const arruma=(m,id)=>{const q=mede(m.geometry,id);m.scale.setScalar(q.k);m.position.set(-q.c*q.k-(id==='broquel'?.062:.088),-q.cy*q.k+(CIMA[id]||0),0);punho(m,q);};
  const _bs=V8.buildShield;V8.buildShield=t=>{_bs(t);const m=P.shield.children[0];if(m&&m.geometry&&t!=='nenhum')arruma(m,m.userData.tipo);};V8.buildShield(player.shieldType);
  const v=new THREE.Vector3(),qA=new THREE.Quaternion(),qB=new THREE.Quaternion(),mi=new THREE.Matrix4(),E=new THREE.Euler(0,0,0,'YXZ');
  /* punho no centro; a tábua fica em pé, virada para onde interessa */
  const d=new THREE.Vector3(),el=new THREE.Vector3();
  const poe=(k,e,g,b,olho=0)=>{const w=k.J&&k.J.wristL;if(!w||!e.parent)return;w.updateWorldMatrix(true,false);e.parent.updateWorldMatrix(true,false);
    v.set(0,-.082,.018).applyMatrix4(w.matrixWorld);e.position.copy(v.applyMatrix4(mi.copy(e.parent.matrixWorld).invert()));
    k.g.getWorldQuaternion(qA);
    /* a tábua corre ao longo do antebraço, sempre por fora dele: o braço nunca aparece na frente */
    let yw=mix(.10,1.2,g);if(k.J.elbowL){k.J.elbowL.getWorldPosition(el);w.getWorldPosition(d);d.sub(el).applyQuaternion(qB.copy(qA).invert());const h=Math.hypot(d.x,d.z);if(h>.02)yw=mix(yw,clamp(Math.atan2(d.x,d.z)+.24,-.25,1.95),ss(.05,.14,h));}
    E.set(-.10*g+.04*b,yw,mix(.05,0,g));
    /* em primeira pessoa o escudo desce para a borda da vista */
    if(olho>0){d.set(-.10,-.30,.12).multiplyScalar(olho*Math.max(g*.6,b)).applyQuaternion(qA);e.parent.getWorldQuaternion(qB).invert();e.position.add(d.applyQuaternion(qB));}qA.multiply(qB.setFromEuler(E));e.parent.getWorldQuaternion(qB).invert();e.quaternion.copy(qB.multiply(qA));};
  const est=new WeakMap(),_pa=V8.poseAll;V8.escudoPoe=()=>{const e=P.shield,s=est.get(P);if(s&&e.visible&&e.parent&&e.parent!==P.torso&&!e.userData.fora)poe(P,e,Math.max(.55,s.g),s.b);};
  V8.poseAll=function(dt){_pa(dt);if(!(dt>0))return;const e=P.shield,q=1-Math.exp(-Math.min(dt,.05)*11);
    const passo=(k,g,b)=>{let s=est.get(k);if(!s)est.set(k,s={g:0,b:0});s.g+=(g-s.g)*q;s.b+=(b-s.b)*q;return s;};
    if(e.visible&&e.parent&&e.parent!==P.torso&&!e.userData.fora&&!player.dead){const s=passo(P,Math.max(P.gs&&P.gs.gu||0,player.blocking?1:0)*(P.gs?1-.6*ss(3.6,6,P.gs.v||0):1),player.blocking?1:0);
      /* aparando, a mão da arma abre para o lado em vez de cruzar na frente da tábua */
      const ab=Math.max(.85*s.b,.42*s.g);if(ab>.02&&player.atkT<=0&&!player.charging&&P.armR){P.armR.quaternion.premultiply(qB.setFromAxisAngle(d.set(0,1,0),ab));P.armR.updateMatrixWorld(true);}poe(P,e,s.g,s.b,clamp(+V8.fp||0,0,1));}
    const px=player.pos.x,pz=player.pos.z;for(const o of enemies){const k=o.k,t=k&&k.shield;if(!t||!t.userData.novo||!t.visible||!k.g.visible||!t.parent||o.dead)continue;if(Math.hypot(k.g.position.x-px,k.g.position.z-pz)>34)continue;
      if(!t.userData.mao){t.userData.mao=1;if(t.isMesh){const L=['redondo','barril','grande','broquel'];const id=t.userData.tipo||L.find(n=>V8.escudoMalha(n,.22).geometry===t.geometry)||'redondo',m=new THREE.Mesh(t.geometry,t.material);m.castShadow=true;m.userData.tipo=id;t.geometry=new THREE.BufferGeometry();t.add(m);arruma(m,id);}else if(t.children[0]&&t.children[0].geometry)arruma(t.children[0],t.children[0].userData.tipo);}
      const s=passo(k,o.state==='chase'||o.state==='hostile'?1:0,o.blocking||o.guardT>0?1:0);poe(k,t,s.g,s.b);}};
}
