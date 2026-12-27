// Sujet : Articles et possessifs (15 leçons). Voir docs/sujets/articles-possessifs.md
// Format d'un item : "français|italien" avec la partie à trouver entre [crochets].
// Choix multiple : leurres tirés de `choix`, ou calculés par `leurres(reponse)`.

import { leurresPossessif } from "../jeu.js?v=0.5.0";

// ---------- Leurres ----------
const DEF_SING = ["il", "lo", "l'", "la"];
const DEF_PLUR = ["i", "gli", "le"];
const INDEF_SING = ["un", "uno", "una", "un'"];
const INDEF_PLUR = ["dei", "degli", "delle"];
const GROUPES = [DEF_SING, DEF_PLUR, INDEF_SING, INDEF_PLUR];

/** Leurres plausibles : même famille d'article (singulier/pluriel), ou variantes du possessif. */
function leurresAuto(reponse) {
  const groupe = GROUPES.find((g) => g.includes(reponse));
  if (groupe) return groupe.filter((x) => x !== reponse);
  return leurresPossessif(reponse);
}

// ---------- A. Articles définis ----------
const L1 = {
  id: "ap-01",
  titre: "il / la / i / le",
  bloc: "Articles définis",
  choix: ["il", "la", "i", "le"],
  aide: `
    <p>Devant un nom qui commence par une <b>consonne</b> :</p>
    <table class="tableau">
      <tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
      <tr><th>Masculin</th><td><b>il</b> cane</td><td><b>i</b> cani</td></tr>
      <tr><th>Féminin</th><td><b>la</b> casa</td><td><b>le</b> case</td></tr>
    </table>
    <p>Le pluriel des noms :</p>
    <ul>
      <li>masculin : <b>-o / -e → -i</b> (libro → libri, cane → cani)</li>
      <li>féminin : <b>-a → -e</b> (casa → case)</li>
    </ul>
    <p class="attention">⚠️ <b>le</b> n'est jamais masculin en italien : c'est le <b>féminin pluriel</b>.<br>
    <i>le chien</i> = <b>il</b> cane, <i>les maisons</i> = <b>le</b> case.</p>
    <p>Dans cette leçon, tous les mots ont le même genre en français et en italien.</p>`,
  items: [
    "le chien|[il] cane", "les chiens|[i] cani",
    "le livre|[il] libro", "les livres|[i] libri",
    "le chat|[il] gatto", "les chats|[i] gatti",
    "le pain|[il] pane",
    "le train|[il] treno", "les trains|[i] treni",
    "le lit|[il] letto",
    "le vin|[il] vino",
    "le garçon|[il] ragazzo", "les garçons|[i] ragazzi",
    "le jardin|[il] giardino",
    "le téléphone|[il] telefono",
    "le fromage|[il] formaggio",
    "le cheval|[il] cavallo", "les chevaux|[i] cavalli",
    "le verre|[il] bicchiere",
    "le poisson|[il] pesce",
    "le chapeau|[il] cappello",
    "le jour|[il] giorno", "les jours|[i] giorni",
    "la maison|[la] casa", "les maisons|[le] case",
    "la pizza|[la] pizza", "les pizzas|[le] pizze",
    "la voiture|[la] macchina",
    "la fille|[la] ragazza", "les filles|[le] ragazze",
    "la porte|[la] porta", "les portes|[le] porte",
    "la fenêtre|[la] finestra",
    "la lune|[la] luna",
    "la pomme|[la] mela", "les pommes|[le] mele",
    "la chambre|[la] camera",
    "la chaise|[la] sedia", "les chaises|[le] sedie",
    "la tête|[la] testa",
    "la nuit|[la] notte",
    "la viande|[la] carne",
    "la clé|[la] chiave", "les clés|[le] chiavi",
    "la page|[la] pagina",
  ],
};

