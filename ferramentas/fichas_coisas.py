"""Fichas de consumíveis e diversos. Edite aqui e rode: python3 ferramentas/fichas_coisas.py
Grava previas/itens/fichas-coisas.json (para o jogo ler depois), docs/ITENS-CONSUMIVEIS.md e docs/ITENS-DIVERSOS.md."""
import json, re
# CONSUMÍVEIS: nome | kg | dias até estragar (- não estraga) | o que faz | o que cobra | prata | quem vende | quem larga
T = {
'Comida': '''
Pão preto|.6|7|meia fome|depois de 5 dias, só molhado na sopa|1|padeiro de Aldermere|qualquer morador
Pão branco|.4|3|meia fome|quem come à vista passa por rico|3|padeiro de Aurelia|mercador
Queijo curado|.5|40|meia fome|dá sede|5|feirante da Derradeira|soldado
Queijo fresco|.4|2|um terço da fome|azeda depressa no calor|2|feirante|camponês
Carne seca|.3|60|meia fome, comida andando|dá sede|6|caçador de Hrafnvik|caçador
Peixe salgado|.4|45|meia fome|dá muita sede sem molho|3|peixeiro de Salmoura|pescador
Linguiça defumada|.4|20|meia fome e gordura contra frio|o cheiro chama cão|5|açougueiro de Ferrugal|mineiro
Toucinho|.5|30|gordura contra frio; também unta couro|cru, meio a meio de passar mal|4|açougueiro|camponês
Ovos|.25|8|um terço da fome|quebram na queda|2|feirante|camponês
Maçã|.2|14|um quarto da fome e um gole|passada, fermenta|1|feirante|menino
Pera|.2|5|um quarto da fome e um gole|amassa na mochila|1|feirante de Aurelia|criado
Nozes|.3|120|um terço da fome|quebrar faz ruído 1|3|feirante; mata|mateiro
Mel em favo|.4|-|um terço da fome; fecha ferida com pano|o cheiro chama urso|12|Círculo Ancestral|mateiro
Sopa em tigela|.7|1|dois terços da fome e calor|come-se parado, um minuto|2|taverna; panela própria|ninguém
Ensopado de taverna|.8|1|fome inteira e calor|sentado; ouve-se conversa enquanto isso|4|taverneiro|ninguém
Ração de viagem|.5|90|dois terços da fome|três dias só dela e o fôlego cai|6|padeiro de Aurelia|soldado, guarda de caravana
Carne crua|1.1|2|assada, dois terços da fome|crua, passa-se mal; fera sente de longe|4|açougueiro; caça|caçador''',
'Bebida e recipientes': '''
Água em odre|1.6|6|quatro goles|na serra congela e racha|4|pastor; o odre volta a encher|andarilho
Água de rio|.5|2|um gole|sem ferver, uma em cada quatro faz mal|não se vende|rio, lago|ninguém
Cerveja fraca|.6|10|um gole e um pouco de fome|quatro e a mão treme|1|taverneiro|camponês
Cerveja forte|.6|30|calor e meio gole|duas e a mira abre|2|taverna de Ferrugal|mineiro
Vinho aguado|.6|15|um gole|não limpa ferida|2|taverneiro|soldado
Vinho de Aurelia|1.1|-|presente que abre porta|aberto, dura 3 dias|22|mercador de Aurelia|mercador
Hidromel|.8|-|calor e coragem por uma hora|depois, sono|6|taverna de Hrafnvik|guerreiro de Hrafnvik
Aguardente|.7|-|calor na hora|tira sede de quem já tem; embriaga|5|taverna de Ferrugal|mineiro
Leite|1.0|1|meio gole e um quarto da fome|azeda no mesmo dia|1|curral|camponês
Chá de ervas|.5|1|calor e sono bom|bebe-se quente e parado|2|benzedeira|ninguém
Cantil de couro|.3|-|leva três goles|cheio, 1,2 kg; furado, vaza até remendar|9|curtidor|milícia
Caneca de estanho|.25|-|toma-se do barril sem comprar vasilha|bate no cinto: ruído 1|4|feirante|taverneiro''',
'Medicina': '''
Curativo de linho|.1|-|estanca|sujo, infecciona|3|costureira; faz-se de camisa|qualquer morador
Curativo com mel|.15|60|estanca e não infecciona|atrai mosca e abelha|9|benzedeira|milícia
Tala de madeira|.5|-|anda-se com osso quebrado, devagar|três dias sem correr|4|barbeiro|andarilho
Agulha e fio de sutura|.05|-|fecha corte fundo|dói: precisa de lugar quieto e mão firme|10|barbeiro|milícia
Ervas dos biomas|.1|9|cada uma um uso, conforme a planta|a errada envenena|2|benzedeira; colhe-se|benzedeira
Unguento de banha|.2|90|queimadura e frieira|unta a mão: arma escorrega por um minuto|7|benzedeira|artesão
Cataplasma|.3|1|baixa inchaço e infecção em uma noite|só parado, quente|3|benzedeira|mateiro
Vinagre|.6|-|limpa ferida; conserva comida|arde e denuncia|3|taverneiro|cozinheiro
Aguardente de limpeza|.5|-|limpa ferida melhor que vinagre|dói; quem bebe, passa mal|8|barbeiro|barbeiro
Ópio de papoula|.05|-|tira a dor por meio dia|vista pesada; na quinta vez, o corpo pede|30|mercador de Ukhumar|mercador, viciado
Veneno de caça|.1|40|três golpes que cansam o ferido|na mão sem luva, cansa quem usa|18|mateiro; não se vende à vista|caçador
Veneno de rato|.2|-|mata rato; em comida, mata gente|quem compra é lembrado pelo vendedor|4|feirante|dono de casa
Antídoto amargo|.15|120|corta veneno em curso|dois dias de fôlego curto|16|benzedeira|herbolário''',
'Fogo e luz': '''
Tocha de pinho|.8|-|10 minutos de luz larga|estala: ruído 1; apaga na chuva|2|mateiro; faz-se|mateiro
Tocha de pano e sebo|.7|-|7 minutos de luz|fumaça: em sala fechada, tosse|1|faz-se de camisa e sebo|camponês
Vela de sebo|.1|-|25 minutos, luz de mesa|cheira; rato come|1|feirante|morador
Vela de cera|.12|-|40 minutos, luz limpa e parada|cara para queimar à toa|4|igreja da Derradeira|sacristão
Lamparina a óleo|.6|-|1 hora por carga|virada, derrama e pega fogo|14|oleiro de Ukhumar|morador de Ukhumar
Lanterna furta-fogo|1.2|-|1 hora; fecha-se a luz sem apagar|guarda de Aurelia pergunta para que serve|48|latoeiro de Aurelia|contrabandista
Isqueiro de sílex|.1|-|acende seco em poucos golpes|molhado, não pega|3|ferreiro|qualquer andarilho
Caixa de fogo|.3|1|acende até com vento|a brasa precisa de cuidado todo dia|7|latoeiro de Aldermere|carreteiro
Carvão|1.0|-|fogo quente e sem fumaça|suja a mão e a roupa|3|carvoeiro de Ferrugal|ferreiro
Lenha seca|2.6|-|uma hora de fogueira|pesa; na chuva vira lenha molhada|2|lenhador|lenhador
Lenha molhada|3.4|-|seca em meio dia perto do fogo|acesa, só fumaça, vista de longe|não se vende|mata|ninguém''',
'Manutenção': '''
Pedra de amolar|.7|-|devolve o fio até 75%; dura 20 vezes|não conserta lasca; ruído 1|6|ferreiro|soldado
Óleo de arma|.2|-|trava a ferrugem por 10 dias|na mão, escorrega|5|ferreiro de Ferrugal|soldado
Graxa de couro|.3|-|bota e gibão voltam a aguentar água|mancha pano|3|curtidor|carreteiro
Agulha e linha|.05|-|conserta pano até 75%|precisa de luz e de mão sem luva|2|costureira|morador
Remendo de tecido|.1|-|tapa rasgo que a linha não fecha|fica à vista: roupa vale metade|1|costureira; faz-se de roupa velha|costureira
Pregos|.3|-|porta, caixa, escudo de tábua|bater é ruído 3|4|ferreiro|carpinteiro
Corda|2.0|-|10 m: desce, amarra, puxa|molhada, o nó cede devagar|9|cordoeiro de Salmoura|pescador
Arame|.4|-|laço, cerca, conserto de malha|corta a mão sem luva|6|ferreiro|mineiro
Cola de peixe|.2|30|cabo, flecha e escudo até 75%|fede; leva uma noite para secar|4|peixeiro de Salmoura|carpinteiro
Cera|.3|-|veda bota, corda de arco e carta|perto do fogo, derrete|6|Círculo Ancestral|sacristão''',
}
# DIVERSOS: nome | kg | prata | para que serve no jogo | quem compra | se for roubado, quem reconhece
D_ = {
'Ferramentas': '''
Martelo|.8|6|prega tábua e porta; conserta escudo|ferreiro|dono, pela marca do cabo
Serrote|.7|14|corta tábua e grade de madeira, com ruído 2|carpinteiro|ninguém
Formão|.3|9|solta dobradiça sem quebrar a porta|carpinteiro|carpinteiro de Aurelia
Plaina|1.4|18|só trabalho de carpinteiro; bom presente|carpinteiro|dono, pelo ferro
Ancinho|1.5|4|serviço de feno pago por dia|camponês|ninguém
Tesoura|.3|12|corta pano em curativo sem perda|costureira|dono, pelo som
Anzol e linha|.05|2|pesca de margem|pescador|ninguém
Rede de pesca|3.5|28|pesca de barco: dez vezes o anzol|pescador|toda Salmoura: cada família tem o seu nó
Armadilha de caça|1.6|20|prende bicho, e pé de gente|mateiro|quem a armou
Alicate|.5|11|tira prego, flecha e dente|ferreiro|ninguém
Lima|.2|8|corta grade fina em uma noite, ruído 1|ferreiro|ninguém
Balança de mercado|2.2|60|mostra o peso certo: vendedor não engana|mercador|guilda de Aurelia, pela aferição
Pesos de chumbo|1.8|10|sem eles a balança não serve; o oco prova fraude|mercador|guilda de Aurelia''',
'Casa e mesa': '''
Tigela|.3|1|come-se sopa sem taverna|feirante|ninguém
Prato de madeira|.3|1|mesa posta: come-se junto|feirante|ninguém
Prato de estanho|.5|6|derrete em remendo de caneca e fivela|latoeiro|dono, pela marca
Copo de chifre|.15|4|bebe-se em Hrafnvik como convidado|feirante|ninguém
Colher de osso|.03|1|come-se quente sem perder tempo|feirante|ninguém
Faca de mesa|.1|2|corta comida; não é arma|feirante|ninguém
Panela de ferro|3.2|16|sopa e água fervida em qualquer fogo|feirante|dona da casa
Frigideira|1.8|10|carne e ovo no fogo; bate como porrete|feirante|dona da casa
Chaleira|1.1|13|ferve água e chá depressa; apita, ruído 2|feirante|dona da casa
Vassoura|.9|2|serviço de casa por pouso|feirante|ninguém
Balde|1.4|4|água para o fogo, o banho e o bicho|feirante|ninguém
Barril|18|9|guarda; cabe uma pessoa agachada|taverneiro|dono, pelo ferro em brasa
Saco de grão|12|8|farinha no moinho; a pé, cansa|moleiro|moleiro, pelo carimbo
Cesta de vime|.7|3|colheita sem amassar|feirante|ninguém
Cadeira entalhada|6|30|mobília de casa própria|mercador|família da Derradeira
Banco|4|4|mobília; segura porta|taverneiro|ninguém
Cama de palha|7|6|dorme-se pior que em cama, melhor que no chão|ninguém|ninguém''',
'Escrita e papel': '''
Livro encadernado|1.6|45|lê-se; conta parte da história de um lugar|mercador de Aurelia|dono, pelo nome na guarda
Livro de contas|1.2|5|prova dívida e fraude; o devedor paga para sumir com ele|cobrador|dono, na hora
Carta selada|.03|1|entrega paga; aberta, sabe-se o que não devia|destinatário|quem a mandou, pelo selo
Mapa à mão|.05|12|marca lugares no mapa, com erro de verdade|andarilho|ninguém
Diário de viagem|.4|3|pista de um desaparecido|parente do dono|parente do dono
Lista de dívidas|.05|1|diz quem deve a quem na vila|taverneiro|taverneiro
Salvo-conduto|.03|35|passa portão sem revista; vale para um nome só|contrabandista|guarda, se o nome não bater
Contrato de guilda|.05|não se vende|serviço pago com prazo e multa|ninguém|guilda
Pena e tinteiro|.3|9|anota no mapa e escreve carta|escriba|ninguém
Pergaminho em branco|.05|8|sem ele não se copia mapa nem carta|escriba|ninguém''',
'Chaves': '''
Chave de ferro|.35|não se vende|abre uma porta conhecida|ninguém|dono da porta
Chave de cofre|.15|não se vende|só abre junto da outra metade|receptador|dono do cofre
Chave enferrujada|.1|1|quebra na segunda volta; a porta se procura|ferreiro|ninguém
Gazuas|.2|40|abre fechadura simples no escuro, ruído 1|receptador|guarda: tê-las já é culpa
Cadeado|.8|15|tranca baú e porta próprios|ferreiro|ferreiro, pelo número
Ferrolho|1.1|7|tranca por dentro onde se dorme|ferreiro|ninguém''',
'Valor e comércio': '''
Moedas de prata|.006|1|dinheiro; de 20 em diante, tilinta: ruído 1|todos|ninguém
Prata falsa|.005|0|passa com quem tem pressa; descoberta, fecha a loja|receptador|mercador, pelo som
Pepita|.02|50|vale por peso, sem dono|ourives|ninguém
Barra de ferro|5|24|matéria de ferreiro|ferreiro|forja de Ferrugal, pelo número
Lingote de prata|1|160|guarda valor em pouco lugar|ourives|guilda de Aurelia, pelos sinetes
Sal em bloco|2|10|salga dez peças de carne|açougueiro|ninguém
Especiaria|.1|36|presente e comércio; esconde comida passada|cozinheiro de casa rica|ninguém
Tecido enrolado|4|55|matéria de costureira|costureira|mercador, pela tinta
Couro curtido|3|30|matéria de curtidor e sapateiro|curtidor|ninguém
Marfim|1.5|120|valor grande, comprador raro|ourives|caravana
Âmbar|.05|40|joia; esfregado, puxa palha|ourives|ninguém
Pérola de Salmoura|.005|90|valor que cabe na boca|ourives|mergulhador, se for a grande
Pedras preciosas|.01|85|bruta vale um terço; lapidada, o preço cheio|ourives|dono, se lapidada''',
'Materiais de ofício': '''
Minério de ferro|4|5|fundido, dá uma barra a cada três|ferreiro|ninguém
Carvão vegetal|3|4|forja e cozinha sem fumaça|ferreiro|ninguém
Madeira nobre|9|34|móvel e cabo de arma fina|carpinteiro|serraria, pela marca
Tábua|5|5|conserto de porta, barco e escudo|carpinteiro|ninguém
Couro cru|5|9|curtido, dobra de preço; em 3 dias, apodrece|curtidor|ninguém
Osso|.6|1|agulha, cabo, cola|artesão|ninguém
Chifre|.5|3|copo, pente e buzina|artesão|ninguém
Dente de fera|.05|4|prova de caça paga por cabeça|caçador|ninguém
Pena|.01|1|flecha e escrita|arqueiro|ninguém
Lã fiada|.4|6|roupa e remendo quente|costureira|ninguém
Linho|.8|8|camisa, curativo e corda fina|costureira|ninguém
Vidro|1|20|janela e frasco; o caco corta|vidreiro|ninguém
Cerâmica|1.3|9|guarda óleo e grão; quebra na queda, ruído 2|feirante|ninguém
Resina e alcatrão|.7|5|tocha, barco e bota; pega fogo fácil|carpinteiro de barco|ninguém''',
'Religioso e funerário': '''
Rosário de madeira|.05|3|a Derradeira recebe melhor quem reza|devoto|família do morto
Ícone pintado|1.1|26|devolvido à capela, abre a sacristia|sacristão|capela
Vela votiva|.1|2|acesa por um morto, a família dele agradece|sacristão|ninguém
Incenso|.1|15|cobre cheiro de cova e de quem se esconde|sacristão|ninguém
Sino de mão|.6|18|chama ajuda e chama perigo: ruído 3|coveiro|coveiro
Mortalha|.9|10|enterra-se um corpo como se deve|coveiro|família, pelo nome bordado
Urna funerária|3|22|leva cinza a quem a espera|ninguém|família do morto
Relicário|.8|45|devolvido, vale mais que vendido|receptador|a casa inteira, em Hrafnvik
Moeda para o morto|.006|0|posta no olho do morto; na loja, não passa|ninguém|coveiro
Pá pequena de cova|.6|5|enterra pequeno e desenterra escondido|coveiro|coveiro''',
'Pessoal': '''
Pente de osso|.04|3|aparência em ordem: casa rica abre a porta|feirante|dona
Espelho de bronze|.5|24|vê-se depois da esquina|dama|dona
Navalha|.1|9|corta barba, corda e bolsa|barbeiro|barbeiro
Tesourinha|.05|11|costura fina e linha de sutura|costureira|dona: foi presente
Brinquedo de madeira|.4|2|devolvido, uma criança passa a contar o que vê|ninguém|criança
Boneca de pano|.2|1|pista de quem fugiu com pressa|ninguém|criança
Carta de amor|.02|0|segredo que se guarda, entrega ou cobra|quem a escreveu|quem a escreveu
Medalhão com cabelo|.05|30|prova de parentesco|ourives|a família
Dado viciado|.01|4|ganha na taverna até alguém notar|jogador|jogador que já perdeu
Baralho gasto|.1|3|passa a noite e solta conversa|taverneiro|ninguém
Flauta de osso|.08|7|toca-se por pouso em Hrafnvik|músico|ninguém
Alaúde desafinado|1.3|35|toca-se por prata, depois de afinar|músico|músico''',
'Estranho': '''
Fóssil|1.4|12|um estudioso de Aurelia paga por pista do lugar|estudioso|ninguém
Pedra que canta|.9|6|ao vento, dá nota: mostra de onde ele vem|estudioso|ninguém
Osso grande demais|6|15|prova de que há algo no mar|estudioso|gente de Hrafnvik, que não gosta
Fragmento que não aquece|.3|40|nenhum ofício o trabalha; ninguém sabe por quê|estudioso|ninguém
Concha de outro mar|.2|9|prova de que ali houve água|estudioso|ninguém''',
}
def le(t): return [l.split('|') for l in t.strip().split('\n')]
def num(s):
    try: return float(s)
    except ValueError: return s
