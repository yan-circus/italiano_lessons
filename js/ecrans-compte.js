// Écrans du compte : accueil, connexion, création de compte, choix et ajout de joueur.

import { h, brut, afficher } from "./ui.js?v=0.11.0";
import { svgAvatar, AVATARS } from "./avatars.js?v=0.11.0";
import {
  creerCompte, connecter, deconnecter, reinitialiserMotDePasse, messageErreur,
  listerJoueurs, ajouterJoueur,
} from "./firebase.js?v=0.11.0";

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
/** quandChoisi(joueur) est appelé quand on clique sur un joueur. */
export async function ecranJoueurs(user, quandChoisi) {
  afficher(h("p", { class: "chargement" }, "Chargement…"));
  let joueurs;
  try {
    joueurs = await listerJoueurs(user.uid);
  } catch (err) {
    afficher(h("p", { class: "erreur" }, messageErreur(err)),
      h("button", { class: "btn", onclick: () => ecranJoueurs(user, quandChoisi) }, "Réessayer"),
      h("button", { class: "lien", onclick: deconnecter }, "Se déconnecter"));
    return;
  }
  afficher(
    h("h2", {}, "Qui joue ?"),
    h("div", { class: "grille-joueurs" },
      ...joueurs.map((j) => h("button", { class: "carte joueur", onclick: () => quandChoisi(j) },
        avatar(j.avatar, 72),
        h("span", { class: "joueur-nom" }, j.nom),
        j.superviseur && h("span", { class: "badge-sup" }, "superviseur"))),
      h("button", { class: "carte joueur ajouter", onclick: () => ecranAjoutJoueur(user, quandChoisi) },
        h("span", { class: "plus" }, "+"), h("span", { class: "joueur-nom" }, "Ajouter un joueur"))),
    h("p", { class: "centre" },
      h("span", { class: "sujet-desc" }, user.email + " · "),
      h("button", { class: "lien", onclick: deconnecter }, "Se déconnecter")),
  );
}

function ecranAjoutJoueur(user, quandChoisi) {
  const nom = champ("Nom du joueur", { type: "text", maxlength: "30", autocomplete: "off" });
  const av = choixAvatar(AVATARS[1].id);
  const erreur = zoneErreur();
  const bouton = h("button", { class: "btn large", type: "submit" }, "Ajouter");

  const envoyer = async (e) => {
    e.preventDefault();
    if (!nom.input.value.trim()) { erreur.textContent = "Indique un nom."; return; }
    bouton.disabled = true;
    try {
      await ajouterJoueur(user.uid, { nom: nom.input.value, avatar: av.valeur() });
      ecranJoueurs(user, quandChoisi);
    } catch (err) {
      erreur.textContent = messageErreur(err);
      bouton.disabled = false;
    }
  };

  afficher(
    h("button", { class: "lien", onclick: () => ecranJoueurs(user, quandChoisi) }, "← Retour"),
    h("h2", {}, "Nouveau joueur"),
    h("form", { class: "carte formulaire", onsubmit: envoyer },
      nom.bloc, h("div", { class: "etiquette" }, "Avatar"), av.grille, erreur, bouton),
  );
  nom.input.focus();
}

/** Barre du haut pendant le jeu : joueur courant + changer de joueur. */
export function barreJoueur(joueur, actions) {
  return h("div", { class: "barre-joueur" },
    avatar(joueur.avatar, 40),
    h("span", { class: "joueur-nom" }, joueur.nom),
    ...actions.map(([texte, fn]) => h("button", { class: "btn secondaire petit", onclick: fn }, texte)));
}
