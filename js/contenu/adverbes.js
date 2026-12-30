// Sujet : Les adverbes (19 leçons). Voir docs/sujets/adverbes.md
// Item : "français|italien", la partie à trouver entre [crochets]. Dans les crochets, on écrit
// la réponse à montrer ; les synonymes acceptés viennent de SYNONYMES (ou s'ajoutent avec « / »).

// ---------- Synonymes ----------
// Réponses acceptées en plus, et jamais proposées comme mauvais choix.
const SYNONYMES = {
  "adesso": ["ora"],
  "stamattina": ["questa mattina"],
  "stasera": ["questa sera"],
  "stanotte": ["questa notte"],
  "dopo": ["poi"],
  "poi": ["dopo"],
  "subito": ["immediatamente"],
  "recentemente": ["ultimamente", "di recente"],
  "ultimamente": ["recentemente", "di recente"],
  "di solito": ["solitamente"],
  "a volte": ["qualche volta", "talvolta", "ogni tanto"],
  "raramente": ["di rado"],
  "qui": ["qua"],
  "lì": ["là"],
  "sopra": ["di sopra"],
  "sotto": ["di sotto"],
  "ovunque": ["dappertutto"],
  "molto": ["tanto", "assai"],
  "molta": ["tanta"],
  "molti": ["tanti"],
  "molte": ["tante"],
  "solo": ["soltanto", "solamente"],
  "piano": ["lentamente"],
  "davvero": ["veramente"],
  "certamente": ["sicuramente", "certo"],
  "affatto": ["per niente"],
  "neanche": ["nemmeno", "neppure"],
  "perché": ["come mai"],
  "purtroppo": ["sfortunatamente"],
  "per fortuna": ["fortunatamente"],
  "di nuovo": ["nuovamente"],
  "all'improvviso": ["a un tratto", "improvvisamente"],
  "per esempio": ["ad esempio"],
  "in generale": ["in genere", "generalmente"],
  "a poco a poco": ["poco a poco", "pian piano"],
  "d'ora in poi": ["d'ora in avanti"],
  "comunque": ["in ogni caso"],
};
const avecSynonymes = (items) =>
  items.map((t) => t.replace(/\[(.+?)\]/, (_, r) => `[${[r, ...(SYNONYMES[r] || [])].join("/")}]`));

/** Tableau de vocabulaire de l'aide : "italien = français". */
const vocab = (...lignes) => `<table class="tableau"><tr><th>Italien</th><th>Français</th></tr>${
  lignes.map((l) => { const [it, fr] = l.split(" = "); return `<tr><td><b>${it}</b></td><td>${fr}</td></tr>`; }).join("")}</table>`;

// ---------- Temps ----------
const L1 = {
  id: "av-01",
  titre: "Aujourd'hui, hier, demain…",
  bloc: "Temps, fréquence, lieu",
  choix: ["oggi", "ieri", "domani", "adesso", "stamattina", "stasera", "stanotte"],
  aide: `
    ${vocab("oggi = aujourd'hui", "ieri = hier", "domani = demain", "adesso / ora = maintenant",
      "stamattina = ce matin", "stasera = ce soir", "stanotte = cette nuit")}
    <p><b>Adesso</b> et <b>ora</b> veulent dire la même chose : les deux réponses sont acceptées.</p>
    <p class="attention">💡 <b>sta-</b> vient de <i>questa</i> : questa mattina → <b>stamattina</b>, questa sera → <b>stasera</b>,
    questa notte → <b>stanotte</b>.</p>`,
  items: avecSynonymes([
    "Aujourd'hui, j'étudie l'italien|[oggi] studio italiano",
    "Aujourd'hui, je suis à Florence|[oggi] sono a Firenze",
    "Il fait chaud aujourd'hui|Fa caldo [oggi]",
    "Aujourd'hui, c'est lundi|[oggi] è lunedì",
    "Hier, j'ai mangé une pizza|[ieri] ho mangiato una pizza",
    "Hier, il pleuvait|[ieri] pioveva",
    "Hier, j'étais malade|[ieri] ero malato",
    "J'ai vu Marco hier|Ho visto Marco [ieri]",
    "Demain, nous allons à Rome|[domani] andiamo a Roma",
    "Je pars demain|Parto [domani]",
    "À demain !|A [domani]!",
    "Demain, il y a école|[domani] c'è scuola",
    "Que fais-tu maintenant ?|Cosa fai [adesso]?",
    "Maintenant, je suis fatigué|[adesso] sono stanco",
    "Je dois partir maintenant|Devo andare [adesso]",
    "Maintenant, je comprends|[adesso] capisco",
    "Ce matin, j'ai bu un café|[stamattina] ho bevuto un caffè",
    "Ce matin, le train était en retard|[stamattina] il treno era in ritardo",
    "Je me suis levé tôt ce matin|Mi sono alzato presto [stamattina]",
    "Ce soir, nous mangeons une pizza|[stasera] mangiamo una pizza",
    "Que fais-tu ce soir ?|Cosa fai [stasera]?",
    "Ce soir, je reste à la maison|[stasera] resto a casa",
    "Cette nuit, j'ai bien dormi|[stanotte] ho dormito bene",
    "Il a neigé cette nuit|Ha nevicato [stanotte]",
    "Cette nuit, j'ai fait un rêve|[stanotte] ho fatto un sogno",
  ]),
};

