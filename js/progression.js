// Calcul de la progression d'un joueur à partir de la liste de ses parties.
// Une partie : { lecon, type, score, total, date }

import { QUESTIONS_PAR_PARTIE, REUSSITES_POUR_MAITRISE, typesDuSujet } from "./jeu.js?v=0.15.0";
import { etoiles } from "./ui.js?v=0.15.0";

export const estReussie = (p) => p.score >= (p.total || QUESTIONS_PAR_PARTIE);

/**
 * Leçons validées par une révision (lecon.revise : liste d'ids, ou "tout" pour le sujet entier).
 * Une révision n'en valide jamais une autre : elle a ses propres difficultés.
 */
export function leconsCouvertes(revision, sujet) {
  if (!revision.revise) return [];
  return sujet.lecons.filter((l) => !l.revise && (revision.revise === "tout" || revision.revise.includes(l.id)));
}

/** Par type de jeu : maîtrisé en jouant cette leçon ? Un type plus difficile valide les plus faciles. */
function maitrisesJouees(parties, leconId, types) {
  const directes = types.map((t) =>
    parties.filter((p) => p.lecon === leconId && p.type === t.id && estReussie(p)).length >= REUSSITES_POUR_MAITRISE);
  return types.map((_, i) => directes.slice(i).some(Boolean));
}

/**
 * État d'une leçon : pour chaque type, nombre de réussites, meilleures étoiles, et maîtrise,
 * obtenue en jouant la leçon ou grâce à une révision qui la couvre (parRevision).
 */
export function etatLecon(parties, lecon, sujet) {
  const types = typesDuSujet(sujet);
  const dela = parties.filter((p) => p.lecon === lecon.id && types.some((t) => t.id === p.type));
  const jouees = maitrisesJouees(parties, lecon.id, types);
  const revisions = sujet.lecons.filter((r) => leconsCouvertes(r, sujet).includes(lecon))
    .map((r) => maitrisesJouees(parties, r.id, types));
  const parType = types.map((t, i) => {
    const pt = dela.filter((p) => p.type === t.id);
    const parRevision = !jouees[i] && revisions.some((m) => m[i]);
    return {
      type: t.id, jouees: pt.length, reussites: pt.filter(estReussie).length,
      maitrise: jouees[i] || parRevision, parRevision,
      etoiles: etoiles(pt.reduce((m, p) => Math.max(m, p.score), 0)),
    };
  });
  return { jouees: dela.length, types: parType, maitrisee: parType.at(-1).maitrise };
}

/** Nombre de leçons maîtrisées (dans le type le plus difficile) sur le sujet. */
export function etatSujet(parties, sujet) {
  const avecContenu = sujet.lecons.filter((l) => l.items.length > 0);
  const maitrisees = sujet.lecons.filter((l) => etatLecon(parties, l, sujet).maitrisee).length;
  return { maitrisees, total: sujet.lecons.length, disponibles: avecContenu.length, maitrise: maitrisees === sujet.lecons.length };
}
