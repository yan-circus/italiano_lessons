// Sujet : Le présent de l'indicatif (14 leçons). Voir docs/sujets/present-indicatif.md
// Item : "français|italien", la forme conjuguée à trouver entre [crochets].
// L'infinitif (indice), les synonymes et les mauvais choix sont déduits de la forme conjuguée.

// ---------- Conjugaison ----------
const PERSONNES = ["io", "tu", "lui/lei", "noi", "voi", "loro"];
const TERMINAISONS = {
  are: ["o", "i", "a", "iamo", "ate", "ano"],
  ere: ["o", "i", "e", "iamo", "ete", "ono"],
  ire: ["o", "i", "e", "iamo", "ite", "ono"],
  isc: ["isco", "isci", "isce", "iamo", "ite", "iscono"],
};
// Erreurs typiques, par personne : elles servent de mauvais choix.
const ERREURS = {
  are: [[], [], ["e"], ["amo"], ["ete"], ["ono"]],
  ere: [[], [], ["a"], ["emo"], ["ate"], ["ano", "eno"]],
  ire: [["isco"], ["isci"], ["isce", "a"], ["imo"], ["ete"], ["iscono", "ano"]],
  isc: [["o"], ["i"], ["e"], ["isciamo"], ["iscite"], ["ono"]],
};

/** Verbe régulier : { formes, erreurs }, chacune dans l'ordre de PERSONNES. */
function regulier(infinitif, groupe = infinitif.slice(-3)) {
  const racine = infinitif.slice(0, -3);
  const forme = (t) => (racine + t).replace("ii", "i"); // mangi + i → mangi
  return {
    formes: TERMINAISONS[groupe].map(forme),
    erreurs: ERREURS[groupe].map((e) => e.map(forme)),
  };
}
const irregulier = (formes, erreurs) => ({ formes: formes.split(" "), erreurs: erreurs.split(" ").map((e) => [e]) });

const VERBES = {
  ...Object.fromEntries([
    "parlare", "mangiare", "abitare", "lavorare", "comprare",
    "vendere", "prendere", "leggere", "scrivere", "vedere",
    "dormire", "partire", "aprire", "sentire",
  ].map((v) => [v, regulier(v)])),
  ...Object.fromEntries(["capire", "finire", "preferire", "pulire", "spedire"].map((v) => [v, regulier(v, "isc")])),
  essere: irregulier("sono sei è siamo siete sono", "sonno sie e semo sete sonno"),
  avere: irregulier("ho hai ha abbiamo avete hanno", "o ai a avemo avate anno"),
  andare: irregulier("vado vai va andiamo andate vanno", "ando andi anda vadiamo vate andano"),
  venire: irregulier("vengo vieni viene veniamo venite vengono", "veno veni vene vengiamo venete venono"),
  fare: irregulier("faccio fai fa facciamo fate fanno", "facio faci face faciamo facete fano"),
};
// Autre verbe tout aussi juste pour la même phrase française.
const SYNONYMES = { abitare: regulier("vivere"), finire: regulier("terminare"), capire: regulier("comprendere") };

/** Verbe et personne d'une forme conjuguée (« sono » : la première personne trouvée, io). */
function analyser(forme) {
  for (const [infinitif, v] of Object.entries(VERBES)) {
    const p = v.formes.indexOf(forme);
    if (p >= 0) return { infinitif, p, ...v };
  }
  throw new Error(`Forme inconnue : ${forme}`);
}

/** Ajoute à chaque item les synonymes acceptés et l'infinitif en indice. */
const conjugues = (items) => items.map((t) => {
  const { infinitif, p } = analyser(t.match(/\[(.+?)\]/)[1]);
  const syn = SYNONYMES[infinitif]?.formes[p];
  return (syn ? t.replace("]", `/${syn}]`) : t) + ` (${infinitif})`;
});

// ---------- Mauvais choix ----------
const PRONOMS = ["io", "tu", "lui", "lei", "noi", "voi", "loro"];

/** Erreurs typiques + trois autres personnes du même verbe (dont le singulier ou pluriel correspondant). */
function leurres(reponse) {
  if (PRONOMS.includes(reponse)) return PRONOMS;
  const { formes, erreurs, p } = analyser(reponse);
  return [...erreurs[p], ...[1, 3, 5].map((d) => formes[(p + d) % 6])];
}

/** Essere ou avere : l'autre verbe à la même personne + le bon verbe à une autre personne. */
function leurresEssereAvere(reponse) {
  if (reponse === "sono") return ["ho", "hanno"];
  const { infinitif, formes, p } = analyser(reponse);
  return [VERBES[infinitif === "essere" ? "avere" : "essere"].formes[p], formes[(p + 3) % 6]];
}

