/* ---------- V8.89x — AMBIENTE DA ILHA 1: O CHÃO ----------
   Oito fotos de chão e pedra (Poly Haven, CC0) numa textura em camadas, com o relevo de cada uma.
   Perto (células das estradas) e longe (quadros de 448 m) usam a MESMA função de cor: a emenda some.
   Só pesa onde a terra é nova; cidades, estradas e o miolo antigo ficam como são. */
{
  const {ss,clamp}=V8,I=V8.ilha,NM=512,LT=17920;
  /* os picos ganham aresta e canaleta: só acima de 120 m, dentro da cordilheira; vale, trilha e cidade não mudam.
     31/12: a aresta é arredondada (valor absoluto suave) e a canaleta miúda baixou de 17 para 10 m, porque o vinco seco virava lâminas na malha de 7 a 28 m */
  {const g=groundH,{fbm,noise}=V8;groundH=(x,z)=>{const h=g(x,z);if(h<112||z>-1500)return h;const k=I.cordK(x,z)*ss(112,230,h);if(k<=0)return h;const t=ss(60,120,I.trilha(x,z)[0])*ss(70,170,I.rio(x,z)[0]);if(t<=0)return h;
    const wx=x+(noise(x*.013,z*.013+4)-.5)*46,wz=z+(noise(x*.013+8,z*.013)-.5)*46,ua=fbm(wx*.0105+3,wz*.0105+9,3)*2-1,ub=noise(wx*.034+1,wz*.034+6)*2-1,a=1-(Math.sqrt(ua*ua+.0625)-.25)/.781,b=1-(Math.sqrt(ub*ub+.09)-.3)/.744;return h+k*t*((a*a-.62)*78+(b-.5)*10);};}
  /* mapa da ilha: R quanto a terra é nova, G bosque, B metros até a água /510, A .5 + cordilheira/2 − secura/2 */
  const md=new Uint8Array(NM*NM*4);
  for(let j=0;j<NM;j++)for(let i=0;i<NM;i++){const x=((i+.5)/NM-.5)*LT,z=((j+.5)/NM-.5)*LT,k=(j*NM+i)*4;md[k+3]=128;const s=I.costa(x,z);if(s<-90)continue;let pc=1;for(const c of[V8.noroeste.F,V8.nordeste.F,V8.oeste.F,V8.sudeste.F])pc*=ss(330,600,Math.hypot(x-c.x,z-c.z));
    const t=I.tn(x,z),n=x*x+z*z<4.2e6?0:Math.max(t,ss(420,260,s)*pc);md[k]=n*255;md[k+1]=I.bosque(x,z)*255;md[k+2]=clamp(s/510,0,1)*255;md[k+3]=clamp(.5+.5*I.cordK(x,z)-.5*n*I.secoK(x,z),0,1)*255;}
  const mk=new THREE.DataTexture(md,NM,NM,THREE.RGBAFormat);mk.minFilter=mk.magFilter=THREE.LinearFilter;mk.needsUpdate=true;
  /* segundo mapa: R cinza, G brejo, B areia, A gelo */
  const mb=new Uint8Array(NM*NM*4);for(let j=0;j<NM;j++)for(let i=0;i<NM;i++){const x=((i+.5)/NM-.5)*LT,z=((j+.5)/NM-.5)*LT;['cinza','brejo','areia','gelo'].forEach((n,q)=>mb[(j*NM+i)*4+q]=V8.relevo.peso(n,x,z)*255);}
  const mq=new THREE.DataTexture(mb,NM,NM,THREE.RGBAFormat);mq.minFilter=mq.magFilter=THREE.LinearFilter;mq.needsUpdate=true;
  /* camadas 0-7 cor, 8-15 relevo: urze com pedra, relva, capim seco, chão de bosque, rocha, falésia com musgo, neve, cascalho */
  /* 16 a 19: pele e veio das serras (89zl); 20 a 22: máscaras de neve das serras frias (89xa); 23 e 24: água, caminho e turfa dos alagados (89xb) */const S=512,NC=8,D=new Uint8Array(S*S*4*(NC*2+9)),ar=new THREE.DataArrayTexture(D,S,S,NC*2+9);ar.wrapS=ar.wrapT=THREE.RepeatWrapping;ar.minFilter=THREE.LinearMipmapLinearFilter;ar.magFilter=THREE.LinearFilter;ar.generateMipmaps=true;ar.anisotropy=8;
  D.fill(128);const gn={value:Array.from({length:NC},()=>new THREE.Vector3(4,4,4))};
  const U=V8.chaoU={ar:{value:ar},mk:{value:mk},mq:{value:mq},gn,neveK:{value:1}};
  const im=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=u;});
  const pronto=Promise.all(Array.from({length:NC*2},(_,k)=>im(ILHA_TEX['chao'+(k%NC)+(k<NC?'-c':'-n')]))).then(L=>{const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});
    L.forEach((q,k)=>{g.drawImage(q,0,0,S,S);const d=g.getImageData(0,0,S,S).data;D.set(d,k*S*S*4);if(k<NC){const m=[0,0,0];for(let i=0;i<d.length;i+=4)for(let e=0;e<3;e++)m[e]+=(d[i+e]/255)**2;gn.value[k].set(...m.map(v=>S*S/v));}});ar.needsUpdate=true;U.ok=1;}).catch(e=>{console.error('Chão da ilha',e);U.ok=1;});
  (V8.obras=V8.obras||[]).push({perto:()=>true,monta:()=>{},pronta:()=>!!U.ok});
  /* ---- o paredão frio (27/12) ----
     Uma função só para a rocha da cidade de Hrafnvik (88v) e para a da ilha em volta. Coordenada da cidade, em metros.
     Bancos de 9 a 17 m que não fecham linha, juntas em dois rumos que trocam de lugar a cada banco, bloco com face e tom próprios,
     neve só no degrau e gelo que escorre dele. Tudo em escala fixa: nada muda com a distância, só a largura mínima da fenda.
     K cor, T inclinação da face, ne neve, ge gelo. */
  const PAREDAO=V8.paredaoGL=`
    #define PF_NEVE vec3(.47,.505,.55)
    #define PF_GELO vec3(.235,.315,.365)
    float pfH(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
    /* período 16 nos dois casos: quem tem lugar para mais uma textura (a cidade, 89yg) lê o sorteio pronto numa tabela de 16³; o chão da ilha, que não tem, faz a conta. O desenho é o mesmo */
    #ifdef PF_TAB
    float pfN(vec3 p){vec3 i=floor(p),f=p-i;return textureLod(tPf,(i+f*f*(3.-2.*f)+.5)*.0625,0.).r;}
    #else
    /* os oito sorteios do cubo de uma vez: mesmo resultado de pfH em cada canto, com um terço da conta */
    float pfN(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);i=mod(i,16.);vec3 j=mod(i+1.,16.);vec2 x=fract(vec2(i.x,j.x)*.1031),y=fract(vec2(i.y,j.y)*.1030),z=fract(vec2(i.z,j.z)*.0973);
      vec4 a=x.xyxy,b=y.xxyy,s=a+b,e=a*(b+33.33)+b*(a+33.33),d0=e+z.x*(z.x+33.33),d1=e+z.y*(z.y+33.33);vec4 h=mix(fract((s+2.*d0)*(z.x+d0)),fract((s+2.*d1)*(z.y+d1)),f.z);vec2 g=mix(h.xz,h.yw,f.x);return mix(g.x,g.y,f.y);}
    #endif
    void paredao(vec3 p,vec3 n,float D,out vec3 K,out vec3 T,out float ne,out float ge){
      float a1=pfN(p*vec3(.019,.013,.019)),a2=pfN(p*.087+9.),a3=D<240.?pfN(p*.47+3.):.5,pe=1.-abs(n.y);
      vec3 q=p+vec3(a1-.5,a2-.5,.5-a1)*vec3(16.,7.,16.);
      float yb=q.y/13.+a1*2.2;yb+=.40*sin(yb*2.1+a1*5.);/* bancos de altura desigual */float lv=floor(yb),fy=yb-lv;/* 0 no pé do banco, 1 na quina de cima */
      float k1=dot(q,vec3(.92,.13,.38))/9.+pfH(vec3(lv,3.,1.))*7.,k2=dot(q,vec3(-.42,.08,.90))/11.+pfH(vec3(lv,8.,2.))*7.;
      vec3 id=vec3(floor(k1),floor(k2),lv);float f1=k1-id.x,f2=k2-id.y,h0=pfH(id+.5),h1=pfH(id+17.5),h2=pfH(id+41.5);
      /* o bloco racha de novo, cada um do seu jeito */
      float m1=abs(f1-.28-.44*h1)*9.,m2=abs(fy-.25-.5*h2)*13.,lado=step(f1,.28+.44*h1),h3=pfH(id+vec3(7.*lado,3.,29.));
      float w=.05+D*.0011,jn=min(min(f1,1.-f1)*9.,min(f2,1.-f2)*11.),fe=1.-smoothstep(w,w*3.+.16,jn+(a3-.5)*.5),fi=max((1.-smoothstep(w*.6,w*1.8+.09,m1+(a3-.5)*.4))*step(.35,h2),(1.-smoothstep(w*.6,w*1.8+.09,m2+(a3-.5)*.5))*step(.45,h1))*(1.-smoothstep(120.,320.,D));
      T=vec3(h0-.5,(h1-.5)*.45,h2-.5)*.50+vec3(h3-.5,0.,.5-h3)*.24;T*=pe*mix(1.,.5,smoothstep(60.,380.,D));/* de longe o bloco não pode virar xadrez */
      K=mix(vec3(.100,.104,.110),vec3(.184,.182,.175),clamp(h0*.38+a2*.50+(h3-.5)*.18+(a3-.5)*.25,0.,1.));
      K*=.80+.42*a1;K*=mix(1.,.74,smoothstep(.80,.97,fy)*(1.-smoothstep(.97,1.,fy)));/* sombra debaixo da quina */
      /* cada ruído custa oito sorteios: só se faz a conta onde ela muda a cor */K*=1.-.62*max(fe>.004?fe*(.22+.78*smoothstep(.25,.80,pfN(p*vec3(.045,.10,.045)+17.))):0.,fi*.55)*pe;/* fenda que abre e fecha, não coluna */
      /* água que marcou a pedra: poucas, finas, a partir da quina */
      {float vk=smoothstep(.05,.45,fy)*pe;if(vk>.01)K*=1.-.34*smoothstep(.70,.82,pfN(vec3(p.x*.42,p.y*.016+lv*3.,p.z*.42)))*vk;}
      /* neve: no degrau, grossa aqui, ausente ali; e onde a face já olha para cima */
      float gn=pfN(vec3(p.x*.055,lv*3.7,p.z*.055)),th=max(.004,.30*smoothstep(.47,.82,gn+(pfH(vec3(lv,5.,11.))-.62)*.5)*(.40+.60*h0)*smoothstep(-.28,.24,n.y+.10*a2));/* há banco que quase não guarda neve *//* nunca zero: 0/0 pintava a pedra de preto */
      ne=(1.-smoothstep(th*.45,th,fy+(a3-.5)*.10+(a2-.5)*.08))*smoothstep(.045+D*.00012,.10+D*.00022,th);/* neve fina demais para a distância some: virava fio branco em volta do bloco. Na face a pique a faixa afina; antes ficava transparente e lia como remendo cinza */
      ne=max(ne,smoothstep(.40,.60,n.y+(a2-.5)*.34+(a3-.5)*.14));ne=max(ne,(fe*.5+fi*.4)*smoothstep(.55,.75,gn)*step(.3,n.y+a3*.5)*.7);if(ne>.002&&ne<.998){/* a borda da neve segue o ruído, não o triângulo da malha */float nb=D<420.?pfN(p*.21+31.):.5;ne=smoothstep(.16,.78,ne+((a3-.5)*.55+(nb-.5)*.75)*4.*ne*(1.-ne));}
      /* gelo: cortina que nasce debaixo da quina e desce em dedos de comprimento diferente */
      float ic=pe>.3?pfN(vec3(p.x*.050+11.,lv*5.3,p.z*.050)):0.,le=smoothstep(.64,.92,ic)*.95;ge=0.;
      if(le>.01&&pe>.3){/* o fio fino some antes de ficar menor que um ponto da tela */float lo=1.-smoothstep(35.,130.,D),r=pfN(vec3(p.x*.36,p.y*.030,p.z*.36)),r2=lo>0.?mix(.5,pfN(vec3(p.x*1.5,p.y*.06,p.z*1.5)),lo):.5;ge=smoothstep(-.04,.16+D*.0009,fy-(1.-le)-(r-.45)*.85-(r2-.5)*.20)*smoothstep(.3,.6,pe);T=mix(T,vec3(r2-.5,0.,.5-r2)*.55+vec3(r-.5,0.,.5-r)*.35,ge);ge*=(.62+.30*r2-.16*smoothstep(120.,420.,D))*(.18+.82*smoothstep(.30,.60,r));/* dedos com pedra entre eles, não placa inteira */}
      ge*=1.-ne;T*=1.-.8*ne;}
  `;
  /* ---- a função de cor, igual nos dois materiais ---- */
  /* em volta de Anathelion a pedra tem ferro: o paredão e o cascalho puxam para o vermelho da montanha */
  const FE=V8.MORV?`{float mv=1.-smoothstep(800.,1180.,length(p.xz-vec2(5930.,-230.)));if(mv>0.){vec3 ver=mix(vec3(1.22,.90,.78),vec3(1.72,.82,.58),smoothstep(.40,.64,n1*.45+n3*.30+.25*fract(p.y/12.+n1*2.4)));c*=mix(vec3(1.),ver,mv*rk);c*=mix(vec3(1.),vec3(1.34,.92,.74),mv*cs*(1.-rk));/* relva queimada: palha, oliva e ferrugem em manchas largas, no lugar do verde da ilha */float lv=dot(c,vec3(.30,.55,.15));vec3 rv=mix(mix(vec3(1.42,.97,.52),vec3(1.22,1.00,.58),smoothstep(.45,.62,n3)),vec3(1.68,.80,.46),smoothstep(.44,.62,n1*.6+n2*.4));c=mix(c,lv*rv,mv*.96*(1.-rk)*(1.-cs));}}`:'';
  /* o desenho das manchas de ferrugem e oliva foi aprovado em 27/12, 13h58; às 17h23 o ruído da ilha mudou (planície sem repetição) e as tirou do lugar. Em volta de Anathelion vale o ruído de antes */
  const RUIDO=(t,q)=>V8.MORV?`{float mq_=smoothstep(800.,1180.,length(${q}-vec2(5930.,-230.)));if(mq_<1.){n1=mix(texture2D(${t},${q}*.011).r,n1,mq_);n2=mix(texture2D(${t},${q}*.067+.3).r,n2,mq_);}}`:'';
  const GL=`uniform highp sampler2DArray ar;uniform sampler2D mk,mq;uniform vec3 gn[8];vec2 ilN;float ilR,ilD;${PAREDAO}
    float ilH(vec2 a){a=fract(a*vec2(.1031,.1130));a+=dot(a,a.yx+33.33);return fract((a.x+a.y)*a.x*7.13);}float ilV(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(ilH(i),ilH(i+vec2(1,0)),f.x),mix(ilH(i+vec2(0,1)),ilH(i+1.),f.x),f.y);}
    vec3 ilT(int k,vec2 u,vec2 a,vec2 b){vec3 c=textureGrad(ar,vec3(u,float(k)),a,b).rgb;return min(c*c*gn[k],vec3(3.));}
    vec2 ilB(int k,vec2 u,vec2 a,vec2 b){return textureGrad(ar,vec3(u,float(k+8)),a,b).xy*2.-1.;}
    /* só o grão da foto, sem as manchas largas dela: a mancha caía no mesmo lugar em cada azulejo e cruzava com a onda do vento, em xadrez (28/12). Lida virada, para a fileira não acompanhar a onda */
    float ilG(int k,vec2 w,float e,vec2 a,vec2 b){const mat2 m=mat2(.454,.891,-.891,.454);vec2 u=m*w*e;vec3 c=textureGrad(ar,vec3(u,float(k)),m*a*e,m*b*e).rgb,g=textureLod(ar,vec3(u,float(k)),5.).rgb;const vec3 l=vec3(.333);return clamp(dot(c*c,l)/max(.004,dot(g*g,l)),.2,2.2);}
    /* duas leituras da mesma foto, em escala e giro diferentes, trocadas por ruído: não se vê o azulejo */
    vec3 ilP(int k,vec2 w,float e,vec2 gx,vec2 gy,float n){mat2 m=mat2(.788,.616,-.616,.788)*.61;float q=smoothstep(.40,.60,n);vec3 a=vec3(0.);if(q<.99)a=ilT(k,w*e,gx*e,gy*e);if(q>.01)a=mix(a,ilT(k,m*w*e+.37,m*gx*e,m*gy*e),q);return a;}
    /* w posição, n normal, M mapa, n1 e n2 ruídos largo e curto, d distância do olho */
    vec3 ilhaCor(vec3 p,vec3 n,vec4 M,float n1,float n2,float n3,float d){
      ilR=.95;vec2 w=p.xz,gx=dFdx(w),gy=dFdy(w);/* o chão inteiro lê as fotos num plano levemente torcido: a fileira de azulejo não fecha linha em lugar nenhum */w+=(vec2(ilV(w/34.+3.),ilV(w.yx/34.+17.))-.5)*11.+(vec2(ilV(w/9.+5.),ilV(w.yx/9.+11.))-.5)*1.8;float seco=clamp(1.-M.a*2.,0.,1.),cd=clamp(M.a*2.-1.,0.,1.),pt=1.-smoothstep(60.,170.,d),pr=1.-smoothstep(9.,26.,d),lj=smoothstep(30.,120.,d);/* lj: ao longe o relevo da foto, de seis a vinte metros, virava fileira penteada na encosta: some, e fica o relevo do morro */
      vec4 Q=texture(mq,w/${LT}.+.5);float se=clamp((seco-Q.b-.45*Q.r)/.65,0.,1.),ds=smoothstep(.2,.7,Q.b);${V8.MORV?'float mvL=smoothstep(800.,1180.,length(p.xz-vec2(5930.,-230.)));se*=mvL;/* a terra de ferro de Anathelion, aprovada em 27/12, não é deserto: o chão pardo começa onde ela acaba */':'const float mvL=1.;'}float de=max(ds,smoothstep(.2,.6,se));ilD=de;/* se: deserto rochoso; ds: areia; de: qualquer dos dois */
      float sl=1.-n.y+(n2-.5)*.07+(n1-.5)*.05,rk=smoothstep(.17+.05*ds,.30+.06*ds,sl),cs=smoothstep(.09+.05*ds,.17+.05*ds,sl)*(1.-rk);
      cs=max(cs,cd*smoothstep(70.,120.,p.y+(n1-.5)*70.)*(1.-rk)*.85);
      float bo=smoothstep(.25,.6,M.g+(n2-.5)*.35)*(1.-rk);
      /* relva: a foto larga dá as manchas do morro, a miúda dá a folha de perto */
      /* camada que vai ficar inteira debaixo de outra não é pintada: areia, cascalho, charco e paredão cobrem a relva (28/12, um terço do custo do chão) */
      float ka=0.;/*CHARCO*/float sb=step(Q.g,.02)/* a poça do brejo muda o brilho mesmo por baixo */,kSe=smoothstep(.12,.55,se+(n2-.5)*.4)*step(.02,se)*sb,kAr=smoothstep(.12,.55,Q.b+(n2-.5)*.4)*step(.02,Q.b)*sb,cobA=max(ka,rk*sb*step(ka,.001)),cobB=max(cobA,kAr);
      vec3 c=vec3(0.);ilN=vec2(0.);if(max(cobB,kSe)<.999){
      vec3 lg=ilP(0,w,1./19.,gx,gy,n1);if(lj<1.)ilN=ilB(0,w/19.,gx/19.,gy/19.)*.9*(1.-lj);
      lg=mix(vec3(dot(lg,vec3(.333))),lg,.45);lg=mix(vec3(1.),lg,.16);/* a mancha clara da foto lia como camuflagem: fica só um resto dela */vec3 re=lg*vec3(.124,.134,.072);if(pt>0.){vec3 f=ilT(1,w/2.6,gx/2.6,gy/2.6);f=mix(vec3(dot(f,vec3(.333))),f,.35);re*=mix(vec3(1.),f*.55+.45,pt);ilN=mix(ilN,ilB(1,w/2.6,gx/2.6,gy/2.6),pt*.6);}
      re*=mix(vec3(.80,.86,.80),vec3(1.24,1.12,.98),smoothstep(.30,.70,n3));
      /* quem varia o gramado é o lugar: palha no lombo, musgo escuro na baixa, e terra nua em clareira de borda rasgada */
      {float se=smoothstep(.42,.70,n3*.55+n1*.45),mu=smoothstep(.56,.34,n3*.6+n2*.4);re=mix(re,dot(re,vec3(.4,.5,.1))*vec3(1.30,1.10,.66),se*.55);re*=mix(vec3(1.),vec3(.66,.76,.62),mu*.7);
        float te=smoothstep(.585,.665,n2*.62+n1*.38+sl*.35)*(1.-rk);if(te>.01){vec3 e=lj<1.?ilT(3,w/3.7,gx/3.7,gy/3.7):vec3(0.);/* a foto de 3,7 m era a fileira penteada das encostas: ao longe fica só a cor da terra, com a mancha do ruído */e=mix(e,vec3(.62+.60*n1),lj)*vec3(.112,.094,.062);re=mix(re,e,te*.80);if(pt>0.)ilN=mix(ilN,ilB(3,w/3.7,gx/3.7,gy/3.7),te*pt);}}
      /* a planície tem lugares, não um tapete: charneca de urze no lombo ventado, palha no alto seco, relva funda na dobra úmida. As manchas são largas, de borda rasgada, e nenhuma se repete */
      if(mvL>0.){vec2 a=mat2(.86,.51,-.51,.86)*w;float z1=ilV(a/210.)*.62+ilV(a.yx/83.+7.)*.38+(n1-.5)*.22,z2=ilV(a/137.+31.)*.6+ilV(a.yx/46.+3.)*.4+(n2-.5)*.20,lu=dot(re,vec3(.35,.5,.15));
        float ur=smoothstep(.56,.68,z1+(n2-.5)*.30)*(1.-smoothstep(.10,.2,sl)*.5),pa=smoothstep(.55,.70,z2)*(1.-ur),fu=smoothstep(.44,.30,z2)*(1.-ur);
        vec3 uz=mix(vec3(1.02,.80,.66),vec3(.70,.72,.46),smoothstep(.35,.65,n2));re=mix(re,lu*uz*(.62+.45*n2),ur*.80*mvL);re=mix(re,lu*vec3(1.42,1.20,.74),pa*.55*mvL);re=mix(re,re*vec3(.60,.74,.58),fu*.65*mvL);}
      if(seco>0.){vec3 e=mix(ilP(2,w,1./5.5,gx,gy,n1),vec3(.64+.56*n1),lj)*vec3(.215,.185,.125)*(.8+.4*n3);re=mix(re,e,seco*smoothstep(.12,.42,n2+seco*.35));}
      c=re;
      /* brejo: turfa escura e encharcada, com poça; cinza: pó escuro com veio claro; areia: ondulada pelo vento */
      if(Q.g>.02){float k=smoothstep(.15,.6,Q.g+(n2-.5)*.4);vec3 e=mix(ilP(3,w,1./5.,gx,gy,n1),vec3(.60+.64*n1),lj)*vec3(.062,.060,.036);float po=smoothstep(.56,.66,n1*.6+n2*.4)*smoothstep(.06,.02,sl);e=mix(e,vec3(.030,.034,.028),po*.7);c=mix(c,mix(re*vec3(.72,.80,.60),e,smoothstep(.36,.60,n3*.5+n2*.5)+po*.5),k);ilR=mix(ilR,.35,po*k);}
      if(Q.r>.02){float k=smoothstep(.12,.6,Q.r+(n2-.5)*.4);vec3 e=mix(ilP(7,w,1./7.,gx,gy,n1),vec3(.60+.64*n1),lj*.8);e=vec3(dot(e,vec3(.333)))*mix(vec3(.040,.038,.038),vec3(.105,.100,.096),smoothstep(.45,.72,n1*.5+n3*.5));c=mix(c,e,k);ilN=mix(ilN,ilB(7,w/7.,gx/7.,gy/7.)*.8,k);}
      }
      /* deserto rochoso: planície de cascalho pardo, barro claro nas baixas, entulho ferroso ao pé das pedras e palha rala */
      if(se>.02&&cobB<.999){float k=smoothstep(.12,.55,se+(n2-.5)*.4),z1=ilV(w/170.+4.)*.6+ilV(w.yx/61.+9.)*.4+(n1-.5)*.25,z2=ilV(w.yx/118.+21.)*.62+ilV(w/39.+2.)*.38+(n2-.5)*.22;
        float ca=smoothstep(.42,.66,ilV(w/19.+6.)*.6+ilV(w.yx/7.3)*.4+(n2-.5)*.3)*.85+.08;/* o cascalho vem em mancha; no meio é barro batido com grão miúdo */vec3 e=mix(vec3(1.),mix(ilP(7,w,1./3.3,gx,gy,n1),vec3(.80+.36*n1),lj*.85),ca);e=mix(vec3(dot(e,vec3(.333))),e,.25);if(pr>0.)e*=mix(1.,ilG(7,w,1.27,gx,gy)*.38+.62,pr);
        vec3 t=mix(vec3(.196,.162,.118),vec3(.262,.219,.158),smoothstep(.50,.68,z1));t=mix(t,vec3(.160,.128,.098),smoothstep(.55,.70,z2)*.75);t=mix(t,vec3(.232,.196,.118),smoothstep(.40,.28,z2)*.6);
        c=mix(c,e*t*(.80+.40*n3),k);ilN=mix(ilN,ilB(7,w/3.3,gx/3.3,gy/3.3)*.75*ca*(1.-lj)+ilB(7,w*1.27,gx*1.27,gy*1.27)*.45*pr,k);}
      /* areia: crista clara, baixa com cascalho escuro, mancha parda; a ondulação do vento é torcida, some em manchas e nunca fecha régua */
      if(Q.b>.02&&cobA<.999){float k=smoothstep(.12,.55,Q.b+(n2-.5)*.4);vec2 v=vec2(w.x*.8+w.y*.6,w.y*.8-w.x*.6);float z1=ilV(v/vec2(190.,120.)+3.)*.6+ilV(v.yx/57.+8.)*.4+(n1-.5)*.2,rg=smoothstep(.57,.70,ilV(w/150.+13.)*.6+ilV(w.yx/43.+5.)*.4+(n2-.5)*.18)*(1.-smoothstep(.03,.09,sl));
        vec3 e=mix(vec3(.312,.248,.158),vec3(.398,.326,.216),smoothstep(.36,.64,z1));e=mix(e,vec3(.285,.212,.140),smoothstep(.60,.74,n3*.5+n2*.5)*.55);e*=.86+.28*n1;
        float mi=(1.-smoothstep(12.,42.,d))*smoothstep(.26,.48,ilV(w/23.+1.)),me=(1.-smoothstep(50.,150.,d))*smoothstep(.38,.62,ilV(w/71.+6.)),/* as três ondas seguem a mesma linha torcida: com torção própria elas se cruzavam em xadrez */li=v.x+(ilV(v/31.+2.)*.6+ilV(v.yx/14.+9.)*.4-.5)*7.,f1=li*13.+ilV(v/vec2(1.7,4.))*2.6,f2=li*2.1+1.3,o1=sin(f1),o2=sin(f2),f3=li*5.2+ilV(v/vec2(5.,9.))*2.4,o3=sin(f3),/* a crista quebra no comprimento e some em clareiras */qb=.30+1.05*smoothstep(.22,.78,ilV(vec2(li*.55,v.y*.16)+4.)),mm=(1.-smoothstep(55.,165.,d))*smoothstep(.34,.66,ilV(w/47.+17.)*.6+ilV(w.yx/17.+3.)*.4)*qb;/* f3: a onda de um metro, que se lê a cem passos */
        e*=1.+o1*.07*mi+o2*.022*me+o3*.06*mm;if(pt>0.){/* grão: sem ele a duna na sombra ficava lisa como cera */e*=mix(1.,ilG(7,w,.57,gx,gy)*.24+.76,pt);if(pr>0.)e*=mix(1.,ilG(3,w,1.7,gx,gy)*.26+.74,pr);}vec2 rn=vec2(.8,.6)*(cos(f1)*.34*mi+cos(f2)*.07*me+cos(f3)*.30*mm);if(pr>0.)rn+=ilB(3,w*2.1,gx*2.1,gy*2.1)*.22*pr;
        if(rg>.01){vec3 g=mix(ilP(7,w,1./3.9,gx,gy,n2),vec3(.70+.5*n1),lj);g=mix(vec3(1.),mix(vec3(dot(g,vec3(.333))),g,.25),.7)*vec3(.246,.200,.138);e=mix(e,g,rg*.7);rn=mix(rn,ilB(7,w/3.9,gx/3.9,gy/3.9)*.45*(1.-lj),rg*.7);}
        c=mix(c,e,k);ilN=mix(ilN,rn,k);}
      if(bo>0.){vec3 e=ilP(3,w,1./4.2,gx,gy,n1);/* de longe a foto de 4 m virava fileira no morro: entra a mesma foto maior e virada, com mancha de ruído */float lb=smoothstep(12.,48.,d);if(lb>0.)e=mix(e,ilP(3,w.yx,1./17.3,gx.yx,gy.yx,n2)*(.74+.52*n1),lb*.85);e*=vec3(.082,.074,.042);c=mix(c,e,bo);ilN=mix(ilN,ilB(3,w/4.2,gx/4.2,gy/4.2),bo*pt);}
      if(cs>0.){vec3 e=ilP(7,w,1./6.,gx,gy,n1)*vec3(.132,.124,.110);vec2 cb=ilB(7,w/6.,gx/6.,gy/6.);/* de perto, o cascalho em tamanho de mão */if(pr>0.){e*=mix(vec3(1.),ilT(7,w*.71,gx*.71,gy*.71)*.65+.35,pr);cb+=ilB(7,w*.71,gx*.71,gy*.71)*pr*.8;}e*=mix(vec3(1.),mix(vec3(1.88,1.64,1.30),vec3(2.15,1.85,1.38),ds),de);if(lj>0.)e=mix(e,(ilP(4,w.yx,1./41.,gx.yx,gy.yx,n2)*.5+.5)*vec3(.132,.124,.110)*(.62+.76*n1)*mix(vec3(1.),mix(vec3(1.88,1.64,1.30),vec3(2.15,1.85,1.38),ds),de),lj*.9);c=mix(c,e,cs*.9*(1.-.5*de-.3*ds));ilN=mix(ilN,cb*(1.-lj),cs*(1.-.55*de-.3*ds));}
      ilR=min(ilR,.95);
      if(rk>0.){/* paredão: a foto em pé, dos dois lados, pelo rumo da encosta */
        vec3 bw=pow(abs(n),vec3(3.));bw.y*=.35;bw/=bw.x+bw.y+bw.z;vec3 e=vec3(0.);vec2 bb=vec2(0.);vec3 q=p,qx=dFdx(p),qy=dFdy(p);
        const float g=1./15.;/* escala que muda com a distância comprime a foto em linha ondulada, a "textura magnética" de 27/12: aqui ela é fixa, e longe entra a segunda leitura, de 40 m */
        int kp=cd>.5||de>.35?4:5;float lo=smoothstep(45.,170.,d);/* longe, duas leituras em escala e giro diferentes: o paredão não vira azulejo */
        if(bw.x>.08){vec3 t=ilT(kp,q.zy*g,qx.zy*g,qy.zy*g);if(lo>0.)t=mix(t,(t+ilT(4,q.yz*g*.37+.3,qx.yz*g*.37,qy.yz*g*.37)*1.4)*.42,lo);e+=t*bw.x;bb+=ilB(kp,q.zy*g,qx.zy*g,qy.zy*g)*bw.x;}
        if(bw.z>.08){vec3 t=ilT(kp,q.xy*g,qx.xy*g,qy.xy*g);if(lo>0.)t=mix(t,(t+ilT(4,q.yx*g*.37+.6,qx.yx*g*.37,qy.yx*g*.37)*1.4)*.42,lo);e+=t*bw.z;bb+=ilB(kp,q.xy*g,qx.xy*g,qy.xy*g)*bw.z;}
        if(bw.y>.08){e+=ilT(4,q.xz*g,qx.xz*g,qy.xz*g)*bw.y;bb+=ilB(4,q.xz*g,qx.xz*g,qy.xz*g)*bw.y;}
        e/=max(.01,bw.x*step(.08,bw.x)+bw.y*step(.08,bw.y)+bw.z*step(.08,bw.z));
        if(pt>0.){vec2 u=(bw.x>bw.z?q.zy:q.xy)*.28,a=(bw.x>bw.z?qx.zy:qx.xy)*.28,b=(bw.x>bw.z?qy.zy:qy.xy)*.28;e*=mix(vec3(1.),ilT(4,u,a,b)*.6+.4,pt);bb+=ilB(4,u,a,b)*pt*.7;/* e a fratura miúda a um passo da pedra */if(pr>0.){u=u.yx*3.6+.21;a=a.yx*3.6;b=b.yx*3.6;e*=mix(vec3(1.),ilT(4,u,a,b)*.6+.4,pr);bb+=ilB(4,u,a,b).yx*pr*.7;}}
        {/* encosta média não é paredão: ao longe a foto em pé virava hachura. O penhasco de verdade guarda o desenho */float me=lj*(1.-smoothstep(.34,.52,1.-n.y));bb*=1.-.92*me;e=mix(e,vec3(.62+.60*n1)*mix(vec3(1.),e,.18),me*.85);}
        float gr=dot(e,vec3(.333)),gr0=gr;e=mix(vec3(gr),e,mix(.55,.12,cd))*mix(vec3(.128,.126,.112),vec3(.118,.120,.126),cd);
        /* paredão do deserto: arenito e granito pardos em camadas deitadas, sem limo */
        if(de>0.){float ca=ilV(vec2(p.y*.55+n1*4.+(p.x+p.z)*.03,3.))*.6+ilV(vec2(p.y*1.7+n2*2.,9.))*.4;vec3 t=mix(vec3(.236,.196,.148),vec3(.318,.258,.174),ds)*mix(1.,mix(.72,1.20,smoothstep(.32,.66,ca)),smoothstep(.32,.55,1.-n.y));e=mix(e,mix(vec3(1.),vec3(clamp(gr,.35,1.5)),mix(.62,.26,lj))*t,de);/* de longe a mancha escura da foto lia como sujeira */}
        e*=.82+.36*n1;
        /* em volta de Hrafnvik o paredão é o mesmo da cidade: quando um fura o outro, a pedra continua */
        {vec2 h=.7071068*vec2(p.x-1640.+p.z+3100.,p.z+3100.-p.x+1640.),q=abs(h-vec2(-40.,-20.));float hw=smoothstep(520.,400.,max(q.x,q.y*1.25));if(hw>0.){vec3 K,T;float ne,ge;paredao(vec3(h.x,p.y+6.,h.y),vec3(.7071068*(n.x+n.z),n.y,.7071068*(n.z-n.x)),d,K,T,ne,ge);
          vec3 o=K*(.42+.62*clamp(gr0,0.,1.8));o=mix(o,PF_NEVE,ne);o=mix(o,PF_GELO,ge);e=mix(e,o,hw);ilR=mix(ilR,.42,ge*hw*rk);bb=mix(bb,bb*.5*(1.-max(ne,ge))-vec2(T.x-T.z,T.x+T.z)*.55,hw);}}
        c=mix(c,e,rk);ilN=mix(ilN,bb*1.3,rk);}
      ${FE}
      float hn=mix(p.y-70.,p.y,cd)+smoothstep(.28,.62,Q.a)*225./* a neve do chão chega onde a árvore e a pedra já estão nevadas */+(n1-.5)*80.+(n2-.5)*26.+(n3-.5)*34.,nv=smoothstep(84.,224.,hn)/* 31/12: a faixa era de 72 m de altura e virava linha seca no capim; agora 140 m, com um ruído a mais na borda */*smoothstep(.50,.74,n.y+(n2-.5)*.30)*(1.-smoothstep(.12,.5,Q.r)*(1.-smoothstep(.35,.95,Q.a)))*(1.-ds)*(1.-de*smoothstep(430.,330.,p.y));/* e no deserto não neva *//* na cinza da caldeira a neve não para */
      /* o vento raspa a neve do alto das ondas: aparece a terra gelada, em faixas */nv*=1.-.88*smoothstep(.57,.70,n2*.62+n3*.30+.12*sin(w.x*.21+w.y*.34+n1*9.))*smoothstep(.02,.10,sl+.05*n1);
      if(nv>0.){float cr=.5+.5*sin((w.x*.42+w.y*.91)*.62+n1*15.+n2*5.);/* o risco preto da foto some; ficam a crista que o vento deixa e o fundo azulado */vec3 e=mix(vec3(1.),ilP(6,w,1./9.,gx,gy,n1),.62)*mix(vec3(.36,.42,.51),vec3(.54,.565,.60),smoothstep(.25,.75,n3*.6+n2*.4))*(1.-.26*pt*smoothstep(.45,.95,cr))*(.80+.34*n2);c=mix(c,e,nv);ilN=mix(ilN,ilB(6,w/9.,gx/9.,gy/9.)*1.9+ilB(6,w/2.1,gx/2.1,gy/2.1)*1.2*pt+vec2(.42,.91)*(cos((w.x*.42+w.y*.91)*.62+n1*15.+n2*5.)*.46*pt+cos((w.x*.42+w.y*.91)*.13+n1*11.)*.34),nv);ilR=mix(ilR,.75,nv);}
      return c;}`;
  /* ---- perto ---- */
  {const m=V8.chaoLonge,o=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{o(sh,r);Object.assign(sh.uniforms,U);let f=sh.fragmentShader;const a='float flatK=smoothstep(0.965';if(f.split(a).length!==2)throw new Error('chão de perto: gancho mudou');
    /* onde a terra nova cobre tudo, o barro, o capim, a laje e a rocha da terra antiga não são lidos */
    const cob=(x,y)=>{if(f.split(x).length!==2)throw new Error('chão de perto: gancho da cobertura: '+x.slice(0,40));f=f.replace(x,()=>y);};
    cob('vec2 gx=dFdx(w),gy=dFdy(w);vec3 md=texture2D(mD,w*0.23).rgb,gd=vec3(0.1);if(s.g<0.92)',`vec2 gx=dFdx(w),gy=dFdy(w);bool cobre=s.r<.004&&s.g<.004&&vMix.z<.6&&texture(mk,w/${LT}.+.5).r>.56;vec3 md=vec3(.16),gd=vec3(0.1);if(!cobre)md=textureGrad(mD,w*0.23,gx*0.23,gy*0.23).rgb;if(!cobre&&s.g<0.92)`);
    cob('if(s.b+(n2-0.5)*0.5>0.17&&s.g<0.92)','if(!cobre&&s.b+(n2-0.5)*0.5>0.17&&s.g<0.92)');
    cob('hasR=vMix.x>0.06;','hasR=!cobre&&vMix.x>0.06;');
    cob('vec3 nm=texture2D(mN,w*0.23).xyz;','vec3 nm=vec3(.5,.5,1.);if(!cobre)nm=textureGrad(mN,w*0.23,gx*0.23,gy*0.23).xyz;');
    f=f.replace('varying vec3 vMix;',GL+'varying vec3 vMix;').replace('float pud=max(','float pud=(1.-ilSeca)*max(').replace(a,`float ilSeca=0.;{vec4 M=texture(mk,w/${LT}.+.5),Qe=texture(mq,w/${LT}.+.5);ilSeca=max(smoothstep(.10,.35,Qe.b),max(smoothstep(.2,.5,Qe.r),(1.-smoothstep(.15,.45,M.a))*smoothstep(0.,.3,M.r)))*(1.-uWet);/* terra seca não guarda poça */float fora=smoothstep(1500.,2050.,length(w)),arK=fora*smoothstep(.2,.6,Qe.b);
        /* a estrada das terras novas é terra batida com cascalho, na cor do bioma, e não barro com folha */
        {float ke=max(smoothstep(0.,.55,M.r),fora)*pW*(1.-cW)*(1.-rW)*.94;if(ke>.01){vec3 e=ilP(7,w,1./3.4,dFdx(w),dFdy(w),n1);e=mix(vec3(dot(e,vec3(.333))),e,.35);e=mix(e,vec3(.9),.6*smoothstep(.15,.6,Qe.b));
          vec3 t=mix(vec3(.150,.122,.092),vec3(.092,.086,.082),smoothstep(.15,.6,Qe.r));t=mix(t,vec3(.292,.236,.156),smoothstep(.15,.6,Qe.b));t=mix(t,vec3(.085,.078,.066),smoothstep(.2,.6,Qe.g));col=mix(col,e*t*(.78+.44*n1),ke);}}
        M.r=max(M.r,arK);/* a areia vai até o pé da cidade */
        /* paredão da terra antiga: a foto vinha de cima e esticava em risca. Ali entra a pedra em pé das terras novas; a vila e o entorno ficam como são */
        float paK=smoothstep(.10,.20,1.-normalize(vWN).y+(n2-.5)*.05)*smoothstep(420.,560.,length(w));M.r=max(M.r,paK);
        if(M.r>.004){float n3=texture2D(nz,w*.0031).r;float n1_=n1,n2_=n2;${RUIDO('nz','w')}vec3 e=ilhaCor(vWP,normalize(vWN),M,n1,n2,n3,distance(vWP,cameraPosition));n1=n1_;n2=n2_;
        pW*=mix(1.,smoothstep(.10,.40,s.r+(n2-.5)*.2),smoothstep(0.,.5,M.r));float k=smoothstep(.0,.55,M.r)*(1.-smoothstep(1.02,1.75,vMix.z+(n2-.5)*.5)*(1.-rW*.8)*(1.-arK))*(1.-pW*.92);col=mix(col,e,k);nm.xy=mix(nm.xy,ilN,k);nm.z=mix(nm.z,.8,k);cW*=1.-k;}}
      `+a);sh.fragmentShader=f;};m.customProgramCacheKey=()=>'v8chaoL-ilha';m.needsUpdate=true;}
  /* ---- longe ---- */
  {const LG=V8.longeCosta,ad=LG.add;LG.add=function(o){const m=o.material;if(m&&!m.userData.ilhaF){m.userData.ilhaF=1;const oo=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{oo(sh,r);Object.assign(sh.uniforms,U);
      sh.fragmentShader=GL+`float ruF(sampler2D t,vec2 w,float f,float o){vec2 g=vec2(texture2D(t,w*.0017+.1).r,texture2D(t,w*.0017+.6).r)-.5;float a=texture2D(t,w*f+o+g*1.7).r,b=texture2D(t,mat2(.8,.6,-.6,.8)*w*f*.618+.41-g).r;return clamp((a+b-1.)*.72+.5,0.,1.);}`+sh.fragmentShader.replace('#include <specularmap_fragment>',`#include <specularmap_fragment>
       {vec4 M=texture(mk,vWp.xz/${LT}.+.5);float n1,n2,n3=texture2D(nzS,vWp.xz*.0031).r;/* a conta cara do ruído novo só onde ele vale */${V8.MORV?'if(length(vWp.xz-vec2(5930.,-230.))>800.)':''}{n1=ruF(nzS,vWp.xz,.011,0.);n2=ruF(nzS,vWp.xz,.067,.3);}${V8.MORV?'else n1=n2=0.;':''}${RUIDO('nzS','vWp.xz')}
        vec3 e=ilhaCor(vWp,normalize(vWn),M,n1,n2,n3,vDs)*(.84+.32*n1);
        /* copa vista de longe: o bosque escurece e fica com grão de árvore */
        float bo=smoothstep(.2,.55,M.g)*smoothstep(500.,1000.,vDs);e=mix(e,vec3(.036,.047,.028)*(.55+n2),bo*.85);${V8.MORV?'{float mv=1.-smoothstep(800.,1180.,length(vWp.xz-vec2(5930.,-230.)));e=mix(e,mix(vec3(.052,.046,.028),vec3(.082,.046,.028),smoothstep(.45,.62,n2))*(.55+n2),bo*.85*mv);}':''}
        float su=smoothstep(3300.,3750.,vWp.z)*smoothstep(-2350.,-1750.,vWp.x)*smoothstep(3750.,3050.,vWp.x),y=vWp.y+1.5+(n2-.5)*1.2,sx=(1.-smoothstep(mix(-3.5,-1.4,su),mix(-2.3,.2,su),y))*step(M.b,.45);
        vec3 px=mix(vec3(.118,.112,.102),vec3(.052,.050,.047),1.-smoothstep(-6.,-5.1,y))*(.7+n2*.6);
        e=mix(e,px,sx);float ck=max(smoothstep(0.,.55,M.r),smoothstep(.30,.12,1.-normalize(vWn).y)*step(4.2e6,dot(vWp.xz,vWp.xz)));e*=mix(1.45,1.,smoothstep(0.,.55,M.r));diffuseColor.rgb=mix(diffuseColor.rgb,e,ck);ilN*=ck;}`).replace('normal=normalize(normal+(viewMatrix*vec4(bp,0.0)).xyz);','normal=normalize(normal+(viewMatrix*vec4(bp*(1.-.74*ilD)+vec3(ilN.x,0.,ilN.y)*.7*fdR,0.0)).xyz);')
       /* este material não recebe o reflexo do céu que o chão de perto e as cidades recebem: na sombra, a parede a pique caía em preto. A neve deitada já estava certa */
       .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse+=diffuseColor.rgb*uHor*.45*(1.-.85*smoothstep(.45,.85,normalize(vWn).y));');};m.customProgramCacheKey=()=>'v8serra-ilha';m.needsUpdate=true;}return ad.call(this,o);};}
  /* capim vivo não nasce no paredão, no cascalho nem na neve da terra nova */
  {const o=I.pele;I.pele=(R,x,z)=>{const s=I.costa(x,z);if(s>90&&I.trilha(x,z)[0]>8)R.t*=1-ss(.1,.6,I.tn(x,z));/* a terra nua do deserto antigo não invade a terra nova */o(R,x,z);if(R.g>.05&&x*x+z*z>4.2e6)R.g*=1-.96*ss(.15,.5,V8.relevo.peso('areia',x,z));if(R.g>.05)R.g*=1-.93*ss(.2,.6,V8.relevo.peso('seco',x,z)*ss(800,1180,Math.hypot(x-5930,z+230)));if(R.g>.05&&I.tn(x,z)>.3){R.g*=(1-.96*ss(.15,.5,V8.relevo.peso('areia',x,z)))*(1-.88*ss(.15,.5,V8.relevo.peso('cinza',x,z)));const y=groundH(x,z),a=groundH(x+1.5,z)-y,b=groundH(x,z+1.5)-y,sl=Math.hypot(a,b)/1.5;R.g*=ss(.62,.38,sl)*(1-I.bosque(x,z)*.5);if(I.cordK(x,z)>.3)R.g*=ss(105,60,y);}return R;};}
  V8.ambiente={U,pronto,mk};
}
