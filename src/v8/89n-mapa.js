/* ---------- MAPA EM TRÊS NÍVEIS (auditoria da interface, fase 5) ----------
   M abre e fecha. Q e E trocam o nível: a vila (ou a área onde você está), o vale e a província.
   A província é o mapa da ilha nova (assets/telas/provincia.jpg), com a costa, os biomas, as
   estradas e os rios que existem no jogo. */
{
  const NIV=['regional','global','provincia'],NOME={regional:'Vila',global:'Vale',provincia:'Província'};
  /* a imagem sai de previas/ilha-mapa/provincia.html; 16800 por 12600 m de mundo, a partir de (-8400, -6350) */
  const prov=new Image();prov.onload=()=>{if(mapOpen&&mapMode==='provincia')drawMap();};prov.src=V8_TELAS.provincia;
  const fazProv=()=>prov;let fora=null;/* o último lugar a céu aberto: dentro de casa ou caverna, vale a porta */
  const css=document.createElement('style');css.textContent=`
  body #map{background:radial-gradient(ellipse at 50% 50%,rgba(4,3,3,.55),rgba(4,3,3,.9))!important}
  body #mapPaper{border:0!important;box-shadow:0 30px 80px rgba(0,0,0,.7)!important;border-radius:0!important;transition:width .25s,height .25s}
  body #map[data-n=provincia] #mapPaper{width:min(94vw,calc(88vh * 4 / 3))!important;height:min(calc(94vw * 3 / 4),88vh)!important}
  body #mapHint{bottom:-34px!important;font:400 13px Alegreya Sans,sans-serif!important;letter-spacing:.1em!important;color:#aea493!important;text-shadow:0 1px 2px #000}
  body #mapHint b{font:400 13px Cinzel,serif;letter-spacing:.18em;color:#7d7366;margin:0 8px;font-weight:400}
  body #mapHint b.on{color:#eae2d2}
  body #mapHint kbd{display:inline-block;min-width:16px;padding:1px 5px;margin:0 6px;border:1px solid rgba(161,139,101,.5);font:600 11px Alegreya Sans,sans-serif;color:#d8ccae}
  `;document.head.appendChild(css);
  const dica=()=>{const h=document.getElementById('mapHint');if(!h)return;const t=V8.tecla?V8.tecla('mapa'):'M';
    const s='<kbd>Q</kbd>'+NIV.map(n=>'<b class="'+(n===mapMode?'on':'')+'">'+NOME[n]+'</b>').join('·')+'<kbd>E</kbd><span style="margin-left:26px"><kbd>'+t+'</kbd>fecha</span>';
    if(h.innerHTML!==s)h.innerHTML=s;document.getElementById('map').dataset.n=mapMode;};
  /* a vila do cruzamento nasceu depois do desenho do mapa: a mesma tinta, por cima da estrada de Derradeira */
  const nevoeiro=g=>{const k=1600/16800,x=(-4000+8400)*k,y=(320+6350)*k,T='#3a2618';g.save();g.translate(x,y);g.lineWidth=1.3;g.lineJoin='round';g.strokeStyle=T;
    const casa=(a,b,w,h,t)=>{g.fillStyle='#e6d2a4';g.fillRect(a,b-h,w,h);g.strokeRect(a,b-h,w,h);g.beginPath();g.moveTo(a-2,b-h);g.lineTo(a+w*.22,b-h-6);g.lineTo(a+w*.78,b-h-6);g.lineTo(a+w+2,b-h);g.closePath();g.fillStyle=t;g.fill();g.stroke();};
    /* o mosteiro no morro: nave, torre do cruzeiro e a Torre dos Livros */
    casa(4,-12,26,9,'#5f6670');g.fillStyle='#d9c596';g.fillRect(13,-36,8,18);g.strokeRect(13,-36,8,18);g.beginPath();g.moveTo(11,-36);g.lineTo(17,-46);g.lineTo(23,-36);g.closePath();g.fillStyle='#5f6670';g.fill();g.stroke();
    g.fillStyle='#d9c596';g.fillRect(31,-30,7,18);g.strokeRect(31,-30,7,18);g.beginPath();g.moveTo(29,-30);g.lineTo(34.5,-39);g.lineTo(40,-30);g.closePath();g.fillStyle='#5f6670';g.fill();g.stroke();
    casa(-30,0,13,7,'#8d4a34');casa(-13,3,12,7,'#7b6a4a');casa(4,1,13,7,'#8d4a34');casa(-22,-10,11,6,'#7b6a4a');
    g.font='600 19px Cinzel,serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(222,206,158,.9)';g.fillStyle='#2e1d12';g.strokeText('VILA DO NEVOEIRO',0,26);g.fillText('VILA DO NEVOEIRO',0,26);g.restore();};
  /* as estradas entre cidades nasceram depois do desenho: o mesmo traço vermelho; as trilhas, em pontos. Somem perto do nome e do desenho das cidades */
  let camada=null;const estradas=g=>{const TR=V8.ilha&&V8.ilha.TRI;if(!TR)return;if(!camada){camada=document.createElement('canvas');camada.width=1600;camada.height=1200;const c=camada.getContext('2d'),k=1600/16800,P=(x,z)=>[(x+8400)*k,(z+6350)*k];c.lineJoin=c.lineCap='round';
      const risca=(X,Z,n,larga)=>{c.beginPath();for(let i=0;i<n;i+=3){const p=P(X[i],Z[i]);i?c.lineTo(...p):c.moveTo(...p);}c.lineTo(...P(X[n-1],Z[n-1]));c.setLineDash(larga?[]:[1,5]);c.lineWidth=larga?1.7:2.1;c.strokeStyle=larga?'#9c2f22':'#5a3a24';c.stroke();};
      for(const t of TR)risca(t.X,t.Z,t.n,t.larga);const B=V8.ponteCaldeira;if(B&&B.ponto){const a=B.ponto(0),b=B.ponto(B.L);risca([a[0],b[0]],[a[1],b[1]],2,1);}
      c.globalCompositeOperation='destination-out';c.setLineDash([]);for(const[x,z,a,b]of[[-4290,-2650,95,60],[4480,-2820,58,40],[-6850,420,80,56],[-250,2520,118,52],[4620,2700,80,56],[-3980,480,96,20]]){const[u,v]=P(x,z);c.beginPath();c.ellipse(u,v,a*.86,b*.86,0,0,7);c.fill();}}
    g.drawImage(camada,0,0);};
  const _dm=drawMap;
  drawMap=function(){const cv=document.getElementById('mapCv');
    if(mapMode!=='provincia'){if(cv.width!==900){cv.width=900;cv.height=900;}_dm();dica();return;}
    if(cv.width!==1600||cv.height!==1200){cv.width=1600;cv.height=1200;}
    const g=cv.getContext('2d');g.fillStyle='#c8b08a';g.fillRect(0,0,1600,1200);if(prov.complete&&prov.naturalWidth)g.drawImage(prov,0,0,1600,1200);
    estradas(g);nevoeiro(g);
    /* você está aqui, no lugar de verdade */
    if(player.zone==='vila')fora=[player.pos.x,player.pos.z];const o=fora||[0,0],k=1600/16800,t=performance.now()/1000;
    const x=Math.max(30,Math.min(1570,(o[0]+8400)*k)),y=Math.max(30,Math.min(1170,(o[1]+6350)*k)),dir=x<240;
    g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle='#8f2226';g.fillRect(-6,-6,12,12);g.restore();
    g.strokeStyle='rgba(143,34,38,.8)';g.lineWidth=2;g.beginPath();g.arc(x,y,14+Math.sin(t*3)*2,0,7);g.stroke();
    g.font='italic 600 24px Alegreya,Georgia,serif';g.lineWidth=7;g.lineJoin='round';g.strokeStyle='rgba(226,206,160,.9)';g.textAlign=dir?'left':'right';const tx=x+(dir?26:-26);g.strokeText('você está aqui',tx,y+7);g.fillStyle='#5c1420';g.fillText('você está aqui',tx,y+7);
    dica();};
  const _tm=toggleMap;
  toggleMap=function(f){if(f===undefined&&mapOpen){_tm(false);return;}if(f===undefined||f===true){_tm(true);/* fora do vale, abre na província */if(player.zone==='vila')fora=[player.pos.x,player.pos.z];mapMode=fora&&Math.hypot(...fora)>700?'provincia':'regional';drawMap();return;}_tm(f);};
  const nivel=d=>{const i=(NIV.indexOf(mapMode)+d+NIV.length)%NIV.length;mapMode=NIV[i];drawMap();if(V8.som)try{V8.som('pagina',player.pos.x,player.pos.z,{v:.2});}catch(e){}};
  addEventListener('keydown',e=>{if(!mapOpen||e.repeat)return;if(e.code==='KeyQ'||e.code==='ArrowLeft'){nivel(-1);e.preventDefault();e.stopImmediatePropagation();}
    else if(e.code==='KeyE'||e.code==='ArrowRight'){nivel(1);e.preventDefault();e.stopImmediatePropagation();}},true);
  V8.mapa={nivel,fazProv,dica};
}
