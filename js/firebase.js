// Accès à Firebase : compte superviseur (Auth), joueurs et parties (Firestore).

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth, connectAuthEmulator, onAuthStateChanged, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, sendPasswordResetEmail,
  EmailAuthProvider, reauthenticateWithCredential,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore, connectFirestoreEmulator, doc, setDoc, collection, addDoc, getDocs,
  query, orderBy, serverTimestamp, updateDoc, writeBatch,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Cette configuration n'est pas secrète : la sécurité est assurée par firestore.rules.
const config = {
  apiKey: "AIzaSyDE4RnckIpzNakTPTl9cqcqEb4o_Z0zYvg",
  authDomain: "italiano-lessons.firebaseapp.com",
  projectId: "italiano-lessons",
  storageBucket: "italiano-lessons.firebasestorage.app",
  messagingSenderId: "1091252175680",
  appId: "1:1091252175680:web:923c591ce17e747b5cb0a5",
};

const app = initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);
auth.languageCode = "fr";

// Émulateurs locaux (tests) : ouvrir http://localhost:8000/?emu=1
export const EMULATEUR = location.hostname === "localhost" && new URLSearchParams(location.search).has("emu");
if (EMULATEUR) {
  connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "localhost", 8080);
}

// ---------- Compte superviseur ----------
// Pendant la création d'un compte, Firebase signale la connexion avant que le premier
// joueur soit enregistré : on attend la fin de la création avant de prévenir l'interface.
let creationEnCours = null;

export function ecouterConnexion(rappel) {
  return onAuthStateChanged(auth, async (user) => {
    if (creationEnCours) await creationEnCours.catch(() => {});
    rappel(user);
  });
}

export function creerCompte(email, motDePasse, premierJoueur) {
  creationEnCours = (async () => {
    const { user } = await createUserWithEmailAndPassword(auth, email, motDePasse);
    await setDoc(doc(db, "comptes", user.uid), { email, creeLe: serverTimestamp() });
    await ajouterJoueur(user.uid, { ...premierJoueur, superviseur: true });
    return user;
  })();
  return creationEnCours.finally(() => { creationEnCours = null; });
}

export const connecter = (email, motDePasse) => signInWithEmailAndPassword(auth, email, motDePasse);
export const deconnecter = () => signOut(auth);
export const reinitialiserMotDePasse = (email) => sendPasswordResetEmail(auth, email);

/** Vérifie le mot de passe du superviseur, déjà connecté (rejette s'il est faux). */
export const verifierMotDePasse = (motDePasse) =>
  reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, motDePasse));

/** Message d'erreur Firebase en français. */
export function messageErreur(err) {
  const code = err?.code || "";
  const messages = {
    "auth/invalid-email": "Adresse e-mail invalide.",
    "auth/missing-password": "Indique un mot de passe.",
    "auth/weak-password": "Mot de passe trop court (6 caractères minimum).",
    "auth/email-already-in-use": "Un compte existe déjà avec cette adresse.",
    "auth/invalid-credential": "E-mail ou mot de passe incorrect.",
    "auth/wrong-password": "E-mail ou mot de passe incorrect.",
    "auth/user-not-found": "Aucun compte avec cette adresse.",
    "auth/too-many-requests": "Trop d'essais. Réessaie dans quelques minutes.",
    "auth/network-request-failed": "Pas de connexion internet.",
    "auth/configuration-not-found": "La connexion par e-mail n'est pas encore activée dans Firebase.",
    "auth/operation-not-allowed": "La connexion par e-mail n'est pas encore activée dans Firebase.",
    "permission-denied": "Accès refusé par la base de données.",
  };
  return messages[code] || err?.message || String(err);
}

// ---------- Joueurs ----------
export async function listerJoueurs(uid) {
  const snap = await getDocs(query(collection(db, "comptes", uid, "joueurs"), orderBy("creeLe")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function ajouterJoueur(uid, { nom, avatar, superviseur = false }) {
  const ref = await addDoc(collection(db, "comptes", uid, "joueurs"), {
    nom: nom.trim(), avatar, superviseur, creeLe: serverTimestamp(),
  });
  return { id: ref.id, nom: nom.trim(), avatar, superviseur };
}

const refJoueur = (uid, id) => doc(db, "comptes", uid, "joueurs", id);

/** Change le nom, l'avatar, la tenue… d'un joueur. */
export const modifierJoueur = (uid, id, champs) => updateDoc(refJoueur(uid, id), champs);

/**
 * Cadeau d'un joueur à un autre : tout est enregistré ensemble, ou rien.
 * quoi : { pieces } ou { objet } ; champs : changements du donneur (s'il portait l'objet).
 */
export async function offrir(uid, de, a, quoi, champs = null) {
  const date = Date.now();
  const don = { genre: "don", ...quoi, a: a.id, aNom: a.nom, date };
  const lot = writeBatch(db);
  lot.set(doc(collection(refJoueur(uid, de.id), "mouvements")), don);
  lot.set(doc(collection(refJoueur(uid, a.id), "mouvements")), { genre: "recu", ...quoi, de: de.id, deNom: de.nom, date });
  if (champs) lot.update(refJoueur(uid, de.id), champs);
  await lot.commit();
  return don;
}

// ---------- Parties et mouvements de pièces d'un joueur ----------
export function stockageJoueur(uid, joueurId) {
  const parties = collection(db, "comptes", uid, "joueurs", joueurId, "parties");
  const mouvements = collection(refJoueur(uid, joueurId), "mouvements");
  return {
    async chargerMouvements() {
      const snap = await getDocs(query(mouvements, orderBy("date")));
      return snap.docs.map((d) => d.data());
    },
    async ajouterMouvement(mouvement) {
      await addDoc(mouvements, mouvement);
    },
    async chargerParties() {
      const snap = await getDocs(query(parties, orderBy("date")));
      return snap.docs.map((d) => d.data());
    },
    async ajouterPartie(partie) {
      await addDoc(parties, partie);
    },
  };
}
