// Catalogue de la boutique, prix des aides, solde et inventaire d'un joueur. Aucun écran ici.
//
// Un « mouvement » (Firestore, joueurs/{id}/mouvements) ne se modifie jamais :
//   { genre: "achat", objet, prix, date }        { genre: "aide", objet: "pouce" | "chance", prix, date }
//   { genre: "don", pieces | objet, a, aNom, date }   { genre: "recu", pieces | objet, de, deNom, date }

import { totalPieces } from "./pieces.js?v=0.18.1";
import { MONSTRES_A_VENDRE } from "./avatars.js?v=0.18.1";

export const AIDES = {
  pouce: { nom: "Coup de pouce", prix: 150 },
  chance: { nom: "Seconde chance", prix: 300 },
};

/** Rayons de la boutique. « place » : clé de la tenue du joueur (l'avatar pour un monstre). */
export const RAYONS = [
  { id: "accessoires", nom: "Accessoires", places: ["tete", "yeux", "cou"] },
  { id: "monstres", nom: "Monstres", places: ["avatar"] },
  { id: "decors", nom: "Décors", places: ["decor"] },
  { id: "confettis", nom: "Confettis", places: ["confettis"] },
];

const objet = (place, id, nom, prix) => ({ place, id, nom, prix });
export const ARTICLES = [
  objet("tete", "bonnet", "Bonnet", 500),
  objet("cou", "echarpe", "Écharpe", 600),
  objet("yeux", "rondes", "Lunettes rondes", 700),
  objet("tete", "casquette", "Casquette", 800),
  objet("cou", "noeud", "Nœud papillon", 800),
  objet("yeux", "soleil", "Lunettes de soleil", 1000),
  objet("tete", "toque", "Toque de pizzaiolo", 1200),
  objet("tete", "canotier", "Canotier de gondolier", 1500),
  objet("cou", "medaille", "Médaille d'or", 2000),
  objet("yeux", "masque", "Masque de Venise", 2500),
  objet("tete", "laurier", "Couronne de laurier", 3000),
  objet("tete", "couronne", "Couronne royale", 5000),
  ...MONSTRES_A_VENDRE.map((m) => objet("avatar", m.id, m.nom, m.prix)),
  objet("decor", "spiaggia", "La plage", 2000),
  objet("decor", "venezia", "Venise", 3000),
  objet("decor", "vesuvio", "Le Vésuve", 4000),
  objet("decor", "notte", "Nuit étoilée", 5000),
  objet("confettis", "pizza", "Pluie de pizzas", 1000),
  objet("confettis", "glace", "Pluie de glaces", 1000),
  objet("confettis", "coeur", "Pluie de cœurs", 1000),
  objet("confettis", "citron", "Pluie de citrons", 1000),
];
export const MOTIFS_CONFETTIS = { pizza: "🍕", glace: "🍦", coeur: "❤️", citron: "🍋" };

export const article = (id) => ARTICLES.find((a) => a.id === id);

/** Pièces à dépenser : gagnées en jouant, moins les achats et les dons, plus les cadeaux reçus. */
export function solde({ parties, mouvements = [] }) {
  return mouvements.reduce((s, m) =>
    s - (m.prix ?? 0) + (m.genre === "recu" ? m.pieces ?? 0 : m.genre === "don" ? -(m.pieces ?? 0) : 0), totalPieces(parties));
}

/** Ids des objets possédés (un objet offert n'appartient plus à celui qui l'offre). */
export function inventaire(mouvements = []) {
  const ids = new Set();
  for (const m of mouvements) {
    if (m.genre === "achat" || (m.genre === "recu" && m.objet)) ids.add(m.objet);
    if (m.genre === "don" && m.objet) ids.delete(m.objet);
  }
  return ids;
}

/** Champs du joueur à changer pour porter un objet, ou l'enlever (id null). */
export function porter(joueur, place, id) {
  if (place === "avatar") return { avatar: id ?? "pepo" };
  return { tenue: { ...joueur.tenue, [place]: id } };
}
export const estPorte = (joueur, a) => (a.place === "avatar" ? joueur.avatar : joueur.tenue?.[a.place]) === a.id;
