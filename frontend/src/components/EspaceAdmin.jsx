import { NavLink, Outlet } from "react-router-dom";
import Icone from "./Icone";

// Mise en page commune de toutes les pages /admin :
// un bandeau « Espace administration » avec des onglets, puis la page choisie (<Outlet />).
// Pour ajouter une page admin : ajouter une ligne ici ET une route dans App.jsx.
const ONGLETS = [
  { to: "/admin", label: "Tableau de bord", icone: "graphique", fin: true },
  { to: "/admin/profils", label: "Profils", icone: "utilisateur" },
  { to: "/admin/categories", label: "Catégories", icone: "grille" },
  { to: "/admin/annonces", label: "Annonces", icone: "megaphone" },
  { to: "/admin/newsletter", label: "Newsletter", icone: "message" },
  { to: "/admin/comptes", label: "Comptes", icone: "bouclier" },
  { to: "/admin/journal", label: "Journal", icone: "calendrier" },
];

export default function EspaceAdmin() {
  return (
    <div>
      <section className="relative overflow-hidden bg-primaire-fonce">
        <span className="absolute -right-16 -top-20 w-64 h-64 rounded-full bg-white/5 animate-derive" />
        <span
          className="absolute right-1/3 -bottom-10 w-24 h-24 rounded-full bg-accent/20 animate-derive"
          style={{ animationDelay: "-5s" }}
        />
        <div className="relative max-w-6xl mx-auto px-4 pt-8">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            <Icone nom="bouclier" className="w-4 h-4" />
            Espace administration
          </p>

          {/* Onglets (défilent horizontalement sur téléphone) */}
          <nav className="mt-4 flex gap-1 overflow-x-auto [scrollbar-width:none]">
            {ONGLETS.map((o) => (
              <NavLink
                key={o.to}
                to={o.to}
                end={o.fin}
                className={({ isActive }) =>
                  `shrink-0 flex items-center gap-2 rounded-t-2xl px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-fond text-primaire shadow-[0_-4px_12px_rgba(0,0,0,0.08)]"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                <Icone nom={o.icone} className="w-4 h-4" />
                {o.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </section>

      {/* La page admin choisie s'affiche ici */}
      <div className="animate-apparition">
        <Outlet />
      </div>
    </div>
  );
}
