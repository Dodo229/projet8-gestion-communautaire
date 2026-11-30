import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Apparition from "../components/Apparition";
import BandeauPage from "../components/BandeauPage";
import Icone from "../components/Icone";
import NewsletterForm from "../components/NewsletterForm";

// Page /actualites — RÔLE 7 (Vernon) : annonces et actualités publiées par la mairie

const FILTRES = [
  { valeur: "", label: "Tout" },
  { valeur: "annonce", label: "Annonces" },
  { valeur: "actualite", label: "Actualités" },
];

// "2026-11-30T10:00:00" -> "30 novembre 2026"
function dateLisible(a) {
  const d = new Date(a.date_publication || a.created_at);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export default function Actualites() {
  const [annonces, setAnnonces] = useState([]);
  const [type, setType] = useState(""); // "" = tout, "annonce" ou "actualite"
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [ouverte, setOuverte] = useState(null); // id de la publication dont on lit tout le texte
  const estAdmin = localStorage.getItem("role") === "admin";

  // useEffect : s'exécute à l'ouverture de la page ET chaque fois que `type` change
  useEffect(() => {
    setChargement(true);
    setErreur("");
    api
      .get("/annonces", { params: type ? { type } : {} })
      .then((rep) => setAnnonces(rep.data.data)) // paginate() met la liste dans .data
      .catch(() => setErreur("Impossible de charger les annonces."))
      .finally(() => setChargement(false));
  }, [type]);

  const [premiere, ...autres] = annonces;

  return (
    <div>
      <BandeauPage
        photo="/images/equipe.jpg"
        surtitre="La mairie informe"
        titre="Actualités et annonces"
        texte="Opportunités, événements et informations pour les talents de la commune."
      >
        {/* Filtres en pilules de verre */}
        <div className="inline-flex gap-1 rounded-full bg-white/10 border border-white/20 p-1.5 backdrop-blur">
          {FILTRES.map((f) => (
            <button
              key={f.valeur}
              onClick={() => setType(f.valeur)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition duration-300 active:scale-95 ${
                type === f.valeur ? "bg-accent text-texte shadow-lg" : "text-white hover:bg-white/15"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </BandeauPage>

      <div className="max-w-6xl mx-auto px-4 mt-12 space-y-8">
        {erreur && (
          <div className="rounded-2xl border border-danger/30 bg-danger/10 p-5 text-danger">{erreur}</div>
        )}

        {chargement && (
          <div className="grid gap-5 md:grid-cols-3">
            <div className="md:col-span-3 h-56 rounded-3xl bg-white border border-contour animate-pulse" />
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-2xl bg-white border border-contour animate-pulse" />
            ))}
          </div>
        )}

        {/* Aucune publication */}
        {!chargement && !erreur && annonces.length === 0 && (
          <div className="rounded-3xl bg-white border border-contour text-center py-16 px-6 animate-apparition">
            <div className="mx-auto w-24 h-24 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
              <Icone nom="megaphone" className="w-11 h-11" />
            </div>
            <h2 className="mt-6 text-2xl font-bold">Aucune publication pour le moment</h2>
            <p className="mt-2 text-gris">
              Abonnez-vous à la newsletter ci-dessous pour être prévenu des prochaines annonces.
            </p>
            {estAdmin && (
              <Link
                to="/admin/annonces"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5"
              >
                <Icone nom="megaphone" className="w-4 h-4" /> Publier une annonce
              </Link>
            )}
          </div>
        )}

        {/* La plus récente, mise en avant */}
        {!chargement && premiere && (
          <Apparition>
            <article className="group relative overflow-hidden rounded-3xl bg-primaire text-white shadow-xl md:grid md:grid-cols-[1fr_320px]">
              <span className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-accent/25 animate-flottement" />
              <div className="relative p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-texte">À la une</span>
                  <TypeBadge type={premiere.type} clair />
                  <span className="text-sm text-white/70">{dateLisible(premiere)}</span>
                </div>
                <h2 className="mt-4 text-2xl md:text-3xl font-bold" style={{ color: "white" }}>
                  {premiere.titre}
                </h2>
                <p className="mt-3 text-white/85 text-lg leading-relaxed whitespace-pre-line">{premiere.contenu}</p>
              </div>
              <div className="relative hidden md:block">
                <img
                  src="/images/equipe.jpg"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primaire to-transparent" />
              </div>
            </article>
          </Apparition>
        )}

        {/* Les autres publications */}
        {!chargement && autres.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {autres.map((a, i) => {
              const longue = a.contenu.length > 160;
              const toutLire = ouverte === a.id;
              return (
                <Apparition key={a.id} delai={(i % 3) * 100}>
                  <article className="group h-full flex flex-col rounded-2xl bg-white border border-contour p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primaire/30">
                    <div className="flex items-center justify-between gap-3">
                      <TypeBadge type={a.type} />
                      <span className="flex items-center gap-1 text-xs text-gris">
                        <Icone nom="calendrier" className="w-3.5 h-3.5" />
                        {dateLisible(a)}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold leading-snug">{a.titre}</h3>
                    <p className={`mt-2 text-gris whitespace-pre-line ${toutLire ? "" : "line-clamp-4"}`}>
                      {a.contenu}
                    </p>
                    {longue && (
                      <button
                        onClick={() => setOuverte(toutLire ? null : a.id)}
                        className="mt-auto pt-4 self-start inline-flex items-center gap-1 text-sm font-bold text-primaire"
                      >
                        {toutLire ? "Réduire" : "Lire la suite"}
                        <Icone
                          nom="fleche"
                          className={`w-4 h-4 transition ${toutLire ? "-rotate-90" : "group-hover:translate-x-1"}`}
                        />
                      </button>
                    )}
                  </article>
                </Apparition>
              );
            })}
          </div>
        )}

        {/* Newsletter */}
        <Apparition>
          <div className="relative overflow-hidden rounded-3xl bg-white border border-contour p-8 md:p-10 grid md:grid-cols-2 gap-6 items-center shadow-sm">
            <span className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-primaire-clair animate-flottement" />
            <div className="relative flex items-start gap-4">
              <span className="w-12 h-12 shrink-0 rounded-2xl bg-accent text-texte flex items-center justify-center shadow-md">
                <Icone nom="message" className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-2xl font-bold">Recevoir la newsletter</h2>
                <p className="mt-1 text-gris">Les nouvelles annonces, directement dans votre boîte e-mail.</p>
              </div>
            </div>
            <div className="relative">
              <NewsletterForm />
            </div>
          </div>
        </Apparition>
      </div>
    </div>
  );
}

// Étiquette « Annonce » (jaune) ou « Actualité » (verte)
function TypeBadge({ type, clair = false }) {
  const estActualite = type === "actualite";
  const couleurs = clair
    ? "bg-white/15 text-white border border-white/25"
    : estActualite
      ? "bg-primaire-clair text-primaire"
      : "bg-accent/25 text-texte";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${couleurs}`}>
      <Icone nom={estActualite ? "etoile" : "megaphone"} className="w-3.5 h-3.5" />
      {estActualite ? "Actualité" : "Annonce"}
    </span>
  );
}
