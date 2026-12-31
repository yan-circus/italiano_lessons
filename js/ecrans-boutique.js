// Écrans autour des pièces : boutique, mon joueur, album, cadeaux.
// ctx : voir main.js (joueur, joueurs, parties, mouvements, depenser, modifier, offrir, retour).

import { h, brut, afficher, modale, bourse, nombre } from "./ui.js?v=0.18.1";
import { svgAvatar, AVATARS } from "./avatars.js?v=0.18.1";
import { RAYONS, ARTICLES, MOTIFS_CONFETTIS, article, solde, inventaire, porter, estPorte } from "./boutique.js?v=0.18.1";
import { svgDecor } from "./decors.js?v=0.18.1";
import { THEMES, VIGNETTES, vignettesObtenues } from "./album.js?v=0.18.1";
import { messageErreur } from "./firebase.js?v=0.18.1";
import { confettis } from "./animations.js?v=0.18.1";
import { SUJETS } from "./ecrans-jeu.js?v=0.18.1";

const prix = (n) => h("span", { class: "prix" }, h("span", { class: "piece" }), nombre(n));
const haut = (ctx, titre) => [
  h("div", { class: "barre-retour" }, h("button", { class: "lien", onclick: ctx.retour }, "← Retour"), bourse(solde(ctx))),
  h("h2", {}, titre),
];

/** Aperçu d'un article : le monstre du joueur avec l'accessoire, le décor en miniature… */
function apercu(joueur, a, taille = 72) {
  if (a.place === "decor") return h("div", { class: "apercu-decor" }, brut(svgDecor(a.id)));
  if (a.place === "confettis") return h("div", { class: "apercu-motif" }, MOTIFS_CONFETTIS[a.id]);
  if (a.place === "avatar") return brut(svgAvatar(a.id, taille));
  return brut(svgAvatar({ avatar: joueur.avatar, tenue: { [a.place]: a.id } }, taille));
}

/** Lance une action Firebase ; en cas d'erreur, la montre et renvoie false. */
async function essayer(action) {
  try { await action(); return true; } catch (err) { console.error(err); alert(messageErreur(err)); return false; }
}

// ---------- Boutique ----------
export function ecranBoutique(ctx, rayonId = RAYONS[0].id) {
  const rayon = RAYONS.find((r) => r.id === rayonId);
  const reste = solde(ctx), acquis = inventaire(ctx.mouvements);

  const carte = (a) => {
    const aMoi = acquis.has(a.id), porte = aMoi && estPorte(ctx.joueur, a);
    const acheter = async (e) => {
      if (!confirm(`Acheter « ${a.nom} » pour ${nombre(a.prix)} pièces ?`)) return;
      e.target.closest("button").disabled = true;
      if (await ctx.depenser({ genre: "achat", objet: a.id, prix: a.prix })) confettis(ctx.joueur.tenue?.confettis);
      ecranBoutique(ctx, rayonId);
    };
    const mettre = async (e) => {
      e.target.disabled = true;
      await essayer(() => ctx.modifier(porter(ctx.joueur, a.place, porte ? null : a.id)));
      ecranBoutique(ctx, rayonId);
    };
    return h("div", { class: "carte article" + (aMoi ? " acquis" : "") }, apercu(ctx.joueur, a), h("div", { class: "article-nom" }, a.nom),
      aMoi
        ? h("button", { class: "btn petit" + (porte ? " secondaire" : ""), onclick: mettre }, porte ? "Enlever" : "Utiliser")
        : h("button", { class: "btn petit achat", disabled: reste < a.prix, onclick: acheter }, prix(a.prix)));
  };

  afficher(
    ...haut(ctx, "Boutique"),
    h("div", { class: "onglets" }, ...RAYONS.map((r) =>
      h("button", { class: "onglet" + (r === rayon ? " actif" : ""), onclick: () => ecranBoutique(ctx, r.id) }, r.nom))),
    h("div", { class: "rayon" }, ...ARTICLES.filter((a) => rayon.places.includes(a.place)).map(carte)),
  );
}

