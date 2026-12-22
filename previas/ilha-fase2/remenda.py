"""Gera em previas/ilha-fase2/v8/ os módulos do jogo com a costa, o relevo e as quatro cidades do plano B.
Sai de src/v8 (que não muda). Cada troca tem de achar o seu alvo exatamente uma vez."""
import json, re, pathlib
R = pathlib.Path(__file__).parent; S = R.parent.parent / 'src/v8'; O = R / 'v8'
class F:
    def __init__(s, n): s.n = n; s.t = (S / n).read_text(encoding='utf8')
    def tr(s, a, b, k=1):
        c = s.t.count(a)
        if c != k: raise SystemExit(f'{s.n}: {c} vezes (esperava {k}): {a[:90]}')
        s.t = s.t.replace(a, b); return s
    def rx(s, a, b):
        s.t, c = re.subn(a, b, s.t, flags=re.S)
        if c != 1: raise SystemExit(f'{s.n}: regex {c} vezes: {a[:90]}')
        return s
    def grava(s): (O / s.n).write_text(s.t, encoding='utf8')

# a cota da praça (metros no jogo; o mar é -6)
E = json.load(open(R / 'estradas.json')); COTA = dict(Ferrugal=80, Aurelia=22, Derradeira=36, Ukhumar=52)
for n in E: E[n]['cota'] = COTA[n]; del E[n]['F0']
p = O / '16a-mapa.js'; t = p.read_text(encoding='utf8')
p.write_text(re.sub(r'const EST=/\*ESTRADAS\*/.*?;\n', lambda m: 'const EST=/*ESTRADAS*/' + json.dumps(E, separators=(',', ':')) + ';\n', t, count=1, flags=re.S), encoding='utf8')

for n, cid, HKr in (('16b-noroeste.js', 'Ferrugal', 0), ('16d-nordeste.js', 'Aurelia', 1), ('16f-oeste.js', 'Derradeira', 1), ('16h-sudeste.js', 'Ukhumar', 1)):
    f = F(n)
    f.rx(r"const caminho=\(pts,GS=16\)=>.*?box:\[x0,z0,x1,z1\]\};\};", "const caminho=V8.relevo.caminho;")
    f.rx(r"const F=\{x:", "const F0={x:")
    m = re.search(r"const VALE=spline\((\[.*?\]),4\);", f.t, re.S); assert m
    f.t = f.t.replace(m[0], f"const EZ=V8.relevo.estica('{cid}',F0,UX,UZ),F=EZ.F;/* a cidade anda para o lugar do mapa (16a) */\n  const VALE=EZ.vale(spline({m[1].replace('F.', 'F0.')},4));")
    m = re.search(r"const descida=spline\((.*?),2\);", f.t, re.S); assert m
    f.t = f.t.replace(m[0], f"const descida=EZ.desce(spline({m[1].replace('F.', 'F0.').replace('[F0.x,F0.z]]', '[F0.x,F0.z]]')},2));")
    m = re.search(r"const fundo=t=>\{(.*?)\};", f.t); assert m
    f.t = f.t.replace(m[0], "const tF0=EZ.tt(tF),fundoV=t=>{" + m[1].replace('tF', 'tF0') + "},fundo=EZ.perfil(fundoV,tF0);")
    m = re.search(r"const meia=t=>(.*?);", f.t); assert m
    f.t = f.t.replace(m[0], "const meiaV=t=>" + m[1].replace('tF', 'tF0') + ",meia=t=>mix(meiaV(EZ.tt(t)),90,EZ.novo(t));")
    f.rx(r"const macico=\(x,z\)=>", "const macico=(x,z,nx,nz)=>")
    f.tr("fbm(x*.0062+11,z*.0062+4,4)", "fbm(nx*.0062+11,nz*.0062+4,4)")
    m = re.search(r"const vale=\(x,z\)=>\{.*?return\{h:.*?\};\};", f.t, re.S); assert m
    v = m[0].replace("fbm(x*", "fbm(nx*").replace(",z*", ",nz*").replace("ss(800,tF,t)", "ss(800,tF0,EZ.tt(t))").replace("macico(x,z)", "macico(x,z,nx,nz)")
    v = v.replace("w=meia(t);", "w=meia(t),lv=EZ.leva(t),nx=x-EZ.DX*lv,nz=z-EZ.DZ*lv;/* o relevo miúdo da cidade vem com ela */", 1)
    v, c = re.subn(r"const sobe=(ss\(w\*\.55,w\+\d+,la\)),", r"const sobe=\1*(1-EZ.novo(t)),", v); assert c == 1
    f.t = f.t.replace(m[0], v)
    f.rx(r"const MAC=(\[\[.*?\]\]);", r"const MAC=EZ.mac(\1);")
    f.tr("Math.min(HK,fundo(o[1]*4))", "(o[1]*4>EZ.tS?fundo(o[1]*4):Math.min(HK,fundo(o[1]*4)))")
    f.rx(r"(V8\.(?:noroeste|nordeste|oeste|sudeste)=\{)UX,UZ,", r"\1novo:s=>EZ.novo(s*2-(LEN-VLc)),box:E.box,F0,UX,UZ,")
    f.rx(r"(const N=|const E=caminho\(pts,16\),N=E\.N,PX=E\.PX,PZ=E\.PZ,LEN=N\*2;)", r"\1const VLc=tF;/* do começo da estrada ao do vale há a subida: LEN-tF */") if False else f.tr("LEN=N*2;", "LEN=N*2,VLc=tF;")
    if n == '16b-noroeste.js': f.tr("const xm=-2600,zm=-2350;", "const xm=F.x-715,zm=F.z-755;")
    if n == '16d-nordeste.js':  # Aurelia agora está numa planície: a serra de trás não vem
        f.tr("[1900,-2380,320,720,460,-Math.PI*.5,1.15],[2750,-1950,260,640,440,0,1.2],[2300,-820,170,620,440,Math.PI*.5,1.3],", "")
        f.tr("*170*(.85+.3*big);", "*12*(.85+.3*big);")
    if n == '16f-oeste.js':
        f.tr("if(x>-40||z>150)return 0;", "if(x>-40||z>150&&(x>-1700||x>-3000&&E.perto(x,z)[0]>350))return 0;/* a estrada nova desce para o sul: a cunha vai com ela, e a oeste de -3000 vai até a ponta */")
        f.tr("if(pos.z>148)pos.z=148;", "if(pos.z>148&&pos.x>-1700)pos.z=148;")
    f.grava()

