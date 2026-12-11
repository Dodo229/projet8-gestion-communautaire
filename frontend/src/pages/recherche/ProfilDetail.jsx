import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api";
import Apparition from "../../components/Apparition";
import BullesFlottantes from "../../components/BullesFlottantes";
import Icone from "../../components/Icone";
import photoCategorie from "../../photosCategories";
import initiales from "./initiales";

// Page /profils/:id — RÔLE 4 (Jean-Pierre) : le profil complet d'un membre validé
export default function ProfilDetail() {
  const { id } = useParams();       // l'identifiant lu dans l'adresse : /profils/12 -> "12"
  const navigate = useNavigate();
  const [profil, setProfil] = useState(null);
  const [etat, setEtat] = useState("chargement"); // "chargement", "ok", "introuvable" ou "erreur"
  const [copie, setCopie] = useState(false);

  useEffect(() => {
    api
      .get(`/profils/${id}`)
      .then((rep) => {
        setProfil(rep.data);
        setEtat("ok");
      })
      .catch((err) => setEtat(err.response?.status === 404 ? "introuvable" : "erreur"));
  }, [id]);

  if (etat === "chargement") {
    return (
      <div className="animate-pulse">
        <div className="h-56 bg-primaire-clair" />
        <div className="max-w-5xl mx-auto px-4 -mt-16">
          <div className="h-48 rounded-3xl bg-white border border-contour" />
        </div>
      </div>
    );
  }

  if (etat !== "ok") {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center animate-apparition">
        <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
          <Icone nom="utilisateur" className="w-9 h-9" />
        </div>
        <h1 className="mt-6 text-2xl font-bold">
          {etat === "introuvable" ? "Ce profil n'existe pas ou n'est pas encore validé" : "Une erreur est survenue"}
        </h1>
        <Link
          to="/recherche"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5"
        >
          <Icone nom="retour" className="w-4 h-4" /> Retour à la recherche
        </Link>
      </div>
    );
  }

  // « Travail en équipe, rigueur » -> ["Travail en équipe", "rigueur"]
  const competences = (profil.competences || "").split(",").map((c) => c.trim()).filter(Boolean);
  const membreDepuis = new Date(profil.created_at).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  // Numéro pour WhatsApp : seulement les chiffres, avec l'indicatif du Bénin (229) devant
  const chiffres = (profil.telephone || "").replace(/\D/g, "");
  const numeroWhatsapp = chiffres.startsWith("229") ? chiffres : `229${chiffres}`;

  function copierNumero() {
    navigator.clipboard?.writeText(profil.telephone);
    setCopie(true);
    setTimeout(() => setCopie(false), 2000);
  }

  return (
    <div className="pb-6">
      {/* ---------- Bandeau avec la photo de la catégorie ---------- */}
      <section className="relative h-56 md:h-64 overflow-hidden bg-primaire-fonce">
        <img
          src={photoCategorie(profil.categorie)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-50 animate-zoom-lent"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primaire-fonce via-primaire-fonce/70 to-primaire/40" />
        <BullesFlottantes className="opacity-70" />
        <div className="relative max-w-5xl mx-auto px-4 pt-6">
          <button
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-primaire"
          >
            <Icone nom="retour" className="w-4 h-4 transition group-hover:-translate-x-1" />
            Retour aux résultats
          </button>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4">
        {/* ---------- Carte d'identité qui chevauche le bandeau ---------- */}
        <div className="relative -mt-24 rounded-3xl bg-white border border-contour shadow-xl p-6 md:p-8 animate-apparition">
          <div className="flex flex-col md:flex-row md:items-end gap-5">
            <div className="-mt-20 md:-mt-24 w-32 h-32 rounded-3xl bg-gradient-to-br from-accent to-[#f5cf55] text-texte ring-8 ring-white shadow-xl font-titre font-bold text-5xl flex items-center justify-center overflow-hidden animate-flottement-doux">
              {profil.photo ? (
                <img src={profil.photo} alt={profil.nom} className="w-full h-full object-cover" />
              ) : (
                initiales(profil.nom)
              )}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold">{profil.nom}</h1>
              <p className="text-xl text-gris font-semibold">{profil.metier}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profil.categorie && (
                  <span className="rounded-full bg-primaire px-3 py-1 text-xs font-bold text-white">{profil.categorie}</span>
                )}
                {profil.secteur && (
                  <span className="rounded-full bg-accent/25 px-3 py-1 text-xs font-bold text-texte">{profil.secteur}</span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-primaire-clair px-3 py-1 text-xs font-bold text-primaire">
                  <Icone nom="etoile" className="w-3.5 h-3.5" /> Profil validé par la mairie
                </span>
              </div>
            </div>
          </div>

          {/* Infos clés */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Info icone="lieu" titre="Localisation" valeur={profil.localisation} />
            <Info icone="diplome" titre="Niveau d'étude" valeur={profil.niveau_etude} />
            <Info icone="calendrier" titre="Membre depuis" valeur={membreDepuis} />
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            {profil.bio && (
              <Section icone="utilisateur" titre="Présentation" delai={0}>
                <p className="leading-relaxed text-lg">{profil.bio}</p>
              </Section>
            )}

            {competences.length > 0 && (
              <Section icone="etoile" titre="Compétences" delai={100}>
                <div className="flex flex-wrap gap-2">
                  {competences.map((c, i) => (
                    <span
                      key={c}
                      className="rounded-full border-2 border-primaire-clair bg-primaire-clair/50 px-4 py-1.5 font-semibold text-primaire transition hover:bg-primaire hover:text-white hover:-translate-y-0.5 animate-apparition"
                      style={{ animationDelay: `${200 + i * 70}ms` }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </Section>
            )}

            {profil.experiences && (
              <Section icone="mallette" titre="Expériences" delai={200}>
                <p className="leading-relaxed whitespace-pre-line border-l-4 border-accent pl-4">{profil.experiences}</p>
              </Section>
            )}
          </div>

          {/* ---------- Contact ---------- */}
          <aside>
            <Apparition delai={150} className="md:sticky md:top-24">
              <div className="relative overflow-hidden rounded-3xl bg-primaire p-6 text-white shadow-xl">
                <span className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-accent/30 animate-flottement" />
                <h2 className="relative text-xl font-bold" style={{ color: "white" }}>Contacter</h2>
                {profil.telephone ? (
                  <div className="relative mt-4 space-y-3">
                    <a
                      href={`tel:${profil.telephone}`}
                      className="flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 font-bold text-texte transition hover:scale-[1.03] hover:shadow-lg active:scale-95"
                    >
                      <Icone nom="telephone" className="w-5 h-5" /> Appeler
                    </a>
                    <a
                      href={`https://wa.me/${numeroWhatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full border-2 border-white/60 px-4 py-3 font-bold text-white transition hover:bg-white hover:text-primaire active:scale-95"
                    >
                      <Icone nom="message" className="w-5 h-5" /> WhatsApp
                    </a>
                    <button
                      onClick={copierNumero}
                      className="w-full flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20"
                    >
                      <Icone nom="copier" className="w-4 h-4" />
                      {copie ? "Numéro copié ✓" : profil.telephone}
                    </button>
                  </div>
                ) : (
                  <p className="relative mt-3 text-white/80 text-sm">
                    Ce membre n'a pas rendu ses coordonnées publiques.
                  </p>
                )}
              </div>
            </Apparition>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Info({ icone, titre, valeur }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-fond p-4 transition hover:bg-primaire-clair">
      <span className="w-10 h-10 rounded-xl bg-white text-primaire shadow-sm flex items-center justify-center">
        <Icone nom={icone} className="w-5 h-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase text-gris">{titre}</p>
        <p className="font-bold truncate">{valeur}</p>
      </div>
    </div>
  );
}

function Section({ icone, titre, delai, children }) {
  return (
    <Apparition delai={delai}>
      <div className="rounded-3xl bg-white border border-contour shadow-sm p-6 md:p-8">
        <h2 className="flex items-center gap-3 text-xl font-bold mb-4">
          <span className="w-9 h-9 rounded-xl bg-primaire-clair text-primaire flex items-center justify-center">
            <Icone nom={icone} className="w-5 h-5" />
          </span>
          {titre}
        </h2>
        {children}
      </div>
    </Apparition>
  );
}
