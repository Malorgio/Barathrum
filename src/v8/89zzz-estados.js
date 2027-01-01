/* ---------- V8.89zzz — ESTADOS DO CORPO ----------
   Pedido de 28/12/2026: cada estado com o efeito escrito na ficha (C); menos vezes, e sentidos de verdade; calor em bioma extremo.
   Uma lista só: V8.estados.agora(). A ficha diz a fase e o que cada um faz, e as contas abaixo cumprem o que está escrito.
   Desde 31/12 a HUD não mostra sinal nenhum: frio, água e sujeira, fome, sede e doença têm três fases, e V8.estados.corpo() diz a de cada um
   para a ficha, a tela e o som (89zzzz-corpo-na-tela.js, docs/EFEITOS-DO-CORPO.md). A regra não mudou: a fase 1 só avisa, a 2 e a 3 são os limites que já valiam.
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

  /* ================= AS CINCO COISAS QUE O CORPO SENTE =================
     Cada uma com três fases. LIM: onde cada fase começa, contado de 0 (nada) a 100 (o pior). A fase 2 e a 3 são os limites em que o efeito já valia.
     tela: o mesmo em número contínuo, de 0 a 3, para a imagem crescer sem degrau. */
  const LIM={frio:[45,62,82],falta:[68,80,94]/* fome e sede: abaixo de 32, 20 e 6 */,agua:[15,40],lama:25,doenca:[240,540]/* segundos de jogo sem tratar */,ferro:[50,75,99.9]/* quanto a armadura do corpo já perdeu; a proteção cai nos mesmos 75 e 100 de armorEff() */},FASE=['','Inicial','Moderada','Crítica'];
  const fase=(v,l)=>v>l[2]?3:v>l[1]?2:v>l[0]?1:0,grau=(v,l)=>{const f=fase(v,l);return f?f-.65+(f<3?(v-l[f-1])/(l[f]-l[f-1]):.65*(v-l[2])/(100-l[2])):0;};
  /* a armadura que se gasta: era uma barra na HUD, virou estado em 31/12. Trapo não protege nada, então não conta */
  const ferro=()=>{const id=player.armor,a=ARMORS[id];if(!a||!(a.prot>0))return{id,v:0,metal:false};const m=armorMaxDur(id);return{id,v:clamp(100-(armorDur[id]??m)/m*100,0,100),metal:a.metal>=.5,leve:a.weight==='leve',nome:a.name};};
  const corpo=()=>{const p=player,ar=ferro(),falta1=100-p.hunger,falta2=100-p.thirst,w=p.wet||0,sj=O.suj||0,lim=O.limite(),mo=w>LIM.agua[1],im=O.imundo(),D=p.diseases||[],t=D.reduce((a,d)=>Math.max(a,d.t||0),0),dois=D.length>1?1:0,ld=LIM.doenca;
    const fd=D.length?Math.min(3,(t>ld[1]?3:t>ld[0]?2:1)+dois):0,junto=mo&&im?.65:0;
    return{frio:fase(p.cold,LIM.frio),agua:mo&&im?3:mo||im?2:w>LIM.agua[0]||sj>=LIM.lama?1:0,fome:fase(falta1,LIM.falta),sede:fase(falta2,LIM.falta),doenca:fd,ferro:fase(ar.v,LIM.ferro),armadura:ar,molhado:mo,imundo:im,
      tela:{frio:grau(p.cold,LIM.frio),fome:grau(falta1,LIM.falta),sede:grau(falta2,LIM.falta),ferro:grau(ar.v,LIM.ferro),
        agua:w>LIM.agua[0]?Math.min(3,(mo?1.35+(w-LIM.agua[1])/(100-LIM.agua[1]):.35+(w-LIM.agua[0])/(LIM.agua[1]-LIM.agua[0]))+junto):0,
        lama:sj>=LIM.lama?Math.min(3,(im?1.35+(sj-lim)/Math.max(1,100-lim):.35+(sj-LIM.lama)/(lim-LIM.lama))+junto):0,
        doenca:D.length?Math.min(3,(t>ld[1]?2.35+Math.min(.65,(t-ld[1])/400):t>ld[0]?1.35+(t-ld[0])/(ld[1]-ld[0]):.35+t/ld[0])+dois):0}};};
  /* há quanto tempo cada doença está no corpo; as do save antigo recomeçam do zero */
  {const o=updateSurvival;updateSurvival=function(dt){o(dt);if(!started||player.dead)return;for(const d of player.diseases||[])d.t=(d.t||0)+dt;};
    const se=V8.saveExtra;V8.saveExtra=()=>({...se(),doencaT:Object.fromEntries((player.diseases||[]).map(d=>[d.id,Math.round(d.t||0)]))});const ax=V8.applyExtra;V8.applyExtra=v=>{ax(v);const q=v&&v.doencaT||{};for(const d of player.diseases||[])d.t=Number.isFinite(+q[d.id])?clamp(+q[d.id],0,1e5):0;};}

  /* ================= A LISTA ================= k, nome, grave, o que faz, o que resolve, fase (só nas cinco), o que faz em poucas palavras */
  const DO={febre:['Febre da névoa','Sede e cansaço chegam mais depressa.','Infusão de branca-de-cova','sede e cansaço correm'],infeccao:['Ferida infeccionada','A vida escorre aos poucos.','Pano-verde','a vida escorre'],pantano:['Mal do pântano','A fome dobra.','Caldo de salsa','a fome dobra'],tosse:['Tosse do cemitério','O fôlego se gasta sozinho.','Chá de fecha-cedo','o fôlego se gasta']};
  const SO='Ainda não pesa no corpo. Só fica mais difícil convencer alguém.';
  const V=O.NOMEV||{},agora=()=>{const p=player,L=[],p_=(k,nome,grave,fx,cura,f,c)=>L.push({k,nome,grave:!!grave,fx,cura,fase:f||0,sev:FASE[f||0],curto:c||fx}),B=corpo();
    if(p.bleed>0)p_('sangrando','Sangrando',1,'Perde vida a cada instante. O cheiro chama feras.','Curativo');
    if(A.E.ven>0)p_('envenenado','Envenenado',1,'Perde vida até quase o fim.','O antídoto de '+(V[A.E.tipo]||'veneno'));
    if(A.quebrado())p_('quebrado','Osso quebrado',1,A.E.tala?'Você anda 18% mais devagar e não corre.':'Você anda na metade do passo e não corre.',A.E.tala?'Solda em '+falta(A.E.osso):'Tala');
    if(p.calor>85)p_('calor','Insolação',1,'Perde vida, a sede corre e o passo cai 15%.','Água, sombra ou roupa leve');
    else if(p.calor>50)p_('calor','Com calor',0,'A sede corre e o fôlego volta pela metade.','Água, sombra ou roupa leve');
    if(B.frio)p_('gelando','Frio',B.frio>2,['',SO,'Passo e golpes caem 14%. O fôlego volta 25% mais devagar.','O fôlego se esvai e não passa de 60%. Passo e golpes caem 14%.'][B.frio],'Fogo, roupa quente ou tocha',B.frio,['','ainda não pesa','passo e golpes −14%, fôlego −25%','fôlego até 60%, passo e golpes −14%'][B.frio]);
    if(B.agua){const m='O frio chega em dobro e a roupa pesa.',i='Tudo custa mais caro e as feras sentem você de longe.';p_(B.imundo&&!B.molhado?'imundo':'molhado','Água e sujeira',B.agua>2,B.agua<2?'Respingo e poeira. Ainda não pesa no corpo.':B.agua>2?'Frio em dobro, roupa pesada, tudo mais caro e feras atentas ao cheiro.':B.molhado?m:i,B.agua<2?'Fogo seca, água limpa lava':B.agua>2?'Banho, depois fogo':B.molhado?'Fogo ou roupa seca':'Banho em água limpa',B.agua,B.agua<2?'ainda não pesa':[B.molhado?'frio em dobro, roupa pesa':'',B.imundo?'preço sobe, feras sentem':''].filter(Boolean).join(', '));}
    if(B.fome)p_('faminto','Fome',B.fome>2,['',SO,'O passo cai 12% e os golpes perdem 20% da força.','O passo cai 12% e os golpes perdem 30%. No zero, o fôlego se gasta sozinho.'][B.fome],'Comida',B.fome,['','ainda não pesa','passo −12%, golpes −20%','passo −12%, golpes −30%'][B.fome]);
    if(B.sede)p_('sede','Sede',B.sede>2,['',SO,'O fôlego volta 40% mais devagar. Passo e golpes caem 10%.','O fôlego volta pela metade. Passo e golpes caem 10%. No zero, a vida se perde.'][B.sede],'Água',B.sede,['','ainda não pesa','fôlego −40%, passo e golpes −10%','fôlego −50%, passo e golpes −10%'][B.sede]);
    for(const d of p.diseases||[]){const q=DO[d.id];if(q)p_('doente',q[0],B.doenca>2,q[1]+' Passo e golpes caem 10%.',q[2],B.doenca,q[3]+', passo −10%');}
    if(B.ferro){const a=B.armadura,q=a.metal?['','Amassada e riscada. Ainda segura o golpe inteiro.','Chapa frouxa e trincada. Segura 40% menos do golpe.','Quebrou. Segura menos de um terço do golpe.']:['','O couro ressecou. Ainda segura o golpe inteiro.','Costura aberta. Segura 40% menos do golpe.','Rasgou. Segura menos de um terço do golpe.'];
      p_('armadura','Armadura danificada',B.ferro>2,q[B.ferro],a.metal?'Ferreiro ou martelo de reparo':a.leve?'Agulha e linha, remendo ou ferreiro':'Ferreiro',B.ferro,['','ainda segura inteira','proteção −40%','proteção −70%'][B.ferro]);}
    if(p.fatigue>85)p_('exausto','Exausto',0,'O fôlego se gasta sozinho e volta pela metade.','Descanso numa fogueira');
    if(V8.agachado)p_('furtivo','Furtivo',0,'Metade do passo. Você faz menos barulho, é visto de mais perto, e o primeiro golpe em quem não notou fere mais.','');
    return L;};
  /* fôlego que volta e força do golpe: o que está escrito acima, em número */
  const volta=()=>{const p=player;let f=1;if(p.calor>50)f*=.5;if(p.cold>62)f*=.75;if(p.thirst<6)f*=.5;else if(p.thirst<20)f*=.6;if(p.fatigue>85)f*=.5;return Math.max(.2,f);};
  let sA=null;{const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);const s=player.st;if(sA!==null&&player.atkT<=0&&player.rollT<=0){const d=s-sA;if(d>0&&d<dt*40)player.st=s-d*(1-volta());}sA=player.st;};}
  {const o=damageEnemy;damageEnemy=function(e,d,...r){const h=player.hunger;return o.call(this,e,h<20&&d>1?d*(h<6?.8:.9):d,...r);};}
  {const o=survivalMul;survivalMul=function(){return o()*(player.calor>85?.85:1);};}
  {const o=updateSurvival;updateSurvival=function(dt){o(dt);if(!started||player.dead)return;calor(dt);};}
  {const o=V8.saveExtra;V8.saveExtra=()=>({...o(),calor:Math.round(player.calor)});const a=V8.applyExtra;V8.applyExtra=v=>{a(v);player.calor=clamp(+(v&&v.calor)||0,0,100);sede0=null;sA=null;};}

  /* ================= SENTIR ================= a beira da vista muda: âmbar no calor, verde no veneno. O centro fica livre. O frio saiu daqui em 31/12: agora é gelo de verdade, em 89zzzz-corpo-na-tela.js */
  const css=document.createElement('style');css.textContent=`
  .v8sente{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity 1.4s}
  #v8sCalor{background:radial-gradient(ellipse 60% 64% at 50% 48%,transparent 56%,rgba(214,150,70,.16) 86%,rgba(226,140,50,.34) 112%);animation:v8calor 3.4s ease-in-out infinite}@keyframes v8calor{50%{transform:scale(1.035)}}
  #v8sVen{background:radial-gradient(ellipse 60% 64% at 50% 48%,transparent 58%,rgba(80,112,40,.22) 88%,rgba(60,92,26,.46) 112%);animation:v8calor 1.7s ease-in-out infinite}
  body.v8tela .v8sente,body:not(.playing) .v8sente{opacity:0!important}
  .fc.es .lt{height:56px}.fc.es .lt b{top:2px;font-size:19px}.fc.es .lt small{top:26px;font-size:14px}.fc.es .lt .ba{top:22px}.fc.es .lt .v{top:7px;font-size:30px}
  .fc .eb{left:0;width:384px}.fc .eb>div{position:absolute;left:0;right:0}.fc .lz{--q:44px;position:absolute;left:0;top:0;width:var(--q);height:var(--q)}.fc .lz b{position:absolute;display:block;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}.fc .lz>b{inset:0;background:linear-gradient(135deg,#f0d9a0,#8c6d3a 35%,#4d3a1f 60%,#c9a562)}.fc .lz>b>b{inset:1.5px;background:#0b0a09}.fc .lz>b>b>b{inset:1px;background-size:100% 100%;filter:brightness(1.55) contrast(1.05) saturate(1.12)}.fc .eb b.n{position:absolute;left:56px;top:0;font-weight:400;font-size:17px;line-height:20px;color:#e4d9c0;white-space:nowrap}.fc .eb .gr b.n{color:#e8a184}
body #special .fc .eb small{position:absolute;left:56px;right:0;top:20px;font:400 14px/17px Alegreya Sans,sans-serif!important;color:#b2a68c;margin:0!important}body #special .fc .eb small i{font-style:normal;color:#a9c98a}
  .fc.ap .lt{height:38px!important}.fc.ap .lt small{display:none!important}.fc.ap .lt b{top:6px!important}.fc.ap .lt .ba{top:14px!important}.fc.ap .lt .v{top:0!important;font-size:27px!important}
  .fc .eb em.sv{position:absolute;right:0;top:1px;font-style:normal;font-size:14px;line-height:19px;color:#cbc2b0;white-space:nowrap;display:flex;align-items:center;gap:4px}.fc .eb em.sv u{width:7px;height:7px;transform:rotate(45deg);box-shadow:inset 0 0 0 1px rgba(205,191,159,.45)}.fc .eb em.sv u:nth-child(3){margin-right:6px}
  .fc .eb .s1 u:nth-child(1),.fc .eb .s2 u:nth-child(-n+2),.fc .eb .s3 u{background:#d3b06c;box-shadow:none!important}.fc .eb em.s2{color:#e8d2a0}.fc .eb em.s3{color:#e8a184}.fc .eb .s3 u{background:#c4512f!important}
  .fc .eb.mt4 .lz{--q:38px;top:2px}.fc .eb.mt4 b.n,body #special .fc .eb.mt4 small{left:48px}.fc .eb.mt4 b.n{font-size:16px;line-height:18px}body #special .fc .eb.mt4 small{top:18px;font:400 13.5px/14px Alegreya Sans,sans-serif!important}
  .fc .eb.mt5 .lz{--q:30px;top:2px}.fc .eb.mt5 b.n,body #special .fc .eb.mt5 small{left:40px}.fc .eb.mt5 b.n{font-size:15.5px;line-height:18px}body #special .fc .eb.mt5 small{top:18px;font:400 13.5px/15px Alegreya Sans,sans-serif!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  `;document.head.appendChild(css);
  const mk=id=>{const e=document.createElement('div');e.id=id;e.className='v8sente';document.body.appendChild(e);return e;},CA=mk('v8sCalor'),VE=mk('v8sVen'),op=(e,v)=>{v=v<.02?0:+v.toFixed(2);if(e.v!==v){e.v=v;e.style.opacity=v;}};
  /* com o corpo já na tela, veneno e calor recuam até um terço: a beira é uma só (01/01/2027). beira() diz quanto dela os dois já tomam */
  setInterval(()=>{if(!started)return;const p=player,d=p.dead?0:1,T=corpo().tela,cede=1-.35*Math.min(1,Math.max(...Object.values(T))/1.5),ve=A.E.ven>0;op(CA,d*ss(45,92,p.calor)*(1-.35*Math.min(2,T.sede))/* a sede já deixa a vista âmbar: as duas não somam */*cede*(ve?.6:1));op(VE,ve?d*.85*cede:0);},400);
  const beira=()=>(CA.v||0)+(VE.v||0);

  /* ================= NA FICHA ================= o corpo fala num bloco só, que não sabe o que há em volta.
     V8.estados.bloco(topo, altura) devolve título e lista prontos; quem redesenhar a ficha chama isto onde quiser, dentro de um .fc, numa coluna posicionada de 384 px.
     De oito estados em diante, uma linha curta para cada um */
  const bloco=(y0,vao)=>{const L=agora().sort((a,b)=>b.grave-a.grave||b.fase-a.fase),n=L.length,ap=n>4,h=Math.min(ap?66:62,Math.floor(vao/Math.max(1,n))),curto=n>7,mt=ap?curto?' mt5':' mt4':'';
    if(player.rested>0&&n<4)L.push({k:'',nome:'Descansado',fx:'Você anda 5% mais depressa.',cura:'',fase:0});
    const sv=e=>e.fase?'<em class="sv s'+e.fase+'" aria-label="Severidade '+e.fase+' de 3, '+e.sev.toLowerCase()+'"><u></u><u></u><u></u>'+e.sev+' '+e.fase+'/3</em>':'';
    return'<div class="cb" style="top:'+y0+'px"><span>Estados</span><i>'+(n?'o que o corpo sente agora':'')+'</i></div>'+(L.length?'<div class="eb'+mt+'" style="top:'+(y0+36)+'px;height:'+vao+'px">'+L.map((e,i)=>'<div class="'+(e.grave?'gr':'')+'" style="top:'+i*h+'px">'+(e.k?V8.hud.los(e.k):'')+'<b class="n"'+(e.k?'':' style="left:0"')+'>'+e.nome+'</b>'+sv(e)+'<small'+(e.k?'':' style="left:0"')+'>'+(curto?e.curto:e.fx+(e.cura?' <i>'+e.cura+'.</i>':''))+'</small></div>').join('')+'</div>':'<div class="no" style="top:'+(y0+38)+'px;text-align:left">Corpo inteiro. Nada pesa em você.</div>');};
  /* o lugar dele na ficha de hoje: embaixo dos atributos, que se juntam com cinco estados ou mais */
  const ficha=()=>{const f=document.querySelector('#specialBox .fc');if(!f||f.classList.contains('az'))return;const co=f.querySelector('.co');if(!co||co.querySelector('.eb'))return;f.classList.add('es');const av=f.querySelector('.av');if(av)av.remove();
    const ap=agora().length>4;f.classList.toggle('ap',ap);co.querySelectorAll('.lt').forEach((e,i)=>{e.style.top=(ap?34+i*40:34+i*58)+'px';});
    co.insertAdjacentHTML('beforeend',ap?bloco(372,370):bloco(512,232));};
  const cx=document.getElementById('specialBox');if(cx)new MutationObserver(ficha).observe(cx,{childList:true});
  V8.estados={agora,corpo,beira,volta,forca,bloco,ficha,LIM,FASE};
}
