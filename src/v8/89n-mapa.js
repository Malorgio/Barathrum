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
  const _dm=drawMap;
  drawMap=function(){const cv=document.getElementById('mapCv');
    if(mapMode!=='provincia'){if(cv.width!==900){cv.width=900;cv.height=900;}_dm();dica();return;}
    if(cv.width!==1600||cv.height!==1200){cv.width=1600;cv.height=1200;}
    const g=cv.getContext('2d');g.fillStyle='#c8b08a';g.fillRect(0,0,1600,1200);if(prov.complete&&prov.naturalWidth)g.drawImage(prov,0,0,1600,1200);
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
