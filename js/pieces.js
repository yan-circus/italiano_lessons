// Pièces : total qui ne fait que monter, recalculé à partir de toutes les parties terminées.
// Rien n'est stocké à part : changer le barème met à jour tout l'historique.

import { etoiles } from "./ui.js?v=0.17.0";
import { REUSSITES_POUR_MAITRISE } from "./jeu.js?v=0.17.0";
import { estReussie } from "./progression.js?v=0.17.0";

export const BAREME = {
  reponse: 10,
  etoiles: [50, 100, 250], // 1re, 2e et 3e étoile, chacune une seule fois
  maitrise: 1000,          // à la 3e partie à 20/20, une seule fois
};

/** Gains de chaque partie, dans l'ordre. Les bonus se gagnent une fois par leçon et par type de jeu. */
export function gains(parties) {
  const acquis = new Map(); // "leçon type" → { etoiles, reussites }
  return parties.map((p) => {
    const cle = `${p.lecon} ${p.type}`;
    const a = acquis.get(cle) ?? { etoiles: 0, reussites: 0 };
    acquis.set(cle, a);
    const n = etoiles(p.score);
    const nouvelles = Math.max(0, n - a.etoiles);
    const g = {
      reponses: p.score * BAREME.reponse,
      nouvelles,
      etoiles: BAREME.etoiles.slice(a.etoiles, n).reduce((s, x) => s + x, 0),
      maitrise: 0,
    };
    a.etoiles += nouvelles;
    if (estReussie(p) && ++a.reussites === REUSSITES_POUR_MAITRISE) g.maitrise = BAREME.maitrise;
    return { ...g, total: g.reponses + g.etoiles + g.maitrise };
  });
}

export const totalPieces = (parties) => gains(parties).reduce((s, g) => s + g.total, 0);
