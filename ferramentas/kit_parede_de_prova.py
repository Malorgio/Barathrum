"""Kit modular, fase 2: parede de prova (enxaimel 2 x 3 m sobre fundação de pedra de 1 m).
Gera a cena no Blender e renderiza as vistas em PNG. Materiais procedurais provisórios, sem foto.
Uso: pip install bpy (Blender 5.3) e então
  OUT=PASTA python3 -I ferramentas/kit_parede_de_prova.py
Variáveis: OUT (pasta de saída), RESSCALE (escala da resolução), SAMPLES (amostras do Cycles),
VIEWS (frontal,tres_quartos,detalhe,detalhe_beiral), HAIR (densidade da palha)."""
import bpy, bmesh, math, random, os, sys
from mathutils import Vector, noise as mn

OUT = os.environ.get("OUT", os.path.join(os.getcwd(), "parede-de-prova"))
RES = float(os.environ.get("RESSCALE", "1.0"))
SAMPLES = int(os.environ.get("SAMPLES", "128"))
VIEWS = os.environ.get("VIEWS", "frontal,tres_quartos,detalhe,detalhe_beiral").split(",")
HAIR = float(os.environ.get("HAIR", "1.0"))
os.makedirs(OUT, exist_ok=True)
random.seed(11)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------------------------------------------------------------- node helpers
class NB:
    def __init__(self, mat):
        self.nt = mat.node_tree
        self.nt.nodes.clear()
        self.x = 0
    def node(self, t, **kw):
        n = self.nt.nodes.new(t)
        n.location = (self.x, 0); self.x += 30
        for k, v in kw.items():
            setattr(n, k, v)
        return n
    def link(self, sock, target):
        if isinstance(sock, (int, float)):
            target.default_value = sock
        elif isinstance(sock, tuple):
            target.default_value = sock if len(target.default_value) == len(sock) else (*sock, 1.0)
        else:
            self.nt.links.new(sock, target)
    def inp(self, n, name, typ=None):
        for s in n.inputs:
            if s.name == name and (typ is None or s.type == typ):
                return s
        raise KeyError(name)
    def out(self, n, name, typ=None):
        for s in n.outputs:
            if s.name == name and (typ is None or s.type == typ):
                return s
        raise KeyError(name)
    def math(self, op, a, b=0.0, c=0.0, clamp=False):
        n = self.node("ShaderNodeMath", operation=op, use_clamp=clamp)
        self.link(a, n.inputs[0]); self.link(b, n.inputs[1]); self.link(c, n.inputs[2])
        return n.outputs[0]
    def vmath(self, op, a, b=(0, 0, 0), sc=1.0):
        n = self.node("ShaderNodeVectorMath", operation=op)
        self.link(a, n.inputs[0]); self.link(b, n.inputs[1])
        if op == "SCALE": self.link(sc, n.inputs[3])
        return n.outputs[1] if op in ("DOT_PRODUCT", "LENGTH", "DISTANCE") else n.outputs[0]
    def sep(self, v):
        n = self.node("ShaderNodeSeparateXYZ"); self.link(v, n.inputs[0]); return n.outputs
    def comb(self, x, y, z):
        n = self.node("ShaderNodeCombineXYZ")
        self.link(x, n.inputs[0]); self.link(y, n.inputs[1]); self.link(z, n.inputs[2]); return n.outputs[0]
    def coord(self, kind="Object"):
        return self.out(self.node("ShaderNodeTexCoord"), kind)
    def geo(self, name):
        return self.out(self.node("ShaderNodeNewGeometry"), name)
    def objrand(self):
        return self.out(self.node("ShaderNodeObjectInfo"), "Random")
    def noise(self, v, scale, detail=4, rough=0.55, dist=0.0, dims="3D"):
        n = self.node("ShaderNodeTexNoise"); n.noise_dimensions = dims
        self.link(v, n.inputs["Vector"]); n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = detail; n.inputs["Roughness"].default_value = rough
        n.inputs["Distortion"].default_value = dist
        return n.outputs["Fac"]
    def voronoi(self, v, scale, feature="F1", rand=1.0, outname="Distance"):
        n = self.node("ShaderNodeTexVoronoi", feature=feature)
        self.link(v, n.inputs["Vector"]); n.inputs["Scale"].default_value = scale
        n.inputs["Randomness"].default_value = rand
        return n.outputs[outname]
    def mapv(self, v, scale=(1, 1, 1), loc=(0, 0, 0)):
        return self.vmath("ADD", self.vmath("MULTIPLY", v, scale), loc)
    def ramp(self, fac, stops):
        n = self.node("ShaderNodeValToRGB")
        cr = n.color_ramp
        while len(cr.elements) > 1: cr.elements.remove(cr.elements[-1])
        cr.elements[0].position = stops[0][0]; cr.elements[0].color = (*stops[0][1], 1)
        for p, c in stops[1:]:
            e = cr.elements.new(p); e.color = (*c, 1)
        self.link(fac, n.inputs[0])
        return n.outputs[0]
    def mix(self, fac, a, b, blend="MIX"):
        n = self.node("ShaderNodeMix", data_type="RGBA", blend_type=blend, clamp_factor=True)
        self.link(fac, self.inp(n, "Factor", "VALUE"))
        self.link(a, self.inp(n, "A", "RGBA")); self.link(b, self.inp(n, "B", "RGBA"))
        return self.out(n, "Result", "RGBA")
    def mixf(self, fac, a, b):
        n = self.node("ShaderNodeMix", data_type="FLOAT", clamp_factor=True)
        self.link(fac, self.inp(n, "Factor", "VALUE"))
        self.link(a, self.inp(n, "A", "VALUE")); self.link(b, self.inp(n, "B", "VALUE"))
        return self.out(n, "Result", "VALUE")
    def smooth(self, x, e0, e1):
        n = self.node("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
        self.link(x, n.inputs["Value"]); n.inputs["From Min"].default_value = e0
        n.inputs["From Max"].default_value = e1
        return n.outputs["Result"]
    def bump(self, h, strength=1.0, dist=0.01, normal=None):
        n = self.node("ShaderNodeBump")
        self.link(h, n.inputs["Height"]); n.inputs["Strength"].default_value = strength
        n.inputs["Distance"].default_value = dist
        if normal is not None: self.link(normal, n.inputs["Normal"])
        return n.outputs["Normal"]
    def ao(self, dist=0.05, only_local=True):
        n = self.node("ShaderNodeAmbientOcclusion", only_local=only_local, samples=8)
        n.inputs["Distance"].default_value = dist
        return n.outputs["AO"]
    def bsdf(self, color, rough, normal=None, spec=0.5, **extra):
        n = self.node("ShaderNodeBsdfPrincipled")
        self.link(color, n.inputs["Base Color"]); self.link(rough, n.inputs["Roughness"])
        n.inputs["Specular IOR Level"].default_value = spec
        if normal is not None: self.link(normal, n.inputs["Normal"])
        for k, v in extra.items(): self.link(v, n.inputs[k])
        return n
    def output(self, shader, disp=None, disp_scale=1.0, volume=None):
        o = self.node("ShaderNodeOutputMaterial", target="CYCLES")
        if shader is not None: self.link(shader.outputs[0] if hasattr(shader, "outputs") else shader, o.inputs["Surface"])
        if disp is not None:
            d = self.node("ShaderNodeDisplacement")
            self.link(disp, d.inputs["Height"]); d.inputs["Midlevel"].default_value = 0.0
            d.inputs["Scale"].default_value = disp_scale
            self.link(d.outputs[0], o.inputs["Displacement"])
        if volume is not None: self.link(volume.outputs[0], o.inputs["Volume"])
        return o

def newmat(name, disp=False):
    m = bpy.data.materials.new(name); m.use_nodes = True
    if disp: m.displacement_method = "BOTH"
    else: m.displacement_method = "BUMP"
    return m, NB(m)

def C(r, g, b): return (r, g, b)

# ---------------------------------------------------------------- materiais
# Pedra da fundação: fiada irregular, umidade de baixo, musgo no topo e na base
def mat_stone():
    m, n = newmat("pedra_fundacao")
    P = n.coord("Object"); W = n.geo("Position"); N = n.geo("Normal")
    seed = n.math("MULTIPLY", n.objrand(), 97.0)
    Pv = n.vmath("ADD", P, n.comb(seed, seed, seed))
    big = n.noise(Pv, 3.0, 6, 0.6)
    fine = n.noise(Pv, 28.0, 8, 0.65)
    vein = n.voronoi(Pv, 9.0, "DISTANCE_TO_EDGE")
    tone = n.math("ADD", n.math("MULTIPLY", n.objrand(), 0.5), n.math("MULTIPLY", big, 0.6))
    hue = n.objrand()
    base = n.ramp(tone, [(0.2, C(.055, .052, .048)), (0.45, C(.105, .098, .088)), (0.7, C(.15, .135, .11)), (0.9, C(.20, .18, .15))])
    base = n.mix(n.smooth(n.math("FRACT", n.math("MULTIPLY", hue, 7.0)), 0.6, 0.9), base, C(.11, .085, .06))
    base = n.mix(n.math("MULTIPLY", n.smooth(n.math("FRACT", n.math("MULTIPLY", hue, 13.0)), 0.7, 0.95), 0.6), base, C(.07, .08, .09))
    speck = n.ramp(fine, [(0.45, C(.6, .6, .6)), (0.75, C(1.15, 1.12, 1.08))])
    col = n.mix(1.0, base, speck, "MULTIPLY")
    lich = n.math("MULTIPLY", n.smooth(n.noise(Pv, 6.0, 5), 0.62, 0.72), 0.7)
    col = n.mix(lich, col, C(.30, .30, .24))
    # sujeira nas frestas (AO) = onde a poeira e a terra assentam
    ao = n.ao(0.06)
    col = n.mix(n.math("SUBTRACT", 1.0, ao), col, C(.03, .025, .02))
    # umidade subindo do chão
    z = n.sep(W)[2]
    damp = n.math("SUBTRACT", 1.0, n.smooth(n.math("ADD", z, n.math("MULTIPLY", n.noise(W, 2.5, 3), 0.25)), 0.15, 0.55))
    col = n.mix(n.math("MULTIPLY", damp, 0.55), col, C(.035, .03, .025))
    # musgo onde a água fica: faces de cima e a fiada mais baixa
    up = n.smooth(n.sep(N)[2], 0.35, 0.8)
    mossn = n.smooth(n.noise(W, 7.0, 6, 0.6), 0.45, 0.62)
    moss = n.math("MULTIPLY", n.math("MAXIMUM", up, n.math("MULTIPLY", damp, 0.6)), mossn)
    mosscol = n.ramp(n.noise(W, 40.0, 4), [(0.3, C(.045, .06, .02)), (0.7, C(.10, .12, .04))])
    col = n.mix(moss, col, mosscol)
    rough = n.mixf(damp, 0.82, 0.55)
    rough = n.mixf(moss, rough, 0.9)
    h = n.math("ADD", n.math("MULTIPLY", fine, 0.8), n.math("MULTIPLY", n.smooth(vein, 0.0, 0.02), 0.08))
    h = n.math("ADD", h, n.math("MULTIPLY", moss, n.math("MULTIPLY", n.noise(W, 90.0, 3), 0.8)))
    b = n.bump(h, 0.6, 0.006)
    n.output(n.bsdf(col, rough, b, 0.35))
    return m

def mat_mortar():
    m, n = newmat("argamassa_cal")
    W = n.geo("Position")
    f = n.noise(W, 18.0, 8, 0.7)
    col = n.ramp(f, [(0.3, C(.10, .09, .072)), (0.7, C(.19, .175, .145))])
    z = n.sep(W)[2]
    damp = n.math("SUBTRACT", 1.0, n.smooth(z, 0.1, 0.6))
    col = n.mix(n.math("MULTIPLY", damp, 0.6), col, C(.05, .045, .035))
    ao = n.ao(0.05)
    col = n.mix(n.math("SUBTRACT", 1.0, ao), col, C(.02, .018, .015))
    b = n.bump(n.noise(W, 60.0, 6), 0.8, 0.004)
    n.output(n.bsdf(col, 0.95, b, 0.3))
    return m

# Madeira escura do enxaimel: veio ao longo da peça (eixo X local), rachas, cinza do tempo
def mat_timber():
    m, n = newmat("viga_carvalho_escuro")
    P = n.coord("Object"); W = n.geo("Position")
    r = n.objrand()
    seed = n.math("MULTIPLY", r, 53.0)
    Pg = n.vmath("ADD", n.vmath("MULTIPLY", P, (0.35, 9.0, 9.0)), n.comb(seed, 0, seed))
    grain = n.noise(Pg, 4.0, 10, 0.7, 0.4)
    ring = n.math("SINE", n.math("MULTIPLY", grain, 40.0))
    checks = n.noise(n.vmath("MULTIPLY", n.vmath("ADD", P, n.comb(seed, seed, 0)), (0.12, 3.0, 3.0)), 6.0, 3, 0.5)
    crack = n.math("SUBTRACT", 1.0, n.smooth(n.math("ABSOLUTE", n.math("SUBTRACT", checks, 0.5)), 0.0, 0.025))
    knots = n.smooth(n.voronoi(n.vmath("MULTIPLY", n.vmath("ADD", P, n.comb(seed, 0, 0)), (1.0, 2.2, 2.2)), 3.0), 0.06, 0.0)
    tone = n.math("ADD", n.math("MULTIPLY", ring, 0.12), n.math("ADD", n.math("MULTIPLY", grain, 0.5), n.math("MULTIPLY", r, 0.3)))
    col = n.ramp(tone, [(0.2, C(.022, .015, .010)), (0.5, C(.045, .031, .020)), (0.8, C(.075, .055, .038))])
    # cinza do tempo nas faces expostas e nas quinas
    grey = n.smooth(n.noise(W, 1.5, 4), 0.35, 0.75)
    edge = n.smooth(n.geo("Pointiness"), 0.52, 0.6)
    wear = n.math("MAXIMUM", n.math("MULTIPLY", grey, 0.5), n.math("MULTIPLY", edge, n.math("MULTIPLY", n.noise(W, 20.0, 3), 0.7)))
    greycol = n.ramp(grain, [(0.3, C(.10, .095, .085)), (0.7, C(.17, .16, .14))])
    col = n.mix(wear, col, greycol)
    col = n.mix(knots, col, C(.012, .008, .006))
    col = n.mix(n.math("MULTIPLY", crack, 0.9), col, C(.004, .003, .002))
    ao = n.ao(0.04)
    col = n.mix(n.math("SUBTRACT", 1.0, ao), col, C(.01, .008, .006))
    h = n.math("SUBTRACT", n.math("MULTIPLY", grain, 0.5), n.math("MULTIPLY", crack, 0.9))
    h = n.math("SUBTRACT", h, n.math("MULTIPLY", knots, 0.3))
    b = n.bump(h, 0.9, 0.004)
    rough = n.mixf(wear, 0.6, 0.85)
    n.output(n.bsdf(col, rough, b, 0.4))
    return m

# Reboco de cal: rachas, escorridos sob a viga e a janela, falhas mostrando pau-a-pique
def mat_plaster():
    m, n = newmat("reboco_cal", disp=True)
    W = n.geo("Position")
    x, y, z = n.sep(W)
    big = n.noise(W, 1.2, 5, 0.6)
    fine = n.noise(W, 45.0, 6, 0.6)
    base = n.ramp(n.math("ADD", n.math("MULTIPLY", big, 0.7), n.math("MULTIPLY", fine, 0.3)),
                  [(0.25, C(.25, .225, .19)), (0.5, C(.34, .315, .27)), (0.75, C(.40, .37, .315))])
    # escorrido vertical: forte logo abaixo do frechal (z 3.8) e do peitoril da janela (z 2.72, x 1.1-1.8)
    streakn = n.noise(n.vmath("MULTIPLY", W, (14.0, 14.0, 0.6)), 3.0, 4, 0.5)
    under_top = n.math("SUBTRACT", 1.0, n.smooth(n.math("SUBTRACT", 3.8, z), 0.0, 0.9))
    winx = n.math("MULTIPLY", n.smooth(x, 1.08, 1.16), n.math("SUBTRACT", 1.0, n.smooth(x, 1.74, 1.82)))
    under_win = n.math("MULTIPLY", winx, n.math("MULTIPLY", n.smooth(z, 1.6, 2.7), n.math("SUBTRACT", 1.0, n.smooth(z, 2.7, 2.72))))
    streak = n.math("MULTIPLY", n.math("MAXIMUM", under_top, under_win), n.smooth(streakn, 0.45, 0.7))
    col = n.mix(n.math("MULTIPLY", streak, 0.75), base, C(.17, .15, .12))
    # respingo de lama na base do reboco
    splash = n.math("MULTIPLY", n.math("SUBTRACT", 1.0, n.smooth(z, 1.2, 1.55)), n.smooth(n.noise(W, 25.0, 3), 0.35, 0.6))
    col = n.mix(n.math("MULTIPLY", splash, 0.8), col, C(.10, .075, .05))
    # mancha grande de umidade e tempo
    stain = n.smooth(n.noise(W, 0.8, 4, 0.5), 0.45, 0.75)
    col = n.mix(n.math("MULTIPLY", stain, 0.5), col, C(.16, .145, .115))
    blot = n.smooth(n.noise(W, 4.0, 6, 0.6), 0.5, 0.7)
    col = n.mix(n.math("MULTIPLY", blot, 0.25), col, C(.20, .18, .14))
    # falhas: reboco caído mostrando o barro e as varas do pau-a-pique
    holen = n.math("ADD", n.noise(n.vmath("ADD", W, (3.7, 0, 1.3)), 1.6, 6, 0.68), n.math("MULTIPLY", n.math("SUBTRACT", 1.0, n.smooth(z, 1.2, 1.6)), 0.05))
    hole = n.smooth(holen, 0.615, 0.63)
    wattle = n.math("SINE", n.math("MULTIPLY", x, 70.0))
    wattlecol = n.ramp(n.math("ADD", n.math("MULTIPLY", wattle, 0.3), n.math("MULTIPLY", n.noise(W, 30.0, 5), 0.7)),
                       [(0.3, C(.07, .05, .032)), (0.7, C(.16, .12, .08))])
    col = n.mix(hole, col, wattlecol)
    edgering = n.math("MULTIPLY", n.smooth(holen, 0.585, 0.615), n.math("SUBTRACT", 1.0, hole))
    col = n.mix(n.math("MULTIPLY", edgering, 0.5), col, C(.24, .21, .17))
    # rachas finas, só em algumas regiões
    cr = n.voronoi(n.vmath("ADD", W, n.vmath("SCALE", n.comb(n.noise(W, 3.0, 2), 0, n.noise(W, 3.1, 2)), sc=0.08)), 4.0, "DISTANCE_TO_EDGE")
    crmask = n.smooth(n.noise(W, 1.0, 3), 0.55, 0.7)
    crack = n.math("MULTIPLY", n.math("SUBTRACT", 1.0, n.smooth(cr, 0.0, 0.012)), crmask)
    col = n.mix(n.math("MULTIPLY", crack, 0.85), col, C(.06, .05, .04))
    ao = n.ao(0.14)
    col = n.mix(n.math("MULTIPLY", n.math("SUBTRACT", 1.0, ao), 1.0), col, C(.07, .055, .04))
    trowel = n.noise(W, 9.0, 5, 0.55)
    h = n.math("MULTIPLY", n.math("ADD", n.math("MULTIPLY", fine, 0.35), n.math("ADD", n.math("MULTIPLY", trowel, 0.35), n.math("MULTIPLY", big, 0.3))), 0.010)
    h = n.math("SUBTRACT", h, n.math("MULTIPLY", hole, n.math("ADD", 0.012, n.math("MULTIPLY", wattle, 0.004))))
    h = n.math("SUBTRACT", h, n.math("MULTIPLY", crack, 0.003))
    rough = n.mixf(hole, 0.92, 0.85)
    n.output(n.bsdf(col, rough, n.bump(fine, 0.5, 0.002), 0.3), disp=h, disp_scale=1.0)
    return m

# Palha envelhecida: cinza-marrom, musgo perto do beiral
def mat_thatch():
    m, n = newmat("palha_fio")
    hi = n.node("ShaderNodeHairInfo")
    r = n.out(hi, "Random")
    W = n.geo("Position")
    col = n.ramp(n.math("ADD", n.math("MULTIPLY", r, 0.7), n.math("MULTIPLY", n.noise(W, 2.0, 3), 0.3)),
                 [(0.1, C(.10, .085, .060)), (0.45, C(.19, .16, .115)), (0.75, C(.27, .235, .17)), (0.95, C(.36, .31, .22))])
    z = n.sep(W)[2]
    moss = n.math("MULTIPLY", n.math("SUBTRACT", 1.0, n.smooth(z, 3.6, 4.4)), n.smooth(n.noise(W, 3.5, 5, 0.6), 0.48, 0.62))
    moss = n.math("MAXIMUM", moss, n.math("MULTIPLY", n.smooth(n.noise(W, 1.6, 4), 0.66, 0.75), 0.8))
    col = n.mix(moss, col, C(.05, .065, .022))
    tipdark = n.math("MULTIPLY", n.out(hi, "Intercept"), 0.35)
    col = n.mix(tipdark, col, C(.05, .04, .03))
    h = n.node("ShaderNodeBsdfHairPrincipled", parametrization="COLOR")
    n.link(col, h.inputs["Color"])
    h.inputs["Roughness"].default_value = 0.55
    h.inputs["Radial Roughness"].default_value = 0.8
    h.inputs["Random Roughness"].default_value = 0.3
    h.inputs["Coat"].default_value = 0.0
    n.output(h)
    return m

def mat_thatch_under():
    m, n = newmat("palha_baixo")
    P = n.coord("Object")
    s = n.noise(n.vmath("MULTIPLY", P, (60.0, 2.0, 60.0)), 3.0, 6, 0.6)
    col = n.ramp(s, [(0.3, C(.05, .04, .028)), (0.7, C(.14, .115, .08))])
    n.output(n.bsdf(col, 0.9, n.bump(s, 1.0, 0.01), 0.2))
    return m

# Vidro em losango de chumbo; brilho de interior controlado por valor
def mat_glass():
    m, n = newmat("vidro_losango")
    P = n.coord("Object")
    x, y, z = n.sep(P)
    a = n.math("DIVIDE", n.math("ADD", x, z), 0.085)
    b = n.math("DIVIDE", n.math("SUBTRACT", x, z), 0.085)
    fa = n.math("ABSOLUTE", n.math("SUBTRACT", n.math("FRACT", a), 0.5))
    fb = n.math("ABSOLUTE", n.math("SUBTRACT", n.math("FRACT", b), 0.5))
    lead = n.smooth(n.math("MAXIMUM", fa, fb), 0.43, 0.455)
    pane = n.node("ShaderNodeTexWhiteNoise", noise_dimensions="3D")
    n.link(n.comb(n.math("FLOOR", a), n.math("FLOOR", b), 0), pane.inputs["Vector"])
    pv = n.out(pane, "Value")
    dirt = n.noise(P, 12.0, 5)
    glass = n.ramp(n.math("ADD", n.math("MULTIPLY", pv, 0.6), n.math("MULTIPLY", dirt, 0.4)),
                   [(0.2, C(.05, .07, .05)), (0.6, C(.10, .12, .08)), (0.9, C(.16, .15, .10))])
    val = n.node("ShaderNodeValue", name="WIN_EMIT", label="WIN_EMIT"); val.outputs[0].default_value = 1.0
    emis = n.math("MULTIPLY", n.math("MULTIPLY", val.outputs[0], n.math("ADD", 0.55, n.math("MULTIPLY", pv, 0.5))), n.math("SUBTRACT", 1.0, lead))
    emis = n.math("MULTIPLY", emis, n.math("SUBTRACT", 1.2, dirt))
    col = n.mix(lead, glass, C(.03, .03, .03))
    rough = n.mixf(lead, n.math("ADD", 0.12, n.math("MULTIPLY", dirt, 0.4)), 0.5)
    metal = n.mixf(lead, 0.0, 0.7)
    sh = n.bsdf(col, rough, n.bump(lead, 0.6, 0.004), 0.6, **{"Metallic": metal, "Emission Strength": emis})
    sh.inputs["Emission Color"].default_value = (1.0, 0.48, 0.18, 1)
    n.output(sh)
    return m

def mat_iron():
    m, n = newmat("ferro_negro")
    W = n.geo("Position")
    f = n.noise(W, 60.0, 6)
    col = n.ramp(f, [(0.3, C(.015, .014, .013)), (0.7, C(.05, .04, .035))])
    rust = n.smooth(n.noise(W, 18.0, 5), 0.6, 0.7)
    col = n.mix(rust, col, C(.09, .04, .02))
    n.output(n.bsdf(col, n.mixf(rust, 0.45, 0.9), n.bump(f, 0.4, 0.002), 0.5, Metallic=0.85))
    return m

# Lama: sulco de carroça, linha de goteira sob o beiral, pedrinha, trecho encharcado
def mat_mud():
    m, n = newmat("lama_rua", disp=True)
    W = n.geo("Position")
    x, y, z = n.sep(W)
    def gauss(v, c, w):
        d = n.math("DIVIDE", n.math("SUBTRACT", v, c), w)
        return n.math("EXPONENT", n.math("MULTIPLY", n.math("MULTIPLY", d, d), -1.0))
    wob = n.math("MULTIPLY", n.math("SUBTRACT", n.noise(W, 0.25, 3), 0.5), 0.9)
    yw = n.math("ADD", y, wob)
    rut = n.math("ADD", gauss(yw, -2.05, 0.09), gauss(yw, -3.45, 0.09))
    ridge = n.math("ADD", gauss(yw, -1.85, 0.12), n.math("ADD", gauss(yw, -2.25, 0.12), n.math("ADD", gauss(yw, -3.25, 0.12), gauss(yw, -3.65, 0.12))))
    drip = gauss(n.math("ADD", y, n.math("MULTIPLY", n.noise(W, 2.0, 2), 0.05)), -0.40, 0.07)
    big = n.noise(W, 0.9, 5, 0.6)
    mid = n.noise(W, 6.0, 6, 0.6)
    peb = n.voronoi(W, 22.0, "F1")
    pebm = n.math("MULTIPLY", n.smooth(peb, 0.16, 0.08), n.smooth(n.noise(W, 1.5, 3), 0.45, 0.65))
    pebm = n.math("MAXIMUM", pebm, n.math("MULTIPLY", n.smooth(peb, 0.2, 0.1), drip))
    h = n.math("MULTIPLY", n.math("SUBTRACT", big, 0.5), 0.09)
    h = n.math("ADD", h, n.math("MULTIPLY", n.math("SUBTRACT", mid, 0.5), 0.025))
    h = n.math("SUBTRACT", h, n.math("MULTIPLY", rut, 0.085))
    h = n.math("ADD", h, n.math("MULTIPLY", ridge, 0.025))
    h = n.math("SUBTRACT", h, n.math("MULTIPLY", drip, 0.035))
    h = n.math("ADD", h, n.math("MULTIPLY", pebm, 0.018))
    pud = n.math("MULTIPLY", gauss(n.math("ADD", x, n.math("MULTIPLY", n.noise(W, 1.2, 3), 0.5)), 1.1, 0.75), gauss(n.math("ADD", y, n.math("MULTIPLY", n.noise(W, 1.3, 3), 0.35)), -1.25, 0.38))
    h = n.math("SUBTRACT", h, n.math("MULTIPLY", pud, 0.07))
    wet = n.math("SUBTRACT", 1.0, n.smooth(h, -0.03, 0.01))
    col = n.ramp(n.math("ADD", n.math("MULTIPLY", mid, 0.6), n.math("MULTIPLY", big, 0.4)),
                 [(0.3, C(.045, .033, .022)), (0.6, C(.085, .065, .045)), (0.85, C(.12, .095, .065))])
    col = n.mix(n.math("MULTIPLY", wet, 0.8), col, C(.025, .018, .012))
    pebcol = n.ramp(n.noise(W, 40.0, 3), [(0.3, C(.10, .095, .085)), (0.7, C(.22, .21, .19))])
    col = n.mix(pebm, col, pebcol)
    straw = n.math("MULTIPLY", n.smooth(n.noise(n.vmath("MULTIPLY", W, (1.0, 25.0, 1.0)), 8.0, 2), 0.72, 0.76), n.smooth(n.noise(W, 2.0, 2), 0.5, 0.6))
    col = n.mix(straw, col, C(.20, .16, .10))
    rough = n.mixf(wet, 0.85, 0.12)
    rough = n.mixf(pebm, rough, 0.6)
    n.output(n.bsdf(col, rough, n.bump(n.noise(W, 120.0, 4), 0.25, 0.002), 0.5), disp=h, disp_scale=1.0)
    return m

def mat_water():
    m, n = newmat("poca")
    W = n.geo("Position")
    rip = n.noise(n.vmath("MULTIPLY", W, (1, 1, 0)), 9.0, 3, 0.5)
    sh = n.bsdf(C(.012, .010, .008), 0.035, n.bump(rip, 0.04, 0.01), 0.7)
    n.output(sh)
    return m

def mat_flat(name, c, r=0.7):
    m, n = newmat(name)
    n.output(n.bsdf(c, r))
    return m

M = dict(stone=mat_stone(), mortar=mat_mortar(), timber=mat_timber(), plaster=mat_plaster(),
         thatch=mat_thatch(), under=mat_thatch_under(), glass=mat_glass(), iron=mat_iron(),
         mud=mat_mud(), water=mat_water(), figure=mat_flat("escala_180cm", C(.32, .32, .33), 0.8),
         interior=mat_flat("interior", C(.02, .015, .01), 0.9))

# ---------------------------------------------------------------- geometria
def link_obj(name, bm, mat, smooth=True, loc=(0, 0, 0), rot=(0, 0, 0)):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    ob.location = loc; ob.rotation_euler = rot
    me.materials.append(mat)
    sc.collection.objects.link(ob)
    return ob

def dense_box(sx, sy, sz, res, radius, jit=(), seed=0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * sx, v.co.y * sy, v.co.z * sz))
    for axis, size in ((0, sx), (1, sy), (2, sz)):
        cuts = max(0, int(round(size / res)) - 1)
        if cuts:
            edges = [e for e in bm.edges if abs((e.verts[0].co - e.verts[1].co)[axis]) > 1e-6]
            bmesh.ops.subdivide_edges(bm, edges=edges, cuts=cuts, use_grid_fill=True)
    a = Vector((sx / 2, sy / 2, sz / 2))
    off = Vector((seed * 3.1, seed * 1.7, seed * 2.3))
    for v in bm.verts:
        p = v.co
        q = Vector((max(-(a.x - radius), min(a.x - radius, p.x)),
                    max(-(a.y - radius), min(a.y - radius, p.y)),
                    max(-(a.z - radius), min(a.z - radius, p.z))))
        d = p - q
        nrm = d.normalized() if d.length > 1e-9 else Vector((0, 0, 1))
        p = q + nrm * radius
        for amp, freq in jit:
            p = p + nrm * amp * mn.noise((p + off) * freq)
        v.co = p
    return bm

