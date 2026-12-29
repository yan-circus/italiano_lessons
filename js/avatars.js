// Petits monstres ludiques dessinés en SVG.

const CORPS = {
  rond: "M50 14 C76 14 88 34 88 58 C88 80 72 92 50 92 C28 92 12 80 12 58 C12 34 24 14 50 14 Z",
  goutte: "M50 8 C66 26 88 42 88 62 C88 82 72 94 50 94 C28 94 12 82 12 62 C12 42 34 26 50 8 Z",
  carre: "M22 18 H78 Q88 18 88 28 V80 Q88 92 76 92 H24 Q12 92 12 80 V28 Q12 18 22 18 Z",
  poire: "M50 12 C66 12 72 26 72 38 C84 46 90 60 88 72 C86 86 70 94 50 94 C30 94 14 86 12 72 C10 60 16 46 28 38 C28 26 34 12 50 12 Z",
};

const MONSTRES = [
  { id: "pepo",   nom: "Pepo",   corps: "rond",   couleur: "#2fb36d", yeux: 2, tete: "antennes", bouche: "sourire", taches: true },
  { id: "rosa",   nom: "Rosa",   corps: "goutte", couleur: "#ef6f8f", yeux: 1, tete: "aucune",   bouche: "langue",  taches: false },
  { id: "bruno",  nom: "Bruno",  corps: "carre",  couleur: "#8e6ce8", yeux: 3, tete: "cornes",   bouche: "dents",   taches: false },
  { id: "luna",   nom: "Luna",   corps: "poire",  couleur: "#4a90e2", yeux: 2, tete: "oreilles", bouche: "o",       taches: true },
  { id: "gigi",   nom: "Gigi",   corps: "rond",   couleur: "#ffb02e", yeux: 1, tete: "cornes",   bouche: "dents",   taches: false },
  { id: "tito",   nom: "Tito",   corps: "carre",  couleur: "#26b5b0", yeux: 2, tete: "antennes", bouche: "langue",  taches: true },
  { id: "nina",   nom: "Nina",   corps: "goutte", couleur: "#b5d43b", yeux: 3, tete: "aucune",   bouche: "sourire", taches: false },
  { id: "zeno",   nom: "Zeno",   corps: "poire",  couleur: "#ef4f4f", yeux: 2, tete: "cornes",   bouche: "o",       taches: false },
  { id: "mimi",   nom: "Mimi",   corps: "rond",   couleur: "#c77dde", yeux: 2, tete: "oreilles", bouche: "langue",  taches: false },
  { id: "ugo",    nom: "Ugo",    corps: "carre",  couleur: "#9aa3b5", yeux: 1, tete: "antennes", bouche: "sourire", taches: true },
];

function oeil(x, y, r) {
  return `<g class="oeil"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#2d2a40" stroke-width="2.5"/>
    <circle cx="${x + r * 0.2}" cy="${y + r * 0.15}" r="${r * 0.48}" fill="#2d2a40"/>
    <circle cx="${x + r * 0.38}" cy="${y - r * 0.12}" r="${r * 0.17}" fill="#fff"/></g>`;
}

function dessinTete(type, c) {
  const trait = `stroke="#2d2a40" stroke-width="2.5"`;
  switch (type) {
    case "antennes":
      return `<g class="remue gauche"><path d="M38 20 Q30 6 24 4" fill="none" ${trait} stroke-linecap="round"/>
        <circle cx="24" cy="5" r="5" fill="#ffc93c" ${trait}/></g>
        <g class="remue droite"><path d="M62 20 Q70 6 76 4" fill="none" ${trait} stroke-linecap="round"/>
        <circle cx="76" cy="5" r="5" fill="#ffc93c" ${trait}/></g>`;
    case "cornes":
      return `<path d="M30 24 L24 4 L42 18 Z" fill="#fff4d6" ${trait} stroke-linejoin="round"/>
        <path d="M70 24 L76 4 L58 18 Z" fill="#fff4d6" ${trait} stroke-linejoin="round"/>`;
    case "oreilles":
      return `<ellipse class="remue gauche" cx="20" cy="30" rx="10" ry="14" fill="${c}" ${trait}/>
        <ellipse class="remue droite" cx="80" cy="30" rx="10" ry="14" fill="${c}" ${trait}/>`;
    default:
      return "";
  }
}

function dessinBouche(type) {
  const trait = `stroke="#2d2a40" stroke-width="2.5" stroke-linecap="round"`;
  switch (type) {
    case "langue":
      return `<path d="M36 68 Q50 80 64 68" fill="#5a2236" ${trait}/>
        <path d="M44 73 Q50 84 56 73" fill="#ff8aa6"/>`;
    case "dents":
      return `<path d="M34 66 Q50 82 66 66 Z" fill="#5a2236" ${trait} stroke-linejoin="round"/>
        <path d="M40 67 L43 73 L46 67.5 Z M54 67.5 L57 73 L60 67 Z" fill="#fff"/>`;
    case "o":
      return `<ellipse cx="50" cy="71" rx="7" ry="8" fill="#5a2236" ${trait}/>`;
    default:
      return `<path d="M36 67 Q50 79 64 67" fill="none" ${trait}/>`;
  }
}

function dessinYeux(n) {
  if (n === 1) return oeil(50, 44, 13);
  if (n === 3) return oeil(32, 46, 8) + oeil(50, 38, 9) + oeil(68, 46, 8);
  return oeil(37, 44, 10) + oeil(63, 44, 10);
}

/** Code SVG d'un avatar à partir de son identifiant. */
export function svgAvatar(id, taille = 64) {
  const m = MONSTRES.find((x) => x.id === id) || MONSTRES[0];
  const taches = m.taches
    ? `<circle cx="26" cy="74" r="4" fill="#fff" opacity="0.35"/><circle cx="74" cy="78" r="5" fill="#fff" opacity="0.35"/><circle cx="68" cy="24" r="3" fill="#fff" opacity="0.35"/>`
    : "";
  return `<svg class="avatar" viewBox="0 0 100 100" width="${taille}" height="${taille}" style="--decalage:-${MONSTRES.indexOf(m) * 0.7}s" role="img" aria-label="${m.nom}">
    ${dessinTete(m.tete, m.couleur)}
    <path d="${CORPS[m.corps]}" fill="${m.couleur}" stroke="#2d2a40" stroke-width="2.5"/>
    ${taches}
    <ellipse cx="30" cy="60" rx="6" ry="3.5" fill="#ff8aa6" opacity="0.6"/>
    <ellipse cx="70" cy="60" rx="6" ry="3.5" fill="#ff8aa6" opacity="0.6"/>
    ${dessinYeux(m.yeux)}
    <g class="bouche">${dessinBouche(m.bouche)}</g>
    <path class="moue" d="M38 76 Q50 64 62 76" fill="none" stroke="#2d2a40" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

export const AVATARS = MONSTRES.map((m) => ({ id: m.id, nom: m.nom }));
