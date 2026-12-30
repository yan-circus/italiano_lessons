// Petits outils pour construire l'interface sans framework.

/** Crée un élément : h("div", {class: "x", onclick: fn}, enfant1, "texte", ...) */
export function h(tag, attrs = {}, ...enfants) {
  const el = document.createElement(tag);
  for (const [cle, val] of Object.entries(attrs || {})) {
    if (val === false || val == null) continue;
    if (cle.startsWith("on")) el.addEventListener(cle.slice(2), val);
    else if (cle === "html") el.innerHTML = val;
    else el.setAttribute(cle, val === true ? "" : val);
  }
  for (const enfant of enfants.flat()) {
    if (enfant == null || enfant === false) continue;
    el.append(enfant instanceof Node ? enfant : document.createTextNode(String(enfant)));
  }
  return el;
}

/** Crée un élément à partir de code SVG/HTML. */
export function brut(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

/** Remplace le contenu de l'application par un écran. */
export function afficher(...enfants) {
  const app = document.getElementById("app");
  app.replaceChildren(...enfants.flat().filter((e) => e != null && e !== false));
  window.scrollTo(0, 0);
}

/** 12340 → « 12 340 ». */
export const nombre = (n) => n.toLocaleString("fr-FR");

/** Total de pièces du joueur. grande : bandeau mis en avant, sinon simple pastille. */
export function bourse(total, grande = false, unite = "pièces") {
  return h("div", { class: "bourse" + (grande ? " grande" : ""), "aria-label": `${nombre(total)} pièces` },
    h("span", { class: "piece" }), h("span", { class: "nombre" }, nombre(total)), grande && h("span", { class: "unite" }, unite));
}

/** Fenêtre modale simple (aide, confirmations). */
export function modale(titre, contenu) {
  const fermer = () => fond.remove();
  const fond = h("div", { class: "modale-fond", onclick: (e) => { if (e.target === fond) fermer(); } },
    h("div", { class: "modale" },
      h("div", { class: "modale-tete" },
        h("h2", {}, titre),
        h("button", { class: "fermer", "aria-label": "Fermer", onclick: fermer }, "✕")),
      h("div", { class: "modale-corps" }, contenu)));
  document.body.append(fond);
  return fermer;
}

/** Étoiles pour un score sur 20 : 20 → 3, 15+ → 2, 10+ → 1. */
export function etoiles(score) {
  if (score >= 20) return 3;
  if (score >= 15) return 2;
  if (score >= 10) return 1;
  return 0;
}

export function dessinEtoiles(n, total = 3) {
  return h("span", { class: "etoiles", "aria-label": `${n} étoile(s) sur ${total}` },
    ...Array.from({ length: total }, (_, i) => h("span", { class: i < n ? "on" : "off" }, "★")));
}
