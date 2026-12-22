# servidor da previa: GET da pasta do repositorio; POST /previas/ferrugal/<nome>.(jpg|json) grava
import sys,os,re,http.server,socketserver
root,port=sys.argv[1],int(sys.argv[2]);os.chdir(root)
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(s): s.send_header('Cache-Control','no-store');super().end_headers()
    def log_message(s,*a): pass
    def do_POST(s):
        m=re.fullmatch(r'/([a-z0-9-]+\.(jpg|json))',s.path);b=s.rfile.read(int(s.headers['Content-Length']))
        if not m: s.send_error(400);return
        if m[2]=='jpg' and b.startswith(b'data:'):
            import base64;b=base64.b64decode(b.split(b',',1)[1])
        open('previas/ferrugal/'+m[1],'wb').write(b);s.send_response(200);s.end_headers();s.wfile.write(b'ok')
class S(socketserver.ThreadingMixIn,http.server.HTTPServer): daemon_threads=True
S(('127.0.0.1',port),H).serve_forever()