# Fundação de pedra: 2 m x 1 m, fiadas irregulares
stones = []
z = -0.10
row = 0
while z < 0.99:
    hgt = random.uniform(0.17, 0.29)
    if z + hgt > 1.0 - 0.12: hgt = 1.0 - z
    x = -0.02 - (random.uniform(0.0, 0.25) if row % 2 else 0.0)
    while x < 2.0:
        ln = random.uniform(0.28, 0.58)
        x0, x1 = max(x, -0.01), min(x + ln, 2.01)
        if x1 - x0 > 0.06:
            gap = random.uniform(0.018, 0.032)
            sx, sz = x1 - x0 - gap, hgt - gap
            sy = random.uniform(0.24, 0.32)
            seed = len(stones) + 1
            bm = dense_box(sx, sy, sz, 0.012, min(0.014, sz * 0.12, sx * 0.12),
                           jit=((0.03, 1.6), (0.014, 4.5), (0.008, 7.0), (0.003, 22.0), (0.001, 60.0)), seed=seed)
            front = random.uniform(-0.015, 0.015)
            ob = link_obj(f"pedra_{seed:03d}", bm, M["stone"],
                          loc=((x0 + x1) / 2, front + sy / 2, z + hgt / 2),
                          rot=(random.uniform(-0.02, 0.02), random.uniform(-0.03, 0.03), random.uniform(-0.03, 0.03)))
            stones.append(ob)
        x += ln
    z += hgt; row += 1

