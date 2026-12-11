import { Link } from "react-router-dom";
import Icone from "../../components/Icone";
import photoCategorie from "../../photosCategories";
import initiales from "./initiales";

// Une carte de résultat : cliquer dessus ouvre le profil complet.
// delai : la carte apparaît un peu après la précédente (effet « en cascade »).
export default function CarteProfil({ profil, delai = 0 }) {
  return (
    <Link
      to={`/profils/${profil.id}`}
      className="group flex flex-col h-full rounded-2xl bg-white border border-contour shadow-sm overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-primaire/30 animate-apparition"
      style={{ animationDelay: `${delai}ms` }}
    >
      {/* Bandeau avec la photo de la catégorie */}
      <div className="relative h-24 overflow-hidden bg-primaire">
        <img
          src={photoCategorie(profil.categorie)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition duration-700 group-hover:scale-110 group-hover:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primaire-fonce/80 to-primaire/20" />
        {profil.categorie && (
          <span className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold text-primaire">
            {profil.categorie}
          </span>
        )}
      </div>

      <div className="relative flex-1 flex flex-col px-5 pb-5">
        {/* La photo de l'usager (ou ses initiales s'il n'en a pas), qui chevauche le bandeau */}
        <div className="-mt-9 w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-accent to-[#f5cf55] text-texte ring-4 ring-white shadow-lg font-titre font-bold text-2xl flex items-center justify-center overflow-hidden transition duration-300 group-hover:rotate-6 group-hover:scale-105">
          {profil.photo ? (
            <img src={profil.photo} alt={profil.nom} className="w-full h-full object-cover" />
          ) : (
            initiales(profil.nom)
          )}
        </div>

        <h3 className="mt-3 text-lg font-bold leading-tight">{profil.nom}</h3>
        <p className="text-gris font-semibold">{profil.metier}</p>

        <div className="mt-4 space-y-1.5 text-sm text-gris">
          <p className="flex items-center gap-2">
            <Icone nom="lieu" className="w-4 h-4 text-primaire" />
            {profil.localisation}
          </p>
          <p className="flex items-center gap-2">
            <Icone nom="diplome" className="w-4 h-4 text-primaire" />
            {profil.niveau_etude}
            {profil.secteur && <span className="text-contour">•</span>}
            {profil.secteur}
          </p>
        </div>

        <span className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-bold text-primaire">
          Voir le profil
          <Icone nom="fleche" className="w-4 h-4 transition duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}
