/* ---------- CICLO DE 90 MINUTOS: O CÉU (SkyDomeShader) E A RÉGUA DO TEMPO ----------
   O domo continua sendo um só (o de 10-luz, com as nuvens do 89x e a noite do 89zj por cima).
   Aqui entra o começo do shader, antes das nuvens:
   - gradiente de três pontos: horizonte, meio e zênite (top/mid/hor), como antes;
   - Rayleigh barato: o céu claro fica um pouco mais claro de lado para o sol e no horizonte;
   - Mie barato (fase de Schlick, g ≈ 0,72): o halo para a frente do sol;
   - faixa do sol no horizonte (glow), na cor da fase: dourada à tarde, laranja queimado no poente,
     magenta baixo na hora azul, rosa-lavanda na hora azul da manhã. Ela segue o sol de verdade mesmo
     abaixo do horizonte, e é ela que faz o "pico" do poente (o jogo não tem bloom, de propósito: COR.md);
   - disco do sol com borda macia e borda do disco mais escura. As nuvens do 89x passam na frente dele.
     O disco chapado antigo (sunMesh) some. A lua continua sendo a do 89zj, com fase.
   Custo: umas 25 contas por pixel do céu, sem textura nova, sem malha nova, sem passo novo. */
{
  const C=V8.ciclo;
  const dome=skyGroup.userData.dome,U=dome&&dome.material.uniforms;
  if(C&&C.ativo&&U){
    U.solDir={value:C.estado.solDir};U.glowCol={value:C.estado.glow};U.discoCol={value:new THREE.Color()};U.discoK={value:0};U.cobK={value:0};
    const de='vec3 c=mix(hor,mid,smoothstep(-0.02,0.26,h));c=mix(c,top,smoothstep(0.20,0.75,h));';
    const fs=dome.material.fragmentShader;
    if(fs.includes(de)){
      dome.material.fragmentShader='uniform vec3 solDir,glowCol,discoCol;uniform float discoK,cobK;\n'+
`vec3 v8CeuDomo(vec3 d,float h,vec3 hor,vec3 mid,vec3 top){
  vec3 c=mix(hor,mid,smoothstep(-0.02,0.26,h));c=mix(c,top,smoothstep(0.20,0.75,h));
  float mu=dot(d,solDir),acima=smoothstep(-0.30,-0.02,solDir.y),dia=smoothstep(-0.02,0.30,solDir.y);
  float hz=1.0-smoothstep(0.0,0.42,max(h,0.0));
  /* Rayleigh: fase (1+mu²) e o horizonte do lado do sol mais claro, só com o sol em cima */
  c*=1.0+(0.75*(1.0+mu*mu)-1.0)*0.10*dia;
  /* Mie (Schlick): halo para a frente do sol */
  float k=0.72,q=1.0-k*mu,mie=(1.0-k*k)/(12.566*q*q);
  /* faixa do horizonte no rumo do sol: larga quando ele está baixo */
  vec2 a=normalize(d.xz+vec2(1e-4)),b=normalize(solDir.xz+vec2(1e-4));float ru=max(dot(a,b),0.0);
  float faixa=hz*(0.12+0.88*ru*ru*ru)*(1.0-0.55*dia);
  c+=glowCol*(faixa*(1.25+1.1*(1.0-dia))+min(mie,2.0)*0.30*(0.35+0.65*hz))*acima*(1.0-cobK*0.85);
  /* disco: borda macia, centro mais claro */
  float r=acos(clamp(mu,-1.0,1.0))*57.2958;
  float disco=(1.0-smoothstep(1.75,2.15,r))*(0.62+0.38*sqrt(max(0.0,1.0-r*r/4.6)));
  c+=discoCol*disco*discoK*smoothstep(-0.03,0.01,h);
  return c;
}
`+fs.replace(de,'vec3 c=v8CeuDomo(d,h,hor,mid,top);');
      dome.material.needsUpdate=true;V8.ceuDomo=true;
    }else{console.warn('ciclo: o começo do céu mudou, o domo novo não entrou');V8.ceuDomo=false;}

    /* a cada quadro, depois da luz (10-luz), do ar (12-ar) e das nuvens (89x) */
    const _us=updateSky;updateSky=function(dt){_us(dt);if(player.zone!=='vila'){U.discoK.value=0;return;}
      const ck=V8.ss(.35,1,V8.cover||0),el=C.elev,dia=V8.ss(-2.5,.5,el);
      U.cobK.value=ck;
      /* o disco é da cor da luz do sol (sem a nuvem), mais quente e mais fraco perto do horizonte */
      U.discoCol.value.copy(V8.S.dir).multiplyScalar(1.4+2.6*V8.ss(0,30,el));
      U.discoK.value=dia*(1-ck*.9)*(1-(V8.nuvens?V8.nuvens.cl.w*.9:0));
      sunMesh.visible=false;sunHalo.visible=false;
      /* o ar (12-ar) sobe a exposição para a noite assim que a luz do dia cai; no poente e no começo da hora azul
         o céu ainda tem cor própria, e a subida inteira lavava o laranja em creme. Corta até 45% nessa janela; noite fechada fica igual */
      renderer.toneMappingExposure*=1-.45*V8.ss(-11,-3,el)*V8.ss(6,0,el);};
  }

  /* ---- régua do tempo: F8. Para testar as transições sem esperar 90 minutos ---- */
  if(C&&C.ativo){
    const el=document.createElement('div');el.id='reguaCiclo';
    el.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:70;display:none;'+
      'background:rgba(10,8,6,.82);color:#d8cdb2;border:1px solid rgba(190,170,140,.4);padding:8px 12px;'+
      'font:12px/1.5 Georgia,serif;min-width:420px;user-select:none';
    el.innerHTML='<div style="display:flex;justify-content:space-between;gap:12px"><b id="rcFase"></b><span id="rcHora"></span></div>'+
      '<input id="rcT" type="range" min="0" max="1" step="0.0005" style="width:100%;margin:6px 0">'+
      '<div id="rcVel" style="display:flex;gap:6px;flex-wrap:wrap"></div>';
    document.body.appendChild(el);
    for(const ev of['pointerdown','mousedown','wheel','keydown'])el.addEventListener(ev,e=>e.stopPropagation());
    const $=id=>el.querySelector('#'+id),rT=$('rcT'),rF=$('rcFase'),rH=$('rcHora'),rV=$('rcVel');
    const VEL=[[0,'parado'],[1,'1×'],[60,'60× (90 s)'],[300,'300×'],[1200,'1200×']],bts=[];
    for(const[v,n]of VEL){const b=document.createElement('button');b.textContent=n;
      b.style.cssText='background:#2a2218;color:#d8cdb2;border:1px solid #6b5a44;padding:2px 8px;font:12px Georgia,serif;cursor:pointer';
      b.onclick=()=>{C.setTimeScale(v);marca();};rV.appendChild(b);bts.push([v,b]);}
    const marca=()=>{for(const[v,b]of bts)b.style.background=C.timeScale===v?'#6b4a26':'#2a2218';};
    let arrasta=false;rT.addEventListener('input',()=>{arrasta=true;C.setTimeNormalized(+rT.value);});rT.addEventListener('change',()=>{arrasta=false;});
    let on=false,T=0;
    addEventListener('keydown',e=>{if(e.code!=='F8')return;e.preventDefault();on=!on;el.style.display=on?'block':'none';marca();});
    const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);if(!on||(T-=dt)>0)return;T=.15;
      if(!arrasta)rT.value=C.getTimeNormalized().toFixed(4);
      const f=C.fase,rest=Math.max(0,(f.t1-C.t)/Math.max(C.timeScale,1e-6));
      rF.textContent=f.nome+' · sol '+C.elev.toFixed(1)+'°'+(C.luzes>.5?' · luzes acesas':'');
      rH.textContent=formatClock()+(C.timeScale>0?' · próxima fase em '+(rest>=60?Math.round(rest/60)+' min':Math.round(rest)+' s'):'');};

    /* console (crase): ciclo, ciclo 60, ciclo t 0.4, ciclo fase poente */
    setTimeout(()=>{const K=V8.console;if(!K||!K.C)return;
      K.C.ciclo={g:'mundo',d:'ciclo de 90 min: velocidade, ponto do ciclo (0-1) ou fase',u:'ciclo [vel] | ciclo t <0-1> | ciclo fase <nome>',
        op:()=>['t','fase',...C.fases.map(f=>f.id)],
        f:a=>{if(a[0]==='t'&&a[1]!==undefined)C.setTimeNormalized(+a[1]);else if(a[0]==='fase'){if(!C.setPhase(a.slice(1).join(' ')))K.diz('Fases: '+C.fases.map(f=>f.id).join(', '),'e');}
          else if(a[0]!==undefined&&isFinite(+a[0]))C.setTimeScale(+a[0]);
          K.diz(C.fase.nome+' · '+formatClock()+' · ponto '+C.getTimeNormalized().toFixed(3)+' · velocidade '+C.timeScale+'×');}};},0);
    {const q=new URLSearchParams(location.search);if(q.has('cicloT'))setTimeout(()=>C.setTimeNormalized(+q.get('cicloT')),400);}
  }
}
