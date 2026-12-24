#!/usr/bin/env python3
"""Leva os desenhos das pranchas de consumíveis (previas/itens/consumo.js) para dentro do jogo.
Gera src/v8/41c-coisas.js. Mudou a prancha, rode de novo e depois build.py."""
import re
s=open('previas/itens/consumo.js',encoding='utf8').read()
s=re.sub(r'^import .*?;\n','',s,flags=re.M).replace('export function','function').replace('export const','const')
# K é a lâmina: cada peça chama do mesmo jeito; T vira THREE; chama não acende dentro da mochila
s=re.sub(r'\bT\.',"THREE.",s)
topo='''/* GERADO por ferramentas/coisas_no_jogo.py a partir de previas/itens/consumo.js. Não editar à mão.
   Os consumíveis das pranchas, pelo mesmo motor e material das armas (41-armaria). */
{
const {m,G,L,C,S,O,X,B,U,W,F,K,rep,A:A0,mt,r,cor,crosta,pano,rebite}=V8.banca,PI=Math.PI,cos=Math.cos,sin=Math.sin;
const A={...A0,vidro:mt('liso',0x5c7a5c,0x4a6650,0x36503e,{r:.1,b:.25}),vidroC:mt('liso',0xa8b8a8,0x8aa090,0x7a8c80,{r:.08,b:.2}),vidroM:mt('liso',0x6a4620,0x4a2e14,0x2c1a0c,{r:.1,b:.25}),peleC:mt('pelo',0x9a8c76,0x5e5242,0xc8bca4,{r:1,b:1.6})};
const chama=()=>new THREE.Group(),tufo=o=>o;
'''
fim='''
const LV={};for(const l of[comida,bebida,medicina,luz,manut])for(const e of l)LV[e.n]=e;
const memo=new Map();
V8.coisas={LV,geo:(n,ql=.3)=>{const k=n+ql;if(!memo.has(k))memo.set(k,V8.banca.assa(LV[n],ql,'corpo'));return memo.get(k);},
 malha:(n,ql)=>{const o=new THREE.Mesh(V8.coisas.geo(n,ql),V8.armaria.comum);o.castShadow=o.receiveShadow=true;return o;}};
}
'''
open('src/v8/41c-coisas.js','w',encoding='utf8').write(topo+s+fim)
p='src/v8/41-armaria.js';a=open(p,encoding='utf8').read()
v='V8.banca={m,G,L,C,S,O,X,B,U,W,F,rep,A,mt,';n='V8.banca={m,G,L,C,S,O,X,B,U,W,F,K,r,cor,crosta,pano,rebite,rep,A,mt,'
if n not in a: assert a.count(v)==1;open(p,'w',encoding='utf8').write(a.replace(v,n))
