/* Liga o céu de ceu-noite.js ao jogo. Na prévia é injetado só na cópia de teste; aprovado, vira módulo de src/v8. */
{
  const ss=V8.ss,N=window.NOITE=CEU_NOITE(THREE,renderer,{raio:1600});N.liga=true;scene.add(N.raiz);
  const velhas=skyGroup.children.filter(o=>o.isPoints),tamanho=new THREE.Vector2();
  /* a luz da noite acompanha a fase da lua */
  const _sd=sampleDay;sampleDay=function(){const r=_sd();if(N.liga){const l=N.luaDe(gameDay,dayCycle.hour);N.lua=l;dayCycle.moonElev=l.dir.y;dayCycle.moonDir.copy(l.dir);if(l.dir.y<.12){dayCycle.moonDir.y=.12;dayCycle.moonDir.normalize();}}return r;};
  const _us=updateSky;updateSky=function(dt){_us(dt);const on=N.liga&&player.zone==='vila';N.raiz.visible=on;for(const v of velhas)v.visible=!on;moonMesh.scale.setScalar(on?1e-4:1);if(!on)return;
    const l=N.lua||N.luaDe(gameDay,dayCycle.hour),cob=V8.cover||0,noite=ss(.04,-.24,dayCycle.sunElev),limpo=1-ss(.30,.80,cob);
    renderer.getDrawingBufferSize(tamanho);N.anda({t:performance.now()/1000,dt,dia:gameDay,hora:dayCycle.hour,esc:noite*limpo,op:(1-ss(.40,.76,cob))*ss(.35,-.05,dayCycle.sunElev),alt:tamanho.y,olho:camera.position});
moonHalo.visible=false;/* o clarão da lua agora é do próprio céu */
    if(dayCycle.sunElev<-.04)celestialLight.intensity*=.50+.95*l.luz*ss(-.02,.2,l.dir.y);};
}