/** Révision d'essere et avere : confusion entre les deux verbes, et erreurs typiques (anno, sonno). */
const leurresRevisionEssereAvere = (reponse) => [...leurresEssereAvere(reponse), ...analyser(reponse).erreurs[analyser(reponse).p]];

// ---------- Tableaux de l'aide ----------
const tableau = (entetes, lignes) => `<table class="tableau"><tr>${entetes.map((e) => `<th>${e}</th>`).join("")}</tr>${
  lignes.map((l) => `<tr>${l.map((c, i) => `<td>${i ? `<b>${c}</b>` : c}</td>`).join("")}</tr>`).join("")}</table>`;
const conjugaison = (...verbes) => tableau(["", ...verbes], PERSONNES.map((q, p) => [q, ...verbes.map((v) => VERBES[v].formes[p])]));
const terminaisons = (...groupes) => tableau(["", ...groupes.map((g) => `-${g.toUpperCase()}`)],
  PERSONNES.map((q, p) => [q, ...groupes.map((g) => `-${TERMINAISONS[g][p]}`)]));
const vocab = (...lignes) => tableau(["Français", "Italien"], lignes.map((l) => l.split(" = ")));

// ---------- Verbes réguliers ----------
const NOM_PERSONNE = {
  io: "1re personne du singulier", tu: "2e personne du singulier",
  lui: "3e personne du singulier, masculin", lei: "3e personne du singulier, féminin",
  noi: "1re personne du pluriel", voi: "2e personne du pluriel", loro: "3e personne du pluriel",
};
const L1 = {
  id: "pi-01",
  titre: "Les pronoms : io, tu, lui…",
  bloc: "Pour commencer",
  aide: `
    ${vocab("je = io", "tu = tu", "il = lui", "elle = lei", "nous = noi", "vous = voi", "ils / elles = loro")}
    <p><b>Loro</b> sert pour <i>ils</i> et pour <i>elles</i>.</p>
    <p class="attention">💡 En italien, on supprime souvent le pronom, car la fin du verbe suffit :
    <i>io parlo italiano</i> = <b>parlo italiano</b>. On le garde surtout pour insister.</p>
    <p>Dans ce sujet, <i>vous</i> s'adresse toujours à plusieurs personnes : <b>voi</b>.</p>`,
  items: [
    "Je parle italien|[io] parlo italiano",
    "Je dors bien|[io] dormo bene",
    "Je suis français|[io] sono francese",
    "J'ai une voiture|[io] ho una macchina",
    "Tu parles italien|[tu] parli italiano",
    "Tu dors bien|[tu] dormi bene",
    "Tu vends la maison|[tu] vendi la casa",
    "Tu as faim|[tu] hai fame",
    "Il parle français|[lui] parla francese",
    "Il vend la voiture|[lui] vende la macchina",
    "Il dort beaucoup|[lui] dorme molto",
    "Il est à Rome|[lui] è a Roma",
    "Elle parle français|[lei] parla francese",
    "Elle vend la maison|[lei] vende la casa",
    "Elle dort bien|[lei] dorme bene",
    "Elle a un chien|[lei] ha un cane",
    "Nous parlons italien|[noi] parliamo italiano",
    "Nous vendons la voiture|[noi] vendiamo la macchina",
    "Nous dormons ici|[noi] dormiamo qui",
    "Nous sommes à Florence|[noi] siamo a Firenze",
    "Vous parlez français|[voi] parlate francese",
    "Vous vendez la maison|[voi] vendete la casa",
    "Vous dormez beaucoup|[voi] dormite molto",
    "Vous avez une voiture|[voi] avete una macchina",
    "Ils parlent italien|[loro] parlano italiano",
    "Ils vendent la pizza|[loro] vendono la pizza",
    "Elles dorment bien|[loro] dormono bene",
    "Elles sont à Rome|[loro] sono a Roma",
  ].map((t) => `${t} (${NOM_PERSONNE[t.match(/\[(.+?)\]/)[1]]})`),
};

