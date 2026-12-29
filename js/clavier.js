// Clavier à l'écran du jeu (écrans tactiles) : AZERTY minuscule à la largeur de l'écran.
// Les touches inutiles pour la leçon sont grisées et inactives.

import { h } from "./ui.js?v=0.10.0";
import { lettresUtiles } from "./jeu.js?v=0.10.0";

/** Agrandissement invisible de la touche attendue (+25 %, soit 12,5 % de chaque côté). */
const AGRANDISSEMENT = 0.25;

const RANGEES = [[..."azertyuiop"], [..."qsdfghjklm"], [..."wxcvbn'"]];
const EFFACER = "⌫";
const ESPACE = " ";

/** Vrai sur téléphone et tablette. Ailleurs on garde le clavier physique. */
export const ecranTactile = () => matchMedia("(pointer: coarse)").matches;

/**
 * Crée le clavier d'une partie.
 *  - surLettre(lettre), surEffacer(), surValider()
 *  - lettreAttendue() : prochaine lettre de la solution (sa touche est agrandie), ou undefined
 */
export function creerClavier({ sujet, lecon, surLettre, surEffacer, surValider, lettreAttendue }) {
  const actives = lettresUtiles(lecon.items);
  // Lettres hors AZERTY (è, à…) : affichées seulement si le sujet en a besoin.
  const connues = [...RANGEES.flat(), ESPACE];
  const accents = [...lettresUtiles(sujet.lecons.flatMap((l) => l.items))].filter((c) => !connues.includes(c)).sort();
  const touches = new Map();

  const touche = (cle, texte, classe = "", active = true) => {
    // Pas d'attribut disabled : il bloquerait l'appui au bord d'une touche grisée voisine de la lettre attendue.
    const b = h("button", {
      type: "button", tabindex: "-1", class: `touche ${classe}` + (active ? "" : " inactive"),
      "aria-disabled": active ? null : "true",
    }, texte);
    b.dataset.cle = cle;
    touches.set(cle, b);
    return b;
  };
  const lettre = (c) => touche(c, c, "", actives.has(c));

  const clavier = h("div", { class: "clavier" },
    h("div", { class: "rangee" }, ...RANGEES[0].map(lettre), touche(EFFACER, EFFACER, "effacer")),
    h("div", { class: "rangee" }, ...RANGEES[1].map(lettre)),
    h("div", { class: "rangee" }, ...RANGEES[2].map(lettre), ...accents.map(lettre)),
    h("div", { class: "rangee" }, touche(ESPACE, "espace", "espace", actives.has(ESPACE)), touche("ok", "OK", "ok")));

  /** Touche retenue pour un appui : la touche attendue si l'appui tombe dans sa zone agrandie. */
  function toucheRetenue(e) {
    const attendue = touches.get(lettreAttendue());
    if (attendue) {
      const r = attendue.getBoundingClientRect();
      const mx = (r.width * AGRANDISSEMENT) / 2, my = (r.height * AGRANDISSEMENT) / 2;
      if (e.clientX >= r.left - mx && e.clientX <= r.right + mx && e.clientY >= r.top - my && e.clientY <= r.bottom + my) return attendue;
    }
    return e.target.closest(".touche");
  }

  clavier.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const b = toucheRetenue(e);
    if (!b || b.classList.contains("inactive")) return;
    b.classList.add("appuyee");
    setTimeout(() => b.classList.remove("appuyee"), 150);
    const cle = b.dataset.cle;
    if (cle === EFFACER) surEffacer();
    else if (cle === "ok") surValider();
    else surLettre(cle);
  });
  clavier.addEventListener("mousedown", (e) => e.preventDefault()); // garde le curseur dans le champ
  clavier.addEventListener("contextmenu", (e) => e.preventDefault()); // appui long
  return clavier;
}
