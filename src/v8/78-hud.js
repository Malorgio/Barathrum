/* ---------- V8.14 — O QUE APARECE NA TELA ----------
   Pouco texto, só quando muda. Corpo fala por ícone e palavra, nunca por número.
   Coisa no chão é a própria coisa: os losangos flutuantes foram embora. */
{
  const css=document.createElement('style');css.textContent=`
   #title,#dlgTree,#market,#equip,#journal{user-select:none;-webkit-user-select:none}
   #prompt,body #prompt{font:400 19px Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:#ece5d4!important;text-shadow:0 1px 3px #000,0 0 14px #000;bottom:19%!important;display:flex;align-items:center;gap:10px;white-space:nowrap}
   #prompt kbd{font:500 16px Alegreya Sans,sans-serif;min-width:28px;padding:3px 7px;text-align:center;color:#ece5d4;background:rgba(16,12,10,.82);border:1px solid #8d7850}
   #targetHud{top:92px!important}
   #areaTitle,#locName{letter-spacing:.06em!important;text-indent:0!important;text-transform:none!important}
   #dlgTree{border-radius:0!important;max-height:78vh;overflow:auto;width:min(640px,92vw)!important;padding:22px 26px!important}#dlgTreeName{font:400 18px Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--cm-meta)!important}#dlgTreeText{font:400 21px/1.45 Alegreya,serif!important;font-style:normal!important;color:var(--cm-title)!important;text-shadow:none!important}
   #dlgTreeChoices{gap:0!important}#dlgTreeChoices .dlgChoice{font:400 18px Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;text-shadow:none!important;background:none!important;border:0!important;border-top:1px solid var(--cm-line)!important;box-shadow:none!important;border-radius:0!important;min-height:44px;padding:8px 10px!important;color:var(--cm-text)!important}#dlgTreeChoices .dlgChoice:hover,#dlgTreeChoices .dlgChoice:focus-visible,#dlgTreeChoices .dlgChoice.sel{background:rgba(150,128,96,.14)!important;color:var(--cm-title)!important;box-shadow:inset 2px 0 0 var(--cm-gold)!important;outline:none}.dlgChoice .tag{font:500 15px Alegreya Sans,sans-serif!important;letter-spacing:0!important}
   #dialogue{border-radius:0!important}#dialogue b{font:400 17px Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--cm-meta)!important}#dialogue p{font:400 20px/1.45 Alegreya,serif!important;font-style:normal!important}
   #title{align-items:flex-start!important}#title.hidden{pointer-events:none}#title .logo{margin:0;text-indent:0!important}#title .sub{font:400 20px Alegreya,serif!important;font-style:normal!important;letter-spacing:0!important;text-indent:0!important;text-transform:none!important;text-align:left!important;opacity:1!important;max-width:none!important}#title #menuNav{align-items:flex-start!important}
   #title .menuPanel{border-radius:0!important;max-width:720px}#title .menuPanel h3{letter-spacing:.02em!important;text-transform:none!important}
   `;document.head.appendChild(css);

  /* ---- uma coisa de cada vez: o resto mora no diário ---- */
  const inteira=questText,curta=()=>String(inteira()).split(' · ')[0];questText=curta;V8.pendente=()=>String(inteira()).split(' · ').map(s=>s.replace(/^Trabalhos: /,''));
  const q0=document.getElementById('questTxt');if(q0)q0.textContent=curta();
  const _tj=toggleJournal;toggleJournal=function(f){_tj(f);const l=document.getElementById('journalList');if(document.getElementById('journal').classList.contains('open')){if(V8.pendente().length)l.insertAdjacentHTML('afterbegin','<section class="v8gente"><h3>O que ficou por fazer</h3>'+V8.pendente().map(x=>'<article><p class="m">'+x+'</p></article>').join('')+'</section>');const b=document.getElementById('journalBest');if(b)b.textContent='Abrir o bestiário';l.parentNode.scrollTop=0;}else V8.mostra_questTxt&&V8.mostra_questTxt();};


  /* ---- coisa é coisa: cada ponto de coleta mostra o que é ---- */
  const MAPA=[[/adaga/,'w:adaga'],[/garrafa/,'w:garrafa'],[/foice/,'w:foice'],[/forcado/,'w:forcado'],[/ pá$/,'w:pa'],[/enxada/,'w:enxada'],[/machado/,'w:machadoLenha'],[/martelo/,'w:martelo'],[/corrente/,'w:corrente'],[/bordão/,'w:bordao'],[/pedra na mão/,'w:pedraMao'],[/tocha/,'w:tochaArma'],[/arco de caça/,'w:arco'],[/lança de mil/,'w:lanca'],[/vento nevado/,'w:montanhaLanca'],[/couro curtido/,'a:couro'],[/comida/,'c:food'],[/curativo|pano/,'c:bandage'],[/flechas/,'m:arrows'],[/badalo/,'k!:bad'],[/ervas/,'c:herb'],[/besta/,'w:besta'],[/Colher na/,'g:ervaMercado'],[/manto de pele/,'a:mantoPele'],[/couro refor/,'a:couroRef'],[/caçador/,'a:cacador'],[/manto de neve/,'a:mantoNeve'],[/ogro/,'a:couracaOgro'],[/malha do sin/,'a:malhaSineiro'],[/armadura do Bispo/,'a:armaduraBispo'],[/lâmina do Bispo/,'w:bispoEspada']];
  let n=0;for(const it of interactables){const m=it.mesh;if(!m||!m.geometry||m.geometry.type!=='OctahedronGeometry')continue;const q=MAPA.find(q=>q[0].test(it.label));m.layers.set(31);m.visible=false;if(!q){it.mesh=null;continue;}try{const g=V8.pousa(it.zone,it.x,it.z,q[1],false);g.position.y=g.userData.q.gy;g.userData.q.ok=true;g.visible=!it.used&&!(it.timer>0);it.mesh=g;n++;}catch(e){it.mesh=null;console.warn('modelo',it.label,e);}}V8.trocados=n;
  for(const f of torchFlames)if(f.geometry&&f.geometry.type==='OctahedronGeometry'){f.layers.set(31);f.visible=false;}

  /* ---- fumaça macia no lugar das bolinhas ---- */
  {const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');for(let i=0;i<26;i++){const a=Math.sin(i*7.3)*12+32,b=Math.cos(i*4.1)*12+32,r=9+Math.abs(Math.sin(i*2.7))*10,g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);}const t=new THREE.CanvasTexture(c);smoke.material.map=t;smoke.material.size=2.1;smoke.material.needsUpdate=true;smoke.frustumCulled=false;}

  /* ---- acampamento nas ruínas: caldeirão de Baltasar ---- */
  {const x=59.4,z=-38.3,y=groundH(x,z),g=new THREE.Group(),fe=ironMat(),A=(geo,m,px,py,pz,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,py,pz);o.rotation.set(rx,0,rz);o.castShadow=true;g.add(o);return o;};for(let i=0;i<3;i++){const a=i*2.094;A(new THREE.CylinderGeometry(.03,.045,1.9,6),woodD,Math.cos(a)*.5,.86,Math.sin(a)*.5,-Math.sin(a)*.5,Math.cos(a)*.5);}A(new THREE.SphereGeometry(.34,14,10,0,6.3,1.2,1.95),fe,0,.62,0);A(new THREE.TorusGeometry(.31,.03,6,18),fe,0,.74,0,Math.PI/2);for(let i=0;i<5;i++)A(new THREE.CylinderGeometry(.055,.07,.75,6),woodD,Math.cos(i*1.26)*.22,.09,Math.sin(i*1.26)*.22,Math.sin(i*1.26)*1.35,-Math.cos(i*1.26)*1.35);for(const[a,b,s]of[[2.2,.6,.62],[2.7,-.3,.5],[-2.1,-.9,.55]])A(new THREE.BoxGeometry(s*1.3,s,s),woodD,a,s/2,b);g.position.set(x,y,z);scene.add(g);obstacles.push({x,z,r:.7});if(V8.candelaria)V8.candelaria(x,y+.3,z);}
}
