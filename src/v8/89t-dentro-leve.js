/* ---------- DENTRO DE CASA, SÓ A CASA ----------
   Dentro das casas que abrem, a câmera ainda olhava através das paredes para a vila inteira:
   cerca de 300 chamadas de desenho para mostrar uma sala. Enquanto quem joga está lá dentro,
   o que fica a mais de 24 m sai do quadro só durante o desenho e volta logo depois;
   nenhum módulo perde o controle do visible dos seus objetos. Montanha, céu, chão e água
   (raio acima de 60 m) ficam, para que a porta aberta mostre o lado de fora. */
{
  const R=24,_v=new THREE.Vector3();let lista=[],t=0,ativo=false;
  const monta=()=>{lista=[];const p=player.pos;scene.traverse(o=>{if(!(o.isMesh||o.isPoints||o.isLine)||!o.visible)return;if(o===P.g||V8.salmoura&&o.parent===V8.salmoura.grupo)return;/* em Salmoura uma malha guarda cópias da cidade toda; ela mesma escolhe o que mostrar */
      const g=o.geometry;if(!g)return;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;if(!b||b.radius>60)return;
      _v.copy(b.center).applyMatrix4(o.matrixWorld);const r=b.radius*o.matrixWorld.getMaxScaleOnAxis();if(r>60)return;
      if(Math.hypot(_v.x-p.x,_v.z-p.z)-r>R)lista.push(o);});};
  const _r=renderer.render;
  renderer.render=function(s,c){
    if(s!==scene)return _r.call(this,s,c);
    const dentro=player.zone==='vila'&&V8.dentroDeCasa&&V8.dentroDeCasa();
    if(!dentro){ativo=false;return _r.call(this,s,c);}
    const n=performance.now();if(!ativo||n-t>600){monta();t=n;ativo=true;}
    const off=[];for(const o of lista)if(o.visible){o.visible=false;off.push(o);}
    try{return _r.call(this,s,c);}finally{for(const o of off)o.visible=true;}};
  V8.dentroLeve={n:()=>lista.length,ativo:()=>ativo};
}

/* ---------- TELA ESCONDIDA NÃO SE DESENHA ----------
   As telas .overlay (título, morte, captura) se escondiam só com opacity:0: sumiam do olho mas
   continuavam no quadro, e o título, com o logo de cinco sombras e as névoas animadas, era
   repintado a cada quadro do jogo. Medido no M1 com a janela na frente: 4,7 FPS com o título
   transparente por cima, 37,7 sem ele. Depois do esmaecer, a tela sai do desenho. */
{
  const st=document.createElement('style');
  st.textContent='.overlay.hidden{visibility:hidden!important;transition:opacity 1.2s,visibility 0s linear 1.2s!important}.overlay:not(.hidden){transition:opacity 1.2s,visibility 0s!important}';
  document.head.appendChild(st);
}
