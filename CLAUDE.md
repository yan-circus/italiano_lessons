# italiano_lessons

Jeu pédagogique pour apprendre la **grammaire italienne** à des joueurs **francophones**.

## Principe
- Leçons par sujet de grammaire (articles définis/indéfinis, conjugaison, etc.).
- Chaque sujet : des exercices + des degrés de maîtrise.
- Plusieurs joueurs, progression stockée dans Firebase / Firestore.
- Règles détaillées (parties, maîtrise, score, joueurs) : `docs/conception.md`, à tenir à jour à chaque décision.

## Infra
- GitHub : `yan-circus/italiano_lessons` (public). Compte `yan-circus` (tiret). Hébergement prévu : GitHub Pages.
- Firebase : projet dédié `italiano-lessons`, app web « Italiano Lessons Web ».
- Firestore : base `(default)` en `europe-west9` (Paris). Règles : `firestore.rules` (déployer avec `firebase deploy --only firestore:rules`).
- Auth : e-mail + mot de passe (compte superviseur uniquement).
- Liens console pour l'utilisateur : toujours avec `/u/1/` (sinon mauvais compte Google).

## Technique
- HTML/CSS/JS sans framework ni build, modules ES. SDK Firebase 13.5.1 depuis le CDN gstatic.
- `js/jeu.js` : moteur (items, tirage, vérification, leurres), sans DOM → testable avec node.
- `js/clavier.js` : clavier à l'écran (tactile), touches actives déduites des réponses de la leçon.
- `js/animations.js` : animations, chacune activable ou non dans `ANIMATIONS`.
- `js/progression.js` : maîtrise calculée à partir de la liste des parties.
- `js/pieces.js` : pièces gagnées (`BAREME`), recalculées à partir des parties.
- `js/boutique.js` : catalogue, prix des aides, solde. `js/decors.js` : fonds SVG. `js/album.js` : une vignette par leçon (à compléter pour chaque nouvelle leçon).
- `js/firebase.js` : Auth + Firestore (`comptes/{uid}/joueurs/{id}/parties/{id}` et `/mouvements/{id}` : achats, aides, cadeaux).
- `js/ecrans-*.js` : écrans (compte, jeu, boutique et album, stats). `js/avatars.js` : monstres et accessoires SVG.
- `js/contenu/<sujet>.js` : contenu d'un sujet. Item = `"français|italien"`, partie à trouver entre `[crochets]` ; synonymes acceptés avec `/` : `[adesso/ora]`.

## Développement
- Serveur local sans cache : `python3 tools/serve.py` → http://localhost:8000
- Avec émulateurs Firebase (tests) : `firebase emulators:start --only auth,firestore` puis http://localhost:8000/?emu=1
- Version : `python3 tools/bump.py X.Y.Z` à chaque modif (met à jour l'affichage et tous les `?v=` anti-cache).
  Tous les imports internes portent `?v=` : en ajouter un sans le suffixe chargerait le module deux fois.

## Méthode de travail sur le contenu
- On **échange longuement d'abord** sur chaque sujet (ce qu'il faut apprendre et maîtriser) **avant** de créer les leçons.
- Ne pas décider seul du niveau visé, du découpage des sujets ou du système de maîtrise : en discuter avec l'utilisateur.
- Toutes les explications et consignes destinées aux joueurs sont en français.
