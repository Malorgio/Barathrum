"""Folhas de prova da mão no cabo (89zzzz-pulso). Gera em ferramentas/foto/nuvem/: pega-3p e pega-1p (o jogador com cada tipo de item),
pega-gente (os corpos esculpidos, no lugar deles) e pega-busto (a sala da foto que o Felipe mandou) e pega-jogo (golpe, defesa, guardar e sacar pelo comando, com o laço de verdade).
O laço para e o relógio é de mentira, a 30 quadros por segundo: a pose sai igual em máquina lenta, e dá para comparar duas versões."""
import json

INI = r'''
window.__er=[];addEventListener('error',e=>__er.push(String(e.message).slice(0,200)));V8.cena=null;try{endOnboarding()}catch(e){}window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;
window.espera=async()=>{await w2(500);const p=document.getElementById("pas"),t=performance.now();while(p&&p.classList.contains("on")&&performance.now()-t<90000){p.dispatchEvent(new Event('pointerdown',{bubbles:true,cancelable:true}));await w2(200);}await w2(2500);};
setInterval(()=>{player.hp=player.maxHp;player.st=player.maxSt;},50);player.torchOn=false;
const k=document.createElement('canvas');k.width=1920;k.height=1080;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;display:none;background:#14110e';document.body.appendChild(k);window.__k=k;
window.__cam=null;{const t=V8.tickCam;V8.tickCam=d=>{t(d);if(__cam){const c=camera;__cam(c);c.updateProjectionMatrix();c.updateMatrixWorld();}};}
window.__corpo=(an,r=4.9)=>c=>{const a=player.yaw+an,y=P.g.position.y;c.fov=27;c.near=.1;c.position.set(player.pos.x+Math.sin(a)*r,y+1.45,player.pos.z+Math.cos(a)*r);c.lookAt(player.pos.x+Math.sin(player.yaw)*.2,y+1.05,player.pos.z+Math.cos(player.yaw)*.2);};
window.__mao=(l,an,r=1.25)=>c=>{const a=player.yaw+an,w=(l?P.J.wristL:P.J.wristR).getWorldPosition(new T3.Vector3());c.fov=27;c.near=.03;c.position.set(w.x+Math.sin(a)*r,w.y+.25*r,w.z+Math.cos(a)*r);c.lookAt(w);};
/* quanto a mão dobra sobre o antebraço, em graus */
window.__dobra=l=>{const v=new T3.Vector3(),e=(l?P.J.elbowL:P.J.elbowR),w=(l?P.J.wristL:P.J.wristR);P.g.updateMatrixWorld(true);const a=new T3.Vector3(0,-1,0).transformDirection(e.matrixWorld),b=new T3.Vector3(0,-1,0).transformDirection(w.matrixWorld);return Math.round(a.angleTo(b)*57.3);};
window.__arma=async id=>{ownedWeapons.add(id);if(durability[id]===undefined)durability[id]=weaponMaxDur(id);for(let i=0;i<5&&player.weapon!==id;i++){try{equipWeapon(id);}catch(e){__er.push('equipar '+id+': '+String(e.stack).slice(0,500));}await w2(500);}for(let i=0;i<60&&V8.arma&&V8.arma.fora;i++){if(V8.arma.st==='guardada')V8.arma.troca();await w2(100);}await w2(300);if(player.weapon!==id)__er.push('sem '+id);};
window.__para=async f=>{const raf=window.requestAnimationFrame,agora=performance.now.bind(performance);let rel=agora();const guard=[];/* mais de um laço pode estar rodando */window.requestAnimationFrame=q=>{guard.push(q);return 0;};await w2(150);performance.now=()=>rel;
 const passo=(pinta,antes)=>{rel+=1000/30;antes&&antes();animatePlayerRig(1/30);if(pinta)renderer.render(scene,camera);else{V8.poseAll(1/30);V8.tickShadow();}};
 const pose=(est)=>{player.atkT=0;player.atkHeavy=false;player.charging=player.blocking=player.correndo=false;player.vel.x=player.vel.z=0;V8.golpesSorteados&&V8.golpesSorteados.prende(1);let u=null;
  if(est==='apara')u=()=>{player.blocking=true;};else if(est==='anda')u=()=>{player.vel.x=Math.sin(player.yaw)*3;player.vel.z=Math.cos(player.yaw)*3;};
  for(let i=0;i<(est==='anda'?37:30);i++)passo(false,u);
  if(est[0]==='g'){const T=+est.slice(1),fam=V8.animArma.familia(),dur=(WEAPONS[player.weapon].dur||.5)*V8.animArma.fator();player.combo=1;player.hitDone=true;P.atkFamily=fam==='sword'?'slash':fam;player.atkDur=dur;let t=0;while(t<T){t=Math.min(t+1/30/dur,T);player.atkT=Math.max(1e-4,dur*(1-t));passo(false);}}
  return u;};
 try{return await f(passo,pose);}finally{performance.now=agora;window.requestAnimationFrame=raf;__cam=null;player.atkT=0;player.blocking=false;player.vel.x=player.vel.z=0;V8.golpesSorteados&&V8.golpesSorteados.prende(0);guard.forEach(q=>raf(q));}};
/* L: [arma, nome]; Q: [pose, câmera, nome da pose] */
window.__folha=async(tit,L,Q)=>{const g=k.getContext('2d'),S=renderer.domElement,W=1920/Q.length,H=Math.floor(1036/L.length),R=[];k.style.display='none';g.fillStyle='#14110e';g.fillRect(0,0,1920,1080);g.fillStyle='#e8dcc0';g.font='26px Alegreya,serif';g.fillText(tit,16,32);
 for(let i=0;i<L.length;i++){await __arma(L[i][0]);const r=[L[i][0]];player.torchOn=!!L[i][2];if(L[i][2])player.torch=Math.max(player.torch,400);await w2(L[i][2]?900:100);
  await __para((passo,pose)=>{let ant=null,u=null;Q.forEach(([est,cam,nome],j)=>{__cam=null;if(est!==ant){u=pose(est);ant=est;r.push(est+' '+__dobra(0)+'/'+__dobra(1));}__cam=cam;passo(true,u);const h=S.height,w=Math.min(S.width,h*W/H);g.drawImage(S,(S.width-w)/2,0,w,h,j*W+1,44+i*H,W-2,H-2);if(!i||!j){const s=(j?'':L[i][1]+(i?'':', '))+(i?'':nome);g.font='15px sans-serif';const q=g.measureText(s).width+12;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(j*W+1,44+i*H,q,22);g.fillStyle='#fff';g.fillText(s,j*W+7,44+i*H+16);}});});R.push(r.join(' '));}
 player.torchOn=false;k.style.display='block';return[R,__er.slice(0,3)];};
'''
VILA = "teleport('vila',-3766,1314,0,true);await espera();setDayHour(11);weather.kind='limpo';return[Math.round(player.pos.x),player.weapon,!!V8.pulso,__er]"
Q3 = "[['parado',__corpo(-.75),'parado'],['parado',__mao(0,-1.3),'mão direita'],['parado',__mao(1,.75),'mão esquerda'],['anda',__corpo(-.75),'andando'],['apara',__corpo(-.75),'aparando'],['g.33',__corpo(-.85),'golpe 33%'],['g.41',__corpo(-.85),'golpe 41%'],['g.41',__mao(0,-1.3,1.5),'mão no golpe']]"
Q1 = "[['parado',null,'parado'],['apara',null,'aparando'],['g.33',null,'golpe 33%'],['g.41',null,'golpe 41%']]"
G = [('a', 'Espada, adaga e maça', [('espada', 'Espada e escudo'), ('adaga', 'Adaga'), ('maca', 'Maça')]), ('b', 'Duas mãos', [('dragaoGarra', 'Montante'), ('machado', 'Machado'), ('lanca', 'Lança')]),
     ('c', 'Atirar e malhar', [('arco', 'Arco'), ('besta', 'Besta'), ('mangual', 'Mangual')]), ('d', 'Tocha', [('espada', 'Espada e tocha', 1), ('lanca', 'Lança e tocha', 1), ('tochaArma', 'Tocha como arma')])]
