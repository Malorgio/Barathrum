"""Prova do esqueleto: python3 gera.py saida.json grupo[,grupo...]
grupos: medida (tabela por povo e sexo) · povo (frente, lado e costas) · passo (andar, correr, parar, virar) · guarda (arma guardada e sacada)
        golpe · arma (armaduras) · junta (dobras de perto) · cabeca (cabeças novas no corpo) · estado (carga, doença, frio, ferida) · oficio
        video-passo, video-luta (quadro a quadro; monta.swift faz o filme) · peso (draw calls e triângulos)
O tempo é simulado (relogio/quadro): a foto sai igual em máquina rápida ou lenta."""
import json, sys
saida, grupos = sys.argv[1], sys.argv[2].split(',')
INI = r"""window.__er=[];addEventListener('error',e=>__er.push(e.message));V8.cena=null;try{endOnboarding()}catch(e){}if(!started)beginGame(false);
window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;for(const t of['mousemove','pointermove'])addEventListener(t,e=>e.stopImmediatePropagation(),true);
const pq=document.getElementById('pas');for(let i=0;i<240&&(i<4||pq.classList.contains('on'));i++){pq.dispatchEvent(new Event('pointerdown',{bubbles:true,cancelable:true}));await w2(250);}
weather.kind='limpo';weather.timer=9999;weather.cur.rainAmt=0;weather.cur.storm=0;weather.cur.fog=.002;setDayHour(15);V8.fpOn=false;player.cold=0;
const st=document.createElement('style');st.textContent='body>*:not(canvas):not(#folha){opacity:0!important}#folha{opacity:1!important}';document.head.appendChild(st);
const k=document.createElement('canvas');k.id='folha';k.width=1920;k.height=1200;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;display:none;background:#111';document.body.appendChild(k);window.G2=k.getContext('2d');
window.limpa=()=>{k.style.display='none';G2.fillStyle='#111';G2.fillRect(0,0,1920,1200);window.__i=0;};window.mostra=()=>{k.style.display='block';};
window.tira=(rot,C,Li)=>new Promise(ok=>{requestAnimationFrame(()=>{const S=renderer.domElement,w=1920/C,h=1200/Li,i=__i++,ar=w/h,sw=Math.min(S.width,S.height*ar),sh=sw/ar;G2.drawImage(S,(S.width-sw)/2,(S.height-sh)/2,sw,sh,(i%C)*w,Math.floor(i/C)*h,w,h);G2.fillStyle='#fff';G2.font='15px sans-serif';G2.fillText(rot,(i%C)*w+6,Math.floor(i/C)*h+18);ok();});});
/* câmera presa ao corpo: __an ângulo, __d distância, __y altura do olhar, __f lente, __o osso a seguir */
window.__an=null;const o=V8.tickCam,vv=new V8.V3();V8.tickCam=function(dt){o(dt);if(window.__an===null)return;const a=player.yaw+__an,D=window.__d||6.2,c=camera;let x=player.pos.x,y=P.g.position.y+(window.__y??.93),z=player.pos.z;if(window.__o){__o().getWorldPosition(vv);x=vv.x;y=vv.y+(window.__y||0);z=vv.z;}c.position.set(x+Math.sin(a)*D,y+(window.__h??.25),z+Math.cos(a)*D);c.fov=window.__f||20;c.near=.1;c.updateProjectionMatrix();c.lookAt(x,y,z);c.updateMatrixWorld();P.g.visible=true;P.head.scale.setScalar(1);};
window.arma=async id=>{V8.escudos.guarda();if(/\+/.test(id))V8.escudos.poe('redondo');id=id.replace('+','');if(V8.arma.st!=='mao')V8.arma.troca();ownedWeapons.add(id);durability[id]=weaponMaxDur(id);equipWeapon(id);await w2(700);for(let i=0;i<90&&(V8.arma.fora||V8.gestoOn);i++)await w2(100);await w2(400);};
window.guarda=async()=>{if(V8.arma.st==='mao')V8.arma.troca();for(let i=0;i<40&&V8.arma.u>0;i++)await w2(80);await w2(1400);};
/* relógio simulado: cada quadro do jogo vale dt segundos, leve o que levar para desenhar */
window.relogio=()=>{if(window.__rl)return;const raf=requestAnimationFrame.bind(window),now=performance.now.bind(performance);let F=[];const R=window.__rl={t:now(),raf,now};window.requestAnimationFrame=f=>{F.push(f);return 0;};performance.now=()=>R.t;R.passo=dt=>{R.t+=dt*1000;const L=F;F=[];for(const f of L)f(R.t);};R.fim=()=>{window.requestAnimationFrame=raf;performance.now=now;window.__rl=null;for(const f of F)raf(f);F=[];};};
window.quadro=async(n,dt=1/30)=>{for(let i=0;i<n;i++){__rl.passo(dt);if(i%4===3)await w2(0);}};
window.foto=(rot,C,Li)=>{const S=renderer.domElement,w=1920/C,h=1200/Li,i=__i++,ar=w/h,sw=Math.min(S.width,S.height*ar),sh=sw/ar;G2.drawImage(S,(S.width-sw)/2,(S.height-sh)/2,sw,sh,(i%C)*w,Math.floor(i/C)*h,w,h);if(rot){G2.fillStyle='#fff';G2.font='15px sans-serif';G2.fillText(rot,(i%C)*w+6,Math.floor(i/C)*h+18);}};
window.solta=()=>{for(const k in keys)keys[k]=false;player.vel.set(0,0,0);};window.X0=player.pos.x;window.Z0=player.pos.z;window.casa=()=>{player.pos.x=X0;player.pos.z=Z0;};
window.TR={alder:{povo:'alder',corpo:'tunica',cor:[.13,.12,.07],manga:[.30,.26,.19],calca:[.08,.07,.055],camisa:[.32,.29,.22],longa:1.2,lama:.25},aure:{povo:'aure',corpo:'tunica',cor:[.20,.035,.05],manga:[.45,.40,.31],calca:[.16,.15,.09],camisa:[.45,.40,.31],longa:1.25,fita:[.50,.40,.20],lama:.04},hrafir:{povo:'hrafir',corpo:'tunica',cor:[.045,.075,.135],manga:[.34,.31,.24],calca:[.07,.065,.06],camisa:[.34,.31,.24],longa:1.3,fita:[.36,.30,.19],pele:1,lama:.1},rugl:{povo:'rugl',corpo:'tunica',cor:[.10,.095,.09],manga:[.16,.15,.135],calca:[.05,.047,.045],camisa:[.2,.19,.17],longa:1.15,avental:'couro',pele:1,lama:.3},ukhur:{povo:'ukhur',corpo:'tunica',cor:[.36,.20,.065],manga:[.42,.37,.27],calca:[.38,.33,.24],camisa:[.42,.37,.27],longa:1.2,sand:1,bufante:1,lama:.08}};
window.AP={alder:[0xd09c77,0x4a3220],aure:[0xc39a7c,0x2a1d14],hrafir:[0xd09c77,0x6b4a2c],rugl:[0xc39a7c,0x7a3f22],ukhur:[0x6d4a36,0x17120e]};
const _ps=V8.playerSpec;V8.playerSpec=()=>{const s=_ps();if(window.__tr){s.armor='';s.traje=window.__tr;s.helm=0;s.hood=0;s.bare=0;s.ferida=0;s.rag=0;}return s;};
window.veste=async(povo,sexo,armor)=>{window.__tr=armor?null:TR[povo];if(armor){V8.dar('a:'+armor,1);equipArmor(armor);}else if(player.armor!=='couro'){V8.dar('a:couro',1);equipArmor('couro');}Object.assign(player.appearance,{povo,sex:sexo,skin:AP[povo][0],hairColor:AP[povo][1],face:'sereno',scar:'nenhuma',age:'adulto',build:'normal',beard:sexo==='feminino'||povo==='ukhur'?'nenhuma':'curta',hair:sexo==='feminino'?'coque':'curto'});player.appearance.rosto=window.__rosto&&(window.__rosto[0]==='h')===(sexo!=='feminino')?window.__rosto:sexo==='feminino'?'r2':'h1';applyAppearance();if(V8.cabeca)for(let i=0;i<120&&V8.cabeca.nome!==player.appearance.rosto;i++)await w2(100);await w2(500);};
await veste('alder','masculino');return [started,+X0.toFixed(0),+Z0.toFixed(0),P.g.scale.x]"""
P = [{'js': INI, 't': 1500}]
def folha(nome, js): P.append({'js': 'limpa();' + js + ';mostra();return __er.slice(0,4)', 't': 250, 'n': nome})
POVOS = json.dumps(['alder', 'aure', 'hrafir', 'rugl', 'ukhur'])
SEXOS = "['masculino','feminino']"
if 'medida' in grupos:
    P.append({'js': r"""const T={};for(const p of %s)for(const s of %s){await veste(p,s);const h=P.spec8.hum,m=P.m8,Q=V8.H.base,c=h.cab;let to=-9,qx=9;for(let i=0;i<c.length/3;i++){const x=Math.abs(c[i*3]),y=c[i*3+1],z=c[i*3+2];if(y>to)to=y;if(x<.012&&z>.085&&y<qx)qx=y;}
let mx=0;for(let i=0;i<h.mao.length;i+=3)mx=Math.min(mx,h.mao[i+1]);let z0=9,z1=-9,pl=0;for(let i=0;i<h.pes.length;i+=3)if(h.pes[i+1]<.06){z0=Math.min(z0,h.pes[i+2]);z1=Math.max(z1,h.pes[i+2]);}
const yS=m.hips+m.waist+m.torso+m.arm[1],yN=m.hips+m.waist+m.torso+m.neck,yH=yN+m.head,A=yH+to,br=h.br,lar=(j)=>(br[j*16+4]+br[j*16+12])/2;let pe=0,ci=9,qu=0;const ht=m.hips+m.waist+m.torso;for(let j=0;j<h.lv.length;j++){const r=h.tr[j*17+8],y=h.lv[j];if(y>ht+.05&&y<ht+.20)pe=Math.max(pe,r);if(y>m.hips+.06&&y<ht)ci=Math.min(ci,r);if(y>m.hips-.14&&y<m.hips+.06)qu=Math.max(qu,r);}
T[p+' '+s[0]]={alt:A,cabeca:to-qx,pescoco:qx+m.head+m.neck-m.arm[1],acromio:2*m.arm[0],deltoide:2*(m.arm[0]+Math.max(lar(0),lar(1),lar(2))),peito:2*pe,cintura:2*ci,quadril:2*qu,tronco:yS-(m.hips+m.leg[1]),braco:-m.elbow,antebraco:-m.wrist,mao:-mx,coxa:-m.knee,canela:-m.ankle,tornozelo:m.hips+m.leg[1]+m.knee+m.ankle,pe:z1-z0,artic:2*m.leg[0]};for(const k in T[p+' '+s[0]])T[p+' '+s[0]][k]=+T[p+' '+s[0]][k].toFixed(3);}return T""" % (POVOS, SEXOS), 't': 50})
    P.append({'js': "return {ossos:P.body.skeleton.bones.length,vert:P.body.geometry.attributes.position.count,tri:P.body.geometry.index.count/3}", 't': 50})
