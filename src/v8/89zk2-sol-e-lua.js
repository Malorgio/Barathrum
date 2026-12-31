/* ---------- O SOL E A LUA DENTRO DO CÉU ----------
   Pedido de Felipe em 31/12/2026: "o sol e a lua parecem artificiais e não contribuem para a paisagem imersiva".
   O que estava errado e o que muda (docs/CEUS.md, "Sol e lua dentro do céu"):
   - o sol era um círculo branco de 4 graus, de borda dura e igual a qualquer hora. Agora é uma fonte de luz: miolo que
     estoura, clarão que cai com a distância e, perto do horizonte, disco maior, um pouco achatado e avermelhado de cima
     para baixo pelo ar que atravessa;
   - as nuvens só o cobriam por cima. Agora o que passa na frente filtra o disco e o clarão, a borda fina acende e faixas de
     bruma cruzam o sol e a lua quando estão baixos;
   - a lua era desenhada por cima das nuvens do domo. Agora a nuvem passa na frente dela, e o céu em volta clareia com a fase;
   - no alto da serra a lua e as estrelas desciam até 22 graus (o céu da noite ficava preso à altura zero), e a luz do chão
     vinha de outro lugar. Agora o céu da noite acompanha a câmera, e a luz e a lua ficam no mesmo rumo.
   Tudo cabe no shader do domo e no da lua: nenhuma malha, textura ou passo novo. As contas do sol e da lua só rodam no pedaço
   do céu em volta deles. Continua sem bloom, como manda o COR.md. ?astros=antes volta ao sol e à lua de antes, para comparar. */
