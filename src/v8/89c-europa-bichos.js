/* ---------- V8.60d — EUROPA ESQUECIDA: CORVO E OVELHA ----------
   Onde pousam e pastam veio das prévias aprovadas (16u, campo B). Nascem quando o lugar monta e só se mexem perto de quem joga. */
{
  const E=V8.europa,H=Math.hypot,R=Math.random,volta=a=>Math.atan2(Math.sin(a),Math.cos(a));E.bichos=[];
  const nasce=P=>{P.bic=[];let voa=0;
    for(const n of P.B||[]){const ov=n[0]==='ovelha';if(!ov&&n[5]&&voa++>2)continue;
      const g=new THREE.Group(),B=V8.beast(n[0],{tone:P.bic.length%3});g.add(B.g);B.g.scale.setScalar(.92+R()*.16);g.userData.keep=true;g.visible=false;scene.add(g);
      const a=ov?{ov,x:P.x+n[1],z:P.z+n[2],yaw:n[3]}:{ov,x:P.x+n[1],y:P.y0+n[2],z:P.z+n[3],yaw:n[4],voa:!!n[5]};
      Object.assign(a,{g,P,cx:a.x,cz:a.z,cy:a.y,t:2+R()*6,med:0,fora:0,v:0,pz:{p:{},pasta:1,voo:a.voa?1:0}});V8.beasts.push({R:B,host:g,o:a,pz:a.pz});P.bic.push(a);E.bichos.push(a);}};
  /* ovelha: pasta, dá dois passos, foge de quem corre; não sai de perto de onde nasceu nem entra em pedra */
  const anda=(a,dt,d,corre)=>{a.t-=dt;a.med=Math.max(0,a.med-dt);
    if(d<(corre?6.5:2.2)&&a.med<=0){a.med=2+R()*1.5;a.alvo=Math.atan2(a.x-player.pos.x,a.z-player.pos.z)+(R()-.5)*.8;if(R()<.5)V8.som('ovelha',a.x,a.z,{v:.42,max:40});}
    if(a.med>0)a.v=2.3;else if(a.t<0){a.t=3+R()*7;const longe=H(a.x-a.cx,a.z-a.cz)>5;a.v=longe||R()<.45?.42:0;a.alvo=longe?Math.atan2(a.cx-a.x,a.cz-a.z):a.yaw+(R()-.5)*2;}
    a.pz.pasta=a.med>0?0:.8;if(a.v>0){a.yaw+=clamp(volta(a.alvo-a.yaw),-2.4*dt,2.4*dt);const p={x:a.x+Math.sin(a.yaw)*a.v*dt,y:0,z:a.z+Math.cos(a.yaw)*a.v*dt},x=p.x,z=p.z;collide(p,.38);if(H(p.x-x,p.z-z)>.02)a.alvo=a.yaw+1.6;a.x=p.x;a.z=p.z;}
    a.g.position.set(a.x,pisoH(a.x,a.z),a.z);a.g.rotation.y=a.yaw;};
  /* corvo: pousado até alguém chegar; sobe, some por um tempo e volta ao mesmo lugar. Os que já voam fazem roda larga */
  const corvo=(a,dt,d)=>{if(a.voa){a.t+=dt;const r=9+(a.cx*7%5),w=a.t*.42+a.yaw,x=a.P.x+Math.sin(w)*r,z=a.P.z+Math.cos(w)*r;a.g.position.set(x,a.cy+Math.sin(a.t*.6)*.8,z);a.g.rotation.y=w+Math.PI/2;return;}
    if(a.fora>0){a.fora-=dt;const s=a.fora0-a.fora;if(s<7){a.x+=Math.sin(a.yaw)*6.5*dt;a.z+=Math.cos(a.yaw)*6.5*dt;a.y+=3.1*dt;}else if(a.fora<=0){if(d<14)a.fora=6;else{a.x=a.cx;a.z=a.cz;a.y=a.cy;a.pz.voo=0;}}a.some=s>=7&&a.fora>0;}
    else if(H(a.x-player.pos.x,a.z-player.pos.z)<6&&a.y-pisoH(player.pos.x,player.pos.z)<7){a.fora=a.fora0=40+R()*40;a.pz.voo=1;a.yaw=Math.atan2(a.x-player.pos.x,a.z-player.pos.z)+(R()-.5);V8.som('asas',a.x,a.z,{v:.5,max:50});if(R()<.6)V8.som('corvo',a.x,a.z,{v:.5,ref:14,max:100});}
    a.g.position.set(a.x,a.y,a.z);a.g.rotation.y=a.yaw;};
  let cT=12;const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);const na=player.zone==='vila',noite=dayCycle.isNight,px=player.pos.x,pz=player.pos.z,corre=H(player.vel.x,player.vel.z)>4;cT-=dt;
    for(const P of E.L){if(!P.ok||!P.B)continue;const D=H(px-P.x,pz-P.z);if(!P.bic){if(na&&D<150)nasce(P);continue;}
      const perto=na&&D<150;for(const a of P.bic){const v=perto&&!(noite&&!a.ov)&&!a.some;a.g.visible=v;if(!perto)continue;const d=H(px-a.x,pz-a.z);if(a.ov)anda(a,dt,d,corre);else corvo(a,dt,d);}
      if(perto&&cT<0&&!noite&&P.bic.length){const a=P.bic[R()*P.bic.length|0];cT=16+R()*30;V8.som(a.ov?'ovelha':'corvo',a.x,a.z,{v:.42,ref:14,max:100});}}};
}
