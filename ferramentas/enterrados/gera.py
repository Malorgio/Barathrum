"""Gera os roteiros da nuvem que procuram inimigo, gente, item e achado abaixo do chão (31/12).
   python3 ferramentas/enterrados/gera.py  ->  ferramentas/foto/nuvem/enterrados-*.json e a lista do lote.
   Cada roteiro roda num Mac da nuvem (branch teste/...); o resultado de cada passo sai no resultado.txt."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
N = os.path.join(D, '..', 'foto', 'nuvem')
base = open(os.path.join(D, 'mede.js'), encoding='utf8').read()
TS, LS, LOTE = 4, 3, 7   # fatias do território, fatias dos lugares, donos por passo

def ini():
    return {'js': base + "\nreturn 'ok '+(typeof mede);", 't': 300}

donos = r"""const T=V8.territorio;if(!window.__DON){const L=[];for(let i=-56;i<56;i++){for(let j=-56;j<56;j++){const x=(i+.5)*T.Q,z=(j+.5)*T.Q;if(groundH(x,z)<V8.ilha.MAR+1)continue;const d=T.dono(i,j);if(d)L.push({i,j,e:d.e,x:d.x,z:d.z,hora:d.hora,b:d.b});}if(i%2==0)await w2(0);}
(T.MARCA||[]).forEach((q,k)=>{const d=T.dono(5000+k,0);if(d)L.push({i:5000+k,j:0,e:d.e,x:d.x,z:d.z,hora:d.hora,b:d.b});});
/* ordem que espalha espécie e lugar: por espécie, um de cada vez */const G={};for(const d of L)(G[d.e]=G[d.e]||[]).push(d);for(const k in G)G[k].sort((a,b)=>((a.i*7919+a.j*104729)%997)-((b.i*7919+b.j*104729)%997));const O=[];for(let r=0;O.length<L.length;r++)for(const k of Object.keys(G).sort())if(G[k][r])O.push(G[k][r]);window.__DON=O;}"""

def terr(s, b, S=None, NL=None, TOP=0):
    js = donos + r"""
const S=%d,FA=%d,B0=%d,NL=%d,TOP=%d,SO=window.__SO||'';const meus=(TOP?__DON.slice(0,TOP):__DON).filter(d=>!SO||d.e===SO).filter((_,k)=>k%%S===FA).slice(B0*NL,B0*NL+NL);const out=[];
for(const d of meus){try{T.recolheTudo();const c=T.cel(d.i,d.j);c.vz=0;c.m=0;T.andou=1e4;for(const h of[d.hora==='n'?23.2:11,11,23.2,6.5,19]){setDayHour(h);if(!T.naHora||T.naHora(d))break;}
 let p=null;for(let k=0;k<16&&!p;k++){const a=k*.393,X=d.x+Math.sin(a)*118,Z=d.z+Math.cos(a)*118;if(groundH(X,Z)>V8.ilha.MAR+1&&!terrainAt('vila',X,Z).water)p=[X,Z];}
 if(!p){out.push({d:d.e,i:d.i,j:d.j,nada:'sem lugar para chegar'});continue;}const yaw=Math.atan2(p[0]-d.x,p[1]-d.z);await vaiA(p[0],p[1],yaw);camYaw=player.yaw=yaw;camPitch=.1;
 let t=performance.now(),b=null;while(!(b=T.bandos.find(q=>q.i===d.i&&q.j===d.j))&&performance.now()-t<16000){T.andou=1e4;await w2(300);}
 if(!b){out.push({d:d.e,i:d.i,j:d.j,x:d.x|0,z:d.z|0,nada:'nao nasceu',bandos:T.bandos.map(q=>q.e)});continue;}
 t=performance.now();while(!b.corpos().some(q=>q&&q.e)&&performance.now()-t<15000)await w2(250);await w2(2500);
 const so=b.corpos().filter(q=>q&&q.e).map(q=>q.e);window.__TERR=1;const r=mede('terr '+d.e+' '+d.i+','+d.j,230,so);window.__TERR=0;
 out.push({d:d.e,b:d.b,i:d.i,j:d.j,x:d.x|0,z:d.z|0,corpos:so.length,n:r.n,sus:r.sus,mira:r.mira,nova:r.nova,er:r.er});}catch(e){out.push({d:d.e,i:d.i,j:d.j,erro:String(e.message||e).slice(0,160)});}}
T.recolheTudo();return JSON.stringify({total:__DON.length,fatia:FA,lote:B0,out});""" % (S or TS, s, b, NL or LOTE, TOP)
    return {'js': js, 't': 100}

fixos = r"""const pt=p=>p&&isFinite(p.X)?[p.X,p.Z]:p&&isFinite(p.x)?[p.x,p.z]:null;const F=[];const add=(n,p,h)=>{const q=pt(p);if(q)F.push([n,q[0],q[1],h]);};
add('vazios',V8.charco,13);add('cavaleiro',V8.cavaleiroErrante&&V8.cavaleiroErrante.posto,20);add('guardas',V8.posto,10);add('mercenarios',V8.pouso,10);add('nevoa',V8.baixada,22);add('esqueletos',V8.cemiterio,22);
add('caes',V8.tocas&&V8.tocas.matilha,21);add('cao-de-fogo',V8.tocas&&V8.tocas.fogo,21);if(V8.ferasLuta)for(const n in V8.ferasLuta.B)add('fera-'+n,V8.ferasLuta.B[n].P,21);if(V8.mortosLuta)for(const n in V8.mortosLuta.B)add('mortos-'+n,V8.mortosLuta.B[n].P,22);
add('mae',V8.charcoMae,22);add('carmesim',V8.torreQ,12);add('ogro',V8.ogroLugar,14);add('negro',V8.negroLugar,22);(V8.penas||[]).forEach((p,i)=>add('fantasma-'+(i+1),p,23));if(V8.tormento)for(const r of V8.tormento.REIS)add('rei-'+r.n,r,23);window.__FIX=F;"""

def fixo(b, n=6):
    js = fixos + r"""
