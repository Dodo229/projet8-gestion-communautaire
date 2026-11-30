import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import CadreAuth, { Champ, Message, BoutonEnvoyer } from "../components/CadreAuth";

export default function ReinitialiserMotDePasse() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState(false);
  const [chargement, setChargement] = useState(false);

  async function envoyer(e) {
    e.preventDefault();
    // On lit le code secret et l'e-mail dans l'adresse de la page
    const params = new URLSearchParams(window.location.search);
    setChargement(true);
    try {
      const reponse = await api.post("/reset-password", {
        token: params.get("token"),
        email: params.get("email"),
        password: password,
        password_confirmation: confirmation,
      });
      setErreur(false);
      setMessage(reponse.data.message);
    } catch (err) {
      setErreur(true);
      setMessage(err.response?.data?.message || "Une erreur est survenue.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <CadreAuth
      titre="Nouveau mot de passe"
      sousTitre="Choisissez un mot de passe d'au moins 8 caractères."
      bas={
        <Link to="/connexion" className="font-semibold text-primaire hover:underline">
          ← Retour à la connexion
        </Link>
      }
    >
      <form onSubmit={envoyer} className="flex flex-col gap-5">
        <Champ
          label="Nouveau mot de passe"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Champ
          label="Confirmation"
          type="password"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          required
        />
        <Message erreur={erreur}>{message}</Message>
        <BoutonEnvoyer chargement={chargement} texte="Valider" texteChargement="Validation..." />
      </form>
    </CadreAuth>
  );
}
