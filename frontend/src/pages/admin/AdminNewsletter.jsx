import { useEffect, useState } from "react";
import api from "../../api";
import Icone from "../../components/Icone";

// Page /admin/newsletter — RÔLE 7 (Vernon) : voir les abonnés et leur envoyer un e-mail

function dateCourte(d) {
  return new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

export default function AdminNewsletter() {
  const [abonnes, setAbonnes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [filtre, setFiltre] = useState("");
  const [sujet, setSujet] = useState("");
  const [contenu, setContenu] = useState("");
  const [confirmer, setConfirmer] = useState(false); // étape « Êtes-vous sûr ? »
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [aRetirer, setARetirer] = useState(null); // id de l'abonné en attente de confirmation

  function charger() {
    api
      .get("/admin/newsletter")
      .then((rep) => setAbonnes(rep.data.abonnes))
      .catch(() => setErreur("Impossible de charger les abonnés."))
      .finally(() => setChargement(false));
  }
  useEffect(charger, []);

  function preparer(e) {
    e.preventDefault();
    setMessage("");
    setErreur("");
    setConfirmer(true);
  }

  async function envoyer() {
    setEnvoi(true);
    try {
      const rep = await api.post("/admin/newsletter/envoyer", { sujet, message: contenu });
      setMessage(rep.data.message);
      setSujet("");
      setContenu("");
    } catch (err) {
      const erreurs = err.response?.data?.errors;
      setErreur(erreurs ? Object.values(erreurs)[0][0] : err.response?.data?.message || "L'envoi a échoué.");
    } finally {
      setEnvoi(false);
      setConfirmer(false);
    }
  }

  async function retirer(id) {
    setARetirer(null);
    await api.delete(`/admin/newsletter/${id}`);
    charger();
  }

  // Abonnés inscrits ces 30 derniers jours
  const ilYa30Jours = Date.now() - 30 * 24 * 3600 * 1000;
  const nouveaux = abonnes.filter((a) => new Date(a.created_at).getTime() > ilYa30Jours).length;
  const visibles = abonnes.filter((a) => a.email.toLowerCase().includes(filtre.toLowerCase()));

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Newsletter</h1>
        <p className="mt-1 text-gris">Écrivez aux habitants abonnés depuis le site.</p>
      </div>

      {/* Chiffres */}
      <div className="grid grid-cols-2 gap-4 max-w-lg">
        <div className="rounded-2xl bg-primaire p-5 text-white shadow-md">
          <p className="text-sm text-white/80">Abonnés</p>
          <p className="font-titre text-4xl font-bold">{chargement ? "…" : abonnes.length}</p>
        </div>
        <div className="rounded-2xl bg-white border border-contour p-5 shadow-sm">
          <p className="text-sm text-gris">Nouveaux (30 jours)</p>
          <p className="font-titre text-4xl font-bold text-primaire">{chargement ? "…" : nouveaux}</p>
        </div>
      </div>

      {message && (
        <p className="rounded-xl bg-primaire-clair px-4 py-3 font-semibold text-primaire animate-apparition">✓ {message}</p>
      )}
      {erreur && (
        <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger animate-apparition">{erreur}</p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_380px] items-start">
        {/* ---------- Rédiger ---------- */}
        <form onSubmit={preparer} className="rounded-3xl bg-white border border-contour shadow-sm p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Icone nom="message" className="w-5 h-5" /> Écrire aux abonnés
          </h2>
          <label className="block">
            <span className="block mb-1.5 text-sm font-semibold">Objet de l'e-mail</span>
            <input
              value={sujet}
              onChange={(e) => setSujet(e.target.value)}
              required
              maxLength={150}
              placeholder="Ex. Forum de l'emploi le 15 décembre"
              className="champ"
            />
          </label>
          <label className="block">
            <span className="flex justify-between mb-1.5 text-sm font-semibold">
              Message <span className="font-normal text-gris">{contenu.length} / 5000</span>
            </span>
            <textarea
              value={contenu}
              onChange={(e) => setContenu(e.target.value)}
              required
              maxLength={5000}
              rows={8}
              placeholder="Bonjour à tous,&#10;&#10;…"
              className="champ resize-y"
            />
          </label>

          {/* Aperçu de l'e-mail */}
          {(sujet || contenu) && (
            <div className="rounded-2xl border border-contour overflow-hidden animate-apparition">
              <p className="bg-fond px-4 py-2 text-xs font-semibold uppercase text-gris">Aperçu</p>
              <div className="bg-primaire px-4 py-3 text-white">
                <strong>Adtatis</strong>
              </div>
              <div className="p-4">
                <p className="font-bold text-primaire">{sujet || "(sans objet)"}</p>
                <p className="mt-2 whitespace-pre-line text-sm">{contenu}</p>
              </div>
            </div>
          )}

          {confirmer ? (
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-accent/20 p-3 animate-apparition">
              <span className="mr-auto text-sm font-semibold">
                Envoyer à {abonnes.length} abonné{abonnes.length > 1 ? "s" : ""} ?
              </span>
              <button
                type="button"
                onClick={envoyer}
                disabled={envoi}
                className="rounded-lg bg-primaire px-4 py-2 text-sm font-semibold text-white transition hover:bg-primaire-fonce disabled:opacity-60"
              >
                {envoi ? "Envoi…" : "Oui, envoyer"}
              </button>
              <button
                type="button"
                onClick={() => setConfirmer(false)}
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gris"
              >
                Annuler
              </button>
            </div>
          ) : (
            <button
              type="submit"
              disabled={abonnes.length === 0}
              className="w-full rounded-xl bg-primaire py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {abonnes.length === 0 ? "Aucun abonné pour le moment" : "Envoyer la newsletter"}
            </button>
          )}
        </form>

        {/* ---------- Abonnés ---------- */}
        <aside className="lg:sticky lg:top-24 rounded-3xl bg-white border border-contour shadow-sm p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Icone nom="utilisateur" className="w-5 h-5" /> Abonnés
          </h2>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-fond px-3">
            <Icone nom="recherche" className="w-4 h-4 text-gris" />
            <input
              value={filtre}
              onChange={(e) => setFiltre(e.target.value)}
              placeholder="Chercher un e-mail"
              className="flex-1 bg-transparent py-2.5 text-sm outline-none"
            />
          </div>

          <ul className="mt-3 max-h-[28rem] overflow-y-auto divide-y divide-contour">
            {chargement && <li className="py-3 text-sm text-gris">Chargement…</li>}
            {!chargement && visibles.length === 0 && (
              <li className="py-6 text-center text-sm text-gris">Aucun abonné.</li>
            )}
            {visibles.map((a) => (
              <li key={a.id} className="group flex items-center gap-3 py-3">
                <span className="w-9 h-9 shrink-0 rounded-full bg-primaire-clair text-primaire font-bold uppercase flex items-center justify-center">
                  {a.email[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{a.email}</p>
                  <p className="text-xs text-gris">depuis le {dateCourte(a.created_at)}</p>
                </div>
                {aRetirer === a.id ? (
                  <span className="flex gap-1">
                    <button onClick={() => retirer(a.id)} className="rounded-lg bg-danger px-2 py-1 text-xs font-semibold text-white">
                      Retirer
                    </button>
                    <button onClick={() => setARetirer(null)} className="rounded-lg px-2 py-1 text-xs font-semibold text-gris">
                      Non
                    </button>
                  </span>
                ) : (
                  <button
                    onClick={() => setARetirer(a.id)}
                    aria-label={`Retirer ${a.email}`}
                    className="rounded-lg p-1.5 text-gris opacity-60 transition hover:bg-danger/10 hover:text-danger group-hover:opacity-100"
                  >
                    <Icone nom="croix" className="w-4 h-4" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
