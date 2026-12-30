import { VERSION } from "./version.js?v=0.18.0";
import { h, afficher } from "./ui.js?v=0.18.0";
import { initAnimations } from "./animations.js?v=0.18.0";
import { ecouterConnexion, listerJoueurs, stockageJoueur, modifierJoueur, offrir, messageErreur, EMULATEUR } from "./firebase.js?v=0.18.0";
import { ecranAccueil, ecranJoueurs, ecranAjoutJoueur, demanderDeconnexion, barreJoueur } from "./ecrans-compte.js?v=0.18.0";
import { ecranSujets } from "./ecrans-jeu.js?v=0.18.0";
import { ecranBoutique, ecranMonJoueur, ecranAlbum, ecranCadeaux, annoncerCadeaux } from "./ecrans-boutique.js?v=0.18.0";
import { article, estPorte, porter } from "./boutique.js?v=0.18.0";
import { appliquerDecor } from "./decors.js?v=0.18.0";
import { ecranStats } from "./ecrans-stats.js?v=0.18.0";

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
  if (!user) { appliquerDecor(null); return ecranAccueil(); }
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
    let parties, mouvements;
    try {
      [parties, mouvements] = await Promise.all([stockage.chargerParties(), stockage.chargerMouvements()]);
    } catch (err) {
      return echec(err, () => jouerAvec(joueur));
    }
    retenirJoueur(user, joueur);
    appliquerDecor(joueur.tenue?.decor);
    const sujets = () => ecranSujets(ctx);
    const ctx = {
      stockage,
      parties,
      mouvements,
      joueur,
      joueurs,
      retour: sujets,
      ouvrir: { boutique: () => ecranBoutique(ctx), album: () => ecranAlbum(ctx) },
      /** Achat ou aide : compté tout de suite, retiré si l'enregistrement échoue. Renvoie true si c'est enregistré. */
      async depenser(mouvement) {
        const m = { ...mouvement, date: Date.now() };
        mouvements.push(m);
        try {
          await stockage.ajouterMouvement(m);
          return true;
        } catch (err) {
          console.error(err);
          mouvements.splice(mouvements.indexOf(m), 1);
          alert("La dépense n'a pas pu être enregistrée : " + messageErreur(err));
          return false;
        }
      },
      async modifier(champs) {
        await modifierJoueur(user.uid, joueur.id, champs);
        Object.assign(joueur, champs);
        appliquerDecor(joueur.tenue?.decor);
      },
      mouvementsDe: (j) => stockageJoueur(user.uid, j.id).chargerMouvements(),
      /** quoi : { pieces } ou { objet }. Un objet offert n'est plus porté. */
      async offrir(a, quoi) {
        const x = quoi.objet && article(quoi.objet);
        const champs = x && estPorte(joueur, x) ? porter(joueur, x.place, null) : null;
        mouvements.push(await offrir(user.uid, joueur, a, quoi, champs));
        Object.assign(joueur, champs);
        appliquerDecor(joueur.tenue?.decor);
      },
      entete: () => barreJoueur(joueur, joueurs, {
        choisir: jouerAvec,
        ajouter: () => ajouter(sujets),
        monJoueur: () => ecranMonJoueur(ctx),
        cadeaux: () => ecranCadeaux(ctx),
        ...ctx.ouvrir,
        stats: () => ecranStats({ user, joueurId: joueur.id, retour: sujets }),
        quitter,
      }),
    };
    sujets();
    annoncerCadeaux(ctx);
  }

  demarrer();
});
