import { useState } from "react";
import api from "../api";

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
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold mb-4">Connexion</h1>
      <form onSubmit={envoyer} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded border p-2"
          required
        />
        {erreur && <p className="text-red-600">{erreur}</p>}
        <button
          type="submit"
          disabled={chargement}
          className="rounded bg-blue-600 p-2 text-white disabled:opacity-50"
        >
          {chargement ? "Connexion..." : "Se connecter"}
        </button>
      </form>
      <a
        href="/mot-de-passe-oublie"
        className="mt-3 block text-blue-600 underline"
      >
        Mot de passe oublié ?
      </a>
    </div>
  );
}
