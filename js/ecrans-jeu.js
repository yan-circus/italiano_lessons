// Écrans du jeu : sujets, leçons, partie, résultat.

import { h, brut, afficher, modale, etoiles, dessinEtoiles, bourse, nombre } from "./ui.js?v=0.18.1";
import { AIDES, solde } from "./boutique.js?v=0.18.1";
import { VIGNETTES, vignettesObtenues } from "./album.js?v=0.18.1";
import { gains } from "./pieces.js?v=0.18.1";
import { entree, bravo, rate, flamme, defiler, confettis, verserPieces } from "./animations.js?v=0.18.1";
import { svgAvatar } from "./avatars.js?v=0.18.1";
import { creerClavier, ecranTactile } from "./clavier.js?v=0.18.1";
import { typesDuSujet, QUESTIONS_PAR_PARTIE, REUSSITES_POUR_MAITRISE, tirerQuestions, propositions, texteATrou, estJuste, normaliser } from "./jeu.js?v=0.18.1";
import { etatLecon, etatSujet, estReussie, leconsCouvertes } from "./progression.js?v=0.18.1";
import { SUJET as ARTICLES } from "./contenu/articles-possessifs.js?v=0.18.1";
import { SUJET as ADVERBES } from "./contenu/adverbes.js?v=0.18.1";
import { SUJET as PRESENT } from "./contenu/present-indicatif.js?v=0.18.1";

export const SUJETS = [ARTICLES, ADVERBES, PRESENT];

const DELAI_BONNE_REPONSE = 400; // ms

/**
 * ctx : { stockage, parties, entete() }
 *  - stockage.ajouterPartie(partie)
 *  - parties : parties déjà jouées par le joueur courant
 *  - entete() : barre du haut (joueur courant, menu) ou null
 */

// ---------- Liste des sujets ----------
export function ecranSujets(ctx) {
  afficher(
    ctx.entete?.(),
    bourse(solde(ctx), true),
    ctx.ouvrir && h("div", { class: "raccourcis" },
      h("button", { class: "btn secondaire petit", onclick: ctx.ouvrir.boutique }, "🛍️ Boutique"),
      h("button", { class: "btn secondaire petit", onclick: ctx.ouvrir.album }, "📖 Album")),
    h("h2", {}, "Choisis un sujet"),
    ...SUJETS.map((s) => {
      const e = etatSujet(ctx.parties, s);
      return h("button", { class: "carte sujet", onclick: () => ecranLecons(ctx, s) },
        h("div", { class: "sujet-titre" }, s.titre, e.maitrise && h("span", { class: "badge-or" }, "Maîtrisé !")),
        h("div", { class: "sujet-desc" }, s.description),
        h("div", { class: "barre" }, h("div", { style: `width:${(100 * e.maitrisees) / e.total}%` })),
        h("div", { class: "sujet-desc" }, `${e.maitrisees} / ${e.total} leçons maîtrisées`));
    }),
  );
  entree(".carte.sujet");
}

// ---------- Liste des leçons d'un sujet ----------
/** Dernière leçon ouverte depuis le lancement, sinon celle de la dernière partie enregistrée. */
function derniereLecon(ctx, sujet) {
  return ctx.dernieres?.[sujet.id]
    ?? ctx.parties.filter((p) => sujet.lecons.some((l) => l.id === p.lecon)).at(-1)?.lecon;
}

export function ecranLecons(ctx, sujet) {
  const derniere = derniereLecon(ctx, sujet);
  const blocs = [];
  for (const [i, l] of sujet.lecons.entries()) {
    if (!blocs.length || blocs.at(-1).nom !== l.bloc) blocs.push({ nom: l.bloc, lecons: [] });
    blocs.at(-1).lecons.push({ l, num: i + 1 });
  }
  afficher(
    ctx.entete?.(),
    h("div", { class: "barre-retour" },
      h("button", { class: "lien", onclick: () => ecranSujets(ctx) }, "← Sujets"),
      bourse(solde(ctx))),
    h("h2", {}, sujet.titre),
    ...blocs.map((b) => h("section", {},
      h("h3", { class: "bloc" }, b.nom),
      ...b.lecons.map(({ l, num }) => carteLecon(ctx, sujet, l, num, l.id === derniere)))),
  );
  document.querySelector(".lecon.derniere")?.scrollIntoView({ block: "center", behavior: "instant" });
  entree(".carte.lecon");
}