const L2 = {
  id: "pi-02",
  titre: "Les verbes en -ARE",
  bloc: "Verbes réguliers",
  aide: `
    <p>On enlève <b>-are</b> et on ajoute la terminaison : parl<s>are</s> → parl<b>o</b>.</p>
    ${terminaisons("are")}
    ${conjugaison("parlare", "mangiare")}
    <p class="attention">💡 <b>Mangiare</b> : un seul <b>i</b> à <i>tu</i> et à <i>noi</i> : <b>tu mangi</b>, <b>noi mangiamo</b>.</p>
    ${vocab("parler = parlare", "manger = mangiare", "habiter = abitare", "travailler = lavorare", "acheter = comprare")}`,
  items: conjugues([
    "Je parle italien|[parlo] italiano",
    "Tu parles français|[parli] francese",
    "Marco parle beaucoup|Marco [parla] molto",
    "Nous parlons avec Anna|[parliamo] con Anna",
    "Vous parlez italien|[parlate] italiano",
    "Ils parlent français|[parlano] francese",
    "Je mange une pizza|[mangio] una pizza",
    "Tu manges une pomme|[mangi] una mela",
    "Elle mange au restaurant|[mangia] al ristorante",
    "Nous mangeons à la maison|[mangiamo] a casa",
    "Vous mangez beaucoup|[mangiate] molto",
    "Elles mangent une glace|[mangiano] un gelato",
    "J'habite à Rome|[abito] a Roma",
    "Tu habites à Florence|[abiti] a Firenze",
    "Anna habite à Paris|Anna [abita] a Parigi",
    "Nous habitons en Italie|[abitiamo] in Italia",
    "Vous habitez ici|[abitate] qui",
    "Ils habitent en France|[abitano] in Francia",
    "Je travaille à Milan|[lavoro] a Milano",
    "Tu travailles trop|[lavori] troppo",
    "Il travaille à la maison|[lavora] a casa",
    "Nous travaillons ensemble|[lavoriamo] insieme",
    "Vous travaillez aujourd'hui|Oggi [lavorate]",
    "Marco et Anna travaillent beaucoup|Marco e Anna [lavorano] molto",
    "J'achète le pain|[compro] il pane",
    "Tu achètes un livre|[compri] un libro",
    "Elle achète une voiture|[compra] una macchina",
    "Nous achetons la maison|[compriamo] la casa",
    "Vous achetez les fleurs|[comprate] i fiori",
    "Ils achètent un cadeau|[comprano] un regalo",
  ]),
};

const L3 = {
  id: "pi-03",
  titre: "Les verbes en -ERE",
  bloc: "Verbes réguliers",
  aide: `
    <p>On enlève <b>-ere</b> et on ajoute la terminaison : vend<s>ere</s> → vend<b>o</b>.</p>
    ${terminaisons("are", "ere")}
    <p><i>Io</i>, <i>tu</i> et <i>noi</i> ont les mêmes terminaisons que les verbes en -ARE.
    Attention à <i>lui/lei</i> : parl<b>a</b>, mais vend<b>e</b>, et à <i>loro</i> : parl<b>ano</b>, mais vend<b>ono</b>.</p>
    ${conjugaison("vendere", "leggere")}
    <p class="attention">💡 <b>Leggere</b> s'écrit régulièrement, mais le son change : <b>leggo</b>, <b>leggono</b> (gu dur, comme <i>gomme</i>) ;
    <b>leggi</b>, <b>legge</b> (« dj »).</p>
    ${vocab("vendre = vendere", "prendre = prendere", "lire = leggere", "écrire = scrivere", "voir = vedere")}`,
  items: conjugues([
    "Je vends la voiture|[vendo] la macchina",
    "Tu vends la maison|[vendi] la casa",
    "Il vend des fleurs|[vende] fiori",
    "Nous vendons le vélo|[vendiamo] la bicicletta",
    "Vous vendez le pain|[vendete] il pane",
    "Ils vendent la pizza|[vendono] la pizza",
    "Je prends le train|[prendo] il treno",
    "Tu prends un café|[prendi] un caffè",
    "Anna prend le bus|Anna [prende] l'autobus",
    "Nous prenons la voiture|[prendiamo] la macchina",
    "Vous prenez une glace|[prendete] un gelato",
    "Elles prennent le train|[prendono] il treno",
    "Je lis un livre|[leggo] un libro",
    "Tu lis le journal|[leggi] il giornale",
    "Elle lit beaucoup|[legge] molto",
    "Nous lisons une lettre|[leggiamo] una lettera",
    "Vous lisez le menu|[leggete] il menù",
    "Ils lisent le journal|[leggono] il giornale",
    "J'écris une lettre|[scrivo] una lettera",
    "Tu écris un message|[scrivi] un messaggio",
    "Marco écrit un livre|Marco [scrive] un libro",
    "Nous écrivons à Anna|[scriviamo] ad Anna",
    "Vous écrivez bien|[scrivete] bene",
    "Elles écrivent en italien|[scrivono] in italiano",
    "Je vois la mer|[vedo] il mare",
    "Tu vois la maison|[vedi] la casa",
    "Il voit Marco|[vede] Marco",
    "Nous voyons la montagne|[vediamo] la montagna",
    "Vous voyez le train|[vedete] il treno",
    "Ils voient la mer|[vedono] il mare",
  ]),
};

