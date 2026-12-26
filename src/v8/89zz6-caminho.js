/* ---------- V8.89zz6 — A ESTRADA À FRENTE ----------
   Cada cidade começava a carregar a 900 m, em círculo, e nascia pronta no meio da estrada. Aqui uma fila só decide a próxima:
   pesa a distância, o rumo de quem anda e o olhar, e carrega uma por vez, antes de a cidade virar foco. */
caminho:{
  const OB=(V8.obras||[]).filter(o=>(o.zona||'vila')==='vila');if(!OB.length)break caminho;
  const LUG=[['Aldermere',()=>({x:0,z:-20})],['Aurelia',()=>V8.nordeste&&V8.nordeste.F],['Ferrugal',()=>V8.noroeste&&V8.noroeste.F],['Hrafnvik',()=>({x:1640,z:-3100})],['Derradeira',()=>V8.oeste&&V8.oeste.F],['Ukhumar',()=>V8.sudeste&&V8.sudeste.F],['Salmoura',()=>({x:-300,z:2230})],['Vila do Nevoeiro',()=>({x:-3980,z:350})]];
  const C=[];for(const[n,f]of LUG){const p=f();if(!p)continue;const x=p.x??p.X,z=p.z??p.Z,o=OB.filter(o=>{try{return o.perto(x,z)&&!o.perto(9e5,9e5);}catch(e){return false;}});if(o.length)C.push({n,x,z,o,ini:0,fim:0,d0:0,d1:0});}
  const K=V8.caminho={C,ligado:!/[?&]caminho=0/.test(location.search),LONGE:1900,PERTO:950,vx:0,vz:0,atual:null};
  const pronta=c=>c.o.every(o=>{try{return o.pronta();}catch(e){return true;}});
  let px=null,pz=0,t=0;
  K.nota=(c,x,z)=>{const dx=c.x-x,dz=c.z-z,d=Math.hypot(dx,dz)||1,v=Math.hypot(K.vx,K.vz),rumo=v>.6?(dx*K.vx+dz*K.vz)/(d*v):0,D=camera.getWorldDirection(dir),lh=Math.hypot(D.x,D.z)||1,olho=(dx*D.x+dz*D.z)/(d*lh);
    /* quem corre para lá ganha até 700 m de dianteira; quem só olha, 250 */
    return d-Math.max(0,rumo)*Math.min(700,v*70)-Math.max(0,olho)*250;};
  const dir=new THREE.Vector3();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(player.zone!=='vila'||!started||dt<=0){px=null;return;}
    const p=player.pos;if(px!==null){const vx=(p.x-px)/dt,vz=(p.z-pz)/dt;if(Math.hypot(vx,vz)<40){const a=Math.min(1,dt*.8);K.vx+=(vx-K.vx)*a;K.vz+=(vz-K.vz)*a;}}px=p.x;pz=p.z;
    if((t-=dt)>0)return;t=.5;const agora=performance.now();
    for(const c of C)if(!c.fim&&pronta(c)){c.fim=agora;c.d1=Math.hypot(c.x-p.x,c.z-p.z);}
    if(!K.ligado)return;if(K.atual&&!K.atual.fim&&agora-K.atual.ini<120000)return;K.atual=null;
    /* no meio de uma luta nada novo começa a carregar */
    if(typeof V8.emLuta==='function'?V8.emLuta():document.body.classList.contains('v8luta'))return;
    let m=null,mn=1e9;for(const c of C){if(c.fim)continue;const q=K.nota(c,p.x,p.z);if(q<mn){mn=q;m=c;}}
    if(m&&mn<1250&&Math.hypot(m.x-p.x,m.z-p.z)<K.LONGE){m.ini=agora;m.d0=Math.hypot(m.x-p.x,m.z-p.z);K.atual=m;for(const o of m.o)try{Promise.resolve(o.monta()).catch(()=>{});}catch(e){console.warn('caminho',m.n,e);}}};
}
