/* O LOGO VIVO DO TÍTULO (aprovado por Felipe em 24/12/2026; prévia em previas/introducao/logo-vivo.js).
   Os vídeos não trazem o logo: ele é desenhado por cima, na resolução da tela, do ferro frio ao incandescente e de volta. Forma, tempos e brasa são os aprovados. Sem WebGL, fica a imagem parada. */
window.LOGO=(()=>{const W=window,st=W.setTimeout.bind(W);
  const trabalho=()=>{
/* roda num processo à parte (worker): enquanto o jogo monta, a página trava por segundos e o logo tem de seguir junto com o vídeo */
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,FS=`#version 300 es
precision highp float;out vec4 o;uniform sampler2D F,V,E;uniform vec2 R,C,G;uniform float K,T,Q,A,L,B;/* tela; centro e escala do logo; tempo; calor; opacidade; quanto do lago; pancada */
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 q){return n(q)*.52+n(q*2.03+7.1)*.27+n(q*4.1+3.7)*.14+n(q*8.3+1.3)*.07;}
vec4 fe(vec2 u){return all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))?texture(F,u):vec4(0.);}
/* relevo por curva cúbica: a arte tem 1.010 px de letra e a tela pede 1.843; a ampliação simples borra */
vec4 cub(vec2 u){vec2 z=vec2(textureSize(F,0)),x=u*z-.5,f=fract(x);x=(floor(x)+.5)/z;vec2 d=1./z;vec4 a=vec4(0.);float w=0.;for(int j=-1;j<3;j++)for(int i=-1;i<3;i++){vec2 e=abs(vec2(i,j)-f);vec2 k=mix(((-.5*e+2.5)*e-4.)*e+2.,(1.5*e-2.5)*e*e+1.,step(e,vec2(1.)));float q=k.x*k.y;a+=textureLod(F,x+vec2(i,j)*d,0.)*q;w+=q;}return a/w;}
/* ferro frio como era em 23/12: o relevo do original na luz do céu que está atrás */
vec3 ferro(vec2 u,vec2 p,vec3 ceu,vec3 cena){vec3 c=cub(u).rgb;c=clamp(c+(c-textureLod(F,u,2.2).rgb)*.22,0.,1.);float claro=dot(ceu,vec3(.333)),l=dot(c,vec3(0.,.25,.77))*1.10;vec3 luz=ceu/max(.001,dot(ceu,vec3(.3,.59,.11))),baixo=cena/max(.001,dot(cena,vec3(.3,.59,.11)));
 float nuv=.80+.42*smoothstep(.25,.75,fb(vec2(p.x*.75-T*.085,p.y*.5+T*.02)));vec3 r=pow(l,.84)*(.92+.80*claro)*nuv*mix(vec3(1.03,1.,.95),mix(luz,baixo,smoothstep(.45,.85,u.y)*.6),.46);r+=ceu*.34*nuv*smoothstep(.5,.9,l);return mix(r,ceu,.05+.07*smoothstep(.3,.42,claro))*.74;}
float re(vec2 u){vec3 c=textureLod(F,u,1.).rgb;return dot(c,vec3(0.,.25,.77));}float ma(vec2 u,float l){return all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))?textureLod(V,u,l).r:0.;}
/* cor do aço pelo calor: cereja, laranja, amarelo, quase branco */
vec3 aco(float k){vec3 c=vec3(.10,.004,0.)*smoothstep(.16,.36,k);c=mix(c,vec3(.52,.030,.003),smoothstep(.30,.52,k));c=mix(c,vec3(1.25,.17,.012),smoothstep(.50,.74,k));c=mix(c,vec3(2.0,.44,.035),smoothstep(.72,.96,k));c=mix(c,vec3(3.2,1.30,.22),smoothstep(.96,1.22,k));c=mix(c,vec3(4.4,2.9,1.1),smoothstep(1.20,1.42,k));return c;}
vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 s=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),u=(s-C)/K/vec2(1.,.28846)+.5,p=vec2(u.x*3.467,u.y);vec2 sv=s/R;float m=ma(u,0.);
 /* longe das letras e sem brilho no ar não há o que calcular */float qh=smoothstep(.28,1.05,Q+B*.25);if(m<=.002&&qh<=0.){o=vec4(0.);return;}
 float vivo=.5+.5*sin(T*1.3+p.x*2.1+4.*n(vec2(p.x*.9,T*.2)));
 vec3 r=vec3(0.);float al=0.;
 if(m>.002){
 float q=fe(u).a>0.?clamp(((texture(F,u).r-texture(F,u).b)-.14)*1.5,0.,1.)*m:0.;
 /* calor em cada ponto: começa nas rachas e embaixo, sobe pelas letras, mancha como aço de forja */
 float man=fb(p*vec2(2.1,2.7)+vec2(0.,-T*.05)),loc=Q*1.28-.34*(1.-q)*(1.-Q*.75)-.40*(1.-u.y)*(1.-Q*.72)+(man-.5)*(.42+.26*Q)-.02;loc*=smoothstep(0.,.10,Q);
loc+=(.05*vivo+.30*q)*smoothstep(.1,.6,Q)+B*.16*(.4+.6*u.y);
  float l=re(u),e=.0016;vec2 gr=vec2(re(u+vec2(e,0.))-re(u-vec2(e,0.)),re(u+vec2(0.,e*3.467))-re(u-vec2(0.,e*3.467)));vec3 N=normalize(vec3(-gr*2.6,1.));
  /* ferro frio: o relevo do original. No preto, só a luz da forja; no lago, a luz do lago */
  vec3 forja=vec3(1.,.96,.92)*(.80+.25*N.y)+vec3(1.,.38,.10)*B*1.5*max(0.,.35+N.y);
  /* refração: cada letra puxa um pedaço do lago conforme a inclinação do ferro, com as cores levemente separadas */
  vec2 de=vec2(N.x*.26,N.y*.46),eo=vec2(sv.x,sv.y*.75+.12);vec3 env=vec3(textureLod(E,clamp(eo+de*.86,.01,.99),2.6).r,textureLod(E,clamp(eo+de,.01,.99),2.6).g,textureLod(E,clamp(eo+de*1.14,.01,.99),2.6).b);env=pow(env,vec3(2.2));vec3 am=textureLod(E,vec2(sv.x,.36),5.).rgb;am=pow(am,vec3(2.2));
  /* a água devolve luz tremida nas faces de baixo */
  vec3 ag2=pow(textureLod(E,vec2(clamp(sv.x+N.x*.1,.01,.99),.60),3.).rgb,vec3(2.2));float ca=pow(1.-abs(2.*fb(vec2(p.x*4.2+T*.13,p.y*2.6-T*.24))-1.),6.)+.6*pow(1.-abs(2.*fb(vec2(p.x*7.-T*.10,p.y*4.4-T*.31)+9.)-1.),7.);
  float baixo=smoothstep(-.10,.55,N.y+.35*(u.y-.35));
  vec3 ls=(am*2.4*(.55-.45*N.y)+env*vec3(5.6,6.4,7.4)*smoothstep(.10,.75,l)+env*env*26.*pow(l,2.)+ag2*vec3(4.2,5.6,6.2)*ca*baixo);
  vec2 d=(G-s)/R.y;float dg=length(d),tr=.82+.13*sin(T*9.1)+.05*sin(T*23.7);vec3 fg=vec3(1.,.36,.09)*tr*max(0.,.30+dot(N.xy,normalize(d))*1.5)*exp(-dg*2.6)*4.2;
  float cl=pow(l,1.55);vec3 metal=cl*mix(forja,ls+fg,L)*1.15;
  /* carepa: crosta escura que racha quando o aço esquenta */
  float cr=smoothstep(.50,.66,fb(p*vec2(9.,11.)+3.))*(1.-smoothstep(1.05,1.35,loc))*.72;float bri=.16+1.55*pow(l,1.35)+.50*q;vec3 em=aco(loc)*bri*(1.-cr);
  float borda=1.-smoothstep(.55,.98,ma(u,2.4));em*=1.-.45*borda;/* a borda esfria primeiro */
  /* o que o lago devolve continua por cima do brilho: céu frio nos chanfros de cima, fogueira do lado dela */
  float cima=smoothstep(.02,.45,-N.y),lum=smoothstep(.12,.75,l);r=metal*(1.-smoothstep(.45,1.05,loc)*.60)+em*(1.-L*.42*cima)+L*lum*(env*(.5+7.5*cima)+am*1.1*cima+fg*.50);
  /* no lago, o frio é o ferro de 23/12: céu, água e fogueira só tingem, sem manchar o relevo */
  vec3 ceuD=textureLod(E,vec2(clamp(sv.x+N.x*.10,.01,.99),.30),4.).rgb,cenD=textureLod(E,vec2(clamp(sv.x+N.x*.08,.01,.99),.62),4.).rgb;
  vec3 f23=ferro(u,p,ceuD,cenD)+(ag2*vec3(4.2,5.6,6.2)*ca*baixo*.40+fg*.30*lum)*smoothstep(.06,.4,l)+(env-am)*vec3(.9,1.,1.2)*cima*.30*lum;
  float qt=smoothstep(.10,.55,loc);r=ac(r*1.05);r=mix(r,max(vec3(0.),f23),L*(1.-qt));al=m;}
 /* clarão no ar e luz do logo na água */
 float b1=ma(u,4.2),b2=ma((u-.5)*.86+.5,6.4)+ma((u-.5)*.62+.5,7.2)*.6;vec3 ha=aco(.50+.30*Q)*(b1*.30+b2*.20)*qh*(1.-m)*(.86+.14*vivo);ha.g*=1.25;
 float ag=smoothstep(.575,.66,sv.y)*(1.-smoothstep(.76,.87,sv.y)),lx=exp(-pow((sv.x-C.x/R.x)*3.4,2.)),pe=(sv.y-.55)*3.,ond=ag*L<=0.?0.:smoothstep(.52,.86,n(vec2(sv.x*90./(.5+pe)+sin(T*.6+sv.y*60.)*.6,sv.y*520./(.6+pe)-T*1.1)));vec3 agua=vec3(1.,.34,.07)*ag*lx*(ond*.85+.12)*qh*L*.11;
 r=r*al+ha+agua*(1.-al);al=max(al,clamp(dot(ha,vec3(.62)),0.,.72));r+=(h(s+fract(T)*61.)-.5)*.006*step(.01,al);o=vec4(max(r,0.)*A,al*A);}`;
const metal=(cv,a,b)=>{const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false}),pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o);}gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const tx=[],poe=(i,n,c)=>{gl.activeTexture(gl.TEXTURE0+i);if(!tx[i]){tx[i]=gl.createTexture();gl.uniform1i(gl.getUniformLocation(pr,n),i);}gl.bindTexture(gl.TEXTURE_2D,tx[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);};
 const tela=(w,h,i,fundo)=>{const c=new OffscreenCanvas(w,h),g=c.getContext('2d');if(fundo){g.fillStyle='#000';g.fillRect(0,0,w,h);}g.imageSmoothingQuality='high';g.drawImage(i,0,0,w,h);return c;};poe(0,'F',tela(2288,660,a));poe(1,'V',tela(2288,660,b,1));const lago=new OffscreenCanvas(256,160),lg=lago.getContext('2d');lg.fillRect(0,0,256,160);poe(2,'E',lago);
 const U=n=>gl.getUniformLocation(pr,n);return{faixa(f){const w=cv.width,h=cv.height;gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);if(f){gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(f[0]*w,(1-f[3])*h,f[2]*w-f[0]*w,(f[3]-f[1])*h);}},ambiente(c){lg.drawImage(c,0,0,256,160);poe(2,'E',lago);},desenha({cx,cy,larg,t,calor,op=1,lago=0,golpe=0,fogo=[.795,.49]}){const w=cv.width,h=cv.height;gl.viewport(0,0,w,h);gl.uniform2f(U('R'),w,h);gl.uniform2f(U('C'),cx,cy);gl.uniform2f(U('G'),fogo[0]*w,fogo[1]*h);for(const[k,v]of Object.entries({K:larg,T:t,Q:calor,A:op,L:lago,B:golpe}))gl.uniform1f(U(k),v);gl.drawArrays(gl.TRIANGLES,0,3);}};}
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);},GO=[[8.4,.8],[10.8,1],[13.2,.9],[15.6,.75]],FIM=37.25,LACO=40;
/* cada martelada sobe um degrau; depois da última, arde uns segundos e esfria. Aos 34,8 s está frio */
const esfria=t=>t<19.2?1:Math.pow(Math.max(0,1-(t-19.2)/15.6),.7);
const calor=t=>esfria(t)*(.17*ss(8.4,8.9,t)+.15*ss(9.2,10.7,t)*.5+.19*ss(10.8,11.3,t)+.10*ss(11.4,13.1,t)+.16*ss(13.2,13.7,t)+.13*ss(13.8,15.5,t)+.13*ss(15.55,16.1,t));
let cv,M,tab,am,g,W,H,S={fase:''},fase='',op=0,relogio=0,ant=0,ultAm=-9,sai=0,tq=0,conta=0,pausas=[],ultQ=0;
const agora=()=>performance.timeOrigin+performance.now();
/* a luz do lago: 62 miniaturas, uma por segundo, dos 16 aos 77 s. A página aberta do disco não pode ler o vídeo */
const tira=(t,a)=>{const x=Math.min(61,Math.max(0,t-16)),i=Math.floor(x),f=x-i;for(const[k,o]of[[i,1],[Math.min(61,i+1),f]]){if(o<=0)continue;g.globalAlpha=a*o;g.drawImage(tab,(k%8)*64,(k>>3)*40,64,40,0,0,256,160);}};
const desenha=(t,T,o,la)=>{const sobe=ss(13.3,15.6,t),perto=.94+.06*Math.min(1,Math.max(0,(t-6.2)/7)),go=GO.reduce((s,[a,f])=>s+(t>=a?f*Math.exp(-(t-a)*3.4)*ss(a,a+.05,t):0),0),q=calor(t),lg=ss(13.2,15.6,t);
  if(lg>0&&Math.abs(T-ultAm)>.12){ultAm=T;tira(la==null?t:FIM+la,1);if(la>38.5)tira(FIM-(LACO-la),(la-38.5)/1.5);g.globalAlpha=1;M.ambiente(am);}
  /* frio e parado, só a faixa do nome precisa de conta */M.faixa(q<.02&&sobe===1?[0,.06,1,.36]:null);
  M.desenha({cx:W/2,cy:H*(.5-.29*sobe),larg:W*(.80*perto*(1-sobe)+.72*sobe),t:T,calor:q,op:o*ss(6.2,7.8,t),lago:lg,golpe:go});};
