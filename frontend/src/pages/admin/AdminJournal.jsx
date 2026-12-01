import { useEffect, useState } from "react";
import api from "../../api";
import Icone from "../../components/Icone";

// Page /admin/journal — RÔLE 8 (Eustache) : l'historique des actions des administrateurs

// Choisit une icône et une couleur selon le texte de l'action
function style(action) {
  const a = action.toLowerCase();
  if (a.includes("valid")) return { icone: "etoile", couleur: "bg-primaire text-white" };
  if (a.includes("rejet") || a.includes("suppr") || a.includes("désinscr")) return { icone: "croix", couleur: "bg-danger text-white" };
  if (a.includes("newsletter") || a.includes("annonce")) return { icone: "megaphone", couleur: "bg-accent text-texte" };
  if (a.includes("catégorie") || a.includes("categorie")) return { icone: "grille", couleur: "bg-primaire-clair text-primaire" };
  return { icone: "bouclier", couleur: "bg-fond text-primaire" };
}

function quand(d) {
  return new Date(d).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export default function AdminJournal() {
  const [lignes, setLignes] = useState([]);
  const [page, setPage] = useState(1);
  const [derniere, setDerniere] = useState(1);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    setChargement(true);
    api
      .get("/admin/journal", { params: { page } })
      .then((rep) => {
        setLignes(rep.data.data);
        setDerniere(rep.data.last_page);
      })
      .catch(() => setErreur("Impossible de charger le journal (êtes-vous connecté en admin ?)"))
      .finally(() => setChargement(false));
  }, [page]);

  return (
    <section className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Journal</h1>
        <p className="mt-1 text-gris">Toutes les actions des administrateurs, de la plus récente à la plus ancienne.</p>
      </div>

      {erreur && (
        <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger">{erreur}</p>
      )}

      {chargement && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 rounded-2xl bg-white border border-contour animate-pulse" />
          ))}
        </div>
      )}

      {!chargement && !erreur && lignes.length === 0 && (
        <div className="rounded-3xl bg-white border border-contour text-center py-14 px-6">
          <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
            <Icone nom="calendrier" className="w-9 h-9" />
          </div>
          <p className="mt-4 font-semibold">Aucune action enregistrée pour le moment.</p>
          <p className="text-gris">Validez un profil ou publiez une annonce : l'action apparaîtra ici.</p>
        </div>
      )}

      {/* Frise verticale */}
      {!chargement && lignes.length > 0 && (
        <ol className="relative border-l-2 border-contour ml-5 space-y-4">
          {lignes.map((l, i) => {
            const s = style(l.action);
            return (
              <li key={l.id} className="relative pl-8 animate-apparition" style={{ animationDelay: `${i * 40}ms` }}>
                <span className={`absolute -left-[21px] top-3 w-10 h-10 rounded-full ring-4 ring-fond flex items-center justify-center ${s.couleur}`}>
                  <Icone nom={s.icone} className="w-4 h-4" />
                </span>
                <div className="rounded-2xl bg-white border border-contour p-4 shadow-sm transition hover:shadow-md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold">{l.action}</p>
                    <span className="text-xs text-gris">{quand(l.created_at)}</span>
                  </div>
                  {l.details && <p className="mt-1 text-sm text-gris">{l.details}</p>}
                  <p className="mt-2 text-xs font-semibold text-primaire">par {l.admin?.name ?? "un administrateur supprimé"}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {derniere > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="rounded-full border-2 border-primaire px-5 py-2 text-sm font-semibold text-primaire transition hover:bg-primaire hover:text-white disabled:opacity-40"
          >
            Plus récentes
          </button>
          <span className="text-sm text-gris">
            Page {page} / {derniere}
          </span>
          <button
            disabled={page >= derniere}
            onClick={() => setPage(page + 1)}
            className="rounded-full border-2 border-primaire px-5 py-2 text-sm font-semibold text-primaire transition hover:bg-primaire hover:text-white disabled:opacity-40"
          >
            Plus anciennes
          </button>
        </div>
      )}
    </section>
  );
}
