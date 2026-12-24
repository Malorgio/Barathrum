/* ---------- ASSASSINOS DE EMBOSCADA: OS CORPOS E O MOVIMENTO ----------
   Gerado por ferramentas/emboscada.py a partir de previas/inimigos/emboscada. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;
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
    /* gravura da borda: dois filetes e, na faixa de latão, folha e ponto. Desenho do projeto */
    const metal=`{vec3 mk=tp(tC,pt,w3),mg=tp(tC,pt*.31+.37,w3);float ri=max(mk.r,mg.r*.8),cv=max(mk.g,mg.g),ed=vE.x,al=vE.y,fx=vE.z,aa=fwidth(ed)+1e-5,per=smoothstep(.0022,.0004,aa);
       float oc=1.-vC.y,fil=0.;for(int i=0;i<2;i++){float q=(i==0?.0082:.0112)+fx;fil=max(fil,smoothstep(.0011+aa*.5,.0,abs(ed-q)));}fil*=step(ed,.05);
       float la=fx>0.?smoothstep(fx+aa,fx-aa,ed):0.;
       float orn=0.;if(la>0.){float u=al/.021,k=fract(u)-.5,v=(ed-fx*.5)/(fx*.5),o1=abs(abs(k)*2.-.55-.35*v*v)-.10,o2=length(vec2(k*2.1,v*1.1))-.24,o3=abs(abs(v)-.80)-.07;orn=smoothstep(.10,-.05,min(min(o1,o2),o3));}
       float gasto=smoothstep(.0042,.0,ed+(n4-.5)*.004)+clamp((vC.x-1.25)*1.4,0.,.8);
       float fu=smoothstep(.44,.66,n1*.30+n2*.30+n4*.20+cv*.24+oc*.55+smoothstep(.022,.004,ed)*smoothstep(.001,.005,ed)*.13-gasto*.35);float fu2=smoothstep(.62,.86,n2*.45+n4*.35+cv*.35+oc*.3);
       /* aço escurecido a óleo, gasto até o brilho onde a mão e a correia passam */
       vec3 es=vec3(.145,.147,.155),cl=vec3(.43,.425,.415);float pol=clamp(.22+.55*smoothstep(.35,.75,n1*.5+n3*.5)+gasto*.7+ri*.55-oc*.5,0.,1.);vec3 a0=mix(es,cl,pol)*(.82+.36*mk.b);float r0=mix(.52,.27,pol)+(mk.b-.5)*.16;
       vec3 lt=mix(vec3(.21,.145,.062),vec3(.40,.285,.125),clamp(pol+gasto*.5-orn*.8,0.,1.));lt=mix(lt,vec3(.060,.075,.050),smoothstep(.55,.8,n2*.6+n4*.4)*.6);a0=mix(a0,lt,la);r0=mix(r0,.40+orn*.3,la);
       vec3 fe=mix(vec3(.105,.048,.022),vec3(.20,.098,.040),mk.b*.6+n4*.5)*(.55+.7*mk.b);fu*=1.-la*.75;a0=mix(a0,fe,fu*.88);r0=mix(r0,.90,fu);gMe=mix(1.,.08,fu);a0=mix(a0,fe*.55,fu2*(1.-la)*.7);gMe*=1.-fu2*.6;
       float suj=clamp(fil*.85+orn*la*.75+smoothstep(.5,.95,oc)*.6,0.,1.);a0=mix(a0,vec3(.014,.012,.010),suj);r0=mix(r0,.85,suj);gMe*=1.-suj*.7;cc=a0;gRu=r0;gH+=-(fil*.0006+orn*la*.00055)*per-cv*fu*.00025;}`;
    const materias=(TX,{inv,escudo})=>{const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('cav2-'+n,{c:t(a),n:t(a,'n'),...o});
      const pa=(n,cod=metal,o={})=>junta(material('cav2-'+n,{c:aC,n:aN,e:.21,ganho:1,sat:1,rel:.55,metal:1,env:1,...o}),cod+barro);
      const pano=(n,tinta,ganho,cod='',o={})=>junta(material('cav2-'+n,{c:sC,n:sN,e:.085,ganho,sat:0,tinta,rel:.8,modo:'pano',sujo:0,...o}),cod+barro);
      /* acolchoado: canais costurados e ponto fundo */
      const colcha=`{vec2 q=vec2(atan(vB.x,vB.z)*.16,vB.y);if(abs(vB.x)>.19&&vB.y>.9)q=vec2((abs(vB.x)-vB.y)*.7071,(abs(vB.x)+vB.y)*.7071+vB.z);vec2 u=vec2(q.x/.026,q.y/.055);float a=abs(fract(u.x)-.5)*2.,ct=smoothstep(.80,1.,a),pt2=smoothstep(.16,.0,abs(fract(u.y*5.)-.5))*smoothstep(.93,1.,a);cc*=mix(1.12,.40,ct);cc*=1.-.5*pt2;gH+=.0035*sqrt(max(0.,1.-a*a))-.0008*pt2;float gs=smoothstep(.55,.8,n2*.6+n4*.4);cc=mix(cc,cc*vec3(.55,.50,.46),gs*.8);cc=mix(cc,vec3(.09,.045,.025)*(.5+n4),smoothstep(.60,.85,n1*.6+n4*.4)*.5);}`;
      return{placa:pa('placa'),
        fio:pa('fio',`{vec3 mk=tp(tC,pt,w3);float ri=mn(vB*vec3(700.,700.,24.));cc=mix(vec3(.30,.305,.315),vec3(.58,.58,.57),smoothstep(.35,.8,ri)*.5+mk.r*.5)*vC.x;gRu=mix(.20,.40,mk.b);float fu=smoothstep(.60,.80,n2*.5+n4*.35+mk.g*.3);cc=mix(cc,vec3(.13,.07,.04),fu*.8);gRu=mix(gRu,.85,fu);gMe=1.-fu*.8;}`,{rel:.18}),
        latao:pa('latao',`{vec3 mk=tp(tC,pt,w3);float ve=smoothstep(.42,.75,n2*.5+n4*.5);cc=mix(vec3(.42,.30,.125),vec3(.075,.085,.055),ve*.8)*(.7+.6*mk.b);cc=mix(cc,vec3(.62,.46,.22),mk.r*.5);gRu=mix(.32,.75,ve);gMe=mix(1.,.4,ve);}`,{rel:.35}),
        anel:junta(material('cav2-anel',{c:eC,n:eN,e:.062,ganho:1,sat:0,rel:1.7,metal:1,env:1}),`{float fu=smoothstep(.44,.68,n1*.45+n2*.35+n4*.25),ho=smoothstep(.05,.40,lu);cc=mix(vec3(.010,.009,.008),mix(vec3(.30,.30,.305),vec3(.15,.075,.036),fu*.85)*(.6+.6*lu),ho);gRu=mix(.95,mix(.32,.78,fu),ho);gMe=ho*(1.-fu*.65);}`+barro),
        la:pano('la',[1.0,.62,.36],.30,colcha),gola:pano('gola',[.62,.50,.44],.34,`{float gs=smoothstep(.45,.75,n2*.6+n4*.4);cc*=mix(1.15,.55,gs);}`),pano:pano('pano',[.7,.6,.5],.18),
        couro:junta(mt('couro','couro',{e:.22,ganho:.70,sat:.75,rel:1.1,modo:'couro'}),`{float g=smoothstep(.0035,.0,vE.x);cc=mix(cc,cc*1.9+.02,g*.6);float co=smoothstep(.0011,.0004,abs(vE.x-.0045))*step(.45,fract(vE.y/.006));cc=mix(cc,vec3(.22,.17,.10),co*.8);gH-=co*.0003;}`+barro),
        corda:mt('corda','canhamo',{e:.10,ganho:.6,sat:.6,rel:1.2,modo:'pano',sujo:0}),pele:mt('pele','couro',{e:.5,ganho:4.0,sat:.3,tinta:[1.08,.90,.78],rel:.3}),barba:mt('barba','feltro',{e:.12,ganho:.10,sat:.3,rel:1.4,modo:'pano',sujo:0}),
        madeira:mt('madeira','tabua',{e:.6,ganho:.55,sat:.6,rel:1.2}),
        tinta:junta(mt('tinta','tabua',{e:.42,ganho:.95,sat:.75,rel:1.3}),`{vec3 L=(uInv*vec4(vB,1.)).xyz;vec2 q=vec2(L.x/.56+.5,(.29-L.y)/.80);vec4 b=texture2D(tBr,q);float fe=mn(vB*vec3(40.,40.,8.)),ta=clamp(b.a*(.55+.7*fe)*1.25,0.,1.);vec3 md=cc*vec3(.58,.50,.42);cc=mix(md,b.rgb*(.55+.5*lu+.3*n4)*.62,ta);gRu=mix(.88,.50+.3*n4,ta);float tj=smoothstep(.65,.9,n2*.6+n4*.4);cc=mix(cc,cc*.35,tj*.7);gH+=ta*.0006;}`,{uni:{uInv:{value:inv},tBr:{value:escudo}},topo:'uniform mat4 uInv;uniform sampler2D tBr;'}),
        breu:new THREE.MeshBasicMaterial({color:0x020202}),sarja:[sC,sN]};};
    return{junta,barro,materias};})();
  const S1=(()=>{const{junta,barro}=S0,doCavaleiro=S0.materias,MAO=KA.OSSOS.maoE[1];
    /* Superfícies da Emboscada: couro escurecido a sebo, lã encardida, pano no rosto, corda alcatroada. Ferro, corda e couro de base são os do Cavaleiro. */
    
    const PULSO=(MAO[0]-MAO[1])*Math.SQRT1_2+.010;
    /* por corpo: túnica, gibão, gola, calça, capuz, pano, pele */
    const TOM=[{tu:[.82,.74,.66],gi:[.78,.58,.46],go:[.70,.60,.52],ca:[.74,.68,.60],cp:[.66,.58,.52],pa:[1.15,.62,.48],pe:[.96,.82,.70],cb:[.030,.022,.017,.12,.10,.085]},
      {tu:[1.02,1.02,.74],gi:[1.45,1.02,.66],go:[1.05,.84,.60],ca:[.92,.80,.62],cp:[1,1,1],pa:[1.10,.92,.62],pe:[1.0,.78,.64],cb:[.060,.030,.014,.20,.11,.055]},
      {tu:[.66,.86,1.02],gi:[.74,.70,.64],go:[.62,.74,.76],ca:[.70,.68,.68],cp:[1,1,1],pa:[.80,.86,.76],pe:[1.04,.88,.77],cb:[.045,.026,.016,.17,.105,.062]},
      /* o quarto do bando, só no jogo: corpo do chefe, panos de outra cor */{tu:[.86,.88,.72],gi:[1.02,.80,.58],go:[.74,.76,.60],ca:[.86,.76,.64],cp:[.62,.70,.54],pa:[.74,.78,.66],pe:[1.0,.86,.76],cb:[.030,.022,.017,.12,.10,.085]}];
    const materias=(TX,olhos,q,cor=q)=>{const K=doCavaleiro(TX,{inv:new THREE.Matrix4()}),W=TOM[cor],t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('emb'+cor+'-'+n,{c:t(a),n:t(a,'n'),...o}),v3=v=>'vec3('+v.map(x=>x.toFixed(4)).join(',')+')';
      const roupa=(n,foto,{e=.30,cor=[1,1,1],ganho=.4,sat=.3,rel=1.2,y0=-1,velho=.45,cod='',br=9,ro=.92}={})=>{const m=junta(mt(n,foto,{e,ganho,sat,tinta:cor,rel,modo:'pano',sujo:0}),`{float rz=mn(vB*vec3(23.,23.,29.)+5.)-.5,r2=mn(vB*vec3(9.,9.,11.)+2.)-.5,be=min((vB.y-(${y0.toFixed(3)})-.030*rz-.050*r2)/.02,(vE.z+.010*rz)/.012);be=min(be,(${br.toFixed(4)}-(abs(vB.x)-vB.y)*.70711-.030*rz-.045*r2)/.02);if(be<0.)discard;
          cc*=mix(1.22,.62,smoothstep(.32,.70,n1*.5+n3*.5));float ma=smoothstep(.55,.66,n2*.6+n1*.4)*${velho.toFixed(2)};cc=mix(cc,cc*vec3(.58,.53,.46),ma);cc*=mix(.42,1.15,smoothstep(.30,.95,vC.y));gRu=${ro.toFixed(2)};
          float d1=mn(vec3(vB.x*28.+2.*n2,vB.y*7.+3.*n1,vB.z*28.)),d2=mn(vec3(vB.x*12.+3.*n3,vB.y*22.,vB.z*12.));d1=1.-abs(d1*2.-1.);d2=1.-abs(d2*2.-1.);float dd=d1*d1*.62+d2*d2*.38;cc*=.84+.28*dd;gH+=.0006*lu+.0040*dd;cc*=mix(.55,1.,smoothstep(0.,.5,be));gH+=.0012*smoothstep(1.2,.6,be);${cod}}`+barro+(ro>.8?`gRu=max(gRu,.80);`:''));m.side=THREE.DoubleSide;return m;};
      const fita=(n,foto,cor,o={})=>{const m=junta(mt(n,foto,{e:.20,ganho:.42,sat:.25,rel:1.,modo:'pano',tinta:cor,...o}),`{if(abs(vE.x-.5)*2.>1.02-.45*mn(vB*140.)&&vE.w>.5)discard;cc*=mix(.55,1.35,mn(vB*37.));cc*=.55+.45*vC.y;gRu=.92;}`);m.side=THREE.DoubleSide;return m;};
      const liso=(n,cod,o={})=>{const m=junta(mt(n,'couro',{e:.10,ganho:1,sat:0,rel:.2,...o}),cod);m.side=THREE.DoubleSide;return m;};
      const pau=(n,es,cl)=>junta(mt(n,'couro',{e:.10,ganho:1,sat:0,rel:.25}),`{float ve=mn(vec3(vB.x*150.,vB.y*150.,vB.z*11.))*.6+mn(vec3(vB.x*400.,vB.y*400.,vB.z*26.))*.4;cc=mix(${v3(es)},${v3(cl)},ve)*(.55+.5*vC.x);cc*=mix(.5,1.,vC.y);cc*=mix(1.,.55,smoothstep(.5,.75,n2));gRu=.38+.25*ve;gH+=.0004*ve;}`);
      /* abertura do gibão: na frente (0 e 2) ou cruzada para o lado (1) */
      const frente=q===1?`if(vB.z>.0){float li=abs(vB.x+.055-.16*(vB.y-1.20));cc*=1.-.62*smoothstep(.0045,.002,li);float re=smoothstep(.0070,.0052,length(vec2(li-.020,(fract(vB.y/.055)-.5)*.055)));cc=mix(cc,vec3(.20,.14,.07),re);gMe=mix(gMe,.7,re);gH+=re*.0016;}`
        :`if(vB.z>.02){float ab=.006+.016*smoothstep(1.30,1.43,vB.y)+.050*smoothstep(1.00,.78,vB.y);if(abs(vB.x+.004*rz)<ab)discard;float bo=smoothstep(.010,.004,abs(abs(vB.x)-ab-.009));cc*=1.-.35*bo;float fu=step(vB.y,1.42)*step(1.05,vB.y)*smoothstep(.0045,.003,length(vec2(abs(vB.x)-ab-.010,(fract(vB.y/.040)-.5)*.040)));cc*=1.-.9*fu;}`;
      /* couro acolchoado do chefe: costura em losango; da besteira: gomos em pé */
      const costura=q===0?`{vec2 lz=vec2(atan(vB.x,vB.z)*.17,vB.y);lz=vec2(lz.x+lz.y,lz.x-lz.y)/.066;vec2 fz=abs(fract(lz)-.5);float co=max(fz.x,fz.y);gH+=.0052*(1.-smoothstep(.30,.5,co));cc*=mix(1.12,.60,smoothstep(.44,.495,co));}`:q===2?`{float gz=abs(fract(atan(vB.x,vB.z)*.17/.030)-.5);gH+=.0045*(1.-smoothstep(.25,.5,gz));cc*=mix(1.1,.62,smoothstep(.42,.495,gz));}`:'';
      const mascara=q===1?.04:.0;
      return{fio:K.fio,couro:K.couro,corda:K.corda,placa:K.placa,latao:K.latao,madeira:K.madeira,anel:K.anel,
        tunica:roupa('tunica','feltro',{ganho:.60,cor:W.tu,sat:.15,e:.32,y0:[.745,.720,.700][q],br:PULSO}),
        gibao:roupa('gibao','couro',{ganho:.72,cor:W.gi,sat:.45,e:.24,rel:1.5,y0:[.800,.840,.790][q],velho:.55,ro:.56,cod:costura+`cc*=mix(1.25,.6,smoothstep(.35,.7,n4));gRu=mix(.44,.74,n2);`+frente}),
        calca:roupa('calca','feltro',{ganho:.44,cor:W.ca,sat:.15,e:.34}),
        gola:roupa('gola','canhamo',{ganho:.62,cor:W.go,sat:.2,e:.24,y0:[1.285,1.315,1.250][q],velho:.6,br:-.765}),
        capuz:roupa('capuz','feltro',{ganho:.60,cor:W.cp,sat:.15,e:.30,velho:.55,cod:`if(vB.z>.030&&length(vec2(vB.x/(.062+.004*rz),(vB.y-1.612)/.082))<1.)discard;`}),
        /* pano do rosto ou da cabeça: trama à vista, úmido onde respira */
        pano:roupa('pano','linho',{ganho:.74,cor:W.pa,sat:.25,e:.13,rel:1.8,velho:.4,cod:q===1?`cc*=mix(1.,.72,smoothstep(.55,.72,mn(vB*18.)));`:`float um=exp(-pow(length(vec2(vB.x/.030,(vB.y-1.585)/.024)),2.))*smoothstep(.03,.08,vB.z);cc*=1.-.42*um;`}),
        trapo:fita('trapo','canhamo',q===0?[.52,.44,.38]:q===1?[.70,.62,.46]:[.46,.50,.48],{ganho:.62}),
        rede:liso('rede',`{float to=sin(vB.y*900.+vB.x*500.)*.5+.5;cc=mix(vec3(.085,.062,.038),vec3(.19,.15,.10),mn(vB*60.))*vC.x*(.7+.4*to);cc*=.4+.6*vC.y;gRu=.85;}`),
        cabo:pau('cabo',[.085,.048,.024],[.24,.155,.085]),besta:pau('besta',[.048,.026,.014],[.145,.078,.040]),
        pena:liso('pena',`{cc=mix(vec3(.20,.18,.15),vec3(.075,.068,.06),smoothstep(.45,.62,mn(vB*60.)))*vC.x;cc*=.8+.3*sin(vE.x*110.+vE.y*24.);gRu=.8;}`),
        pelo:liso('pelo',`{cc=mix(${v3(W.cb.slice(0,3))},${v3(W.cb.slice(3))},smoothstep(.50,.85,mn(vB*290.)))*vC.x*.75;gRu=.90;}`),
        bota:junta(mt('bota','couro',{e:.26,ganho:[.34,.48,.32][q],sat:.6,rel:1.3,modo:'couro'}),`{cc=mix(cc,cc*vec3(.5,.45,.38),smoothstep(.4,.7,n2));cc*=mix(.5,1.1,vC.y);gRu=.56;gH+=.0010*n4;}`+barro),
        /* rosto: noite mal dormida, fuligem em volta do olho, cicatriz no redeiro */
        pele:junta(mt('pele','couro',{e:.05,ganho:1,sat:0,rel:.22}),`{vec3 fo=texture2D(uFo,vE.xy).rgb;float fh=texture2D(uFo,vE.xy,-1.).g;cc=fo*${v3(W.pe)};float ro=step(1.50,vB.y)*smoothstep(.02,.07,vB.z);vec3 oa=${v3(olhos[0])};
          float fc=exp(-pow(length(vec2((abs(vB.x)-.040)/.022,(vB.y-oa.y+.034)/.018)),2.))+exp(-pow(length(vec2(vB.x/.014,(vB.y-oa.y+.040)/.016)),2.));cc=mix(cc,cc*vec3(1.12,.80,.72),clamp(fc,0.,1.)*ro*.40);
          float fl=exp(-pow(length(vec2((abs(vB.x)-oa.x)/.030,(vB.y-oa.y+.004)/${q===1?'.012':'.017'})),4.))*ro;cc=mix(cc,cc*vec3(.20,.18,.17)+vec3(.010),fl*${q===1?'.35':'.82'}*(.55+.7*n4));
          ${q===1?`float ci=abs(vB.x-.036-.30*(vB.y-oa.y+.030)+.003*sin(vB.y*300.));ci=smoothstep(.0032,.0010,ci)*step(oa.y-.058,vB.y)*step(vB.y,oa.y+.040)*step(.0,vB.x)*ro;cc=mix(cc,vec3(.42,.24,.19),ci*.8);gH-=ci*.0012;float bq=smoothstep(oa.y-.040,oa.y-.056,vB.y-abs(vB.x)*.25)*smoothstep(1.500,1.530,vB.y)*smoothstep(-.02,.03,vB.z);cc=mix(cc,vec3(.095,.062,.042),bq*.45);`:''}
          ${q===2?`float ca=smoothstep(.0,.012,vB.y-(oa.y+.050-.030*smoothstep(.055,.075,abs(vB.x))-.115*smoothstep(.022,-.055,vB.z)))*step(1.5,vB.y);cc=mix(cc,vec3(.050,.030,.020),ca*.92);`:''}
          float su=smoothstep(.40,.85,(1.-vC.y)*.9+n4*.25);cc=mix(cc,cc*vec3(.42,.34,.27),su*.7);cc=mix(cc,cc*vec3(.60,.53,.44),smoothstep(.52,.70,n2*.6+n4*.4)*.6);gRu=mix(.42,.60,n4);gH+=.0008*(fh-.4)+.00028*mn(vB*vec3(260.));}`,{uni:{uFo:{value:TX.gente}},topo:'uniform sampler2D uFo;'}),
        olho:junta(mt('olho','couro',{e:.12,ganho:1,sat:0,rel:0}),`{vec3 oc=vB.x>0.?${v3(olhos[0])}:${v3(olhos[1])};float r=length((vB-oc).xy);cc=mix(vec3(.52,.49,.45),vec3(.42,.20,.15),smoothstep(.007,.013,r)*.5);cc=mix(cc,${v3([[.13,.075,.035],[.10,.12,.09],[.12,.15,.17]][q])}*(.6+.9*mn(vB*900.)),smoothstep(.0064,.0056,r));cc=mix(cc,vec3(.006),smoothstep(.0030,.0024,r));cc*=mix(.35,1.,smoothstep(oc.y+.007,oc.y+.002,vB.y));gRu=.08;}`)};};
    return{materias};})();
  const S2=(()=>{const DO_CAVALEIRO=KA.OSSOS,DO_VAZIO=V8.vazio.OSSOS;
    const q2=Math.SQRT1_2,PI=Math.PI,{abs,max,min,sin,cos,exp}=Math;
    const TIPOS=['Chefe da adaga','Redeiro','Besteira'],ESCALAS=[.966,.990,.932];
    const E0=DO_CAVALEIRO.maoE[1],D0=DO_CAVALEIRO.maoD[1],PE=[E0[0]+q2*.09,E0[1]-q2*.09,E0[2]],PD=[D0[0]-q2*.09,D0[1]-q2*.09,D0[2]];
    /* besta: eixos do repouso x = lado, y = cima, z = para o alvo; o punho da mão direita é a origem */
    const LAM={x:.026,z:.400,px:.300,pz:.352,y:.034};/* raiz e ponta da lâmina de aço */
    const FROUXA=.330,ARMADA=.165;
    const OSSOS={...DO_CAVALEIRO,mandibula:DO_VAZIO.mandibula,garraE:DO_VAZIO.garraE,arma:['maoD',PD],redeM:['maoE',PE],besta:['maoD',PD],
      bestaE:['besta',[PD[0]+LAM.x,PD[1]+LAM.y,PD[2]+LAM.z]],bestaD:['besta',[PD[0]-LAM.x,PD[1]+LAM.y,PD[2]+LAM.z]],virote:['besta',[PD[0],PD[1]+LAM.y+.012,PD[2]+ARMADA]]};
    const MEIA=Math.hypot(LAM.px,LAM.pz-FROUXA);
    const pontaL=a=>{const x=LAM.px-LAM.x,z=LAM.pz-LAM.z;return[LAM.x+x*cos(a)+z*sin(a),LAM.z+z*cos(a)-x*sin(a)];};
    const dobra=z=>{let a=-.05,b=.75;for(let i=0;i<20;i++){const m=(a+b)/2,[x,y]=pontaL(m);Math.hypot(x,y-z)>MEIA?a=m:b=m;}return(a+b)/2;};
    /* ---- pose ---- a do Cavaleiro, mais:
       redeiro: rede [1 = na mão, balanço x, balanço z]
       besteira: cima = para onde vai o lado de cima da besta; bp = [x,y,z, 0..1 besta fora da mão]; mE = [0..1 mão esquerda na coronha, ponto dela]; fio = [onde está a corda]; pux = [0..1 as duas mãos na corda] */
    const SOLTAS=['arma','redeM','besta'];
    const prende=C=>{for(const n of SOLTAS)if(!C.livre[n]){const[p,q]=C.def[n],o=C.def[p][1];C.osso[n].position.set(q[0]-o[0],q[1]-o[1],q[2]-o[2]);}};
    const giroMao=(C,s,l,dica)=>{const n=s>0?'E':'D',f=V(s*q2,-q2,0).applyQuaternion(C.rotDe('ante'+n));f.addScaledVector(l,-f.dot(l));if(f.length()<.25)f.add(dica).addScaledVector(l,-f.dot(l));return f.normalize();};
    function poseE(C,p){poseC(C,p,null);const q=C.q;
      if(q===1){const[v,bx,bz]=p.rede;C.redeM.visible=v>.5;C.gira('redeM',eul(bz,0,-bx).multiply(eul(0,Math.atan2(p.lam[0],p.lam[2])*.3,0)));}
      if(q===2){const l=V(...p.lam).normalize(),u=V(...p.cima);u.addScaledVector(l,-u.dot(l)).normalize();const lado=V().crossVectors(u,l),[bx,by,bz,bk]=p.bp,Q=leva(V(0,0,1),V(0,1,0),l,u);
        /* a direita fecha no punho da coronha: palma pelo lado direito */
        let f=giroMao(C,-1,l,V(.3,.2,.3));C.gira('maoD',leva(V(0,0,1),V(-q2,-q2,0),l,f));const palma=C.junta('maoD').addScaledVector(f,.09),pos=palma.clone().lerp(V(bx,by,bz),bk);C.gira('besta',Q);C.livre.besta=pos;
        const T=(x,y,z)=>pos.clone().addScaledVector(lado,x).addScaledVector(u,y).addScaledVector(l,z);
        const a=dobra(p.fio[0]);C.gira('bestaE',Q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),a)));C.gira('bestaD',Q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),-a)));
        const pk=p.pux[0],agarra=(s,alvoP,eixo,k,rec)=>{const n=s>0?'E':'D',solto=V(...p['mao'+n]),polo=V(...p['polo'+n]);let w=alvoP.clone(),dd=null;for(let i=0;i<5;i++){doisOssos(C,'braco'+n,'ante'+n,'mao'+n,solto.clone().lerp(w,k),polo);dd=giroMao(C,s,eixo,rec);w=alvoP.clone().addScaledVector(dd,-.088);}const R=leva(V(0,0,1),V(s*q2,-q2,0),eixo,dd);C.gira('mao'+n,C.rotDe('mao'+n).clone().slerp(R,k));C.gira('omb'+n,C.rotDe('peito').clone().slerp(C.rotDe('braco'+n),.55));C.gira('cot'+n,C.rotDe('braco'+n).clone().slerp(C.rotDe('ante'+n),.5));};
        if(p.mE[0]>.01)agarra(1,T(0,LAM.y-.040,p.mE[1]),l,p.mE[0],V(-.3,.3,.2));
        if(pk>.01){agarra(1,T(.060,LAM.y+.006,p.fio[0]),lado,pk,l.clone());agarra(-1,T(-.060,LAM.y+.006,p.fio[0]),lado,pk,l.clone());}
        C.arq={pos,l,u,lado,Q,a,fio:T(0,LAM.y+.006,p.fio[0]),T};}
      return C;}
    /* depois de C.aplica(): corda entre as pontas da lâmina e a noz */
    const estica=C=>{const q=C.arq;[1,-1].forEach((s,i)=>{const[x,z]=pontaL(q.a),T=q.T(s*x,LAM.y+.006,z),d=T.clone().sub(q.fio),m=C.corda[i];m.position.copy(q.fio);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());});};
    
    const nuvem=()=>{let s_=99;const R=()=>(s_=(s_*16807)%2147483647)/2147483647;const n=420,S=new Float32Array(n*4);for(let i=0;i<n*4;i++)S[i]=R();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aS',new THREE.BufferAttribute(S,4));
      const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uP:{value:V()},uD:{value:V(0,0,1)},uA:{value:0},uL:{value:1},uH:{value:720}},vertexShader:'attribute vec4 aS;uniform vec3 uP,uD;uniform float uA,uH;varying float vA;varying vec2 vS;void main(){float t=max(0.,uA-aS.w*.10),k=1.-exp(-t*(3.2+2.*aS.x));vec3 e=normalize(vec3(aS.x-.5,aS.y-.42,aS.z-.5)+1e-4);vec3 p=uP+uD*k*(.55+.75*aS.y)+e*k*(.12+.42*aS.z)+vec3(.05*sin(t*3.+aS.x*9.),-.22*t*t*aS.y+.05*t,.0);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=uH*(.035+.17*k*(.5+aS.x))/-v.z;vA=step(.0001,t)*mix(.26,.075,k)*smoothstep(2.6,.7,t+aS.z*.8);vS=aS.xy;}',fragmentShader:'varying float vA;varying vec2 vS;uniform float uL;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.,k=n(gl_PointCoord*4.+vS*40.)*.65+n(gl_PointCoord*9.+vS*70.)*.35,a=smoothstep(1.,.15,r+.55*(k-.5))*vA;if(a<.004)discard;gl_FragColor=vec4(vec3(.44,.42,.40)*(.62+.55*k)*uL,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});const po=new THREE.Points(g,m);po.frustumCulled=false;po.visible=false;po.renderOrder=5;return po;};
    return{OSSOS,ESCALAS,LAM,FROUXA,ARMADA,poseE,prende,estica,nuvem};})();
  const S3=(()=>{const{PARADO,amostra,mov,DE,passo,respira}=KA,DO_CAVALEIRO=KA.MOV;
    /* Movimentos dos Assassinos de Emboscada. Metros no corpo de 1,78 m, segundos, graus. Os pés são escritos no chão.
       q: 0 chefe da adaga, 1 redeiro, 2 besteira. Canais a mais em corpo.js. */
    
    const PI=Math.PI,G_=PI/180,{sin,cos,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},K=k=>t=>amostra(k,min(max(t,0),k.at(-1)[0]));
    const junto=(A,B,k)=>{if(k<=0)return A;if(k>=1)return B;const o={};for(const c in B)o[c]=(A[c]||B[c]).map((v,i)=>mix(v,B[c][i]??v,k));return o;};
    const FROUXA=.330,ARMADA=.165,X0={rede:[1,0,0],cima:[0,1,0],bp:[0,1,.3,0],mE:[0,.27],fio:[ARMADA],pux:[0]};
    /* guardas: baixas, de lado, peso na frente do pé */
    const GA={...PARADO,...X0,bacia:[0,.835,-.02],rb:[9,-30,0],lomba:[6,2,0],peito:[7,2,0],nuca:[-8,12,0],cabeca:[-9,14,0],peE:[.15,0,.25,4,0],peD:[-.16,.02,-.27,-50,12]};
    const GD=[
      {...GA,maoD:[-.27,1.10,.30],lam:[.12,.22,.95],poloD:[-.8,-.6,-.4],maoE:[.17,1.20,.44],face:[.2,.1,1],poloE:[.9,-.7,-.1]},
      {...GA,bacia:[0,.85,-.03],maoD:[-.38,1.24,.08],lam:[-.05,.90,.36],poloD:[-.8,-.6,-.4],maoE:[.44,1.04,.24],face:[1,.1,.4],poloE:[.9,-.4,-.5],rb:[8,-22,0]},
      {...GA,bacia:[0,.86,-.03],rb:[6,-40,0],nuca:[-6,16,0],cabeca:[-6,20,0],maoD:[-.13,1.13,.17],lam:[.10,-.22,1],poloD:[-.8,-.7,-.3],maoE:[.12,1.12,.45],face:[1,0,.2],poloE:[.7,-.8,0],mE:[1,.27]}];
    /* em pé, sem mostrar a arma: a lâmina corre por trás do antebraço */
    const PP=[
      {...PARADO,...X0,bacia:[.01,.935,0],rb:[3,-4,1],peito:[5,1,0],nuca:[2,2,0],cabeca:[8,3,0],maoD:[-.29,.92,.10],lam:[-.10,.92,-.38],poloD:[-.8,-.3,-.7],maoE:[.30,.92,.12],face:[1,.1,.2]},
      {...PARADO,...X0,bacia:[.01,.93,0],rb:[4,-6,0],peito:[6,0,0],nuca:[0,2,0],cabeca:[4,6,0],maoD:[-.37,.93,.08],lam:[-.05,-.55,.83],maoE:[.40,.95,.12],face:[1,.1,.2]},
      {...PARADO,...X0,bacia:[.01,.94,0],rb:[2,-16,0],nuca:[0,6,0],cabeca:[2,10,0],maoD:[-.15,1.05,.14],lam:[.42,-.42,.80],poloD:[-.8,-.6,-.4],maoE:[.16,1.03,.36],poloE:[.8,-.7,0],mE:[1,.25]}];
    /* 1 espreita: agachado, imóvel, só a cabeça e os dedos */
    const AG={bacia:[0,.50,-.12],rb:[30,-14,0],lomba:[14,0,0],peito:[12,0,0],nuca:[-16,6,0],cabeca:[-24,8,0],peE:[.17,0,.18,14,0],peD:[-.15,.05,-.26,-26,48],joelhoE:[.25,0,0],joelhoD:[-.15,-.2,0]};
    const ESP=[{...GD[0],...AG,maoD:[-.30,.62,.30],lam:[.2,-.35,.9],maoE:[.17,.10,.42],face:[0,-1,.2],poloE:[1,.2,-.2]},{...GD[1],...AG,maoD:[-.36,.70,.24],lam:[-.1,.35,.93],maoE:[.38,.70,.32],face:[1,0,.3],poloE:[1,.1,-.4]},{...GD[2],...AG,rb:[22,-34,0],maoD:[-.12,.78,.16],lam:[.18,-.05,1],maoE:[.14,.77,.42]}];
    const espk=ESP.map(P=>mov(P,[[0,{}],[1.3,{}],[1.75,{cabeca:[-22,-26,4],nuca:[-14,-10,0]}],[3.0,{cabeca:[-23,-28,5]}],[3.5,{cabeca:[-26,22,-3],nuca:[-17,12,0]}],[4.6,{}],[5.1,{bacia:[.015,.485,-.11]}],[6,P]]));
    /* andar rente, agachado */
    const VR=1.6,CR=.94,ra0=passo(VR,CR,{y:.780,apoio:.62,alt:.085}),rente=(t,q)=>{const p=ra0(t),z=VR*t,c=cos(t/CR*2*PI-.7*PI),g=GD[q],a=DE(g,z);return{...a,...p,bacia:[p.bacia[0],.775+.010*cos(t/CR*4*PI),p.bacia[2]],rb:[20,-10-6*c,2*c],lomba:[9,3*c,0],peito:[8,4*c,0],nuca:[-14,3,0],cabeca:[-18,4,0],maoD:[g.maoD[0],g.maoD[1]-.13+.012*c,z+g.maoD[2]+.06+.05*c],maoE:[g.maoE[0],g.maoE[1]-.13-.012*c,z+g.maoE[2]+.04-(q===2?-.05:.05)*c]};};
    /* corrida: baixa, tronco adiante */
    const VC=5.8,CC=.62,co0=passo(VC,CC,{apoio:.33,alt:.30,y:.865,inc:14}),corre=(t,q)=>{const p=co0(t),z=VC*t,a=t/CC*2*PI,c=cos(a-.34*PI),s2=sin(a*2-.5),o={...GD[q],...p,bacia:[p.bacia[0],.855+.028*s2,z-.05],rb:[19,-12*c,3*c],lomba:[6,6*c,-1],peito:[6,15*c,-1],nuca:[-13,-5*c,0],cabeca:[-15,-5*c,0]};
      if(q===2)return{...o,rb:[16,-14-7*c,3*c],maoD:[-.15+.02*c,1.08+.03*c,z+.16],lam:[.62,.10,.75],maoE:[.17+.02*c,1.10+.03*c,z+.38],mE:[1,.22]};
      return{...o,maoD:[-.27+.05*c,(q?1.12:1.08)+.09*c,z+.14+.30*c],lam:q?[.05,.75+.3*c,.62]:[.15,.30+.4*c,.90],poloD:[-.5,-.5,-1],maoE:[.29,1.04-.09*c,z+.14-(q?.20:.30)*c],face:[1,0,.1],poloE:[.6,-.5,-1],rede:[1,.10*sin(a),-.75-.25*c]};};
    const caminha0=passo(1.15,1.14,{y:.925,apoio:.62,alt:.06}),caminha=(t,q)=>{const p=caminha0(t),z=1.15*t,c=cos(t/1.14*2*PI-.7*PI),g=PP[q];return{...DE(g,z),...p,rb:[4,-3-4*c,c],peito:[6,5*c,0],nuca:[2,0,0],cabeca:[9,2,0],maoD:[g.maoD[0],g.maoD[1],z+g.maoD[2]+.10*c],maoE:[g.maoE[0],g.maoE[1],z+g.maoE[2]-.10*c]};};
    /* cerco: anda em arco com o tronco torcido para o centro (à esquerda dele). r = raio */
    const RAIO=2.7,VA=1.15;const CA=1.0,ca0=passo(VA,CA,{y:.80,apoio:.64,alt:.07}),cerca=(t,q)=>{const p=ca0(t),z=VA*t,c=cos(t/CA*2*PI-.7*PI),g=GD[q],o={...g,...p,bacia:[p.bacia[0],.80+.008*cos(t/CA*4*PI),0],rb:[12,24+4*c,c],lomba:[7,16,0],peito:[7,18-2*c,0],nuca:[-9,8,0],cabeca:[-11,16,0]};
      /* mãos da guarda, giradas para o centro */const A=62*G_,gi=v=>[v[0]*cos(A)+v[2]*sin(A),v[1]-.06,-v[0]*sin(A)+v[2]*cos(A)],di=v=>[v[0]*cos(A)+v[2]*sin(A),v[1],-v[0]*sin(A)+v[2]*cos(A)];for(const n of['maoD','maoE'])o[n]=gi(g[n]);for(const n of['lam','poloD','poloE','face','cima'])o[n]=di(g[n]);
      for(const n of['peE','peD']){const f=p[n],x=f[0],s=f[2]-z,h=s/RAIO;o[n]=[RAIO-(RAIO-x)*cos(h),f[1],(RAIO-x)*sin(h),f[3]+h/G_+(n==='peE'?14:0),f[4]];}return o;};
    /* ---- chefe ---- */
    const g0=GD[0],Z=(p,d)=>DE(p,d);
    /* corte rápido: o ombro recolhe, entra de passo e sai de costas */
    const corte=mov(g0,[[0,{}],[.20,{bacia:[-.03,.80,-.06],rb:[8,-46,0],peito:[5,-8,0],nuca:[-7,22,0],cabeca:[-8,24,0],maoD:[-.42,1.22,-.02],lam:[-.35,.35,.80],poloD:[-1,-.1,-.4],maoE:[.12,1.24,.42]}],[.31,{maoD:[-.44,1.25,-.07]}],[.42,{bacia:[-.01,.79,.08],rb:[11,-24,0],peE:[.15,.06,.44,4,-6],maoD:[-.33,1.28,.26],lam:[-.12,.28,.95]}],
      [.50,{bacia:[.01,.77,.24],rb:[14,2,0],lomba:[8,4,0],peito:[8,8,0],nuca:[-12,-4,0],cabeca:[-14,-8,0],peE:[.15,0,.62,4,0],peD:[-.16,.03,-.24,-50,26],maoD:[-.05,1.27,.74],lam:[.38,.14,.90],poloD:[-1,-.2,.1],maoE:[.38,1.10,.30]}],[.57,{maoD:[.18,1.18,.72],lam:[.84,-.05,.50],rb:[14,18,0],peito:[8,12,0],nuca:[-12,-12,0],cabeca:[-14,-16,0],bacia:[.01,.77,.28]}],[.66,{maoD:[.24,1.10,.56],lam:[.95,-.1,.28]}],
      [.76,{bacia:[0,.80,.05],peE:[.15,.08,.30,4,6],maoD:[.05,1.10,.42],rb:[8,0,0]}],[.86,{...Z(g0,-.26),peE:[.15,0,-.02,4,0],peD:[-.16,.06,-.40,-50,16]}],[.95,{...Z(g0,-.32),peE:[.15,0,-.02,4,0],peD:[-.16,.02,-.58,-50,12]}]]);
    const dois=mov(g0,[...corte.slice(0,6).map(([t,p])=>[t,p]),[.64,{maoD:[.27,1.22,.52],lam:[.86,.30,.40],bacia:[.02,.76,.34],peD:[-.16,.05,.0,-40,14]}],
      [.71,{bacia:[.0,.77,.46],rb:[14,4,0],lomba:[8,0,0],peito:[8,2,0],nuca:[-12,-1,0],cabeca:[-14,-2,0],maoD:[.10,1.20,.98],lam:[.20,.12,.97],poloD:[-.9,-.4,.2],peD:[-.16,0,.36,-38,0]}],[.79,{bacia:[-.01,.77,.52],maoD:[-.28,1.12,1.02],lam:[-.72,-.05,.70],rb:[13,-22,0],peito:[8,-8,0],nuca:[-11,14,0],cabeca:[-13,16,0]}],[.90,{maoD:[-.42,1.08,.84],lam:[-.88,-.1,.45]}],
      [1.04,{bacia:[0,.80,.36],maoD:[-.32,1.08,.72],lam:[-.2,.1,.95]}],[1.14,{peD:[-.16,.06,.16,-46,8],peE:[.15,0,.62,4,0]}],[1.30,{...Z(g0,.37),peE:[.15,0,.62,4,0],peD:[-.16,.02,.10,-50,12]}]]);
    /* salto: agacha fundo, sobe com a adaga virada para baixo, pousa com um joelho */
    const salto=mov(g0,[[0,{}],[.30,{bacia:[0,.60,-.10],rb:[26,-20,0],lomba:[12,0,0],peito:[10,0,0],nuca:[-14,8,0],cabeca:[-20,10,0],maoD:[-.36,.82,-.16],lam:[-.1,-.5,.85],maoE:[.34,.80,-.06],peD:[-.16,.03,-.27,-40,26]}],[.47,{bacia:[0,.575,-.08],maoD:[-.38,.80,-.24]}],[.55,{bacia:[0,.90,.16],rb:[14,-14,0],maoD:[-.34,1.40,.14],lam:[-.1,.7,.5],poloD:[-1,.1,-.3],maoE:[.26,1.42,.40],peE:[.15,.02,.27,4,40],peD:[-.16,.05,-.22,-30,50]}],
      [.72,{bacia:[0,1.30,.80],rb:[-4,-18,0],lomba:[-4,-4,0],peito:[-8,-8,0],nuca:[8,10,0],cabeca:[6,12,0],maoD:[-.20,1.98,.72],lam:[.05,.72,-.68],poloD:[-1,.2,.2],maoE:[.24,1.70,1.16],peE:[.16,.72,.98,4,30],peD:[-.16,.56,.40,-14,62],joelhoE:[0,.3,.4]}],[.80,{bacia:[0,1.29,1.10],maoD:[-.17,1.99,1.08],lam:[.05,.96,.10]}],
      [.93,{bacia:[0,1.03,1.54],rb:[22,-4,0],lomba:[10,0,0],peito:[10,0,0],nuca:[-14,4,0],cabeca:[-16,4,0],maoD:[-.11,1.48,1.98],lam:[.05,-.02,1],poloD:[-1,0,0],maoE:[.30,1.20,1.80],peE:[.16,.26,1.92,4,-6],peD:[-.16,.30,1.30,-14,50]}],[1.05,{bacia:[0,.57,1.78],rb:[34,0,0],lomba:[14,0,0],peito:[12,0,0],nuca:[-14,0,0],cabeca:[-16,0,0],maoD:[-.08,.72,2.22],lam:[.05,-.92,.38],maoE:[.32,.62,1.98],peE:[.17,0,2.00,6,0],peD:[-.17,.055,1.34,-10,62],joelhoD:[0,-.5,0]}],[1.14,{bacia:[0,.49,1.80],maoD:[-.08,.62,2.22]}],
      [1.36,{bacia:[0,.51,1.80],cabeca:[-26,4,0]}],[1.60,{bacia:[0,.74,1.72],rb:[16,-20,0],lomba:[8,0,0],peito:[8,0,0],peD:[-.16,.03,1.42,-40,30],joelhoD:[0,0,0],maoD:[-.27,1.0,2.04],lam:[.1,.1,.95],maoE:[.20,1.06,2.12]}],[1.80,{...Z(g0,1.74),peE:[.17,0,2.00,6,0],peD:[-.16,.02,1.44,-50,12]}]]);
    /* cinza: a mão vai ao saco no cinto e abre no rosto do outro */
    const cinza=mov(g0,[[0,{}],[.20,{maoE:[.115,.985,.235],face:[.3,-.2,1],poloE:[1,.1,-.2],rb:[10,-22,0],bacia:[0,.82,-.03]}],[.30,{maoE:[.11,.97,.22]}],[.44,{maoE:[.30,1.28,-.02],face:[1,.3,-.2],poloE:[1,-.1,-.5],rb:[4,8,0],peito:[4,10,0],nuca:[-6,-10,0],cabeca:[-6,-10,0]}],[.50,{maoE:[.31,1.36,.02]}],[.56,{maoE:[.16,1.46,.50],face:[0,.4,1],poloE:[1,-.3,0],rb:[12,-20,0],lomba:[8,-2,0],peito:[9,-4,0],nuca:[-10,10,0],cabeca:[-12,12,0],bacia:[0,.80,.08]}],[.66,{maoE:[.03,1.36,.60],face:[-.2,-.2,1]}],[.80,{maoE:[.0,1.22,.52]}],[1.10,{bacia:g0.bacia}],[1.40,g0]]);
    /* pelas costas: a esquerda tapa a boca e puxa, a adaga entra pelo lado */
    const costas=mov({...g0,bacia:[0,.78,-.20],rb:[16,-14,0],peE:[.15,0,.02,4,0],peD:[-.16,.02,-.48,-40,14]},[[0,{}],[.30,{bacia:[0,.88,.02],peE:[.15,0,.28,4,0],maoE:[.24,1.50,.34],face:[-.4,0,-1],poloE:[1,.1,0],maoD:[-.36,1.02,.02],lam:[-.1,.05,.99],rb:[8,-16,0]}],[.46,{maoE:[.06,1.56,.60],face:[.1,.1,-1],poloE:[1,-.1,.3],bacia:[0,.90,.08],nuca:[-2,8,6],cabeca:[-2,8,8]}],[.60,{maoD:[-.42,1.06,-.12],maoE:[.05,1.55,.52],rb:[2,-24,0]}],[.66,{maoD:[-.17,1.10,.40],lam:[.18,.12,.97],rb:[8,6,0],peito:[8,6,0],nuca:[-4,-4,6],cabeca:[-4,-6,8],bacia:[0,.90,.14]}],[.70,{maoD:[-.16,1.11,.43]}],[.88,{}],[1.0,{maoD:[-.30,1.06,.14],rb:[4,-14,0],maoE:[.16,1.46,.50]}],[1.3,{...g0,peE:[.15,0,.28,4,0],peD:[-.16,.02,-.48,-40,14],bacia:[0,.835,-.06]}]]);
    /* ---- redeiro ---- */
    const g1=GD[1];/* rede: gira uma volta por cima da cabeça e abre */
    const rede=mov(g1,[[0,{}],[.22,{maoE:[.52,1.22,-.10],poloE:[.8,-.3,-.7],rb:[2,14,0],peito:[2,12,0],nuca:[-4,-12,0],cabeca:[-4,-14,0],maoD:[-.34,1.10,.22],rede:[1,.5,-.5]}],[.38,{maoE:[.34,1.86,-.22],face:[1,.2,-.3],poloE:[1,.1,-.2],rede:[1,1.0,-.9],bacia:[0,.88,-.06],rb:[-4,16,0]}],[.50,{maoE:[-.04,1.96,.02],rede:[1,.4,.9],peito:[-2,4,0]}],[.57,{maoE:[.34,1.90,-.14],rede:[1,1.2,-.4],rb:[-6,24,0],peito:[-6,14,0],nuca:[2,-16,0],cabeca:[2,-20,0],bacia:[0,.88,-.10]}],[.655,{maoE:[.30,1.84,.16],rede:[1,1.0,-1.1],bacia:[0,.84,.05],peE:[.15,.05,.36,4,-4]}],
      [.70,{maoE:[.16,1.62,.56],face:[0,0,1],rede:[1,.2,-1.2],rb:[12,-12,0],lomba:[8,-3,0],peito:[8,-6,0],nuca:[-10,8,0],cabeca:[-12,8,0],bacia:[0,.80,.16],peE:[.15,0,.52,4,0],peD:[-.16,.03,-.25,-50,26]}],[.701,{rede:[0,0,0]}],[.80,{maoE:[.06,1.28,.74],rb:[16,-22,0]}],[1.10,{maoE:[.10,1.18,.66]}],[1.60,{...Z(g1,.20),peE:[.15,0,.52,4,0],peD:[-.16,.03,-.25,-50,26],maoE:[.24,1.16,.54]}],[1.75,{peD:[-.16,.06,-.10,-50,12]}],[1.95,{...Z(g1,.26),peE:[.15,0,.52,4,0],peD:[-.16,.02,.0,-50,12],maoE:[.24,1.16,.60]}],[2.3,{}]]);
    for(const k of rede)if(k[0]>.7)k[1]={...k[1],rede:[0,0,0]};
    /* machadinha: de cima, com o peso todo, e fica presa um instante */
    const machado=mov(g1,[[0,{}],[.34,{maoD:[-.36,1.62,-.14],lam:[-.12,.72,-.68],poloD:[-1,.1,-.1],rb:[0,-40,0],peito:[-2,-10,0],nuca:[-2,24,0],cabeca:[-4,24,0],bacia:[-.02,.87,-.08],maoE:[.30,1.20,.36]}],[.44,{maoD:[-.35,1.67,-.18],lam:[-.1,.60,-.80]}],[.55,{peE:[.15,.07,.42,4,-6],bacia:[-.01,.84,.08],rb:[6,-22,0],maoD:[-.26,1.66,.26],lam:[-.03,.97,.22]}],[.64,{bacia:[.01,.80,.24],rb:[14,-4,0],lomba:[9,0,0],peito:[10,2,0],nuca:[-13,4,0],cabeca:[-16,2,0],maoD:[-.12,1.40,.78],lam:[.05,.55,.84],poloD:[-1,-.1,0],peE:[.15,0,.60,4,0],peD:[-.16,.04,-.24,-46,30],maoE:[.46,1.0,.10]}],[.72,{maoD:[.02,1.02,.80],lam:[.15,-.35,.92],bacia:[.01,.75,.30],rb:[24,10,0],lomba:[12,3,0],nuca:[-16,-4,0],cabeca:[-18,-6,0]}],[.82,{maoD:[.06,.88,.70],lam:[.22,-.62,.75]}],[1.0,{}],
      [1.22,{maoD:[-.16,1.04,.60],lam:[0,.4,.9],bacia:[0,.81,.22],rb:[12,-10,0],lomba:[8,0,0],peito:[8,0,0],nuca:[-10,6,0],cabeca:[-12,8,0]}],[1.34,{peD:[-.16,.07,-.06,-48,8]}],[1.5,{...Z(g1,.34),peE:[.15,0,.60,4,0],peD:[-.16,.02,.08,-50,12]}]]);
    /* ---- besteira ---- */
    const g2=GD[2],MI={bacia:[0,.90,-.04],rb:[2,-54,0],lomba:[1,-4,0],peito:[2,-6,0],nuca:[6,24,0],cabeca:[14,34,-12],maoD:[-.13,1.40,.20],lam:[0,0,1],cima:[-.06,1,0],poloD:[-1,-.35,-.1],maoE:[.0,1.38,.48],poloE:[.5,-1,.1],mE:[1,.30],peE:[.12,0,.24,4,0],peD:[-.14,0,-.28,-62,0]};
    /* recarrega: estribo no pé, as duas mãos na corda, sobe com as costas; depois o virote */
    const ESTR={bacia:[0,.70,-.16],rb:[46,-8,0],lomba:[22,0,0],peito:[18,0,0],nuca:[-10,2,0],cabeca:[4,2,0],peE:[.05,0,.26,4,0],peD:[-.17,0,-.20,-34,0],joelhoE:[.25,0,0]};
    const besta=mov(g2,[[0,{}],[.42,MI],[.72,{maoD:[-.13,1.405,.195]}],[.80,{fio:[ARMADA]}],[.812,{fio:[FROUXA]}],[.85,{maoD:[-.13,1.425,.155],lam:[0,.07,1],rb:[-1,-56,0]}],[1.02,{maoD:[-.13,1.38,.20],lam:[0,-.03,1]}],[1.12,{}],
      [1.50,{...ESTR,bacia:[0,.80,-.10],rb:[26,-14,0],maoD:[-.07,.76,.30],lam:[.05,-.96,.16],cima:[0,.16,-.96],poloD:[-1,0,-.3],maoE:[.10,.70,.34],mE:[1,.10],bp:[.05,.50,.285,0]}],[1.72,{...ESTR,bp:[.05,.500,.285,1],maoD:[-.02,.48,.30],mE:[1,.05]}],[1.86,{maoE:[.12,.22,.36],maoD:[-.03,.22,.34],mE:[0,.05]}],[1.98,{pux:[1],bacia:[0,.665,-.18]}],[2.06,{fio:[FROUXA]}],[2.40,{fio:[ARMADA-.012],bacia:[0,.80,-.14],rb:[34,-8,0],lomba:[14,0,0],peito:[10,0,0],cabeca:[8,2,0]}],[2.48,{fio:[ARMADA]}],
      [2.60,{pux:[0],maoE:[.12,.62,.32],maoD:[-.30,.92,.10],mE:[1,.05]}],[2.74,{maoD:[-.25,1.00,.02],poloD:[-1,.1,-.6]}],[2.86,{bp:[.02,.90,.30,1],lam:[.30,.10,.95],cima:[0,1,0],maoE:[.15,.88,.50],mE:[1,.24],bacia:[0,.86,-.06],rb:[16,-24,0],lomba:[8,0,0],peito:[8,0,0],cabeca:[14,14,0],nuca:[2,6,0]}],[3.02,{maoD:[-.02,1.0,.46],poloD:[-1,-.2,0]}],[3.14,{maoD:[-.02,1.01,.44]}],[3.26,{maoD:[-.08,.98,.24],bp:[-.06,1.0,.24,1]}],[3.34,{bp:[-.06,1.06,.24,0]}],[3.45,g2]]);
    /* ---- comuns ---- */
    /* gira uma pose inteira em torno de um eixo x que passa por c: é o rolamento */
    const gira=(p,a,c)=>{const s=sin(a*G_),k=cos(a*G_),P=v=>[v[0],c[0]+(v[1]-c[0])*k-(v[2]-c[1])*s,c[1]+(v[1]-c[0])*s+(v[2]-c[1])*k,...v.slice(3)],D=v=>[v[0],v[1]*k-v[2]*s,v[1]*s+v[2]*k],o={...p};for(const n of['bacia','maoD','maoE','peE','peD','bp'])o[n]=P(p[n]);for(const n of['lam','poloD','poloE','face','cima'])o[n]=D(p[n]);o.rb=[p.rb[0]+a,p.rb[1],p.rb[2]];
      for(const n of'ED'){const f=p['pe'+n],j=p['joelho'+n],y=f[3]*G_,d=D([sin(y)+j[0],.1+j[1],cos(y)+j[2]]);o['pe'+n]=[...P(f).slice(0,3),f[3],f[4]+a];o['joelho'+n]=[d[0]-sin(y),d[1]-.1,d[2]-cos(y)];}return o;};
    const BOLA=q=>({...GD[q],bacia:[0,.27,-.17],rb:[32,0,0],lomba:[30,0,0],peito:[28,0,0],nuca:[26,0,0],cabeca:[20,0,0],peE:[.13,.02,.12,6,0],peD:[-.13,.02,.06,-6,0],joelhoE:[.15,.3,0],joelhoD:[-.15,.3,0],maoD:[-.26,.42,.24],lam:[-.5,-.2,.8],poloD:[-1,.2,0],maoE:[.24,.40,.26],face:[1,0,.2],poloE:[1,.2,0],...(q===2?{maoD:[-.13,.52,.16],lam:[.9,.1,.3],maoE:[.20,.50,.22],mE:[1,.20]}:{})});
    const DR=2.15,rola=(t,q)=>{const g=GD[q],b=BOLA(q),u=clamp((t-.10)/.40,0,1),a=ss(0,.13,t),f=ss(.44,.60,t),z=DR*(ss(0,.60,t)*.55+clamp(t/.60,0,1)*.45),an=360*(u*u*(3-2*u)*.4+u*.6);let p=a<1?junto(g,b,a):b;p=gira(p,u>0&&u<1?an:0,[.335,0]);p=junto(p,g,f);const o=Z(p,z);if(t>.44)for(const n of'ED'){const h=o['pe'+n];o['pe'+n]=[h[0],max(0,h[1]),mix(h[2],DR+g['pe'+n][2],f),h[3],h[4]];}return o;};
    const ating=GD.map(g=>mov(g,[[0,{}],[.10,{}],[.17,{rb:[-10,-14,8],lomba:[-9,8,5],peito:[-11,18,8],nuca:[10,-6,-6],cabeca:[14,-10,-10],bacia:[.05,.83,-.15],maoD:[-.46,1.20,.02],maoE:[.40,1.26,.22]}],[.26,{peD:[-.16,.07,-.44,-60,8]}],[.36,{peD:[-.17,0,-.66,-60,0],bacia:[.03,.77,-.36],rb:[14,-30,2],lomba:[9,0,2],peito:[10,2,3],nuca:[-2,8,-2],cabeca:[2,12,-3]}],[.54,{peE:[.13,.05,-.04,6,0]}],[.70,{...Z(g,-.40),peE:[.13,0,-.16,6,0],peD:[-.17,.02,-.66,-54,12]}],[1.0,{}]]));
    /* derrubado: cai de costas e levanta de lado, rápido */
    const QK=DO_CAVALEIRO.queda.k,QF=1.32,queda=(t,q)=>{const g=GD[q],T=min(t*QF,5.5),p=amostra(QK,T),a=ss(0,.12,t),b=ss(4.95,5.45,T),gz=Z(g,-.72),o={...g};for(const c in p){if(!g[c])continue;o[c]=p[c].map((v,i)=>a<1?mix(g[c][i]??v,v,a):v);if(b>0&&c!=='peE'&&c!=='peD')o[c]=o[c].map((v,i)=>mix(v,gz[c][i]??v,b));}if(q===2){o.mE=[max(1-ss(.05,.2,t),b),.27];o.cima=[.2,1,0];}o.maoE=[o.maoE[0],max(o.maoE[1],.10),o.maoE[2]];if(q===1)o.rede=[1,ss(.1,.4,t)*(1-b)*.6,0];return o;};
    /* morte sem grito: a mão acha a ferida, senta nos calcanhares, dobra de lado */
    const MF=[[.07,1.12,.02],[.05,1.20,.0],[.08,1.06,.03]];
    const morre=GD.map((g,q)=>{const[mx,my]=MF[q];return mov({...g,mE:[0,.27]},[[0,q===2?{mE:[1,.27]}:{}],[.08,{}],[.16,{rb:[-6,-18,3],lomba:[-5,2,0],peito:[-8,6,2],nuca:[10,2,0],cabeca:[12,2,0],bacia:[0,.84,-.12],maoE:[.30,1.24,.30],maoD:[-.38,1.16,.06]}],[.34,{peD:[-.16,.05,-.40,-52,8]}],[.48,{peD:[-.17,0,-.52,-52,0],bacia:[.01,.80,-.26],rb:[14,-16,1],lomba:[11,0,1],peito:[12,2,1],nuca:[4,0,0],cabeca:[16,2,0],maoE:[mx+.06,my-.02,-.02],face:[.3,0,1],poloE:[1,-.3,-.1],maoD:[-.34,.94,-.06],lam:[-.1,-.4,.9],mE:[0,.27]}],[1.10,{bacia:[.02,.77,-.27],cabeca:[20,4,0],maoE:[mx+.05,my-.06,-.03]}],
      [1.65,{bacia:[.01,.47,-.36],rb:[16,-10,0],peE:[.16,.055,-.72,8,64],peD:[-.17,.055,-.78,-10,64],joelhoE:[0,-.6,0],joelhoD:[0,-.6,0],maoE:[mx+.06,my-.36,-.10],maoD:[-.40,.52,-.14],lam:[-.1,-.55,.8]}],[1.80,{bacia:[.01,.36,-.44],rb:[18,-10,0]}],[2.5,{cabeca:[-6,-4,3],nuca:[-4,0,0],maoE:[mx+.06,my-.45,-.18]}],[3.0,{cabeca:[24,-2,6],nuca:[8,0,0]}],
      [3.45,{bacia:[-.08,.30,-.42],rb:[30,-10,-42],lomba:[14,0,-6],peito:[12,0,-8],nuca:[6,0,-4],cabeca:[14,-2,-8],maoE:[-.02,.50,-.08],maoD:[-.50,.20,-.08]}],[3.72,{bacia:[-.18,.175,-.40],rb:[38,-8,-80],lomba:[16,0,-2],peito:[12,0,2],nuca:[6,0,8],cabeca:[12,-2,14],maoE:[-.30,.27,-.04],poloE:[.5,.8,.4],maoD:[-.72,.075,.16],lam:[-.4,.05,.9],peE:[.02,.10,-.80,20,72],peD:[-.14,.07,-.86,-30,76],joelhoE:[.2,-.2,.8],joelhoD:[-.3,-.2,.8]}],[3.86,{cabeca:[12,-4,18]}],[4.8,{maoE:[-.32,.17,.02],peito:[15,0,2]}],[5.2,{}]]);});
    /* fuga: larga a guarda, vira e corre; olha uma vez para trás */
    const fuga=(t,q)=>{const v=ss(0,.40,t),te=max(0,t-.16),d=VC*(te-.28*(1-Math.exp(-te/.28))),tp=d/VC+.10,c=Z(corre(tp,q),-VC*tp),o=junto(GD[q],c,v),k=ss(1.0,1.2,t)*(1-ss(1.6,1.8,t));return{...o,nuca:[o.nuca[0]+4*k,o.nuca[1]-34*k,0],cabeca:[o.cabeca[0]+4*k,o.cabeca[1]-52*k,8*k]};};
    const fugaL=t=>{const te=max(0,t-.16),d=VC*(te-.28*(1-Math.exp(-te/.28)));return[-.10*d*ss(.3,2,t),-180*ss(.04,.40,t)-6*ss(.6,1.6,t),-d];};
    /* puxa o companheiro caído: agarra pela gola e anda de costas */
    const VP=.62,CP=1.1,pu0=passo(VP,CP,{y:.70,apoio:.66,alt:.07}),puxa=(t,q)=>{const n=pu0(-t+40*CP),z0=VP*(40*CP-t),o={...GD[q],...n},c=cos(t/CP*4*PI);const m=v=>[v[0]*1.25,v[1],v[2]-z0,...v.slice(3)];o.peE=m(n.peE);o.peD=m(n.peD);o.bacia=[n.bacia[0],.70+.012*c,-.16];o.rb=[38+2*c,0,0];o.lomba=[14,0,0];o.peito=[12,0,0];o.nuca=[-14,0,0];o.cabeca=[-16+18*ss(.2,.5,sin(t*1.3)),30*ss(.3,.8,sin(t*1.3)),0];o.maoE=[.10,.50,.36];o.face=[1,0,0];o.poloE=[1,.2,-.3];o.maoD=[-.11,.50,.36];o.lam=[-.75,.3,.6];o.poloD=[-1,.2,-.3];o.rede=[0,0,0];return o;};
    
    /* ---- ficha de cada movimento ---- fases: [aviso até, ativo até, volta até]; so = de quem é; alvo = onde está o jogador; larga = quando a arma cai */
    const todos=(n,dur,f,o={})=>({n,dur,f,...o}),de=(so,n,dur,k,o={})=>({n,dur,so,f:K(k),...o});
    const TROCA=.70;/* a rede sai da mão */
    const MOV={
      emboscada:{n:'Emboscada na estrada',dur:9.2,bando:1},
      cerco:{n:'Cerco',dur:2*PI*RAIO/VA,laco:1,bando:1},
      resgate:{n:'Puxam o chefe caído',dur:CP*6,laco:1,bando:1},
      espreita:todos('Espreita',6,(t,q)=>respira(amostra(espk[q],t),t),{laco:1}),
      rente:todos('Anda rente ao chão',CR*4,rente,{laco:1,desloca:VR*CR*4}),
      corrida:todos('Corrida',CC*6,corre,{laco:1,desloca:VC*CC*6}),
      guarda:todos('Guarda',7.2,(t,q)=>respira(GD[q],t,1.4),{laco:1,alvo:2.2}),
      corte:de(0,'Corte rápido e recuo',.95,corte,{fases:[.45,.57,.95],alvo:1.42}),
      dois:de(0,'Dois cortes',1.30,dois,{fases:[.45,.57,.66,.66,.79,1.30],alvo:1.62}),
      salto:de(0,'Salto com adaga',1.80,salto,{fases:[.55,1.05,1.80],alvo:2.72}),
      cinza:de(0,'Cinza no rosto',1.40,cinza,{fases:[.50,.70,1.40],alvo:1.75,po:.53}),
      costas:de(0,'Golpe pelas costas',1.30,costas,{fases:[.60,.70,1.30],alvo:.62,deCostas:1}),
      rede:de(1,'Lança a rede',2.30,rede,{fases:[.70,1.10,2.30],alvo:3.3,rede:TROCA}),
      machadinha:de(1,'Machadinha',1.50,machado,{fases:[.55,.70,1.50],alvo:1.55}),
      besta:de(2,'Besta de perto e recarga',3.45,besta,{fases:[.80,.85,3.45],alvo:5.0,tiro:.805,pega:2.74,poe:3.14}),
      rola:todos('Rolamento',.95,(t,q)=>rola(min(t,.95),q)),
      dano:{n:'Atingido',dur:1.0,golpe:.10,f:(t,q)=>K(ating[q])(t)},
      queda:{n:'Queda e levantar',dur:5.5/QF,golpe:.08,f:queda},
      fuga:todos('Fuga',2.6,fuga,{lugar:fugaL}),
      morte:{n:'Morte em silêncio',dur:5.2,golpe:.08,f:(t,q)=>K(morre[q])(t),larga:[3.0,1.72,1.72]}};
    
    /* ---- roteiros do bando ---- pedaços: [começo, movimento, x, z, giro, tempo dentro dele, ritmo]; a pose passa de um pedaço ao outro sem salto */
    const LUG={emboscada:{alvo:[0,0,0]},cerco:{alvo:[0,0,0]},resgate:{alvo:null}};
    const EXTRA={caminha,parado:(t,q)=>respira(PP[q],t),puxa};
    const f_=(m,t,q)=>(EXTRA[m]||MOV[m].f)(m==='guarda'||m==='parado'||m==='espreita'?t%7:t,q);
    const muda=(p,dx,dz,dg)=>{const s=sin(dg*G_),c=cos(dg*G_),R=v=>[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c],o={...p};for(const n of['bacia','maoD','maoE','peE','peD','bp']){const r=R(p[n]);o[n]=[r[0]+dx,r[1],r[2]+dz,...p[n].slice(3)];}for(const n of['lam','poloD','poloE','face','cima'])o[n]=R(p[n]);o.rb=[p.rb[0],p.rb[1]+dg,p.rb[2]];for(const n of['peE','peD'])o[n][3]+=dg;for(const n of['joelhoE','joelhoD'])o[n]=R(p[n]);return o;};
    /* onde e quando cada um age. Quadro da estrada: jogador na origem, olhando para +z */
    const g3=(x,z,ax=0,az=0)=>Math.atan2(ax-x,az-z)/G_;
    const RT=[
      /* chefe: vem pela estrada como quem não quer nada, para, corta quando a rede cai, rola para fora */
      [[0,'caminha',.10,5.35,180],[2.90,'guarda',.07,2.02,180],[3.42,'corte',.07,1.75,180],[4.37,'guarda',.07,2.07,180],[5.35,'dois',.05,1.90,180],[6.65,'guarda',.03,1.53,180],[6.80,'rola',.03,1.53,62],[7.55,'guarda',1.95,2.52,g3(1.95,2.52)]],
      /* redeiro: atrás do tronco; sai correndo, lança, vem de machadinha */
      [[0,'espreita',-4.55,-1.75,67.6],[1.60,'corrida',-4.55,-1.75,67.6],[2.03,'rede',-2.25,-.80,g3(-2.25,-.80)],[4.20,'guarda',-2.0,-.71,g3(-2.25,-.80)],[4.42,'rente',-2.0,-.71,g3(-2.25,-.80)],[4.74,'machadinha',-1.51,-.54,g3(-2.25,-.80)],[6.24,'guarda',-1.19,-.42,g3(-2.25,-.80)]],
      /* besteira: no barranco; espera a luta prender o olho dele */
      [[0,'espreita',4.55,1.55,g3(4.55,1.55)],[3.55,'guarda',4.55,1.55,g3(4.55,1.55)],[4.02,'besta',4.55,1.55,g3(4.55,1.55)],[7.50,'guarda',4.55,1.55,g3(4.55,1.55)]]];
    const TX_=.24;
    const bando=(m,q,t)=>{
      if(m==='cerco'){const a=q*2*PI/3+VA*t/RAIO;return{p:cerca(t+q*.31,q),x:RAIO*sin(a)*1,z:RAIO*cos(a),g:a/G_+90+0,clip:'cerco',u:t};}
      if(m==='resgate'){if(q===0){const p={...GD[0],...amostra(QK,1.9),nuca:[10,0,0],cabeca:[14,16,10]};return{p,x:0,z:0,g:0,clip:'resgate',u:t,arrasta:1};}return q===1?{p:puxa(t,1),x:0,z:0,g:0,clip:'puxa',u:t}:{p:rente(t*.62/VR%(CR*4),2),x:0,z:0,g:0,clip:'cobre',u:t};}
      const L=RT[q];let i=L.length-1;while(i>0&&t<L[i][0])i--;const[t0,c,x,z,g]=L[i],u=t-t0;let p=f_(c,u,q);if(i&&u<TX_){const[ta,ca,xa,za,ga]=L[i-1],pa=f_(ca,Math.min(t-ta,(EXTRA[ca]||MOV[ca].laco)?1e9:MOV[ca].dur),q),dx=xa-x,dz=za-z,s=sin(-g*G_),k=cos(-g*G_);p=junto(muda(pa,dx*k+dz*s,-dx*s+dz*k,((ga-g+540)%360)-180),p,ss(0,TX_,u));}
      return{p,x,z,g,clip:c,u,i};};
    /* quando a rede e o virote partem, no tempo do bando */
    const TB={rede:2.03+TROCA,tiro:4.02+.805,pega:4.02+2.74,poe:4.02+3.14};
    return{MOV,GD,PP,EXTRA,rente,corre,VR,CR,VC,CC,VP,TROCA,junto,muda,caido:{...GD[0],...amostra(QK,1.9),nuca:[10,0,0],cabeca:[14,16,10]}};})();
  V8.emboscada={...S1,...S2,...S3,Corpo,OLHOS:[[[0.02926, 1.64409, 0.11088], [-0.02926, 1.64409, 0.11088]], [[0.03156, 1.64415, 0.1113], [-0.03156, 1.64415, 0.1113]], [[0.03112, 1.64365, 0.10845], [-0.03112, 1.64365, 0.10845]]],material};
}
