/* ---------- SENTAR NA FOGUEIRA E LEVANTAR DA MORTE ----------
   Abriu a fogueira: o corpo vira para o fogo e senta devagar no chão, joelhos altos,
   antebraços sobre os joelhos. Fechou: levanta no mesmo ritmo. Ao morrer, acorda já
   sentado junto da fogueira e se levanta devagar, com a frase "A Morte não garante fuga".
   É uma camada por cima da passada (50-andar): mistura a pose sentada com o que a passada
   calculou, de 0 (em pé) a 1 (sentado). Enquanto houver pose, o corpo não anda. */
{
  const {clamp,mix}=V8,ss=t=>t*t*(3-2*t);
  let trava=null;
  const css=document.createElement('style');css.textContent=`
  #v8frase{position:fixed;left:0;right:0;top:44%;z-index:40;text-align:center;padding:22px 0 24px;pointer-events:none;opacity:0;transition:opacity 1.4s ease;
    background:none}
  #v8frase.ve{opacity:1}
  body.v8frase #areaTitle,body.v8frase #loc{opacity:0!important;visibility:hidden!important}
  #v8frase b{display:block;font:400 clamp(26px,3.2vw,44px) Cinzel,serif;letter-spacing:.2em;color:#f0e7d4;text-shadow:0 0 3px #000,0 2px 8px #000,0 0 26px rgba(0,0,0,.85);font-weight:400}
  #v8frase i{display:block;width:min(420px,40vw);height:1px;margin:14px auto 0;background:linear-gradient(90deg,transparent,rgba(151,48,41,.85),transparent)}
  `;document.head.appendChild(css);
  const fr=document.createElement('div');fr.id='v8frase';fr.innerHTML='<b></b><i></i>';document.body.appendChild(fr);
  const frase=(t,ms)=>{fr.firstChild.textContent=t;fr.classList.add("ve");document.body.classList.add("v8frase");clearTimeout(fr._t);fr._t=setTimeout(()=>{fr.classList.remove("ve");setTimeout(()=>document.body.classList.remove("v8frase"),1400);},ms);};

  const fogo=()=>{const b=typeof bfSpot!=='undefined'?bfSpot:{x:0,z:0};return b;};
  const viraProFogo=()=>{const b=fogo(),dx=b.x-player.pos.x,dz=b.z-player.pos.z;if(Math.hypot(dx,dz)<.2)return;
    const y=Math.atan2(dx,dz);player.yaw=y;if(P&&P.g)P.g.rotation.y=y;};
  /* sentar e levantar vêm dos clipes de referência (89r): GroundSit de Quaternius, CC0 */
  const A=()=>V8.anima;let sentado=false;
  const senta=()=>{if(sentado)return;sentado=true;trava=player.pos.clone();trava.em=player.zone;viraProFogo();A().toca(P,'GroundSit_Enter',{depois:'GroundSit_Idle_Loop',entra:.35,vel:.9});};
  const levanta=(vel=1,depois=0)=>{if(!sentado)return;setTimeout(()=>A().toca(P,'GroundSit_Exit',{entra:.15,vel,fim:()=>{A().solta(P,.35);sentado=false;setTimeout(()=>{if(!sentado)trava=null;},350);}}),depois*1000);};
  const estado=()=>A().ativo(P)?1:0;
  V8.fogueira={senta,levanta,estado,frase};

  /* fogueira aberta = sentado */
  let bfEra=false;setInterval(()=>{const el=document.getElementById('bonfireUI');const ab=!!(el&&el.classList.contains('open'));if(ab!==bfEra){bfEra=ab;if(ab)senta();else if(!player.dead)levanta(1);}},100);

  /* morte: acorda sentado ao lado do fogo e levanta devagar */
  const _m=V8.morte;
  if(_m)V8.morte=function(volta){_m(()=>{volta();sentado=true;trava=player.pos.clone();trava.em=player.zone;viraProFogo();A().toca(P,'GroundSit_Idle_Loop',{entra:.01});
    setTimeout(()=>{levanta(.75);frase('A Morte não garante fuga',4600);},900);});};

  /* enquanto houver pose, o corpo não sai do lugar */
  const _p=V8.poseAll;
  V8.poseAll=function(dt){_p(dt);/* quem viaja pela fogueira levanta: sem isto o corpo era puxado para o lugar dela já na outra zona, e em Lumia caía */if(trava&&trava.em!==player.zone){trava=null;if(sentado||A().ativo(P))A().solta(P,.1);sentado=false;}if(trava&&(sentado||A().ativo(P))){player.pos.x=trava.x;player.pos.z=trava.z;player.vel.set(0,0,0);for(const k of['KeyW','KeyA','KeyS','KeyD'])keys[k]=false;}};
}