const L2 = {
  id: "av-02",
  titre: "Avant, après, tôt, tard…",
  bloc: "Temps, fréquence, lieu",
  choix: ["prima", "dopo", "presto", "tardi", "subito", "finalmente"],
  aide: `
    ${vocab("prima = avant / d'abord", "dopo = après", "poi = ensuite / puis", "presto = tôt / bientôt",
      "tardi = tard", "subito = tout de suite", "finalmente = enfin")}
    <p>Les contraires : <b>prima</b> ↔ <b>dopo</b>, <b>presto</b> ↔ <b>tardi</b>.</p>
    <p class="attention">⚠️ <b>Presto</b> a deux sens : <i>mi alzo presto</i> = je me lève <b>tôt</b>,
    <i>a presto!</i> = à <b>bientôt</b> !<br>
    ⚠️ <b>Subito</b> ne veut pas dire « subitement » mais <b>tout de suite</b>.</p>`,
  items: avecSynonymes([
    "D'abord nous mangeons, puis nous sortons|[prima] mangiamo, poi usciamo",
    "D'abord le devoir, ensuite le jeu|[prima] il dovere, poi il gioco",
    "Tu devais me le dire avant|Dovevi dirmelo [prima]",
    "Pourquoi n'es-tu pas venu avant ?|Perché non sei venuto [prima]?",
    "Nous nous voyons après|Ci vediamo [dopo]",
    "Je le fais après|Lo faccio [dopo]",
    "Avant ou après ?|Prima o [dopo]?",
    "D'abord j'étudie, puis je joue|Prima studio, [poi] gioco",
    "Je mange, puis je dors|Mangio, [poi] dormo",
    "Et ensuite, que fais-tu ?|E [poi] cosa fai?",
    "Je me lève tôt|Mi alzo [presto]",
    "À bientôt !|A [presto]!",
    "Il est trop tôt|È troppo [presto]",
    "Demain, je dois me lever tôt|Domani devo alzarmi [presto]",
    "Il est déjà tard|È già [tardi]",
    "Le samedi, je me couche tard|Il sabato vado a letto [tardi]",
    "Mieux vaut tard que jamais|Meglio [tardi] che mai",
    "Il est rentré très tard|È tornato molto [tardi]",
    "J'arrive tout de suite !|Arrivo [subito]!",
    "Viens tout de suite !|Vieni [subito]!",
    "Réponds tout de suite|Rispondi [subito]",
    "Enfin, tu es arrivé !|[finalmente] sei arrivato!",
    "Enfin les vacances !|[finalmente] le vacanze!",
    "Nous sommes enfin à la maison|Siamo [finalmente] a casa",
  ]),
};

const L3 = {
  id: "av-03",
  titre: "Déjà, encore, pas encore",
  bloc: "Temps, fréquence, lieu",
  choix: ["già", "ancora", "recentemente", "subito", "finalmente"],
  aide: `
    ${vocab("già = déjà", "ancora = encore", "non… ancora = ne… pas encore", "recentemente = récemment",
      "ultimamente = dernièrement")}
    <p>Les contraires : <b>già</b> ↔ <b>non ancora</b>.<br>
    <i>Ho <b>già</b> mangiato</i> = j'ai déjà mangé.<br>
    <i>Non ho <b>ancora</b> mangiato</i> = je n'ai pas encore mangé.</p>
    <p class="attention">⚠️ <b>già</b> s'écrit avec un accent.</p>
    <p><b>Recentemente</b> et <b>ultimamente</b> sont très proches : les deux réponses sont acceptées.</p>`,
  items: avecSynonymes([
    "Il est déjà tard|È [già] tardi",
    "J'ai déjà mangé|Ho [già] mangiato",
    "Tu pars déjà ?|Parti [già]?",
    "Il est déjà huit heures|Sono [già] le otto",
    "J'ai déjà vu ce film|Ho [già] visto questo film",
    "Maria est déjà arrivée|Maria è [già] arrivata",
    "Tu as déjà fini ?|Hai [già] finito?",
    "Je n'ai pas encore mangé|Non ho [ancora] mangiato",
    "Je ne suis pas encore prêt|Non sono [ancora] pronto",
    "Le train n'est pas encore arrivé|Il treno non è [ancora] arrivato",
    "Je ne sais pas encore|Non lo so [ancora]",
    "Pas encore !|Non [ancora]!",
    "Veux-tu encore un café ?|Vuoi [ancora] un caffè?",
    "Il dort encore|Dorme [ancora]",
    "Tu es encore là ?|Sei [ancora] qui?",
    "Encore une fois, s'il te plaît|[ancora] una volta, per favore",
    "Il pleut encore|Piove [ancora]",
    "J'ai changé de travail récemment|Ho cambiato lavoro [recentemente]",
    "Récemment, j'ai lu un beau livre|[recentemente] ho letto un bel libro",
    "Ils se sont mariés récemment|Si sono sposati [recentemente]",
    "Dernièrement, je dors mal|[ultimamente] dormo male",
    "Tu as vu Paolo dernièrement ?|Hai visto Paolo [ultimamente]?",
    "Dernièrement, il pleut souvent|[ultimamente] piove spesso",
    "Dernièrement, je travaille trop|[ultimamente] lavoro troppo",
  ]),
};

// ---------- Fréquence ----------
const L4 = {
  id: "av-04",
  titre: "Toujours, souvent, jamais…",
  bloc: "Temps, fréquence, lieu",
  choix: ["sempre", "spesso", "di solito", "a volte", "raramente", "mai"],
  aide: `
    <p>Du plus fréquent au moins fréquent :</p>
    ${vocab("sempre = toujours", "di solito = d'habitude", "spesso = souvent", "a volte = parfois",
      "raramente = rarement", "non… mai = ne… jamais")}
    <p class="attention">⚠️ « Ne… jamais » = <b>non</b> + verbe + <b>mai</b> :<br>
    <i>Non fumo mai</i> = je ne fume jamais.<br>
    Au passé, <b>mai</b> se met entre l'auxiliaire et le participe : <i>Non sono <b>mai</b> stato a Roma</i>.</p>
    <p>Pour « parfois », <b>qualche volta</b> et <b>talvolta</b> sont aussi acceptés.</p>`,
  items: avecSynonymes([
    "Je mange toujours à la maison|Mangio [sempre] a casa",
    "Nous mangeons toujours ensemble|Mangiamo [sempre] insieme",
    "Tu es toujours en retard|Sei [sempre] in ritardo",
    "Il a toujours faim|Ha [sempre] fame",
    "Je vais souvent au cinéma|Vado [spesso] al cinema",
    "Nous allons souvent à la mer|Andiamo [spesso] al mare",
    "Tu voyages souvent ?|Viaggi [spesso]?",
    "Ici, il pleut souvent|Qui piove [spesso]",
    "D'habitude, je me lève à sept heures|[di solito] mi alzo alle sette",
    "D'habitude, je bois un café|[di solito] bevo un caffè",
    "D'habitude, il arrive en avance|[di solito] arriva in anticipo",
    "Que fais-tu d'habitude le dimanche ?|Cosa fai [di solito] la domenica?",
    "Parfois, je joue au football|[a volte] gioco a calcio",
    "Parfois, je mange une pizza|[a volte] mangio una pizza",
    "Parfois, je suis triste|[a volte] sono triste",
    "Parfois, elle cuisine|[a volte] cucina lei",
    "Je mange rarement de la viande|Mangio [raramente] carne",
    "Il parle rarement|Parla [raramente]",
    "Nous sortons rarement le soir|Usciamo [raramente] la sera",
    "Je ne bois jamais de café|Non bevo [mai] caffè",
    "Je ne fume jamais|Non fumo [mai]",
    "Je ne mange jamais de viande|Non mangio [mai] carne",
    "Je ne suis jamais allé à Rome|Non sono [mai] stato a Roma",
    "Il n'est jamais content|Non è [mai] contento",
  ]),
};

