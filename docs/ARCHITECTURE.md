# Architecture
- PWA : index.html (structure), css/, js/, sw.js, manifest.webmanifest.

## Fichiers (chargés dans cet ordre)
- css/base.css, shell.css, superieurs.css, comptes.css : styles
- js/minuteries.js, icones-svg.js : réglages d’affichage
- js/app-1.js : données, compétences, classement
- js/app-2.js : fiches, formulaires, export
- js/app-3.js : comptes, synchro, académie, messagerie, gestion
- js/app-4.js : photos, envoi hors ligne, connexion, démarrage
- js/emojis.js : emojis vers icônes
- js/complements.js : ajouts récents et service worker
- js/profil.js : page Réglages et liste des membres
- js/langue.js : traduction de l'interface (tout nouveau texte doit y être ajouté)
- css/redesign.css : retouches du redesign
Ce découpage suit l’ordre d’origine du code, pas des thèmes stricts : cherche le nom de la fonction dans tout js/ avant de modifier.
- Hébergement : GitHub Pages. Base : Supabase (squad-setup.sql, relançable en entier).
- Bibliothèque : supabase.min.js en local, CDN en secours.
- Tables : profiles, docs (clé/valeur), media, presence, avatars.
- Couches : SDB (en ligne), LDB (démo ?demo=1), DEAD (hors ligne).
- Clés docs : person: teams projects catalog comps mod: acq: chan: msg: rx: ann: app: rec: skp: ref: sup: dec:

## Pièges
- Plusieurs fonctions sont réenveloppées (renderA, renderMsgs, showAuth, enter, SDB.put...) : cherche un nom avant d'en créer un (fonction ou classe CSS).
- Nouveau préfixe de clé : mettre à jour les règles d_sel/d_ins/d_upd/d_del.
- SDB.put avale les erreurs.
- L'application Android copie le site au moment du build : relancer le build après une mise à jour.
