import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import CadreAuth, { Champ, Message, BoutonEnvoyer } from "../components/CadreAuth";

export default function Inscription() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  async function envoyer(e) {
    e.preventDefault();
    setErreur("");

    if (password !== confirmation) {
      setErreur("Les mots de passe ne correspondent pas.");
      return;
    }

    setChargement(true);
    try {
      await api.post("/register", { name, email, password });
      window.location.href = "/connexion";
    } catch (err) {
      const erreurs = err.response?.data?.errors;
      if (erreurs) {
        setErreur(Object.values(erreurs)[0][0]);
      } else {
        setErreur(
          err.response?.data?.message || "Erreur lors de l'inscription.",
        );
      }
    } finally {
      setChargement(false);
    }
  }

  return (
    <CadreAuth
      titre="Créer mon profil"
      sousTitre="Quelques secondes suffisent. Vous compléterez votre profil ensuite."
      bas={
        <>
          Déjà inscrit ?{" "}
          <Link to="/connexion" className="font-semibold text-primaire hover:underline">
            Se connecter
          </Link>
        </>
      }
    >
      <form onSubmit={envoyer} className="flex flex-col gap-5">
        <Champ
          label="Nom complet"
          placeholder="Ex. : Afiavi Houngbo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Champ
          label="Adresse e-mail"
          type="email"
          placeholder="vous@exemple.bj"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="grid gap-5">
          <Champ
            label="Mot de passe"
            type="password"
            placeholder="8 caractères minimum"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Champ
            label="Confirmation"
            type="password"
            placeholder="Le même mot de passe"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            required
          />
        </div>
        <Message erreur>{erreur}</Message>
        <BoutonEnvoyer chargement={chargement} texte="S'inscrire" texteChargement="Inscription..." />
        <p className="text-xs text-gris text-center">
          En vous inscrivant, vous acceptez notre{" "}
          <Link to="/confidentialite" className="underline hover:text-primaire">
            politique de confidentialité
          </Link>
          .
        </p>
      </form>
    </CadreAuth>
  );
}
