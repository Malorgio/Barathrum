/* ---------- V8.89zzzz — FURTIVIDADE: O OLHO E O TERMÔMETRO ----------
   Pedido de Felipe em 31/12: um termômetro que diga se os inimigos ouvem ou não, pelos atributos e pela carga, e um olho na mira.
   Regras e tabela em docs/FURTIVIDADE.md. Não é um segundo sistema de percepção: cada luta continua com o alcance dela
   (percebe, sente), e aqui mora só o que o JOGADOR mostra, igual para todas:
     p      passo ouvido, em m/s do ritmo antigo (andar 3, correr 6,4): velocidade real × K
     vista  quanto dele se vê: agachado, mato alto, capa de névoa, armadura de caçador
   sente() junta os dois com os números da espécie e anota no inimigo o quanto falta para ele notar. O olho só lê essa anotação.
   Custo: K e a vista são refeitos 5 vezes por segundo, o obstáculo no meio 4 vezes por segundo e só para quem já alcançaria, a tela 12 vezes por segundo. */
furtividade:{
  const H=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
  const F=V8.furtivo={p:0,K:1,vista:1,partes:{},escondido:true};

  /* ================= O QUE O JOGADOR MOSTRA ================= */
  const RUIDO=[.85,1,1.2,1.4],PESO=[1,1.1,1.25],AGACHA=.40;
  /* a mesma conta da perícia Furtividade que o jogo usa para arrombar: Agilidade conta dois, Percepção conta um */
  const nota=(a=player.at)=>{const ef=V8.prog.ef;return(2*ef(a.agi)+ef(a.per))/3;},porAtributo=F.porAtributo=a=>clamp(1-.018*(nota(a)-10),.40,1.08);
  const cobre=s=>((V8.COB||{})[player.armor]||'').split(' ').includes(s);
  const montado=()=>!!(V8.montado&&V8.montado());
  F.conta=()=>{const t=player.terrain||{},ag=!!V8.agachado&&!montado(),E=V8.eq||{};
    const P={postura:ag?AGACHA:1,atributo:porAtributo(),carga:clamp(.9+.4*encumbrance(),.9,1.5),peso:PESO[V8.peso?V8.peso.agora().i:0],roupa:RUIDO[V8.camada?V8.camada.ruido():1]*(E.pes==='botasMato'&&!cobre('pes')?.82:1),chao:t.noise||1,chuva:1-.3*clamp(weather.cur&&weather.cur.rainAmt||0,0,1)};
    F.partes=P;F.K=P.postura*P.atributo*P.carga*P.peso*P.roupa*P.chao*P.chuva;
    F.vista=(ag?.55:1)*(t.hide?.5:1)*(E.costas==='capaNevoa'&&!cobre('costas')?.88:1)*(player.armor==='cacador'||player.armor==='vigilia'?.85:1);return P;};

  /* ================= QUEM NOTA ================= */
  /* o que esconde: morro, casa e pedra grande no meio; agachado, também pedra na altura do peito */
  const tapa=e=>{const q=e._fu,n=performance.now();if(q&&n-q.tv<250)return q.tapa;const x=e.pos.x,z=e.pos.z,px=player.pos.x,pz=player.pos.z,dx=x-px,dz=z-pz,d=H(dx,dz);let r=false;
    if(d>2.5){if(V8.visada&&!V8.visada(e))r=true;else if(player.zone==='vila'){const y0=groundH(px,pz)+(V8.agachado?.9:1.5),y1=groundH(x,z)+1.6;
      for(let i=1;i<9&&!r;i++){const u=i/9,X=px+dx*u,Z=pz+dz*u,Y=y0+(y1-y0)*u;if(groundH(X,Z)>Y+.1||V8.casasBatem&&V8.casasBatem(X,Y,Z))r=true;}
      if(!r&&V8.agachado)for(const o of obstacles){if(o.r<.8||o.r>=1.8)continue;const k=((o.x-px)*dx+(o.z-pz)*dz)/(d*d);if(k>.02&&k<.95&&H(px+dx*k-o.x,pz+dz*k-o.z)<o.r*.85){r=true;break;}}}}
    const c=e._fu||(e._fu={r:0,olho:0,ouve:0,lim:0,t:0});c.tv=n;c.tapa=r;return r;};
  const anota=F.anota=(e,r,lim,olho,ouve)=>{const c=e._fu||(e._fu={tv:0,tapa:false});c.r=r;c.lim=lim;c.olho=olho||0;c.ouve=ouve||0;c.t=performance.now();return r;};
  /* d: distância. olho: alcance da vista de quem está virado para ele (0 de costas). O ouvido alcança a·min(1,p)+b·p metros, até cap.
     k: o que a espécie soma por conta dela (sangue, luz, noite). nariz: alcance do faro, que passo leve não engana.
     Devolve 0 nada, 1 ouviu, 2 viu, 3 os dois */
  F.sente=(e,d,olho,a,b,cap,k=1,nariz=0)=>{const p=F.p;let v=olho*F.vista*k;if(v>=d*.9&&tapa(e))v=0;const o=Math.max(Math.min(cap,a*Math.min(1,p)+b*p)*k,nariz*k),D=d/k;
    anota(e,Math.max(v,o)/Math.max(.1,d),D>cap?99:D<=a+b?D/(a+b||1):(D-a)/b,v/Math.max(.1,d),o/Math.max(.1,d));return(v>=d?2:0)|(o>=d?1:0);};
  /* os bichos do vale e as criaturas da névoa medem por V8.faro(alcance): a mesma conta, com um alcance só */
  const FA=.8,FB=.078;F.passo=()=>Math.min(1.5,FA+FB*F.p);
  F.faro=(e,v,d)=>{const C=v/F.passo();anota(e,v/Math.max(.1,d),C>0?(d/C-FA)/FB:99,0,v/Math.max(.1,d));return d<v;};
  /* inimigo antigo, de zona e masmorra (game-source): vê, ouve e demora a perceber */
  F.antigo=(e,al,d)=>{const m=Math.max(F.vista,Math.min(1.2,.3*Math.min(1,F.p)+.12*F.p)),q=al*m;anota(e,q/Math.max(.1,d),d>al*1.2?99:(d/al-.3)/.12,0,0);return d<q;};

  /* ================= TEMPO ================= */
  let ax=null,az=0,tK=0,vj=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){if(dt>0&&started){const x=player.pos.x,z=player.pos.z;
      if(ax!==null){const d=H(x-ax,z-az);if(d<3)vj=mix(vj,Math.min(12,d/dt),Math.min(1,dt*6));}ax=x;az=z;
      if((tK-=dt)<0){tK=.2;F.conta();}F.p=vj<.05?0:vj*(player.fatorV||1)*F.K;}
    return _tw.apply(this,arguments);};

  /* ================= O OLHO E O TERMÔMETRO ================= um olho costurado: a linha rebenta à medida que ele abre, e a íris é uma brasa */
  const css=document.createElement('style');css.textContent=`
   #v8fu{--u:calc(1vh*var(--b-ui,1));position:fixed;left:50%;top:34%;width:0;height:0;z-index:6;pointer-events:none;opacity:0;transition:opacity .35s}#v8fu.on{opacity:.9}
   /* de fora, logo acima da cabeça, para não cobrir o corpo; em primeira pessoa e mirando, em volta da mira */#v8fu.mira{top:50%}
   body.v8pag #v8fu,body.dlg #v8fu,body:not(.playing) #v8fu{opacity:0!important}
   #v8fu svg{position:absolute;overflow:visible;left:calc(var(--u)*-4);top:calc(var(--u)*-4);width:calc(var(--u)*8);height:calc(var(--u)*8);filter:drop-shadow(0 1px 1px rgba(0,0,0,.9)) drop-shadow(0 0 3px rgba(0,0,0,.55))}
   #v8fu .p{fill:none;stroke:var(--b-texto,#e6ddcb);stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}#v8fu .c{fill:none;stroke:var(--b-ouro,#c9a36a);stroke-width:1.7;stroke-linecap:round}
   #v8fu .f{fill:rgba(10,8,6,.34)}#v8fu .i{fill:#cbb27e}#v8fu .g{fill:#120c08}
   #v8fu.quase .p{stroke:#f0d3a0}#v8fu.quase .i{fill:#e0913f}#v8fu.visto .p{stroke:#e8a27e}#v8fu.visto .i{fill:#e0532c}#v8fu.visto svg{filter:drop-shadow(0 1px 1px rgba(0,0,0,.9)) drop-shadow(0 0 5px rgba(214,70,30,.65))}
   #v8fu .te{position:absolute;left:calc(var(--u)*-5);top:calc(var(--u)*3.4);width:calc(var(--u)*10);height:max(4px,calc(var(--u)*.5))}
   #v8fu .te b{position:absolute;inset:0;border-radius:9px;background:rgba(8,7,6,.62);box-shadow:0 0 0 1px rgba(226,212,178,.34),0 1px 3px rgba(0,0,0,.7);overflow:hidden}
   #v8fu .te b i{position:absolute;inset:0;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#8d8468,#d9caa0)}
   #v8fu .te u{position:absolute;left:calc(var(--u)*-.62);top:50%;width:calc(var(--u)*1.05);height:calc(var(--u)*1.05);transform:translateY(-50%);border-radius:50%;background:#a99b78;box-shadow:0 0 0 1px rgba(226,212,178,.45),0 0 0 2px rgba(8,7,6,.6)}
   #v8fu .te s{position:absolute;top:calc(var(--u)*-.55);bottom:calc(var(--u)*-.55);width:max(2px,calc(var(--u)*.24));margin-left:calc(var(--u)*-.12);background:#f4ecd9;box-shadow:0 0 0 1px rgba(8,7,6,.75);opacity:0;transition:opacity .25s;border-radius:1px}#v8fu .te s.on{opacity:1}
   #v8fu .te.ouve b i{background:linear-gradient(90deg,#a4502c,#e8743a)}#v8fu .te.ouve u{background:#d9602f}
   body.v8con #v8fu .te b{background:#000}`;document.head.appendChild(css);
  const el=document.createElement('div');el.id='v8fu';el.setAttribute('aria-hidden','true');
  el.innerHTML='<svg viewBox="-36 -36 72 72"><path class="f"/><g class="n"><circle class="i" r="8"/><path class="g"/></g><path class="p a"/><path class="p b"/><path class="c"/></svg><div class="te"><u></u><b><i></i></b><s></s></div>';document.body.appendChild(el);
  const $=s=>el.querySelector(s),D={f:$('.f'),n:$('.n'),g:$('.g'),a:$('.p.a'),b:$('.p.b'),c:$('.c'),te:$('.te'),i:$('.te i'),s:$('.te s')};
  /* a de 0 (costurado) a 1 (escancarado). A pálpebra de cima tem a quina fora do meio; a de baixo é mais rasa e cai no canto de dentro */
  const N1=v=>v.toFixed(1),PT=[-15,-7.5,0,7.5,15];
  const desenha=a=>{const y=mix(2.2,-15,a),w=mix(3.6,9.5,a),A='M-26 2.5Q-15 '+N1(y*.92)+' -5 '+N1(y)+'Q10 '+N1(y*.98)+' 26 -1.5',B='M26 -1.5Q11 '+N1(w)+' -3 '+N1(w)+'Q-16 '+N1(w*.9)+' -26 2.5l-3.5 3';D.a.setAttribute('d',A);D.b.setAttribute('d',B);D.f.setAttribute('d',A+B.slice(B.indexOf('Q'),B.indexOf('l'))+'Z');
    /* a íris só aparece com fenda para ela, e nunca passa das pálpebras */const h=(w-y)/2,s=clamp((a-.12)/.5,0,1);D.n.setAttribute('opacity',N1(s));D.n.setAttribute('transform','translate(0 '+N1((w+y)/2)+') scale('+(clamp(h/9.5,.3,1.12)).toFixed(2)+')');D.g.setAttribute('d','M0 -3.6A3.6 3.6 0 1 1 0 3.6A3.6 3.6 0 1 1 0 -3.6Z');
    /* pontos: os do meio rebentam primeiro; rebentado, sobra o toco em cada pálpebra */let c='';PT.forEach((x,i)=>{const e=Math.abs(x)/26,k=1-e*e*.9,t=y*k*.86+1.4*e,b=w*k*.8+1.2*e,lim=[.92,.62,.34,.5,.8][i],m=x+(i%2?1.6:-1.2);if(a<lim)c+='M'+N1(x)+' '+N1(t-3)+'L'+N1(m)+' '+N1(b+3);else c+='M'+N1(x)+' '+N1(t-3)+'l.8 4.6M'+N1(m)+' '+N1(b+3)+'l-1.4 -3.4';});D.c.setAttribute('d',c);};
  const esc=p=>1-Math.exp(-Math.max(0,p)/3.2);
  let abre=0,qA=-1,qI=-1,qS='',on=false,tV=0,tM=0,vis=0,cls='';
  const MODO=()=>{try{return localStorage.getItem('b-furtivo')||'agachado';}catch(e){return'agachado';}};let modo=MODO();F.modo=m=>{if(m){modo=m;try{localStorage.setItem('b-furtivo',m);}catch(e){}}return modo;};
  F.le=()=>{const n=performance.now();let r=0,lim=99,visto=false,ouve=false;
    for(const e of enemies){if(e.dead||e.gone||e.prey||e.zone!==player.zone)continue;const c=e._fu,ve=c&&c.t?n-c.t:1e9;
      /* bicho do vale e criatura da névoa não têm 'chase': notar é passar do alcance */
      if(e.state==='chase'||ve<3000&&c.r>=1&&(e.animal||e.especie)){if(H(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<60)visto=true;continue;}
      if(ve>600)continue;if(c.r>r)r=c.r;if(c.ouve>=1)ouve=true;if(c.lim<lim)lim=c.lim;}
    return F.leu={r,lim,visto,ouve};};
  const tela=dt=>{const L=F.le(),ag=!!V8.agachado&&!montado()&&!player.swimming;tV=L.visto?tV+dt:0;F.escondido=!L.visto&&L.r<1;
    const quase=!L.visto&&L.r>=.7,sai=modo==='nao'||player.dead||!started;
    /* de pé, só quando alguém está para notar; notado e de pé, o olho mostra que abriu e sai da frente da luta */
    if(L.visto&&!ag)tM=tV<1.6&&on?.1:0;else if(quase)tM=1.2;else tM-=dt;
    const quer=!sai&&(modo==='sempre'||ag||modo!=='so-agachado'&&tM>0);if(quer!==on){on=quer;el.classList.toggle('on',on);}
    if(!on&&abre<.02)return;
    const al=L.visto?1:L.r<.35?0:mix(.10,.86,clamp((L.r-.35)/.65,0,1));abre+=(al-abre)*Math.min(1,dt*(al>abre?9:4));
    const a=Math.round(abre*30);if(a!==qA){qA=a;desenha(a/30);}
    const c=(on?'on ':'')+(V8.fp>.5||V8.aponta?'mira ':'')+(L.visto?'visto':quase?'quase':'');if(c!==cls)el.className=cls=c;
    vis+=(esc(F.p)-vis)*Math.min(1,dt*10);const i=Math.round(vis*100);if(i!==qI){qI=i;D.i.style.transform='scaleX('+i/100+')';}
    const l=!L.visto&&L.lim<16?Math.round(esc(L.lim)*100):-1,s=l+'|'+(l>=0&&F.p>=L.lim||L.ouve);if(s!==qS){qS=s;D.s.classList.toggle('on',l>=0);if(l>=0)D.s.style.left=l+'%';D.te.classList.toggle('ouve',s.endsWith('true'));}};
  let t0=performance.now();const roda=()=>{requestAnimationFrame(roda);const n=performance.now(),dt=(n-t0)/1000;if(dt<.08)return;t0=n;if(!started)return;try{tela(Math.min(.25,dt));}catch(e){if(!F.erro){F.erro=e;console.error('furtividade',e);}}};requestAnimationFrame(roda);desenha(0);F.tela=tela;F.desenha=desenha;F.esc=esc;

  /* ================= A FICHA ================= */
  /* metros em que um inimigo de ouvido comum (o Vazio) escuta o passo de agora */F.metros=(v,K=F.K)=>{const p=v*K;return Math.min(14,1.6*Math.min(1,p)+2*p);};
  F.texto=()=>{const n=F.metros(3.05*.52);return'Metade do passo. Agora, um Vazio ouve você andar a '+n.toLocaleString('pt-BR',{maximumFractionDigits:n<10?1:0})+' m.';};

  /* ================= O CONSOLE: furtivo ================= */
  const C=V8.console;if(C&&C.C)C.C.furtivo={g:'Teste',d:'mostra a conta do barulho e quem está para notar; com palavra, muda quando o olho aparece',u:'furtivo [agachado | so-agachado | sempre | nao]',f:a=>{const m=a&&a[0];if(['agachado','so-agachado','sempre','nao'].includes(m)){F.modo(m);return C.diz('Olho: '+m+'.');}
    const P=F.conta(),N=v=>v.toFixed(2).replace('.',',');C.diz('Barulho × '+N(F.K)+': '+Object.entries(P).map(([k,v])=>k+' '+N(v)).join(' · ')+'. Passo ouvido '+N(F.p)+'. Vista × '+N(F.vista)+'.');
    const L=enemies.filter(e=>!e.dead&&e.zone===player.zone&&e._fu&&performance.now()-e._fu.t<800).map(e=>[H(e.pos.x-player.pos.x,e.pos.z-player.pos.z),e]).sort((x,y)=>x[0]-y[0]).slice(0,8);for(const[d,e]of L)C.diz(e.name+' a '+Math.round(d)+' m: '+Math.round(e._fu.r*100)+'% ('+(e._fu.tapa?'algo no meio, ':'')+'olho '+Math.round(e._fu.olho*100)+', ouvido '+Math.round(e._fu.ouve*100)+')','m');if(!L.length)C.diz('Ninguém por perto escutando.','m');}};
}
