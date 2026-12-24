"""Fichas dos cinco itens únicos. Edite aqui e rode: python3 ferramentas/fichas_unicos.py
Grava previas/itens/fichas-unicos.json (para o jogo ler depois) e docs/ITENS-UNICOS.md."""
import json, re
CAMPOS = ['origem', 'silhueta', 'materiais', 'construcao', 'desgaste', 'sujeira', 'numeros', 'uso', 'preco', 'conserto', 'onde', 'reacao', 'som', 'movimento', 'descricao', 'proposta']
ROT = dict(origem='Nome', silhueta='A 10 metros', materiais='Material', construcao='O que se vê de perto', desgaste='Quatro estados', sujeira='Sujeira', uso='Para que serve', preco='Valor', conserto='Conserto', onde='Onde está', reacao='Quem vê', som='Som', movimento='Na mão', descricao='Na mochila', proposta='História nova, a confirmar')
# numeros: kg, golpe s, alcance m, [pano, malha, placa], ruído, dura
U = [
 dict(nome='Espada do fundador', cidade='Aurelia', base='Espada de armar', numeros=dict(kg=1.25, golpe=.46, alcance=2.55, fere=[4, 2, 1], ruido=1, dura=420),
  origem='Assim a chamam em Aurelia. O nome gravado na lâmina é o de um homem; o tempo comeu quatro letras.',
  silhueta='Espada reta de uma mão, guarda de latão curvada para a lâmina, pomo redondo com um ponto vermelho.',
  materiais='Aço, latão, pau e couro escuro no cabo; lacre vermelho no pomo.',
  construcao='Um gume está comido e o outro, novo: o dono nunca virou a mão. As letras estão no sulco.',
  desgaste='Inteira: letras fundas. Usada: o latão escurece. Gasta: o gume comido fica ondulado. Quebrada: parte no sulco, em cima do nome.',
  sujeira='Lacre vermelho esfarelado na palma de quem a segura.',
  uso='Pela ficha, luta como a espada de armar. No jogo ela ainda bate mais (dano 58 contra 40), porque é o prêmio do Bispo: acertar jogando. É prova: mostra de quem foi a cidade.',
  preco='Não se vende. Nenhum mercador assina a compra.',
  conserto='Armeiro de Aurelia ou de Ferrugal. Afiar o gume comido apaga a marca do dono, e o armeiro pergunta antes.',
  onde='No jogo: na cripta de St. Cuthbert, com o Bispo Oco. Ninguém sabe como foi parar tão longe de Aurelia.',
  reacao='A guarda de Aurelia a reconhece desembainhada e manda parar. Em outra cidade é só uma espada velha.',
  som='Aço saindo de couro seco.', movimento='O golpe da espada de armar.',
  descricao='O fio só gastou de um lado.\nQuem fundou a cidade nunca virou a mão.',
  proposta='O lacre do pomo é das guildas e é mais novo que a espada: puseram depois, para dizer que ele as aprovou.'),
 dict(nome='Escudo que segurou a porta', cidade='Derradeira', base='Escudo de pipa', numeros=dict(kg=4.6, golpe=None, alcance=None, fere=None, ruido=2, dura=40),
  origem='É o que o povo da Derradeira diz dele. Não diz qual porta.',
  silhueta='Amêndoa preta rachada de cima a baixo, com luz passando pelo meio.',
  materiais='Tábua pintada de preto, ferro enferrujado na borda, uma chapa e corda.',
  construcao='Duas metades presas por uma chapa de quatro cravos. Duas pontas de ferro ainda enfiadas na frente. Os seis cortes claros estão do lado do braço.',
  desgaste='Já começa no terceiro estado. Gasto: a chapa afrouxa. Quebrado: as metades se soltam e não há quem as junte.',
  sujeira='Cera de vela na borda de cima.',
  uso='Apara pouco e por pouco tempo. Vale pelo que conta a quem olha o avesso.',
  preco='Não se vende.',
  conserto='O ferreiro aperta a chapa. Fechar a racha, não aceita.',
  onde='Ainda não está no jogo: espera escudo virar item. Lugar: encostado por dentro na porta da igreja da Derradeira. Pegá-lo deixa a porta sem a trava daquela noite.',
  reacao='Na Derradeira, os velhos calam e olham para o avesso.',
  som='Madeira solta batendo em ferro, a cada passo.', movimento='Aparo baixo e curto; as metades abrem no golpe.',
  descricao='Partiu no meio e não caiu.\nOs seis cortes são do lado de dentro.',
  proposta='Quem segurava a porta foi ferido pelas costas. Os seis eram da cidade e queriam sair.'),
 dict(nome='Adaga da linhagem extinta', cidade='sem cidade; o cabo é de Lumen', base='Adaga cerimonial de Lumen', numeros=dict(kg=.45, golpe=.32, alcance=1.9, fere=[3, 1, 0], ruido=0, dura=300),
  origem='Cada lua do cabo é uma geração. A oitava está riscada, sem prata.',
  silhueta='Lâmina branca em folha, que se acende no escuro antes de se ver a mão.',
  materiais='Lumen na lâmina e no pomo, prata na guarda e nas luas, cabo preto.',
  construcao='Sete luas de prata em fila e uma oitava só marcada em ferro.',
  desgaste='Inteira: branca. Usada: leitosa. Gasta: a luz fica só no miolo. Quebrada: lasca e apaga na lasca.',
  sujeira='Não segura sangue; o cabo segura.',
  uso='Corta como adaga. A luz ajuda a ler no escuro e denuncia quem a leva: não há como se esconder com ela na mão.',
  preco='Não se vende. Oferecê-la a um mercador faz correr a notícia.',
  conserto='Ninguém sabe.',
  onde='Ainda não está no jogo: espera um túmulo. Lugar: túmulo de família sem ninguém para cuidar, longe das cidades, da lista das masmorras.',
  reacao='Quem conhece Lumen pergunta de quem você é filho.',
  som='Quase nenhum. Lumen não faz som.', movimento='Estocada curta, como a adaga cerimonial.',
  descricao='Sete luas de prata e um lugar vazio.\nAlguém esperou a oitava.',
  proposta='A oitava geração nasceu e não foi reconhecida. Pode ter deixado gente viva.'),
 dict(nome='Machado do lenhador', cidade='Aldermere', base='Machadinha de lenha', numeros=dict(kg=1.6, golpe=.58, alcance=2.3, fere=[4, 1, 1], ruido=1, dura=300),
  origem='Do Ambrósio, o lenhador que cortava além dos sinos porque a vila tinha frio. Não é o Ambrósio sineiro da Derradeira.',
  silhueta='Cabo longo e torto, folha pequena e gasta, pano vermelho-escuro na ponta.',
  materiais='Freixo claro, ferro velho, lã.',
  construcao='Quarenta riscos no cabo, de cinco em cinco, o quinto deitado. A cunha é nova: trocou-se a cabeça e guardou-se o cabo.',
  desgaste='Inteiro: folha escura e fio claro. Usado: dentes no fio. Gasto: a cabeça dança. Quebrado: racha entre os riscos.',
  sujeira='Resina, que a lã não larga.',
  uso='Racha lenha melhor que a machadinha e derruba porta fraca. Arma por necessidade.',
  preco='Não se vende. Rui Lasca não aceita dinheiro por ele.',
  conserto='Qualquer ferreiro. Trocar o cabo perde os riscos.',
  onde='No jogo: com o Ambrósio, que ainda anda na névoa. Cai dele e só dele, uma vez.',
  reacao='Rui Lasca e Simão Duas-Cunhas param o que estão fazendo.',
  som='Ferro frouxo no cabo; na lenha, golpe seco.', movimento='Golpe de cima, com o peso do corpo.',
  descricao='Quarenta riscos, de cinco em cinco.\nNão são árvores.',
  proposta='Os riscos param no quarenta, e o cabo ainda tinha lugar. Ninguém no jogo explica.'),
 dict(nome='Chave da casa que não existe', cidade='sem cidade', base=None, numeros=dict(kg=.3, golpe=None, alcance=None, fere=None, ruido=1, dura=None),
  origem='Não há casa com essa porta em nenhuma das sete cidades.',
  silhueta='Chave comprida de latão amarrada a um pedaço de tábua azul.',
  materiais='Latão polido de uso, madeira pintada de azul, argola de ferro, barbante.',
  construcao='A tinta da tábua descascou do lado da mão. A argola é a aldrava da própria porta.',
  desgaste='Não gasta e não quebra: não é arma nem ferramenta.',
  sujeira='O latão está limpo onde o dedo passa, como se usado ontem.',
  uso='Não abre porta nenhuma. Quem a leva pode perguntar pela casa.',
  preco='Não se vende.',
  conserto='Não se aplica.',
  onde='No jogo: com o Tomás, o que tentou sair pela estrada que não existe mais. Cai dele e só dele, uma vez.',
  reacao='Cada um a quem se mostra lembra de uma casa azul, e nenhum aponta o mesmo lado.',
  som='Latão contra madeira oca.', movimento='Vira-se na mão; a tábua gira no barbante.',
  descricao='A porta veio junto.\nA casa, não.',
  proposta='Nenhuma resposta no jogo. Pô-la numa porta azul seria estragar a chave.'),
]
nomes = set(re.findall(r"^ f\('([^']+)'", open('previas/itens/coisas.js', encoding='utf8').read().split('export const unicos')[1].split('export const')[0], re.M))
assert nomes == {u['nome'] for u in U}, nomes ^ {u['nome'] for u in U}
for u in U:
    assert all(u.get(c) for c in CAMPOS), u['nome']
    assert u['descricao'].count('\n') == 1, u['nome']
