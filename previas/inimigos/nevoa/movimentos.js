/* Movimentos do que anda na névoa. Metros reais, segundos, graus. Cada f(t) devolve a pose inteira; os pés são escritos no chão.
   A regra: ele é lento, cada mão pousa com peso, e só o pisão é rápido. */
const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
export const PE={FE:[.60,0,1.02],FD:[-.58,0,.86],TE:[.56,0,-1.04],TD:[-.60,0,-.88]};const NP=['FE','FD','TE','TD'];
const pe=(n,x=0,y=0,z=0,o={})=>({p:[PE[n][0]+x,PE[n][1]+y,PE[n][2]+z],a:0,d:0,g:0,k:.6,...o});
/* parado: frente um pouco mais baixa, pescoço caído, tambor voltado para o chão adiante */
const BASE={r:[0,-.36,0],b:[3,0,0],l:[2,0,0],p:[2,0,0],n:[10,0,0],n2:[16,0,0],c:[14,0,0],tam:0,F:Object.fromEntries(NP.map(n=>[n,pe(n)]))};
const V=['r','b','l','p','n','n2','c'];
export const mk=o=>{const q={...BASE,...o,F:{}};for(const n of NP)q.F[n]={...BASE.F[n],...(o.F||{})[n]};return q;};
const li=(a,b,k)=>{const o={tam:mix(a.tam,b.tam,k),F:{}};for(const v of V)o[v]=a[v].map((x,i)=>mix(x,b[v][i],k));for(const n of NP){const A=a.F[n],B=b.F[n];o.F[n]={p:A.p.map((x,i)=>mix(x,B.p[i],k))};for(const c of'adgk')o.F[n][c]=mix(A[c],B[c],k);}return o;};
/* chave: [tempo, pose, jeito]; jeito: s suave, q cai acelerando, b bate e freia */
const JE={s:k=>k*k*(3-2*k),q:k=>k*k*k,b:k=>1-(1-k)**3,l:k=>k};
const chave=K=>t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;if(i===K.length-1)return K[i][1];const[a,A]=K[i],[b,B,j]=K[i+1];return li(A,B,JE[j||'s'](clamp((t-a)/(b-a),0,1)));};
/* respiração de bicho grande: 7 s, quase nada; e o tremor de quem pesa demais para as próprias pernas */
const vivo=(p,t,k=1)=>{const o={...p};o.r=[p.r[0]+.020*k*sin(t*.55),p.r[1]+.016*k*sin(t*.9)+.0015*k*sin(t*23),p.r[2]+.014*k*sin(t*.41+1)];o.p=[p.p[0]+.8*k*sin(t*.9),p.p[1],p.p[2]];o.c=[p.c[0]+1.2*k*sin(t*.62+.5),p.c[1]+1.5*k*sin(t*.33),p.c[2]+2*k*sin(t*.27)];return o;};
const seq=(K,k=1)=>{const f=chave(K);return t=>vivo(f(t),t,k);};
/* ===== andar ===== quatro tempos, três mãos sempre no chão */
const T=4.4,S=3.0,FA={TE:0,FE:.25,TD:.5,FD:.75},DU=.77;
const passo=(t,{T:Tz=T,S:s=S,alto=.62,manca=null,tras=0}={})=>{const u=t/Tz,o=mk({}),q=2*PI*u;o.F={};let sx=0,peso=0;for(const n of NP){let f=frac(u-FA[n]),du=DU;const m=manca===n;if(m)du=.52;const a0=s*du;let z,y=0,a=0,d=0,x=0;if(f<du){z=a0*.5-s*f;const k=ss(du-.10,du,f);a=22*k;d=-6*k;y=.03*k;const ap=ss(0,.05,f)*(1-ss(du-.12,du,f));sx+=PE[n][0]*ap*(m?.2:1);peso+=ap;}else{const v=(f-du)/(1-du),e=v*v*(3-2*v);z=mix(a0*.5-s*du,a0*.5,e);y=(m?.45:1)*alto*Math.pow(sin(PI*Math.pow(v,.82)),1.15)+.03*(1-v);a=mix(24,-16,ss(.0,.75,v))*(1-ss(.86,1,v));d=mix(-6,58,ss(0,.35,v))*(1-ss(.55,.97,v));x=(PE[n][0]>0?1:-1)*.10*sin(PI*v);}
    o.F[n]=pe(n,x,y,z*(tras?-1:1),{a:a*(tras?-.5:1),d,k:.6});}
  const c4=sin(q*4+.6);o.r=[.62*sx/max(1,peso)*.55,-.44+.045*c4,.05*cos(q*2)];o.b=[3+1.4*sin(q*2),2.5*sin(q),3.2*sin(q+.6)];o.l=[2,-2*sin(q),-1.5*sin(q+.6)];o.p=[2-1.2*sin(q*2),-2.4*sin(q),-3*sin(q+1)];o.n=[9+2*c4,3*sin(q-.4),1*sin(q)];o.n2=[15-1.5*c4,3*sin(q-.8),1.5*sin(q)];o.c=[16-1.5*c4,-2*sin(q),2*sin(q)];
  if(manca){const b=ss(0,.08,frac(u-FA[manca]))*(1-ss(.42,.52,frac(u-FA[manca])));o.r[1]-=.24*b+.10;o.b[2]+=(PE[manca][0]>0?-7:7)*b;o.p[0]+=(manca[0]==='F'?7:0)*b;o.n[0]+=8*b;}
  return o;};