const L2 = {
  id: "ap-02",
  titre: "l' devant voyelle",
  bloc: "Articles définis",
  choix: ["l'", "gli", "le", "la", "il", "i"],
  aide: `
    <p>Devant un nom qui commence par une <b>voyelle</b>, le singulier devient <b>l'</b>, au masculin comme au féminin :</p>
    <table class="tableau">
      <tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
      <tr><th>Masculin</th><td><b>l'</b>amico</td><td><b>gli</b> amici</td></tr>
      <tr><th>Féminin</th><td><b>l'</b>amica</td><td><b>le</b> amiche</td></tr>
    </table>
    <p class="attention">⚠️ Au pluriel, il faut connaître le genre du mot :<br>
    masculin → <b>gli</b> (gli alberi), féminin → <b>le</b>, sans apostrophe (le isole).</p>
    <p>Astuce : un nom en <b>-o</b> est presque toujours masculin, un nom en <b>-a</b> presque toujours féminin.
    Pour les noms en <b>-e</b>, il faut les apprendre (l'ospedale est masculin, l'estate est féminin).</p>`,
  items: [
    "l'ami|[l']amico", "les amis|[gli] amici",
    "l'amie|[l']amica", "les amies|[le] amiche",
    "l'arbre|[l']albero", "les arbres|[gli] alberi",
    "l'eau|[l']acqua",
    "l'hôpital|[l']ospedale", "les hôpitaux|[gli] ospedali",
    "l'œil|[l']occhio", "les yeux|[gli] occhi",
    "l'avion|[l']aereo", "les avions|[gli] aerei",
    "l'île|[l']isola", "les îles|[le] isole",
    "l'heure|[l']ora", "les heures|[le] ore",
    "l'idée|[l']idea", "les idées|[le] idee",
    "l'an|[l']anno", "les ans|[gli] anni",
    "l'animal|[l']animale", "les animaux|[gli] animali",
    "l'orange|[l']arancia", "les oranges|[le] arance",
    "l'insecte|[l']insetto", "les insectes|[gli] insetti",
    "l'olive|[l']oliva", "les olives|[le] olive",
    "l'herbe|[l']erba",
    "l'ombre|[l']ombra",
    "l'été|[l']estate",
    "l'or|[l']oro",
  ],
};

const L3 = {
  id: "ap-03",
  titre: "lo / gli et tous les cas",
  bloc: "Articles définis",
  leurres: leurresAuto,
  aide: `
    <p>Au masculin, on utilise <b>lo</b> (pluriel <b>gli</b>) devant :</p>
    <ul>
      <li><b>s + consonne</b> : lo studente, lo sport, lo specchio</li>
      <li><b>z</b> : lo zaino, lo zio, lo zoo</li>
      <li><b>gn</b> : lo gnomo</li>
      <li><b>ps</b> : lo psicologo</li>
      <li>plus rares : <b>pn</b> (lo pneumatico), <b>y</b> (lo yogurt), <b>x</b> (lo xilofono)</li>
    </ul>
    <table class="tableau">
      <tr><th>Singulier</th><th>Pluriel</th></tr>
      <tr><td><b>lo</b> zaino</td><td><b>gli</b> zaini</td></tr>
      <tr><td><b>lo</b> studente</td><td><b>gli</b> studenti</td></tr>
    </table>
    <p class="attention">⚠️ Ça ne concerne que le <b>masculin</b>. Au féminin, rien ne change :
    <b>la</b> zia → <b>le</b> zie, <b>la</b> scuola → <b>le</b> scuole.</p>
    <p>Cette leçon mélange tous les cas (il, lo, l', la, i, gli, le). Les mots ont toujours
    <b>le même genre</b> qu'en français : pense au genre du mot français, puis regarde la première lettre du mot italien.</p>`,
  items: [
    "le sac à dos|[lo] zaino", "les sacs à dos|[gli] zaini",
    "l'étudiant|[lo] studente", "les étudiants|[gli] studenti",
    "le sport|[lo] sport", "les sports|[gli] sport",
    "l'oncle|[lo] zio", "les oncles|[gli] zii",
    "le miroir|[lo] specchio", "les miroirs|[gli] specchi",
    "l'espace|[lo] spazio",
    "le stade|[lo] stadio", "les stades|[gli] stadi",
    "le sucre|[lo] zucchero",
    "le gnome|[lo] gnomo", "les gnomes|[gli] gnomi",
    "le psychologue|[lo] psicologo", "les psychologues|[gli] psicologi",
    "l'écureuil|[lo] scoiattolo",
    "le spectacle|[lo] spettacolo", "les spectacles|[gli] spettacoli",
    "l'étranger|[lo] straniero", "les étrangers|[gli] stranieri",
    "le zoo|[lo] zoo",
    "l'écrivain|[lo] scrittore", "les écrivains|[gli] scrittori",
    "le salaire|[lo] stipendio",
    "le yaourt|[lo] yogurt",
    "le pneu|[lo] pneumatico", "les pneus|[gli] pneumatici",
    "le scorpion|[lo] scorpione",
    // féminins (même genre qu'en français) : pas de « lo » au féminin
    "la tante|[la] zia", "les tantes|[le] zie",
    "l'école|[la] scuola", "les écoles|[le] scuole",
    "l'étoile|[la] stella", "les étoiles|[le] stelle",
    "la plage|[la] spiaggia", "les plages|[le] spiagge",
    "la soupe|[la] zuppa",
    "l'équipe|[la] squadra", "les équipes|[le] squadre",
    "l'étudiante|[la] studentessa", "les étudiantes|[le] studentesse",
    "l'écharpe|[la] sciarpa", "l'histoire|[la] storia", "l'épaule|[la] spalla",
    // rappels des leçons 1 et 2
    "le chien|[il] cane", "les livres|[i] libri", "la porte|[la] porta", "les maisons|[le] case",
    "l'ami|[l']amico", "les arbres|[gli] alberi", "l'amie|[l']amica", "les îles|[le] isole",
  ],
};

