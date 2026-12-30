# Architecture
- PWA : un seul index.html (HTML, CSS et plusieurs scripts), sw.js, manifest.webmanifest.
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
