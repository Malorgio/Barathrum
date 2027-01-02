"""Folhas de prova das três animações de cada golpe (89zzzz-golpes-sorteados). Gera ferramentas/foto/nuvem/golpes-3p.json, golpes-1p.json, golpes-jogo.json e golpes-filme.json.
Cada folha: três linhas (as três animações) e seis instantes do golpe. O laço do jogo para e o relógio é de mentira, a 30 quadros por segundo,
então a pose sai igual em máquina lenta. O golpes-jogo joga de verdade: golpes pelo comando, dano num boneco e o que foi sorteado."""
import json, os

INI = r'''
window.__er=[];addEventListener('error',e=>__er.push(String(e.message).slice(0,200)));V8.cena=null;try{endOnboarding()}catch(e){}window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;
teleport("vila",-3766,1314,0,true);await w2(500);{const p=document.getElementById("pas"),t=performance.now();while(p&&p.classList.contains("on")&&performance.now()-t<90000)await w2(150);}
await w2(2500);setDayHour(11);weather.kind='limpo';player.torchOn=false;setInterval(()=>{player.hp=player.maxHp;player.st=player.maxSt;},50);
const k=document.createElement('canvas');k.width=1920;k.height=1080;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;display:none;background:#14110e';document.body.appendChild(k);window.__k=k;
window.__an=null;{const t=V8.tickCam;V8.tickCam=d=>{t(d);if(__an===null)return;const c=camera,a=player.yaw+__an,r=5.4,y=P.g.position.y;c.fov=30;c.near=.1;c.updateProjectionMatrix();c.position.set(player.pos.x+Math.sin(a)*r,y+1.5,player.pos.z+Math.cos(a)*r);c.lookAt(player.pos.x+Math.sin(player.yaw)*.25,y+1.12,player.pos.z+Math.cos(player.yaw)*.25);c.updateMatrixWorld();};}
window.__arma=async id=>{ownedWeapons.add(id);if(durability[id]===undefined)durability[id]=weaponMaxDur(id);for(let i=0;i<5&&player.weapon!==id;i++){try{equipWeapon(id);}catch(e){__er.push('equipar '+id+': '+String(e.stack).slice(0,500));}await w2(500);}for(let i=0;i<60&&V8.arma&&V8.arma.fora;i++){if(V8.arma.st==='guardada')V8.arma.troca();await w2(100);}await w2(500);player.weapon===id||__er.push('sem '+id);return player.weapon;};
/* c: lugar na sequência; pes: pesado; T: instantes */
window.__folha=async(tit,c,pes,T,an)=>{const G=V8.golpesSorteados,g=k.getContext('2d'),S=renderer.domElement,W=1920/T.length,H=340,fam=V8.animArma.familia(),dur=(WEAPONS[player.weapon].dur||.5)*(pes?1.5:1)*V8.animArma.fator();
 k.style.display='none';g.fillStyle='#14110e';g.fillRect(0,0,1920,1080);g.fillStyle='#e8dcc0';g.font='26px Alegreya,serif';g.fillText(tit,16,34);
 const raf=window.requestAnimationFrame,agora=performance.now.bind(performance);let rel=agora(),guard=null;window.requestAnimationFrame=f=>{guard=f;return 0;};await w2(120);performance.now=()=>rel;__an=an;const nomes=[];
 try{const passo=(dt,pinta)=>{rel+=dt*1000;animatePlayerRig(dt);if(pinta)renderer.render(scene,camera);else{V8.poseAll(dt);V8.tickShadow();}};
  for(let v=1;v<=3;v++){G.prende(v);player.atkT=0;player.atkHeavy=false;player.charging=false;for(let i=0;i<24;i++)passo(1/30);
   player.combo=c;player.atkHeavy=!!pes;player.hitDone=true;P.atkFamily=fam==='sword'?'slash':fam;player.atkDur=dur;let t=0,q=0;
   while(q<T.length){t=Math.min(t+1/30/dur,T[q]);const p=t>=T[q]-1e-6;player.atkT=Math.max(1e-4,dur*(1-t));passo(1/30,p);
    if(p){const h=S.height,w=Math.min(S.width,h*W/H);g.drawImage(S,(S.width-w)/2,0,w,h,q*W+1,50+(v-1)*(H+2),W-2,H);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(q*W+1,50+(v-1)*(H+2),q?52:W-2,24);g.fillStyle='#fff';g.font='16px sans-serif';g.fillText(q?Math.round(T[q]*100)+'%':v+'. '+G.NOME[G.atual()]+(v===1?' (a de hoje)':''),q*W+7,50+(v-1)*(H+2)+18);if(!q)nomes.push(G.atual());q++;}}
   player.atkT=0;}
 }catch(e){__er.push(String(e.stack).slice(0,900));throw e;}finally{performance.now=agora;window.requestAnimationFrame=raf;__an=null;G.prende(0);player.atkHeavy=false;guard&&raf(guard);}
 k.style.display='block';{const m=document.createElement('canvas');m.width=1600;m.height=900;m.getContext('2d').drawImage(k,0,0,1600,900);window.__img=m.toDataURL('image/jpeg',.74).split(',')[1];}
 return[player.weapon,V8.duasMaos(player.weapon),V8.golpesSorteados.TRIO&&nomes,+dur.toFixed(2),__er.slice(0,3)];};
return[Math.round(player.pos.x),Math.round(player.pos.z),!!V8.golpesSorteados,player.weapon,V8.arma&&V8.arma.st,__er]'''
T3 = '[.10,.22,.33,.41,.54,.74]'
SO = os.environ.get('SO', '').split()  # SO="lanca adaga" refaz só as folhas dessas armas
T1 = '[.16,.33,.41,.54]'
FIM = {"js": "return __er", "n": "fim"}

