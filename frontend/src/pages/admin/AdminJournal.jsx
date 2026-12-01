import { useEffect, useState } from 'react';
import api from '../../api';
import Carte from '../../components/Carte';
import Badge from '../../components/Badge';

export default function AdminJournal() {
  const [lignes, setLignes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    api
      .get('/admin/journal')
      .then((res) => setLignes(res.data.data))
      .catch(() => setErreur("Impossible de charger le journal (êtes-vous connecté en admin ?)"))
      .finally(() => setChargement(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Journal des actions</h1>

      {chargement && <p>Chargement…</p>}
      {erreur && <p className="text-red-600">{erreur}</p>}
      {!chargement && !erreur && lignes.length === 0 && <p>Aucune action enregistrée.</p>}

      {lignes.length > 0 && (
        <Carte className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="p-2">Date</th>
                <th className="p-2">Admin</th>
                <th className="p-2">Action</th>
                <th className="p-2">Détails</th>
              </tr>
            </thead>
            <tbody>
              {lignes.map((l) => (
                <tr key={l.id} className="border-t border-contour">
                  <td className="p-2">{new Date(l.created_at).toLocaleString('fr-FR')}</td>
                  <td className="p-2"><Badge>{l.admin?.name ?? 'Inconnu'}</Badge></td>
                  <td className="p-2">{l.action}</td>
                  <td className="p-2">{l.details ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Carte>
      )}
    </div>
  );
}