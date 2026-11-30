import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Carte from "../components/Carte";
import Badge from "../components/Badge";
import NewsletterForm from "../components/NewsletterForm";

// Page d'accueil d'Adtatis : présentation de la plateforme.
// Elle n'utilise que des adresses API qui existent déjà :
// /profils (nombre total), /categories (liste + nombre), /annonces (dernières nouvelles).
export default function PageAccueil() {
  const [categories, setCategories] = useState([]);
  const [totalProfils, setTotalProfils] = useState(null);
  const [annonces, setAnnonces] = useState([]);

  useEffect(() => {
    api.get("/categories").then((r) => setCategories(r.data)).catch(() => {});
    api.get("/profils").then((r) => setTotalProfils(r.data.total)).catch(() => {});
    api.get("/annonces").then((r) => setAnnonces((r.data.data || []).slice(0, 3))).catch(() => {});
  }, []);

  // Les 4 catégories qui ont le plus de profils
  const principales = [...categories]
    .sort((a, b) => b.profils_count - a.profils_count)
    .slice(0, 4);

  return (
    <div>
      {/* ---------- Bannière ---------- */}
      <section className="bg-primaire text-white">
        <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="text-accent font-semibold uppercase tracking-wide text-sm">
              Plateforme de la Mairie
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold leading-tight" style={{ color: "white" }}>
              Les talents de notre commune, réunis en un seul endroit.
            </h1>
            <p className="mt-4 text-white/85 text-lg max-w-xl">
              Cadres, artisans, commerçants et entrepreneurs : trouvez la bonne personne,
              ou faites-vous connaître en créant votre profil.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/recherche"
                className="px-5 py-3 rounded-lg font-semibold bg-accent text-texte hover:opacity-90 transition"
              >
                Rechercher un profil
              </Link>
              <Link
                to="/inscription"
                className="px-5 py-3 rounded-lg font-semibold border border-white text-white hover:bg-white hover:text-primaire transition"
              >
                Créer mon profil
              </Link>
            </div>
          </div>
          <img
            src="/logo-blanc.png"
            alt=""
            className="hidden md:block w-64 h-64"
          />
        </div>
      </section>

      {/* ---------- Chiffres ---------- */}
      <section className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <Chiffre valeur={totalProfils ?? "…"} libelle="profils validés" />
          <Chiffre valeur={categories.length || "…"} libelle="catégories de métiers" />
          <Chiffre valeur="100 %" libelle="gratuit pour les habitants" />
        </div>
      </section>

      {/* ---------- Catégories ---------- */}
      <section className="max-w-6xl mx-auto px-4 mt-14">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">Explorer par catégorie</h2>
            <p className="text-gris mt-1">Les catégories les plus représentées.</p>
          </div>
          <Link to="/annuaire" className="text-primaire font-semibold hover:underline">
            Voir tout l'annuaire →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principales.map((c) => (
            <Link key={c.id} to={`/categories/${c.id}`} className="group">
              <Carte className="h-full group-hover:border-primaire transition">
                <h3 className="font-semibold text-lg">{c.nom}</h3>
                <div className="mt-3">
                  <Badge>
                    {c.profils_count} profil{c.profils_count > 1 ? "s" : ""}
                  </Badge>
                </div>
              </Carte>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Comment ça marche ---------- */}
      <section className="max-w-6xl mx-auto px-4 mt-14">
        <h2 className="text-2xl font-bold">Comment ça marche ?</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Etape numero="1" titre="Créez votre compte">
            Inscrivez-vous en quelques secondes avec votre e-mail.
          </Etape>
          <Etape numero="2" titre="Remplissez votre profil">
            Métier, compétences, expériences, CV : présentez votre parcours.
          </Etape>
          <Etape numero="3" titre="Soyez visible">
            Une fois validé par la mairie, votre profil apparaît dans l'annuaire.
          </Etape>
        </div>
      </section>

      {/* ---------- Dernières actualités ---------- */}
      {annonces.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-14">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2 className="text-2xl font-bold">Dernières actualités</h2>
            <Link to="/actualites" className="text-primaire font-semibold hover:underline">
              Toutes les actualités →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {annonces.map((a) => (
              <Carte key={a.id}>
                <Badge couleur={a.type === "actualite" ? "vert" : "accent"}>{a.type === "actualite" ? "Actualité" : "Annonce"}</Badge>
                <h3 className="mt-3 font-semibold text-lg">{a.titre}</h3>
                <p className="mt-2 text-gris line-clamp-3">{a.contenu}</p>
              </Carte>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Newsletter ---------- */}
      <section className="max-w-6xl mx-auto px-4 mt-14">
        <div className="bg-primaire-clair rounded-carte p-6 md:p-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold">Restez informé</h2>
            <p className="text-gris mt-2">
              Recevez les annonces et opportunités de la mairie directement par e-mail.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}

function Chiffre({ valeur, libelle }) {
  return (
    <div className="bg-white rounded-carte border border-contour shadow-sm p-3 sm:p-6 text-center">
      <p className="font-titre text-2xl sm:text-4xl font-bold text-primaire">{valeur}</p>
      <p className="mt-1 text-xs sm:text-base text-gris">{libelle}</p>
    </div>
  );
}

function Etape({ numero, titre, children }) {
  return (
    <Carte>
      <span className="w-10 h-10 rounded-full bg-accent text-texte font-titre font-bold flex items-center justify-center">
        {numero}
      </span>
      <h3 className="mt-4 font-semibold text-lg">{titre}</h3>
      <p className="mt-1 text-gris">{children}</p>
    </Carte>
  );
}