// ---------- Lieu ----------
const L5 = {
  id: "av-05",
  titre: "Ici, là, dedans, dehors…",
  bloc: "Temps, fréquence, lieu",
  choix: ["qui", "lì", "dentro", "fuori", "sopra", "sotto"],
  aide: `
    ${vocab("qui / qua = ici", "lì / là = là, là-bas", "dentro = dedans, à l'intérieur", "fuori = dehors",
      "sopra = au-dessus", "sotto = en dessous")}
    <p>Les contraires : <b>qui</b> ↔ <b>lì</b>, <b>dentro</b> ↔ <b>fuori</b>, <b>sopra</b> ↔ <b>sotto</b>.</p>
    <p class="attention">⚠️ <b>lì</b> et <b>là</b> ont un accent, <b>qui</b> et <b>qua</b> n'en ont pas.<br>
    ⚠️ L'italien <b>qui</b> veut dire « ici ». Le français « qui » se dit <i>chi</i>.</p>`,
  items: avecSynonymes([
    "Viens ici !|Vieni [qui]!",
    "J'habite ici|Abito [qui]",
    "Ici, il fait froid|[qui] fa freddo",
    "Je suis ici depuis deux jours|Sono [qui] da due giorni",
    "Signez ici, s'il vous plaît|Firmi [qui], per favore",
    "Le livre est là|Il libro è [lì]",
    "Mets-le là !|Mettilo [lì]!",
    "Qui est là-bas ?|Chi c'è [lì]?",
    "Reste là !|Resta [lì]!",
    "Il fait chaud, dedans|Fa caldo, [dentro]",
    "Qu'y a-t-il dedans ?|Cosa c'è [dentro]?",
    "Allons à l'intérieur !|Andiamo [dentro]!",
    "La boîte est vide, il n'y a rien dedans|La scatola è vuota, non c'è niente [dentro]",
    "Le chat est dehors|Il gatto è [fuori]",
    "Le chien dort dehors|Il cane dorme [fuori]",
    "Ce soir, nous mangeons dehors|Stasera mangiamo [fuori]",
    "Les enfants jouent dehors|I bambini giocano [fuori]",
    "Le livre rouge est au-dessus|Il libro rosso è [sopra]",
    "Mes voisins habitent au-dessus|I miei vicini abitano [sopra]",
    "La chambre est au-dessus|La camera è [sopra]",
    "Le magasin est en dessous|Il negozio è [sotto]",
    "Regarde en dessous !|Guarda [sotto]!",
    "La cuisine est en dessous|La cucina è [sotto]",
    "Le sac bleu est en dessous|La borsa blu è [sotto]",
  ]),
};

const L6 = {
  id: "av-06",
  titre: "Devant, derrière, près, loin…",
  bloc: "Temps, fréquence, lieu",
  choix: ["davanti", "dietro", "vicino", "lontano", "a destra", "a sinistra", "avanti", "indietro", "ovunque", "altrove"],
  aide: `
    ${vocab("davanti = devant", "dietro = derrière", "vicino = près", "lontano = loin", "a destra = à droite",
      "a sinistra = à gauche", "avanti = en avant", "indietro = en arrière", "ovunque = partout", "altrove = ailleurs")}
    <p>Les contraires : <b>davanti</b> ↔ <b>dietro</b>, <b>avanti</b> ↔ <b>indietro</b>, <b>vicino</b> ↔ <b>lontano</b>,
    <b>a destra</b> ↔ <b>a sinistra</b>.</p>
    <p class="attention">⚠️ <b>davanti / dietro</b> indiquent une position (devant, derrière) ;
    <b>avanti / indietro</b> un mouvement (en avant, en arrière).</p>
    <p>Pour « partout », <b>dappertutto</b> est aussi accepté.</p>`,
  items: avecSynonymes([
    "Je m'assieds devant|Mi siedo [davanti]",
    "Les enfants sont devant|I bambini sono [davanti]",
    "Dans la photo, Maria est devant|Nella foto Maria è [davanti]",
    "Le jardin est derrière|Il giardino è [dietro]",
    "Tu es assis derrière|Sei seduto [dietro]",
    "Marco est resté derrière|Marco è rimasto [dietro]",
    "J'habite près d'ici|Abito qui [vicino]",
    "La plage est ici, tout près|La spiaggia è qui [vicino]",
    "Y a-t-il un bar près d'ici ?|C'è un bar qui [vicino]?",
    "C'est loin ?|È [lontano]?",
    "Nous habitons loin|Abitiamo [lontano]",
    "L'hôtel n'est pas loin|L'albergo non è [lontano]",
    "La pharmacie est à droite|La farmacia è [a destra]",
    "Tourne à droite|Gira [a destra]",
    "La salle de bain est à droite|Il bagno è [a destra]",
    "La gare est à gauche|La stazione è [a sinistra]",
    "Tournez à gauche, s'il vous plaît|Giri [a sinistra], per favore",
    "La banque est à gauche|La banca è [a sinistra]",
    "Fais un pas en avant|Fai un passo [avanti]",
    "Regarde en avant !|Guarda [avanti]!",
    "Fais un pas en arrière|Fai un passo [indietro]",
    "Ne regarde pas en arrière !|Non guardare [indietro]!",
    "Je t'ai cherché partout|Ti ho cercato [ovunque]",
    "Il y a des fleurs partout|Ci sono fiori [ovunque]",
    "Il y a de l'eau partout|C'è acqua [ovunque]",
    "Allons ailleurs|Andiamo [altrove]",
    "Il travaille ailleurs|Lavora [altrove]",
    "Mon livre est ailleurs|Il mio libro è [altrove]",
  ]),
};

