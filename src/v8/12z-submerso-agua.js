/* ---------- V8.12z — A ÁGUA POR DENTRO ----------
   Uma conta só para tudo o que se vê debaixo d'água (docs/SUBMERSO.md). Mora no mesmo pedaço de shader da névoa (12-ar), então vale
   para o chão, o corpo do jogador, a pedra e o peixe sem trocar material nenhum:
   a cor se perde com a distância e com a fundura, o vermelho primeiro; a luz do sol treme no que olha para cima; os raios nascem do lado do sol.
   Fora d'água uAg.x é 0 e o pixel segue o caminho de antes. Quem liga é 89zzs. ?mergulho=velho deixa como era. */
if(!/[?&]mergulho=velho/.test(location.search)){
  const v4=(x=0,y=0,z=0,w=0)=>({x,y,z,w});/* objeto puro: partilhado por referência entre materiais, como em 12-ar */
  /* uAg: ligado, nível da água, perda por metro, relógio · uAf: cor do fundo, força da luz tremida · uAr: cor do raso, força dos raios · uAs: rumo do sol já dobrado pela água, claridade geral */
  const U={uAg:{value:v4()},uAf:{value:v4()},uAr:{value:v4()},uAs:{value:v4(0,1,0,1)}},K=THREE.ShaderChunk;
  for(const k in THREE.ShaderLib){const u=THREE.ShaderLib[k].uniforms;if(u&&u.fogColor)for(const q in U)u[q]=U[q];}
  const GL=`
   float agH(vec2 a){a=fract(a*vec2(.1031,.1130));a+=dot(a,a.yx+33.33);return fract((a.x+a.y)*a.x*7.13);}
   float agN(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(agH(i),agH(i+vec2(1,0)),f.x),mix(agH(i+vec2(0,1)),agH(i+1.),f.x),f.y);}
   /* a rede de luz que a onda desenha no fundo */
   float agC(vec2 p){float t=uAg.w*.55;p+=(vec2(agN(p*.21+t*.05),agN(p.yx*.21+7.-t*.04))-.5)*3.2;p=mod(p*1.15,6.2832)-250.;vec2 i=p;float c=1.;
    for(int n=0;n<4;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)*200.),p.y/(cos(i.y+q)*200.)));}
    c=1.17-pow(c*.25,1.4);return min(pow(abs(c),7.),1.6);}
   /* a cor da água para onde se olha: v rumo, y altura do olho */
   vec3 agCor(vec3 v,float y){float fu=max(0.,uAg.y-y);vec3 S=uAs.xyz;
    vec3 ra=uAr.xyz*exp(-fu*vec3(.100,.046,.040)),fd=uAf.xyz*exp(-fu*vec3(.030,.022,.018));
    float s=max(dot(v,S),0.),c=smoothstep(-.35,.95,v.y+.18*s);vec3 k=mix(fd,ra,c);k+=ra*(pow(s,3.)*.34+pow(s,14.)*.42)*uAs.w;
    if(uAr.w>0.){vec3 a=normalize(cross(S,vec3(.13,.05,1.))),b=cross(S,a);vec2 q=vec2(dot(v,a),dot(v,b));float g=atan(q.y,q.x),t=uAg.w,o=dot(cameraPosition,a)*.06;
     float r=agN(vec2(g*9.+o,t*.11))*(.35+.65*agN(vec2(g*31.-o*3.,4.-t*.17)))*(.6+.4*agN(vec2(g*73.+o*5.,t*.2)));r=smoothstep(.12,.72,r);
     k+=ra*r*uAr.w*smoothstep(-.45,.55,dot(v,S))*smoothstep(1.02,.55,s)*exp(-fu*.045);}
    return k;}
   /* o que sobra da cor de uma coisa em p, a d metros do olho */
   vec3 agVe(vec3 c,vec3 p,vec3 v,float d,float cima){float dp=max(0.,uAg.y-p.y);vec3 S=uAs.xyz;
    if(uAf.w>0.&&cima>.02&&d<42.)c*=1.+agC((p.xz+S.xz/max(S.y,.3)*dp)*.62)*uAf.w*cima*exp(-dp*.052)*smoothstep(42.,14.,d);
    c*=exp(-dp*vec3(.052,.018,.016)-d*vec3(.052,.014,.012)*uAg.z*18.);
    return mix(agCor(v,cameraPosition.y),c,exp(-d*uAg.z-d*d*uAg.z*uAg.z*.35));}`;
  K.fog_pars_fragment=K.fog_pars_fragment.replace(/#endif\s*$/,'uniform vec4 uAg,uAf,uAr,uAs;'+GL+'\n  #endif');
  K.fog_fragment=K.fog_fragment.replace('#ifdef USE_FOG',`#ifdef USE_FOG
   if(uAg.x>.5){vec3 agP=cameraPosition+vFogR;float agD=length(vFogR);vec3 agF=cross(dFdx(agP),dFdy(agP));gl_FragColor.rgb=agVe(gl_FragColor.rgb,agP,vFogR/max(agD,.001),agD,smoothstep(.15,.75,abs(agF.y)/max(length(agF),1e-7)));}else`);
  if(!/uAg\.x>\.5/.test(K.fog_fragment)||!/agVe/.test(K.fog_pars_fragment))console.error('Submerso: o gancho da névoa mudou');
  V8.submerso={U,GL,GLU:'uniform vec4 uAg,uAf,uAr,uAs;\n'+GL};
}