/** Leçons validées par une révision, en toutes lettres : « les leçons 1 à 4 ». "" si ce n'est pas une révision. */
function texteCouvertes(lecon, sujet) {
  const nums = leconsCouvertes(lecon, sujet).map((l) => sujet.lecons.indexOf(l) + 1);
  if (!nums.length) return "";
  if (lecon.revise === "tout") return "toutes les leçons du sujet, sauf les autres révisions";
  return `les leçons ${nums[0]} à ${nums.at(-1)}`;
}

function carteLecon(ctx, sujet, lecon, num, derniere) {
  const types = typesDuSujet(sujet);
  const e = etatLecon(ctx.parties, lecon, sujet);
  const couvertes = texteCouvertes(lecon, sujet);
  const dispo = lecon.items.length > 0;
  return h("div", { class: "carte lecon" + (e.maitrisee ? " maitrisee" : "") + (derniere ? " derniere" : "") + (dispo ? "" : " a-venir") },
    h("div", { class: "lecon-tete" },
      h("span", { class: "num" }, num),
      h("span", { class: "lecon-titre" }, lecon.titre),
      h("button", { class: "aide", "aria-label": "Aide", onclick: () => modale(lecon.titre, h("div", { html: lecon.aide }, couvertes &&
        h("p", { class: "attention" }, `✓ Maîtriser cette révision valide aussi ${couvertes}, dans le même type de jeu.`))) }, "?")),
    dispo
      ? h("div", { class: `types n${types.length}` }, ...types.map((t, i) => {
          const et = e.types[i];
          return h("button", { class: `type type-${t.id}` + (et.maitrise ? " ok" : ""), onclick: () => ecranPartie(ctx, sujet, lecon, t) },
            h("span", { class: "type-nom" }, t.nom),
            h("span", { class: "type-etat" },
              et.parRevision ? "✓ par révision" : et.maitrise ? "✓ maîtrisé" : `${et.reussites}/${REUSSITES_POUR_MAITRISE}`),
            dessinEtoiles(et.etoiles));
        }))
      : h("div", { class: "sujet-desc" }, "Bientôt disponible"));
}

// ---------- Partie ----------
/** Taille minimale (px) d'une phrase réduite : en dessous, elle passe sur deux lignes. */
const TAILLE_MINI = 17;

/** Réduit la police d'une phrase trop longue pour qu'elle tienne sur une ligne. */
function ajusterPhrase(p) {
  const hauteur = (retourALaLigne) => {
    p.style.whiteSpace = retourALaLigne ? "" : "nowrap";
    return p.offsetHeight;
  };
  let taille = parseFloat(getComputedStyle(p).fontSize);
  // Plus haute avec retour à la ligne que sans : elle prend plusieurs lignes.
  while (hauteur(false) < hauteur(true) && taille > TAILLE_MINI) {
    taille = Math.max(TAILLE_MINI, taille - 0.5);
    p.style.fontSize = `${taille}px`;
  }
}

