/* ---------- CRIAÇÃO DE PERSONAGEM: POVO, OFÍCIO E ROSTO (prévia aprovada por Felipe em 01/01/2027) ----------
   Uma decisão por tela. No povo e no ofício as figuras são pintura em camadas (pacote 'criacao'), que andam devagar com o
   mouse; no rosto aparece a cabeça dos modelos de Felipe (V8.rostos,
   pacotes 'rosto-*'); em Altura e Porte se vê o corpo vivo, o próprio P.g, com a cabeça escolhida posta no pescoço só nesta vista, até o esqueleto novo receber a cabeça. ← → escolhe, Enter segue, Esc volta.
   O povo muda roupa e aparência, sem bônus. O jogo guardado só é trocado em "Começar": desistir não apaga nada.
   Medidas em 1440×900, escaladas por --b-escala. */
{
  const $=id=>document.getElementById(id),hyp=Math.hypot;
  const SK=[0xd09c77,0xc39a7c,0xb88a6a,0xa97c5e,0x8a6148,0x6d4a36];/* a ordem de 40-corpo é outra: guardo o índice dela */
  const SKI=[3,0,5,1,2,4];
  const HC=[0x17120e,0x2a1d14,0x4a3220,0x6b4a2c,0x7a3f22,0xa98a58,0x8b8378,0xcfc8b8];
  for(const o of CREATOR_OPTS){if(o[0]==='skin')o[2]=SK;if(o[0]==='hairColor')o[2]=HC;}
  const perto=(v,L)=>{if(L.includes(v))return v;const c=new THREE.Color(v);let b=L[0],bd=9;for(const q of L){const d=c.clone().sub(new THREE.Color(q));const s=hyp(d.r,d.g,d.b);if(s<bd){bd=s;b=q;}}return b;};
  const ap=player.appearance;ap.skin=perto(ap.skin,SK);ap.hairColor=perto(ap.hairColor,HC);
  /* ---- rostos: nome de quem escolhe e, para o corpo de hoje, o cabelo e a barba mais parecidos ---- */
  const ROSTOS={
    h1:['Desgrenhado','picado','cheia'],h2:['Coque alto','coque','cheia'],h3:['Entradas','curto','longa'],h4:['Careca','careca','longa'],
    r1:['Cabelo solto','longo'],r2:['Preso atrás','rabo'],r3:['Trança fina','tranca'],r4:['Cachos e trança','tranca'],r5:['Solto de lado','longo'],r6:['Mecha comprida','longo'],r7:['Com gola','rabo'],r8:['Meia cabeça raspada','tranca'],
    l1:['Mechas no rosto','rabo'],l2:['Trança grossa','tranca'],l4:['Lados raspados','viking']};
  const doSexo=f=>Object.keys(ROSTOS).filter(k=>(k[0]!=='h')===f),PADRAO={alder:['h1','r2'],aure:['h2','r1'],hrafir:['h4','l2'],rugl:['h3','r4'],ukhur:['h1','r3']};
  const acerta=a=>{const f=a.sex==='feminino';if(!ROSTOS[a.rosto]||(a.rosto[0]!=='h')!==f)a.rosto=(PADRAO[a.povo]||PADRAO.alder)[f?1:0];
    if(a.corte!=='aparada')a.corte='inteira';if(!HC.includes(a.beardColor))a.beardColor=perto(a.hairColor,HC);
    const R=ROSTOS[a.rosto];a.hair=R[1];a.beard=f?'nenhuma':a.corte==='aparada'?'curta':R[2];a.face='sereno';a.scar='nenhuma';return a;};
  V8.rostoDe=a=>({rosto:ROSTOS[a.rosto]?a.rosto:a.sex==='feminino'?'r2':'h1',cabelo:a.hairColor,barba:a.beardColor??a.hairColor,pele:a.skin,aparada:a.corte==='aparada'});/* o que o esqueleto novo precisa para pôr a cabeça */

  /* ---- a aparência vai para o corpo que se vê ---- */
  const look=a=>{const fem=a.sex==='feminino',L={fem:fem?1:0,skin:SKI[Math.max(0,SK.indexOf(a.skin))],hairHex:a.hairColor,beardHex:a.beardColor??a.hairColor,
      girth:{magro:.92,normal:1,forte:1.06,pesado:1.2}[a.build]||1,wide:{magro:.95,normal:1,forte:1.08,pesado:1.1}[a.build]||1,
      hairLen:{longo:fem?.24:.18,tranca:.12,coque:.1,rabo:.12,repartido:.16,ondulado:.18,viking:.12,queixo:.12,careca:0,raspado:.01,moicano:.03}[a.hair]??.05,bald:a.hair==='careca'?1:0,cabe:{longo:'long01',curto:'short02',picado:'short01',repicado:'short04',queixo:'bob01',tranca:'braid01',rabo:'ponytail01'}[a.hair]||(a.hair==='careca'?undefined:a.hair)||'short02',
      beard:fem||a.beard==='nenhuma'?0:a.beard==='curta'||!a.beard?.12:.2,barba:a.beard||'curta',stub:fem||a.beard!=='nenhuma'?0:.25,
      mus:{magro:.62,normal:.92,forte:1,pesado:.9}[a.build]??.92,cic:a.scar&&a.scar!=='nenhuma'?a.scar:a.face==='cicatriz'?'face':0,
      gaunt:{sereno:.5,marcado:.8,feroz:1.05,cicatriz:.7}[a.face]??.6,old:{jovem:0,adulto:.26,maduro:.60,velho:.95}[a.age]??.2};return L;};
  const _aa=applyAppearance;
  applyAppearance=function(){_aa();
    for(const m of playerHairParts)if(m.parent)m.parent.remove(m);playerHairParts=[];playerBeardPart=null;/* o cabelo de caixa do boneco antigo não sobe mais */
    window.__v8look=look(player.appearance);const sp=V8.playerSpec(),k=JSON.stringify(sp);
    if(P._v8key!==k){P._v8key=k;V8.dress(P,sp,[]);}};

  /* ---- retrato: o próprio P.g, emprestado a uma cena pequena enquanto a tela está aberta ---- */
  /* o corpo de profundidade (corpoPre) briga com o pano visto de perto: fica fora do retrato */
  const semPre=f=>{let m=null;P.body.traverse(o=>{if(o.name==='corpoPre')m=o.material;});if(m)m.visible=false;f();if(m)m.visible=true;};
  let LB=[],LC=[];const luz=v=>{for(const l of LB)l.visible=!v;for(const l of LC)l.visible=v;};
  let RR=null,RS=null,RC=null,ryaw=-.45,arr=null,emp=null,vivo=false,quadro='busto';
  /* a câmera chega perto do que está sendo escolhido: [altura do olhar, distância], em alturas do corpo */
  const PLANOS={corpo:[.40,3.72]},cam=[.40,3.72],PESC=new THREE.Vector3();/* de pé inteiro: a tela se apaga no quarto de baixo, e os pés ficam acima disso */
  const DE={height:'corpo',build:'corpo'};
  /* o busto: [altura do olhar, distância], em metros a partir dos olhos */
  const BUSTO={meio:[-.06,1.42],rosto:[-.035,1.12],barba:[-.105,1.28]},PERTO={rosto:'rosto',hairColor:'rosto',skin:'rosto',corte:'barba',beardColor:'barba'},cb=[-.06,1.42];
  let CS=null,CC=null,busto=null,pediu='',olhar='meio',gasto=0;const larga1=()=>{gasto++;V8.rostos.solta(busto);busto=null;pediu='';};
  const veste=()=>{if(!busto)return;const a=player.appearance;V8.rostos.tinge(busto,a.hairColor,a.beardColor,a.skin);if(a.rosto[0]==='h'){const c=a.corte==='aparada';if(busto.userData.ap!==c){busto.userData.ap=c;V8.rostos.apara(busto,c);}}};
  const poeRosto=async()=>{const k=player.appearance.rosto;if(pediu===k){veste();return;}pediu=k;const n=++gasto;
    try{const o=await V8.rostos.carrega(k);if(n!==gasto||!vivo){V8.rostos.solta(o);return;}const v=busto;busto=o;veste();CS.add(o);V8.rostos.solta(v);}catch(e){if(n===gasto)pediu='';console.warn('rosto',k,e);}};
  const cenaRosto=()=>{if(CS)return;CS=new THREE.Scene();CC=new THREE.PerspectiveCamera(24,1,.05,10);CS.add(new THREE.HemisphereLight(0xa9b6c4,0x4a3d30,1.25));
    for(const[c,i,x,y,z]of[[0xffe0c0,2.7,-1.7,1.5,3],[0xa9c8e8,2.6,2.6,2.2,-3.4],[0x86a6c8,1.8,-2.6,2.4,-3.4]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);CS.add(l);}};
  /* quem acabou de sair da água não traz arma: arco, aljava, tocha e escudo somem do retrato e voltam depois */
  const TRALHA=()=>[quiver,backBow,beltTorch,handFlame,P.shield,P.sword,P.cape];
  const retrato=cv=>{if(!RR){RR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});RR.setPixelRatio(Math.min(devicePixelRatio||1,2));
      RS=new THREE.Scene();RC=new THREE.PerspectiveCamera(24,1,.1,40);
      RR.toneMapping=THREE.ACESFilmicToneMapping;RR.toneMappingExposure=1.05;
      /* a luz do lago: claridade fria por trás, dos dois lados, e uma chama fraca de frente */
      RS.add(new THREE.HemisphereLight(0x8fa3b8,0x14110f,.75));for(const[c,i,x,y,z]of[[0xf2d3b4,1.45,-2.9,1.7,1.7],[0xb4cde6,6,2.5,2.7,-2.4],[0x8fa9c6,3,-2.7,2.3,-2.2]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);RS.add(l);}LB=RS.children.slice();
      /* luz da criação: chama de um lado, lago frio por trás */
      LC=[new THREE.HemisphereLight(0x7f93a8,0x2f261e,.85)];for(const[c,i,x,y,z]of[[0xffdcb8,3.3,-3,1.7,3],[0xa9c8e8,6,2.9,2.7,-2.2],[0x86a6c8,3.6,-2.6,2.9,-3]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);LC.push(l);}RS.add(...LC);luz(false);
      cv.addEventListener('pointerdown',e=>{arr=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(arr===null)return;ryaw+=(e.clientX-arr)*.012;arr=e.clientX;});
      cv.addEventListener('pointerup',()=>arr=null);}
    return RR;};
  const empresta=()=>{if(emp)return;emp={pai:P.g.parent,p:P.g.position.clone(),r:P.g.rotation.y,v:P.g.visible,t:TRALHA().map(o=>[o,o.visible])};RS.add(P.g);P.g.position.set(0,0,0);P.g.visible=true;};
  const devolve=()=>{if(!emp)return;(emp.pai||scene).add(P.g);P.g.position.copy(emp.p);P.g.rotation.y=emp.r;P.g.visible=emp.v;for(const[o,v]of emp.t)o.visible=v;emp=null;};
  const desenha=cv=>{if(!vivo)return;requestAnimationFrame(()=>desenha(cv));const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    const R=retrato(cv);if(cv.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false);
    const agora=performance.now()/1000,pas=1-Math.exp(-Math.min(.1,agora-(desenha.b||agora))*4.5);desenha.b=agora;
    if(quadro!=='corpo'){const B=BUSTO[olhar];for(const i of[0,1])cb[i]+=(B[i]-cb[i])*pas;if(!busto){R.clear();return;}CC.aspect=w/h;CC.updateProjectionMatrix();CC.position.set(0,cb[0]+.02,cb[1]);CC.lookAt(0,cb[0],0);busto.rotation.y=ryaw+.1+Math.sin(agora*.35)*.07;R.render(CS,CC);return;}
    RC.aspect=w/h;RC.updateProjectionMatrix();
    const H=1.85*P.g.scale.y,t=performance.now()/1000,al=PLANOS[quadro],k=1-Math.exp(-Math.min(.1,t-(desenha.t||t))*4.5);desenha.t=t;for(const i of[0,1])cam[i]+=(al[i]-cam[i])*k;
    RC.position.set(0,H*(cam[0]-.01),H*cam[1]);RC.lookAt(0,H*cam[0],0);
    if(P.g.parent!==RS)RS.add(P.g);for(const o of TRALHA())o.visible=false;
    P.g.position.set(0,0,0);P.g.rotation.set(0,ryaw+Math.sin(t*.35)*.10,0);P.g.visible=true;V8.anima.posa(P,'Idle_Loop',t*.8);P.g.updateMatrixWorld(true);const e=P.g.scale.y,yP=P.head.getWorldPosition(PESC).y-.149*e;/* o corte segue o pescoço de cada corpo: homem e mulher têm alturas diferentes */R.clippingPlanes=[CORTE.set(BAIXO,yP)];semPre(()=>R.render(RS,RC));R.clippingPlanes=[];
    /* a cabeça escolhida entra no corte do pescoço, só nesta vista; no jogo ela espera o esqueleto novo */
    if(busto){const g=P.g.rotation.y,q=busto.userData.pescoco;busto.scale.setScalar(e);busto.rotation.y=g;const z=-q.c[2]*e;busto.position.set(PESC.x+Math.sin(g)*z,yP+.118*e,PESC.z+Math.cos(g)*z);
      R.autoClear=false;R.render(CS,RC);R.autoClear=true;busto.position.set(0,0,0);busto.scale.setScalar(1);}};
  const BAIXO=new THREE.Vector3(0,-1,0),CORTE=new THREE.Plane();
  const foto=(d,escudo)=>{/* o retrato de um save: a pessoa dele, com a roupa e as armas dele (tela Carregar). Quem se joga volta inteiro em fotoFim */
    if(vivo)return null;const p=d.player||{},v=d.v6||{},eq=(d.v8||{}).eq||{},g={ap:player.appearance,a:player.armor,w:player.weapon,s:player.shieldType,e:V8.eq};
    const oc=[];try{player.appearance={...g.ap,...(v.appearance||{})};player.armor=ARMORS[p.armor]?p.armor:'trapos';player.weapon=WEAPONS[p.weapon]?p.weapon:'espada';player.shieldType=escudo||'nenhum';V8.eq={...eq};
      applyAppearance();buildWeaponVisual(player.weapon);V8.buildShield&&V8.buildShield(player.shieldType);const R=retrato(cv);empresta();for(const o of TRALHA())o.visible=o===P.sword||o===P.shield&&player.shieldType!=='nenhum'||o===backBow&&player.weapon==='arco';
      const H=1.85*P.g.scale.y,pr=R.getPixelRatio();R.setPixelRatio(1);V8.anima.posa(P,'Idle_Loop',.6);
      for(const[w,h,al,dist,ry]of[[220,220,.875,.98,-.42],[620,1080,.52,2.75,-.34]]){R.setSize(w,h,false);RC.aspect=w/h;RC.updateProjectionMatrix();RC.position.set(0,H*(al+.03),H*dist);RC.lookAt(0,H*al,0);P.g.rotation.set(0,ry,0);P.g.updateMatrixWorld(true);semPre(()=>R.render(RS,RC));
        const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(cv,0,0);oc.push(c);}
      R.setPixelRatio(pr);}catch(e){console.warn('retrato do save',e);}
    devolve();player.appearance=g.ap;player.armor=g.a;player.weapon=g.w;player.shieldType=g.s;V8.eq=g.e;return oc.length===2?oc:null;},
  fotoFim=()=>{if(vivo)return;applyAppearance();buildWeaponVisual(player.weapon);V8.buildShield&&V8.buildShield(player.shieldType);},
  liga=cv=>{retrato(cv);cenaRosto();luz(true);empresta();if(!vivo){vivo=true;desenha(cv);}poeRosto();},desliga=()=>{vivo=false;luz(false);devolve();larga1();};

  /* ---- povos: roupa de todo dia, pele e cabelo de partida; nada disso dá ponto ---- */
  const TERRA={
    alder:{n:'Alder',foto:'aldermere',pos:'50%',t:'Gente de lavoura, igreja e barro.',tr:{povo:'alder',corpo:'tunica',cor:[.13,.12,.07],manga:[.30,.26,.19],calca:[.08,.07,.055],camisa:[.32,.29,.22],longa:1.2,lama:.25},ap:{skin:0xd09c77,hairColor:0x4a3220}},
    aure:{n:'Aûre',foto:'aurelia',pos:'42%',t:'Gente de vinho, oliva e pedra clara.',tr:{povo:'aure',corpo:'tunica',cor:[.20,.035,.05],manga:[.45,.40,.31],calca:[.16,.15,.09],camisa:[.45,.40,.31],longa:1.25,fita:[.50,.40,.20],lama:.04},ap:{skin:0xc39a7c,hairColor:0x2a1d14}},
    hrafir:{n:'Hrafir',foto:'hrafnvik',pos:'30%',t:'Gente de barco, pele e mar frio.',tr:{povo:'hrafir',corpo:'tunica',cor:[.045,.075,.135],manga:[.34,.31,.24],calca:[.07,.065,.06],camisa:[.34,.31,.24],longa:1.3,fita:[.36,.30,.19],pele:1,lama:.1},ap:{skin:0xd09c77,hairColor:0x6b4a2c}},
    rugl:{n:'Rugl',foto:'ferrugal',pos:'52%',t:'Gente de forja, mina e neve.',tr:{povo:'rugl',corpo:'tunica',cor:[.10,.095,.09],manga:[.16,.15,.135],calca:[.05,.047,.045],camisa:[.2,.19,.17],longa:1.15,avental:'couro',pele:1,lama:.3},ap:{skin:0xc39a7c,hairColor:0x7a3f22}},
    ukhur:{n:'Ukhùr',foto:'ukhumar',pos:'45%',t:'Gente de areia, barro e água guardada.',tr:{povo:'ukhur',corpo:'tunica',cor:[.36,.20,.065],manga:[.42,.37,.27],calca:[.38,.33,.24],camisa:[.42,.37,.27],longa:1.2,sand:1,bufante:1,lama:.08},ap:{skin:0x6d4a36,hairColor:0x17120e}}};
  V8.terraPovos=TERRA;
  {const _ps=V8.playerSpec;V8.playerSpec=()=>{const s=_ps(),T=TERRA[player.appearance.povo];if(!T)return s;s.terra=T.tr;/* a calça e a manga sob a armadura */
      if(player.armor==='trapos'){s.traje={...T.tr};s.rag=s.ferida=0;s.bare=T.tr.sand?1:0;}return s;};}

  /* ---- ofícios: o que aguenta e o que custa, em uma linha cada ---- */
  const FALA={
    cavaleiro:['Aguenta golpe de frente e veste ferro sem arrastar o pé.','Esquiva mal e enxerga pouco. De longe, é alvo.'],
    guerreiro:['Bate mais forte que os outros no primeiro dia.','Não sabe tratar ferida nem consertar o que quebra.'],
    cacador:['Acerta de longe e acha o ponto fraco.','Sem escudo. Se o bicho chega perto, corre.'],
    ladrao:['Esquiva bem e acha o que os outros deixam passar.','Três golpes e cai.'],
    penitente:['Tem mais vida que todos e demora a adoecer.','Lento. Todo golpe custa fôlego que ele não tem.'],
    coveiro:['Cava, carrega e anda o dia todo.','Ninguém gosta de falar com ele. Paga mais caro.'],
    druida:['Sabe que erva cura e qual mata. Aguenta o frio.','Bate fraco.'],
    bruxo:['Cada remédio rende mais na mão dele.','Corpo fraco, pouco fôlego. Não faz magia.'],
    bardo:['Compra barato, vende caro e faz gente falar.','Numa briga limpa, perde.']};
  const POVOS=Object.keys(TERRA),OFS=Object.keys(FALA).filter(k=>CLASSES[k]);

  const css=document.createElement('style');css.id='interface-criacao';css.textContent=`
  body.v8cria #title>.logo,body.v8cria #title>.sub,body.v8cria #title>.rule,body.v8cria #v8pe{visibility:hidden}
  #creator,#classPanel{display:none!important}
  #cria{position:fixed;inset:0;z-index:15;overflow:hidden;background:#07090b;color:#ece3d0;font-family:var(--b-f-serif);opacity:0;transition:opacity .5s;user-select:none;-webkit-user-select:none}
  #cria[hidden]{display:none}#cria.on{opacity:1}
  #cria *{box-sizing:border-box;font-variant-numeric:lining-nums!important;letter-spacing:0;text-transform:none}
  #cria button{all:unset;box-sizing:border-box;cursor:pointer}
  #cria .tela{position:absolute;inset:0;z-index:0;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s}#cria .tela.on{opacity:1;visibility:visible;transition:opacity .45s}
  #cria .cheio{position:absolute;inset:0}#cria .pal{position:absolute;left:50%;top:50%;width:1440px;height:900px;zoom:var(--b-escala,1);transform:translate(-50%,-50%);pointer-events:none}#cria .pal>*{position:absolute}#cria .pal :is(button,input,.ro){pointer-events:auto}
  #cria .cam{will-change:transform}
  #cria .nome{font:400 104px/106px var(--b-f-serif);color:#fbf3e1;letter-spacing:-1px;text-shadow:0 3px 26px rgba(0,0,0,.75);margin:0}
  #cria .fr{font:400 23px/32px var(--b-f-serif);color:#e6dcc7;text-shadow:0 1px 6px #000;text-wrap:balance;margin:0}#cria .fr.mal{color:#e6aa99;margin-top:6px}
  #cria .topo{left:72px;top:44px;display:flex;gap:30px}#cria .topo button{font:400 19px/28px var(--b-f-serif);color:#a39a87;text-shadow:0 1px 4px #000;border-bottom:1px solid transparent}#cria .topo button.on{color:#f6ecd6;border-color:#c69a5b}#cria .topo button:disabled{cursor:default;opacity:.62}
  #cria .vol{left:72px;bottom:30px;padding:0 14px 0 0;font:400 18px/44px var(--b-f-serif);color:#c9bea8;text-shadow:0 1px 4px #000}
  #cria .seg{right:72px;bottom:30px;width:260px;height:46px;text-align:center;font:400 22px/44px var(--b-f-serif);color:#fbf1dc;background:linear-gradient(90deg,transparent,rgba(190,132,66,.42) 22%,rgba(190,132,66,.42) 78%,transparent);border:solid;border-width:1px 0;border-image:linear-gradient(90deg,transparent,#d9ad6c 25%,#d9ad6c 75%,transparent) 1;transition:filter .15s}
  #cria :is(.seg,.vol,.atb):is(:hover,:focus-visible){color:#fff8e6;filter:brightness(1.3)}#cria .seg:active{transform:translateY(1px)}#cria :is(.vol,.atb):focus-visible{text-decoration:underline;text-decoration-color:#c69a5b;text-underline-offset:6px}
  #cria .grao{position:absolute;inset:0;opacity:.09;pointer-events:none}

  /* povo */
  #cria .faixas{position:absolute;inset:0;display:flex}
  #cria .fx{position:relative;flex:210 1 0;min-width:0;height:100%;overflow:hidden;transition:flex-grow .7s cubic-bezier(.3,.05,.2,1)}#cria .fx.on{flex-grow:600}
  #cria .fx .ce{position:absolute;inset:-2vh -3vw;background-size:auto 112%;filter:brightness(.5) saturate(.55);transition:filter .6s}#cria .fx.on .ce{filter:brightness(.82) contrast(1.05)}
  #cria .fx .pf{position:absolute;left:50%;top:23.3vh;height:76.7vh;transform:translateX(-50%) scale(1);transform-origin:50% 0;filter:brightness(.62) saturate(.75);transition:filter .6s,top .7s cubic-bezier(.3,.05,.2,1),height .7s cubic-bezier(.3,.05,.2,1);max-width:none}#cria .fx.on .pf{top:7.8vh;height:114.5vh;filter:brightness(1.14) contrast(1.05)}
  #cria .fx:not(.on):is(:hover,:focus-visible) .pf{filter:brightness(.9) saturate(.9)}
  #cria .fx .so{position:absolute;inset:0;background:linear-gradient(rgba(5,6,8,.55),transparent 24%),linear-gradient(transparent 56%,rgba(5,6,8,.93) 90%);box-shadow:inset 0 0 50px rgba(0,0,0,.6)}
  #cria .fx .no{position:absolute;left:0;right:0;bottom:16.6vh;text-align:center;font:400 3.35vh/4vh var(--b-f-serif);color:#c9bea8;text-shadow:0 1px 6px #000;transition:opacity .3s}#cria .fx.on .no{opacity:0}
  #cria .pvt{left:0;right:0;bottom:112px;text-align:center}#cria .pvt .fr{margin-top:12px}#cria .pvt>div{position:absolute;bottom:0;transform:translateX(-50%);width:520px}

  /* ofício */
  #cria .lago{position:absolute;inset:-40px;background-size:cover;background-position:center 40%;filter:brightness(.92) contrast(1.08) saturate(.85)}
  #cria .nv{position:absolute;inset:-60px;pointer-events:none}
  #cria .nv1{background:radial-gradient(60% 24% at 42% 64%,rgba(176,192,200,.42),transparent),radial-gradient(40% 16% at 86% 58%,rgba(160,176,186,.22),transparent)}#cria .nv2{background:radial-gradient(44% 12% at 36% 97%,rgba(120,134,142,.5),transparent),radial-gradient(30% 9% at 74% 96%,rgba(120,134,142,.3),transparent)}
  @media(prefers-reduced-motion:no-preference){#cria .tela.on .nv1{animation:v8nv 46s ease-in-out infinite alternate}#cria .tela.on .nv2{animation:v8nv 31s ease-in-out infinite alternate-reverse}}@keyframes v8nv{from{transform:translateX(-46px)}to{transform:translateX(46px)}}
  #cria .tre{position:absolute;inset:0;background:linear-gradient(200deg,rgba(6,9,12,.74),transparent 48%),linear-gradient(transparent 82%,rgba(6,8,10,.84) 98%);pointer-events:none}
  #cria .bra{position:absolute;inset:0;background:radial-gradient(26% 46% at 32% 62%,rgba(255,158,74,.2),transparent)}
  #cria .figo{left:392px;top:20px;height:1120px;width:933px;margin-left:-466px;max-width:none;transition:opacity .28s;filter:brightness(1.1) contrast(1.05)}#cria .figo.fora{opacity:0}
  #cria .tx{left:788px;top:126px;width:600px}#cria .tx .fr:first-of-type{margin-top:16px}#cria .tx .nome{margin-left:-5px}
  #cria .its{display:flex;gap:8px;margin-top:24px}#cria .its span{position:relative;width:58px;height:58px;background:rgba(8,8,8,.5);box-shadow:inset 0 0 0 1px rgba(206,178,126,.2);pointer-events:auto}#cria .its img{position:absolute;inset:7%;width:86%;height:86%;object-fit:contain;filter:brightness(1.18) drop-shadow(0 2px 3px #000)}#cria .its em{position:absolute;right:5px;bottom:2px;font:600 14px/16px var(--b-f-num);color:#f3ead6;text-shadow:0 0 3px #000,0 1px 2px #000}#cria .its span:hover{box-shadow:inset 0 0 0 1px rgba(229,201,143,.6)}
  #cria .itn{height:22px;margin-top:6px;font:400 16px/22px var(--b-f-serif);color:#c9bea8;text-shadow:0 1px 4px #000}
  #cria .num{display:none;margin-top:12px}#cria .tx.at :is(.fr,.its,.itn){display:none}#cria .tx.at .num{display:block}
  #cria .tr3{display:flex;gap:44px;font:400 16px/20px var(--b-f-serif);color:#b9af9b;text-shadow:0 1px 4px #000}#cria .tr3 b{display:block;font:400 34px/38px var(--b-f-serif);color:#f8f0de}
  #cria .a8{display:grid;grid-template-columns:repeat(2,236px);column-gap:44px;margin-top:18px}#cria .a8 div{display:flex;justify-content:space-between;font:400 18px/30px var(--b-f-serif);color:#c9bea8;text-shadow:0 1px 4px #000}#cria .a8 b{font:500 18px/30px var(--b-f-num)}#cria .a8 .f,#cria .a8 .f b{color:#f0cf93}
  #cria .fila{left:778px;bottom:124px;display:flex}#cria .of .pal{z-index:1}#cria .of .pal:has(.fila),#cria .of .pal:has(.tx){z-index:2}
  #cria .si{position:relative;width:69px;height:256px;flex:none}#cria .si img{position:absolute;left:50%;bottom:42px;height:212px;width:177px;margin-left:-88px;max-width:none;pointer-events:none;filter:brightness(.03) drop-shadow(0 0 1px rgba(190,206,216,.6));transition:filter .3s}
  #cria .si:is(:hover,:focus-visible) img{filter:brightness(.4) drop-shadow(0 0 5px rgba(255,190,120,.5))}#cria .si.on{z-index:2}#cria .si.on img{filter:brightness(1.25) saturate(1.1) drop-shadow(0 0 14px rgba(255,170,90,.55))}
  #cria .si b{position:absolute;left:-8px;right:-8px;bottom:0;text-align:center;font:400 15.5px/24px var(--b-f-serif);color:#bcb29d;text-shadow:0 1px 4px #000,0 0 8px #000}#cria .si:is(:hover,:focus-visible) b{color:#f4ecdb}#cria .si.on b{color:#f6e3bd}
  #cria .atb{left:640px;bottom:30px;width:160px;text-align:center;font:400 18px/44px var(--b-f-serif);color:#c9bea8;text-shadow:0 1px 4px #000}

  /* rosto */
  #cria .rt .lago{filter:blur(13px) brightness(.6)}#cria .rt .halo{position:absolute;inset:0;background:radial-gradient(34% 54% at 66% 46%,rgba(150,170,184,.34),transparent)}
  #cria .rt canvas{position:absolute;right:0;top:0;width:68%;height:100%;cursor:grab;touch-action:none;-webkit-mask:linear-gradient(90deg,transparent,#000 22%),linear-gradient(#000 74%,transparent 92%);-webkit-mask-composite:source-in;mask-composite:intersect}
  #cria .rt .esc{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(6,7,9,.9) 18%,rgba(6,7,9,.5) 38%,transparent 52%),linear-gradient(transparent 72%,rgba(6,7,9,.85))}
  #cria .lis{left:72px;top:132px;width:470px}
  #cria .ro{display:flex;justify-content:space-between;align-items:center;height:56px;padding:0 26px;margin:0 -26px;font:400 22px/30px var(--b-f-serif);color:#c9bea8;text-shadow:0 1px 4px #000;outline:none;cursor:pointer}
  #cria .ro>span:last-child{display:flex;align-items:center}#cria .ro i{font-style:normal;color:#d9ad6c;padding:0 11px;line-height:54px;opacity:0;cursor:pointer}#cria .ro>span:last-child{position:relative}#cria .ro i:last-child{position:absolute;left:100%;padding:0 8px}
  #cria .ro:is(:focus,:focus-within){font-size:24px;color:#fbf1dc;background:linear-gradient(90deg,transparent,rgba(190,132,66,.34) 14%,rgba(190,132,66,.2) 80%,transparent)}#cria .ro:is(:focus,:focus-within,:hover) i{opacity:1}#cria .ro:hover{color:#f4ecdb}
  #cria .ro u{display:block;width:26px;height:26px;margin-left:9px;text-decoration:none}#cria .ro u.on{outline:1.5px solid #f0dfb9;outline-offset:3px}
  #cria .ro input{all:unset;width:270px;text-align:right;font:inherit;color:inherit;user-select:text;-webkit-user-select:text}#cria .ro input::placeholder{color:#a0957f}`;
  document.head.appendChild(css);

  /* ---- montagem ---- */
  const C=document.createElement('div');C.id='cria';C.hidden=true;C.setAttribute('role','dialog');C.setAttribute('aria-label','Criação de personagem');
  const F=V8_TELAS.fotos,TELAS3=['Povo','Ofício','Rosto'];
  C.innerHTML='<div class="tela pv"><div class="faixas">'+POVOS.map(k=>'<button class="fx" data-k="'+k+'" aria-label="'+TERRA[k].n+'"><div class="ce cam" data-p="8"></div><img class="pf" alt=""><div class="so"></div><div class="no">'+TERRA[k].n+'</div></button>').join('')+'</div><div class="pal"><div class="pvt"><div><p class="nome"></p><p class="fr"></p></div></div></div></div>'+
    '<div class="tela of"><div class="lago cam" data-p="9"></div><div class="nv nv1"></div><div class="tre"></div><div class="pal"><div class="fila cam" data-p="15">'+OFS.map(k=>'<button class="si" data-k="'+k+'"><img alt=""><b>'+CLASSES[k].name+'</b></button>').join('')+'</div></div><div class="bra"></div><div class="pal"><img class="figo cam" data-p="26" alt=""></div><div class="nv nv2"></div><div class="pal"><div class="tx"><p class="nome"></p><p class="fr"></p><p class="fr mal"></p><div class="its"></div><div class="itn"></div><div class="num"></div></div><button class="atb" aria-pressed="false">Atributos</button></div></div>'+
    '<div class="tela rt"><div class="lago"></div><div class="halo"></div><canvas></canvas><div class="esc"></div><div class="pal"><div class="lis"></div></div></div>'+
    '<canvas class="grao" width="256" height="256"></canvas><div class="pal fim"><div class="topo">'+TELAS3.map((t,i)=>'<button data-i="'+i+'" tabindex="-1">'+t+'</button>').join('')+'</div><button class="vol">Voltar</button><button class="seg">Seguir</button></div>';
  document.body.appendChild(C);
  const q=s=>C.querySelector(s),Q=s=>[...C.querySelectorAll(s)],cv=q('.rt canvas'),seg=q('.seg'),vol=q('.vol'),atb=q('.atb'),som=n=>{try{INTRO.ui[n]();}catch(e){}};
  V8.fotoVida=(d,e)=>foto(d,e);V8.fotoVidaFim=fotoFim;
  {const g=q('.grao'),x=g.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}x.putImageData(d,0,0);const u=g.toDataURL();const z=document.createElement('div');z.className='grao';z.style.cssText='mix-blend-mode:overlay;background:url('+u+')';g.replaceWith(z);}

  let aberta=false,passo=0,povo='alder',of='cavaleiro',doSave=false,AP0=null,guarda=null,FIG=null,pedindo=null;
  /* as pinturas só vêm do disco quando a criação abre, e saem da memória quando ela fecha */
  const figuras=()=>FIG?Promise.resolve(FIG):pedindo||(pedindo=__pacote('criacao').then(p=>{FIG=p;pedindo=null;return p;}));
  const fig=k=>FIG[k]?'data:image/webp;base64,'+FIG[k]:'';
  const pinta=()=>{for(const b of Q('.fx')){const T=TERRA[b.dataset.k],c=b.querySelector('.ce');c.style.backgroundImage='url('+(F[T.foto]||fig(T.foto))+')';c.style.backgroundPosition=T.pos+' 50%';b.querySelector('.pf').src=fig(b.dataset.k);}
    for(const b of Q('.si'))b.querySelector('img').src=fig(b.dataset.k+'-p');for(const l of Q('.lago'))l.style.backgroundImage='url('+F.lagoa+')';};
  const larga=()=>{for(const i of Q('.pf,.si img,.figo'))i.removeAttribute('src');for(const c of Q('.ce,.lago'))c.style.backgroundImage='';};

  /* ---- povo ---- */
  const poePovo=(k,toca)=>{const mudou=povo!==k;povo=k;const i=POVOS.indexOf(k),T=TERRA[k];for(const b of Q('.fx'))b.classList.toggle('on',b.dataset.k===k);
    const d=q('.pvt>div');d.style.left=(i*210+300)/1440*100+'%';d.children[0].textContent=T.n;d.children[1].textContent=T.t;
    player.appearance.povo=k;if(mudou)Object.assign(player.appearance,T.ap,{beardColor:T.ap.hairColor,rosto:PADRAO[k][player.appearance.sex==='feminino'?1:0]});acerta(player.appearance);if(toca)som('foco');};
  /* ---- ofício ---- */
  const NC={'w:gladio':'Gládio','w:arco':'Arco','a:couro':'Gibão de couro','a:trapos':'Roupa da terra','c:food':'Pão','c:water':'Água','c:bandage':'Curativo','c:herb':'Ervas','m:arrows':'Flechas'},nomeDe=k=>NC[k]||(V8.nomeDe&&V8.nomeDe(k)||'').split(', ')[0];
  let troca=0;const poeOf=(k,toca)=>{of=k;const c=CLASSES[k],A=c.at,o=V8.prog.doze(A),tx=q('.tx');for(const b of Q('.si'))b.classList.toggle('on',b.dataset.k===k);
    tx.children[0].textContent=c.name;tx.children[1].textContent=FALA[k][0];tx.children[2].textContent=FALA[k][1];
    q('.its').innerHTML=[['w:'+c.arma,1],...(c.esc?[['k:esc_'+c.esc,1]]:[]),['a:'+c.arm,1],...c.pecas.map(p=>['p:'+p,1]),...c.leva].map(([i,n])=>'<span data-n="'+nomeDe(i)+(n>1?', '+n:'')+'">'+V8.img(i)+(n>1?'<em>'+n+'</em>':'')+'</span>').join('')+(c.lume?'<span data-n="Lume, '+c.lume+'"><img src="@DADOS@hud/saco.png" alt=""><em>'+c.lume+'</em></span>':'');
    q('.itn').textContent='';for(const s of Q('.its span'))s.onpointerenter=()=>{q('.itn').textContent=s.dataset.n;};q('.its').onpointerleave=()=>{q('.itn').textContent='';};
    q('.num').innerHTML='<div class="tr3"><div><b>'+Math.round(50+6*A[0])+'</b>Vida</div><div><b>'+V8.prog.folego(o)+'</b>Fôlego</div><div><b>'+Math.round(V8.prog.veste(o))+' kg</b>Peso que veste</div></div><div class="a8">'+V8.prog.AT.map(([,n],i)=>'<div class="'+(A[i]>=13?'f':'')+'">'+n+'<b>'+A[i]+'</b></div>').join('')+'</div>';
    const g=q('.figo'),n=++troca;if(!toca){g.src=fig(k);g.classList.remove('fora');return;}som('foco');g.classList.add('fora');setTimeout(async()=>{if(n!==troca)return;g.src=fig(k);try{await g.decode();}catch(e){}if(n===troca)g.classList.remove('fora');},240);};
  const atributos=v=>{const t=q('.tx');v=v??!t.classList.contains('at');t.classList.toggle('at',v);atb.textContent=v?'Resumo':'Atributos';atb.setAttribute('aria-pressed',v);};

  /* ---- rosto ---- */
  const VAL={masculino:'Homem',feminino:'Mulher'},velha=k=>CREATOR_OPTS.find(x=>x[0]===k)[2],COR=new Set(['skin','hairColor','beardColor']);
  const NOMES=new Map([[0x17120e,'Preto'],[0x2a1d14,'Castanho-escuro'],[0x4a3220,'Castanho'],[0x6b4a2c,'Castanho-claro'],[0x7a3f22,'Ruivo'],[0xa98a58,'Loiro'],[0x8b8378,'Grisalho'],[0xcfc8b8,'Branco']]);
  const opcoes=()=>{const f=player.appearance.sex==='feminino',L=[['name','Nome',null],['sex','Corpo',velha('sex')],['rosto','Rosto',doSexo(f).map(k=>[k,ROSTOS[k][0]])],['hairColor',player.appearance.rosto==='h4'?'Cor da sobrancelha':'Cor do cabelo',HC]];
    if(!f)L.push(['corte','Barba',[['inteira','Inteira'],['aparada','Aparada']]],['beardColor','Cor da barba',HC]);return[...L,['skin','Pele',SK],['height','Altura',velha('height')],['build','Porte',velha('build')]];};
  const linhas=()=>{const a=acerta(player.appearance),at=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#cria .ro'),foco=at&&at.dataset.k;
    q('.lis').innerHTML=opcoes().map(([k,n,o])=>{if(k==='name')return'<div class="ro" data-k="name"><span>Nome</span><input id="criaNome" maxlength="24" placeholder="Sem nome" spellcheck="false" autocomplete="off"></div>';
      if(COR.has(k))return'<div class="ro" tabindex="0" data-k="'+k+'"><span>'+n+'</span><span>'+o.map(c=>'<u data-v="'+c+'"'+(NOMES.has(c)&&k!=='skin'?' title="'+NOMES.get(c)+'"':'')+' class="'+(a[k]===c?'on':'')+'" style="background:#'+c.toString(16).padStart(6,'0')+'"></u>').join('')+'</span></div>';
      const e=o.find(x=>x[0]===a[k])||o[0];return'<div class="ro" tabindex="0" data-k="'+k+'"><span>'+n+'</span><span><i data-d="-1">‹</i>'+(VAL[e[0]]||e[1])+'<i data-d="1">›</i></span></div>';}).join('');
    const inp=$('criaNome');inp.value=a.name||'';inp.oninput=()=>{player.appearance.name=inp.value.trim();};
    for(const r of Q('.ro')){r.addEventListener('focusin',()=>{const k=r.dataset.k;quadro=DE[k]||'busto';olhar=PERTO[k]||'meio';});r.onclick=e=>{const k=r.dataset.k;if(k==='name'){inp.focus();return;}if(e.target.dataset.v)poe(k,+e.target.dataset.v);else if(e.target.dataset.d)muda(k,+e.target.dataset.d);else r.focus({preventScroll:true});};}
    if(foco&&foco!=='name'){const r=q('.ro[data-k="'+foco+'"]');if(r)r.focus({preventScroll:true});}};
  const poe=(k,v)=>{player.appearance[k]=v;som('foco');const r=q('.ro[data-k="'+k+'"]');if(r)r.focus({preventScroll:true});linhas();poeRosto();applyAppearance();};
  const muda=(k,d)=>{const L=opcoes().find(x=>x[0]===k),o=L&&L[2];if(!o)return;const V=o.map(x=>Array.isArray(x)?x[0]:x),i=V.indexOf(player.appearance[k]);poe(k,V[(i+d+V.length)%V.length]);};
  /* o rosto aparece de cabeça descoberta, com a roupa do povo; o que se vestia volta ao sair */
  const despe=()=>{if(guarda)return;guarda={a:player.armor,w:player.weapon,s:player.shieldType,e:{...V8.eq}};for(const k in V8.eq)delete V8.eq[k];player.armor='trapos';player.shieldType='nenhum';applyAppearance();},
    revestir=()=>{if(!guarda)return;player.armor=guarda.a;player.weapon=guarda.w;player.shieldType=guarda.s;for(const k in V8.eq)delete V8.eq[k];Object.assign(V8.eq,guarda.e);guarda=null;applyAppearance();buildWeaponVisual(player.weapon);V8.buildShield&&V8.buildShield(player.shieldType);};

  /* ---- andamento ---- */
  const vai=(n,toca)=>{passo=n;if(toca)som(toca);Q('.tela').forEach((t,i)=>t.classList.toggle('on',i===n));Q('.topo button').forEach((b,i)=>{b.classList.toggle('on',i===n);b.disabled=i>n;});seg.textContent=n===2?'Começar':'Seguir';
    if(n===2){linhas();despe();quadro='busto';olhar='meio';ryaw=.22;liga(cv);}else{desliga();revestir();}
    setTimeout(()=>{if(!aberta||passo!==n)return;const e=n===0?q('.fx.on'):n===1?q('.si.on'):$('criaNome');e&&e.focus({preventScroll:true});},30);};
  const abre=async has=>{if(aberta)return;aberta=true;doSave=!!has;creatorOpen=true;AP0={...player.appearance};document.body.classList.add('v8cria');$('menuNav').style.display='none';
    try{await figuras();}catch(e){console.warn('figuras da criação',e);FIG=FIG||{};}if(!aberta)return;pinta();{const k=TERRA[AP0.povo]?AP0.povo:'alder';povo=AP0.povo===k?k:'';poePovo(k);}poeOf(of);atributos(false);C.hidden=false;void C.offsetWidth;C.classList.add('on');vai(0);anda();};
  const fecha=()=>{aberta=false;creatorOpen=false;desliga();revestir();C.classList.remove('on');$('menuNav').style.display='';setTimeout(()=>{if(!aberta){C.hidden=true;larga();FIG=null;}},520);};
  const desiste=()=>{player.appearance=AP0;fecha();applyAppearance();document.body.classList.remove('v8cria');som('volta');};
  const comeca=()=>{if(!aberta||C.dataset.indo)return;C.dataset.indo=1;som('confirma');const a={...player.appearance};desliga();revestir();if(doSave){clearSave();resetNewGameState();}player.appearance=a;applyAppearanceBonus();applyClass(of);applyAppearance();creatorDone=true;
    V8.parte(()=>{$('startBtn').click();});setTimeout(()=>{fecha();document.body.classList.remove('v8cria');delete C.dataset.indo;},900);};
  const segue=()=>passo<2?vai(passo+1,'confirma'):comeca(),volta=()=>passo?vai(passo-1,'volta'):desiste();
  seg.onclick=segue;vol.onclick=volta;atb.onclick=()=>{atributos();som('foco');};
  for(const b of Q('.topo button'))b.onclick=()=>{if(+b.dataset.i<passo)vai(+b.dataset.i,'volta');};
  for(const b of Q('.fx'))b.onclick=()=>{if(b.dataset.k!==povo)poePovo(b.dataset.k,true);};
  for(const b of Q('.si'))b.onclick=()=>{if(b.dataset.k!==of)poeOf(b.dataset.k,true);};
  openCreator=abre;closeCreator=()=>{if(aberta)desiste();};
  V8.criacao={abre,vai,poePovo,poeOf,estado:()=>({aberta,passo,povo,of}),busto:()=>busto};

  /* ---- camadas: cada plano anda um tanto, com atraso; parado, não gasta quadro ---- */
  let mx=0,my=0,x=0,y=0,rodando=false;const CAM=Q('.cam').map(e=>[e,+e.dataset.p]);
  const quadro3=()=>{if(!aberta){rodando=false;return;}x+=(mx-x)*.045;y+=(my-y)*.045;for(const[e,p]of CAM)e.style.transform='translate3d('+(-x*p).toFixed(2)+'px,'+(-y*p*.4).toFixed(2)+'px,0)';if(Math.abs(mx-x)+Math.abs(my-y)<.002){rodando=false;return;}requestAnimationFrame(quadro3);};
  const anda=()=>{if(!rodando&&aberta&&!matchMedia('(prefers-reduced-motion:reduce)').matches){rodando=true;requestAnimationFrame(quadro3);}};
  C.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;anda();});

  /* ---- teclado e controle: antes do atalho do título ---- */
  addEventListener('keydown',e=>{if(!aberta||started)return;const k=e.code,a=document.activeElement,ro=a&&a.closest&&a.closest('#cria .ro'),para=()=>{e.preventDefault();e.stopImmediatePropagation();};
    if(k==='Escape'){para();if(!e.repeat)volta();return;}
    if(k==='Enter'||k==='NumpadEnter'){if(e.repeat){para();return;}if(ro){para();const R=Q('.ro'),i=R.indexOf(ro);(R[i+1]||seg).focus({preventScroll:true});return;}if(a===vol||a===atb||a===seg)return;para();segue();return;}
    if(a&&a.id==='criaNome'&&!/^Arrow(Up|Down)$/.test(k)){e.stopImmediatePropagation();return;}
    if(!/^Arrow/.test(k))return;para();const d=k==='ArrowRight'||k==='ArrowDown'?1:-1,lado=k==='ArrowLeft'||k==='ArrowRight';
    if(passo<2){const L=passo?OFS:POVOS,S=passo?'.si.on':'.fx.on';if(lado&&![vol,seg,atb].includes(a)){const v=L[(L.indexOf(passo?of:povo)+d+L.length)%L.length];passo?poeOf(v,true):poePovo(v,true);q(S).focus({preventScroll:true});return;}
      const B=passo?[vol,atb,seg]:[vol,seg];if(lado){B[(B.indexOf(a)+d+B.length)%B.length].focus();return;}if(d>0)seg.focus();else q(S).focus({preventScroll:true});return;}
    if(lado){if(ro)muda(ro.dataset.k,d);else(a===vol?seg:vol).focus();return;}
    const R=[...Q('.ro'),seg];let i=ro?R.indexOf(ro):R.indexOf(seg);i=(i+d+R.length)%R.length;const t=R[i];(t.dataset&&t.dataset.k==='name'?$('criaNome'):t).focus({preventScroll:true});som('foco');},true);
  {const _pt=V8.padTitulo;V8.padTitulo=(s,v)=>{if(!aberta)return _pt?_pt(s,v):false;const k=v?'Escape':s[1]>0?'ArrowDown':s[1]<0?'ArrowUp':s[0]>0?'ArrowRight':'ArrowLeft';dispatchEvent(new KeyboardEvent('keydown',{code:k,key:k,bubbles:true,cancelable:true}));return true;};}
  /* o botão A clica no que tem foco: na figura já escolhida, isso é seguir */
  C.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.fx.on,.si.on');if(b&&!e.detail&&!e.isTrusted)segue();});
}
