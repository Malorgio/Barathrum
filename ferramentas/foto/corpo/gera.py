"""Folhas do corpo do jogador: python3 gera.py saida.json grupo[,grupo...]
grupos: olho (1a pessoa, sem tocha) · olhot (com tocha) · fora (3a pessoa com tocha) · mov (andar, correr, parar, virar, golpe em sequência)"""
import json, sys
saida, grupos = sys.argv[1], sys.argv[2].split(',')
ARMAS = ['bordao', 'espada', 'espadaLonga', 'machado', 'lanca', 'adaga', 'dragaoGarra', 'arco', 'besta', 'tochaArma', 'maos', 'escudo']
INI = r"""window.__er=[];addEventListener('error',e=>__er.push(e.message));V8.cena=null;try{endOnboarding()}catch(e){}if(!started)beginGame(false);
window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;for(const t of['mousemove','pointermove'])addEventListener(t,e=>e.stopImmediatePropagation(),true);
const pq=document.getElementById('pas');for(let i=0;i<240&&(i<4||pq.classList.contains('on'));i++){pq.dispatchEvent(new Event('pointerdown',{bubbles:true,cancelable:true}));await w2(250);}
weather.kind='limpo';weather.timer=9999;weather.cur.rainAmt=0;weather.cur.storm=0;weather.cur.fog=.002;setDayHour(HORA);V8.dar&&V8.dar('a:couro',1);equipArmor('couro');player.arrows=20;player.bolts=20;player.kit.esc_redondo=1;
const st=document.createElement('style');st.textContent='body>*:not(canvas):not(#folha){opacity:0!important}#folha{opacity:1!important}';document.head.appendChild(st);
const k=document.createElement('canvas');k.id='folha';k.width=1920;k.height=1200;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;display:none;background:#111';document.body.appendChild(k);window.G2=k.getContext('2d');
window.limpa=()=>{k.style.display='none';G2.fillStyle='#111';G2.fillRect(0,0,1920,1200);window.__i=0;};window.mostra=()=>{k.style.display='block';};
/* C colunas, L linhas; corte: fração da largura da tela que entra na célula */
window.tira=(rot,C,Li)=>new Promise(ok=>{requestAnimationFrame(()=>{const S=renderer.domElement,w=1920/C,h=1200/Li,i=__i++,ar=w/h,sw=Math.min(S.width,S.height*ar),sh=sw/ar;G2.drawImage(S,(S.width-sw)/2,(S.height-sh)/2,sw,sh,(i%C)*w,Math.floor(i/C)*h,w,h);G2.fillStyle='#fff';G2.font='15px sans-serif';G2.fillText(rot,(i%C)*w+6,Math.floor(i/C)*h+18);ok();});});
window.__an=null;const o=V8.tickCam;V8.tickCam=function(dt){o(dt);if(window.__an===null)return;const a=player.yaw+__an,D=window.__d||4.6,c=camera,y=P.g.position.y;c.position.set(player.pos.x+Math.sin(a)*D,y+1.45,player.pos.z+Math.cos(a)*D);c.fov=window.__f||30;c.near=.1;c.updateProjectionMatrix();c.lookAt(player.pos.x,y+1.02,player.pos.z);c.updateMatrixWorld();P.g.visible=true;P.head.scale.setScalar(1);};
window.arma=async id=>{id==='escudo'?V8.escudos.poe('redondo'):V8.escudos.guarda();if(id==='maos'){if(V8.arma.st==='mao')V8.arma.troca();await w2(1500);return;}if(V8.arma.st!=='mao')V8.arma.troca();const a=id==='escudo'?'espada':id;ownedWeapons.add(a);durability[a]=weaponMaxDur(a);equipWeapon(a);await w2(700);for(let i=0;i<90&&(V8.arma.fora||V8.gestoOn);i++)await w2(100);await w2(300);(window.__lg=window.__lg||[]).push([id,V8.arma.st,+V8.arma.u.toFixed(2),V8.arma.fora,P.sword.visible,+camPitch.toFixed(2)]);};
window.tocha=on=>{player.torch=3000;player.torchOn=on;};window.solta=()=>{for(const k in keys)keys[k]=false;player.vel.set(0,0,0);};window.X0=player.pos.x;window.Z0=player.pos.z;window.casa=()=>{player.pos.x=X0;player.pos.z=Z0;};
return [started,+X0.toFixed(0),+Z0.toFixed(0),P.g.scale.x]"""
P = [{'js': INI.replace('HORA', '15'), 't': 1500}]
def folha(nome, js): P.append({'js': 'limpa();' + js + 'mostra();const lg=window.__lg;window.__lg=[];return [__er.slice(0,4),lg]', 't': 250, 'n': nome})
L = json.dumps(ARMAS)
if 'olho' in grupos: folha('1p-dia', "V8.fpOn=true;camPitch=.12;tocha(false);await w2(900);for(const a of %s){await arma(a);await tira(a,4,4);}" % L)
if 'olhot' in grupos: folha('1p-tocha', "V8.fpOn=true;camPitch=.12;setDayHour(22);tocha(true);await w2(900);for(const a of %s){await arma(a);await tira(a,4,4);}tocha(false);setDayHour(15);" % L)
if 'baixo' in grupos: folha('1p-baixo', "V8.fpOn=true;camPitch=.95;tocha(false);await w2(900);for(const a of %s){await arma(a);await tira(a,4,3);}camPitch=.12;" % L)
if 'olhom' in grupos: folha('1p-mov', "V8.fpOn=true;camPitch=.12;for(const [a,t] of[['bordao',1],['espada',0],['dragaoGarra',0]]){tocha(!!t);await arma(a);casa();keys.KeyW=true;for(let i=0;i<4;i++){await w2(i?170:700);await tira(a+' anda',4,3);}solta();casa();await w2(500);player.st=player.maxSt;tryAttack(false,0);await w2(60);const T=player.atkDur||.6;}limpa();for(const [a,t] of[['bordao',1],['espada',0],['machado',0]]){tocha(!!t);await arma(a);casa();player.st=player.maxSt;await w2(400);tryAttack(false,0);for(let i=0;i<4;i++){await w2(i?110:60);await tira(a+' golpe',4,3);}await w2(600);}")
if 'fora' in grupos:
    for n, an in (('frente', .55), ('tras', 2.55)):
        folha('3p-tocha-' + n, "V8.fpOn=false;await w2(600);window.__an=%s;tocha(true);setDayHour(18.2);for(const a of %s){await arma(a);await tira(a,6,2);}tocha(false);window.__an=null;setDayHour(15);" % (an, L))
