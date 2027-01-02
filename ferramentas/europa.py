"""Europa esquecida: do que a página de assar gravou para o jogo.
Passos: python3 ferramentas/europa/leve.py; servidor (ferramentas/servidor.py) e assa('lugar') em ferramentas/europa/assar.html; depois este arquivo.
Grava assets/europa/{lugar}/obra.bin (cópias, malhas, grade), as fotos usadas em 512 px, e src/v8/16u-europa-chao.js (o chão, que o jogo lê já ao abrir)."""
import json, os, re, subprocess, base64, glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
A = 'ferramentas/assados/'; D = 'assets/europa/'; os.makedirs(D, exist_ok=True)
PAR = {}
s = open('previas/europa-esquecida/comum.js', encoding='utf8').read()
for k, c, n in re.findall(r"(\w+):\['([^']+)','([^']+)'\]", s[s.index('const PAR='):s.index('export const VENTO')]): PAR[k] = (c, n)
ORDEM = ['torre', 'horreos', 'oratorio', 'lacustre', 'turfa', 'casaturfa', 'anel', 'igreja', 'kulla', 'stecci',
         # segunda e terceira levas (31/12/2026)
         'torrep', 'garran', 'banidos', 'laje', 'patio', 'juizo', 'salina', 'desertor', 'sede', 'cavaleiro', 'cavada', 'cincotorres', 'tora', 'gadofora', 'imposto',
         'torrec', 'celas', 'cruz', 'broch', 'espelho', 'filas', 'colunas', 'cisterna', 'estaca', 'pavilhao', 'debaixo', 'ermida',
         # os seis ajustados (01/01/2027)
         'janelas', 'rocha', 'ferrolhos', 'cones', 'cai', 'hortafria']
L = [l for l in ORDEM if os.path.exists(A + 'europa-%s.json' % l)]
for f in glob.glob(D + '*/*'):
    if not f.startswith(D + 'fotos/'): os.remove(f)  # as fotos já feitas ficam: refazer muda o arquivo sem mudar a foto
fotos, chao = set(), []
for l in L:
    j = json.load(open(A + 'europa-%s.json' % l)); h = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode()
    h += b' ' * (-(4 + len(h)) % 4)
    os.makedirs(D + l, exist_ok=True); open(D + l + '/obra.bin', 'wb').write(len(h).to_bytes(4, 'little') + h + open(A + 'europa-%s.bin' % l, 'rb').read())
    fotos |= {m[0] for m in j['mats']}; c = json.load(open(A + 'europa-%s-chao.json' % l)); chao.append(c)
    c['B'] = [n for n in j['notas'] if n[0] in ('corvo', 'ovelha')]
    c['S'] = [[n[1], round(n[2] + j['y0'], 2), n[3], n[4]] for n in j['notas'] if n[0] == 'fumaca']
    # chama: lareira grande ou vela. x, altura no mundo, z, tamanho, luz, alcance
    c['F'] = [[f[0], round(f[1] + j['y0'], 2), f[2]] + ([.34, 14, 14] if f[3] >= 3 and l == 'casaturfa' else [.1, 7, 12]) for f in j['fogos']]
os.makedirs(D + 'fotos', exist_ok=True)
for f in glob.glob(D + 'fotos/*'):
    if f.split('/f_')[-1].rsplit('_', 1)[0] not in fotos: os.remove(f)
for k in sorted(fotos):
    if k not in PAR and os.path.exists(A + 'pint-%s.jpg' % k):  # pintura feita na prévia: a tela vira a foto, e o relevo é liso
        from PIL import Image
        im = Image.open(A + 'pint-%s.jpg' % k).convert('RGB'); im.thumbnail((1024, 1024)); im.save(D + 'fotos/f_%s_c.jpg' % k, quality=82)
        Image.new('RGB', (8, 8), (128, 128, 255)).save(D + 'fotos/f_%s_n.jpg' % k, quality=95)
        continue
    for t, f in zip('cn', PAR[k]):
        out = D + 'fotos/f_%s_%s.jpg' % (k, t)
        if os.path.exists(out): continue
        try: subprocess.run(['sips', '-Z', '512', '-s', 'format', 'jpeg', '-s', 'formatOptions', '72', 'assets/%s.jpg' % f, '--out', out], check=True, stdout=subprocess.DEVNULL)
        except FileNotFoundError:  # sem sips (fora do Mac): a mesma redução com o Pillow
            from PIL import Image
            im = Image.open('assets/%s.jpg' % f).convert('RGB'); im.thumbnail((512, 512)); im.save(out, quality=72)
with open('src/v8/16u-europa-chao.js', 'w', encoding='utf8') as f:
    f.write('/* GERADO por ferramentas/europa.py: o chão dos lugares da Europa esquecida. Altura em 2 cm; caminho e capim em 4 bits. */\nV8.europaChao=' + json.dumps(chao, separators=(',', ':')) + ';\n')
print(len(L), 'lugares;', len(fotos), 'pares de foto;', sum(os.path.getsize(x) for x in glob.glob(D + '*/*')) // 1024, 'KB;', os.path.getsize('src/v8/16u-europa-chao.js') // 1024, 'KB de chão')
