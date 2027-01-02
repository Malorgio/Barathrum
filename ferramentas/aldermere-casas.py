#!/usr/bin/env python3
"""Fotos das casas de Aldermere com dono (src/v8/89zh2-aldermere-casas.js). Gera assets/aldermere-casas/: treze folhas de cor (1024)
e de relevo (512), na ordem da lista F do módulo. Nada é baixado: são cópias CC0 (Poly Haven) que o projeto já tem; a última folha,
a das tabuletas de ofício, é desenhada aqui. Depois: python3 build.py."""
import math, os, random
from PIL import Image, ImageChops, ImageDraw, ImageFilter
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
D = 'assets/aldermere-casas/'; os.makedirs(D, exist_ok=True)
N, M = 1024, 512
# nome, cor, relevo, quanto de cor da foto fica, claridade média que a folha passa a ter (0 a 255), corte de cima
F = [('pedra', 'ferrugal-nova/alven-c', 'ferrugal-nova/alven-n', .55, 104, 0),
     ('bruta', 'elysum/bruta-c', 'elysum/bruta-n', .6, 104, 0),
     ('cantaria', 'aldermere-nova/sandstone_blocks_05_c', 'aldermere-nova/sandstone_blocks_05_n', .35, 128, 0),
     ('tijolo', 'aldermere-nova/castle_brick_02_red_c', 'aldermere-nova/castle_brick_02_red_n', .62, 88, 0),
     ('cal', 'ferrugal-nova/reboco-c', 'ferrugal-nova/reboco-n', .35, 150, 0),
     ('barro', 'derradeira-nova/rough_plaster_broken_diff', 'derradeira-nova/rough_plaster_broken_nor_gl', .30, 150, 0),
     ('viga', 'salmoura-nova/rough_wood_c', 'salmoura-nova/rough_wood_n', .7, 104, 0),
     ('tabua', 'salmoura-nova/wood_planks_grey_c', 'salmoura-nova/wood_planks_grey_n', .45, 104, 0),
     ('ardosia', 'ferrugal-nova/telhado-c', 'ferrugal-nova/telhado-n', .6, 104, .066),
     ('telha', 'salmoura-nova/roof_tiles_14_c', 'salmoura-nova/roof_tiles_14_n', .8, 92, 0),
     ('telhaNova', 'derradeira-nova/clay_roof_tiles_03_diff', 'derradeira-nova/clay_roof_tiles_03_nor_gl', .55, 92, 0),
     ('palha', 'nevoeiro-nova/palha-c', 'nevoeiro-nova/palha-n', .5, 100, 0)]
def folha(p, t, corte):
    im = Image.open('assets/' + p + '.jpg').convert('RGB')
    if corte: im = im.crop((0, int(im.height * corte), im.width, im.height))
    return im.resize((t, t), Image.LANCZOS)
def tom(im, sat, alvo):
    c = im.convert('L'); im = Image.blend(Image.merge('RGB', (c, c, c)), im, sat)
    h = c.histogram(); m = sum(i * v for i, v in enumerate(h)) / sum(h); k = alvo / m
    return im.point(lambda v: min(255, int(v * k if v * k < 200 else 200 + (v * k - 200) * .45)))
for i, (n, c, r, sat, alvo, corte) in enumerate(F):
    tom(folha(c, N, corte), sat, alvo).save(f'{D}{i:02d}-{n}-c.jpg', quality=84)
    folha(r, M, corte).save(f'{D}{i:02d}-{n}-n.jpg', quality=88)

