// Statistiques : tous les joueurs du compte peuvent consulter celles de chacun.

import { h, brut, afficher, etoiles, bourse } from "./ui.js?v=0.18.0";
import { totalPieces } from "./pieces.js?v=0.18.0";
import { svgAvatar } from "./avatars.js?v=0.18.0";
import { typesDuSujet, QUESTIONS_PAR_PARTIE } from "./jeu.js?v=0.18.0";
import { etatLecon, estReussie } from "./progression.js?v=0.18.0";
import { listerJoueurs, stockageJoueur, messageErreur } from "./firebase.js?v=0.18.0";
import { SUJETS } from "./ecrans-jeu.js?v=0.18.0";

const DERNIERES = 20; // nombre de parties montrées sur le graphique

/** ctxStats : { user, joueurId (joueur affiché), retour() } */
export async function ecranStats(ctxStats) {
  afficher(h("p", { class: "chargement" }, "Chargement…"));
  let joueurs, parties;
  try {
    joueurs = await listerJoueurs(ctxStats.user.uid);
    parties = await stockageJoueur(ctxStats.user.uid, ctxStats.joueurId).chargerParties();
  } catch (err) {
    afficher(h("p", { class: "erreur" }, messageErreur(err)), h("button", { class: "btn", onclick: ctxStats.retour }, "Retour"));
    return;
  }

  const reussies = parties.filter(estReussie).length;
  const lecons = SUJETS.flatMap((s) => s.lecons.map((l, i) => ({ sujet: s, lecon: l, num: i + 1 })));
  const maitrisees = lecons.filter(({ sujet, lecon }) => etatLecon(parties, lecon, sujet).maitrisee).length;
  const jouees = lecons.filter(({ sujet, lecon }) =>
    parties.some((p) => p.lecon === lecon.id && typesDuSujet(sujet).some((t) => t.id === p.type)));

  afficher(
    h("button", { class: "lien", onclick: ctxStats.retour }, "← Retour"),
    h("h2", {}, "Statistiques"),
    h("div", { class: "choix-joueur-stats" },
      ...joueurs.map((j) => h("button", {
        class: "puce-joueur" + (j.id === ctxStats.joueurId ? " choisi" : ""),
        onclick: () => ecranStats({ ...ctxStats, joueurId: j.id }),
      }, brut(svgAvatar(j, 32)), j.nom))),
    bourse(totalPieces(parties), true, "pièces gagnées"),
    h("div", { class: "tuiles" },
      tuile(parties.length, "parties jouées"),
      tuile(reussies, "parties réussies"),
      tuile(maitrisees, "leçons maîtrisées")),
    jouees.length
      ? SUJETS.flatMap((s) => {
        const duSujet = jouees.filter((j) => j.sujet === s);
        return duSujet.length ? [h("h3", { class: "bloc" }, s.titre),
          ...duSujet.map(({ sujet, lecon, num }) => carteStatsLecon(parties, sujet, lecon, num))] : [];
      })
      : h("p", { class: "carte centre sujet-desc" }, "Aucune partie jouée pour l'instant."),
  );
}

function tuile(valeur, label) {
  return h("div", { class: "tuile" }, h("div", { class: "tuile-valeur" }, valeur), h("div", { class: "tuile-label" }, label));
}

