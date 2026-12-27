/* ---------- GUNDAR, O CAPATAZ: A LUTA ----------
   Ficha em docs/CHEFES.md. O dano vem do corpo: a cabeça do martelo, o cabo, o ombro, a mão. O relógio de cada golpe está em 88i3 (CLIPES).
   Três fases: preso ao próprio peso, a canga parte, fornalha aberta. O corpo fica onde ele sentar. */
{
  const C=V8.ferrugal,G=V8.gundar,A=G.sala,{V,ss,mix,clamp,CLIPES,COL,ARG,TAM,uAg}=G,H=Math.hypot,PI=Math.PI,{Z,cx,cz,fy}=A,GR=PI/180;
  const NOME='Gundar, o Capataz',VIDA=1600,ALMAS=5200,PORTA=[4.7,-10.3];
  const volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,sorte=(a,b)=>a+(b-a)*Math.random(),som=(n,p,o)=>V8.som(n,(p.x??p[0])+cx,(p.z??p[2])+cz,o);
  const L=G.luta={est:'fora',e:null,morto:0,aco:0,entregue:0,viu:0};let an=null,brasaA=0,espera=0,ult='',rep=0,cd={},bateu={},ant=null,pern=0,braco=0,costas=0,preso=0,brasas=[],pingos=[],pingoT=4,emp=null,mT=0,quietoT=0,qb=0,bufo=2,corrida=0,cam0=0,corr=null,lado=0;
  const jog=()=>({x:player.pos.x-cx,z:player.pos.z-cz}),loc=v=>(v.x-=cx,v.y-=fy,v.z-=cz,v),cab=()=>loc(an.cabeca()),mao=()=>loc(an.mao());
  const dist=()=>{const j=jog();return H(j.x-an.x,j.z-an.z);},ang=()=>{const j=jog();return volta(Math.atan2(j.x-an.x,j.z-an.z)-an.yaw);};
  const treme=(f,p)=>{const j=jog(),d=H(j.x-p.x,j.z-p.z);camShake=Math.max(camShake,f/(1+d*.10));};

  /* ================= O INIMIGO QUE O JOGO CONHECE ================= mira, barra e golpe do jogador usam este; quem anda é an */
  const cria=()=>{const e={k:{g:A.corpo.g},pos:new THREE.Vector3(),home:new THREE.Vector3(),yaw:0,hp:VIDA,maxHp:VIDA,state:'idle',atkT:0,cool:0,hurtT:0,walkPh:0,dead:false,souls:ALMAS,hitDone:false,zone:Z,dmg:40,speed:0,alert:0,aggro:0,name:NOME,boss:true,bossId:'gundar',slamCool:1e9,slamT:0,grabT:0,retreatT:0,ring:null,kind:'gundar',zoneId:'gundar',posture:420,alt:1.5,phase:9,brain(){}};return e;};
  const poeE=()=>{const e=L.e;if(!e)return;/* o ponto que se acerta é a perna ou o tronco mais perto, não o centro do corpo */const j=jog(),d=H(j.x-an.x,j.z-an.z)||1,k=Math.min(1.15,d*.6);e.pos.set(an.x+(j.x-an.x)/d*k+cx,0,an.z+(j.z-an.z)/d*k+cz);e.yaw=an.yaw;};
  A.aoMontar=()=>{an=A.anima=new G.Anima(A.corpo);A.corpo.g.visible=false;arruma();};
  const zera=()=>{espera=.8;ult='';rep=0;cd={};bateu={};pern=braco=costas=0;preso=0;brasas=[];pingos=[];pingoT=4;emp=null;qb=0;corr=null;A.colo=0;ant=null;};
  const arruma=()=>{if(!an)return;zera();L.soltaEscora&&L.soltaEscora(0);A.limpaSoltos();A.corpo.g.visible=true;Object.assign(an,{fase:1,furia:0,manca:0,grade:0,semTrave:0,clip:null,kp:null,vx:0,vz:0});
    A.caidas.splice(0).forEach(i=>A.derruba(i,true));
    if(L.morto){an.fase=3;an.semTrave=1;an.grade=128;an.poe(SENTA[0],SENTA[1],0);an.toca('senta');for(let i=0;i<60;i++)an.passo(.05,{});an.y=chaoEm(an.x,an.z);A.brasa=brasaA=0;L.est='morto';tira();}
    else{an.poe(-.3,-1,0);an.toca('preso');for(let i=0;i<30;i++)an.passo(.05,{});A.brasa=brasaA=0;L.est='preso';quietoT=0;prende4();tira();L.e=cria();enemies.push(L.e);poeE();}};
  const tira=()=>{if(!L.e)return;const i=enemies.indexOf(L.e);if(i>=0)enemies.splice(i,1);if(lockTarget===L.e)lockTarget=null;L.e=null;};
  const SENTA=[PORTA[0],PORTA[1]+2.35],chaoEm=(x,z)=>Math.max(-.05,G.chao(x,z));
  /* quatro correntes das argolas até os membros, com o corpo já na pose */
  const PRE=[['anteE',[2.36,2.96,-.20]],['anteD',[-2.36,2.96,-.20]],['peito',[.9,4.5,-.7]],['peito',[-.9,4.5,-.7]]],ARGO=[1,0,3,2];
  const pontoP=i=>loc(an.ponto(...PRE[i]));
  const prende4=()=>{for(let i=0;i<4;i++){const a=V(...ARG[ARGO[i]]),b=pontoP(i),c=A.estica(i,a,b,a.distanceTo(b)*1.035,.3);c.i=a;c.f=b;c.puxa=null;}};

  /* ================= ACERTAR QUEM JOGA ================= dano e fôlego em % do máximo, como na ficha */
  const fere=(pct,fol,{bloq=1,forca=5,de=null}={})=>{if(player.dead||player.rollT>0||L.est==='morto'||L.crit)return false;let d=V8.vidaRef({bossId:"gundar"})*pct/100;const j=jog(),o=de||an,dx=j.x-o.x,dz=j.z-o.z,q=H(dx,dz)||1,fr=Math.abs(volta(Math.atan2(-dx,-dz)-player.yaw))<1.5;parryT=0;/* não se apara quatro toneladas */
    if(bloq&&player.blocking&&player.st>0&&fr){player.st-=player.maxSt*fol/100;V8.som('metal',player.pos.x,player.pos.z,{v:.9,rate:.8,ref:9});A.fagulha([j.x-dx/q*.5,1.4,j.z-dz/q*.5],22,{v:5});hitStopT=Math.max(hitStopT,.05);if(player.st<=0){player.st=0;player.blocking=false;player.hurtT=.9;d*=.5;}else d*=.22;}
    const b=player.blocking;player.blocking=false;damagePlayer(d,{trueDmg:true});player.blocking=b;hitStopT=Math.max(hitStopT,.06);camShake=Math.max(camShake,.5);emp={x:dx/q*forca,z:dz/q*forca,t:.38};return true;};
  const seg=(px,pz,a,b)=>{const x=b.x-a.x,z=b.z-a.z,t=clamp(((px-a.x)*x+(pz-a.z)*z)/(x*x+z*z||1),0,1);return[H(px-a.x-x*t,pz-a.z-z*t),mix(a.y,b.y,t)];};
  const formas={cabeca(j){const c=cab(),q=seg(j.x,j.z,ant||c,c);return q[0]<1.35&&c.y<2.7;},cabo(j){const c=cab(),p=loc(an.punho()),q=seg(j.x,j.z,p,c);return(q[0]<.85+(braco>=3?-.25:0)||H(j.x-c.x,j.z-c.z)<1.35)&&q[1]<2.5;},volta(j,c){return H(j.x-an.x,j.z-an.z)<(c.nome==='turno'?3:c.alc||3.8);},corpo(j){return H(j.x-an.x,j.z-an.z)<2.25;},
    mao(j){/* a mão varre do pé dele até a ponta dos dedos */const m=mao(),q=seg(j.x,j.z,{x:an.x+Math.sin(an.yaw)*1.2,y:0,z:an.z+Math.cos(an.yaw)*1.2},m);return q[0]<1.15;},
    corrente(j){if(!corr)return false;const c=A.cor[4].p;for(let i=6;i<24;i++){if(H(j.x-c[i*3],j.z-c[i*3+2])<.8&&c[i*3+1]<2.3)return!atras(j);}return false;}};
  /* há coluna de pé entre ele e quem joga? */
  const atras=j=>{for(let i=0;i<4;i++){if(A.caidas.includes(i))continue;const q=seg(COL[i][0],COL[i][1],{x:an.x,y:0,z:an.z},{x:j.x,y:0,z:j.z});if(q[0]<COL[i][2])return true;}return false;};

  /* ================= LEVAR GOLPE ================= por região: perna, braço do martelo, costas */
  const _de=damageEnemy;damageEnemy=function(e,dano,k){if(!L.e||e!==L.e)return _de(e,dano,k);if(L.est!=='luta'&&L.est!=='entra')return;const a=ang(),j=jog(),lx=(j.x-an.x)*Math.cos(an.yaw)-(j.z-an.z)*Math.sin(an.yaw);let m=1,parte='';
    if(Math.abs(a)>2.0){parte='costas';costas++;if(an.fase===1)m=1.35;/* as cintas da canga */}else if(lx<-.15){parte='perna';pern++;m=1.15;}else if(an.grade>90&&(preso||qb)){parte='boca';m=1.5;}
    if(Math.abs(a)<2&&lx<-.9)braco++;const d=Math.max(1,Math.round((dano-4)*m));e.hp-=d;e.hurtT=.28;showBossBar(e);
    an.leva(clamp(d/70,.3,1.5)*(Math.abs(a)>2?-1:1),clamp(-lx*.5,-1,1));const p=[mix(an.x,j.x,.55),1.5,mix(an.z,j.z,.55)];
    if(parte==='costas'&&an.fase===1){A.po(p,3,{r:.2,a:.2,s:.25,cor:[.12,.10,.08],vida:.7});som('tabua',p,{v:.7,rate:.8});}else{A.fagulha(p,12,{v:4,vida:.5});som('metal',p,{v:.6,rate:.7});}if(Math.random()<.35)som('rosnado',an,{v:.7,rate:.62,ref:10});
    if(parte==='perna'&&pern===5&&!an.manca)an.manca=.7;if(e.hp<=0){e.hp=1;if(L.est==='luta')morre();}};

  /* ================= ESCOLHER O GOLPE ================= */
  const toca=(n,v=1)=>{rep=n===ult?rep+1:0;ult=n;bateu={};ant=null;cd[n]=CLIPES[n].dur+{turno:7.5,rasteira:6.5,cunha:3.2,cotovelo:4,carga:9,carga_curta:7,corrente:11,pa:9,grelha:13,tres:9,trave:7}[n]||CLIPES[n].dur+1.5;return an.toca(n,v);};
  const escolhe=()=>{const d=dist(),a=Math.abs(ang()),f=an.fase,W={},w=(n,p)=>{if(!(cd[n]>0)&&!(n===ult&&rep>=1)&&p>0&&!(L.fincada&&(n==='grelha'||n==='pa')))W[n]=p;};/* com a escora entre as barras ele não alcança a brasa */
    if(a>2.0){if(d<4)w('cotovelo',5);if(d<3.6&&f===1)w('trave',2);}
    else{if(d<3){w('cunha',4);w('trave',f===1?2.5:0);w('grelha',f>1?2.6:1.2);w('cotovelo',a>1.3?3:0);}if(d<5.4){w('tres',f===1?1.6:2.4);w('grelha',f>1?1.6:.8);}if(d>1.8&&d<5.9){w('rasteira',3);w('turno',3.2);}
      if(a<.9){if(d>4.6&&d<8.2)w('pa',an.fase===1?1.2:2.4);if(d>6.4)w(pern>=5?'carga_curta':'carga',3);if(d>6.5&&d<11&&!atras(jog()))w('corrente',2.2);}}
    let s=0;for(const n in W)s+=W[n];if(!s)return null;let q=Math.random()*s;for(const n in W)if((q-=W[n])<=0)return n;return null;};

  /* ================= O QUE CADA MOMENTO DO CLIPE FAZ ================= */
  const pancada=(p,f)=>{const m=Math.max(-.02,G.chao(p.x,p.z)),fundo=G.AGUA-G.chao(p.x,p.z)>0,o=[p.x,m+.1,p.z];if(fundo){uAg.uGo.value.set(p.x,p.z,0,0);A.agua(o,130*f|0,{v:10*f+3});A.agua(o,70*f|0,{v:5,sobe:1.6});som('splash',p,{v:.9*f,rate:.62,ref:12});}
    A.fagulha(o,(an.fase>1?110:60)*f|0,{v:13*f+3});A.po(o,12*f+3|0,{r:1.1,a:.24,s:.6,sy:.6,v:1.6});if(an.fase>1&&fundo){/* ferro quente na água: vapor que tapa a vista */A.po(o,9,{r:1.3,a:.17,s:1.0,sy:1.5,cor:[.17,.175,.18],vida:3.6,v:.9,cresce:.7,vy:.9});som('golfada',p,{v:.5,rate:1.5});}
    for(let i=0;i<4*f;i++)A.pedra(p.x+sorte(-.6,.6),m+.2,p.z+sorte(-.6,.6),sorte(.05,.15),[sorte(-3,3),sorte(2,5)*f,sorte(-3,3)]);som('ferroFundo',p,{v:1,rate:.7,ref:16,prio:2});treme(.9*f,p);
    if(an.fase===3)coluna(p.x,p.z,1.9);};
  const coluna=(x,z,r)=>{if(A.caidas.length>=2)return false;for(let i=0;i<4;i++)if(!A.caidas.includes(i)&&H(COL[i][0]-x,COL[i][1]-z)<COL[i][2]+r)return A.derruba(i);return false;};
  const faz={bate(f){pancada(cab(),f);},arranca(){som('correnteSolta',an,{v:.5});},raspa(){som('esfola',cab(),{v:.8,rate:.6,ref:10});},agua(){const c=cab();A.agua([c.x,.05,c.z],110,{v:8,dir:[Math.cos(an.yaw)*.5,.3,-Math.sin(an.yaw)*.5]});som('splash',c,{v:.8,rate:.8,ref:9});},vento(){som('asas',an,{v:.5,rate:.6,ref:8});},
    tomba(f){const o=[an.x,.1,an.z];A.agua(o,120*f|0,{v:8});A.po(o,16,{r:1.8,a:.25,s:.9,v:1.8});uAg.uGo.value.set(an.x,an.z,0,0);som('queda',an,{v:1,rate:.5,ref:16,prio:2});som('correnteSolta',an,{v:.7,rate:.8});treme(f,an);},
    cala(){bufo=1.4;},ronco(){som('urso',an,{v:1,rate:.62,ref:16,prio:2});},freia(){const p=an.pe.E;A.agua([p.x,.05,p.z],90,{v:7,dir:[Math.sin(an.yaw)*.7,.3,Math.cos(an.yaw)*.7]});som('esfola',an,{v:.7,rate:.5});},
    coluna(){som('rochedo',an,{v:1,rate:.8,ref:16,prio:2});A.po([an.x+Math.sin(an.yaw)*1.8,2,an.z+Math.cos(an.yaw)*1.8],14,{r:.8,sy:3,a:.3,s:.9});treme(1,an);for(let i=0;i<7;i++)A.pedra(an.x+Math.sin(an.yaw)*2+sorte(-1,1),sorte(4,8),an.z+Math.cos(an.yaw)*2+sorte(-1,1),sorte(.1,.32),[sorte(-1,1),0,sorte(-1,1)]);},
    puxa(){som('correnteTensa',an,{v:.9,rate:.8,ref:12,prio:2});if(an.clip&&an.clip.nome==='corrente'){const m=mao(),b=m.clone();b.y=.1;b.x-=Math.sin(an.yaw)*6;b.z-=Math.cos(an.yaw)*6;const c=A.estica(4,m,b,9.2,-.2);c.i=m;c.f=null;corr=c;}},
    chicote(){som('chicote',an,{v:1,rate:.55,ref:14,prio:2});som('corrente',an,{v:1,rate:.75,ref:12});if(corr){const a=an.yaw;corr.puxa=[Math.sin(a)*620,60,Math.cos(a)*620];}},
    larga(){if(corr){corr.puxa=null;corr.i=null;corr=null;som('correnteSolta',an,{v:.8});}},
    mete(){som('ferroFundo',an,{v:.6,rate:1.2});const o=loc(an.forno());A.sobe(o.toArray(),24,2);},
    joga(){const m=mao(),a=an.yaw;som('fonte',an,{v:.4,rate:1.4});A.fagulha(m.toArray(),150,{v:9,vida:1.0,esp:.022,dir:[Math.sin(a)*.8,.15,Math.cos(a)*.8]});for(let i=0;i<9;i++){const w=a+(i-4)*.11,q=sorte(3.4,6.6);brasas.push({x:an.x+Math.sin(w)*q,z:an.z+Math.cos(w)*q,t:-.35,v:4,n:0});}bateu.pa=0;},
    queima(){const o=loc(an.forno());fereG(17);A.fagulha(o.toArray(),30,{v:3,vida:.7});},
    atira(){const a=an.yaw;fereG(17);preso=0;A.colo=0;emp={x:Math.sin(a)*13,z:Math.cos(a)*13,t:.55};player.hurtT=.8;som('queda',an,{v:.9});},
    range(){som('torce',an,{v:1,rate:.6,ref:14});},parte(){an.fase=2;an.semTrave=1;const s=Math.sin(an.yaw),c=Math.cos(an.yaw);for(const k of[-1,1]){A.pedra(an.x+c*k*1.6,5.2,an.z-s*k*1.6,1,[c*k*4.5+s,2.4,-s*k*4.5+c],{viga:[2.6,.52,.48],giro:an.yaw+.2*k});for(let i=0;i<9;i++)A.pedra(an.x+sorte(-.5,.5),5.2,an.z+sorte(-.5,.5),1,[sorte(-6,6),sorte(1,5),sorte(-6,6)],{lasca:[sorte(.25,.8),.07,.05]});}som('galho',an,{v:1,rate:.5,ref:18,prio:2});som('rasga',an,{v:.8,rate:.6});treme(.9,an);},
    urro(){som('urso',an,{v:1,rate:.55,ref:20,prio:3});som('rosnado',an,{v:1,rate:.5,ref:16});treme(.5,an);const o=loc(an.forno());A.sobe(o.toArray(),50,4);},esquenta(){const c=cab();A.fagulha(c.toArray(),70,{v:4,vida:1});som('golfada',an,{v:.6,rate:.7});},
    apoia(){som('ferroFundo',cab(),{v:.8,rate:.6,ref:12});treme(.3,an);},grelha(){L.soltaEscora&&L.soltaEscora(1);an.fase=3;an.grade=1;an.manca=1;som('ferroFundo',an,{v:1,rate:.55,ref:18,prio:2});const o=loc(an.forno());A.fagulha(o.toArray(),200,{v:10,dir:[Math.sin(an.yaw)*.6,.1,Math.cos(an.yaw)*.6]});},
    forca(){som('correnteTensa',an,{v:1,rate:.7,ref:14,prio:2});},argola(i){const c=A.cor[i],p=c.i;if(!p)return;A.po([p.x*.96,p.y,p.z*.96],10,{r:.4,a:.35,s:.6});for(let k=0;k<6;k++)A.pedra(p.x*.95,p.y,p.z*.95,sorte(.08,.22),[-p.x*sorte(.1,.35),1,-p.z*sorte(.1,.35)]);c.i=null;som('rola',p,{v:1,rate:.7,ref:14});som('correnteSolta',p,{v:1,rate:.8,ref:14});treme(.45,p);setTimeout(()=>{c.f=null;},1500);},
    encosta(){som('ferroFundo',an,{v:.5,rate:.5,ref:14});},passo(q){const fundo=G.AGUA-G.chao(q.x,q.z)>0;if(fundo){A.agua([q.x,.03,q.z],26*q.f|0,{v:2.6*q.f});som('splash',q,{v:.42*q.f,rate:.6,ref:8});}som('queda',q,{v:.45*q.f,rate:.55,ref:9});treme(.13*q.f,q);if(Math.random()<.4)som('corrente',q,{v:.28,rate:.85,ref:7});},
    fim(n){espera=an.fase===1?sorte(.5,1.1):an.fase===2?sorte(.3,.75):sorte(.2,.6);if(n==='quebra'||n==='critico'){qb=0;if(L.e)L.e.posture=420;}if(n==='entrada'){L.est='luta';L.viu=1;L.e.state='chase';L.e.alert=3;}if(n==='cede')L.est='anda';}};
  const fereG=p=>{const b=player.rollT;player.rollT=0;fere(p,0,{bloq:0,forca:0});player.rollT=b;emp=null;};

  /* ================= FASES E FIM ================= */
  const solta=()=>{if(preso){preso=0;A.colo=0;}if(corr)faz.larga();};
  const morre=()=>{L.est='cai';solta();L.e.state='idle';lockTarget=null;an.toca('cede');bestKilled.add&&bestKilled.add('gundar');som('urso',an,{v:.8,rate:.42,ref:18,prio:3});brasas=[];pingos=[];};
  const acaba=()=>{L.morto=gameDay||1;L.est='morto';mT=0;const s=L.e?L.e.souls:ALMAS;tira();defeatedBosses.add('gundar');defeatedZoneBosses.add('gundar');grantSouls(s);
    setTimeout(()=>showDialogue('A câmara esquecida','Do outro lado da porta, alguém arrasta uma tranca. Depois outra. Quem ficou com a chave esperou anos para ouvir silêncio.'),5200);
    if(V8.lembra){V8.lembra('agostinho','o nome de Gundar voltou ao quadro',4);V8.lembra('brigida','o capataz descansou',3);V8.lembra('teodoro','a mina parou de bater de noite',2);}V8.espalha&&V8.espalha('Em Ferrugal, acharam a galeria que tinham raspado do mapa. O capataz estava lá.','Dizem que em Ferrugal um urso de ferro trabalhava de noite, embaixo da mina.');quadro();saveGame();};
  /* o nome volta ao quadro do salão */let escrito=0;const quadro=()=>{if(escrito||!C.mina||!L.morto)return;escrito=1;const{g}=C.mina.quadro.userData;g.save();g.fillStyle='rgba(228,222,206,.86)';g.font='italic 34px Georgia,serif';g.rotate(-.02);g.fillText('Gundar, capataz',86,206);g.restore();C.mina.quadro.needsUpdate=true;};

  /* ================= CORPO CONTRA CORPO ================= */
  /* a câmera não entra nele */A.corpoEm=(x,z)=>!!an&&L.est!=='fora'&&H(x-an.x,z-an.z)<1.5;
  A.empurra=(pos,r)=>{if(!an||L.est==='fora'||preso||L.crit||!A.corpo.g.visible)return;let x=pos.x-cx,z=pos.z-cz;const sai=(a,b,q)=>{const dx=x-a,dz=z-b,d=H(dx,dz),l=q+r;if(d<l&&d>.001){x=a+dx/d*l;z=b+dz/d*l;}};if(an.clip&&an.clip.nome==='grelha')return;const baixo=L.est==='morto'||L.est==='preso';sai(an.x,an.z,baixo?1.25:.75);if(!baixo){sai(an.pe.E.x,an.pe.E.z,.38);sai(an.pe.D.x,an.pe.D.z,.38);}pos.x=x+cx;pos.z=z+cz;};

  /* ================= TEMPO ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);
    if(C.turno.fim&&player.zone===C.mina.Z){bocaPronta();if(A.claro)A.claro.intensity=L.morto?0:7+2*Math.sin(performance.now()*.0021)*Math.sin(performance.now()*.0057);}if(L.morto)quadro();
    if(!A.dentro()){if(L.est!=='fora'){L.est='fora';solta();tira();}return;}
    if(!A.pronta){A.monta();return;}if(!an)return;if(L.est==='fora')arruma();dt=Math.min(dt,.05);if(dt<=0)return;
    const j=jog(),d=dist(),vivo=!player.dead;for(const k in cd)cd[k]-=dt;espera-=dt;let anda=[0,0],vira=an.fase===1?58:74,alvo=vivo?[j.x,1.5,j.z]:null,brasa=.75;
    if(L.est==='preso'){alvo=null;quietoT+=dt;brasa=quietoT>1.6?.34:0;if(quietoT>(L.viu?1.2:3.4)||quietoT>1&&d<7){L.est='entra';an.toca('entrada');if(L.viu)an.t=4.0;}}
    else if(L.est==='entra'){if(!an.clip||an.clip.nome!=='entrada')faz.fim('entrada');brasa=mix(.34,.9,ss(0,5,an.t));if(an.t>5.6&&!L.nomeou){L.nomeou=1;V8.fila?V8.fila.lugar('Gundar','o Capataz'):0;}if(an.t>4.4)for(let i=0;i<4;i++)if(A.cor[i].i)faz.argola(i);}
    else if(L.est==='luta')brasa=luta(dt,j,d,vivo,anda);
    else if(L.est==='cai'){alvo=null;brasa=.5;}
    else if(L.est==='anda'){/* vai até a porta */brasa=.42;const tx=PORTA[0],tz=PORTA[1]+1.75,dx=tx-an.x,dz=tz-an.z,q=H(dx,dz);alvo=q>.5?[tx,2,tz]:[PORTA[0],2,PORTA[1]-3];if(q>.22){const v=Math.min(1.25,q*2);if(Math.abs(volta(Math.atan2(dx,dz)-an.yaw))<.8||q<.8)anda=[dx/q*v,dz/q*v];}else if(Math.abs(volta(PI-an.yaw))<.12){L.est='testa';an.toca('testa');}}
    else if(L.est==='testa'){alvo=null;brasa=.36;if(an.t>3.0){an.corta();L.est='vira';}}
    else if(L.est==='vira'){brasa=.32;alvo=[an.x,2,an.z+9];vira=52;const q=H(SENTA[0]-an.x,SENTA[1]-an.z);if(q>.12)anda=[(SENTA[0]-an.x)*.7,(SENTA[1]-an.z)*.7];if(Math.abs(volta(an.yaw))<.06){an.toca('senta');L.est='senta';acaba0=0;}}
    else if(L.est==='senta'){alvo=null;brasa=.28;if(an.t>1.9)acaba();}
    else if(L.est==='morto'){alvo=null;mT+=dt;brasa=.28*Math.max(0,1-mT/20);if(brasaA<.001)brasa=0;}
    /* água funda apaga: longe do centro seco a brasa cai */if(L.est==='luta'&&G.AGUA-G.chao(an.x,an.z)>.045)brasa*=.72;
    brasaA+=(brasa-brasaA)*Math.min(1,dt*(L.est==='morto'?.6:1.6));A.brasa=L.est==='morto'&&mT>24?0:brasaA;an.furia+=((L.est==='luta'?(an.fase-1)*.5+.15:0)-an.furia)*Math.min(1,dt);if(an.grade>0&&an.grade<128)an.grade=Math.min(128,an.grade+dt*420);
    if(L.est==='morto'&&mT>30)return;/* parado de vez */
    const ev=an.passo(dt,{anda,alvo,vira});an.y+=(chaoEm(an.x,an.z)-an.y)*Math.min(1,dt*6);
    /* parede e colunas */const c=an.clip;if(L.est==='luta'){const q=A.bate(an.x,an.z,1.35);if(q){an.x=q[0];an.z=q[1];if(c&&/^carga/.test(c.nome)&&an.t>1.05&&an.t<1.9){if(typeof q[2]==='number'){const i=q[2];an.toca('tombo');if(an.fase===3||Math.random()<.35)A.caidas.length<2&&A.derruba(i);if(L.e)L.e.posture=Math.min(L.e.posture,140);}else an.t=Math.max(an.t,c.nome==='carga'?1.88:1.68);}}}
    for(const[n,q]of ev.slice())faz[n]&&faz[n](q);
    if(L.est==='entra'||L.est==='preso')for(let i=0;i<4;i++)if(A.cor[i].f)A.cor[i].f.copy(pontoP(i));if(corr&&corr.i)corr.i.copy(mao());
    if(c&&c.golpe&&(L.est==='luta')&&vivo){c.golpe.forEach(([a,b,f,dn,fo],i)=>{if(an.t<a||an.t>b+dt||bateu[i])return;if(!formas[f](j,c))return;if(f==='mao'){if(player.rollT>0)return;bateu[i]=1;preso=.01;rep=0;ult='prende';an.toca('prende');som('correnteTensa',an,{v:.8});return;}if(fere(dn*(f==='corpo'&&an.fase===3?1.05:1),fo,{forca:f==='corpo'?11:f==='volta'?8:6}))bateu[i]=1;});ant=cab();}else ant=null;
    agarrado(dt);chaoQuente(dt,j,vivo);teto(dt,j,vivo);if(emp){player.pos.x+=emp.x*dt;player.pos.z+=emp.z*dt;emp.x*=1-dt*3;emp.z*=1-dt*3;collide(player.pos,.55,Z);if((emp.t-=dt)<=0)emp=null;}
    if((bufo-=dt)<0&&L.est!=='morto'){bufo=an.fase===3?1.7:2.6;som('folego',an,{v:.55,rate:.5,ref:9});}poeE();};
  let acaba0=0;
  const luta=(dt,j,d,vivo,anda)=>{const e=L.e;if(!e)return .7;const f=an.fase,h=e.hp/e.maxHp,livre=!an.ocupado();
    if(e.postureBroken>0&&!qb&&!/^(fase|prende)/.test(ult)){qb=1;solta();toca('quebra');som('rosnado',an,{v:1,rate:.5});}if(qb)e.posture=420;
    if(an.clip&&!/^(quebra|critico)$/.test(an.clip.nome)&&qb&&e.postureBroken<=0)qb=0;
    /* mudar de fase espera o golpe acabar, menos o agarrão */if(!preso&&!qb&&(livre||an.t>an.clip.dur*.72)){if(f===1&&h<=.65){solta();toca('fase2');return 1.2;}if(f===2&&h<=.30){solta();toca('fase3');return 1.8;}}
    if(vivo&&livre){const g=espera<=0?escolhe():null;if(g)toca(g,f===3?1.06:1);
      else{const j0=Math.atan2(j.x-an.x,j.z-an.z),v=[0,1.5,2.05,2.0][f]*(an.manca?.86:1);if(d>(espera<-.4?2.5:4.0)){anda[0]=Math.sin(j0)*v;anda[1]=Math.cos(j0)*v;}else if(d<2.1&&espera>.2){anda[0]=-Math.sin(j0)*.7;anda[1]=-Math.cos(j0)*.7;}
        else{/* mede: roda devagar para o lado do martelo */if(!lado||Math.random()<dt*.3)lado=Math.random()<.5?-1:1;anda[0]=Math.cos(j0)*lado*.7;anda[1]=-Math.sin(j0)*lado*.7;}}}
    return[0,.8,1.25,1.9][an.fase]*(L.fincada?.5:1);};
  /* na mão dele: quem ainda consegue golpear antes da brasa se solta */
  const agarrado=dt=>{if(!preso)return;preso+=dt;const m=mao();if(!an.clip||an.clip.nome!=='prende'||player.dead){preso=0;A.colo=0;return;}player.vel.set(0,0,0);player.pos.x=m.x+cx;player.pos.z=m.z+cz;A.colo+=(Math.max(0,m.y-1.1)-G.chao(m.x,m.z)*0-A.colo)*Math.min(1,dt*9);
    if(player.atkT>0&&an.t<.85&&an.t>.12){preso=0;A.colo=0;an.toca('solta_cedo');const a=an.yaw;emp={x:Math.sin(a)*5,z:Math.cos(a)*5,t:.35};som('rosnado',an,{v:1,rate:.6});A.fagulha(m.toArray(),30,{v:5});}};
  /* brasa espalhada: queima 4 s; onde há água fundo, chia e apaga antes */
  const chaoQuente=(dt,j,vivo)=>{for(let i=brasas.length-1;i>=0;i--){const b=brasas[i],an_=b.t;b.t+=dt;if(b.t<0)continue;const fundo=G.AGUA-G.chao(b.x,b.z);if(an_<0){A.po([b.x,.1,b.z],2,{r:.4,a:.2,s:.5,cor:[.2,.2,.2]});if(fundo>.05)b.v=1.4;}if(b.t>b.v){brasas.splice(i,1);continue;}if((b.n-=dt)<0){b.n=.14;for(let k=0;k<3;k++)A.brasaChao(b.x+sorte(-.5,.5),b.z+sorte(-.5,.5),.5);if(Math.random()<.25)A.sobe([b.x,.1,b.z],1,1.2);}
      if(vivo&&!preso&&H(j.x-b.x,j.z-b.z)<.85&&!(bateu.pa>0)&&player.rollT<=0){const e=emp;fere(b.t<.3?28:7,20,{forca:2,de:{x:an.x,z:an.z}});if(b.t>=.3)emp=e;bateu.pa=.8;}}if(bateu.pa>0)bateu.pa-=dt;};
  /* fase 3: a goteira engrossa, e ali cai pedra */
  const teto=(dt,j,vivo)=>{if(L.est==='luta'&&an.fase===3&&vivo&&(pingoT-=dt)<0){pingoT=sorte(3.6,6);const k=Math.random()<.65;pingos.push({x:clamp(k?j.x+sorte(-1,1):sorte(-7,7),-9,9),z:clamp(k?j.z+sorte(-1,1):sorte(-7,7),-9,9),t:0});}
    for(let i=pingos.length-1;i>=0;i--){const p=pingos[i];p.t+=dt;if(p.t<1.35){for(let k=0;k<3;k++)A.agua([p.x+sorte(-.25,.25),9*Math.random(),p.z+sorte(-.25,.25)],1,{v:.4,vida:.5,sobe:0});if(Math.random()<dt*9)A.agua([p.x,.04,p.z],7,{v:2});}else{pingos.splice(i,1);const s=sorte(.55,.85);som('rola',p,{v:.9,rate:.8,ref:12});A.pedra(p.x,9.6,p.z,s,[0,-3,0],{cai:q=>{A.po([q.x,.2,q.z],12,{r:.8,a:.3,s:.8,v:1.4});A.agua([q.x,.05,q.z],70,{v:6});som('rochedo',q,{v:.9,rate:1.0,ref:12});treme(.6,q);const w=jog();if(H(w.x-q.x,w.z-q.z)<1.25)fere(26,40,{forca:4,de:{x:q.x,z:q.z}});for(let k=0;k<5;k++)A.pedra(q.x,.5,q.z,sorte(.1,.25),[sorte(-3,3),sorte(1,4),sorte(-3,3)]);}});}}};

  /* ================= CHEGAR E SAIR ================= a boca fica na parede do fundo do salão do veio, depois que o turno se cala */
  let onde=null;const bocaPronta=()=>{const M=C.mina;if(onde)return;let u=M.CAM.u;const v=M.CAM.v+1.5;while(u<M.CAM.u1+4&&!M.campo.bate(u,v,.12))u+=.1;onde=[u,v];const[x,z]=M.mu(u-.10,v);A.boca.position.set(v,0,-(u-.10));M.raiz.add(A.boca);/* o clarão da fornalha sobe pela galeria enquanto ele vive */A.claro=new THREE.PointLight(0xff7434,0,7,1.6);A.claro.position.set(.1,.9,.55);A.boca.add(A.claro);A.boca.updateMatrixWorld(true);A.monta();
    A.boca.visible=true;addInteract(M.Z,...M.mu(u-1.5,v),2.4,'Descer pela galeria raspada do mapa',async()=>{flashPrompt('As tábuas foram arrancadas de dentro para fora. A água que escorre é morna.');await A.monta();if(!A.pronta||player.dead||player.zone!==M.Z)return;L.nomeou=0;teleport(Z,cx+.2,cz+8.4,PI);setTimeout(()=>{if(!A.dentro()||L.morto)return;V8.som('rochedo',cx,cz+12,{v:1,rate:.75,ref:14,prio:2});camShake=Math.max(camShake,.6);A.po([0,1,11.2],26,{r:1.6,a:.35,s:1.1,sy:2.5,v:.8,vida:4});flashPrompt('A laje da entrada cede atrás de você.');},1900);},{cond:()=>!!C.turno.fim});};
  L.bocaPronta=bocaPronta;L.onde=()=>onde;
  addInteract(Z,cx+PORTA[0]-2.2,cz+PORTA[1]+1.6,2.6,'Passar pela porta de ferro',()=>{const M=C.mina;teleport(M.Z,...M.mu(M.CAM.u+1,M.CAM.v+1.5),0);},{cond:()=>L.morto&&L.est==='morto'});
  addInteract(Z,cx+PORTA[0]-2.2,cz+PORTA[1]+1.6,2.6,'Empurrar a porta de ferro',()=>flashPrompt('Trancada por fora. A chapa está abaulada na altura do seu dobro.'),{cond:()=>!L.morto});
  addInteract(Z,cx+SENTA[0],cz+SENTA[1]+2.2,2.2,'Recolher o aço da fornalha',()=>{L.aco=1;flashPrompt('Pegou: aço de carvão antigo.');showDialogue('Gundar','A boca da fornalha está fria. Dentro, três lingotes que ele nunca deixou apagar. A Mestra da Forja vai saber o que é.');saveGame();},{cond:()=>L.morto&&!L.aco&&mT>3});
  {const f=C.LUG&&(C.LUG.forja||C.LUG.fundicao);const p=f?C.mundo(...f):null;if(p)addInteract('vila',p[0],p[1],4,'Entregar o aço antigo a Brígida',()=>{L.entregue=1;player.upg.dmg++;showDialogue('Brígida Malho','Ela pesa o lingote na mão e demora para falar. «Carvão antigo. Ninguém faz mais.» Pega a sua arma, sem pedir, e só devolve quando o fio canta. «Ele me ensinou a segurar o martelo.»');flashPrompt('O fio da sua arma melhorou.');V8.lembra&&V8.lembra('brigida','trouxe o aço do capataz',4);saveGame();},{cond:()=>L.aco&&!L.entregue});}

  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),gundar:{morto:L.morto,aco:L.aco,entregue:L.entregue,viu:L.viu,caidas:[...A.caidas]}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.gundar||{};L.morto=+q.morto||0;L.aco=q.aco?1:0;L.entregue=q.entregue?1:0;L.viu=q.viu?1:0;A.caidas.length=0;if(Array.isArray(q.caidas))A.caidas.push(...q.caidas.filter(i=>i>=0&&i<4).slice(0,2));L.est='fora';tira();if(L.morto)mT=99;};
  /* para os testes */L.an=()=>an;L.quebrado=()=>qb;L.morre=()=>morre();L.toca=toca;L.fere=fere;L.faz=faz;L.vai=()=>{L.nomeou=0;teleport(Z,cx+.2,cz+8.4,PI);};
}
