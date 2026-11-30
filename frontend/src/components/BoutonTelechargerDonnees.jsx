import api from '../api';

export default function BoutonTelechargerDonnees() {
  const telecharger = async () => {
    try {
      const res = await api.get('/mon-compte/donnees', { responseType: 'blob' });
      const lien = document.createElement('a');
      lien.href = URL.createObjectURL(res.data);
      lien.download = 'mes-donnees.json';
      document.body.appendChild(lien);
      lien.click();
      lien.remove();
      URL.revokeObjectURL(lien.href);
    } catch (e) {
      alert("Échec du téléchargement. Vérifiez que vous êtes connecté.");
    }
  };

  return (
    <button
      className="bg-blue-600 text-white px-4 py-2 rounded"
      onClick={telecharger}
    >
      Télécharger mes données
    </button>
  );
}