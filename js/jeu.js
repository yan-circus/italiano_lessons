// Moteur de jeu : items, tirage des questions, vérification des réponses.
// Aucune dépendance à l'interface ni à Firebase (testable avec node).

export const QUESTIONS_PAR_PARTIE = 20;
export const REUSSITES_POUR_MAITRISE = 3;

/** Types de jeu, du plus facile au plus difficile. */
export const TYPES = [
  { id: "indice", nom: "Choix avec indice", niveau: "très facile" },
  { id: "qcm", nom: "Choix multiple", niveau: "facile" },
  { id: "trou", nom: "Mot manquant", niveau: "moyen" },
  { id: "complet", nom: "Réponse complète", niveau: "difficile" },
];

/** Types de jeu proposés pour un sujet (sujet.types = liste d'ids ; par défaut tous). */
export function typesDuSujet(sujet) {
  return sujet.types ? TYPES.filter((t) => sujet.types.includes(t.id)) : TYPES;
}

/**
 * Un item s'écrit "français|italien", la partie à trouver entre crochets,
 * et un indice facultatif entre parenthèses à la fin (montré seulement dans « Choix avec indice ») :
 *   "le chien|[il] cane"   "l'ami|[l']amico (masculin)"   "les gâteaux|[le] torte (la torta)"
 * Plusieurs réponses acceptées : "[adesso/ora]" ; la première est celle qu'on montre.
 * Si la phrase française commence par une majuscule, la phrase italienne complète aussi.
 * Sans indice écrit, le genre est déduit de la réponse (il, una, mio…).
 */
export function lireItem(texte) {
  const [fr, brut] = texte.split("|");
  const avecIndice = brut?.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  const it = avecIndice ? avecIndice[1] : brut;
  const m = it?.match(/^(.*?)\[(.+?)\](.*)$/);
  if (!fr || !m) throw new Error(`Item mal écrit : ${texte}`);
  const [, avant, solutions, apres] = m;
  const reponses = solutions.split("/").map((r) => r.trim());
  const reponse = reponses[0];
  let complet = (avant + reponse + apres).trim();
  if (/^\p{Lu}/u.test(fr.trim())) complet = complet[0].toUpperCase() + complet.slice(1);
  return {
    fr: fr.trim(), avant, reponse, reponses, apres, complet,
    indice: avecIndice ? avecIndice[2].trim() : genreDeduit(reponse),
  };
}

const MASCULIN = ["il", "lo", "un", "uno", "i", "gli", "dei", "degli",
  "mio", "tuo", "suo", "nostro", "vostro", "miei", "tuoi", "suoi", "nostri", "vostri"];
const FEMININ = ["la", "una", "un'", "le", "delle",
  "mia", "tua", "sua", "nostra", "vostra", "mie", "tue", "sue", "nostre", "vostre"];

/** Genre lu dans la réponse : le possessif, ou l'article si le possessif est « loro ». null si on ne sait pas (l'). */
export function genreDeduit(reponse) {
  const mots = reponse.trim().split(/\s+/);
  let mot = mots.at(-1);
  if (mot === "loro") mot = mots[0];
  if (MASCULIN.includes(mot)) return "masculin";
  if (FEMININ.includes(mot)) return "féminin";
  return null;
}

/** Texte italien avec un trou à la place de la réponse. Toujours un espace autour du trou,
 *  pour ne pas trahir une apostrophe (l'amico / gli amici). */
export function texteATrou(item, trou = "___") {
  const avant = item.avant ? item.avant.trimEnd() + " " : "";
  const apres = item.apres ? " " + item.apres.trimStart() : "";
  return avant + trou + apres;
}

/** Normalisation pour comparer une réponse tapée à la solution. */
export function normaliser(s) {
  return s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘´`ʼ]/g, "'")
    .replace(/\s*'\s*/g, "'")
    .replace(/[.!?]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function estJuste(tape, solution) {
  return normaliser(tape) === normaliser(solution);
}

/** Caractères présents dans les réponses d'une liste d'items (touches actives du clavier). */
export function lettresUtiles(items) {
  return new Set(items.flatMap((t) => [...lireItem(t).reponses.map(normaliser).join("")]));
}

function melanger(tab, alea = Math.random) {
  const t = [...tab];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

/** Les 3 propositions d'un choix multiple : la bonne + 2 leurres, mélangées. */
export function propositions(item, lecon, alea = Math.random) {
  const leurres = lecon.leurres
    ? lecon.leurres(item.reponse)
    : lecon.choix;
  // Jamais un synonyme accepté comme mauvais choix.
  const faux = leurres.filter((c) => !item.reponses.some((r) => estJuste(c, r)));
  const deux = melanger([...new Set(faux)], alea).slice(0, 2);
  return melanger([item.reponse, ...deux], alea);
}

/** Tire les questions d'une partie dans la réserve de la leçon (sans doublon). */
export function tirerQuestions(lecon, alea = Math.random) {
  const items = lecon.items.map(lireItem);
  return melanger(items, alea).slice(0, QUESTIONS_PAR_PARTIE);
}

/**
 * Leurres pour les possessifs : on change soit l'article, soit la forme du possessif
 * (jamais les deux), pour des erreurs plausibles : il mio → la mio, il mia, mio…
 */
const POSSESSIFS = [
  ["mio", "mia", "miei", "mie"],
  ["tuo", "tua", "tuoi", "tue"],
  ["suo", "sua", "suoi", "sue"],
  ["nostro", "nostra", "nostri", "nostre"],
  ["vostro", "vostra", "vostri", "vostre"],
  ["loro"],
];
const ARTICLES_POSS = ["", "il", "la", "i", "le"];

export function leurresPossessif(reponse) {
  const mots = reponse.trim().split(/\s+/);
  const forme = mots.pop();
  const article = mots.join(" ");
  const famille = POSSESSIFS.find((f) => f.includes(forme)) || [forme];
  const res = [];
  for (const a of ARTICLES_POSS) if (a !== article) res.push((a + " " + forme).trim());
  for (const f of famille) if (f !== forme) res.push((article + " " + f).trim());
  return res;
}