const PARA=mk({}),F=(n,x,y,z,o)=>({[n]:pe(n,x,y,z,o)});
/* ===== pisão ===== a mão direita da frente sobe acima da cabeça de quem está embaixo; aviso de 1,2 s, desce em 0,24 */
const P1=mk({r:[.16,-.40,-.12],b:[1,0,3],p:[0,0,4],n:[14,-4,0],n2:[20,-4,0],c:[22,-6,0],F:F('FD',.03,.35,.05,{a:16,d:40})}),
  P2=mk({r:[.24,-.24,-.30],b:[-5,0,5],l:[-3,0,0],p:[-5,-4,5],n:[20,-6,0],n2:[24,-6,0],c:[26,-6,0],tam:.35,F:F('FD',.18,2.55,.80,{a:-8,d:52,k:.25})}),
  P3=mk({r:[.25,-.22,-.33],b:[-6,0,5],l:[-3,0,0],p:[-6,-4,5],n:[21,-6,0],n2:[25,-6,0],c:[27,-6,0],tam:.5,F:F('FD',.18,2.68,.82,{a:-14,d:30,k:.22})}),
  P4=mk({r:[.02,-.66,.22],b:[9,0,-3],l:[4,0,0],p:[9,2,-4],n:[4,0,0],n2:[10,0,0],c:[10,0,0],F:F('FD',.24,0,1.02,{a:0,d:0,k:.45})}),
  P5=mk({r:[.02,-.76,.24],b:[10,0,-3],l:[4,0,0],p:[10,2,-4],n:[12,0,0],n2:[20,0,0],c:[20,0,0],F:F('FD',.24,0,1.02,{k:.45})}),
  P6=mk({r:[.03,-.62,.20],b:[8,0,-2],p:[8,0,-3],n:[24,0,0],n2:[30,0,0],c:[28,0,8],tam:1,F:F('FD',.24,0,1.02,{k:.45})}),
  P7=mk({r:[.16,-.44,-.02],b:[3,0,2],n:[16,0,0],n2:[20,0,0],F:F('FD',.14,.42,.52,{a:14,d:44})});
