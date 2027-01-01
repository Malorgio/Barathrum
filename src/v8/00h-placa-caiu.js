/* ---------- V8.00h — A PLACA DE VÍDEO CAIU ----------
   O Mac pode tirar a placa do jogo (memória cheia, sono, troca de tela). A imagem some, e antes o mundo seguia andando no escuro,
   sem guardar nada e sem dizer o que houve. Agora, na hora da queda:
   1. guarda o progresso (saveGame, com todas as camadas que os outros módulos puseram nele);
   2. para o mundo: nenhum quadro novo, e as teclas e o mouse não chegam ao jogo;
   3. mostra um aviso com um botão só, que abre o jogo de novo.
   Por que abrir de novo, e não seguir: o reflexo do céu, as árvores de longe e as paredes de Aurelia são pintados uma vez dentro da
   placa. Quando ela volta, voltam vazios. Abrir de novo refaz tudo.
   Registrado cedo, antes de 70-comandos: assim o teclado para aqui primeiro, e a queda durante a carga também é avisada.
   Para provar: renderer.getContext().getExtension('WEBGL_lose_context').loseContext(). */
{
  let caiu=false;
  const css=document.createElement('style');css.textContent=`
   #v8placa{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:var(--b-fundo);color:var(--b-texto);font-family:var(--b-f-serif);cursor:default}
   #v8placa .cx{width:min(440px,88vw);display:grid;gap:var(--b-e4);justify-items:start}
   #v8placa h2{font:400 var(--b-t-titulo)/1.2 var(--b-f-titulo);margin:0;color:var(--b-texto)}
   #v8placa p{font-size:var(--b-t-corpo);line-height:1.5;margin:0;color:var(--b-texto-2)}
   #v8placa button{min-height:46px;margin-top:var(--b-e2);padding:8px 20px;background:none;border:1px solid var(--b-ouro-fio);color:var(--b-texto);font:400 19px var(--b-f-serif);cursor:pointer}
   #v8placa button:hover,#v8placa button:focus-visible{border-color:var(--b-ouro);outline:1px solid var(--b-ouro)}`;
  document.head.appendChild(css);
  const mostra=(jogando,guardou)=>{const d=document.createElement('div');d.id='v8placa';d.setAttribute('role','alertdialog');d.setAttribute('aria-labelledby','v8placaT');
    d.innerHTML='<div class="cx"><h2 id="v8placaT">A imagem caiu</h2><p>A placa de vídeo do computador parou e o jogo perdeu a imagem.</p><p>'+
      (!jogando?'Abra o jogo de novo para continuar.':guardou?'Seu progresso foi guardado agora. Abra o jogo de novo e escolha Continuar.':'Não deu para guardar este momento. Ao continuar, você volta ao último ponto guardado.')+
      '</p><button type="button">Abrir o jogo de novo</button></div>';
    const b=d.querySelector('button');b.onclick=()=>location.reload();document.body.appendChild(d);b.focus({preventScroll:true});};
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(caiu)return;caiu=true;
    const i=renderer.info.render;V8.lost={ms:Math.round(performance.now()),msg:e.statusMessage,quadro:i.frame,calls:i.calls,tri:i.triangles};
    let jogando=false,guardou=false;try{jogando=!!started;guardou=jogando&&saveGame()===true;}catch(x){console.error('placa',x);}V8.lost.guardou=guardou;
    window.requestAnimationFrame=()=>0;/* o quadro que já estava na fila ainda roda; depois dele, mais nenhum */
    if(document.pointerLockElement)document.exitPointerLock();
    mostra(jogando,guardou);});
  /* com o aviso aberto, tecla e mouse são dele; Cmd e Ctrl passam, para recarregar ou sair pelo menu */
  for(const n of['keydown','keyup','mousedown','mouseup','mousemove','wheel','click','contextmenu'])addEventListener(n,e=>{if(!caiu||e.metaKey||e.ctrlKey)return;
    const a=document.getElementById('v8placa');if(a&&a.contains(e.target)&&(n!=='keydown'||e.key==='Enter'||e.key===' ')){if(n!=='click')e.stopPropagation();return;}
    e.preventDefault();e.stopImmediatePropagation();},true);
}