const L4 = {
  id: "pi-04",
  titre: "Les verbes en -IRE",
  bloc: "Verbes réguliers",
  aide: `
    <p>On enlève <b>-ire</b> et on ajoute la terminaison : dorm<s>ire</s> → dorm<b>o</b>.</p>
    ${terminaisons("are", "ere", "ire")}
    <p class="attention">💡 Les terminaisons sont celles des verbes en -ERE, sauf à <i>voi</i> : vend<b>ete</b>, mais dorm<b>ite</b>.</p>
    ${conjugaison("dormire", "aprire")}
    ${vocab("dormir = dormire", "partir = partire", "ouvrir = aprire", "entendre, sentir = sentire")}
    <p>D'autres verbes en -IRE ajoutent <b>-isc-</b> (<i>capisco</i>) : ils ont leur propre leçon.</p>`,
  items: conjugues([
    "Je dors bien|[dormo] bene",
    "Tu dors beaucoup|[dormi] molto",
    "Marco dort encore|Marco [dorme] ancora",
    "Nous dormons à l'hôtel|[dormiamo] in albergo",
    "Vous dormez ici|[dormite] qui",
    "Ils dorment bien|[dormono] bene",
    "Je pars demain|[parto] domani",
    "Tu pars maintenant|[parti] adesso",
    "Le train part à huit heures|Il treno [parte] alle otto",
    "Nous partons pour Rome|[partiamo] per Roma",
    "Vous partez ce soir|[partite] stasera",
    "Elles partent demain|[partono] domani",
    "J'ouvre la porte|[apro] la porta",
    "Tu ouvres la fenêtre|[apri] la finestra",
    "Le magasin ouvre à neuf heures|Il negozio [apre] alle nove",
    "Nous ouvrons le livre|[apriamo] il libro",
    "Vous ouvrez la bouteille|[aprite] la bottiglia",
    "Ils ouvrent les cadeaux|[aprono] i regali",
    "J'entends un bruit|[sento] un rumore",
    "Tu entends la musique|[senti] la musica",
    "Elle entend la pluie|[sente] la pioggia",
    "Nous entendons le train|[sentiamo] il treno",
    "Vous entendez la voix|[sentite] la voce",
    "Elles entendent un bruit|[sentono] un rumore",
    "Est-ce que tu dors ?|[dormi]?",
    "Vous partez en vacances|[partite] per le vacanze",
  ]),
};

const L5 = {
  id: "pi-05",
  revise: ["pi-02", "pi-03", "pi-04"],
  titre: "Révision : -ARE, -ERE, -IRE",
  bloc: "Verbes réguliers",
  aide: `
    <p>Cette leçon mélange les verbes des leçons 2, 3 et 4.</p>
    ${terminaisons("are", "ere", "ire")}
    <ul>
      <li><i>io</i>, <i>tu</i>, <i>noi</i> : les mêmes terminaisons partout.</li>
      <li><i>lui/lei</i> : <b>-a</b> pour -ARE, <b>-e</b> pour les autres.</li>
      <li><i>voi</i> : on garde la voyelle de l'infinitif : -<b>a</b>te, -<b>e</b>te, -<b>i</b>te.</li>
      <li><i>loro</i> : <b>-ano</b> pour -ARE, <b>-ono</b> pour les autres.</li>
    </ul>`,
  items: [...L2.items, ...L3.items, ...L4.items],
};

