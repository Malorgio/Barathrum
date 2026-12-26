/* ---------- OGRO: O CORPO E O MOVIMENTO ----------
   Gerado por ferramentas/ogro.py a partir de previas/inimigos/ogro. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;
  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};
  const S0=(()=>{const H=Math.hypot,PI=Math.PI;
    /* relevo pela tela: altura em metros vira inclinação da normal */
    const BUMP=`vec3 bate(vec3 N,vec3 vp,float h){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,N),r2=cross(N,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(h)*r1+dFdy(h)*r2);vec3 q=abs(de)*N-g;float l=dot(q,q);return l>1e-24&&l<1e12?q*inversesqrt(l):N;}float gH=0.;`;
    /* ponto de luz inválido ou forte demais não vaza para a imagem */
    const s_fim=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','{vec3 z=gl_FragColor.rgb;float q=max(z.r,max(z.g,z.b));gl_FragColor.rgb=q>=0.&&q<1e5?z*min(1.,5./max(q,1e-3)):vec3(0.);}\n#include <dithering_fragment>');};};
    const junta=(m,cod,{fim='',uni={},topo=''}={})=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,uni);s.vertexShader=s.vertexShader.replace('attribute vec4 aC;','attribute vec4 aC;attribute vec4 aE;varying vec4 vE;').replace('vC=aC;','vC=aC;vE=aE;');
       s.fragmentShader=s.fragmentShader.replace('varying vec4 vC;','varying vec4 vC;varying vec4 vE;'+topo+BUMP).replace('cc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;',cod+'\ncc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;').replace('#include <aomap_fragment>','#include <aomap_fragment>').replace('#include <clearcoat_normal_fragment_begin>','normal=bate(normal,-vViewPosition,gH);{vec3 fw=fwidth(normal);roughnessFactor=max(roughnessFactor,min(.75,length(fw)*.55));}'+fim+'\n#include <clearcoat_normal_fragment_begin>');};s_fim(m);const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'+'+cod.length+topo.length;return m;};
    const barro=`{float ba=smoothstep(.40,.02,vB.y+(n2-.5)*.30+(n4-.5)*.16);float gr=mn(vB*160.);vec3 lm=vec3(.070,.050,.033)*(.45+.6*n4+.35*gr);cc=mix(cc,lm,ba*.88);gRu=mix(gRu,mix(.50,.95,n2),ba);gMe=mix(gMe,.0,ba);gH+=ba*(.0010*n4+.0005*gr);}`;
    return{junta};})();
  const S1=(()=>{const{junta}=S0;
    /* Superfícies do ogro: pele de gente esticada demais, com estria, veia e calo; barro nos pés; couro cru, saco, corda, madeira velha e ferro de porteira. */
    
    const lodo=`{float ba=smoothstep(.95,.05,vB.y+(n2-.5)*.7+(n4-.5)*.2);float gr=mn(vB*130.);cc=mix(cc,vec3(.050,.037,.024)*(.45+.6*n4+.4*gr),ba*.85);gRu=mix(gRu,mix(.45,.90,n2),ba);gH+=ba*(.0018*n4+.0006*gr);}`;
    /* a mesma carne no corpo e no rosto; o rosto é mais claro e mais fino: é a única parte que ainda é de homem */
    const carne=ro=>`{float fi=mn(vB*70.),po=mn(vB*190.),cl=mn(vB*2.3+1.),vv=1.-vC.y;
      vec3 es=mix(vec3(.150,.098,.070),vec3(.255,.180,.130),n2*.5+n4*.5),pa=mix(vec3(.300,.215,.165),vec3(.430,.320,.245),n4);
      cc=mix(es,pa,${ro?'.72':'smoothstep(.35,.70,cl*.6+n1*.4)*.55'});
      /* sangue parado no vão e na junta; roxo de quem carrega peso demais */
      cc=mix(cc,cc*vec3(.62,.38,.36),smoothstep(.18,.70,vv)*.80);cc=mix(cc,cc*vec3(.95,.62,.56),smoothstep(.52,.76,mn(vB*4.1+7.))*.55);
      float ve=min(abs(mn(vB*vec3(9.,4.,9.)+3.)-.5),abs(mn(vB*vec3(21.,9.,21.)+9.)-.5)*1.6),vei=smoothstep(.050,.0,ve)*smoothstep(.45,.65,n2)*${ro?'.25':'1.'};cc=mix(cc,cc*vec3(.55,.58,.66),vei*.55);gH+=vei*.0016;
      ${ro?'':`/* estria: a pele não acompanhou o osso */float lt=smoothstep(.62,.80,mn(vB*vec3(34.,6.,34.)+n2*3.))*smoothstep(.48,.66,mn(vB*1.9+4.));cc=mix(cc,vec3(.42,.28,.24),lt*.45);gH-=lt*.0012;
      /* sujeira e cicatriz velha */float su=smoothstep(.50,.72,n3*.5+n4*.3+n1*.2);cc=mix(cc,cc*vec3(.42,.38,.33),su*.70);float ci=smoothstep(.022,.0,abs(mn(vB*vec3(3.,8.,3.)+21.)-.5))*smoothstep(.60,.72,n1);cc=mix(cc,vec3(.40,.25,.22),ci*.7);gH+=ci*.0014;`}
      cc*=mix(.74,1.10,smoothstep(.25,.7,fi));gRu=mix(.42,.68,n4*.6+fi*.4);gH+=${ro?'.0003*fi+.0002*po':'.0014*fi+.0005*po+.0012*n4'};}`;
    const materias=(TX)=>{const mt=(n,o)=>material('ogro-'+n,o),pe={c:TX['couro-c'],n:TX['couro-n'],e:.34,ganho:1,sat:0,rel:.5};
      return{pele:junta(mt('pele',pe),carne(0)+lodo),rosto:junta(mt('rosto',{...pe,e:.16,rel:.15}),carne(1)),
        olho:junta(mt('olho',{...pe,rel:0}),`{vec2 q=abs(vB.x)>.0?vec2(abs(vB.x)-.0315,vB.y-3.250):vec2(0.);float r=length(q);cc=mix(vec3(.46,.40,.33),vec3(.34,.12,.09),smoothstep(.006,.014,r)*.6);cc=mix(cc,vec3(.13,.10,.055),smoothstep(.0068,.0058,r));cc=mix(cc,vec3(.004),smoothstep(.0032,.0026,r));gRu=.06;gH=0.;}`),
        couro:junta(mt('couro',{c:TX['couro-c'],n:TX['couro-n'],e:.45,ganho:.55,sat:.6,rel:1.3}),`{cc*=mix(vec3(.55,.42,.32),vec3(1.05,.86,.66),n2);cc=mix(cc,cc*.35,smoothstep(.55,.75,n4)*.6);gRu=mix(.55,.85,n4);}`+lodo),
        saco:junta(mt('saco',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.30,ganho:.55,sat:.6,rel:1.5}),`{cc*=mix(vec3(.55,.48,.38),vec3(.95,.86,.70),n2);cc=mix(cc,cc*vec3(.30,.25,.20),smoothstep(.50,.72,n4*.6+n1*.4)*.75);gRu=.95;}`+lodo),
        corda:mt('corda',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.10,ganho:.42,sat:.6,rel:1.4}),viga:mt('viga',{c:TX['viga-c'],n:TX['viga-n'],e:.75,ganho:.62,sat:.5,rel:1.5}),
        ferro:junta(mt('ferro',{c:TX['couro-c'],n:TX['couro-n'],e:.18,ganho:1,sat:0,rel:.7}),`{float fe=smoothstep(.35,.65,n4*.6+n2*.4);cc=mix(vec3(.050,.046,.043),vec3(.190,.075,.028),fe);gRu=mix(.45,.90,fe);gH+=.0010*fe*n4;}`),
        ouro:junta(mt('ouro',{c:TX['couro-c'],n:TX['couro-n'],e:.1,ganho:1,sat:0,rel:.1}),`{cc=vec3(.78,.50,.16)*(.7+.4*n4);gRu=.24;}`),
        unha:junta(mt('unha',{c:TX['couro-c'],n:TX['couro-n'],e:.1,ganho:1,sat:0,rel:.1}),`{cc=mix(vec3(.12,.085,.050),vec3(.34,.26,.16),n4);gRu=.42;}`),
        cabelo:mt('cabelo',{c:TX['couro-c'],n:TX['couro-n'],e:.1,ganho:.16,sat:.4,rel:.2})};};
    return{materias};})();
  const S2=(()=>{
    const PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos}=Math;
    /* [ombro, cotovelo, pulso] de cada braço */
    const BR={E:[[.60,2.90,.02],[.98,2.02,-.05],[1.16,1.12,.08]],D:[[-.62,2.88,.02],[-.95,2.16,-.05],[-1.06,1.44,.08]]};
    const o={bacia:[null,[0,1.74,-.10]],ventre:['bacia',[0,2.05,-.06]],peito:['ventre',[0,2.45,-.04]],nuca:['peito',[0,3.00,.22]],cabeca:['nuca',[0,3.12,.42]]};
    for(const[s,n]of[[1,'E'],[-1,'D']]){const[a,b,c]=BR[n];Object.assign(o,{['coxa'+n]:['bacia',[s*.29,1.68,-.08]],['canela'+n]:['coxa'+n,[s*.35,.92,.05]],['pe'+n]:['canela'+n,[s*.39,.17,-.08]],['bico'+n]:['pe'+n,[s*.41,.06,.17]],
      ['braco'+n]:['peito',a],['ante'+n]:['braco'+n,b],['mao'+n]:['ante'+n,c],['dedos'+n]:['mao'+n,[c[0]-s*.01,c[1]-.25,c[2]+.01]],['ponta'+n]:['dedos'+n,[c[0]-s*.02,c[1]-.37,c[2]+.01]],['polegar'+n]:['mao'+n,[c[0]-s*.03,c[1]-.09,c[2]+.10]]});}
    o.arma=['maoD',[BR.D[2][0]+.075,BR.D[2][1]-.21,BR.D[2][2]]];const OSSOS=o;
    
    /* ===== pose ===== graus. r desvio da bacia; b,v,p,n,c giros encadeados; P[E|D]={p desvio do pé, a calcanhar, g para fora, jo para onde o joelho abre};
       M[E|D]={p pulso (metros, a partir do ponto do chão sob ele), d para onde vai o eixo z da mão (no direito, o mourão), f para onde vão os dedos, c fecha 0 a 1, co cotovelo}; duas = quanto a mão esquerda segura o mourão */
    const E3=a=>eul(a[0]*G,a[1]*G,a[2]*G),VN=a=>V(...a).normalize();
    const poseK=(C,p)=>{C.zera();C.raiz=V(...OSSOS.bacia[1]).add(V(...p.r));const q=E3(p.b);C.gira('bacia',q.clone());for(const[n,k]of[['ventre','v'],['peito','p'],['nuca','n'],['cabeca','c']]){q.multiply(E3(p[k]));C.gira(n,q.clone());}
      let folga=0;for(const[s,n]of[[1,'E'],[-1,'D']]){const f=p.P[n],d=OSSOS['pe'+n][1],qa=eul(f.a*G,s*f.g*G,0),bk=V(...OSSOS['bico'+n][1]),T=bk.clone().add(V(s*f.p[0],f.p[1],f.p[2])).add(V(...d).sub(bk).applyQuaternion(qa)),o=doisOssos(C,'coxa'+n,'canela'+n,'pe'+n,T,V(s*f.jo,.1,1));folga=max(folga,o.folga);C.gira('pe'+n,qa);C.gira('bico'+n,eul(min(0,f.a)*G*.0,s*f.g*G,0));}
      const M={},orient=m=>{const d=VN(m.d),f=V(...m.f);return leva(V(0,0,1),V(0,-1,0),d,f.addScaledVector(d,-f.dot(d)).normalize());};
      for(const n of['D','E']){const m=p.M[n],s=n==='E'?1:-1;let T=V(...m.p),Q=orient(m),fe=m.c;if(n==='E'&&p.duas>0){/* pega o mourão mais adiante */const a=M.D,pe=V(OSSOS.arma[1][0]-BR.D[2][0],OSSOS.arma[1][1]-BR.D[2][1],0).applyQuaternion(a.Q).add(a.T).add(V(0,0,p.pega).applyQuaternion(a.Q)),f=V(...m.f),dd=V(0,0,1).applyQuaternion(a.Q),Qe=leva(V(0,0,1),V(0,-1,0),dd,f.addScaledVector(dd,-f.dot(dd)).normalize()),Te=pe.sub(V(-.075,-.21,0).applyQuaternion(Qe));T=T.lerp(Te,p.duas);Q=Q.slerp(Qe,p.duas);fe=mix(fe,.80,p.duas);}
        const o=doisOssos(C,'braco'+n,'ante'+n,'mao'+n,T,V(s*m.co[0],m.co[1],m.co[2]));if(!(n==='E'&&p.duas>0))folga=max(folga,o.folga);M[n]={T:o.E,Q};C.gira('mao'+n,Q);const z=k=>Q.clone().multiply(eul(0,0,-s*k*G));C.gira('dedos'+n,z(88*fe));C.gira('ponta'+n,z(165*fe));C.gira('polegar'+n,Q.clone().multiply(eul(0,s*50*fe*G,-s*40*fe*G)));}
      C.gira('arma',p.solta>0?M.D.Q.clone().slerp(E3(p.sa),p.solta):M.D.Q);C.aplica();return folga;};
    return{OSSOS,BR,poseK};})();
  const S3=(()=>{
    /* Movimentos do ogro. Metros, segundos, graus. f(t) devolve a pose inteira.
       A regra: o osso não aguenta o peso. Tudo começa devagar, a massa vem atrás do mourão e ele custa a parar. */
    const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
    const P0={p:[.06,0,0],a:0,g:12,jo:.35},ME={p:[1.12,1.02,.42],d:[-.35,0,.94],f:[0,-1,.12],c:.35,co:[.9,-.1,-.6]},
      /* mourão no ombro: a mão na frente, a madeira para trás */MD={p:[-.80,2.02,.62],d:[-.10,.66,-.74],f:[.1,.74,.66],c:1,co:[.8,-.7,-.1]},VE=['r','b','v','p','n','c'];
    const mk=o=>{const P=o.P||{},M=o.M||{};return{r:[0,-.05,0],b:[3,0,0],v:[7,0,0],p:[12,0,0],n:[-6,0,0],c:[-9,0,0],duas:0,pega:.62,solta:0,sa:[0,0,0],...o,P:{E:{...P0,...P.E},D:{...P0,...P.D}},M:{E:{...ME,...M.E},D:{...MD,...M.D}}};};
    const li=(a,b,k)=>{const v=(x,y)=>x.map((n,i)=>mix(n,y[i],k)),o={P:{},M:{},sa:v(a.sa,b.sa)};for(const n of VE)o[n]=v(a[n],b[n]);for(const n of['duas','pega','solta'])o[n]=mix(a[n],b[n],k);
      for(const n of['E','D']){const A=a.P[n],B=b.P[n],C=a.M[n],D=b.M[n];o.P[n]={p:v(A.p,B.p),a:mix(A.a,B.a,k),g:mix(A.g,B.g,k),jo:mix(A.jo,B.jo,k)};o.M[n]={p:v(C.p,D.p),d:v(C.d,D.d),f:v(C.f,D.f),c:mix(C.c,D.c,k),co:v(C.co,D.co)};}return o;};
    const JE={s:k=>k*k*(3-2*k),q:k=>k*k*k,a:k=>k*k,b:k=>1-(1-k)**3,l:k=>k},chave=K=>t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;if(i===K.length-1)return li(K[i][1],K[i][1],0);const[a,A]=K[i],[b,B,j]=K[i+1];return li(A,B,JE[j||'s'](clamp((t-a)/(b-a),0,1)));};
    const vivo=(o,t,k=1)=>{const w=sin(t*1.35);o.r=[o.r[0]+.012*k*sin(t*.6),o.r[1]+.010*k*w,o.r[2]];o.v=[o.v[0]-1.0*k*w,o.v[1],o.v[2]];o.p=[o.p[0]-1.4*k*w,o.p[1],o.p[2]];o.c=[o.c[0]+1.6*k*sin(t*1.35-.7),o.c[1],o.c[2]];return o;},seq=(K,k)=>{const f=chave(K);return t=>vivo(f(t),t,k);};
    const PARA=mk({});
    /* parado: troca o peso de perna e procura com o rosto, que é pequeno e enxerga pouco */
    const vigia=t=>{const u=t/7*2*PI,o=mk({}),k=sin(u);o.r=[.09*k,-.06-.02*abs(k),0];o.b=[3,3*k,-2.2*k];o.v=[7,2*k,1.5*k];o.p=[12,6*sin(u-.4),1.5*k];o.c=[-9+3*sin(u*2),16*sin(u-.9),4*k];o.M.E.p=[1.12-.03*k,1.02+.03*k,.42+.05*sin(u*2)];o.M.E.c=.35+.2*max(0,sin(u*2));return vivo(o,t);};
    /* andar: passo de quem pisa com a perna inteira; o ombro cai do lado que pisou */
    const TP=2.1,SP=1.5;const pe=(f,S,DU,alto)=>{const d=S*DU;if(f<DU)return{p:[.03,0,d*.5-S*f],a:mix(0,26,ss(DU-.12,DU,f)),g:12,jo:.3};const v=(f-DU)/(1-DU),e=v*v*(3-2*v);return{p:[.03+.08*sin(PI*v),alto*sin(PI*Math.pow(v,.85)),mix(-S*DU*.5,d*.5,e)],a:mix(26,-14,ss(0,.8,v))*(1-ss(.9,1,v)),g:12,jo:.4};};
    const anda=t=>{const u=t/TP,w=2*PI*u,o=mk({}),DU=.64;o.P.E=pe(frac(u),SP,DU,.20);o.P.D=pe(frac(u+.5),SP,DU,.17);const l=sin(w+.55);o.r=[.13*l,-.13+.050*cos(w*2-.5),.03*sin(w*2)];o.b=[6,6*cos(w),-4.5*l];o.v=[8,-4*cos(w),3*l];o.p=[13+1.5*cos(w*2),-7*cos(w),4*l];o.n=[-8,2*cos(w),-1.5*l];o.c=[-10-2*cos(w*2),2*cos(w),-2*l];o.M.E.p=[1.10+.05*l,.98+.05*cos(w*2),.38-.42*cos(w)];o.M.E.f=[0,-1,-.25*cos(w)];o.M.D.p=[-.80+.03*l,1.98+.04*cos(w*2-.9),.62+.05*cos(w)];o.M.D.d=[-.10,.66+.04*cos(w*2-1.2),-.74];return o;};
    /* ===== mourão de cima ===== 1,2 s de aviso: tira do ombro, junta as duas mãos, estica o corpo todo; cai em 0,44 s */
    const C1=mk({r:[-.04,-.16,-.10],b:[2,-8,2],v:[4,-6,0],p:[4,-10,0],n:[-4,6,0],c:[-6,8,0],duas:.0,P:{E:{p:[.10,0,.22]},D:{p:[.10,0,-.22],g:24}},M:{D:{p:[-.86,2.45,.55],d:[-.05,.85,-.52],f:[.1,.52,.85]},E:{p:[.40,2.0,.85],f:[-.4,.6,.7],c:.2,co:[.7,-.1,.7]}}}),
      C2=mk({r:[-.02,.0,-.16],b:[-4,-4,0],v:[-7,-3,0],p:[-10,-4,0],n:[2,4,0],c:[4,4,0],duas:1,pega:.46,P:{E:{p:[.10,0,.26]},D:{p:[.10,0,-.24],g:24,a:8}},M:{D:{p:[-.34,3.62,.10],d:[.04,.42,-.90],f:[.05,.90,.42],co:[.8,.2,.7]},E:{f:[.05,.90,.42],co:[.3,.2,1]}}}),
      C3=mk({...C2,r:[-.02,.02,-.20],b:[-6,-4,0],p:[-13,-4,0],M:{D:{p:[-.33,3.62,.0],d:[.04,.18,-.98],f:[.05,.98,.18],co:[.8,.2,.7]},E:{f:[.05,.98,.18],co:[.3,.2,1]}}}),
      C4=mk({r:[.0,-.12,.10],b:[8,0,0],v:[10,0,0],p:[12,2,0],n:[-8,0,0],c:[-6,0,0],duas:1,pega:.46,P:{E:{p:[.10,0,.30]},D:{p:[.10,0,-.24],g:24,a:14}},M:{D:{p:[-.28,2.95,1.05],d:[.03,.72,.68],f:[.0,-.68,.72],co:[.8,-.1,.2]},E:{f:[.0,-.68,.72],co:[.6,0,.8]}}}),
      C5=mk({r:[.0,-.36,.16],b:[16,0,0],v:[17,0,0],p:[20,2,0],n:[-16,0,0],c:[-14,0,0],duas:1,pega:.46,P:{E:{p:[.10,0,.34]},D:{p:[.10,0,-.24],g:24,a:22}},M:{D:{p:[-.22,1.15,1.22],d:[.03,-.38,.92],f:[.0,-.92,-.38],co:[.9,-.1,-.2]},E:{f:[.0,-.92,-.38],co:[.9,-.1,.2]}}}),
      C6=mk({...C5,r:[.0,-.44,.17],b:[18,0,0],c:[-10,0,6],M:{D:{p:[-.22,1.10,1.18],d:[.03,-.36,.93],f:[.0,-.93,-.36],co:[.9,-.1,-.2]},E:{f:[.0,-.93,-.36],co:[.9,-.1,.2]}}});
    const cima=seq([[0,PARA],[.50,C1],[1.02,C2],[1.20,C3],[1.46,C4,'a'],[1.64,C5,'l'],[1.84,C6,'b'],[2.6,C6],[3.3,C1],[3.9,PARA]],.5);
    /* ===== varre rente ===== 0,9 s: abre para a direita, agacha, e o mourão corre a dois palmos do chão */
    const V1=mk({r:[-.12,-.22,-.05],b:[8,-22,3],v:[8,-14,0],p:[12,-22,0],n:[-6,16,0],c:[-8,22,0],P:{E:{p:[.12,0,.20],g:4},D:{p:[.16,0,-.20],g:34}},M:{D:{p:[-1.45,1.45,-.10],d:[-.62,.10,-.78],f:[-.3,-.95,.1],co:[.9,-.2,-.5]},E:{p:[.55,1.30,1.05],f:[-.2,-.7,.7]}}}),
      V2=mk({...V1,r:[-.14,-.32,-.05],b:[12,-26,3],M:{D:{p:[-1.42,1.22,-.20],d:[-.66,-.12,-.74],f:[-.3,-.95,.1],co:[.9,-.2,-.5]},E:{p:[.60,1.25,1.02],f:[-.2,-.7,.7]}}}),
      V3=mk({r:[-.02,-.42,.06],b:[17,-4,0],v:[14,-2,0],p:[16,0,0],n:[-14,2,0],c:[-14,4,0],P:{E:{p:[.14,0,.24],g:14},D:{p:[.14,0,-.22],g:26,a:8}},M:{D:{p:[-.85,.98,1.00],d:[-.30,-.27,.92],f:[-.1,-.95,-.27],co:[1,0,-.3]},E:{p:[1.25,1.20,.45]}}}),
      V4=mk({r:[.12,-.38,.06],b:[14,20,-3],v:[12,16,0],p:[14,24,0],n:[-10,-12,0],c:[-12,-16,0],P:{E:{p:[.14,0,.24],g:26},D:{p:[.14,0,-.22],g:10,a:24}},M:{D:{p:[.32,1.12,1.18],d:[.92,-.22,.32],f:[0,-.97,-.22],co:[1,.2,.2]},E:{p:[1.35,1.45,-.15],f:[.2,-.9,-.3]}}}),
      V5=mk({...V4,r:[.15,-.34,.04],b:[12,25,-3],p:[13,30,0],M:{D:{p:[.52,1.30,.98],d:[.92,.02,-.18],f:[0,-1,0],co:[1,.2,.2]},E:{p:[1.35,1.50,-.30],f:[.2,-.9,-.3]}}});
    const varre=seq([[0,PARA],[.55,V1],[.90,V2],[1.14,V3,'a'],[1.36,V4,'l'],[1.62,V5,'b'],[2.15,V5],[2.95,PARA]],.5);
    /* ===== agarra e joga ===== 0,8 s: a mão comprida abre, desce e fecha; ergue, olha de perto, atira */
    const A1=mk({r:[.06,-.10,-.12],b:[2,16,-2],v:[4,12,0],p:[8,18,0],n:[-6,-14,0],c:[-8,-18,0],P:{E:{p:[.12,0,-.14],g:20},D:{p:[.10,0,.24]}},M:{E:{p:[1.45,1.85,.35],d:[-.5,.5,.7],f:[.2,-.45,.9],c:-.10}}}),
      A2=mk({...A1,r:[.06,-.16,-.12],M:{E:{p:[1.40,1.62,.45],d:[-.6,.5,.6],f:[.1,-.45,.9],c:-.18}}}),
      A3=mk({r:[.02,-.34,.26],b:[18,-6,0],v:[14,-6,0],p:[18,-12,0],n:[-14,8,0],c:[-14,8,0],P:{E:{p:[.12,0,-.14],g:20,a:16},D:{p:[.10,0,.30]}},M:{E:{p:[.38,1.24,1.66],d:[-.1,.95,.2],f:[-.25,-.2,.95],c:-.05}}}),
      A4=mk({...A3,M:{E:{p:[.34,1.24,1.64],d:[-.1,.95,.2],f:[-.3,-.2,.95],c:.62}}}),
      A5=mk({r:[.02,-.08,-.02],b:[2,-2,0],v:[2,-2,0],p:[2,-4,0],n:[4,2,0],c:[6,4,8],P:{E:{p:[.12,0,-.10],g:18},D:{p:[.10,0,.20]}},M:{E:{p:[.42,2.42,1.55],d:[-.1,.98,.0],f:[-.3,.05,.95],c:.62}}}),
      A6=mk({r:[.10,-.14,-.14],b:[-2,26,-2],v:[0,16,0],p:[0,28,0],n:[-2,-18,0],c:[-4,-20,0],P:{E:{p:[.14,0,-.16],g:30},D:{p:[.10,0,.24],a:4}},M:{E:{p:[1.75,2.55,-.10],d:[-.2,.9,.4],f:[.4,.2,-.6],c:.62}}}),
      A7=mk({r:[-.04,-.24,.20],b:[12,-22,2],v:[10,-14,0],p:[14,-26,0],n:[-8,16,0],c:[-10,18,0],P:{E:{p:[.14,0,-.16],g:20,a:28},D:{p:[.10,0,.28]}},M:{E:{p:[.10,2.15,1.80],d:[-.4,.9,.1],f:[-.4,-.1,.95],c:-.10}}});
    /* a mão passa por fora do ombro: quem ela leva não atravessa o peito */const A65=mk({r:[.03,-.18,.02],b:[4,4,0],v:[4,2,0],p:[6,2,0],n:[-4,-2,0],c:[-6,-2,0],P:{E:{p:[.14,0,-.16],g:24,a:12},D:{p:[.10,0,.26]}},M:{E:{p:[1.42,2.45,1.45],d:[-.3,.92,.2],f:[0,.05,.95],c:.62}}});
    const agarra=seq([[0,PARA],[.46,A1],[.80,A2],[.98,A3,'a'],[1.10,A4,'l'],[1.75,A5],[2.25,A5],[2.66,A6],[2.90,A65,'a'],[3.08,A7,'l'],[3.35,A7,'b'],[4.1,PARA]],.4);
    /* ===== joelho cede ===== a perna direita dobra, ele cai de quatro: o rosto fica na altura da espada */
    const JO={p:[.06,.02,-.62],a:72,g:4,jo:.25},Q0=mk({r:[-.14,-.30,.05],b:[10,-4,9],v:[8,0,-4],p:[10,4,-6],n:[-6,0,0],c:[-4,-6,-8],P:{D:{p:[.10,0,.05],g:22,jo:.9}},M:{E:{p:[1.35,1.65,.70],f:[.2,-.7,.6],c:.0},D:{p:[-1.05,1.70,.85],d:[-.25,.88,.25],f:[.1,-.25,.95]}}}),
      Q1=mk({r:[-.04,-.86,.10],b:[30,-2,3],v:[18,0,0],p:[18,0,0],n:[-18,0,0],c:[-20,0,0],P:{D:JO,E:{p:[.10,0,.30],g:14,jo:.6}},M:{E:{p:[.95,.34,1.45],d:[-1,.0,.1],f:[.1,-.1,1],c:.0},D:{p:[-.80,.36,1.20],d:[.05,-.06,1],f:[0,-1,0],co:[1,.2,-.3]}}}),
      Q2=mk({r:[0,-.92,.06],b:[38,0,0],v:[20,0,0],p:[18,0,0],n:[-22,0,0],c:[-26,0,0],P:{D:JO,E:{...JO,p:[.06,.02,-.54]}},M:{E:{p:[.92,.24,1.42],d:[-1,.0,.1],f:[.1,-.12,1],c:.0},D:{p:[-.80,.33,1.20],d:[.05,-.05,1],f:[0,-1,0],co:[1,.2,-.3]}}}),
      Q3=mk({...Q2,r:[0,-.94,.04],b:[40,0,-2],c:[-20,10,8]});
    const joelho=t=>{const o=chave([[0,PARA],[.24,Q0,'b'],[.72,Q1,'a'],[1.05,Q2],[2.0,Q3],[3.4,Q2],[4.1,Q1],[4.7,Q0],[5.4,PARA]])(t),k=ss(1,1.3,t)*(1-ss(3.3,3.6,t));o.r[1]+=.018*k*sin(t*5);o.p[0]-=2.5*k*sin(t*5);o.c[2]+=3*k*sin(t*2.6);return o;};
    const quatro=t=>{const o=li(Q2,Q3,.5+.5*sin(t*1.57));o.r[1]+=.018*sin(t*4.71);o.p[0]-=2.5*sin(t*4.71);return o;};
    const dano=t=>chave([[0,PARA],[.16,mk({r:[.06,-.10,-.14],b:[-2,10,-4],v:[2,8,0],p:[2,14,-5],n:[2,-6,0],c:[4,-14,10],P:{D:{p:[.08,0,-.12],g:18}},M:{E:{p:[1.40,1.45,.60],f:[.2,-.6,.7],c:0}}}),'b'],[.45,mk({r:[.05,-.12,-.12],b:[1,8,-3],p:[5,10,-3],c:[0,-10,6],P:{D:{p:[.08,0,-.12],g:18}},M:{E:{p:[1.34,1.35,.60],f:[.2,-.7,.6]}}})],[1.1,PARA]])(t);
    /* ===== morte ===== os joelhos vão primeiro; o mourão ainda segura um instante; depois o corpo todo */
    const MJ={p:[.08,.02,-.60],a:78,g:4,jo:.25},M1=mk({r:[0,-.88,.02],b:[4,0,2],v:[8,0,0],p:[16,0,0],n:[2,0,0],c:[4,0,6],P:{E:MJ,D:MJ},M:{E:{p:[1.05,.62,.35],c:.1},D:{p:[-.72,1.02,.80],d:[-.05,-.52,.85],f:[0,-.85,-.52]}}}),M2=mk({...M1,r:[0,-.90,.06],b:[12,0,-3],p:[22,0,-3],c:[14,6,8]}),
      M3=mk({r:[.02,-1.30,.22],b:[74,6,4],v:[10,0,0],p:[2,0,0],n:[-6,8,0],c:[-14,24,6],P:{E:{p:[.10,.05,-1.15],a:86,g:14,jo:.5},D:{p:[.10,.05,-1.05],a:86,g:14,jo:.6}},M:{E:{p:[1.10,.16,2.10],d:[-1,.05,0],f:[.2,-.03,1],c:.1},D:{p:[-1.05,.32,1.75],d:[-.30,-.04,.95],f:[0,-1,0],c:.7,co:[1,.1,0]}}}),
      M4=mk({...M3,r:[.02,-1.36,.24],b:[77,6,4],c:[-10,30,6],M:{E:{p:[1.12,.13,2.12],d:[-1,.05,0],f:[.2,-.02,1],c:.2},D:{p:[-1.05,.30,1.75],d:[-.30,-.03,.95],f:[0,-1,0],c:.45,co:[1,.1,0]}}});
    const morte=t=>{const o=chave([[0,PARA],[.35,Q0,'b'],[.85,M1,'a'],[1.60,M2],[2.35,M3,'q'],[2.55,M4,'b'],[4.4,M4]])(t),k=ss(.9,1.1,t)*(1-ss(1.6,1.8,t));o.b[2]+=1.8*k*sin(t*9);return o;};
    /* n nome; dur s; f pose; fases fim do aviso, do golpe, da volta; golpe quando acerta; alvo z do jogador */
    const MOV={vigia:{n:'Vigia',dur:7,f:vigia,laco:1},anda:{n:'Anda',dur:TP,f:anda,laco:1,v:SP/TP,bate:[[.02,'peE',.12],[1.07,'peD',.12]]},cima:{n:'Mourão de cima',dur:3.9,f:cima,fases:[1.20,1.72,3.9],golpe:1.64,alvo:3.1,bate:[[1.64,'mourao',1]]},varre:{n:'Varre rente',dur:2.95,f:varre,fases:[.90,1.45,2.95],golpe:1.17,alvo:2.9},agarra:{n:'Agarra e joga',dur:4.1,f:agarra,fases:[.80,1.12,4.1],golpe:1.02,alvo:1.95},
      joelho:{n:'Joelho cede',dur:5.4,f:joelho,alvo:3.0,bate:[[.74,'canelaD',.6],[1.05,'maoE',.4]]},quatro:{n:'De quatro',dur:4,f:quatro,laco:1,alvo:2.7},dano:{n:'Leva golpe',dur:1.1,f:dano},morte:{n:'Morte',dur:4.4,f:morte,bate:[[.85,'canelaE',.6],[2.36,'peito',1]]}};
    return{MOV,li,mk,TP,SP};})();
  V8.ogro={...S1,...S2,...S3,Corpo,material};
}
