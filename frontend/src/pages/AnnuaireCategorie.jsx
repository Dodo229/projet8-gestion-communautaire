import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import BandeauPage from "../components/BandeauPage";
import Icone from "../components/Icone";
import CarteProfil from "./recherche/CarteProfil";
import photoCategorie from "../photosCategories";

// Page /categories/:id — RÔLE 5 (Mia) : les profils validés d'une catégorie.
// On utilise la recherche (/profils?categorie_id=...) pour avoir le nom de chaque personne
// et les mêmes cartes que sur la page Recherche.
export default function AnnuaireCategorie() {
  const { id } = useParams();
  const [categorie, setCategorie] = useState(null);
  const [resultat, setResultat] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    setChargement(true);
    Promise.all([
      api.get("/categories"),
      api.get("/profils", { params: { categorie_id: id } }),
    ])
      .then(([reponseCategories, reponseProfils]) => {
        setCategorie(reponseCategories.data.find((c) => String(c.id) === String(id)) || null);
        setResultat(reponseProfils.data);
      })
      .catch(() => setErreur("Impossible de charger les profils."))
      .finally(() => setChargement(false));
  }, [id]);

  const profils = resultat?.data ?? [];

  return (
    <div>
      <BandeauPage
        photo={photoCategorie(categorie?.nom)}
        surtitre="Annuaire"
        titre={categorie?.nom || "Catégorie"}
        texte={categorie?.description || "Les profils validés de cette catégorie."}
      >
        <Link
          to="/annuaire"
          className="group inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-primaire"
        >
          <Icone nom="retour" className="w-4 h-4 transition group-hover:-translate-x-1" />
          Toutes les catégories
        </Link>
      </BandeauPage>

      <div className="max-w-6xl mx-auto px-4 mt-10">
        {erreur && (
          <div className="rounded-2xl border border-danger/30 bg-danger/10 p-5 text-danger">{erreur}</div>
        )}

        {chargement && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-72 rounded-2xl bg-white border border-contour animate-pulse" />
            ))}
          </div>
        )}

        {!chargement && !erreur && (
          <p className="mb-5 text-gris">
            <span className="font-titre text-2xl font-bold text-primaire">{resultat?.total ?? 0}</span>{" "}
            profil{resultat?.total > 1 ? "s" : ""} validé{resultat?.total > 1 ? "s" : ""}
          </p>
        )}

        {!chargement && !erreur && profils.length === 0 && (
          <div className="rounded-2xl bg-white border border-contour text-center py-14 px-6 animate-apparition">
            <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
              <Icone nom="utilisateur" className="w-9 h-9" />
            </div>
            <h2 className="mt-5 text-xl font-bold">Aucun profil validé pour le moment</h2>
            <p className="mt-1 text-gris">Vous exercez dans ce domaine ? Créez votre profil !</p>
            <Link
              to="/inscription"
              className="mt-5 inline-block rounded-full bg-primaire px-6 py-2.5 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5"
            >
              Créer mon profil
            </Link>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profils.map((p, i) => (
            <CarteProfil key={p.id} profil={p} delai={i * 60} />
          ))}
        </div>

        {/* Plus de 12 profils : la suite est dans la recherche */}
        {resultat && resultat.last_page > 1 && (
          <div className="mt-8 text-center">
            <Link
              to={`/recherche?categorie_id=${id}`}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-primaire px-6 py-2.5 font-semibold text-primaire transition hover:bg-primaire hover:text-white"
            >
              Voir les {resultat.total} profils
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
