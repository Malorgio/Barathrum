/* Barathrum-novo (app de teste, branch Muse): o app real traz a pasta dados
   inteira (388 arquivos, 457 MB); o novo só tinha 7 arquivos e baixava o
   resto sob demanda, um por um, durante o jogo — e um download que falhava
   ficava cacheado como falha para o resto da sessão, então ícone e pacote
   que falharam uma vez nunca voltavam e o jogo repetia o pedido sem parar.
   Aqui: pré-busca priorizada ao abrir (hud, ícones de item, plantas, vídeos,
   pacotes do menor para o maior), no máximo 6 downloads ao mesmo tempo,
   retry com espera crescente, timeout, tamanho conferido e troca atômica.
   Pedido do jogo fura a fila. Save intocado: cache fica em userData/dados. */
const path=require('path'),fs=require('fs'),https=require('https'),{pathToFileURL}=require('url');
let electron=null;try{electron=require('electron');}catch(e){}
const MANIFESTO=[["hud/exausto.jpg", 7310], ["hud/quebrado.jpg", 7486], ["hud/calor.jpg", 8917], ["hud/sangue.jpg", 10600], ["hud/furtivo.jpg", 10743], ["hud/sede.jpg", 12189], ["hud/envenenado.jpg", 12422], ["hud/vida.jpg", 12555], ["hud/doente.jpg", 13697], ["hud/fome.jpg", 13745], ["hud/lume.jpg", 13954], ["hud/molhado.jpg", 14277], ["hud/frio.jpg", 15716], ["hud/imundo.jpg", 16176], ["hud/montaria.jpg", 28705], ["hud/saco.png", 124299], ["itens/k_con_sutura.png", 32734], ["itens/w_lanca.png", 36865], ["itens/w_arco.png", 39469], ["itens/w_misericordia.png", 43259], ["itens/w_punhal.png", 46457], ["itens/w_gladio.png", 48268], ["itens/w_falcione.png", 48397], ["itens/w_picareta.png", 49480], ["itens/w_espadaQuebrada.png", 50214], ["itens/w_casteloMachado.png", 51687], ["itens/w_arcoLongo.png", 52549], ["itens/w_foiceGuerra.png", 53559], ["itens/w_voulge.png", 54503], ["itens/w_seax.png", 55460], ["itens/k_div_flautaOsso.png", 55539], ["itens/w_bispoEspada.png", 55638], ["itens/w_bordao.png", 56706], ["itens/w_espadaArmar.png", 57437], ["itens/w_facao.png", 57460], ["itens/w_espadaLonga.png", 57623], ["itens/w_arpao.png", 58275], ["itens/w_montanhaLanca.png", 58391], ["itens/w_pa.png", 60442], ["itens/k_vida_car3.png", 60565], ["itens/w_arcoComposto.png", 60663], ["itens/w_estilete.png", 66127], ["itens/w_clava.png", 68825], ["itens/w_glaive.png", 70575], ["itens/k_div_anzolLinha.png", 71071], ["itens/w_alabarda.png", 72350], ["itens/w_machadinha.png", 75458], ["itens/w_khopesh.png", 76494], ["itens/w_maca.png", 76750], ["itens/k_div_chaveFerro.png", 77274], ["itens/w_partasana.png", 77817], ["itens/p_peCinza.png", 77903], ["itens/g_osso.png", 77916], ["itens/w_bestaLeve.png", 78797], ["itens/w_bicoCorvo.png", 78877], ["itens/p_peCulpa.png", 79881], ["itens/k_st_galho.png", 80354], ["itens/p_anNoiva.png", 81462], ["itens/w_machado.png", 81831], ["itens/w_tochaArma.png", 81923], ["itens/k_div_tesoura.png", 85063], ["itens/k_st_martelo.png", 85880], ["itens/k_st_antCova.png", 86926], ["itens/m_arrows.png", 87719], ["itens/w_funda.png", 87879], ["itens/k_div_sinoMao.png", 88841], ["itens/k_prep_isca.png", 90226], ["itens/w_sabre.png", 91789], ["itens/g_pena.png", 92152], ["itens/k_vida_san4.png", 92879], ["itens/w_marteloGuerra.png", 93333], ["itens/w_macaGuerra.png", 94063], ["itens/k_div_gazuas.png", 94562], ["itens/k_sec_fechaCedo.png", 94669], ["itens/w_machadoDanes.png", 95192], ["itens/k_sec_palida.png", 95390], ["itens/w_dragaoGarra.png", 96552], ["itens/w_badalo.png", 96681], ["itens/w_machadoLenhador.png", 97610], ["itens/w_estrela.png", 99165], ["itens/k_prep_veneno.png", 100414], ["itens/k_div_rosarioMadeira.png", 100648], ["itens/a_couroBatido.png", 101270], ["itens/k_st_antLamina.png", 101440], ["itens/k_div_marfim.png", 102335], ["itens/k_prep_vela.png", 102627], ["itens/k_st_elixir.png", 103923], ["itens/a_linotorax.png", 104823], ["itens/k_st_antFera.png", 105124], ["itens/p_diPeregrino.png", 106159], ["itens/k_con_carvao.png", 106377], ["itens/k_prep_infCova.png", 106771], ["itens/g_palida.png", 107141], ["itens/k_prep_palida.png", 107141], ["itens/k_con_velaCera.png", 108223], ["itens/k_con_felNegro.png", 109086], ["itens/p_peSal.png", 109096], ["itens/k_div_incenso.png", 109119], ["itens/k_prep_chaAmarga.png", 109211], ["itens/w_besta.png", 110828], ["itens/k_div_alaudeDesafinado.png", 111556], ["itens/k_con_peixeSalg.png", 111771], ["itens/k_con_lanterna.png", 111956], ["itens/k_con_oleoCar.png", 112643], ["itens/p_sininho.png", 113332], ["itens/k_con_hidromel.png", 113776], ["itens/k_con_aguard.png", 113970], ["itens/k_con_tochaPinho.png", 115774], ["itens/k_con_pregos.png", 116534], ["itens/a_malhaSineiro.png", 116992], ["itens/g_presa.png", 117233], ["itens/k_prep_chaCedo.png", 118637], ["itens/k_vida_car4.png", 119059], ["itens/w_mangual.png", 119540], ["itens/m_bolts.png", 119679], ["itens/k_div_salvoconduto.png", 120005], ["itens/k_div_barraFerro.png", 120289], ["itens/k_con_oleo.png", 120313], ["itens/k_vida_ama2.png", 121557], ["itens/k_prep_panoVerde.png", 121845], ["itens/k_div_prataFalsa.png", 122810], ["itens/k_div_relicario.png", 122939], ["itens/k_prep_raizMoida.png", 124119], ["itens/k_st_tonFrio.png", 124188], ["itens/k_uni_chave.png", 124206], ["itens/p_anMula.png", 124987], ["itens/p_bracFerro.png", 126296], ["itens/a_lamelar.png", 126562], ["itens/a_vigilia.png", 126793], ["itens/k_con_tala.png", 126944], ["itens/k_con_velaSebo.png", 127213], ["itens/p_capuz.png", 127713], ["itens/k_div_tabua.png", 130458], ["itens/k_div_ossoGrandeDemais.png", 130713], ["itens/k_con_vinhoAur.png", 130985], ["itens/a_bandas.png", 131243], ["itens/a_cacador.png", 131446], ["itens/a_couroRef.png", 131531], ["itens/k_vida_san5.png", 131719], ["itens/k_sec_amarga.png", 132278], ["itens/k_carneAssada.png", 132515], ["itens/g_fechaCedo.png", 132935], ["itens/k_sec_orelhaFria.png", 134270], ["itens/k_st_sabao.png", 134661], ["itens/g_lenha.png", 135073], ["itens/k_div_velaVotiva.png", 135090], ["itens/k_vida_san1.png", 135647], ["itens/a_completa.png", 135920], ["itens/k_vida_ama3.png", 136419], ["itens/k_con_amolar.png", 136425], ["itens/k_prep_caldoSalsa.png", 136700], ["itens/a_malha.png", 137042], ["itens/a_armaduraBispo.png", 137102], ["itens/p_veu.png", 137110], ["itens/a_placa.png", 137156], ["itens/k_esc_porta.png", 137258], ["itens/k_sec_melDeSino.png", 137926], ["itens/k_con_isqueiro.png", 138248], ["itens/k_esc_torre.png", 138853], ["itens/g_sal.png", 139681], ["itens/k_sec_orelhaViuva.png", 140004], ["itens/k_con_curMel.png", 141545], ["itens/a_escamas.png", 142106], ["itens/k_div_fragmentoNaoAquece.png", 142169], ["itens/g_orelhaFria.png", 142326], ["itens/p_botasViagem.png", 144060], ["itens/p_cintoB.png", 145345], ["itens/g_sinoPartido.png", 147116], ["itens/k_con_lenhaMolhada.png", 147325], ["itens/k_con_carneSeca.png", 147346], ["itens/k_sec_brancaDeCova.png", 147352], ["itens/c_water.png", 147985], ["itens/g_orelhaViuva.png", 148225], ["itens/k_armadilha.png", 148355], ["itens/k_con_venenoRato.png", 148445], ["itens/k_carne.png", 150450], ["itens/k_st_retalho.png", 150865], ["itens/p_nasal.png", 151213], ["itens/a_mantoNeve.png", 151705], ["itens/p_coifa.png", 151712], ["itens/k_con_cola.png", 151749], ["itens/p_botasMato.png", 152351], ["itens/p_botasPesc.png", 152645], ["itens/g_amarga.png", 153207], ["itens/p_elmoF.png", 153498], ["itens/k_sec_raizFerro.png", 153514], ["itens/k_con_lamparina.png", 154149], ["itens/p_anParteira.png", 154418], ["itens/k_div_pergaminhoBranco.png", 154626], ["itens/k_div_espelhoBronze.png", 154723], ["itens/p_luvasCouro.png", 155413], ["itens/a_trapos.png", 155676], ["itens/k_sec_resina.png", 156438], ["itens/k_con_linha.png", 156455], ["itens/p_grevasPlaca.png", 156959], ["itens/k_con_gordMae.png", 157397], ["itens/g_raizFerro.png", 157398], ["itens/a_meiaArmadura.png", 157586], ["itens/k_con_corda.png", 157612], ["itens/p_celada.png", 159542], ["itens/k_vida_car5.png", 159850], ["itens/g_melDeSino.png", 160283], ["itens/k_div_lingotePrata.png", 160396], ["itens/p_mascara.png", 161888], ["itens/g_peleRuim.png", 162191], ["itens/k_div_madeiraNobre.png", 162340], ["itens/k_sec_salsaAfogado.png", 162614], ["itens/p_aneis.png", 162667], ["itens/p_manopPlaca.png", 163187], ["itens/a_talas.png", 163466], ["itens/k_vida_san2.png", 163526], ["itens/c_herb.png", 164256], ["itens/p_capaChuva.png", 164827], ["itens/p_diLuto.png", 165162], ["itens/g_peixe.png", 165844], ["itens/p_gorjal.png", 166939], ["itens/k_con_arame.png", 167095], ["itens/p_anMendigo.png", 167266], ["itens/g_tendaoLongo.png", 167568], ["itens/p_capaPele.png", 167766], ["itens/g_fruto.png", 167963], ["itens/g_brancaDeCova.png", 169725], ["itens/k_div_medalhaoCabelo.png", 170295], ["itens/p_anCoveiro.png", 170868], ["itens/a_placaEnferrujada.png", 171448], ["itens/k_div_urnaFuneraria.png", 172755], ["itens/p_luvasArq.png", 172791], ["itens/g_pele.png", 173023], ["itens/k_con_antidoto.png", 173075], ["itens/k_vida_ama5.png", 173226], ["itens/k_sec_panoVerde.png", 173404], ["itens/g_gordura.png", 173431], ["itens/p_anFerreiro.png", 174989], ["itens/k_con_paoBranco.png", 175033], ["itens/a_cordame.png", 175089], ["itens/g_gema.png", 175114], ["itens/p_capaLa.png", 175191], ["itens/g_resina.png", 178242], ["itens/p_anRemo.png", 178510], ["itens/k_div_conchaOutroMar.png", 178527], ["itens/g_salsaAfogado.png", 178570], ["itens/k_div_couroCurtido.png", 178633], ["itens/k_div_tecidoEnrolado.png", 178742], ["itens/k_div_mortalha.png", 178843], ["itens/p_botasPele.png", 179309], ["itens/k_carneSal.png", 179780], ["itens/k_con_odre.png", 180625], ["itens/g_peixeRaro.png", 182039], ["itens/p_bolsaErvas.png", 182214], ["itens/g_couroUrso.png", 182706], ["itens/a_quinto.png", 182797], ["itens/k_div_perolaSalmoura.png", 183067], ["itens/k_con_caneca.png", 183241], ["itens/k_div_pedraCanta.png", 184981], ["itens/p_capaNevoa.png", 186553], ["itens/k_vida_san3.png", 188511], ["itens/p_alforje.png", 188817], ["itens/p_manopMalha.png", 188838], ["itens/k_vida_ama1.png", 190566], ["itens/k_div_barril.png", 191304], ["itens/a_mantoPele.png", 191407], ["itens/k_div_iconePintado.png", 191589], ["itens/a_peitoral.png", 191846], ["itens/k_div_linho.png", 192445], ["itens/p_mochila.png", 192531], ["itens/p_anGuarda.png", 192537], ["itens/k_con_caixaFogo.png", 192555], ["itens/k_sec_salsaAgua.png", 192968], ["itens/k_div_especiaria.png", 194111], ["itens/a_acolchoada.png", 194239], ["itens/k_div_laFiada.png", 195301], ["itens/k_racao.png", 195606], ["itens/c_bandage.png", 195838], ["itens/p_anVerdugo.png", 196101], ["itens/k_vida_ama4.png", 197548], ["itens/k_div_cartaAmor.png", 197766], ["itens/k_div_livroContas.png", 198511], ["itens/p_diRainha.png", 198627], ["itens/k_con_graxa.png", 199141], ["itens/g_residuo.png", 200815], ["itens/k_con_opio.png", 201668], ["itens/k_div_ambar.png", 202007], ["itens/g_panoVerde.png", 203985], ["itens/g_salsaAgua.png", 204038], ["itens/k_vida_car2.png", 205410], ["itens/c_food.png", 205531], ["itens/k_div_mapaMao.png", 205687], ["itens/k_div_dadoViciado.png", 206287], ["itens/g_minerio.png", 207125], ["itens/p_ombFerro.png", 207748], ["itens/k_div_listaDividas.png", 208615], ["itens/k_div_redePesca.png", 209511], ["itens/k_div_pepita.png", 211392], ["itens/k_div_sacoGrao.png", 211590], ["itens/k_esc_broquel.png", 214043], ["itens/k_esc_redondo.png", 214315], ["itens/a_couro.png", 215334], ["itens/k_vida_car1.png", 217629], ["itens/k_esc_barril.png", 221042], ["itens/m_stones.png", 222264], ["itens/k_div_fossil.png", 222406], ["itens/k_con_queijo.png", 223696], ["itens/k_con_mel.png", 223706], ["itens/k_div_baralhoGasto.png", 225537], ["itens/a_camisaMalha.png", 226501], ["itens/k_div_moedaMorto.png", 226811], ["itens/k_con_remendo.png", 250574],["itens/k_con_apQuimera.png", 513452], ["plantas/derradeira.jpg", 363156], ["plantas/nevoeiro.jpg", 385106], ["plantas/teropolitata.jpg", 439933], ["plantas/salmoura.jpg", 471028], ["plantas/ukhumar.jpg", 472976], ["plantas/elysum.jpg", 507824], ["plantas/aurelia.jpg", 524794], ["plantas/lumia.jpg", 567797], ["plantas/aldermere.jpg", 650189], ["plantas/ferrugal.jpg", 688463], ["plantas/morviel.jpg", 738947], ["plantas/hrafnvik.jpg", 740615], ["intro.webm", 3037257], ["lago.webm", 2483229], ["lago.mp4", 24825619], ["intro.mp4", 36246907], ["trilha-c4.js", 142429], ["europa-anel.js", 175549], ["europa-casaturfa.js", 213662], ["nevoa.js", 468662], ["negro.js", 540832], ["mae.js", 568716], ["europa-oratorio.js", 615913], ["ogro.js", 648152], ["trilha-e1.js", 747437], ["cacador.js", 751095], ["trilha-e4.js", 756093], ["trilha-c2.js", 766337], ["fantasmas.js", 766442], ["ukharred.js", 766462], ["trilha-c3.js", 767805], ["trilha-c1.js", 770545], ["trilha-e2.js", 774753], ["trilha-e3.js", 809933], ["ferrugal-salas.js", 835612], ["trilha-e5.js", 860209], ["mortos.js", 863522], ["carmesim.js", 987107], ["europa-kulla.js", 1014266], ["europa-igreja.js", 1151451], ["caes.js", 1165854], ["lagoa.js", 1180115], ["europa-lacustre.js", 1264229], ["guardas.js", 1508143], ["par.js", 1584497], ["europa-horreos.js", 1587144], ["feras.js", 1696842], ["emboscada.js", 1732257], ["esqueletos.js", 1739001], ["mercenarios.js", 1823436], ["europa-torre.js", 1849246], ["montarias.js", 1926843], ["instrumentos.js", 1933939], ["europa-turfa.js", 1995458], ["aurelia-arredores.js", 2043023], ["elysum.js", 2107056], ["europa-stecci.js", 2385667], ["cavalo.js", 2587089], ["leito.js", 2714269], ["nevoeiro-salas.js", 2810121], ["submerso.js", 2860404], ["vazios.js", 3094494], ["serras.js", 3438223], ["europa-fotos.js", 4344168], ["ferrugal-mina.js", 5096479], ["cavaleiro.js", 5168322], ["intro.js", 5280483], ["gundar.js", 5385829], ["teropolitata.js", 5965718], ["derradeira.js", 6615463], ["telas.js", 7158671], ["lumia.js", 8673058], ["hrafnvik.js", 12484775], ["corpos.js", 13028172], ["sons.js", 14834565], ["ilha.js", 15074141], ["salmoura.js", 19054605], ["ukhumar.js", 19438866], ["ferrugal-fotos.js", 20584295], ["ferrugal.js", 21352146], ["nevoeiro.js", 23616115], ["aurelia.js", 30572874], ["aldermere.js", 41094168]];
const TAM=new Map(MANIFESTO);
let app=null,win=null,baseCache=null,baseLocal=path.join(__dirname,'dados');
const emCurso=new Map(),fila=[],naFila=new Set();
let ativos=0,urgentes=0,baixados=0,bytesBaixados=0,inicio=Date.now();
const MAX=3; /* pré-busca leve: não roubar CPU/rede do jogo (23 FPS na Lagoa) */
function log(m){try{fs.appendFileSync(path.join(__dirname,'..','barathroll-log.txt'),m+'\n');}catch(e){}}
function destino(rel){return path.join(baseCache,rel);}
function completo(rel){
  const esp=TAM.get(rel);
  for(const p of [path.join(baseLocal,rel),destino(rel)]){
    try{const st=fs.statSync(p);if(st.size>0&&(!esp||st.size===esp))return p;}catch(e){}
  }
  return null;
}
function tentaBaixar(rel,vez){
  return new Promise(resolve=>{
    const url='https://raw.githubusercontent.com/Malorgio/Barathrum/main/mac/app/dados/'+rel.split('/').map(encodeURIComponent).join('/');
    const dest=destino(rel),tmp=dest+'.parte';
    const falha=()=>{try{fs.unlinkSync(tmp);}catch(e){}resolve(false);};
    const req=https.get(url,res=>{
      if(res.statusCode>=300&&res.statusCode<400&&res.headers.location){res.resume();
        const r2=https.get(res.headers.location,res2=>recebe(res2));r2.on('error',falha);r2.setTimeout(60000,()=>r2.destroy(new Error('timeout')));return;}
      recebe(res);
    });
    req.on('error',falha);req.setTimeout(60000+Math.round((TAM.get(rel)||0)/100),()=>req.destroy(new Error('timeout')));
    function recebe(res){
      if(res.statusCode!==200){res.resume();return falha();}
      try{fs.mkdirSync(path.dirname(dest),{recursive:true});}catch(e){return falha();}
      const ws=fs.createWriteStream(tmp);let n=0;
      res.on('data',c=>{n+=c.length;});
      res.pipe(ws);
      ws.on('finish',()=>{
        const esp=TAM.get(rel);
        if(esp&&n!==esp)return falha();
        try{fs.renameSync(tmp,dest);resolve(true);}catch(e){falha();}
      });
      ws.on('error',falha);res.on('error',falha);
    }
  });
}
async function baixaComRetry(rel){
  for(let vez=0;vez<4;vez++){
    if(await tentaBaixar(rel,vez))return true;
    if(vez<3)await new Promise(r=>setTimeout(r,1000*Math.pow(2,vez)));
  }
  return false;
}
function bombeia(){
  /* pedido do jogo (ex.: aldermere.js, 41 MB, com o jogador já na cidade)
     não disputa banda com a pré-busca: enquanto houver urgente baixando,
     nenhum arquivo de fundo novo começa. Sem isso a cidade esperava atrás
     de vídeos e pacotes que ninguém pediu e abria a vila antiga embutida. */
  while(fila.length&&(fila[0].urgente||(ativos<MAX&&!urgentes))){
    const item=fila.shift(),rel=item.rel;naFila.delete(rel);
    if(completo(rel)){const p=emCurso.get(rel);if(p)p.resolve(true);emCurso.delete(rel);continue;}
    ativos++;if(item.urgente)urgentes++;
    baixaComRetry(rel).then(ok=>{
      ativos--;if(item.urgente)urgentes--;
      if(ok){baixados++;bytesBaixados+=TAM.get(rel)||0;
        if(baixados%50===0)log('dados: '+baixados+' arquivos, '+Math.round(bytesBaixados/1048576)+' MB em '+Math.round((Date.now()-inicio)/1000)+'s');}
      else log('dados: falhou de vez '+rel);
      const p=emCurso.get(rel);emCurso.delete(rel); /* falha não fica cacheada: próximo pedido tenta de novo */
      if(p)p.resolve(ok);
      bombeia();
    });
  }
}
function garante(rel,urgente){
  if(completo(rel))return Promise.resolve(true);
  let p=emCurso.get(rel);
  if(!p){let resolve;p=new Promise(r=>resolve=r);p.resolve=resolve;emCurso.set(rel,p);}
  if(!naFila.has(rel)){naFila.add(rel);if(urgente)fila.unshift({rel,urgente:true});else fila.push({rel});}
  else if(urgente){const i=fila.findIndex(q=>q.rel===rel);if(i>=0){fila.splice(i,1);fila.unshift({rel,urgente:true});}}
  bombeia();
  return p;
}
function preBusca(){
  let faltam=0,bytes=0;
  const ordem=[...MANIFESTO].sort((a,b)=>{const g=r=>r.startsWith('hud/')?0:r.startsWith('itens/')?1:r.startsWith('plantas/')?2:r.endsWith('.js')&&!r.includes('/')?3:4; /* ícone primeiro: mochila não espera pacote de região */return g(a[0])-g(b[0])||a[1]-b[1];});
  for(const [rel,tam] of ordem)if(!completo(rel)){faltam++;bytes+=tam;garante(rel,false);}
  log('dados: pré-busca de '+faltam+' arquivos ('+Math.round(bytes/1048576)+' MB); resto já local');
  return {faltam,bytes};
}
function createWindow(){
  const {BrowserWindow,Menu,shell,session,ipcMain}=electron;
  /* imagem central do loading: o PNG existe completo no cache, mas o pedido
     file:// redirecionado falhava no <img>. A ponte lê o arquivo no processo
     principal e devolve data URL; rel validado, só dentro de dados/. */
  ipcMain.removeHandler('barathrum-dados-data-url');
  ipcMain.handle('barathrum-dados-data-url',async(_e,rel)=>{
    rel=String(rel||'').replace(/^dados\//,'').split('?')[0].split('#')[0];
    if(!rel||rel.includes('..')||!TAM.has(rel))return null;
    if(!completo(rel))await garante(rel,true);
    const local=completo(rel);if(!local)return null;
    const mime=rel.endsWith('.png')?'image/png':rel.endsWith('.jpg')?'image/jpeg':rel.endsWith('.webm')?'video/webm':'application/octet-stream';
    try{const b=fs.readFileSync(local);log('dados ponte: '+rel+' '+b.length+' bytes');return 'data:'+mime+';base64,'+b.toString('base64');}
    catch(err){log('dados ponte falhou: '+rel+' '+err.message);return null;}
  });
  session.defaultSession.webRequest.onErrorOccurred({urls:['file://*/dados/*']},det=>{
    log('dados erro: '+det.error+' '+det.resourceType+' '+det.url.split('/dados/').pop());
  });
  session.defaultSession.webRequest.onCompleted({urls:['file://*/dados/*.js']},det=>{
    const rel=det.url.split('/dados/').pop().split('?')[0];
    if(rel&&!rel.includes('/'))log('dados js: '+rel+' status='+det.statusCode);
  });
  session.defaultSession.webRequest.onBeforeRequest({urls:['file://*/dados/*']},(det,cb)=>{
    let rel,reqPath;try{reqPath=decodeURIComponent(new URL(det.url).pathname);rel=reqPath.split('/dados/').pop().split('?')[0].split('#')[0];}catch(e){return cb({});}
    if(!rel||rel.includes('..'))return cb({});
    const local=completo(rel);
    /* pedido ja apontando para o cache/local: redirecionar para ele mesmo quebrava
       a imagem central do loading (icone existia, o img falhava em loop) */
    if(local&&(reqPath===local||reqPath.startsWith(baseCache+path.sep)||reqPath.startsWith(baseLocal+path.sep)))return cb({});
    if(local)return cb(local===path.join(baseLocal,rel)?{}:{redirectURL:pathToFileURL(local).href});
    garante(rel,true).then(ok=>cb(ok?{redirectURL:pathToFileURL(destino(rel)).href}:{}));
  });
  win=new BrowserWindow({width:1440,height:900,minWidth:960,minHeight:600,
    backgroundColor:'#0a0705',title:'BARATHRUM',fullscreenable:true,autoHideMenuBar:true,
    webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,preload:path.join(__dirname,'preload.js')}});
  win.webContents.on('console-message',(e,l,m)=>{try{fs.appendFileSync(path.join(__dirname,'..','barathroll-log.txt'),l+' '+m+'\n');}catch(_){}});
  win.webContents.on('did-fail-load',(e,c,d,u)=>log('fail '+c+' '+d+' '+u));
  win.loadFile(path.join(__dirname,'index.html'));
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {label:'Barathrum',submenu:[{role:'about',label:'Sobre o Barathrum'},{type:'separator'},
      {label:'Tela cheia',accelerator:'F11',click:()=>win.setFullScreen(!win.isFullScreen())},
      {label:'Tela cheia (Mac)',accelerator:'Ctrl+Cmd+F',click:()=>win.setFullScreen(!win.isFullScreen())},
      {type:'separator'},{role:'quit',label:'Sair do vale'}]},
    {label:'Jogo',submenu:[{label:'Recarregar',accelerator:'Cmd+R',click:()=>win.reload()},
      {label:'Abrir pasta do save',click:()=>shell.openPath(app.getPath('userData'))}]}]));
}
if(electron&&electron.app){
  app=electron.app;app.setName('Barathrum'); /* mesmo perfil do instalado: save preservado */
  /* uma instância só: abrir de novo com a antiga rodando mantinha o main.js
     velho em memória (foi assim que Aldermere abriu a vila antiga mesmo com
     a correção já gravada no disco) e duas instâncias brigavam pelo cache */
  if(!app.requestSingleInstanceLock()){app.quit();}
  else app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
  app.whenReady().then(()=>{baseCache=path.join(app.getPath('userData'),'dados');inicio=Date.now();try{fs.writeFileSync(path.join(__dirname,'..','barathroll-log.txt'),'inicio main-novo prova-real-v5\n');}catch(e){}preBusca();createWindow();});
  app.on('window-all-closed',()=>app.quit());
  app.on('activate',()=>{if(electron.BrowserWindow.getAllWindows().length===0)createWindow();});
}
module.exports={MANIFESTO,garante,completo,preBusca,_setBase:(c,l)=>{baseCache=c;if(l)baseLocal=l;}};
