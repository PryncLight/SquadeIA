#!/usr/bin/env python3
"""Vérifie la syntaxe JavaScript, les fichiers chargés et les versions (il faut Node)."""
import re, subprocess, sys, pathlib
h = pathlib.Path('index.html').read_text(encoding='utf-8')
sw = pathlib.Path('sw.js').read_text(encoding='utf-8')
erreurs = []
version = re.search(r"sq-app-v(\d+)", sw).group(1)
refs = re.findall(r'(?:src|href)="((?:js|css)/[^"]+)"', h)
for ref in refs:
    chemin, _, v = ref.partition('?v=')
    if not pathlib.Path(chemin).is_file():
        erreurs.append(f'fichier manquant : {chemin}')
    if v != version or f"'{ref}'" not in sw:
        erreurs.append(f'version non à jour : {ref} (lancer outils/versionner.py)')
for f in [*pathlib.Path('js').glob('*.js'), pathlib.Path('sw.js')]:
    if f.parent.name == 'js' and not any(r.startswith(f.as_posix()) for r in refs):
        erreurs.append(f'fichier jamais chargé : {f}')
    if subprocess.run(['node', '--check', str(f)]).returncode:
        erreurs.append(f'erreur de syntaxe : {f}')
print('\n'.join(erreurs) or f'Tout est bon : {len(refs)} fichiers, version {version}')
sys.exit(1 if erreurs else 0)
