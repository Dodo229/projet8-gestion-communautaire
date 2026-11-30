import { useState } from 'react';
import api from '../api';
import Bouton from '../components/Bouton';
import Carte from '../components/Carte';

export default function MonCompte() {
  const [message, setMessage] = useState('');
  const [erreur, setErreur] = useState('');

  const telecharger = () => {
    setMessage('');
    setErreur('');
    api
      .get('/mon-compte/donnees')
      .then((res) => {
        const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
        const lien = document.createElement('a');
        lien.href = URL.createObjectURL(blob);
        lien.download = 'mes-donnees.json';
        lien.click();
        URL.revokeObjectURL(lien.href);
        setMessage('Vos données ont été téléchargées.');
      })
      .catch(() => setErreur('Impossible de télécharger vos données (êtes-vous connecté ?)'));
  };

  const supprimer = () => {
    if (!window.confirm('Voulez-vous vraiment supprimer votre compte ? Cette action est définitive.')) {
      return;
    }
    setMessage('');
    setErreur('');
    api
      .delete('/mon-compte')
      .then(() => {
        localStorage.removeItem('token');
        window.location.href = '/';
      })
      .catch(() => setErreur('La suppression a échoué.'));
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Mon compte</h1>

      {message && <p className="text-green-700 mb-3">{message}</p>}
      {erreur && <p className="text-red-600 mb-3">{erreur}</p>}

      <Carte className="mb-4">
        <h2 className="font-semibold mb-2">Mes données</h2>
        <p className="mb-3">Téléchargez une copie des données que nous avons sur vous.</p>
        <Bouton onClick={telecharger}>Télécharger mes données</Bouton>
      </Carte>

      <Carte>
        <h2 className="font-semibold mb-2">Supprimer mon compte</h2>
        <p className="mb-3">Votre compte et vos données seront supprimés définitivement.</p>
        <Bouton variante="danger" onClick={supprimer}>Supprimer mon compte</Bouton>
      </Carte>
    </div>
  );
}