import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import PiedDePage from "./components/PiedDePage";
import EspaceAdmin from "./components/EspaceAdmin";
import Introuvable from "./pages/Introuvable";

// ===== IMPORTS : chacun ajoute les imports de SES pages sous son nom =====
// Rôle 2 — Oremus
import Connexion from "./pages/Connexion";
import RouteAdmin from "./components/RouteAdmin";
import Inscription from "./pages/Inscription";
import MotDePasseOublie from "./pages/MotDePasseOublie";
import ReinitialiserMotDePasse from "./pages/ReinitialiserMotDePasse";
// Rôle 3 — Eckson
import MonProfil from "./pages/MonProfil";
import AdminProfils from "./pages/admin/AdminProfils";
// Rôle 4 — Jean-Pierre
import Recherche from "./pages/recherche/Recherche";
import ProfilDetail from "./pages/recherche/ProfilDetail";
// Rôle 5 — Mia
import Accueil from "./pages/Accueil";
import PageAccueil from "./pages/PageAccueil";
import AnnuaireCategorie from "./pages/AnnuaireCategorie";
import AdminCategories from "./pages/admin/AdminCategories";
// Rôle 6 — Casimir
import TableauDeBord from './pages/admin/TableauDeBord';
// Rôle 7 — Vernon
import Actualites from "./pages/Actualites";
import AdminAnnonces from "./pages/admin/AdminAnnonces";
import AdminNewsletter from "./pages/admin/AdminNewsletter";
// Rôle 8 — Eustache
import AdminComptes from "./pages/admin/AdminComptes";
import AdminJournal from "./pages/admin/AdminJournal";
import MonCompte from "./pages/MonCompte";
// Rôle 9 — Arthur
import Confidentialite from "./pages/Confidentialite";

export default function App() {
  return (
    <BrowserRouter>
      <Menu />
      <main>
        <Routes>
          {/* ===== RÔLE 2 — Oremus : /inscription, /connexion, /mot-de-passe-oublie ===== */}
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route
            path="/reinitialiser-mot-de-passe"
            element={<ReinitialiserMotDePasse />}
          />
          <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
          {/* ===== RÔLE 3 — Eckson : /mon-profil, /admin/profils ===== */}
          <Route path="/mon-profil" element={<MonProfil />} />

          {/* ===== RÔLE 4 — Jean-Pierre : /recherche, /profils/:id ===== */}
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/profils/:id" element={<ProfilDetail />} />

          {/* ===== RÔLE 5 — Mia : /, /annuaire, /admin/categories ===== */}
          <Route path="/" element={<PageAccueil />} />
          <Route path="/annuaire" element={<Accueil />} />
          <Route path="/categories/:id" element={<AnnuaireCategorie />} />

          {/* ===== ESPACE ADMIN : toutes les pages /admin, réservées aux admins =====
               EspaceAdmin affiche les onglets, puis la page choisie.
               Pour ajouter une page : une ligne ici + un onglet dans components/EspaceAdmin.jsx */}
          <Route
            path="/admin"
            element={
              <RouteAdmin>
                <EspaceAdmin />
              </RouteAdmin>
            }
          >
            <Route index element={<TableauDeBord />} />{/* Rôle 6 — Casimir */}
            <Route path="profils" element={<AdminProfils />} />{/* Rôle 3 — Eckson */}
            <Route path="categories" element={<AdminCategories />} />{/* Rôle 5 — Mia */}
            <Route path="annonces" element={<AdminAnnonces />} />{/* Rôle 7 — Vernon */}
            <Route path="newsletter" element={<AdminNewsletter />} />{/* Rôle 7 — Vernon */}
            <Route path="comptes" element={<AdminComptes />} />{/* Rôle 8 — Eustache */}
            <Route path="journal" element={<AdminJournal />} />{/* Rôle 8 — Eustache */}
          </Route>

          {/* ===== RÔLE 7 — Vernon : /actualites, /admin/annonces, /admin/newsletter ===== */}
          <Route path="/actualites" element={<Actualites />} />

          {/* ===== RÔLE 8 — Eustache : /mon-compte, /confidentialite, /admin/comptes, /admin/journal ===== */}
          <Route path="/mon-compte" element={<MonCompte />} />

          {/* ===== RÔLE 9 — Arthur : /confidentialite ===== */}
          <Route path="/confidentialite" element={<Confidentialite />} />

          {/* ===== Page introuvable : toujours en dernier ===== */}
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <PiedDePage />
    </BrowserRouter>
  );
}