# as células ao sul de z 215: a oeste de -3000 a cunha de Derradeira também as faz; dono é quem tem o centro
f = F('84-estrada.js')
f.tr("if(V8.sudeste&&V8.sudeste.noU(X0+(a+.5)*CL,Z0+(b+.5)*CL))continue;", "if(V8.sudeste&&V8.sudeste.noU(X0+(a+.5)*CL,Z0+(b+.5)*CL)||V8.oeste.noW(X0+(a+.5)*CL,Z0+(b+.5)*CL))continue;")
f.tr("!(V8.sudeste&&V8.sudeste.noU(X0+(a+.5)*CL,Z0+(b+.5)*CL))", "!(V8.sudeste&&V8.sudeste.noU(X0+(a+.5)*CL,Z0+(b+.5)*CL)||V8.oeste.noW(X0+(a+.5)*CL,Z0+(b+.5)*CL))"); f.grava()
f = F('84d-estrada-derradeira.js')
f.tr("if(x0>=-215&&x1<=215&&z0>=-215&&z1<=215)return false;", "if(x0>=-215&&x1<=215&&z0>=-215&&z1<=215)return false;if(z0>=215)return!!NO.noW((x0+x1)/2,(z0+z1)/2);"); f.grava()

# ---- a ilha ----
f = F('16j-ilha.js')
f.tr("Barathrum é uma ilha de uns 15 por 14 km. Aqui moram só as contas: o contorno (golfos, ria,\n   cabos, ilhas de fora), ", "Barathrum é uma ilha de 15 por 10 km. O contorno e o relevo são os do mapa aprovado (16a). Aqui moram só as contas: ")
f.rx(r"  /\* ---- o contorno, desenhado ponto a ponto.*?(?=  /\* rumo \(de qualquer ponto\) para a terra)", lambda m: """  const MP=V8.relevo,sdf=MP.costa;
  /* 1 na praia de seixo do fundo da baía do sul; 0 no resto do litoral */
  const sulK=(x,z)=>z<2900?0:ss(2900,3250,z)*ss(-1500,-1000,x)*ss(2900,2400,x)*ss(5200,4700,z);
  const RMIN=2050;
  const costa=(x,z)=>{if(x*x+z*z<RMIN*RMIN)return 1200;const d=sdf(x,z);if(d>1230)return 1200;if(d<-1750)return d;const k=sulK(x,z);
    /* o mapa dá a costa a cada 30 m; aqui só o dente miúdo da pedra */
    return Math.min(1200,d+(noise(x*.031,z*.031)-.5)*mix(24,9,k)+(noise(x*.11+5,z*.11)-.5)*mix(7,2,k));};
""")
f.rx(r"const ILH=\[.*?\.map\(\(\[x,z,r,h\]\)=>\(\{x,z,r,h\}\)\);", lambda m: """const ILH=[];{const r=V8.rnd(9041);for(let t=0;t<9000&&ILH.length<44;t++){const x=-8300+r()*16600,z=-6100+r()*11200,s=sdf(x,z),q=r(),w=r();if(s>-55||s<-330)continue;if(ILH.some(o=>hyp(o.x-x,o.z-z)<420))continue;const R_=18+q*q*62;if(s>-R_-25)continue;ILH.push({x,z,r:R_,h:8+w*w*30});}}""")
f.rx(r"  /\* a espinha da cordilheira.*?(?=  /\* ---- as trilhas)", lambda m: """  /* onde a neve e a rocha do norte mandam: o bioma do gelo no mapa */
  const cordK=(x,z)=>z>-1500?0:ss(.30,.78,MP.peso('gelo',x,z))*ss(-1500,-2000,z);
""")
f.rx(r"const TRI=\[.*?\n  \]\.map\(p=>", lambda m: "const TRI=[/* refeitas na fase 4, sobre a orla nova */].map(p=>")
f.tr("const r=hyp(x,z);if(r<1060)return _g0(x,z);", "const r=hyp(x,z);if(r<1060||x<-1700&&W_.noW(x,z))return _g0(x,z);")
f.tr("const w=ss(620,150,z)*ss(-560,-900,x);","const w=Math.max(ss(620,150,z)*ss(-560,-900,x),x<-1300?ss(700,350,W_.em(x,z)[0])*ss(-1300,-1650,x):0);")
f.rx(r"const tn=\(x,z\)=>\{const r2=x\*x\+z\*z;if\(r2<4\.2e6\)return 0;", lambda m: "const pesoN=(x,z,r0,r1)=>{const r2=x*x+z*z;")
f.rx(r"let w=ss\(2150,3650,.*?if\(w<=0\)return 0;", lambda m: "let w=ss(r0,r1,Math.sqrt(r2)+(fbm(x*.0011+5,z*.0011+2,2)-.5)*300);if(w<=0)return 0;")
f.tr("if(r2<1.3e7)for(const R of EST)w*=ss(150,560,R.em(x,z)[0]);return w;", """for(const R of EST){if(R.box){const b=R.box;if(x<b[0]+100||z<b[1]+100||x>b[2]-100||z>b[3]-100)continue;}else if(r2>1.3e7)continue;const o=R.em(x,z),n=R.novo?R.novo(o[1]):0;w*=ss(mix(150,38,n),mix(560,330,n),o[0]);if(w<=0)return 0;}return w;};
  /* tn é o que se vê (cor, mata, quem desenha); tnH é a altura: o relevo gravado já manda a 1,1 km da vila,
     menos na faixa de Salmoura, que não muda */
  const tn=(x,z)=>x*x+z*z<4.2e6?0:pesoN(x,z,2060,2900);
  const tnH=(x,z)=>{const k=z>0?ss(.8,.55,x/z)*ss(0,300,z):0;return pesoN(x,z,mix(1120,2060,k),mix(1480,2900,k));""")