def br(s):
    v = num(s); return f'{v:g}'.replace('.', ',') if isinstance(v, float) else v
def desenhos(blocos, arq):
    s = open(f'previas/itens/{arq}.js', encoding='utf8').read(); o = {}
    for bl in re.split(r'(?=export const \w+=)', s)[1:]:
        n = re.match(r'export const (\w+)', bl).group(1)
        if n in blocos: o[n] = [q[1] for q in re.findall(r"""\w+\(\s*(['"])([A-ZÁÉÍÓÚÂÊÔÃÕÇ].{2,45}?)\1\s*,\s*(['"])(.*?)\3\s*,""", bl)]
    return {x for v in o.values() for x in v}
def monta(tab, cab, campos, n):
    md, J = [], []
    for cat, t in tab.items():
        md += [f'## {cat}', '', cab, '|' + '---|' * n, ]
        for l in le(t):
            assert len(l) == n, l
            J.append(dict(zip(['nome', *campos], [l[0], *[num(x) for x in l[1:]]]), categoria=cat))
            md.append('| ' + ' | '.join('—' if x == '-' else br(x) for x in l) + ' |')
        md.append('')
    N = [q['nome'] for q in J]; assert len(set(N)) == len(N), [x for x in N if N.count(x) > 1]
    return md, J
