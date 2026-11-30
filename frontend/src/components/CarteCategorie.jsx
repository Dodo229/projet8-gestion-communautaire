import { Link } from "react-router-dom";
import photoCategorie from "../photosCategories";

// Carte d'une catégorie avec sa photo. Au survol : la photo zoome et la carte se soulève.
// grande : carte plus haute (page Annuaire)
export default function CarteCategorie({ categorie: c, grande = false }) {
  return (
    <Link
      to={`/categories/${c.id}`}
      className={`group relative block ${grande ? "h-80" : "h-64"} rounded-2xl overflow-hidden shadow-md bg-primaire transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl`}
    >
      <img
        src={photoCategorie(c.nom)}
        alt=""
        className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primaire-fonce via-primaire-fonce/40 to-transparent transition duration-300 group-hover:via-primaire-fonce/60" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="inline-block rounded-full bg-accent text-texte text-xs font-bold px-3 py-1">
          {c.profils_count} profil{c.profils_count > 1 ? "s" : ""}
        </span>
        <h3 className="mt-2 text-xl font-bold leading-tight" style={{ color: "white" }}>
          {c.nom}
        </h3>
        {/* La description apparaît au survol (seulement sur les grandes cartes) */}
        {grande && c.description && (
          <p className="mt-1 text-sm text-white/80 line-clamp-2 max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">
            {c.description}
          </p>
        )}
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-white/80 transition group-hover:text-accent">
          Découvrir <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