def folha(n, arma, tit, c, pes, an, T=T3):
    return [{"n": n, "js": f"await __arma('{arma}');return await __folha({json.dumps(tit)},{c},{int(pes)},{T},{an})", "t": 350}] + [{"js": f"const s=__img.slice({i}*60000,{i+1}*60000);return s?'IMG {n} {i} '+s+' FIM':''", "t": 20} for i in range(9)]

A = '-.85'
F3 = [('espada', 'Espada, 1º golpe leve', 1, 0), ('espada', 'Espada, 2º golpe leve', 2, 0), ('espada', 'Espada, 3º golpe leve, o fecho', 3, 0), ('espada', 'Espada, golpe pesado', 1, 1),
      ('dragaoGarra', 'Duas mãos, 1º golpe leve (montante)', 1, 0), ('dragaoGarra', 'Duas mãos, 2º golpe leve (montante)', 2, 0), ('machado', 'Machado e maça, golpe leve', 1, 0), ('machado', 'Machado e maça, golpe pesado', 1, 1),
      ('lanca', 'Lança, golpe leve', 1, 0), ('lanca', 'Lança, golpe pesado', 1, 1), ('adaga', 'Adaga, estocada', 1, 0), ('mangual', 'Mangual, golpe leve', 1, 0), ('tochaArma', 'Tocha usada como arma, 1º golpe', 1, 0)]
F1 = [('espada', 'Espada em primeira pessoa, 1º golpe leve', 1, 0), ('espada', 'Espada em primeira pessoa, 2º golpe leve', 2, 0), ('espada', 'Espada em primeira pessoa, o fecho', 3, 0), ('espada', 'Espada em primeira pessoa, pesado', 1, 1),
      ('machado', 'Machado em primeira pessoa, golpe leve', 1, 0), ('lanca', 'Lança em primeira pessoa, golpe leve', 1, 0), ('adaga', 'Adaga em primeira pessoa, estocada', 1, 0), ('lanca', 'Lança em primeira pessoa, pesado', 1, 1)]
VISTA = "__k.style.display='none';V8.poeVista(%d);player.yaw=camYaw;await w2(2500);return[V8.fp,V8.fpOn]"
JOGA = r'''__k.style.display='none';V8.poeVista(3);await w2(1500);const G=V8.golpesSorteados,R={};G.prende(0);
for(const id of['espada','machado','lanca','tochaArma','funda']){if(id==='funda'){await __arma(id);R.funda=[player.weapon,V8.arma.fora];continue;}await __arma(id);const e=makeEnemy(player.zone,player.pos.x+Math.sin(player.yaw)*1.7,player.pos.z+Math.cos(player.yaw)*1.7,{hp:99999,dmg:0,speed:0,aggro:0});const q=e||enemies[enemies.length-1];const h0=G.hist.length;let meio=0,dano=[];const durs=[];
 const T0=performance.now();for(let i=0;i<9&&performance.now()-T0<70000;i++){q.pos.set(player.pos.x+Math.sin(player.yaw)*1.7,0,player.pos.z+Math.cos(player.yaw)*1.7);const hp=q.hp,pes=i%4===3;V8.acao('atacar');await w2(pes?520:60);V8.acao('atacar',true);let n=0;while(!(player.atkT>0)&&n++<60)await w2(16);durs.push(+player.atkDur.toFixed(2));const j=V8.jeitoGolpe();player.charging=true;if(V8.jeitoGolpe()!==j)meio++;player.charging=false;n=0;while(player.atkT>0&&n++<600)await w2(16);if(n>=600)__er.push('golpe sem fim '+id+' '+player.atkT);dano.push(Math.round(hp-q.hp));const esp=V8.cooldownAtaque().resta;await w2(esp*1000+60);}
 R[id]={sorteio:G.hist.slice(-9).map(x=>x.join(':')).join(' '),durs:durs.join(' '),dano:dano.join(' '),meio};q.hp=1;q.dead=true;q.pos.y=-99;}
R.console=V8.console.roda?String(V8.console.roda('golpe 2')):'';R.preso=G.prende();V8.console.roda&&V8.console.roda('golpe sorteio');R.solto=G.prende();R.er=__er;return R'''