const pisa=(t0,A=PARA)=>[[t0,A],[t0+.42,P1],[t0+1.02,P2],[t0+1.24,P3],[t0+1.48,P4,'q'],[t0+1.66,P5,'b'],[t0+2.7,P6],[t0+3.5,P6],[t0+4.1,P7],[t0+4.6,PARA]];
/* ===== escuta ===== baixa o tambor até a altura de quem está na frente */
const E1=mk({r:[0,-.80,.10],b:[7,0,0],l:[4,0,0],p:[8,0,0],n:[30,0,0],n2:[34,0,0],c:[-6,0,0],tam:.25}),E2=mk({r:[0,-1.15,.26],b:[11,0,0],l:[6,0,0],p:[12,0,0],n:[40,2,0],n2:[34,3,0],c:[-26,2,10],tam:.8,F:{FE:pe('FE',.16,0,.10),FD:pe('FD',-.16,0,.14)}}),E3=mk({r:[.05,-1.18,.30],b:[11,0,0],l:[6,0,0],p:[12,3,0],n:[40,10,0],n2:[34,10,0],c:[-26,6,-14],tam:1,F:{FE:pe('FE',.16,0,.10),FD:pe('FD',-.16,0,.14)}});
/* ===== sino ===== trava: a onda entra pelo tambor e nenhuma perna solta o chão */
const S1=mk({r:[0,-.30,-.10],b:[-1,0,0],p:[-3,0,0],n:[-4,0,0],n2:[-8,0,0],c:[-12,0,0],tam:2.6}),S2=mk({r:[0,-.52,-.16],b:[2,0,0],p:[2,0,0],n:[-8,8,0],n2:[-10,10,0],c:[-14,12,14],tam:2.2}),S3=mk({r:[0,-.46,-.10],b:[2,0,0],n:[-6,-6,0],n2:[-6,-8,0],c:[0,-8,-10],tam:.6});
/* ===== fogo ===== encolhe, ergue a mão da frente e recua dois passos */
const Q1=mk({r:[.12,-.40,-.34],b:[-4,0,3],p:[-5,8,2],n:[0,20,0],n2:[2,22,0],c:[4,24,0],F:F('FD',.12,.85,-.10,{a:-10,d:50})}),Q2=mk({r:[.14,-.44,-.52],b:[-4,4,3],p:[-5,10,2],n:[2,28,0],n2:[4,28,0],c:[6,28,0],F:{...F('FD',.08,0,-.66,{}),...F('TE',0,.0,-.0,{})}}),Q3=mk({r:[-.10,-.44,-.72],b:[-2,4,-2],p:[-3,10,0],n:[4,26,0],n2:[6,26,0],c:[8,26,0],F:{...F('FD',.08,0,-.66),...F('TE',.04,.50,-.36,{a:-8,d:40})}}),Q4=mk({r:[0,-.50,-.70],b:[0,4,0],p:[0,8,0],n:[6,22,0],n2:[8,22,0],c:[6,22,0],F:{...F('FD',.08,0,-.66),...F('TE',.04,0,-.72),...F('FE',0,.30,-.26,{a:-6,d:30})}}),Q5=mk({r:[0,-.46,-.72],b:[1,3,0],p:[1,6,0],n:[4,16,0],n2:[8,16,0],c:[8,18,0],F:{...F('FD',.08,0,-.66),...F('TE',.04,0,-.72),...F('FE',0,0,-.60)}});
/* ===== tornozelo ===== o corte entra, a perna cede, ele despenca meio metro e se segura nas outras três */
const T1=mk({r:[.05,-.40,.02],b:[3,0,-1],n:[-6,6,0],n2:[-8,6,0],c:[-8,8,0],tam:1.6,F:F('FE',.03,.02,-.02,{a:12})}),T2=mk({r:[.34,-.92,.16],b:[12,0,-11],l:[4,0,-3],p:[10,0,-8],n:[-2,10,0],n2:[2,12,0],c:[4,12,-10],tam:1.2,F:{...F('FE',.22,.02,-.10,{a:46,d:-20,k:.35}),...F('FD',-.10,0,.06)}}),T3=mk({r:[.20,-.80,-.02],b:[8,0,-7],l:[3,0,-2],p:[6,0,-5],n:[14,4,0],n2:[18,6,0],c:[16,6,-6],F:{...F('FE',.16,.10,.06,{a:40,d:26,k:.4}),...F('FD',-.10,0,.06)}}),T4=mk({r:[-.14,-.56,-.06],b:[4,0,2],p:[3,0,2],n:[14,0,0],n2:[18,0,0],F:{...F('FE',.05,.30,-.05,{a:22,d:46}),...F('FD',-.10,0,.06)}});
/* ===== morte ===== as frentes cedem, depois as de trás; as pernas ficam em pé como varas de tenda e tombam devagar */
const M1=mk({r:[.06,-.56,.10],b:[7,0,-3],p:[8,0,-3],n:[-16,8,0],n2:[-14,8,0],c:[-10,10,8],tam:2.4}),M2=mk({r:[.10,-1.65,.42],b:[22,0,-5],l:[4,0,0],p:[8,0,-3],n:[-14,6,0],n2:[-8,8,0],c:[-6,8,8],tam:1.4,F:{FE:pe('FE',.55,.04,-.30,{a:38,d:-20,k:.5}),FD:pe('FD',-.42,.02,.10,{a:26,d:-10,k:.5}),TE:pe('TE',.05,0,-.05),TD:pe('TD',-.05,0,-.05)}}),
  M3=mk({r:[.12,-3.10,.62],b:[16,0,-7],l:[0,0,0],p:[-4,0,-4],n:[18,6,0],n2:[14,8,0],c:[6,10,10],tam:.4,F:{FE:pe('FE',1.25,.10,.10,{a:66,d:-30,k:.55}),FD:pe('FD',-1.05,.10,.55,{a:58,d:-26,k:.55}),TE:pe('TE',.55,.05,-.50,{a:32,d:-20,k:.5}),TD:pe('TD',-.50,.05,-.45,{a:30,d:-20,k:.5})}}),
  M4=mk({r:[.14,-4.20,.66],b:[4,2,-10],l:[0,0,0],p:[-2,0,-4],n:[10,8,0],n2:[16,14,0],c:[24,18,26],F:{FE:pe('FE',1.75,.10,.40,{a:84,d:10,k:.6}),FD:pe('FD',-1.45,.10,1.05,{a:80,d:14,k:.6}),TE:pe('TE',1.15,.10,-1.10,{a:70,d:8,k:.6}),TD:pe('TD',-1.05,.10,-1.10,{a:74,d:12,k:.6})}}),
  M5=mk({r:[.15,-4.30,.66],b:[2,2,-13],p:[-2,0,-5],n:[8,10,0],n2:[13,18,0],c:[20,22,34],F:{FE:pe('FE',2.05,.09,.55,{a:92,d:18,k:.72}),FD:pe('FD',-1.70,.09,1.35,{a:88,d:20,k:.72}),TE:pe('TE',1.40,.09,-1.45,{a:86,d:14,k:.72}),TD:pe('TD',-1.30,.09,-1.45,{a:86,d:18,k:.72})}});