VISTA = "__k.style.display='none';__cam=null;V8.poeVista(%d);player.yaw=camYaw;await w2(2500);return[V8.fp,V8.fpOn]"

# os corpos esculpidos: cada um no lugar dele, vivo, com a câmera na mão
GENTE = r'''const G0=V8.gundar,NM=NOMES,vivos=new Map();{const a=G0.Corpo.prototype.aplica;if(!window.__viu){window.__viu=vivos;G0.Corpo.prototype.aplica=function(){__viu.set(this,performance.now());return a.apply(this,arguments);};}}
window.__gente=async(nome,p,h)=>{const X=p.X??p.x,Z=p.Z??p.z;let q=null;for(let k=0;k<16&&!q;k++){const a=k*.393,x=X+Math.sin(a)*16,z=Z+Math.cos(a)*16;if(groundH(x,z)>V8.ilha.MAR+1&&!terrainAt('vila',x,z).water)q=[x,z];}q=q||[X+16,Z];setDayHour(h);teleport('vila',q[0],q[1],Math.atan2(X-q[0],Z-q[1]),true);await espera();await w2(9000);setDayHour(h);__viu.clear();await w2(600);
 const g=__k.getContext('2d'),S=renderer.domElement;__k.style.display='none';g.fillStyle='#14110e';g.fillRect(0,0,1920,1080);const C=[...__viu.keys()].filter(c=>c.def.maoD&&c.g.visible&&c.raiz&&c.raiz.y>c.def.bacia[1][1]*.7).map(c=>[c,c.g.getWorldPosition(new T3.Vector3())]).filter(([c,w])=>Math.hypot(w.x-X,w.z-Z)<60).slice(0,5),R=[],W=Math.floor(1920/Math.max(1,C.length)),H=524;
 for(let i=0;i<C.length;i++){const[c]=C[i],m=(n)=>c.osso[n].getWorldPosition(new T3.Vector3());for(let v=0;v<2;v++){__cam=cm=>{const b=m('bacia'),d=m('maoD'),f=new T3.Vector3(0,0,1).transformDirection(c.osso.bacia.matrixWorld),a=Math.atan2(f.x,f.z)-(v?1.2:.75);if(v){cm.fov=27;cm.near=.03;cm.position.set(d.x+Math.sin(a)*1.5,d.y+.35,d.z+Math.cos(a)*1.5);cm.lookAt(d);}else{cm.fov=27;cm.near=.1;cm.position.set(b.x+Math.sin(a)*5.2,b.y+.5,b.z+Math.cos(a)*5.2);cm.lookAt(b.x,b.y+.1,b.z);}};
   await w2(250);await new Promise(r=>{const t=renderer.render;renderer.render=function(s,q2){const o=t.apply(this,arguments);if(s===scene&&q2===camera){renderer.render=t;const h2=S.height,w=Math.min(S.width,h2*W/H);g.drawImage(S,(S.width-w)/2,0,w,h2,i*W+1,10+v*(H+4),W-2,H);r();}return o;};setTimeout(r,4000);});}
  const e=(a,b)=>new T3.Vector3(...c.def[a][1]).sub(new T3.Vector3(...c.def[b][1])).normalize(),x=e('maoD','anteD'),A=x.clone().applyQuaternion(c.rot.anteD),B=x.clone().applyQuaternion(c.rot.maoD);R.push(Math.round(A.angleTo(B)*57.3));}
 __cam=null;__k.style.display='block';return[nome,C.length,R,__er.slice(0,3)];};return 1'''.replace('const G0=V8.gundar,NM=NOMES,', 'const G0=V8.gundar,')
