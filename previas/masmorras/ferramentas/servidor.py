"""Servidor da prévia das masmorras: serve o repositório e grava em previas/masmorras/ as imagens que a página manda.
Uso, na raiz do repositório: python3 previas/masmorras/ferramentas/servidor.py [porta]. Só atende este computador."""
import http.server, os, re, sys
AQUI = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
os.chdir(os.path.join(AQUI, '..', '..'))
class H(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        m = re.fullmatch(r'/salva/([a-z0-9-]+\.(?:jpg|json))', self.path)
        if not m: return self.send_error(404)
        with open(os.path.join(AQUI, m.group(1)), 'wb') as f: f.write(self.rfile.read(int(self.headers['Content-Length'])))
        self.send_response(204); self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8931), H).serve_forever()