# leito de argamassa recuado atrás das pedras
bm = dense_box(2.02, 0.30, 1.08, 0.02, 0.002, jit=((0.008, 6.0), (0.003, 25.0)), seed=99)
link_obj("argamassa", bm, M["mortar"], loc=(1.0, 0.055 + 0.15, 0.44))

# Enxaimel: vigas com seção real, X local = comprimento
def beam(name, p0, p1, w, d, front_y, res=0.02):
    p0 = Vector(p0); p1 = Vector(p1)
    L = (p1 - p0).length
    ang = math.atan2(p1.y - p0.y, p1.x - p0.x)  # p.x = x, p.y = z do plano da parede
    bm = dense_box(L, d, w, res, 0.007, jit=((0.011, 0.9), (0.004, 4.0), (0.0012, 18.0), (0.0005, 50.0)), seed=random.randint(1, 900))
    mid = (p0 + p1) / 2
    return link_obj(name, bm, M["timber"], loc=(mid.x, front_y + d / 2, mid.y), rot=(0, -ang, 0))

D = 0.22
beam("soleira", (-0.02, 1.10), (2.02, 1.10), 0.20, D, 0.080)
beam("frechal", (-0.02, 3.90), (2.02, 3.90), 0.20, D, 0.080)
beam("esteio_esq", (0.10, 1.20), (0.10, 3.80), 0.20, D, 0.079)
beam("esteio_meio", (1.00, 1.20), (1.00, 3.80), 0.20, D, 0.079)
beam("esteio_dir", (1.90, 1.20), (1.90, 3.80), 0.20, D, 0.079)
beam("travessa_esq", (0.20, 2.48), (0.90, 2.48), 0.17, D, 0.083)
beam("travessa_dir", (1.10, 2.48), (1.80, 2.48), 0.17, D, 0.083)
beam("mao_francesa_esq", (0.16, 1.25), (0.95, 2.42), 0.16, D, 0.087)
beam("mao_francesa_dir", (1.84, 1.25), (1.05, 2.42), 0.16, D, 0.087)
beam("escora_alta_esq", (0.16, 2.60), (0.95, 3.76), 0.15, D, 0.087)
# janela no vão alto direito
beam("peitoril", (1.10, 2.74), (1.80, 2.74), 0.10, D, 0.084)
beam("verga", (1.10, 3.45), (1.80, 3.45), 0.10, D, 0.084)
beam("montante_a", (1.165, 2.79), (1.165, 3.40), 0.07, D, 0.086)
beam("montante_b", (1.735, 2.79), (1.735, 3.40), 0.07, D, 0.086)