const PIEGES_GENRE_DEF = [
  "la mer|[il] mare", "la fleur|[il] fiore", "les fleurs|[i] fiori",
  "la dent|[il] dente", "les dents|[i] denti",
  "la table|[il] tavolo", "la couleur|[il] colore", "les couleurs|[i] colori",
  "la méthode|[il] metodo", "la glace|[il] gelato", "la cuillère|[il] cucchiaio",
  "la douleur|[il] dolore", "la fumée|[il] fumo", "l'ordinateur|[il] computer",
  "le stylo|[la] penna", "les stylos|[le] penne", "le sac|[la] borsa", "le gâteau|[la] torta",
  "le problème|[il] problema", "les problèmes|[i] problemi",
  "la botte|[lo] stivale", "les bottes|[gli] stivali",
  "l'erreur|[lo] sbaglio", "la grève|[lo] sciopero",
];

const L_GENRE = {
  id: "ap-genre",
  titre: "Genre différent du français",
  bloc: "Articles définis",
  leurres: leurresAuto,
  aide: `
    <p>Certains mots n'ont <b>pas le même genre</b> en italien et en français. C'est un piège fréquent :
    il ne faut pas se fier au français.</p>
    <table class="tableau">
      <tr><th>Français</th><th>Italien</th></tr>
      <tr><td>la mer, la fleur, la dent</td><td><b>il</b> mare, <b>il</b> fiore, <b>il</b> dente</td></tr>
      <tr><td>la table, la couleur</td><td><b>il</b> tavolo, <b>il</b> colore</td></tr>
      <tr><td>la botte, la grève</td><td><b>lo</b> stivale, <b>lo</b> sciopero</td></tr>
      <tr><td>le stylo, le sac, le gâteau</td><td><b>la</b> penna, <b>la</b> borsa, <b>la</b> torta</td></tr>
    </table>
    <p><b>Astuce : fais confiance à la fin du mot italien.</b></p>
    <ul>
      <li><b>-o</b> → presque toujours masculin (il tavolo, il gelato)</li>
      <li><b>-a</b> → presque toujours féminin (la penna, la torta)</li>
      <li><b>-e</b> → masculin ou féminin : à apprendre (il fiore, il mare, mais la chiave)</li>
    </ul>
    <p class="attention">⚠️ Exceptions en <b>-a</b> masculines : <b>il</b> problema, <b>il</b> pianeta (pluriel : i problemi, i pianeti).</p>`,
  items: [
    ...PIEGES_GENRE_DEF,
    "les tables|[i] tavoli", "les cuillères|[i] cucchiai", "les gâteaux|[le] torte", "les sacs|[le] borse",
    "le nuage|[la] nuvola", "les nuages|[le] nuvole",
    "le printemps|[la] primavera",
    "la valeur|[il] valore", "la chaleur|[il] calore",
    "le mensonge|[la] bugia", "les mensonges|[le] bugie",
    "le dos|[la] schiena",
    "la souris|[il] topo", "les souris|[i] topi",
    "le choix|[la] scelta",
    "la planète|[il] pianeta", "les planètes|[i] pianeti",
  ],
};

const L4 = {
  id: "ap-04",
  titre: "Révision des articles définis",
  bloc: "Articles définis",
  leurres: leurresAuto,
  aide: `
    <p>Tous les articles définis mélangés :</p>
    <table class="tableau">
      <tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
      <tr><th>Masc. (consonne)</th><td>il</td><td>i</td></tr>
      <tr><th>Masc. (s+cons., z, gn, ps)</th><td>lo</td><td>gli</td></tr>
      <tr><th>Masc. (voyelle)</th><td>l'</td><td>gli</td></tr>
      <tr><th>Féminin</th><td>la</td><td>le</td></tr>
      <tr><th>Fém. (voyelle)</th><td>l'</td><td>le</td></tr>
    </table>
    <p class="attention">⚠️ N'oublie pas les mots qui <b>changent de genre</b> entre le français et l'italien (leçon précédente).<br>
    <i>la mer</i> = <b>il</b> mare, <i>la fleur</i> = <b>il</b> fiore, <i>la dent</i> = <b>il</b> dente,
    <i>le stylo</i> = <b>la</b> penna, <i>le sac</i> = <b>la</b> borsa.</p>
    <p>Et un mot masculin en <b>-a</b> : <b>il</b> problema → <b>i</b> problemi.</p>`,
  items: [
    ...PIEGES_GENRE_DEF,
    "le chien|[il] cane", "les amis|[gli] amici", "l'eau|[l']acqua", "les maisons|[le] case",
    "le sac à dos|[lo] zaino", "les étudiants|[gli] studenti", "l'arbre|[l']albero",
    "les filles|[le] ragazze", "les idées|[le] idee", "le zoo|[lo] zoo", "les livres|[i] libri",
    "l'île|[l']isola", "les oncles|[gli] zii",
  ],
};

