#!/usr/bin/env python3
"""Leva os desenhos das pranchas para dentro do jogo: consumíveis (consumo.js), diversos (coisas.js)
e roupas (vestes.js), de previas/itens. Gera src/v8/41c-coisas.js, com as fichas dos diversos junto.
Mudou a prancha ou a ficha, rode de novo e depois build.py."""
import re,json,unicodedata
def ler(n):
    s=open(f'previas/itens/{n}.js',encoding='utf8').read()
    s=re.sub(r'^import .*?;\n','',s,flags=re.M).replace('export function','function').replace('export const','const')
    # faísca e brasa usam material solto na prancha; no jogo a cor vai no vértice, e sem isto a peça não monta
    s=re.sub(r'new T\.MeshBasicMaterial\(\{color:(0x[0-9a-f]+)\}\)',r"mt('liso',\1,\1,\1,{r:.6,b:0})",s)
    return re.sub(r'\bT\.','THREE.',s)
listas=lambda s:','.join(m for m in re.findall(r'^const (\w+)=\[$',s,re.M))
con,coi,ves=ler('consumo'),ler('coisas'),ler('vestes')
rd=re.search(r'const hs=.*$',open('previas/itens/motor.js',encoding='utf8').read(),re.M).group(0).replace('export const','const')
topo='''/* GERADO por ferramentas/coisas_no_jogo.py a partir de previas/itens. Não editar à mão.
   Consumíveis, diversos e roupas das pranchas, pelo mesmo motor e material das armas (41-armaria). */
{
const {m,G,L,C,S,O,X,B,U,W,F,K,cunha,rep,A:A0,mt,r,cor,crosta,pano,rebite}=V8.banca,PI=Math.PI,cos=Math.cos,sin=Math.sin,mt0=mt;
const A={...A0,vidro:mt('liso',0x5c7a5c,0x4a6650,0x36503e,{r:.1,b:.25}),vidroC:mt('liso',0xa8b8a8,0x8aa090,0x7a8c80,{r:.08,b:.2}),vidroM:mt('liso',0x6a4620,0x4a2e14,0x2c1a0c,{r:.1,b:.25}),pele:mt('pelo',0x6a5238,0x3a2a1c,0xa08a68,{r:1,b:1.6}),peleC:mt('pelo',0x9a8c76,0x5e5242,0xc8bca4,{r:1,b:1.6}),peleE:mt('pelo',0x3a2e24,0x1c1612,0x5e4c3a,{r:1,b:1.6})};
const chama=()=>new THREE.Group(),tufo=o=>o,LV={},guarda=(...L)=>{for(const l of L)for(const e of l)LV[e.n]=e;};
'''+rd+'\n'
fim='''
const memo=new Map();
V8.coisas={LV,geo:(n,ql=.3)=>{const k=n+ql;if(!memo.has(k))memo.set(k,V8.banca.assa(LV[n],ql,'corpo'));return memo.get(k);},
 malha:(n,ql)=>{const o=new THREE.Mesh(V8.coisas.geo(n,ql),V8.armaria.comum);o.castShadow=o.receiveShadow=true;return o;}};
'''
def slug(n):
    n=unicodedata.normalize('NFD',n);n=''.join(c for c in n if not unicodedata.combining(c)).lower().split()
    n=[p.replace('-','') for p in n if p not in('de','em','a','e','do','para','com','que','o')];return n[0]+''.join(p.capitalize() for p in n[1:])
# ficam de fora: o que o jogo já tem, a moeda de prata (é troca de dinheiro) e o que só existe com missão
FORA={'Minério de ferro','Osso','Pena','Dente de fera','Pedras preciosas','Sal em bloco','Armadilha de caça','Moedas de prata','Prata falsa','Chave de ferro','Chave de cofre','Contrato de guilda'}
D=json.load(open('previas/itens/fichas-coisas.json',encoding='utf8'))['diversos']
F=[[slug(e['nome']),e['nome'],e['kg'],round(float(e['prata'])*4),e['compra'],e['categoria']] for e in D if e['nome'] not in FORA]
assert len({f[0] for f in F})==len(F)==88,len(F)
ok='/* [chave, nome, kg, valor em cobres, quem compra, categoria] */\nV8.FICHAS_DIV='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n}\n'
s=topo+con+f'guarda({listas(con)});\n{{\n'+coi+f'guarda({listas(coi)});\n}}\n{{\n'+ves+f'guarda({listas(ves)});\n}}\n'+fim+ok
open('src/v8/41c-coisas.js','w',encoding='utf8').write(s)
p='src/v8/41-armaria.js';a=open(p,encoding='utf8').read()
if ',K,cunha,' not in a:
    v='W,F,K,r,cor,';assert a.count(v)==1;open(p,'w',encoding='utf8').write(a.replace(v,'W,F,K,cunha,r,cor,'))
print(len(F),'diversos;',listas(con),listas(coi),listas(ves))
