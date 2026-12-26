"""Porta a praça de previas/ukhumar-praca (base.js + praca.js) para src/v8/88p-ukhumar.js."""
import re
B=open('previas/ukhumar-praca/base.js').read();P=open('previas/ukhumar-praca/praca.js').read()
def t(s,a,b,n=1):
    assert s.count(a)>=1,a[:80]
    return s.replace(a,b) if n==0 else s.replace(a,b,n)
B=re.sub(r"^import .*$","",B,flags=re.M);B=t(B,"export {THREE};","")
nomes=re.findall(r"export const (\w+)",B)+['XFIM','uR','uF','r_']
B=t(B,"export const ","const ",0)
# posição contada dentro da cidade, não no mundo
B=t(B,"wq=modelMatrix*wq;wn=normalize(mat3(modelMatrix)*wn);","wn=normalize(wn);")
i=B.index("const tx=(n,srgb)");j=B.index("const jogo=async")
B=B[:i]+"const tx=(n,srgb)=>new Promise((ok,er)=>new THREE.TextureLoader().load(ATIVO[n.replace('.jpg','')],t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;ok(t);},undefined,er));\n"+B[j:]
B=t(B,"async url=>{const b=new Uint8Array(await(await fetch(url)).arrayBuffer())","async q0=>{const b=Uint8Array.from(atob(q0),c=>c.charCodeAt(0))")
B=t(B,"const junta=(cena,sombra=()=>true)=>{for(const{mat,A}of L.values()){","const junta=async(cena,sombra=()=>true)=>{for(const{mat,A}of L.values()){await folga();")
# nível de detalhe com a câmera do jogo, no referencial da cidade
B=t(B,"pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);","pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(raiz.matrixWorld);const olho=raiz.worldToLocal(ol_.setFromMatrixPosition(cam.matrixWorld));")
B=t(B,"distanceTo(cam.position)","distanceTo(olho)")
B=t(B,"const LODS=[];","const LODS=[],ol_=new THREE.Vector3();")
P=re.sub(r"^import .*$","",P,flags=re.M);P=re.sub(r"^export \{cena.*$","",P,flags=re.M)
P=t(P,"const cena=new THREE.Scene(),PI=Math.PI;","const cena=raiz,PI=Math.PI;")
P=t(P,"export const ","const ",0)
i=P.index("ren=new THREE.WebGLRenderer");j=P.index("await fazMateriais();")
P=P[:i]+"ren=renderer;cam=camera;\n  "+P[j:]
P=t(P,"abre(n+'.bin')","abre(ATIVO[n])");P=t(P,"abre('/assets/ukhumar.bin')","abre(ATIVO.gente_da_terra)")
i=P.index("  GENTE=(await(await fetch(");j=P.index("  const ceu=new THREE.Mesh");k=P.index("  via();rua();",j)
P=P[:i]+P[k:]
P=t(P,"const pessoa=(k,x,y,z,ry)=>{","const pessoa=(k,x,y,z,ry)=>{return;/* os moradores do jogo ocupam a praça */")
for f in ["rua();","fachada(-36,-.4,-1,.9);","fachada(-36,.4,1,1.5);","portao(49.4);","zigurate(87.4);","vida();","casario();"]:
    i=P.index("  via();");P=P[:i]+t(P[i:],f,"await folga();"+f)