LUG = [('cavaleiro', 'V8.cavaleiroErrante.posto', 12), ('guardas', 'V8.posto', 11), ('mercenarios', 'V8.pouso', 11), ('esqueletos', 'V8.cemiterio', 12)]

# a sala da foto
BUSTO = r'''const T=V8.masmorra.casas.aures;T.vai(29,121,Math.PI/2);for(let i=0;i<200&&player.zone!=='aures';i++)await w2(250);await w2(6000);for(const e of T.ronda)e.aggro=0;[player.pos.x,player.pos.z]=T.mu(36,117);player.yaw=camYaw=Math.PI/2;await w2(2500);await __arma('espada');return[player.zone,!!T.O,String(T.erro),__er]'''
CENA = r'''const S=renderer.domElement,g=__k.getContext('2d');__k.style.display='none';const R=[];await __para((passo,pose)=>{const V=%s;g.fillStyle='#14110e';g.fillRect(0,0,1920,1080);V.forEach(([est,cam],j)=>{const u=pose(est);__cam=cam;passo(true,u);R.push(est+' '+__dobra(0)+'/'+__dobra(1));const W=960,H=540,w=Math.min(S.width,S.height*W/H);g.drawImage(S,(S.width-w)/2,0,w,S.height,(j%%2)*W+1,(j>>1)*H+1,W-2,H-2);});});__k.style.display='block';return[R,__er.slice(0,3)]'''
JOGA = r'''__k.style.display='none';__cam=null;player.torchOn=false;const R={},med=[];for(const id of['espada','lanca','dragaoGarra','arco']){await __arma(id);let mx=0,ml=0,n=0;const t0=performance.now();let q=1;const mede=()=>{if(!q)return;n++;mx=Math.max(mx,__dobra(0));ml=Math.max(ml,__dobra(1));requestAnimationFrame(mede);};mede();
 for(let i=0;i<4;i++){V8.acao('atacar');await w2(i===3?520:60);V8.acao('atacar',true);await w2(900);}V8.acao('bloquear');await w2(700);V8.acao('bloquear',true);await w2(300);V8.arma.troca();await w2(1300);V8.arma.troca();await w2(1300);q=0;R[id]={dir:mx,esq:ml,quadros:Math.round(n/(performance.now()-t0)*1000)};}
 /* quanto custa a pose inteira */const t=performance.now();for(let i=0;i<400;i++){animatePlayerRig(1/60);V8.poseAll(1/60);}R.poseMs=+((performance.now()-t)/400).toFixed(3);R.er=__er;return R'''

