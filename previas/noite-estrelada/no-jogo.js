/* Liga o céu de ceu-noite.js ao jogo. Na prévia é injetado só na cópia de teste; aprovado, vira módulo de src/v8. */
{
  const ss=V8.ss,N=window.NOITE=CEU_NOITE(THREE,renderer,{raio:1600});N.liga=true;scene.add(N.raiz);
  const velhas=skyGroup.children.filter(o=>o.isPoints),tamanho=new THREE.Vector2();
  /* a luz da noite acompanha a fase da lua */
  const _sd=sampleDay;sampleDay=function(){const r=_sd();if(N.liga){const l=N.luaDe(gameDay,dayCycle.hour);N.lua=l;dayCycle.moonElev=l.dir.y;dayCycle.moonDir.copy(l.dir);if(l.dir.y<.12){dayCycle.moonDir.y=.12;dayCycle.moonDir.normalize();}}return r;};
  /* uma noite só: céu, névoa, serra e luz do chão puxados para o mesmo azul-ardósia, e mais escuros; o brilho relativo entre eles não muda de ordem */
  const DU=skyGroup.userData.dome.material.uniforms,ARD=[.66,1.02,1.62],LUZ=[.70,.94,1.72],claro=new THREE.Color(),tinta=new THREE.Vector3(),
    ard=(c,k,e,A=ARD)=>{const L=V8.lum(c);c.r+=(L*A[0]-c.r)*k;c.g+=(L*A[1]-c.g)*k;c.b+=(L*A[2]-c.b)*k;return c.multiplyScalar(e);};
  const _us=updateSky;updateSky=function(dt){_us(dt);const on=N.liga&&player.zone==='vila';N.raiz.visible=on;for(const v of velhas)v.visible=!on;moonMesh.scale.setScalar(on?1e-4:1);if(!on)return;
    const l=N.lua||N.luaDe(gameDay,dayCycle.hour),cob=V8.cover||0,noite=ss(.04,-.24,dayCycle.sunElev),limpo=1-ss(.30,.80,cob);
    const f=noite*(1-(V8.nuvens?V8.nuvens.cl.w:0)*.6),e=(a)=>1-(1-a)*f,luar=l.luz*ss(-.02,.2,l.dir.y)*limpo;
    DU.sunVis.value*=1-f*(1-Math.pow(l.luz,1.9));/* o clarão que o céu do jogo põe na lua também segue a fase */
    ard(DU.top.value,.70*f,e(.50));ard(DU.mid.value,.70*f,e(.58));ard(DU.hor.value,.62*f,e(.70));ard(scene.fog.color,.62*f,e(.70));scene.background.copy(scene.fog.color);ard(V8.aerial.hor.value,.62*f,e(.70));
    ard(hemi.color,.85*f,e(.62+.16*luar),LUZ);ard(hemi.groundColor,.75*f,e(.70),LUZ);ard(celestialLight.color,.80*f,1,LUZ);
    claro.copy(DU.hor.value).lerp(DU.mid.value,.4).multiplyScalar(1.45);{const m=Math.max(claro.r,claro.g,claro.b,1e-5);tinta.set(claro.r/m,claro.g/m,claro.b/m).lerp(new THREE.Vector3(1,1,1),.72);}
    renderer.getDrawingBufferSize(tamanho);N.anda({t:performance.now()/1000,dt,dia:gameDay,hora:dayCycle.hour,esc:noite*limpo,op:(1-ss(.40,.76,cob))*ss(.35,-.05,dayCycle.sunElev),alt:tamanho.y,olho:camera.position,claro,tinta,vento:.6+(weather.cur.wind||0)*2,nuvens:Math.min(.95,.34+cob*.9)});
moonHalo.visible=false;/* o clarão da lua agora é do próprio céu */
    if(dayCycle.sunElev<-.04)celestialLight.intensity*=1-f*(1-(.27+.45*luar));};
}
