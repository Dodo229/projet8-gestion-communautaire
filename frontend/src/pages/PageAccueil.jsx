import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Carte from "../components/Carte";
import Badge from "../components/Badge";
import NewsletterForm from "../components/NewsletterForm";
import BanniereAccueil from "../components/BanniereAccueil";
import Apparition, { Compteur } from "../components/Apparition";

// Page d'accueil d'Adtatis : présentation de la plateforme.
// Elle n'utilise que des adresses API qui existent déjà :
// /profils (nombre total), /categories (liste + nombre), /annonces (dernières nouvelles).

// Une photo pour illustrer chaque catégorie (selon son nom)
const PHOTO_CATEGORIE = {
  "Artisans": "/images/menuisier.jpg",
  "Commerçants": "/images/commercante.jpg",
  "Cadres administratifs": "/images/bureau.jpg",
  "Cadres techniques": "/images/architecte.jpg",
  "Chefs d'entreprise": "/images/logistique.jpg",
  "Jeunes entrepreneurs": "/images/equipe.jpg",
  "Investisseurs / partenaires": "/images/equipe.jpg",
};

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
      <BanniereAccueil />

      {/* ---------- Chiffres ---------- */}
      <section className="relative max-w-6xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <Chiffre valeur={totalProfils} libelle="profils validés" delai={0} />
          <Chiffre valeur={categories.length || null} libelle="catégories de métiers" delai={120} />
          <Chiffre valeur={100} suffixe=" %" libelle="gratuit pour les habitants" delai={240} />
        </div>
      </section>

      {/* ---------- Catégories ---------- */}
      <section className="max-w-6xl mx-auto px-4 mt-20">
        <Apparition className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Annuaire</p>
            <h2 className="text-3xl font-bold mt-1">Explorer par catégorie</h2>
          </div>
          <LienFleche to="/annuaire">Voir tout l'annuaire</LienFleche>
        </Apparition>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principales.map((c, i) => (
            <Apparition key={c.id} delai={i * 100}>
              <CarteCategorie categorie={c} />
            </Apparition>
          ))}
        </div>
      </section>

      {/* ---------- Comment ça marche ---------- */}
      <section className="mt-24 bg-white border-y border-contour">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <Apparition className="text-center max-w-xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Simple et gratuit</p>
            <h2 className="text-3xl font-bold mt-1">Comment ça marche ?</h2>
          </Apparition>
          <div className="mt-12 grid gap-6 md:grid-cols-3 relative">
            {/* Ligne pointillée qui relie les étapes (ordinateur) */}
            <div className="hidden md:block absolute top-7 left-[16%] right-[16%] border-t-2 border-dashed border-contour" />
            <Etape numero="1" titre="Créez votre compte" delai={0}>
              Inscrivez-vous en quelques secondes avec votre e-mail.
            </Etape>
            <Etape numero="2" titre="Remplissez votre profil" delai={150}>
              Métier, compétences, expériences, CV : présentez votre parcours.
            </Etape>
            <Etape numero="3" titre="Soyez visible" delai={300}>
              Une fois validé par la mairie, votre profil apparaît dans l'annuaire.
            </Etape>
          </div>
        </div>
      </section>

      {/* ---------- Dernières actualités ---------- */}
      {annonces.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-20">
          <Apparition className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">La mairie informe</p>
              <h2 className="text-3xl font-bold mt-1">Dernières actualités</h2>
            </div>
            <LienFleche to="/actualites">Toutes les actualités</LienFleche>
          </Apparition>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {annonces.map((a, i) => (
              <Apparition key={a.id} delai={i * 100}>
                <Carte className="h-full transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primaire/40">
                  <Badge couleur={a.type === "actualite" ? "vert" : "accent"}>
                    {a.type === "actualite" ? "Actualité" : "Annonce"}
                  </Badge>
                  <h3 className="mt-3 font-semibold text-lg">{a.titre}</h3>
                  <p className="mt-2 text-gris line-clamp-3">{a.contenu}</p>
                </Carte>
              </Apparition>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Newsletter ---------- */}
      <section className="max-w-6xl mx-auto px-4 mt-20">
        <Apparition>
          <div className="relative overflow-hidden rounded-3xl bg-primaire p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
            <span className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-accent/30 animate-flottement" />
            <span className="absolute right-1/3 -bottom-16 w-32 h-32 rounded-full bg-white/10 animate-flottement" style={{ animationDelay: "2s" }} />
            <div className="relative">
              <h2 className="text-3xl font-bold" style={{ color: "white" }}>Restez informé</h2>
              <p className="text-white/80 mt-2">
                Recevez les annonces et opportunités de la mairie directement par e-mail.
              </p>
            </div>
            <div className="relative bg-white rounded-2xl p-4 shadow-xl">
              <NewsletterForm />
            </div>
          </div>
        </Apparition>
      </section>
    </div>
  );
}

function Chiffre({ valeur, suffixe, libelle, delai }) {
  return (
    <Apparition delai={delai}>
      <div className="bg-white rounded-2xl border border-contour shadow-lg p-3 sm:p-6 text-center transition hover:-translate-y-1 hover:shadow-xl">
        <p className="font-titre text-2xl sm:text-5xl font-bold text-primaire">
          <Compteur valeur={valeur} suffixe={suffixe} />
        </p>
        <p className="mt-1 text-xs sm:text-base text-gris">{libelle}</p>
      </div>
    </Apparition>
  );
}

function CarteCategorie({ categorie: c }) {
  const photo = PHOTO_CATEGORIE[c.nom];
  return (
    <Link
      to={`/categories/${c.id}`}
      className="group relative block h-64 rounded-2xl overflow-hidden shadow-md bg-primaire transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
    >
      {photo && (
        <img
          src={photo}
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primaire-fonce via-primaire-fonce/40 to-transparent transition duration-300 group-hover:via-primaire-fonce/60" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="inline-block rounded-full bg-accent text-texte text-xs font-bold px-3 py-1">
          {c.profils_count} profil{c.profils_count > 1 ? "s" : ""}
        </span>
        <h3 className="mt-2 text-xl font-bold leading-tight" style={{ color: "white" }}>
          {c.nom}
        </h3>
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-white/80 transition group-hover:text-accent">
          Découvrir <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

function Etape({ numero, titre, children, delai }) {
  return (
    <Apparition delai={delai} className="relative text-center group">
      <span className="relative mx-auto w-14 h-14 rounded-2xl bg-accent text-texte font-titre text-xl font-bold flex items-center justify-center shadow-lg transition duration-300 group-hover:rotate-12 group-hover:scale-110">
        {numero}
      </span>
      <h3 className="mt-5 font-semibold text-xl">{titre}</h3>
      <p className="mt-2 text-gris max-w-xs mx-auto">{children}</p>
    </Apparition>
  );
}

function LienFleche({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 rounded-full border-2 border-primaire px-5 py-2 font-semibold text-primaire transition hover:bg-primaire hover:text-white active:scale-95"
    >
      {children}
      <span className="transition group-hover:translate-x-1">→</span>
    </Link>
  );
}