const L7 = {
  id: "av-07",
  revise: ["av-01", "av-02", "av-03", "av-04", "av-05", "av-06"],
  titre: "Révision : temps, fréquence, lieu",
  bloc: "Temps, fréquence, lieu",
  leurres: leurresAuto,
  aide: `
    <p>Les six premières leçons mélangées. Les paires à connaître :</p>
    <table class="tableau">
      <tr><td><b>prima</b> avant</td><td><b>dopo</b> après</td></tr>
      <tr><td><b>presto</b> tôt</td><td><b>tardi</b> tard</td></tr>
      <tr><td><b>già</b> déjà</td><td><b>non ancora</b> pas encore</td></tr>
      <tr><td><b>sempre</b> toujours</td><td><b>non… mai</b> jamais</td></tr>
      <tr><td><b>spesso</b> souvent</td><td><b>raramente</b> rarement</td></tr>
      <tr><td><b>qui</b> ici</td><td><b>lì</b> là</td></tr>
      <tr><td><b>dentro</b> dedans</td><td><b>fuori</b> dehors</td></tr>
      <tr><td><b>sopra</b> au-dessus</td><td><b>sotto</b> en dessous</td></tr>
      <tr><td><b>davanti</b> devant</td><td><b>dietro</b> derrière</td></tr>
      <tr><td><b>vicino</b> près</td><td><b>lontano</b> loin</td></tr>
    </table>`,
  items: [], // rempli plus bas
};

// ---------- Quantité ----------
const L8 = {
  id: "av-08",
  titre: "Beaucoup, peu, trop, assez…",
  bloc: "Quantité et manière",
  choix: ["molto", "poco", "troppo", "abbastanza", "più", "meno", "quasi", "circa", "solo", "completamente"],
  aide: `
    ${vocab("molto = très / beaucoup", "poco = peu", "troppo = trop", "abbastanza = assez", "più = plus", "meno = moins",
      "quasi = presque", "circa = environ", "solo / soltanto = seulement", "completamente = complètement")}
    <p class="attention">⚠️ <b>Molto</b> traduit à la fois « très » et « beaucoup » :<br>
    <i>È <b>molto</b> bello</i> = c'est <b>très</b> beau ; <i>Lavoro <b>molto</b></i> = je travaille <b>beaucoup</b>.<br>
    ⚠️ <b>più</b> s'écrit avec un accent.</p>
    <p>Pour « très / beaucoup », <b>tanto</b> et <b>assai</b> sont aussi acceptés.</p>`,
  items: avecSynonymes([
    "C'est très beau|È [molto] bello",
    "C'est très bon|È [molto] buono",
    "Je travaille beaucoup|Lavoro [molto]",
    "Tu me plais beaucoup|Mi piaci [molto]",
    "Je dors peu|Dormo [poco]",
    "Je parle peu italien|Parlo [poco] italiano",
    "Il mange peu|Mangia [poco]",
    "Je mange trop|Mangio [troppo]",
    "Cela coûte trop cher|Costa [troppo]",
    "Tu parles trop|Parli [troppo]",
    "C'est assez facile|È [abbastanza] facile",
    "J'ai assez mangé|Ho mangiato [abbastanza]",
    "Tu dors assez ?|Dormi [abbastanza]?",
    "Rome est plus grande que Florence|Roma è [più] grande di Firenze",
    "Parle plus lentement|Parla [più] lentamente",
    "Le train est plus rapide|Il treno è [più] veloce",
    "Ce livre est moins cher|Questo libro è [meno] caro",
    "Je suis moins fatigué qu'hier|Sono [meno] stanco di ieri",
    "Tu dois travailler moins|Devi lavorare [meno]",
    "Je suis presque prêt|Sono [quasi] pronto",
    "C'est presque fini|È [quasi] finito",
    "Il est presque midi|È [quasi] mezzogiorno",
    "Il y a environ vingt personnes|Ci sono [circa] venti persone",
    "Cela coûte environ dix euros|Costa [circa] dieci euro",
    "Je veux seulement un café|Voglio [solo] un caffè",
    "J'ai seulement cinq euros|Ho [solo] cinque euro",
    "J'ai complètement oublié|Ho [completamente] dimenticato",
    "Le verre est complètement vide|Il bicchiere è [completamente] vuoto",
  ]),
};