// ---------- Essere et avere ----------
const L6 = {
  id: "pi-06",
  titre: "Essere (être)",
  bloc: "Essere et avere",
  aide: `
    ${conjugaison("essere")}
    <p><b>Sono</b> sert deux fois : <i>je suis</i> et <i>ils / elles sont</i>. Le reste de la phrase aide :
    <i>sono stanco</i> (je suis fatigué), <i>sono stanchi</i> (ils sont fatigués).</p>
    <p class="attention">💡 L'accent compte : <b>è</b> = <i>est</i>, mais <b>e</b> = <i>et</i>.</p>`,
  items: conjugues([
    "Je suis français|[sono] francese",
    "Je suis fatigué|[sono] stanco",
    "Je suis à la maison|[sono] a casa",
    "Je suis en vacances|[sono] in vacanza",
    "Je suis content|[sono] contento",
    "Tu es italien|[sei] italiano",
    "Tu es gentil|[sei] gentile",
    "Tu es en retard|[sei] in ritardo",
    "Tu es à Rome|[sei] a Roma",
    "Où es-tu ?|Dove [sei]?",
    "Marco est grand|Marco [è] alto",
    "Anna est italienne|Anna [è] italiana",
    "La maison est belle|La casa [è] bella",
    "Il est tard|[è] tardi",
    "C'est vrai|[è] vero",
    "Nous sommes à Rome|[siamo] a Roma",
    "Nous sommes français|[siamo] francesi",
    "Nous sommes fatigués|[siamo] stanchi",
    "Nous sommes prêts|[siamo] pronti",
    "Nous sommes amis|[siamo] amici",
    "Vous êtes italiens|[siete] italiani",
    "Vous êtes en avance|[siete] in anticipo",
    "Vous êtes gentils|[siete] gentili",
    "Vous êtes à Florence|[siete] a Firenze",
    "Où êtes-vous ?|Dove [siete]?",
    "Ils sont italiens|[sono] italiani",
    "Elles sont fatiguées|[sono] stanche",
    "Les enfants sont à l'école|I bambini [sono] a scuola",
    "Marco et Anna sont en vacances|Marco e Anna [sono] in vacanza",
    "Les fleurs sont belles|I fiori [sono] belli",
  ]),
};

const L7 = {
  id: "pi-07",
  titre: "Avere (avoir)",
  bloc: "Essere et avere",
  aide: `
    ${conjugaison("avere")}
    <p class="attention">💡 Le <b>h</b> ne se prononce pas, mais il change le sens à l'écrit : <b>ho</b> (j'ai) et <i>o</i> (ou),
    <b>hai</b> (tu as) et <i>ai</i> (aux), <b>ha</b> (il a) et <i>a</i> (à), <b>hanno</b> (ils ont) et <i>anno</i> (année).</p>
    <p><i>Noi</i> et <i>voi</i> n'ont pas de h : <b>abbiamo</b>, <b>avete</b>.</p>`,
  items: conjugues([
    "J'ai une voiture|[ho] una macchina",
    "J'ai faim|[ho] fame",
    "J'ai un frère|[ho] un fratello",
    "J'ai vingt ans|[ho] vent'anni",
    "J'ai une idée|[ho] un'idea",
    "Tu as soif|[hai] sete",
    "Tu as raison|[hai] ragione",
    "Tu as un chien|[hai] un cane",
    "Tu as les clés|[hai] le chiavi",
    "Quel âge as-tu ?|Quanti anni [hai]?",
    "Marco a une sœur|Marco [ha] una sorella",
    "Anna a un chat|Anna [ha] un gatto",
    "Il a froid|[ha] freddo",
    "Elle a trente ans|[ha] trent'anni",
    "Il a peur|[ha] paura",
    "Nous avons une maison|[abbiamo] una casa",
    "Nous avons sommeil|[abbiamo] sonno",
    "Nous avons deux enfants|[abbiamo] due figli",
    "Nous avons le temps|[abbiamo] tempo",
    "Nous avons chaud|[abbiamo] caldo",
    "Vous avez faim|[avete] fame",
    "Vous avez une voiture|[avete] una macchina",
    "Vous avez tort|[avete] torto",
    "Vous avez les billets|[avete] i biglietti",
    "Avez-vous un stylo ?|[avete] una penna?",
    "Ils ont soif|[hanno] sete",
    "Elles ont un jardin|[hanno] un giardino",
    "Les enfants ont sommeil|I bambini [hanno] sonno",
    "Marco et Anna ont une fille|Marco e Anna [hanno] una figlia",
    "Ils ont peur|[hanno] paura",
  ]),
};

