/* ---------- AFOGADO E ENFORCADO: OS CORPOS, A CORDA E O MOVIMENTO ----------
   Gerado por ferramentas/mortos.py a partir de previas/inimigos/mortos. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;const PESC=.100;
  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};
  const S1=(()=>{const doVazio=V8.vazio.materias;
    /* Superfícies do Afogado e do Enforcado. O pano, o couro e a madeira são os do Vazio; a pele é outra: uma encharcada, outra pendurada ao vento. */
    
    /* água de margem: tudo molhado, limo nas dobras, barro só no pé */
    const AGUA=(k=1,m=1)=>`{float ve=smoothstep(.50,.76,n1*.45+n2*.30+n4*.30)*smoothstep(1.35,.55,vB.y+(n2-.5)*.5),ba=smoothstep(.20,.02,vB.y+(n2-.5)*.22+(n4-.5)*.10);cc=mix(cc,vec3(.050,.062,.026)*(.45+.8*n4),ve*${(.55*k).toFixed(2)});cc=mix(cc,vec3(.050,.040,.028)*(.4+.6*n4),ba*${(.85*m).toFixed(2)});gMe*=1.-ve*.8;gRu=mix(gRu,.30,ba);gH+=ba*.0012*n4;}`;
    /* poeira de estrada e fezes de corvo no ombro */
    const PO=(k=1,m=1)=>`{float ba=smoothstep(.50,.0,vB.y+(n2-.5)*.3)*${(.35*m).toFixed(2)},co=smoothstep(.71,.78,mn(vec3(vB.x*36.,vB.y*7.,vB.z*36.)))*smoothstep(1.05,1.40,vB.y)*smoothstep(.02,.10,abs(vB.x))*${(.7*k).toFixed(2)};cc=mix(cc,vec3(.105,.085,.062)*(.5+.6*n4),ba);cc=mix(cc,vec3(.42,.41,.36),co*.75);gRu=mix(gRu,.95,max(ba,co));}`;
    const materias=(TX,q)=>{const M=doVazio(TX,{pre:q?'enf-':'afo-',lodo:q?PO:AGUA,mais:({roupa,mt,junta,lodo})=>{const uni={uni:{uFo:{value:TX.gente}},topo:'uniform sampler2D uFo;'},foto=`vec3 fo=texture2D(uFo,vE.xy).rgb;float fl=dot(fo,vec3(.35,.5,.15)),fh=texture2D(uFo,vE.xy,-1.).g;`;
      const molha=m=>{const f=m.onBeforeCompile;return m;};
      const M=q?{
        /* pergaminho no tronco; sangue que desceu para as mãos e os pés; rosto roxo acima da corda */
        pele:junta(mt('pele','couro',{e:.075,ganho:1,sat:0,rel:.5}),`{${foto}float rosto=smoothstep(${(1.515+PESC*.5).toFixed(3)},${(1.545+PESC*.6).toFixed(3)},vB.y+.02*(n2-.5))*step(abs(vB.x),.14),pend=max(smoothstep(.62,.12,vB.y+(n2-.5)*.22),smoothstep(.36,.58,abs(vB.x)+(n2-.5)*.12)*step(.7,vB.y));
          cc=vec3(.92,.83,.66)*(.17+.60*pow(fl,1.0));cc*=mix(.82,1.12,lu*1.4);float ma=smoothstep(.42,.70,n1*.4+n2*.4+n3*.2);cc=mix(cc,cc*vec3(.62,.52,.44),ma*.7);
          {float le=dot(cc,vec3(.3,.5,.2));cc=mix(cc,le*vec3(.64,.48,.55),pend*(.75+.25*ma));cc=mix(cc,le*mix(vec3(.80,.68,.72),vec3(.44,.30,.36),smoothstep(.30,.66,n1*.4+n2*.6)),rosto*.92);}float su=smoothstep(.012,.0,abs(vB.y-${(1.503+PESC*.42).toFixed(3)}-.012*sin(atan(vB.x,vB.z)))-.010)*step(abs(vB.x),.075);cc=mix(cc,vec3(.060,.022,.018),su*.8);gH-=su*.004;
          float ve=abs(mn(vB*21.+3.)-.5);cc=mix(cc,cc*vec3(.45,.40,.52),smoothstep(.05,.0,ve)*.5*max(pend,rosto*.7));/* bicada: buraco escuro de beira seca */float bi=smoothstep(.745,.80,mn(vB*29.+7.)*.7+n4*.3)*(1.-rosto*.4);cc=mix(cc,mix(vec3(.105,.040,.026),vec3(.030,.010,.009),smoothstep(.2,.9,bi)),smoothstep(0.,.35,bi));gH-=bi*.0018;
          float so=smoothstep(.36,.85,(1.-vC.y)+n4*.18);cc=mix(cc,vec3(.040,.026,.018),so*.75);gRu=mix(.52,.78,lu)-rosto*.10;float ru=mn(vB*vec3(46.,120.,46.));gH+=.0010*(fh-.4)+.0008*ru*ru;}`+lodo(.5,.7),uni),
        olho:junta(mt('olho','couro',{e:.12,ganho:1,sat:0,rel:0}),`{vec2 q=vec2(abs(vB.x)-.029,vB.y-${(1.6435+PESC).toFixed(4)});float r=length(q),v=smoothstep(.10,.0,abs(mn(vB*420.)-.5));cc=mix(vec3(.44,.36,.27),vec3(.33,.030,.022),max(v*.7,smoothstep(.010,.016,r)));cc=mix(cc,vec3(.10,.085,.075),smoothstep(.0068,.0056,r));cc=mix(cc,vec3(.012),smoothstep(.0036,.0028,r));gRu=.12;}`),
        lingua:junta(mt('lingua','couro',{e:.05,ganho:1,sat:0,rel:.8}),`{cc=mix(vec3(.030,.010,.016),vec3(.010,.005,.009),n4*.6+lu*.5);gRu=.34;gH+=.0009*n4;}`),
        camisa:roupa('camisa','linho',{ganho:.78,cor:[1,.88,.68],e:.28,y0:.60,tira:.26,furo:.735,manga:.40}),calca:roupa('calca','canhamo',{ganho:.56,cor:[.92,.74,.58],e:.32,y0:.17,tira:.20,furo:.755}),
        cabelo:junta(mt('cabelo','feltro',{e:.2,ganho:.05,sat:.3,rel:.4}),`{float f=mn(vB*vec3(260.,18.,260.));cc=mix(vec3(.040,.026,.015),vec3(.105,.076,.046),f)*(.7+.5*n4);gRu=.62;}`),
        tabua:junta(mt('tabua','viga',{e:.40,ganho:.62,sat:.45,rel:1.6}),`{cc*=mix(1.15,.55,n3);cc=mix(cc,vec3(.012,.009,.007),vE.x*.93);gRu=.82;gH-=vE.x*.0016;}`)
      }:{
        /* encharcada: cera cinza-verde, veia que mancha em galho, pele que descolou em placa */
        pele:junta(mt('pele','couro',{e:.075,ganho:1,sat:0,rel:.45,env:1.2}),`{${foto}float ma=smoothstep(.44,.72,n1*.45+n2*.35+n3*.2);cc=vec3(.66,.67,.56)*(.17+.60*pow(fl,1.05));cc*=mix(.88,1.10,lu*1.3);cc=mix(cc,cc*vec3(.62,.70,.52),ma*.75);
          float v1=abs(mn(vB*11.+n2*1.2+3.)-.5),v2=abs(mn(vB*25.+n4*.8+9.)-.5);float ve=max(smoothstep(.045,.0,v1),smoothstep(.040,.0,v2)*.7)*smoothstep(.36,.60,n1*.6+n2*.4);cc=mix(cc,vec3(.090,.115,.100)*(.6+.8*fl),ve*.72);
          float li=smoothstep(.52,.76,mn(vB*6.5+11.)*.7+n4*.3);cc=mix(cc,cc*vec3(.74,.50,.62),li*.65);/* placa solta */float pl=mn(vB*9.+21.)*.62+mn(vB*31.)*.26+n4*.12,op=smoothstep(.640,.652,pl),be=smoothstep(.612,.640,pl)*(1.-op);op*=step(vB.y,1.50);be*=step(vB.y,1.50);cc=mix(cc,mix(vec3(.225,.105,.080),vec3(.115,.045,.040),n4)*(.65+.6*lu),op);cc=mix(cc,cc*1.35+vec3(.05,.05,.035),be*.8);gH+=be*.0022-op*.0016+op*.0010*n4;
          float so=smoothstep(.38,.85,(1.-vC.y)+n4*.15);cc=mix(cc,vec3(.032,.036,.024),so*.80);/* água corre em fios */float fi=smoothstep(.55,.80,mn(vec3(vB.x*70.,vB.y*5.,vB.z*70.)));gRu=mix(.30,.12,fi)+op*.05+ma*.06;gH+=.0009*(fh-.4)+fi*.0007;}`+lodo(.8,.9),uni),
        olho:junta(mt('olho','couro',{e:.12,ganho:1,sat:0,rel:0}),`{vec2 q=vec2(abs(vB.x)-.0315,vB.y-1.6435);cc=mix(vec3(.46,.46,.40),vec3(.30,.33,.31),smoothstep(.0068,.0050,length(q)));cc=mix(cc,cc*vec3(.6,.42,.38),smoothstep(.35,.75,n4)*.5);gRu=.06;}`),
        solta:Object.assign(junta(mt('solta','couro',{e:.05,ganho:1,sat:0,rel:.8}),`{float r=n2*.4+mn(vB*70.)*.6;if(vE.y>1.-.5*r||abs(vE.x-.5)>.5-.20*r*r)discard;cc=mix(vec3(.46,.47,.36),vec3(.26,.27,.20),n4)*(.75+.4*lu);gRu=.24;gH+=.0014*mn(vB*140.);}`),{side:2}),
        camisa:roupa('camisa','linho',{ganho:.34,cor:[.86,.92,.76],e:.28,y0:.72,tira:.18,furo:.77,manga:.43}),calca:roupa('calca','feltro',{ganho:.30,cor:[.72,.76,.70],e:.34,y0:.13,tira:.16,furo:.78}),
        cabelo:junta(mt('cabelo','feltro',{e:.2,ganho:.05,sat:.3,rel:.4,env:1.3}),`{float f=mn(vB*vec3(260.,18.,260.));cc=mix(vec3(.010,.010,.008),vec3(.034,.032,.020),f);gRu=.16;}`),
        concha:junta(mt('concha','couro',{e:.05,ganho:1,sat:0,rel:.3}),`{cc=mix(vec3(.055,.042,.028),vec3(.20,.165,.11),mn(vB*300.));gRu=.30;}`)};
      M.cabelo.side=2;/* pano molhado brilha e escurece */if(!q)for(const n of['camisa','calca']){const f=M[n].onBeforeCompile;M[n].onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('gRu=max(gRu,.80);','gRu=mix(.58,.36,smoothstep(.4,.7,n2));cc*=.80;gH*=.55;');};const k=M[n].customProgramCacheKey;M[n].customProgramCacheKey=()=>(k?k.call(M[n]):'')+'molhado';}
      return M;}});M.alga.side=2;return M;};
    return{materias};})();
  const S2=(()=>{const DO_VAZIO=V8.vazio.OSSOS;
    const q2=Math.SQRT1_2,PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos,exp}=Math;
    const TIPOS=['Afogado de margem','Enforcado de estrada'],ESCALAS=[.985,.97];
    const sobe=o=>{const r={};for(const n in o){const[p,q]=o[n];r[n]=[p,n==='cabeca'||p==='cabeca'?[q[0],q[1]+PESC,q[2]]:q];}return r;};
    const OSSOS_A=DO_VAZIO,OSSOS_E=sobe(DO_VAZIO),OSSOS=[OSSOS_A,OSSOS_E];
    /* o nó fica atrás da orelha esquerda dele; é daí que a corda sobe */
    const NO=[.066,1.548+PESC*.62,-.052];
    /* ---- corda ---- fio de pontos: o de baixo é o nó; o de cima, o galho (ou nada, se foi cortada). Não estica, tomba no chão, pesa. */
    class Corda{constructor(T3,mat,{n=22,elo=.12,r=.0135}={}){Object.assign(this,{n,elo,r,P:[],Q:[],topo:null});const N=7,g=this.geo=new T3.BufferGeometry(),I=[],U=[];for(let i=0;i<=n;i++)for(let k=0;k<=N;k++)U.push(k/N,i*elo/.10);for(let i=0;i<n;i++)for(let k=0;k<N;k++){const a=i*(N+1)+k,b=a+N+1;I.push(a,a+1,b,b,a+1,b+1);}this.N=N;const pa=new T3.BufferAttribute(new Float32Array((n+1)*(N+1)*3),3),na=new T3.BufferAttribute(new Float32Array((n+1)*(N+1)*3),3);pa.setUsage(T3.DynamicDrawUsage);na.setUsage(T3.DynamicDrawUsage);g.setAttribute('position',pa);g.setAttribute('normal',na);g.setAttribute('uv',new T3.Float32BufferAttribute(U,2));g.setIndex(I);this.m=new T3.Mesh(g,mat);this.m.frustumCulled=false;this.m.castShadow=true;this.X=()=>new T3.Vector3();this.C=T3.Vector3;}
      /* estende de a (nó) até b (galho) */estende(a,b){this.P=[];this.Q=[];for(let i=0;i<=this.n;i++){const p=a.clone().lerp(b,i/this.n);this.P.push(p);this.Q.push(p.clone());}this.desenha();}
      anda(dt,no,topo,chao){const{P,Q,n}=this;if(!P.length)return;const g=9.8*dt*dt;for(let i=1;i<=n;i++){const p=P[i],v=p.clone().sub(Q[i]).multiplyScalar(.985);if(v.length()>.25)v.setLength(.25);Q[i].copy(p);p.add(v);p.y-=g;}
        const el=topo?max(.02,min(this.elo,this.solta||this.elo)):this.elo;for(let k=0;k<14;k++){P[0].copy(no);if(topo)P[n].copy(topo);for(let i=0;i<n;i++){const a=P[i],b=P[i+1],d=b.clone().sub(a),l=d.length()||1e-5;if(l<=el&&topo)continue;d.multiplyScalar((l-el)/l*.5);if(i)a.add(d);else b.sub(d);if(i+1<n||!topo)b.sub(d);}
          if(chao)for(let i=1;i<=n;i++){const y=chao(P[i].x,P[i].z)+this.r;if(P[i].y<y){P[i].y=y;Q[i].x=mix(Q[i].x,P[i].x,.3);Q[i].z=mix(Q[i].z,P[i].z,.3);}}}P[0].copy(no);if(topo)P[n].copy(topo);this.desenha();}
      desenha(){const{P,n,N,r}=this,a=this.geo.attributes.position,b=this.geo.attributes.normal,u=new this.C(1,0,0),t=new this.C(),x=new this.C(),y=new this.C();for(let i=0;i<=n;i++){t.copy(P[min(n,i+1)]).sub(P[max(0,i-1)]).normalize();x.copy(u).addScaledVector(t,-u.dot(t));if(x.lengthSq()<1e-4)x.set(0,0,1).addScaledVector(t,-t.z);x.normalize();u.copy(x);y.crossVectors(t,x);for(let k=0;k<=N;k++){const w=-k/N*2*PI,c=cos(w),s=sin(w),j=i*(N+1)+k,nx=x.x*c+y.x*s,ny=x.y*c+y.y*s,nz=x.z*c+y.z*s;a.setXYZ(j,P[i].x+nx*r,P[i].y+ny*r,P[i].z+nz*r);b.setXYZ(j,nx,ny,nz);}}a.needsUpdate=b.needsUpdate=true;}}
    
    /* ---- pose ---- a do Cavaleiro, mais mandíbula, garra e pescoço solto */
    function poseK(C,p){poseC(C,{vis:[0],lam:[0,-1,.1],...p},null);const c=C.rotDe('cabeca').clone();C.gira('mandibula',c.multiply(eul((p.boca[0]+(C.q?9:3))*G,p.boca[1]*G,p.boca[1]*.6*G)));C.gira('garraE',C.rotDe('maoE').clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),-p.garra[0]*G)));return C;}
    return{TIPOS,ESCALAS,OSSOS,NO,Corda,poseK};})();
  const S3=(()=>{const VAGO=V8.vazio.VAGO,DO_VAZIO=V8.vazio.MOV,{amostra}=KA;
    /* Movimentos do Afogado (0) e do Enforcado (1). Mesma escrita do Vazio: segundos, metros no corpo de 1,78 m, graus; o pé só anda quando a chave manda.
       Afogado: a água dentro dele chega depois do corpo. Enforcado: tudo nele obedece à corda; anda na ponta do pé como se ainda pendesse. alto = altura do pé acima do chão. */
    
    const PI=Math.PI,{sin,cos,min,max,abs,floor}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
    const PENDE=2.15;/* altura do pé do Enforcado no galho, já em metros do jogo ÷ escala */
    const mov=(base,ks)=>{let a=base;return ks.map(([t,d])=>{a={...a,...d};return[t,a];});};
    const soma=(a,b)=>a.map((v,i)=>v+(b[i]||0)),z=(v,d)=>[v[0],v[1],v[2]+d,...v.slice(3)],DE=(p,d)=>{const q={...p};for(const c of['bacia','peE','peD','maoD','maoE'])if(p[c])q[c]=z(p[c],d);return q;};
    /* andar de quem não levanta o pé (arr) ou de quem mal encosta (ponta) */
    const passo=(v,cic,B,{larg=.16,alt=.06,cai=.04,arr=0,ponta=0,y=B.bacia[1],bal=1}={})=>t=>{const L=v*cic,f=t/cic,pe=(fa,x,g)=>{const u=f+fa,n=floor(u),r=u-n,ap=.62;if(r<ap){const a=r/ap;return[x,ponta*.05,L*(n-fa+ap/2),g,ponta?mix(18,34,a):-7*ss(.14,0,a)+26*ss(.74,1,a)];}const q=(r-ap)/(1-ap),e=mix(q,ss(0,1,q),arr?.4:1),z0=(n-fa)*L+L*ap*.5;return[x,ponta*.05+alt*sin(PI*q)**.8,mix(z0,z0+L,e),g,ponta?mix(34,18,q):mix(26,-7,ss(0,.8,q))];};
      const a=f*2*PI,c=cos(a-.62*PI),s=sin(a-.62*PI),s2=sin(2*a-1.4),zb=v*t,p={...B};p.peE=pe(0,larg,B.peE[3]);p.peD=pe(.5,-larg,B.peD[3]);p.bacia=[B.bacia[0]-cai*c,y-.022*cos(2*a-.5),zb+B.bacia[2]+.02*s];p.rb=soma(B.rb,[0,-7*c*bal,-5*c*bal]);p.lomba=soma(B.lomba,[2*s2,2*c,4*c*bal]);p.peito=soma(B.peito,[2.5*s2,6*c,4*c*bal]);p.nuca=soma(B.nuca,[-3*s2,-2*c,3*s*bal]);p.cabeca=soma(B.cabeca,[5*s2,-3*c,-6*c*bal]);p.boca=soma(B.boca,[3*s2,c]);p.maoD=z(soma(B.maoD,[-.02*c,.014*s2,.08*c]),zb);p.maoE=z(soma(B.maoE,[-.02*c,.014*s2,-.08*c]),zb);p.garra=soma(B.garra,[5*s]);return p;};
    const R0={joelhoE:[0,0,0],joelhoD:[0,0,0],lam:[0,-1,.12],alto:[0]};
    /* golpe do Vazio num corpo mais largo; deitado, a barriga levanta a bacia */
    const largo=(k,l,ba)=>k.map(([t,p])=>{const q={...R0,...p,alto:[0]};for(const c of['peE','peD','maoE','maoD'])q[c]=[p[c][0]*l,...p[c].slice(1)];q.bacia=[p.bacia[0],p.bacia[1]+ba*ss(.42,.18,p.bacia[1]),p.bacia[2]];return[t,q];});
    
    /* ================= AFOGADO ================= */
    const AV={...VAGO,...R0,bacia:[0,.872,-.02],rb:[1,5,2],lomba:[-7,2,0],peito:[7,2,-2],nuca:[12,-2,3],cabeca:[14,-6,10],boca:[16,3],garra:[22],peE:[.175,0,.06,22,0],peD:[-.175,0,-.05,-26,0],maoD:[-.44,.83,.12],poloD:[-.9,-.2,-.6],maoE:[.45,.82,.14],face:[1,-.05,.3],poloE:[.9,-.2,-.6]};
    const AA={...AV,bacia:[0,.850,.0],rb:[8,0,1],lomba:[4,0,-1],peito:[10,0,-2],nuca:[-10,2,3],cabeca:[-16,2,7],boca:[24,3],garra:[6],peE:[.18,0,.14,16,0],peD:[-.18,0,-.16,-28,0],maoD:[-.46,.98,.34],maoE:[.44,1.02,.40]};
    const bambo=(p,t,k=1)=>{const a=sin(t*1.05),b=sin(t*.71+1),c=sin(t*2.3);return{...p,bacia:soma(p.bacia,[.018*a*k,-.006*abs(b)*k,.008*b*k]),lomba:soma(p.lomba,[1.2*b*k,0,2.0*sin(t*1.05-.6)*k]),peito:soma(p.peito,[1.4*b*k,1*a*k,1.6*sin(t*1.05-.9)*k]),nuca:soma(p.nuca,[1.5*c*k,3*b*k,0]),cabeca:soma(p.cabeca,[2.5*b*k,4*b*k,3*sin(t*1.05-1.2)*k]),boca:soma(p.boca,[3*c*k,0]),maoD:soma(p.maoD,[.012*a*k,0,.018*sin(t*1.05-1)*k]),maoE:soma(p.maoE,[.012*a*k,0,.018*sin(t*1.05-1.3)*k])};};
    const martelo=mov(AA,[[0,{}],[.38,{bacia:[0,.862,-.07],rb:[-4,0,1],lomba:[-8,0,0],peito:[-10,0,0],nuca:[8,0,3],cabeca:[2,0,8],boca:[34,2],maoE:[.30,1.50,.24],maoD:[-.30,1.48,.24],face:[.6,.2,.6],poloE:[.9,.1,.1],poloD:[-.9,.1,.1],garra:[30]}],[.70,{bacia:[0,.882,-.11],rb:[-8,0,0],lomba:[-13,0,0],peito:[-16,0,0],maoE:[.17,1.80,-.02],maoD:[-.17,1.78,-.02],garra:[60]}],[.86,{maoE:[.15,1.84,-.10],maoD:[-.15,1.82,-.10],bacia:[0,.888,-.12]}],
      [.96,{bacia:[0,.84,.04],rb:[14,0,0],lomba:[10,0,0],peito:[12,0,0],nuca:[-12,0,0],cabeca:[-14,0,4],maoE:[.15,1.46,.58],maoD:[-.15,1.44,.58]}],[1.06,{bacia:[0,.74,.17],rb:[32,0,0],lomba:[22,0,0],peito:[20,0,0],maoE:[.15,.66,.84],maoD:[-.15,.64,.84],boca:[10,0],poloE:[1,.1,-.3],poloD:[-1,.1,-.3]}],[1.13,{bacia:[0,.69,.19],rb:[37,0,0],maoE:[.17,.40,.78],maoD:[-.17,.38,.78]}],
      /* a barriga chega depois e leva mais um palmo */[1.30,{bacia:[0,.665,.21],lomba:[27,0,2],maoE:[.20,.36,.76]}],[1.62,{bacia:[0,.70,.17],rb:[32,0,1],nuca:[-4,0,3],cabeca:[4,0,10],boca:[20,3]}],[2.20,{...AA,bacia:[0,.80,.05],rb:[16,0,1],maoE:[.42,.86,.42],maoD:[-.44,.80,.38]}],[2.55,{...AA}]]);
    const varre=mov(AA,[[0,{}],[.40,{bacia:[.05,.850,-.04],rb:[4,30,2],lomba:[-2,12,0],peito:[4,18,2],nuca:[-8,-24,2],cabeca:[-12,-26,8],boca:[30,2],maoE:[.66,1.16,-.14],face:[.8,.2,-.4],poloE:[.4,-.4,-.9],maoD:[-.36,.96,.44],garra:[40]}],[.68,{bacia:[.06,.856,-.06],rb:[4,38,3],peito:[2,24,3],maoE:[.62,1.22,-.34]}],[.74,{maoE:[.64,1.22,-.34]}],[.84,{bacia:[.01,.83,.05],rb:[10,8,0],lomba:[4,0,0],peito:[8,2,0],nuca:[-10,-4,0],cabeca:[-14,-4,4],maoE:[.62,1.16,.42],face:[.6,0,.8],peD:[-.18,.03,-.04,-22,14]}],[.94,{bacia:[-.04,.815,.10],rb:[12,-22,-2],lomba:[6,-12,0],peito:[8,-20,-2],nuca:[-10,14,0],cabeca:[-12,16,4],maoE:[.10,1.08,.86],peD:[-.18,0,.12,-20,0]}],[1.04,{rb:[12,-34,-3],lomba:[6,-18,0],peito:[8,-28,-3],maoE:[-.34,.98,.62],poloE:[.7,.1,.7]}],[1.30,{bacia:[-.07,.80,.10],rb:[14,-40,-4],maoE:[-.42,.86,.46],boca:[12,4]}],[1.70,{rb:[12,-20,-1],peito:[10,-12,0],maoE:[.12,.86,.50],poloE:[.9,-.2,-.6]}],[2.15,{...DE(AA,.10),peD:[-.18,0,.12,-26,0],peE:AA.peE}]]);
    /* o que ele engoliu volta */
    const golfa=mov(AA,[[0,{}],[.28,{lomba:[14,0,0],peito:[20,0,0],nuca:[8,0,2],cabeca:[14,0,6],boca:[8,0],maoE:[.34,.98,.26],maoD:[-.34,.96,.26],face:[.2,.3,-1]}],[.62,{bacia:[0,.862,-.06],lomba:[-12,0,0],peito:[-14,0,0],nuca:[-14,0,2],cabeca:[-26,0,4],boca:[22,0],maoE:[.50,.94,.06],maoD:[-.50,.92,.06]}],[.76,{cabeca:[-30,0,3],boca:[40,0]}],[.86,{bacia:[0,.82,.09],rb:[16,0,0],lomba:[16,0,0],peito:[18,0,0],nuca:[-10,0,0],cabeca:[-10,0,3],boca:[52,0]}],[1.30,{rb:[20,0,0],lomba:[20,0,1],peito:[22,0,0],nuca:[-4,3,0],cabeca:[-2,4,4],boca:[48,0]}],[1.55,{boca:[26,3],cabeca:[16,0,10],nuca:[8,0,2],bacia:[0,.80,.09]}],[2.30,{...AA}]]);
    const DEIT=DO_VAZIO.tornozelo.k[0][1],[,QUATRO]=DO_VAZIO.investe.k.find(([t])=>t===1.95),BR={...R0,...DEIT,bacia:[0,.215,0],rb:[84,0,2],maoE:[.46,.05,.60],maoD:[-.46,.05,.62],peE:[.20,.065,-.88,16,84],peD:[-.20,.065,-.90,-18,84],alto:[0]};
    const nv=(p,d)=>{const q=DE(p,d);return q;};
    /* vem da água: uma mão, a outra, o joelho, o peso todo */
    const sobe=mov(BR,[[0,{}],[.55,{maoE:[.40,.20,.86],cabeca:[-20,10,6],nuca:[-14,0,2],boca:[26,2],garra:[-14]}],[.75,{maoE:[.36,.04,.98],garra:[50]}],[1.15,{bacia:[.02,.225,.22],maoD:[-.42,.20,.92]}],[1.35,{maoD:[-.38,.04,1.06],peE:[.21,.08,-.60,18,70],joelhoE:[.5,-.6,0]}],[1.95,{bacia:[0,.42,.42],rb:[64,0,3],lomba:[14,0,0],peito:[8,0,0],nuca:[-14,0,0],cabeca:[-8,0,12],peE:[.20,.06,.02,14,58],peD:[-.20,.06,-.04,-14,60],joelhoE:[0,-1,.2],joelhoD:[0,-1,.2],maoE:[.34,.05,1.02],maoD:[-.34,.05,1.06],boca:[34,3]}],[2.25,{bacia:[0,.44,.40],cabeca:[10,0,14],nuca:[4,0,0],boca:[44,0]}],
      [2.85,{bacia:[0,.58,.44],rb:[42,-4,2],peE:[.20,.08,.40,14,10],joelhoE:[0,.4,.2],maoD:[-.34,.44,.86],boca:[20,3]}],[3.05,{peE:[.20,0,.60,16,0],joelhoE:[0,0,0],maoE:[.30,.56,.80]}],[3.55,{bacia:[0,.74,.48],rb:[24,0,2],lomba:[10,0,0],peito:[12,0,0],peD:[-.19,.04,.18,-26,18],joelhoD:[0,0,0],maoE:[.42,.82,.72],maoD:[-.44,.80,.70]}],[4.15,{...nv(AA,.46),peE:[.20,0,.60,16,0],peD:[-.18,0,.30,-28,0]}],[4.5,{}]]);
    const secou=mov(AV,[[0,{}],[1.2,{lomba:[6,0,1],peito:[14,0,-2],nuca:[18,0,4],cabeca:[24,-4,14],bacia:[0,.862,.0],maoE:[.38,.80,.20],maoD:[-.38,.80,.18],boca:[8,2],garra:[36]}],[2.4,{cabeca:[27,-4,16],bacia:[0,.858,.0]}],[3.6,{cabeca:[25,-4,15]}]]);
    
    /* ================= ENFORCADO ================= */
    const EP={...VAGO,...R0,bacia:[0,.905,0],rb:[3,0,1],lomba:[3,0,-1],peito:[5,0,-2],nuca:[16,8,-13],cabeca:[25,10,-22],boca:[14,0],garra:[30],peE:[.085,-.015,-.03,14,50],peD:[-.075,-.03,-.05,-10,56],maoD:[-.245,.86,.03],poloD:[-.7,0,-.8],maoE:[.250,.85,.02],face:[1,-.05,.2],poloE:[.7,0,-.8],alto:[PENDE]};
    /* no chão: na ponta do pé, puxado pelo pescoço */
    const EA={...EP,bacia:[.01,.925,-.01],rb:[2,-4,2],lomba:[-3,0,2],peito:[-1,-2,3],nuca:[-12,6,-12],cabeca:[-4,6,-24],boca:[26,0],garra:[-4],peE:[.10,.05,.10,8,26],peD:[-.11,.05,-.12,-14,30],maoD:[-.28,1.16,.42],maoE:[.24,1.28,.48],face:[.5,.1,.8],poloE:[.9,-.4,-.2],poloD:[-.9,-.4,-.2],alto:[0]};
    const pendura=t=>{const a=sin(t*.9),b=sin(t*.57+1),e=Math.exp(-(((t%9.5)-6)**2)*40);return{...EP,bacia:soma(EP.bacia,[.012*a,0,.010*b]),rb:soma(EP.rb,[1.4*b,9*b,1.4*a]),cabeca:soma(EP.cabeca,[0,-2*b,1*a]),peE:soma(EP.peE,[.012*a-.010*b,.02*e,.022*b+.03*e,0,-6*e]),peD:soma(EP.peD,[.012*a+.012*b,0,.018*b,0,0]),maoE:soma(EP.maoE,[.014*a,.03*e,.016*b]),maoD:soma(EP.maoD,[.014*a,0,.018*b]),garra:soma(EP.garra,[34*e])};};
    const desce=mov(EP,[[0,{}],[.10,{garra:[70],peE:[.09,.04,.04,14,30],cabeca:[18,4,-16]}],[.26,{nuca:[2,2,-8],cabeca:[14,2,-12],boca:[30,0],peE:[.09,.0,-.02,14,48],garra:[-10]}],[.50,{rb:[8,0,0],lomba:[8,0,0],peito:[10,0,0],nuca:[12,0,-6],cabeca:[18,0,-10],maoE:[.44,1.04,.36],maoD:[-.44,1.02,.36],face:[.6,-.3,.6],poloE:[.8,.3,-.3],poloD:[-.8,.3,-.3],peE:[.12,.10,.03,12,40],peD:[-.12,.06,-.10,-12,48]}],[.70,{alto:[PENDE],bacia:[0,.90,.0],boca:[42,0]}],
      [.80,{alto:[1.72]}],[.90,{alto:[.86],maoE:[.34,1.20,.62],maoD:[-.34,1.18,.62],nuca:[-6,0,-6],cabeca:[-2,0,-12]}],[.99,{alto:[0],bacia:[0,.80,.02],peE:[.13,.03,.13,10,18],peD:[-.13,.03,-.13,-14,22],maoE:[.22,1.30,.72],maoD:[-.22,1.26,.72]}],[1.10,{bacia:[0,.66,.06],rb:[20,0,0],lomba:[14,0,0],peito:[12,0,0],peE:[.13,0,.13,10,4],peD:[-.13,0,-.13,-14,20],maoE:[.02,1.12,.70],maoD:[-.04,1.06,.66],garra:[60],nuca:[-14,0,-6],cabeca:[-18,0,-14]}],[1.34,{bacia:[0,.70,.05]}],
      /* a corda não acabou: ela o põe de pé */[1.62,{bacia:[0,.86,.0],rb:[4,0,2],lomba:[-4,0,0],peito:[-6,0,2],nuca:[-20,8,-18],cabeca:[-10,8,-26],maoE:[.30,1.02,.40],maoD:[-.32,.96,.34],garra:[10],peE:[.11,.03,.12,8,24],peD:[-.12,.03,-.12,-14,28]}],[2.05,{...EA}]]);
    const enlaca=mov(EA,[[0,{}],[.34,{bacia:[.0,.915,-.08],rb:[-6,0,2],lomba:[-6,0,0],peito:[-8,0,2],nuca:[-14,4,-8],cabeca:[-14,2,-14],boca:[40,0],maoE:[.50,1.34,.14],maoD:[-.50,1.30,.12],face:[.9,.2,.2],garra:[-16]}],[.58,{bacia:[0,.92,-.10],maoE:[.52,1.40,.10],maoD:[-.52,1.36,.08]}],[.70,{bacia:[0,.885,.22],rb:[12,0,0],lomba:[8,0,0],peito:[10,0,0],nuca:[-14,0,-6],cabeca:[-16,0,-14],peE:[.10,.09,.50,6,20],maoE:[.30,1.46,.78],maoD:[-.30,1.42,.76]}],[.80,{bacia:[0,.86,.38],peE:[.10,.03,.62,6,16],peD:[-.11,.05,-.04,-14,38],maoE:[.05,1.45,1.00],maoD:[-.05,1.40,.98],garra:[60]}],[.94,{maoE:[-.02,1.42,.92],maoD:[.02,1.38,.90],garra:[74],bacia:[0,.85,.36]}],[1.35,{bacia:[.01,.86,.30],rb:[8,0,1]}],[1.80,{...DE(EA,.36),peE:[.10,.05,.46,8,26],peD:[-.11,.05,.24,-14,30]}]]);
    /* o pescoço comprido é um chicote: a cabeça vai para trás e volta mordendo */
    const chicote=mov(EA,[[0,{}],[.30,{bacia:[0,.92,-.05],lomba:[-8,8,0],peito:[-12,10,2],nuca:[-38,18,-18],cabeca:[-34,10,-20],boca:[44,0],maoE:[.40,1.02,.10],maoD:[-.42,.98,.08]}],[.54,{nuca:[-44,20,-20],cabeca:[-38,10,-20],peito:[-14,12,2]}],[.62,{bacia:[0,.89,.10],lomba:[10,0,0],peito:[16,-4,0],nuca:[4,2,-8],cabeca:[-20,0,-14]}],[.70,{bacia:[0,.86,.20],rb:[14,0,0],lomba:[20,-4,0],peito:[28,-8,0],nuca:[44,-6,4],cabeca:[4,-2,-4],peE:[.10,.05,.30,8,20]}],[.78,{nuca:[52,-8,8],cabeca:[14,-4,0],boca:[2,0]}],[1.05,{nuca:[34,-20,20],cabeca:[20,-10,16],boca:[8,0]}],[1.60,{...DE(EA,.14),peE:[.10,.05,.24,8,26],peD:[-.11,.05,.02,-14,30]}]]);
    /* a corda esticou: o pescoço fica, o corpo vai */
    const tranco=mov(EA,[[0,{}],[.10,{bacia:[0,.92,.10],rb:[-14,0,2],lomba:[-14,0,0],peito:[-16,0,0],nuca:[-30,6,-20],cabeca:[-30,6,-30],boca:[46,0],maoE:[.36,1.30,.64],maoD:[-.36,1.26,.62],peE:[.10,.10,.34,8,10]}],[.34,{bacia:[0,.90,-.12],rb:[-8,0,2],nuca:[-8,6,-14],cabeca:[10,6,-26],peE:[.10,.05,-.06,8,26]}],[.80,{...DE(EA,-.14),peE:[.10,.05,-.06,8,26],peD:[-.11,.05,-.26,-14,30]}]]);
    const recolhe=mov(EA,[[0,{}],[.35,{nuca:[-6,8,-18],cabeca:[14,8,-28],maoE:[.12,1.42,.14],maoD:[-.12,1.40,.12],garra:[60],bacia:[0,.94,0]}],[.70,{alto:[.22],peE:[.10,.06,.10,14,40],peD:[-.09,.0,-.10,-10,50]}],[1.10,{alto:[.70],peE:[.08,.10,-.06,14,46],peD:[-.08,.02,.08,-10,40]}],[1.60,{alto:[1.30],peE:[.08,.0,.08,14,46],peD:[-.08,.08,-.08,-10,50],maoE:[.16,1.30,.12],maoD:[-.18,1.10,.08]}],[2.30,{alto:[1.95],garra:[30],maoE:[.24,.95,.04],maoD:[-.24,.90,.04],nuca:[12,8,-14],cabeca:[22,10,-24]}],[2.90,{...EP}],[3.2,{}]]);
    /* corda cortada: cai mole, quebra as pernas e continua */
    const BRU={...R0,...DEIT,alto:[0]};
    const cai=mov(EP,[[0,{}],[.10,{alto:[2.05],maoE:[.30,1.05,.05],maoD:[-.32,1.02,.0]}],[.30,{alto:[1.20],maoE:[.42,1.30,.10],maoD:[-.42,1.28,.06],peE:[.10,.04,.06,14,30]}],[.50,{alto:[0],bacia:[0,.86,0],peE:[.10,.0,.02,24,8],peD:[-.10,.0,-.05,-30,10]}],[.62,{bacia:[.03,.42,.02],rb:[26,6,10],lomba:[20,0,4],peito:[20,0,0],nuca:[24,0,-20],cabeca:[30,0,-30],peE:[.22,.05,.16,70,40],peD:[-.20,.06,-.28,-60,60],joelhoE:[.8,0,0],joelhoD:[-.8,0,0],maoE:[.44,.50,.30],maoD:[-.42,.46,.28]}],[.80,{...BRU,bacia:[.03,.150,.10],nuca:[10,20,-20],cabeca:[4,30,-26],peE:[.24,.065,-.62,60,84],peD:[-.22,.065,-.70,-50,84],joelhoE:[.6,-.6,-.4],joelhoD:[-.6,-.6,-.4]}],[.92,{bacia:[.03,.175,.10]}],[1.04,{bacia:[.03,.140,.10]}],[2.1,{}],[2.35,{garra:[70]}],[2.7,{cabeca:[-22,6,-20],nuca:[-14,4,-10],boca:[34,0]}],[3.0,{}]]);
    const rasteja=(v,T)=>t=>{const c=2*PI*t/T,zb=v*t,s=sin(c),p={...BRU,bacia:[.03*s,.145+.012*abs(s),zb+.05*sin(2*c)],rb:[84,10*s,4*s],peito:[-10,8*s,0],nuca:[-18,6*s,-10],cabeca:[-20,10*s,-20],boca:[24+8*s,0],peE:[.24,.065,-.74+zb,58,84],peD:[-.22,.065,-.80+zb,-48,84],joelhoE:[.6,-.6,-.4],joelhoD:[-.6,-.6,-.4]};const mao=(fa,x)=>{const u=t/T+fa,n=floor(u),r=u-n,L=v*T;if(r<.6)return[x,.045,.80+L*(n-fa)];const q=(r-.6)/.4;return[x*(1+.15*sin(PI*q)),.045+.13*sin(PI*q),.80+L*(n-fa)+L*ss(0,1,q)];};p.maoE=mao(0,.30);p.maoD=mao(.5,-.32);p.garra=[30-40*max(0,sin(c+1))];return p;};
    const DB=DO_VAZIO.tornozelo.k.map(([t,p])=>[t,{...R0,...p,alto:[0],peE:[.24,.065,-.74,58,84],peD:[-.22,.065,-.80,-48,84],joelhoE:[.6,-.6,-.4],joelhoD:[-.6,-.6,-.4]}]);
    
    const K=(n,dur,k,o={})=>({n,dur,k,f:t=>amostra(k,min(t,k.at(-1)[0])),...o}),F=(n,dur,f,o={})=>({n,dur,laco:1,f,...o}),tira=(k,l,b)=>largo(k,l,b);
    /* fases: [aviso até, ativo até, recuperação até] */
    const MOV=[{
      parado:F('Parado na margem',17.9,t=>bambo(AV,t)),
      sobe:K('Sai da água',4.5,sobe),
      andar:F('Andar',1.7*3,passo(.62,1.7,AV,{larg:.17,alt:.035,cai:.060,arr:1}),{v:.62}),
      vem:F('Vem para cima',1.15*4,passo(1.05,1.15,AA,{larg:.175,alt:.05,cai:.055,arr:1}),{v:1.05}),
      martelo:K('Peso de água, dois braços',2.55,martelo,{fases:[.90,1.14,2.55],alvo:1.05}),
      varre:K('Braçada',2.15,varre,{fases:[.75,1.04,2.15],desloca:.10,alvo:1.10}),
      golfa:K('Golfada',2.30,golfa,{fases:[.78,1.35,2.30],alvo:1.8}),
      secou:F('Seco, longe da água',3.6,t=>amostra(secou,1.2+2.4*(.5-.5*cos(2*PI*t/3.6)))),
      dano:K('Atingido',1.25,tira(DO_VAZIO.dano.k,1.22,0),{golpe:.20,desloca:-.28}),
      joelhos:K('Postura quebrada',3.6,tira(DO_VAZIO.joelhos.k,1.22,0),{golpe:.10}),
      morte:K('Morte: a água sai dele',7,tira(DO_VAZIO.morte.k,1.22,.085),{golpe:.08})
    },{
      parado:F('Pendurado',19,pendura),
      desce:K('Desce sobre quem passa',2.05,desce,{fases:[.70,1.12,2.05],alvo:.55}),
      andar:F('Andar na ponta do pé',.86*5,passo(.72,.86,EA,{larg:.085,alt:.07,cai:.030,ponta:1,bal:.8}),{v:.72}),
      vem:F('Vem para cima',.60*7,passo(1.75,.60,EA,{larg:.085,alt:.10,cai:.035,ponta:1,bal:1.1}),{v:1.75}),
      enlaca:K('Mãos no pescoço',1.80,enlaca,{fases:[.60,.96,1.80],desloca:.36,alvo:1.15}),
      chicote:K('Mordida de chicote',1.60,chicote,{fases:[.56,.80,1.60],desloca:.14,alvo:1.0}),
      tranco:K('A corda segura',.80,tranco,{golpe:.06,desloca:-.14}),
      recolhe:K('A corda o recolhe',3.2,recolhe),
      cai:K('Corda cortada',3.0,cai,{golpe:.05}),
      rasteja:F('Quebrado, rasteja',1.5*3,rasteja(.42,1.5),{v:.42}),
      tornozelo:K('Mão no tornozelo',1.7,DB,{fases:[.50,.70,1.70],alvo:1.12}),
      dano:K('Atingido',1.25,tira(DO_VAZIO.dano.k,.9,0),{golpe:.20,desloca:-.28}),
      joelhos:K('Postura quebrada',3.6,tira(DO_VAZIO.joelhos.k,.9,0),{golpe:.10}),
      morte:K('Morte',7,tira(DO_VAZIO.morte.k,.9,0),{golpe:.08})
    }];
    const pose=(q,m,t)=>{const o=MOV[q][m];return o.f(o.laco?t:min(t,o.dur));};
    return{MOV,pose,PENDE};})();
  const S4=(()=>{
    /* corda torcida para a malha que se mexe: cor e relevo desenhados aqui, três pernas em diagonal */
    const fazCorda=(THREE,o={})=>{const W=64,A=64,c=new Uint8Array(W*A*4),n=new Uint8Array(W*A*4);let r=5;const R=()=>(r=(r*16807)%2147483647)/2147483647,h=(x,y)=>{const u=(((x/W*3+y/A*1)%1)+1)%1;return Math.sqrt(Math.max(0,1-(u*2-1)**2));};for(let y=0;y<A;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4,b=h(x,y),u=((x/W*3+y/A)%1+1)%1,f=.80+.25*Math.sin((y/A*6-x/W*4+u)*Math.PI*2)*.5+.18*(R()-.5),v=(.22+.78*b)*f;c[k]=Math.min(255,150*v);c[k+1]=Math.min(255,126*v);c[k+2]=Math.min(255,92*v);c[k+3]=255;const dx=h(x+1,y)-h(x-1,y),dy=h(x,y+1)-h(x,y-1);n[k]=128-60*Math.max(-2,Math.min(2,dx*3));n[k+1]=128-60*Math.max(-2,Math.min(2,dy*3));n[k+2]=235;n[k+3]=255;}
      const t=(d,cor)=>{const x=new THREE.DataTexture(d,W,A,THREE.RGBAFormat);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.magFilter=THREE.LinearFilter;x.minFilter=THREE.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=4;x.colorSpace=cor?THREE.SRGBColorSpace:THREE.NoColorSpace;x.needsUpdate=true;return x;};return new THREE.MeshStandardMaterial({map:t(c,1),normalMap:t(n,0),normalScale:new THREE.Vector2(.8,.8),roughness:.92,...o});};
    return{fazCorda};})();
  const GALHOS=[[.35,5.15,.10],[-1.50,5.36,.70]],PE=[2.55,0,-1.25],NOS=[1.32,1.62];
  V8.mortos={...S1,...S2,...S3,...S4,GALHOS,PE,NOS,Corpo,material};
}
