// Petits monstres ludiques dessinés en SVG.

const CORPS = {
  rond: "M50 14 C76 14 88 34 88 58 C88 80 72 92 50 92 C28 92 12 80 12 58 C12 34 24 14 50 14 Z",
  goutte: "M50 8 C66 26 88 42 88 62 C88 82 72 94 50 94 C28 94 12 82 12 62 C12 42 34 26 50 8 Z",
  carre: "M22 18 H78 Q88 18 88 28 V80 Q88 92 76 92 H24 Q12 92 12 80 V28 Q12 18 22 18 Z",
  poire: "M50 12 C66 12 72 26 72 38 C84 46 90 60 88 72 C86 86 70 94 50 94 C30 94 14 86 12 72 C10 60 16 46 28 38 C28 26 34 12 50 12 Z",
  fantome: "M50 10 C76 10 86 32 86 56 V94 L74 86 L62 96 L50 86 L38 96 L26 86 L14 94 V56 C14 32 24 10 50 10 Z",
  boule: "M50 10 C74 10 88 28 88 50 C88 66 82 76 76 80 Q69 90 62 82 Q56 91 49 83 Q42 91 36 82 Q28 88 23 79 C15 72 12 62 12 50 C12 28 26 10 50 10 Z",
  volcan: "M28 16 H72 C78 40 90 66 94 92 H6 C10 66 22 40 28 16 Z",
  etoile: "M50 6 L65 27 L92 32 L78 55 L82 84 L50 79 L18 84 L22 55 L8 32 L35 27 Z",
};
// Haut du corps, pour poser les chapeaux.
const HAUT = { rond: 14, goutte: 8, carre: 18, poire: 12, fantome: 10, boule: 10, volcan: 14, etoile: 12 };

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
  // À acheter dans la boutique (js/boutique.js). derriere / devant : dessins autour du corps.
  { id: "fantasmino", nom: "Fantasmino", prix: 3000, corps: "fantome", couleur: "#eef0fb", yeux: 2, tete: "aucune", bouche: "o", taches: false },
  { id: "pizzetta", nom: "Pizzetta", prix: 4000, corps: "rond", couleur: "#ffd76e", yeux: 2, tete: "aucune", bouche: "sourire", taches: false,
    devant: `<path d="M50 18 C74 18 84 37 84 58 C84 77 70 88 50 88 C30 88 16 77 16 58 C16 37 26 18 50 18 Z" fill="none" stroke="#dc9a45" stroke-width="7"/>
      <circle cx="50" cy="27" r="5.5" fill="#e2583e"/><circle cx="25" cy="69" r="5" fill="#e2583e"/><circle cx="74" cy="71" r="5.5" fill="#e2583e"/>
      <ellipse cx="66" cy="28" rx="5" ry="2.6" fill="#3f9b5c" transform="rotate(35 66 28)"/><ellipse cx="35" cy="82" rx="5" ry="2.6" fill="#3f9b5c" transform="rotate(20 35 82)"/>` },
  { id: "gelatino", nom: "Gelatino", prix: 6000, corps: "boule", couleur: "#ffb3cb", yeux: 2, tete: "aucune", bouche: "langue", taches: true,
    derriere: `<path d="M24 76 L50 108 L76 76 Z" fill="#eab36b" stroke="#2d2a40" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 88 L60 96 M66 88 L42 97" stroke="#b97f3c" stroke-width="2"/>` },
  { id: "vulcano", nom: "Vulcano", prix: 8000, corps: "volcan", couleur: "#a98274", yeux: 2, tete: "aucune", bouche: "dents", taches: false,
    derriere: `<circle cx="42" cy="6" r="6" fill="#d9d4e0"/><circle cx="55" cy="0" r="8" fill="#e6e2ec"/>`,
    devant: `<path d="M28 16 H72 L74 27 Q68 21 65 30 Q60 22 54 27 Q50 34 45 26 Q38 22 35 31 Q31 22 26 26 Z" fill="#ff7043" stroke="#2d2a40" stroke-width="2" stroke-linejoin="round"/>` },
  { id: "draghetto", nom: "Draghetto", prix: 8000, corps: "rond", couleur: "#6f6fe0", yeux: 2, tete: "cornes", bouche: "dents", taches: false,
    derriere: `<path d="M14 50 L-8 32 L-4 50 L-12 60 L16 70 Z M86 50 L108 32 L104 50 L112 60 L84 70 Z" fill="#b9b9f5" stroke="#2d2a40" stroke-width="2.5" stroke-linejoin="round"/>`,
    devant: `<ellipse cx="50" cy="76" rx="22" ry="13" fill="#c9c9fa"/>` },
  { id: "stellina", nom: "Stellina", prix: 10000, corps: "etoile", couleur: "#ffd24a", yeux: 2, tete: "aucune", bouche: "sourire", taches: false },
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

