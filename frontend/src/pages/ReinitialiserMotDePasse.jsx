import { useState } from "react";
import api from "../api";

export default function ReinitialiserMotDePasse() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");

  async function envoyer(e) {
    e.preventDefault();
    // On lit le code secret et l'e-mail dans l'adresse de la page
    const params = new URLSearchParams(window.location.search);
    try {
      const reponse = await api.post("/reset-password", {
        token: params.get("token"),
        email: params.get("email"),
        password: password,
        password_confirmation: confirmation,
      });
      setMessage(reponse.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Une erreur est survenue.");
    }
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">Nouveau mot de passe</h1>
      <form onSubmit={envoyer} className="flex flex-col gap-3">
        <input
          type="password"
          placeholder="Nouveau mot de passe (8 caractères minimum)"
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
        {message && <p>{message}</p>}
        <button type="submit" className="rounded bg-blue-600 p-2 text-white">
          Valider
        </button>
      </form>
    </div>
  );
}
