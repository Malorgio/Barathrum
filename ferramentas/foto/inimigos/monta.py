# monta os roteiros do censo e dos mapas de calor. uso: python3 monta.py [sorteios] [segundos]
import json,os,sys
D=os.path.dirname(os.path.abspath(__file__)); n=int(sys.argv[1]) if len(sys.argv)>1 else 40; s=int(sys.argv[2]) if len(sys.argv)>2 else 60
INI="window.__er=[];addEventListener('error',e=>__er.push(e.message));window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;"
ini=INI+"const T=V8.territorio,G=V8.lugaresDeGente;return JSON.stringify({cid:G.CID.map(c=>c.nome),pt:G.PT.map(p=>[p.nome,Math.round(p.x),Math.round(p.z)]),tirados:G.tirados,moldes:Object.keys(V8.moldes),dragoes:[!!V8.carmesimLuta,!!V8.negroLuta]})"
FIX={'vazio':"[['c',V8.charco.X,V8.charco.Z]]",'esqueleto':"[['c',V8.cemiterio.X,V8.cemiterio.Z]]",'matilha':"[['c',V8.tocas.matilha.X,V8.tocas.matilha.Z]]",'fogo':"[['c',V8.tocas.fogo.X,V8.tocas.fogo.Z]]",'urso':"[['c',V8.tocaF.urso.X,V8.tocaF.urso.Z]]",'javali':"[['c',V8.tocaF.javali.X,V8.tocaF.javali.Z]]",'mercenario':"[['c',V8.pouso.X,V8.pouso.Z]]",'ogro':"[['c',V8.pedreira.X,V8.pedreira.Z]]",'desertor':"[]",'fantasma':"V8.penas.map(p=>['c',p.X,p.Z])",'mae':"[['c',V8.charcoMae.X,V8.charcoMae.Z]]",'guarda':"[['c',V8.posto.X,V8.posto.Z]]",'enforcado':"[['c',V8.lugarM.arvore.X,V8.lugarM.arvore.Z]]",'afogado':"V8.lugarM.margem?[['c',V8.lugarM.margem.X,V8.lugarM.margem.Z]]:[]",'total':"V8.territorio.FIXOS.filter(p=>![V8.torreQ,V8.negroLugar].some(o=>o&&Math.hypot((o.X??o.x)-p[0],(o.Z??o.z)-p[1])<20)).map(p=>['c',...p])"}
E=['total','vazio','esqueleto','matilha','javali','urso','fogo','desertor','mercenario','assassino','cacador','ogro','afogado','enforcado','condenado','contaolhos','puxa','enterrado','cao','fantasma','mae','guarda']
NOITE={'fantasma','afogado','condenado','enterrado','cao'}; DIA={'mercenario','assassino'}
m=open(D+'/mapa.js').read().replace('SORTEIOS',str(n)).replace('ORC',str(s)).replace('HOSTILE_ZONES_','HOSTILE_ZONES')
d=open(D+'/desenha.js').read()
P=[{'n':'ini','js':ini},{'n':'censo','js':m}]
for e in E:P.append({'n':'calor-'+e,'t':250,'js':'const QUEM=%r,NOTA=%r,FIXO=%s;'%(e,' Só de noite ou na névoa.' if e in NOITE else ' Só de dia.' if e in DIA else '',FIX.get(e,'[]'))+d})
json.dump({'antes':1200,'passos':P},open(D+'/calor.json','w'),ensure_ascii=False)
