import { VERSION } from "./version.js?v=0.13.0";
import { h, afficher } from "./ui.js?v=0.13.0";
import { initAnimations } from "./animations.js?v=0.13.0";
import { ecouterConnexion, stockageJoueur, messageErreur, EMULATEUR } from "./firebase.js?v=0.13.0";
import { ecranAccueil, ecranJoueurs, barreJoueur } from "./ecrans-compte.js?v=0.13.0";
import { ecranSujets } from "./ecrans-jeu.js?v=0.13.0";
import { ecranStats } from "./ecrans-stats.js?v=0.13.0";

document.getElementById("version").textContent = `v${VERSION}` + (EMULATEUR ? " · émulateur" : "");
initAnimations();
afficher(h("p", { class: "chargement" }, "Chargement…"));

ecouterConnexion((user) => {
  if (!user) return ecranAccueil();
  const choisir = () => ecranJoueurs(user, jouerAvec);

  async function jouerAvec(joueur) {
    afficher(h("p", { class: "chargement" }, "Chargement…"));
    const stockage = stockageJoueur(user.uid, joueur.id);
    let parties;
    try {
      parties = await stockage.chargerParties();
    } catch (err) {
      afficher(h("p", { class: "erreur" }, messageErreur(err)), h("button", { class: "btn", onclick: choisir }, "Retour"));
      return;
    }
    const ctx = {
      stockage,
      parties,
      joueur,
      entete: () => barreJoueur(joueur, [
        ["📊 Stats", () => ecranStats({ user, joueurId: joueur.id, retour: () => ecranSujets(ctx) })],
        ["Changer", choisir],
      ]),
    };
    ecranSujets(ctx);
  }

  choisir();
});