export function ecranPartie(ctx, sujet, lecon, type) {
  (ctx.dernieres ??= {})[sujet.id] = lecon.id; // même si la partie est quittée avant la fin
  const questions = tirerQuestions(lecon);
  const total = Math.min(QUESTIONS_PAR_PARTIE, questions.length);
  let index = 0;
  let score = 0;
  let serie = 0; // bonnes réponses de suite
  let aide = null; // "pouce" ou "chance" : une seule aide par partie

  const monstre = ctx.joueur && brut(svgAvatar(ctx.joueur, 34));
  const feu = h("span", { class: "flamme", hidden: true });
  const compteur = h("span", { class: "compteur" });
  const points = h("span", { class: "points" });
  const barre = h("div", { class: "barre fine" }, h("div"));
  const zone = h("div", { class: "zone-question" });

  // Notre clavier remplace celui du téléphone pour « Mot manquant ».
  let saisieEnCours = null; // { champ, solutions, valider, repondu() } de la question affichée
  const clavier = type.id === "trou" && ecranTactile() ? creerClavier({
    sujet, lecon,
    surLettre: (c) => { if (!saisieEnCours.repondu()) saisieEnCours.champ.value += c; },
    surEffacer: () => { if (!saisieEnCours.repondu()) saisieEnCours.champ.value = saisieEnCours.champ.value.slice(0, -1); },
    surValider: () => saisieEnCours.valider(saisieEnCours.champ.value),
    lettreAttendue: () => {
      const { champ, solutions } = saisieEnCours;
      // Entre plusieurs réponses acceptées, on suit celle que le joueur est en train de taper.
      return (solutions.find((s) => s.startsWith(champ.value)) ?? solutions[0])[champ.value.length];
    },
  }) : null;

  const quitter = () => {
    if (index === 0 || confirm("Quitter la partie ? Elle ne sera pas comptée.")) ecranLecons(ctx, sujet);
  };

  afficher(
    h("div", { class: "bandeau" },
      h("button", { class: "fermer", "aria-label": "Quitter", onclick: quitter }, "✕"),
      ctx.joueur && h("span", { class: "qui-joue" }, monstre, h("span", {}, ctx.joueur.nom)),
      compteur, feu, points),
    barre,
    zone,
    clavier,
  );

  function majBandeau() {
    compteur.textContent = `${Math.min(index + 1, total)}/${total}`;
    points.textContent = `★ ${score}`;
    barre.firstChild.style.width = `${(100 * index) / total}%`;
  }

  const payer = (genre) => {
    aide = genre;
    ctx.depenser({ genre: "aide", objet: genre, prix: AIDES[genre].prix });
  };
  const boutonAide = (genre, onclick) => h("button", { class: "btn petit aide-payante", disabled: solde(ctx) < AIDES[genre].prix, onclick },
    AIDES[genre].nom, h("span", { class: "prix" }, h("span", { class: "piece" }), AIDES[genre].prix));

  function question() {
    if (clavier) clavier.hidden = false;
    monstre?.classList.remove("triste");
    majBandeau();
    const item = questions[index];
    const consigne = type.id === "complet" ? "Traduis en italien :" : "Complète :";
    const enonce = [
      item.reposee && h("p", { class: "reposee" }, "🔁 Question reposée"),
      h("p", { class: "consigne" }, consigne), h("p", { class: "fr" }, item.fr)];
    if (type.id !== "complet") enonce.push(h("p", { class: "it" }, texteATrou(item)));
    if (type.id === "indice" && item.indice) enonce.push(h("p", { class: "indice" }, `(${item.indice})`));

    const retour = h("div", { class: "retour" });
    const aides = h("div", { class: "aides" });
    let repondu = false;
    let enAttente = false; // seconde chance proposée, réponse pas encore montrée

    const valider = (tape, bouton) => {
      if (repondu || enAttente || !tape.trim()) return;
      aides.replaceChildren();
      const solutions = type.id === "complet" ? [item.complet] : item.reponses;
      const ok = solutions.some((s) => estJuste(tape, s));
      if (!ok && !aide && ctx.depenser && solde(ctx) >= AIDES.chance.prix) proposerChance(bouton);
      else conclure(ok, bouton);
    };

    /** Après une erreur, avant de montrer la bonne réponse. */
    const proposerChance = (bouton) => {
      enAttente = true;
      const champ = bouton ? null : zone.querySelector("input");
      const boutons = [...zone.querySelectorAll("button.choix, button.valider")];
      boutons.forEach((b) => (b.disabled = true));
      if (champ) champ.readOnly = true;
      (bouton ?? champ).classList.add("faux");
      rate(monstre, bouton ?? champ);
      const vider = () => { enAttente = false; retour.className = "retour"; retour.replaceChildren(); };
      const rejouer = () => {
        payer("chance");
        vider();
        monstre?.classList.remove("triste");
        boutons.forEach((b) => (b.disabled = b === bouton || b.classList.contains("grise")));
        if (champ) { champ.readOnly = false; champ.classList.remove("faux", "tremble"); champ.value = ""; champ.focus(); }
      };
      retour.className = "retour faux";
      retour.replaceChildren(
        h("div", { class: "retour-titre" }, "Raté…"),
        h("div", { class: "aides" }, boutonAide("chance", rejouer),
          h("button", { class: "btn secondaire petit", onclick: () => { vider(); conclure(false, bouton, true); } }, "Voir la réponse")));
      if (clavier) retour.scrollIntoView({ block: "nearest" });
    };

    /** Compte la réponse. dejaMontree : l'erreur a déjà été animée. */
    const conclure = (ok, bouton, dejaMontree = false) => {
      repondu = true;
      if (ok) score++;
      serie = ok ? serie + 1 : 0;
      majBandeau();
      zone.querySelectorAll("button.choix, button.valider").forEach((b) => (b.disabled = true));
      // Le champ reste actif (lecture seule) pour garder le clavier mobile ouvert ;
      // la touche Entrée y passe alors à la question suivante.
      const champ = zone.querySelector("input");
      if (champ) { champ.readOnly = true; champ.classList.add(ok ? "juste" : "faux"); }
      if (bouton) bouton.classList.add(ok ? "juste" : "faux");
      flamme(feu, serie);
      if (ok) bravo(monstre, bouton ?? champ, points);
      else if (!dejaMontree) rate(monstre, bouton ?? champ);
      // Bonne réponse : bref flash vert puis question suivante, sans clic.
      if (ok) { setTimeout(suivant, DELAI_BONNE_REPONSE); return; }
      reposer(item);
      retour.className = "retour " + (ok ? "juste" : "faux");
      retour.replaceChildren(...[
        h("div", { class: "retour-titre" }, ok ? "Bravo !" : "Raté…"),
        h("div", {}, ok ? item.complet : h("span", {}, "La bonne réponse : ", h("b", {}, item.complet))),
        !ok && item.reponses.length > 1 && h("div", { class: "aussi" }, `(ou : ${item.reponses.slice(1).join(", ")})`),
        h("button", { class: "btn large suivant", onclick: suivant }, index + 1 < total ? "Suivant" : "Voir le résultat")].filter(Boolean));
      if (!champ) retour.querySelector(".suivant").focus();
      if (clavier) retour.scrollIntoView({ block: "nearest" });
    };

    const listeChoix = () => h("div", { class: "choix-liste" },
      ...propositions(item, lecon).map((p) =>
        h("button", { class: "btn secondaire choix", onclick: (e) => valider(p, e.currentTarget) }, p)));
    let saisie;

    /** Coup de pouce : la saisie devient un choix parmi 3, ou un mauvais choix est grisé. */
    const pouce = () => {
      payer("pouce");
      aides.replaceChildren();
      if (type.id === "trou") {
        const choix = listeChoix();
        saisie.replaceWith(choix);
        if (clavier) clavier.hidden = true;
        return;
      }
      const faux = [...saisie.children].filter((b) => !item.reponses.some((r) => estJuste(b.textContent, r)));
      const b = faux[Math.floor(Math.random() * faux.length)];
      b.disabled = true;
      b.classList.add("grise");
    };

    if (type.id === "qcm" || type.id === "indice") {
      saisie = listeChoix();
    } else {
      const champ = h("input", {
        type: "text", class: "champ", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false",
        inputmode: clavier ? "none" : null, // « none » : le clavier du téléphone ne s'ouvre pas
        enterkeyhint: "done", placeholder: type.id === "trou" ? "le mot manquant" : "la phrase en italien",
        onkeydown: (e) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          if (!repondu) valider(champ.value);
          else if (zone.querySelector(".suivant")) suivant();
        },
      });
      saisie = h("div", { class: "saisie" }, champ,
        !clavier && h("button", { class: "btn valider", onclick: () => valider(champ.value) }, "OK"));
      saisieEnCours = { champ, solutions: item.reponses.map(normaliser), valider, repondu: () => repondu || enAttente };
      setTimeout(() => champ.focus(), 0);
    }

    zone.replaceChildren(h("div", { class: "carte question" }, ...enonce, saisie), aides, retour);
    zone.querySelectorAll(".fr, .it").forEach(ajusterPhrase);
    // Si l'énoncé reste trop haut, on remonte la page pour que le champ soit au-dessus du clavier.
    if (clavier) saisie.scrollIntoView({ block: "nearest" });
    if (!aide && ctx.depenser && type.id !== "complet") aides.append(boutonAide("pouce", pouce));
  }

  /** Après une erreur, la même question revient 2 questions plus loin (à la place d'une autre,
   *  la partie garde 20 questions). Sur l'avant-dernière, elle revient en dernier ; sur la dernière, non. */
  function reposer(item) {
    const pos = Math.min(index + 2, total - 1);
    if (pos <= index) return;
    questions.splice(pos, 0, { ...item, reposee: true });
    questions.length = total;
  }

  function suivant() {
    index++;
    if (index < total) question();
    else terminer();
  }

  async function terminer() {
    const partie = { lecon: lecon.id, sujet: sujet.id, type: type.id, score, total, date: Date.now() };
    ctx.parties.push(partie);
    try {
      await ctx.stockage.ajouterPartie(partie);
    } catch (err) {
      console.error(err);
      alert("La partie n'a pas pu être enregistrée : " + err.message);
    }
    ecranResultat(ctx, sujet, lecon, type, partie);
  }

  question();
}

