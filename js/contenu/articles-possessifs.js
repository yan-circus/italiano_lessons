// Sujet : Articles et possessifs (16 leçons). Voir docs/sujets/articles-possessifs.md
// Format d'un item : "français|italien" avec la partie à trouver entre [crochets],
// et un indice facultatif à la fin entre (parenthèses) : le singulier pour un pluriel,
// le genre pour un mot en l'. Sinon le genre est déduit automatiquement de la réponse.
// Choix multiple : leurres tirés de `choix`, ou calculés par `leurres(reponse)`.

import { leurresPossessif } from "../jeu.js?v=0.17.0";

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
    "le chien|[il] cane", "les chiens|[i] cani (il cane)",
    "le livre|[il] libro", "les livres|[i] libri (il libro)",
    "le chat|[il] gatto", "les chats|[i] gatti (il gatto)",
    "le pain|[il] pane",
    "le train|[il] treno", "les trains|[i] treni (il treno)",
    "le lit|[il] letto",
    "le vin|[il] vino",
    "le garçon|[il] ragazzo", "les garçons|[i] ragazzi (il ragazzo)",
    "le jardin|[il] giardino",
    "le téléphone|[il] telefono",
    "le fromage|[il] formaggio",
    "le cheval|[il] cavallo", "les chevaux|[i] cavalli (il cavallo)",
    "le verre|[il] bicchiere",
    "le poisson|[il] pesce",
    "le chapeau|[il] cappello",
    "le jour|[il] giorno", "les jours|[i] giorni (il giorno)",
    "la maison|[la] casa", "les maisons|[le] case (la casa)",
    "la pizza|[la] pizza", "les pizzas|[le] pizze (la pizza)",
    "la voiture|[la] macchina",
    "la fille|[la] ragazza", "les filles|[le] ragazze (la ragazza)",
    "la porte|[la] porta", "les portes|[le] porte (la porta)",
    "la fenêtre|[la] finestra",
    "la lune|[la] luna",
    "la pomme|[la] mela", "les pommes|[le] mele (la mela)",
    "la chambre|[la] camera",
    "la chaise|[la] sedia", "les chaises|[le] sedie (la sedia)",
    "la tête|[la] testa",
    "la nuit|[la] notte",
    "la viande|[la] carne",
    "la clé|[la] chiave", "les clés|[le] chiavi (la chiave)",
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
    "l'ami|[l']amico (masculin)", "les amis|[gli] amici (l'amico)",
    "l'amie|[l']amica (féminin)", "les amies|[le] amiche (l'amica)",
    "l'arbre|[l']albero (masculin)", "les arbres|[gli] alberi (l'albero)",
    "l'eau|[l']acqua (féminin)",
    "l'hôpital|[l']ospedale (masculin)", "les hôpitaux|[gli] ospedali (l'ospedale)",
    "l'œil|[l']occhio (masculin)", "les yeux|[gli] occhi (l'occhio)",
    "l'avion|[l']aereo (masculin)", "les avions|[gli] aerei (l'aereo)",
    "l'île|[l']isola (féminin)", "les îles|[le] isole (l'isola)",
    "l'heure|[l']ora (féminin)", "les heures|[le] ore (l'ora)",
    "l'idée|[l']idea (féminin)", "les idées|[le] idee (l'idea)",
    "l'an|[l']anno (masculin)", "les ans|[gli] anni (l'anno)",
    "l'animal|[l']animale (masculin)", "les animaux|[gli] animali (l'animale)",
    "l'orange|[l']arancia (féminin)", "les oranges|[le] arance (l'arancia)",
    "l'insecte|[l']insetto (masculin)", "les insectes|[gli] insetti (l'insetto)",
    "l'olive|[l']oliva (féminin)", "les olives|[le] olive (l'oliva)",
    "l'herbe|[l']erba (féminin)",
    "l'ombre|[l']ombra (féminin)",
    "l'été|[l']estate (féminin)",
    "l'or|[l']oro (masculin)",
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
    "le sac à dos|[lo] zaino", "les sacs à dos|[gli] zaini (lo zaino)",
    "l'étudiant|[lo] studente", "les étudiants|[gli] studenti (lo studente)",
    "le sport|[lo] sport", "les sports|[gli] sport (lo sport)",
    "l'oncle|[lo] zio", "les oncles|[gli] zii (lo zio)",
    "le miroir|[lo] specchio", "les miroirs|[gli] specchi (lo specchio)",
    "l'espace|[lo] spazio",
    "le stade|[lo] stadio", "les stades|[gli] stadi (lo stadio)",
    "le sucre|[lo] zucchero",
    "le gnome|[lo] gnomo", "les gnomes|[gli] gnomi (lo gnomo)",
    "le psychologue|[lo] psicologo", "les psychologues|[gli] psicologi (lo psicologo)",
    "l'écureuil|[lo] scoiattolo",
    "le spectacle|[lo] spettacolo", "les spectacles|[gli] spettacoli (lo spettacolo)",
    "l'étranger|[lo] straniero", "les étrangers|[gli] stranieri (lo straniero)",
    "le zoo|[lo] zoo",
    "l'écrivain|[lo] scrittore", "les écrivains|[gli] scrittori (lo scrittore)",
    "le salaire|[lo] stipendio",
    "le yaourt|[lo] yogurt",
    "le pneu|[lo] pneumatico", "les pneus|[gli] pneumatici (lo pneumatico)",
    "le scorpion|[lo] scorpione",
    // féminins (même genre qu'en français) : pas de « lo » au féminin
    "la tante|[la] zia", "les tantes|[le] zie (la zia)",
    "l'école|[la] scuola", "les écoles|[le] scuole (la scuola)",
    "l'étoile|[la] stella", "les étoiles|[le] stelle (la stella)",
    "la plage|[la] spiaggia", "les plages|[le] spiagge (la spiaggia)",
    "la soupe|[la] zuppa",
    "l'équipe|[la] squadra", "les équipes|[le] squadre (la squadra)",
    "l'étudiante|[la] studentessa", "les étudiantes|[le] studentesse (la studentessa)",
    "l'écharpe|[la] sciarpa", "l'histoire|[la] storia", "l'épaule|[la] spalla",
    // rappels des leçons 1 et 2
    "le chien|[il] cane", "les livres|[i] libri (il libro)", "la porte|[la] porta", "les maisons|[le] case (la casa)",
    "l'ami|[l']amico (masculin)", "les arbres|[gli] alberi (l'albero)", "l'amie|[l']amica (féminin)", "les îles|[le] isole (l'isola)",
  ],
};