# ---- tabuletas: dezesseis emblemas de ofício, pintados à mão em tábua velha. Desenho próprio, sem marca de ninguém ----
S = 1024; Q = 4  # cada emblema nasce em 1024 e desce para 256
OSSO, OCRE, SANGUE, ANIL, MUSGO = (206, 192, 160), (186, 136, 62), (122, 42, 32), (62, 84, 108), (92, 100, 62)
def P(d, pts, c): d.polygon([(x * S, y * S) for x, y in pts], fill=c)
def E_(d, x, y, rx, ry, c): d.ellipse([(x - rx) * S, (y - ry) * S, (x + rx) * S, (y + ry) * S], fill=c)
def L_(d, pts, c, w): d.line([(x * S, y * S) for x, y in pts], fill=c, width=int(w * S), joint='curve')
def R_(d, a, b, c, e, k): d.rectangle([a * S, b * S, c * S, e * S], fill=k)
FU = (0, 0, 0, 0)
def sino(d): P(d, [(.5 + math.copysign(1, s) * (.10 + .20 * t ** 3 + (.05 if t > .93 else 0)), .24 + .42 * t) for s in (-1, 1) for t in ([i / 20 for i in range(21)] if s < 0 else [i / 20 for i in range(20, -1, -1)])], OCRE); E_(d, .5, .25, .10, .06, OCRE); E_(d, .5, .72, .05, .05, OCRE); L_(d, [(.5, .30), (.46, .45), (.53, .52), (.48, .66)], FU, .018); R_(d, .44, .15, .56, .20, OCRE)
def fuso(d): P(d, [(.5, .12), (.60, .42), (.5, .86), (.40, .42)], OSSO); E_(d, .5, .55, .17, .05, OCRE); [L_(d, [(.42, .34 + k * .045), (.58, .31 + k * .045)], SANGUE, .016) for k in range(4)]; L_(d, [(.58, .32), (.74, .25), (.80, .45), (.70, .66), (.80, .84)], SANGUE, .016)
def tina(d): P(d, [(.22, .52), (.78, .52), (.70, .86), (.30, .86)], OCRE); R_(d, .22, .60, .78, .635, FU); R_(d, .25, .74, .75, .775, FU); E_(d, .5, .53, .28, .05, ANIL); R_(d, .43, .30, .59, .53, ANIL); [d.rounded_rectangle([(.42 + k * .046) * S, (.14 + a) * S, (.458 + k * .046) * S, .36 * S], .018 * S, fill=ANIL) for k, a in enumerate((.05, .01, 0, .03))]; L_(d, [(.60, .42), (.68, .30)], ANIL, .04)
def pao(d): E_(d, .5, .55, .32, .22, OCRE); [L_(d, [(.32 + k * .12, .44), (.38 + k * .12, .62)], FU, .026) for k in range(3)]; P(d, [(.24, .80), (.76, .80), (.72, .85), (.28, .85)], OSSO); L_(d, [(.5, .28), (.46, .20), (.53, .15), (.49, .08)], OSSO, .018)
def pena(d): P(d, [(.74, .12), (.66, .40), (.44, .66), (.36, .68), (.40, .50), (.56, .26)], OSSO); L_(d, [(.72, .15), (.40, .62), (.28, .84)], FU, .012); L_(d, [(.42, .60), (.28, .84)], OSSO, .02); R_(d, .24, .85, .78, .875, OCRE); [R_(d, .46, .74 + k * .035, .78 - k * .05, .75 + k * .035, OCRE) for k in range(3)]
def pele(d): P(d, [(.30, .22), (.40, .30), (.60, .30), (.70, .22), (.74, .34), (.66, .44), (.67, .62), (.76, .74), (.68, .80), (.56, .72), (.5, .86), (.44, .72), (.32, .80), (.24, .74), (.33, .62), (.34, .44), (.26, .34)], OCRE); [L_(d, l, OSSO, .016) for l in ([(.16, .12), (.16, .90)], [(.84, .12), (.84, .90)], [(.12, .15), (.88, .15)], [(.12, .88), (.88, .88)], [(.30, .22), (.16, .18)], [(.70, .22), (.84, .18)], [(.24, .74), (.16, .84)], [(.76, .74), (.84, .84)])]
def vela(d): R_(d, .42, .40, .58, .80, OSSO); E_(d, .40, .56, .025, .07, OSSO); E_(d, .60, .50, .02, .05, OSSO); P(d, [(.5, .12), (.57, .28), (.5, .36), (.43, .28)], OCRE); E_(d, .5, .28, .03, .045, SANGUE); R_(d, .28, .80, .72, .85, OCRE); E_(d, .46, .52, .016, .024, FU); E_(d, .54, .52, .016, .024, FU)
def peixe(d): E_(d, .46, .5, .27, .13, OSSO); P(d, [(.68, .5), (.86, .36), (.82, .5), (.86, .64)], OSSO); E_(d, .30, .47, .022, .022, FU); [L_(d, [(.42 + k * .08, .40), (.45 + k * .08, .5), (.42 + k * .08, .60)], FU, .012) for k in range(3)]; L_(d, [(.14, .10), (.14, .58), (.20, .66), (.26, .60), (.25, .54)], OCRE, .022)
def barca(d): P(d, [(.14, .58), (.86, .58), (.74, .76), (.26, .76)], OCRE); R_(d, .485, .16, .515, .58, OSSO); P(d, [(.53, .18), (.80, .50), (.53, .50)], SANGUE); P(d, [(.47, .24), (.47, .50), (.26, .50)], OSSO); [L_(d, [(.12 + k * .26, .84), (.19 + k * .26, .80), (.26 + k * .26, .84)], ANIL, .02) for k in range(3)]
def ferro(d): P(d, [(.22, .34), (.58, .34), (.58, .28), (.70, .28), (.70, .50), (.58, .50), (.58, .44), (.22, .44)], OSSO); P(d, [(.38, .44), (.46, .44), (.44, .62), (.36, .62)], OCRE); P(d, [(.20, .66), (.80, .66), (.66, .74), (.60, .74), (.64, .86), (.34, .86), (.40, .74), (.30, .72)], OSSO)
def barril(d): d.rounded_rectangle([.28 * S, .24 * S, .72 * S, .86 * S], .10 * S, fill=OCRE); [R_(d, .26, y, .74, y + .03, FU) for y in (.34, .53, .72)]; [E_(d, x, y, r, r, OSSO) for x, y, r in ((.34, .22, .08), (.48, .18, .10), (.62, .22, .08))]; E_(d, .66, .34, .03, .07, OSSO)
def ervas(d): P(d, [(.26, .52), (.74, .52), (.68, .78), (.60, .84), (.40, .84), (.32, .78)], OSSO); L_(d, [(.60, .52), (.78, .20)], OCRE, .05); [P(d, [(x, .50), (x - .06 * s, .36), (x - .02 * s, .18), (x + .05 * s, .34)], MUSGO) for x, s in ((.34, 1), (.45, -1), (.53, 1))]; R_(d, .28, .60, .72, .615, FU)
def chave(d): E_(d, .5, .26, .13, .13, OCRE); E_(d, .5, .26, .06, .06, FU); R_(d, .47, .38, .53, .86, OCRE); R_(d, .53, .70, .66, .74, OCRE); R_(d, .53, .79, .70, .84, OCRE)
def pesos(d): R_(d, .485, .14, .515, .82, OSSO); R_(d, .34, .82, .66, .86, OSSO); L_(d, [(.18, .30), (.82, .24)], OSSO, .025); [(L_(d, [(x, y), (x - .10, .56 + e), (x + .10, .56 + e), (x, y)], OCRE, .010), E_(d, x, .57 + e, .12, .04, OCRE)) for x, y, e in ((.20, .30, .05), (.80, .24, -.02))]
def carneiro(d): E_(d, .5, .50, .15, .21, OSSO); [(E_(d, .5 + s * .24, .42, .15, .17, OCRE), E_(d, .5 + s * .24, .44, .08, .10, FU), E_(d, .5 + s * .23, .47, .045, .055, OCRE)) for s in (-1, 1)]; [E_(d, .5 + x, .30 + y, .07, .06, OSSO) for x, y in ((-.08, 0), (0, -.03), (.08, 0))]; [E_(d, .5 + s * .07, .47, .016, .026, FU) for s in (-1, 1)]; P(d, [(.46, .64), (.54, .64), (.5, .69)], FU)
def corvo(d): P(d, [(.16, .40), (.30, .30), (.42, .32), (.62, .50), (.86, .70), (.62, .70), (.44, .66), (.32, .52), (.30, .42)], OSSO); E_(d, .33, .36, .018, .018, FU); L_(d, [(.46, .66), (.44, .80)], OSSO, .018); L_(d, [(.54, .68), (.54, .80)], OSSO, .018); P(d, [(.30, .80), (.70, .80), (.64, .90), (.36, .90)], OCRE)
EM = [sino, fuso, tina, pao, pena, pele, vela, peixe, barca, ferro, barril, ervas, chave, pesos, carneiro, corvo]
tab = Image.open(f'{D}07-tabua-c.jpg'); random.seed(1611)
ru = ImageChops.blend(Image.effect_noise((256, 256), 90).filter(ImageFilter.GaussianBlur(1.3)).resize((N, N), Image.BICUBIC), Image.effect_noise((N, N), 90).filter(ImageFilter.GaussianBlur(1.1)), .45)
pano = Image.new('RGB', (N, N)); alt = Image.new('L', (N, N), 128)
for i, g in enumerate(EM):
    im = Image.new('RGBA', (S, S), FU); g(ImageDraw.Draw(im)); t = N // Q; im = im.resize((t, t), Image.LANCZOS); x, y = i % Q * t, i // Q * t
    f = tab.crop((x, y, x + t, y + t)); fundo = [(70, 30, 24), (40, 50, 58), (58, 52, 30), (34, 30, 27)][(i * 7 // 3) % 4]
    f = Image.blend(ImageChops.multiply(f, Image.new('RGB', (t, t), (190, 176, 158))), Image.new('RGB', (t, t), fundo), .52)
    gasto = ru.crop((x, y, x + t, y + t)).point(lambda v: 0 if v < 108 else 255 if v > 117 else int((v - 108) * 28)); a = ImageChops.multiply(im.getchannel('A'), gasto)
    f.paste(ImageChops.multiply(im.convert('RGB'), Image.merge('RGB', [f.convert('L').point(lambda v: min(255, 150 + v))] * 3)), (0, 0), a)
    d = ImageDraw.Draw(f); d.rectangle([5, 5, t - 6, t - 6], outline=(26, 21, 17), width=5); d.rectangle([12, 12, t - 13, t - 13], outline=(120, 96, 56), width=2); pano.paste(f, (x, y)); alt.paste(Image.blend(tab.crop((x, y, x + t, y + t)).convert('L'), a, .35), (x, y))
pano.save(f'{D}12-tabuleta-c.jpg', quality=90)
h = alt.resize((M, M), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.6)); b = h.load(); n = Image.new('RGB', (M, M)); w = n.load()
for y in range(M):
    for x in range(M):
        dx = (b[(x + 1) % M, y] - b[x - 1, y]) * .010; dy = (b[x, (y + 1) % M] - b[x, y - 1]) * .010; l = 1 / math.sqrt(dx * dx + dy * dy + 1)
        w[x, y] = (int(127.5 - dx * l * 127), int(127.5 + dy * l * 127), int(127.5 + l * 127))
n.save(f'{D}12-tabuleta-n.jpg', quality=88)
print('ok', sum(os.path.getsize(D + p) for p in os.listdir(D)) // 1024, 'KB')
