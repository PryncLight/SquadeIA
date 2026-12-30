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
- Deux tâches en parallèle ne modifient jamais le même fichier : note tes fichiers dans ta tâche et lis les Pull Requests ouvertes.
- Avant de commencer, pars de la dernière version de main.
- Modifie par petits remplacements ciblés, ne réécris jamais un fichier entier.
- Les fichiers js/ partagent les mêmes noms globaux et se chargent dans l’ordre d’index.html : un code exécuté au chargement ne doit rien utiliser d’un fichier suivant.

## Rôles
- Code : logique et synchronisation
- Design : styles et mise en page
- Animation : transitions et sons
- Sécurité : squad-setup.sql et relecture de chaque PR

## Mise en ligne (après fusion, une seule personne, dans sa propre petite Pull Request)
- `python3 outils/versionner.py <numéro suivant>`

## Avant de finir
- `python3 outils/verifier.py` doit réussir.
- Teste en mode démo : index.html?demo=1
- Ne change PAS le numéro de version dans ta branche (cela créerait des conflits) : il se change une seule fois, sur main, avant la mise en ligne.
- Mets à jour le fichier de tâche et docs/ETAT.md.
