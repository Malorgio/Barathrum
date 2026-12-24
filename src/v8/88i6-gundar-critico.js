/* ---------- GUNDAR: O GOLPE CRÍTICO ----------
   Com a postura quebrada, ele se pendura no martelo e o cabo vira rampa. Quem joga pega a escora caída, sobe pelo bloco e pelo cabo e a
   finca entre as barras da grelha. A escora fica nele, abafa a fornalha e queima devagar.
   Pés e mãos são resolvidos a cada quadro contra o cabo e a escora; o resultado vira um clipe de juntas que 89r põe no corpo. */
{
  const G=V8.gundar,A=G.sala,L=G.luta,{V,ss,mix,clamp}=G,H=Math.hypot,PI=Math.PI,{Z,cx,cz,fy,raiz}=A,DANO=250;
  const som=(n,p,o)=>V8.som(n,p.x+cx,p.z+cz,o),loc=v=>(v.x-=cx,v.y-=fy,v.z-=cz,v),UP=V(0,1,0);
  let esc=null,onde=null,c=null,quente=0,fum=0;
  /* pau de escora apontado, com cinta de ferro; o eixo é +y e a ponta fica em cima */
  const COMP=1.95,faz=()=>{if(esc)return esc;esc=new THREE.Group();esc.userData.keep=true;const g=new THREE.CylinderGeometry(.082,.100,1.60,10,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.16*Math.sin(a*2+y*3)+.07*Math.sin(a*5+y*11);p.setX(i,p.getX(i)*k+.012*Math.sin(y*4));p.setZ(i,p.getZ(i)*k);}g.computeVertexNormals();
    const t=new THREE.ConeGeometry(.082,.36,7);t.translate(0,.98,0);const b=new THREE.CylinderGeometry(.100,.100,.08,12);b.translate(0,.72,0);const b2=new THREE.CylinderGeometry(.112,.116,.07,12);b2.translate(0,-.74,0);
    /* madeira nova, rachada há pouco: clara contra o ferro */const FT=V8.ferrugal.FT,pau=c=>{const m=new THREE.MeshStandardMaterial({map:FT['viga-c'],normalMap:FT['viga-n'],color:new THREE.Color(...c),roughness:.86,metalness:0});m.userData.v8a=true;return m;},MD={pau:pau([1.9,1.45,.98]),ponta:pau([2.7,2.15,1.5])};for(const[q,m,a]of[[g,'pau',[110,0,120,190]],[t,'ponta',[160,0,60,210]],[b,'ferro',[150,0,90,190]],[b2,'ferro',[150,0,90,190]]]){const o=new THREE.Mesh(A.cheia(q,a),MD[m]||A.M[m]);o.castShadow=o.receiveShadow=true;o.userData.keep=true;esc.add(o);}A.noEspelho(esc);return esc;};
  const poeEsc=(m,d)=>{esc.position.copy(m);esc.quaternion.setFromUnitVectors(UP,d);};
  L.fincada=0;L.crit=0;
  /* tira a escora: fogo=1 estoura em lascas, 0 some sem aviso */
  L.soltaEscora=fogo=>{const era=L.fincada;L.fincada=0;if(!esc||!esc.parent)return;if(fogo&&era){const p=loc(esc.getWorldPosition(V()));for(let i=0;i<7;i++)A.pedra(p.x+(Math.random()-.5)*.4,p.y,p.z+(Math.random()-.5)*.4,1,[(Math.random()-.5)*5,1+Math.random()*3,(Math.random()-.5)*5],{lasca:[.12+Math.random()*.3,.07,.06]});A.fagulha(p.toArray(),60,{v:5,vida:.9});som('galho',p,{v:.9,rate:.7,ref:12});}
    esc.removeFromParent();esc.scale.setScalar(1);if(!fogo&&c)larga();};

  /* ================= QUANDO DÁ ================= */
  const it=addInteract(Z,cx,cz,2.5,'Fincar a escora na grelha',()=>comeca(),{cond:()=>pode()});
  const pode=()=>{const an=L.an();if(c||player.dead||L.est!=='luta'||!an||!an.clip||an.clip.nome!=='quebra'||!onde||L.fincada)return false;return an.t>.95&&an.t<5.4;};
  const comeca=()=>{const an=L.an();if(!pode())return;L.crit=1;L.toca('critico');lockTarget=null;player.atkT=player.rollT=0;player.blocking=player.charging=false;player.vel.set(0,0,0);
    const j=V(player.pos.x-cx,0,player.pos.z-cz);c={t:0,de:j,yaw:player.yaw,A0:V(onde.x,G.chao(onde.x,onde.z),onde.z),f:V(Math.sin(an.yaw),0,Math.cos(an.yaw)),cam:camYaw,arma:P.sword.visible,esc:P.shield.visible,ev:0,lado:0,ps:j.clone(),yw:player.yaw};
    /* a câmera sai pelo lado em que já está */const d=((camYaw-an.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;c.lado=d>=0?1:-1;V8.anima.toca(P,clipe(),{entra:.14,loop:true});};
  const larga=()=>{if(!c)return;P.sword.visible=c.arma;P.shield.visible=c.esc;c=null;L.crit=0;A.colo=0;V8.anima.solta(P,.3);};

  /* ================= O CORPO DE QUEM SOBE ================= juntas no espaço do clipe; b = 2 quadros iguais */
  let JN=null,IX={},B=null,R=null;const NOME='gundar_critico';
  const clipe=()=>{if(!B){const D=V8.ANIMA_DADOS;JN=D.juntas;JN.forEach((n,i)=>IX[n]=i);B=new Int16Array(JN.length*6);V8.anima.clipes[NOME]={a:B,n:2,dur:1/D.fps};const a=V8.anima.clipes.Idle_Loop.a,g=(j,k)=>a[IX[j]*3+k]/8000;R={L:H(g('qual',0)-g('torl',0),g('qual',1)-g('torl',1),g('qual',2)-g('torl',2)),y:g('torl',1)};}return NOME;};
  const grava=(n,p)=>{for(let q=0;q<2;q++){const i=(q*JN.length+IX[n])*3;B[i]=clamp(p.x,-4,4)*8000;B[i+1]=clamp(p.y,-4,4)*8000;B[i+2]=clamp(p.z,-4,4)*8000;}};
  const cot=(o,m,a,b,pol)=>{const d=m.clone().sub(o),l=clamp(d.length(),.06,(a+b)*.995);d.normalize();const k=(a*a+l*l-b*b)/(2*a*l),s=Math.sqrt(Math.max(0,1-k*k)),q=pol.clone().addScaledVector(d,-pol.dot(d)).normalize();return o.clone().addScaledVector(d,a*k).addScaledVector(q,a*s);};
  /* corpo: q quadril, inc inclinação, pe{l,r}, mao{l,r} no mundo da câmara */
  const veste=s=>{const k=P,m=k.m8;if(!m||!B)return;k.g.position.set(s.raiz.x+cx,s.raiz.y+fy,s.raiz.z+cz);k.g.rotation.set(0,s.yaw,0);k.g.updateMatrixWorld(true);const inv=k.g.matrixWorld.clone().invert(),LL=-(m.knee+m.ankle),S=LL*.995/R.L,Ar=m.hips+m.leg[1]-LL;
    const cl=v=>{const p=V(v.x+cx,v.y+fy,v.z+cz).applyMatrix4(inv);return V(p.x/S,(p.y-Ar)/S+R.y,p.z/S);};
    const q=cl(s.quadril),i=s.inc*PI/180,up=V(0,Math.cos(i),Math.sin(i)),tw=s.gira||0,lado=V(Math.cos(tw),0,-Math.sin(tw)),pe={l:cl(s.pe.l),r:cl(s.pe.r)},mao={l:cl(s.mao.l),r:cl(s.mao.r)};
    grava('raiz',q.clone().add(V(0,.11,0)));const col=q.clone().addScaledVector(up,.53);grava('col1',col);
    for(const[n,g]of[['l',-1],['r',1]]){const om=col.clone().addScaledVector(lado,.155*g).add(V(0,-.04,0)),e=cot(om,mao[n],.255,.245,V(g*.8,-.7,-.3)),d=mao[n].clone().sub(e).normalize();grava('omb'+n,om);grava('cot'+n,e);grava('pun'+n,e.clone().addScaledVector(d,.23));grava('mao'+n,e.clone().addScaledVector(d,.29));
      const h=q.clone().add(V(.09*g,0,0)),t=pe[n];grava('qua'+n,h);grava('tor'+n,t);grava('bico'+n,t.clone().add(V(.01*g,s.ponta?.0:-.0-(s.bico||0)*.05,.075)));grava('polo'+n,h.clone().add(t).multiplyScalar(.5).add(V(.12*g,.25,.95)));}};

  /* ================= A CENA ================= tudo sai de onde o martelo e a grelha estão neste quadro */
  const passa=(L_,t)=>{let i=0;while(i<L_.length-1&&t>L_[i+1][0])i++;const a=L_[i],b=L_[Math.min(i+1,L_.length-1)],u=b===a?0:ss(a[0],b[0],t),r=a[1].clone().lerp(b[1],u);r.y+=(b[2]||0)*Math.sin(PI*clamp((t-a[0])/Math.max(.01,b[0]-a[0]),0,1))*(b===a?0:1);return r;};
  const num=(L_,t)=>{let i=0;while(i<L_.length-1&&t>L_[i+1][0])i++;const a=L_[i],b=L_[Math.min(i+1,L_.length-1)];return b===a?a[1]:mix(a[1],b[1],ss(a[0],b[0],t));};
  const cabo=h=>{const an=L.an(),p=loc(an.ponto('malho',[-6,h,0]));p.y+=.15;return p;};
  const T_SOBE=.66,T_CRAVA=2.06,T_SOLTA=2.72,T_POUSA=3.22,FIM=3.75;
  const quadro=()=>{const an=L.an(),t=c.t,f=c.f,sd=V(f.z,0,-f.x),A0=c.A0,F=loc(an.forno()),cab=loc(an.cabeca()),topo=cab.clone().add(V(0,.60,0)),de=c.de,chao=(p)=>{p.y=Math.max(0,G.chao(p.x,p.z));return p;};
    /* rosto para ele; sd é a direita de quem olha para ele (x do corpo) */const lat=(p,k)=>p.clone().addScaledVector(sd,-k);
    const p0=chao(A0.clone().addScaledVector(f,.42)),pouso=chao(A0.clone().addScaledVector(f,1.7)),d0=V(Math.sin(c.yaw),0,Math.cos(c.yaw)),e0=V(d0.z,0,-d0.x),larg=.13;
    const m0=de.clone().lerp(p0,.5),r=passa([[0,chao(de.clone().addScaledVector(e0,larg))],[.10,chao(de.clone().addScaledVector(e0,larg))],[.40,chao(lat(p0,larg)),.14],[T_SOBE,chao(lat(p0,larg))],[.92,lat(topo,.10),.22],[1.30,lat(topo,.10)],[1.54,cabo(2.30),.20],[T_SOLTA,cabo(2.30)],[T_POUSA,lat(pouso,.2),.55],[9,lat(pouso,.2)]],t),
      l=passa([[0,chao(de.clone().addScaledVector(e0,-larg))],[.26,chao(lat(m0,-larg)),.12],[.44,chao(lat(p0,-larg)),.10],[.88,chao(lat(p0,-larg))],[1.16,cabo(2.86),.26],[1.50,cabo(2.86)],[1.72,cabo(2.66),.06],[T_SOLTA,cabo(2.66)],[T_POUSA-.04,lat(pouso,-.24),.5],[9,lat(pouso,-.24)]],t);
    const h=num([[0,.93],[.40,.84],[.54,.50],[T_SOBE,.56],[.90,.74],[1.2,.80],[1.60,.86],[1.84,.92],[T_CRAVA,.70],[2.3,.68],[T_SOLTA,.62],[2.95,.80],[T_POUSA,.52],[3.36,.50],[FIM,.93]],t),inc=num([[0,4],[.40,26],[.54,58],[T_SOBE,50],[.92,30],[1.5,22],[1.86,-10],[T_CRAVA,40],[2.4,36],[T_SOLTA,24],[2.95,-8],[T_POUSA,42],[3.36,40],[FIM,5]],t);
    const base=l.clone().add(r).multiplyScalar(.5),baixo=mix(base.y,Math.min(l.y,r.y),.55),av=num([[0,0],[.54,-.12],[.95,.02],[1.5,.05],[1.86,-.10],[T_CRAVA,.16],[T_SOLTA,-.05],[T_POUSA,-.10],[FIM,0]],t);
    let dir=F.clone().sub(base).setY(0).normalize();const yq=Math.atan2(dir.x,dir.z),dy=((yq-c.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI,yaw=c.yaw+dy*ss(0,.36,t);dir=V(Math.sin(yaw),0,Math.cos(yaw));const dl=V(dir.z,0,-dir.x);/* +x do corpo */
    const quad=V(base.x,baixo+h,base.z).addScaledVector(dir,av),i=inc*PI/180,peito=quad.clone().add(V(0,Math.cos(i)*.46,0)).addScaledVector(dir,Math.sin(i)*.46);
    /* a escora: centro e direção da ponta */const chaoE=onde?V(onde.x,G.chao(onde.x,onde.z)+.09,onde.z):A0,col=peito.clone().addScaledVector(dir,.30).add(V(0,-.14,0)),alto=peito.clone().addScaledVector(dir,.10).add(V(0,.50,0)),paraF=F.clone().sub(alto).normalize();
    const kP=ss(.50,.66,t),kA=ss(1.50,1.84,t),kC=ss(T_CRAVA-.13,T_CRAVA,t);let m=chaoE.clone().lerp(col,kP),d=c.dEsc.clone().lerp(V(0,.55,0).addScaledVector(dir,.75).addScaledVector(dl,-.35).normalize(),kP).normalize();m.lerp(alto,kA);d.lerp(paraF,kA).normalize();const alvo=F.clone().addScaledVector(d,-(COMP*.5-.42));m.lerp(alvo,kC*kC);
    if(!L.fincada&&esc.parent===raiz)poeEsc(m,d);if(L.fincada){loc(esc.getWorldPosition(m));d.copy(UP).applyQuaternion(esc.getWorldQuaternion(new THREE.Quaternion()));}
    /* ele se ergue com a escora no peito: quem segura vai junto, pendurado */let bx=base.x,by=baixo,bz=base.z;if(L.fincada&&t<9){if(t<T_SOLTA){const w=m.clone().addScaledVector(d,-.55).sub(peito).add(V(0,.06,0)),n=w.length(),k=Math.max(0,n-.47)*ss(T_CRAVA,T_CRAVA+.10,t);c.sh=w.multiplyScalar(k/Math.max(.01,n));}
      const q=c.sh?c.sh.clone().multiplyScalar(1-ss(T_SOLTA,T_SOLTA+.40,t)):V(0,0,0),n=q.length();if(n>.01){for(const v of[quad,peito])v.add(q);bx+=q.x;by+=q.y;bz+=q.z;const pd=ss(.05,.45,n),bal=Math.sin(t*9)*.07;l.add(q).lerp(quad.clone().add(V(0,-.80,0)).addScaledVector(dl,-.12).addScaledVector(dir,-.10+bal),pd);r.add(q).lerp(quad.clone().add(V(0,-.70,0)).addScaledVector(dl,.12).addScaledVector(dir,-.22-bal),pd);}}
    const pega=ss(.40,.54,t)*(1-ss(T_SOLTA-.04,T_SOLTA+.10,t)),sol=(g,y,z)=>peito.clone().addScaledVector(dl,g).add(V(0,y,0)).addScaledVector(dir,z),ar=ss(T_SOLTA,2.95,t)*(1-ss(3.1,FIM,t));
    const mr=sol(.24,mix(-.50,.12,ar),mix(.05,.30,ar)).lerp(m.clone().addScaledVector(d,mix(-.42,-.78,kC)),pega),ml=sol(-.24,mix(-.50,.20,ar),mix(.05,.24,ar)).lerp(m.clone().addScaledVector(d,mix(.02,-.40,kC)),pega);
    return{quadril:quad,inc,pe:{l,r},mao:{l:ml,r:mr},yaw,raiz:V(bx,by,bz),F,gira:0};};
  /* no desenho, depois da passada e antes dos clipes */
  const _p=V8.poseAll;V8.poseAll=dt=>{_p(dt);if(c&&c.q)veste(c.q);};

  /* ================= TEMPO ================= */
  const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);if(!A.dentro()||!A.pronta){if(c)larga();return;}const an=L.an();if(!an)return;dt=Math.min(dt,.05);if(dt<=0)return;
    /* a escora solta aparece no baque, à frente dele, e some se ele se levanta */const q=an.clip&&an.clip.nome;
    if(q==='quebra'&&an.t>.9&&!onde&&!L.fincada&&L.est==='luta'){const x=an.x+Math.sin(an.yaw)*4.0,z=an.z+Math.cos(an.yaw)*4.0;if(!A.bate(x,z,.7)){faz();onde={x,z};raiz.add(esc);esc.scale.setScalar(1);const y=an.yaw+1.35;c0.set(Math.sin(y),.03,Math.cos(y)).normalize();poeEsc(V(x,G.chao(x,z)+.09,z),c0);A.agua([x,.05,z],24,{v:2.4});som('tabua',{x,z},{v:.8,rate:.7});it.x=x+cx;it.z=z+cz;}}
    if(onde&&!c&&q!=='quebra'){onde=null;if(esc&&esc.parent===raiz)esc.removeFromParent();}
    if(c){if(!c.dEsc)c.dEsc=c0.clone();if(player.dead){larga();return;}const a=c.t;c.t+=dt;const t=c.t,s=c.q=quadro(),em=x=>a<x&&t>=x;player.vel.set(0,0,0);player.atkT=player.rollT=player.hurtT=0;player.blocking=false;player.pos.x=s.raiz.x+cx;player.pos.z=s.raiz.z+cz;player.yaw=s.yaw;A.colo=s.raiz.y-G.chao(s.raiz.x,s.raiz.z);P.sword.visible=P.shield.visible=false;
      /* de lado, para se ver a subida */{const w=an.yaw+PI+c.lado*-1.02,d=((w-camYaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;camYaw+=d*Math.min(1,dt*(t<FIM-.5?3.4:0));camPitch+=(.02-camPitch)*Math.min(1,dt*3);}
      if(em(.56))som('tabua',s.raiz,{v:.5,rate:1.1});if(em(.92))som('ferroFundo',s.raiz,{v:.3,rate:1.5,ref:7});if(em(1.16)||em(1.54))som('metal',s.raiz,{v:.35,rate:.7,ref:7});
      if(em(T_CRAVA)){/* entra */const F=s.F;an.C.osso.peito.attach(esc);L.fincada=1;quente=0;const o=F.toArray();A.fagulha(o,170,{v:9,dir:an.yaw?[c.f.x*.7,.2,c.f.z*.7]:[0,.2,.7]});A.po(o,6,{r:.3,a:.3,s:.5,cor:[.12,.10,.09]});som('ferroFundo',F,{v:1,rate:.9,ref:16,prio:2});som('galho',F,{v:.8,rate:.6});som('rosnado',F,{v:1,rate:.45,ref:16});hitStopT=Math.max(hitStopT,.13);camShake=Math.max(camShake,.7);
        const e=L.e;if(e){const v=Math.round(DANO*(1+player.upg.dmg*.09));e.hp-=v;e.hurtT=.3;e.postureBroken=0;spawnDmgNum(e,v,true,false,'');showBossBar(e);if(e.hp<=0){e.hp=1;c.mata=1;}}an.leva(1.5,0);}
      if(em(T_SOLTA))som('rasga',s.raiz,{v:.4,rate:1.2});if(em(T_POUSA)){A.agua([s.raiz.x,.05,s.raiz.z],40,{v:3.4});som('splash',s.raiz,{v:.7,rate:.8,ref:8});if(c.mata){c.mata=0;L.morre();}}
      if(t>=FIM){onde=null;larga();collide(player.pos,.55,Z);}}
    /* enquanto está nele, fumega; depois queima e parte */
    if(L.fincada&&L.est!=='morto'){quente+=dt;if((fum-=dt)<0){fum=.22;const p=loc(esc.getWorldPosition(V()));A.po([p.x,p.y+.1,p.z],1,{r:.08,a:.14,s:.28,cor:[.10,.095,.09],vida:1.6,v:.2,vy:.9,cresce:.5});if(quente>9)A.sobe(p.toArray(),2,1.6);}if(quente>16&&L.est==='luta')L.soltaEscora(1);}};
  const c0=V(1,0,0);
  /* com a tela de passagem ainda fechada, tudo o que é da câmara passa pela placa uma vez, mesmo o que está atrás de quem entra; a escora,
     por baixo do piso. Sem isso, o jogo prende no baque e quando a câmera da cena vira */
  {const _am=A.aoMontar;A.aoMontar=()=>{_am&&_am();clipe();faz();esc.position.set(0,-2.5,0);raiz.add(esc);const L0=[];raiz.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;L0.push(o);}});let n=5;
    const _q=A.quadro;A.quadro=dt=>{_q(dt);if(--n>0)return;A.quadro=_q;for(const o of L0)o.frustumCulled=true;if(!onde&&!L.fincada)esc.removeFromParent();};};}
  L.critico={pode,comeca,cena:()=>c,it,esc:()=>esc};
}