const PIEGES_GENRE_DEF = [
  "la mer|[il] mare", "la fleur|[il] fiore", "les fleurs|[i] fiori (il fiore)",
  "la dent|[il] dente", "les dents|[i] denti (il dente)",
  "la table|[il] tavolo", "la couleur|[il] colore", "les couleurs|[i] colori (il colore)",
  "la méthode|[il] metodo", "la glace|[il] gelato", "la cuillère|[il] cucchiaio",
  "la douleur|[il] dolore", "la fumée|[il] fumo", "l'ordinateur|[il] computer",
  "le stylo|[la] penna", "les stylos|[le] penne (la penna)", "le sac|[la] borsa", "le gâteau|[la] torta",
  "le problème|[il] problema", "les problèmes|[i] problemi (il problema)",
  "la botte|[lo] stivale", "les bottes|[gli] stivali (lo stivale)",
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
    "les tables|[i] tavoli (il tavolo)", "les cuillères|[i] cucchiai (il cucchiaio)", "les gâteaux|[le] torte (la torta)", "les sacs|[le] borse (la borsa)",
    "le nuage|[la] nuvola", "les nuages|[le] nuvole (la nuvola)",
    "le printemps|[la] primavera",
    "la valeur|[il] valore", "la chaleur|[il] calore",
    "le mensonge|[la] bugia", "les mensonges|[le] bugie (la bugia)",
    "le dos|[la] schiena",
    "la souris|[il] topo", "les souris|[i] topi (il topo)",
    "le choix|[la] scelta",
    "la planète|[il] pianeta", "les planètes|[i] pianeti (il pianeta)",
  ],
};

