/* ---------- LOADING COM IMAGEM + ARCO FORA DA MIRA (Felipe, 30/12, branch Muse) ----------
   Screenshot real: carta "O Cerco dos Afilhados" abria sem a imagem central e o arco em
   primeira pessoa ficava sobreposto ao retículo. A carta já escolhia dados/itens/w_lanca.png;
   o que faltava era garantia: se o pedido falhasse uma vez, o centro ficava vazio para sempre,
   sem retry e sem log. Aqui a imagem da carta é vigiada até pintar (naturalWidth>0), com
   retry pelo ícone pintado e, em último caso, pelo retrato do estúdio. O arco em primeira
   pessoa desce para a esquerda e inclina, com a mão da corda fora do centro: o retículo
   fica livre. Terceira pessoa e inimigos não mudam. */
{
  const PS=document.getElementById('pas');
  if(PS){
    const css=document.createElement('style');
    css.textContent=`#pas canvas{height:13vh!important;bottom:2.2vh;right:2.4vw;opacity:.88}#pas.item canvas{height:11vh!important;left:2.2vw;bottom:2vh}#pas p{max-width:min(62vw,92vh);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35}#pas.item .peca{z-index:4;opacity:1!important;visibility:visible!important;background:radial-gradient(ellipse at 50% 50%,rgba(88,68,44,.34),rgba(0,0,0,0) 68%)}
      #pas.item h1,#pas.item h2,#pas.item .fx,#pas.item .segue{z-index:5}`;
    document.head.appendChild(css);
    const GUERRA={'A Guerra das Medidas':'w:alabarda','O Cerco dos Afilhados':'w:lanca',
      'A Guerra que Ninguém Declarou':'w:besta','A Trégua dos Coveiros':'w:pa'};
    const chaveDe=img=>{
      const titulo=(PS.querySelector('h1')||{}).textContent||'';
      if(GUERRA[titulo])return GUERRA[titulo];
      const m=(img.getAttribute('src')||'').match(/dados\/itens\/([a-z]+)_(.+?)\.png/);
      return m?m[1]+':'+m[2]:null;
    };
    let vigia=null,tentativas=0,ultimoLog='',pontePedida='';
    const DICAS=[
      'Frio e roupa molhada derrubam você: seque-se e aqueça-se junto a uma fogueira.',
      'Com arco, botão direito mira e segurar o esquerdo puxa a corda. Corda cheia acerta mais firme.',
      'Bloqueio só protege de frente. Aparar no instante do golpe abre o inimigo.',
      'Comida de monstro pode vir infectada: cozinhar na fogueira mata a infecção.',
      'Armadura tirada de morto pode vir imunda. Lavar-se com sabão limpa corpo e peça.',
      'Lume sobe nível na fogueira azul. Morrer deixa o Lume onde você caiu.',
      'Dentro de casa a arma fica guardada. Na chuva, teto mantém você seco.',
      'Peso demais cansa e atrasa a esquiva. Jogue fora o que não vale o caminho.',
      'Tenda e lenha fazem acampamento: fogo mantém você quente e seco na estrada.',
      'Menu E sugere o remédio pela urgência e pelo que há na mochila. Em combate ele não abre.'
    ];
    let dicaI=0;try{dicaI=(+localStorage.getItem('barathrum-dica-loading')||0)%DICAS.length;}catch(e){}
    const rodape=()=>{
      const p=PS.querySelector('p');if(!p)return;
      const t=(p.textContent||'').trim();
      if(!DICAS.includes(t)){
        p.textContent=DICAS[dicaI%DICAS.length];
        dicaI++;try{localStorage.setItem('barathrum-dica-loading',String(dicaI%DICAS.length));}catch(e){}
        console.log('loading rodape: dica util no lugar do texto vazio');
      }
    };

    const log=(m)=>{if(m!==ultimoLog){ultimoLog=m;console.log(m);}};
    const garante=()=>{
      const img=PS.querySelector('img.peca');
      if(!img||!PS.classList.contains('item'))return;
      img.style.display='block';img.style.opacity='1';img.style.visibility='visible';
      const k=chaveDe(img),src=img.getAttribute('src')||'';
      /* ponte do app de teste: lê o PNG no processo principal e devolve data URL.
         O pedido file:// redirecionado para o cache falhava no <img> mesmo com o
         arquivo completo no disco (prova: a:placa e p:grevasPlaca quebrados). */
      if(k&&window.barathrumDados&&src.includes('dados/itens/')&&pontePedida!==k){
        pontePedida=k;
        const rel=src.slice(src.indexOf('dados/')).split('?')[0];
        window.barathrumDados.dataUrl(rel).then(u=>{
          if(u&&PS.classList.contains('item')){img.src=u;log('loading carta: imagem via ponte '+k);}
          else log('loading carta: ponte sem imagem '+k);
        }).catch(e=>console.warn('loading carta ponte',k,e));
      }
      if(img.complete&&img.naturalWidth>1){
        log('loading carta: imagem central pronta '+(k||src.slice(0,60))+' '+img.naturalWidth+'x'+img.naturalHeight);
        if(vigia){clearInterval(vigia);vigia=null;}
        return;
      }
      if(!src&&k&&V8.iconeDe){img.src=V8.iconeDe(k);log('loading carta: src vazio, pondo icone de '+k);return;}
      if(img.complete&&img.naturalWidth===0&&src){
        tentativas++;
        if(tentativas===1&&k&&V8.iconeDe){
          img.src=V8.iconeDe(k)+'?r='+Date.now();
          log('loading carta: imagem falhou, retry icone '+k);
        }else if(tentativas===2&&k){
          try{
            if(V8.estudio&&V8.estudio.FAB[k]){img.src=V8.estudio.fotografa(k,900);log('loading carta: retry retrato do estudio '+k);}
            else if(V8.icone){const u=V8.icone(k);if(u&&u.startsWith('data:')){img.src=u;log('loading carta: retry desenho interno '+k);}else tentativas=1;}
          }catch(e){console.warn('loading carta retrato',k,e);}
        }else if(tentativas>2){
          log('loading carta: imagem central NAO pintou '+(k||src)+' atual='+(img.currentSrc||'').slice(0,90));
          if(vigia){clearInterval(vigia);vigia=null;}
        }
      }
    };
    const _le=V8.lePassagem;
    if(_le)V8.lePassagem=function(nome){
      const r=_le.apply(this,arguments);
      tentativas=0;ultimoLog='';pontePedida='';rodape();
      if(vigia)clearInterval(vigia);
      garante();
      vigia=setInterval(garante,250);
      setTimeout(()=>{if(vigia){clearInterval(vigia);vigia=null;}},15000);
      return r;
    };
    /* aquece os ícones das cartas de guerra: a lança do Cerco não espera download na passagem */
    for(const k of Object.values(GUERRA)){
      const u=V8.iconeDe&&V8.iconeDe(k);
      if(u){const i=new Image();i.src=u;}
    }
    console.log('loading carta: vigia da imagem central ativa; rodape com dica util, emblema menor');
  }

  /* ---- pacotes de cenário pela ponte: script file:// redirecionado para o
     cache falhava em silêncio e a Lagoa ficava sem píer/ruína/Capela, com o
     pedido repetindo para sempre. Pacote até 12 MB vem pela ponte do app
     (arquivo completo no disco, data URL) e é executado aqui; maior que isso
     segue pelo script normal. Sem ponte (navegador), nada muda. ---- */
  if(window.barathrumDados&&window.__pacote&&!window.__pacote.__ponte){
    const orig=window.__pacote,cachePac=new Map();
    const viaPonte=n=>{
      if(cachePac.has(n))return cachePac.get(n);
      const p=(async()=>{
        const u=await window.barathrumDados.dataUrl(n+'.js');
        if(!u)throw new Error('ponte sem '+n+'.js');
        const b64=u.slice(u.indexOf(',')+1);
        if(b64.length>16*1024*1024)throw new Error('pacote grande demais para ponte: '+n);
        const bin=atob(b64),bytes=new Uint8Array(bin.length);
        for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
        const txt=new TextDecoder('utf-8').decode(bytes);
        (0,eval)(txt);
        const A=(window.__PAC||{})[n];
        if(!A)throw new Error('pacote '+n+' nao registrou __PAC');
        delete window.__PAC[n];
        console.log('pacote via ponte: '+n+' '+txt.length+' chars');
        return A;
      })().catch(e=>{cachePac.delete(n);console.log('pacote via ponte falhou: '+n+' '+e.message+', script normal');return orig(n);});
      cachePac.set(n,p);return p;
    };
    viaPonte.__ponte=true;
    window.__pacote=viaPonte;
    console.log('pacotes: ponte ativa para cenario (lagoa, lumia, serras)');
  }

  /* ---- arco em primeira pessoa: fora do retículo ----
     Prova de tela 30/12: a correção rodava, mas módulo posterior de mãos em
     primeira pessoa repunha o arco no centro (grip sobre o retículo, flecha
     solta). Por isso a correção se registra por último: qualquer poseAll
     atribuído depois é envolvido e a postura do arco é reaplicada no fim. */
  if(V8.poseAll&&V8.alcanca&&V8.mira){
    const V=()=>new T3.Vector3(),S=V(),T=V(),F=V(),D=V(),U=V();
    let logou=false;
    const corrigeArco=function(dt){
      if(!(dt>0)||!started||player.dead||!(V8.fp>.5))return;
      const M=V8.ARMAS&&V8.ARMAS[player.weapon];
      if(!M||M[3]!=='arco'||!P||!P.sword||!P.sword.visible)return;
      if(V8.arma&&V8.arma.fora)return;
      const w=Math.min(1,V8.fp)*((V8.aponta||player.charging||player.atkT>0)?1:.92);
      if(w<.05)return;
      const yaw=player.yaw;
      F.set(Math.sin(yaw),V8.miraY?V8.miraY():0,Math.cos(yaw)).normalize();
      D.set(F.z,0,-F.x).normalize(); /* direita do corpo */
      const pu=V8.puxada?V8.puxada():0;
      /* mão esquerda: grip bem à esquerda e abaixo do centro, como nas
         referências: braço esticado sem cruzar a mira */
      P.armL.updateWorldMatrix(true,false);S.setFromMatrixPosition(P.armL.matrixWorld);
      T.copy(S).addScaledVector(F,.72).addScaledVector(D,-.62);T.y=S.y-.34;
      V8.alcanca(P,1,T,w);
      /* mão direita: corda baixa à direita, longe da câmera para não virar
         mão gigante sobre o centro */
      P.armR.updateWorldMatrix(true,false);S.setFromMatrixPosition(P.armR.matrixWorld);
      const mao=T.copy(S).addScaledVector(F,.48-.20*pu).addScaledVector(D,.34);mao.y=S.y-.28;
      if(P.em)P.em.mao=mao.clone();
      V8.alcanca(P,0,mao,w);
      /* arco inclinado: ponta de cima cai para a esquerda, fora do ponto de mira */
      U.set(0,1,0).addScaledVector(D,-1.05).normalize();
      const G=P.sword;
      if(G.parent){
        const q=V8.mira(G,F,U,new T3.Quaternion());
        G.quaternion.slerp(q,w);G.updateMatrixWorld(true);
        const co=G.userData.corda;
        if(co&&(V8.aponta||player.charging)){
          const local=mao.clone();G.worldToLocal(local);
          co.poe([local.x,local.y,local.z]);
          if(co.f){co.f.visible=player.arrows>0&&!(player.atkT>0);co.f.position.copy(local);co.f.rotation.set(0,0,0);}
        }
      }
      if(!logou){logou=true;console.log('arco fp: postura fora da mira, grip a esquerda e arco inclinado');}
    };
    let atual=V8.poseAll;
    const envolve=fn=>function(dt){const r=fn.call(this,dt);corrigeArco(dt);return r;};
    atual=envolve(atual);
    try{
      Object.defineProperty(V8,'poseAll',{
        configurable:true,enumerable:true,
        get:()=>atual,
        set:fn=>{atual=envolve(fn);}
      });
    }catch(e){V8.poseAll=atual;console.warn('arco fp: poseAll sem trava de ordem',e);}
  }


  /* ---- imagens de item em toda a interface (mochila, cinto, loja, aviso) ----
     Mesmo defeito da carta: o PNG existe no cache, mas o <img> file://
     redirecionado falha e o onerror troca por um gif vazio. A ponte do app
     entrega data URL; aqui todo img[data-ic] quebrado é repintado por ela. */
  if(window.barathrumDados&&V8.iconeDe){
    const cache=new Map();let pintados=0,logouIcones=false;
    const pede=rel=>{
      if(!cache.has(rel))cache.set(rel,window.barathrumDados.dataUrl(rel).catch(()=>null));
      return cache.get(rel);
    };
    const varre=()=>{
      document.querySelectorAll('img[data-ic]').forEach(img=>{
        if(img.complete&&img.naturalWidth>1&&!img.src.startsWith('data:image/gif'))return;
        const k=(img.dataset.ic||'').replace(/[!~]$/,'');
        const u=V8.iconeDe(k);if(!u||!u.includes('dados/itens/'))return;
        const rel=u.slice(u.indexOf('dados/'));
        if(img.dataset.ponte===rel)return;
        img.dataset.ponte=rel;img.onerror=null;
        pede(rel).then(d=>{
          if(!d)return;
          document.querySelectorAll('img[data-ic]').forEach(e=>{
            if(e.dataset.ponte===rel&&e.src!==d){e.onerror=null;e.src=d;pintados++;}
          });
          if(!logouIcones){logouIcones=true;console.log('icones itens: repintando via ponte, primeiro '+k);}
        });
      });
    };
    setInterval(varre,700);varre();
    console.log('icones itens: vigia da ponte ativa');
  }

  /* ---- Lagoa: píer, ruína e Capela não somem em silêncio ---- */
  {
    let logouLagoa=false,tentouObra=0,diagLagoa=false;
    setInterval(()=>{
      try{
        if(!started||!player||player.zone!=='vila')return;
        const L=V8.lagoa2;if(!L)return;
        const d=Math.hypot(player.pos.x-L.X,player.pos.z-L.Z);
        if(d>600)return;
        const pecas=L.pecas||[];
        if(!pecas.length&&!tentouObra){
          tentouObra=Date.now();
          /* só as obras desta zona: as de dentro (mina, salas, Gundar, Lumia) respondem sempre que estão perto, e daqui montavam Ferrugal inteiro */
          const daqui=o=>(o.zona||'vila')===player.zone;
          (V8.obras||[]).forEach(o=>{try{if(daqui(o)&&o.perto(player.pos.x,player.pos.z)&&!o.pronta())o.monta();}catch(e){console.warn('obra lagoa',e);}});
          const ob=(V8.obras||[]).filter(o=>{try{return daqui(o)&&o.perto(player.pos.x,player.pos.z);}catch(e){return false;}});
          console.log('lagoa: pecas ausentes, obra chamada de novo d='+Math.round(d)+' obras perto='+ob.length+' prontas='+ob.map(o=>{try{return o.pronta()?1:0;}catch(e){return 'x';}}).join(''));
        }
        if(!pecas.length&&tentouObra&&!diagLagoa&&Date.now()-tentouObra>8000){
          diagLagoa=true;
          try{__pacote('lagoa').then(A=>console.log('lagoa pacote: chegou chaves='+Object.keys(A||{}).join(',')+' obra='+(A&&A.obra?A.obra.length:0))).catch(e=>console.log('lagoa pacote: falhou '+e));}
          catch(e){console.log('lagoa pacote: erro '+e);}
        }
        let vis=0;
        for(const[h,q]of pecas){
          if(q>=220&&d<500)h.visible=true; /* píer/ruína/barco: longe, mas dentro da Lagoa */
          if(h.visible)vis++;
        }
        if(pecas.length&&!logouLagoa){
          logouLagoa=true;
          console.log('lagoa: pecas='+pecas.length+' visiveis='+vis+' pronta='+!!L.pronta+' erro='+(L.erro||'nenhum')+' d='+Math.round(d));
        }
      }catch(e){console.warn('lagoa vigia',e);}
    },1500);
  }

  /* ---- pausa util, mesma cara: estado real, atalhos diretos, navegacao simples ---- */
  if(V8.montaPausa){
    const _monta=V8.montaPausa;
    V8.montaPausa=function(pa,opts){
      _monta(pa,opts);
      const c=pa.firstChild;if(!c)return;
      const h=c.querySelector('h2');if(h)h.textContent='Pausa';
      const gd=c.querySelector('.guarda');
      if(gd){
        const salvo=/Tudo guardado/.test(gd.textContent);
        const lugar=(V8.destino&&player&&player.pos)?V8.destino(player.zone,player.pos.x,player.pos.z)[0]:'';
        const vida=player?Math.max(0,Math.round(player.hp))+'/'+Math.round(player.maxHp):'';
        gd.textContent=[lugar,vida&&('Vida '+vida),player&&('Lume '+Math.round(player.souls||0)),salvo?'Salvo agora':'Sem save aqui'].filter(Boolean).join('  ·  ');
      }
      const botoes=[...c.querySelectorAll('button.o')];
      const atalho=(b,t)=>{if(b)b.textContent=t;};
      atalho(botoes.find(b=>/^Continuar/.test(b.textContent)),'Continuar');
      atalho(botoes.find(b=>/^Configura/.test(b.textContent)),'Configurações');
      atalho(botoes.find(b=>/^Comandos/.test(b.textContent)),'Comandos');
      const fecha=opts&&opts.fecha;
      const abre=(fn)=>()=>{if(fecha)fecha();setTimeout(()=>{try{fn&&fn();}catch(e){console.warn('pausa atalho',e);}},60);};
      const insere=(texto,fn)=>{
        const b=document.createElement('button');b.className='o v8f';b.textContent=texto;b.onclick=abre(fn);
        const ref=[...c.querySelectorAll('button.o')].find(x=>/^Configura/.test(x.textContent));
        if(ref)c.insertBefore(b,ref);else c.appendChild(b);return b;
      };
      if(typeof toggleEquip==='function')insere('Mochila e equipamento',()=>toggleEquip(true));
      if(typeof toggleMap==='function')insere('Mapa',()=>toggleMap(true));
      if(typeof toggleSpecial==='function')insere('Personagem',()=>toggleSpecial(true));
      const lista=[...c.querySelectorAll('button.o')];
      lista.forEach((b,i)=>{b.dataset.pausaAtalho=String(i+1);b.title='Tecla '+(i+1);});
      if(!pa.dataset.pausaTeclas){
        pa.dataset.pausaTeclas='1';
        pa.addEventListener('keydown',e=>{
          if(!pa.classList.contains('open'))return;
          if(/^[1-9]$/.test(e.key)){
            const b=pa.querySelector('[data-pausa-atalho="'+e.key+'"]');
            if(b){e.preventDefault();e.stopPropagation();b.click();}
          }
        },true);
      }
      const primeiro=c.querySelector('button.o');if(primeiro)primeiro.focus();
      console.log('pausa: estado util, atalhos mochila mapa personagem, teclas 1-'+lista.length);
    };
  }
}
