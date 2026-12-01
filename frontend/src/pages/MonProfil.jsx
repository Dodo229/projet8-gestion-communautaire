import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import BullesFlottantes from "../components/BullesFlottantes";
import Icone from "../components/Icone";

// Page /mon-profil — RÔLE 3 (Eckson) : l'usager crée ou modifie son profil et dépose ses documents

const FORM_VIDE = {
  categorie_id: "",
  secteur: "",
  metier: "",
  niveau_etude: "Licence",
  localisation: "",
  telephone: "",
  bio: "",
  competences: "",
  experiences: "",
};

const NIVEAUX_ETUDE = ["CAP", "BEPC", "BAC", "Licence", "Master", "Doctorat", "Autre"];

// Ce que voit l'usager selon le statut de son profil
const STATUTS = {
  en_attente: {
    texte: "En cours de vérification",
    detail: "La mairie vérifie vos informations. Votre profil sera visible dès sa validation.",
    couleur: "bg-accent text-texte",
  },
  valide: {
    texte: "Profil validé",
    detail: "Votre profil est visible par tous dans l'annuaire.",
    couleur: "bg-white text-primaire",
  },
  rejete: {
    texte: "Profil rejeté",
    detail: "Corrigez vos informations ou vos documents, puis enregistrez à nouveau.",
    couleur: "bg-danger text-white",
  },
};

// Les 3 documents à déposer
const DOCUMENTS = [
  { type: "cv", titre: "CV", aide: "PDF uniquement, 5 Mo max", accept: ".pdf,application/pdf", icone: "copier" },
  { type: "photo", titre: "Photo", aide: "JPG ou PNG, 2 Mo max", accept: ".jpg,.jpeg,.png,image/jpeg,image/png", icone: "utilisateur" },
  { type: "legal", titre: "Justificatif", aide: "PDF, JPG ou PNG, 5 Mo max", accept: ".pdf,.jpg,.jpeg,.png", icone: "bouclier" },
];