function carteStatsLecon(parties, sujet, lecon, num) {
  const TYPES = typesDuSujet(sujet);
  const dela = parties.filter((p) => p.lecon === lecon.id && TYPES.some((t) => t.id === p.type));
  const etat = etatLecon(parties, lecon, sujet);
  // Type montré par défaut : le dernier joué.
  let typeChoisi = dela.at(-1).type;
  const zoneGraphe = h("div");
  const onglets = h("div", { class: "onglets" });

  const tableau = h("table", { class: "tableau stats" },
    h("tr", {}, h("th", {}, "Type"), h("th", {}, "Jouées"), h("th", {}, "Réussies"), h("th", {}, "Meilleur")),
    ...TYPES.map((t, i) => {
      const pt = dela.filter((p) => p.type === t.id);
      const meilleur = pt.reduce((m, p) => Math.max(m, p.score), 0);
      return h("tr", {},
        h("td", {}, t.nom, etat.types[i].parRevision ? " ✓ (par révision)" : etat.types[i].maitrise ? " ✓" : ""),
        h("td", {}, pt.length),
        h("td", {}, pt.filter(estReussie).length),
        h("td", {}, pt.length ? `${meilleur}/${QUESTIONS_PAR_PARTIE}` : "–"));
    }));

  function majGraphe() {
    onglets.replaceChildren(...TYPES.map((t) =>
      h("button", {
        class: "onglet" + (t.id === typeChoisi ? " actif" : ""),
        disabled: !dela.some((p) => p.type === t.id),
        onclick: () => { typeChoisi = t.id; majGraphe(); },
      }, t.nom)));
    const pt = dela.filter((p) => p.type === typeChoisi).slice(-DERNIERES);
    zoneGraphe.replaceChildren(
      h("div", { class: "sujet-desc" }, `Score des ${pt.length} dernière(s) partie(s) – ${TYPES.find((t) => t.id === typeChoisi).nom}`),
      brut(grapheScores(pt)));
  }
  majGraphe();

  return h("div", { class: "carte" },
    h("div", { class: "lecon-tete" }, h("span", { class: "num" }, num), h("span", { class: "lecon-titre" }, lecon.titre),
      etat.maitrisee && h("span", { class: "badge-or" }, "Maîtrisée")),
    tableau, onglets, zoneGraphe);
}

/** Histogramme des scores (0 à 20), une barre par partie, de la plus ancienne à la plus récente. */
function grapheScores(parties) {
  const L = 320, H = 130, g = 24, d = 6, haut = 10, bas = 18;
  const hp = H - haut - bas;
  const y = (v) => haut + hp - (v / QUESTIONS_PAR_PARTIE) * hp;
  const n = Math.max(parties.length, 5);
  const pas = (L - g - d) / n;
  const larg = Math.max(4, Math.min(22, pas - 2));
  const fmt = (t) => new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

  // Repères aux seuils des étoiles : 10 (★), 15 (★★), 20 (★★★)
  const reperes = [0, 10, 15, 20].map((v) =>
    `<line x1="${g}" x2="${L - d}" y1="${y(v)}" y2="${y(v)}" stroke="#e9e4f2" stroke-width="1"/>
     <text x="${g - 4}" y="${y(v) + 3.5}" text-anchor="end" font-size="10" fill="#7b7890">${v}</text>`).join("");

  const barres = parties.map((p, i) => {
    const x = g + i * pas + (pas - larg) / 2;
    const top = y(p.score), base = y(0);
    const r = Math.min(4, (base - top) / 2, larg / 2);
    const couleur = estReussie(p) ? "#1e8a50" : "#7fcfa2";
    const forme = p.score > 0
      ? `<path d="M${x} ${base} V${top + r} Q${x} ${top} ${x + r} ${top} H${x + larg - r} Q${x + larg} ${top} ${x + larg} ${top + r} V${base} Z" fill="${couleur}"/>`
      : "";
    const titre = `${fmt(p.date)} : ${p.score}/${p.total}` + (etoiles(p.score) ? ` – ${"★".repeat(etoiles(p.score))}` : "");
    return `<g class="barre-score">${forme}
      ${estReussie(p) ? `<text x="${x + larg / 2}" y="${top - 2}" text-anchor="middle" font-size="9" fill="#c48a00">★</text>` : ""}
      <rect x="${g + i * pas}" y="${haut}" width="${pas}" height="${hp}" fill="transparent"><title>${titre}</title></rect></g>`;
  }).join("");

  const dates = parties.length
    ? `<text x="${g}" y="${H - 4}" font-size="10" fill="#7b7890">${fmt(parties[0].date)}</text>
       <text x="${L - d}" y="${H - 4}" font-size="10" fill="#7b7890" text-anchor="end">${fmt(parties.at(-1).date)}</text>`
    : "";

  return `<svg class="graphe" viewBox="0 0 ${L} ${H}" role="img" aria-label="Scores des dernières parties">${reperes}${barres}${dates}</svg>`;
}
