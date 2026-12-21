/* ---------- HUD: UMA SÓ, LIMPA ----------
   Como em Demon's Souls, cada informação num lugar só, nada por cima de nada:
   · topo esquerdo: vida, fôlego e (se acesa) a tocha; embaixo, os estados em pictograma
   · topo direito: almas (e cobres); embaixo, o objetivo, que acende quando muda e some
   · baixo esquerdo: a cruz de losangos de Demon's Souls (munição/tocha, escudo, arma, cinto),
     com o próximo item do cinto no losango pequeno e o nome embaixo
   O aviso de interação fica no centro baixo e a barra do chefe acima da borda.
   Fora de luta, com vida e fôlego cheios, as barras se recolhem. */
{
  const css=document.createElement('style');css.textContent=`
  #soulsHud,#hud,#souls,#v8hud,#compass,#quest{display:none!important}
  #hx{position:fixed;inset:0;z-index:7;pointer-events:none;color:#e9e1cf;font:400 15px/1.3 Alegreya,serif;text-shadow:0 1px 2px rgba(0,0,0,.9);opacity:0;transition:opacity .4s}
  body.playing #hx{opacity:1}body.v8pag #hx,body.dlg #hx{opacity:0}
  #hx .rec{transition:opacity .8s}#hx .rec.fora{opacity:0}
  /* vitais */
  #hx .vit{position:absolute;left:26px;top:24px;padding-left:50px;min-height:44px}
  #hx .med{position:absolute;left:0;top:0;width:44px;height:44px}
  #hx .med svg{width:44px;height:44px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.9))}
  #hx .b{position:relative;height:10px;margin:0 0 3px;background:rgba(10,9,8,.72);box-shadow:0 0 0 1px rgba(0,0,0,.9),0 0 0 2px rgba(150,138,112,.38)}
  #hx .b i,#hx .b u{position:absolute;left:1px;top:1px;bottom:1px;width:calc(100% - 2px);transform-origin:0 50%}
  #hx .b u{background:rgba(222,190,140,.5)}
  #hx .hp{margin-top:6px}#hx .hp i{background:linear-gradient(#b8433a,#8c2a22 55%,#6a1c16)}
  #hx .st{height:8px}#hx .st i{background:linear-gradient(#6f9450,#4c6e34 55%,#36502a)}
  #hx .to{height:6px}#hx .to i{background:linear-gradient(#d39a52,#a06a2c)}#hx .to.off{display:none}
  #hx .hp.bate{animation:hxBate .3s}@keyframes hxBate{0%{filter:brightness(2.2)}100%{filter:none}}
  #hx .hp.pouco i{animation:hxPulso 1.1s infinite}@keyframes hxPulso{50%{filter:brightness(1.6)}}
  #hx .st.vazio{animation:hxVazio .5s}@keyframes hxVazio{30%{box-shadow:0 0 0 1px #c8b070}}
  #hx .est{display:flex;gap:7px;margin-top:4px;height:22px;align-items:center}
  #hx .est span{display:flex;align-items:center;gap:5px;font-size:14px;color:#d9cfb7}
  #hx .est svg{width:17px;height:17px;fill:none;stroke:#e2d6b8;stroke-width:1.6;filter:drop-shadow(0 1px 1.5px #000)}
  #hx .est em{font-style:normal;max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .6s}
  #hx .est span.novo em{max-width:120px}
  /* bússola */
  #hx .bus{position:absolute;left:50%;top:22px;width:440px;margin-left:-220px;height:30px;
    -webkit-mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent)}
  #hx .bus .lin{position:absolute;left:0;right:0;top:15px;height:1px;background:rgba(226,212,178,.32)}
  #hx .bus .r{position:absolute;top:0;left:0;height:30px;will-change:transform}
  #hx .bus .r b{position:absolute;top:0;width:24px;margin-left:-12px;text-align:center;font:600 12px Cinzel,serif;letter-spacing:.06em;color:#e9e1cf}
  #hx .bus .r b.c{font-size:14px;color:#f1e6c8}
  #hx .bus .r i{position:absolute;top:12px;width:1px;height:7px;background:rgba(226,212,178,.5)}
  #hx .bus .obj{position:absolute;top:9px;width:9px;height:9px;margin-left:-4.5px;transform:rotate(45deg);background:#d8b46a;box-shadow:0 0 6px rgba(216,180,106,.7)}
  #hx .bus .obj.lado{opacity:.55}
  #hx .busD{position:absolute;left:50%;top:52px;width:220px;margin-left:-110px;text-align:center;font-size:13px;color:#d8cdb2;letter-spacing:.02em}
  #hx .bus,#hx .busD{display:none}
  #hx .busD .tp{opacity:0;transition:opacity 1s;display:block}#hx .busD .tp.ve{opacity:.9}
  /* objetivo */
  #hx .obj2{position:absolute;right:32px;top:86px;max-width:300px;text-align:right;transition:opacity 1.2s}
  #hx .obj2 small{display:block;font:600 10.5px Cinzel,serif;letter-spacing:.22em;color:#c7ad78;margin-bottom:4px}
  #hx .obj2 p{margin:0;font-size:15px;line-height:1.35;color:#ece4d1}
  #hx .obj2.calmo{opacity:0}#hx .obj2.vazio{opacity:0}
  /* cruz das mãos */
  #hx .cruz{position:absolute;left:54px;bottom:80px;width:116px;height:116px;transform:rotate(45deg)}
  #hx .sl{position:absolute;width:58px;height:58px;background:radial-gradient(circle at 50% 50%,rgba(22,20,17,.62),rgba(6,6,5,.82));box-shadow:inset 0 0 0 1px rgba(196,184,150,.5),inset 0 0 16px rgba(0,0,0,.75)}
  #hx .sl.c{left:0;top:0}#hx .sl.d{left:58px;top:0}#hx .sl.e{left:0;top:58px}#hx .sl.b{left:58px;top:58px}
  #hx .sl .in{position:absolute;inset:0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center}
  #hx .sl img,#hx .sl svg{width:54px;height:54px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.8))}
  #hx .sl svg{width:28px;height:28px;fill:none;stroke:#e2d6b8;stroke-width:1.5}
  #hx .sl em{position:absolute;left:58%;top:62%;font:500 16px Cinzel,serif;font-style:normal;color:#f2ead8;text-shadow:0 1px 2px #000,0 0 5px #000}
  #hx .sl kbd{position:absolute;font:600 9.5px Alegreya Sans,sans-serif;color:#cbbd98;opacity:.85;text-shadow:0 1px 2px #000}
  #hx .sl.c kbd{top:6%;left:50%;transform:translateX(-50%)}#hx .sl.e kbd{left:4%;top:50%;transform:translateY(-50%)}
  #hx .sl.d kbd{right:4%;top:50%;transform:translateY(-50%)}#hx .sl.b kbd{left:4%;top:50%;transform:translateY(-50%)}
  #hx .sl.vz img,#hx .sl.vz svg{opacity:.3}
  #hx .sl.aceso{box-shadow:inset 0 0 0 1px rgba(232,170,90,.85),inset 0 0 18px rgba(232,140,50,.3)}
  #hx .sl .du{position:absolute;background:rgba(0,0,0,.7)}#hx .sl .du i{position:absolute;background:linear-gradient(90deg,#d0603e,#9c3826)}
  #hx .sl.d .du{right:-2px;top:2px;bottom:2px;width:4px}#hx .sl.d .du i{left:0;right:0;bottom:0;height:calc(var(--d)*100%)}
  #hx .sl.e .du{left:2px;right:2px;bottom:-2px;height:4px}#hx .sl.e .du i{top:0;bottom:0;left:0;width:100%}
  #hx .prox{position:absolute;left:38px;bottom:46px;width:26px;height:26px;transform:rotate(45deg);background:radial-gradient(rgba(22,20,17,.6),rgba(6,6,5,.82));box-shadow:inset 0 0 0 1px rgba(196,184,150,.45)}
  #hx .prox .in{position:absolute;inset:0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center}
  #hx .prox img{width:26px;height:26px;object-fit:contain}
  #hx .nome{position:absolute;left:30px;width:164px;bottom:14px;white-space:nowrap;text-align:center}
  #hx .nome .it{font-size:15px;color:#e8e0cc}#hx .nome .it small{font-size:12px;color:#cfc3a6;margin-left:8px}
  #hx .nome .ar{position:absolute;left:0;right:0;bottom:100%;margin-bottom:180px;font-size:13.5px;color:#cdbf9f;transition:opacity 1.2s}#hx .nome .ar.calmo{opacity:0}
  /* almas */
  #hx .alm{position:absolute;right:32px;top:28px;text-align:right}
  #hx .alm b{display:inline-flex;align-items:center;gap:14px;font:400 21px/1 Cinzel,serif;color:#efe6d0;letter-spacing:.03em}
  #hx .alm b svg{width:24px;height:24px;fill:none;stroke:#e6dcc4;stroke-width:1.7;filter:drop-shadow(0 1px 2px #000)}
  #hx .alm small{display:block;font-size:12.5px;color:#c4b897;margin-top:6px}
  #hx .alm.ganha b{animation:hxGanha .9s}@keyframes hxGanha{0%{color:#fff3c8;text-shadow:0 0 14px #e8c878}100%{}}
  /* aviso, chefe, legendas: um lugar para cada */
  #prompt,body #prompt{bottom:24%!important}
  #bossBar,body #bossBar{left:50%!important;right:auto!important;transform:translateX(-50%)!important;bottom:118px!important;width:min(620px,48vw)!important;top:auto!important}
  #bossBar .bar{height:8px!important;background:rgba(8,7,6,.7)!important;box-shadow:0 0 0 1px rgba(0,0,0,.8),inset 0 0 0 1px rgba(226,212,178,.16)!important;border:0!important}
  #bossBar #bossHp{background:linear-gradient(#b4392c,#7a1d15)!important}
  #bossName{font:500 16px Cinzel,serif!important;letter-spacing:.06em!important;text-transform:none!important;color:#ece4d1!important;text-shadow:0 1px 3px #000!important}
  #v8ouve{bottom:31%!important}
  `;document.head.appendChild(css);

  const NS='http://www.w3.org/2000/svg';
  /* pictogramas desenhados a traço: nada de emoji */
  const IC={
    molhado:'<path d="M12 3c3 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6.5 6-11z"/>',
    gelando:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
    sangrando:'<path d="M12 4c2.5 4 5 6.8 5 9.5a5 5 0 0 1-10 0C7 10.8 9.5 8 12 4z"/><path d="M12 17v3"/>',
    faminto:'<path d="M5 13c0-4 3-7 7-7s7 3 7 7v2H5z"/><path d="M8 15v4M16 15v4"/>',
    sede:'<path d="M7 4h10l-1.5 16h-7z"/><path d="M7.6 10h8.8"/>',
    furtivo:'<path d="M2 12s4-6 10-6 10 6 10 6"/><path d="M5 15l-2 2M19 15l2 2M12 16v3M8.5 15.5l-1 2.5M15.5 15.5l1 2.5"/>',
    aquecido:'<path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-2 1-3 1.8-4 .3 1.6 1.2 2 2.2 2-1-2 0-4.5 0-6.5z"/>',
    ferido:'<path d="M5 19L19 5M14 5h5v5"/>',
    tocha:'<path d="M10 22l1-10h2l1 10"/><path d="M12 3c1.6 2 3 3.2 3 5.3a3 3 0 0 1-6 0C9 6.5 10.4 5 12 3z"/>',
    vazio:'<path d="M7 7l10 10M17 7L7 17"/>'};
  const svg=k=>'<svg viewBox="0 0 24 24">'+(IC[k]||IC.vazio)+'</svg>';

  /* medalhão: anel de ferro com a lâmina ao centro */
  const MED='<svg viewBox="0 0 44 44"><defs><radialGradient id="hxM" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#3a352d"/><stop offset="1" stop-color="#0c0b09"/></radialGradient><linearGradient id="hxA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2c0"/><stop offset=".5" stop-color="#8c8576"/><stop offset="1" stop-color="#4a463e"/></linearGradient></defs>'+
    '<circle cx="22" cy="22" r="20" fill="url(#hxM)" stroke="url(#hxA)" stroke-width="2.6"/><circle cx="22" cy="22" r="16.2" fill="none" stroke="rgba(0,0,0,.7)" stroke-width="1"/>'+
    '<path d="M22 8.5c-3.6 4-5.2 8.6-5.2 13.5s1.6 9.5 5.2 13.5c3.6-4 5.2-8.6 5.2-13.5S25.6 12.5 22 8.5z" fill="none" stroke="#e8e1cf" stroke-width="1.5"/><path d="M22 11v22" stroke="#e8e1cf" stroke-width="1.3"/></svg>';
  const hx=document.createElement('div');hx.id='hx';
  hx.innerHTML='<div class="vit rec"><div class="med">'+MED+'</div><div class="b hp"><u></u><i></i></div><div class="b st"><u></u><i></i></div><div class="b to off"><i></i></div><div class="est"></div></div>'+
    '<div class="bus"><div class="lin"></div><div class="r"></div><div class="obj"></div></div><div class="busD"><span class="dist"></span><span class="tp"></span></div>'+
    '<div class="obj2 vazio"><small>Objetivo</small><p></p></div>'+
    '<div class="cruz"><div class="sl c"></div><div class="sl d"></div><div class="sl e"></div><div class="sl b"></div></div><div class="prox"><div class="in"></div></div>'+
    '<div class="nome"><div class="it"></div><div class="ar"></div></div>'+
    '<div class="alm"><b><svg viewBox="0 0 24 24"><path d="M20 9c-1.5-4-6-5.5-9.5-3.5S6 12 9.5 13.5s6-1 4.5-3.5-5-1.2-5 .8"/><path d="M4 15c2 4 7 5.5 11 3.5"/></svg><span>0</span></b><small></small></div>';
  document.body.appendChild(hx);
  const $=s=>hx.querySelector(s),B={vit:$('.vit'),hp:$('.hp'),st:$('.st'),to:$('.to'),est:$('.est'),rosa:$('.bus .r'),obj:$('.bus .obj'),dist:$('.busD .dist'),tp:$('.busD .tp'),ob:$('.obj2'),obp:$('.obj2 p'),it:$('.nome .it'),ar:$('.nome .ar'),al:$('.alm'),alb:$('.alm b span'),als:$('.alm small')};
  const SL={c:$('.sl.c'),e:$('.sl.e'),d:$('.sl.d'),b:$('.sl.b')};
  const barra=el=>({el,v:el.querySelector('i'),r:el.querySelector('u'),f:1,rv:1,t:0,w:0});
  const hp=barra(B.hp),st=barra(B.st),to=barra(B.to);
  const larg=(o,w)=>{w=Math.round(w);if(o.w!==w){o.el.style.width=w+'px';o.w=w;}};
  const enche=(o,f,dt)=>{f=Math.max(0,Math.min(1,f));if(f<o.f-.002)o.t=.6;o.f=f;o.v.style.transform='scaleX('+f.toFixed(4)+')';
    if(!o.r)return;if(o.rv<f)o.rv=f;else if((o.t-=dt)<=0)o.rv=Math.max(f,o.rv-dt*.45);o.r.style.transform='scaleX('+o.rv.toFixed(4)+')';};

  /* bússola: rosa com marcas a cada 15°, letras nos pontos cardeais e colaterais */
  const PX=2.2;/* pixels por grau */const NOMES={0:'N',45:'NE',90:'L',135:'SE',180:'S',225:'SO',270:'O',315:'NO'};
  {let h='';for(let k=-1;k<=1;k++)for(let a=0;a<360;a+=15){const x=(a+k*360)*PX;h+=NOMES[a]!=null?'<b class="'+(a%90?'':'c')+'" style="left:'+x+'px">'+NOMES[a]+'</b>':'<i style="left:'+x+'px"></i>';}B.rosa.innerHTML=h;}
  const tec=id=>V8.tecla?(V8.tecla(id)||'').replace(/^Seta /,'').replace(/^Clique do meio$/,'M3'):'';
  const slot=(el,k)=>{if(el.k===k.key)return;el.k=k.key;
    el.innerHTML='<div class="in">'+(k.img&&V8.img?V8.img(k.img):svg(k.ic))+(k.n!=null?'<em>'+k.n+'</em>':'')+(k.kbd?'<kbd>'+k.kbd+'</kbd>':'')+'</div>'+(k.du!=null?'<span class="du" style="--d:'+k.du+'"><i></i></span>':'');
    el.classList.toggle('vz',!!k.vz);el.classList.toggle('aceso',!!k.aceso);};
  const ESC={pequeno:'Escudo pequeno',broquel:'Broquel',grande:'Escudo grande',torre:'Pavês'};
  let almas=-1,hpA=1,bateT=0,ultSt=1,calmoT=0,estAnt='',objAnt='',objT=0,armaAnt='',armaT=0,tpAnt='',tpT=0,yaw0=0;
  const estados=new Map();

  function tick(dt){if(!started||typeof player==='undefined')return;const p=player;
    /* vitais: crescem com o corpo */
    larg(hp,Math.min(460,150+p.maxHp*1.7));larg(st,Math.min(420,130+p.maxSt*1.5));
    const f=p.hp/p.maxHp;if(f<hpA-.004){bateT=.3;B.hp.classList.remove('bate');void B.hp.offsetWidth;B.hp.classList.add('bate');}hpA=f;enche(hp,f,dt);B.hp.classList.toggle('pouco',f<.25&&!p.dead);
    const sf=p.st/p.maxSt;enche(st,sf,dt);if(sf<.05&&ultSt>=.05){B.st.classList.remove('vazio');void B.st.offsetWidth;B.st.classList.add('vazio');}ultSt=sf;
    const acesa=p.torchOn||p.weapon==='tochaArma';B.to.classList.toggle('off',!acesa);if(acesa){larg(to,200);enche(to,(p.torch||0)/240,dt);}
    /* estados: pictograma sempre, palavra só quando acabou de aparecer */
    const L=[];if(p.wet>40)L.push('molhado');if(p.cold>60)L.push('gelando');if(p.bleed>0)L.push('sangrando');if(p.hunger<25)L.push('faminto');if(p.thirst<25)L.push('sede');if(V8.agachado)L.push('furtivo');
    const now=performance.now();for(const k of L)if(!estados.has(k))estados.set(k,now);for(const k of[...estados.keys()])if(!L.includes(k))estados.delete(k);
    const chave=L.map(k=>k+(now-estados.get(k)<3500?'+':'')).join();if(chave!==estAnt){estAnt=chave;
      B.est.innerHTML=L.map(k=>'<span class="'+(now-estados.get(k)<3500?'novo':'')+'">'+svg(k)+'<em>'+({sede:'com sede'}[k]||k)+'</em></span>').join('');}
    /* fora de luta e inteiro, as barras se recolhem */
    const luta=(typeof lockTarget!=='undefined'&&lockTarget&&!lockTarget.dead)||p.atkT>0||p.blocking||(V8.perigo&&V8.perigo>0);
    if(luta||f<.999||sf<.98||acesa||L.length)calmoT=0;else calmoT+=dt;B.vit.classList.toggle('fora',calmoT>5);
    /* bússola */
    const yaw=typeof camYaw==='number'?camYaw:p.yaw;let gr=((-(yaw)*180/Math.PI)%360+360+180)%360;/* 0 = norte (−z) */
    B.rosa.style.transform='translateX('+(220-(gr+360)*PX).toFixed(1)+'px)';
    let alvo=null;try{alvo=typeof compassTarget==='function'?compassTarget():null;}catch(e){}
    if(alvo&&p.zone==='vila'||alvo&&alvo.exit){const dx=alvo.x-p.pos.x,dz=alvo.z-p.pos.z,ga=((Math.atan2(dx,-dz)*180/Math.PI)+360)%360;let rel=((ga-gr+540)%360)-180;
      const lado=Math.abs(rel)>95;B.obj.classList.toggle('lado',lado);B.obj.style.display='';B.obj.style.left=(220+Math.max(-95,Math.min(95,rel))*PX).toFixed(1)+'px';const d=Math.hypot(dx,dz);B.dist.textContent=alvo.exit?'saída':d<8?'aqui':Math.round(d)+' m';}
    else{B.obj.style.display='none';B.dist.textContent='';}
    /* o tempo só aparece quando muda */
    const wx=document.getElementById('solarWx'),tpx=(wx&&wx.textContent)||'';if(tpx!==tpAnt){tpAnt=tpx;tpT=6;B.tp.textContent=tpx;}tpT-=dt;B.tp.classList.toggle('ve',tpT>0);
    /* objetivo: acende quando muda, esmaece depois */
    const qt=document.getElementById('questTxt'),ot=(qt&&qt.textContent||'').trim();if(ot!==objAnt){objAnt=ot;objT=9;B.obp.textContent=ot;}objT-=dt;B.ob.classList.toggle('vazio',!ot);B.ob.classList.toggle('calmo',objT<=0);
    /* cruz: ↑ munição · ← escudo · → arma · ↓ cinto */
    const w=WEAPONS[p.weapon]||{},am=w.ammo?(p[w.ammo]|0):null;
    slot(SL.c,w.ammo?{key:'c'+w.ammo+am+tec('municao'),ic:'vazio',img:w.ammo==='bolts'?'c:bolts':w.ammo==='arrows'?'c:arrows':'c:stones',n:am,vz:am===0,kbd:tec('municao')}:
      {key:'t'+(p.torchOn?1:0)+Math.ceil((p.torch||0)/24)+tec('tocha'),ic:'tocha',img:'w:tochaArma',n:p.torch>0?Math.ceil(p.torch/24):null,vz:!(p.torch>0),aceso:!!p.torchOn,kbd:tec('tocha')});
    const sh=p.shieldType||'pequeno';slot(SL.e,{key:'e'+sh+tec('escudo'),ic:'vazio',img:'s:'+sh,du:1,kbd:tec('escudo')});
    const du=typeof durability!=='undefined'&&durability[p.weapon]!=null&&typeof weaponMaxDur==='function'?Math.max(0,Math.min(1,durability[p.weapon]/weaponMaxDur(p.weapon))).toFixed(2):null;
    slot(SL.d,{key:'d'+p.weapon+du+tec('arma'),ic:'vazio',img:'w:'+p.weapon,du,kbd:tec('arma')});
    const CT=V8.cinto,ci=CT&&CT[V8.cintoI|0];
    if(ci){const n=ci.n(),nome=typeof ci.nome==='function'?ci.nome():ci.nome;slot(SL.b,{key:'b'+(ci.k||ci.id)+n+tec('usar'),ic:'vazio',img:ci.k,n,vz:n<=0,kbd:tec('usar')});
      const px=CT[((V8.cintoI|0)+1)%CT.length],pk=px&&px!==ci?px.k:'';const PX_=document.querySelector('#hx .prox .in');if(PX_.k!==pk){PX_.k=pk;PX_.innerHTML=pk&&V8.img?V8.img(pk):'';}
      const t=nome+'<small>×'+n+'</small>';if(B.it.t!==t)B.it.innerHTML=B.it.t=t;}
    /* o nome da arma aparece ao trocar, depois some */
    const an=(w.name||'')+(ESC[sh]?' · '+ESC[sh]:'');if(an!==armaAnt){armaAnt=an;armaT=5;B.ar.textContent=an;}armaT-=dt;B.ar.classList.toggle('calmo',armaT<=0&&!luta);
    /* almas */
    if(p.souls!==almas){if(almas>=0&&p.souls>almas){B.al.classList.remove('ganha');void B.al.offsetWidth;B.al.classList.add('ganha');}almas=p.souls;B.alb.textContent=(p.souls|0).toLocaleString('pt-BR');}
    const cs=(p.coins|0)+' cobres';if(B.als.t!==cs)B.als.textContent=B.als.t=cs;}
  let t0=performance.now();const loop=()=>{const n=performance.now();try{tick(Math.min(.1,(n-t0)/1000));}catch(e){if(!V8.hxErr){V8.hxErr=e;console.error('hud',e);}}t0=n;requestAnimationFrame(loop);};requestAnimationFrame(loop);
  V8.hud={tick};
}