// ---------- B. Articles indéfinis ----------
const L5 = {
  id: "ap-05",
  titre: "un / una",
  bloc: "Articles indéfinis",
  choix: INDEF_SING,
  aide: `
    <p>Devant un nom qui commence par une <b>consonne</b> :</p>
    <ul>
      <li>masculin : <b>un</b> cane, <b>un</b> libro</li>
      <li>féminin : <b>una</b> casa, <b>una</b> pizza</li>
    </ul>
    <p>C'est comme en français : <i>un</i> → <b>un</b>, <i>une</i> → <b>una</b>.</p>
    <p>Dans cette leçon, tous les mots ont le même genre en français et en italien.</p>`,
  items: [
    "un chien|[un] cane", "un livre|[un] libro", "un chat|[un] gatto", "un train|[un] treno",
    "un garçon|[un] ragazzo", "un jardin|[un] giardino", "un téléphone|[un] telefono",
    "un verre|[un] bicchiere", "un poisson|[un] pesce", "un chapeau|[un] cappello",
    "un jour|[un] giorno", "un magasin|[un] negozio", "un médecin|[un] medico",
    "un lit|[un] letto", "un cheval|[un] cavallo",
    "une maison|[una] casa", "une pizza|[una] pizza", "une voiture|[una] macchina",
    "une fille|[una] ragazza", "une porte|[una] porta", "une fenêtre|[una] finestra",
    "une pomme|[una] mela", "une chaise|[una] sedia", "une chambre|[una] camera",
    "une clé|[una] chiave", "une page|[una] pagina", "une nuit|[una] notte",
    "une lettre|[una] lettera", "une fête|[una] festa", "une bouteille|[una] bottiglia",
    "une jupe|[una] gonna",
  ],
};

const L6 = {
  id: "ap-06",
  titre: "uno / un / un'",
  bloc: "Articles indéfinis",
  choix: INDEF_SING,
  aide: `
    <table class="tableau">
      <tr><th>Article</th><th>Quand ?</th><th>Exemple</th></tr>
      <tr><td><b>uno</b></td><td>masculin devant s + consonne, z, gn, ps (comme <b>lo</b>)</td><td>uno zaino, uno studente</td></tr>
      <tr><td><b>un</b></td><td>masculin devant une voyelle, <b>sans apostrophe</b></td><td>un amico, un albero</td></tr>
      <tr><td><b>un'</b></td><td>féminin devant une voyelle, <b>avec apostrophe</b></td><td>un'amica, un'isola</td></tr>
      <tr><td><b>una</b></td><td>féminin devant une consonne, <b>même s + consonne ou z</b></td><td>una zia, una scuola</td></tr>
    </table>
    <p class="attention">⚠️ L'apostrophe dit le genre : <b>un amico</b> (masculin) mais <b>un'amica</b> (féminin).<br>
    ⚠️ <b>uno</b> n'existe qu'au masculin : <i>une tante</i> = <b>una</b> zia.</p>`,
  items: [
    "un sac à dos|[uno] zaino", "un étudiant|[uno] studente", "un oncle|[uno] zio",
    "un miroir|[uno] specchio", "un stade|[uno] stadio", "un gnome|[uno] gnomo",
    "un psychologue|[uno] psicologo", "un écureuil|[uno] scoiattolo", "un yaourt|[uno] yogurt",
    "un spectacle|[uno] spettacolo", "un écrivain|[uno] scrittore", "un zoo|[uno] zoo",
    "un sport|[uno] sport",
    "un ami|[un] amico", "un arbre|[un] albero", "un avion|[un] aereo", "un hôpital|[un] ospedale",
    "un an|[un] anno", "un animal|[un] animale", "un insecte|[un] insetto", "un homme|[un] uomo",
    "une amie|[un']amica", "une île|[un']isola", "une heure|[un']ora", "une idée|[un']idea",
    "une orange|[un']arancia", "une olive|[un']oliva",
    "une tante|[una] zia", "une école|[una] scuola", "une étudiante|[una] studentessa",
    "une psychologue|[una] psicologa", "une étoile|[una] stella",
  ],
};