const L4 = {
  id: "ap-04",
  revise: ["ap-01", "ap-02", "ap-03", "ap-genre"],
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
    "le chien|[il] cane", "les amis|[gli] amici (l'amico)", "l'eau|[l']acqua (féminin)", "les maisons|[le] case (la casa)",
    "le sac à dos|[lo] zaino", "les étudiants|[gli] studenti (lo studente)", "l'arbre|[l']albero (masculin)",
    "les filles|[le] ragazze (la ragazza)", "les idées|[le] idee (l'idea)", "le zoo|[lo] zoo", "les livres|[i] libri (il libro)",
    "l'île|[l']isola (féminin)", "les oncles|[gli] zii (lo zio)",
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
    "des livres|[dei] libri (il libro)", "des chiens|[dei] cani (il cane)", "des chats|[dei] gatti (il gatto)",
    "des garçons|[dei] ragazzi (il ragazzo)", "des trains|[dei] treni (il treno)", "des verres|[dei] bicchieri (il bicchiere)",
    "des chapeaux|[dei] cappelli (il cappello)", "des médecins|[dei] medici (il medico)",
    "des amis|[degli] amici (l'amico)", "des arbres|[degli] alberi (l'albero)", "des étudiants|[degli] studenti (lo studente)",
    "des sacs à dos|[degli] zaini (lo zaino)", "des oncles|[degli] zii (lo zio)", "des miroirs|[degli] specchi (lo specchio)",
    "des animaux|[degli] animali (l'animale)", "des spectacles|[degli] spettacoli (lo spettacolo)", "des avions|[degli] aerei (l'aereo)",
    "des insectes|[degli] insetti (l'insetto)",
    "des maisons|[delle] case (la casa)", "des filles|[delle] ragazze (la ragazza)", "des pommes|[delle] mele (la mela)",
    "des chaises|[delle] sedie (la sedia)", "des amies|[delle] amiche (l'amica)", "des îles|[delle] isole (l'isola)",
    "des idées|[delle] idee (l'idea)", "des clés|[delle] chiavi (la chiave)", "des bouteilles|[delle] bottiglie (la bottiglia)",
    "des oranges|[delle] arance (l'arancia)", "des lettres|[delle] lettere (la lettera)", "des étoiles|[delle] stelle (la stella)",
  ],
};

const L8 = {
  id: "ap-08",
  revise: ["ap-05", "ap-06", "ap-07"],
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
    "des fleurs|[dei] fiori (il fiore)", "des stylos|[delle] penne (la penna)", "des dents|[dei] denti (il dente)",
    "des erreurs|[degli] sbagli (lo sbaglio)", "des problèmes|[dei] problemi (il problema)",
    "un chien|[un] cane", "une maison|[una] casa", "un sac à dos|[uno] zaino", "un ami|[un] amico",
    "une amie|[un']amica", "une tante|[una] zia", "une école|[una] scuola", "des amis|[degli] amici (l'amico)",
    "des maisons|[delle] case (la casa)", "une idée|[un']idea", "un étudiant|[uno] studente", "des livres|[dei] libri (il libro)",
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
    "mes amis|[i miei] amici (l'amico)", "mes maisons|[le mie] case (la casa)", "tes livres|[i tuoi] libri (il libro)",
    "tes chaussures|[le tue] scarpe (la scarpa)", "ses chiens|[i suoi] cani (il cane)", "ses clés|[le sue] chiavi (la chiave)",
    "mes sacs à dos|[i miei] zaini (lo zaino)", "mes amies|[le mie] amiche (l'amica)", "ses arbres|[i suoi] alberi (l'albero)",
    "tes chaises|[le tue] sedie (la sedia)", "mes chats|[i miei] gatti (il gatto)", "ses lettres|[le sue] lettere (la lettera)",
    "tes yeux|[i tuoi] occhi (l'occhio)", "ses étudiants|[i suoi] studenti (lo studente)", "tes idées|[le tue] idee (l'idea)",
    "mes bouteilles|[le mie] bottiglie (la bottiglia)", "tes verres|[i tuoi] bicchieri (il bicchiere)", "ses amies|[le sue] amiche (l'amica)",
    "tes téléphones|[i tuoi] telefoni (il telefono)", "mes pommes|[le mie] mele (la mela)", "ses chapeaux|[i suoi] cappelli (il cappello)",
    "tes portes|[le tue] porte (la porta)", "mes jardins|[i miei] giardini (il giardino)", "ses fenêtres|[le sue] finestre (la finestra)",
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
    "notre maison|[la nostra] casa", "notre chien|[il nostro] cane", "nos amis|[i nostri] amici (l'amico)",
    "nos clés|[le nostre] chiavi (la chiave)", "votre livre|[il vostro] libro", "votre voiture|[la vostra] macchina",
    "vos chiens|[i vostri] cani (il cane)", "vos maisons|[le vostre] case (la casa)", "leur chat|[il loro] gatto",
    "leur maison|[la loro] casa", "leurs amis|[i loro] amici (l'amico)", "leurs chaises|[le loro] sedie (la sedia)",
    "notre jardin|[il nostro] giardino", "notre école|[la nostra] scuola", "votre sac à dos|[il vostro] zaino",
    "votre chambre|[la vostra] camera", "leur sac à dos|[il loro] zaino", "leur idée|[la loro] idea",
    "nos livres|[i nostri] libri (il libro)", "vos lettres|[le vostre] lettere (la lettera)", "leurs étudiants|[i loro] studenti (lo studente)",
    "nos amies|[le nostre] amiche (l'amica)", "notre bureau|[il nostro] ufficio", "leur téléphone|[il loro] telefono",
    "leurs clés|[le loro] chiavi (la chiave)",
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
    "mes frères|[i miei] fratelli (il fratello)", "mes sœurs|[le mie] sorelle (la sorella)", "tes parents|[i tuoi] genitori (il genitore)",
    "ses enfants|[i suoi] figli (il figlio)", "mes grands-parents|[i miei] nonni (il nonno)",
    "leur père|[il loro] padre", "leur mère|[la loro] madre", "leurs enfants|[i loro] figli (il figlio)",
    "ma maman|[la mia] mamma", "mon papa|[il mio] papà",
    "mon petit frère|[il mio] fratellino", "ma petite sœur|[la mia] sorellina",
    "mon grand frère|[il mio] fratello maggiore",
  ],
};

