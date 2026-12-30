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
    css.textContent=`#pas.item .peca{z-index:4;opacity:1!important;visibility:visible!important;background:radial-gradient(ellipse at 50% 50%,rgba(88,68,44,.34),rgba(0,0,0,0) 68%)}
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
    let vigia=null,tentativas=0,ultimoLog='';
    const log=(m)=>{if(m!==ultimoLog){ultimoLog=m;console.log(m);}};
    const garante=()=>{
      const img=PS.querySelector('img.peca');
      if(!img||!PS.classList.contains('item'))return;
      img.style.display='block';img.style.opacity='1';img.style.visibility='visible';
      const k=chaveDe(img),src=img.getAttribute('src')||'';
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
        }else if(tentativas===2&&k&&V8.estudio&&V8.estudio.FAB[k]){
          try{img.src=V8.estudio.fotografa(k,900);log('loading carta: retry retrato do estudio '+k);}
          catch(e){console.warn('loading carta retrato',k,e);}
        }else if(tentativas>2){
          log('loading carta: imagem central NAO pintou '+(k||src));
          if(vigia){clearInterval(vigia);vigia=null;}
        }
      }
    };
    const _le=V8.lePassagem;
    if(_le)V8.lePassagem=function(nome){
      const r=_le.apply(this,arguments);
      tentativas=0;ultimoLog='';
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
    console.log('loading carta: vigia da imagem central ativa');
  }

  /* ---- arco em primeira pessoa: fora do retículo ---- */
  if(V8.poseAll&&V8.alcanca&&V8.mira){
    const V=()=>new T3.Vector3(),S=V(),T=V(),F=V(),D=V(),U=V();
    let logou=false;
    const _pose=V8.poseAll;
    V8.poseAll=function(dt){
      _pose(dt);
      if(!(dt>0)||!started||player.dead||!(V8.fp>.5))return;
      const M=V8.ARMAS&&V8.ARMAS[player.weapon];
      if(!M||M[3]!=='arco'||!P||!P.sword||!P.sword.visible)return;
      if(V8.arma&&V8.arma.fora)return;
      const w=Math.min(1,V8.fp)*((V8.aponta||player.charging||player.atkT>0)?1:.72);
      if(w<.05)return;
      const yaw=player.yaw;
      F.set(Math.sin(yaw),V8.miraY?V8.miraY():0,Math.cos(yaw)).normalize();
      D.set(F.z,0,-F.x).normalize(); /* direita do corpo */
      const pu=V8.puxada?V8.puxada():0;
      /* mão esquerda: grip à esquerda e abaixo do centro, braço esticado sem cruzar a mira */
      P.armL.updateWorldMatrix(true,false);S.setFromMatrixPosition(P.armL.matrixWorld);
      T.copy(S).addScaledVector(F,.60).addScaledVector(D,-.24);T.y=S.y-.10;
      V8.alcanca(P,1,T,w);
      /* mão direita: corda perto do queixo, à direita do centro, nunca sobre o retículo */
      P.armR.updateWorldMatrix(true,false);S.setFromMatrixPosition(P.armR.matrixWorld);
      const mao=T.copy(S).addScaledVector(F,.34-.20*pu).addScaledVector(D,.05);mao.y=S.y-.04;
      if(P.em)P.em.mao=mao.clone();
      V8.alcanca(P,0,mao,w);
      /* arco inclinado: ponta de cima cai para a esquerda, fora do ponto de mira */
      U.set(0,1,0).addScaledVector(D,-.34).normalize();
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
  }
}