if(!/[?&]astros=antes/.test(location.search)){
  const {ss,mix}=V8,C=V8.ciclo,N=V8.noite,dome=skyGroup.userData.dome,U=dome.material.uniforms,L=N&&N.disco&&N.disco.material;
  const fim='gl_FragColor=vec4(c,1.0);',fs=dome.material.fragmentShader;
  if(C&&C.ativo&&V8.ceuDomo&&L&&fs.includes(fim)){
    const A=V8.astros={sol:{value:new THREE.Vector4()}/* cor, força */,solF:{value:new THREE.Vector4()}/* raio (graus), achatamento, tinta do ar, bruma */,
      solT:{value:new THREE.Vector4(.80,.46,.20,.40)}/* cor do céu em volta do sol baixo, força */,luaD:{value:new THREE.Vector3(0,1,0)},luaC:{value:new THREE.Vector4()}/* cor, força */,luaF:{value:0}/* bruma na lua baixa */,luaCeu:{value:1}/* quanto a lua tapa o céu */};
    Object.assign(U,{aSol:A.sol,aSolF:A.solF,aSolT:A.solT,aLuaD:A.luaD,aLuaC:A.luaC,aLuaF:A.luaF});
    /* bruma em faixas perto do horizonte: riscos deitados, só em volta do astro baixo */
    const FAIXA=`float v8Faixa(vec3 d,float w){float a=atan(d.x,d.z);float n=texture2D(nz,vec2(a*.34+w*.0011,d.y*3.1+.17)).r*.65+texture2D(nz,vec2(a*.95-w*.0007,d.y*7.3+.53)).r*.35;return smoothstep(.47,.66,n)*smoothstep(-.01,.03,d.y)*smoothstep(.30,.10,d.y);}`;
    dome.material.fragmentShader='uniform vec4 aSol,aSolF,aSolT,aLuaC;uniform vec3 aLuaD;uniform float aLuaF;\n'+fs.replace('void main(){',FAIXA+`
    /* afastamento do astro em graus, no plano dele: x para o lado, y para cima */
    vec2 v8Afasta(vec3 d,vec3 a){vec3 l=normalize(vec3(-a.z,0.,a.x)+vec3(1e-5,0.,0.));return vec2(dot(d,l),dot(d,cross(a,l)))*57.2958;}
    void main(){`).replace(fim,`
      /* quanto do que está atrás das nuvens ainda se vê aqui */
      float ve=(1.-ci*fade*.55)*(1.-al*fade*.80)*(1.-de*fade*.94*(1.-cl.w*.35))*(1.-lenc*.985)*(1.-sc)*(1.-tm*.75*fade)*(1.-nev*(1.-smoothstep(.02,.42,h))*.96);
      float borda=ve*(1.-ve)*4.;/* nuvem fina: é ela que acende */
      if(aSol.w>.002){float mu=dot(d,solDir);if(mu>.80){float jan=smoothstep(.80,.93,mu);
        vec2 q=v8Afasta(d,solDir);q.y*=-aSolF.y;float r=length(q),R=aSolF.x,baixo=aSolF.z;
        float fx=aSolF.w>.002?v8Faixa(d,tw)*aSolF.w*exp(-r*r/420.):0.;
        /* o ar que a luz atravessa: quanto mais perto do horizonte, mais o azul e o verde ficam pelo caminho */
        vec3 ar=exp(-vec3(.010,.050,.150)*baixo/(max(h,0.)+.050)*.62);
        float disco=1.-smoothstep(R*mix(.80,.55,baixo),R*mix(1.12,1.30,baixo),r),luz=.70+.30*sqrt(max(0.,1.-r*r/(R*R*1.3)));
        float perto=1./(1.+pow(r/(R*mix(1.05,.85,baixo)),2.)),largo=exp(-r/9.);
        /* em volta do sol baixo o céu ganha a cor dele antes do clarão */
        {float g=length(q*vec2(.50,1.));c=mix(c,c*aSolT.rgb,baixo*jan*exp(-g/13.)*(.35+.65*ve)*aSolT.w);}
        c=mix(c,c*vec3(.86,.78,.74),fx*.55);
        float pass=ve*ve*(1.-fx*.62),chao=smoothstep(-.012,.030,h);
        c+=aSol.rgb*ar*aSol.w*chao*jan*((disco*luz*mix(9.,7.,baixo)+perto*mix(4.6,3.4,baixo))*pass+largo*mix(.22,.16,baixo)*(.25+.75*ve)+borda*(exp(-r*r/90.)*.24+exp(-r*r/12.)*.34)*(1.-.5*baixo));
      }}
      if(aLuaC.w>.002){float mu=dot(d,aLuaD);if(mu>.70){float jan=smoothstep(.70,.88,mu),r=length(v8Afasta(d,aLuaD));
        float fx=aLuaF>.002?v8Faixa(d,tw)*aLuaF*exp(-r*r/300.):0.;c*=1.-fx*.35;
        /* clarão da lua no ar: miolo curto, véu largo; a nuvem fina em volta acende mais que o céu limpo */
        c+=aLuaC.rgb*aLuaC.w*jan*smoothstep(-.02,.05,h)*((exp(-r/1.5)*.055+exp(-r/4.2)*.020+exp(-r/14.)*.0062)*(.30+.70*ve)*(1.-fx*.5)+borda*(exp(-r*r/20.)*.026+exp(-r/11.)*.0085));
      }}
      `+fim).replace('#include <colorspace_fragment>','#include <colorspace_fragment>\n gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;/* grão de meio tom: sem ele o clarão largo sai em degraus */');
    dome.material.needsUpdate=true;

    /* ---- a lua: a nuvem do domo passa na frente, a parte acesa brilha de verdade e a cor baixa é mel, não barro ---- */
    const de1='uniform float op,baixo,claro;uniform sampler2D m;',de2='gl_FragColor=vec4(mix(q,q*.35+.62,claro*.55),op*bo*',de3='q*=mix(vec3(1.),vec3(1.,.83,.66),baixo);',de4='c.xy+=position.xy*t*max(.2,-c.z/length(c.xyz));';
    let v=L.vertexShader,f=L.fragmentShader;
    if([de1,de2,de3].every(s=>f.includes(s))&&v.includes(de4)){
      for(const k of['cl','cm','tw','nev','nz'])L.uniforms[k]=U[k];L.uniforms.aLuaF=A.luaF;
      L.vertexShader='varying vec3 vD;'+v.replace(de4,de4+'vD=c.xyz*mat3(viewMatrix);');
      L.fragmentShader='varying vec3 vD;uniform vec4 cl,cm;uniform float tw,nev,aLuaF,aLuaCeu;uniform sampler2D nz;\n'+FAIXA+`
    float fbm(vec2 p){return texture2D(nz,p).r*.62+texture2D(nz,p*2.7+.31).r*.28+texture2D(nz,p*7.3+.77).r*.10;}
    /* as mesmas nuvens do domo (89x), só a cobertura */
    float v8Veu(vec3 d){float h=d.y;vec2 uv=d.xz/(max(h,.004)*.9+.10),W=vec2(tw*.0016,tw*.0006);float fade=smoothstep(0.,.20,h);
      vec2 pa=uv*.40+W*1.25;float na=texture2D(nz,pa).r*.6+texture2D(nz,pa*2.3+.4).r*.4,al=smoothstep(.60-cl.y*.10,.72,na)*cl.y*(1.-cl.w*.9);
      vec2 p=uv*.11+W;p+=(texture2D(nz,p*.5+.13).r-.5)*.18;float th=mix(.66,.30,cl.z),de=smoothstep(th,th+.22,fbm(p));
      return (1.-al*fade*.80)*(1.-de*fade*.94*(1.-cl.w*.35))*(1.-cl.w*smoothstep(-.06,.06,h)*.985)*(1.-nev*(1.-smoothstep(.02,.42,h))*.96);}
    `+f.replace(de3,'q=pow(max(q,0.),vec3(.80))*1.16;q*=mix(vec3(1.),vec3(1.07,.95,.76),baixo);')
        .replace(de2,'vec3 dd=normalize(vD);float veu=v8Veu(dd),fx=aLuaF>.002?v8Faixa(dd,tw)*aLuaF:0.;q*=1.-fx*.45;gl_FragColor=vec4(mix(q,q*.35+.62,claro*.55),op*bo*veu*(1.-fx*.35)*smoothstep(-.004,.022,dd.y)*').replace('smoothstep(.985,1.,r)','smoothstep(.955,1.,r)').replace(/\}$/,'gl_FragColor=vec4(gl_FragColor.rgb*gl_FragColor.a*(.27+.73*aLuaCeu)*(1.-.55*(1.-aLuaCeu)*smoothstep(.80,1.,r)),gl_FragColor.a*aLuaCeu);}');/* com o céu claro a lua soma com ele em vez de tapar: nunca fica mais escura que o céu */
      L.uniforms.aLuaCeu=A.luaCeu;L.blending=THREE.CustomBlending;L.blendSrc=THREE.OneFactor;L.blendDst=THREE.OneMinusSrcAlphaFactor;
      L.needsUpdate=true;
    }else console.warn('sol e lua: o shader da lua mudou, a nuvem não passa na frente dela');

    /* ---- a nuvem da noite perto da lua: a luz atravessa e ela clareia; antes a lua ficava marrom atrás dela ---- */
    const V=N.raiz.children.map(o=>o.material).find(m=>m&&m.uniforms&&m.uniforms.base),dn='gl_FragColor=vec4(c,a*.82*op*smoothstep(0.,.10,d.y));';
    if(V&&V.fragmentShader.includes(dn)){V.fragmentShader=V.fragmentShader.replace(dn,'float q1=pow(pl,1100.)*luar,q2=pow(pl,190.)*luar;c+=vec3(.060,.068,.080)*q2*(1.-a*.45)+vec3(.10,.10,.095)*q1;gl_FragColor=vec4(c,a*(.82-.40*q1)*op*smoothstep(0.,.10,d.y));');V.needsUpdate=true;}

    /* o clarão da lua no véu da noite acabava numa linha reta no horizonte */
    {const m=N.via.material,dv='+lz*luar*esc';if(m.fragmentShader.includes(dv)){m.fragmentShader=m.fragmentShader.replace(dv,dv+'*smoothstep(-.02,.07,h)');m.needsUpdate=true;}}

    const LUZ=new THREE.Color(),BRANCO=new THREE.Color(1,.985,.95),MEL=new THREE.Color(1,.80,.52),PRATA=new THREE.Color(.70,.82,1);
    const _us=updateSky;updateSky=function(dt){_us(dt);const S=A.sol.value,F=A.solF.value,M=A.luaC.value;U.discoK.value=0;
      skyGroup.position.copy(camera.position);/* o domo seguia o personagem, na altura zero: no alto da serra o sol e a lua afundavam, e o clarão saía de lado do disco */
      if(player.zone!=='vila'){S.w=M.w=0;return;}
      const el=C.elev,ck=ss(.35,1,V8.cover||0),e=renderer.toneMappingExposure||1,baixo=1-ss(2,17,el);
      /* o sol. A força desconta a exposição do quadro: no poente ela dobra, e o clarão não pode dobrar junto */
      LUZ.copy(V8.S.dir);{const m=Math.max(LUZ.r,LUZ.g,LUZ.b,1e-4);LUZ.multiplyScalar(1/m).lerp(BRANCO,mix(.55,.35,baixo));}
      S.set(LUZ.r,LUZ.g,LUZ.b,ss(-1.6,.6,el)*(1-ck*.55)/Math.max(.6,e));
      F.set(mix(.95,1.45,baixo),mix(1,1.13,1-ss(0,6,el)),baixo,1-ss(6,16,el));
      /* a lua: a mesma direção do disco, com a força da fase */
      const l=N.lua;if(!l||!N.raiz.visible){M.w=0;return;}
      N.raiz.position.copy(camera.position);
      const alto=l.dir.y,fr=ss(-.03,.10,alto)*Math.pow(l.luz,1.5)*(1-ss(.40,.90,V8.cover||0)*.8)*ss(2,-9,el),am=1-ss(.05,.42,alto);
      A.luaD.value.copy(l.dir);LUZ.copy(PRATA).lerp(MEL,am*.75);M.set(LUZ.r,LUZ.g,LUZ.b,fr*4.6/Math.max(1,e));A.luaCeu.value=1-.80*ss(-13,-6,el);A.luaF.value=(1-ss(.14,.30,alto))*ss(2,-6,el);
      N.disco.scale.multiplyScalar(1.12+.20*am);};
  }else console.warn('sol e lua: o céu mudou, ficam os de antes');
}
