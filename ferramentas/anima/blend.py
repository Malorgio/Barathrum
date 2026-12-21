"""Leitor mínimo de .blend (little endian, ponteiro de 8 bytes): SDNA, blocos e structs."""
import struct, re

class Blend:
    def __init__(s, path):
        f = s.f = open(path, 'rb').read()
        assert f[:7] == b'BLENDER' and f[7:8] == b'-' and f[8:9] == b'v'
        o = 12; s.blocks = []; s.byptr = {}
        while o < len(f):
            code = f[o:o+4]; ln, ptr, sdna, nr = struct.unpack('<iQii', f[o+4:o+24]); o += 24
            b = (code.rstrip(b'\0').decode('latin1'), o, ln, ptr, sdna, nr)
            s.blocks.append(b)
            if ptr: s.byptr[ptr] = b
            if code == b'DNA1': s._dna(o)
            if code == b'ENDB': break
            o += ln

    def _dna(s, o):
        f = s.f; assert f[o:o+4] == b'SDNA'; o += 4
        def strs(o, tag):
            assert f[o:o+4] == tag, (f[o:o+4], tag); o += 4
            n, = struct.unpack('<i', f[o:o+4]); o += 4; L = []
            for _ in range(n):
                e = f.index(b'\0', o); L.append(f[o:e].decode('latin1')); o = e + 1
            return L, o
        s.names, o = strs(o, b'NAME'); o = (o + 3) & ~3
        s.types, o = strs(o, b'TYPE'); o = (o + 3) & ~3
        assert f[o:o+4] == b'TLEN'; o += 4
        s.tlen = list(struct.unpack('<%dh' % len(s.types), f[o:o+2*len(s.types)])); o += 2*len(s.types); o = (o + 3) & ~3
        assert f[o:o+4] == b'STRC'; o += 4
        n, = struct.unpack('<i', f[o:o+4]); o += 4; s.structs = []; s.sidx = {}
        for i in range(n):
            t, nf = struct.unpack('<hh', f[o:o+4]); o += 4; fl = []
            for _ in range(nf):
                ft, fn = struct.unpack('<hh', f[o:o+4]); o += 4; fl.append((s.types[ft], s.names[fn]))
            s.structs.append((s.types[t], fl)); s.sidx[s.types[t]] = i
        s.layout = {}
        for name, fl in s.structs:
            off = 0; L = {}
            for t, nm in fl:
                ptr = nm.startswith('*') or nm.startswith('(*')
                dims = [int(x) for x in re.findall(r'\[(\d+)\]', nm)]
                cnt = 1
                for d in dims: cnt *= d
                base = re.sub(r'\[.*', '', nm).lstrip('*').strip('()*')
                sz = 8 if ptr else s.tlen[s.types.index(t)]
                L[base] = (off, t, ptr, dims)
                off += sz * cnt
            s.layout[name] = L

    def get(s, struct_name, o, field):
        off, t, ptr, dims = s.layout[struct_name][field]; p = o + off; f = s.f
        if ptr: return struct.unpack('<Q', f[p:p+8])[0]
        if t == 'char': return f[p:p+(dims[0] if dims else 1)].split(b'\0')[0].decode('latin1')
        fmt = {'float': 'f', 'int': 'i', 'short': 'h', 'double': 'd', 'uchar': 'B', 'int8_t': 'b'}.get(t)
        if fmt:
            cnt = 1
            for d in dims: cnt *= d
            v = struct.unpack('<%d%s' % (cnt, fmt), f[p:p+struct.calcsize(fmt)*cnt])
            return v if dims else v[0]
        return p  # struct embutido: devolve o deslocamento

    def sname(s, b): return s.structs[b[4]][0]
    def deref(s, ptr):
        return s.byptr.get(ptr)
    def lst(s, struct_name, listbase_off):
        """percorre um ListBase (first,last) de structs do tipo dado"""
        first, = struct.unpack('<Q', s.f[listbase_off:listbase_off+8]); out = []; p = first; seen = set()
        while p and p not in seen:
            seen.add(p); b = s.byptr.get(p)
            if not b: break
            out.append(b); p, = struct.unpack('<Q', s.f[b[1]:b[1]+8])
        return out
    def cstr(s, ptr):
        b = s.byptr.get(ptr)
        return s.f[b[1]:b[1]+b[2]].split(b'\0')[0].decode('latin1') if b else None
