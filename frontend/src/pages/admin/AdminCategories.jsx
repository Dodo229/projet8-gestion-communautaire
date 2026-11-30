import { useState, useEffect } from "react";
import api from "../../api";
import Icone from "../../components/Icone";
import photoCategorie from "../../photosCategories";

// Page /admin/categories — RÔLE 5 (Mia) : ajouter, renommer et supprimer les catégories

function lireErreur(err, defaut) {
  const data = err.response && err.response.data;
  if (data && data.errors && data.errors.nom) return data.errors.nom[0];
  if (data && data.message) return data.message;
  return defaut;
}

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");
  const [nouveauNom, setNouveauNom] = useState("");
  const [editionId, setEditionId] = useState(null);
  const [editionNom, setEditionNom] = useState("");
  const [aSupprimer, setASupprimer] = useState(null); // id de la catégorie en attente de confirmation

  function charger() {
    api
      .get("/categories")
      .then((reponse) => setCategories(reponse.data))
      .catch(() => setErreur("Impossible de charger les catégories."))
      .finally(() => setChargement(false));
  }

  useEffect(() => {
    charger();
  }, []);

  function effacerMessages() {
    setErreur("");
    setSucces("");
  }

  function ajouter(e) {
    e.preventDefault();
    effacerMessages();
    api
      .post("/admin/categories", { nom: nouveauNom })
      .then(() => {
        setNouveauNom("");
        setSucces("Catégorie ajoutée.");
        charger();
      })
      .catch((err) => setErreur(lireErreur(err, "Impossible d'ajouter la catégorie.")));
  }

  function renommer(e, id) {
    e.preventDefault();
    effacerMessages();
    api
      .put(`/admin/categories/${id}`, { nom: editionNom })
      .then(() => {
        setEditionId(null);
        setSucces("Catégorie renommée.");
        charger();
      })
      .catch((err) => setErreur(lireErreur(err, "Impossible de renommer la catégorie.")));
  }

  function supprimer(id) {
    effacerMessages();
    setASupprimer(null);
    api
      .delete(`/admin/categories/${id}`)
      .then(() => {
        setSucces("Catégorie supprimée.");
        charger();
      })
      .catch((err) => setErreur(lireErreur(err, "Impossible de supprimer la catégorie.")));
  }

  const total = categories.reduce((somme, c) => somme + c.profils_count, 0);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* En-tête */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Catégories</h1>
          <p className="mt-1 text-gris">
            {categories.length} catégories · {total} profils validés au total
          </p>
        </div>
      </div>

      {/* Ajouter une catégorie */}
      <form
        onSubmit={ajouter}
        className="flex flex-col sm:flex-row gap-3 rounded-2xl bg-white border border-contour p-4 shadow-sm"
      >
        <div className="flex-1 flex items-center gap-3 rounded-xl bg-fond px-4">
          <Icone nom="grille" className="w-5 h-5 text-primaire" />
          <input
            type="text"
            value={nouveauNom}
            onChange={(e) => setNouveauNom(e.target.value)}
            placeholder="Nom de la nouvelle catégorie (ex. Agriculteurs)"
            className="flex-1 bg-transparent py-3 outline-none"
            required
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
        >
          + Ajouter
        </button>
      </form>

      {/* Messages */}
      {erreur && (
        <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger animate-apparition">{erreur}</p>
      )}
      {succes && (
        <p className="rounded-xl bg-primaire-clair px-4 py-3 font-semibold text-primaire animate-apparition">✓ {succes}</p>
      )}

      {chargement && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-white border border-contour animate-pulse" />
          ))}
        </div>
      )}

      {/* Les catégories */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <article
            key={c.id}
            className="group rounded-2xl bg-white border border-contour shadow-sm overflow-hidden transition duration-300 hover:shadow-xl hover:-translate-y-1 animate-apparition"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {/* Bandeau photo */}
            <div className="relative h-20 overflow-hidden bg-primaire">
              <img
                src={photoCategorie(c.nom)}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-60 transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primaire-fonce/80 to-transparent" />
              <span className="absolute left-4 bottom-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-texte">
                {c.profils_count} profil{c.profils_count > 1 ? "s" : ""}
              </span>
            </div>

            <div className="p-4">
              {editionId === c.id ? (
                /* Mode « renommer » */
                <form onSubmit={(e) => renommer(e, c.id)} className="space-y-3">
                  <input
                    type="text"
                    value={editionNom}
                    onChange={(e) => setEditionNom(e.target.value)}
                    className="champ"
                    autoFocus
                    required
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 rounded-lg bg-primaire py-2 text-sm font-semibold text-white transition hover:bg-primaire-fonce"
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditionId(null)}
                      className="flex-1 rounded-lg border border-contour py-2 text-sm font-semibold text-gris transition hover:bg-fond"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              ) : aSupprimer === c.id ? (
                /* Confirmation avant suppression */
                <div className="space-y-3">
                  <p className="text-sm">
                    Supprimer <strong>{c.nom}</strong> ?
                    {c.profils_count > 0 && (
                      <span className="block text-danger">
                        {c.profils_count} profil{c.profils_count > 1 ? "s" : ""} n'aur{c.profils_count > 1 ? "ont" : "a"} plus de catégorie.
                      </span>
                    )}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => supprimer(c.id)}
                      className="flex-1 rounded-lg bg-danger py-2 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      Oui, supprimer
                    </button>
                    <button
                      onClick={() => setASupprimer(null)}
                      className="flex-1 rounded-lg border border-contour py-2 text-sm font-semibold text-gris transition hover:bg-fond"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              ) : (
                /* Affichage normal */
                <>
                  <h2 className="text-lg font-bold leading-tight">{c.nom}</h2>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => {
                        effacerMessages();
                        setEditionId(c.id);
                        setEditionNom(c.nom);
                      }}
                      className="flex-1 rounded-lg border-2 border-primaire-clair py-2 text-sm font-semibold text-primaire transition hover:bg-primaire hover:border-primaire hover:text-white active:scale-95"
                    >
                      Renommer
                    </button>
                    <button
                      onClick={() => {
                        effacerMessages();
                        setASupprimer(c.id);
                      }}
                      className="flex-1 rounded-lg border-2 border-danger/20 py-2 text-sm font-semibold text-danger transition hover:bg-danger hover:border-danger hover:text-white active:scale-95"
                    >
                      Supprimer
                    </button>
                  </div>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
