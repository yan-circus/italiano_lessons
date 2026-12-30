// Animations ludiques. Passer une ligne à false suffit pour couper une animation.

import { MOTIFS_CONFETTIS } from "./boutique.js?v=0.18.0";
import { nombre } from "./ui.js?v=0.18.0";

export const ANIMATIONS = {
  cercles: true,    // les cercles du fond se promènent
  bulles: true,     // ils éclatent quand on les touche (hors partie)
  monstres: true,   // clignement des yeux, antennes et oreilles qui bougent
  listes: true,     // les cartes arrivent l'une après l'autre
  bravo: true,      // bonne réponse : le monstre saute, « +1 » s'envole
  rate: true,       // mauvaise réponse : tremblement et moue
  serie: true,      // flamme à partir de 5 bonnes réponses de suite
  etoiles: true,    // fin de partie : étoiles qui tombent, score qui défile
  confettis: true,  // 20/20
  pieces: true,     // fin de partie : les pièces gagnées volent vers le total
  tampon: true,     // type de jeu tout juste maîtrisé
};

const reduit = matchMedia("(prefers-reduced-motion: reduce)");
export const active = (nom) => ANIMATIONS[nom] && !reduit.matches;

/** À appeler au démarrage : classes « anim-… » pour le CSS, et bulles du fond. */
export function initAnimations() {
  const poser = () => Object.keys(ANIMATIONS).forEach((n) => document.documentElement.classList.toggle(`anim-${n}`, active(n)));
  poser();
  reduit.addEventListener("change", poser);
  document.addEventListener("pointerup", toucherFond);
}

const alea = (min, max) => min + Math.random() * (max - min);

/** Élément éphémère posé sur la page, retiré à la fin de son animation. */
function ephemere(classe, style, images, options, texte = "") {
  const el = document.createElement("div");
  el.className = `ephemere ${classe}`;
  el.setAttribute("aria-hidden", "true");
  el.textContent = texte;
  Object.assign(el.style, style);
  document.body.append(el);
  el.animate(images, { fill: "both", ...options }).onfinish = () => el.remove();
}

/** Relance une animation CSS portée par une classe. */
function relancer(el, classe) {
  el.classList.remove(classe);
  void el.getBoundingClientRect(); // oblige le navigateur à repartir de zéro
  el.classList.add(classe);
}

// ---------- Fond ----------
function toucherFond(e) {
  if (!active("bulles") || document.querySelector(".bandeau")) return;
  if (!(e.target instanceof Element) || e.target.closest("button, input, a, label, .carte, .modale-fond")) return;
  for (const bulle of [...document.querySelectorAll(".fond b")].reverse()) {
    const r = bulle.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (bulle.dataset.eclatee || Math.hypot(e.clientX - x, e.clientY - y) > r.width / 2) continue;
    bulle.dataset.eclatee = "1";
    bulle.animate([
      { transform: "scale(1)", opacity: 1 },
      { transform: "scale(1.25)", opacity: 0.8, offset: 0.05 },
      { transform: "scale(0)", opacity: 0, offset: 0.06 },
      { transform: "scale(0)", opacity: 0, offset: 0.75 },
      { transform: "scale(1)", opacity: 1 },
    ], { duration: 2800 }).onfinish = () => delete bulle.dataset.eclatee;
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * 2 * Math.PI, d = r.width * alea(0.6, 0.95), t = alea(10, 22);
      ephemere("goutte", { left: `${x}px`, top: `${y}px`, width: `${t}px`, height: `${t}px`, background: getComputedStyle(bulle).color }, [
        { transform: `translate(${Math.cos(angle) * r.width * 0.4}px, ${Math.sin(angle) * r.width * 0.4}px)`, opacity: 1 },
        { transform: `translate(${Math.cos(angle) * d}px, ${Math.sin(angle) * d + 30}px) scale(0.2)`, opacity: 0 },
      ], { duration: 650, delay: 120, easing: "ease-out" });
    }
    return;
  }
}

// ---------- Listes ----------
/** Fait arriver l'une après l'autre les cartes visibles à l'écran. */
export function entree(selecteur) {
  if (!active("listes")) return;
  [...document.querySelectorAll(selecteur)]
    .filter((c) => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; })
    .forEach((c, i) => c.animate(
      [{ opacity: 0, transform: "translateY(28px) scale(0.96)" }, { opacity: 1, transform: "none" }],
      { duration: 280, delay: i * 55, easing: "cubic-bezier(.2, 1.4, .5, 1)", fill: "backwards" }));
}

// ---------- Partie ----------
/** Bonne réponse : le monstre saute et « +1 » s'envole de la réponse vers le score. */
export function bravo(monstre, depuis, points) {
  if (!active("bravo")) return;
  if (monstre) relancer(monstre, "saute");
  const a = depuis.getBoundingClientRect(), b = points.getBoundingClientRect();
  const x = a.left + a.width / 2, y = a.top;
  ephemere("plus-un", { left: `${x}px`, top: `${y}px` }, [
    { transform: "translate(-50%, 0) scale(0.6)", opacity: 0 },
    { transform: "translate(-50%, -18px) scale(1.4)", opacity: 1, offset: 0.3 },
    { transform: `translate(calc(-50% + ${b.left + b.width / 2 - x}px), ${b.top - y}px) scale(0.8)`, opacity: 0.2 },
  ], { duration: 650, easing: "ease-in-out" }, "+1");
  relancer(points, "gonfle");
}

