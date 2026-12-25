#!/usr/bin/env python3
"""Confere os moradores da Vila do Nevoeiro fora do jogo, em um segundo.
Roda src/v8/88w3-nevoeiro-gente.js com a planta de src/v8/16n-nevoeiro.js e a grade de colisão de
assets/nevoeiro-nova/grade.bin: todo posto precisa de chão livre e de caminho até a porta de casa.
Uso: python3 ferramentas/nevoeiro-prova-gente.py"""
import gzip,os,subprocess,sys,tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=lambda p:open(os.path.join(R,p),encoding='utf8').read()
src,mod=L('src/v8/16n-nevoeiro.js'),L('src/v8/88w3-nevoeiro-gente.js')
planta=src[src.index('  const P=(()=>{'):src.index('  N.P=P;')].replace('{const s=atob(','if(0){const s=atob(',1)
with tempfile.TemporaryDirectory() as T:
    b=gzip.decompress(open(os.path.join(R,'assets/nevoeiro-nova/grade.bin'),'rb').read());open(T+'/sd.bin','wb').write(b[:1610*1820])
    js="""var console={warn:(...a)=>print('AVISO',a.join(' ')),error:(...a)=>print('ERRO',a.join(' '))};var gameDay=1,dayCycle={hour:11};
const SD=read('%s/sd.bin','binary'),CE=.2,GX=-150,GZ=-132,GW=1610,GH=1820;
const sd=(x,z)=>{if(!(x>GX+1&&x<GX+GW*CE-1&&z>GZ+1&&z<GZ+GH*CE-1))return 1.2;const a=(x-GX)/CE-.5,b=(z-GZ)/CE-.5,i=a|0,j=b|0,f=a-i,g=b-j,k=j*GW+i;return((SD[k]*(1-f)+SD[k+1]*f)*(1-g)+(SD[k+GW]*(1-f)+SD[k+GW+1]*f)*g-128)/100;};
var V8={GENTE:{},corpoDe:{},rotina:{portas:[],sai(){}},tickPoderes(){},ilha:{}},n=0;
function makeVillager(x,z,o){n++;return{pos:{x,y:0,z},home:{set(){}},g:{scale:{setScalar(){}},visible:true}};}
%s
V8.nevoeiro={P,O:[-4000,56,320],grade(){},obra:{visible:true},sd,arv:[]};
%s
V8.nevoeiro.grade(0);for(let i=0;i<60;i++)V8.tickPoderes(.1);
const R=V8.nevoeiro.confereGente();for(const id in V8.GENTE)for(const e of V8.GENTE[id].z){const q=sd(e[1]+4000,e[2]-320);if(!(q>=.42))R.push([id,e[0],'encostado, folga '+q.toFixed(2)]);}
print(n+' moradores');for(const r of R)print('FALHA',r.join(' | '));if(!R.length)print('todos os postos livres e com caminho');
"""%(T,planta,mod)
    open(T+'/p.js','w',encoding='utf8').write(js)
    r=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',T+'/p.js'],capture_output=True,text=True)
    print(r.stdout.strip(),r.stderr.strip());sys.exit(1 if r.returncode or 'FALHA' in r.stdout else 0)
