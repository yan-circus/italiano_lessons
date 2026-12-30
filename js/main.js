import { VERSION } from "./version.js?v=0.16.0";
import { h, afficher } from "./ui.js?v=0.16.0";
import { initAnimations } from "./animations.js?v=0.16.0";
import { ecouterConnexion, listerJoueurs, stockageJoueur, messageErreur, EMULATEUR } from "./firebase.js?v=0.16.0";
import { ecranAccueil, ecranJoueurs, ecranAjoutJoueur, demanderDeconnexion, barreJoueur } from "./ecrans-compte.js?v=0.16.0";
import { ecranSujets } from "./ecrans-jeu.js?v=0.16.0";
import { ecranStats } from "./ecrans-stats.js?v=0.16.0";

document.getElementById("version").textContent = `v${VERSION}` + (EMULATEUR ? " · émulateur" : "");
initAnimations();
afficher(h("p", { class: "chargement" }, "Chargement…"));

// Dernier joueur utilisé, retenu sur cet appareil (par compte).
const cle = (user) => `dernier-joueur:${user.uid}`;
function dernierJoueur(user) {
  try { return localStorage.getItem(cle(user)); } catch { return null; } // stockage bloqué par le navigateur
}
function retenirJoueur(user, joueur) {
  try { localStorage.setItem(cle(user), joueur.id); } catch { /* on demandera « Qui joue ? » la prochaine fois */ }
}

ecouterConnexion((user) => {
  if (!user) return ecranAccueil();
  let joueurs = [];

  const quitter = () => demanderDeconnexion(user);
  const attendre = () => afficher(h("p", { class: "chargement" }, "Chargement…"));
  const echec = (err, reessayer) => afficher(
    h("p", { class: "erreur" }, messageErreur(err)),
    h("button", { class: "btn", onclick: reessayer }, "Réessayer"),
    h("button", { class: "lien", onclick: quitter }, "Se déconnecter"));

  /** Écran d'ajout ; le nouveau joueur devient le joueur courant. */
  const ajouter = (retour) => ecranAjoutJoueur(user, (j) => { joueurs.push(j); jouerAvec(j); }, retour);

  async function demarrer() {
    attendre();
    try {
      joueurs = await listerJoueurs(user.uid);
    } catch (err) {
      return echec(err, demarrer);
    }
    const id = dernierJoueur(user);
    const joueur = joueurs.find((j) => j.id === id) ?? (joueurs.length === 1 ? joueurs[0] : null);
    if (joueur) jouerAvec(joueur);
    else quiJoue();
  }

  function quiJoue() {
    ecranJoueurs(joueurs, { choisir: jouerAvec, ajouter: () => ajouter(quiJoue), quitter });
  }

  async function jouerAvec(joueur) {
    attendre();
    const stockage = stockageJoueur(user.uid, joueur.id);
    let parties;
    try {
      parties = await stockage.chargerParties();
    } catch (err) {
      return echec(err, () => jouerAvec(joueur));
    }
    retenirJoueur(user, joueur);
    const sujets = () => ecranSujets(ctx);
    const ctx = {
      stockage,
      parties,
      joueur,
      entete: () => barreJoueur(joueur, joueurs, {
        choisir: jouerAvec,
        ajouter: () => ajouter(sujets),
        stats: () => ecranStats({ user, joueurId: joueur.id, retour: sujets }),
        quitter,
      }),
    };
    sujets();
  }

  demarrer();
});