P=t(P,"  junta(cena);","  await junta(cena);")
# o disco de terra da prévia tinha 420 m e tampava o vale mais baixo em volta: no jogo fica do tamanho da mesa
P=t(P,"f.absarc(0,0,420,0,PI*2)","f.absarc(28,0,117,0,PI*2)")
i=P.index("cena.fog=new THREE.FogExp2");j=P.index("const ult=")
P=P[:i]+"\n  cena.updateMatrixWorld(true);atualizaLod(cam,true);fazAgua();};\n"+P[j:]
i=P.index("const ult=");P=P[:i]
# luzes e névoa próprias saem: o jogo tem as dele, e luz nova recompila todo material
i=P.index("  const l=new THREE.PointLight(0xff8a3c");j=P.index("  const fm=fogoTx");P=P[:i]+P[j:]
i=P.index("  const nm=fogoTx([[0,'rgba(196,176,150");j=P.index("const LUZ=[],NEVOA=[];");P=P[:i]+"};\n"+P[j:]
i=P.index("const ceuM=");j=P.index("const fogoTx=");P=P[:i]+P[j:]
P=t(P,"const patio=(X,z,w,d,h,s)=>{","const patio=(X,z,w,d,h,s)=>{QU.push([X,z,w,d]);");P=t(P,"const casario=","const QU=[];const casario=")
# leveza: detalhe do material só perto, fuligem só junto do fogo, sem mapas que quase não se veem
B=t(B,"float n1=texture2D(uR,h*.031).r,n2=texture2D(uR,h*.13+.37).g,n3=texture2D(uR,vec2((w.x+w.z)*.21,w.y*.022)).b;",
 "float lo=length(vViewPosition),pt=1.-smoothstep(34.,52.,lo),n1=.5,n2=.5,n3=.5;if(pt>0.){n1=mix(.5,texture2D(uR,h*.031).r,pt);n2=mix(.5,texture2D(uR,h*.13+.37).g,pt);n3=mix(.5,texture2D(uR,vec2((w.x+w.z)*.21,w.y*.022)).b,pt);}")
