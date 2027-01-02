/* ---------- V8.12 — ROSTO VIVO ----------
   Quem está perto pisca, olha, fala e sente. Quatro canais por pessoa:
   piscar, emoção que sai, emoção que entra e fala. De longe, nada roda. */
{
  const {clamp,mix,ss}=V8,EX=V8.H.ex;let own=null,ownT=0;
  const FALA=['falaA','falaE','falaO','falaE','falaA'];
  function rosto(k,o,D,eu){const u=k.ex;if(!u)return;const F=k.ro||(k.ro={t:Math.random()*9,bl:1+Math.random()*4,b:0,a:'',n:'',q:1,ka:0,kn:0,gx:0,gy:0,ox:0,oy:0,gt:0,pd:0,pe:0});F.t+=D;
    /* piscar: irregular, às vezes duplo */
    F.bl-=D;if(F.bl<0){F.b=0.17;F.bl=Math.random()<0.16?0.28:1.8+Math.random()*4.2;}F.b=Math.max(0,F.b-D);const bl=F.b>0?Math.sin(clamp(F.b/0.17,0,1)*Math.PI):0;
    /* emoção: troca por cruzamento */
    const [n,f]=o.exp||['',0];if(n!==F.n){F.a=F.n;F.ka=F.kn*F.q;F.n=n;F.q=0;}F.q=Math.min(1,F.q+D*(o.rap||4.5));F.kn=f;const e=F.q*F.q*(3-2*F.q);
    /* fala: sílabas, com pausa */
    let fi=0,fk=0;if(o.fala){const s=F.t*5.6,i=Math.floor(s),h=V8.hash2(i,7),q=s-i;fi=EX[FALA[Math.floor(h*5)%5]];fk=(h>0.14?1:0)*Math.sin(q*Math.PI)*(0.45+0.55*V8.hash2(i,3));}
    u.uExI.value.set(EX.pisca,EX[F.a]??0,EX[F.n]??0,fi);u.uExW.value.set(bl*(1-0.5*(F.n==='cansaco'?e*f:0)),F.a?F.ka*(1-e):0,F.n?f*e:0,fk);
    /* olhar: saltos curtos, preso em quem está à frente */
    F.gt-=D;if(F.gt<0){F.gt=0.5+Math.random()*2.2;const l=o.olha?0.25:1;F.gx=(Math.random()*2-1)*0.45*l;F.gy=(Math.random()*2-1)*0.18*l;}const g=1-Math.exp(-D*26);F.ox+=((o.olhaX||0)+F.gx-F.ox)*g;F.oy+=(F.gy-F.oy)*g;u.uOl.value.set(F.ox*0.0072,F.oy*0.0060);
    /* dedos: fecham no cabo */
    const c=1-Math.exp(-D*9);F.pd+=((o.dir||0)-F.pd)*c;F.pe+=((o.esq||0)-F.pe)*c;u.uPu.value.set(F.pe,F.pd);}
  V8.expDe=function(){const p=player;if(p.dead)return['dor',.6];if(p.hurtT>0)return['dor',1];if(p.atkT>0)return['esforco',.85];if(p.rollT>0||V8.pulo>.05)return['esforco',.6];if(p.hp<p.maxHp*.3)return['dor',.45];if(p.st<p.maxSt*.2)return['cansaco',.8];
    if(p.cold>60)return['frio',.8];let d=99;for(const e of enemies)if(!e.dead&&e.zone===p.zone)d=Math.min(d,Math.hypot(e.pos.x-p.pos.x,e.pos.z-p.pos.z));if(d<11)return['raiva',.4];return['',0];};
  const HUMOR={medo:'medo',triste:'triste',raiva:'raiva',alegre:'alegre'};
  /* de longe, corpo leve e sem sombra própria; a versão leve nasce uma por vez */
  let leT=0,cheios=0,nC=0;V8.cheiaMax=6;V8.cheiaQtd=()=>cheios;/* até seis pessoas em malha cheia a doze metros; colado no jogador, sempre */const leve=(k,d)=>{const b=k.body;if(!b||!k.gF||k.spec8.player)return;b.castShadow=d<(b.castShadow?21:19);const L=d>(k.ll?10.5:12.5);if(L&&!k.gL){if(leT>0)return;leT=3;k.gL=V8.buildBody(k.m8,{...k.spec8,lo:2});}if(L!==!!k.ll){k.ll=L;b.geometry=L?k.gL:k.gF;}
    /* a dois passos, malha cheia: rosto, mãos e cabelo sem redução; longe, ela é desfeita */
    if(!k.spec8.hum)return;const C=!L&&(d<(b.geometry===k.gC?7:5.8)||V8.cheiaMax&&d<(k.gC?13:12)&&(b.geometry===k.gC||cheios<V8.cheiaMax));if(C&&!k.gC){if(leT>0)return;leT=26;/* um corpo por vez, com folga: entrar na praça não junta trancos */nC++;const t0=performance.now();k.gC=V8.buildBody(k.m8,{...k.spec8,lo:0,cheia:1});V8.cheiaMs=performance.now()-t0;}
    if(!L){const g=C?k.gC:k.gF;if(b.geometry!==g){if(C)cheios++;b.geometry=g;}}if(k.gC&&(d>90||d>20&&nC>14)){k.gC.dispose();k.gC=null;nC--;}/* quem já foi visto de perto fica pronto: voltar a ele não custa outro tranco */};
  /* atrás da tela de carga: o corpo de quem está perto da chegada já nasce nas versões que vai usar. São uns 55 ms por pessoa, que caíam em quem já estava andando */
  V8.corposPerto=async(x,z,vez)=>{const L=[];for(const k of V8.bodies){if(k===P||!k.gF||!k.body||!k.spec8||k.spec8.player||!k.g.parent)continue;const d=Math.hypot(k.g.position.x-x,k.g.position.z-z);if(d<95)L.push([d,k]);}
    L.sort((a,b)=>a[0]-b[0]);let n=0,c=0;for(const[d,k]of L.slice(0,40)){if(!k.gL){await vez();k.gL=V8.buildBody(k.m8,{...k.spec8,lo:2});n++;}if(k.spec8.hum&&!k.gC&&d<13&&c<V8.cheiaMax){await vez();k.gC=V8.buildBody(k.m8,{...k.spec8,lo:0,cheia:1});c++;}}return[n,c];};
  const _p=V8.poseAll;V8.poseAll=function(dt){_p(dt);if(!(dt>0))return;cheios=nC=0;for(const v of villagers)if(v.k&&v.k.gC){nC++;if(v.k.body.geometry===v.k.gC)cheios++;}const D=Math.min(dt,.05);ownT-=D;leT--;
    if(!own||ownT<=0){ownT=1;own=new Map();for(const e of enemies)if(e.k)own.set(e.k,[e,1]);for(const v of villagers)own.set(v.k,[v,0]);}
    const px=player.pos.x,pz=player.pos.z,w=player.weapon,arm=WEAPONS[w],sw=P.sword&&P.sword.visible!==false&&!(V8.arma&&V8.arma.aberta);
    rosto(P,{exp:V8.expDe(),dir:V8.nado&&V8.nado.w>.3?.05:V8.maos?V8.maos[1]:sw&&V8.fecho?V8.fecho(w,P.sword):sw||V8.tochaR?1:.12,esq:V8.nado&&V8.nado.w>.3?.05:V8.maos?V8.maos[0]:V8.tochaL||V8.mao2?1:P.em&&Math.max(P.em.duas||0,P.em.arco||0)>.3?(V8.fecho?V8.fecho(w,P.sword):1):P.shield&&P.shield.visible||V8.maoE||arm&&arm.type==='ranged'&&player.atkT>0?1:.12},D);
    for(const k of V8.bodies){if(k===P||!k.ex)continue;const g=k.g;if(!g.parent||!g.visible)continue;const dx=px-g.position.x,dz=pz-g.position.z,d=Math.hypot(dx,dz);leve(k,d);if(d>16){if(k.ro&&!k.ro.fora){k.ro.fora=1;k.ex.uExW.value.set(0,0,0,0);k.ex.uPu.value.set(0,k.tool||k.sword?1:0);}else if(!k.ro){k.ex.uPu.value.set(0,k.tool||k.sword?1:0);}continue;}if(k.ro)k.ro.fora=0;
      const[o,ini]=own.get(k)||[k.owner||{},0];if(o.dead)continue;let ex=['',0];const fa=!ini&&V8.falando===o;
      if(o.hurtT>0)ex=['dor',1];else if(o.atkT>0)ex=ini?['grito',.9]:['raiva',.9];else if(ini)ex=['raiva',.55];else if(o.scared||o.fleeing||o.fear>.5)ex=['medo',.9];else if(k.spec8&&k.spec8.humor)ex=[k.spec8.humor,.55];else if(weather.cur.rainAmt>.25&&player.zone==='vila')ex=['frio',.5];else ex=[['','triste','cansaco','desprezo',''][Math.floor(((k.spec8&&k.spec8.seed)||0)*97)%5],.35];
      if(fa&&V8.falaExp)ex=V8.falaExp;
      let a=Math.atan2(dx,dz)-g.rotation.y;a-=6.2831853*Math.round(a/6.2831853);const ol=Math.abs(a)<1.1&&(ini||fa?d<7:o.olhaT>0&&d<9);
      rosto(k,{exp:ex,fala:fa&&V8.falaT>0,olha:ol,olhaX:ol?clamp(a*1.1,-.8,.8):0,dir:k.tool||k.sword?1:.1,esq:k.shield&&k.shield.visible||k.em&&Math.max(k.em.duas||0,k.em.arco||0)>.3?1:.1},D);}
    if(V8.falaT>0)V8.falaT-=D;};
  /* quem fala mexe a boca pelo tempo da frase */
  const _sd=showDialogue;showDialogue=function(n,t){_sd(n,t);const q=String(t||''),v=villagers.find(v=>v.name===n)||villagers.filter(v=>v.k&&v.k.g.visible).sort((a,b)=>a.k.g.position.distanceToSquared(player.pos)-b.k.g.position.distanceToSquared(player.pos))[0];V8.falando=v;V8.falaT=clamp(q.length*.055,1,9);};
  const _c=V8.conversa;if(_c)V8.conversa=function(v,...a){const r=_c(v,...a);V8.falando=v;V8.falaT=Math.max(V8.falaT||0,3.2);return r;};
}