const L9 = {
  id: "av-09",
  titre: "Molto : invariable ou accordé ?",
  bloc: "Quantité et manière",
  choix: ["molto", "molta", "molti", "molte"],
  aide: `
    <p><b>Avec un adjectif, un verbe ou un adverbe</b>, molto ne change jamais (« très », « beaucoup ») :</p>
    <ul>
      <li>È <b>molto</b> bella = elle est très belle</li>
      <li>Sono <b>molto</b> belli = ils sont très beaux</li>
      <li>Mangiano <b>molto</b> = ils mangent beaucoup</li>
    </ul>
    <p><b>Avec un nom</b> (« beaucoup de »), il s'accorde :</p>
    <table class="tableau">
      <tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
      <tr><th>Masculin</th><td><b>molto</b> tempo</td><td><b>molti</b> amici</td></tr>
      <tr><th>Féminin</th><td><b>molta</b> acqua</td><td><b>molte</b> amiche</td></tr>
    </table>
    <p class="attention">💡 « très » → toujours <b>molto</b>. « beaucoup de » → on accorde avec le nom.</p>`,
  items: avecSynonymes([
    "Elle est très belle|È [molto] bella",
    "Ils sont très beaux|Sono [molto] belli",
    "Les filles sont très gentilles|Le ragazze sono [molto] gentili",
    "La maison est très grande|La casa è [molto] grande",
    "Mes sœurs sont très fatiguées|Le mie sorelle sono [molto] stanche",
    "La viande est très bonne|La carne è [molto] buona",
    "Elles travaillent beaucoup|Lavorano [molto]",
    "Maria parle beaucoup|Maria parla [molto]",
    "Tu parles très bien|Parli [molto] bene",
    "J'ai beaucoup de temps|Ho [molto] tempo",
    "Il y a beaucoup de pain|C'è [molto] pane",
    "J'ai beaucoup d'amis|Ho [molti] amici",
    "Il a beaucoup de livres|Ha [molti] libri",
    "Il y a beaucoup d'enfants|Ci sono [molti] bambini",
    "Nous avons beaucoup de problèmes|Abbiamo [molti] problemi",
    "Il y a beaucoup de touristes à Rome|Ci sono [molti] turisti a Roma",
    "J'ai beaucoup d'amies|Ho [molte] amiche",
    "Il y a beaucoup de maisons|Ci sono [molte] case",
    "Elle a beaucoup de chaussures|Ha [molte] scarpe",
    "Tu as beaucoup d'idées|Hai [molte] idee",
    "Il y a beaucoup de personnes|Ci sono [molte] persone",
    "Je bois beaucoup d'eau|Bevo [molta] acqua",
    "J'ai très faim|Ho [molta] fame",
    "Il y a beaucoup de neige|C'è [molta] neve",
    "Il faut beaucoup de patience|Ci vuole [molta] pazienza",
  ]),
};

// ---------- Manière ----------
const L10 = {
  id: "av-10",
  titre: "Bien, mal, mieux, ensemble…",
  bloc: "Quantité et manière",
  choix: ["bene", "male", "meglio", "peggio", "così", "insieme", "piano", "forte", "volentieri"],
  aide: `
    ${vocab("bene = bien", "male = mal", "meglio = mieux", "peggio = pire / plus mal", "così = ainsi / comme ça",
      "insieme = ensemble", "piano = doucement", "forte = fort", "volentieri = volontiers")}
    <p>Les contraires : <b>bene</b> ↔ <b>male</b>, <b>meglio</b> ↔ <b>peggio</b>, <b>piano</b> ↔ <b>forte</b>.</p>
    <p class="attention">⚠️ On ne dit pas « più bene » mais <b>meglio</b>, ni « più male » mais <b>peggio</b>.<br>
    ⚠️ <b>così</b> s'écrit avec un accent.</p>`,
  items: avecSynonymes([
    "Tu parles très bien italien|Parli molto [bene] italiano",
    "Je vais bien, merci|Sto [bene], grazie",
    "J'ai bien dormi|Ho dormito [bene]",
    "Je parle mal italien|Parlo [male] italiano",
    "Aujourd'hui, je me sens mal|Oggi mi sento [male]",
    "Il chante mal|Canta [male]",
    "Aujourd'hui, je vais mieux|Oggi sto [meglio]",
    "Tu cuisines mieux que moi|Cucini [meglio] di me",
    "C'est mieux comme ça|È [meglio] così",
    "Il va plus mal qu'hier|Sta [peggio] di ieri",
    "Je chante plus mal que toi|Canto [peggio] di te",
    "Tant pis pour lui !|[peggio] per lui!",
    "Fais comme ça !|Fai [così]!",
    "C'est ainsi|È [così]",
    "Pourquoi parles-tu comme ça ?|Perché parli [così]?",
    "Allons-y ensemble|Andiamo [insieme]",
    "Nous mangeons ensemble|Mangiamo [insieme]",
    "Ils travaillent ensemble|Lavorano [insieme]",
    "Parle doucement, le bébé dort|Parla [piano], il bambino dorme",
    "Ferme la porte doucement|Chiudi la porta [piano]",
    "Ne crie pas si fort !|Non gridare così [forte]!",
    "Il pleut fort|Piove [forte]",
    "Parle plus fort, s'il te plaît|Parla più [forte], per favore",
    "Je mange volontiers une pizza|Mangio [volentieri] una pizza",
    "Je viendrai volontiers|Verrò [volentieri]",
    "Un café ? Volontiers !|Un caffè? [volentieri]!",
  ]),
};

const L11 = {
  id: "av-11",
  titre: "Former un adverbe en -mente",
  bloc: "Quantité et manière",
  leurres: leurresMente,
  aide: `
    <p>Comme « -ment » en français, l'italien ajoute <b>-mente</b> à l'adjectif :</p>
    <table class="tableau">
      <tr><th>Adjectif en…</th><th>Règle</th><th>Exemple</th></tr>
      <tr><td><b>-o</b></td><td>féminin + mente</td><td>lento → lenta → <b>lentamente</b></td></tr>
      <tr><td><b>-e</b></td><td>+ mente</td><td>veloce → <b>velocemente</b></td></tr>
      <tr><td><b>-le / -re</b></td><td>on enlève le e</td><td>facile → <b>facilmente</b><br>regolare → <b>regolarmente</b></td></tr>
    </table>
    <p>L'adjectif italien est donné entre parenthèses : à toi de former l'adverbe.</p>`,
  items: [
    "Peux-tu parler plus lentement ? (lento)|Puoi parlare più [lentamente]?",
    "Il marche lentement (lento)|Cammina [lentamente]",
    "Il parle clairement (chiaro)|Parla [chiaramente]",
    "Je viendrai sûrement (sicuro)|Verrò [sicuramente]",
    "Certainement, madame ! (certo)|[certamente], signora!",
    "C'est vraiment beau (vero)|È [veramente] bello",
    "J'ai étudié sérieusement (serio)|Ho studiato [seriamente]",
    "J'ai complètement oublié (completo)|Ho [completamente] dimenticato",
    "Il arrive rarement en retard (raro)|Arriva [raramente] in ritardo",
    "Il est parti immédiatement (immediato)|È partito [immediatamente]",
    "C'est absolument vrai (assoluto)|È [assolutamente] vero",
    "Il court rapidement (veloce)|Corre [velocemente]",
    "Récemment, j'ai lu un livre (recente)|[recentemente] ho letto un libro",
    "Ils vivent simplement (semplice)|Vivono [semplicemente]",
    "Il a répondu intelligemment (intelligente)|Ha risposto [intelligentemente]",
    "Il apprend facilement (facile)|Impara [facilmente]",
    "Cela arrive difficilement (difficile)|Succede [difficilmente]",
    "Il pleut probablement (probabile)|[probabilmente] piove",
    "Il répond gentiment (gentile)|Risponde [gentilmente]",
    "Normalement, je dors bien (normale)|[normalmente] dormo bene",
    "Enfin, tu es arrivé ! (finale)|[finalmente] sei arrivato!",
    "Je m'entraîne régulièrement (regolare)|Mi alleno [regolarmente]",
    "J'aime particulièrement ce livre (particolare)|Mi piace [particolarmente] questo libro",
    "Généralement, je dîne à huit heures (generale)|[generalmente] ceno alle otto",
  ],
};

