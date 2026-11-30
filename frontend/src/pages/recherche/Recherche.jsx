import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api";
import BullesFlottantes from "../../components/BullesFlottantes";
import Icone from "../../components/Icone";
import CarteProfil from "./CarteProfil";

// Page /recherche — RÔLE 4 (Jean-Pierre)
// Les filtres sont gardés dans l'adresse (?q=menuisier&secteur=Artisanat&page=2) :
// on peut donc partager le lien d'une recherche, et le bouton « retour » du navigateur fonctionne.

// Idées de recherche proposées sous la barre
const SUGGESTIONS = ["Menuisier", "Comptable", "Couturière", "Développeur", "Tissus", "Ingénieur"];

export default function Recherche() {
  const [params, setParams] = useSearchParams();
  const [texte, setTexte] = useState(params.get("q") || ""); // ce qui est tapé dans la barre
  const [filtres, setFiltres] = useState({ categories: [], secteurs: [], niveaux: [], localisations: [] });
  const [resultat, setResultat] = useState(null); // la réponse paginée de Laravel
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [filtresOuverts, setFiltresOuverts] = useState(false); // panneau des filtres sur téléphone

  // 1. Les choix des listes déroulantes : chargés une seule fois, à l'ouverture
  useEffect(() => {
    api.get("/profils/filtres").then((rep) => setFiltres(rep.data)).catch(() => {});
  }, []);

  // 2. Les résultats : rechargés chaque fois que l'adresse (les filtres) change
  useEffect(() => {
    api
      .get("/profils", { params: Object.fromEntries(params) })
      .then((rep) => {
        setResultat(rep.data);
        setErreur("");
      })
      .catch(() => setErreur("Impossible de charger les profils. Le serveur Laravel est-il lancé ?"))
      .finally(() => setChargement(false));
  }, [params]);

  // Met à jour l'adresse et affiche le chargement
  function appliquer(suivant) {
    setChargement(true);
    setParams(suivant);
  }

  // Change un filtre dans l'adresse (et revient à la page 1)
  function changer(nom, valeur) {
    const suivant = new URLSearchParams(params);
    if (valeur) suivant.set(nom, valeur);
    else suivant.delete(nom);
    suivant.delete("page");
    appliquer(suivant);
  }

  function chercher(e) {
    e.preventDefault(); // empêche la page de se recharger
    changer("q", texte.trim());
  }

  function suggestion(mot) {
    setTexte(mot);
    changer("q", mot);
  }

  function reinitialiser() {
    setTexte("");
    appliquer({});
  }

  function allerPage(numero) {
    const suivant = new URLSearchParams(params);
    suivant.set("page", numero);
    appliquer(suivant);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const profils = resultat?.data ?? [];
  const categorieActive = params.get("categorie_id") || "";

  // Les filtres actifs, affichés en petites étiquettes qu'on peut retirer
  const nomCategorie = filtres.categories.find((c) => String(c.id) === categorieActive)?.nom;
  const actifs = [
    params.get("q") && { cle: "q", texte: `« ${params.get("q")} »` },
    categorieActive && { cle: "categorie_id", texte: nomCategorie || "Catégorie" },
    params.get("secteur") && { cle: "secteur", texte: params.get("secteur") },
    params.get("niveau_etude") && { cle: "niveau_etude", texte: params.get("niveau_etude") },
    params.get("localisation") && { cle: "localisation", texte: params.get("localisation") },
  ].filter(Boolean);

  return (
    <div>
      {/* ---------- Bandeau de recherche ---------- */}
      <section className="relative overflow-hidden bg-primaire-fonce text-white">
        <img
          src="/images/bureau.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[2px] scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primaire-fonce via-primaire-fonce/90 to-primaire/70" />
        <BullesFlottantes className="opacity-70" />

        <div className="relative max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
          {/* style={{ color: "white" }} : la charte met les titres en vert, on force le blanc sur le fond vert */}
          <h1 className="animate-apparition text-3xl sm:text-5xl font-bold" style={{ color: "white" }}>
            Trouvez un <span className="text-accent">talent</span> de la commune
          </h1>
          <p className="animate-apparition mt-3 text-white/80 text-lg" style={{ animationDelay: "100ms" }}>
            Cherchez par nom, métier ou compétence.
          </p>

          <form
            onSubmit={chercher}
            className="animate-apparition mt-8 flex items-center gap-2 rounded-full bg-white p-2 pl-5 shadow-2xl ring-4 ring-white/20 transition focus-within:ring-accent/60"
            style={{ animationDelay: "200ms" }}
          >
            <Icone nom="recherche" className="w-5 h-5 text-gris" />
            <input
              type="search"
              value={texte}
              onChange={(e) => setTexte(e.target.value)}
              placeholder="Ex. menuisier, comptable, développeur web…"
              className="flex-1 min-w-0 bg-transparent py-2 text-texte outline-none placeholder:text-gris/70"
            />
            <button
              type="submit"
              className="rounded-full bg-accent px-5 sm:px-7 py-3 font-bold text-texte transition hover:shadow-lg hover:scale-105 active:scale-95"
            >
              Rechercher
            </button>
          </form>

          {/* Suggestions cliquables */}
          <div className="animate-apparition mt-5 flex flex-wrap justify-center gap-2" style={{ animationDelay: "300ms" }}>
            <span className="text-sm text-white/60 py-1.5">Populaire :</span>
            {SUGGESTIONS.map((mot) => (
              <button
                key={mot}
                onClick={() => suggestion(mot)}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur transition hover:bg-white hover:text-primaire hover:-translate-y-0.5 active:scale-95"
              >
                {mot}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        {/* ---------- Catégories en pilules ---------- */}
        <div className="-mt-7 relative flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          <Pilule active={!categorieActive} onClick={() => changer("categorie_id", "")}>
            Toutes
          </Pilule>
          {filtres.categories.map((c) => (
            <Pilule
              key={c.id}
              active={categorieActive === String(c.id)}
              onClick={() => changer("categorie_id", String(c.id))}
            >
              {c.nom}
            </Pilule>
          ))}
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[260px_1fr]">
          {/* ---------- Filtres ---------- */}
          <aside>
            <button
              onClick={() => setFiltresOuverts(!filtresOuverts)}
              className="md:hidden w-full flex items-center justify-center gap-2 rounded-full border-2 border-primaire py-2.5 font-semibold text-primaire"
            >
              <Icone nom="filtre" className="w-4 h-4" />
              {filtresOuverts ? "Masquer les filtres" : "Plus de filtres"}
            </button>

            <div
              className={`${filtresOuverts ? "block" : "hidden"} md:block mt-4 md:mt-0 md:sticky md:top-24 rounded-2xl bg-white border border-contour shadow-sm p-5 space-y-4`}
            >
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Icone nom="filtre" className="w-5 h-5" /> Affiner
              </h2>

              <Filtre label="Secteur" valeur={params.get("secteur")} onChange={(v) => changer("secteur", v)}>
                {filtres.secteurs.map((s) => <option key={s} value={s}>{s}</option>)}
              </Filtre>

              <Filtre label="Niveau d'étude" valeur={params.get("niveau_etude")} onChange={(v) => changer("niveau_etude", v)}>
                {filtres.niveaux.map((n) => <option key={n} value={n}>{n}</option>)}
              </Filtre>

              <Filtre label="Localisation" valeur={params.get("localisation")} onChange={(v) => changer("localisation", v)}>
                {filtres.localisations.map((l) => <option key={l} value={l}>{l}</option>)}
              </Filtre>

              <button
                onClick={reinitialiser}
                className="w-full rounded-full border-2 border-contour py-2 font-semibold text-gris transition hover:border-danger hover:text-danger active:scale-95"
              >
                Tout effacer
              </button>
            </div>
          </aside>

          {/* ---------- Résultats ---------- */}
          <section className="space-y-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-gris">
                {!chargement && resultat && (
                  <>
                    <span className="font-titre text-2xl font-bold text-primaire">{resultat.total}</span>{" "}
                    profil{resultat.total > 1 ? "s" : ""} trouvé{resultat.total > 1 ? "s" : ""}
                  </>
                )}
              </p>
              <select
                className="champ rounded-full px-4 cursor-pointer"
                style={{ width: "auto" }}
                value={params.get("tri") || ""}
                onChange={(e) => changer("tri", e.target.value)}
                aria-label="Trier par"
              >
                <option value="">Trier : nom (A → Z)</option>
                <option value="recent">Trier : plus récents</option>
              </select>
            </div>

            {/* Filtres actifs */}
            {actifs.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {actifs.map((f) => (
                  <button
                    key={f.cle}
                    onClick={() => (f.cle === "q" ? (setTexte(""), changer("q", "")) : changer(f.cle, ""))}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-primaire-clair px-3 py-1.5 text-sm font-semibold text-primaire transition hover:bg-primaire hover:text-white animate-apparition"
                  >
                    {f.texte}
                    <Icone nom="croix" className="w-3.5 h-3.5 transition group-hover:rotate-90" />
                  </button>
                ))}
              </div>
            )}

            {erreur && (
              <div className="rounded-2xl border border-danger/30 bg-danger/10 p-5 text-danger">{erreur}</div>
            )}

            {/* Pendant le chargement : des cartes grises qui « clignotent » */}
            {chargement && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-72 rounded-2xl bg-white border border-contour overflow-hidden animate-pulse">
                    <div className="h-24 bg-primaire-clair" />
                    <div className="m-5 -mt-8 w-16 h-16 rounded-2xl bg-contour" />
                    <div className="mx-5 h-4 w-2/3 rounded bg-contour" />
                    <div className="mx-5 mt-2 h-3 w-1/2 rounded bg-contour" />
                  </div>
                ))}
              </div>
            )}

            {!chargement && !erreur && profils.length === 0 && (
              <div className="rounded-2xl bg-white border border-contour text-center py-14 px-6 animate-apparition">
                <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
                  <Icone nom="recherche" className="w-9 h-9" />
                </div>
                <h2 className="mt-5 text-xl font-bold">Aucun profil ne correspond</h2>
                <p className="mt-1 text-gris">Essayez un autre mot-clé ou retirez un filtre.</p>
                <button
                  onClick={reinitialiser}
                  className="mt-5 rounded-full bg-primaire px-6 py-2.5 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 active:scale-95"
                >
                  Voir tous les profils
                </button>
              </div>
            )}

            {!chargement && profils.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {profils.map((p, i) => (
                  <CarteProfil key={p.id} profil={p} delai={i * 60} />
                ))}
              </div>
            )}

            {/* ---------- Pagination ---------- */}
            {!chargement && resultat && resultat.last_page > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <BoutonPage
                  disabled={resultat.current_page === 1}
                  onClick={() => allerPage(resultat.current_page - 1)}
                  label="Page précédente"
                >
                  <Icone nom="retour" className="w-4 h-4" />
                </BoutonPage>
                {Array.from({ length: resultat.last_page }, (_, i) => i + 1).map((n) => (
                  <BoutonPage key={n} actif={n === resultat.current_page} onClick={() => allerPage(n)}>
                    {n}
                  </BoutonPage>
                ))}
                <BoutonPage
                  disabled={resultat.current_page === resultat.last_page}
                  onClick={() => allerPage(resultat.current_page + 1)}
                  label="Page suivante"
                >
                  <Icone nom="fleche" className="w-4 h-4" />
                </BoutonPage>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

// Une pilule de catégorie : verte quand elle est choisie
function Pilule({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold shadow-md transition duration-300 active:scale-95 ${
        active
          ? "bg-accent text-texte shadow-lg scale-105"
          : "bg-white text-texte border border-contour hover:border-primaire hover:text-primaire hover:-translate-y-0.5"
      }`}
    >
      {children}
    </button>
  );
}

// Un bouton rond de pagination
function BoutonPage({ actif, disabled, onClick, label, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`w-10 h-10 rounded-full font-semibold flex items-center justify-center transition active:scale-90 disabled:opacity-40 disabled:pointer-events-none ${
        actif
          ? "bg-primaire text-white shadow-lg"
          : "bg-white border border-contour text-texte hover:border-primaire hover:text-primaire"
      }`}
    >
      {children}
    </button>
  );
}

// Une liste déroulante de filtre, avec « Tous » en premier choix
function Filtre({ label, valeur, onChange, children }) {
  return (
    <label className="block">
      <span className="block mb-1.5 text-sm font-semibold">{label}</span>
      <select className="champ cursor-pointer" value={valeur || ""} onChange={(e) => onChange(e.target.value)}>
        <option value="">Tous</option>
        {children}
      </select>
    </label>
  );
}
