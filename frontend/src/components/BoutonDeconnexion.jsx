import api from "../api";

export default function BoutonDeconnexion() {
  async function seDeconnecter() {
    try {
      await api.post("/logout");
    } catch (err) {
      // Même si le serveur refuse (jeton déjà expiré), on nettoie quand même le navigateur
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      window.location.href = "/";
    }
  }

  return (
    <button type="button" onClick={seDeconnecter}>
      Déconnexion
    </button>
  );
}
