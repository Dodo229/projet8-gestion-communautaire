import { Link } from 'react-router-dom';

export default function PiedDePage() {
  return (
    <footer>
      <p>© 2026 Plateforme de gestion communautaire — Mairie</p>
      <p>
        <Link to="/confidentialite">Confidentialité</Link>
      </p>
    </footer>
  );
}