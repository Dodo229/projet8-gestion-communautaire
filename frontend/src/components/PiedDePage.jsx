import { Link } from 'react-router-dom';

// Pied de page Adtatis, en bas de toutes les pages.
export default function PiedDePage() {
  return (
    <footer className="mt-16 bg-primaire text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo-blanc.png" alt="" className="h-10 w-10" />
            <p className="font-titre font-bold text-xl">Adtatis</p>
          </div>
          <p className="mt-2 text-sm text-white/80">
            L'annuaire des cadres, artisans, commerçants et entrepreneurs de la commune.
          </p>
        </div>

        <div>
          <p className="font-semibold">Explorer</p>
          <ul className="mt-2 space-y-1 text-sm text-white/80">
            <li><Link to="/annuaire" className="hover:text-white">Annuaire</Link></li>
            <li><Link to="/recherche" className="hover:text-white">Rechercher un profil</Link></li>
            <li><Link to="/actualites" className="hover:text-white">Actualités</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">Votre compte</p>
          <ul className="mt-2 space-y-1 text-sm text-white/80">
            <li><Link to="/inscription" className="hover:text-white">Créer mon profil</Link></li>
            <li><Link to="/connexion" className="hover:text-white">Connexion</Link></li>
            <li><Link to="/confidentialite" className="hover:text-white">Confidentialité</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20">
        <p className="max-w-6xl mx-auto px-4 py-4 text-sm text-white/70">
          © 2026 Adtatis — Plateforme de gestion communautaire de la Mairie
        </p>
      </div>
    </footer>
  );
}