def grava(nome, passos):
    json.dump({"antes": 2500, "busca": "cena=4500,-2700&hora=11", "passos": [{"js": INI + 'return 1', "t": 200}] + passos + [{"js": "return __er", "n": "fim"}]}, open(f'ferramentas/foto/nuvem/{nome}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

grava('pega-3p', [{"js": VILA, "t": 300}, {"js": VISTA % 3, "t": 300}] + [{"n": f'3p-{n}', "js": f"return await __folha({json.dumps(t)},{json.dumps(L)},{Q3})", "t": 400} for n, t, L in G])
grava('pega-1p', [{"js": VILA, "t": 300}, {"js": VISTA % 1, "t": 300}] + [{"n": f'1p-{n}', "js": f"return await __folha({json.dumps(t + ', em primeira pessoa')},{json.dumps(L)},{Q1})", "t": 400} for n, t, L in G])
grava('pega-gente', [{"js": GENTE, "t": 100}] + [{"n": f'gente-{n}', "js": f"return await __gente('{n}',{p},{h})", "t": 400} for n, p, h in LUG])
grava('pega-busto', [{"js": BUSTO, "t": 300}, {"n": 'busto', "js": CENA % "[['parado',__corpo(-.9,4.4)],['parado',__mao(0,-1.5,.95)],['apara',__corpo(-.9,4.4)],['g.41',__corpo(-.9,4.4)]]", "t": 400}])
grava('pega-jogo', [{"js": BUSTO, "t": 300}, {"n": 'escudo', "js": CENA % "[['parado',__mao(1,-1.1,1.1)],['apara',__mao(1,-1.1,1.1)],['anda',__corpo(-.9,4.4)],['anda',__mao(0,-1.5,.95)]]", "t": 400}, {"js": "__k.style.display='none';await w2(1500)", "n": "sala", "t": 300}, {"n": 'jogo', "js": JOGA, "t": 300}])
