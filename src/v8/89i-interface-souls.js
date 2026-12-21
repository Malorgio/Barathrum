/* ---------- INTERFACE SOULS ----------
   Barras finas no topo esquerdo, estado embaixo, slots em losango no canto
   inferior esquerdo (arma, escudo, munição, consumível do cinto) e almas
   com cobres no inferior direito. Como a tela aprovada pelo Felipe. */
{
  const st=document.createElement('style');
  st.textContent=`
  #v8hud .orbe,#v8cinto{display:none!important}
  #soulsHud{position:fixed;inset:0;z-index:6;pointer-events:none;font:400 15px/1.25 Alegreya,serif;color:#e6ddc9;text-shadow:0 1px 3px #000,0 0 8px #000;opacity:0;transition:opacity .35s}
  body.playing #soulsHud{opacity:1}body.v8pag #soulsHud{opacity:0}
  #soulsHud .barras{position:absolute;left:22px;top:20px}
  #soulsHud .barra{height:9px;margin-bottom:3px;background:rgba(10,8,6,.72);border:1px solid rgba(0,0,0,.85);box-shadow:inset 0 0 0 1px rgba(210,195,160,.18),0 1px 4px rgba(0,0,0,.6)}
  #soulsHud .barra i{display:block;height:100%;transform-origin:0 50%}
  #soulsHud .vida{width:280px}#soulsHud .vida i{background:linear-gradient(#d84a3a,#8e1f16)}
  #soulsHud .folego{width:260px;height:7px}#soulsHud .folego i{background:linear-gradient(#7fae5a,#3f6428)}
  #soulsHud .postura{width:250px;height:6px}#soulsHud .postura i{background:linear-gradient(#c9a45c,#7a5a2c)}
  #soulsHud .estado{margin-top:14px;font-size:15px;color:#d8cfb8}
  #soulsHud .slots{position:absolute;left:26px;bottom:26px;width:190px;height:190px}
  #soulsHud .slot{position:absolute;width:64px;height:64px;background:rgba(12,10,8,.62);border:1px solid rgba(190,170,135,.45);box-shadow:inset 0 0 18px rgba(0,0,0,.75),0 2px 6px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-size:26px;color:#e8dfca}
  #soulsHud .slot small{position:absolute;right:5px;bottom:3px;font-size:14px}
  #soulsHud .slot b{position:absolute;left:-7px;top:-9px;font:400 12px Alegreya Sans,sans-serif;background:rgba(10,8,6,.8);padding:1px 4px;border:1px solid rgba(190,170,135,.35)}
  #soulsHud .sArma{left:63px;top:0}#soulsHud .sEscudo{left:0;top:63px}
  #soulsHud .sMunicao{left:126px;top:63px}#soulsHud .sItem{left:63px;top:126px}
  #soulsHud .rotulo{position:absolute;left:210px;bottom:44px;white-space:nowrap}
  #soulsHud .rotulo .item{font-size:19px}#soulsHud .rotulo .tecla{opacity:.85;font-size:14px}
  #soulsHud .almas{position:absolute;right:26px;bottom:26px;text-align:right;background:rgba(10,8,6,.55);padding:8px 16px 8px 34px}
  #soulsHud .almas .n{font-size:30px;line-height:1}#soulsHud .almas .c{font-size:14px;opacity:.9}
  #soulsHud .ponto{position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:50%;background:rgba(240,232,214,.9);box-shadow:0 0 6px #000;opacity:0}
  `;
  document.head.appendChild(st);
  const hud=document.createElement('div');hud.id='soulsHud';
  hud.innerHTML='<div class="barras"><div class="barra vida"><i></i></div><div class="barra folego"><i></i></div><div class="barra postura"><i></i></div><div class="estado"></div></div>'+
    '<div class="slots"><div class="slot sArma"><b>R</b><span></span></div><div class="slot sEscudo"><b>G</b><span></span></div><div class="slot sMunicao"><b>Y</b><span></span><small></small></div><div class="slot sItem"><b>Q</b><span></span><small></small></div></div>'+
    '<div class="rotulo"><div class="arma"></div><div class="item"></div><div class="tecla"></div></div>'+
    '<div class="almas"><div class="n"></div><div class="c"></div></div><div class="ponto"></div>';
  document.body.appendChild(hud);
  const q=s=>hud.querySelector(s);
  const ICONE={espada:'🗡',adaga:'🗡',machado:'🪓',arco:'🏹',besta:'🏹',lanca:'🔱',martelo:'🔨',maca:'🔨',bordao:'🪵'};
  setInterval(()=>{
    if(typeof player==='undefined'||!started)return;
    q('.vida i').style.transform='scaleX('+Math.max(0,player.hp/player.maxHp)+')';
    q('.folego i').style.transform='scaleX('+Math.max(0,player.st/player.maxSt)+')';
    q('.postura i').style.transform='scaleX('+Math.max(0,1-(player.pain||0)/100)+')';
    const est=[];if(player.wet>40)est.push('molhado');if(player.cold>60)est.push('gelando');
    if(player.bleed>0)est.push('sangrando');if(player.hunger<25)est.push('faminto');
    if(player.thirst<25)est.push('com sede');if(V8.agachado)est.push('furtivo');
    q('.estado').textContent=est.join(' · ');
    const w=WEAPONS[player.weapon]||{};
    q('.sArma span').textContent=ICONE[player.weapon]||'🗡';
    q('.sEscudo span').textContent='🛡';
    q('.sMunicao span').textContent='◆';
    q('.sMunicao small').textContent=w.ammo?(player[w.ammo]||0):'';
    const c=V8.cinto&&V8.cinto[V8.cintoI||0];
    q('.sItem span').textContent='✚';
    q('.sItem small').textContent=c?c.n():'';
    q('.rotulo .arma').textContent=(w.name||player.weapon)+' · '+(player.shieldName||'Escudo pequeno');
    q('.rotulo .item').textContent=c?(typeof c.nome==='function'?c.nome():c.nome):'';
    if(V8.tecla){const T=V8.tecla,cur=k=>{const t=T(k)||'';return t.length>6?t.replace(/^Seta /,'').replace(/^Clique do meio$/,'M3').slice(0,6):t.replace(/^Seta /,'');};q('.sArma b').textContent=cur('arma');q('.sEscudo b').textContent=cur('escudo');q('.sMunicao b').textContent=cur('municao');q('.sItem b').textContent=cur('usar');}
    q('.rotulo .tecla').textContent=V8.tecla?V8.tecla('usar')+' usa · 1-4 cinto · '+V8.tecla('travar')+' trava a mira':'Q usa · 1-4 cinto · F trava a mira';
    q('.almas .n').textContent=player.souls||0;
    q('.almas .c').textContent=(player.coins||0)+' cobres';
    q('.ponto').style.opacity=(lockTarget||WEAPONS[player.weapon].type==='ranged')?1:0;
  },120);
  /* cinto direto nas teclas 1-4 */
  addEventListener('keydown',e=>{
    if(!started||player.dead||!V8.cinto)return;
    const n=+e.code.replace('Digit','');
    if(n>=1&&n<=4&&V8.cinto[n-1]){V8.cintoI=n-1;const c=V8.cinto[n-1];
      if(c.n()>0&&!(V8.fazendo&&V8.fazendo()))c.usa();else flashPrompt('Sem item no cinto.');}
  },true);
}
