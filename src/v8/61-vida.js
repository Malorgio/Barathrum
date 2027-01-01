/* ---------- V8.7 — ECOLOGIA: quem vive no vale ----------
   Cada bicho tem cérebro próprio (e.brain). Ataque em três tempos: preparo
   (corpo + som), golpe (área desenhada pelo corpo) e recuperação (castigo). */
const V8dom=[];
{
  const {clamp,ss,mix}=V8,TAU=6.2832,R=Math.random,hyp=Math.hypot;
  const wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a;};
  const pd=e=>hyp(player.pos.x-e.pos.x,player.pos.z-e.pos.z),para=(e,x,z)=>Math.atan2(x-e.pos.x,z-e.pos.z),paraP=e=>para(e,player.pos.x,player.pos.z);
  const emCampo=()=>started&&!player.dead&&player.zone==='vila',seguro=()=>inSafe(player.pos.x,player.pos.z);
  V8.tocha=()=>!!(player.torchOn&&player.torch>0);
  V8.cheiro=()=>(player.bleed>0?1:0)+(V8.carga?1:0);          // sangue e carcaça
  /* alcance em que o jogador é notado: luz, pressa, mato, névoa e sangue contam */
  /* passo, roupa, carga e postura vêm de 89zzzz-furtividade */
  V8.faro=(base,e)=>{const S=V8.furtivo;return base*(V8.tocha()?1.2:1)*S.passo()*S.vista*(1-.3*Math.min(1,(weather.cur.fog||0)*34))*(1+.55*V8.cheiro())*(V8.vento?V8.vento(e):1);};
  const anda=(e,tx,tz,vel,giro,dt,o={})=>{if(vel>=5&&!e.prey)vel*=V8.PRESSA;/* quem caça corre na proporção do jogador (00b) */const w=para(e,tx,tz),d=wrap(w-e.yaw);e.yaw+=clamp(d,-giro*dt,giro*dt);const al=Math.cos(d),q=vel*(al>.3?1:al>-.2?.55:.25)*(o.manca?.62:1);
      e.sp=(e.sp||0)+(q-(e.sp||0))*(1-Math.exp(-dt*(o.ac||5)));passo(e,e.sp,dt,o);};
  const passo=(e,v,dt,o={})=>{if(Math.abs(v)<.01)return true;const tr=e.zone==='vila'?terrainAt('vila',e.pos.x,e.pos.z).speed:1,nx=e.pos.x+Math.sin(e.yaw)*v*tr*dt,nz=e.pos.z+Math.cos(e.yaw)*v*tr*dt;
      if(e.zone==='vila'){if(!e.domestic&&!e.ousa&&inSafe(nx,nz)&&!inSafe(e.pos.x,e.pos.z)){e.sp*=.3;return false;}if(hyp(nx-POND.x,nz-POND.z)<POND.r-.8)  {e.yaw+=dt*3;return false;}
        /* nenhum bicho pisa no círculo de um fogo vivo: contorna a borda da luz */if(!e.ousaFogo&&(!e.especie||V8.NEV[e.especie].porte===0)){const f=V8.fogoDe(nx,nz);if(f){const dn=hyp(nx-f.x,nz-f.z),da=hyp(e.pos.x-f.x,e.pos.z-f.z);if(dn<da){const a=Math.atan2(e.pos.x-f.x,e.pos.z-f.z),l=wrap(e.yaw-a)>0?1:-1,q=Math.abs(v)*tr*dt*.8;e.pos.x+=Math.sin(a+l*1.57)*q;e.pos.z+=Math.cos(a+l*1.57)*q;if(da<f.R){e.pos.x+=Math.sin(a)*q;e.pos.z+=Math.cos(a)*q;}collide(e.pos,o.r||.5,e.zone);return false;}}}}
      e.pos.x=nx;e.pos.z=nz;collide(e.pos,o.r||.5,e.zone);const ok=hyp(e.pos.x-nx,e.pos.z-nz)<Math.abs(v)*dt*.55+.002;return ok;};
  const poe=e=>{e.k.g.position.set(e.pos.x,floorYAt(e.zone,e.pos.x,e.pos.z)+(e.alt||0),e.pos.z);e.k.g.rotation.set(0,e.yaw,0);};
  const vira=(e,a,g,dt)=>{e.yaw+=clamp(wrap(a-e.yaw),-g*dt,g*dt);e.sp=(e.sp||0)*Math.exp(-dt*7);};
  /* ---- fogo que bicho respeita: quanto mais alta a chama, mais largo o círculo ---- */
  V8.raioFogo=f=>f.k<.1?0:1.6+5.4*Math.min(1,f.k);
  V8.fogoDe=(x,z,folga=0)=>{for(const f of V8.fogueiras||[]){const R=V8.raioFogo(f);if(R&&hyp(x-f.x,z-f.z)<R+folga){f.R=R;return f;}}return null;};
  V8.noFogo=()=>player.zone==='vila'?V8.fogoDe(player.pos.x,player.pos.z,-1.5):null;
  /* acendeu com o bicho dentro: sai primeiro, pensa depois */
  const recua=(e,dt)=>{if(e.zone!=='vila'||e.ousaFogo)return false;const f=V8.fogoDe(e.pos.x,e.pos.z,-.15);if(!f)return false;e.at=null;e.alt=0;const a=Math.atan2(e.pos.x-f.x,e.pos.z-f.z);anda(e,e.pos.x+Math.sin(a)*6,e.pos.z+Math.cos(a)*6,6,9,dt,{ac:9});poe(e);return true;};
  /* ---- o golpe ---- */
  V8.fere=function(e,dano,o={}){if(player.dead)return false;if(player.rollT>0){V8.som('pata',e.pos.x,e.pos.z,{v:.4,prio:1});return false;}const h=player.hp,bl=player.blocking&&player.st>0;
    damagePlayer(dano,{atkMod:enemyAtkMod(e)+(o.mod||0),attackerName:e.name});const ok=player.hp<h;
    if(ok){V8.danoDe(e.pos.x,e.pos.z);camShake=Math.max(camShake,o.tremor||.22);if(!bl){V8.som(o.som||'morde',player.pos.x,player.pos.z,{v:.7,prio:3});V8.sangra(player.pos.x,player.pos.z,o.sangue??1);if(o.empurra){const a=para(e,player.pos.x,player.pos.z);player.pos.x+=Math.sin(a)*o.empurra;player.pos.z+=Math.cos(a)*o.empurra;collide(player.pos,.5,player.zone);}if(o.derruba)player.hurtT=Math.max(player.hurtT,o.derruba);}
      if(e.especie||e.animal)V8.saber(V8.chave(e),3);}return ok;};
  /* preparo: som + postura; fora da tela, o aviso ganha direção */
  const avisa=(e,som,o={})=>{V8.som(som,e.pos.x,e.pos.z,Object.assign({v:.85,ref:9,prio:3},o));V8.ameacaDe(e.pos.x,e.pos.z);if(Math.abs(V8.angTela(e.pos.x,e.pos.z))>.8&&pd(e)<9)camShake=Math.max(camShake,.07);};

  /* ================= LOBOS ================= */
  V8.packs=[];
  function lobo(e,dt){const P=e.pack,a=e.at,d=pd(e),man=e.hp<e.maxHp*.4?1:0,z=e.pz=e.pz||{p:{}},q=z.p;e.hurtT=Math.max(0,e.hurtT-dt);if(recua(e,dt))return;z.manca=man;q.agacha=q.rosna=q.salto=q.deita=q.fareja=q.come=0;z.alert=P.modo==='cerca'||P.modo==='segue';z.pasta=0;q.coca=q.brinca=q.enrosca=q.espreguica=q.sacode=0;z.olha=null;z.rabo=P.modo==='foge'||man?-.9:P.modo==='cerca'&&e===P.m[0]?.25:0;/* medo abaixa o rabo */
    if(man&&(e.gota=(e.gota||0)-dt)<0){e.gota=.5;V8.pinga(e.pos.x,e.pos.z);}
    if(a){a.t-=dt;
      if(a.f==='prep'){vira(e,paraP(e),5,dt);q.agacha=1;q.rosna=.7;if(a.t<=0){e.yaw=paraP(e);a.f='salto';a.t=.42;a.hit=false;a.v=Math.min(11.5,Math.max(6,(d+.6)/.42));V8.som('late',e.pos.x,e.pos.z,{v:.8,ref:8,prio:3,rate:.8});}}
      else if(a.f==='salto'){q.salto=1;const u=1-a.t/.42;e.alt=Math.sin(u*Math.PI)*.75;passo(e,a.v,dt);if(!a.hit&&d<1.35&&u>.3){a.hit=true;V8.fere(e,e.dmg,{empurra:.5});if(R()<.3)player.bleed=Math.max(player.bleed,8);}if(a.t<=0){e.alt=0;a.f='rec';a.t=a.hit?.75:1.15;V8.som('pata',e.pos.x,e.pos.z,{v:.5});}}
      else if(a.f==='finta'){anda(e,player.pos.x,player.pos.z,6.4,6,dt);q.rosna=.5;if(d<3.4||a.t<=0){a.f='rec';a.t=.5;avisa(e,'rosnado',{v:.7});}}
      else{const L=para(e,player.pos.x,player.pos.z)+Math.PI;if(a.t>.35)vira(e,e.yaw,1,dt);else anda(e,e.pos.x+Math.sin(L)*5,e.pos.z+Math.cos(L)*5,5,7,dt);if(a.t<=0)e.at=null;}
      return poe(e);}
    const i=P.m.indexOf(e),n=P.m.length;
    /* muito ferido, larga o cerco e vai lamber a ferida na toca */if(e.hp<e.maxHp*.22&&P.modo!=='foge'&&P.modo!=='ronda'){const L=P.den,far=hyp(L[0]-e.pos.x,L[1]-e.pos.z);if(far>5)anda(e,L[0],L[1],d<18?5.4:2.2,4,dt,{manca:1});else{e.sp=0;q.deita=1;}if(!e.ganiu){e.ganiu=1;V8.som('gane',e.pos.x,e.pos.z,{v:.55,ref:10,prio:1});}return poe(e);}
    if(P.modo==='borda'&&P.fg){/* em volta da luz: só os olhos chegam perto */const f=P.fg,an=P.ang+i*TAU/n,r=V8.raioFogo(f)+1.6+(i%3)*1.3,tx=f.x+Math.sin(an)*r,tz=f.z+Math.cos(an)*r,dd=hyp(tx-e.pos.x,tz-e.pos.z);if(dd>1.1)anda(e,tx,tz,dd>6?5.2:2.1,5,dt,{manca:man});else{vira(e,paraP(e),3,dt);q.agacha=.4;q.rosna=i%2?.5:0;}}
    else if(P.modo==='cerca'){const an=P.ang+i*TAU/n,r=P.raio+(i%2)*1.1,tx=player.pos.x+Math.sin(an)*r,tz=player.pos.z+Math.cos(an)*r,dd=hyp(tx-e.pos.x,tz-e.pos.z);
      if(dd>.9)anda(e,tx,tz,dd>5?6.2:2.9,6,dt,{manca:man});else{vira(e,paraP(e),4,dt);q.rosna=.8;q.agacha=.25;}}
    else if(P.modo==='segue'){const an=P.ang+(i-(n-1)/2)*.7,r=13+i,tx=player.pos.x+Math.sin(an)*r,tz=player.pos.z+Math.cos(an)*r;if(hyp(tx-e.pos.x,tz-e.pos.z)>2)anda(e,tx,tz,3.4,4,dt,{manca:man});else{vira(e,paraP(e),3,dt);q.agacha=.35;}}
    else if(P.modo==='foge'){const L=P.den,far=hyp(L[0]-e.pos.x,L[1]-e.pos.z);if(far>6)anda(e,L[0]+Math.cos(i*2)*3,L[1]+Math.sin(i*2)*3,far>30||d<25?7.2:3,5,dt,{manca:man});else vira(e,paraP(e),2,dt);/* corre e olha para trás */if(d<40&&Math.sin(t*.9+i*2)>.55)z.olha=clamp(wrap(paraP(e)-e.yaw),-1.3,1.3);}
    else if(P.modo==='caca'&&P.presa&&!P.presa.dead){const p=P.presa,dd=hyp(p.pos.x-e.pos.x,p.pos.z-e.pos.z);anda(e,p.pos.x+Math.sin(i*2.1)*(dd>8?4:0),p.pos.z+Math.cos(i*2.1)*(dd>8?4:0),dd>14?4:7.6,6,dt,{manca:man});if(dd<1.4){q.salto=1;p.hp-=45*dt*3;p.hurtT=.2;V8.pinga(p.pos.x,p.pos.z);if(p.hp<=0){V8.morre(p,e);P.modo='come';P.t=26;P.alvo=[p.pos.x,p.pos.z];P.fome=Math.max(0,P.fome-.5);}}}
    else if(P.modo==='come'){const dd=hyp(P.alvo[0]-e.pos.x,P.alvo[1]-e.pos.z),an=i*TAU/n;if(dd>1.5)anda(e,P.alvo[0]+Math.sin(an)*1.1,P.alvo[1]+Math.cos(an)*1.1,3,4,dt);else{vira(e,para(e,...P.alvo),3,dt);q.come=1;if(R()<dt*.25)V8.som('rasga',e.pos.x,e.pos.z,{v:.35,max:26,rate:.8});}}
    else{/* ronda em fila, trote que cobre chão; de dia, deita na toca */
      const alvo=i===0?P.rota:[P.m[i-1].pos.x-Math.sin(P.m[i-1].yaw)*2.4+Math.sin(i*9)*.8,P.m[i-1].pos.z-Math.cos(P.m[i-1].yaw)*2.4],dd=hyp(alvo[0]-e.pos.x,alvo[1]-e.pos.z);
      if(P.dorme&&hyp(P.den[0]-e.pos.x,P.den[1]-e.pos.z)<7){e.sp=0;V8.ocioLobo(e,i,n,q,z,dt);}
      else if(dd>(i?1.2:2.5))anda(e,alvo[0],alvo[1],dd>9?4.6:P.dorme?2:2.1,3,dt,{manca:man});else{e.sp*=.9;if(i===0)q.fareja=1;else if((i+Math.floor(t/5))%4===0)q.fareja=1;}}
    if(P.uivaT>0&&P.modo!=='cerca'){q.uiva=ss(0,.6,5-P.uivaT-i*.55);q.senta=i%2?0:1;q.fareja=q.deita=q.enrosca=q.brinca=q.coca=0;}/* um começa, os outros entram */else q.senta=q.uiva=0;
    poe(e);}
  function alcateia(P,dt){P.m=P.m.filter(e=>!e.dead&&!e.gone);const n=P.m.length;if(!n)return;const L=P.m[0];P.t-=dt;P.uivaT=Math.max(0,P.uivaT-dt);P.fala-=dt;let d=1e9;for(const e of P.m)d=Math.min(d,pd(e));P.d=d;
    const inverno=season().id==='inverno',noite=dayCycle.isNight,olha=Math.abs(wrap(paraP(L)+Math.PI-player.yaw))<.8;
    const mort=P.ini-n,fer=P.m.filter(e=>e.hp<e.maxHp*.5).length;const fg=V8.noFogo(),fogo=0;
    P.medo=(V8.tocha()?.34:0)+fogo+mort*.26+fer*.13+(olha?.07:0);P.garra=.14+.145*n+P.fome*.42+(noite?.14:0)+(inverno?.14:0)+.22*V8.cheiro()+(player.hp<player.maxHp*.35?.2:0);
    for(const e of P.m){e.ousa=inverno&&P.fome>.85&&V8.cheiro()>0;/* só a fome de inverno, com sangue no ar, atravessa a luz */if(e.ousa&&!e.ousaFogo&&fg&&!P.avisou){P.avisou=1;V8.som('alcateia',e.pos.x,e.pos.z,{v:.5,prio:3,legenda:'a fome venceu o medo do fogo'});}e.ousaFogo=e.ousa;}
    if(fg&&!L.ousaFogo&&(P.modo==='segue'||P.modo==='cerca')){P.modo='borda';P.fg=fg;P.t=28+R()*26;for(const e of P.m)e.at=null;V8.som('rosnado',L.pos.x,L.pos.z,{v:.5,prio:2,legenda:'a alcateia para na borda da luz'});}
    const nota=emCampo()&&(!seguro()||L.ousa)&&V8.furtivo.faro(L,V8.faro(P.modo==='segue'||P.modo==='cerca'?38:25,L),d);
    if(P.modo==='ronda'||P.modo==='come'||P.modo==='caca'){
      P.dorme=!noite&&dayCycle.hour>10&&dayCycle.hour<16&&P.fome<.7;
      if(nota){P.modo='segue';P.t=5+R()*5;P.ang=Math.atan2(L.pos.x-player.pos.x,L.pos.z-player.pos.z);if(d>15)V8.uiva(P,1);}
      else if(P.modo==='ronda'){if(hyp(P.rota[0]-L.pos.x,P.rota[1]-L.pos.z)<3||P.t<0){P.t=18+R()*20;const a=R()*TAU,r=P.dorme?3:8+R()*P.r;P.rota=[P.den[0]+Math.cos(a)*r,P.den[1]+Math.sin(a)*r];if(inSafe(...P.rota))P.rota=[...P.den];}
        if(P.fome>.45&&(P.cT=(P.cT||0)-dt)<0){P.cT=3;let b=null,bd=26;for(const e of enemies)if(e.prey&&!e.dead){const q=hyp(e.pos.x-L.pos.x,e.pos.z-L.pos.z);if(q<bd){bd=q;b=e;}}for(const c of V8.carcacas)if(!c.feita){const q=hyp(c.x-L.pos.x,c.z-L.pos.z);if(q<40){P.modo='come';P.alvo=[c.x,c.z];P.t=30;c.comida=(c.comida||0)+1;P.fome=Math.max(0,P.fome-.3);b=null;break;}}if(b){P.modo='caca';P.presa=b;P.t=16;}}}
      else if(P.t<0||P.modo==='caca'&&(!P.presa||P.presa.dead)){const c=P.modo==='caca'&&P.presa&&P.presa.dead?P.presa:null;if(c){P.alvo=[c.pos.x,c.pos.z];P.t=26;}P.modo=c?'come':'ronda';}/* a presa pode ter morrido por outra mão: sem o lugar dela, o quadro caía */
      if(P.modo==='ronda'&&(noite||dayCycle.hour>17.5||dayCycle.hour<7)&&(P.uT-=dt)<0){P.uT=180+R()*240;V8.uiva(P,0);}}
    else if(P.modo==='segue'){P.ang+=dt*.10*P.giro;P.raio=9;if(P.fala<0&&d<20){P.fala=5+R()*5;V8.som(R()<.6?'galho':'rosnado',L.pos.x,L.pos.z,{v:.5,prio:2,max:40,legenda:R()<.5?'algo acompanha você':null});}
      if(P.medo>P.garra||!emCampo())fuga(P);else if(P.t<0){if(P.garra>.52){P.modo='cerca';P.raio=8.5;P.tok=2.2;V8.som('alcateia',L.pos.x,L.pos.z,{v:.35,prio:2,rate:1.12,legenda:'a alcateia fecha o cerco'});V8.calaT=0;}else if(P.t<-14)P.modo='ronda';else if(d<7){avisa(L,'rosnado');fuga(P);}}
      if(!nota&&P.t<-6)P.modo='ronda';}
    else if(P.modo==='borda'){P.ang+=dt*.13*P.giro;if(P.fala<0){P.fala=4+R()*5;const e=P.m[R()*n|0];V8.som(R()<.7?'rosnado':'galho',e.pos.x,e.pos.z,{v:.4,ref:7,prio:1,rate:.85});}
      if(!emCampo())fuga(P);else if(P.t<0)fuga(P);else if(!fg){/* saiu da luz, ou a lenha acabou */P.modo=P.medo>P.garra?'segue':'cerca';P.raio=8;P.tok=1.6;P.t=6;}}
    else if(P.modo==='cerca'){P.ang+=dt*.34*P.giro;P.raio=Math.max(5.2,P.raio-dt*.22);const frac=player.healT>0||player.st<player.maxSt*.18||player.hurtT>.3;P.tok-=dt*(frac?2.6:1);
      if(P.fala<0){P.fala=1.8+R()*2;const e=P.m[R()*n|0];V8.som('rosnado',e.pos.x,e.pos.z,{v:.55,ref:7,prio:2,rate:.82+R()*.14});}
      if(P.tok<0&&!P.m.some(e=>e.at)){P.tok=(2.9-.28*n)*(.75+R()*.7);const ord=[...P.m].sort((a,b)=>{const f=e=>Math.abs(wrap(para({pos:player.pos},e.pos.x,e.pos.z)-player.yaw));return f(b)-f(a);}),e=R()<.75?ord[0]:ord[R()*n|0];
        if(R()<.32){e.at={f:'finta',t:1.3};avisa(e,'rosnado',{v:.6});}else{e.at={f:'prep',t:.66};avisa(e,'rosnado',{v:1,rate:.9});}}
      if(P.medo>P.garra||!emCampo()||seguro()&&!L.ousa||d>34)fuga(P);}
    else if(P.modo==='foge'){if(P.t<0&&d>22)P.modo='ronda';}}
  V8.alcateia=alcateia;
  function fuga(P){if(P.modo==='foge')return;P.modo='foge';P.t=34;for(const e of P.m)e.at=null;const L=P.m[0];if(L&&P.d<40)V8.som('gane',L.pos.x,L.pos.z,{v:.5,prio:1,rate:.8});}
  /* um uivo por vez no vale: 45 s de silêncio depois de qualquer um, coro só de matilha grande */
  let uivoUlt=-1e9;V8.uiva=(P,sinal)=>{const L=P.m[0];if(!L)return;const ag=performance.now();if(ag-uivoUlt<45000)return;uivoUlt=ag;P.uivaT=5;const d=pd(L);V8.som(sinal?'uivo':P.m.length>3?'alcateia':'uivo',L.pos.x,L.pos.z,{v:.6,ref:18,max:220,prio:1,rate:.96,legenda:d<150?(P.m.length>1?'uivos no '+rumo(L):'um uivo só, no '+rumo(L)):null});
    const o=V8.packs.find(q=>q!==P&&q.m.length);if(o&&!sinal&&R()<.35)setTimeout(()=>{const M=o.m[0];if(M){o.uivaT=4;V8.som('uivo',M.pos.x,M.pos.z,{v:.45,ref:18,max:220,prio:1,rate:.9});}},6000+R()*4000);};
  const rumo=e=>{const a=Math.atan2(e.pos.x-player.pos.x,-(e.pos.z-player.pos.z));return['norte','nordeste','leste','sudeste','sul','sudoeste','oeste','noroeste'][Math.round(((a+TAU)%TAU)/TAU*8)%8];};V8.rumo=rumo;

  /* ================= PRESAS ================= */
  function presa(e,dt){if(recua(e,dt))return;const d=pd(e),q=(e.pz=e.pz||{p:{}}).p,co=e.animal==='coelho';e.hurtT=Math.max(0,e.hurtT-dt);e.tm=(e.tm||0)-dt;e.pz.manca=e.hp<e.maxHp*.5?1:0;q.fareja=0;
    if(e.pz.manca&&(e.gota=(e.gota||0)-dt)<0){e.gota=.6;V8.pinga(e.pos.x,e.pos.z);e.hp-=.25;if(e.hp<=0){V8.morre(e);return;}}
    let am=emCampo()?d:99,ax=player.pos.x,az=player.pos.z;for(const P of V8.packs)if(P.presa===e&&P.modo==='caca'&&P.m[0]){const w=P.m[0],b=hyp(w.pos.x-e.pos.x,w.pos.z-e.pos.z);if(b<am){am=b;ax=w.pos.x;az=w.pos.z;}}
    const v=V8.faro(co?9:15,e);
    if(e.m!=='foge'&&(e.hurtT>0||am<v*.62)){e.m='foge';e.tm=3.5+R()*2;e.fa=Math.atan2(e.pos.x-ax,e.pos.z-az)+(R()-.5)*.9;V8.som(co?'pata':'galho',e.pos.x,e.pos.z,{v:.5,max:36});if(V8.revoada)V8.revoada(e.pos.x,e.pos.z,14);}
    if(e.m==='foge'){if(R()<dt*(co?2.2:.7))e.fa+=(R()-.5)*1.5;anda(e,e.pos.x+Math.sin(e.fa)*8,e.pos.z+Math.cos(e.fa)*8,co?6.6:8.2,co?9:5,dt,{manca:e.pz.manca,r:co?.2:.5});if(Math.abs(e.pos.x)>165||Math.abs(e.pos.z)>165||inSafe(e.pos.x+Math.sin(e.fa)*5,e.pos.z+Math.cos(e.fa)*5))e.fa+=Math.PI*.6;if(e.tm<0&&am>v){e.m='';e.home.set(e.pos.x,0,e.pos.z);}}
    else if(am<v){e.pz.alert=true;e.sp=0;vira(e,Math.atan2(ax-e.pos.x,az-e.pos.z),2.5,dt);e.m='alerta';}
    else{e.pz.alert=false;if(e.tm<0){e.tm=5+R()*9;const a=R()*TAU;e.ax=e.home.x+Math.cos(a)*9;e.az=e.home.z+Math.sin(a)*9;}if(hyp(e.ax-e.pos.x,e.az-e.pos.z)>1&&e.tm<6)anda(e,e.ax,e.az,co?1.1:1.3,2,dt,{r:co?.2:.5});else e.sp=0;}
    if(co)e.alt=Math.abs(Math.sin(t*(6+(e.sp||0))+e.home.x))*Math.min(.16,(e.sp||0)*.05);poe(e);}

  /* ================= JAVALI — carga em linha reta ================= */
  function javali(e,dt){if(recua(e,dt))return;const d=pd(e),q=(e.pz=e.pz||{p:{}}).p,furia=e.hp<e.maxHp*.5;e.hurtT=Math.max(0,e.hurtT-dt);e.tm=(e.tm||0)-dt;q.rosna=q.agacha=q.fareja=q.deita=q.raspa=q.fuca=q.rola=q.enrosca=q.sacode=0;e.pz.alert=false;e.pz.rabo=0;const v=V8.faro(11,e),perto=emCampo()&&!seguro()&&!V8.noFogo();if(perto)V8.furtivo.faro(e,v,d);
    if(e.hp<e.maxHp*.5&&(e.gota=(e.gota||0)-dt)<0){e.gota=.6;V8.pinga(e.pos.x,e.pos.z);}
    switch(e.m){
      case'aviso':vira(e,paraP(e),2.2,dt);q.rosna=1;q.agacha=.3;q.raspa=1;if((e.f2=(e.f2||0)-dt)<0){e.f2=.8;V8.som('porco',e.pos.x,e.pos.z,{v:.8,rate:.62,prio:2,ref:8});V8.poeira(e.pos.x,e.pos.z,5);}
        if(d>v*1.25||!perto)e.m='';else if(e.tm<0||d<4||furia&&e.tm<1.5){e.m='prep';e.tm=furia?.6:.85;avisa(e,'guincho',{rate:.6,legenda:'o javali abaixa a cabeça'});}break;
      case'prep':vira(e,paraP(e),3,dt);q.agacha=.7;q.rosna=1;if(e.tm<0){e.m='carga';e.tm=1.75;e.hitDone=false;e.yaw=paraP(e);e.sp=3;}break;
      case'carga':{e.yaw+=clamp(wrap(paraP(e)-e.yaw),-.5*dt,.5*dt);e.sp+=(10.5*V8.PRESSA-e.sp)*(1-Math.exp(-dt*3));q.rosna=.8;const ok=passo(e,e.sp,dt,{r:.6});if(R()<dt*14)V8.poeira(e.pos.x,e.pos.z,3);if((e.cs=(e.cs||0)-dt)<0){e.cs=.19;V8.som('casco',e.pos.x,e.pos.z,{v:.5,rate:1.15,prio:1});}
        if(!e.hitDone&&d<1.5&&Math.abs(wrap(paraP(e)-e.yaw))<.9){e.hitDone=true;V8.fere(e,e.dmg*1.35,{empurra:2.1,derruba:.7,tremor:.4,som:'queda'});}
        if(!ok&&e.sp>5){e.m='tonto';e.tm=2.1;e.sp=0;V8.som('queda',e.pos.x,e.pos.z,{v:.9});camShake=Math.max(camShake,d<12?.15:0);V8.poeira(e.pos.x,e.pos.z,10);}else if(e.tm<0){e.m='freia';e.tm=.9;}}break;
      case'freia':passo(e,e.sp*=Math.exp(-dt*3),dt);if(e.tm<0){e.m=perto&&d<16&&!(e.hp<e.maxHp*.22)?'aviso':'';e.tm=furia?.5:1.8;if(e.hp<e.maxHp*.22){e.m='foge';e.tm=8;}}break;
      case'tonto':e.sp=0;q.deita=.35;q.sacode=e.tm<.7?1:0;if(e.tm<0){e.m='aviso';e.tm=1;}break;
      case'foge':anda(e,e.pos.x*2-player.pos.x,e.pos.z*2-player.pos.z,6,4,dt,{manca:1});if(e.tm<0)e.m='';break;
      default:e.pz.pasta=0;if(perto&&(d<v*.7||e.hurtT>0)){e.m='aviso';e.tm=3.2;avisa(e,'porco',{rate:.55,legenda:'um grunhido grave, perto'});}
        else{if(e.tm<0){e.tm=6+R()*8;const a=R()*TAU;e.ax=e.home.x+Math.cos(a)*8;e.az=e.home.z+Math.sin(a)*8;if(d<40&&R()<.5)V8.som('porco',e.pos.x,e.pos.z,{v:.45,rate:.7});}if(hyp(e.ax-e.pos.x,e.az-e.pos.z)>1)anda(e,e.ax,e.az,1.1,2,dt);else{e.sp=0;V8.ocioJavali(e,q,dt,perto&&d<v*1.5);}}}
    poe(e);}
  /* ================= URSO — ergue-se antes de esmagar ================= */
  function urso(e,dt){if(recua(e,dt))return;const d=pd(e),q=(e.pz=e.pz||{p:{}}).p,perto=emCampo()&&!seguro()&&!V8.noFogo();e.hurtT=Math.max(0,e.hurtT-dt);e.tm=(e.tm||0)-dt;q.ergue=q.agacha=q.rosna=q.deita=q.fareja=0;e.pz.manca=e.hp<e.maxHp*.35?1:0;
    const pes=()=>{if(e.sp<.6||d>40)return;if((e.cs=(e.cs||0)-dt*e.sp)<0){e.cs=1.1;V8.som('queda',e.pos.x,e.pos.z,{v:.3,rate:.7,ref:6,max:45,prio:1});if(d<9)camShake=Math.max(camShake,.05);}};
    switch(e.m){
      case'aviso':vira(e,paraP(e),1.6,dt);q.ergue=1;if(e.tm<0){if(d>15||!perto||V8.tocha()&&e.hp===e.maxHp&&R()<.5){e.m='';e.calmo=14;}else{e.m='segue';e.tm=9;}}break;
      case'segue':anda(e,player.pos.x,player.pos.z,5.2,2.1,dt,{ac:2,r:.9});pes();q.rosna=.6;if(d<3.2){if(R()<.5){e.m='ergue';e.tm=1.15;avisa(e,'urso',{rate:.8,legenda:'o urso se ergue'});}else{e.m='prep';e.tm=.7;avisa(e,'urso',{rate:1.05});}}else if(e.tm<0||d>30||!perto){e.m='';e.calmo=8;}break;
      case'ergue':vira(e,paraP(e),1.2,dt);q.ergue=1;V8.marca(e.pos.x+Math.sin(e.yaw)*1.7,e.pos.z+Math.cos(e.yaw)*1.7,0,2.7,7,1-e.tm/1.15);if(e.tm<0){V8.som('queda',e.pos.x,e.pos.z,{v:1,rate:.6,prio:3});camShake=Math.max(camShake,.5);V8.poeira(e.pos.x+Math.sin(e.yaw)*1.8,e.pos.z+Math.cos(e.yaw)*1.8,22);if(hyp(player.pos.x-e.pos.x-Math.sin(e.yaw)*1.7,player.pos.z-e.pos.z-Math.cos(e.yaw)*1.7)<2.8)V8.fere(e,e.dmg*1.5,{empurra:1.6,derruba:.9,tremor:.6,som:'queda'});e.m='rec';e.tm=1.7;}break;
      case'prep':vira(e,paraP(e),2,dt);q.ergue=.35;q.rosna=1;if(e.tm<0){V8.som('rasga',e.pos.x,e.pos.z,{v:.8,prio:3});if(d<3.1&&Math.abs(wrap(paraP(e)-e.yaw))<1.15)V8.fere(e,e.dmg,{empurra:1.2,derruba:.45,som:'rasga',sangue:2});e.m='rec';e.tm=1.2;}break;
      case'rec':e.sp=0;q.agacha=.35;if(e.tm<0){e.m=e.hp<e.maxHp*.25?'foge':'segue';e.tm=9;}break;
      case'foge':anda(e,e.home.x,e.home.z,5,2,dt,{manca:1});if(hyp(e.home.x-e.pos.x,e.home.z-e.pos.z)<4||e.tm<-20)e.m='';break;
      default:e.calmo=(e.calmo||0)-dt;if(dayCycle.isNight&&hyp(e.home.x-e.pos.x,e.home.z-e.pos.z)<3&&d>14){q.deita=1;e.sp=0;break;}if(perto&&(e.hurtT>0||V8.furtivo.faro(e,V8.faro(12,e),d)&&e.calmo<0)){e.m='aviso';e.tm=2.4;avisa(e,'urso',{v:1,legenda:'respiração funda, pesada'});}
        else{if(e.tm<0){e.tm=9+R()*9;const a=R()*TAU;e.ax=e.home.x+Math.cos(a)*13;e.az=e.home.z+Math.sin(a)*13;}if(hyp(e.ax-e.pos.x,e.az-e.pos.z)>1.5){anda(e,e.ax,e.az,1.2,1.2,dt,{r:.9});pes();}else{e.sp=0;q.fareja=1;}}}
    poe(e);}
  V8.BR={lobo,cervo:presa,coelho:presa,javali,urso};/* cervo e coelho ganham costume próprio em 62c */V8.vida={anda,passo,poe,vira,recua,para,paraP,pd,wrap,emCampo,seguro,avisa};

  /* ================= CRIATURAS DA NÉVOA =================
     porte 0 teme luz, 1 irrita-se com ela, 2 vem por causa dela. */
  const NEV={
    contaOlhos:{nome:'O Conta-Olhos',porte:1,alc:3.9,vel:2.5,poder:'olhar',hp:190,dano:19},
    puxa:{nome:'O Que Puxa',porte:1,alc:4.4,vel:2.1,poder:'toque',hp:220,dano:15},
    sinos:{nome:'A Que Contou os Sinos',porte:2,alc:5.4,vel:1.9,poder:'chamado',hp:860,dano:30},
    raiz:{nome:'O Enterrado sem Sino',porte:0,alc:3.6,vel:.55,poder:'peso',hp:260,dano:20},
    cao:{nome:'O Cão que Voltou',porte:0,alc:1.4,vel:5.4,poder:'sangue',hp:130,dano:19}};V8.NEV=NEV;
  const voz={contaOlhos:['sussurro',.62],puxa:['folego',.55],sinos:['metal',.5],raiz:['metal',.82],cao:['folego',.8]};
  V8.px={peso:0,medo:0,laco:null,apagao:0,chamado:null};      // o que os poderes fazem ao corpo do jogador
  function nevoa(e,dt){const N=NEV[e.especie],d=pd(e),s=e.st||(e.st={}),luz=V8.tocha(),cao=e.especie==='cao';e.hurtT=Math.max(0,e.hurtT-dt);e.tm=(e.tm||0)-dt;e.pw=(e.pw??(5+R()*5))-dt;e.fl=(e.fl??2)-dt;
    for(const k of['arma','golpe','olha','puxa','canta'])s[k]=0;s.fere=e.hurtT>0?1:0;const q=cao?(e.pz=e.pz||{p:{}}).p:{};q.agacha=q.rosna=q.salto=q.fareja=0;if(cao){e.pz.pasta=0;q.sacode=q.enrosca=q.senta=0;e.pz.olha=null;}
    const ativo=started&&!player.dead&&player.zone===e.zone&&!(e.zone==='vila'&&seguro()),an=paraP(e),fim=(m,tt)=>{e.m=m;e.tm=tt;};
    if(d<24&&e.fl<0&&e.m!=='poder'){e.fl=6+R()*8;const[a,b]=voz[e.especie];V8.som(a,e.pos.x,e.pos.z,{v:.5,rate:b,ref:8,prio:1,max:46,legenda:R()<.4?{contaOlhos:'alguém conta baixinho',puxa:'ar entrando onde não há nariz',sinos:'metal rangendo dentro de carne',raiz:'madeira que geme como gente',cao:'fôlego de cão, sem cão'}[e.especie]:null});}
    if(!ativo){if(V8.px.laco===e)V8.solta();if(e.m&&e.m!=='habita'){fim('habita',3);}}
    switch(e.m||'habita'){
      case'habita':{/* não patrulha: está. Some quando ninguém olha e reaparece mais perto */
        s.olha=0;const v=V8.faro(N.porte===2&&luz?30:20,e);if(ativo&&(V8.furtivo.faro(e,v,d)||e.hurtT>0)){fim('testa',2.5+R()*3);e.testes=e.hurtT>0?0:e.boss?0:1+(R()*2|0);V8.saber(V8.chave(e),1);if(d>9)V8.som(R()<.5?'galho':'pata',e.pos.x,e.pos.z,{v:.5,rate:.7,prio:1});}
        else if(e.tm<0){e.tm=7+R()*9;const a=R()*TAU;e.ax=e.home.x+Math.cos(a)*6;e.az=e.home.z+Math.sin(a)*6;}else if(hyp(e.ax-e.pos.x,e.az-e.pos.z)>1&&e.especie!=='raiz')anda(e,e.ax,e.az,.7,1,dt);else if(cao){/* faz o que um cão faria, na hora errada */const u=Math.floor(t/7+e.home.x)%3;if(u===0)q.senta=1;else if(u===1)q.fareja=1;else q.enrosca=1;}}break;
      case'testa':{vira(e,an,2,dt);s.olha=.8;if(cao){q.senta=e.tm>1.2?1:0;e.pz.olha=Math.sin(t*.7)>.6?1.2:-.2;q.sacode=Math.sin(t*1.9+e.home.z)>.93?1:0;}if(e.hurtT>0)e.testes=0;if(e.tm<0||d<6){if(e.testes>0&&d>7&&e.especie!=='raiz'){e.testes--;const fora=Math.abs(V8.angTela(e.pos.x,e.pos.z))>.9,a=Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z)+(R()<.5?-1:1)*(.8+R()*.9),r=Math.max(9,d-3);
            V8.sopro(e.pos.x,e.pos.z,fora?6:16);const x=player.pos.x+Math.sin(a)*r,z=player.pos.z+Math.cos(a)*r;if(!(e.zone==='vila'&&inSafe(x,z))&&e.zone==='vila'){e.pos.x=x;e.pos.z=z;collide(e.pos,.9,e.zone);V8.sopro(e.pos.x,e.pos.z,12);}
            /* imita um som conhecido, errado por um detalhe */
            V8.som(R()<.5?'bell':'late',e.pos.x,e.pos.z,{v:.35,rate:R()<.5?.71:1.31,prio:2,legenda:R()<.5?'um sino — no tom errado':'um cão da vila, mas o latido termina antes'});fim('testa',2.2+R()*2.5);}
          else fim('cerca',0);}if(d>34)fim('habita',4);}break;
      case'cerca':{s.olha=1;const teme=N.porte===0&&luz&&!(e.hp<e.maxHp*.4),r=teme?7.5:N.alc-.6;
        if(teme&&(e.cl=(e.cl||0)-dt)<0){e.cl=6;flashPromptOnce('luzNevoa','Ele não passa da borda da luz.');}
        /* avança aos trancos: para, escuta, adianta demais */
        const pulso=cao?1:.35+1.3*Math.pow(Math.abs(Math.sin(t*1.15+e.home.x)),2);
        if(d>r+.5)anda(e,player.pos.x+Math.sin(an+1.6)*Math.min(3,d*.25),player.pos.z+Math.cos(an+1.6)*Math.min(3,d*.25),N.vel*pulso*(N.porte===1&&luz?1.12:1)*(e.hp<e.maxHp*.3?1.2:1),cao?5:1.9,dt,{r:e.boss?1.2:.7,ac:cao?5:2.4});else if(teme&&d<r-.6){vira(e,an,3,dt);passo(e,-2.2,dt);}else vira(e,an,2.4,dt);
        if(d>36||!ativo){fim('habita',4);break;}
        if(e.pw<0&&d<(N.poder==='toque'?10:N.poder==='olhar'?13:16)&&e.cool<=0&&!V8.px.dono){poder(e,N.poder);break;}
        e.cool-=0;if(d<N.alc+.2&&e.cool<=0&&!teme){const larga=!cao&&R()<(e.boss?.45:.25);e.gp=larga?'volta':'frente';fim('prep',cao?.6:(e.boss?1.05:.85)*(larga?1.2:1));avisa(e,cao?'mordeRosna':voz[e.especie][0],{rate:voz[e.especie][1]*1.25,v:1});}}break;
      case'prep':{const tot=cao?.6:(e.boss?1.05:.85)*(e.gp==='volta'?1.2:1);if(e.gp!=='volta')vira(e,an,e.tm>tot*.35?2.2:.3,dt);s.arma=1;s.olha=1;q.agacha=1;if(e.boss||e.gp==='volta')V8.marca(e.pos.x,e.pos.z,e.yaw,N.alc+.5,e.gp==='volta'?7:1.5,1-e.tm/tot);
        if(e.tm<0){fim('golpe',cao?.38:.24);e.hitDone=false;V8.som('chicote',e.pos.x,e.pos.z,{v:1,rate:e.boss?.55:.8,prio:3});e.yv=e.yaw;if(cao)e.sp=Math.max(6,d/.36);}}break;
      case'golpe':{s.golpe=1;q.salto=1;if(cao)passo(e,e.sp,dt);if(!e.hitDone&&(cao?d<1.4:e.tm<.12)){e.hitDone=true;if(cao||d<N.alc+.6&&(e.gp==='volta'||Math.abs(wrap(an-e.yaw))<.78))V8.fere(e,e.dmg,{empurra:e.boss?1.8:.7,derruba:e.boss?.7:.2,som:cao?'morde':'rasga'});if(!cao)V8.poeira(e.pos.x+Math.sin(e.yaw)*N.alc*.8,e.pos.z+Math.cos(e.yaw)*N.alc*.8,10);}if(e.tm<0){fim('rec',e.boss?1.5:1.15);e.cool=.5+R()*1.1;}}break;
      case'rec':s.golpe=.35;e.sp*=.9;q.agacha=.3;if(e.tm<0)fim('cerca',0);break;
      case'poder':usa(e,dt,s,d,an);break;
      case'recua':s.olha=.5;vira(e,an,2,dt);passo(e,-2.6,dt);if(e.tm<0)fim('cerca',0);break;}
    e.cool-=dt;if(e.boss&&ativo&&e.m&&e.m!=='habita')showBossBar(e);
    if(e.hurtT>.26&&e.m==='cerca'&&R()<.25&&!e.boss)fim('recua',.7);poe(e);}

  /* ---- poderes: sempre som e corpo antes; sempre há resposta ---- */
  function poder(e,qual){if(e.especie==='sinos'){qual=['chamado','apagao','peso'][(e.np=(e.np||0)+1)%3];if(qual==='apagao'&&!V8.tocha())qual='chamado';}
    e.q=qual;e.m='poder';e.f=0;V8.px.dono=e;e.tm={olhar:1.6,toque:1.05,chamado:1.2,apagao:1.5,peso:1.4,sangue:.1}[qual];V8.saber(V8.chave(e),2);
    const diz={olhar:['Os olhos param de vagar. Não encare.','folego',.5],toque:['O braço recua inteiro antes de vir.','chicote',.4],chamado:['Alguém chama o seu nome. A voz erra o fim.','sussurro',.8],apagao:['A chama encolhe antes do vento.','apaga',.6],peso:['O ar engrossa como água.','baleia',.6],sangue:['Ele sentiu o seu sangue.','folego',1.2]}[qual];
    V8.som(diz[1],e.pos.x,e.pos.z,{v:1,rate:diz[2],ref:12,prio:3,legenda:diz[0]});V8.ameacaDe(e.pos.x,e.pos.z);if(qual==='olhar')V8.calaT=1.9;}
  function solta(e,c){e.m='rec';e.tm=1.5;e.pw=c||11+R()*6;e.cool=1.4;if(V8.px.dono===e)V8.px.dono=null;}
  V8.solta=()=>{const e=V8.px.laco;V8.px.laco=null;V8.lacoVis(null);if(e&&e.m==='poder')solta(e);};
  function usa(e,dt,s,d,an){const X=V8.px;
    if(e.q==='olhar'){s.olha=1;vira(e,an,4,dt);const ve=Math.abs(V8.angTela(e.pos.x,e.pos.z))<.5&&d<15;V8.encara=ve?1-Math.max(0,e.tm)/1.6:0;if(e.tm<0){V8.encara=0;if(ve&&player.rollT<=0){X.medo=1.5;player.st*=.45;flashPrompt('Você encarou de volta. O corpo não obedece.');V8.calaT=1.2;e.m='cerca';e.cool=.2;e.pw=14;X.dono=null;}else{flashPrompt('Você desviou os olhos. Ele perde a conta.');e.hurtT=.3;solta(e);e.tm=2.4;V8.saber(V8.chave(e),3);}}}
    else if(e.q==='toque'){if(e.f===0){s.arma=1;s.puxa=.4;vira(e,an,e.tm>.35?3:.4,dt);V8.marca(e.pos.x+Math.sin(e.yaw)*5,e.pos.z+Math.cos(e.yaw)*5,e.yaw,5.5,.28,1-e.tm/1.05,1);
        if(e.tm<0){const hit=d<10.5&&Math.abs(wrap(an-e.yaw))<.22&&player.rollT<=0;V8.som('chicote',e.pos.x,e.pos.z,{v:1,rate:.7,prio:3});if(hit){e.f=1;e.tm=4.2;X.laco=e;X.forca=3;e.hp0=e.hp;V8.lacoVis(e);flashPrompt('Laçado — golpeie, acenda a tocha ou role.');V8.som('rasga',player.pos.x,player.pos.z,{v:.6,rate:.7,prio:3});}else solta(e,7);}}
      else{s.puxa=1;s.arma=.3;const alvo=e.zone==='vila'?hyp(e.pos.x,e.pos.z)<150:false,a=Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z);player.pos.x+=Math.sin(a)*2.3*dt;player.pos.z+=Math.cos(a)*2.3*dt;if(alvo){const o=Math.atan2(e.pos.x,e.pos.z);e.yaw+=wrap(an-e.yaw)*dt*3;e.pos.x+=Math.sin(o)*1.2*dt;e.pos.z+=Math.cos(o)*1.2*dt;}
        if(player.rollT>0&&!e.rolou){e.rolou=true;X.forca-=1;}if(player.rollT<=0)e.rolou=false;if(player.atkT>0&&!e.cortou){e.cortou=true;X.forca-=1.6;V8.sangra(player.pos.x,player.pos.z,1,1);}if(player.atkT<=0)e.cortou=false;if(V8.tocha())X.forca-=dt*1.4;
        if(X.forca<=0||e.hp<e.hp0-30||seguro()){flashPrompt('Você se soltou.');V8.saber(V8.chave(e),3);e.hurtT=.3;V8.solta();e.tm=2.2;}
        else if(d<2.2||e.tm<0){V8.solta();V8.fere(e,e.dmg*1.5,{derruba:.8,tremor:.5,sangue:2,som:'morde'});}}}
    else if(e.q==='chamado'){s.canta=1;vira(e,an,1,dt);if(e.f===0&&e.tm<0){e.f=1;e.tm=11;const a=an+Math.PI+(R()<.5?-1:1)*1.1,r=11;X.chamado=[player.pos.x+Math.sin(a)*r,player.pos.z+Math.cos(a)*r];e.sc=0;}
      else if(e.f===1){if((e.sc-=dt)<0){e.sc=2.7;const L=['sussurro','bell','cabra'];V8.som(L[e.sn=((e.sn||0)+1)%3],...X.chamado,{v:.9,rate:[1.15,.83,.6][e.sn],prio:3,ref:10,legenda:['— aqui. vem —','o sino da capela, fora do lugar','choro de criança que não respira'][e.sn]});}
        V8.lume(X.chamado[0],X.chamado[1],Math.min(1,11-e.tm));const c=hyp(player.pos.x-X.chamado[0],player.pos.z-X.chamado[1]);
        if(c<3.6){e.f=2;e.tm=1.15;flashPrompt('Não era ninguém.');V8.lume();V8.som('metal',...X.chamado,{v:1,rate:.7,prio:3});e.pos.x=X.chamado[0]+Math.sin(an)*2;e.pos.z=X.chamado[1]+Math.cos(an)*2;V8.sopro(e.pos.x,e.pos.z,26);}
        else if(e.tm<0){V8.lume();X.chamado=null;flashPrompt('Você não respondeu. A voz desiste.');V8.saber(V8.chave(e),3);solta(e,10);}}
      else if(e.f===2){s.arma=1;V8.marca(X.chamado[0],X.chamado[1],0,4.6,7,1-e.tm/1.15);if(e.tm<0){V8.som('queda',...X.chamado,{v:1,rate:.5,prio:3});V8.poeira(...X.chamado,30);camShake=.6;if(hyp(player.pos.x-X.chamado[0],player.pos.z-X.chamado[1])<4.7)V8.fere(e,e.dmg*1.5,{empurra:2.5,derruba:1,tremor:.7});X.chamado=null;solta(e,12);}}}
    else if(e.q==='apagao'){s.arma=.5;s.olha=1;vira(e,an,2,dt);X.apagao=Math.max(X.apagao,.4*(1-Math.max(0,e.tm)/1.5));if(e.tm<0){X.apagao=9;if(player.torchOn){player.torchOn=false;V8.som('apaga',player.pos.x,player.pos.z,{v:1,prio:3});flashPrompt('A chama morreu. T acende de novo — se der tempo.');}solta(e,13);e.tm=.6;}}
    else if(e.q==='peso'){s.canta=.5;vira(e,an,1,dt);if(e.f===0){V8.marca(e.pos.x,e.pos.z,0,8.5,7,1-e.tm/1.4);if(e.tm<0){e.f=1;e.tm=7;e.zx=e.pos.x;e.zz=e.pos.z;V8.sopro(e.pos.x,e.pos.z,30);}}
      else{V8.marca(e.zx,e.zz,0,8.5,7,.85);const den=hyp(player.pos.x-e.zx,player.pos.z-e.zz)<8.5&&!(V8.sinoT>0);X.peso=den?1:X.peso;if(den){player.st=Math.max(0,player.st-dt*9);if((e.sc=(e.sc||0)-dt)<0){e.sc=1.6;V8.som('folego',player.pos.x,player.pos.z,{v:.5,rate:1.2,prio:1});}if(d<N_(e).alc&&e.cool<=0){e.m='prep';e.tm=.85;e.gp='frente';X.dono=null;e.pw=12;return;}}if(e.tm<0||V8.sinoT>0)solta(e,12);}}
    else{/* sangue chamado: fareja de longe, vem em linha */if(V8.cheiro()){e.m='cerca';e.sp=6;e.cool=0;}else e.m='cerca';e.pw=9;X.dono=null;}}
  const N_=e=>NEV[e.especie];
  V8.nevoaBrain=nevoa;

  /* efeitos no corpo do jogador, aplicados depois do passo */
  V8.tickPoderes=function(dt){const X=V8.px;X.medo=Math.max(0,X.medo-dt);X.peso=Math.max(0,X.peso-dt*2.2);X.apagao=Math.max(0,X.apagao-dt);V8.sinoT=Math.max(0,(V8.sinoT||0)-dt);
    let k=1;if(X.medo>0)k=.06;else if(X.peso>0)k=1-.5*Math.min(1,X.peso);if(X.laco)k=Math.min(k,.55);if(V8.carga)k*=.68;
    if(k<1&&player.rollT<=0){player.pos.x-=player.vel.x*dt*(1-k);player.pos.z-=player.vel.z*dt*(1-k);}if(X.medo>0){player.atkT=0;player.blocking=false;}
    if(X.dono&&(X.dono.dead||X.dono.gone||X.dono.m!=='poder')){X.dono=null;X.chamado=null;V8.lume();}if(X.laco&&(X.laco.dead||player.dead))V8.solta();
    V8.escuro=1-.86*ss(0,1.2,X.apagao);};
}
