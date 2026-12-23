/* ---------- A BRASA DO LOGO (título) ----------
   O logo aprovado (assets/telas/logo) desenhado numa tela própria: o ferro pega a luz do céu que está atrás dele e
   a brasa respira devagar nas rachas, com poucas fagulhas e um fio de fumaça. O recorte das letras é o logo branco
   em curvas (branco.svg, de ferramentas/logo/vetor.py), desenhado em 2288 px: a borda fica nítida em tela grande. O ferro do carregamento chega frio
   e a brasa acende nele de baixo para cima. As cores do lago foram medidas do vídeo (ferramentas/logo/cores.swift), porque a página
   aberta do disco não pode ler o vídeo. Só anda com o título na tela, a 30 quadros. Sem WebGL, fica a imagem parada. */
{
  /* a cada 2 s do laço: céu atrás do logo (r,g,b) e quadro inteiro (r,g,b), em sRGB */
  const CENAS=[[110,122,128,82,87,87],[110,122,128,83,88,88],[111,122,128,83,88,88],[111,122,128,82,88,87],[111,122,128,81,87,86],[111,122,128,80,86,85],[110,119,127,63,69,71],[111,120,127,64,69,71],[111,120,128,64,69,71],[112,121,129,64,70,71],[111,112,117,64,64,64],[111,102,104,65,57,54],[112,102,105,64,56,54],[112,103,106,64,56,54],[112,103,106,63,55,53],[111,103,106,62,55,53],[32,45,66,22,29,38],[31,45,67,21,29,38],[31,46,67,21,28,37],[31,46,67,20,28,37],[31,46,67,20,28,37],[31,46,68,20,28,36],[31,46,68,20,27,36],[52,60,66,49,56,58],[53,60,66,49,56,58],[97,102,105,72,76,77],[105,109,110,77,80,81],[105,109,110,77,81,81],[105,110,110,77,81,81],[106,112,113,79,83,83]];
  const LW=1144,LH=330,N=90;/* moldura do logo; fagulhas */
  const css=document.createElement('style');css.textContent=`#tt .nome canvas{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 .35vh 1.1vh rgba(0,0,0,.62))}#tt .nome.viva img{visibility:hidden}
  #tt .nome::before{background:radial-gradient(ellipse 50% 50% at 50% 50%,rgba(var(--ceu,6,5,7),.62),rgba(var(--ceu,6,5,7),.38) 46%,transparent)!important}
  #tt .nome.viva{opacity:0;transition:opacity .4s}#tt[data-t=titulo] .nome.viva{opacity:1}`;document.head.appendChild(css);
  const VS=`#version 300 es
  in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
  const RU=`float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 q){return n(q)*.55+n(q*2.03+7.1)*.29+n(q*4.1+3.7)*.16;}
  /* brasa: do carvão ao âmbar. Tende à cor da lamparina da torre, nunca ao laranja vivo; leva um pouco da luz do céu */
  vec3 brasa(float k,vec3 ceu){vec3 c=mix(vec3(.17,.030,.014),vec3(.78,.30,.095),smoothstep(.05,.55,k));c=mix(c,vec3(1.,.70,.36),smoothstep(.5,1.15,k));float l=dot(c,vec3(.3,.59,.11));return mix(mix(vec3(l),c,.88),c*(ceu/max(.001,dot(ceu,vec3(.3,.59,.11)))),.14);}`;
  const FS=`#version 300 es
  precision highp float;in vec2 v;out vec4 o;uniform sampler2D F,B,V;uniform float t,q;uniform vec3 ceu,cena;${RU}
  void main(){vec2 p=vec2(v.x*3.467,v.y);vec4 f=texture(F,v),b=texture(B,v);float m=texture(V,v).r;vec3 c=f.rgb;float qt=b.r;
    /* o que anda: um calor que sobe pelas letras em manchas largas, outro miúdo que cintila nas rachas */
    float L=fb(p*vec2(2.1,2.6)+vec2(t*.05,t*.16)),M=fb(p*vec2(9.,11.)+vec2(-t*.09,t*.42)),vida=smoothstep(.20,.70,L)*.72+.62+(M-.5)*.50;vida*=.93+.07*sin(t*.9+p.x*1.7);
    /* ferro: só o relevo do original, na luz de agora */
    float l=dot(c,vec3(.3,.59,.11));l=mix(l,l*.42,smoothstep(.05,.5,qt));vec3 luz=ceu/max(.001,max(ceu.r,max(ceu.g,ceu.b)));float br=.80+.55*dot(ceu,vec3(.333));
    vec3 tom=c/max(.02,dot(c,vec3(.3,.59,.11)));tom=mix(vec3(1.05,.99,.91),clamp(tom,.6,1.5),.35*(1.-smoothstep(.0,.25,qt)));vec3 ferro=pow(l,.80)*1.42*br*tom*mix(vec3(1.),luz,.24);ferro+=vec3(1.,.96,.90)*.12*smoothstep(.55,.9,l);
    /* acende de baixo para cima */
    float fr=(1.-v.y)*1.15+(fb(p*5.)-.5)*.55+.12*sin(p.x*2.3),a=q*2.1-.42,jaFoi=smoothstep(fr-.02,fr+.10,a),beira=smoothstep(.24,.0,abs(a-fr-.05))*step(.001,q)*step(q,.999);
    vec3 corpo=ferro;float k=qt*(vida*jaFoi+beira*.9);
    float cob=smoothstep(.03,.38,k);vec3 e=brasa(clamp(k*(.66+1.05*dot(c,vec3(.3,.59,.11))),0.,1.25),ceu);corpo=mix(corpo,e,cob);
    /* a luz da brasa na névoa em volta das letras */
    float hl=(b.g*.62+textureLod(B,v,4.).g*.80)*vida*jaFoi*(1.-m*.75);vec3 halo=brasa(.42,ceu)*hl*mix(.95,.50,smoothstep(.12,.42,dot(ceu,vec3(.333))));
    /* fumaça: um fio, da cor do céu, que nasce em cima das letras */
    float bx=smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x),on=fb(vec2(p.x*1.6,p.y*2.2+t*.30))-.5;vec2 s=vec2(p.x*4.6+on*2.6*(1.1-v.y),p.y*2.0+t*.34);
    float fu=smoothstep(.36,.86,fb(s)*.72+n(s*vec2(2.7,2.1)+vec2(3.,t*.3))*.28)*smoothstep(.0,.26,v.y)*smoothstep(.74,.36,v.y)*bx*smoothstep(.22,.62,n(vec2(p.x*1.7,t*.06)))*jaFoi*.72;
    vec3 cf=mix(ceu,cena,.2)*1.35+brasa(.35,ceu)*.10;
    float A=m*1.;vec3 R=corpo*m;R+=halo;R=R*(1.-fu*.5)+cf*fu*(1.-m*.6);A=A+fu*(1.-A)+dot(halo,vec3(.2));o=vec4(R,clamp(A,0.,1.));}`;
  /* fagulhas: sobem do metal quente, vergam no ar e morrem antes da beira */
  const VP=`#version 300 es
  in vec4 a;/* x,y da racha; semente; vida */uniform float t,dp,q;out float k;${RU}
  void main(){float d=a.w,ph=t/d+a.z*17.,c=floor(ph),u=fract(ph),r=h(vec2(a.z*91.,c)),r2=h(vec2(c,a.z*57.));vec2 p=a.xy;p.y-=u*(.34+.50*r)*(1.+.25*u);p.x+=(.012+.030*r2)*u*(r>.5?1.:-.45)+.006*sin(u*9.+r*20.)*u;
    float viva=step(.25,r2)*smoothstep(.75,1.,q);k=viva*smoothstep(0.,.06,u)*pow(1.-u,.9)*(.72+.28*sin(t*(11.+r*9.)+r*40.))*smoothstep(0.,.10,p.y);gl_PointSize=(4.2+6.4*r*r*(1.-u*.5))*dp;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}`;
  const FP=`#version 300 es
  precision highp float;in float k;out vec4 o;uniform vec3 ceu;${RU}
  void main(){float r=length(gl_PointCoord-.5)*2.,z=smoothstep(1.,.15,r)*k;o=vec4(brasa(.45+.75*k*(1.-r*.5),ceu)*z*1.8,z*.55);}`;
  const carrega=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src=u;});const tela=(w=LW,h=LH)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})];};
  const B=V8.brasa={custo:0,fixo:null};const VW=LW*2,VH=LH*2;let gl,cv,U1,U2,P1,P2,va1,va2,q=0,t=0,ant=0,on=false;
  const monta=async()=>{const h1=document.querySelector('#tt .nome');if(!h1||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const[br,bc]=await Promise.all([carrega(V8_TELAS.logoBrasa),carrega(V8_TELAS.logoBranco)]);
    const[cv2,xv]=tela(VW,VH);xv.fillRect(0,0,VW,VH);xv.drawImage(bc,0,0,VW,VH);const[c1,x1]=tela(),[c2,x2]=tela(),[c3,x3]=tela();x1.drawImage(br,0,0);x2.drawImage(bc,0,0,LW,LH);const D=x1.getImageData(0,0,LW,LH),d=D.data,m=x2.getImageData(0,0,LW,LH).data,Q=x3.createImageData(LW,LH),z=Q.data,fonte=[];
    for(let i=0;i<d.length;i+=4){const a=m[i+3],k=Math.min(1,Math.max(0,((d[i]-d[i+2])/255-.14)*1.5))*(a/255);d[i+3]=255;z[i]=z[i+1]=k*255;z[i+3]=255;if(k>.55&&(i/4)%29===0)fonte.push([(i/4%LW)/LW,(i/4/LW|0)/LH]);}
    x1.putImageData(D,0,0);x3.putImageData(Q,0,0);
    /* r: brasa nítida; g: brasa espalhada, para o clarão */const[c4,x4]=tela();x4.filter='blur(9px)';x4.drawImage(c3,0,0);const E=x4.getImageData(0,0,LW,LH).data;for(let i=0;i<z.length;i+=4)z[i+1]=E[i];x3.putImageData(Q,0,0);
    cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return;
    const prog=(v,f)=>{const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error('brasa: '+gl.getShaderInfoLog(o));gl.attachShader(p,o);}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('brasa: '+gl.getProgramInfoLog(p));return p;};
    P1=prog(VS,FS);P2=prog(VP,FP);const u=(p,...L)=>Object.fromEntries(L.map(n=>[n,gl.getUniformLocation(p,n)]));U1=u(P1,'F','B','V','t','q','ceu','cena');U2=u(P2,'t','q','dp','ceu');
    const vao=(p,n,k,a)=>{const o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,0,0);return o;};
    va1=vao(P1,'p',2,[-1,-1,1,-1,-1,1,1,1]);const pt=[];for(let i=0;i<N;i++){const f=fonte[(i+.5)/N*fonte.length|0]||[.5,.6],s=(i*.61803)%1;pt.push(f[0],f[1],s,2.6+2.8*((s*7.3)%1));}va2=vao(P2,'a',4,pt);
    [c1,c3,cv2].forEach((c,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);});
    cv.addEventListener('webglcontextlost',()=>{h1.classList.remove('viva');cv.remove();on=false;gl=null;});B.quadro=(a,b)=>{B.fixo=a;q=B.q=b;desenha(h1);};/* custo com a placa incluída, em ms */B.mede=(k=60)=>{const p=new Uint8Array(4),f=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);desenha(h1);f();const a=performance.now();for(let i=0;i<k;i++){desenha(h1);f();}return(performance.now()-a)/k;};h1.appendChild(cv);desenha(h1);h1.classList.add('viva');on=true;ant=performance.now();requestAnimationFrame(anda);};
  /* cor do céu na hora do vídeo, em 0–1; sem vídeo vale a foto, que é o primeiro quadro */
  const cor=()=>{const v=document.querySelector('#cg video'),x=(v&&v.currentTime||0)/2,i=Math.floor(x)%CENAS.length,j=(i+1)%CENAS.length,f=x%1;return CENAS[i].map((a,k)=>(a+(CENAS[j][k]-a)*f)/255);};
  const desenha=h1=>{const w=Math.min(1720,Math.round(cv.clientWidth*devicePixelRatio)||LW),h=Math.round(w*LH/LW);if(cv.width!==w){cv.width=w;cv.height=h;}const c=cor(),T=B.fixo??t;gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);gl.useProgram(P1);gl.bindVertexArray(va1);gl.uniform1i(U1.F,0);gl.uniform1i(U1.B,1);gl.uniform1i(U1.V,2);gl.uniform1f(U1.t,T);gl.uniform1f(U1.q,q);gl.uniform3f(U1.ceu,c[0],c[1],c[2]);gl.uniform3f(U1.cena,c[3],c[4],c[5]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(P2);gl.bindVertexArray(va2);gl.uniform1f(U2.t,T);gl.uniform1f(U2.q,q);gl.uniform1f(U2.dp,w/LW);gl.uniform3f(U2.ceu,c[0],c[1],c[2]);gl.drawArrays(gl.POINTS,0,N);
    /* a sombra de trás é o próprio céu, mais escuro */h1.style.setProperty('--ceu',[0,1,2].map(k=>Math.round(c[k]*255*.20)).join());};
  function anda(){if(!on)return;const n=performance.now(),b=document.body.classList;if(started){on=false;/* começou o jogo: solta a placa */const x=gl&&gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();return;}requestAnimationFrame(anda);
    const vis=b.contains('v8tit')&&!b.contains('v8cria')&&document.getElementById('tt').dataset.t==='titulo'&&!document.hidden;if(!vis){ant=n;return;}if(n-ant<30)return;const dt=Math.min(.1,(n-ant)/1000);ant=n;const calmo=b.contains('v8cal');if(!calmo)t+=dt;q=calmo?1:Math.min(1,q+dt/3.6);if(B.q!=null)q=B.q;
    desenha(cv.parentNode);B.custo+=(performance.now()-n-B.custo)*.05;}
  if(!__carga.direto)__carga.fim.push(()=>monta().catch(e=>console.warn('brasa',e)));
}
