/* ---------- V8.5 — ANDAR ----------
   Uma só passada para todos os humanoides. O pé de apoio fica parado no chão
   (o corpo é que passa por cima dele), a perna resolve quadril e joelho por
   cinemática inversa, e o terreno real entra na conta. Golpes, rolagem e dor
   continuam vindo das camadas do jogo: aqui só se reescreve o que é andar. */
{
  const {clamp,mix,ss}=V8,_q=new THREE.Quaternion(),_v=new THREE.Vector3(),TAU=Math.PI*2;
  const ground=(zone,x,z)=>zone==='vila'?groundH(x,z):0;
  function leg(hip,knee,ankle,T,a,b,pitch,hp,mole){ // T: tornozelo em relação ao quadril, no espaço da bacia
    let d=Math.hypot(T.x,T.y,T.z);const mx=(a+b)*0.998;/* andando, a perna estica devagar perto do fim: sem isto o joelho estala reto a cada passo */if(mole>0){const l=mx*.93,h=mx-l;if(d>l){const D=l+h*(1-Math.exp(-(d-l)/h)),n=d+(D-d)*mole;T.multiplyScalar(n/d);d=n;}}if(d>mx){T.multiplyScalar(mx/d);d=mx;}d=Math.max(d,Math.abs(a-b)+0.05);
    const kn=Math.PI-Math.acos(clamp((a*a+b*b-d*d)/(2*a*b),-1,1)),al=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));
    const rz=Math.atan2(T.x,Math.hypot(T.y,T.z)),rx=-Math.atan2(T.z,-T.y)-al;
    hip.rotation.set(rx,0,rz);knee.rotation.set(kn,0,0);ankle.rotation.set(pitch-rx-kn-hp,0,-rz*0.8);}
  V8.perna=leg;
  /* a velocidade dita no ritmo antigo (andar 3, correr 6,4): barulho, fôlego, colheita e susto de bicho medem por aqui */
  V8.ritmo=()=>Math.hypot(player.vel.x,player.vel.z)*(player.fatorV||1);
  /* só o jogador manda ag (agachado, 0..1), eu (corrida com peso) e livre (mão direita sem arma): nos outros corpos, nada muda */
  V8.gait=function(k,o,dt){ // o:{vx,vz,yaw,zone,atk,roll,hurt,block,weight,air,ag,eu,livre,cansa}
    const ag=o.ag||0,eu=o.eu?1-ag:0,E=V8.postura(k,o,dt);
    const mi=k===P&&V8.espelho?-1:1;/* o corpo do jogador é desenhado no espelho (89zzq): o lado e a curva entram trocados */const J=k.J,m=k.m8,g=k.g,S=k.gs||(k.gs={ph:Math.random(),v:0,dx:0,dz:1,lean:0,yaw:o.yaw,t:Math.random()*9,by:0,turn:0,sit:0});
    const sc=g.scale.y||1,sp=Math.hypot(o.vx,o.vz)/sc,e=1-Math.exp(-dt*10);
    S.v+=(sp-S.v)*e;S.t+=dt;if(k.ex&&k.ex.uAnd)k.ex.uAnd.value+=(S.v-k.ex.uAnd.value)*(1-Math.exp(-dt*5));/* o pano chega atrasado */
    if(k.ex&&k.ex.uPano){/* três molas: lado, giro e frente. Seguem a aceleração do corpo, passam um pouco do ponto e assentam em menos de um segundo */const M=S.mo||(S.mo=[0,0,0,0,0,0]),fq=[clamp(-S.turn*S.v*.010,-.09,.09),clamp(-S.turn*.045,-.16,.16),clamp(-(S.ac||0)*S.dz*.011,-.11,.11)],hh=Math.min(dt,.033);for(let i=0;i<3;i++){M[i+3]+=((fq[i]-M[i])*95-M[i+3]*6.2)*hh;M[i]=clamp(M[i]+M[i+3]*hh,-.2,.2);}k.ex.uPano.value.set(M[0],M[1],M[2]);}
    const v=S.v,/* cr: 0 no passo ligeiro, 1 na corrida de verdade; er: tudo que é só do jogador correndo */cr=(S.cr=(S.cr||0)+clamp((o.corre?1:0)-(S.cr||0),-dt/.38,dt/.30))*ss(4.6,6.6,v)*eu,mv=ss(0.06,0.7,v),run=ss(3.4,5.8,v),sy=Math.sin(o.yaw),cy=Math.cos(o.yaw);
    if(sp>0.15){const lx=mi*(o.vx*cy-o.vz*sy)/sc/sp,lz=(o.vx*sy+o.vz*cy)/sc/sp;S.dx+=(lx-S.dx)*e;S.dz+=(lz-S.dz)*e;}
    let dy=o.yaw-S.yaw;while(dy>Math.PI)dy-=TAU;while(dy<-Math.PI)dy+=TAU;S.yaw=o.yaw;S.turn+=(clamp(mi*dy/Math.max(dt,0.004),-6,6)-S.turn)*(1-Math.exp(-dt*6));
    /* GUARDA: arma na mão é joelho dobrado, ombro do escudo à frente, passo curto. Entra depressa e sai devagar, quando a arma volta ao lugar.
       FERIDA, FRIO e FRAQUEZA pesam no mesmo corpo, por cima da guarda ou do descanso */
    const chega=(n,q,a,b)=>S[n]=(S[n]||0)+clamp(q-(S[n]||0),-dt/b,dt/a),gq=ss(0,1,chega('gu',o.gu?1:0,.34,1.15)),gu=gq*(1-run)*(1-ag),fe=ss(0,1,chega('fe',o.ferido||0,.8,2.5)),fr=ss(0,1,chega('fr',o.gelo||0,1.4,1.8))*(1-gq)*(1-run),fq=chega('fq',o.fraco||0,3,3),gE=S.gE=(S.gE||0)+((o.esc?1:0)-(S.gE||0))*e;
    const dwarf=m.hips<1,LL=-(m.knee+m.ankle),w=o.weight||0,er=eu*run,/* quem corre abre a passada em vez de picar: 3,1 passos por segundo ligeiro, 3,4 a toda */step=mix(0.50+0.185*v,mix(.62+.225*v,.66+.215*v,cr),er)*(dwarf?0.66:1)*(1-0.08*w)*(1-0.24*ag)*(1-0.20*gu)*(1-0.12*fe)*mix(E.passo,1,run*.6),/* parado e girando, o corpo troca os pés em vez de rodar como pião */gira=ss(.7,2.4,Math.abs(S.turn))*(1-mv)*(o.sal&&o.sal.ar>0?0:1),cad=Math.max(v/(2*step),mv*0.25,gira*1.25);
    S.ph=(S.ph+cad*dt)%1;const ph=S.ph,st=mix(mix(mix(0.62,0.54,ss(1.4,3,v)),mix(0.38,mix(.30,.225,cr),eu),run),0.68,ag),SL=2*step*st,
      /* o pé sai do chão e chega nele com a velocidade do chão: a curva do ar emenda com a do apoio. Antes parava no ar duas vezes por passo, e o andar parecia cortado */vm=-(1-st)/st*mix(.85,.45,run),fr0=mix(.43,mix(.46,.40,cr),run);
    const s1=Math.sin(TAU*ph),c1=Math.cos(TAU*ph),s2=Math.sin(TAU*2*ph),c2=Math.cos(TAU*2*ph);
    /* arrancada, freada e curva: o corpo inclina antes, e devolve depois */
    S.ac=(S.ac||0)+(clamp((sp-(S.vp??sp))/Math.max(dt,0.004),-14,14)-(S.ac||0))*(1-Math.exp(-dt*7));S.vp=sp;const arr=eu*clamp(S.ac*0.022,-0.17,0.20),cur=eu*clamp(S.turn*v*0.010,-0.17,0.17);
    /* nada começa nem para junto: a bacia sente a arrancada primeiro, o tronco um pouco depois, o braço por último. Na curva é o contrário: a cabeça olha antes e a bacia chega no fim */
    const seg=(n,q,t)=>S[n]=(S[n]||0)+(q-(S[n]||0))*(1-Math.exp(-dt/t)),ac0=clamp(S.ac*S.dz*.020,-.13,.13)*(1-eu*run)*(1-ag*.6),acT=seg('acT',ac0,.11),acB=seg('acB',acT,.13),gi0=clamp(S.turn*.055,-.24,.24)*(1-ag*.4),giC=seg('giC',gi0,.05),giT=seg('giT',gi0,.14),giB=seg('giB',giT,.12);
    /* bacia */
    /* repouso: o peso passa de uma perna para a outra, para e volta; o peito enche mais depressa do que esvazia */
    const idle=1-mv,sh0=Math.sin(S.t*0.36+Math.sin(S.t*0.13)*1.4),qt=idle*(1-gq)*(1-ag),shift=(sh0*(1.5-0.5*sh0*sh0)*(1-.55*Math.min(1,Math.abs(E.apoio)))+E.apoio*(1-gq))*idle,bw=S.t*(1.45+w*0.35),br=Math.sin(bw+0.35*Math.sin(bw)),olha=(Math.sin(S.t*0.23)+0.5*Math.sin(S.t*0.61+1.7))*idle;
    /* parado, a postura aparece mais do que andando */E.tronco*=1+.7*qt;E.cabeca*=1+.7*qt;E.ombro*=1+.5*qt;E.fora*=1+.4*qt;
    const crouch=mix(0.012,0.048,mv)+run*mix(0.05,mix(.012,.028,cr),eu)+(o.block?0.05:0)+(o.atk?0.05:0)+w*0.012+ag*(0.285-0.03*mv)+gu*(o.block||o.atk?0.012:0.052)+E.joelho*(1-ag)+fe*(0.014+0.030*mv*Math.max(0,Math.sin(TAU*ph)))/* manca de um lado */+(o.sal?o.sal.dobra*(1-o.sal.ar):0);const sA=o.sal?o.sal.ar:0,sV=o.sal?o.sal.vy:0,sP=ss(-3.5,3,sV)/* 1 subindo, 0 caindo */,sF=o.sal?o.sal.solta:0;
    const bob=mv*(run*-0.040*Math.cos(TAU*2*ph-mix(0.9,TAU*st*.92,eu))/* mais baixo com o pé debaixo do corpo, mais alto no voo */+(1-run)*-0.020*Math.cos(TAU*2*ph-0.35)*(1+w*0.4))*(1-0.6*ag)*(1+0.25*eu*run);
    const base=g.position.y,gx=g.position.x,gz=g.position.z;
    const foot=[0,0];const P_=[];let low=0;const dg=k===P&&!(o.sal&&o.sal.ar>.5)&&V8.degrau&&V8.degrau.w>.01?V8.degrau:null;
    for(let i=0;i<2;i++){const s=i?1:-1,p=(ph+(i?0.5:0))%1;let f,y=0,pit=0;
      if(p<st){const q=p/st;f=SL*(fr0-q);pit=mix(-0.26*(1-run*0.8),0,ss(0,0.20,q))+ss(0.52,1,q)*mix(0.62,0.86+.22*cr,run)+cr*.16*(1-ss(0,.35,q))/* a toda, quem toca primeiro é o meio do pé */;y=ss(0.52,1,q)*(0.105+.05*cr);}
      else{const q=(p-st)/(1-st),q2=q*q,q3=q2*q,E=(-2*q3+3*q2)+vm*(q3-2*q2+q)+vm*(q3-q2);f=SL*(fr0-1+E);y=(0.105+.05*cr)*(1-ss(0,0.42,q))+Math.pow(Math.sin(Math.PI*Math.min(1,q*1.03)),1.5)*mix(0.070,0.28,run)*(1-0.30*q);pit=mix(mix(0.62,0.86+.22*cr,run),-0.26*(1-run*0.8)+.16*cr,ss(0,0.88,q))+0.16*run*Math.sin(Math.PI*ss(0,.5,q));
        /* na corrida o calcanhar sobe atrás, cedo, e o joelho vem alto na frente */if(eu*run>0){const h=er*mix(.62,1,cr);y+=h*0.20*Math.sin(Math.PI*ss(0,0.72,q))+cr*(.13*Math.sin(Math.PI*ss(0,.70,q))+.11*Math.sin(Math.PI*ss(.34,1,q)));f-=h*0.10*SL*Math.sin(Math.PI*Math.min(1,q*1.5))*(q<0.67?1:0);pit+=h*0.45*Math.sin(Math.PI*ss(0,0.7,q));}}
      /* furtivo: a ponta do pé toca antes do calcanhar, e o pé sobe reto, sem raspar */if(ag>0){pit=mix(pit,p<st?0.20*(1-ss(0,0.45,p/st))+0.42*ss(0.70,1,p/st):0.42*(1-ss(0,0.5,(p-st)/(1-st)))+0.20*ss(0.6,1,(p-st)/(1-st)),ag);}
      f*=mv;y*=Math.max(mv,gira*.62);pit*=Math.max(mv,gira*.35);const wd=m.leg[0]*mix(1.22,mix(0.80,0.45,run),mv)*mix(E.larg,1,run)+(o.block||o.atk?0.06:gu*0.048)+ag*0.035,off=ag*(i?-0.17:0.15)*idle+(i?-1:1)*idle*(0.055+E.frente*(1-gq))+(o.block||o.atk?(i?-0.13:0.15)*(1-mv*0.7):gu*(i?-0.17:0.17)*(1-mv*0.72));
      const FX=()=>s*wd+f*S.dx,FZ=()=>f*(sA>0?mix(S.dz,Math.max(.6,S.dz),sA):S.dz)+off*(1-mv*0.5)*(1-sA);
      /* no ar: subindo, um joelho sobe e a outra perna fica para trás; caindo, as duas procuram o chão */
      if(sA>0){const b=Math.sin(S.t*11+i*2.6)*.10*sF;f=mix(f,(i?mix(.15,.30,sP)*mix(.55,1,run):-mix(.12,.34,sP)*mix(.55,1,run))+b,sA);y=mix(y,(i?mix(.09,.30,sP):mix(.05,.15,sP))+Math.abs(b)*.6,sA);pit=mix(pit,i?mix(.22,.10,sP):mix(.35,.75,sP),sA);}
      let fx=FX(),fz=FZ(),tw=0;if(gira>.01){/* o pé de apoio fica onde pisou */const q=p<st?p/st-.5:.5-(p-st)/(1-st);tw=-clamp(S.turn*q*st/Math.max(cad,.3),-.42,.42)*gira;const c=Math.cos(tw),n=Math.sin(tw),x=fx*c+fz*n;fz=-fx*n+fz*c;fx=x;}
      const wx=gx+(fx*mi*cy+fz*sy)*sc,wz=gz+(-fx*mi*sy+fz*cy)*sc;let gr=sA>.5?0:o.zone==='vila'?clamp((pisoH(wx,wz)-pisoH(gx,gz)-(k===P&&V8.degrau?V8.degrau.off:0))/sc,-0.35,0.45):0;
      let sl=sA>.5?0:o.zone==='vila'?clamp(Math.atan2(pisoH(wx+sy*0.22,wz+cy*0.22)-pisoH(wx-sy*0.22,wz-cy*0.22),0.44),-0.5,0.5):0;
      /* escada (89zzp1): o pé pousa no degrau e fica nele; no ar, vai do que deixou ao que vai pisar */
      if(dg){const f1=SL*fr0*mv,ax=s*wd+f1*S.dx,az=f1*S.dz+off*(1-mv*0.5),ap=p<st,qv=ap?p/st:(p-st)/(1-st),rs=ap?0:(1-qv)*(1-st)/Math.max(cad,.2),lx=gx+(ax*mi*cy+az*sy)*sc+o.vx*rs,lz=gz+(-ax*mi*sy+az*cy)*sc+o.vz*rs,r=dg.pe(i,ap,qv,wx,wz,lx,lz,g.position.y,sc);gr=mix(gr,r[0],r[3]);y+=r[1]*r[3];pit+=r[2]*r[3];sl*=1-r[3];}
      low=Math.min(low,gr);P_.push([fx,y+gr-m.leg[1]*0-0,fz,pit-sl*(y>0.04?0.3:1),tw]);}
    S.by+=(low-S.by)*(1-Math.exp(-dt*12));
    const ankleH=m.hips+m.leg[1]+m.knee+m.ankle,hy=m.hips-crouch*LL+bob+S.by*0.92;
    const lean=mix(mv*(0.035+0.02*v)*S.dz+run*0.06,mix(.125,.235,cr)*S.dz,er)+w*0.03;S.lean+=(lean-S.lean)*e;
    k.hips.position.set(shift*0.046-s1*0.016*mv*(1-run),hy-(o.av?Math.abs(o.av)*.22:0),o.av||0);
    k.hips.rotation.set(S.lean*0.35+arr*0.4+ag*0.26,-s1*0+c1*(0.10+run*0.10)*mv*S.dz*mix(E.quad,1,run),(shift*0.058+s1*0.045*mv*(1-run*0.4))*E.quad+clamp(S.turn*0.012*v*0.3,-0.12,0.12)+cur*0.45);
    if(!o.atk&&!o.roll){k.hips.rotation.x+=ac0*.45;k.hips.rotation.y-=giT*.35;}
    if(gu>0&&!o.atk){k.hips.rotation.y+=gu*0.24*(1-mv*0.5);k.hips.rotation.x+=gu*0.025;k.hips.position.z+=gu*0.015;}if(fe>0)k.hips.rotation.z-=fe*0.035;
    k.hips.updateMatrix();_q.copy(k.hips.quaternion).invert();
    const A=[[k.legL,J.kneeL,J.ankleL],[k.legR,J.kneeR,J.ankleR]];
    for(let i=0;i<2;i++){const t=P_[i],l=A[i];_v.set(t[0],t[1]+ankleH,t[2]).sub(k.hips.position).applyQuaternion(_q);_v.x-=(i?1:-1)*m.leg[0];_v.y-=m.leg[1];
      leg(l[0],l[1],l[2],_v,-m.knee,-m.ankle,t[3],k.hips.rotation.x,mv*(1-sA));if(t[4])l[2].rotation.y=t[4];}
    /* tronco acompanha; braço oposto à perna, com atraso */
    k.waist.rotation.set(S.lean*0.25+arr*0.3+ag*0.20,-c1*(0.07+run*0.06)*mv*S.dz,-k.hips.rotation.z*0.55);
    k.torso.position.y=m.torso+br*(0.0035+0.0055*idle)*(1+w)*(1+1.8*(o.cansa||0));
    if(!o.atk&&!o.roll&&!o.hurt){
      k.torso.rotation.set(S.lean*0.40+br*(0.012+0.016*idle)*(1-mv*0.5)*(1+1.8*(o.cansa||0))+(o.stoop||0)+arr*0.3+ag*0.26+0.16*(o.cansa||0)*idle,-c1*(0.09+run*0.10*(1+0.7*eu))*mv*S.dz*(1-0.5*ag)+olha*(0.045+0.10*ag),-k.hips.rotation.z*0.45+cur*0.35);
      /* porte: peito aberto, ombro atrás, queixo no horizonte */const po=(k.porte??(k.porte=k.spec8&&(k.spec8.player?1:k.spec8.vida?.75:0)||0))*(1-ag)*(1-fe)*(1-fq)*(1-.7*run)*(1-.6*(o.cansa||0));if(po>0){k.torso.rotation.x-=po*.060;k.waist.rotation.x-=po*.018;}
      {const h=(1-.6*run)*(1-.7*ag);k.torso.rotation.x+=E.tronco*.62*h;k.waist.rotation.x+=E.tronco*.38*h;if(k.neck)k.neck.rotation.x+=(E.cabeca-E.tronco*.55)*h;/* o olhar volta ao horizonte */}
      k.waist.rotation.x+=acT*.25;k.torso.rotation.x+=(acT-ac0*.35)*.45;k.waist.rotation.y+=giT*.15;k.torso.rotation.y+=giC*.30;if(k.neck){k.neck.rotation.y+=giC*.75;k.neck.rotation.x-=(ac0*.45+acT*.55)*.6;}
      k.ombroAlto=clamp(E.ombro+fr*.17+fe*.05+ag*.07-(o.cansa||0)*.05+br*.012*(1+2*(o.cansa||0)),-.10,.26);
      const lag=Math.cos(TAU*ph-0.35),sw=(0.30+run*0.42)*ss(0,1.6,v)*S.dz*mix(E.braco,1,run*.7),tj=k.spec8&&k.spec8.traje,out=0.075+E.fora+w*0.06+(dwarf?0.10:0)+(tj?tj.corpo==='vestido'?0.11:tj.corpo==='habito'?0.07:/* a aba da túnica abre para o lado: com o braço rente, a mão parava por dentro dela (medido: 55% da mão no homem, 79% na mulher) */k.spec8.kid?0.03:k.spec8.fem?0.170:0.122:0);k.bracoFora=out;
      if(o.cold){k.armL.rotation.set(-0.62,0.35,0.30);k.armR.rotation.set(-0.62,-0.35,-0.30);J.elbowL.rotation.set(-1.75,0,0.35);J.elbowR.rotation.set(-1.75,0,-0.35);}
      else{
        k.armL.rotation.set(lag*sw+0.04-run*0.10+idle*(shift*0.05-br*0.018),0,-out-run*0.08-idle*(0.012+br*0.016));J.elbowL.rotation.set(-(0.20+E.cotov+run*1.15)-Math.max(0,-lag)*0.35*mv+br*0.01,0,0.05+run*0.18);
        if(o.block){k.armR.rotation.set(-1.05,0.0,-0.42);J.elbowR.rotation.set(-1.25,0,0);k.armL.rotation.set(-0.95,0.25,0.12);J.elbowL.rotation.set(-1.45,0,0.35);k.torso.rotation.y=0.30;}
        else if(!o.charge){const c=o.carry||0;k.armR.rotation.set(-lag*sw*(1-c*0.5)+0.04-run*0.10-c*0.30+idle*(-shift*0.04-br*0.018),0,out+run*0.08+idle*(0.012+br*0.016));J.elbowR.rotation.set(-(0.24+E.cotov+run*0.95+c*0.5)-Math.max(0,lag)*0.35*mv-br*0.01,0,-0.05-run*0.14);}
        if(o.light){k.armL.rotation.set(-1.15+lag*0.06,0,-0.22);J.elbowL.rotation.set(-0.85,0,0.10);}}
      /* o braço solto fica para trás na arrancada e passa à frente na freada */
      if(!o.block&&!o.charge&&!o.cold){const h=(1-gq)*(1-ag);if(!o.light){k.armL.rotation.x+=(acB*1.5+giB*.35)*h;k.armL.rotation.z-=Math.abs(giB)*.10*h;J.elbowL.rotation.x-=Math.max(0,-acB)*.9*h;}k.armR.rotation.x+=(acB*1.5-giB*.35)*h;k.armR.rotation.z+=Math.abs(giB)*.10*h;}
      /* corrida: cotovelo fechado, a mão sobe até o peito e o cotovelo passa atrás das costelas. Arma na mão direita encurta esse braço */
      if(eu*run>0&&!o.block&&!o.charge&&!o.cold){const h=er,am=mix(.56,1.02,cr),q=(a,x,y,z)=>a.rotation.set(mix(a.rotation.x,x,h),mix(a.rotation.y,y,h),mix(a.rotation.z,z,h)),r=o.livre?1:0.58;
        if(!o.light){q(k.armL,mix(.10,.12,cr)+lag*am*S.dz,mix(.08,.16,cr),-out-0.10-Math.max(0,-lag)*0.10);q(J.elbowL,mix(-1.38,-1.66,cr)+lag*mix(.18,.36,cr),0,0.30);}
        q(k.armR,mix(.10,.12,cr)-lag*am*r*S.dz+(1-r)*0.20,-mix(.08,.16,cr),out+0.10+Math.max(0,lag)*0.10*r);q(J.elbowR,-mix(0.95,mix(1.38,1.66,cr),r)-lag*mix(.18,.36,cr)*r,0,-0.30*r);}
      /* furtivo: a esquerda aberta à frente, medindo o escuro; a direita baixa e junto do corpo */
      if(ag>0&&!o.block&&!o.charge){const q=(a,x,y,z)=>a.rotation.set(mix(a.rotation.x,x,ag),mix(a.rotation.y,y,ag),mix(a.rotation.z,z,ag));
        if(!o.light){q(k.armL,-0.92+lag*0.10*mv+br*0.02,0.12,-0.20);q(J.elbowL,-1.02-lag*0.06*mv,0,0.25);}
        q(k.armR,-0.26-lag*0.14*mv+br*0.02,0,0.20);q(J.elbowR,-1.02+lag*0.05*mv,0,-0.10);}
      /* guarda: a arma pronta à frente do corpo; o escudo cobre o lado, ou a mão livre mede a distância */
      if(!o.block&&!o.charge){const q=(a,x,y,z,h)=>a.rotation.set(mix(a.rotation.x,x,h),mix(a.rotation.y,y,h),mix(a.rotation.z,z,h)),vai=Math.sin(S.t*1.9)*0.022*(1-mv)+lag*0.05*mv;
        if(gu>0){q(k.armR,-0.30+br*0.020+vai,-0.12,0.20,gu);q(J.elbowR,-1.08-br*0.018-vai,0,-0.12,gu);
          if(!o.light){q(k.armL,mix(-0.34,-0.58,gE)+br*0.018-vai*.6,mix(0.10,0.26,gE),mix(-0.24,0.02,gE),gu);q(J.elbowL,mix(-1.12,-1.34,gE)-br*0.014,0,mix(0.16,0.32,gE),gu);}
          k.torso.rotation.x+=gu*0.020;k.torso.rotation.y+=gu*0.20;k.waist.rotation.x+=gu*0.03;if(k.neck){const h=gu*.9;k.neck.rotation.y=mix(k.neck.rotation.y,-(k.hips.rotation.y+k.torso.rotation.y+k.waist.rotation.y)*.62,h);k.neck.rotation.x=mix(k.neck.rotation.x,-0.13,h);}}
        /* cada ofício tem onde descansar as mãos; carga, doença, chuva e frio tiram esse conforto */
        if(qt>.01&&(E.mE||E.mD)){const h=qt*(1-run)*(1-clamp(E.solta*1.6,0,1))*(1-fe)*(1-fr);if(h>0){const b=br*.014;if(E.mE&&!o.light){q(k.armL,E.mE[0]+b,E.mE[1],E.mE[2],h);q(J.elbowL,E.mE[3]-b,0,.05,h);}if(E.mD){q(k.armR,E.mD[0]+b,E.mD[1],E.mD[2],h);q(J.elbowR,E.mD[3]-b,0,-.05,h);}}}
        /* ferido em descanso: a mão aperta o flanco e o tronco dobra para ele */
        if(fe>0){const h=fe*(1-gq)*(1-run)*(o.light?0:1);k.torso.rotation.x+=fe*0.13;k.torso.rotation.z+=fe*0.09;if(h>0){q(k.armL,-0.10+br*0.02,0.86,-0.02,h);q(J.elbowL,-1.52,0,0.05,h);}}
        /* frio: braços fechados no peito, ombro alto, um tremor curto que vem e passa */
        if(fr>0){const tr=Math.sin(S.t*41)*0.016*Math.max(0,Math.sin(S.t*0.9));if(!o.light){q(k.armL,-0.20+tr,1.02,0.02,fr*(1-mv*.35));q(J.elbowL,-1.92,0,0.06,fr*(1-mv*.35));}q(k.armR,-0.34-tr,-1.02,-0.02,fr*(1-mv*.35));q(J.elbowR,-1.74,0,-0.06,fr*(1-mv*.35));k.torso.rotation.x+=fr*0.12;}
        /* fome e sede: o peito cai e a cabeça vai junto */
        if(fq>0){k.torso.rotation.x+=fq*0.10*(1-run*.6);if(k.neck)k.neck.rotation.x+=fq*0.10;}}
      /* salto: braços sobem com o impulso, abrem para o equilíbrio na queda e remam se ela é longa; no pouso o tronco cai sobre os joelhos */
      if(o.sal&&(sA>0||o.sal.dobra>.002)&&!o.block&&!o.charge){const q=(a,x,y,z,h)=>a.rotation.set(mix(a.rotation.x,x,h),mix(a.rotation.y,y,h),mix(a.rotation.z,z,h)),d=clamp(o.sal.dobra/.34,0,1),r1=Math.sin(S.t*12)*.55*sF,r2=Math.cos(S.t*12.7)*.55*sF;
        if(sA>0){const wL=o.esc?.45:1;q(k.armL,mix(-.30,-1.05,sP)+r1,0,mix(-1.02,-.42,sP)-sF*.35,sA*wL);q(J.elbowL,mix(-.55,-.95,sP),0,.12,sA*wL);q(k.armR,mix(-.15,-.35,sP)+r2,0,mix(.95,.50,sP)+sF*.35,sA);q(J.elbowR,mix(-.60,-1.00,sP),0,-.12,sA);k.torso.rotation.x=mix(k.torso.rotation.x,mix(.16,-.04,sP),sA);k.waist.rotation.x+=sA*mix(.06,.02,sP);if(k.neck)k.neck.rotation.x+=sA*mix(.26,-.06,sP);}
        if(d>0){const h=d*(1-sA);k.torso.rotation.x+=h*.46;k.waist.rotation.x+=h*.26;if(k.neck)k.neck.rotation.x-=h*.42;q(k.armR,.10,0,.52,h*.8);q(J.elbowR,-.50,0,-.10,h*.8);if(!o.esc){q(k.armL,mix(.05,-.62,o.sal.mao),0,mix(-.50,-.12,o.sal.mao),h*.9);q(J.elbowL,mix(-.45,-.12,o.sal.mao),0,.05,h*.9);}}}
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
      const ag=ss(0,1,V8.agacha||0),lento=1-.48*ag,fora=!!(V8.arma&&V8.arma.fora);/* agachado, o corpo anda a 52% da velocidade: a passada tem de saber, ou o pé patina */
      const nec=q=>q===undefined?0:clamp((24-q)/24,0,1),usa=V8.duasMaos&&V8.duasMaos(player.weapon);
      V8.gait(P,{...V8.sente(),gu:!fora&&player.weapon&&V8.ARMAS&&V8.ARMAS[player.weapon]&&!(V8.cena&&V8.cena.maos)&&!V8.gestoOn&&!(typeof creatorOpen!=='undefined'&&creatorOpen)&&!(V8.montado&&V8.montado()),esc:P.shield&&P.shield.visible&&!usa,ferido:clamp((.42-player.hp/player.maxHp)/.24,0,1),gelo:clamp(((player.cold||0)-48)/24,0,1),fraco:Math.max(nec(player.hunger),nec(player.thirst)),ag,eu:!0,livre:fora,corre:!!player.correndo,cansa:clamp(1-player.st/(player.maxSt*.45),0,1),air:V8.pulo>.05,sal:V8.salto,vx:player.vel.x*lento,vz:player.vel.z*lento,yaw:P.g.rotation.y,zone:player.zone,atk:player.atkT>0,hurt:player.hurtT>0,block:player.blocking&&player.atkT<=0,charge:player.charging,
        weight:a.weight==='pesado'?1:a.weight==='médio'?0.5:0.1,carry:fora?0:CARRY[P.atkFamily]||0,light:handFlame.visible&&!beltTorch.visible&&!V8.tochaMao&&player.atkT<=0,av:V8.avanco?V8.avanco():0},dt);}
    V8.tickBeasts(dt);V8.tickShield();const cold=weather.cur.rainAmt>0.25&&player.zone==='vila';
    for(const k of V8.bodies){if(k===P)continue;const g=k.g,o=own.get(k)||k.owner||{};if(o.dead||!g.parent)continue;
      const d=Math.hypot(g.position.x-px,g.position.z-pz);if(d>95){k.lx=undefined;g.visible=g.visible;continue;}
      k.sk=(k.sk||0)+1;const every=d>45?4:d>24?2:1;k.acc=(k.acc||0)+dt;if(k.sk%every)continue;const D=k.acc;k.acc=0;
      const vx=k.lx===undefined?0:(g.position.x-k.lx)/D,vz=k.lx===undefined?0:(g.position.z-k.lz)/D;k.lx=g.position.x;k.lz=g.position.z;
      if(Math.hypot(vx,vz)>14)continue;
      V8.gait(k,{gu:k.armaId&&!o.isVillager&&(o.state==='chase'||o.state==='hostile'),esc:k.shield&&k.shield.visible,ferido:o.maxHp&&!o.isVillager?clamp((.35-o.hp/o.maxHp)/.2,0,1):0,vx,vz,yaw:g.rotation.y,zone:o.zone||player.zone,atk:o.atkT>0,hurt:o.hurtT>0,stoop:o.stoop||0,cold:cold&&!o.atkT&&o.isVillager,carry:k.tool?0.35:0.1,weight:k.spec8&&k.spec8.armor?0.6:0.1},D);}
  };
  const _r=renderer.render.bind(renderer);let lt=performance.now();
  renderer.render=function(s,c){if(s===scene){const n=performance.now();V8.poseAll((n-lt)/1000);lt=n;V8.tickShadow();/* o three marca o esqueleto como feito ao desenhar a sombra; no quadro sem sombra ele reaproveitava o do quadro anterior, e o corpo ficava atrás da espada e do escudo */if(!V8.esqueletoVelho)renderer.info.render.frame++;}_r(s,c);};
}
