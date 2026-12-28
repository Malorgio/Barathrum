/* ---------- V8.89xa — A SERRA DA GEADA VELHA: A PELE DO CHÃO ----------
   Neve pela lógica: assenta na face de cima e no baixio, o vento a leva do lombo e do lado do noroeste, some no paredão, suja no caminho.
   A máscara (6,8 m por ponto) sai do próprio relevo; a cor é a mesma função do chão da ilha (89x), com o trecho da neve trocado só aqui. */
if(V8.frio){
  const FR=V8.frio,{mix,ss,clamp,noise,fbm}=V8,hyp=Math.hypot,g=groundH;
  /* 89x arrepia o que passa de 112 m: aqui não, o relevo já vem pronto */
  groundH=(x,z)=>{const w=FR.peso(x,z);return w<=0?g(x,z):w>=1?FR.chao(x,z):mix(g(x,z),FR.chao(x,z),w);};
  /* ---- máscara: R quanto é serra, G neve (0 raspada, .5 comum, 1 funda), B caminho e cascalho de margem, A mata de altitude ---- */
  const aL=(x,z)=>FR.alt(x,z);
  /* mata de altitude: faixas nas encostas abrigadas até ~330 m, nunca no fundo do gelo nem no lombo de vento */
  FR.mata=(x,z)=>{const w=FR.peso(x,z);if(w<.3||FR.margem(x,z)<5)return 0;const y=aL(x,z),gx=(aL(x+9,z)-aL(x-9,z))/18,gz=(aL(x,z+9)-aL(x,z-9))/18,s=hyp(gx,gz),f=noise(x*.0052+40,z*.0052+7)*.6+noise(x*.015+3,z*.015)*.4;const q=FR.reg(x,z),n=q?q.n:0;/* nos Dentes o sal e o vento só deixam capão baixo na dobra; em volta de Hrafnvik a mata foi cortada para lenha e sobra em mancha */
    return n===1?w*ss(150,95,y+(f-.5)*60)*ss(.53,.64,f+.10*(gx+gz))*ss(.85,.55,s):n===2?w*ss(285,225,y+(f-.5)*60)*ss(.49,.61,f)*ss(1.0,.70,s):w*ss(372,318,y+(f-.5)*70)*ss(.41,.55,f+.05*(gx+gz))*ss(1.05,.72,s);};
  const T=512,MK=[];for(const Rg of FR.RG){const LX=Rg.LX,LZ=Rg.LZ,OX=Rg.X0,OZ=Rg.Z0,D=new Uint8Array(T*T*4),al=(x,z)=>FR.alt(clamp(x,OX+10,OX+LX-20),clamp(z,OZ+10,OZ+LZ-20)),F=new Float32Array(T*T);
  for(let j=0;j<T;j++)for(let i=0;i<T;i++){const x=OX+(i+.5)/T*LX,z=OZ+(j+.5)/T*LZ,k=j*T+i,w=FR.peso(x,z);D[k*4]=w*255;if(w<=0){D[k*4+1]=128;F[k]=.5;continue;}
    const e=26,h=al(x,z),m=(al(x+e,z)+al(x-e,z)+al(x,z+e)+al(x,z-e))/4-h,gx=(al(x+10,z)-al(x-10,z))/20,gz=(al(x,z+10)-al(x,z-10))/20;
    /* o vento vem do noroeste: a encosta que olha para ele fica raspada, a de costas guarda a neve que ele traz */
    const lado=(gx*.74+gz*.67),v=clamp(.5+m*.055-lado*.42+(noise(x*.02,z*.02)-.5)*.30-.10*ss(300,420,h),0,1);F[k]=v;D[k*4+1]=v*255;
    const t=FR.trilha(x,z)[0],a=FR.margem(x,z);D[k*4+2]=Math.max(ss(3.8,1.2,t)*.9,ss(4.5,.5,a)*ss(-3,0,a)*.22)*255;D[k*4+3]=FR.mata(x,z)*255;}
  MK[Rg.n]=F;/* a máscara mora numa camada da textura do chão: o chão de perto já usa as 16 texturas que a placa aceita */V8.chaoU.ar.value.image.data.set(D,(20+Rg.n)*T*T*4);}V8.chaoU.ar.value.needsUpdate=true;
  FR.funda=(x,z)=>{const R=FR.reg(x,z);if(!R)return 0;const i=clamp((x-R.X0)/R.LX*T|0,0,T-1),j=clamp((z-R.Z0)/R.LZ*T|0,0,T-1);return FR.trilha(x,z)[0]<3||FR.margem(x,z)<2?0:MK[R.n][j*T+i];};
  /* o chão da ilha passa a tratar a serra como terra nova e fria */
  {const tx=V8.chaoU.mk.value,B=tx.image.data,n=tx.image.width,q=V8.chaoU.mq.value,C=q.image.data;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=((i+.5)/n-.5)*17920,z=((j+.5)/n-.5)*17920,w=FR.peso(x,z);if(w<=0)continue;const o=(j*n+i)*4;B[o]=Math.max(B[o],w*255);B[o+1]*=1-w;B[o+3]=Math.max(B[o+3],128+127*w);C[o]*=1-w;C[o+1]*=1-w;C[o+2]*=1-w;C[o+3]=Math.max(C[o+3],w*255);}tx.needsUpdate=q.needsUpdate=true;}
  const TROCA=f=>{const a='nv*=1.-.88*smoothstep(',i=f.indexOf(a),b='if(nv>0.){float cr=',j=f.indexOf(b,i),c='c=mix(c,e,nv);ilN=mix(ilN,ilB(6',l=f.indexOf(c,j);if(i<0||j<0||l<0)throw new Error('serra fria: gancho da neve');
    const MASC=`vec4 fq=vec4(0.);${FR.RG.map(R=>`{vec2 u=(w-vec2(${R.X0}.,${R.Z0}.))/vec2(${R.LX}.,${R.LZ}.);if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec4 q=textureLod(ar,vec3(u,${20+R.n}.),0.);if(q.r>fq.r)fq=q;}}`).join('')}float fk=fq.r;`,PE='if(rk>0.){/* pared',GR='float g=mix(1./13.,1./34.,smoothstep(70.,260.,d));';if(!f.includes(PE)||!f.includes(GR))throw new Error('serra fria: gancho da rocha');
    return(f.slice(0,i).replace(PE,MASC+'\n      '+PE).replace(GR,'float g=fk>.02?1./15.:mix(1./13.,1./34.,smoothstep(70.,260.,d));/* escala que muda com a distância torce a foto em veio de madeira: aqui ela é fixa */')+`
      float nv0=nv*(1.-.88*smoothstep(.57,.70,n2*.62+n3*.30+.12*sin(w.x*.21+w.y*.34+n1*9.))*smoothstep(.02,.10,sl+.05*n1));
      if(fk>.004){/* onde a neve não assenta aparece a urze queimada, o cascalho e a laje */
        vec3 ur=ilP(2,w,1./4.6,gx,gy,n1)*mix(vec3(.124,.107,.083),vec3(.090,.081,.071),smoothstep(.35,.65,n2)),pe=ilP(7,w,1./5.,gx,gy,n2)*vec3(.112,.110,.108);
        vec3 b=mix(ur,pe,smoothstep(.40,.60,n1*.45+n2*.55+sl*.9-.10+smoothstep(270.,350.,p.y)*.7));/* no alto só há pedra miúda */b=mix(b,ilP(3,w,1./4.2,gx,gy,n1)*vec3(.070,.060,.044),smoothstep(.2,.7,fq.a)*(1.-rk)*.85);
        c=mix(c,b,fk*(1.-rk));
        /* quanto de neve: o lugar (fq.g), a face, e a borda comida pelo ruído em três tamanhos */
        float ru=n2*.50+n1*.28+n3*.22,q=fq.g+(ru-.5)*.62-sl*1.55-fq.a*.05+.24;float s0=smoothstep(.13,.34,q);
        /* na rocha a neve fica só na quina que olha para cima */
        float la=smoothstep(.60,.80,n.y+(n2-.5)*.34+(fq.g-.5)*.22);s0=mix(s0,la*smoothstep(.2,.5,fq.g+n2*.3),rk);
        /* pisada: neve suja com terra no caminho */
        s0*=1.-fq.b*smoothstep(.30,.62,n2*.6+n1*.4+fq.b*.25)*.50;nv0=mix(nv0,s0,fk);}
      nv=nv0;
      `+f.slice(j,l)+`if(fk>0.){/* neve velha: creme no sol, cinza-azul no baixio, crosta de gelo no lombo, pó de rocha no pé do paredão */
        float cr2=smoothstep(.52,.75,n3*.5+n2*.5)*(1.-fq.g);e=mix(e,mix(vec3(.40,.44,.50),vec3(.535,.56,.59),smoothstep(.25,.75,n3*.6+n2*.4))*(.84+.30*n2),fk);/* a foto da neve traz risco preto: aqui ela só dá o relevo miúdo */vec3 e2=mix(vec3(dot(e,vec3(.3,.5,.2))),e,.78)*mix(vec3(1.06,1.125,1.18),vec3(1.05,1.10,1.165),smoothstep(.35,.85,fq.g+(n1-.5)*.4));e2*=1.-.16*cr2;e2=mix(e2,e2*vec3(.80,.795,.79),clamp(fq.b*(.55+n2*.7),0.,.85));e=mix(e,e2,fk);}
      `+f.slice(l).replace('ilB(6,w/9.,gx/9.,gy/9.)*1.9','ilB(6,w/9.,gx/9.,gy/9.)*(1.9-1.6*fk)'));};
  const liga=m=>{if(m.userData.frio)return;m.userData.frio=1;const o=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=(sh,r)=>{o(sh,r);sh.fragmentShader=TROCA(sh.fragmentShader);};m.customProgramCacheKey=()=>k+'-frio';m.needsUpdate=true;};
  liga(V8.chaoLonge);{const L=V8.longeCosta,ad=L.add;L.add=function(o){const r=ad.call(this,o);if(o.material)liga(o.material);return r;};}
}
