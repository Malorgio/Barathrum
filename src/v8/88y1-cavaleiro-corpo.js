/* ---------- CAVALEIRO ERRANTE: O CORPO E O MOVIMENTO ----------
   Gerado por ferramentas/cavaleiro.py a partir de previas/inimigos. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;
  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};
  const S1=(()=>{const H=Math.hypot,PI=Math.PI;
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
        
        madeira:mt('madeira','tabua',{e:.6,ganho:.55,sat:.6,rel:1.2}),
        tinta:junta(mt('tinta','tabua',{e:.42,ganho:.95,sat:.75,rel:1.3}),`{vec3 L=(uInv*vec4(vB,1.)).xyz;vec2 q=vec2(L.x/.56+.5,(.29-L.y)/.80);vec4 b=vec4(texture2D(tBr,vec2(q.x,q.y*.5)).rgb,texture2D(tBr,vec2(q.x,q.y*.5+.5)).g);b.a*=.74;b.rgb*=.72;float fe=mn(vB*vec3(40.,40.,8.)),ta=clamp(b.a*(.55+.7*fe)*1.25,0.,1.);vec3 md=cc*vec3(.58,.50,.42);cc=mix(md,b.rgb*(.55+.5*lu+.3*n4)*.62,ta);gRu=mix(.88,.50+.3*n4,ta);float tj=smoothstep(.65,.9,n2*.6+n4*.4);cc=mix(cc,cc*.35,tj*.7);gH+=ta*.0006;}`,{uni:{uInv:{value:inv},tBr:{value:escudo}},topo:'uniform mat4 uInv;uniform sampler2D tBr;'}),
        breu:Object.assign(new THREE.MeshBasicMaterial({color:0x020202}),{userData:{v8a:true}}),pedra:mt('pedra','pedra',{e:1.7,ganho:.62,sat:.6,rel:1.1}),sarja:[sC,sN]};};
    return{materias};})();
  const S2=(()=>{const q2=Math.SQRT1_2,PI=Math.PI,G=PI/180,H=Math.hypot,abs=Math.abs,max=Math.max,min=Math.min;
    const lado=(s,n)=>{const A=[s*.195,1.435,-.01],B=[A[0]+s*q2*.29,A[1]-q2*.29,-.01],M=[B[0]+s*q2*.26,B[1]-q2*.26,0];return{['braco'+n]:['peito',A],['ante'+n]:['braco'+n,B],['mao'+n]:['ante'+n,M],['coxa'+n]:['bacia',[s*.095,.93,0]],['canela'+n]:['coxa'+n,[s*.105,.50,.015]],['pe'+n]:['canela'+n,[s*.11,.085,-.02]]};};
    const OSSOS_H={bacia:[null,[0,.96,0]],lomba:['bacia',[0,1.10,0]],peito:['lomba',[0,1.26,-.01]],nuca:['peito',[0,1.50,.0]],cabeca:['nuca',[0,1.56,.02]],...lado(1,'E'),...lado(-1,'D'),capa0:['peito',[0,1.30,-.14]],capa1:['capa0',[0,.90,-.20]],capa2:['capa1',[0,.55,-.22]]};
    const ESCALA=1.06;
    /* ossos do jogador da prévia, mais juntas do arnês: cada peça dobra com metade do ângulo da junta que cobre */
    const o={...OSSOS_H};for(const k of['capa0','capa1','capa2'])delete o[k];
    for(const[s,n]of[[1,'E'],[-1,'D']]){o['omb'+n]=['peito',o['braco'+n][1]];o['cot'+n]=['braco'+n,o['ante'+n][1]];o['joe'+n]=['coxa'+n,o['canela'+n][1]];o['esca'+n]=['bacia',[s*.10,.965,.10]];}
    o.viseira=['cabeca',[0,1.665,.02]];o.espada=['maoD',o.maoD[1]];o.escudo=['anteE',o.anteE[1]];
    const OSSOS=o;
    
    const INV=(()=>{const Be=OSSOS.anteE[1],Ne=OSSOS.maoE[1];return new THREE.Matrix4().makeBasis(V(-q2,q2,0),V(0,0,1),V(q2,q2,0)).setPosition(mix(Be[0],Ne[0],.62)+q2*.122,mix(Be[1],Ne[1],.62)+q2*.122,.01).invert();})();
    /* ---- pose ---- ver movimentos.js para o formato */
    const mul=(a,b)=>a.clone().multiply(b),qe=a=>eul(a[0]*G,a[1]*G,a[2]*G),meio=(a,b,t=.5)=>a.clone().slerp(b,t),I4=new THREE.Quaternion();
    function poseC(C,p,mo){C.zera();C.livre={};C.raiz=V(...p.bacia);let a=qe(p.rb);C.gira('bacia',a);for(const n of['lomba','peito','nuca','cabeca']){a=mul(a,qe(p[n]));C.gira(n,a);}
      C.gira('viseira',mul(a,eul(-p.vis[0]*G,0,0)));
      for(const[s,n]of[[1,'E'],[-1,'D']]){const f=p['pe'+n],Q=mul(eul(0,f[3]*G,0),eul(f[4]*G,0,0)),O=OSSOS['pe'+n][1],k=V(f[0],f[1],f[2]).add(V(0,O[1],0).applyQuaternion(Q)),j=f[3]*G,jo=p['joelho'+n];
        doisOssos(C,'coxa'+n,'canela'+n,'pe'+n,k,V(Math.sin(j)+jo[0],.1+jo[1],Math.cos(j)+jo[2]));C.gira('pe'+n,Q);C.gira('joe'+n,meio(C.rotDe('coxa'+n),C.rotDe('canela'+n)));
        /* escarcela: não entra na coxa, e não passa de 80 graus */const cx=C.rotDe('coxa'+n),rb=C.rotDe('bacia'),rel=mul(rb.clone().invert(),cx),fr=V(0,-1,0).applyQuaternion(rel),an=clamp(Math.atan2(fr.z,-fr.y),-.1,1.4);C.gira('esca'+n,mul(rb,eul(-max(0,an)*.86-(mo?clamp(mo.e,-.02,.38):0),0,0)));}
      /* braço da espada: a lâmina manda; os dedos seguem o antebraço */
      {const l=V(...p.lam).normalize(),m=V(...p.maoD);doisOssos(C,'bracoD','anteD','maoD',m,V(...p.poloD));const fo=V(-q2,-q2,0).applyQuaternion(C.rotDe('anteD')),dd=fo.addScaledVector(l,-fo.dot(l));if(dd.length()<.25)dd.addScaledVector(V(...p.poloD).multiplyScalar(-1),.4).addScaledVector(l,-dd.dot(l));C.gira('maoD',leva(V(0,0,1),V(-q2,-q2,0),l,dd.normalize()));}
      /* braço do escudo: o antebraço gira para a face olhar para onde interessa */
      {doisOssos(C,'bracoE','anteE','maoE',V(...p.maoE),V(...p.poloE));const e=C.rotDe('anteE'),ei=V(q2,-q2,0).applyQuaternion(e),at=V(q2,q2,0).applyQuaternion(e),al=V(...p.face);al.addScaledVector(ei,-al.dot(ei));if(al.length()>.05){al.normalize();const g=Math.atan2(at.clone().cross(al).dot(ei),at.dot(al));C.gira('anteE',mul(new THREE.Quaternion().setFromAxisAngle(ei,g),e));}C.gira('maoE',C.rotDe('anteE').clone());}
      for(const n of'ED'){C.gira('omb'+n,mul(meio(C.rotDe('peito'),C.rotDe('braco'+n),.55),eul(mo?mo.o*.6:0,0,mo?(n==='E'?1:-1)*mo.o:0)));C.gira('cot'+n,meio(C.rotDe('braco'+n),C.rotDe('ante'+n)));}
      C.gira('escudo',C.rotDe('anteE').clone());C.gira('espada',C.rotDe('maoD').clone());
      return C;}
    return{ESCALA,OSSOS,INV,poseC};})();
  const S3=(()=>{
    /* Capa de lã por pontos e fios: cai pelo peso, abre com o passo, atrasa na parada e não entra no corpo. */
    
    const PASSO=1/120,max=Math.max,min=Math.min,mix=(a,b,t)=>a+(b-a)*t;
    class Capa{
      constructor(TX,{alt=1.12,larg=1.10,topo=.74,NX=30,NY=34,osso='peito',pin,nome='capa',tinta=[1.0,.42,.36],ganho=.17,ba=.35,furos=[[.17,.86,.030],[-.24,.62,.036],[.33,.55,.022]],atrito=.045,tras=0}={}){Object.assign(this,{alt,NX,NY,osso,atrito,tras});const n=(NX+1)*(NY+1);this.P=new Float64Array(n*3);this.Q=new Float64Array(n*3);this.L=[];this.larg=larg;
        const w=j=>mix(topo,larg,Math.pow(j/NY,.8)),id=(i,j)=>j*(NX+1)+i,B=new Float32Array(n*3),I=[];this.rep=[];
        for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const k=id(i,j)*3;B[k]=(i/NX-.5)*w(j);B[k+1]=.35+alt*(1-j/NY);B[k+2]=0;if(i<NX&&j<NY)I.push(id(i,j),id(i,j+1),id(i+1,j+1),id(i,j),id(i+1,j+1),id(i+1,j));}
        const li=(a,b,r)=>{const x=B[a*3]-B[b*3],y=B[a*3+1]-B[b*3+1];this.L.push([a,b,Math.hypot(x,y),r]);};for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){if(i<NX)li(id(i,j),id(i+1,j),1);if(j<NY)li(id(i,j),id(i,j+1),1);if(i<NX&&j<NY){li(id(i,j),id(i+1,j+1),.5);li(id(i+1,j),id(i,j+1),.5);}if(i<NX-1)li(id(i,j),id(i+2,j),.16);if(j<NY-1)li(id(i,j),id(i,j+2),.12);}
        /* onde prende: de um ombro ao outro, passando atrás do gorjal, já em pregas */this.pin=[];for(let i=0;i<=NX;i++){const u=i/NX*2-1,a=Math.abs(u);this.pin.push(pin?pin(u,i):V(u*.185,1.478-.040*a*a,-.118-.026*(1-a*a)+.062*a**4-.011*Math.cos(i*PI2)));}
        const g=this.g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aB',new THREE.BufferAttribute(B,3));const C=new Float32Array(n*4);for(let i=0;i<n;i++)C.set([1,.95,0,0],i*4);g.setAttribute('aC',new THREE.BufferAttribute(C,4));g.setIndex(I);
        const m=material('cav2-'+nome,{c:TX.sarja[0],n:TX.sarja[1],e:.095,ganho,sat:0,tinta,rel:.85,modo:'pano',sujo:0}),f=m.onBeforeCompile;m.side=THREE.DoubleSide;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('attribute vec4 aC;','attribute vec4 aC;attribute vec3 aB;').replace('vB=position;vBN=normal;','vB=aB;vBN=vec3(0.,0.,1.);');
          s.fragmentShader=s.fragmentShader.replace('cc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;',`{float ba=${ba.toFixed(3)}+.07*mn(vec3(vB.x*13.,1.,2.))+.10*pow(mn(vec3(vB.x*5.+3.,4.,1.)),2.)+.018*mn(vec3(vB.x*70.,1.,1.));if(vB.y<ba)discard;float fr=9.;${furos.map(([x,y,r])=>`fr=min(fr,length((vB.xy-vec2(${x.toFixed(3)},${y.toFixed(3)}))*vec2(1.,.42))+.022*mn(vB*70.)-${r.toFixed(3)});`).join('')}if(fr<0.)discard;
          float mo=smoothstep(.72,.40,vB.y+.12*(n2-.5));cc*=mix(1.,.42,mo);gRu=mix(gRu,.62,mo);float lm=smoothstep(.62,.40,vB.y+.16*(n1-.5)+.06*(n4-.5));cc=mix(cc,vec3(.058,.042,.028)*(.6+.7*n4),lm*.8);cc*=mix(.45,1.,min(smoothstep(ba,ba+.016,vB.y),smoothstep(0.,.010,fr)));cc*=.75+.5*n3;float sg=smoothstep(.62,.8,n1*.6+n4*.4);cc=mix(cc,cc*vec3(.55,.42,.40),sg);}\ncc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;`);};const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+nome+'3';
        this.m=new THREE.Mesh(g,m);this.m.castShadow=true;this.m.receiveShadow=true;this.m.frustumCulled=false;this.resto=0;this.t=0;}
      /* pinos no mundo e cápsulas do corpo no mundo */
      prende(C){const q=C.rotDe(this.osso),o=C.def[this.osso][1],p=C.pos[this.osso],M=this.quadro?this.quadro(C):C.g.matrixWorld,s=C.g.scale.x;this.W=this.pin.map(v=>v.clone().sub(V(...o)).applyQuaternion(q).add(p).applyMatrix4(M));
        const w=(b,v)=>C.pos[b].clone().add(v?V(...v).applyQuaternion(C.rotDe(b)):V(0,0,0)).applyMatrix4(M),K=[];K.push([w('lomba',[0,-.02,-.01]),w('lomba',[0,.10,-.01]),.150*s],[w('peito',[-.075,.02,-.010]),w('peito',[-.065,.15,-.012]),.140*s],[w('peito',[.075,.02,-.010]),w('peito',[.065,.15,-.012]),.140*s],[w('bacia',[-.07,.0,0]),w('bacia',[.07,.0,0]),.165*s+(this.folga||0)]);
        for(const n of'ED')K.push([w('braco'+n),w('ante'+n),.082*s],[w('ante'+n),w('mao'+n),.066*s],[w('coxa'+n),w('canela'+n),(this.osso==='bacia'?.158:.132)*s+(this.folga||0)*1.6],[w('canela'+n),w('pe'+n),.080*s],[w('pe'+n,[0,-.03,-.04]),w('pe'+n,[0,-.05,.13]),.062*s]);if(this.folga){/* pano grosso: a aba de trás, entre as pernas, também segura a capa */const a=w('bacia',[0,-.05,-.13]),b=w('canelaE').add(w('canelaD')).multiplyScalar(.5),t=w('bacia',[0,0,-1]).sub(w('bacia',[0,0,0]));t.y=0;t.normalize();K.push([a,b.addScaledVector(t,.15*s),.13*s]);}this.K=K;return this;}
      poe(C){const{NX,NY}=this;this.s=C.g.scale.x;this.prende(C);const s=C.g.scale.x,q=C.g.quaternion.clone().multiply(C.rotDe(this.osso));q.x=q.z=0;q.normalize();const tr=V(0,0,this.osso==='bacia'&&this.pin[0].z>0?1:-1).applyQuaternion(q);for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const k=(j*(NX+1)+i)*3,w=this.W[i],d=j/NY;this.P[k]=this.Q[k]=w.x+tr.x*(.04+.10*d+this.tras*d)+(w.x-this.W[NX>>1].x)*d*.5;this.P[k+1]=this.Q[k+1]=max((this.solo||0)+.02,w.y-d*this.alt*s);this.P[k+2]=this.Q[k+2]=w.z+tr.z*(.04+.10*d+this.tras*d)+(w.z-this.W[NX>>1].z)*d*.5;}/* assentar levava 220 passos, 20 a 60 ms por pano, mesmo com o dono a 200 m: de longe bastam 40, e o resto cai andando */const o=C.g.position,lg=Math.hypot(player.pos.x-o.x,player.pos.z-o.z)>70;for(let i=lg?180:0;i<220;i++)this.passo(PASSO);this.escreve();}
      passo(dt){const{NX,NY,atrito}=this,P=this.P,Q=this.Q,n=P.length/3,N=NX+1;this.t+=dt;const am=Math.pow(atrito,dt),vt=.55+.45*Math.sin(this.t*.9)+.3*Math.sin(this.t*2.3),solo=(this.solo||0)+.012,VOLTAS=this.voltas||7;
        for(let i=N;i<n;i++){const k=i*3,x=P[k],y=P[k+1],z=P[k+2];const vx=(x-Q[k])*am,vy=(y-Q[k+1])*am,vz=(z-Q[k+2])*am;Q[k]=x;Q[k+1]=y;Q[k+2]=z;const f=.5+.5*Math.sin(this.t*3.1+x*5+y*4);P[k]=x+vx+dt*dt*(1.1*vt*f);P[k+1]=y+vy-9.8*dt*dt;P[k+2]=z+vz-dt*dt*(.7*vt*f);}
        for(let it=0;it<VOLTAS;it++){for(let i=0;i<N;i++){const w=this.W[i];P[i*3]=w.x;P[i*3+1]=w.y;P[i*3+2]=w.z;}
          for(const[a,b,l,r]of this.L){const p=a*3,q=b*3,x=P[q]-P[p],y=P[q+1]-P[p+1],z=P[q+2]-P[p+2],d=Math.sqrt(x*x+y*y+z*z)||1e-6,e=(d-l*this.s)/d*r;if(r<.3&&d>l*this.s)continue;const wa=a<N?0:b<N?1:.5,wb=b<N?0:a<N?1:.5;P[p]+=x*e*wa;P[p+1]+=y*e*wa;P[p+2]+=z*e*wa;P[q]-=x*e*wb;P[q+1]-=y*e*wb;P[q+2]-=z*e*wb;}
          if(it%2===0)for(const[A,B,r]of this.K){const dx=B.x-A.x,dy=B.y-A.y,dz=B.z-A.z,l=dx*dx+dy*dy+dz*dz||1e-6;for(let i=N;i<n;i++){const k=i*3,x=P[k]-A.x,y=P[k+1]-A.y,z=P[k+2]-A.z;let t=(x*dx+y*dy+z*dz)/l;t=t<0?0:t>1?1:t;const ex=x-dx*t,ey=y-dy*t,ez=z-dz*t,d2=ex*ex+ey*ey+ez*ez;if(d2<r*r){const d=Math.sqrt(d2)||1e-6,f=(r-d)/d;P[k]+=ex*f;P[k+1]+=ey*f;P[k+2]+=ez*f;/* atrito no ferro */Q[k]+=(P[k]-Q[k])*.12;Q[k+1]+=(P[k+1]-Q[k+1])*.12;Q[k+2]+=(P[k+2]-Q[k+2])*.12;}}}
          for(let i=N;i<n;i++){const k=i*3;if(P[k+1]<solo){P[k+1]=solo;Q[k]+=(P[k]-Q[k])*.5;Q[k+2]+=(P[k+2]-Q[k+2])*.5;}}}}
      /* anda o tempo; o alvo dos pinos vai de onde estava a onde está, para não dar puxão */
      anda(C,dt){this.s=C.g.scale.x;const W0=this.W,K0=this.K;this.prende(C);if(!W0||dt<=0)return;const W1=this.W,K1=this.K;this.resto=min(this.resto+dt,.1);const n=Math.floor(this.resto/PASSO);this.resto-=n*PASSO;for(let i=1;i<=n;i++){const u=i/n;this.W=W1.map((w,k)=>W0[k].clone().lerp(w,u));this.K=K1.map((c,k)=>[K0[k][0].clone().lerp(c[0],u),K0[k][1].clone().lerp(c[1],u),c[2]]);this.passo(PASSO);}this.W=n?W1:W0;this.K=n?K1:K0;this.escreve();}
      escreve(){const a=this.g.attributes.position;a.array.set(this.P);a.needsUpdate=true;this.g.computeVertexNormals();}
    }
    const PI2=Math.PI*.92;Capa.prototype.s=1.06;
    /* abas do tabardo rasgado: uma na frente, uma atrás, presas no cinto */
    const abas=(TX,o={})=>[1,-1].map(f=>new Capa(TX,{alt:f>0?.50:.56,larg:f>0?.27:.34,topo:f>0?.22:.30,NX:f>0?9:11,NY:16,osso:'bacia',pin:u=>V(u*(f>0?.095:.13),.985-.012*u*u,f*(f>0?.198-.018*u*u:.196-.030*u*u)),nome:'aba'+f,tinta:[1.0,.72,.34],ganho:.24,ba:.36,furos:f>0?[[.05,.55,.014]]:[[-.07,.60,.018]],atrito:.10,...o}));
    return{Capa,abas};})();
  const S4=(()=>{
    /* Movimentos do Cavaleiro Errante. Tempo em segundos, metros no corpo de 1,78 m, graus nos giros.
       Os pés são escritos no chão: enquanto o quadro-chave repete o pé, ele não se move. O corpo anda porque o pé andou. */
    const PI=Math.PI,{sin,cos,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
    /* bacia, rb..cabeca [x,y,z]; pé [x,y,z,giro,ponta]; mão da espada + para onde vai a lâmina; mão do escudo + face; polos = para onde vai o cotovelo; vis = viseira aberta */
    const GUARDA={bacia:[0,.885,-.02],rb:[3,-30,0],lomba:[4,2,0],peito:[5,2,0],nuca:[-4,12,0],cabeca:[-5,14,0],vis:[0],
      peE:[.15,0,.25,2,0],peD:[-.17,0,-.27,-48,0],joelhoE:[0,0,0],joelhoD:[0,0,0],
      maoD:[-.40,1.06,.06],lam:[-.10,.62,.78],poloD:[-.7,-.6,-.5],maoE:[.13,1.20,.40],face:[.18,.05,1],poloE:[.9,-.6,-.1]};
    const PARADO={bacia:[.015,.945,0],rb:[0,-4,1],lomba:[1,1,-1],peito:[2,1,0],nuca:[-1,2,0],cabeca:[4,4,0],vis:[0],
      peE:[.13,0,.06,14,0],peD:[-.13,0,-.05,-20,0],joelhoE:[0,0,0],joelhoD:[0,0,0],
      maoD:[-.38,.93,.10],lam:[-.16,-.93,.34],poloD:[-.8,-.3,-.6],maoE:[.37,.90,.10],face:[1,.05,.25],poloE:[.8,-.3,-.7]};
    /* chaves herdam da anterior: só se escreve o que muda */
    const mov=(base,ks)=>{let a=base;return ks.map(([t,d])=>{a={...a,...d};return[t,a];});};
    /* curva sem passar do ponto (cúbica monótona), canal por canal */
    const inclina=(K,i,c,j)=>{const n=K.length-1;if(i===0||i===n)return 0;const h0=K[i][0]-K[i-1][0],h1=K[i+1][0]-K[i][0],d0=(K[i][1][c][j]-K[i-1][1][c][j])/h0,d1=(K[i+1][1][c][j]-K[i][1][c][j])/h1;return d0*d1<=0?0:(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1);};
    const amostra=(K,t)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const[a,A]=K[i],[b,B]=K[i+1],h=b-a,u=clamp((t-a)/h,0,1),u2=u*u,u3=u2*u,o={};for(const c in A)o[c]=A[c].map((v,j)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*inclina(K,i,c,j)+(3*u2-2*u3)*B[c][j]+(u3-u2)*h*inclina(K,i+1,c,j));return o;};
    const z=(p,d)=>[p[0],p[1],p[2]+d,...p.slice(3)],soma=(p,d)=>p.map((v,i)=>v+(d[i]||0));
    
    /* ---- golpes ---- */
    const G=GUARDA,PD2=[-.17,0,.42,-24,0],PE2=[.17,0,.95,6,0];
    /* armar por cima do ombro direito; o escudo abre e o peso vai para trás */
    const ARMA1={bacia:[-.045,.870,-.07],rb:[1,-46,-2],lomba:[-1,-7,-2],peito:[-2,-9,-3],nuca:[0,24,2],cabeca:[-4,24,0],maoD:[-.36,1.63,-.20],lam:[-.18,.50,-.85],poloD:[-1,.25,-.3],maoE:[.32,1.18,.36],face:[.55,.05,.85]};
    const cruza=(d)=>({maoD:[-.02,1.30,.56+d],lam:[-.05,.42,.90],poloD:[-.9,-.2,-.1]});
    const FIM1=(d)=>({bacia:[.03,.815,.16+d],rb:[13,16,2],lomba:[8,7,2],peito:[9,8,2],nuca:[-12,-14,0],cabeca:[-12,-14,0],maoD:[.25,.92,.50+d],lam:[.42,-.38,.82],poloD:[-.8,-.3,-.2],maoE:[.46,1.10,.16+d],face:[1,.1,.35],poloE:[.9,-.4,-.5]});
    const DE=(p,d)=>{const q={};for(const c of['bacia','peE','peD','maoD','maoE'])if(p[c])q[c]=z(p[c],d);return{...p,...q};};
    const corte=mov(G,[[0,{}],[.17,{bacia:[-.02,.872,-.05]}],[.40,ARMA1],[.48,{...ARMA1,bacia:[-.03,.865,-.03],maoD:[-.34,1.67,-.10],lam:[-.15,.90,-.42],peD:[-.17,.05,-.18,-44,8]}],[.512,{maoD:[-.24,1.60,.20],lam:[-.12,.96,.26],peD:[-.17,.07,-.04,-40,8]}],
      [.545,{bacia:[0,.845,.07],rb:[8,-14,0],lomba:[4,0,0],peito:[4,-2,0],nuca:[-6,6,0],cabeca:[-10,8,0],peD:[-.17,.08,.14,-32,4],...cruza(.02)}],
      [.61,{...FIM1(.10),peD:PD2}],[.72,{bacia:[.03,.795,.27],maoD:[.33,.80,.42],lam:[.80,-.52,.30]}],[.88,{}],
      [1.21,{...DE(G,.35),peE:[.15,.0,.25,2,0],peD:PD2,rb:[4,-8,0],peE:[.16,.05,.40,2,4]}],[1.32,{...DE(G,.60),peD:PD2,peE:PE2,rb:[3,4,0],nuca:[-4,0,0],cabeca:[-5,0,0]}],[1.60,{...DE(G,.67),peE:[.15,0,.95,2,0],peD:[-.17,0,.42,-46,0]}]]);
    /* três tempos: direita-esquerda, volta, e o terceiro que espera */
    const d1=.35,ARMA2={bacia:[.05,.835,.27],rb:[8,38,2],lomba:[4,8,2],peito:[3,12,2],nuca:[-6,-24,0],cabeca:[-8,-26,0],maoD:[.30,1.22,.42],lam:[.72,.28,-.52],poloD:[-.5,-.6,.3],maoE:[.50,1.08,.10],face:[1,.1,.3]};
    const FIM2={bacia:[-.03,.830,.62],rb:[8,-30,-2],lomba:[4,-6,-2],peito:[4,-8,-2],nuca:[-6,18,0],cabeca:[-8,20,0],maoD:[-.50,1.10,.78],lam:[-.66,-.08,.74],poloD:[-.8,-.5,-.4],maoE:[.30,1.10,.86],face:[.7,.05,.7],poloE:[.9,-.6,-.1]};
    const ALTO={bacia:[-.01,.915,.62],rb:[-5,-16,0],lomba:[-5,-4,0],peito:[-7,-4,0],nuca:[6,10,0],cabeca:[4,10,0],maoD:[-.13,1.86,.58],lam:[.04,.42,-.90],poloD:[-1,.1,.4],maoE:[.30,1.34,.98],face:[.35,.25,1]};
    const QUEDA=(d)=>({bacia:[.0,.745,.20+d],rb:[24,2,0],lomba:[14,0,0],peito:[13,0,0],nuca:[-16,0,0],cabeca:[-20,0,0],maoD:[-.02,.74,.78+d],lam:[.03,-.42,.90],poloD:[-1,.0,-.2],maoE:[.38,.92,.34+d],face:[.8,.3,.6],poloE:[.9,-.2,-.5]});
    const tres=mov(G,[...corte.slice(0,7).map(([t,p])=>[t,p]),[.72,{bacia:[.03,.795,.27],maoD:[.33,.80,.42],lam:[.80,-.52,.30]}],[.88,{bacia:[.04,.81,.27]}],
      [1.20,ARMA2],[1.33,{...ARMA2,maoD:[.32,1.25,.44],lam:[.92,.24,-.22],peE:[.16,.04,.42,4,6]}],[1.33+.03,{maoD:[.24,1.24,.68],lam:[.86,.16,.20],peE:[.16,.06,.54,5,6]}],[1.40,{bacia:[.01,.83,.46],rb:[9,8,0],lomba:[4,0,0],peito:[4,0,0],nuca:[-6,-4,0],cabeca:[-8,-4,0],maoD:[-.03,1.18,.98],lam:[-.08,.02,1],peE:[.16,.07,.70,6,2]}],[1.47,{...FIM2,peE:PE2}],[1.58,{maoD:[-.55,1.08,.62],lam:[-.92,-.16,.25]}],[1.72,{bacia:[-.03,.825,.63]}],
      /* espera: arma no alto e parado; é aqui que quem rola cedo apanha */[2.12,ALTO],[2.30,{...ALTO,maoD:[-.12,1.89,.55]}],[2.68,{...ALTO,bacia:[-.015,.922,.60],maoD:[-.12,1.90,.53],lam:[.04,.30,-.95]}],[2.82,{...ALTO,bacia:[0,.90,.70],peD:[-.17,.10,.72,-30,10],maoD:[-.10,1.86,.66],lam:[.04,.86,-.50]}],
      [2.89,{bacia:[0,.83,.86],rb:[10,-4,0],lomba:[6,0,0],peito:[6,0,0],nuca:[-6,2,0],cabeca:[-10,2,0],maoD:[-.06,1.48,1.38],lam:[0,.45,.89],peD:[-.17,.07,1.05,-18,4]}],[2.96,{...QUEDA(.86),peD:[-.17,0,1.22,-16,0],peE:[.17,.02,.95,6,14]}],[3.14,{...QUEDA(.90),bacia:[0,.725,1.10],maoD:[-.02,.70,1.66]}],[3.42,{...QUEDA(.88)}],
      [3.72,{...DE(G,1.20),rb:[8,-8,0],bacia:[0,.84,1.14],peD:[-.17,0,1.22,-20,0],peE:[.16,.05,1.30,4,4]}],[3.84,{...DE(G,1.42),peD:[-.17,0,1.22,-30,0],peE:[.15,0,1.70,2,0]}],[4.15,{...DE(G,1.45),peE:[.15,0,1.70,2,0],peD:[-.17,0,1.22,-46,0]}]]);
    /* vertical pesado: ergue, segura 0,9 s, desce */
    const pesado=mov(G,[[0,{}],[.38,{...DE(ALTO,-.62),peD:G.peD}],[.55,{maoD:[-.13,1.90,-.06]}],[1.10,{maoD:[-.12,1.93,-.10],bacia:[-.01,.925,-.03],rb:[-7,-18,0],lam:[.04,.18,-.98]}],[1.24,{bacia:[0,.90,.10],peD:[-.17,.13,.02,-34,16],maoD:[-.10,1.88,-.02],lam:[.04,.55,-.84]}],
      [1.36,{bacia:[0,.84,.28],rb:[10,-6,0],lomba:[6,0,0],peito:[6,0,0],nuca:[-6,2,0],cabeca:[-10,2,0],maoD:[-.05,1.50,.80],lam:[0,.45,.89],peD:[-.17,.07,.38,-22,4]}],[1.44,{...QUEDA(.30),bacia:[0,.70,.50],peD:[-.17,0,.60,-16,0],peE:[.17,.03,.25,4,22]}],[1.62,{bacia:[0,.665,.54],rb:[30,2,0],maoD:[-.02,.60,1.10],lam:[.03,-.52,.85]}],[2.00,{}],
      [2.38,{bacia:[0,.80,.48],rb:[14,-10,0],lomba:[8,0,0],peito:[8,0,0],maoD:[-.30,.92,.62],lam:[-.05,.2,.97],maoE:[.22,1.08,.80],face:[.3,.1,1],peE:[.16,.05,.50,4,6]}],[2.54,{...DE(G,.72),peD:[-.17,0,.60,-34,0],peE:[.15,0,1.00,2,0]}],[2.90,{...DE(G,.75),peE:[.15,0,1.00,2,0],peD:[-.17,0,.60,-46,0]}]]);
    /* avanço com escudo: ombro atrás da tábua, três passos */
    const OMB={rb:[16,-44,0],lomba:[8,-4,0],peito:[8,-4,0],nuca:[-12,22,0],cabeca:[-14,24,0],face:[.06,-.02,1],poloE:[.8,-.7,.1],poloD:[-.7,-.4,-.7]};
    const avanco=mov(G,[[0,{}],[.42,{...OMB,bacia:[-.03,.78,-.10],maoE:[.10,1.16,.24],maoD:[-.46,.98,-.18],lam:[-.2,.35,.9]}],[.60,{bacia:[-.02,.775,-.04],peD:[-.17,.03,-.22,-44,10]}],
      [.72,{bacia:[0,.80,.30],peD:[-.16,.11,.20,-26,6],maoE:[.09,1.20,.76],maoD:[-.48,.96,.10]}],[.80,{bacia:[0,.80,.62],peD:[-.16,0,.78,-20,0],peE:[.15,.04,.42,2,26],maoE:[.09,1.20,1.10],maoD:[-.48,.96,.40]}],[.93,{bacia:[0,.81,1.10],peE:[.15,.12,1.15,2,4],maoE:[.09,1.22,1.62],maoD:[-.48,.97,.86]}],[1.02,{bacia:[0,.79,1.46],peE:[.15,0,1.72,2,0],peD:[-.16,.05,1.02,-24,28],maoE:[.06,1.24,2.08],maoD:[-.48,.98,1.18]}],
      [1.12,{bacia:[0,.80,1.60],peD:[-.17,.08,1.30,-34,10],maoE:[.06,1.26,2.20]}],[1.26,{bacia:[0,.80,1.68],peD:[-.17,0,1.42,-44,0],maoE:[.08,1.24,2.16],rb:[13,-38,0]}],[1.50,{bacia:[0,.82,1.64]}],[1.85,{...DE(G,1.47),peD:[-.17,0,1.42,-46,0],peE:[.15,0,1.72,2,0],bacia:[0,.865,1.50]}],[2.1,{...DE(G,1.47),bacia:[0,.885,1.48],peD:[-.17,0,1.42,-46,0]}]]);
    const chute=mov(G,[[0,{}],[.20,{bacia:[.06,.90,.04],peD:[-.15,.05,-.18,-30,20]}],[.45,{bacia:[.09,.895,.10],rb:[-8,-6,-3],lomba:[2,0,2],peito:[4,-4,2],nuca:[2,4,0],cabeca:[0,4,0],peD:[-.08,.62,.22,-10,-14],joelhoD:[0,1,.6],maoD:[-.46,1.10,-.02],maoE:[.22,1.24,.42]}],[.52,{bacia:[.08,.89,.17],rb:[-16,2,-3],peD:[-.03,.74,.82,-6,-28]}],[.57,{peD:[-.03,.75,.85,-6,-30]}],[.78,{bacia:[.06,.88,.14],rb:[-4,-6,0],peD:[-.10,.42,.34,-14,-4]}],[.98,{bacia:[0,.85,.20],rb:[6,-12,0],lomba:[4,2,0],peito:[5,2,0],nuca:[-4,4,0],cabeca:[-5,4,0],peD:[-.17,0,.40,-26,0],joelhoD:[0,0,0],...Object.fromEntries(['maoD','maoE'].map(c=>[c,z(G[c],.24)]))}],[1.25,{...DE(G,.36),peE:[.15,.04,.52,2,4],peD:[-.17,0,.40,-34,0]}],[1.45,{...DE(G,.62),peD:[-.17,0,.40,-46,0],peE:[.15,0,.87,2,0]}]]);
    const bloqueio=mov(G,[[0,{}],[.30,{bacia:[0,.85,0],rb:[8,-34,0],maoE:[.10,1.27,.42],face:[.08,.10,1],nuca:[-6,14,0],cabeca:[-8,16,0]}],[.50,{}],[.56,{bacia:[-.01,.815,-.12],rb:[-2,-42,-3],lomba:[-3,-4,-2],peito:[2,-6,-3],nuca:[4,16,0],cabeca:[2,18,3],maoE:[.13,1.20,.16],face:[.24,.30,1],maoD:[-.46,1.00,-.10]}],
      [.62,{peD:[-.175,.035,-.40,-49,4]}],[.68,{bacia:[-.01,.80,-.24],peD:[-.18,0,-.52,-50,0],maoE:[.13,1.19,.06],peE:[.15,0,.25,2,-2]}],[.74,{peE:[.15,.04,.12,2,2]}],[.80,{peE:[.15,0,-.02,2,0],bacia:[-.01,.815,-.28]}],[1.10,{...DE(G,-.26),bacia:[0,.86,-.29],peE:[.15,0,-.02,2,0],peD:[-.18,0,-.52,-50,0]}],[1.35,{...DE(G,-.26)}]]);
    const dano=mov(G,[[0,{}],[.20,{}],[.26,{rb:[-8,-12,6],lomba:[-9,8,6],peito:[-10,14,8],nuca:[8,-10,-8],cabeca:[10,-16,-10],bacia:[.05,.86,-.10],maoD:[-.50,.98,-.12],lam:[-.45,.35,.80],maoE:[.34,1.06,.22],face:[.7,.0,.7]}],[.40,{bacia:[.05,.845,-.20],peD:[-.19,.05,-.42,-50,6]}],[.52,{bacia:[.03,.82,-.27],peD:[-.19,0,-.62,-52,0],rb:[4,-20,2],lomba:[4,4,2],peito:[6,6,3],nuca:[-2,2,-2],cabeca:[2,0,-3]}],[.72,{peE:[.15,.03,.02,2,0]}],[.86,{...DE(G,-.32),peE:[.15,0,-.10,2,0],peD:[-.19,0,-.62,-50,0]}],[1.15,{...DE(G,-.35)}]]);
    const JOE={bacia:[-.02,.47,-.06],rb:[16,-14,0],lomba:[14,0,0],peito:[14,0,0],nuca:[6,2,0],cabeca:[14,2,0],peE:[.16,0,.24,4,0],peD:[-.17,.055,-.46,-14,62],joelhoD:[0,-.4,0]};
    const postura=mov(G,[[0,{}],[.10,{}],[.16,{rb:[-10,-20,0],peito:[-10,0,0],cabeca:[-12,10,0],bacia:[0,.85,-.10],maoE:[.46,1.24,.20],face:[1,.5,.2],maoD:[-.52,1.16,-.05]}],[.42,{bacia:[-.01,.68,-.12],rb:[8,-18,2],lomba:[6,0,0],peito:[8,0,2],peD:[-.17,.03,-.42,-24,38],joelhoD:[0,-.2,0]}],
      [.60,{...JOE,maoD:[-.36,.66,.26],lam:[.10,-.92,.36],maoE:[.40,.60,.22],face:[.9,.3,.3]}],[.72,{bacia:[-.02,.45,-.05],rb:[20,-14,0]}],[1.5,{bacia:[-.02,.465,-.05],rb:[17,-14,0]}],[2.3,{bacia:[-.02,.45,-.05],rb:[20,-14,0]}],[2.62,{bacia:[0,.56,.02],rb:[26,-12,0],nuca:[-8,6,0],cabeca:[-10,6,0]}],[3.05,{bacia:[0,.80,.04],rb:[14,-20,0],lomba:[6,0,0],peito:[6,0,0],peD:[-.17,.02,-.36,-30,26],joelhoD:[0,0,0],maoD:[-.38,.88,.22],lam:[-.05,.1,.99],maoE:[.24,1.00,.36],face:[.4,.05,.9]}],[3.45,{...G}]]);
    /* cai para trás: senta, rola nas costas, fica, vira de lado, apoia o joelho e a mão, sobe com o peso */
    const CHAO={bacia:[0,.165,-.62],rb:[-84,-8,4],lomba:[-3,0,0],peito:[4,0,0],nuca:[10,0,0],cabeca:[12,10,0],peE:[.20,.02,.12,20,-24],peD:[-.18,.02,.26,-24,-52],joelhoE:[.3,1.2,0],joelhoD:[-.2,.6,0],maoD:[-.58,.11,-.86],lam:[-.75,.03,.66],poloD:[-.6,.3,-.6],maoE:[.44,.30,-.80],face:[.35,1,.1],poloE:[.9,.0,-.5]};
    const RUIM={maoE:[.46,1.26,-.10],face:[.8,.4,.4],maoD:[-.60,1.18,-.28],lam:[-.6,.55,.55]};
    /* levou o golpe: dois passos perdidos para trás, senta, bate as costas, o escudo e por fim o elmo. Vira, fica de quatro, um joelho, sobe apoiado na espada */
    const CH2=DE(CHAO,-.46),QUATRO={bacia:[.03,.50,-.86],rb:[58,10,4],lomba:[12,0,0],peito:[8,-4,0],nuca:[-14,0,0],cabeca:[-10,0,0],peE:[.15,.06,-1.27,6,64],peD:[-.16,.06,-1.27,-8,64],joelhoE:[0,-1,.2],joelhoD:[0,-1,.2],maoD:[-.24,.11,-.32],lam:[.45,-.02,.9],poloD:[-1,.4,-.4],maoE:[.33,.24,-.36],face:[.75,.5,.4],poloE:[1,.4,-.3]};
    const queda=mov(G,[[0,{}],[.08,{}],[.17,{rb:[-13,-14,3],lomba:[-8,0,0],peito:[-10,6,0],nuca:[10,0,0],cabeca:[14,0,0],bacia:[0,.87,-.14],maoE:[.40,1.30,.20],face:[.7,.5,.5],maoD:[-.54,1.14,-.10],lam:[-.4,.6,.7],peE:[.15,.02,.24,2,-8]}],
      [.30,{bacia:[.02,.86,-.30],peE:[.17,.09,-.02,6,-6],rb:[-9,-10,2],...DE(RUIM,-.06)}],[.42,{bacia:[.03,.80,-.44],peE:[.18,0,-.24,8,0],rb:[-4,-12,4],lomba:[0,0,2],peito:[-2,6,2]}],[.56,{bacia:[.0,.80,-.62],peD:[-.19,.09,-.58,-34,6],rb:[-14,-10,-2],...DE(RUIM,-.40)}],[.68,{bacia:[-.02,.66,-.80],peD:[-.20,0,-.86,-36,0],rb:[-22,-8,-3],lomba:[2,0,0],peito:[4,0,0]}],
      [.84,{bacia:[0,.28,-1.00],rb:[-42,-8,2],lomba:[8,0,0],peito:[12,0,0],nuca:[16,0,0],cabeca:[18,0,0],peE:[.20,.13,-.22,12,-30],peD:[-.19,.05,-.50,-26,-10],joelhoE:[.2,1,0],joelhoD:[-.2,1,0],maoE:[.50,.70,-1.02],face:[.6,1,.1],maoD:[-.62,.36,-1.16],lam:[-.7,.3,.6]}],[.92,{...CH2,rb:[-74,-8,4],cabeca:[24,6,0],nuca:[18,0,0],bacia:[0,.170,-1.07],peE:[.21,.20,-.30,18,-34],peD:[-.18,.08,-.24,-24,-46],maoE:[.48,.42,-1.24]}],[.99,{rb:[-86,-8,4],nuca:[6,0,0],cabeca:[4,8,0],maoE:CH2.maoE}],[1.07,{rb:[-81,-8,4],nuca:[10,0,0],cabeca:[12,10,0],bacia:[0,.190,-1.08],peE:[.20,.08,-.32,20,-26]}],[1.18,CH2],[1.85,{rb:[-82,-8,4],cabeca:[8,22,0]}],[2.15,{cabeca:[20,-10,0],peE:[.18,0,-.52,14,0],joelhoE:[.1,1.4,0],rb:[-84,-6,4]}],
      [2.55,{bacia:[.02,.21,-1.04],rb:[-62,34,34],lomba:[6,8,8],peito:[10,12,10],nuca:[12,0,0],cabeca:[14,-6,0],maoE:[.10,.44,-1.20],face:[-.2,1,.3],maoD:[-.46,.14,-.98],lam:[-.35,.02,.95],peD:[-.17,.03,-.62,-20,10],joelhoD:[0,1,0]}],
      [2.95,{bacia:[-.02,.34,-.92],rb:[4,30,30],lomba:[14,4,4],peito:[12,4,4],nuca:[0,0,0],cabeca:[4,0,0],maoD:[-.34,.12,-.46],lam:[.3,-.02,.95],maoE:[.24,.34,-.50],face:[.5,.6,.5],peE:[.16,.13,-.92,10,40],peD:[-.17,.08,-1.05,-12,50],joelhoE:[.1,-.2,0],joelhoD:[0,-.8,0],poloD:[-1,.4,-.4]}],
      [3.25,QUATRO],[3.40,{bacia:[.03,.47,-.86],rb:[62,10,4],cabeca:[2,0,0]}],[3.75,{bacia:[.03,.50,-.87],cabeca:[-12,0,0]}],
      [4.10,{bacia:[.0,.52,-.86],rb:[40,-4,2],lomba:[14,0,0],peito:[10,0,0],nuca:[-10,0,0],cabeca:[-12,0,0],peE:[.17,.10,-.74,6,6],joelhoE:[0,.4,0],maoD:[-.32,.42,-.40],lam:[.02,-.90,.42],poloD:[-.8,.3,-.5],maoE:[.32,.52,-.46],face:[.6,.2,.7],poloE:[.9,-.2,-.4]}],[4.28,{peE:[.17,0,-.47,6,0],maoD:[-.32,.62,-.36],lam:[.02,-.95,.28],bacia:[.0,.50,-.82]}],[4.50,{bacia:[.02,.48,-.80],rb:[36,-6,2]}],
      [4.90,{bacia:[.03,.72,-.70],rb:[32,-12,0],lomba:[12,0,0],peito:[8,0,0],joelhoE:[0,0,0],joelhoD:[0,0,0],peD:[-.17,.05,-1.13,-24,40],maoD:[-.36,.78,-.42],lam:[-.02,-.55,.83]}],[5.15,{bacia:[.01,.83,-.70],rb:[14,-22,0],peD:[-.17,0,-.99,-44,0]}],[5.45,{...DE(G,-.72),peE:[.17,0,-.47,4,0],peD:[-.17,0,-.99,-46,0]}]]);
    /* morre: o joelho cede, a espada segura um instante, tomba de lado. Escudo e espada se soltam */
    const DOIS={bacia:[.0,.485,-.06],rb:[12,-6,0],lomba:[12,0,0],peito:[14,0,0],nuca:[16,0,0],cabeca:[22,2,0],peE:[.16,.06,-.47,8,64],joelhoE:[0,-.6,0],maoE:[.34,.50,.06],face:[1,.1,.2],poloE:[.7,-.2,-.6]};
    const BRUCOS={bacia:[.02,.185,.40],rb:[87,-6,3],lomba:[-4,0,0],peito:[-5,6,0],nuca:[-6,16,4],cabeca:[-4,34,6],peE:[.17,.065,-.50,16,84],peD:[-.17,.065,-.52,-18,84],joelhoE:[0,-1,-.6],joelhoD:[0,-1,-.6],maoD:[-.40,.07,1.06],lam:[-.2,0,1],poloD:[-1,.2,-.2],maoE:[.44,.07,.60],face:[.3,1,0],poloE:[1,.3,.2]};
    /* recebe, cai num joelho, tenta subir, não consegue. O outro joelho vai; escudo e espada escapam; tomba de bruços e a capa cobre */
    const morte=mov(G,[[0,{}],[.08,{}],[.17,{rb:[4,-24,-5],lomba:[10,0,-4],peito:[12,0,-4],nuca:[-4,6,0],cabeca:[-6,8,-3],bacia:[.02,.84,-.10],maoE:[.24,1.04,.24],face:[.5,.1,.8],maoD:[-.36,1.02,.08],lam:[-.2,.1,.95]}],[.52,{bacia:[-.01,.70,-.10],rb:[14,-16,0],lomba:[12,0,0],peito:[12,0,0],nuca:[4,0,0],cabeca:[8,0,0],peD:[-.17,.03,-.42,-24,38],joelhoD:[0,-.2,0],maoD:[-.32,.86,.30],lam:[.06,-.90,.42],maoE:[.38,.78,.20]}],[.66,{...JOE,bacia:[-.02,.445,-.05],maoD:[-.26,.74,.34],lam:[.05,-.97,.24],maoE:[.40,.56,.14],face:[.9,.1,.4],cabeca:[18,0,0]}],[.78,{bacia:[-.02,.475,-.06]}],[1.25,{rb:[22,-14,-2],cabeca:[24,0,-3],bacia:[-.02,.460,-.05]}],
      /* tenta */[1.70,{bacia:[.0,.585,.02],rb:[24,-10,0],nuca:[-6,0,0],cabeca:[-12,0,0],peD:[-.17,.045,-.42,-20,50],maoD:[-.26,.80,.36]}],[1.88,{bacia:[.01,.595,.02]}],[2.12,{...JOE,bacia:[.0,.455,-.05],rb:[20,-10,2],maoD:[-.26,.70,.33],lam:[.06,-.96,.26],maoE:[.38,.50,.10],cabeca:[22,0,0]}],
      [2.30,{bacia:[.01,.50,-.05],peE:[.16,.09,-.10,6,30]}],[2.50,{...DOIS,maoD:[-.27,.66,.28],lam:[.10,-.95,.30],bacia:[.0,.465,-.07]}],[2.62,{bacia:[.0,.485,-.06]}],[2.95,{rb:[8,-4,-3],cabeca:[26,2,-4],maoD:[-.29,.60,.22]}],[3.20,{maoD:[-.33,.50,.02],lam:[.0,-.4,.9],poloD:[-.7,-.1,-.7],maoE:[.33,.50,.02],rb:[16,-4,-2],bacia:[.0,.49,.0]}],
      [3.45,{bacia:[.01,.44,.17],rb:[42,-5,0],lomba:[8,0,0],peito:[8,0,0],maoD:[-.36,.46,.38],maoE:[.38,.46,.30],peE:[.165,.06,-.48,12,74],peD:[-.17,.06,-.49,-16,74]}],[3.64,{...BRUCOS,bacia:[.02,.20,.38],rb:[80,-6,3],nuca:[4,12,0],cabeca:[14,20,0],maoD:[-.40,.12,1.0]}],[3.70,{...BRUCOS,cabeca:[6,30,4]}],[3.79,{bacia:[.02,.205,.40],rb:[83,-6,3],nuca:[-14,16,4]}],[3.92,BRUCOS],[5.4,BRUCOS]]);
    
    /* ---- andar ---- os pés pousam em lugares fixos do chão; a bacia passa por cima */
    const passo=(v,cic,o={})=>t=>{const L=v*cic,ap=o.apoio||.62,al=o.alt||.085,f=t/cic,p={...PARADO,...(o.base||{})},pe=(fa,x,g)=>{const u=f+fa,n=Math.floor(u),r=u-n;/* apoio de r=0 a ap */const zn=(n-fa)*L+L*(ap*.5)-0;if(r<ap){const a=r/ap;return[x,0,L*(n-fa+ap/2),g,o.re?20*ss(.25,0,a):-14*ss(.10,0,a)+34*ss(.68,1,a)];}const q=(r-ap)/(1-ap),e=ss(0,1,q);return[x,al*sin(PI*q)**.8*(1-.35*q),mix(zn,zn+L,e),g,o.re?20*ss(.2,.9,q):mix(34,-14,ss(0,.75,q))];};
      const a=f*2*PI,zb=v*t+L*.0,pE=pe(0,.095,6),pD=pe(.5,-.095,-6),c=cos(a-ap*PI),s=sin(a-ap*PI*.5);
      p.peE=pE;p.peD=pD;p.bacia=[.036*cos(a-ap*PI*1.0),(o.y||.925)-.022*cos(2*a-.6),zb+.02];p.rb=[o.inc||2,-7*c,3.4*cos(a-ap*PI)];p.lomba=[1,3*c,-1.4*cos(a-ap*PI)];p.peito=[2,8*c,-1];p.nuca=[-1,-2*c,0];p.cabeca=[1,-2*c,0];
      p.maoD=[-.37,.93+.01*c,zb+.07+(o.bal||.15)*c];p.lam=[-.14,-.90,.42-.10*c];p.maoE=[.35,.94,zb+.10-(o.bal||.15)*.6*c];p.face=[1,.05,.20];
      if(o.guarda){const g=DE(GUARDA,zb);p.maoD=soma(g.maoD,[0,.01*c,.03*c]);p.lam=g.lam;p.maoE=soma(g.maoE,[0,.012*c,-.02*c]);p.face=g.face;p.poloE=g.poloE;p.poloD=g.poloD;p.rb=[4,-20-5*c,1.5*c];p.lomba=[4,3+2*c,0];p.peito=[5,3+3*c,0];p.nuca=[-4,8,0];p.cabeca=[-5,8,0];}return p;};
    const respira=(p,t,k=1)=>{const a=sin(t*2*PI/3.6),b=sin(t*2*PI/7.2+1);return{...p,bacia:soma(p.bacia,[.004*b*k,-.003*a*k]),lomba:soma(p.lomba,[-.6*a*k]),peito:soma(p.peito,[-1.3*a*k,0,.3*b]),cabeca:soma(p.cabeca,[.8*a*k,1.5*b]),maoD:soma(p.maoD,[-.003*a,.006*a*k]),maoE:soma(p.maoE,[.003*a,.006*a*k])};};
    /* vira 90 graus com três passos; o quadril chega antes do escudo */
    const girar=t=>{const D=PI/180,rot=(p,g)=>{const c=cos(g*D),s=sin(g*D);return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c,...p.slice(3)];},st=[[.10,.42,'E'],[.42,.82,'D'],[.82,1.15,'E']],aF={E:[0,50,90],D:[0,90]};
      const gE=t<.42?50*ss(.10,.42,t):50+40*ss(.82,1.15,t),gD=90*ss(.42,.82,t),y=90*ss(.12,1.15,t),up=(a,b)=>.055*sin(PI*clamp((t-a)/(b-a),0,1)),yv=90*ss(.0,1.0,t),p={...GUARDA};
      const f=(q,g,u)=>{const r=rot(q,g);r[1]=u;r[3]+=g;return r;};p.peE=f(GUARDA.peE,gE,max(up(.10,.42),up(.82,1.15)));p.peD=f(GUARDA.peD,gD,up(.42,.82));p.bacia=rot(GUARDA.bacia,y);p.bacia[1]=.875-.012*sin(PI*clamp(t/1.15,0,1));p.rb=soma(GUARDA.rb,[0,y,0]);p.cabeca=soma(GUARDA.cabeca,[0,(yv-y)*.8,0]);for(const c of['maoD','lam','poloD','maoE','face','poloE'])p[c]=rot(GUARDA[c],y);return p;};
    const olha=mov(PARADO,[[0,{}],[1.0,{}],[1.7,{cabeca:[2,34,0],nuca:[0,10,0]}],[3.0,{}],[3.6,{cabeca:[4,4,0],nuca:[-1,2,0]}],[4.4,{maoD:PARADO.maoD}],[5.4,{cabeca:[2,-30,0],nuca:[0,-8,0]}],[7.0,{}],[7.8,{cabeca:[4,4,0],nuca:[-1,2,0]}],[10.8,{}]]);
    
    const recuo=t=>{const p=passo(-.85,.92,{guarda:1,y:.875,apoio:.68,alt:.05,re:1})(t);p.maoE=soma(p.maoE,[-.02,.05,.02]);p.nuca=[-6,10,0];return p;};
    const CORRE={y:.885,apoio:.30,alt:.24,inc:11,bal:.20},correr=passo(4,.72,CORRE);
    /* corre dois ciclos e trava: pé à frente, tronco para trás, joelho cede, a guarda sobe */
    const T0=1.44,Z0=4*T0,freio=mov(correr(T0-.06),[[-.06,{}],[0,correr(T0)],[.17,{bacia:[-.02,.835,Z0+.60],rb:[-3,-10,0],lomba:[2,0,0],peito:[3,0,0],peD:[-.17,0,Z0+1.02,-40,0],peE:[.12,.04,Z0+.47,4,38],maoD:[-.44,1.0,Z0+.60],lam:[-.2,-.3,.9],maoE:[.30,1.08,Z0+.88],face:[.6,.05,.8],poloE:[.9,-.6,-.1]}],[.34,{bacia:[-.01,.785,Z0+.94],rb:[-6,-18,0],peE:[.15,.10,Z0+1.0,3,8],lam:[-.15,.3,.9]}],[.48,{bacia:[0,.80,Z0+1.14],rb:[2,-24,0],peE:[.15,0,Z0+1.54,2,0]}],[.62,{...DE(GUARDA,Z0+1.29),bacia:[0,.835,Z0+1.30],rb:[7,-28,0]}],[.95,{...DE(GUARDA,Z0+1.29)}]]);
    const parar=t=>t<T0?correr(t):amostra(freio,min(t-T0,.95));
    const POMO={maoD:[-.36,1.40,-.06],lam:[-.10,.72,-.68],poloD:[-1,-.1,-.4]};
    const pomo=mov(GUARDA,[[0,{}],[.22,{bacia:[-.02,.87,-.05],maoD:[-.40,1.26,.02],lam:[-.10,.95,.1]}],[.40,{...POMO,bacia:[-.02,.87,-.05],rb:[2,-46,0],peito:[4,-6,0],nuca:[0,24,0],cabeca:[-4,26,0],maoE:[.34,1.10,.34],face:[.7,0,.7],peE:[.15,.04,.34,2,0]}],[.45,{bacia:[-.01,.87,.03],peE:[.15,.03,.46,2,2]}],[.53,{bacia:[.02,.85,.24],rb:[10,10,0],lomba:[5,4,0],peito:[6,6,0],nuca:[-8,-8,0],cabeca:[-10,-8,0],maoD:[-.05,1.50,.72],lam:[-.18,.66,-.72],peE:[.15,0,.56,2,0]}],[.60,{maoD:[-.02,1.47,.74]}],[.80,{bacia:[0,.86,.24],rb:[6,-14,0],maoD:[-.30,1.22,.42],lam:[-.1,.95,.3],peD:[-.17,.04,-.02,-46,6]}],[1.03,{...DE(GUARDA,.31),peE:[.15,0,.56,2,0],peD:[-.17,0,.04,-48,0]}],[1.2,{...DE(GUARDA,.31),peE:[.15,0,.56,2,0]}]]);
    /* o escudo bate para fora, a guarda do outro abre, a ponta entra por baixo */
    const responde=mov(GUARDA,[[0,{}],[.24,{bacia:[0,.86,-.03],maoE:[.02,1.22,.36],face:[-.25,.05,1],rb:[5,-40,0]}],[.36,{maoE:[.36,1.30,.52],face:[.75,.1,.7],rb:[4,-12,0],bacia:[.02,.87,.02],nuca:[-4,2,0],cabeca:[-5,4,0]}],[.62,{maoD:[-.40,1.18,-.12],lam:[.10,.08,.99],poloD:[-.8,-.2,-.8],rb:[2,-40,0],bacia:[-.01,.86,-.04],nuca:[-2,20,0],cabeca:[-4,22,0],maoE:[.42,1.18,.34],face:[.95,.1,.4]}],[.70,{peE:[.15,.05,.36,2,-4]}],[.84,{maoD:[-.10,1.26,.92],lam:[.03,.05,1],poloD:[-.9,-.5,0],rb:[14,14,0],lomba:[6,4,0],peito:[6,8,0],nuca:[-10,-12,0],cabeca:[-10,-12,0],bacia:[.02,.77,.36],peE:[.16,0,.84,2,0],peD:[-.17,.01,-.27,-44,18],maoE:[.50,1.05,.24],face:[1,.1,.2]}],[1.0,{maoD:[-.09,1.24,.95]}],[1.30,{bacia:[0,.83,.44],rb:[6,-18,0],lomba:[4,2,0],peito:[5,2,0],nuca:[-4,8,0],cabeca:[-5,8,0],maoD:[-.36,1.08,.50],peD:[-.17,.05,.04,-46,8]}],[1.60,{...DE(GUARDA,.59),peE:[.16,0,.84,2,0],peD:[-.17,0,.32,-48,0]}],[1.75,{...DE(GUARDA,.59),peE:[.16,0,.84,2,0]}]]);
    
    /* o aço tem peso: estica o tempo entre dois instantes, sem mudar o desenho do gesto */
    const estica=(K,F,R)=>{const g=t=>{let q=t;for(const[a,b,k]of R)q+=(k-1)*(clamp(t,a,b)-a);return q;};return{k:K.map(([t,p])=>[g(t),p]),fases:F.map(t=>+g(t).toFixed(2)),dur:g(K.at(-1)[0]),g};};
    const CORTE=estica(corte,[.48,.61,1.21],[[.40,.61,1.75],[.61,.88,1.35],[.88,1.32,1.15]]),TRES=estica(tres,[.48,.61,.88,1.33,1.47,1.72,2.82,2.96,3.84],[[.40,.61,1.75],[.61,.88,1.2],[1.33,1.47,1.8],[1.47,1.72,1.2],[2.74,2.96,1.9],[2.96,3.42,1.3],[3.42,3.84,1.15]]),PESADO=estica(pesado,[1.30,1.44,2.54],[[1.20,1.44,1.75],[1.44,2.0,1.25],[2.0,2.54,1.2]]);
    
    /* fases: [aviso até, ativo até, recuperação até]; ref: vídeo e segundo de comparação */
    const MOV={
      parado:{n:'Parado, vigiando a estrada',dur:10.8,laco:1,f:t=>respira(amostra(olha,t),t),ref:null},
      andar:{n:'Andar',dur:1.12*4,laco:1,f:passo(1.25,1.12),desloca:1.25*1.12*4,ref:null},
      rondar:{n:'Avançar em guarda',dur:.96*4,laco:1,f:passo(1.15,.96,{guarda:1,y:.885,apoio:.66,alt:.06}),desloca:1.15*.96*4,ref:['zzeIpjQ8FBw',180]},
      recuar:{n:'Recuar atrás do escudo',dur:.92*3,laco:1,f:recuo,desloca:-.85*.92*3,ref:null},
      parar:{n:'Correr e travar',dur:2.7,f:parar,desloca:Z0+1.29,ref:null},
      girar:{n:'Virar com três passos',dur:1.6,f:girar,ref:null},
      corte:{n:'Corte de cima',...CORTE,desloca:.67,alvo:1.62,ref:['piR0od0u3r8',148]},
      tres:{n:'Três tempos, o terceiro atrasado',...TRES,desloca:1.45,alvo:2.30,ref:['piR0od0u3r8',148]},
      pesado:{n:'Vertical pesado',...PESADO,desloca:.75,alvo:1.62,ref:['piR0od0u3r8',150]},
      avanco:{n:'Avanço com escudo',dur:2.1,k:avanco,fases:[.60,1.05,1.85],desloca:1.47,alvo:2.55,ref:null},
      chute:{n:'Chute',dur:1.45,k:chute,fases:[.45,.55,1.15],desloca:.62,alvo:1.15,ref:null},
      pomo:{n:'Pomo no rosto',dur:1.2,k:pomo,fases:[.45,.53,1.03],desloca:.31,alvo:.86,ref:null},
      responde:{n:'Aparar e responder',dur:1.75,k:responde,fases:[.70,1.0,1.6],desloca:.59,alvo:1.85,ref:null},
      bloqueio:{n:'Bloqueio com impacto',dur:1.35,k:bloqueio,golpe:.50,desloca:-.26,ref:['zzeIpjQ8FBw',199]},
      dano:{n:'Atingido no ombro',dur:1.15,k:dano,golpe:.20,desloca:-.35,ref:null},
      postura:{n:'Postura quebrada',dur:3.45,k:postura,golpe:.10,ref:null},
      queda:{n:'Derrubado e levantar',dur:5.5,k:queda,golpe:.08,desloca:-.72,ref:['sVWERhTaOmY',22]},
      morte:{n:'Morte',dur:5.4,k:morte,golpe:.08,solta:{escudo:2.34,espada:3.02},ref:null}};
    const pose=(m,t)=>{const o=MOV[m];return o.f?o.f(t):amostra(o.k,min(t,o.k.at(-1)[0]));};
    return{GUARDA,PARADO,MOV,pose,passo,respira,soma,amostra,mov,DE};})();
  V8.cavaleiro={...S1,...S2,...S3,...S4,Corpo,V,eul,mix,clamp,ss,desempacota:G0.desempacota,relogio:G0.U.t};
}
