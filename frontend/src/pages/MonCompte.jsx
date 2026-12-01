import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import BandeauPage from "../components/BandeauPage";
import Icone from "../components/Icone";

// Page /mon-compte — RÔLE 8 (Eustache) : télécharger ses données et supprimer son compte

export default function MonCompte() {
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [confirmer, setConfirmer] = useState(false); // étape « Êtes-vous sûr ? »
  const [saisie, setSaisie] = useState(""); // l'usager doit taper SUPPRIMER
  const [enCours, setEnCours] = useState(false);
  const connecte = !!localStorage.getItem("token");

  async function telecharger() {
    setMessage("");
    setErreur("");
    try {
      const rep = await api.get("/mon-compte/donnees", { responseType: "blob" });
      const lien = document.createElement("a");
      lien.href = URL.createObjectURL(rep.data);
      lien.download = "mes-donnees.json";
      document.body.appendChild(lien);
      lien.click();
      lien.remove();
      URL.revokeObjectURL(lien.href);
      setMessage("Vos données ont été téléchargées (fichier mes-donnees.json).");
    } catch {
      setErreur("Impossible de télécharger vos données. Êtes-vous connecté ?");
    }
  }

  async function supprimer() {
    setEnCours(true);
    setErreur("");
    try {
      await api.delete("/mon-compte");
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      window.location.href = "/";
    } catch {
      setErreur("La suppression a échoué.");
      setEnCours(false);
    }
  }

  if (!connecte) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center animate-apparition">
        <div className="mx-auto w-24 h-24 rounded-full bg-primaire-clair text-primaire flex items-center justify-center animate-flottement">
          <Icone nom="bouclier" className="w-11 h-11" />
        </div>
        <h1 className="mt-6 text-3xl font-bold">Mon compte</h1>
        <p className="mt-2 text-gris">Connectez-vous pour gérer vos données personnelles.</p>
        <Link
          to="/connexion"
          className="mt-6 inline-block rounded-full bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5"
        >
          Se connecter
        </Link>
      </div>
    );
  }

  return (
    <div>
      <BandeauPage
        photo="/images/bureau.jpg"
        surtitre="Mon compte"
        titre="Vos données vous appartiennent"
        texte="Téléchargez une copie de ce que la plateforme sait de vous, ou supprimez définitivement votre compte."
      />

      <div className="max-w-4xl mx-auto px-4 mt-10 space-y-6">
        {message && (
          <p className="rounded-xl bg-primaire-clair px-4 py-3 font-semibold text-primaire animate-apparition">✓ {message}</p>
        )}
        {erreur && (
          <p className="rounded-xl bg-danger/10 border border-danger/30 px-4 py-3 text-danger animate-apparition">{erreur}</p>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Télécharger */}
          <article className="rounded-3xl bg-white border border-contour shadow-sm p-6 flex flex-col animate-apparition">
            <span className="w-12 h-12 rounded-2xl bg-primaire-clair text-primaire flex items-center justify-center">
              <Icone nom="copier" className="w-6 h-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold">Mes données</h2>
            <p className="mt-1 text-gris">
              Un fichier avec votre compte et votre profil professionnel, à conserver ou à vérifier.
            </p>
            <button
              onClick={telecharger}
              className="mt-6 self-start rounded-full bg-primaire px-6 py-3 font-semibold text-white transition hover:bg-primaire-fonce hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
            >
              Télécharger mes données
            </button>
          </article>

          {/* Supprimer */}
          <article
            className="rounded-3xl bg-white border-2 border-danger/20 shadow-sm p-6 flex flex-col animate-apparition"
            style={{ animationDelay: "100ms" }}
          >
            <span className="w-12 h-12 rounded-2xl bg-danger/10 text-danger flex items-center justify-center">
              <Icone nom="croix" className="w-6 h-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold">Supprimer mon compte</h2>
            <p className="mt-1 text-gris">
              Votre compte, votre profil et vos documents seront supprimés définitivement.
            </p>

            {confirmer ? (
              <div className="mt-6 space-y-3 rounded-2xl bg-danger/10 p-4 animate-apparition">
                <p className="text-sm font-semibold text-danger">
                  Cette action est irréversible. Tapez <strong>SUPPRIMER</strong> pour confirmer.
                </p>
                <input value={saisie} onChange={(e) => setSaisie(e.target.value)} className="champ" placeholder="SUPPRIMER" />
                <div className="flex gap-2">
                  <button
                    onClick={supprimer}
                    disabled={saisie !== "SUPPRIMER" || enCours}
                    className="flex-1 rounded-xl bg-danger py-2.5 font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
                  >
                    {enCours ? "Suppression…" : "Supprimer définitivement"}
                  </button>
                  <button
                    onClick={() => {
                      setConfirmer(false);
                      setSaisie("");
                    }}
                    className="rounded-xl bg-white px-4 font-semibold text-gris"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setConfirmer(true)}
                className="mt-6 self-start rounded-full border-2 border-danger/40 px-6 py-2.5 font-semibold text-danger transition hover:bg-danger hover:border-danger hover:text-white active:scale-95"
              >
                Supprimer mon compte
              </button>
            )}
          </article>
        </div>

        <p className="text-center text-sm text-gris">
          Pour en savoir plus, lisez notre{" "}
          <Link to="/confidentialite" className="font-semibold text-primaire hover:underline">
            politique de confidentialité
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