const YEUX = { 1: [[50, 44, 13]], 2: [[37, 44, 10], [63, 44, 10]], 3: [[32, 46, 8], [50, 38, 9], [68, 46, 8]] };

// ---------- Accessoires (js/boutique.js) ----------
const TRAIT = `stroke="#2d2a40" stroke-width="2.5" stroke-linejoin="round"`;
// Chapeaux : (0, 0) est le milieu du bord, posé sur le front.
const CHAPEAUX = {
  bonnet: `<path d="M-24 0 Q-24 -28 0 -28 Q24 -28 24 0 Z" fill="#ef4f4f" ${TRAIT}/><rect x="-27" y="-6" width="54" height="10" rx="5" fill="#fff" ${TRAIT}/><circle cy="-30" r="6" fill="#fff" ${TRAIT}/>`,
  casquette: `<path d="M-23 0 Q-23 -25 0 -25 Q23 -25 23 0 Z" fill="#4a90e2" ${TRAIT}/><path d="M-2 0 Q24 -9 44 4 Q22 7 -2 4 Z" fill="#2f6fbd" ${TRAIT}/><circle cy="-25" r="2.5" fill="#fff" ${TRAIT}/>`,
  toque: `<path d="M-19 -8 C-38 -16 -28 -36 -14 -31 C-9 -42 9 -42 14 -31 C28 -36 38 -16 19 -8 Z" fill="#fff" ${TRAIT}/><rect x="-19" y="-10" width="38" height="12" rx="2" fill="#fff" ${TRAIT}/>`,
  canotier: `<rect x="-19" y="-19" width="38" height="19" rx="3" fill="#ffe3a0" ${TRAIT}/><rect x="-18" y="-9" width="36" height="7" fill="#ef4f4f"/><ellipse cy="0" rx="36" ry="5.5" fill="#ffe3a0" ${TRAIT}/>`,
  laurier: [-1, 1].map((c) => [0, 1, 2, 3].map((i) => { const x = c * (29 - i * 8), y = -2 - i * 5.5; return `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#4caf6d" stroke="#2d2a40" stroke-width="1.8" transform="rotate(${c * (62 - i * 12)} ${x} ${y})"/>`; }).join("")).join(""),
  couronne: `<path d="M-23 0 L-28 -23 L-12 -11 L0 -28 L12 -11 L28 -23 L23 0 Z" fill="#ffc93c" ${TRAIT}/><circle cy="-7" r="3.5" fill="#ef4f4f"/><circle cx="-13" cy="-5" r="2.5" fill="#4a90e2"/><circle cx="13" cy="-5" r="2.5" fill="#4a90e2"/>`,
};
const monture = (yeux, couleur, verre) => yeux.slice(1).map(([x, y, r], i) => {
  const [xa, ya, ra] = yeux[i];
  return `<path d="M${xa + ra + 2} ${ya} L${x - r - 2} ${y}" stroke="${couleur}" stroke-width="3"/>`;
}).join("") + yeux.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${verre}" stroke="${couleur}" stroke-width="3"/>`).join("");
const LUNETTES = {
  rondes: (yeux) => monture(yeux, "#c48a00", "rgba(255,255,255,.12)"),
  soleil: (yeux) => monture(yeux, "#2d2a40", "#3b3757") + yeux.map(([x, y, r]) => `<path d="M${x - r * 0.5} ${y + r * 0.1} L${x + r * 0.1} ${y - r * 0.5}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`).join(""),
};
// Le masque se met derrière les yeux.
const MASQUE = `<path d="M12 40 Q32 20 50 32 Q68 20 88 40 Q84 63 63 59 Q50 51 37 59 Q16 63 12 40 Z" fill="#8e3b8a" stroke="#ffc93c" stroke-width="3" stroke-linejoin="round"/><path d="M50 32 V22" stroke="#ffc93c" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="21" r="3.5" fill="#ffc93c"/>`;
const COUS = {
  echarpe: `<path d="M20 82 Q50 100 80 82" fill="none" stroke="#2d2a40" stroke-width="13" stroke-linecap="round"/><path d="M62 88 L68 108" stroke="#2d2a40" stroke-width="13"/><path d="M62 88 L67.5 106" stroke="#2fb36d" stroke-width="8.5"/><path d="M20 82 Q50 100 80 82" fill="none" stroke="#2fb36d" stroke-width="8.5" stroke-linecap="round"/><path d="M35 89.5 L37 84 M50 95 V87 M65 89.5 L63 84" stroke="#fff" stroke-width="3"/>`,
  noeud: `<path d="M50 90 L32 80 V100 Z M50 90 L68 80 V100 Z" fill="#ef4f4f" ${TRAIT}/><circle cx="50" cy="90" r="4.5" fill="#ef4f4f" ${TRAIT}/>`,
  medaille: `<path d="M30 80 L50 92 L70 80" fill="none" stroke="#2d2a40" stroke-width="7" stroke-linejoin="round"/><path d="M30 80 L50 92" stroke="#2fb36d" stroke-width="4"/><path d="M50 92 L70 80" stroke="#ef4f4f" stroke-width="4"/><circle cx="50" cy="96" r="8.5" fill="#ffc93c" ${TRAIT}/><path d="M50 91 l1.6 3.3 3.6 .5 -2.6 2.5 .6 3.6 -3.2 -1.7 -3.2 1.7 .6 -3.6 -2.6 -2.5 3.6 -.5 z" fill="#fff"/>`,
};

