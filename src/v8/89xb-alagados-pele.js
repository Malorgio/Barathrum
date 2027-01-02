/* ---------- V8.89xb — OS ALAGADOS: A PELE DO CHÃO ----------
   A cor diz onde pisar: palha e ferrugem é turfa firme; musgo verde e vinho é chão que cede mas segura; lama clara é água de tornozelo;
   turfa preta e lisa é a beira do fundo. A máscara (R lugar, G caminho, B altura sobre a água, A mancha de musgo) mora numa camada da
   textura do chão: o chão de perto já usa as 16 texturas que a placa aceita. */
if(V8.alagado&&V8.chaoU){
  const A=V8.alagado,{ss,clamp,noise,fbm}=V8,T=512,tx=V8.chaoU.ar.value;
  /* a máscara de um lugar só se grava quando se chega perto (500 m), em fatias: na abertura ela pesaria */
  for(const P of A.LUG){const[x0,z0,x1,z1]=P.box,LX=x1-x0,LZ=z1-z0;P.camada=23+A.LUG.indexOf(P);P.H=new Float32Array(T*T).fill(-9);
    P.grava=function*(){const D=new Uint8Array(T*T*4);for(let j=0;j<T;j++){for(let i=0;i<T;i++){const x=x0+(i+.5)/T*LX,z=z0+(j+.5)/T*LZ,k=j*T+i,d=P.beira(x,z);if(d>26){D[k*4+2]=255;P.H[k]=9;continue;}
          const h=groundH(x,z)-P.L,t=A.trilha(x,z);P.H[k]=h;D[k*4]=ss(24,-2,d)*255;D[k*4+1]=t[1]===0?ss(2.9,.7,t[0])*255:t[1]===1?ss(1.8,.6,t[0])*90:0;D[k*4+2]=clamp((h+1.6)/2.55,0,1)*255;D[k*4+3]=clamp(fbm(x*.031+40,z*.031+P.L,3)*1.5-.25,0,1)*255;}if(j%6===5)yield;}
      tx.image.data.set(D,P.camada*T*T*4);if(tx.addLayerUpdate)tx.addLayerUpdate(P.camada);tx.needsUpdate=true;P.pele=true;};}
  const{LUG}=A,masc=`vec4 q=vec4(0.);float LV=0.,mt=0.;${LUG.map((P,i)=>`{vec2 u=(w-vec2(${P.box[0]}.,${P.box[1]}.))/vec2(${P.box[2]-P.box[0]}.,${P.box[3]-P.box[1]}.);if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){q=textureLod(ar,vec3(u,${23+i}.),0.);LV=${P.L.toFixed(2)};mt=${P.mata?'1.':'0.'};}}`).join('')}if(q.r>.004)ka=smoothstep(.02,.75,q.r+(n2-.5)*.30);`,cod=`{
      if(q.r>.004){/* w vem torcido para a foto; a máscara é macia o bastante para isso */
        float k=ka,hm=q.b*2.55-1.6,h=mix(p.y-LV,hm,max(smoothstep(60.,130.,d),smoothstep(.18,.45,abs(p.y-LV-hm))))+(n2-.5)*.05,ba=smoothstep(.03,.10,sl);
        vec3 fo=vec3(.8),fg=vec3(.8);if(lj<1.){fo=mix(ilP(3,w,1./2.9,gx,gy,n1),fo,lj);fg=mix(ilP(7,w,1./3.3,gx,gy,n2),fg,lj);}
        /* palha e capim velho deitado, com ferrugem em mancha */
        vec3 pa=fo*mix(mix(vec3(.128,.104,.064),vec3(.150,.094,.050),smoothstep(.42,.66,n3*.5+n2*.5)),vec3(.074,.066,.040),mt);
        /* esfagno: almofada verde-oliva no úmido, vinho no alto. É a planta que faz a turfa */
        vec3 mu=mix(vec3(.066,.074,.030),vec3(.100,.050,.036),smoothstep(.50,.72,q.a*.6+n2*.45)*(1.-mt*.85))*(.72+.56*ilP(1,w,1./1.7,gx,gy,n1).g);
        float um=smoothstep(.44,.14,h+(q.a-.5)*.22);vec3 e=mix(pa,mu,um);float r_=.95;
        /* turfa nua: preta, lisa, molhada na beira */
        float nu=max(smoothstep(.10,.02,h),smoothstep(.55,.75,n1*.5+n2*.5)*.55*um);nu=max(nu,ba*.8);vec3 tu=fo*mix(vec3(.034,.029,.022),vec3(.026,.025,.019),mt);e=mix(e,tu,nu);r_=mix(r_,mix(.62,.34,smoothstep(.10,-.02,h)),nu);
        /* por baixo da água: lama clara no raso, breu no fundo */
        float fu=-h,ra=smoothstep(-.01,.07,fu)*(1.-smoothstep(.26,.55,fu));e=mix(e,fg*mix(vec3(.142,.122,.088),vec3(.070,.066,.046),mt),ra*.88);e=mix(e,vec3(.013,.013,.010),smoothstep(.34,.80,fu));
        /* o ferro da turfa sai na água parada: risca laranja-parda rente à beira */
        e=mix(e,vec3(.150,.072,.030)*(.6+.6*n1),(1.-mt)*smoothstep(.62,.80,n2*.55+q.a*.5)*smoothstep(-.14,-.02,h)*smoothstep(.09,.02,h)*.55);
        /* caminho: turfa batida, seca em cima, com palha pisada */
        float ca=smoothstep(.20,.75,q.g+(n2-.5)*.45)*smoothstep(-.05,.10,h);vec3 cm=mix(fg,fo,.45)*mix(vec3(.142,.118,.086),vec3(.084,.074,.054),mt);e=mix(e,cm,ca*.92);r_=mix(r_,.93,ca);
        c=mix(c,e,k);ilR=mix(ilR,r_,k);ilN=mix(ilN,lj<1.?ilB(3,w/2.9,gx/2.9,gy/2.9)*(1.-lj)*mix(1.,.45,nu):vec2(0.),k);bo*=1.-k;}}
      `;
  const troca=f=>{const a='if(bo>0.){vec3 e=ilP(3,w,1./4.2';if(f.split(a).length!==2)throw new Error('alagados: gancho do chão');const c='/*CHARCO*/';if(f.split(c).length!==2)throw new Error('alagados: gancho da máscara');return f.replace(c,()=>masc).replace(a,()=>cod+a);};
  const liga=m=>{if(m.userData.alag)return;m.userData.alag=1;const o=m.onBeforeCompile,k=m.customProgramCacheKey.bind(m)();m.onBeforeCompile=(sh,r)=>{o.call(m,sh,r);sh.fragmentShader=troca(sh.fragmentShader);};m.customProgramCacheKey=()=>k+'-alagado';m.needsUpdate=true;};
  liga(V8.chaoLonge);{const L=V8.longeCosta,ad=L.add;L.add=function(o){const r=ad.call(this,o);if(o.material)liga(o.material);return r;};}
  /* perto, ordem de gravar; quem chega de repente grava depressa */
  let ger=null,qual=null;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(player.zone!=='vila')return;if(!ger){for(const P of LUG){const[a,b,c,d]=P.box;if(P.pele||player.pos.x<a-420||player.pos.x>c+420||player.pos.z<b-420||player.pos.z>d+420)continue;ger=P.grava();qual=P;break;}if(!ger)return;}
    const t=performance.now(),[a,b,c,d]=qual.box,den=player.pos.x>a&&player.pos.x<c&&player.pos.z>b&&player.pos.z<d,ms=den||V8.montaChao?14:3;while(performance.now()-t<ms)if(ger.next().done){ger=null;break;}};
  /* altura guardada (metros sobre a água), para plantar e desenhar sem refazer a conta */
  A.lido=(P,x,z)=>{const[x0,z0,x1,z1]=P.box,u=(x-x0)/(x1-x0)*T-.5,v=(z-z0)/(z1-z0)*T-.5,i=clamp(u|0,0,T-2),j=clamp(v|0,0,T-2),a=clamp(u-i,0,1),b=clamp(v-j,0,1),k=j*T+i,H=P.H;return(H[k]*(1-a)+H[k+1]*a)*(1-b)+(H[k+T]*(1-a)+H[k+T+1]*a)*b;};
}