// ---------- Dans la phrase ----------
const L12 = {
  id: "av-12",
  titre: "Oui, non, peut-être…",
  bloc: "Dans la phrase, expressions",
  choix: ["sì", "no", "forse", "davvero", "certamente", "probabilmente", "assolutamente"],
  aide: `
    ${vocab("sì = oui", "no = non", "forse = peut-être", "probabilmente = probablement", "davvero = vraiment",
      "certamente / sicuramente = certainement, sûrement", "assolutamente = absolument")}
    <p class="attention">⚠️ <b>sì</b> (oui) a un accent, sinon <i>si</i> veut dire « se » ou « on ».<br>
    ⚠️ <b>no</b> = non (réponse). Devant un verbe, c'est <b>non</b> : <i>No, <b>non</b> capisco</i>.</p>
    <p><b>Certamente</b> et <b>sicuramente</b> sont acceptés tous les deux.</p>`,
  items: avecSynonymes([
    "Oui, je comprends|[sì], capisco",
    "Oui, merci|[sì], grazie",
    "Je crois que oui|Credo di [sì]",
    "Il a dit oui|Ha detto di [sì]",
    "Non, merci|[no], grazie",
    "Non, je ne veux pas|[no], non voglio",
    "Je crois que non|Credo di [no]",
    "Tu viens ou non ?|Vieni o [no]?",
    "Peut-être demain|[forse] domani",
    "Peut-être que tu as raison|[forse] hai ragione",
    "Il est peut-être malade|[forse] è malato",
    "Peut-être que oui, peut-être que non|[forse] sì, forse no",
    "Vraiment ?|[davvero]?",
    "C'est vraiment beau|È [davvero] bello",
    "Tu pars vraiment ?|Parti [davvero]?",
    "Je suis vraiment fatigué|Sono [davvero] stanco",
    "Certainement !|[certamente]!",
    "Il viendra certainement|Verrà [certamente]",
    "Tu as certainement raison|Hai [certamente] ragione",
    "Il est sûrement à la maison|È [certamente] a casa",
    "Il arrivera probablement demain|Arriverà [probabilmente] domani",
    "Il pleuvra probablement|[probabilmente] pioverà",
    "Il dort probablement|[probabilmente] dorme",
    "C'est absolument vrai|È [assolutamente] vero",
    "Je dois absolument partir|Devo [assolutamente] partire",
    "Tu dois absolument voir ce film|Devi [assolutamente] vedere questo film",
  ]),
};

const L13 = {
  id: "av-13",
  titre: "La négation : non, affatto, neanche…",
  bloc: "Dans la phrase, expressions",
  choix: ["non", "affatto", "neanche", "anche", "mai"],
  aide: `
    <p>Pour dire « ne… pas », on met simplement <b>non</b> devant le verbe :<br>
    <i>Capisco</i> → <i><b>Non</b> capisco</i> (je ne comprends pas).</p>
    ${vocab("non… affatto = ne… pas du tout", "non… per niente = ne… pas du tout", "non… mai = ne… jamais",
      "neanche = même pas / non plus", "anche = aussi / même")}
    <p><b>Affatto</b> et <b>per niente</b> sont acceptés tous les deux.
    <b>Neanche</b>, <b>nemmeno</b> et <b>neppure</b> aussi.</p>
    <p class="attention">⚠️ <b>anche</b> ↔ <b>neanche</b> : <i>anche io</i> = moi aussi, <i>neanche io</i> = moi non plus.<br>
    ⚠️ Après le verbe, il faut garder <b>non</b> devant : <i><b>Non</b> capisco <b>affatto</b></i>.</p>`,
  items: avecSynonymes([
    "Je ne comprends pas|[non] capisco",
    "Je ne veux pas|[non] voglio",
    "Ce n'est pas vrai|[non] è vero",
    "Je ne sais pas|[non] lo so",
    "Tu ne manges pas ?|[non] mangi?",
    "Marco n'est pas ici|Marco [non] è qui",
    "Je ne comprends pas du tout|Non capisco [affatto]",
    "Je n'aime pas du tout ça|Non mi piace [affatto]",
    "Ce n'est pas du tout facile|Non è [affatto] facile",
    "Je ne suis pas du tout fatigué|Non sono [affatto] stanco",
    "Ce n'est pas vrai du tout|Non è [affatto] vero",
    "Moi non plus|[neanche] io",
    "Lui non plus ne vient pas|[neanche] lui viene",
    "Je n'ai même pas mangé|Non ho [neanche] mangiato",
    "Il ne m'a même pas salué|Non mi ha [neanche] salutato",
    "Je n'ai même pas un euro|Non ho [neanche] un euro",
    "Moi aussi|[anche] io",
    "Marco vient aussi|Viene [anche] Marco",
    "Je parle aussi français|Parlo [anche] francese",
    "Je voudrais aussi un café|Vorrei [anche] un caffè",
    "Toi aussi, tu es italien ?|[anche] tu sei italiano?",
    "Je ne mens jamais|Non dico [mai] bugie",
    "Il ne répond jamais|Non risponde [mai]",
    "Nous ne sortons jamais|Non usciamo [mai]",
  ]),
};