// ---------- Mon joueur ----------
export function ecranMonJoueur(ctx) {
  const { joueur } = ctx;
  const acquis = inventaire(ctx.mouvements);
  // Copie de travail : rien n'est enregistré avant le bouton.
  const essai = { nom: joueur.nom, avatar: joueur.avatar, tenue: { ...joueur.tenue } };
  const nom = h("input", { class: "champ", type: "text", maxlength: "30", autocomplete: "off", value: joueur.nom });
  const portrait = h("div", { class: "portrait" });
  const choix = h("div", { class: "pile" });

  const ligne = (titre, options, actuel, choisir) => options.length > 0 && h("div", {},
    h("div", { class: "etiquette" }, titre),
    h("div", { class: "grille-avatars" }, ...options.map((o) => h("button", {
      type: "button", class: "choix-avatar" + (o.id === actuel ? " choisi" : ""), "aria-label": o.nom, title: o.nom,
      onclick: () => { choisir(o.id); dessiner(); },
    }, o.vue))));
  /** Une ligne par sorte d'objet possédé, avec « rien » en premier. */
  const places = (titre, place) => {
    const siens = ARTICLES.filter((a) => a.place === place && acquis.has(a.id));
    return ligne(titre, siens.length ? [{ id: null, nom: "Rien", vue: h("span", { class: "rien" }, "✕") },
      ...siens.map((a) => ({ id: a.id, nom: a.nom, vue: apercu(essai, a, 56) }))] : [],
    essai.tenue[place] ?? null, (id) => { essai.tenue[place] = id; });
  };

  function dessiner() {
    portrait.replaceChildren(brut(svgAvatar(essai, 130)));
    const monstres = [...AVATARS, ...ARTICLES.filter((a) => a.place === "avatar" && acquis.has(a.id))];
    choix.replaceChildren(...[
      ligne("Monstre", monstres.map((m) => ({ id: m.id, nom: m.nom, vue: brut(svgAvatar(m.id, 56)) })), essai.avatar, (id) => { essai.avatar = id; }),
      places("Sur la tête", "tete"), places("Lunettes et masques", "yeux"), places("Autour du cou", "cou"),
      places("Décor", "decor"), places("Confettis", "confettis")].filter(Boolean));
  }
  dessiner();

  const enregistrer = async (e) => {
    e.preventDefault();
    essai.nom = nom.value.trim();
    if (!essai.nom) { nom.focus(); return; }
    bouton.disabled = true;
    if (await essayer(() => ctx.modifier(essai))) ctx.retour();
    else bouton.disabled = false;
  };
  const bouton = h("button", { class: "btn large", type: "submit" }, "Enregistrer");
  afficher(
    ...haut(ctx, "Mon joueur"),
    h("form", { class: "carte formulaire", onsubmit: enregistrer }, portrait,
      h("label", { class: "etiquette" }, "Nom", nom), choix, bouton,
      h("button", { class: "btn secondaire large", type: "button", onclick: () => ecranBoutique(ctx) }, "🛍️ Aller à la boutique")),
  );
}

// ---------- Album ----------
export function ecranAlbum(ctx) {
  const obtenues = vignettesObtenues(ctx.parties, SUJETS);
  const vignette = (s, l, i) => {
    const [dessin, nom, texte] = VIGNETTES[l.id];
    const classe = "vignette" + (l.revise ? " doree" : "");
    if (!obtenues.has(l.id)) return h("div", { class: classe + " cachee" }, h("span", { class: "dessin" }, "?"), h("span", { class: "vignette-nom" }, `Leçon ${i + 1}`));
    return h("button", {
      class: classe,
      onclick: () => modale(nom, h("div", { class: "centre" }, h("div", { class: "dessin geant" }, dessin), h("p", {}, texte),
        h("p", { class: "sujet-desc" }, `${s.titre} · leçon ${i + 1}`))),
    }, h("span", { class: "dessin" }, dessin), h("span", { class: "vignette-nom" }, nom));
  };
  afficher(
    ...haut(ctx, "Album d'Italie"),
    h("p", { class: "sujet-desc" }, `${obtenues.size} / ${Object.keys(VIGNETTES).length} vignettes. Maîtrise une leçon pour gagner la sienne ; celles des révisions sont dorées.`),
    ...SUJETS.map((s) => h("section", {},
      h("h3", { class: "bloc" }, `${THEMES[s.id]} `, h("span", { class: "sujet-desc" }, `(${s.titre})`)),
      h("div", { class: "album" }, ...s.lecons.map((l, i) => VIGNETTES[l.id] && vignette(s, l, i)).filter(Boolean)))),
  );
}

