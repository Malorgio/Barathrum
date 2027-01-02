"""Gera index.html e mac/app/index.html (código) e mac/app/dados/*.js (texturas, modelos, sons) a partir de
game-source.html + src/telas + src/v8/*.js + assets/ + three.module.js."""
import base64, filecmp, glob, gzip, json, os, re, shutil

html = open('game-source.html', encoding='utf8').read()
three = open('three.module.js', encoding='utf8').read()
three = re.sub(r'\nexport \{[^}]*\};?\s*$', '\n', three)
# material sem luz de chama (00c-quadro.js): o cálculo das seis tochas custava 13 ms por quadro mesmo com todas apagadas
# material descartado durante o aquecimento derrubava a espera, que nunca terminava
for de, para in (('function getParameters( material, lights, shadows, scene, object ) {', 'function getParameters( material, lights, shadows, scene, object ) {\n\t\tif ( renderer.v8Prepara ) renderer.v8Prepara( material, scene, object );'),
                 ('if ( program.isReady() ) {', 'if ( ! program || program.isReady() ) {'),
                 ('numPointLights: lights.point.length,', 'numPointLights: ( material.v8SemPonto = material.v8SemPonto ?? renderer.v8SemPonto ) ? 0 : lights.point.length,'),
                 ('numPointLightShadows: lights.pointShadowMap.length,', 'numPointLightShadows: material.v8SemPonto ? 0 : lights.pointShadowMap.length,')):
    assert three.count(de) == 1, de
    three = three.replace(de, para)

tex = {}
for p in sorted(glob.glob('assets/textures/*.jpg')):
    name = p.split('/')[-1][:-4]
    tex[name] = 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
snd = {}
for p in sorted(glob.glob('assets/sons/*.m4a')):
    snd[p.split('/')[-1][:-4]] = base64.b64encode(open(p, 'rb').read()).decode()