# o golpe inteiro, quadro a quadro, para montar em vídeo fora do jogo: uma tira por animação, dez quadros por linha
FILME = r'''window.__filme=async(c,pes,an,v)=>{__k.style.display='none';const G=V8.golpesSorteados,S=renderer.domElement,W=300,H=320,fam=V8.animArma.familia(),dur=(WEAPONS[player.weapon].dur||.5)*(pes?1.5:1)*V8.animArma.fator(),N=Math.ceil(dur*30)+7,m=document.createElement('canvas');m.width=W*10;m.height=H*Math.ceil(N/10);const g=m.getContext('2d');
 const raf=window.requestAnimationFrame,agora=performance.now.bind(performance);let rel=agora(),guard=null;window.requestAnimationFrame=f=>{guard=f;return 0;};await w2(120);performance.now=()=>rel;__an=an;
 try{const passo=(dt,pinta)=>{rel+=dt*1000;animatePlayerRig(dt);if(pinta)renderer.render(scene,camera);else{V8.poseAll(dt);V8.tickShadow();}};G.prende(v);player.atkT=0;player.atkHeavy=false;player.charging=false;for(let i=0;i<24;i++)passo(1/30);
  player.combo=c;player.atkHeavy=!!pes;player.hitDone=true;P.atkFamily=fam==='sword'?'slash':fam;player.atkDur=dur;for(let i=0;i<N;i++){player.atkT=Math.max(0,dur-(i+1)/30);passo(1/30,true);const h=S.height,w=h*W/H;g.drawImage(S,(S.width-w)/2,0,w,h,(i%10)*W,Math.floor(i/10)*H,W,H);}
 }finally{performance.now=agora;window.requestAnimationFrame=raf;__an=null;G.prende(0);player.atkT=0;player.atkHeavy=false;guard&&raf(guard);}
 window.__img=m.toDataURL('image/jpeg',.62).split(',')[1];return[player.weapon,N,G.NOME[G.atual()],Math.round(__img.length/60000)];};'''

def filme(n, arma, c, pes, an):
    L = []
    for v in (1, 2, 3):
        L += [{"js": f"await __arma('{arma}');return await __filme({c},{int(pes)},{an},{v})", "t": 60}]
        L += [{"js": f"const s=__img.slice({i}*60000,{i+1}*60000);return s?'IMG {n}-{v} {i} '+s+' FIM':''", "t": 20} for i in range(16)]
    return L

def grava(nome, passos):
    json.dump({"antes": 2500, "busca": "cena=4500,-2700&hora=11", "passos": [{"js": INI, "n": "0-ini", "t": 500}] + passos + [FIM]}, open(f'ferramentas/foto/nuvem/{nome}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

grava('golpes-3p', [{"js": VISTA % 3, "t": 300}] + sum([folha(f'3p-{i+1:02d}', a, t, c, p, A) for i, (a, t, c, p) in enumerate(F3) if not SO or a in SO], []))
grava('golpes-1p', [{"js": VISTA % 1, "t": 300}] + sum([folha(f'1p-{i+1:02d}', a, t, c, p, 'null', T1) for i, (a, t, c, p) in enumerate(F1) if not SO or a in SO], []))
grava('golpes-jogo', [{"js": JOGA, "n": "jogo", "t": 300}])
grava('golpes-filme', [{"js": VISTA % 3, "t": 300}, {"js": FILME, "t": 50}] + sum([filme(f'f{i+1:02d}', a, c, p, A) for i, (a, t, c, p) in enumerate(F3) if a in ('espada', 'machado', 'lanca')], []))