# Reboco: grade densa com o vão da janela aberto
def plaster_panel(x0, x1, z0, z1, y, res, hole):
    bm = bmesh.new()
    nx, nz = int((x1 - x0) / res), int((z1 - z0) / res)
    grid = []
    for j in range(nz + 1):
        rowv = []
        for i in range(nx + 1):
            X = x0 + (x1 - x0) * i / nx; Z = z0 + (z1 - z0) * j / nz
            bulge = 0.004 * mn.noise(Vector((X * 1.3, 5.0, Z * 1.3)))
            rowv.append(bm.verts.new((X, y + bulge, Z)))
        grid.append(rowv)
    for j in range(nz):
        for i in range(nx):
            cx = x0 + (x1 - x0) * (i + .5) / nx; cz = z0 + (z1 - z0) * (j + .5) / nz
            if hole[0] < cx < hole[1] and hole[2] < cz < hole[3]: continue
            bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]))
    bm.normal_update()
    bm.faces.ensure_lookup_table()
    if bm.faces[0].normal.y > 0: bmesh.ops.reverse_faces(bm, faces=list(bm.faces))
    return bm
link_obj("reboco", plaster_panel(0.0, 2.0, 1.16, 3.84, 0.112, 0.008, (1.12, 1.78, 2.76, 3.43)), M["plaster"])