const L7 = {
  id: "ap-07",
  titre: "dei / degli / delle",
  bloc: "Articles indéfinis",
  choix: INDEF_PLUR,
  aide: `
    <p>Pour dire <b>des</b>, l'italien utilise <b>di + article défini</b> :</p>
    <table class="tableau">
      <tr><th>Article défini</th><th>→ « des »</th><th>Exemple</th></tr>
      <tr><td>i</td><td><b>dei</b></td><td>dei libri</td></tr>
      <tr><td>gli</td><td><b>degli</b></td><td>degli amici, degli studenti</td></tr>
      <tr><td>le</td><td><b>delle</b></td><td>delle case, delle amiche</td></tr>
    </table>
    <p>Astuce : trouve d'abord <i>les</i> (i, gli ou le), puis ajoute <b>de-</b> : i → <b>dei</b>, gli → <b>degli</b>, le → <b>delle</b>.</p>`,
  items: [
    "des livres|[dei] libri", "des chiens|[dei] cani", "des chats|[dei] gatti",
    "des garçons|[dei] ragazzi", "des trains|[dei] treni", "des verres|[dei] bicchieri",
    "des chapeaux|[dei] cappelli", "des médecins|[dei] medici",
    "des amis|[degli] amici", "des arbres|[degli] alberi", "des étudiants|[degli] studenti",
    "des sacs à dos|[degli] zaini", "des oncles|[degli] zii", "des miroirs|[degli] specchi",
    "des animaux|[degli] animali", "des spectacles|[degli] spettacoli", "des avions|[degli] aerei",
    "des insectes|[degli] insetti",
    "des maisons|[delle] case", "des filles|[delle] ragazze", "des pommes|[delle] mele",
    "des chaises|[delle] sedie", "des amies|[delle] amiche", "des îles|[delle] isole",
    "des idées|[delle] idee", "des clés|[delle] chiavi", "des bouteilles|[delle] bottiglie",
    "des oranges|[delle] arance", "des lettres|[delle] lettere", "des étoiles|[delle] stelle",
  ],
};

const L8 = {
  id: "ap-08",
  titre: "Révision des articles indéfinis",
  bloc: "Articles indéfinis",
  leurres: leurresAuto,
  aide: `
    <table class="tableau">
      <tr><th></th><th>« un / une »</th><th>« des »</th></tr>
      <tr><th>Masc. (consonne)</th><td>un cane</td><td>dei cani</td></tr>
      <tr><th>Masc. (s+cons., z, gn, ps)</th><td>uno zaino</td><td>degli zaini</td></tr>
      <tr><th>Masc. (voyelle)</th><td>un amico</td><td>degli amici</td></tr>
      <tr><th>Féminin</th><td>una casa</td><td>delle case</td></tr>
      <tr><th>Fém. (voyelle)</th><td>un'amica</td><td>delle amiche</td></tr>
    </table>
    <p class="attention">⚠️ Attention aux mots qui <b>changent de genre</b> :
    <i>une fleur</i> = <b>un</b> fiore, <i>un stylo</i> = <b>una</b> penna, <i>une erreur</i> = <b>uno</b> sbaglio.</p>`,
  items: [
    "une fleur|[un] fiore", "une dent|[un] dente", "une table|[un] tavolo", "une couleur|[un] colore",
    "une glace|[un] gelato", "une cuillère|[un] cucchiaio", "un stylo|[una] penna", "un sac|[una] borsa",
    "un gâteau|[una] torta", "un problème|[un] problema", "une erreur|[uno] sbaglio",
    "une botte|[uno] stivale", "une grève|[uno] sciopero",
    "des fleurs|[dei] fiori", "des stylos|[delle] penne", "des dents|[dei] denti",
    "des erreurs|[degli] sbagli", "des problèmes|[dei] problemi",
    "un chien|[un] cane", "une maison|[una] casa", "un sac à dos|[uno] zaino", "un ami|[un] amico",
    "une amie|[un']amica", "une tante|[una] zia", "une école|[una] scuola", "des amis|[degli] amici",
    "des maisons|[delle] case", "une idée|[un']idea", "un étudiant|[uno] studente", "des livres|[dei] libri",
  ],
};