f.rx(r"  const terra=\(x,z,s\)=>\{.*?\n(?=  const chaoT)", lambda m: """  /* o relevo do mapa, mais o que 30 m não mostram: aresta na serra, ondulação no plano, duna na areia */
  const terra=(x,z,s)=>{const h=MP.alt(x,z),ar=MP.peso('areia',x,z),pl=Math.max(ar,MP.peso('cinza',x,z),MP.peso('brejo',x,z)),al=ss(45,260,h);
    let d=(fbm(x*.011+2,z*.011,3)-.5)*mix(8,3,pl)+(noise(x*.05,z*.05)-.5)*.9;
    if(al>0){const wx=x+(noise(x*.007,z*.007+4)-.5)*70,wz=z+(noise(x*.007+8,z*.007)-.5)*70,rv=1-Math.abs(fbm(wx*.0062+7,wz*.0062+3,5)*2-1),es=h/13+fbm(x*.008,z*.008+6,3)*2.4,fr=es-Math.floor(es);d+=al*((rv-.62)*105+(ss(.5,.85,fr)-.5)*6);}
    if(ar>.02){/* a duna: dorso manso do lado do vento (noroeste), queda curta do outro */const u=(x*.8+z*.6)*.0066+fbm(x*.0017,z*.0017+9,3)*6.2+noise(x*.006,z*.006)*.35,f=u-Math.floor(u),c=f<.72?ss(0,.72,f):ss(1,.72,f);d+=ar*ss(.2,.7,ar)*c*(3+17*ss(.30,.75,fbm(x*.0023+3,z*.0023,2)))*ss(140,420,s);}
    if(V8.rioCala)d*=V8.rioCala(x,z);return Math.max(MAR+1.5,MAR+h+d);};
""")
f.tr("const w=tn(x,z);if(w<=0)return _g(x,z);const n=terra", "const w=tnH(x,z);if(w<=0)return _g(x,z);const n=terra")
f.tr("if(r<RMIN)return r<1500?_g(x,z):comTrilha(x,z,_g(x,z));", "if(r<970)return _g(x,z);if(r<RMIN)return chaoT(x,z,1200);")
f.rx(r"if\(s>=1190\)\{const t=chaoT\(x,z,s\),c=cord\(x,z,s\);return comTrilha\(x,z,c>t\?c:t\);\}", lambda m: "if(s>=1190)return comTrilha(x,z,chaoT(x,z,s));")
f.tr("const c=cord(x,z,s);if(c>h)h=c;return comTrilha(x,z,h);", "return comTrilha(x,z,h);")
f.tr("*(V8.sudeste.noU(x,z)?.38:1);},", "*(1-ss(.15,.6,MP.peso('cinza',x,z)+MP.peso('areia',x,z)))*(1-.75*MP.peso('gelo',x,z))*(1-.5*MP.peso('seco',x,z));},\n    /* quanto a terra é seca: areia, capim seco e cinza */\n    secoK:(x,z)=>Math.min(1,MP.peso('areia',x,z)+.65*MP.peso('seco',x,z)+.45*MP.peso('cinza',x,z)),")
f.grava()
f = F('84f-costa.js'); f.tr("tw>0&&V8.sudeste.noU(x,z)?tw:0", "tw*I.secoK(x,z)"); f.grava()
f = F('89x-ilha-chao.js'); f.tr("(V8.sudeste.noU(x,z)?.5*t:0)", ".5*n*I.secoK(x,z)"); f.grava()
f = F('89z-ilha-ruinas.js')
for a, b in (("farol,7250,4450", "farol,6650,3420"), ("capela,250,4060", "capela,1650,3780"), ("aldeia,-5700,1750", "aldeia,-5700,1750"), ("torre,-4000,-4250", "torre,-4000,-3950"), ("antas,-3150,5250", "antas,-3000,3980"), ("aqueduto,5000,2500", "aqueduto,5350,2250")): f.tr(a, b)
f.grava()

