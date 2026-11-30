import { useState } from "react";
import api from "../api";

export default function MotDePasseOublie() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function envoyer(e) {
    e.preventDefault();
    try {
      const reponse = await api.post("/forgot-password", { email });
      setMessage(reponse.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Une erreur est survenue.");
    }
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">Mot de passe oublié</h1>
      <form onSubmit={envoyer} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded border p-2"
          required
        />
        {message && <p>{message}</p>}
        <button type="submit" className="rounded bg-blue-600 p-2 text-white">
          Recevoir le lien
        </button>
      </form>
    </div>
  );
}
