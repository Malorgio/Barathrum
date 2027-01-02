/* ---------- DRAGÃO NEGRO: LODO, CRÂNIO, LÂMINA E ÁCIDO ----------
   Ficha em docs/CRIATURAS.md. Corpo, movimento e ácido saem da prévia (88zg); o lodaçal, de 16p e 88y4.
   Um só, e não volta. A boca é costurada pelos próprios dentes: ele não morde e quase não faz barulho. Quem para no lodaçal vê um tronco que muda de lugar.
   Para soprar ergue o pescoço, e o papo mole aparece. Ferido ali, engasga. O ácido come o ferro de quem ele pega; a água do lodo lava. */
if(V8.charcoNegro&&V8.negro){
  const G=V8.negro,P0=V8.charcoNegro,{V,mix,clamp,ss}=V8.gundar,{MOV,CV,poseK,li}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA,NOME='Dragão Negro',AG=P0.AG;
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z),piso=(x,z)=>P0.agua(x,z)>0?AG:groundH(x,z),dC=(x,z)=>H(x-P0.X,z-P0.Z),BEIRA=P0.R*1.15,LIM=.74;
  const HP=1250,PAPO=90;/* PAPO: quanto o papo aguenta, somado entre um sopro e outro */
  /* [início, fim, % da vida, tira do escudo] */
  const CABECA=[1.34,1.86,30,.70],CAUDA=[1.46,2.02,28,.65],JATO=5;
  const L=V8.negroLuta={ok:0,ms:0,fim:0,revistado:0,visto:0,hp:0,depois:0,papo:0,lamina:0,acertos:0,engasgou:0,mergulhos:0};
  let raiz=null,fase=0,fora=1,emp=null,D=null,acido=null,fel=0,tF=0,vento=0,abre=0,nL=0;

  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.42};};
  const fere=(x,z,pct,tira,forca,som)=>{const p=player.pos,ax=x-p.x,az=z-p.z,q=H(ax,az)||1,frente=Math.abs(volta(Math.atan2(ax,az)-player.yaw))<1.3;parryT=0;V8.danoDe&&V8.danoDe(x,z);let d=V8.vidaRef({bossId:"negro"})*pct/100;L.acertos++;
    if(tira&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;V8.som('tabua',p.x,p.z,{v:1,rate:.7});if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.9;d*=.6;}else d*=.3;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:NOME});player.blocking=b;joga(-ax/q,-az/q,forca*.7);return'bloqueou';}
    damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:NOME});hitStopT=Math.max(hitStopT,.07);camShake=Math.max(camShake,.1+pct*.010);V8.som(som,p.x,p.z,{v:1,rate:.7});joga(-ax/q,-az/q,forca);return'feriu';};
  const corroi=()=>{fel=4;tF=Math.min(tF,.5);if(!L.aviso){L.aviso=1;flashPrompt('O ácido come o ferro. Role na água para lavar.');}};

  class Dragao{
    constructor(){this.cd={};this.feito={};this.est='ausente';}
    loc(x,z){const dx=x-this.x,dz=z-this.z,s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[(dx*c-dz*s)/RG,(dx*s+dz*c)/RG];}
    mun(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[this.x+(x*c+z*s)*RG,this.z+(-x*s+z*c)*RG];}
    para(x,z){return volta(Math.atan2(x-this.x,z-this.z)-this.yaw);}
    pt(n){return this.C.pos[n].clone().applyMatrix4(this.C.g.matrixWorld);}
    /* ponto preso a um osso, dado na medida do corpo em repouso */
    no(n,x,y,z){const h=this.C.def[n][1];return V(x-h[0],y-h[1],z-h[2]).applyQuaternion(this.C.rot[n]).add(this.C.pos[n]).applyMatrix4(this.C.g.matrixWorld);}
    som(n,o){V8.som(n,this.x,this.z,{max:220,...o});}
    /* o rugido que não acha a boca: grave, abafado, com o ácido no meio */
    ronca(v=1,r=1,leg){this.som('urso',{v:v*.8,rate:.27*r,ref:24,prio:3,legenda:leg??'um ronco que não acha a boca'});this.som('gargarejo',{v:v*.9,rate:.42*r,ref:14});}
    larga(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}
    zera(){this.larga();Object.assign(this,{est:'ausente',x:P0.X,z:P0.Z,yaw:0,clip:null,modo:'vigia',t:0,ta:0,ant:null,bl:0,bd:.3,p:null,feito:{},cd:{sopro:5,mergulho:14,ameaca:0},tP:0,soma:0,longe:1e9,tc:0,far:0,esp:0,sob:0,lon:0,ping:0,resto:0,tj:0});this.C.g.visible=false;}
    vive(){const h=L.hp>0?L.hp:HP;this.e={k:{g:this.C.g},pos:new THREE.Vector3(this.x,0,this.z),home:new THREE.Vector3(P0.X,0,P0.Z),yaw:this.yaw,state:'chase',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,hitDone:false,zone:Zn,dmg:10,speed:1,alert:3,aggro:0,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'corrompido',zoneId:null,eco:true,ng:this,name:NOME,hp:h,maxHp:HP,souls:1600,posture:1e6,brain:(e,dt)=>this.pensa(e,dt)};enemies.push(this.e);}

    /* ================= POSE ================= */
    posa(){const m=MOV[this.clip||this.modo],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));return this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    troca(clip,modo,t,bd){if(this.p){this.ant=this.p;this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.ta=t;this.feito={};}
    toca(n,bd=.25){this.troca(n,null,0,bd);}segue(m,bd=.5){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    get fundo(){return this.est==='espreita'||this.est==='submerso';}
    poe(){const x=this.x-P0.X,z=this.z-P0.Z,u=P0.u(x,z);if(u>LIM&&!(this.e&&this.e.dead)){this.x=P0.X+x*LIM/u;this.z=P0.Z+z*LIM/u;}const p=this.p=this.posa(),g=this.C.g;
      /* o meio do corpo assenta no que há debaixo das quatro patas */let y=0;for(const[a,b]of[[1.9,2.5],[-1.9,2.5],[1.8,-2.4],[-1.8,-2.4]])y+=chao(...this.mun(a,b))/4;this.y=mix(this.y??y,y,.2);g.position.set(this.x,this.y,this.z);g.rotation.y=this.yaw;poseK(this.C,p);g.updateMatrixWorld(true);if(this.e){this.e.yaw=this.yaw;this.alvo();}CV.uAc.value=p.ac;}
    get papoAberto(){return this.clip==='sopro'&&this.t>.85&&this.t<2.05||this.clip==='engasga'&&this.t<1.8;}
    alvo(){const e=this.e,q=player.pos,y0=chao(q.x,q.z),pa=this.papoAberto;if(this.fundo||this.clip==='afunda'&&this.t>1.2&&this.t<4.5){e.pos.set(this.x,9,this.z);this.parte='lodo';return;}e.pos.y=0;let m=1e9,B=null;
      for(const[n,r,k]of PARTES){const w=this.pt(n),pp=pa&&/^n[123]$/.test(n);if(w.y-y0-r*RG>(pp?3:1.9))continue;const d=H(q.x-w.x,q.z-w.z)-r*RG-(pp?1.7:0);/* papo aberto ganha das patas: é para ele que o golpe vai */if(d<m){m=d;B=[w,r*RG,pp?'papo':k];}}
      if(!B){e.pos.set(this.x,0,this.z);this.parte='couro';return;}const[w,r,k]=B,dx=q.x-w.x,dz=q.z-w.z,d=H(dx,dz)||1,f=Math.min(r,d*.7);this.parte=k;e.pos.set(w.x+dx/d*f,0,w.z+dz/d*f);}
    empurra(){if(player.zone!==Zn||this.fundo)return;const p=player.pos,y0=chao(p.x,p.z);for(const[n,r]of SOLIDO){const w=this.pt(n);if(w.y-y0-r*RG>1.4||w.y<y0-.8)continue;const dx=p.x-w.x,dz=p.z-w.z,d=H(dx,dz),m=r*RG+.35;if(d<m&&d>.001){const k=(m-d)*.6;p.x+=dx/d*k;p.z+=dz/d*k;}}}
    gira(a,max,dt){const d=volta(a-this.yaw);this.yaw=volta(this.yaw+clamp(d,-max*GR*dt,max*GR*dt));return Math.abs(d);}
    anda(a,dt,vel=1){const q=this.gira(a,18*vel,dt),k=q>.8?.35:1,v=MOV.anda.v*k*vel*RG*dt;this.segue('anda');this.t+=dt*(vel-1);this.x+=Math.sin(this.yaw)*v;this.z+=Math.cos(this.yaw)*v;}
    /* por baixo do lodo: só o alto do crânio, as placas e a esteira na água */
    nada(x,z,v,dt){const q=this.gira(Math.atan2(x-this.x,z-this.z),v*16,dt),k=(q>1?.3:1)*v*dt;this.x+=Math.sin(this.yaw)*k;this.z+=Math.cos(this.yaw)*k;if((this.es=(this.es||0)+dt*Math.min(2,v))>.32){this.es=0;const[a,b]=this.mun(sorte(-.4,.4),9.2);P0.onda(a,b,.55);const[c,d]=this.mun(sorte(-1.2,1.2),sorte(-3,5));P0.onda(c,d,.35);}return H(x-this.x,z-this.z);}

    /* ================= ESPREITA ================= meio minuto entre o silêncio e o corpo */
    sinal(){const p=player.pos,a=Math.atan2(P0.X-p.x,P0.Z-p.z)+sorte(-.4,.4);this.est='espreita';this.tc=0;this.x=P0.X+Math.sin(a)*P0.R*.5;this.z=P0.Z+Math.cos(a)*P0.R*.5;this.yaw=volta(Math.atan2(p.x-this.x,p.z-this.z)+1.2);this.troca('afunda',null,3,.01);this.p=null;this.C.g.visible=true;flashPrompt('As aves calaram.');}
    chega(dt){const t=this.tc+=dt,F=this.feito,p=player.pos;V8.calaT=Math.max(V8.calaT||0,.5);vento=.8*ss(3,12,t);abre=ss(8,18,t);this.t=3;this.bl=0;const d=H(p.x-this.x,p.z-this.z);this.longe=d;if(t>5&&d>12*RG)this.nada(p.x,p.z,t>16?2.6:1.1,dt);else if(t>5)this.gira(Math.atan2(p.x-this.x,p.z-this.z),22,dt);
      if(!F.a&&t>6){F.a=1;V8.som('rajadadeserto',p.x+20,p.z,{v:.55,rate:.7,ref:20,legenda:'o vento virou'});}if(!F.b&&t>12){F.b=1;this.som('bolhas',{v:.8,rate:.5,ref:16,legenda:'bolhas, onde havia um tronco'});}if(!F.c&&t>19){F.c=1;this.ronca(.8,.9);camShake=Math.max(camShake,.12);}
      this.poe();if(t>22&&d<16*RG||t>32){L.visto=1;this.vive();this.emerge();saveGame();}}
    emerge(){this.est='luta';this.clip='afunda';this.t=this.ta=4.2;this.feito={};this.bl=0;this.som('golfada',{v:1,rate:.4,ref:18});this.ronca(1,1);}
    mergulha(){L.mergulhos++;this.cd.mergulho=sorte(20,28);this.toca('afunda',.3);this.som('golfada',{v:.8,rate:.45,ref:14});}
    vai(){this.far=0;this.fugiu=1;this.mergulha();}

    /* ================= DECIDIR ================= */
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const p=player.pos,d=H(p.x-this.x,p.z-this.z)/RG,cl=this.clip;this.longe=d*RG;this.ta=this.t;this.bl=Math.max(0,this.bl-dt);e.hurtT=Math.max(0,e.hurtT-dt);this.soma=Math.max(0,this.soma-dt*11);for(const n in this.cd)this.cd[n]-=dt;L.hp=e.hp;
      if(this.est==='submerso'){this.t=this.ta=3;this.sub+=dt;if(this.fugiu){if(this.sub>1.6){this.fugiu=0;L.depois=agora()+.5;this.zera();return;}}
        else{/* sai de lado, não em cima */const a=this.ao,x=p.x+Math.sin(a)*9.5*RG,z=p.z+Math.cos(a)*9.5*RG,q=this.sub<3.6?this.nada(x,z,7,dt):0;if(q<2.5||this.sub>3.6){if(this.gira(Math.atan2(p.x-this.x,p.z-this.z),95,dt)<.35||this.sub>5.4)this.emerge();}}}
      else{this.t+=dt;if(cl){this.golpe(cl,dt,d);if(this.clip===cl&&this.est==='luta'&&this.t>=MOV[cl].dur-.02)this.fimDe(cl);}else this.luta(d,dt);}
      if(!this.e||this.e.dead)return;this.poe();this.empurra();this.peso();this.baba(dt);}
    peso(){const m=MOV[this.clip||this.modo];if(!m.imp||this.fundo)return;const a=m.laco?this.t%m.dur:this.t,b=a-(this.t-this.ta);for(const[ti,f,x,z]of m.imp)if((b<ti&&a>=ti)||(m.laco&&b<0&&b+m.dur<ti)){const[X,Z]=this.mun(x,z),ag=P0.agua(X,Z)>.02;if(ag){for(let i=0;i<3;i++)P0.espirra(X+sorte(-.7,.7),Z+sorte(-.7,.7),f*1.1);V8.som('splash',X,Z,{v:Math.min(1,.4+f*.4),rate:.55,ref:8+7*f});}else spawnBurst(X,chao(X,Z)+.1,Z,0x3d3626,8);V8.som('queda',X,Z,{v:Math.min(1,.25+f*.45),rate:.55-.1*f,ref:8+8*f});camShake=Math.max(camShake,f*.18*ss(36,7,this.longe));}}
    luta(d,dt){const p=player.pos,[a,b]=this.loc(p.x,p.z),an=Math.atan2(a,b),q=Math.abs(an),k=this.e.hp/HP,dc=dC(p.x,p.z);
      if(player.dead||player.zone!==Zn){this.segue('vigia');if((this.far+=dt)>5)this.vai();return;}
      /* não sai do lodo. Quem se afasta ele deixa ir */if(dc>BEIRA+16){this.segue('vigia');if((this.far+=dt)>8)this.vai();return;}this.far=0;
      this.sob=Math.abs(a)<4.6&&b>-4.5&&b<5?this.sob+dt:Math.max(0,this.sob-dt*.6);this.lon=d>17?this.lon+dt:0;
      if(this.tP>0){this.tP-=dt;if(q>.3)this.anda(this.yaw+an,dt,.9);else this.segue('vigia');return;}
      if(k<.55&&!this.irou){this.irou=1;this.ataca('ameaca');return;}
      if(this.sob>2.2&&!(this.cd.ameaca>0)){this.sob=0;this.cd.ameaca=11;this.ataca('ameaca');return;}
      if((this.lon>2.6||this.sob>4.5||k<.55&&d>12)&&!(this.cd.mergulho>0)){this.sob=this.lon=0;this.ao=Math.atan2(this.x-p.x,this.z-p.z)+(Math.random()<.5?-1:1)*sorte(.9,2.2);this.mergulha();return;}
      const fr=[];if(b<-3.5&&d<14&&q>1.9)fr.push('cauda','cauda');if(b>6&&b<11&&Math.abs(a)<4.4)fr.push('cabeca','cabeca');if(!(this.cd.sopro>0)&&q<.42&&d>5&&d<17)fr.push('sopro','sopro');
      if(fr.length){const n=fr[Math.random()*fr.length|0];if(n==='sopro')this.cd.sopro=k<.55?9:13;this.ataca(n);return;}
      this.anda(this.yaw+an,dt,d>12?2.1:1.6);}
    ataca(n){this.toca(n,.3);if(n==='sopro')this.som('gargarejo',{v:1,rate:.4,ref:16,prio:2});else if(n==='ameaca')this.ronca(1,.9,'');else{this.som('rosnado',{v:.7,rate:.32,ref:14});V8.ameacaDe&&V8.ameacaDe(this.x,this.z);}}
    fimDe(cl){const k=this.e.hp/HP;this.tP=cl==='sopro'?.3:cl==='engasga'?.5:cl==='afunda'?.25:k<.55?sorte(.3,.7):sorte(.6,1.3);if(cl==='sopro')L.papo*=.5;this.segue('vigia',.4);}
    golpe(cl,dt,d){const t=this.t,F=this.feito,p=player.pos,liv=player.rollT<=0,T=A=>t>=A[0]&&t<=A[1];
      if(cl==='cabeca'){if(t<1.0)this.gira(this.yaw+this.para(p.x,p.z),30,dt);if(!F.s&&t>1.2){F.s=1;this.som('chicote',{v:.8,rate:.33,ref:12});}
        if(T(CABECA)){const a=this.pt('n4'),b=this.no('cabeca',0,2.1,9.7),k=clamp(((p.x-a.x)*(b.x-a.x)+(p.z-a.z)*(b.z-a.z))/(H(b.x-a.x,b.z-a.z)**2||1),0,1),X=mix(a.x,b.x,k),Z=mix(a.z,b.z,k),Y=mix(a.y,b.y,k);P0.onda(b.x,b.z,.8);if(!F.b&&liv&&H(p.x-X,p.z-Z)<.86*RG&&Y-chao(p.x,p.z)<2.3){F.b=1;fere(X,Z,CABECA[2],CABECA[3],7,'queda');}}return;}
      if(cl==='cauda'){if(t<1.0)this.gira(this.yaw+volta(this.para(p.x,p.z)+PI),22,dt);if(!F.s&&t>1.36){F.s=1;this.som('chicote',{v:1,rate:.42,ref:13});this.som('metal',{v:.35,rate:.5,ref:10});}
        if(!F.b&&T(CAUDA)&&liv){const A=[...['r3','r4','r5','r6'].map(n=>this.pt(n)),this.no('r6',0,1.16,-12.3)];for(let i=0;i<4&&!F.b;i++){const a=A[i],b=A[i+1],ux=b.x-a.x,uz=b.z-a.z,k=clamp(((p.x-a.x)*ux+(p.z-a.z)*uz)/(ux*ux+uz*uz),0,1),X=a.x+ux*k,Z=a.z+uz*k,Y=mix(a.y,b.y,k)-chao(p.x,p.z),ag=typeof V8.agachado==='function'?V8.agachado():V8.agachado;/* agachado, a lâmina alta passa por cima */if(H(p.x-X,p.z-Z)<.72*RG&&Y<(ag?1.15:2.1)){F.b=1;fere(X,Z,CAUDA[2],CAUDA[3],7,'rasga');player.bleed=Math.max(player.bleed,8);}}}return;}
      if(cl==='sopro'){if(t<1.95)this.gira(this.yaw+this.para(p.x,p.z),22,dt);if(L.papo>=PAPO&&t>.9&&t<2.05){this.fura();return;}if(!F.j&&t>2.0){F.j=1;this.som('golfada',{v:1,rate:.5,ref:20,prio:3});this.som('esfola',{v:.9,rate:.5,ref:18});}return;}
      if(cl==='ameaca'){if(!F.v&&t>1.3){F.v=1;this.som('asas',{v:1,rate:.34,ref:18});if(d<6.4&&liv)fere(this.x,this.z,9,.3,10,'queda');for(let i=0;i<8;i++){const[x,z]=this.mun(sorte(-7,7),sorte(-3,4));P0.onda(x,z,.9);}}return;}
      if(cl==='afunda'){if(t<1.8){if(Math.random()<dt*16)P0.espirra(...this.mun(sorte(-1.4,1.4),sorte(-4,6)),.5);}else if(t<4.1){this.est='submerso';this.sub=0;if(this.fugiu)return;this.som('bolhas',{v:.8,rate:.5,ref:12});}
        else if(!F.e&&t>4.45){F.e=1;for(let i=0;i<9;i++)P0.espirra(...this.mun(sorte(-1.6,1.6),sorte(-3,8)),1.3);this.som('splash',{v:1,rate:.45,ref:18});if(d<4.2&&liv)fere(this.x,this.z,14,.4,8,'queda');}return;}
      if(cl==='engasga'){if(t>.2&&t<2.2&&(F.q=(F.q||0)+dt)>.4){F.q=0;this.tira(HP*.016);}return;}
      if(cl==='dano'&&!F.a){F.a=1;this.ronca(.8,1.25,'um gemido entre os dentes');}}
    /* o papo cheio abre para dentro */
    fura(){L.engasgou++;L.papo=0;this.cd.sopro=14;const q=this.pt('n2');spawnBurst(q.x,q.y,q.z,0x8a8a3a,22);this.som('rasga',{v:1,rate:.5,ref:14});this.ronca(1,1.2,'o ácido volta para dentro');camShake=Math.max(camShake,.22);if(!L.dica){L.dica=1;flashPrompt('O papo se abre. O ácido volta para dentro dele.');}this.toca('engasga',.15);this.tira(HP*.04);}

    /* ================= ÁCIDO ================= */
    baba(dt){const p=this.p,m=MOV[this.clip||this.modo],t=this.t,g=player.pos;if(this.fundo||this.longe>70)return;
      this.ping+=dt*(3+22*p.ac*p.ac);while(this.ping>1){this.ping--;const z=sorte(8,9.75),s=Math.random()<.5?1:-1,b=this.no('cabeca',s*mix(.44,.22,(z-8)/1.75),2.05,z);if(b.y>piso(b.x,b.z)+.1)acido.novo(b.x,b.y,b.z,sorte(-.1,.1),-.2,sorte(-.1,.1),.9,sorte(.8,1.5),2);if(Math.random()<.12)P0.onda(b.x,b.z,.12);}
      const j=m.jato;if(!j||!this.clip||t<j[0]||t>j[1])return;this.resto+=j[2]*640*dt;const k=this.resto|0;this.resto-=k;const q=this.C.g.quaternion.clone().multiply(this.C.rot.cabeca);for(let i=0;i<k;i++){/* quatro cordões, cada um de uma falha da costura: o rumo ondula devagar, sem sorteio por gota, e o fio não se desfaz em grão */const l=i&3,s=[-1,1,-.35,.35][l],o=t*7+l*2.1,b=this.no('cabeca',s*.24,2.13,l<2?9.3:9.7),d=V(s*.17+.022*Math.sin(o),-.24+.018*Math.sin(o*1.7),1).normalize().applyQuaternion(q);/* fio fino e junto: gota grande de longe parece grão */const v=15.4+sorte(-.35,.35),e=sorte(.05,.62),j_=()=>sorte(-.13,.13);acido.novo(b.x+d.x*e,b.y+d.y*e,b.z+d.z*e,d.x*v+j_(),d.y*v+j_(),d.z*v+j_(),sorte(1.5,2.0),sorte(1.0,1.5),0);}
      if(j[2]<.9||(this.tj-=dt)>0||player.dead||player.zone!==Zn)return;const b=this.no('cabeca',0,2.1,9.7),d=V(0,0,1).applyQuaternion(q),l=H(d.x,d.z)||1,rx=g.x-b.x,rz=g.z-b.z,al=(rx*d.x+rz*d.z)/l,la=Math.abs(rx*d.z-rz*d.x)/l;/* o jato leva tempo para chegar longe */if(t-j[0]<al/15)return;
      if(al>-.6&&al<13&&la<.75+al*.085&&player.rollT<=0){this.tj=.3;const bl=player.blocking&&player.st>0;if(bl){player.st=Math.max(0,player.st-player.maxSt*.12);player.blocking=false;}damagePlayer(Math.max(1,V8.vidaRef({bossId:"negro"})*JATO*(bl?.4:1)/100),{trueDmg:true,attackerName:NOME});player.blocking=bl;V8.danoDe&&V8.danoDe(b.x,b.z);L.acertos++;if(!bl)corroi();}}
    /* flecha e virote: o pescoço erguido fica acima da altura de um homem */
    tiros(){if(!this.e||this.e.dead||!this.p||this.fundo)return;const pa=this.papoAberto,A=pa?[['n1',.8,'papo'],['n2',.8,'papo'],['n3',.7,'papo'],['n4',.6,'papo'],...ALTO]:ALTO;for(let i=projectiles.length-1;i>=0;i--){const s=projectiles[i],w=s.m.position;if(s.zone!==Zn||H(w.x-this.x,w.z-this.z)>16)continue;for(const[n,r,k]of A){if(this.pt(n).distanceTo(w)<r*RG){scene.remove(s.m);projectiles.splice(i,1);this.parte=k;this.leva_(s.dmg*(k==='papo'?1.5:1),1);break;}}if(!this.e||this.e.dead)return;}}

    /* ================= LEVAR GOLPE ================= */
    tira(d){const e=this.e;if(!e)return;d=Math.max(1,Math.round(d));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}if(e.hp-d<=0){this.morre();return;}e.hp-=d;e.hurtT=.12;L.hp=e.hp;}
    leva_(dano,tiro){const e=this.e,k=this.parte;if(!e||k==='lodo')return;let f=PESO[k]||.6;if(this.clip==='engasga')f=Math.max(f,1)*1.4;else if(this.clip==='sopro'&&this.t>4.8&&this.t<6.4&&k==='cabeca')f=1.25;const d=dano*f,q=e.pos;spawnBurst(q.x,chao(q.x,q.z)+1.1,q.z,f>=1?0x5a1410:0x3a3a34,7);
      if(k==='papo'){L.papo+=dano;this.som('esfola',{v:.6,rate:.7,ref:8});}this.tira(d);if(!this.e||this.e.dead)return;this.soma+=d;if(this.soma>HP*.09&&!GOLPE[this.clip]&&this.est==='luta'){this.soma=0;this.toca('dano',.12);}}
    morre(){const e=this.e;L.fim=1;L.hp=0;this.est='morto';this.toca('morte',.3);this.ronca(1,.8,'pela primeira vez, a boca');e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;saveGame();}
    cai(dt){const m=MOV.morte;if(this.t<m.dur){this.ta=this.t;this.t=Math.min(m.dur,this.t+dt);this.bl=Math.max(0,this.bl-dt);this.longe=H(player.pos.x-this.x,player.pos.z-this.z);if(!this.feito.r&&this.t>4.4){this.feito.r=1;this.som('rasga',{v:1,rate:.35,ref:18});}this.poe();this.peso();this.baba(dt);}this.empurra();}
    quadro(){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?58:52);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }
  const GOLPE={cabeca:1,cauda:1,sopro:1,engasga:1,afunda:1,ameaca:1};
  const PARTES=[['maoE',.42,'pata'],['maoD',.42,'pata'],['peE',.40,'pata'],['peD',.40,'pata'],['queixo',.50,'cabeca'],['cabeca',.55,'cabeca'],['n4',.50,'pescoco'],['n3',.55,'pescoco'],['n2',.62,'pescoco'],['n1',.72,'pescoco'],['peito',.98,'flanco'],['meio',.98,'flanco'],['bacia',.95,'flanco'],['r1',.80,'cauda'],['r2',.62,'cauda'],['r3',.48,'cauda'],['r4',.36,'cauda'],['r5',.28,'cauda'],['r6',.25,'cauda']],
    SOLIDO=[['peito',1.0],['meio',1.0],['bacia',.95],['r1',.8],['r2',.6],['r3',.45],['n1',.7],['n2',.6],['n3',.52],['n4',.48],['cabeca',.5],['maoE',.4],['maoD',.4],['peE',.38],['peD',.38]],ALTO=[['cabeca',.75,'cabeca'],['n3',.6,'pescoco'],['peito',1.2,'flanco'],['meio',1.2,'flanco'],['bacia',1.1,'flanco']],
    /* placa segura; o papo não */PESO={pata:.65,cabeca:.7,pescoco:.8,flanco:.75,cauda:.5,papo:1.6,couro:.6};

  /* ================= MONTAR ================= vem a 230 m; some a 380 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[A,Q,R]=await Promise.all([__pacote('negro'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={};await Promise.all([[Q,'couro'],[R,'viga']].flatMap(([d,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await TL.loadAsync(d[n+'-'+s]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));await folga();P0.monta(raiz,TX);await folga();const M=G.materias(TX),pc=await V8.gundar.desempacota(bytes(A.negro));await folga();
      D=L.D=new Dragao();const c=D.C=new G.Corpo(G.OSSOS);c.veste(pc,M);c.sombra=c.sombra.filter((h,j)=>{const s=/^(escama|asa|chifre)$/.test(c.longe[j].name);if(!s)c.g.remove(h);return s;});c.g.scale.setScalar(RG);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);acido=L.acido=G.fazAcido(0,{n:1500,chao:piso});acido.o.userData.keep=true;raiz.add(acido.o);
      D.zera();c.g.visible=acido.o.visible=true;await V8.aquece(raiz);
      /* a placa só termina o material no primeiro desenho, e isso prendia o jogo quase 3 s quando ele surgia. Aqui, ainda a 230 m e com o corpo debaixo da terra, cada material é desenhado uma vez, um por quadro */
      {const F=[],vi=new Set(),qd=()=>new Promise(r=>{const t=setTimeout(r,250);requestAnimationFrame(()=>{clearTimeout(t);r();});}),y=c.g.position.y;raiz.traverse(o=>{if(o.material){F.push([o,o.visible,o.frustumCulled]);o.visible=false;}});c.g.position.set(P0.X,AG-30,P0.Z);c.g.updateMatrixWorld(true);raiz.visible=true;
        try{for(const[o]of F){const k=o.material.uuid+o.castShadow+!!o.isSkinnedMesh;if(vi.has(k))continue;vi.add(k);o.visible=true;o.frustumCulled=false;await qd();await qd();o.visible=false;}}finally{for(const[o,v,u]of F){o.visible=v;o.frustumCulled=u;}c.g.position.y=y;raiz.visible=false;}}
      c.g.visible=false;L.ms=performance.now()-t0|0;L.ok=1;fora=0;})().catch(x=>{console.error('Negro',x);L.erro=String(x)+' '+(x&&x.stack||'');});};

  /* ================= TEMPO ================= */
  const agora=()=>V8.agoraR();/* a volta depois de fugir conta no ritmo do dia antigo (05b) */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const d=player.zone!==Zn?1e9:dC(player.pos.x,player.pos.z);if(!fase){if(d<230)monta();return;}L.lamina=Math.max(0,L.lamina-dt);if(!L.ok)return;raiz.visible=d<380;if(d>=380){if(!fora){fora=1;D.zera();vento=abre=0;acido.limpa();}return;}fora=0;if(dt<=0)return;dt=Math.min(dt,.05);
    const u=acido.u;u.uH.value=renderer.domElement.height;u.uL.value=mix(.12,1,dayCycle.daylight);CV.uTc.value=V8.uTime.value;const sl=dayCycle.sunElev>-.04;CV.uSoD.value.copy(sl?dayCycle.sunDir:dayCycle.moonDir);CV.uSoC.value.set(1.9,1.7,1.4).multiplyScalar(sl?ss(-.02,.25,dayCycle.sunElev)*(1-.75*clamp(V8.cover||0,0,1)):.05);
    if(D.est==='ausente'){vento=Math.max(0,vento-dt*.2);abre=Math.max(0,abre-dt*.2);/* fica quem quer: quatro segundos com o pé no lodo */if(!L.fim&&agora()>=L.depois&&!player.dead&&d<P0.R*.95){if((D.esp+=dt)>4)D.sinal();}else D.esp=0;}
    else if(D.est==='espreita'){if(d>BEIRA+22||player.dead)D.zera();else D.chega(dt);}else{vento=mix(vento,.45,dt*.3);abre=mix(abre,.7,dt*.3);}
    {const em=!!D.e&&!D.e.dead&&d<90;if(em)V8.perigo=.5;else if(L.perigo)V8.perigo=0;L.perigo=em;}
    if(D.e){if(!D.e.dead&&!enemies.includes(D.e))enemies.push(D.e);if(D.e.dead){if(D.est!=='morto')D.morre();D.cai(dt);vento*=1-dt*.3;abre*=1-dt*.3;}D.tiros();}if(D.C.g.visible)D.quadro();
    acido.passa(dt);for(const[x,,z]of acido.cai.splice(0))if(Math.random()<.35)P0.onda(x,z,sorte(.3,.8));
    /* o que ele comeu do ferro não volta: só parar */if(fel>0){const p=player.pos;fel-=dt;if(player.dead)fel=0;else if(player.swimming||weather.cur.rainAmt>.8||player.rollT>0&&P0.agua(p.x,p.z)>.03){fel=0;V8.som('splash',p.x,p.z,{v:.5,rate:1.2});}else{if(player.rollT>0)fel-=dt*2;if(Math.random()<dt*8)acido.novo(p.x+sorte(-.25,.25),chao(p.x,p.z)+sorte(.4,1.4),p.z+sorte(-.25,.25),0,.3,0,.8,.35,3);if((tF-=dt)<0){tF=.8;const b=player.blocking,w=player.weapon,mx=weaponMaxDur(w);player.blocking=false;damagePlayer(Math.max(1,V8.vidaRef({bossId:"negro"})*.016),{trueDmg:true,attackerName:NOME});player.blocking=b;if(mx<1e4)durability[w]=Math.max(1,(durability[w]??mx)-mx*.012);}}}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}}
  const _us=updateSky;updateSky=function(dt){_us(dt);if(player.zone!==Zn||vento<.01&&abre<.01)return;const k=ss(120,50,dC(player.pos.x,player.pos.z));scene.fog.density*=1-.35*abre*k;if(vento>0){const q=vento*k*1.6*(.75+.25*Math.sin(V8.uTime.value*.8));V8.vt[0]=mix(V8.vt[0],q,vento*k);V8.vt[1]=mix(V8.vt[1],q*.4,vento*k);}};

  /* ================= O QUE FICA ================= */
  const morto=()=>L.ok&&D.est==='morto'&&D.t>6.5&&!L.revistado&&(q=>H(player.pos.x-q.x,player.pos.z-q.z)<3.6)(D.no('cabeca',0,2.1,9.2));
  addInteract(Zn,P0.X,P0.Z,P0.R*1.4,'Olhar dentro da boca',()=>{if(!morto())return;const k='k:con_felNegro';if(V8.temLugar&&!V8.temLugar(k,1)){flashPrompt('Não cabe na mochila.');return;}L.revistado=1;V8.dar(k,2);showDialogue(NOME,'Entre os dentes que se quebraram há um badalo de sino, roído até a metade. Alguém o deu a ele para guardar. Ele guardou. Você enche dois vidros com o que ainda pinga, e deixa o badalo onde está.');saveGame();},{cond:()=>!!morto()});
  const _de=damageEnemy;damageEnemy=function(e,dano,k){if(L.lamina>0&&!e.ng&&!e.dead){dano*=1.3;spawnBurst(e.pos.x,groundH(e.pos.x,e.pos.z)+1.1,e.pos.z,0x8a8a3a,6);/* o fel come os dois lados */if(++nL%3===0){const w=player.weapon,mx=weaponMaxDur(w);if(mx<1e4)durability[w]=Math.max(1,(durability[w]??mx)-1);}}if(!e.ng||e.ng.e!==e)return _de(e,dano,k);if(!e.dead)e.ng.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['fim','revistado','visto','hp','depois'],_se=V8.saveExtra;V8.saveExtra=()=>({..._se(),negro:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.negro||{};for(const n of CH)L[n]=+q[n]||0;L.papo=L.lamina=0;emp=null;fel=0;if(L.ok){D.zera();acido.limpa();}};
  /* para os testes */Object.assign(L,{avisos:{cabeca:[CABECA],cauda:[CAUDA],sopro:[[2.0,2.0+JATO,0]],ameaca:[[1.3,1.45,9]]},monta,HP,PAPO,quem:()=>player,bate:(d,k)=>{if(k)D.parte=k;D.e&&D.leva_(d);},chao,P0,ar:()=>({vento,abre}),fel:()=>fel,item:l=>interactables.filter(q=>q.label===l)});
}
