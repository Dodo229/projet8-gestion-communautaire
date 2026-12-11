import { useEffect, useState } from "react";
import api from "../../api";
import Icone from "../../components/Icone";
import StatutProfilBadge from "../../components/StatutProfilBadge";
import initiales from "../recherche/initiales";

// Page /admin/profils — RÔLE 3 (Eckson) : valider ou rejeter les profils des usagers (une seule décision par version du profil)

const ONGLETS = [
  { cle: "en_attente", libelle: "En attente", couleur: "bg-accent text-texte" },
  { cle: "valide", libelle: "Validés", couleur: "bg-primaire text-white" },
  { cle: "rejete", libelle: "Rejetés", couleur: "bg-danger text-white" },
  { cle: "tous", libelle: "Tous", couleur: "bg-texte text-white" },
];

export default function AdminProfils() {
  const [profils, setProfils] = useState([]);
  const [filtre, setFiltre] = useState("en_attente");
  const [version, setVersion] = useState(0);
  const [chargement, setChargement] = useState(true);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [enCours, setEnCours] = useState(null); // id du profil en cours de traitement

  useEffect(() => {
    let actif = true;
    api
      .get("/admin/profils", { params: { statut: filtre } })
      .then((rep) => {
        if (!actif) return;
        setProfils(rep.data.data || []);
        setErreur("");
      })
      .catch((err) => {
        if (!actif) return;
        if (err.response?.status === 401 || err.response?.status === 403) {
          setErreur("Accès réservé aux administrateurs de la mairie.");
        } else {
          setErreur("Impossible de charger la liste des profils.");
        }
      })
      .finally(() => {
        if (actif) setChargement(false);
      });

    return () => {
      actif = false;
    };
  }, [filtre, version]);

  function changerFiltre(nouveauFiltre) {
    setChargement(true);
    setErreur("");
    setMessage("");
    setFiltre(nouveauFiltre);
  }

  async function traiter(id, action) {
    setMessage("");
    setErreur("");
    setEnCours(id);
    try {
      const rep = await api.patch(`/admin/profils/${id}/${action}`);
      setMessage(rep.data.message || "Statut mis à jour.");
      setVersion((v) => v + 1);
    } catch (err) {
      setErreur(err.response?.data?.message || "Action impossible pour ce profil.");
    } finally {
      setEnCours(null);
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profils</h1>
        <p className="mt-1 text-gris">
          Vérifiez les informations et les justificatifs avant de rendre un profil visible dans l'annuaire.
        </p>
      </div>

      {/* Onglets de statut */}
      <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-white border border-contour p-1.5 shadow-sm">
        {ONGLETS.map((o) => (
          <button
            key={o.cle}
            onClick={() => changerFiltre(o.cle)}
            className={`rounded-xl px-5 py-2 text-sm font-semibold transition duration-300 active:scale-95 ${
              filtre === o.cle ? `${o.couleur} shadow-md` : "text-gris hover:bg-fond hover:text-texte"
            }`}
          >
            {o.libelle}
          </button>
        ))}
      </div>

      {message && (
        <p className="rounded-xl bg-primaire-clair px-4 py-3 font-semibold text-primaire animate-apparition">✓ {message}</p>
      )}
      {erreur && (
        <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger animate-apparition">{erreur}</p>
      )}

      {chargement && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-white border border-contour animate-pulse" />
          ))}
        </div>
      )}

      {!chargement && !erreur && profils.length === 0 && (
        <div className="rounded-3xl bg-white border border-contour text-center py-14 px-6 animate-apparition">
          <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
            <Icone nom="utilisateur" className="w-9 h-9" />
          </div>
          <h2 className="mt-5 text-xl font-bold">
            {filtre === "en_attente" ? "Aucun profil en attente 🎉" : "Aucun profil ici"}
          </h2>
          <p className="mt-1 text-gris">
            {filtre === "en_attente" ? "Tous les profils ont été traités." : "Essayez un autre onglet."}
          </p>
        </div>
      )}

      {/* Les profils */}
      {!chargement && !erreur && profils.length > 0 && (
        <div className="space-y-3">
          {profils.map((p, i) => (
            <article
              key={p.id}
              className={`rounded-2xl bg-white border border-contour shadow-sm p-5 transition duration-300 hover:shadow-lg hover:border-primaire/30 animate-apparition ${
                enCours === p.id ? "opacity-50 scale-[0.99]" : ""
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="grid gap-4 md:grid-cols-[1.2fr_1.2fr_1fr_auto] md:items-center">
                {/* Usager */}
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-accent to-[#f5cf55] text-texte font-titre font-bold flex items-center justify-center">
                    {initiales(p.user?.name || "?")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold truncate">{p.user?.name || `Usager #${p.user_id}`}</p>
                    <p className="text-sm text-gris truncate">{p.user?.email}</p>
                    {p.telephone && <p className="text-sm text-gris">{p.telephone}</p>}
                  </div>
                </div>

                {/* Métier */}
                <div className="text-sm">
                  <p className="font-semibold">{p.metier}</p>
                  <p className="text-gris">
                    {p.secteur}
                    {p.categorie_nom ? ` · ${p.categorie_nom}` : ""}
                  </p>
                  <p className="flex items-center gap-1 text-gris">
                    <Icone nom="lieu" className="w-3.5 h-3.5" /> {p.localisation} · {p.niveau_etude}
                  </p>
                </div>

                {/* Documents + statut */}
                <div className="flex flex-wrap items-center gap-2">
                  <StatutProfilBadge statut={p.statut} />
                  {(!p.documents || p.documents.length === 0) && (
                    <span className="text-xs text-gris">Aucun document</span>
                  )}
                  {p.documents?.map((d) => (
                    <a
                      key={d.id}
                      href={d.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-primaire/30 px-3 py-1 text-xs font-bold uppercase text-primaire transition hover:bg-primaire hover:text-white"
                    >
                      <Icone nom="copier" className="w-3 h-3" /> {d.type}
                    </a>
                  ))}
                </div>

                {/* Actions : on ne décide qu'une seule fois, sur un profil en attente.
                    Si l'usager modifie son profil, il repasse en attente et revient ici. */}
                <div className="flex gap-2 md:justify-end">
                  {p.statut === "en_attente" ? (
                    <>
                      <button
                        onClick={() => traiter(p.id, "valider")}
                        disabled={enCours === p.id}
                        className="flex-1 md:flex-none rounded-xl bg-primaire px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg active:scale-95 disabled:opacity-50"
                      >
                        ✓ Valider
                      </button>
                      <button
                        onClick={() => traiter(p.id, "rejeter")}
                        disabled={enCours === p.id}
                        className="flex-1 md:flex-none rounded-xl border-2 border-danger/30 px-4 py-2 text-sm font-semibold text-danger transition hover:bg-danger hover:border-danger hover:text-white active:scale-95 disabled:opacity-50"
                      >
                        ✕ Rejeter
                      </button>
                    </>
                  ) : (
                    <p className="text-xs text-gris md:text-right max-w-[11rem]">
                      Décision prise. Le profil reviendra ici si l'usager le modifie.
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