# ---- os rios ----
p = O / '16k-rios.js'; t = p.read_text(encoding='utf8'); RI = [q[:2] for q in json.load(open(R / 'rios.json'))]
p.write_text(re.sub(r'const DADO=/\*RIOS\*/.*?;\n', lambda m: 'const DADO=/*RIOS*/' + json.dumps(RI, separators=(',', ':'), ensure_ascii=False) + ';\n', t, count=1, flags=re.S), encoding='utf8')
f = F('89y-ilha-mata.js'); f.tr("if(s<2)continue;", "if(s<2)continue;{const o=I.rio(x,z);if(o[0]<o[2]+4)continue;}"); f.grava()

# ---- a cor de cada bioma ----
f = F('16j-ilha.js'); f.t = (O / f.n).read_text(encoding='utf8')
f.tr("ss(.47,.59,fbm(x*.0016+20,z*.0016+4,3))", "ss(.47,.59,fbm(x*.0016+20,z*.0016+4,3)+.13*Math.min(1,MP.peso('pinho',x,z)+MP.peso('mata',x,z))-.09*MP.peso('capim',x,z)-.06*MP.peso('brejo',x,z))"); f.grava()
f = F('89x-ilha-chao.js'); f.t = (O / f.n).read_text(encoding='utf8')
f.tr("const t=ss(60,120,I.trilha(x,z)[0]);", "const t=ss(60,120,I.trilha(x,z)[0])*ss(70,170,I.rio(x,z)[0]);")
f.tr("  /* camadas 0-7 cor,", """  /* segundo mapa: R cinza, G brejo, B areia, A gelo */
  const mb=new Uint8Array(NM*NM*4);for(let j=0;j<NM;j++)for(let i=0;i<NM;i++){const x=((i+.5)/NM-.5)*LT,z=((j+.5)/NM-.5)*LT;['cinza','brejo','areia','gelo'].forEach((n,q)=>mb[(j*NM+i)*4+q]=V8.relevo.peso(n,x,z)*255);}
  const mq=new THREE.DataTexture(mb,NM,NM,THREE.RGBAFormat);mq.minFilter=mq.magFilter=THREE.LinearFilter;mq.needsUpdate=true;
  /* camadas 0-7 cor,""")