if 'povo' in grupos:
    for s in ('masculino', 'feminino'):
        folha('povo-' + s, "window.__an=.0;await guarda();for(const [n,a] of[['frente',.0],['lado',1.57],['costas',3.14]])for(const p of %s){await veste(p,'%s');window.__an=a;await w2(350);await tira(p+' '+n,5,3);}" % (POVOS, s))
if 'guarda' in grupos:
    folha('guarda', "await veste('alder','masculino');for(const a of['espada','espada+','espadaLonga','lanca','machado','arco']){await arma(a);for(const [n,g] of[['frente',.5],['lado',1.57]]){window.__an=g;await w2(200);await tira(a+' sacada '+n,8,3);}await guarda();for(const [n,g] of[['frente',.5],['lado',1.57]]){window.__an=g;await w2(200);await tira(a+' guardada '+n,8,3);}}")
if 'passo' in grupos:
    for s in ('masculino', 'feminino'):
        folha('passo-' + s, "await veste('alder','%s');await guarda();window.__an=1.57;window.__d=6.8;await w2(300);relogio();try{const T=async(r,n,q)=>{for(let i=0;i<n;i++){await quadro(q);foto(r+' '+i,8,4);}};casa();keys.KeyW=true;await quadro(40);await T('anda',8,4);keys.ShiftLeft=true;await quadro(40);await T('corre',8,2);solta();await T('para',8,3);window.__an=.5;const y0=player.yaw;for(let i=0;i<8;i++){for(let q=0;q<4;q++){player.yaw+=.055;await quadro(1);}foto('vira '+i,8,4);}player.yaw=y0;}finally{__rl.fim();}window.__d=0;casa()" % s)
