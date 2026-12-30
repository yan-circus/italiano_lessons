// Décors de fond (achetés dans la boutique). Clairs, pour que le texte reste lisible par-dessus.
// ciel : couleur du haut, reprise par les barres fixes. Classes animées : derive, fume, scintille, rayonne.

const maison = (x, y, l, couleur, toit = "#e3a48f") => `<path d="M${x - 3} ${y} L${x + l / 2} ${y - 22} L${x + l + 3} ${y} Z" fill="${toit}"/>
  <rect x="${x}" y="${y}" width="${l}" height="${660 - y}" fill="${couleur}"/>
  ${[0, 1, 2].map((r) => [0.2, 0.6].map((c) => (y + 14 + r * 34 < 640 ? `<rect x="${x + l * c}" y="${y + 14 + r * 34}" width="${l * 0.2}" height="18" rx="4" fill="#fff" opacity=".75"/>` : "")).join("")).join("")}`;
const etoile = (x, y, r, i) => `<path class="scintille" style="animation-delay:-${i * 0.7}s" d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z" fill="#ffd75e"/>`;
const cypres = (x, y, t) => `<ellipse cx="${x}" cy="${y}" rx="${t * 0.22}" ry="${t}" fill="#b3a8de"/>`;

const DECORS = {
  spiaggia: { ciel: "#e9f6fc", dessin: `
    <circle class="rayonne" cx="320" cy="130" r="46" fill="#ffe08a"/>
    <rect y="540" width="400" height="140" fill="#bfe6ee"/>
    <g class="derive"><path d="M-80 560 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <path d="M210 540 l50 0 l-10 16 h-32 z" fill="#f2b3a5"/><path d="M234 538 v-52 l34 46 z" fill="#fff"/></g>
    <path d="M0 640 Q120 610 240 640 T400 630 V800 H0 Z" fill="#fbe9c0"/>
    <path d="M90 760 L112 640" stroke="#c9a27a" stroke-width="6" stroke-linecap="round"/>
    <path d="M44 652 Q104 570 178 676 Z" fill="#f5a59a"/><path d="M84 622 Q104 590 136 646 Z" fill="#fff"/>` },
  venezia: { ciel: "#fdf0e4", dessin: `
    <rect x="286" y="420" width="34" height="240" fill="#ecc0a8"/><path d="M280 420 L303 360 L326 420 Z" fill="#a9d1bd"/>
    ${maison(-10, 560, 70, "#f6d3b8")}${maison(60, 520, 62, "#f3bfae")}${maison(122, 570, 74, "#f8e0b0")}${maison(196, 535, 64, "#e8c7d8")}${maison(330, 550, 80, "#f6d3b8")}
    <rect y="655" width="400" height="145" fill="#cde8ee"/>
    <path d="M20 700 h50 M150 740 h70 M300 700 h60 M60 775 h40 M260 780 h60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <g class="derive"><path d="M120 706 Q130 738 160 738 H240 Q272 738 284 700 Q262 722 240 722 H165 Q138 722 120 706 Z" fill="#6d6580"/>
      <circle cx="232" cy="676" r="8" fill="#f5cdb0"/><path d="M224 686 h16 l4 36 h-24 z" fill="#fff"/><path d="M223 696 h18 M222 708 h20" stroke="#ef8f8f" stroke-width="4"/><path d="M250 660 L214 752" stroke="#b08d6e" stroke-width="4"/></g>` },
  vesuvio: { ciel: "#fdeee6", dessin: `
    ${[[200, 400, 22], [214, 360, 30], [236, 312, 38]].map(([x, y, r], i) => `<circle class="fume" style="animation-delay:-${i * 2}s" cx="${x}" cy="${y}" r="${r}" fill="#efe3e6"/>`).join("")}
    <path d="M-20 640 Q110 600 172 440 H228 Q290 600 420 640 Z" fill="#d9c3cf"/><path d="M172 440 H228 L236 470 Q220 456 212 486 Q200 460 188 480 Q176 456 164 470 Z" fill="#f49c86"/>
    <rect y="635" width="400" height="165" fill="#cfe3f3"/>
    ${[[30, 612, 30], [66, 600, 26], [300, 604, 30], [336, 614, 34]].map(([x, y, l], i) => `<rect x="${x}" y="${y}" width="${l}" height="${640 - y}" fill="${["#f8e0b0", "#f3bfae", "#f6d3b8", "#fff"][i]}"/>`).join("")}
    <g class="derive"><path d="M80 700 h70 l-14 20 h-44 z" fill="#8fb4d6"/><path d="M112 696 v-56 l36 50 z" fill="#fff"/></g>
    <path d="M230 720 h60 M40 765 h70 M300 770 h50" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
  notte: { ciel: "#ece8fc", dessin: `
    <circle cx="310" cy="140" r="44" fill="#fff3c4"/><circle cx="328" cy="128" r="38" fill="#ece8fc"/>
    ${[[60, 90, 11], [150, 180, 8], [230, 70, 9], [40, 290, 8], [345, 290, 10], [200, 330, 7], [110, 420, 9], [290, 440, 8], [370, 60, 7]].map((e, i) => etoile(...e, i)).join("")}
    <path d="M0 620 Q100 540 210 610 T400 580 V800 H0 Z" fill="#d6cef2"/><path d="M0 700 Q130 630 260 690 T400 670 V800 H0 Z" fill="#c8bdea"/>
    ${cypres(70, 620, 52)}${cypres(100, 632, 42)}${cypres(320, 610, 56)}
    <rect x="190" y="600" width="58" height="44" fill="#f6ecd6"/><path d="M182 602 L219 572 L256 602 Z" fill="#c99bb0"/><rect x="200" y="612" width="14" height="14" fill="#ffd75e"/><rect x="224" y="612" width="14" height="14" fill="#ffd75e"/>` },
};

export const svgDecor = (id) =>
  `<svg class="decor" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect y="-2000" width="400" height="2800" fill="${DECORS[id].ciel}"/><rect x="-2000" y="-2000" width="4400" height="2000" fill="${DECORS[id].ciel}"/>${DECORS[id].dessin}</svg>`;

/** Installe un décor derrière tous les écrans (sans id : les cercles habituels). */
export function appliquerDecor(id) {
  const fond = document.querySelector(".fond");
  if (!fond) return;
  fond.querySelector(".decor")?.remove();
  const connu = Boolean(DECORS[id]);
  fond.classList.toggle("avec-decor", connu);
  if (connu) {
    fond.insertAdjacentHTML("beforeend", svgDecor(id));
    document.body.style.setProperty("--fond", DECORS[id].ciel);
  } else document.body.style.removeProperty("--fond");
}
