# Conception du jeu

Décisions prises avec l'utilisateur. Les valeurs chiffrées sont provisoires et seront ajustées en testant.

## Structure
- **Sujet** → plusieurs **leçons** classées par difficulté → chaque leçon se joue dans plusieurs **types de jeu**.
- Types de jeu (du plus facile au plus difficile, liste évolutive) :
  0. **choix avec indice** : choix multiple, avec un indice sous le mot italien (le singulier pour un pluriel, sinon le genre).
  1. **multiple choice** : choisir parmi 3 propositions.
  2. **type missing word** : taper le mot manquant (ex. l'article ou le possessif).
  3. **type answer** : traduire et taper toute la réponse.
- Sens : question en **français**, réponse en **italien**.
- Chaque sujet choisit ses types de jeu. Le type le plus difficile **du sujet** sert pour la maîtrise. Ex. « Articles et possessifs » : choix avec indice + choix multiple + mot manquant (la réponse complète demanderait l'orthographe des noms, hors objectif).
- Chaque leçon a un **texte d'aide** (détails et explications sur ses notions), ouvert par une icône **« ? »** placée à côté du nom de la leçon, sur l'écran de choix des leçons. L'aide n'est pas accessible pendant une partie.
- Sujets détaillés : `docs/sujets/` (premier sujet : `articles-possessifs.md`, 15 leçons).

## Partie et progression
- Une partie = **20 questions**.
- Chaque leçon a une **réserve d'items** (mots ou expressions correspondant à son schéma) **plus grande que 20** ; une partie en tire 20 au hasard, pour ne pas toujours retomber sur les mêmes questions.
- Partie **réussie** = **20/20**.
- **Bonne réponse** : bref flash vert (0,4 s) puis question suivante, sans clic.
- **Mauvaise réponse** : « Raté… » + la bonne réponse, et le joueur clique sur « Suivant » (ou Entrée).
- Après une erreur, la partie continue jusqu'au bout (points et étoiles comptés, mais partie non réussie).
- Une question ratée est **reposée 2 questions plus loin** (q12 ratée → q14 = q12), à la place d'une autre : la partie garde 20 questions. Ratée à l'avant-dernière → reposée en dernier ; ratée à la dernière → pas reposée. Ratée de nouveau → reposée encore.
- Pendant la partie : bandeau en haut avec l'avatar et le nom du joueur, le décompte (14/20) et le score.
- Un type de jeu est **maîtrisé** sur une leçon après **3 parties réussies** (consécutives ou non).
- Maîtriser un type plus difficile valide les types plus faciles de la même leçon.
- Le joueur peut commencer par n'importe quel type.
- Toutes les leçons sont ouvertes dès le départ (pour le moment).
- Un **sujet** est maîtrisé quand toutes ses leçons sont maîtrisées dans le type le plus difficile.

## Vérification des réponses tapées
- Comparaison **sans tenir compte des majuscules** (tout passé en minuscules).
- Apostrophes `’` `‘` `´` `` ` `` traitées comme `'`.
- Espaces en trop ignorés (début, fin, espaces multiples).
- Les **accents restent comptés** (*è* « est » ≠ *e* « et »).

## Score
- 1 point par bonne réponse (max 20 par partie).
- Étoiles : ★★★ = 20 points, ★★ = 15 points, ★ = 10 points.

## Joueurs
- Un **superviseur** crée le compte (seul à avoir un mot de passe) avec au moins un joueur, et peut en ajouter d'autres.
- Le superviseur est lui-même un joueur.
- Une fois connecté, on passe d'un joueur à l'autre sans mot de passe.
- Chaque joueur a un **nom** et un **avatar** (petite sélection de monstres ludiques).

## Statistiques
- Accessibles à tous les joueurs du compte.
- Pistes : nombre de parties jouées par leçon, courbe des réussites par leçon et type de jeu. À affiner.