/** Items « essere ou avere » : l'indice donne la personne, car l'infinitif donnerait la réponse. */
const essereOuAvere = (personne, items) => items.map((t) => `${t} (${NOM_PERSONNE[personne]})`);
const L8 = {
  id: "pi-08",
  titre: "Essere ou avere ?",
  bloc: "Essere et avere",
  leurres: leurresEssereAvere,
  aide: `
    <p>Le plus souvent, l'italien choisit le même verbe que le français :</p>
    ${vocab("avoir faim, soif = <b>avere</b> fame, sete", "avoir chaud, froid = <b>avere</b> caldo, freddo",
      "avoir sommeil, peur = <b>avere</b> sonno, paura", "avoir raison, tort = <b>avere</b> ragione, torto",
      "avoir vingt ans = <b>avere</b> vent'anni", "être fatigué = <b>essere</b> stanco",
      "être en retard = <b>essere</b> in ritardo", "être d'accord = <b>essere</b> d'accordo")}
    <p class="attention">⚠️ Mais parfois, le verbe change :</p>
    ${vocab("être pressé = <b>avere</b> fretta", "être enrhumé = <b>avere</b> il raffreddore",
      "avoir de la chance = <b>essere</b> fortunato", "avoir l'habitude = <b>essere</b> abituato")}`,
  items: [
    ...essereOuAvere("io", [
      "J'ai faim|[ho] fame",
      "Je suis fatigué|[sono] stanco",
      "Je suis pressé|[ho] fretta",
      "J'ai de la chance|[sono] fortunato",
      "Je suis enrhumé|[ho] il raffreddore",
      "Je suis d'accord|[sono] d'accordo",
    ]),
    ...essereOuAvere("tu", [
      "Tu as froid|[hai] freddo",
      "Tu es en retard|[sei] in ritardo",
      "Tu es pressé|[hai] fretta",
      "Tu as de la chance|[sei] fortunato",
      "Tu as raison|[hai] ragione",
      "Tu as l'habitude|[sei] abituato",
    ]),
    ...essereOuAvere("lui", [
      "Marco a vingt ans|Marco [ha] vent'anni",
      "Marco est malade|Marco [è] malato",
      "Il est pressé|[ha] fretta",
      "Il a de la chance|[è] fortunato",
      "Il est enrhumé|[ha] il raffreddore",
    ]),
    ...essereOuAvere("noi", [
      "Nous avons soif|[abbiamo] sete",
      "Nous sommes d'accord|[siamo] d'accordo",
      "Nous sommes pressés|[abbiamo] fretta",
      "Nous avons de la chance|[siamo] fortunati",
      "Nous avons l'habitude|[siamo] abituati",
    ]),
    ...essereOuAvere("voi", [
      "Vous avez sommeil|[avete] sonno",
      "Vous êtes en retard|[siete] in ritardo",
      "Vous êtes pressés|[avete] fretta",
      "Vous avez de la chance|[siete] fortunati",
      "Vous avez tort|[avete] torto",
    ]),
    ...essereOuAvere("loro", [
      "Ils ont peur|[hanno] paura",
      "Ils sont contents|[sono] contenti",
      "Ils sont pressés|[hanno] fretta",
      "Ils ont de la chance|[sono] fortunati",
      "Ils sont enrhumés|[hanno] il raffreddore",
    ]),
  ],
};

const L_REV_ESSERE = {
  id: "pi-rev-essere",
  revise: ["pi-06", "pi-07", "pi-08"],
  titre: "Révision : essere et avere",
  bloc: "Essere et avere",
  leurres: leurresRevisionEssereAvere,
  aide: `
    <p>Les deux verbes mélangés.</p>
    ${conjugaison("essere", "avere")}
    <p class="attention">⚠️ Le verbe change parfois par rapport au français : <b>ho</b> fretta (je <i>suis</i> pressé),
    <b>ho</b> il raffreddore (je <i>suis</i> enrhumé), <b>sono</b> fortunato (j'<i>ai</i> de la chance).</p>
    <p>À l'écrit : <b>è</b> avec un accent, <b>ho, hai, ha, hanno</b> avec un h.</p>`,
}; // items : plus bas

// ---------- Verbes irréguliers ----------
const L9 = {
  id: "pi-09",
  titre: "Andare et venire",
  bloc: "Verbes irréguliers et en -isc-",
  aide: `
    ${conjugaison("andare", "venire")}
    <p><b>Andare</b> = aller, <b>venire</b> = venir.</p>
    <p class="attention">💡 <i>Noi</i> et <i>voi</i> sont réguliers : <b>andiamo, andate</b> ; <b>veniamo, venite</b>.
    <i>Io</i> et <i>loro</i> se ressemblent : <b>vengo, vengono</b>.</p>
    ${vocab("à Rome = a Roma", "de Florence = da Firenze", "au restaurant = al ristorante", "chez moi (à la maison) = a casa")}`,
  items: conjugues([
    "Je vais à Rome|[vado] a Roma",
    "Je vais à la mer|[vado] al mare",
    "Je vais au travail|[vado] al lavoro",
    "Tu vas à l'école|[vai] a scuola",
    "Tu vas au restaurant|[vai] al ristorante",
    "Où vas-tu ?|Dove [vai]?",
    "Marco va à la maison|Marco [va] a casa",
    "Elle va au cinéma|[va] al cinema",
    "Il va en Italie|[va] in Italia",
    "Nous allons à Florence|[andiamo] a Firenze",
    "Nous allons à la plage|[andiamo] in spiaggia",
    "Nous allons au marché|[andiamo] al mercato",
    "Vous allez au restaurant|[andate] al ristorante",
    "Vous allez en France|[andate] in Francia",
    "Où allez-vous ?|Dove [andate]?",
    "Ils vont au restaurant|[vanno] al ristorante",
    "Elles vont au cinéma|[vanno] al cinema",
    "Les enfants vont à l'école|I bambini [vanno] a scuola",
    "Je viens de Paris|[vengo] da Parigi",
    "Je viens avec toi|[vengo] con te",
    "Je viens demain|[vengo] domani",
    "Tu viens avec moi|[vieni] con me",
    "Tu viens de Rome|[vieni] da Roma",
    "D'où viens-tu ?|Da dove [vieni]?",
    "Anna vient ce soir|Anna [viene] stasera",
    "Il vient de Milan|[viene] da Milano",
    "Elle vient avec nous|[viene] con noi",
    "Nous venons de Florence|[veniamo] da Firenze",
    "Nous venons avec vous|[veniamo] con voi",
    "Nous venons demain|[veniamo] domani",
    "Vous venez de France|[venite] dalla Francia",
    "Vous venez avec nous|[venite] con noi",
    "D'où venez-vous ?|Da dove [venite]?",
    "Ils viennent de Naples|[vengono] da Napoli",
    "Elles viennent ce soir|[vengono] stasera",
    "Marco et Anna viennent demain|Marco e Anna [vengono] domani",
  ]),
};

