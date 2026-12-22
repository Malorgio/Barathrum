"""Servidor local para assar cidades: serve o repositório e grava o que a página manda em ferramentas/assados/.
Uso: python3 ferramentas/servidor.py [porta], na raiz do repositório. Só atende este computador."""
import http.server, os, re, sys
class H(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        m = re.fullmatch(r'/salva/([a-z0-9-]+\.(?:bin|json))', self.path)
        if not m: return self.send_error(404)
        open(os.path.join('ferramentas/assados', m.group(1)), 'wb').write(self.rfile.read(int(self.headers['Content-Length'])))
        self.send_response(204); self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
os.makedirs('ferramentas/assados', exist_ok=True)
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8796), H).serve_forever()