if 'golpe' in grupos:
    for a in ('espada', 'machado', 'lanca'):
        folha('golpe-' + a, "await veste('alder','masculino');await arma('%s');window.__an=.9;window.__d=7;casa();relogio();try{for(let g=0;g<3;g++){player.st=player.maxSt;player.combo=g;tryAttack(g===2,0);for(let i=0;i<8;i++){await quadro(3);foto('golpe'+g+' '+i,8,3);}await quadro(40);}}finally{__rl.fim();}window.__d=0" % a)
if 'estado' in grupos:
    folha('estado', "await veste('alder','masculino');await guarda();const se=V8.sente,g0=V8.gait;let Q={};V8.gait=(k,o,d)=>g0(k,k===P?{...o,...Q}:o,d);relogio();try{for(const [n,q] of[['normal',{}],['carga',{peso:1,weight:1}],['doente',{doente:1}],['faminto',{fraco:1}],['frio',{gelo:1}],['molhado',{molhado:1}],['exausto',{cansa:1}],['ferido',{ferido:1}],['morrendo',{morre:1,ferido:1}]]){Q=q;solta();casa();await quadro(75);for(const a of[.5,1.57]){window.__an=a;await quadro(1);foto(n,9,3);}casa();keys.KeyW=true;await quadro(36);foto(n+' anda',9,3);solta();}}finally{__rl.fim();V8.gait=g0;}casa()")
