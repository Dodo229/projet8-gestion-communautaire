import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import BoutonDeconnexion from "./BoutonDeconnexion";

// Barre de navigation Adtatis, en haut de toutes les pages.
// - Sur ordinateur : une barre blanche horizontale.
// - Sur téléphone : un bouton ☰ qui ouvre un menu latéral vert à gauche.
// NavLink sait si on est sur sa page : on s'en sert pour mettre en valeur le lien actif.

// Petites icônes dessinées en SVG (pas de fichier image à charger)
const icones = {
  accueil: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  annuaire: "M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM8 8h7M8 12h7",
  recherche: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  actualites: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5",
  admin: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  compte: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
};

function Icone({ nom }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icones[nom]} />
    </svg>
  );
}

// Lien de la barre ordinateur
function styleLien({ isActive }) {
  return `px-3 py-2 rounded-lg font-semibold transition ${
    isActive
      ? "bg-primaire-clair text-primaire"
      : "text-texte hover:text-primaire"
  }`;
}

// Lien du menu latéral (téléphone) : l'onglet actif prend la couleur du fond de page
// et s'arrondit à gauche, comme s'il « sortait » du menu vers la page.
function styleLienLateral({ isActive }) {
  return `flex items-center gap-4 py-3 pl-6 pr-4 ml-4 rounded-l-full font-semibold uppercase tracking-wide text-sm transition ${
    isActive
      ? "bg-fond text-primaire"
      : "text-white/90 hover:text-white hover:bg-white/10"
  }`;
}

export default function Menu() {
  // Le jeton et le rôle sont enregistrés par la page Connexion (Oremus) : 'admin' ou 'usager'
  const connecte = Boolean(localStorage.getItem("token"));
  const role = localStorage.getItem("role");
  const [ouvert, setOuvert] = useState(false); // menu latéral ouvert ou fermé (téléphone)

  const liens = [
    { to: "/", label: "Accueil", icone: "accueil" },
    { to: "/annuaire", label: "Annuaire", icone: "annuaire" },
    { to: "/recherche", label: "Recherche", icone: "recherche" },
    { to: "/actualites", label: "Actualités", icone: "actualites" },
  ];
  // Le lien admin n'apparaît que pour un admin connecté
  if (role === "admin")
    liens.push({ to: "/admin", label: "Espace admin", icone: "admin" });

  const fermer = () => setOuvert(false);

  return (
    <>
      <header className="bg-white border-b border-contour sticky top-0 z-20">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* ---------- Logo ---------- */}
          <Link to="/" className="flex items-center gap-2" onClick={fermer}>
            <span className="w-9 h-9 rounded-lg bg-primaire text-white font-titre font-bold flex items-center justify-center">
              A
            </span>
            <span className="font-titre font-bold text-xl text-primaire">
              Adtatis
            </span>
          </Link>

          {/* ---------- Liens (ordinateur) ---------- */}
          <div className="hidden md:flex items-center gap-1">
            {liens.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={styleLien}
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* ---------- Boutons de droite (ordinateur) ---------- */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to={connecte ? "/mon-profil" : "/connexion"}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                connecte
                  ? "border border-primaire text-primaire hover:bg-primaire hover:text-white"
                  : "bg-primaire text-white hover:bg-primaire-fonce"
              }`}
            >
              {connecte ? "Mon profil" : "Connexion"}
            </Link>
            {connecte && (
              <BoutonDeconnexion className="px-4 py-2 rounded-lg font-semibold text-texte hover:text-primaire transition" />
            )}
          </div>

          {/* ---------- Bouton ☰ (téléphone) ---------- */}
          <button
            className="md:hidden w-10 h-10 rounded-lg bg-primaire text-white text-xl flex items-center justify-center"
            onClick={() => setOuvert(true)}
            aria-label="Ouvrir le menu"
          >
            ☰
          </button>
        </nav>
      </header>

      {/* ---------- Menu latéral (téléphone) ---------- */}
      {/* Fond sombre derrière le menu : un clic dessus ferme le menu */}
      <div
        className={`md:hidden fixed inset-0 z-30 bg-black/40 transition-opacity ${
          ouvert ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={fermer}
      />

      <aside
        className={`md:hidden fixed top-0 left-0 bottom-0 z-40 w-72 bg-primaire flex flex-col transition-transform duration-300 ${
          ouvert ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!ouvert}
      >
        {/* Bouton retour, en haut à gauche */}
        <button
          className="m-4 w-11 h-11 rounded-xl bg-primaire-fonce text-white text-xl flex items-center justify-center"
          onClick={fermer}
          aria-label="Fermer le menu"
        >
          ←
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center gap-2 pb-8">
          <span className="w-20 h-20 rounded-full bg-white text-primaire font-titre font-bold text-4xl flex items-center justify-center">
            A
          </span>
          <span className="font-titre font-bold text-2xl text-white">
            Adtatis
          </span>
        </div>

        {/* Liens */}
        <nav className="flex flex-col gap-1">
          {liens.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={styleLienLateral}
              onClick={fermer}
            >
              <Icone nom={l.icone} />
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to={connecte ? "/mon-profil" : "/connexion"}
            className={styleLienLateral}
            onClick={fermer}
          >
            <Icone nom="compte" />
            {connecte ? "Mon profil" : "Connexion"}
          </NavLink>
          {connecte && (
            <BoutonDeconnexion className="py-3 pl-6 pr-4 ml-4 text-left font-semibold uppercase tracking-wide text-sm text-white/90 hover:text-white" />
          )}
        </nav>

        <p className="mt-auto p-6 text-xs text-white/60">
          Plateforme de la Mairie
        </p>
      </aside>
    </>
  );
}