/** Code SVG d'un monstre, à partir de son identifiant ou d'un joueur { avatar, tenue } avec ses accessoires. */
export function svgAvatar(qui, taille = 64) {
  const { avatar: id, tenue = {} } = typeof qui === "string" ? { avatar: qui } : qui;
  const m = MONSTRES.find((x) => x.id === id) || MONSTRES[0];
  const taches = m.taches
    ? `<circle cx="26" cy="74" r="4" fill="#fff" opacity="0.35"/><circle cx="74" cy="78" r="5" fill="#fff" opacity="0.35"/><circle cx="68" cy="24" r="3" fill="#fff" opacity="0.35"/>`
    : "";
  return `<svg class="avatar" viewBox="0 0 100 100" width="${taille}" height="${taille}" style="--decalage:-${MONSTRES.indexOf(m) * 0.7}s" role="img" aria-label="${m.nom}">
    ${m.derriere ?? ""}${dessinTete(m.tete, m.couleur)}
    <path d="${CORPS[m.corps]}" fill="${m.couleur}" stroke="#2d2a40" stroke-width="2.5"/>
    ${m.devant ?? ""}${taches}
    <ellipse cx="30" cy="60" rx="6" ry="3.5" fill="#ff8aa6" opacity="0.6"/>
    <ellipse cx="70" cy="60" rx="6" ry="3.5" fill="#ff8aa6" opacity="0.6"/>
    ${tenue.yeux === "masque" ? MASQUE : ""}
    ${YEUX[m.yeux].map((o) => oeil(...o)).join("")}
    ${LUNETTES[tenue.yeux]?.(YEUX[m.yeux]) ?? ""}
    <g class="bouche">${dessinBouche(m.bouche)}</g>
    <path class="moue" d="M38 76 Q50 64 62 76" fill="none" stroke="#2d2a40" stroke-width="2.5" stroke-linecap="round"/>
    ${COUS[tenue.cou] ?? ""}
    ${CHAPEAUX[tenue.tete] ? `<g transform="translate(50 ${HAUT[m.corps] + 12})">${CHAPEAUX[tenue.tete]}</g>` : ""}
  </svg>`;
}

export const MONSTRES_A_VENDRE = MONSTRES.filter((m) => m.prix);
/** Monstres gratuits. */
export const AVATARS = MONSTRES.filter((m) => !m.prix).map((m) => ({ id: m.id, nom: m.nom }));