gente = base64.b64encode(open('assets/gente.bin', 'rb').read()).decode()
objetos = base64.b64encode(open('assets/objetos.bin', 'rb').read()).decode()
ukh = base64.b64encode(open('assets/ukhumar.bin', 'rb').read()).decode()
ilha = {p.split('/')[-1][:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode() for p in sorted(glob.glob('assets/ilha/*.jpg'))}
ilham = base64.b64encode(open('assets/ilha.bin', 'rb').read()).decode()
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
# Os dados pesados ficam fora do HTML, em mac/app/dados/*.js: <script src> abre em file://, no app e no navegador.
# Os que o jogo usa sempre entram antes dele; os de cidade, só quando alguém chega perto (__pacote, em carga.html).
dados = {}
dados['ilha'] = 'const ILHA_MAPA="' + b64('assets/ilha/mapa.bin') + '";\nconst ILHA_TEX=' + json.dumps(ilha) + ',ILHA_MOD="' + ilham + '",ILHA_PLT="' + b64('assets/ilha-plantas.bin') + '",ILHA_TRILHAS=' + open('assets/ilha/trilhas.json', encoding='utf-8').read().strip() + ',ILHA_LAGOA=' + open('assets/lagoa/lagoa.json', encoding='utf-8').read().strip() + ';\n'
dados['ilha'] += '\nconst ILHA_FRIO=[' + ','.join('{r:"' + b64(f'assets/frio/relevo{n}.bin') + '",t:' + open(f'assets/frio/trilhas{n}.json', encoding='utf-8').read().strip() + '}' for n in ('', '-dentes', '-hrafnvik') if os.path.exists(f'assets/frio/relevo{n}.bin')) + '];\n'  # as serras frias: relevo esculpido por ferramentas/frio
dados['corpos'] = 'const V8_ROUPA="' + b64('assets/roupa.bin') + '";\nconst V8_GENTE="' + gente + '";\nconst V8_OBJETOS="' + objetos + '";\nconst V8_TEX=' + json.dumps(tex) + ',V8_PELE=' + json.dumps({p.split('/')[-1][:-4]: 'data:image/jpeg;base64,' + b64(p) for p in sorted(glob.glob('assets/gente/*.jpg'))}) + ';\n'
m = re.search(r'<script>(window\.__V6_AUDIO=.*?)</script>\s*', html, re.S)
dados['sons'] = m.group(1).strip().rstrip(';') + ';\nObject.assign(window.__V6_AUDIO,' + json.dumps(snd) + ');\n'
html = html[:m.start()] + html[m.end():]

jpg = lambda p: 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
svg = lambda p: 'data:image/svg+xml;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
png = lambda p: 'data:image/png;base64,' + b64(p)
dados['telas'] = 'const V8_TELAS=' + json.dumps({**json.load(open('assets/telas/textos.json', encoding='utf8')),
    'fotos': {p.split('/')[-1][:-4]: jpg(p) for p in sorted(glob.glob('assets/telas/lugares/*.jpg'))}}, ensure_ascii=False) + ';\n'

# O jogo entra em pedaços: um <script type="text/plain"> por módulo, montados em ordem por src/telas/carga.html,
# que pinta a tela entre um e outro. Por isso, nada no nível de fora de um módulo pode depender de um módulo seguinte.
m = re.search(r'<script type="module">(.*?)</script>', html, re.S)
partes = [('base', m.group(1).replace("import * as THREE from 'three';", ''))]
partes += [(p.split('/')[-1][:-3], open(p, encoding='utf8').read()) for p in sorted(glob.glob('src/v8/*.js'))]
# As contas de 00-base (V8.mix, V8.clamp...) são de todos os módulos. Um módulo que reusou o nome V8.mix para o volume (01/01/2027)
# fez toda mistura devolver 1, e a câmera grudou no corpo olhando para o chão. Nome de conta não se reusa.
contas = re.findall(r'^  (clamp|mix|ss|rnd|noise|lum)\b', dict(partes)['00-base'], re.M)
assert 'mix' in contas
for nome, txt in partes:
    usa = nome != '00-base' and re.search(r'(?<![\w.])V8\.(' + '|'.join(contas) + r')\s*=(?![=>])', txt)
    assert not usa, f'{nome}: {usa.group(0)} troca uma conta de 00-base que outros módulos usam; escolha outro nome'
# Os módulos entram em ordem alfabética: 89zzz5 entrava depois de 89zzz30 e desfazia o que os mais novos trocaram
# (flavour humano, espera entre golpes). Número de módulo com zero à esquerda, até 99: a ordem do número é a da carga.
_num = [int(m.group(1)) for n, _ in partes for m in [re.match(r'89zzz(\d+)-', n)] if m]
assert _num == sorted(_num) and all(len(re.match(r'89zzz(\d+)', n).group(1)) >= 2 for n, _ in partes if re.match(r'89zzz\d', n)), 'módulo 89zzzN fora de ordem: use dois dígitos (89zzz05, não 89zzz5)'
# Lumia: os arquivos da prévia viram uma função só dentro do pacote; o que muda em previas/lumia muda no jogo.
def lumia():
    s = ''
    for n in ('obra', 'torre-oeste', 'torre-leste', 'galeria', 'cisterna', 'haste', 'cidade', 'materia', 'profeta', 'mundo'):
        t = open('previas/lumia/' + n + '.js', encoding='utf8').read()
        t = re.sub(r"import\{([^}]*)\}from'\./([\w-]+)\.js';", lambda m: 'const{' + m.group(1) + '}=_["' + m.group(2) + '"];', t)
        fora = re.findall(r'^export (?:const|async function|function) (\w+)', t, re.M)
        assert 'import' not in re.sub(r'/\*.*?\*/', '', t, flags=re.S), n
        s += '_["' + n + '"]=(()=>{' + re.sub(r'^export ', '', t, flags=re.M) + '\nreturn{' + ','.join(fora) + '};})();\n'
    return 'function(THREE){const _={};\n' + s + 'return _.mundo.mundo;}'
lum = lumia()
assert '../' not in re.sub(r'/\*.*?\*/', '', lum, flags=re.S), 'Lumia pede arquivo de fora do pacote: no app instalado ele não existe'
names = sorted(set(re.findall(r'THREE\.([A-Za-z0-9_]+)', '\n'.join([t for _, t in partes] + [lum]))))
pedaco = lambda n, t: '<script type="text/plain" data-p="' + n + '">' + t.replace('THREE.', 'T3.') + '</script>\n'
peso = open('src/telas/tempos.json', encoding='utf8').read().strip()
pacote = lambda nome, d: '(window.__PAC=window.__PAC||{})["' + nome + '"]=' + json.dumps(d) + ';\n'
arquivos = lambda pasta: {p.split('/')[-1][:-4]: ('data:image/jpeg;base64,' if p.endswith('.jpg') else '') + b64(p) for p in sorted(glob.glob(pasta + '/*.*'))}
sempre = list(dados)
dados['ukhumar'] = pacote('ukhumar', {**arquivos('assets/ukhumar-nova'), 'gente_da_terra': ukh})
dados['ukharred'] = pacote('ukharred', arquivos('assets/ukhumar-arredores'))
dados['aurelia'] = pacote('aurelia', arquivos('assets/aurelia-nova'))
dados['aurelia-arredores'] = pacote('aurelia-arredores', arquivos('assets/aurelia-arredores'))
for _l in sorted(os.listdir('assets/europa')): dados['europa-' + _l] = pacote('europa-' + _l, arquivos('assets/europa/' + _l))  # Europa esquecida: um pacote por lugar e um das fotos
dados['derradeira'] = pacote('derradeira', arquivos('assets/derradeira-nova'))
dados['salmoura'] = pacote('salmoura', arquivos('assets/salmoura-nova'))
dados['leito'] = pacote('leito', arquivos('assets/leito'))  # fotos do calçamento das estradas
dados['teropolitata'] = pacote('teropolitata', arquivos('assets/teropolitata'))  # fotos de cal, pedra, telha, tábua e barro da cidade
dados['elysum'] = pacote('elysum', arquivos('assets/elysum'))  # seixo rolado das ruas; o tijolo vem do leito
dados['hrafnvik'] = pacote('hrafnvik', arquivos('assets/hrafnvik-nova'))
_f = arquivos('assets/ferrugal-nova')  # as fotos ficam à parte: a Vila do Nevoeiro usa as mesmas
dados['ferrugal'] = pacote('ferrugal', {'obra': _f.pop('obra')})
dados['ferrugal-fotos'] = pacote('ferrugal-fotos', _f)
dados['nevoeiro'] = pacote('nevoeiro', arquivos('assets/nevoeiro-nova'))
if os.path.isdir('assets/aldermere-nova'): dados['aldermere'] = pacote('aldermere', arquivos('assets/aldermere-nova'))  # em montagem, só com ?aldermere=nova
if os.path.isdir('assets/aldermere-casas'): dados['aldermere-casas'] = pacote('aldermere-casas', arquivos('assets/aldermere-casas'))  # as treze fotos das casas com dono (89zh2)
if os.path.isdir('assets/lagoa-nova'): dados['lagoa'] = pacote('lagoa', arquivos('assets/lagoa-nova'))  # píer, barco e ruína da Lagoa da Revelação
if os.path.isdir('assets/serras'): dados['serras'] = pacote('serras', arquivos('assets/serras'))  # escultura das montanhas
for _t in sorted(glob.glob('assets/trilha/*.m4a')): dados['trilha-' + _t.split('/')[-1][:-4]] = pacote('trilha-' + _t.split('/')[-1][:-4], {_t.split('/')[-1][:-4]: b64(_t)})  # trilha do mundo e da luta: uma peça por pacote
dados['instrumentos'] = pacote('instrumentos', {_t.split('/')[-1][:-4]: b64(_t) for _t in sorted(glob.glob('assets/instrumentos/*.m4a'))})  # notas soltas de instrumentos de verdade: só abre quando a música rara vai tocar
dados['corpo-tela'] = pacote('corpo-tela', arquivos('assets/corpo-tela'))  # gelo, gotas, lama, veia e rachadura dos efeitos do corpo na tela
dados['submerso'] = pacote('submerso', arquivos('assets/submerso'))  # areia, concha, crosta e cantaria do fundo do mar
dados['ferrugal-mina'] = pacote('ferrugal-mina', arquivos('assets/ferrugal-mina'))
dados['gundar'] = pacote('gundar', arquivos('assets/gundar'))
dados['cavaleiro'] = pacote('cavaleiro', arquivos('assets/cavaleiro'))
dados['vazios'] = pacote('vazios', arquivos('assets/vazios'))
dados['criacao'] = pacote('criacao', {p.split('/')[-1][:-5]: b64(p) for p in sorted(glob.glob('assets/criacao/*.webp'))})  # pinturas da criação de personagem: só abrem no Novo Jogo
_r = json.load(open('assets/rostos/rostos.json'))  # cabeças da criação: um pacote por rosto, docs/ROSTOS.md
for _n in _r: dados['rosto-' + _n] = pacote('rosto-' + _n, {'dados': _r[_n], _n: b64('assets/rostos/' + _n + '.bin'), **{_n + _k: 'data:image/jpeg;base64,' + b64('assets/rostos/' + _n + _k + '.jpg') for _k in ('-cor', '-nor', '-mas')}})
dados['guardas'] = pacote('guardas', arquivos('assets/guardas'))
dados['cacador'] = pacote('cacador', arquivos('assets/cacador'))
dados['emboscada'] = pacote('emboscada', arquivos('assets/emboscada'))
dados['mercenarios'] = pacote('mercenarios', arquivos('assets/mercenarios'))
dados['nevoa'] = pacote('nevoa', arquivos('assets/nevoa'))  # O que Anda na Névoa
dados['par'] = pacote('par', arquivos('assets/par'))  # o Conta-Olhos, O Que Puxa e a corda de braços
dados['esqueletos'] = pacote('esqueletos', arquivos('assets/esqueletos'))  # os quatro esqueletos e o cemitério de estrada
dados['caes'] = pacote('caes', arquivos('assets/caes'))  # Matilha Pestilenta e Bocas de fogo, a carniça e a casa queimada
dados['feras'] = pacote('feras', arquivos('assets/feras'))  # Urso Faminto e Javali atroz, o covil e o roçado
dados['mae'] = pacote('mae', arquivos('assets/mae'))  # Mãe do Charco e a cria
dados['carmesim'] = pacote('carmesim', arquivos('assets/carmesim'))  # o primeiro dragão e a torre queimada
dados['montarias'] = pacote('montarias', arquivos('assets/montarias'))  # drake, quimera e as asas do cavalo de chama
dados['negro'] = pacote('negro', arquivos('assets/negro'))  # o Dragão Negro
dados['ogro'] = pacote('ogro', arquivos('assets/ogro'))  # o Ogro e as peças da pedreira
for _v in sorted(glob.glob('assets/vestes/*.json')):  # armaduras feitas dos modelos: um pacote por peça, só abre quando se veste
    _n = _v.split('/')[-1][:-5]; dados['veste-' + _n] = pacote('veste-' + _n, {'dados': json.load(open(_v)), 'bin': b64(_v[:-5] + '.bin'), **{k: jpg(_v[:-5] + '-' + k + '.jpg') for k in ('cor', 'nor', 'orm') if os.path.exists(_v[:-5] + '-' + k + '.jpg')}})
dados['mortos'] = pacote('mortos', arquivos('assets/mortos'))  # Afogado de margem e Enforcado de estrada, a árvore dos enforcados
dados['fantasmas'] = pacote('fantasmas', arquivos('assets/fantasmas'))  # Memória, Eco e Remorso, e as peças dos três lugares
for _b in sorted(glob.glob('assets/fauna/*.bin')): dados['fauna-' + _b.split('/')[-1][:-4]] = pacote('fauna-' + _b.split('/')[-1][:-4], {'corpo': b64(_b)})  # um bicho por pacote: abre quando o primeiro aparece
dados['cavalo'] = pacote('cavalo', arquivos('assets/cavalo'))  # o Cavalo, quatro tipos, e o abrigo
dados['nevoeiro-salas'] = pacote('nevoeiro-salas', arquivos('assets/nevoeiro-salas'))
dados['ferrugal-salas'] = pacote('ferrugal-salas', arquivos('assets/ferrugal-salas'))
_lu = ['aurelia-nova/sandstone_blocks_05_', 'aurelia-nova/sandstone_blocks_08_', 'aurelia-nova/weathered_brown_planks_', 'ferrugal-nova/rocha-', 'ferrugal-nova/pedra-', 'ferrugal-nova/terra-', 'ferrugal-nova/ferro-']
dados['lumia'] = pacote('lumia', {**{(p + k).split('/')[-1]: jpg('assets/' + p + k + '.jpg') for p in _lu for k in 'cn'}, 'ceu': jpg('previas/lumia/dados/ceu.jpg'), 'manto': b64('previas/lumia/dados/manto.bin')}) + 'window.__PAC.lumia.fabrica=' + lum + ';\n'  # a cidade do Profeta: abre em 'tp lumia'
_cp = {'pedra': ('teropolitata/pedra-c', 'teropolitata/pedra-n'), 'lisa': ('ferrugal-nova/pedra-c', 'ferrugal-nova/pedra-n'), 'laje': ('leito/laje-c', 'leito/laje-n'), 'tijolo': ('ferrugal-nova/tijolo-c', 'ferrugal-nova/tijolo-n'), 'ferro': ('ferrugal-nova/ferro-c', 'ferrugal-nova/ferro-n')}
_cd = {'tijoloc': ('teropolitata/barro-c', 'teropolitata/barro-n'), 'rocha': ('ferrugal-nova/rocha-c', 'ferrugal-nova/rocha-n'), 'lodo': ('salmoura-nova/brown_mud_03_c', 'salmoura-nova/brown_mud_03_n'), 'madeira': ('leito/prancha-c', 'leito/prancha-n')}
_ft = lambda d: {k + s: jpg('assets/' + a[i] + '.jpg') for k, a in d.items() for i, s in enumerate(('-c', '-n'))}
dados['comportas-fotos'] = pacote('comportas-fotos', _ft(_cp))  # Casa das Comportas: fotos que a porta e o fundo dividem
# A obra de cada masmorra grande vai comprimida: o jogo abre com DecompressionStream (89zzy4-masmorra-zona.js)
gz = lambda p: base64.b64encode(gzip.compress(open(p, 'rb').read(), 9, mtime=0)).decode()
dados['masmorra-fotos'] = pacote('masmorra-fotos', _ft(_cd))  # o resto das fotos, que só o lado de dentro usa
for _m in ('comportas', 'degelo', 'aures', 'riscado', 'igreja-de-baixo', 'sumidouro'):
    if os.path.exists(f'assets/{_m}/obra.bin'):
        dados[_m + '-porta'] = pacote(_m + '-porta', {'porta': gz(f'assets/{_m}-porta/porta.bin')})
        dados[_m + '-fundo'] = pacote(_m + '-fundo', {'obra': gz(f'assets/{_m}/obra.bin')})
# Sons da introdução e do título: carga.html pede este arquivo antes de todos os outros.
dados['intro'] = 'window.__INTRO=' + json.dumps({**{p.split('/')[-1].split('.')[0]: b64(p) for p in sorted(glob.glob('assets/telas/intro/*.*'))},
    'marca': b64('assets/telas/logo/marca.png'), 'logoBrasa': b64('assets/telas/logo/brasa.png'), 'logoBranco': b64('assets/telas/logo/branco.svg')}) + ';\n'
inline = '<script>window.__DADOS=' + json.dumps(sempre) + '</script>\n'
inline += '<script>\n' + three + '\nconst T3={' + ','.join(names) + '};window.__CHUNK0={...ShaderChunk};\n</script>\n'  # os pedaços originais de shader: Lumia desenha com eles
inline += ''.join(pedaco(n, t) for n, t in partes) + '<script>__carga.monta(' + peso + ');</script>'
html = re.sub(r'<script type="importmap">.*?</script>\s*', '', html, flags=re.S)
m = re.search(r'<script type="module">.*?</script>', html, re.S)
html = html[:m.start()] + inline + html[m.end():]
carga = re.sub(r'\{\{([\w-]+)\}\}', lambda k: jpg('assets/telas/' + k.group(1) + '.jpg'), open('src/telas/carga.html', encoding='utf8').read())
carga = carga.replace('/*@LOGO@*/', open('src/telas/logo.js', encoding='utf8').read())
carga = carga.replace('/*@INTRO@*/', open('src/telas/intro.js', encoding='utf8').read())
html = html.replace('<body>', '<body>\n' + carga, 1)
os.makedirs('mac/app/dados', exist_ok=True)
for p in glob.glob('mac/app/dados/*.js'):
    if p.split('/')[-1][:-3] not in dados: os.remove(p)
for n, t in dados.items():
    p = 'mac/app/dados/' + n + '.js'
    if not os.path.exists(p) or open(p, encoding='utf8').read() != t: open(p, 'w', encoding='utf8').write(t)
# A introdução e o laço do lago são vídeos soltos: tocam enquanto o jogo monta, sem pesar no HTML.
for n in ('intro.mp4', 'lago.mp4'):
    if not os.path.exists('mac/app/dados/' + n) or not filecmp.cmp('assets/telas/' + n, 'mac/app/dados/' + n, shallow=False):
        shutil.copyfile('assets/telas/' + n, 'mac/app/dados/' + n)
# Um PNG por item, solto: só o que aparece na tela é lido.
os.makedirs('mac/app/dados/plantas', exist_ok=True)  # as plantas das cidades no mapa: folhas prontas, abertas só quando pedidas
for p in glob.glob('assets/plantas/*.jpg'):
    n = 'mac/app/dados/plantas/' + p.split('/')[-1]
    if not os.path.exists(n) or not filecmp.cmp(p, n, shallow=False): shutil.copyfile(p, n)
os.makedirs('mac/app/dados/itens', exist_ok=True)
_ic = sorted(p.split('/')[-1] for p in glob.glob('assets/itens/*.png'))
for p in glob.glob('mac/app/dados/itens/*'):
    if p.split('/')[-1] not in _ic: os.remove(p)
for n in _ic:
    if not os.path.exists('mac/app/dados/itens/' + n) or not filecmp.cmp('assets/itens/' + n, 'mac/app/dados/itens/' + n, shallow=False):
        shutil.copyfile('assets/itens/' + n, 'mac/app/dados/itens/' + n)
html = html.replace('/*@PLANTAS@*/{}', open('assets/plantas/quadros.json', encoding='utf8').read().strip())
html = html.replace('/*@ITENS@*/[]', json.dumps([n[:-4] for n in _ic]))
os.makedirs('mac/app/dados/hud', exist_ok=True)
for p in glob.glob('assets/hud/*.jpg') + glob.glob('assets/hud/*.png'):
    q = 'mac/app/dados/hud/' + p.split('/')[-1]
    if not os.path.exists(q) or not filecmp.cmp(p, q, shallow=False): shutil.copyfile(p, q)
# O app que baixa os dados (mac/main-novo.js) confere cada arquivo pelo tamanho: a lista sai daqui, para nunca ficar velha.
_man = sorted((os.path.relpath(os.path.join(d, f), 'mac/app/dados').replace(os.sep, '/'), os.path.getsize(os.path.join(d, f)))
              for d, _, fs in os.walk('mac/app/dados') for f in fs if not f.startswith('.'))
_novo = open('mac/main-novo.js', encoding='utf8').read()
_novo, _n = re.subn(r'(const MANIFESTO=\[/\*@MANIFESTO@\*/).*?\n\];', lambda k: k.group(1) + '\n' + ',\n'.join(json.dumps(list(i), ensure_ascii=False) for i in _man) + '\n];', _novo, flags=re.S)
assert _n == 1, 'mac/main-novo.js sem a marca do MANIFESTO'
open('mac/main-novo.js', 'w', encoding='utf8').write(_novo)
# O index.html da raiz usa a mesma pasta de dados, para não guardar tudo em dobro.
for out, base in (('index.html', 'mac/app/dados/'), ('mac/app/index.html', 'dados/')):
    open(out, 'w', encoding='utf8').write(html.replace('@DADOS@', base))
print('html:', len(html) // 1024, 'KB; dados:', ', '.join(n + ' ' + str(len(t) // 1024) + ' KB' for n, t in dados.items()))
