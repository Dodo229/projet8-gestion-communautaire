import { useEffect, useState } from 'react';
import api from '../../api';

export default function AdminComptes() {
  const [comptes, setComptes] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(1);
  const [derniere, setDerniere] = useState(1);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  const charger = () => {
    setChargement(true);
    setErreur('');
    api
      .get('/admin/users', { params: { recherche, page } })
      .then((res) => {
        setComptes(res.data.data);
        setDerniere(res.data.last_page);
      })
      .catch(() => setErreur("Impossible de charger les comptes (êtes-vous connecté en admin ?)"))
      .finally(() => setChargement(false));
  };

  useEffect(charger, [recherche, page]);

  const modifier = (id, changement) => {
    api
      .patch(`/admin/users/${id}`, changement)
      .then(charger)
      .catch(() => setErreur('La modification a échoué.'));
  };

  return (
    <div>
      <h1>Gestion des comptes</h1>

      <input
        type="text"
        placeholder="Rechercher par nom ou e-mail"
        value={recherche}
        onChange={(e) => {
          setPage(1);
          setRecherche(e.target.value);
        }}
      />

      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}
      {chargement && <p>Chargement…</p>}
      {!chargement && comptes.length === 0 && !erreur && <p>Aucun compte trouvé.</p>}

      {comptes.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>E-mail</th>
              <th>Rôle</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {comptes.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.role}</td>
                <td>{c.actif ? 'Actif' : 'Désactivé'}</td>
                <td>
                  <button onClick={() => modifier(c.id, { actif: !c.actif })}>
                    {c.actif ? 'Désactiver' : 'Réactiver'}
                  </button>{' '}
                  <button
                    onClick={() =>
                      modifier(c.id, { role: c.role === 'admin' ? 'usager' : 'admin' })
                    }
                  >
                    {c.role === 'admin' ? 'Passer usager' : 'Passer admin'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Précédent
        </button>{' '}
        Page {page} / {derniere}{' '}
        <button disabled={page >= derniere} onClick={() => setPage(page + 1)}>
          Suivant
        </button>
      </div>
    </div>
  );
}