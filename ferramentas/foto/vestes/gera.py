"""Roteiros de foto das vestes, no jogo: python3 gera.py
Escreve ferramentas/foto/nuvem/vestes-*.json. Cada folha traz várias peças no corpo; por peça, frente, lado e costas.
grupos: arm-h (armaduras, homem) · arm-m (armaduras, mulher) · pecas (peças avulsas, homem)"""
import json, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'nuvem')
INI = r"""window.__er=[];addEventListener('error',e=>__er.push(e.message));V8.cena=null;try{endOnboarding()}catch(e){}if(!started)beginGame(false);
window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;for(const t of['mousemove','pointermove'])addEventListener(t,e=>e.stopImmediatePropagation(),true);
const pq=document.getElementById('pas');for(let i=0;i<240&&(i<4||pq.classList.contains('on'));i++){pq.dispatchEvent(new Event('pointerdown',{bubbles:true,cancelable:true}));await w2(250);}
weather.kind='limpo';weather.timer=9999;weather.cur.rainAmt=0;weather.cur.storm=0;weather.cur.fog=.002;setDayHour(11);V8.fpOn=false;
const st=document.createElement('style');st.textContent='body>*:not(canvas):not(#folha){opacity:0!important}#folha{opacity:1!important}';document.head.appendChild(st);
const k=document.createElement('canvas');k.id='folha';k.width=1920;k.height=1200;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;display:none;background:#111';document.body.appendChild(k);window.G2=k.getContext('2d');
window.limpa=()=>{k.style.display='none';G2.fillStyle='#111';G2.fillRect(0,0,1920,1200);window.__i=0;};window.mostra=()=>{k.style.display='block';};
window.tira=(rot,C,Li)=>new Promise(ok=>{requestAnimationFrame(()=>{const S=renderer.domElement,w=1920/C,h=1200/Li,i=__i++,ar=w/h,sw=Math.min(S.width,S.height*ar),sh=sw/ar;G2.drawImage(S,(S.width-sw)/2,(S.height-sh)/2,sw,sh,(i%C)*w,Math.floor(i/C)*h,w,h);G2.fillStyle='#fff';G2.font='15px sans-serif';G2.fillText(rot,(i%C)*w+6,Math.floor(i/C)*h+18);ok();});});
window.__an=null;const o=V8.tickCam;V8.tickCam=function(dt){o(dt);if(window.__an===null)return;const a=player.yaw+__an,D=window.__d||4.2,c=camera,y=P.g.position.y+(window.__y||.98);c.position.set(player.pos.x+Math.sin(a)*D,y+.25,player.pos.z+Math.cos(a)*D);c.fov=window.__f||28;c.near=.1;c.updateProjectionMatrix();c.lookAt(player.pos.x,y,player.pos.z);c.updateMatrixWorld();P.g.visible=true;P.head.scale.setScalar(1);};
if(V8.arma&&V8.arma.st==='mao')V8.arma.troca();try{V8.escudos.guarda();}catch(e){}quiver.visible=backBow.visible=false;
window.sexo=async s=>{player.appearance={...player.appearance,sex:s};applyAppearance();await w2(500);};
window.volta=async(rot,C,L)=>{for(const a of[.35,1.57,3.14]){window.__an=a;await w2(90);quiver.visible=backBow.visible=P.shield.visible=false;await tira(rot,C,L);}};
window.tri=()=>{let n=0,m=0;P.g.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry.index){n+=o.geometry.index.count/3;m++;}});return[Math.round(n),m];};
window.__t={};player.yaw=2.4;return [started,innerWidth,P.g.scale.x]"""
ARM = 'trapos acolchoada couro couroBatido couroRef camisaMalha malha malhaSineiro gibaoPeles mantoPele mantoNeve cacador escamas peitoral talas bandas placaEnferrujada meiaArmadura placa armaduraBispo completa lamelar linotorax quinto cordame vigilia'.split()
# encaixe: altura do olhar e distância
Z = {'cabeca': (1.62, 1.5), 'touca': (1.62, 1.5), 'pescoco': (1.5, 1.7), 'ombros': (1.38, 2), 'bracos': (1.25, 2.2), 'antebracos': (1.1, 2.2), 'maos': (.9, 2), 'cintura': (1.0, 2), 'pernas': (.6, 2.8), 'joelhos': (.45, 2.2), 'pes': (.25, 1.9), 'costas': (1.0, 4), 'pele': (1.1, 3), 'roupa': (1.1, 3), 'acolch': (1.1, 3)}
PEC = {'cabeca': 'capuz gorro palha coifa nasal celada veu elmoF mascara diLuto diRainha', 'touca': 'coifaA', 'pescoco': 'cachecol golaPele gorjal', 'ombros': 'ombCouro ombFerro', 'bracos': 'cotovel', 'antebracos': 'bracCouro bracFerro', 'maos': 'luvasLa luvasCouro luvasArq manopMalha manopPlaca', 'cintura': 'cintoB coldre bolsaErvas bolsaMoedas', 'pernas': 'calcas calcasLa', 'joelhos': 'joelheiras grevasCouro grevasPlaca', 'pes': 'botasPele botasMato sandalias botasViagem botasPesc', 'costas': 'capaLa capaPele capaChuva capaNevoa mochila', 'pele': 'camisa', 'roupa': 'tunica', 'acolch': 'armar'}
fim = "mostra();const lg=window.__t;window.__t={};return [__er.slice(0,4),lg]"
def grava(n, P): json.dump({'busca': 'cena=4500,-2700&hora=11', 'antes': 2500, 'passos': P}, open(os.path.join(D, 'vestes-' + n + '.json'), 'w'), ensure_ascii=False)
def armaduras(sexo, lista):
    P = [{'js': INI, 't': 800}]
    for i in range(0, len(lista), 4):
        q = lista[i:i + 4]
        P.append({'n': f'arm-{sexo[0]}-{i // 4:02d}', 't': 250, 'js': f"limpa();await sexo('{sexo}');V8.eq={{}};window.__y=.98;window.__d=4.2;for(const a of {json.dumps(q)}){{if(a!=='trapos')V8.dar('a:'+a,1);equipArmor(a);await w2(700);__t[a]=tri();await volta(a,6,2);}}" + fim})
    return P
if __name__ == '__main__':
    grava('arm-h1', armaduras('masculino', ARM[:13])); grava('arm-h2', armaduras('masculino', ARM[13:])); grava('arm-m', armaduras('feminino', ARM))
    L = [(e, p) for e, s in PEC.items() for p in s.split()]
    for parte in (0, 1):
        P = [{'js': INI, 't': 800}]; M = L[parte * 23:(parte + 1) * 23]
        for i in range(0, len(M), 6):
            q = [[e, p, *Z[e]] for e, p in M[i:i + 6]]
            P.append({'n': f'pec-{parte}-{i // 6:02d}', 't': 250, 'js': f"limpa();V8.posse=V8.posse||[];for(const[e,p,y,d]of {json.dumps(q)}){{if(!V8.PECAS[p]){{__t[p]='não existe';continue;}}V8.eq={{}};V8.posse.push(p);V8.eq[e==='anel'?'anel1':V8.PECAS[p][1]]=p;equipArmor('trapos');window.__y=y;window.__d=d*1.9;await w2(600);__t[p]=tri();await volta(p,6,3);}}" + fim})
        grava(f'pec{parte + 1}', P)
