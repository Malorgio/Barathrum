#!/usr/bin/env python3
"""Junta fonte.html e dados.json em mapa.html, um arquivo só, que abre com duplo clique."""
import pathlib
p=pathlib.Path(__file__).parent
s=(p/'fonte.html').read_text()
assert s.count('/*DADOS*/null')==1
(p/'mapa.html').write_text(s.replace('/*DADOS*/null',(p/'dados.json').read_text().replace('</','<\\/')))
print((p/'mapa.html').stat().st_size)
