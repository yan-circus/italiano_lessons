// Calcul de la progression d'un joueur à partir de la liste de ses parties.
// Une partie : { lecon, type, score, total, date }

import { TYPES, QUESTIONS_PAR_PARTIE, REUSSITES_POUR_MAITRISE, typesDuSujet } from "./jeu.js?v=0.12.0";
import { etoiles } from "./ui.js?v=0.12.0";

export const estReussie = (p) => p.score >= (p.total || QUESTIONS_PAR_PARTIE);

/**
 * État d'une leçon : pour chaque type, nombre de réussites, maîtrise, meilleures étoiles.
 * Maîtriser un type plus difficile valide les types plus faciles.
 */
export function etatLecon(parties, leconId, types = TYPES) {
  const dela = parties.filter((p) => p.lecon === leconId && types.some((t) => t.id === p.type));
  const parType = types.map((t) => {
    const pt = dela.filter((p) => p.type === t.id);
    const reussites = pt.filter(estReussie).length;
    const meilleur = pt.reduce((m, p) => Math.max(m, p.score), 0);
    return { type: t.id, jouees: pt.length, reussites, maitriseDirecte: reussites >= REUSSITES_POUR_MAITRISE, etoiles: etoiles(meilleur) };
  });
  for (let i = 0; i < parType.length; i++) {
    parType[i].maitrise = parType.slice(i).some((x) => x.maitriseDirecte);
  }
  return {
    jouees: dela.length,
    types: parType,
    maitrisee: parType[parType.length - 1].maitrise,
  };
}

/** Nombre de leçons maîtrisées (dans le type le plus difficile) sur le sujet. */
export function etatSujet(parties, sujet) {
  const avecContenu = sujet.lecons.filter((l) => l.items.length > 0);
  const types = typesDuSujet(sujet);
  const maitrisees = sujet.lecons.filter((l) => etatLecon(parties, l.id, types).maitrisee).length;
  return { maitrisees, total: sujet.lecons.length, disponibles: avecContenu.length, maitrise: maitrisees === sujet.lecons.length };
}
