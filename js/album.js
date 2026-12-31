// Album d'Italie : une vignette par leçon maîtrisée, dorée pour les révisions.
// Rien n'est stocké : l'album se déduit des parties jouées, comme la maîtrise.
// id de leçon : [dessin, nom italien, explication]

import { etatLecon } from "./progression.js?v=0.18.1";

export const THEMES = { "articles-possessifs": "À table !", adverbes: "Villes et paysages", "present-indicatif": "La vie italienne" };

export const VIGNETTES = {
  "ap-01": ["🍊", "l'arancia", "L'orange. Celles de Sicile, à chair rouge, sont les plus célèbres."],
  "ap-02": ["🍇", "l'uva", "Le raisin. On en cultive dans toutes les régions d'Italie."],
  "ap-03": ["🍝", "gli spaghetti", "Un mot au pluriel en italien : on dit « gli spaghetti sono buoni »."],
  "ap-genre": ["🍨", "il gelato", "La glace. Un mot masculin en italien !"],
  "ap-04": ["🍕", "la pizza napoletana", "La pizza de Naples. L'art de la préparer est inscrit au patrimoine de l'UNESCO."],
  "ap-05": ["☕", "il caffè", "Le café. Au bar, « un caffè » est toujours un expresso."],
  "ap-06": ["🍅", "il pomodoro", "La tomate, littéralement « pomme d'or »."],
  "ap-07": ["🧀", "il formaggio", "Le fromage : parmigiano, pecorino, mozzarella…"],
  "ap-08": ["🥘", "il risotto alla milanese", "Le risotto de Milan, jaune grâce au safran."],
  "ap-09": ["🍋", "il limone", "Le citron. Ceux de la côte amalfitaine sont énormes."],
  "ap-10": ["🥖", "il pane", "Le pain. En Toscane, il est fait sans sel."],
  "ap-11": ["🐟", "il pesce", "Le poisson, roi de la cuisine des côtes et des îles."],
  "ap-12": ["🍰", "la torta della nonna", "Le « gâteau de la grand-mère », à la crème et aux pignons."],
  "ap-13": ["🌿", "il basilico", "Le basilic, l'ingrédient principal du pesto de Gênes."],
  "ap-rev-poss": ["🍮", "la panna cotta", "« Crème cuite » : un dessert du Piémont."],
  "ap-14": ["🍽️", "Buon appetito!", "Tu as maîtrisé la grande révision : tout le menu est à toi."],

  "av-01": ["🎬", "Torino", "Turin, première capitale de l'Italie unie. La Mole Antonelliana y abrite le musée du cinéma."],
  "av-02": ["⛪", "il Duomo di Milano", "La cathédrale de Milan, dont la construction a duré près de six siècles."],
  "av-03": ["🌹", "Verona", "Vérone, la ville de Roméo et Juliette."],
  "av-04": ["⚓", "Genova", "Gênes, grand port et ville du pesto."],
  "av-05": ["🐎", "il Palio di Siena", "La course de chevaux sur la grande place de Sienne, deux fois par an."],
  "av-06": ["🪨", "Matera", "La ville aux maisons creusées dans la roche, les Sassi."],
  "av-07": ["🗼", "la Torre di Pisa", "La tour de Pise, qui penche depuis sa construction."],
  "av-08": ["🚤", "il Lago di Como", "Le lac de Côme, entouré de montagnes et de villas."],
  "av-09": ["🏔️", "le Dolomiti", "Les Dolomites, des montagnes qui deviennent roses au coucher du soleil."],
  "av-10": ["🏘️", "le Cinque Terre", "Cinq villages colorés accrochés aux falaises de Ligurie."],
  "av-11": ["🏝️", "Capri", "Une île face à Naples, connue pour sa grotte bleue."],
  "av-rev-quantite": ["🌉", "il Ponte Vecchio", "Le « vieux pont » de Florence, bordé de bijouteries."],
  "av-12": ["🐑", "la Sardegna", "La Sardaigne, deuxième île d'Italie après la Sicile."],
  "av-13": ["🌋", "l'Etna", "Le plus haut volcan actif d'Europe, en Sicile."],
  "av-14": ["🏺", "Pompei", "Pompéi, ville romaine ensevelie par le Vésuve en 79."],
  "av-15": ["🕊️", "Assisi", "Assise, la ville de saint François."],
  "av-16": ["🌞", "Lecce", "La ville baroque des Pouilles, en pierre dorée."],
  "av-rev-phrase": ["🛶", "Venezia", "Venise et ses canaux : on y circule à pied ou en bateau."],
  "av-17": ["🏟️", "il Colosseo", "Le Colisée de Rome : tu as maîtrisé la grande révision, digne d'un gladiateur !"],

  "pi-01": ["👋", "Ciao!", "« Salut ! », pour dire bonjour comme au revoir."],
  "pi-02": ["🛵", "la Vespa", "Le scooter italien, né en 1946. Son nom veut dire « guêpe »."],
  "pi-03": ["⚽", "il calcio", "Le football. L'équipe nationale, ce sont « gli Azzurri » (les Bleus)."],
  "pi-04": ["⛲", "la piazza", "La place, où tout le monde se retrouve."],
  "pi-05": ["🎨", "Leonardo da Vinci", "Léonard de Vinci, peintre de la Joconde (la Gioconda) et inventeur."],
  "pi-06": ["🎭", "il Carnevale di Venezia", "Le carnaval de Venise et ses masques."],
  "pi-07": ["👗", "la moda", "La mode, dont Milan est la capitale italienne."],
  "pi-08": ["🎻", "il violino", "Le violon. Ceux de Stradivarius ont été fabriqués à Crémone."],
  "pi-rev-essere": ["🤥", "Pinocchio", "Le pantin de Carlo Collodi, dont le nez s'allonge quand il ment."],
  "pi-09": ["🚆", "il treno", "Le train, très pratique pour aller de ville en ville."],
  "pi-10": ["🎼", "l'opera", "L'opéra est né en Italie. Verdi et Puccini en ont écrit de très célèbres."],
  "pi-11": ["🏖️", "la spiaggia", "La plage, rendez-vous de l'été."],
  "pi-rev-irreguliers": ["🏎️", "la Ferrari", "La voiture rouge de Maranello, au cheval cabré."],
  "pi-12": ["📖", "la Divina Commedia", "Le chef-d'œuvre de Dante : tu as maîtrisé la grande révision !"],
};

/** Ids des leçons maîtrisées, tous sujets confondus. */
export function vignettesObtenues(parties, sujets) {
  return new Set(sujets.flatMap((s) => s.lecons.filter((l) => VIGNETTES[l.id] && etatLecon(parties, l, s).maitrisee).map((l) => l.id)));
}
