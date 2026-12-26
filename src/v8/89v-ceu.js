/* ---------- FASE 2 DO AMBIENTE: CÉU, NÉVOA DO TEMPO E FILTRO ----------
   1. Nuvens que se leem: duas camadas (cúmulo baixo com lado do sol aceso e base
      escura; cirro alto, riscado), a cobertura vem do tempo que já existe (V8.cover).
   2. A névoa do tempo chega na vila: com "névoa densa" o ar engrossa e o céu
      se dissolve na mesma cor, do horizonte para cima.
   3. Filtro de cor depois do ACES: um pouco menos de saturação, sombra fria e luz
      morna, sem mudar o brilho. Conta de poucos multiplicadores por pixel. */
{
  const {ss,mix}=V8;

  /* ---- 3. filtro: entra no fim do tone mapping de todo material ---- */
  {const K=THREE.ShaderChunk,a='gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );';
   if(K.tonemapping_fragment.includes(a))K.tonemapping_fragment=K.tonemapping_fragment.replace(a,a+
    '\n{vec3 g=gl_FragColor.rgb;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,.88);'+
    'g*=mix(vec3(.965,.99,1.035),vec3(1.025,1.,.965),smoothstep(.04,.55,l));g=pow(max(g,vec3(0.)),vec3(1.15))*1.13;/* preto que é preto */gl_FragColor.rgb=g;}');
   V8.filtroCor=K.tonemapping_fragment.includes('vec3(.965,.99,1.035)');}

  /* ---- 1. céu com nuvens ---- */
  const dome=skyGroup.userData.dome,U=dome.material.uniforms;U.nev={value:0};
  dome.material.fragmentShader=`uniform vec3 top,mid,hor,sunCol,sunDir;uniform float sunVis,cover,t,nev;uniform sampler2D nz;varying vec3 vD;
    float fbm(vec2 p){return texture2D(nz,p).r*.62+texture2D(nz,p*2.7+.31).r*.28+texture2D(nz,p*7.3+.77).r*.10;}
    void main(){vec3 d=normalize(vD);float h=d.y;
      vec3 c=mix(hor,mid,smoothstep(-0.02,0.26,h));c=mix(c,top,smoothstep(0.20,0.75,h));
      float s=max(dot(d,sunDir),0.0);float sv=sunVis*(1.0-cover*0.6);
      c+=sunCol*sv*(pow(s,6.0)*0.10+pow(s,48.0)*0.22);
      if(h>0.0){
        vec2 uv=d.xz/(h*0.9+0.10),w=vec2(t*0.0016,t*0.0006);
        float lum=dot(mid,vec3(0.333)),fade=smoothstep(0.0,0.20,h);
        vec3 base=mix(hor,vec3(lum),0.45);
        /* cirro: riscos altos, some quando o céu fecha */
        float ci=smoothstep(0.55,0.86,texture2D(nz,uv*vec2(0.030,0.11)+w*1.7).r)*(1.0-cover*0.8)*0.32;
        c=mix(c,base*1.18+sunCol*sunVis*0.06,ci*fade);
        /* cúmulo: forma torcida pelo próprio ruído; sombra lida na direção do sol */
        vec2 p=uv*0.11+w;float wr=texture2D(nz,p*0.5+0.13).r-0.5;p+=wr*0.18;
        float n=fbm(p),th=mix(0.60,0.30,cover),de=smoothstep(th,th+0.22,n);
        vec2 sd=sunDir.xz/max(length(sunDir.xz),0.001)*0.028;
        float li=clamp(0.55+(n-fbm(p+sd))*5.0,0.0,1.0);
        float corpo=smoothstep(th+0.08,th+0.45,n);
        vec3 claro=base*1.22+sunCol*sunVis*0.16,escuro=mix(mid,hor,0.5)*0.56;
        vec3 cl=mix(escuro,claro,li*(1.0-corpo*0.55));
        cl+=sunCol*sunVis*pow(s,8.0)*0.30*(1.0-corpo);
        c=mix(c,cl,de*fade*0.92);
      }
      /* névoa do tempo: o céu some na cor do ar, do horizonte para cima */
      c=mix(c,hor,nev*(1.0-smoothstep(0.0,0.7,h)*0.45));
      gl_FragColor=vec4(c,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  dome.material.needsUpdate=true;

  /* ---- 2. névoa do tempo também na vila ---- */
  /* recortes de montanha ao longe não recebem névoa (fog:false): sem isto, com o ar grosso,
     as montanhas de perto somem e as de longe ficam escuras, soltas no céu */
  let longe=null;const _wp=new THREE.Vector3();
  const junta=()=>{longe=[];const vi=new Set();scene.traverse(o=>{const m=o.isMesh&&o.material;
    if(!m||!m.isMeshBasicMaterial||m.fog!==false||vi.has(m)||m.blending!==THREE.NormalBlending)return;
    for(let q=o.parent;q;q=q.parent)if(q===skyGroup||q===celestialGroup)return;
    o.getWorldPosition(_wp);if(!o.isInstancedMesh&&Math.hypot(_wp.x,_wp.z)<120)return;
    vi.add(m);longe.push({m,orig:m.color.clone(),ult:m.color.clone()});});};
  const _us=updateSky;updateSky=function(dt){_us(dt);
    if(player.zone!=='vila'){U.nev.value=0;return;}
    if(!longe&&V8.ready)junta();
    const w=weather.cur,k=ss(.0072,.014,w.fog||0)/* o tempo calmo tem .006: ar limpo */,ch=ss(.2,1,w.rainAmt||0)*.35;
    const alvo=Math.max(k,ch);U.nev.value+=(alvo-U.nev.value)*Math.min(1,dt*.6);
    /* na costa e nas terras abertas o vento varre a bruma fina; a névoa fechada continua fechada */
    const nv=U.nev.value*(1-V8.ilha.limpo(player.pos.x,player.pos.z))*(1-.72*(V8.ferrugal&&V8.ferrugal.peso?V8.ferrugal.peso(player.pos.x,player.pos.z):0));if(nv<.01){if(longe)for(const e of longe)if(e.m.color.equals(e.ult)){e.m.color.copy(e.orig);e.ult.set(-1,-1,-1);}return;}
    /* não passa do que a névoa da fronteira já faz; só engrossa onde o ar estava limpo */
    const f=scene.fog;f.density=Math.max(f.density,mix(f.density,.024,nv*.9*(1-Math.min(1,((V8.pesos.ukhumar||0)+(V8.pesos.aurelia||0))/2+(V8.derradeira&&V8.derradeira.coberto||0)))));
    scene.background.copy(f.color);
    /* luz de sol difusa no ar grosso: sombra mole, o céu devolve parte */
    celestialLight.intensity*=1-.7*nv;hemi.intensity*=1+.3*nv;
    /* a serra e o chão do vale têm o próprio véu (V8.aerial): engrossa junto */
    const A=V8.aerial;A.k.value=mix(A.k.value,.03,nv*.9);A.hor.value.lerp(f.color,nv);
    if(longe)for(const e of longe){const c=e.m.color;if(c.equals(e.ult))c.copy(e.orig);else e.orig.copy(c);c.lerp(f.color,nv*.92);e.ult.copy(c);}};

  /* céu fechado esconde o disco da lua; fica só o clarão difuso do halo (auditoria de 21/12: a lua passava pela chuva) */
  {const _us=updateSky;updateSky=function(dt){_us(dt);const f=ss(.40,.76,V8.cover||0);if(f>0&&moonMesh.visible){moonMesh.material.opacity*=1-f;moonMesh.visible=moonMesh.material.opacity>.02;}};}
}
