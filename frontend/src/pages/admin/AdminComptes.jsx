import { useEffect, useState } from 'react';
import api from '../../api';
import Bouton from '../../components/Bouton';
import Carte from '../../components/Carte';
import Badge from '../../components/Badge';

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
      .catch(() => setErreur('Impossible de charger les comptes (êtes-vous connecté en admin ?)'))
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
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Gestion des comptes</h1>

      <input
        className="border border-contour rounded-lg px-3 py-2 mb-4 w-full max-w-sm"
        type="text"
        placeholder="Rechercher par nom ou e-mail"
        value={recherche}
        onChange={(e) => {
          setPage(1);
          setRecherche(e.target.value);
        }}
      />

      {erreur && <p className="text-red-600">{erreur}</p>}
      {chargement && <p>Chargement…</p>}
      {!chargement && !erreur && comptes.length === 0 && <p>Aucun compte trouvé.</p>}

      {comptes.length > 0 && (
        <Carte className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="p-2">Nom</th>
                <th className="p-2">E-mail</th>
                <th className="p-2">Rôle</th>
                <th className="p-2">Statut</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {comptes.map((c) => (
                <tr key={c.id} className="border-t border-contour">
                  <td className="p-2">{c.name}</td>
                  <td className="p-2">{c.email}</td>
                  <td className="p-2">
                    <Badge couleur={c.role === 'admin' ? 'accent' : 'vert'}>{c.role}</Badge>
                  </td>
                  <td className="p-2">{c.actif ? 'Actif' : 'Désactivé'}</td>
                  <td className="p-2 flex gap-2 flex-wrap">
                    <Bouton
                      variante={c.actif ? 'danger' : 'principal'}
                      onClick={() => modifier(c.id, { actif: !c.actif })}
                    >
                      {c.actif ? 'Désactiver' : 'Réactiver'}
                    </Bouton>
                    <Bouton
                      variante="contour"
                      onClick={() =>
                        modifier(c.id, { role: c.role === 'admin' ? 'usager' : 'admin' })
                      }
                    >
                      {c.role === 'admin' ? 'Passer usager' : 'Passer admin'}
                    </Bouton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Carte>
      )}

      <div className="flex items-center gap-3 mt-4">
        <Bouton variante="contour" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Précédent
        </Bouton>
        <span>Page {page} / {derniere}</span>
        <Bouton variante="contour" disabled={page >= derniere} onClick={() => setPage(page + 1)}>
          Suivant
        </Bouton>
      </div>
    </div>
  );
}