const L10 = {
  id: "pi-10",
  titre: "Fare (faire)",
  bloc: "Verbes irréguliers et en -isc-",
  aide: `
    ${conjugaison("fare")}
    <p class="attention">💡 Deux <b>c</b> à <i>io</i> et <i>noi</i> : <b>faccio, facciamo</b>. Deux <b>n</b> à <i>loro</i> : <b>fanno</b>,
    comme <i>hanno</i> et <i>vanno</i>.</p>
    ${vocab("faire du sport = fare sport", "faire les courses = fare la spesa", "faire une promenade = fare una passeggiata",
      "faire une photo = fare una foto", "il fait chaud, froid = fa caldo, freddo")}`,
  items: conjugues([
    "Je fais du sport|[faccio] sport",
    "Je fais les courses|[faccio] la spesa",
    "Je fais une photo|[faccio] una foto",
    "Je fais le lit|[faccio] il letto",
    "Tu fais une pizza|[fai] una pizza",
    "Tu fais du sport|[fai] sport",
    "Que fais-tu ?|Che cosa [fai]?",
    "Tu fais un gâteau|[fai] una torta",
    "Il fait chaud|[fa] caldo",
    "Il fait froid|[fa] freddo",
    "Marco fait les courses|Marco [fa] la spesa",
    "Elle fait une promenade|[fa] una passeggiata",
    "Que fait Anna ?|Che cosa [fa] Anna?",
    "Nous faisons une promenade|[facciamo] una passeggiata",
    "Nous faisons une pizza|[facciamo] una pizza",
    "Nous faisons les courses|[facciamo] la spesa",
    "Nous faisons une fête|[facciamo] una festa",
    "Vous faites du sport|[fate] sport",
    "Vous faites un gâteau|[fate] una torta",
    "Vous faites une photo|[fate] una foto",
    "Que faites-vous ?|Che cosa [fate]?",
    "Ils font du sport|[fanno] sport",
    "Elles font une promenade|[fanno] una passeggiata",
    "Les enfants font les devoirs|I bambini [fanno] i compiti",
    "Que font-ils ?|Che cosa [fanno]?",
    "Marco et Anna font une fête|Marco e Anna [fanno] una festa",
  ]),
};

