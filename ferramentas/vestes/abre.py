"""Tira malha e fotos de um .glb (só leitura): python3 -I abre.py modelo.glb pasta nome"""
import json, struct, sys
f, d, n = sys.argv[1:4]
b = open(f, 'rb').read(); k = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + k]); base = 28 + k
def view(i): v = j['bufferViews'][i]; o = base + v.get('byteOffset', 0); return b[o:o + v['byteLength']]
def raw(a, c): q = j['accessors'][a]; o = q.get('byteOffset', 0); return view(q['bufferView'])[o:o + q['count'] * c]
p = j['meshes'][0]['primitives'][0]; a = p['attributes']; assert j['accessors'][p['indices']]['componentType'] == 5125
for s, x, c in (('P', a['POSITION'], 12), ('N', a['NORMAL'], 12), ('U', a['TEXCOORD_0'], 8), ('I', p['indices'], 4)): open(f'{d}/{n}.{s}', 'wb').write(raw(x, c))
m = j['materials'][0]; r = m['pbrMetallicRoughness']
for s, t in (('cor', r['baseColorTexture']), ('nor', m['normalTexture']), ('orm', r['metallicRoughnessTexture'])):
    i = j['images'][j['textures'][t['index']]['source']]; open(f'{d}/{n}-{s}.' + ('png' if 'png' in i['mimeType'] else 'jpg'), 'wb').write(view(i['bufferView']))
