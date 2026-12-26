/* ---------- V8.5 — ANDAR ----------
   Uma só passada para todos os humanoides. O pé de apoio fica parado no chão
   (o corpo é que passa por cima dele), a perna resolve quadril e joelho por
   cinemática inversa, e o terreno real entra na conta. Golpes, rolagem e dor
   continuam vindo das camadas do jogo: aqui só se reescreve o que é andar. */
{
  const {clamp,mix,ss}=V8,_q=new THREE.Quaternion(),_v=new THREE.Vector3(),TAU=Math.PI*2;
  const ground=(zone,x,z)=>zone==='vila'?groundH(x,z):0;
  function leg(hip,knee,ankle,T,a,b,pitch,hp){ // T: tornozelo em relação ao quadril, no espaço da bacia
    let d=Math.hypot(T.x,T.y,T.z);const mx=(a+b)*0.998;if(d>mx){T.multiplyScalar(mx/d);d=mx;}d=Math.max(d,Math.abs(a-b)+0.05);
    const kn=Math.PI-Math.acos(clamp((a*a+b*b-d*d)/(2*a*b),-1,1)),al=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));
    const rz=Math.atan2(T.x,Math.hypot(T.y,T.z)),rx=-Math.atan2(T.z,-T.y)-al;
    hip.rotation.set(rx,0,rz);knee.rotation.set(kn,0,0);ankle.rotation.set(pitch-rx-kn-hp,0,-rz*0.8);}
  V8.gait=function(k,o,dt){ // o:{vx,vz,yaw,zone,atk,roll,hurt,block,weight,air}
    const J=k.J,m=k.m8,g=k.g,S=k.gs||(k.gs={ph:Math.random(),v:0,dx:0,dz:1,lean:0,yaw:o.yaw,t:Math.random()*9,by:0,turn:0,sit:0});
    const sc=g.scale.y||1,sp=Math.hypot(o.vx,o.vz)/sc,e=1-Math.exp(-dt*10);
    S.v+=(sp-S.v)*e;S.t+=dt;const v=S.v,mv=ss(0.06,0.7,v),run=ss(3.4,5.8,v),sy=Math.sin(o.yaw),cy=Math.cos(o.yaw);
    if(sp>0.15){const lx=(o.vx*cy-o.vz*sy)/sc/sp,lz=(o.vx*sy+o.vz*cy)/sc/sp;S.dx+=(lx-S.dx)*e;S.dz+=(lz-S.dz)*e;}
    let dy=o.yaw-S.yaw;while(dy>Math.PI)dy-=TAU;while(dy<-Math.PI)dy+=TAU;S.yaw=o.yaw;S.turn+=(clamp(dy/Math.max(dt,0.004),-6,6)-S.turn)*(1-Math.exp(-dt*6));
    const dwarf=m.hips<1,LL=-(m.knee+m.ankle),w=o.weight||0,step=(0.62+0.20*v)*(dwarf?0.66:1)*(1-0.08*w),cad=Math.max(v/(2*step),mv*0.25);
    S.ph=(S.ph+cad*dt)%1;const ph=S.ph,st=mix(0.62,0.38,run),SL=2*step*st;
    const s1=Math.sin(TAU*ph),c1=Math.cos(TAU*ph),s2=Math.sin(TAU*2*ph),c2=Math.cos(TAU*2*ph);
    /* bacia */
    /* repouso: o peso passa de uma perna para a outra, para e volta; o peito enche mais depressa do que esvazia */
    const idle=1-mv,sh0=Math.sin(S.t*0.36+Math.sin(S.t*0.13)*1.4),shift=sh0*(1.5-0.5*sh0*sh0)*idle,bw=S.t*(1.45+w*0.35),br=Math.sin(bw+0.35*Math.sin(bw)),olha=(Math.sin(S.t*0.23)+0.5*Math.sin(S.t*0.61+1.7))*idle;
    const crouch=mix(0.012,0.035,mv)+run*0.05+(o.block?0.05:0)+(o.atk?0.05:0)+w*0.012;
    const bob=mv*(run*-0.040*Math.cos(TAU*2*ph-0.9)+(1-run)*-0.020*Math.cos(TAU*2*ph-0.35)*(1+w*0.4));
    const base=g.position.y,gx=g.position.x,gz=g.position.z;
    const foot=[0,0];const P_=[];let low=0;
    for(let i=0;i<2;i++){const s=i?1:-1,p=(ph+(i?0.5:0))%1;let f,y=0,pit=0;
      if(p<st){const q=p/st;f=SL*(0.5-q);pit=mix(-0.30*(1-run*0.8),0,ss(0,0.16,q))+ss(0.62,1,q)*mix(0.55,0.72,run);y=ss(0.62,1,q)*0.085;}
      else{const q=(p-st)/(1-st),E=q*q*(3-2*q);f=SL*(-0.5+E);y=0.085*(1-ss(0,0.25,q))+Math.sin(Math.PI*Math.min(1,q*1.05))*mix(0.075,0.30,run)*(1-0.35*q);pit=mix(mix(0.62,0.95,run),-0.30*(1-run*0.8),ss(0.05,0.85,q));}
      f*=mv;y*=mv;pit*=mv;const wd=m.leg[0]*mix(1.22,mix(0.80,0.45,run),mv)+(o.block||o.atk?0.06:0),off=(i?-1:1)*idle*0.055+(o.block||o.atk?(i?-0.13:0.15)*(1-mv*0.7):0);
      const fx=s*wd+f*S.dx,fz=f*S.dz+off*(1-mv*0.5);
      const wx=gx+(fx*cy+fz*sy)*sc,wz=gz+(-fx*sy+fz*cy)*sc,gr=o.zone==='vila'?clamp((pisoH(wx,wz)-pisoH(gx,gz))/sc,-0.35,0.45):0;
      const sl=o.zone==='vila'?clamp(Math.atan2(pisoH(wx+sy*0.22,wz+cy*0.22)-pisoH(wx-sy*0.22,wz-cy*0.22),0.44),-0.5,0.5):0;
      low=Math.min(low,gr);P_.push([fx,y+gr-m.leg[1]*0-0,fz,pit-sl*(y>0.04?0.3:1)]);}
    S.by+=(low-S.by)*(1-Math.exp(-dt*12));
    const ankleH=m.hips+m.leg[1]+m.knee+m.ankle,hy=m.hips-crouch*LL+bob+S.by*0.92;
    const lean=mv*(0.035+0.02*v)*S.dz+run*0.06+w*0.03;S.lean+=(lean-S.lean)*e;
    k.hips.position.set(shift*0.046-s1*0.016*mv*(1-run),hy,0);
    k.hips.rotation.set(S.lean*0.35,-s1*0+c1*(0.10+run*0.10)*mv*S.dz,shift*0.058+s1*0.045*mv*(1-run*0.4)+clamp(S.turn*0.012*v*0.3,-0.12,0.12));
    k.hips.updateMatrix();_q.copy(k.hips.quaternion).invert();
    const A=[[k.legL,J.kneeL,J.ankleL],[k.legR,J.kneeR,J.ankleR]];
    for(let i=0;i<2;i++){const t=P_[i],l=A[i];_v.set(t[0],t[1]+ankleH,t[2]).sub(k.hips.position).applyQuaternion(_q);_v.x-=(i?1:-1)*m.leg[0];_v.y-=m.leg[1];
      leg(l[0],l[1],l[2],_v,-m.knee,-m.ankle,t[3],k.hips.rotation.x);}
    /* tronco acompanha; braço oposto à perna, com atraso */
    k.waist.rotation.set(S.lean*0.25,-c1*(0.07+run*0.06)*mv*S.dz,-k.hips.rotation.z*0.55);
    k.torso.position.y=m.torso+br*(0.0035+0.0055*idle)*(1+w);
    if(!o.atk&&!o.roll&&!o.hurt){
      k.torso.rotation.set(S.lean*0.40+br*(0.012+0.016*idle)*(1-mv*0.5)+(o.stoop||0),-c1*(0.09+run*0.10)*mv*S.dz+olha*0.045,-k.hips.rotation.z*0.45);
      const lag=Math.cos(TAU*ph-0.35),sw=(0.30+run*0.42)*ss(0,1.6,v)*S.dz,tj=k.spec8&&k.spec8.traje,out=0.075+w*0.06+(dwarf?0.10:0)+(tj?tj.corpo==='vestido'?0.11:tj.corpo==='habito'?0.07:0.03:0);
      if(o.cold){k.armL.rotation.set(-0.62,0.35,0.30);k.armR.rotation.set(-0.62,-0.35,-0.30);J.elbowL.rotation.set(-1.75,0,0.35);J.elbowR.rotation.set(-1.75,0,-0.35);}
      else{
        k.armL.rotation.set(lag*sw+0.04-run*0.10+idle*(shift*0.05-br*0.018),0,-out-run*0.08-idle*(0.012+br*0.016));J.elbowL.rotation.set(-(0.20+run*1.15)-Math.max(0,-lag)*0.35*mv+br*0.01,0,0.05+run*0.18);
        if(o.block){k.armR.rotation.set(-1.05,0.0,-0.42);J.elbowR.rotation.set(-1.25,0,0);k.armL.rotation.set(-0.95,0.25,0.12);J.elbowL.rotation.set(-1.45,0,0.35);k.torso.rotation.y=0.30;}
        else if(!o.charge){const c=o.carry||0;k.armR.rotation.set(-lag*sw*(1-c*0.5)+0.04-run*0.10-c*0.30+idle*(-shift*0.04-br*0.018),0,out+run*0.08+idle*(0.012+br*0.016));J.elbowR.rotation.set(-(0.24+run*0.95+c*0.5)-Math.max(0,lag)*0.35*mv-br*0.01,0,-0.05-run*0.14);}
        if(o.light){k.armL.rotation.set(-1.15+lag*0.06,0,-0.22);J.elbowL.rotation.set(-0.85,0,0.10);}}
      J.wristL.rotation.set(0.05+lag*0.08*mv,0,0);J.wristR.rotation.set(o.block?0.4:-0.06-lag*0.08*mv,0,0);
    }else if(o.atk){k.hips.rotation.y+=k.torso.rotation.y*0.30;k.torso.rotation.y*=0.78;}
  };

  /* ---- aplicar logo antes de desenhar, depois de todas as camadas antigas ---- */
  const CARRY={polearm:1,axe:0.6,overhead:0.6};let own=null,ownT=0;
  V8.poseAll=function(dt){
    if(!(dt>0))return;dt=Math.min(dt,0.05);V8.bodyU.uWet.value=V8.wet;
    ownT-=dt;if(!own||ownT<=0){ownT=1;own=new Map();for(const e of enemies)if(e.k)own.set(e.k,e);for(const v of villagers)own.set(v.k,v);}
    const px=player.pos.x,pz=player.pos.z;
    if(!player.dead&&player.rollT<=0){const a=ARMORS[player.armor]||{};
      V8.gait(P,{stoop:(V8.agacha||0)*.5,air:V8.pulo>.05,vx:player.vel.x,vz:player.vel.z,yaw:P.g.rotation.y,zone:player.zone,atk:player.atkT>0,hurt:player.hurtT>0,block:player.blocking&&player.atkT<=0,charge:player.charging,
        weight:a.weight==='pesado'?1:a.weight==='médio'?0.5:0.1,carry:CARRY[P.atkFamily]||0,light:handFlame.visible&&player.atkT<=0},dt);}
    V8.tickBeasts(dt);V8.tickShield();const cold=weather.cur.rainAmt>0.25&&player.zone==='vila';
    for(const k of V8.bodies){if(k===P)continue;const g=k.g,o=own.get(k)||k.owner||{};if(o.dead||!g.parent)continue;
      const d=Math.hypot(g.position.x-px,g.position.z-pz);if(d>95){k.lx=undefined;g.visible=g.visible;continue;}
      k.sk=(k.sk||0)+1;const every=d>45?4:d>24?2:1;k.acc=(k.acc||0)+dt;if(k.sk%every)continue;const D=k.acc;k.acc=0;
      const vx=k.lx===undefined?0:(g.position.x-k.lx)/D,vz=k.lx===undefined?0:(g.position.z-k.lz)/D;k.lx=g.position.x;k.lz=g.position.z;
      if(Math.hypot(vx,vz)>14)continue;
      V8.gait(k,{vx,vz,yaw:g.rotation.y,zone:o.zone||player.zone,atk:o.atkT>0,hurt:o.hurtT>0,stoop:o.stoop||0,cold:cold&&!o.atkT&&o.isVillager,carry:k.tool?0.35:0.1,weight:k.spec8&&k.spec8.armor?0.6:0.1},D);}
  };
  const _r=renderer.render.bind(renderer);let lt=performance.now();
  renderer.render=function(s,c){if(s===scene){const n=performance.now();V8.poseAll((n-lt)/1000);lt=n;V8.tickShadow();/* o three marca o esqueleto como feito ao desenhar a sombra; no quadro sem sombra ele reaproveitava o do quadro anterior, e o corpo ficava atrás da espada e do escudo */if(!V8.esqueletoVelho)renderer.info.render.frame++;}_r(s,c);};
}
