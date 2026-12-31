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
- Un **groupe de leçons** se termine toujours par **sa révision** ; la révision générale est à part, en fin de sujet. (Exception : les pronoms du présent, simple introduction.)
- Sujets détaillés : `docs/sujets/` (`articles-possessifs.md`, 16 leçons ; `adverbes.md`, 19 leçons ; `present-indicatif.md`, 14 leçons).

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
- Maîtriser une **révision** valide les leçons qu'elle couvre, dans le même type de jeu (et les plus faciles). Affiché « ✓ par révision », avec les étoiles réellement gagnées.
  - Articles : 5 → 1 à 4, 9 → 6 à 8, 15 → 10 à 14. Adverbes : 7 → 1 à 6, 12 → 8 à 11, 18 → 13 à 17. Présent : 5 → 2 à 4, 9 → 6 à 8, 13 → 10 à 12. Révision générale → toutes les leçons simples du sujet.
  - Une révision n'est **jamais validée par une autre** : elle a ses propres difficultés (genres différents mélangés au reste). Ne pas rééquilibrer ses questions.
  - Dans le contenu : champ `revise` (liste d'ids, ou `"tout"`).
- Le joueur peut commencer par n'importe quel type.
- Toutes les leçons sont ouvertes dès le départ (pour le moment).
- La liste des leçons s'ouvre sur la **dernière leçon jouée** du sujet (entourée en violet), pour ne pas devoir défiler ; « ← Sujets » reste visible en haut. Une partie quittée compte aussi, mais seulement jusqu'à la fermeture du jeu.
- Un **sujet** est maîtrisé quand toutes ses leçons sont maîtrisées dans le type le plus difficile.

## Vérification des réponses tapées
- Comparaison **sans tenir compte des majuscules** (tout passé en minuscules).
- Apostrophes `’` `‘` `´` `` ` `` traitées comme `'`.
- Espaces en trop ignorés (début, fin, espaces multiples).
- Une question peut avoir **plusieurs réponses acceptées** (synonymes : *adesso / ora*). La première est montrée comme correction, les autres entre parenthèses ; un synonyme n'est jamais un mauvais choix du choix multiple.
- Les **accents restent comptés** (*è* « est » ≠ *e* « et »).

## Clavier à l'écran
- Sur téléphone et tablette, « Mot manquant » utilise le clavier du jeu à la place de celui de l'appareil. Sur ordinateur : clavier physique.
- Une phrase trop longue pour l'écran est écrite plus petit pour tenir sur une ligne (minimum 17 px, ensuite deux lignes). Le champ de saisie reste toujours visible au-dessus du clavier.
- AZERTY **minuscule** à la largeur de l'écran, avec l'apostrophe, espace, ⌫ et OK. Les touches gardent toujours la même place.
- ⌫ est à droite du `p`, loin de OK : en jouant vite, on validait par erreur en voulant corriger.
- Les lettres absentes des réponses de la **leçon** sont **grisées et inactives** (calcul automatique ; jamais par question, ce qui donnerait la réponse).
- Les lettres accentuées n'apparaissent que si le sujet en a besoin.
- La touche de la lettre **attendue** a une zone de détection invisible agrandie de 25 %, d'après le nombre de lettres déjà tapées, même si le début est faux. La touche **retenue** s'allume.
- Pas de cases par lettre ni de validation automatique : elles révéleraient la longueur de la réponse.

## Score
- 1 point par bonne réponse (max 20 par partie).
- Étoiles : ★★★ = 20 points, ★★ = 15 points, ★ = 10 points.

## Pièces
- **Pièces gagnées** (statistiques) : total qui **ne fait que monter** ; il représente la quantité de jeu, alors que la maîtrise représente le niveau. À ne pas confondre avec le score sur 20.
- Seules les parties **terminées** comptent.
- 10 par bonne réponse ; 1re étoile 50, 2e étoile 100, 3e étoile 250 (elles s'additionnent : 3 étoiles d'un coup = 400) ; 1000 à la 3e partie à 20/20.
- Bonus d'étoiles et de maîtrise : **une fois par leçon et par type de jeu**.
- Les 1000 pièces demandent trois vraies parties à 20/20 : une validation par une révision ou par un type plus difficile n'en donne pas.
- **Pièces à dépenser** (partout ailleurs) : gagnées, moins achats, aides et dons, plus cadeaux reçus.
- Les gains sont recalculés à partir de tout l'historique (`js/pieces.js`), ils ne sont pas stockés : changer `BAREME` met à jour tout le monde.
- Affiché sur les sujets, les leçons, la fin de partie (détail des gains, pièces qui volent vers le total) et les statistiques. Pendant une partie, on garde « +1 » : les pièces ne sont acquises qu'à la fin.

## Dépenser les pièces
Catalogue et prix dans `js/boutique.js`. Prix **à l'essai** (depuis le 2026-12-30), à ajuster.
- **Boutique** : accessoires (tête, yeux, cou), monstres, décors, confettis. Acheté une fois, gardé pour toujours. Les 10 monstres d'origine restent gratuits.
- **Coup de pouce**, 150 : avant de répondre. « Mot manquant » → choix parmi 3 pour cette question ; choix multiple → un mauvais choix grisé.
- **Seconde chance**, 300 : après une erreur, **avant** de voir la bonne réponse ; nouvel essai. Pas proposée si le joueur n'a pas assez de pièces (la réponse s'affiche directement).
- **Une seule aide par partie**, l'une ou l'autre. La partie compte normalement pour la maîtrise. Payée tout de suite, même si on se trompe encore ou si on quitte.
- Prix **fixe** : un prix qui monte dans la journée pénaliserait ceux qui jouent beaucoup.
- **Cadeaux** entre joueurs du compte : pièces ou objets (l'objet change de propriétaire). Annonce à l'ouverture chez celui qui reçoit, historique des dons et des cadeaux reçus.

## Album d'Italie
- Une vignette par leçon **maîtrisée** (en jouant ou par une révision), dorée pour les révisions. Rien n'est stocké.
- Contenu dans `js/album.js`, par identifiant de leçon : **une nouvelle leçon demande une nouvelle vignette**.

## Joueurs
- Un **superviseur** crée le compte (seul à avoir un mot de passe) avec au moins un joueur, et peut en ajouter d'autres.
- Le superviseur est lui-même un joueur.
- Une fois connecté, on passe d'un joueur à l'autre sans mot de passe.
- Au lancement, le jeu ouvre directement les **sujets** avec le **dernier joueur utilisé sur cet appareil** (retenu dans le navigateur). « Qui joue ? » n'apparaît que si on ne le connaît pas et qu'il y a plusieurs joueurs.
- **Menu joueur** en haut à droite (nom + avatar, le nom toujours visible) : changer de joueur, ajouter un joueur, statistiques, se déconnecter. Pas de menu pendant une partie.
- Un joueur ajouté devient le joueur courant. L'ajout demande le **mot de passe du superviseur**.
- **Mon joueur** : changer nom, monstre, accessoires, décor et confettis, sans mot de passe.
- Se déconnecter demande confirmation : seul le superviseur a le mot de passe pour revenir.
- Chaque joueur a un **nom** et un **avatar** (petite sélection de monstres ludiques).

## Statistiques
- Accessibles à tous les joueurs du compte.
- Pistes : nombre de parties jouées par leçon, courbe des réussites par leçon et type de jeu. À affiner.

## Animations
- Réglages dans `js/animations.js` : chaque animation se coupe en passant sa ligne à `false`.
- **Fond** : les cercles se promènent lentement, immobiles **pendant une partie** pour ne pas distraire ; hors partie, ils éclatent quand on les touche.
- **Monstres** : yeux qui clignent, antennes et oreilles qui bougent.
- **Listes** : les cartes des sujets et des leçons arrivent l'une après l'autre.
- **Bonne réponse** : le monstre saute, « +1 » s'envole vers le score. **Mauvaise** : la réponse tremble, le monstre fait la moue.
- **Série** : flamme à partir de 5 bonnes réponses de suite, elle grandit ; remise à zéro à la première erreur.
- **Fin de partie** : étoiles qui tombent et score qui défile ; confettis à 20/20 ; tampon « Maîtrisé ! » quand un type de jeu **vient** d'être maîtrisé.
- Aucune animation ne ralentit le jeu. Si l'appareil demande moins d'animations, celles-ci sont coupées.