// ---------- C. Possessifs ----------
const TABLEAU_POSS = `
  <table class="tableau">
    <tr><th></th><th>m. sing.</th><th>f. sing.</th><th>m. plur.</th><th>f. plur.</th></tr>
    <tr><th>mon…</th><td>il mio</td><td>la mia</td><td>i miei</td><td>le mie</td></tr>
    <tr><th>ton…</th><td>il tuo</td><td>la tua</td><td>i tuoi</td><td>le tue</td></tr>
    <tr><th>son…</th><td>il suo</td><td>la sua</td><td>i suoi</td><td>le sue</td></tr>
    <tr><th>notre…</th><td>il nostro</td><td>la nostra</td><td>i nostri</td><td>le nostre</td></tr>
    <tr><th>votre…</th><td>il vostro</td><td>la vostra</td><td>i vostri</td><td>le vostre</td></tr>
    <tr><th>leur…</th><td>il loro</td><td>la loro</td><td>i loro</td><td>le loro</td></tr>
  </table>`;

const L9 = {
  id: "ap-09",
  titre: "mon / ton / son",
  bloc: "Possessifs",
  leurres: leurresPossessif,
  aide: `
    <p>En italien, on met un <b>article</b> devant le possessif :</p>
    <table class="tableau">
      <tr><th></th><th>Masculin</th><th>Féminin</th></tr>
      <tr><th>mon / ma</th><td><b>il mio</b> libro</td><td><b>la mia</b> casa</td></tr>
      <tr><th>ton / ta</th><td><b>il tuo</b> cane</td><td><b>la tua</b> macchina</td></tr>
      <tr><th>son / sa</th><td><b>il suo</b> gatto</td><td><b>la sua</b> lettera</td></tr>
    </table>
    <p>Comme en français, le possessif s'accorde avec <b>l'objet possédé</b>, pas avec le propriétaire.</p>
    <p class="attention">⚠️ Devant une voyelle, le français dit <i>mon amie</i>, <i>ton école</i> ; l'italien garde le féminin :
    <b>la mia</b> amica, <b>la tua</b> scuola.<br>
    ⚠️ L'article suit le mot qui vient juste après : <i>lo zaino</i> mais <b>il mio</b> zaino, <i>l'amico</i> mais <b>il tuo</b> amico.</p>`,
  items: [
    "mon livre|[il mio] libro", "ma maison|[la mia] casa", "ton chien|[il tuo] cane",
    "ta voiture|[la tua] macchina", "son chat|[il suo] gatto", "sa lettre|[la sua] lettera",
    "mon téléphone|[il mio] telefono", "ma chambre|[la mia] camera", "ton lit|[il tuo] letto",
    "ta clé|[la tua] chiave", "son jardin|[il suo] giardino", "sa fête|[la sua] festa",
    "mon chapeau|[il mio] cappello", "ta fenêtre|[la tua] finestra", "son verre|[il suo] bicchiere",
    "ma chaise|[la mia] sedia", "ton poisson|[il tuo] pesce", "sa porte|[la sua] porta",
    "mon sac à dos|[il mio] zaino", "ton ami|[il tuo] amico", "son arbre|[il suo] albero",
    "ton bureau|[il tuo] ufficio", "mon amie|[la mia] amica", "ton école|[la tua] scuola",
    "son idée|[la sua] idea", "mon île|[la mia] isola", "son étudiant|[il suo] studente",
  ],
};

const L10 = {
  id: "ap-10",
  titre: "mes / tes / ses",
  bloc: "Possessifs",
  leurres: leurresPossessif,
  aide: `
    <table class="tableau">
      <tr><th></th><th>Masculin pluriel</th><th>Féminin pluriel</th></tr>
      <tr><th>mes</th><td><b>i miei</b> amici</td><td><b>le mie</b> case</td></tr>
      <tr><th>tes</th><td><b>i tuoi</b> libri</td><td><b>le tue</b> scarpe</td></tr>
      <tr><th>ses</th><td><b>i suoi</b> cani</td><td><b>le sue</b> chiavi</td></tr>
    </table>
    <p class="attention">⚠️ Le français a un seul mot (<i>mes</i>), l'italien en a deux : il faut connaître le genre du nom.<br>
    ⚠️ Les formes masculines sont irrégulières : <b>miei, tuoi, suoi</b>.<br>
    ⚠️ Toujours <b>i</b> devant le possessif, même si le nom prendrait <b>gli</b> : <i>gli zaini</i> → <b>i miei</b> zaini.</p>`,
  items: [
    "mes amis|[i miei] amici", "mes maisons|[le mie] case", "tes livres|[i tuoi] libri",
    "tes chaussures|[le tue] scarpe", "ses chiens|[i suoi] cani", "ses clés|[le sue] chiavi",
    "mes sacs à dos|[i miei] zaini", "mes amies|[le mie] amiche", "ses arbres|[i suoi] alberi",
    "tes chaises|[le tue] sedie", "mes chats|[i miei] gatti", "ses lettres|[le sue] lettere",
    "tes yeux|[i tuoi] occhi", "ses étudiants|[i suoi] studenti", "tes idées|[le tue] idee",
    "mes bouteilles|[le mie] bottiglie", "tes verres|[i tuoi] bicchieri", "ses amies|[le sue] amiche",
    "tes téléphones|[i tuoi] telefoni", "mes pommes|[le mie] mele", "ses chapeaux|[i suoi] cappelli",
    "tes portes|[le tue] porte", "mes jardins|[i miei] giardini", "ses fenêtres|[le sue] finestre",
  ],
};

