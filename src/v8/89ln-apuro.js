/* ---------- APURO: OSSO QUEBRADO, VENENO NO CORPO, ISCA E CORDA ----------
   Itens em 89ld. O osso só quebra num golpe que leva mais de um terço da vida; sem tala solda em oito dias, com ela em três.
   O veneno no próprio corpo tira vida até quase o fim, nunca mata sozinho. A corda amarrada fica no lugar e serve para subir. */
apuro:{
  if(!V8.con){console.warn('apuro sem consumíveis');break apuro;}
  const hyp=Math.hypot,fe=t=>flashPrompt(t),hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */,E={osso:0,tala:0,ven:0,tipo:'comum',curto:0,no:null};
  const quebrado=()=>E.osso>hoje();
  /* ---- osso ---- */
  const quebra=()=>{if(quebrado())return;E.osso=hoje()+8;E.tala=0;player.pain=Math.max(player.pain||0,60);fe('Alguma coisa estalou por dentro. A perna não responde direito.');};
  const _dp=damagePlayer;damagePlayer=function(...a){const h=player.hp,r=_dp.apply(this,a),d=h-player.hp;if(!player.dead&&player.hp>0&&d>=player.maxHp*.36&&Math.random()<.22)quebra();return r;};
  const _sm=survivalMul;survivalMul=function(){let m=_sm();if(quebrado()){const corre=(keys.ShiftLeft||keys.ShiftRight)&&player.st>1;m*=(E.tala?.82:.5)*(corre?.615:1);}return m;};
  /* ---- a corda no mundo ---- */
  let malha=null;const cord=new THREE.MeshStandardMaterial({color:0x8a7450,roughness:1}),its=[];
  const solta=()=>{if(malha){scene.remove(malha);malha.geometry.dispose();malha=null;}for(const it of its.splice(0)){const i=interactables.indexOf(it);if(i>=0)interactables.splice(i,1);}E.no=null;};
  const cede=()=>(weather.cur.rainAmt>.35||player.wet>60)&&Math.random()<.25;
  const vai=(x,z,alto)=>{const cai=!alto&&cede();player.pos.x=x;player.pos.z=z;player.pos.y=groundH(x,z);player.vel.set(0,0,0);collide(player.pos,.42,'vila');
    if(cai){damagePlayer(Math.min(player.hp-1,player.maxHp*.2),{trueDmg:true});fe('O nó molhado cedeu nos últimos metros.');}};
  const prende=(ax,az,bx,bz)=>{solta();E.no=[ax,az,bx,bz];const ya=groundH(ax,az)+.10,yb=groundH(bx,bz)+.05,L=hyp(bx-ax,bz-az)||1,ux=(bx-ax)/L,uz=(bz-az)/L;
    /* deita até a borda, dobra e cai por fora da pedra */let b=L;for(let d=0;d<L;d+=.1)if(groundH(ax+ux*d,az+uz*d)<ya-.6){b=d;break;}
    /* a pedra que se vê passa da borda do chão: um raio de fora para dentro acha a face, uma vez por nó */
    let face=b;{const t0=performance.now(),rc=new THREE.Raycaster();for(const k of[.25,.5,.8]){const y=ya+(yb-ya)*k,F=L+3;rc.set(new THREE.Vector3(ax+ux*F,y,az+uz*F),new THREE.Vector3(-ux,0,-uz));rc.camera=camera;rc.far=F;const H=rc.intersectObjects(scene.children.filter(o=>o!==player.group&&!o.isSprite&&!o.isPoints),true).filter(h=>h.object.visible&&h.object.isMesh&&!h.object.isSkinnedMesh&&h.object!==P.g);const h=H.find(h=>h.distance>.6);if(h)face=Math.max(face,Math.min(L+1.5,F-h.distance));}E.raio=[+b.toFixed(2),+face.toFixed(2),Math.round(performance.now()-t0)];}
    const p=(d,y)=>new THREE.Vector3(ax+ux*d,y,az+uz*d),f=Math.max(b+.28,face+.07),V=[p(0,ya)];if(b>.5)V.push(p(b*.5,groundH(ax+ux*b*.5,az+uz*b*.5)+.08));V.push(p(Math.max(.1,f-.2),ya+.05),p(f,ya-.18),p(f+.03,ya+(yb-ya)*.5),p(f,yb+.35),p(f+.5,yb));
    malha=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(V,false,'catmullrom',.15),48,.022,6),cord);malha.castShadow=true;malha.userData.keep=true;scene.add(malha);
    its.push(addInteract('vila',bx,bz,1.6,'Subir pela corda',()=>V8.faz('subindo',5,()=>{vai(ax,az,true);player.st=Math.max(0,player.st-45);})),
      addInteract('vila',ax,az,1.3,'Descer pela corda',()=>V8.faz('descendo',3.5,()=>vai(bx,bz)),{cond:()=>!keys.ShiftLeft}),
      addInteract('vila',ax,az,1.3,'Recolher a corda',()=>V8.faz('desfazendo o nó',2.5,()=>{solta();V8.dar('k:con_corda',1);fe('Dez metros de volta no ombro.');}),{cond:()=>!!keys.ShiftLeft}));};
  /* a borda: adiante, até cinco metros, um chão entre 2,2 e 10 m abaixo, seco e livre */
  const borda=()=>{if(player.zone!=='vila'||player.swimming)return null;const sx=Math.sin(player.yaw),sz=Math.cos(player.yaw),x=player.pos.x,z=player.pos.z,y=groundH(x,z);
    for(let d=1.5;d<=5;d+=.25){const X=x+sx*d,Z=z+sz*d,q=y-groundH(X,Z);if(q>=2.2&&q<=10){const u=groundH(X+sx*.8,Z+sz*.8);if(Math.abs(u-(y-q))>1.1)continue;const p=new THREE.Vector3(X,y-q,Z),a=p.x,b=p.z;collide(p,.42,'vila');if(hyp(p.x-a,p.z-b)<.5)return[x,z,X,Z];}}return null;};
  V8.apuro={E,quebrado,quebra,borda,prende,solta,
    tala(){if(!quebrado()){fe('Nenhum osso pede isso. Ainda.');return false;}if(E.tala){fe('Já está amarrado. Agora é tempo.');return false;}E.tala=1;E.osso=Math.min(E.osso,hoje()+3);player.pain=Math.max(0,(player.pain||0)-25);fe('Apertado com os dentes. Dá para andar. Correr, não.');return true;},
    pega(s,txt,tipo){if(!(E.ven>0)||tipo)E.tipo=tipo||'comum';E.ven=Math.max(E.ven,s);if(txt)fe(txt);},
    antidoto(){const t=E.ven>0;if(t&&E.tipo!=='comum'){/* o certo corta; o amargo só segura */E.ven*=.5;E.curto=hoje()+1;fe('Segura, mas não corta. Esse veneno pede outro frasco.');return true;}E.ven=0;E.curto=hoje()+2;fe(t?'Amargo até o osso. O formigamento para, e o fôlego vai junto.':'Sem veneno para cortar, corta você. O fôlego encurta.');return true;},
    isca(){if(player.food<1){fe('Precisa de comida para misturar.');return false;}let a=null,m=14;for(const e of enemies){if(e.dead||e.zone!==player.zone||e.boss||(e.alert||0)>.6)continue;const d=hyp(e.pos.x-player.pos.x,e.pos.z-player.pos.z);if(d<m){m=d;a=e;}}
      if(!a){fe('Ninguém por perto que vá comer isso.');return false;}player.food--;V8.envenena(a,22,Math.max(2,a.maxHp/26));fe('Pão no chão, pó por cima. Agora é esperar longe.');return true;},
    corda(){const b=borda();if(!b){fe('Aqui não há borda para descer.');return false;}prende(...b);vai(b[2],b[3]);if(malha)fe('A corda fica. Segurando correr, lá em cima, você a recolhe.');return true;}};
  /* ---- o corpo ---- */
  let teve=0;const _us=updateSurvival;updateSurvival=function(dt){_us(dt);if(!started||player.dead)return;const t=hoje();
    if(E.osso&&E.osso<=t){E.osso=0;E.tala=0;fe('O osso soldou. Torto, mas seu.');}
    if(E.ven>0){E.ven=Math.max(0,E.ven-dt);player.hp=Math.max(Math.min(player.hp,1),player.hp-dt*.9);if(E.ven===0)fe('O veneno passou. O corpo venceu, desta vez.');}
    if(E.curto>t)player.st=Math.min(player.st,player.maxSt*.75);
    const n=player.kit.con_venenoRato||0;if(n>teve){const v=villagers.find(q=>q.p==='marta'&&!q.dead);if(v&&V8.lembra&&hyp(v.pos.x-player.pos.x,v.pos.z-player.pos.z)<8)V8.lembra('marta','comprou veneno de rato comigo',-.5);}teve=n;};
  /* ---- guardar: a corda amarrada fica onde está ---- */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),apuro:{osso:+E.osso.toFixed(3),tala:E.tala,ven:+E.ven.toFixed(1),tipo:E.tipo,curto:+E.curto.toFixed(3),no:E.no&&E.no.map(v=>+v.toFixed(2))}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const a=v.apuro||{},n=x=>Number.isFinite(x)?Math.max(0,x):0;solta();E.osso=n(a.osso);E.tala=a.tala?1:0;E.ven=Math.min(60,n(a.ven));E.tipo=/^(lamina|cova|fera)$/.test(a.tipo)?a.tipo:'comum';E.curto=n(a.curto);teve=player.kit.con_venenoRato||0;if(Array.isArray(a.no)&&a.no.length===4&&a.no.every(Number.isFinite))prende(...a.no);};
}
