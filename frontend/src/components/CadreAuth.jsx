import { useState } from "react";
import { Link } from "react-router-dom";
import BullesFlottantes from "./BullesFlottantes";

// Cadre commun des pages Connexion, Inscription et mot de passe.
// À gauche (ordinateur) : un panneau vert avec le logo et un message.
// À droite : le formulaire, dans une carte blanche.
// Usage : <CadreAuth titre="Connexion" sousTitre="...">...formulaire...</CadreAuth>
export default function CadreAuth({ titre, sousTitre, children, bas }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-2xl shadow-xl border border-contour overflow-hidden animate-apparition">
        {/* ---------- Panneau vert (ordinateur) ---------- */}
        <div className="relative hidden md:flex flex-col justify-between p-10 bg-primaire-fonce text-white overflow-hidden">
          {/* Photo derrière, à peine visible, sous un verre vert dépoli */}
          <img
            src="/images/equipe.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primaire/90 via-primaire-fonce/85 to-primaire-fonce/95 backdrop-blur-sm" />
          {/* Bulles qui flottent par-dessus */}
          <BullesFlottantes />

          <Link to="/" className="relative flex items-center gap-3">
            <img src="/logo-blanc.png" alt="" className="w-12 h-12" />
            <span className="font-titre font-bold text-2xl">Adtatis</span>
          </Link>

          <div className="relative">
            <p className="font-titre text-3xl font-bold leading-snug">
              Faites connaître votre talent à toute la commune.
            </p>
            <ul className="mt-6 space-y-3 text-white/90">
              <Avantage>Un profil gratuit, validé par la mairie</Avantage>
              <Avantage>Visible par les habitants et les entreprises</Avantage>
              <Avantage>Vos données restent les vôtres</Avantage>
            </ul>
          </div>

          <p className="relative text-sm text-white/60">Plateforme de la Mairie</p>
        </div>

        {/* ---------- Formulaire ---------- */}
        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <img src="/logo.png" alt="" className="w-14 h-14 mb-4 md:hidden" />
          <h1 className="text-3xl font-bold">{titre}</h1>
          {sousTitre && <p className="mt-2 text-gris">{sousTitre}</p>}
          <div className="mt-8">{children}</div>
          {bas && <div className="mt-6 text-center text-gris">{bas}</div>}
        </div>
      </div>
    </div>
  );
}

function Avantage({ children }) {
  return (
    <li className="flex items-center gap-3">
      <span className="w-6 h-6 rounded-full bg-accent text-texte text-sm font-bold flex items-center justify-center shrink-0">
        ✓
      </span>
      {children}
    </li>
  );
}

// Un champ avec son étiquette au-dessus.
// Pour un mot de passe, un bouton « Afficher » permet de voir ce qu'on tape.
export function Champ({ label, type = "text", ...props }) {
  const [visible, setVisible] = useState(false);
  const estMotDePasse = type === "password";

  return (
    <label className="block">
      <span className="block mb-1.5 text-sm font-semibold text-texte">{label}</span>
      <span className="relative block">
        <input
          type={estMotDePasse && visible ? "text" : type}
          className={`champ py-3 transition focus:shadow-md ${estMotDePasse ? "pr-20" : ""}`}
          {...props}
        />
        {estMotDePasse && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-primaire hover:underline"
          >
            {visible ? "Masquer" : "Afficher"}
          </button>
        )}
      </span>
    </label>
  );
}

// Message de succès (vert) ou d'erreur (rouge)
export function Message({ erreur, children }) {
  if (!children) return null;
  return (
    <p
      className={`rounded-lg px-4 py-3 text-sm animate-apparition ${
        erreur ? "bg-danger/10 text-danger" : "bg-primaire-clair text-primaire"
      }`}
    >
      {children}
    </p>
  );
}

// Gros bouton vert du formulaire
export function BoutonEnvoyer({ chargement, texte, texteChargement }) {
  return (
    <button
      type="submit"
      disabled={chargement}
      className="w-full rounded-lg bg-primaire py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:hover:translate-y-0"
    >
      {chargement ? texteChargement : texte}
    </button>
  );
}
