import struct,json,sys
for f,o in zip(sys.argv[2::2],sys.argv[3::2]):
    b=open(f,'rb').read();n=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+n]);B=28+n
    for i,nome in enumerate(['cor.jpg','orm.jpg','nor.png']):
        v=j['bufferViews'][j['images'][i]['bufferView']];open(f'{sys.argv[1]}/{o}-{nome}','wb').write(b[B+v['byteOffset']:B+v['byteOffset']+v['byteLength']])
    a=j['accessors'];
    for nome,k in(('idx',0),('pos',1),('uv',2),('nrm',3)):
        v=j['bufferViews'][a[k]['bufferView']];open(f'{sys.argv[1]}/{o}-{nome}.bin','wb').write(b[B+v['byteOffset']:B+v['byteOffset']+v['byteLength']])
