import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Apparition from "../components/Apparition";
import BandeauPage from "../components/BandeauPage";
import CarteCategorie from "../components/CarteCategorie";

// Page /annuaire — RÔLE 5 (Mia) : toutes les catégories de l'annuaire
export default function Accueil() {
  const [categories, setCategories] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    api
      .get("/categories")
      .then((reponse) => setCategories(reponse.data))
      .catch(() => setErreur("Impossible de charger les catégories."))
      .finally(() => setChargement(false));
  }, []);

  const total = categories.reduce((somme, c) => somme + c.profils_count, 0);

  return (
    <div>
      <BandeauPage
        photo="/images/menuisier.jpg"
        surtitre="Annuaire de la communauté"
        titre="Explorez les talents par catégorie"
        texte="Artisans, commerçants, cadres, entrepreneurs : choisissez une catégorie pour découvrir les profils validés par la mairie."
      >
        {!chargement && !erreur && (
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 border border-white/20 px-4 py-2 backdrop-blur">
              <strong className="text-accent">{categories.length}</strong> catégories
            </span>
            <span className="rounded-full bg-white/10 border border-white/20 px-4 py-2 backdrop-blur">
              <strong className="text-accent">{total}</strong> profils validés
            </span>
          </div>
        )}
      </BandeauPage>

      <div className="max-w-6xl mx-auto px-4 mt-12">
        {erreur && (
          <div className="rounded-2xl border border-danger/30 bg-danger/10 p-5 text-danger">{erreur}</div>
        )}

        {/* Pendant le chargement : des cartes grises qui « clignotent » */}
        {chargement && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 rounded-2xl bg-primaire-clair animate-pulse" />
            ))}
          </div>
        )}

        {!chargement && !erreur && categories.length === 0 && (
          <p className="text-center text-gris py-10">Aucune catégorie pour le moment.</p>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Apparition key={c.id} delai={(i % 3) * 100}>
              <CarteCategorie categorie={c} grande />
            </Apparition>
          ))}
        </div>

        {/* Appel vers la recherche */}
        {!chargement && !erreur && (
          <Apparition className="mt-14">
            <div className="rounded-3xl bg-white border border-contour p-8 text-center shadow-sm">
              <h2 className="text-2xl font-bold">Vous cherchez quelqu'un en particulier ?</h2>
              <p className="mt-2 text-gris">Cherchez directement par nom, métier ou compétence.</p>
              <Link
                to="/recherche"
                className="group mt-5 inline-flex items-center gap-2 rounded-full bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
              >
                Aller à la recherche
                <span className="transition group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Apparition>
        )}
      </div>
    </div>
  );
}
