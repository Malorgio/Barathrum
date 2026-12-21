"""Extrai animações do rig Auto-Rig Pro do .blend: avalia os controladores (FK de braço,
coluna, pescoço, cabeça; IK de pé) e devolve, quadro a quadro, as juntas no espaço do
esqueleto (Z para cima, -Y para a frente)."""
import sys, re, json, math, struct
sys.path.insert(0, sys.argv[1]); from blend import Blend
B = Blend(sys.argv[2]); OUT = sys.argv[3]; PEDIDAS = sys.argv[4].split(',')

def mat(v): return [list(v[i*4:i*4+4]) for i in range(4)]  # arm_mat é float[4][4], linhas = colunas do Blender (column-major)
def T(m): return [[m[j][i] for j in range(4)] for i in range(4)]
def mul(a, b): return [[sum(a[i][k]*b[k][j] for k in range(4)) for j in range(4)] for i in range(4)]
def inv(m):
    # matriz rígida (rot+trans, com escala uniforme possível)
    R = [[m[i][j] for j in range(3)] for i in range(3)]; t = [m[i][3] for i in range(3)]
    s2 = sum(R[i][0]**2 for i in range(3)); Ri = [[R[j][i]/s2 for j in range(3)] for i in range(3)]
    ti = [-sum(Ri[i][k]*t[k] for k in range(3)) for i in range(3)]
    return [Ri[0]+[ti[0]], Ri[1]+[ti[1]], Ri[2]+[ti[2]], [0, 0, 0, 1]]
def eul(x, y, z):  # XYZ: R = Rz*Ry*Rx (Blender)
    cx, sx, cy, sy, cz, sz = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z)
    return [[cy*cz, sx*sy*cz-cx*sz, cx*sy*cz+sx*sz, 0], [cy*sz, sx*sy*sz+cx*cz, cx*sy*sz-sx*cz, 0], [-sy, sx*cy, cx*cy, 0], [0, 0, 0, 1]]
def quat(w, x, y, z):
    n = math.sqrt(w*w+x*x+y*y+z*z) or 1; w, x, y, z = w/n, x/n, y/n, z/n
    return [[1-2*(y*y+z*z), 2*(x*y-w*z), 2*(x*z+w*y), 0], [2*(x*y+w*z), 1-2*(x*x+z*z), 2*(y*z-w*x), 0], [2*(x*z-w*y), 2*(y*z+w*x), 1-2*(x*x+y*y), 0], [0, 0, 0, 1]]
def tr(x, y, z): return [[1, 0, 0, x], [0, 1, 0, y], [0, 0, 1, z], [0, 0, 0, 1]]
def sc(x, y, z): return [[x, 0, 0, 0], [0, y, 0, 0], [0, 0, z, 0], [0, 0, 0, 1]]
def pt(m, p): return [m[i][0]*p[0]+m[i][1]*p[1]+m[i][2]*p[2]+m[i][3] for i in range(3)]

ar = [b for b in B.blocks if b[0] == 'AR' and B.f[b[1]+40:b[1]+100].split(b'\0')[0] == b'ARrig'][0]
BONES = {}
def junta(L, pai):
    for b in L:
        o = b[1]; nm = B.get('Bone', o, 'name')
        BONES[nm] = dict(pai=pai, M=T(mat(B.get('Bone', o, 'arm_mat'))), L=B.get('Bone', o, 'length'))
        junta(B.lst('Bone', B.get('Bone', o, 'childbase')), nm)
junta(B.lst('Bone', B.get('bArmature', ar[1], 'bonebase')), None)
for k, v in BONES.items():
    v['R'] = mul(inv(BONES[v['pai']]['M']), v['M']) if v['pai'] else v['M']

def acao(nome):
    for b in B.blocks:
        if b[0] == 'AC' and B.f[b[1]+40:b[1]+106].split(b'\0')[0].decode() in ('AC'+nome, 'ACRig|'+nome): return b