const meus=__FIX.slice(%d,%d),out=[];for(const[n,x,z,h]of meus){try{T0=performance.now();let p=null;for(let k=0;k<16&&!p;k++){const a=k*.393,X=x+Math.sin(a)*30,Z=z+Math.cos(a)*30;if(groundH(X,Z)>V8.ilha.MAR+1&&!terrainAt('vila',X,Z).water)p=[X,Z];}p=p||[x+30,z];
 setDayHour(h);await vaiA(p[0],p[1],Math.atan2(x-p[0],z-p[1]));setDayHour(h);await w2(7000);out.push(mede('luta '+n,130));}catch(e){out.push({onde:n,erro:String(e.message||e).slice(0,160)});}}
return JSON.stringify({total:__FIX.length,out});""" % (b * n, b * n + n)
    return {'js': 'let T0;' + js, 't': 100}

lugares = r"""if(!window.__LUG){window.__LUG=PLACES.filter(p=>isFinite(p.x)&&isFinite(p.z)&&(p.zone||'vila')==='vila').map(p=>[p.id,p.x,p.z,p.r||40]);}"""

def lugar(s, b, n=5):
    js = lugares + r"""
const meus=__LUG.filter((_,k)=>k%%%d===%d).slice(%d,%d),out=[];for(const[id,x,z,r]of meus){try{setDayHour(11);await vaiA(x,z,0);await w2(2500);out.push(mede('lugar '+id,Math.min(170,Math.max(70,r*1.6))));}catch(e){out.push({onde:id,erro:String(e.message||e).slice(0,160)});}}
return JSON.stringify({total:__LUG.length,out});""" % (LS, s, b * n, b * n + n)
    return {'js': js, 't': 100}

def foto(k):
    return {'n': 'suspeito-%02d' % k, 'js': 'return await fotoSus(%d);' % k, 't': 400}

def resumo():
    return {'js': "return JSON.stringify({mira:__MIRA,sus:__SUS.length,tipos:__SUS.reduce((a,s)=>(a[s.tipo+(s.terr?'-terr':'')]=(a[s.tipo+(s.terr?'-terr':'')]||0)+1,a),{}),er:__er.slice(0,5)});", 't': 100}

import sys
R = {}
if '2' in sys.argv[1:]:
    ITENS = r"""const L=interactables.filter(it=>it.zone==='vila'&&it.mesh&&!it.loot&&Math.hypot(it.x,it.z)<700).map(it=>[it.x,it.z]);const G=[];for(const p of L)if(!G.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<60))G.push(p);const out=[];
for(const[x,z]of G.slice(%d,%d)){setDayHour(11);await vaiA(x+2,z+2,0);await w2(7000);out.push(mede('itens '+Math.round(x)+','+Math.round(z),70));}return JSON.stringify({grupos:G.length,reassentados:V8.itensReassentados,out});"""
    def itens(b, n=4):
        return {'js': ITENS % (b * n, b * n + n), 't': 100}
    def ukh(nome, x, z):
        return {'n': nome, 'js': 'setDayHour(11);await vaiA(%d,%d,0.6);camYaw=player.yaw=0.6;camPitch=.25;await w2(4000);const r=mede("%s",40);return JSON.stringify(r);' % (x, z, nome), 't': 400}
    for s2 in range(2):
        R['enterrados2-terr-%d' % s2] = [ini()] + [terr(s2, b, S=2, NL=5, TOP=44) for b in range(5)] + [resumo()]
    R['enterrados2-lutas'] = [ini()] + [fixo(b) for b in range(6)] + [resumo()] + [foto(k) for k in range(4)]
    R['enterrados2-itens'] = [ini()] + [itens(b) for b in range(5)] + [resumo()] + [foto(k) for k in range(8)] + [ukh('ukh-oasis', 4010, 2230), ukh('ukh-cova', 4215, 2485)]
if '3' in sys.argv[1:]:
    R['enterrados3-vazio'] = [ini(), {'js': "window.__SO='vazio';return 1", 't': 50}] + [terr(0, b, S=1, NL=3) for b in range(2)] + [resumo()]
for s in (range(TS) if not R else []):
    R['enterrados-terr-%d' % s] = [ini()] + [terr(s, b) for b in range(6)] + [resumo()]
if not R or 'enterrados-terr-0' in R: R['enterrados-lutas'] = [ini()] + [fixo(b) for b in range(6)] + [resumo()] + [foto(k) for k in range(6)]
for s in (range(LS) if 'enterrados-lutas' in R else []):
    R['enterrados-lugares-%d' % s] = [ini()] + [lugar(s, b) for b in range(8)] + [resumo()] + [foto(k) for k in range(6)]
for nome, passos in R.items():
    json.dump({'antes': 2500, 'busca': 'cena=4500,-2700&hora=11', 'passos': passos}, open(os.path.join(N, nome + '.json'), 'w', encoding='utf8'), ensure_ascii=False)
print('\n'.join(R))
