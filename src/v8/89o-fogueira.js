/* ---------- SENTAR NA FOGUEIRA E LEVANTAR DA MORTE ----------
   Abriu a fogueira: o corpo vira para o fogo e senta devagar no chão, joelhos altos,
   antebraços sobre os joelhos. Fechou: levanta no mesmo ritmo. Ao morrer, acorda já
   sentado junto da fogueira e se levanta devagar, com a frase "A Morte não garante fuga".
   É uma camada por cima da passada (50-andar): mistura a pose sentada com o que a passada
   calculou, de 0 (em pé) a 1 (sentado). Enquanto houver pose, o corpo não anda. */
{
  const {clamp,mix}=V8,ss=t=>t*t*(3-2*t);
  let s=0,alvo=0,vel=1/1.9,trava=null,espera=0;
  const css=document.createElement('style');css.textContent=`
  #v8frase{position:fixed;left:0;right:0;top:44%;z-index:40;text-align:center;padding:22px 0 24px;pointer-events:none;opacity:0;transition:opacity 1.4s ease;
    background:linear-gradient(90deg,transparent,rgba(4,3,3,.62) 24%,rgba(4,3,3,.62) 76%,transparent)}
  #v8frase.ve{opacity:1}
  body.v8frase #areaTitle,body.v8frase #loc{opacity:0!important;visibility:hidden!important}
  #v8frase b{display:block;font:400 clamp(26px,3.2vw,44px) Cinzel,serif;letter-spacing:.2em;color:#e6dcc8;text-shadow:0 2px 6px #000;font-weight:400}
  #v8frase i{display:block;width:min(420px,40vw);height:1px;margin:14px auto 0;background:linear-gradient(90deg,transparent,rgba(151,48,41,.85),transparent)}
  `;document.head.appendChild(css);
  const fr=document.createElement('div');fr.id='v8frase';fr.innerHTML='<b></b><i></i>';document.body.appendChild(fr);
  const frase=(t,ms)=>{fr.firstChild.textContent=t;fr.classList.add("ve");document.body.classList.add("v8frase");clearTimeout(fr._t);fr._t=setTimeout(()=>{fr.classList.remove("ve");setTimeout(()=>document.body.classList.remove("v8frase"),1400);},ms);};

  const fogo=()=>{const b=typeof bfSpot!=='undefined'?bfSpot:{x:0,z:0};return b;};
  const viraProFogo=()=>{const b=fogo(),dx=b.x-player.pos.x,dz=b.z-player.pos.z;if(Math.hypot(dx,dz)<.2)return;
    const y=Math.atan2(dx,dz);player.yaw=y;if(P&&P.g)P.g.rotation.y=y;};
  const senta=()=>{if(alvo===1)return;alvo=1;vel=1/1.9;trava=player.pos.clone();viraProFogo();};
  const levanta=(dur=1.6,depois=0)=>{alvo=0;vel=1/dur;espera=depois;};
  V8.fogueira={senta,levanta,estado:()=>s,frase};

  /* fogueira aberta = sentado */
  let bfEra=false;setInterval(()=>{const el=document.getElementById('bonfireUI');const ab=!!(el&&el.classList.contains('open'));if(ab!==bfEra){bfEra=ab;if(ab)senta();else if(!player.dead)levanta(1.6);}},100);

  /* morte: acorda sentado ao lado do fogo e levanta devagar */
  const _m=V8.morte;
  if(_m)V8.morte=function(volta){_m(()=>{volta();s=1;alvo=1;trava=player.pos.clone();viraProFogo();
    setTimeout(()=>{levanta(2.6);frase('A Morte não garante fuga',4200);},900);});};

  const lp=(o,x,y,z,k)=>{o.rotation.x=mix(o.rotation.x,x,k);o.rotation.y=mix(o.rotation.y,y,k);o.rotation.z=mix(o.rotation.z,z,k);o.updateMatrix&&o.updateMatrix();};
  const _p=V8.poseAll;
  V8.poseAll=function(dt){_p(dt);if(!(dt>0))return;dt=Math.min(dt,.05);
    if(espera>0)espera-=dt;else s=clamp(s+(alvo>s?1:-1)*vel*dt,0,1);if(Math.abs(alvo-s)<1e-3)s=alvo;
    if(s<=0){trava=null;return;}
    if(trava){player.pos.x=trava.x;player.pos.z=trava.z;player.vel.set(0,0,0);for(const k of['KeyW','KeyA','KeyS','KeyD'])keys[k]=false;}
    const k=P,J=k.J,m=k.m8;if(!k||!J||!m)return;
    /* dobra primeiro os joelhos, depois desce a bacia: sentar devagar, sem cair */
    const a=ss(clamp(s*1.35,0,1)),b=ss(clamp((s-.18)/.82,0,1)),c=ss(clamp((s-.35)/.65,0,1));
    k.hips.position.y=mix(k.hips.position.y,m.hips*.19,b);k.hips.position.x*=1-b;
    lp(k.hips,-.12,0,0,b);
    lp(k.legL,-1.8,0,-.2,a);lp(k.legR,-1.8,0,.2,a);
    lp(J.kneeL,2.4,0,0,a);lp(J.kneeR,2.4,0,0,a);
    lp(J.ankleL,-.52,0,.1,a);lp(J.ankleR,-.52,0,-.1,a);
    lp(k.waist,.16,0,0,b);lp(k.torso,.42,0,0,c);
    lp(k.armL,-1.02,.18,-.12,c);lp(k.armR,-1.02,-.18,.12,c);
    lp(J.elbowL,-.78,0,.1,c);lp(J.elbowR,-.78,0,-.1,c);
    if(J.wristL)lp(J.wristL,.25,0,0,c);if(J.wristR)lp(J.wristR,.25,0,0,c);
    k.hips.updateMatrix&&k.hips.updateMatrix();
  };
}
