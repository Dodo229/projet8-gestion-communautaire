import { useState } from "react";
import api from "../api";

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
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">Inscription</h1>
      <form onSubmit={envoyer} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Nom complet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border p-2"
          required
        />
        <input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded border p-2"
          required
        />
        <input
          type="password"
          placeholder="Mot de passe (8 caractères minimum)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded border p-2"
          required
        />
        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          className="rounded border p-2"
          required
        />
        {erreur && <p className="text-red-600">{erreur}</p>}
        <button
          type="submit"
          disabled={chargement}
          className="rounded bg-blue-600 p-2 text-white disabled:opacity-50"
        >
          {chargement ? "Inscription..." : "S'inscrire"}
        </button>
      </form>
    </div>
  );
}