// ---------- Verbes en -isc- ----------
const L11 = {
  id: "pi-11",
  titre: "Capisco, finisco… ou dormo ?",
  bloc: "Verbes irréguliers et en -isc-",
  aide: `
    <p>Certains verbes en -IRE ajoutent <b>-isc-</b> avant la terminaison, sauf à <i>noi</i> et <i>voi</i> :</p>
    ${conjugaison("capire", "finire", "dormire")}
    <p class="attention">💡 Rien dans l'infinitif ne l'indique vraiment : il faut retenir la liste.</p>
    ${vocab("comprendre = capire (cap<b>isc</b>o)", "finir, terminer = finire (fin<b>isc</b>o)", "préférer = preferire (prefer<b>isc</b>o)",
      "nettoyer = pulire (pul<b>isc</b>o)", "expédier = spedire (sped<b>isc</b>o)")}
    <p>Sans -isc- : <b>dormo</b>, <b>parto</b>, <b>apro</b>, <b>sento</b>.</p>
    <p>Prononciation : <b>-sco</b>, <b>-scono</b> = « sko » ; <b>-sci</b>, <b>-sce</b> = « chi », « ché ».</p>`,
  items: conjugues([
    "Je comprends l'italien|[capisco] l'italiano",
    "Je ne comprends pas|Non [capisco]",
    "Tu comprends la question|[capisci] la domanda",
    "Anna comprend le français|Anna [capisce] il francese",
    "Nous comprenons le français|[capiamo] il francese",
    "Vous comprenez l'italien|[capite] l'italiano",
    "Ils comprennent l'italien|[capiscono] l'italiano",
    "Je termine le travail|[finisco] il lavoro",
    "Tu termines le travail|[finisci] il lavoro",
    "Il finit le livre|[finisce] il libro",
    "Nous finissons les devoirs|[finiamo] i compiti",
    "Vous terminez le travail|[finite] il lavoro",
    "Elles finissent la pizza|[finiscono] la pizza",
    "Je préfère le café|[preferisco] il caffè",
    "Tu préfères la mer|[preferisci] il mare",
    "Marco préfère le vin|Marco [preferisce] il vino",
    "Nous préférons la montagne|[preferiamo] la montagna",
    "Vous préférez le thé|[preferite] il tè",
    "Ils préfèrent la pizza|[preferiscono] la pizza",
    "Je nettoie la cuisine|[pulisco] la cucina",
    "Tu nettoies la voiture|[pulisci] la macchina",
    "Elle nettoie la maison|[pulisce] la casa",
    "Nous nettoyons la table|[puliamo] il tavolo",
    "Vous nettoyez la chambre|[pulite] la camera",
    "Ils nettoient le jardin|[puliscono] il giardino",
    "J'expédie un paquet|[spedisco] un pacco",
    "Tu expédies une lettre|[spedisci] una lettera",
    "Il expédie le colis|[spedisce] il pacco",
    "Nous expédions les livres|[spediamo] i libri",
    "Vous expédiez un paquet|[spedite] un pacco",
    "Elles expédient une lettre|[spediscono] una lettera",
    // Sans -isc-, pour la différence.
    "Je dors bien|[dormo] bene",
    "Je pars demain|[parto] domani",
    "Tu ouvres la fenêtre|[apri] la finestra",
    "Marco dort encore|Marco [dorme] ancora",
    "Elle entend la pluie|[sente] la pioggia",
    "Ils ouvrent les cadeaux|[aprono] i regali",
    "Elles partent demain|[partono] domani",
    "Ils dorment bien|[dormono] bene",
  ]),
};

const L_REV_IRREGULIERS = {
  id: "pi-rev-irreguliers",
  revise: ["pi-09", "pi-10", "pi-11"],
  titre: "Révision : irréguliers et -isc-",
  bloc: "Verbes irréguliers et en -isc-",
  aide: `
    <p>Andare, venire, fare et les verbes en -isc- mélangés.</p>
    ${conjugaison("andare", "venire", "fare")}
    ${conjugaison("capire", "dormire")}
    <p class="attention">💡 Avec -isc- : capire, finire, preferire, pulire, spedire. Sans -isc- : dormire, partire, aprire, sentire.<br>
    💡 Jamais de -isc- à <i>noi</i> et <i>voi</i> : <b>capiamo, capite</b>.</p>`,
}; // items : plus bas

// ---------- Révision générale ----------
const L12 = {
  id: "pi-12",
  revise: "tout",
  titre: "Révision générale",
  bloc: "Tout le sujet",
  aide: `
    <p>Cette leçon mélange tout le sujet.</p>
    ${terminaisons("are", "ere", "ire", "isc")}
    ${conjugaison("essere", "avere")}
    ${conjugaison("andare", "venire", "fare")}`,
};

const LECONS = [L1, L2, L3, L4, L5, L6, L7, L8, L_REV_ESSERE, L9, L10, L11, L_REV_IRREGULIERS, L12];
// Une phrase française présente dans deux leçons n'est gardée qu'une fois.
const melange = (lecons) => [...new Map(lecons.flatMap((l) => l.items).map((t) => [t.split("|")[0], t])).values()];
L_REV_ESSERE.items = melange([L6, L7, L8]);
L_REV_IRREGULIERS.items = melange([L9, L10, L11]);
L12.items = melange(LECONS.filter((l) => !l.revise));
for (const l of LECONS) l.leurres ??= leurres;

export const SUJET = {
  id: "present-indicatif",
  titre: "Le présent de l'indicatif",
  description: "parlo, vendi, dorme, siamo, avete, vanno…",
  lecons: LECONS,
  types: ["indice", "qcm", "trou"],
};
