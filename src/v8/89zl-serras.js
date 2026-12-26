/* ---------- AS SERRAS NOVAS (aprovadas em 25/12; ?serra=velha volta às antigas, só para comparar) ----------
   Tira do horizonte os marcos chapados da V7 (torre, vigia, aqueduto e portal sem textura), que nenhum texto cita e que o céu novo denunciava. */
if(V8.serraNova){
  const some=V8.marcosVelhos=[],velhoM=m=>m.isMeshBasicMaterial&&m.fog===false&&m.blending===THREE.NormalBlending;
  for(const o of[...scene.children]){if(o.isInstancedMesh&&!o.userData.keep&&!Array.isArray(o.material)&&velhoM(o.material)){some.push(o);scene.remove(o);continue;}/* os picos chapados eram instâncias e escapavam */
    if(o.isInstancedMesh||o===skyGroup||o===celestialGroup||o.userData.keep||Math.hypot(o.position.x,o.position.z)<120)continue;
    const L=o.isMesh?[o]:o.isGroup?o.children:[];if(L.length&&L.every(c=>c.isMesh&&!Array.isArray(c.material)&&velhoM(c.material))){some.push(o);scene.remove(o);}}
  /* a escultura: anel fino com o chão de verdade, mais o quanto a pedra muda de longe */
  const EM={tDel:{value:(()=>{const t=new THREE.DataTexture(new Uint16Array(2),1,1,THREE.RGFormat,THREE.HalfFloatType);t.needsUpdate=true;return t;})()}};
  const S=V8.serras={},NA=1080,NR=88,NV=(NA+1)*(NR+1);
  S.pronta=(async()=>{const t0=performance.now(),D=await __pacote('serras'),b=Uint8Array.from(atob(D.relevo),c=>c.charCodeAt(0)).buffer,H=new Uint16Array(b,0,NV),DR=new Int16Array(b,NV*2,NV),D2=new Int16Array(b,NV*4,65536),D3=new Int16Array(Uint8Array.from(atob(D.relevo2),c=>c.charCodeAt(0)).buffer);
    const foto=u=>new Promise((ok,ruim)=>new THREE.TextureLoader().load(u,t=>{t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;ok(t);},undefined,ruim));
    const[pe,ve,pe2,ve2]=await Promise.all([foto(D.pele),foto(D.veio),foto(D.pele2),foto(D.veio2)]);
    const um=(D2,x,z)=>{const a=(x+1100)/2200*256-.5,b=(z+1100)/2200*256-.5;if(a<0||b<0||a>=255||b>=255)return 0;const i=a|0,j=b|0,u=a-i,v=b-j,k=j*256+i;return((D2[k]*(1-u)+D2[k+1]*u)*(1-v)+(D2[k+256]*(1-u)+D2[k+257]*u)*v)/80;},del=S.del=(x,z)=>um(D2,x,z)+um(D3,x+300,z-1700);
    const P=new Float32Array(NV*3),N=new Float32Array(NV*3),C=new Float32Array(NV*3),E=new Float32Array(NV),A=new Float32Array(NV).fill(1),I=[];
    for(let j=0;j<=NR;j++){const r=V8.mix(196,1050,Math.pow(j/NR,1.35));for(let i=0;i<=NA;i++){const a=i/NA*Math.PI*2,k=j*(NA+1)+i;P[k*3]=Math.cos(a)*r;P[k*3+1]=H[k]/80-60-(j?0:5);P[k*3+2]=Math.sin(a)*r;N[k*3+1]=1;const q=.8+.4*V8.noise(P[k*3]*.03,P[k*3+2]*.03);C[k*3]=.090*q;C[k*3+1]=.092*q;C[k*3+2]=.050*q;E[k]=DR[k]/80;}}
    for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;if(P[a*3+2]>240&&P[a*3+5]>240&&P[(a+NA+1)*3+2]>240&&P[(a+NA+2)*3+2]>240)continue;I.push(a,a+NA+2,a+1,a,a+NA+1,a+NA+2);}
    const g=new THREE.BufferGeometry(),at=(n,v,s)=>g.setAttribute(n,new THREE.BufferAttribute(v,s));at('position',P,3);at('normal',N,3);at('color',C,3);at('aDel',E,1);at('aNeve',A,1);g.setIndex(I);
    /* as outras malhas de longe ganham a mesma mudança */
    const muda=m=>{if(!m)return;const p=m.geometry.attributes.position,d=new Float32Array(p.count);for(let k=0;k<p.count;k++)d[k]=del(p.getX(k),p.getZ(k));m.geometry.setAttribute('aDel',new THREE.BufferAttribute(d,1));};
    for(const m of[V8.longeM,V8.longeNO,V8.longeNE,V8.longeW,V8.longeU])muda(m);
    V8.valeG.traverse(m=>{if(!m.isMesh)return;if(m.isInstancedMesh){const d=new Float32Array(m.count),a=m.instanceMatrix.array;for(let k=0;k<m.count;k++)d[k]=del(a[k*16+12],a[k*16+14]);m.geometry.setAttribute('aDel',new THREE.InstancedBufferAttribute(d,1));}else if(m.geometry.attributes.aMix)muda(m);});
    {/* o mesmo erguer, em textura, para o chão das células e o que cresce nele */
     const h=new Uint16Array(65536*2);for(let k=0;k<65536;k++){h[k*2]=THREE.DataUtils.toHalfFloat(D2[k]/80);h[k*2+1]=THREE.DataUtils.toHalfFloat(D3[k]/80);}
     const t=new THREE.DataTexture(h,256,256,THREE.RGFormat,THREE.HalfFloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;EM.tDel.value=t;
     /* pele e veio dos dois quadrados entram como camadas da textura do chão: o chão de perto já usa as 16 texturas que a placa aceita */
     const ar=V8.chaoU.ar.value,Q=ar.image.width,cv=document.createElement('canvas');cv.width=cv.height=Q;const g2=cv.getContext('2d',{willReadFrequently:true});g2.imageSmoothingQuality='high';[pe,ve,pe2,ve2].forEach((x,i)=>{g2.drawImage(x.image,0,0,Q,Q);ar.image.data.set(g2.getImageData(0,0,Q,Q).data,(16+i)*Q*Q*4);});ar.needsUpdate=true;}
    const velha=V8.range.geometry;V8.range.geometry=g;velha.dispose();V8.serraU.tPele.value=pe;V8.serraU.tVeio.value=ve;V8.serraU.tPele2.value=pe2;V8.serraU.tVeio2.value=ve2;V8.serraU.serOk.value=1;S.ok=1;S.tri=I.length/3;S.ms=Math.round(performance.now()-t0);
  })().catch(e=>{console.error('Serras',e);S.erro=String(e&&e.stack||e);});
  /* a tela de carga espera as fotos do horizonte: antes elas chegavam com o jogador já olhando */
  (V8.obras=V8.obras||[]).push({perto:()=>true,monta:()=>{},pronta:()=>!!S.ok||!!S.erro});
  /* ---- a emenda com as células de perto (215 m, até 645 m do jogador) ----
     As malhas de longe se erguem pela escultura e têm outra cor de pedra; a célula ficava no chão de verdade, castanha, e o morro mudava numa linha reta.
     De 230 m em diante a célula, as árvores e as pedras dela sobem junto; de 150 m em diante a cor passa para a da serra. Onde se pisa, nada muda. */
  const ERGUE=`uniform sampler2D tDel;
    float serLift(vec2 p){float d=distance(p,cameraPosition.xz);if(d<230.0)return 0.0;vec2 a=(p+1100.0)/2200.0,b=(p+vec2(1400.0,-600.0))/2200.0;
      vec2 ia=step(vec2(.002),a)*step(a,vec2(.998)),ib=step(vec2(.002),b)*step(b,vec2(.998));
      return(texture2D(tDel,a).r*ia.x*ia.y+texture2D(tDel,b).g*ib.x*ib.y)*smoothstep(230.0,390.0,d);}\n`;
  const junta=(m,f,ck)=>{const o=m.onBeforeCompile,k=m.customProgramCacheKey.bind(m)();m.onBeforeCompile=(sh,r)=>{o.call(m,sh,r);Object.assign(sh.uniforms,EM);f(sh);};m.customProgramCacheKey=()=>k+ck;m.needsUpdate=true;};
  const troca=(s,a,b)=>{if(s.split(a).length!==2)throw new Error('emenda da serra: gancho mudou: '+a);return s.replace(a,()=>b);};
  for(const m of[V8.bosque.barkM,V8.bosque.pineM,V8.rockM])junta(m,sh=>{sh.vertexShader=ERGUE+troca(sh.vertexShader,'#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\ntransformed.y+=serLift(instanceMatrix[3].xz)/max(.01,length(instanceMatrix[1].xyz));\n#endif');},'-emenda');
  junta(V8.chaoLonge,sh=>{Object.assign(sh.uniforms,V8.serraU,{uHor:V8.aerial.hor,uAk:V8.aerial.k});
    sh.vertexShader=ERGUE+'varying float vLf;\n'+troca(sh.vertexShader,'vWN=normal;','vWN=normal;vLf=serLift(position.xz);transformed.y+=vLf;');
    const det=V8.serraDet.replace('#include <color_fragment>','').replace(/\btR\b/g,'rD').replace(/\bnzS\b/g,'nz').replace(/texture2D\(t(Pele|Veio)(2?),(\w+)\)/g,(_,q,n,u)=>'texture(ar,vec3('+u+','+(16+(n?2:0)+(q==='Veio'?1:0))+'.0))');
    let f='uniform float serOk,uFecha,uFn,uAk;uniform vec3 uNv,uHor;varying float vLf;float emF=0.0;\n'+sh.fragmentShader;
    f=troca(f,'diffuseColor.rgb=col;',`diffuseColor.rgb=col;
      {float vDs=distance(vWP,cameraPosition);emF=serOk*smoothstep(150.0,380.0,vDs);
       if(emF>0.0){vec3 vWp=vWP+vec3(0.0,vLf,0.0),vWn=vWN;float vNeve=0.0,naI=1.0-smoothstep(0.0,0.55,texture2D(mk,w/17920.0+0.5).r);
        float cp=emF*naI*(1.0-pW*0.92);
        if(cp>0.0){/* cada malha de longe tem a sua regra: a de Salmoura (84) põe neve mais baixo, a do sudeste (84e) avermelha a terra */
         float dv=smoothstep(0.0,650.0,length(max(vec2(0.0),vec2(vWP.x-1087.0,215.0-vWP.z)))),mM=smoothstep(180.0,250.0,vWP.z)*smoothstep(1130.0,1040.0,vWP.x),mS=max(mM,(1.0-dv)*step(0.0,vWP.x)*step(0.0,vWP.z)),ny=max(0.05,vWN.y),al=mix(max(smoothstep(60.0,180.0,vWP.y),smoothstep(0.45,0.9,sqrt(1.0-ny*ny)/ny)),smoothstep(18.0,60.0,vWP.y),mM);vec3 v0=mix(vec3(0.088,0.084,0.050),vec3(0.108,0.110,0.114),al)*(0.72+n1*0.5);
         v0*=mix(vec3(1.0),vec3(1.55,0.92,0.68),smoothstep(700.0,1400.0,length(vWP.xz))*dv*smoothstep(-300.0,0.0,vWP.z)*step(0.0,vWP.x));
         v0=mix(v0,vec3(0.62,0.66,0.72),smoothstep(mix(150.0,118.0,mS),mix(250.0,196.0,mS),vWP.y+(n2-0.5)*80.0));
         diffuseColor.rgb=v0;${det}
         diffuseColor.rgb=mix(col,diffuseColor.rgb,cp);}}}`);
    /* a luz e o ar de longe, iguais aos da serra */
    f=troca(f,'normal=normalize((viewMatrix*vec4(normalize(tt*tN.x+bb*tN.y+wn*tN.z),0.0)).xyz);',`normal=normalize((viewMatrix*vec4(normalize(tt*tN.x+bb*tN.y+wn*tN.z),0.0)).xyz);
      if(emF>0.0){vec2 q=vWP.xz,pu=(q+1100.0)/2200.0,pv=(q-vec2(-1400.0,600.0))/2200.0;float k1=1.0-smoothstep(1040.0,1094.0,max(abs(q.x),abs(q.y))),k2=1.0-smoothstep(1040.0,1094.0,max(abs(q.x+300.0),abs(q.y-1700.0)));k1*=1.0-k2*smoothstep(1000.0,1060.0,length(q));
        float pk=max(k1,k2)*emF;if(pk>0.0){vec2 pe=mix(texture(ar,vec3(pv,18.0)).rg,texture(ar,vec3(pu,16.0)).rg,k1)*2.0-1.0;normal=normalize(mix(normal,(viewMatrix*vec4(pe.x,sqrt(max(0.02,1.0-dot(pe,pe))),pe.y,0.0)).xyz,pk));}}`);
    f=troca(f,'#include <opaque_fragment>',`#include <opaque_fragment>
      float dE=distance(vWP,cameraPosition),yE=vWP.y+vLf;{float af=1.0-exp(-max(dE-150.0,0.0)*uAk*0.35*mix(1.0,0.34,smoothstep(10.0,190.0,yE)));af*=mix(1.0,.80,smoothstep(40.0,220.0,yE));float pe=uFn*(1.0-smoothstep(12.0,95.0,yE));
       gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(uHor*mix(1.0,uFecha,smoothstep(10.0,125.0,yE)),uNv,pe),max(af,pe*smoothstep(230.0,340.0,dE)*0.94)*serOk);}`);
    f=troca(f,'#include <fog_fragment>','vec3 puroE=gl_FragColor.rgb;\n#include <fog_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,puroE,serOk*smoothstep(230.0,340.0,dE));');
    sh.fragmentShader=f;},'-emenda');
  /* céu fechado: a montanha não pode ser mais clara que a nuvem atrás dela; escurece com a altura, e o pé continua na cor da névoa */
  const _us=updateSky;updateSky=function(dt){_us(dt);const n=V8.nuvens;V8.serraU.uFecha.value=n?1-.50*n.cl.w*Math.min(1,n.cm.x*1.2):1;V8.serraU.uFn.value=V8.ss(.0085,.015,scene.fog.density);/* tempo virando: a névoa do pé da serra some junto com a do chão */};
}
