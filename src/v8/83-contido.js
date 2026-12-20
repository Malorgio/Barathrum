/* ---------- V8.18 — TELA CONTIDA ----------
   Em paz, quase nada. Na luta, uma barra por vez, com o rastro do último golpe.
   Na morte, uma linha só, e quem decide a hora de acordar é quem joga. */
{
  const css=document.createElement('style');css.textContent=`
   body.playing #v8cinto{transition:opacity .9s;gap:20px}body.v8paz #v8cinto{opacity:calc(var(--v8op,1)*.5)}body.v8paz #v8cinto::before{opacity:0}body #v8cinto .q{width:60px;height:60px;margin-bottom:2px}
   #v8cinto .nm{min-height:20px;display:block;position:relative}#v8cinto .nm em{font-style:normal;position:absolute;right:0;bottom:84px;white-space:nowrap;opacity:0;transition:opacity .5s}#v8cinto div:first-child .nm em{bottom:108px}#v8cinto.diz .nm em{opacity:1}#v8cinto .nm b{font:500 17px Alegreya Sans,sans-serif;color:var(--osso)}
   body.v8paz #v8cinto.diz{opacity:var(--v8op,1)}
   /* ---- chefe e alvo ---- */
   body #bossBar{bottom:max(11.5%,92px)!important;width:min(590px,62vw);text-align:left}body #bossBar span{font:400 23px/1.2 Cinzel,serif!important;letter-spacing:.04em!important;text-indent:0!important;text-transform:none!important;color:var(--osso)!important;text-shadow:0 1px 3px #000,0 0 12px #000!important}
   body #bossBar .bar,body #targetHud .tbar{position:relative;overflow:visible;height:7px;margin-top:9px;background:rgba(8,6,5,.80);border:0;border-top:1px solid rgba(143,122,85,.55);border-bottom:1px solid rgba(0,0,0,.6);box-shadow:none;border-radius:0}
   body #bossBar .bar i,body #targetHud .tbar i{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 50%;transition:transform .12s;background:linear-gradient(#a3302a,#5f1214);border-radius:0}body #bossBar .bar i.ra,body #targetHud .tbar i.ra{background:#b98a6a;opacity:.55;transition:none}
   body #targetHud{top:auto!important;bottom:max(11.5%,92px);width:max-content;min-width:min(300px,44vw);max-width:80vw;white-space:nowrap;text-align:left;background:none!important;padding:0!important;box-shadow:none!important}body #targetHud b{font:400 19px/1.2 Alegreya,serif!important;letter-spacing:0!important;text-indent:0!important;text-transform:none!important;color:var(--osso)!important;text-shadow:0 1px 3px #000,0 0 12px #000!important;display:inline}body #targetHud span{display:inline!important;font:400 17px Alegreya,serif!important;letter-spacing:0!important;text-indent:0!important;text-transform:none!important;color:var(--nota)!important;margin:0 0 0 10px!important}body #targetHud .tbar{width:100%;height:5px;margin:6px 0 0}
   body.v8chefe #targetHud{opacity:0!important}body.v8luta #prompt{bottom:25%!important}body.v8luta #dialogue{bottom:34%!important;background:none!important;box-shadow:none!important;border:0!important}body.v8pag #bossBar,body.v8pag #targetHud,body:has(#death:not(.hidden)) #dialogue{visibility:hidden}
   /* ---- morte ---- */
   body #death{background:rgba(5,4,3,.80)!important;transition:opacity 1.4s;padding:0}body #death .logo{width:100%;margin:0;padding:.14em 0 .16em;text-align:center;font:400 clamp(34px,6.2vw,84px)/1.25 Cinzel,serif!important;letter-spacing:.06em!important;text-indent:.06em;white-space:nowrap;color:#a8342c!important;text-shadow:0 0 34px rgba(122,29,31,.55)!important;background:linear-gradient(90deg,transparent,#7a1d1f 30%,#7a1d1f 70%,transparent) top/100% 1px no-repeat,linear-gradient(90deg,transparent,#7a1d1f 30%,#7a1d1f 70%,transparent) bottom/100% 1px no-repeat}
   body #death .sub{font:400 22px/1.4 Alegreya,serif!important;font-style:normal!important;letter-spacing:0!important;text-indent:0!important;text-transform:none!important;color:var(--texto)!important;margin-top:24px;max-width:86vw;text-align:center;opacity:1!important}
   #v8acorda{position:absolute;left:0;right:0;bottom:10%;text-align:center;font:400 20px Alegreya,serif;color:var(--texto);opacity:0;transition:opacity .8s}#v8acorda.ve{opacity:1}#v8acorda .v8t{margin-right:10px}
   body.v8cal #death,body.v8cal #v8acorda{transition:none}`;document.head.appendChild(css);
  const $=id=>document.getElementById(id),rastro=b=>{const r=document.createElement('i');r.className='ra';b.parentNode.insertBefore(r,b);return{b,r,v:1,q:null,t:0};};
  const CH=rastro($('bossHp')),AL=rastro($('targetHp'));let ultimo=0,alvo=null;
  const mede=(o,e)=>{const f=V8.clamp(e.hp/e.maxHp,0,1);if(o.q!==e){o.q=e;o.v=o.f=f;o.t=0;o.r.style.transform='scaleX('+f+')';}if(f<o.f-.001)o.t=.65;o.f=f;};
  const _sb=showBossBar;showBossBar=function(e){_sb(e);mede(CH,e);ultimo=performance.now();};
  const _ut=updateTargetHud;updateTargetHud=function(a){_ut(a);const e=lockTarget&&!lockTarget.dead?lockTarget:a;alvo=e&&!e.dead?e:null;if(alvo)mede(AL,alvo);};
  let cl='';const corre=(o,dt)=>{if((o.t-=dt)>0||o.v<=o.f)return;o.v=Math.max(o.f,o.v-dt*.55);o.r.style.transform='scaleX('+o.v.toFixed(4)+')';};
  const _t=V8.tickPoderes;V8.tickPoderes=function(dt){_t(dt);if(CH.q)corre(CH,dt);if(AL.q)corre(AL,dt);const c=performance.now()-ultimo<300,l=c||!!alvo,k=(c?1:0)+(l?2:0);if(k!==cl){cl=k;document.body.classList.toggle('v8chefe',c);document.body.classList.toggle('v8luta',l);}};

  /* acordar: tecla, clique, toque ou botão; nada de susto por tecla que já vinha apertada */
  const aco=document.createElement('div');aco.id='v8acorda';$('death').appendChild(aco);
  V8.morte=function(volta){const t0=performance.now();let fim=false;aco.classList.remove('ve');
    const vai=()=>{if(fim||performance.now()-t0<1500)return;fim=true;clearInterval(iv);removeEventListener('keydown',tc,true);removeEventListener('pointerdown',vai,true);aco.classList.remove('ve');volta();};
    const tc=e=>{if(!e.repeat&&!/^(Shift|Control|Alt|Meta)/.test(e.code)){if(performance.now()-t0>=1500){e.preventDefault();e.stopImmediatePropagation();}vai();}};let pad=true;
    const iv=setInterval(()=>{const t=performance.now()-t0;if(t>1500&&!aco.classList.contains('ve')){aco.innerHTML=document.body.classList.contains('touch')?'Toque para acordar na fogueira':'<span class="v8t">'+V8.tecla('interagir')+'</span>acordar na fogueira';aco.classList.add('ve');}
      const g=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean),b=!!(g&&g.buttons[0]&&g.buttons[0].pressed);if(b&&!pad)vai();pad=b;},60);
    addEventListener('keydown',tc,true);addEventListener('pointerdown',vai,true);};
}
