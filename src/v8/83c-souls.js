/* ---------- V8.19 — HUD NO ESTILO SOULS ----------
   Desenho próprio, na linha dos souls: barras de vida e fôlego no alto, à esquerda,
   que crescem com o corpo e deixam o rastro do golpe; a cruz das mãos embaixo, à
   esquerda; as almas num quadro embaixo, à direita. Sem bússola: o mundo orienta.
   O estilo Barathrum (globo de sangue) continua em Ajustes > Interface. */
{
  const clamp=V8.clamp,body=document.body;
  if(!settings.hudEstilo)settings.hudEstilo='souls';
  const css=document.createElement('style');css.textContent=`
   #v8s{position:fixed;inset:0;z-index:5;pointer-events:none;display:none;font:400 17px/1.15 Alegreya,serif;color:#d8cfbc;text-shadow:0 1px 3px #000;opacity:var(--v8op,1);transition:opacity .4s}
   body.v8souls.playing #v8s{display:block}body[data-ab="0"] #v8s,body[data-ab="1"] #v8s,body.v8pag #v8s,body:has(#death:not(.hidden)) #v8s{opacity:0}
   body.v8souls #v8hud .orbe,body.v8souls #v8bus,body.v8souls #v8cinto,body.v8souls #souls,body.v8souls #v8hud .n[data-k="folego"]{display:none!important}
   body.v8souls #v8hud .esq{bottom:auto;top:calc(max(24px,env(safe-area-inset-top)) + 82px*var(--v8esc));left:max(30px,env(safe-area-inset-left));transform-origin:0 0}
   body.v8souls #v8hud .esq::before{display:none}body.v8souls #v8hud .lin{padding:0;gap:7px}body.v8souls #v8hud .n{flex-direction:row;align-items:center;gap:9px;font-size:16px}body.v8souls #v8hud .n u{width:80px;height:4px}
   /* barras */
   #v8s .bars{position:absolute;left:max(30px,env(safe-area-inset-left));top:max(24px,env(safe-area-inset-top));display:flex;flex-direction:column;gap:7px;transform:scale(var(--v8esc));transform-origin:0 0}
   #v8s .b{position:relative;height:13px;background:linear-gradient(#0b0807,#17110e);box-shadow:0 0 0 1px #050302,0 0 0 2px #6f6047,0 0 0 3px #1a140f,0 2px 8px rgba(0,0,0,.7);transition:width .6s}
   #v8s .b.st{height:9px}#v8s .b.to{height:5px;transition:opacity .5s,width .6s}#v8s .b.to.off{opacity:0}
   #v8s .b i{position:absolute;left:0;top:0;bottom:0;width:100%;transform-origin:0 50%}
   #v8s .b .ra{background:#c9a67a;opacity:.62}
   #v8s .hp .v{background:linear-gradient(#c4453b 0%,#8e1c1d 48%,#5c0e12 100%)}
   #v8s .st .v{background:linear-gradient(#7f9a55 0%,#4f6a32 52%,#2f4220 100%)}
   #v8s .to .v{background:linear-gradient(#e0a458,#9a5a22)}
   #v8s .b::after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(255,240,220,.16),transparent 45%,rgba(0,0,0,.25));pointer-events:none}
   #v8s .hp.bate{animation:v8sBate .28s}#v8s .hp.pouco .v{animation:v8sPulso 1s ease-in-out infinite}#v8s .st.vazio{animation:v8sVazio .5s}
   @keyframes v8sBate{30%{transform:translate(-2px,1px)}65%{transform:translate(2px,-1px)}}@keyframes v8sPulso{50%{filter:brightness(1.55)}}@keyframes v8sVazio{25%,75%{box-shadow:0 0 0 1px #050302,0 0 0 2px #b45a3a,0 0 0 3px #1a140f}}
   /* cruz das mãos */
   #v8s .cruz{position:absolute;left:max(34px,env(safe-area-inset-left));bottom:max(30px,env(safe-area-inset-bottom));width:236px;height:236px;transform:scale(var(--v8esc));transform-origin:0 100%}
   #v8s .sl{position:absolute;width:74px;height:74px;background:radial-gradient(circle at 50% 38%,rgba(52,44,36,.82),rgba(10,8,7,.92) 70%);box-shadow:inset 0 0 0 1px #050302,inset 0 0 0 2px #5d503b,inset 0 0 14px #000,0 2px 10px rgba(0,0,0,.65)}
   #v8s .sl::before{content:'';position:absolute;inset:5px;border:1px solid rgba(143,122,85,.28)}
   #v8s .sl.c{left:81px;top:0}#v8s .sl.e{left:0;top:81px}#v8s .sl.d{left:162px;top:81px}#v8s .sl.b{left:81px;top:162px}
   #v8s .sl svg{position:absolute;left:15px;top:13px;width:44px;height:44px;fill:none;stroke:#d9ccb1;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 2px #000)}
   #v8s .sl img{position:absolute;left:7px;top:7px;width:60px;height:60px;object-fit:contain;filter:drop-shadow(0 2px 3px #000)}#v8s .sl img:not([src]){display:none}#v8s .sl.vz img{filter:grayscale(1) brightness(.45)}#v8s .sl.aceso img{filter:drop-shadow(0 0 7px rgba(240,160,80,.8))}
   #v8s .sl.vz svg{stroke:#6c6253}#v8s .sl.aceso svg{stroke:#f0c27a;filter:drop-shadow(0 0 6px rgba(240,160,80,.7))}
   #v8s .sl em{position:absolute;right:6px;bottom:3px;font:500 16px Alegreya Sans,sans-serif;font-style:normal;color:#efe6d4}
   #v8s .sl kbd{position:absolute;left:-7px;top:-7px;min-width:18px;padding:0 4px;font:500 12px/18px Alegreya Sans,sans-serif;text-align:center;color:#e9e1d0;background:#0d0a08;border:1px solid #6f6047}
   #v8s .sl .du{position:absolute;left:8px;right:8px;bottom:4px;height:2px;background:rgba(0,0,0,.6)}#v8s .sl .du i{display:block;height:100%;background:#a59b88;transform-origin:0 50%}
   #v8s .nm{position:absolute;left:245px;bottom:8px;white-space:nowrap;font-size:18px;color:#e9e1d0}#v8s .nm small{display:block;font-size:15px;color:#a59b88}
   #v8s .nm2{position:absolute;left:164px;top:160px;white-space:nowrap;font-size:16px;color:#bfb49e}
   /* almas */
   #v8s .al{position:absolute;right:max(34px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));min-width:150px;padding:8px 16px 8px 46px;text-align:right;background:linear-gradient(90deg,transparent,rgba(10,8,7,.9) 30%);box-shadow:inset 0 1px 0 #5d503b,inset 0 -1px 0 #5d503b;transform:scale(var(--v8esc));transform-origin:100% 100%}
   #v8s .al b{font:400 27px/1 Cinzel,serif;color:#efe6d4;letter-spacing:.03em}#v8s .al small{display:block;margin-top:3px;font-size:14px;color:#a59b88}
   #v8s .al svg{position:absolute;left:14px;top:50%;width:24px;height:24px;margin-top:-12px;fill:none;stroke:#cdbf9f;stroke-width:1.4}
   #v8s .al.ganha b{animation:v8sGanha .7s}@keyframes v8sGanha{30%{color:#fff3d6;text-shadow:0 0 12px rgba(240,210,150,.8)}}
   /* chefe: barra longa embaixo, no centro */
   body.v8souls #bossBar{width:min(900px,68vw)!important;bottom:max(9%,74px)!important}body.v8souls #bossBar .bar{height:11px!important;box-shadow:0 0 0 1px #050302,0 0 0 2px #6f6047}
   body.touch #v8s .cruz{display:none}
   body.v8con #v8s .sl,body.v8con #v8s .al{background:rgba(0,0,0,.92)}body.v8cal #v8s *{animation:none!important;transition:none!important}`;
  document.head.appendChild(css);

  const S=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
  const IC={espada:'M14.5 3.5H20.5V9.5L9.5 20.5 3.5 14.5ZM6.5 12.5l5 5M2.5 21.5l3-3',machado:'M5 21L17 6M12 5.5c4.5-1.5 8 1 8.5 5.5L15 9.5z',maca:'M4 21l9-9M15.5 5a4 4 0 1 1 3.5 3.5M14 4l1.2 1.4M20 9.8l-1.4-1.2M12.5 9.5l2 2',
    lanca:'M4 21L17 8M17 8l4-5-5 4zM13 9l2 2',arco:'M6 3c10 2 14 9 15 15M6 3c1 6 4 11 15 15M4 13l11-1',funda:'M3 5c4 7 14 7 18 0M12 8.5V21M10 18h4',foice:'M5 21l8-11M13 10c-1-5 2-8 8-7-4 1-6 3-6 7z',
    tocha:'M12 21v-8.5M9 12.5h6M12 3.5c2.2 2 3.2 3.4 3.2 5.3a3.2 3.2 0 0 1-6.4 0c0-1.9 1-3.3 3.2-5.3z',escudo:'M12 3l7.5 3v5.5c0 5-3.2 8-7.5 10-4.3-2-7.5-5-7.5-10V6zM12 3v18M4.5 11h15',broquel:'M12 3.5a8.5 8.5 0 1 1-.01 0M12 9a3 3 0 1 1-.01 0',
    curativo:'M3.5 9h17v6h-17zM9.5 9v6M14.5 9v6M12 11v2',comida:'M3.5 15c0-4.5 4-8 8.5-8s8.5 3.5 8.5 8v2.5h-17zM8 10.5l1.2 3M12 9.5v4M16 10.5l-1.2 3',agua:'M9 3h6M10 3v3.2a6.5 6.5 0 1 0 4 0V3M7 14h10',
    assado:'M5 16a6 6 0 0 1 10.5-5l4.5-4.5M17.5 4.5l3 3M5 16l-1.5 4 4-1.5',remedio:'M10 3h4M10.5 3v5l-4.5 6.5v5a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5v-5L13.5 8V3M7 15h10',
    alma:'M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 9 7 12 3zM12 10c1.4 1.8 2.4 3 2.4 4.6a2.4 2.4 0 0 1-4.8 0c0-1.6 1-2.8 2.4-4.6z'};
  const ARMA={adaga:'espada',espada:'espada',garrafa:'espada',corrente:'maca',machado:'machado',machadoLenha:'machado',maca:'maca',martelo:'maca',pedraMao:'maca',lanca:'lanca',forcado:'lanca',bordao:'lanca',enxada:'lanca',pa:'lanca',arco:'arco',besta:'arco',funda:'funda',foice:'foice',tochaArma:'tocha'};
  const ESC={broquel:'Broquel',pequeno:'Escudo pequeno',grande:'Escudo grande',torre:'Escudo torre'};

  const raiz=document.createElement('div');raiz.id='v8s';
  raiz.innerHTML='<div class="bars"><div class="b hp"><i class="ra"></i><i class="v"></i></div><div class="b st"><i class="ra"></i><i class="v"></i></div><div class="b to off"><i class="v"></i></div></div>'+
    '<div class="cruz"><div class="sl c"></div><div class="sl e"></div><div class="sl d"></div><div class="sl b"></div><div class="nm2"></div><div class="nm"></div></div>'+
    '<div class="al">'+S(IC.alma)+'<b>0</b><small></small></div>';
  body.appendChild(raiz);
  const q=s=>raiz.querySelector(s),B={hp:q('.hp'),st:q('.st'),to:q('.to')},SL={c:q('.sl.c'),e:q('.sl.e'),d:q('.sl.d'),b:q('.sl.b')},NM=q('.nm'),NM2=q('.nm2'),AL=q('.al'),ALb=AL.querySelector('b'),ALs=AL.querySelector('small');
  const barra=e=>({e,v:e.querySelector('.v'),r:e.querySelector('.ra'),f:1,rv:1,t:0,w:0});const hp=barra(B.hp),st=barra(B.st),to=barra(B.to);
  const larg=(o,px)=>{px=Math.round(px);if(o.w!==px){o.w=px;o.e.style.width=px+'px';}};
  const enche=(o,f,dt,rastro)=>{f=clamp(f,0,1);if(f<o.f-.002){o.t=.7;}o.f=f;const t='scaleX('+f.toFixed(4)+')';if(o.vt!==t)o.v.style.transform=o.vt=t;
    if(!o.r)return;if(!rastro||o.rv<f){o.rv=f;}else if((o.t-=dt)<=0)o.rv=Math.max(f,o.rv-dt*.5);const r='scaleX('+o.rv.toFixed(4)+')';if(o.rt!==r)o.r.style.transform=o.rt=r;};
  const slot=(el,k)=>{let s=el.s;if(!s){s=el.s={};}if(s.k===k.key)return;s.k=k.key;el.innerHTML=(k.img&&V8.img?V8.img(k.img):S(IC[k.ic]||IC.espada))+(k.n!=null?'<em>'+k.n+'</em>':'')+(k.du!=null?'<span class="du"><i style="transform:scaleX('+k.du+')"></i></span>':'')+'<kbd>'+k.kbd+'</kbd>';el.className='sl '+el.className.split(' ')[1]+(k.vz?' vz':'')+(k.aceso?' aceso':'');};
  const tec=id=>V8.tecla?V8.tecla(id):'';let almas=-1,ganhaT=0,hpA=1,bateT=0,ultSt=1;
  const ESTILO=()=>settings.hudEstilo==='souls';let estilo=null;
  function tick(dt){const so=ESTILO();if(so!==estilo){estilo=so;body.classList.toggle('v8souls',so);}if(!so||!started)return;
    const p=player;
    /* as barras crescem com o corpo, como nos souls: mais vida, barra mais longa */
    larg(hp,clamp(150+p.maxHp*1.9,180,560));larg(st,clamp(130+p.maxSt*1.7,160,500));
    const f=p.hp/p.maxHp;if(f<hpA-.004)bateT=.3;hpA=f;bateT-=dt;enche(hp,f,dt,true);B.hp.classList.toggle('bate',bateT>0);B.hp.classList.toggle('pouco',f<.25&&!p.dead);
    const sf=p.st/p.maxSt;enche(st,sf,dt,true);if(sf<.05&&ultSt>=.05){B.st.classList.remove('vazio');void B.st.offsetWidth;B.st.classList.add('vazio');}ultSt=sf;
    const tochaV=p.torchOn||p.weapon==='tochaArma';B.to.classList.toggle('off',!tochaV);if(tochaV){larg(to,clamp(80+240*.6,100,260));enche(to,p.torch/240,dt,false);}
    /* cruz: ↑ tocha · ← escudo · → arma · ↓ item do cinto */
    slot(SL.c,{key:'t'+(p.torch>0?1:0)+(p.torchOn?1:0)+Math.ceil(p.torch/24)+tec('tocha'),ic:'tocha',img:'w:tochaArma',n:p.torch>0?Math.ceil(p.torch/24):null,vz:p.torch<=0,aceso:!!p.torchOn,kbd:tec('tocha')});
    const sh=p.shieldType||'pequeno';slot(SL.e,{key:'e'+sh+tec('escudo'),ic:sh==='broquel'?'broquel':'escudo',img:'s:'+sh,kbd:tec('escudo')});
    const w=WEAPONS[p.weapon]||{},am=w.ammo?(p[w.ammo]|0):null,du=typeof durability!=='undefined'&&durability[p.weapon]!=null&&typeof weaponMaxDur==='function'?clamp(durability[p.weapon]/weaponMaxDur(p.weapon),0,1).toFixed(2):null;
    slot(SL.d,{key:'d'+p.weapon+am+du+tec('arma'),ic:ARMA[p.weapon]||'espada',img:'w:'+p.weapon,n:am,du:w.improv?du:null,vz:am===0,kbd:tec('arma')});
    const CT=V8.cinto,ci=CT&&CT[V8.cintoI|0];if(ci){const n=ci.n(),nome=typeof ci.nome==='function'?ci.nome():ci.nome;slot(SL.b,{key:'b'+(ci.k||ci.id)+n+tec('cintoProx'),ic:{'c:bandage':'curativo','c:food':'comida','c:water':'agua','k:carneAssada':'assado','k:remedio':'remedio'}[ci.k]||ci.id||'curativo',img:ci.k,n,vz:n<=0,kbd:tec('cintoProx')});
      const t=nome+'<small>'+tec('usar')+' usa</small>';if(NM.t!==t)NM.innerHTML=NM.t=t;}
    const t2=(w.name||'')+(ESC[sh]?' · '+ESC[sh]:'');if(NM2.t!==t2)NM2.textContent=NM2.t=t2;
    /* almas: o número sobe com brilho; cobre embaixo */
    if(p.souls!==almas){if(almas>=0&&p.souls>almas){AL.classList.remove('ganha');void AL.offsetWidth;AL.classList.add('ganha');}almas=p.souls;ALb.textContent=p.souls;}
    const cs=(p.coins|0)+' cobres';if(ALs.t!==cs)ALs.textContent=ALs.t=cs;}
  let t0=performance.now();const loop=()=>{const n=performance.now();try{tick(Math.min(.1,(n-t0)/1000));}catch(e){}t0=n;requestAnimationFrame(loop);};requestAnimationFrame(loop);
  V8.hudSouls={tick};
}
