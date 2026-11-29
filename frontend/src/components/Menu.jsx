import { Link } from "react-router-dom";
import BoutonDeconnexion from "./BoutonDeconnexion";
export default function Menu() {
  // Le rôle est enregistré par la page Connexion (Oremus) : 'admin' ou 'usager'
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  return (
    <header>
      <nav>
        <Link to="/">Accueil</Link> | <Link to="/annuaire">Annuaire</Link> |{" "}
        <Link to="/recherche">Recherche</Link> |{" "}
        <Link to="/actualites">Actualités</Link> |{" "}
        <Link to="/connexion">Connexion</Link>
        {/* Le lien admin n'apparaît que pour un admin connecté */}
        {role === "admin" && (
          <>
            {" "}
            | <Link to="/admin">Espace admin</Link>
          </>
        )}
        {/*le bouton de déconnexion n'apparaît que pour une personne connectée */}
        {token && (
          <>
            {" "}
            | <BoutonDeconnexion />
          </>
        )}
      </nav>
    </header>
  );
}
