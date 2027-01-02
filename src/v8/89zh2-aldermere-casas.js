/* ---------- V8.89zh2 — ALDERMERE: AS CASAS COM DONO ----------
   01/01/2027, Felipe: "texturas dos prédios de Aldermere parecem genéricas e repetidas, construções sem personalidade".
   As 431 casas saíam de oito moldes, e todas vestiam a mesma pedra, o mesmo reboco, a mesma viga e um telhado que era foto de
   reboco tingida de azul. Aqui cada rua tem a sua gente: molde, parede, telhado, cor de porta, tabuleta e o que fica na calçada
   vêm do ofício de quem mora.
   COMO: treze fotos numa textura de camadas (assets/aldermere-casas, feita por ferramentas/aldermere-casas.py) e UM material para a
   casa inteira. O vértice diz o papel da face (parede, viga, telhado, porta); a ficha da casa diz qual foto e qual cor esse papel
   veste. Um molde vira dezenas de casas, e cada molde custa um desenho, e não dez.
   Onde vale: as vias em RUAS, abaixo; desde a tarde de 01/01, a cidade inteira. Os moldes de 89zh3 só voltam se as fotos não abrirem. */
if(V8.ALDRIO){
  const P=V8.planta,{ss,mix,clamp}=V8,hyp=Math.hypot,abs=Math.abs,max=Math.max,min=Math.min,PI=Math.PI,AC=V8.aldCasas={};
  const LW=6.8;
  /* fotos, na ordem das folhas: metros por repetição e aspereza */
  const F=['pedra','bruta','cantaria','tijolo','cal','barro','viga','tabua','ardosia','telha','telhaNova','palha','tabuleta'];
  const [PEDRA,BRUTA,CANTARIA,TIJOLO,CAL,BARRO,VIGA,TABUA,ARDOSIA,TELHA,TELHANOVA,PALHA]=F.map((_,i)=>i);
  const METRO=[2.7,2.5,2.9,1.75,3.9,3.5,1.15,1.3,3.4,2.5,1.9,2.9,1],ASP=[.92,.95,.9,.93,.9,.95,.85,.85,.80,.86,.88,1,.75];
  /* papéis da face */
  const TERREO=0,PAREDE=1,VIGAS=2,TELHADO=3,GUARNICAO=4,CHAMINE=5,PORTA=6,FERRO=7,VIDRO=8,CHAMA=9,PANO=10,PLACA=11,MADEIRA=12,BREU=13;
  /* faces que só existem se estiverem à vista: 1 porta (casa que abre traz a sua), 2 lado esquerdo, 4 lado direito, 8 fundo */
  let sem=1;const R=()=>{sem=(Math.imul(sem,1664525)+1013904223)>>>0;return sem/4294967296;},H=(a,b=0)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s);};

  /* ================= MONTADOR ================= */
  const Obra=()=>{const p=[],n=[],u=[],a=[],b=[],ix=[];let bit=0;
    const o={so(k,f){const v=bit;bit=k;f();bit=v;},
      /* face de quatro pontos. Parede e pedra leem a foto pela posição (a fiada continua de um pedaço para o outro); viga, pelo comprimento */
      f(r,A,B,C,D,q={}){let x1=B[0]-A[0],y1=B[1]-A[1],z1=B[2]-A[2],x2=D[0]-A[0],y2=D[1]-A[1],z2=D[2]-A[2];if(hyp(x1,y1,z1)<1e-5){x1=C[0]-A[0];y1=C[1]-A[1];z1=C[2]-A[2];}if(hyp(x2,y2,z2)<1e-5){x2=C[0]-A[0];y2=C[1]-A[1];z2=C[2]-A[2];}
        let nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;const l=hyp(nx,ny,nz);if(l<1e-7)return;nx/=l;ny/=l;nz/=l;const k=p.length/3,t=q.t??1,ao=Array.isArray(q.ao)?q.ao:[q.ao??1,q.ao??1,q.ao??1,q.ao??1];
        const uv=q.uv||(q.viga?(()=>{const w=hyp(x2,y2,z2),L=hyp(x1,y1,z1);return[[q.uo||0,0],[q.uo||0,L],[(q.uo||0)+w,L],[(q.uo||0)+w,0]];})():q.faz?(()=>{const w=hyp(B[0]-A[0],B[1]-A[1],B[2]-A[2]),h=hyp(x2,y2,z2);return[[q.uo||0,q.vo||0],[(q.uo||0)+w,q.vo||0],[(q.uo||0)+w,(q.vo||0)+h],[q.uo||0,(q.vo||0)+h]];})():[A,B,C,D].map(c=>abs(ny)>.75?[c[0],c[2]]:abs(nx)>abs(nz)?[c[2],c[1]]:[c[0],c[1]]));
        [A,B,C,D].forEach((c,i)=>{p.push(c[0],c[1],c[2]);n.push(nx,ny,nz);u.push(uv[i][0],uv[i][1]);a.push(r,ao[i]*255,clamp(t,0,2)*127,bit);b.push(q.lz||0);});ix.push(k,k+1,k+2,k,k+2,k+3);},
      /* caixa pelo centro; gira no eixo vertical */
      cx(r,x,y,z,hx,h,hz,q={}){const g=q.g||0,c=Math.cos(g),s=Math.sin(g),e=(i,j,k)=>[x+i*hx*c+k*hz*s,j?y+h:y,z-i*hx*s+k*hz*c];o.f(r,e(-1,0,1),e(1,0,1),e(1,1,1),e(-1,1,1),q);o.f(r,e(1,0,1),e(1,0,-1),e(1,1,-1),e(1,1,1),q);o.f(r,e(-1,0,-1),e(-1,0,1),e(-1,1,1),e(-1,1,-1),q);if(q.tras)o.f(r,e(1,0,-1),e(-1,0,-1),e(-1,1,-1),e(1,1,-1),q);if(!q.semTampa)o.f(r,e(-1,1,1),e(1,1,1),e(1,1,-1),e(-1,1,-1),q);if(q.baixo)o.f(r,e(-1,0,-1),e(1,0,-1),e(1,0,1),e(-1,0,1),{...q,ao:.35});},
      /* pau de seção w (na face) por h (para fora) */
      pau(A,B,w,h,q={}){const r=q.r??VIGAS,d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],L=hyp(...d);if(L<.02)return;d.forEach((v,i)=>d[i]=v/L);/* s: para o lado, na face; t: para fora */const N=q.n||[0,0,1];let s=[d[1]*N[2]-d[2]*N[1],d[2]*N[0]-d[0]*N[2],d[0]*N[1]-d[1]*N[0]];const ls=hyp(...s)||1;s=s.map(v=>v/ls);const t=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]],e=(p_,i,j)=>[0,1,2].map(k=>p_[k]+s[k]*i*w/2+t[k]*j*h/2);
        const uo=R()*3,g={viga:1,uo,...q,t:(q.t??1)*(.82+R()*.34)};o.f(r,e(A,1,1),e(B,1,1),e(B,-1,1),e(A,-1,1),g);if(q.chapa)return;o.f(r,e(A,1,-1),e(B,1,-1),e(B,1,1),e(A,1,1),{...g,uo:uo+.3});o.f(r,e(A,-1,1),e(B,-1,1),e(B,-1,-1),e(A,-1,-1),{...g,uo:uo+.6});if(q.solto)o.f(r,e(A,-1,-1),e(B,-1,-1),e(B,1,-1),e(A,1,-1),{...g,uo:uo+.9});},
      tubo(r,x,y,z,r0,r1,h,k,q={}){for(let i=0;i<k;i++){const a=i/k*2*PI,c=(i+1)/k*2*PI,e=(t,R_,Y)=>[x+Math.sin(t)*R_,Y,z+Math.cos(t)*R_];o.f(r,e(a,r0,y),e(c,r0,y),e(c,r1,y+h),e(a,r1,y+h),{...q,uv:[[a*r0,y],[c*r0,y],[c*r0,y+h],[a*r0,y+h]]});if(q.tampa)o.f(r,[x,y+h,z],e(a,r1,y+h),e(c,r1,y+h),[x,y+h,z],{...q});}},
      geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(Int8Array.from(n.flatMap((v,i)=>i%3===2?[v*127,0]:[v*127])),4,true));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('aP',new THREE.BufferAttribute(Uint8Array.from(a),4,false));g.setAttribute('aLz',new THREE.BufferAttribute(Uint8Array.from(b,v=>clamp(v,0,1)*255),1,true));g.setIndex(ix);g.computeBoundingSphere();return g;},tri:()=>ix.length/3};return o;};

  /* ================= PEÇAS DA CASA ================= */
  /* parede com vãos: [x0,x1,y0,y1]. Escurece sob a beira de cima e no pé */
  const parede=(o,r,x0,x1,y0,y1,z,V_=[],q={})=>{const X=[...new Set([x0,x1,...V_.flatMap(v=>[clamp(v[0],x0,x1),clamp(v[1],x0,x1)])])].sort((a,b)=>a-b),Y=[...new Set([y0,y1,...V_.flatMap(v=>[clamp(v[2],y0,y1),clamp(v[3],y0,y1)]),...(q.liso?[]:[y1-min(.5,(y1-y0)/3)])])].sort((a,b)=>a-b),ao=y=>(y>y1-.02?(q.cimaAo??.55):1)*(y<y0+.02&&y0>1?.86:1);
    for(let j=0;j<Y.length-1;j++){let i=0;while(i<X.length-1){const fura=k=>V_.some(v=>(X[k]+X[k+1])/2>v[0]&&(X[k]+X[k+1])/2<v[1]&&(Y[j]+Y[j+1])/2>v[2]&&(Y[j]+Y[j+1])/2<v[3]);if(fura(i)){i++;continue;}let k=i;while(k<X.length-1&&!fura(k))k++;if(X[k]-X[i]>.005&&Y[j+1]-Y[j]>.005)o.f(r,[X[i],Y[j],z],[X[k],Y[j],z],[X[k],Y[j+1],z],[X[i],Y[j+1],z],{t:q.t,ao:[ao(Y[j]),ao(Y[j]),ao(Y[j+1]),ao(Y[j+1])]});i=k;}}};
  const vao=(o,r,x0,x1,y0,y1,z,f,q={})=>{const g={ao:.55,...q};o.f(r,[x0,y0,z],[x0,y0,z-f],[x0,y1,z-f],[x0,y1,z],g);o.f(r,[x1,y0,z-f],[x1,y0,z],[x1,y1,z],[x1,y1,z-f],g);o.f(r,[x0,y1,z-f],[x1,y1,z-f],[x1,y1,z],[x0,y1,z],{...g,ao:.35});o.f(r,[x0,y0,z],[x1,y0,z],[x1,y0,z-f],[x0,y0,z-f],{...g,ao:.8});};
  /* janela: chumbo, caixilho, peitoril e, se pedir, folhas de madeira. tipo: 0 comum, 1 arco de pedra, 2 tear (faixa de vidro) */
  const janela=(o,J,z,perto)=>{const{x0,x1,y0,y1,pe=0,fo=0,tipo=0,lz=0}=J;if(!perto){o.f(VIDRO,[x0,y0,z+.015],[x1,y0,z+.015],[x1,y1,z+.015],[x0,y1,z+.015],{lz});const g={chapa:1};o.pau([x0-.06,y0-.05,z+.03],[x1+.06,y0-.05,z+.03],.13,.04,g);o.pau([x0-.06,y1+.05,z+.03],[x1+.06,y1+.05,z+.03],.13,.04,g);if(fo)for(const s of[-1,1]){const a=s<0?x0-.08-(x1-x0)/2:x1+.08;o.f(PORTA,[a,y0,z+.04],[a+(x1-x0)/2,y0,z+.04],[a+(x1-x0)/2,y1,z+.04],[a,y1,z+.04]);}return;}
    const f=.15;vao(o,tipo===1?GUARNICAO:VIGAS,x0,x1,y0,y1,z,f);o.f(VIDRO,[x0,y0,z-f],[x1,y0,z-f],[x1,y1,z-f],[x0,y1,z-f],{lz,ao:.8});
    const r=tipo===1?GUARNICAO:VIGAS,w=tipo===1?.17:.12;
    if(tipo===1){/* arco quebrado de cantaria por cima do vidro reto */const m=(x0+x1)/2,ar=(x1-x0)*.62,n=5,pt=(s,t)=>[m+s*(x1-x0)/2*(1-t*t*.999),y1-ar+ar*Math.sin(t*PI/2)];for(const s of[-1,1])for(let i=0;i<n;i++){const A=pt(s,i/n),B=pt(s,(i+1)/n);const q=[[A[0],A[1],z-.02],[A[0],y1,z-.02],[B[0],y1,z-.02],[B[0],B[1],z-.02]];s<0?o.f(r,q[3],q[2],q[1],q[0]):o.f(r,...q);o.pau([A[0]+s*.04,A[1]+.03,z],[B[0]+s*.04,B[1]+.03,z],.15,.16,{r,faz:1,viga:0});}
      for(const s of[-1,1])o.pau([s<0?x0-.07:x1+.07,y0-.05,z],[s<0?x0-.07:x1+.07,y1-ar+.04,z],w,.14,{r});o.cx(r,m,y0-.16,z+.03,(x1-x0)/2+.2,.15,.13,{t:1.05});}
    else{for(const s of[-1,1])o.pau([s<0?x0-.05:x1+.05,y0-.08,z],[s<0?x0-.05:x1+.05,y1+.08,z],w,.16);o.pau([x0-.14,y1+.07,z+.02],[x1+.14,y1+.07,z+.02],.15,.2);o.cx(VIGAS,(x0+x1)/2,y0-.13,z+.05,(x1-x0)/2+.16,.09,.13,{t:.95});}
    const nx=tipo===2?max(2,Math.round((x1-x0)/.5)):x1-x0>.9?2:1;for(let i=1;i<nx;i++){const x=mix(x0,x1,i/nx);o.pau([x,y0,z-f+.03],[x,y1,z-f+.03],.06,.07);}if(y1-y0>1)o.pau([x0,y0+(y1-y0)*.66,z-f+.03],[x1,y0+(y1-y0)*.66,z-f+.03],.055,.07);
    if(fo)for(const s of[-1,1]){const L=(x1-x0)/2,ab=.10+R()*.22,xa=s<0?x0-.12:x1+.12,xb=xa+s*L*Math.cos(ab),zb=z+.07+L*Math.sin(ab),q=(x,y,Z)=>[x,y,Z],A=[xa,z+.07],B=[xb,zb];const a=s<0?B:A,b=s<0?A:B;o.f(PORTA,q(a[0],y0,a[1]),q(b[0],y0,b[1]),q(b[0],y1,b[1]),q(a[0],y1,a[1]),{uv:[[0,y0],[L,y0],[L,y1],[0,y1]]});o.f(PORTA,q(b[0],y0,b[1]-.045),q(a[0],y0,a[1]-.045),q(a[0],y1,a[1]-.045),q(b[0],y1,b[1]-.045),{ao:.5});o.f(PORTA,q(B[0],y0,B[1]-.045),q(B[0],y0,B[1]),q(B[0],y1,B[1]),q(B[0],y1,B[1]-.045),{t:.8});for(const k of[.2,.8]){const y=mix(y0,y1,k);o.f(FERRO,q(a[0],y-.025,a[1]+.008),q(b[0],y-.025,b[1]+.008),q(b[0],y+.025,b[1]+.008),q(a[0],y+.025,a[1]+.008));}}
    if(pe)for(const s of[-1,1])o.pau([(x0+x1)/2+s*(x1-x0)*.36,y0-.14,z+.13],[(x0+x1)/2+s*(x1-x0)*.36,y0-.5,z+.02],.09,.1);};
  /* desenho do madeiramento num painel: cada rua tem o seu */
  const PAINEL={
    xis:(p,x0,x1,y0,y1)=>{p(x0,y0,x1,y1,.15);p(x1,y0,x0,y1,.15);},
    desce:(p,x0,x1,y0,y1,s)=>{const m=(x1-x0)*.72;s?p(x0,y1,min(x1,x0+m),y0,.17):p(x1,y1,max(x0,x1-m),y0,.17);},
    espinha:(p,x0,x1,y0,y1,s)=>{const n=4,w=x1-x0;for(let i=0;i<n;i++){const a=mix(y0,y1,i/n),b=min(y1,a+w*.55);s?p(x0,a,x1,b,.11):p(x1,a,x0,b,.11);}},
    juntos:(p,x0,x1,y0,y1)=>{const n=max(1,Math.round((x1-x0)/.42)-1);for(let i=1;i<=n;i++){const x=mix(x0,x1,i/(n+1));p(x,y0,x,y1,.14);}},
    losango:(p,x0,x1,y0,y1)=>{const m=(x0+x1)/2,h=(y0+y1)/2;p(x0,h,m,y1,.13);p(m,y1,x1,h,.13);p(x1,h,m,y0,.13);p(m,y0,x0,h,.13);},
    curvo:(p,x0,x1,y0,y1,s)=>{const n=4;let a=null;for(let i=0;i<=n;i++){const t=i/n,x=s?mix(x0,x1,1-(1-t)**2):mix(x1,x0,1-(1-t)**2),y=mix(y0,y1,t*t*.25+t*.75);if(a)p(a[0],a[1],x,y,.16);a=[x,y];}},
    quadro:(p,x0,x1,y0,y1)=>{p(x0,(y0+y1)/2,x1,(y0+y1)/2,.13);},nada:()=>{}};

  /* ================= O MOLDE =================
     m: an andares · empena 1 frente em ponta, 2 ponta cortada, 3 degraus de tijolo, 0 beiral na frente · bal quanto cada andar avança ·
     pai painel do madeiramento (ou 0: parede lisa) · terreo loja | oficina | portao | casa · topo tear | guincho | '' · incl inclinação do telhado · fd fundo */
  const molde=(m,perto)=>{sem=m.s;const o=Obra(),w=LW/2,d=(m.fd||10)/2,h0=3.2,hp=2.75,pz=d,cal=PAREDE,topo=h0+hp*(m.an-1);
    const px=-w/2-.05,pw=.62,ph=2.25,V_=[[px-pw,px+pw,0,ph]];
    /* ---- térreo ---- */
    const jx0=.35,jx1=w-.5;let vj=null;const T=m.terreo;
    if(T==='loja')vj=[jx0-.1,jx1+.05,.92,2.45];else if(T==='oficina')vj=[.1,w-.35,-.02,2.6];else if(T==='portao')vj=[.05,w-.28,-.02,2.72];else if(T==='arco')vj=[jx0+.15,jx1-.15,1.0,2.5];else if(T==='casa')vj=[jx0+.45,jx1-.35,1.05,2.2];
    const rt=m.tabuaTerreo?PAREDE:TERREO;if(vj)V_.push(vj);parede(o,rt,-w,w,-1.6,h0,pz,V_,{cimaAo:m.bal?.42:.8});
    /* porta */o.so(1,()=>{const f=.22;if(perto)vao(o,TERREO,px-pw,px+pw,0,ph,pz,f);o.f(PORTA,[px-pw,0,pz-(perto?f:0)+.01],[px+pw,0,pz-(perto?f:0)+.01],[px+pw,ph,pz-(perto?f:0)+.01],[px-pw,ph,pz-(perto?f:0)+.01],{ao:[.7,.7,.9,.9]});if(perto){for(const y of[.45,1.75])o.f(FERRO,[px-pw,y-.04,pz-f+.02],[px+pw*.55,y-.02,pz-f+.02],[px+pw*.55,y+.02,pz-f+.02],[px-pw,y+.04,pz-f+.02]);o.cx(FERRO,px+.42,1.05,pz-f+.03,.035,.14,.03);}});
    if(perto){if(m.portaPedra){/* ombreira de cantaria com verga em ponta */for(const s of[-1,1])o.cx(GUARNICAO,px+s*(pw+.13),0,pz+.02,.15,ph+.02,.09);o.cx(GUARNICAO,px,ph,pz+.03,pw+.32,.3,.1,{t:1.05});o.cx(GUARNICAO,px,ph+.3,pz+.02,pw*.55,.12,.08);}
      else{for(const s of[-1,1])o.pau([px+s*(pw+.08),0,pz],[px+s*(pw+.08),ph+.12,pz],.19,.2);o.pau([px-pw-.24,ph+.11,pz+.02],[px+pw+.24,ph+.11,pz+.02],.24,.25);}
      o.cx(GUARNICAO,px,-.5,pz+.26,pw+.22,.50,.3,{t:.62});if(m.degrau)o.cx(GUARNICAO,px,-.65,pz+.55,pw+.42,.48,.34,{t:.58});}
    else if(!m.portaPedra)o.pau([px-pw-.15,ph+.1,pz+.03],[px+pw+.15,ph+.1,pz+.03],.2,.04,{chapa:1});
    const lc=m.terreo;
    if(lc==='loja'){const[a,b,y0,y1]=vj,f=.2;o.f(BREU,[a,y0,pz-f],[b,y0,pz-f],[b,y1,pz-f],[a,y1,pz-f]);o.f(VIDRO,[a,y0+.02,pz-(perto?f-.02:-.01)],[b,y0+.02,pz-(perto?f-.02:-.01)],[b,y1,pz-(perto?f-.02:-.01)],[a,y1,pz-(perto?f-.02:-.01)],{lz:.3,ao:.8});
      if(perto){vao(o,VIGAS,a,b,y0,y1,pz,f);for(const s of[a-.06,b+.06])o.pau([s,y0-.1,pz],[s,y1+.1,pz],.15,.18);o.pau([a-.2,y1+.1,pz+.02],[b+.2,y1+.1,pz+.02],.2,.24);for(let k=1;k<4;k++){const x=mix(a,b,k/4);o.pau([x,y0,pz-f+.05],[x,y1,pz-f+.05],.06,.07);}
        /* balcão: a folha de baixo desce e vira mesa; a de cima sobe e vira toldo de tábua */o.cx(PORTA,(a+b)/2,y0-.07,pz+.36,(b-a)/2+.04,.06,.36,{baixo:1});for(const s of[-1,1])o.pau([(a+b)/2+s*(b-a)*.38,y0-.08,pz+.62],[(a+b)/2+s*(b-a)*.38,y0-.72,pz+.02],.07,.08);
        const tz=pz+1.0,ty=y1+.02;o.f(PORTA,[a-.1,ty,tz],[b+.1,ty,tz],[b+.1,y1+.42,pz+.02],[a-.1,y1+.42,pz+.02],{uv:[[0,0],[b-a+.2,0],[b-a+.2,1.1],[0,1.1]]});o.f(PORTA,[b+.1,ty-.05,tz],[a-.1,ty-.05,tz],[a-.1,y1+.37,pz+.02],[b+.1,y1+.37,pz+.02],{ao:.4});o.f(PORTA,[a-.1,ty-.05,tz],[b+.1,ty-.05,tz],[b+.1,ty,tz],[a-.1,ty,tz],{t:.8});for(const x of[a,b])o.pau([x,y1-.45,pz+.03],[x,ty-.04,tz-.12],.05,.06,{solto:1});}
      else o.f(PORTA,[a-.1,y1+.02,pz+.95],[b+.1,y1+.02,pz+.95],[b+.1,y1+.42,pz+.02],[a-.1,y1+.42,pz+.02]);}
    else if(lc==='oficina'||lc==='portao'){const[a,b,y0,y1]=vj,f=perto?.2:-.01,m2=(a+b)/2;const pv=(x0,x1,z0,z1)=>o.f(PORTA,[x0,y0,z0],[x1,y0,z1],[x1,y1,z1],[x0,y1,z0],{uv:[[0,y0],[x1-x0,y0],[x1-x0,y1],[0,y1]],ao:[.65,.65,1,1]});
      if(lc==='portao')o.f(BREU,[a,y0,pz-f],[b,y0,pz-f],[b,y1,pz-f],[a,y1,pz-f]);else{/* fundo da oficina: tábua tisnada, prateleira com potes e ferramenta no gancho */o.f(MADEIRA,[a,y0,pz-f],[b,y0,pz-f],[b,y1,pz-f],[a,y1,pz-f],{t:.42,ao:[.3,.3,.15,.15]});if(perto){for(const y of[1.28,1.82]){o.cx(MADEIRA,(m2+b)/2-.1,y,pz-f+.06,(b-m2)/2,.035,.07,{t:.6,ao:.6});for(let k=0;k<6;k++){const hh=.12+R()*.16;if(R()<.8)o.cx(R()<.4?MADEIRA:PANO,mix(m2-.05,b-.3,k/5),y+.035,pz-f+.07,.05+R()*.04,hh,.05,{t:.55,ao:.6});}}for(let k=0;k<4;k++){const x=m2+.1+k*.28;o.cx(FERRO,x,2.12,pz-f+.03,.018,.32,.015,{ao:.7});o.cx(k%2?FERRO:VIGAS,x,2.37,pz-f+.035,.07,.07,.02,{ao:.7});}}}if(perto)vao(o,rt,a,b,y0,y1,pz,.2);
      if(lc==='portao'){pv(a+.02,m2-.015,pz-f+.03,pz-f+.03);pv(m2+.015,b-.02,pz-f+.03,pz-f+.03);if(perto)for(const[q0,q1]of[[a+.04,m2-.04],[m2+.04,b-.04]]){for(const y of[.35,1.3,2.35])o.cx(FERRO,(q0+q1)/2,y,pz-f+.035,(q1-q0)/2,.07,.012,{semTampa:1});o.pau([q0+.06,.38,pz-f+.06],[q1-.06,2.38,pz-f+.06],.12,.05,{r:PORTA});}}
      else if(perto){/* oficina: uma folha aberta contra a parede, a outra pela metade; o fundo é escuro */pv(a+.02,m2-.2,pz-f+.04,pz-f+.04);o.cx(MADEIRA,(m2+b)/2,0,pz-.06,(b-m2)/2,.95,.05,{t:.9});}
      if(perto){for(const s of[a-.1,b+.1])o.pau([s,y0,pz],[s,y1+.12,pz],.22,.24);o.pau([a-.3,y1+.13,pz+.02],[b+.3,y1+.13,pz+.02],.28,.28);for(const s of[-1,1]){const x=s<0?a:b;o.pau([x,y1-.55,pz+.01],[x-s*.5,y1,pz+.01],.14,.18);}}}
    else if(vj)janela(o,{x0:vj[0],x1:vj[1],y0:vj[2],y1:vj[3],tipo:lc==='arco'?1:0,fo:lc==='casa'&&m.folhas?1:0},pz,perto);
    /* socos e cunhais */
    if(perto&&m.cunhal)for(const s of[-1,1])for(let y=-.4,k=0;y<(m.an>1&&!m.pai&&!m.tabua?topo:h0)-.25;y+=.42,k++)o.cx(GUARNICAO,s*(w-(k%2?.2:.13)+.01),y,pz+(y>h0?m.bal*(Math.floor((y-h0)/hp)+1):0),k%2?.2:.13,.38,.035,{t:.92+R()*.2});
    if(perto&&m.soco)o.cx(GUARNICAO,0,-.9,pz+.03,w,1.12,.07,{t:.85});
    /* ---- andares ---- */
    let z=d;const Z=[d];for(let a=1;a<m.an;a++){const y0=h0+hp*(a-1),y1=y0+hp,zv=z,ult=a===m.an-1;z+=a===1||m.bal?m.bal:0;Z.push(z);const tear=m.topo==='tear'&&ult,guin=m.topo==='guincho',gal=m.topo==='galeria'&&ult;
      const vg=m.vaos||3,cw=LW/vg,JJ=[];if(tear)JJ.push({x0:-w+.35,x1:w-.35,y0:y0+.85,y1:y0+2.05,tipo:2,lz:.35});
      else if(guin){JJ.push({x0:-.72,x1:.72,y0:y0+.12,y1:y0+2.2,carga:1});if(m.an>2||!ult)for(const s of[-1,1])JJ.push({x0:s*w*.68-.34,x1:s*w*.68+.34,y0:y0+1.05,y1:y0+1.95});}
      else if(!gal)for(let k=0;k<vg;k++){if(m.cega&&(k+a)%3===m.cega-1)continue;const xc=-w+(k+.5)*cw,jw=min(m.jl||.46,cw*.3);JJ.push({x0:xc-jw,x1:xc+jw,y0:y0+(m.jy||.95),y1:y0+(m.jy||.95)+(m.jh||1.2),tipo:m.arcos?1:0,fo:m.folhas&&cw>2&&(k+a)%2?1:0,pe:m.pe,k,lz:H(k+a*3,m.s)<.5?.3:0});}
      const pf=m.tabua&&(m.tabua===1||ult)?MADEIRA:cal;
      if(z>zv)o.f(MADEIRA,[-w,y0,zv],[w,y0,zv],[w,y0,z],[-w,y0,z],{t:.6,ao:.3});
      if(gal){/* varanda de secar: aberta, com mastros */parede(o,pf,-w,w,y0,y0+.95,z);o.f(BREU,[-w,y0+.95,z-.35],[w,y0+.95,z-.35],[w,y1,z-.35],[-w,y1,z-.35]);if(perto)for(const s of[-1,1])o.f(MADEIRA,[s*w*(s<0?1:1),y0+.95,s<0?z:z-.35],[s*w,y0+.95,s<0?z-.35:z],[s*w,y1,s<0?z-.35:z],[s*w,y1,s<0?z:z-.35],{ao:.4});}
      else parede(o,pf,-w,w,y0,y1,z,perto?JJ.map(j=>[j.x0,j.x1,j.y0,j.y1]):[]);
      for(const j of JJ)if(j.carga){const f=perto?.14:-.015;if(perto)vao(o,VIGAS,j.x0,j.x1,j.y0,j.y1,z,f);o.f(PORTA,[j.x0,j.y0,z-f],[0-.01,j.y0,z-f],[0-.01,j.y1,z-f],[j.x0,j.y1,z-f]);o.f(PORTA,[.01,j.y0,z-f],[j.x1,j.y0,z-f],[j.x1,j.y1,z-f],[.01,j.y1,z-f]);if(perto){for(const s of[-1,1]){o.pau([s*.8,j.y0-.1,z],[s*.8,j.y1+.1,z],.16,.18);for(const y of[.4,1.7])o.f(FERRO,[s<0?j.x0:.1,j.y0+y,z-f+.01],[s<0?-.1:j.x1,j.y0+y,z-f+.01],[s<0?-.1:j.x1,j.y0+y+.06,z-f+.01],[s<0?j.x0:.1,j.y0+y+.06,z-f+.01]);}o.pau([-.95,j.y1+.1,z+.02],[.95,j.y1+.1,z+.02],.2,.22);o.cx(MADEIRA,0,j.y0-.1,z+.22,.9,.07,.24,{baixo:1});}}else janela(o,j,z,perto);
      /* madeiramento */
      if(m.pai&&pf===cal||gal){const e=.05,lon={chapa:!perto},pv=(x0_,ya,x1_,yb,l)=>{const q=perto?{}:{chapa:1};o.pau([x0_+(perto?(R()-.5)*.03:0),ya,z+e*.4],[x1_+(perto?(R()-.5)*.03:0),yb,z+e*.4],l,perto?.12:.05,q);};
        pv(-w,y0+.13,w,y0+.13,.28);if(!gal||1)pv(-w,y1-.1,w,y1-.1,.2);
        const n=gal?4:vg;for(let k=0;k<=n;k++){const x=clamp(-w+k*LW/n,-w+.11,w-.11);pv(x,y0+.1,x,y1,.22);}
        if(gal){pv(-w,y0+.95,w,y0+.95,.16);if(perto)for(let k=0;k<4;k++)PAINEL.xis(pv,-w+k*LW/4+.12,-w+(k+1)*LW/4-.12,y0+.28,y0+.88);}
        else if(tear){if(perto||1)for(let k=0;k<5;k++)PAINEL[perto?m.pai:'nada'](pv,-w+k*LW/5+.06,-w+(k+1)*LW/5-.06,y0+.27,y0+.72,k%2);}
        else for(let k=0;k<vg;k++){const x0=-w+k*cw+.11,x1=x0+cw-.22,j=JJ.find(q=>q.k===k);if(!j){if(!guin)PAINEL[m.pai](pv,x0,x1,y0+.27,y1-.2,k%2);continue;}if(!perto)continue;PAINEL[m.pai==='espinha'?'desce':m.pai](pv,x0,x1,y0+.27,j.y0-.15,k%2);pv(x0,j.y0-.14,x1,j.y0-.14,.13);pv(x0,j.y1+.1,x1,j.y1+.1,.13);}
        if(perto&&m.bal)for(let k=0;k<7;k++){const x=mix(-w+.18,w-.18,k/6);o.cx(VIGAS,x,y0-.2,(zv+z)/2+.03,.085,.2,m.bal/2+.1,{t:.8,baixo:1});}
        if(perto&&m.bal&&a===1)for(const x of[-w+.14,px+pw+.32,w-.14]){/* mão-francesa curva */const A=[x,y0-.85,zv+.05],B=[x,y0-.35,zv+.16],C=[x,y0-.1,z+.0];o.pau(A,B,.15,.16,{n:[0,.5,1]});o.pau(B,C,.15,.16,{n:[0,-1,1]});}}
      else if(perto&&(m.faixa))o.cx(GUARNICAO,0,y0-.06,z+.02,w,.17,.07,{t:1.02});
      if(!m.pai&&pf===MADEIRA){for(const s of[-1,1])o.pau([s*(w-.08),y0,z+.01],[s*(w-.08),y1,z+.01],.2,.1,{chapa:!perto});o.pau([-w,y0+.06,z+.02],[w,y0+.06,z+.02],.2,.12,{chapa:!perto});}
      /* janela saliente (oriel) */
      if(m.oriel&&a===m.oriel){const x=w*.42,q=.95,f=.62,ya=y0+.35,yb=y1-.12;if(perto||1){for(const[A,B]of[[[x-q,z],[x-q*.62,z+f]],[[x-q*.62,z+f],[x+q*.62,z+f]],[[x+q*.62,z+f],[x+q,z]]]){const L=hyp(B[0]-A[0],B[1]-A[1]),nn=[(B[1]-A[1])/L*-1,0,(B[0]-A[0])/L],e=(t,y,k=0)=>[mix(A[0],B[0],t)+nn[0]*-k,y,mix(A[1],B[1],t)+nn[2]*k];o.f(cal,e(0,ya),e(1,ya),e(1,ya+.6),e(0,ya+.6));o.f(VIDRO,e(0,ya+.6),e(1,ya+.6),e(1,yb),e(0,yb),{lz:.35});if(perto){for(const t of[0,1])o.pau(e(t,ya),e(t,yb),.13,.13,{solto:1});o.pau(e(.5,ya+.6),e(.5,yb),.05,.06);for(const y of[ya+.02,ya+.6,yb])o.pau(e(0,y),e(1,y),.14,.15,{n:[nn[0]*-1,0,nn[2]]});}}
          const g=[[x-q,z],[x-q*.62,z+f],[x+q*.62,z+f],[x+q,z]];for(let k=0;k<3;k++){const A=g[k],B=g[k+1];o.f(TELHADO,[A[0]+(k?0:-.1),yb+.02,A[1]+(k?.1:0)],[B[0]+(k<2?0:.1),yb+.02,B[1]+(k<2?.1:0)],[x,yb+.62,z],[x,yb+.62,z],{faz:1});o.f(MADEIRA,[B[0],ya,B[1]],[A[0],ya,A[1]],[x,ya-.75,z],[x,ya-.75,z],{ao:.5});}}}}
    /* ---- lados e fundo ---- */
    const perfil=[[-1.6,h0,d,rt],...Z.slice(1).map((zz,i)=>[h0+hp*i,h0+hp*(i+1),zz,m.tabua&&(m.tabua===1||i===m.an-2)?MADEIRA:cal])];
    for(const[y0,y1,zf,r]of perfil){const q={ao:[1,1,.9,.9]};o.f(r,[w,y0,zf],[w,y0,-d],[w,y1,-d],[w,y1,zf],q);o.f(r,[-w,y0,-d],[-w,y0,zf],[-w,y1,zf],[-w,y1,-d],q);o.f(r,[w,y0,-d],[-w,y0,-d],[-w,y1,-d],[w,y1,-d],q);
      if(y0>0)for(const s of[-1,1])o.so(s<0?2:4,()=>{/* o lado que dá para a rua ou para o beco tem viga, cinta e fresta */const N=[s,0,0],x=s*(w+.01),g={n:N,chapa:!perto};if(r===cal&&m.pai){o.pau([x,y0+.13,zf],[x,y0+.13,-d],.26,.12,g);for(let k=0;k<=4;k++){const zz=mix(zf-.1,-d+.1,k/4);o.pau([x,y0,zz],[x,y1,zz],.2,.12,g);}if(perto)for(const k of[0,3]){const a=mix(zf-.1,-d+.1,k/4),b=mix(zf-.1,-d+.1,(k+1)/4);o.pau([x,k?y0+.2:y1,a],[x,k?y1:y0+.2,b],.16,.11,g);}}
        for(const zz of[zf*.42,-d*.45]){if(H(y0+zz*3,m.s)<.35)continue;const a=zz-.32,b=zz+.32,ya=y0+1.05,yb=y0+1.95;s>0?o.f(VIDRO,[x+.01,ya,b],[x+.01,ya,a],[x+.01,yb,a],[x+.01,yb,b]):o.f(VIDRO,[x-.01,ya,a],[x-.01,ya,b],[x-.01,yb,b],[x-.01,yb,a]);if(perto){for(const c of[a-.05,b+.05])o.pau([x,ya-.1,c],[x,yb+.1,c],.12,.16,{n:N});for(const y of[ya-.06,yb+.06])o.pau([x,y,a-.12],[x,y,b+.12],.13,.18,{n:N});}}});
      if(y0>0)o.so(8,()=>{const cp={n:[0,0,-1],chapa:!perto};for(const x of[-w*.45,w*.5]){const ya=y0+1,yb=y0+1.9;o.f(VIDRO,[x+.34,ya,-d-.015],[x-.34,ya,-d-.015],[x-.34,yb,-d-.015],[x+.34,yb,-d-.015]);for(const y of[ya-.06,yb+.06])o.pau([x+.42,y,-d-.01],[x-.42,y,-d-.01],.13,.14,cp);}if(m.pai&&r===cal)o.pau([-w,y0+.12,-d],[w,y0+.12,-d],.24,.1,cp);if(m.pai&&r===cal)for(let k=0;k<=3;k++){const x=mix(-w+.1,w-.1,k/3);o.pau([x,y0,-d],[x,y1,-d],.2,.1,cp);}});}
    if(m.ponte){/* soalho e escoras: por baixo passa o rio */o.f(MADEIRA,[-w,-1.6,-d],[w,-1.6,-d],[w,-1.6,d],[-w,-1.6,d],{ao:.4});for(const x of perto?[-w+.2,0,w-.2]:[0]){o.pau([x,-3.6,d-2.1],[x,-1.62,-d+.25],.24,.24,{n:[1,0,0],solto:1});}o.pau([-w,-1.5,-d-.04],[w,-1.5,-d-.04],.3,.16,{n:[0,0,-1]});}
    /* ---- telhado: com espessura, cumeeira que cede no meio e beira gasta ---- */
    const ye=topo,b=m.beira??.38,g=perto?6:2,cede=m.cede??.16,esp=m.palha?.32:.12,sag=t=>-cede*Math.sin(PI*clamp(t,0,1)),faz=(A,B,C,D,t0,t1,L,q={})=>{/* A,B beira; C,D cumeeira; t0..t1 ao longo */o.f(TELHADO,A,B,C,D,{uv:[[t0*L,0],[t1*L,0],[t1*L,q.vt],[t0*L,q.vt]],ao:[.95,.95,1,1],...q});};
    const chamY=m.ch===0?0:1;let cume;
    if(m.empena===0){const dt=(z+d)/2,zc=(z-d)/2,hr=dt*(m.incl||1.15);cume=ye+hr;const L=LW+.24,vt=hyp(dt+b,hr+b*(m.incl||1.15));
      for(const s of[-1,1]){const x=s*w;const A=[x,ye,z],B=[x,ye,-d],C=[x,cume-.02,zc];s>0?o.f(cal,A,B,C,C):o.f(cal,B,A,C,C);if(m.pai)o.so(s<0?2:4,()=>{const N=[s,0,0],g={n:N,chapa:!perto};o.pau([s*(w+.01),ye+.1,z],[s*(w+.01),ye+.1,-d],.24,.12,g);o.pau([s*(w+.01),ye,zc],[s*(w+.01),cume-.2,zc],.2,.12,g);for(const k of[-1,1])o.pau([s*(w+.01),ye+.15,zc+k*dt*.55],[s*(w+.01),cume-hr*.42,zc+k*.05],.16,.11,g);});
        for(let i=0;i<g;i++){const t0=i/g,t1=(i+1)/g,xa=mix(-w-.12,w+.12,t0),xb=mix(-w-.12,w+.12,t1),Z_=zc+s*(dt+b),yb=ye-b*(m.incl||1.15),ta=sag(t0),tb=sag(t1);const A=[xa,yb+ta*.35,Z_],B=[xb,yb+tb*.35,Z_],C=[xb,cume+tb+esp,zc],D=[xa,cume+ta+esp,zc];s>0?faz(A,B,C,D,t0,t1,L,{vt}):faz(B,A,D,C,1-t1,1-t0,L,{vt});
          const e=esp,Ab=[A[0],A[1]-e,A[2]-s*.05],Bb=[B[0],B[1]-e,B[2]-s*.05];s>0?o.f(m.palha?TELHADO:VIGAS,Ab,Bb,B,A,{ao:.7,viga:!m.palha}):o.f(m.palha?TELHADO:VIGAS,Bb,Ab,A,B,{ao:.7,viga:!m.palha});/* forro do beiral */const zi=s>0?z-.02:-d+.02;s>0?o.f(MADEIRA,[xa,ye,zi],[xb,ye,zi],Bb,Ab,{ao:.35,t:.7}):o.f(MADEIRA,[xb,ye,zi],[xa,ye,zi],Ab,Bb,{ao:.35,t:.7});}}
      /* tábua de empena e cumeeira */for(const s of[-1,1])for(const k of[-1,1]){const x=s*(w+.13),A=[x,ye-b*(m.incl||1.15)-esp*.4,zc+k*(dt+b)],B=[x,cume+esp*.4,zc];if(perto)o.pau(A,B,.26,.06,{n:[s,0,0]});}
      if(perto)for(let i=0;i<g;i++){const t0=i/g,t1=(i+1)/g;o.pau([mix(-w-.16,w+.16,t0),cume+sag(t0)+esp+.02,zc],[mix(-w-.16,w+.16,t1),cume+sag(t1)+esp+.02,zc],.34,.16,{r:m.palha?TELHADO:GUARNICAO,n:[0,1,0],t:.8});}
      /* águas-furtadas */for(const x of m.furtada||[]){const iz=m.incl||1.15,q=m.topo==='guincho'?.85:.66,y0=ye+.35,zf=zc+dt-.35/iz-.05,h=m.topo==='guincho'?1.75:1.2,zt=zf-(h+.9)/iz-.2,J={x0:x-q+.2,x1:x+q-.2,y0:y0+.18,y1:y0+h-.05,lz:.3};parede(o,cal,x-q,x+q,y0-.3,y0+h,zf,perto?[[J.x0,J.x1,J.y0,J.y1]]:[],{liso:1,cimaAo:.7});
        if(m.topo==='guincho'){const f=perto?.1:-.02;o.f(PORTA,[J.x0,J.y0,zf-f],[J.x1,J.y0,zf-f],[J.x1,J.y1,zf-f],[J.x0,J.y1,zf-f]);}else janela(o,J,zf,perto);
        o.f(cal,[x-q,y0+h,zf],[x+q,y0+h,zf],[x,y0+h+q*1.15,zf],[x,y0+h+q*1.15,zf]);for(const s of[-1,1]){const a=[x+s*q,y0-.3,zf],c=[x+s*q,y0-.3,zt],e=[x+s*q,y0+h,zt],f_=[x+s*q,y0+h,zf];s>0?o.f(cal,a,c,e,f_):o.f(cal,c,a,f_,e);const A=[x+s*(q+.2),y0+h-.22,zf+.26],B=[x+s*(q+.2),y0+h-.22,zt-.3],C=[x,y0+h+q*1.15+.1,zt-.9],D=[x,y0+h+q*1.15+.1,zf+.26],v=hyp(q+.2,q*1.15+.3);const uv=[[0,0],[2,0],[2,v],[0,v]];s>0?o.f(TELHADO,A,B,C,D,{uv}):o.f(TELHADO,B,A,D,C,{uv});if(perto)o.pau([x+s*(q+.2),y0+h-.28,zf+.25],[x,y0+h+q*1.15+.04,zf+.25],.17,.06);if(perto)o.pau([x+s*(q-.05),y0-.2,zf+.01],[x+s*(q-.05),y0+h,zf+.01],.14,.1);}
        if(m.topo==='guincho'&&perto)guincho(o,x,y0+h+.28,zf,y0-.2-h0*.9);}}
    else{const incl=m.incl||1.7,hr=w*incl,ap=ye+hr;cume=ap;const L=z+d+.7,vt=hyp(w+b,hr+b*incl),corte=m.empena===2?.42:0,zA=z+(m.empena===3?-.12:.42),yc=ap-hr*corte,xc=w*corte;
      const fura=[];if(m.topo==='guincho')fura.push([-.6,.6,ye+.25,ye+2.05]);else if(hr>3.4)fura.push([-.42,.42,ye+.8,ye+1.9]);
      /* a ponta: faixas, para caber o vão */const larg=y=>w*(1-(y-ye)/hr),fai=(z_,dir,Hs)=>{const Y=[ye,...new Set((dir>0&&perto?Hs:[]).flatMap(v=>[v[2],v[3]])),yc].sort((a,b_)=>a-b_);for(let i=0;i<Y.length-1;i++){const y0=Y[i],y1=Y[i+1];if(y1-y0<.01)continue;const a=larg(y0),c=larg(y1),v=dir>0&&perto?Hs.find(q=>(y0+y1)/2>q[2]&&(y0+y1)/2<q[3]):0,ao=[1,1,.75,.75],F_=(x0,x1,x2,x3)=>dir>0?o.f(r_,[x0,y0,z_],[x1,y0,z_],[x2,y1,z_],[x3,y1,z_],{ao}):o.f(r_,[x1,y0,z_],[x0,y0,z_],[x3,y1,z_],[x2,y1,z_],{ao});if(v){F_(-a,v[0],v[0],-c);F_(v[1],a,c,v[1]);}else F_(-a,a,c,-c);}},r_=m.tabua?MADEIRA:cal;
      fai(z,1,fura);fai(-d,-1,[]);
      for(const v of fura){if(m.topo==='guincho'){const f=perto?.12:-.02;if(perto)vao(o,VIGAS,...v,z,f);o.f(PORTA,[v[0],v[2],z-f],[v[1],v[2],z-f],[v[1],v[3],z-f],[v[0],v[3],z-f]);if(perto){for(const s of[-1,1])o.pau([s*.68,v[2]-.1,z],[s*.68,v[3]+.1,z],.15,.17);o.pau([-.85,v[3]+.1,z+.01],[.85,v[3]+.1,z+.01],.18,.2);}}else janela(o,{x0:v[0],x1:v[1],y0:v[2],y1:v[3],tipo:m.arcos||m.empena===3?1:0,lz:.3},z,perto);}
      if(m.pai){const pv=(x0,y0,x1,y1,l)=>o.pau([x0,y0,z+.02],[x1,y1,z+.02],l,perto?.12:.05,{chapa:!perto});pv(-w,ye+.12,w,ye+.12,.26);const ym=ye+hr*.5,lm=larg(ym);pv(-lm,ym+(fura.length?.35:0),lm,ym+(fura.length?.35:0),.18);if(perto){if(!fura.length)pv(0,ye,0,ap-.3,.2);for(const s of[-1,1]){pv(s*w*.5,ye+.1,s*w*.5,ye+hr*.48,.17);pv(s*w*.92,ye+.2,s*w*.52,ye+hr*.40,.15);if(m.pai!=='juntos')pv(s*.52,ye+.2,s*w*.47,ye+hr*.44,.14);else pv(s*w*.72,ye+.1,s*w*.72,ye+hr*.26,.14);}}}
      for(const s of[-1,1]){for(let i=0;i<g;i++){const t0=i/g,t1=(i+1)/g,za=mix(zA,-d-.3,t0),zb=mix(zA,-d-.3,t1),X=s*(w+b),yb=ye-b*incl,ta=sag(t0),tb=sag(t1),A=[X,yb+ta*.3,za],B=[X,yb+tb*.3,zb];let C=[0,ap+tb+esp,zb],D=[0,ap+ta+esp,za],uv=null;
            if(corte){const f=(t)=>t<.5?0:1;/* ponta cortada: a água lateral para no corte */if(i===0){D=[s*xc,yc+esp,za];C=[0,ap+tb+esp,zb];}if(i===g-1){C=[s*xc,yc+esp,zb];D=i?[0,ap+ta+esp,za]:D;}uv=[[t0*L,0],[t1*L,0],[t1*L,i===g-1?vt*(1-corte):vt],[t0*L,i===0?vt*(1-corte):vt]];}
            s>0?faz(A,B,C,D,t0,t1,L,{vt,...(uv?{uv}:{})}):faz(B,A,D,C,1-t1,1-t0,L,{vt,...(uv?{uv:[uv[1],uv[0],uv[3],uv[2]]}:{})});
            const Ab=[X-s*.05,A[1]-esp,za],Bb=[X-s*.05,B[1]-esp,zb];s>0?o.f(m.palha?TELHADO:VIGAS,Ab,Bb,B,A,{ao:.7,viga:!m.palha}):o.f(m.palha?TELHADO:VIGAS,Bb,Ab,A,B,{ao:.7,viga:!m.palha});if(perto)s>0?o.f(MADEIRA,[w-.02,ye,za],[w-.02,ye,zb],Bb,Ab,{ao:.35,t:.7}):o.f(MADEIRA,[-w+.02,ye,zb],[-w+.02,ye,za],Ab,Bb,{ao:.35,t:.7});}
          if(corte){const za=zA,zi=mix(zA,-d-.3,1/g),zo=-d-.3,zj=mix(zA,-d-.3,1-1/g);if(s>0){const v=hyp(ap-yc,zA-zi);o.f(TELHADO,[-xc,yc+esp,za],[xc,yc+esp,za],[0,ap+sag(1/g)+esp,zi],[0,ap+sag(1/g)+esp,zi],{uv:[[0,0],[2*xc,0],[xc,v],[xc,v]]});o.f(TELHADO,[xc,yc+esp,zo],[-xc,yc+esp,zo],[0,ap+sag(1-1/g)+esp,zj],[0,ap+sag(1-1/g)+esp,zj],{uv:[[0,0],[2*xc,0],[xc,v],[xc,v]]});}}
          /* por baixo da beira da frente */if(m.empena!==3){const A=[s*(w+b),ye-b*incl,zA],B=[s*(w+b),ye-b*incl,z],C=[s*xc,yc,z],D=[s*xc,yc,zA];s>0?o.f(MADEIRA,B,A,D,C,{ao:.35,t:.7}):o.f(MADEIRA,A,B,C,D,{ao:.35,t:.7});if(perto||1)o.pau([s*(w+b),ye-b*incl-esp*.1,zA],[s*xc,yc+esp*.3,zA],.27,.07,{chapa:!perto});}
          if(perto)o.so(s<0?2:4,()=>{for(let k=0;k<7;k++){const zz=mix(z-.2,-d+.2,k/6);o.pau([s*(w-.05),ye+.02,zz],[s*(w+b-.04),ye-b*incl+.02,zz],.1,.12,{n:[s*.5,-1,0]});}});}
      if(perto&&m.empena===1&&m.pendural){o.pau([0,ap-1.15,zA-.02],[0,ap+.5,zA-.02],.14,.12,{solto:1});o.pau([-w*.28,ap-hr*.26,zA-.02],[w*.28,ap-hr*.26,zA-.02],.14,.1,{solto:1});}
      if(m.empena===3){/* degraus de tijolo acima do telhado, com capa de cantaria */const n=6,E=.34;for(let i=0;i<n;i++){const y0=ye+hr*i/n-.1,y1=ye+hr*(i+1)/n+.42,xa=w*(1-i/n)+.06,xb=i===n-1?0:w*(1-(i+1)/n)+.06;for(const s of[-1,1]){if(xa-xb<.02)continue;const c=s*(xa+xb)/2,hw=(xa-xb)/2;/* só a parte que passa do telhado */o.cx(cal,c,y0,z-E/2,hw,y1-y0,E/2+.005,{tras:1,semTampa:1});if(perto||i===n-1)o.cx(GUARNICAO,c,y1,z-E/2,hw+.06,.1,E/2+.07,{tras:perto});else o.f(GUARNICAO,[c-hw,y1,z],[c+hw,y1,z],[c+hw,y1,z-E],[c-hw,y1,z-E]);}}}
      if(perto&&m.empena!==3||perto)for(let i=corte?1:0;i<(corte?g-1:g);i++){const t0=i/g,t1=(i+1)/g;o.pau([0,ap+sag(t0)+esp+.03,mix(zA-.02,-d-.3,t0)],[0,ap+sag(t1)+esp+.03,mix(zA-.02,-d-.3,t1)],.32,.16,{r:m.palha?TELHADO:GUARNICAO,n:[0,1,0],t:.8});}
      if(m.topo==='guincho'&&perto)guincho(o,0,ye+2.55,z,h0+.3);}
    /* chaminé */if(m.ch!==0){const c=m.ch||{},x=(c.x??.62)*w,zz=(c.z??-.45)*d,cw=c.w||.42,cd=c.d||.36,base=c.frente?-.6:ye-.3,alt=(c.h||1.1)+(c.frente||m.empena===0?cume:mix(cume,ye,.45))-base+.25;if(c.frente){o.cx(CHAMINE,x,-1,d+.16,cw*1.7,3.2,.34,{baixo:0});for(const s of[-1,1]);o.f(CHAMINE,[x-cw*1.7,2.2,d+.5],[x+cw*1.7,2.2,d+.5],[x+cw,3.1,d+.42],[x-cw,3.1,d+.42]);o.cx(CHAMINE,x,2.2,d+.1,cw,alt-2.8,.32);}else o.cx(CHAMINE,x,base,zz,cw,alt,cd,{tras:1});const yt=c.frente?alt-.6:base+alt,z2=c.frente?d+.1:zz,cd2=c.frente?.32:cd;if(perto){o.cx(CHAMINE,x,yt-.5,z2,cw+.07,.14,cd2+.07,{tras:1,baixo:1});o.cx(GUARNICAO,x,yt-.02,z2,cw+.1,.1,cd2+.1,{tras:1,baixo:1});for(const s of cw>.5?[-1,0,1]:[-.5,.5])o.tubo(CHAMINE,x+s*cw*.62,yt+.06,z2,.13,.10,.42,6,{t:1.1});o.f(BREU,[x-cw*.8,yt+.085,z2+cd2*.8],[x+cw*.8,yt+.085,z2+cd2*.8],[x+cw*.8,yt+.085,z2-cd2*.8],[x-cw*.8,yt+.085,z2-cd2*.8]);}}
    /* lampião da porta */if(perto&&!m.semLuz){const x=px+pw+.36,y=2.45;o.pau([x,y,pz],[x,y+.02,pz+.5],.04,.04,{r:FERRO,n:[0,1,0]});o.pau([x,y-.35,pz+.02],[x,y,pz+.36],.03,.03,{r:FERRO,n:[1,0,0]});o.cx(FERRO,x,y-.09,pz+.5,.12,.05,.12,{baixo:1,tras:1});o.cx(CHAMA,x,y-.36,pz+.5,.035,.15,.035,{tras:1,lz:1});for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.cx(FERRO,x+i*.095,y-.44,pz+.5+j*.095,.012,.36,.012,{semTampa:1,tras:1});o.cx(FERRO,x,y-.47,pz+.5,.11,.035,.11,{baixo:1,tras:1});}
    const geo=o.geo();geo.userData={tri:o.tri(),z,d,topo:ye,cume};return geo;};
  /* braço de carga: viga, roldana, corda e um fardo suspenso */
  const guincho=(o,x,y,z,yb)=>{o.pau([x,y,z-.3],[x,y+.03,z+1.15],.17,.2,{n:[1,0,0],solto:1});o.pau([x,y-.62,z+.02],[x,y-.06,z+.68],.12,.13,{n:[1,0,0],solto:1});o.tubo(FERRO,x,y-.2,z+1.0,.09,.09,.12,6);o.cx(MADEIRA,x,yb+1.0,z+1.0,.012,y-yb-1.1,.012,{semTampa:1,tras:1,t:1.5});o.cx(PANO,x,yb+.25,z+1.0,.30,.62,.26,{tras:1,baixo:1,t:.9});for(const s of[-1,1])o.pau([x+s*.3,yb+.85,z+1.0],[x,yb+1.05,z+1.0],.02,.02,{r:MADEIRA,t:1.4,solto:1});};

  /* ================= OS MOLDES ================= */
  const MO={
    mercador:{an:4,empena:3,bal:0,pai:0,terreo:'loja',arcos:1,vaos:3,jh:1.45,jy:.75,faixa:1,portaPedra:1,cunhal:1,degrau:1,ch:{x:.55,z:-.5},s:11,cede:.05},
    frontao:{an:4,empena:1,bal:.36,pai:'curvo',terreo:'loja',vaos:3,oriel:1,pendural:1,incl:1.85,s:23,pe:1},
    juntos:{an:3,empena:1,bal:.4,pai:'juntos',terreo:'loja',vaos:2,jl:.72,pendural:1,incl:2.0,s:31,pe:1},
    sobrado:{an:3,empena:0,bal:.34,pai:'xis',terreo:'loja',vaos:3,folhas:1,furtada:[-1.6,1.6],s:43,cega:2},
    longo:{an:3,empena:0,bal:.3,pai:'espinha',terreo:'casa',vaos:4,folhas:0,cega:3,furtada:[0],incl:1.3,s:51,ch:{x:-.1,z:-.1,w:.66,h:1.2}},
    tear:{an:3,empena:0,bal:.34,pai:'losango',terreo:'casa',topo:'tear',vaos:3,folhas:1,s:59,ch:{x:-.7}},
    varanda:{an:3,empena:0,bal:.38,pai:'desce',terreo:'oficina',topo:'galeria',vaos:3,incl:.95,s:67,ch:{x:.7,z:-.2,w:.5,h:1.4}},
    pedra:{an:3,empena:2,bal:0,pai:0,terreo:'arco',arcos:1,vaos:2,jl:.42,jh:1.35,cunhal:1,portaPedra:1,faixa:1,degrau:1,incl:1.55,s:73,soco:1},
    armazem:{an:3,empena:1,bal:0,pai:0,tabua:1,terreo:'portao',topo:'guincho',vaos:3,incl:1.45,s:83,ch:0,beira:.5},
    armazem2:{an:3,empena:0,bal:0,pai:0,tabua:2,terreo:'portao',topo:'guincho',vaos:3,furtada:[0],s:89,ch:0,incl:1.05,cunhal:1},
    forno:{an:3,empena:1,bal:.3,pai:'quadro',terreo:'loja',vaos:3,incl:1.5,folhas:1,s:97,ch:{x:.05,z:.1,w:.8,d:.5,h:1.7}},
    barco:{an:2,empena:1,bal:0,pai:0,tabua:1,terreo:'oficina',vaos:2,incl:1.35,s:103,beira:.55,ch:{x:.6}},
    baixa:{an:2,empena:0,bal:.28,pai:'desce',terreo:'casa',vaos:3,cega:1,folhas:1,palha:1,beira:.62,incl:1.35,cede:.28,s:109,ch:{x:-.62,z:0,w:.5}},
    tosca:{an:2,empena:2,bal:.3,pai:'xis',terreo:'loja',vaos:2,folhas:1,beira:.5,incl:1.6,cede:.22,s:127},
    alta:{an:4,empena:0,bal:.26,pai:'quadro',terreo:'loja',vaos:4,folhas:0,cega:3,furtada:[-1.7,1.7],incl:1.25,s:131,ch:{x:.3,z:-.2,w:.6,h:1.2}},
    /* pedra da ilha: gente da igreja */
    capelo:{an:2,empena:1,bal:0,pai:0,terreo:'arco',arcos:1,vaos:2,jl:.4,jh:1.4,cunhal:1,portaPedra:1,faixa:1,incl:1.95,soco:1,s:149,ch:{x:.6,z:-.1,h:1.3}},
    solar:{an:4,empena:0,bal:0,pai:0,terreo:'arco',arcos:1,vaos:3,jl:.42,jh:1.5,jy:.75,cunhal:1,portaPedra:1,faixa:1,degrau:1,furtada:[-1.5,1.5],incl:1.35,soco:1,s:151},
    escriba:{an:3,empena:2,bal:.28,pai:'juntos',terreo:'arco',vaos:3,jl:.62,jh:1.55,jy:.72,arcos:0,portaPedra:1,degrau:1,incl:1.7,s:157},
    /* gente do muro e do poente */
    colmo:{an:2,empena:2,bal:0,pai:'curvo',terreo:'casa',vaos:2,folhas:1,palha:1,beira:.7,incl:1.45,cede:.34,s:163,ch:{x:-.55,z:.05,w:.5,h:1.5}},
    roca:{an:3,empena:1,bal:.32,pai:'desce',terreo:'casa',vaos:2,folhas:1,palha:1,beira:.6,incl:1.6,cede:.26,s:167,ch:{x:.5,z:-.2,w:.5}},
    curtidor:{an:4,empena:1,bal:.22,pai:'xis',tabua:2,terreo:'oficina',vaos:3,incl:1.5,s:173,beira:.5,ch:{x:-.5}},
    /* as casas da ponte: rasas, com o fundo escorado sobre a água */
    ponteA:{an:2,empena:1,bal:.3,pai:'xis',terreo:'loja',vaos:2,folhas:1,incl:1.55,fd:4.4,ponte:1,pendural:1,s:179,ch:{x:.6,z:-.2,w:.32,d:.28}},
    ponteB:{an:2,empena:0,bal:.3,pai:'juntos',terreo:'loja',vaos:3,cega:2,incl:1.35,fd:4.4,ponte:1,furtada:[0],s:181,ch:{x:-.6,z:0,w:.32,d:.28}},
    ponteC:{an:2,empena:2,bal:.3,pai:'curvo',terreo:'loja',vaos:2,jl:.6,incl:1.45,fd:4.4,ponte:1,s:191,ch:{x:.5,z:-.3,w:.32,d:.28}},
    torrinha:{an:4,empena:2,bal:.34,pai:'espinha',terreo:'casa',vaos:2,jl:.6,folhas:1,oriel:2,incl:1.8,s:139}
  };
  const KM=Object.keys(MO);

  /* ================= PEÇAS DE OFÍCIO: cada uma é um molde à parte, presa à fachada =================
     y 0 é a soleira, z 0 é a parede da frente; x 0 o meio da casa */
  const PC={
    placa(o){const z=.78,y=2.72;o.pau([0,y+.46,.02],[0,y+.5,1.18],.05,.05,{r:FERRO,n:[1,0,0],solto:1});o.pau([0,y+.05,.02],[0,y+.46,.52],.035,.035,{r:FERRO,n:[1,0,0],solto:1});for(const k of[z-.26,z+.26])o.cx(FERRO,0,y+.36,k,.012,.12,.012,{tras:1,semTampa:1});const q=.37,e=.035,uv=[[0,0],[1,0],[1,1],[0,1]];o.f(PLACA,[e,y-.36,z+q],[e,y-.36,z-q],[e,y+.38,z-q],[e,y+.38,z+q],{uv});o.f(PLACA,[-e,y-.36,z-q],[-e,y-.36,z+q],[-e,y+.38,z+q],[-e,y+.38,z-q],{uv});o.f(MADEIRA,[-e,y-.36,z+q],[e,y-.36,z+q],[e,y+.38,z+q],[-e,y+.38,z+q]);o.f(MADEIRA,[e,y-.36,z-q],[-e,y-.36,z-q],[-e,y+.38,z-q],[e,y+.38,z-q]);o.f(MADEIRA,[-e,y-.36,z-q],[e,y-.36,z-q],[e,y-.36,z+q],[-e,y-.36,z+q],{ao:.5});},
    /* meadas tingidas em varas, no alto */
    meadas(o){for(const[y,x]of[[6.1,-1.9],[6.1,1.9]]){o.pau([x,y,0],[x,y+.25,1.5],.07,.07,{n:[1,0,0],solto:1});}for(const z of[.72,1.38]){o.pau([-2.3,6.28+z*.02,z],[2.3,6.28+z*.02,z],.06,.06,{solto:1});for(let k=0;k<7;k++){const x=-2.0+k*.64+(R()-.5)*.12,l=1.0+R()*.75,w=.19+R()*.08,q=(a,y,e)=>[x+a*w,y,z+e];for(const s of[-1,1]){const t=.75+R()*.6;const A=q(-1,6.3-l,.05*s),B=q(1,6.3-l-(R()-.5)*.1,.05*s),C=q(.82,6.34,.05*s),D=q(-.82,6.34,.05*s);s>0?o.f(PANO,A,B,C,D,{t,ao:[.8,.8,1,1]}):o.f(PANO,B,A,D,C,{t:t*.7,ao:[.7,.7,1,1]});}}}},
    tinas(o){for(const[x,z,r]of[[1.0,.62,.42],[2.0,.55,.36]]){o.tubo(MADEIRA,x,-.15,z,r*.92,r,.85,10);o.tubo(FERRO,x,.1,z,r*.98,r*.99,.05,10);o.tubo(FERRO,x,.48,z,r*1.0,r*1.01,.05,10);o.tubo(PANO,x,.60,z,r*.93,0,.001,10,{t:.55});o.pau([x+.1,.45,z],[x+.45,1.35,z-.25],.05,.05,{solto:1});}},
    barris(o){for(const[x,y,z]of[[1.35,0,.42],[2.1,0,.45],[1.72,.74,.43]]){o.tubo(MADEIRA,x,y-.1,z,.26,.33,.42,9);o.tubo(MADEIRA,x,y+.32,z,.33,.26,.42,9,{tampa:1});for(const h of[.02,.28,.58])o.tubo(FERRO,x,y+h,z,.325-Math.abs(h-.3)*.12,.325-Math.abs(h-.3)*.12,.05,9);}},
    caixas(o){for(const[x,y,z,a,h,g]of[[1.1,-.1,.45,.38,.62,.1],[1.95,-.1,.42,.32,.5,-.2],[1.15,.52,.43,.27,.4,.35]]){o.cx(MADEIRA,x,y,z,a,h,a*.85,{g,tras:1,t:1.15});for(const k of[.06,h-.12])o.cx(MADEIRA,x,y+k,z,a+.02,.07,a*.85+.02,{g,semTampa:1,t:.7});}},
    fardos(o){for(const[x,y,z]of[[1.2,-.05,.46],[1.95,-.05,.44],[1.55,.46,.45]]){o.cx(PANO,x,y,z,.36,.5,.3,{g:(x-1.5)*.2,tras:1,t:1.25});for(const k of[-.17,.17])o.cx(FERRO,x+k,y,z,.018,.51,.31,{g:(x-1.5)*.2,t:1.4});}},
    lenha(o){for(let j=0;j<5;j++)for(let i=0;i<8-j%2;i++){const x=.75+i*.2+(j%2)*.1,y=.02+j*.17,r=.085+R()*.02;for(let k=0;k<6;k++){const a=k/6*2*PI,b=(k+1)/6*2*PI,e=(t,Z)=>[x+Math.cos(t)*r,y+Math.sin(t)*r,Z];o.f(VIGAS,e(a,.72),e(b,.72),e(b,.05),e(a,.05),{viga:0,faz:1});o.f(MADEIRA,[x,y,.72],e(a,.72),e(b,.72),[x,y,.72],{t:1.7});}}},
    redes(o){/* rede de pesca estendida na parede, com boias */const x0=-.1,x1=2.9,y0=3.5,y1=5.5;o.pau([x0-.2,y1,.14],[x1+.2,y1+.1,.14],.07,.07,{solto:1});for(let k=0;k<=12;k++){const a=mix(x0,x1,k/12),b=a+.28*Math.sin(k*1.9),c=(y0+.5*Math.sin(k/12*PI)*-1+.35);o.pau([a,y1,.16],[b,mix(c,y1,.45),.2],.018,.014,{r:MADEIRA,chapa:1,t:1.5});o.pau([b,mix(c,y1,.45),.2],[a+.1,c,.17],.018,.014,{r:MADEIRA,chapa:1,t:1.5});}for(let j=1;j<9;j++){const q=j/9;let p=null;for(let k=0;k<=8;k++){const u=k/8,x=mix(x0,x1,u),y=mix(y1,y0+.35-.5*Math.sin(u*PI),q)-.05*Math.sin(u*PI*3+j);if(p)o.pau([p[0],p[1],.18],[x,y,.18],.016,.012,{r:MADEIRA,chapa:1,t:1.4});p=[x,y];}}for(let k=0;k<5;k++)o.cx(PANO,mix(x0,x1,(k+.5)/5),y0+.25-.5*Math.sin((k+.5)/5*PI),.2,.07,.13,.06,{t:1.2});},
    peles(o){for(const[x,g]of[[1.0,.2],[2.15,-.15]]){const z=.42,q=(a,y)=>[x+a,y,z-(y*.14)];for(const s of[-1,1])o.pau(q(s*.5,-.1),q(s*.44,1.95),.07,.07,{solto:1});for(const y of[.25,1.75])o.pau(q(-.6,y),q(.6,y),.06,.06,{solto:1});const t=1+g;o.f(PANO,q(-.36,.42),q(.34,.38),q(.30,1.6),q(-.32,1.62),{t});o.f(PANO,q(.34,.38),q(-.36,.42),q(-.32,1.62),q(.30,1.6),{t:t*.5});}},
    toldo(o){const a=.1,b=3.15,y=2.55;o.f(PANO,[a,y-.5,1.3],[b,y-.5,1.3],[b,y+.35,.02],[a,y+.35,.02],{faz:1});o.f(PANO,[b,y-.52,1.3],[a,y-.52,1.3],[a,y+.33,.02],[b,y+.33,.02],{faz:1,ao:.45});for(let k=0;k<6;k++){const x0=mix(a,b,k/6),x1=mix(a,b,(k+1)/6);o.f(PANO,[(x0+x1)/2,y-.8,1.3],[(x0+x1)/2,y-.8,1.3],[x1,y-.5,1.3],[x0,y-.5,1.3],{t:k%2?.7:1.1});}for(const x of[a+.05,b-.05])o.pau([x,y-.5,1.28],[x,y-.7,.03],.045,.045,{r:FERRO,solto:1});},
    /* velas mergulhadas, secando em varas */
    velas(o){for(const[y,z]of[[2.95,.2],[2.82,.38]])o.pau([-.3,y,z],[3.1,y,z],.045,.045,{solto:1});for(let k=0;k<20;k++){const x=-.2+k*.165,z=k%2?.2:.38,y=k%2?2.95:2.82,l=.30+R()*.16;o.tubo(PANO,x,y-.06-l,z,.034,.02,l,5,{t:1.3});o.cx(FERRO,x,y-.07,z,.004,.08,.004,{semTampa:1});}},
    /* folhas de pergaminho a secar no cordel */
    folhas(o){for(const[y,x0,x1]of[[2.92,-.2,3.1]]){o.pau([x0,y,.24],[x1,y-.05,.24],.02,.02,{solto:1});for(let k=0;k<7;k++){const x=x0+.25+k*.45,l=.36+R()*.16,g=(R()-.5)*.1,t=1+R()*.5;for(const s of[1,-1]){const A=[x-.15,y-l,.25+g+.006*s],B=[x+.15,y-l+.02,.25-g+.006*s],C=[x+.14,y-.02,.24+.006*s],D=[x-.14,y-.02,.24+.006*s];s>0?o.f(PANO,A,B,C,D,{t}):o.f(PANO,B,A,D,C,{t:t*.7});}}}},
    /* os sinos pequenos da Rua do Sino: cada porta tem o seu */
    sininhos(o){o.pau([.1,3.02,.05],[.1,3.06,.62],.045,.045,{r:FERRO,n:[1,0,0],solto:1});for(const[z,e]of[[.24,.8],[.52,1.15]]){const y=2.98;o.cx(FERRO,.1,y-.06,z,.012,.1,.012,{semTampa:1});o.tubo(FERRO,.1,y-.10-.13*e,z,.085*e,.045*e,.13*e,8,{tampa:1,t:1.5});o.tubo(FERRO,.1,y-.14-.13*e,z,.115*e,.085*e,.04,8,{t:1.5});o.cx(FERRO,.1,y-.2-.13*e,z,.018,.08,.018,{t:1.2});}},
    banco(o){o.cx(MADEIRA,1.55,.36,.3,.85,.07,.2,{baixo:1,t:1.1});for(const s of[-.65,.65])o.cx(MADEIRA,1.55+s,-.2,.3,.06,.57,.17,{t:.8});o.tubo(CHAMINE,2.65,-.1,.34,.14,.2,.36,8);o.tubo(CHAMINE,2.65,.26,.34,.2,.17,.06,8);for(let k=0;k<5;k++){const a=k*1.3;o.pau([2.65,.3,.34],[2.65+Math.sin(a)*.14,.62+R()*.2,.34+Math.cos(a)*.12],.03,.03,{t:.9,solto:1});}},
    ervas(o){o.pau([-.2,2.95,.22],[3.1,2.95,.22],.05,.05,{solto:1});for(let k=0;k<9;k++){const x=0+k*.36,l=.32+R()*.3;for(let j=0;j<3;j++){const a=j*1.05+R(),c=Math.cos(a)*.10,s=Math.sin(a)*.10;o.f(PANO,[x-c*1.6,2.92-l,.22-s*1.6],[x+c*1.6,2.92-l,.22+s*1.6],[x+c*.3,2.93,.22+s*.3],[x-c*.3,2.93,.22-s*.3],{t:.55+R()*.4});o.f(PANO,[x+c*1.6,2.92-l,.22+s*1.6],[x-c*1.6,2.92-l,.22-s*1.6],[x-c*.3,2.93,.22-s*.3],[x+c*.3,2.93,.22+s*.3],{t:.45+R()*.4});}}}
  };
  const KP=Object.keys(PC),CHAO={tinas:[.6,2.35],barris:[1.05,2.45],caixas:[.75,2.25],fardos:[.85,2.3],lenha:[.7,2.3],banco:[.7,2.85],peles:[.5,2.7]};

  /* ================= FICHA DA RUA =================
     mo moldes por andares · ter/par/tel: fotos do térreo, da parede e do telhado, com as cores · vi: tom da viga · po: cor de porta e folha ·
     em: emblema da tabuleta (folha 12) · pc: peças de ofício · pa: cor do pano (tinta, fardo, toldo) */
  const PAL={ocre:[.72,.55,.30],osso:[.86,.80,.66],cinza:[.66,.66,.62],rosado:[.70,.49,.40],musgo:[.50,.52,.38],ferrug:[.60,.34,.22],anil:[.38,.45,.52],fuligem:[.40,.37,.33],mel:[.78,.64,.40],branco:[.95,.93,.86],claro:[.68,.66,.60]};
  const EMB={sino:0,fuso:1,tina:2,pao:3,pena:4,pele:5,vela:6,peixe:7,barca:8,ferro:9,barril:10,ervas:11,chave:12,pesos:13,carneiro:14,corvo:15};
  const OF={/* ofício: emblema, peças, moldes que servem */
    tinta:{em:'tina',pc:['meadas','tinas'],mo:['varanda','tear','sobrado']},meada:{em:'fuso',pc:['meadas'],mo:['varanda','tear','longo']},
    pao:{em:'pao',pc:['lenha'],mo:['forno']},cerveja:{em:'barril',pc:['barris'],mo:['forno','juntos']},ervas:{em:'ervas',pc:['ervas','banco'],mo:['sobrado','torrinha','juntos']},ferro:{em:'ferro',pc:['lenha'],mo:['pedra','frontao','mercador']},
    pele:{em:'pele',pc:['peles'],mo:['varanda','longo']},pesos:{em:'pesos',pc:['toldo','fardos'],mo:['mercador','frontao','alta']},la:{em:'carneiro',pc:['fardos'],mo:['tear','juntos']},sino:{em:'sino',pc:['sininhos'],mo:['pedra','juntos','frontao']},chave:{em:'chave',pc:['caixas'],mo:['mercador','alta']},vela:{em:'vela',pc:['velas'],mo:['tosca','longo','torrinha']},livro:{em:'pena',pc:['folhas'],mo:['escriba','alta','capelo']},guarda:{em:'',pc:['barris','lenha',''],mo:['pedra','roca','colmo']},horta:{em:'',pc:['ervas','banco','lenha'],mo:['colmo','roca','baixa']},moeda:{em:'pesos',pc:['toldo'],mo:['ponteA','ponteB','ponteC']},isca:{em:'peixe',pc:[],mo:['ponteA','ponteB','ponteC']},
    peixe:{em:'peixe',pc:['redes','caixas'],mo:['barco','baixa']},barca:{em:'barca',pc:['redes','caixas'],mo:['barco','armazem2']},carga:{em:'',pc:['barris','caixas','fardos'],mo:['armazem','armazem2']},taverna:{em:'corvo',pc:['barris','banco'],mo:['juntos','sobrado','torrinha','alta','frontao']},morada:{em:'',pc:['banco','','lenha',''],mo:['longo','baixa','tosca','torrinha','alta','sobrado']},clero:{em:'',pc:['banco','',''],mo:['capelo','pedra','solar']}};
  const RUAS=AC.RUAS={
    'Rua dos Tintureiros':{of:['tinta','meada','tinta','morada'],ter:[[BRUTA,[.80,.78,.74]],[PEDRA,[.78,.78,.76]]],par:[[BARRO,PAL.anil],[CAL,[.56,.60,.62]],[BARRO,PAL.ferrug],[BARRO,PAL.mel],[CAL,PAL.musgo]],tel:[[TELHA,[1,.96,.9]],[TELHA,[.8,.82,.84]],[ARDOSIA,[.72,.72,.74]]],vi:[[.52,.44,.38],[.38,.35,.33]],po:[[.24,.29,.36],[.40,.21,.16],[.38,.33,.21]],pa:[[.16,.24,.42],[.46,.13,.09],[.52,.38,.12],[.20,.28,.20]]},
    'Praça da Feira':{of:['pesos','chave','la','pesos'],ter:[[CANTARIA,[.56,.53,.46]],[PEDRA,[.90,.87,.81]],[BRUTA,[.84,.80,.72]]],par:[[BARRO,PAL.osso],[TIJOLO,[1.0,.94,.88]],[BARRO,PAL.ocre],[CAL,PAL.rosado],[BARRO,PAL.claro]],tel:[[TELHANOVA,[.80,.70,.64]],[TELHA,[1,1,1]],[ARDOSIA,[.82,.84,.88]]],vi:[[.36,.28,.22],[.56,.46,.36],[.24,.21,.19]],po:[[.36,.15,.12],[.20,.27,.22],[.23,.25,.29],[.42,.33,.20]],pa:[[.44,.15,.11],[.50,.42,.28],[.18,.28,.24]]},
    'Cais do Norte':{of:['carga','peixe','carga','barca','taverna','carga'],ter:[[PEDRA,[.72,.74,.74]],[BRUTA,[.66,.66,.64]],[CANTARIA,[.45,.45,.43]]],par:[[TABUA,[.50,.48,.46]],[BARRO,PAL.cinza],[TIJOLO,[.84,.80,.78]],[CAL,PAL.claro]],tel:[[ARDOSIA,[.66,.70,.74]],[TELHA,[.78,.84,.80]],[ARDOSIA,[.52,.53,.55]]],vi:[[.30,.28,.27],[.46,.44,.41]],po:[[.26,.34,.34],[.42,.38,.30],[.30,.16,.12],[.18,.20,.22]],pa:[[.52,.46,.34],[.42,.36,.26],[.34,.36,.34]]},
    /* de frente para o outro cais, mas de outra gente: pescador que caia a casa */
    'Cais do Sul':{of:['peixe','barca','peixe','taverna'],ter:[[BRUTA,[.78,.78,.74]],[PEDRA,[.80,.80,.76]]],par:[[CAL,[.70,.70,.66]],[TABUA,[.56,.60,.60]],[CAL,[.50,.58,.58]],[BARRO,PAL.osso]],tel:[[TELHA,[.92,.90,.84]],[TELHANOVA,[.66,.60,.56]],[ARDOSIA,[.60,.64,.68]]],vi:[[.40,.38,.35],[.28,.26,.25]],po:[[.20,.32,.34],[.38,.17,.13],[.40,.38,.30]],pa:[[.46,.42,.32],[.28,.36,.36]]},
    /* gente de posse em volta da água limpa */
    'Praça da Fonte':{of:['morada','pesos','ervas','chave'],mo:['mercador','frontao','juntos','sobrado','baixa','tosca'],ter:[[PEDRA,[.94,.88,.78]],[CANTARIA,[.58,.52,.42]]],par:[[BARRO,PAL.rosado],[BARRO,PAL.mel],[BARRO,PAL.osso],[TIJOLO,[1.0,.90,.80]]],tel:[[TELHANOVA,[.86,.74,.66]],[TELHA,[1.05,.95,.85]]],vi:[[.44,.33,.25],[.28,.23,.20]],po:[[.20,.28,.22],[.38,.17,.13],[.42,.34,.22]],pa:[[.46,.18,.13],[.50,.44,.30]]},
    /* a rua larga que leva à ponte: um sino em cada porta */
    'Rua do Sino, norte':{of:['sino','pesos','ferro','sino'],ter:[[CANTARIA,[.50,.49,.46]],[PEDRA,[.82,.81,.78]]],par:[[BARRO,PAL.claro],[TIJOLO,[.92,.84,.78]],[BARRO,PAL.ocre],[BARRO,PAL.cinza]],tel:[[ARDOSIA,[.74,.76,.80]],[ARDOSIA,[.58,.58,.60]],[TELHA,[.90,.86,.80]]],vi:[[.24,.21,.19],[.34,.29,.25]],po:[[.34,.14,.11],[.22,.24,.28],[.24,.28,.20]],pa:[[.42,.16,.12],[.30,.32,.36]]},
    'Rua do Sino, sul':{of:['sino','la','pesos','cerveja','sino'],ter:[[PEDRA,[.84,.82,.78]],[CANTARIA,[.50,.48,.44]],[BRUTA,[.78,.76,.72]]],par:[[BARRO,PAL.osso],[BARRO,PAL.ferrug],[BARRO,PAL.claro],[TIJOLO,[.90,.82,.76]],[CAL,PAL.musgo]],tel:[[TELHA,[.96,.90,.84]],[ARDOSIA,[.68,.70,.74]],[TELHANOVA,[.70,.60,.54]]],vi:[[.24,.21,.19],[.40,.33,.27]],po:[[.34,.14,.11],[.22,.24,.28],[.40,.32,.20]],pa:[[.42,.16,.12],[.48,.42,.30]]},
    /* quem chega de Aurelia constrói como lá: pedra clara e telha de barro */
    'Rua de Aurelia':{of:['chave','pesos','vela','morada'],mo:['mercador','pedra','solar','frontao','sobrado','capelo','tosca'],ter:[[CANTARIA,[.64,.56,.43]],[CANTARIA,[.54,.50,.42]]],par:[[BARRO,PAL.mel],[BARRO,[.74,.60,.44]],[BARRO,PAL.osso],[BARRO,PAL.rosado]],tel:[[TELHANOVA,[.92,.78,.68]],[TELHANOVA,[.72,.60,.54]],[TELHA,[1.05,.92,.80]]],vi:[[.46,.35,.27],[.34,.28,.23]],po:[[.36,.16,.12],[.18,.24,.30],[.40,.31,.19]],pa:[[.48,.20,.13],[.52,.42,.24]]},
    /* fim da cidade: carroceiro, tosquiador e quem planta */
    'Rua do Poente':{of:['morada','horta','ferro','la','morada'],mo:['colmo','roca','baixa','tosca','longo','torrinha','alta','curtidor'],ter:[[BRUTA,[.80,.74,.64]],[PEDRA,[.80,.76,.68]]],par:[[BARRO,[.60,.50,.36]],[BARRO,PAL.musgo],[BARRO,PAL.ocre],[BARRO,PAL.fuligem],[CAL,PAL.claro]],tel:[[TELHA,[.88,.84,.74]],[TELHA,[.72,.70,.66]],[TELHANOVA,[.58,.50,.46]]],vi:[[.50,.42,.34],[.36,.31,.27]],po:[[.36,.32,.22],[.28,.30,.22],[.36,.20,.14]],pa:[[.50,.44,.30],[.34,.32,.22]]},
    /* a ilha é da igreja: pedra, janela em ponta e pouca cor */
    'Rua da Ilha, norte':{of:['clero','livro','clero','vela'],mo:['pedra','capelo','solar','escriba'],ter:[[CANTARIA,[.56,.55,.51]],[CANTARIA,[.46,.46,.45]]],par:[[BARRO,PAL.osso],[CAL,PAL.claro],[BARRO,PAL.cinza]],tel:[[ARDOSIA,[.70,.72,.76]],[ARDOSIA,[.56,.58,.62]]],vi:[[.26,.24,.22],[.36,.32,.28]],po:[[.22,.24,.28],[.30,.15,.12],[.26,.26,.20]],pa:[[.66,.60,.46],[.60,.56,.46]]},
    'Rua da Ilha, sul':{of:['livro','clero','sino'],mo:['pedra','capelo','solar','escriba'],ter:[[CANTARIA,[.56,.55,.51]],[PEDRA,[.80,.80,.78]]],par:[[BARRO,PAL.claro],[BARRO,PAL.osso],[CAL,PAL.cinza]],tel:[[ARDOSIA,[.66,.69,.72]],[ARDOSIA,[.52,.54,.58]]],vi:[[.26,.24,.22],[.36,.32,.28]],po:[[.22,.24,.28],[.30,.15,.12]],pa:[[.66,.60,.46]]},
    'Adro de St. Cuthbert':{of:['clero','sino','clero','vela','livro'],mo:['solar','pedra','capelo','escriba'],ter:[[CANTARIA,[.58,.57,.53]],[CANTARIA,[.48,.48,.46]],[PEDRA,[.84,.84,.82]]],par:[[BARRO,PAL.osso],[CAL,PAL.claro],[BARRO,PAL.mel],[CAL,PAL.cinza]],tel:[[ARDOSIA,[.72,.75,.79]],[ARDOSIA,[.54,.56,.60]],[TELHA,[.82,.84,.82]]],vi:[[.26,.24,.22],[.34,.30,.26]],po:[[.30,.14,.12],[.22,.24,.28],[.24,.27,.20]],pa:[[.66,.60,.46],[.40,.16,.13]]},
    /* lã: janela corrida em cima, para o tear, e fardo na porta */
    'Rua da Lã':{of:['la','meada','la'],ter:[[PEDRA,[.90,.87,.80]],[BRUTA,[.84,.80,.72]]],par:[[BARRO,[.82,.74,.58]],[CAL,[.68,.68,.60]],[BARRO,PAL.musgo],[BARRO,PAL.osso]],tel:[[TELHA,[.94,.92,.86]],[PALHA,[.90,.80,.62]],[TELHA,[.76,.76,.72]]],vi:[[.42,.35,.29],[.54,.45,.36]],po:[[.30,.32,.22],[.40,.33,.22],[.26,.28,.32]],pa:[[.74,.70,.58],[.62,.57,.46],[.44,.38,.30]]},
    'Beco do Fuso':{of:['meada','la','morada'],ter:[[BRUTA,[.72,.69,.63]],[PEDRA,[.76,.74,.70]]],par:[[BARRO,PAL.osso],[BARRO,[.58,.50,.40]],[CAL,PAL.cinza],[BARRO,PAL.anil]],tel:[[TELHA,[.84,.82,.76]],[ARDOSIA,[.60,.62,.64]]],vi:[[.40,.34,.28],[.30,.26,.23]],po:[[.28,.30,.22],[.24,.28,.34],[.38,.20,.14]],pa:[[.70,.66,.54],[.44,.15,.11]]},
    /* forno aceso a noite inteira: tijolo e parede tisnada */
    'Beco dos Fornos':{of:['pao','pao','morada'],mo:['forno','juntos','alta','frontao'],ter:[[TIJOLO,[.80,.72,.66]],[BRUTA,[.62,.58,.52]]],par:[[TIJOLO,[.84,.76,.70]],[BARRO,PAL.fuligem],[BARRO,PAL.ocre],[BARRO,[.52,.45,.36]]],tel:[[TELHANOVA,[.60,.50,.45]],[TELHA,[.72,.68,.62]]],vi:[[.24,.20,.18],[.34,.27,.22]],po:[[.36,.18,.12],[.38,.31,.19]],pa:[[.50,.42,.28]]},
    'Travessa Longa':{of:['morada','ferro','morada','cerveja','chave'],ter:[[PEDRA,[.80,.80,.76]],[BRUTA,[.76,.74,.68]]],par:[[BARRO,PAL.cinza],[BARRO,PAL.ocre],[CAL,[.52,.56,.58]],[BARRO,PAL.rosado],[CAL,PAL.claro]],tel:[[ARDOSIA,[.64,.66,.70]],[TELHA,[.90,.86,.80]],[TELHANOVA,[.64,.55,.50]]],vi:[[.34,.29,.25],[.46,.39,.32]],po:[[.24,.28,.32],[.36,.17,.13],[.28,.30,.20],[.40,.33,.22]],pa:[[.46,.40,.28],[.30,.34,.34]]},
    /* encostada no muro: guarda, viúva e quem chegou por último */
    'Rua do Muro Norte':{of:['morada','guarda','morada','horta','guarda'],mo:['roca','colmo','baixa','tosca','longo','pedra','torrinha','curtidor','alta'],ter:[[BRUTA,[.66,.64,.60]],[PEDRA,[.66,.66,.64]]],par:[[BARRO,PAL.fuligem],[BARRO,[.54,.50,.43]],[CAL,[.46,.48,.44]],[BARRO,[.62,.52,.38]],[CAL,PAL.cinza]],tel:[[TELHA,[.70,.70,.66]],[ARDOSIA,[.52,.54,.56]],[TELHA,[.84,.78,.68]]],vi:[[.36,.32,.28],[.26,.24,.22]],po:[[.30,.29,.24],[.24,.26,.28],[.32,.18,.13]],pa:[[.40,.36,.26],[.34,.32,.28]]},
    /* as hortas do sul dão na porta */
    'Rua do Muro Sul':{of:['horta','morada','cerveja','horta','guarda'],mo:['colmo','roca','baixa','sobrado','tosca','longo','alta','torrinha'],ter:[[BRUTA,[.82,.76,.66]],[PEDRA,[.86,.82,.74]]],par:[[BARRO,PAL.ocre],[BARRO,PAL.musgo],[BARRO,PAL.mel],[CAL,PAL.claro],[BARRO,PAL.rosado]],tel:[[TELHA,[.96,.92,.82]],[TELHANOVA,[.68,.58,.50]],[TELHA,[.78,.78,.70]]],vi:[[.48,.40,.32],[.36,.30,.25]],po:[[.26,.31,.20],[.38,.31,.19],[.36,.18,.13]],pa:[[.36,.40,.22],[.48,.42,.28]]},
    /* quem copia precisa de luz: janela alta e parede clara */
    'Rua dos Livros':{of:['livro','livro','chave'],mo:['escriba','alta','solar','capelo','torrinha'],ter:[[CANTARIA,[.56,.54,.48]],[PEDRA,[.90,.88,.84]]],par:[[BARRO,PAL.osso],[BARRO,[.84,.82,.74]],[CAL,PAL.claro],[BARRO,PAL.anil]],tel:[[ARDOSIA,[.68,.71,.76]],[TELHA,[.86,.86,.84]]],vi:[[.22,.20,.18],[.30,.26,.23]],po:[[.18,.24,.32],[.32,.14,.12],[.22,.27,.21]],pa:[[.82,.76,.58],[.76,.70,.54]]},
    'Rua dos Copistas':{of:['livro','vela','livro'],mo:['escriba','alta','solar','capelo','torrinha'],ter:[[PEDRA,[.88,.86,.82]],[CANTARIA,[.52,.50,.46]]],par:[[BARRO,[.84,.80,.70]],[CAL,PAL.claro],[BARRO,PAL.mel]],tel:[[ARDOSIA,[.62,.65,.70]],[TELHA,[.90,.86,.80]]],vi:[[.22,.20,.18],[.34,.29,.25]],po:[[.18,.24,.32],[.32,.14,.12]],pa:[[.82,.76,.58]]},
    'Beco do Sineiro':{of:['sino'],ter:[[CANTARIA,[.48,.47,.45]],[PEDRA,[.76,.76,.74]]],par:[[BARRO,PAL.cinza],[BARRO,PAL.osso],[CAL,[.50,.52,.50]]],tel:[[ARDOSIA,[.58,.60,.64]],[ARDOSIA,[.70,.72,.76]]],vi:[[.24,.22,.20]],po:[[.30,.14,.12],[.22,.24,.28]],pa:[[.60,.54,.40]]},
    /* o cheiro afastou os vizinhos: tábua escura e couro no bastidor */
    'Beco do Couro':{of:['pele','pele','morada'],mo:['curtidor','varanda','barco','longo','tosca'],ter:[[BRUTA,[.62,.56,.48]],[PEDRA,[.60,.57,.52]]],par:[[BARRO,[.50,.37,.25]],[BARRO,PAL.fuligem],[BARRO,PAL.ferrug]],tel:[[TELHA,[.68,.64,.58]],[ARDOSIA,[.48,.48,.48]]],vi:[[.28,.23,.20],[.38,.30,.24]],po:[[.34,.22,.14],[.26,.24,.20]],pa:[[.52,.33,.18],[.42,.30,.20]]},
    'Beco da Cera':{of:['vela','vela','morada'],ter:[[BRUTA,[.80,.75,.66]],[PEDRA,[.82,.79,.72]]],par:[[BARRO,PAL.mel],[BARRO,PAL.osso],[BARRO,[.66,.56,.40]],[CAL,PAL.claro]],tel:[[TELHA,[.90,.86,.76]],[TELHANOVA,[.62,.54,.48]],[TELHA,[.74,.72,.66]]],vi:[[.44,.37,.30],[.32,.27,.23]],po:[[.40,.33,.20],[.34,.17,.13],[.27,.29,.21]],pa:[[.84,.74,.50],[.78,.72,.58]]},
    /* lojas de ponte: estreitas, pintadas, uma cor por porta */
    'Ponte do Sino':{of:['moeda','sino','vela','moeda'],ter:[[PEDRA,[.80,.78,.74]],[CANTARIA,[.48,.47,.44]]],par:[[BARRO,PAL.ocre],[BARRO,PAL.rosado],[BARRO,PAL.osso],[BARRO,PAL.anil],[BARRO,PAL.musgo]],tel:[[ARDOSIA,[.66,.69,.73]],[TELHA,[.94,.88,.82]],[TELHANOVA,[.70,.60,.54]]],vi:[[.28,.24,.21],[.40,.33,.27]],po:[[.34,.14,.11],[.18,.26,.28],[.27,.30,.19],[.40,.32,.19]],pa:[[.46,.16,.12],[.22,.30,.34],[.50,.42,.24]]},
    'Ponte do Sino, sul':{of:['isca','ervas','moeda','meada'],ter:[[BRUTA,[.76,.74,.68]],[PEDRA,[.78,.77,.74]]],par:[[BARRO,PAL.anil],[BARRO,PAL.mel],[BARRO,PAL.ferrug],[BARRO,PAL.claro],[CAL,PAL.musgo]],tel:[[TELHA,[.90,.86,.80]],[ARDOSIA,[.58,.61,.66]],[TELHANOVA,[.66,.57,.52]]],vi:[[.30,.26,.23],[.42,.36,.29]],po:[[.18,.26,.32],[.36,.16,.12],[.38,.32,.20],[.24,.28,.21]],pa:[[.20,.28,.38],[.46,.16,.12],[.50,.44,.28]]}
  };
  /* quem já tem nome no jogo manda no próprio prédio */
  const DONO={padaria:'pao',moleiro:'pao',ferreiro:'ferro',taverna:'taverna',cervejaria:'cerveja',ervas:'ervas',curtume:'pele',sineiro:'sino',pescador:'peixe',lavadeira:'meada',aprendizes:'sino',coveiro:'vela',sobrado:'pesos',lenhador:'morada'};
  AC.tem=l=>!!RUAS[l.via];

  /* ================= MATERIAL ================= */
  const CAB=`flat varying int vCa;flat varying int vPa;varying vec2 vU;varying vec3 vMun;varying vec3 vNm;varying vec3 vE;flat varying vec4 vTin;`.replace(/flat varying/g,'FLAT');
  const U={tC:{value:null},tN:{value:null},tF:{value:null},tRu:{value:null},uNoite:{value:0}};AC.U=U;
  const VERT=`attribute vec4 aP;attribute float aLz;attribute float aId;uniform highp sampler2D tF;
    bool some_(int bits,int fl){return bits>0&&(((fl/bits)%2)==1);}`;
  const ESCONDE=`int ca=int(aId+.5),bi=int(aP.w+.5);vec4 f1=texelFetch(tF,ivec2(1,ca),0);if(some_(bi,int(f1.w+.5)))transformed=vec3(0.);`;
  const fazMat=perto=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0});m.name=perto?'casaDono':'casaDonoLonge';m.userData.v8a=true;m.userData.f=1;
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+CAB.replace(/FLAT/g,'flat out').replace(/varying/g,'out')+VERT)
       .replace('#include <begin_vertex>',`#include <begin_vertex>
        ${ESCONDE}
        vec4 f0=texelFetch(tF,ivec2(0,ca),0),f2=texelFetch(tF,ivec2(2,ca),0),f3=texelFetch(tF,ivec2(3,ca),0),f4=texelFetch(tF,ivec2(4,ca),0),f5=texelFetch(tF,ivec2(5,ca),0);
        int pa=int(aP.x+.5);vPa=pa;int la=0;vec3 ti=vec3(1.);float se=f0.w;
        if(pa==0){la=int(f0.x);ti=f1.rgb;}else if(pa==1){la=int(f0.y);ti=f2.rgb;}else if(pa==2){la=6;ti=f3.rgb;}else if(pa==3){la=int(f0.z);ti=f5.rgb;}else if(pa==4){la=2;ti=mix(f1.rgb*.7,vec3(.50,.48,.44),.6);}else if(pa==5){la=3;ti=vec3(.80,.76,.72);}
        else if(pa==6){la=7;ti=f4.rgb*1.5;}else if(pa==11){la=12;ti=vec3(1.);}else if(pa==12){la=7;ti=f3.rgb*1.35;}else if(pa==10){la=6;ti=texelFetch(tF,ivec2(6,ca),0).rgb*1.6;}
        vCa=la;vTin=vec4(ti,f2.w);vE=vec3(aP.y/255.,aP.z/127.,aLz);
        vec3 wn=objectNormal;vec4 wq=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          float ex=length(instanceMatrix[0].xyz),ey=length(instanceMatrix[1].xyz),ez=length(instanceMatrix[2].xyz);wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
        #else
          float ex=1.,ey=1.,ez=1.;
        #endif
        wq=modelMatrix*wq;vMun=wq.xyz;vNm=normalize(mat3(modelMatrix)*wn);
        float me[13]=float[13](${METRO.map(v=>v.toFixed(2)).join(',')});
        vec2 q=uv;if(pa<2||pa==4||pa==5){vec3 an=abs(objectNormal);q.x*=an.x>an.z?ez:ex;q.y*=an.y>.75?ez:ey;}
        if(pa==11){int em=int(f4.w+.5);vU=(vec2(float(em%4),float(em/4))+vec2(q.x,1.-q.y)*.96+.02)/4.;}
        else{vec2 of=fract(vec2(se*7.31+float(pa)*.37,se*3.17+float(pa)*.61));if(pa==3)of.y=0.;q/=me[la];vU=vec2(q.x,-q.y)+of;}`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+CAB.replace(/FLAT/g,'flat in').replace(/varying/g,'in')+`
        uniform highp sampler2DArray tC,tN;uniform sampler2D tRu;uniform float uNoite;
        float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 a=texture2D(tRu,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;return mix(a.x,a.y,f.z);}
        vec3 gN;float gR=.9,gM=0.,gLu=0.;`.replace(/texture2D/g,'texture'))
       .replace('#include <color_fragment>',`#include <color_fragment>
        {float n1=mn(vMun*.31),n2=mn(vMun*1.1+7.),n4=mn(vMun*3.7),lado=1.-abs(vNm.y);vec3 c;gN=vec3(0.,0.,1.);float ve=vTin.w;
        if(vPa==7){c=vec3(.042,.038,.034)*(.7+.6*n4);gR=.55;gM=.5;c=mix(c,vec3(.10,.045,.022),smoothstep(.5,.75,n2)*.6);}
        else if(vPa==13){c=vec3(.006);gR=1.;}
        else if(vPa==9){c=vec3(0.);gLu=1.;}
        else if(vPa==8){/* vidro soprado em chumbo, em losangos */vec2 tg=normalize(vec2(-vNm.z,vNm.x)+1e-4);float h=dot(vMun.xz,tg);vec2 q=vec2(h+vMun.y*.7,h-vMun.y*.7)/.19,fq=fract(q);float w=fwidth(q.x)+fwidth(q.y),r=fract(sin(dot(floor(q),vec2(12.9898,78.233)))*43758.55),lo=smoothstep(.45,1.3,w);
          float ch=(1.-smoothstep(.045,.07+w,min(min(fq.x,1.-fq.x),min(fq.y,1.-fq.y))))*(1.-lo);c=mix(mix(vec3(.026,.034,.033),vec3(.135,.155,.135),r*r),vec3(.062,.074,.068),lo);/* o vidro torto pega um pedaço de céu */float ce=pow(1.-abs(dot(normalize(vMun-cameraPosition),vNm)),2.)*.10+step(.82,r)*.05;c+=vec3(.55,.62,.70)*ce*(1.-.5*lo);c=mix(c,vec3(.016),ch);gR=mix(.14+.25*r,.7,ch);gN=normalize(vec3((r-.5)*.16,(fract(r*7.3)-.5)*.16,1.));gLu=vE.z*(1.-ch)*mix(.55+.7*r,.85,lo);}
        else{vec2 uv=vU;vec4 t;
          /* tábua: cada uma começa num ponto do comprimento, senão os pregos fazem fileira na parede inteira */
          if(vCa==7){vec2 gx=dFdx(vU),gy=dFdy(vU);float nt=floor(vU.x*5.);uv.y+=fract(sin(nt*91.7+vTin.w*31.)*437.5);t=textureGrad(tC,vec3(uv,7.),gx,gy);t.rgb*=.80+.40*fract(sin(nt*57.3+vTin.w*11.)*913.1);}else t=texture(tC,vec3(uv,float(vCa)));
          ${perto?`/* reboco que caiu: mostra a pedra ou o tijolo de baixo, mais onde a casa é velha */
          float cai=0.,bo=0.;if(vPa==1&&(vCa==4||vCa==5)){float a=n1*.45+mn(vMun*1.9+3.)*.38+n4*.17+.10*(1.-vE.x);float co=mix(.74,.56,ve);cai=smoothstep(co,co+.018,a);bo=smoothstep(co-.05,co,a)*(1.-cai);vec3 u=texture(tC,vec3(vU*2.1,3.)).rgb*.72;t.rgb=mix(t.rgb*(1.-.35*bo),u,cai);}
          vec2 nx=texture(tN,vec3(cai>.5?vU*2.1:uv,cai>.5?3.:float(vCa))).xy*2.-1.;gN=normalize(vec3(nx*(vCa==4||vCa==5?1.1:vCa==11?1.7:1.35),1.));float gasto=vPa==6?smoothstep(.50,.66,mn(vMun*vec3(6.,1.6,6.))*.55+mn(vMun*17.)*.30+.25*(1.-vE.x)+.10*ve):0.;/* a tinta da porta gasta até a madeira */
          if(vPa!=1||cai<.5)t.rgb*=mix(vTin.rgb,vec3(.55,.49,.42),gasto*.8);`
          :`t.rgb*=vTin.rgb;`}
          c=t.rgb*vE.y;gR=t.a;
          /* tempo: cor que muda de uma ponta à outra da casa, água que escorre da beira, lama no pé e musgo onde a água fica */
          c*=mix(.80,1.16,n1)*mix(.90,1.08,n2);
          float esc=lado*(1.-vE.x);c*=1.-esc*.55;
          ${perto?`if(vPa==1||vPa==0||vPa==4){float fio=smoothstep(.52,.80,mn(vMun*vec3(5.3,.34,5.3)+2.))*lado;c*=1.-fio*(.14+.30*ve)*(vPa==1?1.:.5);}`:''}
          if(vPa==3){float mu=smoothstep(.50,.74,n2*.5+n4*.34+n1*.26)*(.25+.75*ve)*(vCa==10?.5:1.);c=mix(c,vec3(.040,.046,.018)*(.6+.9*n4),mu*.72);}
          else if(vPa<6){float mu=smoothstep(.60,.80,n4*.4+n2*.45+n1*.2+.10*clamp(-vNm.z*.8-vNm.x*.3,0.,1.))*(vPa==0||vPa==4?.75:.28)*(.35+.65*ve);c=mix(c,vec3(.038,.044,.016)*(.6+.8*n4),mu*.7);}
        }
        diffuseColor.rgb=c*GANHO;}`.replace('GANHO','2.5'))
       .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
       .replace('#include <normal_fragment_maps>',perto?`if(gN.z<.9999){vec3 dp1=dFdx(vMun),dp2=dFdy(vMun);vec2 d1=dFdx(vU),d2=dFdy(vU);vec3 N=inverseTransformDirection(normal,viewMatrix),p1=cross(dp2,N),p2=cross(N,dp1),T=p1*d1.x+p2*d2.x,B=-(p1*d1.y+p2*d2.y);float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));if(vPa==8){T=cross(vec3(0.,1.,0.),N);B=vec3(0.,1.,0.);iv=1.;}vec3 w=normalize(T*iv*gN.x+B*iv*gN.y+N*gN.z);normal=normalize((viewMatrix*vec4(w,0.)).xyz);}`:'')
       .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        totalEmissiveRadiance+=vPa==9?vec3(2.6,1.35,.5):vec3(1.,.43,.13)*gLu*(.03+uNoite*1.15);`)
       .replace('#include <aomap_fragment>',`float cs=.22+.78*vE.x;reflectedLight.indirectDiffuse*=cs;reflectedLight.indirectSpecular*=cs*.7;`);
      if(!s.fragmentShader.includes('gN=vec3')||!s.fragmentShader.includes('metalnessFactor=gM')||!s.vertexShader.includes('vCa=la'))throw new Error('casas com dono: gancho do material mudou');};
    m.customProgramCacheKey=()=>'casa-dono-'+(perto?1:0);return m;};
  const sombraMat=()=>{const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});m.onBeforeCompile=s=>{s.uniforms.tF=U.tF;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VERT).replace('#include <begin_vertex>','#include <begin_vertex>\n'+ESCONDE);};m.customProgramCacheKey=()=>'casa-dono-sombra';return m;};

  /* as treze fotos entram numa textura de camadas; a aspereza vai no canal que sobra */
  const camadas=async A=>{const lado=[1024,512],alvo=[null,null];const abre=u=>new Promise((ok,er)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>er(new Error('casas com dono: foto não abriu'));i.src=u;});
    for(const q of[0,1]){const S=lado[q],D=new Uint8Array(S*S*4*F.length),cv=document.createElement('canvas');cv.width=cv.height=S;const c=cv.getContext('2d',{willReadFrequently:true}),I=await Promise.all(F.map((n,i)=>abre(A[String(i).padStart(2,'0')+'-'+n+'-'+'cn'[q]])));
      for(let i=0;i<F.length;i++){c.drawImage(I[i],0,0,S,S);const d=c.getImageData(0,0,S,S).data;if(!q){const a=ASP[i];for(let k=3;k<d.length;k+=4)d[k]=clamp(a+(.45-d[k-2]/255)*.25,.1,1)*255;}D.set(d,i*S*S*4);if(i%4===3)await new Promise(r=>setTimeout(r,0));}
      const t=new THREE.DataArrayTexture(D,S,S,F.length);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=q?4:8;if(!q)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;alvo[q]=t;}
    U.tC.value=alvo[0];U.tN.value=alvo[1];
    const N=256,v=new Uint8Array(N*N),d=new Uint8Array(N*N*4);let q=90127;for(let i=0;i<v.length;i++){q=(Math.imul(q,1664525)+1013904223)>>>0;v[i]=q>>>24;}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=(y*N+x)*4;d[k]=v[y*N+x];d[k+1]=v[((y+17)%N)*N+(x+37)%N];d[k+3]=255;}const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;U.tRu.value=t;};
  AC.prepara=async()=>{const A=await __pacote('aldermere-casas');await camadas(A);AC.matP=fazMat(true);AC.matL=fazMat(false);AC.matS=sombraMat();};

  /* ================= QUEM MORA ONDE ================= */
  const ficha=(l,k,todas)=>{const F_=RUAS[l.via],h=(n)=>H(l.x*.37+l.z*.113+n*17.3,l.w+n),esc=(a,n)=>a[h(n)*a.length|0],dono=l.casa&&DONO[l.casa.id],on=dono||F_.of[(k+(h(1)*2|0))%F_.of.length],of=OF[on]||OF.morada;
    /* o molde: dos que servem ao ofício, um com os andares do lote e diferente do vizinho; se nenhum tem a altura, um da rua com ela */
    const viz=todas.filter(v=>v.molde&&hyp(v.l.x-l.x,v.l.z-l.z)<22).map(v=>v.molde),pt=l.tipo==='ponte',serve=L=>L.filter(n=>MO[n].an===l.an&&!!MO[n].ponte===pt),daRua=F_.mo||F_.of.flatMap(o_=>OF[o_].mo);let L=serve(F_.mo?of.mo.filter(n=>F_.mo.includes(n)||dono):of.mo);if(!L.length)L=serve(daRua);if(!L.length)L=serve(KM);let livre=L.filter(n=>!viz.includes(n));if(!livre.length)livre=serve(daRua).filter(n=>!viz.includes(n));if(!livre.length&&!F_.mo)livre=serve(KM).filter(n=>!viz.includes(n));const molde=esc(livre.length?livre:L,2),m=MO[molde];
    const vz=todas.filter(v=>v.molde&&hyp(v.l.x-l.x,v.l.z-l.z)<12),dif=(lista,n,cam)=>{const q=lista.filter(t=>!vz.some(v=>v[cam]===t||cam==='par'&&t[0]===TIJOLO&&v.par[0]===TIJOLO));return esc(q.length?q:lista,n);};
    const ter=dif(F_.ter,3,'ter'),par=m.empena===3?[TIJOLO,esc([[.95,.88,.82],[.80,.70,.64]],4)]:!m.pai&&!m.tabua?ter:dif(F_.par.filter(p=>p[0]!==TABUA),4,'par'),tel=m.palha?[PALHA,esc([[.98,.86,.64],[.72,.68,.60]],5)]:dif(F_.tel,5,'tel');
    return{l,molde,on,of,ter,par,tel,vi:dif(F_.vi,6,'vi'),po:dif(F_.po,7,'po'),pa:esc(F_.pa,8),em:of.em?EMB[of.em]:-1,ve:.15+.8*h(9),se:h(10),h};};
  const KR=1.42;/* a viga pede mais claro que a foto */
  AC.monta=(raiz,lotes,alturaDe,prende)=>{const t0=performance.now(),L=lotes.filter(AC.tem),C=AC.casas=[];L.forEach((l,i)=>C.push(ficha(l,i,C)));
    const W=7,D=new Float32Array(W*max(1,C.length)*4),poe=(i,c,...v)=>D.set(v,(i*W+c)*4),e=new THREE.Euler(0,0,0,'YXZ'),q=new THREE.Quaternion(),V=(a,b,c)=>new THREE.Vector3(a,b,c);
    /* lado à mostra: nenhum vizinho encostado que o cubra */
    const cobre=(l,s)=>{const ux=l.fz*s,uz=-l.fx*s,x=l.x+ux*(l.w/2+.5),z=l.z+uz*(l.w/2+.5);let n=0;for(const k of[-.34,0,.34]){const a=x+l.fx*l.d*k,b=z+l.fz*l.d*k;if(lotes.some(o=>o!==l&&abs((a-o.x)*o.fx+(b-o.z)*o.fz)<o.d/2&&abs(-(a-o.x)*o.fz+(b-o.z)*o.fx)<o.w/2&&o.an>=l.an))n++;}return n===3;};
    C.forEach((c,i)=>{const{l,h}=c,y=alturaDe(l),sy=.95+h(11)*.12,re=l.casa?1:.965+h(12)*.035;/* recuo desigual: a fila deixa de ser régua */
      l.y=y;l.m=c.molde;l.h=(3.2+2.75*(l.an-1))*sy;c.y=y;c.x=l.x;c.z=l.z;const ld=(MO[c.molde].fd||10),torto=l.casa?0:(h(13)-.5)*.022;
      c.m=new THREE.Matrix4().compose(V(l.x-l.fx*l.d*(1-re)/2,y,l.z-l.fz*l.d*(1-re)/2),q.setFromEuler(e.set(0,Math.atan2(l.fx,l.fz),0)),V(l.w/LW,sy,l.d*re/ld));if(torto)c.m.multiply(new THREE.Matrix4().set(1,torto,0,0,0,1,0,0,0,0,1,0,0,0,0,1));
      const bits=(l.casa&&l.casa.dentroInfo?1:0)/* só quem abre traz a própria porta */+(cobre(l,-1)?2:0)+(cobre(l,1)?4:0);
      poe(i,0,c.ter[0],c.par[0],c.tel[0],c.se);poe(i,1,...c.ter[1],bits);poe(i,2,...c.par[1],c.ve);poe(i,3,...c.vi.map(v=>v*KR),0);poe(i,4,...c.po,max(0,c.em));poe(i,5,...c.tel[1],0);poe(i,6,...c.pa,0);
      /* casa que abre: a porta de verdade (88f) ganha a tinta do dono */const po=l.casa&&l.casa.dentroInfo&&l.casa.dentroInfo.porta;if(po)for(const o of po.children){const a=o.geometry.attributes.color;if(!a||a.count>24||o.geometry.parameters.height<1)continue;const k=.8+h(30+o.id%4)*.35;for(let j=0;j<a.count;j++)a.setXYZ(j,...c.po.map(v=>v*1.9*k));a.needsUpdate=true;}});
    const T=new THREE.DataTexture(D,W,max(1,C.length),THREE.RGBAFormat,THREE.FloatType);T.needsUpdate=true;U.tF.value=T;
    /* malhas: um desenho por molde e distância; uma por peça de ofício */
    const malha=(g,mat,n,nome,som)=>{const o=new THREE.InstancedMesh(g,mat,max(1,n));g.setAttribute('aId',new THREE.InstancedBufferAttribute(new Float32Array(max(1,n)),1));o.name=nome;o.userData={keep:true};o.castShadow=som;if(som)o.customDepthMaterial=AC.matS;o.receiveShadow=true;o.frustumCulled=false;o.count=0;raiz.add(o);return o;};
    const B=AC.B=[];AC.tri={};for(const k of KM){const G=C.map((c,i)=>i).filter(i=>C[i].molde===k);if(!G.length)continue;const g=[molde(MO[k],true),molde(MO[k],false)];AC.tri[k]=g.map(a=>a.userData.tri);B.push({G,o:[malha(g[0],AC.matP,G.length,'casa:'+k,true),malha(g[1],AC.matL,G.length,'casaLonge:'+k,true)],z:g[0].userData.z});}
    const PE=AC.PE=[];for(const k of KP){const A=[];C.forEach((c,i)=>{const{l,h}=c,m=MO[c.molde],larga=!/^(Beco|Ponte)/.test(l.via),chao=!!CHAO[k],deChao=c.of.pc.filter(p=>!p||CHAO[p]);if(k==='placa'?c.em<0:!c.of.pc.includes(k)||chao&&deChao[h(20)*deChao.length|0]!==k)return;/* uma coisa só na calçada de cada casa */if(chao&&(!larga||l.casa))return;if(k==='toldo'&&m.terreo!=='loja')return;
        if((k==='meadas'||k==='redes')&&/^Beco/.test(l.via))return;/* beco estreito: o pano fecharia a passagem */
        /* presa à frente da casa, sem esticar com ela */const s=l.w/LW,sy=l.h/(3.2+2.75*(l.an-1)),re=hyp(c.m.elements[8],c.m.elements[9],c.m.elements[10])*(m.fd||10)/2,bz=/meadas|redes/.test(k)?(m.bal||0)*(l.an>2?1:1):0,ox=k==='placa'?.12:0;if(k==='meadas'&&l.an<3||k==='redes'&&l.an<2)return;
        const fx=l.fx,fz=l.fz,cx=c.m.elements[12],cz=c.m.elements[14];if(chao&&prende){/* o que fica na calçada segura o passo */const[a,b]=CHAO[k],e=min(1,s),q_=u=>[cx+fx*(re+.42)+fz*u*e,cz+fz*(re+.42)-fx*u*e];prende([...q_(a+.3),...q_(b-.3),.34]);}A.push({i,x:l.x,z:l.z,m:new THREE.Matrix4().compose(V(cx+fx*(re+bz)+fz*ox*s,c.y,cz+fz*(re+bz)-fx*ox*s),q.setFromEuler(e.set(0,Math.atan2(fx,fz),0)),V(chao||/placa/.test(k)?min(1,s):s,sy,1))});});
      if(!A.length)continue;sem=700+KP.indexOf(k)*13;const o=Obra();PC[k](o);AC.tri['+'+k]=[o.tri(),A.length];PE.push({A,o:malha(o.geo(),AC.matP,A.length,'oficio:'+k,k!=='redes')});}
    AC.ms=performance.now()-t0;return C.length;};
  AC.PERTO=52;AC.PECA=44;
  /* mesma conta da cidade: quem entra no quadro, e com que detalhe */
  AC.escolhe=(fr,bo,c,tudo)=>{let vp=0,vl=0;for(const{G,o}of AC.B){const n=[0,0];for(const i of G){const a=AC.casas[i],d=hyp(a.x-c.x,a.z-c.z);if(d>45&&!tudo){bo.center.set(a.x,16,a.z);bo.radius=16+d*.13;if(!fr.intersectsSphere(bo))continue;}const v=d<AC.PERTO?0:1;o[v].setMatrixAt(n[v],a.m);o[v].geometry.attributes.aId.array[n[v]++]=i;}for(const v of[0,1]){o[v].count=n[v];o[v].visible=n[v]>0;if(n[v]){o[v].instanceMatrix.needsUpdate=true;o[v].geometry.attributes.aId.needsUpdate=true;}}vp+=n[0];vl+=n[1];}
    for(const{A,o}of AC.PE){let n=0;for(const a of A){if(hyp(a.x-c.x,a.z-c.z)>AC.PECA)continue;o.setMatrixAt(n,a.m);o.geometry.attributes.aId.array[n++]=a.i;}o.count=n;o.visible=n>0;if(n){o.instanceMatrix.needsUpdate=true;o.geometry.attributes.aId.needsUpdate=true;}}
    return[vp,vl];};
}