// ---------- Cadeaux ----------
const libelle = (m) => (m.pieces ? `${nombre(m.pieces)} pièces` : `« ${article(m.objet)?.nom ?? m.objet} »`);

export function ecranCadeaux(ctx) {
  const autres = ctx.joueurs.filter((j) => j.id !== ctx.joueur.id);
  const siens = ARTICLES.filter((a) => inventaire(ctx.mouvements).has(a.id));
  const reste = solde(ctx);
  const corps = h("div");

  const donner = async (a, quoi) => {
    if (!confirm(`Offrir ${libelle(quoi)} à ${a.nom} ?` + (quoi.objet ? "\nTu ne l'auras plus." : ""))) return;
    corps.querySelectorAll("button").forEach((b) => (b.disabled = true));
    if (await essayer(() => ctx.offrir(a, quoi))) {
      confettis(ctx.joueur.tenue?.confettis);
      ecranCadeaux(ctx);
    } else choisir(a);
  };

  /** Étape 2 : quoi offrir à ce joueur. */
  async function choisir(a) {
    corps.replaceChildren(h("p", { class: "sujet-desc" }, "Chargement…"));
    let deja;
    if (!await essayer(async () => { deja = inventaire(await ctx.mouvementsDe(a)); })) return etapeJoueur();
    corps.replaceChildren(
      h("button", { class: "lien", onclick: etapeJoueur }, "← Autre joueur"),
      h("div", { class: "etiquette" }, `Des pièces pour ${a.nom}`),
      h("div", { class: "montants" }, ...[100, 500, 1000, 5000].map((n) =>
        h("button", { class: "btn petit achat", disabled: reste < n, onclick: () => donner(a, { pieces: n }) }, prix(n)))),
      h("div", { class: "etiquette" }, "Ou un de tes objets"),
      siens.length
        ? h("div", { class: "rayon" }, ...siens.map((x) => h("button", { class: "carte article", disabled: deja.has(x.id), onclick: () => donner(a, { objet: x.id }) },
          apercu(ctx.joueur, x), h("div", { class: "article-nom" }, x.nom), deja.has(x.id) && h("div", { class: "sujet-desc" }, "Déjà à lui ou elle"))))
        : h("p", { class: "sujet-desc" }, "Tu n'as pas encore d'objet : il y en a à la boutique."));
  }

  function etapeJoueur() {
    corps.replaceChildren(autres.length
      ? h("div", {}, h("div", { class: "etiquette" }, "À qui ?"),
        h("div", { class: "grille-joueurs" }, ...autres.map((j) => h("button", { class: "carte joueur", onclick: () => choisir(j) },
          brut(svgAvatar(j, 64)), h("span", { class: "joueur-nom" }, j.nom)))))
      : h("p", { class: "sujet-desc" }, "Il faut au moins deux joueurs pour s'offrir des cadeaux."));
  }
  etapeJoueur();

  const historique = ctx.mouvements.filter((m) => m.genre === "don" || m.genre === "recu").reverse();
  afficher(
    ...haut(ctx, "Cadeaux"),
    h("div", { class: "carte" }, corps),
    h("h3", { class: "bloc" }, "Historique"),
    historique.length
      ? h("div", { class: "carte" }, ...historique.map((m) => h("div", { class: "ligne-cadeau" },
        h("span", {}, m.genre === "don" ? `🎁 Offert à ${m.aNom} : ${libelle(m)}` : `💝 Reçu de ${m.deNom} : ${libelle(m)}`),
        h("span", { class: "sujet-desc" }, new Date(m.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })))))
      : h("p", { class: "sujet-desc" }, "Aucun cadeau pour l'instant."),
  );
}

/** À l'ouverture : montre les cadeaux reçus depuis la dernière fois. */
export function annoncerCadeaux(ctx) {
  const nouveaux = ctx.mouvements.filter((m) => m.genre === "recu" && m.date > (ctx.joueur.cadeauxVus ?? 0));
  if (!nouveaux.length) return;
  modale("Un cadeau pour toi !", h("div", { class: "centre" }, h("div", { class: "dessin geant" }, "🎁"),
    ...nouveaux.map((m) => h("p", {}, h("b", {}, m.deNom), ` t'a offert ${libelle(m)} !`))));
  confettis(ctx.joueur.tenue?.confettis);
  ctx.modifier({ cadeauxVus: nouveaux.at(-1).date }).catch(console.error); // au pire, l'annonce reviendra
}