const L11 = {
  id: "ap-11",
  titre: "notre / votre / leur",
  bloc: "Possessifs",
  leurres: leurresPossessif,
  aide: `
    <table class="tableau">
      <tr><th></th><th>m. sing.</th><th>f. sing.</th><th>m. plur.</th><th>f. plur.</th></tr>
      <tr><th>notre / nos</th><td>il nostro</td><td>la nostra</td><td>i nostri</td><td>le nostre</td></tr>
      <tr><th>votre / vos</th><td>il vostro</td><td>la vostra</td><td>i vostri</td><td>le vostre</td></tr>
      <tr><th>leur / leurs</th><td>il loro</td><td>la loro</td><td>i loro</td><td>le loro</td></tr>
    </table>
    <p><b>nostro</b> et <b>vostro</b> se terminent comme un nom : -o, -a, -i, -e.</p>
    <p class="attention">⚠️ <b>loro</b> ne change jamais. Seul l'article change : <b>il</b> loro gatto, <b>la</b> loro casa,
    <b>i</b> loro amici, <b>le</b> loro sedie.</p>`,
  items: [
    "notre maison|[la nostra] casa", "notre chien|[il nostro] cane", "nos amis|[i nostri] amici",
    "nos clés|[le nostre] chiavi", "votre livre|[il vostro] libro", "votre voiture|[la vostra] macchina",
    "vos chiens|[i vostri] cani", "vos maisons|[le vostre] case", "leur chat|[il loro] gatto",
    "leur maison|[la loro] casa", "leurs amis|[i loro] amici", "leurs chaises|[le loro] sedie",
    "notre jardin|[il nostro] giardino", "notre école|[la nostra] scuola", "votre sac à dos|[il vostro] zaino",
    "votre chambre|[la vostra] camera", "leur sac à dos|[il loro] zaino", "leur idée|[la loro] idea",
    "nos livres|[i nostri] libri", "vos lettres|[le vostre] lettere", "leurs étudiants|[i loro] studenti",
    "nos amies|[le nostre] amiche", "notre bureau|[il nostro] ufficio", "leur téléphone|[il loro] telefono",
    "leurs clés|[le loro] chiavi",
  ],
};

const L12 = {
  id: "ap-12",
  titre: "La famille",
  bloc: "Possessifs",
  leurres: leurresPossessif,
  aide: `
    <p>Avec un membre de la famille <b>au singulier</b>, on <b>supprime l'article</b> :</p>
    <p><b>mio</b> padre, <b>mia</b> madre, <b>tuo</b> fratello, <b>sua</b> sorella, <b>nostro</b> zio.</p>
    <p>Mais on <b>garde l'article</b> :</p>
    <ul>
      <li>au <b>pluriel</b> : <b>i miei</b> fratelli, <b>le mie</b> sorelle</li>
      <li>avec <b>loro</b> : <b>il loro</b> padre, <b>la loro</b> madre</li>
      <li>avec <b>mamma</b> et <b>papà</b> : <b>la mia</b> mamma, <b>il mio</b> papà</li>
      <li>avec un <b>diminutif</b> : <b>il mio</b> fratellino, <b>la mia</b> sorellina</li>
      <li>avec un <b>adjectif</b> : <b>il mio</b> fratello maggiore</li>
    </ul>`,
  items: [
    "mon père|[mio] padre", "ma mère|[mia] madre", "mon frère|[mio] fratello", "ma sœur|[mia] sorella",
    "ton fils|[tuo] figlio", "ta fille|[tua] figlia", "son mari|[suo] marito", "sa femme|[sua] moglie",
    "ton oncle|[tuo] zio", "sa tante|[sua] zia", "mon grand-père|[mio] nonno", "ta grand-mère|[tua] nonna",
    "son cousin|[suo] cugino", "ma cousine|[mia] cugina", "notre père|[nostro] padre", "votre mère|[vostra] madre",
    "ta tante|[tua] zia",
    "mes frères|[i miei] fratelli", "mes sœurs|[le mie] sorelle", "tes parents|[i tuoi] genitori",
    "ses enfants|[i suoi] figli", "mes grands-parents|[i miei] nonni",
    "leur père|[il loro] padre", "leur mère|[la loro] madre", "leurs enfants|[i loro] figli",
    "ma maman|[la mia] mamma", "mon papa|[il mio] papà",
    "mon petit frère|[il mio] fratellino", "ma petite sœur|[la mia] sorellina",
    "mon grand frère|[il mio] fratello maggiore",
  ],
};