/** Mauvaise réponse : la réponse tremble, le monstre fait la moue jusqu'à la question suivante. */
export function rate(monstre, reponse) {
  if (!active("rate")) return;
  relancer(reponse, "tremble");
  monstre?.classList.add("triste");
}

/** Flamme de la série en cours : apparaît à 5 bonnes réponses, grandit jusqu'à 20. */
export function flamme(el, serie) {
  const visible = active("serie") && serie >= 5;
  el.hidden = !visible;
  if (!visible) return;
  el.textContent = `🔥${serie}`;
  el.style.fontSize = `${1 + (Math.min(serie, 20) - 5) * 0.035}rem`;
  relancer(el, "gonfle");
}

// ---------- Fin de partie ----------
/** Fait défiler un nombre de « de » à « a » ; texte(n) donne ce qui est affiché. */
function compter(el, de, a, duree, texte) {
  const debut = performance.now();
  const pas = (t) => {
    const p = Math.max(0, Math.min(1, (t - debut) / duree));
    el.textContent = texte(Math.round(de + (a - de) * p));
    if (p < 1 && el.isConnected) requestAnimationFrame(pas);
  };
  el.textContent = texte(de);
  requestAnimationFrame(pas);
}

/** Fait défiler le score de 0 à sa valeur. */
export function defiler(el, score, total) {
  if (active("etoiles") && score) compter(el, 0, score, 900, (n) => `${n}/${total}`);
}

/** Les lignes de gains arrivent une par une ; leurs pièces volent vers la bourse, qui se remplit. */
export function verserPieces(lignes, bourse, depart) {
  if (!active("pieces")) return;
  const affiche = bourse.querySelector(".nombre");
  affiche.textContent = nombre(depart);
  let total = depart;
  lignes.forEach(({ el, points }, i) => {
    const de = total, a = (total += points), delai = 900 + i * 900;
    el.animate([{ opacity: 0, transform: "translateX(-24px)" }, { opacity: 1, transform: "none" }],
      { duration: 250, delay: delai, easing: "ease-out", fill: "backwards" });
    setTimeout(() => {
      if (!el.isConnected || !points) return; // le joueur a déjà changé d'écran
      volDePieces(el.lastElementChild, bourse.querySelector(".piece"), Math.min(14, 4 + Math.round(points / 60)));
      setTimeout(() => { if (el.isConnected) { compter(affiche, de, a, 450, nombre); relancer(bourse.querySelector(".piece"), "gonfle"); } }, 400);
    }, delai + 200);
  });
}

function volDePieces(depuis, vers, combien) {
  const a = depuis.getBoundingClientRect(), b = vers.getBoundingClientRect();
  const x = a.left + a.width / 2, y = a.top + a.height / 2;
  const dx = b.left + b.width / 2 - x, dy = b.top + b.height / 2 - y;
  for (let i = 0; i < combien; i++) {
    const ex = alea(-60, 60), ey = alea(-70, -15);
    ephemere("piece", { left: `${x}px`, top: `${y}px` }, [
      { transform: "translate(-50%, -50%) scale(0.4)", opacity: 0 },
      { transform: `translate(calc(-50% + ${ex}px), calc(-50% + ${ey}px)) rotateY(180deg)`, opacity: 1, offset: 0.4 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotateY(540deg)`, opacity: 1 },
    ], { duration: 550, delay: i * 25, easing: "ease-in-out" });
  }
}

/** Pluie de confettis aux couleurs de l'Italie, ou du motif acheté dans la boutique. */
export function confettis(motif) {
  if (!active("confettis")) return;
  const dessin = MOTIFS_CONFETTIS[motif];
  const couleurs = ["#2fb36d", "#ffffff", "#ef4f4f"];
  for (let i = 0; i < (dessin ? 45 : 90); i++) {
    const l = alea(7, 12);
    const style = dessin ? { fontSize: `${l * 2.4}px` } : { width: `${l}px`, height: `${l * 1.6}px`, background: couleurs[i % 3] };
    ephemere(dessin ? "motif" : "confetti", { left: `${alea(0, 100)}vw`, top: "-40px", ...style }, [
      { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
      { opacity: 1, offset: 0.8 },
      { transform: `translate(${alea(-90, 90)}px, 105vh) ${dessin ? `rotate(${alea(-200, 200)}deg)` : `rotate3d(1, 1, ${alea(0, 1)}, ${alea(500, 1300)}deg)`}`, opacity: 0 },
    ], { duration: alea(1900, 3600), delay: alea(0, 900), easing: "cubic-bezier(.3, .3, .7, 1)" }, dessin);
  }
}