# fuligem por vértice: no ponto custava 25 ms por quadro
i=B.index("   for(int i=0;i<NFOGO;i++){vec3 d=w-uF[i].xyz;");j=B.index("}}`;",i);B=B[:i]+"   diffuseColor.rgb*=1.-.8*vFul*(.55+.6*n2);"+B[j+1:]
B=t(B,"vMun=wq.xyz;vNm=wn;","vMun=wq.xyz;vNm=wn;vFul=0.;for(int i=0;i<NFOGO;i++){vec3 d=vMun-uF[i].xyz;vFul=max(vFul,smoothstep(uF[i].w*1.5,.1,length(d.xz)-max(d.y,0.)*.16)*smoothstep(-.35,.5,d.y)*smoothstep(6.5,1.,d.y));}")
B=t(B,"varying vec3 vMun;varying vec3 vNm;\n${extra}","varying vec3 vMun;varying vec3 vNm;varying float vFul;uniform vec4 uF[${NFOGO}];\n#define NFOGO ${NFOGO}\n${extra}") if "varying vec3 vMun;varying vec3 vNm;\n${extra}" in B else t(B,"varying vec3 vMun;varying vec3 vNm;\\n${extra}","varying vec3 vMun;varying vec3 vNm;varying float vFul;uniform vec4 uF[${NFOGO}];\\n#define NFOGO ${NFOGO}\\n${extra}")
B=t(B,"uniform sampler2D uR;uniform vec4 uF[NFOGO];","varying float vFul;uniform sampler2D uR;")
B=t(B,"return{map,normalMap,roughnessMap:a,aoMap:a};","return{map,normalMap};")
B=t(B,"const[map,normalMap,a]=await Promise.all([tx(n+'-c.jpg',1),tx(n+'-n.jpg'),tx(n+'-a.jpg')]);","const[map,normalMap]=await Promise.all([tx(n+'-c.jpg',1),tx(n+'-n.jpg')]);")
# sem mapa de aspereza, o vértice não pode escrever o UV dele
B=t(B,"vNormalMapUv=q;vRoughnessMapUv=q;","vNormalMapUv=q;")
# água
P=t(P,"new THREE.WebGLCubeRenderTarget(512","new THREE.WebGLCubeRenderTarget(256")
P=t(P,"cc.position.copy(c);cena.add(cc);cc.updateMatrixWorld(true);cc.update(ren,cena);cena.remove(cc);","cc.position.copy(raiz.localToWorld(c.clone()));cc.updateMatrixWorld(true);cc.update(ren,scene);")
P=t(P,"uniforms:{t:uT,r:uR,","uniforms:{t:uT,r:uR,dia:uDia,fd:uFd,fc:{value:scene.fog.color},o_:uOlho,g_:{value:new THREE.Matrix3().setFromMatrix4(raiz.matrixWorld)},")
P=t(P,"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}","varying vec3 w;uniform vec3 p_;void main(){w=position+p_;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}")
P=t(P,"s:{value:SOL}}","s:{value:SOL},p_:{value:new THREE.Vector3((XA+XB)/2,Y0-.42,0)}}")
P=t(P,"uniform vec3 c,a,b,s;","uniform vec3 c,a,b,s,o_;uniform float dia,fd;uniform vec3 fc;uniform mat3 g_;")
P=t(P,"normalize(w-cameraPosition);float D=length(w-cameraPosition)","normalize(w-o_);float D=length(w-o_)")
P=t(P,"textureCube(e,L,1.).rgb;","textureCube(e,g_*L,1.).rgb*.42;")
P=t(P,"gl_FragColor=vec4(col,.97);","gl_FragColor=vec4(mix(fc,col*dia,exp(-fd*fd*D*D)),.97);")
P=t(P,"const uT={value:0};","const uT={value:0},uDia={value:1},uFd={value:0},uOlho={value:new THREE.Vector3()};")
imp="const {"+",".join(sorted(set(nomes)))+"}=base;\n"
# casas de pátio (16i2 e 88p4): os blocos que viram casa saem mudos, sem mexer no sorteio das outras peças
def dep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,a+b)
CASAS=[("const poe=(mat,g,m,tom=1)=>{","if(poe.mudo)return;"),("const ins=(k,g,mat,m,t)=>{","if(poe.mudo)return;"),("const modelo=(nome,m,t)=>{","if(poe.mudo)return;"),
 ("const QU=[];const casario=()=>{","K.casas=[];"),
 ("const casa=(x0,x1,z0,z1,h,f)=>{const y=0;","poe.mudo=!!K.LARES&&Object.values(K.LARES).some(c=>c.n===K.casas.length);K.casas.push([x0,x1,z0,z1,h,f].map(v=>+v.toFixed(3)));"),
 ("let x=-48;const W=2.55;while(x>-84){","poe.mudo=false;"),
 ("vida();await folga();casario();","if(V8.ukhCasas&&K.LARES)V8.ukhCasas(K.LARES,{M,PI,R,r_,m4,poe,ins,bloco,torno,tom,modelo,mod,pano,vaso,monte,mesa,aduelas,entulho,laje:lajeChao,ameias,pend,FOGOS,CORES,talude});")]
for a,b in CASAS:
    if a in B:B=dep(B,a,b)
    else:P=dep(P,a,b)
X_="const piso=(x0,x1,z0,z1,y,f,falta=.02)=>{"
if X_ in B:B=t(B,X_,"const lajeChao=laje;"+X_)
else:P=t(P,X_,"const lajeChao=laje;"+X_)
P=t(P,"piso(-86,-46,-5,5,.0,","poe.mudo=false;piso(-86,-46,-5,5,.0,")
cab=open('ferramentas/ukhumar-cabeca.js').read();fim=open('ferramentas/ukhumar-regras.js').read()
out=cab+"  const obra=async()=>{\n  const base=(()=>{\n"+B+"\nreturn{"+",".join(sorted(set(nomes)))+"};})();\n  "+imp+P+"\n  await monta();\n  return{uT,uDia,uFd,uOlho,LODS,atualizaLod,M,PC,comNiveis,ralo,dados:{DEGR,CAIXAS,LANCES,PATAMAR,QU},FOGOS};};\n"+fim
open('src/v8/88p-ukhumar.js','w').write(out);print(len(out))
