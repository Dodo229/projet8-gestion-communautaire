import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import CadreAuth, { Champ, Message, BoutonEnvoyer } from "../components/CadreAuth";

export default function Connexion() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  async function envoyer(e) {
    e.preventDefault();
    setChargement(true);
    setErreur("");
    try {
      const reponse = await api.post("/login", { email, password });
      localStorage.setItem("token", reponse.data.token);
      localStorage.setItem("role", reponse.data.user.role);
      window.location.href =
        reponse.data.user.role === "admin" ? "/admin" : "/mon-profil";
    } catch (err) {
      setErreur(
        err.response?.data?.message ||
          "Une erreur est survenue, veuillez réessayer.",
      );
    } finally {
      setChargement(false);
    }
  }

  return (
    <CadreAuth
      titre="Bon retour !"
      sousTitre="Connectez-vous pour gérer votre profil."
      bas={
        <>
          Pas encore de compte ?{" "}
          <Link to="/inscription" className="font-semibold text-primaire hover:underline">
            Créer mon profil
          </Link>
        </>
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
        <div>
          <Champ
            label="Mot de passe"
            type="password"
            placeholder="Votre mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Link
            to="/mot-de-passe-oublie"
            className="mt-2 inline-block text-sm font-semibold text-primaire hover:underline"
          >
            Mot de passe oublié ?
          </Link>
        </div>
        <Message erreur>{erreur}</Message>
        <BoutonEnvoyer chargement={chargement} texte="Se connecter" texteChargement="Connexion..." />
      </form>
    </CadreAuth>
  );
}