v = lambda n: str(n).replace('.', ',')
md = ['''# Fichas dos itens únicos

24/12/2026. Cinco itens. Gerado por `ferramentas/fichas_unicos.py`: edite lá, não aqui. Os mesmos dados saem em `previas/itens/fichas-unicos.json`.

**No jogo:** a espada, o machado e a chave (`src/v8/89lg-unicos.js`). Faltam o escudo e a adaga, com o motivo na ficha de cada um. Conserto, reação de quem vê e som próprio ainda são projeto. Os desenhos estão na [prancha 29](../previas/itens/folhas/29.jpg). O que é história nova vem marcado no fim de cada ficha.

## Regras

- Existe um de cada. Nunca saem de saque sorteado nem de loja.
- Nenhum é mais forte que a arma comum do mesmo tipo: valem pelo que contam e por quem os reconhece.
- Nenhum é mágico.
- Ninguém compra. Perdido, não volta.
''']
for u in U:
    n = u['numeros']; t = [f"{v(n['kg'])} kg"]
    if n['golpe']: t += [f"golpe de {v(n['golpe'])} s", f"alcance de {v(n['alcance'])} m", 'pano, malha, placa: ' + ' · '.join(map(str, n['fere']))]
    t.append(f"ruído {n['ruido']}")
    if n['dura']: t.append(f"dura {n['dura']} golpes")
    if u['base']: t.append(f"parte de: {u['base']}")
    md += [f"## {u['nome']}", '', f"**Cidade:** {u['cidade']}. **Números:** {'; '.join(t)}.", '', '| | |', '|---|---|']
    md += [f"| {ROT[c]} | {u[c].replace(chr(10), ' / ')} |" for c in CAMPOS if c != 'numeros'] + ['']
open('docs/ITENS-UNICOS.md', 'w', encoding='utf8').write('\n'.join(md))
json.dump(U, open('previas/itens/fichas-unicos.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(len(U), 'fichas')
