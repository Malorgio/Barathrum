/* ---------- V8.89zzz — ESTADOS DO CORPO ----------
   Pedido de 28/12/2026: cada estado com o efeito escrito na ficha (C); menos vezes, e sentidos de verdade; calor em bioma extremo.
   Uma lista só: V8.estados.agora(). O HUD mostra os sinais, a ficha diz o que cada um faz, e as contas abaixo cumprem o que está escrito.
   Quem mudar um número aqui muda o texto junto. */
estados:{
  const O=V8.oficio,A=V8.apuro;if(!V8.hud||!O||!A){console.warn('estados sem base');break estados;}
  const {clamp,ss}=V8,H=Math.hypot,hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */,falta=d=>{const h=Math.max(1,Math.round((d-hoje())*24));return h>=24?Math.round(h/24)+(Math.round(h/24)===1?' dia':' dias'):h+(h===1?' hora':' horas');};
  if(!Number.isFinite(player.calor))player.calor=0;

  /* ================= CALOR ================= dunas, deserto rochoso e planície da cinza. Sobe com sol, corrida e roupa quente; sombra, água e noite tiram */
  const REL=V8.relevo,C=V8.camada||{};let tq=0,sol=0,sede0=null;
  const forca=()=>{if(player.zone!=='vila'||!REL)return 0;const x=player.pos.x,z=player.pos.z,q=n=>REL.peso(n,x,z)||0,h=dayCycle.hour,alto=Math.max(0,Math.min(1,(h-8)/2,(18.5-h)/2)),t=player.terrain||{};
    const cinza=q('cinza')*.38/* o chão da cinza é quente até de noite */,s=alto*Math.min(1,q('areia')+q('seco')*.7+q('cinza')*.35)*(1-Math.min(1,(weather.cur.rainAmt||0)*3));return t.water||t.shelter?0:Math.min(1,s+cinza);};
  const calor=dt=>{if((tq-=dt)<0){tq=.5;sol=forca();}const v=H(player.vel.x,player.vel.z),monta=V8.montado&&V8.montado();
    if(sede0!==null&&player.thirst-sede0>8)player.calor=Math.max(0,player.calor-38);sede0=player.thirst;
    const sobe=sol>.12?sol*(.20+.34*(C.abafa?Math.min(1.4,C.abafa()):0)+(v>5&&!monta?.20:0)):0,desce=(player.wet>30?2.4:0)+(sol<.12?.8:0)+(player.terrain&&player.terrain.shelter?.7:0)+(player.cold>45?.8:0);
    player.calor=clamp(player.calor+(sobe-desce)*dt,0,100);
    if(player.calor>50){player.thirst=Math.max(0,player.thirst-dt*.07);player.cold=Math.max(0,player.cold-dt*.6);}
    if(player.calor>85&&player.hp>player.maxHp*.35)player.hp-=dt*.6;};

  /* ================= A LISTA ================= k, nome, grave, o que faz, o que resolve. O sinal só acende quando o efeito já vale */
  const DO={febre:['Febre da névoa','Sede e cansaço chegam mais depressa. Você anda 10% mais devagar.','Chá de amarga'],infeccao:['Ferida infeccionada','A vida escorre aos poucos. Você anda 10% mais devagar.','Pano-verde'],pantano:['Mal do pântano','A fome dobra. Você anda 10% mais devagar.','Caldo de salsa'],tosse:['Tosse','O fôlego se gasta sozinho. Você anda 10% mais devagar.','Chá de fecha-cedo']};
  const V=O.NOMEV||{},agora=()=>{const p=player,L=[],p_=(k,nome,grave,fx,cura)=>L.push({k,nome,grave:!!grave,fx,cura});
    if(p.bleed>0)p_('sangrando','Sangrando',1,'Perde vida a cada instante. O cheiro chama feras.','Curativo');
    if(A.E.ven>0)p_('envenenado','Envenenado',1,'Perde vida até quase o fim.','O antídoto de '+(V[A.E.tipo]||'veneno'));
    if(A.quebrado())p_('quebrado','Osso quebrado',1,A.E.tala?'Você anda 18% mais devagar e não corre.':'Você anda na metade do passo e não corre.',A.E.tala?'Solda em '+falta(A.E.osso):'Tala');
    if(p.calor>85)p_('calor','Insolação',1,'Perde vida, a sede corre e o passo cai 15%.','Água, sombra ou roupa leve');
    else if(p.calor>50)p_('calor','Com calor',0,'A sede corre e o fôlego volta pela metade.','Água, sombra ou roupa leve');
    if(p.cold>82)p_('gelando','Gelando',1,'O fôlego se esvai e não passa de 60%. O passo cai 14%.','Fogo');else if(p.cold>62)p_('gelando','Com frio',0,'O passo cai 14% e o fôlego volta mais devagar.','Fogo, roupa quente ou tocha');
    if(p.thirst<6)p_('sede','Sede extrema',1,'O fôlego volta pela metade; no fim, a vida se perde.','Água');else if(p.thirst<20)p_('sede','Com sede',0,'O fôlego volta 40% mais devagar.','Água');
    if(p.hunger<6)p_('faminto','Fome extrema',1,'Seus golpes perdem 20% da força e o fôlego se gasta.','Comida');else if(p.hunger<20)p_('faminto','Com fome',0,'O passo cai 12% e os golpes perdem 10% da força.','Comida');
    for(const d of p.diseases||[]){const q=DO[d.id];if(q)p_('doente',q[0],0,q[1],q[2]);}
    if(p.fatigue>85)p_('exausto','Exausto',0,'O fôlego se gasta sozinho e volta pela metade.','Descanso numa fogueira');
    if(p.wet>40)p_('molhado','Molhado',0,'O frio chega em dobro e a roupa pesa. O calor passa.','Fogo ou roupa seca');
    if(O.imundo())p_('imundo','Imundo',0,'Tudo custa mais caro e as feras sentem você de longe.','Banho em água limpa');
    if(V8.agachado)p_('furtivo','Furtivo',0,'Metade do passo. Quase ninguém ouve.','');
    return L;};
  /* fôlego que volta e força do golpe: o que está escrito acima, em número */
  const volta=()=>{const p=player;let f=1;if(p.calor>50)f*=.5;if(p.cold>62)f*=.75;if(p.thirst<6)f*=.5;else if(p.thirst<20)f*=.6;if(p.fatigue>85)f*=.5;return Math.max(.2,f);};
  let sA=null;{const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);const s=player.st;if(sA!==null&&player.atkT<=0&&player.rollT<=0){const d=s-sA;if(d>0&&d<dt*40)player.st=s-d*(1-volta());}sA=player.st;};}
  {const o=damageEnemy;damageEnemy=function(e,d,...r){const h=player.hunger;return o.call(this,e,h<20&&d>1?d*(h<6?.8:.9):d,...r);};}
  {const o=survivalMul;survivalMul=function(){return o()*(player.calor>85?.85:1);};}
  {const o=updateSurvival;updateSurvival=function(dt){o(dt);if(!started||player.dead)return;calor(dt);};}
  {const o=V8.saveExtra;V8.saveExtra=()=>({...o(),calor:Math.round(player.calor)});const a=V8.applyExtra;V8.applyExtra=v=>{a(v);player.calor=clamp(+(v&&v.calor)||0,0,100);sede0=null;sA=null;};}

  /* ================= SENTIR ================= a beira da vista muda: branca no frio, âmbar no calor, verde no veneno. O centro fica livre */
  const css=document.createElement('style');css.textContent=`
  .v8sente{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity 1.4s}
  #v8sFrio{background:radial-gradient(ellipse 62% 66% at 50% 48%,transparent 62%,rgba(196,214,228,.20) 88%,rgba(214,228,238,.42) 112%)}
  #v8sCalor{background:radial-gradient(ellipse 60% 64% at 50% 48%,transparent 56%,rgba(214,150,70,.16) 86%,rgba(226,140,50,.34) 112%);animation:v8calor 3.4s ease-in-out infinite}@keyframes v8calor{50%{transform:scale(1.035)}}
  #v8sVen{background:radial-gradient(ellipse 60% 64% at 50% 48%,transparent 58%,rgba(80,112,40,.22) 88%,rgba(60,92,26,.46) 112%);animation:v8calor 1.7s ease-in-out infinite}
  body.v8tela .v8sente,body:not(.playing) .v8sente{opacity:0!important}
  .fc.es .lt{height:56px}.fc.es .lt b{top:2px;font-size:19px}.fc.es .lt small{top:26px;font-size:14px}.fc.es .lt .ba{top:22px}.fc.es .lt .v{top:7px;font-size:30px}
  .fc .eb{left:0;width:384px}.fc .eb>div{position:absolute;left:0;right:0}.fc .lz{--q:44px;position:absolute;left:0;top:0;width:var(--q);height:var(--q)}.fc .lz b{position:absolute;display:block;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}.fc .lz>b{inset:0;background:linear-gradient(135deg,#f0d9a0,#8c6d3a 35%,#4d3a1f 60%,#c9a562)}.fc .lz>b>b{inset:1.5px;background:#0b0a09}.fc .lz>b>b>b{inset:1px;background-size:100% 100%;filter:brightness(1.55) contrast(1.05) saturate(1.12)}.fc .eb b.n{position:absolute;left:56px;top:0;font-weight:400;font-size:17px;line-height:20px;color:#e4d9c0;white-space:nowrap}.fc .eb .gr b.n{color:#e8a184}
  .fc .eb em{position:absolute;right:0;top:2px;font-style:normal;font-size:13.5px;line-height:18px;color:#a9c98a;white-space:nowrap}.fc .eb small{position:absolute;left:56px;right:0;top:20px;font-size:14px;line-height:17px;color:#b2a68c}
  .fc .eb.mt4 small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}.fc .eb.mt4 .lz{--q:32px;top:2px}.fc .eb.mt4 b.n,.fc .eb.mt4 small{left:42px}.fc .eb.mt4 b.n{font-size:15.5px}
  `;document.head.appendChild(css);
  const mk=id=>{const e=document.createElement('div');e.id=id;e.className='v8sente';document.body.appendChild(e);return e;},FR=mk('v8sFrio'),CA=mk('v8sCalor'),VE=mk('v8sVen'),op=(e,v)=>{v=v<.02?0:+v.toFixed(2);if(e.v!==v){e.v=v;e.style.opacity=v;}};
  setInterval(()=>{if(!started)return;const p=player,d=p.dead?0:1;op(FR,d*ss(58,95,p.cold));op(CA,d*ss(45,92,p.calor));op(VE,d*(A.E.ven>0?.85:0));},400);

  /* ================= NA FICHA ================= os atributos ficam um pouco mais juntos e o corpo fala embaixo deles */
  const ficha=()=>{const f=document.querySelector('#specialBox .fc');if(!f||f.classList.contains('az'))return;const co=f.querySelector('.co');if(!co||co.querySelector('.eb'))return;f.classList.add('es');co.querySelectorAll('.lt').forEach((e,i)=>{e.style.top=(34+i*58)+'px';});const av=f.querySelector('.av');if(av)av.remove();
    const L=agora().sort((a,b)=>b.grave-a.grave),n=L.length,h=n>4?Math.min(43,Math.floor(224/n)):54;
    let t='<div class="cb" style="top:512px"><span>Estados</span><i>'+(n?'o que o corpo sente agora':'')+'</i></div>';
    if(player.rested>0&&n<5)L.push({k:'',nome:'Descansado',fx:'Você anda 5% mais depressa.',cura:'',bom:1});
    t+=L.length?'<div class="eb'+(n>4?' mt4':'')+'" style="top:548px;height:236px">'+L.map((e,i)=>'<div class="'+(e.grave?'gr':'')+'" style="top:'+i*h+'px">'+(e.k?V8.hud.los(e.k):'')+'<b class="n"'+(e.k?'':' style="left:0"')+'>'+e.nome+'</b>'+(e.cura?'<em>'+e.cura+'</em>':'')+'<small'+(e.k?'':' style="left:0"')+'>'+e.fx+'</small></div>').join('')+'</div>':'<div class="no" style="top:550px;text-align:left">Corpo inteiro. Nada pesa em você.</div>';
    co.insertAdjacentHTML('beforeend',t);};
  const cx=document.getElementById('specialBox');if(cx)new MutationObserver(ficha).observe(cx,{childList:true});
  V8.estados={agora,volta,forca,ficha};
}
