// Animations ludiques. Passer une ligne à false suffit pour couper une animation.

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
/** Fait défiler le score de 0 à sa valeur. */
export function defiler(el, score, total) {
  if (!active("etoiles") || !score) return;
  const debut = performance.now(), duree = 900;
  const pas = (t) => {
    const p = Math.max(0, Math.min(1, (t - debut) / duree));
    el.textContent = `${Math.round(score * p)}/${total}`;
    if (p < 1 && el.isConnected) requestAnimationFrame(pas);
  };
  el.textContent = `0/${total}`;
  requestAnimationFrame(pas);
}

/** Pluie de confettis aux couleurs de l'Italie. */
export function confettis() {
  if (!active("confettis")) return;
  const couleurs = ["#2fb36d", "#ffffff", "#ef4f4f"];
  for (let i = 0; i < 90; i++) {
    const l = alea(7, 12);
    ephemere("confetti", { left: `${alea(0, 100)}vw`, top: "-20px", width: `${l}px`, height: `${l * 1.6}px`, background: couleurs[i % 3] }, [
      { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
      { opacity: 1, offset: 0.8 },
      { transform: `translate(${alea(-90, 90)}px, 105vh) rotate3d(1, 1, ${alea(0, 1)}, ${alea(500, 1300)}deg)`, opacity: 0 },
    ], { duration: alea(1900, 3600), delay: alea(0, 900), easing: "cubic-bezier(.3, .3, .7, 1)" });
  }
}