CURV = {}
def curvas(b):
    C = {}
    for c in B.lst('FCurve', B.get('bAction', b[1], 'curves')):
        p = B.cstr(B.get('FCurve', c[1], 'rna_path')); m = re.match(r'pose\.bones\["(.*)"\]\.(location|rotation_euler|rotation_quaternion|scale)$', p or '')
        if not m: continue
        n = B.get('FCurve', c[1], 'totvert'); bz = B.byptr.get(B.get('FCurve', c[1], 'bezt'))
        if not bz: continue
        sz = B.tlen[B.types.index('BezTriple')]; ks = []
        for i in range(n):
            o = bz[1] + i*sz; v = struct.unpack('<9f', B.f[o:o+36]); ks.append((v[3], v[4]))
        C[(m.group(1), m.group(2), B.get('FCurve', c[1], 'array_index'))] = ks
    return C
def val(ks, f):
    if f <= ks[0][0]: return ks[0][1]
    for (a, va), (b2, vb) in zip(ks, ks[1:]):
        if a <= f <= b2: return va + (vb-va)*(f-a)/((b2-a) or 1)
    return ks[-1][1]

def pose(C, f):
    W = {}
    def mundo(n):
        if n in W: return W[n]
        b = BONES[n]; g = lambda t, i, d: val(C[(n, t, i)], f) if (n, t, i) in C else d
        loc = tr(g('location', 0, 0), g('location', 1, 0), g('location', 2, 0))
        if (n, 'rotation_quaternion', 0) in C: rot = quat(g('rotation_quaternion', 0, 1), g('rotation_quaternion', 1, 0), g('rotation_quaternion', 2, 0), g('rotation_quaternion', 3, 0))
        else: rot = eul(g('rotation_euler', 0, 0), g('rotation_euler', 1, 0), g('rotation_euler', 2, 0))
        s = sc(g('scale', 0, 1), g('scale', 1, 1), g('scale', 2, 1))
        basis = mul(mul(loc, rot), s)
        m = mul(b['R'], basis) if not b['pai'] else mul(mul(mundo(b['pai']), b['R']), basis)
        W[n] = m; return m
    cab = lambda n: pt(mundo(n), (0, 0, 0)); rab = lambda n: pt(mundo(n), (0, BONES[n]['L'], 0))
    J = {}
    J['raiz'] = cab('c_root.x'); J['col0'] = cab('c_spine_01.x'); J['col1'] = rab('c_spine_03.x') if 'c_spine_03.x' in BONES else rab('c_spine_02.x')
    J['pesc'] = cab('c_neck.x'); J['cab'] = cab('c_head.x'); J['cabT'] = rab('c_head.x')
    for s in 'lr':
        J['omb'+s] = cab('c_arm_fk.'+s); J['cot'+s] = cab('c_forearm_fk.'+s); J['pun'+s] = cab('c_hand_fk.'+s); J['mao'+s] = rab('c_hand_fk.'+s)
        J['qua'+s] = cab('c_thigh_fk.'+s); J['joeF'+s] = cab('c_leg_fk.'+s); J['tor'+s] = cab('c_foot_ik.'+s); J['torF'+s] = cab('c_foot_fk.'+s)
        J['bico'+s] = rab('c_foot_ik.'+s)
        J['polo'+s] = cab('c_leg_pole.'+s)
    # orientação da bacia: eixos do c_root.x
    m = mundo('c_root.x'); J['baciaX'] = [m[i][0] for i in range(3)]; J['baciaZ'] = [m[i][2] for i in range(3)]
    return {k: [round(x, 4) for x in v] for k, v in J.items()}

res = {}
for nome in PEDIDAS:
    b = acao(nome)
    if not b: print('falta', nome); continue
    C = curvas(b); fs = [k[0] for ks in C.values() for k in ks]; f0, f1 = min(fs), max(fs)
    n = int(round(f1-f0)) + 1
    res[nome] = dict(fps=30, quadros=[pose(C, f0+i) for i in range(n)])
    print(nome, n, 'quadros')
json.dump(res, open(OUT, 'w'))