# vidro e escuro do interior
bm = bmesh.new()
vs = [bm.verts.new(v) for v in ((-0.29, 0, -0.31), (0.29, 0, -0.31), (0.29, 0, 0.31), (-0.29, 0, 0.31))]
bm.faces.new(vs)
link_obj("vidro", bm, M["glass"], smooth=False, loc=(1.45, 0.20, 3.095))
bm = dense_box(0.7, 0.6, 0.8, 0.2, 0.0)
link_obj("interior", bm, M["interior"], smooth=False, loc=(1.45, 0.62, 3.1))
# grade de ferro simples (duas barras)
for xb in (1.36, 1.54):
    bm = dense_box(0.016, 0.016, 0.62, 0.05, 0.004, jit=((0.002, 8.0),))
    link_obj(f"barra_{xb}", bm, M["iron"], loc=(xb, 0.15, 3.095))

# Telhado de palha: inclinação 50 graus, beiral avança 0,45 m
pitch = math.radians(50)
dup = Vector((0, math.cos(pitch), math.sin(pitch)))
nrm = Vector((0, -math.sin(pitch), math.cos(pitch)))
P0 = Vector((0, 0.08, 4.04))
s_e = -0.45 / math.cos(pitch)
slope_len = 2.0
def rp(x, s, h): return Vector((x, 0, 0)) + P0 + dup * s + nrm * h