const L14 = {
  id: "av-14",
  titre: "Où, quand, comment, pourquoi…",
  bloc: "Dans la phrase, expressions",
  choix: ["dove", "quando", "come", "perché", "quanto", "da dove", "fino a quando", "da quanto tempo"],
  aide: `
    ${vocab("dove = où", "quando = quand", "come = comment", "perché = pourquoi (et parce que)", "quanto = combien",
      "da dove = d'où", "fino a quando = jusqu'à quand", "da quanto tempo = depuis combien de temps")}
    <p class="attention">⚠️ <b>perché</b> s'écrit avec un accent <b>aigu</b> (é). Il sert pour la question et la réponse :<br>
    <i><b>Perché</b> ridi? <b>Perché</b> sono felice.</i></p>
    <p>L'ordre est simple : mot interrogatif + verbe, sans trait d'union ni « est-ce que ».</p>`,
  items: avecSynonymes([
    "Où habites-tu ?|[dove] abiti?",
    "Où vas-tu ?|[dove] vai?",
    "Où sont les clés ?|[dove] sono le chiavi?",
    "Où travailles-tu ?|[dove] lavori?",
    "Quand pars-tu ?|[quando] parti?",
    "Quand arrives-tu ?|[quando] arrivi?",
    "Quand commence le film ?|[quando] comincia il film?",
    "Comment vas-tu ?|[come] stai?",
    "Comment t'appelles-tu ?|[come] ti chiami?",
    "Comment dit-on en italien ?|[come] si dice in italiano?",
    "Pourquoi étudies-tu l'italien ?|[perché] studi italiano?",
    "Pourquoi ris-tu ?|[perché] ridi?",
    "Pourquoi ne manges-tu pas ?|[perché] non mangi?",
    "Combien ça coûte ?|[quanto] costa?",
    "Combien pèses-tu ?|[quanto] pesi?",
    "Combien je vous dois ?|[quanto] Le devo?",
    "D'où viens-tu ?|[da dove] vieni?",
    "D'où part le train ?|[da dove] parte il treno?",
    "D'où viennent-ils ?|[da dove] vengono?",
    "Jusqu'à quand restes-tu ?|[fino a quando] resti?",
    "Jusqu'à quand est-ce ouvert ?|[fino a quando] è aperto?",
    "Jusqu'à quand travailles-tu ?|[fino a quando] lavori?",
    "Depuis combien de temps habites-tu ici ?|[da quanto tempo] abiti qui?",
    "Depuis combien de temps étudies-tu l'italien ?|[da quanto tempo] studi italiano?",
    "Depuis combien de temps attends-tu ?|[da quanto tempo] aspetti?",
  ]),
};

// ---------- Expressions ----------
const L15 = {
  id: "av-15",
  titre: "Heureusement, malheureusement…",
  bloc: "Dans la phrase, expressions",
  choix: ["purtroppo", "per fortuna", "di nuovo", "all'improvviso", "almeno", "per esempio", "allora"],
  aide: `
    ${vocab("purtroppo = malheureusement", "per fortuna = heureusement", "di nuovo = de nouveau",
      "all'improvviso / a un tratto = soudain, tout à coup", "almeno = au moins", "per esempio = par exemple", "allora = alors")}
    <p>Les contraires : <b>per fortuna</b> ↔ <b>purtroppo</b>.</p>
    <p class="attention">⚠️ <b>purtroppo</b> s'écrit en un mot, <b>per fortuna</b> en deux.</p>`,
  items: avecSynonymes([
    "Malheureusement, je ne parle pas italien|[purtroppo] non parlo italiano",
    "Malheureusement, il pleut|[purtroppo] piove",
    "Malheureusement, je ne peux pas venir|[purtroppo] non posso venire",
    "C'est vrai, malheureusement|È vero, [purtroppo]",
    "Heureusement, nous sommes arrivés à temps|[per fortuna] siamo arrivati in tempo",
    "Heureusement, tu es là|[per fortuna] ci sei tu",
    "Heureusement, il ne pleut pas|[per fortuna] non piove",
    "Heureusement, j'ai mon parapluie|[per fortuna] ho l'ombrello",
    "Il pleut de nouveau|Piove [di nuovo]",
    "Je suis de nouveau malade|Sono [di nuovo] malato",
    "J'ai de nouveau perdu les clés|Ho perso [di nuovo] le chiavi",
    "Soudain, il est parti|[all'improvviso] è andato via",
    "Soudain, la lumière s'est éteinte|[all'improvviso] si è spenta la luce",
    "Il s'est mis à pleuvoir tout à coup|Ha cominciato a piovere [all'improvviso]",
    "Dors au moins huit heures|Dormi [almeno] otto ore",
    "Dis-moi au moins ton nom|Dimmi [almeno] il tuo nome",
    "Cela coûte au moins cent euros|Costa [almeno] cento euro",
    "J'aime les fruits, par exemple les pommes|Mi piace la frutta, [per esempio] le mele",
    "Par exemple, demain je suis libre|[per esempio], domani sono libero",
    "Moi, par exemple, je me lève tôt|Io, [per esempio], mi alzo presto",
    "Alors, on y va ?|[allora], andiamo?",
    "Alors, qu'en penses-tu ?|[allora], cosa ne pensi?",
    "Tu es fatigué ? Alors dors !|Sei stanco? [allora] dormi!",
  ]),
};