// ---------- Résultat ----------
function ecranResultat(ctx, sujet, lecon, type, partie) {
  const n = etoiles(partie.score);
  const reussie = estReussie(partie);
  const e = etatLecon(ctx.parties, lecon, sujet).types.find((t) => t.type === type.id);
  // « partie » est la dernière de la liste : sans elle, on sait si la maîtrise vient d'être obtenue.
  const avant = etatLecon(ctx.parties.filter((p) => p !== partie), lecon, sujet).types.find((t) => t.type === type.id);
  const gros = h("div", { class: "gros-score" }, `${partie.score}/${partie.total}`);
  // Pièces gagnées : une ligne par sorte de gain, puis le total du joueur.
  const total = solde(ctx);
  const gain = gains(ctx.parties).at(-1);
  const lignes = [
    [`${partie.score} bonne${partie.score > 1 ? "s" : ""} réponse${partie.score > 1 ? "s" : ""}`, gain.reponses],
    gain.etoiles && [`${gain.nouvelles > 1 ? "Nouvelles étoiles" : "Nouvelle étoile"} ${"★".repeat(gain.nouvelles)}`, gain.etoiles],
    gain.maitrise && [`${REUSSITES_POUR_MAITRISE} parties à ${partie.total}/${partie.total}`, gain.maitrise],
  ].filter(Boolean).map(([texte, points]) => ({
    points, el: h("div", { class: "gain" }, h("span", {}, texte), h("b", {}, `+${nombre(points)}`)),
  }));
  const maBourse = bourse(total, true);
  // Vignettes de l'album gagnées avec cette partie (plusieurs si une révision vient d'être maîtrisée).
  const dejaLa = vignettesObtenues(ctx.parties.filter((p) => p !== partie), [sujet]);
  const vignettes = [...vignettesObtenues(ctx.parties, [sujet])].filter((id) => !dejaLa.has(id)).map((id) => VIGNETTES[id]);
  let message;
  if (e.maitrise) message = `Tu maîtrises « ${type.nom} » sur cette leçon !`;
  else if (reussie) message = `Leçon réussie : ${e.reussites}/${REUSSITES_POUR_MAITRISE} pour maîtriser « ${type.nom} ».`;
  else message = `Il faut 20/20 pour réussir la leçon. Réussites : ${e.reussites}/${REUSSITES_POUR_MAITRISE}.`;

  afficher(
    h("div", { class: "resultat" },
      h("h2", {}, reussie ? "Parfait !" : n ? "Bien joué !" : "Continue !"),
      h("div", { class: "grosses-etoiles" }, dessinEtoiles(n)),
      gros,
      e.maitrise && !avant.maitrise && h("div", { class: "tampon" }, "Maîtrisé !"),
      h("p", {}, message),
      e.maitrise && lecon.revise && h("p", {}, `Cela valide aussi ${texteCouvertes(lecon, sujet)}.`),
      h("div", { class: "carte gains" }, ...lignes.map((l) => l.el), maBourse),
      vignettes.length > 0 && h("button", { class: "carte nouvelle-vignette", onclick: ctx.ouvrir?.album },
        h("div", { class: "dessin" }, vignettes.slice(0, 8).map((v) => v[0]).join(" ")),
        h("div", {}, vignettes.length > 1 ? `${vignettes.length} nouvelles vignettes dans ton album !` : `Nouvelle vignette : ${vignettes[0][1]}`)),
      h("button", { class: "btn large", onclick: () => ecranPartie(ctx, sujet, lecon, type) }, "Rejouer"),
      h("button", { class: "btn secondaire large", onclick: () => ecranLecons(ctx, sujet) }, "Retour aux leçons")),
  );
  defiler(gros, partie.score, partie.total);
  verserPieces(lignes, maBourse, total - gain.total);
  if (reussie) confettis(ctx.joueur?.tenue?.confettis);
}