if 'mov' in grupos:
    A = "V8.fpOn=false;await w2(500);window.__an=1.35;tocha(TT);await arma('AA');const T=async(r,n,ms)=>{for(let i=0;i<n;i++){await w2(ms);await tira(r+' '+i,8,3);}};casa();"
    for a, t in (('espada', 'false'), ('bordao', 'true')):
        folha('mov-' + a, A.replace('TT', t).replace('AA', a) + "keys.KeyW=true;await w2(900);await T('anda',8,110);keys.ShiftLeft=true;await w2(800);await T('corre',8,75);solta();await T('para',8,70);window.__an=null;")
        folha('gol-' + a, A.replace('TT', t).replace('AA', a) + "await w2(500);for(let g=0;g<3;g++){player.st=player.maxSt;player.combo=g;tryAttack(g===2,0);await T('golpe'+g,8,75);await w2(700);}window.__an=null;")
if 'usar' in grupos:
    folha('usar', "V8.fpOn=false;await w2(500);window.__an=.9;tocha(false);await arma('espada');for(const [n,d] of[['beber',1.3],['comer',1.7],['curar',1.15]]){V8.gesto(n,{dur:d});for(let i=0;i<8;i++){await w2(i?(d+.5)*1000/8:60);await tira(n+' '+i,8,3);}await w2(900);}window.__an=null;")
    folha('guardar', "V8.fpOn=false;await w2(500);window.__an=.9;tocha(false);await arma('espada');for(const r of['guarda','saca','longa']){if(r==='longa'){await arma('espadaLonga');}V8.arma.troca();for(let i=0;i<8;i++){await w2(i?35:40);await tira(r+' '+i,8,3);}await w2(900);}window.__an=null;")
json.dump({'antes': 2500, 'passos': P}, open(saida, 'w'), ensure_ascii=False)