/* onde cada mão bate no chão: [tempo, perna, força] para o pó, o tremor da câmera e, depois, o som */
const batidas=(Tz=T)=>NP.map(n=>[FA[n]*Tz,n,.55]);
export const MOV={
  imovel:{n:'Imóvel na névoa',dur:13,laco:1,cam:'longe',f:t=>vivo(PARA,t*2*PI/13/.9*.9,.9)},
  andar:{n:'Passo pesado',dur:T,laco:1,desloca:S,f:passo,bate:batidas()},
  escuta:{n:'Baixa e escuta',dur:9,alvo:[-.25,3.05],f:seq([[0,PARA],[1.8,E1],[3.0,E2],[4.4,E2],[5.4,E3],[6.6,E3],[7.8,E1],[9,PARA]])},
  pisa:{n:'Pisão',dur:4.9,alvo:[-.42,2.05],golpe:1.48,fases:[1.24,1.50,4.6],bate:[[1.47,'FD',1.6]],f:seq(pisa(0),.6)},
  duplo:{n:'Pisa e espera',dur:9.4,alvo:[-.42,2.05],golpe:1.48,fases:[1.24,1.50,4.6,5.84,6.10,9.2],bate:[[1.47,'FD',1.6],[6.07,'FD',1.6]],f:seq([...pisa(0),...pisa(4.6).slice(1)],.6)},
  sino:{n:'O sino o trava',dur:8,sino:[.5,2.3,4.1],alvo:[-1.5,2.6],f:t=>{const p=vivo(chave([[0,PARA],[.55,PARA],[.85,S1,'b'],[2.3,S2],[2.6,S1,'b'],[4.1,S2],[4.4,S1,'b'],[6.2,S3],[7.6,PARA]])(t),t,.4),k=ss(.55,.8,t)*(1-ss(5.2,7,t));p.r=[p.r[0]+.010*k*sin(t*47),p.r[1]+.008*k*sin(t*61),p.r[2]];p.c=[p.c[0]+1.6*k*sin(t*53),p.c[1],p.c[2]+1.6*k*sin(t*71)];return p;}},
  fogo:{n:'Recua do fogo',dur:7,alvo:[.1,2.5],tocha:1,bate:[[1.55,'FD',.5],[3.05,'TE',.5],[4.5,'FE',.5]],f:seq([[0,PARA],[.75,Q1,'b'],[1.55,Q2],[2.3,Q3],[3.05,Q4],[4.5,Q5],[7,Q5]])},
  tornozelo:{n:'Tornozelo cortado',dur:5,alvo:[1.75,1.25],fases:null,bate:[[.62,'FE',1.0]],f:seq([[0,PARA],[.28,PARA],[.42,T1,'b'],[.66,T2,'q'],[1.1,T2],[2.2,T3],[3.6,T4],[5,T4]],.8)},
  manco:{n:'Anda mancando',dur:5.2,laco:1,desloca:2.0,f:t=>passo(t,{T:5.2,S:2.0,alto:.42,manca:'FE'}),bate:batidas(5.2)},
  morte:{n:'Morte',dur:8.5,alvo:[-2.6,2.9],bate:[[1.7,'FE',1.1],[2.55,'FD',1.5],[3.2,'TE',1.8]],f:t=>vivo(chave([[0,PARA],[.5,M1,'b'],[1.25,M1],[1.75,M2,'q'],[2.05,M2],[2.6,M3,'q'],[3.2,M4,'q'],[4.4,M5,'b'],[8.5,M5]])(t),t,1-ss(1,3.4,t))},
};
