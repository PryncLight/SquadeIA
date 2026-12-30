#!/usr/bin/env python3
"""Vérifie la syntaxe JavaScript d'index.html et de sw.js (il faut Node)."""
import re, subprocess, sys, tempfile, pathlib
html = pathlib.Path('index.html').read_text(encoding='utf-8')
codes = re.findall(r'<script>(.*?)</script>', html, re.S)
codes.append(pathlib.Path('sw.js').read_text(encoding='utf-8'))
erreurs = 0
for i, code in enumerate(codes, 1):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write(code)
    erreurs += subprocess.run(['node', '--check', f.name]).returncode != 0
print(f'{len(codes)} blocs vérifiés, {erreurs} en erreur')
sys.exit(1 if erreurs else 0)
