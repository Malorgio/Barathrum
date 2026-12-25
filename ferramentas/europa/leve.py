"""Europa esquecida: versão leve das peças da prévia, só para assar.
Lê previas/europa-esquecida/{comum,pecas}.js e troca o que pesa (faces por bloco, tora, galho, relevo). A prévia não muda.
Uso, na raiz: python3 ferramentas/europa/leve.py   ->  ferramentas/europa/leve/{comum,pecas}.js"""
import os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
P = 'previas/europa-esquecida/'; D = 'ferramentas/europa/leve/'; os.makedirs(D, exist_ok=True)
def troca(s, L):
    for a, b in L:
        assert s.count(a) == 1, (s.count(a), a)
        s = s.replace(a, b)
    return s
c = troca(open(P + 'comum.js', encoding='utf8').read(), [
    ("from '../../three.module.js'", "from '/three.module.js'"),
    ("const A='../../assets/'", "const A='/assets/'"),
    ("tor=.05,n=4)=>{const g=solda(", "tor=.05,n=4)=>{n=2;const g=solda("),
    ("new THREE.IcosahedronGeometry(.5,3)),p=g", "new THREE.IcosahedronGeometry(.5,1)),p=g"),
    ("export const tora=(c,r,lados=9,seg=5,torta=.04)=>{", "export const tora=(c,r,lados=9,seg=5,torta=.04)=>{lados=r<.05?4:Math.min(lados,7);seg=c<1.2?1:Math.min(seg,3);"),
    ("n>2?7:4,1,true),[M]=entre", "n>2?5:3,1,true),[M]=entre"),
])
# a textura não é usada aqui: não espera nem baixa foto
c = re.sub(r"const foto=\(n,cor\)=>\{.*?return TX\.get\(k\);\};", "const foto=async()=>null;", c, count=1, flags=re.S)
c = troca(c, [("m.customProgramCacheKey=()=>nome+JSON.stringify(o);return m;", "m.EU=[nome,o];return m;")])
open(D + 'comum.js', 'w', encoding='utf8').write(c)
p = open(P + 'pecas.js', encoding='utf8').read()
p = troca(p, [
    ("const nx=Math.round(W/2),ny=Math.round(H/2),q=", "const pq=px/40,nx=Math.round(W/pq),ny=Math.round(H/pq),q="),
    ("x=Math.min(W-1,i*2),y=Math.min(H-1,j*2)", "x=Math.min(W-1,Math.round(i*pq)),y=Math.min(H-1,Math.round(j*pq))"),
    ("z=i=>a[Math.min(H-1,(i/(nx+1)|0)*2)*W+Math.min(W-1,i%(nx+1)*2)]", "z=i=>a[Math.min(H-1,Math.round((i/(nx+1)|0)*pq))*W+Math.min(W-1,Math.round(i%(nx+1)*pq))]"),
    ("new THREE.BoxGeometry(1,1,1,14,14,14)", "new THREE.BoxGeometry(1,1,1,5,5,5)"),
    ("new THREE.CylinderGeometry(.092,.078,1,8,1,true,0,PI)", "new THREE.CylinderGeometry(.092,.078,1,4,1,true,0,PI)"),
    ("e=.30,sem=1,fios=600)=>{", "e=.30,sem=1,fios=600)=>{fios=Math.round(fios*.3);"),
    ("const nx=Math.round(L*5),ny=Math.round(H*5)", "const nx=Math.round(L*2.6),ny=Math.round(H*2.6)"),
    # bicho e fumaça são do jogo: aqui só fica anotado onde estavam
    ("export const corvo=(K,m,x,y,z,ry,voa)=>{", "export const corvo=(K,m,x,y,z,ry,voa)=>{K.nota('corvo',x,y,z,ry,voa?1:0);return;"),
    ("export const ovelha=(K,la,pele,x,z,ry,come=1,s=1)=>{", "export const ovelha=(K,la,pele,x,z,ry,come=1,s=1)=>{K.nota('ovelha',x,z,ry);return;"),
    ("export const cavalo=(K,pele,crina,x,z,ry)=>{", "export const cavalo=(K,pele,crina,x,z,ry)=>{K.nota('cavalo',x,z,ry);return;"),
    ("export const fumaca=(K,P,h=7,vento=.9,cor=.62,n=26)=>{", "export const fumaca=(K,P,h=7,vento=.9,cor=.62,n=26)=>{K.nota('fumaca',...P,h);return;"),
])
p = re.sub(r"export const mataAbeto=async\(K,n,onde,h=\[9,17\],o=\{\}\)=>\{", "export const mataAbeto=async(K,n,onde,h=[9,17],o={})=>{return;", p, count=1)
open(D + 'pecas.js', 'w', encoding='utf8').write(p)
print('leve: comum e pecas')