f.tr("mk:{value:mk},gn,", "mk:{value:mk},mq:{value:mq},gn,")
f.tr("uniform sampler2D mk;", "uniform sampler2D mk,mq;")
f.tr("      c=re;\n", """      c=re;vec4 Q=texture(mq,w/${LT}.+.5);
      /* brejo: turfa escura e encharcada, com poça; cinza: pó escuro com veio claro; areia: ondulada pelo vento */
      if(Q.g>.02){float k=smoothstep(.15,.6,Q.g+(n2-.5)*.4);vec3 e=ilP(3,w,1./5.,gx,gy,n1)*vec3(.062,.060,.036);float po=smoothstep(.56,.66,n1*.6+n2*.4)*smoothstep(.06,.02,sl);e=mix(e,vec3(.016,.019,.017),po*.85);c=mix(c,mix(re*vec3(.72,.80,.60),e,smoothstep(.36,.60,n3*.5+n2*.5)+po*.5),k);ilR=mix(ilR,.35,po*k);}
      if(Q.r>.02){float k=smoothstep(.12,.6,Q.r+(n2-.5)*.4);vec3 e=ilP(7,w,1./7.,gx,gy,n1);e=vec3(dot(e,vec3(.333)))*mix(vec3(.040,.038,.038),vec3(.105,.100,.096),smoothstep(.45,.72,n1*.5+n3*.5));c=mix(c,e,k);ilN=mix(ilN,ilB(7,w/7.,gx/7.,gy/7.)*.8,k);}
      if(Q.b>.02){float k=smoothstep(.12,.55,Q.b+(n2-.5)*.4),o=sin((w.x*.8+w.y*.6)*5.2+n1*22.+n2*5.);vec3 e=vec3(.42,.31,.155)*(.84+.3*n1)*(1.+o*.05*pt);c=mix(c,e,k);ilN=mix(ilN,vec2(.8,.6)*o*.22*pt,k);}
""")
f.tr("ilR=.95;", "ilR=min(ilR,.95);")
f.tr("vec2 w=p.xz,gx=dFdx(w)", "ilR=.95;vec2 w=p.xz,gx=dFdx(w)")
f.tr("float hn=mix(p.y-70.,p.y,cd)+", "float hn=mix(p.y-70.,p.y,cd)+smoothstep(.35,.95,Q.a)*95.+")
# de longe, a planície também é chão, e não pedra: a borda reta com o de perto some
f.tr("diffuseColor.rgb=mix(diffuseColor.rgb,e,smoothstep(0.,.55,M.r));ilN*=smoothstep(0.,.55,M.r);", "float ck=max(smoothstep(0.,.55,M.r),smoothstep(.30,.12,1.-normalize(vWn).y)*step(4.2e6,dot(vWp.xz,vWp.xz)));e*=mix(1.45,1.,smoothstep(0.,.55,M.r));diffuseColor.rgb=mix(diffuseColor.rgb,e,ck);ilN*=ck;")
f.tr("{const y=groundH(x,z),a=groundH(x+1.5,z)-y", "{R.g*=(1-.96*ss(.15,.5,V8.relevo.peso('areia',x,z)))*(1-.88*ss(.15,.5,V8.relevo.peso('cinza',x,z)));const y=groundH(x,z),a=groundH(x+1.5,z)-y")
f.grava()
print('módulos:', *sorted(q.name for q in O.glob('*.js')))
