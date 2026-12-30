# Règles pour toutes les IA — ARK (dépôt SquadeIA)

## Avant de commencer
1. Lis docs/PROJET.md, docs/ARCHITECTURE.md, docs/ETAT.md et le fichier de ta tâche.
2. Selon la tâche : docs/DESIGN.md, docs/SECURITE.md.
3. Résume en 8 lignes maximum, puis seulement après, modifie.

## Façon de travailler
- Réponds en français simple : le propriétaire n'est pas développeur.
- N'invente rien : aucune fonction ni donnée fictive.
- Petites étapes vérifiées. Ce qui n'est pas testé est noté « non vérifié ».
- Tout doit rester gratuit et léger en données mobiles.

## Git
- Une tâche = une branche = une Pull Request. Jamais de commit direct sur main.
- index.html est un seul gros fichier : UNE SEULE tâche à la fois peut le modifier.
- Avant de commencer, pars de la dernière version de main.
- Modifie par petits remplacements ciblés, ne réécris jamais tout index.html.

## Rôles
- Code : logique et synchronisation
- Design : styles et mise en page
- Animation : transitions et sons
- Sécurité : squad-setup.sql et relecture de chaque PR

## Avant de finir
- `python3 outils/verifier.py` doit réussir.
- Teste en mode démo : index.html?demo=1
- Si index.html change, augmente la version du cache dans sw.js.
- Mets à jour le fichier de tâche et docs/ETAT.md.
