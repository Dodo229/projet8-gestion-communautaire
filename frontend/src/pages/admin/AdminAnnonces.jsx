import { useEffect, useState } from "react";
import api from "../../api";
import Icone from "../../components/Icone";

// Page /admin/annonces — RÔLE 7 (Vernon) : publier, modifier et supprimer les annonces

const vide = { titre: "", contenu: "", type: "annonce" };

function dateLisible(a) {
  const d = new Date(a.date_publication || a.created_at);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export default function AdminAnnonces() {
  const [annonces, setAnnonces] = useState([]);
  const [form, setForm] = useState(vide);
  const [enEdition, setEnEdition] = useState(null); // id de l'annonce modifiée, sinon null
  const [aSupprimer, setASupprimer] = useState(null); // id en attente de confirmation
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState(false);

  function charger() {
    api.get("/annonces").then((rep) => setAnnonces(rep.data.data));
  }
  useEffect(charger, []); // [] = une seule fois, à l'ouverture

  // Met à jour un seul champ du formulaire
  function changer(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function envoyer(e) {
    e.preventDefault();
    setMessage("");
    try {
      if (enEdition) {
        await api.put(`/admin/annonces/${enEdition}`, form);
      } else {
        await api.post("/admin/annonces", form);
      }
      setErreur(false);
      setMessage(enEdition ? "Publication modifiée." : "Publication en ligne !");
      setForm(vide);
      setEnEdition(null);
      charger();
    } catch {
      setErreur(true);
      setMessage("Erreur : vérifiez les champs.");
    }
  }

  function modifier(a) {
    setMessage("");
    setEnEdition(a.id);
    setForm({ titre: a.titre, contenu: a.contenu, type: a.type });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function supprimer(id) {
    setASupprimer(null);
    await api.delete(`/admin/annonces/${id}`);
    setErreur(false);
    setMessage("Publication supprimée.");
    charger();
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold">Annonces</h1>
        <p className="mt-1 text-gris">Publiez les annonces et actualités visibles sur la page Actualités.</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr] items-start">
        {/* ---------- Formulaire ---------- */}
        <form
          onSubmit={envoyer}
          className={`lg:sticky lg:top-24 rounded-3xl bg-white border-2 p-6 shadow-sm space-y-4 transition ${
            enEdition ? "border-accent" : "border-contour"
          }`}
        >
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Icone nom="megaphone" className="w-5 h-5" />
            {enEdition ? "Modifier la publication" : "Nouvelle publication"}
          </h2>

          {/* Type : deux pilules */}
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-fond p-1">
            {[
              { valeur: "annonce", label: "Annonce" },
              { valeur: "actualite", label: "Actualité" },
            ].map((t) => (
              <button
                key={t.valeur}
                type="button"
                onClick={() => setForm({ ...form, type: t.valeur })}
                className={`rounded-lg py-2 text-sm font-semibold transition ${
                  form.type === t.valeur ? "bg-white text-primaire shadow" : "text-gris hover:text-texte"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <label className="block">
            <span className="block mb-1.5 text-sm font-semibold">Titre</span>
            <input name="titre" value={form.titre} onChange={changer} required placeholder="Ex. Forum de l'emploi" className="champ" />
          </label>

          <label className="block">
            <span className="flex justify-between mb-1.5 text-sm font-semibold">
              Contenu <span className="font-normal text-gris">{form.contenu.length} caractères</span>
            </span>
            <textarea name="contenu" value={form.contenu} onChange={changer} required rows={6} placeholder="Le texte de la publication…" className="champ resize-y" />
          </label>

          {message && (
            <p
              className={`rounded-xl px-4 py-3 text-sm font-semibold animate-apparition ${
                erreur ? "bg-danger/10 text-danger" : "bg-primaire-clair text-primaire"
              }`}
            >
              {erreur ? "" : "✓ "}
              {message}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-primaire py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
            >
              {enEdition ? "Enregistrer" : "Publier"}
            </button>
            {enEdition && (
              <button
                type="button"
                onClick={() => {
                  setEnEdition(null);
                  setForm(vide);
                }}
                className="rounded-xl border-2 border-contour px-4 font-semibold text-gris transition hover:bg-fond"
              >
                Annuler
              </button>
            )}
          </div>
        </form>

        {/* ---------- Liste des publications ---------- */}
        <div className="space-y-3">
          <p className="text-gris">
            <span className="font-titre text-2xl font-bold text-primaire">{annonces.length}</span> publication
            {annonces.length > 1 ? "s" : ""}
          </p>

          {annonces.length === 0 && (
            <div className="rounded-3xl bg-white border border-contour text-center py-14 px-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
                <Icone nom="megaphone" className="w-9 h-9" />
              </div>
              <p className="mt-4 font-semibold">Aucune publication pour le moment.</p>
              <p className="text-gris">Utilisez le formulaire pour publier la première.</p>
            </div>
          )}

          {annonces.map((a, i) => (
            <article
              key={a.id}
              className={`rounded-2xl bg-white border p-5 shadow-sm transition duration-300 hover:shadow-lg animate-apparition ${
                enEdition === a.id ? "border-accent ring-2 ring-accent/30" : "border-contour"
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    a.type === "actualite" ? "bg-primaire-clair text-primaire" : "bg-accent/25 text-texte"
                  }`}
                >
                  {a.type === "actualite" ? "Actualité" : "Annonce"}
                </span>
                <span className="flex items-center gap-1 text-xs text-gris">
                  <Icone nom="calendrier" className="w-3.5 h-3.5" /> {dateLisible(a)}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold">{a.titre}</h3>
              <p className="mt-1 text-gris line-clamp-3 whitespace-pre-line">{a.contenu}</p>

              {aSupprimer === a.id ? (
                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-danger/10 p-3">
                  <span className="text-sm font-semibold text-danger mr-auto">Supprimer définitivement ?</span>
                  <button
                    onClick={() => supprimer(a.id)}
                    className="rounded-lg bg-danger px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Oui, supprimer
                  </button>
                  <button
                    onClick={() => setASupprimer(null)}
                    className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gris transition hover:text-texte"
                  >
                    Annuler
                  </button>
                </div>
              ) : (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => modifier(a)}
                    className="rounded-lg border-2 border-primaire-clair px-4 py-2 text-sm font-semibold text-primaire transition hover:bg-primaire hover:border-primaire hover:text-white active:scale-95"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => setASupprimer(a.id)}
                    className="rounded-lg border-2 border-danger/20 px-4 py-2 text-sm font-semibold text-danger transition hover:bg-danger hover:border-danger hover:text-white active:scale-95"
                  >
                    Supprimer
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
