/* ---------- V8.89zv — A PASSAGEM QUE MOSTRA UM ITEM ----------
   Às vezes, em vez da cidade, a passagem mostra uma coisa que saiu dela: a peça no centro, o nome no topo, de quem foi embaixo.
   A peça é a do próprio jogo, fotografada grande na hora. */
{
  const DE={Aldermere:['w:mangual','w:espadaLonga','w:machadoLenhador','a:placaEnferrujada','w:foiceGuerra','p:mascara'],Ferrugal:['w:espadaArmar','w:maca','w:besta','w:marteloGuerra','w:machado','w:casteloMachado','a:peitoral','a:talas','p:elmoF','p:anFerreiro'],Aurelia:['w:estilete','w:estrela','w:macaGuerra','w:alabarda','w:bispoEspada','a:bandas','a:armaduraBispo','a:couroBatido','p:anGuarda'],Derradeira:['w:badalo','w:pa','a:vigilia','a:malhaSineiro','p:diLuto','p:peCinza','p:sininho','p:anCoveiro'],Ukhumar:['w:sabre','w:khopesh','a:linotorax','p:peSal','p:diRainha','w:arcoComposto'],Salmoura:['w:arpao','p:anParteira','a:escamas','p:anRemo','w:partasana'],Hrafnvik:['w:machadoDanes','w:bicoCorvo','a:lamelar','a:mantoNeve','p:anNoiva','w:montanhaLanca','p:anVerdugo'],'Vila do Nevoeiro':['w:bordao','g:palida','a:cacador','w:arcoLongo','p:peCulpa'],'A província':['w:glaive','w:dragaoGarra','a:couroRef','a:placa','a:meiaArmadura','a:completa','p:celada','p:grevasPlaca','p:manopPlaca','w:tocha']};
  const PS=document.getElementById('pas'),E=V8.estudio,css=document.createElement('style');css.textContent=`
  #pas .peca{display:none}#pas.item .foto{filter:brightness(.10) saturate(.4) blur(6px)}#pas.item .som{background:radial-gradient(ellipse at 50% 46%,rgba(70,56,40,.42),rgba(6,5,5,.90) 62%)}
  #pas.item .peca{display:block;position:absolute;left:50%;top:47%;height:52vh;width:52vh;transform:translate(-50%,-50%);object-fit:contain;filter:drop-shadow(0 2.4vh 2.6vh rgba(0,0,0,.85))}
  #pas.item h1{left:0;right:0;top:7.5vh;text-align:center;font-size:5.6vh}
  #pas.item h2,#pas.item.hist h2{left:50%;top:auto;bottom:11vh;transform:translateX(-50%);width:min(62vw,104vh);text-align:center;font:400 2.35vh/1.5 Alegreya,serif;border-top:0;padding-top:0}
  #pas.item .segue{left:0;right:0;text-align:center;bottom:5vh}
  #pas.item.cena .peca{height:58vh;width:min(76vw,82vh);object-fit:cover;filter:contrast(1.06);-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 52%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 52%,transparent 100%)}
  #pas .fx,#pas .lm{display:none}#pas.item .fx{display:block;position:absolute;left:50%;bottom:6.6vh;transform:translateX(-50%);width:min(74vw,130vh);text-align:center;font:400 1.75vh/1.4 Alegreya Sans,sans-serif;letter-spacing:.03em;color:#9c8f76}#pas.item .fx b{font-weight:400;color:#cbbd9d}
  #pas.item:not(.cena) h2{bottom:12.5vh}#pas.item .segue{bottom:2.6vh}
  #pas.item canvas{left:2.4vw;right:auto;bottom:2.4vh;height:21vh}#pas.item .embl{left:3.4vw;right:auto!important}#pas.item .lz{left:-14vw;right:auto;bottom:-20vh;opacity:.55}#pas.item .lm{display:none;/* o emblema do canto já é a marca */position:absolute;left:calc(3.4vw + 8.6vh);bottom:4.6vh;height:8vh;opacity:.62}
  #v8penaM{margin-top:5vh;max-width:min(70vw,96vh);text-align:center;font:400 19px/1.5 Alegreya,serif;color:#a99b80}`;document.head.appendChild(css);
  const fx=document.createElement('div');fx.className='fx';PS.appendChild(fx);const lm=new Image();lm.className='lm';lm.alt='';PS.appendChild(lm);const im=new Image();im.className='peca';im.alt='';PS.insertBefore(im,PS.querySelector('h1'));
  const FO={};const texto=k=>{const[a,b]=k.split(':');return a==='w'?WEAPONS[b]&&[WEAPONS[b].name,WEAPONS[b].desc]:a==='a'?ARMORS[b]&&[ARMORS[b].name,ARMORS[b].desc]:a==='p'?V8.PECAS[b]&&[V8.PECAS[b][0],V8.PECAS[b][9]]:V8.ITENS[k]&&[V8.ITENS[k][1],V8.ITENS[k][7]];};
  /* a linha miúda: raridade, peso, o que faz e o preço, lidos da mesma ficha da mochila */
  const linha=k=>{try{const c=k.split(':'),rr=c[0]==='w'?WEAPONS[c[1]].rarity:c[0]==='a'?ARMORS[c[1]].rarity:c[0]==='p'?V8.PECAS[c[1]][6]:'',h=V8.ficha({k,nome:texto(k)[0],n:1,cat:'',est:'',key:k,rar:RARITY[rr]?rr:'comum'}),pega=n=>{const m=h.match(new RegExp('<dt>'+n+'</dt><dd>(.*?)</dd>'));return m?m[1].replace(/<[^>]*>.*?<\/[^>]*>/g,'').replace(/<[^>]+>/g,'').trim():'';},[a,b]=k.split(':'),r=(a==='w'?WEAPONS[b]:a==='a'?ARMORS[b]:null),q=k==='g:palida'?'raro':r?r.rarity||'comum':a==='p'?V8.PECAS[b][6]:'comum';return[(RARITY[q]||RARITY.comum).name,pega('Peso'),pega('Faz'),pega('Preço')].filter(Boolean).map((t,i)=>i===0?'<b>'+t+'</b>':t).join(' &nbsp;·&nbsp; ');}catch(e){console.warn('ficha da carta',k,e);return'';}};
  const imagem=k=>V8.iconeDe&&V8.iconeDe(k)||FO[k]||(E&&E.FAB[k]?FO[k]=E.fotografa(k,900):'');const mostravel=k=>!!texto(k)&&!!(V8.iconeDe&&V8.iconeDe(k)||E&&E.FAB[k]);
  /* ---- as outras cartas: criatura, pena e guerra. Uma história por vez, e nenhuma volta antes de todas passarem ---- */
  const FT=V8_TELAS.fotos||{},S7=V8.seteDegraus;
  const CRIA=[['vazio','Os Vazios do Charco','Três homens ficaram na lama segurando a passagem para que os outros corressem. Ninguém voltou para dizer que podiam soltar. Eles ainda seguram.'],
    ['cacador','O Caçador','Ele não persegue. Escolhe onde você vai pisar amanhã e espera lá. Os laços são de tripa, porque corda faz barulho. Quem achou um, passou por três.'],
    ['guardas','O Escudeiro e o Lanceiro','Aprenderam a lutar presos pela cintura com um metro de corda. A corda foi tirada há anos. Nenhum dos dois se afasta mais do que ela.'],
    ['brutamontes','O Brutamontes','Foi vendido como boi de carga aos nove anos, com recibo. Guarda o recibo dobrado na bota. Cobra passagem porque um dia quer comprar de volta o que está escrito nele.']];
  const GUER=[['w:alabarda','A Guerra das Medidas','Aurelia e Ferrugal brigaram dois invernos pelo tamanho de um arrátel. Morreram setecentos. No acordo, cada cidade ficou com o seu, e o trigo dos mortos foi vendido pelos dois.'],
    ['w:lanca','O Cerco dos Afilhados','Hrafnvik pôs na primeira fila os filhos de quem lhe devia. Do outro lado estavam os padrinhos. Durou uma tarde. As lanças foram devolvidas às famílias, limpas, com a conta do conserto.'],
    ['w:besta','A Guerra que Ninguém Declarou','Salmoura fechou o sal. Ukhumar fechou os poços. Passaram um ano inteiro sem um golpe, e enterraram mais gente do que em qualquer batalha. As duas cidades chamam aquele ano de paz.'],
    ['w:pa','A Trégua dos Coveiros','No terceiro mês, os coveiros dos dois lados pararam de cavar. Os capitães ofereceram o dobro. Eles pediram que os capitães segurassem os pés. A guerra acabou naquela semana.']];
  let mem={};try{mem=JSON.parse(localStorage.getItem('barathrum-cartas')||'{}')||{};}catch(e){}
  /* saco de sorteio guardado entre sessões */
  const tira=(nome,L)=>{let m=Array.isArray(mem[nome])?mem[nome].filter(k=>L.includes(k)):[];if(!m.length){m=L.slice();for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]];}if(m.length>1&&m[m.length-1]===mem[nome+'u'])m.reverse();}const k=m.pop();mem[nome]=m;mem[nome+'u']=k;return k;};
  const guarda=()=>{try{localStorage.setItem('barathrum-cartas',JSON.stringify(mem));}catch(e){}};
  const ORDEM=['item','cidade','item','pena','item','cidade','item','criatura','item','guerra'];
  const carta=(tipo,nome)=>{if(tipo==='item'){const L=(DE[nome]||DE['A província']).filter(mostravel);if(!L.length)return null;const k=tira('i:'+(DE[nome]?nome:'A província'),L);return{k,t:texto(k)};}
    if(tipo==='guerra'){const L=GUER.map(g=>g[0]).filter(mostravel);if(!L.length)return null;const g=GUER.find(q=>q[0]===tira('g',L));return{k:g[0],t:[g[1],g[2]]};}
    if(tipo==='criatura'){const L=CRIA.map(c=>c[0]).filter(k=>FT['carta-'+k]);if(!L.length)return null;const c=CRIA.find(q=>q[0]===tira('c',L));return{f:FT['carta-'+c[0]],t:[c[1],c[2]]};}
    if(tipo==='pena'&&S7){const L=S7.L.filter(P=>P.pena&&FT['carta-p-'+P.id]).map(P=>P.id);if(!L.length)return null;const P=S7.de[tira('p',L)];return{f:FT['carta-p-'+P.id],t:[P.nome,P.pena]};}return null;};
  /* a leitura pede o texto antes: aqui só se troca o que ela mostra */
  const _l=V8.lePassagem;V8.lePassagem=function(nome){PS.classList.remove('item','cena');_l.apply(this,arguments);if(!nome)return;const q=mem.n=((mem.n|0)+1)%ORDEM.length,forca=V8.cargaItem.forca;let c=null;try{for(let i=0;i<ORDEM.length&&!c;i++){const tp=forca||ORDEM[(q+i)%ORDEM.length];if(tp==='cidade')break;c=carta(tp,nome);if(forca)break;}if(c){im.src=c.f||imagem(c.k);fx.innerHTML=c.k&&c.t[0]===texto(c.k)[0]?linha(c.k):'';if(!lm.src){const m=document.querySelector('#tt .marca');if(m&&m.src)lm.src=m.src;}}}catch(e){console.warn('carta',e);c=null;}
    guarda();if(!c)return;PS.classList.add('item','hist');PS.classList.toggle('cena',!!c.f);PS.querySelector('h1').textContent=c.t[0];PS.querySelector('h2').textContent=c.t[1];};
  /* a morte também conta uma história, a da pena mais perto de onde se caiu */
  const sub=document.querySelector('#death .sub');if(sub&&S7&&S7.L.length){const h=document.createElement('div');h.id='v8penaM';sub.after(h);const _d=die;die=function(){const p=player.pos,na=player.zone==='vila';_d.apply(this,arguments);let P=null,m=1e9;if(na)for(const q of S7.L)if(q.pena){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<m&&q.id!==mem.mu){m=d;P=q;}}if(!P){const L=S7.L.filter(q=>q.pena&&q.id!==mem.mu);P=L[Math.random()*L.length|0];}if(P){mem.mu=P.id;guarda();h.textContent=P.nome+'. '+P.pena;}};}
  V8.cargaItem={DE,FO,linha,mostravel};
}