const L16 = {
  id: "av-16",
  titre: "En réalité, tôt ou tard…",
  bloc: "Dans la phrase, expressions",
  choix: ["in realtà", "in generale", "prima o poi", "a poco a poco", "d'ora in poi", "comunque"],
  aide: `
    ${vocab("in realtà = en réalité", "in generale = en général", "prima o poi = tôt ou tard", "a poco a poco = petit à petit",
      "d'ora in poi = dorénavant", "comunque = de toute façon")}
    <p class="attention">💡 Mot à mot : <b>prima o poi</b> = « avant ou après », <b>d'ora in poi</b> = « de maintenant en après ».<br>
    ⚠️ <b>in realtà</b> a un accent ; <b>d'ora</b> a une apostrophe.</p>`,
  items: avecSynonymes([
    "En réalité, je ne sais pas|[in realtà] non lo so",
    "En réalité, il est français|[in realtà] è francese",
    "En réalité, c'est facile|[in realtà] è facile",
    "En réalité, je suis fatigué|[in realtà] sono stanco",
    "En général, je mange à midi|[in generale] mangio a mezzogiorno",
    "En général, les Italiens aiment le café|[in generale] agli italiani piace il caffè",
    "En général, il fait chaud en été|[in generale] fa caldo d'estate",
    "En général, tout va bien|[in generale] va tutto bene",
    "Tôt ou tard, il reviendra|[prima o poi] tornerà",
    "Tôt ou tard, tu comprendras|[prima o poi] capirai",
    "Tôt ou tard, j'irai en Italie|[prima o poi] andrò in Italia",
    "Cela arrive tôt ou tard|Succede [prima o poi]",
    "Petit à petit, j'apprends l'italien|[a poco a poco] imparo l'italiano",
    "Petit à petit, il va mieux|[a poco a poco] sta meglio",
    "On s'habitue petit à petit|Ci si abitua [a poco a poco]",
    "Petit à petit, tout change|[a poco a poco] cambia tutto",
    "Dorénavant, je me lève tôt|[d'ora in poi] mi alzo presto",
    "Dorénavant, je ne fume plus|[d'ora in poi] non fumo più",
    "Dorénavant, parlons italien|[d'ora in poi] parliamo italiano",
    "Dorénavant, je ferai attention|[d'ora in poi] starò attento",
    "De toute façon, je viens|[comunque] vengo",
    "Merci de toute façon|Grazie [comunque]",
    "De toute façon, il est trop tard|[comunque] è troppo tardi",
    "De toute façon, ce n'est pas grave|[comunque] non è grave",
  ]),
};

const L_REV_QUANTITE = {
  id: "av-rev-quantite",
  revise: ["av-08", "av-09", "av-10", "av-11"],
  titre: "Révision : quantité et manière",
  bloc: "Quantité et manière",
  leurres: leurresAuto,
  aide: `
    <p>Les leçons de quantité et de manière mélangées. À retenir :</p>
    ${vocab("molto, poco = très / beaucoup, peu", "troppo, abbastanza = trop, assez", "più, meno = plus, moins",
      "bene, male = bien, mal", "meglio, peggio = mieux, plus mal", "così, insieme = comme ça, ensemble")}
    <p class="attention">💡 <b>Molto</b> ne change pas devant un adjectif ou après un verbe (<i>molto bella</i>),
    mais s'accorde devant un nom (<i>molta acqua</i>, <i>molti libri</i>).<br>
    💡 En <b>-mente</b> : on part du féminin (lento → lent<b>a</b>mente) ; les adjectifs en <b>-le</b> et <b>-re</b> perdent
    leur <b>-e</b> (facile → facilmente).</p>`,
  items: [], // rempli ci-dessous
};

const L_REV_PHRASE = {
  id: "av-rev-phrase",
  revise: ["av-12", "av-13", "av-14", "av-15", "av-16"],
  titre: "Révision : phrase et expressions",
  bloc: "Dans la phrase, expressions",
  leurres: leurresAuto,
  aide: `
    <p>Oui, non, la négation, les questions et les expressions mélangés. À retenir :</p>
    ${vocab("sì, no, forse = oui, non, peut-être", "non… affatto, neanche = pas du tout, même pas", "dove, quando, come = où, quand, comment",
      "perché = pourquoi / parce que", "purtroppo, per fortuna = malheureusement, heureusement", "in realtà, prima o poi = en réalité, tôt ou tard")}
    <p class="attention">⚠️ Accents : sì, perché, in realtà.</p>`,
  items: [], // rempli ci-dessous
};

const L17 = {
  id: "av-17",
  revise: "tout",
  titre: "Révision générale",
  bloc: "Tout le sujet",
  leurres: leurresAuto,
  aide: `
    <p>Tout le sujet mélangé. Les adverbes à connaître en priorité :</p>
    ${vocab("oggi, ieri, domani = aujourd'hui, hier, demain", "adesso, subito, poi = maintenant, tout de suite, ensuite",
      "già, ancora = déjà, encore", "sempre, spesso, mai = toujours, souvent, jamais", "qui, fuori = ici, dehors",
      "molto, poco, troppo = très / beaucoup, peu, trop", "più, meno = plus, moins", "bene, male = bien, mal",
      "così, insieme = comme ça, ensemble", "forse, solo, anche = peut-être, seulement, aussi")}
    <p class="attention">⚠️ Accents : già, più, così, sì, lì, là, perché, in realtà.</p>`,
  items: [], // rempli ci-dessous
};

const LECONS = [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L_REV_QUANTITE,
  L12, L13, L14, L15, L16, L_REV_PHRASE, L17];
const melange = (lecons) => [...new Set(lecons.flatMap((l) => l.items))];
L7.items = melange([L1, L2, L3, L4, L5, L6]);
L_REV_QUANTITE.items = melange([L8, L9, L10, L11]);
L_REV_PHRASE.items = melange([L12, L13, L14, L15, L16]);
L17.items = melange(LECONS.filter((l) => !l.revise));

// ---------- Leurres ----------
/** Adverbes en -mente : on se trompe sur la voyelle de liaison (lentamente → lentomente, lentemente). */
function leurresMente(reponse) {
  const base = reponse.replace(/mente$/, "");
  const racine = base.replace(/[ae]$/, "");
  const voyelles = racine === base ? ["e", "a"] : ["o", "e", "a", ""];
  return voyelles.map((v) => racine + v + "mente").filter((x) => x !== reponse);
}

/** Révisions : les autres adverbes de la leçon d'où vient la réponse. */
function leurresAuto(reponse) {
  const origine = LECONS.find((l) => l.choix?.includes(reponse)) ||
    LECONS.find((l) => l.choix && l.items.some((t) => t.includes(`[${reponse}/`) || t.includes(`[${reponse}]`)));
  return origine ? origine.choix.filter((c) => c !== reponse) : leurresMente(reponse);
}

export const SUJET = {
  id: "adverbes",
  titre: "Les adverbes",
  description: "oggi, sempre, qui, molto, bene, forse…",
  lecons: LECONS,
  // Pas de « choix avec indice » : le genre ou le singulier n'a pas de sens pour un adverbe.
  types: ["qcm", "trou"],
};
