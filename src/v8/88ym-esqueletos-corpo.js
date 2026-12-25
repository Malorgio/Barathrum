/* ---------- ESQUELETOS: OS CORPOS, O DESMONTE E O MOVIMENTO ----------
   Gerado por ferramentas/esqueletos.py a partir de previas/inimigos/esqueletos. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;
  const hs=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*974634777)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
  const vn=(x,y,s=0)=>{const X=Math.floor(x),Z=Math.floor(y),f=x-X,g=y-Z,a=f*f*(3-2*f),b=g*g*(3-2*g);return mix(mix(hs(X,Z,s),hs(X+1,Z,s),a),mix(hs(X,Z+1,s),hs(X+1,Z+1,s),a),b);};
  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};
  const S1=(()=>{const doVazio=V8.vazio.materias;
    /* Superfícies dos esqueletos: o osso, o ferro e o pano do Vazio, mas secos. Quem os cobre é terra de cova, não lodo do charco. */
    
    /* terra: sobe do pé, assenta no que olha para cima e fica nas frestas */
    const terra=(k=1,m=1)=>`{float gr=mn(vB*150.),ba=smoothstep(.44,.0,vB.y+(n2-.5)*.46+(n4-.5)*.18),ci=smoothstep(.35,.95,vBN.y)*smoothstep(.42,.66,n1*.4+n2*.4+n4*.2),q=clamp(ba*${(.85*m).toFixed(2)}+ci*${(.62*k).toFixed(2)},0.,1.);
      cc=mix(cc,mix(vec3(.105,.078,.052),vec3(.070,.047,.030),n2)*(.55+.5*n4+.35*gr),q);gMe*=1.-q;gRu=mix(gRu,.96,q);gH+=q*(.0009*n4+.0004*gr);
      float li=smoothstep(.60,.74,n1*.5+mn(vB*23.)*.5)*smoothstep(.2,.8,vBN.y)*${(.5*k).toFixed(2)};cc=mix(cc,vec3(.105,.115,.070)*(.6+.8*gr),li);gMe*=1.-li;}`;
    const materias=TX=>doVazio(TX,{pre:'esq-',lodo:terra,osso:'vec3(.52,.46,.335),vec3(.235,.165,.092)',mais:({roupa,mt,junta,lodo,eC,eN,pre})=>({
      /* cota de malha no corte da roupa: barra comida, anel que abriu, ferrugem em mancha */
      malha:junta(material(pre+'malha',{c:eC,n:eN,e:.066,ganho:1,sat:0,rel:1.9,metal:1,env:1}),`{float an=atan(vB.x,vB.z),ti=mn(vec3(an*4.5,1.7,3.))*.6+mn(vec3(an*15.,4.,1.))*.4,rz=mn(vB*vec3(14.,14.,20.)+5.);if(vB.y<.63+.20*(ti-.45)||vE.z+.07*(rz-.5)<0.)discard;
        float bu=n1*.35+n2*.42+n4*.23;if(bu>.635)discard;float fu=smoothstep(.34,.60,n1*.45+n2*.35+n4*.25),ho=smoothstep(.05,.40,lu);if(ho<.12&&bu>.56)discard;cc=mix(vec3(.010,.008,.006),mix(vec3(.21,.20,.19),vec3(.175,.078,.034),fu)*(.55+.8*lu),ho)*(.72+.55*n3);gRu=mix(.95,mix(.42,.86,fu),ho);gMe=ho*(1.-fu*.75);
        float d1=1.-abs(mn(vec3(vB.x*26.,vB.y*6.,vB.z*26.))*2.-1.);cc*=.70+.5*d1;gH+=.004*d1*d1;}`+lodo(.5,.7)),
      camisa:roupa('camisa','canhamo',{ganho:1.15,cor:[.98,.90,.74],e:.34,y0:.70,tira:.22,furo:.705,manga:.33}),
      veste:roupa('veste','linho',{ganho:.40,cor:[.95,.36,.24],e:.30,y0:.56,tira:.30,furo:.70,manga:.26}),
      habito:roupa('habito','feltro',{ganho:.42,cor:[.86,.62,.44],e:.34,y0:.20,tira:.11,furo:.80}),
      capelo:roupa('capelo','feltro',{ganho:.42,cor:[.86,.62,.44],e:.30,y0:1.30,tira:.07,furo:.86,frente:.128}),
      palha:(()=>{const m=junta(mt('palha','canhamo',{e:.10,ganho:.75,sat:.7,tinta:[1,.80,.46],rel:1.5}),`{float r=length(vB.xz-vec2(0.,.01)),an=atan(vB.x,vB.z-.01),tr=mn(vec3(an*40.,r*90.,1.)),an2=abs(fract(r/.013+an*.16)-.5)*2.,be=mn(vec3(an*3.2,2.,1.))*.6+mn(vec3(an*19.,5.,1.))*.4;if(vB.y<1.735&&r>.245-.12*smoothstep(.45,.85,be)-.02*tr)discard;if(n2*.5+n4*.5>.74)discard;
        cc*=mix(.42,1.15,an2)*(.7+.6*tr);cc=mix(cc,cc*vec3(.45,.40,.34),smoothstep(.4,.7,n2));gRu=.9;gH+=.0016*an2+.0008*tr;}`+lodo(.6,.5));m.side=2;return m;})()})});
    return{materias};})();
  const S2=(()=>{const DO_VAZIO=V8.vazio.OSSOS,poseD=V8.guarda.poseD;
    const q2=Math.SQRT1_2,PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos,exp}=Math;
    const TIPOS=['Guarda','Aldeão','Cavaleiro','Monge'],ESCALAS=[.99,.95,1.045,.98];
    const NE=11,PASSO_ELO=.082;/* corrente do monge */
    /* ossos do Vazio, mais: pano dos membros (no chão ele murcha em vez de seguir o osso solto), chapéu ou elmo, cacos do crânio */
    const PANO={pbE:['peito','bracoE'],pfE:['pbE','anteE'],pbD:['peito','bracoD'],pfD:['pbD','anteD'],pcE:['bacia','coxaE'],pjE:['pcE','canelaE'],pcD:['bacia','coxaD'],pjD:['pcD','canelaD'],pcap:['nuca','cabeca']};
    const CACOS=[[0,1.625,.105],[.050,1.715,.095],[-.052,1.708,.088],[.052,1.690,-.035],[-.050,1.680,-.040],[.004,1.772,.022]];
    const o={...DO_VAZIO};for(const n in PANO)o[n]=[PANO[n][0],DO_VAZIO[PANO[n][1]][1]];o.chapeu=['cabeca',[0,1.72,.02]];CACOS.forEach((c,i)=>o['caco'+i]=['cabeca',o.cabeca[1]]);
    const OSSOS=o,OSSOS_M={...o};for(let i=0;i<NE;i++)OSSOS_M['elo'+i]=['bacia',[0,.96,0]];
    /* ---- pose ---- a do Cavaleiro (ou a de quem segura haste), mais queixo, garra e pano. boca = [abre, entorta] */
    const mul=(a,b)=>a.clone().multiply(b);
    function poseE(C,p){(p.haste?poseD:poseC)(C,{vis:[0],...p},null);const c=C.rotDe('cabeca');C.gira('mandibula',mul(c,eul(p.boca[0]*G,p.boca[1]*G,p.boca[1]*.6*G)));C.gira('garraE',mul(C.rotDe('maoE'),new THREE.Quaternion().setFromAxisAngle(V(0,0,1),-(p.garra?.[0]??20)*G)));
      for(const n in PANO)C.gira(n,C.rotDe(PANO[n][1]).clone());C.gira('chapeu',c.clone());for(let i=0;i<6;i++)C.gira('caco'+i,c.clone());return C;}
    
    /* ---- desmonte ----
       Cada peça guarda onde estava quando o golpe pegou, cai com o peso dela até o seu lugar no monte, e na remontagem volta para a pose viva.
       Tudo é função do tempo: a prévia pode parar em qualquer instante e o jogo não simula nada. */
    const FILHO={bracoE:'anteE',anteE:'maoE',maoE:'garraE',coxaE:'canelaE',canelaE:'peE',bracoD:'anteD',anteD:'maoD',coxaD:'canelaD',canelaD:'peD'},DIR={peE:[.08,-.1,1],peD:[-.08,-.1,1],garraE:[q2,-q2,0],maoD:[-q2,-q2,0]};
    /* no monte: [x, z, altura, rumo, giro, atraso] do meio da peça. A bacia cai onde estava; o tronco tomba para a frente */
    const MONTE={bracoE:[.40,.30,.055,-.7,.4,.10],anteE:[.52,.02,.030,.5,1.2,.12],maoE:[.62,.34,.022,.9,.0,.12],garraE:[.70,.40,.018,1.4,.3,.12],bracoD:[-.42,.40,.060,.9,-.5,.10],anteD:[-.58,.16,.030,-.4,.2,.14],maoD:[-.66,.44,.022,-.8,0,.14],
      coxaE:[.24,-.16,.060,2.0,.3,.02],canelaE:[.33,-.44,.040,1.1,.8,0],peE:[.52,-.24,.035,.6,.2,0],coxaD:[-.27,-.12,.055,-1.7,.1,.03],canelaD:[-.16,-.50,.040,-2.4,.6,0],peD:[-.50,-.32,.035,-.5,-.2,0]};
    const SOLTAS={cabeca:[[0,.118,.018],[.30,.80,.080],eul(-.25,.9,1.25),.20,2.6],mandibula:[[0,-.015,.065],[.06,.92,.030],eul(.1,-.6,.05),.20,.4],chapeu:[[0,.02,.0],[-.38,.86,.075],eul(1.9,.4,.5),.16,1.5]},ARMA=[[.27,-.52,.60,.028],[.45,-.30,.05,.030],[.42,-.50,.62,.030],[0,-.62,.60,.030]];
    const SOBE=6,JUNTA=1.75;/* segundos no chão; segundos para remontar */
    /* quando cada peça volta, em fração da remontagem: pés, pernas, bacia, tronco, braços, arma, crânio */
    const VOLTA={peE:[0,.22],peD:[.03,.25],canelaE:[.06,.32],canelaD:[.09,.35],coxaE:[.14,.40],coxaD:[.16,.43],bacia:[.20,.50],lomba:[.24,.54],peito:[.26,.58],nuca:[.30,.62],bracoE:[.40,.68],bracoD:[.42,.70],anteE:[.46,.74],anteD:[.48,.76],maoE:[.52,.80],maoD:[.54,.82],garraE:[.56,.82],escudo:[.58,.86],espada:[.60,.90],cabeca:[.70,.97],mandibula:[.80,1],chapeu:[.82,1]};
    const centro=(C,n)=>{const a=V(...C.def[n][1]),f=FILHO[n];if(f)return V(...C.def[f][1]).sub(a).multiplyScalar(.5);const d=DIR[n]||[0,0,0],k=n[0]==='p'?.045:n==='garraE'?.05:.05;return V(...d).multiplyScalar(k);};
    const eixo=(C,n)=>FILHO[n]&&!DIR[n]?V(...C.def[FILHO[n]][1]).sub(V(...C.def[n][1])).normalize():V(...DIR[n]).normalize();
    /* guarda a pose de agora como começo da queda. sem = variação por indivíduo; v = empurrão [x,z] */
    const solta=(C,sem=0,v=[0,.25])=>{const S={p:{},q:{},sem,v,b:null};C.aplica();for(const n of C.nomes){S.p[n]=C.pos[n].clone();S.q[n]=C.rot[n].clone();}S.b=C.pos.bacia.clone();
      const R=(k)=>vn(sem*7.3+k*3.1,sem*2.7+k,1)-.5,E=S.E={},vira=(sem%2?-1:1),gi=R(1)*1.1,Y=eul(0,gi,0),poe=(n,c,x,z,h,q)=>{const p=V(x*vira,0,z).applyQuaternion(Y);E[n]={c:V(...c),p:V(S.b.x+p.x+v[0]*.5,h,S.b.z+p.z+v[1]*.5),q};};
      for(const n in MONTE){const[x,z,h,r,g]=MONTE[n],a=r*vira+gi+R(n.length+x*9)*.8,d=V(sin(a),n[0]==='p'?-.05:.05,cos(a)).normalize();poe(n,centro(C,n).toArray(),x+R(x*31)*.12,z+R(z*37)*.12,h,mul(new THREE.Quaternion().setFromAxisAngle(d,g),leva(eixo(C,n),V(0,0,1).addScaledVector(eixo(C,n),n[0]==='p'?0:0),d,V(0,1,0))));}
      for(const n in SOLTAS){const[c,[x,z,h],q]=SOLTAS[n];poe(n,c,x+R(x*11)*.16,z+R(z*13)*.16,h,mul(Y,q));E[n].gira=SOLTAS[n][4];}
      {const[m,x,z,h]=ARMA[C.tipo],a=(C.tipo===1?.5:-.5)*vira+gi,d=V(sin(a),0,cos(a));poe('espada',[-q2*.09,-q2*.09,m],x+(C.tipo===1?.25:0),z,h,leva(V(0,0,1),V(-q2,q2,0),d,V(0,1,0)));poe('escudo',[q2*.08,q2*.08,0],.66,-.10,.055,mul(eul(.06,gi,.05),new THREE.Quaternion().setFromUnitVectors(V(q2,q2,0),V(0,1,0))));}
      /* o tronco cai inteiro, coluna ligada: a bacia senta e o peito vai de bruços */const T=E.T={bacia:mul(Y,eul(1.15,.25*vira,.10)),lomba:mul(Y,eul(1.34,.30*vira,.04)),peito:mul(Y,eul(1.52,.38*vira,-.06)),nuca:mul(Y,eul(1.62,.5*vira,.1))};E.bac=V(S.b.x+v[0]*.3,.105,S.b.z-.10+v[1]*.3);
      /* pano dos membros: murcho, colado no chão */const m=(n,a,b)=>{const d=V(sin(a),b,cos(a)).normalize();T[n]=leva(eixo(C,PANO[n][1]),V(0,0,1),d,V(0,1,0));};m('pbE',gi+.9,-.35);m('pfE',gi+.2,-.05);m('pbD',gi-1.0,-.35);m('pfD',gi-.3,-.05);m('pcE',gi+2.5,-.12);m('pjE',gi+2.0,0);m('pcD',gi-2.4,-.12);m('pjD',gi-2.9,0);T.pcap=mul(Y,eul(1.7,.3*vira,.2));return S;};
    const gx=new THREE.Quaternion();
    /* C já está na pose viva (poseE); u = segundos desde a queda; racha = segundos desde que o crânio quebrou; volta = quando começa a remontar (Infinity: nunca) */
    const desmonta=(C,S,u,{racha=-1,volta=SOBE,junta=JUNTA}={})=>{const vivo=u>volta?(u-volta)/junta:0;if(vivo>=1)return false;C.aplica();const LP={},LQ={};for(const n of C.nomes){LP[n]=C.pos[n].clone();LQ[n]=C.rot[n].clone();}
      const treme=ss(volta-.9,volta,u)*(1-ss(0,.5,vivo)),v=n=>vivo>0?ss(...VOLTA[n],vivo):0,fim={},Q=(n,q0,q1,k)=>{const w=v(n in VOLTA?n:'peito');const q=q0.clone().slerp(q1,ss(0,1,k));return w?q.slerp(LQ[n],w):q;};
      C.livre={};
      /* tronco */{const h0=S.b.y,tq=Math.sqrt(2*max(.05,h0-.105)/9.8)*1.12,k=clamp(u/tq,0,1),y=max(.105,h0-4.9/1.25*u*u),qm=clamp((u-tq)/.2,0,1),p=V(mix(S.b.x,S.E.bac.x,ss(0,1,k)),y+.018*sin(PI*qm)*(1-qm),mix(S.b.z,S.E.bac.z,ss(0,1,k)));p.lerp(LP.bacia,v('bacia'));C.raiz=p;
        ['bacia','lomba','peito','nuca'].forEach((n,i)=>{const kk=clamp((u-.03*i)/(tq*(1.05+.13*i)),0,1);C.gira(n,Q(n,S.q[n],S.E.T[n],kk));});for(const n in PANO){const w=v(n==='pcap'?'nuca':n[1]==='b'||n[1]==='f'?'bracoE':'coxaE'),q=S.q[n].clone().slerp(S.E.T[n],ss(0,1,clamp(u/(tq*1.3),0,1)));C.gira(n,w?q.slerp(LQ[n],w):q);}}
      for(const n of[...Object.keys(MONTE),'espada','escudo','cabeca','mandibula','chapeu']){const e=S.E[n],at=(MONTE[n]||SOLTAS[n]||[])[MONTE[n]?5:3]||.08,w=v(n),t=u-at*.5;let p,q;
        if(t<0){p=S.p[n].clone();q=S.q[n].clone();p.y-=4.9*.2*u*u;}else{const c0=e.c.clone().applyQuaternion(S.q[n]).add(S.p[n]),tq=Math.sqrt(2*max(.03,c0.y-e.p.y)/9.8),k=clamp(t/tq,0,1),qm=clamp((t-tq)/.26,0,1),q3=clamp((t-tq-.26)/.15,0,1),ro=e.gira?clamp((t-tq)/(.5+.35*e.gira),0,1):qm,r=1-(1-ro)**2,xz=e.gira?.62*k+.38*r:k*.86+.14*r;
          q=S.q[n].clone().slerp(e.q,ss(0,1,k)*.86+.14*r);if(e.gira&&r<1){/* rola: gira no rumo em que anda */const d=e.p.clone().sub(c0);d.y=0;if(d.length()>.01)q.premultiply(gx.setFromAxisAngle(V(d.z,0,-d.x).normalize(),-(1-r)*e.gira*k));}
          const m=V(mix(c0.x,e.p.x,xz),max(e.p.y,c0.y-4.9*t*t)+(t>tq?(.045*sin(PI*qm)*(1-qm*.5)+.010*sin(PI*q3)*(q3<1))*(e.gira?1.3:1):0),mix(c0.z,e.p.z,xz));
          if(treme>0){m.x+=.010*treme*sin(u*47+n.length*3+e.p.x*40);m.z+=.010*treme*cos(u*41+e.p.z*50);m.y+=.008*treme*abs(sin(u*33+e.p.x*70));}p=m.sub(e.c.clone().applyQuaternion(q));}
        if(w>0){/* volta: arrasta para dentro, sobe em arco e encaixa */const a=LP[n],s=ss(0,1,w);p=V(mix(p.x,a.x,Math.sqrt(s)),mix(p.y,a.y,s*s*.35+s*.65)+.10*sin(PI*s),mix(p.z,a.z,Math.sqrt(s)));q=q.slerp(LQ[n],s);}
        C.livre[n]=p;C.gira(n,q);}
      /* a garra e o chapéu não moram na mesma peça que o pai: já saíram acima. Crânio inteiro = cacos juntos */const cq=C.rot.cabeca,cp=C.livre.cabeca;for(let i=0;i<6;i++){C.gira('caco'+i,cq.clone());if(racha>=0){const s=CACOS[i],o=C.def.cabeca[1],c=V(s[0]-o[0],s[1]-o[1],s[2]-o[2]),w=c.clone().applyQuaternion(cq),ce=V(0,.125,.02).applyQuaternion(cq),d=w.clone().sub(ce);d.y=0;const l=d.length()||1;d.multiplyScalar(1/l);const r=racha,a=clamp(r/.55,0,1),dist=(.20+.22*vn(i*5.1+S.sem,2,3))*(1-(1-a)**2),y0=cp.y+w.y,al=.014+.010*(i%3),vy=1.1+.9*vn(i*3,S.sem+1,1),y=max(al,y0+vy*r-4.9*r*r),qi=mul(eul((1+i%3)*2.1*(1-(1-a)**2),i*1.3*a,(i%2?-1:1)*1.7*(1-(1-a)**2)),cq),m=V(cp.x+w.x+d.x*dist,y,cp.z+w.z+d.z*dist);C.livre['caco'+i]=m.sub(c.applyQuaternion(qi));C.gira('caco'+i,qi);}}
      C.aplica();return true;};
    /* depois do desmonte os ossos voltam ao lugar de origem na árvore */
    const encaixa=C=>{for(const n of C.nomes){const[p,q]=C.def[n];if(!p||C.livre[n])continue;const o=C.def[p][1];C.osso[n].position.set(q[0]-o[0],q[1]-o[1],q[2]-o[2]);}};
    
    /* ---- corrente do monge ---- pontos com peso, presos na mão; vive no mundo e entra na pose como ossos livres */
    class Corrente{
      constructor(){this.P=[];this.Q=[];for(let i=0;i<=NE;i++){this.P.push(V(0,0,0));this.Q.push(V(0,0,0));}this.novo=1;this.resto=0;}
      /* mão no mundo, lâmina no mundo */
      anda(C,dt,chao=()=>0,solto=0){const M=C.g.matrixWorld,s=C.g.scale.x,l=PASSO_ELO*s,h=C.pos.espada.clone().add(V(-q2*.09,-q2*.09,.03).applyQuaternion(C.rot.espada)).applyMatrix4(M),{P,Q}=this;if(this.novo||h.distanceTo(P[0])>1.5){for(let i=0;i<=NE;i++){P[i].set(h.x,max(chao(h.x,h.z)+.03,h.y-i*l),h.z);Q[i].copy(P[i]);}this.novo=0;this.h=h.clone();}
        this.resto=min(this.resto+dt,.08);const N=Math.floor(this.resto*180);this.resto-=N/180;const h0=this.h,am=.9965;for(let k=1;k<=N;k++){const g=h0.clone().lerp(h,k/N);for(let i=1;i<=NE;i++){const p=P[i],q=Q[i],vx=(p.x-q.x)*am,vy=(p.y-q.y)*am,vz=(p.z-q.z)*am;q.copy(p);p.x+=vx;p.y+=vy-9.8/32400;p.z+=vz;}
          for(let it=0;it<14;it++){P[0].copy(g);for(let i=0;i<NE;i++){const a=P[i],b=P[i+1],d=b.clone().sub(a),L=d.length()||1e-6;if(L<l&&i)continue;const wa=i?1:0,wb=i===NE-1?.35:1,e=(L-l)/L/(wa+wb);a.addScaledVector(d,e*wa);b.addScaledVector(d,-e*wb);}
            for(let i=1;i<=NE;i++){const p=P[i],y=chao(p.x,p.z)+(i===NE?.045:.014);if(p.y<y){p.y=y;Q[i].x+=(p.x-Q[i].x)*.25;Q[i].z+=(p.z-Q[i].z)*.25;}}}}
        if(N)this.h=h;this.poe(C);}
      poe(C){const I=C.g.matrixWorld.clone().invert(),L=this.P.map(p=>p.clone().applyMatrix4(I));for(let i=0;i<NE;i++){const d=L[i+1].clone().sub(L[i]);if(d.length()<1e-5)d.set(0,-1,0);d.normalize();const r=abs(d.z)>.9?V(1,0,0):V(0,0,1);C.livre['elo'+i]=L[i];C.gira('elo'+i,leva(V(0,-1,0),V(0,0,1),d,r));}C.aplica();}
      get ponta(){return this.P[NE];}
    }
    return{TIPOS,ESCALAS,OSSOS,OSSOS_M,NE,poseE,solta,desmonta,encaixa,Corrente};})();
  const S3=(()=>{const{GUARDA,PARADO,amostra,mov,DE,passo}=KA,doCavaleiro=KA.pose,MC=KA.MOV,GE=V8.guarda.GE,daGuarda=V8.guarda.pose;
    /* Movimentos dos esqueletos. Mesma escrita do Cavaleiro: segundos, metros no corpo de 1,78 m, graus.
       Osso não pesa: sai rápido, passa do ponto e volta. Nada respira; o que mexe em quem está parado é osso batendo em osso. */
    
    const PI=Math.PI,G=PI/180,{sin,cos,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},soma=(a,b)=>a.map((v,i)=>v+(b[i]||0));
    const BOCA={boca:[4,2],garra:[22]};
    /* estalo: a cabeça corrige em saltos curtos, o queixo bate. s = semente */
    const estala=(p,t,k=1,s=0)=>{const q=Math.floor(t*2.3+s*1.7),f=(t*2.3+s*1.7)-q,h=i=>{const x=sin(i*91.7+s*13.1)*4375.5;return x-Math.floor(x)-.5;},u=ss(0,.16,f),a=mix(h(q-1),h(q),u)*k,b=mix(h(q+40),h(q+41),u)*k,ba=h(q+9)>.22?abs(sin(t*31))*(1-ss(.35,.6,f))*7*k:0;
      return{...BOCA,...p,cabeca:soma(p.cabeca,[7*b,13*a,9*b]),nuca:soma(p.nuca,[3*b,5*a,0]),peito:soma(p.peito,[1.2*a,1.5*b,1.6*a]),boca:soma(p.boca||BOCA.boca,[ba+3*abs(a),3*b]),garra:p.garra||[22+14*a]};};
    /* ===== posturas ===== */
    const CURVO={bacia:[.02,.905,-.02],rb:[7,-10,2],lomba:[8,2,-2],peito:[10,3,-3],nuca:[4,4,3],cabeca:[-8,6,6]};
    const G0={...GE,...BOCA};
    /* aldeão: forcado na altura da cintura, dentes para a frente */
    const A0={...GUARDA,...BOCA,...CURVO,bacia:[0,.875,-.03],rb:[8,-34,2],nuca:[-4,14,3],cabeca:[-10,18,6],peE:[.15,0,.25,6,0],peD:[-.16,0,-.28,-46,0],maoD:[-.27,1.00,-.20],lam:[.13,.10,.98],poloD:[-1,-.25,-.35],maoE:[.12,1.0,.30],poloE:[.8,-.7,-.1],face:[.6,.1,.6],haste:[0,.50,1]};
    const AP={...PARADO,...BOCA,...CURVO,maoD:[-.31,1.10,.20],lam:[-.03,1,.04],poloD:[-1,-.4,-.3],maoE:[.30,.88,.10],poloE:[.8,-.3,-.7],haste:[-.42,.3,0]};
    /* cavaleiro: espada longa nas costas do ombro, mão esquerda aberta à frente */
    const C0={...GUARDA,...BOCA,rb:[5,-26,1],peito:[8,4,-2],cabeca:[-6,14,4],maoE:[.26,1.12,.34],face:[.7,.1,.5]};
    const CP={...PARADO,...BOCA,...CURVO,maoD:[-.36,.90,.12],lam:[-.10,-.80,.52],maoE:[.33,.86,.10]};
    /* monge de joelhos, mãos juntas no relicário */
    const R0={...PARADO,...BOCA,bacia:[0,.475,-.10],rb:[10,0,0],lomba:[12,0,0],peito:[14,0,0],nuca:[16,0,0],cabeca:[24,0,0],peE:[.12,.06,-.50,6,66],peD:[-.12,.06,-.50,-6,66],joelhoE:[.1,-.5,0],joelhoD:[-.1,-.5,0],maoD:[-.045,.86,.27],lam:[.15,.85,.45],poloD:[-.9,-.5,-.1],maoE:[.05,.86,.27],face:[-.4,.5,.6],poloE:[.9,-.5,-.1],garra:[6]};
    const M0={...GUARDA,...BOCA,...CURVO,bacia:[0,.875,-.03],rb:[9,-18,2],cabeca:[-14,8,8],peE:[.14,0,.22,6,0],peD:[-.15,0,-.24,-40,0],maoD:[-.42,1.10,.16],lam:[-.1,.5,.85],poloD:[-.9,-.6,-.2],maoE:[.24,1.02,.36],face:[.7,.2,.6],poloE:[.9,-.6,-.1]};
    const BASE=[G0,A0,C0,M0],CALMO=[{...PARADO,...BOCA,...CURVO,maoE:[.36,.92,.12],face:[.9,.05,.4],maoD:[-.35,.88,.12],lam:[-.10,-.72,-.55]},AP,CP,R0];
    /* ===== passo ===== arrastado e manco para andar; para correr, passada curta e tronco à frente do quadril */
    const anda=(q,v,cic,sem=0)=>{const w=passo(v,cic,{apoio:.64,alt:.055,y:.885}),K=CALMO[q===3?0:q],g=q===3?M0:K;return t=>{const p=w(t),zb=v*t,c=cos(t/cic*2*PI-.62*PI),m=max(0,sin(t/cic*2*PI+.6));p.rb=soma(p.rb,[7,0,3*m]);p.lomba=soma(p.lomba,[7,0,-2*m]);p.peito=soma(p.peito,[9,0,-3]);p.nuca=soma(p.nuca,[3,0,2]);p.cabeca=soma(p.cabeca,[-8,0,6]);p.bacia=soma(p.bacia,[0,-.022*m,0]);
      for(const k of['lam','poloD','poloE','face'])p[k]=g[k];p.maoD=[g.maoD[0],g.maoD[1]+.010*c,zb+g.maoD[2]+.05*c];p.maoE=[g.maoE[0],g.maoE[1]+.008*c,zb+g.maoE[2]-.10*c];if(g.haste)p.haste=g.haste;return estala(p,t,.6,sem+q);};};
    const corre=(q,v,cic)=>{const w=passo(v,cic,{y:.865,apoio:.32,alt:.21,inc:15,bal:.2}),B=BASE[q];return t=>{const p=w(t),zb=v*t,c=cos(t/cic*2*PI-.32*PI),j=sin(t/cic*4*PI);p.lomba=soma(p.lomba,[6,0,0]);p.peito=soma(p.peito,[6,-9*c,0]);p.nuca=[-10,2*c,0];p.cabeca=[-16,2*c+5*j,6*c];p.boca=[12+9*abs(j),0];p.garra=[4];
      p.poloD=B.poloD;p.poloE=B.poloE;const G=DE(B,zb+.05);p.maoD=soma(G.maoD,[0,.022*j,.06*c]);p.lam=B.lam;p.maoE=soma(G.maoE,[0,.02*j,-.08*c]);p.face=B.face;if(B.haste)p.haste=B.haste;if(q===2){p.maoD=[-.42,.98+.03*j,zb-.12+.12*c];p.lam=[-.25,-.30,-.92];p.poloD=[-.9,.2,-.6];p.maoE=[.30,1.08,zb+.30-.16*c];}if(q===3){p.maoD=[-.44,1.02+.03*j,zb+.04+.10*c];p.maoE=[.26,1.10,zb+.38-.10*c];}return p;};};
    /* ===== golpes ===== */
    /* o corpo inteiro vira e leva o forcado: ângulo do tronco (graus, + = esquerda) e do cabo; y = altura das mãos */
    const varre=(a,b,y,o={})=>{const r=(x,z)=>[x*cos(a*G)+z*sin(a*G),-x*sin(a*G)+z*cos(a*G)],D=r(-.25,-.10+(o.f||0)),E=r(.10,.36);return{rb:[o.i||10,a*.62,o.l||0],lomba:[6,a*.18,0],peito:[8,a*.20,0],nuca:[-6,-a*.40,0],cabeca:[-10,-a*.42,6],maoD:[D[0],y,D[1]+(o.z||0)],maoE:[E[0],y,E[1]+(o.z||0)],lam:[sin(b*G),o.v||0,cos(b*G)],...o.p};};
    const LARGO=mov(A0,[[0,{}],[.34,{...varre(-52,-48,1.16,{i:4,v:.10}),bacia:[-.03,.875,-.08]}],[.70,{...varre(-86,-80,1.30,{i:0,l:-6,v:.16}),bacia:[-.05,.885,-.11],boca:[22,3],peD:[-.17,0,-.30,-66,0]}],[.80,{...varre(-90,-88,1.32,{i:0,l:-6,v:.16}),bacia:[-.05,.885,-.10],peE:[.15,.03,.30,2,-6]}],
      [.90,{...varre(-34,-52,1.14,{i:10,v:-.02,z:.10}),bacia:[0,.855,.08],peE:[.15,.02,.46,4,-4]}],[.99,{...varre(18,8,1.00,{i:15,v:-.10,z:.20}),bacia:[.02,.825,.18],peE:[.15,0,.52,8,0],peD:[-.16,0,-.26,-40,16]}],[1.08,{...varre(66,62,.92,{i:16,l:5,v:-.14,z:.20}),bacia:[.05,.82,.22],boca:[30,5]}],
      /* o cabo leva o corpo: gira além, cruza o pé e quase cai */[1.24,{...varre(98,104,.96,{i:14,l:9,v:-.08,z:.18}),bacia:[.09,.80,.24],peD:[-.02,.07,.02,10,20]}],[1.42,{...varre(104,112,.98,{i:16,l:10,v:-.10,z:.18}),bacia:[.11,.79,.26],peD:[.06,0,.24,40,0]}],[1.80,{...varre(60,66,.96,{i:14,l:2,v:-.05,z:.18}),bacia:[.05,.83,.22]}],[2.05,{bacia:[.01,.85,.20],peD:[-.08,.06,.10,-10,10]}],[2.35,{...DE(A0,.27),peE:[.15,0,.52,6,0],peD:[-.16,0,-.01,-46,0]}]]);
    const FURA=mov(A0,[[0,{}],[.45,{bacia:[-.01,.86,-.14],rb:[2,-52,0],peito:[4,-6,0],maoD:[-.27,1.04,-.42],maoE:[.12,1.05,.08],lam:[.12,.02,.99],cabeca:[-6,30,6]}],[.62,{bacia:[-.01,.86,-.16],maoD:[-.27,1.05,-.45],boca:[20,0],peE:[.15,.04,.30,4,-6]}],[.74,{bacia:[0,.80,.26],rb:[22,-16,0],lomba:[10,0,0],peito:[10,4,0],nuca:[-10,4,0],cabeca:[-16,8,4],peE:[.15,0,.74,6,0],peD:[-.16,0,-.26,-40,24],maoD:[-.20,1.10,.24],maoE:[.12,1.12,.66],lam:[.10,.06,.99]}],[.84,{bacia:[0,.79,.31],maoD:[-.18,1.10,.32]}],[1.05,{bacia:[0,.80,.28],maoD:[-.22,1.06,.16]}],[1.22,{peD:[-.16,.05,-.10,-42,10]}],[1.60,{...DE(A0,.42),peE:[.15,0,.74,6,0],peD:[-.16,0,.14,-46,0]}]]);
    /* corrente: sobe por trás, gira uma vez acima da cabeça e desce; a ponta chega depois da mão */
    const CHICOTE=mov(M0,[[0,{}],[.28,{bacia:[-.01,.88,-.08],rb:[2,-34,0],maoD:[-.52,1.40,-.10],lam:[-.5,.8,.1],poloD:[-1,-.3,-.3],peito:[2,-8,0],nuca:[0,14,0],cabeca:[-10,16,8]}],[.52,{maoD:[-.36,1.84,-.18],lam:[0,1,-.4],bacia:[-.01,.895,-.10],rb:[-4,-40,-2],lomba:[-2,-4,0],peito:[-4,-8,0],boca:[26,2]}],[.72,{maoD:[-.24,1.90,-.24],lam:[.2,.8,-.7],peE:[.14,.03,.24,6,-6]}],[.80,{maoD:[-.24,1.92,-.16],bacia:[0,.88,-.04]}],
      [.92,{bacia:[0,.84,.16],rb:[18,-8,0],lomba:[12,0,0],peito:[12,4,0],nuca:[-10,2,0],cabeca:[-14,4,4],maoD:[-.18,1.62,.52],lam:[.05,.2,1],peE:[.14,0,.50,6,0],peD:[-.15,0,-.22,-36,16]}],[1.02,{bacia:[.01,.80,.24],rb:[28,6,2],lomba:[14,2,0],maoD:[-.10,1.02,.66],lam:[.1,-.7,.7]}],[1.16,{maoD:[-.04,.82,.60],bacia:[.01,.79,.25]}],[1.50,{maoD:[-.12,.88,.48],rb:[24,2,2]}],[1.75,{peD:[-.15,.04,-.06,-36,8]}],[2.10,{...DE(M0,.26),peE:[.14,0,.50,6,0],peD:[-.15,0,.04,-40,0]}]]);
    const RODA=mov(M0,[[0,{}],[.40,{rb:[4,-52,0],peito:[4,-14,0],nuca:[-4,24,0],cabeca:[-12,30,6],maoD:[-.58,1.26,-.26],lam:[-.8,.2,-.5],poloD:[-1,-.4,-.2],bacia:[-.03,.87,-.08]}],[.80,{rb:[4,-60,-2],maoD:[-.60,1.30,-.34],boca:[24,3],peE:[.14,.03,.26,6,-4]}],[.92,{rb:[10,-6,0],peito:[8,0,0],maoD:[-.42,1.22,.42],lam:[-.2,0,1],bacia:[0,.85,.10],peE:[.14,0,.40,8,0],nuca:[-6,4,0],cabeca:[-12,6,6]}],[1.04,{rb:[14,40,2],peito:[10,14,0],maoD:[.16,1.12,.62],lam:[.9,-.1,.5],poloD:[-.6,-.8,.2],nuca:[-6,-20,0],cabeca:[-12,-16,4],bacia:[.02,.84,.13]}],[1.18,{rb:[14,58,4],maoD:[.34,1.06,.44],lam:[1,-.1,-.1]}],[1.55,{rb:[12,44,2],maoD:[.22,1.02,.42]}],[2.10,{...DE(M0,.12),peE:[.14,0,.40,8,0]}]]);
    /* interrompido na reza: a cabeça vira antes do corpo, levanta sem apoiar a mão */
    const LEVANTA=mov(R0,[[0,{}],[.5,{}],[.62,{cabeca:[2,-46,10],nuca:[4,-20,4],boca:[12,4]}],[1.15,{}],[1.35,{maoD:[-.30,.70,.24],lam:[-.2,-.2,.9],maoE:[.26,.76,.30],bacia:[0,.52,-.08],rb:[20,0,0]}],[1.60,{peE:[.14,.10,.02,6,12],joelhoE:[0,.2,.3],bacia:[0,.56,-.05],rb:[28,-6,0]}],[1.75,{peE:[.14,0,.22,6,0],joelhoE:[0,0,0]}],[2.10,{bacia:[0,.74,.0],rb:[24,-12,0],lomba:[14,0,0],peito:[14,0,0],cabeca:[-22,-6,8],peD:[-.14,.05,-.40,-24,40],joelhoD:[0,0,0],maoD:[-.38,.90,.18],maoE:[.26,.92,.34]}],[2.60,{...M0}]]);
    /* ===== reações ===== o golpe desencaixa: tudo salta e torna a sentar */
    const dano=q=>{const B=BASE[q],K=mov(B,[[0,{}],[.20,{}],[.25,{rb:soma(B.rb,[-16,24,8]),lomba:soma(B.lomba,[-14,8,6]),peito:soma(B.peito,[-16,14,10]),nuca:soma(B.nuca,[18,-18,-10]),cabeca:soma(B.cabeca,[26,-34,-18]),boca:[36,-8],garra:[-10],bacia:soma(B.bacia,[.04,.01,-.12]),maoD:soma(B.maoD,[-.12,.08,-.10]),maoE:soma(B.maoE,[.12,.08,-.10])}],[.36,{rb:soma(B.rb,[4,-8,-4]),peito:soma(B.peito,[4,-6,-5]),nuca:soma(B.nuca,[-6,8,6]),cabeca:soma(B.cabeca,[-12,16,12]),boca:[8,4],peD:soma(B.peD,[0,.05,-.16,0,8])}],[.46,{peD:soma(B.peD,[0,0,-.30,0,0]),bacia:soma(B.bacia,[0,-.02,-.20]),rb:soma(B.rb,[-3,4,2]),cabeca:soma(B.cabeca,[6,-7,-6]),boca:[18,-2]}],[.62,{rb:B.rb,cabeca:B.cabeca,nuca:B.nuca,peito:B.peito,peE:soma(B.peE,[0,.04,-.16,0,0])}],[.78,{peE:soma(B.peE,[0,0,-.28,0,0])}],[1.0,{...DE(B,-.28)}]]);return t=>amostra(K,min(t,1));};
    /* de cócoras até a guarda: é para onde os ossos voltam */
    const ergue=q=>{const B=BASE[q],K=mov(B,[[0,{bacia:[0,.50,-.06],rb:[34,-6,0],lomba:[20,0,0],peito:[20,0,0],nuca:[10,0,0],cabeca:[16,0,8],maoD:[-.34,.62,.20],maoE:[.34,.62,.26],lam:q===1?B.lam:[-.1,-.4,.9]}],[.45,{bacia:[0,.58,-.05]}],[.80,{bacia:[0,.76,-.03],rb:[20,-14,0],lomba:[12,0,0],peito:[12,0,0],cabeca:[4,6,10]}],[1,B]]);return v=>amostra(K,clamp(v,0,1));};
    const SOBE=6,JUNTA=1.75;
    const cai=q=>{const E=ergue(q),D=dano(q);return t=>t<.24?D(t+.02):E((t-.24-SOBE)/JUNTA);};
    /* aviso esticado ao que a ficha pede, sem mudar o golpe */
    const ritmo=(f,a,A,dur,k=1)=>({f:t=>f(t<A?t*a/A:a+(t-A)*k),dur:A+(dur-a)/k});
    const curta=ritmo(t=>({...BOCA,...daGuarda('curta',0,t)}),.50,.60,1.25,1.1),empurra=ritmo(t=>({...BOCA,...daGuarda('empurrao',0,t)}),.50,.55,1.35,1.05);
    const cv=(n,A,k)=>{const F=MC[n].fases,r=ritmo(t=>({...BOCA,...doCavaleiro(n,t)}),F[0],A,F.at(-1),k);return{...r,fases:F.map(f=>f<=F[0]?+(f*A/F[0]).toFixed(2):+(A+(f-F[0])/k).toFixed(2))};};
    const corte=cv('corte',.70,1),tres=cv('tres',.70,.92);
    const comum=q=>({andar:{n:'Andar',dur:1.24*4,laco:1,f:anda(q,.95,1.24),desloca:.95*1.24*4},correr:{n:'Correr',dur:.60*6,laco:1,f:corre(q,q===1?3.6:3.3,.60),desloca:(q===1?3.6:3.3)*.60*6}});
    const fim=q=>({dano:{n:'Atingido',dur:1.1,f:dano(q),golpe:.20,desloca:-.28},desmonta:{n:'Desmonta e remonta',dur:.24+SOBE+JUNTA+.9,f:cai(q),golpe:.10,cai:.24},cranio:{n:'Crânio quebrado: fica no chão',dur:5.2,f:cai(q),golpe:.10,cai:.24,racha:2.5}});
    const calma=(q,t)=>estala(CALMO[q],t,1,q);
    /* fases: [aviso até, ativo até, recuperação até] */
    const MOV=[
      {parado:{n:'De guarda onde morreu',dur:12,laco:1,f:t=>calma(0,t)},...comum(0),muro:{n:'Muro de escudos avança',dur:.95*4,laco:1,f:t=>estala({...BOCA,...daGuarda('parede',0,t)},t,.4),desloca:.9*.95*4},curta:{n:'Estocada curta',...curta,fases:[.60,.75,1.18],alvo:1.90},empurrao:{n:'Empurrão de escudo',...empurra,fases:[.55,.70,1.35],alvo:1.52},...fim(0)},
      {parado:{n:'Encostado no forcado',dur:12,laco:1,f:t=>calma(1,t)},...comum(1),largo:{n:'Golpe largo e torto',dur:2.35,f:t=>amostra(LARGO,min(t,2.35)),fases:[.80,1.10,2.35],alvo:1.95,desloca:.27},fura:{n:'Estocada de forcado',dur:1.6,f:t=>amostra(FURA,min(t,1.6)),fases:[.62,.84,1.6],alvo:2.25,desloca:.42},...fim(1)},
      {parado:{n:'Parado, espada baixa',dur:12,laco:1,f:t=>calma(2,t)},...comum(2),corte:{n:'Corte de cima, sem peso',...corte,alvo:1.62,desloca:.67},tres:{n:'Três tempos, depressa',...tres,alvo:2.30,desloca:1.45},...fim(2)},
      {parado:{n:'Na reza',dur:12,laco:1,f:t=>{const p=calma(3,t*.7),b=sin(t*2.1);return{...p,peito:soma(p.peito,[2.5*b,0,0]),cabeca:soma(p.cabeca,[3*b,0,0])};}},levanta:{n:'Interrompido na reza',dur:2.6,f:t=>amostra(LEVANTA,min(t,2.6))},...comum(3),chicote:{n:'Corrente de cima',dur:2.1,f:t=>amostra(CHICOTE,min(t,2.1)),fases:[.80,1.16,2.1],alvo:1.60,desloca:.26},roda:{n:'Corrente em volta',dur:2.1,f:t=>amostra(RODA,min(t,2.1)),fases:[.80,1.18,2.1],alvo:1.50,desloca:.12},...fim(3)}];
    const pose=(q,m,t)=>MOV[q][m].f(t);
    return{BASE,CALMO,MOV,pose,estala,SOBE,JUNTA};})();
  V8.esqueleto={...S1,...S2,...S3,Corpo,PECAS:[[-1.9,-2.9,.07,.25,-.12],[-3.5,-1.4,-.10,.7,.16],[1.5,-3.7,.02,-.15,.05],[3.7,-3.6,.22,-.4,-.05],[-2.9,-5.4,0,.1,.09],[-.35,-4.3,.05,.1,.14],[-4.4,-3.4,0,.6,-.20],[2.4,-5.8,0,-.2,.10],[-3.5,.4,0,.35,0],[.3,-2.55,0,-.2,0],[2.9,-2.2,0,0,0],[1.47,-3.22,0,.22,.03]],material};
}
