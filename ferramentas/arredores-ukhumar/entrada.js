/* o que vem de fora: o relevo gravado do jogo e a planta */
globalThis.RELEVO=(()=>{const b=read('ferramentas/arredores-ukhumar/relevo.bin','binary');return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);})();
globalThis.PLANTA=read('src/v8/16m-ukhumar-arredores.js');
