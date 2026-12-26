"""Serve trilha.html e guarda cada peça em Float32 estéreo, 44,1 kHz. Uso: python3 gravar.py PASTA_VSCO PASTA_SAIDA [porta]"""
import http.server, sys, os, re, urllib.parse
AQUI = os.path.dirname(os.path.abspath(__file__)); VS, SAI = map(os.path.abspath, sys.argv[1:3]); PORTA = int(sys.argv[3]) if len(sys.argv) > 3 else 8791
class S(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        p = urllib.parse.unquote(p.split('?')[0]).lstrip('/')
        return os.path.join(VS, os.path.basename(p)) if p.startswith('vsco/') else os.path.join(AQUI, os.path.basename(p) or 'trilha.html')
    def do_POST(self):
        n = re.search(r'n=([a-z0-9]+)$', self.path)
        d = self.rfile.read(int(self.headers['Content-Length']))
        if n: open(os.path.join(SAI, n.group(1) + '.f32'), 'wb').write(d); print(n.group(1), len(d) // 8 / 44100, flush=True)
        self.send_response(200); self.end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', PORTA), S).serve_forever()
