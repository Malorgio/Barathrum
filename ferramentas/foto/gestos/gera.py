"""Roteiro das folhas de movimento do jogador: python3 gera.py saida.json gesto[,gesto...] [lado|frente|tras] [arma]
Cada folha tem oito instantes do gesto, tirados do jogo em movimento."""
import json, sys
saida, lista = sys.argv[1], sys.argv[2].split(',')
vista = sys.argv[3] if len(sys.argv) > 3 else 'lado'; arma = sys.argv[4] if len(sys.argv) > 4 else 'espada'
ANG = {'lado': 1.35, 'frente': .55, 'tras': 2.6, 'outro': -1.35}[vista]
PRE = """(()=>{const V=__v8,p=V.player,c=V.camera;window.__er=window.__er||[];if(!window.__pz){window.__pz=1;addEventListener('error',e=>__er.push(e.message));
const t=V.tickCam;V.tickCam=d=>{t(d);if(!window.__an)return;const a=p.yaw+__an,r=5.2,y=V.P.g.position.y;c.fov=30;c.near=.1;c.updateProjectionMatrix();c.position.set(p.pos.x+Math.sin(a)*r,y+1.35,p.pos.z+Math.cos(a)*r);c.lookAt(p.pos.x+Math.sin(p.yaw)*.15,y+1.02,p.pos.z+Math.cos(p.yaw)*.15);c.updateMatrixWorld();};
const k=document.createElement('canvas');k.id='folha';k.width=1440;k.height=900;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;display:none;background:#111';document.body.appendChild(k);
window.__folha=(T,ini,passo)=>new Promise(ok=>{k.style.display='none';const g=k.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,1440,900);let ul=performance.now(),t=0;let i=0;ini&&ini();const S=V.renderer.domElement;const f=()=>{const ag=performance.now();t+=Math.min(.05,(ag-ul)/1000);ul=ag;passo&&passo(t);while(i<T.length&&t>=T[i]){const h=S.height,w=h*.8;g.drawImage(S,(S.width-w)/2,0,w,h,(i%4)*360,Math.floor(i/4)*450,360,450);g.fillStyle='#ddd';g.font='16px sans-serif';g.fillText(t.toFixed(2)+' s',(i%4)*360+8,Math.floor(i/4)*450+20);i++;}if(i<T.length)requestAnimationFrame(f);else{k.style.display='block';ok(__er.slice(0,3).join('|')||'ok');}};requestAnimationFrame(f);});}
document.body.classList.add('playing');return V.P.sword.userData.arma+' '+p.pos.x.toFixed(0)+','+p.pos.z.toFixed(0);})()"""
FAZ = {'colher': ('colhendo', 1.75), 'esfolar': ('esfolando', 3.2), 'beber': ('bebendo', 1.3), 'beberMao': ('bebendo da água', 1.8), 'encher': ('enchendo', 2.4), 'lenha': ('cortando lenha', 4.3), 'minerar': ('minerando', 4.7), 'comer': ('comendo', 1.7), 'pegar': ('pegando', .45), 'fogo': ('fervendo a água', 3)}
P = [{'js': 'return ' + PRE, 't': 600}]
for n in lista:
    solta = "for(const k of['KeyW','ShiftLeft'])V.acao(k==='KeyW'?'frente':'correr',true);V.agachado=false;"
    if n in FAZ:
        t, d = FAZ[n]; T = [round(.12 + (d + .35) * i / 7, 2) for i in range(8)]
        js = "V.faz('%s',%s,()=>{})" % (t, d)
        if n in ('encher', 'beberMao'): js = "V.gesto('%s',{dur:%s})" % (n, d)
    elif n == 'assobio': T = [.12, .3, .5, .75, 1.0, 1.25, 1.5, 1.8]; js = "V.gesto('assobio')"
    elif n == 'curar': T = [.12, .25, .4, .55, .7, .85, 1.0, 1.2]; js = "V.gesto('curar',{dur:1.15})"
    elif n == 'guardar': T = [.05, .18, .3, .42, .5, .6, .72, 1.0]; js = "V.arma.troca()"
    elif n == 'sacar': T = [.05, .15, .25, .33, .42, .5, .6, .85]; js = "V.arma.troca()"
    elif n == 'golpe': T = [.05, .15, .25, .35, .45, .6, .75, .95]; js = "V.acao('atacar');setTimeout(()=>V.acao('atacar',true),60)"
    elif n in ('correr', 'andar', 'furtivo'): T = [.4, 1.2, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4]; js = {'correr': "V.acao('correr');V.acao('frente')", 'andar': "V.acao('frente')", 'furtivo': "V.agachado=true;setTimeout(()=>V.acao('frente'),500)"}[n]
    elif n == 'parado': T = [.05, .4, .8, 1.2, 1.6, 2, 2.4, 2.8]; js = "0"
    P.append({'js': "return await (async()=>{const V=__v8,p=V.player;p.st=p.maxSt;p.hp=p.maxHp;p.thirst=p.hunger=90;window.__an=%s;await new Promise(r=>setTimeout(r,500));const r=await __folha(%s,()=>{%s});%s return '%s '+r+' '+JSON.stringify(V.gesto.agora())+' fora='+V.arma.fora+' u='+V.arma.u.toFixed(2)+' '+V.arma.st+' mao-punho='+V.P.sword.getWorldPosition(new V.V3).distanceTo(V.P.J.wristR.getWorldPosition(new V.V3)).toFixed(2);})()" % (ANG, json.dumps(T), js, solta, n), 't': 250, 'n': '%s-%s' % (n, vista)})
    P.append({'js': "document.getElementById('folha').style.display='none'", 't': 900})
if arma != 'espada':
    P.insert(1, {'js': "return (()=>{const V=__v8;V.dar?0:0;V.testeArma&&V.testeArma('%s');return V.P.sword.userData.arma})()" % arma, 't': 1200})
json.dump({'antes': 4000, 'passos': P}, open(saida, 'w'), ensure_ascii=False)
