#!/usr/bin/env python3
"""Usage : python3 outils/versionner.py 8  -> passe toute l'application en version 8."""
import re, sys, pathlib
v = sys.argv[1]
i = pathlib.Path('index.html'); s = pathlib.Path('sw.js')
h = re.sub(r'((?:js|css)/[\w-]+\.(?:js|css))(\?v=\d+)?', rf'\1?v={v}', i.read_text(encoding='utf-8'))
i.write_text(h, encoding='utf-8')
files = re.findall(r'(?:src|href)="((?:js|css)/[^"]+)"', h)
t = s.read_text(encoding='utf-8')
t = re.sub(r"const C='sq-app-v\d+';", f"const C='sq-app-v{v}';", t)
t = re.sub(r"const F=\[.*?\];", "const F=[" + ",".join(f"'{f}'" for f in ['./', *files]) + "];", t)
s.write_text(t, encoding='utf-8')
print(len(files), 'fichiers en version', v)