const passo=()=>{const n=performance.now(),E=S.fase,d=(agora()-S.em)/1000*S.taxa,ti=Math.min(FIM,S.t+d);if(E!==fase){if(E==='lago'&&fase==='intro'&&S.t<36){/* pulo: o nome se apaga onde está e volta frio no lugar dele */sai=.3;tq=S.t;op=0;}else if(E==='lago'&&fase!=='intro')op=S.parado?1:0;fase=E;ant=0;}
  if(!E||S.parado&&ant&&n-ant<1000||(E==='lago'||S.monta)&&n-ant<(S.monta&&E==='lago'?60:30)||E==='intro'&&ti<6.2)return;const dt=Math.min(.1,ant?(n-ant)/1000:0);ant=n;
  if(E==='intro'){relogio=ti;desenha(ti,ti,1,null);}else if(sai>0){sai-=dt;desenha(tq,tq,Math.max(0,sai/.3),null);}else{op=Math.min(1,op+dt/.7);relogio=S.parado?61.3:Math.max(FIM,relogio)+dt;if(relogio>3600)relogio=FIM;desenha(FIM+1,relogio,op,(S.la+d)%LACO);}
  conta++;if(ultQ&&n-ultQ>60&&pausas.length<30)pausas.push([+relogio.toFixed(1),Math.round(n-ultQ)]);ultQ=n;};
