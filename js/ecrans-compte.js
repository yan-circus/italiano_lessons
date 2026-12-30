// Écrans du compte : accueil, connexion, création de compte, choix et ajout de joueur.

import { h, brut, afficher } from "./ui.js?v=0.18.0";
import { svgAvatar, AVATARS } from "./avatars.js?v=0.18.0";
import {
  creerCompte, connecter, deconnecter, reinitialiserMotDePasse, messageErreur,
  ajouterJoueur, verifierMotDePasse,
} from "./firebase.js?v=0.18.0";

const avatar = (id, taille) => brut(svgAvatar(id, taille));

// ---------- Accueil (non connecté) ----------
export function ecranAccueil() {
  afficher(
    h("div", { class: "accueil" },
      h("h1", { class: "titre" }, h("span", {}, "Italiano "), h("span", {}, "Lessons")),
      h("div", { class: "drapeau" }, h("i"), h("i"), h("i")),
      brut(svgAvatar("pepo", 150).replace('class="avatar"', 'class="avatar mascotte"')),
      h("p", { class: "sous-titre" }, "La grammaire italienne en t'amusant !"),
      h("div", { class: "pile" },
        h("button", { class: "btn large", onclick: ecranConnexion }, "Se connecter"),
        h("button", { class: "btn secondaire large", onclick: ecranCreation }, "Créer un compte")),
    ),
  );
}

function champ(label, attrs) {
  const input = h("input", { class: "champ", ...attrs });
  return { input, bloc: h("label", { class: "etiquette" }, label, input) };
}

function zoneErreur() {
  return h("p", { class: "erreur", role: "alert" });
}

// ---------- Connexion ----------
function ecranConnexion() {
  const email = champ("E-mail du superviseur", { type: "email", autocomplete: "username" });
  const mdp = champ("Mot de passe", { type: "password", autocomplete: "current-password" });
  const erreur = zoneErreur();
  const bouton = h("button", { class: "btn large", type: "submit" }, "Se connecter");

  const envoyer = async (e) => {
    e.preventDefault();
    erreur.textContent = "";
    bouton.disabled = true;
    try {
      await connecter(email.input.value.trim(), mdp.input.value);
      // La suite est gérée par l'écoute de connexion (main.js).
    } catch (err) {
      erreur.textContent = messageErreur(err);
      bouton.disabled = false;
    }
  };

  const oubli = async () => {
    erreur.textContent = "";
    const adresse = email.input.value.trim();
    if (!adresse) { erreur.textContent = "Indique d'abord ton e-mail ci-dessus."; return; }
    try {
      await reinitialiserMotDePasse(adresse);
      erreur.textContent = `Un e-mail de réinitialisation a été envoyé à ${adresse}.`;
    } catch (err) {
      erreur.textContent = messageErreur(err);
    }
  };

  afficher(
    h("button", { class: "lien", onclick: ecranAccueil }, "← Retour"),
    h("h2", {}, "Connexion"),
    h("form", { class: "carte formulaire", onsubmit: envoyer },
      email.bloc, mdp.bloc, erreur, bouton,
      h("button", { class: "lien", type: "button", onclick: oubli }, "Mot de passe oublié ?")),
  );
  email.input.focus();
}

// ---------- Choix d'avatar ----------
function choixAvatar(initial) {
  let choisi = initial || AVATARS[0].id;
  const grille = h("div", { class: "grille-avatars", role: "radiogroup" },
    ...AVATARS.map((a) => {
      const b = h("button", {
        type: "button", class: "choix-avatar" + (a.id === choisi ? " choisi" : ""), "aria-label": a.nom,
        onclick: () => {
          choisi = a.id;
          grille.querySelectorAll(".choix-avatar").forEach((x) => x.classList.remove("choisi"));
          b.classList.add("choisi");
        },
      }, avatar(a.id, 56));
      return b;
    }));
  return { grille, valeur: () => choisi };
}

// ---------- Création de compte ----------
function ecranCreation() {
  const email = champ("E-mail du superviseur", { type: "email", autocomplete: "username" });
  const mdp = champ("Mot de passe (6 caractères minimum)", { type: "password", autocomplete: "new-password" });
  const nom = champ("Ton nom de joueur", { type: "text", maxlength: "30", autocomplete: "off" });
  const av = choixAvatar();
  const erreur = zoneErreur();
  const bouton = h("button", { class: "btn large", type: "submit" }, "Créer le compte");

  const envoyer = async (e) => {
    e.preventDefault();
    erreur.textContent = "";
    if (!nom.input.value.trim()) { erreur.textContent = "Indique ton nom de joueur."; return; }
    bouton.disabled = true;
    try {
      await creerCompte(email.input.value.trim(), mdp.input.value, { nom: nom.input.value, avatar: av.valeur() });
    } catch (err) {
      erreur.textContent = messageErreur(err);
      bouton.disabled = false;
    }
  };

  afficher(
    h("button", { class: "lien", onclick: ecranAccueil }, "← Retour"),
    h("h2", {}, "Créer un compte"),
    h("p", { class: "sujet-desc" }, "Le superviseur crée le compte et joue aussi. Il pourra ajouter d'autres joueurs ensuite."),
    h("form", { class: "carte formulaire", onsubmit: envoyer },
      email.bloc, mdp.bloc, nom.bloc,
      h("div", { class: "etiquette" }, "Ton avatar"), av.grille,
      erreur, bouton),
  );
  email.input.focus();
}