// ---------- D. Fin du sujet ----------
const L13 = {
  id: "ap-13",
  titre: "Pronoms possessifs",
  bloc: "Fin du sujet",
  leurres: leurresPossessif,
  aide: `
    <p>Le <b>pronom possessif</b> remplace le nom : <i>le mien, la tienne, les siens…</i></p>
    <p>En italien, il a <b>la même forme</b> que l'adjectif possessif, avec son article :</p>
    ${TABLEAU_POSS}
    <p>il mio libro e <b>il tuo</b> = mon livre et <i>le tien</i><br>
    la tua casa e <b>la mia</b> = ta maison et <i>la mienne</i></p>
    <p class="attention">⚠️ Le pronom prend le genre du nom italien qu'il remplace :
    <i>ma fleur et la tienne</i> = il mio fiore e <b>il tuo</b> (fiore est masculin).</p>`,
  items: [
    "mon livre et le tien|il mio libro e [il tuo]",
    "ta maison et la mienne|la tua casa e [la mia]",
    "son chat et le mien|il suo gatto e [il mio]",
    "mes amis et les tiens|i miei amici e [i tuoi]",
    "tes clés et les miennes|le tue chiavi e [le mie]",
    "notre jardin et le vôtre|il nostro giardino e [il vostro]",
    "votre voiture et la nôtre|la vostra macchina e [la nostra]",
    "leur chien et le nôtre|il loro cane e [il nostro]",
    "nos amies et les leurs|le nostre amiche e [le loro]",
    "vos livres et les leurs|i vostri libri e [i loro]",
    "ma chaise et la sienne|la mia sedia e [la sua]",
    "ton téléphone et le sien|il tuo telefono e [il suo]",
    "ses chaussures et les miennes|le sue scarpe e [le mie]",
    "mon sac à dos et le tien|il mio zaino e [il tuo]",
    "ta chambre et la sienne|la tua camera e [la sua]",
    "mon verre et le tien|il mio bicchiere e [il tuo]",
    "sa lettre et la tienne|la sua lettera e [la tua]",
    "tes chats et les siens|i tuoi gatti e [i suoi]",
    "notre école et la leur|la nostra scuola e [la loro]",
    "mes chaises et les vôtres|le mie sedie e [le vostre]",
    "ton idée et la mienne|la tua idea e [la mia]",
    "leur maison et la nôtre|la loro casa e [la nostra]",
    "mes bouteilles et les tiennes|le mie bottiglie e [le tue]",
    "ma fleur et la tienne|il mio fiore e [il tuo]",
    "mon stylo et le tien|la mia penna e [la tua]",
  ],
};

const L14 = {
  id: "ap-14",
  titre: "Révision générale",
  bloc: "Fin du sujet",
  leurres: leurresAuto,
  aide: `
    <p>Tout le sujet mélangé : articles définis, indéfinis, possessifs, famille et pronoms.</p>
    <p>Rappel des articles :</p>
    <table class="tableau">
      <tr><th></th><th>le / la</th><th>les</th><th>un / une</th><th>des</th></tr>
      <tr><th>Masc. (consonne)</th><td>il</td><td>i</td><td>un</td><td>dei</td></tr>
      <tr><th>Masc. (s+cons., z…)</th><td>lo</td><td>gli</td><td>uno</td><td>degli</td></tr>
      <tr><th>Masc. (voyelle)</th><td>l'</td><td>gli</td><td>un</td><td>degli</td></tr>
      <tr><th>Féminin</th><td>la</td><td>le</td><td>una</td><td>delle</td></tr>
      <tr><th>Fém. (voyelle)</th><td>l'</td><td>le</td><td>un'</td><td>delle</td></tr>
    </table>
    <p>Rappel des possessifs :</p>
    ${TABLEAU_POSS}
    <p>Famille au singulier : pas d'article (<b>mio</b> padre), sauf avec loro, mamma/papà, diminutif ou adjectif.</p>`,
  items: [], // rempli ci-dessous avec toutes les autres leçons
};

const LECONS = [L1, L2, L3, L_GENRE, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14];
L14.items = [...new Set(LECONS.filter((l) => l !== L14).flatMap((l) => l.items))];

export const SUJET = {
  id: "articles-possessifs",
  titre: "Articles et possessifs",
  description: "le, la, les · un, une, des · mon, ton, son…",
  lecons: LECONS,
  // Pas de « réponse complète » : le but est l'article et le possessif, pas l'orthographe des noms.
  types: ["qcm", "trou"],
};
