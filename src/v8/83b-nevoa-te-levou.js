/* ---------- A NÉVOA TE LEVOU ----------
   Pedido de Felipe, 31/12/2026: a tela tinha texto demais. Agora é uma frase só, com letra que se junta da fumaça e se
   desfaz nela, enquanto a névoa fecha a vista até o preto. Sem dica, sem história, sem botão.
   Depois da frase o personagem acorda sozinho; qualquer tecla, clique ou botão adianta.
   Som: só gravações que o jogo já tinha (ventodeserto, ventoNeve, ventoFresta e sussurro, CC0, docs/CREDITOS.md),
   lentas e abafadas. Nada sintetizado.
   Tempos em segundos: preto de 0,1 a 2,6; a letra se junta de 0,7 a 2,4; fica; desfaz a partir de 4,4 e leva 2,2. */
{
  const T={preto:[.1,2.6],junta:[.7,2.4],desfaz:4.4,leva:2.2,adianta:1.2,escuro:.45,abre:1.5},COR='#d9584a';
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v);};
  const D=document.getElementById('death'),letra=D.querySelector('.logo'),FRASE=letra.textContent.trim().toLocaleUpperCase('pt-BR');/* Cinzel em caixa alta: escolha de Felipe, 31/12 */
  const css=document.createElement('style');css.textContent=`
  body #death{background:none!important;transition:none;pointer-events:none}
  body #death .logo{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);font-size:1px!important}
  #v8nevoa{position:fixed;inset:0;z-index:70;display:none;cursor:none;touch-action:none}
  #v8nevoa canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
  #v8nevoa p{position:absolute;inset:0;margin:0;display:flex;align-items:center;justify-content:center;text-align:center;font:600 min(11vh,7.4vw)/1.1 Cinzel,serif;letter-spacing:.06em;text-indent:.06em;color:${COR}}`;
  document.head.appendChild(css);
  const veu=document.createElement('div');veu.id='v8nevoa';veu.setAttribute('aria-hidden','true');document.body.appendChild(veu);

  /* ---- o desenho ---- */
  const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS=`precision highp float;
uniform vec2 R;uniform float t,K,J,F,Z;uniform vec4 B;uniform vec3 C;uniform sampler2D M,N;
vec4 n4(vec2 p){return texture2D(N,p);}
float ruido(vec2 p){return n4(p*.13).r*.62+n4(p*.31+.37).g*.38;}
vec3 mascara(vec2 p){vec2 c=(p-B.xy)/B.zw+.5;return(c.x<=0.||c.y<=0.||c.x>=1.||c.y>=1.)?vec3(0.):texture2D(M,c).rgb;}
void main(){
  vec2 px=gl_FragCoord.xy,u=(px-B.xy)/H;vec2 s=px/R;
  /* a névoa fecha pelas beiradas, em línguas, e só depois o meio */
  vec2 w=vec2(px.x,px.y)/R.y;vec2 dv=n4(w*.22+vec2(t*.011,-t*.007)).rg-.5;
  float nv=ruido(w*2.1+dv*1.6+vec2(t*.05,-t*.035));
  float beira=clamp(length((s-.5)*vec2(1.05,1.25))*1.5,0.,1.);
  float a=Z*smoothstep(0.,1.,clamp(K*2.35-(1.-beira)*.62-nv*.73,0.,1.));
  vec3 fundo=vec3(.30,.30,.29)*(.25+nv)*pow(1.-K,1.25)*a;
  /* a letra: cada pedaço se solta na sua hora; o que se solta sobe e se enrosca */
  float txt=0.;vec3 cor=vec3(0.);
  if(abs(u.x)<B.z/H*.5+.3&&u.y>-1.5&&u.y<2.6){
    float solta=max(1.-J,F),m=ruido(u*.62+4.)*.72+.28*clamp(.5+u.x*H/B.z,0.,1.);
    float l=clamp(solta*1.62-.80*m,0.,1.);l*=mix(1.,l,.35);
    /* segue a corrente para trás e soma o caminho: é o que estica a letra em fio de fumaça, e não em borracha */
    vec2 q=u;float lado=F>0.?1.:-1.,fio=0.,nuv=0.;vec3 c0=mascara(B.xy+(u+(n4(u*.31+vec2(t*.02,-t*.05)).rg-.5)*.035)*H);
    for(int i=0;i<10;i++){float e=float(i);vec2 v=(n4(q*.13+vec2(t*.008,-t*.030)).rg-.5)*2.6+(n4(q*.33+vec2(-t*.019,-t*.058)).ba-.5)*1.3;
      q-=(v*vec2(1.,.7)+vec2(.18,1.45)*lado)*l*.15;vec3 c=mascara(B.xy+q*H);fio+=c.g*(1.-e*.055);nuv+=c.b;}
    fio*=.132;nuv*=.1;
    float d=mix(c0.r,mix(fio,nuv*1.25,smoothstep(.40,1.,l)),smoothstep(.0,.30,l));
    float grao=ruido(mix(u,q,.55)*vec2(2.6,1.15)+vec2(t*.04,-t*.22));
    d*=mix(1.,smoothstep(.20+l*.32,.60+l*.36,grao+.06),smoothstep(.06,.45,l));
    d*=1.+.7*smoothstep(.1,.5,l);d*=1.-smoothstep(.62,1.,l);
    /* mesmo parada, a letra solta um fio de fumaça */
    vec2 h=u;float f=0.;for(int i=0;i<6;i++){vec2 v=(n4(h*.21+vec2(t*.012,-t*.045)).rg-.5)*2.4;h-=(v*vec2(.8,.35)+vec2(.10,.62))*.13;f+=mascara(B.xy+h*H).g*(1.-float(i)*.13);}
    f*=.24*smoothstep(.36,.70,ruido(h*1.7+vec2(t*.05,-t*.26)))*J*(1.-smoothstep(0.,.5,F));
    vec3 brasa=C,cinza=vec3(.72,.68,.62);
    cor=mix(brasa,cinza,smoothstep(.04,.50,l));
    float halo=c0.b*.15*(1.-l),r=1.-clamp(d,0.,1.);d=clamp(d,0.,1.);cor=(cor*d+vec3(.62,.50,.45)*f*r+brasa*.55*halo*r)/max(d+(f+halo)*r,.0001);txt=clamp(d+(f+halo)*r,0.,1.);
  }
  gl_FragColor=vec4(fundo*(1.-txt)+cor*txt,a*(1.-txt)+txt);
}`.replace(/\bH\b/g,'B2');
  /* ruído que se repete sem emenda, quatro campos, feito uma vez */
  const campo=()=>{const S=256,o=new Uint8Array(S*S*4),s=new Float32Array(S*S);let sem=7;const al=()=>(sem=(sem*16807)%2147483647)/2147483647;
    for(let c=0;c<4;c++){s.fill(0);let pe=1,lo=9,hi=-9;for(let n=4;n<=128;n*=2,pe*=.55){const g=new Float32Array(n*n).map(al),e=n/S;
        for(let y=0;y<S;y++){const v=y*e,j=v|0,b=v-j,fy=b*b*(3-2*b),j1=(j+1)%n;for(let x=0;x<S;x++){const q=x*e,i=q|0,a=q-i,fx=a*a*(3-2*a),i1=(i+1)%n,A=g[j*n+i],B=g[j1*n+i];s[y*S+x]+=pe*((A+(g[j*n+i1]-A)*fx)*(1-fy)+(B+(g[j1*n+i1]-B)*fx)*fy);}}}
      for(const v of s){if(v<lo)lo=v;if(v>hi)hi=v;}for(let i=0;i<s.length;i++)o[i*4+c]=clamp((s[i]-lo)/(hi-lo))*255;}
    return[S,o];};
  /* uma letra de fumaça. A da morte (com a névoa que fecha a vista) e a da fogueira, em cor de osso e sem névoa,
     saem do mesmo desenho: frase, cor da letra inteira, névoa ligada ou não, tempos e o lugar onde pinta */
  const cria=({frase,cor=[.851,.345,.290],nevoa=1,T,veu})=>{let G=null,falhou=false;
    const monta=()=>{const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!gl)throw new Error('sem WebGL');
      const pr=gl.createProgram();for(const[tp,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS.replace('uniform vec2 R;','uniform vec2 R;uniform float B2;')]]){const h=gl.createShader(tp);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h)||'shader');gl.attachShader(pr,h);}
      gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr)||'programa');gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
      const U={};for(const n of['R','B2','t','K','J','F','B','M','N'])U[n]=gl.getUniformLocation(pr,n);gl.uniform3f(gl.getUniformLocation(pr,'C'),...cor);gl.uniform1f(gl.getUniformLocation(pr,'Z'),nevoa);
      const tex=(un,rep)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+un);gl.bindTexture(gl.TEXTURE_2D,x);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,rep],[gl.TEXTURE_WRAP_T,rep]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x;};
      tex(1,gl.REPEAT);const[S,o]=campo();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,o);gl.uniform1i(U.N,1);tex(0,gl.CLAMP_TO_EDGE);gl.uniform1i(U.M,0);
      cv.addEventListener('webglcontextlost',()=>{cv.remove();if(G&&G.cv===cv)G=null;});veu.replaceChildren(cv);return{cv,gl,U,w:0,h:0};};
    /* a frase em três nitidezes: letra, bafo e nuvem, uma por canal */
    const escreve=()=>{const{cv,gl,U}=G,W=innerWidth,Hh=innerHeight,k=Math.min(devicePixelRatio||1,1.5,2200/W);G.w=W;G.h=Hh;cv.width=Math.round(W*k);cv.height=Math.round(Hh*k);
      const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),fonte=q=>{g.font='600 '+q+'px Cinzel,serif';g.letterSpacing=(q*.06).toFixed(2)+'px';};fonte(100);const larg=g.measureText(frase).width/100,q=Math.min(Hh*.11,W*.86/larg)*k,fumo=q*1.136/* a fumaça segue o tamanho aprovado, que era o da letra anterior */,pad=fumo*1.2;
      c.width=Math.ceil(larg*q+pad*2);c.height=Math.ceil(q*1.2+pad*2);const X=c.width/2+q*.03,Y=c.height/2+q*.35/* meio da maiúscula */,o=new Uint8Array(c.width*c.height*4);
      [0,.10,.34].forEach((b,i)=>{g.fillStyle='#000';g.shadowColor='transparent';g.fillRect(0,0,c.width,c.height);fonte(q);g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#fff';
        if(b){/* só a sombra entra no quadro: borrão que todo navegador tem */g.shadowColor='#fff';g.shadowBlur=fumo*b;g.shadowOffsetX=c.width*2;g.fillText(frase,X-c.width*2,Y);if(i===2)g.fillText(frase,X-c.width*2,Y);g.shadowOffsetX=0;g.shadowBlur=0;}else g.fillText(frase,X,Y);
        const d=g.getImageData(0,0,c.width,c.height).data;for(let p=0;p<d.length;p+=4)o[p+i]=d[p];});
      gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,c.width,c.height,0,gl.RGBA,gl.UNSIGNED_BYTE,o);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.B2,fumo);gl.uniform4f(U.B,cv.width/2,cv.height/2,c.width,c.height);};
    /* t: tempo da morte; sai: quando a letra começou a se desfazer; leva: em quanto tempo; claro: 0 a 1, a vista voltando */
    const pinta=(t,sai=T.desfaz,leva=T.leva,claro=0)=>{const K=nevoa?Math.max(clamp((t-T.preto[0])/(T.preto[1]-T.preto[0])),t>=sai?ss(sai,sai+leva*.5,t):0)*(1-claro):0,J=clamp((t-T.junta[0])/(T.junta[1]-T.junta[0])),F=clamp((t-sai)/leva),calmo=document.body.classList.contains('v8cal');
      if(!falhou&&!calmo)try{if(!G)G=monta();if(G.w!==innerWidth||G.h!==innerHeight)escreve();const{gl,U}=G;veu.style.background='none';gl.uniform1f(U.t,t);gl.uniform1f(U.K,K);gl.uniform1f(U.J,F>=1?0:J);gl.uniform1f(U.F,F);gl.drawArrays(gl.TRIANGLES,0,3);return;}
        catch(e){falhou=true;console.warn('névoa: '+e.message);}
      /* sem placa ou com movimento reduzido: a mesma frase, só aparecendo e sumindo */
      G=null;let p=veu.querySelector('p');if(!p){p=document.createElement('p');p.textContent=frase;veu.replaceChildren(p);}veu.style.background='rgba(0,0,0,'+K.toFixed(3)+')';const o=J*(1-F);p.style.opacity=o.toFixed(3);p.style.filter=calmo||o>.99?'none':'blur('+((1-o)*.16).toFixed(3)+'em)';};
    return{pinta,refaz(){if(G)G.w=0;},get modo(){return falhou?'simples':G?'fumaça':'parado';}};};
  const L=cria({frase:FRASE,T,veu}),pinta=L.pinta;
  V8.letraDeFumaca=cria;

  /* ---- o som ---- [gravação, altura, volume, corte de agudo no começo e no auge, atraso, lado, entrada] */
  const CAMA=[['ventodeserto',.62,1.3,260,700,0,-.25,1.6],['ventoNeve',.58,.95,480,1700,.3,.35,2.2],['ventoFresta',.66,1.05,420,1500,.2,-.4,1.2],['sussurro',.56,.20,1000,2600,1.3,.45,1.4]];
  let calar=0;
  const sopra=()=>{if(typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready)return{cala(){}};const ac=audioCtx,t0=ac.currentTime,sai=ac.createGain(),vivos=[];let fim=false;sai.bus='tela';sai.gain.value=(settings.volume??1)*.8;sai.connect(ac.destination);
    let eco=null;try{const e=V8.ecoDe&&V8.ecoDe();if(e){eco=ac.createGain();eco.gain.value=.55*(settings.volume??1);eco.connect(e);}}catch(e){}
    const poe=(n,r,v,c0,c1,at,lado,entra)=>{const k=realAudio.buffers[n+'1']?n+'1':n,b=realAudio.buffers[k];if(!b)return;const toca=()=>{const real=V8.abreSom?V8.abreSom(b):b;if(!real||fim)return;
        const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null,ini=Math.max(ac.currentTime,t0+at),trim=V8.trimLeito&&V8.medSom?V8.trimLeito(k):1;
        s.buffer=real;s.playbackRate.value=r;f.type='lowpass';f.Q.value=.5;f.frequency.setValueAtTime(c0,ini);f.frequency.linearRampToValueAtTime(c1,ini+2.8);f.frequency.linearRampToValueAtTime(c0*.8,ini+7.5);
        g.gain.setValueAtTime(0,ini);g.gain.linearRampToValueAtTime(v*trim,ini+entra);s.connect(f);f.connect(g);if(p){p.pan.value=lado;g.connect(p);p.connect(sai);if(eco)p.connect(eco);}else{g.connect(sai);if(eco)g.connect(eco);}
        s.start(ini,real.duration>40?5+Math.random()*(real.duration-30):0);vivos.push(s);};
      if(b.fechada&&V8.abreSom&&!V8.abreSom(b)){if(b.abre)b.abre.then(toca);}else toca();};
    for(const c of CAMA)poe(...c);
    return{cala(dur){if(fim)return;fim=true;const t=ac.currentTime;for(const g of[sai,eco])if(g){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,dur/3.2);}setTimeout(()=>{for(const s of vivos)try{s.stop();}catch(e){}sai.disconnect();if(eco)eco.disconnect();},dur*1000+900);}};};
  /* o mundo recua enquanto a névoa toca, e volta com a vista */
  const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if(calar>0&&ambMaster)ambMaster.gain.value*=1-.9*calar;};

  /* ---- a morte ---- */
  let corre=null;
  V8.morte=function(volta){if(corre)corre.fim();const t0=performance.now();let sai=T.desfaz,leva=T.leva,acordou=0,vivo=true,som={cala(){}},pad=true;try{som=sopra();}catch(e){console.warn('som da névoa: '+e.message);}
    const agora=()=>(performance.now()-t0)/1000,adianta=()=>{const t=agora();if(t>=T.adianta&&t<sai&&leva===T.leva){/* a frase sempre chega a se ler */sai=Math.min(sai,Math.max(t,T.junta[1]+.2));leva=1.1;}};
    const tecla=e=>{if(acordou||e.metaKey||e.ctrlKey||e.altKey||/^(Shift|Control|Alt|Meta|F\d)/.test(e.code))return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)adianta();},toque=e=>{if(acordou)return;e.preventDefault();e.stopImmediatePropagation();adianta();};
    const fim=()=>{if(!vivo)return;vivo=false;corre=null;calar=0;clearInterval(iv);removeEventListener('keydown',tecla,true);removeEventListener('pointerdown',toque,true);veu.style.display='none';};
    const acorda=()=>{acordou=agora();som.cala(T.escuro+T.abre);veu.style.pointerEvents='none';volta();};
    const quadro=()=>{if(!vivo)return;const t=agora();if(!acordou&&t>=sai+leva+.1)acorda();
      const claro=acordou?clamp((t-acordou-T.escuro)/T.abre):0;calar=acordou?1-claro:ss(0,1.6,t);if(claro>=1)return fim();pinta(t,sai,leva,claro);};
    const laco=()=>{quadro();if(vivo)requestAnimationFrame(laco);};
    /* o relógio de reserva acorda o jogador mesmo que a janela pare de desenhar */
    const iv=setInterval(()=>{const g=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean),b=!!(g&&g.buttons.some(q=>q&&q.pressed));if(b&&!pad)adianta();pad=b;if(!acordou&&agora()>=sai+leva+1)quadro();},60);
    addEventListener('keydown',tecla,true);addEventListener('pointerdown',toque,true);corre={fim};veu.style.pointerEvents='auto';veu.style.display='block';laco();};
  V8.nevoaLevou={T,CAMA,pinta,sopra,veu,FRASE,get modo(){return L.modo;}};
  if(document.fonts&&document.fonts.load)document.fonts.load('600 40px Cinzel',FRASE).then(()=>L.refaz()).catch(()=>{});
}
