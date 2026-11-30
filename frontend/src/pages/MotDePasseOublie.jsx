import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import CadreAuth, { Champ, Message, BoutonEnvoyer } from "../components/CadreAuth";

export default function MotDePasseOublie() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState(false);
  const [chargement, setChargement] = useState(false);

  async function envoyer(e) {
    e.preventDefault();
    setChargement(true);
    try {
      const reponse = await api.post("/forgot-password", { email });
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
      titre="Mot de passe oublié"
      sousTitre="Entrez votre e-mail : nous vous enverrons un lien pour en choisir un nouveau."
      bas={
        <Link to="/connexion" className="font-semibold text-primaire hover:underline">
          ← Retour à la connexion
        </Link>
      }
    >
      <form onSubmit={envoyer} className="flex flex-col gap-5">
        <Champ
          label="Adresse e-mail"
          type="email"
          placeholder="vous@exemple.bj"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Message erreur={erreur}>{message}</Message>
        <BoutonEnvoyer chargement={chargement} texte="Recevoir le lien" texteChargement="Envoi..." />
      </form>
    </CadreAuth>
  );
}
