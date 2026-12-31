/* ---------- CARMESIM: CHEGADA, VOO, FOGO E FIM ----------
   Ficha em docs/CRIATURAS.md. Corpo, movimento e fogo saem da prévia (88za); o lugar, de 16zd e 88zb.
   Um só, e não volta. Ninguém o encontra parado: quem fica na torre queimada ouve primeiro o que se cala. Quarenta segundos do sinal ao corpo.
   A bolsa sob a garganta incha antes do fogo. Cheia e furada, o óleo queima nele. De longe, flecha; de perto, corta-se a garganta quando o bote desce ao chão: a bolsa cortada não aguenta encher. */
/* DESLIGADO em 28/12/2026 por ordem de Felipe: nenhum dragão nesta etapa. Só volta com ?dragoes no endereço. */
if(/[?&]dragoes/.test(location.search)&&V8.torreQ&&V8.carmesim){
  const G=V8.carmesim,P0=V8.torreQ,{V,mix,clamp,ss}=V8.gundar,{MOV,CV,poseK,li}=G,H=Math.hypot,PI=Math.PI,GR=PI/180,Zn='vila',RG=V8.REGUA,NOME='Carmesim';
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),chao=(x,z)=>groundH(x,z);
  const HP=1500,CORTE=110,LIM=25;/* CORTE: quanto a garganta aguenta; LIM: até onde ele anda, do meio do terreiro */
  /* [início, fim, % da vida, tira do escudo] */
  const MORDE=[1.44,1.70,34,.75],PANCADA=[1.68,1.88,30,.70],CAUDA=[1.46,2.06,26,.60],JATO=6;
  const L=V8.carmesimLuta={ok:0,ms:0,fim:0,revistado:0,visto:0,hp:0,depois:0,corte:0,lamina:0,acertos:0,furou:0,voos:0,passou:0,quebrou:0};
  let raiz=null,fase=0,fora=1,emp=null,D=null,fogo=null,brasa=0,tB=0,sombra=null,vento=0,abre=0,escuro=0;const poças=[];

  const joga=(x,z,f)=>{emp={x:x*f,z:z*f,t:.45};};
  const fere=(x,z,pct,tira,forca,som)=>{const p=player.pos,ax=x-p.x,az=z-p.z,q=H(ax,az)||1,frente=Math.abs(volta(Math.atan2(ax,az)-player.yaw))<1.3;parryT=0;V8.danoDe&&V8.danoDe(x,z);let d=V8.vidaRef({bossId:"carmesim"})*pct/100;L.acertos++;
    if(tira&&player.blocking&&player.st>0&&frente){player.st-=player.maxSt*tira;V8.som('tabua',p.x,p.z,{v:1,rate:.7});if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.9;d*=.6;}else d*=.3;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:NOME});player.blocking=b;joga(-ax/q,-az/q,forca*.7);return'bloqueou';}
    damagePlayer(Math.max(1,d),{trueDmg:true,attackerName:NOME});hitStopT=Math.max(hitStopT,.07);camShake=Math.max(camShake,.1+pct*.010);V8.som(som,p.x,p.z,{v:1,rate:.7});joga(-ax/q,-az/q,forca);return'feriu';};
  const queima=()=>{brasa=4.5;tB=Math.min(tB,.5);if(!L.aviso){L.aviso=1;flashPrompt('O óleo pega em você. Role no chão para apagar.');}};

  class Dragao{
    constructor(){this.cd={};this.feito={};this.est='ausente';}
    loc(x,z){const dx=x-this.x,dz=z-this.z,s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[(dx*c-dz*s)/RG,(dx*s+dz*c)/RG];}
    mun(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[this.x+(x*c+z*s)*RG,this.z+(-x*s+z*c)*RG];}
    para(x,z){return volta(Math.atan2(x-this.x,z-this.z)-this.yaw);}
    pt(n){return this.C.pos[n].clone().applyMatrix4(this.C.g.matrixWorld);}
    som(n,o){V8.som(n,this.x,this.z,{max:260,...o});}
    /* rugido feito com os sons que o jogo já tem, bem abaixo do tom */
    ruge(v=1,r=1,leg){this.som('urso',{v,rate:.34*r,ref:34,prio:3,legenda:leg||'um rugido que se sente no chão'});this.som('fornalha',{v:v*.8,rate:.45*r,ref:26});this.som('rochedo',{v:v*.5,rate:.5*r,ref:22});}
    larga(){if(!this.e)return;const i=enemies.indexOf(this.e);if(i>=0)enemies.splice(i,1);if(lockTarget===this.e)lockTarget=null;this.e=null;}
    zera(){this.larga();Object.assign(this,{est:'ausente',x:P0.X,z:P0.Z,yaw:P0.yaw,h:0,roll:0,pit:0,v:0,clip:null,modo:'vigia',t:0,ant:null,bl:0,bd:.3,p:null,feito:{},cd:{sopro:4},tP:0,soma:0,longe:1e9,tc:0,vf:null,so:0,sob:0,far:0,esp:0,bolsa:0,jato:0});this.C.g.visible=false;}
    vive(){const h=L.hp>0?L.hp:HP;this.e={k:{g:this.C.g},pos:new THREE.Vector3(this.x,0,this.z),home:new THREE.Vector3(P0.X,0,P0.Z),yaw:this.yaw,state:'chase',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,hitDone:false,zone:Zn,dmg:10,speed:1,alert:3,aggro:0,boss:false,bossId:null,slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'corrompido',zoneId:null,eco:true,cr:this,name:NOME,hp:h,maxHp:HP,souls:1800,posture:1e6,brain:(e,dt)=>this.pensa(e,dt)};enemies.push(this.e);}

    /* ================= POSE ================= */
    posa(){const m=MOV[this.clip||this.modo],p=m.f(m.laco?this.t%m.dur:Math.min(this.t,m.dur));return this.bl>0&&this.ant?li(this.ant,p,ss(0,1,1-this.bl/this.bd)):p;}
    troca(clip,modo,t,bd){if(this.p){this.ant=this.p;this.bl=this.bd=bd;}this.clip=clip;if(modo)this.modo=modo;this.t=t;this.ta=t;this.feito={};}
    toca(n,bd=.25){this.troca(n,null,0,bd);}segue(m,bd=.5){if(this.clip||this.modo!==m)this.troca(null,m,0,bd);}
    poe(){const p=this.p=this.posa(),g=this.C.g;
      /* no voo, a bolsa e o jato são postos por cima da pose */if(this.vf&&this.vf.sopra){p.bo=this.bolsa;if(this.jato){p.br=1;p.q=34;}}
      g.position.set(this.x,chao(this.x,this.z)+this.h+(p.y||0)*RG,this.z);g.rotation.set(this.pit,this.yaw,this.roll,'YXZ');poseK(this.C,p);g.updateMatrixWorld(true);if(this.e){this.e.yaw=this.yaw;this.alvo();}
      CV.uBo.value=p.bo;CV.uBr.value=p.br;CV.uFe.value=Math.max(p.fe,L.corte>=CORTE&&!this.feito.fu?.35*ss(.2,.8,p.bo):0);this.boR=p.bo;}
    get alto(){return this.h+((this.p&&this.p.y)||0)*RG;}
    /* onde a arma alcança: [osso, raio, parte] */
    alvo(){const e=this.e,q=player.pos,y0=chao(this.x,this.z);if(this.alto>3){e.pos.set(this.x,0,this.z);if(H(q.x-this.x,q.z-this.z)<4)e.pos.y=9;this.parte='ar';return;}e.pos.y=0;let m=1e9,B=null;
      for(const[n,r,k]of PARTES){const w=this.pt(n);if(w.y-y0-r*RG>1.9)continue;const d=H(q.x-w.x,q.z-w.z)-r*RG;if(d<m){m=d;B=[w,r*RG,k];}}
      if(!B){e.pos.set(this.x,0,this.z);this.parte='couro';return;}let[w,r,k]=B;/* com o bote no chão, quem está ao lado da cabeça, e não na frente dela, alcança a garganta */if(k==='cabeca'&&this.clip==='morde'&&this.t>1.5&&this.t<2.6){const c=this.pt('cabeca');if(this.loc(q.x,q.z)[1]<this.loc(c.x,c.z)[1]+.25)k='garganta';}const dx=q.x-w.x,dz=q.z-w.z,d=H(dx,dz)||1,f=Math.min(r,d*.7);this.parte=k;e.pos.set(w.x+dx/d*f,0,w.z+dz/d*f);}
    /* só o que encosta no chão empurra: dá para passar por baixo dele */
    empurra(){if(player.zone!==Zn||this.alto>1.5)return;const p=player.pos,y0=chao(this.x,this.z);for(const[n,r]of SOLIDO){const w=this.pt(n);if(w.y-y0-r*RG>1.5)continue;const dx=p.x-w.x,dz=p.z-w.z,d=H(dx,dz),m=r*RG+.35;if(d<m&&d>.001){const k=(m-d)*.6;p.x+=dx/d*k;p.z+=dz/d*k;}}
      for(const o of P0.panos)if(o.vivo)for(const[n,r]of SOLIDO){const w=this.pt(n);if(w.y-y0<2.2&&H(o.x-w.x,o.z-w.z)<r*RG+1.0){P0.quebra(o);L.quebrou++;break;}}}
    gira(a,max,dt){const d=volta(a-this.yaw);this.yaw=volta(this.yaw+clamp(d,-max*GR*dt,max*GR*dt));return Math.abs(d);}
    anda(a,dt,vel=1){const q=this.gira(a,24*vel,dt),k=q>.7?.25:1,v=MOV.anda.v*k*vel*RG*dt;this.segue('anda');this.t+=dt*(vel-1);const x=this.x+Math.sin(this.yaw)*v,z=this.z+Math.cos(this.yaw)*v;if(H(x-P0.X,z-P0.Z)<LIM||H(x-P0.X,z-P0.Z)<H(this.x-P0.X,this.z-P0.Z)){this.x=x;this.z=z;}}

    /* ================= CHEGADA ================= quarenta segundos do sinal ao corpo */
    sinal(){this.est='chegada';this.tc=0;this.feito={};flashPrompt('As aves calaram.');}
    chega(dt){const t=this.tc+=dt,F=this.feito,p=player.pos;V8.calaT=Math.max(V8.calaT,.5);vento=ss(5,16,t);abre=ss(14,24,t);
      if(!F.a&&t>7){F.a=1;V8.som('rajadadeserto',p.x+20,p.z,{v:.7,rate:.8,ref:20,legenda:'o vento virou'});}
      if(!F.b&&t>17){F.b=1;V8.som('asas',p.x,p.z-40,{v:.5,rate:.30,ref:40,legenda:'alguma coisa grande, em cima'});}
      /* a sombra cruza o chão duas vezes */for(const[k,a]of[[21,.6],[29,2.5]]){const u=(t-k)/3.4;if(u>0&&u<1){const g=P0.yaw+a,s=mix(-95,95,u);this.sombreia(P0.X+Math.sin(g)*s+(p.x-P0.X)*.7,P0.Z+Math.cos(g)*s+(p.z-P0.Z)*.7,g,ss(0,.2,u)*ss(1,.8,u));if(Math.abs(u-.5)<.1&&!F['s'+k]){F['s'+k]=1;V8.som('asas',p.x,p.z,{v:.8,rate:.26,ref:20});}}}
      if(!F.c&&t>34){F.c=1;V8.som('urso',P0.X,P0.Z,{v:1,rate:.30,ref:60,max:400,prio:3,legenda:'um rugido, antes do corpo'});V8.som('rochedo',P0.X,P0.Z,{v:.8,rate:.4,ref:40,max:400});camShake=Math.max(camShake,.45);}
      if(t>=40){L.visto=1;/* sai da névoa, do lado oposto a quem espera */const a=Math.atan2(P0.X-p.x,P0.Z-p.z)+sorte(-.5,.5),u=[Math.sin(a),Math.cos(a)];this.x=P0.X+u[0]*170;this.z=P0.Z+u[1]*170;this.yaw=volta(a+PI);this.h=46*RG;this.v=20;this.C.g.visible=true;this.vive();this.p=null;this.modo='plana';this.t=0;this.est='voo';this.vf={k:'pousa',t:0,seg:0};saveGame();}}
    /* silhueta no chão, dobrada no relevo */
    sombreia(x,z,g,al){const o=sombra;if(!o)return;o.visible=al>.01;const q=o.geometry.attributes.position,s=Math.sin(g),c=Math.cos(g),n=15;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*40,b=(j/(n-1)-.5)*30,X=x+a*c+b*s,Z=z-a*s+b*c;q.setXYZ(j*n+i,X,chao(X,Z)+.14,Z);}q.needsUpdate=true;o.material.opacity=.62*al*(dayCycle.sunElev>0?1:.45);escuro=Math.max(escuro,al*ss(26,6,H(x-player.pos.x,z-player.pos.z)));}

    /* ================= DECIDIR ================= */
    pensa(e,dt){if(!this.C||dt<=0||e.dead)return;dt=Math.min(dt,.05);const p=player.pos,d=H(p.x-this.x,p.z-this.z)/RG,cl=this.clip;this.longe=d*RG;this.ta=this.t;this.t+=dt;this.bl=Math.max(0,this.bl-dt);e.hurtT=Math.max(0,e.hurtT-dt);this.soma=Math.max(0,this.soma-dt*12);for(const n in this.cd)this.cd[n]-=dt;L.hp=e.hp;
      if(this.est==='voo')this.voa(dt);
      else{if(cl){this.golpe(cl,dt,d);if(this.clip===cl&&this.t>=MOV[cl].dur-.02)this.fimDe(cl);}else this.luta(d,dt);}
      if(!this.e||this.e.dead)return;this.poe();if(this.est!=='voo')this.empurra();this.peso();this.sopra(dt);}
    /* o peso que bate no chão: pó, tremor, som */
    peso(){const m=MOV[this.clip||this.modo];if(!m.imp||this.h>1)return;const a=m.laco?this.t%m.dur:this.t,b=a-(this.t-this.ta);for(const[ti,f,x,z]of m.imp)if((b<ti&&a>=ti)||(m.laco&&b<0&&b+m.dur<ti)){const[X,Z]=this.mun(x,z);fogo.po(X,Z,f);V8.som('queda',X,Z,{v:Math.min(1,.35+f*.5),rate:.62-.12*f,ref:9+9*f,max:200});if(f>.8)V8.som('rochedo',X,Z,{v:.6,rate:.7,ref:16,max:200});camShake=Math.max(camShake,f*.24*ss(44,8,this.longe));
        /* embaixo do pé */if(f<.8&&player.rollT<=0&&H(player.pos.x-X,player.pos.z-Z)<1.05*RG&&!(this.cd.pisa>0)){this.cd.pisa=1.2;fere(X,Z,12,.4,3,'queda');}}}
    luta(d,dt){const p=player.pos,[a,b]=this.loc(p.x,p.z),an=Math.atan2(a,b),q=Math.abs(an),dc=H(p.x-P0.X,p.z-P0.Z),e=this.e,k=e.hp/HP;
      if(player.dead||player.zone!==Zn){this.segue('vigia');if((this.far+=dt)>6)this.sai();return;}
      /* quem foge ele não persegue: vai embora, e volta outro dia com a ferida */if(dc>78){this.far+=dt;if(this.far>9){this.sai();return;}}else this.far=0;
      this.sob=H(a,b)<3.4&&b<5?this.sob+dt:Math.max(0,this.sob-dt);
      if(this.tP>0){this.tP-=dt;if(q>.25)this.anda(this.yaw+an,dt,.6);else this.segue('vigia');return;}
      /* a dois terços e a um terço, sobe */if((k<.70&&L.voos<1)||(k<.36&&L.voos<2)||this.sob>7&&!(this.cd.voo>0)){this.sob=0;this.cd.voo=40;if(k<.70)L.voos=k<.36?2:1;this.toca('decola',.4);this.ruge(.9,1.1);return;}
      const fr=[];if(q>2.0&&d<15.5)fr.push('cauda');if(q<.30&&b>7.4&&b<11.2)fr.push('morde','morde');if(a>.4&&a<6.4&&b>2.6&&b<8.2)fr.push('pancada','pancada');if(!(this.cd.sopro>0)&&q<.45&&d>10.5&&d<27)fr.push('sopro','sopro','sopro');
      if(fr.length){const n=fr[Math.random()*fr.length|0];if(n==='sopro')this.cd.sopro=k<.4?11:15;this.toca(n,.3);if(n!=='sopro')this.som('rosnado',{v:.9,rate:.38,ref:16,prio:2});if(n==='morde'||n==='pancada')V8.ameacaDe&&V8.ameacaDe(this.x,this.z);return;}
      /* perto demais para o bote e fora da asa: recua o alvo girando */this.anda(this.yaw+an,dt,d>16?1.45:1.1);}
    fimDe(cl){if(cl==='decola'){this.p.y=0;this.h+=7*RG;this.est='voo';this.v=6;const n=L.hp<HP*.36?2:1;this.vf=this.vai?{k:'foge',t:0,seg:0,x:this.vai[0],z:this.vai[1]}:{k:'sobe',t:0,seg:0,n,pas:0};this.vai=null;this.troca(null,'bate',0,.35);return;}
      if(cl==='pousa'){this.h=0;}
      const k=this.e.hp/HP;this.tP=cl==='sopro'?.4:cl==='engasga'?.6:k<.4?sorte(.3,.8):sorte(.6,1.4);this.segue('vigia',.4);}
    golpe(cl,dt,d){const t=this.t,F=this.feito,p=player.pos,liv=player.rollT<=0,T=(A)=>t>=A[0]&&t<=A[1];
      if(cl==='morde'){if(t<1.05)this.gira(this.yaw+this.para(p.x,p.z),30,dt);if(!F.s&&t>.7){F.s=1;this.som('folego',{v:1,rate:.4,ref:14});}if(!F.b&&T(MORDE)&&liv){const a=this.pt('queixo'),b=this.pt('n4'),[x,z]=this.loc(p.x,p.z),[u,w]=this.loc(a.x,a.z);if(a.y-chao(a.x,a.z)<2.6&&Math.abs(x-u)<1.25&&z>w-2.2&&z<w+3.6){F.b=1;fere(b.x,b.z,MORDE[2],MORDE[3],6,'morde');player.bleed=Math.max(player.bleed,7);}}return;}
      if(cl==='pancada'){if(t<1.2)this.gira(this.yaw+this.para(p.x,p.z)-.45,26,dt);if(!F.b&&T(PANCADA)&&liv){const a=this.pt('punhoE'),q=H(p.x-a.x,p.z-a.z)/RG;if(a.y-chao(a.x,a.z)<2.4&&q<3.3){F.b=1;if(q<1.9)fere(a.x,a.z,PANCADA[2],PANCADA[3],7,'queda');else fere(a.x,a.z,9,.3,4,'queda');}}return;}
      if(cl==='cauda'){if(!F.s&&t>1.35){F.s=1;this.som('chicote',{v:1,rate:.35,ref:14});}if(!F.b&&T(CAUDA)&&liv){const A=['r3','r4','r5','r6','r7'].map(n=>this.pt(n));for(let i=0;i<4&&!F.b;i++){const a=A[i],b=A[i+1],ux=b.x-a.x,uz=b.z-a.z,k=clamp(((p.x-a.x)*ux+(p.z-a.z)*uz)/(ux*ux+uz*uz),0,1),X=a.x+ux*k,Z=a.z+uz*k;if(H(p.x-X,p.z-Z)<1.0*RG){F.b=1;fere(X,Z,CAUDA[2],CAUDA[3],9,'queda');}}}return;}
      if(cl==='sopro'){for(const[i,g]of[.45,.90,1.38].entries())if(!F['g'+i]&&t>g-.25){F['g'+i]=1;this.som('golfada',{v:.8,rate:.38+.05*i,ref:16,prio:2,legenda:i?'':'a garganta enche'});}if(t<2.0)this.gira(this.yaw+this.para(p.x,p.z),20,dt);
        /* a bolsa cortada não segura o óleo */if(L.corte>=CORTE&&t>1.45&&t<2.0){this.fura();return;}if(!F.j&&t>2.05){F.j=1;this.som('fornalha',{v:1,rate:.6,ref:24,prio:3});this.som('rajadadeserto',{v:.8,rate:.6,ref:20});}return;}
      if(cl==='engasga'){if(t>.2&&t<2.4&&(F.q=(F.q||0)+dt)>.4){F.q=0;this.tira(HP*.018);if(!this.e||this.e.dead)return;const q=this.pt('n4');for(let i=0;i<2;i++){const x=q.x+sorte(-2,2),z=q.z+sorte(-2,2);poças.push([x,z,3.2]);fogo.novo(x,chao(x,z)+.4,z,0,0,0,3,1.4,1);}}return;}
      if(cl==='decola'){if(!F.v&&t>2.42){F.v=1;this.som('asas',{v:1,rate:.28,ref:22});if(d<13&&liv){fere(this.x,this.z,8,.3,9,'queda');}}return;}
      if(cl==='pousa'){/* desliza até parar */this.v=mix(this.v,0,1-Math.exp(-dt*1.9));this.passo(dt);this.roll=mix(this.roll,0,1-Math.exp(-dt*4));if(!F.v&&t>1.6){F.v=1;this.som('asas',{v:1,rate:.28,ref:22});}if(!F.b&&t>2.75){F.b=1;if(d<5.5&&liv)fere(this.x,this.z,22,.6,9,'queda');for(const o of P0.panos)if(o.vivo&&H(o.x-this.x,o.z-this.z)<5){P0.quebra(o);L.quebrou++;}}if(!F.r&&t>4.1){F.r=1;this.ruge(1,1);camShake=Math.max(camShake,.3);}return;}
      if(cl==='dano'&&!F.a){F.a=1;this.som('gane',{v:.9,rate:.28,ref:16});}}

    /* ================= VOO ================= */
    passo(dt){this.x+=Math.sin(this.yaw)*this.v*dt;this.z+=Math.cos(this.yaw)*this.v*dt;}
    /* vai a um ponto: curva com o corpo deitado, altura e velocidade com inércia */
    rumo(x,z,h,v,dt,gi=34){const a=this.para(x,z),g=clamp(a*1.6,-1,1)*gi*GR;this.yaw=volta(this.yaw+g*dt);this.roll=mix(this.roll,-g*1.15,1-Math.exp(-dt*1.8));this.v=mix(this.v,v,1-Math.exp(-dt*.9));const dh=clamp((h-this.h)*.6,-9,7);this.vh=mix(this.vh||0,dh,1-Math.exp(-dt*1.6));this.h=Math.max(0,this.h+this.vh*dt);this.pit=mix(this.pit,clamp(-this.vh*.028,-.22,.22),1-Math.exp(-dt*2));this.passo(dt);this.segue(this.vh>.8||this.v<11?'bate':'plana',.7);
      if(this.modo==='bate'&&Math.floor(this.t/2.6)!==Math.floor(this.ta/2.6))this.som('asas',{v:.9,rate:.30,ref:26});return H(x-this.x,z-this.z);}
    voa(dt){const f=this.vf,p=player.pos;f.t+=dt;f.seg+=dt;this.e.state='chase';
      if(this.clip){this.golpe(this.clip,dt,this.longe/RG);if(this.clip&&this.t>=MOV[this.clip].dur-.02){this.est='luta';this.pit=this.roll=0;this.fimDe(this.clip);}return;}
      const prox=(k,o={})=>{this.vf={...f,k,t:0,sopra:0,g:0,j:0,...o};};
      if(f.k==='sobe'){/* ganha altura saindo para longe */if(!f.a){f.a=1;const a=Math.atan2(this.x-p.x,this.z-p.z)+.5;f.x=p.x+Math.sin(a)*110;f.z=p.z+Math.cos(a)*110;}if(this.rumo(f.x,f.z,20*RG,16,dt)<22||f.t>11)prox('mira');return;}
      if(f.k==='mira'){/* volta-se para quem está no chão */const q=this.rumo(p.x,p.z,15*RG,17,dt,50),A=Math.abs(this.para(p.x,p.z));/* só enche a bolsa alinhado e na distância em que o jato passa por cima de quem mira */if(A<.12&&q>64&&q<86||(f.ten||0)>2&&f.t>5){f.ten=0;prox('passa',{sopra:1,yaw:this.yaw,j:0});}else if(f.t>16||q<64&&A<.5)prox('longe',{ten:(f.ten||0)+1,b:0});return;}
      if(f.k==='longe'){const a=this.yaw;if(!f.b){f.b=1;f.x=this.x+Math.sin(a)*105;f.z=this.z+Math.cos(a)*105;}if(this.rumo(f.x,f.z,17*RG,17,dt)<14||f.t>8)prox('mira');return;}
      if(f.k==='passa'){/* linha reta: a bolsa enche em 1,7 s; depois o jato risca o chão. Sair da linha basta */const a=this.yaw;if(f.t<1.0)this.gira(this.yaw+this.para(p.x,p.z),28,dt);this.rumo(this.x+Math.sin(a)*50,this.z+Math.cos(a)*50,13*RG,18,dt,1);this.bolsa=f.t<1.7?ss(.1,1.6,f.t):Math.max(.05,1-(f.t-1.7)/2.7);if(!f.g){f.g=1;this.ruge(.9,1.25,'ele enche a garganta no ar');V8.ameacaDe&&V8.ameacaDe(this.x,this.z);}
        if(!f.j&&f.t>1.7){f.j=1;this.som('fornalha',{v:1,rate:.6,ref:26,prio:3});}this.jato=f.t>1.7&&f.t<4.4?1:0;
        if(L.corte>=CORTE&&f.t>1.5&&f.t<1.9){this.fura();return;}
        if(f.t>4.9){this.jato=0;f.pas++;L.passou++;if(f.pas<f.n)prox('longe',{b:0,ten:0});else prox('pousa');}return;}
      if(f.k==='foge'){if(this.rumo(f.x,f.z,70*RG,22,dt,26)<30||f.t>26){L.depois=V8.agoraR()+.6;this.zera();}return;}
      /* pousa: chega de longe, de frente para quem o espera, e desce a 15 m dele */
      if(!f.p){const a=Math.atan2(P0.X-p.x,P0.Z-p.z),far=H(P0.X-p.x,P0.Z-p.z);let x=p.x+Math.sin(a)*17,z=p.z+Math.cos(a)*17;if(far<6||far>40){const g=Math.atan2(this.x-P0.X,this.z-P0.Z);x=P0.X+Math.sin(g)*(far>40?0:9);z=P0.Z+Math.cos(g)*(far>40?0:9);}const r=H(x-P0.X,z-P0.Z);if(r>18){x=P0.X+(x-P0.X)*18/r;z=P0.Z+(z-P0.Z)*18/r;}
        const b=Math.atan2(x-p.x,z-p.z);f.p=[x,z];f.w=[x+Math.sin(b)*62,z+Math.cos(b)*62];f.ida=Math.abs(this.para(x,z))<.35&&H(x-this.x,z-this.z)>45?1:0;}
      const gi=36+Math.max(0,f.t-14)*5;if(!f.ida){if(this.rumo(f.w[0],f.w[1],16*RG,16,dt,gi)<16)f.ida=1;return;}
      const q=H(f.p[0]-this.x,f.p[1]-this.z),an=Math.abs(this.para(f.p[0],f.p[1]));this.rumo(f.p[0],f.p[1],7*RG+Math.max(0,q-16)*.42,q<34?11:15,dt,gi);
      if(q<8.5&&an<1.2||q<4||f.t>34){/* a pose de pouso começa a 7 m do chão */this.h=0;this.vh=0;if(this.p)this.p.y=(this.C.g.position.y-chao(this.x,this.z))/RG;this.v=Math.min(this.v,12);this.pit=0;this.toca('pousa',.5);}}
    sai(){this.far=0;this.cd.voo=40;this.est='luta';const a=sorte(0,6.28);this.vai=[P0.X+Math.sin(a)*260,P0.Z+Math.cos(a)*260];this.toca('decola',.4);}

    /* ================= FOGO ================= */
    sopra(dt){const p=this.p,cl=this.clip,t=this.t;let f=0;if(cl==='sopro'&&t>2.05&&t<4.42)f=1;if(cl==='engasga'&&t>.25&&t<2.2)f=.35;if(this.vf&&this.est==='voo'&&this.jato)f=1;this.f=f;const l=V8.luzCasa;
      if(!f){if(this.luz&&l){l.intensity*=Math.exp(-dt*3);if(l.intensity<.5){l.intensity=0;l.distance=9;l.decay=1.6;this.luz=0;}}return;}
      const C=this.C,q=C.g.quaternion.clone().multiply(C.rot.cabeca),h=C.def.cabeca[1],ar=this.est==='voo',bo=V(-h[0],6.33-h[1],9.4-h[2]).applyQuaternion(C.rot.cabeca).add(C.pos.cabeca).applyMatrix4(C.g.matrixWorld),dr=ar?V(Math.sin(this.yaw),-.72,Math.cos(this.yaw)).normalize():V(0,-.02-(p.q||0)*.0030,1).normalize().applyQuaternion(q);
      this.resto=(this.resto||0)+f*150*dt;const k=this.resto|0;this.resto-=k;const cx=ar?Math.sin(this.yaw)*this.v/25:0,cz=ar?Math.cos(this.yaw)*this.v/25:0;fogo.cospe(bo.x,bo.y,bo.z,dr.x+cx,dr.y,dr.z+cz,k);if(Math.random()<dt*26)fogo.novo(bo.x+dr.x*4,bo.y+dr.y*4,bo.z+dr.z*4,dr.x*5+sorte(-2,2),sorte(1,4),dr.z*5+sorte(-2,2),1.6,1.4,2);
      /* a luz de casa não serve a ninguém aqui fora: empresta-se ao jato */if(l&&player.zone===Zn){this.luz=1;l.distance=60;l.decay=1.3;l.intensity=mix(l.intensity,f*95*(.85+.15*Math.sin(t*47)),Math.min(1,dt*9));l.position.copy(bo).addScaledVector(dr,4.5);}
      if(f<1)return;this.tj=(this.tj||0)-dt;const g=player.pos,ux=dr.x/(H(dr.x,dr.z)||1),uz=dr.z/(H(dr.x,dr.z)||1),rx=g.x-bo.x,rz=g.z-bo.z,al=rx*ux+rz*uz,la=Math.abs(rx*uz-rz*ux);let pega=false;
      if(ar){const a0=(bo.y-chao(g.x,g.z))/.72*H(dr.x,dr.z)*1.25;pega=Math.abs(al-a0*1.15)<5&&la<2.7;}else pega=al>3.2&&al<27*RG&&la<.9+al*.085;
      if(pega&&this.tj<=0&&player.rollT<=0&&!player.dead&&player.zone===Zn){if(!ar&&this.coberto(bo,g)){L.coberto=(L.coberto||0)+1;this.tj=.15;return;}this.tj=.3;const b=player.blocking&&player.st>0;if(b)player.st=Math.max(0,player.st-player.maxSt*.12);const bk=player.blocking;player.blocking=false;damagePlayer(Math.max(1,V8.vidaRef({bossId:"carmesim"})*(ar?11:JATO)*(b?.5:1)/100),{trueDmg:true,attackerName:NOME});player.blocking=bk;V8.danoDe&&V8.danoDe(bo.x,bo.z);L.acertos++;if(!b||ar)queima();}}
    /* pedra entre a boca e você: a sombra dela é curta, porque a boca está alta */
    coberto(b,g){const dx=g.x-b.x,dz=g.z-b.z,l=H(dx,dz);for(const o of P0.cobre()){const k=((o.x-b.x)*dx+(o.z-b.z)*dz)/(l*l);if(k<=.15||k>=1)continue;if(H(b.x+dx*k-o.x,b.z+dz*k-o.z)<o.r+.12&&l*(1-k)<o.h*l*k/Math.max(1,b.y-chao(o.x,o.z)-o.h)+1.2)return true;}return false;}
    /* a bolsa cheia abre: o que era dele pega nele */
    fura(){L.furou++;L.corte=0;this.feito.fu=1;const q=this.pt('n4');spawnBurst(q.x,q.y,q.z,0xff7a2a,24);this.som('rasga',{v:1,rate:.5,ref:16});this.som('fornalha',{v:1,rate:.9,ref:24,prio:3});this.ruge(1,1.35,'o óleo pega nele');camShake=Math.max(camShake,.3);this.jato=0;this.tira(HP*.05);if(!this.e||this.e.dead)return;
      if(this.est==='voo'){/* no ar, larga a passada e desce como der */this.vf={...this.vf,k:'pousa',t:0,sopra:0,p:null,pas:9};this.v*=.7;return;}this.toca('engasga',.15);}
    /* flecha, virote e pedra voam alto: a conta do jogo só vê a altura do peito de um homem */
    tiros(){if(!this.e||this.e.dead||!this.C.g.visible||!this.p)return;for(let i=projectiles.length-1;i>=0;i--){const s=projectiles[i],w=s.m.position;if(s.zone!==Zn||H(w.x-this.x,w.z-this.z)>20||s.cr>1)continue;const cheia=this.p.bo>.45,A=cheia?[['n4',1.5,'bolsa'],['n3',1.4,'bolsa'],...ALTO]:ALTO;for(const[n,r,k]of A){const q=this.pt(n);if(q.distanceTo(w)<r*RG){scene.remove(s.m);projectiles.splice(i,1);if(k==='bolsa')this.fura();else{this.parte=k;this.leva_(s.dmg,1);}break;}}if(!this.e||this.e.dead)return;}}

    /* ================= LEVAR GOLPE ================= */
    tira(d){const e=this.e;if(!e)return;d=Math.max(1,Math.round(d));{const h=e.hp;e.hp=h+1e5;_de(e,d,0);d=h+1e5-e.hp;e.hp=h;}if(e.hp-d<=0){if(this.est==='voo'){/* não morre no ar: desce primeiro */e.hp=1;if(this.vf.k!=='pousa')this.vf={...this.vf,k:'pousa',t:0,sopra:0,p:null};return;}this.morre();return;}e.hp-=d;e.hurtT=.12;L.hp=e.hp;}
    leva_(dano,tiro){const e=this.e,k=this.parte;if(!e||this.est==='chegada')return;let f=PESO[k]||.6;if(this.clip==='engasga')f=Math.max(f,1)*1.5;if(L.lamina>0&&!tiro)f*=1.25;if(k==='ar'&&!tiro)return;const d=dano*f,q=e.pos,y=chao(q.x,q.z)+1.2;spawnBurst(q.x,y,q.z,f>=1?0x7a1410:0x5a4a40,7);
      if(k==='garganta'&&L.corte<CORTE){L.corte+=dano;if(L.corte>=CORTE){this.som('rasga',{v:1,rate:.6,ref:12});flashPrompt('A bolsa sob a garganta se abre. O óleo pinga.');}}
      this.tira(d);if(!this.e||this.e.dead)return;this.soma+=d;if(this.soma>HP*.085&&!GOLPE[this.clip]&&this.est==='luta'){this.soma=0;this.toca('dano',.12);}}
    morre(){const e=this.e;L.fim=1;L.hp=0;this.est='morto';this.h=this.pit=this.roll=0;this.toca('morte',.3);this.ruge(1,.8,'o rugido não termina');e.hp=1;_de(e,9999,0);if(!e.dead)e.dead=true;e.state='idle';if(lockTarget===e)lockTarget=null;saveGame();}
    cai(dt){const m=MOV.morte;if(this.t<m.dur){this.ta=this.t;this.t=Math.min(m.dur,this.t+dt);this.bl=Math.max(0,this.bl-dt);this.longe=H(player.pos.x-this.x,player.pos.z-this.z);this.poe();this.peso();this.f=0;this.sopra(dt);}this.empurra();}
    quadro(dt){const l=camera.position.distanceTo(this.C.g.position)<(this.perto?62:56);if(l!==this.perto){this.perto=l;this.C.detalhe(l?0:1);}}
  }
  const GOLPE={morde:1,pancada:1,cauda:1,sopro:1,engasga:1,decola:1,pousa:1};
  const PARTES=[['punhoE',.75,'mao'],['punhoD',.75,'mao'],['pataE',.75,'pata'],['pataD',.75,'pata'],['peE',.45,'pata'],['peD',.45,'pata'],['queixo',.8,'garganta'],['cabeca',.9,'cabeca'],['n4',.85,'garganta'],['n3',.95,'garganta'],['n2',1.1,'garganta'],['peito',1.5,'ventre'],['bacia',1.4,'ventre'],['r3',.8,'cauda'],['r4',.7,'cauda'],['r5',.6,'cauda'],['r6',.5,'cauda'],['r7',.4,'cauda']],
    SOLIDO=[['punhoE',.75],['punhoD',.75],['pataE',.75],['pataD',.75],['cabeca',.95],['queixo',.8],['n4',.8],['n3',.9],/* deitado, o peito e o ventre fecham o caminho; erguido, dá para passar */['peito',1.45],['bacia',1.4]],ALTO=[['cabeca',1.0,'cabeca'],['n2',1.1,'couro'],['peito',1.7,'couro'],['bacia',1.6,'couro'],['anteE',.9,'couro'],['anteD',.9,'couro']],
    /* placa segura; ventre, garganta e o osso do olho não */PESO={mao:.55,pata:.65,ventre:1.15,garganta:1.25,cabeca:.9,cauda:.45,couro:.6};

  /* ================= MONTAR ================= vem quando alguém chega a 260 m; some a 420 */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},folga=()=>new Promise(r=>setTimeout(r));
  raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const silhueta=()=>{const c=document.createElement('canvas');c.width=256;c.height=192;const x=c.getContext('2d');x.filter='blur(5px)';x.fillStyle='#000';x.beginPath();/* asas de 34 m em 40; corpo de 26 em 30. Ele olha para baixo na imagem */const m=(a,b)=>[128+a*6.4,96+b*6.4];x.moveTo(...m(0,12));x.quadraticCurveTo(...m(1.6,7),...m(1.6,4));for(const[a,b]of[[7,4.5],[12,4.2],[17,.5],[14.4,-3.4],[12.2,-1.4],[10.2,-6],[8,-2.6],[5.6,-6],[2,-3],[.8,-8],[.2,-14]])x.lineTo(...m(a,b*(b<-7?1.15:1)));for(const[a,b]of[[.8,-8],[2,-3],[5.6,-6],[8,-2.6],[10.2,-6],[12.2,-1.4],[14.4,-3.4],[17,.5],[12,4.2],[7,4.5],[1.6,4]])x.lineTo(...m(-a,b));x.quadraticCurveTo(...m(-1.6,7),...m(0,12));x.fill();
    const n=15,g=new THREE.PlaneGeometry(1,1,n-1,n-1),u=g.attributes.uv;for(let j=0;j<n;j++)for(let i=0;i<n;i++)u.setXY(j*n+i,i/(n-1),1-j/(n-1));/* a linha j cresce para a frente dele */const I=g.index.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t;}const o=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:0,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));o.frustumCulled=false;o.renderOrder=2;return o;};
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[A,Q,R]=await Promise.all([__pacote('carmesim'),__pacote('cavaleiro'),__pacote('vazios')]),TL=new THREE.TextureLoader(),TX={},J=[[Q,'couro'],[R,'viga'],[Q,'pedra']];await Promise.all(J.flatMap(([d,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await TL.loadAsync(d[n+'-'+s]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));await folga();P0.monta(raiz,TX,await V8.gundar.desempacota(bytes(A.ruina)));await folga();const M=G.materias(TX),pc=await V8.gundar.desempacota(bytes(A.carmesim));await folga();
      D=L.D=new Dragao();const c=D.C=new G.Corpo(G.OSSOS);c.veste(pc,M);c.g.scale.setScalar(RG);c.g.traverse(o=>{o.userData.keep=true;});raiz.add(c.g);fogo=L.fogo=G.fazFogo(0,{n:420,chao});fogo.o.userData.keep=true;raiz.add(fogo.o);sombra=silhueta();sombra.visible=false;sombra.userData.keep=true;raiz.add(sombra);
      D.zera();c.g.visible=sombra.visible=fogo.o.visible=true;try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}c.g.visible=sombra.visible=false;L.ms=performance.now()-t0|0;L.ok=1;fora=0;})().catch(x=>{console.error('Carmesim',x);L.erro=String(x)+' '+(x&&x.stack||'');});};

  /* ================= TEMPO ================= */
  const agora=()=>V8.agoraR();/* a volta depois de fugir conta no ritmo do dia antigo (05b) */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tique(dt);};
  function tique(dt){const d=player.zone!==Zn?1e9:H(player.pos.x-P0.X,player.pos.z-P0.Z);if(!fase){if(d<260)monta();return;}if(!L.ok)return;raiz.visible=d<420;if(d>=420){if(!fora){fora=1;D.zera();vento=abre=0;poças.length=0;fogo.limpa();}return;}fora=0;if(dt<=0)return;dt=Math.min(dt,.05);sombra.visible=false;escuro=Math.max(0,escuro-dt*1.6);L.lamina=Math.max(0,L.lamina-dt);
    const u=fogo.u;u.uH.value=renderer.domElement.height;u.uL.value=mix(.14,1,dayCycle.daylight);u.uE.value=.62/Math.max(.6,renderer.toneMappingExposure);CV.uTc.value=V8.uTime.value;const sl=dayCycle.sunElev>-.04;CV.uSoD.value.copy(sl?dayCycle.sunDir:dayCycle.moonDir);CV.uSoC.value.set(1.9,1.7,1.4).multiplyScalar(sl?ss(-.02,.25,dayCycle.sunElev)*(1-.75*clamp(V8.cover||0,0,1)):.05);
    if(D.est==='ausente'){vento=Math.max(0,vento-dt*.2);abre=Math.max(0,abre-dt*.2);/* fica quem quer: quatro segundos no terreiro */if(!L.fim&&agora()>=L.depois&&!player.dead&&d<30){if((D.esp+=dt)>4)D.sinal();}else D.esp=0;}
    else if(D.est==='chegada'){if(d>150){D.zera();}else D.chega(dt);}
    else{vento=mix(vento,.55,dt*.3);abre=mix(abre,.75,dt*.3);}
    {const em=!!D.e&&!D.e.dead&&d<120;if(em)V8.perigo=.5;else if(L.perigo)V8.perigo=0;L.perigo=em;}
    if(D.e){if(!D.e.dead&&!enemies.includes(D.e))enemies.push(D.e);if(D.e.dead){if(D.est!=='morto')D.morre();D.cai(dt);vento*=1-dt*.3;abre*=1-dt*.3;}D.tiros();}if(D.C.g.visible)D.quadro(dt);
    fogo.passa(dt);for(const q of fogo.cai)if(poças.length<70)poças.push([q[0],q[2],2.6]);fogo.cai.length=0;for(let i=poças.length-1;i>=0;i--){const q=poças[i];if((q[2]-=dt)<=0){poças.splice(i,1);continue;}if(brasa<=0&&player.rollT<=0&&!player.dead&&player.zone===Zn&&H(q[0]-player.pos.x,q[1]-player.pos.z)<.75)queima();}
    /* a carne que queima */if(brasa>0){brasa-=dt;if(player.dead)brasa=0;else if(player.rollT>0||player.swimming||weather.cur.rainAmt>.8){brasa=0;V8.som('apaga',player.pos.x,player.pos.z,{v:.5,rate:1.3});}else{if(Math.random()<dt*9)fogo.novo(player.pos.x+sorte(-.25,.25),chao(player.pos.x,player.pos.z)+sorte(.4,1.4),player.pos.z+sorte(-.25,.25),0,0,0,.5,.55,1);if((tB-=dt)<0){tB=.8;const b=player.blocking;player.blocking=false;damagePlayer(Math.max(1,V8.vidaRef({bossId:"carmesim"})*.022),{trueDmg:true,attackerName:NOME});player.blocking=b;}}}
    if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*4;emp.z*=1-dt*4;collide(player.pos,.55,Zn);if((emp.t-=dt)<=0)emp=null;}}
  /* o ar obedece a ele: vento, névoa aberta em círculo, luz coberta */
  const _us=updateSky;updateSky=function(dt){_us(dt);if(player.zone!==Zn||vento<.01&&abre<.01&&escuro<.01)return;const k=ss(170,60,H(player.pos.x-P0.X,player.pos.z-P0.Z));scene.fog.density*=1-.45*abre*k;if(vento>0){const a=P0.yaw+PI,q=vento*k*2.2*(.75+.25*Math.sin(V8.uTime.value*.9));V8.vt[0]=mix(V8.vt[0],Math.sin(a)*q,vento*k);V8.vt[1]=mix(V8.vt[1],Math.cos(a)*q,vento*k);}if(escuro>0)celestialLight.intensity*=1-.6*escuro;};

  /* ================= O QUE FICA ================= */
  const morto=()=>L.ok&&D.est==='morto'&&D.t>7&&!L.revistado&&(q=>H(player.pos.x-q.x,player.pos.z-q.z)<3.6)(D.pt('n4'));
  addInteract(Zn,P0.X,P0.Z,60,'Abrir a bolsa da garganta',()=>{if(!morto())return;const k='k:con_oleoCar';if(V8.temLugar&&!V8.temLugar(k,1)){flashPrompt('Não cabe na mochila.');return;}L.revistado=1;V8.dar(k,2);showDialogue(NOME,'O último gole ainda está morno. Você enche dois vidros e não respira enquanto isso. Na testa, a ponta do chifre bate num osso que já não reclama.');saveGame();},{cond:()=>!!morto()});
  const _de=damageEnemy;damageEnemy=function(e,dano,k){if(L.lamina>0&&!e.cr&&!e.dead){dano*=1.25;spawnBurst(e.pos.x,groundH(e.pos.x,e.pos.z)+1.1,e.pos.z,0xff7a2a,6);}if(!e.cr||e.cr.e!==e)return _de(e,dano,k);if(!e.dead)e.cr.leva_(dano);};

  /* ================= GUARDAR ================= */
  const CH=['fim','revistado','visto','hp','depois','voos'],_se=V8.saveExtra;V8.saveExtra=()=>({..._se(),carmesim:Object.fromEntries(CH.map(n=>[n,L[n]]))});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.carmesim||{};for(const n of CH)L[n]=+q[n]||0;L.corte=L.lamina=0;emp=null;brasa=0;poças.length=0;if(L.ok){D.zera();fogo.limpa();P0.refaz();}};
  /* para os testes */Object.assign(L,{avisos:{morde:[MORDE],pancada:[PANCADA],cauda:[CAUDA],sopro:[[2.05,2.05+JATO,0]]},monta,HP,CORTE,quem:()=>player,bate:(d,k)=>{if(k)D.parte=k;D.e&&D.leva_(d);},chao,P0,ar:()=>({vento,abre,escuro}),brasa:()=>brasa,poças,item:l=>interactables.filter(q=>q.label===l),hora:h=>{dayCycle.hour=h;}});
}