# forro de baixo (mostra a palha por baixo) e caibros
bm = bmesh.new()
vs = [bm.verts.new(rp(x, s, -0.005)) for x, s in ((-0.02, s_e + 0.10), (2.02, s_e + 0.10), (2.02, s_e + slope_len), (-0.02, s_e + slope_len))]
bm.faces.new(vs); bm.normal_update(); bm.faces.ensure_lookup_table()
if bm.faces[0].normal.dot(nrm) > 0: bmesh.ops.reverse_faces(bm, faces=list(bm.faces))
ob = link_obj("palha_baixo", bm, M["under"], smooth=False)
for i, xr in enumerate((0.07, 1.0, 1.93)):
    L = slope_len - 0.15
    bm = dense_box(L, 0.10, 0.12, 0.03, 0.01, jit=((0.004, 2.0), (0.001, 10.0)), seed=40 + i)
    c = rp(xr, s_e + 0.03 + L / 2, -0.065)
    ob = link_obj(f"caibro_{i}", bm, M["timber"], loc=c, rot=(pitch, 0, math.pi / 2))
    ob.rotation_euler = (0, 0, 0)
    # alinhar: eixo X local -> dup
    mat = __import__("mathutils").Matrix
    R = mat((dup, Vector((1, 0, 0)).cross(dup) * -1, Vector((1, 0, 0)))).transposed()
    ob.matrix_world = __import__("mathutils").Matrix.Translation(c) @ R.to_4x4()

