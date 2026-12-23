"""Servidor local das prévias dos arredores. Uso: python3 servidor.py PORTA PASTA_DAS_FOTOS  (a raiz é a do repositório; POST /?n=nome.jpg grava a foto)"""
import http.server,sys,os,urllib.parse
raiz=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),"..",".."));porta,saida=int(sys.argv[1]),sys.argv[2]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=raiz,**k)
    def log_message(s,*a):pass
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def translate_path(s,p):
        if p.startswith('/__s/'):return os.path.join(saida,os.path.basename(p.split('?')[0]))
        return super().translate_path(p)
    def do_POST(s):
        n=os.path.basename(urllib.parse.parse_qs(urllib.parse.urlparse(s.path).query)['n'][0]);b=s.rfile.read(int(s.headers['Content-Length']));open(os.path.join(saida,n),'wb').write(b);s.send_response(200);s.end_headers()
http.server.ThreadingHTTPServer.request_queue_size=128
http.server.ThreadingHTTPServer(('127.0.0.1',porta),H).serve_forever()