export default function MonProfil() {
  const [form, setForm] = useState(FORM_VIDE);
  const [categories, setCategories] = useState([]);
  const [profilExistant, setProfilExistant] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [nonConnecte, setNonConnecte] = useState(false);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [docStatut, setDocStatut] = useState("");
  const [docEnvoi, setDocEnvoi] = useState(""); // type du document en cours d'envoi

  useEffect(() => {
    let actif = true;
    api
      .get("/mon-profil")
      .then((rep) => {
        if (!actif) return;
        setCategories(rep.data.categories || []);
        const p = rep.data.profil;
        setProfilExistant(p);
        if (p) {
          setForm({
            categorie_id: p.categorie_id ? String(p.categorie_id) : "",
            secteur: p.secteur || "",
            metier: p.metier || "",
            niveau_etude: p.niveau_etude || "Licence",
            localisation: p.localisation || "",
            telephone: p.telephone || "",
            bio: p.bio || "",
            competences: p.competences || "",
            experiences: p.experiences || "",
          });
          setDocuments(p.documents || []);
        }
      })
      .catch((err) => {
        if (!actif) return;
        if (err.response?.status === 401) {
          setNonConnecte(true);
        } else {
          setErreur("Impossible de charger votre profil pour le moment.");
        }
      })
      .finally(() => {
        if (actif) setChargement(false);
      });

    return () => {
      actif = false;
    };
  }, []);

  function changerChamp(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enregistrerProfil(e) {
    e.preventDefault();
    setEnvoiEnCours(true);
    setMessage("");
    setErreur("");

    const charge = {
      ...form,
      categorie_id: form.categorie_id ? Number(form.categorie_id) : null,
    };

    try {
      const rep = profilExistant
        ? await api.put("/mon-profil", charge)
        : await api.post("/mon-profil", charge);

      setProfilExistant(rep.data.profil);
      setDocuments(rep.data.profil.documents || []);
      setMessage(rep.data.message || "Profil enregistré.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Erreur lors de l'enregistrement. Vérifiez les champs obligatoires.";
      setErreur(msg);
    } finally {
      setEnvoiEnCours(false);
    }
  }

  async function envoyerDocument(type, fichier) {
    if (!fichier) return;
    setDocStatut("");
    setErreur("");
    setDocEnvoi(type);

    const donnees = new FormData();
    donnees.append("type", type);
    donnees.append("fichier", fichier);

    try {
      const rep = await api.post("/mon-profil/documents", donnees);
      const nouveauDoc = rep.data.document;
      setDocuments((anciens) => [...anciens.filter((d) => d.type !== type), nouveauDoc]);
      setDocStatut(`Document (${type.toUpperCase()}) envoyé avec succès.`);
    } catch (err) {
      const erreursValidation = err.response?.data?.errors;
      const detail = erreursValidation
        ? Object.values(erreursValidation).flat().join(" ")
        : err.response?.data?.message;
      setErreur(detail || "Fichier refusé (vérifiez le format et la taille).");
    } finally {
      setDocEnvoi("");
    }
  }

  // ---------- Chargement ----------
  if (chargement) {
    return (
      <div className="animate-pulse">
        <div className="h-56 bg-primaire-clair" />
        <div className="max-w-6xl mx-auto px-4 mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="h-96 rounded-3xl bg-white border border-contour" />
          <div className="h-72 rounded-3xl bg-white border border-contour" />
        </div>
      </div>
    );
  }

  // ---------- Pas connecté ----------
  if (nonConnecte) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center animate-apparition">
        <div className="mx-auto w-24 h-24 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
          <Icone nom="utilisateur" className="w-11 h-11" />
        </div>
        <h1 className="mt-6 text-3xl font-bold">Mon profil professionnel</h1>
        <p className="mt-2 text-gris">
          Connectez-vous pour créer ou modifier votre profil et déposer vos documents.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/connexion"
            className="rounded-full bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5"
          >
            Se connecter
          </Link>
          <Link
            to="/inscription"
            className="rounded-full border-2 border-primaire px-6 py-2.5 font-semibold text-primaire transition hover:bg-primaire hover:text-white"
          >
            Créer un compte
          </Link>
        </div>
      </div>
    );
  }

  const docParType = (type) => documents.find((d) => d.type === type);
  const photo = docParType("photo");
  const statut = profilExistant ? STATUTS[profilExistant.statut] : null;

  // Pourcentage de complétion : champs remplis + documents déposés
  const champs = ["categorie_id", "secteur", "metier", "localisation", "telephone", "bio", "competences", "experiences"];
  const remplis = champs.filter((c) => String(form[c]).trim() !== "").length + documents.length;
  const pourcentage = Math.round((remplis / (champs.length + DOCUMENTS.length)) * 100);

  return (
    <div>
      {/* ---------- Bandeau ---------- */}
      <section className="relative overflow-hidden bg-primaire-fonce text-white">
        <BullesFlottantes className="opacity-60" />
        <div className="relative max-w-6xl mx-auto px-4 py-10 md:py-14 flex flex-col md:flex-row md:items-center gap-6">
          {/* Photo ou icône */}
          <div className="w-28 h-28 shrink-0 rounded-3xl ring-4 ring-white/30 shadow-xl overflow-hidden bg-gradient-to-br from-accent to-[#f5cf55] text-texte flex items-center justify-center animate-flottement-doux">
            {photo ? (
              <img src={photo.url} alt="Ma photo" className="w-full h-full object-cover" />
            ) : (
              <Icone nom="utilisateur" className="w-12 h-12" />
            )}
          </div>

          <div className="flex-1 animate-apparition">
            <h1 className="text-3xl md:text-4xl font-bold" style={{ color: "white" }}>
              {profilExistant ? form.metier || "Mon profil" : "Créez votre profil"}
            </h1>
            <p className="mt-1 text-white/80">
              {profilExistant
                ? statut?.detail
                : "Renseignez vos informations pour apparaître dans l'annuaire après validation de la mairie."}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {statut && (
                <span className={`rounded-full px-4 py-1.5 text-sm font-bold shadow ${statut.couleur}`}>
                  {statut.texte}
                </span>
              )}
              <Link
                to="/mon-compte"
                className="inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold transition hover:bg-white hover:text-primaire"
              >
                <Icone nom="bouclier" className="w-4 h-4" /> Mon compte et mes données
              </Link>
              {profilExistant?.statut === "valide" && (
                <Link
                  to={`/profils/${profilExistant.id}`}
                  className="group inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold transition hover:bg-white hover:text-primaire"
                >
                  Voir mon profil public
                  <Icone nom="fleche" className="w-4 h-4 transition group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </div>

          {/* Jauge de complétion */}
          <div className="md:w-56 rounded-2xl bg-white/10 border border-white/20 p-4 backdrop-blur animate-apparition" style={{ animationDelay: "150ms" }}>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-white/80">Profil complété</span>
              <span className="font-titre text-2xl font-bold text-accent">{pourcentage} %</span>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-700 ease-out"
                style={{ width: `${pourcentage}%` }}
              />
            </div>
            {pourcentage < 100 && (
              <p className="mt-2 text-xs text-white/70">Un profil complet inspire plus confiance.</p>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 mt-8 space-y-4">
        {message && (
          <p className="rounded-xl bg-primaire-clair px-4 py-3 font-semibold text-primaire animate-apparition">✓ {message}</p>
        )}
        {erreur && (
          <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger animate-apparition">{erreur}</p>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_340px] items-start">
          {/* ---------- Formulaire ---------- */}
          <form onSubmit={enregistrerProfil} className="space-y-6">
            <Bloc icone="mallette" titre="Mon activité">
              <div className="grid gap-4 md:grid-cols-2">
                <Champ label="Catégorie">
                  <select name="categorie_id" value={form.categorie_id} onChange={changerChamp} className="champ cursor-pointer">
                    <option value="">-- Choisir une catégorie --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.nom}</option>
                    ))}
                  </select>
                </Champ>
                <Champ label="Secteur d'activité" obligatoire>
                  <input name="secteur" value={form.secteur} onChange={changerChamp} required placeholder="Ex. Artisanat, Numérique, BTP..." className="champ" />
                </Champ>
                <Champ label="Métier / Profession" obligatoire>
                  <input name="metier" value={form.metier} onChange={changerChamp} required placeholder="Ex. Menuisier, Développeur web..." className="champ" />
                </Champ>
                <Champ label="Niveau d'étude" obligatoire>
                  <select name="niveau_etude" value={form.niveau_etude} onChange={changerChamp} required className="champ cursor-pointer">
                    {NIVEAUX_ETUDE.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </Champ>
              </div>
            </Bloc>

            <Bloc icone="lieu" titre="Où me trouver">
              <div className="grid gap-4 md:grid-cols-2">
                <Champ label="Localisation (commune / quartier)" obligatoire>
                  <input name="localisation" value={form.localisation} onChange={changerChamp} required placeholder="Ex. Abomey-Calavi, Cotonou..." className="champ" />
                </Champ>
                <Champ label="Téléphone">
                  <input name="telephone" value={form.telephone} onChange={changerChamp} placeholder="Ex. 01 97 00 00 00" className="champ" />
                </Champ>
              </div>
            </Bloc>

            <Bloc icone="etoile" titre="À propos de moi">
              <div className="space-y-4">
                <Champ label="Présentation">
                  <textarea name="bio" value={form.bio} onChange={changerChamp} rows={3} placeholder="Décrivez votre parcours et vos services..." className="champ resize-y" />
                </Champ>
                <div className="grid gap-4 md:grid-cols-2">
                  <Champ label="Compétences" aide="Séparez-les par des virgules">
                    <textarea name="competences" value={form.competences} onChange={changerChamp} rows={3} placeholder="Ex. Menuiserie aluminium, gestion d'équipe..." className="champ resize-y" />
                  </Champ>
                  <Champ label="Expériences">
                    <textarea name="experiences" value={form.experiences} onChange={changerChamp} rows={3} placeholder="Ex. 5 ans en entreprise, gérant depuis 2022..." className="champ resize-y" />
                  </Champ>
                </div>
                {/* Aperçu des compétences en pilules */}
                {form.competences.trim() && (
                  <div className="flex flex-wrap gap-2">
                    {form.competences.split(",").map((c) => c.trim()).filter(Boolean).map((c) => (
                      <span key={c} className="rounded-full bg-primaire-clair px-3 py-1 text-sm font-semibold text-primaire animate-apparition">
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Bloc>

            <button
              type="submit"
              disabled={envoiEnCours}
              className="w-full md:w-auto rounded-full bg-primaire px-8 py-3.5 font-semibold text-white shadow-lg transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-xl active:scale-95 disabled:opacity-60"
            >
              {envoiEnCours ? "Enregistrement..." : profilExistant ? "Mettre à jour mon profil" : "Créer mon profil"}
            </button>
          </form>

          {/* ---------- Documents ---------- */}
          <aside className="lg:sticky lg:top-24 rounded-3xl bg-white border border-contour shadow-sm p-6 space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Icone nom="copier" className="w-5 h-5" /> Mes documents
            </h2>

            {!profilExistant ? (
              <p className="rounded-xl bg-fond p-4 text-sm text-gris">
                Enregistrez d'abord votre profil pour pouvoir déposer votre CV, votre photo et votre justificatif.
              </p>
            ) : (
              <>
                {docStatut && (
                  <p className="rounded-xl bg-primaire-clair px-3 py-2 text-sm font-semibold text-primaire animate-apparition">✓ {docStatut}</p>
                )}
                {DOCUMENTS.map((d) => {
                  const depose = docParType(d.type);
                  const enCours = docEnvoi === d.type;
                  return (
                    <div key={d.type}>
                      <label
                        className={`group flex items-center gap-3 rounded-2xl border-2 border-dashed p-4 cursor-pointer transition duration-300 hover:-translate-y-0.5 ${
                          depose
                            ? "border-primaire/40 bg-primaire-clair/40 hover:bg-primaire-clair"
                            : "border-contour hover:border-primaire hover:bg-fond"
                        }`}
                      >
                        <span
                          className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center transition group-hover:scale-110 ${
                            depose ? "bg-primaire text-white" : "bg-fond text-primaire"
                          }`}
                        >
                          {enCours ? (
                            <span className="w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin" />
                          ) : depose ? (
                            "✓"
                          ) : (
                            <Icone nom={d.icone} className="w-5 h-5" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold">{d.titre}</span>
                          <span className="block text-xs text-gris">
                            {enCours ? "Envoi en cours…" : depose ? "Déposé · cliquez pour remplacer" : d.aide}
                          </span>
                        </span>
                        <input
                          type="file"
                          accept={d.accept}
                          onChange={(e) => envoyerDocument(d.type, e.target.files?.[0])}
                          className="hidden"
                        />
                      </label>
                      {depose && d.type !== "photo" && (
                        <a
                          href={depose.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 ml-2 inline-flex items-center gap-1 text-xs font-semibold text-primaire hover:underline"
                        >
                          Voir le fichier déposé <Icone nom="fleche" className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

// Une section du formulaire, avec son titre et son icône
function Bloc({ icone, titre, children }) {
  return (
    <div className="rounded-3xl bg-white border border-contour shadow-sm p-6 md:p-8 animate-apparition">
      <h2 className="flex items-center gap-3 text-xl font-bold mb-5">
        <span className="w-9 h-9 rounded-xl bg-primaire-clair text-primaire flex items-center justify-center">
          <Icone nom={icone} className="w-5 h-5" />
        </span>
        {titre}
      </h2>
      {children}
    </div>
  );
}

// Un champ avec son étiquette
function Champ({ label, obligatoire, aide, children }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2 mb-1.5 text-sm font-semibold">
        <span>
          {label} {obligatoire && <span className="text-danger">*</span>}
        </span>
        {aide && <span className="font-normal text-xs text-gris">{aide}</span>}
      </span>
      {children}
    </label>
  );
}