if 'oficio' in grupos:
    folha('oficio', "await veste('alder','masculino');await guarda();const c0=player.classe;relogio();try{for(const c of['cavaleiro','guerreiro','cacador','ladrao','penitente','coveiro','druida','bruxo','bardo']){player.classe=c;solta();casa();for(const a of[.5,1.57]){window.__an=a;await quadro(45);foto(c,9,2);}}}finally{__rl.fim();player.classe=c0;}")
def filme(nome, prep, atos, total):
    """atos: {quadro: js}; 15 quadros por segundo, 12 por folha"""
    P.append({'js': prep + ";await w2(300);relogio();window.__f0=0;window.__atos={" + ','.join('%d:()=>{%s}' % kv for kv in atos.items()) + "};return __er.slice(0,4)", 't': 50})
    for f in range(total // 12):
        P.append({'js': "limpa();for(let i=0;i<12;i++){const a=__atos[__f0++];if(a)a();await quadro(2);foto('',4,3);}mostra();return __er.slice(0,4)", 't': 200, 'n': '%s-%02d' % (nome, f)})
    P.append({'js': "__rl.fim();solta();window.__d=0;casa();return 0", 't': 200})
if 'video-passo' in grupos:
    for s in ('masculino', 'feminino'):
        filme('video-passo-' + s, "await veste('alder','%s');await guarda();window.__an=1.35;window.__d=7.4;casa()" % s, {8: 'keys.KeyW=true', 32: 'keys.ShiftLeft=true', 56: 'solta()', 64: 'window.__an=null', 65: 'window.__an=.6'}, 72)
if 'video-luta' in grupos:
    filme('video-luta', "await veste('alder','masculino');await arma('espada+');await guarda();window.__an=.8;window.__d=8.2;casa()",
          {6: 'V8.arma.troca()', 26: 'player.st=player.maxSt;player.combo=0;tryAttack(false,0)', 38: 'player.combo=1;tryAttack(false,0)', 52: 'tryAttack(true,0)', 72: 'player.blocking=true;V8.__bl=1', 86: 'player.blocking=false;V8.__bl=0;player.st=player.maxSt;keys.KeyW=true;tryRoll()', 92: 'keys.KeyW=false', 106: 'V8.arma.troca()'}, 120)
if 'arma' in grupos:
    for n, an in (('frente', .45), ('costas', 2.7)):
        folha('armadura-' + n, "window.__an=%s;await guarda();for(const s of %s)for(const a of['couro','malha','peitoral','placa','completa']){await veste('alder',s,a);await w2(300);await tira(a+' '+s[0],5,2);}" % (an, SEXOS))
if 'cabeca' in grupos:
    for nome, L in (('homens', ['h1', 'h2', 'h3', 'h4']), ('mulheres', ['r2', 'l2', 'r4', 'r7'])):
        folha('cabeca-' + nome, "window.__f=16;window.__d=3.6;window.__o=()=>P.head;window.__y=-.02;window.__h=.06;await guarda();for(const n of %s){window.__rosto=n;await veste(n==='r4'||n==='h3'?'ukhur':'alder',n[0]==='h'?'masculino':'feminino');for(const a of[0,.8,1.57,2.5,3.14]){window.__an=a;await w2(250);await tira(n+' '+a,5,4);}}window.__rosto=null" % json.dumps(L))
    folha('cabeca-veste', "window.__f=16;window.__d=3.6;window.__o=()=>P.head;window.__y=-.02;window.__h=.06;for(const [n,ar] of[['h1','malha'],['h4','placa'],['l2','couroBatido'],['r2','completa']]){window.__rosto=n;await veste('alder',n[0]==='h'?'masculino':'feminino',ar);for(const a of[0,.8,1.57,3.14]){window.__an=a;await w2(250);await tira(n+' '+ar,4,4);}}window.__rosto=null")
    P.append({'js': "window.__f=20;window.__d=0;window.__o=null;window.__y=.93;window.__h=.25;return [V8.cabeca&&V8.cabeca.nome,__er]", 't': 100})
if 'junta' in grupos:
    folha('junta', r"""await veste('alder','masculino','trapos');await guarda();const J=P.J,poses={};window.__f=20;
const _p=V8.poseAll;let po=null;V8.poseAll=function(d){_p(d);if(po){P.g.scale.x=Math.abs(P.g.scale.x);for(const b of[P.hips,P.waist,P.torso,P.neck,P.head,P.armL,P.armR,J.elbowL,J.elbowR,J.wristL,J.wristR,P.legL,P.legR,J.kneeL,J.kneeR,J.ankleL,J.ankleR])b.rotation.set(0,0,0);P.hips.position.set(0,P.m8.hips,0);po();P.g.updateMatrixWorld(true);}};
const F=[['ombro 90',()=>{P.armR.rotation.z=1.57},()=>P.armR,.9,0],['ombro 150',()=>{P.armR.rotation.z=2.6},()=>P.armR,.9,0],['braco a frente',()=>{P.armR.rotation.x=-1.57},()=>P.armR,.9,.7],['ombro costas',()=>{P.armR.rotation.z=1.9},()=>P.armR,.9,3.0],['cotovelo 90',()=>{J.elbowR.rotation.x=-1.57},()=>J.elbowR,.8,1.57],['cotovelo 130',()=>{J.elbowR.rotation.x=-2.3},()=>J.elbowR,.8,1.57],['pulso',()=>{J.elbowR.rotation.x=-1.57;J.wristR.rotation.set(0,1.3,0)},()=>J.wristR,.55,.8],['mao solta',()=>{P.armR.rotation.z=.15},()=>J.wristR,.55,.9],
['joelho 90',()=>{P.legR.rotation.x=-1.2;J.kneeR.rotation.x=1.57},()=>J.kneeR,1.1,1.3],['joelho 130',()=>{P.legR.rotation.x=-1.9;J.kneeR.rotation.x=2.3},()=>J.kneeR,1.1,1.3],['quadril 100',()=>{P.legR.rotation.x=-1.75;J.kneeR.rotation.x=1.5},()=>P.hips,1.5,1.0],['tronco 60',()=>{P.waist.rotation.x=.5;P.torso.rotation.x=.55},()=>P.waist,1.6,1.57],['torcao',()=>{P.waist.rotation.y=.4;P.torso.rotation.y=.5},()=>P.torso,1.6,.3],['pe ponta',()=>{J.ankleR.rotation.x=.8},()=>J.ankleR,.8,1.2],['pescoco',()=>{P.neck.rotation.y=.5;P.head.rotation.y=.5},()=>P.neck,1.0,.2],['cocoras',()=>{P.hips.position.y-=.45;P.legR.rotation.x=P.legL.rotation.x=-1.9;J.kneeR.rotation.x=J.kneeL.rotation.x=2.2;J.ankleR.rotation.x=J.ankleL.rotation.x=-.3},()=>P.hips,2.2,.9]];
for(const [n,f,o,d,a] of F){po=f;window.__o=o;window.__d=d*3;window.__y=0;window.__h=.1;window.__an=a;await w2(260);await tira(n,8,2);}po=null;window.__o=null;window.__d=0;window.__y=undefined;window.__h=undefined;window.__an=null""")
if 'peso' in grupos:
    P.append({'js': r"""const R={};for(const a of[null,'completa']){await veste('alder','masculino',a);window.__an=.5;await w2(600);const I=renderer.info,c0=new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r([I.render.calls,I.render.triangles])))),x=await c0,v=P.g.visible;let n=[];const t0=performance.now();P.g.updateMatrixWorld(true);for(let i=0;i<400;i++){P.body.skeleton.frame=-1;P.body.skeleton.update();}n=(performance.now()-t0)/400;R[a||'pano']={quadro:x,ossos:P.body.skeleton.bones.length,corpoTri:P.body.geometry.index.count/3,chapaTri:P.chapa?P.chapa.geometry.index?P.chapa.geometry.index.count/3:P.chapa.geometry.attributes.position.count/3:0,esqueletoMs:+n.toFixed(4)};}return R""", 't': 50})
json.dump({'antes': 2500, 'passos': P}, open(saida, 'w'), ensure_ascii=False)