# cursos de palha: cada curso é uma faixa emissora com fios descendo a água do telhado
tilt = math.radians(7)
hd = (-dup * math.cos(tilt) + nrm * math.sin(tilt)).normalized()
wv = (nrm * math.cos(tilt) + dup * math.sin(tilt)).normalized()
Lh = 0.55
step = 0.14
ncourse = int((slope_len - Lh) / step) + 1
for ci in range(ncourse):
    bm = bmesh.new()
    cols = []
    for j in range(41):
        xj = -0.03 + 2.06 * j / 40
        sj = s_e + ci * step + 0.035 * mn.noise(Vector((xj * 3.0, ci * 1.7, 0.5)))
        if ci == 0: sj = s_e + 0.012 * mn.noise(Vector((xj * 5.0, 0.3, 0.2)))
        base = rp(xj, sj + Lh * math.cos(tilt), 0.015) - hd * 0.0
        cols.append((bm.verts.new(base), bm.verts.new(base + wv * 0.27)))
    for j in range(40):
        bm.faces.new((cols[j][0], cols[j + 1][0], cols[j + 1][1], cols[j][1]))
    bm.normal_update(); bm.faces.ensure_lookup_table()
    if bm.faces[0].normal.dot(hd) < 0: bmesh.ops.reverse_faces(bm, faces=list(bm.faces))
    ob = link_obj(f"curso_palha_{ci:02d}", bm, M["thatch"], smooth=False)
    mod = ob.modifiers.new("palha", "PARTICLE_SYSTEM")
    ps = ob.particle_systems[0].settings
    ps.type = "HAIR"
    ps.count = int(3200 * HAIR)
    ps.emit_from = "FACE"; ps.use_emit_random = True; ps.distribution = "RAND"
    ps.normal_factor = 1.0
    ps.hair_step = 4
    ps.render_step = 3; ps.display_step = 2
    ps.child_type = "INTERPOLATED"
    ps.rendered_child_count = int(14 * HAIR) if HAIR > 0 else 0
    ps.child_percent = 2
    ps.child_radius = 0.06
    ps.clump_factor = 0.15
    ps.roughness_1 = 0.006; ps.roughness_1_size = 1.0
    ps.roughness_2 = 0.004; ps.roughness_2_size = 0.5
    ps.roughness_endpoint = 0.008
    ps.child_length = 1.0; ps.child_length_threshold = 0.25
    ps.root_radius = 1.0; ps.tip_radius = 0.6; ps.radius_scale = 0.0042
    ps.use_hair_bspline = False
    ps.material_slot = ob.material_slots[0].name
    ps.hair_length = Lh
    ob.particle_systems[0].seed = ci * 13 + 1
    try: ob.show_instancer_for_render = False
    except Exception: pass

