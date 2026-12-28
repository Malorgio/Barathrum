/* ---------- V8.89zzz2 — UMA COLUNA SÓ PARA OS TEXTOS DO CENTRO ----------
   Pedido de 28/12/2026: ação, progresso, avisos, dica e ar do mergulho ficavam cada um numa altura fixa e se cobriam.
   Agora moram na mesma coluna, em cima do cinto, e quem aparece empurra os outros: por construção, nada se sobrepõe.
   A ordem é a hierarquia, de cima para baixo: o que se ouve, as opções abertas, o ar, o que se está fazendo, a ação do E, e o aviso, menor.
   Enquanto o corpo está ocupado, a ação espera; com as opções abertas, elas falam sozinhas.
   E a ação mostra o desenho do que ela dá ou da ferramenta que pede. */
{
  const css=document.createElement('style');css.textContent=`
  #v8col{position:fixed;left:50%;bottom:16.2vh;width:min(62vw,calc(100vw - 58vh));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:calc(var(--v8esc,1)*1.5vh);pointer-events:none;z-index:7}
  body.v8chefe #v8col{bottom:20.5vh}body.dlg #v8col,body.v8fala #v8col{bottom:19vh}body[data-ab="0"] #v8col{bottom:27vh}
  body #v8col#v8col>*{position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;margin:0!important;max-width:100%}
  body #v8col#v8col>.fora{display:none!important}
  body #v8col#v8col>#v8ar{width:calc(var(--v8esc,1)*24vh);height:max(4px,.55vh)}
  body #v8col#v8col>#fila,body #v8col#v8col>#tip{font-size:calc(var(--v8esc,1)*1.95vh);width:auto;color:#d2c7ad;padding:0!important}body #v8col#v8col>#tip span{font-size:calc(var(--v8esc,1)*1.95vh)!important}
  body #v8col#v8col>#v8faz{font-size:calc(var(--v8esc,1)*2.15vh);color:#ece5d4}body #v8col#v8col>#v8faz i{margin-top:.8vh}
  body #v8col#v8col>#v8seg{margin-top:calc(var(--v8esc,1)*-1vh)!important;font-size:calc(var(--v8esc,1)*1.6vh)}
  body #v8col#v8col>#prompt{padding:0 0 .7vh!important;max-width:none}
  #prompt .ia{position:relative;flex:none;width:calc(var(--v8esc,1)*4.4vh);height:calc(var(--v8esc,1)*4.4vh);margin:-1vh 0}#prompt .ia img,#prompt .ia svg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:brightness(1.35) drop-shadow(0 1px 2px #000)}#prompt .ia svg{inset:16%;width:68%;height:68%;fill:none;stroke:#e2d6b8;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  #prompt .ia.falta img{opacity:.32;filter:grayscale(1) brightness(1.2)}#prompt small{font-size:.78em;color:#c98f73;font-style:italic}
  `;document.head.appendChild(css);
  const col=document.createElement('div');col.id='v8col';document.body.appendChild(col);
  const $=id=>document.getElementById(id),E={};for(const id of['v8ouve','v8lista','v8ar','v8faz','prompt','v8seg','fila','tip']){const e=$(id);if(e){col.appendChild(e);E[id]=e;}else console.warn('coluna sem '+id);}
  const ligado=id=>{const e=E[id];if(!e)return false;if(id==='v8lista'||id==='fila'||id==='tip')return e.classList.contains('on');return+(e.style.opacity||0)>0;},ate={};
  const poe=(id,on,t)=>{const e=E[id];if(!e)return;if(on)ate[id]=t+320;/* some devagar, e só depois larga o lugar */const f=!(on||t<(ate[id]||0));if(e.f!==f){e.f=f;e.classList.toggle('fora',f);}};
  const passo=()=>{requestAnimationFrame(passo);const t=performance.now(),li=ligado('v8lista'),fz=ligado('v8faz'),cala=li||fz;
    if(cala){ate.prompt=ate.v8seg=0;}
    for(const id in E)poe(id,(id==='prompt'||id==='v8seg')&&cala?false:ligado(id),t);
    const fala=typeof dlgTimer!=='undefined'&&dlgTimer>0;if(col.fala!==fala){col.fala=fala;document.body.classList.toggle('v8fala',fala);}};requestAnimationFrame(passo);

  /* ================= O DESENHO DA AÇÃO ================= */
  const T={fogo:'<path d="M12 2.500c1 4 5.500 6 5.500 11a5.500 5.500 0 0 1-11 0c0-2.600 1.300-4 2.400-5.300.3 2 1.300 2.700 2.400 2.700C10.300 8 12.300 5 12 2.500z"/><path d="M5 21.500l14-2.500M5 19l14 2.500"/>',porta:'<path d="M5 21.500V9a7 7 0 0 1 14 0v12.500zM12 2v19.500"/><path d="M9.800 13v1.800M14.200 13v1.800"/>',fala:'<path d="M3 5h18v11h-9l-5 4.500V16H3z"/>',mao:'<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11V3.800a1.500 1.500 0 0 1 3 0V11V5.500a1.500 1.500 0 0 1 3 0V14c0 4.500-2.500 7.500-6 7.500S6 19 4.500 15.500L3.200 12.800a1.500 1.500 0 0 1 2.700-1.300L8 14"/>',ler:'<path d="M12 6C9.500 4 6 3.800 3 4.500V19c3-.7 6.500-.5 9 1.500 2.500-2 6-2.200 9-1.500V4.500c-3-.7-6.500-.5-9 1.500zM12 6v14.500"/>',sobe:'<path d="M7 2v20M17 2v20M7 6h10M7 11h10M7 16h10"/>',olho:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>',barco:'<path d="M2.500 15h19l-3 5.500h-13zM12 15V3l7 9.500h-7"/>',sono:'<path d="M20 14.500A8.500 8.500 0 1 1 10 3.500a7 7 0 0 0 10 11z"/>',moeda:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500v9M9.500 9.500h4a1.700 1.700 0 0 1 0 3h-3"/>',agua:'<path d="M12 3c3 4.500 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6.500 6-11z"/>'};
  const mach=['machadoLenha','machadinha','machado'],lam=['facao','adaga','foice','espada'],tem=L=>L.find(w=>ownedWeapons.has(w)),fer=(L,p)=>{const w=tem(L);return{img:'w:'+(w||p),falta:!w};};
  /* verbo → desenho. Com ferramenta: a que você leva; sem ela, apagada, e o texto diz qual falta */
  const REG=[[/^Coletar|^Cortar lenha|^Rachar/,()=>fer(mach,'machadoLenha')],[/^Minerar|minério/i,()=>fer(['picareta'],'picareta')],[/^Pescar/,()=>({img:V8.ITENS['g:peixe']?'g:peixe':null,svg:'agua'})],[/^(Carcaça|Esfolar|Cortar)/,()=>fer(lam,'facao')],[/^Recolher resíduo/,()=>({img:'g:residuo'})],
    [/^(Encher|Beber|Ferver)/,()=>({img:'c:water'})],[/^(Lavar)/,()=>({svg:'agua'})],[/^(Colher)/,l=>({img:/erva/i.test(l)?'c:herb':/plantaç/i.test(l)?'c:food':'g:fruto'})],[/feno/i,()=>({svg:'mao'})],[/^(Descansar|Sentar|Aquecer|Secar|Assar|Acender|Reacender|Atiçar)/,()=>({svg:'fogo'})],[/^(Dormir|Deitar)/,()=>({svg:'sono'})],
    [/^(Entrar|Sair|Abrir|Bater|Trancar|Destrancar|Voltar)/,()=>({svg:'porta'})],[/^(Falar|Ouvir|Pedir|Perguntar|Conversar)/,()=>({svg:'fala'})],[/^(Ler|Ver receitas)/,()=>({svg:'ler'})],[/^(Subir|Descer)/,()=>({svg:'sobe'})],[/^(Olhar|Procurar|Revistar|Revirar|Ver|Espiar)/,()=>({svg:'olho'})],[/^(Embarcar|Remar)/,()=>({svg:'barco'})],[/^(Comprar|Negociar|Vender|Pagar)/,()=>({svg:'moeda'})]];
  const flora=()=>V8.flora&&V8.flora.ESP||[],nomes=new Map();let chaveDe=null;const porNome=n=>{/* "Pegar X", "Usar X", "Beber X": acha o item pelo nome */if(!chaveDe){chaveDe=new Map();for(const k in V8.ITENS){const m=(V8.nomeDe(k)||'').split(',')[0].toLowerCase();if(m&&!chaveDe.has(m))chaveDe.set(m,k);}}n=n.toLowerCase().replace(/^(o|a|os|as|um|uma) /,'').replace(/[.…]$/,'').split(',')[0].trim();return chaveDe.get(n)||null;};
  const VERBO=/^(Pegar:?|Usar|Beber|Comer|Tomar|Preparar|Afiar com|Costurar com|Reparar com|Segurar o veneno com|Amarrar com|Acender|Fazer)\s+(.+)$/;
  const acha=it=>{const l=it.label||'';let q=null;if(it.ico)return{img:it.ico};const c=/^(Colher|Olhar) (.+)$/.exec(l);if(c&&it.x!==undefined&&V8.flora&&V8.flora.MANCHAS){const m=V8.flora.MANCHAS.find(m=>m.x===it.x&&m.z===it.z);if(m)return c[1]==='Colher'?{img:'g:'+m.e.id}:{svg:'olho'};}
    const v=VERBO.exec(l);if(v){const k=porNome(v[2]);if(k)return{img:k};if(/tocha/i.test(v[2]))return{img:'w:tochaArma'};if(/^Pegar/.test(v[1]))return{svg:'mao'};}
    for(const[r,f]of REG)if(r.test(l)){q=f(l);break;}return q||{svg:'mao'};};
  /* chamado pelo jogo a cada quadro (game-source, HUD): devolve o texto pronto, guardado por rótulo e pelo que se leva */
  let ult='',res='';V8.acaoHtml=it=>{const k=it.label+'|'+(it.x|0)+'|'+ownedWeapons.size;if(k===ult)return res;ult=k;let a;try{a=acha(it);}catch(e){a={svg:'mao'};}
    const t=a.img&&V8.img?V8.img(a.img):'<svg viewBox="0 0 24 24">'+(T[a.svg]||T.mao)+'</svg>';return res='<span class="ia'+(a.falta?' falta':'')+'">'+t+'</span><span>'+it.label+'</span>'+(a.falta?'<small>sem '+(V8.nomeDe(a.img)||'ferramenta').split(',')[0].toLowerCase()+'</small>':'');};
  V8.coluna={E,acha,porNome};
}