mc, C = monta(T, '| Item | kg | Dura (dias) | O que faz | O que cobra | Prata | Quem vende | Quem larga |', ['kg', 'dias', 'faz', 'cobra', 'prata', 'vende', 'larga'], 8)
mv, V = monta(D_, '| Item | kg | Prata | Para que serve | Quem compra | Roubado, quem reconhece |', ['kg', 'prata', 'serve', 'compra', 'reconhece'], 6)
for nome, J, D in (('consumíveis', C, desenhos({'comida', 'bebida', 'medicina', 'luz', 'manut'}, 'consumo')), ('diversos', V, desenhos({'ferramentas', 'casa', 'escrita', 'chaves', 'valor', 'oficio', 'religioso', 'pessoal', 'estranho'}, 'coisas'))):
    N = {q['nome'] for q in J}; print(len(J), nome, '| desenhados', len(D), '| sem ficha:', sorted(D - N), '| sem desenho:', sorted(N - D))
aviso = '**95 dos 100 estão no jogo desde 24/12** (88 novos e 7 que já existiam). O que entrou e o que falta: [ITENS-REDESIGN.md](ITENS-REDESIGN.md#diversos-no-jogo). O equilíbrio ainda não foi jogado.'
regua = 'A régua é a de [ITENS-ARMAS.md](ITENS-ARMAS.md): um pão preto custa 1 de prata, um dia de trabalho paga 4; vendendo, recebe-se cerca de um terço.'
open('docs/ITENS-CONSUMIVEIS.md', 'w', encoding='utf8').write(f'''# Fichas de consumíveis

24/12/2026. {len(C)} itens, das pranchas 15 a 19. Gerado por `ferramentas/fichas_coisas.py`: edite lá, não aqui. Os mesmos números saem em `previas/itens/fichas-coisas.json`. {regua}

**48 dos 63 estão no jogo desde 24/12.** O que entrou, o que falta e por quê: [ITENS-REDESIGN.md](ITENS-REDESIGN.md#consumíveis-no-jogo). O equilíbrio ainda não foi jogado.

## Como ler

- **Tudo tem preço no corpo.** Nada cura na hora: remédio estanca, limpa ou segura, e o descanso cura.
- **Dura:** dias até estragar, na mochila, com tempo ameno. No calor de Ukhumar, metade; na serra, o dobro. Traço é o que não estraga.
- **Fome e gole:** frações de um dia. Um dia pede uma fome inteira e quatro goles; no calor, seis.
- **Minutos e horas** de luz e fogo são de relógio de quem joga.
- **Ruído:** a mesma escala das armas, 0 a 3.
- **Quem larga:** o morto larga o que levava, na quantidade que tinha. Não há sorteio.
- **Preparos de planta** usam estas vasilhas; a dose de cada planta está em [BOTANICA.md](BOTANICA.md).

''' + '\n'.join(mc) + '\n')
open('docs/ITENS-DIVERSOS.md', 'w', encoding='utf8').write(f'''# Fichas de diversos

24/12/2026. {len(V)} itens, das pranchas 20 a 28. Gerado por `ferramentas/fichas_coisas.py`: edite lá, não aqui. Os mesmos números saem em `previas/itens/fichas-coisas.json`. {regua}

{aviso}

## Como ler

- **Para que serve:** nenhum item é só enfeite de bolsa. O que não tem uso próprio paga serviço, é matéria ou é pista.
- **Quem compra:** só essa pessoa paga o terço. O receptador compra quase tudo e paga metade disso.
- **Roubado, quem reconhece:** se essa pessoa vir o item à venda, na mão ou no corpo, ela sabe. Ninguém: passa.
- **Prata 0:** não tem preço de loja, e pode valer muito para uma pessoa só.
- **Estranho** não faz nada que não tenha causa. O que ninguém entende fica sem explicação, e não dá vantagem.
- **Itens únicos** (prancha 29) têm ficha à parte, ainda por fazer.

''' + '\n'.join(mv) + '\n')
json.dump(dict(consumiveis=C, diversos=V), open('previas/itens/fichas-coisas.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