const gira=()=>{requestAnimationFrame(gira);passo();};
onmessage=e=>{const m=e.data;if(m.cv){try{cv=m.cv;tab=m.luz;am=new OffscreenCanvas(256,160);g=am.getContext('2d');W=cv.width;H=cv.height;M=metal(cv,m.brasa,m.branco);postMessage({ok:1});requestAnimationFrame(gira);}catch(x){postMessage({erro:String(x.message||x)});}return;}
  if(m.W){W=cv.width=m.W;H=cv.height=m.H;ant=0;ultAm=-9;return;}if(m.conta){postMessage({conta,pausas,fase,op,relogio,W,H});return;}S=m;};
};
  let tr=null,cv=null,viva=false,ult={fase:''};const espera=[];
  const blob=(k,t)=>{const s=atob(W.__INTRO[k]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);delete W.__INTRO[k];return new Blob([u],{type:t});};
  const foto=async(b,w,h,fundo)=>{const u=URL.createObjectURL(b),i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(fundo){g.fillStyle='#000';g.fillRect(0,0,w,h);}g.imageSmoothingQuality='high';g.drawImage(i,0,0,w,h);URL.revokeObjectURL(u);return createImageBitmap(c);};
  /* a tela do logo tem o tamanho do vídeo, com o mesmo corte (cover, 50% 20%) */
  const lugar=e=>{const k=Math.max(innerWidth/2560,innerHeight/1600),w=2560*k,h=1600*k,d=Math.min(devicePixelRatio,3840/w);e.style.width=w+'px';e.style.height=h+'px';e.style.left=(innerWidth-w)*.5+'px';e.style.top=(innerHeight-h)*.2+'px';return[Math.round(w*d),Math.round(h*d)];};
  const mede=()=>{if(!cv)return;const[a,b]=lugar(cv);if(viva)tr.postMessage({W:a,H:b});};
  /* sem placa de vídeo: o logo parado, no lugar do menu */
  const parado=b=>{const e=document.createElement('div'),i=new Image();e.className='lg';i.src=URL.createObjectURL(b);i.alt='Barathrum';i.style.cssText='position:absolute;left:14%;width:72%;top:'+(21-.72*1.6*.28846*50)+'%';e.style.opacity='0';e.append(i);if(cv)cv.replaceWith(e);cv=e;lugar(e);const mostra=()=>{const cg=document.querySelector('#cg');if(cg&&(cg.classList.contains('lago')||cg.classList.contains('fundo'))){e.style.opacity='1';return;}setTimeout(mostra,250);};mostra();console.warn('logo: parado escondido ate o lago/menu');};
  const L={estado:null,erro:null,
    async abre(quieto){const b=blob('logoBrasa','image/png');try{
      const[br,bc,luz]=await Promise.all([foto(b,2288,660),foto(blob('logoBranco','image/svg+xml'),2288,660,1),foto(blob('luz','image/jpeg'),512,320)]);cv=document.querySelector('#cg .lg');const[w,h]=lugar(cv);cv.width=w;cv.height=h;const o=cv.transferControlToOffscreen(),u=URL.createObjectURL(new Blob(['('+trabalho+')()'],{type:'text/javascript'}));tr=new Worker(u);
      await new Promise((ok,ruim)=>{tr.onmessage=e=>{const m=e.data;if(m.ok){viva=true;ok();}else if(m.erro)ruim(new Error(m.erro));else{L.estado=m;for(const f of espera.splice(0))f(m);}};tr.onerror=e=>ruim(new Error(e.message||'worker'));tr.postMessage({cv:o,brasa:br,branco:bc,luz},[o,br,bc,luz]);st(()=>ruim(new Error('demora')),30000);});URL.revokeObjectURL(u);tr.postMessage(ult);}
      catch(e){L.erro=e.message;console.warn('logo: '+e.message);viva=false;if(tr)tr.terminate();tr=null;parado(b);}W.addEventListener('resize',mede);},
    /* fase: intro ou lago; t e la: segundos dos vídeos; taxa: velocidade. Entre um aviso e outro o logo segue sozinho */
    diz(fase,t,la,taxa,parado){/* enquanto o jogo monta, 30 quadros por segundo: o vídeo tem 24 e a montagem precisa da máquina */ult={fase,t,la,taxa,parado,monta:!W.__carga||W.__carga.fase==='monta',em:performance.timeOrigin+performance.now()};if(viva)tr.postMessage(ult);},
    conta:()=>new Promise(r=>{if(!viva)return r(null);espera.push(r);tr.postMessage({conta:1});}),
    fecha(){W.removeEventListener('resize',mede);viva=false;if(tr)st(()=>{tr.terminate();tr=null;},1700);}};
  return L;})();