// ---------- Choix du joueur ----------
/** Premier lancement sur un appareil : on ne sait pas encore qui joue. actions : voir barreJoueur. */
export function ecranJoueurs(joueurs, actions) {
  afficher(
    h("h2", {}, "Qui joue ?"),
    h("div", { class: "grille-joueurs" },
      ...joueurs.map((j) => h("button", { class: "carte joueur", onclick: () => actions.choisir(j) },
        avatar(j, 72),
        h("span", { class: "joueur-nom" }, j.nom),
        j.superviseur && h("span", { class: "badge-sup" }, "superviseur"))),
      h("button", { class: "carte joueur ajouter", onclick: actions.ajouter },
        h("span", { class: "plus" }, "+"), h("span", { class: "joueur-nom" }, "Ajouter un joueur"))),
    h("p", { class: "centre" }, h("button", { class: "lien", onclick: actions.quitter }, "Se déconnecter")),
  );
}

/** quandAjoute(joueur) après l'enregistrement, retour() si on renonce. */
export function ecranAjoutJoueur(user, quandAjoute, retour) {
  const nom = champ("Nom du joueur", { type: "text", maxlength: "30", autocomplete: "off" });
  const av = choixAvatar(AVATARS[1].id);
  // « new-password » : le navigateur ne le remplit pas tout seul, sinon la demande ne protégerait rien.
  const mdp = champ("Mot de passe du superviseur", { type: "password", autocomplete: "new-password" });
  const erreur = zoneErreur();
  const bouton = h("button", { class: "btn large", type: "submit" }, "Ajouter");

  const envoyer = async (e) => {
    e.preventDefault();
    if (!nom.input.value.trim()) { erreur.textContent = "Indique un nom."; return; }
    if (!mdp.input.value) { erreur.textContent = "Indique le mot de passe du superviseur."; return; }
    bouton.disabled = true;
    try {
      await verifierMotDePasse(mdp.input.value);
    } catch (err) {
      erreur.textContent = /invalid-credential|wrong-password/.test(err.code) ? "Mot de passe incorrect." : messageErreur(err);
      bouton.disabled = false;
      return;
    }
    try {
      quandAjoute(await ajouterJoueur(user.uid, { nom: nom.input.value, avatar: av.valeur() }));
    } catch (err) {
      erreur.textContent = messageErreur(err);
      bouton.disabled = false;
    }
  };

  afficher(
    h("button", { class: "lien", onclick: retour }, "← Retour"),
    h("h2", {}, "Nouveau joueur"),
    h("form", { class: "carte formulaire", onsubmit: envoyer },
      nom.bloc, h("div", { class: "etiquette" }, "Avatar"), av.grille, mdp.bloc, erreur, bouton),
  );
  nom.input.focus();
}

/** Déconnexion confirmée : seul le superviseur a le mot de passe pour revenir. */
export function demanderDeconnexion(user) {
  if (confirm(`Se déconnecter du compte ${user.email} ?\nIl faudra le mot de passe du superviseur pour revenir.`)) deconnecter();
}

/**
 * Barre du haut hors partie : titre à gauche, joueur courant à droite. Un clic sur le joueur ouvre le menu.
 * actions : { choisir(joueur), ajouter(), monJoueur(), boutique(), album(), cadeaux(), stats(), quitter() }
 */
export function barreJoueur(joueur, joueurs, actions) {
  const entree = (contenu, fn, classe = "") =>
    h("button", { class: "menu-entree " + classe, onclick: () => { fermer(); fn(); } }, ...contenu);
  const menu = h("div", { class: "menu", hidden: true },
    h("div", { class: "menu-joueurs" }, ...joueurs.map((j) => {
      const actuel = j.id === joueur.id;
      return entree([avatar(j, 32), h("span", { class: "menu-nom" }, j.nom), actuel && h("span", { class: "coche", "aria-label": "joueur actuel" }, "✓")],
        () => { if (!actuel) actions.choisir(j); }, actuel ? "actuel" : "");
    })),
    h("hr"),
    ...[["🎨", "Mon joueur", actions.monJoueur], ["🛍️", "Boutique", actions.boutique], ["📖", "Album d'Italie", actions.album],
      ["🎁", "Cadeaux", actions.cadeaux], ["📊", "Statistiques", actions.stats]]
      .map(([icone, texte, fn]) => entree([h("span", { class: "menu-icone" }, icone), texte], fn)),
    h("hr"),
    entree([h("span", { class: "menu-icone" }, "+"), "Ajouter un joueur"], actions.ajouter),
    entree([h("span", { class: "menu-icone" }), "Se déconnecter"], actions.quitter, "discret"));
  const bouton = h("button", { class: "bouton-joueur", "aria-expanded": "false", onclick: () => (menu.hidden ? ouvrir() : fermer()) },
    h("span", { class: "joueur-nom" }, joueur.nom), avatar(joueur, 40), h("span", { class: "fleche" }, "▾"));
  const bloc = h("div", { class: "bloc-joueur" }, bouton, menu);

  const dehors = (e) => { if (!bloc.contains(e.target)) fermer(); };
  const echap = (e) => { if (e.key === "Escape") { fermer(); bouton.focus(); } };
  function ouvrir() {
    menu.hidden = false;
    bouton.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", dehors);
    document.addEventListener("keydown", echap);
  }
  function fermer() {
    menu.hidden = true;
    bouton.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", dehors);
    document.removeEventListener("keydown", echap);
  }

  return h("div", { class: "barre-joueur" },
    h("span", { class: "marque" }, h("span", {}, "Italiano "), h("span", {}, "Lessons")), bloc);
}