const L13 = {
  id: "ap-13",
  titre: "Pronoms possessifs",
  bloc: "Possessifs",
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

const L_REV_POSS = {
  id: "ap-rev-poss",
  revise: ["ap-09", "ap-10", "ap-11", "ap-12", "ap-13"],
  titre: "Révision des possessifs",
  bloc: "Possessifs",
  leurres: leurresAuto,
  aide: `
    <p>Tous les possessifs mélangés : adjectifs, famille et pronoms.</p>
    ${TABLEAU_POSS}
    <p>Famille au singulier : pas d'article (<b>mio</b> padre), sauf avec loro, mamma/papà, diminutif ou adjectif.</p>
    <p class="attention">⚠️ Attention aux mots qui <b>changent de genre</b> : le possessif suit le nom <b>italien</b>.<br>
    <i>ma fleur</i> = <b>il mio</b> fiore, <i>mon stylo</i> = <b>la mia</b> penna, <i>ses dents</i> = <b>i suoi</b> denti.</p>`,
  items: [
    // Genre différent du français : la difficulté propre à cette révision.
    "ma fleur|[il mio] fiore", "mon stylo|[la mia] penna", "ton sac|[la tua] borsa", "sa dent|[il suo] dente",
    "ma table|[il mio] tavolo", "ta cuillère|[il tuo] cucchiaio", "ta glace|[il tuo] gelato", "ta botte|[il tuo] stivale",
    "son erreur|[il suo] sbaglio", "son gâteau|[la sua] torta", "ton dos|[la tua] schiena",
    "notre couleur|[il nostro] colore", "votre gâteau|[la vostra] torta", "leur table|[il loro] tavolo", "leur choix|[la loro] scelta",
    "mes fleurs|[i miei] fiori (il fiore)", "tes stylos|[le tue] penne (la penna)", "ses dents|[i suoi] denti (il dente)",
    "nos tables|[i nostri] tavoli (il tavolo)", "vos sacs|[le vostre] borse (la borsa)",
    "leurs erreurs|[i loro] sbagli (lo sbaglio)", "leurs mensonges|[le loro] bugie (la bugia)",
    "ta table et la mienne|il tuo tavolo e [il mio]", "ton sac et le sien|la tua borsa e [la sua]",
    "mes gâteaux et les tiens|le mie torte e [le tue]", "vos fleurs et les nôtres|i vostri fiori e [i nostri]",
    // Rappels des leçons du groupe.
    "mon amie|[la mia] amica", "tes yeux|[i tuoi] occhi (l'occhio)", "mes sacs à dos|[i miei] zaini (lo zaino)",
    "leur idée|[la loro] idea", "leurs clés|[le loro] chiavi (la chiave)", "votre sac à dos|[il vostro] zaino",
    "nos amies|[le nostre] amiche (l'amica)",
    "mon père|[mio] padre", "ma sœur|[mia] sorella", "ton oncle|[tuo] zio", "notre père|[nostro] padre",
    "tes parents|[i tuoi] genitori (il genitore)", "leur mère|[la loro] madre", "ma maman|[la mia] mamma",
    "mon petit frère|[il mio] fratellino", "mon grand frère|[il mio] fratello maggiore",
    "notre école et la leur|la nostra scuola e [la loro]", "vos livres et les leurs|i vostri libri e [i loro]",
  ],
};

// ---------- D. Tout le sujet ----------
const L14 = {
  id: "ap-14",
  revise: "tout",
  titre: "Révision générale",
  bloc: "Tout le sujet",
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

const LECONS = [L1, L2, L3, L_GENRE, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L_REV_POSS, L14];
L14.items = [...new Set(LECONS.filter((l) => l !== L14).flatMap((l) => l.items))];

export const SUJET = {
  id: "articles-possessifs",
  titre: "Articles et possessifs",
  description: "le, la, les · un, une, des · mon, ton, son…",
  lecons: LECONS,
  // Pas de « réponse complète » : le but est l'article et le possessif, pas l'orthographe des noms.
  types: ["indice", "qcm", "trou"],
};
