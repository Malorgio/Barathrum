/* ---------- CÉUS, FASE 3: NUVEM COM CORPO ----------
   A auditoria (docs/CEUS.md) achou chuva, tempestade, névoa e neve com o mesmo céu cinza.
   Aqui o céu sai dos números contínuos do tempo (weather.cur), sem trocar de foto:
   - cirro alto (riscos), escama média (altocúmulo), cúmulo baixo com lado do sol aceso
     e base escura, e o lençol de chuva que fecha o céu, cada um com velocidade própria;
   - chuva e tempestade trazem pedaços baixos e escuros correndo sob o lençol;
     a tempestade ergue massas escuras e deixa uma fresta clara no horizonte;
   - o relâmpago que o jogo já dispara (#flash) acende a nuvem por dentro, do lado em que cai;
   - a sombra do cúmulo anda no chão com o vento, só quando o sol aparece entre as nuvens.
   Substitui a parte de nuvem do 89v (o resto dele, névoa e filtro, continua). */
{
  const {ss,mix,clamp}=V8;
  const dome=skyGroup.userData.dome,U=dome.material.uniforms;
  U.cl={value:new THREE.Vector4()};U.cm={value:new THREE.Vector4()};U.tw={value:0};U.fl={value:new THREE.Vector3()};
  dome.material.fragmentShader=`uniform vec3 top,mid,hor,sunCol,sunDir;uniform float sunVis,cover,t,nev,tw;uniform vec4 cl,cm;uniform vec3 fl;uniform sampler2D nz;varying vec3 vD;
    float fbm(vec2 p){return texture2D(nz,p).r*.62+texture2D(nz,p*2.7+.31).r*.28+texture2D(nz,p*7.3+.77).r*.10;}
    void main(){vec3 d=normalize(vD);float h=d.y;
      vec3 c=mix(hor,mid,smoothstep(-0.02,0.26,h));c=mix(c,top,smoothstep(0.20,0.75,h));
      float s=max(dot(d,sunDir),0.0);float sv=sunVis*(1.0-cover*0.6)*(1.0-cl.w*0.85);
      c+=sunCol*sv*(pow(s,6.0)*0.10+pow(s,48.0)*0.22);
      float hh=max(h,0.004);
      vec2 uv=d.xz/(hh*0.9+0.10),W=vec2(tw*0.0016,tw*0.0006);
      float lum=dot(mid,vec3(0.333)),fade=smoothstep(0.0,0.20,h);
      vec3 base=mix(hor,vec3(lum),0.45);
      /* cirro: riscos altos e lentos; no sol baixo pegam a cor da hora */
      float ci=smoothstep(0.55,0.86,texture2D(nz,uv*vec2(0.030,0.11)+W*1.7).r)*cl.x*0.42*(1.0-cl.w);
      c=mix(c,base*1.18+sunCol*sunVis*(0.06+pow(1.0-fade*0.8,2.0)*0.22),ci*fade);
      /* escama média: células pequenas, cada uma com lado claro */
      vec2 pa=uv*0.40+W*1.25;float na=texture2D(nz,pa).r*0.6+texture2D(nz,pa*2.3+0.4).r*0.4;
      float al=smoothstep(0.60-cl.y*0.10,0.72,na)*cl.y*(1.0-cl.w*0.9);
      float la=clamp(0.6+(na-texture2D(nz,pa+sunDir.xz*0.012).r)*4.0,0.0,1.0);
      c=mix(c,mix(base*0.78,base*1.24+sunCol*sunVis*0.12,la),al*fade*0.85);
      /* lençol: o céu que fecha. Ondula devagar; a chuva escurece, a neve clareia, a névoa empalidece */
      float ns=fbm(uv*0.032+W*0.55);
      vec3 sh=mix(vec3(lum)*1.06,hor,0.35+cm.w*0.4);sh*=(1.0-cm.x*0.66)*(1.0+cm.z*0.18);/* o lençol tem ventre e rasgo: sem isto o céu fechado é uma parede cinza */float vt=fbm(uv*0.075+W*0.8+vec2(1.7,4.2)),rg=smoothstep(0.52,0.70,fbm(uv*vec2(0.05,0.12)+W*0.45+vec2(5.3,0.9)));sh*=0.50+ns*0.52+vt*0.52;sh=mix(sh,hor*1.16+sunCol*sunVis*0.10,rg*0.55*(1.0-cm.x*0.8));sh*=mix(1.06,0.74,smoothstep(0.05,0.75,h));
      /* cúmulo: forma torcida pelo próprio ruído; sombra lida na direção do sol. Sob o lençol vira massa escura */
      vec2 p=uv*0.11+W;float wr=texture2D(nz,p*0.5+0.13).r-0.5;p+=wr*0.18;
      float n=fbm(p),th=mix(0.66,0.30,cl.z),de=smoothstep(th,th+0.22,n);
      vec2 sd=sunDir.xz/max(length(sunDir.xz),0.001)*0.028;
      float li=clamp(0.55+(n-fbm(p+sd))*5.0,0.0,1.0),corpo=smoothstep(th+0.08,th+0.45,n);
      vec3 claro=base*1.26+sunCol*sunVis*0.20,escuro=mix(mid,hor,0.5)*0.46*(1.0-cm.x*0.4);
      vec3 cu=mix(escuro,claro,li*(1.0-corpo*0.55));cu+=sunCol*sunVis*pow(s,8.0)*0.30*(1.0-corpo);
      cu=mix(cu,sh*mix(0.72,0.5,cm.y),cl.w);
      float lenc=cl.w*smoothstep(-0.06,0.06,h);
      c=mix(c,sh,lenc);
      c=mix(c,cu,de*fade*0.92*(1.0-cl.w*0.35));
      /* pedaços baixos de chuva: correm rápido e escuros sob o lençol */
      float sc=smoothstep(0.56,0.76,fbm(uv*0.17+W*3.2+vec2(0.37,0.11)))*cm.x*cl.w*0.75*fade;
      c=mix(c,sh*0.55,sc);
      /* tempestade: massas pesadas e uma fresta clara rasgada no horizonte */
      float tm=smoothstep(0.38,0.66,fbm(uv*0.05+W*0.8+vec2(3.1,1.7)))*cm.y;
      c=mix(c,sh*0.42,tm*0.75*fade);
      c+=hor*0.30*cm.y*(1.0-smoothstep(0.0,0.09,h))*smoothstep(0.45,0.6,fbm(vec2(atan(d.z,d.x)*0.4,0.3)+W*0.2))*step(0.0,h);
      /* relâmpago: a nuvem acende por dentro, mais do lado em que cai */
      if(fl.z>0.0){float g=max(dot(normalize(d.xz+vec2(0.0001)),fl.xy),0.0);c+=vec3(0.70,0.76,0.95)*fl.z*(0.18+pow(g,5.0)*1.1)*(0.45+ns*0.9)*step(-0.02,h);}
      /* névoa do tempo: o céu some na cor do ar, do horizonte para cima */
      c=mix(c,hor,nev*(1.0-smoothstep(0.02,0.42,h)*mix(0.93,0.55,cm.w)));/* com o céu fechado, o ar grosso fica embaixo; em cima manda a nuvem */
      gl_FragColor=vec4(c,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  dome.material.needsUpdate=true;

  /* ---- sombra da nuvem no chão: a luz direcional passa por um ruído que anda com o vento ---- */
  const CS={uCs:{value:{x:1/380,y:0,z:0,w:0}},uCz:{value:V8.noiseTex}};/* objeto simples: o three não clona por material (um Vector4 ficaria congelado na compilação) */
  for(const k in THREE.ShaderLib){const u=THREE.ShaderLib[k].uniforms;if(u&&u.fogColor)for(const q in CS)u[q]=CS[q];}
  {const K=THREE.ShaderChunk;
   K.fog_pars_fragment=K.fog_pars_fragment.replace(/#endif\s*$/,'uniform vec4 uCs;uniform sampler2D uCz;\n float v8Nuvem(vec3 p){if(uCs.w<0.002)return 1.0;float n=texture2D(uCz,p.xz*uCs.x+uCs.yz).r*0.7+texture2D(uCz,p.xz*uCs.x*2.3+uCs.yz*1.3+0.37).r*0.3;return 1.0-uCs.w*smoothstep(0.50,0.64,n);}\n#define V8NUV(c) c*=v8Nuvem(cameraPosition+vFogR)\n#else\n#define V8NUV(c)\n#endif');
   const L=K.lights_fragment_begin,i=L.indexOf('getDirectionalLightInfo('),j=i<0?-1:L.indexOf('RE_Direct(',i);
   if(j>0)K.lights_fragment_begin=L.slice(0,j)+'V8NUV(directLight.color);/* sem diretiva aqui: o laço é desenrolado */\n\t\t'+L.slice(j);
   V8.sombraNuvem=j>0&&K.fog_pars_fragment.includes('v8Nuvem');}

  /* ---- os números do tempo viram céu ---- */
  let tw=0,flA=0;const fEl=document.getElementById('flash'),Q=new THREE.Vector4();
  V8.nuvens={cl:U.cl.value,cm:U.cm.value,sombra:CS.uCs.value};
  const _us=updateSky;updateSky=function(dt){_us(dt);const w=weather.cur,clear=w.clear||0,rain=w.rainAmt||0,snow=w.snow||0,storm=w.storm||0,wind=w.wind||0,
      nevo=ss(.0092,.014,w.fog||0),fech=ss(.5,.78,w.dark||0)*(1-rain);/* noite fechada: lençol sem chuva */
    const st=clamp(Math.max(rain*1.25,snow*.9,nevo*.85,fech*.8,storm),0,1);
    Q.set(clamp(.38+clear*.15+wind*.18,0,1)*(1-st*.9),/* cirro */
          clamp(.42*(1-clear*.75)*(1-wind*.35),0,1),/* escama média */
          clamp(.50*(1-clear*.55)+wind*.12+rain*.35+storm*.25,0,1),/* cúmulo */
          st);
    U.cl.value.copy(Q);
    U.cm.value.set(clamp(rain*.9+storm*.1-snow*.25,0,1),storm,snow,nevo);/* chuva pesa: o lençol escurece bem mais que o da neve */
    tw+=dt*(.6+wind*1.5)*20;U.tw.value=tw;
    /* o raio que o jogo já dispara: a nuvem acende junto, do lado em que cai */
    const o=fEl?+fEl.style.opacity||0:0;if(o>.3&&flA<.05){const a=Math.random()*6.283;U.fl.value.x=Math.cos(a);U.fl.value.y=Math.sin(a);}flA=o;U.fl.value.z=o*1.6;
    /* sombra no chão: só com sol aberto entre cúmulos */
    const sol=ss(.02,.18,dayCycle.sunElev||0),forca=clamp(Q.z*2.2,0,1)*(1-st)*sol*.55*(player.zone==='vila'?1:0);
    const sv=CS.uCs.value;sv.y=tw*.0016*.62;sv.z=tw*.0006*.62;sv.w=forca;};
}
