import { useEffect, useState } from "react";
import api from "../../api";
import Icone from "../../components/Icone";
import initiales from "../recherche/initiales";

// Page /admin/comptes — RÔLE 8 (Eustache) : rechercher, désactiver/réactiver un compte, changer son rôle

export default function AdminComptes() {
  const [comptes, setComptes] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState(1);
  const [derniere, setDerniere] = useState(1);
  const [total, setTotal] = useState(0);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");
  const [moi, setMoi] = useState(null); // l'admin connecté : on l'empêche de se bloquer lui-même
  const [enCours, setEnCours] = useState(null);

  useEffect(() => {
    api.get("/me").then((rep) => setMoi(rep.data.user ?? rep.data)).catch(() => {});
  }, []);

  function charger() {
    setChargement(true);
    setErreur("");
    api
      .get("/admin/users", { params: { recherche, page } })
      .then((rep) => {
        setComptes(rep.data.data);
        setDerniere(rep.data.last_page);
        setTotal(rep.data.total);
      })
      .catch(() => setErreur("Impossible de charger les comptes (êtes-vous connecté en admin ?)"))
      .finally(() => setChargement(false));
  }

  useEffect(charger, [recherche, page]);

  async function modifier(compte, changement, texte) {
    setMessage("");
    setErreur("");
    setEnCours(compte.id);
    try {
      await api.patch(`/admin/users/${compte.id}`, changement);
      setMessage(`${compte.name} : ${texte}.`);
      charger();
    } catch {
      setErreur("La modification a échoué.");
    } finally {
      setEnCours(null);
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Comptes</h1>
          <p className="mt-1 text-gris">
            {total} compte{total > 1 ? "s" : ""} · un compte désactivé disparaît de l'annuaire.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white border border-contour px-4 shadow-sm w-full sm:w-80">
          <Icone nom="recherche" className="w-4 h-4 text-gris" />
          <input
            type="search"
            placeholder="Rechercher par nom ou e-mail"
            value={recherche}
            onChange={(e) => {
              setPage(1);
              setRecherche(e.target.value);
            }}
            className="flex-1 bg-transparent py-3 outline-none"
          />
        </div>
      </div>

      {message && (
        <p className="rounded-xl bg-primaire-clair px-4 py-3 font-semibold text-primaire animate-apparition">✓ {message}</p>
      )}
      {erreur && (
        <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger animate-apparition">{erreur}</p>
      )}

      {chargement && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-white border border-contour animate-pulse" />
          ))}
        </div>
      )}

      {!chargement && !erreur && comptes.length === 0 && (
        <div className="rounded-3xl bg-white border border-contour text-center py-14 px-6">
          <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
            <Icone nom="utilisateur" className="w-9 h-9" />
          </div>
          <p className="mt-4 font-semibold">Aucun compte trouvé.</p>
        </div>
      )}

      {!chargement && comptes.length > 0 && (
        <div className="space-y-3">
          {comptes.map((c, i) => {
            const estMoi = moi && moi.id === c.id;
            const estAdmin = c.role === "admin";
            return (
              <article
                key={c.id}
                className={`rounded-2xl bg-white border border-contour shadow-sm p-4 flex flex-col md:flex-row md:items-center gap-4 transition duration-300 hover:shadow-lg animate-apparition ${
                  c.actif ? "" : "opacity-70"
                } ${enCours === c.id ? "scale-[0.99] opacity-50" : ""}`}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span
                    className={`w-12 h-12 shrink-0 rounded-xl font-titre font-bold flex items-center justify-center ${
                      estAdmin ? "bg-primaire text-white" : "bg-gradient-to-br from-accent to-[#f5cf55] text-texte"
                    }`}
                  >
                    {initiales(c.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold truncate">
                      {c.name} {estMoi && <span className="text-sm font-normal text-gris">(vous)</span>}
                    </p>
                    <p className="text-sm text-gris truncate">{c.email}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      estAdmin ? "bg-primaire text-white" : "bg-primaire-clair text-primaire"
                    }`}
                  >
                    {estAdmin ? "Administrateur" : "Usager"}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      c.actif ? "bg-primaire-clair text-primaire" : "bg-danger/10 text-danger"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${c.actif ? "bg-primaire" : "bg-danger"}`} />
                    {c.actif ? "Actif" : "Désactivé"}
                  </span>
                </div>

                <div className="flex gap-2">
                  {estMoi ? (
                    <span className="text-sm text-gris">Votre propre compte</span>
                  ) : (
                    <>
                      <button
                        onClick={() => modifier(c, { actif: !c.actif }, c.actif ? "compte désactivé" : "compte réactivé")}
                        disabled={enCours === c.id}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-95 ${
                          c.actif
                            ? "border-2 border-danger/30 text-danger hover:bg-danger hover:border-danger hover:text-white"
                            : "bg-primaire text-white hover:bg-primaire-fonce"
                        }`}
                      >
                        {c.actif ? "Désactiver" : "Réactiver"}
                      </button>
                      <button
                        onClick={() =>
                          modifier(
                            c,
                            { role: estAdmin ? "usager" : "admin" },
                            estAdmin ? "repassé usager" : "devenu administrateur",
                          )
                        }
                        disabled={enCours === c.id}
                        className="rounded-xl border-2 border-primaire-clair px-4 py-2 text-sm font-semibold text-primaire transition hover:bg-primaire hover:border-primaire hover:text-white active:scale-95"
                      >
                        {estAdmin ? "Passer usager" : "Passer admin"}
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {derniere > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="w-10 h-10 rounded-full bg-white border border-contour flex items-center justify-center transition hover:border-primaire hover:text-primaire disabled:opacity-40"
            aria-label="Page précédente"
          >
            <Icone nom="retour" className="w-4 h-4" />
          </button>
          <span className="font-semibold">
            Page {page} / {derniere}
          </span>
          <button
            disabled={page >= derniere}
            onClick={() => setPage(page + 1)}
            className="w-10 h-10 rounded-full bg-white border border-contour flex items-center justify-center transition hover:border-primaire hover:text-primaire disabled:opacity-40"
            aria-label="Page suivante"
          >
            <Icone nom="fleche" className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