# Chão: lama com sulco, goteira e poça
def ground(x0, x1, y0, y1, res):
    bm = bmesh.new()
    nx, ny = int((x1 - x0) / res), int((y1 - y0) / res)
    g = [[bm.verts.new((x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny, 0.0)) for i in range(nx + 1)] for j in range(ny + 1)]
    for j in range(ny):
        for i in range(nx):
            bm.faces.new((g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]))
    return bm
link_obj("lama", ground(-9.0, 8.0, -8.0, 4.0, 0.025), M["mud"])
bm = bmesh.new()
vs = [bm.verts.new(v) for v in ((-9, -8, -0.018), (8, -8, -0.018), (8, 4, -0.018), (-9, 4, -0.018))]
bm.faces.new(vs)
link_obj("agua_poca", bm, M["water"], smooth=False)

# Escala: figura neutra de 1,80 m (altura do personagem ainda a confirmar)
def figure(xc, yc):
    parts = []
    def cyl(r, h, z0, xoff=0.0, name="f"):
        bmx = bmesh.new()
        bmesh.ops.create_cone(bmx, cap_ends=True, segments=24, radius1=r, radius2=r, depth=h)
        return link_obj(name, bmx, M["figure"], loc=(xc + xoff, yc, z0 + h / 2))
    cyl(0.065, 0.86, 0.0, -0.10, "perna_e"); cyl(0.065, 0.86, 0.0, 0.10, "perna_d")
    t = dense_box(0.40, 0.24, 0.62, 0.05, 0.08); link_obj("tronco", t, M["figure"], loc=(xc, yc, 1.17))
    cyl(0.05, 0.62, 0.86, -0.25, "braco_e"); cyl(0.05, 0.62, 0.86, 0.25, "braco_d")
    cyl(0.05, 0.08, 1.48, 0, "pescoco")
    bmx = bmesh.new(); bmesh.ops.create_uvsphere(bmx, u_segments=24, v_segments=16, radius=0.115)
    for v in bmx.verts: v.co.z *= 1.18
    link_obj("cabeca", bmx, M["figure"], loc=(xc, yc, 1.80 - 0.136))
figure(2.75, -0.55)

# ---------------------------------------------------------------- render
sc.render.engine = "CYCLES"
cy = sc.cycles
cy.device = "CPU"
cy.samples = SAMPLES
cy.use_denoising = True
try: cy.denoiser = "OPENIMAGEDENOISE"
except Exception: pass
cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.volume_bounces = 1
cy.use_adaptive_sampling = True
sc.render.threads_mode = "FIXED"; sc.render.threads = 4
try:
    sc.cycles_curves.shape = "THICK"; sc.cycles_curves.subdivisions = 2
except Exception as e: print("curves", e)
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.image_settings.file_format = "PNG"

world = bpy.data.worlds.new("mundo"); sc.world = world
world.use_nodes = True
wn = world.node_tree.nodes; wn.clear()
bg = wn.new("ShaderNodeBackground"); wo = wn.new("ShaderNodeOutputWorld")
world.node_tree.links.new(bg.outputs[0], wo.inputs["Surface"])

sun_data = bpy.data.lights.new("sol", "SUN")
sun = bpy.data.objects.new("sol", sun_data); sc.collection.objects.link(sun)

fogmat, fn = newmat("nevoa")
vol = fn.node("ShaderNodeVolumePrincipled")
vol.inputs["Density"].default_value = 0.0
vol.inputs["Color"].default_value = (0.75, 0.78, 0.82, 1)
vol.inputs["Anisotropy"].default_value = 0.35
fn.output(None, volume=vol)
bm = dense_box(16, 22, 9, 8, 0.0)
fog = link_obj("nevoa", bm, fogmat, smooth=False, loc=(1.0, -5.0, 4.0))

cam_data = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cam_data)
sc.collection.objects.link(cam); sc.camera = cam

def aim(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

def set_sun(elev, azim, strength, color, angle_deg):
    sun.rotation_euler = (math.radians(90 - elev), 0, math.radians(azim))
    sun_data.energy = strength; sun_data.color = color; sun_data.angle = math.radians(angle_deg)

win_emit = [n for n in M["glass"].node_tree.nodes if n.label == "WIN_EMIT"][0]

def render(name, loc, target, lens, w, h, mood):
    cam.location = loc; aim(cam, target); cam_data.lens = lens
    sc.render.resolution_x = int(w * RES); sc.render.resolution_y = int(h * RES)
    sc.render.resolution_percentage = 100
    if mood == "neutro":
        bg.inputs["Color"].default_value = (0.55, 0.60, 0.68, 1); bg.inputs["Strength"].default_value = 0.55
        set_sun(30, -62, 4.2, (1.0, 0.92, 0.82), 2.0)
        vol.inputs["Density"].default_value = 0.0
        win_emit.outputs[0].default_value = 0.12
        sc.view_settings.exposure = 0.0
    else:
        bg.inputs["Color"].default_value = (0.24, 0.28, 0.38, 1); bg.inputs["Strength"].default_value = 0.45
        set_sun(10, -68, 5.0, (1.0, 0.55, 0.28), 1.5)
        vol.inputs["Density"].default_value = 0.018
        win_emit.outputs[0].default_value = 9.0
        sc.view_settings.exposure = 0.3
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    print("RENDERED", sc.render.filepath, flush=True)

VIEWDEF = {
    "frontal": ((1.0, -9.6, 2.45), (1.1, 0.0, 2.45), 50, 1400, 1400, "neutro"),
    "tres_quartos": ((-3.3, -6.2, 1.70), (1.15, 0.0, 2.35), 32, 1600, 1000, "entardecer"),
    "detalhe": ((0.62, -1.35, 1.58), (0.62, 0.1, 1.2), 30, 1600, 1000, "neutro"),
    "detalhe_beiral": ((1.05, -1.9, 2.45), (1.3, 0.0, 3.45), 30, 1600, 1000, "neutro"),
}
if os.environ.get("SAVEBLEND"):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "peca_prova.blend"))
for v in VIEWS:
    if v in VIEWDEF: render(v, *VIEWDEF[v])
