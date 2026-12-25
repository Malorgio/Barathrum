/* ---------- CAÇADOR DOS BOSQUES: O CORPO E O MOVIMENTO ----------
   Gerado por ferramentas/cacador.py a partir de previas/inimigos/cacador. Não editar aqui: mude lá e rode o programa. */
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
    /* Superfícies do Caçador: lã tingida em casa, couro cru, teixo, pena de ganso. O couro, a corda e o ferro são os do Cavaleiro. */
    
    /* onde a manga acaba, medido ao longo do braço no repouso */const PULSO=(MAO[0]-MAO[1])*Math.SQRT1_2+.012;
    const materias=(TX,olhos)=>{const K=doCavaleiro(TX,{inv:new THREE.Matrix4()}),t=(a,b='c')=>TX[a+'-'+b],mt=(n,a,o)=>material('cac-'+n,{c:t(a),n:t(a,'n'),...o}),v3=v=>'vec3('+v.map(x=>x.toFixed(4)).join(',')+')';
      const roupa=(n,foto,{e=.30,cor=[1,1,1],ganho=.4,sat=.3,rel=1.2,y0=-1,velho=.45,cod='',br=9}={})=>{const m=junta(mt(n,foto,{e,ganho,sat,tinta:cor,rel,modo:'pano',sujo:0}),`{float rz=mn(vB*vec3(23.,23.,29.)+5.)-.5,r2=mn(vB*vec3(9.,9.,11.)+2.)-.5,be=min((vB.y-(${y0.toFixed(3)})-.030*rz-.050*r2)/.02,(vE.z+.010*rz)/.012);be=min(be,(${br.toFixed(4)}-(abs(vB.x)-vB.y)*.70711-.030*rz-.045*r2)/.02);if(be<0.)discard;
          cc*=mix(1.22,.62,smoothstep(.32,.70,n1*.5+n3*.5));float ma=smoothstep(.55,.66,n2*.6+n1*.4)*${velho.toFixed(2)};cc=mix(cc,cc*vec3(.62,.55,.43),ma);cc*=mix(.46,1.15,smoothstep(.30,.95,vC.y));gRu=.92;
          float d1=mn(vec3(vB.x*28.+2.*n2,vB.y*7.+3.*n1,vB.z*28.)),d2=mn(vec3(vB.x*12.+3.*n3,vB.y*22.,vB.z*12.));d1=1.-abs(d1*2.-1.);d2=1.-abs(d2*2.-1.);float dd=d1*d1*.62+d2*d2*.38;cc*=.84+.28*dd;gH+=.0006*lu+.0040*dd;cc*=mix(.55,1.,smoothstep(0.,.5,be));gH+=.0012*smoothstep(1.2,.6,be);
          /* musgo e folha úmida grudados */float mu=smoothstep(.60,.74,n2*.45+n4*.35+mn(vB*31.)*.25)*.55;cc=mix(cc,vec3(.052,.062,.022)*(.6+.8*n4),mu);gH+=mu*.0007;${cod}}`+barro+`gRu=max(gRu,.80);`);m.side=THREE.DoubleSide;return m;};
      const fita=(n,foto,cor,o={})=>{const m=junta(mt(n,foto,{e:.20,ganho:.42,sat:.25,rel:1.,modo:'pano',tinta:cor,...o}),`{if(abs(vE.x-.5)*2.>1.02-.55*mn(vB*140.)&&vE.w>.5)discard;cc*=mix(.55,1.35,mn(vB*37.));cc*=.55+.45*vC.y;gRu=.92;}`);m.side=THREE.DoubleSide;return m;};
      const liso=(n,cod,o={})=>{const m=junta(mt(n,'couro',{e:.10,ganho:1,sat:0,rel:.2,...o}),cod);m.side=THREE.DoubleSide;return m;};
      return{fio:K.fio,couro:K.couro,corda:K.corda,placa:K.placa,latao:K.latao,madeira:K.madeira,anel:K.anel,
        tunica:roupa('tunica','feltro',{ganho:.74,cor:[.52,.70,.36],sat:.2,e:.32,y0:.700,br:PULSO}),
        colete:roupa('colete','couro',{ganho:.72,cor:[.86,.70,.50],sat:.45,e:.24,rel:1.5,y0:.775,velho:.6,cod:`cc*=mix(1.2,.6,smoothstep(.35,.7,n4));gRu=.72;/* abertura na frente, com cordão cruzado */if(vB.z>.02){float ab=.007+.020*smoothstep(1.28,1.43,vB.y)+.045*smoothstep(1.00,.78,vB.y);if(abs(vB.x+.004*rz)<ab)discard;float bo=smoothstep(.010,.004,abs(abs(vB.x)-ab-.009));cc*=1.-.35*bo;float fu=step(vB.y,1.42)*step(1.05,vB.y)*smoothstep(.0045,.003,length(vec2(abs(vB.x)-ab-.010,(fract(vB.y/.040)-.5)*.040)));cc*=1.-.9*fu;}`}),
        calca:roupa('calca','feltro',{ganho:.40,cor:[.70,.66,.54],sat:.15,e:.34}),
        manto:roupa('manto','feltro',{ganho:.66,cor:[.58,.62,.32],sat:.2,e:.30,y0:1.265,velho:.6,br:-.725}),
        capuz:roupa('capuz','feltro',{ganho:.66,cor:[.56,.60,.32],sat:.2,e:.30,velho:.55,cod:`if(vB.z>.030&&length(vec2(vB.x/(.064+.004*rz),(vB.y-1.618)/.086))<1.)discard;`}),
        trapo:fita('trapo','canhamo',[.66,.66,.38],{ganho:.66}),bicho:fita('bicho','feltro',[.95,.80,.60],{ganho:.55}),
        folha:liso('folha',`{float ne=smoothstep(.10,.03,abs(vE.x-.5));cc=mix(vec3(.060,.075,.022),vec3(.155,.085,.030),smoothstep(.35,.65,mn(vB*23.)))*vC.x;cc*=mix(1.,1.5,ne);cc*=1.5*(.5+.5*vC.y);gRu=.90;}`),
        pena:liso('pena',`{float ha=smoothstep(.10,.02,vE.y);cc=mix(vec3(.30,.285,.25),vec3(.13,.12,.105),smoothstep(.45,.62,mn(vec3(vB.xy*60.,vB.z*26.))))*vC.x;cc*=.80+.30*sin(vE.x*150.+vE.y*24.);cc=mix(cc,vec3(.20,.17,.12),ha);gRu=.80;}`),
        pelo:liso('pelo',`{cc=mix(vec3(.050,.032,.020),vec3(.20,.175,.15),smoothstep(.55,.85,mn(vB*310.)+.18*smoothstep(1.57,1.52,vB.y)))*vC.x;gRu=.55;}`),
        teixo:junta(mt('teixo','couro',{e:.10,ganho:1,sat:0,rel:.25}),`{float ve=mn(vec3(vB.x*160.,vB.y*160.,vB.z*9.))*.6+mn(vec3(vB.x*420.,vB.y*420.,vB.z*22.))*.4;vec3 es=vec3(.150,.062,.024),cl=vec3(.36,.235,.115);cc=mix(es,cl,smoothstep(1.1,1.5,vC.x))*(.62+.62*ve);cc*=mix(.55,1.,vC.y);gRu=.40+.2*ve;gH+=.00035*ve;}`),
        bota:junta(mt('bota','couro',{e:.26,ganho:.46,sat:.7,rel:1.3,modo:'couro'}),`{cc=mix(cc,cc*vec3(.5,.45,.38),smoothstep(.4,.7,n2));cc*=mix(.5,1.1,vC.y);gRu=.62;gH+=.0010*n4;}`+barro),
        /* rosto de quem dorme no mato: pele curtida, faces e nariz queimados de frio, fuligem embaixo do olho contra o reflexo */
        pele:junta(mt('pele','couro',{e:.05,ganho:1,sat:0,rel:.22}),`{vec3 fo=texture2D(uFo,vE.xy).rgb;float fh=texture2D(uFo,vE.xy,-1.).g;cc=fo*vec3(.98,.80,.66);float ro=step(1.50,vB.y)*smoothstep(.03,.08,vB.z),fc=exp(-pow(length(vec2((abs(vB.x)-.040)/.022,(vB.y-1.620)/.018)),2.))+exp(-pow(length(vec2(vB.x/.014,(vB.y-1.612)/.016)),2.));cc=mix(cc,cc*vec3(1.12,.80,.72),clamp(fc,0.,1.)*ro*.45);
          float bq=smoothstep(1.606,1.590,vB.y-abs(vB.x)*.25)*smoothstep(1.500,1.530,vB.y)*smoothstep(-.02,.03,vB.z);cc=mix(cc,vec3(.085,.062,.046),bq*.42);
          float fl=exp(-pow(length(vec2((abs(vB.x)-.036)/.024,(vB.y-1.6365+.05*abs(vB.x))/.0065)),2.))*ro;cc=mix(cc,vec3(.030,.026,.022),fl*(.35+.6*n4));
          float su=smoothstep(.40,.85,(1.-vC.y)*.9+n4*.25);cc=mix(cc,cc*vec3(.42,.34,.27),su*.75);cc=mix(cc,cc*vec3(.62,.54,.43),smoothstep(.52,.70,n2*.6+n4*.4)*.65);gRu=mix(.42,.60,n4);gH+=.0008*(fh-.4)+.00028*mn(vB*vec3(260.));}`,{uni:{uFo:{value:TX.gente}},topo:'uniform sampler2D uFo;'}),
        olho:junta(mt('olho','couro',{e:.12,ganho:1,sat:0,rel:0}),`{vec3 oc=vB.x>0.?${v3(olhos[0])}:${v3(olhos[1])};float r=length((vB-oc).xy);cc=mix(vec3(.50,.47,.43),vec3(.42,.20,.15),smoothstep(.007,.013,r)*.5);cc=mix(cc,vec3(.105,.120,.085)*(.6+.9*mn(vB*900.)),smoothstep(.0064,.0056,r));cc=mix(cc,vec3(.006),smoothstep(.0030,.0024,r));cc*=mix(.35,1.,smoothstep(oc.y+.007,oc.y+.002,vB.y));gRu=.08;}`)};};
    return{materias};})();
  const S2=(()=>{const DO_CAVALEIRO=KA.OSSOS,DO_VAZIO=V8.vazio.OSSOS;
    const q2=Math.SQRT1_2,PI=Math.PI,{abs,max,min,sin,cos}=Math;
    const ESCALA=.995;
    const E0=DO_CAVALEIRO.maoE[1],D0=DO_CAVALEIRO.maoD[1],PE=[E0[0]+q2*.09,E0[1]-q2*.09,E0[2]],PD=[D0[0]-q2*.09,D0[1]-q2*.09,D0[2]];
    /* eixos do arco no repouso: x = lado, y = lâmina de cima, z = para o alvo */
    const EIX=[V(q2,q2,0),V(0,0,1),V(q2,-q2,0)],noArco=(x,y,z)=>[0,1,2].map(i=>PE[i]+EIX[0].getComponent(i)*x+EIX[1].getComponent(i)*y+EIX[2].getComponent(i)*z);
    /* lâmina com a corda posta: já nasce curva. JY = onde dobra */
    const JY=[.14,.40,.66],PONTA=.885,curvo=y=>-.150*Math.pow(clamp(abs(y)/PONTA,0,1.1),1.75);
    const FREIO=.165,CHEIO=.705;/* corda ao punho: em descanso e no tiro */
    const OSSOS={...DO_CAVALEIRO,mandibula:DO_VAZIO.mandibula,garraE:DO_VAZIO.garraE,arco:['maoE',PE]};
    for(const[n,s]of[['C',1],['B',-1]])JY.forEach((y,i)=>{OSSOS['arco'+n+(i+1)]=[i?'arco'+n+i:'arco',noArco(0,s*y,curvo(y))];});
    Object.assign(OSSOS,{flecha:['maoD',PD],flecha2:['maoD',PD],faca:['bacia',[-.150,1.015,.105]]});
    /* quanto cada dobra gira para a corda chegar em z=-d: a meia corda tem comprimento fixo */
    const pontaDe=a=>{let y=0,z=0,g=0,ay=0,az=0;const P=[...JY,PONTA];for(let i=0;i<4;i++){const dy=P[i]-(i?P[i-1]:0),dz=curvo(P[i])-(i?curvo(P[i-1]):0);y+=dy*cos(g)+dz*sin(g);z+=dz*cos(g)-dy*sin(g);if(i<3)g+=a*[1,.95,.8][i];}return[y,z];};
    const MEIA=(()=>{const[y,z]=pontaDe(0);return Math.hypot(y,z+FREIO);})();
    const dobra=d=>{let a=-.05,b=.62;for(let i=0;i<22;i++){const m=(a+b)/2,[y,z]=pontaDe(m);Math.hypot(y,z+d)>MEIA?a=m:b=m;}return(a+b)/2;};
    /* ---- pose ----
       Canais além dos do Cavaleiro: mira = para onde o arco aponta; cima = para onde vai a lâmina de cima; maoE = onde fica o punho esquerdo;
       puxa = [distância da corda ao punho do arco, 0..1 a mão direita presa à corda]; lam = eixo do punho direito (lado do polegar). */
    /* onde a mão vai buscar: entalhe das flechas na aljava (peito) e cabo da faca (bacia) */
    const QA=[-.215,1.735,-.183],QC=[-.142,1.066,.111];
    const laminas=(C,d)=>{const a=dobra(d),qa=C.rotDe('arco');for(const[n,s]of[['C',1],['B',-1]]){let g=0;[1,.95,.8].forEach((w,i)=>{g+=a*w*s;C.gira('arco'+n+(i+1),qa.clone().multiply(new THREE.Quaternion().setFromAxisAngle(EIX[0],-g)));});}return a;};
    /* arco fora da mão, num lugar e giro dados */
    const largaArco=(C,p,R)=>{C.livre.arco=p.clone();C.gira('arco',R.clone());laminas(C,FREIO);const m=EIX[2].clone().applyQuaternion(R);C.arq.m=m;C.arq.fio=p.clone().addScaledVector(m,-FREIO);};
    const giroArco=(m,u)=>leva(V(0,0,1),V(q2,-q2,0),u,m);
    /* faca no punho: a lâmina sai pelo lado do polegar */
    const FY=V(.035,.225,.025).normalize(),FX=V(1,0,0).addScaledVector(FY,-FY.x).normalize();
    const empunha=C=>{const q=C.arq,l=q.lam;C.livre.faca=q.palma.clone().addScaledVector(l,.052);C.gira('faca',leva(FY.clone().negate(),FX,l,q.rD));};
    /* direção das flechas dentro da aljava, ponta para baixo */
    const naAljava=C=>V(.235,-.495,-.015).normalize().applyQuaternion(C.rotDe('peito'));
    function poseA(C,p){poseC(C,p,null);/* peça que esteve solta volta ao lugar */for(const n of['arco','faca','flecha','flecha2']){const[a,q]=C.def[n],o=C.def[a][1];C.osso[n].position.set(q[0]-o[0],q[1]-o[1],q[2]-o[2]);}const m=V(...p.mira).normalize(),u=V(...p.cima);u.addScaledVector(m,-u.dot(m)).normalize();
      doisOssos(C,'bracoE','anteE','maoE',V(...p.maoE),V(...p.poloE));const fE=V(q2,-q2,0).applyQuaternion(C.rotDe('anteE'));let h=fE.clone().multiplyScalar(.7).addScaledVector(m,.3);h.addScaledVector(u,-h.dot(u));if(h.length()<.15)h.copy(m);h.normalize();C.gira('maoE',leva(V(0,0,1),V(q2,-q2,0),u,h));C.gira('arco',leva(V(0,0,1),V(q2,-q2,0),u,m));
      C.gira('ombE',C.rotDe('peito').clone().slerp(C.rotDe('bracoE'),.55));C.gira('cotE',C.rotDe('bracoE').clone().slerp(C.rotDe('anteE'),.5));
      const punho=C.junta('maoE').addScaledVector(h,.09),[d,k]=p.puxa,noFio=punho.clone().addScaledVector(m,-d),solta=V(...p.maoD),pD=V(...p.poloD);let lam=V(...p.lam).normalize(),rD=null,alvo=solta.clone();const[kA,kC]=p.pega||[0,0],AL=C.ponto('peito',QA),CI=C.ponto('bacia',QC);
      for(let i=0;i<(k+kA+kC>.001?6:1);i++){doisOssos(C,'bracoD','anteD','maoD',alvo,pD);rD=V(-q2,-q2,0).applyQuaternion(C.rotDe('anteD'));const l=lam.clone().lerp(u,k).normalize();rD.addScaledVector(l,-rD.dot(l));if(rD.length()<.12)rD.add(V(.2,-.3,.4)).addScaledVector(l,-rD.dot(l));rD.normalize();{const T=solta.clone();if(kA>.001)T.lerp(AL.clone().addScaledVector(rD,-.09),kA);if(kC>.001)T.lerp(CI.clone().addScaledVector(rD,-.09),kC);if(k>.001)T.lerp(noFio.clone().addScaledVector(u,-.034).addScaledVector(rD,-.092),k);alvo=T;}lam.l=l;}
      C.gira('maoD',leva(V(0,0,1),V(-q2,-q2,0),lam.l,rD));C.gira('ombD',C.rotDe('peito').clone().slerp(C.rotDe('bracoD'),.55));C.gira('cotD',C.rotDe('bracoD').clone().slerp(C.rotDe('anteD'),.5));
      const a=laminas(C,d);
      C.arq={rD,m,u,punho,fio:noFio,a,lam:lam.l,palma:C.junta('maoD').addScaledVector(rD,.09),apoio:punho.clone().addScaledVector(u,.040).addScaledVector(V().crossVectors(u,m),.017)};return C;}
    /* depois de C.aplica(): estica a corda entre as ponteiras de verdade */
    const estica=(C,treme=0)=>{const q=C.arq,F=[['C',1],['B',-1]];F.forEach(([n,s],i)=>{const o=C.def['arco'+n+3][1],pt=noArco(0,s*PONTA,curvo(PONTA)),T=C.pos['arco'+n+3].clone().add(V(pt[0]-o[0],pt[1]-o[1],pt[2]-o[2]).applyQuaternion(C.rot['arco'+n+3])),N=q.fio.clone().addScaledVector(q.m,treme),d=T.clone().sub(N),m=C.corda[i];m.position.copy(N);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());});};
    /* põe uma flecha: entalhe em p, ponta para d */
    const poeFlecha=(C,n,p,d,giro=0)=>{const l=d.clone().normalize(),r=abs(l.y)>.95?V(1,0,0):V(0,1,0);r.addScaledVector(l,-r.dot(l)).normalize();C.livre[n]=p.clone();C.gira(n,leva(V(0,0,1),V(q2,q2,0),l,r).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),giro)));};
    return{OSSOS,ESCALA,FREIO,poseA,estica,poeFlecha,largaArco,giroArco,empunha,naAljava};})();
  const S3=(()=>{const{PARADO,amostra,mov,DE,passo,respira}=KA,DO_CAVALEIRO=KA.MOV;
    /* Movimentos do Caçador. Metros no corpo de 1,78 m, segundos, graus. Os pés são escritos no chão.
       Canais do arco: mira (para onde aponta), cima (lâmina de cima), puxa [corda ao punho, mão na corda], pega [mão na aljava, mão na faca]. */
    
    const PI=Math.PI,{sin,cos,min,max}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},K=k=>t=>amostra(k,min(max(t,0),k.at(-1)[0]));
    const F=.165,junto=(A,B,k)=>{if(k<=0)return A;if(k>=1)return B;const o={};for(const c in B)o[c]=(A[c]||B[c]).map((v,i)=>mix(v,B[c][i]??v,k));return o;};
    /* parado: arco baixo na esquerda, atravessado à frente da coxa */
    const P0={...PARADO,maoE:[.31,.93,.20],poloE:[.8,-.3,-.7],mira:[.10,-.72,.62],cima:[-.10,.60,.79],puxa:[F,0],pega:[0,0],maoD:[-.35,.92,.10],lam:[-.10,-.55,.80]};
    /* de lado para o alvo, arco a meia altura, mão direita livre */
    const G={...P0,bacia:[0,.905,-.03],rb:[1,-48,0],lomba:[1,-3,0],peito:[2,-4,0],nuca:[-2,22,0],cabeca:[-2,30,0],peE:[.11,0,.23,6,0],peD:[-.13,0,-.25,-68,0],
      maoE:[.08,1.17,.42],poloE:[.8,-.8,-.1],mira:[-.05,-.30,.95],cima:[-.28,.90,.30],maoD:[-.27,1.03,.14],lam:[-.1,.25,.95],poloD:[-.8,-.5,-.5]};
    /* corda no queixo: ombros em linha com a flecha, cotovelo alto atrás */
    const CHEIA={bacia:[.01,.915,-.02],rb:[0,-66,0],lomba:[-1,-5,0],peito:[-3,-9,1],nuca:[1,33,-1],cabeca:[3,45,-5],maoE:[-.045,1.485,.605],poloE:[.7,-.75,0],mira:[0,0,1],cima:[-.16,1,0],puxa:[.700,1],poloD:[-.55,.30,-1],lam:[-.1,1,.1]};
    const NOCA={rb:[1,-54,0],peito:[2,-5,0],nuca:[2,24,0],cabeca:[8,30,0],maoE:[.0,1.22,.45],mira:[0,-.22,1],cima:[-.30,1,.2],puxa:[.215,1],pega:[0,0],lam:[-.2,.9,.4],poloD:[-.9,-.2,-.5]};
    const SOLTA={puxa:[F,0],maoD:[-.36,1.50,-.26],lam:[-.5,.7,-.5],poloD:[-.6,.1,-1]};
    /* aviso: a mão some atrás do ombro, a flecha vem, a corda vai ao queixo; só então parte */
    const tiro=({pega,noca,cheio,solta,fim,alto=[0,0,1],x={},w={}})=>{const C={...CHEIA,mira:alto,maoE:[CHEIA.maoE[0],CHEIA.maoE[1]+alto[1]*.5,CHEIA.maoE[2]],...x};return mov(G,[[0,{}],[pega*.55,{maoD:[-.34,1.50,-.02],lam:[-.2,.5,-.8],poloD:[-1,.2,-.1],rb:[0,-52,0]}],[pega-.03,{pega:[1,0],lam:[.42,-.88,-.1],poloD:[-.8,.6,.1],cabeca:[0,28,0],peito:[1,-2,2]}],[pega+.05,{}],
      [mix(pega,noca,.52),{pega:[0,0],maoD:[-.38,1.52,.06],lam:[-.3,-.3,.9],poloD:[-1,.1,-.3],maoE:[.05,1.22,.44]}],[noca,{...NOCA}],[noca+.06,{}],[mix(noca,cheio,.45),{maoE:[-.02,1.42,.53],mira:[0,mix(-.08,alto[1],.6),1],puxa:[.40,1],poloD:[-.8,.1,-.8],lam:[-.1,1,.2],rb:[0,-60,0],nuca:[2,29,0],cabeca:[4,37,-2]}],[cheio,C],[mix(cheio,solta,.6),{puxa:[C.puxa[0]+.006,1],...w}],[solta,{}],
      [solta+.035,{...SOLTA,puxa:[F,0],maoD:[-.20,1.53,-.16]}],[solta+.12,{maoD:SOLTA.maoD,maoE:[C.maoE[0]+.02,C.maoE[1]-.02,C.maoE[2]+.015],cima:[-.10,1,.22]}],[mix(solta,fim,.45),{rb:[0,-62,0],maoE:[.0,1.40,.56],mira:[0,-.10,1]}],[fim-.05,{...G}],[fim,G]]);};
    const TA={pega:.26,noca:.58,cheio:.96,solta:1.20,fim:2.0,alto:[0,-.135,1]},TM={pega:.28,noca:.62,cheio:1.02,solta:1.30,fim:2.4},TP={pega:.36,noca:.80,cheio:1.38,solta:1.80,fim:3.4,x:{puxa:[.735,1],bacia:[-.02,.895,-.05],rb:[-3,-68,0],peito:[-5,-10,2],peE:[.12,0,.23,6,0]}};
    const fl=(n,o,alvo,q)=>({n,pega:o.pega,noca:o.noca,solta:o.solta,alvo,q});
    const AV=tiro(TA),MI=tiro(TM),PES=tiro({...TP,w:{peito:[-6,-11,2]}});
    /* escuta: a cabeça procura, o corpo não */
    const escuta=mov(P0,[[0,{}],[1.2,{}],[1.8,{cabeca:[-2,-34,4],nuca:[0,-14,0]}],[3.6,{cabeca:[-3,-36,5]}],[4.1,{cabeca:[8,10,0],nuca:[4,2,0]}],[5.2,{}],[5.7,{cabeca:[-4,42,-5],nuca:[0,16,0],peito:[2,8,0],bacia:[-.012,.944,0]}],[7.6,{cabeca:[-4,46,-6]}],[8.3,{cabeca:[4,4,0],nuca:[-1,2,0],peito:[2,1,0],bacia:P0.bacia}],[9.6,P0]]);
    /* espreita: agachado, flecha já na corda, sola inteira no chão */
    const VE=.75,CE=1.35,esp0=passo(VE,CE,{y:.790,apoio:.70,alt:.075}),espreita=t=>{const p=esp0(t),z=VE*t,c=cos(t/CE*2*PI-.7*PI);return{...P0,...p,rb:[17,-26-4*c,1.5*c],lomba:[9,-2,0],peito:[8,-3+3*c,0],nuca:[-13,13,0],cabeca:[-15,18-2*c,0],maoE:[.10,1.00+.008*c,z+.50],poloE:[.9,-.5,-.1],mira:[-.22,-.42,.88],cima:[-.55,.78,.25],puxa:[.20,1],pega:[0,0],lam:[-.2,.9,.4],poloD:[-1,-.1,-.4],maoD:[-.2,1,z+.2]};};
    /* corrida: fase no ar, tronco adiante, arco na mão como peso de balança */
    const VC=5.6,CC=.64,cor0=passo(VC,CC,{apoio:.34,alt:.30,y:.885,inc:13}),corre=t=>{const p=cor0(t),z=VC*t,a=t/CC*2*PI,c=cos(a-.34*PI),s2=sin(a*2-.5);const j=[...p.bacia];j[1]=.885+.028*s2;j[2]=z-.04;return{...P0,...p,bacia:j,rb:[14,-11*c,3*c],lomba:[4,6*c,-1],peito:[4,15*c,-1],nuca:[-9,-5*c,0],cabeca:[-10,-5*c,0],maoD:[-.27+.05*c,1.13+.09*c,z+.14+.30*c],lam:[.15,.45+.4*c,.85],poloD:[-.5,-.5,-1],maoE:[.31,1.04-.06*c,z+.13-.25*c],poloE:[.6,-.5,-1],mira:[.25,-.80,.30],cima:[-.05,.30,.95],puxa:[F,0],pega:[0,0]};};
    /* troca de árvore: agacha atrás de um tronco, corre de lado 4,6 m com o corpo virado, para atrás do outro e já mira */
    const LADO=4.6,TT=[.42,1.72],zero=(p,z)=>{const q=DE(p,-z);return q;};
    const AG={...G,bacia:[0,.74,-.04],rb:[16,-40,0],lomba:[9,-2,0],peito:[8,-3,0],nuca:[-12,20,0],cabeca:[-14,24,0],maoE:[.14,.98,.44],mira:[-.2,-.45,.87],cima:[-.5,.8,.25],maoD:[-.28,.90,.20],peE:[.14,0,.28,6,0],peD:[-.17,.02,-.26,-50,14]};
    const anda=t=>{const u=clamp((t-TT[0])/(TT[1]-TT[0]),0,1);/* acelera e freia */return LADO*(u*u*(3-2*u)*.55+u*.45);};
    const troca=t=>{const d=anda(t),te=d/VC+CC*.17,a=ss(TT[0]-.10,TT[0]+.16,t),b=ss(TT[1]-.20,TT[1]+.10,t),c=zero(corre(te),VC*te),q=t<1?junto(respira(AG,t),c,a):junto(c,junto(AG,respira(G,t),ss(TT[1]+.15,TT[1]+.60,t)),b);return q;};
    const trocaLugar=t=>[-anda(t),-90*(ss(TT[0]-.22,TT[0]+.10,t)-ss(TT[1]-.12,TT[1]+.16,t))];
    /* fuga: vira e some; olha uma vez por cima do ombro */
    const VF=5.6,fuga=t=>{const v=ss(0,.45,t),te=max(0,t-.18),d=VF*te*ss(0,.5,te),tp=d/VF+.11,c=zero(corre(tp),VF*tp),o=junto(G,c,v),k=ss(1.0,1.2,t)*(1-ss(1.6,1.8,t));return{...o,nuca:[o.nuca[0]+4*k,o.nuca[1]-34*k,0],cabeca:[o.cabeca[0]+4*k,o.cabeca[1]-52*k,8*k]};};
    const fugaLugar=t=>{const te=max(0,t-.18),d=VF*te*ss(0,.5,te),g=-180*ss(.05,.42,t)+(-14)*ss(.6,1.6,t);return[-.55*ss(.3,2,t)*d*.18,g,-d];};
    /* faca: só encurralado. Mão ao cabo, corte de cima para dentro, arco afastado */
    const faca=mov(G,[[0,{}],[.22,{pega:[0,1],lam:[-.15,-.96,-.10],poloD:[-1,.1,-.6],cabeca:[4,26,0],maoE:[.34,1.20,.30],mira:[.5,-.3,.8],cima:[-.3,.9,.3]}],[.32,{}],[.46,{pega:[0,0],maoD:[-.36,1.14,.16],lam:[-.1,-.25,.95],bacia:[0,.86,-.02],rb:[7,-32,0]}],
      [.80,{maoD:[-.42,1.44,-.10],lam:[-.25,.75,.55],poloD:[-1,-.1,-.4],rb:[3,-46,0],peito:[2,-10,0],nuca:[-3,26,0],cabeca:[-4,30,0],bacia:[-.02,.85,-.07]}],[.95,{maoD:[-.42,1.47,-.13]}],[.98,{peE:[.13,.05,.36,4,-4]}],
      [1.08,{bacia:[.02,.80,.20],rb:[12,6,0],lomba:[7,6,0],peito:[8,10,0],nuca:[-11,-9,0],cabeca:[-12,-11,0],peE:[.14,0,.52,4,0],peD:[-.15,.01,-.24,-52,22],maoD:[.02,1.20,.68],lam:[.55,.10,.80],poloD:[-1,-.3,0],maoE:[.46,1.12,.10],mira:[.9,-.3,.3],cima:[-.2,.8,.5]}],[1.13,{maoD:[.14,1.10,.62],lam:[.85,-.15,.45]}],[1.35,{maoD:[.02,1.06,.50],rb:[8,-8,0],peito:[5,4,0],bacia:[.01,.83,.16]}],[1.48,{peE:[.13,.05,.38,5,3]}],[1.63,{...G,maoD:[-.30,1.10,.30],lam:[0,.15,1],maoE:[.30,1.12,.28],mira:[.4,-.4,.8],bacia:[0,.86,-.03],rb:[6,-34,0]}],[1.9,{}]]);
    /* arma o laço: joelho no chão, duas mãos no trabalho, para e escuta. O arco fica encostado ao lado */
    const L0={...P0,bacia:[0,.47,-.10],rb:[30,-4,0],lomba:[15,0,0],peito:[14,0,0],nuca:[2,0,0],cabeca:[8,0,0],peE:[.17,0,.24,8,0],peD:[-.16,.055,-.52,-10,62],joelhoD:[0,-.4,0],maoE:[.09,.30,.42],poloE:[1,.2,-.1],maoD:[-.10,.28,.40],lam:[.6,-.3,.7],poloD:[-1,.2,-.1]};
    const laco=mov(L0,[[0,{}],[.5,{maoD:[-.05,.22,.46],lam:[.5,-.6,.6]}],[.9,{maoE:[.13,.27,.45],maoD:[-.13,.30,.38]}],[1.3,{maoD:[-.03,.20,.47],cabeca:[11,3,0]}],[1.7,{maoE:[.07,.24,.47]}],[2.1,{maoD:[-.14,.36,.36],maoE:[.12,.36,.38]}],[2.45,{cabeca:[-20,-38,4],nuca:[-14,-20,0],rb:[22,-8,0],peito:[8,-6,0]}],[3.7,{cabeca:[-22,-42,5]}],[4.1,{cabeca:[8,4,0],nuca:[2,2,0],rb:[30,-4,0],peito:[14,0,0]}],[4.6,{maoD:[-.05,.20,.46],maoE:[.10,.25,.45]}],[5.4,L0]]);
    const Z=(p,d)=>DE(p,d);
    const ating=mov(G,[[0,{}],[.20,{}],[.26,{rb:[-9,-34,7],lomba:[-8,8,5],peito:[-10,16,8],nuca:[9,-6,-6],cabeca:[13,-10,-10],bacia:[.04,.87,-.11],maoD:[-.50,1.16,.02],maoE:[.32,1.26,.28],mira:[.4,.1,.9],cima:[-.5,.8,-.2]}],[.36,{peD:[-.16,.06,-.40,-66,8]}],[.48,{peD:[-.17,0,-.60,-66,0],bacia:[.02,.82,-.28],rb:[10,-40,2],lomba:[8,0,2],peito:[10,2,3],nuca:[-2,10,-2],cabeca:[2,14,-3],maoD:[-.20,1.10,.02],lam:[.5,.6,.5]}],[.70,{peE:[.13,.04,.0,6,0]}],[.86,{...Z(G,-.33),peE:[.12,0,-.10,6,0],peD:[-.17,0,-.60,-66,0]}],[1.3,{...Z(G,-.33),peE:[.12,0,-.10,6,0],peD:[-.17,0,-.60,-66,0]}]]);
    /* postura quebrada: leve como é, cai sobre um joelho e a mão; o arco fica fora do chão */
    const quebra=mov(G,[[0,{}],[.10,{}],[.17,{rb:[-10,-24,3],peito:[-11,4,4],cabeca:[-6,14,0],bacia:[0,.85,-.12],maoE:[.46,1.30,.16],mira:[.8,.1,.6],cima:[-.2,.9,-.3],maoD:[-.52,1.20,-.06]}],[.42,{bacia:[-.01,.66,-.14],rb:[14,-20,2],peito:[12,0,2],peD:[-.17,.03,-.44,-24,38],joelhoD:[0,-.2,0],maoD:[-.42,.60,.06],lam:[.1,.2,1]}],[.62,{bacia:[-.02,.44,-.08],rb:[36,-12,-4],lomba:[14,0,-2],peito:[12,0,-3],nuca:[-2,2,0],cabeca:[4,4,2],peE:[.16,0,.25,6,0],peD:[-.17,.055,-.48,-14,62],joelhoD:[0,-.4,0],maoD:[-.34,.105,.30],poloD:[-1,.3,-.4],maoE:[.42,.66,.30],mira:[.6,-.5,.6],cima:[-.05,.45,.90]}],[.76,{bacia:[-.02,.42,-.07],rb:[39,-12,-4]}],[1.5,{bacia:[-.02,.44,-.07],cabeca:[-16,10,0],nuca:[-10,4,0]}],[2.0,{}],[2.45,{bacia:[0,.56,.0],rb:[28,-16,0],maoD:[-.30,.52,.32],poloD:[-.9,-.1,-.5]}],[2.9,{bacia:[0,.80,.0],rb:[14,-32,0],lomba:[6,0,0],peito:[7,0,0],peD:[-.15,.02,-.36,-40,24],joelhoD:[0,0,0],maoE:[.20,1.04,.42],mira:[.1,-.4,.9],cima:[-.3,.85,.4]}],[3.3,{...G}]]);
    /* derrubado: rola nas costas, vira, sobe pela mão no joelho; o arco fica estendido ao lado para não quebrar */
    const QUEDA=DO_CAVALEIRO.queda.k,DEI={mira:[.95,.30,0],cima:[.12,.10,.99]},arcoQ=mov({mira:G.mira,cima:G.cima},[[0,{}],[.10,{}],[.30,{mira:[.8,.0,.6],cima:[-.3,.9,-.2]}],[.80,{mira:[.9,.3,.2],cima:[.1,.35,.93]}],[1.0,DEI],[2.9,DEI],[3.8,{mira:[.9,-.3,.1],cima:[.05,.12,.99]}],[4.5,{mira:[.6,-.6,.4],cima:[0,.45,.9]}],[5.4,{mira:G.mira,cima:G.cima}],[5.5,{}]]);
    const queda=t=>{const T=min(t,5.5),p={...amostra(QUEDA,T)},a=ss(0,.12,t),b=ss(4.95,5.45,t),q=amostra(arcoQ,T),o={...G};for(const c in p){if(!G[c])continue;const g=Z(G,c==='peE'||c==='peD'?0:-.72)[c];o[c]=p[c].map((v,i)=>t<.12?mix(G[c][i]??v,v,a):v);if(b>0&&c!=='peE'&&c!=='peD')o[c]=o[c].map((v,i)=>mix(v,g[i]??v,b));}
      const j=ss(3.75,4.1,t)*(1-ss(4.75,5.1,t)),y=o.bacia[1];o.maoD=o.maoD.map((v,i)=>mix(v,[.0,y+.06,-.60][i],j));o.maoE=[o.maoE[0]+.05,max(o.maoE[1],.10),o.maoE[2]];return{...o,...q};};
    /* morte: sente a flecha, dá dois passos curtos, vai aos joelhos, larga o arco, tomba de lado */
    const morre=mov(G,[[0,{}],[.08,{}],[.16,{rb:[-11,-34,4],lomba:[-8,2,0],peito:[-12,8,2],nuca:[10,4,0],cabeca:[14,4,0],bacia:[0,.88,-.14],maoE:[.32,1.30,.30],mira:[.3,.1,.9],cima:[-.4,.9,-.2],maoD:[-.42,1.36,-.06]}],[.32,{peD:[-.16,.07,-.42,-60,8]}],[.46,{peD:[-.17,0,-.58,-58,0],bacia:[.01,.83,-.30],rb:[6,-28,2],lomba:[8,0,2],peito:[10,2,2],nuca:[2,2,0],cabeca:[12,0,0],maoD:[-.04,1.20,-.10],lam:[.6,.7,.2],poloD:[-.9,-.4,.3],maoE:[.34,1.04,.10],mira:[.2,-.5,.8],cima:[-.3,.8,.5]}],[.72,{cabeca:[20,-2,0]}],[.95,{peE:[.14,.05,-.04,8,6],bacia:[.02,.76,-.34]}],[1.10,{peE:[.15,0,-.18,8,0]}],
      [1.45,{bacia:[.01,.52,-.30],rb:[14,-14,0],lomba:[12,0,0],peito:[13,0,0],peE:[.16,.055,-.72,8,64],peD:[-.17,.055,-.76,-10,64],joelhoE:[0,-.6,0],joelhoD:[0,-.6,0],maoD:[-.03,.86,-.06],maoE:[.38,.60,-.12],mira:[.6,-.5,.5],cima:[-.05,.35,.93]}],[1.60,{bacia:[.01,.475,-.32]}],[1.72,{bacia:[.01,.49,-.32]}],[2.3,{cabeca:[-8,-6,4],nuca:[-6,0,0],maoE:[.38,.42,-.14],maoD:[-.03,.88,-.08]}],[2.75,{cabeca:[18,-4,8],rb:[10,-12,-6]}],
      [3.15,{bacia:[-.10,.36,-.30],rb:[24,-10,-42],lomba:[8,0,-6],peito:[8,0,-8],nuca:[4,0,-4],cabeca:[10,-4,-10],maoD:[-.42,.40,-.02],poloD:[-.8,.4,.2],maoE:[.16,.52,.06]}],[3.40,{bacia:[-.18,.185,-.30],rb:[38,-8,-80],lomba:[8,0,-2],peito:[6,0,2],nuca:[4,0,10],cabeca:[8,-4,16],maoD:[-.70,.075,.30],lam:[-.4,.1,.9],maoE:[-.38,.12,.42],poloE:[.3,.8,.5],peE:[.02,.10,-.74,20,72],peD:[-.14,.07,-.80,-30,76],joelhoE:[.2,-.2,.8],joelhoD:[-.3,-.2,.8]}],[3.50,{cabeca:[8,-4,10],bacia:[-.18,.20,-.30]}],[3.64,{cabeca:[8,-6,17],bacia:[-.18,.185,-.30]}],[4.6,{maoE:[-.38,.10,.46],peito:[9,0,2]}],[5.2,{}]]);
    
    /* fases: [aviso até, ativo até, volta até]; fl = vida da flecha; lugar = [x, giro, z] do corpo; larga = arco solto; faca = saiu da bainha */
    const CH=12;const ALVO=CH;
    const MOV={
      escuta:{n:'Escuta',dur:9.6,laco:1,f:t=>respira(amostra(escuta,t),t)},
      espreita:{n:'Espreita agachado',dur:CE*4,laco:1,f:espreita,desloca:VE*CE*4,fl:{n:'flecha',pega:-9,noca:-9,solta:1e9}},
      corrida:{n:'Corrida',dur:CC*6,laco:1,f:corre,desloca:VC*CC*6},
      aviso:{n:'Tiro de aviso, no chão',dur:2.0,fases:[1.20,1.24,2.0],f:K(AV),fl:fl('flecha',TA,[.15,0,CH-1.5]),alvo:1},
      mirado:{n:'Tiro mirado',dur:2.4,fases:[1.30,1.34,2.4],f:K(MI),fl:fl('flecha',TM,[.10,1.12,CH-.52]),alvo:1},
      pesada:{n:'Flecha pesada',dur:3.4,fases:[1.80,1.84,3.4],f:K(PES),fl:fl('flecha2',TP,[.02,1.20,CH-.52],1),alvo:1},
      troca:{n:'Troca de árvore',dur:2.9,f:troca,lugar:trocaLugar},
      faca:{n:'Faca, encurralado',dur:1.9,fases:[.95,1.13,1.68],f:K(faca),faca:.27,perto:1},
      laco:{n:'Arma o laço',dur:5.4,laco:1,f:t=>amostra(laco,t),encosta:1},
      dano:{n:'Atingido',dur:1.3,golpe:.20,f:K(ating)},
      postura:{n:'Postura quebrada',dur:3.3,golpe:.10,f:K(quebra)},
      queda:{n:'Queda e levantar',dur:5.5,golpe:.08,f:queda},
      fuga:{n:'Foge para o mato',dur:2.6,f:fuga,lugar:fugaLugar},
      morte:{n:'Morte',dur:5.2,golpe:.08,f:K(morre),larga:2.45}};
    return{MOV,P0,G,AG,VE,CE,VC,CC};})();
  V8.cacador={...S1,...S2,...S3,Corpo,TAM:.80,OLHOS:[[0.02878, 1.64343, 0.11221], [-0.02878, 1.64343, 0.11221]],material};
}
